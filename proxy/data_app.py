# Kids English Tutor - login + cloud mistake book
# Aliyun FC HTTP function (Flask, entry app.py, port 9000)
# Env vars: OSS_BUCKET, OSS_ENDPOINT (oss-cn-hangzhou.aliyuncs.com),
#           OSS_AK_ID, OSS_AK_SECRET, TOKEN_SECRET, ALLOWED_ORIGIN (optional)
import base64, hashlib, hmac, json, os, time, urllib.request, urllib.error
from email.utils import formatdate
from flask import Flask, request, jsonify

app = Flask(__name__)
BUCKET = os.environ.get("OSS_BUCKET", "")
ENDPOINT = os.environ.get("OSS_ENDPOINT", "oss-cn-hangzhou.aliyuncs.com")
AK_ID = os.environ.get("OSS_AK_ID") or os.environ.get("ALIBABA_CLOUD_ACCESS_KEY_ID", "")
AK_SECRET = os.environ.get("OSS_AK_SECRET") or os.environ.get("ALIBABA_CLOUD_ACCESS_KEY_SECRET", "")
TOKEN_SECRET = os.environ.get("TOKEN_SECRET", "change-me")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "https://seantian-per.github.io")

def cors(resp):
    resp.headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    return resp

@app.after_request
def add_cors(resp):
    return cors(resp)

def oss_request(method, key, body=None):
    date = formatdate(usegmt=True)
    content_type = "application/json" if body else ""
    token = os.environ.get("ALIBABA_CLOUD_SECURITY_TOKEN", "")
    canon = f"x-oss-security-token:{token}\n" if token else ""
    string_to_sign = f"{method}\n\n{content_type}\n{date}\n{canon}/{BUCKET}/{key}"
    sig = base64.b64encode(hmac.new(AK_SECRET.encode(), string_to_sign.encode(), hashlib.sha1).digest()).decode()
    url = f"https://{BUCKET}.{ENDPOINT}/{key}"
    req = urllib.request.Request(url, data=body, method=method)
    req.add_header("Date", date)
    req.add_header("Authorization", f"OSS {AK_ID}:{sig}")
    if token:
        req.add_header("x-oss-security-token", token)
    if content_type:
        req.add_header("Content-Type", content_type)
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()

def oss_get_json(key):
    status, data = oss_request("GET", key)
    if status == 200:
        return json.loads(data.decode())
    return None

def oss_put_json(key, obj):
    status, _ = oss_request("PUT", key, json.dumps(obj).encode())
    return status in (200, 201)

def hash_pw(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100000).hex()

def make_token(username):
    exp = int(time.time()) + 30 * 24 * 3600
    payload = f"{username}.{exp}"
    sig = hmac.new(TOKEN_SECRET.encode(), payload.encode(), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"

def check_token(token):
    try:
        username, exp, sig = token.rsplit(".", 2)
        payload = f"{username}.{exp}"
        good = hmac.new(TOKEN_SECRET.encode(), payload.encode(), hashlib.sha256).hexdigest()
        if hmac.compare_digest(sig, good) and int(exp) > time.time():
            return username
    except Exception:
        pass
    return None

def valid_username(u):
    return u and 2 <= len(u) <= 32 and all(c.isalnum() or c in "_-" for c in u)

@app.route("/", methods=["GET"])
def health():
    return jsonify({"ok": True, "bucket_set": bool(BUCKET), "key_set": bool(AK_ID)})

@app.route("/", methods=["OPTIONS"])
def options():
    return ("", 204)

@app.route("/register", methods=["POST"])
def register():
    d = request.get_json(force=True, silent=True) or {}
    u, p = (d.get("username") or "").strip(), d.get("password") or ""
    if not valid_username(u) or len(p) < 4:
        return jsonify({"error": "username 2-32 chars (letters/digits/_/-), password at least 4 chars"}), 400
    if oss_get_json(f"users/{u}.json"):
        return jsonify({"error": "username already exists"}), 409
    salt = os.urandom(8).hex()
    oss_put_json(f"users/{u}.json", {"salt": salt, "hash": hash_pw(p, salt), "created": int(time.time())})
    return jsonify({"token": make_token(u), "username": u})

@app.route("/login", methods=["POST"])
def login():
    d = request.get_json(force=True, silent=True) or {}
    u, p = (d.get("username") or "").strip(), d.get("password") or ""
    rec = oss_get_json(f"users/{u}.json") if valid_username(u) else None
    if not rec or not hmac.compare_digest(rec["hash"], hash_pw(p, rec["salt"])):
        return jsonify({"error": "wrong username or password"}), 401
    return jsonify({"token": make_token(u), "username": u})

def auth_user():
    token = (request.headers.get("Authorization") or "").replace("Bearer ", "")
    return check_token(token)

@app.route("/mistakes", methods=["GET"])
def get_mistakes():
    u = auth_user()
    if not u:
        return jsonify({"error": "not logged in"}), 401
    data = oss_get_json(f"mistakes/{u}.json") or {"mistakes": []}
    return jsonify(data)

@app.route("/mistakes", methods=["POST"])
def save_mistakes():
    u = auth_user()
    if not u:
        return jsonify({"error": "not logged in"}), 401
    d = request.get_json(force=True, silent=True) or {}
    mistakes = d.get("mistakes")
    if not isinstance(mistakes, list) or len(mistakes) > 2000:
        return jsonify({"error": "bad data"}), 400
    oss_put_json(f"mistakes/{u}.json", {"mistakes": mistakes, "updated": int(time.time())})
    return jsonify({"ok": True, "count": len(mistakes)})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=9000)
