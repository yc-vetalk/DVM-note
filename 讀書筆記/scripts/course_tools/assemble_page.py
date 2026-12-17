"""用 .src 內容檔組裝一個內頁（禽病學 week10–12 就是這樣做的）。

用法（在 repo 根目錄執行）：python3 讀書筆記/scripts/course_tools/assemble_page.py <頁面.src>

.src 格式（範例見同資料夾 範例_傳染性華氏囊病.src）：
  @@meta dir=DVM-note/大四上/反芻動物疾病學        ← 科目資料夾
  @@meta template=week02_眼科疾病.html            ← 同資料夾任一既有內頁，借用 header／script（不動它）
  @@meta file=week03_仔牛疾病.html                ← 輸出檔名
  @@meta crumb=仔牛疾病                            ← 麵包屑
  @@meta title=反芻動物疾病學：仔牛疾病              ← <title>（省略時用 crumb）
  @@meta h1=……   @@meta subtitle=……   @@meta source=……（資料來源欄）   @@meta date=2026-10-22
  @@meta pdf=仔牛疾病.pdf                          ← pdf/ 底下的講義檔名（側欄用）
  @@meta pdfpages=40                               ← 講義總頁數，超出的 p.N 不做連結
  @@meta imgdir=week03_仔牛疾病  @@meta prefix=calf ← 圖檔在 img/<imgdir>/<prefix>_pNNN.jpg
  @@group 目錄分組名稱
  @@sec id|icon|目錄文字|h2 標題 HTML
  ……該節內容 HTML……
  [[F:頁碼|圖說]] → 自動展開成 .figure（含「來源：課程講義 p.N」）
  [[S:投影片號|圖說]] → 講義一頁多張投影片時用（需 @@meta slides_per_page=2）；圖檔 img/<imgdir>/<prefix>_sNNN.jpg，
                       來源寫「課程講義 p.<頁>（投影片 N）」
  @@meta transcripts=名稱|逐字稿閱讀版檔名|錄音檔名;;名稱|…   ← 頁首「原始資料」列（比照 FASAVA）：逐字稿閱讀版放在 逐字稿/，
                       錄音在 逐字稿/錄音/（symlink，不進 git），公開網站自動隱藏錄音、改顯示「錄音只放在本機」
  [[C:頁碼|圖說]] → 左右對照：講義原圖（<prefix>_pNNN.jpg）＋疊上使用者 GoodNotes 手寫筆記的版本（<prefix>_nNNN.jpg），
                       窄螢幕自動上下排；點圖開新分頁看大圖

功能：產生 section 與編號、左側目錄、SECTION_NAMES；內文「p.N」自動變成 PDF 側欄連結；
模板沒有 PDF 側欄時自動插入（pdfpanel.css／pdfpanel.html）；印出沒用到的圖檔。
跨講義引用（例如「CIA 講義 p.13」）會連到本頁的 PDF，組裝後要手動改 href。
"""
import re, sys, os, html
REPO = os.getcwd()
SB = os.path.join(REPO, '讀書筆記/scripts/swine_page_builder/')
src = open(sys.argv[1], encoding='utf-8').read()
meta = dict(re.findall(r'^@@meta (\w+)=(.*)$', src, re.M))
ROOT = os.path.join(REPO, meta['dir']) + '/'
tpl = open(ROOT + meta['template'], encoding='utf-8').read()
toc, secs, cur, n = [], [], None, 0
for ln in src.split('\n'):
    if ln.startswith('@@meta'): continue
    if ln.startswith('@@group '):
        toc.append(f'    <div class="section-label"{"" if not toc else " style=\"margin-top:8px;\""}>{ln[8:].strip()}</div>'); continue
    if ln.startswith('@@sec '):
        sid, icon, label, h2 = ln[6:].split('|', 3); n += 1
        cur = dict(id=sid, label=label, h2=h2, body=[], n=n); secs.append(cur)
        toc.append(f'    <a{" class=\"active\"" if n == 1 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {label}</a>'); continue
    if cur is not None: cur['body'].append(ln)
