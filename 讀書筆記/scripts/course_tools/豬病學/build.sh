#!/bin/bash
# 用法（repo 根目錄）：bash 讀書筆記/scripts/course_tools/豬病學/build.sh week09_細菌性疾病III
# 組裝頁面 → 整理狀態改期末 → verify_page → check.sh → 搜尋條目
set -e
N=$1; SRC=讀書筆記/scripts/course_tools/豬病學/$N.src; H=DVM-note/大四上/豬病學/$N.html
python3 讀書筆記/scripts/course_tools/assemble_page.py $SRC
sed -i '' 's/完整筆記（期中考導向）/完整筆記（期末考導向）/' $H
W=$(grep -m1 '^@@meta week=' $SRC | cut -d= -f2); sed -i '' "s/第[0-9]*週・課堂/第${W}週・課堂/" $H
python3 .claude/skills/vetpharm-note-builder/scripts/verify_page.py $H | tail -1
bash 讀書筆記/scripts/swine_page_builder/check.sh "$PWD/$H"
python3 讀書筆記/scripts/course_tools/src_to_search.py $SRC
node -c DVM-note/search-index.js && echo search-index OK
for h in $(grep -o 'href="#section-[a-z0-9]*"' $H | sort -u | sed 's/href="#//;s/"//'); do grep -q "id=\"$h\"" $H || echo "壞錨點 $h"; done
