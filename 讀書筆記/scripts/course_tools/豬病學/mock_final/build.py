"""豬病學期末模擬考頁面產生器。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/豬病學/mock_final/build.py
讀 data_mcq.py、data_essay.py，借 期末統整.html 的 head／header／script，輸出 DVM-note/大四上/豬病學/期末模擬考.html。
題型照 108、111 學年期末考古：單選 30 題 × 2 分＋問答 40 分，共兩份卷。
"""
import re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data_mcq import PAPER_A, PAPER_B
from data_essay import ESSAY_A, ESSAY_B
from data_gap import GAPS, PAPER_C, ESSAY_C

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/豬病學'
TPL = SUB / '期末統整.html'
OUT = SUB / '期末模擬考.html'
FINAL = [9, 10, 11, 14, 15]
WEEKS = {int(f.name[4:6]): (f.name, f.stem.split('_', 1)[1]) for f in SUB.glob('week*.html') if int(f.name[4:6]) in FINAL}

def secids(n):
    return set(re.findall(r'class="section" id="section-([a-z0-9]+)"', (SUB / WEEKS[n][0]).read_text(encoding='utf-8')))
SECS = {n: secids(n) for n in FINAL}

def wlink(n, sec=None, text=None):
    text = text or f'第 {n} 週・{WEEKS[n][1]}'
    if sec:
        assert sec in SECS[n], (n, sec)
        return f'<a href="{WEEKS[n][0]}#section-{sec}">{text}</a>'
    return f'<a href="{WEEKS[n][0]}">{text}</a>'

L = 'ABCD'

def render_choice(q):
    qid, n, sec, stem, opts, ans, ex = q
    assert len(opts) == 4 and len(ex) == 4, qid
    neg = '<strong>錯誤</strong>' in stem or '<strong>不是</strong>' in stem or '<strong>不會</strong>' in stem
    if neg:
        assert ex[ans].startswith(('錯誤（本題答案）', '不是（本題答案）', '不會（本題答案）')), qid
    else:
        assert '本題答案' in ex[ans], qid
    lis = ''.join(f'<li>({L[i]}) {o}</li>' for i, o in enumerate(opts))
    exp = '<br>'.join(f'({L[i]}) {e}' for i, e in enumerate(ex))
    typ = '單選，問「否定」' if neg else '單選'
    return f'''<div class="quiz-item" id="q-{qid}"><span class="quiz-type quiz-type-mcq">{typ}</span> <span class="mq-pts">2 分</span>
  <div class="quiz-q"><strong>{qid}</strong>　{stem}</div>
  <ul class="quiz-options">{lis}</ul>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：({L[ans]})</div><p class="quiz-explain">{exp}</p><p class="quiz-explain mq-ref">對應筆記：{wlink(n, sec)}</p></details>
</div>'''

def render_essay(e):
    pts = sum(p for p, _ in e['rubric'])
    assert pts == 10, (e['id'], pts)
    rows = ''.join(f'<tr><td class="mq-num">{p}</td><td>{t}</td></tr>' for p, t in e['rubric'])
    links = '、'.join(wlink(n, s, t) for n, s, t in e['links'])
    return f'''<div class="quiz-item" id="q-{e['id']}"><span class="quiz-type quiz-type-saq">手寫（問答）</span> <span class="mq-pts">10 分</span> <span class="mq-tag">{e['tag']}</span>
  <div class="quiz-q"><strong>{e['id']}</strong>　{e['q']}</div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">評分重點（共 10 分）</div>
  <div class="table-wrap"><table class="mq-rubric"><thead><tr><th>分</th><th>得分關鍵</th></tr></thead><tbody>{rows}</tbody></table></div>
  <p class="quiz-explain mq-ref">對應筆記：{links}</p></details>
</div>'''

FOOT = '<footer class="note-footer">題目為整理者依本學期講義與本站筆記自編的模擬題，不是考古題；考試範圍與答案以老師上課為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'
SECTIONS = [
    ('abstract', '怎麼用這頁', '⭐'),
    ('amcq', '模擬卷 A：單選 30 題', '🅰️'),
    ('aessay', '模擬卷 A：問答 4 題', '✏️'),
    ('bmcq', '模擬卷 B：單選 30 題', '🅱️'),
    ('bessay', '模擬卷 B：問答 4 題', '✏️'),
    ('gaps', '考古沒考過的重點', '🔍'),
    ('cmcq', '模擬卷 C：單選 30 題', '🎯'),
    ('cessay', '模擬卷 C：問答 4 題', '✏️'),
    ('map', '題號與筆記對照', '🗺️'),
]
NAMES = {k: v for k, v, _ in SECTIONS}
NUM = {k: i + 1 for i, (k, _, _) in enumerate(SECTIONS)}

