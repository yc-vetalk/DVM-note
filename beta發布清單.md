# beta 站發布清單

使用者說「上傳 beta」時：**先讀這份文件，把下面的清單（含本次額外改動）列給使用者確認，使用者說 ok 才上傳。**

- 網站：https://yc-vetalk.github.io/yc_vetalk_beta/
- Repo：https://github.com/yc-vetalk/yc_vetalk_beta（公開）
- 本機 clone：`~/yc_vetalk_beta`（在 iCloud 之外）
- 腳本：`DVM-note/_scripts/publish_beta.py`

## 上傳的內容（白名單，2026-12-16 使用者核可）
- `DVM-note/大四上/` 全部科目
- `DVM-note/大三/` 全部科目
- `DVM-note/總複習/` 全部科目
- `DVM-note/國考/` 整個資料夾（2026-12-16 使用者追加）；含禽病學 `期末國考.html`
- `DVM-note/assets/`、`index.html`、`考前重點.html`、搜尋索引（自動篩成公開範圍）
- 不壓縮 PDF 與圖片（使用者決定）

## 不上傳
- 住院醫師筆記（`DVM-note/上群/`）
- 本機限定分類（不在白名單，腳本不會帶出）
- `Textbook/`、`_scripts/`、`logbook.html`、`上群AH/`、病歷與其他個人資料

指向未上傳頁面的連結會自動變成灰字；頂部導覽的其他分類顯示「尚未公開發布」。

## 流程（每次都要）
1. 讀本文件，列出這次要上傳的內容與「相對於上次的新增／變更」，請使用者確認。
2. 建乾淨 HEAD 副本：`git worktree add --detach <暫存路徑> HEAD`。**不要直接讀工作目錄**（有其他對話框未完成的改動）。若使用者要把尚未 commit 的特定檔案也放上去，逐檔複製進副本，並告知使用者。
3. `python3 DVM-note/_scripts/publish_beta.py --src <副本> --dest ~/yc_vetalk_beta`
4. 檢查：不含禁止字樣（本機限定分類名稱）、被排除的目錄不存在、單檔 < 100 MB。
5. 使用者確認後才 `git push`；結束後 `git worktree remove` 清掉副本。

## 容量
GitHub Pages 網站上限約 1 GB，repo 建議 1 GB 內。2026-12-16 首次發布約 1.06 GB（PDF 約 387 MB、圖片約 648 MB），貼近或超過上限；若 Pages 部署失敗，先考慮壓縮 PDF（Ghostscript `/screen`，約省 50–60%，X 光畫質會下降）。

## 上傳紀錄
- 2026-12-21：HEAD `c25c9da` ＋ 禽病學未 commit 檔（期末考古、期末專題、week34–37＋img／pdf、期末模擬考、index、期末讀書地圖、期末統整、week21、week30、國考易錯題統整與共用 index／nav-data／搜尋索引）；beta commit `c38c3aa`；網站內容約 1.25 GB，超過 Pages 約 1 GB 上限，待確認部署是否成功。
- 2026-12-16：追加國考（國考/ ＋ 期末國考.html），HEAD 不變。
- 2026-12-16：首次發布（HEAD `00ab16e` ＋ 禽病學 week17、期末統整兩份未 commit 檔）。
