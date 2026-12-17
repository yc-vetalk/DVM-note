"""把一批詳解＋標籤寫進國考資料庫（依試卷分檔，已存在的 ID 不重寫）。
用法：python3 讀書筆記/scripts/exam_scraper/bank_add.py <考科> <批次檔>
批次檔格式：
  E 年-次#題號|總評|A|B|C|D          ← 詳解（同 國考專區/詳解/ 的一題一行格式）
  E 年-次#題號|=年-次#題號            ← 與另一題完全相同，共用詳解
  T 年-次#題號<TAB>章節<TAB>物種<TAB>系統<TAB>題型<TAB>通報<TAB>關鍵詞<TAB>標記
空行與 # 開頭的行略過。"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import paths
from bank import TSV_HEAD

subj, batch = sys.argv[1], sys.argv[2]
root = paths.root()
E, T = {}, {}
for ln in open(batch, encoding='utf-8'):
    ln = ln.rstrip('\n')
    if ln.startswith('E '): i = ln[2:].split('|')[0]; E.setdefault(i.split('#')[0], []).append((i, ln[2:]))
    elif ln.startswith('T '): i = ln[2:].split('\t')[0]; T.setdefault(i.split('#')[0], []).append((i, ln[2:]))
ne = nt = 0
for p, items in E.items():
    f = f'{root}詳解/{subj}/{p}.txt'; os.makedirs(os.path.dirname(f), exist_ok=True)
    have = {l.split('|')[0] for l in open(f, encoding='utf-8')} if os.path.exists(f) else set()
    new = [l for i, l in items if i not in have]
    if new:
        with open(f, 'a', encoding='utf-8') as fh: fh.write('\n'.join(new) + '\n')
    ne += len(new)
for p, items in T.items():
    f = f'{root}標籤/{subj}/{p}.tsv'; os.makedirs(os.path.dirname(f), exist_ok=True)
    exists = os.path.exists(f)
    have = {l.split('\t')[0] for l in open(f, encoding='utf-8')} if exists else set()
    new = [l for i, l in items if i not in have]
    if new:
        with open(f, 'a', encoding='utf-8') as fh:
            if not exists: fh.write('\t'.join(TSV_HEAD) + '\n')
            fh.write('\n'.join(new) + '\n')
    nt += len(new)
print(f'{subj}：新增詳解 {ne} 題、標籤 {nt} 題')