def section(sid, body, desc=''):
    d = f'<p class="section-desc">{desc}</p>' if desc else ''
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{NUM[sid]}</div><h2>{NAMES[sid]}</h2></div>
      {d}
{body}
      {FOOT}
    </div>
'''

def toolbar():
    return '<div class="toolbar mq-toolbar"><button type="button" onclick="mqToggle(this.closest(\'.section\'),true)">本節全部顯示答案</button><button type="button" onclick="mqToggle(this.closest(\'.section\'),false)">本節全部收起</button></div>'

def balance(paper):
    # 把正解輪轉到目標位置（ABCD 循環＋固定位移），保持選項相對順序與詳解對應；只用輪轉，不打亂原排列
    out = []
    for k, q in enumerate(paper):
        qid, n, sec, stem, opts, ans, ex = q
        target = (k * 3 + {'A': 0, 'B': 1, 'C': 2}[qid[0]]) % 4
        r = (ans - target) % 4
        out.append((qid, n, sec, stem, opts[r:] + opts[:r], target, ex[r:] + ex[:r]))
    return out
PAPER_A = balance(PAPER_A)
PAPER_B = balance(PAPER_B)
PAPER_C = balance(PAPER_C)
ALLMCQ = PAPER_A + PAPER_B + PAPER_C
ALLESS = ESSAY_A + ESSAY_B + ESSAY_C
ids = [q[0] for q in ALLMCQ] + [e['id'] for e in ALLESS]
assert len(ids) == len(set(ids)), 'dup id'
assert len(PAPER_A) == 30 and len(PAPER_B) == 30 and len(PAPER_C) == 30 and len(ESSAY_A) == 4 and len(ESSAY_B) == 4 and len(ESSAY_C) == 4

cover = {n: [] for n in FINAL}
for q in ALLMCQ:
    cover[q[1]].append(q[0])
for e in ALLESS:
    for n in e['w']:
        cover[n].append(e['id'])

def qa(i):
    return f'<a href="#q-{i}">{i}</a>'

def per_paper(paper, n):
    return sum(1 for q in paper if q[1] == n)

cov_rows = ''.join(f'<tr><td>{wlink(n)}</td><td class="mq-num">{per_paper(PAPER_A, n)}</td><td class="mq-num">{per_paper(PAPER_B, n)}</td><td class="mq-num">{per_paper(PAPER_C, n)}</td><td>{"、".join(e["id"] for e in ALLESS if n in e["w"]) or "—"}</td></tr>' for n in FINAL)

abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li><strong>卷 C（2026-12-24 新增）專出「考古沒考過的重點」</strong>：逐節比對期末講義與 108、111 學年考古後列出 {len(GAPS)} 個考古沒出過、但講義標必考或國考常考的考點（第 {NUM['gaps']} 節），再針對這些考點出題，角度避開卷 A、B。</li>
<li>卷 A、B 是兩份 100 分模擬卷，題型照 108、111 學年葉光勝老師期末考：<strong>單選 30 題 × 2 分＋問答 4 題 × 10 分</strong>。範圍是期末 5 份講義（細菌 III、細菌 IV、生產醫學、營養與其他、寄生蟲與黴菌毒素）。</li>
<li>問答題分兩種：<strong>重考型</strong>是考古兩年都出過的題目（胃潰瘍、咬尾、球蟲診斷、生物安全、MPS），老師很可能再考；<strong>新題</strong>是依講義強調處推測的管理、比較與公共衛生題。</li>
<li>先遮住答案自己寫，再點開：選擇題<strong>每個選項都寫了對或錯的原因</strong>，問答題附<strong>評分重點與配分</strong>，可以照表自己給分。每題都連回對應的筆記章節。</li>
<li>和<a href="期末國考.html">期末國考複習</a>（歷屆國考題）、<a href="期末考古.html">期末考古</a>（原卷）、<a href="自我測驗/index.html">自我測驗</a>（單章題庫）互補：這裡偏老師出題方式與跨章比較。</li>
</ul></div>
<h3>建議作答方式</h3>
<ol>
<li>第一次：卷 A 計時 100 分鐘（第 {NUM['amcq']}、{NUM['aessay']} 節），問答寫在紙上，寫完對答案、用評分重點給分。</li>
<li>第二次：卷 B（第 {NUM['bmcq']}、{NUM['bessay']} 節）。錯的題點「對應筆記」回去看。</li>
<li>考前最後：先看第 {NUM['gaps']} 節的考點清單，再做卷 C（第 {NUM['cmcq']}、{NUM['cessay']} 節）。</li>
<li>考前一天：只看三卷問答的評分重點表，以及<a href="期末統整.html">期末統整</a>的數字速背。</li>
</ol>
<h3>每份講義出現在哪裡</h3>
<div class="table-wrap"><table><thead><tr><th>講義</th><th>卷 A 單選</th><th>卷 B 單選</th><th>卷 C 單選</th><th>問答</th></tr></thead><tbody>{cov_rows}</tbody></table></div>
<div class="alert alert-warn"><div class="alert-label">注意</div><p>這是自編模擬題，不是考古題，答案以講義為準；講義以外的背景標「補充」。108、111 學年考卷有生殖與屠宰衛生的題目，但本學期沒有這兩份講義，所以這裡沒有出題；需要時看 <a href="B06共筆補充.html#section-repro">B06 共筆補充</a>。</p></div>'''

