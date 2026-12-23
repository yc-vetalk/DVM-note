import re,os,struct,lz4.block
def varint(b,i):
    r=s=0
    while True:
        c=b[i]; i+=1; r|=(c&0x7f)<<s; s+=7
        if c<0x80: return r,i
def parse(b):
    i=0; out=[]
    while i<len(b):
        k,i=varint(b,i); f,t=k>>3,k&7
        if t==0: v,i=varint(b,i)
        elif t==1: v=b[i:i+8]; i+=8
        elif t==5: v=b[i:i+4]; i+=4
        elif t==2:
            l,i=varint(b,i); v=b[i:i+l]; i+=l
        else: raise ValueError(t)
        out.append((f,t,v))
    return out
def records(b):
    i=0; out=[]
    while i<len(b):
        l,i=varint(b,i); out.append(b[i:i+l]); i+=l
    return out
def bv41(b):
    out=b''; i=0
    while True:
        j=b.find(b'bv41',i)
        if j<0: break
        us,cs=struct.unpack('<II',b[j+4:j+12])
        out+=lz4.block.decompress(b[j+12:j+12+cs],uncompressed_size=us); i=j+12+cs
    return out
