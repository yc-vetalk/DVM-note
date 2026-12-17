"""寫入一批詳解後，只列出這批題目的 bank.py check 問題。用法：python3 check_batch.py exp_xx.txt"""
import collections,subprocess,sys,os,re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../..'))
L={'傳染':'獸醫傳染病學','病理':'獸醫病理學','藥理':'獸醫藥理學','實驗診斷':'獸醫實驗診斷學','普通疾病':'獸醫普通疾病學','公衛':'獸醫公共衛生學'}
c=collections.defaultdict(set)
for l in open(sys.argv[1],encoding='utf-8'):
    if l.startswith('E|'): _,s,i,*_=l.split('|'); c[L[s]].add(i)
for s,ids in c.items():
    out=subprocess.run(['./.venv/bin/python','讀書筆記/scripts/exam_scraper/bank.py','check',s,*sorted({i.split('#')[0] for i in ids})],capture_output=True,text=True).stdout
    rel=[l for l in out.split('\n') if any(re.search(re.escape(i)+r'\b',l) for i in ids)]
    print(s,len(ids),'題；問題',len(rel)); [print('  ',x) for x in rel]
