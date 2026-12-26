import os, urllib.parse
from http.server import HTTPServer, BaseHTTPRequestHandler

DEST = os.path.abspath("public/host")
os.makedirs(DEST, exist_ok=True)

HTML = """<!doctype html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { background:#0b1120; color:#f8fafc; font-family:system-ui,sans-serif; padding:24px; }
  h2 { margin-top:0; color:#38bdf8; }
  .box { background:#111827; border:2px solid #334155; border-radius:16px; padding:20px; }
  input[type=file] { width:100%; padding:14px 0; color:#e2e8f0; font-size:16px; }
  button { width:100%; padding:16px; border:none; border-radius:12px; background:#22c55e;
           color:#020617; font-size:18px; font-weight:800; margin-top:12px; }
  #log { margin-top:18px; font-family:monospace; font-size:14px; line-height:1.6; }
</style>
</head>
<body>
  <h2>Upload 12 Host PNGs</h2>
  <div class="box">
    <p>Target: <code>public/host/</code> (keeps exact filenames)</p>
    <input id="files" type="file" multiple accept="image/png">
    <button onclick="uploadAll()">Upload Selected PNGs</button>
    <div id="log"></div>
  </div>
<script>
async function uploadAll() {
  const input = document.getElementById('files');
  const log = document.getElementById('log');
  if (!input.files.length) { log.innerHTML = 'Pick your PNG files first.'; return; }
  log.innerHTML = 'Uploading ' + input.files.length + ' file(s)...<br>';
  let done = 0;
  for (const file of input.files) {
    const res = await fetch('/upload', {
      method: 'POST',
      headers: { 'X-Filename': encodeURIComponent(file.name) },
      body: file
    });
    if (res.ok) {
      done++;
      log.innerHTML += '✅ ' + file.name + '<br>';
    } else {
      log.innerHTML += '❌ Failed: ' + file.name + '<br>';
    }
  }
  log.innerHTML += '<br><b>DONE: ' + done + ' / ' + input.files.length + ' uploaded. Return to Horus and press CTRL+C.</b>';
}
</script>
</body>
</html>"""

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(HTML.encode("utf-8"))

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        raw_name = urllib.parse.unquote(self.headers.get("X-Filename", "upload.png"))
        safe_name = os.path.basename(raw_name)
        data = self.rfile.read(length)
        out_path = os.path.join(DEST, safe_name)
        with open(out_path, "wb") as f:
            f.write(data)
        print(f"SAVED: {safe_name} ({len(data)} bytes)", flush=True)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"OK")

print("\n>>> OPEN IN CHROME: http://127.0.0.1:8085 <<<\n", flush=True)
HTTPServer(("127.0.0.1", 8085), Handler).serve_forever()
