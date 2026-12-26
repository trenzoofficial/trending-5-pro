import os, glob
from http.server import HTTPServer, BaseHTTPRequestHandler

HOST_DIR = os.path.abspath("public/host")

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith("/img/"):
            fn = os.path.basename(self.path[5:])
            p = os.path.join(HOST_DIR, fn)
            if os.path.exists(p):
                self.send_response(200)
                self.send_header("Content-Type", "image/png")
                self.end_headers()
                self.wfile.write(open(p, "rb").read())
                return
        files = sorted(os.path.basename(f) for f in glob.glob(os.path.join(HOST_DIR, "*.png")))
        cards = "".join(
            f'<div class="c"><img src="/img/{f}"><div>{f}</div></div>' for f in files
        )
        html = f"""<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
        <style>body{{background:#0f172a;color:#facc15;font-family:monospace;margin:8px}}
        .g{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}}
        .c{{background:#1e293b;border:1px solid #475569;border-radius:8px;padding:4px;text-align:center;font-size:12px;font-weight:700}}
        img{{width:100%;height:115px;object-fit:contain;display:block;margin-bottom:4px}}</style></head>
        <body><div class="g">{cards}</div></body></html>"""
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        self.wfile.write(html.encode())

print(">>> OPEN IN CHROME: http://127.0.0.1:8085 <<<", flush=True)
HTTPServer(("127.0.0.1", 8085), H).serve_forever()