imgdir, prefix, pdf = meta['imgdir'], meta['prefix'], meta['pdf']
maxpg = int(meta.get('pdfpages', 9999))
used = set()
def fig(m):
    p = int(m.group(1)); cap = m.group(2).strip()
    fn = f'img/{imgdir}/{prefix}_p{p:03d}.jpg'
    assert os.path.exists(ROOT + fn), '找不到圖檔 ' + fn
    used.add(fn); alt = re.sub(r'<[^>]+>', '', cap)[:60]
    return (f'<div class="figure"><img src="{fn}" alt="{html.escape(alt)}" loading="lazy">'
            f'<div class="figure-caption">{cap}</div><div class="figure-source">來源：課程講義 p.{p}</div></div>')
spp = int(meta.get('slides_per_page', 0) or 0)
def sfig(m):
    n = int(m.group(1)); cap = m.group(2).strip(); pg = (n + spp - 1) // spp
    fn = f'img/{imgdir}/{prefix}_s{n:03d}.jpg'
    assert spp and os.path.exists(ROOT + fn), '找不到圖檔 ' + fn
    used.add(fn); alt = re.sub(r'<[^>]+>', '', cap)[:60]
    return (f'<div class="figure"><img src="{fn}" alt="{html.escape(alt)}" loading="lazy">'
            f'<div class="figure-caption">{cap}</div><div class="figure-source">來源：課程講義 p.{pg}（投影片 {n}）</div></div>')
def cfig(m):
    p = int(m.group(1)); cap = m.group(2).strip()
    fo = f'img/{imgdir}/{prefix}_p{p:03d}.jpg'; fn = f'img/{imgdir}/{prefix}_n{p:03d}.jpg'
    for f in (fo, fn): assert os.path.exists(ROOT + f), '找不到圖檔 ' + f
    used.add(fo); used.add(fn); alt = html.escape(re.sub(r'<[^>]+>', '', cap)[:60])
    return (f'<div class="figure figure-compare"><div class="figure-compare__grid">'
            f'<a href="{fo}" target="_blank"><img src="{fo}" alt="{alt}" loading="lazy"><span class="figure-compare__label">講義原圖</span></a>'
            f'<a href="{fn}" target="_blank"><img src="{fn}" alt="{alt}（你的筆記）" loading="lazy"><span class="figure-compare__label figure-compare__label--mine">你的筆記</span></a></div>'
            f'<div class="figure-caption">{cap}</div><div class="figure-source">來源：課程講義 p.{p}；右圖疊上你的 GoodNotes 手寫與打字筆記（點圖可放大）</div></div>')
body = ''
for s in secs:
    b = re.sub(r'\[\[F:(\d+)\|(.*?)\]\]', fig, '\n'.join(s['body']).strip('\n'), flags=re.S)
    b = re.sub(r'\[\[S:(\d+)\|(.*?)\]\]', sfig, b, flags=re.S)
    b = re.sub(r'\[\[C:(\d+)\|(.*?)\]\]', cfig, b, flags=re.S)
    body += (f'\n    <!-- {s["id"].upper()} -->\n    <div class="section" id="section-{s["id"]}">\n'
             f'      <div class="section-head"><div class="section-num">{s["n"]}</div><h2>{s["h2"]}</h2></div>\n{b}\n    </div>\n')
parts = re.split(r'(<a\b.*?</a>|<[^>]+>)', body, flags=re.S)
def link(t):
    def r(m):
        if int(m.group(1)) > maxpg: return m.group(0)
        return f'<a class="pdf-link" href="pdf/{pdf}#page={m.group(1)}">p.{m.group(1)}{m.group(2)}</a>'
    return re.sub(r'(?<![A-Za-z])p\.(\d+)((?:[–-]\d+)?)', r, t)
