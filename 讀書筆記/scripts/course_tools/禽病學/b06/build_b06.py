"""B06 共筆整合：產生共筆統整頁，並把共筆補充框插回各週筆記（.html 與 .src）。

用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/禽病學/b06/build_b06.py page          # 只產生 B06共筆補充.html
  python3 讀書筆記/scripts/course_tools/禽病學/b06/build_b06.py insert 29 13  # 插入指定週的框（已插過會略過）
  python3 讀書筆記/scripts/course_tools/禽病學/b06/build_b06.py insert all
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data_b06 import WEEKS, EXAM, DIFF, AE, ADENO

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/禽病學'
SRCDIR = HERE.parent
TPL = SUB / '期末統整.html'
OUT = SUB / 'B06共筆補充.html'
FILES = {int(f.name[4:6]): f for f in SUB.glob('week*.html')}
NAME = {n: f.stem.split('_', 1)[1] for n, f in FILES.items()}
MARK = 'B06 共筆補充（109 學年）'

def src_tag(c):
    return f'（B06 共筆 {c}）'

def box(n):
    w = WEEKS[n]
    lis = ''.join(f'\n          <li>{t}{src_tag(c)}</li>' for t, c in w['items'])
    return f'''      <details open class="alert alert-info study-note b06-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary style="cursor:pointer;font-weight:700">{MARK} - {w['title']}</summary>
        <p>以下取自 109 學年（2020 秋）學生共筆中吳乃慧老師的上課內容，只收本頁講義筆記沒寫或寫得比較少的部分；不是本學期講義。和講義不同的地方以講義為準，整理在<a href="B06共筆補充.html#section-diff">共筆頁的差異表</a>。</p>
        <ol>{lis}
        </ol>
      </details>
'''

def insert_into(text, sec, block, is_src):
    if MARK in text:
        return None
    if is_src:
        m = re.search(r'^@@sec ' + re.escape(sec) + r'\|', text, re.M)
    else:
        m = re.search(r'id="section-' + re.escape(sec) + '"', text)
    assert m, sec
    j = text.index('<footer class="note-footer">', m.end())
    j = text.rindex('\n', 0, j) + 1
    return text[:j] + block + text[j:]

def insert(weeks):
    for n in weeks:
        b = box(n)
        h = FILES[n]
        s = SRCDIR / (h.stem + '.src')
        for path, is_src in [(h, False), (s, True)]:
            if not path.exists():
                print('  沒有檔案', path.name); continue
            t = path.read_text(encoding='utf-8')
            new = insert_into(t, WEEKS[n]['sec'], b, is_src)
            if new is None:
                print(f'  week{n} {path.suffix} 已有，略過')
            else:
                path.write_text(new, encoding='utf-8')
                print(f'  week{n} {path.suffix} 插入 section-{WEEKS[n]["sec"]}')

# ---------- 共筆頁 ----------
FOOT = '<footer class="note-footer">資料來源：B06（109 學年）禽病學學生共筆，吳乃慧老師部分；不是本學期講義，和講義不同時以講義為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'

def page():
    secs = [('abstract', '這頁是什麼', '⭐'), ('exam', '109 學年考試資訊', '📅')]
    secs += [(f'w{n}', NAME[n], '📄') for n in sorted(WEEKS)]
    secs += [('ae', '家禽腦脊髓炎（AE）', '🧠'), ('adeno', '禽類腺病毒', '🦠'), ('diff', '共筆與講義不同的地方', '⚖️')]
    names = {a: b for a, b, _ in secs}

    def section(i, sid, body, desc=''):
        d = f'<p class="section-desc">{desc}</p>' if desc else ''
        return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{names[sid]}</h2></div>
      {d}
{body}
      {FOOT}
    </div>
'''
    total = sum(len(w['items']) for w in WEEKS.values())
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>來源是 B06（109 學年，2020 秋）的禽病學學生共筆，只讀<strong>吳乃慧老師</strong>、屬於本學期期末範圍的 6 份：0105（黴菌、非傳染性）、1103（禽痘、AE）、1110（免疫系統、aMPV、腺病毒）、1124（水禽病毒、原蟲）、1215（大腸桿菌、葡萄球菌、梭菌、傳染性鼻炎）、1229（肉毒補充、黴漿菌、結核、披衣菌）。</li>
<li>共筆和本學期講義大部分相同，本站筆記也幾乎都寫到了；逐條對照後，<strong>講義筆記沒寫的只有 {total} 條</strong>，依週次列在下面，也以藍框「{MARK}」插回各週筆記（預設展開）。</li>
<li>本學期<strong>沒有講義</strong>的家禽腦脊髓炎（AE）與禽類腺病毒（含 EDS76），整理在第 {len(secs) - 2}、{len(secs) - 1} 節，只有共筆來源。</li>
<li>共筆是學生寫的；和講義不同的地方一律以講義為準，列在最後一節，考試照講義寫。</li>
</ul></div>
<h3>對照範圍</h3>
<div class="table-wrap"><table><thead><tr><th>共筆</th><th>109 學年週次</th><th>本站筆記</th><th>補充條數</th></tr></thead><tbody>
<tr><td>0105</td><td>第 17 週</td><td><a href="week13_黴菌感染症.html">黴菌感染症</a>、<a href="week14_非傳染性疾病.html">非傳染性疾病</a></td><td>{len(WEEKS[13]['items'])}、{len(WEEKS[14]['items'])}</td></tr>
<tr><td>1103</td><td>第 8 週</td><td><a href="week20_禽痘.html">禽痘</a>；AE（本學期無講義）</td><td>{len(WEEKS[20]['items'])}；第 {len(secs) - 2} 節</td></tr>
<tr><td>1110</td><td>第 9 週</td><td><a href="week16_禽類免疫系統.html">禽類免疫系統</a>、<a href="week19_禽間質肺病毒感染症.html">禽間質肺病毒</a>；腺病毒（本學期無講義）</td><td>{len(WEEKS[16]['items'])}、{len(WEEKS[19]['items'])}；第 {len(secs) - 1} 節</td></tr>
<tr><td>1124</td><td>第 11 週</td><td><a href="week21_水禽疾病一.html">水禽疾病一</a>、<a href="week22_水禽疾病二.html">水禽疾病二</a>、<a href="week32_原蟲感染症.html">原蟲感染症</a></td><td>{len(WEEKS[21]['items'])}、0、{len(WEEKS[32]['items'])}</td></tr>
<tr><td>1215</td><td>第 14 週</td><td><a href="week29_大腸桿菌症.html">大腸桿菌症</a>、<a href="week23_葡萄球菌感染症.html">葡萄球菌</a>、<a href="week30_梭菌感染症.html">梭菌</a>、<a href="week28_傳染性鼻炎.html">傳染性鼻炎</a></td><td>見各節</td></tr>
<tr><td>1229</td><td>第 16 週</td><td><a href="week30_梭菌感染症.html">梭菌（肉毒補充）</a>、<a href="week28_傳染性鼻炎.html">傳染性鼻炎（塗盤）</a>、<a href="week31_黴漿菌症.html">黴漿菌</a>、<a href="week25_家禽結核病.html">家禽結核</a>、<a href="week33_禽披衣菌病.html">披衣菌</a></td><td>見各節</td></tr>
</tbody></table></div>
<div class="alert alert-warn"><div class="alert-label">注意</div><p>共筆沒有家禽霍亂、傳染性漿膜炎（RA）、鵝出血性腎炎腸炎、坦布蘇的內容；水禽疾病二（小病毒）共筆寫到的本站筆記都已經有，所以沒有補充。1110 開頭的「雞的免疫系統」當年由吳老師教，本學期由王金和老師教（第 16 份），也一併對照。沙門氏菌（葉光勝老師）、家禽生產（王金和老師）不在這次整合範圍。</p></div>'''

    exam = '<div class="table-wrap"><table><thead><tr><th>出處</th><th>內容</th></tr></thead><tbody>' + \
        ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in EXAM) + '</tbody></table></div>' + \
        '<p>本學期吳老師考卷的題型（期中考古 109、111 學年）和這裡記錄的一致：選擇、填空、問答都有，病名與病因要能寫英文。</p>'

    def wk(n):
        w = WEEKS[n]
        lis = ''.join(f'<li>{t}{src_tag(c)}</li>' for t, c in w['items'])
        return f'<ol>{lis}</ol>\n<p class="quiz-explain">已插入筆記：<a href="{FILES[n].name}#section-{w["sec"]}">{NAME[n]}</a>（藍框「{MARK} - {w["title"]}」）</p>'

    def blocks(lst):
        return ''.join(f'<h3>{h}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>' for h, items in lst)

    noLecture = '<div class="alert alert-warn"><div class="alert-label">注意</div><p>本學期沒有這個病的講義，以下<strong>只有 B06 共筆</strong>（{}），沒有用講義核對；考試範圍以老師上課為準。</p></div>'
    diff = '<div class="table-wrap"><table><thead><tr><th>主題</th><th>B06 共筆</th><th>本學期講義／本站筆記</th><th>判斷</th></tr></thead><tbody>' + \
        ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in DIFF) + '</tbody></table></div>' + \
        '<div class="alert alert-info"><div class="alert-label">說明</div><p>這些差異只列在這裡，各週筆記原本的內容<strong>沒有改動</strong>。如果要依共筆修改章節筆記，請先確認。</p></div>'

    main = '<main class="pagebody" id="mainContent">\n'
    i = 1
    main += section(i, 'abstract', abstract); i += 1
    main += section(i, 'exam', exam, '共筆裡和考試有關的紀錄；年份是 109 學年，今年的考試以老師公告為準。'); i += 1
    for n in sorted(WEEKS):
        main += section(i, f'w{n}', wk(n), f'對應本站<a href="{FILES[n].name}">第 {n} 份筆記</a>；只列筆記沒寫的部分。'); i += 1
    main += section(i, 'ae', noLecture.format('1103') + blocks(AE)); i += 1
    main += section(i, 'adeno', noLecture.format('1110') + blocks(ADENO)); i += 1
    main += section(i, 'diff', diff, '共筆和本學期講義（或本站筆記）說法不同、或共筆內部前後不一的地方。'); i += 1
    main += '\n  </main>'

    t = TPL.read_text(encoding='utf-8')
    head = t[:t.index('<div class="pagewrap">')]
    tail = t[t.index('</main>') + len('</main>'):]
    head = head.replace('<title>禽病學：期末統整 - yc._vetalk</title>', '<title>禽病學：B06 共筆補充 - yc._vetalk</title>')
    head = re.sub(r'<style>/\* 統整表格很寬.*?</style>\n', '', head, flags=re.S)
    head = head.replace('<span class="current">期末統整</span>', '<span class="current">B06 共筆補充</span>')
    head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">B06 共筆補充 Class Notes (2020)</h1>', head)
    head = re.sub(r'<p class="page-subtitle">.*?</p>', f'<p class="page-subtitle">109 學年學生共筆（吳乃慧老師部分）與本學期期末講義逐條對照：講義沒寫的 {total} 條、本學期沒有講義的 AE 與腺病毒、考試資訊、共筆與講義的差異</p>', head)
    head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末補充）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">B06（109 學年）禽病學學生共筆 0105、1103、1110、1124、1215、1229（吳乃慧老師部分）；對照本學期講義與本站筆記</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-16</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">共筆對照（不是本學期講義）</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)
    toc = '<div class="pagewrap">\n  <nav class="toc">\n    <div class="section-label">總覽</div>\n'
    for sid, name, icon in secs:
        if sid == 'w13':
            toc += '    <div class="section-label" style="margin-top:8px;">各週補充</div>\n'
        if sid == 'ae':
            toc += '    <div class="section-label" style="margin-top:8px;">本學期沒有講義</div>\n'
        if sid == 'diff':
            toc += '    <div class="section-label" style="margin-top:8px;">對照</div>\n'
        act = ' class="active"' if sid == 'abstract' else ''
        toc += f'''    <a{act} onclick="showSection('{sid}')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>\n'''
    toc += '  </nav>\n\n  '
    names_js = 'const SECTION_NAMES = {\n' + ''.join(f"  '{a}': '{b}',\n" for a, b, _ in secs) + '};'
    tail = re.sub(r'const SECTION_NAMES = \{.*?\};', names_js, tail, flags=re.S)
    html = head + toc + main + '\n</div>\n' + tail
    OUT.write_text(html, encoding='utf-8')

    ids = re.findall(r'\sid="([^"]+)"', html)
    print('sections ok', re.findall(r'class="section" id="section-([a-z0-9-]+)"', html) == [s for s, _, _ in secs],
          '| dup', {x for x in ids if ids.count(x) > 1} or 'none', '| details', html.count('<details'), html.count('</details>'), '| items', total)
    return secs

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'page':
        page()
    elif cmd == 'insert':
        ws = sorted(WEEKS) if sys.argv[2] == 'all' else [int(x) for x in sys.argv[2:]]
        insert(ws)