map_rows = ''.join(f'<tr><td>{qa(q[0])}</td><td>單選</td><td>{wlink(q[1], q[2])}</td></tr>' for q in ALLMCQ)
map_rows += ''.join(f'<tr><td>{qa(e["id"])}</td><td>問答</td><td>{"、".join(wlink(n, s, t) for n, s, t in e["links"])}</td></tr>' for e in ALLESS)
by_week = ''.join(f'<tr><td>{wlink(n)}</td><td class="mq-num">{len(cover[n])}</td><td>{"、".join(qa(i) for i in cover[n])}</td></tr>' for n in FINAL)
map_body = f'''<h3>依講義找題</h3>
<div class="table-wrap"><table><thead><tr><th>講義</th><th>題數</th><th>題號</th></tr></thead><tbody>{by_week}</tbody></table></div>
<h3>全部題號</h3>
<div class="table-wrap"><table><thead><tr><th>題號</th><th>題型</th><th>對應筆記</th></tr></thead><tbody>{map_rows}</tbody></table></div>'''


def secs_of(paper, n, secs):
    return [q[0] for q in paper if q[1] == n and q[2] in secs]
gap_rows = ''
for g, n, secs, kao, seen, why in GAPS:
    c = secs_of(PAPER_C, n, secs) + [e['id'] for e in ESSAY_C if n in e['w'] and any(s in secs for _, s, _ in e['links'])]
    old = secs_of(PAPER_A + PAPER_B, n, secs)
    gap_rows += (f'<tr><td>{g}</td><td>{wlink(n, secs[0], f"第 {n} 週")}</td><td>{kao}</td><td>{seen}</td><td>{why}</td>'
                 f'<td>{"、".join(qa(i) for i in c) or "—"}</td><td>{"、".join(qa(i) for i in old) or "—"}</td></tr>')
gaps_body = f'''<div class="alert alert-info"><div class="alert-label">怎麼判斷的</div><p>把期末 5 份講義（第 9、10、11、14、15 週）每一節，對照 108、111 學年期末考古的 60 題選擇與 9 題問答：考古沒出過、或只考過其中一小點的列出來；再參考講義的「必考」標記與畫底線、以及期末國考篩選中該章的歷屆國考題數（越多代表越常被考）。生殖與屠宰衛生今年沒有講義、不在範圍，不列。</p></div>
<div class="table-wrap"><table><thead><tr><th>考點</th><th>筆記</th><th>國考題數（章）</th><th>考古出現情形</th><th>為什麼是重點</th><th>卷 C 題號</th><th>卷 A、B 已有</th></tr></thead><tbody>{gap_rows}</tbody></table></div>
<p>建議：清單裡「卷 A、B 已有」是「—」的考點（例如佝僂病與骨軟化症）最容易被漏掉，先讀筆記再做卷 C。</p>'''

main = '<main class="pagebody" id="mainContent">\n'
main += section('abstract', abstract)
main += section('amcq', toolbar() + '\n'.join(render_choice(q) for q in PAPER_A), '每題 2 分，共 60 分。題目依講義順序排列；「問否定」的題目已在標籤註明。')
main += section('aessay', toolbar() + '\n'.join(render_essay(e) for e in ESSAY_A), '每題 10 分，共 40 分，手寫。展開後是評分重點表。')
main += section('bmcq', toolbar() + '\n'.join(render_choice(q) for q in PAPER_B), '每題 2 分，共 60 分。')
main += section('bessay', toolbar() + '\n'.join(render_essay(e) for e in ESSAY_B), '每題 10 分，共 40 分，手寫。')
main += section('gaps', gaps_body, '逐節比對期末 5 份講義與 108、111 學年期末考古：考古沒出過，但講義標必考、國考題數多或講義畫底線的考點。')
main += section('cmcq', toolbar() + '\n'.join(render_choice(q) for q in PAPER_C), '每題 2 分，共 60 分。全部針對上一節的考點出題。')
main += section('cessay', toolbar() + '\n'.join(render_essay(e) for e in ESSAY_C), '每題 10 分，共 40 分，手寫。四題都是考古沒出過的主題。')
main += section('map', map_body)
main += '\n  </main>'

