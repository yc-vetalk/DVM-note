"""列出 picks.tsv 指定章節前綴中缺詳解的題（完整題目）。用法：python3 show_missing.py 09 [10 ...]"""
import csv,sys,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../..'))
R={(r['科'],r['ID']):r for r in csv.DictReader(open('國考專區/索引.tsv',encoding='utf-8'),delimiter='\t')}
for l in open('國考專區/課程/豬病學/期末篩選/picks.tsv',encoding='utf-8'):
    g,s,i=l.split('\t')[:3]
    if not any(g.startswith(p) for p in sys.argv[1:]): continue
    r=R[(s,i)]
    if r['詳解']: continue
    print(f"【{g}】{s} {i} 答{r['答案'] or '?'}{' 含圖p'+r['含圖頁'] if r['含圖頁'] else ''}\n{r['題幹']}\nA {r['A']}\nB {r['B']}\nC {r['C']}\nD {r['D']}\n")
