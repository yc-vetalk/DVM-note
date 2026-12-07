#!/bin/bash
# 用法（repo 根目錄）：bash 讀書筆記/scripts/course_tools/反芻/build.sh week09_非傳染性腸胃道疾病 9
# 組裝頁面 → 科目欄改第 N 講・期末、整理狀態 → verify_page → check.sh → 錨點檢查（搜尋條目另跑 src_to_search.py）
set -e
N=$1; K=$2; SRC=讀書筆記/scripts/course_tools/反芻/$N.src; H=DVM-note/大四上/反芻動物疾病學/$N.html
python3 讀書筆記/scripts/course_tools/assemble_page.py $SRC
sed -i '' "s/（大四上・第8講・課堂）/（大四上・第${K}講・期末範圍）/; s/<div class=\"meta-value\">完整筆記<\/div>/<div class=\"meta-value\">完整筆記（期末考導向）<\/div>/" $H
python3 .claude/skills/vetpharm-note-builder/scripts/verify_page.py $H | tail -1
bash 讀書筆記/scripts/swine_page_builder/check.sh "$PWD/$H"
for h in $(grep -o 'href="#section-[a-z0-9]*"' $H | sort -u | sed 's/href="#//;s/"//'); do grep -q "id=\"$h\"" $H || echo "壞錨點 $h"; done
python3 - "$H" <<'PY'
import re,sys,os
h=sys.argv[1]; d=os.path.dirname(h); s=open(h,encoding='utf-8').read()
for u in set(re.findall(r'href="([^"#:]+\.html)(?:#([^"]+))?"',s)):
    p=os.path.normpath(os.path.join(d,u[0]))
    if not os.path.exists(p): print('壞連結',u); continue
    if u[1] and f'id="{u[1]}"' not in open(p,encoding='utf-8').read(): print('壞錨點',u)
PY
