"""國考陷阱框下方的「國考原題」折疊清單：從國考資料庫取題目、選項、官方答案與詳解，產生 HTML。

用法：python3 讀書筆記/scripts/course_tools/trap_qs.py 獸醫傳染病學:106-2#5 獸醫公共衛生學:101-2#23 ...
輸出貼到 .src 的國考陷阱框（<div class="alert alert-danger">）之後。

格式（2026-12-24 使用者要求）：陷阱框只用粗體標「正確」的事實，錯誤選項不加粗；
完整原題放在預設收起的 toggle 裡，每題答案再收一層（沿用 quiz-item／quiz-reveal 元件）。
"""
import sys, html
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'exam_scraper'))
import bank

SHORT = {'獸醫傳染病學': '', '獸醫公共衛生學': '公衛', '獸醫病理學': '病理', '獸醫普通疾病學': '普通疾病',
         '獸醫實驗診斷學': '實驗診斷', '獸醫藥理學': '藥理'}

def card(q, subj):
    y, rest = q['id'].split('-'); b, n = rest.split('#')
    label = f'{y}-{b} #{n}' + (f'（{SHORT[subj]}）' if SHORT.get(subj) else '')
    opts = ''.join(f'\n          <li>({k}) {html.escape(o)}</li>' for k, o in zip('ABCD', q['o']))
    ex = ''
    e = q.get('e')
    if e:
        lines = [html.escape(e[0])] if e[0] else []
        lines += [f'({k}) {html.escape(s)}' for k, s in zip('ABCD', e[1:5]) if s]
        ex = f'\n          <p class="quiz-explain">{"<br>".join(lines)}</p>'
    return f'''      <div class="quiz-item exam-card">
        <span class="quiz-type quiz-type-mcq">{label}</span>
        <div class="quiz-q">{html.escape(q['q'])}</div>
        <ul class="quiz-options">{opts}
        </ul>
        <details class="quiz-reveal">
          <summary></summary>
          <div class="quiz-answer correct">答案：({q['a']})</div>{ex}
        </details>
      </div>
'''

def block(refs):
    cache, cards = {}, []
    for r in refs:
        subj, qid = r.split(':')
        if subj not in cache:
            cache[subj] = bank.resolve(subj)
        q = cache[subj][qid]
        cards.append(card(q, subj))
    return (f'''      <details class="trap-qs" style="margin:-.4rem 0 1.2rem;font-size:.92em">
        <summary style="cursor:pointer;font-weight:700;color:var(--rust-700)">國考原題（{len(cards)} 題）：先自己作答，再點「顯示答案」</summary>
        <div style="margin-top:.6rem">
''' + ''.join(cards) + '''        </div>
      </details>
''')

if __name__ == '__main__':
    print(block(sys.argv[1:]), end='')
