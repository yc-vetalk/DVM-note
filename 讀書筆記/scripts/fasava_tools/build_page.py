"""FASAVA 研討會筆記頁產生器：meta.json＋body.html → 上群AH/研討會/<檔名>.html

meta 欄位：
  title, h1, subtitle, day（"1101"）, sessions（"1101|B|1"，多節用空白隔開）, when, source, status, footer,
  out（輸出檔名，不含路徑）, img（img 子資料夾）, date（預設今天）,
  pdfs: [[檔名, 按鈕文字, data-label]],
  src:  {"K1": {"file": "...pdf", "label": "講義", "who": "Hakhyun Kim"}},
  groups: [[目錄組名, [section id, ...]], ...], icons: {section id: emoji}
body 簡寫：
  {{N}}                         節編號（依出現順序）
  {{SRC K1 3-5;K1 9}}           「📎 講義原文：講義 p.3–5、講義 p.9」
  {{PDF K1 7}}                  內文頁碼連結
  {{FIG K1 12|標題}}說明§§圖中第三方出處}}   投影片截圖（img/<img>/K1_p12.jpg，由 crop.py 產生）
用法：python3 build_page.py meta.json body.html
版面（head、目錄、script）沿用 TEMPLATE 頁，改模板頁即可跟著改。"""
import datetime, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
AH = ROOT / '上群AH'
TEMPLATE = AH / '研討會' / '犬貓糖尿病的轉型.html'
BASE = '../../研討會講義/FASAVA2026/'


def build(meta_path, body_path):
    m = json.load(open(meta_path, encoding='utf-8'))
    body = open(body_path, encoding='utf-8').read()
    src = m.get('src', {})

    def pdf_link(k, a, b=None, text=None):
        s = src[k]
        t = text or f"{s['label']} p.{a}" + (f'–{b}' if b and b != a else '')
        return f'<a class="fig-link" href="{BASE}{s["file"]}#page={a}" data-label="{s["label"]} p.{a}">{t}</a>'

    def fig(mt):
        k, p, title, cap = mt.group(1), int(mt.group(2)), mt.group(3).strip(), mt.group(4).strip()
        cap, _, orig = cap.partition('§§')
        orig = f'投影片中的圖表出自：{orig.strip()}。' if orig.strip() else ''
        s = src[k]
        return (f'<figure class="figure">\n'
                f'        <img src="img/{m["img"]}/{k}_p{p:02d}.jpg" alt="{title}" loading="lazy" style="max-width:100%;height:auto;">\n'
                f'        <figcaption class="figure-caption"><strong>{title}</strong>　{cap.strip()}</figcaption>\n'
                f'        <div class="figure-source">{orig}來源：{s["who"]}，FASAVA 2026 {pdf_link(k, p, text=s["label"] + "第 " + str(p) + " 頁")}；經講者同意轉載（依使用者回報，我未見書面同意）。</div>\n'
                f'      </figure>')

    def src_fn(mt):
        out = []
        for part in mt.group(1).split(';'):
            k, r = part.split()
            a, _, b = r.partition('-')
            out.append(pdf_link(k, int(a), int(b) if b else None))
        return f'<p style="font-size:11.5px;color:var(--text3);margin:2px 0 8px 0;">📎 講義原文：{"、".join(out)}</p>'

    n = [0]
    def num(_):
        n[0] += 1
        return str(n[0])

    body = re.sub(r'\{\{N\}\}', num, body)
    body = re.sub(r'\{\{FIG ([A-Z]\d) (\d+)\|(.*?)\}\}(.*?)\}\}', fig, body, flags=re.S)
    body = re.sub(r'\{\{SRC (.*?)\}\}', src_fn, body)
    body = re.sub(r'\{\{PDF ([A-Z]\d) (\d+)\}\}', lambda mt: pdf_link(mt.group(1), int(mt.group(2))), body)
    left = re.findall(r'\{\{.*?\}\}', body)
    if left:
        raise SystemExit('沒展開的簡寫：' + str(left[:5]))

    secs = re.findall(r'<div class="section" id="section-([\w-]+)">.*?<h2>(.*?)(?: <span|</h2>)', body, re.S)
    names = {k: re.sub('<.*?>', '', v).strip() for k, v in secs}
    grouped = [s for _, ss in m['groups'] for s in ss]
    missing = [k for k, _ in secs if k not in grouped]
    assert not missing, f'sections not in groups: {missing}'
    toc, first = [], True
    for g, ss in m['groups']:
        toc.append(f'    <div class="section-label">{g}</div>')
        for s in ss:
            cls = ' class="active"' if first else ''
            first = False
            toc.append(f'    <a{cls} onclick="showSection(\'{s}\')" id="nav-{s}"><span class="nav-icon">{m.get("icons", {}).get(s, "•")}</span> {names[s]}</a>')
    btns = '\n'.join(f'      <a class="btn fig-link" href="{BASE}{f}#page=1" data-label="{lab} p.1">📄 {t}</a>' for f, t, lab in m['pdfs'])
    date = m.get('date', datetime.date.today().isoformat())

    tpl = open(TEMPLATE, encoding='utf-8').read()
    head = tpl[:tpl.index('<section class="pagehead">')]
    head = re.sub(r'<title>.*?</title>', f'<title>{m["title"]} - 上群動物醫院</title>', head, count=1)
    tail = tpl[tpl.index('<script>\nfunction showSection'):]
    sn = 'const SECTION_NAMES = {\n' + ',\n'.join(f"  {k}: '{names[k]}'" for k, _ in secs) + '\n};'
    tail = re.sub(r'const SECTION_NAMES = \{.*?\};', lambda _: sn, tail, count=1, flags=re.S)

    page = f'''{head}<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../index.html">上群動物醫院 首頁</a>
      <span class="sep">›</span>
      <a href="../FASAVA2026/index.html#{m['day']}">FASAVA 2026</a>
      <span class="sep">›</span>
      <span class="current">{m['title']}</span>
    </div>

    <div class="page-head">
      <h1 class="page-title">{m['h1']}</h1>
      <p class="page-subtitle">{m['subtitle']}</p>
    </div>
    <div class="pagehead__actions">
{btns}
    </div>
    <div class="fas-sources" data-sessions="{m['sessions']}"></div>

    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">場次</div><div class="meta-value">{m['when']}</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">{m['source']}</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{date}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">{m['status']}</div></div>
    </div>
  </div>
</section>

<div class="pagewrap">
  <nav class="toc">
{chr(10).join(toc)}
  </nav>

  <main class="pagebody" id="mainContent">
{body.rstrip()}

    <footer class="note-footer">
      {m['footer']}
    </footer>

  </main>
</div>

{tail}'''
    out = AH / '研討會' / m['out']
    out.write_text(page, encoding='utf-8')
    print(out.relative_to(ROOT), len(secs), 'sections')


if __name__ == '__main__':
    build(*sys.argv[1:3])
