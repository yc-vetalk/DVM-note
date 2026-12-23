import json,re,pymupdf,os,sys
from PIL import Image,ImageDraw,ImageFont,ImageChops
S=sys.argv[1]
ink=json.load(open(S+'/ink.json'))
d=pymupdf.open('DVM-note/大四上/獸醫臨床及影像診斷學/pdf/泌尿道Urinary.pdf')
font=ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',30)
K=2.0; Z=2.0
out=S+'/ov'; os.makedirs(out,exist_ok=True)
def clean(t):
    t=re.sub(r'^[A-Z0-9](?=[一-鿿])','',t)
    if t.startswith('(') and ')' not in t: t=t[1:]
    return t
for p,v in ink.items():
    p=int(p); pg=d[p-1]
    pix=pg.get_pixmap(matrix=pymupdf.Matrix(Z,Z)); im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
    orig=im.copy(); xs=[];ys=[]
    hl=Image.new('RGBA',im.size,(0,0,0,0)); dh=ImageDraw.Draw(hl)
    pen=Image.new('RGBA',im.size,(0,0,0,0)); dp=ImageDraw.Draw(pen)
    for s in v['s']:
        c=s['c']; col=tuple(int(255*x) for x in c[:3]) if len(c)>=3 else (220,40,40)
        pts=[(x/K*Z,y/K*Z) for x,y in s['p']]
        if len(pts)<2: continue
        if c[0]>0.9 and c[1]>0.9 and c[2]<0.7: dh.line(pts,fill=col+(255,),width=22,joint='curve')
        else: dp.line(pts,fill=col+(255,),width=5,joint='curve')
        xs+=[a for a,b in pts]; ys+=[b for a,b in pts]
    a=hl.split()[3].point(lambda q:int(q*0.45)); hl.putalpha(a)
    im=Image.alpha_composite(im.convert('RGBA'),hl); im=Image.alpha_composite(im,pen).convert('RGB'); dr=ImageDraw.Draw(im)
    for t in v['t']:
        if not t['pos']: continue
        x,y=t['pos'][0]/K*Z,t['pos'][1]/K*Z
        for i,l in enumerate(t['lines']):
            l=clean(l); bb=dr.textbbox((x,y+i*40),l,font=font)
            dr.rectangle([bb[0]-4,bb[1]-4,bb[2]+4,bb[3]+4],fill=(255,248,200))
            dr.text((x,y+i*40),l,font=font,fill=(200,30,30)); xs+=[bb[0],bb[2]]; ys+=[bb[1],bb[3]]
    diff=ImageChops.difference(orig,Image.new('RGB',orig.size,(255,255,255))).convert('L').point(lambda q:255 if q>20 else 0)
    bb=diff.getbbox() or (0,0,*orig.size)
    if xs: bb=(min(bb[0],min(xs)),min(bb[1],min(ys)),max(bb[2],max(xs)),max(bb[3],max(ys)))
    bb=(max(0,int(bb[0])-12),max(0,int(bb[1])-12),min(orig.width,int(bb[2])+12),min(orig.height,int(bb[3])+12))
    for name,img in (('p',orig),('n',im)):
        c=img.crop(bb); c=c.resize((1300,int(c.height*1300/c.width))) if c.width>1300 else c
        c.save(f'{out}/{name}{p:03d}.jpg',quality=85)
ps=[7,8,32,42,44,45,66,72,99,98]
th=[Image.open(out+'/n%03d.jpg'%p).resize((400,300)) for p in ps]
sh=Image.new('RGB',(2000,600),'white')
for i,t in enumerate(th): sh.paste(t,((i%5)*400,(i//5)*300))
sh.save(S+'/ov_sheet.png'); print('ok')
