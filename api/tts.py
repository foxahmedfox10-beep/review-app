import asyncio
import urllib.parse
from http.server import BaseHTTPRequestHandler
import edge_tts

ALLOWED_VOICES = {
    "en-US-AndrewMultilingualNeural",
    "en-US-AvaMultilingualNeural",
    "en-US-BrianMultilingualNeural",
    "en-US-EmmaMultilingualNeural",
    "en-US-AriaNeural",
    "en-US-GuyNeural",
    "en-GB-RyanNeural",
    "en-GB-SoniaNeural",
}


async def synthesize_bytes(text: str, voice: str, rate_str: str) -> bytes:
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate_str)
    chunks = []
    async for chunk in comm.stream():
        if chunk.get("type") == "audio":
            chunks.append(chunk["data"])
    return b"".join(chunks)


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed.query)
        text = (params.get("text", [""])[0] or "").strip()
        voice = (params.get("voice", ["en-US-AndrewMultilingualNeural"])[0] or "en-US-AndrewMultilingualNeural").strip()
        try:
            rate_val = float(params.get("rate", ["0.96"])[0] or "0.96")
        except ValueError:
            rate_val = 0.96

        if not text:
            self.send_response(400)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"Missing text")
            return

        if len(text) > 1000:
            text = text[:1000]
        if voice not in ALLOWED_VOICES:
            voice = "en-US-AndrewMultilingualNeural"

        pct = max(-35, min(35, int(round((rate_val - 1.0) * 100))))
        rate_str = f"{pct:+d}%"

        try:
            audio_bytes = asyncio.run(synthesize_bytes(text, voice, rate_str))
            self.send_response(200)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Content-Length", str(len(audio_bytes)))
            self.send_header("Cache-Control", "public, max-age=31536000, s-maxage=31536000")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(audio_bytes)
        except Exception as e:
            self.send_response(502)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(f"TTS error: {e}".encode("utf-8"))