body = ''.join(x if x.startswith('<') else link(x) for x in parts)
out = tpl
i = out.index('<main class="pagebody" id="mainContent">') + len('<main class="pagebody" id="mainContent">')
out = out[:i] + '\n' + body + '\n' + out[out.index('  </main>'):]
i = out.index('<nav class="toc">') + len('<nav class="toc">'); j = out.index('</nav>', i)
out = out[:i] + '\n' + '\n'.join(toc) + '\n  ' + out[j:]
sub = lambda pat, rep: re.sub(pat, rep, out, count=1, flags=re.S)
out = sub(r'<title>.*?</title>', f'<title>{meta.get("title", meta["crumb"])} - yc._vetalk</title>')
out = sub(r'<span class="current">.*?</span>', f'<span class="current">{meta["crumb"]}</span>')
out = sub(r'<h1 class="page-title">.*?</h1>', f'<h1 class="page-title">{meta["h1"]}</h1>')
out = sub(r'<p class="page-subtitle">.*?</p>', f'<p class="page-subtitle">{meta["subtitle"]}</p>')
out = re.sub(r'(<div class="meta-label">資料來源</div><div class="meta-value">).*?(</div>)', lambda m: m.group(1) + meta['source'] + m.group(2), out, count=1)
out = re.sub(r'(<div class="meta-label">最後更新</div><div class="meta-value">).*?(</div>)', lambda m: m.group(1) + meta['date'] + m.group(2), out, count=1)
# 頁首「原始資料」列（逐字稿閱讀版＋本機錄音），比照 FASAVA；先移除模板帶來的舊列
out = re.sub(r'\n\s*<div class="src-row">.*?</div><!--/src-row-->', '', out, flags=re.S)
if meta.get('transcripts'):
    from urllib.parse import quote
    q = lambda x: '/'.join(quote(y) for y in x.split('/'))
    pills = []
    for item in meta['transcripts'].split(';;'):
        name, page, audio = (item.split('|') + ['', ''])[:3]
        pills.append(f'<a href="逐字稿/{q(page)}">📝 逐字稿閱讀版{("：" + name) if name else ""}</a>')
        if audio:
            pills.append(f'<a class="src-row__local" href="逐字稿/錄音/{q(audio)}" target="_blank" rel="noopener">🎧 錄音{("：" + name) if name else ""}</a>')
    row = ('\n    <div class="src-row"><span class="src-row__label">原始資料</span>' + ''.join(pills) +
           '<span class="src-row__off" hidden>錄音只放在本機</span><a href="index.html">← 課程首頁</a>'
           '<script>(function(){var L=location.protocol==="file:"||/^(localhost|127\\.|192\\.168\\.|10\\.)/.test(location.hostname);'
           'if(!L){document.querySelectorAll(".src-row__local").forEach(function(a){a.remove()});'
           'document.querySelectorAll(".src-row__off").forEach(function(x){x.hidden=false})}})();</script></div><!--/src-row-->')
    k = out.index('<div class="meta-bar">')
    k = out.rindex('\n', 0, k)
    out = out[:k] + row + out[k:]
# 模板若帶自我測驗入口，先移除（之後用 add_quiz_entries.py 重加）
out = re.sub(r'<div class="meta-item"><div class="meta-label">自我測驗</div>.*?</div></div>\n\s*', '', out, flags=re.S)
out = re.sub(r'\s*<div class="section-label" style="margin-top:8px;">練習</div>\s*<a href="[^"]*" id="nav-quiz-link">.*?</a>', '', out, flags=re.S)
if 'id="pdfPanel"' in out:
    out = re.sub(r'href="pdf/[^"#]*\.pdf#page=1">在右側開啟講義', f'href="pdf/{pdf}#page=1">在右側開啟講義', out, count=1)
else:
    a = '<div class="meta-item"><div class="meta-label">整理狀態</div>'
    out = out.replace(a, f'<div class="meta-item"><div class="meta-label">講義 PDF</div><div class="meta-value"><a class="pdf-open-link" href="pdf/{pdf}#page=1">在右側開啟講義</a></div></div>\n      ' + a, 1)
    out = out.replace('</head>', open(SB + 'pdfpanel.css', encoding='utf-8').read() + '\n</head>', 1)
    out = out.replace('<script src="../../assets/nav-data.js"></script>', open(SB + 'pdfpanel.html', encoding='utf-8').read() + '\n<script src="../../assets/nav-data.js"></script>', 1)
sn = '\n'.join(f"  {s['id']}: {repr(s['label'])}," for s in secs)
out = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + sn + '\n};', out, count=1, flags=re.S)
open(ROOT + meta['file'], 'w', encoding='utf-8').write(out)
allimg = {f'img/{imgdir}/{f}' for f in os.listdir(ROOT + 'img/' + imgdir)} if os.path.isdir(ROOT + 'img/' + imgdir) else set()
print('sections', n, 'figs', len(used), 'unused', sorted(allimg - used))
