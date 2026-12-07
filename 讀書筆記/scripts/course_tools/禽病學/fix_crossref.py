"""禽病學頁面的跨講義頁碼連結修正：內文寫「第 N 份講義 p.X」時，assemble_page.py 會把 p.X 連到本頁 PDF，
這裡改成連到第 N 份講義的 PDF（同一句裡緊接的 p.Y 也一起改）。用法：python3 fix_crossref.py <頁面.html> ..."""
import re, sys, glob, os
D = 'DVM-note/大四上/禽病學/'
# 講義編號 → 網站 PDF 檔名（從 week 檔名對應的 .src @@meta pdf 讀）
M = {}
for s in glob.glob('讀書筆記/scripts/course_tools/禽病學/week*.src'):
    t = open(s, encoding='utf-8').read()
    n = int(re.search(r'week(\d+)_', os.path.basename(s)).group(1))
    M[n] = re.search(r'^@@meta pdf=(.*)$', t, re.M).group(1)
pat = re.compile(r'(第 (\d+) 份講義(?:（[^）<]{0,6}）)?[ 　]*)((?:<a class="pdf-link" href="pdf/[^"#]+#page=\d+">[^<]*</a>(?:[、，, ]|和|與)*)+)')
for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read(); cnt = 0
    def rep(m):
        global cnt
        n = int(m.group(2))
        if n not in M: return m.group(0)
        cnt += 1
        return m.group(1) + re.sub(r'href="pdf/[^"#]+#', f'href="pdf/{M[n]}#', m.group(3))
    s2 = pat.sub(rep, s)
    open(f, 'w', encoding='utf-8').write(s2); print(os.path.basename(f), '修正', cnt, '處')
