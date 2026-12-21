"""禽病學期末模擬考頁面產生器。

用法：python3 讀書筆記/scripts/course_tools/禽病學/mock_final/build.py
讀 data_*.py 的題目，借 期末統整.html 的 head／header／script，輸出 DVM-note/大四上/禽病學/期末模擬考.html，
並印出各講義的出題數與結構檢查結果。改題目請改 data_*.py 再重跑。
"""
import re, sys, html
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data_mcq import GENERAL, VIRUS
from data_mcq2 import BACT, PROTO, MULTI
from data_hand import FIG, FILL
from data_essay import ESSAY, CASE

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/禽病學'
TPL = SUB / '期末統整.html'
OUT = SUB / '期末模擬考.html'

WEEKS = {}
for f in sorted(SUB.glob('week*.html')):
    n = int(f.name[4:6])
    topic = f.stem.split('_', 1)[1]
    WEEKS[n] = (f.name, topic)
FINAL = list(range(13, 34))
for n in FINAL:
    assert n in WEEKS and (SUB / 'pdf' / (WEEKS[n][1] + '.pdf')).exists(), n

# ---------- 標記轉換 ----------
def pdf(n, a, b=None):
    t = f'p.{a}' + (f'–{b}' if b else '')
    return f'<a class="pdf-link" href="pdf/{WEEKS[n][1]}.pdf#page={a}">{t}</a>'

def mk(s):
    s = re.sub(r'\{(\d+):(\d+)(?:-(\d+))?\}', lambda m: pdf(int(m[1]), m[2], m[3]), s)
    s = re.sub(r'\[\[(\d+):([a-z0-9-]+)\|([^\]]+)\]\]',
               lambda m: f'<a href="{WEEKS[int(m[1])][0]}#section-{m[2]}">{m[3]}</a>', s)
    return s

def wlink(n):
    return f'<a href="{WEEKS[n][0]}">第 {n} 份・{WEEKS[n][1]}</a>'

def wlinks(ws):
    return '、'.join(wlink(n) for n in ws)

L = 'ABCDEFGH'

# ---------- 各題型 ----------
def render_choice(it, multi=False):
    typ = '多選（寫出所有代號）' if multi else '單選'
    opts = ''.join(f'<li>({L[i]}) {o}</li>' for i, o in enumerate(it['opts']))
    ans = ''.join(f'({c})' for c in it['ans'])
    assert len(it['ex']) == len(it['opts']), it['id']
    for c in it['ans']:
        assert L.index(c) < len(it['opts']), it['id']
    exp = '<br>'.join(f'({L[i]}) {mk(e)}' for i, e in enumerate(it['ex']))
    note = f'<div class="alert alert-info"><div class="alert-label">重點</div><p>{mk(it["note"])}</p></div>' if it.get('note') else ''
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-mcq">{typ}</span> <span class="mq-pts">3 分</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{it['q']}</div>
  <ul class="quiz-options">{opts}</ul>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：{ans}</div><p class="quiz-explain">{exp}</p>{note}<p class="quiz-explain mq-ref">對應講義：{wlinks(it['w'])}</p></details>
</div>'''

def render_fig(it):
    n, p = it['src']
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-saq">手寫（看圖）</span> <span class="mq-pts">{it['pts']} 分</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{it['q']}</div>
  <div class="figure mq-fig"><img src="img/{it['img']}" alt="看圖題 {it['id']}" loading="lazy"><div class="figure-source">來源：課程講義截圖（出處寫在答案裡）</div></div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">參考答案</div><p class="quiz-explain">{mk(it['ans'])}</p><p class="quiz-explain">{mk(it['ex'])}</p><p class="quiz-explain mq-ref">圖片出處：第 {n} 份講義 {pdf(n, p)}；對應講義：{wlinks(it['w'])}</p></details>
</div>'''

