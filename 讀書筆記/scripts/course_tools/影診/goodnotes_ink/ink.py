import sys,re,struct,json
sys.path.insert(0,sys.argv[1])
from pb import *
X=sys.argv[1]+'/../uri_gn/x/'
idx=open(X+'index.notes.pb','rb').read()
uu=[]; [uu.append(u.decode()) for u in re.findall(rb'[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}',idx) if u.decode() not in uu]
pages={}
for pi,u in enumerate(uu,1):
    try: b=open(X+'notes/'+u,'rb').read()
    except FileNotFoundError: continue
    recs=records(b); strokes=[]; texts=[]
    for k in range(0,len(recs)-1,2):
        try: h=parse(recs[k]); body=parse(recs[k+1])
        except Exception: continue
        if any(f==3 and v==1 for f,t,v in h): continue
        for f,t,v in body:
            if f==7:
                m=parse(v); col=(0,0,0,1); pts=[]
                for f2,t2,v2 in m:
                    if f2==4:
                        c=parse(v2); col=tuple(struct.unpack('<f',x[2])[0] for x in c if x[1]==5)
                    if f2==2:
                        d=bv41(v2)
                        # find first point + m
                        for i in range(8,len(d)-12):
                            x0,y0=struct.unpack('<ff',d[i:i+8]); n=struct.unpack('<I',d[i+8:i+12])[0]
                            if 1<x0<3000 and 1<y0<3000 and 0<n<20000 and i+12+16*n<=len(d):
                                fl=struct.unpack('<%df'%(4*n),d[i+12:i+12+16*n])
                                if all(1<z<3000 for z in fl):
                                    pts=[(x0,y0)]+[(fl[j],fl[j+1]) for j in range(0,len(fl),2)]; break
                if pts: strokes.append(dict(c=col,p=pts))
            if f==21 and t==2:
                try:
                    m=parse(v); txt=''; pos=None
                    for f2,t2,v2 in m:
                        if f2==32:
                            for f3,t3,v3 in parse(v2):
                                if f3==1:
                                    for f4,t4,v4 in parse(v3):
                                        if f4==2: txt=bv41(v4).decode('utf-8','ignore') if b'bv41' in v4 else v4.decode('utf-8','ignore')
                        if f2==20:
                            for f3,t3,v3 in parse(v2):
                                if f3==1:
                                    q=parse(v3); pos=[struct.unpack('<f',x[2])[0] for x in q if x[1]==5][:2]
                    segs=re.findall(r'[\u4e00-\u9fff\uff00-\uffefA-Za-z0-9 ,.()?>\-：、，（）/]+',txt)
                    segs=[x.strip() for x in segs if len(x.strip())>=2 and 'PingFang' not in x and 'Times' not in x]
                    if segs: texts.append(dict(pos=pos,lines=segs))
                except Exception as e: pass
    if strokes or texts: pages[pi]=dict(s=strokes,t=texts)
json.dump(pages,open(sys.argv[1]+'/ink.json','w'),ensure_ascii=False)
for p,v in pages.items(): print(p,len(v['s']),'strokes',v['t'][:3])
