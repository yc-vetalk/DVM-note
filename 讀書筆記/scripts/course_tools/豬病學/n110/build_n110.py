"""豬病學 110 學年學長姐筆記整合：產生補充頁，並把綠框插進各週 .src（之後用 build.sh 重建頁面）。

用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/豬病學/n110/build_n110.py page
  python3 讀書筆記/scripts/course_tools/豬病學/n110/build_n110.py insert all     # 已插過的框會略過
插入後逐週跑：bash 讀書筆記/scripts/course_tools/豬病學/build.sh <週次 src>，
再跑 add_quiz_entries.py 補回自我測驗入口。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data_n110 import WEEKS, REPRO, SLAUGHTER, DDN_CASE, DDN_CYAN, DDN_PNEU, DIFF

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/豬病學'
SRCDIR = HERE.parent
TPL = SUB / '期末統整.html'
OUTNAME = '110學年筆記補充.html'
OUT = SUB / OUTNAME
FILES = {int(f.name[4:6]): f for f in SUB.glob('week*.html') if int(f.name[4:6]) in WEEKS}
NAME = {n: f.stem.split('_', 1)[1] for n, f in FILES.items()}
MARK = '110 學年學長姐筆記補充'

def tag(c):
    return f'（110 筆記：{c}）'

def box(w):
    lis = ''.join(f'\n          <li>{t}{tag(c)}</li>' for t, c in w['items'])
    return f'''      <details open class="alert alert-success study-note n110-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary style="cursor:pointer;font-weight:700">{MARK} - {w['title']}</summary>
        <p>以下取自 110 學年（2021 秋）學長姐的豬病學期末筆記，只收本頁講義筆記與 B06 共筆藍框都沒寫、或說法不同的部分；不是本學期講義，考試以講義為準（<a href="{OUTNAME}#section-diff">差異表</a>）。</p>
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
    k = j
    while k > 0 and text[k - 1] == '\n':
        k -= 1
    return text[:k] + '\n' + box(w).rstrip('\n') + text[k:]

def insert(weeks):
    for n in weeks:
        s = SRCDIR / (FILES[n].stem + '.src')
        t = s.read_text(encoding='utf-8')
        for w in WEEKS[n]:
            new = insert_into(t, w)
            if new is None:
                print(f'  week{n:02d} {w["sec"]} 已有，略過')
            else:
                t = new
                print(f'  week{n:02d} 插入 section-{w["sec"]}：{w["title"]}')
        s.write_text(t, encoding='utf-8')

FOOT = '<footer class="note-footer">資料來源：110 學年（2021 秋）豬病學學長姐期末筆記與豬病學動動腦教案；不是本學期講義，和講義不同時以講義為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'

def table(head, rows):
    return ('<div class="table-wrap"><table><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' +
            ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')

def blocks(lst):
    return ''.join(f'<h3>{h}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>' for h, items in lst)

def page():
    secs = [('abstract', '這頁是什麼', '⭐')]
    secs += [(f'w{n}', NAME[n], '📄') for n in sorted(WEEKS)]
    secs += [('repro', '生殖：B06 沒寫的部分', '🤰'), ('slaughter', '屠宰衛生：B06 沒寫的部分', '🏭'),
             ('ddn', '豬病學動動腦（110 學年教案）', '🧩'), ('diff', '筆記與講義不同的地方', '⚖️')]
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
    total = sum(len(w['items']) for n in WEEKS for w in WEEKS[n])
    nbox = sum(len(WEEKS[n]) for n in WEEKS)
    link = lambda n: f'<a href="{FILES[n].name}">{NAME[n]}</a>'
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>來源是 110 學年（2021 秋）學長姐的豬病學期末筆記：11 份主題筆記（黴漿菌、鉤端、赤痢、增生性腸病、行為、胃潰瘍、營養、生產醫學、寄生蟲、黴菌、生殖）、一張期末整理表、一份「期末考筆記和考古整理」，以及當年的豬病學動動腦教案。</li>
<li>這些筆記和本學期講義幾乎一樣，本站週次筆記與 B06 共筆藍框<strong>九成以上都已寫到</strong>；逐條對照後只剩 <strong>{total} 條</strong>是新的或說法不同，以 {nbox} 個綠框「{MARK}」插回各週筆記（預設展開）。</li>
<li>生殖與屠宰衛生本學期沒有講義，B06 共筆補充頁已有完整整理（<a href="B06共筆補充.html#section-repro">生殖</a>、<a href="B06共筆補充.html#section-slaughter">屠宰</a>）；這裡只列 B06 沒寫的細節（第 {num['repro']}、{num['slaughter']} 節）。</li>
<li>本學期也有豬病學動動腦（11/26、12/03），第 {num['ddn']} 節是 110 學年的教案與學習目標，可當鑑別診斷練習。</li>
<li>同資料夾的 B06 共筆和 12/17 已整合的是同一批檔案（逐檔比對相同），不重收。</li>
</ul></div>
<h3>對照範圍</h3>
''' + table(['110 學年筆記', '本站筆記', '新增'], [
        ['黴漿菌、鉤端螺旋體症、豬赤痢', link(9), f'{sum(len(w["items"]) for w in WEEKS[9])} 條'],
        ['增生性腸病', link(10), f'{sum(len(w["items"]) for w in WEEKS[10])} 條'],
        ['台灣豬隻的生產醫學', link(11), f'{sum(len(w["items"]) for w in WEEKS[11])} 條'],
        ['行為問題、胃潰瘍、營養缺乏或過剩', link(14), f'{sum(len(w["items"]) for w in WEEKS[14])} 條'],
        ['寄生蟲、黴菌性、期末整理表', link(15), f'{sum(len(w["items"]) for w in WEEKS[15])} 條'],
        ['生殖系統疾病、配種豬隻的壽命', '本學期無講義', f'第 {num["repro"]} 節'],
        ['期末考筆記：豬病與公共衛生', '本學期無講義', f'第 {num["slaughter"]} 節'],
    ]) + '''
<div class="alert alert-info"><div class="alert-label">補充</div><p>「期末考筆記和考古整理」裡的選擇題都是歷屆國考題，本站已收在<a href="期末國考.html">期末國考複習</a>；問答題（胃潰瘍危險因子三類、寫一種豬隻行為與後果、HACCP 七原則、生物安全）見<a href="期末考古.html">期末考古</a>。筆記用「母性行為」回答行為題（初產母豬咬仔、壓死佔仔豬死亡約 1/3，處理方法見<a href="week14_營養與其他原因疾病.html#section-maternal">第 14 週母性行為</a>），可當咬尾以外的第二種寫法。</p></div>'''

    def wk(n):
        out = ''
        for w in WEEKS[n]:
            lis = ''.join(f'<li>{t}{tag(c)}</li>' for t, c in w['items'])
            out += f'<h3>{w["title"]}</h3><ol>{lis}</ol>\n<p class="quiz-explain">已插入筆記：<a href="{FILES[n].name}#section-{w["sec"]}">{NAME[n]}</a>（綠框「{MARK} - {w["title"]}」）</p>\n'
        return out

    noLecture = '<div class="alert alert-warn"><div class="alert-label">注意</div><p>本學期沒有這個主題的講義；以下只有 110 學年學生筆記，沒有用講義核對，考試範圍以老師上課為準。</p></div>'
    ddn = ('<div class="alert alert-info"><div class="alert-label">資訊</div><p>動動腦是分組案例討論（佔學期成績 10%）：老師發教案，第一次著重描述事實、訂學習目標，第二次加入剖檢與檢驗結果縮小診斷範圍，最後交書面報告。以下是 110 學年的教案；本學期的教案可能不同。</p></div>'
           + '<h3>教案</h3>' + table(['', '內容'], DDN_CASE)
           + '<h3>學習目標一：豬隻發紺（cyanosis）的鑑別</h3><p>發紺部位分肢端、腹側、全身；敗血症與毒血症常造成肢端紅到紫色變色。學長姐那組列的原因：</p>'
           + table(['類別', '可能原因'], DDN_CYAN)
           + '<h3>學習目標二：肺炎型態（看分布與觸感）</h3>'
           + table(['型態', '分布', '觸感', '肉眼滲出物', '可能病原'], DDN_PNEU)
           + '''<details class="quiz-reveal"><summary>自己想想：這個教案最可能是什麼？</summary>
<p><strong>我的推測（非官方答案）：敗血性沙門氏菌症（<em>Salmonella</em> Choleraesuis）。</strong></p>
<ul>
<li>11–15 週齡、高燒、耳朵與鼻吻發紺、全身皮膚出血點 → 敗血症；肝脾腫大、淋巴結出血也符合。</li>
<li>肺臟「像橡膠般堅實」→ 間質性肺炎，上表列的病原包含革蘭氏陰性敗血症（沙門氏菌）。</li>
<li>革蘭氏陰性、<strong>ONPG 陰性</strong>（不發酵乳糖）符合沙門氏菌；citrate 反應依血清型與菌株不同，以實驗室手冊為準。</li>
<li>要排除：豬瘟、非洲豬瘟（臨床很像，但這裡分離到細菌，仍要送檢排除法定傳染病）；APP（出血性壞死性肺炎、病變非常硬且有纖維素胸膜炎，不是橡膠感）；<em>G. parasuis</em>（多發性漿膜炎）。</li>
</ul></details>''')
    diff = table(['主題', '110 學年筆記', '本學期講義／其他來源', '判斷'], DIFF)

    main = '<main class="pagebody" id="mainContent">\n'
    main += section('abstract', abstract)
    for n in sorted(WEEKS):
        main += section(f'w{n}', wk(n), f'對應本站<a href="{FILES[n].name}">第 {n} 週筆記</a>；只列講義筆記與 B06 藍框都沒寫的部分。')
    main += section('repro', noLecture + blocks(REPRO), '完整的生殖整理見 <a href="B06共筆補充.html#section-repro">B06 共筆補充</a>；這裡只補 B06 沒寫的。')
    main += section('slaughter', noLecture + blocks(SLAUGHTER), '完整的屠宰衛生整理見 <a href="B06共筆補充.html#section-slaughter">B06 共筆補充</a>；這裡只補 B06 沒寫的。')
    main += section('ddn', ddn)
    main += section('diff', diff, '筆記和本學期講義（或 B06 共筆）說法不同、或筆記前後不一的地方；考試照講義寫。')
    main += '\n  </main>'

    t = TPL.read_text(encoding='utf-8')
    head = t[:t.index('<div class="pagewrap">')]
    tail = t[t.index('</main>') + len('</main>'):]
    head = re.sub(r'<title>.*?</title>', '<title>豬病學：110 學年筆記補充 - yc._vetalk</title>', head)
    head = head.replace('<span class="current">期末統整</span>', '<span class="current">110 學年筆記補充</span>')
    head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">110 學年筆記補充 Senior Notes (2021)</h1>', head)
    head = re.sub(r'<p class="page-subtitle">.*?</p>', f'<p class="page-subtitle">110 學年學長姐期末筆記與本學期講義、B06 共筆逐條對照：新的或說法不同的 {total} 條、生殖與屠宰衛生的細節、豬病學動動腦教案、差異表</p>', head)
    head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末補充）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">110 學年豬病學學長姐期末筆記 11 份、期末整理表、期末考筆記和考古整理、豬病學動動腦教案；對照本學期講義、本站筆記與 B06 共筆</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-23</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">學生筆記對照（不是本學期講義）</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)
    toc = '<div class="pagewrap">\n  <nav class="toc">\n    <div class="section-label">總覽</div>\n'
    for sid, name, icon in secs:
        lab = {'w9': '各週補充', 'repro': '本學期沒有講義', 'ddn': '練習與對照'}.get(sid)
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
