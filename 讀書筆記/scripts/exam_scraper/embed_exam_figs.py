"""統整頁（md_to_html.py 產生）的看圖題嵌入原卷截圖。md_to_html 重產頁面後要再跑一次（冪等）。
用法（repo 根目錄）：python3 讀書筆記/scripts/exam_scraper/embed_exam_figs.py DVM-note/國考/獸醫傳染病學/禽病學統整.html [考科=獸醫傳染病學]
截圖位置：DVM-note/國考/練習/img/<考科>/<年-次>_<題號>.jpg（bank.py 產生）。題幹含「圖」且有截圖才插入。"""
import os, re, sys
page = sys.argv[1]; subj = sys.argv[2] if len(sys.argv) > 2 else '獸醫傳染病學'
imgdir = os.path.join('DVM-note/國考/練習/img', subj)
rel = os.path.relpath(imgdir, os.path.dirname(page))
s = open(page, encoding='utf-8').read(); n = 0
s = re.sub(r'<div class="figure exam-fig">.*?</div></div>', '', s)   # 先移除舊的，重跑不會重複
pat = re.compile(r'(<span class="quiz-type[^"]*">(\d+)年第(.)次・第(\d+)題</span><div class="quiz-q">([^<]*)</div><ul class="quiz-options">(?:(?!</ul>).)*</ul>)', re.S)
def rep(m):
    global n
    if '圖' not in m.group(5): return m.group(0)
    key = f"{m.group(2)}-{'1' if m.group(3) == '一' else '2'}_{m.group(4)}"
    if not os.path.exists(os.path.join(imgdir, key + '.jpg')): print('缺截圖', key); return m.group(0)
    n += 1
    return (m.group(1) + f'<div class="figure exam-fig"><img src="{rel}/{key}.jpg" alt="{m.group(2)}年第{m.group(3)}次第{m.group(4)}題原卷附圖" loading="lazy">'
            f'<div class="figure-source">來源：考選部 {m.group(2)} 年第{m.group(3)}次試題原卷截圖</div></div>')
s = pat.sub(rep, s)
open(page, 'w', encoding='utf-8').write(s); print('嵌入', n, '張')
