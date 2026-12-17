"""依 body 內的 {{FIG K n|...}} 把投影片整頁截圖存成 上群AH/研討會/img/<img>/K_pNN.jpg（寬 1100、JPEG q78），並刪掉沒用到的舊圖。
只處理「一頁一張投影片」的 PDF；講義版（一頁多張）要另外裁切。
用法：.venv/bin/python crop.py meta.json body.html"""
import json, os, re, sys
from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parents[3]
m = json.load(open(sys.argv[1], encoding='utf-8'))
body = open(sys.argv[2], encoding='utf-8').read()
out = ROOT / '上群AH' / '研討會' / 'img' / m['img']
out.mkdir(parents=True, exist_ok=True)
refs = sorted(set(re.findall(r'\{\{FIG ([A-Z]\d) (\d+)\|', body)))
tot = 0
for k, n in refs:
    pg = pymupdf.open(ROOT / '研討會講義' / 'FASAVA2026' / m['src'][k]['file'])[int(n) - 1]
    z = 1100 / pg.rect.width
    fn = out / f'{k}_p{int(n):02d}.jpg'
    pg.get_pixmap(matrix=pymupdf.Matrix(z, z)).save(fn, jpg_quality=78)
    tot += fn.stat().st_size
keep = {f'{k}_p{int(n):02d}.jpg' for k, n in refs}
for f in os.listdir(out):
    if f not in keep:
        os.remove(out / f)
print(len(refs), 'figs', round(tot / 1e6, 2), 'MB')