CIRC = '①②③④⑤⑥'
def render_fill(it):
    blanks = len(it['ans'])
    assert it['q'].count('（　') == blanks, it['id']
    ans = '　'.join(f'{CIRC[i]} {a}' for i, a in enumerate(it['ans']))
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-saq">手寫（填空）</span> <span class="mq-pts">{blanks} 格・{blanks * 2} 分</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{it['q']}</div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">{ans}</div><p class="quiz-explain">{mk(it['ex'])}</p><p class="quiz-explain mq-ref">對應講義：{wlinks(it['w'])}</p></details>
</div>'''

def notelinks(links):
    return '、'.join(f'<a href="{WEEKS[n][0]}#section-{s}">{t}</a>' for n, s, t in links)

def render_essay(it):
    tot = sum(p for p, _ in it['rubric'])
    assert tot == it['pts'], (it['id'], tot)
    rows = ''.join(f'<tr><td class="mq-num">{p}</td><td>{mk(t)}</td></tr>' for p, t in it['rubric'])
    model = f'<p class="quiz-explain">{mk(it["model"])}</p>' if it.get('model') else ''
    return f'''<div class="quiz-item" id="q-{it['id']}"><span class="quiz-type quiz-type-saq">手寫（問答）</span> <span class="mq-pts">{it['pts']} 分</span> <span class="mq-tag">{it['tag']}</span>
  <div class="quiz-q"><strong>{it['id']}</strong>　{it['q']}</div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">評分重點（共 {it['pts']} 分）</div>
  <div class="table-wrap"><table class="mq-rubric"><thead><tr><th>分</th><th>得分關鍵</th></tr></thead><tbody>{rows}</tbody></table></div>{model}
  <p class="quiz-explain mq-ref">對應筆記：{notelinks(it['links'])}</p></details>
</div>'''

def render_case(it):
    tot = sum(s[1] for s in it['sub'])
    assert tot == it['pts'], (it['id'], tot)
    subs = ''
    for i, (q, p, a) in enumerate(it['sub'], 1):
        subs += f'''<div class="quiz-item" id="q-{it['id']}-{i}"><span class="quiz-type quiz-type-vignette">病例</span> <span class="mq-pts">{p} 分</span>
  <div class="quiz-q"><strong>{it['id']}-{i}</strong>　{q}</div>
  <details class="quiz-reveal"><summary></summary><p class="quiz-explain">{mk(a)}</p></details>
</div>
'''
    return f'''<h3 id="q-{it['id']}">{it['id']}　{it['title']}（{it['pts']} 分）</h3>
<div class="mq-scene"><div class="mq-scene__label">情境</div><p>{it['scene']}</p></div>
{subs}<p class="quiz-explain mq-ref">對應筆記：{notelinks(it['links'])}</p>'''

# ---------- 組頁 ----------
FOOT = '<footer class="note-footer">題目為整理者依本學期講義與本站筆記自編的模擬題，不是考古題；考試範圍與答案以老師上課為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'

SECTIONS = [
    ('abstract', '怎麼用這頁', '⭐'),
    ('mcq-general', '選擇題：總論', '🐣'),
    ('mcq-virus', '選擇題：病毒、黴菌、營養', '🦠'),
    ('mcq-bact', '選擇題：細菌', '🧫'),
    ('mcq-proto', '選擇題：原蟲與披衣菌', '🔬'),
    ('mcq-multi', '多選集合題', '🧩'),
    ('figure', '看圖題', '🖼️'),
    ('fill', '填空題（手寫）', '✏️'),
    ('essay', '問答題（手寫）', '📝'),
    ('case', '病例整合題', '🏥'),
    ('map', '題號與筆記對照', '🗺️'),
]
NAMES = {k: v for k, v, _ in SECTIONS}

def section(i, sid, body, desc=''):
    d = f'<p class="section-desc">{desc}</p>' if desc else ''
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{NAMES[sid]}</h2></div>
      {d}
{body}
      {FOOT}
    </div>
'''

def toolbar():
    return '<div class="toolbar mq-toolbar"><button type="button" onclick="mqToggle(this.closest(\'.section\'),true)">本節全部顯示答案</button><button type="button" onclick="mqToggle(this.closest(\'.section\'),false)">本節全部收起</button></div>'

ALLQ = [('單選', x) for x in GENERAL + VIRUS + BACT + PROTO] + [('多選', x) for x in MULTI] + \
       [('看圖', x) for x in FIG] + [('填空', x) for x in FILL] + [('問答', x) for x in ESSAY] + [('病例', x) for x in CASE]

