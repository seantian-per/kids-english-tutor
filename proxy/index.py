# Aliyun Function Compute HTTP function: ASR proxy for Kids English Tutor
# Env vars to set in FC console:
#   DASHSCOPE_API_KEY = your Bailian API key (sk-...)
#   WORKSPACE_ID      = your Bailian workspace id (optional; leave empty to use dashscope.aliyuncs.com)
#   ALLOWED_ORIGIN    = https://seantian-per.github.io
import json
import os
import urllib.request

API_KEY = os.environ.get("DASHSCOPE_API_KEY", "")
WORKSPACE_ID = os.environ.get("WORKSPACE_ID", "")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "https://seantian-per.github.io")

if WORKSPACE_ID:
    UPSTREAM = f"https://{WORKSPACE_ID}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/chat/completions"
else:
    UPSTREAM = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"


def _resp(status, obj):
    return {
        "statusCode": status,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
        },
        "body": json.dumps(obj),
    }


def handler(event, context):
    # FC HTTP trigger passes event as bytes/str JSON with method/body fields,
    # or (newer runtimes) a dict. Handle both.
    if isinstance(event, (bytes, bytearray)):
        event = event.decode("utf-8", "ignore")
    if isinstance(event, str):
        try:
            event = json.loads(event)
        except Exception:
            event = {}
    method = (event.get("requestContext", {}).get("http", {}).get("method")
              or event.get("method") or "POST").upper()
    if method == "OPTIONS":
        return _resp(204, {})
    if not API_KEY:
        return _resp(500, {"error": "DASHSCOPE_API_KEY not set"})

    body = event.get("body") or "{}"
    if event.get("isBase64Encoded"):
        import base64
        body = base64.b64decode(body).decode("utf-8", "ignore")
    try:
        payload = json.loads(body)
    except Exception:
        return _resp(400, {"error": "invalid json"})
    audio_data_uri = payload.get("audio")  # data:audio/wav;base64,...
    if not audio_data_uri:
        return _resp(400, {"error": "missing audio"})

    upstream_body = json.dumps({
        "model": "qwen3-asr-flash",
        "messages": [{
            "role": "user",
            "content": [{"type": "input_audio",
                         "input_audio": {"data": audio_data_uri}}],
        }],
        "asr_options": {"language": "en"},
        "stream": False,
    }).encode("utf-8")
    req = urllib.request.Request(UPSTREAM, data=upstream_body, headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    })
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.loads(r.read().decode("utf-8"))
    except Exception as e:
        return _resp(502, {"error": f"upstream failed: {e}"})
    try:
        text = data["choices"][0]["message"]["content"]
    except Exception:
        return _resp(502, {"error": "unexpected upstream response", "raw": data})
    return _resp(200, {"text": text})