t = TPL.read_text(encoding='utf-8')
head = t[:t.index('<div class="pagewrap">')]
tail = t[t.index('</main>') + len('</main>'):]
head = re.sub(r'<title>.*?</title>', '<title>豬病學：期末模擬考 - yc._vetalk</title>', head)
head = head.replace('</head>', '''<style>/* 期末模擬考 */
.mq-pts{font-size:var(--text-xs);color:var(--ink-3,#777);margin-left:.3em}
.mq-tag{display:inline-block;font-size:var(--text-xs);padding:.05em .5em;border:1px solid var(--line,#ddd);border-radius:999px;margin-left:.3em}
.mq-ref{font-size:.88em;margin-top:.4rem}
.mq-rubric td.mq-num,.mq-num{white-space:nowrap;text-align:center;width:3em}
.mq-toolbar{display:flex;gap:.5rem;flex-wrap:wrap;margin:.4rem 0 1rem}
.mq-toolbar button{font:inherit;font-size:.85rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:6px;padding:3px 10px;cursor:pointer}
</style>
</head>''', 1)
head = head.replace('<span class="current">期末統整</span>', '<span class="current">期末模擬考</span>')
head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">豬病學期末模擬考 Final Mock Exam</h1>', head)
head = re.sub(r'<p class="page-subtitle">.*?</p>', '<p class="page-subtitle">期末 5 份講義的三份 100 分模擬卷（卷 C 專出考古沒考過的重點）：單選 30 題 × 2 分＋問答 4 題 × 10 分，照 108、111 學年考古題型；選擇題每個選項附對錯原因，問答附評分重點</p>', head)
head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末模擬考）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期葉光勝老師期末講義與本站第 9–11、14–15 週筆記；題型依期末考古 108、111 學年</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-24</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">自編模擬題（不是考古題）</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)

toc = '<div class="pagewrap">\n  <nav class="toc">\n'
groups = {'abstract': '總覽', 'amcq': '模擬卷 A', 'bmcq': '模擬卷 B', 'gaps': '模擬卷 C（考古沒考過）', 'map': '對照'}
for sid, name, icon in SECTIONS:
    if sid in groups:
        style = '' if sid == 'abstract' else ' style="margin-top:8px;"'
        toc += f'    <div class="section-label"{style}>{groups[sid]}</div>\n'
    act = ' class="active"' if sid == 'abstract' else ''
    toc += f'''    <a{act} onclick="showSection('{sid}')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>\n'''
toc += '  </nav>\n\n  '
names_js = 'const SECTION_NAMES = {\n' + ''.join(f"  '{k}': '{v}',\n" for k, v, _ in SECTIONS) + '};'
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', names_js, tail, flags=re.S)
tail = tail.replace('</body>', '<script>function mqToggle(sec, open){sec.querySelectorAll("details.quiz-reveal").forEach(d=>{d.open=open;});}</script>\n</body>', 1)
assert 'mqToggle(sec' in tail

page = head + toc + main + tail
OUT.write_text(page, encoding='utf-8')

secs = re.findall(r'class="section" id="section-([a-z]+)"', page)
navs = re.findall(r'id="nav-([a-z]+)"', page)
allids = re.findall(r'\sid="([^"]+)"', page)
print('sections', secs == navs == [s for s, _, _ in SECTIONS])
print('dup ids', {i for i in allids if allids.count(i) > 1} or 'none')
print('quiz-item', page.count('class="quiz-item"'), 'reveal', page.count('class="quiz-reveal"'))
print('<details', page.count('<details'), page.count('</details>'))
ans = [L[q[5]] for q in PAPER_A]; bns = [L[q[5]] for q in PAPER_B]; cns = [L[q[5]] for q in PAPER_C]
print('A 答案分布', {c: ans.count(c) for c in L}, '| B', {c: bns.count(c) for c in L}, '| C', {c: cns.count(c) for c in L})
for n in FINAL:
    print(f'  week{n:02d}: A {per_paper(PAPER_A, n)} B {per_paper(PAPER_B, n)} 問答 {[e["id"] for e in ALLESS if n in e["w"]]}')
