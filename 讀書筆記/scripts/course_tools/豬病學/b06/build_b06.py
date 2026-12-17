"""豬病學 B06 共筆整合：產生共筆補充頁，並把共筆補充框插進各週 .src（之後用 build.sh 重建頁面）。

用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/豬病學/b06/build_b06.py page
  python3 讀書筆記/scripts/course_tools/豬病學/b06/build_b06.py insert all     # 已插過的框會略過
插入後逐週跑：bash 讀書筆記/scripts/course_tools/豬病學/build.sh <週次 src>，
再跑 add_quiz_entries.py 補回自我測驗入口。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data_b06 import WEEKS, EXTRA, EXAM, DIFF, REPRO, SLAUGHTER

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/豬病學'
SRCDIR = HERE.parent
TPL = SUB / '期末統整.html'
OUT = SUB / 'B06共筆補充.html'
FILES = {int(f.name[4:6]): f for f in SUB.glob('week*.html') if int(f.name[4:6]) in WEEKS}
NAME = {n: f.stem.split('_', 1)[1] for n, f in FILES.items()}
MARK = 'B06 共筆補充（109 學年）'

def boxes(n):
    return [WEEKS[n]] + EXTRA.get(n, [])

def src_tag(c):
    return f'（B06 共筆 {c}）'

def box(w):
    lis = ''.join(f'\n          <li>{t}{src_tag(c)}</li>' for t, c in w['items'])
    return f'''      <details open class="alert alert-info study-note b06-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary style="cursor:pointer;font-weight:700">{MARK} - {w['title']}</summary>
        <p>以下取自 109 學年（2020 秋）豬病學學生共筆中葉光勝老師的上課內容，只收本頁講義筆記沒寫或寫得比較少的部分；不是本學期講義。和講義不同的地方以講義為準，整理在<a href="B06共筆補充.html#section-diff">共筆頁的差異表</a>。</p>
        <ol>{lis}
        </ol>
      </details>
'''

def insert_into(text, w):
    if f"{MARK} - {w['title']}" in text:
        return None
    m = re.search(r'^@@sec ' + re.escape(w['sec']) + r'\|', text, re.M)
    assert m, w['sec']
    nxt = re.search(r'^@@(sec|group) ', text[m.end():], re.M)
    j = m.end() + nxt.start() if nxt else len(text)
    # 放在下一節開頭之前（本節最後），往前跳過空行
    k = j
    while k > 0 and text[k - 1] == '\n':
        k -= 1
    return text[:k] + '\n' + box(w).rstrip('\n') + text[k:]

def insert(weeks):
    for n in weeks:
        s = SRCDIR / (FILES[n].stem + '.src')
        t = s.read_text(encoding='utf-8')
        for w in boxes(n):
            new = insert_into(t, w)
            if new is None:
                print(f'  week{n:02d} {w["sec"]} 已有，略過')
            else:
                t = new
                print(f'  week{n:02d} 插入 section-{w["sec"]}：{w["title"]}')
        s.write_text(t, encoding='utf-8')

# ---------- 共筆頁 ----------
FOOT = '<footer class="note-footer">資料來源：B06（109 學年）豬病學學生共筆，葉光勝老師；不是本學期講義，和講義不同時以講義為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'

def page():
    secs = [('abstract', '這頁是什麼', '⭐'), ('exam', '109 學年考試資訊', '📅')]
    secs += [(f'w{n}', NAME[n], '📄') for n in sorted(WEEKS)]
    secs += [('repro', '生殖系統疾病（1231）', '🤰'), ('slaughter', '豬隻屠宰衛生（0107）', '🏭'), ('diff', '共筆與講義不同的地方', '⚖️')]
    names = {a: b for a, b, _ in secs}
    num = {sid: i + 1 for i, (sid, _, _) in enumerate(secs)}

    def section(sid, body, desc=''):
        d = f'<p class="section-desc">{desc}</p>' if desc else ''
        return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{num[sid]}</div><h2>{names[sid]}</h2></div>
      {d}
{body}
      {FOOT}
    </div>
'''
    total = sum(len(w['items']) for n in WEEKS for w in boxes(n))
    nbox = sum(len(boxes(n)) for n in WEEKS)
    cnt = {n: sum(len(w['items']) for w in boxes(n)) for n in WEEKS}
    link = lambda n: f'<a href="{FILES[n].name}">{NAME[n]}</a>'
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>來源是 B06（109 學年，2020 秋）的豬病學學生共筆（葉光勝老師），讀了屬於本學期期末範圍的 6 份：1119（黴漿菌、鉤端、赤痢、增生性腸病、鏈球菌）、1126（行為、胃潰瘍、營養）、1203（營養後半、生產醫學）、1224（寄生蟲、黴菌、黴菌毒素）、1231（生殖）、0107（屠宰衛生）。</li>
<li>共筆和本學期講義大致相同，本站筆記也幾乎都寫到了；逐條對照後，<strong>講義筆記沒寫的有 {total} 條</strong>，依週次列在下面，也以 {nbox} 個藍框「{MARK}」插回各週筆記（預設展開）。</li>
<li>本學期<strong>沒有講義</strong>的生殖系統疾病（1231）與屠宰衛生（0107），整理在第 {num['repro']}、{num['slaughter']} 節，只有共筆來源；期末考古有考過。</li>
<li>共筆是學生寫的；和講義不同的地方一律以講義為準，列在最後一節，考試照講義寫。</li>
</ul></div>
<h3>對照範圍</h3>
<div class="table-wrap"><table><thead><tr><th>共筆</th><th>109 學年週次</th><th>本站筆記</th><th>補充條數</th></tr></thead><tbody>
<tr><td>1119</td><td>第 10 週</td><td>{link(9)}（黴漿菌、鉤端、赤痢）、{link(10)}（增生性腸病、鏈球菌）；布氏桿菌屬期中範圍</td><td>{cnt[9]}、{cnt[10]}</td></tr>
<tr><td>1126、1203 前半</td><td>第 11–12 週</td><td>{link(14)}（行為、胃潰瘍、礦物質、維生素、食鹽中毒）</td><td>{cnt[14]}</td></tr>
<tr><td>1203 後半</td><td>第 12 週</td><td>{link(11)}</td><td>{cnt[11]}</td></tr>
<tr><td>1224</td><td>第 15 週</td><td>{link(15)}</td><td>{cnt[15]}</td></tr>
<tr><td>1231</td><td>第 16 週</td><td>生殖系統疾病（本學期無講義）</td><td>第 {num['repro']} 節</td></tr>
<tr><td>0107</td><td>第 17 週</td><td>豬隻屠宰衛生（本學期無講義）</td><td>第 {num['slaughter']} 節</td></tr>
</tbody></table></div>
<div class="alert alert-warn"><div class="alert-label">注意</div><p>1105（丹毒、沙門氏菌、滲出性表皮炎、梭菌）大部分屬期中範圍，梭菌部分本站第 9 週筆記都已涵蓋，這次不收。1203 開頭的國考題與 1224 每個主題後的國考題，本站已收在<a href="期末國考.html">期末國考複習</a>。</p></div>'''

    exam = '<div class="table-wrap"><table><thead><tr><th>出處</th><th>內容</th></tr></thead><tbody>' + \
        ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in EXAM) + '</tbody></table></div>' + \
        '<p>今年的考試範圍與題型以老師公告為準；期末考古（108、111 學年）見<a href="期末考古.html">期末考古</a>。</p>'

    def wk(n):
        out = ''
        for w in boxes(n):
            lis = ''.join(f'<li>{t}{src_tag(c)}</li>' for t, c in w['items'])
            out += f'<h3>{w["title"]}</h3><ol>{lis}</ol>\n<p class="quiz-explain">已插入筆記：<a href="{FILES[n].name}#section-{w["sec"]}">{NAME[n]}</a>（藍框「{MARK} - {w["title"]}」）</p>\n'
        return out

    def blocks(lst):
        return ''.join(f'<h3>{h}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>' for h, items in lst)

    noLecture = '<div class="alert alert-warn"><div class="alert-label">注意</div><p>本學期沒有這個主題的講義，以下<strong>只有 B06 共筆</strong>（{}），沒有用講義核對；考試範圍以老師上課為準。</p></div>'
    diff = '<div class="table-wrap"><table><thead><tr><th>主題</th><th>B06 共筆</th><th>本學期講義／本站筆記</th><th>判斷</th></tr></thead><tbody>' + \
        ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in DIFF) + '</tbody></table></div>' + \
        '<div class="alert alert-info"><div class="alert-label">說明</div><p>除了燙毛溫度（本學期沒有屠宰講義），其餘差異都已在對應週次筆記的原句旁<strong>並列共筆說法</strong>；講義原文沒有刪改，考試照講義寫。</p></div>'

    main = '<main class="pagebody" id="mainContent">\n'
    main += section('abstract', abstract)
    main += section('exam', exam, '共筆裡和考試有關的紀錄；年份是 109 學年。')
    for n in sorted(WEEKS):
        main += section(f'w{n}', wk(n), f'對應本站<a href="{FILES[n].name}">第 {n} 週筆記</a>；只列筆記沒寫的部分。')
    main += section('repro', noLecture.format('1231') + blocks(REPRO))
    main += section('slaughter', noLecture.format('0107') + blocks(SLAUGHTER))
    main += section('diff', diff, '共筆和本學期講義（或本站筆記）說法不同、或共筆內部前後不一的地方。')
    main += '\n  </main>'

    t = TPL.read_text(encoding='utf-8')
    head = t[:t.index('<div class="pagewrap">')]
    tail = t[t.index('</main>') + len('</main>'):]
    head = re.sub(r'<title>.*?</title>', '<title>豬病學：B06 共筆補充 - yc._vetalk</title>', head)
    head = head.replace('<span class="current">期末統整</span>', '<span class="current">B06 共筆補充</span>')
    head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">B06 共筆補充 Class Notes (2020)</h1>', head)
    head = re.sub(r'<p class="page-subtitle">.*?</p>', f'<p class="page-subtitle">109 學年學生共筆（葉光勝老師）與本學期期末講義逐條對照：講義沒寫的 {total} 條、本學期沒有講義的生殖與屠宰衛生、考試資訊、共筆與講義的差異</p>', head)
    head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末補充）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">B06（109 學年）豬病學學生共筆 1119、1126、1203、1224、1231、0107；對照本學期講義與本站筆記</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-17</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">共筆對照（不是本學期講義）</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)
    toc = '<div class="pagewrap">\n  <nav class="toc">\n    <div class="section-label">總覽</div>\n'
    for sid, name, icon in secs:
        lab = {'w9': '各週補充', 'repro': '本學期沒有講義', 'diff': '對照'}.get(sid)
        if lab:
            toc += f'    <div class="section-label" style="margin-top:8px;">{lab}</div>\n'
        act = ' class="active"' if sid == 'abstract' else ''
        toc += f'''    <a{act} onclick="showSection('{sid}')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>\n'''
    toc += '  </nav>\n\n  '
    names_js = 'const SECTION_NAMES = {\n' + ''.join(f"  '{a}': '{b}',\n" for a, b, _ in secs) + '};'
    tail = re.sub(r'const SECTION_NAMES = \{.*?\};', names_js, tail, flags=re.S)
    html = head + toc + main + tail
    OUT.write_text(html, encoding='utf-8')

    ids = re.findall(r'\sid="([^"]+)"', html)
    print('sections ok', re.findall(r'class="section" id="section-([a-z0-9-]+)"', html) == [s for s, _, _ in secs],
          '| dup', {x for x in ids if ids.count(x) > 1} or 'none', '| items', total, '| boxes', nbox)

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'page':
        page()
    elif cmd == 'insert':
        ws = sorted(WEEKS) if sys.argv[2] == 'all' else [int(x) for x in sys.argv[2:]]
        insert(ws)
