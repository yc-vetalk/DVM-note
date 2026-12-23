import mlx_whisper, json, sys, opencc
A="/Users/yuchenchiu/Library/Mobile Documents/com~apple~CloudDocs/Desktop/NTU/大四上/獸醫臨床及影像診斷學/期末/1203泌尿道影像_錄音.m4a"
prompt=("以下是獸醫泌尿道影像學的課程，繁體中文。腎臟、輸尿管、膀胱、尿道、前列腺、子宮、卵巢、睪丸、X光、超音波、"
 "L2、nephrogram、pyelogram、excretory urogram、顯影劑、medullary rim sign、皮質、髓質、腎盂、水腎、結石、struvite、"
 "草酸鈣、acoustic shadow、cystography、urethrography、子宮蓄膿、Spalding's sign、前列腺肥大、隱睪、Sertoli cell tumor。")
r=mlx_whisper.transcribe(A,path_or_hf_repo="mlx-community/whisper-large-v3-turbo",language="zh",initial_prompt=prompt,condition_on_previous_text=False,verbose=False)
json.dump(r["segments"],open(sys.argv[1]+'.json','w'),ensure_ascii=False)
cc=opencc.OpenCC('s2t')
def fix(t):
    out=[]
    for ch in t:
        try: ch.encode('cp950'); out.append(ch)
        except Exception:
            c=cc.convert(ch); out.append(c if c!=ch or ch in '疱腭啓' else ch)
    return ''.join(out)
def hms(x): x=int(x); return f"{x//3600}:{x%3600//60:02d}:{x%60:02d}"
with open(sys.argv[1]+'.txt','w') as f:
    for s in r["segments"]:
        t=fix(s["text"].strip())
        if t: f.write(f"[{hms(s['start'])}] {t}\n")
print('done',len(r["segments"]))
