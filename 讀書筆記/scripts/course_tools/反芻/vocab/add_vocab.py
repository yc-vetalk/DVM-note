"""把「英文單字表」章節插進 week09–13 的 .src（練習題之前），再用 build.sh 重建。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/vocab/add_vocab.py
已有 @@sec vocab 的頁面會先移除舊章節再插入（可重複執行）。
"""
import re, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from vocab_data import ROOTS, WEEKS

ROOT = HERE.parents[4]
SRCDIR = HERE.parent
FILES = {9: 'week09_非傳染性腸胃道疾病', 10: 'week10_運動器疾病', 11: 'week11_代謝疾病',
         12: 'week12_乳牛疾病', 13: 'week13_牛雌性生殖道疾病'}


def section(n):
    roots = ''.join(f'<tr><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>' for a, b, c in ROOTS)
    out = ['@@sec vocab|🔤|英文單字表|英文單字表 Vocabulary',
           '      <p class="section-desc">講義與考題裡的英文術語：先看字根拆解，題目裡看到不熟的字可以從這裡反查。考試寫英文時注意拼字。</p>',
           '      <details class="alert alert-info" style="font-size:.9em;margin:.6rem 0"><summary style="cursor:pointer;font-weight:700">常用字根（每頁共用）</summary>',
           f'        <div class="table-wrap"><table><thead><tr><th>字根</th><th>意思</th><th>例子</th></tr></thead><tbody>{roots}</tbody></table></div>',
           '      </details>']
    for title, rows in WEEKS[n]:
        out.append(f'      <h3>{title}</h3>')
        tr = ''.join(f'<tr><td><strong>{e}</strong></td><td>{r}</td><td>{z}</td><td>{k}</td></tr>' for e, r, z, k in rows)
        out.append(f'      <div class="table-wrap" style="font-size:.92em"><table><thead><tr><th style="width:24%">英文</th><th style="width:26%">字根拆解</th><th style="width:20%">中文</th><th>本頁重點</th></tr></thead><tbody>{tr}</tbody></table></div>')
    out.append('      <footer class="note-footer">字根拆解為整理者補充，供理解與記憶；中文譯名以講義與本站筆記為準。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>')
    return '\n'.join(out) + '\n'


for n, stem in FILES.items():
    p = SRCDIR / f'{stem}.src'
    s = p.read_text(encoding='utf-8')
    s = re.sub(r'@@sec vocab\|.*?(?=@@sec quiz\|)', '', s, flags=re.S)
    assert s.count('@@sec quiz|') == 1, stem
    s = s.replace('@@sec quiz|', section(n) + '@@sec quiz|', 1)
    p.write_text(s, encoding='utf-8')
    r = subprocess.run(['bash', str(SRCDIR / 'build.sh'), stem, str(n)], cwd=ROOT, capture_output=True, text=True)
    print(stem, '→', (r.stdout.strip().splitlines() or ['?'])[-1], r.stderr.strip()[-200:])
