# GoodNotes 手寫疊圖與錄音轉寫（影診 2026-12-24 泌尿道）

1. 解壓：`unzip x.goodnotes -d <工作夾>/../uri_gn/x`（`attachments/` 裡有講義 PDF、m4a 錄音、圖片）。
2. `ink.py <工作夾>`：讀 `index.notes.pb` 的頁序與 `notes/<UUID>`，輸出 `<工作夾>/ink.json`（每頁未刪除的筆劃與文字框）。
   - 紀錄是「表頭＋內容」成對；表頭有欄位 3＝1 代表已刪除。
   - 筆劃＝欄位 7：子欄位 4＝RGBA（四個 float）、2＝bv41（Apple LZ4）壓縮的 `tpl` 點列：起點 (x,y)＋uint32 m＋2m 個點；判斷時所有座標都要 >1（避免抓到極小的 float）。
   - 文字框＝欄位 21：20.1＝位置（float x,y）、32.1.2＝bv41 壓縮的文字。
   - 座標換算：GoodNotes 頁寬 1440 單位 ÷ PDF 頁寬（720pt 的講義 ×2、842pt 的講義 ÷1.71）。
3. `ov.py <工作夾>`：在 repo 根目錄跑，底圖用 `DVM-note/.../pdf/`（已遮個資的版本），黃色螢光筆半透明、其他顏色實線，文字框畫成黃底紅字；輸出 `ov/pNNN.jpg`（原圖）與 `ov/nNNN.jpg`（疊上筆記），同一裁切範圍，複製成 `<prefix>_pNNN.jpg`／`<prefix>_nNNN.jpg` 後用 `[[C:頁|圖說]]`。
4. `tx.py <輸出前綴>`：mlx-whisper（large-v3-turbo，zh，initial_prompt 放課程術語），只把 cp950 編不出來的簡體字轉繁體。需要 scratch venv：`python3 -m venv wvenv && wvenv/bin/pip install mlx-whisper opencc-python-reimplemented lz4`。
檔案路徑寫死在腳本裡（錄音、PDF），換課時改上面幾行。
