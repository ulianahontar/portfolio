"""Render the CV pages to PDF: python3 tools/cv_pdf.py  (then run node build.mjs again)."""
import subprocess, threading, http.server, functools, socketserver, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
subprocess.run(['node', 'build.mjs'], cwd=root, check=True)
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root / 'dist'))
handler.log_message = lambda *a: None
srv = socketserver.TCPServer(('127.0.0.1', 0), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    for path, name in [('/cv/', 'Uliana-Hontar-CV.pdf'), ('/ua/cv/', 'Uliana-Hontar-CV-UA.pdf')]:
        pg.goto(f'http://127.0.0.1:{port}{path}', wait_until='networkidle')
        pg.wait_for_timeout(800)
        over = pg.evaluate("(() => { const s = document.querySelector('.sheet'); return s.scrollHeight - s.clientHeight; })()")
        print(path, 'overflow px:', over)
        pg.emulate_media(media='print')
        pg.pdf(path=str(root / 'public' / 'cv' / name), format='A4', print_background=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        pg.emulate_media(media='screen')
    b.close()
srv.shutdown()
subprocess.run(['node', 'build.mjs'], cwd=root, check=True)
