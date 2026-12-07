#!/usr/bin/env python3
"""筆記網站本機伺服器：只開放 DVM-note/、上群AH/、textbook/、研討會講義/，其他資料夾（病歷等）一律拒絕。
本機（127.0.0.1）免金鑰；其他裝置（手機）第一次需帶 ?key=金鑰，之後以 cookie 記住。
金鑰存在 repo 根目錄的 .notes_server_key（已列入 .gitignore）。"""
import http.server, os, sys, urllib.parse
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KEY = open(os.path.join(ROOT, '.notes_server_key')).read().strip()
ALLOWED = ('/DVM-note/', '/textbook/', '/上群AH/', '/研討會講義/')

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def _authorized(self):
        if self.client_address[0] in ('127.0.0.1', '::1'): return True, False
        q = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
        if q.get('key', [''])[0] == KEY: return True, True
        return ('notes_key=' + KEY) in (self.headers.get('Cookie') or ''), False
    def _check(self):
        path = urllib.parse.unquote(urllib.parse.urlsplit(self.path).path)
        if '..' in path or not path.startswith(ALLOWED):
            self.send_error(403, 'Forbidden'); return False
        ok, set_cookie = self._authorized()
        if not ok:
            self.send_error(403, 'Key required'); return False
        self._set_cookie = set_cookie
        return True
    def end_headers(self):
        if getattr(self, '_set_cookie', False):
            self.send_header('Set-Cookie', f'notes_key={KEY}; Path=/; Max-Age=31536000; SameSite=Lax')
        # 每次都向伺服器確認是否有新版（沒變就回 304，很快），避免手機一直用舊的 JS／CSS
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()
    def do_GET(self):
        if not self._check(): return
        if self.headers.get('Range') and self._range(): return
        super().do_GET()
    # 音檔要能跳到指定時間（逐字稿點時間戳），瀏覽器會送 Range: bytes=起-訖，SimpleHTTPRequestHandler 不支援
    def _range(self):
        p = self.translate_path(self.path)
        m = __import__('re').match(r'bytes=(\d*)-(\d*)$', self.headers['Range'].strip())
        if not m or not os.path.isfile(p): return False
        size = os.path.getsize(p)
        a, b = m.groups()
        if a == '': start, end = max(0, size - int(b or 0)), size - 1
        else: start, end = int(a), min(int(b) if b else size - 1, size - 1)
        if start >= size or start > end:
            self.send_response(416); self.send_header('Content-Range', f'bytes */{size}'); self.end_headers(); return True
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(p))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        with open(p, 'rb') as f:
            f.seek(start); left = end - start + 1
            while left > 0:
                chunk = f.read(min(1 << 16, left))
                if not chunk: break
                self.wfile.write(chunk); left -= len(chunk)
        return True
    def do_HEAD(self):
        if self._check(): super().do_HEAD()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
http.server.ThreadingHTTPServer(('0.0.0.0', port), H).serve_forever()