ids = [x['id'] for _, x in ALLQ]
assert len(ids) == len(set(ids)), 'duplicate id'

# 配分統計
n_single = len(GENERAL + VIRUS + BACT + PROTO)
n_multi = len(MULTI)
fig_pts = sum(x['pts'] for x in FIG)
blanks = sum(len(x['ans']) for x in FILL)
essay_pts = sum(x['pts'] for x in ESSAY)
case_pts = sum(x['pts'] for x in CASE)
total = (n_single + n_multi) * 3 + fig_pts + blanks * 2 + essay_pts + case_pts

# 覆蓋
cover = {n: [] for n in FINAL}
for kind, x in ALLQ:
    for n in x['w']:
        if n in cover:
            cover[n].append(x['id'])

def qa(i):
    return f'<a href="#q-{i}">{i}</a>'

PAPER_A = dict(choice=['G4', 'V3', 'V7', 'B1', 'B13', 'P5', 'M1'], fig=['F1', 'F7'], fill=['L1', 'L7', 'L11', 'L16'], essay=['E1', 'E5', 'E7'])
PAPER_B = dict(choice=['G2', 'V8', 'V12', 'B4', 'B10', 'P6', 'M4'], fig=['F9', 'F13'], fill=['L2', 'L8', 'L12', 'L18'], essay=['E2', 'E3', 'E9'])
BYID = {x['id']: x for _, x in ALLQ}
def paper_pts(p):
    return 3 * len(p['choice']) + sum(BYID[i]['pts'] for i in p['fig']) + 2 * sum(len(BYID[i]['ans']) for i in p['fill']) + sum(BYID[i]['pts'] for i in p['essay'])
def paper_row(name, p):
    c = '、'.join(qa(i) for i in p['choice']); f = '、'.join(qa(i) for i in p['fig'])
    fl = '、'.join(qa(i) for i in p['fill']); e = '、'.join(qa(i) for i in p['essay'])
    nb = sum(len(BYID[i]['ans']) for i in p['fill'])
    return f'<tr><td>{name}</td><td>{c}（{len(p["choice"]) * 3} 分）</td><td>{f}</td><td>{fl}（{nb} 格）</td><td>{e}</td><td class="mq-num">{paper_pts(p)}</td></tr>'

abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>期末範圍第 13–33 份講義（21 份），共 <strong>{len(ALLQ)} 大題</strong>：單選 {n_single}、多選集合題 {n_multi}、看圖 {len(FIG)}、填空 {len(FILL)}（{blanks} 格）、問答 {len(ESSAY)}、病例整合 {len(CASE)}（{sum(len(c['sub']) for c in CASE)} 小題），滿分合計 {total} 分。每份講義都至少出現 3 次（見最後一節）。</li>
<li>題目偏「跨章比較、機轉與因果鏈、集合題、手寫」：和<a href="自我測驗/index.html">自我測驗</a>（單章記憶題）、<a href="期末國考.html">期末國考</a>（歷屆國考題）互補，不重複做單章背誦題。</li>
<li>先遮住答案自己寫，再點開：選擇題<strong>每個選項都寫了對或錯的原因</strong>；手寫題附參考答案，問答題附<strong>評分重點與配分</strong>，可以自己對著給分。點 <span class="mq-eg">p.N</span> 會在右側開講義原頁。</li>
<li>吳乃慧老師考卷的固定問法這裡都有：血清型與交叉保護（E1）、垂直 vs 水平傳播（E2、M1）、看圖認病、包涵體位置（V8、M8）、集合題（第 6 節）、比較題、因果鏈或生活史（E3–E6）、防治措施（E11）。</li>
<li><strong>2026-12-21 依 <a href="期末考古.html">2025 期末考古</a>的出題方式加題</strong>：看病變認病原（B22、B23、P11）、革蘭氏與好發季節、傳播媒介集合題（M14–M16）、球蟲極端值與營養病填空（L23–L25）、「為什麼」與機轉問答（E15、E16）。考古本身考過的點不重複出。</li>
</ul></div>
<h3>建議作答方式</h3>
<ol>
<li>第一次：照下面的「模擬卷 A」計時 100 分鐘，全部寫在紙上，寫完再對答案、用評分重點給分。</li>
<li>第二次：做「模擬卷 B」，或直接把第 2–6 節的選擇題刷完，錯的題點「對應講義」回筆記看。</li>
<li>考前一天：只看第 6 節集合題、第 7 節看圖題、第 9 節問答的評分重點表。</li>
</ol>
<h3>題型與配分</h3>
<p>依期中考古 109、111 學年吳乃慧老師考卷的題型：選擇每題 3 分、填空每格 2 分、問答每題 7–15 分，填空與問答都要手寫。注意 <a href="期末考古.html">2025 期末考</a>的配分不同：填充每格 1 分、單選 2 分、多選 4 分（本頁沿用舊配分，方便和兩份模擬卷對照）。</p>
<div class="table-wrap"><table><thead><tr><th>題型</th><th>本頁題數</th><th>配分</th><th>老師考卷大約</th></tr></thead><tbody>
<tr><td>單選</td><td>{n_single}</td><td>每題 3 分</td><td>7 題、21 分</td></tr>
<tr><td>多選集合題</td><td>{n_multi}</td><td>每題 3 分（全對才給分）</td><td>（期中陳慧文老師有；吳老師以問答方式考）</td></tr>
<tr><td>看圖題</td><td>{len(FIG)}</td><td>4–6 分</td><td>填空題中 1–2 題</td></tr>
<tr><td>填空</td><td>{len(FILL)}（{blanks} 格）</td><td>每格 2 分</td><td>約 12 格、24 分</td></tr>
<tr><td>問答</td><td>{len(ESSAY)}</td><td>10–15 分</td><td>2–4 題、每題 7–15 分</td></tr>
<tr><td>病例整合</td><td>{len(CASE)}（{sum(len(c['sub']) for c in CASE)} 小題）</td><td>12–20 分</td><td>本頁自加，練習把各章串起來</td></tr>
</tbody></table></div>
<h3>兩份 100 分模擬卷</h3>
<p>從本頁挑題組成，題型比例接近老師的考卷；點題號直接跳到該題。</p>
<div class="table-wrap"><table><thead><tr><th>卷</th><th>選擇</th><th>看圖</th><th>填空</th><th>問答</th><th>總分</th></tr></thead><tbody>
{paper_row('A', PAPER_A)}
{paper_row('B', PAPER_B)}
</tbody></table></div>
<h3>範圍對照</h3>
<div class="table-wrap"><table><thead><tr><th>區塊</th><th>講義</th><th>老師</th><th>主要出現在</th></tr></thead><tbody>
<tr><td>生產與免疫總論</td><td>{wlinks([15, 16, 17, 18])}</td><td>王金和</td><td>第 2 節、E12、E14</td></tr>
<tr><td>黴菌與非傳染性</td><td>{wlinks([13, 14])}</td><td>吳乃慧</td><td>第 3 節、F11、F12、F18</td></tr>
<tr><td>病毒病</td><td>{wlinks([19, 20, 21, 22])}</td><td>吳乃慧</td><td>第 3 節、F5–F10、F17、E3、E7、E8</td></tr>
<tr><td>細菌病</td><td>{wlinks(list(range(23, 32)))}</td><td>吳乃慧</td><td>第 4 節、F13–F16、F19、F21、E1、E2、E9–E11、E13、C1、C2、C4</td></tr>
<tr><td>原蟲與披衣菌</td><td>{wlinks([32, 33])}</td><td>吳乃慧</td><td>第 5 節、F1–F4、E4–E6、C3、C5、C6</td></tr>
</tbody></table></div>
<div class="alert alert-warn"><div class="alert-label">注意</div><p>這是自編模擬題，不是考古題；王金和老師的歷屆考古（58 題）整理在<a href="期末考古.html#section-wang">期末考古</a>，本頁王老師部分的題目是依講義強調處另外出的，和考古不重複。答案以講義為準，講義以外的背景標「補充」、自己的推論標「推測」。課表上的腺病毒與禽腦脊髓炎目前沒有期末講義，所以沒有出題。</p></div>'''

def block(items, fn):
    return '\n'.join(fn(x) for x in items)

body_map_rows = ''
for kind, x in ALLQ:
    body_map_rows += f'<tr><td>{qa(x["id"])}</td><td>{kind}</td><td>{wlinks(x["w"])}</td></tr>'
cover_rows = ''.join(f'<tr><td>{wlink(n)}</td><td class="mq-num">{len(cover[n])}</td><td>{"、".join(qa(i) for i in cover[n])}</td></tr>' for n in FINAL)
map_body = f'''<h3>每份講義出現在哪些題</h3>
<p>想針對某一份講義練習，從這張表挑題；答錯的題點講義名稱回筆記複習。</p>
<div class="table-wrap"><table><thead><tr><th>講義</th><th>題數</th><th>題號</th></tr></thead><tbody>{cover_rows}</tbody></table></div>
<h3>全部題號</h3>
<div class="table-wrap"><table><thead><tr><th>題號</th><th>題型</th><th>對應講義</th></tr></thead><tbody>{body_map_rows}</tbody></table></div>'''

main = '<main class="pagebody" id="mainContent">\n'
main += section(1, 'abstract', abstract)
main += section(2, 'mcq-general', toolbar() + block(GENERAL, render_choice), f'第 15–18 份（王金和老師）：家禽生產、免疫系統、疫苗、抗體判讀，共 {len(GENERAL)} 題；多數題目把總論和期末的病連在一起。')
main += section(3, 'mcq-virus', toolbar() + block(VIRUS, render_choice), f'第 13、14、19–22 份：黴菌、非傳染性疾病、aMPV、禽痘、水禽病毒，共 {len(VIRUS)} 題。')
main += section(4, 'mcq-bact', toolbar() + block(BACT, render_choice), f'第 23–31 份：葡萄球菌、沙門氏菌、結核、家禽霍亂、RA、傳染性鼻炎、大腸桿菌、梭菌、黴漿菌，共 {len(BACT)} 題。')
main += section(5, 'mcq-proto', toolbar() + block(PROTO, render_choice), f'第 32、33 份：球蟲、黑頭病、白冠病、披衣菌，共 {len(PROTO)} 題。')
main += section(6, 'mcq-multi', toolbar() + block(MULTI, lambda x: render_choice(x, True)), f'「下列哪些……」：選出所有符合的代號，全對才給分。共 {n_multi} 題，跨整個期末範圍；詳解逐一寫出每個選項符不符合。')
main += section(7, 'figure', toolbar() + block(FIG, render_fig), f'{len(FIG)} 張講義圖片，先寫出病名與判斷依據再展開。會洩漏答案的投影片標題已裁掉，出處寫在答案裡。')
main += section(8, 'fill', toolbar() + block(FILL, render_fill), f'{len(FILL)} 題、{blanks} 格，每格 2 分；寫完再展開對答案。')
main += section(9, 'essay', toolbar() + block(ESSAY, render_essay), f'{len(ESSAY)} 題，答案展開後是評分重點表：照「分」欄給自己打分。')
main += section(10, 'case', toolbar() + block(CASE, render_case), f'{len(CASE)} 個場的情境，連續問診斷、鑑別、採樣、防治、疫苗，共 {sum(len(c["sub"]) for c in CASE)} 小題。')
main += section(11, 'map', map_body)
main += '\n  </main>'

# ---------- 套模板 ----------
t = TPL.read_text(encoding='utf-8')
head_end = t.index('<div class="pagewrap">')
head = t[:head_end]
tail = t[t.index('</main>') + len('</main>'):]

head = head.replace('<title>禽病學：期末統整 - yc._vetalk</title>', '<title>禽病學：期末模擬考 - yc._vetalk</title>')
head = re.sub(r'<style>/\* 統整表格很寬.*?</style>\n', '', head, flags=re.S)
head = head.replace('</head>', '''<style>/* 期末模擬考 */
.mq-pts{font-size:var(--text-xs);color:var(--ink-3,#777);margin-left:.3em}
.mq-tag{display:inline-block;font-size:var(--text-xs);padding:.05em .5em;border:1px solid var(--line,#ddd);border-radius:999px;margin-left:.3em}
.mq-ref{font-size:.88em;margin-top:.4rem}
.mq-fig img{max-width:520px;width:100%}
.mq-rubric td.mq-num,.mq-num{white-space:nowrap;text-align:center;width:3em}
.mq-scene{border-left:3px solid var(--accent,#9a6b3f);padding:.6rem .9rem;margin:.6rem 0 1rem;background:var(--bg-soft,#f7f4ef)}
.mq-scene__label{font-size:var(--text-xs);font-weight:700;letter-spacing:.05em;margin-bottom:.2rem}
.mq-toolbar{display:flex;gap:.5rem;flex-wrap:wrap;margin:.4rem 0 1rem}
.mq-toolbar button{font:inherit;font-size:.85rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:6px;padding:3px 10px;cursor:pointer}
.mq-eg{text-decoration:underline dotted}
</style>
</head>''')
head = head.replace('<span class="current">期末統整</span>', '<span class="current">期末模擬考</span>')
head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">禽病學期末模擬考 Final Mock Exam</h1>', head)
head = re.sub(r'<p class="page-subtitle">.*?</p>',
              f'<p class="page-subtitle">期末 21 份講義的模擬考卷：{len(ALLQ)} 大題，選擇、集合、看圖、填空、問答、病例整合；照吳乃慧老師的題型出，偏跨章比較與手寫，每題附詳解或評分重點</p>', head)
head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末模擬考）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期禽病學第 13–33 份講義（吳乃慧、王金和老師）與本站筆記；題型依期中考古 109、111 學年與 2025 期末考古</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-21</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">自編模擬題（不是考古題）</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)

toc = '<div class="pagewrap">\n  <nav class="toc">\n'
groups = {'abstract': '總覽', 'mcq-general': '選擇題', 'figure': '手寫題', 'map': '對照'}
for i, (sid, name, icon) in enumerate(SECTIONS):
    if sid in groups:
        style = '' if sid == 'abstract' else ' style="margin-top:8px;"'
        toc += f'    <div class="section-label"{style}>{groups[sid]}</div>\n'
    act = ' class="active"' if sid == 'abstract' else ''
    toc += f'''    <a{act} onclick="showSection('{sid}')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>\n'''
toc += '  </nav>\n\n  '

names_js = 'const SECTION_NAMES = {\n' + ''.join(f"  '{k}': '{v}',\n" for k, v, _ in SECTIONS) + '};'
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', names_js, tail, flags=re.S)
tail = tail.replace('</script>\n<div id="pdfPanel"', '''function mqToggle(sec, open) {
  sec.querySelectorAll('details.quiz-reveal').forEach(d => { d.open = open; });
}
</script>
<div id="pdfPanel"''', 1)
assert 'mqToggle(sec' in tail

page = head + toc + main + tail  # tail 已含 .pagewrap 的 </div>
OUT.write_text(page, encoding='utf-8')

# ---------- 檢查 ----------
secs = re.findall(r'class="section" id="section-([a-z-]+)"', page)
navs = re.findall(r'id="nav-([a-z-]+)"', page)
allids = re.findall(r'\sid="([^"]+)"', page)
dup = {i for i in allids if allids.count(i) > 1}
items = page.count('class="quiz-item"')
reveals = page.count('class="quiz-reveal"')
print('sections', secs == navs == [s for s, _, _ in SECTIONS], len(secs))
print('dup ids', dup or 'none')
print('quiz-item', items, 'quiz-reveal', reveals, 'match' if items == reveals else 'MISMATCH')
print('<details', page.count('<details'), '</details>', page.count('</details>'))
missing_img = [x['img'] for x in FIG if not (SUB / 'img' / x['img']).exists()]
print('missing img', missing_img or 'none')
left = re.findall(r'\{\d+:\d+|\[\[\d+:', page)
print('unconverted markup', left or 'none')
print('total', len(ALLQ), 'items; points', total)
for n in FINAL:
    print(f'  week{n} {WEEKS[n][1]}: {len(cover[n])}')
