"""把詳解與標籤附加進資料庫。輸入檔每題兩行：
E|科|ID|總評|A|B|C|D
T|科|ID|章節|物種|系統|題型|通報|關鍵詞|標記
已存在相同 ID 的行會略過（不覆蓋）。用法：python3 write_exp.py <輸入檔>"""
import sys,os,collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../..'))
LONG={'傳染':'獸醫傳染病學','病理':'獸醫病理學','藥理':'獸醫藥理學','實驗診斷':'獸醫實驗診斷學','普通疾病':'獸醫普通疾病學','公衛':'獸醫公共衛生學'}
HEAD='ID\t章節\t物種\t系統\t題型\t通報\t關鍵詞\t標記\n'
n=collections.Counter()
for line in open(sys.argv[1],encoding='utf-8'):
    line=line.rstrip('\n')
    if not line.strip() or line.startswith('#'): continue
    k,s,i,*rest=line.split('|'); paper=i.split('#')[0]
    if k=='E':
        assert len(rest)==5 or (len(rest)==1 and rest[0].startswith('=')),(i,len(rest))
        f=f'國考專區/詳解/{LONG[s]}/{paper}.txt'; os.makedirs(os.path.dirname(f),exist_ok=True)
        old=open(f,encoding='utf-8').read() if os.path.exists(f) else ''
        if any(l.startswith(i+'|') for l in old.split('\n')): n['E略過']+=1; continue
        open(f,'a',encoding='utf-8').write(('' if not old or old.endswith('\n') else '\n')+'|'.join([i]+rest)+'\n'); n['E']+=1
    elif k=='T':
        assert len(rest)==7,(i,len(rest))
        f=f'國考專區/標籤/{LONG[s]}/{paper}.tsv'; os.makedirs(os.path.dirname(f),exist_ok=True)
        old=open(f,encoding='utf-8').read() if os.path.exists(f) else HEAD
        if any(l.startswith(i+'\t') for l in old.split('\n')): n['T略過']+=1; continue
        open(f,'w',encoding='utf-8').write(old+('' if old.endswith('\n') else '\n')+'\t'.join([i]+rest)+'\n'); n['T']+=1
print(dict(n))
