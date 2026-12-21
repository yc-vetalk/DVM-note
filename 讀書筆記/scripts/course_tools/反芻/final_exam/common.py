"""反芻動物疾病學 期末考古／期末模擬考 共用工具。

兩個產生器（build_kaogu.py、build_mock.py）都從這裡拿：
- 模板：借 week11_代謝疾病.html 的 head（含 PDF 側欄樣式）、header、尾端 script（目錄高亮、搜尋、PDF 側欄）。
- 標記：{gi:12} → 講義 PDF 頁碼連結；{gi:12-14} → 範圍；[[w09:bloat|文字]] → 筆記頁連結。
- 題目卡片：mcq()、saq()，答案一律放在 <details class="quiz-reveal">。
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/反芻動物疾病學'
TPL = SUB / 'week11_代謝疾病.html'

PDF = {'gi': '非傳染性腸胃道疾病', 'loco': '運動器疾病', 'dairy': '乳牛疾病',
       'repro': '牛雌性生殖道疾病', 'meta': '代謝疾病'}
PAGE = {'w01b': 'week01_轉換期低血鈣與DCAD', 'w03': 'week03_仔牛疾病', 'w04o': 'week04_牛傳染病_其他疾病', 'w04r': 'week04_牛傳染病_呼吸道疾病', 'w05': 'week05_羊傳染病',
        'w06': 'week06_羊理學檢查', 'w08': 'week08_乳房炎與預防管理',
        'w09': 'week09_非傳染性腸胃道疾病', 'w10': 'week10_運動器疾病', 'w11': 'week11_代謝疾病',
        'w12': 'week12_乳牛疾病', 'w13': 'week13_牛雌性生殖道疾病',
        'kz': '期中考古', 'gk': '期末國考', 'kg': '期末考古', 'mk': '期末模擬考'}


def mk(s):
    s = re.sub(r'\{(gi|loco|dairy|repro|meta):(\d+)(?:-(\d+))?\}',
               lambda m: f'<a class="pdf-link" href="pdf/{PDF[m[1]]}.pdf#page={m[2]}">p.{m[2]}' + (f'–{m[3]}' if m[3] else '') + '</a>', s)
    s = re.sub(r'\[\[(\w+):([a-z0-9-]+)\|([^\]]+)\]\]',
               lambda m: f'<a href="{PAGE[m[1]]}.html#section-{m[2]}">{m[3]}</a>', s)
    return s


def table(head, rows, small=False):
    th = ''.join(f'<th>{h}</th>' for h in head)
    tr = '\n'.join('<tr>' + ''.join(f'<td>{mk(c)}</td>' for c in r) + '</tr>' for r in rows)
    st = ' style="font-size:.92em"' if small else ''
    return f'<div class="table-wrap"{st}><table><thead><tr>{th}</tr></thead><tbody>\n{tr}\n</tbody></table></div>\n'


def alert(kind, label, text):
    return f'<div class="alert alert-{kind}"><div class="alert-label">{label}</div><p>{mk(text)}</p></div>\n'


def fig(src, cap, source):
    return (f'<div class="figure"><img src="{src}" alt="{cap}" loading="lazy">'
            f'<div class="figure-caption">{mk(cap)}</div><div class="figure-source">{mk(source)}</div></div>\n')


L = 'ABCDEFGH'


def _tail(it):
    out = ''
    if it.get('ext'):
        out += '<div class="kg-ext"><div class="kg-ext__t">延伸重點</div><ul>' + ''.join(f'<li>{mk(x)}</li>' for x in it['ext']) + '</ul></div>'
    if it.get('warn'):
        out += f'<div class="alert alert-warn"><div class="alert-label">注意</div><p>{mk(it["warn"])}</p></div>'
    if it.get('links'):
        out += '<p class="quiz-explain kg-ref">對應筆記：' + '、'.join(mk(x) for x in it['links']) + '</p>'
    return out


def mcq(it, kind='單選'):
    assert len(it['ex']) == len(it['opts']), it['id']
    for c in it['ans']:
        assert L.index(c) < len(it['opts']), it['id']
    opts = ''.join(f'<li>({L[i]}) {mk(o)}</li>' for i, o in enumerate(it['opts']))
    ans = ''.join(f'({c})' for c in it['ans'])
    ex = ''.join(f'<p class="quiz-explain"><strong>({L[i]}) {"✓" if L[i] in it["ans"] else "✗"}</strong> {mk(e)}</p>' for i, e in enumerate(it['ex']))
    pre = f'<p class="quiz-explain">{mk(it["lead"])}</p>' if it.get('lead') else ''
    figure = it.get('fig', '')
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-mcq">{kind}</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{mk(it['q'])}</div>
  {figure}<ul class="quiz-options">{opts}</ul>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：{ans}</div>{pre}{ex}{_tail(it)}</details>
</div>
'''


def saq(it, kind='手寫'):
    ans = it.get('ans')
    a = f'<div class="quiz-answer correct">答案：{mk(ans)}</div>' if ans else ''
    ex = ''.join(mk(e) if e.lstrip().startswith('<div') else f'<p class="quiz-explain">{mk(e)}</p>' for e in it.get('ex', []))
    figure = it.get('fig', '')
    afig = it.get('afig', '')
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-saq">{kind}</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{mk(it['q'])}</div>
  {figure}<details class="quiz-reveal"><summary></summary>{a}{ex}{afig}{_tail(it)}</details>
</div>
'''


EXTRA_CSS = '''
.kg-ext{margin:.6rem 0;padding:.55rem .8rem;border-left:3px solid var(--accent,#8a6a4f);background:var(--bg-soft,#f7f4ef);border-radius:4px;font-size:.93em}
.kg-ext__t{font-weight:700;font-size:.85em;letter-spacing:.04em;margin-bottom:.2rem}
.kg-ext ul{margin:.2rem 0 0 1.1rem;padding:0}
.kg-ref{font-size:.9em}
.quiz-item{scroll-margin-top:80px}
.bg-tables{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;align-items:start}
.blank{display:inline-block;min-width:4.5em;border-bottom:1px solid currentColor;text-align:center;margin:0 .15em}
'''


def section(i, sid, name, desc, body):
    d = f'<p class="section-desc">{mk(desc)}</p>\n' if desc else ''
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{name}</h2></div>
{d}{mk(body)}
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''


def assemble(out, title, crumb, h1, subtitle, meta, secs):
    """secs: [(sid, name, icon, group, desc, body)]"""
    tpl = TPL.read_text(encoding='utf-8')
    head = tpl[:tpl.index('<body class="ah">')]
    head = re.sub(r'<title>.*?</title>', f'<title>{title} - yc._vetalk</title>', head, count=1)
    head = head.replace('</style>', EXTRA_CSS + '</style>', 1)
    body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
    tail = tpl[tpl.index('  </main>'):]
    names = ',\n'.join(f"  {sid}: '{name}'" for sid, name, *_ in secs)
    tail = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + names + ',\n};', tail, count=1, flags=re.S)
    metas = ''.join(f'<div class="meta-item"><div class="meta-label">{k}</div><div class="meta-value">{v}</div></div>' for k, v in meta)
    pagehead = f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">反芻動物疾病學</a><span class="sep">›</span><span class="current">{crumb}</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">{h1}</h1>
      <p class="page-subtitle">{subtitle}</p>
    </div>
    <div class="meta-bar">{metas}</div>
  </div>
</section>
'''
    toc = ['<div class="pagewrap">\n  <nav class="toc">']
    last = None
    for k, (sid, name, icon, group, *_) in enumerate(secs):
        if group != last:
            toc.append(f'    <div class="section-label"{"" if last is None else " style=\"margin-top:8px;\""}>{group}</div>')
            last = group
        toc.append(f'    <a{" class=\"active\"" if k == 0 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>')
    toc.append('  </nav>\n\n  <main class="pagebody" id="mainContent">')
    body = ''.join(section(i, sid, name, desc, content) for i, (sid, name, icon, group, desc, content) in enumerate(secs, 1))
    html_ = head + body_head + pagehead + '\n'.join(toc) + '\n' + body + '\n' + tail
    # 檢查：所有 #section- 連結都存在
    for m in re.finditer(r'href="([^"#]+\.html)#section-([a-z0-9-]+)"', html_):
        page, sid = m[1], m[2]
        tgt = SUB / page
        if page == out.name:
            ok = f'id="section-{sid}"' in html_
        else:
            ok = tgt.exists() and f'id="section-{sid}"' in tgt.read_text(encoding='utf-8')
        assert ok, f'壞連結 {page}#section-{sid}'
    for m in re.finditer(r'href="pdf/([^"#]+)#page=\d+"', html_):
        assert (SUB / 'pdf' / m[1]).exists(), m[1]
    for m in re.finditer(r'src="(img/[^"]+)"', html_):
        assert (SUB / m[1]).exists(), m[1]
    out.write_text(html_, encoding='utf-8')
    print('wrote', out.relative_to(ROOT), '；章節', len(secs), '；題目', body.count('class="quiz-item"'))
