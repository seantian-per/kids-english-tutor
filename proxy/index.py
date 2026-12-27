# Aliyun Function Compute HTTP (web) function: ASR proxy for Kids English Tutor
# Env vars to set in FC console:
#   DASHSCOPE_API_KEY = your Bailian API key (sk-...)
#   WORKSPACE_ID      = your Bailian workspace id (optional)
#   ALLOWED_ORIGIN    = https://seantian-per.github.io
import json
import os
import urllib.request

from flask import Flask, request, jsonify

app = Flask(__name__)

API_KEY = os.environ.get("DASHSCOPE_API_KEY", "")
WORKSPACE_ID = os.environ.get("WORKSPACE_ID", "")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "https://seantian-per.github.io")

if WORKSPACE_ID:
    UPSTREAM = f"https://{WORKSPACE_ID}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/chat/completions"
else:
    UPSTREAM = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions"


@app.after_request
def add_cors(resp):
    resp.headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN
    resp.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS, GET"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return resp


@app.route("/", methods=["GET"])
def health():
    return jsonify({"ok": True, "key_set": bool(API_KEY)})


@app.route("/", methods=["OPTIONS"])
def options():
    return ("", 204)


@app.route("/", methods=["POST"])
def recognize():
    if not API_KEY:
        return jsonify({"error": "DASHSCOPE_API_KEY not set"}), 500
    payload = request.get_json(silent=True) or {}
    audio_data_uri = payload.get("audio")
    if not audio_data_uri:
        return jsonify({"error": "missing audio"}), 400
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
        detail = ""
        try:
            detail = e.read().decode("utf-8", "ignore")[:500]
        except Exception:
            pass
        return jsonify({"error": f"upstream failed: {e}", "detail": detail}), 502
    try:
        text = data["choices"][0]["message"]["content"]
    except Exception:
        return jsonify({"error": "unexpected upstream response", "raw": data}), 502
    return jsonify({"text": text})


@app.route("/tts", methods=["OPTIONS"])
def tts_options():
    return ("", 204)


@app.route("/tts", methods=["POST"])
def synthesize():
    if not API_KEY:
        return jsonify({"error": "DASHSCOPE_API_KEY not set"}), 500
    payload = request.get_json(silent=True) or {}
    text = (payload.get("text") or "").strip()[:600]
    if not text:
        return jsonify({"error": "missing text"}), 400
    voice = payload.get("voice") or "Jennifer"
    if voice not in ("Jennifer", "Cherry", "Elias", "Serena"):
        voice = "Jennifer"
    body = json.dumps({
        "model": "qwen3-tts-instruct-flash",
        "input": {"text": text, "voice": voice, "language_type": "English"},
        "parameters": {
            "instructions": "Speak like a warm, friendly real teacher sitting next to a young child: natural human intonation with gentle ups and downs, clear and unhurried, smiling and encouraging, with natural pauses. Never robotic, never flat, never like a newsreader or advertisement.",
            "optimize_instructions": True,
        },
    }).encode("utf-8")
    def call(body_bytes):
        req = urllib.request.Request(
            "https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation",
            data=body_bytes, headers={
                "Authorization": f"Bearer {API_KEY}",
                "Content-Type": "application/json",
            })
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode("utf-8"))

    try:
        data = call(body)
        if not (data.get("output") or {}).get("audio", {}).get("url"):
            raise ValueError("no audio url")
    except Exception:
        plain = json.dumps({
            "model": "qwen3-tts-flash",
            "input": {"text": text, "voice": voice, "language_type": "English"},
        }).encode("utf-8")
        try:
            data = call(plain)
        except Exception as e:
            detail = ""
            try:
                detail = e.read().decode("utf-8", "ignore")[:500]
            except Exception:
                pass
            return jsonify({"error": f"tts upstream failed: {e}", "detail": detail}), 502
    try:
        url = data["output"]["audio"]["url"]
    except Exception:
        return jsonify({"error": "unexpected tts response", "raw": data}), 502
    return jsonify({"url": url})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=9000)
