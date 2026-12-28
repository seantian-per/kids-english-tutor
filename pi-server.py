import json,subprocess,os,urllib.parse
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
ROOT='/media/pi/EXTERNAL_USB/Cartoon'
class H(BaseHTTPRequestHandler):
 def log_message(self,*a): pass
 def cors(self):
  self.send_header('Access-Control-Allow-Origin','https://seantian-per.github.io')
  self.send_header('Access-Control-Allow-Methods','GET,OPTIONS')
 def do_OPTIONS(self):
  self.send_response(204);self.cors();self.end_headers()
 def path_file(self,q):
  p=urllib.parse.unquote(q.get('file',[''])[0]).lstrip('/')
  f=os.path.normpath(os.path.join(ROOT,p))
  return f if f.startswith(ROOT) and os.path.isfile(f) else None
 def do_GET(self):
  u=urllib.parse.urlparse(self.path);q=urllib.parse.parse_qs(u.query);f=self.path_file(q)
  if not f: self.send_response(404);self.cors();self.end_headers();return
  if u.path=='/tracks':
   r=subprocess.run(['ffprobe','-v','quiet','-print_format','json','-show_streams','-select_streams','a',f],capture_output=True,text=True)
   streams=json.loads(r.stdout or '{}').get('streams',[])
   out=[{'index':s['index'],'lang':s.get('tags',{}).get('language',''),'title':s.get('tags',{}).get('title',''),'codec':s.get('codec_name','')} for s in streams]
   body=json.dumps(out).encode();self.send_response(200);self.cors();self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body);return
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
   except BrokenPipeError: pass
   finally: p.kill()
   return
  self.send_response(404);self.cors();self.end_headers()
ThreadingHTTPServer(('127.0.0.1',18081),H).serve_forever()
