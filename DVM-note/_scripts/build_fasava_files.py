#!/usr/bin/env python3
"""掃描 repo 外的 DVM/2026 Fasava/<日期>/<X廳>/第N節 .../，產生 上群AH/FASAVA2026/fasava-files.js。
網站用 研討會講義/FASAVA2026/場次（symlink → 2026 Fasava）連到這些檔案，只有本機打得開。
逐字稿閱讀版例外：放在 repo 的 研討會講義/FASAVA2026/逐字稿/（build_fasava_transcripts.py 產生，公開網站也看得到），
路徑記成 ../逐字稿/<檔名>，檔名開頭的 日期_廳_節 決定歸到哪一節。
用法：python3 DVM-note/_scripts/build_fasava_files.py"""
import json, os, re

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(os.path.dirname(REPO), '2026 Fasava')
LINK = os.path.join(REPO, '研討會講義', 'FASAVA2026', '場次')
READ_DIR = os.path.join(REPO, '研討會講義', 'FASAVA2026', '逐字稿')
SPEC_DIR = os.path.join(REPO, 'DVM-note', '_scripts', 'fasava_transcripts')
OUT = os.path.join(REPO, '上群AH', 'FASAVA2026', 'fasava-files.js')

KINDS = {'.pdf': 'pdf', '.m4a': 'audio', '.mp3': 'audio', '.wav': 'audio', '.txt': 'text'}

def main():
    if not os.path.islink(LINK):
        os.symlink(os.path.relpath(SRC, os.path.dirname(LINK)), LINK)
    files = {}
    for day in sorted(os.listdir(SRC)):
        m = re.match(r'^(\d{4})（', day)
        if not m or not os.path.isdir(os.path.join(SRC, day)):
            continue
        for room in sorted(os.listdir(os.path.join(SRC, day))):
            r = re.match(r'^([A-Z])廳$', room)
            rdir = os.path.join(SRC, day, room)
            if not r or not os.path.isdir(rdir):
                continue
            for root, _, names in os.walk(rdir):
                rel = os.path.relpath(root, rdir)
                s = re.match(r'^第(\d)節', rel)
                slot = int(s.group(1)) if s else 0   # 0＝直接放在廳的資料夾、沒分節
                for n in sorted(names):
                    kind = KINDS.get(os.path.splitext(n)[1].lower())
                    if not kind:
                        continue
                    path = os.path.relpath(os.path.join(root, n), SRC)
                    files.setdefault(f'{m.group(1)}|{r.group(1)}|{slot}', []).append([kind, os.path.splitext(n)[0], path])
    for n in sorted(os.listdir(READ_DIR)) if os.path.isdir(READ_DIR) else []:
        m = re.match(r'^(\d{4})_([A-Z])_(\d)[a-z]?_.*_逐字稿閱讀版\.html$', n)
        if not m:
            continue
        spec = os.path.join(SPEC_DIR, n.replace('_逐字稿閱讀版.html', '.json'))
        label = (os.path.splitext(json.load(open(spec, encoding='utf-8'))['audio'])[0] if os.path.exists(spec) else n[:-5]) + '_逐字稿閱讀版'
        files.setdefault('|'.join(m.groups()), []).append(['read', label, '../逐字稿/' + n])
    with open(OUT, 'w') as f:
        f.write('/* 自動產生，勿手改：python3 DVM-note/_scripts/build_fasava_files.py\n'
                '   key＝日期|廳|節（0＝放在廳資料夾、沒分節）；值＝[種類 pdf/audio/text/read（逐字稿閱讀版，build_fasava_transcripts.py 產生）, 顯示名稱, 相對於 2026 Fasava 的路徑（閱讀版是 ../逐字稿/…）] */\n')
        f.write('const FASAVA_FILES = ' + json.dumps(files, ensure_ascii=False, indent=1) + ';\n')
    count = {k: sum(x[0] == k for v in files.values() for x in v) for k in ('pdf', 'audio', 'text', 'read')}
    print(f'{len(files)} 節有檔案：PDF {count["pdf"]}、錄音 {count["audio"]}、逐字稿 {count["text"]}、閱讀版 {count["read"]} → {OUT}')

main()
