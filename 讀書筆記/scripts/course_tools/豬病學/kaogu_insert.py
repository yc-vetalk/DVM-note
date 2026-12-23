"""把期末考古（108、111 學年）的題目插進各週筆記對應的節（節末的「期末考古原題」toggle）。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/豬病學/kaogu_insert.py
之後逐週 build.sh 重建、跑 add_quiz_entries.py。可重跑（先刪掉舊的 kaogu-qs auto 再插）。
- 題目資料來自 swine_page_builder/kaogu/build_kaogu_final.py（Y111、Y108、ESS111、ESS108），改題目請改那裡。
- 108 學年與 111 學年同題的只放一張卡，標「108 學年 Qn 同題」。
- 生殖、屠宰衛生題（標「今年講義尚未涵蓋」）今年不在期末範圍，不插。
- 但題目屬生殖／屠宰、答案選項在今年講義的（標「答案選項在今年講義」，PART）照插：111 Q12（＝108 Q15）、108 Q28。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'swine_page_builder/kaogu'))
import build_kaogu_final as K

WEEKS = {'week09': 'week09_細菌性疾病III', 'week10': 'week10_細菌性疾病IV', 'week11': 'week11_豬隻生產醫學',
         'week14': 'week14_營養與其他原因疾病', 'week15': 'week15_寄生蟲黴菌與黴菌毒素'}
# 詳解裡沒有週次連結的題：手動對應 (學年, 題號) → (週, 節)
MAP = {
    (111, 3): ('week15', 'cocci'), (111, 7): ('week10', 'strepcl'), (111, 13): ('week09', 'mps'), (111, 14): ('week15', 'toxo'),
    (111, 17): ('week15', 'ascaris'), (111, 18): ('week14', 'othervit'), (111, 20): ('week15', 'ergot'), (111, 21): ('week15', 'cocci'),
    (111, 23): ('week09', 'lepto'), (111, 24): ('week09', 'mycoother'), (111, 26): ('week09', 'sd'), (111, 27): ('week15', 'kidney'),
    (111, 28): ('week15', 'myco'), (111, 29): ('week14', 'ulcer'), (111, 12): ('week14', 'maternal'),
    (108, 5): ('week10', 'pelesion'), (108, 8): ('week15', 'ergot'), (108, 11): ('week10', 'strepcl'), (108, 12): ('week14', 'tailbite'),
    (108, 13): ('week14', 'minerals'), (108, 16): ('week15', 'cocci'), (108, 19): ('week15', 'kidney'), (108, 21): ('week15', 'ascaris'),
    (108, 24): ('week15', 'cocci'), (108, 25): ('week15', 'kidney'), (108, 30): ('week14', 'behavior'), (108, 28): ('week10', 'campy'),
    ('E111', '1'): ('week14', 'ulcer'), ('E111', '2'): ('week14', 'tailbite'), ('E111', '3'): ('week15', 'cocci'),
    ('E111', '4'): ('week11', 'biosec'), ('E108', '4'): ('week09', 'mps'),
}
# 原本由詳解裡的週次連結推得；詳解改成不放連結後固定寫在這裡
MAP.update({(111, 1): ('week15', 'mange'), (111, 2): ('week15', 'zea'), (111, 5): ('week10', 'pe'), (111, 6): ('week15', 'ergot'), (111, 9): ('week09', 'myco'), (111, 10): ('week14', 'minerals'), (111, 11): ('week14', 'salt'), (111, 15): ('week14', 'vite'), (111, 22): ('week11', 'env'), (108, 6): ('week11', 'nursery')})
ESS_DUP = {'1': '1', '2': '2', '3': '3'}   # 108 問答 1–3 與 111 問答 1–3 同一題（108-1 要三類都寫）

def target(key, exp):
    if key in MAP:
        return MAP[key]
    m = re.search(r'href="(week\d\d)_[^"]+\.html#section-(\w+)"', exp)
    return (m.group(1), m.group(2)) if m else None

def collect():
    """回傳 {(週, 節): [卡片 HTML]}。"""
    dup108 = {}
    for n108, n111 in K.DUP108.items():
        dup108.setdefault(n111, []).append(n108)
    out, skipped = {}, []
    def put(tg, html):
        out.setdefault(tg, []).append(html)
    for q in K.Y111:
        if K.NOT in q[4]:
            skipped.append(f'111 Q{q[0]}'); continue
        tg = target((111, q[0]), q[4]); assert tg, ('111', q[0])
        c = K.card(111, q)
        if q[0] in dup108:
            same = '、'.join(f'Q{n}' for n in dup108[q[0]])
            c = c.replace('學年 Q%d（' % q[0], '學年 Q%d・108 學年 %s 同題（' % (q[0], same), 1)
        put(tg, c)
    for q in K.Y108:
        if K.NOT in q[4]:
            skipped.append(f'108 Q{q[0]}'); continue
        if q[0] in K.DUP108:
            continue
        tg = target((108, q[0]), q[4]); assert tg, ('108', q[0])
        put(tg, K.card(108, q))
    for n, stem, exp in K.ESS111:
        c = K.ess(111, (n, stem, exp))
        if n in ESS_DUP:
            c = c.replace(f'111 學年 問答 {n}（手寫）', f'111 學年 問答 {n}・108 學年 問答 {ESS_DUP[n]} 同題（手寫）', 1)
        put(target(('E111', n), exp), c)
    for n, stem, exp in K.ESS108:
        if n in ESS_DUP.values() or K.NOT in exp:
            continue
        put(target(('E108', n), exp), K.ess(108, (n, stem, exp)))
    return out, skipped

def toggle(cards):
    return (f'''      <details class="kaogu-qs auto" style="margin:1rem 0 1.2rem;font-size:.92em">
        <summary style="cursor:pointer;font-weight:700;color:var(--green-700)">期末考古原題（{len(cards)} 題，108／111 學年葉光勝老師）：先自己作答，再點「顯示答案」</summary>
        <div style="margin-top:.6rem">
''' + '\n'.join(cards) + '''
        </div>
        <p style="font-size:.9em;color:var(--fg-muted)">答案非官方，依今年講義判斷；完整考卷見<a href="期末考古.html">期末考古</a>。</p>
      </details>''')

def main():
    groups, skipped = collect()
    root = HERE
    for wk, stem in WEEKS.items():
        p = root / f'{stem}.src'
        t = re.sub(r'\n      <details class="kaogu-qs auto".*?\n      </details>(?=\n)', '', p.read_text(encoding='utf-8'), flags=re.S)
        for (w, sec), cards in groups.items():
            if w != wk:
                continue
            m = re.search(r'^@@sec ' + re.escape(sec) + r'\|', t, re.M); assert m, (wk, sec)
            nxt = re.search(r'^@@(sec|group) ', t[m.end():], re.M)
            k = m.end() + nxt.start() if nxt else len(t)
            while t[k - 1] == '\n':
                k -= 1
            t = t[:k] + '\n' + toggle(cards) + t[k:]
            print(f'  {wk} {sec}: {len(cards)} 題')
        p.write_text(t, encoding='utf-8')
    print('不插（今年不在範圍）：', '、'.join(skipped))

if __name__ == '__main__':
    main()
