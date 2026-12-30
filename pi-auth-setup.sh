#!/bin/bash
set -e
cp /home/pi/pi-server.py /home/pi/pi-server.py.bak-$(date +%s)
cat > /home/pi/pi-server.py <<'PY'
import json,subprocess,os,urllib.parse,urllib.request,hmac,hashlib,time,secrets
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
ROOT='/media/pi/EXTERNAL_USB/Cartoon'
DATA='https://kids-data-proxy-ejvtsvlvee.cn-hangzhou.fcapp.run/stars'
SECRET_FILE='/home/pi/.cartoon-secret'
if os.path.exists(SECRET_FILE):
    SECRET=open(SECRET_FILE).read().strip().encode()
else:
    SECRET=secrets.token_hex(32).encode()
    open(SECRET_FILE,'w').write(SECRET.decode());os.chmod(SECRET_FILE,0o600)
def make_token():
    exp=str(int(time.time())+7200)
    sig=hmac.new(SECRET,exp.encode(),hashlib.sha256).hexdigest()
    return exp+'.'+sig
def valid_play(t):
    try:
        exp,sig=t.split('.',1)
        return int(exp)>time.time() and hmac.compare_digest(sig,hmac.new(SECRET,exp.encode(),hashlib.sha256).hexdigest())
    except Exception:
        return False
def valid_account(auth):
    if not auth or not auth.startswith('Bearer '): return False
    try:
        req=urllib.request.Request(DATA,headers={'Authorization':auth})
        with urllib.request.urlopen(req,timeout=8) as r:
            return r.status==200
    except Exception:
        return False
class H(BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def cors(self):
        self.send_header('Access-Control-Allow-Origin','https://seantian-per.github.io')
        self.send_header('Access-Control-Allow-Methods','GET,POST,OPTIONS')
        self.send_header('Access-Control-Allow-Headers','Authorization,Content-Type,Range')
    def reply(self,code,body=b''):
        self.send_response(code);self.cors()
        if body: self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        if body: self.wfile.write(body)
    def do_OPTIONS(self): self.reply(204)
    def authorized(self,q):
        return valid_play(q.get('token',[''])[0]) or valid_account(self.headers.get('Authorization',''))
    def do_POST(self):
        u=urllib.parse.urlparse(self.path)
        if u.path=='/token':
            body=self.rfile.read(int(self.headers.get('Content-Length',0) or 0)).decode()
            auth=self.headers.get('Authorization','') or ('Bearer '+body.strip())
            if not valid_account(auth):
                self.reply(401,b'{"error":"login required"}');return
            self.reply(200,json.dumps({'token':make_token(),'expires_in':7200}).encode());return
        self.reply(404)
    def path_file(self,q):
        p=urllib.parse.unquote(q.get('file',[''])[0]).lstrip('/')
        f=os.path.normpath(os.path.join(ROOT,p))
        return f if f.startswith(ROOT) and os.path.isfile(f) else None
    def do_GET(self):
        u=urllib.parse.urlparse(self.path);q=urllib.parse.parse_qs(u.query)
        if u.path=='/verify':
            orig=self.headers.get('X-Original-URI','')
            oq=urllib.parse.parse_qs(urllib.parse.urlparse(orig).query)
            ok=valid_play(oq.get('token',[''])[0]) or valid_account(self.headers.get('Authorization',''))
            self.reply(200 if ok else 401);return
        if not self.authorized(q):
            self.reply(401,b'{"error":"login required"}');return
        f=self.path_file(q)
        if not f: self.reply(404);return
        if u.path=='/tracks':
            r=subprocess.run(['ffprobe','-v','quiet','-print_format','json','-show_streams','-select_streams','a',f],capture_output=True,text=True)
            streams=json.loads(r.stdout or '{}').get('streams',[])
            out=[{'index':s['index'],'lang':s.get('tags',{}).get('language',''),'title':s.get('tags',{}).get('title',''),'codec':s.get('codec_name','')} for s in streams]
            self.reply(200,json.dumps(out).encode());return
        if u.path=='/play':
            a=q.get('audio',['0'])[0]
            cmd=['ffmpeg','-v','quiet','-i',f,'-map','0:v:0','-map',f'0:{a}','-c:v','copy','-c:a','aac','-ac','2','-movflags','frag_keyframe+empty_moov+default_base_moof','-f','mp4','-']
            self.send_response(200);self.cors();self.send_header('Content-Type','video/mp4');self.end_headers()
            p=subprocess.Popen(cmd,stdout=subprocess.PIPE)
            try:
                while True:
                    d=p.stdout.read(65536)
                    if not d: break
                    self.wfile.write(d)
            except (BrokenPipeError,ConnectionResetError): pass
            finally: p.kill()
            return
        self.reply(404)
ThreadingHTTPServer(('127.0.0.1',18081),H).serve_forever()
PY
python3 -m py_compile /home/pi/pi-server.py
CONF=$(sudo grep -rl '18080' /etc/nginx/sites-available /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null | grep -v bak 2>/dev/null | head -1)
if [ -z "$CONF" ]; then echo 'nginx config not found'; exit 1; fi
cp "$CONF" "$CONF.bak-$(date +%s)"
if ! grep -q '__token_loc' "$CONF"; then
python3 - "$CONF" <<'PY'
import sys
p=sys.argv[1];s=open(p).read()
tokenloc='''
    location = /api/token { # __token_loc
        auth_request off;
        proxy_pass http://127.0.0.1:18081/token;
    }
'''
block="""
    if ($request_method = OPTIONS) { # __options_ok
        add_header Access-Control-Allow-Origin https://seantian-per.github.io;
        add_header Access-Control-Allow-Methods "GET, POST, OPTIONS";
        add_header Access-Control-Allow-Headers "Authorization, Content-Type, Range";
        return 204;
    }
    auth_request /__auth;
    location = /__auth {
        internal;
        proxy_pass http://127.0.0.1:18081/verify;
        proxy_set_header Authorization $http_authorization;
        proxy_set_header X-Original-URI $request_uri;
        proxy_pass_request_body off;
        proxy_set_header Content-Length "";
    }
"""
i=s.find('server {')
j=s.find('{',i)+1
s=s[:j]+(block if '__auth' not in s else block.split('auth_request')[0]+tokenloc)+s[j:]
# allow Authorization in CORS preflight
s=s.replace("Access-Control-Allow-Headers' 'Range'","Access-Control-Allow-Headers' 'Range, Authorization, Content-Type'")
s=s.replace('Access-Control-Allow-Headers" "Range"','Access-Control-Allow-Headers" "Range, Authorization, Content-Type"')
open(p,'w').write(s)
PY
fi
sudo nginx -t
sudo systemctl restart pi-cartoon
sudo systemctl reload nginx
sleep 2
echo '--- unauthenticated (expect 401) ---'
curl -s -o /dev/null -w '%{http_code}\n' https://cartoon.seancartoon.dpdns.org/
echo 'done'
