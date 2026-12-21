"""反芻 B06 共筆整合：產生 B06共筆補充.html，並把共筆補充框插回 week09–13 筆記（.html 與 .src）。

用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/反芻/b06/build_b06.py page
  python3 讀書筆記/scripts/course_tools/反芻/b06/build_b06.py insert   # 已插過的框會略過
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(HERE.parent / 'final_exam'))
from data_b06 import BOXES, TEACHER, EXAM, DIFF, RESP, BRD
from common import SUB, ROOT, table, assemble

SRCDIR = HERE.parent
FILES = {int(f.name[4:6]): f for f in SUB.glob('week*.html') if f.name[4:6] in ('09', '10', '11', '12', '13')}
MARK = 'B06 共筆補充（109 學年）'
OUT = SUB / 'B06共筆補充.html'


def tag(c):
    return f'（B06 共筆 {c}）'


def box(key):
    w = BOXES[key]
    lis = ''.join(f'\n          <li>{t}{tag(c)}</li>' for t, c in w['items'])
    return f'''      <details open class="alert alert-info study-note b06-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary style="cursor:pointer;font-weight:700">{MARK} - {w['title']}</summary>
        <p>以下取自 109 學年（2020 秋）學生共筆中{TEACHER[key[0]]}老師的上課內容，只收本頁講義筆記沒寫或寫得比較少的部分；不是本學期講義。和講義不同的地方以講義為準，整理在<a href="B06共筆補充.html#section-diff">共筆頁的差異表</a>。</p>
        <ol>{lis}
        </ol>
      </details>
'''


def insert_into(text, sec, block, title, is_src):
    if f'{MARK} - {title}' in text:
        return None
    pat = (r'^@@sec ' + re.escape(sec) + r'\|') if is_src else (r'id="section-' + re.escape(sec) + '"')
    m = re.search(pat, text, re.M)
    assert m, sec
    j = text.index('<footer class="note-footer">', m.end())
    j = text.rindex('\n', 0, j) + 1
    return text[:j] + block + text[j:]


def insert():
    for key in BOXES:
        n, sec = key
        h = FILES[n]
        for path, is_src in [(h, False), (SRCDIR / (h.stem + '.src'), True)]:
            t = path.read_text(encoding='utf-8')
            new = insert_into(t, sec, box(key), BOXES[key]['title'], is_src)
            if new is None:
                print(f'  week{n:02d} {sec} {path.suffix} 已有，略過')
            else:
                path.write_text(new, encoding='utf-8')
                print(f'  week{n:02d} {path.suffix} 插入 section-{sec}')


def blocks(lst):
    return ''.join(f'<h3>{h}</h3><ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>' for h, items in lst)


def page():
    total = sum(len(w['items']) for w in BOXES.values())
    weeks = {}
    for (n, sec), w in BOXES.items():
        weeks.setdefault(n, []).append((sec, w))
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>來源是 B06（109 學年，2020 秋）的反芻動物疾病學學生共筆。只讀和<strong>本學期期末範圍重疊</strong>的 6 份：1006（許凱程・乳牛疾病）、1013 與 1020（余品奐・理學檢查、代謝疾病）、1027（許凱程・非傳染性消化道）、1201（余品奐・小反芻獸呼吸道）、1208（許凱程・牛呼吸道與代謝疾病）。</li>
<li>逐條對照 week09–13 筆記後，講義筆記沒寫的 <strong>{total} 條</strong>依週次列在下面，也以藍框「{MARK}」插回各週筆記對應的節（預設展開）。</li>
<li><strong>1201 小反芻獸呼吸道</strong>今年沒有講義，但 2025 余品奐期末第 7–9 題就考這一堂；第 7 節整理全文。對照後，<a href="期末考古.html#section-yumcq">2025 余 7</a> 的推定答案由 (D) 改為 (A)。</li>
<li>109 學年兩位老師講過的考法（給血氣與離子要會矯正、要會輸液、呼吸道要會採樣與分類）和 2025 期末一致，見第 2 節。</li>
<li>共筆是學生寫的；和講義不同的地方一律以講義為準，列在最後一節。其中 <strong>BE 正負號共筆寫反了</strong>，算血氣題組時要小心。</li>
</ul></div>
<h3>對照範圍</h3>
''' + table(['共筆', '109 學年老師與主題', '本站筆記', '補充條數'], [
        ['1027', '許凱程・非傳染性消化道', '<a href="week09_非傳染性腸胃道疾病.html">week09 腸胃道</a>', str(sum(len(w['items']) for s, w in weeks[9]))],
        ['1208', '許凱程・牛呼吸道與代謝疾病', '<a href="week10_運動器疾病.html">week10 運動器</a>（倒牛）、week12、week13；BRD 見第 8 節', str(sum(len(w['items']) for s, w in weeks[10]))],
        ['1013、1020', '余品奐・理學檢查、代謝疾病', '<a href="week11_代謝疾病.html">week11 代謝疾病</a>', str(sum(len(w['items']) for s, w in weeks[11]))],
        ['1006、1208', '許凱程・乳牛疾病', '<a href="week12_乳牛疾病.html">week12 乳牛疾病</a>、<a href="week13_牛雌性生殖道疾病.html">week13 生殖道</a>（子宮內膜炎）', f"{sum(len(w['items']) for s, w in weeks[12])}、{sum(len(w['items']) for s, w in weeks[13])}"],
        ['1201', '余品奐・小反芻獸呼吸道', '本學期無講義（2025 余 7–9）', '第 7 節'],
    ]) + '''<div class="alert alert-warn"><div class="alert-label">注意</div><p>109 學年沒有「運動器疾病」與「牛雌性生殖道疾病」的獨立共筆，所以 week10、week13 只有 1208 順帶提到的內容。其他份共筆不在今年期末範圍：0922、0929（季昭華，期中）、1103（李國華・乳房炎，期中）、1124（余品奐・山羊繁殖）、1215（余品奐・心血管）、1222（許凱程・針灸）、1229 與 0105（鄭益謙，傳染病）。1124 與 1215 今年沒有講義，如果老師今年有上，需要另外整理。</p></div>'''
    exam = table(['出處', '內容'], EXAM) + '<p>年份是 109 學年，今年的考試以老師公告為準。</p>'

    secs = [('abstract', '這頁是什麼', '⭐', '總覽', '', abstract),
            ('exam', '109 學年考試資訊', '📅', '總覽', '共筆裡和考試有關的紀錄。', exam)]
    NAMES = {9: '腸胃道（week09）', 10: '運動器（week10）', 11: '代謝疾病（week11）', 12: '乳牛疾病（week12）', 13: '生殖道（week13）'}
    for n in sorted(weeks):
        body = ''
        for sec, w in weeks[n]:
            body += f'<h3>{w["title"]}</h3><ol>' + ''.join(f'<li>{t}{tag(c)}</li>' for t, c in w['items']) + '</ol>'
            body += f'<p class="quiz-explain">已插入筆記：<a href="{FILES[n].name}#section-{sec}">{FILES[n].stem.split("_", 1)[1]}・{sec}</a></p>'
        secs.append((f'w{n:02d}', NAMES[n], '📄', '各週補充', f'對應本站<a href="{FILES[n].name}">{FILES[n].stem}</a>；只列筆記沒寫的部分，老師為{TEACHER[n]}。', body))
    nolec = '<div class="alert alert-warn"><div class="alert-label">注意</div><p>本學期<strong>沒有這一講的講義</strong>，以下只有 B06 共筆（{}），沒有用講義核對；考試範圍以老師上課為準。</p></div>'
    secs.append(('resp', '小反芻獸呼吸道（余品奐）', '🫁', '本學期沒有講義', '2025 余品奐期末第 7–9 題的出處。', nolec.format('1201') +
                 '<p>對應 2025 考題：<a href="期末考古.html#section-yumcq">余 7（上呼吸道診斷）、余 8（黴漿菌與 CAE）、余 9（治療）</a>。CAE 的講義內容見 <a href="week05_羊傳染病.html#section-cae">week05</a>。</p>' + blocks(RESP)))
    secs.append(('brd', '牛呼吸道疾病 BRD（許凱程）', '🐄', '本學期沒有講義', '1208 前半；今年 BRD 在期中 week04（季昭華）講過。', nolec.format('1208') +
                 '<p>期中講義版本見 <a href="week04_牛傳染病_呼吸道疾病.html">week04 牛傳染病：呼吸道疾病</a>。</p>' + blocks(BRD)))
    diff = table(['主題', 'B06 共筆', '本學期講義／本站筆記', '判斷'], DIFF, small=True) + \
        '<div class="alert alert-info"><div class="alert-label">說明</div><p>這些差異只列在這裡，各週筆記原本的內容<strong>沒有改動</strong>（2025 余 7 的推定答案除外，已在考古頁說明）。</p></div>'
    secs.append(('diff', '共筆與講義不同的地方', '⚖️', '對照', '共筆和本學期講義（或本站筆記）說法不同、或共筆本身有誤的地方。', diff))
    assemble(OUT, '反芻動物疾病學：B06 共筆補充', 'B06 共筆補充', 'B06 共筆補充 Class Notes (2020)',
             f'109 學年學生共筆與本學期期末講義逐條對照：講義沒寫的 {total} 條（已插回 week09–13）、今年沒有講義的小反芻獸呼吸道（2025 余 7–9）、考試資訊、共筆與講義的差異',
             [('科目', '反芻動物疾病學（大四上・期末補充）'),
              ('資料來源', 'B06（109 學年）學生共筆 1006、1013、1020、1027、1201、1208；對照本學期講義與本站筆記'),
              ('最後更新', '2026-12-22'), ('整理狀態', '共筆對照（不是本學期講義）')], secs)


if __name__ == '__main__':
    {'page': page, 'insert': insert}[sys.argv[1]]()
