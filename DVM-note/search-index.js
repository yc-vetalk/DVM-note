/* ══════════════════════════════════════════════════════
   上群 網頁筆記 — 跨科目／跨週次搜尋索引
   每次新增或修改一週筆記時，請同步在這裡補上／更新對應條目。
   欄位說明：
     subject     科目名稱（需與資料夾名稱一致）
     semester    學期（例：大四上／大三）
     week        週次數字（無週次概念的筆記可省略或填 null）
     weekTitle   該篇筆記標題
     url         筆記檔案的相對路徑（相對於 網頁筆記/ 這一層）
     section     筆記內對應的分節 id（對應頁面 id="section-xxx"）
     sectionName 分節顯示名稱
     keywords    額外關鍵字（不會顯示，只用於比對）
     snippet     顯示用的摘要文字
   ══════════════════════════════════════════════════════ */

const SEARCH_INDEX = [
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "history", sectionName: "外科學簡史",
    keywords: "barber-surgeons 理髮師外科醫 古埃及 古印度 軍馬 生產性動物",
    snippet: "中世紀時人體解剖屬於禁忌，拔牙、腫瘤切除、截肢等手術由 barber 執行，是外科發展早期的歷史背景。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "evaluation", sectionName: "病患評估",
    keywords: "理學檢查 physical examination 電解質 皺胃 RDA RVA 酮症 ketosis BUN creatinine 腹腔液 colic PCV total protein 病歷紀錄",
    snippet: "電解質檢測用於右側皺胃疾病、尿液分析評估酮症、腹腔液分析用於剖腹探查前的腹絞痛病例。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "judgement", sectionName: "手術判斷",
    keywords: "手術三問 是否必要 轉診 refer 緊急病例 經濟效益 農場手術 on the farm 無塵手術室",
    snippet: "手術判斷三問：是否必要、不做會如何、能力設備是否足夠；超出能力應轉診，緊急病例則盡力而為。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "asepsis", sectionName: "無菌與抗菌原則",
    keywords: "SSI 手術部位感染 host defense 手術分類 clean clean-contaminated contaminated-dirty 抗生素 預防性給藥 hypoalbuminemia",
    snippet: "手術分類分為 Clean、Clean-contaminated、Contaminated-dirty 三級；抗生素絕不能用來彌補手術技術上的缺失。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "postop", sectionName: "術後照護",
    keywords: "術後給藥 術後餵食 術後追蹤 postoperative care",
    snippet: "術後照護三要項：術後給藥、術後餵食與管理、術後追蹤。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "ruminant", sectionName: "反芻動物麻醉風險",
    keywords: "瘤胃 脹氣 bloat 逆流 regurgitation 吸入性肺炎 aspiration pneumonia cuffed 氣管內管 口瘤胃管 禁食 禁水 小牛 深度鎮靜 橫膈 hypoventilation hypoxia hypercarbia 呼吸性酸中毒",
    snippet: "長時間躺臥導致瘤胃脹氣、逆流、吸入性肺炎；預防措施包含禁食、cuffed 氣管內管、口瘤胃管。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "sedation", sectionName: "鎮靜用藥",
    keywords: "α-2 agonist xylazine 希拉嗪 detomidine medetomidine dexmedetomidine romifidine 懷孕 子宮收縮 流產 yohimbine tolazoline 拮抗劑 butorphanol 瘤胃遲緩 ruminal atony ileus",
    snippet: "Xylazine 在早期妊娠母牛有類似催產素作用，會誘發子宮收縮，懷孕牛使用需特別謹慎；拮抗劑為 yohimbine 或 tolazoline。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "local", sectionName: "局部／區域麻醉",
    keywords: "lidocaine mepivacaine bupivacaine 利多卡因 直線浸潤麻醉 linear infiltration 劑量 3-5 mg/kg 硬膜外 epidural 神經周圍 perineural 腹外斜肌 腹內斜肌 腹橫肌",
    snippet: "Lidocaine 安全總劑量 3–5 mg/kg；Bupivacaine 心毒性高，僅限硬膜外或神經周圍給藥；牛腹壁浸潤麻醉需麻醉兩層肌肉。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "invertedl", sectionName: "倒 L 型阻斷",
    keywords: "inverted L block T13 L1 L2 剖腹產 caesarean section 瘤胃造口術 rumen fistulation 腰椎橫突",
    snippet: "倒 L 型阻斷阻斷 T13、L1、L2 神經支配區域，適用於剖腹產與瘤胃造口術。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試",
    snippet: "本週學習重點整理：手術分類、抗生素時機、反芻動物麻醉機轉鏈、xylazine 懷孕禁忌、局麻藥選擇邏輯等九項重點。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案",
    snippet: "涵蓋本週各章節重點的練習題（是非題／選擇題／簡答題），點擊即可顯示答案與解析。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "overview", sectionName: "縫線材質總論",
    keywords: "suture material 理想縫線特性 absorbable non-absorbable 可吸收 不可吸收 minimal tissue reaction",
    snippet: "理想縫線需組織反應最小、不利細菌生長、打結牢固；可吸收縫線水解分解，不可吸收縫線需維持張力強度 60 天以上。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "structure", sectionName: "縫線結構",
    keywords: "multifilament monofilament 多股 單股 編織 braided twisted harbor bacteria capillarity",
    snippet: "多股編織線容易藏匿細菌加重感染；單股合成線組織反應與毛細作用較低。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "materials", sectionName: "材質比較表",
    keywords: "surgical gut polyglycolic acid dexon polyglactin 910 vicryl vicryl rapide polydioxanone PDS maxon polyglyconate 材質比較",
    snippet: "常見縫線材質比較：手術腸線、Dexon、Vicryl、Vicryl Rapide、PDS II、PDS Plus、Maxon 的成分與優缺點。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "choice", sectionName: "縫線的選擇",
    keywords: "choice of suture material crystalloid bladder urinary calculus infected wound chromic gut braided bacterial harboring 結晶尿 尿路結石 感染傷口",
    snippet: "膀胱等結晶尿部位需留意縫線是否誘發尿路結石；感染傷口應避免編織／多股線，Chromic gut 具局部吞噬細胞活性。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "size", sectionName: "縫線尺寸",
    keywords: "size does matter 縫線號數 gauge 最小直徑 tensile strength 張力強度",
    snippet: "使用足以固定組織的最小直徑縫線；縫線張力強度不應超過組織本身的張力強度。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "needle", sectionName: "縫合針",
    keywords: "needle conventional cutting reverse cutting taper point taper cut special K 針尖 circle 弧度 point body swag",
    snippet: "Taper point 圓針創傷最小適合腸胃道；Reverse cutting 是目前皮膚縫合最常用的切割針。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "label", sectionName: "判讀縫線包裝",
    keywords: "suture packaging label 縫線包裝標示 suture size suture type suture needle",
    snippet: "縫線包裝標示須核對尺寸、種類、編織/單股、天然/合成、可吸收/不可吸收與縫合針型號。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "patterns", sectionName: "縫合模式",
    keywords: "simple interrupted simple continuous horizontal mattress vertical mattress lambert cushing purse string transfix ligature 單純間斷 單純連續 水平褥式 垂直褥式 荷包縫合 貫穿結紮",
    snippet: "單純間斷縫合最常用；水平褥式減張效果最佳但影響血液供應；垂直褥式血液循環較佳；Transfix ligature 防止滑脫。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "diagram", sectionName: "縫合圖解",
    keywords: "縫合圖解 管壁分層 漿膜 肌層 黏膜下層 黏膜 serosa muscularis submucosa mucosa 管腔 lumen 對合 內翻 inverting appositional lambert cushing connell 不穿黏膜 雙層縫合",
    snippet: "中空器官管壁由外而內為漿膜、肌層、黏膜下層、黏膜；Lambert 與 Cushing 內翻、線走黏膜下層不進管腔，Lambert 垂直切口、Cushing 平行切口連續；Connell 穿透黏膜（補充）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "縫合材料與結紮技術（實習）",
    url: "大四上/大動物外科手術及實習/week01_縫合材料與結紮技術.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案",
    snippet: "涵蓋縫線材質、縫合針與縫合模式重點的練習題，點擊即可顯示答案與解析。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 脅腹剖腹術 瘤胃切開術 瘤胃瘻管 皺胃移位 LDA RDA 大網膜固定術",
    snippet: "六個臨床重點：左右脅腹適應症分類、瘤胃雙層縫合、污染器械隔離、LDA兩階段機轉、ping sound診斷、四種皺胃固定術取捨。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "flanklaparotomy", sectionName: "脅腹剖腹術總論",
    keywords: "Flank laparotomy 左脅腹 右脅腹 直線浸潤麻醉 腹外斜肌 腹內斜肌 腹橫肌 垂直切口",
    snippet: "左脅腹用於瘤胃相關手術、右脅腹用於大網膜固定與剖腹產；備皮麻醉標準流程、進刀層次與縫合方式。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "rumenotomy", sectionName: "瘤胃切開術",
    keywords: "Rumenotomy 瘤胃異物 Cushing縫合 雙層縫合 內翻縫合 污染器械",
    snippet: "移除瘤胃網胃異物；Cushing pattern錨定瘤胃；雙層縫合關閉（單純連續＋內翻縫合）；污染器械分開存放。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "rumenfistulation", sectionName: "瘤胃瘻管造口術",
    keywords: "Rumen fistulation 營養試驗 慢性脹氣 瘤胃液移植 瘤胃瘻管拆線",
    snippet: "營養試驗、慢性脹氣治療、瘤胃液移植；3/6/9/12點鐘位置縫合固定；術後14天更換瘻管流程。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "abomasaldisplacement", sectionName: "皺胃移位：病因與診斷",
    keywords: "Displacement of abomasum DA LDA RDA 皺胃解剖 病因 atony ping sound 聽診叩診",
    snippet: "皺胃正常解剖位置；分娩＋皺胃張力不足兩階段病因機轉；高音調ping sound聽診叩診診斷。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "abomasopexy", sectionName: "皺胃固定術式比較",
    keywords: "Right-flank omentopexy 大網膜固定術 Toggle-pin 套鎖針固定術 Laparoscopic abomasopexy 腹腔鏡固定術 Ventral paramedian 腹旁中線固定術",
    snippet: "右脅腹大網膜固定術（首選）、套鎖針固定術（經濟快速但盲目）、腹腔鏡固定術（併發症最少）、腹旁中線固定術（皺胃潰瘍沾黏適用）四種術式比較。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 腹腔手術 瘤胃 皺胃移位 國考",
    snippet: "七點總複習：左右脅腹分類、進刀縫合順序、瘤胃雙層縫合、瘤胃切開vs瘻管差異、LDA機轉、ping sound、四種皺胃固定術取捨。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 腹腔手術 皺胃移位",
    snippet: "涵蓋脅腹剖腹適應症、瘤胃縫合、LDA機轉、皺胃固定術式選擇的練習題（共7題，含1題臨床情境整合題）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 手術器械 surgical instrument 器械圖鑑",
    snippet: "四大類共43件大動物手術器械圖鑑總覽：診斷、外科與解剖、保定去勢去角蹄部、產科與胚胎切割器械。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "diagnostic", sectionName: "診斷器械",
    keywords: "叩診槌 percussion hammer 標記筆 marker",
    snippet: "叩診槌、標記筆兩件基礎理學檢查與標記工具。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "surgicalid", sectionName: "外科與解剖器械、標記辨識設備",
    keywords: "開口器 mouth gag 止血帶 chain tourniquet 防踢鏈 anti cow kicker 豬鼻捕捉器 牙銼 tooth rasp 鼻捻 nose twitch 灌藥器 drencher 電擊趕牛棒 electric goad 去勢鉗 emasculator 無血去勢鉗 bloodless castrator Burdizzo",
    snippet: "開口器、止血帶、防踢鏈、牙銼、鼻捻鼻鉗、灌藥器、去勢鉗、無血去勢鉗等11件泛用型大動物操作器械。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "restraint", sectionName: "保定、去勢去角、蹄部與乳頭器械",
    keywords: "乳頭栓 teat plugs 蹄檢查鉗 hoof tester 削蹄器 hoof buffer 蹄剪 hoof shear 尖銳刮匙 sharp curette 蹄刀 hoof knife 爪刀 claw knife 蹄葉炎",
    snippet: "乳頭栓導管、蹄檢查鉗、削蹄器蹄剪、尖銳刮匙、蹄刀爪刀共6件蹄部與乳頭相關器械。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "obstetric", sectionName: "產科與胚胎切割器械、導管、人工授精",
    keywords: "牽引器 calf puller 產科鏈 calving chain 助產鉗 farrowing forceps 陰道擴張器 vaginal speculum 人工陰道 artificial vagina 胚胎切割 embryotomy 產科鉤 obstetric hook 鋸線 wire saw Flessa needle 外陰縫合 vulva sutures 子宮導管 uterine catheter 子宮頸鉗 cervix forceps 子宮灌洗幫浦 uterine pump 瘤胃固定鉗 rumen holding forceps 螺旋套管針 screw trocar 胃管 stomach tube",
    snippet: "24件產科與胚胎切割器械，依牽引輔助、陰道與採精、胚胎切割、縫合外陰、子宮器械導管、瘤胃相關六小類整理。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 手術器械",
    snippet: "五點總複習：去勢鉗vs無血去勢鉗、產科鉤vs鋸線、蹄部器械分工、瘤胃固定鉗定位、產科器械工作流程分類。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 5, weekTitle: "手術器械圖鑑",
    url: "大四上/大動物外科手術及實習/week05_手術器械.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 手術器械",
    snippet: "涵蓋去勢鉗辨識、產科鉤與鋸線功能區別、瘤胃穿刺、蹄部處置流程的練習題，含胚胎切割術臨床情境整合題。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "牛蹄病 蹄病 跛行 lameness bovine hoof 重點摘要",
    snippet: "牛蹄病總覽：後肢外側蹄負重多、蹄底潰瘍成因鏈、白線弱點、草莓蹄踵、口蹄疫水泡、蹄葉炎、荷蘭五步驟數字。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "anatomy", sectionName: "蹄部解剖",
    keywords: "蹄骨 P3 趾墊 digital cushion 真皮 corium 蹄葉 laminae 白線 冠狀帶 舟狀骨 舟狀囊 深屈肌腱 遠端趾間關節",
    snippet: "牛蹄矢狀切面各構造與臨床意義：趾墊是避震器、白線是弱點、深部感染沿腱鞘與蹄關節擴散。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "biomech", sectionName: "生物力學與蹄底潰瘍成因",
    keywords: "生物力學 外側蹄 內側蹄 負重 牛肘姿勢 cow hock 蹄底潰瘍成因 屈肌突",
    snippet: "為什麼後肢外側蹄最常出問題，以及蹄底過厚→趾墊無法緩衝→真皮壓傷→蹄底潰瘍的成因鏈。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "scoring", sectionName: "跛行評分與腿姿評分",
    keywords: "跛行評分 locomotion score 拱背 腿姿評分 leg score Sprecher",
    snippet: "跛行評分1–5分（看站立與行走時的背）、腿姿評分1–3分（後腿外轉角度0–17°、17–24°、>24°）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "inspection", sectionName: "站立觀察與蹄部檢查",
    keywords: "蹄壁裂 水平裂 困苦溝 hardship groove 斷蹄尖 冠狀帶 口蹄疫 FMD 黏膜病 BVD 螺旋蹄 corkscrew 拖鞋蹄 蹄鉗",
    snippet: "站立觀察：蹄壁裂、困苦溝、冠狀帶腫脹與水泡糜爛、螺旋蹄、慢性蹄葉炎拖鞋蹄；抬腳檢查與異物。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "lesionmap", sectionName: "病灶位置圖",
    keywords: "病灶位置 蹄底 趾間 互動圖 Figure 7.2",
    snippet: "可點選的後肢蹄底病灶位置圖：十種蹄病的好發位置、外觀、病因與處置。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "diseases", sectionName: "十種常見蹄病各論",
    keywords: "趾皮炎 digital dermatitis 草莓蹄踵 Treponema 蹄底潰瘍 sole ulcer 白線病 white line disease 蹄底膿瘍 腐蹄病 foul Fusobacterium necrophorum 蹄踵糜爛 趾間皮膚炎 Dichelobacter 蹄葉炎 laminitis 雙層蹄底 趾間增生 穿刺傷 蹄尖潰瘍",
    snippet: "十種蹄病的比較表與各論：位置、外觀、病因病原、治療，附講義照片。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "trimming", sectionName: "荷蘭五步驟修蹄法",
    keywords: "修蹄 hoof trimming 荷蘭五步驟 Dutch 5 step 7.5 cm 45度 淺碗 functional trimming corrective trimming",
    snippet: "功能性修蹄三步（蹄尖7.5 cm、蹄底0.5–0.7 cm、45–50°；外側配內側；潰瘍處修淺碗）與治療性修蹄兩步。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "treatment", sectionName: "麻醉、治療與預後",
    keywords: "靜脈區域麻醉 IVRA Bier block lidocaine 止血帶 橈靜脈 外側隱靜脈 蹄墊 block 截趾 關節固定 化膿性關節炎 蹄浴",
    snippet: "IVRA注射靜脈位置與步驟；修蹄、蹄墊、局部與全身抗生素、蹄浴、截趾與關節固定的治療原則。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "exam", sectionName: "國考方向（推測）",
    keywords: "國考 考古 推測 牛蹄病考點",
    snippet: "依講義重點推測的牛蹄病國考考法與答題重點。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 牛蹄病",
    snippet: "八條考前重點：後外前內、潰瘍成因鏈、白線、皮膚病外觀、蹄葉炎、評分、五步驟、冠狀帶上方腫脹。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 6, weekTitle: "牛蹄病",
    url: "大四上/大動物外科手術及實習/week06_牛蹄病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 蹄底潰瘍 腐蹄病",
    snippet: "10題：外側蹄、潰瘍位置、蹄底厚度、跛行評分、水泡糜爛、白線病擴散、五步驟、蹄葉炎、兩題臨床情境。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要",
    snippet: "1重點摘要 六個臨床與國考重點 反芻動物躺臥麻醉的雙重呼吸風險，是全章臨床意義最重的部分：長時間仰躺→瘤胃脹氣／逆流→吸入性肺炎是一條路徑；瘤胃同時壓迫橫膈→換氣不足→低血氧＋高碳酸血症＋呼吸性酸中毒是另一條路徑，兩者機轉不同但常一起出題。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "preexam", sectionName: "術前檢查程序（共筆・考古）",
    keywords: "術前檢查程序與注意事項（共筆補充・考古題） 答題架構（申論題用） 一、術前檢查 二、術前準備 三、術前評估 四、無菌與抗生素 五、術前計畫：術部處理順序 六、術後管理 補充：大動物保定（共筆）",
    snippet: "季昭華老師每年期中都考「大動物外科術前檢查程序及應注意事項」。今年講義只有「病患評估、手術判斷、無菌、術後照護」四個標題，下面依 B06 共筆（2020 季昭華老師〈大動物外科手術注意事項〉）補齊完整流程，並和講義對照。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "paravertebral", sectionName: "脊椎旁神經阻斷",
    keywords: "脊椎旁神經阻斷 Paravertebral Block 近端脊椎旁神經阻斷 Proximal Paravertebral Block 近端阻斷操作步驟 遠端脊椎旁神經阻斷 Distal Paravertebral Block 遠端阻斷操作步驟",
    snippet: "與倒 L 型阻斷阻斷「固定範圍」不同，脊椎旁神經阻斷是直接在神經根出口處逐一阻斷 T13、L1、L2 這三條神經，依阻斷位置分近端與遠端兩種術式，各有優缺點（講義② p.15–22，今年新增）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 1, weekTitle: "術前考量與麻醉",
    url: "大四上/大動物外科手術及實習/week01_術前考量與麻醉.html",
    section: "epidural", sectionName: "硬膜外麻醉",
    keywords: "硬膜外麻醉 Epidural Anesthesia 兩種位置：腰薦與尾根 牛尾根硬膜外操作步驟",
    snippet: "硬膜外麻醉是將藥物注入硬膜外腔，阻斷該區域感覺（甚至運動）神經傳導，牛羊常用於尾巴、會陰與後段生殖泌尿系統相關的手術與處置（講義② p.23–29）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1大方向與重點摘要 乳頭手術的大方向 這堂課在講什麼 講義分兩部分（p.1–32）：① 乳頭裂傷（teat lacerations）——怎麼判斷要不要縫、怎麼麻醉、怎麼分層縫合、術後怎麼讓乳汁流出；② 乳流問題（milk flow issu"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "anatomy", sectionName: "乳頭的構造",
    keywords: "乳頭的構造 Teat Anatomy",
    snippet: "縫合時要知道自己在縫哪一層，也要知道乳頭管與括約肌為什麼不能傷到（p.3–7）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "laceration", sectionName: "乳頭受傷與分級",
    keywords: "乳頭受傷與分級 Teat Injury 原因 處理分級",
    snippet: "乳牛的乳頭受傷很常見，判斷關鍵只有一個：傷口有沒有深到黏膜層（p.8–10）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "anesthesia", sectionName: "保定與麻醉",
    keywords: "保定與麻醉 Sedation & Anesthesia",
    snippet: "乳頭手術在修蹄架上做，必要時鎮靜；麻醉有兩種方式（p.11–13）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "repair", sectionName: "裂傷修補步驟",
    keywords: "裂傷修補步驟 Procedures",
    snippet: "七個步驟，重點是分層與線的選擇（p.14–19）。縫法的細節見縫合材料與結紮技術。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "postop", sectionName: "術後照護與預後",
    keywords: "術後照護與預後 Post-operative Management 影響預後的因素",
    snippet: "術後的重點是讓乳汁流出、但不要擠乳，同時防止乳房炎（p.20–23）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "milkflow", sectionName: "無乳或乳流慢",
    keywords: "無乳或乳流慢 Milk Flow Issues 原因 診斷 乳頭狹窄（Teat Stenosis）的位置 治療：器械對應 術後照護",
    snippet: "產後擠不出乳或乳流很慢，要先找出阻塞在哪、是什麼（p.24–31）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 2, weekTitle: "乳頭手術",
    url: "大四上/大動物外科手術及實習/week02_乳頭手術.html",
    section: "exam", sectionName: "比較與考試方向",
    keywords: "比較與考試方向（推測）",
    snippet: "把兩部分放在一起比較；考試方向為推測，目前收集到的大外期中考古沒有出過這堂課。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "conotes", sectionName: "共筆補充：ping 鑑別與其他腹腔手術",
    keywords: "共筆補充：ping 的鑑別與其他腹腔手術 Ping（金屬音）的鑑別 開腹探查：左側還是右側 盲腸擴張與扭轉（Cecal Dilatation／Volvulus） 小腸切除與吻合（Small Intestinal Resection and Anastomosis）",
    snippet: "今年講義第 1 頁的大綱還列了盲腸、腸套疊、臍疝氣等主題，但投影片沒講到。下面是 B06 共筆（2020 許凱程老師）裡相關的內容，不是今年講義，讀的時候當背景知識；2021 期中的 ping 題來自這裡。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 3, weekTitle: "腹腔手術",
    url: "大四上/大動物外科手術及實習/week03_腹腔手術.html",
    section: "flankdiagram", sectionName: "左右側進腹圖解",
    keywords: "左右側進腹圖解 左脅腹 右脅腹 腰旁窩 瘤胃 脾臟 蜂巢胃 大網膜 肝 膽囊 瓣胃 皺胃 LDA RDA 剖腹產 探查 示意圖 left flank right flank paralumbar fossa",
    snippet: "左邊是瘤胃的地盤，右邊是皺胃、瓣胃、肝與腸；瘤胃手術走左，皺胃（含 LDA 的 omentopexy）、腸道、探查走右；附左右側腹腔示意圖與選邊表。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1大方向與重點摘要 豬麻醉與去勢的大方向 這堂課在講什麼 余品奐老師的講義分兩部分：① 豬的麻醉（p.1–22）——豬在實驗室、牧場、寵物豬都會需要麻醉，但「豬沒有你想的那麼耐操（Pigs are not as tough as you t"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "problems", sectionName: "豬麻醉的難處",
    keywords: "豬麻醉的難處 Problems, Peculiarities and Practicalities",
    snippet: "每一個難處都來自豬的身體構造，記的時候把「問題 → 原因 → 對策」連起來（p.3–7）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "premed", sectionName: "鎮靜與術前給藥",
    keywords: "鎮靜與術前給藥 Sedation and Premedication 適應症 講義表格：豬常用鎮靜藥",
    snippet: "什麼時候只鎮靜就好、各類鎮靜藥在豬的問題（p.8–9）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "injectable", sectionName: "注射麻醉藥",
    keywords: "注射麻醉藥 Injectable Anesthetics",
    snippet: "三種藥各有一個在豬特別要注意的缺點（p.10–12）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "inhalant", sectionName: "吸入麻醉與惡性高熱",
    keywords: "吸入麻醉與惡性高熱 Inhalational Anesthetics",
    snippet: "吸入麻醉要有設備（多在手術室，戶外通常做不到）；要記的是遺傳性的惡性高熱（p.13）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "monitor", sectionName: "麻醉監測",
    keywords: "麻醉監測 Monitor 心臟監測 麻醉深度 通氣 術後",
    snippet: "心律、麻醉深度、通氣、術後四個面向（p.14–17）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "pain", sectionName: "疼痛管理",
    keywords: "疼痛管理 Pain Management",
    snippet: "豬的止痛很少被重視（p.18）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "complications", sectionName: "麻醉流程與併發症",
    keywords: "實際流程與併發症 Complications 研究使用的流程 併發症比例：豬 vs. 犬貓 併發症的原因與處理（p.21）",
    snippet: "講義引用 Trim 與 Braun 對 27 頭越南大肚豬（Vietnamese potbellied pigs, 1999–2006）的研究（p.19–21）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "castration", sectionName: "大動物去勢",
    keywords: "大動物去勢 Castration Techniques 方法比較",
    snippet: "講義 p.23–29 只有圖，以下文字以共筆（2020 余品奐老師〈大動物絕育〉）為主。牛羊馬豬很少做卵巢子宮摘除（難度與費用太高），生育管理靠公畜去勢。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 7, weekTitle: "豬的麻醉與去勢",
    url: "大四上/大動物外科手術及實習/week07_豬麻醉與去勢.html",
    section: "exam", sectionName: "比較與考試方向",
    keywords: "比較與考試方向（推測）",
    snippet: "考試方向為推測。余品奐老師的考題每年換、重理解（反芻與大外考古的經驗）。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "馬匹 羅筱茜 馬匹照護 重點摘要 抬腳 晶片 體重 理學檢查 留置針",
    snippet: "整堂課的大方向：識別馬匹、體重估算、保定與安全、理學檢查、注射與留置針；上課只講到第 69 頁。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "nature", sectionName: "行為與感官",
    keywords: "馬 視力 表情 fight or flight 逃跑 獵物動物",
    snippet: "馬是永遠準備逃跑的獵物動物，視野寬廣有盲區，表情與耳朵可判讀情緒與疼痛。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "breed", sectionName: "品種、體型、毛色",
    keywords: "品種 弗里斯蘭 Friesian 哈福林格 Haflinger 純血馬 迷你馬 Pony Miniature horse 148 cm 鬐甲 withers 白馬 青馬 Gray Bay Chestnut Palomino 黑色素瘤",
    snippet: "肩高從鬐甲量到地面；≥148 cm 為 horse、<148 為 pony、<100 為 miniature；真白馬皮膚粉紅眼睛藍，青馬皮膚黑、出生黑或棕、3–4 歲褪色。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "identity", sectionName: "身分識別：護照、烙印、晶片",
    keywords: "馬匹護照 passport 烙印 晶片 microchip 項韌帶 nuchal ligament 左側 特徵紀錄 Blaze Star 唇刺青",
    snippet: "晶片 15 碼打在左側項韌帶；烙印在左肩或左後大腿；護照由獸醫畫特徵；台灣僅比賽馬須護照與晶片。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "life", sectionName: "生命週期與身體部位",
    keywords: "生命週期 壽命 25-30 老馬 15歲 withers 鬐甲 hock 飛節 fetlock 球節 carpus palmar plantar 蹄冠 蹄叉 蹄踵 白線 蹄葉",
    snippet: "馬壽命 25–30 年、5–6 歲成年；palmar／plantar 只用在腕與飛節以下；蹄部構造與白線。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "teeth", sectionName: "牙齒與年齡判讀",
    keywords: "齒式 恆齒 36-44 乳齒 24 狼齒 wolf tooth 犬齒 馬齒徒長 門牙 2.5 3.5 4.5 歲 7 years hook 磨牙 牙科 Triadan",
    snippet: "恆齒 36–44、乳齒 24、狼齒；門齒更換 2.5／3.5／4.5 歲；牙齒是被往外推；每半年到一年磨牙。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "weight", sectionName: "體況與體重",
    keywords: "BCS 體況 9分制 Kentucky Equine Research 體重公式 胸圍 體長 11877 肩高 450kg",
    snippet: "BCS 9 分制理想 4–5；體重＝胸圍²×體長÷11877；肩高 150 cm 至少 450 kg。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "feeding", sectionName: "馬 vs 牛羊與飼養",
    keywords: "馬 單胃 後腸發酵 盲腸 不能嘔吐 每日總量 1.5-2% 主食草 提摩西 苜蓿 甜菜根 少量多餐 馬科 驢 騾",
    snippet: "馬是單胃、後腸發酵、不能嘔吐；每日總量約體重 1.5–2%，主食草 70–90%，少量多餐。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "stall", sectionName: "馬房與墊料",
    keywords: "馬房 墊料 木屑 稻稈 紙屑 粗糠 躺臥時間 海綿墊",
    snippet: "墊料緩衝、吸尿、增加摩擦力；成馬一天只躺約 2 小時；馬會吃墊料造成阻塞。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "restraint", sectionName: "保定、龍頭與安全守則",
    keywords: "保定 保定架 stocks 龍頭 halter 扭鼻棒 twitch 腦內啡 扭耳 抬腳 馬房門 扣環 牽繩 蹲 安全守則 幼馬 拉皮",
    snippet: "後腳要保定抬同側前腳、前腳要保定抬對側前腳、面向後方；扭鼻棒往馬匹方向轉；手指不放進扣環、牽繩不纏手、馬房門不上鎖。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "history", sectionName: "病患資料收集與常規醫療",
    keywords: "病患資料 病程 特急性 急性 亞急性 慢性 騸馬 驅蟲 糞檢 FECRT 削蹄 6週 核心疫苗 破傷風 日本腦炎 運動傷害",
    snippet: "只去勢公馬；運動傷害 6–7 成；驅蟲 3–4 次／年；每 6 週削蹄；核心疫苗破傷風與日本腦炎每年補強。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "pain", sectionName: "精神與疼痛評估",
    keywords: "疼痛 Horse Grimace Scale HGS 臉部疼痛 眼周 咬肌 耳朵 頸部直立 警覺",
    snippet: "HGS 臉部疼痛指數：眼周、咬肌、耳朵；頸部不能直立、焦躁或異常冷靜。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "exam", sectionName: "理學檢查",
    keywords: "理學檢查 脈搏 顏面動脈 趾動脈 淋巴結 下頷淋巴結 心跳 28-44 呼吸 腹脅部 張口呼吸 腸音 四象限 CRT 拉皮 體溫 肛溫 37.2",
    snippet: "心跳 28–44、呼吸看側腹、張口呼吸＝快倒、腸音四象限、CRT<2 秒、只量肛溫 37.2–38.0。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "procedures", sectionName: "注射、給藥與留置針",
    keywords: "靜脈注射 頸靜脈 採血 20G 肌肉注射 斜方肌 前胸肌 半膜半腱肌 皮下注射 口服 眼藥 留置針 12G 沖洗 heparin 血管炎 血栓 血腫",
    snippet: "頸靜脈入針避開動脈；採血不小於 20G；肌肉注射上限 5／5–10／10–15 mL；成馬留置針 12G；每 4–6 小時沖洗；血管炎與血栓。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "notcovered", sectionName: "第 70–101 頁（上課沒講）",
    keywords: "包紮 安樂 外傷 縫合黃金時間 破傷風 肉芽腫 皮膚疾病 蚊蟲過敏 蕁麻疹 疝痛 colic 鼓脹 腸阻塞 齒科 Hook Ramp Step Diastema",
    snippet: "講義有、課堂沒講：包紮、安樂流程、外傷處理（黃金時間 2–4 小時）、皮膚疾病、疝痛與疝痛後照護、齒科問題。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點整理 馬 抬腳 體重 保定 理學檢查 留置針",
    snippet: "十點學習重點與容易混淆的對照。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹照護與護理技術.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 馬匹 選擇題 是非題 臨床情境",
    snippet: "22 題練習題，涵蓋抬腳、體重公式、晶片、牙齒、呼吸與張口呼吸、頸靜脈入針、留置針。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹照護與護理技術・上課錄音逐字稿",
    url: "大四上/大動物外科手術及實習/逐字稿/大外_馬匹照護1_1104第一段_逐字稿閱讀版.html",
    section: "ch-1", sectionName: "逐字稿閱讀版（11/4 第一段）",
    keywords: "馬匹 逐字稿 上課錄音 羅筱茜 錄音 轉寫 11/4 11/11",
    snippet: "羅筱茜獸醫師 11/4、11/11 兩堂課錄音的逐字稿（4 段、約 3 小時），繁體、依停頓分段並有主題跳轉；語音辨識未逐句校對。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "umbilical", sectionName: "臍疝氣與臍膿瘍",
    keywords: "臍疝氣 臍膿瘍 umbilical hernia abscess urachus 臍尿管 臍靜脈 臍動脈 皺胃 Vest-over-pants Zimmerman 網片 mesh 疝囊",
    snippet: "疝囊最常含皺胃；感染最常在臍尿管；<4 週齡只有緊急才開、禁食 24 小時、背臥；Vest-over-pants 與 Zimmerman；>10–15 cm 用網片。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "arthritis", sectionName: "敗血性關節炎（joint ill）",
    keywords: "敗血性關節炎 joint ill navel ill 臍炎 被動免疫 血清總蛋白 55 關節灌洗 septic arthritis",
    snippet: "臍帶感染三大因素：衛生差、沒消毒臍帶、被動免疫失敗；3–4 週齡；關節灌洗；臍靜脈感染到肝要手術切除。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "tendon", sectionName: "屈肌腱攣縮",
    keywords: "屈肌腱攣縮 contracted flexor tendons 肌腱切斷 tenotomy SDFT DDFT 懸韌帶 夾板 先天性",
    snippet: "乳牛先天異常、前肢雙側；輕度夾板跨兩個關節；重度先切淺屈肌腱再視情況切深屈肌腱與懸韌帶。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "atresia", sectionName: "無肛症",
    keywords: "無肛症 atresia ani rectal pull-through 直腸 陰道 瘻管",
    snippet: "直腸可與陰道、尿道或膀胱相通；1 cm 圓形切口、直腸拉出縫皮下與皮膚；術後吃 5–6 分飽。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "eye", sectionName: "眼球摘除與神經阻斷",
    keywords: "眼球摘除 enucleation 球後阻斷 retrobulbar Peterson 神經阻斷 顴弓 眶上突 冠狀突 exenteration",
    snippet: "4 點球後阻斷：18G 15 cm 彎針；眼球突出、角膜無感覺、瞳孔放大。Peterson 阻斷除視神經外的眼球神經。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "digit", sectionName: "截趾與蹄關節固定術",
    keywords: "截趾 digit amputation 蹄關節固定 arthrodesis pedal joint IVRA 產科鋸 舟狀骨 ankylosis",
    snippet: "截趾快速便宜但壽命縮短；蹄關節固定壽命較長、對重的牛與後肢外側前肢內側趾較好；經蹄底途徑切除 DFT 與舟狀骨。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 13, weekTitle: "牛雜項外科技術",
    url: "大四上/大動物外科手術及實習/week13_牛雜項外科技術.html",
    section: "transfusion", sectionName: "牛輸血",
    keywords: "輸血 blood transfusion 牛焦蟲 檸檬酸鈉 供血牛 交叉配血 休克 BLV BVDV",
    snippet: "血量 7–9% 體重；PCV 10–15% 輸血；3.8% 檸檬酸鈉；採 4–5 L 約 5–10 分鐘；前幾分鐘慢輸；供血牛年輕健康離分娩遠。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "牛解剖位置與手術地圖",
    url: "大四上/大動物外科手術及實習/牛解剖位置與手術地圖.html",
    section: "map", sectionName: "互動地圖：點部位看位置與手術",
    keywords: "牛 解剖位置 左側 右側 器官位置 瘤胃 網胃 脾臟 皺胃 瓣胃 肝臟 膽囊 十二指腸 大網膜 盲腸 腎臟 腰旁窩 LDA RDA 地圖 互動圖",
    snippet: "左側、右側、體表三張互動牛圖：點器官看解剖位置與期末講義哪些手術會碰到它，附講義圖。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "牛解剖位置與手術地圖",
    url: "大四上/大動物外科手術及實習/牛解剖位置與手術地圖.html",
    section: "side", sectionName: "左邊 vs 右邊 vs 腹底：一張表比較",
    keywords: "左脅腹 右脅腹 腹旁中線 仰躺 入路 探查性剖腹 大網膜固定 瘤胃切開 瘤胃開窗 套鎖針 ping",
    snippet: "左側被瘤胃佔滿；大多腸胃道手術走右側；LDA 仍從右側做大網膜固定；腹底仰躺做腹旁中線與套鎖針。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "牛解剖位置與手術地圖",
    url: "大四上/大動物外科手術及實習/牛解剖位置與手術地圖.html",
    section: "text", sectionName: "文字版：依部位列出位置與手術",
    keywords: "牛 器官位置 對照表 手術 解剖",
    snippet: "依部位列出位置描述與相關手術的文字版對照表。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "許凱程考古統整",
    url: "大四上/大動物外科手術及實習/許凱程考古.html",
    section: "overview", sectionName: "總覽：許凱程出過的題目",
    keywords: "許凱程 考古 期中 期末 大外 填空 填圖",
    snippet: "許凱程期中 7 題與期末 6 題的總覽與出現年份。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "許凱程考古統整",
    url: "大四上/大動物外科手術及實習/許凱程考古.html",
    section: "mid", sectionName: "期中題（7 題）",
    keywords: "蹄病 hoof digital dermatitis sole ulcer 遠觀 observation at a distance ruminal bloat ascites vagal indigestion pneumoperitoneum 脊椎旁 paravertebral T13 L1 L2 L4 ping LDA RDA rumen gas cap spiral colon cecum omentopexy abomasopexy 懷孕 positive signs fetal membrane slip amniotic vesicle placentomes 胎位 presentation position posture",
    snippet: "期中原題、原卷圖、中英答案與詳解：蹄病十病灶、遠觀五圖、脊椎旁、左右 ping、皺胃四術式、懷孕四徵象、胎位胎向胎勢。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "許凱程考古統整",
    url: "大四上/大動物外科手術及實習/許凱程考古.html",
    section: "fin", sectionName: "期末題（6 題＋2025 脊椎旁）",
    keywords: "臍疝氣 umbilical hernia abomasum omentum 臍感染 umbilical vein artery urachus joint ill meningitis 肌腱切斷 tenotomy SDFT DDFT suspensory ligament 輸血 PCV transfusion reactions Peterson oculomotor trochlear abducens zygomatic arch supraorbital coronoid",
    snippet: "期末原題、原卷圖、中英答案與詳解：臍疝氣內容物、臍感染三處、joint ill、肌腱切斷三條、輸血、Peterson 神經與邊界。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "許凱程考古統整",
    url: "大四上/大動物外科手術及實習/許凱程考古.html",
    section: "quick", sectionName: "考前速查：所有空格的英文答案",
    keywords: "許凱程 答案 速查 空格",
    snippet: "許凱程所有填空題的英文答案一覽。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/大動物外科手術及實習/期末考古.html",
    section: "overview", sectionName: "總覽：年份 × 老師",
    keywords: "期末考古 大外 季昭華 許凱程 余品奐 2025 2022 2020 2015",
    snippet: "大外期末三位老師各出一部分：季昭華馬、許凱程英文填空、余品奐泌尿結石與豬麻醉；題目幾乎年年相同。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/大動物外科手術及實習/期末考古.html",
    section: "ji", sectionName: "季昭華：馬的疝痛、結腸走向、齒科、圓鋸術",
    keywords: "馬 疝痛 colic 易疝痛原因 疝痛手術適應症 結腸走向 胸骨曲 骨盤曲 橫膈曲 齒科 圓鋸 前頭洞 大顎洞 小顎洞 甲介洞 喘鳴症",
    snippet: "結腸走向：盲腸→右腹→胸骨曲→左腹→骨盤曲→左背→橫膈曲→右背→小結腸→直腸；圓鋸四洞位置；齒科 7 點；2025 新題疝痛手術適應症。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/大動物外科手術及實習/期末考古.html",
    section: "xu", sectionName: "許凱程：英文填空",
    keywords: "臍疝氣 urachus omphalophlebitis joint ill meningitis tenotomy 輸血 Peterson zygomatic arch supraorbital coronoid paravertebral T13 L1 L2",
    snippet: "英文填空照講義原句：臍疝氣內容物、三處感染、joint ill 三因素、肌腱切斷、輸血、Peterson、脊椎旁麻醉。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/大動物外科手術及實習/期末考古.html",
    section: "yu", sectionName: "余品奐：泌尿道結石手術與豬麻醉",
    keywords: "泌尿道結石 urolithiasis urethral process sigmoid flexure tube cystostomy marsupialization 尿道造口 Foley BUN creatinine 豬麻醉 zoletil xylazine",
    snippet: "公羊導尿困難三構造；tube cystostomy vs marsupialization；BUN 不可靠看 Creatinine；2025 五題選擇題推定答案。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/大動物外科手術及實習/期末考古.html",
    section: "freq", sectionName: "跨年高頻主題",
    keywords: "高頻 結腸走向 圓鋸 齒科 臍疝氣 tube cystostomy 豬麻醉併發症",
    snippet: "跨年重複最多的是結腸走向、圓鋸、齒科、臍疝氣與三處感染、tube cystostomy。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 12, weekTitle: "牛消化道外科",
    url: "大四上/大動物外科手術及實習/week12_牛消化道外科.html",
    section: "explore", sectionName: "探查性剖腹",
    keywords: "探查性剖腹 exploratory laparotomy 心率 100 腸蠕動 腹痛 8 小時 ping 可觸診 左側 右側 創傷性網胃腹膜炎",
    snippet: "適應症：心率>100、腸蠕動低下排糞少、腹痛>8 小時、右側 ping；左側走創傷性網胃腹膜炎，右側走皺胃扭轉盲腸腸套疊糞石。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 12, weekTitle: "牛消化道外科",
    url: "大四上/大動物外科手術及實習/week12_牛消化道外科.html",
    section: "cecum", sectionName: "盲腸擴張與扭轉",
    keywords: "盲腸 cecal dilatation dislocation volvulus typhlotomy typhlectomy 雙層縫合 復發率 20%",
    snippet: "盲腸拉出、尖端切開排空、擠出近端結腸與迴腸內容物、雙層縫合；壞死或復發做部分盲腸切除；復發率可達 20%。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 12, weekTitle: "牛消化道外科",
    url: "大四上/大動物外科手術及實習/week12_牛消化道外科.html",
    section: "anastomosis", sectionName: "小腸切除與吻合",
    keywords: "小腸切除 吻合 anastomosis Gambee GIA stapler 腸腫瘤 腸套疊",
    snippet: "適應症腫瘤、扭轉、腸套疊、缺血、外傷；Gambee 縫法或 GIA 吻合器。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹外傷照護與包紮技術.html",
    section: "phases", sectionName: "傷口修復四階段",
    keywords: "傷口修復 凝血期 清創期 增生期 成熟期 類固醇 迷你馬 馬 傷口癒合",
    snippet: "凝血期／急性炎症期 1–3 天（被類固醇抑制）→ 清創期約 6 小時 → 修復期 3–5 天起 2–4 週 → 成熟期 17–20 天起。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹外傷照護與包紮技術.html",
    section: "first", sectionName: "外傷處理原則",
    keywords: "外傷 縫合黃金時間 2-4 小時 冰敷 沖洗 破傷風 關節穿刺傷",
    snippet: "縫合黃金時間 2–4 小時；冰敷 10–15 分鐘；乾淨流動水沖洗；確認破傷風；關節附近穿刺傷要警覺。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹外傷照護與包紮技術.html",
    section: "healing", sectionName: "癒合方式與肉芽腫",
    keywords: "初級癒合 延遲初級癒合 次級縫合 次級癒合 肉芽腫 proud flesh",
    snippet: "初級 7–10 天拆線、延遲初級 1–3 天、次級縫合 5–7 天後、次級癒合 4–8 週到半年；肢端好發肉芽腫。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹外傷照護與包紮技術.html",
    section: "products", sectionName: "乾式與濕式癒合、傷口用品",
    keywords: "乾式癒合 濕式癒合 痂皮 金包銀 噴劑 Manuka 蜂蜜 優碘糖 Sugardine 敷料 水凝膠",
    snippet: "濕式癒合促進纖維母細胞與上皮細胞、較快少疤；噴劑、藥膏、敷料依傷口深度與階段選。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術",
    url: "大四上/大動物外科手術及實習/week09_馬匹外傷照護與包紮技術.html",
    section: "bandage", sectionName: "包紮",
    keywords: "包紮 三層 傷口接觸層 彈性繃帶 棉捲 屈肌肌腱 蹄冠 八字纏繞 腕關節",
    snippet: "三層：接觸層、中間層、外層；彈性繃帶不超過棉捲邊緣；palmar／plantar 不拉緊；蹄部不壓蹄冠；腕關節八字纏繞。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: 9, weekTitle: "馬匹外傷照護與包紮技術・上課錄音逐字稿",
    url: "大四上/大動物外科手術及實習/逐字稿/大外_馬匹外傷照護與包紮_逐字稿閱讀版.html",
    section: "ch-1", sectionName: "逐字稿閱讀版",
    keywords: "馬匹 外傷 包紮 逐字稿 錄音 羅筱茜 傷口 實習",
    snippet: "羅筱茜獸醫師實習課前講解錄音（約 48 分鐘）：依章節分段、中文提要、可點時間播放。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "骨骼與骨科疾病地圖",
    url: "大四上/獸醫臨床及影像診斷學/骨骼與骨科疾病地圖.html",
    section: "map",
    sectionName: "互動骨骼地圖（側位＋腹背位）",
    keywords: "骨骼地圖 骨頭 skeleton 側位 lateral VD 腹背位 股骨 femur 脛骨 tibia 腓骨 fibula 肱骨 humerus 橈骨 radius 尺骨 ulna 肩胛骨 scapula 骨盆 pelvis 膝蓋骨 patella 跗關節 hock 腕關節 carpus 互動",
    snippet: "狗全身骨骼側位與腹背位互動圖：點骨頭或關節看中英名稱、重要構造、骨科檢查與好發疾病。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "骨骼與骨科疾病地圖",
    url: "大四上/獸醫臨床及影像診斷學/骨骼與骨科疾病地圖.html",
    section: "table",
    sectionName: "疾病 × 位置 × 檢查總表",
    keywords: "OCD FMCP UAP LCP 髖關節發育不良 CHD 膝蓋骨脫臼 MPL 前十字韌帶 ACL CCL 阿基里斯腱 骨肉瘤 osteosarcoma 軟骨肉瘤 骨髓炎 DJD 免疫性關節炎 留存性軟骨核 二頭肌腱鞘炎",
    snippet: "31 種骨科疾病的類別、部位、檢查與講義頁碼對照。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "骨骼與骨科疾病地圖",
    url: "大四上/獸醫臨床及影像診斷學/骨骼與骨科疾病地圖.html",
    section: "exams",
    sectionName: "骨科檢查做在哪裡",
    keywords: "cranial drawer tibial compression Ortolani Barden 三角試驗 thumb pinch Campbell 二頭肌腱試驗 肩關節伸展 抽屜 外展",
    snippet: "18 種骨科檢查的部位、做法與講義頁碼。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "骨骼與骨科疾病地圖",
    url: "大四上/獸醫臨床及影像診斷學/骨骼與骨科疾病地圖.html",
    section: "bones",
    sectionName: "骨頭與重要構造中英對照",
    keywords: "大轉子 greater trochanter 脛骨粗隆 tibial tuberosity 腓骨頭 fibular head 坐骨結節 髂骨嵴 肘突 anconeal process 冠狀突 鷹嘴 olecranon 跟骨 calcaneus fabella 中英對照",
    snippet: "25 個骨頭與關節的重要構造中英對照。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "abstract",
    sectionName: "大方向與判讀順序",
    keywords: "期末專題 胸腔 X 光 判讀順序 總覽 KEY POINTS",
    snippet: "胸腔兩堂課與複習問答統整：先確認片子能判讀，再依胸廓、胸膜腔、縱膈、心臟、肺血管、肺實質的順序判讀。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "tech",
    sectionName: "第 0 步：片子能判讀嗎？",
    keywords: "技術 擺位 吸氣末 吐氣 肥胖 VD DV RLR LLR 正常變異",
    snippet: "肺實質拍 VD、心臟拍 DV、心臟病 RLR＋DV；吐氣與肥胖會讓肺像間質型。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "lung",
    sectionName: "肺紋理：判讀樹狀圖、總表與代表疾病",
    keywords: "肺紋理 lung pattern 樹狀圖 decision tree 總表 支氣管型 間質型 肺泡型 血管型 air bronchogram 肺塌陷 貓氣喘",
    snippet: "血管看得到嗎？看不到＝肺泡型；樹狀圖＋總表＋代表疾病修正版。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "pleural",
    sectionName: "胸膜腔、縱膈與心包：三個空間",
    keywords: "胸膜腔 縱膈 心包 三個空間 開窗 葉間裂",
    snippet: "胸膜腔是包著肺的兩層胸膜之間的潛在空間，正常什麼都沒有；狗左右相通、貓不通。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "effusion",
    sectionName: "胸水 vs 肺水腫",
    keywords: "胸水 肺水腫 pleural effusion pulmonary edema 葉間裂線 POCUS B-line",
    snippet: "肺水腫在肺裡、胸水在肺外：葉間裂線、肺離開胸壁、邊界全部消失、隨姿勢流動。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "ptx",
    sectionName: "氣胸：每個徵象為什麼會出現",
    keywords: "氣胸 pneumothorax 心臟離開胸骨 浮起來 沉下去 肋膈角 過度充氣 皮膚皺褶",
    snippet: "負壓消失、肺回縮；心臟看起來浮起來其實是沉下去；和胸水、右心擴大、肺泡型的對照。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "heartsize",
    sectionName: "心臟大小：VHS 怎麼量、偏大偏小怎麼想",
    keywords: "VHS 黃線 T4 前緣 刻度 椎間隙 貓 6.7–8.1 microcardia 小心臟 心臟變大",
    snippet: "VHS 量法與軟體黃線拉法、驗算；偏小想低血容與假象，偏大看腔室並做超音波。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "chambers",
    sectionName: "哪個腔室變大：時鐘位置與左右心擴大",
    keywords: "時鐘位置 右前左後 左心擴大 tall heart 右心擴大 倒D 愛心形 valentine 心包積液",
    snippet: "側位與 VD／DV 時鐘位置對照、左心／右心／貓左心房／心包積液的徵象表。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "tamponade",
    sectionName: "心包填塞：為什麼右心房先塌、原因是什麼",
    keywords: "心包填塞 cardiac tamponade 右心房塌陷 血管肉瘤 左心房破裂 心包穿刺 利尿劑",
    snippet: "右心房壓力最低、壁最薄最先被壓扁；累積速度比量重要；犬血管肉瘤、特發性、左心房破裂。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "sternum",
    sectionName: "心臟背側位移與漏斗胸",
    keywords: "心臟背側位移 胸骨異常 漏斗胸 pectus excavatum FSI VI",
    snippet: "心臟離開胸骨：脂肪、胸骨異常、氣胸；漏斗胸造成假性心臟變大。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "tear",
    sectionName: "眼科：淚液檢查 STT、TBUT、OSA 與乾眼分型",
    keywords: "STT Schirmer TBUT 淚膜破裂時間 OSA 眼表分析儀 TMH 淚河高度 NIBUT 瞼板腺 MGD 乾眼 蒸發型 水液不足 螢光素 黑點",
    snippet: "STT 看量、TBUT 看穩定度、OSA 找原因；STT 正常仍可能乾眼；TBUT 看黑點、潰瘍看綠色。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "fundus",
    sectionName: "眼科：眼底四部分與毯部反光增強 vs 減弱",
    keywords: "眼底 毯部 tapetal hyperreflectivity hyporeflectivity gPRA SARDS 視網膜退化 脈絡膜視網膜炎 視神經盤 血管變細 舊疤",
    snippet: "毯部亮度＝中間視網膜擋掉多少光：變薄（退化、舊疤）→ 亮；變厚變混濁（發炎、水腫、剝離）→ 暗。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "lookup",
    sectionName: "看到什麼想到什麼（速查表）",
    keywords: "速查表 徵象 看圖題",
    snippet: "22 個常見徵象對應的意義與講義頁碼。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期末專題：胸腔 X 光與眼科檢查統整",
    url: "大四上/獸醫臨床及影像診斷學/期末專題.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 期末專題",
    snippet: "14 題，每個選項都附原因。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "abstract", sectionName: "總覽與使用方式",
    keywords: "期末考古 考卷對照 出題特色 劉以立每年同一份",
    snippet: "期末四位老師 108-1 到 114-1 考題對照、各老師考法與讀書優先順序。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "liu", sectionName: "劉以立：骨科",
    keywords: "期末考古 劉以立 骨科 檢查順序 LCP MPL 阿基里斯腱 肩 OCD 十字韌帶 tibial compression cranial drawer 髖關節 三角試驗 thumb test 豹貓 關節疾病影像特徵",
    snippet: "骨科題幾乎每年重複：檢查順序排序、幼犬跛行鑑別、阿基里斯腱、肩 OCD、十字韌帶 X 光、髖關節、跗關節溶骨、drawer 操作。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "lin", sectionName: "林中天：眼科",
    keywords: "期末考古 林中天 眼科 螢光染色 瞳孔收縮 副交感 明朗毯 tapetal hyperreflectivity 混濁 gPRA",
    snippet: "眼科每年一題：螢光染色三用途、縮瞳肌與神經、明朗毯反光、混濁位置與診斷、gPRA 眼底。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "yu", sectionName: "余品奐：異寵",
    keywords: "期末考古 余品奐 鳥 hyperostosis 氣囊 葫蘆形 兔 縱膈團塊 牙齒參考線 爬蟲 造影 CT 黃金標準 胃擴張 L2",
    snippet: "異寵題：2025 單選 10 題與 2019–2022 問答看圖，鳥長骨過度骨化、兔縱膈與消化道、牙齒參考線、爬蟲 X 光與造影。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "lee", sectionName: "李雅珍：胸腔與泌尿",
    keywords: "期末考古 李雅珍 VHS VLAS lung pattern stripe sign lobar sign air bronchogram 腎臟大小 L2 medullary rim sign acoustic shadow 前列腺 FIP PKD 吸入性肺炎",
    snippet: "胸腔泌尿題：VHS 計算、lung pattern、腎臟倍數 L2、rim sign、聲影；含 110-1 老師答案版與 2025 病例題組。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/獸醫臨床及影像診斷學/期末考古.html",
    section: "trust", sectionName: "可信度與待確認",
    keywords: "期末考古 待確認 年份推測 學長姐作答錯誤",
    snippet: "年份推測與學長姐作答有疑問的題目。"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "overview", sectionName: "總覽：年份 × 老師",
    keywords: "期中考古 考古題 總覽：年份 × 老師 ",
    snippet: "大外期中由三位老師各出一部分：季昭華＝術前檢查程序（申論一題，年年考）；余品奐＝縫線、縫針、縫合法（問答與畫圖）；許凱程＝蹄病、理學檢查（遠觀、ping）、脊椎旁麻醉、皺胃變位手術、懷孕檢查、胎位（填空與填圖）。高頻＝跨年重複出現。 年份季昭華余品奐許凱程來源 2007蹄葉炎原因類型治療；腹腔探查原則；LDA 診斷與手"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "ji", sectionName: "季昭華：術前檢查程序及應注意事項 高頻",
    keywords: "期中考古 考古題 季昭華：術前檢查程序及應注意事項 高頻 ",
    snippet: "2021、2022、2023 都考同一題申論：「試簡述大動物外科術前檢查程序及應注意事項」。答題架構已整理在 術前考量與麻醉・第 4 節（共筆＋今年講義）。 2022 參考答案（學長姐手寫，摘要）檢查病例 → 身體檢查（體型 BCS、姿勢〔發情？〕、精神狀態、性情、體表凸起潰瘍掉毛、體溫）→ 禁食 → 接觸檢查（視、觸"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "yu", sectionName: "余品奐：縫線、縫針、縫合法（＋豬麻醉）",
    keywords: "期中考古 考古題 余品奐：縫線、縫針、縫合法（＋豬麻醉） ",
    snippet: "題目每年換措辭，但方向固定：好縫線的特質、圓弧針的優勢、水平褥式、transfix、膀胱與肢端傷口選線。答案對照 縫合材料與結紮技術。 題目出現答案要點 列舉三項好縫線應有的特質 高頻2016、2018、2022、年份不明組織反應小；不製造利於細菌生長的環境；不導電、無毛細作用、不致敏、不致癌；手術者好操作；打結牢固不"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "xu", sectionName: "許凱程：蹄病、理學檢查、麻醉、皺胃、懷孕與胎位",
    keywords: "期中考古 考古題 許凱程：蹄病、理學檢查、麻醉、皺胃、懷孕與胎位 1. 牛的蹄病（填圖）高頻 2. 遠觀（observation at a distance）：從後方看腹部輪廓 高頻 3. 遠端（與近端）脊椎旁麻醉 高頻 4. Ping（左右側腹部聽叩診）高頻 5. 皺胃變位的四種手術 6. 懷孕檢查：直腸觸診的四個 positive signs 高頻 7. 胎位、胎向、胎勢 高頻",
    snippet: "許凱程的題目考古率很高，2022 與 2023 幾乎一樣，2014 以來的題目也一直重複。題型是填空與填圖。 1. 牛的蹄病（填圖）高頻 2011、2014、2015、2016、2018、2019、2021、2022 都考；2023 是講義 p.9 的十個病灶挖五個填空。答案：見 牛蹄病・病灶位置圖——1 digita"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "freq", sectionName: "跨年高頻主題（考前優先）",
    keywords: "期中考古 考古題 跨年高頻主題（考前優先） ",
    snippet: "主題老師出現次數本站對應 牛蹄病十種病灶（填圖）許凱程8＋（2011–2023 幾乎每年）牛蹄病 遠端脊椎旁麻醉：神經與部位許凱程7術前麻醉 Ping 左右側鑑別許凱程6腹腔手術 懷孕檢查 palpation、胎位胎向胎勢許凱程5本頁第 4 節（今年講義無） 遠觀腹部輪廓許凱程5本頁第 4 節（今年講義無） 好縫線特質"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "caveat", sectionName: "資料可信度與各版本不一致處",
    keywords: "期中考古 考古題 資料可信度與各版本不一致處 ",
    snippet: "四種皺胃變位手術：舊考古（2011–2016）是 right-flank omentopexy、right-flank abomasopexy、left-flank abomasopexy、ventral paramedian；今年講義是 right-flank omentopexy、toggle-pin、laparo"
  },
  {
    subject: "大動物外科手術及實習", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/大動物外科手術及實習/期中考古.html",
    section: "practice", sectionName: "考古題練習（照原題，先寫再核對）",
    keywords: "期中考古 考古題 考古題練習（照原題，先寫再核對） ",
    snippet: "依 2022 原卷題型。先自己寫，再點開核對。即時作答的選擇題版本在 期中考古自我測驗。 2022 原卷（許凱程）第 1–3 題。來源：2022大外期中.pdf 2022 原卷第 4–6 題。來源：2022大外期中.pdf 2022 原卷第 7 題（胎位、胎向、胎勢）。來源：2022大外期中.pdf 季昭華（2021–"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "overview", sectionName: "骨骼系統總論",
    keywords: "骨骼分類 長骨 短骨 扁平骨 不規則骨 籽骨 含氣骨 方位術語 cranial caudal dorsal ventral medial lateral proximal distal palmar plantar rostral 骨骼表面標記 process tubercle tuberosity trochanter crest fossa foramen notch fovea condyle epicondyle trochlea",
    snippet: "骨骼分類（長骨/短骨/扁平骨/不規則骨/籽骨）與全身通用的方位術語、骨骼表面標記術語對照表，是後面各部位骨骼小節共用的基礎語彙。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "skull", sectionName: "頭骨",
    keywords: "skull neurocranium viscerocranium 神經顱 顏面顱 枕骨 occipital 蝶骨 sphenoid 顳骨 temporal 額骨 frontal 頂骨 parietal 篩骨 ethmoid 切齒骨 上頜骨 maxilla 鼻骨 淚骨 顴骨 zygomatic 腭骨 翼骨 犁骨 下頜骨 mandible foramen magnum 枕骨大孔 顳頜關節 TMJ 舌骨器 hyoid 咀嚼肌 顳肌 咬肌 masseter 翼肌",
    snippet: "神經顱（枕骨/蝶骨/顳骨/額骨/頂骨/篩骨）與顏面顱（切齒骨/上頜骨/鼻骨/淚骨/顴骨/腭骨/翼骨/犁骨/下頜骨）重要構造整理，含舌骨器與咀嚼肌群。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "vertebral", sectionName: "脊柱與胸廓",
    keywords: "vertebral column 脊柱 頸椎 cervical 胸椎 thoracic 腰椎 lumbar 薦椎 sacral 尾椎 caudal 脊柱公式 C7T13L7S3Cd 寰椎 atlas 樞椎 axis dens 齒突 寰樞關節不穩定 atlantoaxial instability anticlinal vertebra T11 肋椎關節 costovertebral 肋骨 ribs 胸骨 sternum 椎間盤突出 IVDD 腰薦間隙 L7-S1 硬膜外麻醉 epidural 腦脊髓液採集 cisternal puncture",
    snippet: "犬脊柱公式 C7T13L7S3Cd20-23、椎骨共同構造、寰椎/樞椎特化構造與寰樞不穩定、T11 anticlinal vertebra、薦椎、肋骨胸骨、臨床穿刺定位地標、IVDD。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "forelimb", sectionName: "前肢骨骼",
    keywords: "thoracic limb forelimb 肩胛骨 scapula 鎖骨 clavicle 肱骨 humerus 大結節 小結節 結節間溝 橈骨 radius 尺骨 ulna 鷹嘴 olecranon 肘突 anconeal process 冠狀突 coronoid process 肘關節發育不良 elbow dysplasia FCP UAP 腕骨 carpal 掌骨 metacarpal 指骨 phalanges 懸爪 dewclaw 斷爪 declaw onychectomy",
    snippet: "肩胛骨（鎖骨退化）、肱骨、橈尺骨（肘關節發育不良 FCP/UAP）、腕掌指骨（7塊腕骨）構造整理，含斷爪手術倫理提醒。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "hindlimb", sectionName: "後肢骨骼",
    keywords: "pelvic limb 骨盆 pelvis 髂骨 ilium 坐骨 ischium 恥骨 pubis 髖臼 acetabulum 閉孔 obturator foramen 髖關節脫臼 hip luxation 髖關節發育不良 hip dysplasia Ortolani test FHO 股骨 femur 轉子 trochanter 膝關節 stifle 十字韌帶 cruciate ligament 前抽屜試驗 cranial drawer test 髕骨脫臼 patellar luxation 腓骨 fibula 跗骨 tarsal 蹠骨 metatarsal 跟腱斷裂 plantigrade",
    snippet: "骨盆三骨（髂骨/坐骨/恥骨）與髖臼、髖關節脫臼/發育不良、股骨、膝關節（十字韌帶/髕骨脫臼）、跗蹠趾骨，含跟腱斷裂的蹠行步態。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 骨骼系統",
    snippet: "10點考試/臨床導向整理：方位術語、脊柱公式、寰樞椎、肋椎關節、肩胛骨懸吊結構、肘髖關節疾病、膝關節臨床重點、腕跗骨組成、臨床定位地標、髕骨/豆骨籽骨辨識。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "骨骼系統",
    url: "總複習/解剖生理學/骨骼系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 骨骼系統",
    snippet: "涵蓋骨骼系統總論到後肢各章節重點的練習題（是非/選擇/簡答，共14題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "overview", sectionName: "中樞神經系統總論",
    keywords: "CNS PNS 中樞神經系統 周邊神經系統 cranial nerves spinal nerves ganglia 感覺傳入 運動傳出 somatic autonomic sympathetic parasympathetic 灰質 grey matter 白質 white matter oligodendroglia myelin tract lemniscus decussation funiculus fasciculus commissura 胚胎發育 telencephalon diencephalon mesencephalon metencephalon myelencephalon 腦室",
    snippet: "CNS（腦＋脊髓）與PNS（顱神經/脊神經/神經節）的區分、神經系統三大功能、灰質白質組成原則、腦部胚胎發育五分區與對應腦室。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "forebrain", sectionName: "前腦：大腦與間腦",
    keywords: "forebrain cerebrum telencephalon diencephalon 大腦 端腦 間腦 額葉 頂葉 顳葉 枕葉 frontal parietal temporal occipital lobe cruciate sulcus 十字溝 basal nuclei 基底核 caudate putamen globus pallidus striatum 紋狀體 substantia nigra corticospinal tract 內囊 internal capsule corona radiata limbic system 邊緣系統 cingulate gyrus hippocampus fornix amygdala thalamus 視丘 hypothalamus 下視丘 epithalamus habenular pineal gland mammillary body lamina terminalis OVLT tuber cinereum pituitary gland adenohypophysis neurohypophysis",
    snippet: "大腦皮質分葉與功能區、基底核（尾核/被殼/蒼白球）與巴金森氏症、邊緣系統、視丘與下視丘、上視丘（松果腺）、腦下垂體前後葉。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "midbrain", sectionName: "中腦",
    keywords: "mesencephalon midbrain 中腦 tectum 頂蓋 corpora quadrigemina 四疊體 rostral colliculus caudal colliculus 前丘 後丘 superior inferior colliculus tegmentum 被蓋 red nucleus 紅核 substantia nigra 黑質 reticular formation 網狀結構 periaqueductal gray PAG pretectal region 頂蓋前區 crus cerebri 大腦腳 pupillary light reflex 瞳孔光反射 oculomotor trochlear nerve",
    snippet: "中腦三分區（頂蓋/被蓋/大腦腳）、前丘後丘視聽覺反射、紅核黑質網狀結構、瞳孔光反射路徑、CN III IV起源。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "hindbrain", sectionName: "後腦：橋腦、延腦、小腦",
    keywords: "pons 橋腦 medulla oblongata 延腦 myelencephalon cerebellum 小腦 metencephalon vermis 蚓部 flocculonodular lobe 絨球小結葉 primary fissure cerebellar peduncle 小腦腳 superior middle inferior pyramids 錐體 decussation of pyramids 錐體交叉 trapezoid body 斜方體 olivary nucleus 橄欖核 vital centers 生命中樞 ataxia dysmetria intention tremor 共濟失調 辨距不良 意向性震顫",
    snippet: "橋腦連結大腦小腦、小腦分層分葉與三對小腦腳、延腦錐體交叉與生命中樞、小腦病灶不造成無力的臨床觀念。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "spinal", sectionName: "脊髓",
    keywords: "spinal cord 脊髓 cervical thoracic lumbar sacral caudal intumescence 頸膨大 腰膨大 cauda equina 馬尾 conus medullaris 脊髓圓錐 dorsal horn ventral horn lateral horn 背角 腹角 外側角 dorsal funiculus lateral funiculus ventral funiculus dorsal column medial lemniscus fasciculus gracilis fasciculus cuneatus spinothalamic tract spinocerebellar tract corticospinal tract rubrospinal reticulospinal vestibulospinal UMN LMN upper motor neuron lower motor neuron hyperreflexia hyporeflexia epidural anesthesia myelography",
    snippet: "各物種脊髓節段數比較、灰質白質構造、上行徑（本體感覺/痛溫覺/非意識性本體感覺）與下行徑（錐體/錐體外系統）、UMN/LMN鑑別、臨床穿刺定位。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "meninges", sectionName: "腦膜與腦脊髓液",
    keywords: "meninges 腦脊髓膜 dura mater 硬膜 arachnoid mater 蛛網膜 pia mater 軟膜 epidural space 硬膜上腔 subdural space 硬膜下腔 subarachnoid space 蛛網膜下腔 CSF 腦脊髓液 choroid plexus 脈絡叢 lateral ventricle third ventricle fourth ventricle mesencephalic aqueduct central canal arachnoid villi 蛛網膜絨毛 cisternal puncture lumbar puncture hydrocephalus 水腦症 meningitis 腦膜炎",
    snippet: "腦脊髓膜三層構造、腦室系統、CSF由脈絡叢產生到蛛網膜絨毛回收的完整循環路徑、CSF採集與水腦症/腦膜炎臨床應用。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "cranial", sectionName: "12對顱神經",
    keywords: "cranial nerves 顱神經 olfactory optic oculomotor trochlear trigeminal abducens facial vestibulocochlear glossopharyngeal vagus accessory hypoglossal 嗅神經 視神經 動眼神經 滑車神經 三叉神經 外展神經 顏面神經 前庭耳蝸神經 舌咽神經 迷走神經 副神經 舌下神經 head tilt nystagmus 頭傾 眼球震顫 neurolocalization 神經定位",
    snippet: "12對顱神經功能簡表、腦幹起源分布（中腦/橋腦/延腦）、神經定位診斷概念、顏面神經與前庭耳蝸神經常見臨床異常。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 神經系統 CNS",
    snippet: "11點考試/臨床導向整理：CNS/PNS分類、灰質白質、腦部發育五分區、基底核與黑質、邊緣系統、下視丘垂體、中腦四疊體、小腦協調功能、延腦生命中樞與UMN/LMN、CSF循環與腦膜、顱神經定位。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "神經系統",
    url: "總複習/解剖生理學/神經系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 神經系統 CNS",
    snippet: "涵蓋CNS總論到顱神經各章節重點的練習題（是非/選擇/簡答，共14題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "overview", sectionName: "關節總論",
    keywords: "arthrology 關節學 韌帶學 syndesmology 纖維關節 fibrous joint 縫合 suture syndesmosis gomphosis 嵌合 軟骨關節 cartilaginous joint synchondrosis symphysis 半動關節 amphiarthrosis 滑液關節 synovial joint diarthrosis 關節腔 關節軟骨 articular cartilage 關節囊 articular capsule 纖維層 滑液層 synovial fluid 韌帶 ligament 半月板 meniscus 關節盤 articular disc 關節唇 labrum glenoidale 滑液囊 bursa 腱鞘 tendon sheath",
    snippet: "關節三大分類（纖維/軟骨/滑液關節）與次分類（縫合、syndesmosis、synchondrosis、symphysis），滑液關節構造（關節囊、滑液、韌帶、半月板、關節唇）整理。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "movement", sectionName: "運動方式與分類",
    keywords: "gliding movement 滑動 angular movement 角度運動 flexion extension adduction abduction 屈曲 伸展 內收 外展 rotary movement circumduction rotation 迴旋 旋轉 pronation supination 旋前 旋後 plane joint 平面關節 hinge joint ginglymus 鉸鏈關節 pivot joint trochoid 車軸關節 condyloid ellipsoid joint 髁狀關節 saddle joint 鞍狀關節 ball-and-socket joint 球窩關節 cotylic joint 杵臼關節 單軸 雙軸 多軸 uniaxial biaxial multiaxial",
    snippet: "滑液關節運動方式（滑動/角度/迴旋運動）與依軸心數目分類的七種關節類型（平面/鉸鏈/車軸/髁狀/鞍狀/球窩/杵臼關節）對照表。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "forelimb", sectionName: "前肢關節",
    keywords: "shoulder joint glenohumeral joint 肩關節 glenoid cavity 關節盂 glenohumeral ligament 盂肱韌帶 intertubercular groove 結節間溝 biceps brachii tendon transverse humeral retinaculum elbow joint 肘關節 hinge joint humeral condyle trochlear notch coronoid process anconeal process collateral ligament annular ligament interosseous ligament carpal joint 腕關節 radiocarpal joint intercarpal joint carpometacarpal joint",
    snippet: "肩關節（球窩關節，盂肱韌帶與結節間溝二頭肌腱穩定）、肘關節（鉸鏈關節）、腕關節（橈腕/腕骨間/腕掌三層關節）構造與韌帶整理。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "hindlimb", sectionName: "後肢關節",
    keywords: "hip joint coxal joint 髖關節 cotylic joint 杵臼關節 acetabulum 髖臼 ligament of femoral head 股骨頭韌帶 圓韌帶 ligamentum teres transverse acetabular ligament 髖臼橫韌帶 stifle joint 膝關節 femorotibial joint 股脛關節 femoropatellar joint 股髕關節 meniscus 半月板 cranial cruciate ligament caudal cruciate ligament 前十字韌帶 後十字韌帶 patellar ligament tibiofibular joint 脛腓關節 tarsal joint 跗關節 tibiotarsal joint intertarsal joint tarsometatarsal joint calcanean tendon",
    snippet: "髖關節（杵臼關節，股骨頭韌帶與髖臼橫韌帶）、膝關節（股脛關節十字韌帶半月板＋股髕關節）、跗關節（脛跗/跗骨間/跗蹠三層關節）整理。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "axial", sectionName: "中軸骨關節",
    keywords: "skull suture 顱骨縫合線 sutura serrata squamosa plana foliata temporomandibular joint TMJ 顳頜關節 articular disc 關節盤 intervertebral joint 椎體間關節 articular process joint zygapophyseal joint 關節突關節 atlanto-occipital joint 寰枕關節 atlantoaxial joint 寰樞關節 nuchal ligament 項韌帶 supraspinous ligament 棘上韌帶 interspinous ligament 棘間韌帶 yellow ligament ligamentum flavum 黃韌帶 longitudinal ligament 縱韌帶 costovertebral joint 肋椎關節 radiate ligament costotransverse ligament sternocostal joint costochondral junction symphysis pelvis 骨盆聯合 sacroiliac joint 薦髂關節 sacrotuberous ligament",
    snippet: "顱骨縫合線、顳頜關節（含關節盤）、脊柱關節（椎體間關節、關節突關節、寰枕/寰樞關節）與周邊韌帶、肋椎關節、骨盆聯合與薦髂關節整理。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 關節系統",
    snippet: "10點考試/臨床導向整理：三大關節分類、滑液關節構造口訣、運動軸心數目分類、肩髖膝肘關節類型、腕跗三層關節、脊柱雙重關節系統、同骨不同關節類型的例子。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "關節系統",
    url: "總複習/解剖生理學/關節系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 關節系統",
    snippet: "涵蓋關節總論到中軸骨關節各章節重點的練習題（是非/選擇/簡答，共15題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 肌肉系統 命名原則 肩胛懸吊 軸上肌 呼吸肌 腹壁 白線 橈神經 坐骨神經 股神經 跟總腱 髕骨",
    snippet: "九個臨床與國考重點：命名邏輯、肩胛懸吊肌、軸上三系統、呼吸肌方向、前後肢神經支配地圖、橈神經麻痺、跟總腱、股四頭肌與髕骨。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "overview", sectionName: "肌肉學總論",
    keywords: "肌肉分類 骨骼肌 平滑肌 心肌 skeletal smooth cardiac 構造層次 epimysium perimysium endomysium sarcolemma myofibril sarcomere myosin actin 起點 origin 止點 insertion 肌腱 tendon 腱膜 aponeurosis 韌帶 ligament 肌膜 fascia 肌束排列 fusiform pennate unipennate bipennate multipennate circular sphincter 肌肉命名原則",
    snippet: "肌肉三種類型、骨骼肌結締組織構造層次（epimysium/perimysium/endomysium）、起止點與肌腱腱膜、肌束排列型態、肌肉命名七大原則整理。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "girdle", sectionName: "肩胛懸吊與胸肌群",
    keywords: "外在肌 extrinsic 斜方肌 trapezius 菱形肌 rhomboideus 闊背肌 latissimus dorsi 腹鋸肌 serratus ventralis 肩胛橫突肌 omotransversarius 臂頭肌 brachiocephalicus 淺胸肌 深胸肌 pectoral 鎖骨間隔 clavicular intersection",
    snippet: "肩胛骨懸吊肌群（斜方肌/菱形肌/闊背肌/腹鋸肌/肩胛橫突肌）與臂頭肌、淺深胸肌整理，前肢外在肌完整表。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "epaxial", sectionName: "軸上肌群",
    keywords: "軸上肌 epaxial 髂肋肌 iliocostalis 最長肌 longissimus 橫脊肌 transversospinalis 半棘肌 多裂肌 棘肌",
    snippet: "軸上肌三系統由外至內排列：髂肋肌系統、最長肌系統、橫脊肌系統，脊柱伸展與側向運動。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "ventralneck", sectionName: "頸部腹側肌群",
    keywords: "頸部腹側肌 胸頭肌 sternocephalicus 胸舌骨肌 胸甲狀肌 頭長肌 頸長肌 斜角肌 scalenus 頸動脈鞘 carotid sheath",
    snippet: "頸部腹側肌群（胸頭肌/胸舌骨肌/胸甲狀肌/頭長肌/頸長肌/斜角肌）與頸動脈鞘解剖概念。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "thoracicwall", sectionName: "胸壁與呼吸肌群",
    keywords: "胸壁肌 呼吸肌 respiratory muscle 外肋間肌 內肋間肌 intercostal 肋舉肌 胸直肌 胸橫肌 背鋸肌 serratus dorsalis 橫膈 diaphragm",
    snippet: "吸氣肌與呼氣肌分工：外肋間肌拉肋骨向前吸氣、內肋間肌拉肋骨向後呼氣，含斜角肌、背鋸肌、胸橫肌。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "abdominalwall", sectionName: "腹壁肌群與白線",
    keywords: "腹壁 abdominal wall 腹外斜肌 腹內斜肌 腹橫肌 腹直肌 白線 linea alba 腹股溝管 inguinal canal 腹股溝疝氣 剖腹手術 laparotomy",
    snippet: "腹壁四層肌（腹外斜肌/腹內斜肌/腹橫肌/腹直肌）、白線與腹股溝管，剖腹手術入路與腹股溝疝氣解剖基礎。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "tail", sectionName: "尾部肌群",
    keywords: "尾部肌群 tail muscle sacrocaudalis 舉尾肌 馬尾症候群",
    snippet: "尾部軸上與軸下肌群，與情緒表現、排便姿勢及會陰手術相關。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "headneck", sectionName: "頭頸部肌肉簡介",
    keywords: "頭部肌肉 皮肌 cutaneous muscle 頸闊肌 platysma 面部淺層肌肉 口輪匝肌 orbicularis oris 頰肌 buccinator 眼輪匝肌 orbicularis oculi 咀嚼肌",
    snippet: "頭部肌肉六大分區與神經支配、皮肌與面部淺層肌肉整理；咀嚼肌詳見骨骼系統頁面，避免重複。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "shoulderarm", sectionName: "肩胛與上臂肌群",
    keywords: "內在肌 intrinsic 三角肌 deltoideus 棘下肌 infraspinatus 小圓肌 teres minor 棘上肌 supraspinatus 肩胛下肌 subscapularis 大圓肌 teres major 喙肱肌 coracobrachialis 肱肌 brachialis 肱二頭肌 biceps brachii 前臂筋膜張肌 肱三頭肌 triceps brachii 肘肌 anconeus 肩胛上神經 腋神經 肌皮神經 橈神經 橈神經麻痺",
    snippet: "肩胛外側/內側肌群與上臂前側(屈肘)/後側(伸肘)肌群，神經支配地圖與橈神經麻痺臨床表現。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "forearm", sectionName: "前臂肌群",
    keywords: "前臂 antebrachium 橈側腕伸肌 指總伸肌 指外側伸肌 尺外側肌 後旋肌 supinator 旋前圓肌 pronator 橈側腕屈肌 淺指屈肌 深指屈肌 尺側腕屈肌 flexor manica 屈肌領 支持帶 retinaculum 正中神經 尺神經",
    snippet: "前臂背外側伸肌群(橈神經)與掌內側屈肌群(正中/尺神經)，指伸屈肌止點層次與屈肌領。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "pelvis", sectionName: "骨盆與臀部肌群",
    keywords: "闊筋膜張肌 tensor fasciae latae 臀淺肌 臀中肌 臀深肌 gluteal 內閉孔肌 孖肌 gemelli 股方肌 quadratus femoris 外閉孔肌 obturator 坐骨神經 sciatic nerve 臀前神經 臀後神經",
    snippet: "外側臀部肌群(臀前/臀後神經)與尾側深層外旋肌群(坐骨神經/閉孔神經)，肌肉注射避開部位。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "thigh", sectionName: "大腿肌群",
    keywords: "股二頭肌 biceps femoris 半腱肌 semitendinosus 半膜肌 semimembranosus 膕旁肌 hamstring 縫匠肌 sartorius 股薄肌 gracilis 恥骨肌 pectineus 內收肌 adductor 股四頭肌 quadriceps femoris 股直肌 rectus femoris 股外側肌 股中間肌 股內側肌 vastus 腰大肌 iliopsoas 股神經 femoral nerve 髕骨 patella 髕骨脫位 patellar luxation",
    snippet: "大腿後側膕旁肌群(坐骨神經)、內側內收肌群(閉孔神經)、前側股四頭肌與腰大肌(股神經)，股神經受損無法負重。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "leg", sectionName: "小腿肌群",
    keywords: "脛前肌 cranial tibial 腓骨長肌 腓骨短肌 fibularis 趾長伸肌 趾短伸肌 指外側伸肌 拇長伸肌 腓神經 fibular nerve peroneal nerve 腓腸肌 gastrocnemius 淺指屈肌 深指屈肌 膕肌 popliteus 脛神經 tibial nerve 跟總腱 common calcanean tendon 跗關節下垂 dropped hock knuckling",
    snippet: "小腿前外側伸肌群(腓神經)與後側屈肌群(脛神經)，跟總腱組成與斷裂後跗關節下垂步態。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 肌肉系統 前肢後肢神經支配",
    snippet: "十六點肌肉系統總複習：構造層次、命名規則、肩胛骨懸吊、軸上肌排列、呼吸肌分工、腹壁層次、前後肢神經支配地圖、橈神經麻痺、跟總腱、髕骨等考試重點。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "肌肉系統",
    url: "總複習/解剖生理學/肌肉系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 肌肉系統 前肢 後肢 神經支配",
    snippet: "涵蓋肌肉構造、命名、軀幹懸吊肌、軸上肌、呼吸肌、腹壁層次、前肢與後肢肌群神經支配等重點的練習題（共16題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "overview", sectionName: "特殊感覺總論",
    keywords: "一般感覺 general senses 特殊感覺 special senses 視覺 聽覺 平衡 嗅覺 味覺",
    snippet: "區分一般感覺與特殊感覺，總覽視覺、聽覺與平衡、嗅覺味覺、相關腦神經各章節架構。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "general", sectionName: "一般感覺受器",
    keywords: "痛覺 溫度覺 機械覺 觸覺受器 化學覺 chemoreceptor 路氏小體 Ruffini corpuscle 頸動脈體 主動脈體",
    snippet: "痛覺/溫度覺/機械覺（未包覆與包覆型觸覺受器）/化學覺受器分類，作為特殊感覺的背景知識。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "vision", sectionName: "視覺系統（眼）",
    keywords: "eye orbit 眼眶 視神經管 optic canal 眶裂 orbital fissure 眼鞘 periorbita 眼瞼 third eyelid 第三眼瞼 淚器 lacrimal apparatus 眼外肌 extrinsic muscles rectus oblique retractor bulbi 鞏膜 sclera 角膜 cornea 虹膜 iris 睫狀體 ciliary body 脈絡膜 choroid 視網膜 retina 瞳孔 pupil 瞳孔對光反射 PLR CN III CN IV CN VI",
    snippet: "眼眶三孔洞、眼鞘、眼瞼淚器、眼外肌與支配腦神經、眼球三層構造（纖維膜/血管膜/視網膜）、瞳孔自主神經調控、視覺路徑。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "hearing", sectionName: "聽覺與平衡系統（耳）",
    keywords: "ear 外耳 中耳 內耳 聽小骨 ossicles malleus incus stapes 耳蝸 cochlea 螺旋器官 organ of Corti 前庭系統 vestibular 聽斑 macula 壺腹嵴 crista ampullaris 半規管 semicircular canal 毛細胞 hair cell 前庭核 nystagmus 眼球震顫",
    snippet: "外中內耳三區域、聽小骨傳導、耳蝸與螺旋器官、聽覺路徑、前庭系統（聽斑與壺腹嵴）、毛細胞機轉。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "chemosense", sectionName: "嗅覺與味覺",
    keywords: "olfaction 嗅覺 嗅覺上皮 olfactory epithelium 犁鼻器 vomeronasal organ Jacobson's organ gustation 味覺 舌乳頭 papillae CN VII CN IX CN X",
    snippet: "嗅覺上皮三細胞、嗅覺傳導路徑（不經丘腦）、犁鼻器、舌乳頭六分類、味覺依舌部位對應 CN VII/IX/X。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "nerves", sectionName: "特殊感覺相關腦神經",
    keywords: "cranial nerves 腦神經 CN I CN II CN III CN IV CN V CN VI CN VII CN VIII CN IX CN X 三叉神經 trigeminal 顏面神經 facial nerve",
    snippet: "CN I–X 完整運動/感覺/副交感功能表，眼相關孔洞地標，耳相關 CN VII 與 CN VIII 走行關係。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 特殊感覺",
    snippet: "十點特殊感覺總複習，涵蓋視覺、聽覺平衡、嗅覺味覺、相關腦神經各章節臨床考點。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "特殊感覺",
    url: "總複習/解剖生理學/特殊感覺.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 特殊感覺",
    snippet: "涵蓋視覺、聽覺平衡、嗅覺味覺、腦神經等重點的練習題（共14題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "overview", sectionName: "禽類解剖總論",
    keywords: "avian anatomy 禽類解剖 哺乳類差異 羽毛 feather 含氣骨骼 pneumatic bone 單向呼吸 air sac 無膀胱 生殖器官季節性",
    snippet: "哺乳類與禽類七大解剖生理差異總表：羽毛、含氣骨骼、高效消化、無膀胱、生殖器官季節性縮小、單向呼吸、高心臟體重比。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "integument", sectionName: "外皮系統",
    keywords: "喙 beak rhamphotheca rhinotheca gnathotheca 蠟膜 cere 羽毛 feather 正羽 contour feather 羽軸 羽枝 羽小枝 腿足鱗片 尾脂腺 uropygial gland",
    snippet: "體表區域命名、喙的分部、蠟膜、羽毛構造與種類、腿足鱗片、皮膚特性與唯一皮膚腺體尾脂腺。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "muscular", sectionName: "肌肉系統：飛行肌",
    keywords: "pectoralis thoracicus supracoracoideus 飛行肌 下擊 上擊 礦化肌腱 斷翼術 肌肉注射",
    snippet: "兩大飛行肌 pectoralis thoracicus（下擊）與 supracoracoideus（上擊）、礦化肌腱、外科斷翼術、臨床肌肉注射部位。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "digestive", sectionName: "消化系統",
    keywords: "嗉囊 crop 鴿嗉囊乳 crop milk 腺胃 proventriculus 肌胃 gizzard koilin 十二指腸 胰臟 肝臟 盲腸 泄殖腔 cloaca",
    snippet: "嗉囊依食性分型、腺胃/肌胃分工與 koilin 保護層、十二指腸胰臟肝臟、盲腸退化型態、泄殖腔三段構造。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "respiratory", sectionName: "呼吸系統：氣囊系統",
    keywords: "air sac 氣囊 單向氣流 unidirectional airflow 含氣肱骨 無橫膈",
    snippet: "6–9個氣囊分前後兩群、單向氣流機制（空氣通過肺兩次）、無橫膈靠肋骨胸骨運動呼吸。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "urogenital", sectionName: "泌尿生殖系統",
    keywords: "無膀胱 泄殖腔 cloaca 卵巢 輸卵管 左側發育 精子儲存小管 SST",
    snippet: "無膀胱、公鳥交配器官多僅為泄殖腔黏膜皺褶、多數禽類僅左側卵巢輸卵管發育、輸卵管五段分泌時程、精子儲存小管。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "circulation", sectionName: "循環系統",
    keywords: "四腔心 翼靜脈 頸靜脈 蹠靜脈 心臟穿刺 靜脈採血",
    snippet: "四腔心與哺乳類相同、動靜脈系統分支、臨床心臟穿刺與靜脈採血部位（翼靜脈/頸靜脈/蹠靜脈）。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "immune", sectionName: "免疫系統",
    keywords: "胸腺 thymus 法氏囊 bursa of Fabricius B細胞 T細胞 脾臟 淋巴結",
    snippet: "胸腺（T細胞來源）與法氏囊（禽類特有、B細胞來源）、脾臟位置、雞火雞缺乏淋巴結。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "sensory", sectionName: "神經與感覺系統",
    keywords: "鞏膜骨小板 scleral ossicles 色彩辨識 坐骨神經 馬立克氏病 Marek's disease 耳缺耳廓",
    snippet: "整體與哺乳類無顯著差異、耳缺耳廓、眼睛含鞏膜骨小板具色彩辨識、坐骨神經與馬立克氏病關聯。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "endocrine", sectionName: "內分泌系統",
    keywords: "甲狀腺 副甲狀腺 頸動脈體 後鰓體 ultimobranchial body 降鈣素 calcitonin 腎上腺",
    snippet: "甲狀腺/副甲狀腺/頸動脈體/後鰓體（分泌降鈣素）/腎上腺的頸部與腎臟相對位置。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 禽類解剖",
    snippet: "十點整合各系統「輕量化/高效率化以利飛行」核心邏輯的複習重點。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "禽類解剖",
    url: "總複習/解剖生理學/禽類解剖.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 禽類解剖",
    snippet: "涵蓋外皮到內分泌全部章節重點的練習題（共13題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "overview", sectionName: "生殖系統總論",
    keywords: "reproductive system 生殖系統總論 gametogenic endocrine 管狀生殖道 mucosa muscularis serosa stallion mare bull cow ram ewe boar sow rooster hen dog bitch tom queen",
    snippet: "公畜母畜生殖道共通的三層組織構造（黏膜/肌層/漿膜）、配子生成與內分泌雙重功能、各物種公母術語對照表。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "maletract", sectionName: "睪丸、副睪與輸精管",
    keywords: "testis epididymis ductus deferens vas deferens 睪丸 副睪 輸精管 陰囊 scrotum tunica vaginalis albuginea cremaster pampiniform plexus 蔓狀靜脈叢 熱交換 seminiferous tubule Sertoli Leydig cells 隱睪症 cryptorchidism 睪丸下降 testes descent 睪丸位置 perineal inguinal intermediate testicond 腹股溝疝氣 inguinal hernia",
    snippet: "陰囊分層、睪丸組織構造（曲細精管/Sertoli/Leydig）、副睪五大功能、精索熱交換機轉、睪丸下降與隱睪症、各物種睪丸位置比較。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "maleaccessory", sectionName: "副性腺、陰莖與包皮",
    keywords: "accessory sex gland seminal vesicle 儲精囊 prostate 前列腺 bulbourethral gland Cowper's gland 尿道球腺 cremaster urethralis bulbospongiosus ischiocavernosus retractor penis muscle 陰莖 penis 包皮 prepuce fibroelastic musculocavernous sigmoid flexure 乙狀彎曲 os penis 陰莖骨 bulbus glandis copulatory tie 交配栓結 preputial diverticulum 包皮憩室 penile spines 陰莖棘",
    snippet: "副性腺物種差異（犬貓無儲精囊、犬無尿道球腺）、生殖器肌肉、陰莖類型（纖維彈性型vs肌肉海綿型）與各物種陰莖包皮特化構造、犬交配栓結。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "femaleovary", sectionName: "卵巢與輸卵管",
    keywords: "ovary 卵巢 germinal epithelium tunica albuginea cortex medulla theca interna granulosa corpus hemorrhagicum corpus luteum corpus albicans 黃體 estrogen progesterone oviduct uterine tube salpinx infundibulum fimbriae ampulla isthmus utero-tubal junction 受精 fertilization 排卵窩 ovulation fossa mare ovary broad ligament mesovarium ovarian bursa 卵巢囊",
    snippet: "卵巢構造與內分泌（濾泡→黃體→白體）、馬卵巢排卵窩特殊構造、各物種卵巢側別活性差異、輸卵管分區與受精部位、卵巢懸吊韌帶。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "femaleuterus", sectionName: "子宮、子宮頸與陰道",
    keywords: "uterus 子宮 simplex bicornuate duplex 單子宮 雙角子宮 重複子宮 cervix 子宮頸 annular ring interdigitating pad fornix vagina 陰道 vestibule vulva 外陰部 PGF2α capacitation 精子獲能 mammary gland teat 乳腺 乳頭 乳管",
    snippet: "子宮型態三分類與物種差異、子宮/子宮頸/陰道功能、牛豬馬子宮頸構造與精子屏障差異、乳腺乳頭跨物種比較。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 生殖系統",
    snippet: "十點公畜母畜生殖系統總複習，涵蓋睪丸溫度調節、副性腺物種差異、陰莖類型、卵巢構造、輸卵管受精部位、子宮型態、子宮頸屏障、乳腺比較。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "生殖系統",
    url: "總複習/解剖生理學/生殖系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 生殖系統",
    snippet: "涵蓋公畜母畜生殖系統各章節重點的練習題（共14題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "overview", sectionName: "生理學總論與身體組成",
    keywords: "physiology 生理學 physis logos 細胞 tissue 組織 organ 器官 system 系統 cardiovascular respiratory urinary GI musculoskeletal endocrine reproductive excitable tissue 興奮性組織 hemopoiesis",
    snippet: "生理學定義與身體組成層級（細胞→組織→器官→系統）、主要身體系統一覽表、興奮性組織概念。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "compartments", sectionName: "體液與體液區隔",
    keywords: "body fluid 體液 intracellular fluid ICF 細胞內液 interstitial fluid ISF 間質液 plasma 血漿 extracellular fluid ECF 細胞外液 internal environment external environment extracellular matrix ECM collagen elastin",
    snippet: "細胞內液67%／間質液26%／血漿7%體液區隔占比、細胞外液組成、體液區隔間交換關係、細胞外基質ECM。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "homeostasis", sectionName: "恆定狀態與回饋機制",
    keywords: "homeostasis 恆定 dynamic constancy set point 設定點 sensor integrating center effector 感受器 整合中樞 效應器 reflex arc 反射弧 negative feedback 負回饋 positive feedback 正回饋 intrinsic extrinsic regulation 內在調節 外在調節 血糖 體溫調節 thermoregulation 凝血 clotting oxytocin 催產素 LH surge 排卵",
    snippet: "恆定動態本質、回饋迴路三元件（感受器/整合中樞/效應器）、負回饋（體溫/血糖）與正回饋（凝血/分娩/排卵）代表例子、恆定控制系統通則。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "communication", sectionName: "細胞間溝通方式",
    keywords: "cell communication 細胞溝通 simple neural reflex neuroendocrine reflex 神經內分泌反射 hypothalamus 下視丘 endocrine paracrine autocrine juxtacrine contact-dependent 內分泌 旁分泌 自分泌 接觸依賴性 gap junction 間隙連結 neurotransmitter non-nerve reflex local homeostatic response",
    snippet: "神經反射vs.神經內分泌反射差異、五種化學訊息傳遞形式（內分泌/旁分泌/自分泌/神經傳導/接觸依賴性）、間隙連結、非神經性反射。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "concepts", sectionName: "適應、生理節律與物質平衡",
    keywords: "adaptation 適應 acclimatization 馴化 習服 biological rhythm circadian rhythm 晝夜節律 cortisol balance 平衡 pool concept negative balance positive balance stable balance 物質池 general principles of physiology",
    snippet: "適應（不可逆演化尺度）vs.馴化（可逆個體尺度）、晝夜節律與皮質醇、物質平衡三狀態（負/正/穩定平衡）、生理學通用原則。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 生理學總論 恆定 回饋機制",
    snippet: "八點生理學總論複習：恆定動態本質、回饋三元件、正負回饋、內外在調節、五種化學溝通、神經內分泌反射、體液分布、適應vs馴化。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "總論與生理恆定",
    url: "總複習/獸醫生理學/總論與生理恆定.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 生理學總論 恆定",
    snippet: "涵蓋總論、體液區隔、恆定回饋、細胞溝通、生理節律等章節重點的練習題（共8題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "structure", sectionName: "細胞構造總覽",
    keywords: "cell structure 細胞構造 cytosol cytoplasm 細胞質 nucleus 內質網 ER Golgi apparatus 高基氏體 endosome lysosome 溶體 peroxisome 過氧化體 mitochondria 粒線體 cytoskeleton 細胞骨架 actin filament 微絲 intermediate filament 中間絲 microtubule 微管",
    snippet: "細胞質分區、主要胞器功能一覽（內質網/高基氏體/溶體/過氧化體/粒線體）、細胞骨架三大纖維系統（微絲/中間絲/微管）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "junction", sectionName: "細胞膜與膜接合構造",
    keywords: "cell membrane 細胞膜 integrin 整合素 proteoglycan 蛋白聚醣 tight junction 緊密接合 anchoring junction desmosome 橋粒 cadherin 鈣黏素 gap junction 間隙接合 connexin 心肌 功能性合胞體",
    snippet: "膜的四大功能、整合素與細胞外基質、三種細胞間接合構造（緊密接合/橋粒/間隙接合），心肌間隙接合與同步收縮。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "protein", sectionName: "蛋白質合成、分泌與降解",
    keywords: "protein synthesis 蛋白質合成 transcription translation splicing 剪接 ubiquitin 泛素 proteasome 蛋白酶體 degradation 降解 mutation 突變",
    snippet: "蛋白質合成路徑（轉錄→轉譯→修飾→分泌）、泛素-蛋白酶體降解路徑、DNA突變對蛋白質結構的影響。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "binding", sectionName: "配體結合特性與酵素動力學",
    keywords: "ligand binding 配體結合 chemical specificity 專一性 affinity 親和力 saturation 飽和度 competition 競爭 allosteric modulation 異位調節 covalent modulation 共價調節 phosphorylation 磷酸化 enzyme 酵素 cofactor coenzyme 輔酶 catabolism anabolism",
    snippet: "配體結合四特性（專一性/親和力/飽和度/競爭）、異位調節vs共價調節、酵素動力學、輔因子輔酶、細胞能量代謝總覽。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "diffusion", sectionName: "擴散與離子通道",
    keywords: "diffusion 擴散 flux 通量 Fick's law 費克定律 ion channel 離子通道 ligand-gated voltage-gated mechanically gated 配體閘門 電壓閘門 機械閘門 membrane potential 膜電位",
    snippet: "擴散基本原理、費克擴散定律（J=PA(C0-Ci)）、三種閘門離子通道分類、膜電位概念。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "transport", sectionName: "媒介性運輸與主動運輸",
    keywords: "mediated transport 媒介性運輸 facilitated diffusion 促進性擴散 active transport 主動運輸 Na-K-ATPase Ca-ATPase H-ATPase 質子幫浦 secondary active transport symporter antiporter 共同運輸體 反向運輸體 digoxin PPI",
    snippet: "促進性擴散、四大初級主動運輸幫浦（Na/K-ATPase等）、次級主動運輸（共同運輸體/反向運輸體），毛地黃與PPI藥理連結。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "osmosis", sectionName: "滲透壓、張力與上皮運輸",
    keywords: "osmosis 滲透壓 aquaporin 水通道 tonicity 張力 isotonic hypotonic hypertonic 等張 低張 高張 paracellular transcellular 細胞旁路徑 跨細胞路徑 epithelial transport 上皮運輸",
    snippet: "滲透與水通道、張力三分類（等張/低張/高張）與滲透壓的差異、上皮運輸細胞旁/跨細胞兩路徑。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞生理學與膜運輸",
    url: "總複習/獸醫生理學/細胞生理學與膜運輸.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 細胞生理學 膜運輸",
    snippet: "涵蓋細胞構造、膜接合、蛋白質代謝、配體結合、跨膜運輸、滲透壓等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "membrane", sectionName: "水溶性訊息與膜受體家族",
    keywords: "receptor 受體 ligand-gated ion channel GPCR G蛋白偶聯受體 receptor tyrosine kinase 酪胺酸激酶 EGFR JAK STAT cytokine receptor 細胞激素受體",
    snippet: "膜受體四大家族（配體閘門通道/GPCR/本質激酶受體/酵素偶聯受體）、EGFR、JAK-STAT路徑與細胞激素訊號。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "gprotein", sectionName: "G蛋白偶聯受體總論",
    keywords: "G protein G蛋白 Gs Gi Gq adenylyl cyclase 腺苷酸環化酶 phospholipase C 磷脂酶C adrenergic receptor 腎上腺素受體",
    snippet: "G蛋白活化循環、Gs/Gi/Gq三亞型對效應酵素的作用、G蛋白對離子通道的直接/間接調控。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "camp", sectionName: "cAMP／PKA路徑",
    keywords: "cAMP PKA adenylyl cyclase phosphodiesterase 磷酸二酯酶 caffeine theophylline 咖啡因 茶鹼 signal amplification 訊號放大 epinephrine 腎上腺素",
    snippet: "cAMP/PKA路徑機轉、同路徑不同組織不同效應、咖啡因茶鹼抑制磷酸二酯酶、訊號放大（一分子產生10^8產物）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "ip3", sectionName: "IP₃／DAG／PKC路徑與Ca²⁺",
    keywords: "IP3 DAG PKC phospholipase C calcium 鈣離子 calmodulin 鈣調蛋白 calcium induced calcium release 鈣誘發鈣釋放 troponin",
    snippet: "PLC分解PIP2產生DAG與IP3、IP3釋放內質網鈣、鈣調蛋白系統、鈣誘發鈣釋放放大機制。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "cgmp", sectionName: "cGMP／PKG路徑",
    keywords: "cGMP PKG guanylyl cyclase 鳥苷酸環化酶 nitric oxide NO 一氧化氮 sildenafil PDE5 血管擴張",
    snippet: "cGMP/PKG路徑機轉、膜結合型與可溶型鳥苷酸環化酶、NO/cGMP血管擴張機轉與PDE5抑制劑藥理連結。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "細胞訊息傳遞",
    url: "總複習/獸醫生理學/細胞訊息傳遞.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 細胞訊息傳遞 訊號傳導",
    snippet: "涵蓋受體分類、G蛋白系統、第二訊息傳遞路徑、訊號終止等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "classes", sectionName: "激素的化學分類",
    keywords: "hormone 激素 amine steroid peptide protein 胺類 類固醇 胜肽 prohormone prehormone 前驅激素 前激素 proinsulin T4 T3",
    snippet: "激素三大化學分類（胺類/類固醇/胜肽蛋白質）、前驅激素vs前激素（proinsulin、T4→T3）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "regulation", sectionName: "分泌調控與激素交互作用",
    keywords: "tropic hormone 促激素 negative feedback 負回饋 additive complementary permissive antagonistic 相加 互補 容許 拮抗 hyposecretion hypersecretion 分泌不足 分泌過多 hyporesponsiveness",
    snippet: "三種內分泌腺刺激類型、激素釋放調控模式、四種激素交互作用（相加/互補/容許/拮抗）、內分泌疾病分類。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "axis", sectionName: "HP軸總論",
    keywords: "hypothalamus 下視丘 pituitary 腦垂體 hypothalamic-pituitary axis HP axis 神經垂體 腺垂體 hypophysiotropic hormone 促垂體激素 portal vessel 門脈系統",
    snippet: "下視丘與腦垂體神經連結（後葉）vs血管連結（前葉）、促垂體激素、脈衝式釋放的生理意義。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "posterior", sectionName: "腦垂體後葉：ADH與催產素",
    keywords: "ADH antidiuretic hormone 抗利尿激素 vasopressin V1 V2 aquaporin AQP2 SIADH diabetes insipidus 尿崩症 oxytocin 催產素 milk ejection parturition 分娩",
    snippet: "ADH三受體（V1A/V1B/V2）與AQP2、SIADH與尿崩症、催產素正回饋（排乳反射、分娩）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "anterior", sectionName: "腦垂體前葉：GH與PRL",
    keywords: "prolactin PRL 泌乳素 dopamine 多巴胺 hyperprolactinemia growth hormone GH 生長激素 IGF-1 somatomedin ghrelin acromegaly gigantism 肢端肥大症 巨人症",
    snippet: "泌乳素與多巴胺抑制、高泌乳素血症、GH分泌調控（GHRH/somatostatin/ghrelin）、GH異常（巨人症/肢端肥大症）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 I",
    url: "總複習/獸醫生理學/內分泌生理I.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 顯示答案 內分泌生理 下視丘腦垂體軸",
    snippet: "涵蓋激素分類、作用機轉、HP軸、ADH/催產素、GH/PRL等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "thyroidsyn", sectionName: "甲狀腺激素合成",
    keywords: "thyroid 甲狀腺 NIS TPO methimazole T3 T4 iodine 碘 thyroglobulin",
    snippet: "甲狀腺激素合成路徑：NIS碘攝取、TPO催化、methimazole作用機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "thyroiddisease", sectionName: "甲狀腺疾病",
    keywords: "hyperthyroidism hypothyroidism 甲狀腺機能亢進 甲狀腺機能低下 feline 貓 Graves disease 貓甲狀腺功能亢進症",
    snippet: "甲亢vs甲低比較表、貓甲狀腺機能亢進臨床重點、Graves氏病。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "calcium", sectionName: "副甲狀腺與鈣磷恆定",
    keywords: "PTH parathyroid 副甲狀腺 vitamin D 維生素D calcitonin 降鈣素 calcium phosphorus 鈣磷恆定",
    snippet: "PTH合成與作用、維生素D活化路徑、降鈣素功能。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "bone", sectionName: "骨骼生理",
    keywords: "osteoblast osteocyte osteoclast 蝕骨細胞 造骨細胞 骨細胞 bone remodeling 骨重塑",
    snippet: "造骨細胞/骨細胞/蝕骨細胞功能、骨重塑速率、激素對骨骼的作用。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "medulla", sectionName: "腎上腺髓質",
    keywords: "adrenal medulla 腎上腺髓質 catecholamine 兒茶酚胺 epinephrine norepinephrine PNMT cortisol",
    snippet: "兒茶酚胺合成路徑、PNMT需皮質醇協同活化。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "cortexsyn", sectionName: "腎上腺皮質合成與HPA軸",
    keywords: "adrenal cortex 腎上腺皮質 StAR HPA axis zona glomerulosa fasciculata reticularis 球狀帶 束狀帶 網狀帶",
    snippet: "StAR蛋白、HPA軸、腎上腺皮質三層（球狀帶/束狀帶/網狀帶）分工。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "glucocorticoid", sectionName: "糖皮質素與Cushing氏症",
    keywords: "glucocorticoid 糖皮質素 cortisol Cushing 庫欣氏症 trilostane metyrapone",
    snippet: "糖皮質素作用、Cushing氏症、trilostane/metyrapone藥理機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "mineralocorticoid", sectionName: "礦物皮質素與RAAS",
    keywords: "mineralocorticoid 礦物皮質素 aldosterone 醛固酮 RAAS Addison disease 愛迪生氏症 hyperkalemia 高血鉀",
    snippet: "醛固酮與RAAS、Addison氏症、高血鉀風險。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "內分泌生理 II",
    url: "總複習/獸醫生理學/內分泌生理II.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 內分泌生理II 甲狀腺 副甲狀腺 腎上腺",
    snippet: "涵蓋甲狀腺、副甲狀腺、骨骼、腎上腺髓質皮質等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "overview", sectionName: "神經系統分類",
    keywords: "CNS PNS 中樞神經 周邊神經 somatic autonomic 自主神經 enteric 腸神經系統",
    snippet: "CNS/PNS分類、體神經／自主神經（含腸神經系統）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "cells", sectionName: "神經元與神經膠質細胞",
    keywords: "neuron glia oligodendrocyte astrocyte microglia ependymal Schwann axonal transport Wallerian degeneration 華勒氏變性",
    snippet: "神經膠質細胞分類、軸突運輸、華勒氏變性。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "potential", sectionName: "靜止電位與動作電位",
    keywords: "resting potential action potential 靜止膜電位 動作電位 Goldman equation saltatory conduction 跳躍式傳導 local anesthetic 局部麻醉藥",
    snippet: "Goldman方程式、跳躍式傳導、局部麻醉藥作用機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "synapse", sectionName: "突觸傳遞",
    keywords: "synapse SNARE NSF EPSP IPSP presynaptic inhibition facilitation 突觸前抑制 促進",
    snippet: "SNARE複合體、EPSP/IPSP、突觸前抑制與促進。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "neurotransmitter", sectionName: "神經傳導物質",
    keywords: "acetylcholine ACh AChE sarin 沙林毒氣 catecholamine serotonin glutamate GABA LTP 長期增益作用",
    snippet: "ACh/AChE與沙林毒氣、兒茶酚胺、血清素、麩胺酸/GABA與長期增益作用。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "brain", sectionName: "腦部構造",
    keywords: "cerebral lobes 腦葉 limbic system 邊緣系統 cerebellum 小腦 brainstem reticular formation 腦幹 網狀結構",
    snippet: "四大腦葉、邊緣系統、小腦、腦幹網狀結構。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "spinalans", sectionName: "脊髓與自主神經系統",
    keywords: "spinal cord 脊髓 sympathetic parasympathetic 交感 副交感 thoracolumbar craniosacral",
    snippet: "脊髓節段、交感（胸腰）vs副交感（顱薦）自主神經系統。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "bbb", sectionName: "血腦障壁與腦脊髓液",
    keywords: "blood-brain barrier BBB 血腦障壁 CSF 腦脊髓液 hydrocephalus 水腦症",
    snippet: "血腦障壁構造、CSF循環、水腦症。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "神經元訊號與神經系統構造",
    url: "總複習/獸醫生理學/神經元訊號與神經系統構造.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 神經元 動作電位 突觸",
    snippet: "涵蓋神經元構造、動作電位、突觸傳遞、腦部構造等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "overview", sectionName: "受器類型與訊息編碼",
    keywords: "receptor 受器 modality intensity duration adaptation 適應 感覺編碼",
    snippet: "感覺受器分類、訊息編碼四要素（模式/強度/位置/時間）、受器適應。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "pain", sectionName: "痛覺與溫度覺",
    keywords: "pain referred pain 轉移痛 gate control theory 閘門控制理論 anterolateral dorsal column 脊髓丘腦徑 背柱徑",
    snippet: "轉移痛、閘門控制理論、脊髓丘腦徑vs背柱徑。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "visionoptics", sectionName: "視覺光學",
    keywords: "accommodation 調節 myopia hyperopia presbyopia astigmatism cataract glaucoma 近視 遠視 老花 散光 白內障 青光眼",
    snippet: "眼球調節機轉、屈光異常（近視/遠視/老花/散光）、白內障、青光眼。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "visiontransduction", sectionName: "視覺光轉導",
    keywords: "phototransduction 光轉導 rod cone 桿細胞 錐細胞 bipolar cell 雙極細胞 receptive field 感受域 color vision 色覺",
    snippet: "光轉導的暗去極化/光過極化邏輯、on/off雙極細胞、感受域、色覺。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "hearing", sectionName: "聽覺與前庭覺",
    keywords: "cochlea 耳蝸 hair cell 毛細胞 semicircular canal 半規管 otolith organ 耳石器 nystagmus 眼球震顫 caloric test COWS",
    snippet: "耳蝸毛細胞轉導、半規管vs耳石器、眼球震顫與冷熱試驗COWS。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "taste", sectionName: "味覺轉導",
    keywords: "taste 味覺 ion channel GPCR sweet bitter umami salty sour 鹹 酸 甜 苦 鮮味",
    snippet: "離子通道直接轉導（鹹/酸）vs GPCR路徑（甜/苦/鮮味）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "感覺生理學",
    url: "總複習/獸醫生理學/感覺生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 感覺生理學 視覺 聽覺 味覺",
    snippet: "涵蓋受器編碼、痛覺、視覺、聽覺前庭、味覺等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "eeg", sectionName: "腦電圖 EEG",
    keywords: "EEG 腦電圖 alpha beta theta delta wave evoked potential seizure 癲癇",
    snippet: "電極放置、alpha/beta/theta/delta波、誘發電位、癲癇腦波記錄。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "sleep", sectionName: "睡眠分期概論",
    keywords: "sleep stage REM 快速動眼期 delta sleep process S process C",
    snippet: "睡眠分期概覽、process S vs process C（詳見睡眠生理與腦波節律章節）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "coma", sectionName: "昏迷與腦死",
    keywords: "coma 昏迷 brain death 腦死",
    snippet: "昏迷程度分級、腦死判定概念。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "psychiatric", sectionName: "精神藥理與行為",
    keywords: "mood affect schizophrenia D2 receptor acepromazine metoclopramide 精神分裂 多巴胺受體 阿保待因 metoclopramide",
    snippet: "情緒vs情感、思覺失調症與D2受體、acepromazine/metoclopramide臨床連結。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "dominance", sectionName: "大腦優勢半球與失語症",
    keywords: "cerebral dominance 大腦優勢 aphasia 失語症 Broca Wernicke",
    snippet: "大腦優勢半球、Broca氏區vs Wernicke氏區失語症。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "意識、腦與行為",
    url: "總複習/獸醫生理學/意識腦與行為.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 意識 腦電圖 睡眠",
    snippet: "涵蓋意識狀態、EEG、睡眠分期、精神藥理等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖生理總論",
    url: "總複習/獸醫生理學/生殖生理總論.html",
    section: "spermatogenesis", sectionName: "精子生成",
    keywords: "spermatogenesis 精子生成 Sertoli cell 賽托利氏細胞 blood-testis barrier 血睪障壁 spermiogenesis",
    snippet: "精子生成三階段、賽托利氏細胞與血睪障壁、精子形成四階段。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖生理總論",
    url: "總複習/獸醫生理學/生殖生理總論.html",
    section: "oogenesis", sectionName: "卵子生成",
    keywords: "oogenesis 卵子生成 dictyate arrest 雙線期停滯 MPF OMI 減數分裂停滯",
    snippet: "卵母細胞減數分裂雙線期停滯、LH surge恢復機轉、MII停滯物種比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖生理總論",
    url: "總複習/獸醫生理學/生殖生理總論.html",
    section: "ovulation", sectionName: "排卵機轉與類型",
    keywords: "ovulation 排卵 spontaneous induced ovulator 自發性排卵 誘導性排卵",
    snippet: "排卵局部機轉、自發性vs誘導性排卵物種分類。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖生理總論",
    url: "總複習/獸醫生理學/生殖生理總論.html",
    section: "fertilization", sectionName: "受精機轉",
    keywords: "fertilization capacitation 獲能 acrosome reaction 頂體反應 polyspermy 多精阻斷 cortical reaction",
    snippet: "獲能、頂體反應、透明帶穿透、皮質反應與多精阻斷。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖生理總論",
    url: "總複習/獸醫生理學/生殖生理總論.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 生殖生理 精子生成 卵子生成 受精",
    snippet: "涵蓋公畜母畜生殖功能、精卵生成、排卵類型、受精機轉等章節重點的練習題（共5題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "hpgaxis", sectionName: "HPG軸與回饋調控",
    keywords: "HPG axis GnRH LH FSH long-loop short-loop feedback 長迴路 短迴路 回饋",
    snippet: "GnRH脈衝頻率決定LH/FSH比例、長短超短迴路回饋、抑制素活化素。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "puberty", sectionName: "青春期",
    keywords: "puberty 青春期 gonadostat tonic center cyclic center 緊張性中樞 週期性中樞",
    snippet: "青春期核心機轉為下視丘負回饋敏感度下降、性別二型性GnRH中樞。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "cycletypes", sectionName: "動情週期分類與階段",
    keywords: "estrous cycle 動情週期 proestrus estrus metestrus diestrus 動情前期 動情期 動情後期 動情間期 polyestrous monoestrous",
    snippet: "動情週期四期、多情期vs單情期分類、各物種週期長度比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "follicular", sectionName: "卵泡波與募集選拔",
    keywords: "follicular wave 卵泡波 recruitment selection dominance 募集 選拔 優勢化",
    snippet: "卵泡波募集/選拔/優勢化三階段、超排卵誘導原理。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "luteolysis", sectionName: "黃體溶解機轉",
    keywords: "luteolysis 黃體溶解 PGF2alpha counter-current transfer 子宮卵巢逆流轉運 hysterectomy 子宮切除",
    snippet: "PGF2α子宮-卵巢逆流轉運、子宮切除實驗物種差異、催產素放大迴路。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "生殖內分泌與動情週期",
    url: "總複習/獸醫生理學/生殖內分泌與動情週期.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 動情週期 HPG軸 黃體溶解",
    snippet: "涵蓋HPG軸回饋、青春期機轉、動情週期階段、黃體溶解等章節重點的練習題（共5題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "recognition", sectionName: "妊娠辨識",
    keywords: "maternal recognition of pregnancy 妊娠辨識 interferon-tau IFN-tau hCG 妊娠母體辨識",
    snippet: "各物種妊娠辨識機轉比較：IFN-tau（牛羊）、雌激素改道（豬）、胚胎移動（馬）、hCG（人）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "placenta", sectionName: "胎盤分類與功能",
    keywords: "placenta 胎盤 epitheliochorial endotheliochorial hemochorial 上皮絨毛膜 內皮絨毛膜 血絨毛膜 diffuse cotyledonary zonary",
    snippet: "胎盤雙重分類系統（外觀形狀＋組織學接觸層數）、免疫球蛋白胎盤傳輸差異。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "parturitiontrigger", sectionName: "分娩觸發機轉",
    keywords: "parturition 分娩 fetal cortisol 胎兒皮質醇 HPA axis 分娩觸發",
    snippet: "分娩由胎兒HPA軸成熟觸發、雌激素黃體素比值逆轉、PGF2α與催產素級聯。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "stages", sectionName: "分娩三階段",
    keywords: "stages of labor 分娩三階段 dystocia 難產 Ferguson reflex 費格森反射",
    snippet: "子宮頸擴張期、胎兒娩出期、胎盤娩出期，各物種時間比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "lactation", sectionName: "泌乳反射與排乳",
    keywords: "milk ejection reflex 排乳反射 oxytocin 催產素 myoepithelial cell 肌上皮細胞 prolactin reflex FIL",
    snippet: "泌乳素反射vs排乳反射、肌上皮細胞收縮、FIL局部負回饋機制。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "colostrum", sectionName: "初乳與被動免疫",
    keywords: "colostrum 初乳 passive transfer 被動轉移 gut closure 腸道關閉 FPT immunoglobulin",
    snippet: "初乳免疫球蛋白吸收窗口、腸道關閉時間物種比較、被動轉移失敗(FPT)。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "妊娠、分娩與泌乳生理",
    url: "總複習/獸醫生理學/妊娠分娩與泌乳生理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 妊娠 分娩 泌乳 初乳",
    snippet: "涵蓋妊娠辨識、胎盤分類、分娩機轉、泌乳生理等章節重點的練習題（共5題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "structure", sectionName: "骨骼肌構造層級",
    keywords: "skeletal muscle sarcomere T-tubule triad 橫小管 三聯體 肌小節 sarcoplasmic reticulum 肌漿網",
    snippet: "骨骼肌構造層級、橫小管-肌漿網三聯體、肌小節A帶I帶H區。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "eccoupling", sectionName: "興奮收縮偶聯 EC Coupling",
    keywords: "excitation-contraction coupling EC coupling DHP receptor ryanodine receptor RyR mechanical coupling CICR 鈣誘發鈣釋放 機械偶聯",
    snippet: "骨骼肌DHP-RyR直接機械偶聯vs心肌鈣誘發鈣釋放CICR的關鍵差異。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "crossbridge", sectionName: "橫橋循環",
    keywords: "cross-bridge cycle 橫橋循環 myosin actin power stroke rigor mortis 屍僵",
    snippet: "橫橋循環步驟、power stroke動力衝程、屍僵機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "mechanics", sectionName: "單纖維收縮力學",
    keywords: "isotonic isometric twitch summation tetanus 等張 等長 加成 強直收縮 optimal length titin 肌聯蛋白",
    snippet: "等張/等長收縮、加成與強直收縮、最佳長度與肌聯蛋白。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "metabolism", sectionName: "能量代謝與肌纖維類型",
    keywords: "muscle fiber type slow-oxidative fast-glycolytic Type I Type IIA Type IIX 慢氧化型 快糖解型 肌肉疲勞",
    snippet: "三型骨骼肌纖維（慢氧化/快氧化糖解/快糖解）與肌肉疲勞機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "smooth", sectionName: "平滑肌生理",
    keywords: "smooth muscle 平滑肌 MLCK MLCP calmodulin 鈣調素 single-unit multi-unit 單一單位型 多單位型",
    snippet: "平滑肌MLCK/MLCP磷酸化開關、單一單位型vs多單位型分類。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "cardiac", sectionName: "心肌生理與三型比較",
    keywords: "cardiac muscle 心肌 intercalated disc 間盤 gap junction desmosome autorhythmicity 自動性 refractory period 不反應期",
    snippet: "心肌間盤（橋粒＋間隙接合）、自動性、長不反應期、三型肌肉綜合比較表。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "肌肉生理學",
    url: "總複習/獸醫生理學/肌肉生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 肌肉生理 橫橋循環 EC coupling",
    snippet: "涵蓋骨骼肌構造、EC coupling、橫橋循環、收縮力學、平滑肌心肌等章節重點的練習題（共5題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "hierarchy", sectionName: "運動控制階層",
    keywords: "motor control hierarchy 運動控制階層 voluntary involuntary 隨意 非隨意 motor program 運動程式",
    snippet: "運動控制階層架構（脊髓局部迴路/腦幹運動皮質/聯合皮質小腦）、隨意非隨意運動分類。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "proprioceptors", sectionName: "本體感覺受器",
    keywords: "proprioception 本體感覺 muscle spindle 肌梭 Golgi tendon organ 高爾基腱器官 nuclear chain nuclear bag",
    snippet: "肌梭（長度監測）與高爾基腱器官（張力監測）功能比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "stretchreflex", sectionName: "牽張反射與α-γ共活化",
    keywords: "stretch reflex 牽張反射 knee-jerk 膝跳反射 monosynaptic 單突觸反射 alpha-gamma coactivation reciprocal innervation 交互支配",
    snippet: "膝跳反射單突觸迴路、α-γ共活化機轉、交互支配抑制拮抗肌。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "withdrawal", sectionName: "屈曲反射與交叉伸肌反射",
    keywords: "withdrawal reflex 屈曲反射 crossed-extensor reflex 交叉伸肌反射 ipsilateral contralateral",
    snippet: "同側屈曲反射與對側交叉伸肌反射的協同保護機制。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "descending", sectionName: "下行徑路：皮質脊髓vs腦幹徑",
    keywords: "corticospinal pathway 皮質脊髓徑 錐體徑 pyramidal brainstem pathway 腦幹徑 錐體外系統 extrapyramidal",
    snippet: "皮質脊髓徑（多數交叉，精細動作）vs腦幹徑（多數不交叉，軀幹姿勢）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "cerebellum", sectionName: "小腦與姿勢平衡",
    keywords: "cerebellum 小腦 ataxia 動作不協調 dysmetria 辨距不良 timing planning error correction",
    snippet: "小腦時序協調/動作規劃/誤差校正三大功能、小腦病變臨床表現。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "身體運動的控制",
    url: "總複習/獸醫生理學/身體運動控制.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 運動控制 牽張反射 小腦",
    snippet: "涵蓋運動控制階層、本體感覺受器、脊髓反射、下行徑路、小腦功能等章節重點的練習題（共5題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心臟生理學",
    url: "總複習/獸醫生理學/心臟生理學.html",
    section: "conduction", sectionName: "傳導系統與節律點自動性",
    keywords: "SA node AV node Purkinje fiber 竇房結 房室結 蒲金氏纖維 pacemaker potential 節律點電位 funny channel automaticity 自動性",
    snippet: "心臟傳導路徑SA結→AV結→希氏束→蒲金氏纖維、竇房結節律點電位F型通道機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心臟生理學",
    url: "總複習/獸醫生理學/心臟生理學.html",
    section: "ecg", sectionName: "心電圖 ECG",
    keywords: "ECG P wave QRS complex T wave 心房去極化 心室去極化 心室再極化 mean electrical axis 平均電軸",
    snippet: "ECG波形P-QRS-T對應生理事件、平均電軸概念。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心臟生理學",
    url: "總複習/獸醫生理學/心臟生理學.html",
    section: "arrhythmia", sectionName: "心律不整與傳導阻滯",
    keywords: "arrhythmia fibrillation 心房顫動 心室顫動 heart block AV block 傳導阻滯 ARVC 拳師犬 Sotalol Mexiletine",
    snippet: "心房/心室顫動、房室傳導阻滯分級、犬ARVC臨床案例。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心臟生理學",
    url: "總複習/獸醫生理學/心臟生理學.html",
    section: "output", sectionName: "心輸出量、每搏量與Frank-Starling",
    keywords: "cardiac output stroke volume ejection fraction Frank-Starling preload afterload 心輸出量 每搏量 射出分率 前負荷 後負荷",
    snippet: "CO=HR×SV、EF=SV/EDV、Frank-Starling機轉、前負荷後負荷。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心臟生理學",
    url: "總複習/獸醫生理學/心臟生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 心臟生理 傳導系統 心動週期",
    snippet: "涵蓋心臟傳導、ECG判讀、心動週期、心輸出量調控、心律不整等章節重點的練習題（共12題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "hemodynamics", sectionName: "壓力、流量、阻力",
    keywords: "hemodynamics Poiseuille equation resistance 血液動力學 阻力 血管半徑 viscosity 黏滯度",
    snippet: "F=ΔP/R、Poiseuille方程式、血管半徑4次方關係決定阻力。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "arterial", sectionName: "動脈壓與脈搏壓",
    keywords: "mean arterial pressure MAP pulse pressure 平均動脈壓 脈搏壓 compliance 順應性 dicrotic notch",
    snippet: "MAP計算公式、脈搏壓決定因子、動脈順應性、dicrotic notch。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "autoregulation", sectionName: "血流自我調節",
    keywords: "autoregulation active hyperemia myogenic response 主動充血 肌源性反應 自我調節",
    snippet: "代謝性主動充血因子與肌源性反應機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "capillary", sectionName: "微循環與微血管交換",
    keywords: "microcirculation capillary precapillary sphincter net filtration pressure NFP 微循環 前微血管括約肌 淨過濾壓 水腫 edema",
    snippet: "微循環構造、NFP公式、低白蛋白血症與水腫成因。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "venous", sectionName: "靜脈系統與靜脈回流",
    keywords: "capacitance vessel 容量血管 skeletal muscle pump respiratory pump 肌肉幫浦 呼吸幫浦 varicose veins 靜脈曲張",
    snippet: "靜脈容量血管特性、肌肉幫浦與呼吸幫浦、靜脈曲張。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "血管生理學",
    url: "總複習/獸醫生理學/血管生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 血管生理 血液動力學 微循環",
    snippet: "涵蓋血液動力學、動脈壓、局部調控、微血管交換、靜脈回流等章節重點的練習題（共10題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "map", sectionName: "全身動脈壓的決定因子",
    keywords: "MAP CO TPR mean arterial pressure cardiac output total peripheral resistance 全身動脈壓 心輸出量 總周邊阻力",
    snippet: "MAP=CO×TPR核心整合公式與完整因子網絡。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "baroreflex", sectionName: "壓力感受反射",
    keywords: "baroreceptor reflex 壓力感受反射 carotid sinus aortic arch 頸動脈竇 主動脈弓",
    snippet: "壓力感受器位置、壓力感受反射完整效果鏈。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "medulla", sectionName: "延腦心血管中樞",
    keywords: "NTS RVLM AMB CVLM 孤束核 延腦心血管中樞 IML PVN 室旁核",
    snippet: "NTS/RVLM/AMB/CVLM四核團分工、脊髓IML、下視丘PVN。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "raas", sectionName: "RAAS與長期血壓調控",
    keywords: "renin angiotensin aldosterone system RAAS ACE vasopressin ADH V1A V2 腎素 血管收縮素 醛固酮",
    snippet: "RAAS完整路徑、Angiotensin II雙重作用、ADH雙重效果、保鉀利尿劑機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "hemorrhage", sectionName: "出血的代償反應",
    keywords: "hemorrhage 出血 autotransfusion 自體輸血機轉 hemorrhagic shock 出血性休克代償",
    snippet: "出血代償時序、自體輸血機轉NFP偏移。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "shock", sectionName: "循環休克",
    keywords: "circulatory shock hypovolemic low-resistance cardiogenic 低血容性休克 低阻力性休克 心因性休克 anaphylactic septic",
    snippet: "循環休克三分類：低血容性、低阻力性、心因性。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "hypertension", sectionName: "高血壓",
    keywords: "hypertension 高血壓 primary secondary 原發性 續發性 pheochromocytoma 嗜鉻細胞瘤",
    snippet: "原發性vs續發性高血壓、長期器官損害。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "心血管功能整合",
    url: "總複習/獸醫生理學/心血管功能整合.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 心血管整合 壓力感受反射 RAAS 休克",
    snippet: "涵蓋MAP整合、壓力感受反射、RAAS、出血代償、循環休克等章節重點的練習題（共10題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "mechanics", sectionName: "通氣力學與壓力變化",
    keywords: "ventilation Boyle's law transpulmonary pressure 跨肺壓 pneumothorax 氣胸 intrapleural pressure",
    snippet: "波以耳定律、肺泡壓/肋膜腔壓/跨肺壓定義、氣胸機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "compliance", sectionName: "肺順應性與表面張力",
    keywords: "lung compliance surfactant 表面張力素 surface tension 新生兒呼吸窘迫",
    snippet: "肺順應性決定因子、表面張力素降低表面張力、早產新生兒呼吸窘迫。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "volumes", sectionName: "肺容積與肺容量",
    keywords: "tidal volume TV IRV ERV RV vital capacity VC FRC TLC 潮氣容積 肺活量 肺總容量",
    snippet: "四肺容積與四肺容量定義、VC/IC/FRC/TLC組成公式。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "deadspace", sectionName: "通氣、死腔與灌流配合",
    keywords: "dead space 死腔 alveolar ventilation minute ventilation V/Q matching shunt 分流 hypoxic pulmonary vasoconstriction 缺氧性肺血管收縮",
    snippet: "肺泡換氣量公式、分流、缺氧性肺血管收縮與V/Q配合。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "diffusion", sectionName: "氣體擴散",
    keywords: "Fick's law diffusion alveolar-capillary barrier perfusion-limited diffusion-limited DLCO 擴散限制 灌流限制",
    snippet: "Fick擴散定律、灌流限制vs擴散限制氣體交換、DLCO測試。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "oxygen", sectionName: "氧氣運輸與血紅素飽和",
    keywords: "hemoglobin oxygen dissociation curve Bohr effect DPG 血紅素 氧解離曲線 波爾效應",
    snippet: "血紅素S形飽和曲線、右移四因子（PCO2/H+/溫度/DPG）、高海拔適應。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "co2", sectionName: "二氧化碳運輸",
    keywords: "CO2 transport bicarbonate chloride shift carbonic anhydrase 碳酸氫根 氯轉移 碳酸酐酶",
    snippet: "CO2三種運輸形式占比、氯轉移機轉、H+緩衝運輸。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "control", sectionName: "呼吸中樞調控",
    keywords: "medullary respiratory center Hering-Breuer reflex chemoreceptor carotid body aortic body COPD 中樞化學感受器 周邊化學感受器",
    snippet: "延腦呼吸中樞、Hering-Breuer反射、中樞vs周邊化學感受器、COPD給氧風險。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "clinical", sectionName: "臨床連結與肺的其他功能",
    keywords: "carbon monoxide poisoning CO中毒 cherry red 櫻桃紅 no cyanosis 不發紺 lung filter reservoir",
    snippet: "CO中毒機轉與臨床特徵、肺臟過濾/儲血/代謝等非氣體交換功能。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "呼吸生理學",
    url: "總複習/獸醫生理學/呼吸生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 呼吸生理 肺容積 氣體運輸",
    snippet: "涵蓋通氣力學、肺容積容量、氣體擴散、氧氣二氧化碳運輸、呼吸調控等章節重點的練習題（共10題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "nephron", sectionName: "腎元構造",
    keywords: "nephron 腎元 cortical juxtamedullary 皮質腎元 近髓腎元 glomerulus Bowman's capsule 腎絲球 鮑氏囊",
    snippet: "腎元三大功能（過濾/再吸收/分泌）、皮質腎元vs近髓腎元、兩套微血管系統。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "jga", sectionName: "腎絲球旁器",
    keywords: "juxtaglomerular apparatus JGA macula densa podocyte mesangial cell 腎絲球旁器 緻密斑 足細胞 系膜細胞",
    snippet: "JG細胞、緻密斑、足細胞、系膜細胞功能與管絲反饋感應站。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "filtration", sectionName: "腎絲球過濾與GFR",
    keywords: "GFR glomerular filtration rate filtration fraction FF proteinuria 腎絲球過濾率 過濾分率 蛋白尿",
    snippet: "GFR≈125mL/min、FF≈19-20%、淨過濾壓三力組成。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "clearance", sectionName: "腎清除率",
    keywords: "renal clearance inulin PAH creatinine 清除率 菊糖 肌酸酐",
    snippet: "C=UV/P公式、清除率與GFR大小關係判讀（菊糖/PAH/葡萄糖）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "concentration", sectionName: "對流倍增與尿液濃縮",
    keywords: "countercurrent multiplier loop of Henle vasa recta ADH aquaporin AQP2 對流倍增 亨利氏環 直血管",
    snippet: "亨利氏環通透性差異、髓質滲透壓梯度、ADH調控AQP2、必要水分流失量。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "diuretics", sectionName: "利尿劑分類",
    keywords: "diuretics mannitol furosemide loop diuretic thiazide spironolactone 利尿劑 保鉀利尿劑",
    snippet: "滲透性/環利尿劑/Thiazide/保鉀利尿劑作用部位比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "腎臟生理學基礎",
    url: "總複習/獸醫生理學/腎臟生理學基礎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 腎臟生理 腎絲球過濾 清除率",
    snippet: "涵蓋腎元構造、腎絲球過濾、清除率、對流倍增、電解質調控等章節重點的練習題（共7題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "compartments", sectionName: "體液區隔與體液平衡",
    keywords: "body fluid compartment ICF ECF 細胞內液 細胞外液 interstitial fluid plasma",
    snippet: "ICF約63%、ECF約37%、水分獲得流失調控槓桿。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "osmosis", sectionName: "滲透壓與水分子移動規則",
    keywords: "osmolarity water follows salt protein glucose 滲透壓 water intoxication 水中毒",
    snippet: "Water follows Salt/Protein/Glucose口訣、細胞腫脹皺縮、水中毒。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "shifts", sectionName: "體液移位的臨床情境",
    keywords: "third spacing exudate transudate ascites pleural effusion 第三空間 滲出液 漏出液 腹水",
    snippet: "第三空間效應、滲出液vs漏出液、腹水與肋膜積液成因。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "electrolytes", sectionName: "主要電解質總論",
    keywords: "sodium potassium calcium phosphate magnesium chloride bicarbonate 鈉 鉀 鈣 磷 鎂 氯",
    snippet: "七大電解質分布、功能與調控激素總表。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "buffers", sectionName: "化學緩衝系統",
    keywords: "buffer system protein bicarbonate phosphate 蛋白質緩衝 碳酸氫根緩衝 磷酸鹽緩衝",
    snippet: "三大化學緩衝系統、呼吸vs腎臟緩衝速度容量比較。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "renalacid", sectionName: "腎臟酸鹼調節機轉",
    keywords: "hydrogen ion secretion bicarbonate reabsorption ammonium titratable acid 氫離子分泌 銨離子 可滴定酸",
    snippet: "H+分泌、HCO3-再吸收、磷酸鹽與銨離子緩衝機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "imbalance", sectionName: "酸鹼失衡分類與代償",
    keywords: "respiratory acidosis alkalosis metabolic acidosis alkalosis 呼吸性酸中毒 代謝性酸中毒 代償",
    snippet: "酸鹼失衡四分類、常見病因、呼吸與腎臟代償方向。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "metabolism", sectionName: "能量代謝與基礎代謝率",
    keywords: "basal metabolic rate BMR thyroid hormone epinephrine calorigenic 基礎代謝率 產熱效應",
    snippet: "BMR四大決定因子（甲狀腺素/腎上腺素/食物誘導產熱/肌肉活動）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "thermoregulation", sectionName: "體溫調節",
    keywords: "thermoregulation core body temperature shivering non-shivering fever hyperthermia 顫抖性產熱 發燒 體溫過高",
    snippet: "晝夜體溫節律、顫抖/非顫抖產熱、發燒vs體溫過高機轉差異。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "體液、電解質與體溫調節",
    url: "總複習/獸醫生理學/體液電解質與體溫調節.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 體液電解質 酸鹼 體溫調節",
    snippet: "涵蓋體液區隔、電解質、酸鹼緩衝與失衡、能量代謝、體溫調節等章節重點的練習題（共7題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "overview", sectionName: "發酵消化總論：前胃vs後腸",
    keywords: "forestomach hindgut fermentation 前胃 後腸 rumen reticulum omasum abomasum 瘤胃 網胃 瓣胃 皺胃",
    snippet: "發酵消化vs一般消化差異、前胃發酵與後腸發酵物種分類。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "microbes", sectionName: "瘤胃微生物生態",
    keywords: "rumen bacteria protozoa fungi 瘤胃細菌 原蟲 真菌 cross-feeding 交叉餵養",
    snippet: "細菌原蟲真菌三大類微生物、交叉餵養協同分工。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "vfa", sectionName: "VFA生成與代謝路徑",
    keywords: "volatile fatty acid VFA acetate propionate butyrate methane 揮發性脂肪酸 乙酸 丙酸 丁酸 甲烷",
    snippet: "醣類經糖解厭氧代謝產生VFA、乙酸丙酸與產甲烷關係、飼糧對VFA比例影響。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "protein", sectionName: "蛋白質發酵與尿素再循環",
    keywords: "urea recycling ammonia microbial protein 尿素再循環 微生物蛋白 非蛋白氮",
    snippet: "蛋白質發酵路徑、微生物蛋白合成、尿素再循環機制。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "motility", sectionName: "網胃瘤胃蠕動與反芻",
    keywords: "reticulorumen motility mixing eructation regurgitation rumination cud chewing 混合收縮 噯氣 反芻",
    snippet: "混合/噯氣/逆嘔三種收縮型式、反芻機轉、迷走神經調控。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "absorption", sectionName: "VFA吸收機轉",
    keywords: "VFA absorption rumen epithelium stratified squamous beta-hydroxybutyrate 瘤胃上皮 複層鱗狀上皮 β-羥丁酸",
    snippet: "VFA解離態與游離態轉換、瘤胃上皮吸收機轉、丁酸轉β-羥丁酸。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "hindgut", sectionName: "馬屬後腸發酵比較",
    keywords: "equine hindgut cecum colon pelvic flexure 馬 盲腸 結腸 骨盆曲 colon impaction 結腸阻塞",
    snippet: "馬盲腸結腸發酵、與瘤胃發酵效率差異、骨盆曲阻塞好發。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "反芻動物消化生理學",
    url: "總複習/獸醫生理學/反芻動物消化生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 反芻動物消化 VFA 瘤胃",
    snippet: "涵蓋瘤胃微生物、VFA代謝、瘤胃蠕動與反芻、VFA吸收、後腸發酵比較等章節重點的練習題（共6題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "overview", sectionName: "消化道總論與調控系統",
    keywords: "enteric nervous system ENS gut hormone secretin gastrin CCK GIP motilin 腸神經系統 腸道激素",
    snippet: "ENS兩套神經叢、卡哈爾間質細胞、五大腸道激素總表。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "motility", sectionName: "胃腸道蠕動型態",
    keywords: "receptive relaxation enterogastric reflex segmentation MMC migrating motility complex 容受性舒張 腸胃反射 分節收縮",
    snippet: "胃近端儲存遠端研磨、腸胃反射抑制排空、小腸分節收縮與MMC。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "gastric", sectionName: "胃液分泌",
    keywords: "gastric juice parietal cell chief cell HCl pepsinogen cephalic gastric intestinal phase 壁細胞 主細胞 頭期 胃期 腸期",
    snippet: "胃腺細胞分泌總表、胃酸分泌三期調控、鹼潮。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "pancreas", sectionName: "胰臟外分泌",
    keywords: "pancreatic zymogen trypsinogen enterokinase acinar cell 胰蛋白酶原 腸激酶 腺泡細胞",
    snippet: "胰酵素原活化級聯、secretin/CCK對胰液不同成分的調控。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "liver", sectionName: "肝臟膽汁與腸肝循環",
    keywords: "bile acid enterohepatic circulation gallbladder 膽酸 腸肝循環 膽囊 黃疸 jaundice",
    snippet: "膽酸腸肝循環、膽囊物種差異、溶血性vs阻塞性黃疸。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "cgenus", sectionName: "C 開頭的病原",
    keywords: "翻卡 背誦 flashcard Candida albicans Clostridium colinum perfringens botulinum septicum tetani butyricum baratii Chlamydia psittaci gallinacea Chlamydophila Campylobacter hepaticus jejuni coli Capillaria Culicoides Culex 念珠菌 梭菌 披衣菌 彎曲桿菌 斑點肝病 鵪鶉病 Colinus 字源 CRD CCRD CAV CIA CAM CALT CELO",
    snippet: "Ca 黴菌、Cl 梭菌、Ch 披衣、Cam 彎曲；梭菌四種四病用字源記（colinum 鵪鶉、perfringens 穿破、botulinum 香腸、septicum 腐敗）；陷阱 C. colinum ≠ E. coli、肉毒不是 C. tetani；C 開頭病媒與縮寫。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "fat", sectionName: "脂肪消化吸收",
    keywords: "emulsification micelle chylomicron lipase co-lipase 乳化 微胞 乳糜微粒 postprandial lipemia 餐後脂血症",
    snippet: "脂肪消化吸收四階段、長短鏈脂肪酸吸收路徑分歧、餐後脂血症。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "neonate", sectionName: "新生兒消化特殊性",
    keywords: "colostrum intact protein absorption lactase maltase 初乳 完整蛋白質吸收 乳糖酶 麥芽糖酶",
    snippet: "新生兒延遲胃酸胰酵素發育、完整吸收初乳抗體、雙醣酶成熟轉換。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "postabsorptive", sectionName: "吸收後期代謝",
    keywords: "gluconeogenesis glycogenolysis HSL CPT-1 malonyl-CoA ketogenesis alanine cycle 糖質新生 酮體生成 丙胺酸循環",
    snippet: "胰島素/升糖素比值切換、HSL脂肪動員、CPT-1酮體生成限速步驟、糖尿病酮酸中毒機轉。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "ruminantfuel", sectionName: "反芻動物燃料代謝比較",
    keywords: "ruminant fuel propionate gluconeogenesis acetate fatty acid synthesis 反芻動物燃料代謝 丙酸生糖",
    snippet: "反芻動物永久糖質新生狀態、丙酸為唯一生糖VFA、脂肪酸合成原料為乙酸。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "單胃動物消化生理學",
    url: "總複習/獸醫生理學/單胃動物消化生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 單胃消化 吸收後代謝 酮體",
    snippet: "涵蓋消化道調控、分泌機轉、三大營養素消化吸收、吸收後代謝等章節重點的練習題（共7題）。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "eeg", sectionName: "EEG腦波紀錄與波型分類",
    keywords: "EEG alpha beta theta delta wave 10-20 system synchronized desynchronized 腦波 同步化 去同步化",
    snippet: "10-20電極系統、alpha/beta/theta/delta波型頻率與特徵。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "stages", sectionName: "NREM與REM睡眠分期",
    keywords: "NREM REM sleep stage delta sleep slow wave sleep 慢波睡眠 睡眠分期",
    snippet: "睡眠五分期特徵、δ睡眠為最深層恢復性睡眠。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "wake", sectionName: "覺醒系統神經傳導物質",
    keywords: "acetylcholine norepinephrine histamine serotonin dopamine orexin hypocretin narcolepsy 食慾素 猝睡症",
    snippet: "ACh/NE/組織胺/血清素/多巴胺/食慾素在清醒NREM REM的活性變化。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "rem", sectionName: "REM睡眠調控系統",
    keywords: "REM-on cholinergic atonia glycine REM sleep behavior disorder 膽鹼性神經元 肌肉張力喪失",
    snippet: "REM-on膽鹼性神經元去抑制機轉、甘胺酸介導的atonia。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "twoprocess", sectionName: "兩歷程模型",
    keywords: "two-process model process S process C Borbely homeostatic circadian 恆定歷程 晝夜歷程",
    snippet: "Process S恆定歷程與Process C晝夜歷程、睡眠剝奪不對稱效應。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "circadian", sectionName: "生理時鐘與退黑激素",
    keywords: "SCN suprachiasmatic nucleus melatonin clock gene Period Cryptochrome 視交叉上核 退黑激素 時鐘基因",
    snippet: "SCN主節律點、退黑激素分泌調控、Period/Cryptochrome時鐘基因。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "deprivation", sectionName: "睡眠剝奪的影響",
    keywords: "sleep deprivation glymphatic system amyloid-beta pERK2 memory 類淋巴系統 類澱粉蛋白 記憶編碼",
    snippet: "睡眠剝奪對記憶編碼的影響、類淋巴系統清除類澱粉蛋白。"
  },
  {
    subject: "獸醫生理學", semester: "總複習", week: null, weekTitle: "睡眠生理與腦波節律",
    url: "總複習/獸醫生理學/睡眠生理與腦波節律.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 睡眠生理 腦波 晝夜節律",
    snippet: "涵蓋EEG波型、睡眠分期、神經傳導物質調控、兩歷程模型、晝夜節律等章節重點的練習題（共6題）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 APP 萎縮性鼻炎 Glässer 大腸桿菌 細菌性疾病 葉光勝",
    snippet: "四種細菌病的大方向：APP 口鼻泡沫血與纖維素性胸膜肺炎、AR 鼻吻變形、Glässer 多發性漿膜炎、E. coli 依年齡分新生仔豬下痢／離乳後下痢／水腫病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "app-agent", sectionName: "病因、分型與流行病學",
    keywords: "APP Actinobacillus pleuropneumoniae 血清型 serotype biotype NAD V factor chocolate agar 台灣 serovar 15 流行病學 carrier 扁桃腺",
    snippet: "APP 為革蘭氏陰性有莢膜球桿菌，依莢膜多醣體與 LPS 分 19 個血清型；Biotype I 需 NAD；台灣近年以血清型 15 為主；只感染豬呼吸道，不感染人。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "app-path", sectionName: "致病機制與 Apx 毒素",
    keywords: "APP 致病機制 pathogenesis colonization nutrient uptake iron nickel capsule LPS Apx toxin ApxI ApxII ApxIII ApxIV 溶血 細胞毒 RTX HlyA",
    snippet: "APP 致病四階段：定殖（線毛、LPS）、營養攝取（鐵、鎳）、逃避宿主清除（莢膜、LPS）、破壞組織（Apx 毒素、LPS）；ApxIII 無溶血性但強細胞毒。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "app-clin", sectionName: "臨床症狀與病變",
    keywords: "APP 臨床症狀 甚急性 急性 亞急性 慢性 口鼻泡沫血 發紺 張口呼吸 犬坐 纖維素性胸膜炎 肺 雙側 心葉 尖葉 橫膈葉",
    snippet: "最急性：41.5°C、發紺、張口呼吸犬坐、口鼻泡沫血、24–36 小時死亡；病變為雙側、界線清楚的纖維素出血壞死性胸膜肺炎，肺沾黏壁層胸膜。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "app-dx", sectionName: "診斷、治療與預防",
    keywords: "APP 診斷 chocolate agar NAD CAMP urease PCR ELISA 治療 注射 抗生素 藥敏 預防 統進統出 疫苗 bacterin toxin subunit",
    snippet: "從新鮮死亡豬分離：加 NAD 血液培養基或 chocolate agar、CAMP、urease、PCR、ELISA；急性需早期注射抗生素並依藥敏選藥；預防靠生物安全、減少混群、統進統出與疫苗。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ar-agent", sectionName: "病因與流行病學",
    keywords: "萎縮性鼻炎 atrophic rhinitis NPAR PAR Bordetella bronchiseptica Pasteurella multocida 產毒型 鼻吻部變形 流行病學 母豬 仔豬 第一週",
    snippet: "NPAR 由 B. bronchiseptica 引起，輕微可逆；PAR 由產毒型 P. multocida 引起，嚴重永久；主要在母豬與出生第一週仔豬間經飛沫傳播。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ar-path", sectionName: "致病機制",
    keywords: "Bordetella 毒力因子 BvgAS filamentous hemagglutinin FHA pertactin fimbriae adenylate cyclase tracheal cytotoxin dermonecrotic toxin DNT osteotoxin PMT 146 kDa 噬菌體 type D capsule",
    snippet: "B. bronchiseptica 毒力基因受 BvgAS 調控，DNT 損害骨形成；PMT 為 146 kDa、由溶原性噬菌體編碼，減少骨形成並增加骨吸收；B. bronchiseptica 先定殖，幫助 P. multocida 定殖造成 PAR。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ar-clin", sectionName: "臨床、病變、診斷與防治",
    keywords: "萎縮性鼻炎 臨床症狀 打噴嚏 聳鼻 流鼻血 鼻甲骨萎縮 鼻中膈偏移 淚痕 分級 第一第二前臼齒 診斷 產毒株 母豬疫苗 分娩前 6 週 2 週",
    snippet: "NPAR 3–4 週齡打噴嚏、卡他性鼻炎；PAR 4–12 週齡流鼻血、鼻吻變形、鼻甲骨萎縮、生長遲緩；病變限於鼻腔與頭骨；確診 PAR 要驗產毒株；母豬分娩前 6 週與 2 週各打一劑疫苗。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "gp-agent", sectionName: "病因、流行病學與致病機制",
    keywords: "Glässer Glaesserella parasuis Haemophilus parasuis V factor NAD X factor hemin 15 serovar 常在菌 保育豬 壓力 致病機制 內皮細胞 IL-6 IL-8",
    snippet: "G. parasuis 為革蘭氏陰性多形性桿菌，需 V 因子不需 X 因子，15 個血清群；是豬鼻腔常在菌，壓力誘發；侵入內皮細胞→菌血症→漿膜發炎→纖維素沉積。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "gp-clin", sectionName: "臨床症狀、病變與防治",
    keywords: "Glässer 臨床症狀 4-8 週齡 41.5 跛行 關節腫脹 腳尖小步 神經症狀 划水 多發性漿膜炎 纖維化膿性 胸膜 心包 腹膜 腦膜 治療 疫苗 血清型",
    snippet: "4–8 週齡；急性為 41.5°C、咳嗽、腹式呼吸、跛行（腳尖小步走）、神經症狀；病變為纖維素性或纖維化膿性多發性漿膜炎、多發性關節炎、腦膜炎；最急性可猝死無病變。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ec-neo", sectionName: "總覽與新生仔豬下痢",
    keywords: "大腸桿菌 E. coli ETEC AEEC EPEC EDEC STEC 新生仔豬下痢 neonatal diarrhea 0-4 日齡 F4 K88 F5 K99 F6 987P F41 LT STa STb cAMP cGMP 分泌性下痢 凝乳",
    snippet: "ETEC 造成 0–4 日齡新生仔豬下痢：線毛 F4(K88)、F5(K99)、F6(987P)、F41 黏附，LT 升高 cAMP、STa 升高 cGMP，造成分泌性下痢、脫水、酸中毒；腸道不發炎。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ec-pwd", sectionName: "離乳後下痢與水腫病",
    keywords: "離乳後下痢 postweaning diarrhea PWD 水腫病 edema disease F4 K88 F18 AEEC EPEC attaching effacing Stx2e Shiga toxin verotoxin globotetraosyl ceramide 胃黏膜下層 結腸繫膜 眼瞼 溶血",
    snippet: "離乳後母乳抗體消失使保育豬易感；PWD 多為 ETEC、也可為 AEEC，帶 F4 或 F18 線毛；水腫病由帶 F18 與 Stx2e 的溶血性 E. coli 引起，毒素傷害血管內皮，造成眼瞼、額頭、胃黏膜下層與結腸繫膜水腫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "ec-other", sectionName: "乳房炎與尿道感染",
    keywords: "乳房炎 mastitis 母豬 墊料 仔豬行為 尿道感染 UTI 腎盂腎炎 pyelonephritis type 1 fimbriae P fimbriae UPEC 犬坐",
    snippet: "母豬乳房炎與墊料污染有關，仔豬消瘦、到處吸吮是早期線索；母豬尿道感染為內源性上行感染，犬坐姿勢讓糞便進入陰道，UPEC 帶 type 1 與 P 線毛。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別 比較 APP Glässer 萎縮性鼻炎 多發性漿膜炎 NAD V因子 X因子 ETEC EPEC STEC 線毛 毒素 年齡",
    snippet: "呼吸道三病比較（APP、AR、Glässer）、培養需求比較（NAD、X 因子）、大腸桿菌各型比較（年齡、線毛、毒素、病變）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 歷屆試題 國考題 答案 APP 萎縮性鼻炎 Glässer 大腸桿菌 水腫病",
    snippet: "講義附的 52 題國考題（96–115 年），答案以老師紅框為準，依疾病分類並附理由。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "kaogu", sectionName: "期中考古題",
    keywords: "期中考 考古題 APP 致病機制 畫肺 新生仔豬下痢 外觀 剖檢 微生物 水腫病 Glässer 萎縮性鼻炎",
    snippet: "本講義範圍在期中考古出現過的題目：APP 致病機制問答、畫 APP 肺、新生仔豬大腸桿菌下痢三面向、水腫病、Glässer、AR 選擇題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 出題 期中考",
    snippet: "依講義強調內容與考古題推測的出題方向：APP 四階段與 Apx 表、口鼻泡沫血、NAD、AR 兩型、Glässer 多發性漿膜炎、ETEC 機轉、水腫病陷阱、UTI 線毛。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前速讀",
    snippet: "考前速讀 10 條：APP、Apx、AR 兩型、Glässer、ETEC、PWD、水腫病、UTI。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 6, weekTitle: "細菌性疾病 (I)",
    url: "大四上/豬病學/week06_細菌性疾病I.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 quiz 選擇題 是非題 臨床情境",
    snippet: "14 題練習題，含 3 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 豬丹毒 沙門氏菌 滲出性表皮炎 布氏桿菌 細菌性疾病 葉光勝",
    snippet: "四個病：豬丹毒（菱形疹、penicillin）、沙門氏菌（Choleraesuis 敗血、Typhimurium 腸炎、鈕扣狀潰瘍）、滲出性表皮炎（S. hyicus、剝落毒素、不癢）、布氏桿菌（B. suis、流產、睪丸炎、erythritol）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "se-agent", sectionName: "病因、公衛與流行病學",
    keywords: "豬丹毒 swine erysipelas Erysipelothrix rhusiopathiae 革蘭氏陽性 不運動 類丹毒 erysipeloid fish handler's disease whale finger pork finger 帶菌豬 扁桃腺 火雞 魚粉",
    snippet: "E. rhusiopathiae 為革蘭氏陽性、細長、無芽孢、不運動、兼性厭氧桿菌，易脫色；人畜共通（類丹毒），帶菌豬經糞便與口鼻分泌物散播，扁桃腺帶菌，火雞與豬帶菌率高，魚粉可能帶菌。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "se-clin", sectionName: "致病、臨床、病變與防治",
    keywords: "豬丹毒 致病機制 neuraminidase 莢膜 SpaA RspA 血管炎 血栓 急性 菱形疹 diamond skin 40-42 關節炎 pannus 疣狀心內膜炎 腎皮質出血 梗塞 penicillin 疫苗 bacterin 免疫計畫",
    snippet: "經口入扁桃腺或皮膚傷口；neuraminidase 與血管傷害、莢膜抗吞噬；急性高燒與菱形疹，慢性增殖性非化膿性關節炎與疣狀心內膜炎；腎皮質點狀出血；penicillin 首選，靠疫苗預防。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "sal-agent", sectionName: "病因、公衛與流行病學",
    keywords: "沙門氏菌 Salmonella Choleraesuis Typhimurium White-Kauffmann-Le Minor 血清型 2600 enterica bongori 非傷寒 NTS 食因性 帶菌豬 Heidelberg Agona Infantis 屠宰場 12-14 週 Dublin",
    snippet: "Salmonella 為革蘭氏陰性、不發酵乳糖的兼性細胞內桿菌，2,600 多個血清型；豬的病原以 Choleraesuis（豬適應、敗血）與 Typhimurium（宿主廣、腸結腸炎）為主；帶菌豬是最重要的感染源，也是屠宰場污染源頭。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "sal-clin", sectionName: "致病、臨床、病變、診斷與預防",
    keywords: "沙門氏菌 致病機制 SPI-1 SPI-2 type III secretion membrane ruffling spv 毒力質體 敗血型 紅耳朵 發紺 脾腫大 副傷寒小節 paratyphoid nodule 鈕扣狀潰瘍 button ulcer 壞死性結腸炎 MacConkey 無色菌落 活菌苗",
    snippet: "SPI-1 第三型分泌系統造成 membrane ruffling 侵入上皮，SPI-2 細胞內存活，spv 質體使擴散成敗血症；敗血型為耳翼四肢發紺、脾腫、肝副傷寒小節、肺水腫；腸炎型為黃色水樣下痢與結腸鈕扣狀潰瘍；MacConkey 無色菌落；活菌苗保護較好。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "ee", sectionName: "滲出性表皮炎（油脂豬病）",
    keywords: "滲出性表皮炎 exudative epidermitis greasy pig disease 油脂豬病 Staphylococcus hyicus 剝落毒素 exfoliative toxin ExhA ExhB ShetA 不癢 nonpruritic 外傷 剪牙 SSSS",
    snippet: "S. hyicus 為革蘭氏陽性球菌、成豬皮膚常在菌；外傷為前置因子；剝落毒素（ExhA–D、ShetA/B）使表皮分離；7 日齡到 10 週齡仔豬全身油脂樣滲出、不癢；早期抗菌藥治療，剪牙、去除粗糙地面預防。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "br", sectionName: "布氏桿菌症",
    keywords: "布氏桿菌 Brucella suis biovar 1 3 人畜共通 實驗室感染 erythritol 古柯二醇 urease VirB type IV 流產 不孕 睪丸炎 後軀麻痺 公豬 肉芽腫 椎間板 脊椎炎 檢測淘汰 無疫苗",
    snippet: "B. suis 為革蘭氏陰性小球桿菌，經消化道與配種傳染；urease 抗胃酸、低內毒性 LPS、VirB 第四型分泌系統細胞內存活、erythritol 使偏好生殖組織；流產、不孕、睪丸炎、後軀麻痺；公豬難恢復；無可靠疫苗，靠檢測淘汰與生物安全。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別 比較 豬丹毒 沙門氏菌 滲出性表皮炎 布氏桿菌 革蘭氏 人畜共通 疫苗 皮膚病變 發紺",
    snippet: "四個病的病原特性、人畜共通、皮膚病變、首選處置與疫苗比較；兩種沙門氏菌血清型比較。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 歷屆試題 答案 豬丹毒 沙門氏菌 滲出性表皮炎 布氏桿菌",
    snippet: "講義附的 53 題國考題（96–115 年），每題完整選項與逐選項詳解，答案以老師紅框為準。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "kaogu", sectionName: "期中考古題",
    keywords: "期中考 考古題 豬丹毒 沙門氏菌 滲出性表皮炎 布氏桿菌 penicillin membrane ruffling TLR4",
    snippet: "本講義範圍在期中考古出現過的題目：106、111 學年與合卷共 17 題，含完整選項與詳解。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 期中考",
    snippet: "依講義強調內容與考古題推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前速讀",
    snippet: "考前速讀 10 條。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 7, weekTitle: "細菌性疾病 (II)",
    url: "大四上/豬病學/week07_細菌性疾病II.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 quiz 臨床情境",
    snippet: "13 題練習題，含 3 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 PCVAD PCV2 PRRS PPV 輪狀病毒 rotavirus 疫苗 張家宜",
    snippet: "四個病毒病：PCV2（多因子、淋巴耗竭、PDNS）、PRRS（巨噬細胞、持續感染、快速演化）、PPV1（依懷孕天數的 SMEDI）、輪狀病毒（新生仔豬下痢、乳汁 IgA），加上豬用疫苗原則。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "pcv-virus", sectionName: "病毒、基因型與流行病學",
    keywords: "PCV PCV1 PCV2 PCV3 PCV4 Circoviridae Circovirus 環狀 DNA ORF1 Rep ORF2 capsid 次單位疫苗 genotype shift 2a 2b 2d 單一血清型 蝙蝠 水貂 台灣 PK-15 不活化",
    snippet: "PCV 四型：PCV1 不致病、PCV2 最重要（2a→2b 2003 年、2b→2d 2012 年基因型轉換）、PCV3 與蝙蝠環狀病毒相關、PCV4 與水貂相關；PCV2 為 1.7 kb 單股環狀 DNA、無封套、極耐熱耐酸，ORF2 衣殼蛋白為次單位疫苗抗原；台灣檢出率 PCV2 54.3%、PCV3 43.5%、PCV4 2.2%。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "pcv-path", sectionName: "傳播、致病、臨床與病變",
    keywords: "PCV2 傳播 口鼻 胎盤 初乳 精液 致病機制 多因子 免疫抑制 淋巴耗竭 巨噬細胞 PCV2-SD PMWS 消耗 黃疸 PCV2-RD SMEDI PDNS 8-18 週 紅紫色斑 腎 病變 共同感染 PRRS PPV 黴漿菌 CSF 疫苗",
    snippet: "PCV2 主要經口鼻傳播，可經胎盤、初乳、精液；PCV2-SD 是多因子疾病（免疫刺激、宿主、共同感染）；病毒在淋巴器官與肺的巨噬細胞複製，造成淋巴耗竭；PDNS 為 8–18 週齡後肢會陰紅紫色斑與腎病；病變與 PRRS 很像。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "pcv-dx", sectionName: "診斷、免疫與控制",
    keywords: "PCVAD 診斷 PCV2-SD 三條件 PCV2-RD 心肌炎 PDNS 壞死性血管炎 腎絲球腎炎 樣本 qPCR IHC ISH 口腔液 鑑別 PRRS 流感 CSF ASF 豬丹毒 免疫 IFA 中和抗體 疫苗 2006 PCV2a 同源株 人畜共通",
    snippet: "PCV2-SD 診斷三條件：生長遲緩消耗＋淋巴組織特徵病變＋病灶內中至大量 PCV2；PDNS 診斷不需驗到 PCV2；PCR 陽性不等於 PCVAD；IFA 抗體 7–14 天、中和抗體 21–35 天；商業疫苗自 2006 年、多以 PCV2a 為基礎、不保護 PCV3/4。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "prrs-virus", sectionName: "病毒、分型與傳播",
    keywords: "PRRS 藍耳病 mystery swine disease PRRSV Arteriviridae Betaarterivirus 有封套 正股 RNA GP5 M N ORF2-7 PRRSV-1 PRRSV-2 Lelystad VR-2332 HP-PRRS 2006 台灣 1991 2018 不活化 傳播 精液 人工授精 唾液 鼻分泌物 最低感染劑量",
    snippet: "PRRSV 屬 Arteriviridae，有封套 (+)ssRNA；GP5、M、N 為三大結構蛋白；PRRSV-1 歐洲、PRRSV-2 美洲亞洲，兩者全基因體相似度 50–70%；HP-PRRS 2006 年中國；台灣 PRRSV-2 1991 年、PRRSV-1 2018 年；經唾液、鼻分泌物、尿、糞、精液排毒，近距離接觸與移動感染豬是主要傳播。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "prrs-path", sectionName: "致病、臨床、病變與免疫",
    keywords: "PRRS 致病機制 巨噬細胞 PAMs PIMs 病毒血症 持續感染 扁桃腺 臨床症狀 保育豬 母豬 流產 死產 木乃伊 藍耳 馬病毒性動脈炎 病變 斑駁 不塌陷 間質性肺炎 非中和抗體 N 蛋白 中和抗體 GP5 epitope A B 共同感染 準種 quasispecies 演化",
    snippet: "PRRSV 標的細胞為巨噬細胞（PAMs、PIMs）；病毒血症 12–24 小時出現、約 4 週下降，扁桃腺持續數月；母豬生殖障礙、仔豬呼吸困難藍耳；肺斑駁不塌陷；非中和抗體（N）7–14 天、中和抗體（GP5）3–4 週；準種、演化約 10⁻² substitutions/site/year。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "prrs-dx", sectionName: "診斷、控制與疫苗",
    keywords: "PRRS 鑑別診斷 樣本 血清 RT-PCR BAL 精液 口腔液 MARC-145 ELISA 病毒中和 結果判讀 四大支柱 生物安全 清場 隔離 馴化 多點生產 早期隔離離乳 檢測淘汰 MLV 同源 異源",
    snippet: "樣本：血清 RT-PCR（急性）、肺扁桃腺淋巴結（持續）、BAL、精液、口腔液；病毒分離用 MARC-145；ELISA 與病毒中和；RT-PCR 與 ELISA 結果判讀表；控制四大支柱、引種隔離馴化、清場、多點生產、SEW、檢測淘汰；疫苗對同源株好、異源株不完全。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "ppv", sectionName: "豬小病毒感染症",
    keywords: "豬小病毒 PPV PPV1 Parvoviridae 單股 DNA SMEDI 木乃伊 透明帶 35 天 70 天 免疫勝任 返情 HI IF PCR 母源抗體 不活化疫苗 MLV 耐熱 過氧乙酸 醛類 次氯酸鈉 齧齒類 精液",
    snippet: "PPV1 為無封套 ssDNA、極耐環境；臨床病主要是懷孕母豬的 SMEDI：35 天前胚胎死亡吸收、35–70 天胎兒死亡木乃伊化、70 天後胎兒有免疫力；同窩正常仔豬與大小不一木乃伊胎高度懷疑；PCR 為主、IF 驗胎兒抗原、HI 驗抗體；配種前建立免疫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "rv-a", sectionName: "病毒、流行病學與臨床",
    keywords: "輪狀病毒 rotavirus RVA RVB RVC RVH Sedoreoviridae 分段 dsRNA 無封套 VP6 VP7 VP4 G 型 P 型 G9P[13] 氯 戊二醛 人畜共通 重組 reassortant 糞口 90 顆 空腸 迴腸 絨毛萎縮 吸收不良 黃色 水樣下痢 未消化乳汁",
    snippet: "RV 為無封套、分段 dsRNA；以 VP6 分種，RVA 以 G（VP7）與 P（VP4）分型；RVA 最普遍且人畜共通潛力最大、RVC 對新生仔豬重要；極耐環境，氯與戊二醛有效；90 顆病毒即可致病；感染空腸迴腸成熟腸細胞造成絨毛萎縮與吸收不良；潛伏期 1–4 天，黃到淡色水樣下痢。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "rv-b", sectionName: "診斷、免疫與控制",
    keywords: "輪狀病毒 鑑別 PEDV TGEV PDCoV ETEC C. perfringens Cystoisospora suis 樣本 RT-PCR 抗原 IHC ISH ELISA HI 免疫 VP7 VP4 IgA IgG 初乳 乳汁 早期離乳 交叉保護 疫苗 RVA 活毒 母豬分娩前 支持療法",
    snippet: "鑑別 PEDV、TGEV、PDCoV、ETEC、C. perfringens、球蟲；亞臨床常見，驗到 RV 不一定是下痢原因；RT-PCR 最常用；VP7 與 VP4 誘發中和抗體，腸道 IgA 是保護指標；IgG 來自初乳、IgA 持續來自乳汁；商業疫苗主要為 RVA，母豬分娩前接種；支持療法保溫補液。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "vacc", sectionName: "豬隻疫苗接種",
    keywords: "疫苗 vaccination 動物疫苗產業 豬用疫苗 接種原則 母源抗體 疫苗效力 冷鏈 停藥期 21 天 仔豬 成豬 PPV PRV PCV PRRS PED 流感 TGE 輪狀病毒",
    snippet: "疫苗目的是預防臨床病與減少傳播，不一定完全預防感染；依豬群健康、疾病風險與生產階段設計；考慮母源抗體與最高風險期；影響疫苗效力的宿主、疫苗病原與管理因子；教科書仔豬與成豬接種時程表。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別 比較 生殖障礙 SMEDI PCV2 PRRS PPV 日本腦炎 豬瘟 假性狂犬病 病毒特性 DNA RNA 封套 抗體時程 下痢",
    snippet: "本講義四病的病毒特性、標的細胞、抗體時程比較；生殖障礙病毒鑑別；仔豬下痢鑑別。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "kaogu", sectionName: "期中考古題",
    keywords: "期中考 考古題 PRRS 排毒 PPV 生殖障礙 實驗室診斷 2019 鄭益謙",
    snippet: "本講義範圍的期中考古：2019 年（鄭益謙老師授課時期）PRRS 複選 2 題、PPV 1 題、生殖障礙病毒與實驗室診斷問答 1 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 期中考 張家宜",
    snippet: "依講義底線與強調內容推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前速讀",
    snippet: "考前速讀 10 條。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 3, weekTitle: "豬病毒性疾病 (II)",
    url: "大四上/豬病學/week03_豬病毒性疾病II.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 quiz 臨床情境",
    snippet: "13 題練習題，含 3 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 豬流感 SIV IAV 豬流行性感冒 H1N1 H1N2 H3N2 混合容器 mixing vessel 反向人畜共通",
    snippet: "豬流感：IAV 有封套、分段 RNA 可重組；H1N1、H1N2、H3N2；急性呼吸道病、發病率高死亡率低；肺界線清楚的實質化、支氣管上皮壞死脫落；HI 為最常用血清學；死毒苗。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "agent", sectionName: "病毒與重要性",
    keywords: "豬流感 IAV Alphainfluenza Orthomyxoviridae 封套 8 片段 負股 RNA 重組 reassortment HA NA H1N1 H1N2 H3N2 1918 反向人畜共通 台灣 H1N2v",
    snippet: "IAV：Orthomyxoviridae、80–120 nm 有封套、8 段負股 ssRNA（可重組）、18 HA×11 NA；豬三大型別 H1N1、H1N2、H3N2；人傳豬遠比豬傳人頻繁；台灣曾有人感染 H1N2v 病例。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "cmt", sectionName: "乳房炎檢測方法：CMT 與其他（牛）",
    keywords: "CMT 加州乳房炎試驗 California Mastitis Test 體細胞數 SCC 檢乳杯 strip cup 熱像儀 CAMP試驗 乳汁培養 亞臨床 潛在性 乳房炎 反芻動物疾病學 國考",
    snippet: "CMT：界面活性劑溶解白血球釋出 DNA 凝集，凝集程度與體細胞數成正比，牧場現場最常用；附各種乳房炎檢測方法比較、判讀表與國考陷阱。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "gut", sectionName: "牛腸道病：機轉與病理名詞（ETEC、沙門氏菌、副結核）",
    keywords: "外毒素 內毒素 彌漫性 卡他性 出血性 纖維素性 壞死性 肉芽腫性 分泌性下痢 吸收不良 ETEC 腸毒素 氯離子 鈉離子 沙門氏菌 副結核 Johne MAP 迴腸 反芻動物疾病學 國考",
    snippet: "病理名詞白話（外毒素、內毒素、卡他性、纖維素性、肉芽腫性…）與 ETEC、沙門氏菌、副結核的好發、機轉、病變、糞便比較；附國考陷阱（111-2#51 鈉氯換位置）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "mixing", sectionName: "混合容器理論與可憐豬假說",
    keywords: "混合容器 mixing vessel 唾液酸 受體 α2,3 α2,6 禽 人 豬 呼吸道 分布 Mx 蛋白 MxA ANP32 ANP32A 複製 適應 大流行 反向人畜共通 可憐豬假說 poor pig 疫苗 養豬場人員 老師補充說明 190D 225D MxA-escape 適存度 fitness 2009 H1N1 重組 asymmetric dimer 106V 156S",
    snippet: "大流行流感需能感染人、致病、人傳人；禽人病毒的障礙為進入（受體）、免疫逃避（Mx）、複製（ANP32）；禽 HA 結合 α2,3、人與豬 HA 結合 α2,6；豬呼吸道同時有兩型受體但分布不同；可憐豬假說：豬受人類反向人畜共通感染的頻率高於人受豬傳染。老師補充說明：人也有 α2,3，單看受體不足以解釋混合容器；MxA 逃脫突變會拉低適存度；豬 ANP32A（106V、156S）支持禽 IAV 聚合酶。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "clin", sectionName: "傳播、致病、臨床、診斷與防治",
    keywords: "豬流感 傳播 氣膠 致病 上皮細胞 細胞激素 雙面刃 臨床症狀 發燒 咳嗽 發病率高死亡率低 肺病變 界線清楚 紫色 支氣管上皮壞死脫落 診斷 MDCK 雞胚蛋 RT-PCR HI 血清學 配對血清 疫苗 死毒苗 佐劑 母豬",
    snippet: "傳播：直接接觸與氣膠；病毒限於呼吸道上皮，複製↑→促發炎細胞激素↑→肺病變↑（雙面刃）；高發病率低死亡率；肺界線清楚紫色實質化；MDCK 與雞胚蛋分離、RT-PCR、HI；死毒苗兩劑間隔 2–4 週、母豬每年兩次追加。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 豬流感 消毒劑 封套 病變 混合容器 2009 H1N1",
    snippet: "講義附 3 題豬流感國考題（107–109 年），每題完整選項與詳解；答案依講義內容推得。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 豬流感",
    snippet: "豬流感出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬流行性感冒",
    url: "大四上/豬病學/week05_豬流行性感冒.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 豬流感",
    snippet: "6 題練習題含 1 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 豬病學 課程介紹 養豬產業 評量 期中考",
    snippet: "課程介紹：三位授課老師、16 週大綱、評量（出席 10%、期中 40%、動動腦 10%、期末 40%）、養豬產業數字、豬的一生（妊娠 114–115 天）、品種、台灣豬病防治史。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "course", sectionName: "課程大綱與評量",
    keywords: "課程大綱 週次 日期 授課老師 葉光勝 高啓霏 張家宜 評量 出席 期中考 期末考 動動腦 PBL 參考書 Diseases of Swine 12th",
    snippet: "16 週課程：病毒性疾病 (I–IV) 與細菌性疾病 (I–IV)、生產醫學、動動腦、營養與其他、寄生蟲與黴菌毒素；期中考第 8 週；參考書 Diseases of Swine 12th edition 2026。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "industry", sectionName: "養豬產業現況",
    keywords: "養豬產業 毛豬 豬肉消費 40 公斤 台灣養豬 場數 頭數 飼養規模 1000頭 71.7% 一貫場 種豬場 肉豬場 多點式生產",
    snippet: "台灣豬肉消費每人每年近 40 公斤；毛豬過去外匯 16 億美元；115 年 5 月 5,416 場 507.1 萬頭；千頭以上大場佔 28.2% 場數、71.7% 頭數；豬場型別（種豬、肉豬、一貫）與一點式、兩點式、三點式、多點式生產。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "life", sectionName: "豬的一生與生產階段",
    keywords: "豬的一生 妊娠 114 115 天 初情 7-8 月 哺乳 保育 肥育前期 肥育後期 上市體重 100 kg 台灣養豬發展 台糖 飼料 玉米 黃豆 麩皮 離胺酸",
    snippet: "豬的一生：女豬 7–8 月齡性成熟、妊娠 114–115 天（3 個月 3 週 3 天）、每年 2.2 窩、每窩平均 10 頭；哺乳 0–3–4 週、保育 4–12 週、肥育前期 12–20 週、後期 20–24 週、上市 100 kg；台灣養豬史與飼料。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "breed", sectionName: "台灣的豬種",
    keywords: "豬種 品種 桃園豬 台灣黑豬 頂雙溪 美濃 李宋豬 藍瑞斯 Landrace 約克夏 Yorkshire 大白豬 杜洛克 Duroc 漢布夏 Hampshire 母系 公系",
    snippet: "台灣 200 年前有養豬紀錄；客家人從廣東帶來三種中國土種豬育成桃園種、頂雙溪種、美濃種；進口藍瑞斯、約克夏（母系）與杜洛克、漢布夏（公系）；李宋豬為生醫研究動物模式。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "history", sectionName: "台灣豬病防治工作演進",
    keywords: "豬病防治 豬瘟 兔化豬瘟弱毒 LPC 李崇道 林再春 寺門 福馬林 日本腦炎 豬丹毒 假性狂犬病 口蹄疫 1997 撲殺 385 萬 PRRS 1990 PCV2 1996 PED 2014",
    snippet: "日治時期寺門市福馬林臟器疫苗；民國 41 年李崇道自菲律賓引進兔化豬瘟弱毒，9 年研發 LPC-China strain；1997 年竹北口蹄疫撲殺 385 萬頭、防疫費用 133 億；1990 PRRS、1996 PCV2、2014 PED。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "natexam", sectionName: "講義所附國考題",
    keywords: "國考 110 111 112 113 114 115 沙門氏菌 EPEC 巴氏桿菌 豬丹毒 豬鏈球菌",
    snippet: "講義附 6 題 110–115 年國考題（紅框為老師標的答案），每題完整選項與詳解；內容分屬細菌性疾病 (I)、(II)。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 課程介紹 豬的一生 品種",
    snippet: "本講義可能的出題方向：豬的一生數字、品種母系公系、豬病防治史。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "課程介紹與養豬產業",
    url: "大四上/豬病學/week01_課程介紹與養豬產業.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 豬的一生 品種",
    snippet: "6 題練習題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 細菌抗藥性 AMR 抗生素 六 R 原則 HPCIA 防疫一體 One Health 全基因體定序",
    snippet: "AMR：國家行動方案六大目標；六 R 原則；HPCIA（氟喹諾酮、第三四代頭孢、colistin、fosfomycin）不可預防性使用、不作第一線、禁當生長促進劑；謹慎使用四步驟；細菌四種獲得抗藥性機制；全基因體定序用於疫情溯源。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "basic", sectionName: "細菌抗藥性的基本知識",
    keywords: "抗藥性 AMR 定義 病原 抗微生物藥物 抗生素 交叉抗藥性 共生菌 惡性循環 接合 轉形 轉導 突變 R 質體 嗜菌體 弗萊明 處方",
    snippet: "AMR 指微生物對藥物產生抵抗；抗生素使用越頻繁抗藥越快；交叉抗藥性；細菌透過接合、轉形、轉導、突變獲得抗藥性；惡性循環；導致抗藥性的行為：使用量增加、無處方監管、經濟誘因、群體預防性用藥、用於病毒感染、錯誤觀念。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "plan", sectionName: "國家因應細菌抗藥性行動",
    keywords: "國家因應細菌抗藥性行動方案 2021 2025 六大目標 防疫一體 One Health WOAH 1954 防檢署 疾管署 WHO 全球行動計畫 陸生動物衛生法典 6.10",
    snippet: "世界各國以防疫一體發展國家型行動方案；台灣《國家因應細菌抗藥性行動方案（2021–2025）》六大目標；WOAH 法典第 6.10 章；國家級防疫一體抗生素抗藥性管理行動計畫（114–118 年）；聯合行動方案（115–119 年）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "rights", sectionName: "正確與合理使用抗生素六大原則",
    keywords: "六 R 原則 正確診斷 對象 藥物選擇 劑量與給藥方式 投藥天數 儲存與處理 峰濃度 谷濃度 治療濃度範圍 毒性濃度 最低有效濃度 WOAH CP8",
    snippet: "六 R：正確獸醫診斷、治療對象、藥物選擇、劑量與給藥方式、投藥天數、儲存與處理；藥物濃度要維持在治療範圍內，避免過高毒性或過低失效；過早中斷可能治療失敗、仍有篩選壓力。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "hpcia", sectionName: "HPCIA：人類醫療最關鍵的抗生素",
    keywords: "HPCIA CIA HIA IA WHO 氟喹諾酮 第三代 第四代 頭孢子素 Colistin Polymyxin Fosfomycin 優先因子 標準 C1 C2 WOAH 不預防性使用 不當第一線 標籤外使用 生長促進劑",
    snippet: "HPCIA（WHO 2024）：氟喹諾酮、第 3／4 代頭孢子素、Colistin（polymyxin）、Fosfomycin；需同時符合 C1、C2、PF1、PF2；WOAH 建議不預防性使用、不作第一線（作第二線時依細菌學結果）、標籤外使用受限、禁止作生長促進劑。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "prudent", sectionName: "謹慎使用抗生素於畜牧生產",
    keywords: "謹慎使用四步驟 衛生管理 疾病診斷 選用抗生素 資訊交流 投藥注意事項 非廣效 第一線 第二線 預防性投藥 多種抗生素 處方箋 停藥期 紀錄 藥敏試驗 紙錠擴散法 動物用藥品許可證 As little as possible",
    snippet: "四步驟：衛生管理預防、疾病診斷（病理、流行病學、採樣藥敏）、選用適當抗生素（9 點投藥注意事項）、資訊交流；處方箋應記載事項；使用紀錄；As little as possible, but as much as necessary。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "wgs", sectionName: "全基因體序列解析",
    keywords: "全基因體定序 WGS Sanger Illumina PacBio Nanopore 第一代 第二代 第三代 FASTQ NGS 親緣樹 SNP 沙門氏菌 Typhimurium 丹麥 瑞典 Dublin PFGE 疫情溯源",
    snippet: "WGS 用於抗藥性追蹤與疫情溯源：第一代（Sanger 金標準）、第二代（Illumina 資料量高）、第三代（長讀長）；FASTQ 四行格式；親緣樹演算法 ML、Bayesian MCC、MST；SNP 分析最適合疫情分型與追蹤。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 抗藥性 六 R HPCIA",
    snippet: "本活動沒有國考題，依講義內容推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 1, weekTitle: "細菌抗藥性",
    url: "大四上/豬病學/week01_細菌抗藥性.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 抗藥性 HPCIA 六 R",
    snippet: "7 題練習題含 1 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "abstract", sectionName: "總覽與出題特色",
    keywords: "期中考古 考古題 鄭益謙 葉光勝 張家宜 出題特色 配分 2019 2022 106 111 合卷",
    snippet: "五場期中考（鄭益謙 2019、2022、合卷；葉光勝 106、111 學年、合卷）的題型、配分、答案來源與出題習慣。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "z2019", sectionName: "鄭益謙 2019 複選",
    keywords: "2019 複選 豬瘟 CSF PRV 假性狂犬病 PRRS FMD 口蹄疫 SVD 豬流感 PEDV 日本腦炎 mixing vessel PPV Nipah ASF 非洲豬瘟 PSS",
    snippet: "2019 年鄭益謙老師複選 20 題，答案依考卷圈選並逐題放大核對。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "z2022", sectionName: "鄭益謙 2022 對照",
    keywords: "2022 111 學年 題幹正反對調 stamping out 同一組題目",
    snippet: "2022 年用 2019 年同一組題目、7 題題幹正反對調；對照表與反推答案。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "zessay", sectionName: "鄭益謙 問答題",
    keywords: "問答 口蹄疫 DIVA 豬瘟基因結構 E2 Erns 流產 實驗室診斷 mixing vessel TGE PRCV 加分題 FAT RT-PCR 日本 2018",
    snippet: "鄭益謙老師五個反覆出現的問答題與 2018 日本 CSF 加分題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "ye106", sectionName: "葉光勝 106 學年",
    keywords: "106 學年 葉光勝 桃園豬 APP 李崇道 LPC 沙門氏菌 梭菌 萎縮性鼻炎 豬丹毒 滲出性表皮炎 Glässer 布氏桿菌 Lawsonia 豬赤痢 Weil 初乳 IgG",
    snippet: "葉光勝老師 106 學年單選 30 題＋問答 4 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "yehj", sectionName: "葉光勝 合卷",
    keywords: "合卷 Part B 菱形疹 紅耳朵 油脂病 食因性肝病 鋅 泛酸 goose stepping 胃潰瘍 咬尾 C. novyi Type III",
    snippet: "葉光勝老師合卷單選 20 題＋問答 4 題（年份未標）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "ye111", sectionName: "葉光勝 111 學年",
    keywords: "111 學年 藍瑞斯 李宋豬 chocolate agar X factor 鉤端螺旋體 MAT 破傷風 fish handler 水腫病 眼瞼 畫 APP 肺",
    snippet: "葉光勝老師 111 學年單選 25 題＋問答 3 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "repeat", sectionName: "重複考點表",
    keywords: "重複考點 高頻 跨年",
    snippet: "同一考點在不同年份出現的位置，以及本站對應頁面。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中考古",
    url: "大四上/豬病學/期中考古.html",
    section: "trust", sectionName: "資料可信度",
    keywords: "待確認 答案來源 非官方",
    snippet: "答案來源與仍待確認的題目。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "abstract", sectionName: "怎麼用這一頁",
    keywords: "疾病統整表 總表 28 疾病 期中範圍",
    snippet: "期中範圍 28 個疾病的總表與反查表。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "a0", sectionName: "A0 人畜共通病原",
    keywords: "人畜共通 zoonosis 日本腦炎 E 型肝炎 豬流感 輪狀病毒 假性狂犬病 豬丹毒 類丹毒 沙門氏菌 布氏桿菌 B. suis 反向人畜共通 不是人畜共通 容易考混",
    snippet: "期中範圍的人畜共通病原：日本腦炎病毒、E 型肝炎病毒（基因型 3、4）、豬流行性感冒病毒、輪狀病毒 A 型、假性狂犬病病毒（尚無定論）；豬丹毒菌、沙門氏菌、豬布氏桿菌、支氣管敗血性波氏桿菌；含不是人畜共通的病原與容易考混的點。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "a1v", sectionName: "A1 病原與流行病學（病毒）",
    keywords: "病原 科屬 核酸 封套 宿主 人畜共通 傳播 ASF CSF JE HEV PCV2 PRRS PPV 輪狀 FMD SVD SVV 豬痘 假性狂犬病 PCMV TGE PED PHEV PDCoV SADS 豬流感",
    snippet: "20 個病毒病的病原、宿主、好發、傳播與致病關鍵。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "a1b", sectionName: "A1 病原與流行病學（細菌）",
    keywords: "APP 萎縮性鼻炎 Glässer 大腸桿菌 豬丹毒 沙門氏菌 滲出性表皮炎 布氏桿菌 革蘭氏 毒力因子",
    snippet: "8 個細菌病的病原、宿主、傳播與毒力因子。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "a2", sectionName: "A2 臨床與病變",
    keywords: "招牌症狀 肉眼病變 鏡檢 脾腫 鈕扣狀潰瘍 虎斑心 菱形疹 紅耳朵 木乃伊",
    snippet: "每個疾病的招牌症狀、肉眼與鏡檢病變。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "a3", sectionName: "A3 診斷與防治",
    keywords: "診斷 樣本 治療 疫苗 DIVA penicillin FAVNT gE NSP Erns",
    snippet: "確診方法、治療、疫苗與 DIVA。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "age", sectionName: "B 年齡層 × 疾病",
    keywords: "年齡 哺乳 保育 肥育 母豬 公豬 日齡 週齡",
    snippet: "依生產階段列出好發疾病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "key", sectionName: "C 關鍵字反查",
    keywords: "反查 線索 鑑別 菱形疹 玫瑰花環 犬坐 鈕扣狀潰瘍 chocolate agar",
    snippet: "從題幹線索反查疾病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "lab", sectionName: "D 細菌實驗室特徵",
    keywords: "革蘭氏 培養基 溶血 CAMP V 因子 X 因子 MacConkey chocolate agar",
    snippet: "細菌的染色、培養需求與菌落特徵。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "path", sectionName: "E 包涵體與特徵鏡檢",
    keywords: "包涵體 核內 細胞質內 巨細胞 非化膿性腦炎 絨毛萎縮",
    snippet: "包涵體位置與各病特徵鏡檢病變。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "num", sectionName: "F 數字速查",
    keywords: "潛伏期 死亡率 基因型 血清型 日齡 數字",
    snippet: "各疾病講義寫到的數字。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "疾病統整表",
    url: "大四上/豬病學/疾病統整表.html",
    section: "gut", sectionName: "G 腸道中英對照",
    keywords: "腸道 中英文 十二指腸 空腸 迴腸 盲腸 結腸 直腸 迴盲瓣 絨毛 腺窩 duodenum jejunum ileum cecum colon villus crypt",
    snippet: "腸道各段、小腸壁構造與常見病變詞的中英文對照。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "abstract", sectionName: "怎麼用這一頁",
    keywords: "張家宜 預測題 30 題 第 2 3 週 唯一經節肢動物傳播的 DNA 病毒 ASFV 必考",
    snippet: "張家宜老師範圍 30 題預測題：範圍、題目分配、唯一經節肢動物傳播的 DNA 病毒是 ASFV。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "asf", sectionName: "非洲豬瘟 Q1–Q5",
    keywords: "ASF 節肢動物 DNA 環境抵抗力 血球吸附 玫瑰花環 隔離 30 天 疫苗",
    snippet: "ASF 5 題：節肢動物傳播、環境抵抗力、致病、HAD、防控。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "csf", sectionName: "豬瘟 Q6–Q11",
    keywords: "CSF 免疫耐受 先天持續感染 脾梗塞 FAVNT Erns DIVA 台灣 2.1 3.4",
    snippet: "CSF 6 題：病毒、免疫耐受、病變、FAVNT、DIVA、台灣 CSF。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "jehe", sectionName: "日本腦炎與 E 型肝炎 Q12–Q16",
    keywords: "JE 增幅宿主 終端宿主 妊娠 60–70 天 HEV 基因型 3 4 人畜共通",
    snippet: "JE、HEV 5 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "pcv", sectionName: "PCVAD Q17–Q20",
    keywords: "PCV2 單股環狀 PDNS 診斷 基因型轉換 2d PCVAD 不含 PRRS",
    snippet: "PCVAD 4 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "prrs", sectionName: "PRRS Q21–Q25",
    keywords: "PRRSV 非中和抗體 中和抗體 RT-PCR ELISA 判讀 準種 非經口 精液",
    snippet: "PRRS 5 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "張家宜老師範圍 30 題",
    url: "大四上/豬病學/張家宜30題.html",
    section: "ppvrv", sectionName: "PPV 與輪狀病毒 Q26–Q30",
    keywords: "PPV SMEDI 35 70 天 木乃伊 輪狀 絨毛萎縮 RVA 人畜共通 90 顆",
    snippet: "PPV、輪狀病毒 5 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "abstract", sectionName: "怎麼用這一頁",
    keywords: "期中總複習 跨講義 鑑別 考古題 考試方向",
    snippet: "期中考 10/29（第 8 週）範圍第 1–7 週；本頁整理跨疾病鑑別表、DIVA 標記、防治策略與問答題骨架。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "virus", sectionName: "病毒總表",
    keywords: "病毒 核酸 DNA RNA 封套 科 ASF CSF JEV HEV PCV2 PRRSV PPV 輪狀 FMDV SVDV SVV SwPV IAV TGEV PEDV PHEV PDCoV",
    snippet: "各病毒的核酸型、有無封套、科別、標的與一句話特徵。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "ddx", sectionName: "跨病鑑別表",
    keywords: "鑑別 生殖障礙 SMEDI PRRS PPV PCV2 JEV 假性狂犬病 布氏桿菌 仔豬下痢 TGE PED 輪狀 ETEC 呼吸道 APP 流感 AR Glässer 皮膚 水疱 豬丹毒 滲出性表皮炎 沙門氏菌",
    snippet: "生殖障礙、仔豬下痢、呼吸道、水疱、皮膚與敗血的跨病鑑別表。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "diva", sectionName: "DIVA、疫苗與防治策略",
    keywords: "DIVA 標記 gE NSP 3A3B NS3 疫苗 母豬免疫 初乳 乳汁 IgA 反飼 配種前 分娩前 母源抗體干擾",
    snippet: "DIVA 配對（PR gE、FMD NSP、CSF NS3/E2）；各病疫苗時機與策略；母源免疫與反飼；疫苗無法完全阻止感染的病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "zoo", sectionName: "人畜共通與台灣大事記",
    keywords: "人畜共通 JEV HEV 豬丹毒 沙門氏菌 布氏桿菌 輪狀病毒 豬流感 台灣 口蹄疫 1997 豬瘟 PED 2014 PRRS 1990",
    snippet: "本期中範圍人畜共通病原清單與台灣豬病大事記。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "essay", sectionName: "問答題骨架",
    keywords: "問答題 致病機制 APP E. coli 新生仔豬下痢 TGE 混合容器 生殖障礙 實驗室診斷 DIVA 答題骨架",
    snippet: "考古問答題與可能問答題的答題骨架：APP 致病機制、E. coli 仔豬下痢、TGE 現今危害較低的原因、混合容器、生殖障礙病毒與診斷原理、DIVA。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "gap", sectionName: "不在本次範圍的疾病",
    keywords: "範圍外 期末 豬鏈球菌 梭菌 Lawsonia 豬赤痢 黴漿菌 鉤端螺旋體 PSS 豬應激症候群 Nipah 尼帕 Teschovirus 鐵士古",
    snippet: "考古題出現但屬期末（第 9–15 週）或目前講義沒有的疾病，列出供參考。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 8, weekTitle: "期中總複習",
    url: "大四上/豬病學/期中總複習.html",
    section: "quiz", sectionName: "綜合練習題",
    keywords: "綜合練習題 期中 跨章",
    snippet: "10 題跨章綜合練習題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 非洲豬瘟 ASF 古典豬瘟 CSF 日本腦炎 JEV E型肝炎 HEV 張家宜",
    snippet: "四個病毒病：ASF（DNA、唯一蜱傳、環境極穩定）、CSF（先天持續感染、台灣根除史）、JEV（豬為增幅宿主）、HEV（豬無症狀的人畜共通）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "intro", sectionName: "豬病的衝擊與總論",
    keywords: "豬病 衝擊 食品安全 35% 肉類 VanderWaal 野豬 生物多樣性 中國養豬",
    snippet: "豬病影響養豬業、食品安全與生物多樣性；豬肉佔全球肉類攝取超過 35%；各地區最重要的豬病原。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "asf-a", sectionName: "病毒、流行病學與環境抵抗力",
    keywords: "非洲豬瘟 ASF ASFV Asfarviridae Asfivirus 170-193 kb 唯一節肢動物傳播 DNA 病毒 24 基因型 基因型 I II 軟蜱 疣豬 野豬 環境抵抗力 18 個月 次氯酸鈉 pH 3.9 11.5 重組 亞洲 越南",
    snippet: "ASF 死亡率可達 100%；ASFV 為有封套 170–193 kb DNA 病毒、唯一節肢動物傳播的 DNA 病毒；24 個基因型；環境抵抗力極強（4°C 血液 18 個月）；次氯酸鈉、檸檬酸、部分碘與四級銨有效；70°C 30 分鐘。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "asf-b", sectionName: "傳播與致病機轉",
    keywords: "ASF 傳播 口鼻 餿水 豬肉製品 屍體 人車 污染物 軟蜱 Ornithodoros 經蛻皮 經卵 性 傳播循環 野豬 致病 單核球 巨噬細胞 扁桃腺 下頜淋巴結 病毒血症 4-8 天",
    snippet: "ASF 經口鼻直接接觸、餿水、污染物、軟蜱 Ornithodoros 叮咬與螫蠅機械傳播；軟蜱經蛻皮、經卵、性傳播，終生感染；致病標的是單核球與巨噬細胞；病毒血症 4–8 天起，缺乏完全中和抗體可持續數週至數月。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "asf-c", sectionName: "臨床症狀與病變",
    keywords: "ASF 臨床 潛伏期 4-19 天 最急性 急性 亞急性 慢性 41 發燒 發紺 出血 腹瀉 流產 死亡率 90-100 30-70 脾臟腫大 質脆 暗黑 淋巴結 腎皮質點狀出血 腎周水腫 慢性 皮膚壞死 肺實質化 乾酪性肺炎 纖維素性心包炎",
    snippet: "潛伏期 4–19 天（蜱咬 &lt;5 天）；最急性體溫 &gt;41°C 1–4 天死；急性 40–42°C、發紺、耳與側腹出血，死亡率 90–100%；亞急性 30–70%；慢性間歇低燒、消瘦、關節腫；病變為脾臟腫大質脆暗黑、淋巴結出血、腎皮質點狀出血。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "asf-d", sectionName: "鑑別診斷、診斷與防治",
    keywords: "ASF 鑑別診斷 CSF PRRS PCVAD 假性狂犬病 豬丹毒 沙門氏菌 放線桿菌 Glässer 診斷 病毒分離 血球吸附 HAD 玫瑰花環 PCR ELISA 免疫墨點 IFAT IPT 預防 隔離 30 天 餿水 消毒 疫苗 基因刪除 越南 菲律賓 印尼 野豬 重組 基因型 I II",
    snippet: "鑑別 CSF、急性 PRRS、PCVAD、PR、豬丹毒、沙門氏菌；診斷用初代白血球培養的血球吸附（玫瑰花環，只有 ASFV）、PCR、ELISA 篩檢與免疫墨點等確認；新購豬隔離 30 天；基因刪除減毒活疫苗最先進；越南 2022 首例；野豬管理；I／II 重組株不被基因型 II 疫苗保護。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "csf-a", sectionName: "病毒、流行病學與傳播",
    keywords: "古典豬瘟 CSF CSFV Pestivirus Orthopestivirus Pestiviridae 單一血清型 三個基因型 基因型 I II III 台灣 3.4 2.1 毒力 高 中 低 無毒 抵抗力 4°C 6 週 pH 5-10 氫氧化鈉 福馬林 傳播 口 直接 環境 飛沫 精液 胎盤 荷蘭 1997",
    snippet: "CSF 甲類傳染病；CSFV 有封套 RNA、Orthopestivirus、單一血清型三個基因型；毒力分高中低與疫苗株；4°C 存活 6 週、冷藏肉數月、冷凍肉數年；經口、直接接觸、環境、飛沫、精液與胎盤傳播；荷蘭 1997–98 撲殺 1200 萬頭。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "csf-b", sectionName: "臨床型式、病變與診斷",
    keywords: "CSF 致病 淋巴球減少 血小板減少 免疫抑制 內皮壞死 四種臨床型式 急性 慢性 先天持續感染 late-onset 免疫耐受 50-70 天 產後 病變 淋巴結周邊出血 脾臟梗塞 腎膀胱點狀出血 扁桃腺壞死 迴盲瓣潰瘍 鈕扣狀潰瘍 鑑別 ASF 德國 診斷 RT-PCR qRT-PCR FAVNT ELISA APPV BVDV 交叉反應",
    snippet: "CSF 四型：急性（高毒力、&gt;41°C、便秘後腹瀉、神經症狀）、慢性（低毒力、消瘦、2–3 個月死亡）、先天持續感染（母豬 50–70 天感染、免疫耐受、late-onset）、產後持續感染；病變為淋巴結周邊出血、脾梗塞、腎膀胱點狀出血、迴盲瓣與腸道鈕扣狀潰瘍；診斷 RT-PCR、qRT-PCR、FAVNT（金標準）、ELISA。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "csf-c", sectionName: "防治、DIVA 與台灣 CSF",
    keywords: "CSF 防治 疫苗 減毒活疫苗 次單位 DIVA 清淨區 撲殺 stamping out 地方流行 野豬 口服疫苗 日本 嵌合活疫苗 CP7_E2alf BVDV E2 Porcilis Pesti Erns ELISA 監測 台灣 LPC 3.4 2.1 2006 2023 停打",
    snippet: "防治三支柱：疫苗、監測、生物安全；減毒活疫苗提供完全保護；E2 次單位疫苗可 DIVA；清淨區撲殺；歐盟核准兩種 DIVA 疫苗；Erns ELISA 敏感度與特異度差、僅適合族群篩檢；台灣 1996 後田間株由 3.4 轉 2.1，LPC 疫苗對兩者都有保護，2006 年後無病毒，2023 年停打疫苗。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "jev", sectionName: "日本腦炎 Japanese Encephalitis",
    keywords: "日本腦炎 JEV Flaviviridae Orthoflavivirus 蚊子 Culex 豬 增幅宿主 終端宿主 人 馬 基因型 I III 五個 鷺 水鳥 公共衛生 兒童 75% 病毒血症 2-4 天 母豬 60-70 天 生殖障礙 流產 木乃伊 死產 睪丸炎 腦水腫 小腦發育不全 髓鞘 非化膿性腦炎 血管周圍袖套 鑑別 配對血清 2-4 週 交叉中和 疫苗 減毒 不活化 蚊子管理",
    snippet: "JEV 為蚊媒 Flaviviridae；豬是增幅宿主（病毒血症 2–4 天足以感染蚊子）、人與馬是終端宿主；妊娠 60–70 天前感染才造成生殖障礙；公豬睪丸腫脹暫時不孕；仔豬腦水腫、小腦發育不全；非化膿性腦炎；基因型 I 取代 III；疫苗與蚊子控制。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "hev", sectionName: "E 型肝炎 Hepatitis E",
    keywords: "E 型肝炎 HEV Hepeviridae 基因型 1-8 HEV-3 HEV-4 人畜共通 豬肝 24% 豬農 29.5% 3.5 倍 無症狀 糞口 2-3 月齡 母源抗體 7-9 週 肝淋巴漿細胞性肝炎 PCR ELISA 衣殼 煮熟 疫苗 中國",
    snippet: "HEV 為 Hepeviridae、(+)ssRNA 約 7.2 kb；8 個基因型，HEV-3、4 感染人與豬（人畜共通）；豬幾乎無症狀但顯微肝炎；豬肝 HEV RNA 陽性率 24%；豬農抗體 29.5% 為一般人 3.5 倍；糞口傳播；2–3 月齡母源抗體下降時感染；煮熟可不活化；人用疫苗僅中國。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "compare", sectionName: "ASF vs CSF 比較",
    keywords: "ASF CSF 比較 DNA RNA 蜱 脾臟 腫大 梗塞 鈕扣狀潰瘍 血球吸附 疫苗 台灣",
    snippet: "ASF vs CSF：病毒、傳播、脾臟病變、診斷、疫苗與台灣狀況。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "kaogu", sectionName: "期中考古題",
    keywords: "期中考 考古題 2019 鄭益謙 豬瘟 CSF 假性狂犬病 口蹄疫 豬流感 PEDV 日本腦炎 非洲豬瘟 複選",
    snippet: "2019 年期中考（鄭益謙老師）與本週相關的複選題（豬瘟 3 題、PR 2 題、ASF 1 題、水疱病與流感等）與問答題；答案依考卷藍筆圈選。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 張家宜 ASF CSF JEV HEV",
    snippet: "依講義底線與強調內容、考古題推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前速讀",
    snippet: "考前速讀 10 條。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 2, weekTitle: "豬病毒性疾病 (I)",
    url: "大四上/豬病學/week02_豬病毒性疾病I.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 quiz ASF CSF JEV HEV 臨床情境",
    snippet: "13 題練習題，含 3 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 冠狀病毒 TGE PRCV PED PHEV PDCoV SADS 豬傳染性胃腸炎 豬流行性下痢 絨毛萎縮 乳汁免疫",
    snippet: "六種豬冠狀病毒：TGEV 與 PEDV（alphacoronavirus，仔豬水樣下痢、小腸絨毛萎縮）、PRCV（TGEV 刪除變異株、呼吸道）、PHEV（betacoronavirus，嘔吐衰弱病與腦脊髓炎）、PDCoV（delta）、SADS-CoV（alpha，與蝙蝠 HKU2 相似）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "cov-gen", sectionName: "冠狀病毒的共同特性",
    keywords: "冠狀病毒 Coronaviridae 封套 S E M N 蛋白 次基因體 RNA 讀框移位 −1 ORF1a ORF1b 親緣樹 alpha beta gamma delta N 蛋白 交叉反應 蝙蝠",
    snippet: "冠狀病毒有封套約 100 nm，S 蛋白受體結合、膜融合、誘發中和抗體；E、M、N 各有功能；複製有 3' 巢式次基因體 RNA 與 −1 核糖體讀框移位；豬冠狀病毒分屬 alpha（TGEV、PRCV、PEDV、SADS）、beta（PHEV）、delta（PDCoV）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "tge-a", sectionName: "病原、流行病學與致病",
    keywords: "TGE PRCV 傳染性胃腸炎 豬呼吸道冠狀病毒 S 蛋白 N 端刪除 227 胺基酸 胺基肽酶 N pAPN 嗜性 流行性 地方性 冬季 帶原 狗 貓 狐狸 椋鳥 絨毛萎縮 吸收不良 酸中毒 高血鉀 肺泡巨噬細胞 乳腺",
    snippet: "TGEV 與 PRCV 同為 alphacoronavirus，PRCV 是 S 蛋白 N 端刪除 227 aa 的自然變異株、嗜性由腸道轉呼吸道；TGE 冬季流行、流行性 vs 地方性；糞便為主排毒 2–8 週；致病為空腸腸細胞壞死造成吸收不良；仔豬脫水、酸中毒、高血鉀致心臟功能不全。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "tge-b", sectionName: "臨床、病變、診斷、免疫與防治",
    keywords: "TGE 臨床 潛伏期 18 小時 3 天 嘔吐 黃色水樣下痢 7 日齡 2-7 天 3 週齡 發育不良 地方性 PRCV 亞臨床 咳嗽 腹式呼吸 病變 胃凝乳 腸壁透明 乳糜管 絨毛萎縮 鱗狀化生 腺窩延長 肺實質化 II 型肺泡細胞 診斷 糞便 IEM 分離 PK15 ST 阻斷 ELISA 免疫 sIgA 腸乳腺軸 BALT 預防 反飼 疫苗",
    snippet: "流行性 TGE 潛伏 18 小時–3 天，嘔吐與黃色水樣下痢，7 日齡內 2–7 天死亡；病變限消化道：腸壁薄透明、乳糜管無乳糜、絨毛萎縮；PRCV 亞臨床呼吸道；診斷用阻斷 ELISA 區分；sIgA 與腸乳腺軸；母豬產前依日期反飼或隔離。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "ped", sectionName: "PED：病原到防治與台灣病例",
    keywords: "PED PEDV 豬流行性下痢 CV777 非 S INDEL G1 G2 新生仔豬 絨毛更新 腸幹細胞 先天免疫 水樣下痢 絨毛萎縮 診斷 Vero 胰蛋白酶 sIgA 腸乳腺軸 疫苗 反飼 張文發 2014 哺乳豬 RT-PCR 691 bp TGEV 886 bp 大腸桿菌 藥敏",
    snippet: "PEDV 為 alphacoronavirus，經糞口感染小腸腸細胞造成吸收不良性下痢；新生仔豬比離乳豬易感（絨毛更新 5–7 天 vs 2–3 天）；病變限小腸；sIgA 腸乳腺軸；2010 年起中國高致病非 S-INDEL 株；台灣 2014 病例 10 日齡、發病率 23%、死亡率 50%、RT-PCR 691 bp。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "phev", sectionName: "血球凝集腦脊髓炎病毒（嘔吐衰弱病）",
    keywords: "PHEV 血球凝集腦脊髓炎 嘔吐衰弱病 vomiting wasting disease Betacoronavirus 嗜神經 三叉神經節 迷走神經 腸神經叢 3-4 週齡 母源抗體 無疫苗",
    snippet: "pHEV 為 Betacoronavirus，嗜神經；3–4 週齡前口鼻感染且母豬無抗體才發病；經鼻黏膜→扁桃腺→三叉神經節或迷走神經或腸神經叢進入 CNS；嘔吐衰弱病與急性腦脊髓炎；無疫苗，讓母豬先感染獲免疫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "pdcov", sectionName: "PDCoV 與 SADS-CoV",
    keywords: "PDCoV SADS-CoV deltacoronavirus 新興 重組 禽戴爾他冠狀病毒 蝙蝠 HKU2 2017 中國 糞口 宿主範圍廣 人畜共通 海地兒童",
    snippet: "PDCoV 為新興腸道病，源自禽 deltacoronavirus 重組，症狀與 TGE、PED 類似但較輕，宿主廣、散播較 PED 慢，診斷免疫防治與 TGEV、PEDV 類似；SADS-CoV 為 alphacoronavirus，2017 年中國南方首次偵測，與蝙蝠 CoV HKU2 &gt;95% 相似，糞口傳播，宿主廣。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別 比較 TGE PED PRCV PHEV 輪狀病毒 ETEC 仔豬下痢 絨毛萎縮 冠狀病毒 屬",
    snippet: "TGE vs PED vs 輪狀病毒 vs ETEC 的鑑別；六種冠狀病毒的屬與嗜性比較。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 TGE PRCV PED PHEV 冠狀病毒 歷屆試題",
    snippet: "講義附 17 題冠狀病毒國考題（106–114 年），每題完整選項與詳解；答案依講義內容推得，少數題證據不足處在詳解註明。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 冠狀病毒 TGE PED PRCV",
    snippet: "依講義強調與國考題推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 5, weekTitle: "豬冠狀病毒病",
    url: "大四上/豬病學/week05_豬冠狀病毒病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 冠狀病毒 TGE PED 臨床情境",
    snippet: "8 題練習題，含 2 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 口蹄疫 FMD 豬水疱病 SVD 矽尼卡谷 SVV 水疱性疾病 鑑別 DIVA Picornaviridae 7 血清型 老虎心",
    snippet: "小 RNA 病毒科三種豬水疱性疾病：口蹄疫（7 血清型、豬是增幅者、牛帶毒最久、NSP DIVA、虎斑心）、豬水疱病（腸病毒屬、單一血清型）、矽尼卡谷病毒（新興、台灣 2012 首例）；豬的水疱病變在確診前一律視為 FMD。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "fmd-a", sectionName: "口蹄疫：病毒、流行病學與傳播",
    keywords: "口蹄疫 FMD FMDV Aphthovirus Picornaviridae 7 血清型 A O C SAT1 SAT2 SAT3 Asia 1 偶蹄類 增幅者 amplifier 指示者 維持者 帶毒 O/Taiwan/97 O/Taiwan/99 氣膠 餿水 pH 7-8 堆肥",
    snippet: "FMDV：Aphthovirus、無封套二十面體、ssRNA(+) 約 8.3 kb、7 血清型無交叉保護；豬增幅者（氣膠排毒最多、持續&lt;28 天）、牛指示者（最低感染劑量最低、帶毒數年）、羊維持者；經直接接觸、餿水、氣膠（&lt;20 km）、污染人車傳播；pH 7–8 與低溫穩定。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "fmd-path", sectionName: "口蹄疫：致病、臨床與病變",
    keywords: "口蹄疫 致病 咽黏膜 淋巴結 病毒血症 受體 整合素 αvβ3 αvβ6 VP1 硫酸乙醯肝素 潛伏期 臨床症狀 水疱 流涎 跛行 發病率 100% 死亡率低 病變 棘層 氣球樣變性 虎斑心 心肌炎 老虎心 亞臨床 持續感染 鑑別 水疱性口炎 水疱疹 豬水疱病 矽尼卡谷",
    snippet: "FMDV 經咽黏膜（豬口咽）複製→淋巴結→病毒血症→次級部位；受體整合素 αvβ3/αvβ6（VP1）；潛伏期短於排毒前；發病率可達 100%、死亡率低；水疱病變為棘層角質細胞氣球樣變性；仔豬心肌炎虎斑心；持續帶毒主要在反芻動物。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "fmd-dx", sectionName: "口蹄疫：診斷、DIVA、防治與疫苗",
    keywords: "口蹄疫 鑑別診斷 水疱性口炎 水疱疹 豬水疱病 矽尼卡谷 實驗室診斷 BSL-3 BHK-21 ELISA RT-PCR 血清學 NSP 3A3B DIVA 撲殺 移動管制 疫苗 不活化 4-6 個月 母源抗體 日本 2010 英國 2001 台灣根除",
    snippet: "水疱性疾病病灶無法區分，必須視為 FMD；病毒檢測用水疱材料（BHK-21、LFBK-αVβ6、IB-RS-2 細胞、ELISA、RT-PCR）BSL-3；血清學用 NSP 抗體區分感染與疫苗（DIVA）；防治撲殺、移動管制、生物安全；疫苗不阻止初次感染、僅減少排毒、保護 4–6 個月。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "svd", sectionName: "豬水疱病（SVD）",
    keywords: "豬水疱病 SVD SVDV Enterovirus 單一血清型 義大利 1966 腸病毒 非人畜共通 台灣 1997 延誤通報 圈欄病 pen disease 氫氧化鈉 無疫苗 撲殺 潛伏期 排毒 48 小時",
    snippet: "SVD：Enterovirus、無封套 30–32 nm、單一血清型（4 抗原變異）、只感染豬；症狀像 FMD 但輕很多；排毒早於症狀 48 小時；環境極穩定只有 1% NaOH 能有效不活化；無疫苗，靠衛生、禁餿水、監測與撲殺感染與接觸豬。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "svv", sectionName: "矽尼卡谷病毒感染症（SVV）",
    keywords: "矽尼卡谷病毒 SVV Senecavirus A 新興 PER.C6 溶瘤 ANTXR1 炭疽毒素受體 水疱 台灣 2012 花蓮 2018 台南 鼠 單一血清型 無疫苗",
    snippet: "SVV（Senecavirus A）：新興豬水疱性疾病，2002 年作為細胞培養污染物發現；Senecavirus 屬、單一血清型 SVV-1、只感染豬；受體 ANTXR1；臨床與 FMD 無法區分；台灣 2012 年花蓮首例（血清學與 PCR 對 FMD、SVD、VS、VES 皆陰性、序列相似 98%）；無疫苗，靠生物安全與監測。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 口蹄疫 水疱性疾病 豬水疱病 歷屆試題 NSP DIVA",
    snippet: "講義附 12 題小 RNA 病毒科疾病國考題（109–113 年），每題完整選項與詳解；答案依講義內容推得。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 口蹄疫 水疱性疾病",
    snippet: "依講義強調與國考題推測的出題方向。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "小 RNA 病毒科疾病",
    url: "大四上/豬病學/week04_小RNA病毒科疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 口蹄疫 SVD SVV 臨床情境",
    snippet: "8 題練習題，含 2 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "重點摘要 豬痘 swinepox SwPV 豬蝨 嗜酸性質內包涵體 水腫變性 角質細胞",
    snippet: "豬痘：急性、輕微、多自行痊癒的皮膚病；豬蝨叮咬傳播；棘層角質細胞水腫變性與嗜酸性質內包涵體；發病率高死亡率低、非人畜共通、無疫苗。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "agent", sectionName: "病毒、流行病學與致病",
    keywords: "豬痘 SwPV Suipoxvirus Chordopoxvirinae 磚塊狀 封套 線狀 dsDNA 146 kb MV EV 環境抵抗 豬蝨 Haematopinus suis 螫蠅 蚊子 垂直傳播 角質細胞 棘層 細胞質複製 不人畜共通 痘瘡病毒",
    snippet: "SwPV：Suipoxvirus、240–310 nm 磚塊狀有封套、146 kb dsDNA、基因穩定；MV 抗性高、EV 脆弱；豬為唯一自然宿主；豬蝨叮咬傳播；經皮膚破損進入、在棘層角質細胞細胞質複製。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "clin", sectionName: "臨床、病變、診斷與防治",
    keywords: "豬痘 臨床症狀 斑疹 丘疹 水疱 臍窩狀 膿疱 結痂 先天感染 死產 病變 水腫變性 棘層 嗜酸性質內包涵體 診斷 電顯 組織病理 鑑別 牛痘 FMD SVD SVV 水疱疹 水疱性口炎 病毒分離 PK15 中和抗體 抗生素 無疫苗 外寄生蟲",
    snippet: "症狀依年齡；斑疹丘疹水疱臍窩狀膿疱結痂；發病率高死亡率低；先天感染死產或新生仔豬死亡；病理為棘層角質細胞水腫變性與嗜酸性質內包涵體；鑑別牛痘與水疱性疾病；無疫苗，靠衛生與外寄生蟲控制。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "natexam", sectionName: "講義所附歷屆國考題",
    keywords: "國考 豬痘 歷屆試題",
    snippet: "講義附 5 題豬痘國考題（103–112 年），每題完整選項與詳解；答案依講義內容推得。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 豬痘",
    snippet: "豬痘出題方向：宿主、媒介、致病機轉、病變與包涵體、防治。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 4, weekTitle: "豬痘",
    url: "大四上/豬病學/week04_豬痘.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 豬痘",
    snippet: "6 題練習題，含 1 題臨床情境題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "overview", sectionName: "怎麼用這頁",
    keywords: "期末國考 國考題 418 題 六科 傳染 病理 公衛 藥理 普通疾病 實驗診斷 詳解",
    snippet: "期末 5 份講義的六科歷屆國考題 418 題，依講義分章、逐選項詳解。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "practice", sectionName: "條件練習（混合抽題）",
    keywords: "條件練習 混合抽題 錯題 近五年",
    snippet: "勾章節、年份、題數混合抽題，答錯記在瀏覽器。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w9", sectionName: "細菌性疾病 III",
    keywords: "黴漿菌 梭菌 鉤端螺旋體 豬赤痢 國考",
    snippet: "黴漿菌、梭菌、鉤端螺旋體、豬赤痢的國考題 108 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w10", sectionName: "細菌性疾病 IV",
    keywords: "增生性腸病 Lawsonia 鏈球菌 S. suis 類鼻疽 耶氏菌 彎曲桿菌 國考",
    snippet: "增生性腸病、鏈球菌、其他細菌的國考題 67 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w11", sectionName: "豬隻生產醫學",
    keywords: "初乳 免疫球蛋白 去勢 國考",
    snippet: "初乳、免疫球蛋白、去勢的國考題 7 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w14", sectionName: "營養與其他原因疾病",
    keywords: "咬尾 胃潰瘍 碘 鐵 鋅 角化不全 維生素E 硒 桑葚心 食因性肝病 食鹽中毒 國考",
    snippet: "行為、胃潰瘍、礦物質、維生素、食鹽中毒的國考題 85 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w15", sectionName: "寄生蟲、黴菌與黴菌毒素",
    keywords: "球蟲 弓蟲 疥癬 腎蟲 蛔蟲 乳斑肝 黃麴毒素 赭麴毒素 麥角 zearalenone 國考",
    snippet: "寄生蟲、黴菌病、黴菌毒素的國考題 127 題。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/豬病學/期末國考.html",
    section: "w99", sectionName: "延伸：今年講義沒教的相關題",
    keywords: "豬緊迫症候群 PSS halothane 旋毛蟲 豬肉囊蟲 鞭蟲 國考",
    snippet: "講義沒教但常考的豬題 24 題。"
  },
  {
    subject: "獸醫病理學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫病理學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫病理學 97-115 年 計時 匯出 匯入 做題紀錄 物種篩選",
    snippet: "專技高考獸醫病理學 97–115 年 2560 題：整份試卷計時作答、依物種／年份／作答狀態篩選練習，答錯自動收進錯題本；看圖題附原卷截圖。"
  },
  {
    subject: "獸醫藥理學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫藥理學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫藥理學 97-115 年 計時 匯出 匯入 做題紀錄 物種篩選",
    snippet: "專技高考獸醫藥理學 97–115 年 2560 題：整份試卷計時作答、依物種／年份／作答狀態篩選練習，答錯自動收進錯題本；看圖題附原卷截圖。"
  },
  {
    subject: "獸醫實驗診斷學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫實驗診斷學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫實驗診斷學 97-115 年 計時 匯出 匯入 做題紀錄 物種篩選",
    snippet: "專技高考獸醫實驗診斷學 97–115 年 2560 題：整份試卷計時作答、依物種／年份／作答狀態篩選練習，答錯自動收進錯題本；看圖題附原卷截圖。"
  },
  {
    subject: "獸醫普通疾病學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫普通疾病學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫普通疾病學 97-115 年 計時 匯出 匯入 做題紀錄 物種篩選",
    snippet: "專技高考獸醫普通疾病學 97–115 年 2560 題：整份試卷計時作答、依物種／年份／作答狀態篩選練習，答錯自動收進錯題本；看圖題附原卷截圖。"
  },
  {
    subject: "獸醫公共衛生學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫公共衛生學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫公共衛生學 97-115 年 計時 匯出 匯入 做題紀錄 物種篩選",
    snippet: "專技高考獸醫公共衛生學 97–115 年 2560 題：整份試卷計時作答、依物種／年份／作答狀態篩選練習，答錯自動收進錯題本；看圖題附原卷截圖。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "歷屆試題練習（依章節讀／整份試卷／練習與錯題本）",
    url: "國考/練習/index.html?s=獸醫傳染病學&m=practice",
    section: "", sectionName: "練習與錯題本",
    keywords: "國考 練習 錯題本 模擬考 整份試卷 歷屆試題 題庫 專技高考 獸醫傳染病學 97-115 年 計時 匯出 匯入 做題紀錄",
    snippet: "專技高考獸醫傳染病學 97–115 年 2560 題：依章節讀、整份試卷計時作答、依動物／病原／物種／系統／題型／通報篩選練習，答錯自動收進錯題本。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s0", sectionName: "豬瘟（Classical Swine Fever, CSF）與非洲豬瘟（ASF）",
    keywords: "豬瘟 Classical Swine Fever  CSF 與非洲豬瘟 ASF  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬瘟（Classical Swine Fever, CSF）與非洲豬瘟（ASF）：專技高考獸醫傳染病學歷屆國考題 33 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s1", sectionName: "豬生殖與呼吸綜合症（PRRS）",
    keywords: "豬生殖與呼吸綜合症 PRRS  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬生殖與呼吸綜合症（PRRS）：專技高考獸醫傳染病學歷屆國考題 18 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s2", sectionName: "假性狂犬病（Pseudorabies）",
    keywords: "假性狂犬病 Pseudorabies  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "假性狂犬病（Pseudorabies）：專技高考獸醫傳染病學歷屆國考題 10 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s3", sectionName: "豬流行性下痢（PED）／傳染性胃腸炎（TGE）／豬冠狀病毒",
    keywords: "豬流行性下痢 PED  傳染性胃腸炎 TGE  豬冠狀病毒 國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬流行性下痢（PED）／傳染性胃腸炎（TGE）／豬冠狀病毒：專技高考獸醫傳染病學歷屆國考題 28 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s4", sectionName: "豬圓環病毒（PCV）／豬細小病毒／其他豬病毒",
    keywords: "豬圓環病毒 PCV  豬細小病毒 其他豬病毒 國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬圓環病毒（PCV）／豬細小病毒／其他豬病毒：專技高考獸醫傳染病學歷屆國考題 42 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s5", sectionName: "豬細菌性呼吸道疾病（胸膜肺炎、氣喘病、萎縮性鼻炎、格拉瑟氏病）",
    keywords: "豬細菌性呼吸道疾病 胸膜肺炎、氣喘病、萎縮性鼻炎、格拉瑟氏病  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬細菌性呼吸道疾病（胸膜肺炎、氣喘病、萎縮性鼻炎、格拉瑟氏病）：專技高考獸醫傳染病學歷屆國考題 53 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s6", sectionName: "豬細菌性消化道／全身性疾病（大腸桿菌、沙門氏菌、增生性腸病、豬痢疾、丹毒、鏈球菌）",
    keywords: "豬細菌性消化道 全身性疾病 大腸桿菌、沙門氏菌、增生性腸病、豬痢疾、丹毒、鏈球菌  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬細菌性消化道／全身性疾病（大腸桿菌、沙門氏菌、增生性腸病、豬痢疾、丹毒、鏈球菌）：專技高考獸醫傳染病學歷屆國考題 95 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s7", sectionName: "豬寄生蟲與人畜共通（旋毛蟲、有鉤絛蟲等）",
    keywords: "豬寄生蟲與人畜共通 旋毛蟲、有鉤絛蟲等  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "豬寄生蟲與人畜共通（旋毛蟲、有鉤絛蟲等）：專技高考獸醫傳染病學歷屆國考題 35 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s8", sectionName: "其他（題幹提及但未歸入上列疾病）",
    keywords: "其他 題幹提及但未歸入上列疾病  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "其他（題幹提及但未歸入上列疾病）：專技高考獸醫傳染病學歷屆國考題 182 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "豬病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/豬病學統整.html",
    section: "s9", sectionName: "選項提及豬（較不確定，111 題）",
    keywords: "選項提及豬 較不確定 111 題  國考題 歷屆 專技高考 獸醫傳染病學 詳解 豬病學",
    snippet: "選項提及豬（較不確定，111 題）：專技高考獸醫傳染病學歷屆國考題 111 題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s0", sectionName: "禽流感（Avian Influenza, AI）",
    keywords: "禽流感 Avian Influenza, AI  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "禽流感（Avian Influenza, AI）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s1", sectionName: "禽痘與禽間質肺炎病毒（Pox／aMPV）",
    keywords: "禽痘與禽間質肺炎病毒 Pox aMPV  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "禽痘與禽間質肺炎病毒（Pox／aMPV）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s2", sectionName: "新城病（Newcastle Disease, ND）",
    keywords: "新城病 Newcastle Disease, ND  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "新城病（Newcastle Disease, ND）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s3", sectionName: "傳染性支氣管炎（Infectious Bronchitis, IB）",
    keywords: "傳染性支氣管炎 Infectious Bronchitis, IB  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "傳染性支氣管炎（Infectious Bronchitis, IB）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s4", sectionName: "傳染性喉頭氣管炎（Infectious Laryngotracheitis, ILT）",
    keywords: "傳染性喉頭氣管炎 Infectious Laryngotracheitis, ILT  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "傳染性喉頭氣管炎（Infectious Laryngotracheitis, ILT）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s5", sectionName: "馬立克病（Marek's Disease, MD）",
    keywords: "馬立克病 Marek's Disease, MD  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "馬立克病（Marek's Disease, MD）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s6", sectionName: "禽白血病與網狀內皮增生症（ALV／REV）",
    keywords: "禽白血病與網狀內皮增生症 ALV REV  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "禽白血病與網狀內皮增生症（ALV／REV）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s7", sectionName: "傳染性華氏囊病（IBD）與雞傳染性貧血（CIA）",
    keywords: "傳染性華氏囊病 IBD 與雞傳染性貧血 CIA  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "傳染性華氏囊病（IBD）與雞傳染性貧血（CIA）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s8", sectionName: "呼腸孤病毒、腺病毒、禽腦脊髓炎（Reo／Adeno／AE）",
    keywords: "呼腸孤病毒 腺病毒 禽腦脊髓炎 Reo Adeno AE  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "呼腸孤病毒、腺病毒、禽腦脊髓炎（Reo／Adeno／AE）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s9", sectionName: "水禽病毒病（鴨病毒性肝炎、鴨瘟、鵝／番鴨小病毒等）",
    keywords: "水禽病毒病 鴨病毒性肝炎 鴨瘟 鵝 番鴨小病毒等  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "水禽病毒病（鴨病毒性肝炎、鴨瘟、鵝／番鴨小病毒等）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s10", sectionName: "寵物鳥疾病（PBFD、多瘤病毒、PDD、鸚鵡熱等）",
    keywords: "寵物鳥疾病 PBFD 多瘤病毒 PDD 鸚鵡熱等  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "寵物鳥疾病（PBFD、多瘤病毒、PDD、鸚鵡熱等）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s11", sectionName: "其他禽病毒（星狀病毒、輪狀病毒、火雞腸炎等）",
    keywords: "其他禽病毒 星狀病毒 輪狀病毒 火雞腸炎等  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "其他禽病毒（星狀病毒、輪狀病毒、火雞腸炎等）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s12", sectionName: "細菌性疾病（沙門氏、大腸桿菌、黴漿菌、家禽霍亂、傳染性鼻炎、梭菌、葡萄球菌、結核、漿膜炎）",
    keywords: "細菌性疾病 沙門氏 大腸桿菌 黴漿菌 家禽霍亂 傳染性鼻炎 梭菌 葡萄球菌 結核 漿膜炎  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "細菌性疾病（沙門氏、大腸桿菌、黴漿菌、家禽霍亂、傳染性鼻炎、梭菌、葡萄球菌、結核、漿膜炎）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s13", sectionName: "黴菌與寄生蟲（麴菌、球蟲、組織滴蟲、住白血球蟲等）",
    keywords: "黴菌與寄生蟲 麴菌 球蟲 組織滴蟲 住白血球蟲等  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "黴菌與寄生蟲（麴菌、球蟲、組織滴蟲、住白血球蟲等）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s14", sectionName: "其他（題幹提及但未歸入上列疾病）",
    keywords: "其他 題幹提及但未歸入上列疾病  國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "其他（題幹提及但未歸入上列疾病）：專技高考獸醫傳染病學歷屆國考題  題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "禽病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/禽病學統整.html",
    section: "s15", sectionName: "選項提及禽",
    keywords: "選項提及禽 國考題 歷屆 專技高考 獸醫傳染病學 禽病學 雞 家禽",
    snippet: "選項提及禽：專技高考獸醫傳染病學歷屆國考題 77 題，含官方答案；期中範圍疾病附逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s0", sectionName: "乳房炎（Mastitis）",
    keywords: "乳房炎 Mastitis  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "乳房炎（Mastitis）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s1", sectionName: "牛瘟與小反芻獸疫（Rinderpest／PPR）",
    keywords: "牛瘟與小反芻獸疫 Rinderpest PPR  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "牛瘟與小反芻獸疫（Rinderpest／PPR）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s2", sectionName: "牛病毒性下痢（Bovine Viral Diarrhea, BVD）",
    keywords: "牛病毒性下痢 Bovine Viral Diarrhea  BVD  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "牛病毒性下痢（Bovine Viral Diarrhea, BVD）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s3", sectionName: "牛傳染性鼻氣管炎（Infectious Bovine Rhinotracheitis, IBR／BoHV-1）",
    keywords: "牛傳染性鼻氣管炎 Infectious Bovine Rhinotracheitis  IBR BoHV-1  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "牛傳染性鼻氣管炎（Infectious Bovine Rhinotracheitis, IBR／BoHV-1）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s4", sectionName: "牛呼吸道疾病症候群（BRD：BRSV、PI-3、Mannheimia、Pasteurella、Histophilus、黴漿菌）",
    keywords: "牛呼吸道疾病症候群 BRD BRSV PI-3 Mannheimia Pasteurella Histophilus 黴漿菌  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "牛呼吸道疾病症候群（BRD：BRSV、PI-3、Mannheimia、Pasteurella、Histophilus、黴漿菌）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s5", sectionName: "腸胃道疾病（沙門氏菌、隱孢子蟲、冬季下痢、輪狀／冠狀病毒、仔牛下痢）",
    keywords: "腸胃道疾病 沙門氏菌 隱孢子蟲 冬季下痢 輪狀 冠狀病毒 仔牛下痢  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "腸胃道疾病（沙門氏菌、隱孢子蟲、冬季下痢、輪狀／冠狀病毒、仔牛下痢）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s6", sectionName: "牛流行熱與結節疹（BEF／LSD）",
    keywords: "牛流行熱與結節疹 BEF LSD  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "牛流行熱與結節疹（BEF／LSD）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s7", sectionName: "結核病（Tuberculosis, TB）",
    keywords: "結核病 Tuberculosis  TB  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "結核病（Tuberculosis, TB）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s8", sectionName: "惡性卡他熱與藍舌病（MCF／BT）",
    keywords: "惡性卡他熱與藍舌病 MCF BT  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "惡性卡他熱與藍舌病（MCF／BT）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s9", sectionName: "山羊關節炎腦炎、Q 熱與地方性流產（CAE／Q fever／EAE）",
    keywords: "山羊關節炎腦炎 Q 熱與地方性流產 CAE Q fever EAE  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "山羊關節炎腦炎、Q 熱與地方性流產（CAE／Q fever／EAE）：專技高考獸醫傳染病學歷屆國考題，含官方答案與逐選項詳解。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s10", sectionName: "其他（講義未涵蓋）：口蹄疫、水疱性疾病",
    keywords: "其他 講義未涵蓋  口蹄疫 水疱性疾病 國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "其他（講義未涵蓋）：口蹄疫、水疱性疾病：專技高考獸醫傳染病學歷屆國考題，講義未涵蓋，只列題目與官方答案。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s11", sectionName: "其他（講義未涵蓋）：布氏桿菌、炭疽、副結核、梭菌、鉤端螺旋體、李斯特等細菌病",
    keywords: "其他 講義未涵蓋  布氏桿菌 炭疽 副結核 梭菌 鉤端螺旋體 李斯特等細菌病 國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "其他（講義未涵蓋）：布氏桿菌、炭疽、副結核、梭菌、鉤端螺旋體、李斯特等細菌病：專技高考獸醫傳染病學歷屆國考題，講義未涵蓋，只列題目與官方答案。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s12", sectionName: "其他（講義未涵蓋）：血液寄生蟲、普利昂、其他病毒",
    keywords: "其他 講義未涵蓋  血液寄生蟲 普利昂 其他病毒 國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "其他（講義未涵蓋）：血液寄生蟲、普利昂、其他病毒：專技高考獸醫傳染病學歷屆國考題，講義未涵蓋，只列題目與官方答案。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s13", sectionName: "其他（題幹提及但未歸入上列疾病）",
    keywords: "其他 題幹提及但未歸入上列疾病  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "其他（題幹提及但未歸入上列疾病）：專技高考獸醫傳染病學歷屆國考題，講義未涵蓋，只列題目與官方答案。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "反芻動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/反芻動物疾病學統整.html",
    section: "s14", sectionName: "選項提及反芻（較不確定，106 題）",
    keywords: "選項提及反芻 較不確定 106 題  國考題 歷屆 專技高考 獸醫傳染病學 反芻動物疾病學 牛 羊 反芻",
    snippet: "選項提及反芻（較不確定，106 題）：專技高考獸醫傳染病學歷屆國考題，講義未涵蓋，只列題目與官方答案。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "tox", sectionName: "毒素與細菌病總表（按疾病）",
    keywords: "毒素 細菌病 Apx DNT TCT PMT LT STa STb Stx2e ExhA ExhB ShetA 表皮剝落毒素 EFT 萎縮性鼻炎 滲出性表皮炎 水腫病 豬病學",
    snippet: "每個病的招牌毒素與作用：APP→Apx、萎縮性鼻炎→DNT／PMT、ETEC→LT／ST、水腫病→Stx2e、滲出性表皮炎→ExhA／B。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "mode", sectionName: "按作用方式整理",
    keywords: "毒素 作用方式 打洞 RTX HlyA 分泌性下痢 傷骨 剝皮",
    snippet: "依作用方式分：打洞（Apx、HlyA）、腸道分泌（LT、ST）、傷血管內皮（Stx2e）、傷骨（DNT、PMT）、剝皮（Exh）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "trap", sectionName: "國考陷阱對照：把毒素放錯病",
    keywords: "國考 陷阱 EFT ShetC PmtA Stx2d 混淆 毒素",
    snippet: "國考常把 A 病毒素放進 B 病選項：EFT 不是 Bb 因子、ApxIII 不溶血、水腫病不是 cAMP。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "fim", sectionName: "大腸桿菌線毛對照",
    keywords: "線毛 fimbriae F4 K88 F5 K99 F6 987P F18 F41 type 1 P curli ETEC 尿道感染 UPEC 水腫病 離乳後下痢 大腸桿菌",
    snippet: "新生仔豬下痢＝F4、F5、F6、F41；離乳後下痢＝F4 或 F18；水腫病＝F18；尿道感染＝type 1＋P（P＝腎盂腎炎）。F4＝K88、F5＝K99、F6＝987P。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "vir", sectionName: "豬丹毒、沙門氏菌、滲出性表皮炎、布氏桿菌的毒力因子",
    keywords: "毒力因子 豬丹毒 neuraminidase 莢膜 SpaA 沙門氏菌 SPI-1 SPI-2 第三型分泌系統 spv ExhA ExhB 滲出性表皮炎 布氏桿菌 urease VirB erythritol",
    snippet: "只有滲出性表皮炎有毒素（ExhA／B）；沙門氏菌靠 SPI-1／SPI-2（T3SS）；布氏桿菌 VirB 酸性液泡、erythritol 在動物生殖組織；豬丹毒沒有外毒素。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "sal", sectionName: "沙門氏菌：敗血型 vs 腸炎型",
    keywords: "沙門氏菌 敗血型 腸炎型 Choleraesuis Typhimurium 鈕扣狀潰瘍 副傷寒小節 發紺 紅耳朵 MacConkey 解題",
    snippet: "敗血型（Choleraesuis）：發紺、脾腫大、肝壞死點、肺炎；腸炎型（Typhimurium）：下痢、結腸鈕扣狀潰瘍。題庫考過的題與解題步驟。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "fever", sectionName: "發燒＋出血的豬：豬瘟的鑑別對照",
    keywords: "鑑別診斷 豬瘟 非洲豬瘟 CSF ASF 脾臟邊緣梗塞 脾腫大 淋巴結周邊出血 鈕扣狀潰瘍 血球吸附 HAD PRRS PCVAD 假性狂犬病 豬丹毒 沙門氏菌 旋毛蟲",
    snippet: "發燒＋出血先想 CSF、ASF：CSF 脾邊緣梗塞、淋巴結周邊出血；ASF 脾腫大質脆暗黑、HAD 玫瑰花環；兩者必須實驗室確診。附判斷流程與國考題。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "diva", sectionName: "疫苗與 DIVA 對照",
    keywords: "DIVA 區分感染與疫苗 標記疫苗 Erns E2 次單位疫苗 NSP 非結構蛋白 3A3B gE 基因缺失 ELISA 豬瘟 口蹄疫 假性狂犬病 PRRS",
    snippet: "DIVA＝疫苗少一個標記抗原、只驗那個抗原的抗體：豬瘟驗 Erns、口蹄疫驗 NSP、假性狂犬病驗 gE；PRRS 沒有可靠 DIVA。附國考題。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "myco", sectionName: "黴漿菌：菌種 ↔ 病對照（牛・羊）",
    keywords: "黴漿菌 Mycoplasma bovis mycoides 牛肺疫 CBPP 接觸傳染性胸膜肺炎 bovoculi bovigenitalium dispar alkalescens conjunctivae agalactiae putrefaciens capripneumoniae CCPP ovipneumoniae 傳染性無乳症 乳房炎 關節炎 結膜炎 肺炎 反芻動物疾病學",
    snippet: "黴漿菌菌種配病：M. bovis 仔牛肺炎／乳房炎／關節炎；M. mycoides SC 牛肺疫；M. bovoculi 牛眼；M. conjunctivae 羊眼；M. agalactiae 傳染性無乳症；M. capricolum capripneumoniae 山羊 CCPP。附背法與依部位速查表。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "統整表格",
    url: "國考/獸醫傳染病學/統整表格.html",
    section: "agent", sectionName: "牛羊疾病 ↔ 病原總表（什麼病由什麼造成）",
    keywords: "病原 疾病 對照 牛羊 BRD 運輸熱 Mannheimia haemolytica Pasteurella multocida IBR BoHV-1 BVD 腐蹄病 Dichelobacter nodosus Q熱 Coxiella burnetii Chlamydophila abortus 副結核 結核 木舌病 Actinobacillus 放線菌 Actinomyces 赤羽病 茨城病 中山病 藍舌病 牛流行熱 Morbillivirus Capripoxvirus Lentivirus Orbivirus 病毒科屬 反芻動物疾病學 國考",
    snippet: "依部位（呼吸、腸胃、乳房、生殖流產、眼皮膚蹄、神經全身）整理牛羊疾病與可能病原，附國考題號與病毒科屬速記；例：綿羊腐蹄病＝Dichelobacter nodosus、Q 熱＝Coxiella burnetii。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 循環系統 心臟 冠狀循環 動脈 靜脈 淋巴 觸診淋巴結",
    snippet: "八個臨床與國考重點：心臟定位、瓣膜強度規則、傳導系統與迷走神經、冠狀循環物種差異、主動脈弓分支、腹主動脈內臟枝分段、臨床採血部位、觸診淋巴結。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "heartposition", sectionName: "心臟位置與大血管開口",
    keywords: "心臟位置 heart position 肋間 intercostal 主動脈開口 肺動脈幹開口 X光 radiography 縱溝 longitudinal groove 冠狀溝 coronary groove",
    snippet: "犬心臟位於第3/4-6/7肋間，主動脈開口第3肋、肺動脈幹開口第4肋；馬牛心臟位置比較；X光心臟結構辨識。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "heartchambers", sectionName: "心臟四腔與瓣膜構造",
    keywords: "心房 心室 atrium ventricle 三尖瓣 tricuspid 二尖瓣 mitral bicuspid 主動脈瓣 aortic valve 肺動脈瓣 pulmonary valve 卵圓窩 oval fossa 調節束 moderator band 心包膜 pericardium 心臟骨骼 ossa cordis",
    snippet: "房中膈室中膈、四腔構造、瓣膜強厚規則（左側強於右側）、心包膜構造與功能、心臟骨骼。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "conduction", sectionName: "心臟傳導系統與神經支配",
    keywords: "竇房結 SA node 房室結 AV node His bundle 傳導系統 conduction system 交感神經 副交感神經 迷走神經 vagus 正變時 正變力",
    snippet: "SA node→AV node→His bundle→左右分支傳導路徑；交感/副交感神經支配範圍差異，迷走神經不直接作用心室肌。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "coronary", sectionName: "冠狀循環",
    keywords: "冠狀循環 coronary circulation 左冠狀動脈 右冠狀動脈 迴旋枝 circumflex 室間枝 interventricular 大心靜脈 great cardiac vein",
    snippet: "左右冠狀動脈分支與物種差異：犬貓反芻動物右室間枝來自左冠狀動脈迴旋枝，馬豬則由右冠狀動脈直接發出。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "arteryoverview", sectionName: "主動脈總覽與主動脈弓分支",
    keywords: "主動脈 aorta 主動脈弓 aortic arch 膊頭動脈 brachiocephalic 總頸動脈 common carotid 鎖骨下動脈 subclavian 動脈壁 側枝循環 collateral circulation 物種比較",
    snippet: "動脈壁三層構造、側枝循環、主動脈弓分支物種差異：犬貓兔左鎖骨下動脈單獨發出，反芻動物馬豬四條血管同源一幹。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "headneckartery", sectionName: "頭頸部與前肢動脈",
    keywords: "內頸動脈 internal carotid 外頸動脈 external carotid 腦動脈輪 arterial circle of brain 椎動脈 vertebral artery 肋頸動脈 腋窩動脈 axillary 肱動脈 brachial artery",
    snippet: "總頸動脈分內外頸動脈，內頸供應腦部、外頸供應頭部淺層；鎖骨下動脈經腋窩動脈延續為肱動脈（前肢脈搏觸診點）。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "abdominalartery", sectionName: "腹主動脈與內臟動脈分支",
    keywords: "腹主動脈 abdominal aorta 腹腔動脈 celiac 前腸繫膜動脈 cranial mesenteric 後腸繫膜動脈 caudal mesenteric 腎動脈 renal artery 腰動脈 lumbar 前腸中腸後腸",
    snippet: "未成對內臟動脈依前中後腸分三段：腹腔動脈(胃肝脾)、前腸繫膜動脈(小腸大腸)、後腸繫膜動脈(降結腸直腸)。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "pelvicartery", sectionName: "骨盆與後肢動脈",
    keywords: "內腸骨動脈 internal iliac 外腸骨動脈 external iliac 股動脈 femoral artery 膕動脈 popliteal 背側足動脈 dorsal pedal artery 脈搏觸診",
    snippet: "外腸骨動脈→股動脈→膕動脈→背側足動脈；股動脈與背側足動脈是後肢理學檢查脈搏觸診部位。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "vein", sectionName: "靜脈系統與臨床採血部位",
    keywords: "頭靜脈 cephalic vein 內隱靜脈 外隱靜脈 medial lateral saphenous vein 頸靜脈 jugular vein 肝門靜脈 hepatic portal vein 採血 靜脈留置 venipuncture",
    snippet: "頭靜脈(前肢)、內外側隱靜脈(後肢)、頸靜脈為臨床採血留置導管部位；肝門靜脈系統與首渡效應。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "lymph", sectionName: "淋巴系統與觸診淋巴結",
    keywords: "淋巴系統 lymphatic system 淋巴結 lymph node 觸診淋巴結 palpable lymph node 下頜 淺頸 腋下 腹股溝 膕窩 mandibular axillary inguinal popliteal 胸管 thoracic duct 乳糜池",
    snippet: "犬貓觸診淋巴結圖解，五大觸診淋巴結：下頜、淺頸、腋下、淺腹股溝、膕窩；胸管與乳糜池、無淋巴管組織清單。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 循環系統",
    snippet: "十一點循環系統總複習：心臟定位、瓣膜規則、傳導系統、冠狀循環、主動脈弓分支、內臟動脈分段、後肢動脈、靜脈採血部位、門靜脈、觸診淋巴結。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "循環系統",
    url: "總複習/解剖生理學/循環系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 循環系統 心臟 動脈 靜脈 淋巴",
    snippet: "涵蓋心臟構造、傳導系統、冠狀循環、動脈靜脈分支、觸診淋巴結等重點的練習題（共10題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 消化系統 反芻胃 瘤胃 十二指腸 肝臟 胰臟 腹膜",
    snippet: "八個臨床與國考重點：消化道四層構造、攝食方式、反芻動物前胃、網胃溝、胰膽開口物種差異、肝臟6葉與PSS、結腸盤繞物種差異、網膜孔。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "overview", sectionName: "消化道基本構造與攝食方式",
    keywords: "消化道 digestive tract 黏膜 mucosa 黏膜下層 submucosa 肌層 muscular 漿膜 serosa 攝食 prehension 咀嚼 mastication 腸繫膜 mesentery",
    snippet: "消化道五大功能、攝食方式物種差異（牛舌馬唇羊兼用犬齒雞喙）、消化道四層通用組織構造。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "mouth", sectionName: "口腔",
    keywords: "口腔 mouth oral cavity 前庭 vestibule 舌 tongue 舌乳頭 papillae Lyssa 牙齒 teeth 齒式 dental formula 唾液腺 salivary gland 腮腺 parotid 下頜腺 mandibular 舌下腺 sublingual 顴腺 zygomatic 唾液黏液囊腫 mucocele 浮動齒 floating teeth 犁鼻器 vomeronasal flehmen 軟顎 硬顎 口咽",
    snippet: "口腔前庭、舌與Lyssa、齒式與浮動齒、四對唾液腺與唾液黏液囊腫、硬顎犁鼻器與Flehmen反應、軟顎口咽。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "esophagus", sectionName: "食道",
    keywords: "食道 esophagus 賁門 cardia 巨食道症 megaesophagus 持續性右主動脈弓 PRAA 嘔吐",
    snippet: "食道無消化吸收功能，馬兔無法嘔吐；巨食道症與持續性右主動脈弓(PRAA)臨床重點。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "monogastric", sectionName: "單胃動物的胃",
    keywords: "單胃 monogastric stomach 賁門 cardia 胃底 fundus 胃體 body 幽門 pylorus 幽門竇 pyloric antrum 小彎 大彎 皺褶 rugae",
    snippet: "單胃動物胃分四區：賁門、胃底、胃體、幽門部；小彎大彎與胃內皺褶。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "ruminant", sectionName: "反芻動物的胃",
    keywords: "反芻胃 rumen 瘤胃 reticulum 蜂巢胃 omasum 重瓣胃 abomasum 皺胃 前胃 forestomach 瘤胃臌脹 bloat 創傷性網胃炎 hardware disease 網胃溝 reticular groove",
    snippet: "四個胃室只有皺胃是真胃；瘤胃臌脹、蜂巢胃創傷性網胃炎為牛經典急症；網胃溝吸吮反射使奶汁繞過瘤胃。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "smallintestine", sectionName: "小腸",
    keywords: "小腸 small intestine 十二指腸 duodenum 空腸 jejunum 迴腸 ileum 絨毛 villi 十二指腸大乳頭 major duodenal papilla 小乳頭 minor duodenal papilla 犬小病毒 parvovirus 傳染性胃腸炎 TGE",
    snippet: "十二指腸走行與乳突開口、空腸迴腸特徵；小腸絨毛病毒性腸炎（犬小病毒、豬TGE）。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "largeintestine", sectionName: "大腸、直腸與肛門",
    keywords: "大腸 large intestine 盲腸 cecum 結腸 colon 升結腸 橫結腸 降結腸 結腸曲 colic flexure 直腸 rectum 肛門 anus 肛門囊 anal sac 馬疝痛 colic",
    snippet: "盲腸結腸物種差異、結腸盤繞模式比較（肉食/反芻/豬/馬），馬疝痛解剖基礎；直腸肛門與肛門囊。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "liver", sectionName: "肝臟與膽囊",
    keywords: "肝臟 liver 肝葉 hepatic lobe 肝門靜脈 hepatic portal system 先天性門脈分流 portosystemic shunt PSS 肝內分流 IHPSS 肝外分流 EHPSS 膽囊 gallbladder 膽管 bile duct",
    snippet: "犬貓肝臟6葉；肝門靜脈系統；先天性PSS肝內型(大型犬)與肝外型(玩具犬)；馬無膽囊，貓膽胰共同開口。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "pancreas", sectionName: "胰臟",
    keywords: "胰臟 pancreas 外分泌 exocrine 內分泌 endocrine 澱粉酶 蛋白酶 脂肪酶 胰島素 insulin 升糖素 glucagon 主胰管 副胰管 accessory pancreatic duct",
    snippet: "胰臟外分泌(澱粉酶/蛋白酶/脂肪酶)與內分泌(胰島素/升糖素)功能；犬主副兩胰管、貓單一胰管與膽管匯合。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "peritoneum", sectionName: "腹膜與腸繫膜",
    keywords: "腹膜 peritoneum 壁層腹膜 臟層腹膜 腸繫膜 mesentery 網膜 omentum 大網膜 小網膜 網膜囊 omental bursa 網膜孔 epiploic foramen 鐮狀韌帶 falciform ligament 冠狀韌帶 coronary ligament 貓傳染性腹膜炎 FIP 腹膜透析",
    snippet: "腹膜三分類、大小網膜與網膜孔（門脈分流手術地標）、鐮狀韌帶與冠狀韌帶；FIP與腹膜透析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 消化系統",
    snippet: "十點消化系統總複習：消化道四層構造、反芻胃、網胃溝、十二指腸、結腸盤繞、肝臟PSS、膽胰物種差異、網膜孔。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "消化系統",
    url: "總複習/解剖生理學/消化系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 消化系統 反芻胃 十二指腸 肝臟 胰臟",
    snippet: "涵蓋反芻胃、十二指腸、肝膽胰物種差異、腹膜等重點的練習題（共10題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 呼吸系統 喉 短吻犬綜合症 氣管塌陷 肺葉 橫膈 禽類呼吸",
    snippet: "八個臨床與國考重點：咽腔互換位置、真假聲帶、短吻犬綜合症三異常、貓喉痙攣、氣管塌陷、肺葉物種差異、橫膈三裂孔、禽類單向氣流。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "overview", sectionName: "呼吸系統總論與組織學",
    keywords: "上呼吸道 upper respiratory tract 下呼吸道 lower respiratory tract 纖毛 cilia 發聲 體溫調節 酸鹼平衡",
    snippet: "上下呼吸道分段、纖毛黏液清除機制、呼吸系統主要功能(氣體交換)與次要功能(發聲/體溫/酸鹼/嗅覺)。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "nasal", sectionName: "鼻腔",
    keywords: "鼻腔 nasal cavity 鼻孔 nostrils 鼻道 nasal passages 鼻甲骨 turbinates 鼻竇 sinus 額竇 frontal sinus 上頜竇 maxillary sinus",
    snippet: "鼻孔軟骨支撐、鼻甲骨溫暖濕潤過濾功能、額竇與上頜竇。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "pharynx", sectionName: "咽",
    keywords: "咽 pharynx 鼻咽 nasopharynx 口咽 oropharynx 喉咽 laryngopharynx 軟顎 soft palate 會厭 epiglottis 吞嚥 swallowing 嗆咳",
    snippet: "鼻咽口咽喉咽分區，咽部呼吸消化通道互換位置，吞嚥會厭反射與嗆咳機轉。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "larynx", sectionName: "喉",
    keywords: "喉 larynx 會厭 epiglottis 杓狀軟骨 arytenoid 甲狀軟骨 thyroid cartilage 環狀軟骨 cricoid cartilage 聲帶 vocal fold 前庭皺襞 vestibular fold 聲門 glottis 咳嗽 短吻犬綜合症 brachycephalic syndrome 鼻孔狹窄 stenotic nares 軟顎過長 elongated soft palate 喉囊外翻 everted laryngeal saccules 氣管內插管 endotracheal intubation 喉痙攣 laryngospasm 絕對經鼻呼吸 obligate nasal breathing",
    snippet: "喉部四大軟骨、真假聲帶、短吻犬綜合症三異常、貓喉痙攣插管技巧、馬兔囓齒類絕對經鼻呼吸。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "trachea", sectionName: "氣管與支氣管",
    keywords: "氣管 trachea C形軟骨環 C-shaped cartilage 氣管隆嵴 carina 氣管塌陷 tracheal collapse 支氣管 bronchus 細支氣管 bronchiole 肺泡 alveoli",
    snippet: "氣管C形軟骨環、氣管隆嵴、玩具犬氣管塌陷；支氣管樹軟骨由近至遠逐漸消失。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "lungs", sectionName: "肺臟",
    keywords: "肺臟 lungs 肺葉 lung lobes 肺門 hilus 胎兒肺 asthma 氣喘",
    snippet: "肺葉分佈物種差異(犬貓牛豬羊左2右4，馬左1右2)、肺門、胎兒肺浮沉試驗、貓氣喘。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "thorax", sectionName: "胸腔、胸膜與橫膈",
    keywords: "胸腔 thorax 胸膜 pleura 臟層胸膜 壁層胸膜 縱膈 mediastinum 心包膜 pericardium 心包積液 pericardial effusion 橫膈 diaphragm 中央腱 central tendon 腔靜脈孔 caval foramen 食道裂孔 esophageal hiatus 主動脈裂孔 aortic hiatus 膈神經 phrenic nerve 迷走神經 vagus nerve",
    snippet: "臟壁層胸膜與縱膈、心包膜層次；橫膈三裂孔與通過構造，膈神經與迷走神經支配區分。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "avian", sectionName: "禽類呼吸系統",
    keywords: "禽類呼吸系統 avian respiratory system 內鼻孔 choanae 鳴管 syrinx 氣囊 air sacs 單向氣流 unidirectional airflow",
    snippet: "禽類無軟顎無會厭、喉不發聲改由鳴管發聲；9對氣囊形成單向氣流，無橫膈。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 呼吸系統",
    snippet: "九點呼吸系統總複習：咽部分區、喉部軟骨與短吻犬綜合症、氣管塌陷、肺葉物種差異、橫膈裂孔、禽類單向氣流。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "呼吸系統",
    url: "總複習/解剖生理學/呼吸系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 呼吸系統 喉 氣管 肺臟 禽類",
    snippet: "涵蓋咽喉、短吻犬綜合症、氣管支氣管、肺葉、橫膈、禽類呼吸等重點的練習題（共10題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 泌尿系統 腎臟 單乳頭腎 多乳頭腎 尿道阻塞",
    snippet: "七個臨床與國考重點：右腎較前側(豬例外)、單多乳頭腎物種差異、牛無腎盂、輸尿管防逆流、膀胱位置、公貓尿道阻塞、禽類無腎盂。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "overview", sectionName: "泌尿系統總論",
    keywords: "泌尿系統 urinary system 腎臟 kidney 輸尿管 ureter 膀胱 urinary bladder 尿道 urethra nephro reno",
    snippet: "泌尿系統四構成(2腎2輸尿管1膀胱1尿道)，腎臟位置右腎較前側，豬為例外。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "kidneyexternal", sectionName: "腎臟外觀與物種差異",
    keywords: "腎臟外觀 kidney external 纖維囊 fibrous capsule 豆狀 bean-shaped 腎葉 分葉 lobulation 牛腎 豬腎 犬腎",
    snippet: "腎臟表面型態物種比較：犬貓馬豬平滑，牛不平滑有外部分葉(約12葉)。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "kidneyinternal", sectionName: "腎臟內部構造",
    keywords: "腎臟內部構造 皮質 cortex 髓質 medulla 弓狀血管 arcuate vessels 腎乳頭 renal papilla 腎錐體 pyramid 單乳頭腎 unipyramidal 多乳頭腎 multipyramidal 腎門 hilus 腎盂 renal pelvis 腎盞 calyx 腎盂隱窩 pelvic recess",
    snippet: "皮質髓質構造，單乳頭腎(犬貓馬)vs多乳頭腎(豬牛)物種比較，牛無腎盂，腎盂系統構造。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "ureter", sectionName: "輸尿管",
    keywords: "輸尿管 ureter 斜角 oblique angle 防逆流 上行性感染",
    snippet: "輸尿管以斜角穿入膀胱壁，形成防逆流被動瓣膜機制。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "bladder", sectionName: "膀胱",
    keywords: "膀胱 urinary bladder 三角區 trigone 骨盆腔 恥骨 pubic bone",
    snippet: "膀胱三角區、空虛時位於骨盆腔貼靠恥骨、充盈時前移入腹腔。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "urethra", sectionName: "尿道",
    keywords: "尿道 urethra 攝護腺部 prostatic portion 膜部 membranous portion 陰莖部 penile portion 陰莖骨 os penis 公貓泌尿道阻塞 尿道栓塞",
    snippet: "公犬貓尿道三段，陰莖部最狹窄是公貓泌尿道阻塞好發部位；母犬貓尿道短而直。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "avian", sectionName: "禽類泌尿系統",
    keywords: "禽類泌尿系統 avian urinary system 合薦骨 synsacrum 尿酸鹽 urate 泄殖腔 cloaca 痛風 gout",
    snippet: "禽類腎臟細長分三葉、無腎盂、嵌入合薦骨；含氮廢物以尿酸鹽形式經泄殖腔排出。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 泌尿系統",
    snippet: "七點泌尿系統總複習：腎臟物種差異、單多乳頭腎、牛無腎盂、輸尿管防逆流、膀胱位置、尿道阻塞、禽類泌尿系統。"
  },
  {
    subject: "獸醫解剖學", semester: "總複習", week: null, weekTitle: "泌尿系統",
    url: "總複習/解剖生理學/泌尿系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 泌尿系統 腎臟 尿道",
    snippet: "涵蓋腎臟物種差異、輸尿管、膀胱、尿道阻塞、禽類泌尿系統等重點的練習題（共8題），點擊即可顯示答案與解析。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "傳染性支氣管炎 IB infectious bronchitis 大方向 乙類 冠狀病毒 考試方向",
    snippet: "IB的定位：冠狀病毒、乙類；發病率高死亡率低；要抓血清型與疫苗、五種病原型、輸卵管與日齡、親腎機轉、疫苗策略。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "virology", sectionName: "病原學：基因型與血清型",
    keywords: "Coronaviridae group 3 coronavirus 27.6 kb 基因型 S1 32型 第七型 血清型 Mass Conn Ark 中和反應",
    snippet: "冠狀病毒科Group 3；基因型依S1（32型，台灣第七型），血清型依中和反應、決定疫苗保護。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "pathotype", sectionName: "病原型",
    keywords: "病原型 親呼吸道 M41 Ark99 親腎 Australia T Gray Holte TM-86 親輸卵管 false layer 親腺胃 QX-IBV 793B 胸肌壞死",
    snippet: "五種病原型與代表毒株、主要病變；台灣多為親腎型且有呼吸症狀。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "clinical", sectionName: "臨床症狀",
    keywords: "潛伏期 1-3天 發病率100% 死亡率 25% 水便 產蛋下降 50% 軟殼 畸形蛋 蛋白水樣 D388 cystic oviduct",
    snippet: "潛伏期1–3天、發病率近100%、6週齡以上幾乎不死；產蛋下降可達50%、6–8週回升多數無法回復。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "lesions", sectionName: "病理病變",
    keywords: "氣管 纖毛 乾酪物 大腸桿菌 腎 尿酸鹽沉積 微絨毛 酸血症 脫水 間質性腎炎 輸卵管 1日齡 永久性傷害 6週齡",
    snippet: "氣管纖毛脫落；親腎型微絨毛消失→多尿→酸血症脫水、尿酸鹽沉積；1日齡感染輸卵管永久損傷。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "epidemiology", sectionName: "傳播與台灣流行",
    keywords: "傳播 R 19.95 1公里 排毒 20週 台灣一型 TW-I 台灣二型 TW-II 變異株 基因重組 屠宰場監測",
    snippet: "R=19.95、空氣傳1公里以上、排毒數月；台灣本土株TW-I、TW-II，易重組；歷年監測結果。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "differential", sectionName: "鑑別診斷",
    keywords: "鑑別診斷 新城病 禽流感 ILT 死亡率 腎尿酸鹽 IB vs ND 疫苗策略",
    snippet: "IB、ND、HPAI、ILT四病比較；禽流感腎尿酸鹽無法與IB區分；IB與ND疫苗策略比較。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "diagnosis", sectionName: "實驗室診斷",
    keywords: "病毒分離 SPF雞胚 尿囊腔 矮小化 捲曲 RT-PCR IFA IHC ELISA HI VN 血清型特異性 WOAH 診斷方法用途",
    snippet: "樣本與方法；雞胚矮小化捲曲；抗體檢測具血清型特異性；WOAH各方法適用用途表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "vaccine", sectionName: "疫苗與接種計畫",
    keywords: "疫苗 H120 減毒 繼代 M41 Ma5 H52 4/91 TM86W 台灣型 接種計畫 粗噴霧 死毒 開產前4週 圓桌會議 多型別 混合疫苗 不良反應",
    snippet: "減毒原理、台灣商用疫苗株、四種接種計畫時程途徑、活毒vs活毒＋死毒優缺點、圓桌會議建議、多型別輪替、接種後反應原因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "control", sectionName: "疫苗品管與場內處置",
    keywords: "場內處置 保溫 糖水 尿酸 酸血症 消毒 同進同出 紫外線 福馬林 疫苗品管 300 EID50 中和指數",
    snippet: "支持療法：保溫、糖水、補鹽、消毒同進同出；疫苗法定品管要點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 IB",
    snippet: "依講義推測的考法：病原型配對、基因型vs血清型、false layer、親腎機轉、糖水、胚胎變化、疫苗策略。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 傳染性支氣管炎",
    snippet: "九條考前重點整理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 3, weekTitle: "傳染性支氣管炎 (IB)",
    url: "大四上/禽病學/week03_傳染性支氣管炎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 IB 傳染性支氣管炎",
    snippet: "18題：分類、血清型、病原型、輸卵管、親腎機轉、診斷、疫苗計畫、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "傳染性喉頭氣管炎 ILT infectious laryngotracheitis 大方向 疱疹病毒 考試方向",
    snippet: "ILT的定位：GaHV-1疱疹病毒、咳血、病變侷限呼吸道、三叉神經節潛伏、接種雞也帶毒；與ND、AI、IB的區分點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "virology", sectionName: "病原：疱疹病毒",
    keywords: "Herpesviridae Alphaherpesvirinae Iltovirus GaHV-1 DNA 二十面體 封套 核內包涵體",
    snippet: "疱疹病毒科α亞科Iltovirus屬；DNA病毒、核內複製造成嗜酸性核內包涵體、潛伏再發。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "latency", sectionName: "發生情形與潛伏感染",
    keywords: "潛伏期 6-14天 嚴重型 90-100% 5-70% 輕微型 三叉神經節 15個月 緊迫 再發 間歇排毒 無病毒血症 接觸傳染 機械傳播 無介蛋傳播",
    snippet: "嚴重型發病率90–100%死亡率5–70%；三叉神經節潛伏長達15個月、緊迫再發；無病毒血症；無介蛋傳播。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "clinical", sectionName: "臨床症狀",
    keywords: "咳血 帶血黏液 伸頸呼吸 囉音 喘息 結膜炎 鼻竇炎 產蛋下降 5-15%",
    snippet: "急性重度：伸頸呼吸、咳出帶血黏液（特徵）；輕度：結膜炎、鼻竇炎、產蛋下降5–15%，兩週內回復。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "lesions", sectionName: "病變",
    keywords: "喉頭 氣管 出血 乾酪樣物 偽膜 diphtheritic membrane 纖毛消失 syncytia 融合細胞 嗜酸性核內包涵體 侷限呼吸道",
    snippet: "喉頭氣管出血、乾酪樣物、偽膜；融合細胞與嗜酸性核內包涵體；病變侷限呼吸道、無腸腎病變。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "differential", sectionName: "鑑別診斷",
    keywords: "鑑別診斷 新城病 禽流感 傳染性支氣管炎 咳血 核內包涵體 CAM 病毒血症",
    snippet: "ILT、ND、HPAI、IB比較：DNA病毒、咳血、只有呼吸道病變、核內包涵體、CAM分離、潛伏帶毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "diagnosis", sectionName: "實驗室診斷",
    keywords: "PCR 初代細胞培養 雞胚肝 CAM 絨毛尿囊膜 白色斑塊 plaques 電顯 ELISA VN IFA AGID WOAH",
    snippet: "PCR、細胞培養、9–11日齡雞胚CAM接種見白色斑塊；抗體ELISA、VN、IFA、AGID；WOAH方法用途表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "vaccine", sectionName: "疫苗與接種計畫",
    keywords: "疫苗 點眼 飲水最差 翼穿刺 死毒 載體疫苗 HVT 醣蛋白D I 種雞 2劑 開產前4週 單一血清型 細胞性免疫 ELISA 10天 潛伏帶毒 混養",
    snippet: "點眼最佳飲水最差；死毒少用、HVT載體疫苗；主要免疫種雞、2劑；ELISA力價與保護無關；前後10天不打其他活毒；接種雞不與未接種雞混養。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "control", sectionName: "疫苗品管與場內處置",
    keywords: "祛痰劑 支持療法 全面接種 脂溶劑 氯仿 乙醚 消毒 效力試驗 100 CID50 80%",
    snippet: "支持療法與爆發時全面接種；病毒對脂溶劑、熱、消毒水敏感；活毒疫苗國內檢驗標準。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 ILT",
    snippet: "依講義推測的考法與答題重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 ILT Summary",
    snippet: "講義Summary五條。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 4, weekTitle: "傳染性喉頭氣管炎 (ILT)",
    url: "大四上/禽病學/week04_傳染性喉頭氣管炎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 ILT 傳染性喉頭氣管炎",
    snippet: "12題：潛伏部位、鑑別、病毒血症、CAM、接種途徑、ELISA、疫苗注意事項、包涵體、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "寵物鳥 鸚鵡 病毒病 pet bird 大方向 PDD 多瘤 PBFD 痘 高雄 剖檢 考試方向",
    snippet: "鸚鵡四大病毒病的定位：剖檢死亡鸚鵡58%為病毒病；要抓構造與包涵體、症狀三圈、PDD、多瘤PCR判讀、PBFD。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "compare", sectionName: "四病比較與症狀篩選",
    keywords: "比較 症狀篩選 神經 消化道 羽毛 皮膚 包涵體 核內 細胞質內 疫苗 消毒 三圈圖",
    snippet: "依神經、消化道、羽毛皮膚症狀篩選四種病毒；四病一表：核酸、封套、易感鳥、症狀、包涵體、檢體、疫苗、消毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "pdd", sectionName: "玻那病毒（PDD）",
    keywords: "玻那病毒 bornavirus PaBV ABV 腺胃擴張症 proventricular dilatation disease 金剛鸚鵡消瘦病 灰鸚鵡 神經節神經炎 腺胃龍骨比 0.48 泄殖腔拭子 53% QM7 celecoxib metoclopramide",
    snippet: "2008年確認玻那病毒；親神經；神經症狀66%、未消化食物、逆流；腺胃/龍骨比>0.48；泄殖腔拭子RT-PCR 53%、血液0%；無疫苗無藥。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "polyoma", sectionName: "多瘤病毒",
    keywords: "多瘤病毒 polyomavirus APyV 虎皮鸚鵡雛鳥病 budgerigar fledgling disease French molt runners creepers 嗜鹼性核內包涵體 PCR判讀 Psittimune",
    snippet: "環狀dsDNA無封套；虎皮、愛情鳥、玄鳳易感、鳳頭有抵抗力；French molt；嗜鹼性核內包涵體；血液/泄殖腔PCR判讀；有疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "pbfd", sectionName: "環狀病毒（PBFD）",
    keywords: "鸚鵡喙羽病 PBFD circovirus 環狀病毒 羽毛脫落 喙異常 免疫抑制 全血球減少 嗜鹼性細胞質內包涵體 羽髓 戊二醛 進口鳥 72%",
    snippet: "環狀ssDNA最小極穩定；進口鳥陽性72%；對稱性羽毛脫落、喙異常、免疫抑制；細胞質內包涵體；PCR血液羽髓糞便；2%戊二醛；無疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "pox", sectionName: "痘病毒",
    keywords: "痘病毒 avipoxvirus 金絲雀痘 乾性痘 濕性痘 dry pox wet pox Bollinger bodies 吸血昆蟲 痂皮 CAM 痘斑 POXIMUNE",
    snippet: "磚形dsDNA有封套；物種專一，金絲雀痘死亡率>70%；傷口與吸血昆蟲傳播；乾性與濕性；Bollinger bodies；金絲雀疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 寵物鳥",
    snippet: "依講義推測的考法與答題重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 寵物鳥病毒病",
    snippet: "六條考前重點整理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 5, weekTitle: "寵物鳥病毒病",
    url: "大四上/禽病學/week05_寵物鳥病毒病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 鸚鵡 PDD 多瘤 PBFD",
    snippet: "12題：包涵體、PDD病原與檢體、腺胃比、多瘤PCR判讀、易感鳥、PBFD機轉、疫苗、痘病毒、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "總論 解剖 家禽 overview anatomy 大方向",
    snippet: "禽病學入門：家禽與育種目標、禽類與哺乳類差異、大體解剖與各病病變位置、採樣。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "poultry", sectionName: "家禽與禽類特徵",
    keywords: "家禽 鴕鳥 紅肉 鴨 鵝 絨羽 肥肝 分類 鶉雞目 雉科 雞屬 ZW ZZ 性別決定 78 無橫膈 氣囊 無汗腺 泄殖腔",
    snippet: "家禽產品與種類；雞的分類；ZW性別決定（雌性決定子代性別、雞2n=78）；禽類無牙、無汗腺、無橫膈、氣囊通氣。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "breeding", sectionName: "雞、鴨、鵝的育種目標",
    keywords: "育種 白肉雞 飼料換肉率 Ross Arbor Acres Cobb 蛋雞 Lohmann Hy-Line ISA 有色雞 土雞 土番鴨 騾鴨 mule duck 番鴨 北京鴨 菜鴨 鵝",
    snippet: "白肉雞、蛋雞、有色雞的育種目標與品系；鴨鵝品種；土番鴨沒有後代。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "industry", sectionName: "台灣家禽產業",
    keywords: "在養量 113年 蛋雞 肉雞 白肉雞 有色肉雞 中央畜產會",
    snippet: "113年第1季雞隻在養量1億269萬隻；肉雞49.5%、蛋雞45.5%。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "anatomy", sectionName: "大體解剖與臨床意義",
    keywords: "嗉囊 腺胃 肌胃 十二指腸環 胰臟 盲腸 泄殖腔 華氏囊 氣囊 9個 胸腺 脾 腎 肺 中空骨 輸卵管 漏斗部 膨大部 峽部 子宮 氣管拭子 泄殖腔拭子",
    snippet: "消化道順序與各器官在之後疾病的意義；呼吸、免疫、生殖器官；採樣：氣管與泄殖腔拭子。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "histology", sectionName: "正常組織與血液",
    keywords: "血液抹片 有核紅血球 異嗜球 heterophil 華氏囊 皮質 髓質 肺 副支氣管",
    snippet: "禽類有核紅血球、異嗜球；正常華氏囊濾泡的皮質與髓質；肺組織。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 解剖",
    snippet: "依講義推測的考法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 總論 解剖",
    snippet: "五條考前重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 6, weekTitle: "總論與解剖",
    url: "大四上/禽病學/week06_總論與解剖.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 解剖 ZW 華氏囊",
    snippet: "12題：ZW、氣囊、分類、消化道順序、育種目標、土番鴨、華氏囊、腺胃肌胃、初級淋巴器官、橫膈、氣囊炎、採樣情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "種禽 生產醫學 生物安全 production medicine biosecurity 大方向",
    snippet: "種雞金字塔、生產週期四階段與生物安全的定位。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "structure", sectionName: "種雞的層級與金字塔",
    keywords: "純系 祖代 GP 父母代 PS 商用代 金字塔 3年 垂直傳播 ALV PD 雛白痢 ALV-J 70% 兼用型 種蛋性別鑑定",
    snippet: "純系→GP→PS→商用；週期3年；垂直傳播病ALV、PD；台灣2010 ALV-J陽性70%。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "brooding", sectionName: "育雛",
    keywords: "育雛 入雛前 預熱 舍溫 35-36 體溫 40-41 濕度 60% 空氣品質 氨 20ppm 二氧化碳 雛雞行為 賊風 嗉囊",
    snippet: "入雛前準備、各雞齡舍溫、雛雞體溫40–41°C、空氣品質、以行為判斷溫度、24小時查嗉囊。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "rearing", sectionName: "育成：整齊度",
    keywords: "育成 整齊度 uniformity 秤重 分欄 grading 採食 飲水 22週",
    snippet: "整齊度靠秤重分欄與足夠採食飲水；約22週配種開產。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "laying", sectionName: "開產與產蛋：光照與種蛋",
    keywords: "光照 22-24h 8-10h 13-16h 光照刺激 22週 種蛋品質 軟殼 畸形蛋 蛋白蛋 公母分飼",
    snippet: "光照計畫與兩個不可以；公母分飼；異常蛋與原因（ND、IB等）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "incubation", sectionName: "孵化與疫苗",
    keywords: "孵化 種蛋儲存 16-18度 入孵器 1-18天 出雛器 19-21天 翻蛋 疫苗 接種方式 翼膜穿刺",
    snippet: "種蛋16–18°C；入孵器1–18天、出雛器19–21天；疫苗因場而異與接種方式。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "biosecurity", sectionName: "生物安全與風險來源",
    keywords: "生物安全 biosecurity 風險 人 車 水 設備 野鳥 鼠 淨區 汙染區 單向動線 one way 密閉式禽舍 圍網 不拜訪其他場",
    snippet: "定義、風險來源與對策：場區配置、人車消毒、防鳥防鼠、密閉式禽舍；德國預防措施。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "disinfection", sectionName: "清潔與消毒",
    keywords: "清潔 消毒 空欄期 燻煙 醛類 氯劑 碘劑 四級銨 酚類 過氧化物 芽胞 寄生蟲 球蟲 飲水器",
    snippet: "先清潔再消毒、空欄期進行；消毒劑效力表：寄生蟲全部無效、芽胞難殺、四級銨對病毒差。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 生產醫學",
    snippet: "依講義推測的考法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 種禽 生物安全",
    snippet: "七條考前重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 7, weekTitle: "種禽生產醫學與生物安全",
    url: "大四上/禽病學/week07_種禽生產醫學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 育雛 光照 生物安全 消毒",
    snippet: "12題：層級、溫度、雛雞行為、光照、孵化、消毒劑、先清潔再消毒、育雛體溫濕度、兩題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "馬立克病 MD Marek's disease 大方向 腫瘤 T細胞 淋巴瘤 免疫抑制 考試方向",
    snippet: "MD的定位：疱疹病毒T細胞淋巴瘤、毒力漸強、第一個抗腫瘤疫苗但不防感染；要抓血清型、傳播、病型、診斷、鑑別。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "neoplasia", sectionName: "家禽腫瘤性疾病總覽",
    keywords: "家禽腫瘤 感染性 非感染性 MDV ALV REV 疱疹病毒 反轉錄病毒",
    snippet: "感染性與非感染性腫瘤比較；MD（疱疹DNA）、禽白血病與網狀內皮增生症（反轉錄RNA）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "virology", sectionName: "病原與血清型",
    keywords: "Mardivirus Gallid herpesvirus 2 dsDNA 175kb 血清型 1 2 3 CVI988 Rispens SB-1 HVT 火雞疱疹病毒 vv+MDV vvMDV vMDV mMDV",
    snippet: "疱疹病毒科Mardivirus屬；三血清型：1型致腫瘤（CVI988）、2型SB-1、3型HVT。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "epidemiology", sectionName: "宿主與傳播",
    keywords: "宿主 家雞 傳播 空氣 羽毛毛囊上皮 FFE 皮屑 終身帶毒 年紀越小 母雞",
    snippet: "經羽毛毛囊上皮排毒、皮屑空氣吸入；終身帶毒；越小越易發病；母雞腫瘤多。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "pathogenesis", sectionName: "致病機轉",
    keywords: "致病機轉 吸入 肺 吞噬細胞 B細胞 T細胞 溶細胞期 潛伏 轉形 meq 免疫抑制",
    snippet: "吸入→肺→B細胞→活化T細胞（1週）→潛伏T細胞轉形（3週）→神經與內臟淋巴瘤；毛囊排毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "clinical", sectionName: "臨床型與病型",
    keywords: "潛伏期4週 6週齡 典型 急性 急性溶細胞型 早期死亡症候群 暫時性麻痺 神經型 坐骨神經 內臟型 腺胃 燒瓶 卵巢 花椰菜 皮膚型 毛囊 眼型 灰眼 瞳孔變形",
    snippet: "臨床型依毒力；四種病型：神經（坐骨神經單側腫大）、內臟（腺胃燒瓶、卵巢花椰菜）、皮膚（毛囊）、眼（灰眼）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "diagnosis", sectionName: "診斷",
    keywords: "診斷 腫瘤非感染 OIE 多形性 淋巴細胞 病毒分離 CEF DEF PCR meq 疫苗株 野外株 羽毛尖 IFA 細胞依附性 中和抗體",
    snippet: "確診要診斷腫瘤非感染；PCR meq區分疫苗株與野外株；細胞依附性病毒，中和抗體只擋游離病毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "differential", sectionName: "MD／LL／RE 鑑別",
    keywords: "鑑別 淋巴性白血病 LL 網狀內皮增生症 RE 16週 華氏囊 濾泡間 濾泡內 結節 神經病變",
    snippet: "MD、LL、RE比較表：年齡、麻痺、神經、華氏囊瀰漫/濾泡間vs結節/濾泡內、肝脾。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "vaccine", sectionName: "疫苗與疫苗失敗",
    keywords: "疫苗 第一個抗腫瘤疫苗 HVT SB-1 CVI988 雙價 in ovo 蛋內接種 17-18天 液態氮 -196 解凍90秒 1小時 疫苗失敗 母源抗體 抗生素 Aureomycin Terramycin 台灣",
    snippet: "疫苗組合與蛋內接種；液態氮保存與配製；台灣量身訂做計畫；疫苗失敗原因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 馬立克病",
    snippet: "依講義推測的考法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 馬立克病",
    snippet: "七條考前重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 8, weekTitle: "馬立克病 (MD)",
    url: "大四上/禽病學/week08_馬立克病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 馬立克病 MD",
    snippet: "12題：血清型、傳播、病型、機轉、疫苗不防感染、鑑別、保存、PCR、疫苗失敗、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "禽白血病 ALV 網狀內皮增生症 REV 反轉錄病毒 大方向 腫瘤 免疫耐受 考試方向",
    snippet: "兩種反轉錄病毒腫瘤；無疫苗只能清除；ALV垂直傳播造成免疫耐受；REV汙染疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "alv", sectionName: "ALV 病毒與亞群",
    keywords: "Alpharetrovirus ssRNA provirus 前病毒 gag p27 pol env gp85 亞群 A B C D E J 內源性 外源性 慢性轉形 急性轉形 LTR 原致癌基因 ALV-K",
    snippet: "ALV構造與蛋白（p27、gp85決定亞群）；慢性vs急性轉形；亞群A–J與E內源性不致腫瘤；ALV-K。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "transmission", sectionName: "傳播與 V／A／S 判讀",
    keywords: "水平傳播 垂直傳播 免疫耐受 immune tolerance V+A-S+ 病毒血症 抗體 排毒 配子 內源性 EAV-HP ALV-J",
    snippet: "外源性水平（J>A）與垂直（母雞→蛋→免疫耐受）；內源性經配子；V/A/S四種組合判讀。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "allesions", sectionName: "臨床與病變：LL 與 ML",
    keywords: "淋巴性白血病 LL ALV-A 4個月 腹部膨大 華氏囊 結節 骨髓性白血病 ML ALV-J 肝脾腫大 17週 9週 20週",
    snippet: "症狀非特異；LL（ALV-A、4月齡以上、華氏囊結節）vs ML（ALV-J、肝脾腫大）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "alcontrol", sectionName: "診斷、清除與處置",
    keywords: "病毒分離 黃金標準 PCR RT-PCR 多重PCR p27 ELISA DF-1 無CPE 清除 eradication 胎糞 蛋白 陰道拭子 HPRS-103 淘汰 空欄四週",
    snippet: "診斷方法與困難；清除歷史與ALV-J清除計畫採樣；場內處置。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "re", sectionName: "REV 病毒與疾病",
    keywords: "REV Gammaretrovirus 無亞群 A株 非缺陷 helper T株 缺陷 v-rel 矮小症候群 runting 白羅曼鵝 土番鴨 昆蟲 蚊 禽痘疫苗 馬立克疫苗 汙染 LTR",
    snippet: "REV：A株非缺陷helper、慢性、矮小症候群；T株缺陷v-rel急性；台灣鴨鵝病例；昆蟲傳播與疫苗汙染；無疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "differential", sectionName: "MD／LL／ML／RE 鑑別",
    keywords: "鑑別 MD LL ML RE 年齡 4週 14週 水平 垂直 神經 眼 羽毛毛囊 免疫抑制 免疫耐受",
    snippet: "四病比較：MD最早、只水平、神經與眼；LL/ML/RE >14週、可垂直；兩份講義年齡數字差異。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 禽白血病",
    snippet: "依講義推測的考法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 禽白血病 網狀內皮增生症",
    snippet: "八條考前重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 9, weekTitle: "禽白血病與網狀內皮增生症",
    url: "大四上/禽病學/week09_禽白血病與網狀內皮增生症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 ALV REV 免疫耐受",
    snippet: "12題：亞群、gp85、免疫耐受、p27 ELISA、LL vs ML、轉形、DF-1、REV、四病鑑別、兩題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 傳染性華氏囊病 (IBD)",
    snippet: "1 大方向與重點摘要 傳染性華氏囊病的大方向 這是什麼病 由 傳染性華氏囊病病毒（IBDV） 引起的小雞急性、高傳染力病毒病，又稱 甘保羅病（Gumboro d…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "immune", sectionName: "禽類免疫與華氏囊",
    keywords: "禽類免疫系統與華氏囊 Avian Immune System 淋巴器官 華氏囊的歷史與 B 細胞發育 雞的體液免疫 傳染性華氏囊病 (IBD)",
    snippet: "先懂華氏囊在免疫裡的角色，才知道為什麼 IBD 會讓雞「什麼疫苗都打不起來」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "virus", sectionName: "病原與毒力分型",
    keywords: "病原與毒力分型 Etiology 病毒特性 血清型與毒力分型 傳染性華氏囊病 (IBD)",
    snippet: "記住三個數字：2 段雙股 RNA、2 個血清型（只有 1 型致病）、死亡率 20% 與 5% 兩個切點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "pathogenesis", sectionName: "傳播與致病機轉",
    keywords: "傳播與致病機轉 Transmission & Pathogenesis 傳播 致病機轉與年齡 傳染性華氏囊病 (IBD)",
    snippet: "同一個病毒，雞幾週齡被感染決定了結局：太小 → 一輩子免疫抑制；3–6 週 → 急性病死。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "clinical", sectionName: "臨床症狀",
    keywords: "臨床症狀 Clinical Signs 兩種病型 死亡率 傳染性華氏囊病 (IBD)",
    snippet: "急性型看得到：水樣下痢、啄肛、站不起來；免疫抑制型看不到，只看到「長不好、疫苗失效」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "lesions", sectionName: "肉眼與組織病變",
    keywords: "肉眼與組織病變 Lesions 華氏囊的時間變化 其他肉眼病變 組織病變 傳染性華氏囊病 (IBD)",
    snippet: "華氏囊的大小會「先腫後縮」：看到腫大出血是急性期，看到萎縮可能是後期或變異株。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "diagnosis", sectionName: "實驗室診斷",
    keywords: "實驗室診斷 Diagnosis 方法總覽 病毒分離 分子定型與抗體檢測 傳染性華氏囊病 (IBD)",
    snippet: "IBD 的診斷不只要「有沒有」，還要「是哪一型」：vvIBDV、classical、variant 還是疫苗株。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "virulence", sectionName: "毒力差異與 vvIBDV",
    keywords: "毒力差異與超強毒株 Virulence & vvIBDV 各型對華氏囊的影響 的特徵 傳染性華氏囊病 (IBD)",
    snippet: "把各型 IBDV 對華氏囊的影響排在時間軸上，就能看出「疫苗株會再生、野外株會萎縮」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "vaccine", sectionName: "預防與疫苗",
    keywords: "預防與疫苗 Prevention & Vaccination 預防與控制 移行抗體空窗期 不同毒力疫苗的取捨 台灣圓桌會議推薦的免疫計畫 傳染性華氏囊病 (IBD)",
    snippet: "IBD 疫苗的核心矛盾：移行抗體會中和疫苗，但移行抗體掉下去又會讓野外株趁虛而入；疫苗太強又會傷華氏囊。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "differential", sectionName: "鑑別比較",
    keywords: "鑑別比較 Differential Diagnosis IBD 與 IB：名稱相近，完全不同的病 會造成免疫抑制的病 跨講義整理 傳染性華氏囊病 (IBD)",
    snippet: "把會造成免疫抑制、或會在華氏囊留下病變的病放在一起比。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 傳染性華氏囊病 (IBD)",
    snippet: "11 考試方向（推測） 注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法 答題重點 IBDV 分類與構造 Birn…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 10, weekTitle: "傳染性華氏囊病 (IBD)",
    url: "大四上/禽病學/week10_傳染性華氏囊病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 傳染性華氏囊病 (IBD)",
    snippet: "12 練習題 Practice Quiz 選擇題 Q1. 傳染性華氏囊病病毒（IBDV）的構造，何者正確？ (A) 有封套、單股 RNA (B) 無封套、雙股 …"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 雞傳染性貧血 (CIA)",
    snippet: "1 大方向與重點摘要 雞傳染性貧血的大方向 這是什麼病 由 雞貧血病毒（Chicken Anemia Virus, CAV；又稱 CIAV） 引起的 再生不良性…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "virus", sectionName: "病原",
    keywords: "病原 Etiology 名稱與重要性 經濟損失 肉雞 病毒特性 雞傳染性貧血 (CIA)",
    snippet: "CAV 是講義裡最小、最耐的病毒：小到只有 2.3 kb，耐到 70°C 一小時都殺不死。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "pathogenesis", sectionName: "傳播與致病",
    keywords: "傳播與致病機轉 Transmission & Pathogenesis 傳播 標的細胞 年齡抵抗性 感染後的血液變化 雞傳染性貧血 (CIA)",
    snippet: "CIA 的發病很早（孵化後 3 週內），所以「病毒從哪來」答案多半是母雞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "clinical", sectionName: "臨床症狀與病變",
    keywords: "臨床症狀與病變 Clinical Signs & Lesions 臨床症狀 藍翅病與出血 骨髓、胸腺與脾臟 組織病變 雞傳染性貧血 (CIA)",
    snippet: "三條線索連起來：貧血（蒼白、骨髓變黃）＋出血（血小板少）＋免疫抑制（胸腺萎縮、二次感染）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "diagnosis", sectionName: "診斷",
    keywords: "診斷 Diagnosis 診斷要點 雞傳染性貧血 (CIA)",
    snippet: "CIA 有一個現場就能做的數字：血容比（PCV）≤ 27%。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "control", sectionName: "疫苗與防治",
    keywords: "疫苗與防治 Prevention & Control 疫苗 生物安全 台灣圓桌會議結論 雞傳染性貧血 (CIA)",
    snippet: "CIA 疫苗的邏輯和 IBD 不一樣：小雞太小不能打（疫苗本身會致病），所以打媽媽，讓移行抗體保護小雞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "differential", sectionName: "鑑別比較",
    keywords: "鑑別比較 Differential Diagnosis 小雞免疫抑制病比較 雞傳染性貧血 (CIA)",
    snippet: "講義列出的鑑別診斷是 MD、REV、IBD：都是會讓小雞免疫抑制、或造成淋巴器官病變的病毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 雞傳染性貧血 (CIA)",
    snippet: "8 考試方向（推測） 注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法 答題重點 病毒分類與構造 環狀病毒；無封套…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 11, weekTitle: "雞傳染性貧血 (CIA)",
    url: "大四上/禽病學/week11_雞傳染性貧血.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 雞傳染性貧血 (CIA)",
    snippet: "9 練習題 Practice Quiz 選擇題 Q1. 雞貧血病毒（CAV）的基因體是？ (A) 環狀單股 DNA，約 2.3 kb (B) 雙股 RNA，兩段…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 家禽里奧病毒感染症 (ARV)",
    snippet: "1 大方向與重點摘要 家禽里奧病毒感染症的大方向 這是什麼病 由 禽呼腸孤病毒（Avian Reovirus, ARV；台灣常稱「里奧病毒」） 引起。病毒普遍存…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "virus", sectionName: "病原",
    keywords: "病原 Etiology 病毒特性 家禽里奧病毒感染症 (ARV)",
    snippet: "「Reo」三個字母就是這個病毒的故事：在呼吸道與腸道找到、卻一開始找不到對應疾病的「孤兒」病毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "host", sectionName: "宿主、年齡與傳播",
    keywords: "宿主、年齡與傳播 Host & Transmission 宿主與年齡抵抗性 病毒性關節炎與混合感染 傳播 潛伏期與接種途徑 家禽里奧病毒感染症 (ARV)",
    snippet: "年齡越小越敏感，但症狀要到 4–5 週齡才看得出來：感染可能在剛孵出時就發生了。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "clinical", sectionName: "臨床症狀",
    keywords: "臨床症狀 Clinical Signs 症狀 經濟損失 家禽里奧病毒感染症 (ARV)",
    snippet: "肉雞場看到一批雞「走路怪、長不大、羽毛亂」，死亡卻不多，就要想到里奧病毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "lesions", sectionName: "肉眼與組織病變",
    keywords: "肉眼與組織病變 Lesions 關節與肌腱 其他病變 組織病變 家禽里奧病毒感染症 (ARV)",
    snippet: "病變集中在足關節（hock）與腓腸肌腱；剪開關節看關節液是現場最快的鑑別法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "diagnosis", sectionName: "診斷",
    keywords: "診斷 Diagnosis 診斷方法 家禽里奧病毒感染症 (ARV)",
    snippet: "因為正常雞也帶 ARV，診斷要把病毒、病變、抗體一起看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "control", sectionName: "預防與疫苗",
    keywords: "預防與疫苗 Prevention & Control 生物安全 疫苗 家禽里奧病毒感染症 (ARV)",
    snippet: "病毒耐、雞會長期排毒，所以要清場與隔離；疫苗主要打種雞，讓移行抗體擋住最敏感的前 2–3 週。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "differential", sectionName: "鑑別比較",
    keywords: "鑑別比較 Differential Diagnosis 關節炎與跛行 同為 Reoviridae 的禽病毒 與其他免疫抑制病的關係 家禽里奧病毒感染症 (ARV)",
    snippet: "肉雞跛行、關節腫脹時要一起想的病原。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向 推測 家禽里奧病毒感染症 (ARV)",
    snippet: "9 考試方向（推測） 注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法 答題重點 病毒分類與構造 Reovirid…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 12, weekTitle: "家禽里奧病毒感染症 (ARV)",
    url: "大四上/禽病學/week12_呼腸孤病毒.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 家禽里奧病毒感染症 (ARV)",
    snippet: "10 練習題 Practice Quiz 選擇題 Q1. 禽呼腸孤病毒（ARV）的構造，何者正確？ (A) 有封套、單股 RNA (B) 無封套、雙股 RNA、…"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 ",
    snippet: "期中考古總覽：收錄範圍、出題規律、注意事項。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "chen2022", sectionName: "2022 期中（單選＋多選）",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 陳慧文 NOT",
    snippet: "單選 5 題（10%）、多選 15 題中保留可辨識的 10 題（30%）。考卷沒有答案，以下答案依講義判斷。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "chen2016", sectionName: "2016 期中（選擇 20＋問答）",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 陳慧文 甲類動物傳染病 HI ILT IB 如何區別診斷 OIE WOAH 怎麼定義新城病的 禽腦脊髓炎 AE 疫苗最適合在什麼 年齡注射 為什麼 由表格計算血清 保護終點 PD",
    snippet: "選擇 20 題（60%）＋問答 4 題（40%）。選擇題旁有學長姐手寫的答案，大多與講義一致；第 7 題不一致，見詳解。第 13、20 題的 C、D 選項照片拍不到，是上傳者補寫的。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "chen2023", sectionName: "2023 期中（問答，回憶）",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 陳慧文 為什麼 IB 有疫苗 還是沒辦法完全清 禽流感的病原型 如何做實驗室診斷 WOAH 新城病的病原型 ILT 怎麼區別診斷 列出三個會感染鸚 鵡的病毒性疾病 並說明症狀",
    snippet: "學長姐考後回憶「全手寫」的 5 題。和 2016 年問答重複度很高：ILT／IB 鑑別、WOAH 定義每年都出現。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "wu111", sectionName: "111 學年期中",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 吳乃慧 解剖時發現雞的骨 髓嚴重褪色 喪失血色 組織病理學檢測見 到大量骨髓實質被 脂肪組織取代 最可能是由下列何 種疾病的病原所致 為下列何者 造成雞產蛋下降症 的病原為下列何者 雞傳染性喉頭氣管 炎於喉頭氣管處常 見乾酪樣塊狀病灶 此現象常需與下列 何種疾病如何做類 症鑑別 下列哪一亞群的家 禽白血病病毒 為內源性病毒 下列關於家禽里奧 病毒感染症 之敘述 下列何者 傳染性華氏囊病 的病變 分別為何種臟器 圖片為雞的腦組織 之特徵性病變 依此病變推斷最可 能的疾病為 由雞的 排毒至環境中 依症狀及病變可以 下列哪些疾病會造 成禽類免疫抑制 有幾種血清型 這幾種血清型間是 否具交叉保護效果 請簡單解",
    snippet: "選擇 7 題（21 分）、填空 4 題（24 分）、問答 2 題（15 分）。和 109 學年重複很多題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "wu109", sectionName: "109 學年期中",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 吳乃慧 於台灣雞隻最常見 致病性最強的球蟲 及其主要寄生的部 位分別為下列何者 造成雞產蛋下降症 的病原為下列何者 下列有關禽痘 之敘述 傳染性華氏囊病病 對下列何種細胞的 毒殺力最強 下列何種病毒感染 可以引起雞之病毒 性關節炎 圖片為雞的腦組織 依此病變推斷最可 能的疾病為 圖片為火雞 考卷寫家禽 的肝臟 雞傳染性貧血 較好發於小雞或成 本病引起免疫抑制 的原因是因為病毒 淋巴球前驅細胞 鴨病毒性肝炎 只發生在成鴨還是 幼齡鴨 為本病主要的特徵 養禽場有哪些生物 安全相關危險因子 請提出 項加強養禽場生物 安全之措施 依症狀及病變可以 分為哪 如何與 做區別診斷 有幾種血清型 這幾種血清型間是 否",
    snippet: "選擇 5 題、填空 5 題、問答 4 題。當年範圍比今年大（含球蟲、黑頭病、鴨病毒性肝炎），沒有講義的題目標 補充。投影片上的紅字是老師當年公布的答案。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/禽病學/期中考古.html",
    section: "repeat", sectionName: "重複出現的考點",
    keywords: "期中考古 考古題 手寫題 填空 問答 禽病學 ",
    snippet: "把兩位老師歷年重複出現的題目整理成一張表，考前最後看這張。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 ",
    snippet: "期中統整的使用方式與收錄範圍。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "master", sectionName: "一頁總表",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 呼吸道與全身性病毒 免疫抑制與淋巴器官病毒 腫瘤病毒 寵物鳥病毒",
    snippet: "每個病一列。看欄位橫著比，就是鑑別；看一列直著讀，就是這個病的全貌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "vaccine", sectionName: "疫苗時間表",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 疫苗打誰？ 各病疫苗時間、型別、途徑 沒有疫苗的病怎麼防",
    snippet: "先看「疫苗打在誰身上」這張表，最容易混；再看各病的時間表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "diagnosis", sectionName: "診斷方法",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 雞胚與細胞怎麼接種 各病的診斷重點",
    snippet: "雞胚接種的位置是最常被拿來鑑別的：ND、AI、IB 用尿囊腔，ILT 用 CAM，AE 用卵黃囊（AE 沒有講義）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "lookup", sectionName: "症狀反查",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 各病「哪些會」的集合題",
    snippet: "臨床與考試都是從「看到什麼」開始，這張表倒著查。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "treat", sectionName: "治療與處置",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 通用生物安全（總論與種禽）",
    snippet: "講義裡沒有任何一個病毒病列出特效治療（IB、ALV、REV、PDD 明寫沒有），重點是預防、淘汰與支持療法；「講義未列」不等於一定沒有，只是講義沒寫。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "numbers", sectionName: "數字速背",
    keywords: "期中統整 禽病學 疫苗 診斷 治療 防治 一覽表 病原性判定三兄弟 WOAH 定義與切位序列 年齡、天數與數值",
    snippet: "期中最常被問的數字，按主題放在一起。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/禽病學/期中統整.html",
    section: "etym", sectionName: "病原名稱字義",
    keywords: "病原名稱 學名 字義 字源 拆字 Orthomyxoviridae Paramyxoviridae influenza Newcastle velogenic lentogenic Coronavirus corona Iltovirus Gallid herpesvirus Birnaviridae Gumboro Gyrovirus Anelloviridae apoptin Reovirus orphan Mardivirus Marek retrovirus reticuloendotheliosis bornavirus proventriculus polyomavirus circovirus PBFD",
    snippet: "期中範圍病原學名拆成字根，對上病的特徵；正黏液 vs 副黏液、GaHV-1 vs 2、三個環等易混淆名稱。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期末統整 禽病學 期末 收錄範圍 21 份講義 ",
    snippet: "期末統整的使用方式與收錄範圍（21 份講義，含細菌、原蟲、披衣菌）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "器官病變地圖",
    url: "大四上/禽病學/器官病變地圖.html",
    section: "map", sectionName: "器官病變地圖",
    keywords: "器官病變地圖 解剖圖 雞 外觀 內臟 部位 病變 肉眼病變 組織切片 照片 肝臟 脾臟 心包炎 氣囊炎 盲腸 小腸 嗉囊 腎臟 卵巢 輸卵管 關節 足墊 雞冠 肉垂 眶下竇 腦 骨髓 卵黃囊 腹水",
    snippet: "互動雞隻解剖圖：點外觀或內臟部位，列出期末 32 個疾病在該處的病變與講義照片；也可選單一疾病看它打哪些部位。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "membrane", sectionName: "偽膜：哪些病有、好不好剝、為什麼",
    keywords: "偽膜 pseudomembrane 剝落 不易剝落 易剝落 diphtheritic 禽痘白喉型 ILT 維生素 A 缺乏 念珠菌 壞死性腸炎 Turkish towel 鴨瘟 偽膜性潰瘍 水禽小病毒 纖維性圓柱 包涵體 Bollinger",
    snippet: "偽膜好不好剝看壞死多深：禽痘、NE 黏得牢；ILT、念珠菌一撥就掉；喉頭偽膜三步鑑別。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "capd3", sectionName: "鈣、磷、維生素 D3：生理調控與缺乏",
    keywords: "鈣 磷 維生素 D3 vitamin D calcitriol 1,25(OH)2D3 25(OH)D3 1α-羥化酶 副甲狀腺 PTH parathyroid hormone 續發性副甲狀腺機能亢進 羥基磷灰石 hydroxyapatite 鈣磷乘積 植酸磷 phytate 佝僂病 rickets 生長板 增殖區 肥大區 血管侵入 軟骨內骨化 骨軟化 籠飼蛋雞疲勞症 cage layer fatigue 低血鈣 鈣過多 相對性缺磷 光照不足",
    snippet: "鈣磷是材料、D3 是讓腸道吸收的鑰匙、PTH 只看血鈣：缺鈣／D3 → 低血鈣 → 副甲狀腺增生、血管幾乎沒有侵入；缺磷血鈣不低 → 副甲狀腺小、肥大區厚、血管有侵入；附調控圖與 5 題練習。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "antifungal", sectionName: "硫酸銅與 nystatin",
    keywords: "硫酸銅 CuSO4 nystatin 耐絲菌素 多烯類 polyene 麥角固醇 ergosterol amphotericin B 抗黴菌 麴菌病 念珠菌病 墊料 飲水 2000 倍 口服不吸收 Hyamine 1622 四級銨 嗉囊黴菌病",
    snippet: "麴菌病用 nystatin＋硫酸銅處理墊料減少孢子（無有效治療）；念珠菌病爆發時飲水加 2000 倍硫酸銅；nystatin 打麥角固醇、不抗細菌、口服不吸收；國考答 Hyamine 1622。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "granuloma", sectionName: "肉芽腫：跟哪些病有關",
    keywords: "肉芽腫 granuloma 白色結節 多核巨細胞 類上皮細胞 乾酪樣 麴菌病 aspergillosis 家禽結核病 Mycobacterium avium 抗酸 雛白痢 Pullorum 腦肉芽腫 肉芽腫性卵巢炎 Hjarre's disease coligranuloma 大腸桿菌肉芽腫 耶氏桿菌 糞腸球菌 毛滴蟲 肉芽腫性肌炎 菌苗 馬立克 腫瘤",
    snippet: "肉芽腫是把清不掉的病原包起來的慢性炎症；麴菌病（肺氣囊）、結核（肝脾腸骨髓、成禽、抗酸）、雛白痢（雛雞多器官與腦）、Hjarre's（大腸桿菌：肝盲腸腸繫膜）；附構造圖、三步鑑別與 4 題練習。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "vacspread", sectionName: "疫苗的水平傳播",
    keywords: "疫苗 水平傳播 垂直傳播 活毒疫苗在雞群中循環 cycling 散毒 排毒 MD 馬立克 羽毛毛囊 IBD ND IB AE 平飼 籠飼 漏接 半劑量 H52 rolling reaction 死菌 MG 產蛋雞水平傳播",
    snippet: "活毒疫苗在雞體內複製後排出、傳給同群＝水平傳播；IBD、ND、IB、AE 循環好，MD 幾乎不傳（每隻都要打）；平飼會補打、籠飼漏接就漏接；區分疫苗經蛋傳播與病原水平傳播。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "mgms", sectionName: "MG vs MS 黴漿菌比較",
    keywords: "MG MS Mycoplasma gallisepticum synoviae 黴漿菌 CRD CCRD 火雞傳染性鼻竇炎 傳染性滑膜炎 跗關節 腳墊 不化膿 蛋殼尖端異常 EAA 介蛋傳播 4-6 週 潛伏期 6-21 11-21 12-16 天 F 株 6/85 TS-11 MS-H 煎蛋樣菌落 無細胞壁 SPA 種蛋浸浴",
    snippet: "MG 打呼吸道（CRD、CCRD、火雞鼻竇炎），MS 打關節滑膜（不化膿）與蛋殼尖端；MS 傳得更快、介蛋感染後 4–6 週最高；台灣 MG 有疫苗、MS 無；含數字整理表與跛腳鑑別。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "chlamydia", sectionName: "披衣菌是什麼菌",
    keywords: "披衣菌 Chlamydia psittaci 細菌 絕對細胞內寄生 能量寄生 ATP 原體 EB elementary body 網狀體 RB reticulate body 包涵體 四環素 氯四環素 45 天 立克次體 披衣體 黴漿菌 病毒 雞胚 小白鼠 細胞培養",
    snippet: "披衣菌是細菌但只能住在細胞裡；EB 傳染、RB 分裂；四環素類、45 天長療程；國考分類答披衣體不是立克次體；附生活史圖與披衣菌／黴漿菌／細菌／病毒對照。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "vertical", sectionName: "垂直（經蛋）傳播",
    keywords: "垂直傳播 經蛋 經卵巢 介蛋 介卵 種蛋 雛白痢 家禽傷寒 Enteritidis Arizonae MG MS 披衣菌 水禽小病毒 家禽霍亂 傳染性鼻炎 DVH aMPV 大腸桿菌 蛋殼汙染 慢性帶原 種禽篩檢 疫苗 防治",
    snippet: "會垂直的要跑得到卵巢或輸卵管、讓母禽慢性帶原：沙門 4、黴漿 2、披衣菌、水禽小病毒；霍亂、鼻炎、DVH、aMPV 不會；每病附有無疫苗與怎麼防。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "novaccine", sectionName: "台灣沒有疫苗的病",
    keywords: "沒有疫苗 無疫苗 不靠疫苗 未核准 禁用 麴菌病 念珠菌病 黃麴毒素 黑頭病 白冠病 坦布蘇 DVE 鴨瘟 HNEG 雛白痢 家禽傷寒 MS MS-H 披衣菌 傳染性鼻炎 球蟲 防蚊 庫蠓",
    snippet: "依為什麼沒有分四組：黴毒蟲、靠蟲傳、水禽台灣沒有、細菌例外；每病附怎麼防；陷阱：傳染性鼻炎與球蟲有疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "liver", sectionName: "肝臟壞死灶與結節",
    keywords: "肝臟 壞死點 壞死斑 結節 家禽霍亂 白色壞死點 黑頭病 菊花狀 同心圓 火山口 潰瘍性腸炎 淺黃色壞死斑 門脈 家禽結核病 雛白痢 白冠病 出血斑 DVH DVE 黃麴毒素 葡萄球菌 綠肝 E. tenella 球蟲 肉毒 肝包膜炎 盲腸乾酪栓",
    snippet: "血流帶來是散在小白點（霍亂、雛白痢）、門脈從腸帶來是大片有形狀壞死（黑頭病菊花、潰瘍性腸炎淺黃斑）、慢性是結節（結核）；球蟲與肉毒肝沒事；黑頭病 vs E. tenella 對照。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期末專題 跨章節 概念 討論 專題目錄 讀書補充Note 索引",
    snippet: "期末複習時問到的跨章節概念集中頁，一題一節；附期末各章讀書補充Note索引。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "immuno", sectionName: "免疫抑制：IBD、CIA",
    keywords: "免疫抑制 IBD CIA MD 傳染性華氏囊病 雞傳染性貧血 馬立克病 B 細胞 T 細胞 華氏囊 胸腺 骨髓 誘因 伺機感染 葡萄球菌 潰瘍性腸炎 壞疽性皮膚炎 球蟲 緊迫",
    snippet: "IBD、CIA、MD 打掉雞的免疫，伺機型的病就趁虛而入，所以期末很多病把它們列為誘因；附國考 105-2 第 35 題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "types", sectionName: "幾型幾型怎麼背",
    keywords: "血清型 毒素型 基因型 型別 肉毒 C 型 A C E 人類 A B E F 壞死性腸炎 type A C G NetB 家禽霍亂 1:A 傳染性鼻炎 Page C RA 1 2 6 10 大腸桿菌 O78 aMPV B 型 DHAV-2 披衣菌 基因型 交叉保護",
    snippet: "每個病只抓台灣／最常見型與疫苗型；肉毒家禽看 C、人是 A B E F；型別重要是因為交叉保護。附國考 106-1、108-1、112-2 肉毒題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "gram", sectionName: "革蘭氏、芽孢、厭氧",
    keywords: "革蘭氏陽性 革蘭氏陰性 Gram 細胞壁 肽聚糖 外膜 LPS 內毒素 結晶紫 番紅 酒精脫色 MacConkey penicillin 抗酸 無細胞壁 芽孢 endospore 厭氧 兼性厭氧 CO2 燭罐 梭菌 共同特性 芽孢化",
    snippet: "革蘭氏看細胞壁（染色、MacConkey、內毒素、penicillin）；芽孢是耐環境的休眠型態；厭氧決定在哪裡長。附細胞壁、染色步驟、芽孢循環、氧氣需求圖與期末細菌一覽表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "tests", sectionName: "鑑定與檢驗試驗",
    keywords: "MacConkey 膽鹽 結晶紫 腸內菌 腸道環境 不長 特殊培養條件 NAD V因子 CO2 gentamicin 含蛋培養基 活細胞 Frey 綠膿桿菌 明膠液化 gelatinase 醣類發酵 酚紅 indole 吲哚 色胺酸 Kovács ornithine decarboxylase 鳥胺酸脫羧酶 腐胺 雷氏桿菌 RA 家禽霍亂 Pasteurella 鑑別 鑑定 試驗 生化試驗 凝固酶 coagulase 甘露醇 mannitol catalase oxidase indole H2S ornithine 明膠液化 糖發酵 MacConkey XLD EMB Tergitol 血液瓊脂 溶血 衛星現象 NAD 燭罐 抗酸染色 兩端濃染 PAS GMS 浮游法 全血凝集 平板凝集 SPA 試管凝集 HA HI 力價 ELISA 中和試驗 VN IFA 雞胚 CAM 痘斑 TOC PCR RT-PCR ct 決策樹 S. aureus S. epidermidis MacConkey 腸內菌 不長 長 粉紅 無色 2025 期末多選",
    snippet: "五類試驗各在看什麼（染色、培養基、生化、血清學、分子），期末細菌鑑定決策樹與凝集、HA、HI、ELISA 原理圖。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "maternal", sectionName: "移行抗體（母源抗體）",
    keywords: "移行抗體 母源抗體 maternal antibody MDA 被動免疫 IgY IgA IgM 卵黃 蛋白 半衰期 4 天 保護缺口 immunity gap 中和活毒疫苗 延後接種 IBD ND CIA 種雞 種鴨 DVH 卵黃抗體 aMPV 1 日齡 抗體力價",
    snippet: "移行抗體是母雞經蛋傳給小雞的被動抗體；保護小雞也會中和活毒疫苗，半衰期約 4 天，疫苗要選在缺口與干擾之間；含傳遞與保護缺口圖、各病處理方式。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "serum", sectionName: "血清、血漿與採血管",
    keywords: "血清 血漿 serum plasma 纖維蛋白 抗凝劑 EDTA citrate oxalate 肝素 heparin 血鈣 凝固 鉀離子 總蛋白 採血管 紅頭 紫頭 綠頭 藍頭 黃頭 SST 溶血 冰塊 保溫 測離子 翼靜脈 全血 NT-proBNP cTnI fTnI 肌鈣蛋白 心臟標記 犬貓",
    snippet: "血清是凝固後的液體、血漿是加抗凝劑的液體；EDTA、citrate、oxalate 抓血鈣，測離子用肝素；附製備示意圖、採血管對照、現場採血處理、犬貓 NT-proBNP 與肌鈣蛋白為何用黃頭管（補充）與 5 題練習。"
  },
  {
    subject: "易錯題統整", semester: "國考", week: null, weekTitle: "易錯題統整",
    url: "國考/易錯題統整.html",
    section: "poultry", sectionName: "禽病學",
    keywords: "易錯題 釋疑 再解釋 國考 練習題 肉毒 沒有病變 神經組織病變 乙醯膽鹼 弛緩性麻痺 馬立克病 鑑別",
    snippet: "跨科錯題本：複習時請 Claude 再解釋一次的國考題與練習題，依科目分組；禽病學第 1 題：肉毒中毒為什麼剖檢沒有病變。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "master", sectionName: "一頁總表",
    keywords: "aMPV 腫頭症候群 禽痘 鴨病毒性肝炎 DVH 鴨瘟 DVE 水禽小病毒 HNEG 坦布蘇 麴菌病 念珠菌 黃麴毒素 佝僂病 腹水症 家禽霍亂 傳染性漿膜炎 雷氏桿菌 傳染性鼻炎 大腸桿菌症 MG MS 雛白痢 家禽傷寒 副傷寒 葡萄球菌 結核 潰瘍性腸炎 壞死性腸炎 肉毒中毒 壞疽性皮膚炎 球蟲 黑頭病 白冠病 披衣菌 鸚鵡熱 ",
    snippet: "期末範圍病毒、細菌、黴菌、非傳染性、原蟲、披衣菌的病原、臨床、診斷、疫苗、防治總表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "general", sectionName: "生產與免疫總論",
    keywords: "育種金字塔 孵化 華氏囊 IgY 母源抗體 接種途徑 飲水免疫 噴霧 抗體判讀 樣本數 CV VI ",
    snippet: "家禽生產、免疫器官、疫苗接種途徑與抗體力價判讀的重點整理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "vaccine", sectionName: "疫苗時間表",
    keywords: "aMPV 疫苗 禽痘 翼膜 take DVH 卵黃抗體 鴨瘟 禁用 水禽小病毒 疫苗 無疫苗 家禽霍亂 鋁膠 PlpE 漿膜炎 1 2 5 型 傳染性鼻炎 不活化 大腸桿菌 BT-7 MG F 6/85 TS-11 副傷寒 活菌苗 球蟲 早熟株 ",
    snippet: "期末範圍各病疫苗的型別、時間、途徑，以及沒有疫苗的病怎麼防。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "diagnosis", sectionName: "診斷方法",
    keywords: "病毒分離 雞胚 鴨胚 CAM 尿囊腔 TOC 包涵體 Bollinger 核內 細胞質內 細菌培養 MacConkey EMB 兩端濃染 衛星現象 NAD 凝固酶 抗酸染色 全血凝集 試管凝集 SPA 浮游法 血液抹片 ",
    snippet: "病毒分離部位、包涵體、細菌染色培養與鑑定、原蟲與披衣菌檢查法的對照。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "lookup", sectionName: "症狀反查",
    keywords: "症狀反查 角弓反張 環狀帶出血 短嘴 痛風 偽膜 粟粒狀結節 嗉囊 白色下痢 臉腫 跛腳 纖維素性心包炎 弛緩性麻痺 Turkish towel 鮮血便 硫磺黃色便 喀血 結膜炎 ",
    snippet: "看到症狀或病變，該想到哪個病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "sets", sectionName: "集合題：哪些會",
    keywords: "集合題 哪些會 垂直傳播 經卵傳播 人畜共通 兩端濃染 MacConkey 無運動性 革蘭氏陽性 纖維素性漿膜炎 關節腫 臉腫 神經症狀 綠色便 肝壞死 肉芽腫 火雞比雞嚴重",
    snippet: "期末各病依「垂直傳播、人畜共通、兩端濃染、不長 MacConkey」等問法一次列齊。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "treat", sectionName: "治療與處置",
    keywords: "治療 抗生素 不建議抗生素 藥敏 penicillin erythromycin oxytetracycline tiamulin tylosin streptomycin bacitracin 抗球蟲藥 穿梭 輪換 pyrimethamine clopidol 停藥期 ppm 氯四環素 硫酸銅",
    snippet: "期末講義列出的藥物、給藥途徑與停藥期，以及不建議用抗生素的病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "numbers", sectionName: "數字速背",
    keywords: "數字速背 潛伏期 好發年齡 死亡率 血清型 疫苗 週齡 ppm 停藥期 孵化 21 天",
    snippet: "潛伏期、好發年齡、死亡率、血清型與疫苗時間等期末數字。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "etym", sectionName: "病原名稱字義",
    keywords: "病原名稱 學名 字義 字源 拆字 拉丁文 gallinarum gallisepticum synoviae meleagridis multocida anatipestifer paragallinarum Pullorum Eimeria tenella acervulina maxima necatrix praecox mitis Leucocytozoon Chlamydia psittaci Clostridium botulinum perfringens colinum Aspergillus fumigatus flavus Candida albicans",
    snippet: "期末所有病原學名拆成字根，對上病的特徵；三個 gallinarum 等易混淆名稱。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末統整",
    url: "大四上/禽病學/期末統整.html",
    section: "virology", sectionName: "核酸、封套與包涵體",
    keywords: "雙股 單股 DNA RNA 正股 負股 封套 包涵體 核內 質內 嗜酸性 嗜鹼性 Bollinger 痘病毒 疱疹 小病毒 環狀病毒 多瘤 腺病毒 IBD 里奧 複製位置",
    snippet: "用複製位置推病毒的核酸、包涵體位置與染色：DNA 進核、痘病毒例外在細胞質；單股 DNA 與雙股 RNA 的例外。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "疫苗 防治 概念 活毒 死毒 先活後死 KEY POINTS",
    snippet: "疫苗為什麼這樣打、沒有疫苗的病為什麼那樣防；時間表在期末統整。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "livekill", sectionName: "活毒與死毒：差在能不能複製",
    keywords: "活毒 死毒 減毒 不活化 複製 MHC I MHC II CD8 CD4 局部免疫 黏膜免疫 散毒 毒性 保護力 持久 產蛋下降 毒力回歸 油劑 鋁膠",
    snippet: "活毒會複製：黏膜免疫、散毒、接種反應、可能經蛋；死毒不複製：全身抗體高而整齊、逐隻注射；保護力要看哪一種免疫。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "prime", sectionName: "先活後死：初次反應與二次反應",
    keywords: "初次反應 二次反應 primary secondary 記憶細胞 priming boost 打底 加強 間隔 4-6 週 6 週 產蛋前 IgM IgY 保護門檻 里奧",
    snippet: "活毒打底建立記憶細胞，死毒引出又高又久的二次反應；活毒不足死毒效果差；間隔 4–6 週以上、產蛋前完成。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "spread", sectionName: "活毒會散毒、會經蛋：好處與風險",
    keywords: "散毒 循環 cycling rolling reaction 經蛋 垂直傳播 雞傳染性貧血 CIA AE H52 移行抗體 母源抗體 8 週齡 開產前 4 週",
    snippet: "活毒在雞群循環補打但有 rolling reaction；經蛋傳給沒有母源抗體的小雞會致病與免疫抑制，種禽活毒要開產前打完。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "program", sectionName: "看懂接種計畫：三個問題",
    keywords: "接種計畫 aMPV 肺病毒 蛋雞 種雞 肉雞 肉種雞 Boost 補強 全活毒 母源抗體 孵化場 噴霧 1 日齡 2 週齡 高污染",
    snippet: "三問：活毒死毒保護哪裡、雞養多久保護什麼、產蛋期打不打活毒；肉雞看母源抗體高低。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "strategy", sectionName: "防治策略的邏輯：七種手段",
    keywords: "防治 策略 主動免疫 移行抗體 被動免疫 卵黃抗體 根除 篩檢淘汰 生物安全 病媒 誘因 藥敏 無疫苗 原因 血清型 交叉保護",
    snippet: "七種防治手段與為什麼有些病沒有疫苗；球蟲、禽痘移行抗體沒用。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "diseases", sectionName: "期末各疾病防治總表",
    keywords: "麴菌病 念珠菌 黃麴毒素 佝僂病 腹水症 aMPV 禽痘 DVH 鴨瘟 水禽小病毒 HNEG 坦布蘇 葡萄球菌 雛白痢 家禽傷寒 副傷寒 結核 家禽霍亂 漿膜炎 鼻炎 大腸桿菌 UE NE 肉毒 MG MS 球蟲 黑頭病 白冠病 披衣菌 疫苗 防治",
    snippet: "第 13–33 份講義每個病：有無疫苗、主要防治方式、為什麼這樣防。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "sets", sectionName: "集合題：防治角度",
    keywords: "集合題 無疫苗 移行抗體 經蛋傳播 不經蛋 不建議抗生素 藥敏 同血清型 交叉保護 病媒 發痘率",
    snippet: "無疫苗、打種禽、經蛋傳播、不建議抗生素、要藥敏、同血清型等集合題答案。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "exam", sectionName: "相關國考題",
    keywords: "國考 105-1 104-2 112-2 109-2 114-2 115-2 101-1 111-2 99-2 107-1 103-1 104-1 97-1 102-2 疫苗 雛白痢 白冠病 球蟲 早熟株",
    snippet: "疫苗與防治相關國考 17 題：先活後死、開產前打完、雛白痢不用疫苗、白冠病控制病媒等。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "疫苗與防治概念",
    url: "大四上/禽病學/疫苗與防治概念.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 活毒 死毒 先活後死 移行抗體 雛白痢 漿膜炎 NE",
    snippet: "12 題：選擇 11、簡答 1。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/禽病學/期末國考.html",
    section: "overview", sectionName: "怎麼用這頁",
    keywords: "期末國考 國考題 歷屆 專技高考 獸醫傳染病學 病理學 藥理學 公共衛生學 實驗診斷學 六科 禽病學 期末 逐選項詳解 近五年",
    snippet: "期末範圍 21 份講義的歷屆國考題（六科）535 題，依講義順序分章，每個選項都有對錯原因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/禽病學/期末國考.html",
    section: "practice", sectionName: "條件練習（混合抽題）",
    keywords: "混合抽題 隨機 條件練習 錯題 近五年 近十年 國考練習 期末 禽病學",
    snippet: "勾選章節、年份、題數，期末國考題混合隨機出題，一次一題作答並記錄錯題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末國考複習",
    url: "大四上/禽病學/期末國考.html",
    section: "w31", sectionName: "黴漿菌症（MG、MS）",
    keywords: "國考 麴菌 念珠菌 aMPV 禽痘 鴨病毒性肝炎 鴨瘟 葡萄球菌 沙門氏菌 雛白痢 結核 家禽霍亂 漿膜炎 雷氏桿菌 傳染性鼻炎 大腸桿菌 梭菌 壞死性腸炎 肉毒 黴漿菌 MG MS 球蟲 白冠病 黑頭病 披衣菌 鸚鵡熱",
    snippet: "期末各講義對應的國考題：病毒、細菌、黴菌、原蟲、披衣菌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/禽病學/期末讀書地圖.html",
    section: "abstract", sectionName: "大方向：這 21 份在講什麼",
    keywords: "讀書地圖 讀書方法 期末 大方向 骨架 6 格 誘因 免疫抑制 群體醫學 怎麼讀",
    snippet: "期末 21 份講義的四層結構、每個病都問的 6 題骨架與三個貫穿觀念。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/禽病學/期末讀書地圖.html",
    section: "map", sectionName: "讀書地圖",
    keywords: "讀書地圖 心智圖 Heptabase 白板 故事線 免疫抑制鏈 呼吸道複合鏈 腸道鏈 種雞 垂直傳播 鑑別 蟲媒 人畜共通 自我測驗",
    snippet: "互動白板：37 張卡片、九個群組與因果、鑑別連線，可切換自我測驗模式。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/禽病學/期末讀書地圖.html",
    section: "order", sectionName: "讀書順序",
    keywords: "讀書順序 讀書計畫 地基 總論 呼吸道 敗血症 腸道 水禽",
    snippet: "七個區塊的建議讀書順序，以及每區塊讀完要能說出什麼。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/禽病學/期末讀書地圖.html",
    section: "method", sectionName: "每一份怎麼讀",
    keywords: "讀書方法 主動回想 病例句子 鑑別配對 練習題",
    snippet: "每份講義的五步讀法：看地圖、讀大方向、闔上填 6 格、補細節、做題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/禽病學/期末讀書地圖.html",
    section: "final", sectionName: "考前怎麼收尾",
    keywords: "考前 複習 期末統整 集合題 症狀反查 數字速背",
    snippet: "考前用期末統整與地圖自我測驗收尾的方法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期末考古 2025 114學年 禽病學 期末考 吳乃慧 陳慧文 配分 非官方答案 擬答",
    snippet: "2025 期末考卷（吳乃慧 58＋8 分、陳慧文 42%）的配分、範圍與非官方答案說明。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "wufill", sectionName: "吳乃慧・填充題",
    keywords: "期末考古 填充 球蟲 芽孢化 溫度 濕度 氧氣 1:A Pasteurella 血清型 E. tenella 盲腸 白肌病 維生素E 硒 佝僂病 D3 鈣 磷 傳染性鼻炎 衛星現象 C. perfringens C. colinum 肉毒 C型 雛白痢 Pullorum",
    snippet: "填充 9 題 18 格：病原學名、台灣血清型、芽孢化條件、營養缺乏。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "wumcq", sectionName: "吳乃慧・選擇題",
    keywords: "期末考古 Turkish towel 壞死性腸炎 E. necatrix 球蟲 梭菌 CCRD 黴漿菌 大腸桿菌 MS 產蛋 煎蛋樣 Hjarre APEC 黃麴毒素 MacConkey 不長 Riemerella Pasteurella 秋冬 好發季節 白冠病 傳染性鼻炎 麴菌病",
    snippet: "單選 5＋多選 3，逐選項詳解；多選 3 的麴菌病季節標不確定。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "wuessay", sectionName: "吳乃慧・問答與加分題",
    keywords: "期末考古 問答 沙門氏菌 不用抗生素 巨噬細胞 排菌 益生菌 黑頭病 盲腸蟲 Heterakis 蚯蚓 組織滴蟲 菊花狀 家禽霍亂 傳播 鼻腔 雞蛋溯源 洗選廠 格子籠飼",
    snippet: "問答 3 題擬答（條列）與加分題雞蛋溯源碼。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "chen", sectionName: "陳慧文・問答（期中範圍）",
    keywords: "期末考古 陳慧文 F0 切位 鹼性胺基酸 furin trypsin HPAI LPAI IVPI 1.2 台灣 禽流感 新城病 防疫 IB 產蛋 false layer ILT 潛伏 三叉神經節 IBV 腎臟 尿酸鹽 雞胚 尿囊腔 CAM 玻那病毒 PDD 腺胃 多瘤病毒 包涵體",
    snippet: "期中範圍 10 小題問答擬答：切位與毒力、HPAI 定義、AI／ND 防疫、IB 衝擊、ILT 潛伏、雞胚接種、PDD、多瘤。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "wang", sectionName: "王金和・確定範圍",
    keywords: "期末考古 王金和 歷屆考古 是非題 家禽生產 A B C D 系 公系 母系 褐殼蛋 土雞蛋 生長激素 ZZ ZW 39 對 白肉種雞 平飼 籠飼 人工授精 菜鴨 鵪鶉 遺傳率 FCR 雞胸肉 脂肪 屠宰量 菁山 速羽 遲羽 孵化場 21 天 墊料 粗糠 溯源碼 鐵架 胸腺 頸部 哈氏腺 IgG 蛋黃 母源抗體 MD 水平傳播 IBD ILT 點眼 噴霧 晚上 翼膜 禽痘 take Live Killed",
    snippet: "王金和老師歷屆考古確定在範圍內 38 題（生產、免疫、疫苗），逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "wang2", sectionName: "王金和・可能範圍",
    keywords: "期末考古 王金和 紅色叢林雞 游離胸椎 FTV spur 距 choanal swab 藥物殘留 蛋黃 體溫 髓質骨 右側輸卵管 heterophil myeloperoxidase 火雞 thigh-stick Bollinger 顯性白 雁形目 公雞母 母雞公 四系 甲醛燻蒸 貯蛋",
    snippet: "王金和老師歷屆考古可能範圍 20 題（講義以外標補充）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末考古",
    url: "大四上/禽病學/期末考古.html",
    section: "analysis", sectionName: "考點分析",
    keywords: "期末考古 考點 出題偏好 吳乃慧 陳慧文 對應講義",
    snippet: "每題對到講義，整理兩位老師的出題偏好。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末英文速測",
    url: "大四上/禽病學/期末英文速測.html",
    section: "drill", sectionName: "翻卡練習",
    keywords: "C 開頭 Candida Clostridium Chlamydia Culicoides Culex 英文速測 翻卡 flashcard 英文 學名 病原 病名 縮寫 UE NE GD MG MS CCRD DVH DVE HNEG TMUV 術語 Turkish towel satellitism Hjarre bipolar staining limberneck blackhead Leucocytozoon Eimeria Pasteurella Riemerella Avibacterium Clostridium Mycoplasma Chlamydia",
    snippet: "只看英文自己回想：病原→病名、病名或縮寫→病原，附一句解釋；185 張翻卡，可依章節與類型篩選。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末英文速測",
    url: "大四上/禽病學/期末英文速測.html",
    section: "ptable", sectionName: "病原對照表",
    keywords: "病原對照表 病原 病名 縮寫 黴菌 病毒 細菌 原蟲 雛白痢 家禽傷寒 副傷寒 潰瘍性腸炎 壞死性腸炎 肉毒 壞疽性皮膚炎 黑頭病 白冠病 Salmonella Clostridium",
    snippet: "所有病原 ↔ 病名（含縮寫）與一句解釋，可遮住病原或病名欄自己對。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末英文速測",
    url: "大四上/禽病學/期末英文速測.html",
    section: "table", sectionName: "速查表",
    keywords: "英文速測 速查表 英文 學名 病名 重點 遮答案 第13–33份",
    snippet: "同樣的卡片依講義排成表格，答案預設遮住，可自己念一遍。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期末模擬考 模擬考卷 禽病學 期末 吳乃慧 王金和 題型 配分 模擬卷",
    snippet: "期末 21 份講義的模擬考卷：題型配分、兩份 100 分模擬卷、範圍對照。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "mcq-general", sectionName: "選擇題：總論",
    keywords: "模擬考 家禽生產 育種金字塔 免疫器官 母源抗體 MHC 活毒 死毒 噴霧 飲水免疫 樣本數 CV 抗體判讀 孵化 in ovo",
    snippet: "總論（第 15–18 份）選擇題，逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "mcq-virus", sectionName: "選擇題：病毒、黴菌、營養",
    keywords: "模擬考 aMPV 腫頭症候群 禽痘 Bollinger DVH DVE 鴨瘟 水禽小病毒 HNEG 坦布蘇 麴菌病 念珠菌 黃麴毒素 佝僂病 腦軟化症 腹水症",
    snippet: "病毒、黴菌與非傳染性疾病選擇題，逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "mcq-bact", sectionName: "選擇題：細菌",
    keywords: "模擬考 家禽霍亂 雷氏桿菌 傳染性鼻炎 衛星現象 大腸桿菌 Hjarre 雛白痢 家禽傷寒 全血凝集 葡萄球菌 結核 梭菌 壞死性腸炎 肉毒 MG MS 黴漿菌 青銅色肝 心冠狀溝出血 看病變認病原",
    snippet: "細菌病選擇題，逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "mcq-proto", sectionName: "選擇題：原蟲與披衣菌",
    keywords: "模擬考 球蟲 Eimeria 裂殖體 穿梭 輪換 黑頭病 盲腸蟲 白冠病 Leucocytozoon 糠蚊 clopidol 披衣菌 鸚鵡熱 基因型 E. necatrix ballooning salt and pepper",
    snippet: "原蟲與披衣菌選擇題，逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "mcq-multi", sectionName: "多選集合題",
    keywords: "集合題 垂直傳播 人畜共通 兩端濃染 MacConkey 無疫苗 纖維素性漿膜炎 神經症狀 免疫抑制 核內包涵體 運動性 革蘭氏陽性 夏季 好發季節 中間宿主 病媒",
    snippet: "「下列哪些……」集合題 16 題，逐一說明每個選項。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "figure", sectionName: "看圖題",
    keywords: "看圖題 肝臟 菊花狀 盲腸 salt and pepper 配子體 Bollinger CAM 痘斑 環狀帶 角弓反張 纖維素性圓柱 衛星現象 Turkish towel 結核結節 腫頭",
    snippet: "講義圖片看圖認病 21 題，附判斷依據與鑑別。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "fill", sectionName: "填空題（手寫）",
    keywords: "填空 手寫 primary lymphoid organs 母源抗體 血清型 潛伏期 停藥期 ppm 卵囊最大 prepatent 腦軟化症 腹水症 肺高壓",
    snippet: "手寫填空 25 題、78 格，附標準答案。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "essay", sectionName: "問答題（手寫）",
    keywords: "問答 評分重點 血清型 交叉保護 垂直傳播 因果鏈 生活史 鑑別 比較 VI CV 梭菌 母源抗體 葡萄球菌 誘因 藥敏 黃麴毒素 肝臟代謝",
    snippet: "手寫問答 16 題，附評分重點與配分。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "case", sectionName: "病例整合題",
    keywords: "病例 鴨場 蛋雞場 肉雞場 種雞場 情境題 診斷 鑑別 採樣 防治",
    snippet: "6 個場的情境，連續問診斷、鑑別、採樣、防治。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/禽病學/期末模擬考.html",
    section: "map", sectionName: "題號與筆記對照",
    keywords: "題號 對照 講義 筆記 覆蓋",
    snippet: "每份講義對應的題號與筆記連結。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "abstract", sectionName: "這頁是什麼",
    keywords: "B06 共筆 學長姐共筆 109 學年 吳乃慧 對照",
    snippet: "109 學年禽病學共筆與本學期講義的對照與補充。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "exam", sectionName: "109 學年考試資訊",
    keywords: "考試資訊 題型 配分 大病 必考 國考",
    snippet: "共筆記錄的 109 學年考試題型、配分與「大病必考」提醒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w13", sectionName: "黴菌感染症",
    keywords: "B06 共筆 補充 黴菌感染症 墊料、神經症狀與孵化蛋",
    snippet: "共筆補充：墊料、神經症狀與孵化蛋。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w14", sectionName: "非傳染性疾病",
    keywords: "B06 共筆 補充 非傳染性疾病 黃麴毒素的感受性與飼料保存",
    snippet: "共筆補充：黃麴毒素的感受性與飼料保存。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w16", sectionName: "禽類免疫系統",
    keywords: "B06 共筆 補充 禽類免疫系統 華氏囊的歷史與剖檢、抗體與 B 細胞發育",
    snippet: "共筆補充：華氏囊的歷史與剖檢、抗體與 B 細胞發育。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w19", sectionName: "禽間質肺病毒感染症",
    keywords: "B06 共筆 補充 禽間質肺病毒感染症 細胞融合、分離困難與產能損失",
    snippet: "共筆補充：細胞融合、分離困難與產能損失。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w20", sectionName: "禽痘",
    keywords: "B06 共筆 補充 禽痘 病毒型態、幼雞死亡與疫苗實務",
    snippet: "共筆補充：病毒型態、幼雞死亡與疫苗實務。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w21", sectionName: "水禽疾病一",
    keywords: "B06 共筆 補充 水禽疾病一 水禽飼養背景、鴨肝與鴨胚",
    snippet: "共筆補充：水禽飼養背景、鴨肝與鴨胚。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w23", sectionName: "葡萄球菌感染症",
    keywords: "B06 共筆 補充 葡萄球菌感染症 臍炎、綠肝與預防細節",
    snippet: "共筆補充：臍炎、綠肝與預防細節。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w25", sectionName: "家禽結核病",
    keywords: "B06 共筆 補充 家禽結核病 老師對結核雞場的處置建議",
    snippet: "共筆補充：老師對結核雞場的處置建議。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w28", sectionName: "傳染性鼻炎",
    keywords: "B06 共筆 補充 傳染性鼻炎 易爆發的場、單雙側與塗盤法",
    snippet: "共筆補充：易爆發的場、單雙側與塗盤法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w29", sectionName: "大腸桿菌症",
    keywords: "B06 共筆 補充 大腸桿菌症 生長特性、出生時的卵黃囊與用藥",
    snippet: "共筆補充：生長特性、出生時的卵黃囊與用藥。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w30", sectionName: "梭菌感染症",
    keywords: "B06 共筆 補充 梭菌感染症 吃到毒素就會中毒、病原從哪裡分離",
    snippet: "共筆補充：吃到毒素就會中毒、病原從哪裡分離。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w31", sectionName: "黴漿菌症",
    keywords: "B06 共筆 補充 黴漿菌症 染色、共同感染判斷與預防細節",
    snippet: "共筆補充：染色、共同感染判斷與預防細節。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w32", sectionName: "原蟲感染症",
    keywords: "B06 共筆 補充 原蟲感染症 球蟲疫苗給法、黑頭病肝病變",
    snippet: "共筆補充：球蟲疫苗給法、黑頭病肝病變。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "w33", sectionName: "禽披衣菌病",
    keywords: "B06 共筆 補充 禽披衣菌病 陽光可殺菌",
    snippet: "共筆補充：陽光可殺菌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "ae", sectionName: "家禽腦脊髓炎（AE）",
    keywords: "家禽腦脊髓炎 AE avian encephalomyelitis 傳染性震顫 中心性染色質溶解 central chromatolysis 介蛋傳播 種雞疫苗 8–16 週",
    snippet: "本學期沒有講義的 AE，只有共筆：病原、傳播、症狀、病變、疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "adeno", sectionName: "禽類腺病毒",
    keywords: "腺病毒 adenovirus 包涵體肝炎 IBH 火雞出血性腸炎 THE EDS76 產蛋下降症候群 核內包涵體 蛋殼",
    snippet: "本學期沒有講義的禽類腺病毒（IBH、THE、EDS76），只有共筆。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/禽病學/B06共筆補充.html",
    section: "diff", sectionName: "共筆與講義不同的地方",
    keywords: "差異 共筆 講義 封套 aMPV 立克次體 疫苗時程 骨髓 結核",
    snippet: "共筆與本學期講義說法不同的地方，考試以講義為準。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "禽流感 AI avian influenza HPAI LPAI 大方向 H5 H7 通報 考試方向",
    snippet: "禽流感的定位：A型流感、水禽天然宿主、H5/H7須通報、H5N1 2.3.4.4b跨物種；要抓HA/NA、HA切位、IVPI、典型病變、抗原變異與疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "virology", sectionName: "病毒構造與命名",
    keywords: "Orthomyxoviridae 正黏液病毒科 Alphainfluenzavirus 8段 RNA RNP NP PA PB1 PB2 命名 HxNy",
    snippet: "正黏液病毒科A型；80–120 nm有封套、8段(–)ssRNA；命名：型別/宿主/地點/株號/年份(HxNy)。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "proteins", sectionName: "HA 與 NA",
    keywords: "HA 血球凝集素 三聚體 H1-19 HA1 受體 HA2 融合 低pH NA 神經胺酸酶 四聚體 N1-11 oseltamivir 克流感 SAα2,3Gal SAα2,6Gal 受體 HA0 融合胜肽 M2 amantadine 脫殼 鑰匙 剪刀 中和抗體 血球凝集",
    snippet: "HA是鑰匙、NA是剪刀；HA0切開才有感染力；HA1結合受體、HA2融合；NA切斷受體釋出病毒、oseltamivir抑制；禽型α2,3、人型α2,6受體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "pathogenicity", sectionName: "HPAI vs. LPAI",
    keywords: "鹼性胺基酸 精胺酸 離胺酸 R K 正電 furin trypsin 前蛋白轉化酶 高基氏體 HPAI LPAI HA0 切位 鹼性胺基酸 trypsin 蛋白酶 突變 水禽",
    snippet: "HPAI的HA0切位多個鹼性胺基酸、全身感染、由LPAI突變而來；LPAI只被trypsin樣酶切開、在水禽中維持。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "ecology", sectionName: "生態、宿主與傳播",
    keywords: "自然循環 水禽 濱鳥 豬 跨物種 傳播 糞便 結膜 候鳥 遷徙路線",
    snippet: "水禽與濱鳥間的自然循環、跨物種傳播；呼吸道、結膜、糞便排毒，禽類消化道感染重要；候鳥攜帶。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "clinical", sectionName: "臨床症狀與病變",
    keywords: "潛伏期 3天 頭臉水腫 雞冠腫大 眼眶水腫 足出血 腺胃移行部出血 胰臟出血壞死 腦炎 圍管現象",
    snippet: "潛伏期3天；典型病變雞冠腫大、眼眶水腫、足出血、腺胃出血；台灣株與ND、IB肉眼無法區分；台灣H5胰臟出血壞死。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "differential", sectionName: "鑑別診斷",
    keywords: "鑑別診斷 新城病 傳染性支氣管炎 ILT 腺胃出血 通報",
    snippet: "HPAI、ND、IB、ILT四病比較；急性高死亡＋腺胃出血先當必須通報疾病處理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "diagnosis", sectionName: "檢驗與病原性判定",
    keywords: "採檢 3日內 PBS 4度 -80度 病毒分離 雞胚 血球凝集 AGID HI NI RT-PCR RT-LAMP IVPI 1.2 6週齡 8隻 75% HA切位 OFFLU LPAI 判定 ICPI 比較",
    snippet: "採檢保存、病毒分離流程、IVPI≥1.2與8隻死6–8隻與切位序列判定HPAI、LPAI判定、IVPI vs ICPI、病毒排出與抗體時間。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "epidemiology", sectionName: "疫情現況與跨物種傳播",
    keywords: "疫情 2022 67國 1.3億 H5N1 clade 2.3.4.4b 失去季節性 台灣 115年 撲殺 水貂 海獅 貓 乳牛 genotype B3.13 人傳人",
    snippet: "全球與台灣疫情；H5N1 2.3.4.4b跨物種傳播至水貂、海獅、貓、美國乳牛與人；台灣乳牛監測陰性。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "control", sectionName: "防疫檢疫與生物安全",
    keywords: "防疫 檢疫 法規 緊急應變 生物安全 非開放式禽舍 防鳥 消毒踏槽 15-20秒 飼料桶 通報",
    snippet: "相關法規；生物安全金口訣與常見錯誤：非開放式禽舍、防鳥防鼠、人車消毒、消毒踏槽、飼料桶位置。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "vaccine", sectionName: "抗原變異與疫苗",
    keywords: "抗原漂變 antigenic drift 抗原移型 antigenic shift 重組 八質體 反向遺傳 mRNA疫苗 RESPONS Volvac 疫苗定位 WOAH EFSA 預防性接種 緊急保護性接種 3公里 監測 DIVA",
    snippet: "抗原漂變vs移型；八質體、mRNA與重組疫苗；WOAH與EFSA：疫苗是補充工具、需配合監測、爆發時3公里緊急接種。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 禽流感",
    snippet: "依講義推測的考法與答題重點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 禽流感",
    snippet: "八條考前重點整理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 1, weekTitle: "禽流感 (AI)",
    url: "大四上/禽病學/week01_禽流感.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 計算題 臨床情境題 IVPI 禽流感",
    snippet: "14題：HA/NA、受體、切位機轉、HPAI定義、病變鑑別、病毒分離、抗原移型、疫苗、IVPI計算、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "新城病 ND Newcastle disease 大方向 重點摘要 甲類 WOAH 通報 考試方向",
    snippet: "新城病的定位：APMV-1、甲類動物傳染病與WOAH通報；要抓F蛋白切位、法定定義、病原性試驗、vvND/nvND、疫苗；最易與HPAI混淆。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "virology", sectionName: "病原學與病原型",
    keywords: "APMV-1 Paramyxoviridae Avulavirus HN F 血清型 病原型 vvND nvND mesogenic lentogenic 內臟強毒型 神經強毒型",
    snippet: "副黏液病毒科Avulavirus屬，HN凝集紅血球、F膜融合；1個血清型5個病原型。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "pathogenesis", sectionName: "F 蛋白切位與毒力",
    keywords: "F蛋白 F0 F1 F2 切位 鹼性胺基酸 trypsin furin 113 116 117 苯丙胺酸 ICPI 0.7 1.5 WOAH定義",
    snippet: "強毒株切位多個鹼性胺基酸被全身蛋白酶切開、弱毒株只被trypsin切；WOAH定義ICPI≥0.7或113–116≥3鹼性胺基酸＋117為F；ICPI≥1.5強毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "epidemiology", sectionName: "宿主、傳播與台灣流行史",
    keywords: "宿主 鴨 感受性最低 2-6週齡肉雞 傳播 介蛋傳染 台灣流行史 1940 甲類",
    snippet: "宿主廣、鴨最低；空氣糞便飲水器具野鳥與介蛋傳播；台灣三次大流行。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "clinical", sectionName: "臨床症狀與病變",
    keywords: "潛伏期 綠色下痢 顏面水腫 扭頸 腺胃乳突部出血 盲腸扁桃 潰瘍 非化膿性腦膜腦炎 圍管現象",
    snippet: "潛伏期5–6天；vvND腸管出血近100%、nvND呼吸神經10–90%；腺胃出血要與AI鑑別；免疫雞可能僅神經症狀。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "differential", sectionName: "鑑別診斷",
    keywords: "鑑別診斷 禽流感 HPAI 傳染性支氣管炎 IB 傳染性喉頭氣管炎 ILT 腺胃出血 IVPI 1.2 核內包涵體",
    snippet: "ND、HPAI、IB、ILT四病比較：病毒、分級、毒力決定、症狀、特徵病變、毒力試驗；ND與HPAI肉眼無法區分。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "diagnosis", sectionName: "實驗室診斷與病原性鑑定",
    keywords: "採樣 病毒分離 SPF雞胚 尿囊腔 HA 盲目繼代 RT-PCR 序列分析 MDT ICPI IVPI 試算 HI 血清學",
    snippet: "採樣保存、雞胚分離與HA、F基因定序；MDT<60h強毒、ICPI 0–2、IVPI 0–3判讀；互動ICPI試算；HI監測。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "vaccine", sectionName: "疫苗與接種計畫",
    keywords: "疫苗 B1 La Sota clone 30 Mukteswar 點眼 噴霧 飲水 混合疫苗 接種計畫 肉雞 蛋雞 種雞 死毒 母源抗體 載體疫苗 rHVT-ND in ovo 接種後反應",
    snippet: "單一血清型弱毒疫苗；點眼最佳；疫苗株強弱與黴漿菌雞群；六種接種計畫時程途徑；rHVT-ND載體疫苗；接種後反應。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "zoonotic", sectionName: "人畜共通",
    keywords: "人畜共通 結膜炎 實驗室 屠宰場 疫苗施用者",
    snippet: "人類偶發感染，多為3–4天結膜炎，1–2週痊癒，HI常陰性。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "國考 期中考 考試方向 推測 新城病",
    snippet: "依講義推測的考法與答題重點：機轉、法定定義、病原性試驗數字、ICPI計算、病原型、鑑別、疫苗。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 新城病",
    snippet: "八條考前重點整理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 2, weekTitle: "新城病 (ND)",
    url: "大四上/禽病學/week02_新城病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 計算題 臨床情境題 ICPI 新城病",
    snippet: "18題：病毒分類、血清型、機轉、WOAH定義、MDT、病原型、鑑別、疫苗計畫、ICPI計算、三題臨床情境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "非傳染性疾病的大方向 這章在講什麼 講義列了三類（p.2）： 黴菌毒素中毒 （黃麴毒素中毒）、 營養性疾病 （佝僂病、白肌病）、 腹水症 。共同點是： 沒有病原…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "afla", sectionName: "黃麴毒素：病原與毒性",
    keywords: "黃麴毒素：病原與毒性 黃麴毒素中毒：產生菌與毒性 Aflatoxicosis 產生菌與好發環境 毒性與群別 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "黃麴毒素不是感染，是吃進去的毒：關鍵在誰產生、哪一型最毒、誰最怕、為什麼要經過肝臟。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "aflales", sectionName: "黃麴毒素：症狀、病變與處置",
    keywords: "黃麴毒素：症狀、病變與處置 黃麴毒素中毒：症狀、病變、診斷與處置 臨床症狀 病變 診斷 治療與預防控制 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "症狀不特異、以生產指標下降為主；肝臟顏色與鏡下變化是線索，確診要驗飼料。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "rickets", sectionName: "佝僂病",
    keywords: "佝僂病 佝僂病 Rickets 原因 鈣／D3 缺乏與磷缺乏的差別 症狀與病變 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "骨頭沒辦法鈣化：缺的是維生素 D3、鈣、還是磷，從副甲狀腺與生長板的血管侵入可以分。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "vite", sectionName: "白肌病（維生素 E／硒缺乏）",
    keywords: "白肌病（維生素 E／硒缺乏） 白肌病與維生素 E／硒缺乏 White Muscle Disease 維生素 E 與硒的功能 維生素缺乏的原因 維生素 E／硒缺乏的三種表現 白肌病的組織病變 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "維生素 E 和硒都是抗氧化劑；缺乏時氧化作用多的組織先壞，依打到的位置表現成腦軟化症、營養性肌病或白肌病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "ascites", sectionName: "腹水症",
    keywords: "腹水症 腹水症 Ascites Syndrome 定義與原因 症狀與病變 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "長太快的白肉雞心肺跟不上：缺氧 → 肺高壓 → 右心衰竭 → 腹水。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "diff", sectionName: "鑑別比較",
    keywords: "鑑別比較 鑑別比較：站不起來、肝病變、猝死 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "非傳染性疾病和傳染病的症狀常重疊，用「症狀 → 要想到什麼」整理（跨講義的部分標補充）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 黃麴毒素的產生菌與群別 A. flavus…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 14, weekTitle: "非傳染性疾病（黃麴毒素、佝僂病、白肌病、腹水症）",
    url: "大四上/禽病學/week14_非傳染性疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 非傳染性疾病 Noninfectious 黴菌毒素 Mycotoxicosis 黃麴毒素 Aflatoxin Aflatoxicosis 營養性疾病 佝僂病 Rickets 維生素D3 鈣 磷 白肌病 White muscle disease 維生素E 硒 Selenium 腦軟化症 營養性肌病 腹水症 Ascites 肺高壓 Pulmonary hypertension syndrome",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "禽間質肺病毒感染症的大方向 這是什麼病 由 家禽間質肺病毒（avian metapneumovirus, aMPV） 引起的上呼吸道病。同一個病毒有三個病名（p…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "virus", sectionName: "病原與亞型",
    keywords: "病原與亞型 病原與亞型 Etiology 分類與構造 不凝集紅血球與四亞型 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "aMPV 從副黏液病毒科獨立到 Pneumoviridae；它的附著蛋白是 G 蛋白，沒有血球凝集活性。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "host", sectionName: "宿主、傳播與台灣流行",
    keywords: "宿主、傳播與台灣流行 宿主、傳播與台灣的流行 台灣的流行 宿主 傳播 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "傳得非常快（一兩天就整場），但不會垂直傳染。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "patho", sectionName: "致病機制",
    keywords: "致病機制 致病機制：纖毛上皮受損 感染目標 呼吸道上皮的防線 纖毛受損的時間（雞 vs 火雞） 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "aMPV 本身不太致命，但它把呼吸道的第一道防線（黏液纖毛清除）拆掉了。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "disease", sectionName: "TRT 與腫頭症候群",
    keywords: "TRT 與腫頭症候群 火雞鼻氣管炎 TRT 與腫頭症候群 SHS 火雞鼻氣管炎（Turkey rhinotracheitis, TRT） 腫頭症候群（Swollen head syndrome, SHS） SHS 致病機制 臨床症狀與產能損失 SHS 剖檢病變 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "同一個病毒，在火雞是鼻氣管炎，在肉雞與肉種雞是腫頭。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "coinf", sectionName: "單獨 vs 混合感染",
    keywords: "單獨 vs 混合感染 單獨感染 vs 混合感染 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "aMPV 的嚴重程度取決於有沒有細菌跟進。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "dx", sectionName: "診斷",
    keywords: "診斷 實驗室診斷 方法 病毒分離 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "病毒只在感染初期短暫存在，等看到典型腫頭時，通常已經是大腸桿菌在作怪，所以分離病毒很難。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "control", sectionName: "控制與疫苗",
    keywords: "控制與疫苗 控制與疫苗計畫 控制 疫苗計畫原則 注意事項 各種接種計畫 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "沒有藥可以治病毒，所以靠疫苗、控制二次感染與通風。活毒和死毒各保護不同的地方。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 aMPV 分類與核酸 Pneumoviri…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 19, weekTitle: "禽間質肺病毒感染症（aMPV）",
    url: "大四上/禽病學/week19_禽間質肺病毒感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 禽間質肺病毒 家禽肺病毒 aMPV APV avian metapneumovirus Pneumoviridae Metapneumovirus 火雞鼻氣管炎 TRT 家禽鼻氣管炎 ART 腫頭症候群 SHS swollen head syndrome 亞型 A B C D G蛋白 F蛋白 纖毛 ciliostasis 氣管環器官培養 TOC 大腸桿菌 二次感染 疫苗",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "禽痘的大方向 這是什麼病 由 禽痘病毒（Avipoxvirus） 引起、 傳播緩慢 的雞與火雞病毒病（p.2）。兩種型態： 皮膚型（cutaneous form…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "virus", sectionName: "病原",
    keywords: "病原 病原 Etiology Poxviridae 的特性 複製與包涵體 Avipoxvirus 的分類 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "痘病毒是「在細胞質裡自己複製的 DNA 病毒」，這解釋了它的包涵體為什麼在細胞質。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "host", sectionName: "宿主特異性",
    keywords: "宿主特異性 宿主特異性與病毒感受性 四種主要禽痘病毒 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "不同鳥的痘病毒長得一樣，但對哪種鳥最兇不一樣。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "trans", sectionName: "好發時期與傳播",
    keywords: "好發時期與傳播 好發時期 傳播方式 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "病毒要從傷口或黏膜進去；蚊子是最重要的機械性媒介。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "cutaneous", sectionName: "皮膚型 Dry pox",
    keywords: "皮膚型 Dry pox 臨床徵狀與皮膚型 Cutaneous form（Dry pox） 臨床徵狀總論 皮膚型的部位 病程 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "皮膚型長在沒有羽毛的地方，從白色丘疹一路變成痂皮，通常會好。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "diphtheritic", sectionName: "白喉型 Wet pox",
    keywords: "白喉型 Wet pox 白喉型 Diphtheritic form（Wet pox） 部位與病程 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "白喉型長在黏膜，乾酪樣偽膜會塞住喉頭，是禽痘會死雞的主要原因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "histo", sectionName: "組織病變",
    keywords: "組織病變 組織學病變 Histopathology 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "上皮增生加上細胞質裡的紅色包涵體，就是禽痘的組織學招牌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "dx", sectionName: "診斷與鑑別",
    keywords: "診斷與鑑別 診斷與鑑別診斷 Diagnosis 診斷方法 病毒分離：CAM 接種 血清學 鑑別診斷 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "皮膚型肉眼就看得出來；白喉型要和 ILT、維生素 A 缺乏分清楚。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "vaccine", sectionName: "免疫與疫苗",
    keywords: "免疫與疫苗 免疫、預防與疫苗接種 免疫 預防與控制 接種方式與 take 接種計畫 疫苗效力的評估 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "禽痘靠細胞免疫，所以疫苗打完看「有沒有發痘」，不是看抗體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。國考題對禽痘考得很多（見各節國考框）。 可能考法 答題重點 病毒…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 20, weekTitle: "禽痘（Fowl pox）",
    url: "大四上/禽病學/week20_禽痘.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 禽痘 雞痘 Fowl pox Avian pox Avipoxvirus Poxviridae 痘病毒 dsDNA 質內包涵體 Bollinger bodies 皮膚型 dry pox cutaneous 白喉型 wet pox diphtheritic 黏膜型 偽膜 蚊蟲 翼膜接種 wing web 發痘 take 鴿痘 火雞痘 金絲雀痘 絨毛尿囊膜 CAM pock ILT 鑑別 維生素A缺乏",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "水禽疾病（二）的大方向 這章在講什麼 三個水禽病毒病： 水禽小病毒感染症（Parvovirus infections of waterfowl，又名 Derzs…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "parvovirus", sectionName: "小病毒病原",
    keywords: "小病毒病原 水禽小病毒的病原與台灣流行 別名與病原 病毒特性 演化與抗原相關性 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "鵝小病毒和鴨小病毒核酸只差兩成，抗原性也相近，所以減毒疫苗可以互相保護。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "parvotrans", sectionName: "小病毒傳播",
    keywords: "小病毒傳播 水禽小病毒的傳播：水平與垂直 水平傳播 垂直傳播 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "小病毒除了糞口傳播，還會經種蛋傳到孵化場，這是雛鵝大爆發的主因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "parvosign", sectionName: "小病毒症狀與病變",
    keywords: "小病毒症狀與病變 水禽小病毒感染症的症狀與病變 總論 鵝（鵝病毒性腸炎） 鴨（鴨小病毒） 病變（鵝） 病變（鴨） 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "越小越嚴重：1 週內幾乎全死，耐過的長不大、短嘴吐舌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "parvocontrol", sectionName: "小病毒診斷與防治",
    keywords: "小病毒診斷與防治 水禽小病毒感染症的診斷、預防與疫苗 診斷 預防（生物安全） 免疫 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "因為會垂直傳播，預防的重點是「種禽、種蛋、孵化器」，再加上種禽疫苗給雛禽移行抗體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "hneg", sectionName: "鵝出血性腎炎腸炎",
    keywords: "鵝出血性腎炎腸炎 鵝出血性腎炎腸炎 HNEG 歷史與病原 宿主與傳播 症狀 剖檢與組織病變 診斷與防治 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "原本以為是小病毒，後來才知道是多瘤病毒；腎臟受損導致痛風，組織學沒有包涵體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "tmuv", sectionName: "坦布蘇病毒",
    keywords: "坦布蘇病毒 坦布蘇病毒感染症 Tembusu Virus Infection 病原 傳播 臨床症狀 肉眼病變 預防與控制 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "從蚊子分離到的黃病毒，在鴨主要打卵巢，讓產蛋鴨產蛋驟降，後期出現神經症狀。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 水禽小病毒別名與病原 Derzsy's d…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 22, weekTitle: "水禽疾病（二）：小病毒、HNEG、坦布蘇",
    url: "大四上/禽病學/week22_水禽疾病二.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 水禽小病毒 Derzsy's disease 鵝小病毒 GPV 鴨小病毒 DPV MDPV rMDPV NGPV 鵝病毒性腸炎 短嘴 短喙 舌頭外露 垂直傳播 嗜鹼性核內包涵體 纖維素性腸炎 鵝出血性腎炎腸炎 HNEG 鵝出血性多瘤病毒 GHPV polyomavirus 痛風 尿酸鹽 坦布蘇病毒 Tembusu TMUV Flavivirus 蚊子 卵巢出血 產蛋下降",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "葡萄球菌感染症的大方向 這是什麼病 葡萄球菌（ Staphylococcus spp.） 在環境中無所不在，家禽感染很常見； S. aureus 最常見 ，好發…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "etiology", sectionName: "病原與宿主",
    keywords: "病原與宿主 病原與宿主 Etiology & Hosts 病原 宿主 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "家禽身上常分離到兩種葡萄球菌，但只有凝固酶陽性的 S. aureus 會致病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "trans", sectionName: "傳播與誘因",
    keywords: "傳播與誘因 傳播與誘發因素 Transmission 入侵途徑 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "葡萄球菌本來就住在雞身上；問題在於防線破了一個洞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "sign", sectionName: "臨床症狀",
    keywords: "臨床症狀 臨床症狀 Clinical Signs 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "急性期像敗血症，耐過的雞變成跛腳、關節腫。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "lesion", sectionName: "病變",
    keywords: "病變 病變 Lesions 肉眼與組織病變 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "關節、骨髓、腳掌、皮膚和全身敗血症五種表現，看到黃色乾酪樣物就要想到它。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "dx", sectionName: "診斷、鑑別與防治",
    keywords: "診斷、鑑別與防治 診斷、鑑別診斷與防治 診斷 鑑別診斷 防治 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "培養容易，難的是判斷「分離到的葡萄球菌有沒有致病性」與「藥會不會有效」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 家禽致病的葡萄球菌 只有 S. aureu…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 23, weekTitle: "葡萄球菌感染症",
    url: "大四上/禽病學/week23_葡萄球菌感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 葡萄球菌 Staphylococcosis Staphylococcus aureus 金黃色葡萄球菌 S. epidermidis 凝固酶 coagulase 甘露醇 mannitol β溶血 關節炎 滑膜炎 骨髓炎 趾瘤症 bumblefoot 壞疽性皮膚炎 gangrenous dermatitis 臍炎 omphalitis 腸毒素 食物中毒 藥敏 抗藥性",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "傳染性漿膜炎的大方向 這是什麼病 傳染性漿膜炎（Infectious serositis）＝ 新鴨病（New duck disease） ＝ 雷氏桿菌症（ Ri…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "etiology", sectionName: "病原與血清型",
    keywords: "病原與血清型 歷史、病原與血清型 Etiology 歷史 病原 血清型 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "雷氏桿菌改過好幾次名字；它的麻煩在於血清型多、彼此不互相保護。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "host", sectionName: "宿主與傳播",
    keywords: "宿主與傳播 宿主、傳播與流行病學 宿主 傳播 流行病學 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "越小的鴨越慘；成鴨不發病但會排菌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "sign", sectionName: "症狀與病變",
    keywords: "症狀與病變 臨床症狀與病變 臨床症狀 肉眼病變 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "雛鴨頭頸震顫、斜頸、走不穩，剖開心臟、肝臟、氣囊都包著一層纖維素。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "dx", sectionName: "診斷與分離流程",
    keywords: "診斷與分離流程 診斷與家禽雷氏桿菌分離程序 診斷 分離程序（Chang et al. 2003） 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "分離時加 gentamicin 抑制雜菌、放在 CO 2 培養箱；鑑定靠 oxidase、catalase 與 PCR。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "control", sectionName: "預防、疫苗與治療",
    keywords: "預防、疫苗與治療 預防與控制 免疫 治療 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "血清型多、不互相保護，所以疫苗只能擋一部分；管理與藥敏一樣重要。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 別名與病原 新鴨病、雷氏桿菌症； R. a…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 27, weekTitle: "傳染性漿膜炎（雷氏桿菌症）",
    url: "大四上/禽病學/week27_傳染性漿膜炎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 傳染性漿膜炎 Infectious serositis 新鴨病 New duck disease 雷氏桿菌 Riemerella anatipestifer 多發性漿膜炎 polyserositis 心外膜炎 肝包膜炎 氣囊炎 纖維素性 斜頸 震顫 鴨 鵝 血清型 21 交叉保護 CO2 血液瓊脂 oxidase catalase 16S rRNA 藥敏 ceftiofur",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "傳染性鼻炎的大方向 這是什麼病 傳染性鼻炎（Infectious coryza, IC），又名 可利查 ，由 Avibacterium paragallinar…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "etiology", sectionName: "病原與培養",
    keywords: "病原與培養 病原與培養 Etiology 病原 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "這隻菌很挑：要 NAD、要 CO 2 、要鹽，所以實驗室用「衛星現象」來認它。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "serotype", sectionName: "血清型與毒力因子",
    keywords: "血清型與毒力因子 血清型 毒力因子 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "三個血清型彼此不互相保護，所以疫苗要配合當地流行型；台灣是 C 型。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "host", sectionName: "宿主與傳播",
    keywords: "宿主與傳播 宿主 傳播 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "只有雞會得；病雞好了變帶原，在多齡混養場不斷傳給新來的雞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "sign", sectionName: "症狀與病變",
    keywords: "症狀與病變 臨床症狀與病變 臨床症狀 病變 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "一群雞突然臉腫、流鼻涕、產蛋掉，卻沒什麼死亡，就要想到可利查。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "dx", sectionName: "診斷與鑑別",
    keywords: "診斷與鑑別 診斷與鑑別診斷 診斷 鑑別診斷 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "鼻竇深處是純菌所在；在葡萄球菌旁邊長出的小菌落就是衛星現象。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "control", sectionName: "預防、疫苗與治療",
    keywords: "預防、疫苗與治療 生物安全 疫苗 治療 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "帶原雞是根源：不混養、不買來路不明的雞；疫苗要選對血清型。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 病原新舊名 Av. paragallina…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 28, weekTitle: "傳染性鼻炎（可利查）",
    url: "大四上/禽病學/week28_傳染性鼻炎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 傳染性鼻炎 可利查 Infectious coryza IC Avibacterium paragallinarum Haemophilus paragallinarum NAD V因子 衛星現象 satellitism 葡萄球菌 燭罐 CO2 Page 血清型 A B C 台灣 C型 血球凝集素 HA 莢膜 鼻竇 眼窩下竇 肉垂水腫 臉腫 產蛋下降 不活化疫苗 erythromycin oxytetracycline",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "大腸桿菌症的大方向 這是什麼病 由 禽病原性大腸桿菌（avian pathogenic Escherichia coli , APEC） 造成的各種局部或全身感…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "etiology", sectionName: "病原與血清型",
    keywords: "病原與血清型 病原、培養與血清型 Etiology APEC 的角色 病原特性 血清型 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "大腸桿菌到處都有，所以「分離到」不代表「是病因」；要從病變處分到純菌。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "host", sectionName: "宿主與傳播",
    keywords: "宿主與傳播 宿主、易感因素與傳播 宿主 傳播 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "正常雞對大腸桿菌其實很有抵抗力；出問題的是宿主那一端。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "local", sectionName: "局部型",
    keywords: "局部型 臨床症狀與局部型 Localized Forms 臨床症狀 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "大腸桿菌症的名字通常就是「打到哪裡」：肚臍、皮下、頭、輸卵管。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "systemic", sectionName: "全身型",
    keywords: "全身型 全身型 Systemic Forms 大腸桿菌敗血症 呼吸道源敗血症 其他全身型 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "最常見的是「呼吸道源敗血症」，也就是氣囊病；它和黴漿菌是一對搭檔。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "dx", sectionName: "診斷與分離程序",
    keywords: "診斷與分離程序 診斷與家禽大腸桿菌分離程序 診斷 分離程序 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "死後腸道的大腸桿菌會很快擴散到全身，所以採樣要快、要避開糞便，骨髓是好選擇。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "control", sectionName: "預防、疫苗與治療",
    keywords: "預防、疫苗與治療 原則 種蛋與飲水 減少誘因 疫苗 治療 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "抗藥性太普遍，抗生素不是答案；種蛋衛生、通風、無黴漿菌才是。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 APEC 原發或繼發 常繼發，也可原發；診…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 29, weekTitle: "大腸桿菌症（Colibacillosis）",
    url: "大四上/禽病學/week29_大腸桿菌症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 大腸桿菌症 Colibacillosis APEC avian pathogenic Escherichia coli 敗血症 colisepticemia 氣囊病 air sac disease CRD 心包炎 肝包膜炎 臍炎 omphalitis 卵黃囊感染 蜂窩性組織炎 cellulitis 腫頭症候群 輸卵管炎 腹膜炎 salpingitis Hjarre's disease coligranuloma 全眼球炎 EMB 金屬光澤 MacConkey Tergitol-7 O157:H7 sorbitol O1 O2 O78 種蛋 燻蒸 BT-7",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "梭菌感染症的大方向 這章在講什麼 梭菌屬（ Clostridium ）是 革蘭氏陽性、產芽孢、厭氧 的桿菌，全世界都有（p.2）。講義講四個病（p.2）： 潰瘍…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "ue", sectionName: "潰瘍性腸炎（鵪鶉病）",
    keywords: "潰瘍性腸炎（鵪鶉病） 潰瘍性腸炎 Ulcerative Enteritis（Quail Disease） 概要與病原 宿主 傳播與致病 症狀與病變 診斷與防治 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "鵪鶉最怕的病：十二指腸潰瘍、肝壞死，幾天內可以死光。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "ne", sectionName: "壞死性腸炎",
    keywords: "壞死性腸炎 壞死性腸炎 Necrotic Enteritis 概要 病原與毒素 傳播與致病 症狀與病變 防治 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "肉雞場最常見的梭菌病，幾乎總是跟球蟲一起出現：球蟲把腸黏膜弄破， C. perfringens 的毒素接手。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "bot", sectionName: "肉毒中毒",
    keywords: "肉毒中毒 肉毒中毒 Botulism 概要 病原 宿主與潛伏期 傳播：腐屍－蛆循環 症狀與病變 診斷與防治 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "不是感染，是吃到毒素：腐屍長蛆，蛆濃縮毒素，鴨吃了蛆就麻痺。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "gd", sectionName: "壞疽性皮膚炎",
    keywords: "壞疽性皮膚炎 壞疽性皮膚炎 Gangrenous Dermatitis 概要 誘因 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "梭菌和葡萄球菌都到處都有；真正的病因是讓雞免疫力下降與皮膚受損的環境。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。國考對梭菌考得很多（見各節國考框）。 可能考法 答題重點 梭菌共…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 30, weekTitle: "梭菌感染症（潰瘍性腸炎、壞死性腸炎、肉毒中毒、壞疽性皮膚炎）",
    url: "大四上/禽病學/week30_梭菌感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 梭菌 梭狀桿菌 Clostridium 潰瘍性腸炎 Ulcerative enteritis 鵪鶉病 Quail disease C. colinum 壞死性腸炎 Necrotic enteritis C. perfringens type A C G NetB Turkish towel 球蟲 肉毒中毒 Botulism limberneck 軟頸病 C. botulinum BoNT type C 腐屍蛆循環 carcass-maggot 弛緩性麻痺 壞疽性皮膚炎 Gangrenous dermatitis C. septicum 葡萄球菌 免疫抑制 streptomycin bacitracin penicillin",
    snippet: "14 題：選擇 9、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "水禽疾病（一）的大方向 這章在講什麼 水禽（鴨、鵝）的飼養與動物福利，以及兩個最重要的鴨病毒病： 鴨病毒性肝炎（Duck viral hepatitis, DV…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "intro", sectionName: "水禽飼養與疾病總覽",
    keywords: "水禽飼養與疾病總覽 水禽飼養、動物福利與疾病總覽 歐盟的水禽動物福利 水禽的病毒與細菌病 水禽與禽流感 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "先看水禽怎麼養，再看有哪些病；這兩份水禽講義依這張清單展開。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvhvirus", sectionName: "DVH 病原",
    keywords: "DVH 病原 鴨病毒性肝炎的病原 分型 DHAV 的特性 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "「鴨肝炎病毒」其實是三種東西：最重要的 I 型是小 RNA 病毒，II、III 型是星狀病毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvhepi", sectionName: "DVH 流行與傳播",
    keywords: "DVH 流行與傳播 鴨病毒性肝炎的流行、宿主與傳播 疾病特徵 台灣的流行 傳播 其他宿主與帶毒動物 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "DVH 傳得快、殺得快，而且病毒能在糞便、魚池裡撐很久。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvhsign", sectionName: "DVH 症狀與病變",
    keywords: "DVH 症狀與病變 鴨病毒性肝炎的症狀與病變 年齡與死亡率 症狀（超急性） 肉眼病變 組織病變 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "雛鴨跟不上鴨群、側躺划水、頭往後仰死亡；剖開看肝臟出血。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvhdx", sectionName: "DVH 診斷與防治",
    keywords: "DVH 診斷與防治 鴨病毒性肝炎的診斷、鑑別與防治 鑑別診斷 診斷 預防與控制 為什麼 2008 年要用卵黃抗體 疫苗接種計畫 鴨 B 型肝炎病毒（DHBV）——不是 DVH 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "初步診斷靠「雛鴨突發高死亡＋角弓反張＋肝出血」；確診要分離病毒。防治的特色是卵黃抗體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvevirus", sectionName: "DVE 病原與傳播",
    keywords: "DVE 病原與傳播 鴨病毒性腸炎（鴨瘟）的病原、宿主與傳播 疾病定義 台灣有沒有鴨瘟？ 病毒 傳播 潛伏感染與再活化 宿主 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "鴨瘟是疱疹病毒：會潛伏在神經節，緊迫時再排毒；野生水禽和水源是關鍵。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "dvesign", sectionName: "DVE 症狀、病變與防治",
    keywords: "DVE 症狀、病變與防治 鴨瘟的症狀、病變、診斷與防治 症狀 病變 組織病變 鑑別診斷 診斷 防治 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "鴨瘟的關鍵字是「出血」：全身出血、腸環狀帶出血，加上食道與泄殖腔的偽膜。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 DVH 病原與分型 I 型 DHAV（Pi…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 21, weekTitle: "水禽疾病（一）：鴨病毒性肝炎、鴨瘟",
    url: "大四上/禽病學/week21_水禽疾病一.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 水禽 鴨 鵝 waterfowl 鴨病毒性肝炎 Duck viral hepatitis DVH DHAV DHAV-1 DHAV-2 DHAV-3 Avihepatovirus Picornaviridae 鴨星狀病毒 duck astrovirus DAstV 角弓反張 opisthotonus 卵黃抗體 鴨B型肝炎 DHBV hepadnavirus 鴨病毒性腸炎 Duck viral enteritis DVE 鴨瘟 Duck plague Anatid herpesvirus 1 環狀帶 annular band 核內包涵體 三叉神經節 潛伏感染 動物福利",
    snippet: "14 題：選擇 9、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "沙門氏菌感染症的大方向 這章在講什麼 家禽沙門氏菌分兩大類（p.2–3）： 宿主特異、無運動性 的 S. Pullorum（雛白痢） 與 S. Gallinar…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "etiology", sectionName: "病原與分類",
    keywords: "病原與分類 病原、分類與抗原構造 Etiology 屬的特性 命名寫法 宿主適應 抗原構造 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "沙門氏菌有兩千多個血清型；對家禽最要緊的是兩個「宿主特異、沒有鞭毛」的型。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "pullorum", sectionName: "雛白痢：宿主、傳播與症狀",
    keywords: "雛白痢：宿主、傳播與症狀 雛白痢 Pullorum Disease：宿主、傳播、症狀與病變 概要 宿主與傳播 臨床症狀 病變 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "雛白痢是「從蛋裡帶出來的病」：帶菌母雞經卵巢傳給雛雞，雛雞 2–3 週大量死亡。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "dx", sectionName: "雛白痢：診斷",
    keywords: "雛白痢：診斷 雛白痢的診斷：培養與凝集試驗 方法總覽 選擇性培養基 快速全血凝集試驗（rapid whole blood agglutination test） 快速玻片凝集（RSA）與試管凝集（SAT） 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "種雞場要找出帶菌母雞，靠的是凝集試驗：現場用全血快篩，陽性再用試管凝集確認。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "control", sectionName: "雛白痢：控制",
    keywords: "雛白痢：控制 雛白痢的控制：為什麼不用抗生素 控制措施 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "雛白痢的根除靠「乾淨的種雞」，不是靠藥。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "typhoid", sectionName: "家禽傷寒",
    keywords: "家禽傷寒 家禽傷寒 Fowl Typhoid 症狀與病變 診斷與控制 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "和雛白痢是同一類菌，但家禽傷寒專打成雞，是商用蛋雞群的急性敗血症。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "paratyphoid", sectionName: "副傷寒沙門氏菌感染症",
    keywords: "副傷寒沙門氏菌感染症 家禽副傷寒沙門氏菌感染症 Paratyphoid Infections 病原與公共衛生 傳播 症狀與病變 S. Arizonae 診斷與控制 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "副傷寒對雞的傷害不大，但對人的食品安全很大：蛋與屠體是主要來源。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。國考對沙門氏菌考得很多（見各節國考框）。 可能考法 答題重點 三…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 24, weekTitle: "沙門氏菌感染症（雛白痢、家禽傷寒、副傷寒）",
    url: "大四上/禽病學/week24_沙門氏菌感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 沙門氏菌 Salmonella salmonellosis 雛白痢 Pullorum disease S. Pullorum 家禽傷寒 Fowl typhoid S. Gallinarum 副傷寒 Paratyphoid S. Enteritidis S. Typhimurium S. Arizonae 垂直傳播 卵巢 白色下痢 全血凝集試驗 rapid whole blood agglutination 平板凝集 試管凝集 MacConkey XLD O抗原 H抗原 Kauffmann-White 巨噬細胞 帶菌 公共衛生 食物中毒",
    snippet: "14 題：選擇 9、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "家禽結核病的大方向 這是什麼病 由 鳥型結核菌（ Mycobacterium avium ） 引起的 慢性 消瘦病（p.2）。 為什麼重要 人畜共通 ：可感染人…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "etiology", sectionName: "病原與歷史",
    keywords: "病原與歷史 病原與歷史 Etiology 歷史 病原特性 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "結核菌的細胞壁很「油」，所以革蘭氏染不上、消毒劑也不太怕，生長又非常慢。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "host", sectionName: "宿主與傳播",
    keywords: "宿主與傳播 宿主與傳播 Host & Transmission 宿主 傳播 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "所有鳥都會得；細菌從糞便出來、從嘴巴進去，環境一旦汙染就好幾年。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "lesion", sectionName: "症狀與病變",
    keywords: "症狀與病變 臨床症狀、肉眼與組織病變 臨床症狀 肉眼病變 組織病變 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "雞照樣吃，卻越來越瘦；剖開滿肚子的硬結節。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "dx", sectionName: "診斷與防治",
    keywords: "診斷與防治 診斷、預防與控制 診斷 預防與控制 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "看到堅硬結節，抹片做抗酸染色就是最快的線索。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 病原與染色 M. avium ；分枝桿菌酸…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 25, weekTitle: "家禽結核病",
    url: "大四上/禽病學/week25_家禽結核病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 家禽結核病 Avian tuberculosis 鳥型結核菌 Mycobacterium avium 抗酸性染色 acid-fast 石炭酸複紅 分枝桿菌酸 肉芽腫 granuloma 巨細胞 giant cell 凝固性壞死 結節 肝 脾 骨髓 消瘦 人畜共通 慢性",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "家禽霍亂的大方向 這是什麼病 家禽霍亂（Fowl cholera, FC）＝ avian cholera ＝ avian pasteurellosis ＝ 禽出…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "etiology", sectionName: "病原與血清型",
    keywords: "病原與血清型 病原、血清型與毒力因子 Etiology 歷史 病原特性 血清型 毒力因子 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "巴氏桿菌是「兩頭染得比較深」的小桿菌；血清型用莢膜（字母）和菌體（數字）兩套系統描述。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "host", sectionName: "宿主",
    keywords: "宿主 宿主 Host 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "火雞最慘、水禽次之；雞反而是年紀大的、在產蛋的比較容易死。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "trans", sectionName: "傳播",
    keywords: "傳播 傳播 Transmission 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "帶原禽鼻子裡的細菌是禍首；它不會在腸道長，所以很少從糞便傳。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "sign", sectionName: "臨床症狀",
    keywords: "臨床症狀 臨床症狀：急性與慢性 急性 慢性 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "急性型雞常常「看起來還好就死了」；慢性型的招牌是肉垂腫大。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "lesion", sectionName: "病變",
    keywords: "病變 病變 Lesions 急性 慢性 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "急性是「破壞血管的敗血症」：到處出血、肝有白色壞死點；慢性是局部化膿。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "dx", sectionName: "診斷",
    keywords: "診斷 診斷 Diagnosis 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "敗血症病例做肝臟與心血的抹片，看到兩端濃染的革蘭氏陰性小桿菌就很有方向。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "control", sectionName: "預防、疫苗與治療",
    keywords: "預防、疫苗與治療 飼養管理與生物安全 疫苗 消毒與治療 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "生物安全擋帶原者，疫苗要選對血清型，治療前做藥敏。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 病原與別名 P. multocida ；a…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 26, weekTitle: "家禽霍亂（Fowl cholera）",
    url: "大四上/禽病學/week26_家禽霍亂.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 家禽霍亂 Fowl cholera avian cholera avian pasteurellosis 禽出血性敗血症 Pasteurella multocida 多殺性巴氏桿菌 兩端濃染 bipolar 莢膜抗原 A B D E F 菌體抗原 Heddleston 1:A 火雞 水禽 肉垂腫大 慢性 PlpE 次單位疫苗 鋁膠疫苗 penicillin 藥敏 MacConkey",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "原蟲感染症的大方向 這章在講什麼 三個家禽原蟲病： 雞球蟲症（Coccidiosis, Eimeria spp.） 、 黑頭病（Blackhead diseas…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "coc", sectionName: "球蟲：概論與病原",
    keywords: "球蟲：概論與病原 雞球蟲症 Coccidiosis in Chickens：概論與病原 概論 病原 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "球蟲幾乎每個平飼雞場都有，多數時候只是讓雞長不好；它非常挑宿主，雞球蟲只會感染雞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "cocsp", sectionName: "七種球蟲比較",
    keywords: "七種球蟲比較 七種雞球蟲的寄生部位與特徵 鑑別用的傳統特徵 七種球蟲總表 講義列出的極端值 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "鑑別球蟲種類最實用的線索是「寄生在哪一段腸」，再加上病變型態、卵囊大小與 prepatent period。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "coclife", sectionName: "球蟲：傳播與生活史",
    keywords: "球蟲：傳播與生活史 球蟲的傳播與生活史 Transmission & Life Cycle 傳播 發生年齡 E. tenella 的 7 天生活史 卵囊鏡檢 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "卵囊剛排出時還不能感染，要在溫暖潮濕有氧的墊料裡芽孢化後，雞吃進去才會得病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "coclesion", sectionName: "球蟲：症狀與病變",
    keywords: "球蟲：症狀與病變 球蟲的發病誘因、症狀與病變 發病誘因 臨床症狀 各種球蟲的肉眼病變 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "寄生得越深，出血越多：E. tenella 在盲腸拉鮮血，E. necatrix 在小腸中段拉黏血便。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "cocdx", sectionName: "球蟲：診斷",
    keywords: "球蟲：診斷 球蟲的診斷 Diagnosis 檢查球蟲 糞便蟲卵檢查法 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "血便剛出現時糞便裡還看不到卵囊，要刮腸黏膜找裂殖體；一週後才會出現卵囊。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "coccontrol", sectionName: "球蟲：防治、藥物與疫苗",
    keywords: "球蟲：防治、藥物與疫苗 球蟲的預防、藥物治療與免疫 預防與管理 抗球蟲藥的用藥計畫 藥物作用在生活史哪一期 免疫 球蟲疫苗 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "管好墊料濕度、避免免疫抑制；藥物要輪替避免抗藥性；疫苗靠小量感染或早熟株讓雞自己產生免疫。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "bh", sectionName: "黑頭病：病原與傳播",
    keywords: "黑頭病：病原與傳播 黑頭病 Blackhead Disease（組織滴蟲症 Histomoniasis）：病原、宿主與傳播 病原 宿主 傳播：盲腸蟲與蚯蚓 組織滴蟲的型態 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "組織滴蟲在外界只活幾分鐘，靠躲進盲腸蟲卵（再被蚯蚓集中）才能存活多年並傳給下一隻鳥。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "bhlesion", sectionName: "黑頭病：症狀、病變與防治",
    keywords: "黑頭病：症狀、病變與防治 黑頭病的症狀、病變與防治 臨床症狀 肉眼病變 組織病變 預防與治療 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "火雞拉硫磺黃色便，剖開是增厚的盲腸乾酪栓，加上肝臟一圈一圈的菊花狀壞死。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "leuco", sectionName: "白冠病：病原與生活史",
    keywords: "白冠病：病原與生活史 住血原蟲白冠病 Leucocytozoonosis：病原與生活史 流行與病原 生活史 L. caulleryi 的生活史 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "要有吸血昆蟲才會傳染；在雞身上真正造成出血的是第二代裂殖體，血液抹片看到的則是配子體。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "leucolesion", sectionName: "白冠病：症狀與病變",
    keywords: "白冠病：症狀與病變 白冠病的症狀與病變 死亡率與年齡 L. caulleryi 的症狀與病變 組織病變 L. sabrazesi 與 L. andrewsi 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "台灣夏天，小雞突然喀血、雞冠蒼白、倒提時口流綠水，就要想到白冠病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "leucotx", sectionName: "白冠病：治療與預防",
    keywords: "白冠病：治療與預防 白冠病的治療及預防 藥物 預防 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "沒有疫苗；可用的藥都是飼料添加，ppm 就是每公斤飼料幾毫克，要記得停藥期。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "compare", sectionName: "三病鑑別",
    keywords: "三病鑑別 三個原蟲病的鑑別比較 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "同樣是原蟲，傳播途徑、主要宿主、病變位置都不同，抓這三軸就分得開。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。標「國考」的列有考選部歷屆試題為根據。 可能考法 答題重點 球蟲…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 32, weekTitle: "原蟲感染症（球蟲、黑頭病、白冠病）",
    url: "大四上/禽病學/week32_原蟲感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 原蟲 Protozoal infections 雞球蟲症 Coccidiosis Eimeria tenella necatrix acervulina maxima brunetti mitis praecox 卵囊 oocyst 芽孢化 sporulation 裂殖體 schizont 裂殖子 merozoite 配子體 prepatent period 盲腸出血 鮮血便 ballooning salt and pepper 浮游法 Bass 抗球蟲藥 穿梭計畫 shuttle program 輪換計畫 rotation program ionophore nicarbazin diclazuril sulfonamide 早熟株 precocious strain trickle immunity 黑頭病 Blackhead Histomoniasis 組織滴蟲 Histomonas meleagridis 盲腸蟲 Heterakis gallinarum 蚯蚓 硫磺黃色便 菊花狀 火山口 Carbarsone dimetridazole 住血原蟲白冠病 Leucocytozoonosis Leucocytozoon caulleryi sabrazesi andrewsi 糠蚊 庫蠓 Culicoides 蚋 Simuliidae 喀血 貧血 pyrimethamine clopidol amprolium ethopabate sulfaquinoxaline 停藥期",
    snippet: "15 題：選擇 9、是非 2、簡答 1、計算 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "現場調查的大方向 這章在講什麼 到雞場（或收到送檢雞）時， 怎麼有系統地把問題查清楚 ：定義問題 → 問病史 → 現場觀察 → 挑雞送檢 → 採血與實驗室檢驗 …"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "intro", sectionName: "兩類問題",
    keywords: "兩類問題 現場問題的兩種類型 Introduction 現場調查的原則 面對兩類型的問題 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "沒有一套萬用流程；先分清楚眼前的問題是「病因明顯」還是「說不清楚的效能不佳」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "define", sectionName: "定義問題與病史",
    keywords: "定義問題與病史 定義問題與建立病史 Define the Problem & History 先定義問題 建立病史 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "先用數字說清楚「哪裡不正常」，再把病史問完整。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "invest", sectionName: "送檢與現場診療",
    keywords: "送檢與現場診療 送檢、現場診療與環境 Investigation 送檢的原則 現場臨床診療（Field-based techniques） 肉雞各週齡常見的病 調查有發病或死亡的問題 調查效能不佳（suboptimal performance） 環境條件 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "送對的雞、在現場看雞群與環境；很多問題的答案是管理，不是病原。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "checklist", sectionName: "禽場狀況清單",
    keywords: "禽場狀況清單 禽場狀況調查清單與死亡率 Farm Checklist 禽場狀況 13 項 三種率：分母不一樣 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "老師的 13 項清單：照著問，不會漏。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "blood", sectionName: "採血",
    keywords: "採血 採血方法、血清與血漿 Blood Collection 採血部位 翼靜脈採血步驟 雛雞：頸靜脈與心臟採血 血清與血漿 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "採血要在生前做；依雞的大小與物種選部位，血液處理錯了，血清就做不出來。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "lab", sectionName: "實驗室流程",
    keywords: "實驗室流程 實驗室檢驗流程 Laboratory Procedures 流程圖怎麼讀 家禽疾病需要的技術 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "以呼吸道病為例：一段氣管可以同時做抹片、PCR、病毒分離、細菌培養與病理。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "necropsy", sectionName: "屍體外觀與解剖",
    keywords: "屍體外觀與解剖 屍體外觀與解剖步驟 Necropsy 屍體外觀要看什麼 解剖的 21 個步驟 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "每次都用同樣方法、依序一一檢查，才不會漏看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法 答題重點 現場問題的兩類 病因明顯 vs 不明顯（次臨床、多因子…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 34, weekTitle: "現場調查",
    url: "大四上/禽病學/week34_現場調查.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 現場調查 Field investigation 雞場 現場臨床診療 飼養管理 管理 病史 history 死亡率 mortality 發生率 morbidity 致死率 fatality 週死亡率 流行曲線 epidemiology curve 退水 退料 飼料效率 生產曲線 送檢 淘汰雞 下雞 肉雞週齡 卵黃囊感染 AE CAA 母源抗體 IBD IB ND 球蟲 大腸桿菌 suboptimal performance 氨氣 墊料 通風 保溫 採血 翼靜脈 basilic vein 肱內靜脈 頸靜脈 心臟採血 蹠底靜脈 superficial plantar metatarsal vein 隱靜脈 saphenous vein 血清 血漿 抗凝劑 EDTA citrate oxalate 肝素 heparin 溶血 呼吸道 診斷流程 HA HI 雞胚 屍體解剖 necropsy 尾脂腺 preen gland 眼窩下竇 股骨頭 馬立克 背部神經節 鸚鵡病 來蘇兒",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 講義用的縮寫 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "依器官系統診斷的大方向 這章在講什麼 把前面一個病一個病學的東西 反過來用 ：解剖時看到某個器官的某種病變（例如腺胃出血、肝包膜炎、小雞歪頭），要能列出所有可能…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "litter", sectionName: "糞便與濕墊料",
    keywords: "糞便與濕墊料 糞便與濕墊料 Feces & Wet Litter 正常的雞糞 綠色下痢便 濕墊料的原因 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "先會看正常的雞糞，才看得出異常；墊料濕不濕，是很多問題的起點。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "upperGI", sectionName: "喙、嗉囊、腺胃、肌胃",
    keywords: "喙、嗉囊、腺胃、肌胃 喙、嗉囊、食道、腺胃與肌胃 喙、口、嗉囊、食道 腺胃（Proventriculus） 肌胃（Gizzard） 兩個討論案例 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "上消化道各段的病變，各有一張鑑別清單。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "intestine", sectionName: "腸、盲腸、胰",
    keywords: "腸、盲腸、胰 腸、盲腸與胰臟 Intestine, Ceca & Pancreas 腸阻塞 腸：出血、壞死、肉芽腫、腫瘤 腸炎 盲腸 菌群失調（dysbacteriosis）的原因 胰臟 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "腸道病變依型態分組：出血、壞死、肉芽腫、腫瘤、腸炎。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "serosa", sectionName: "肝包膜炎、心包炎、腹膜炎",
    keywords: "肝包膜炎、心包炎、腹膜炎 肝包膜炎、心包炎、肝炎與腹膜炎 肝包膜炎、心包炎 肝炎（肝腫大、局部壞死） 腹膜炎 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "漿膜的纖維素性炎症幾乎都是細菌；肝的壞死灶則細菌、病毒、原蟲都有。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "respanat", sectionName: "呼吸系統構造",
    keywords: "呼吸系統構造 呼吸系統的構造與生理 Respiratory Anatomy 構造 氣囊（Air sacs） 二段式呼吸與體溫調節 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "鳥的呼吸系統和哺乳類很不一樣，這些差異正是它容易得氣囊病的原因。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "respdx", sectionName: "呼吸道病因與氣管診斷",
    keywords: "呼吸道病因與氣管診斷 呼吸道疾病的病因與由氣管病變診斷 呼吸道症狀 病因清單 台灣由氣管病變初步診斷 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "呼吸道症狀的病因清單很長；台灣現場最實用的是「看氣管」的五分法。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "urinary", sectionName: "泌尿",
    keywords: "泌尿 泌尿系統：腎炎與尿酸鹽沉積 腎炎與尿酸鹽沉積的原因 為什麼鳥排尿酸 急性腎衰竭與內臟痛風的原因 用貝氏定理思考診斷 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "鳥排的是尿酸；腎一壞，尿酸就沉積在腎與內臟表面。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "bursa", sectionName: "華氏囊與胸腺",
    keywords: "華氏囊與胸腺 華氏囊與胸腺 Bursa of Fabricius & Thymus 華氏囊的發育 華氏囊與胸腺的病變 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "華氏囊的大小隨週齡改變；看到萎縮，要先想到正常退化，再想到病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "nervous", sectionName: "神經系統",
    keywords: "神經系統 神經系統疾病：小雞歪頭 Nervous System 病例：小雞 1 週死亡率偏高、很多歪頭 小雞歪頭的鑑別順序 神經症狀的病因清單 兩個典型的維生素缺乏姿勢 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "小雞歪頭是最常見的神經問題；第一個要想的是細菌，不是新城病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "locomotor", sectionName: "運動障礙與跛腳",
    keywords: "運動障礙與跛腳 運動障礙與跛腳 Locomotor Disorders 關節炎、滑膜炎、腱鞘炎的病因 跛腳：傳染性 跛腳：非傳染性與營養性 腸球菌脊椎炎（Enterococcus cecorum） 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "跛腳是多因子的：感染、營養、環境、遺傳、中毒都要想。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法 答題重點 正常雞糞 腸便褐色帶白色尿酸鹽帽、一天 12–16 次…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 35, weekTitle: "依器官系統診斷家禽疾病",
    url: "大四上/禽病學/week35_器官系統疾病診斷.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 器官系統 病理診斷 鑑別診斷 糞便 盲腸便 尿酸鹽 綠色下痢 膽綠素 biliverdin 濕墊料 wet litter 菌群失調 dysbacteriosis 足墊炎 喙 口炎 嗉囊 腺胃 腺胃炎 TVP CPNV 肌胃 肌胃糜爛 GEU 吐黑症 gizzerosine 組織胺 伏馬毒素 腸套疊 腸扭轉 腸炎 雞小病毒 runting stunting 盲腸 胰臟 肝包膜炎 心包炎 腹膜炎 肝炎 鏈球菌 心內膜炎 呼吸系統 氣囊 parabronchus air capillary choana 二段式呼吸 體溫調節 ORT 鳥鼻氣管桿菌 鐵氟龍 PTFE 氣管病變 IB ND AI ILT 大腸桿菌 腎炎 尿酸鹽沉積 痛風 腎衰竭 貝氏定理 華氏囊 胸腺 萎縮 神經 歪頭 斜頸 細菌性腦炎 卵黃囊感染 維生素E 硫胺素 thiamin 觀星望斗 核黃素 riboflavin 捲趾 AE 跛腳 關節炎 腱鞘炎 里奧病毒 腸球菌脊椎炎 Enterococcus cecorum 游離胸椎 FTV 脛骨軟骨發育不良 脫腱病 錳 ionophore salinomycin tiamulin",
    snippet: "14 題：選擇 9、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "abstract", sectionName: "大方向與病例清單",
    keywords: "大方向與病例清單 病例清單 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "這份病例討論的大方向 這章在講什麼 王金和老師的 實際送檢病例 （編號如 #4231）與國際期刊、研討會（AAAP 2020）的病例。每個病例都在練習同一件事：…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "gut", sectionName: "肉毒與成雞球蟲",
    keywords: "肉毒與成雞球蟲 肉毒中毒與成雞球蟲 病例：肉毒中毒（#2050、2055、#2776） 病例：成雞也會感染球蟲病死亡（#4231、#4272） 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "兩個「年齡、環境」很關鍵的病例：肉毒看環境，成雞球蟲看種類與通風。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "limb", sectionName: "跛腳與蛋殼",
    keywords: "跛腳與蛋殼 里奧病毒、腸球菌脊椎炎與 MS 蛋殼異常 病例：里奧病毒感染白肉雞 病例：腸球菌脊椎炎（enterococcal spondylitis） 病例：MS 感染母雞產的蛋，蛋殼頂端變薄 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "跛腳的三種新面孔，加上 MS 的蛋殼問題。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "neuro", sectionName: "神經病變與免疫抑制",
    keywords: "神經病變與免疫抑制 周圍神經病變與 IBD 免疫抑制 病例：蛋中雞的周圍神經病變（peripheral neuropathy, PN） 傳染性華氏囊病使禽流感疫苗無效 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "腿麻痺不一定是馬立克病；免疫抑制會讓好疫苗也沒用。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "repro", sectionName: "IB 生殖道與野鳥 HPAI",
    keywords: "IB 生殖道與野鳥 HPAI IB 生殖道傷害、野鳥 HPAI 與病變對照表 病例：感染 IB 後的畸形蛋 病例：野鳥的 HPAI 雞場常見的病變探討（防檢署家禽場衛生管理手冊 39） 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "IB 不只是呼吸道病；禽流感在野鳥的病變；一張整理好的雞場病變對照表。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "serology", sectionName: "種雞抗體判讀",
    keywords: "種雞抗體判讀 AE、CAV 種雞抗體與白肉雞腫頭 種雞免疫半劑量 AE 疫苗，可以嗎？ 免疫後雞貧血病毒（CAV）抗體力價不高，怎麼辦？ 病例：白肉雞腫頭的病因 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "種雞的抗體夠不夠，決定下游小雞有沒有母源抗體保護。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "intl", sectionName: "美國病例",
    keywords: "美國病例 美國的病例：無抗飼養、蛋雞死因與出血性肝病 美國喬治亞雛雞的壞死性肝炎（產氣莢膜梭菌） 美國蛋雞一般死亡的原因 後院養雞的呼吸道疾病 蛋雞的出血性肝病症候群（Hemorrhagic Hepatopathy Syndrome） 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "國外的趨勢：減用抗菌劑後梭菌病增加；蛋雞的日常死因；菌苗引起的新病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "aaap", sectionName: "AAAP 2020 病例",
    keywords: "AAAP 2020 病例 2020 年 AAAP 研討會的 11 個病例 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "老師半夜參加美國禽病學會（AAAP）線上討論的病例；每一個都對應一個前面學過的病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "other", sectionName: "木質化胸肌、腸套疊、白冠病",
    keywords: "木質化胸肌、腸套疊、白冠病 木質化胸肌、腸套疊、猝死症候群與白冠病 木質化胸肌（Wooden breast） 腸套疊的原因 病例：漢德克蛋雞的白冠病（#Pv107-2，2018） 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "生長太快帶來的新病、限飼與腸套疊，最後是一個完整的白冠病病例。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。病例討論多半會以情境題出現。 可能考法 答題重點 大雞也會得哪種球蟲 E. …"
  },
  {
    subject: "禽病學", semester: "大四上", week: 36, weekTitle: "禽病病例討論（一）",
    url: "大四上/禽病學/week36_病例討論一.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 病例討論 case 肉毒中毒 botulism 小鼠試驗 成雞球蟲 Eimeria necatrix 搬雞 通風 里奧病毒 腱鞘炎 ELISA 腸球菌脊椎炎 Enterococcus cecorum 疫苗失敗 Mycoplasma synoviae 蛋殼頂端變薄 EAA 種蛋浸浴 MS-H 周圍神經病變 peripheral neuropathy 馬立克 A 型 B 型 背根神經節 Guillain-Barré IBD 禽流感疫苗 免疫抑制 IB 畸形蛋 輸卵管 QX 假蛋雞 HPAI 野鳥 天鵝 胰壞死 雞場常見的病變探討 AE 半劑量 CAV 雞貧血 種雞抗體 腫頭 壞死性肝炎 產氣莢膜梭菌 無抗 蛋雞死亡原因 後院雞 ORT 出血性肝病症候群 菌苗 包涵體肝炎 FAdV 8b Georgia 08 false layer 里奧病毒關節炎 Campylobacter hepaticus spotty liver Avibacterium endocarditidis 肉垂腫脹 cage layer fatigue 籠飼蛋雞疲勞症 股骨頭壞死 礦物質中毒 鉀 木質化胸肌 wooden breast 腸套疊 限飼 腺胃套疊 猝死症候群 外寄生蟲 白冠病 Leucocytozoon caulleryi 配子體 Haemoproteus",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "abstract", sectionName: "大方向與病例清單",
    keywords: "大方向與病例清單 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "這份病例討論的大方向 這章在講什麼 王金和老師的送檢病例照片與切片，大多以「 What is your diagnosis? 」的形式出現：先看圖、自己下診斷，…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "tumor", sectionName: "腫瘤",
    keywords: "腫瘤 腫瘤：馬立克病、白血病與骨髓球性白血病 Case 698：What is your diagnosis? 暫時性麻痺（Transient paralysis, TP） 馬立克病 vs 淋巴球性白血病（LL） 家禽白血病 J 亞群：骨髓球性白血病 Case 1245：宜蘭白肉雞（1992） 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "雞的三大病毒性腫瘤：怎麼從神經、華氏囊、骨頭的位置分出來。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "neuro", sectionName: "AE、歪頭與維生素",
    keywords: "AE、歪頭與維生素 AE、小雞歪頭與維生素缺乏 Case 1512：麻痺、震顫 → 家禽腦脊髓炎（AE，流行性震顫） 小雞歪頭（Torticollis）的鑑別 維生素缺乏 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "雛雞的神經症狀：先排除細菌，再想 AE、維生素。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "nd", sectionName: "新城病與禽痘",
    keywords: "新城病與禽痘 禽痘與新城病病例 病例 A970：3 月齡、未免疫的來航蛋雞 病例 #3971：36 週齡肉種雞的新城病 下游肉雞：免疫後仍發生 5 週齡肉雞 IBD 力價：樓下低、樓上高，代表什麼？ 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "新城病的典型病變、種雞發病時的陷阱、免疫後仍發生的肉雞場。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "resp", sectionName: "呼吸道診斷",
    keywords: "呼吸道診斷 由氣管病變與 RT-PCR 診斷呼吸道疾病 由氣管病變初步推測 由氣管病變＋其他病變診斷 RT-PCR 診斷流程 最新病例：5 週齡 IB＋球菌 IB 抗體比平常高 Case 3788：傳染性支氣管炎 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "先看氣管，再看其他器官；最後用分子診斷確認並分型。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "fcai", sectionName: "家禽霍亂、禽流感、ILT",
    keywords: "家禽霍亂、禽流感、ILT 家禽霍亂、禽流感與 ILT 病例 What is your diagnosis? 家禽霍亂：肉垂腫脹 禽流感病例 農民聽咳嗽聲就知道是什麼病？（+5254） ILT（4143） 越南的肉雞病例（4315） Case 3993：黑羽土種雞 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "看圖下診斷，再加上流行病學判斷：一棟一棟傳，還是同時發生？"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "bact", sectionName: "敗血症與細菌病",
    keywords: "敗血症與細菌病 敗血症、家禽霍亂與潰瘍性腸炎 敗血症與內毒素血症 家禽霍亂 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "敗血症的心臟出血、家禽霍亂在雞與鴨的病變、潰瘍性腸炎。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "parasite", sectionName: "寄生蟲",
    keywords: "寄生蟲 外寄生蟲、球蟲檢查與白冠病 外寄生蟲 檢查球蟲 農民 LINE 傳來的照片 白冠（#343） 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "蟎、球蟲與住血原蟲：怎麼看、怎麼檢查。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "nutri", sectionName: "腹水症與中毒",
    keywords: "腹水症與中毒 腹水症、ionophore 中毒與翻毛雞 腹水症的病變 腹水症的控制 Salinomycin 與 tiamulin 混用中毒（#2060） 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "生長快的肉雞的腹水症，以及兩種藥混用的中毒。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。看圖題很可能直接用講義照片。 可能考法 答題重點 暫時性麻痺 MDV、8–1…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 37, weekTitle: "禽病病例討論（二）",
    url: "大四上/禽病學/week37_病例討論二.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 病例討論 What is your diagnosis 暫時性麻痺 transient paralysis 馬立克病 淋巴球性白血病 lymphoid leukosis 華氏囊結節 骨髓球性白血病 myeloid leukosis myelocytomatosis ALV-J J 亞群 胸骨 肋骨 1245 宜蘭 白肉雞 血比容 myelocyte AE 家禽腦脊髓炎 流行性震顫 epidemic tremor 歪頭 禽痘 新城病 A970 腺胃乳突 移行部 盲腸扁桃 3971 種雞 產蛋下降 孵化率 B1 clone 30 加州新城病 IBD 力價 氣管病變 RT-PCR 多引子 multiplex PCR H5 H6 TW-I TW-II 誤診 球菌 鏈球菌 腸球菌 溶血 IB 抗體 3788 Blastn 蛋白水樣 EDS 家禽霍亂 肉垂腫脹 胰壞死 柬埔寨 增強免疫力 咳嗽聲 ILT 越南 抗生素 黑羽土雞 大腸桿菌腦膜炎 敗血症 環狀帶出血 兩極染色 潰瘍性腸炎 紅蟎 北方雞蟎 浮游法 卵囊 白冠 Leucocytozoon caulleryi andrewsi sabrazesi 隱孢子蟲 維生素E 硫胺素 核黃素 腹水症 右心室 限飼 鈉 salinomycin tiamulin 翻毛雞",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 超音波 ultrasonography 迴音強度 echogenicity 探頭 偽像 POCUS 心臟切面 都卜勒 肝膽 腸胃道 腎臟",
    snippet: "八個臨床與國考重點：迴音強度三分類、探頭頻率取捨、五種偽像、胸腔POCUS glide sign／B-line、心臟五切面與都卜勒、肝膽膽囊mucocele、腸道五層構造與腸套疊、腎臟膀胱病灶鑑別。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "basics", sectionName: "成像原理、探頭與都卜勒",
    keywords: "超音波原理 transducer 探頭 convex linear 凸陣 線陣 增益 gain setting 都卜勒效應 Doppler effect 脈衝波都卜勒 spectral Doppler 迴音強度 hyperechoic hypoechoic anechoic",
    snippet: "探頭頻率3-12MHz，聲波於不同聲阻抗界面產生回音；迴音強度分高迴音／低迴音／無迴音；都卜勒效應決定彩色血流紅藍判色。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "artifacts", sectionName: "常見偽像",
    keywords: "超音波偽像 artifact 聲影 acoustic shadowing 乾淨聲影 髒聲影 邊緣聲影 edge shadowing 後方回音增強 acoustic enhancement 多重反射 reverberation 鏡像偽像 mirror image",
    snippet: "五種常見偽像：聲影（乾淨／髒）、邊緣聲影、後方回音增強、多重反射、鏡像偽像，各自對應特定成因與影像特徵。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "thorax", sectionName: "胸腔超音波（POCUS）",
    keywords: "胸腔超音波 POCUS chest tube site pericardial site diaphragmatico-hepatic gator sign glide sign A-line B-line lung rocket 肺葉扭轉 氣胸 pneumothorax step sign 肋膜積液",
    snippet: "三個標準部位CTS／PCS／DH；glide sign＋A-line＝正常乾肺，B-line＝肺水腫或挫傷，A-line無glide sign＝氣胸，step sign為胸壁肋膜病變。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "echoviews", sectionName: "心臟超音波：方位與五種標準切面",
    keywords: "心臟超音波 echocardiography 右胸骨旁長軸 短軸 右心尖 左心尖 左胸骨旁 劍突下 subcostal M-mode motion mode 乳突肌 mushroom view RVID IVS LVID LVPW LVIDd LVIDs FS 短軸縮短率 fractional shortening DCM HCM",
    snippet: "五種標準切面：右胸骨旁長軸／短軸、左心尖、左胸骨旁、劍突下；M-mode於乳突肌層級取樣線需置於兩乳突肌中間，找5個交界點測RVID/IVS/LVID/LVPW，計算FS%評估收縮功能。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "dopplerdisease", sectionName: "都卜勒心臟超音波與常見心臟病",
    keywords: "PWD CWD 脈衝波都卜勒 連續波都卜勒 velocity 流速判讀 CDVD 慢性退化性瓣膜病 二尖瓣逆流 mitral regurgitation DCM 擴張型心肌病 HCM 肥厚型心肌病 心絲蟲 heartworm 心包積液 pericardial effusion tamponade",
    snippet: "PWD精確定點有流速上限，CWD無上限但無法定位；CDVD二尖瓣逆流、DCM心室擴張、HCM心室壁增厚、心絲蟲右心線狀構造、心包填塞為急症。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "liverbiliary", sectionName: "肝臟與膽道系統、脾臟",
    keywords: "肝臟六葉 caudate right lateral right medial quadrate left lateral left medial 膽囊 gallbladder teardrop 膽泥 sludge 膽囊黏液囊腫 mucocele kiwifruit stellate 脾臟 spleen",
    snippet: "肝臟分六葉；膽囊呈無迴音淚滴狀，壁厚小於1mm；膽囊黏液囊腫呈奇異果樣或星狀圖案，是需緊急評估手術的重要所見。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "gi", sectionName: "腸胃道",
    keywords: "腸胃道超音波 腸壁五層構造 mucosa submucosa muscularis serosa 腸壁厚度 腸套疊 intussusception target sign 靶樣徵象 異物 foreign body 黏膜迴音增強 蛋白質流失性腸病",
    snippet: "正常腸壁五層交替高低迴音；腸套疊橫切面呈靶樣徵象；常見異物包含玩具球、橡皮筋、線狀異物，各有不同聲影特徵。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "renal", sectionName: "胰臟、腎臟、膀胱與腎上腺",
    keywords: "胰臟 pancreas 腎臟 kidney 皮質 髓質 慢性腎病 CKD 多囊腎 polycystic kidney 阻塞性水腎 hydronephrosis 輸尿管擴張 hydroureter 膀胱 bladder 膀胱炎 cystitis 移形上皮癌 TCC 腎上腺 adrenal gland",
    snippet: "慢性腎病皮髓質分界模糊、皮質迴音增強；多囊腎多發無迴音囊泡；TCC好發膀胱三角區，呈向腔內突出的不規則腫塊。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 超音波 國考",
    snippet: "八點超音波總複習：迴音強度與探頭選擇、五種偽像、胸腔POCUS判讀邏輯、心臟五切面與都卜勒工具組、常見心臟病影像、肝膽膽囊病灶、腸道構造與腸套疊、腎臟膀胱病灶鑑別。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 2, weekTitle: "超音波診斷入門",
    url: "大四上/獸醫臨床及影像診斷學/week02_超音波診斷入門.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 quiz 自我測驗 超音波 國考",
    snippet: "涵蓋成像原理、偽像、胸腔心臟腹腔超音波各章節重點的練習題（共16題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "receptormap", sectionName: "受體地圖",
    keywords: "受體 位置 D2 5-HT3 5-HT4 NK1 H1 H2 M1 M3 α2 μ-opioid motilin EP3 質子幫浦 H+/K+-ATPase CTZ 嘔吐中樞 前庭 迷走神經 壁細胞 腸肌叢 副作用 物種差異 receptor map",
    snippet: "可點選的腸胃道示意圖：腦（CTZ、嘔吐中樞、前庭、下視丘）、胃（壁細胞、黏膜）、腸（腸肌叢、黏膜、腸腔）、瘤胃各位置的受體、作用藥物、連帶副作用與物種差異。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 GI pharmacology 腸胃道用藥 胃酸 消化性潰瘍 促腸蠕動 止吐 止瀉 IBD 食慾促進",
    snippet: "八個臨床與國考重點：PPI/H2blocker/Antacids抑酸效力排序、Famotidine與Cimetidine反比關係、Misoprostol NSAID潰瘍預防首選、促腸蠕動藥受體邏輯、止吐藥四條路徑選藥、犬貓催吐物種差異、Opioid止瀉禁忌、NSAID雙重潰瘍機轉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "acid", sectionName: "胃酸分泌與消化性潰瘍用藥",
    keywords: "H2 blocker Cimetidine Ranitidine Famotidine Nizatidine PPI Omeprazole 質子幫浦抑制劑 Misoprostol PGE1 Sucralfate 硫糖鋁 Bismuth subsalicylate H.pylori 三聯療法 四聯療法 制酸劑 Antacid 抗膽鹼 Darbazine",
    snippet: "H2 blocker效力排序Famotidine>Nizatidine>Ranitidine>Cimetidine；PPI不可逆結合H+/K+-ATPase；Misoprostol為NSAID潰瘍預防首選；H.pylori三聯/四聯療法根除率。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "nsaidgastric", sectionName: "NSAID 誘發胃黏膜損傷機轉",
    keywords: "NSAID 胃潰瘍 COX PGE1 PGE2 黏膜保護 前列腺素 gastric erosion",
    snippet: "NSAID抑制COX使PGE↓，喪失黏液分泌/HCO3分泌/黏膜血流/抑酸四項保護，雙重機制（全身性+局部）解釋為何注射劑型仍有潰瘍風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "laxatives", sectionName: "瀉劑與緩瀉劑",
    keywords: "瀉劑 laxative cathartic Mineral oil Psyllium Lactulose Castor oil 蓖麻油 Bisacodyl Anthraquinones 蒽醌 滲透性 刺激性 潤滑性 膨脹性",
    snippet: "四類瀉劑：潤滑（Mineral oil）、膨脹（Psyllium）、滲透（Lactulose，脫水動物禁用）、刺激（Castor oil、Anthraquinones，長期用致腸肌叢退化）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "prokinetics", sectionName: "促腸蠕動藥",
    keywords: "促腸蠕動 prokinetic Metoclopramide Domperidone Cisapride Erythromycin motilin Bethanechol D2 5-HT4 EPS 錐體外症狀",
    snippet: "Metoclopramide（穿BBB→EPS）vs Domperidone（不穿→無EPS）；Cisapride為5-HT4主要機制；Erythromycin低劑量作為motilin agonist。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "antidiarrheal", sectionName: "止瀉藥",
    keywords: "止瀉藥 Opioid Diphenoxylate Loperamide Imodium Lomotil Kaolin-pectin Bismuth subsalicylate 感染性腹瀉禁用",
    snippet: "Opioid為最有效止瀉藥但感染性腹瀉禁用；Loperamide不穿BBB為OTC，Diphenoxylate穿BBB為處方藥；Lomotil含atropine降低濫用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "antiemetics", sectionName: "嘔吐路徑與止吐藥",
    keywords: "嘔吐 emesis CTZ vestibular NST Maropitant Cerenia NK1 Ondansetron 5-HT3 化療嘔吐 Substance P antiemetic",
    snippet: "嘔吐四條路徑：前庭(M/H1)、CTZ、NST、emetic center(NK1)；Maropitant廣效止吐；Ondansetron化療誘發嘔吐最有效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "emetics", sectionName: "催吐藥",
    keywords: "催吐藥 emetic Apomorphine Xylazine 犬催吐 貓催吐 D2 alpha2 CTZ",
    snippet: "Apomorphine（D2 agonist）犬首選催吐劑，不可重複給藥；Xylazine（α2 agonist）貓首選催吐劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "ibd", sectionName: "IBD 用藥",
    keywords: "IBD 發炎性腸病 Sulfasalazine 5-ASA Olsalazine Metronidazole Tylosin Azathioprine Prednisolone",
    snippet: "Sulfasalazine經腸道菌分解為Sulfapyridine+5-ASA抗炎；Olsalazine無磺胺基毒性較低；貓需監測水楊酸毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "appetite", sectionName: "食慾促進劑與抗肥胖藥",
    keywords: "食慾促進 Mirtazapine Cyproheptadine Diazepam 抗肥胖 Dirlotapide Slentrol MTP 消脹氣 Poloxalene 消脹氣 anti-bloat simethicone 二甲基矽油 polymerized methyl silicone poloxalene 瘤胃鼓脹 frothy bloat 消泡劑",
    snippet: "Mirtazapine為貓食慾促進+止吐首選；Dirlotapide（Slentrol）為第一個FDA核准犬用抗肥胖藥，抑制MTP。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 GI 腸胃道 國考",
    snippet: "八點腸胃道用藥總複習：抑酸效力排序、H2blocker比較、Misoprostol禁忌、H.pylori治療、促腸蠕動受體差異、止吐藥選擇、催吐物種差異、IBD與食慾促進藥物。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腸胃道用藥",
    url: "大三/獸醫藥理學/腸胃道用藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 GI 腸胃道 國考",
    snippet: "涵蓋胃酸抑制、瀉劑、促腸蠕動、止吐、催吐、止瀉、IBD、食慾促進的練習題（共11題，含2題臨床情境整合題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥品索引",
    url: "大三/獸醫藥理學/藥品索引.html",
    section: "index", sectionName: "藥品索引",
    keywords: "藥品索引 drug index 查藥 藥名 藥理學 全站藥品",
    snippet: "全站藥品依英文學名字母排序索引，可依英文/中文/商品名篩選查找，每個藥品連結至對應主題頁段落。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 NSAID 非類固醇消炎藥 COX 花生四烯酸 前列腺素 消炎止痛",
    snippet: "八個臨床與國考重點：COX-1/COX-2功能區分、Coxibs心血管風險、Aspirin不可逆抑制機轉、Acetaminophen貓禁用、物種T½差異、術前7天停藥、物種特化用藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "inflammation", sectionName: "發炎反應與花生四烯酸代謝",
    keywords: "花生四烯酸 arachidonic acid COX LOX pathway PGE2 PGF2a LTB4 LTC4 SRS-A 發炎介質 histamine bradykinin",
    snippet: "花生四烯酸經COX路徑（PGs/TXA2/PGI2）與LOX路徑（LTB4趨化、LTC4/D4/E4=SRS-A支氣管收縮1000倍histamine）代謝。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "cox", sectionName: "COX 亞型與前列腺素生理作用",
    keywords: "COX-1 COX-2 COX-3 構成型 誘導型 前列腺素生理作用 PGI2 TXA2 EP3 IP TP receptor",
    snippet: "COX-1構成型維持胃黏膜/腎/血小板生理功能，COX-2誘導型介導發炎；PGI2內皮抗血栓vs TXA2血小板促血栓動態平衡。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "mechanism", sectionName: "NSAID 藥理效果與機制",
    keywords: "退燒 antipyretic 止痛 analgesic 抗血小板 antiplatelet hyperalgesia 致敏 傷害性感受器",
    snippet: "退燒：抑制下視丘PGE2；止痛：降低nociceptor致敏；抗血小板：低劑量Aspirin選擇性抑制血小板TXA2。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "classification", sectionName: "NSAID 分類",
    keywords: "NSAID分類 Salicylate Propionic acid Oxicam Pyrazolone Fenamate Coxib 化學結構分類",
    snippet: "依化學結構分類：Salicylate（Aspirin）、Propionic acid（Ibuprofen/Carprofen）、Oxicam（Meloxicam）、Coxibs選擇性COX-2。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "keydrugs", sectionName: "個別藥物詳述",
    keywords: "Aspirin Acetaminophen Phenylbutazone Flunixin Dipyrone Ketoprofen Meloxicam Naproxen Diclofenac Tepoxalin NAPQI 貓禁用 禿鷹",
    snippet: "Aspirin不可逆乙醯化COX；Acetaminophen貓絕對禁用（NAPQI毒性）；Phenylbutazone馬最常用；Flunixin馬腸絞痛首選；Diclofenac禿鷹生態事件。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "coxibs", sectionName: "COX-2 選擇性藥物（Coxibs）",
    keywords: "Coxibs Carprofen Firocoxib Robenacoxib Deracoxib Meloxicam Rofecoxib Vioxx 心血管風險 CVS toxicity",
    snippet: "COX-2選擇性藥物降低GI副作用但增加心血管血栓風險；Rofecoxib因VIGOR試驗心肌梗塞風險增4倍而下市；獸醫Coxibs比較表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "toxicity", sectionName: "副作用與毒性",
    keywords: "NSAID副作用 GI毒性 腎毒性 抗凝血 肝毒性 骨髓抑制 salicylate酸鹼失衡 呼吸性鹼中毒",
    snippet: "六大副作用系統：GI（最常見）、腎毒性、抗凝血（術前7天停藥）、肝毒性、骨髓抑制、Salicylate酸鹼失衡（治療量鹼中毒/毒性量酸中毒）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "pk", sectionName: "藥物動力學與物種差異",
    keywords: "NSAID半衰期 物種T½差異 貓 犬 馬 蛋白結合 protein binding warfarin交互作用",
    snippet: "物種T½差異極大：貓Salicylate 22-45h（需q48h）、Meloxicam貓37h vs犬12-36h；NSAID高蛋白結合競爭甲狀腺素/warfarin。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "contraindications", sectionName: "禁忌症與 FDA 核准概覽",
    keywords: "NSAID禁忌症 消化性潰瘍 FDA核准 獸醫NSAID一覽表",
    snippet: "消化性潰瘍禁用、warfarin併用出血風險、術前7天停藥、貓用藥困難；FDA核准獸醫NSAID完整清單。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 NSAID 國考",
    snippet: "八點NSAID總複習：致敏PG三種、Aspirin機轉、Acetaminophen貓禁用、Phenylbutazone物種差異、Coxibs心血管風險、貓犬用藥選擇。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "NSAID 非類固醇消炎藥",
    url: "大三/獸醫藥理學/NSAID非類固醇消炎藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 NSAID 國考",
    snippet: "涵蓋COX機轉、個別藥物、Coxibs、毒性、物種藥動學的練習題（共8題，含2題臨床情境整合題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 Beta-Lactam 抗生素 penicillin cephalosporin PBP MRSA",
    snippet: "八個臨床與國考重點：青黴素結構5位點、五分類邏輯、MRSA的PBP2a機制、Procaine物種與情境禁忌、頭孢五代規律、Ceftiofur/Cefovecin、Carbapenem的Cilastatin機轉、Aztreonam。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "penchem", sectionName: "化學結構與作用機轉",
    keywords: "β-lactam環 thiazolidone PBP transpeptidase 6-APA amidase 細胞壁合成",
    snippet: "青黴素結構5位點（thiazolidone環/β-lactam環/酶作用位/amidase切割位→6-APA/羧基）；抑制transpeptidase阻斷細胞壁合成最後一步，殺菌性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "penuses", sectionName: "獸醫治療用途五分類",
    keywords: "天然青黴素 耐酶 廣譜 Aminopenicillin Piperacillin Carboxypenicillin Hetacillin Potentiated 長效 Procaine Benzathine",
    snippet: "青黴素五分類：天然、耐酶、廣譜（Aminopenicillins/Piperacillin/Carboxypenicillins/Hetacillin）、Potentiated（+β-lactamase抑制劑）、長效（Procaine 24h/Benzathine 48-72h）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "penpk", sectionName: "給藥、抗藥性、藥動學與不良反應",
    keywords: "耐酸口服 MRSA PBP2a penicilloic acid 抗原決定基 Procaine毒性 母豬流產 賽馬 高鉀血症",
    snippet: "MRSA機轉為PBP2a；90%以上經腎排泄，殘餘形成penicilloic acid（過敏抗原）；Procaine禁忌鳥/蛇/龜/天竺鼠/絨鼠、賽馬賽前30天、母豬流產；K⁺鹽致高鉀血症與馬腹瀉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "cephgen", sectionName: "化學結構與五代分類",
    keywords: "頭孢菌素 7-ACA 五代比較 Ceftiofur Cefovecin Cefquinome 獸醫專用",
    snippet: "頭孢菌素五代表（G+/G-/酶穩定性）；1-2代基礎、3代Ceftiofur（不宜Staph）與Cefovecin（7天長效）為獸醫要角、4-5代人醫專用（僅Cefquinome供動物）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "cephpk", sectionName: "給藥、藥動學與不良反應",
    keywords: "Cephalothin Cephapirin UTI t半 爬蟲類 Ceftazidime 血液學效應 骨髓抑制",
    snippet: "Cephalothin不可治UTI、Cephapirin可；多數t½1-2h，Cefixime犬7h、Ceftiofur牛IM 8-12h；爬蟲類拉長間隔；長期高劑量致貧血與骨髓抑制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "carbapenems", sectionName: "Carbapenems",
    keywords: "Carbapenem Imipenem Cilastatin Meropenem Ertapenem DHP dehydropeptidase 腹膜炎 ESBL Carbapenemase",
    snippet: "抗菌譜最廣，用於腹膜炎等極嚴重感染；Imipenem經腎DHP代謝為腎毒性代謝物需併用Cilastatin；Meropenem/Ertapenem對DHP穩定；Ertapenem對Pseudomonas無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "monobactams", sectionName: "Monobactams",
    keywords: "Aztreonam Monobactam G(-) 無交叉過敏 取代Aminoglycoside",
    snippet: "Aztreonam僅對G(-)需氧菌有效、對多數β-lactamase有抵抗性，與Penicillin/Cephalosporin無交叉過敏；人醫用於取代毒性較高的Aminoglycoside併用情境。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 Beta-Lactam 國考",
    snippet: "依講義順序的Beta-Lactam總複習：結構5位點、五分類、Procaine禁忌、頭孢五代、PK特例、Carbapenem機轉、Monobactam、MRSA。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Beta-Lactam 類抗生素",
    url: "大三/獸醫藥理學/Beta-Lactam類抗生素.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 Beta-Lactam 國考",
    snippet: "涵蓋6-APA、頭孢4/5代定位、Imipenem-Cilastatin機轉的練習題（共4題，含1題臨床情境整合題：賽馬與母豬Procaine禁忌），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 Aminoglycoside Tetracycline Phenicol Macrolide 胺基配醣體 四環黴素 氯黴素 巨環內酯 30S 50S核糖體",
    snippet: "九個臨床與國考重點：AG不可逆殺菌vs TC可逆靜菌、無細胞壁病原邏輯、L-form膿瘍、貢丸氯黴素事件、Florfenicol結構修飾、Macrolide結合位重疊、MLSB、Tilmicosin心毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "agmech", sectionName: "AG化學、機轉與活性影響因素",
    keywords: "AG結構 30S核糖體 不可逆結合 concentration-dependent PAE 厭氧菌無效 pH 陽離子",
    snippet: "AG不可逆結合30S核糖體，殺菌、濃度依賴、有PAE；穿透需氧依賴能量步驟，厭氧菌天生抵抗；pH/細胞碎片/氧氣/陽離子影響活性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "agclinical", sectionName: "AG治療用途、給藥與藥動學",
    keywords: "Gentamicin Amikacin Tobramycin Neomycin Streptomycin Apramycin Pulse therapy 關節腔注射 區域肢體灌注",
    snippet: "Gentamicin/Amikacin廣譜含Pseudomonas；Neomycin不可全身給藥；Pulse therapy SID降低毒性；關節腔注射與區域肢體灌注治馬感染。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "agtox", sectionName: "AG三大不良反應",
    keywords: "耳毒性 腎毒性 神經肌肉阻斷 ototoxicity nephrotoxicity GGT Calcium gluconate 鼓膜",
    snippet: "AG三大毒性：耳毒性（鼓膜完整性）、腎毒性（GGT:Cr比值監測、SID降低風險）、神經肌肉阻斷（Calcium gluconate治療）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "tcmech", sectionName: "TC化學結構與作用機轉",
    keywords: "Tetracycline 兩性 螯合陽離子 30S可逆結合 bacteriostatic",
    snippet: "TC剛性多環結構，兩性、螯合陽離子累積於骨骼牙齒；可逆結合30S核糖體，靜菌性廣譜，攝取需氧故對厭氧菌穿透差。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "tcclinical", sectionName: "TC獸醫治療用途",
    keywords: "無細胞壁病原 Mycoplasma Doxycycline 蜱媒 Wolbachia心絲蟲 L-form膿瘍 馬駒攣縮肌腱 歐羅肥",
    snippet: "TC對無細胞壁病原（Mycoplasma、L-form）有效，β-lactam則無效；Doxycycline蜱媒感染首選、犬心絲蟲輔助；OTC治馬駒攣縮肌腱；台灣歐羅肥＝Chlortetracycline。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "tcpk", sectionName: "TC藥動學、抗藥性與不良反應",
    keywords: "金屬離子螯合 Doxycycline腸道排泄 UTI不適用 馬匹禁忌 牙齒染色 外流泵",
    snippet: "TC與Ca/Mg/Fe/Al螯合降低吸收；Doxycycline 75%腸道排泄不適合UTI；馬匹口服/注射TC禁忌；幼齡動物牙齒染色（Doxy/Mino較少見）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "phenicol", sectionName: "Phenicols化學、機轉、用途與不良反應",
    keywords: "Chloramphenicol Florfenicol Thiamphenicol 50S核糖體 貢丸 再生不良性貧血 台灣禁用",
    snippet: "結合50S抑制胜肽鍵形成；Chloramphenicol台灣禁用食品動物（2012貢丸氯黴素事件）；Florfenicol氟取代-NO2消除再生不良性貧血風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "macromech", sectionName: "Macrolides化學、機轉與抗藥性",
    keywords: "Macrolide 50S核糖體 可逆結合 MLSB 結合位重疊 Lincosamide Streptogramin",
    snippet: "Macrolide可逆結合50S，靜菌；與Phenicol/Streptogramin/Lincosamide結合位重疊不可併用；抗藥性主因核糖體甲基化，葡萄球菌MLSB交叉抗藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "macroclinical", sectionName: "Macrolides個別藥物治療用途",
    keywords: "Erythromycin Azithromycin Clarithromycin Tylosin Tilmicosin Tulathromycin 馬駒Rhodococcus equi",
    snippet: "馬駒Rhodococcus equi肺炎用Erythromycin/Azithromycin/Clarithromycin+Rifampin；Tylosin牛羊豬Mycoplasma與犬貓IBD；Tilmicosin牛呼吸道疾病。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "macropk", sectionName: "Macrolides給藥、藥動學與不良反應",
    keywords: "呼吸道分泌物濃縮 白血球 肺組織 Tilmicosin心臟毒性 反芻動物腹瀉 馬腹瀉",
    snippet: "Macrolide濃縮於呼吸道分泌物/乳汁/白血球；Tilmicosin對牛以外物種心臟毒性；成年反芻動物口服Erythromycin、成年馬Tylosin可致嚴重腹瀉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 AG TC Phenicol Macrolide 國考",
    snippet: "依講義順序總複習：AG三大毒性、TC無細胞壁邏輯、Doxycycline特例、Phenicol貢丸事件與Florfenicol修飾、Macrolide結合位重疊、馬駒Rhodococcus。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "胺基配醣體、四環黴素、氯黴素與巨環內酯類",
    url: "大三/獸醫藥理學/胺基配醣體四環黴素與氯黴素類.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 AG TC Phenicol Macrolide 國考",
    snippet: "涵蓋L-form膿瘍機轉、Florfenicol結構修飾、Macrolide結合位重疊、Tilmicosin誤用的練習題（共4題，含1題臨床情境整合題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 磺胺 喹諾酮 Sulfonamide Fluoroquinolone TMP DNA gyrase 視網膜退化",
    snippet: "八個臨床與國考重點：磺胺假冒PABA機轉、膿瘍與立克次體禁忌、犬不乙醯化、TMP前列腺離子陷阱、FQ抑制DNA gyrase、Enrofloxacin小型哺乳類安全性、MPC、貓視網膜退化。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfahistory", sectionName: "歷史與相關化合物",
    keywords: "Prontosil Sulfanilamide Domagk 諾貝爾獎 Glipizide Thiazides Celecoxib",
    snippet: "1906年合成Sulfanilamide；Prontosil經動物實驗證實有效，Domagk獲1939年諾貝爾獎；磺胺結構也見於Glipizide、利尿劑、Celecoxib等非抗菌藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfamech", sectionName: "作用機轉與侷限性",
    keywords: "PABA dihydropteroate synthase 葉酸合成 膿性環境 厭氧菌 Enterococcus 靜止期細菌",
    snippet: "磺胺藥競爭性抑制dihydropteroate synthase阻斷葉酸合成；哺乳細胞與利用預成型葉酸的細菌不受影響；膿性環境與厭氧感染效果較差。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfachem", sectionName: "化學結構與特性",
    keywords: "p-amino group 弱酸 獨立溶解度定律 Triple-sulfa 結晶尿",
    snippet: "#4位p-amino group須游離；弱酸低水溶性；獨立溶解度定律是Triple-sulfa複方設計原理，降低結晶尿風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfauses", sectionName: "治療用途十二分類",
    keywords: "Sulfamethazine Sulfadimethoxine Sulfamethoxazole Sulfasalazine Sulfaguanidine 長效 快速排泄 腸道型 外用型 球蟲病",
    snippet: "磺胺藥十二分類：長效（牛羊豬）、快速排泄/眼用（UTI）、腸道型（IBD）、外用（燒傷）、球蟲病/弓蟲症。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "potentiated", sectionName: "Potentiated Sulfonamides",
    keywords: "Trimethoprim Ormetoprim 序列雙重阻斷 離子陷阱 犬前列腺炎",
    snippet: "TMP/Ormetoprim抑制DHFR與磺胺藥序列雙重阻斷達殺菌效果；TMP有機鹼於酸性前列腺液離子陷阱濃縮，是犬前列腺炎首選。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfaresist", sectionName: "抗藥性機制",
    keywords: "交叉抗藥 PABA生產 外流泵 Enterococcus外源性葉酸 potentiated抗藥性較少",
    snippet: "對一種磺胺抗藥即對所有磺胺抗藥；Enterococcus體外敏感體內無效因利用外源性葉酸；Potentiated抗藥性較單用少見。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfapk", sectionName: "藥動學",
    keywords: "犬不乙醯化 acetylation glucuronide oxidation quinone代謝物 Vd T大於S 乳汁",
    snippet: "犬不進行N4乙醯化，改走氧化路徑產生quinone代謝物；TMP的Vd大於磺胺藥（離子陷阱）；磺胺藥乳汁濃度低不利治療。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "sulfaadverse", sectionName: "不良反應與禁忌症",
    keywords: "結晶尿 KCS Doberman關節炎 延遲過敏 立克次體禁忌 精子數減少 假性甲低",
    snippet: "七大不良反應：結晶尿、KCS、凝血異常、Doberman關節炎/延遲過敏、精子數減少、TMP致假性甲低；禁忌症含膿瘍與立克次體感染。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "fqchem", sectionName: "化學、機轉與抗菌譜",
    keywords: "N7-piperazine DNA gyrase Novobiocin Nalidixic acid Pseudomonas Staphylococci Pradofloxacin",
    snippet: "N7-piperazine增加抗Pseudomonas活性；抑制DNA gyrase殺菌濃度依賴；G(-)活性佳、G(+)較弱；第三代Pradofloxacin對G(+)厭氧菌增強。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "fquses", sectionName: "獸醫治療用途",
    keywords: "Enrofloxacin 小型哺乳類 Clostridium腸炎 爬蟲類 Danofloxacin Difloxacin",
    snippet: "Enrofloxacin不覆蓋厭氧菌，不誘發小型哺乳類Clostridium腸炎；Danofloxacin牛呼吸道不得用於乳牛；爬蟲類消除慢需拉長間隔。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "fqpk", sectionName: "給藥與藥動學",
    keywords: "AUC/MIC 濃度依賴 半衰期 爬蟲類36-55小時 抗生素後效應",
    snippet: "FQ屬AUC/MIC依賴型；犬口服吸收快；爬蟲類t½極長（蜥蜴36h、短吻鱷55h）；對G(+)有抗生素後效應。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "fqresist", sectionName: "抗藥性與MPC概念",
    keywords: "gyrA parC突變 Campylobacter jejuni 家禽禁用 Mutant Prevention Concentration MPC 次治療劑量",
    snippet: "gyrA/parC基因突變致抗藥；Campylobacter抗藥性致美國禁FQ用於家禽；MPC=8-10倍MIC，次治療劑量最危險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "fqadverse", sectionName: "不良反應",
    keywords: "貓視網膜退化 Orbifloxacin Marbofloxacin Pradofloxacin 軟骨侵蝕 肌腱斷裂 phenobarbital癲癇",
    snippet: "貓急性不可逆視網膜退化，Orbi/Marbo毒性最低、Prado無毒性；幼齡動物軟骨侵蝕可逆；Enrofloxacin可能誘發服用phenobarbital犬的癲癇發作。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 磺胺 喹諾酮 國考",
    snippet: "依講義順序總複習：磺胺機轉與禁忌、犬乙醯化缺陷、TMP離子陷阱、FQ機轉、Enrofloxacin小型哺乳類安全性、MPC、貓視網膜退化。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "磺胺與喹諾酮類",
    url: "大三/獸醫藥理學/磺胺與喹諾酮類.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 磺胺 喹諾酮 國考",
    snippet: "涵蓋Enrofloxacin小型哺乳類安全性、立克次體禁忌、MPC概念的練習題（共4題，含1題臨床情境整合題：貓Enrofloxacin視網膜風險），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 Lincosamide Vancomycin Ionophore MLSB MIC breakpoint 選藥原則 抗藥性機制",
    snippet: "九個臨床與國考重點：Lincosamide禁忌與MLSB、Vancomycin/Tylosin抗藥基因連鎖、Ionophore馬毒性、粒線體毒性統整、Time/Concentration-dependent killing、選藥八問、MRSA演化史。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "lincomech", sectionName: "Lincosamides化學、機轉與抗菌譜",
    keywords: "Lincomycin Clindamycin Pirlimycin 50S核糖體 MLSB 厭氧菌",
    snippet: "結合50S核糖體，與Phenicol/Streptogramin/Macrolide共用結合位；對G(+)需氧菌與專性厭氧菌有效，G(-)天生抵抗。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "lincouses", sectionName: "Lincosamides治療用途、給藥與藥動學",
    keywords: "豬痢疾 牛乳腺炎 MRSA軟組織 Toxoplasmosis Neosporosis 骨骼穿透 乳汁殘留",
    snippet: "Lincomycin豬痢疾；Pirlimycin牛乳腺炎乳管灌注；Clindamycin MRSA軟組織/犬貓Toxoplasmosis；骨骼軟組織穿透優異，酸性組織累積致乳汁殘留。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "lincoresist", sectionName: "Lincosamides抗藥性與不良反應",
    keywords: "MLSB交叉抗藥 轉譯後甲基化 馬兔倉鼠天竺鼠 C. difficile Metronidazole併用",
    snippet: "50S核糖體轉譯後甲基化致MLSB交叉抗藥；禁用馬兔倉鼠天竺鼠（C. difficile致命腸炎）；Metronidazole常與Clindamycin併用預防偽膜性腸炎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "spectinometro", sectionName: "Spectinomycin與Metronidazole",
    keywords: "Spectinomycin aminocyclitol Metronidazole nitroimidazole Giardia Trichomoniasis 神經毒性",
    snippet: "Spectinomycin結合30S但靜菌無顯著毒性；Metronidazole被厭氧菌/原蟲還原為細胞毒性代謝物，高劑量致眼震/共濟失調/癲癇。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "rifampin", sectionName: "Rifampin",
    keywords: "Rifampin RNA polymerase 馬駒Rhodococcus equi 紅橙色尿 肝酵素誘導",
    snippet: "抑制DNA-dependent RNA polymerase；馬駒Rhodococcus equi肺炎標準合併治療（+Erythromycin）；誘導肝微粒體酵素；無害紅橙色尿。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "tiamulin", sectionName: "Tiamulin",
    keywords: "Tiamulin 豬 Haemophilus 痢疾 Valnemulin",
    snippet: "結合50S核糖體機轉類似Macrolides；豬Haemophilus肺炎與痢疾；豬群過度擁擠可能致皮膚炎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "vancomycin", sectionName: "Vancomycin",
    keywords: "Vancomycin D-Ala-D-Ala MRSA Tylosin抗藥基因連鎖 Avoparcin 食品動物禁用",
    snippet: "結合peptidoglycan前驅物D-Ala-D-Ala非PBP機轉，MRSA仍有效；Tylosin抗藥基因與Vancomycin抗藥基因同一質體；儲備抗生素，食品動物禁用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "bacpoly", sectionName: "Bacitracin與Polymyxins",
    keywords: "Bacitracin 細胞壁合成第二步 Polymyxin B Colistin 三聯抗生素軟膏 馬內毒素血症",
    snippet: "Bacitracin抑制細胞壁合成第二步，三聯軟膏成分；Polymyxin B/Colistin陽離子多胜肽破壞G(-)外膜，馬緩慢IV治內毒素血症。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "nitronovo", sectionName: "Nitrofurans與Novobiocin",
    keywords: "Nitrofurantoin UTI酸性尿液 致癌 Novobiocin DNA gyrase ATP Tetracycline協同",
    snippet: "Nitrofurantoin犬貓UTI酸性尿液效果最佳，食品動物禁用（致癌）；Novobiocin阻斷ATP與DNA gyrase結合，與Tetracycline協同治犬感染。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "streptoiono", sectionName: "Streptogramins與Ionophores",
    keywords: "Synercid Virginiamycin VISA VRSA Monensin 離子載體 馬匹中毒 粒線體毒性",
    snippet: "Synercid（Dalfopristin+Quinupristin）治VRE/MRSA；Virginiamycin用途與Synercid抗藥性關聯；Monensin馬匹最易中毒，粒線體毒性統整AG/CAP/FQ機轉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "selectbasics", sectionName: "抗菌譜、MIC與殺菌動力學",
    keywords: "體質性抗藥性 MIC breakpoint Time-dependent Concentration-dependent Peak/MIC AUC/MIC",
    snippet: "MIC≤breakpoint為敏感；Time-dependent killing（β-lactam/Clindamycin/Vancomycin）vs Concentration-dependent（FQ/AG，Peak/MIC、AUC/MIC）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "selectquestions", sectionName: "選藥八問與其他考量",
    keywords: "選藥八問 停藥期 免疫力低下 殺菌性優先 抑菌性藥物清單",
    snippet: "選抗生素前的八個問題（需要嗎、病原、PK能否達MIC、breakpoint、劑量療程）；免疫力低下優先殺菌性藥物；食品動物停藥期考量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "resistmech", sectionName: "抗藥性機制與MRSA演化史",
    keywords: "酵素去活化 標的修飾 外流泵 突變 接合 轉導 轉型 MRSA CRE VRE VISA VRSA演化史",
    snippet: "五大抗藥機轉與四種獲得方式（突變/接合/轉導/轉型）；金黃色葡萄球菌1940青黴素→1970 MRSA→1997 VISA→2002 VRSA演化史；WHO 2050超級細菌預測。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 Lincosamide Vancomycin 選藥原則 國考",
    snippet: "八點總複習：Lincosamide禁忌、Vancomycin/Tylosin基因連鎖、Ionophore馬毒性、MIC/breakpoint、選藥八問、抗藥性機轉、MRSA演化史。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "Lincosamide、其他抗生素與選藥原則",
    url: "大三/獸醫藥理學/Lincosamide與其他抗生素.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 Lincosamide 選藥原則 國考",
    snippet: "涵蓋Tylosin/Vancomycin抗藥基因連鎖、突變選擇壓力、Concentration-dependent給藥策略的練習題（共4題，含1題臨床情境整合題），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 Opioid 鴉片類 Morphine Fentanyl 受體 mu kappa delta",
    snippet: "八個臨床與國考重點：μ/κ受體功能分工、物種CNS抑制vs興奮、Neuroleptanalgesia組合、Fentanyl效力100倍、Buprenorphine天花板效應、Naloxone逆轉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "painphysiology", sectionName: "疼痛生理與Gate Control理論",
    keywords: "Nociception Gate Control Theory 疼痛介質 Substance P PGE hyperalgesia 四步驟",
    snippet: "Gate control理論描述脊髓層級痛覺閘門調控；Nociception四步驟（Transduction/Transmission/Modulation/Perception）與對應藥物介入點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "opioidreceptors", sectionName: "鴉片受體與細胞機轉",
    keywords: "mu kappa delta受體 G-protein coupled receptor Gi cAMP K+通道 Ca2+通道",
    snippet: "μ受體脊髓上鎮痛/愉悅感，κ受體脊髓鎮痛/煩躁感；G-protein coupled機轉：突觸前關Ca2+通道、突觸後開K+通道過極化。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "classification", sectionName: "藥物分類與效力比較",
    keywords: "Full agonist Partial agonist Mixed agonist antagonist 效力比較表",
    snippet: "Opioid四大分類（Full/Partial/Mixed/Antagonist）與效力比較表：Fentanyl(100)>Buprenorphine(25)>Oxymorphone(10-15)>Morphine(1)。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "pharmacology", sectionName: "藥理作用與物種差異",
    keywords: "CNS抑制興奮 物種差異 縮瞳散瞳 體溫調節 呼吸抑制 心血管效應",
    snippet: "貓馬豬羊牛易CNS興奮，人犬兔猴CNS抑制；縮瞳（犬鼠兔人）vs散瞳（貓羊馬猴）；所有型Agonist皆抑制呼吸，過量致死主因。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "clinicaluse", sectionName: "臨床用途與Neuroleptanalgesia",
    keywords: "Neuroleptanalgesia 神經安定鎮痛 Innovar-Vet Fentanyl Droperidol Oxymorphone Acepromazine",
    snippet: "Neuroleptanalgesia是Opioid+Tranquilizer組合，常見配方Fentanyl+Droperidol、Oxymorphone/Morphine+Acepromazine、Butorphanol+Xylazine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "fullagonists", sectionName: "完全與部分Agonist個論",
    keywords: "Codeine Oxymorphone Hydromorphone Meperidine Tramadol Methadone",
    snippet: "Codeine口服輕度疼痛；Oxymorphone效力10倍Morphine；Meperidine馬腸絞痛；Tramadol三重機轉；Methadone犬貓馬Morphine替代品。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "fentanylfamily", sectionName: "Fentanyl家族與野生動物用藥",
    keywords: "Fentanyl Remifentanil Sufentanil Alfentanil Carfentanil Etorphine Diprenorphine 野生動物保定",
    snippet: "Fentanyl效力100倍Morphine，貼片維持72小時；Carfentanil限大型野生動物禁用於馬；Etorphine效力4000-10000倍Morphine需備Diprenorphine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "mixedantagonists", sectionName: "混合型與拮抗劑",
    keywords: "Butorphanol Nalbuphine Buprenorphine Nalorphine Naloxone Naltrexone 天花板效應 ceiling effect",
    snippet: "Butorphanol馬匹偏好使用；Buprenorphine天花板效應治療指數極高；Naloxone純拮抗逆轉呼吸抑制但失去鎮痛，對Carfentanil無效需用Naltrexone。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "pktoxtolerance", sectionName: "藥動學、毒性與耐受性",
    keywords: "Vd大 血腦屏障 新生動物敏感 幼豬敏感 耐受性 身體依賴 戒斷症候群 tachyphylaxis",
    snippet: "Opioid高Vd（>1L/kg）鹼性生物鹼；新生動物BBB未成熟更敏感；幼豬對Morphine興奮性作用特別敏感；耐受性發展不均，縮瞳便秘幾乎不產生耐受。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "otheranalgesics", sectionName: "其他鎮痛輔助藥物",
    keywords: "Apomorphine Phenothiazines Ketamine Amantadine Gabapentin Amitriptyline Lidocaine patch",
    snippet: "Apomorphine犬催吐劑（D2 agonist）；Gabapentin結合α2δ次單元降低Glutamate釋放，用於神經性疼痛；Lidocaine patch局部鎮痛12-24h。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 考試 Opioid 鴉片類 國考",
    snippet: "八點鴉片類止痛藥總複習：受體分工、物種CNS反應、藥物分類效力、Neuroleptanalgesia、Fentanyl家族、Buprenorphine特性、逆轉劑選擇、耐受性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鴉片類止痛藥",
    url: "大三/獸醫藥理學/鴉片類止痛藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 是非題 選擇題 簡答題 臨床情境題 quiz 自我測驗 Opioid 鴉片類 國考",
    snippet: "涵蓋馬匹Opioid選藥、Buprenorphine天花板效應、Carfentanil逆轉劑、Naloxone逆轉機轉的練習題（共5題，含1題臨床情境整合題：新生幼犬與幼豬Opioid敏感性），點擊即可顯示答案與解析。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 鎮靜 術前用藥 Barbiturate Benzodiazepine GABA",
    snippet: "八個重點：GABAA機轉、Barbiturates三級分類、Sighthound禁忌、BZD安全性、Flumazenil、Phenothiazines、Buspirone。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "cnsdepression", sectionName: "CNS抑制光譜與GABAA機轉",
    keywords: "CNS抑制光譜 全光譜 GABAA 氯離子通道 β次單元 γ次單元",
    snippet: "Barbiturates/酒精全光譜可致死，BZD有限光譜；Barbiturates結合β次單元增加開啟時間，BZD結合γ次單元增加開啟頻率且需GABA。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "barbiturates", sectionName: "Barbiturates（巴比妥類）",
    keywords: "Thiopental Methohexital Pentobarbital Phenobarbital 再分佈 Greyhound Sighthound",
    snippet: "超短效/短效/長效三級；麻醉終止靠再分佈；瘦體型犬種恢復延長，改用Methohexital或Propofol。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "benzodiazepines", sectionName: "Benzodiazepines（BZD）",
    keywords: "Diazepam Midazolam Flumazenil 癲癇重積 貓反常興奮 馬",
    snippet: "BZD不造成全身麻醉；Diazepam癲癇首選；貓反常興奮與肝毒性、馬效果差；Flumazenil拮抗。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "tranquilizers", sectionName: "Phenothiazines、Butyrophenones與α2 Agonists",
    keywords: "Acepromazine Chlorpromazine Azaperone Droperidol Xylazine Detomidine Medetomidine Atipamezole Yohimbine Tolazoline epinephrine reversal α2D 主要鎮定劑",
    snippet: "Phenothiazines阻斷D2與α1、無鎮痛、不可併用Epinephrine；Butyrophenones；α2 agonists雙相血壓、心輸出量↓約50%、反芻動物α2D敏感，Atipamezole/Yohimbine/Tolazoline拮抗。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "otherpremed", sectionName: "其他鎮靜輔助藥物",
    keywords: "Chloral hydrate Buspirone 5-HT1A Ethanol Disulfiram",
    snippet: "Chloral hydrate大動物術前用藥；Buspirone不作用GABA用於行為治療；Disulfiram抑制Aldehyde dehydrogenase。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 鎮靜 術前用藥 國考",
    snippet: "八點總複習：CNS光譜、GABAA機轉、Barbiturates三級、Sighthound、BZD安全性、Phenothiazines、α2 agonists、Buspirone。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "鎮靜與術前用藥",
    url: "大三/獸醫藥理學/鎮靜與術前用藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 鎮靜 術前用藥",
    snippet: "涵蓋GABAA機轉、Sighthound Thiopental、Flumazenil、貓口服Diazepam肝壞死、Xylazine反芻動物α2D的練習題（共6題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 注射式麻醉藥 再分佈 Propofol Ketamine",
    snippet: "八個重點：再分佈終止效果、Sighthound禁忌、Propofol不蓄積、Etomidate心血管穩定、Ketamine NMDA拮抗。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "terminology", sectionName: "麻醉名詞學與麻醉分期",
    keywords: "平衡麻醉 解離性麻醉 術前 誘導 維持 恢復",
    snippet: "全身麻醉、平衡麻醉、解離性麻醉定義；麻醉四分期（鎮痛/興奮/外科麻醉/延腦抑制）；術前/誘導/維持/恢復各階段用藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "pkprinciples", sectionName: "藥動學原理：再分佈",
    keywords: "再分佈 redistribution 脂溶性 蓄積 恢復延長",
    snippet: "麻醉效果終止靠藥物從CNS再分佈到肌肉/脂肪而非代謝；重複注射致蓄積、肝功能不佳恢復延長。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "barbiturateIA", sectionName: "超短效Barbiturates",
    keywords: "Thiopental Methohexital Greyhound Sighthound 顱內壓 癲癇",
    snippet: "Thiopental vs Methohexital比較；Greyhound缺代謝酵素、瘦體型犬種脂肪少，改用Methohexital。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "nonbarbiturate", sectionName: "Propofol與Etomidate",
    keywords: "Propofol Etomidate Heinz body 腎上腺抑制 心血管穩定",
    snippet: "Propofol快速代謝不蓄積但貓連續使用致Heinz body；Etomidate心血管穩定但腎上腺抑制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "dissociatives", sectionName: "解離性麻醉藥",
    keywords: "Ketamine Tiletamine NMDA 解離性麻醉 Telazol 僵直",
    snippet: "Ketamine非競爭性NMDA拮抗；眼睛張開肌張力增加；不可單獨使用，馬單用恢復期譫妄。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "otheragents", sectionName: "其他輔助藥物",
    keywords: "Guaifenesin Alphaxalone Saffan Cremophor",
    snippet: "Guaifenesin中樞肌肉鬆弛；Alphaxalone GABAA致效劑，舊賦形劑致過敏已改良。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "comparison", sectionName: "藥物比較與臨床組合",
    keywords: "CBF ICP MAP 心肺效應 犬麻醉組合",
    snippet: "Ketamine唯一升高CBF/ICP/HR/CO；Etomidate對MAP與CO影響最小；犬常見麻醉搭配範例。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 注射式麻醉 國考",
    snippet: "八點總複習：再分佈、Sighthound、Propofol、Etomidate、Ketamine機轉、Telazol、Saffan。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "注射式麻醉藥",
    url: "大三/獸醫藥理學/注射式麻醉藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 注射式麻醉",
    snippet: "涵蓋顱內壓病患選藥、Ketamine單用禁忌、Propofol優勢、Greyhound與貓Propofol的練習題（共4題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 吸入性麻醉 MAC 血液溶解度 Isoflurane Sevoflurane",
    snippet: "八個重點：血液溶解度、MAC、第二氣體效應、Iso/Sevo主流、Halothane風險、惡性高燒、Methoxyflurane淘汰。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "uptake", sectionName: "吸收動力學與血液溶解度",
    keywords: "血液氣體分配係數 blood gas partition 第二氣體效應 second gas effect",
    snippet: "血液溶解度越低誘導恢復越快：Desflurane 0.42最快、Methoxyflurane 13極慢；N2O第二氣體效應。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "mac", sectionName: "MAC（效力）概念",
    keywords: "MAC 最低肺泡濃度 Meyer-Overton 降低MAC 升高MAC",
    snippet: "MAC使50%無反應的肺泡濃度，越低越強；手術用1.2-1.5倍MAC；術前用藥降低MAC。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "agents", sectionName: "個別藥物比較",
    keywords: "Isoflurane Sevoflurane Desflurane Halothane Enflurane Methoxyflurane Nitrous oxide 擴散性缺氧",
    snippet: "各吸入藥血液溶解度、代謝比例、特色；N2O擴散性缺氧；Methoxyflurane腎毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "toxicity", sectionName: "副作用與惡性高燒",
    keywords: "惡性高燒 Malignant Hyperthermia Dantrolene Halothane肝炎 Succinylcholine",
    snippet: "惡性高燒由吸入藥與Succinylcholine觸發SR Ca2+失控釋放；Dantrolene+降溫+純氧。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "clinicaluse", sectionName: "誘導與維持策略",
    keywords: "面罩誘導 腔室誘導 維持 氣道保護",
    snippet: "Sevoflurane最適合面罩誘導；腔室誘導用於難保定小動物；吸入維持氣道保護深度易控制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 吸入性麻醉 國考",
    snippet: "八點總複習：血液溶解度、MAC、N2O、Iso/Sevo、Halothane、惡性高燒。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "吸入性麻醉藥",
    url: "大三/獸醫藥理學/吸入性麻醉藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 吸入性麻醉",
    snippet: "涵蓋血液溶解度、MAC影響因素、惡性高燒、誘導策略的練習題（共4題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 局部麻醉藥 Na通道 Ester Amide Lidocaine Bupivacaine",
    snippet: "八個重點：Na+通道阻斷、Ester/Amide、pKa與感染、Epinephrine、CNS先於心血管毒性、Prilocaine、PABA。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "mechanism", sectionName: "作用機轉",
    keywords: "Na通道阻斷 動作電位 痛覺溫覺觸覺壓覺運動 神經纖維",
    snippet: "局部麻醉藥阻斷Na+通道；阻斷順序：痛→溫→觸→壓→運動。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "classification", sectionName: "分類與影響因素",
    keywords: "Ester Amide 短效 中效 長效 pKa 感染 Epinephrine",
    snippet: "Ester由血漿膽鹼酯酶水解、Amide肝臟代謝；pKa接近7.4起效快；感染酸性環境效果減弱。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "types", sectionName: "局部麻醉種類",
    keywords: "表面麻醉 浸潤 神經阻斷 硬脊膜外 脊髓 靜脈區域阻斷",
    snippet: "八種局部麻醉技術；硬脊膜外可用Opioid、局麻藥、α2 agonist。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "drugs", sectionName: "個別藥物",
    keywords: "Procaine Proparacaine Benzocaine Lidocaine Prilocaine EMLA Bupivacaine Ropivacaine MS-222",
    snippet: "Ester與Amide各藥特性；Procaine代謝為PABA干擾磺胺；Bupivacaine效力4倍Lidocaine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "toxicity", sectionName: "毒性與處置",
    keywords: "CNS毒性 心血管毒性 變性血紅素血症 Diazepam 抽搐",
    snippet: "CNS毒性先於心血管毒性；Diazepam+氧氣處置；Prilocaine/Benzocaine致變性血紅素血症。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 局部麻醉 國考",
    snippet: "八點總複習：機轉、Ester/Amide、pKa、Epinephrine、毒性順序、Prilocaine、Bupivacaine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "局部麻醉藥",
    url: "大三/獸醫藥理學/局部麻醉藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 局部麻醉",
    snippet: "涵蓋感染組織效果、毒性時序、Prilocaine、Procaine與磺胺的練習題（共4題）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 包含哪些領域 用哪些方法 由誰來做 運動醫學 復健與物理治療 疼痛管理 動物醫事助理 2020 成立正式科別 DACVSMR 與 CCRP 專科獸醫師 認證 UWTM 與 LTM PW 與 CW",
    snippet: "整門課的地圖：獸醫復健（康復）包含哪些領域（運動醫學、復健與物理治療、疼痛管理）、用哪些方法（理療儀器、運動復健、手技、中獸醫針灸），以及在歐美與台灣由誰來做、要有什麼認證。最後用臺大動物醫院復健科的設備與一隻四肢癱瘓老犬的病例，示範這些方法怎麼串在一起。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "scope", sectionName: "復健的三大領域",
    keywords: "三大領域 講義縮寫的全名 運動醫學 復健與物理治療 骨科 神經科 老年 矯具與義肢 疼痛管理 CVPP",
    snippet: "講義把獸醫復健分成三塊：運動醫學、復健與物理治療、疼痛管理。每一塊後面都有對應的課。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "modalities", sectionName: "常用理療復健",
    keywords: "常用理療復健 Physical Modalities 七種常用理療 TENS NMES Class III Class IV PW CW PEMF tPEMF Focus Radial",
    snippet: "講義 p.5 列出七種「常用理療復健」，就是第 5、6 週兩份儀器講義的主角。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "exercise", sectionName: "運動復健",
    keywords: "運動復健 Therapeutic Exercise 運動治療目標 常用項目 CSCC CCFT",
    snippet: "運動復健分「目標」「門診常用項目」「居家項目」三層；目標是之後各疾病頁反覆出現的五個詞。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "manual", sectionName: "手技復健與中獸醫",
    keywords: "手技復健與中獸醫 Manual Therapy & TCVM 手技復健的五種方法 中獸醫：針灸 推拿按摩 關節鬆動術 關節活動與伸展 肌內效貼紮 CVTP CCMT CVMMP CSMP CKTP 止痛 幫助修復 恢復功能 CVA 通則不痛 腦內啡釋放 門戶理論 細微創傷",
    snippet: "不靠儀器、用手做的治療，以及中獸醫針灸。詳細內容在第 9 週（針灸推拿按摩）與第 11、13 週（手技、肌內效貼紮實作）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "workforce", sectionName: "人醫與獸醫、專科與認證",
    keywords: "人醫與獸醫的分工、專科與認證 Workforce & Certification 復健醫療人醫及獸醫比較表 歐美專科獸醫師 國際認證課程 本課出現過的認證縮寫總表 台灣（以臺大為例） 診斷及治療 復健治療 輔助 協助 台灣目前由動物醫事助理「輔助」復健治療 DACVSMR DECVSMR 犬（canine） 馬（equine） 住院醫師訓練 3–5 年 CCRP CCRT CCRV CCAT -P -T -V -N -VT -A 獸醫外科 獸醫復健及整合醫學科 2018 年 2020 年成立正式科別",
    snippet: "誰可以診斷、誰執行治療、誰協助：人醫、歐美獸醫、台灣獸醫三套制度對照。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "ntuh", sectionName: "臺大動物醫院復健科實況",
    keywords: "門診與空間 特殊診斷評估設備 治療空間與居家運動 復健門診 中獸醫門診 疼痛門診",
    snippet: "門診類別、評估設備與治療空間；這些設備在第 5、6、8 週會分別細講。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "case", sectionName: "病例：四肢癱瘓老犬",
    keywords: "病例介紹：頸椎外傷後四肢癱瘓 Case Report 基本資料 Outcomes 進展時間軸 14 歲 四肢癱瘓（tetraplegia） 頸椎外傷性椎間盤 四肢癱瘓 水中跑步機（UWTM） 陸上跑步機（LTM） 不需協助可以行走 恢復 治療隨功能升級 時間長",
    snippet: "一隻 14 歲大型混種犬，從四肢癱瘓到恢復自由活動約 11 個月；看每一階段換成什麼治療。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "schedule", sectionName: "課程安排與參考書",
    keywords: "課程安排與參考文獻 Course Schedule 課程安排 參考文獻 10 11/11 期中考 16 12/23 期末考",
    snippet: "16 週課表（第 10 週期中考、第 16 週期末考）與老師列的參考書。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 推測",
    snippet: "10考試方向（推測） 注意 以下是依講義強調的內容推測的出題方向，不是考古題，考試範圍以老師上課為準。本科唯一的考古資料（學長姐考前整理）沒有列到這一講的內容。 可能考法答題重點 獸醫復健包含哪些項目？運動醫學；復健與物理治療（骨科、神經科"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 1, weekTitle: "概論與課程說明",
    url: "大四上/伴侶動物復健及物理治療學/week01_概論與課程說明.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 不屬於 答案：(C) 手技復健 答案：(D) 錯誤 Kinesio-taping CVTP 不包括 答案：(B) 運動醫學 老年 答案：錯 2020 年 骨科",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 骨、骨骼肌、肌腱、韌帶、關節軟骨、神經 癒合時間軸 對復健的意涵 深層痛覺是預後關鍵 初級 vs 次級骨癒合 向心 vs 離心收縮 廢用性 vs 神經性萎縮 部分厚度 vs 全厚度軟骨缺損",
    snippet: "復健的「時間表」從哪裡來：每一種組織（骨、骨骼肌、肌腱、韌帶、關節軟骨、神經）都有自己的構造與癒合速度。講義先複習方位、骨骼、肌肉與關節活動度，再講傷口癒合三期、結締組織的膠原與彈性纖維，然後逐一講各組織的癒合時間軸與對復健的意涵（固定多久、何時開始被動／主動運動、何時恢復多少強度）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "anatomy", sectionName: "方位、骨骼與肌肉",
    keywords: "方位、骨骼、肌肉與關節活動度 Basic Anatomy 方位與切面 跨多關節的肌肉 關節伸屈方向與正常活動範圍 前肢 後肢 膕繩肌（Hamstring） 50°–160° 45°–160° 30°–160° 35°–155° 35°–200° 腕關節可以伸到 200°",
    snippet: "復健描述動作與位置的共同語言，以及前後肢「跨幾個關節」的肌肉——跨越的關節越多，伸展與受傷的考量越多。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "wound", sectionName: "傷口癒合三期",
    keywords: "傷口癒合 Wound Healing 再生與修補 三期與復健原則 原本的 骨癒合 疤痕組織 軟骨、肌肉、韌帶、肌腱 發炎期 day 0–5 僅能使用 避免主動運動 修補期 day 5–21 物理性壓力 重建期 day 21～1 年 更多應力",
    snippet: "所有組織都走「發炎 → 修補 → 重建」三期；每一期能做的復健不同，這是後面所有時間表的骨架。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "connective", sectionName: "結締組織",
    keywords: "結締組織 Connective Tissue 功能、類型與組成 膠原纖維三型 彈性纖維與基質 結締組織的營養 纖維組織 脂肪組織 骨架組織 Type I 伸展力 Type II 壓縮力 Type III 傷口癒合 只能延長約 5% 快速、突然的力量容易造成損傷 增加應力 固定不動 彈性纖維 70%，最高 220% 先由彈性纖維承受，再慢慢轉給膠原纖維 膠原纖維 基質 吸收外力保護組織 微血管血液 組織液 無血流灌流的靠滲透及擴散 組織負重與不負重 壓電效應 完全不動對它們是有害的",
    snippet: "肌腱、韌帶、骨、軟骨都是結締組織；它們的強度與彈性取決於膠原纖維、彈性纖維與基質的比例。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "bone", sectionName: "骨與骨癒合",
    keywords: "骨與骨癒合 Bone & Bone Healing 骨的構造與組成 初級與次級骨癒合 Wolff's law 與壓電效應 影響骨癒合的因素 骨的癒合時間軸與復健 水 5–10%、有機物 20% 礦物質 70% 不斷重塑 < 1 mm < 2% > 1 mm > 2% 骨痂 10–12 天 30 天 早期穩定度較差 較久 沃爾夫定律（Wolff's law） 約 3 個月 壓電效應（piezoelectric effect） 解除固定後第一個月 牽繩慢走或輕度跑步機 72 小時 3 天～4–6 週 循環負荷 90 天",
    snippet: "骨是唯一能「再生」回原樣的組織；但初級或次級癒合、早期穩定度與骨折間隙，決定了復健可以多早給負荷。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "muscle", sectionName: "肌肉構造與能量",
    keywords: "肌肉構造、纖維類型與能量系統 Muscle Structure 肌肉單位與肌小節 肌纖維類型 能量系統 不變 有氧 無氧 長 抗疲勞 短 容易疲勞 股四頭肌 腓腸肌 犬有 5 類肌纖維 會隨功能需求改變 即時能量系統 糖解系統 氧化系統 需要 ⚠ 待確認",
    snippet: "肌小節怎麼縮短、慢肌與快肌的差別、三種供能系統——解釋為什麼耐力訓練和爆發訓練要分開設計。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "musclerehab", sectionName: "肌肉癒合、萎縮與收縮",
    keywords: "肌肉損傷的種類與嚴重度 肌肉癒合時間軸必考 學長姐整理 肌肉復健時程必考 學長姐整理 三種肌肉萎縮 三種收縮型態必考 學長姐整理 72 小時 3 天 第 III 型膠原 > 6 週 取決於受傷處間隙的大小 最少 4–6 週 完全撕裂 50% 張力、80% 收縮縮短 部分撕裂 60% 張力 0–5 天 4 週 之後 輕微拉傷 3–5 天 肌肉撕裂 2–3 週 完全斷裂 4–8 週 8–12 週 受傷程度 纖維組織長入的程度 慢 快，約 1 週內 可逆但不完全 伸肌比屈肌易受影響 第一型纖維 脂肪與纖維組織 增加蛋白質 向心收縮運動 肌肉重新活動要點 等長收縮 不變 向心收縮 縮短 離心收縮 拉長 下坡",
    snippet: "肌肉受傷後「先短暫固定、再保護性活動、最後加強」；固定太久會萎縮，而萎縮的種類決定恢復速度。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "tendon", sectionName: "肌腱與韌帶",
    keywords: "肌腱與韌帶 Tendon & Ligament 構造比較 肌腱癒合時間軸 肌腱復健時程必考 學長姐整理 韌帶（扭傷）癒合與復健必考 學長姐整理 肌肉 → 骨 骨 → 骨 > 98% type I 90% type I／10% type III 腱旁組織包覆（有血管） 滑膜鞘包覆（無血管） Golgi 感受器 腳趾區 彈性區 屈服點 塑性區 斷裂 72 小時 第 5 天 5–12 天 第 60 天 28 天 112 天 6 週約 56% 1 年以上約 79% 滑膜鞘（無血管）肌腱比有血管的癒合更久 術後 3–6 週 6 週後 ≥ 12 週 1 年 最多 6 週 長期固定有害 21 天 21 天內 術後第 5 天 6 週 25–30% 12 週 80% 79% 2–3 天至 6 週 1 年時 50–70% 不確定時比照肌腱的參數 每次 30 分鐘、每週 6 天 扭傷－撕裂骨折（sprain-a",
    snippet: "肌腱與韌帶幾乎全是 I 型膠原、血流少，所以修得慢：固定 3–6 週、6 週後才輕度負重、1 年後強度仍不到原本的八成。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "joint", sectionName: "關節囊與軟骨",
    keywords: "關節囊與關節軟骨 Joint Capsule & Cartilage 關節囊 關節與軟骨的類型 軟骨損傷與癒合 固定與重新活動對軟骨的影響必考 學長姐整理 產生關節液 本體感覺感受器 外層 內層 A 型滑膜細胞 B 型 玻尿酸 Ruffini 末梢 位置 動作 Pacini 小體 動態感受器 英文原文 ⚠ 建議向老師確認 滑膜關節 纖維關節 軟骨關節 透明軟骨 水 65–80% 無血液、無神經、無淋巴 完全靠關節液交換 沒有發炎反應 骨髓 1 週後 1 年也無法填滿缺損 纖維性 1 年時只有 20% 為第二型膠原 透明軟骨極少完全復原 骨關節炎（OA） 關節固定時間長短 年輕犬固定 3–4 個月後，需近 1 年才完全再生 持續被動關節活動（continuous PROM） 60% 44% ≤ 10% 6 週 3 週 超過 15 週 50 週 解除固定後劇烈運動對軟骨有害 早動（被動）、慢慢",
    snippet: "軟骨沒有血管、神經、淋巴，營養全靠關節液交換；所以它最怕「不動」，也最難修好。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "clinical", sectionName: "相關肌肉骨骼疾病",
    keywords: "相關肌肉、肌腱、韌帶與關節疾病 Clinical Correlates 髂腰肌拉傷（Iliopsoas strain） 纖維化肌病（Fibrotic myopathy） 肩部肌腱病變與肩內側不穩定 跟腱斷裂與趾屈肌拉傷必考 學長姐整理 韌帶與關節疾病 L2–L3 橫突 L4–L7 椎體腹側 小轉子 髖屈肌 Grade I < 5% Grade II > 5% Grade III 棘下肌攣縮 棘下窩 大結節 股薄肌攣縮 骨盆聯合 總跟腱 髖內收肌 棘上肌腱病變 棘上窩 伸展 二頭肌腱病變 盂上結節 結節間溝 肩伸展、肘屈曲 肩內側不穩定 內側盂肱韌帶（MGL） 肩胛下肌腱（SST） 外展試驗（abduction test） 45° 跟腱（阿基里斯腱）斷裂 跗關節下垂（dropped hock） 淺趾屈肌（SDF） 腓腸肌 聯合腱 Type I 完全斷裂 蹠行 Type II 只有腓腸肌腱 蟹",
    snippet: "講義用一串常見病把上面的組織學接到臨床：每個病要知道是哪條肌肉／肌腱／韌帶、起止點與功能、怎麼分級。各病的復健方案見第 4 週骨科。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "nerve", sectionName: "神經",
    keywords: "神經系統的損傷與恢復 Nerve 中樞神經的可塑性 中樞神經損傷與預後必考 學長姐整理 脊髓創傷的病理 周邊神經損傷 講義舉的神經疾病 無法恢復 可塑性改變 突觸可塑性（synaptic plasticity） 產生新突觸 新突觸的生成可被復健正向影響 突觸形成（synaptogenesis） 側枝發芽（collateral sprouting） 學習新的移動方式 脊髓步行（spinal walking） 沒有脊髓以上或皮質的控制 深層痛覺（deep pain sensation）是預後的關鍵 繼發性損傷 嗜中性球 巨噬細胞 1 週 繼發性細胞事件比最初的機械性挫傷更重要 數週 寡突膠質細胞 星形膠質細胞 疤痕 阻礙軸突再生長 神經失用 軸索斷裂 神經截斷 神經外膜 神經束膜 神經內膜 退化性脊髓病 8–14 歲 臂神經叢撕脫",
    snippet: "中樞神經細胞死了不會再生，但迴路可以重新連結；周邊神經依損傷層級決定能不能自己長回來。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "timeline", sectionName: "組織癒合時間總表",
    keywords: "組織癒合時間總表 Tissue Healing Timeline 各組織比較（講義數字）必考 學長姐整理 Shaw 2020 癒合速度表 一般傷口 骨 骨骼肌 0–5 天固定 → 4 週保護性活動 → 之後強化 肌腱 術後固定 3–6 週 6 週輕度負重 1 年約 80% 韌帶 比照肌腱 1 年 50–70% 軟骨（部分厚度） 固定 3–4 個月 → 年輕犬近 1 年才完全再生 軟骨（全厚度） 中樞神經 深層痛覺是預後關鍵 關節內韌帶 > 1 年，幾乎無法癒合",
    snippet: "把本講義所有數字放在同一張表：考前最該看的一節。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測）與學長姐整理 學長姐整理對照本講義 其他可能考法（推測） 學長姐考前整理 推測 ⚠ 本講義沒有",
    snippet: "13考試方向（推測）與學長姐整理 注意 本科沒有考卷，只有一份學長姐考前整理（標題「老師上課說會考的地方」，屬學長姐轉述，非官方、可能過時）。下表左半是學長姐整理列出、且在本講義找得到的內容；右半是依講義強調處推測的方向。考試範圍以老師上課"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 2, weekTitle: "復健相關解剖學及生理學",
    url: "大四上/伴侶動物復健及物理治療學/week02_復健相關解剖學及生理學.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 答案：(B) 修補期 伸展力 答案：(C) 廢用性萎縮 肌少症 答案：(A) 全厚度 答案：錯 可能無法 等長 向心 離心 髂腰肌 Grade I 3–5 天 4–6 週 蹠行 Type I 術後第 5 天 6 週 80%",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 一套通用的復健邏輯，套用在一長串常見神經科疾病上 病灶定位 四階段復健框架 退化性脊髓病（DM） 病灶定位靠「前肢＋後肢步態組合」反推： 前庭疾病常被飼主誤認為「中風」： 針灸處方遵循「由簡入繁」的四級治療選項邏輯： 退化性脊髓病是本章實證等級最高的案例：",
    snippet: "1重點摘要 這份講義在講什麼？ 這份講義的主線是「一套通用的復健邏輯，套用在一長串常見神經科疾病上」。先建立兩個基礎工具：①病灶定位——用四肢步態表現反推病灶在哪一段脊髓／腦；②四階段復健框架（急性期→增生期→鞏固期→組織期）——幾乎每一種"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "anatomy", sectionName: "解剖學與病灶定位",
    keywords: "解剖學與病灶定位 Anatomy & Lesion Localization 本體感覺與步態相關傳導路徑 病灶定位表（依步態表現分段）必考 學長姐整理 依脊髓分段的詳細神經學徵象 步態產生（Gait generation）相關脊髓神經束： 顱內 Intracranial C1–C5 C6–T2 雙引擎 T3–L3 L4–S1 S1–S3 有考這個，挖掉問你是啥 LMN",
    snippet: "神經科復健的第一步永遠是定位病灶——因為復健方案、預後判斷都建立在「病灶在哪一段」之上。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "rehabphases", sectionName: "復健四階段框架",
    keywords: "四階段時間與目標 四階段時間軸與目標 急性期 Acute 增生期 Proliferative 鞏固期 Consolidation 組織期 Organization 禁止玩耍、禁止爬樓梯 名稱、天數與目標 各期的項目每種疾病都不同",
    snippet: "講義每一種疾病的復健方案都用同一套四階段時間軸與目標；各期放什麼項目則依疾病不同（見下一節總表）。下表的處置欄以講義第一個疾病 A/A 不穩定為例（p.12）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "diseases", sectionName: "常見神經科疾病復健方案",
    keywords: "總覽比較表 各疾病四階段方案總表（講義原文） 各疾病重點 手術病例 非手術 3–6 週可自發痊癒 A/A 不穩定（p.12） 禁止玩耍、禁止爬樓梯 CCSM（p.13） 頸部慢速零食伸展（slow cookie stretch on neck） IVDD type I（p.14） 刺激足部反射、重心偏移、站立 UWTM（有自主運動才加） 繞樁（weave poles） IVDD type II（p.15） 避免特定動作 終身治療（life-long therapy） FCE（p.16） 退化性脊髓病 DM（p.19） 臂神經叢撕裂（p.20） 前方懸掛零食誘導撥爪（pawing at a treat dangling） 馬尾症候群（p.21） 變形性脊椎病（p.22） 不同地面行走 浣熊犬麻痺症（p.23） NMES 坐骨神經損傷（p.24） 前庭疾病（p.26） 休息、避免興奮 不穩定動",
    snippet: "講義 p.12–26 依序介紹 12 種常見神經疾病，每種都是「病因／好發 → 診斷 → 治療選項 → 四階段復健方案」。先看總覽，再看四階段總表，最後看各病重點。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "paralysis", sectionName: "癱瘓總論：分級與診斷流程",
    keywords: "什麼是癱瘓（Paralysis）？必考 學長姐整理 癱瘓診斷流程 癱瘓復健治療與照顧總覽 輕癱（paresis）、截癱（plegia）、癱瘓（paralysis） 四肢同時發生（tetra-）、單側偏癱（hemi-）、後半身癱瘓（para-） 無深層痛覺（deep pain）表示預後不佳 CNS PNS NMJ 肌肉 Muscle",
    snippet: "在進入個別疾病細節之前，先建立「癱瘓」這個臨床名詞本身的分級與診斷邏輯。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "modalities", sectionName: "輔助治療模式",
    keywords: "輔助治療模式：針灸、雷射、tPEMF、HBOT 針灸治療 Acupuncture 雷射治療 Laser t-PEMF 標地式脈衝式電磁場治療 高壓氧治療（Hyperbaric Oxygen Therapy, HBOT） 選項 1： 選項 2： 選項 3： 每週兩次 選項 4： 4 級雷射 4 J/cm² 每日一次，連續 14 天 術區傷口癒合明顯較快，且止痛藥使用量減少 1.4 ATA 2.0 ATA",
    snippet: "四種常用於神經科復健的輔助治療工具，各有明確的處方細節或實證研究支持。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "exercise", sectionName: "肢體復健運動與輔具",
    keywords: "肌肉、關節與本體感覺基礎項目 神經抑制（放鬆）術 Neuro-inhibitory Techniques 運動復健 Therapeutic Exercise 輔具使用 Assistive Devices 居家環境調整 Home Environment Modification 術後第 7 天 2–3 分鐘／天，採低速高水位 促進 降低 一對相反工具 居家運動復健：",
    snippet: "從基本的關節活動與感覺刺激，到功能性運動訓練與居家輔具，是四階段框架中實際執行的動作內容庫。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "dm", sectionName: "退化性脊髓病深入",
    keywords: "退化性脊髓病深入 Degenerative Myelopathy (DM) 什麼是退化性脊髓病（漸凍症）？ 好發品種 診斷 臨床分級必考 學長姐整理 退化性脊髓病治療與照顧 復健強度與存活期的實證關聯 詳細物理治療處方表 游泳與水中跑步機（UWTM）的差異 其他照護重點 發病年齡與預後 雷射治療劑量與 退化性脊髓病（DM） 存活期的實證研究 運動神經元疾病 不痛 不可逆 SOD1（superoxide dismutase）基因突變 髓鞘脫失（demyelination） 軸突退化（axonal degeneration） 基因突變檢測 MRI 與 CT 通常沒有明顯異常 確定診斷需靠組織病理學（histopathology） 完全沒做復健： 中度復健 存活期 130 天 積極復健 存活期 255 天 復健強度與存活期呈現明確的量效關係 腳背反摺翻正 保護及止滑 輔具協助 5 歲以上 9 歲",
    snippet: "講義以退化性脊髓病作為壓軸案例深入介紹，串連基因致病機轉、分期系統，與復健強度影響存活期的實證研究——是全份講義實證等級最高、也最完整的疾病案例。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點整理 病灶定位表務必背熟： 四階段復健框架 深層痛覺消失 >48 小時＝預後不良 浣熊犬麻痺症（Coonhound paralysis）3–6 週可自發痊癒 坐骨神經損傷 脛神經單獨受損預後優於坐骨或腓神經受累 前庭疾病常被誤認中風 針灸處方遵循「由簡入繁」四級疊加邏輯 雷射／tPEMF 皆有具體實證支持 不作為正式臨床診斷或用藥依據",
    snippet: "考試／臨床實務角度整理，複習前先快速掃過本節。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 3, weekTitle: "常見神經科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week03_神經科疾病復健.html",
    section: "quiz", sectionName: "quiz",
    keywords: "練習題 Practice Quiz 答案：(C) LMN 答案：(B) 答案：(D) 股神經 腹側 不是 答案：錯 常同時診斷出椎間盤突出等其他疾病 Stage 1",
    snippet: "先自己作答再展開；解析附講義頁碼。第 1–2 題對應學長姐整理「有考這個，挖掉問你是啥」的定位表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 共同的框架抽出來獨立整理 四階段復健框架是這份講義（也是整個復健科）的核心邏輯： 骨折病患復健的「三不一要」最容易被忽略： 跛足評估量表（0-5級）與疼痛評估量表是骨科復健的共同語言： 前十字韌帶斷裂（CCL rupture）是小動物骨科最常見的疾病之一， 髖關節發育不良的復健方案依手術方式（FHNO vs. THR）明顯不同： 不作為正式臨床診斷或治療依據",
    snippet: "1重點摘要 這堂課在讀什麼？ 這份講義的架構跟上一份神經科疾病復健講義完全平行——一樣分「總論 General」與「各論 Individual」，一樣套用同一套急性期（1-5天）→增生期（5-21天）→鞏固期（21-60天）→組織期（61天"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "painmodalities", sectionName: "疼痛評估與物理治療模式",
    keywords: "VAS（visual analogue scale，疼痛視覺模擬量表） Colorado Canine Acute Pain Scale 0 1 2 3 步距變短 4 腳趾點地 5 無法負重 NSAIDs Gabapentin 冰敷 Cryotherapy 創傷後立即使用最有效 24–72 小時 1–4 公分 熱敷 Thermal Therapy 創傷後 72 小時 15–30 分鐘 1–5 公分 2–4°C 45°C 針灸 Acupuncture 雷射 Laser TENS 經皮神經電刺激 治療超音波 Therapeutic Ultrasound NMES 神經肌肉電刺激 避免使用 TENS 不作為正式臨床診斷或治療依據",
    snippet: "骨科復健的第一步永遠是評估——先量化疼痛與跛足程度，才能判斷治療是否有效；接著才是講義列出的七種物理治療工具，各有各的原理與適應時機。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "generalrehab", sectionName: "關節、肌肉、本體感覺與核心復健",
    keywords: "PROM（passive range of motion，被動式關節活動） AROM（active range of motion，主動式關節活動） 運動復健（therapeutic exercises） UWTM（underwater treadmill，水中跑步機） Ruffini Endings Pacinian Corpuscles Free Nerve Endings Golgi Tendon Organs Effleurage Petrissage Tapotement Cross-friction 運動治療 Therapeutic Exercises 等長收縮（isometric contracture） 等張收縮（isotonic contracture） 耐力訓練（endurance）須持續超過 15 分鐘才算 UWTM水療 離心收縮 下坡 向心 離心 91% BW 85",
    snippet: "這節是骨科復健的四大共同目標，之後每個疾病的復健方案，本質上都是從這四塊裡挑選合適的項目組合而成。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "fracture", sectionName: "骨折修復復健",
    keywords: "骨折修復復健 Fracture Repair Rehabilitation重要 骨折部位 骨折型態 復位方式 膝關節專屬 按摩 由腳趾向心臟 股四頭肌 PROM 掐腳趾回縮反射，膝關節屈曲很重要 行走 第 5 天 UWTM 階梯 6 週 不作為正式臨床診斷或治療依據",
    snippet: "講義從這節開始進入「各論」。骨折修復的復健方案是整份講義中示範最完整的一套四階段時間表，之後每個疾病的表格基本上都是同一個模板的變化版，所以這節值得花時間扎實理解。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "fronts", sectionName: "前肢關節與肌腱疾病",
    keywords: "前肢關節、肌肉與肌腱疾病 Forelimb Conditions重要 肩胛骨脫臼 內側肩關節不穩定 棘上肌肌腱病 棘下肌攣縮 二頭肌肌腱病 避免伸展動作（avoid stretching） 肘關節發育不良 肱骨髁骨化不全／肱骨內髁間裂 腕關節過度伸展 33° 45° 肩胛骨脫臼（p.43） Velpeau sling 移除吊帶 避免外展內收 MSI（p.44） hobble vest 棘上肌腱病（p.46） 雷射及／或脈衝超音波 ESWT 處理鈣化性肌腱病 棘下肌攣縮（p.47） 二頭肌腱病（p.48） 避免伸展 避免劇烈伸展或屈曲 溫和伸展 肘關節發育不良（p.50） 避免主動運動 劇烈伸屈如下階梯 IOHC／HIF（p.54） 腕關節過度伸展（p.56） 趾頭 PROM UWTM 水位到肩 超音波：急性期用間斷波（脈衝），慢性期用連續波 ESWT 急性發炎期勿用，每 2 週 1 次 胸",
    snippet: "講義列出 7 種前肢疾病（p.42）並另附肱骨髁骨化不全（p.54），每個都寫「病因／機轉 → 診斷 → 治療選項 → 四階段復健計畫」。先看總覽表，再看四階段方案總表與術後時間表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "hinds", sectionName: "後肢關節與韌帶疾病",
    keywords: "後肢關節、肌肉與韌帶疾病 Hindlimb Conditions重要 髂腰肌扭傷 髖關節發育不良 FHNO術後可積極做髖關節伸展運動 THR術後則需嚴格控制走動姿勢、避免內收外展、防止跌倒 股薄肌／半腱肌半膜肌纖維化肌病 肌肉纖維化後通常不痛 前十字韌帶斷裂 抽屜試驗（drawer test）陽性 避免膝關節過度伸展與旋轉 膝蓋骨異位 總跟腱（阿基里斯腱）斷裂 髂腰肌扭傷（p.59） PW 超音波 跳舞（dancing） 髖關節發育不良：FHNO 術後（p.61） 髖伸展 髖關節發育不良：THR 術後（p.61） 避免外展內收、防跌倒 控制下 前十字韌帶斷裂：術後（p.68） PROM 避免伸展 避免劇烈屈曲 前十字韌帶斷裂：保守（p.68） 避免劇烈伸展 避免跳躍與激烈玩耍 膝蓋骨異位（p.73） 彈跳（bouncing） 總跟腱斷裂（p.76） 鉸鏈式護具每 3 週增加 5° 屈曲 至",
    snippet: "講義列出 6 種後肢疾病（p.42），前十字韌帶斷裂與髖關節發育不良著墨最多，各附 2–4 張逐週術後表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "amputation", sectionName: "截肢術後復健與義肢輔具",
    keywords: "截肢術後復健與義肢輔具 Amputation & Prosthetics 不作為正式臨床診斷或治療依據",
    snippet: "講義最後以截肢與輔具作結，這也是骨科復健中少數不追求「恢復原本肢體功能」、而是聚焦在「協助動物用剩餘肢體代償」的類別。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點整理 四階段框架貫穿全頁： 骨折病患復健三不一要： 前肢兩個動作禁忌： CCL斷裂： 髖關節發育不良的復健依術式而異： 不作為正式診斷依據",
    snippet: "考前快速掃過，標重要的三節是我認為這頁份量最重的地方。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 4, weekTitle: "常見骨科疾病復健",
    url: "大四上/伴侶動物復健及物理治療學/week04_骨科疾病復健.html",
    section: "quiz", sectionName: "quiz",
    keywords: "練習題 Practice Quiz 答案：(C) 步距正常 答案：(B) 治療超音波 答案：(D) 浮力 肌肉量 15 分鐘 錯誤 勿過度關籠休養 答案：(A) 腕關節過度伸展 髖伸展 答案：錯 2.5 個月後常復發 急性期用間斷波 慢性期用連續波 拆線後 hobble vest 避免外展與內收",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 現在是組織癒合的哪個階段？ 要處理的組織有多深？ 冷熱分界是時間： 局部冰敷和全身冷浸的效果相反： 超音波有兩種效應，用模式切換： 超音波頻率依深度選： 電刺激分兩種目的： 幾個儀器共通的禁忌： 這份 PDF 實際只講到前四項 不作為正式臨床診斷或治療依據",
    snippet: "1重點摘要 這堂課在讀什麼？ 骨科疾病復健那份講義用一張表帶過七種物理治療模式，這份講義則把其中四種儀器拆開來細講。每一種儀器都照同一個順序講：治療簡介 → 儀器原理 → 生物效應 → 適應症 → 禁忌症 → 注意事項 → 治療內容（參數、"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "overview", sectionName: "四種儀器怎麼選",
    keywords: "四種儀器怎麼選：時機與深度重要 時機：組織癒合階段 深度：每種儀器能作用到多深 四種儀器一表比較 超音波與急性發炎： 還在出血 TENS 與急性發炎： 冰敷 熱敷 治療用超音波 電刺激 48 小時內 72 小時",
    snippet: "先畫兩張圖：一張是「組織癒合的哪個階段用什麼」，一張是「每種儀器能作用到多深」。這兩張圖記住，後面每一節的適應症和參數設定大多能推出來。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "cryo", sectionName: "冷凍療法（冰敷）",
    keywords: "冷凍療法（冰敷） Cryotherapy 生物效應 適應症必考 學長姐整理 注意事項：局部與全身的效果不同 禁忌症必考 學長姐整理 操作安全 裝置 治療時間與頻率必考 學長姐整理 脊髓門控理論 急性發炎期 72 小時內 急性關節炎發作 預防運動後發炎反應 做法 對肌肉 快速動作能力下降 痙攣增加 對結締組織 全身反應 血壓上升 臨床意義 不要把冰塊直接放在皮膚上 皮膚變紅是正常反應 變蒼白代表發生損傷 IBAN 冰按摩 小而不規則 冷壓縮裝置 膝關節術後 越早越好 10–20 分鐘",
    snippet: "最古老的物理治療方法。用在組織受傷與癒合的急性期，減輕損傷和後遺症；也用在復健運動之後，減少繼發性發炎反應。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "thermo", sectionName: "溫熱療法（熱敷）",
    keywords: "溫熱療法（熱敷） Thermotherapy 淺層與深層熱療 生物效應：局部淺層熱療的生理反應鏈 適應症必考 學長姐整理 禁忌症與注意事項必考 學長姐整理 方法 治療時間與頻率必考 學長姐整理 講師的臨床經驗：居家熱敷 溫度／深度 升溫分布 用途 改善關節活動範圍（Range of Motion, ROM） 延展性提高 慢性退化性疾病 急性發作期不用 運動前預熱 亞急性和慢性發炎或創傷 急性發炎（受傷後 48 小時內） 老年動物 熱敷包 測溫： 紅外線燈 無法行走、無法自己躲開熱源的動物要小心 溫水浴、漩渦浴 微波深層熱療 禁用於體內有金屬植入物的區域 15 分鐘到最多 30 分鐘 2–4°C 超過 45°C 會造成蛋白質變性 白色區域 鮮紅斑點 電熱毯： 暖暖包： 低溫燙傷 吹風機： 比乾熱深 濕熱毛巾（50–70°C）： 濕熱電毯： 溫水浴：",
    snippet: "三個目標：緩解疼痛、改變組織癒合的生理過程、增加結締組織（肌肉、肌腱、韌帶、關節囊）的彈性。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "ultrasound", sectionName: "治療用超音波",
    keywords: "治療用超音波 Therapeutic Ultrasound重要 兩種效應 熱效應分級（講義表 6.2） 參數 超音波參數試算 操作技巧 禁忌症必考 學長姐整理 治療頻率與療程必考 學長姐整理 作用 加速 第三型轉為第一型 適應症 不容易升溫 富含膠原蛋白 發炎期 不是擴大發炎，而是加速發炎走完 增生期 重塑期 模式 總效率週期 頻率 1 MHz 3.3 MHz 強度 0.5 W/cm² 1–2 W/cm² 治療面積 治療時間 4 分鐘 8 分鐘 一直發射 發射一下、停一下 熱效應 機械效應 連續＝加熱，脈衝＝按摩細胞。 20% 一個脈衝週期 100% 熱，20% 不熱。 1 MHz 打得深、3.3 MHz 打得淺 能量被吸收的範圍 選頻率的規則 數字越大，打得越淺。 火力大小 急性小火，慢性大火；動物喊痛就降火。 2–4 倍 治療區最多四個探頭大。 一個探頭面積四分鐘。 盡量垂直皮膚 4 ",
    snippet: "電流通過晶體產生高頻聲波（高速振動），遇到纖維組織時引起振動而產熱，屬於深層加熱方式。用於肌肉骨骼疾病復健：關節攣縮造成的活動範圍受限、疼痛與肌肉痙攣、傷口癒合。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "estim", sectionName: "電刺激（NMES／TENS）",
    keywords: "電刺激 Electrical Stimulation：NMES 與 TENS重要 NMES 與 TENS 比較 脈衝參數 電極 禁忌症必考 學長姐整理 治療時間與頻率必考 學長姐整理 作用方式 完整的神經 去神經支配 治療目的 生物效應 但關掉後效果不持續 門控理論 腦內啡 開關時間比 1:1 1:4 適應症 支持神經再生 電極位置 運動點 3 週內後肢肌肉量會流失 50% 頻率 波形 幅度 脈衝時間 微秒（μs） 開關時間 坡度 高頻 低頻 TENS：急性高頻、慢性低頻；要打深用中頻。 波形決定「電長什麼樣子」。 從零慢慢往上調，看動物反應。 幅度是「多大」，脈衝時間是「多久」，兩者一起決定刺激強弱。 NMES 1:1 TENS 1:4 練肌力 1:1，止痛 1:4。 慢慢加、慢慢退，動物才不會嚇到。 電極剛好蓋住目標肌肉。 深層 電流頻率 使用時間 適用範圍 禁忌部位 剃毛 酒精清潔 ",
    snippet: "同一類機器，兩種目的：NMES 讓肌肉收縮，TENS 止痛。差別主要在參數（頻率、開關時間比）和電極貼的位置。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "contra", sectionName: "禁忌症總表與篩選",
    keywords: "禁忌症總表與篩選 「—」代表講義沒有提到，不代表一定安全",
    snippet: "勾選病患有的狀況，表格會標出哪些儀器在講義中列為禁忌或需要注意。「—」代表講義沒有提到，不代表一定安全，要另外判斷。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點整理 冷熱的時間分界： 皮膚顏色判讀： 局部冰敷 vs. 全身冷浸： 超音波參數四步驟： 超音波機械效應： NMES vs. TENS： 特殊禁忌：",
    snippet: "考前快速掃過。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 5, weekTitle: "儀器物理治療（一）：冷熱敷、超音波、電療",
    url: "大四上/伴侶動物復健及物理治療學/week05_冷熱敷超音波與電療.html",
    section: "quiz", sectionName: "quiz",
    keywords: "練習題 Practice Quiz 正常反應 反而增加痙攣 12 分鐘 分成兩個以上的區域 錯誤 刺激關閉後效果不會持續 加速 出血期 (1) (2) 超音波 電刺激 癲癇為禁忌 熱敷 (3) 在伸展或運動前熱敷 不包括 適應症 不是 10 分鐘 3.3 分鐘",
    snippet: "先自己作答再點開答案。Q7–Q8 是臨床情境題，Q9–Q14 為 2026-11-09 新增（含一題計算）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 體外震波（ESWT） 雷射（Laser） 水療（Aquatic therapy，含水中跑步機 UWTM） 脈衝電磁場（PEMF） 適應症、禁忌症、使用時機 聚焦型 放射型 禁忌 7–14 天 2–3 次 深色皮膚劑量 +25% 聚焦 vs 放射震波 雷射 Class 3B vs 4 UWTM 的 9／15／62% 是浮力 ESWT 與 NSAID ESWT 雷射 UWTM PEMF",
    snippet: "接續第 5 週的冷熱敷、超音波、電刺激，講義後半的四種儀器：體外震波（ESWT）、雷射（Laser）、水療（Aquatic therapy，含水中跑步機 UWTM）、脈衝電磁場（PEMF）。每種都照同一個順序：治療簡介 → 儀器原理 → 生物效應 → 適應症 → 禁忌症 → 注意事項 → 治療內容（p.2）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "eswt", sectionName: "震波原理與產生方式",
    keywords: "體外震波原理與產生方式 ESWT Basics 什麼是 ESWT 聚焦型 vs 放射型 不是第一線 較深層的組織受損或頑固的肌肉與肌腱疼痛 再破壞、重建設 立即性止痛 症狀改善約在 2 週後 較高壓力（2–3 mJ/mm²） 低能量（< 0.5 mJ/mm²） 肌腱疾病 骨關節炎 電液法 壓電法 電磁法 彈道原理 固定距離 矽膠墊片 探頭與皮膚交界處最大 距離平方 淺層肌群",
    snippet: "震波是陡峭上升、再進入負壓期的高能量機械聲波；依產生方式分聚焦型與放射型，決定能量落在多深。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "eswtbio", sectionName: "震波生物效應",
    keywords: "體外震波的生物效應 Biologic Effects 兩種模型 細胞與生長因子 四種效果 直接震波效應 骨癒合 間接空化氣泡效應 慣性空化 促進正常組織增殖 1 週開始上升，8 週仍在高峰，約 12 週回到初始",
    snippet: "正壓波直接撞擊（機械效應）＋負壓造成空化氣泡破裂（間接效應），兩者都導向「可控的微小傷害 → 修復」。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "eswtclin", sectionName: "震波臨床使用",
    keywords: "適應症必考 學長姐整理 禁忌症必考 學長姐整理 治療程序與參數 副作用與頻率 研究證據 髂腰肌拉傷 手術植入物 急性發炎期 感染 不穩定骨折 免疫媒介性關節疾病 腫瘤 凝血障礙 骨骼未成熟 生長板仍存在 懷孕子宮 須有明確診斷 需要幾週 NSAID 0.01–0.15 mJ/mm² 1–8 Hz 輕度鎮靜（軟組織） 全身麻醉（骨頭） 24–48 小時內消退 每 7–14 天重複一次，總共 2–3 次",
    snippet: "先確診、排除禁忌，告訴飼主要等幾週；每 7–14 天一次、共 2–3 次，並搭配其他物理治療。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "laser", sectionName: "雷射原理與參數",
    keywords: "雷射原理：波長、發射方式、頻率、功率 Laser Basics 基本概念 波長 發射方式與脈衝頻率 功率、能量與雷射分級 620 nm（紅光）至 1200 nm（近紅外光） 波長是決定組織穿透深度的主要因素 600–810 nm 淺表 750–1500 nm 970–980 nm 915 nm 800 nm 660 nm 連續波（CW） 脈衝波 擔心加熱組織時可選脈衝 < 500 Hz 500–2000 Hz 2000–10,000 Hz > 10,000 Hz 越硬越低頻、越軟越高頻 功率（W）＝能量（J）／時間（秒） J＝W × 秒 縮短治療時間 表皮燙傷風險增加 能量密度（J/cm²） Class 3B 5–500 mW（0.5 W） 治療 Class 4 > 500 mW 反射光",
    snippet: "雷射治療的四個旋鈕：波長（多深、被誰吸收）、連續或脈衝、脈衝頻率（給哪種組織）、功率與能量（多快、多少）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "laserbio", sectionName: "雷射效應、適應症、禁忌",
    keywords: "生物效應 治療效果 禁忌症必考 學長姐整理 適應症必考 學長姐整理 細胞色素 C 氧化酶 增加 ATP 與 cAMP 囟門與生長板 甲狀腺 生殖腺 腫瘤 起搏器 光敏藥物 紋身 血糖測試貼片 一週內注射過 NSAIDs／類固醇的部位 操作時所有人與動物都要戴護目鏡 貓口炎",
    snippet: "光被粒線體吸收 → ATP 增加 → 抗發炎、抗水腫、止痛、加速癒合；禁忌集中在「生長中、會增生、會被光影響」的東西。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "lasercases", sectionName: "雷射臨床應用照片",
    keywords: "雷射的臨床應用 Clinical Applications 應用範圍",
    snippet: "講義用一系列照片示範雷射能用的範圍：從術中、術後傷口，到口腔、內臟、神經、行為與特寵。講義這段以照片為主，說明文字很少。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "lasertx", sectionName: "雷射治療與劑量計算",
    keywords: "雷射治療步驟與劑量計算 Laser Treatment 劑量建議 計算步驟 操作要點 治療頻率必考 學長姐整理 1–4 J/cm² 4–30 J/cm² 2–4 J/cm² 4–8 J/cm² 6–20 J/cm² 急性 < 慢性、淺層 < 深層 10 J/cm² × 60 cm² = 600 J 10 W 60 秒 所有人與動物都要戴安全護目鏡 探頭與皮膚垂直（90°） 傷口、針灸 → 非接觸 體腔內發炎 → 接觸 肌肉發炎、關節炎、關節伸展 → 接觸並深壓 3–5 cm/s 圍繞關節內外側 術後與急性傷口 0–7 天每天 3-2-1／WK 慢性發炎 0–14 天隔天一次 維持期兩週一次",
    snippet: "先量面積、選劑量（J/cm²），算出總焦耳數，再除以功率得到秒數；操作時垂直、平均、3–5 cm/s，所有人戴護目鏡。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "aquatic", sectionName: "水療原理",
    keywords: "水療原理與適用對象 Aquatic Therapy 水療是什麼 四個基本原理 適用對象 游泳 水中行走 浮力 黏滯度與阻力 靜水壓 減少腫脹與水腫 吸氣困難 表面張力 失智動物運動 減重",
    snippet: "水的四個物理性質各自對應一個治療用途：浮力減重、黏滯阻力練肌力、靜水壓消腫、表面張力增加阻力。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "uwtm", sectionName: "水中跑步機 UWTM",
    keywords: "水中跑步機 Underwater Treadmill (UWTM) 適應症必考 學長姐整理 禁忌症必考 學長姐整理 設備與前中後注意 水位、水溫、速度必考 學長姐整理 訓練模式與治療過程 療程規劃 IVDD 術後水療分期 體表感染 心肺疾病 腹瀉或失禁 極度怕水 急性肌腱炎 嚴重肌肉拉傷（發炎、腫脹） 使用外固定器的骨折修復 下水前 治療中 治療後 9% 15% 62% 28–32°C 30–32°C 28–30°C 神經病患用溫水（30–32°C） 0.6–0.8 km/h 1.0–2.0 km/h > 2.0 km/h 間斷訓練 被動／人工增加阻力行走 持續行走 漫步 從底部上升 切勿讓狗在水中無人看管 關節伸展比游泳更完整 每週總時間可增加 10–15% 呼吸困難（喘、咳）或失去有節奏的步態 2–10 分鐘 2–3 分鐘 10–30 分鐘 每週 2 次 8–12 次 術後 2–4 週",
    snippet: "UWTM 的四個旋鈕：水位（浮力）、水溫、速度、坡度；再加上訓練模式與療程規劃。IVDD 術後有一套由高水位慢速到降水位加坡的分期。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "pemf", sectionName: "脈衝電磁場 PEMF",
    keywords: "原理 ASSISI LOOP 參數 適應症必考 學長姐整理 使用方式與注意事項 加速正常的抗發炎活性 非侵入式、非藥物性 0.05 高斯 27.12 MHz 2 毫秒 2 Hz 適合居家使用 貓、極老動物 輔助療法 2–4 次 2–4 週 線圈直徑 每次 15 分鐘，間隔 2 小時以上 心臟起搏器或其他電子設備",
    snippet: "把特定訊號以磁場脈衝送到患處、感應出微小電訊號，加速抗發炎到組織重塑；可以居家使用，是輔助療法。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "contra", sectionName: "八種理療禁忌症總表",
    keywords: "八種理療的禁忌症總表 Contraindications 禁忌 × 儀器對照必考 學長姐整理 腫瘤 生長板 懷孕子宮 起搏器／電子設備",
    snippet: "把第 5 週（冰敷、熱敷、超音波、電刺激）與本週（ESWT、雷射、UWTM、PEMF）的禁忌放在同一張表，看哪些禁忌是共同的。學長姐整理：徐老師重點是「適應症、禁忌症、使用時機」。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 推測",
    snippet: "13考試方向（推測） 注意 以下是依講義強調處與學長姐整理推測的出題方向，不是考古題，考試範圍以老師上課為準。 可能考法答題重點 聚焦型與放射型震波差異產生方式（電液／壓電／電磁 vs 彈道）；最大能量位置（固定焦點 vs 探頭表面、隨距離"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 6, weekTitle: "儀器物理治療（二）：震波、雷射、水療、PEMF",
    url: "大四上/伴侶動物復健及物理治療學/week06_震波雷射水療與PEMF.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 答案：(C) 不是 適應症 答案：(B) 答案：(D) 10 J/cm² 600 J 75 秒 不包括 承重 答案：錯 不應 30–32°C PEMF",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 慢性疼痛管理 老年寵物復健 20% 的 1 歲以上犬、90% 的 5 歲以上犬 COAST 5H2M（總分 > 35 可接受） 快速進展性 OA（RPOA） 低強度、高頻率 肌少症 vs 惡病質 骨刺（變形性脊椎病）不是發炎 Tramadol 在犬 給藥途徑",
    snippet: "兩大塊。慢性疼痛管理：疼痛怎麼傳（轉換 → 傳送 → 調變 → 感知）、從適應性到適應不良性疼痛、怎麼評估（量表）、怎麼治（藥物金字塔、軟骨保護與營養品、關節注射、放射性錫 Tin-117m、抗 NGF 單株抗體，以及體重、運動、針灸、激痛點等非藥物方法）。老年寵物復健：老年犬常見的骨刺、骨關節炎（OA）、肌少症、犬失"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "painbasic", sectionName: "疼痛途徑與種類",
    keywords: "疼痛途徑與種類 Pain Pathway & Types 疼痛的徵象 疼痛途徑必考 學長姐整理 疼痛種類必考 學長姐整理 轉換 傳送 調變 感知 NSAIDs 適應性 適應不良性 敏感化（Hypersensitization, wind-up） 更痛 不會痛",
    snippet: "疼痛從周邊到大腦走四步；急性疼痛是保護，慢性與神經病變痛則是神經系統被「調高音量」後的病。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "assess", sectionName: "疼痛與生活品質評估",
    keywords: "疼痛與生活品質評估 Pain & QOL Assessment 經認證的疼痛量表（CSOM）必考 學長姐整理 生活品質量表 5H2M CBPI LOAD COAST CMI（臨床計量工具：CODI、CBPI、LOAD、COAST） QOL（生活品質） 飼主 獸醫 H M 總分 > 35 分＝仍有可接受的生活品質",
    snippet: "慢性疼痛的治療要靠「量化」才知道有沒有效：飼主問卷（CMI）、獸醫分級工具、活動監測器，以及生活品質量表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "pharm", sectionName: "慢性疼痛藥物",
    keywords: "慢性疼痛止痛劑 Analgesics for Chronic Pain 藥物與非藥物總覽 止痛劑金字塔必考 學長姐整理 NSAIDs／Galliprant 的作用必考 學長姐整理 Tramadol、Gabapentin、Amantadine 鴉片類止痛劑 神經止痛劑 3–5 mg/kg sid 2–20 mg/kg bid 類嗎啡止痛劑 2–10 mg/kg tid 非類固醇消炎止痛劑 NSAIDs Opioids α2 促效劑 NMDA 拮抗劑 局部麻醉 抗發炎 周邊敏感化 中樞敏感化 COX-1 COX-2 PGE2 EP4 拮抗 EP4 受體 Tramadol 抑制血清素與正腎上腺素回收 M1（O-desmethyltramadol, ODT） 人、貓有 √；犬 × Gabapentin 虛弱（weakness） Amantadine NMDA 受體拮抗 gabapentin 的幫手",
    snippet: "止痛劑金字塔：越往上越強、越針對神經病變痛；底層永遠是體重控制、運動、營養與復健。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "oadrug", sectionName: "DMOAD、營養品與 CBD",
    keywords: "疾病修飾藥物、營養補充品與 CBD 疾病修飾藥物 DMOAD CBD 大麻二酚 Adequan® 每週 2 次 SC 或 IM，連續 4 週 Cartrophen® 每週 1 次 SC，連續 4 週 CB1 主要在大腦與周邊神經，CB2 主要在免疫調節器官",
    snippet: "軟骨保護劑（DMOAD）是講義少數寫明途徑與療程的藥；營養品與 CBD 是輔助。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "inj", sectionName: "關節注射與新療法",
    keywords: "關節內注射（IA） 放射線滑膜切除術：Tin-117m 抗 NGF 單株抗體與 TRPV1 促效劑 類固醇 1–3 mg/joint 10–20 mg/joint 每 3 個月一次、最多 2 年 每年最多 4 次 玻尿酸 HA 犬 1–2×10⁶ Dalton 每週 1 次，共 3 週 117mSn（錫）放射線滑膜切除治療骨關節炎 滑膜 每年一次 美國 FDA 核准犬肘關節 注射後不需住院，2–4 週不要與主人同床 獸醫職業暴露上限 100 mrem／年 Synovetin OA 注射後釋放 40–90 mrem／整年 aNGFmAb 在人會造成快速進展性 OA（RPOA） 告知飼主不良反應（ADE） 神經疾病犬勿使用",
    snippet: "口服藥控制不了或不能長期吃時的選項：關節內注射、放射線滑膜切除（Tin-117m）、抗 NGF 單株抗體。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "nonpharm", sectionName: "非藥物疼痛管理",
    keywords: "非藥物疼痛管理與激痛點 Non-pharmacologic Modalities 五個非藥物方法 激痛點 MTrP 的治療 體重最佳化 運動與復健治療 針灸與按摩 激痛點（MTrP） 環境改善 雷射 8–10 J/cm² 徒手治療 體外震波 0.12–0.15 mJ/mm² 200–500 發 每週 1 次，共 3–4 週",
    snippet: "體重、運動、針灸按摩、激痛點與環境：不用藥也能降低疼痛，而且是金字塔的底層。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "spondylosis", sectionName: "骨刺",
    keywords: "骨刺（變形性脊椎病）Spondylosis Deformans 脊椎相關疾病 流行病學與特徵 X 光、症狀與治療 9 歲以上 大型犬 拳師犬 L7–S1 最常見 T12–L3 spondylosis deformans 是非發炎性的退化性疾病 腹側 搭橋 不造成脊髓直接壓迫 疼痛大多來自側枝神經根受壓 以 NSAIDs 為主",
    snippet: "老年大型犬 X 光上很常見的「搭橋」；本身不是發炎、也不直接壓脊髓，痛多來自神經根被擠。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "oa", sectionName: "骨關節炎 OA",
    keywords: "骨關節炎（Osteoarthritis, OA） 定義與病理 治療目標與方法 20% 的 ≥ 1 歲犬 90% 的 > 5 歲犬 軟骨損壞、軟骨下骨硬化、滑膜發炎、關節周圍骨贅",
    snippet: "把關節當成一個「器官」：軟骨、軟骨下骨、滑膜、骨贅一起壞；治療目標是疼痛、肌力、活動度、生活品質四塊拼圖。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "sarcopenia", sectionName: "肌少症",
    keywords: "肌少症 Sarcopenia 定義：肌少症 vs 惡病質 診斷與治療：人 vs 犬 老化 30% 不易從體重看出 疾病 C-MMT MCS（肌肉狀態評分） 增加蛋白質＋向心收縮運動",
    snippet: "老化本身造成的瘦肉組織流失，體重不一定會變；要靠肌肉狀態評分與肌力測試抓出來，治療靠營養加阻力與有氧運動。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "geriatric", sectionName: "老年狗復健與功能評估",
    keywords: "老年狗復健項目、運動原則與行動功能評估 五大復健項目 老年狗運動目標與原則 行動功能評估 監控進展與評估要點 體重控制：80% 靠營養、20% 靠運動 失智 低強度、高頻率 至少 3 種運動、一週 3 次 每天至少一組 6–8 回 休息日 走下坡／下緩坡 5xSST A. TUG B. 跨越橫桿 C. 8 字型繞圈 D. 趴到站 總分（0–16） 每週 1–2 次 每 4–6 週",
    snippet: "老年犬的三角：疼痛、行動能力、失智互相影響生活品質；評估 → 執行 → 再評估 → 追蹤。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "ccds", sectionName: "犬失智症",
    keywords: "是什麼 診斷 治療與照顧 居家主動運動 犬認知功能障礙（CCDS） 漸進性 11 歲以上 漫無目的走路、角落發呆、白天睡多晚上不睡（57%） 柴犬、迷你雪納瑞、混種犬 DISHAA CCDR CADES Aβ42、Aβ40 ↓ 神經絲輕鏈（NFL）↑ Selegiline®（已停產）、Eldepryl® Propentofylline（Vivitonin®） 經顱雷射 PBMT 10 Hz、0.3–3.0 J/cm² 照頭部 每週 2 次 ×2 週 → 每週 1 次 ×2 週 → 每 2–3 週視需要 GedaCure®（crisdesalazine） 髖與膝伸肌 髖膝伸肌與肩肘伸肌",
    snippet: "大腦退化造成學習、記憶、社交、睡眠與活動的漸進性異常；治療目標是延緩神經細胞受損、改善症狀，靠藥、食、補充品、中獸醫、雷射、運動與環境。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 推測",
    snippet: "13考試方向（推測） 注意 以下是依講義強調處與學長姐整理推測的出題方向，不是考古題。學長姐整理第 2、10 頁貼了本講義的疼痛途徑、疼痛種類、止痛劑金字塔，並寫了 COAST 與 NSAIDs → COX2 → PGE2。 可能考法答題重"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 7, weekTitle: "慢性疼痛管理與老年寵物復健",
    url: "大四上/伴侶動物復健及物理治療學/week07_慢性疼痛管理與老年寵物復健.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 答案：(B) 答案：(C) 弱 關節內類固醇 Tin-117m 不需要住院 答案：(A) 錯誤 答案：(D) 答案：錯 不易由體重變化看出 答案：對",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 骨科學檢查 神經學檢查 骨科還是神經 有考這個，挖掉問你是啥 60% 40% 前肢看點頭、後肢看抬臀、尾巴往上甩 LMN UMN 點頭與抬臀方向 UMN vs LMN 步態 Ataxia vs Paresis UMN vs LMN 膀胱",
    snippet: "復健前的評估：骨科學檢查依序是病史與基本資料 → 視診（關節活動度、站姿坐姿）→ 主觀步態分析（觀察、步態類型、辨別患肢、跛行分數）→ 客觀步態分析（動力學、運動學儀器）→ 觸診（Ortolani、膝蓋骨異位、抽屜與脛骨壓迫、內外翻、二頭肌腱、髂腰肌）（p.3、p.50）。神經學檢查依序是觀察（意識行為、靜止姿態、步態"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "history", sectionName: "檢查步驟與病史",
    keywords: "檢查步驟、病史與基本資料 History & Signalment 骨科學檢查五步驟 病史要問的七題 從病程推方向 基本資料 誘因 多久 活動量 變差、不變還是改善 運動後 診斷 治療 跛多久 小型犬：膝蓋骨異位 大型犬：髖關節發育不良、骨軟骨病 年輕 老年 全骨炎（panosteitis）：雄性犬風險為雌性的 4 倍",
    snippet: "問對問題，就先把可能性縮小一半：跛多久、運動後變好還是變差、品種年齡性別。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "visual", sectionName: "視診：ROM 與站坐姿",
    keywords: "視診：關節活動度與站姿坐姿 Visual Exam 視診看什麼 關節活動度 ROM 站姿 坐姿 站立時卸載（off-loading） 關節周圍腫脹 關節角度增加 → 跟腱斷裂 最大彎曲角度與最大伸展角度之間 腕 195° 腕關節是唯一伸展超過 180° 的 負重平衡：前肢約 60%、後肢約 40% 後肢膝關節角度過直（站姿較直）的犬容易有十字韌帶問題 直接蹲下而坐、膝蓋彎曲 Sit test 用於前十字韌帶疾病（CCLD）",
    snippet: "動物站著、坐著就能看出很多：哪肢不承重、關節腫、角度異常。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "gait", sectionName: "主觀步態分析",
    keywords: "觀察：休息與移動 步態類型 轉移重心：辨別患肢小技巧必考 學長姐整理 跛行分數必考 學長姐整理 避免屈曲 猶豫不肯坐下 起身困難 自發性腳背著地（knuckling） 神經 關節 韌帶 Walk 唯一同時有三隻腳在地上 Pace 同側 可能為疼痛的代償 Trot 對角線 最高效率 最易觀察輕微負重跛行 頭部上下動 Vertical head movement 前腳 頭抬起來那隻腳是疼痛腳 骨盆動 Pelvic movement 後腳 屁股抬起來那隻腳是疼痛腳 尾巴動 Tail movement 尾巴往上甩那隻腳是疼痛腳 難以判定患肢 輕微 明顯 偶爾不負重／腳尖點地 始終不負重 走路及／或小跑 4、5 分開始出現不負重",
    snippet: "休息時、移動時各看什麼；認識三種主要步態；用頭、臀、尾的上下動作找出痛腳，再給 0–5 分。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "objective", sectionName: "客觀步態分析",
    keywords: "客觀步態分析：動力學與運動學 Objective Gait Analysis 動力學 vs 運動學 四種儀器比較 Kinetic（力量、壓力） Kinematic（運動） 站立分析 只提供靜態 小型犬較不適合 測力板 Peak vertical force（PVF） 準確性高 研究用 中大型犬較適合 壓力感應走道 小型犬也適用 無法提供關節動態資訊 運動學 關節角度變化",
    snippet: "用儀器量化步態：量「力」的是動力學（kinetic），量「動作角度」的是運動學（kinematic）。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "palpation", sectionName: "骨科觸診測試",
    keywords: "骨科觸診測試 Palpation Tests Ortolani test（髖關節半脫位） 膝蓋骨異位必考 學長姐整理 抽屜試驗與脛骨壓迫試驗（前十字韌帶） 內翻／外翻（側副韌帶） 二頭肌腱與髂腰肌 內收（adduction） 背側 大轉子 外展（abduction） 若有半脫位，可感到「喀」一聲或大拇指往下陷 O 型腿 內八 伸直＋內轉 彎曲＋外轉 第一級 內 可以 回到正常位置 第二級 停留在內側或外側 第三級 外 滑回異常位置 第四級 不行 第一、二級依臨床症狀決定是否手術；第三、四級建議手術 前抽屜試驗（cranial drawer test） 膝蓋骨 外側腓腸豆 腓骨頭 脛骨粗隆 可往前移位即表示前十字韌帶缺損 脛骨壓迫試驗（cranial tibial compression test） 屈曲跗關節 內／外側副韌帶 伸展 髂腰肌 彎曲髖關節、外旋髖關節、彎曲腰椎 通常為繼發性／代",
    snippet: "六個常用觸診：Ortolani（髖）、膝蓋骨異位、抽屜與脛骨壓迫（前十字）、內翻外翻（側副韌帶）、二頭肌腱、髂腰肌。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "neuroobs", sectionName: "神經檢查：觀察",
    keywords: "神經學檢查：意識、姿態、步態 Neurologic Observation 檢查步驟 意識狀態 繞圈、頭傾斜與眼球震顫 靜止姿態 Ataxia vs Paresis 沉鬱 清醒 木僵 可藉痛覺刺激喚醒 昏迷 反應喪失（包含疼痛） 大圓圈 → 前腦 小圓圈 → 前庭 頭部傾斜（head tilt）→ 前庭 頭部轉向（head turn）→ 前腦 凸起（kyphosis） 側彎（scoliosis） 凹陷（lordosis） 不協調 減弱或喪失 感覺 運動 Ataxia 無 paresis → 小腦 Paresis 無 ataxia → 神經肌肉",
    snippet: "先不動手：看意識與行為、靜止時的姿態、走路的樣子，就能猜出病灶大概在腦、前庭、小腦、脊髓還是周邊。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "neuro", sectionName: "姿勢反應、節段與反射",
    keywords: "姿勢反應 脊髓節段與 UMN／LMN必考 學長姐整理 脊髓反射 UMN vs LMN 的表現 交叉伸肌反射 本體感覺受體 → 感覺神經元 → 大腦 → 運動神經元 → 骨骼肌 整套完好的神經系統 放置反應（proprioceptive placing） 跳躍反應（hopping） 臂神經叢 腰薦神經叢 UMN 對肌肉伸展反射（myotatic reflexes）有抑制作用 LMN 最後一個神經元 前肢 後肢 有考這個，挖掉問你是啥 經過大腦 不需經過大腦 C6–T2 L4–6 股神經 L6–S2 坐骨神經 S1–Cd5 S1–3 較晚、輕微 早、嚴重 正常～↑ ↓～消失 僵硬、痙攣、大步（long strides） 看起來像跛、支撐問題、小步（short strides） 尿滯留 大且緊繃 擠尿困難 尿失禁 大但鬆垮 擠尿容易 對側腳出現伸展 UMN sign C1–C5 C1–L3",
    snippet: "姿勢反應要整條神經系統都好才會正常（篩檢用）；脊髓反射只需要那一段的 LMN 迴路（定位用）。兩者合起來就能定出 C1–C5、C6–T2、T3–L3、L4–S3 四段。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "sensory", sectionName: "皮肌反射、痛覺與 IVDD 分級",
    keywords: "皮肌反射、觸診、痛覺與胸腰椎 IVDD 分級 皮肌反射 Cutaneous trunci reflex 觸診與痛覺 胸腰椎 IVDD 癱瘓分級必考 學長姐整理 T2–L5 C8–T1 外側胸神經 髂骨翼 由後往前 有反應時往前數 2 節（0–4 節） 進一步縮小 T3–L3 的脊髓病灶 經過大腦 脊髓白質深處 嚴重脊髓損傷才會傷到 若有自主運動就不用測 1 2 3 4 有 5 無 64% 5–10 週 14.6% 最嚴重的併發症 第 4 級到第 5 級的差別就是深層痛覺",
    snippet: "皮肌反射幫你把 T3–L3 的病灶縮得更小；深層痛覺決定預後；IVDD 分級把兩者串起來。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向（推測）與學長姐整理 推測 UMN／LMN 表挖空 轉移重心辨別患肢 跛行分數 膝蓋骨異位分級",
    snippet: "10考試方向（推測）與學長姐整理 注意 學長姐考前整理第 11 頁貼了本講義四張投影片（UMN／LMN 表、跛行分數、轉移重心、膝蓋骨異位分級），註「有考這個，挖掉問你是啥」——這是學長姐回憶，非官方。其餘為依講義強調處的推測。 可能考法答"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 8, weekTitle: "復健檢查、評量以及步態分析",
    url: "大四上/伴侶動物復健及物理治療學/week08_復健檢查評量與步態分析.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 正常 UMN LMN 答案：(A) 頭抬起來那隻腳是疼痛腳 答案：(C) 答案：(B) 答案：錯 有自主運動就不用測 改善 變差 T3–L3 UMN 膀胱 無深層痛覺 第 5 級 前十字韌帶疾病 前抽屜試驗 脛骨壓迫試驗 右側臀部抬起",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 針灸在復健的應用 徒手治療的應用 局部、節段、中樞 導入、傳送與調節、認知 乾針（dry needling）兩種意思 激痛點 寸 vs 吋 電針低頻 vs 高頻 講義有幾張投影片是上課填空的空框",
    snippet: "兩份投影片。針灸在復健的應用（p.1–75）分四部分：01 基礎理論（中西醫怎麼看針灸與疼痛、三層鎮痛效應、多模式治療）、02 針灸小撇步（解剖定位、寸與吋）、03 針灸技術（乾針、電針、水針、艾灸、雷射針灸、穴位植入）、04 文獻回顧。徒手治療的應用（p.76–84）：按摩與推拿的定義與手法分類。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "theory", sectionName: "針灸與疼痛：中西醫觀點",
    keywords: "針灸的定義 針灸在復健中的角色 中醫觀點的疼痛 西醫觀點的疼痛 acupoints（穴位） 中醫 氣 平衡 西醫 生理變化 講義未寫答案 痛則不通 通則不痛 痹症（Bi syndrome） 不愉快的感覺與情緒經驗 疼痛是第五生命徵象",
    snippet: "同一根針，中醫說是讓氣流動、回到平衡；西醫說是刺激穴位產生生理變化。兩套語言描述同一件事。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "effects", sectionName: "針灸三層鎮痛效應",
    keywords: "針灸鎮痛效應：局部、節段、中樞 Acupuncture Analgesia 三層效應總表 局部效應的細節 局部效應 導入 西醫：微小創傷（microtrauma） 中醫：得氣（De Qi） 節段效應 傳送、調節 門控理論（gate theory） 腦啡肽（enkephalin）、強啡肽（dynorphin） 中樞效應 調節、認知 激素理論（hormonal theory） β-內啡肽 ALL!!! 西醫眼中的穴位 游離神經末梢 微小創傷 → 發炎湯（inflammatory soup） 局部免疫 ↑、局部血流 ↑、局部肌肉與組織放鬆 ↑ 得氣反應 治療效果與得氣密切相關，若沒有得氣，效果會減弱",
    snippet: "針灸的生理作用不是單一機制，而是三層互動；每一層剛好攔截疼痛路徑的不同階段。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "multimodal", sectionName: "多模式治療計畫",
    keywords: "多模式治療計畫 Multimodal Treatment Plan 為什麼要多模式 六大類工具 指引中的位置 同時結合多種不同作用機制 多點同步攔截、發揮協同療效 分散治療風險、減少藥物副作用 打破惡性循環、兼顧止痛與功能恢復 股票 債券 用多種不同方法阻斷比只靠單一受體或機制更有效 針灸列在「Physical modalities」 多模式",
    snippet: "疼痛有多條路徑，所以用「藥物＋非藥物」多種機制同時攔截；針灸是其中的物理治療之一。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "locate", sectionName: "取穴：解剖與寸",
    keywords: "取穴：解剖定位與寸 Locating Acupoints 解剖定位 三個代表穴位 寸（Cun）與吋（Inch） Take home message 講義留空，上課填寫 頂椎（anticlinal vertebra） 棘突垂直 T11 大型犬最常 T11、小型犬最常 T10 定位 L2 肋軟骨 BL-23（腎俞） L2 棘突後緣旁開 1.5 寸 GB-30（環跳） 股骨大轉子與坐骨粗隆連線中點 TH-14（肩髎） 肩峰後下側 身體比例 第一尾椎的長度＝1 寸 最後一根肋骨的寬度＝1 寸 1 inch＝2.54 cm 小吉（吉娃娃）和大丹的前臂都是 12 寸嗎？",
    snippet: "找穴位先找骨頭地標：頂椎、L2、大轉子；再用「寸」這個隨體型縮放的比例單位量距離。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "techniques", sectionName: "六種針灸技術",
    keywords: "針灸技術 Stimulating Methods 六種技術 乾針 電針 水針 艾灸 文獻回顧 最常用 促進血液循環＝消炎 疼痛緩解 恢復平衡 經絡 肌肉骨骼功能障礙 氣 穴位 阿是穴（A-shi point） 激痛點（trigger point） 單手進針法 雙手進針法 溫和電流 鎮痛效果 神經再生 頻率、強度、時間 頻率 低頻 20–30 Hz → 釋放內啡肽（endorphin）→ 疼痛 高頻 80–120 Hz → 釋放血清素（serotonin）→ 內科狀況 強度 針在抽動（needle twitching） 時間 10–30 分鐘 肌肉萎縮 內科、神經麻痺 疼痛 EAP 20 Hz、15 分鐘、每週兩次 癲癇動物 極度緊張或虛弱 不可連接跨越 懷孕動物的腹部 有起搏器患者的胸部 腫瘤 無菌液體或可溶性物質注射到穴位 雙重刺激 物理刺激 化學刺激 快速完成 安全性高 艾草（moxa",
    snippet: "六種刺激穴位的方式：乾針、電針、水針、艾灸、雷射針灸、穴位植入物；講義詳述前四種。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "manual", sectionName: "按摩與推拿",
    keywords: "徒手治療：按摩與推拿 Massage & Tui-Na 徒手治療的範圍 定義 推拿六大類手法（韓平式推拿） 按摩六法（瑞典式按摩） 按摩（軟組織鬆動） 推拿 軟組織 皮膚、肌腱、韌帶、筋膜、肌肉 中醫徒手治療 穴位與經絡 輕撫法 按壓法 揉捏法 輕扣式按摩法 橫向摩擦或交叉摩擦 缺血性按壓",
    snippet: "按摩作用在軟組織，推拿作用在穴位與經絡；兩者的手法分類不同。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 推測",
    snippet: "8考試方向（推測） 注意 以下是依講義強調處推測的出題方向，不是考古題；學長姐整理沒有列這一講。講義的空框（p.10、p.14、p.43、p.46、p.52）可能就是上課強調的點，請對照自己的上課筆記。 可能考法答題重點 三層鎮痛效應局部（"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: 9, weekTitle: "針灸、推拿及按摩",
    url: "大四上/伴侶動物復健及物理治療學/week09_針灸推拿及按摩.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 答案：(B) 不是 答案：(D) 答案：(A) 答案：(C) 不包括 答案：錯 答案：對 癲癇動物 極度緊張 水針 間斷波 大轉子與坐骨粗隆連線中點",
    snippet: "先自己作答再展開；解析附講義頁碼。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 抗癲癇 癲癇 GABAA Na通道 Phenobarbital 癲癇重積症",
    snippet: "七個臨床重點：控制不治癒、兩大機轉框架、Phenobarbital第一線、Diazepam重積症首選、KBr貓禁忌、物種SE策略、Xylazine禁忌。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "nomenclature", sectionName: "癲癇定義、分類與病因",
    keywords: "Epilepsy Seizure 全腦性發作 局部性發作 grand mal petit mal 顱內顱外病因 SCN1A基因",
    snippet: "全腦性vs局部性發作分類；顱內（特發性/遺傳性/後天性）vs顱外病因；SCN1A基因與Na⁺通道；犬發作誘因。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "mechanisms", sectionName: "兩大細胞作用機轉",
    keywords: "GABAA受體 Cl通道 電壓依賴性Na通道 Na channel三態模型",
    snippet: "促進GABAA/Cl⁻通道開啟（Phenobarbital/Primidone/BZD）vs阻斷電壓依賴性Na⁺通道（Phenytoin/Carbamazepine/Valproate）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "olderdrugs", sectionName: "老藥個論",
    keywords: "Phenobarbital Primidone Diazepam Clonazepam Midazolam Lorazepam Phenytoin Imepitoin Pexion Carbamazepine Valproic acid Ethosuximide Potassium Bromide KBr",
    snippet: "Phenobarbital為犬貓第一線；BZD類比較表；Phenytoin犬貓皆不建議；Imepitoin歐洲核准；KBr貓禁用（氣喘樣疾病）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "statusepilepticus", sectionName: "癲癇重積症與臨床用藥禁忌",
    keywords: "Status Epilepticus 癲癇重積症 群發性癲癇 Xylazine禁忌 降低癲癇閾值藥物 Pentobarbital",
    snippet: "SE定義持續>5分鐘；犬先BZD後barbiturate，貓用Diazepam；降低癲癇閾值藥物黑名單；Xylazine明確禁忌。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "newerdrugs", sectionName: "新藥個論",
    keywords: "Gabapentin Pregabalin Levetiracetam Felbamate Zonisamide 難治型癲癇 SV2A α2δ次單元",
    snippet: "Levetiracetam難治型癲癇優先選用（不誘導P450）；Gabapentin結合Ca²⁺通道α2δ次單元；Felbamate雙機轉需監測肝功能。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 抗癲癇 癲癇 國考",
    snippet: "八點總複習：控制不治癒、兩大機轉、Phenobarbital/Diazepam定位、Phenytoin/KBr禁忌、Imepitoin、SE策略、用藥黑名單、新藥特色。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癲癇藥物",
    url: "大三/獸醫藥理學/抗癲癇藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 抗癲癇 癲癇重積症",
    snippet: "涵蓋機轉分類、Diazepam犬適用性、KBr貓禁忌、Phenytoin藥動學、重積症處置的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 膽鹼性藥物 Nicotinic Muscarinic 抗膽鹼酯酶 有機磷中毒",
    snippet: "六個臨床重點：受體地圖、抗ChE三機轉、Physostigmine/Neostigmine穿BBB差異、OP解毒雙管齊下、擬菸鹼驅蟲藥、神經節阻斷劑不實用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "receptors", sectionName: "菸鹼型與蕈毒鹼型受體",
    keywords: "Nicotinic receptor NM NN Muscarinic M1 M2 M3 M4 M5 Gq Gi",
    snippet: "菸鹼型NM(NMJ)/NN(神經節+CNS)為陽離子通道；蕈毒鹼型M1/M3/M5偶聯Gq，M2/M4偶聯Gi/o。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "directagonists", sectionName: "直接型膽鹼性致效劑",
    keywords: "Acetylcholine ACh Carbachol Bethanechol Methacholine Pilocarpine 縮瞳青光眼",
    snippet: "ACh無臨床用途；Carbachol/Bethanechol四級銨不穿BBB；Pilocarpine三級胺穿BBB，眼科縮瞳治青光眼。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "anticholinesterase", sectionName: "抗膽鹼酯酶藥物",
    keywords: "Physostigmine Neostigmine Edrophonium Pyridostigmine Demecarium Carbamylation Phosphorylation 青光眼用藥",
    snippet: "三種抑制機轉可逆性/Carbamylation/Phosphorylation；Physostigmine穿BBB、Neostigmine不穿；青光眼用藥總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "optoxicity", sectionName: "有機磷中毒與解毒",
    keywords: "Organophosphate OP中毒 Echothiophate Atropine 2-PAM Pralidoxime aging老化",
    snippet: "OP中毒臨床徵象；Atropine緩解蕈毒鹼症狀＋2-PAM重新活化AChE（須24小時內、不穿BBB）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "ganglionic", sectionName: "神經節菸鹼型藥物與驅蟲藥",
    keywords: "Levamisole Pyrantel Morantel Hexamethonium 擬菸鹼驅蟲藥 神經節阻斷劑",
    snippet: "Levamisole/Pyrantel/Morantel擬菸鹼驅蟲藥，先興奮後麻痺線蟲；神經節阻斷劑非選擇性獸醫不用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 膽鹼性藥物 國考",
    snippet: "六點總複習：受體地圖、直接致效劑、抗ChE三機轉、OP解毒、擬菸鹼驅蟲藥、神經節阻斷劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "膽鹼性藥物",
    url: "大三/獸醫藥理學/膽鹼性藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 膽鹼性藥物 有機磷中毒",
    snippet: "涵蓋Physostigmine/Neostigmine差異、OP中毒解毒、2-PAM時效、擬菸鹼驅蟲藥的練習題（共4題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 抗膽鹼藥物 Atropine 神經肌肉阻斷劑 NMJ 去極化 競爭性",
    snippet: "七個臨床重點：Atropine vs Glycopyrrolate穿BBB差異、NMJ阻斷不影響痛覺、逆轉方式、組織胺釋放、SuCh延長麻痺風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "atropine", sectionName: "Atropine 與生物鹼類",
    keywords: "Atropine Belladonna alkaloid Scopolamine Hyoscine Hyoscyamine 散瞳 睫狀肌麻痺",
    snippet: "Atropine為所有抗蕈毒鹼藥物原型；散瞳、心搏過速（高劑量）、↓分泌；Scopolamine控制暈動症、馬腸絞痛。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "syntheticantimuscarinics", sectionName: "合成型抗蕈毒鹼藥物",
    keywords: "Propantheline Glycopyrrolate Ipratropium Tropicamide Aminopentamide Oxybutynin",
    snippet: "與Atropine比較：Glycopyrrolate不穿BBB術前用藥；Tropicamide作用較短眼科散瞳；Aminopentamide犬貓腹痛。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "nmbmechanism", sectionName: "神經肌肉阻斷機轉",
    keywords: "Neuromuscular blocking 去極化 Depolarizing Succinylcholine 競爭性 Competitive Tubocurarine 逆轉",
    snippet: "去極化型(SuCh持續去極化致麻痺無好拮抗劑) vs競爭性型(Tubocurarine等可用抗ChE藥物逆轉)。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "nmbdrugs", sectionName: "個別藥物與藥動學",
    keywords: "Succinylcholine PChE Tubocurarine Pancuronium Atracurium Vecuronium Hoffman elimination",
    snippet: "SuCh經PChE水解，犬延長麻痺風險；Atracurium經Hoffman elimination不經肝腎，肝腎疾病首選。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "nmbadverse", sectionName: "不良反應與影響因子",
    keywords: "組織胺釋放 histamine 痛覺 nociception 有機磷暴露史 吸入性麻醉藥交互作用",
    snippet: "NMJ阻斷劑不影響痛覺；Tubocurarine犬貓易組織胺釋放；30天內OP暴露延長SuCh作用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "dantrolene", sectionName: "Dantrolene",
    keywords: "Dantrolene 惡性高熱 Malignant Hyperthermia Ryanodine receptor 肌漿網Ca釋放",
    snippet: "直接抑制肌漿網Ca²⁺釋放；治惡性高熱、犬貓尿道張力過高、馬麻醉後肌炎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 抗膽鹼 神經肌肉阻斷劑 國考",
    snippet: "七點總複習：Atropine原型、NMJ兩大機轉、痛覺安全觀念、組織胺釋放、SuCh風險因子、麻醉藥交互作用、Dantrolene。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗膽鹼與神經肌肉阻斷劑",
    url: "大三/獸醫藥理學/抗膽鹼與神經肌肉阻斷劑.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 抗膽鹼 神經肌肉阻斷劑",
    snippet: "涵蓋Atropine/Glycopyrrolate選擇、NMJ痛覺觀念、逆轉方式、SuCh風險的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "overview", sectionName: "超音波回答什麼",
    keywords: "心臟超音波 echocardiography 結構 功能 血流",
    snippet: "超音波看結構、功能、血流；常用數字 LA:Ao、LVIDDN、FS、壁厚、TR 流速、心包積液。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "views", sectionName: "切面與模式",
    keywords: "右側胸骨旁 長軸 短軸 賓士標誌 心尖四腔 M-mode Color Doppler PW CW Bernoulli 混疊",
    snippet: "短軸心基部量 LA:Ao、乳頭肌層 M-mode 量 FS；CW 量高速流、壓力差≈4V²。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "numbers", sectionName: "報告上的數字",
    keywords: "LA:Ao LVIDDN FS 縮短分率 EPSS 室壁厚度 E波 TR 三尖瓣逆流 切點",
    snippet: "LA:Ao ≥1.6 左心房大、LVIDDN ≥1.7、FS <20–25% 收縮差、貓壁厚 ≥6 mm、TR >3.4 m/s 肺高壓可能高。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "mmvd", sectionName: "犬二尖瓣疾病",
    keywords: "MMVD 二尖瓣 ACVIM 分期 B1 B2 C D Pimobendan VHS MINE Score 腱索斷裂",
    snippet: "B2：心雜音 ≥3/6 且 LA:Ao ≥1.6、LVIDDN ≥1.7（VHS >10.5）→ 開始 Pimobendan。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "hcm", sectionName: "貓肥厚性心肌病",
    keywords: "HCM 肥厚性心肌病 貓 6 mm 甲狀腺亢進 高血壓 假性肥厚 ATE 血栓 Clopidogrel SAM smoke",
    snippet: "壁厚 ≥6 mm；先排除甲亢、高血壓、脫水；左心房中度以上變大為 B2 → Clopidogrel；SAM 慎用 Pimobendan。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "dcm", sectionName: "犬擴張性心肌病",
    keywords: "DCM 擴張性心肌病 杜賓 大丹 飲食相關 牛磺酸 無穀 FS EPSS Holter 心律不整",
    snippet: "左心室圓大、FS 低、EPSS 大；杜賓加做 Holter；急性期 Dobutamine。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "peri", sectionName: "心包積液與肺高壓",
    keywords: "心包積液 心包填塞 右心房塌陷 心包膜穿刺 血管肉瘤 化學受器瘤 肺高壓 Sildenafil D字形",
    snippet: "右心房舒張期塌陷＝填塞，立刻穿刺；TR 流速與右心變化評估肺高壓。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：心臟超音波判讀",
    url: "上群/2026-12-08_專題-心臟超音波判讀.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "心臟超音波 checklist",
    snippet: "抓六個數字；B2 開 Pimobendan；貓先排除甲亢高血壓、左心房大開 Clopidogrel；心包填塞立刻穿刺。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "overview", sectionName: "大小細胞在講什麼",
    keywords: "大細胞 小細胞 淋巴瘤 惡性度 high grade low grade 紅血球 細胞核大小",
    snippet: "細胞核以紅血球為尺：小細胞 1–1.5 個、大細胞 >2–2.5 個；大細胞高惡性度、小細胞低惡性度。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "dog", sectionName: "犬常見的型",
    keywords: "DLBCL 瀰漫性大B細胞 T細胞 T區淋巴瘤 TZL CD45 黃金獵犬 邊緣區 上皮趨向性",
    snippet: "犬最常見 DLBCL；TZL 為小細胞 CD45 陰性、黃金獵犬好發、存活約 600 天以上。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "cat", sectionName: "貓常見的型",
    keywords: "貓 低惡性度腸道淋巴瘤 LGAL 小細胞 肌層增厚 大顆粒淋巴球 LGL IBD",
    snippet: "貓最常見 LGAL，與 IBD 相似、小腸肌層增厚；LGL 預後很差。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "dx", sectionName: "怎麼診斷",
    keywords: "細胞學 FNA 切片 組織病理 IHC 免疫組織化學 流式細胞儀 PARR clonality 類固醇",
    snippet: "大細胞細胞學常可診斷；小細胞需切片＋IHC／流式／PARR；採樣前不給類固醇。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "tx", sectionName: "治療與預後",
    keywords: "CHOP Chlorambucil Prednisolone COP 中位存活期 預後 B12",
    snippet: "犬大 B 約 12–14 個月、大 T 約 6–7 個月、TZL 約 600 天以上；貓 LGAL 約 1.5–2.5 年、大細胞 7–10 個月。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "case", sectionName: "院內病例對照",
    keywords: "控巴 大細胞淋巴瘤 IBD 鑑別",
    snippet: "控巴為大細胞走 CHOP、未見分型；慢性腸病控制不好的貓要想小細胞淋巴瘤。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：大細胞與小細胞淋巴瘤",
    url: "上群/2026-12-08_專題-大細胞與小細胞淋巴瘤.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "淋巴瘤 大細胞 小細胞 checklist",
    snippet: "大細胞分型分期談 CHOP；小細胞切片加分子檢查；貓 LGAL 口服長期控制。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "overview", sectionName: "胰臟炎是什麼",
    keywords: "胰臟炎 pancreatitis 急性 慢性 高脂 迷你雪納瑞 高三酸甘油酯 三體炎 triaditis",
    snippet: "胰臟酵素自我消化引發發炎；沒有單一檢查可確診；治療以支持療法為主。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "blood", sectionName: "血檢在測什麼",
    keywords: "cPL fPL Spec cPL SNAP cPL Vcheck PLI 胰臟脂肪酶 Lipase Amylase DGGR 切點 200 400 3.5 5.4 灰色地帶",
    snippet: "PLI 測胰臟專屬脂肪酶的量、專一性最好；Spec cPL ≥400 符合、201–399 灰色；SNAP 陰性可排除；fPL ≥5.4。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "other", sectionName: "其他血檢與嚴重度",
    keywords: "游離鈣 低血鈣 膽紅素 肝外膽道阻塞 血糖 三酸甘油酯 CRP DIC 嚴重度",
    snippet: "低游離鈣預後較差；膽紅素上升想到總膽管被壓迫；看 DIC 與腎指數。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "us", sectionName: "超音波",
    keywords: "胰臟 低回音 周圍脂肪高回音 積液 十二指腸 總膽管擴張",
    snippet: "胰臟低回音腫大、周圍脂肪高回音；早期可能正常、依賴操作者。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "tx", sectionName: "治療流程",
    keywords: "輸液 止痛 Buprenorphine Methadone Fentanyl Lidocaine Ketamine Maropitant Ondansetron 早期進食 餵食管 低脂 Mirtazapine Capromorelin 禁食 抗生素 制酸劑 類固醇",
    snippet: "輸液、止痛（不用 NSAIDs）、止吐、24–48 小時內開始進食；抗生素、制酸劑、血漿不是常規。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "panoquell", sectionName: "Panoquell",
    keywords: "Panoquell Fuzapladib Brenda-Z LFA-1 嗜中性球 0.4 mg/kg IV 3 天 FDA 有條件核准",
    snippet: "LFA-1 活化抑制劑，減少嗜中性球進入胰臟；0.4 mg/kg IV q24h ×3 天；輔助標準治療；限犬。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "cat", sectionName: "貓哪裡不一樣",
    keywords: "貓 胰臟炎 三體炎 肝脂肪沉積 hepatic lipidosis fPL B12 糖尿病 胰臟外分泌不全",
    snippet: "症狀模糊、常合併腸炎膽管炎；不吃要早餵防肝脂肪沉積；不一定要低脂。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓胰臟炎",
    url: "上群/2026-12-08_專題-犬貓胰臟炎.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "胰臟炎 checklist",
    snippet: "SNAP 陰性排除、Spec 定量；游離鈣與超音波；輸液止痛止吐早進食；Panoquell 輔助。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "overview", sectionName: "低血壓先問哪裡壞",
    keywords: "低血壓 hypotension MAP 前負荷 收縮力 血管張力 補液 升壓藥 強心藥 麻醉",
    snippet: "血壓＝心輸出量×血管阻力：水不夠補液、幫浦沒力用 Dobutamine、水管太鬆用升壓藥；先補液再上藥。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "dopamine", sectionName: "Dopamine",
    keywords: "Dopamine 多巴胺 D1 β1 α1 腎臟劑量 renal dose CRI μg/kg/min",
    snippet: "低劑量 D1（無護腎證據）、中劑量 β1 強心、高劑量 α1 縮血管；需 CRI。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "dobutamine", sectionName: "Dobutamine",
    keywords: "Dobutamine β1 強心 正性肌力 DCM 心因性休克 貓 癲癇 受體下調 HCM",
    snippet: "β1 為主、強心多於加快心跳；犬 2–15、貓 1–5 μg/kg/min（高劑量可能癲癇）；阻塞性心臟病不用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "compare", sectionName: "怎麼選",
    keywords: "Norepinephrine Ephedrine Vasopressin Epinephrine 敗血性休克 升壓藥 選擇",
    snippet: "Dobutamine 強心、Dopamine 通用、Norepinephrine 敗血性休克首選、Ephedrine 單次 bolus。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "math", sectionName: "「1＝2」怎麼算",
    keywords: "泡藥 CRI 計算 1=2 rule of 6 6的法則 濃度 μg/kg/min mL/h 稀釋",
    snippet: "「1＝D」＝幫浦 1 mL/h 等於 D μg/kg/min；藥量 mg＝3×體重×D（50 mL）或 6×體重×D（100 mL）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "calc", sectionName: "泡藥計算機",
    keywords: "計算機 calculator 泡藥 CRI Dopamine 40 mg/mL Dobutamine 12.5 mg/mL 速率對照",
    snippet: "輸入體重、藥瓶濃度、D、總體積，算出抽藥量、稀釋液與速率對照表。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "practice", sectionName: "給藥與監測",
    keywords: "微量輸液幫浦 管路 沖管 bolus 碳酸氫鈉 外滲 血壓 心電圖 乳酸 尿量 減量",
    snippet: "CRI 管路不推藥不沖管；不和碳酸氫鈉混；每 5–10 分鐘依血壓調整；慢慢減量。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Dopamine、Dobutamine 與泡藥計算",
    url: "上群/2026-12-08_專題-Dopamine與Dobutamine泡藥計算.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "低血壓 升壓 強心 checklist",
    snippet: "三種低血壓原因對應處置、Dopamine 與 Dobutamine 差別、泡藥速算。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "overview", sectionName: "開抗生素前的四個問題",
    keywords: "抗生素 選擇 培養 藥敏 感染部位 菌種",
    snippet: "先問有沒有細菌、在哪、什麼菌、藥到得了嗎；能採樣先培養。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "cefazolin", sectionName: "Cefazolin 是什麼",
    keywords: "Cefazolin 第一代頭孢菌素 cephalosporin Cephalexin 葡萄球菌 MRSP",
    snippet: "第一代頭孢、只有 IV，打葡萄球菌與鏈球菌；口服同類為 Cephalexin；不涵蓋 Pseudomonas、MRSP。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "surgery", sectionName: "手術預防性抗生素",
    keywords: "術前 預防性抗生素 surgical prophylaxis 傷口分級 乾淨 污染 植入物 劃刀前 追加 90 分鐘 術後停藥 WSAVA",
    snippet: "乾淨手術不用（植入物、>90 分鐘例外）；劃刀前 30–60 分鐘 IV 22 mg/kg、每 90–120 分鐘追加、手術完就停。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "inpatient", sectionName: "住院動物要不要打",
    keywords: "住院 留置針 導尿管 敗血症 嗜中性球低下 發燒 小病毒",
    snippet: "有感染、敗血症、發燒合併嗜中性球低下才打；留置針、導尿管不是理由。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "wound", sectionName: "傷口要不要打",
    keywords: "傷口 清創 沖洗 咬傷 Amoxicillin-clavulanate Pasteurella 組織培養",
    snippet: "清創沖洗優先；咬傷、污染久、全身症狀、免疫抑制才給全身抗生素。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "crp", sectionName: "CRP 是什麼、為什麼會降",
    keywords: "CRP C-reactive protein C反應蛋白 急性期蛋白 IL-6 肝臟 SAA 血清類澱粉A 貓",
    snippet: "肝臟對發炎的反應、不專一、半衰期短適合追蹤；貓用 SAA；CRP 高不等於要打 Meropenem。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "meropenem", sectionName: "Meropenem 什麼時候用",
    keywords: "Meropenem carbapenem 碳青黴烯 ESBL AmpC Pseudomonas PBP 降階 de-escalation Amikacin Ampicillin Enrofloxacin SC IV 沒有口服",
    snippet: "培養證實其他藥無效才用；經驗性用於多重抗藥風險敗血症、培養回來降階；只有 IV／SC。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "table", sectionName: "院內常用抗生素速查",
    keywords: "Amoxicillin-clavulanate Cephalexin Cefovecin Convenia Enrofloxacin Marbofloxacin Doxycycline Metronidazole Clindamycin TMS Amikacin Meropenem",
    snippet: "常用抗生素的途徑、抗菌譜與注意事項速查。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：抗生素什麼時候用",
    url: "上群/2026-12-08_專題-抗生素使用時機.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "抗生素 checklist",
    snippet: "四個問題、術前 Cefazolin 原則、住院與傷口、CRP、Meropenem 保留。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "overview", sectionName: "Lasix 治什麼",
    keywords: "Lasix Furosemide 心因性肺水腫 胸水 左心衰竭 貓 胸水 心衰竭",
    snippet: "Lasix 治心因性肺水腫；胸水靠穿刺、Lasix 減緩再累積；貓左心衰竭常有胸水。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "lasix", sectionName: "Lasix 怎麼作用、怎麼給",
    keywords: "Furosemide 劑量 2 mg/kg IV CRI 1 mg/kg/h ACVIM MMVD PGE2 靜脈擴張 NSAIDs Torsemide 低血鉀 脫水 腎前性氮血症",
    snippet: "犬急性 2 mg/kg IV 可每小時重複、反應差 CRI 1 mg/kg/h；貓較敏感；副作用脫水、低血鉀。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "when", sectionName: "什麼喘該打、什麼不該",
    keywords: "喘 呼吸困難 POCUS B-lines LA:Ao 非心因性肺水腫 肺炎 心包積液 上呼吸道阻塞 貓氣喘 胸腔穿刺",
    snippet: "心因性肺水腫才打；大量胸水先抽；肺炎、上呼吸道阻塞、非心因性水腫、心包積液、貓氣喘不打；先穩定再照 X 光。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "edema", sectionName: "X 光：肺水腫",
    keywords: "肺水腫 間質型 肺泡型 air bronchogram 空氣支氣管徵 肺門周圍 perihilar 後背側 caudodorsal VHS VLAS 左心房擴大 肺靜脈擴張",
    snippet: "犬心因性水腫在肺門周圍與後背側、貓片狀；心因性看左心房擴大（VLAS ≥2.5）與肺靜脈擴張。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "effusion", sectionName: "X 光：胸水",
    keywords: "胸水 pleural effusion 胸膜裂線 fissure lines 肋膈角 VD DV 姿勢 縱膈開窗",
    snippet: "胸膜裂線、肺葉離開胸壁、肋膈角變圓；DV 心臟被蓋住、VD 看得到；抽完再照。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "fluid", sectionName: "胸水抽出來之後",
    keywords: "漏出液 修飾性漏出液 滲出液 乳糜胸 三酸甘油酯 血胸 FIP 膿胸 TP 有核細胞",
    snippet: "依 TP 與細胞數分類；心衰竭常為修飾性漏出液或乳糜（貓），乳糜胸的貓要做心臟超音波。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "monitor", sectionName: "打完之後怎麼追",
    keywords: "呼吸速率 睡眠呼吸速率 SRR BUN Creatinine 鉀 X 光追蹤",
    snippet: "每 30–60 分鐘記錄呼吸；追腎指數與鉀；回家睡眠呼吸速率持續 >30 次要回診。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：Lasix、肺水腫與胸水 X 光",
    url: "上群/2026-12-08_專題-Lasix肺水腫與胸水X光.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "喘 Lasix 肺水腫 胸水 checklist",
    snippet: "先穩定、POCUS；心因性肺水腫打 Lasix；胸水先抽；其他原因的喘不要反射性打 Lasix。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "臨床小問答",
    url: "上群/臨床小問答.html",
    section: "gi", sectionName: "消化：Buscopan、Berberine、Famotidine",
    keywords: "Buscopan Hyoscine butylbromide 丁溴東莨菪鹼 抗膽鹼 解痙 Berberine 小檗鹼 黃連素 止瀉 Famotidine H2 制酸 PPI ACVIM 胃腸保護劑 貓 溶血 hemolysis IV 推注 心律不整",
    snippet: "Buscopan 解痙（腸阻塞與 ileus 禁用）、Berberine 減少分泌型腹瀉、Famotidine H2 制酸（弱於 PPI、會耐受、IV 要慢）；貓 IV 溶血只有零星報告、研究未證實。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "臨床小問答",
    url: "上群/臨床小問答.html",
    section: "neuro", sectionName: "神經、骨科與復健：Pentosan、玻尿酸與雷射",
    keywords: "Pentosan polysulfate Cartrophen DMOAD 玻尿酸 hyaluronic acid 關節內注射 皮下注射 SC 骨關節炎 OA 雷射 PBM Adequan",
    snippet: "Pentosan 為皮下注射 DMOAD（凝血異常與手術前後勿用），玻尿酸主要打關節內；雷射處理疼痛發炎；證據有限，不能取代止痛藥與減重。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "臨床小問答",
    url: "上群/臨床小問答.html",
    section: "drug", sectionName: "藥物與工具：Acetylcysteine",
    keywords: "Acetylcysteine NAC 乙醯半胱胺酸 麩胱甘肽 glutathione Acetaminophen 普拿疼 NAPQI 變性血紅素血症 貓 噴霧 化痰 雙硫鍵 支氣管收縮",
    snippet: "NAC 補充麩胱甘肽中和 NAPQI（乙醯胺酚中毒）；噴霧時 -SH 切斷黏液雙硫鍵化痰，可能誘發支氣管收縮。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "臨床小問答",
    url: "上群/臨床小問答.html",
    section: "drug", sectionName: "藥物與工具：PPN 配製順序",
    keywords: "PPN TPN 腸外營養 配製順序 胺基酸 脂肪 葡萄糖 脂肪栓塞 破乳 LRS NaCl 黃色油滴 羊",
    snippet: "胺基酸 → 脂肪 → 葡萄糖；脂肪碰到濃葡萄糖會破乳、脂肪栓塞；稀釋不用 LRS、黃色油滴丟掉。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "overview", sectionName: "CHOP 的全貌",
    keywords: "CHOP 淋巴瘤 lymphoma Cyclophosphamide Doxorubicin Vincristine Prednisolone 完全緩解 CR 存活期 化療",
    snippet: "四個機轉不同、毒性不重疊的藥輪流打，目標是緩解與有品質的存活，不是治癒；B 細胞中位存活期約 12–14 個月、T 細胞約 6–7 個月。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "before", sectionName: "開始前：診斷與分期",
    keywords: "FNA 免疫分型 flow cytometry PARR B細胞 T細胞 WHO 分期 分亞期 substage 高血鈣 MDR1 ABCB1 心臟超音波 先給類固醇",
    snippet: "確診與分型前不給類固醇；WHO 分期 I–V 與分亞期 a/b；游離鈣、胸 X 光、腹部超音波、MDR1、心臟評估。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "drugs", sectionName: "四個藥逐一看",
    keywords: "Vincristine 0.5–0.7 mg/m2 Cyclophosphamide 250 mg/m2 Furosemide Doxorubicin 30 mg/m2 1 mg/kg Prednisolone L-Asparaginase 發泡性 vesicant 外滲 BSA",
    snippet: "各藥劑量途徑、主要毒性與給藥要點；Vincristine 與 Doxorubicin 只能 IV、外滲壞死。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "protocol", sectionName: "犬 CHOP 方案",
    keywords: "UW-Madison CHOP-19 UW-25 週次 維持期 maintenance",
    snippet: "4 週一循環共 4 循環，第 5、10、15 週休息；第 19 週完全緩解就停藥，不做維持。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "visit", sectionName: "每次化療回診怎麼做",
    keywords: "CBC ANC 嗜中性球 血小板 門檻 暫緩化療 febrile neutropenia nadir 衛教 排泄物 手套 禁食",
    snippet: "ANC >1500 照打、750–1500 暫緩回家、<750 或 PLT <50000 暫緩複驗、發燒＋低 ANC 住院；nadir 7–10 天。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "adverse", sectionName: "副作用與處理",
    keywords: "嘔吐 腹瀉 Smectite Loperamide 嗜中性球低下 出血性膀胱炎 acrolein Chlorambucil 心毒性 累積劑量 Dexrazoxane 便秘 外滲 掉毛",
    snippet: "各副作用的主要兇手與處理；出血性膀胱炎停 Cyclophosphamide 改 Chlorambucil；Doxorubicin 累積劑量上限約 180 mg/m²。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "after", sectionName: "做完之後：追蹤與維持",
    keywords: "節拍化療 metronomic Cyclophosphamide 低劑量 血管新生 Treg 維持 追蹤 淋巴結",
    snippet: "完全緩解後停藥每月追蹤；節拍化療在犬淋巴瘤證據不多，多作緩和選項。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "rescue", sectionName: "復發後的救援",
    keywords: "復發 relapse 再誘導 re-induction 救援 rescue LOPP Lomustine CCNU Rabacfosadine Tanovea DMAC L-Asparaginase Verdinexor Laverdia",
    snippet: "停藥後才復發用原方案再誘導；治療中復發換救援方案（LOPP 反應率約 52–61%、Lomustine 約 30%）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "cat", sectionName: "貓哪裡不一樣",
    keywords: "貓 淋巴瘤 COP 腸道小細胞 Chlorambucil 縱膈 FeLV 鼻腔 放射治療 腎臟 Cytarabine Doxorubicin 腎毒性 Prednisone 禁用 Cisplatin 5-FU",
    snippet: "先分型：腸道小細胞用 Chlorambucil＋Prednisolone；COP 不劣於 CHOP；Doxorubicin 1 mg/kg、注意腎毒性。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "case", sectionName: "控巴實際走過的療程",
    keywords: "控巴 大細胞淋巴瘤 stage IV 血小板低下 血便 肺炎 出血性膀胱炎 節拍化療 病例",
    snippet: "院內病例對照：療程多次延後（血便、肺炎），後改節拍化療長期控制近 3 年；列出待確認事項。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓淋巴瘤 CHOP 化療",
    url: "上群/2026-12-08_專題-淋巴瘤CHOP化療.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "淋巴瘤 化療 checklist 流程",
    snippet: "確診分型前不給類固醇；每次化療重算 BSA、量淋巴結、看 CBC 門檻；貓先分型；復發依時間點選再誘導或救援。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "claims", sectionName: "討論的三個說法",
    keywords: "IBD 發炎性腸病 免疫 感染 Metronidazole Doxycycline Doxy MMP 免疫抑制 抗生素 Tylosin",
    snippet: "IBD 是對正常菌與食物抗原的免疫失調，不是單純感染；飲食試驗是被漏掉的一步；Doxy 抗發炎作用屬皮膚科，無 IBD 證據。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "what", sectionName: "IBD 是什麼、怎麼分類",
    keywords: "慢性腸病 CIE chronic inflammatory enteropathy FRE ARE IRE NRE PLE 蛋白質流失性腸病 dysbiosis 菌相失衡",
    snippet: "依治療反應分 FRE（50–65%）、ARE（爭議中）、IRE、NRE；PLE 屬嚴重群。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "dx", sectionName: "診斷：排除→試驗→切片",
    keywords: "IBD 診斷 小腸 大腸 腹瀉 Giardia Fenbendazole cobalamin B12 folate TLI EPI cortisol Addison 超音波 內視鏡 切片 小細胞淋巴瘤 PARR IHC 肉芽腫性結腸炎 Boxer",
    snippet: "排除寄生蟲、腸外疾病、測 B12、超音波 → 嚴格飲食試驗 → 無效或有警訊切片；貓要以 IHC／PARR 區分小細胞淋巴瘤。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "tx", sectionName: "治療：每類藥的位置",
    keywords: "Prednisolone Budesonide Cyclosporine Azathioprine Chlorambucil Tylosin Metronidazole 益生菌 FMT 糞便移植 Cobalamin Clopidogrel",
    snippet: "飲食第一線；IRE 用 prednisolone，不足加其他免疫抑制劑（貓禁 Azathioprine）；抗生素不建議常規使用；B12 低要補。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "doxy", sectionName: "免疫抑制 vs 免疫調節：Doxy",
    keywords: "Doxycycline Doxy Tetracycline Niacinamide 免疫調節 免疫抑制 MMP 基質金屬蛋白酶 嗜中性球 DLE 盤狀紅斑性狼瘡 角膜融解 melting ulcer 牙周 食道狹窄 Cyclosporine",
    snippet: "Doxy 是免疫調節不是免疫抑制：抑制 MMP 與嗜中性球，用在 DLE 等皮膚病、角膜融解、牙周；對淋巴球作用弱、無 IBD 證據、仍會打亂菌相。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "metro", sectionName: "Metronidazole：本來要做什麼、為什麼不該吃一年",
    keywords: "Metronidazole 厭氧菌 原蟲 Giardia 前驅藥 膿瘍 肝性腦病 HE Helicobacter 急性腹瀉 ENOVAT 長期 神經毒性 眼球震顫 運動失調 前庭 菌相 Pilla 抗藥性",
    snippet: "只殺厭氧菌與原蟲：Giardia、厭氧菌感染、肝性腦病、Helicobacter；ENOVAT 2024 輕中度急性腹瀉不建議抗生素；IBD 長期吃停藥就復發，注意神經毒性與菌相破壞。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓 IBD 診斷與治療",
    url: "上群/2026-12-08_專題-犬貓IBD診斷與治療.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "慢性腹瀉 IBD 流程 checklist",
    snippet: "慢性腸道症狀 ≥3 週：排除→飲食試驗→切片→免疫抑制；看到長期抗生素先問有沒有診斷。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急診呼吸窘迫犬：為什麼先打 Dexa",
    url: "上群/2026-12-08_急診呼吸窘迫犬-為什麼先打Dexa.html",
    section: "case", sectionName: "這隻狗當下怎麼想",
    keywords: "倒打噴嚏 reverse sneezing 發紺 cyanosis 上呼吸道阻塞 upper airway obstruction BOAS 氣管塌陷 喉麻痺 喉水腫 氧氣房 鎮靜 Butorphanol Acepromazine 降溫 插管 CHF 喘鳴 stridor",
    snippet: "舌頭發紫就不是單純倒打噴嚏；上呼吸道阻塞會惡性循環，氧氣、鎮靜、Dexa、降溫各打斷一環；先用呼吸型態與聽診排除心臟。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急診呼吸窘迫犬：為什麼先打 Dexa",
    url: "上群/2026-12-08_急診呼吸窘迫犬-為什麼先打Dexa.html",
    section: "why", sectionName: "為什麼是 Dexa",
    keywords: "Dexamethasone Dexa Dex SP sodium phosphate 效價 長效 保鈉 prednisolone 類固醇 糖皮質素",
    snippet: "Dex SP 可 IV、效價約 prednisolone 6–7 倍、幾乎不保鈉、長效 36–72 h；消炎需數小時才見效。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急診呼吸窘迫犬：為什麼先打 Dexa",
    url: "上群/2026-12-08_急診呼吸窘迫犬-為什麼先打Dexa.html",
    section: "uses", sectionName: "Dexa 用在哪些情境",
    keywords: "Dexamethasone 適應症 喉水腫 Addison 腎上腺皮質功能低下 ACTH 刺激試驗 貓氣喘 過敏性休克 anaphylaxis IMHA ITP 腦水腫 MUO LDDST",
    snippet: "上呼吸道水腫、Addisonian 危象（不干擾 cortisol 檢驗）、貓氣喘、過敏輔助（Epinephrine 先）、免疫介導疾病、腦水腫、LDDST。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急診呼吸窘迫犬：為什麼先打 Dexa",
    url: "上群/2026-12-08_急診呼吸窘迫犬-為什麼先打Dexa.html",
    section: "caution", sectionName: "打之前先停一下",
    keywords: "類固醇 禁忌 注意 CHF 貓 淋巴瘤 採樣 NSAIDs 潰瘍 糖尿病 黴菌感染 角膜潰瘍 懷孕 頭部外傷 脊髓損傷",
    snippet: "貓易誘發 CHF、淋巴瘤先採樣、不併用 NSAIDs；頭部外傷與脊髓損傷不建議常規給類固醇。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急診呼吸窘迫犬：為什麼先打 Dexa",
    url: "上群/2026-12-08_急診呼吸窘迫犬-為什麼先打Dexa.html",
    section: "takeaway", sectionName: "以後看到這樣",
    keywords: "呼吸窘迫 急診 流程 發紺 給氧 Dexa checklist",
    snippet: "給氧少碰 → 聽吸氣或呼氣 → 上呼吸道就氧氣＋鎮靜＋Dexa＋降溫，不行插管；打 Dexa 前確認心臟、NSAIDs、淋巴結採樣。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "abstract", sectionName: "核心結論",
    keywords: "Hana PCV HCT DPO Darbepoetin 貧血 SUB 輸尿管阻塞",
    snippet: "PCV一天掉6點是抽血時間差造成的稀釋假象非真貧血惡化；9/21當下就不該給DPO（給藥前RETIC已153.7）；不建議繼續給藥。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "basics", sectionName: "基礎知識：EPO／DPO／鐵劑",
    keywords: "EPO Erythropoietin 紅血球生成素 DPO Darbepoetin alfa 鐵劑 功能性缺鐵 CHr 腎性貧血",
    snippet: "EPO是腎臟發的造血訊號，DPO是人工補訊號，鐵劑是造血原料；三者處理不同層級問題，Hana骨髓從未缺訊號故DPO指徵不成立。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "dilution", sectionName: "關鍵發現：抽血時間決定數字",
    keywords: "稀釋 dilution 血容積計算 抽血時間 輸液速率 TP Alb",
    snippet: "血容積計算預期HCT與實測幾乎吻合；RBC/HCT/RETIC三項同步下降是稀釋而非出血溶血的指紋。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "regenerative", sectionName: "再生性貧血怎麼判斷",
    keywords: "RETIC reticulocyte 絕對值 MCV RDW CHr 貓 再生性貧血分級",
    snippet: "RETIC看絕對值不看百分比；貓的aggregate reticulocyte分級表；MCV/RDW上升+CHr正常=典型再生性型態。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "dpotiming", sectionName: "DPO：適應症與時間尺度",
    keywords: "DPO Darbepoetin 腎性貧血 EPO缺乏 高血壓 PRCA 治療時間尺度",
    snippet: "DPO給藥到RETIC反應需3-7天、PCV上升需2-4週，時間軸對不上；風險為高血壓與PRCA。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "differential", sectionName: "急性PCV下降鑑別流程",
    keywords: "PCV下降鑑別 稀釋 出血 溶血 TP Albumin 貓輸血觸發點",
    snippet: "急性PCV下降三個機轉鑑別表；關鍵是TP/Albumin不是CBC；貓輸血觸發點PCV<15-18%或有症狀。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "retrospective", sectionName: "回顧：9/21 決策複盤",
    keywords: "決策複盤 retrospective RETIC 153.7 時間尺度 EPO缺乏 鑑別診斷順序",
    snippet: "9/21當下已有4個訊號指向不該給DPO：給藥前RETIC已153.7、時間尺度不符、EPO缺乏機轉不成立、未先排除稀釋。問題是順序錯了不是選錯藥。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "decision", sectionName: "9/23 決策",
    keywords: "DPO停用 鐵劑繼續 臨床決策 行動項目",
    snippet: "整合分析後決定：DPO不繼續（PCV已達標、時間軸對不上、風險反轉），鐵劑因加速造血消耗繼續給予。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "Hana：PCV 判讀與 DPO 決策",
    url: "上群/2026-09-24_Hana-PCV判讀與DPO決策.html",
    section: "lessons", sectionName: "學習重點",
    keywords: "複習 重點整理 PCV HCT 濃度 稀釋 臨床推理",
    snippet: "六點總複習：PCV是濃度非總量、數字先驗證再反應、處置時間尺度對齊、固定抽血時段、PCV配TP、RETIC看絕對值。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 腎上腺素性藥物 α受體 β受體 兒茶酚胺",
    snippet: "七個臨床重點：受體訊息傳遞方向、Xylazine物種受體差異、Epinephrine雙相效應、Dopamine劑量切換、Clenbuterol食安、逆轉劑邏輯、β-blocker心臟選擇性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "receptors", sectionName: "腎上腺素性受體與訊息傳遞",
    keywords: "α1 α2 β1 β2 β3 Gq Gi Gs 突觸前自體受體 presynaptic",
    snippet: "α1偶聯Gq、α2偶聯Gi/o（含突觸前負回饋）、β1/β2/β3皆偶聯Gs；α2受體雙重身分：突觸前負回饋與多重生理效應。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "catecholaminepk", sectionName: "兒茶酚胺生合成與代謝",
    keywords: "Dopamine Norepinephrine Epinephrine 生合成 MAO COMT 再回收 reuptake Cocaine",
    snippet: "生合成路徑Dopamine→NE→Epi；去活化機轉：突觸前再回收（MAO代謝87%）、效應細胞攝取、肝腎代謝；口服兒茶酚胺無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "speciesvariation", sectionName: "物種藥效差異",
    keywords: "Xylazine α2D α2A 反芻動物 Morphine貓犬劑量差異",
    snippet: "反芻動物α2D受體、非反芻動物α2A受體，Xylazine對α2D親和力較高故牛鎮靜效果更強。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "catecholamines", sectionName: "內生性兒茶酚胺",
    keywords: "Epinephrine Norepinephrine Dopamine 過敏性休克 心肺復甦 敗血性休克 D1受體",
    snippet: "Epinephrine劑量依賴雙相效應；NE不適用多數休克；Dopamine低劑量D1血管舒張、高劑量α+β1血管收縮。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "syntheticagonists", sectionName: "合成擬交感神經藥物",
    keywords: "Isoproterenol Phenylephrine Dobutamine Ephedrine PPA 尿失禁 氣喘",
    snippet: "Isoproterenol非選擇性β；Phenylephrine氣體麻醉升壓首選；Dobutamine短期心衰竭；PPA犬貓尿失禁最常用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "betaagonistfood", sectionName: "β-Agonist 食品安全議題",
    keywords: "Terbutaline Albuterol Clenbuterol 克崙特羅 Isoxsuprine Ractopamine Zilpaterol 瘦肉精 西班牙食物中毒",
    snippet: "Clenbuterol代謝緩慢易殘留，1992西班牙113例食物中毒；Ractopamine/Zilpaterol合法體組成改變劑有停藥期規範。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "alphablockers", sectionName: "α-受體阻斷劑",
    keywords: "Phenoxybenzamine Prazosin Phentolamine Yohimbine Tolazoline Atipamezole 逆轉α2agonist",
    snippet: "α1-blocker（Phenoxybenzamine/Prazosin/Phentolamine）降周邊阻力；α2-blocker逆轉α2 agonist鎮定劑效果。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "betablockers", sectionName: "β-受體阻斷劑",
    keywords: "Propranolol Metoprolol Atenolol Esmolol Sotalol Carvedilol 心臟選擇性 氣喘禁忌",
    snippet: "非選擇性（Propranolol）氣喘禁忌；β1選擇性（Metoprolol/Atenolol/Esmolol）較安全；貓心搏過速首選β-blocker。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 腎上腺素性藥物 國考",
    snippet: "七點總複習：受體訊息傳遞、Xylazine物種差異、Epi/Dopamine劑量效應、β-agonist食安、α2拮抗劑逆轉、β-blocker選擇性、停藥反彈。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎上腺素性藥物",
    url: "大三/獸醫藥理學/腎上腺素性藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 腎上腺素性藥物",
    snippet: "涵蓋Xylazine物種差異、Clenbuterol食安、β-blocker選擇性、逆轉劑選用的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 強心配糖體 Digoxin Cardiac Glycoside CHF",
    snippet: "七個重點：CHF代償惡性循環、Digoxin抑制Na/K-ATPase機轉、正性肌力與心律不整雙面刃、低血鉀增毒性、貓敏感、Digibind劑量單位、Pimobendan取代地位。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "cardiacfunction", sectionName: "心臟功能與CHF病理生理",
    keywords: "CO HR SV Preload Afterload Frank-Starling CHF 代償機轉 惡性循環",
    snippet: "CO=HR×SV，SV由preload/afterload/inotropy決定；CHF代償機轉（SNS/RAS活化、水鈉滯留）長期反而加速心臟衰竭。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "digoxinmechanism", sectionName: "Digoxin：機轉與藥理效果",
    keywords: "Digoxin Na K ATPase 正性肌力 SA node AV node 電生理",
    snippet: "抑制Na⁺/K⁺-ATPase→細胞內Ca²⁺↑→正性肌力；同時心率↓、AV傳導↓；自主性上升致心律不整風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "digoxinpk", sectionName: "Digoxin：藥動學與給藥",
    keywords: "Digoxin Digitoxin Ouabain 藥動學比較 治療濃度 給藥劑量 貓維持劑量",
    snippet: "Digoxin治療窗0.8-2.0 ng/mL；貓維持劑量0.004-0.005 mg/kg/12h口服；負荷劑量IV或口服為優先。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "digoxintoxicity", sectionName: "副作用與中毒處置",
    keywords: "Digoxin中毒 低血鉀 Digibind Digoxin Immune FAB 38mg 500微克",
    snippet: "低血鉀增加中毒風險；GI症狀為最早徵象；Digibind 38mg中和500微克（非奈克）Digoxin，教科書核對修正單位。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "otherinotropes", sectionName: "其他正性肌力藥物",
    keywords: "Dobutamine Dopamine Amrinone Milrinone Pimobendan PDE III inodilator",
    snippet: "Dobutamine/Dopamine皆IV短期用；PDE III抑制劑（Pimobendan口服0.25mg/kg BID）已大幅取代Digoxin成犬CHF首選。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "shock", sectionName: "休克分類與用藥",
    keywords: "休克分類 低血容性 心因性 過敏性 敗血性 Sildenafil 肺高血壓",
    snippet: "五類休克對應不同用藥邏輯：低血容IV輸液、心因性正性肌力藥、過敏性Epinephrine、敗血性Norepinephrine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 強心配糖體 Digoxin Pimobendan 國考",
    snippet: "七點總複習：CO公式、Digoxin機轉雙面性、治療窗與貓劑量、中毒處置流程、其他正性肌力藥、Pimobendan地位、休克分類用藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "強心配糖體",
    url: "大三/獸醫藥理學/強心配糖體.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 強心配糖體 Digoxin",
    snippet: "涵蓋Digoxin機轉、低血鉀交互作用、Digibind劑量換算、Pimobendan取代邏輯的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 X光 radiology X-ray 光電效應 對比度 二維限制 投照 擺位",
    snippet: "八個臨床與國考重點：X光管mA/kVp/mAs、光電效應與Z³/1/E³比例關係、準直儀、對比度四因子、二維影像五限制、投照命名、標準擺位重要性。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "production", sectionName: "X光的產生",
    keywords: "X光管 X-ray tube 鎢靶 tungsten target 熱陰極燈絲 hot cathode filament mA mAs kVp 旋轉陽極 kVp mA 差別 光子能量 keV 電子加速 考試陷阱 讀書補充Note",
    snippet: "高速電子撞擊鎢靶產生X光；mA決定電子數量、kVp決定X光能量、mAs為X光管實際輸出總輻射量。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "interaction", sectionName: "輻射與物質的交互作用",
    keywords: "光電效應 photoelectric effect absorption 原子序 atomic number 光子能量 photon energy Z3 radiopacity radiolucency radiopaque radiolucent 不透射線性 光電效應 為什麼 kVp 越高 穿透 對比下降 閾值 吸收邊緣 absorption edge 讀書補充Note",
    snippet: "光電效應是形成影像的主要機轉，吸收量與原子序三次方成正比、與光子能量三次方成反比，kVp越高對比度越低。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "basics", sectionName: "攝影基本概念",
    keywords: "準直儀 collimator collimation 底片黑化度 film blackness opacity 鹵化銀 silver halide fogging",
    snippet: "準直儀限制主要射束範圍避免非必要輻射；底片黑化程度與到達底片的X光數量直接相關，mAs與kVp皆影響曝光量。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "contrast", sectionName: "影響對比度的因素",
    keywords: "對比度 radiographic contrast 物理密度 physical density 原子序 厚度 thickness kVp mAs 軟組織不透光度 soft-tissue radiopacity 胸腔攝影 動作模糊 motion blur",
    snippet: "對比度取決於物理密度、原子序、厚度、X光能量四因子；胸腔攝影宜高kVp呈現肺血管細節、低mAs縮短曝光時間避免呼吸心跳造成動作模糊。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "twodim", sectionName: "二維影像的先天限制",
    keywords: "放大 magnification 變形 distortion 不熟悉的影像 unfamiliar image 失去深度感 depth perception 疊加訊號 summation sign 輪廓消失效應 silhouette effect border effacement 吸飽氣 full inspiration 塌陷肺泡 atelectatic",
    snippet: "二維影像五限制：放大變形、不熟悉的影像、失去深度感、疊加訊號（正向/負向）、輪廓消失效應；拍胸腔須吸飽氣，否則塌陷肺泡會掩蓋病灶邊界。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "projections", sectionName: "攝影投照與擺位",
    keywords: "投照 projection DV VD dorsoventral ventrodorsal craniocaudal caudocranial 外側位 lateral 標準擺位 standard position 解剖學方位術語 rostral caudal dorsal ventral palmar plantar 依賴側 non-dependent 右側躺 左側肺葉",
    snippet: "投照方向依X光進出方向命名：DV腹側臥/VD背側臥、CrCd/CdCr、外側位依躺臥側命名；標準擺位不正會使脊椎偏移、心臟輪廓失真；想看左肺要右側躺（非依賴側較不塌陷）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "procedure", sectionName: "攝影流程",
    keywords: "攝影流程 procedure 病患保定 restraint 化學保定 機械式保定 干擾物 重疊 overlap",
    snippet: "選定部位→至少兩個互相垂直投照方向→減少外部物體與病患自身構造重疊→標準擺位→有效保定→X光曝光設定。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 X光學基礎 radiology 國考",
    snippet: "七點總複習：X光管機轉、光電效應比例關係、準直儀與底片黑化、對比度四因子、二維五限制、投照命名、標準擺位重要性。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "X光學基礎",
    url: "大四上/獸醫臨床及影像診斷學/week03_X光學基礎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 X光學基礎 radiology",
    snippet: "涵蓋kVp與對比度關係、軟組織不透光度、疊加訊號、雙投照方向必要性的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 CT MRI computed tomography magnetic resonance imaging",
    snippet: "九個臨床與國考重點：CT/MRI構造別顯影能力差異、切面自由度、Hounsfield unit、窗寬窗位、顯影劑腎毒性、MRI磁場安全禁忌、脈衝序列邏輯、有意義病灶vs偶然發現。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "overview", sectionName: "CT 與 MRI 的差異",
    keywords: "CT vs MRI 構造 骨骼 軟組織 腦部 胸腔 影像切面 sagittal transverse dorsal reconstruction",
    snippet: "CT對骨骼/胸腔最強，MRI對腦部/肌肉最強，MRI幾乎不能用於肺部；CT僅直接取橫切面其餘靠重組，MRI任何切面皆可直接掃描。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "ctphysics", sectionName: "CT 成像原理與機型",
    keywords: "CT掃描原理 X光管 偵測器 gantry 單切CT 螺旋CT 多切CT single slice spiral helical multislice",
    snippet: "X光源與偵測器繞病患旋轉取得投影資料，電腦重建影像；CT機型分單切、螺旋、多切三種，多切螺旋CT是現代主流。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "hounsfield", sectionName: "Hounsfield Unit 與窗寬窗位",
    keywords: "Hounsfield unit HU CT number 矩陣 pixel voxel windowing window level width WL WW 骨窗 軟組織窗 肺窗 人眼灰階 肝臟胃壁",
    snippet: "HU以水為0基準，骨骼+1000、空氣-1000；人眼分辨不出2000級灰階，windowing把細微HU差異拉開成看得出來的對比，如肝臟與胃壁HU相近可靠調窗區分。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "reconstruction", sectionName: "影像重組",
    keywords: "影像重組 image reconstruction 矢狀面重組 3D立體重建 volume rendering",
    snippet: "橫切面資料可重組出矢狀面/背側面影像與3D立體重建，多切薄層掃描使重組影像更平滑，常用於術前規劃。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "contrast", sectionName: "顯影劑與腎毒性",
    keywords: "碘顯影劑 iodinated contrast media 顯影強化 enhancement 血腦屏障 CT angiography CT urography 腎毒性 nephrotoxicity 顯影劑不良反應 ring enhancement 脾梗塞 腎梗塞 椎間盤炎 骨髓炎",
    snippet: "IV碘顯影劑找兩種異常：不該顯影卻顯影（如BBB破壞、椎間盤炎、骨髓炎）、該顯影卻不顯影（如脾梗塞、腎梗塞、腫瘤壞死呈環狀強化）；經腎絲球過濾排除須注意腎毒性。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "ctartifacts", sectionName: "CT 偽像",
    keywords: "CT偽像 CT artifacts 動作偽像 motion 射束硬化 beam hardening 部分容積效應 partial volume averaging",
    snippet: "CT常見偽像四類：動作偽像、射束硬化偽像、部分容積效應、其他，皆與掃描技術及病患配合度相關。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "mriphysics", sectionName: "MRI 物理基礎",
    keywords: "氫質子 hydrogen proton 磁場 magnetic field M0 tesla 磁場強度 high field low field",
    snippet: "氫質子帶正電荷且自旋產生磁場，無外加磁場時方向隨機排列淨磁化M0=0；臨床磁場0.5-3T，高磁場1-3T多數人醫院使用。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "mrisafety", sectionName: "MRI 安全性",
    keywords: "MRI安全 飛彈效應 missile effect 金屬物體 心臟節律器 pacemaker 金屬植入物 影像扭曲 distortion",
    snippet: "磁場對金屬物體是絕對禁忌，飛彈效應可致嚴重傷亡；心臟節律器/金屬植入物/項圈/監測設備禁止進入磁場室；金屬也致局部影像扭曲。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "pulsesequences", sectionName: "常見脈衝序列",
    keywords: "T1W T2W FLAIR GE gradient echo SWI susceptibility weighted STIR short T1 inversion recovery 脂肪抑制 fat signal suppression 反轉回復 null point 零點 TI inversion time 化學脂肪飽和 chemical fat saturation 淋巴瘤 lymphoma 骨髓病灶 Gadolinium 顯影劑 signal void T1W T2W 是什麼 T1 T2 弛緩 relaxation TR TE 加權 weighted 怎麼分辨 腦脊髓液 讀書補充Note",
    snippet: "T1W解剖佳、T2W病灶敏感；FLAIR消除純液體訊號；GE/SWI對磁化率敏感呈訊號流失（出血/鈣化/金屬）；STIR用180°反轉脈衝使脂肪Mz在TI時通過零點訊號歸零，凸顯骨髓病灶/淋巴瘤等富含水分的病灶。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "practical", sectionName: "臨床操作與判讀要點",
    keywords: "MRI擺位 coil 線圈 有意義病灶 偶然發現 incidental findings",
    snippet: "感興趣部位應靠近線圈中心且擺位端正；判讀須區分有意義病灶與偶然發現，結合病史與神經學定位綜合判斷。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 CT MRI 國考",
    snippet: "八點總複習：CT/MRI構造選擇、HU與窗寬窗位、影像重組與顯影劑、CT偽像、MRI物理與安全、脈衝序列、擺位與判讀思維。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 4, weekTitle: "CT與MRI原理",
    url: "大四上/獸醫臨床及影像診斷學/week04_CT與MRI原理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 CT MRI",
    snippet: "涵蓋構造選擇邏輯、窗寬窗位應用、MRI磁場安全性、脈衝序列辨識的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "脊椎影像 spine imaging A SPINE 系統性判讀 神經學檢查 病灶定位 significant insignificant",
    snippet: "影像工具選擇思路、脊椎攝影技術、A SPINE系統性判讀架構、依異常特徵分類的鑑別診斷、常見脊椎疾病影像特徵整理。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "approach", sectionName: "影像工具選擇",
    keywords: "影像工具選擇 which one to choose radiography myelography CT MRI 神經學檢查 病灶定位 imaging is not everything significant insignificant",
    snippet: "神經學檢查定位病灶先於選擇影像工具；CNS本體（腦、脊髓）靠MRI/CT，脊椎周邊構造靠X光；imaging不能取代神經學定位。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "technique", sectionName: "脊椎攝影技術與擺位",
    keywords: "脊椎攝影技術 擺位 positioning restraint 投照方向 projection lateral VD 減少疊加結構 攝影中心 center 頸椎 胸椎 腰椎 脊髓節段 椎體編號 spinal cord segment 頸膨大 腰膨大 馬尾 cauda equina 脊神經出口",
    snippet: "脊椎節區解剖總覽、良好攝影五要素、病患擺位、標準投照方向、減少疊加結構技巧、脊髓節段與椎體編號對照（L4–S3 節段位於 L3–L5 椎體）、各區域攝影中心對照表。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "interpretation", sectionName: "系統性判讀與鑑別診斷",
    keywords: "A SPINE alignment soft tissues processes interior nerves exterior 鑑別診斷 排列 形狀 密度 椎間孔 椎間盤空間 VITAMIN D DAMNIT V",
    snippet: "A SPINE判讀口訣；依排列、形狀、椎體密度、椎間孔大小與密度、椎間盤寬度與密度六個維度分類的鑑別診斷表。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "diseases", sectionName: "常見脊椎疾病影像特徵",
    keywords: "先天性脊椎異常 congenital transitional vertebrae block vertebra hemivertebrae butterfly vertebra spina bifida 寰樞椎不穩定 atlantoaxial instability subluxation neutral flexion extension dens 齒突 脊椎黏連性關節病 spondylosis deformans 椎間盤感染 discospondylitis 病程追蹤 1st visit 4th week 10th week 脊椎腫瘤 neoplasia 創傷 trauma fracture luxation L4-5 subluxation CT spinal fracture L2 L3 退化性椎間盤突出 IVDD ANNPE 急性非壓迫性髓核突出",
    snippet: "先天性異常、寰樞椎不穩定（中立/屈曲/伸展位比較）、脊椎黏連性關節病、椎間盤感染（含病程追蹤案例）、脊椎腫瘤、創傷（含CT確認椎管內碎骨片案例）、退化性IVDD vs. ANNPE比較表。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 脊椎影像 A SPINE 鑑別診斷 discospondylitis ANNPE",
    snippet: "七點總複習：神經學定位、攝影技術、A SPINE、六維度鑑別診斷、discospondylitis、脊椎腫瘤、退化性IVDD vs. ANNPE。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像判讀",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像判讀.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 脊椎 discospondylitis ANNPE",
    snippet: "涵蓋影像工具選擇、A SPINE、鑑別診斷分類、discospondylitis與ANNPE辨識的練習題（共5題，含1題臨床情境整合題）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "abstract", sectionName: "使用說明",
    keywords: "脊椎影像解剖圖譜 atlas radiographic anatomy 標記辨識 小考",
    snippet: "犬脊椎X光片標準投照上的解剖標記圖譜使用說明，供圖譜標記小考複習使用。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "cervical", sectionName: "頸椎 C1–C6 外側位",
    keywords: "頸椎 cervical C1 寰椎 atlas C2 樞椎 axis 關節突關節 articular process joint 椎間孔 intervertebral foramen 椎間盤空間 棘突 spinous process",
    snippet: "C1–C6頸椎外側位標記圖，含寰樞椎區、中頸椎區標記，以及C4-C5 CT 3D重組立體參考。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "thoracic", sectionName: "頸胸交界至前胸椎 C7–T10 外側位",
    keywords: "胸椎 thoracic C7 T1 肩胛骨 scapula 棘突 spinous process 椎間孔 椎間盤空間 辨識技巧 計數",
    snippet: "C7–T10頸胸交界至前胸椎外側位標記圖，含肩胛棘重疊區辨識技巧與胸椎計數方法。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "lumbar", sectionName: "腰椎與腰薦交界 L2–L7 外側位",
    keywords: "腰椎 lumbar 副突 accessory process 橫突 transverse process 關節突關節 椎間孔 髂骨嵴 iliac crest CT 3D重組",
    snippet: "L2–L7腰椎與腰薦交界外側位標記圖，含副突與橫突辨識技巧，以及胸腰椎CT 3D重組立體參考。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "sacrum", sectionName: "腰薦交界／薦椎：外側位與VD",
    keywords: "腰薦 lumbosacral 薦椎 sacrum 外側位 lateral VD S1 S2 S3 薦骨翼 wing of sacrum 髂薦關節 iliosacral junction 薦孔 sacral foramen 陰莖骨 os penis 椎間孔疊加",
    snippet: "腰薦交界／薦椎外側位與VD投照標記圖，外側位含S1-S3分節與薦骨翼疊加L7-S1椎間孔，VD含薦骨翼、髂薦關節、薦孔辨識。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "ct3d", sectionName: "CT 3D 重組參考",
    keywords: "CT 3D重組 立體參考 關節突關節 椎間孔 副突",
    snippet: "CT 3D重組影像總覽，輔助理解平面X光片上容易疊加混淆的立體構造。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 3, weekTitle: "脊椎影像解剖圖譜",
    url: "大四上/獸醫臨床及影像診斷學/week03_脊椎影像解剖圖譜.html",
    section: "checklist", sectionName: "小考前自我檢核",
    keywords: "小考 自我檢核 複習 checklist",
    snippet: "小考前自我檢核清單，逐項確認頸椎、關節突關節、椎間孔、副突、腰薦交界等標記是否都能獨立指認。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "Atlas of Normal Radiographic Anatomy Thrall Robertson 正常影像解剖 fakeout 判讀陷阱 正常變異",
    snippet: "原文教科書第3章脊椎整理，核心是「正常長什麼樣」與常見容易誤判為病灶的正常解剖變異（fakeouts）。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "general", sectionName: "攝影原則與椎骨基本構造",
    keywords: "脊椎攝影原則 泡棉墊 positioning pad X光束發散 beam divergence 多中心點 椎骨基本構造 椎體 body 橫突 transverse process 椎弓根 pedicle 椎板 lamina 棘突 spinous process 關節突關節 articular process joint 顱側關節突 cranial articular process 尾側關節突 caudal articular process 副突 accessory process 椎間孔 intervertebral foramen 椎管 vertebral canal 椎間盤 intervertebral disc 椎體骨骺 physis 橫突孔 transverse foramen 肋骨關節面 costal fovea 薦骨翼 wing of sacrum 薦孔 sacral foramen 脈弓骨 hemal arch 五節區比較 示意圖",
    snippet: "脊椎攝影擺位原則與椎骨共同基本構造標記；自製示意圖：椎間孔如何形成、頸胸腰薦尾五節區Process與Foramen比較。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "cervical", sectionName: "頸椎",
    keywords: "頸椎 cervical spine C1 寰椎 atlas C2 樞椎 axis 齒突 dens 寰樞椎不穩定 atlantoaxial instability intercentrum 血管通道 C6 大橫突 transverse process 癒合椎 block vertebra 頸肋 cervical rib",
    snippet: "C1-C7逐節標記圖；寰樞椎排列評估方法、幼犬C1未癒合骨碎片、C2血管通道與粗糙骨小樑、C6大橫突地標、癒合椎。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "thoracic", sectionName: "胸椎",
    keywords: "胸椎 thoracic spine 肋骨頭分葉狀 lobular rib head anticlinal vertebra 轉折椎 副突 accessory process T13過渡性異常 半椎體 hemivertebrae 脊柱後凸 kyphosis screw-tail 貓頸椎橫突腹側延伸 spondylosis fakeout",
    snippet: "胸椎標記圖、肋骨頭分葉狀易誤判膨脹性病灶、anticlinal vertebra地標、T13過渡異常、半椎體與screw-tail品種。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "lumbar", sectionName: "腰椎",
    keywords: "腰椎 lumbar spine L3 L4腹側皮質不明顯 supernumerary vertebra 腰薦關節活動度 lumbosacral motion L7薦化 sacralization 腰薦椎不穩定",
    snippet: "腰椎標記圖、L3/L4腹側皮質正常變異、腰椎計數陷阱、腰薦關節活動度評估、L7薦化與其對L7-S1及髖關節的影響。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "sacral", sectionName: "薦椎",
    keywords: "薦椎 sacral spine 薦髂關節面 auricular surface 薦椎腹側緣角度轉折 薦椎骨折fakeout 糞便氣體影像 fecal gas artifact 曼島貓 Manx cat 薦尾椎發育不良",
    snippet: "薦椎標記圖、薦髂關節面重疊假影、薦椎腹側緣正常角度轉折易誤判骨折、糞便氣體假影、曼島貓薦尾椎特徵。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "caudal", sectionName: "尾椎",
    keywords: "尾椎 caudal spine 椎弓消失 vertebral arch 脈弓骨 hemal arch screw-tail 多發性半椎體",
    snippet: "尾椎椎弓約自Cd4消失、脈弓骨保護尾正中動脈、形狀漸進變化，以及screw-tail品種多發性半椎體的解剖基礎。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 脊椎 正常變異 fakeout",
    snippet: "八點總複習：依節區整理全章「正常但容易被誤判為異常」的清單，考前快速複習用。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第3章：脊椎",
    url: "Textbook/犬貓正常影像解剖圖譜/ch03_脊椎.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 脊椎",
    snippet: "10題：寰樞椎判讀、貓種間差異、anticlinal vertebra、糞便假影、頸神經8對、C1–C2椎間孔、C2椎弓不規則、L7薦化與馬尾症候群、椎間盤礦化。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "腹腔X光 abdomen 重點摘要",
    snippet: "腹腔X光判讀基礎、各器官正常表現與判讀陷阱總覽。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "general", sectionName: "腹膜、脂肪與標準投照",
    keywords: "腹膜 peritoneum 腹膜後腔 retroperitoneal 漿膜邊緣 serosal margin 鐮狀韌帶 falciform 投照 擺位",
    snippet: "脂肪提供對比、腹膜內外脂肪、標準三張投照與擺位原則。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "liver", sectionName: "肝臟與膽囊",
    keywords: "肝臟 liver 胃軸 gastric axis 肋弓 costal arch 膽囊 gallbladder",
    snippet: "以胃軸、肋弓、幽門位置評估肝臟大小；膽囊通常不可見。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "spleen", sectionName: "脾臟",
    keywords: "脾臟 spleen 近端 遠端 副脾 splenunculus",
    snippet: "犬貓脾臟在側位與VD的可見段，脾臟與肝葉鑑別、副脾。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "pancreaskidney", sectionName: "胰臟、腎臟與旋髂深血管",
    keywords: "胰臟 pancreas 腎臟 kidney L2 比值 旋髂深血管 deep circumflex iliac",
    snippet: "貓胰臟左肢、腎長/L2比值、犬右腎埋於肝腎窩、旋髂深血管似結石。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "urinary", sectionName: "膀胱、前列腺、尿道與陰莖骨",
    keywords: "膀胱 bladder 前列腺 prostate BPH 尿道 urethra 陰莖骨 os penis fabella 籽骨",
    snippet: "膀胱壁造影、前列腺增大的三角形脂肪、公犬尿道擺位、陰莖骨變異。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "stomach", sectionName: "胃",
    keywords: "胃 stomach 幽門 pylorus 胃底 fundus 左側躺 右側躺 氣體分布 rugal folds 黏膜下脂肪",
    snippet: "胃內氣液分布隨姿勢改變：右側躺液體積幽門似腫塊，左側躺氣體到幽門。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "intestine", sectionName: "小腸與大腸",
    keywords: "十二指腸 duodenum 假潰瘍 pseudoulcer 串珠 string of pearls fimbriation 盲腸 cecum 結腸 colon",
    snippet: "十二指腸走向、小腸正常變異與直徑、盲腸犬貓差異、結腸走向與變異。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "misc", sectionName: "其他構造與人為假影",
    keywords: "淋巴結 腎上腺鈣化 止血夾 hemoclip 縫線肉芽腫 超音波膠 假影",
    snippet: "淋巴結、腎上腺鈣化、手術止血夾、縫線肉芽腫、超音波膠假影。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "dogcat", sectionName: "犬貓差異總表",
    keywords: "犬貓差異 dog cat 幽門 脾臟 胰臟 腎臟 黏膜下脂肪 盲腸 陰莖骨",
    snippet: "17項腹腔X光犬貓差異對照，附原書圖號。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "fakeouts", sectionName: "判讀陷阱總表",
    keywords: "fakeouts 判讀陷阱 正常變異",
    snippet: "25項像病灶的正常表現對照表，附原書圖號。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "checklist", sectionName: "系統性判讀順序",
    keywords: "判讀順序 checklist 看片流程 系統性判讀",
    snippet: "依本章重點整理的11步腹腔X光看片清單（非原書內容）。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "glossary", sectionName: "雙語詞彙表",
    keywords: "雙語詞彙表 bilingual glossary 中英對照",
    snippet: "本頁核心術語中英對照表。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 腹腔",
    snippet: "八點總複習：脂肪對比、投照、肝脾腎、胃氣液分布、腸道變異、泌尿生殖。"
  },
  {
    subject: "犬貓正常影像解剖圖譜", semester: "Textbook", week: null, weekTitle: "第7章：腹腔",
    url: "Textbook/犬貓正常影像解剖圖譜/ch07_腹腔.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 腹腔 臨床情境題",
    snippet: "10題：幽門液體、肋弓、腎長比值、鐮狀韌帶脂肪、尿道結石鑑別、貓脾臟與胰臟、幽門異物投照、肝葉與脾臟鑑別。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 解剖學術語 anatomical terminology",
    snippet: "解剖實習指南第1章總覽：方位術語、動作術語、部位同義詞、X光投照命名、解剖標本製作原則。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "subfields", sectionName: "解剖學次領域與命名系統沿革",
    keywords: "肉眼解剖學 gross anatomy 局部解剖學 應用解剖學 微觀解剖學 病理解剖學 胚胎學 NAV Nomina Anatomica Veterinaria",
    snippet: "解剖學次領域中英對照表，以及NAV命名系統從BNA到現行版本的沿革。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "directional", sectionName: "方位與平面術語",
    keywords: "方位術語 directional terms dorsal ventral 背側 腹側 medial lateral 內側 外側 cranial caudal rostral 顱側 尾側 吻側 proximal distal 近端 遠端 palmar plantar 掌側 蹠側 axial abaxial",
    snippet: "正中矢狀面、橫切面、背切面三個基準切面，以及背腹內外顱尾吻側等全套方位術語，附自繪犬隻方位示意圖。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "movement", sectionName: "動作相關術語",
    keywords: "動作術語 movement terms flexion extension 屈曲 伸展 abduction adduction 外展 內收 circumduction rotation supination pronation 旋後 旋前",
    snippet: "屈曲伸展、外展內收、迴旋旋轉、旋後旋前等關節動作術語定義。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "synonyms", sectionName: "部位同義詞與X光投照命名慣例",
    keywords: "brachium antebrachium 臂 前臂 thigh crus 股 小腿 X光投照命名 dorsopalmar view oblique view",
    snippet: "肢體區段同義詞（臂/前臂/股/小腿）與X光投照命名邏輯（X光管到底片路徑方向）。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "dissection", sectionName: "解剖標本製作原則",
    keywords: "解剖標本製作 pentobarbital 安樂死 固定液 formalin latex 乳膠灌注 防腐",
    snippet: "教學用解剖標本從安樂死、放血、固定液灌注到乳膠灌注的標本製作流程。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "glossary", sectionName: "雙語詞彙表",
    keywords: "雙語詞彙表 bilingual glossary 中英對照",
    snippet: "本頁核心術語中英對照表，供考前快速複習英文名詞。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 解剖學術語",
    snippet: "五點總複習：方位術語相對性、三套系統交界處、ventral不用於四肢、動作術語、X光投照命名邏輯。"
  },
  {
    subject: "犬隻解剖實習指南", semester: "Textbook", week: null, weekTitle: "第1章：解剖學術語",
    url: "Textbook/犬隻解剖實習指南/ch01_解剖學術語.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 解剖學術語",
    snippet: "涵蓋方位術語、X光投照命名、肢體區段同義詞的練習題，含骨折描述臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 抗心律不整藥物 antiarrhythmic Vaughan Williams分類",
    snippet: "心臟電生理基礎、心律不整發生機轉、Vaughan Williams四大分類藥物個論與臨床選藥邏輯整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "藥物總覽 抗心律不整藥物 藥品索引",
    snippet: "本頁提到的藥物一覽表，機轉與臨床應用欄位與全站藥品索引同步。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "electrophysiology", sectionName: "心臟電生理與動作電位",
    keywords: "心臟電生理 動作電位 action potential phase 0-4 Na+ Ca2+ K+ 離子流 SA node AV node",
    snippet: "正常心臟衝動的產生與傳導、動作電位各時相對應的離子流——藥物分類幾乎都照著這些時相命名。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "arrhythmogenesis", sectionName: "心律不整發生機轉",
    keywords: "心律不整發生機轉 arrhythmogenesis reentry 折返 diastolic depolarization 節律點自發去極化",
    snippet: "心律不整定義為速率、規律性、起源部位異常或傳導障礙，機轉分為異常衝動形成與異常傳導（reentry）兩大類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "classi", sectionName: "Class I：Na⁺通道阻斷劑",
    keywords: "Class I Na+通道阻斷劑 Quinidine Disopyramide Procainamide Lidocaine Tocainide Phenytoin Mexiletine Aprindine Flecainide Ia Ib Ic",
    snippet: "Ia/Ib/Ic三亞類依動作電位時程與通道解離動力學區分；Lidocaine只能IV、只治心室性；Phenytoin貓禁用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "classii", sectionName: "Class II：β-受體阻斷劑",
    keywords: "Class II β受體阻斷劑 Propranolol Metoprolol Atenolol Esmolol Carvedilol Sotalol",
    snippet: "β1阻斷降低竇房結自發性與房室結傳導速率，是獸醫臨床心律不整治療最主要的β-blocker用途。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "classiii", sectionName: "Class III：K⁺通道阻斷劑",
    keywords: "Class III K+通道阻斷劑 Sotalol Amiodarone Bretylium 延長動作電位時程 APD",
    snippet: "延長動作電位時程與有效不反應期、阻斷reentry路徑；Amiodarone保留給頑固性心律不整、杜賓犬易肝毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "classiv", sectionName: "Class IV：Ca²⁺通道阻斷劑",
    keywords: "Class IV Ca2+通道阻斷劑 Verapamil Diltiazem 四大分類效應速查表",
    snippet: "作用於SA/AV node慢反應組織，主要治室上性心律不整；Diltiazem負性肌力較Verapamil輕，貓HCM常用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "others", sectionName: "其他：Adenosine",
    keywords: "Adenosine 腺苷 陣發性室上性心搏過速 K+通道活化",
    snippet: "活化K+通道降低自主性並增加AV不反應期，IV bolus終止陣發性室上性心搏過速，半衰期僅數秒。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "clinicalselect", sectionName: "依心律不整型態選藥",
    keywords: "臨床選藥 依心律不整型態選藥 室上性 心室性 房顫 心搏過速",
    snippet: "整合各分類藥物，依實際臨床心律不整型態（室上性／心室性／房顫等）組織成選藥速查表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 抗心律不整藥物",
    snippet: "考試／臨床實務角度整理電生理基礎、四大分類機轉與臨床選藥邏輯，複習前快速掃過本節。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗心律不整藥物",
    url: "大三/獸醫藥理學/抗心律不整藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 抗心律不整藥物",
    snippet: "涵蓋電生理基礎、四大分類機轉、臨床選藥邏輯的練習題，最後一題為臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 組織胺 抗組織胺藥物 histamine antihistamine autacoids",
    snippet: "Autacoids總論、組織胺生成代謝與受體亞型、生理作用、H1抗組織胺藥物分類與臨床應用整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "overview", sectionName: "Autacoids總論與組織胺生成代謝",
    keywords: "autacoids 總論 組織胺生成代謝 methylation diamine oxidase 生物胺 類花生酸 多肽",
    snippet: "autacoid三大類總覽（生物胺/類花生酸/多肽）；組織胺代謝以甲基化路徑為主（>50%），diamine oxidase路徑約25%。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "release", sectionName: "組織胺的釋放機轉與發炎反應",
    keywords: "組織胺釋放 肥大細胞去顆粒化 免疫性釋放 mast cell degranulation",
    snippet: "肥大細胞顆粒內組織胺的三種釋放觸發機轉，免疫性釋放是臨床上最重要的一種。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "receptors", sectionName: "組織胺受體亞型 H1–H4",
    keywords: "H1 H2 H3 H4受體 G-protein Gq Gs Gi 組織胺受體亞型",
    snippet: "H1-H4四種受體皆為G-protein偶聯受體，但下游訊息路徑不同；貓/羊呼吸道經H1/H2是放鬆而非收縮。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "effects", sectionName: "組織胺的生理作用",
    keywords: "組織胺生理作用 血管 支氣管 腸胃道 疼痛 搔癢",
    snippet: "依受體分布套進各器官系統的生理效應，多系統同時有H1與H2受體參與，效果常為兩者加總。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "therapeutics", sectionName: "臨床應用與拮抗策略總覽",
    keywords: "組織胺臨床應用 拮抗策略 肥大細胞穩定劑 Cromolyn 受體阻斷",
    snippet: "組織胺本身臨床用途有限（歷史/診斷用）；三種拮抗策略：抑制釋放、肥大細胞穩定劑、受體阻斷。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "classification", sectionName: "H1抗組織胺藥物：分類與機轉",
    keywords: "H1抗組織胺 第一代 第二代 Ethanolamine Alkylamine Piperazine Phenothiazine Diphenhydramine Chlorpheniramine Hydroxyzine Promethazine Cetirizine Loratadine Fexofenadine",
    snippet: "先分世代（鎮靜程度）再分五大化學結構分類；同結構家族共享類似鎮靜/抗毒蕈鹼強度。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "clinical", sectionName: "副作用、臨床應用與過敏性鼻炎",
    keywords: "抗組織胺副作用 犬皮膚科 過敏性搔癢 貓氣喘 臨床有效無效適應症",
    snippet: "副作用強度與化學結構分類直接相關；犬皮膚科第一代54%好-中度反應，Cetirizine僅18%，貓氣喘Cetirizine無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 組織胺 抗組織胺藥物",
    snippet: "考題常考受體配對、第一代vs第二代、臨床有效/無效適應症三種題型，複習前快速掃過本節。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "組織胺與抗組織胺藥物",
    url: "大三/獸醫藥理學/組織胺與抗組織胺藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 組織胺 抗組織胺藥物",
    snippet: "涵蓋組織胺生成代謝、受體亞型、生理作用、H1抗組織胺分類機轉與臨床應用的練習題，含2題臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 抗貧血藥物 antianemic erythropoietin 鐵劑",
    snippet: "紅血球生成與鐵代謝生理、造血輔助營養素、貧血分類與治療策略、鐵劑製劑與中毒處置、Erythropoietin整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "physiology", sectionName: "紅血球生成與鐵代謝生理",
    keywords: "紅血球生成 erythropoiesis 鐵代謝 transferrin ferritin hemoglobin",
    snippet: "紅血球生成來源與鐵吸收循環利用的基礎地圖，是理解缺鐵/缺輔助營養素致貧血的前提。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "hematinics", sectionName: "造血輔助營養素",
    keywords: "維生素B6 pyridoxine 銅 copper ceruloplasmin 維生素B12 cobalamin 葉酸 folic acid 巨球性貧血 鐵胚血球性貧血",
    snippet: "血基質與DNA合成所需的輔助營養素（B6/銅/B12/葉酸），缺乏各有特徵性臨床表現可供鑑別。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "anemiaclass", sectionName: "貧血定義與分類",
    keywords: "貧血分類 失血性 溶血性 造血不良性 anemia classification",
    snippet: "貧血是一組症候群而非單一疾病，正確分類是選對治療策略的前提。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "bloodloss", sectionName: "失血性貧血的治療",
    keywords: "失血性貧血 急性失血 慢性失血 輸液複甦 高張晶體液 合成膠體液",
    snippet: "急性失血是搶救血容積的急症（先控制出血再擴容），慢性失血需處理病因並補充鐵與造血原料。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "hemolytic", sectionName: "溶血性貧血的治療",
    keywords: "溶血性貧血 IMHA 免疫媒介性溶血性貧血 acetylcysteine 貓acetaminophen毒性 danazol",
    snippet: "核心治療邏輯：移除病因＋保護尚未被破壞的紅血球＋必要時抑制免疫系統（IMHA）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "irontx", sectionName: "鐵劑治療與中毒處置",
    keywords: "鐵劑 口服鐵劑 注射型鐵劑 iron deferoxamine 鐵中毒解毒劑",
    snippet: "口服與注射鐵劑依給藥途徑分兩大類；急性鐵中毒需搭配Deferoxamine螯合劑解毒流程。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "epo", sectionName: "Erythropoietin",
    keywords: "Erythropoietin EPO Epoetin Alfa 慢性腎衰竭貧血 同化雄性素 stanozolol boldenone",
    snippet: "慢性腎病等造血刺激訊號不足時補充外源性EPO；同化雄性素為EPO問世前的較舊治療選項。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 抗貧血藥物",
    snippet: "考試／臨床實務角度整理鐵代謝生理、造血營養素、貧血分類治療、鐵劑與EPO重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗貧血藥物",
    url: "大三/獸醫藥理學/抗貧血藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 抗貧血藥物",
    snippet: "涵蓋鐵代謝生理、造血營養素、貧血分類治療、鐵劑與EPO的練習題，含2題臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 降血壓藥物 antihypertensive vasodilator",
    snippet: "血壓生理與犬貓高血壓病因、ACEi/ARB、CCB、α/β-腎上腺素性阻斷劑、直接血管擴張劑、硝酸鹽類、高血壓急症與肺高血壓用藥整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "physiology", sectionName: "血壓生理與犬貓病因",
    keywords: "血壓生理 犬貓高血壓病因 續發性高血壓 原發性高血壓",
    snippet: "血壓調控生理基礎，以及犬貓臨床上常見的高血壓病因分類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "aceiarb", sectionName: "ACE抑制劑與ARB",
    keywords: "ACEI ARB Captopril Enalapril Benazepril Telmisartan 降血壓藥物 貓全身性高血壓",
    snippet: "犬全身性高血壓第一線用藥；Telmisartan是唯一FDA核准貓全身性高血壓的ARB，亦可降貓CKD的UPC。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "ccb", sectionName: "鈣離子通道阻斷劑",
    keywords: "CCB Amlodipine Nifedipine Verapamil Diltiazem 鈣離子通道阻斷劑 貓高血壓第一線",
    snippet: "Dihydropyridine類（Amlodipine）選擇性血管舒張，貓全身性高血壓第一線；Verapamil/Diltiazem血管作用較弱非首選。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "alphablockers", sectionName: "α-腎上腺素性阻斷劑",
    keywords: "α受體阻斷劑 Phenoxybenzamine Phentolamine Prazosin 嗜鉻細胞瘤 Yohimbine Tolazoline Atipamezole",
    snippet: "Phenoxybenzamine為嗜鉻細胞瘤術前準備首選；Yohimbine/Tolazoline/Atipamezole澄清為α2-agonist鎮靜反轉劑而非抗高血壓藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "betablockers", sectionName: "β-腎上腺素性阻斷劑",
    keywords: "β受體阻斷劑 Atenolol Esmolol Propranolol 降血壓藥物",
    snippet: "獸醫臨床最常用β1選擇性拮抗劑Atenolol；Esmolol超短效用於急性情境即時調整劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "directvasodilators", sectionName: "直接血管平滑肌擴張劑",
    keywords: "Hydralazine Minoxidil Diazoxide 直接血管擴張劑 胰島素瘤低血糖",
    snippet: "Hydralazine常併Furosemide治犬二尖瓣閉鎖不全；Diazoxide獸醫實際用途是治胰島素瘤低血糖，與講義人醫脈絡相反。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "nitrates", sectionName: "硝酸鹽類血管擴張劑",
    keywords: "Nitroprusside Nitroglycerin Isosorbide 硝酸鹽類 NO cGMP",
    snippet: "NO→cGMP路徑血管舒張；Nitroprusside為高血壓急症首選，Nitroglycerin用於犬貓急性心因性肺水腫輔助。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "emergency", sectionName: "高血壓急症與肺高血壓",
    keywords: "高血壓急症 肺高血壓 Sildenafil Tadalafil PDE-V抑制劑",
    snippet: "高血壓急症用藥選擇與肺高血壓的PDE-V抑制劑治療。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 降血壓藥物",
    snippet: "考試／臨床實務角度整理ACEi/ARB、CCB、α/β阻斷劑、直接血管擴張劑重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "降血壓藥物",
    url: "大三/獸醫藥理學/降血壓藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 降血壓藥物",
    snippet: "涵蓋ACEi/ARB、CCB、α/β阻斷劑選用邏輯的練習題，含臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 腎素血管收縮素系統 RAAS ACE抑制劑 ARB",
    snippet: "RAAS生理機轉與腎絲球旁器調控、ACE抑制劑與ARB、腎臟/心臟保護角色，並延伸至激肽系統整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "ras", sectionName: "RAAS 生理機轉與腎絲球旁器",
    keywords: "RAS瀑布反應 renin angiotensinogen 腎絲球旁器 juxtaglomerular apparatus",
    snippet: "Angiotensinogen→Renin→AngI→ACE→AngII的瀑布反應，以及腎絲球旁器的構造基礎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "renincontrol", sectionName: "腎素分泌調控與 Aliskiren",
    keywords: "腎素分泌調控 Aliskiren 腎素抑制劑",
    snippet: "腎素分泌的四大調控機制；Aliskiren為腎素抑制劑，人類高血壓用藥，獸醫用途待研究。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "angii", sectionName: "Angiotensin II 藥理效應與腎臟傷害機轉",
    keywords: "Angiotensin II 藥理效應 腎臟傷害機轉 腎絲球內高壓 TGF-β 纖維化",
    snippet: "Angiotensin II效力為NE的40倍；腎損傷機轉分血液動力學（腎內高壓）與非血液動力學（促纖維化）兩類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "acei", sectionName: "ACE 抑制劑",
    keywords: "ACE抑制劑 Captopril Enalapril Benazepril Fosinopril Imidapril Lisinopril Ramipril",
    snippet: "Enalapril為唯一獸醫執照核准犬心衰竭用藥；Benazepril活性代謝物貓經糞便排除，腎病/貓CKD優先選擇。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "arb", sectionName: "血管收縮素受體阻斷劑（ARB）",
    keywords: "ARB Losartan Candesartan Valsartan Telmisartan Saralasin AT1受體拮抗",
    snippet: "AT1受體競爭性拮抗劑，不影響Bradykinin代謝；Telmisartan是唯一FDA核准貓全身性高血壓的ARB。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "mrb", sectionName: "醛固酮受體阻斷劑（教科書補充）",
    keywords: "Spironolactone 醛固酮受體阻斷劑 醛固酮逃逸 教科書補充",
    snippet: "Spironolactone對抗「醛固酮逃逸」，心衰竭輔助治療；此節內容為教科書補充，講義未教授。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "kinin", sectionName: "激肽（Kinin）系統與 ACE 的雙重角色",
    keywords: "Kinin激肽系統 Bradykinin Kinin-1 Kinin-2受體 ACE雙重機轉",
    snippet: "ACE同時是Kininase II，分解Bradykinin；ACE抑制劑因此同時影響RAAS與激肽系統兩條路徑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 腎素血管收縮素系統 RAAS",
    snippet: "考試／臨床實務角度整理RAAS機轉、ACEi/ARB、腎臟保護角色與激肽系統重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腎素血管收縮素系統藥物",
    url: "大三/獸醫藥理學/腎素血管收縮素系統藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 RAAS ACE抑制劑",
    snippet: "涵蓋RAAS機轉、ACEi/ARB選用邏輯、腎臟保護角色的練習題，含臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 血清素受體藥物 serotonin 5-HT antagonist",
    snippet: "5-HT合成代謝與受體分型、血小板/心血管/腸胃道/神經系統藥理效果、致效劑與拮抗劑整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "physiology", sectionName: "5-HT 合成代謝與受體分型",
    keywords: "5-HT合成代謝 Tryptophan SERT MAO 受體分型 5-HT1 5-HT2 5-HT3 5-HT4",
    snippet: "Trp→5-HTP→5-HT→melatonin合成路徑，SERT回收、MAO代謝為5-HIAA；僅5-HT3為離子通道，其餘皆GPCR。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "effects", sectionName: "血清素的藥理效果",
    keywords: "血清素藥理效果 血小板 心血管 腸胃道 嘔吐反射 Bezold-Jarisch反射",
    snippet: "血小板凝集、心血管Bezold-Jarisch反射、腸胃道蠕動、嘔吐反射（area postrema/NTS）等多系統效果。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "agonists", sectionName: "血清素受體致效劑",
    keywords: "5-HT致效劑 Buspirone Sumatriptan Ergonovine 麥角生物鹼 犬焦慮行為",
    snippet: "Buspirone（5-HT1A部分致效）治犬貓焦慮行為問題；麥角生物鹼為天然5-HT致效劑，產科子宮收縮劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "antagonists", sectionName: "血清素受體拮抗劑",
    keywords: "5-HT拮抗劑 Cyproheptadine Ketanserin Ritanserin Ondansetron Dolasetron Granisetron Tropisetron",
    snippet: "Cyproheptadine（5-HT2A+H1）貓食慾促進；Ondansetron等5-HT3拮抗劑犬貓口服吸收差異大。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "safety", sectionName: "血清素症候群與交互作用",
    keywords: "血清素症候群 serotonin syndrome SSRI MAOI TCA併用風險",
    snippet: "SSRI+MAOI+TCA併用致血清素症候群風險，臨床表現三大類；教科書補充內容講義未教授。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 血清素受體藥物",
    snippet: "考試／臨床實務角度整理5-HT合成代謝、受體分型、致效劑與拮抗劑重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "血清素受體藥物",
    url: "大三/獸醫藥理學/血清素受體藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 血清素受體藥物",
    snippet: "涵蓋5-HT受體分型、致效劑拮抗劑機轉、臨床應用的練習題，含臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 凝血相關藥物 hemostatics anticoagulants",
    snippet: "凝血瀑布基礎、體外與體內抗凝血劑、血栓溶解藥物、抗血小板藥物、局部與全身性止血藥物整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "cascade", sectionName: "凝血生理基礎與體外抗凝劑",
    keywords: "凝血瀑布 coagulation cascade Oxalate Citrate EDTA CPDA-1 體外抗凝劑",
    snippet: "凝血瀑布反應基礎；體外檢驗與輸血用抗凝劑（Oxalate/Citrate/EDTA/CPDA-1）不用於活體。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "heparin", sectionName: "Heparin：機轉、藥動學與毒性",
    keywords: "Heparin UFH LMWH Protamine AT III APTT監測",
    snippet: "活化AT III抑制多種凝血因子；監測APTT 1.5–2.5倍；VPT10指出HIT在動物尚未記載為問題（與講義有出入）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "oralanticoag", sectionName: "口服抗凝血劑：Vitamin K拮抗劑與新型口服抗凝血藥",
    keywords: "Warfarin Coumarin Dabigatran Rivaroxaban Apixaban PT監測 新型口服抗凝血藥",
    snippet: "Warfarin抑制Vitamin K epoxide reductase，監測PT；新型口服抗凝血藥獸醫經驗有限，解毒劑多未用於動物。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "rodenticide", sectionName: "抗凝血劑臨床應用：藥物交互作用與滅鼠藥中毒",
    keywords: "滅鼠藥中毒 rodenticide Vitamin K1 Phytonadione 藥物交互作用",
    snippet: "短效/長效滅鼠藥中毒的Vitamin K1解毒劑量與天數；應避免IV給藥（FDA未核准、過敏樣反應風險）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "fibrinolytic", sectionName: "血栓溶解藥物",
    keywords: "血栓溶解 Streptokinase Urokinase t-PA Alteplase 貓再灌流傷害",
    snippet: "Plasminogen活化路徑血栓溶解；t-PA對貓再灌流傷害死亡率高，Streptokinase未證實優於傳統治療。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "antiplatelet", sectionName: "抗血小板藥物",
    keywords: "抗血小板 Aspirin Clopidogrel Ticlopidine COX-1 P2Y12受體",
    snippet: "Aspirin不可逆抑制COX-1，犬貓反應不穩定；Clopidogrel劑量兩本教科書相差2–8倍，頁面並列未取捨。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "hemostatic", sectionName: "止血藥物：局部與全身性",
    keywords: "止血藥物 局部止血劑 Desmopressin DDAVP von Willebrand Factor vWD",
    snippet: "局部止血劑控制微血管出血；Desmopressin促內皮釋放vWF，用於vWD出血控制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 凝血相關藥物",
    snippet: "考試／臨床實務角度整理凝血瀑布、抗凝血劑、血栓溶解、抗血小板、止血藥物重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "凝血相關藥物",
    url: "大三/獸醫藥理學/凝血相關藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 凝血相關藥物",
    snippet: "涵蓋凝血瀑布、抗凝血劑選用、血栓溶解與抗血小板藥物的練習題，含臨床情境整合題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "重點摘要 呼吸道用藥 respiratory drugs 氣喘",
    snippet: "以氣喘藥理為主軸，延伸鎮咳藥、化痰袪痰藥、鼻充血解除劑，以及肺高壓/高海拔疾病/表面張力素替代療法整理總覽。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "asthma", sectionName: "氣喘病理生理與治療策略",
    keywords: "氣喘病理生理 asthma CD4+T細胞致病路徑 治療策略",
    snippet: "氣喘致病路徑與整體治療策略框架，是後續支氣管擴張劑與抗發炎藥物分類的基礎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "bronchodilators", sectionName: "支氣管擴張劑",
    keywords: "支氣管擴張劑 β2致效劑 Theophylline 抗蕈毒鹼 Ipratropium Terbutaline Albuterol Clenbuterol",
    snippet: "β2致效劑（Terbutaline/Albuterol/Clenbuterol）、黃嘌呤類（Theophylline）、抗蕈毒鹼（Ipratropium）三大類支氣管擴張劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "antiinflammatory", sectionName: "氣喘抗發炎藥物",
    keywords: "氣喘抗發炎藥物 Corticosteroids Fluticasone Cromolyn Leukotriene Benralizumab",
    snippet: "吸入型類固醇為長期控制首選；Cromolyn僅能預防性使用；白三烯路徑用藥對急性發作無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "antitussive", sectionName: "鎮咳藥",
    keywords: "鎮咳藥 antitussive Butorphanol Hydrocodone Codeine Dextromethorphan 中樞性鎮咳",
    snippet: "Opioid類中樞性鎮咳為主（Butorphanol犬用FDA核准口服），Codeine犬口服吸收差可能無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "mucokinetics", sectionName: "化痰藥與袪痰藥",
    keywords: "化痰藥 袪痰藥 N-Acetylcysteine Bromhexine Guaifenesin 貓氣喘吸入NAC增加阻力",
    snippet: "打斷黏液雙硫鍵（NAC）或增加表面張力素分泌（Bromhexine）；貓氣喘吸入NAC反增加呼吸道阻力需謹慎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "decongestants", sectionName: "鼻充血解除劑",
    keywords: "鼻充血解除劑 decongestant Phenylephrine Pseudoephedrine H1抗組織胺",
    snippet: "局部α致效劑（Phenylephrine）與間接擬交感（Pseudoephedrine）緩解鼻充血。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "other", sectionName: "肺高壓、高海拔與表面張力素",
    keywords: "肺高血壓 Sildenafil 高海拔疾病 Acetazolamide 肺表面張力素 Surfactant Doxapram",
    snippet: "Sildenafil治肺動脈高壓；高海拔疾病與新生兒呼吸窘迫症候群的周邊用藥；Doxapram為教科書補充非本堂課實際教授內容。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 呼吸道用藥",
    snippet: "考試／臨床實務角度整理支氣管擴張劑、抗發炎藥物、鎮咳化痰藥重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "呼吸道用藥",
    url: "大三/獸醫藥理學/呼吸道用藥.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 簡答題 臨床情境題 呼吸道用藥",
    snippet: "涵蓋支氣管擴張劑、氣喘抗發炎藥物、鎮咳化痰藥選用邏輯的練習題，含臨床情境整合題。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 乳牛營養 飼養管理 dairy nutrition 前腸發酵 先餵菌再餵牛",
    snippet: "講義叫「消化生理」，內容是把 反芻動物的前腸發酵（foregut fermentation） 接到 乳牛生產醫學（dairy production medicine） ：牛一生怎麼走、每天要喝多少水、能量與蛋白質怎麼算、牧場怎麼配飼料（TM"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "taxonomy", sectionName: "草食動物與反芻動物分類",
    keywords: "草食動物與反芻動物分類 Herbivores & Taxonomy 草食動物 Herbivores 偶蹄目的三個亞目 牛： Bos taurus 的亞種 水牛 Water buffalo 反芻動物的定義 反芻亞目 Ruminantia 胼足亞目 Tylopoda 豬型亞目 Suina 駱駝 羊駝 Camelidae Bovidae 牛科 洞角科 Bos taurus indicus 瘤牛 原牛 水牛 Bubalus 沼澤水牛 河川水牛 48 50 染色體 Caprinae Ovis Capra 前腸發酵 foregut fermentation 草食動物 herbivores",
    snippet: "先分清楚「誰是真正的反芻動物」：牛、水牛、綿羊、山羊是；駱駝、羊駝會反芻，但不在反芻亞目。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "production", sectionName: "乳牛生產醫學",
    keywords: "乳牛生產醫學 Dairy Production Medicine 為什麼需要生產醫學 酪農業的三大支柱 生產醫學 production medicine herd health 牛群健康 farm-to-table 抗藥性 biosecurity 酪農 三大支柱 遺傳育種",
    snippet: "牧場獸醫的角色已經從「看病的牛」轉成「讓整群牛不生病、牧場賺錢」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "lifecycle", sectionName: "乳牛的一生",
    keywords: "乳牛生產週期 Dairy Cattle Production Lifecycle 生產週期（講義 p.23 ） 〈牛媽媽的生活史〉（李國華） 生產週期 lifecycle 初乳 colostrum 代乳 milk replacer 配種 13-15月齡 330-350 kg 懷孕 280天 初產 24-26月齡 575 kg 乾乳 45-60天 公犢 bull calf 牛媽媽的生活史 李國華 犢牛 仔牛 女牛 大女牛 泌乳牛 283天 發情週期 21天",
    snippet: "把乳牛一生的數字串成一條時間軸：之後講犢牛、配種、乾乳、轉換期，都是在這條線上找位置。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "water", sectionName: "管理指標與水",
    keywords: "管理指標、必需營養素與水 Water 乳牛管理的關鍵指標（ p.25 ） 五大必需營養素（ p.26 ） 每日飲水量 DMI 乾物質採食量 必需營養素 飲水量公式 DMI×6+產乳量 熱緊迫 heat stress ad libitum 維生素 A D E 礦物質",
    snippet: "水排在所有營養素第一位：乾物質採食量（DMI）和產乳量都直接決定飲水需求。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "energy", sectionName: "能量需求 NEL",
    keywords: "能量需求 Energy & NE L 能量來源與單位 NRC（2001）泌乳牛營養需求表（ p.32 ） NEL 泌乳淨能 net energy for lactation 0.74 Mcal NRC 2001 代謝蛋白 NDF NFC 中性洗滌纖維 非纖維碳水化合物",
    snippet: "乳牛的能量用「泌乳淨能」計算：記住 1 kg 乳要 0.74 Mcal，就能估一頭牛每天要吃多少能量。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "feeds", sectionName: "粗料、精料與牧草",
    keywords: "飼料分類與牧草 Feeds & Forages 粗料 vs 精料 台灣常用牧草：禾本科 vs 豆科 牧草價格（2026 年 8 月） 粗料 roughage forage 精料 concentrate 禾本科 豆科 苜蓿 alfalfa 百慕達 Bermuda 燕麥 oat 盤固拉 Pangola 梯牧 Timothy 青割玉米 狼尾草 Napier 固氮根瘤菌 rhizobia 牧草價格",
    snippet: "飼料只分兩大類：纖維高能量低的粗料、碳水或蛋白高纖維低的精料。台灣用的牧草要能分出禾本科與豆科。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "tmr", sectionName: "完全混合日糧 TMR",
    keywords: "完全混合日糧 Total Mixed Ration (TMR) 定義 五大好處（ p.42–43 ） 牧場 TMR 電腦配方實例（ p.40 ） TMR total mixed ration 完全混合日糧 防挑食 sorting 瘤胃發酵穩定 配方實例 玉米片 啤酒粕 玉米酒粕 副產物",
    snippet: "TMR 讓牛「每一口都吃到一樣的配方」，這是穩定瘤胃發酵最直接的工具。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "vfa", sectionName: "VFA 與碳水化合物",
    keywords: "揮發性脂肪酸與碳水化合物 VFA VFA 是主要能量來源 三種 VFA 的角色（補充） 結構性碳水化合物與乳脂率 VFA SCFA 揮發性脂肪酸 乙酸 acetate 65% 丙酸 propionate 15% 丁酸 butyrate 10% 84% 脂肪酸動物 醣類動物 糖質新生 gluconeogenesis 結構性碳水化合物 乳脂率 瘤胃酸中毒 SARA",
    snippet: "反芻動物吸收的不是葡萄糖，而是瘤胃菌發酵出來的脂肪酸：這是牠和豬最根本的差別。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "protein", sectionName: "蛋白質 RDP／RUP",
    keywords: "蛋白質 Protein：RDP、RUP、IIP 三種蛋白質分類 RDP 的利用與 NASEM 建議 RDP 的兩種表示法 RDP RUP IIP bypass protein 過瘤胃蛋白 NPN 非蛋白氮 氨 菌體蛋白 NASEM 2021 60-65% 35-40% Satter Roffler 尿素循環 MUN",
    snippet: "反芻動物的蛋白質要分「給菌吃的」和「直接給牛的」，牛最後吸收的大部分其實是細菌本身。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "compare", sectionName: "比較整理",
    keywords: "比較整理 Comparison 反芻動物 vs 單胃動物 本章的數字總整理 反芻動物 單胃動物 數字整理",
    snippet: "本章幾組「二選一」概念放在一起看。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "乳牛營養與飼養管理",
    url: "大四上/反芻動物疾病學/week01_乳牛營養與飼養管理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題 飲水計算 NEL計算",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 轉換期 transition period 低血鈣 hypocalcemia 乳熱症 milk fever DCAD 陰陽離子差",
    snippet: "〈消化生理〉講義的後半段（Contents 第 3、4 項）：泌乳分期 → 乾乳期 管理 → 轉換期（transition period） → 低血鈣症（hypocalcemia, milk fever；乳熱症） → 用 陰陽離子差（die"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "phases", sectionName: "泌乳分期與轉換期",
    keywords: "泌乳分期與轉換期 Phases of Lactation 泌乳分期（ p.53 ） 轉換期的定義 泌乳分期 phases of lactation far-off close-up fresh cow 轉換前期 轉換後期 產前21天 產後21天 305天",
    snippet: "先在一條以「分娩＝第 0 天」的時間軸上，把每個階段的名稱與天數對好。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "dry", sectionName: "乾乳期管理",
    keywords: "乾乳期管理 Dry Period & Dry Cow Management 乾乳期的定義與目標（ p.54 ） Far-off vs Close-up 的飼養原則（ p.56 ） 轉換期日糧營養指引（ p.56 表，Texas A&M AgriLife） Close-up 的困境（ p.57–58 ） 乾乳期 dry period 45-60天 乳腺修復 初乳合成 far-off close-up 高纖低能 高能低纖 4-5 kg 精料 15-16% CP 瘤胃乳突 DMI下降30-40% 負能量平衡 negative energy balance",
    snippet: "乾乳不是讓牛休息而已：這 45–60 天要修好乳腺、養大胎兒、做好初乳，還要讓瘤胃準備好迎接高精料。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "hypocalcemia", sectionName: "低血鈣症",
    keywords: "低血鈣症 Hypocalcemia / Milk Fever 講義的定義（ p.59 ） 臨床分期與血鈣切點（補充） 治療（補充） 低血鈣 hypocalcemia 乳熱症 milk fever 產褥麻痺 parturient paresis 臨床型 亞臨床型 葡萄糖酸鈣 calcium gluconate IV 口服鈣丸 bolus SC 心律不整 6.0 mg/dL",
    snippet: "分娩後鈣的需求突然暴增，牛來不及把骨骼與飲食中的鈣動員出來，就會低血鈣。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "syndrome", sectionName: "產後低血鈣症候群",
    keywords: "產後低血鈣症候群 Postpartum Hypocalcemia Syndrome 連鎖圖（ p.60 ） 產後低血鈣症候群 平滑肌 smooth muscle 皺胃移位 displaced abomasum LDA 酮症 ketosis 胎衣滯留 retained placenta 子宮復舊 子宮內膜炎 endometritis 繁殖表現",
    snippet: "這一張圖把轉換期幾乎所有的產後病串在一起：源頭是鈣，關鍵字是「平滑肌」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "dcad", sectionName: "陰陽離子差 DCAD",
    keywords: "陰陽離子差 Dietary Cation-Anion Difference (DCAD) 公式與機轉（ p.61 ） 實務目標值（補充） DCAD 計算練習（補充） DCAD dietary cation-anion difference (Na+K)-(Cl+S) mEq 負DCAD 陰離子鹽 anionic salts 血液酸化 骨鈣動員 PTH 尿液pH 6.5 -50 -150 mEq/kg",
    snippet: "預防低血鈣的關鍵不是在產前多補鈣，而是讓牛在產前就先「打開」骨鈣動員的開關。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "compare", sectionName: "比較整理",
    keywords: "比較整理 Comparison 三個時段一覽 不要和「乳熱症」搞混的其他產後倒臥（補充） 產後倒臥 鑑別 低血鎂 閉孔神經麻痺 downer cow",
    snippet: "把本頁的三個時間段、兩條病變路徑放在一張表裡。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 1, weekTitle: "轉換期、低血鈣與DCAD",
    url: "大四上/反芻動物疾病學/week01_轉換期低血鈣與DCAD.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題 DCAD計算 葡萄糖酸鈣劑量",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 臨床檢查 clinical examination 理學檢查 physical examination 反芻動物",
    snippet: "〈臨床檢查與眼科疾病〉講義的前半（ p.1–33 ）：先複習 反芻動物的四個胃 ，再走一遍完整的臨床檢查流程： 病史 → 遠觀 → 體態評分（BCS）與瘤胃充盈評分（RF）→ 體溫、聽診、叩診、衝擊觸診 → 淋巴結與頭頸 → 直腸觸診 。後"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "stomach", sectionName: "反芻動物的胃",
    keywords: "反芻動物的胃 The Special Stomach 四個胃室 瘤胃的 pH 與唾液 反芻 Rumination 網胃、瓣胃、皺胃的位置 瘤胃 rumen 網胃 蜂巢胃 reticulum 瓣胃 重瓣胃 omasum 皺胃 abomasum 前胃 foregut 90-120 L pH 6.5-6.8 唾液 saliva pH 8.0-8.5 碳酸鹽 磷酸鹽 130-150 L 反芻 rumination 7小時 fiber mat",
    snippet: "檢查之前先把四個胃的位置放進腦中：左邊大部分是瘤胃，右邊是皺胃、瓣胃與腸，聽診叩診時才知道自己在聽什麼。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "history", sectionName: "病史詢問",
    keywords: "病史詢問 Obtain the History 主訴要問的資訊（ p.13–14 ） 病史 history 主訴 chief complaint 分娩日 生產參數 疫苗 驅蟲 放牧",
    snippet: "病史常常比理學檢查更快把範圍縮小：尤其是「上次分娩是哪天」與「最近吃什麼」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "visual", sectionName: "檢查原則與遠觀",
    keywords: "檢查原則與遠觀 Visual Examination 理學檢查的目的與限制 檢查順序（ p.17 ） 遠觀要看什麼（ p.18 ） 檢查順序 遠觀 observe from a distance 姿勢 posture 步態 gait 行為 behavior",
    snippet: "牛羊的檢查要有固定順序，而且第一步一定是站遠一點看。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "bcs", sectionName: "體態評分 BCS",
    keywords: "體態評分 Body Condition Score (BCS) 評分方式 判斷流程（Ferguson et al., 1994； p.21 ） BCS body condition score 體態評分 1-5 0.25 45度 腸骨翼 hooks 坐骨結 pins 薦腸韌帶 尾根韌帶 腰椎橫突 short ribs V型 U型 Ferguson",
    snippet: "BCS 是用眼睛估皮下脂肪：先看臀部是 V 還是 U，再往下細分。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "rf", sectionName: "瘤胃充盈評分 RF",
    keywords: "瘤胃充盈評分 Rumen Fill (RF) Score 評分方式 判斷流程（Schneider et al., 2022； p.24 ） RF rumen fill score 瘤胃充盈評分 左側腰旁窩 paralumbar fossa 一掌寬 Schneider",
    snippet: "RF 看的是左側腰旁窩凹多深：反映的是過去幾小時有沒有吃、瘤胃有沒有在動。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "vitals", sectionName: "體溫、聽診與叩診",
    keywords: "體溫、聽診、叩診與衝擊觸診 Physical Examination 採尿（ p.25 ） 生命徵象正常值 瘤胃聽診（ p.27 ） 叩診併聽診 Ping（ p.28 ） 右側衝擊觸診 Ballottement（ p.29 ） 體溫 temperature 心跳 heart rate 呼吸 respiratory rate 犢牛 calf 綿羊 山羊 lamb kid 瘤胃蠕動 3-5次/2分鐘 叩診 聽診 ping LDA RDA 皺胃移位 皺胃扭轉 盲腸 螺旋結腸 衝擊觸診 ballottement sloshing 腹腔積液 採尿 尿液試紙",
    snippet: "大動物理學檢查的核心：TPR 加上瘤胃蠕動，再用叩診聽診找 ping、衝擊觸診聽水聲。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "palpation", sectionName: "觸診、頭頸與直腸",
    keywords: "觸診、頭頸與直腸觸診 Palpation 觸診（ p.32 ） 頭頸部（ p.33 ） 直腸觸診 Rectal palpation 觸診 palpation 淋巴結 腮腺 下頜 咽後 肩前 乳房上 股前 lymph node 腹痛 肢蹄 頭頸 脫水 hydration 口腔 直腸觸診 rectal palpation",
    snippet: "最後用手摸：淋巴結、腹痛、肢蹄，再到頭頸與直腸。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "compare", sectionName: "數字與比較整理",
    keywords: "數字與比較整理 Comparison 正常值總表 BCS vs RF 正常值 TPR BCS RF 比較",
    snippet: "把本頁所有正常值和評分放在一起。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物臨床檢查",
    url: "大四上/反芻動物疾病學/week02_臨床檢查.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 眼科 ocular disease eye 反芻動物",
    snippet: "〈臨床檢查與眼科疾病〉講義的後半（ p.34–53 ）：眼科檢查的時機與眼病徵象 → 三種由內到外的發炎（ 眼內炎、全眼球炎、眼眶蜂窩織炎 ）→ 感染性眼炎（牛的 傳染性角結膜炎 IBK 、羊的黴漿菌與披衣菌、會影響眼睛的全身性疾病）→ 眼"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "exam", sectionName: "眼科檢查與眼病徵象",
    keywords: "眼科檢查與眼病徵象 Ophthalmic Examination 什麼時候做眼科檢查（ p.35 ） 眼病的徵象（ p.36 ） 眼病的分類（ p.37 ） 眼科檢查 ophthalmic examination 眼病徵象 exophthalmos 眼球突出 enophthalmos 眼球凹陷 strabismus 斜視 microphthalmia entropion ectropion blepharitis conjunctivitis ptosis",
    snippet: "什麼時候要做眼科檢查、看到哪些現象代表眼睛有病。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "endopan", sectionName: "眼內炎與全眼球炎",
    keywords: "眼內炎與全眼球炎 Endophthalmitis & Panophthalmitis 比較表（ p.38–39 ） 眼內炎 endophthalmitis 全眼球炎 panophthalmitis 敗血症 IBK 惡性卡他熱 MCF 結核 眼部超音波 視網膜剝離 眼球摘除 enucleation",
    snippet: "兩者差在發炎範圍：只在眼球內，還是連眼球周圍一起。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "orbital", sectionName: "眼眶蜂窩織炎",
    keywords: "眼眶蜂窩織炎 Orbital Cellulitis / Inflammation 原因與症狀（ p.40 ） 診斷與治療（ p.41 ） 眼眶蜂窩織炎 orbital cellulitis 溫敷 tid 慢性額竇炎 frontal sinusitis 嗜中性球增多",
    snippet: "發炎跑到眼眶軟組織：急性看到熱痛腫與眼球突出，慢性要手術引流。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "infection", sectionName: "感染性眼炎與 IBK",
    keywords: "感染性眼炎與傳染性牛角結膜炎 Infectious Ocular Diseases & IBK 羊的黴漿菌與披衣菌眼炎（ p.42 ） 會影響眼睛的病毒性與全身性疾病（ p.43 ） 傳染性牛角結膜炎 IBK（ p.44 ） 會造成眼部發炎的細菌（ p.45 ） IBK infectious bovine keratoconjunctivitis 傳染性牛角結膜炎 紅眼病 pink eye Moraxella bovis bovoculi 臉蠅 face fly Musca autumnalis 角膜潰瘍 畏光 眼瞼痙攣 流淚 oxytetracycline tulathromycin Mycoplasma conjunctivae Chlamydia pecorum 披衣菌 黴漿菌 IBR BoHV-1 BVD 藍舌病 PPR scrapie Listeria Histophilus somni Leptospira",
    snippet: "羊看黴漿菌與披衣菌；牛最重要的是 IBK；另外一長串全身性疾病也會影響眼睛。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "oscc", sectionName: "眼部鱗狀上皮細胞癌 OSCC",
    keywords: "眼部鱗狀上皮細胞癌 Ocular Squamous Cell Carcinoma (OSCC) 眼部腫瘤總論（ p.46 ） OSCC 的重要性與位置（ p.47 ） 危險因子與惡性分期（ p.48 ） 侵犯與轉移（ p.49 ） 病理：良性 vs 惡性（ p.50 ） 治療與復發（ p.51 ） OSCC ocular squamous cell carcinoma 眼部鱗狀上皮細胞癌 角膜緣 limbus 瞬膜 眼瞼 紫外線 UV 無色素 Hereford 角質珠 keratin pearl 基底膜 冷凍治療 cryotherapy 0.5 cm 射頻熱療 復發率 30.4% 42.4% exenteration",
    snippet: "牛最重要的腫瘤：長在曬得到太陽、沒有色素的眼睛表面，從白色斑塊慢慢變成粉紅色侵犯性腫塊。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "lsa", sectionName: "眼眶淋巴肉瘤",
    keywords: "眼眶淋巴肉瘤 Lymphosarcoma 病因與表現（ p.52 ） 治療、預後與控制（ p.53 ） 淋巴肉瘤 lymphosarcoma BLV bovine leukemia virus 牛白血病 眼眶腫瘤 眼球突出 6個月",
    snippet: "牛的眼球被往外推出來，第一個要想到的是牛白血病病毒造成的淋巴肉瘤。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Differential Diagnosis 看到眼球突出 OSCC vs 眼眶淋巴肉瘤 牛 vs 羊的感染性眼炎 鑑別 眼球突出 OSCC vs 淋巴肉瘤",
    snippet: "看到眼球突出、看到眼睛白濁、看到眼睛長東西，各要想到什麼。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "examdir", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: ""
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 2, weekTitle: "反芻動物眼科疾病",
    url: "大四上/反芻動物疾病學/week02_眼科疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 仔牛疾病 犢牛 neonatal calf diseases 被動免疫轉移失敗 FPT failure of passive transfer",
    snippet: "新生仔牛的三大塊： 新生期管理 （呼吸性與代謝性 酸中毒 、 初乳管理 ）、 新生期後的感染 （ 腸道 、 呼吸道 、 臍帶與關節 ）、其他（ 皺胃症候群 、 先天缺陷 ）（ p.3 ）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "mortality", sectionName: "發病與死亡概況",
    keywords: "新生仔牛的發病與死亡 Neonatal Morbidity & Mortality 第一個月最關鍵（ p.2 ） 講義的架構（ p.3 ） 仔牛最常見的死因（ p.16 ） 乳牛仔牛第一個月的主要死因（ p.15 ） 仔牛死亡率 第一個月 66% 死因 慢性下痢 急性下痢 敗血症 消耗症候群",
    snippet: "先知道仔牛什麼時候死、死於什麼，才知道管理重點放在哪。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "acidosis", sectionName: "酸中毒",
    keywords: "酸中毒 Acidosis 呼吸性 vs 代謝性（ p.4–6 ） 症狀（ p.7 ） 呼吸性酸中毒 respiratory acidosis 窒息 asphyxia 肺擴張不全 atelectasis 難產 dystocia 表面張力素 surfactant 代謝性酸中毒 metabolic acidosis HCO3 乳酸 lactate 四肢冰冷",
    snippet: "兩種酸中毒用日齡分：剛出生是「肺沒打開」，幾週大是「拉肚子拉掉鹼」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "immunity", sectionName: "新生兒免疫與初乳",
    keywords: "新生兒免疫與初乳 Neonate's Immune System 為什麼出生時沒有抗體（ p.8 ） 初乳成分隨擠乳次數下降（ p.9 ） 吸收窗口很短（ p.10 ） 被動免疫是否成功（ p.11 ） 免疫系統的成熟（ p.12 ） 無γ球蛋白血症 agammaglobulinaemia 上皮絨毛膜胎盤 syndesmochorial 初乳 colostrum IgG 10 mg/mL 48小時 被動免疫 passive immunity NDHEP 易感窗口",
    snippet: "仔牛一出生血中幾乎沒有抗體，初乳是唯一來源，而腸道吸收抗體的能力只維持很短的時間。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "colostrum", sectionName: "初乳餵飼量",
    keywords: "初乳餵飼 Colostrum Uptake 達到最佳被動免疫的餵法（ p.13 ） 初乳餵飼 7.5% BW 4小時 150 g IgG 5% 12小時 10-12%",
    snippet: "記兩個時間點、兩個百分比：4 小時內 7.5%、12 小時內再 5%。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "gi", sectionName: "腸道感染",
    keywords: "腸道感染 Gastrointestinal Infection 概況（ p.17–20 ） 病原（ p.21 ） 三種代表病原比較（ p.22–25 ） 仔牛下痢 calf diarrhea scours 腸炎 敗血症 發病率20-40% ETEC 產腸毒素性大腸桿菌 enterotoxigenic E. coli 3日齡 沙門氏菌 Salmonella Dublin Typhimurium 隱孢子蟲 Cryptosporidium 輪狀病毒 rotavirus 冠狀病毒 coronavirus 球蟲 coccidia",
    snippet: "仔牛最主要的死因：先記發病率與死亡率，再用日齡與糞便分出三種代表病原。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "gitx", sectionName: "下痢的治療與管理",
    keywords: "下痢的治療與管理 Treating & Management in GI Infection 講義處置（ p.26 ） 劑量換算 下痢治療 停乳24小時 乳酸林格氏液 LR 葡萄糖 50 g PO enrofloxacin 2.5 mg/kg IM sid methionine IV 輸液",
    snippet: "治療目標是維持水分與能量平衡；講義給了具體的藥名、劑量與途徑。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "resp", sectionName: "呼吸道感染",
    keywords: "呼吸道感染 Respiratory Infection 概況（ p.27–28 ） 病原（ p.29 ） 仔牛肺炎 calf pneumonia 呼吸道感染 Mannheimia haemolytica Mycoplasma bovis Pasteurella multocida RSV BoHV-1 PI-3 BVDV 混齡飼養",
    snippet: "仔牛第二大死因；危險因子多在「養在哪、怎麼養」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "umbilical", sectionName: "臍帶與關節感染",
    keywords: "臍帶與關節感染 Umbilical / Joint Infections 症狀（ p.31 ） 危險因子、後遺症、病原、預防（ p.33–36 ） 臍帶感染 umbilical infection navel ill 臍炎 關節炎 joint ill 敗血性多關節炎 肝膿瘍 臍疝氣 Trueperella pyogenes 臍帶消毒",
    snippet: "臍帶是新生仔牛直通體內的開口：感染可以只在局部，也可以跑到關節、肝臟、全身。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "abomasal", sectionName: "皺胃症候群",
    keywords: "皺胃症候群 Abomasal Syndrome 定義（ p.38 ） 誘發因素：管理（ p.39 ） 預防（ p.40 ） 皺胃症候群 abomasal syndrome 皺胃炎 鼓脹 tympany 潰瘍 扭轉 3 L 總固形物 15% 食道溝 esophageal groove 奶瓶 代乳品 水溫",
    snippet: "餵奶的方式不對，奶在皺胃裡發酵產氣，就會脹氣、潰瘍甚至扭轉。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "congenital", sectionName: "先天缺陷",
    keywords: "先天缺陷 Congenital Defects 腭裂 Cleft palate（ p.41 ） 屈肌腱攣縮 Flexural deformities（ p.42–43 ） 先天缺陷 腭裂 cleft palate palatoplasty 吸入性肺炎 屈肌腱攣縮 flexural deformity contracted tendons oxytetracycline 6-10 mg/kg IV tenotomy 肌腱切斷 夾板",
    snippet: "講義舉兩個例子：腭裂與屈肌腱攣縮，後者的治療分輕中重三級。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Comparison 腸道、呼吸道、臍帶感染 依日齡想病 鑑別 日齡 腸道 呼吸道 臍帶",
    snippet: "把三大感染放在同一張表：發病率、死亡率、危險因子、病原。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 3, weekTitle: "仔牛疾病",
    url: "大四上/反芻動物疾病學/week03_仔牛疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題 初乳計算 劑量換算",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 牛傳染病 腸胃道 bovine infectious disease gastrointestinal 下痢",
    snippet: "〈Bovine Infectious Disease〉講義第一部分 Gastrointestinal Diseases 的五個病： 牛沙門氏菌症（bovine salmonellosis） 、 牛隱孢子蟲症（bovine cryptospo"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "salmonella", sectionName: "牛沙門氏菌症",
    keywords: "牛沙門氏菌症 Bovine Salmonellosis 病原與流行病學（ p.4–6 ） 傳播（ p.7 ） 致病機轉與免疫（ p.8 ） 臨床表現（ p.9–10 ） 感染後的結局：三種帶原者（ p.11 ） 病變（ p.12–18 ） 診斷（ p.19 ） 預防與控制（ p.20 ） 沙門氏菌 salmonellosis Salmonella Dublin Typhimurium 人畜共通 帶原者 active symptomless latent carrier SPI T3SS 末端乾性壞疽 terminal dry gangrene 副傷寒肉芽腫 活減毒疫苗 鼠類控制",
    snippet: "牛最重要的兩個血清型：S. Typhimurium 什麼動物都感染，S. Dublin 專門適應牛、更容易跑到全身。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "crypto", sectionName: "牛隱孢子蟲症",
    keywords: "牛隱孢子蟲症 Bovine Cryptosporidiosis 病原與流行病學（ p.22–23 ） 密爾沃基事件（ p.24 ） C. parvum 的特性（ p.26 ） 傳播（ p.28 ） 臨床表現（ p.29–30 ） 診斷（ p.31–32 ） 病例（ p.33–36 ） 預防與控制（ p.37 ） 隱孢子蟲 cryptosporidiosis Cryptosporidium parvum 卵囊 oocyst 4-5 μm 抗氯 5-17 卵囊 抗酸染色 acid-fast 密爾沃基 Milwaukee 芥末 人畜共通",
    snippet: "仔牛下痢最常檢出的病原之一：卵囊小、量少就能感染、氯都殺不死，還會傳給人。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "bvd", sectionName: "BVD 病原與持續感染",
    keywords: "牛病毒性下痢 Bovine Viral Diarrhea (BVD)：病原、傳播與持續感染 病原（ p.39 ） 流行病學（ p.40 ） 傳播（ p.41 ） 致病機轉與免疫（ p.42 ） 胎兒感染的結果（ p.43–45 ） BVD BVDV bovine viral diarrhea 牛病毒性下痢 Pestivirus Flaviviridae BVDV-1 BVDV-2 HoBi CP NCP cytopathic 持續感染 PI persistently infected 120天 先天缺陷 免疫抑制 E2",
    snippet: "BVD 的關鍵在「PI 牛」：胎兒早期感染 NCP 株，出生後終生帶毒、排毒，是牛群裡的病毒工廠。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "bvdforms", sectionName: "BVD 的病型",
    keywords: "BVD 的臨床病型：急性、重度急性、黏膜病 三種出生後的病型（ p.46–48 ） 鑑別：牛瘟與惡性卡他熱（ p.49 ） 急性BVD 重度急性BVD 血小板減少 BVDV-2 黏膜病 mucosal disease MD 100% 牛瘟 惡性卡他熱 MCF 斑馬紋",
    snippet: "三種病型用「誰感染、哪一型病毒、死亡率」區分。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "bvdcontrol", sectionName: "BVD 的預防與控制",
    keywords: "BVD 的預防與控制 控制策略（ p.50 ） BVD控制 淘汰PI 耳刻 ear notch MLV 懷孕牛 根除",
    snippet: "控制 BVD 就是控制 PI 牛：找出來、淘汰、不讓新的進來、保護懷孕母牛。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "wd", sectionName: "牛冬季下痢",
    keywords: "牛冬季下痢 Winter Dysentery (BCoV) 病原（ p.52 ） 臨床表現（ p.53 ） 預防與控制（ p.54 ） 冬季下痢 winter dysentery 牛冠狀病毒 BCoV coronavirus 出血性下痢 乳量下降 無疫苗",
    snippet: "成牛突然整群拉血便、乳量掉一週：牛冠狀病毒。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "rota", sectionName: "牛輪狀病毒",
    keywords: "牛輪狀病毒 Bovine Rotavirus (BRV) 病原（ p.56 ） 致病機轉（ p.57 ） 臨床表現（ p.58–59 ） 控制與預防（ p.60 ） 輪狀病毒 rotavirus BRV Reoviridae 11段 dsRNA A群 絨毛頂端 12-36小時 7-10日齡 疫苗",
    snippet: "1 月齡內仔牛急性下痢最常見的病原：潛伏期極短、感染小腸絨毛頂端。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Comparison 總表 鑑別 腸胃道 比較",
    snippet: "五個腸胃道病放在一起比：病原類型、好發年齡、糞便、人畜共通、疫苗。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（一）腸胃道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_腸胃道疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 牛呼吸道疾病 BRD bovine respiratory disease 運輸熱 shipping fever",
    snippet: "〈Bovine Infectious Disease〉講義第二部分 Respiratory Diseases： 牛呼吸道疾病複合症（bovine respiratory disease, BRD） 的定義與病因，接著逐一講病毒（ 牛疱疹病毒"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "brd", sectionName: "BRD 定義與病因",
    keywords: "牛呼吸道疾病複合症 Bovine Respiratory Disease (BRD) 定義與流行病學（ p.63–64 ） 病因（ p.65 ） BRD shipping fever undifferentiated fever enzootic calf pneumonia 多因子 離乳 運輸 混群 緊迫 Histophilus somni Mycoplasma bovis",
    snippet: "BRD 不是單一病原，而是緊迫、病毒、細菌三者疊加的結果。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "bhv1", sectionName: "BHV-1／IBR",
    keywords: "牛疱疹病毒第 1 型 Bovine Herpesvirus-1 (BHV-1／IBR) 病原（ p.66 ） 發病率與死亡率（ p.67 ） 臨床病型（ p.68 ） 呼吸型 IBR 的表現（ p.69 ） 為什麼 BHV-1 會加重肺炎（ p.70 ） 繁殖失敗與流產（ p.71–72 ） 預防與控制（ p.73–74 ） BHV-1 IBR infectious bovine rhinotracheitis 牛傳染性鼻氣管炎 紅鼻 red nose BHV-5 IPV 傳染性膿疱性外陰陰道炎 流產 6-8個月 潛伏 latency DIVA gE 標記疫苗 MLV 71.6%",
    snippet: "一個病毒、很多病型：呼吸、結膜、生殖、流產、腦炎、乳房炎、新生仔牛全身性感染，還會潛伏。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "brsv", sectionName: "BRSV",
    keywords: "牛呼吸道融合病毒 Bovine Respiratory Syncytial Virus (BRSV) 病原與流行病學（ p.75–76 ） 致病機轉（ p.77 ） 發病率、死亡率與臨床（ p.78–79 ） 病理（ p.80–82 ） 預防與控制（ p.83 ） BRSV bovine respiratory syncytial virus 呼吸道融合病毒 Pneumoviridae 融合細胞 syncytia IgE 肥大細胞 PRDS 陣發性呼吸窘迫症候群 間質性肺炎 61.9%",
    snippet: "6 月齡以下仔牛的病毒性肺炎，冷季、再感染常見；少數會變成致命的過敏型呼吸窘迫。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "pi3", sectionName: "BPIV-3",
    keywords: "牛副流感病毒第 3 型 Bovine Parainfluenza Virus-3 (BPIV-3) 病原（ p.84 ） 致病機轉（ p.85 ） 臨床與病理（ p.86–87 ） BPIV-3 PI-3 parainfluenza 副流感 Respirovirus 肺泡巨噬細胞 支氣管收縮",
    snippet: "自己通常不嚴重，重要性在於替細菌開門。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "mh", sectionName: "Mannheimia haemolytica",
    keywords: "Mannheimia haemolytica 病原（ p.88 ） 毒力因子與病變（ p.89–90 ） Mannheimia haemolytica 白血球毒素 leukotoxin RTX 燕麥細胞 oat cells 纖維素性壞死性肺炎 胸膜肺炎 血清型1 梗塞",
    snippet: "平常住在鼻咽的共生菌，牛一緊迫就往下長，用白血球毒素把肺變成纖維素性壞死。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "pm", sectionName: "Pasteurella multocida",
    keywords: "Pasteurella multocida 病原與病變（ p.91–92 ） Pasteurella multocida A3 D3 地方性仔牛肺炎 enzootic calf pneumonia",
    snippet: "和 Mannheimia 同科、病變相似，但沒有白血球毒素，所以血管傷害少、沒有燕麥細胞。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "control", sectionName: "BRD 的控制",
    keywords: "BRD 的控制與預防 Control & Prevention 減少緊迫（ p.93 ） BRD控制 預先調理 preconditioning arrival processing metaphylaxis 運輸前2-3週疫苗",
    snippet: "控制 BRD 的核心是減少緊迫，並在緊迫來之前把免疫做好。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Comparison 三種呼吸道病毒 兩種巴斯德氏菌科 鑑別 呼吸道病毒 巴斯德氏菌",
    snippet: "三個病毒、兩個細菌各放一張表。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（二）呼吸道疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_呼吸道疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 牛傳染病 其他疾病",
    snippet: "〈Bovine Infectious Disease〉講義第三部分 Other Diseases： 牛流行熱（bovine ephemeral fever, BEF） 、 牛結節疹（lumpy skin disease, LSD） 、 牛瘟"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "bef", sectionName: "牛流行熱 BEF",
    keywords: "牛流行熱 Bovine Ephemeral Fever (BEF) 病原與流行病學（ p.96 ） 致病機轉（ p.97 ） 臨床表現（ p.98–100 ） 預防與控制（ p.101 ） 牛流行熱 BEF bovine ephemeral fever 三日熱 three-day sickness Rhabdoviridae Ephemerovirus 庫蠓 Culicoides 蚊 雙相熱 跛行 丙類",
    snippet: "台灣夏天的牛病：庫蠓與蚊子傳的病毒，燒三天就好，但高產乳牛的乳量損失很大。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "lsd", sectionName: "牛結節疹 LSD",
    keywords: "牛結節疹 Lumpy Skin Disease (LSD) 病原與流行病學（ p.103–104 ） 臨床表現（ p.105–106 ） 預防與控制（ p.107 ） 台灣 2021 年林口案例（ p.108–109 ） 牛結節疹 LSD lumpy skin disease Capripoxvirus Neethling 會陰 結節 吸血昆蟲 林口 金門 2021 減毒疫苗 甲類 WOAH",
    snippet: "吸血昆蟲傳播的痘病毒，全身長硬結節；台灣在 2021 年用全島疫苗壓下來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "rinderpest", sectionName: "牛瘟",
    keywords: "牛瘟 Rinderpest (Cattle Plague) 重點（ p.111 ） 牛瘟 rinderpest cattle plague Morbillivirus 2011 根除 eradicated 甲類",
    snippet: "人類根除的第二個病毒病（第一個是天花），但它的臨床樣貌要記得，因為 BVD 黏膜病看起來很像。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "tb", sectionName: "牛結核病",
    keywords: "牛結核病 Bovine Tuberculosis 病原（ p.113 ） 傳播（ p.114–116 ） 臨床與病理（ p.117–119 ） 診斷與控制（ p.120–121 ） 牛結核 bovine tuberculosis Mycobacterium bovis caprae MTBC 抗酸 肉芽腫 tubercle 乾酪樣壞死 結核菌素試驗 tuberculin PPD SITT CITT 72小時 IFN-γ 生乳 人畜共通",
    snippet: "慢性、多數沒症狀、人畜共通：要靠結核菌素試驗把帶菌牛找出來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Comparison 鑑別 比較",
    snippet: "四個病的病原、傳播與控制一覽。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 4, weekTitle: "牛傳染病（三）其他疾病",
    url: "大四上/反芻動物疾病學/week04_牛傳染病_其他疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 羊傳染病 綿羊 山羊 ovine caprine infectious disease",
    snippet: "六個與綿羊、山羊相關的傳染病： 惡性卡他熱（malignant catarrhal fever, MCF） 、 藍舌病（bluetongue, BT） 、 羊痘與山羊痘（sheeppox & goatpox） 、 山羊關節炎腦炎（capri"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "mcf", sectionName: "惡性卡他熱 MCF",
    keywords: "惡性卡他熱 Malignant Catarrhal Fever (MCF) 病原（ p.3–6 ） 流行病學與傳播（ p.7–8 ） 致病機轉（ p.9 ） 臨床表現（ p.10–14 ） 病理（ p.15 ） 預防與控制（ p.16 ） 惡性卡他熱 MCF malignant catarrhal fever OvHV-2 AlHV-1 CpHV-2 牛羚 wildebeest Macavirus γ疱疹 保毒宿主 終末宿主 dead-end 頭眼型 head-and-eye 角膜水腫 壞死性血管炎 鹿",
    snippet: "羊與牛羚帶著病毒沒事，牛、野牛、鹿被傳到就幾乎必死。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "bt", sectionName: "藍舌病",
    keywords: "藍舌病 Bluetongue (BT) 病原（ p.18 ） 流行病學（ p.21–24 ） 發病率、死亡率與致病機轉（ p.25–26 ） 臨床表現（ p.27 ） 病理（ p.28–30 ） 預防與控制（ p.31 ） 藍舌病 bluetongue BTV Orbivirus Reoviridae 10段dsRNA 29血清型 庫蠓 Culicoides BTV-8 BTV-3 蹄冠炎 coronitis 舌腫 WOAH 台灣血清盛行率 32.7%",
    snippet: "庫蠓傳的病毒，牛帶著病毒擴增，綿羊才是病得重的那個。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "pox", sectionName: "羊痘與山羊痘",
    keywords: "羊痘與山羊痘 Sheeppox & Goatpox 病原與經濟損失（ p.33–34 ） 致病與流行病學（ p.35 ） 臨床表現（ p.36–38 ） 病理（ p.39–40 ） 預防與控制（ p.42 ） 羊痘 山羊痘 sheeppox goatpox Capripoxvirus SPPV GTPV 痂皮 羊痘細胞 sheeppox cells 包涵體 環狀免疫 ring vaccination 交叉保護 非疫國 2023 甲類",
    snippet: "和牛結節疹同屬 Capripoxvirus：高度接觸傳染、痂皮裡病毒能活好幾個月，一種疫苗可以保護三種病。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "cae", sectionName: "山羊關節炎腦炎 CAE",
    keywords: "山羊關節炎腦炎 Caprine Arthritis Encephalitis (CAE) 病原與流行病學（ p.44–46 ） 傳播（ p.47 ） 致病機轉（ p.48 ） 臨床表現（ p.49–50 ） 病理（ p.51–59 ） 預防與控制（ p.60 ） 山羊關節炎腦炎 CAE CAEV caprine arthritis encephalitis Lentivirus SRLV Maedi-Visna OPP 初乳 巴氏殺菌乳 白質腦脊髓炎 腕關節炎 水囊瘤 硬乳房 間質性肺炎 61.7% 98.5%",
    snippet: "喝初乳就感染、一輩子帶毒，多數不發病；控制只能從「出生就把小羊帶走」做起。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "qfever", sectionName: "Q 熱",
    keywords: "Q 熱 Q Fever 概述（ p.62–63 ） 病原（ p.64–65 ） 傳播（ p.66–67 ） 致病機轉（ p.68 ） 臨床表現（ p.69 ） 病理（ p.70–71 ） 診斷（ p.72–73 ） 預防與控制（ p.74 ） Q熱 Q fever Coxiella burnetii 小細胞型 大細胞型 第四類法定傳染病 氣膠 胎盤 10^9 P3 Phase II IgM IFA 心內膜炎 屠宰場熱",
    snippet: "反芻獸多半沒症狀，但胎盤裡的菌量驚人，而且吸一口氣膠就能讓人生病。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "eae", sectionName: "母羊地方性流產 EAE",
    keywords: "母羊地方性流產 Enzootic Abortion of Ewes (EAE) 概述與病原（ p.76–77 ） 傳播與流行病學（ p.78–79 ） 致病機轉（ p.80 ） 臨床表現（ p.81 ） 病理（ p.82–84 ） 診斷（ p.85–86 ） 預防與控制（ p.87 ） 母羊地方性流產 EAE enzootic abortion of ewes Chlamydophila abortus Chlamydia 原質體 EB 網狀體 RB 流產胎盤 最後2-3週 長效 oxytetracycline 台灣山羊流產 26.1%",
    snippet: "潛伏在母羊體內，懷孕時被喚醒，在最後 2–3 週流產；流產的胎盤是最大的傳染源。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 Comparison 保毒宿主與發病宿主 Q 熱 vs 母羊地方性流產 四個病毒病 保毒宿主 Q熱 vs EAE 流產 鑑別",
    snippet: "三張表：誰是保毒者、兩個流產病、四個病毒病。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 5, weekTitle: "羊傳染病",
    url: "大四上/反芻動物疾病學/week05_羊傳染病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 綿羊 山羊 理學檢查 臨床病理 sheep goat physical examination clinical pathology 余品奐 do no harm",
    snippet: "前半是 綿羊與山羊的理學檢查 ：病史 → 遠觀 → 體態評分 → 頭頸、眼、口、牙 → 聽診（心、肺、鼻竇、氣管）→ 腸胃、泌尿生殖 → 蹄與關節 → 淋巴結 → 乳房。後半是 臨床病理 ：保定與採血、體液與電解質、酸鹼（鹼缺乏與陰離子間隙"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "teacher", sectionName: "關於余品奐老師",
    keywords: "關於余品奐老師 經歷與專長（補充） 余品奐 Yu Pin-Huan 臺大 特殊寵物 野生動物 保育醫學 大動物及經濟動物科",
    snippet: "先認識老師：了解老師的背景，就懂為什麼這堂課把理學檢查和臨床病理放在一起，而且一直強調「do no harm」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "approach", sectionName: "病史、遠觀與 BCS",
    keywords: "病史、遠觀與體態評分 Signalment, History, Distance Exam & BCS 動物基本資料與病史（ p.3 ） 遠觀（ p.4 ） 體態評分 BCS（ p.5–6 ） 病史 遠觀 步態 平衡 被毛 BCS 體態評分 腰椎 棘突 橫突 loin eye",
    snippet: "先問、先看，再動手；羊的 BCS 要摸腰椎，因為長毛會騙人。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "head", sectionName: "頭頸、眼、口、牙",
    keywords: "頭頸、眼睛、口腔與牙齒 Head & Neck, Eye, Oral Cavity, Teeth 頭頸部（ p.7–8 ） 眼睛（ p.9 ） 口腔與牙齒（ p.10–12 ） 下頜水腫 bottle jaw 瓶頸 低蛋白 寄生蟲 甲狀腺腫 goiter 缺碘 胸腺 milk goiter 唾液腺膿瘍 FAMACHA 貧血 黃疸 銅中毒 紅眼病 Mycoplasma conjunctivae 口蹄疫 藍舌病 腭裂 酮酸中毒 牙齒 估年齡 捻轉胃蟲 Haemonchus",
    snippet: "頭頸部是羊最容易看出全身問題的地方：下巴腫可能是寄生蟲，眼結膜蒼白是貧血，黃疸可能是銅中毒。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "auscult", sectionName: "TPR 與聽診叩診",
    keywords: "生命徵象、聽診與叩診 TPR & Auscultation 生命徵象（ p.13 表） 聽診位置（ p.13 ） 鼻竇叩診（ p.14 ） 氣管與喉（ p.15 ） 綿羊 山羊 體溫 心跳 呼吸 TPR 39-40 38-40 小羊 lamb kid 心臟聽診 4-5肋 肺野 5-11肋 鼻竇 叩診 牙根膿瘍 去角 氣管 咳嗽",
    snippet: "羊的正常值要和牛分開記；山羊的體溫範圍比綿羊寬。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "gi", sectionName: "腸胃與泌尿生殖",
    keywords: "腸胃道與泌尿生殖道 Gastrointestinal & Urogenital 腹部輪廓與分區（ p.16 ） 泌尿生殖道（ p.17 ） 腹部輪廓 瘤胃 1-2次/分 左腰旁窩 皺胃 懷孕 尿結石 urolithiasis 尿道突 urethral process S狀彎曲 去勢公羊 Ca:P 2:1 氯化銨 包皮 陰囊 外陰",
    snippet: "從後面看腹部輪廓，就能猜是哪個器官出問題；公羊排尿用力要先想到尿結石。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "msk", sectionName: "蹄、關節、淋巴、乳房",
    keywords: "肌肉骨骼、淋巴與乳房 Musculoskeletal, Lymphatic & Mammary 蹄的分區與修蹄（ p.18–19 ） 腐蹄病 vs 趾間皮膚炎（ p.19–20 ） 關節（ p.21 ） 淋巴系統（ p.22 ） 乳房（ p.23 ） 腐蹄病 foot rot Dichelobacter nodosus Fusobacterium necrophorum 趾間皮膚炎 foot scald 蹄膿瘍 修蹄 CAE 水囊瘤 hygroma 乾酪樣淋巴結炎 CLA Corynebacterium pseudotuberculosis thin ewe syndrome 乳房檢查",
    snippet: "羊的跛行大多在蹄；體表膿瘍先想乾酪樣淋巴結炎；乳房要兩側對比。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "restraint", sectionName: "保定與採血",
    keywords: "保定與採血 Restraint & Blood Collection 保定與採血（ p.25–27 ） 保定 採血 頸靜脈",
    snippet: "臨床病理的第一步是安全地拿到好的檢體。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "fluid", sectionName: "體液、電解質與酸鹼",
    keywords: "體液、電解質與酸鹼 Fluid, Electrolyte & Acid–Base 體液分布（ p.28 ） ECF 與 ICF 的平衡（ p.29 ） 脫水與鈉（ p.30–31 ） 鉀與氯（ p.32 ） 酸鹼判讀三步驟（ p.33–34 ） 鹼缺乏與碳酸氫鹽補充（ p.35 ） 陰離子間隙（ p.36–37 ） 體液分布 ICF 40% ECF 20% 脫水 低張 高張 等張 低血鈉 高血鈉 鉀 氯 酸鹼 鹼缺乏 base deficit 碳酸氫鈉 0.6 0.3 陰離子間隙 anion gap AG 12-16 乳酸 酮酸 尿毒",
    snippet: "脫水幾乎是所有病的共同表現；要補多少水、多少碳酸氫鹽，靠這一節的公式。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "mineral", sectionName: "鈣、磷、鎂",
    keywords: "鈣、磷、鎂 Calcium, Phosphorus & Magnesium 鈣（ p.38 ） 乳熱與草痙攣（ p.39 ） 低血鈣 6 mg/dL 4 mg/dL 乳熱 parturient paresis 綿羊產前1個月 草痙攣 grass tetany 低血鎂 妊娠毒血症",
    snippet: "羊的乳熱發生時間和牛不一樣：綿羊在產前一個月。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "heme", sectionName: "血液學",
    keywords: "血液學 Hematology 山羊紅血球（ p.40 ） 正常值（ p.41 表） 貧血（ p.41–42 ） 白血球（ p.43–46 ） 山羊紅血球 小 溶血 MCV 15-26 EDTA 真空採血管 正常值 貧血 銅 洋蔥 蕨類 Heinz body 壓力白血球像 stress leukogram 淋巴球 嗜中性球 纖維蛋白原 羊駝 銅中毒 gunmetal kidney",
    snippet: "山羊的紅血球很小、很容易破：採血與機器判讀都要特別注意。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "chem", sectionName: "生化與乳酸",
    keywords: "生化與乳酸 Chemistry Profile & Lactate 血糖（ p.48 ） 腎指標（ p.49 ） 肝酶（ p.50 ） 蛋白（ p.51 ） 乳酸（ p.52 ） 血糖 50-75 mg/dL 腸毒血症 李斯特菌 妊娠毒血症 BUN 瘤胃回收 肌酸酐 尿腹 uroabdomen 1.5-2倍 尿比重 1.025 ALT GGT AST CK 初乳GGT A/G ratio 低球蛋白 L-乳酸 D-乳酸 瘤胃酸中毒",
    snippet: "反芻獸的血糖、BUN、ALT 都和犬貓不一樣：照搬犬貓的判讀會誤診。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "yu2", sectionName: "第二堂共筆：小羊與代謝病",
    keywords: "余品奐老師第二堂（共筆）：小羊、代謝異常、輸液與尿檢 小羊的被動免疫 新生兒敗血症 新生兒下痢的分級與輸液計算 成羊瘤胃酸中毒與腸毒血症 僵直、低血鈣與低血鎂 輸液途徑與腸外營養 尿檢 余品奐 共筆 小羊 被動免疫 800 mg/dL 新生兒敗血症 ceftiofur flunixin 新生兒下痢 分級 鹼缺乏 輸液計算 瘤胃酸中毒 仙貝 腸毒血症 Clostridium perfringens 抗毒素 妊娠毒血症 calcium borogluconate 低血鎂 氯化鎂 PPN TPN 再餵食症候群 尿檢 free catch 尿比重 尿pH 反常性酸尿 酮體 試紙 潛血 肌紅素",
    snippet: "本學期講義沒有這一堂；以下整理自 2022 年第五週共筆（余品奐老師），是本頁體液、酸鹼、鈣鎂與生化的臨床應用。重點：先穩定（水、離子、酸鹼），再處理病因。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "takehome", sectionName: "Take home 與比較",
    keywords: "Take Home Message 與比較整理 羊 vs 牛 vs 犬貓：判讀差異 take home message 羊 vs 牛 vs 犬貓",
    snippet: "把老師的結語，和本頁最容易考的「羊 vs 牛 vs 犬貓」差異放在一起。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "guokao", sectionName: "相關國考題",
    keywords: "相關國考題（專技高考獸醫傳染病學） 國考 捻轉胃蟲 腐蹄病 Dichelobacter 山羊關節炎腦炎 乾酪樣淋巴腺炎 Mycoplasma putrefaciens",
    snippet: "從民國 97–115 年專技高考「獸醫傳染病學」挑出和本講義主題相關的題目，附官方答案與解析。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "examdir", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: ""
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 6, weekTitle: "綿羊與山羊的理學檢查與臨床病理",
    url: "大四上/反芻動物疾病學/week06_羊理學檢查.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題 碳酸氫鹽計算 陰離子間隙計算",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 乳房結構 泌乳生理 udder lactation 李國華",
    snippet: "李國華老師乳房炎系列的基礎篇： 乳房的四個系統 、 乳腺泡—乳管—乳頭 的構造、 乳頭管 如何擋住細菌、 乳腺發育 的荷爾蒙，以及 催產素 控制的 排乳反射 與擠乳時機。乳房炎本身見 乳房炎頁 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "structure", sectionName: "乳房與支持系統",
    keywords: "乳房的組成與支持系統 Udder & Supporting System 乳房的四大系統（ p.3 ） 支持系統（ p.4–6 ） 乳房四大系統 支持系統 中央懸韌帶 側懸韌帶 乳溝 分房膜 四乳區 前乳房附著 後乳房附著",
    snippet: "乳房是一個完整的器官：先看它怎麼「掛」在身上，再看裡面怎麼分成四區。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "secretion", sectionName: "分泌與乳管系統",
    keywords: "分泌系統與乳管系統 Secretory & Duct System 分泌系統（ p.7–9 ） 乳管系統（ p.10 ） 乳腺泡 分泌細胞 肌上皮細胞 乳管 乳腺蓄乳池 400 mL 乳頭腔 30-40 mL 400-500 公斤血液",
    snippet: "乳汁在乳腺泡裡合成，一路經乳管匯到乳池；每做一公斤乳，要有幾百公斤血流過乳房。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "teat", sectionName: "乳頭與乳頭管",
    keywords: "乳頭結構與乳頭管 Teat & Teat Canal 乳頭結構（ p.11 ） 乳頭管的兩道防線（ p.12 ） 乳頭管 teat canal 括約肌 sphincter 角質層 keratin 藥浴",
    snippet: "乳頭管是細菌進入乳房唯一的門，有兩道防線。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "development", sectionName: "乳腺發育",
    keywords: "乳腺的發育 Mammary Development 各階段的荷爾蒙（ p.13 ） 乳腺組織的生長曲線（ p.14–15 ） 乳腺發育 動情素 生長素 助孕素 泌乳素 腎上腺皮質固醇 乳管生長 乳腺泡 首次懷孕",
    snippet: "乳管先長、乳腺泡後長，首次懷孕才是爆發期；每一步都有不同的荷爾蒙。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "letdown", sectionName: "排乳反射與擠乳時機",
    keywords: "泌乳的神經與內分泌調控 Milk Let-down 排乳反射的路徑（ p.16–17 ） 催產素的時間（ p.18–20 ） 泌乳曲線（ p.21 ） 排乳反射 milk let-down 催產素 oxytocin 腦下垂體後葉 鼠蹊部神經 外陰動脈 肌上皮細胞收縮 20-40秒 2-10分鐘 前榨 過搾乳 腎上腺素 泌乳曲線",
    snippet: "擠乳不是把乳池抽空，而是抓住催產素的那幾分鐘。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "hormone", sectionName: "賀爾蒙表格統整",
    keywords: "賀爾蒙 激素 荷爾蒙 動情素 生長素 助孕素 泌乳素 腎上腺皮質固醇 催產素 腎上腺素 乳管 乳腺泡 乳腺發育 牛乳分泌 排乳 統整 表格",
    snippet: "發育（動情素、生長素、助孕素、泌乳素、皮質固醇）、分泌（泌乳素、皮質固醇）、排乳（催產素，腎上腺素抑制）的賀爾蒙總表、階段對照矩陣與易混淆處。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: "依講義推測的出題方向與答題重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 7, weekTitle: "乳牛乳房結構與泌乳生理",
    url: "大四上/反芻動物疾病學/week07_乳房結構與泌乳生理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 牛乳房炎 bovine mastitis 李國華 360億美元",
    snippet: "五個部分： 前言 （經濟損失）→ 定義 （乳腺發炎、免疫反應）→ 症狀及原因 （誘因、病原、乳汁變化、體細胞）→ 檢查及治療 （視診觸診、CMT、熱像儀、分類、現場流程、軟膏、各型治療、壞疽性與女牛乳房炎）→ 預防及管理 （傳染性 vs 環"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "intro", sectionName: "前言與定義",
    keywords: "前言、定義與免疫反應 Introduction & Definition 前言（ p.3 ） 定義（ p.4–5 ） 免疫反應（ p.6–7 ） 乳房炎定義 乳腺發炎 乳頭管 先天免疫 巨噬細胞 TNF IL-8 嗜中性球 ROS Th1 Th2",
    snippet: "乳房炎就是乳腺發炎，通常是細菌從乳頭管進來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "cause", sectionName: "發生要因與病原",
    keywords: "乳房炎的發生要因與病原 Causes & Pathogens 三大要因（ p.8 ） 誘因（ p.9 ） 常見病原與來源（ p.10–11 ） 乳房炎要因 牛 人 環境 誘因 晚秋早春 端午節 過度榨乳 病原菌來源 Staphylococcus aureus Streptococcus agalactiae dysgalactiae uberis coliforms",
    snippet: "乳房炎是「牛、人、環境」三圈交疊的多因子病。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "signs", sectionName: "症狀、乳汁與體細胞",
    keywords: "臨床症狀、乳汁變化與體細胞數 Signs, Milk & SCC 臨床症狀（ p.12 ） 亞臨床乳房炎（ p.13 ） 乳汁的變化（ p.14 ） 體細胞數 SCC（ p.15–16 、 p.36 ） 臨床症狀 亞臨床乳房炎 subclinical mastitis SCM 15-40倍 乳汁變化 體細胞數 SCC 20萬 50萬 bulk tank 75萬 40萬 巨噬細胞 嗜中性球 導電度",
    snippet: "看得到的臨床型只是冰山一角；看不到的要靠體細胞數。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "exam", sectionName: "視診、觸診與乳汁檢查",
    keywords: "乳房炎檢查：視診、觸診、乳汁檢查 Examination 視診（ p.18 ） 觸診（ p.19–21 ） 乳汁檢查（ p.22–29 ） CMT 原理與判讀（ p.25 、 p.30–34 ） 乳房炎檢查 視診 觸診 過榨乳 乳頭口損傷 pH 6.2-6.7 檢乳杯 strip cup CMT California mastitis test Schalm 界面活性劑 DNA 凝集 判讀表 血乳",
    snippet: "三種檢查：看乳房、摸乳房、驗乳汁；牧場最常用的是 CMT。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "instrument", sectionName: "熱像儀與自動化 SCC",
    keywords: "熱像儀、體細胞自動測定與臨床／潛在型的關係 熱像儀（ p.35 ） 體細胞數自動化測定（ p.36–37 ） 臨床型與潛在型的關係（ p.38 ） 熱像儀 thermography 乳房溫度 Fossomatic 體細胞自動測定 臨床型80%由潛在型轉移",
    snippet: "儀器能幫忙找出看不到的乳房炎；而且大部分臨床型都是從潛在型變來的。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "pathogen", sectionName: "傳染性 vs 環境性",
    keywords: "細菌性乳房炎的分類與各病原 Contagious vs Environmental 分類（ p.39 ） 各病原（ p.40–46 ） 傳染性乳房炎 contagious 環境性乳房炎 environmental 金黃色葡萄球菌 小膿瘍 盲乳 淘汰 無乳鏈球菌 Mycoplasma bovis 化膿性棒狀桿菌 Trueperella 大腸菌群 內毒素 綠膿桿菌 黴菌性乳房炎 CNS 乾乳期",
    snippet: "病原住在乳房還是住在環境，決定了它怎麼傳、何時感染、怎麼治。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "workflow", sectionName: "現場流程與軟膏施用",
    keywords: "現場處理流程、抗生素軟膏施用與採樣 現場處理流程（ p.49 ） 抗生素軟膏施用（ p.50 ） 乳樣採集（ p.51–53 ） 現場處理流程 標記 最後擠乳 廢乳 老病號 抗生素軟膏 intramammary 70-75%酒精 10秒 插入3公分 按摩 藥浴 採樣",
    snippet: "牧場上發現乳房炎牛之後的標準動作。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "treatment", sectionName: "各型治療方針",
    keywords: "各類型乳房炎的治療 Treatment 各類型的治療方針（ p.54 ） 臨床型的治療方法（ p.55 ） 依嚴重度分級（ p.56–57 ） 軟膏的頻率、天數與停藥期（ p.58 ） 急性乳房炎與乳房淋水（ p.59–61 ） 治療方針 甚急性 急性 慢性 潛在性 冷濕布 熱濕布 乳房淋水 每天4次擠乳 高張食鹽水 7.2% NaCl 林格氏液 活性碳 內毒素休克 NSAIDs flunixin meloxicam culture-based therapy 選擇性治療 停藥期 cephapirin cefquinome ampicillin cloxacillin",
    snippet: "依嚴重度選治療：越嚴重越要全身性，越輕越要考慮「不用抗生素」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "gangrene", sectionName: "壞疽性乳房炎",
    keywords: "壞疽性乳房炎 Gangrenous Mastitis 原因、症狀與治療（ p.62–63 ） 壞疽性乳房炎 gangrenous mastitis 大腸菌群 紫紅 冷感 咖啡色乳 外陰部動脈注射 切除乳頭 OTC",
    snippet: "分娩後數日、乳房變紫變冷、擠出氣體與咖啡色乳：這是會要命的乳房炎。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "heifer", sectionName: "女牛乳房炎",
    keywords: "女牛乳房炎 Heifer Mastitis 原因與症狀（ p.70 ） 女牛乳房炎 heifer mastitis 仔牛互相吸吮 維生素A 產後無乳",
    snippet: "還沒生產的牛也會得乳房炎，而且可能讓第一胎一開始就沒乳。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "prevent", sectionName: "預防方針與管理",
    keywords: "乳房炎的預防與管理 Prevention 預防方針（ p.71–72 ） 農傳媒整理的七項（ p.73 ） 傳染性乳房炎的管理（ p.74–76 ） 環境性乳房炎的管理（ p.77–79 ） 乾乳期的重要性（ p.80 ） 乳房炎預防 消滅感染源 抑制傳播 真空壓 一牛一巾 前藥浴 20-30秒 後藥浴 分群擠乳 黴漿菌手套 環境鏈球菌 墊料 乾乳牛治療 J-5疫苗 維生素E 硒 40-50%乾乳期 飼養密度9成 15公斤提早乾乳",
    snippet: "預防的兩條主線：消滅感染源、抑制傳播；再分傳染性與環境性各自加強。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "taiwan", sectionName: "台灣藥敏資料",
    keywords: "台灣牧場乳房炎藥物敏感試驗（光泉公司） 光泉 藥物敏感試驗 enrofloxacin ceftiofur amoxicillin polymyxin B 桿菌 Klebsiella Prototheca",
    snippet: "台灣衛星牧場乳樣的分離菌與「最有效藥物」比例。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "homework", sectionName: "家庭作業",
    keywords: "家庭作業：牛群乳房炎 20% 怎麼辦？ 家庭作業 100頭 20% 臨床性乳房炎 處置",
    snippet: "老師的作業（ p.86 ）：泌乳牛 100 頭、臨床性乳房炎發生率 20%，酪農找獸醫解決，你會怎麼處置？以下依講義內容整理一份作答架構（推論）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "guokao", sectionName: "相關國考題",
    keywords: "相關國考題（專技高考獸醫傳染病學） 國考 CMT 體細胞 接觸傳染性 黴漿菌 CAMP test 無乳鏈球菌 壞疽性乳房炎 E. coli S. aureus 乾乳治療",
    snippet: "從民國 97–115 年專技高考「獸醫傳染病學」挑出的牛乳房炎題目，附官方答案。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "examdir", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 考試方向 推測",
    snippet: ""
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 8, weekTitle: "牛乳房炎與預防管理",
    url: "大四上/反芻動物疾病學/week08_乳房炎與預防管理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 Practice Quiz 練習題",
    snippet: "練習題：選擇、是非、簡答、臨床情境題（答案點開顯示）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "overview", sectionName: "總覽：年份 × 老師",
    keywords: "期中考古 季昭華 許凱程 余品奐 2016 105 106 108 2021 2022 2023 年份 老師 題型 反芻動物疾病學 期中考古",
    snippet: "三位老師各年期中出題總覽：季（繁殖、仔牛）、許（代謝、瘤胃過酸、乳房炎）、余（羊理學檢查、輸液計算）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "ji-style", sectionName: "季昭華：出題特色",
    keywords: "季昭華 2009 題庫 是非題 重複 考古 反芻動物疾病學 期中考古",
    snippet: "季昭華題庫型，是非題為主，2023 與 2022 基本一模一樣；背 2009 題庫。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "ji-bank", sectionName: "季昭華：是非題與填空整合表（題庫）",
    keywords: "季昭華 是非題 配種齡 12-15 第一期陣痛 破水 初回發情 45 初回授精 60-70 分娩間隔 PGF2α 惡露 尾位 乾乳期 初乳 24小時 反芻動物疾病學 期中考古",
    snippet: "合併 2009 題庫與各年考古的是非題整合表，附答案、修正與出現年份。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "ji-fill", sectionName: "季昭華：填空簡答與 106 新考",
    keywords: "仔牛下痢 病毒 細菌 寄生蟲 尾位 吸入性肺炎 斷奶 發情同期化 progesterone 時間軸 反芻動物疾病學 期中考古",
    snippet: "下痢病毒細菌寄生蟲填空、尾位生產危險原因、106 新考（斷奶、初發情、同期化）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "xu-years", sectionName: "許凱程：各年出題",
    keywords: "許凱程 四大疾病 NEFA 瘤胃過酸 鼓脹 乳房炎 脫臼 考古 2023 挖空 反芻動物疾病學 期中考古",
    snippet: "許凱程各年考題：四大疾病、NEFA、瘤胃過酸、鼓脹、乳房炎細菌、髖關節脫臼與神經。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "xu-ans", sectionName: "許凱程：答案要點",
    keywords: "NEFA 酮症 脂肪肝 瘤胃過酸 D-乳酸 S. bovis 鼓脹 frothy free-gas 乳房炎 接觸型 環境型 髖關節脫臼 閉鎖孔 閉鎖神經 坐骨神經 腓神經 反芻動物疾病學 期中考古",
    snippet: "NEFA 致病機轉、瘤胃過酸機轉與 pH、鼓脹區分、乳房炎細菌分類、脫臼三方向與神經。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "yu-years", sectionName: "余品奐：各年出題",
    keywords: "余品奐 頭頸腫脹 下痢小羊 重碳酸 乳熱 齒式 腎功能 尿酮 考古 要讀書 反芻動物疾病學 期中考古",
    snippet: "余品奐各年考題：頭頸腫脹鑑別、小羊下痢與輸液計算、腎功能、尿檢、乳酸、腹部鑑別。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "yu-ans", sectionName: "余品奐：答案要點與計算",
    keywords: "頭頸腫脹 8 類 nasal bot thymus bottle jaw 缺水量 重碳酸 BE 0.6 30.6 mEq 240 mL 乳熱 鈣 鎂 BUN 肌酸酐 USG 尿酮 反芻動物疾病學 期中考古",
    snippet: "頭頸腫脹八類、脫水與重碳酸計算（17×0.6×3＝30.6）、乳熱、腎功能與尿檢、各題答案要點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "freq", sectionName: "跨年高頻主題：優先背這些",
    keywords: "高頻 考點 優先度 季昭華 許凱程 余品奐 NEFA 乳房炎 頭頸腫脹 輸液計算 反芻動物疾病學 期中考古",
    snippet: "跨年重複出現的主題與讀書順序。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "caveat", sectionName: "資料可信度與各版本不一致處",
    keywords: "不一致 待確認 初乳量 PGF2α 脫臼神經 瘤胃 pH 重碳酸 10.2 反芻動物疾病學 期中考古",
    snippet: "考古答案多為學長姐版本，列出版本不一致與待確認處。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/反芻動物疾病學/期中考古.html",
    section: "practice", sectionName: "考古題練習（照原題，先寫再核對）",
    keywords: "考古題 練習 原題 先寫再核對 許凱程 余品奐 季昭華 NEFA 瘤胃過酸 鼓脹 乳房炎 頭頸腫脹 重碳酸 腎功能 尿檢 自我測驗 反芻動物疾病學 期中考古",
    snippet: "期中考古照原題列出（許凱程、余品奐、季昭華），點開核對答案要點；另有 91 題即時作答的期中考古自我測驗。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 講義的疾病地圖 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "這一講的大方向 這是什麼 牛 不是感染造成 的消化道疾病，依解剖位置由前往後： 前胃 （瘤胃、網胃、瓣胃）→ 皺胃 → 小腸 → 盲腸 。多數和 飼料 （精料太…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "pe", sectionName: "檢查前：輪廓與 ping",
    keywords: "檢查前：輪廓與 ping 檢查前的觀察：腹部輪廓與 ping Pre-Examination 從後方看腹部輪廓 Ping 的位置 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "還沒碰到牛， 站在正後方看腹部輪廓 就能縮小鑑別；再用叩診聽診找 ping，決定是哪個臟器有氣。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "indigestion", sectionName: "急性消化不良",
    keywords: "急性消化不良 急性消化不良 Acute Indigestion 單純急性消化不良 Simple Acute Indigestion 中度到重度急性瘤胃消化不良 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "最輕的一型：吃了不對的東西或運動變慢，瘤胃（或小腸）暫時罷工。重一點就接近乳酸酸中毒。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "lactic", sectionName: "急性乳酸酸中毒",
    keywords: "急性乳酸酸中毒 猛爆性急性乳酸性瘤胃酸中毒 Fulminant Acute Lactic Rumen Acidosis 別名與原因 致病機轉 臨床症狀與輔助檢查 治療 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "消化不良最嚴重的一型。關鍵數字： 6 小時 內開始產乳酸、瘤胃 pH 4.5–5.0 、心跳 90–120 、呼吸 50–80 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "sara", sectionName: "亞急性瘤胃酸中毒 SARA",
    keywords: "亞急性瘤胃酸中毒 SARA 亞急性至慢性瘤胃酸中毒 Subacute Ruminal Acidosis (SARA) 機轉與後果 量瘤胃 pH 的時機 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "不會一夕之間倒下，而是整群牛慢慢出問題：肝膿瘍、蹄葉炎、乳脂下降、皺胃病變。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "bloat", sectionName: "瘤胃鼓脹",
    keywords: "瘤胃鼓脹 急性瘤胃鼓脹 Acute Bloat 兩型比較 臨床症狀 套管針穿刺 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "一句話分兩型： 插胃管能放氣＝游離氣體性；不能＝泡沫性 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "hardware", sectionName: "創傷性網胃腹膜炎",
    keywords: "創傷性網胃腹膜炎 創傷性網胃腹膜炎 Traumatic Reticuloperitonitis (TRP, Hardware Disease) 病因 臨床症狀 輔助檢查 治療 後遺症與預防 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "牛吃東西不挑，金屬異物掉進網胃、刺穿胃壁。記住： 鐵絲 5–15 cm、24–48 小時到網胃、懷孕末期、低氯低鉀代謝性鹼中毒、磁鐵 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "vagus", sectionName: "迷走神經性消化不良",
    keywords: "迷走神經性消化不良 迷走神經性消化不良 Vagus Indigestion 定義與原因 臨床症狀 檢查與治療 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "不是單一疾病，而是「迷走神經受損 → 前胃或皺胃排空障礙」的總稱。招牌是 L 形瘤胃 與 心搏過緩 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "abomasum", sectionName: "皺胃移位與潰瘍",
    keywords: "皺胃移位與潰瘍 皺胃移位與皺胃潰瘍 Abomasal Displacement & Ulcers 皺胃移位與扭轉（照片頁） 皺胃潰瘍 Abomasal Ulcers 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "講義的皺胃疾病列了五項：移位、RDA 後扭轉、潰瘍、瘻管、阻塞。移位只有照片；潰瘍有完整文字。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "impaction", sectionName: "皺胃阻塞",
    keywords: "皺胃阻塞 皺胃阻塞 Abomasal Impaction 治療與預後 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "續發性比原發性常見；最常見原因是 TRP 與穿孔性潰瘍造成的腹膜炎。外觀和迷走神經性消化不良一樣。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "si", sectionName: "小腸阻塞",
    keywords: "小腸阻塞 小腸阻塞 Obstructive Diseases of the Small Intestine 原因 臨床症狀 診斷 鑑別診斷（會腹痛的病） 治療 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "最實用的一句： 還在大量排便的牛，不是小腸阻塞 。治療只有一條路：右側剖腹。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "cecum", sectionName: "盲腸擴張與扭轉",
    keywords: "盲腸擴張與扭轉 盲腸擴張與扭轉 Cecal Dilatation and Volvulus 機轉與流行病學 症狀與診斷 內科或手術 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "直腸檢查「手腕一進去就摸到」；內科或開刀看五個條件； 預後好 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 酸鹼與電解質 腹部輪廓與 ping 內科 vs 手術（側別） 容易混淆的數字 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "把整份講義壓成三張表：酸鹼、腹部輪廓與 ping、內科 vs 手術。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向 考試方向（推測） 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "依講義紅字、星號與底線推測，不是考古題。許凱程老師期中考古「考古率高、愛考機轉」，可參考 期中考古頁 的出題型態。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 許凱程 消化不良 indigestion 乳酸酸中毒 grain overload SARA 鼓脹 bloat 創傷性網胃腹膜炎 TRP hardware disease 迷走神經性消化不良 vagus indigestion 皺胃移位 LDA RDA 皺胃潰瘍 皺胃阻塞 小腸阻塞 HBS 盲腸擴張 cecal volvulus",
    snippet: "先自己寫，再點開核對。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 9, weekTitle: "非傳染性腸胃道疾病",
    url: "大四上/反芻動物疾病學/week09_非傳染性腸胃道疾病.html",
    section: "vocab", sectionName: "英文單字表",
    keywords: "英文單字表 vocabulary 字根 forestomach rumen ／ reticulum ／ omasum ／ abomasum ping eructation stasis ／ atony colic indigestion lactic acidosis grain overload SARA bloat ／ tympany traumatic reticuloperitonitis vagal indigestion abomasal displacement volvulus ／ torsion ulcer ／ melena impaction intussusception hemorrhagic bowel syndrome dilatation paradoxical aciduria hypochloremic hypokalemic metabolic alkalosis laxative ／ ruminotoric rumenotomy ／ rumen lavage trocharization transfaunation laparotomy",
    snippet: "講義與考題英文術語：字根拆解、中文、本頁重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "這一講的大方向 這是什麼 牛「站不起來、走不好」的非感染性原因： 倒牛（downer cow） 、躺太久造成的 肌肉病變與腔室症候群 、 髖關節脫臼 、分娩或壓…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "downer", sectionName: "倒牛 Downer cow",
    keywords: "倒牛 Downer cow 倒牛（起立不能牛）Downer Cow Syndrome 定義與主因 躺臥造成的續發傷害 CK 與 AST 判斷預後 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "「補了鈣還是站不起來，又找不到明顯原因」的牛。關鍵是：原本的病可能好了，但躺下造成的傷害讓牠起不來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "compartment", sectionName: "腔室症候群",
    keywords: "腔室症候群 腔室症候群 Compartment Syndrome 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "躺太久，被壓在下面的那隻腳缺血腫脹。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "hip", sectionName: "髖關節脫臼",
    keywords: "髖關節脫臼 髖關節脫臼 Dislocated Hip (Coxofemoral Luxation) 三個脫臼方向 診斷與預後 閉鎖式整復與 Ehmer 吊帶 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "三個方向、一個比例（80%）、一個時限（24 小時）、一條神經（閉孔神經）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "case", sectionName: "整復病例（柳營）",
    keywords: "整復病例（柳營） 股關節脫臼的整復及經過（台南柳營病例） 整復順序（p.11） 病例經過（投影片照片說明） 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "講義 p.9–28 是一個真實病例： 2011 年 9 月 19 日 ，台南柳營某牧場一頭乳牛 右側前上方（前背側）髖關節脫臼 ，由中華民國酪農協會技術顧問、獸醫學博士 香本穎利 整復（2011-09-27 報告）。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "nerve", sectionName: "周邊神經麻痺",
    keywords: "周邊神經麻痺 周邊神經麻痺 Peripheral Paralyses 總表 閉孔神經麻痺的處置 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "五條神經：先記 神經根 ，再記 怎麼受傷 和 站姿 。後肢四條都和 分娩 有關。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "fracture", sectionName: "骨折",
    keywords: "骨折 骨折 Fractures 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "年輕的牛值得固定，成牛長骨骨折通常不治療；遠端趾骨骨折常見、劇痛。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "compare", sectionName: "鑑別比較",
    keywords: "鑑別比較 躺臥或跛行的牛，怎麼分 數字 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "躺臥的牛：先排除代謝原因，再看哪隻腳、什麼姿勢。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向 考試方向（推測） 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "依講義紅字與底線推測，不是考古題。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 許凱程 Locomotor downer cow 倒牛 起立不能 CK AST 肌紅素尿 腔室症候群 compartment syndrome 髖關節脫臼 hip dislocation Ehmer sling Rompun xylazine Trazolin tolazoline 閉孔神經 obturator 坐骨神經 sciatic 腓神經 peroneal 橈神經 radial 股神經 femoral 骨折 fracture 腰角 tuber coxae",
    snippet: "先自己寫，再點開核對。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 10, weekTitle: "運動器疾病",
    url: "大四上/反芻動物疾病學/week10_運動器疾病.html",
    section: "vocab", sectionName: "英文單字表",
    keywords: "英文單字表 vocabulary 字根 downer cow recumbency compartment syndrome ischemia creatine kinase／aspartate aminotransferase myoglobinuria luxation ／ dislocation coxofemoral cranio-／caudo-；dorsal／ventral obturator foramen crepitus reduction ／ Ehmer sling tuber coxae distal phalanx paralysis ／ paresis obturator nerve sciatic nerve peroneal nerve radial ／ femoral nerve knuckling xylazine／tolazoline",
    snippet: "講義與考題英文術語：字根拆解、中文、本頁重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 講義大綱（p.3） 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "這一講的大方向 這是什麼 余品奐老師講 小反芻獸（綿羊、山羊） 最常見的內科問題，主軸是 代謝異常的診斷與矯正 ：小羊從被動免疫失敗、敗血症到下痢；成羊的瘤胃酸…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "fpt", sectionName: "被動免疫失敗",
    keywords: "被動免疫失敗 被動免疫失敗 Failure of Passive Transfer (FPT) 致病機轉 足夠轉移的條件與診斷 治療與預防 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "羔羊出生時幾乎沒有自己的抗體，也沒有從胎盤拿到， 全部要靠腸道吸收初乳 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "sepsis", sectionName: "新生兒敗血症",
    keywords: "新生兒敗血症 新生兒敗血症 Neonatal Sepsis 致病機轉與途徑 診斷 治療 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "病程進展很快， 不等實驗室確認 就先依推定診斷給抗生素。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "diarrhea", sectionName: "新生兒下痢",
    keywords: "新生兒下痢 新生兒下痢 Neonate Diarrhea 病因與機轉 分級 診斷與治療目標 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "羔羊死亡的頭號原因之一（ 46% ）。不管病原是誰，殺死羔羊的是 脫水與代謝性酸中毒 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "calc", sectionName: "輸液與碳酸氫鹽計算",
    keywords: "輸液與碳酸氫鹽計算 輸液與碳酸氫鹽計算 Fluid & Bicarbonate Calculation 三個公式 講義例題（p.20） 實際病例：山羊血氣（p.22） 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "三個公式就夠： 補水量、碳酸氫鹽量、維持量 。老師的考法是給情境要你算。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "acidosis", sectionName: "瘤胃酸中毒（羊）",
    keywords: "瘤胃酸中毒（羊） 瘤胃酸中毒 Rumen Acidosis（小反芻獸） 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "機轉和牛相同（見 week09 ），這裡看羊的特色： 12 小時內發病、尿 pH 5–6、山羊少見蹄葉炎 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "entero", sectionName: "腸毒血症",
    keywords: "腸毒血症 腸毒血症 Enterotoxemia（ Clostridium perfringens ） 病原與機轉 臨床症狀：綿羊與山羊不同 診斷與治療 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "腸道常在菌在「換料、吃太多」時暴增產毒。山羊最常見 D 型 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "tetany", sectionName: "低血鈣與低血鎂",
    keywords: "低血鈣與低血鎂 強直 Tetany：產前後低血鈣與低血鎂 產前後低血鈣 Peri-parturient Hypocalcemia 低血鎂 Hypomagnesemia 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "羊的低血鈣常在 產前 就發生，而且常和妊娠毒血症一起出現——和乳牛產後乳熱不太一樣。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "fluid", sectionName: "口服輸液與腸外營養",
    keywords: "口服輸液與腸外營養 特殊輸液：口服輸液與腸外營養 Special Fluid Therapy 口服輸液 腸外營養 Parenteral Nutrition 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "反芻獸有一個超大的胃， 口服輸液 往往比 IV 更好用。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "ua", sectionName: "尿檢",
    keywords: "尿檢 尿液分析 Urinalysis 採尿（free catch） 各項判讀 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "反芻獸尿檢有很多「和小動物不一樣」的陷阱：正常尿是鹼性、蛋白會偽陽性、試紙驗不到主要的酮體。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "compare", sectionName: "比較整理",
    keywords: "比較整理 Take Home Message 與比較整理 本講義的劑量與途徑總表 容易混淆的數字 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "講義 Take home message（p.49） 矯正代謝異常永遠優先於找出根本病因。 之後仍然必須做詳細的鑑別診斷與診斷流程。 了解各種診斷方法在反芻獸的…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向 考試方向（推測） 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "余品奐老師期中考古：每年換題、要真的懂、愛考計算（頭頸腫脹鑑別、輸液與重碳酸計算、腎功能、尿檢），見 期中考古・余品奐答案要點 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 余品奐 被動免疫失敗 FPT 初乳 新生兒敗血症 sepsis score ceftiofur flunixin 新生兒下痢 鹼缺乏 base deficit 碳酸氫鈉 輸液 維持量 瘤胃酸中毒 transfaunation 腸毒血症 enterotoxemia Clostridium perfringens 產氣莢膜梭菌 低血鈣 calcium borogluconate 低血鎂 grass tetany 草痙攣 口服輸液 PPN 腸外營養 refeeding 尿檢 USG 反常性酸尿 酮體 BHB 潛血 肌紅素",
    snippet: "先自己寫，再點開核對。計算題請寫出算式。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 11, weekTitle: "小反芻獸常見疾病與代謝異常",
    url: "大四上/反芻動物疾病學/week11_代謝疾病.html",
    section: "vocab", sectionName: "英文單字表",
    keywords: "英文單字表 vocabulary 字根 failure of passive transfer colostrum transplacental ／ epitheliochorial gut closure sepsis ／ septicemia ／ bacteremia hypopyon leukogram acidemia ／ acidosis base deficit／base excess bicarbonate mEq compensation anion gap dehydration Lactated Ringers parenteral nutrition refeeding syndrome phlebitis hyperlipemia ／ lipemia rumen acidosis ／ grain overload enterotoxemia antitoxin tetany hypocalcemia ／ hypomagnesemia periparturient pregnancy toxemia urinalysis specific gravity paradoxical aciduria hematuria ／ hemoglobinuria ／ myoglobinuria pigmenturia proteinuria ／ glucosuria ／ ketonuria β-hydroxybutyrate acetoacetate ／ acetone",
    snippet: "講義與考題英文術語：字根拆解、中文、本頁重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "這一講的大方向 這是什麼 許凱程老師對乳牛場「最該擔心的病」的總整理： 四大疾病（Big Four）＝乳房炎、跛行、繁殖障礙、代謝疾病 ，加上 三大傳染病＝結核…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "big4", sectionName: "四大疾病與三大傳染病",
    keywords: "四大疾病與三大傳染病 四大疾病與三大傳染病 The Big Four 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "乳牛場最該關心的： Big Four ＋ 三個重要傳染病 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "mastitis", sectionName: "乳房炎（摘要）",
    keywords: "乳房炎（摘要） 乳房炎 Mastitis（摘要） 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "完整內容在 week08 ；這裡是許凱程老師版本的重點，期中考過「10 種菌分 C 或 E」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "lameness", sectionName: "跛行與蹄葉炎",
    keywords: "跛行與蹄葉炎 跛行與蹄葉炎 Lameness and Laminitis 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "乳牛跛行 90% 以上 發生在 蹄 （p.7）。 因解剖原因，最常見於 後肢 ，尤其是 外側蹄（lateral claw） 。補充：後肢外側蹄承重較多、生長較快…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "fertility", sectionName: "繁殖障礙",
    keywords: "繁殖障礙 繁殖障礙 Infertility 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "體態 講義（p.10） 太胖或太瘦 繁殖效率降低 一半 太胖 產後較多 胎衣滯留、子宮炎、卵巢囊腫 太瘦 恢復正常發情週期的時間延長（正常產後 30–40 天 …"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "metabolic", sectionName: "代謝疾病清單",
    keywords: "代謝疾病清單 代謝疾病清單 Metabolic Disorders 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "產後 第一個月 最常見的 12 種。2022 期中考「列出 5 項」就從這裡挑。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "milkfever", sectionName: "乳熱",
    keywords: "乳熱 乳熱 Milk Fever（產後低血鈣） 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "項目 講義（p.14–15） 原因 泌乳開始 時鈣需求大增，飼料不平衡使牛無法滿足 其他因素 維生素（尤其 維生素 D ）不足、荷爾蒙反應差（尤其 副甲狀腺 ）…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "tetany", sectionName: "青草痙攣",
    keywords: "青草痙攣 青草痙攣 Grass Tetany（低血鎂強直） 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "項目 講義（p.16–18） 分型 單純型 ：缺鎂； 複雜型 ： 鉀 是干擾 瘤胃吸收鎂 最重要的因素 好發 高泌乳 、在 茂盛牧草 上放牧的牛 鉀的切點 鉀攝…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "neb", sectionName: "NEB 生化機轉",
    keywords: "NEB 生化機轉 能量負平衡的生化機轉 NEB Biochemistry 反芻獸的葡萄糖從哪來 脂肪動員與酮體生成 NEFA 的三個去向與脂肪肝 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "期中考 105 年 20%、2022 年附圖題： NEB → NEFA → 酮症與脂肪肝 。一定要能畫出來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "ketosis", sectionName: "酮症與脂肪肝",
    keywords: "酮症與脂肪肝 酮症與脂肪肝 Ketosis & Fatty Liver（Fat Cow Syndrome） 酮症 Ketosis 脂肪肝／過肥牛症候群 Fatty Liver / Fat Cow Syndrome 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "酮症 Ketosis 必考 脂質動員的結果 ：牛處於能量負平衡的代謝症候群；名稱來自脂肪酸代謝的水溶性副產物 酮體 （p.25）。 酮體（特別是 丙酮 ）會揮發…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "acidosis", sectionName: "瘤胃酸中毒",
    keywords: "瘤胃酸中毒 瘤胃酸中毒 Ruminal Acidosis（許凱程版本） 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "SARA 與急性瘤胃酸中毒（ARA）在乳牛場 非常常見 （p.29）。 高風險： 泌乳早期 牛、 穀物攝取高 的牛。 理想瘤胃 pH 6.0–6.4 ； 急性酸…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "da", sectionName: "皺胃移位",
    keywords: "皺胃移位 皺胃移位 Displaced Abomasum 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "幾乎只發生在乳牛 。皺胃充滿氣體、液體或兩者 → 移到不正常位置；通常往 左上 ，停在 瘤胃與左腹壁之間 → 皺胃左方移位（LDA） （p.32）。 LDA 通…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "rp", sectionName: "胎衣滯留",
    keywords: "胎衣滯留 胎衣滯留 Retained Placenta 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "項目 講義（p.34–35） 正常 產後 8–12 小時 排出 目標 管理良好可控制在 < 10% 後果 影響之後的繁殖力；子宮復舊慢、子宮腔內有 死亡胎盤組織…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "theory", sectionName: "木桶與齒輪理論",
    keywords: "木桶與齒輪理論 營養觀念：木桶理論與齒輪理論 木桶理論 Barrel Theory 齒輪理論 Wheel Theory VFA 的來源與用途 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "講義附錄（p.38–43）：預防代謝病的營養思考方式。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向 考試方向（推測） 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "許凱程老師考古率高；以下是期中考古與本講義直接對應的題型。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 許凱程 Big Four 四大疾病 乳房炎 跛行 蹄葉炎 繁殖障礙 BCS 代謝疾病 乳熱 milk fever 低血鈣 陰離子鹽 青草痙攣 grass tetany 低血鎂 能量負平衡 NEB NEFA 酮症 ketosis BHB 脂肪肝 fat cow syndrome 瘤胃酸中毒 SARA 皺胃左方移位 LDA 胎衣滯留 retained placenta 木桶理論 barrel theory 齒輪理論 wheel theory VFA 丙酸",
    snippet: "先自己寫，再點開核對。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 12, weekTitle: "乳牛疾病",
    url: "大四上/反芻動物疾病學/week12_乳牛疾病.html",
    section: "vocab", sectionName: "英文單字表",
    keywords: "英文單字表 vocabulary 字根 mastitis lameness ／ laminitis infertility ／ fertility metabolic diseases tuberculosis Johnes disease bovine ephemeral fever contagious ／ environmental intramammary negative energy balance dry matter intake non-esterified fatty acids lipolysis ／ lipogenesis gluconeogenesis acetate ／ propionate ／ butyrate volatile fatty acids ketosis ／ ketone bodies fatty liver triacylglycerol／VLDL milk fever anionic salts ／ DCAD grass tetany paddling displaced abomasum retained placenta／retained fetal membranes metritis ／ endometritis liver abscesses barrel theory ／ wheel theory",
    snippet: "講義與考題英文術語：字根拆解、中文、本頁重點。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "這一講的大方向 這是什麼 母牛生殖道的非傳染性與傳染性問題總覽： 先天異常（freemartin）→ 卵巢疾病（囊腫）→ 難產 → 產後併發症 → 生殖道脫出 …"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "freemartin", sectionName: "Freemartin",
    keywords: "Freemartin 異性雙胎不孕 Freemartinism 機轉 診斷 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "和公犢一起出生的母犢，九成以上不孕。關鍵是「兩個胎兒共用血液」。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "cyst", sectionName: "卵巢囊腫",
    keywords: "卵巢囊腫 卵巢囊腫 Cystic Ovary Disease (COD) 兩型比較 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "高產乳牛＋能量負平衡＋緊迫 → 卵泡長大卻排不了卵。兩型的差別在 LH 夠不夠 。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "dystocia", sectionName: "難產",
    keywords: "難產 難產 Dystocia 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "難產 最多發生在初產的 2 歲女牛 （primiparous 2-yr-old heifers）（p.10）。 後果： 胎衣滯留、子宮感染、產犢間隔延長 → 牛…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "postpartum", sectionName: "產後併發症",
    keywords: "產後併發症 產後併發症 Postpartum Complications 以感測器偵測代謝病 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "產後疾病是一張網：一個病開頭，其他病接著來。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "prolapse", sectionName: "子宮脫與陰道脫",
    keywords: "子宮脫與陰道脫 生殖道脫出 Prolapses of the Female Reproductive Tract 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "子宮脫 Uterine prolapse 陰道脫 Vaginal prolapse 好發族群（p.16–17） 經產 乳牛 乾乳牛 （懷孕末期） 原因 子宮無力…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "abortion", sectionName: "流產與木乃伊胎",
    keywords: "流產與木乃伊胎 流產與早產 Abortion and Premature Parturition 流產原因 木乃伊胎 Mummified Fetus 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "流產原因 必考 類別（p.18） 病原或原因 本站相關筆記 細菌 Brucella abortus 、 Leptospira hardjo 、弧菌症（vibri…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "exam", sectionName: "考試方向",
    keywords: "考試方向 考試方向（推測） 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "重點：歷屆國考題 本講義相關的歷屆國考題共 127 題 （跨普通疾病學、病理學、實驗診斷學、藥理學、傳染病學），整理在 期末國考複習・第 13 講 ：依講義段落…"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 許凱程 freemartin 異性雙胎 中性女牛 AMH 抗穆勒氏管激素 陰道長度 卵巢囊腫 COD 濾泡囊腫 follicular cyst 黃體囊腫 luteal cyst 慕雄狂 hCG GnRH PGF2α 難產 dystocia 產後併發症 感測器 子宮脫 uterine prolapse 陰道脫 vaginal prolapse 流產 abortion Neospora 新孢子蟲 木乃伊胎 mummified fetus BVD 布氏桿菌",
    snippet: "先自己寫，再點開核對。"
  },
  {
    subject: "反芻動物疾病學", semester: "大四上", week: 13, weekTitle: "牛雌性生殖道疾病",
    url: "大四上/反芻動物疾病學/week13_牛雌性生殖道疾病.html",
    section: "vocab", sectionName: "英文單字表",
    keywords: "英文單字表 vocabulary 字根 freemartin chorioallantois anti-Müllerian hormone Müllerian duct ／ Wolffian duct chimerism cystic ovarian disease follicular cyst ／ luteal cyst corpus luteum LH surge estrus ／ anestrus bull-like behavior GnRH ／ hCG ／ PGF2α luteolysis dystocia primiparous ／ multiparous heifer postpartum prolapse uterine atony overconditioned abortion ／ premature parturition mummified fetus brucellosis Neospora caninum arthrogryposis",
    snippet: "講義與考題英文術語：字根拆解、中文、本頁重點。"
  },
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末國考複習", "url": "大四上/反芻動物疾病學/期末國考.html", "section": "overview", "sectionName": "期末國考複習", "keywords": ["反芻 期末 國考", "普通疾病學", "病理學", "實驗診斷學", "藥理學", "鼓脹", "創傷性網胃腹膜炎", "乳酸酸中毒", "皺胃移位 LDA", "乳熱", "酮症", "青草痙攣", "胎衣滯留", "卵巢囊腫", "freemartin", "難產", "流產", "腸毒血症", "妊娠毒血症", "條件練習"], "snippet": "反芻動物疾病學第 9–13 講的歷屆國考題 464 題，跨六科，依講義順序分章，逐選項詳解與條件練習。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "abstract", "sectionName": "這頁是什麼", "keywords": ["B06 共筆", "109 學年", "許凱程", "余品奐", "共筆對照"], "snippet": "109 學年反芻共筆 6 份與期末講義逐條對照，講義沒寫的 91 條已插回 week09–13。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "exam", "sectionName": "109 學年考試資訊", "keywords": ["考試方式", "blood gas 矯正", "要會輸液", "呼吸道採樣"], "snippet": "余老師：給血氣與離子要會矯正、選輸液；呼吸道要會採樣分類；許老師 Big 4 與代謝病清單。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "w09", "sectionName": "腸胃道（week09）", "keywords": ["瘤胃液移植 4–6 L", "補鈣前心跳 60–90", "TMR 挑料", "套管針", "磁鐵 12–14 月齡", "15 L 淘汰", "torsion volvulus"], "snippet": "1027 共筆補充：瘤胃液移植、補鈣前聽心跳、小牛鼓脹、磁鐵預防、潰瘍好發牛、torsion vs volvulus。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "w10", "sectionName": "運動器（week10）", "keywords": ["倒牛原因 38% 25%", "飛節", "針灸", "吊帶"], "snippet": "1208 共筆：倒牛代謝性 38%、外傷 25%；胖牛劈腿飛節受傷；早期針灸有效。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "w11", "sectionName": "代謝疾病（week11）", "keywords": ["空窗期 6 週", "搶奶", "CBC 一小時", "lactate", "休閒農場", "尿石症", "鎂兩成", "PPN 時機", "潛血 離心"], "snippet": "1020 共筆：被動免疫失敗原因與問診、敗血症 CBC、下痢治療順序、羊酸中毒鑑別、PPN 時機、尿檢判讀。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "w12", "sectionName": "乳牛疾病（week12）", "keywords": ["榨乳流程", "chromogenic agar", "懷孕 220 天乾乳", "後肢先起", "自願等待期", "隔半天配種", "DMI 20–21", "血酮 1.4"], "snippet": "1006、1208 共筆：乳房炎管理、外側蹄原因、配種時機、DMI、乳熱補鈣、血酮監測。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "w13", "sectionName": "生殖道（week13）", "keywords": ["子宮內膜炎", "惡露", "子宮蓄膿 PGF2α"], "snippet": "1208 共筆：產後 3 週仍惡臭紅褐色膿＝子宮內膜炎；蓄膿給 PGF2α。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "resp", "sectionName": "小反芻獸呼吸道（余品奐）", "keywords": ["小反芻獸呼吸道", "inspiratory dyspnea", "guarded swab", "transtracheal wash", "Mycoplasma 鼻拭子 21%", "CAE 呼吸道", "tick pyaemia", "laryngeal chondritis", "Jaagsiekte", "nasal bot", "余 7 余 8 余 9"], "snippet": "今年無講義、2025 余 7–9 出處：理學檢查分吸氣呼氣、咽喉異音、採樣、黴漿菌、CAE、肺膿瘍、喉軟骨炎。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "brd", "sectionName": "牛呼吸道疾病 BRD（許凱程）", "keywords": ["BRD complex", "賊風", "florfenicol flunixin", "發燒最早"], "snippet": "1208 共筆：BRD 環境因素、病原、發炎造成肺損傷、治療與預防。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "B06 共筆補充", "url": "大四上/反芻動物疾病學/B06共筆補充.html", "section": "diff", "sectionName": "共筆與講義不同的地方", "keywords": ["BE 正負號", "初乳 48 小時", "胎衣 12 小時", "乳熱 IM", "S. bovis 口誤", "紅血球有核", "套管針禁忌"], "snippet": "共筆和講義的差異：BE 正負號共筆寫反、初乳時限、乳熱時間與途徑、胎衣時間、套管針等，一律照講義。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "abstract", "sectionName": "這頁怎麼用", "keywords": ["反芻 期末專題", "跨章節"], "snippet": "期末複習跨章節概念集中頁，附各週讀書補充Note 索引。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "bloodgas", "sectionName": "血氣判讀：怎麼判讀、為什麼、怎麼考", "keywords": ["血氣判讀", "blood gas", "酸血症", "鹼血症", "代謝性酸中毒", "代謝性鹼中毒", "代償", "BE", "鹼缺乏", "陰離子間隙", "反常性酸尿", "NaCl", "LRS", "NaHCO3", "Kussmaul"], "snippet": "先 pH、再找原發、最後看代償；BE 負值才補鹼；2025 題組與 p.22 病例並排；尿 pH 對照；4 題小測驗。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "nefa", "sectionName": "能量負平衡（NEB）→ 游離脂肪酸（NEFA）→ 酮症與脂肪肝", "keywords": ["NEB", "NEFA", "能量負平衡", "negative energy balance", "游離脂肪酸", "非酯化脂肪酸", "non-esterified fatty acids", "名詞解釋", "lipolysis", "荷爾蒙敏感脂解酶", "acetyl CoA", "Krebs", "草醯乙酸", "丙酸", "酮體", "BHB", "三酸甘油酯", "VLDL", "脂肪肝", "酮症", "NEFA 圖挖空"], "snippet": "產後 NEB → 脂肪分解 → NEFA 進肝三條路：Krebs、酮體（酮症）、TAG／VLDL（脂肪肝）；考試寫法與挖空練習。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "mastitisbug", "sectionName": "乳房炎病原：接觸性或環境性", "keywords": ["乳房炎 病原", "contagious", "environmental", "接觸性", "環境性", "金無棒黴", "Staphylococcus aureus", "Streptococcus agalactiae", "Corynebacterium bovis", "Mycoplasma", "Streptococcus uberis", "Streptococcus dysgalactiae", "Streptococcus bovis", "coliforms", "Pseudomonas", "Proteus", "Klebsiella"], "snippet": "接觸性只有金、無、棒、黴四隻，其他全部環境性；三個陷阱：S. uberis、S. bovis vs C. bovis、S. dysgalactiae。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "kidmastitis", "sectionName": "幼羊呼吸道＋母羊乳房炎：可能病原與鑑別診斷", "keywords": ["幼羊 呼吸道", "母羊 乳房炎", "鑑別診斷", "黴漿菌", "Mycoplasma", "CAE", "山羊關節炎腦炎", "硬乳房", "經氣管灌洗", "PCR", "糞便檢查", "Baermann", "肺蟲", "寄生蟲性肺炎", "余品奐"], "snippet": "同一病原母傳子：黴漿菌、CAE；鑑別五步含糞便檢查（Baermann 找肺蟲幼蟲）。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末專題", "url": "大四上/反芻動物疾病學/期末專題.html", "section": "notes", "sectionName": "各週讀書補充Note 索引", "keywords": ["讀書補充Note", "索引"], "snippet": "week09–13 所有黃框讀書補充Note 列表。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "病變部位地圖", "url": "大四上/反芻動物疾病學/病變部位地圖.html", "section": "map", "sectionName": "病變部位地圖", "keywords": ["病變部位地圖", "lesion map", "牛 解剖圖", "瘤胃", "網胃", "瓣胃", "皺胃", "L 形瘤胃", "從後方看", "ping", "蹄", "髖關節", "神經麻痺", "卵巢", "子宮"], "snippet": "互動牛隻圖：點外觀或內臟部位，列出期末疾病在那裡的變化與講義照片；點疾病亮出受影響部位。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "病變部位地圖", "url": "大四上/反芻動物疾病學/病變部位地圖.html", "section": "text", "sectionName": "文字版對照表", "keywords": ["部位 疾病 對照"], "snippet": "依部位列出全部變化的文字版。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末讀書地圖", "url": "大四上/反芻動物疾病學/期末讀書地圖.html", "section": "abstract", "sectionName": "大方向：這 5 份在講什麼", "keywords": ["反芻 讀書地圖", "期末範圍", "余品奐 何者錯誤", "許凱程 原句挖空", "酸鹼", "轉換期", "分娩"], "snippet": "期末 5 份講義的形狀：余品奐考理解與血氣計算、許凱程考英文原句；酸鹼與分娩兩條主線。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末讀書地圖", "url": "大四上/反芻動物疾病學/期末讀書地圖.html", "section": "map", "sectionName": "讀書地圖", "keywords": ["互動地圖", "study map", "41 張卡片", "故事線", "自我測驗模式", "鑑別對照", "皺胃排空受阻", "低氯低鉀代謝性鹼中毒"], "snippet": "互動白板：9 群組 41 張卡片、55 條因果／鑑別／共同特徵連線、7 條故事線（轉換期、酸中毒、鹼中毒、起不來的牛…）。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末讀書地圖", "url": "大四上/反芻動物疾病學/期末讀書地圖.html", "section": "order", "sectionName": "讀書順序", "keywords": ["讀書順序", "先酸鹼", "血氣", "前胃", "轉換期", "運動器", "生殖道"], "snippet": "七個區塊：酸鹼與輸液 → 余品奐的疾病 → 前胃 → 皺胃與腸 → 轉換期乳牛 → 起不來的牛 → 雌性生殖道。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末讀書地圖", "url": "大四上/反芻動物疾病學/期末讀書地圖.html", "section": "method", "sectionName": "每一份怎麼讀", "keywords": ["讀書方法", "先回想再讀", "英文原句", "何者錯誤 陷阱"], "snippet": "五步讀法；許凱程遮英文關鍵字練、余品奐每個選項問為什麼錯。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末讀書地圖", "url": "大四上/反芻動物疾病學/期末讀書地圖.html", "section": "final", "sectionName": "考前怎麼收尾", "keywords": ["考前", "期末考古", "期末模擬考", "期末國考", "自我測驗"], "snippet": "考前用考古、模擬考、各週考試方向、國考與地圖自我測驗收尾。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "abstract", "sectionName": "怎麼用這頁", "keywords": ["反芻 期末考古", "2025", "余品奐", "許凱程", "出題規律"], "snippet": "2025 反芻期末考：余品奐單選 9 題＋血氣題組 6 題、許凱程英文填空 6 題；非官方擬答與逐選項詳解。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "xupast", "sectionName": "許凱程・歷屆原題 105–2023", "keywords": ["許凱程 歷屆", "四大疾病", "三大傳染病", "NEFA 圖", "瘤胃過酸", "髖關節脫臼", "Obturator Sciatic Peroneal", "frothy free-gas", "contagious environmental", "metabolic disorders", "瘤胃 pH 6.0–6.4"], "snippet": "期中考古 105、108、2021、2022、2023 許凱程原題 20 題，答案依今年期末講義。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "yupast", "sectionName": "余品奐・歷屆原題 105–2022", "keywords": ["余品奐 歷屆", "下痢小羊", "BE 17 3 kg", "重碳酸計算", "乳熱處置", "腎功能", "乳酸來源", "腹腔外觀", "被動免疫失敗", "rumen acidosis", "尿酮偽陰性"], "snippet": "期中考古余品奐屬第 11 講的原題 13 題，答案依今年期末講義。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "yumcq", "sectionName": "余品奐・選擇 1–9", "keywords": ["尿 pH", "反常性酸尿 paradoxical aciduria", "色素尿", "血紅素尿", "肌紅素尿", "PPN 併發症", "MgO", "被動免疫", "初乳", "敗血症", "BD 10", "guarded swab", "Mycoplasma", "CAE", "tick pyemia", "laryngeal chondritis"], "snippet": "余品奐 2025 期末「何者錯誤」九題：尿檢、腸外營養、投藥途徑、被動免疫、小羊敗血症、呼吸道（余 7 依 B06 共筆改推定 A）。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "yucase", "sectionName": "余品奐・血氣題組 10–15", "keywords": ["血氣判讀", "代謝性鹼中毒", "代償", "0.9% NaCl", "Ringer", "LR", "輸液量", "維持量", "小公羊 疝痛"], "snippet": "1 歲 4 kg 小公羊疝痛：pH 7.63、HCO3 37.7、BE +16；鹼血、代謝性、無代償、選 0.9% NaCl、一日 400 mL、呼吸變慢。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "xufill", "sectionName": "許凱程・填空 1–6", "keywords": ["freemartin", "wolffian", "AMH", "compartment syndrome", "hip luxation", "cranio-dorsal", "caudo-ventral", "obturator", "sciatic", "peroneal", "metabolic disorders", "Big 4", "三大傳染病"], "snippet": "許凱程 2025 期末英文填空：講義原句挖空，freemartin day 45、prolonged／ischemia、脫臼方向、三種神經麻痺看圖。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "xuold", "sectionName": "許凱程・歷屆題（今年在期末）", "keywords": ["NEFA", "瘤胃過酸", "鼓脹 frothy free-gas", "乳房炎 contagious environmental", "瘤胃 pH 6.0-6.4"], "snippet": "以前出在期中、今年改到期末範圍的許凱程考古：答案要點與講義原句頁碼。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "extend", "sectionName": "延伸重點", "keywords": ["血氣判讀四步驟", "依酸鹼選輸液", "何者錯誤 陷阱", "投影片原句"], "snippet": "血氣判讀、輸液選擇、余品奐選擇題陷阱、許凱程必背原句。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末考古", "url": "大四上/反芻動物疾病學/期末考古.html", "section": "analysis", "sectionName": "考點分析", "keywords": ["出題偏好", "準備重點"], "snippet": "每題對到哪份講義，依考古推測今年準備重點。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "abstract", "sectionName": "怎麼用這頁", "keywords": ["反芻 期末模擬考", "模擬題"], "snippet": "依 2025 期末考古出題方式自擬 83 題，五份期末講義重點各出一遍。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "ymcq", "sectionName": "余品奐式單選", "keywords": ["被動免疫", "敗血症", "下痢分級", "碳酸氫鹽計算", "腸毒血症", "低血鈣", "低血鎂", "腸外營養", "尿檢", "尿酮", "紅色尿"], "snippet": "week11 每一節的「何者錯誤」單選 18 題，逐選項理由。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "ycase", "sectionName": "血氣與輸液題組", "keywords": ["羔羊下痢 代謝性酸中毒", "迷走神經性消化不良", "代謝性鹼中毒", "反常性酸尿", "產前低血鈣", "妊娠毒血症"], "snippet": "三個題組：羔羊酸中毒計算、乳牛鹼中毒選輸液、產前母羊倒臥。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "xgi", "sectionName": "挖空：非傳染性腸胃道", "keywords": ["乳酸酸中毒", "SARA", "鼓脹", "TRP", "迷走神經", "皺胃潰瘍", "小腸阻塞", "盲腸擴張"], "snippet": "〈Noninfectious GI〉講義原句英文挖空 14 題。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "xlo", "sectionName": "挖空：運動器疾病", "keywords": ["downer cow", "CK AST", "神經根", "obturator", "peroneal", "radial", "femoral", "骨折"], "snippet": "〈Locomotor disorders〉講義原句英文挖空 7 題。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "xda", "sectionName": "挖空：乳牛疾病", "keywords": ["乳房炎", "跛行", "BCS", "乳熱", "青草痙攣", "酮症", "脂肪肝", "瘤胃 pH", "LDA", "胎衣滯留", "VFA"], "snippet": "〈Diseases of Dairy Cattle〉講義原句英文挖空 13 題。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "xre", "sectionName": "挖空：雌性生殖道", "keywords": ["freemartin", "濾泡囊腫", "黃體囊腫", "難產", "子宮脫", "陰道脫", "流產", "木乃伊胎"], "snippet": "〈Reproductive Diseases of Cattle〉講義原句英文挖空 7 題。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "saq", "sectionName": "簡答與比較", "keywords": ["NEFA 圖", "frothy vs free-gas", "盲腸擴張 內科 手術", "濾泡 vs 黃體囊腫", "低血鈣 併發症", "倒牛"], "snippet": "簡答 6 題：NEFA 圖挖空、兩種鼓脹、盲腸擴張、兩種囊腫、低血鈣連鎖、倒牛。"},
  {"subject": "反芻動物疾病學", "semester": "大四上", "week": null, "weekTitle": "期末模擬考", "url": "大四上/反芻動物疾病學/期末模擬考.html", "section": "map", "sectionName": "題號與講義對照", "keywords": ["題號 對照"], "snippet": "每題對應的講義與主題。"},
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "abstract", sectionName: "重點摘要與閱讀清單",
    keywords: "神經影像 課前預習 BSAVA 閱讀清單",
    snippet: "老師指定BSAVA 5個脊椎疾病的閱讀清單與一句話重點。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "ivdd", sectionName: "Hansen type I IVDD",
    keywords: "IVDD 椎間盤疾病 Hansen type I extrusion 軟骨發育不良 脊髓造影 myelography CT MRI 脊髓軟化 myelomalacia nociception",
    snippet: "Type I IVDD流行病學、臨床、X光四徵象與準確率、脊髓造影／CT／MRI表現、治療重點。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "annpe", sectionName: "外傷性椎間盤疾病（ANNPE）",
    keywords: "ANNPE acute non-compressive nucleus pulposus extrusion 外傷性椎間盤 high velocity low volume type III",
    snippet: "高速少量非壓迫性髓核突出；X光可能正常，MRI椎間盤背側脊髓T2高訊號。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "spondylosis", sectionName: "脊椎黏連性關節病",
    keywords: "spondylosis deformans 脊椎黏連性關節病 骨贅 osteophyte DISH",
    snippet: "腹側骨贅／骨橋，通常偶然發現、不壓迫神經；與DISH區別。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "disco", sectionName: "椎間盤脊椎炎",
    keywords: "discospondylitis 椎間盤脊椎炎 Staphylococcus Brucella canis L7-S1 終板 endplate",
    snippet: "病原、好發位置、培養、X光早期可能正常、CT／MRI表現與治療。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "aai", sectionName: "寰樞椎不穩定",
    keywords: "atlantoaxial instability subluxation 寰樞椎 齒突 dens 橫韌帶 透視 fluoroscopy",
    snippet: "C1–C2韌帶、齒突異常、側位C1椎板與C2棘突間距、VD看齒突、治療。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "imaging", sectionName: "五種疾病影像比較總表",
    keywords: "影像比較 X光 脊髓造影 CT MRI",
    snippet: "五個疾病在X光、脊髓造影、CT、MRI上的表現對照。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "glossary", sectionName: "雙語詞彙表",
    keywords: "雙語詞彙表 bilingual glossary",
    snippet: "神經影像預習中英對照術語。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 神經影像",
    snippet: "七點總複習。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 5, weekTitle: "神經影像課前預習",
    url: "大四上/獸醫臨床及影像診斷學/week05_神經影像課前預習.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 IVDD ANNPE discospondylitis atlantoaxial",
    snippet: "7題：X光徵象、anticlinal正常變異、ANNPE、椎間盤脊椎炎、寰樞椎投照、脊椎黏連性關節病臨床情境。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "消化道 digestive system 口腔檢查 肛門囊 嘔吐 逆流 下痢 鋇劑 重點摘要",
    snippet: "消化道從口腔到直腸的理學檢查與影像：黏膜三件事、貓看舌下、肛門囊4與8點鐘、嘔吐vs逆流、L2當尺、鋇劑時間順序。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "oral", sectionName: "口腔檢查",
    keywords: "口腔檢查 牙結石 牙根膿瘍 epulis 牙齦腫塊 黃疸 貧血 點狀出血 IMTP 齒式 乳齒滯留 扁桃腺 硬顎 唾液腺 舌下腺 ranula 舌繫帶 SLE 卡里西病毒 FCV",
    snippet: "口腔檢查順序與每個發現的臨床意義：牙齒、黏膜（貧血黃疸點狀出血）、齒式28/42與26/30、乳齒滯留、扁桃腺、硬顎、唾液腺、舌潰瘍。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "cases", sectionName: "講義病例",
    keywords: "口鼻瘻管 oronasal fistula 臘腸犬 吃喝後打噴嚏 線狀異物 string foreign body 貓 舌根 腸道摺疊 plication",
    snippet: "兩個病例：老臘腸犬吃喝後打噴嚏→口鼻瘻管；年輕貓嘔吐不吃→舌下線狀異物，不可直接拉。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "analsac", sectionName: "肛門囊觸診與擠壓",
    keywords: "肛門囊 anal sac 擠壓 4點 8點 肛門囊炎 膿瘍 AGASACA 高血鈣 scooting",
    snippet: "肛門囊位置與擠壓步驟、正常分泌物、異常發現（阻塞、膿瘍、頂漿腺腺癌合併高血鈣）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "symptoms", sectionName: "嘔吐、逆流與下痢",
    keywords: "嘔吐 vomiting 逆流 regurgitation 巨食道症 吸入性肺炎 小腸性下痢 大腸性下痢 裡急後重 黏液 血便",
    snippet: "嘔吐與逆流的區別與要查的部位；小腸性與大腸性下痢比較表與下一步檢查。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "palpation", sectionName: "腹部觸診與聽診",
    keywords: "腹部觸診 肝臟 脾臟 小腸 結腸 巨結腸 便祕 老貓 聽診 腸鳴 濺潑聲 胃排空不良",
    snippet: "觸診肝脾腸道的重點與臨床應用；腸鳴與上腹／全腹濺潑聲的意義。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "radanatomy", sectionName: "腹部 X 光正常解剖",
    keywords: "腹部X光 左側躺 右側躺 腹背照 VD L2 腎臟 2.5-3倍 幽門 胃底 氣體 乳頭 皮膚皺褶 陰莖骨 小腸阻塞 L5 1.6",
    snippet: "各擺位可辨認的構造、L2當尺、左右側躺氣體分布的臨床用途、假影、小腸阻塞量化標準。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "barium", sectionName: "鋇劑造影時間軸",
    keywords: "鋇劑 barium 造影 消化道攝影 胃排空 30分鐘 1小時 4小時 6小時 12小時 迴結腸交界 盲腸 結腸 碘劑 穿孔",
    snippet: "互動時間軸：鋇劑在0、30分、1、4、6、12小時的位置；犬盲腸與迴結腸交界；鋇劑造影注意事項。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "abnormal", sectionName: "異常影像",
    keywords: "肝腫大 脾腫大 脾臟腫瘤 血管肉瘤 胃異物 充填缺損 腸套疊 intussusception coiled spring 彈簧徵象 標靶徵象 target sign",
    snippet: "肝腫大、脾腫大、胃異物、腸套疊的影像特徵與下一步處置，以及講義討論題的答題順序。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "exam", sectionName: "國考方向（推測）",
    keywords: "國考 考古 推測 消化道",
    snippet: "依講義重點推測的考法：齒式、嘔吐逆流、下痢、濺潑聲、肛門囊、L2、鋇劑時間、腸套疊。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "學習重點 考前複習 消化道",
    snippet: "八條考前重點整理。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 6, weekTitle: "消化道臨床檢查與影像",
    url: "大四上/獸醫臨床及影像診斷學/week06_消化道臨床檢查與影像.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 線狀異物 腸套疊 鋇劑",
    snippet: "10題：齒式、點狀出血、逆流、大腸性下痢、濺潑聲、左側躺、鋇劑時間、腸套疊、兩題臨床情境。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "COHAT Comprehensive Oral Health Assessment Treatment 八步 牙科 洗牙 牙周病",
    snippet: "COHAT 八步總覽：麻醉前評估、插管監控、探查、洗牙、X 光、治療、居家保健。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "perio", sectionName: "牙周病是什麼",
    keywords: "牙周病 periodontal disease 牙齦炎 gingivitis 牙周炎 periodontitis 牙菌斑 plaque 牙結石 calculus 菌血症 發生率",
    snippet: "2 歲時 70% 貓、80% 犬有牙周病；元兇是細菌不是結石；牙齦炎可逆、牙周炎不可逆。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "anatomy", sectionName: "牙齒解剖與齒式",
    keywords: "齒式 dental formula 42 28 30 26 Triadan 牙釉質 enamel dentin cementum pulp 牙齦溝 gingival sulcus 牙周韌帶 PDL mesial distal",
    snippet: "成犬 42、幼犬 28、成貓 30、幼貓 26；牙齦溝貓 <0.5 mm、犬 <3 mm；方向用語與牙周組織。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "step1", sectionName: "第一步：門診與麻醉前評估",
    keywords: "麻醉前評估 ASA 理學檢查 血液檢查 清醒口腔檢查 壓舌板",
    snippet: "清醒口腔檢查原則、理學與血液檢查必須、ASA I–V 麻醉分級。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "step23", sectionName: "第二、三步：麻醉計畫、插管、監控與術後",
    keywords: "氣管內插管 吸入 咽喉填塞 IV catheter 麻醉監控 血氧 血壓 體溫 術後餵食 潔牙骨",
    snippet: "插管防止吸入水、血、結石；水的功能與擺位；監控五項；術後先喝水、兩週避免潔牙骨。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "pain", sectionName: "疼痛管理與神經阻斷",
    keywords: "疼痛管理 神經阻斷 nerve block lidocaine bupivacaine mepivacaine ropivacaine 眶下孔 infraorbital 下顎孔 mandibular inferior alveolar 中頦孔 mental NSAIDs gabapentin",
    snippet: "術前術中術後止痛；局部麻醉劑比較表；每點犬 0.2–1 mL、貓 0.1–0.2 mL；三個阻斷位置。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "step4", sectionName: "第四步：麻醉下軟、硬組織檢查",
    keywords: "麻醉下口腔檢查 chlorhexidine 0.12% 開嘴器 彈簧式 失明 探查器 explorer 牙周探針 probe 口鼻廔管 oronasal fistula",
    snippet: "11 步驟、人與動物的防護、禁用彈簧式開嘴器、探查器 vs. 探針、口鼻廔管。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "grading", sectionName: "牙周檢查分級",
    keywords: "牙結石分級 C0 C3 牙齦炎 G0 G3 根分叉 furcation F1 F2 F3 鬆動度 mobility M0 M3 牙周病分級 PD0 PD4 附著流失 AAHA dental chart",
    snippet: "C、G、F、M、PD 五套分級的切點，含互動 PD 判定練習。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "scaling", sectionName: "第五步：移除牙菌斑與牙結石",
    keywords: "洗牙 scaling 超音波洗牙機 磁伸式 magnetostrictive 壓電式 piezoelectric scaler curette 拋光 polishing 無麻醉洗牙",
    snippet: "磁伸式 vs. 壓電式、scaler 牙齦上 vs. curette 牙齦下、拋光避免過熱、無麻醉洗牙 BSAVA 五點。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "xray", sectionName: "第六步：牙科 X 光拍攝",
    keywords: "牙科 X 光 dental radiography 70 kVp CR DR 平行法 parallel 角平分線法 bisecting angle 全口 X 光 40% SLOB",
    snippet: "全口 X 光多 40% 發現；X 光在洗牙後；平行法只用於下顎中後段，其他用角平分線法（互動示意）。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "xrayread", sectionName: "X 光品質與判讀",
    keywords: "延長 elongation 縮短 foreshortening 曝光 lamina dura 下顎管 頦孔 腭裂 orientation Chevron effect 根尖骨流失 apical ageing 牙髓腔",
    snippet: "延長、縮短、曝光的修正；正常解剖；影像方向；Chevron effect vs. 根尖骨流失；年齡變化。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "step78", sectionName: "第七、八步：治療、拔牙與居家保健",
    keywords: "拔牙 extraction 縫合 居家保健 刷牙 潔牙產品 VOHC 牙齦溝",
    snippet: "治療流程；居家保健排序：刷牙＋潔牙產品最好；每天刷、刷毛進牙齦溝、每顆 5–10 秒。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "cases", sectionName: "牙 X 光病例分享",
    keywords: "病例 Old English Sheepdog 拔牙 貓 犬齒 牙冠斷裂 crown fracture 翻瓣",
    snippet: "Case 1 老犬未保健拔牙；Case 2 貓上顎犬齒牙冠斷裂手術拔牙；Case 3 X 光判讀練習。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "exam", sectionName: "考試方向（推測）",
    keywords: "考試 國考 推測 COHAT 牙科",
    snippet: "依講義推測的考法：八步、齒式、分級、神經阻斷、無麻醉洗牙、X 光技術與判讀。"
  },
  {
    subject: "獸醫臨床及影像診斷學", semester: "大四上", week: 7, weekTitle: "犬貓完整口腔評估與治療COHAT",
    url: "大四上/獸醫臨床及影像診斷學/week07_犬貓完整口腔評估與治療COHAT.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 是非題 臨床情境題 牙周病 分級 bupivacaine 劑量 口鼻廔管",
    snippet: "14 題：分級判定、齒式、X 光錯誤、Chevron effect、神經阻斷，含兩題臨床情境（劑量計算、口鼻廔管）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 講義列出的影像技術（p.2）",
    snippet: "大方向與重點摘要"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "spectrum",
    sectionName: "電磁波譜與技術比較",
    keywords: "電磁波譜與各技術比較 Electromagnetic Spectrum & Comparison 波段對照 小鼠全身活體影像技術比較（p.31） 電磁波譜 electromagnetic spectrum radio visible X-ray gamma 解析度 靈敏度 比較表",
    snippet: "考古最大宗：在波譜圖上指出每種影像用哪一段。記法：波長由長到短＝MRI → 光學 → X 光／CT → PET／SPECT。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "xray",
    sectionName: "X 光與 CT",
    keywords: "X 光、透視攝影與 CT X-ray Imaging 原理與應用 X光 fluoroscopy 透視攝影 microCT barium sulfate tantalum 硫酸鋇 鉭",
    snippet: "原理和犬貓一樣（密度高的組織吸收多），差別在設備：要用高解析度的軟片與專用機型才看得清楚小鼠。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "us",
    sectionName: "超音波",
    keywords: "超音波 Ultrasonography 用途（p.9） 超音波 ultrasonography 超音波導引 胚胎注射 心臟超音波 驗孕",
    snippet: "用高頻聲波的回音成像；即時、沒有輻射，可以導引注射到小鼠胚胎。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "mri",
    sectionName: "MRI",
    keywords: "磁振造影 MRI 原理與應用 小鼠 MRI 的麻醉與監測（p.16） MRI NMR 4.7T 7T 9.4T 11.6T isoflurane 小鼠麻醉 tooth-bar 釓 Gd",
    snippet: "小鼠 MRI 的關鍵詞：小口徑、強磁場（4.7 T 以上）；考古問過「整隻活小鼠要用哪種磁場強度」。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "nuclear",
    sectionName: "核醫影像 SPECT／PET",
    keywords: "核醫影像 Nuclear Imaging（SPECT & PET） 原理 核醫 SPECT PET 正子 positron 180 γ射線 99mTc-TRODAT 123I-IBF 18F-FDG 巴金森 DAT D2 collimator",
    snippet: "看的是「功能」不是「構造」：把放射性示蹤劑打進體內，看它跑去哪裡。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "optical",
    sectionName: "光學影像",
    keywords: "光學影像：螢光與生物冷光 Optical Imaging 兩大分支 光學影像 fluorescence bioluminescence 螢光 生物冷光 GFP DsRed mRFP1 luciferase firefly renilla Cy5.5",
    snippet: "小鼠全身活體影像最常用的就是可見光：便宜、快、沒有輻射，但只有 mm 級解析度。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "multi",
    sectionName: "多模態影像",
    keywords: "多模態影像 Multimodality Imaging 多模態 multimodality SPECT/CT PET/CT PET/MRI co-register",
    snippet: "把「看構造」的影像和「看功能」的影像疊在一起：CT 或 MRI 給位置，SPECT／PET／光學給訊號。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "center",
    sectionName: "影像中心設計",
    keywords: "實驗動物影像中心的設計與設置 Imaging Center Design & Setup 設施設計：一般考量（p.33） 動物飼養與影像支援（p.34、p.37） MRI 專屬設計（p.35） 其他、人員、設備與資料（p.36、p.38–40） 影像中心 facility design RF-shielded 射頻屏蔽 液態氦 pacemaker 人員 imaging specialist 1:4",
    snippet: "五大面向：設施設計、動物影像支援、人員、影像設備、資料管理（p.32）。考古的人員、RF 屏蔽、影像中心工作三題都在這一節。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "kaogu",
    sectionName: "考古題",
    keywords: "考古題（萬灼華，學長姐整理） 考古 萬灼華 波譜 複選 是非",
    snippet: "考古題（萬灼華，學長姐整理）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 8,
    weekTitle: "實驗動物影像",
    url: "大四上/獸醫臨床及影像診斷學/week08_實驗動物影像.html",
    section: "quiz",
    sectionName: "練習題",
    keywords: "練習題 Practice Quiz",
    snippet: "考古以外再練 12 題，答案預設隱藏。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "abstract",
    sectionName: "總覽與使用方式",
    keywords: "總覽與使用方式 期中考古 考古題 學長姐心得 萬灼華 王尚麟 張雅珮 王麗倩",
    snippet: "總覽與使用方式"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "ws",
    sectionName: "王尚麟：超音波",
    keywords: "王尚麟：超音波（2022） 超音波 acoustic impedance Doppler red blue artifact CTS PCS DH M-mode HCM spleen mucosa",
    snippet: "2022 唯一一份，10 題單選，範圍是超音波診斷入門。學長姐的參考答案有 2 題和講義原理衝突，已標 ⚠。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "cymc",
    sectionName: "張雅珮：X 光原理",
    keywords: "張雅珮：X 光原理與攝影（100-1、107-1、108-1、109-1、2022） 光電效應 photoelectric kVp mA contrast collimator grid filter 肺野 VD radiopacity CT number window level width",
    snippet: "每年同一組題目換字：光電效應圈選 → 影響對比度的因素 → mA／kVp 敘述哪個錯 → 光子穿透數 → 擺位。範圍是X 光學基礎與脊椎影像判讀。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "cyimg",
    sectionName: "張雅珮：看圖題",
    keywords: "張雅珮：看圖題（神經影像與脊椎） 看圖題 MRI T1 T2 FLAIR 頸椎 IVDD 寰樞椎 脊髓造影 myelography subarachnoid 肋骨骨折 subluxation calcified disc",
    snippet: "每年換片，考法固定：寫出異常 → 定位到節數 → 診斷。描述用 A SPINE 與六個維度（脊椎影像判讀第 4 節）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "lq",
    sectionName: "王麗倩：臨床檢查",
    keywords: "王麗倩：臨床檢查、消化道影像與行為病史 黏膜顏色 鋇劑 barium 腸套疊 intussusception 行為病史 behavioral history DIC 胸腔穿刺 腹腔穿刺 nominal ordinal interval",
    snippet: "學長姐說「基本上考古」。照片考卷 4 題年年相同，2022 只把第 4 題換成行為的醫學原因。範圍：物理檢查、檢體採集、消化道臨床檢查與影像，以及行為病史（目前資料夾沒有這份講義）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "wan",
    sectionName: "萬灼華：實驗動物影像",
    keywords: "萬灼華：實驗動物影像 實驗動物影像 電磁波譜",
    snippet: "10 題每年相同（2022 學長姐：「萬的跟考古一模一樣」）。題目、學長姐作答與逐選項詳解放在講義頁，避免兩邊各寫一份。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "older",
    sectionName: "其他老師與舊年度",
    keywords: "黃慧璧 臨床診斷 interval ordinal nominal scale precision accuracy sensitivity specificity 向才園 echocardiogram 心臟超音波步驟 腹部超音波步驟 超音波優缺點 跛行檢查 lameness varus valgus 期末 眼科 fluorescein 螢光染色 TBT 鼻淚管",
    snippet: "〈Mid 108 影診萬萬〉的舊年度題目：黃慧璧量表題、向才園超音波步驟與優缺點、跛行檢查、期末眼科螢光染色。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "repeat",
    sectionName: "跨年重複題",
    keywords: "跨年重複題整合（張雅珮 X 光原理） 重複題 整合",
    snippet: "同一題每年換比較對象或換一個字，就從對變錯。年份越多越要背。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: null,
    weekTitle: "期中考古",
    url: "大四上/獸醫臨床及影像診斷學/期中考古.html",
    section: "trust",
    sectionName: "資料可信度與待確認",
    keywords: "資料可信度與待確認 待確認 爭議",
    snippet: "資料可信度與待確認"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "大方向與重點摘要"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "process",
    sectionName: "檢查流程與計畫",
    keywords: "檢查流程與檢查計畫 Exam Process & Checking Plan 基本資料與病史 整體印象的目的 檢查計畫 Checking plan",
    snippet: "先蒐集資料、再碰動物：基本資料與病史決定要往哪裡查，整體印象決定先做全身還是先做特定部位。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "impression",
    sectionName: "整體印象觀察項目",
    keywords: "整體印象觀察項目 General Impression 八個觀察項目與描述詞 營養狀態的評分方式 意識 lethargy sopor stupor coma posture gait lordosis kyphosis BCS 營養狀態 body condition",
    snippet: "在碰動物之前先「退後一步」看：八個項目，每項都有固定的描述詞，檢查表就是照這些詞打勾。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "restraint",
    sectionName: "保定",
    keywords: "病患保定 Patient Restraint 保定原則",
    snippet: "好的保定是讓動物放鬆，不是壓得越緊越好；檢查與保定最好分開由兩個人做。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "vital",
    sectionName: "生命徵象 TPR",
    keywords: "生命徵象：呼吸、脈搏、體溫 Vital Signs (TPR) 參考值對照 呼吸運動 Respiratory movements 脈搏 Pulse TPR 呼吸 心跳 脈搏 體溫 肛溫 respiratory rate pulse temperature pendulous costal abdominal 橫膈破裂 magnus parvus filiformis deficit tardus celer 失脈 pulse deficit",
    snippet: "TPR 是講義 Discussion 第一題，也是考古最常出現的題目。講義和附件手冊的數字不同，考試以講義投影片為準。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "skin",
    sectionName: "被毛與皮膚",
    keywords: "被毛與皮膚 Hair Coat & Skin 被毛 Hair coat 皮膚 Skin 皮膚彈性 skin turgor 脫水 dehydration 第10肋骨",
    snippet: "被毛反映營養與皮膚病；皮膚彈性是判斷脫水最先出現的指標。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "mm",
    sectionName: "黏膜與 CRT",
    keywords: "黏膜顏色與微血管再充填時間 Mucous Membranes & CRT 黏膜顏色的意義 CRT（微血管再充填時間 capillary refill time） 黏膜 mucous membrane CRT capillary refill time 微血管再充填 pale cyanotic brick red icteric 黃疸 methemoglobinemia acetaminophen petechiae DIC SIRS",
    snippet: "黏膜顏色與 CRT 是周邊組織灌流的指標。講義 Discussion 的第二、三題都在這一節。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "ln",
    sectionName: "體表淋巴結",
    keywords: "體表淋巴結觸診 Lymph Nodes 觸診要記錄什麼 淋巴結 lymph node mandibular prescapular axillary popliteal inguinal 下頜 肩前 腋下 膝膕",
    snippet: "每一組淋巴結都要左右比較；記錄五件事：大小、形狀、硬度、疼痛、沾黏。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "systems",
    sectionName: "系統檢查（手冊）",
    keywords: "系統檢查：從頭到尾 Systems / Head-to-Toe Exam 頭頸部（EENT／口腔） 心臟聽診 呼吸聽診與呼吸困難的定位 腹部觸診 外生殖器與會陰 聽診 auscultation PMI mitral pulmonic aortic tricuspid wheezes crackles 腹部觸診",
    snippet: "投影片只講到淋巴結，這一節整理附件手冊的系統檢查（第 4–6 頁），重點在聽診位置、肺音與呼吸困難的定位、腹部觸診。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "record",
    sectionName: "檢查表單與紀錄",
    keywords: "檢查表單與紀錄 Examination Form & Records 寫紀錄的原則（手冊第 1、6 頁） 常用縮寫（手冊第 8 頁）",
    snippet: "講義兩張表單（p.12 整體印象、p.32 全身檢查）就是整份講義的目錄：照表一列一列檢查，陽性陰性都要寫。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "exam",
    sectionName: "考試方向",
    keywords: "考試方向（依講義 Discussion 與學長姐考古）",
    snippet: "考試方向（依講義 Discussion 與學長姐考古）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "物理檢查",
    url: "大四上/獸醫臨床及影像診斷學/week09_物理檢查.html",
    section: "quiz",
    sectionName: "練習題",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。數字以講義投影片為準。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "大方向與重點摘要"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "blood",
    sectionName: "採血",
    keywords: "採血 Blood Collection（Venipuncture） 四條靜脈比較 採血 venipuncture jugular cephalic lateral saphenous medial saphenous 頸靜脈 頭靜脈 隱靜脈 jugular furrow",
    snippet: "四條靜脈都照同樣三步：保定 → 讓血管怒張（壓住近心端）→ 用拇指固定血管再下針。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "urine",
    sectionName: "採尿",
    keywords: "採尿 Urine Collection 兩種方法的目的 公犬導尿 母犬導尿 膀胱穿刺 採尿 導尿 urinary catheterization 膀胱穿刺 cystocentesis dorsocaudally 尿道口",
    snippet: "兩種方法：導尿（公犬、母犬做法不同）與膀胱穿刺。要做尿液培養時，膀胱穿刺是最乾淨的檢體。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "skin",
    sectionName: "皮膚檢體",
    keywords: "皮膚檢體 Collecting Integumentary Specimens 疥癬蟲與毛囊蟲的好發位置 刮皮 Skin scraping 膠帶法 Cellophane tape method 吸塵法與膿疱細菌培養 刮皮 skin scraping Sarcoptes Demodex 疥癬 毛囊蟲 膠帶法 cellophane tape Cheyletiella 夏蟲 vacuuming flea dirt 跳蚤糞 膿疱培養",
    snippet: "先依病灶位置猜是哪種蟲，再選方法：刮皮（疥癬蟲、毛囊蟲）、膠帶法（夏蟲）、吸塵法（跳蚤糞）、膿疱培養（細菌）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "abdo",
    sectionName: "腹腔穿刺",
    keywords: "腹腔穿刺 Abdominocentesis 位置與診斷性腹膜灌洗 腹腔穿刺 abdominocentesis 腹水 臍後 診斷性腹膜灌洗 20 mL/kg",
    snippet: "腹腔出現積液時做；位置記一個數字：臍後 2–3 cm 的腹正中線。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "thoraco",
    sectionName: "胸腔穿刺",
    keywords: "胸腔穿刺 Thoracentesis 什麼時候想到胸水 穿刺位置 胸腔穿刺 thoracentesis 胸水 pleural effusion 肋骨前緣 第6-8肋間 modified transudate",
    snippet: "先用理學檢查與 X 光確認胸水的量和位置，再在第 6–8 肋間、肋軟骨交接處上方、貼肋骨前緣進針。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "exam",
    sectionName: "考試方向",
    keywords: "考試方向（依學長姐考古） DIC 下痢 糞便檢查 浮游法 塗抹法 考古",
    snippet: "考試方向（依學長姐考古）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 9,
    weekTitle: "檢體採集",
    url: "大四上/獸醫臨床及影像診斷學/week09_檢體採集.html",
    section: "quiz",
    sectionName: "練習題",
    keywords: "練習題 Practice Quiz",
    snippet: "13 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "藥理學總論 藥物動力學 pharmacokinetics 劑型",
    snippet: "PK講義與劑型講義總覽，加上教科書補充的代謝、物種差異與藥效學。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "formulas", sectionName: "公式總表",
    keywords: "公式 Ke t1/2 Vd clearance 清除率 AUC 生體可用率 負荷劑量 維持劑量 輸注速率 治療指數",
    snippet: "PK計算題所需公式一次整理。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "pkbasic", sectionName: "PK基本概念",
    keywords: "ADME onset duration efficacy 物種差異 疾病",
    snippet: "ADME、藥效量化與講義PK通則。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "compartment", sectionName: "房室模型與再分布",
    keywords: "一室模型 二室模型 alpha beta 分布相 排除相 thiopental 再分布 redistribution 灌流",
    snippet: "一室與二室模型、器官灌流、thiopental再分布與物種差異。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "absorption", sectionName: "吸收與生體可用率",
    keywords: "吸收 Fick 擴散 bioavailability 生體可用率 首渡效應 first-pass AUC 梯形法 bioequivalence 生物相等性",
    snippet: "一級吸收、F=AUC比值、首渡效應與生物相等性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "elimination", sectionName: "排除：一級與零級動力學",
    keywords: "first-order zero-order 一級動力學 零級動力學 Michaelis-Menten Km 半衰期 aspirin 中毒",
    snippet: "一級與零級排除、Michaelis-Menten、半衰期計算與aspirin中毒例。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "vdcl", sectionName: "分布體積與清除率",
    keywords: "Vd 分布體積 volume of distribution clearance 清除率 腎清除率 離子捕捉 ion trapping metoclopramide 三聚氰胺 melamine",
    snippet: "Vd解讀、全身清除率、離子捕捉、metoclopramide計算題與三聚氰胺PK。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "regimen", sectionName: "給藥方案與靜脈輸注",
    keywords: "multiple dose 重複給藥 穩定狀態 steady state Cpss loading dose 負荷劑量 maintenance dose 維持劑量 IV infusion CRI",
    snippet: "重複給藥與穩定狀態、負荷與維持劑量、靜脈輸注公式。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "dosageform", sectionName: "劑型與給藥途徑",
    keywords: "劑型 dosage form excipient 賦形劑 API enteral parenteral IV IM SC IP 關節內 depot 長效 耳部植入 trenbolone dexmedetomidine 口腔黏膜凝膠",
    snippet: "賦形劑、各給藥途徑優缺點、口服與注射劑型、長效製劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "metabolism", sectionName: "藥物代謝與物種差異",
    keywords: "Phase I Phase II CYP450 葡萄糖醛酸化 glucuronidation 貓 乙醯化 P-glycoprotein collie ivermectin 酵素誘導 phenobarbital 蛋白結合",
    snippet: "兩階段代謝、物種代謝差異、肝腸循環、酵素誘導與蛋白結合（教科書）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "pd", sectionName: "藥效學：受體與劑量反應",
    keywords: "agonist partial agonist inverse agonist antagonist 拮抗劑 ED50 LD50 therapeutic index 治療指數 potency efficacy",
    snippet: "受體致效與拮抗、分級與量子劑量反應、治療指數（教科書）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "共病 癲癇 metoclopramide 癲癇閾值 ranitidine erythromycin 促動藥 肝病 腎病",
    snippet: "癲癇犬腸胃不蠕動的用藥考量與其他共病原則。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "exam", sectionName: "推測國考考點",
    keywords: "國考 推測 考點",
    snippet: "依內容推測的國考重點（未核對歷屆試題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 重點整理 藥理學總論",
    snippet: "八點總複習。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "藥理學總論",
    url: "大三/獸醫藥理學/藥理學總論.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 計算題 Vd 清除率 治療指數",
    snippet: "10題：Vd、零級、半衰期、depot、F、輸注清除率、物種差異、TI、綜合計算、癲癇犬情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "中樞神經藥理 CNS pharmacology 總論",
    snippet: "A1講義總覽：血腦屏障、突觸傳遞、神經傳導物質與受體。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "receptormap", sectionName: "受體與藥物對照總表",
    keywords: "GABAA NMDA ketamine propofol barbiturate α2 自體受體 D2 acepromazine metoclopramide 鴉片受體 蕈毒鹼 菸鹼 5-HT3",
    snippet: "中樞受體類型、作用與本站代表藥物對照。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "categories", sectionName: "中樞神經藥物分類",
    keywords: "注射麻醉 鎮靜 寧神劑 抗精神病 鴉片 吸入麻醉 局部麻醉 中樞興奮劑 抗憂鬱 抗痙攣",
    snippet: "講義十大類中樞神經藥物與本站頁面。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "brain", sectionName: "腦與脊髓功能",
    keywords: "大腦皮質 小腦 腦幹 延腦 下視丘 視丘 邊緣系統 海馬 基底核 脊髓反射",
    snippet: "各腦區功能、邊緣系統組成與脊髓。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "bbb", sectionName: "血腦屏障",
    keywords: "blood-brain barrier 血腦屏障 緊密連接 脂溶性 P-glycoprotein collie ivermectin area postrema",
    snippet: "血腦屏障形態基礎、影響因素、破壞因素與P-gp（教科書）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "neuron", sectionName: "神經元、膠細胞與動作電位",
    keywords: "神經元 膠細胞 astrocyte microglia oligodendroglia Schwann 軸突 樹突 動作電位 Na通道 跳躍式傳導",
    snippet: "膠細胞種類、軸突樹突比較、Na通道三狀態。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "synapse", sectionName: "突觸傳遞",
    keywords: "突觸 神經傳導物質釋放 Ca2+ 胞吐 自體受體 autoreceptor α2 突觸前抑制 突觸後抑制 再回收",
    snippet: "神經傳導物質釋放五步驟、自體受體、突觸前後抑制與終止機制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "nt", sectionName: "神經傳導物質與受體",
    keywords: "acetylcholine dopamine norepinephrine serotonin 5-HT GABA glycine glutamate NMDA AMPA kainate MAO 5-HIAA 結構式",
    snippet: "各神經傳導物質重點、glutamate受體、受體分類與結構式。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "neuropharm", sectionName: "藥物如何影響中樞",
    keywords: "專一性 組織專一性 中樞抑制 劑量連續譜 barbiturate TCA SSRI MAOI clomipramine fluoxetine selegiline 行為用藥",
    snippet: "藥物專一性、CNS抑制連續譜、四種介入點與行為用藥（教科書）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "癲癇閾值 血清素症候群 serotonin syndrome SSRI MAOI TCA 併用禁忌 collie 新生動物",
    snippet: "癲癇病患、牧羊犬、SSRI併用、血腦屏障破壞等用藥考量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "exam", sectionName: "推測國考考點",
    keywords: "國考 推測",
    snippet: "依內容推測的國考重點（未核對歷屆試題）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "複習 中樞神經",
    snippet: "六點總複習。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "中樞神經藥理總論",
    url: "大三/獸醫藥理學/中樞神經藥理總論.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 中樞神經 受體",
    snippet: "7題：離子通道受體、α2、ketamine、血腦屏障、5-HIAA、組織專一性、行為用藥情境題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "abstract", sectionName: "核心結論",
    keywords: "ileus 胃排空延遲 胃液滯留 不蠕動 胃脹 促蠕動 癲癇 Metoclopramide 用藥順序",
    snippet: "先排除阻塞→移除抑制蠕動因素→依部位選藥→依共病排除→客觀指標追蹤；癲癇犬避開 Metoclopramide。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "receptor", sectionName: "腸胃蠕動的受體地圖",
    keywords: "受體 receptor M3 D2 5-HT4 5-HT3 motilin μ opioid α2 NK1 H2 ACh myenteric plexus",
    snippet: "ACh→M3 是蠕動最終出口；D2、μ、α2 踩煞車，5-HT4、motilin、AChE 抑制踩油門。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "problems", sectionName: "三種問題先分清楚",
    keywords: "機械性阻塞 胃出口阻塞 GDV 功能性 ileus 嚴重胃腸炎 決策流程",
    snippet: "蠕動低下、胃液滯留、嚴重胃腸炎的治療重點不同；有阻塞時禁用促蠕動藥。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "causes", sectionName: "是什麼讓腸胃停下來",
    keywords: "opioid 嗎啡 butorphanol dexmedetomidine xylazine atropine 抗膽鹼 低血鉀 疼痛 發炎 脫水 methylnaltrexone",
    snippet: "μ-opioid、α2 促效劑、抗膽鹼藥會抑制蠕動；低血鉀、疼痛、腹腔發炎、脫水也是常見原因。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "prokinetics", sectionName: "促蠕動藥",
    keywords: "Metoclopramide Cisapride Erythromycin Ranitidine Nizatidine Domperidone Bethanechol Lidocaine CRI 促蠕動 prokinetic 劑量",
    snippet: "Metoclopramide 只作用近端且穿 BBB；Cisapride 全段作用、可用於貓便秘；低劑量 Erythromycin 作用在 motilin 受體。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "antiemetics", sectionName: "止吐藥",
    keywords: "Maropitant Cerenia Ondansetron Phenothiazine Chlorpromazine Prochlorperazine Mirtazapine NK-1 5-HT3 止吐 噁心",
    snippet: "Maropitant 止吐強、止噁心較弱且不影響蠕動；Ondansetron 犬口服生體可用率低；脫水動物避免 phenothiazine。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "acid", sectionName: "抑酸與黏膜保護",
    keywords: "PPI Omeprazole Pantoprazole Famotidine Sucralfate Misoprostol 制酸劑 胃酸 潰瘍 胃腸炎",
    snippet: "PPI 第一天約 30% 效果、2–4 天達最大；貓 Famotidine 緩慢 IV；Sucralfate 磨碎並與抗生素間隔給藥。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "comorbid", sectionName: "共病與禁忌對照表",
    keywords: "癲癇 腎病 CKD 貓 青光眼 懷孕 脫水 azole fluoroquinolone tetracycline phenobarbital 交互作用 禁忌",
    snippet: "癲癇、阻塞、脫水、腎病、貓、懷孕與併用藥物各自要避開的 GI 藥物與替代選擇。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "monitor", sectionName: "如何觀察與評估療效",
    keywords: "胃管回抽量 超音波 胃竇收縮 噁心 食慾 電解質 鉀 氯 代謝性鹼中毒 副作用 EPS 監測",
    snippet: "用胃管回抽量、超音波、噁心與食慾、排便、電解質追蹤療效，並觀察各藥物的特有副作用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "scenarios", sectionName: "情境演練",
    keywords: "癲癇犬 術後 胃排空延遲 貓 胃腸炎 胃出口阻塞 情境題",
    snippet: "三個虛構情境：癲癇犬術後胃排空延遲、脫水腎指數上升的胃腸炎貓、疑似胃出口阻塞的胃擴張犬。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "lessons", sectionName: "學習重點與自我測驗",
    keywords: "學習重點 練習題 國考 Cisapride Ranitidine AChE Maropitant PPI",
    snippet: "受體邏輯與選藥重點整理，附 5 題自我測驗。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：犬貓腸胃不蠕動、胃脹與胃液滯留的用藥",
    url: "上群/2026-10-01_專題-犬貓腸胃不蠕動與胃液滯留用藥.html",
    section: "followup", sectionName: "待確認事項",
    keywords: "院內品項 劑量 Lidocaine 超音波 參考值",
    snippet: "院內可取得品項、院內劑量流程、犬貓 Lidocaine CRI 證據與超音波參考值待確認。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "overview", sectionName: "先看全貌",
    keywords: "受體總論 腸胃道 big picture 蠕動 胃酸 嘔吐 三個舞台 BBB 血腦屏障",
    snippet: "腸胃道的藥只作用在約 13 個受體上，分布在蠕動、胃酸、嘔吐三個舞台；腸道的煞車長在神經上而不是肌肉上。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "basics", sectionName: "從零開始：受體是什麼",
    keywords: "受體 receptor 配體 ligand 促效劑 agonist 拮抗劑 antagonist 突觸前 presynaptic Gq Gs Gi 離子通道 血腦屏障",
    snippet: "受體是鎖、配體是鑰匙；促效劑開鎖、拮抗劑塞鎖孔；受體長在哪種細胞決定結果，同一受體在多處造成副作用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "roster", sectionName: "受體名冊",
    keywords: "M3 α2 D2 H1 H2 5-HT3 5-HT4 μ-opioid NK1 motilin EP3 gastrin H+/K+-ATPase AChE 油門 煞車",
    snippet: "13 個腸胃道相關受體的天然配體、所在細胞與角色（油門／煞車／執行者／嘔吐訊號）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "motility", sectionName: "舞台一：蠕動",
    keywords: "腸肌叢 myenteric plexus 膽鹼性運動神經元 ACh M3 5-HT4 motilin D2 α2 μ disinhibition 去抑制 Metoclopramide Cisapride Erythromycin",
    snippet: "ACh→平滑肌 M3 是執行者；5-HT4、motilin 是油門，D2、α2、μ 是煞車，都長在神經上調整 ACh 釋放量。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "acid", sectionName: "舞台二：胃酸",
    keywords: "壁細胞 parietal cell H2 M3 gastrin EP3 ECL 質子幫浦 PPI Misoprostol NSAID 潰瘍",
    snippet: "H2、M3、gastrin 三個油門通到 H⁺/K⁺-ATPase，EP3 是煞車；PPI 擋共同出口所以最強。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "emesis", sectionName: "舞台三：嘔吐",
    keywords: "嘔吐中樞 CTZ area postrema 孤束核 NST 前庭 暈車 NK1 5-HT3 Maropitant Ondansetron Apomorphine Xylazine 催吐",
    snippet: "前庭、CTZ、迷走神經三條路匯到嘔吐中樞 NK1；依訊號來源選止吐藥，催吐藥作用在 CTZ。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "bodymap", sectionName: "全身受體地圖（互動）",
    keywords: "互動 受體地圖 副作用 同一受體 全身分布 心臟 眼 膀胱 唾液腺 胰島 子宮 prolactin",
    snippet: "點受體看它在全身哪些位置、各做什麼；腸胃道以外亮起的位置就是副作用來源。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "drugs", sectionName: "回頭看藥：每個藥踩哪個點",
    keywords: "Metoclopramide Domperidone Cisapride Erythromycin Bethanechol Neostigmine Atropine Loperamide Famotidine Omeprazole Misoprostol Maropitant Ondansetron Mirtazapine Cyproheptadine Pilian 途徑",
    snippet: "每個腸胃道藥物的途徑、踩的受體、腸胃道效果與其他部位的連帶影響。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "quiz", sectionName: "自我測驗",
    keywords: "練習題 臨床情境 D2 位置 Atropine 副作用 催吐 犬 貓 化療嘔吐 青光眼",
    snippet: "8 題：選擇、是非、簡答與 2 題臨床情境題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：腸胃道受體總論",
    url: "上群/2026-10-02_專題-腸胃道受體總論.html",
    section: "followup", sectionName: "待確認與下一步",
    keywords: "Metoclopramide 主要機轉 5-HT4 predominant CTZ 受體 全身受體總論",
    snippet: "講義與藥品索引對 Metoclopramide 主要機轉寫法不一致等待確認事項。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "overview", sectionName: "重點摘要",
    keywords: "藥物交互作用 drug interaction 間隔給藥 錯開時間 螯合 吸附 代謝 鐵 心臟藥",
    snippet: "判斷能不能靠錯開時間避免：腸道裡碰面（螯合、吸附、胃 pH、食物）有用；血液、肝臟、腎臟、受體層級沒用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "map", sectionName: "交互作用發生在哪一站",
    keywords: "藥動學 藥效學 配伍禁忌 pharmacokinetic pharmacodynamic incompatibility 吸收 分布 代謝 排除",
    snippet: "HBK Ch.19 三大類交互作用，依藥物在體內的旅程對應到腸道、血液、肝臟、腎臟、受體五站。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "absorption", sectionName: "為什麼要間隔：吸收站",
    keywords: "螯合 chelation 四環黴素 doxycycline 喹諾酮 enrofloxacin 制酸劑 sucralfate 胃pH ketoconazole itraconazole 食物 pimobendan",
    snippet: "螯合、吸附、胃 pH、胃排空、食物五種機轉；四環黴素口服前 3 小時避開鐵與制酸劑，Sucralfate 前後間隔 1–2 小時。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "iron", sectionName: "口服鐵劑",
    keywords: "鐵劑 iron ferrous sulfate 四環黴素 喹諾酮 PPI 維生素C 咖啡 茶 chloramphenicol 糞便潛血 偽陽性",
    snippet: "口服鐵會螯合四環黴素與喹諾酮；磷酸鹽、制酸劑、PPI 降低鐵吸收；口服鐵讓糞便潛血偽陽性。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "cardiac", sectionName: "心臟藥",
    keywords: "pimobendan 食物 digoxin quinidine verapamil amiodarone spironolactone 低血鉀 furosemide ACEI 高血鉀 毛地黃中毒",
    snippet: "Pimobendan 要跟食物間隔；Digoxin 的交互作用多在代謝排除與低血鉀層級，錯開時間沒用，要監測濃度與血鉀。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "metabolism", sectionName: "代謝站：酵素與幫浦",
    keywords: "P450 CYP 抑制劑 誘導劑 cimetidine omeprazole ketoconazole enrofloxacin theophylline phenobarbital cyclosporine P-glycoprotein",
    snippet: "P450 抑制劑讓其他藥濃度上升、誘導劑讓其他藥失效更快；Azole 類影響 Cyclosporine、Digoxin、Midazolam；P-醣蛋白受質。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "distribution", sectionName: "分布站與排除站",
    keywords: "蛋白結合 置換 NSAID warfarin barbiturate 甲狀腺素 TBG 腎小管分泌 尿液pH",
    snippet: "白蛋白結合位置置換（NSAID＋Warfarin）、腎小管分泌競爭與尿液 pH 對排除的影響。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "pd", sectionName: "藥效學：受體層級",
    keywords: "拮抗 協同 加成 epinephrine reversal acepromazine TMP sulfa furosemide aminoglycoside 腎毒性",
    snippet: "拮抗、加成、協同的實例：Phenothiazine＋Epinephrine、Furosemide＋Aminoglycoside、促蠕動藥＋Opioid。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "incompat", sectionName: "配伍禁忌：針筒與點滴",
    keywords: "配伍禁忌 鈣 碳酸氫鈉 酸鹼不相容 xylazine ketamine gentamicin 點滴 針筒",
    snippet: "含鈣溶液、酸鹼溶液、氧化還原與溶解度造成的體外不相容。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "lookup", sectionName: "速查表（互動）",
    keywords: "速查 查詢 交互作用表 藥名 篩選",
    snippet: "41 組常見交互作用，可輸入藥名或依類別篩選，並標示錯開時間有沒有用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "quiz", sectionName: "自我測驗",
    keywords: "練習題 臨床情境 鐵 doxycycline sucralfate omeprazole pimobendan ketoconazole digoxin",
    snippet: "6 題：選擇、是非、簡答與 2 題臨床情境題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常見藥物交互作用",
    url: "上群/2026-10-11_專題-常見藥物交互作用.html",
    section: "followup", sectionName: "待確認事項",
    keywords: "心臟藥 間隔 仿單 pimobendan 喹諾酮 tramadol trazodone",
    snippet: "心臟藥間隔通則未查到依據等待確認事項。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "axes", sectionName: "五個問題",
    keywords: "主軸 big picture 交互作用 五個問題 吸收 代謝 排除 疊加 共病",
    snippet: "看到任何藥都問：怎麼進來、怎麼離開、會不會改變別人、效果跟誰疊加、誰特別危險。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "endpoints", sectionName: "共同終點：誰會疊加",
    keywords: "中樞抑制 呼吸抑制 心搏過緩 腸胃蠕動 癲癇 血糖 血清素症候群 抑菌 殺菌",
    snippet: "會走到同一終點的藥：中樞與呼吸抑制、心搏過緩、腸胃蠕動下降、癲癇閾值、血糖、血清素症候群。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "sed", sectionName: "止痛鎮靜麻醉主軸",
    keywords: "鎮靜 麻醉 止痛 MAC sparing atipamezole flumazenil naloxone 逆轉",
    snippet: "中樞與呼吸抑制疊加、每類都有逆轉藥、opioid 之間互搶受體、共病看心臟血容量血糖。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "dex", sectionName: "Dexmedetomidine",
    keywords: "dexmedetomidine dexdomitor α2 atipamezole 抗膽鹼 atropine glycopyrrolate 心搏過緩 糖尿病",
    snippet: "α2 促效劑：加強其他麻醉藥、與 opioid 併用呼吸抑制加強；Atipamezole IM 逆轉；抗膽鹼藥處理心搏過緩有爭議。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "mid", sectionName: "Midazolam",
    keywords: "midazolam benzodiazepine flumazenil cimetidine erythromycin ketoconazole rifampin 鎮靜",
    snippet: "中樞抑制加成；Cimetidine、Erythromycin、Ketoconazole 減慢代謝，Rifampin 加快；Flumazenil 逆轉。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "but", sectionName: "Butorphanol",
    keywords: "butorphanol torbutrol κ 逆轉 morphine 戒斷 止咳 selegiline",
    snippet: "κ 促效、μ 部分促效／拮抗：可部分逆轉 μ 促效劑；口服止痛需高劑量；鎮靜不等於止痛。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "bup", sectionName: "Buprenorphine",
    keywords: "buprenorphine naloxone 部分促效劑 天花板 口腔黏膜 貓",
    snippet: "高親和力 μ 部分促效劑：Naloxone 逆轉需高劑量；呼吸抑制有天花板；可能擠下其他 opioid。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "abx", sectionName: "抗生素主軸",
    keywords: "抗生素 螯合 陽離子 P450 抑制 抑菌 殺菌 拮抗 貓 幼犬",
    snippet: "口服最怕陽離子；Chloramphenicol、Enrofloxacin、Erythromycin 影響肝酵素；抑菌拖慢殺菌；物種年齡毒性。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "enro", sectionName: "Enrofloxacin",
    keywords: "enrofloxacin baytril 喹諾酮 theophylline CYP1A2 螯合 sucralfate 癲癇 phenobarbital 貓 視網膜 幼犬 軟骨",
    snippet: "抑制 CYP1A2 使 Theophylline 上升；陽離子螯合（犬證據不一致）；癲癇犬、貓視網膜、幼犬軟骨。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "doxy", sectionName: "Doxycycline",
    keywords: "doxycycline 四環黴素 螯合 牛奶 鐵 sucralfate 2小時 貓 食道 狹窄 β-lactam",
    snippet: "最怕陽離子與食物：口服前 3 小時避開牛奶鐵制酸劑；Sucralfate 要在之後 2 小時給；貓錠劑卡食道要補水。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "quiz", sectionName: "自我測驗",
    keywords: "練習題 臨床情境 enrofloxacin phenobarbital buprenorphine methadone doxycycline sucralfate",
    snippet: "6 題：用五個問題推交互作用，含血清素症候群、Chloramphenicol 情境。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "next", sectionName: "下一批與待確認",
    keywords: "methadone tramadol gabapentin trazodone acepromazine propofol ketamine amoxicillin cephalexin metronidazole",
    snippet: "下一批藥物清單與待確認事項。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "muop", sectionName: "Methadone／Fentanyl",
    keywords: "methadone fentanyl 完全促效劑 chloramphenicol 肝血流 MAO selegiline amitraz 經皮 貼片",
    snippet: "完全 μ 促效劑：Chloramphenicol 讓 Methadone 暴露量大增；opioid 靠肝血流清除；Methadone 有血清素路線。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "tram", sectionName: "Tramadol",
    keywords: "tramadol CYP2D M1 fluoxetine 血清素症候群 SSRI TCA 癲癇 犬 貓",
    snippet: "需 CYP2D 產生活性代謝物 M1；CYP2D 抑制劑讓它無效、血清素藥讓它危險；犬幾乎不產生 M1。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "gaba", sectionName: "Gabapentin",
    keywords: "gabapentin 腎臟排除 xylitol 口服液 減量 神經痛 α2δ",
    snippet: "腎臟排除、交互作用少；腎病要減量；口服液含 xylitol 對犬有毒；停藥要慢慢減量。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "traz", sectionName: "Trazodone",
    keywords: "trazodone 血清素 SSRI MAO 抑制劑 selegiline 14天 鎮靜 焦慮",
    snippet: "血清素混合作用、抗組織胺、α1 阻斷；與 MAO 抑制劑的血清素症候群風險；低劑量開始。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "ace", sectionName: "Acepromazine",
    keywords: "acepromazine phenothiazine α1 低血壓 epinephrine reversal 硬膜外 Boxer 癲癇 爭議 血小板",
    snippet: "α1 阻斷造成低血壓，與血管擴張劑、硬膜外局麻疊加；低血容休克避免；癲癇禁忌證據薄弱。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "prop", sectionName: "Propofol",
    keywords: "propofol 呼吸暫停 chloramphenicol 貓 Heinz body propofol症候群 無菌 24小時 5%葡萄糖",
    snippet: "與其他中樞抑制劑疊加；Chloramphenicol 可能影響；貓長時間輸注 Heinz body；開封 24 小時丟棄。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "ket", sectionName: "Ketamine",
    keywords: "ketamine 解離 交感 chloramphenicol 顱內壓 眼壓 甲亢 貓 尿道阻塞 腎 流涎",
    snippet: "交感刺激：避免顱內壓眼壓高、心臟病、甲亢；貓經腎排活性代謝物，尿道阻塞時作用延長。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "bl", sectionName: "β-lactam 三劑",
    keywords: "amoxicillin clavulanate clavamox cephalexin cefovecin convenia 食物 蛋白結合 probenecid 兔 天竺鼠 過敏",
    snippet: "β-lactam 幾乎沒有代謝層級交互作用；重點是抑菌藥拮抗、過敏、兔子囓齒類腸炎；Cefovecin 半衰期 5–7 天。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "metro", sectionName: "Metronidazole",
    keywords: "metronidazole 神經毒性 眼球震顫 diazepam 懷孕 貓 benzoate GABA",
    snippet: "重點在神經毒性：高劑量或長療程出現眼球震顫、運動失調；Diazepam 加速恢復；懷孕不用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "clin", sectionName: "Clindamycin",
    keywords: "clindamycin 神經肌肉阻斷 麻醉 兔 倉鼠 天竺鼠 馬 C. difficile 貓 食道",
    snippet: "高劑量或麻醉中神經肌肉阻斷；馬兔囓齒類禁用；貓錠劑傷食道。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：常用藥物交互作用卡",
    url: "上群/2026-10-11_專題-常用藥物交互作用卡.html",
    section: "tms", sectionName: "TMP-sulfa",
    keywords: "TMP sulfa trimethoprim sulfadiazine KCS 乾眼 甲狀腺 Doberman 肝壞死 結晶尿 barbiturate",
    snippet: "刻意協同；延長巴比妥麻醉；假性甲狀腺低下；KCS、凝血、Doberman 過敏、肝壞死。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "類固醇 corticosteroid glucocorticoid 糖皮質素 礦物皮質素 重點",
    snippet: "GR 位於細胞質；抑制 PLA2／COX-2；prednisone 貓馬避免；短中長效分類；Addison's／Cushing's 用藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "prednisolone dexamethasone fludrocortisone DOCP trilostane mitotane cyclosporine 劑量 途徑",
    snippet: "本頁所有藥物的機轉、途徑與參考劑量總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "synthesis", sectionName: "腎上腺皮質激素與調控",
    keywords: "cortisol aldosterone ACTH angiotensin II P450scc CYP11A1 3β-HSD 11β-hydroxylase",
    snippet: "糖皮質素受 ACTH 調控、礦物皮質素受 angiotensin II 調控；合成路徑上的酵素是抑制藥的作用點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "mechanism", sectionName: "作用機轉：核受體",
    keywords: "GR glucocorticoid receptor 核受體 transactivation transrepression HSP lipocortin",
    snippet: "細胞質 GR 結合後進核，促進或抑制基因表現；起效慢、作用長。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "effects", sectionName: "生理與藥理效應",
    keywords: "糖質新生 異化 骨質疏鬆 PTH PU/PD 鈉滯留 低血鉀 permissive 抗發炎 免疫抑制 stress leukogram β受體",
    snippet: "代謝、骨骼、電解質、心血管、抗發炎、免疫抑制、呼吸道等效應，以及 HBK 的血球變化。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "sar", sectionName: "構效關係與結構式",
    keywords: "structure activity relationship 結構式 11-OH 16-methyl 9-fluoro 21-OH 前驅藥 11β-HSD",
    snippet: "3-keto、Δ4 必要；11-OH 為活性形；16 位取代降低保鈉；21-OH 為礦物皮質活性必要；附結構式。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "potency", sectionName: "作用時間與效價",
    keywords: "效價 potency 短效 中效 長效 biological half-life hydrocortisone dexamethasone 30 25 fludrocortisone 125",
    snippet: "短效 1、中效 5、長效 30（講義；HBK 為 25）；fludrocortisone 保鈉 125。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "pk", sectionName: "藥動學、劑型與給藥途徑",
    keywords: "CBG 首渡效應 prednisone 貓 馬 succinate phosphate acetate 懸浮液 不可IV 劑型",
    snippet: "合成藥口服吸收佳；天然 cortisol 口服無效；貓馬避免 prednisone；懸浮液不可 IV。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "uses", sectionName: "臨床用途與用法分類",
    keywords: "隔日療法 alternate-day 休克 免疫抑制 關節內注射 眼科 角膜潰瘍 適應症",
    snippet: "六種用法；隔日療法只用中效藥；關節內注射與眼科使用的風險。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "toxicity", sectionName: "毒性、禁忌與停藥",
    keywords: "副作用 禁忌 Cushingoid 脫毛 犬肝毒性 貓 CHF 蹄葉炎 流產 HPA軸 停藥 減量 taper",
    snippet: "毒性與禁忌總表；犬每日給藥 2 週即抑制腎上腺；減量與壓力補充原則。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "adrenal", sectionName: "腎上腺疾病治療藥",
    keywords: "Addison Cushing fludrocortisone DOCP metyrapone mifepristone mitotane trilostane ketoconazole selegiline",
    snippet: "Addison's 用 fludrocortisone／DOCP；Cushing's 用 trilostane、mitotane、ketoconazole、selegiline；metyrapone 用於診斷。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "immuno", sectionName: "異位性皮膚炎免疫調節藥",
    keywords: "cyclosporine tacrolimus pimecrolimus calcineurin cyclophilin lokivetmab Cytopoint IL-31 異位性皮膚炎 KCS",
    snippet: "CsA／tacrolimus 抑制 calcineurin；lokivetmab 中和 IL-31；CsA 主要用於乾眼症。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "糖尿病 心臟病 貓 CHF NSAID 併用 角膜潰瘍 感染 懷孕 手術 壓力補充",
    snippet: "依共病決定能否使用類固醇與替代方案。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 國考 metyrapone fludrocortisone optic neuritis GR",
    snippet: "2025 期末考第 38–41 題考點與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "類固醇藥理一句話重點表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "類固醇藥理",
    url: "大三/獸醫藥理學/類固醇藥理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 隔日療法 DOCP metyrapone",
    snippet: "10 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "腦下垂體 甲狀腺 胰臟 insulin 激素 hormone 重點",
    snippet: "胜肽激素只能注射；desmopressin V2；methimazole 貓甲亢首選；insulin 製劑作用時間；sulfonylurea vs metformin。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "GH sometribove bromocriptine cabergoline oxytocin vasopressin desmopressin levothyroxine methimazole insulin glipizide metformin 劑量",
    snippet: "本頁所有激素藥物的機轉、途徑與參考劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "hypothalamic", sectionName: "下視丘釋放激素",
    keywords: "TRH GnRH CRH GHRF somatostatin 免疫去勢 GnRH vaccine 腦下垂體前葉 後葉",
    snippet: "下視丘釋放激素的結構、作用與診斷應用；胜肽激素為何只能注射。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "gh", sectionName: "生長激素",
    keywords: "growth hormone somatotropin IGF-1 somatomedin 侏儒症 dwarfism sometribove 泌乳",
    snippet: "豬 GH 治療幼犬侏儒症；sometribove 增加乳牛泌乳；副作用糖尿病。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "prolactin", sectionName: "促性腺激素與泌乳素",
    keywords: "FSH LH hCG prolactin bromocriptine cabergoline ergonovine 麥角 ergot fescue 牛毛草 假懷孕",
    snippet: "D2 促效劑抑制 prolactin，用於假懷孕與黃體溶解；麥角生物鹼與牛毛草中毒。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "diagnostic", sectionName: "TSH、ACTH 與刺激試驗",
    keywords: "ACTH stimulation test CRH TSH TRH 刺激試驗 cosyntropin",
    snippet: "ACTH 刺激試驗犬 250 μg、貓 125 μg IV；CRH 刺激試驗。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "posterior", sectionName: "後葉：Oxytocin 與 ADH",
    keywords: "oxytocin ADH vasopressin desmopressin DDAVP V1 V2 尿崩症 diabetes insipidus vWD 腦水腫 LVP",
    snippet: "Oxytocin 排乳非催乳；desmopressin V2 治中樞性尿崩症與 vWD；限水防腦水腫。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "thyroidphys", sectionName: "甲狀腺激素的合成與代謝",
    keywords: "T4 T3 thyroxine 碘 iodide 過氧化酶 thyroglobulin MIT DIT TBG 脫碘 deiodination reverse T3",
    snippet: "甲狀腺激素合成五步驟、蛋白結合、脫碘代謝；T4 為前驅激素。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "thyroidrx", sectionName: "甲狀腺疾病與替代療法",
    keywords: "甲狀腺功能低下 hypothyroidism 甲亢 hyperthyroidism levothyroxine liothyronine 替代療法",
    snippet: "犬常甲低、貓常甲亢；levothyroxine 為首選，不建議 T3。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "antithyroid", sectionName: "抗甲狀腺藥物",
    keywords: "methimazole carbimazole propylthiouracil ipodate Lugol 放射性碘 131I goitrogen thioamide",
    snippet: "Methimazole 貓首選、1–3 週見效；PTU 不建議；ipodate 抑制 T4→T3；¹³¹I 根治。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "insulin", sectionName: "胰島與 Insulin",
    keywords: "胰島 islet α β δ insulin C-peptide GLUT4 糖尿病 diabetes mellitus",
    snippet: "胰島細胞、insulin 結構與清除、GLUT4、糖尿病分型。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "insulinprep", sectionName: "Insulin 製劑與糖尿病治療",
    keywords: "regular NPH lente Vetsulin Caninsulin PZI glargine 酮酸中毒 DKA 低血糖 牛酮症 ketosis",
    snippet: "Regular 可 IV；NPH／Lente 中效；PZI／glargine 長效；低血糖處理。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "oral", sectionName: "口服降血糖藥",
    keywords: "sulfonylurea glipizide metformin acarbose ATP-sensitive K channel 口服降血糖",
    snippet: "Sulfonylurea 關 K⁺ 通道促分泌；metformin 不促分泌、腎病禁用；acarbose 減少 insulin 需求。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "hypogly", sectionName: "Glucagon 與胰島素瘤用藥",
    keywords: "glucagon insulinoma 胰島素瘤 octreotide somatostatin diazoxide 嗜鉻細胞瘤",
    snippet: "Glucagon 治 insulin 低血糖但胰島素瘤禁用；diazoxide 開 K⁺ 通道；octreotide。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "糖尿病 類固醇 甲亢 腎病 metformin 胰島素瘤 vWD 懷孕 共病",
    snippet: "糖尿病合併類固醇、甲亢貓合併腎病、胰島素瘤低血糖等情境的用藥考量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 國考 desmopressin sometribove regular insulin metformin",
    snippet: "課程 2025 期末與內分泌考古題考點，以及推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "腦下垂體、甲狀腺、胰臟激素藥物一句話重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "腦下垂體、甲狀腺與胰臟激素藥物",
    url: "大三/獸醫藥理學/腦下垂體荷爾蒙.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 甲亢貓 糖尿病犬",
    snippet: "10 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "生殖 reproduction 黃體 corpus luteum estrogen progestin androgen PGF2α 重點",
    snippet: "黃體是核心；estrogen 犬貓骨髓抑制；altrenogest 同期化；PGF2α 不可 IV；finasteride 治攝護腺肥大。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "estradiol DES altrenogest megestrol testosterone finasteride gonadorelin deslorelin dinoprost cloprostenol 劑量 途徑",
    snippet: "本頁所有生殖激素藥物的機轉、途徑與參考劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "cycle", sectionName: "動情週期與激素調控",
    keywords: "動情週期 estrus cycle 卵泡期 黃體期 LH 高峰 犬黃體",
    snippet: "各藥物在動情週期的介入點；犬黃體不論懷孕與否都持續。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "estrogen", sectionName: "Estrogens",
    keywords: "estradiol estriol estrone DES diethylstilbestrol zeranol aromatase 尿失禁 phenylpropanolamine 再生不良性貧血 tamoxifen",
    snippet: "Estrogen 種類、酯類劑型、用途與更好的替代；犬貓骨髓抑制；DES 只剩括約肌失禁。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "progestin", sectionName: "Progestins",
    keywords: "progesterone altrenogest melengestrol megestrol medroxyprogesterone 同期化 避孕 子宮蓄膿 糖尿病",
    snippet: "Progestin 延長黃體期、停藥後同期發情；副作用子宮蓄膿、糖尿病、腎上腺抑制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "androgen", sectionName: "Androgens、同化類固醇與抗雄性素",
    keywords: "testosterone DHT stanozolol boldenone trenbolone danazol finasteride 5α-reductase 攝護腺肥大 同化",
    snippet: "雄性素作用與用途；danazol 輔助 IMHA／ITP；finasteride 抑制 DHT。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "gnrh", sectionName: "GnRH 與類似物",
    keywords: "GnRH gonadorelin deslorelin leuprolide 去敏感 化學去勢 Ovsynch 定時人工授精 雪貂 鸚鵡",
    snippet: "GnRH 類似物脈衝刺激、持續抑制；deslorelin 可逆不孕；Ovsynch 方案。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "gonadotropin", sectionName: "促性腺激素",
    keywords: "hCG eCG PMSG FSH LH 半衰期 醣類 超級排卵 胚胎移植 隱睪",
    snippet: "hCG LH 樣、eCG FSH 樣；醣類越多半衰期越長；跨物種過敏。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "pgf", sectionName: "PGF2α 與類似物",
    keywords: "PGF2α dinoprost cloprostenol fenprostalene 黃體溶解 luteolysis 流產 分娩 子宮蓄膿 母豬",
    snippet: "PGF2α 黃體溶解與子宮收縮；IM 不可 IV；母豬不適用；cloprostenol 劑量 1–5%。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "prolactin", sectionName: "泌乳素、D2 促效劑與 Mifepristone",
    keywords: "prolactin bromocriptine cabergoline mifepristone RU-486 domperidone 誤配 mismating 終止妊娠",
    snippet: "D2 促效劑溶解犬黃體終止妊娠；mifepristone 為 PR 拮抗劑。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "scenarios", sectionName: "依臨床目的選藥",
    keywords: "誤配 假懷孕 子宮蓄膿 尿失禁 攝護腺肥大 同期化 選藥",
    snippet: "依臨床目的整理首選與不建議的生殖藥物。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "糖尿病 子宮蓄膿 骨髓抑制 懷孕 肝病 休藥期 共病",
    snippet: "Progestin 與糖尿病、estrogen 與骨髓、懷孕禁用藥物、產食動物休藥期。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 altrenogest DES leuprolide finasteride 國考",
    snippet: "2025 期末考第 35、42、43、44 題與內分泌考古題考點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "生殖激素藥物一句話重點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "性腺與生殖賀爾蒙藥物",
    url: "大三/獸醫藥理學/性腺與生殖賀爾蒙藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 Ovsynch 誤配",
    snippet: "9 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "利尿劑 diuretics 作用位點 低血鉀 高血鉀 鈣 重點",
    snippet: "位置決定效力與副作用；loop 排鈣、thiazide 保鈣；上游利尿劑低血鉀、保鉀利尿劑高血鉀。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "acetazolamide mannitol furosemide torsemide hydrochlorothiazide spironolactone amiloride 劑量 途徑",
    snippet: "本頁所有利尿劑的作用位點、途徑與參考劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "kidney", sectionName: "腎臟功能與尿液形成",
    keywords: "腎臟 過濾 再吸收 分泌 有機酸分泌 有機鹼分泌 probenecid",
    snippet: "尿液形成三步驟；loop 與 thiazide 經有機酸分泌系統到達作用點。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "nephron", sectionName: "腎元各段與作用位點",
    keywords: "近曲小管 亨利氏環 上行粗段 遠曲小管 集尿管 Na/K/2Cl Na/Cl aldosterone ADH 管腔正電位",
    snippet: "各段重吸收比例、轉運體與作用的利尿劑；鈣的走向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "cai", sectionName: "碳酸酐酶抑制劑",
    keywords: "acetazolamide methazolamide dichlorphenamide 碳酸酐酶 青光眼 高海拔 高氯性酸中毒 肝性腦病",
    snippet: "CAI 用於青光眼；毒性為高氯性代謝性酸中毒、結石、失鉀；肝病禁用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "osmotic", sectionName: "滲透性利尿劑",
    keywords: "mannitol glycerol 滲透性 少尿 腦水腫 青光眼 肺水腫 禁忌",
    snippet: "Mannitol 緩慢 IV；不可用於肺水腫與 CHF。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "loop", sectionName: "Loop 利尿劑",
    keywords: "furosemide torsemide bumetanide ethacrynic acid EIPH 耳毒性 aminoglycoside 低血鉀 馬 口服",
    snippet: "Furosemide 抑制 Na⁺/K⁺/2Cl⁻、增加 PGE2；馬口服 5%；耳毒性與低血鉀；torsemide 效力 10 倍。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "thiazide", sectionName: "Thiazides",
    keywords: "hydrochlorothiazide chlorothiazide 草酸鈣 腎性尿崩症 高血糖 Naquasone 乳房水腫",
    snippet: "Thiazide 保鈣治草酸鈣結石、矛盾性治療腎性尿崩症；高血糖。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "ksparing", sectionName: "保鉀利尿劑",
    keywords: "spironolactone amiloride triamterene canrenone 高血鉀 ACEI aldosterone 拮抗",
    snippet: "Na⁺ 通道阻斷劑與 aldosterone 拮抗劑；高血鉀風險與作用位點總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "others", sectionName: "其他：Methylxanthines、酒精、酸鹼化劑",
    keywords: "theophylline caffeine adenosine ethanol ADH NH4Cl ammonium chloride potassium citrate NaHCO3 struvite",
    snippet: "Methylxanthine 拮抗 adenosine；酒精抑制 ADH；尿液酸化與鹼化劑（講義 NH₄Cl 結石種類待確認）。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "nephrotox", sectionName: "常見腎毒性藥物",
    keywords: "腎毒性 aminoglycoside amphotericin NSAID cyclosporine sulfonamide",
    snippet: "四種腎毒性型態與代表藥物；利尿劑本身也會降低腎灌流。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "digoxin 低血鉀 ACEI spironolactone NSAID aminoglycoside 肺水腫 貓 糖尿病 肝病 高血鈣 共病",
    snippet: "Digoxin＋低血鉀、ACEI＋spironolactone、NSAID 減弱 furosemide 等情境。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 國考 methylxanthine adenosine",
    snippet: "課程考古的 methylxanthine 題與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習 位點 毒性",
    snippet: "五類利尿劑位點、代表藥、用途與毒性總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "利尿劑",
    url: "大三/獸醫藥理學/利尿劑.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 青光眼 二尖瓣",
    snippet: "9 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "抗黴菌 antifungal ergosterol cholesterol 重點",
    snippet: "選擇性來自 ergosterol；多烯結合、唑類與 terbinafine 抑制合成；griseofulvin 微管；flucytosine 核酸。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "amphotericin nystatin ketoconazole itraconazole fluconazole terbinafine griseofulvin flucytosine 劑量",
    snippet: "所有抗黴菌藥的標的、途徑與參考劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "background", sectionName: "真菌感染背景與藥物分類",
    keywords: "真菌 雙型性 皮癬菌 念珠菌 隱球菌 芽生菌 組織胞漿菌 分類",
    snippet: "真菌感染背景與依作用標的的藥物分類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "polyene", sectionName: "多烯類：Amphotericin B 等",
    keywords: "amphotericin B nystatin natamycin 多烯 polyene 腎毒性 脂質劑型 AmBisome Abelcet 角膜黴菌",
    snippet: "Amphotericin B 腎毒性機轉與預防；nystatin、natamycin 局部使用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "azole", sectionName: "唑類 Azoles",
    keywords: "azole imidazole triazole ketoconazole itraconazole fluconazole voriconazole posaconazole enilconazole P450 lanosterol CSF 胃酸",
    snippet: "唑類抑制 lanosterol demethylase；fluconazole 進 CSF、不需胃酸；ketoconazole 抑制類固醇合成。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "interaction", sectionName: "唑類毒性與交互作用",
    keywords: "肝毒性 貓 ketoconazole digoxin midazolam cyclosporine warfarin cisapride phenobarbital 交互作用 致畸胎",
    snippet: "唑類副作用與藥物交互作用表；amphotericin B、griseofulvin、flucytosine 交互作用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "terbinafine", sectionName: "Terbinafine",
    keywords: "terbinafine allylamine squalene epoxidase 皮癬菌",
    snippet: "Terbinafine 抑制 squalene epoxidase、無 P450 交互作用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "griseofulvin", sectionName: "Griseofulvin",
    keywords: "griseofulvin 微管 角質 皮癬菌 FIV 懷孕貓 致畸胎",
    snippet: "Griseofulvin 沉積新生角質；FIV 貓白血球減少、懷孕貓禁用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "flucytosine", sectionName: "Flucytosine 與其他",
    keywords: "flucytosine 5-FC cytosine deaminase 5-FU 隱球菌腦膜炎 lufenuron iodide mefenoxam 腐黴菌",
    snippet: "Flucytosine 選擇性來自 cytosine deaminase；其他抗黴菌藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "clinical", sectionName: "臨床整合：選藥與共病",
    keywords: "選藥 皮癬菌 隱球菌 麴菌 腎病 肝病 貓 懷孕 digoxin PPI phenobarbital cyclosporine",
    snippet: "依臨床情境選藥與共病禁忌。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 posaconazole ketoconazole 國考",
    snippet: "2025 期末考第 49 題與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "抗黴菌藥標的、特點與毒性總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗黴菌藥物",
    url: "大三/獸醫藥理學/抗黴菌藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題",
    snippet: "8 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "抗病毒 antiviral 核苷類似物 鏈終止 重點",
    snippet: "四種作用點；核苷類似物鏈終止；famciclovir 貓 FHV-1；AZT FIV；ω-interferon。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "idoxuridine acyclovir famciclovir zidovudine amantadine oseltamivir interferon 劑量",
    snippet: "所有抗病毒藥的機轉、途徑與參考劑量。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "lifecycle", sectionName: "病毒生活史與作用點",
    keywords: "病毒生活史 脫殼 轉錄 轉譯 釋出 潛伏感染 pyrimidine purine 核苷",
    snippet: "病毒生活史四種作用點與核苷類似物分類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "herpes", sectionName: "抗疱疹病毒核苷類似物",
    keywords: "acyclovir famciclovir penciclovir thymidine kinase FHV-1 貓疱疹 idoxuridine trifluridine cidofovir ganciclovir vidarabine cytarabine",
    snippet: "Acyclovir 機轉；FHV-1 對 acyclovir 不敏感、貓用 famciclovir；眼用抗疱疹藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "azt", sectionName: "Zidovudine（FIV）",
    keywords: "zidovudine AZT FIV 反轉錄酶 NRTI 貧血",
    snippet: "AZT 用於 FIV、不清除病毒血症、貧血。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "influenza", sectionName: "Amantadine 與 Oseltamivir",
    keywords: "amantadine M2 NMDA 慢性疼痛 rimantadine oseltamivir neuraminidase 犬小病毒 parvovirus",
    snippet: "Amantadine 抑制脫殼、NMDA 拮抗止痛；oseltamivir 抑制 neuraminidase。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "immune", sectionName: "Interferon、Ribavirin、L-Lysine",
    keywords: "interferon omega ribavirin lysine arginine 免疫調節 FeLV 卡里西",
    snippet: "ω-interferon 免疫調節；ribavirin 對貓有毒；L-lysine 競爭 arginine。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "clinical", sectionName: "臨床整合：物種與共病",
    keywords: "貓 FHV-1 FIV 犬小病毒 慢性疼痛 腎病 懷孕 家禽",
    snippet: "依物種與共病選擇抗病毒藥。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 omega interferon 國考",
    snippet: "2025 期末考第 50 題與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "抗病毒藥作用點、用途與注意事項總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗病毒藥物",
    url: "大三/獸醫藥理學/抗病毒藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 FHV-1",
    snippet: "6 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "抗癌 化療 anticancer chemotherapy 重點 貓禁用",
    snippet: "化療打快速分裂細胞；phosphoramide mustard、carboplatin 貓可用、5-FU 與 cisplatin 貓禁用、doxorubicin 心毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "cyclophosphamide cisplatin carboplatin 5-FU methotrexate vincristine doxorubicin L-asparaginase toceranib 劑量 mg/m2",
    snippet: "所有抗癌藥的機轉、途徑、劑量與招牌毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "principles", sectionName: "癌症與化療原則",
    keywords: "致癌 p53 Ras APC 腫瘤負荷 合併化療 體表面積 BSA 細胞週期",
    snippet: "10¹² 細胞負荷、合併用藥原則、BSA 劑量與細胞週期專一性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "alkylating", sectionName: "烷化劑",
    keywords: "烷化劑 alkylating cyclophosphamide ifosfamide acrolein mesna chlorambucil lomustine CCNU streptozotocin dacarbazine 出血性膀胱炎",
    snippet: "Cyclophosphamide 經 P450 活化成 phosphoramide mustard 與 acrolein；lomustine 肝毒性；dacarbazine 貓不可用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "platinum", sectionName: "鉑類：Cisplatin、Carboplatin",
    keywords: "cisplatin carboplatin 鉑 腎毒性 嘔吐 貓 肺水腫",
    snippet: "Cisplatin 嘔吐腎毒性、貓致命肺水腫；carboplatin 貓可用、骨髓抑制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "antimetabolite", sectionName: "抗代謝物",
    keywords: "抗代謝物 mercaptopurine thioguanine 5-FU fluorouracil thymidylate synthase cytarabine gemcitabine methotrexate DHFR leucovorin",
    snippet: "S 期專一；6-TG purine 拮抗；5-FU 貓禁用；methotrexate 與 leucovorin。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "plant", sectionName: "植物生物鹼",
    keywords: "vincristine vinblastine vinca 微管 CTVT taxane paclitaxel etoposide topoisomerase 外滲",
    snippet: "Vinca 微管解聚、治 CTVT；taxane 穩定微管；etoposide 犬口服。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "antibiotic", sectionName: "細胞毒性抗生素",
    keywords: "doxorubicin 心毒性 dexrazoxane 鐵 mitoxantrone bleomycin 肺纖維化 anthracycline",
    snippet: "Doxorubicin 累積心毒性與 dexrazoxane；bleomycin 肺纖維化。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "misc", sectionName: "其他：酵素、荷爾蒙、NSAID、TKI",
    keywords: "L-asparaginase 過敏 prednisolone tamoxifen piroxicam toceranib masitinib 肥大細胞瘤 TKI",
    snippet: "L-asparaginase、糖皮質素、tamoxifen、piroxicam 與 TKI。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "adverse", sectionName: "化療共通副作用",
    keywords: "副作用 嘔吐 骨髓抑制 G-CSF 掉毛 外滲 組織壞死",
    snippet: "嘔吐、骨髓抑制（最常見劑量限制）、掉毛、外滲壞死。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "clinical", sectionName: "臨床整合：物種與共病",
    keywords: "貓 禁用 cisplatin 5-FU dacarbazine 心臟病 肝病 腎病 膀胱炎 MDR1",
    snippet: "貓禁用抗癌藥與共病禁忌。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 phosphoramide mustard dexrazoxane thioguanine carboplatin 國考",
    snippet: "2025 期末考第 4–7 題與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "各類抗癌藥代表藥、機轉與招牌毒性。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗癌藥物",
    url: "大三/獸醫藥理學/抗癌藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 淋巴瘤",
    snippet: "9 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "抗寄生蟲 驅蟲 anthelmintic 重點 MDR1 心絲蟲",
    snippet: "BZD 抑制 β-tubulin；nicotinic 促效痙攣麻痺；ML 對絛蟲吸蟲無效、MDR1；melarsomine 貓不可用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "drugtable", sectionName: "本頁藥物總覽",
    keywords: "albendazole fenbendazole levamisole pyrantel ivermectin milbemycin melarsomine praziquantel clorsulon 劑量",
    snippet: "所有抗蠕蟲藥的機轉、途徑與注意事項。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "intro", sectionName: "選擇性毒性與作用機轉",
    keywords: "選擇性毒性 endectocide pyrethrin 除蟲菊 神經傳導物質 nAChR glutamate GABA latrophilin",
    snippet: "選擇性毒性、作用方式分類、寄生蟲神經傳導物質與抗線蟲藥作用位置。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "bzd", sectionName: "Benzimidazoles",
    keywords: "benzimidazole albendazole fenbendazole oxfendazole thiabendazole β-tubulin 致畸胎 休藥期",
    snippet: "BZD 抑制 β-tubulin 聚合；albendazole 廣效致畸胎；fenbendazole 腸道首選。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "nicotinic", sectionName: "Nicotinic agonists",
    keywords: "levamisole pyrantel morantel nicotinic 痙攣性麻痺 免疫刺激 癲癇",
    snippet: "Nicotinic 促效劑；levamisole 安全範圍窄；癲癇犬謹慎。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "ml", sectionName: "Macrocyclic lactones 與 MDR1",
    keywords: "ivermectin doramectin selamectin avermectin milbemycin glutamate-gated chloride MDR1 P-glycoprotein Collie Australian Shepherd",
    snippet: "Macrocyclic lactones 機轉、對絛蟲吸蟲無效、MDR1 品種與 P-gp 抑制劑交互作用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "othernema", sectionName: "其他抗線蟲藥",
    keywords: "piperazine emodepside latrophilin dichlorvos 有機磷 豬",
    snippet: "Piperazine GABA 促效；emodepside latrophilin；dichlorvos 只用於豬。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "heartworm", sectionName: "心絲蟲治療與預防",
    keywords: "心絲蟲 heartworm melarsomine 殺成蟲 微絲蟲 milbemycin ivermectin moxidectin 預防 L4 血栓性肺炎",
    snippet: "Melarsomine 殺成蟲（貓不可用）；殺微絲蟲劑量；每月 ML 殺 L4 預防。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "cestode", sectionName: "抗絛蟲藥",
    keywords: "praziquantel epsiprantel dichlorophene 絛蟲 Dipylidium Taenia Echinococcus 中間宿主",
    snippet: "Praziquantel 所有絛蟲；BZD 對 Dipylidium 無效；dichlorophene 去耦聯。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "trematode", sectionName: "抗吸蟲藥",
    keywords: "clorsulon albendazole 肝吸蟲 Fasciola hepatica 糖解",
    snippet: "Clorsulon 對成熟與未成熟肝吸蟲有效、懷孕安全。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "resistance", sectionName: "抗藥性管理",
    keywords: "抗藥性 resistance refugia FECRT 糞卵數減少試驗 小型反芻獸 輪牧",
    snippet: "抗藥機轉、FECRT <95%、refugia 與管理策略。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "clinical", sectionName: "臨床整合：共病與用藥",
    keywords: "MDR1 癲癇 貓 心絲蟲 懷孕 肝腎 休藥期 共病",
    snippet: "MDR1、癲癇犬、貓心絲蟲、懷孕與產食動物的驅蟲藥選擇。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "exam", sectionName: "考點整理",
    keywords: "考古 期末考 β-tubulin melarsomine clorsulon 國考",
    snippet: "2025 期末考第 45–47 題與推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習",
    snippet: "抗蠕蟲藥類別、標的與關鍵點總表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "抗寄生蟲藥物 I：抗蠕蟲藥",
    url: "大三/獸醫藥理學/抗寄生蟲藥物.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 Australian Shepherd",
    snippet: "8 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "abstract", sectionName: "重點摘要",
    keywords: "消毒劑 防腐劑 disinfectant antiseptic 重點",
    snippet: "先清潔再消毒；Spaulding；酒精對無套膜病毒無效；chlorhexidine 與 saline 沉澱；酚類貓禁用。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "drugtable", sectionName: "本頁藥劑總覽",
    keywords: "肥皂 QAC 酒精 碘 漂白水 chlorhexidine glutaraldehyde H2O2 PPMS Virkon phenol triclosan ethylene oxide",
    snippet: "所有消毒防腐藥劑的機轉、抗菌譜、用途與限制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "concepts", sectionName: "清潔、防腐、消毒與滅菌",
    keywords: "清潔劑 防腐劑 消毒劑 滅菌 Spaulding critical semicritical noncritical 消毒等級",
    snippet: "三者定義比較、防腐劑適應症、消毒等級與 Spaulding 分類。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "surfactant", sectionName: "界面活性劑",
    keywords: "肥皂 陰離子 QAC 四級銨 陽離子 沉澱 失活",
    snippet: "肥皂與 QAC 混合沉澱；QAC 受有機物與材質吸附影響。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "alcohol", sectionName: "酒精",
    keywords: "酒精 乙醇 異丙醇 70% 無套膜病毒 芽孢 易燃",
    snippet: "70% 乙醇或 50% 異丙醇；對芽孢與無套膜病毒無效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "halogen", sectionName: "鹵素：碘與氯",
    keywords: "碘 povidone-iodine iodophor 碘酊 甲狀腺 次氯酸鈉 漂白水 HOCl pH Microsporum canis 氯氣",
    snippet: "PI 稀釋 1% 與全身毒性；HOCl pH 依賴、漂白水限制。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "biguanide", sectionName: "Biguanides：Chlorhexidine、PHMB",
    keywords: "chlorhexidine 殘留活性 生理食鹽水 沉澱 肥皂 PHMB 洗耳 MRSA",
    snippet: "Chlorhexidine 優點與限制；PHMB 用途。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "aldehyde", sectionName: "醛類",
    keywords: "formaldehyde formalin glutaraldehyde 烷化 高階消毒 致癌 PPE",
    snippet: "醛類殺芽孢、禁作防腐劑、需 PPE。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "oxidizer", sectionName: "氧化劑",
    keywords: "過氧化氫 H2O2 纖維母細胞 AHP PPMS Virkon 小病毒",
    snippet: "3% H₂O₂ 傷纖維母細胞；AHP 表面消毒；PPMS 對小病毒有效。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "phenol", sectionName: "酚類與 Triclosan",
    keywords: "phenol 石炭酸 貓 葡萄糖醛酸 triclosan enoyl-ACP reductase",
    snippet: "酚類只用於非 critical 物品、貓敏感；triclosan 濃度依賴機轉。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "gas", sectionName: "氣體滅菌",
    keywords: "ethylene oxide EtO 氣體電漿 formaldehyde gas 濕度 滅菌",
    snippet: "EtO、H₂O₂ 氣體電漿、甲醛氣體的特性與條件。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "clinical", sectionName: "臨床整合：場景與選擇",
    keywords: "犬小病毒 籠舍 皮癬菌 術前 傷口沖洗 內視鏡 貓 腎病 碘",
    snippet: "院內場景的消毒劑選擇與病患禁忌。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "exam", sectionName: "考點整理",
    keywords: "國考 考點",
    snippet: "推測國考方向。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "summary", sectionName: "學習重點整理",
    keywords: "重點 整理 複習 芽孢 無套膜病毒 有機物",
    snippet: "各藥劑對芽孢、無套膜病毒與有機物的比較表。"
  },
  {
    subject: "獸醫藥理學", semester: "大三", week: null, weekTitle: "消毒劑與防腐劑",
    url: "大三/獸醫藥理學/消毒劑與防腐劑.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 選擇題 情境題 小病毒",
    snippet: "7 題選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "quick", sectionName: "劑量計算與計時器",
    keywords: "CPR 急救 劑量計算 體重 計時器 epinephrine atropine 去顫 J/kg",
    snippet: "輸入體重自動算急救藥物抽取量與去顫能量；2 分鐘循環計時器與事件紀錄。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "overview", sectionName: "流程總覽",
    keywords: "CPR 流程 RECOVER 2024 可電擊 不可電擊 心跳停止",
    snippet: "壓胸→通氣→監測→每 2 分鐘看心律；2024 RECOVER 主要改變。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "recognize", sectionName: "辨識與啟動",
    keywords: "心跳停止 cardiac arrest 辨識 DNR 麻醉中",
    snippet: "辨識心跳停止、立即壓胸、麻醉病患關閉 vaporizer 並拮抗。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "bls", sectionName: "基本生命支持 BLS",
    keywords: "BLS 壓胸 100-120 深度 手位 深胸 桶狀胸 貓 小型犬 通氣 10 次 30:2",
    snippet: "壓胸速率深度與手位、通氣 10 次／分、未插管 30:2。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "als", sectionName: "進階生命支持 ALS",
    keywords: "ALS ECG ETCO2 18 mmHg IV IO 氣管內給藥 拮抗劑",
    snippet: "ECG、ETCO₂ ≥18 mmHg、IV／IO 通路、拮抗劑。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "rhythm", sectionName: "依心律處置",
    keywords: "VF 心室顫動 無脈 VT asystole PEA 去顫 2 J/kg 4 J/kg esmolol lidocaine",
    snippet: "可電擊心律先去顫；不可電擊心律 epinephrine 每隔一輪、atropine 單次。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "drugs", sectionName: "急救藥物總表",
    keywords: "epinephrine vasopressin atropine lidocaine esmolol naloxone atipamezole calcium bicarbonate magnesium",
    snippet: "急救藥物劑量、途徑、適應症與出處。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "special", sectionName: "可逆原因與特殊情況",
    keywords: "可逆原因 高血鉀 低血容 輸液 低體溫 開胸 CPR",
    snippet: "可逆原因處置、輸液原則、開胸 CPR。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "rosc", sectionName: "ROSC 與停止 CPR",
    keywords: "ROSC 恢復自發循環 ETCO2 上升 停止 CPR",
    snippet: "ROSC 判斷與之後的監測、停止 CPR 的決定。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "team", sectionName: "團隊分工與急救車",
    keywords: "團隊 分工 指揮者 急救車 清單",
    snippet: "急救團隊角色與急救車檢查清單。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "急救流程：犬貓 CPR",
    url: "上群/急救流程_犬貓CPR.html",
    section: "sources", sectionName: "來源差異與待確認",
    keywords: "教科書 RECOVER 差異 待確認",
    snippet: "麻醉教科書與 2024 RECOVER 的差異對照與待補項目。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "藥名對照：商品名 ↔ 學名",
    url: "上群/藥名對照.html",
    section: "lookup", sectionName: "查詢",
    keywords: "商品名 學名 藥名對照 brand generic Abelcet Adriamycin Aldactone Altrenogest AmBisome Amoxicillin-Clavulanate Amphotericin B Ampicillin-Sulbactam Atopica Benazepril Boldenone Butorphanol Caninsulin Carprofen Cefovecin Ceftiofur Cerenia Cestex Clavamox Cloprostenol Convenia Cyclosporine A Cyproheptadine Cytopoint Darbazine Deracoxib Deramaxx Deslorelin Diclofenac Digibind Digoxin Immune FAB Dinoprost Dirlotapide Doxorubicin Droperidol Enacard Enalapril Epsiprantel Equipoise Estrumate EtoGesic Etodolac Excenel Famciclovir Famvir Feldene Finasteride Firocoxib Fortekor Furosemide Glucophage Imipenem-Cilastatin Immiticide Imodium Innovar-Vet Insulin, NPH／Lente Insulin, PZI／glargine Isopropamide Lamisil Lantus Lasix Lokivetmab Loperamide Lufenuron Lutalyse Maropitant Megestrol acetate Melarsomine Meloxicam Metacam Metformin Naquasone Naxcel Nolvadex Octreotide Onsior Optimmune Oseltamivir Ovaban Ovuplant PZI Vet Paccal Vet Paclitaxel Palladia Pilian Piperacillin-Tazobactam Piroxicam Posilac Potassium peroxymonosulfate Previcox Primaxin Prochlorperazine Program Proscar Regu-Mate Rimadyl Robenacoxib Sandostatin Simethicone Slentrol Sometribove Spironolactone Suprelorin Surpass Tamiflu Tamoxifen Taxol Telazol Tepoxalin Terbinafine Ticarcillin-Clavulanate Tiletamine Timentin Toceranib Torbutrol Trichlormethiazide Trilostane Unasyn Vetoryl Vetsulin Virkon Zosyn Zubrin",
    snippet: "輸入院內商品名或學名，查出是什麼藥、類別與筆記位置（例如 Pilian = Cyproheptadine）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "藥名對照：商品名 ↔ 學名",
    url: "上群/藥名對照.html",
    section: "mine", sectionName: "我遇到的新藥名",
    keywords: "院內藥名 記錄",
    snippet: "在院內遇到的新藥名先記在手機，之後整理補進對照表。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "藥名對照：商品名 ↔ 學名",
    url: "上群/藥名對照.html",
    section: "names", sectionName: "學名、商品名怎麼分",
    keywords: "學名 商品名 generic name brand name 複方",
    snippet: "學名是成分名、商品名是藥廠品牌；看包裝成分欄找學名。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "abstract", sectionName: "核心結論",
    keywords: "PBMT tPBMT 經顱 光生物調節 雷射 犬認知功能障礙 CCDS 失智 證據等級 外推",
    snippet: "書上建議：近紅外線、手持件接觸顱骨背側左右半球、0.25–1.5 W/cm²、約20 J/cm²、中大型犬1000–1400 J；沒有獸醫研究證實療效，參數為外推。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "pbmt", sectionName: "PBMT 是什麼",
    keywords: "Photobiomodulation 光生物調節 LLLT 冷雷射 CCO 細胞色素c氧化酶 粒線體 ATP",
    snippet: "用紅光到近紅外線在細胞層級促進修復、減輕發炎；主要光受體為粒線體的細胞色素c氧化酶。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "why", sectionName: "為什麼可能對 CCDS 有效",
    keywords: "CCDS 阿茲海默 Aβ 類澱粉蛋白 微膠細胞 M2 粒線體 血流 氧化壓力 發炎",
    snippet: "血流受損、粒線體功能障礙、氧化壓力與發炎是CCDS核心，也是PBMT擅長處理的環節；證據多為囓齒類與機轉層級。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "params", sectionName: "書上建議的參數",
    keywords: "波長 為什麼810 810nm 980nm 660 1064 輻照度 W/cm2 J/cm2 皮質 5-10 脈衝 10Hz 40Hz duty cycle 療程",
    snippet: "皮膚表面0.25–1.5 W/cm²、約20 J/cm²、皮質最低5–10 J/cm²；CW或alpha/gamma脈衝；50% duty cycle時間加倍。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "calc", sectionName: "劑量怎麼算＋計算機",
    keywords: "劑量計算 計算機 焦耳 功率 時間 光斑面積 duty",
    snippet: "總能量=面積×J/cm²；時間=總能量÷功率；輻照度=功率÷光斑面積，需落在0.25–1.5 W/cm²。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "device", sectionName: "範例：4.5 kg 小型犬與 GBOX",
    keywords: "GBOX 4.5kg 雪納瑞 小型犬 810nm 1.5W 300s 450J 面板 Pre-Set",
    snippet: "1.5 W、CW、300 s（450 J）對頭頂面積約20–25 cm²的小型犬約20 J/cm²；面積較大時用時間=20×面積÷1.5延長。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "sop", sectionName: "操作流程與安全",
    keywords: "護目鏡 禁忌 顱內出血 亞急性頭部外傷 持續移動 接觸",
    snippet: "病患與操作者戴護目鏡、手持件全程移動；懷疑顱內持續出血或亞急性頭部外傷不要用。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "course", sectionName: "療程頻率與療效評估",
    keywords: "療程 頻率 維持 每週 2-3次 4-6週 評估",
    snippet: "第1週2–3次，之後每週2次、每週1次，再每2–3週維持；作者觀察多數4–6週內改善（非對照試驗）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "quotes", sectionName: "原文摘錄與中譯",
    keywords: "原文 摘錄 中譯 Winkler Miller Wiley Laser Therapy in Veterinary Medicine",
    snippet: "書Ch.16關鍵句摘錄與中譯：4–6週改善、無獸醫研究、理想參數未確立、輻照度、總焦耳數、療程、顱內出血禁忌。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "map", sectionName: "怎麼讀病毒名字與核酸",
    keywords: "病毒科 -viridae 核酸 dsDNA ssDNA 正股 負股 有封套 無封套 分類",
    snippet: "-viridae＝科、-virus＝屬；(+)ssRNA 可直接翻譯、(−)ssRNA 要先複製；有封套怕脂溶劑。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "dsdna", sectionName: "dsDNA 病毒",
    keywords: "疱疹病毒 痘病毒 非洲豬瘟 腺病毒 虹彩病毒 Herpesviridae Poxviridae Asfarviridae",
    snippet: "PRV、PCMV、豬痘、ASFV 與其他動物的 dsDNA 病毒。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "ssdna", sectionName: "ssDNA 病毒",
    keywords: "細小病毒 環狀病毒 PCV2 PPV Parvoviridae Circoviridae Anelloviridae 雞貧血",
    snippet: "PPV1、PCV2、犬貓細小、鸚鵡喙羽病、雞貧血病毒（新舊分類）。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "pos", sectionName: "(+)ssRNA 病毒",
    keywords: "小RNA病毒 黃病毒 冠狀病毒 動脈炎病毒 反轉錄病毒 Picornaviridae Flaviviridae Coronaviridae Arteriviridae Retroviridae",
    snippet: "FMD、SVD、CSF、JE、HEV、TGE／PED、PRRS、禽白血病等的科別。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "neg", sectionName: "(−)ssRNA 病毒",
    keywords: "正黏液 副黏液 流感 新城病 犬瘟熱 立百 藍眼病 棒狀病毒 狂犬病 Orthomyxoviridae Paramyxoviridae Rhabdoviridae",
    snippet: "流感（8 段）與副黏液（不分段：新城病、犬瘟熱、立百、藍眼病）、水疱性口炎、狂犬病。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "dsrna", sectionName: "分段 dsRNA 病毒",
    keywords: "輪狀病毒 藍舌病 法氏囊病 Sedoreoviridae Reoviridae Birnaviridae",
    snippet: "輪狀病毒、藍舌病（Sedoreoviridae）、禽呼腸病毒、法氏囊病。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "animal", sectionName: "依動物快速查",
    keywords: "豬 禽 牛羊 馬 犬貓 魚 病毒病 科",
    snippet: "從動物找病毒病屬於哪一科。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "病毒科與核酸類型",
    url: "國考/專題/病毒科與核酸類型.html",
    section: "confuse", sectionName: "名字很像、容易混淆的對照",
    keywords: "豬瘟 非洲豬瘟 正黏液 副黏液 Pestivirus Flavivirus 水疱性疾病 冠狀 動脈炎 包涵體 Reoviridae",
    snippet: "豬瘟 vs 非洲豬瘟、正黏液 vs 副黏液、Pestivirus vs Flavivirus、水疱性疾病四個病毒等。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "map", sectionName: "一頁總覽：精料過多到蹄葉炎的因果鏈",
    keywords: "瘤胃 pH 酸中毒 SARA 蹄葉炎 因果鏈 專題 反芻動物疾病學 國考 跨科 反芻動物疾病學 國考 跨科",
    snippet: "精料過多 → pH 下降 → 急性或 SARA → 內毒素與組織胺 → 蹄葉炎；總覽與章節導覽。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "flow", sectionName: "牛胃的運作過程",
    keywords: "瘤胃 網胃 瓣胃 皺胃 四個胃 反芻 唾液 緩衝 食道溝 前胃排空 反芻動物疾病學 國考 跨科",
    snippet: "牛胃四室與反芻：瘤胃發酵、反芻、網胃瓣胃皺胃的功能，仔牛食道溝例外。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "ph", sectionName: "瘤胃 pH：誰影響它、它又影響誰",
    keywords: "瘤胃 pH 酸中毒 乳酸 乳脂率 氨中毒 唾液緩衝 內毒素 肝膿瘍 反芻動物疾病學 國考 跨科",
    snippet: "纖維→反芻→唾液→pH 穩定；pH 下降影響微生物、VFA 與乳脂、採食量、瘤胃壁、肝與蹄。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "nums", sectionName: "各來源的數字對照",
    keywords: "瘤胃 pH 6.5–6.8 5.8–7.0 SARA 5.6 乳酸酸中毒 4.5–5.0 尿 pH 乳脂率 反芻動物疾病學 國考 跨科",
    snippet: "各講義與共筆的 pH 數字對照：理想值、SARA、乳酸酸中毒、尿 pH。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "sara", sectionName: "亞急性瘤胃酸中毒（SARA）",
    keywords: "SARA 亞急性瘤胃酸中毒 乳脂率 VFA 瘤胃 pH 5.6 肝膿瘍 蹄葉炎 反芻動物疾病學 國考 跨科",
    snippet: "SARA：瘤胃 pH 長期偏低、症狀不明顯；與急性酸中毒的差別、發現方式、後遺症與預防。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "confuse", sectionName: "容易混淆的對照",
    keywords: "酸中毒 腸毒血症 SARA 鼓脹 氣體性 泡沫性 氨中毒 NPN 反芻動物疾病學 國考 跨科",
    snippet: "瘤胃酸中毒 vs 腸毒血症、SARA vs 急性、氣體性 vs 泡沫性鼓脹、pH 過低 vs 過高。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "lam", sectionName: "蹄葉炎（laminitis）",
    keywords: "蹄葉炎 laminitis 內毒素 組織胺 微血管血栓 蹄真皮 跛行 蹄底潰瘍 白線病 延遲出現 反芻動物疾病學 國考 跨科",
    snippet: "蹄葉炎：瘤胃過酸 → 內毒素與組織胺 → 蹄真皮血管受損，延遲數週出現；病變與預防。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃 pH 與酸中毒",
    url: "國考/專題/瘤胃pH與酸中毒.html",
    section: "cross", sectionName: "同一件事在各科怎麼出現",
    keywords: "瘤胃酸中毒 生理 內科 普通疾病學 病理 藥理 實驗診斷 傳染病學 腸毒血症 D-乳酸 反芻動物疾病學 國考 跨科",
    snippet: "瘤胃酸中毒在各科的出現面向與可能考法（推測）。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "大腸桿菌致病型",
    url: "國考/專題/大腸桿菌致病型.html",
    section: "two", sectionName: "兩套分法",
    keywords: "大腸桿菌 血清型 致病型 pathotype serotype O K H F 抗原 O157:H7 ETEC EPEC AEEC STEC EDEC 國考 跨科",
    snippet: "血清型（O、K、H、F）看表面抗原；致病型看怎麼致病。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "大腸桿菌致病型",
    url: "國考/專題/大腸桿菌致病型.html",
    section: "types", sectionName: "致病型總表",
    keywords: "ETEC EPEC AEEC STEC EDEC EIEC EAEC EAggEC ExPEC APEC UPEC 腸毒素 LT STa Stx2e A/E 病灶 線毛 F4 F5 F6 F18 F41 K88 K99 987P",
    snippet: "各致病型的致病方式、腸道黏膜變化與代表疾病。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "大腸桿菌致病型",
    url: "國考/專題/大腸桿菌致病型.html",
    section: "severity", sectionName: "腸道侵略程度",
    keywords: "腸道 侵入 破壞絨毛 微絨毛 分泌性下痢 hypersecretion 水腫病 血痢 輪狀病毒 絨毛萎縮 嚴重度",
    snippet: "ETEC 不傷黏膜、EPEC 抹除微絨毛、STEC 毒素入血、ExPEC 在腸外；不是嚴重度排名。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "大腸桿菌致病型",
    url: "國考/專題/大腸桿菌致病型.html",
    section: "pig", sectionName: "豬：依日齡",
    keywords: "新生仔豬下痢 離乳後下痢 水腫病 尿道感染 乳房炎 F18 Stx2e type 1 P 線毛 仔牛 ETEC 家禽 APEC",
    snippet: "豬依日齡想哪一型；仔牛、家禽、人各怎麼出現。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "大腸桿菌致病型",
    url: "國考/專題/大腸桿菌致病型.html",
    section: "exam", sectionName: "國考題",
    keywords: "國考 大腸桿菌 豬水腫病 新生仔豬下痢 LT cholera toxin hypersecretion attaching effacing 14 題",
    snippet: "歷屆國考 14 題逐選項詳解。"
  },
  {
    subject: "禽病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/禽病學/期末專題.html",
    section: "ecoli_sal", sectionName: "多處發炎：大腸桿菌 vs 沙門氏菌",
    keywords: "F14 看圖題 纖維素性心包炎 肝包膜炎 氣囊炎 多發性漿膜炎 呼吸道源敗血症 氣囊病 纖毛 灰塵 12-16 天 骨髓 RA 幼鴨 大腸桿菌 沙門氏菌 雛白痢 Pullorum 心臟 關節 多處發炎 纖維素性心包炎 白色結節 肉芽腫 MacConkey 粉紅 無色 CCRD 氣囊炎 肝包膜炎",
    snippet: "心包肝包膜纖維素膜＝大腸桿菌；多器官白色結節＋2–3 週齡白色下痢＝雛白痢。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "家禽生產的大方向 這章在講什麼 王金和老師從產業面介紹家禽（p.2）：家禽種類、世界家禽產業、 台灣白肉雞產業（GP → PS → broiler） 、有色肉雞…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "kinds", sectionName: "家禽種類與產業概況",
    keywords: "家禽種類與產業概況 家禽的種類與世界、台灣產業 家禽的種類 Poultry vs Avian 世界家禽產業 台灣肉雞產業 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "先分清楚「家禽」和「鳥」：一個是群體醫療，一個是個體醫療。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "broiler", sectionName: "白肉雞育種與遺傳率",
    keywords: "白肉雞育種與遺傳率 白肉雞的育種金字塔與遺傳選拔 白肉雞的特徵 育種層級 A、B、C、D 四個品系 遺傳率 Heritability 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "白肉雞是國外育種公司育出的「洋雞」：台灣只從 GP 這一層開始養，四個品系雜交出商用肉雞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "breederfarm", sectionName: "種雞場與肉雞場",
    keywords: "種雞場與肉雞場 種雞場的分飼與白肉雞場 公母混養分飼 白肉雞場 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "肉種雞公母混養平飼才能自然交配，但公母需要的飼料量不同，所以要「混養分飼」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "colored", sectionName: "有色肉雞（土雞）",
    keywords: "有色肉雞（土雞） 有色肉雞：仿土雞與土雞 仿土雞 vs 土雞 有色肉雞沒有育種計畫 特色土雞 鵪鶉 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "有色肉雞沒有正式育種，種雞會抱蛋，所以生產方式和白肉雞完全不同。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "layer", sectionName: "蛋雞產業",
    keywords: "蛋雞產業 蛋雞品種、產業流程與光照 蛋雞品種 產業流程 強迫換羽 Forced molting 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "台灣蛋種雞全部進口；從種雞、中雞到蛋雞是三種不同的場。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "sexing", sectionName: "性連遺傳鑑別雌雄",
    keywords: "性連遺傳鑑別雌雄 性連遺傳：用羽速和羽色鑑別雛雞雌雄 雞的性染色體 鑑別方法 怎麼看羽速 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "雞的性染色體和人相反：公雞 ZZ、母雞 ZW。母雞只有一條 Z，所以 Z 上的基因在母雞一定表現，可以用來在出雛時分公母。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "hatchery", sectionName: "孵化場與飼養方式",
    keywords: "孵化場與飼養方式 孵化場、飼養方式與雞蛋溯源 孵化場單向流程 飼養方式與動福蛋 雞蛋溯源編碼 褐殼蛋與土雞蛋 假消息：白肉雞打荷爾蒙？ 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "孵化場是單向流程，溫濕度分三段；蛋殼上的編碼第 7 碼就是飼養方式。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "waterfowl", sectionName: "水禽產業：鴨與鵝",
    keywords: "水禽產業：鴨與鵝 台灣的水禽產業：鴨與鵝 鴨的分類與品種 鵝 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "鴨的品種名稱與用途很容易混；土番鴨是不同屬雜交、不能繁殖；鵝是唯一真正會吃草的家禽。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "think", sectionName: "講義的問題思考",
    keywords: "講義的問題思考 講義的「問題思考」與參考答案 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "老師在講義最後放了兩頁問題（p.79–80），下面的答案是整理者從講義其他頁找出來的；講義沒寫答案的標「推測」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是王金和老師的考古題，考試範圍以老師上課為準。講義最後的「問題思考」最可能直接出現。 資訊 王金和老師的歷屆考…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 15, weekTitle: "家禽生產",
    url: "大四上/禽病學/week15_家禽生產.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 家禽生產 Poultry Production 白肉雞 broiler 原種雞 GP 種雞 PS parent stock GGP pedigree 遺傳率 heritability 有色肉雞 土雞 仿土雞 蛋雞 Hy-Line 海蘭 性連遺傳 速羽 遲羽 主翼羽 覆主翼羽 孵化 強迫換羽 molting 動福蛋 溯源編碼 鴨 鵝 菜鴨 土番鴨 FCR 飼料轉換率",
    snippet: "13 題：選擇 8、是非 2、簡答 1、情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "禽類免疫系統的大方向 這章在講什麼 王金和老師介紹雞的免疫器官、血球、抗體與 母源抗體 。雞的免疫和哺乳類很像（p.2），但有幾個關鍵不同： 有華氏囊、沒有淋巴…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "history", sectionName: "雞是免疫學的功臣",
    keywords: "雞是免疫學的功臣 雞對免疫學的貢獻 第一個減毒活疫苗 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "很多免疫學的「第一次」都是在雞身上發現的。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "organs", sectionName: "免疫器官",
    keywords: "免疫器官 免疫系統的解剖 Anatomy of the Immune System 初級與次級淋巴器官 其他免疫器官 胸腺 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "雞沒有淋巴結，取而代之的是分布在黏膜的淋巴組織；華氏囊是鳥類特有的 B 細胞初級器官。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "bursa", sectionName: "華氏囊的發育",
    keywords: "華氏囊的發育 華氏囊的發育與退化 發育時間軸 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "華氏囊在胚胎期就開始形成，出生後快速長大，10 週齡後退化、23 週齡消失，所以「成雞沒有華氏囊」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "cells", sectionName: "免疫機制與血球",
    keywords: "免疫機制與血球 防禦機制與禽類血球 禽類血球 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "雞的白血球名稱和哺乳類不同：異嗜球取代嗜中性球，還有有核的血栓細胞。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "antibody", sectionName: "抗體 IgY",
    keywords: "抗體 IgY 抗體：IgY 與初次、二次免疫反應 IgY vs 哺乳類 IgG 初次與二次免疫反應 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "雞的主要血清抗體是 IgY，結構像 IgG 但比較大。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "maternal", sectionName: "母源抗體",
    keywords: "母源抗體 母源抗體 Maternal Antibodies 與保護缺口 母源抗體怎麼傳 母源抗體的消長 保護缺口 Immunity gap 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "母雞把抗體存在蛋裡給小雞，但這些抗體會一直掉；掉到保護不了、主動免疫又還沒起來的那段，就是「保護缺口」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "assay", sectionName: "抗體檢測",
    keywords: "抗體檢測 檢測免疫的方法 Assays to Measure Immunity 常用血清學方法 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "抗原清除後抗體還會維持數週，所以可以用血清學看雞群「打過疫苗沒、有沒有被感染」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "think", sectionName: "講義的問題思考",
    keywords: "講義的問題思考 講義的「問題思考」與參考答案 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "p.27 的六個問題，答案都在講義前面。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是王金和老師的考古題，考試範圍以老師上課為準。 資訊 王金和老師的歷屆考古 已整理在 期末考古・王金和老師 （…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 16, weekTitle: "禽類免疫系統",
    url: "大四上/禽病學/week16_禽類免疫系統.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 禽類免疫 Avian immune system 華氏囊 bursa of Fabricius 胸腺 thymus 哈氏腺 Harderian gland 盲腸扁桃 cecal tonsil 梅克爾憩室 CALT BALT GALT 無淋巴結 異嗜球 heterophil H/L ratio IgY IgM IgA 母源抗體 maternal antibody 移行抗體 保護缺口 immunity gap 巴斯德 減毒 干擾素",
    snippet: "13 題：選擇 8、是非 2、簡答 1、情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "疫苗與疫苗接種的大方向 這章在講什麼 王金和老師講 怎麼把疫苗打好 ：活毒與死毒的免疫機制、各種 接種途徑 的做法與效果、 母源抗體與病毒間的干擾 、疫苗株選擇…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "immune", sectionName: "活毒與死毒疫苗",
    keywords: "活毒與死毒疫苗 活毒與死毒疫苗的免疫反應 兩種疫苗的抗原處理 只用活毒 vs 活毒／死毒併用（以 ND 為例） 活毒疫苗在雞群中循環 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "死毒疫苗不能複製，被當成外來抗原；活毒會在細胞內複製，被當成內源抗原，所以活化的 T 細胞不一樣。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "route", sectionName: "接種途徑總覽",
    keywords: "接種途徑總覽 接種途徑 Methods of Administration 七種途徑 點眼、點鼻 注射 翼膜 Wing web 拌料 In feed 胚內 In ovo 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "每一種途徑都在「效果」和「人力」之間取捨。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "water", sectionName: "飲水免疫",
    keywords: "飲水免疫 飲水免疫 Drinking Water 原則 操作步驟（Pattison, Poultry Diseases） 疫苗水量 水質會殺死疫苗 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "飲水免疫最省力，但水裡的氯、金屬離子、喝水不均都會讓疫苗失效，所以準備步驟很多。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "spray", sectionName: "噴霧免疫與氣囊",
    keywords: "噴霧免疫與氣囊 噴霧免疫 Spray 與雞的氣囊 噴霧原則 為什麼顆粒太細危險：雞的氣囊 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "噴霧顆粒的大小決定疫苗停在哪裡：太細會深入氣囊，引起嚴重反應。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "maternal", sectionName: "母源抗體干擾",
    keywords: "母源抗體干擾 母源抗體的干擾 Interference by Maternal Antibody 哪些病靠母源抗體保護雛雞 干擾程度與半衰期 各病母源抗體半衰期與可有效免疫的最高力價 避免母源抗體干擾的建議 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "母源抗體會中和活毒疫苗；不同疾病受干擾的程度不同，母源抗體也以固定速度下降。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "interfere", sectionName: "病毒干擾與使用注意",
    keywords: "病毒干擾與使用注意 病毒間干擾、疫苗株選擇與使用注意事項 病毒間的干擾 疫苗株的選擇（以 ND 為例） 使用疫苗的注意事項 選疫苗與計畫要考慮的因素 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "兩種活毒疫苗打太近會互相干擾；混疫苗、稀釋水、死毒時機都有規則。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "program", sectionName: "種雞與肉雞免疫計畫",
    keywords: "種雞與肉雞免疫計畫 種雞與肉雞的免疫計畫 Vaccination Programs 種雞（breeders） 肉雞（broilers） 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "把前面的原則套到實際時程：種雞要撐整個產蛋期，肉雞只要撐到 5 週上市。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "think", sectionName: "講義的問題",
    keywords: "講義的問題 講義最後的三個問題 老師上課加問的是非題 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "p.39 的三題，答案依講義其他頁推出來（推論標明）。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 名詞對照：病名＋英文＋縮寫＋這頁的疫苗重點 關聯題型：病、疫苗、途徑、時間怎麼對起來 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是王金和老師的考古題，考試範圍以老師上課為準。 資訊 王金和老師的歷屆考古 已整理在 期末考古・王金和老師 （…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 17, weekTitle: "疫苗與疫苗接種",
    url: "大四上/禽病學/week17_疫苗與疫苗接種.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 疫苗 Vaccine Vaccination 活毒疫苗 死毒疫苗 不活化疫苗 MHC I MHC II CD4 CD8 接種途徑 飲水免疫 噴霧免疫 spray 點眼 點鼻 eye drop 注射 翼膜 wing web 禽痘 in ovo 胚內接種 母源抗體干擾 半衰期 病毒干擾 免疫計畫 種雞 肉雞 ND 新城病 疫苗株 Lasota B1 VG/GA 脫脂奶 氯 銅離子 氣囊",
    snippet: "14 題：選擇 9、是非 2、簡答 1、情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "血清抗體判讀的大方向 這章在講什麼 王金和老師教 怎麼用雞群的血清抗體做決策 ：為什麼要測、什麼時候測、要抽幾隻、怎麼算平均與變異、什麼力價算安全，以及 抗體數…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "why", sectionName: "為什麼測與何時測",
    keywords: "為什麼測與何時測 為什麼要測雞群抗體、何時測、怎麼建立基本資料 為何需要測定雞群的抗體 例行檢驗的時間 為何要建立基本資料、怎麼建立 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "單次的力價沒有意義，要和「這個場、這個雞齡、這個季節」的基本資料比，才知道是不是異常。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "sample", sectionName: "樣本數",
    keywords: "樣本數 要抽幾隻？樣本數的計算 檢出疾病（至少抓到一個陽性） 估計比例（信賴區間） 實務：一棟抽幾隻 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "兩種問題用兩種公式：「有沒有病」用檢出公式，「平均值估得多準」用信賴區間公式。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "stats", sectionName: "平均、CV 與 ELISA",
    keywords: "平均、CV 與 ELISA ELISA 原理、平均值與變異係數 CV ELISA 原理 平均值與 CV 怎麼算 CV 的判讀與老師的提醒 不同檢驗套組結果不同 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "HI 的力價是 2 的倍數，要先取對數再算；ELISA 力價直接算，但報告的平均是幾何平均。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "standard", sectionName: "判定標準與免疫指數",
    keywords: "判定標準與免疫指數 抗體力價的判定標準與免疫指數 VI 判定標準 免疫指數 Vaccination Index 5 週齡白肉雞 ND HI 分布（9 場） 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "「多少才夠」要分雞種、分疾病；VI 把平均高低和整齊度合成一個數字。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "profile", sectionName: "抗體曲線",
    keywords: "抗體曲線 疫苗反應與抗體曲線 CAV 抗體 肉雞活毒疫苗後的抗體 抗體上升在臨床症狀之前 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "把抗體放到時間軸上看：母源抗體下降、疫苗反應上升，野外感染會讓曲線偏離正常。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "dx", sectionName: "抗體能不能診斷",
    keywords: "抗體能不能診斷 可以用抗體數據診斷雞病嗎？ 講義的例子 案例：樓上樓下 IBD 抗體不同 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "關鍵問題是「這個抗體從哪裡來」：母源、疫苗，還是野外感染。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是王金和老師的考古題，考試範圍以老師上課為準。 資訊 王金和老師的歷屆考古 已整理在 期末考古・王金和老師 （…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 18, weekTitle: "雞血清抗體力價判讀",
    url: "大四上/禽病學/week18_雞血清抗體力價判讀.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 血清學 抗體力價 serology titer ELISA HI 血球凝集抑制 幾何平均 GM geomean 變異係數 CV coefficient of variance 免疫指數 Vaccination Index VI BioChek Idexx 樣本數 sample size 盛行率 信賴區間 母源抗體 基本資料 例行檢驗 種雞 肉雞 ND IBD IB ILT Reo CAV",
    snippet: "13 題：選擇 7、是非 2、計算 2、情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "黴菌感染症的大方向 這章在講什麼 只有少數黴菌對家禽有病原性，講義只講兩個（p.2）： 麴菌病（Aspergillosis） ，是 禽類最常見的黴菌病 ；以及 …"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "aspagent", sectionName: "麴菌病：定義與病原",
    keywords: "麴菌病：定義與病原 麴菌病的定義與病原 Etiology 定義與流行 Aspergillus fumigatus 的型態 組織切片染色 培養 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "先認識病原長什麼樣子、怎麼染色、怎麼培養，診斷那一節才看得懂。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "asphost", sectionName: "麴菌病：傳播與宿主",
    keywords: "麴菌病：傳播與宿主 傳播、宿主與潛伏期 Transmission & Host 傳播 宿主 潛伏期 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "麴菌病是「環境病」：孢子一直在環境裡，墊料潮濕、雞隻緊迫時才爆發。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "aspsign", sectionName: "麴菌病：臨床症狀",
    keywords: "麴菌病：臨床症狀 臨床症狀 Clinical Signs 症狀 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "症狀以呼吸道為主，但也可能出現眼睛與神經症狀，代表黴菌擴散到眼或腦。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "asplesion", sectionName: "麴菌病：病變",
    keywords: "麴菌病：病變 肉眼與組織病變 Lesions 肉眼病變 組織病變 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "剖檢看到氣囊、肺的白色或黃色結節，是麴菌病最直接的線索；組織學上是肉芽腫加菌絲。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "aspdx", sectionName: "麴菌病：診斷",
    keywords: "麴菌病：診斷 診斷 Diagnosis 診斷流程 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "麴菌到處都有，所以診斷的關鍵是「有病變」，培養只是確認。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "aspcontrol", sectionName: "麴菌病：預防控制",
    keywords: "麴菌病：預防控制 預防與控制 Prevention & Control 預防控制 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "沒有藥可以治，所以重點全在管理：不讓墊料發霉、不讓孵化場汙染。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "canagent", sectionName: "念珠菌病：病原",
    keywords: "念珠菌病：病原 念珠菌病的定義與病原 Etiology 定義 病原與誘因 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "念珠菌本來就住在消化道，平衡被破壞時才發病，所以要問「是什麼讓雞變弱、讓菌叢失衡」。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "canlesion", sectionName: "念珠菌病：症狀與病變",
    keywords: "念珠菌病：症狀與病變 臨床症狀與病變 Clinical Signs & Lesions 臨床症狀 病變 鏡檢與組織 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "症狀不特異，靠剖檢嗉囊的偽膜與鏡檢的菌絲＋酵母來認。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "cancontrol", sectionName: "念珠菌病：治療與控制",
    keywords: "念珠菌病：治療與控制 治療與控制 Treatment & Control 治療與控制 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "念珠菌是正常菌叢，控制重點是把造成失衡的原因拿掉，爆發時再用硫酸銅飲水。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "exam", sectionName: "相關國考題",
    keywords: "相關國考題 相關國考題（本站國考專區） 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "歷屆國考中與家禽黴菌病相關的題目。只列題目重點與官方答案，完整題目見國考專區。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 禽類最常見的黴菌病與病原 麴菌病； Asp…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 13, weekTitle: "黴菌感染症（麴菌病、念珠菌病）",
    url: "大四上/禽病學/week13_黴菌感染症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 黴菌感染症 Fungal Mycotic 麴菌病 Aspergillosis Aspergillus fumigatus 念珠菌病 Candidiasis Candida albicans 嗉囊 crop mycosis",
    snippet: "13 題：選擇 8、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "家禽披衣菌症的大方向 這是什麼病 由 鸚鵡披衣菌（ Chlamydia psittaci ） 引起的 呼吸道疾病，常為全身性感染 ，偶會致死；又稱 鸚鵡病（Ps…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "etiology", sectionName: "病原",
    keywords: "病原 病原 Etiology 病原特性 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "披衣菌只能在細胞裡活，在糞便墊料可撐一個月，卻怕紫外線。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "host", sectionName: "宿主與基因型",
    keywords: "宿主與基因型 宿主與基因型 Host & Genotypes 宿主 以鳥類為主要宿主的披衣菌（Table 1） C. psittaci 的基因型與宿主（Table 2） 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "幾乎所有鳥都會感染，鴿子最常見；大部分是看不出來的帶原者。不同基因型各有偏好的鳥類。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "trans", sectionName: "傳播與誘因",
    keywords: "傳播與誘因 傳播與發病誘因 Transmission 傳播 誘發發病的因子 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "看起來健康的鳥一直在排菌；運輸、擁擠這類緊迫讓潛伏感染變成發病。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "clinical", sectionName: "症狀與病變",
    keywords: "症狀與病變 臨床症狀與病變 鳥的臨床症狀 人的症狀 病變 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "症狀沒有特異性；剖檢看結膜、胸膜、肝脾，火雞要看心包。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "dxctrl", sectionName: "診斷與防治",
    keywords: "診斷與防治 診斷、預防與控制 診斷 預防與控制 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "細胞內寄生，所以一般培養基長不出來，要用活的細胞、雞胚或小鼠；沒有疫苗，靠生物安全與四環素。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。標「國考」的列有考選部歷屆試題為根據。 可能考法 答題重點 病原…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 33, weekTitle: "禽披衣菌病（鸚鵡熱）",
    url: "大四上/禽病學/week33_禽披衣菌病.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 家禽披衣菌症 禽披衣菌病 Avian chlamydiosis 鸚鵡披衣菌 Chlamydia psittaci Chlamydophila psittaci 鸚鵡病 Psittacosis 飼鳥症 Ornithosis 鸚鵡熱 Parrot fever 人畜共通 zoonosis 絕對細胞內寄生 立克次體 基因型 genotype C. gallinacea C. avium 鴿子 火雞 鴨 不顯性感染 緊迫 運輸 Ornithobacterium rhinotracheale 垂直傳播 結膜炎 胸膜炎 肝腫大 脾腫大 心包炎 心肌炎 雞胚 細胞培養 盲目繼代 PCR DNA microarray 四環素 氯四環素 chlortetracycline 45 天",
    snippet: "12 題：選擇 7、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "家禽黴漿菌症的大方向 這章在講什麼 家禽的四種黴漿菌（p.2）： Mycoplasma gallisepticum （MG，敗血性雞黴漿菌） 與 M. syno…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "general", sectionName: "黴漿菌特性",
    keywords: "黴漿菌特性 家禽黴漿菌的種類與特性 四種家禽黴漿菌 黴漿菌的構造 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "黴漿菌沒有細胞壁：這一點決定了它的菌落長相、對抗生素的反應，以及它為什麼這麼小。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "mg", sectionName: "MG：疾病與病原",
    keywords: "MG：疾病與病原 MG 感染症：疾病、病原與宿主 疾病 病原 宿主 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "MG 在雞是慢性呼吸器病，加上大腸桿菌就變複雜型；在火雞是鼻竇炎，而且比雞嚴重。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "mgtrans", sectionName: "MG：傳播與症狀",
    keywords: "MG：傳播與症狀 MG 的傳播、潛伏期與臨床症狀 傳播 潛伏期 臨床症狀 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "MG 在宿主外活不久，所以帶原雞（和帶原的蛋）就是一切。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "mglesion", sectionName: "MG：病變與診斷",
    keywords: "MG：病變與診斷 MG 的病變與診斷 肉眼病變 組織病變 病原診斷 血清學 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "氣囊的乾酪樣物是 MG＋大腸桿菌的招牌；種雞監測主要靠血清平板凝集與 ELISA。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "mgcontrol", sectionName: "MG：預防、治療與疫苗",
    keywords: "MG：預防、治療與疫苗 MG 的預防、治療與疫苗 預防與控制 治療 疫苗 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "藥物只能壓，不能清；真正的解方是無黴漿菌的種禽與生物安全。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "ms", sectionName: "MS 滑膜炎黴漿菌",
    keywords: "MS 滑膜炎黴漿菌 MS 感染症（滑膜炎黴漿菌感染症） 疾病 宿主與傳播 臨床症狀 病變 診斷 預防與控制 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "MS 讓雞蹲著、跛腳，跗關節和腳墊腫，裡面是灰黃色黏稠物；呼吸道感染常沒症狀但全群都中。"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "focus", sectionName: "考試方向（推測）",
    keywords: "考試方向（推測） 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "注意 以下是依講義強調的內容 推測 的出題方向，不是吳乃慧老師的考古題，考試範圍以老師上課為準。 可能考法 答題重點 四種家禽黴漿菌 MG、MS（可侵入細胞）、…"
  },
  {
    subject: "禽病學", semester: "大四上", week: 31, weekTitle: "黴漿菌症（MG、MS）",
    url: "大四上/禽病學/week31_黴漿菌症.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 練習題 Practice Quiz 黴漿菌 Mycoplasma Avian mycoplasmosis Mycoplasma gallisepticum MG 敗血性雞黴漿菌 慢性呼吸器病 CRD CCRD 傳染性鼻竇炎 infectious sinusitis Mycoplasma synoviae MS 滑膜炎 傳染性滑膜炎 跗關節 足墊 M. meleagridis M. gallinarum 無細胞壁 煎蛋樣菌落 fried egg Frey's medium 血清平板凝集 SPA HI ELISA 介卵傳播 F strain 6/85 TS-11 MS-H tylosin tiamulin tilmicosin",
    snippet: "14 題：選擇 9、是非 2、簡答 1、臨床情境 2。答案預設隱藏，點開才看。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃蛋白質與氮代謝",
    url: "國考/專題/瘤胃蛋白質與氮代謝.html",
    section: "types", sectionName: "三種蛋白質分類",
    keywords: "RDP RUP IIP 瘤胃可分解蛋白 過瘤胃蛋白 bypass protein 粗蛋白 NPN 尿素 菌體蛋白 反芻動物疾病學 國考 跨科",
    snippet: "RDP＝真蛋白＋NPN 被瘤胃菌分解成氨；RUP 過瘤胃直接到小腸；IIP 隨糞便排出。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃蛋白質與氮代謝",
    url: "國考/專題/瘤胃蛋白質與氮代謝.html",
    section: "flow", sectionName: "氮在牛體內怎麼走",
    keywords: "氮 氨 菌體蛋白 尿素 唾液 尿素循環 overflow 胺基酸 小腸 反芻動物疾病學 國考 跨科",
    snippet: "飼料蛋白 → 氨 → 菌體蛋白 → 小腸；氨過多經肝變尿素，部分隨唾液回瘤胃，其餘由尿排出。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃蛋白質與氮代謝",
    url: "國考/專題/瘤胃蛋白質與氮代謝.html",
    section: "num", sectionName: "數字與計算",
    keywords: "NASEM 2021 RDP 60–65% RUP 35–40% 粗蛋白 計算 乾物質 NRC 反芻動物疾病學 國考 跨科",
    snippet: "NASEM：日產 30 kg 乳牛 RDP 約 60–65% CP、RUP 約 35–40%；附計算例。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃蛋白質與氮代謝",
    url: "國考/專題/瘤胃蛋白質與氮代謝.html",
    section: "clin", sectionName: "臨床關聯",
    keywords: "MUN 乳中尿素氮 氨中毒 NPN 尿素 高產牛 RUP BUN 蛋白質能量平衡 反芻動物疾病學 國考 跨科",
    snippet: "蛋白與能量搭配、MUN、NPN 氨中毒、高產牛需要更多 RUP、BUN 診斷價值低。"
  },
  {
    subject: "跨科專題", semester: "國考", week: null, weekTitle: "瘤胃蛋白質與氮代謝",
    url: "國考/專題/瘤胃蛋白質與氮代謝.html",
    section: "cross", sectionName: "各科怎麼出現",
    keywords: "生理 營養 內科 藥理 實驗診斷 尿素中毒 MUN 反芻動物疾病學 國考 跨科",
    snippet: "瘤胃蛋白質與氮代謝在各科的出現面向與可能考法（推測）。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：經顱光生物調節（tPBMT）與犬認知功能障礙",
    url: "上群/2026-10-17_專題-經顱光生物調節PBMT與犬認知功能障礙.html",
    section: "case", sectionName: "書中病例與相關適應症",
    keywords: "病例 Jack Russell CKD 失智 TBI 創傷性腦損傷 DM 退化性脊髓病變 IVDD",
    snippet: "書p.179病例：17歲CKD犬5個月後出現失智，加腦部protocol後症狀逆轉（單一病例）；TBI可用相同參數但亞急性不建議。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "abstract", sectionName: "核心結論",
    keywords: "FDIM 瀰漫性虹膜黑色素瘤 feline diffuse iris melanoma 虹膜色斑 虹膜色素沉著 melanosis 貓 眼科 診斷流程",
    snippet: "黑色素沉著與早期FDIM外觀相同；靠拍照、眼壓、隅角、OCT追蹤，切片陽性才有意義，摘眼是唯一根治。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "fdim", sectionName: "FDIM 是什麼：分期與預後",
    keywords: "Kayes 2025 分期 基質侵犯 stroma 鞏膜靜脈叢 Wiggans 核分裂指數 7/10 HPF 轉移 Kalishman 預後 青光眼",
    snippet: "早期FDIM定義為腫瘤細胞侵入虹膜基質；晚期侵犯隅角、睫狀體、鞏膜；核分裂>7/10HPF、鞏膜外延伸、壞死、脈絡膜侵犯預測轉移。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "ddx", sectionName: "虹膜色素變化的鑑別",
    keywords: "鑑別診斷 雀斑 freckle 痣 nevus 虎斑 tiger-stripe 葡萄膜炎 flare KPs FIP FeLV FIV 弓蟲 淋巴瘤",
    snippet: "先分清是色素病灶還是葡萄膜炎造成的變色；有flare或KPs先找FIP、FeLV/FIV、弓蟲、淋巴瘤。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "slitlamp", sectionName: "裂隙燈與標準化拍照",
    keywords: "裂隙燈 slit lamp 拍照 天鵝絨 velvet 增厚 瞳孔變形 dyscoria PLR 色素散落 Coster",
    snippet: "六項觀察：厚度、表面質地、顏色、瞳孔、色素散落、發炎與眼壓；每次固定條件拍兩眼。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "iop", sectionName: "眼壓與隅角鏡",
    keywords: "眼壓 IOP TonoVet Tono-Pen 參考值 青光眼 隅角鏡 gonioscopy 梳狀韌帶 pectinate ligament 小樑網",
    snippet: "眼壓參考值依儀器而異（TonoVet Plus 16.9、Tono-Pen Avia 16.2 mmHg），Tono-Pen低估高眼壓；眼壓升高或隅角侵犯為晚期警訊。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "oct", sectionName: "前眼節 OCT＋PN 計算",
    keywords: "AS-OCT OCT 光學同調斷層掃描 PN 比值 Komatsu 2024 虹膜厚度 MIT 高反射線 Spectralis",
    snippet: "PN比值＝病灶虹膜厚度÷對側眼同部位；黑色素沉著0.99、早期FDIM 1.28；早期FDIM表面高反射線消失。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "us", sectionName: "眼球超音波與 UBM",
    keywords: "眼球超音波 B-mode UBM 超音波生物顯微鏡 睫狀體 水晶體脫位 牛眼 視網膜剝離 玻璃體出血 判讀",
    snippet: "一般B-mode看後段延伸（睫狀體腫塊、水晶體脫位、牛眼），看虹膜與隅角要用UBM；出血可能讓腫瘤誤判、剝離漏判。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "systemic", sectionName: "全身評估與轉移分期",
    keywords: "轉移篩檢 胸腔X光 CT 腹部超音波 FeLV FIV FCoV 弓蟲 分期",
    snippet: "發炎時找感染病因；懷疑FDIM時做血液、胸腔影像、腹部超音波篩檢轉移，早期微小轉移可能看不到。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "sampling", sectionName: "採樣方式與副作用",
    keywords: "虹膜切片 iris biopsy 房水穿刺 aqueocentesis Featherstone Beetz 副作用 併發症 假性多瞳 病理報告",
    snippet: "虹膜切片：麻醉、角膜緣切口、黏彈劑、虹膜剪；併發症多輕微；與整顆眼球一致率81.6%，陰性不能排除。房水細胞學不能診斷FDIM。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "options", sectionName: "處置選項比較",
    keywords: "監測 二極體雷射 diode laser Fuchs 2023 PPSS 摘眼 enucleation Gregorio 2026 Oncept",
    snippet: "雷射1年存活96%、PPSS≥4術後青光眼17.8%；摘眼唯一根治需送病理；Gregorio 2026摘眼與否存活無顯著差異但僅為假說。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "workflow", sectionName: "建議診斷流程與時程",
    keywords: "診斷流程 時程 追蹤頻率 每2-3個月 警訊 轉診 眼科",
    snippet: "基準檢查→每2–3個月拍照＋眼壓→出現增厚、瞳孔變形、色素散落、眼壓上升、發炎時轉積極處置。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "apply", sectionName: "套用：年輕貓的進展性色斑",
    keywords: "年輕貓 進展 色斑 眼科門診 問題清單",
    snippet: "年輕且進展中是講者建議考慮摘眼的情境；關鍵是有無增厚、隅角與眼壓是否正常。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：貓虹膜色素沉著與 FDIM 診斷流程",
    url: "上群/2026-11-07_專題-貓虹膜色素沉著與FDIM診斷流程.html",
    section: "quiz", sectionName: "自我測驗",
    keywords: "練習題 自我測驗 FDIM OCT 切片 眼壓",
    snippet: "14 題：分期、PN 比值、切片解讀、超音波、眼壓、雷射與臨床情境題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "abstract", sectionName: "核心結論",
    keywords: "眼球超音波 眼科超音波 ocular ultrasound B-mode UBM 判讀 重點",
    snippet: "眼內看不進去時用超音波；液體黑、界面亮；FDIM 早期在 B-mode 通常正常。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "principle", sectionName: "原理、設備與適應症",
    keywords: "B-mode UBM 超音波生物顯微鏡 都卜勒 CEUS 顯影超音波 頻率 適應症 禁忌 後彈力膜膨出",
    snippet: "四種眼科超音波工具、適應症（角膜混濁、白內障術前、外傷、突眼）與禁忌。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "technique", sectionName: "操作步驟與副作用",
    keywords: "經角膜 經眼瞼 墊高 standoff 表面麻醉 proparacaine 無菌凝膠 軸向切面 增益 眼心反射 角膜擦傷",
    snippet: "B-mode 操作八步驟、貓 UBM 全身麻醉做法、副作用與預防。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "normal", sectionName: "正常影像",
    keywords: "正常眼球超音波 角膜 前房 水晶體囊 玻璃體 後壁 視神經 球後脂肪 隅角 睫狀裂",
    snippet: "正常 B-mode 自繪示意圖、犬正常影像與量法、UBM 隅角解剖。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "values", sectionName: "正常測量值（貓／犬）",
    keywords: "正常值 眼軸長度 前房深度 水晶體厚度 波斯貓 Mirshahi 家貓 UBM Kim 2026 虹膜厚度 IMW IBW 隅角 ICA 犬 LEL:GAL",
    snippet: "波斯貓眼軸 20.7 mm；家貓 UBM 虹膜中段 0.53、根部 0.34 mm、隅角 28.9°；犬依體重分組。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "ant", sectionName: "異常：前段與水晶體",
    keywords: "前房出血 積膿 虹膜腫塊 睫狀體腫塊 葡萄膜囊腫 隅角關閉 白內障 水晶體脫位 水晶體囊破裂",
    snippet: "前段異常的超音波表現：囊腫內部無回音、腫瘤實質有回音。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "post", sectionName: "異常：玻璃體與視網膜",
    keywords: "視網膜剝離 海鷗 V形 後玻璃體剝離 PVD 玻璃體出血 星狀玻璃體變性 asteroid hyalosis 玻璃體液化 眼內炎 脈絡膜剝離 高血壓",
    snippet: "視網膜剝離連在視神經盤、玻璃體膜不連；老年玻璃體液化不要過度解讀。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "globe", sectionName: "異常：眼球大小與球後",
    keywords: "牛眼 buphthalmos 眼球萎縮 phthisis 眼球破裂 異物 球後膿瘍 球後腫瘤 鞏膜外延伸",
    snippet: "兩眼眼軸比較；牛眼、萎縮、破裂、異物與球後病變。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "fdim", sectionName: "FDIM 在超音波上看得到什麼",
    keywords: "FDIM 貓瀰漫性虹膜黑色素瘤 超音波 UBM 虹膜增厚 黑色素沉著 早期 晚期 睫狀體 隅角 鑑別 淋巴瘤",
    snippet: "黑色素沉著與早期 FDIM 在 B-mode 通常正常；晚期才見增厚、團塊、牛眼、脫位。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "pitfalls", sectionName: "陷阱與限制",
    keywords: "Gallhoefer 漏判 出血 視網膜剝離 37% 假象 增益 近場 UBM 壓力",
    snippet: "有出血時約 37% 視網膜剝離被漏判；出血或發炎團塊可像腫瘤。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "report", sectionName: "判讀順序與報告範本",
    keywords: "判讀順序 報告範本 眼球超音波報告 兩眼比較",
    snippet: "由外往內、由前往後的判讀順序與兩眼對照報告表。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：眼球超音波判讀",
    url: "上群/2026-11-07_專題-眼球超音波判讀.html",
    section: "quiz", sectionName: "自我測驗",
    keywords: "練習題 自我測驗 眼球超音波 視網膜剝離 UBM FDIM",
    snippet: "10 題：正常影像、剝離鑑別、漏判陷阱、FDIM、操作順序與情境題。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "老師口述 考試提示 情境題 淡水亞硝酸 海水氨氮 同學錄音筆記 水質 養殖模式 三環理論 處置順序 立即測水 TAN NH3 亞硝酸鹽 棕血症",
    snippet: "水生動物疾病學第一週總覽：先量水質再找病原，主線為高密度投餌→水質惡化→病原爆發。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "systems", sectionName: "養殖產業與養殖模式",
    keywords: "老師口述 產業分工 石斑 輪蟲 蝦類 白蝦 育成率 餌料台 WSSV 通報 觀賞魚 孔雀綠 甲基藍 問診五重點 漁電共生 混養 溪流式 虹鱒 香魚 上游污染 箱網 寄生蟲 藥浴 RAS 魚菜共生 生物團絮 池塘 混養 箱網 溪流式 循環水 RAS 魚菜共生 生物團絮 Biofloc 種魚場 孵化場",
    snippet: "各養殖模式的優點、風險與獸醫重點對照表，RAS 濾床與氮循環。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "diagnosis", sectionName: "水質診斷、問診與處置優先序",
    keywords: "老師口述 死亡數 用藥紀錄 停餌 處置順序 擦身 NNV 虹彩病毒 脾臟腫大 時間線 問診 採樣 即時致死 慢性壓力 處置優先序 浮頭 急性大量死亡",
    snippet: "先救環境再做病原診斷：立即測水→降低急性風險→採樣→回推原因→制定處置。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "physical", sectionName: "水溫、溶氧與 pH",
    keywords: "老師口述 藻華 補藻 等鞭金藻 絲藻 除藻劑 停電 發電機 藻相 菌相 pH 水溫 溶氧 DO 浮頭 增氧 pH 藻華 氧溶解度",
    snippet: "DO 是最優先排除的急性死亡因子；急救優先序增氧>停餌>減少擾動>必要換水。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "nitrogen", sectionName: "氮循環、氨氮與亞硝酸鹽",
    keywords: "老師口述 氨氮很高魚沒事 糖蜜 碳源 棕血症可逆 淡水亞硝酸 海水氨氮 枯草桿菌 光合菌 Nitrospira Nitrobacter 氮循環 TAN Total Ammonia Nitrogen 總氨氮 NH3 NH4+ 亞硝酸鹽 NO2- 變性血紅素 棕血症 氯離子 硝化菌 濾床",
    snippet: "TAN 與 NH3 比例隨 pH、溫度上升；NO2- 造成棕血症、Cl- 競爭吸收；急性與長期處置。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "sediment", sectionName: "硫化氫、ORP 與底泥",
    keywords: "老師口述 水清無魚 光合菌 文蛤 ORP 寄生蟲 降密度 硫化氫 H2S 黑泥 腐蛋味 ORP 底泥 硫酸鹽還原 厭氧",
    snippet: "底泥厭氧產生 H2S；ORP 低於 +50 mV 通常表示有機物堆積。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "cases", sectionName: "案例討論與病例照片",
    keywords: "老師口述 卵圓鞭毛蟲 停電 種魚 NNV 龍膽石斑 觀賞魚餵食 膽囊 白點蟲 馬蹄形核 CyHV-2 KHV 眼窩凹陷 魚加寶 黃吸蟲 鐘形蟲 微孢子蟲 鰾病 案例 清晨浮頭 RAS 亞硝酸鹽 白點 新缸症候群 黃吸蟲 Clinostomum 指環蟲 KHV CyHV-2 Vibrio",
    snippet: "三個水質案例與講義 9 個教學病例的症狀、鏡檢、分離與處理對照。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "exam", sectionName: "國考方向與參數總表",
    keywords: "國考 常考 水質參數 總表",
    snippet: "講義 p.67 常考六點與水質參數（DO、NH3、NO2-、H2S、pH、ORP）總表。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: 1, weekTitle: "養殖模式與水質管理",
    url: "大四上/水產動物疾病學/week01_養殖模式與水質管理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 測驗",
    snippet: "14 題：選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "魚類免疫 疫苗 壓力 皮質醇 免疫器官 腎臟 脾臟 生物膜 投予方式",
    snippet: "魚類免疫與疫苗總覽：壓力、免疫系統、生物膜、疫苗投予方式與類型。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "organs", sectionName: "免疫器官與免疫細胞",
    keywords: "免疫器官 腎臟 頭腎 memory 脾臟 肝臟 補體 巨噬細胞 嗜中性球 NK 吞噬 PRR TLR 干擾素 MALT M1 M2 NK-like dendritic-like TLR4 MyD88 干擾素 Mx PKR OAS 趨化作用 呼吸爆發 老師口述",
    snippet: "腎臟血流慢、前段是 memory 所在；脾臟次之；肝臟可能產生補體；先天免疫細胞與吞噬作用；含文獻補充。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "vroute", sectionName: "疫苗投予方式與疫苗類型比較",
    keywords: "疫苗 投予方式 注射 浸泡 口服 免疫 優缺點 稚魚 佐劑 酒精包埋 RPS 酒精包埋法 疫苗與酒精混合噴在飼料上 淡水魚浸泡 口服 RPS 70-80% 老師口述",
    snippet: "注射、浸泡、口服三種投予方式的優缺點與適用情境比較（講義＋補充）。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "stress", sectionName: "壓力與免疫",
    keywords: "壓力 皮質醇 兒茶酚胺 HPI CRF ACTH 嗜鉻細胞 腎間組織 反抗期 適應期 衰竭期 三級反應 適應期 衰竭期 運輸 下銅離子 打氣 龍虎斑 綠光 殘食 噪音 嗜鉻組織 老師口述",
    snippet: "壓力三階段與三級反應；皮質醇抑制吞噬細胞並降低循環淋巴球。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "barrier", sectionName: "第一道防線：鰓、皮膚、黏液",
    keywords: "鰓 皮膚 黏液 抗菌胜肽 溶菌酶 肽聚醣 氯細胞 杯狀細胞 鰓耙 杯狀細胞 棒狀細胞 鱗囊 抗菌胜肽 溶菌酶 N-乙醯胞壁酸 鸚哥魚 老師口述",
    snippet: "鰓與皮膚是最先接觸病原處；黏液、抗菌胜肽、溶菌酶（作用於肽聚醣）。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "adaptive", sectionName: "適應性免疫：T 細胞與抗體",
    keywords: "T 細胞 CD4 CD8 MHC I MHC II 抗體 IgM IgZ IgT 漿細胞 類別轉換 CD4 CD8 穿孔素 顆粒酶 IgT 斑馬魚 虹鱒 老師口述",
    snippet: "輔助與毒殺 T 細胞、MHC I/II；魚的抗體 IgM、IgT/IgZ（補充）。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "gut", sectionName: "腸道免疫",
    keywords: "腸道免疫 GALT 固有層 幽門盲囊 口服疫苗 草食性魚 無胃 第二段腸道 IgM IgT IgD 老師口述",
    snippet: "講義僅有腸道免疫圖；GALT 概念見補充。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "biofilm", sectionName: "對細菌的免疫反應：生物膜",
    keywords: "生物膜 Biofilm MIC MBEC 補體 M2 巨噬細胞 抗生素耐受 eDNA AIP MIC MBEC 16384 M2 抗菌胜肽正電 體表潰瘍 老師口述",
    snippet: "生物膜的 MBEC 遠高於 MIC，躲避補體並使巨噬細胞偏向 M2。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "vtype", sectionName: "疫苗類型",
    keywords: "NNV 神經壞死病毒 Nervous Necrosis Virus 病毒性神經壞死病 VNN Betanodavirus 疫苗 不活化 減毒 次單位 DNA疫苗 類毒素 RNAi siRNA NNV 生物膜疫苗 RPS Vibrio alginolyticus siRNA stem-loop 莖環 NNV 10^9 DNA疫苗 類毒素 次單位 福馬林 LPS 生物膜疫苗 10^10 老師口述",
    snippet: "各類疫苗比較；不活化疫苗效力表；RNAi 疫苗與生物膜疫苗結果；水產疫苗現況補充。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "exam", sectionName: "考古與國考對照",
    keywords: "考古 國考 102-2 Aeromonas salmonicida 油質疫苗 102-1 NNV 神經壞死病 2023 助教",
    snippet: "學長姐回憶 2023 助教預告與兩題相關國考題。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類免疫與疫苗",
    url: "大四上/水產動物疾病學/魚類免疫與疫苗.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 測驗",
    snippet: "14 題：選擇、是非、簡答與臨床情境題（含國考 102-2）。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "魚類解剖 生理 鰓 鰾 皮膚 黏液 滲透壓 氯細胞 逆流交換 Bohr Root 期中考範圍 軟骨魚 硬骨魚 老師提示 解剖課 生殖乳頭 頭腎",
    snippet: "魚類解剖與生理總覽：鰓、鰾、皮膚黏液、滲透壓的重點與容易混淆處。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "classification", sectionName: "魚類定義、分類與基本構造",
    keywords: "魚類分類 盲鰻 七鰓鰻 軟骨魚 硬骨魚 肉鰭魚 輻鰭魚 螺旋瓣 盾鱗 魚蛭 寄生蟲 細菌 先處理寄生蟲 三氯松 福馬林 文昌魚 鰻魚 鱗片 盲鰻 打結 KHV 眼窩凹陷 鏈球菌 突眼 毛筆狀 營養性畸形",
    snippet: "五大類群比較；臨床上以輻鰭魚綱硬骨魚為預設。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "locomotion", sectionName: "運動、游泳方式與趨性",
    keywords: "鰻行式 鱒行式 鮪行式 趨光性 趨流性 趨溫性 趨鹽性 趨化性 游泳 蹦火仔 趨化性 離群 游姿 NNV 螺旋狀游動 睡鯊 小丑魚",
    snippet: "三種游泳方式與五種趨性。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "respiration", sectionName: "鰓與呼吸",
    keywords: "鰓 鰓弓 鰓絲 鰓小片 逆流交換 順流 氯細胞 迷器 鰓蓋怒張 浮頭 軟骨魚 硬骨魚 假鰓 翻鰓 鰓蓋 鰓耙 二級鰓小片融合 鰓蒼白 死後變化 白盆測試 浮頭 搶食 甲基藍 鬥魚 彈塗魚 KHV 潛伏",
    snippet: "鰓的構造與三大功能、逆流交換（約80%對50%）、軟硬骨魚鰓比較、鰓蓋怒張與浮頭的鑑別。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "swimbladder", sectionName: "鰾與浮力（含 Bohr、Root 效應）",
    keywords: "鰾 氣體腺 卵圓窗 奇網 Bohr效應 Root效應 乳酸 浮鰾病 深海魚 鯊魚肝油 浮力 鰾病 腸道積氣 翻肚 開鰾 閉鰾 氣體腺 奇網 減壓傷害 皇帶魚 難治",
    snippet: "鰾的功能與構造、氣體腺充氣機制、Bohr 與 Root 的差別、鰾疾病診斷治療。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "skin", sectionName: "皮膚、鱗與黏液",
    keywords: "皮膚 表皮 真皮 鱗 骨鱗 硬鱗 盾鱗 黏液 立鱗病 體表潰爛 嗜水氣單胞菌 柱狀屈撓桿菌 立鱗病 抗生素濫用 處方飼料 藥敏 掉鱗 體色變黑 虹彩病毒 水黴",
    snippet: "皮膚三大功能、鱗的種類、黏液防禦、立鱗病（講義標***）、體表潰爛。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "circulation", sectionName: "心臟與血液循環",
    keywords: "單循環 靜脈竇 心房 心室 動脈球 動脈圓錐 肺魚 奇網 逆流熱交換 動脈圓錐 動脈球 肺魚 月魚 Opah 區域恆溫 紅血球有核",
    snippet: "單循環與四腔室、硬骨魚動脈球與軟骨魚動脈圓錐。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "sense", sectionName: "感覺器官：耳、側線、嗅、味、眼",
    keywords: "耳石 魏氏小骨 側線 嗅覺 味覺 眼 近視 反光層 凸眼 魚類年齡 耳石 年齡 側線 嗅囊 凸眼 革蘭氏陽性球菌 鏈球菌 打窩 石斑 藍光 殘食",
    snippet: "魚類耳、側線、嗅覺、味覺、眼的特點與凸眼鑑別。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "organs", sectionName: "肝、脾、腎與消化道",
    keywords: "肝臟 黃肝 脂肪肝 脾臟 脾腫大 腎臟 頭腎 幽門垂 腸道免疫 GALT 脂肪肝 黃肝 膽汁 脾腫大 虹彩病毒 凝血細胞 黑色素巨噬細胞中心 白便 幽門垂",
    snippet: "肝脾腎功能、黃肝、脾腫大原因（不含溫度過高）、腎與消化道。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "osmo", sectionName: "滲透壓與氯細胞",
    keywords: "滲透壓 氯細胞 MRC Na+-K+-ATPase CFTR 淡水魚 海水魚 尿素 TMAO 直腸腺 鯊魚肉 尿素 氯細胞 NKA 日本鰻 富含粒線體細胞",
    snippet: "淡水魚與海水魚相反、氯細胞、鯊魚尿素＋TMAO。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "muscle", sectionName: "肌肉、體色、壓力與生殖",
    keywords: "肌肉 血合肉 紅肌 白肌 電鰻 體色變黑 蝦紅素 壓力 皮質醇 雌雄同體 生殖隔閡 血合肉 側線 先雌後雄 先雄後雌 石斑 小丑魚 黑鯛 時間隔離 海馬 安康魚",
    snippet: "肌肉、體色、壓力軸與生殖策略。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "exam", sectionName: "國考關聯與講義核對",
    keywords: "國考 柱狀病 鰓黴菌 鰓薄板增生 黏液孢子蟲 鰻鰾線蟲 橈腳類 講義核對",
    snippet: "與鰓、鰾、浮頭有關的 6 類國考魚病題與講義疑義清單。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "魚類解剖與生理",
    url: "大四上/水產動物疾病學/魚類解剖與生理.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 測驗",
    snippet: "14 題：選擇、是非、簡答與臨床情境題。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "abstract", sectionName: "怎麼讀這份考古與年份總覽",
    keywords: "期中考古 助教 蝦與無脊椎 年份 題型 非官方",
    snippet: "魚病期中考古資料與讀法、年份與題型總覽。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "ta2022", sectionName: "2022 助教卷",
    keywords: "養殖模式 水質參數 魚類分類 趨向性 趨光 趨流 趨電 逆水流 順水流 Bohr Root 血液培養基 溶血 滲透壓 氯細胞 免疫器官 疫苗 注射 浸泡 口服",
    snippet: "2022 助教卷 10 題逐題詳解：養殖、水質、分類、趨性、氣體交換、Bohr／Root、滲透壓、免疫器官、疫苗。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "ta2023", sectionName: "2023 助教預告與實際考題",
    keywords: "2023 助教 預告 回憶 逆水流效應 加分題 疫苗",
    snippet: "2023 助教預告與學長姐回憶的實際題目；第 5 題可能是逆／順水流效應。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y109", sectionName: "109 學年度",
    keywords: "109 死亡率曲線 殺蟲藥 trichlorfon 三氯松 溪流式 浮頭 免疫器官 氯細胞",
    snippet: "109 學年 8 題：死亡率曲線、唯一合法殺蟲藥、溪流式、免疫器官、滲透壓、Bohr／Root、浮頭。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y107", sectionName: "107 學年度",
    keywords: "107 診斷流程 白色結節 爛鰓 箱網 滲透壓 MS-222",
    snippet: "107 學年：經濟魚類診斷流程、白色結節鑑別、爛鰓、箱網、Bohr／Root、滲透壓。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y105", sectionName: "105 學年度",
    keywords: "105 氨中毒 貧血 白色結節 白點蟲 橈腳類 單殖吸蟲 泳鰾 氯細胞",
    snippet: "105 學年寄生蟲為主：白色結節、白點、橈腳類、單殖吸蟲、泳鰾充氣、氯細胞。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y2019", sectionName: "2019 範圍筆記",
    keywords: "2019 MS-222 麻醉 呼吸 寄生蟲 疫苗 投予方式 助教",
    snippet: "2019 手寫範圍：MS-222、呼吸、滲透壓、寄生蟲、疫苗投予方式。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "shrimp2022", sectionName: "2022 蝦與無脊椎配對卷",
    keywords: "蝦 Keys IPS IHHNV AHPND WSSV 陶拉 Taura 白尾病 酵母菌 蝦蟹瘟 crayfish plague AVG 鮑魚 EHP HPV",
    snippet: "2022 蝦及無脊椎配對卷 9 題英文病例（病名與病原）詳解，答案為整理者推論。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y2020", sectionName: "2020 無脊椎動物",
    keywords: "2020 蝦 鐘形蟲 AbHV AHPND 白尾病 黃頭病 桿狀病毒 Withering syndrome 國考題",
    snippet: "2020 無脊椎動物卷：看圖題與國考題核對，學長姐答案與官方答案比對。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "y108", sectionName: "108 上學期無脊椎",
    keywords: "108 鮑魚 疱疹病毒 AVG AHPND pirA pirB",
    snippet: "108 上學期無脊椎英文選擇題前 3 題。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "b07", sectionName: "2022（B07）出題心得",
    keywords: "2022 B07 心得 細菌 Nocardia mycobacteria Aeromonas 結節 魚腸炎 三角形包涵體",
    snippet: "2022 年三位老師的出題心得：蝦與無脊椎、細菌與寄生蟲。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中考古",
    url: "大四上/水產動物疾病學/期中考古.html",
    section: "repeat", sectionName: "重複考點與國考對照",
    keywords: "重複考點 國考對照 獸醫傳染病學 蝦病 魚病",
    snippet: "歷年重複考點表與本站國考題庫對照。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "abstract", sectionName: "怎麼用這一頁與考點地圖",
    keywords: "期中統整 考點地圖 簡答題 助教 重複考點",
    snippet: "水產期中統整：三大塊講義的簡答題答題表與考古重複考點地圖。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "culture", sectionName: "養殖模式：優缺點與風險",
    keywords: "養殖模式 池塘 混養 箱網 溪流式 RAS 魚菜共生 生物團絮 優缺點 簡答",
    snippet: "七種養殖模式優缺點、風險與獸醫重點一張表，附答題模板。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "water", sectionName: "水質參數：機轉、閾值、處置",
    keywords: "水質 DO 氨 TAN NH3 亞硝酸鹽 H2S pH 水溫 ORP 處置 簡答",
    snippet: "水質參數總表與三條因果鏈（pH／水溫→NH3、NO2-→棕血症、H2S）。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "physio", sectionName: "魚類生理：趨性、呼吸、Bohr／Root、滲透壓",
    keywords: "趨性 逆流 順流 軟骨魚 硬骨魚 Bohr Root 滲透壓 氯細胞 尿素 TMAO",
    snippet: "趨性、逆／順流氣體交換、Bohr 與 Root 定義、海淡水與軟骨魚滲透壓對照表。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "immune", sectionName: "免疫器官與疫苗投予方式",
    keywords: "免疫器官 腎臟 脾臟 肝臟 疫苗 注射 浸泡 口服 壓力 皮質醇",
    snippet: "免疫器官功能表、疫苗三種投予途徑優缺點、壓力削弱免疫。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "confuse", sectionName: "容易混淆的比較表",
    keywords: "比較 TAN NH3 亞硝酸鹽 低溶氧 Bohr Root MIC MBEC 先天免疫 適應性免疫 浮頭",
    snippet: "十組易混淆概念的對照。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "numbers", sectionName: "數字與關鍵字速背",
    keywords: "數字 80% 50% 95% 350 400 mM ORP 50 mV 速背",
    snippet: "講義數字與關鍵字速查表，附來源頁碼。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/水產動物疾病學/期中統整.html",
    section: "teacher", sectionName: "老師口述的考試提示與現場重點",
    keywords: "老師口述 考試提示 期中範圍 軟骨魚 硬骨魚 情境題 淡水魚 亞硝酸 海水魚 氨氮 浮頭 寄生蟲 先處理寄生蟲 白盆測試 翻鰓 順流 逆流 脂肪肝 膽汁 脾腫大 虹彩病毒 NNV 時間線 KHV 白點蟲 馬蹄形 MHC CD8 CD4 疫苗途徑 酒精包埋法 用藥時間與劑量計算 同學錄音筆記",
    snippet: "同學的上課錄音筆記整理的老師口述：期中範圍與軟硬骨魚重點、水質與生理的現場判斷、免疫與疫苗途徑，以及與原有說法的出入（待核對）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s0", sectionName: "蝦蟹類疾病（白斑症候群、陶拉、黃頭、IHHNV、桿狀病毒、白尾病、AHPND、螯蝦瘟等）",
    keywords: "水產 魚病 蝦病 國考 蝦蟹類疾病 白斑症候群 陶拉 黃頭 IHHNV 桿狀病毒 白尾病 AHPND 螯蝦瘟等 ",
    snippet: "歷屆國考獸醫傳染病學 36 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s1", sectionName: "魚類疱疹病毒（KHV／CyHV、CCV、鮑疱疹病毒）",
    keywords: "水產 魚病 蝦病 國考 魚類疱疹病毒 KHV CyHV CCV 鮑疱疹病毒 ",
    snippet: "歷屆國考獸醫傳染病學 17 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s2", sectionName: "虹彩病毒科與淋巴囊腫（Iridovirus、Megalocytivirus、Ranavirus、LCDV）",
    keywords: "水產 魚病 蝦病 國考 虹彩病毒科與淋巴囊腫 Iridovirus Megalocytivirus Ranavirus LCDV ",
    snippet: "歷屆國考獸醫傳染病學 14 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s3", sectionName: "神經壞死病（Viral Nervous Necrosis, VNN／Nodavirus）",
    keywords: "水產 魚病 蝦病 國考 神經壞死病 Viral Nervous Necrosis  VNN Nodavirus ",
    snippet: "歷屆國考獸醫傳染病學 5 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s4", sectionName: "IPN、棒狀病毒（SVC、VHS、IHN）與其他魚病毒",
    keywords: "水產 魚病 蝦病 國考 IPN 棒狀病毒 SVC VHS IHN 與其他魚病毒",
    snippet: "歷屆國考獸醫傳染病學 20 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s5", sectionName: "弧菌、光桿菌與冷水弧菌（Vibrio、Photobacterium、Hitra）",
    keywords: "水產 魚病 蝦病 國考 弧菌 光桿菌與冷水弧菌 Vibrio Photobacterium Hitra ",
    snippet: "歷屆國考獸醫傳染病學 11 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s6", sectionName: "柱狀病與黏細菌（Flavobacterium columnare、Tenacibaculum、細菌性鰓病、爛尾）",
    keywords: "水產 魚病 蝦病 國考 柱狀病與黏細菌 Flavobacterium columnare Tenacibaculum 細菌性鰓病 爛尾 ",
    snippet: "歷屆國考獸醫傳染病學 13 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s7", sectionName: "產氣單胞菌、愛德華氏菌、耶氏菌（Aeromonas、Edwardsiella、Yersinia ruckeri）",
    keywords: "水產 魚病 蝦病 國考 產氣單胞菌 愛德華氏菌 耶氏菌 Aeromonas Edwardsiella Yersinia ruckeri ",
    snippet: "歷屆國考獸醫傳染病學 33 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s8", sectionName: "鏈球菌與乳球菌（Streptococcus、Lactococcus）",
    keywords: "水產 魚病 蝦病 國考 鏈球菌與乳球菌 Streptococcus Lactococcus ",
    snippet: "歷屆國考獸醫傳染病學 22 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s9", sectionName: "分枝桿菌、奴卡氏菌與其他細胞內細菌（Mycobacterium、Nocardia、Francisella、Piscirickettsia、Renibacterium）",
    keywords: "水產 魚病 蝦病 國考 分枝桿菌 奴卡氏菌與其他細胞內細菌 Mycobacterium Nocardia Francisella Piscirickettsia Renibacterium ",
    snippet: "歷屆國考獸醫傳染病學 38 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s10", sectionName: "水黴、鰓黴與其他真菌（Saprolegnia、Branchiomyces、Aphanomyces、Ichthyophonus、蛙壺菌）",
    keywords: "水產 魚病 蝦病 國考 水黴 鰓黴與其他真菌 Saprolegnia Branchiomyces Aphanomyces Ichthyophonus 蛙壺菌 ",
    snippet: "歷屆國考獸醫傳染病學 21 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s11", sectionName: "原蟲與纖毛蟲（白點蟲、卵圓鞭毛蟲、車輪蟲、鞭毛蟲、梨形四膜蟲、口絲蟲）",
    keywords: "水產 魚病 蝦病 國考 原蟲與纖毛蟲 白點蟲 卵圓鞭毛蟲 車輪蟲 鞭毛蟲 梨形四膜蟲 口絲蟲 ",
    snippet: "歷屆國考獸醫傳染病學 43 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s12", sectionName: "黏液孢子蟲與微孢子蟲（Myxozoa、Microsporidia）",
    keywords: "水產 魚病 蝦病 國考 黏液孢子蟲與微孢子蟲 Myxozoa Microsporidia ",
    snippet: "歷屆國考獸醫傳染病學 20 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s13", sectionName: "蠕蟲類（單殖吸蟲、複殖吸蟲、線蟲、鈎頭蟲、絛蟲）",
    keywords: "水產 魚病 蝦病 國考 蠕蟲類 單殖吸蟲 複殖吸蟲 線蟲 鈎頭蟲 絛蟲 ",
    snippet: "歷屆國考獸醫傳染病學 37 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s14", sectionName: "甲殼類與其他體外寄生蟲（橈腳類、錨蟲、魚蝨、魚蛭）",
    keywords: "水產 魚病 蝦病 國考 甲殼類與其他體外寄生蟲 橈腳類 錨蟲 魚蝨 魚蛭 ",
    snippet: "歷屆國考獸醫傳染病學 12 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s15", sectionName: "疫苗、藥物與法規（水產用藥、OIE 規範、疫苗）",
    keywords: "水產 魚病 蝦病 國考 疫苗 藥物與法規 水產用藥 OIE 規範 疫苗 ",
    snippet: "歷屆國考獸醫傳染病學 9 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s16", sectionName: "其他（題幹提及但未歸入上列疾病）",
    keywords: "水產 魚病 蝦病 國考 其他 題幹提及但未歸入上列疾病 ",
    snippet: "歷屆國考獸醫傳染病學 11 題，含官方答案與逐選項詳解（講義尚未涵蓋，詳解依教科書撰寫）。"
  },
  {
    subject: "獸醫傳染病學", semester: "國考", week: null, weekTitle: "水產動物疾病學統整（歷屆國考題）",
    url: "國考/獸醫傳染病學/水產動物疾病學統整.html",
    section: "s17", sectionName: "其他考科的水產相關題（公共衛生學、藥理學、病理學）",
    keywords: "水產 魚病 國考 公共衛生 藥理 病理 水產用藥 殘留標準 肺吸蟲 異尖線蟲 廣節裂頭絛蟲 類丹毒 驗證基準 trichlorfon 指環蟲",
    snippet: "111–115 年公共衛生學、藥理學、病理學中與水產用藥、魚類人畜共通病原直接相關的 23 題，含官方答案與詳解。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "自我測驗：上課練習題",
    url: "大四上/水產動物疾病學/自我測驗/quiz.html?c=%E4%B8%8A%E8%AA%B2%E7%B7%B4%E7%BF%92%E9%A1%8C",
    section: "teacher", sectionName: "上課練習題（老師講義題）",
    keywords: "上課練習題 老師題目 講義題 自我測驗 簡答題 建議答案 皮質醇 TMAO 趨光性 鰻行式 脾臟腫大 亞硝酸鹽 反抗期",
    snippet: "老師講義夾帶的 34 題（第一週 8、生理 11、骨骼循環消化 9、免疫 6）照原文收錄，每題標講義頁碼與本站章節，選擇題逐選項詳解，簡答題附老師建議答案與重點拆解。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "自我測驗：上課內容題・魚類免疫",
    url: "大四上/水產動物疾病學/自我測驗/quiz.html?c=%E4%B8%8A%E8%AA%B2%E5%85%A7%E5%AE%B9%E9%A1%8C_%E5%85%8D%E7%96%AB",
    section: "classnote-immunity", sectionName: "上課內容題・魚類免疫（老師口述）",
    keywords: "上課內容題 魚類免疫 老師口述 同學預測題 酒精包埋法 皮質醇 生物膜 MHC 干擾素 NNV RNAi 疫苗 RPS",
    snippet: "依同學的上課錄音筆記（非官方逐字稿）出題 108 題：壓力、體表屏障、免疫器官與細胞、PRR 與干擾素、T 細胞與抗體、生物膜、NNV 與 RNAi、疫苗途徑與種類，加上同學預測題 24 題；每題標出處，選擇題逐選項詳解。"
  },
  {
    subject: "水產動物疾病學", semester: "大四上", week: null, weekTitle: "自我測驗：上課內容題・魚類生理",
    url: "大四上/水產動物疾病學/自我測驗/quiz.html?c=%E4%B8%8A%E8%AA%B2%E5%85%A7%E5%AE%B9%E9%A1%8C_%E7%94%9F%E7%90%86",
    section: "oral-phy", sectionName: "上課內容題・魚類生理（同學的上課錄音筆記）",
    keywords: "上課內容題 錄音筆記 老師口述 生理 軟骨魚 硬骨魚 翻鰓 二級鰓小片融合 白盆測試 浮頭 搶食 鰾病 腸道積氣 立鱗病 脂肪肝 膽汁 脾腫大 耳石 凸眼 先雌後雄 同學預測題",
    snippet: "同學的上課錄音筆記整理的老師口述範圍出題（163 題）：開場與考試提示、魚蛭與混合感染、游姿與趨化性、鰓與看診、鰾病、體表與血合肉、循環、感覺、肝脾腎、滲透壓與生殖，加同學預測題與臨床情境；預測題非官方。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "跛行（lameness）病患從病史 → 站姿與步態觀察 → ROM 與肌肉量 → 一般觸診 → 逐關節骨科特殊試驗 → 影像 → 關節液的完整流程（p.3）。目標有三個：功能診斷（機械性受限？疼痛？）、解剖診斷（病灶在哪"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "map",
    sectionName: "一頁抓重點：骨科檢查其實只做四件事",
    keywords: "一頁抓重點 骨科檢查重點 速查 特殊試驗總表 Campbell FMCP 二頭肌腱 肩外展 cranial drawer tibial compression Barden Ortolani 三角試驗 拇指試驗 膝蓋骨分級 跛行分級 必背數字 哪一隻腳 點頭 兔子跳",
    snippet: "問診縮小成幾個病 → 看站姿走路找哪一隻腳 → 觸診找哪個關節 → 特殊試驗確認哪個結構；特殊試驗總表、必背數字與老師強調的三個為什麼。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "history",
    sectionName: "病史 History",
    keywords: "病史 History 運動系統的組成與檢查流程 問診重點",
    snippet: "跛行的病史問什麼、不同病程分別提示什麼。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "ddx",
    sectionName: "依年齡、體型、前後肢的鑑別診斷",
    keywords: "依年齡、體型、前後肢的鑑別診斷 關鍵疾病一句話解釋",
    snippet: "看到「幾歲、大型還小型、前肢還後肢」就先縮出診斷清單，後面的觸診與 X 光再去驗證。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "stance",
    sectionName: "站姿觀察與名詞 Observation of Stance",
    keywords: "站姿觀察與名詞 Observation of Stance 站姿的名詞定義",
    snippet: "先遠看、不碰動物：站姿、負重、頭頸脊椎與四肢的相對位置。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "gait",
    sectionName: "步行檢查與跛行分級 Gait & Lameness Scale",
    keywords: "步行檢查與跛行分級 Gait & Lameness Scale 怎麼做步行檢查 跛行分級 Lameness scale 為了減輕疼痛，動物會怎麼代償",
    snippet: "在不滑的地面看直線與圓周步行，並用四級量表記錄嚴重度。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "rom",
    sectionName: "關節活動度與肌肉量 ROM & Muscle Volume",
    keywords: "關節活動度與肌肉量 ROM & Muscle Volume",
    snippet: "兩側互相比較，量化「關節能動多少」與「肌肉剩多少」。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "palpation",
    sectionName: "一般觸診與檢查表單",
    keywords: "一般觸診與檢查表單 站姿異常與可能的疾病 骨科學觸診紀錄表",
    snippet: "兩側肢體同時比較，由遠端往近端、由後肢到脊椎再到前肢。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "fore",
    sectionName: "前肢逐關節檢查（腕、肘、肩）",
    keywords: "前肢逐關節檢查（腕、肘、肩） 腕關節 Carpal joint 肘關節 Elbow joint FMCP 壓痛試驗（內側勾狀突起斷裂） 二頭肌腱試驗 Bicipital tendon test 肩關節 Shoulder joint",
    snippet: "從遠端往近端：腕 → 肘（Campbell、FMCP）→ 肩（二頭肌腱、伸展、抽屜、外展）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "hind",
    sectionName: "後肢逐關節檢查（跗、膝、髖）",
    keywords: "後肢逐關節檢查（跗、膝、髖） 跗關節與阿基里斯腱 膝蓋骨脫臼 Patellar luxation 前十字韌帶 Anterior（Cranial）cruciate ligament 髖關節 Hip joint",
    snippet: "跗關節與阿基里斯腱 → 膝蓋骨與前十字韌帶 → 髖關節鬆弛與脫位。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "目前沒有這份講義的考古或老師提示，以下是依講義強調處與臨床邏輯推測的出題方向，不是官方範圍。拿到期末考古後會補上。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨科理學檢查",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨科理學檢查.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。數字以講義為準。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "前半（p.74–112）是怎麼拍、怎麼讀四肢骨的 X 光：保定與攝影原則、各關節擺位、骨頭構造、異常的描述語言（形狀、密度、皮質、骨小樑、骨骺與關節、分布）、骨密度增加／減少、骨膜反應、關節疾病徵象、骨折癒合。後半（p."
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "principle",
    sectionName: "骨骼攝影原則與各關節擺位",
    keywords: "骨骼攝影原則與各關節擺位 攝影原則 各關節的擺位重點 長骨攝影：額面與矢狀面如何判斷擺位正確",
    snippet: "拍得對，後面的判讀才有意義。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "reading",
    sectionName: "X 光判讀順序與骨骼構造",
    keywords: "X 光判讀順序與骨骼構造 判讀骨科 X 光的檢查清單",
    snippet: "先確認方向、曝光與地標，再分區看骨頭。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "abnormal",
    sectionName: "X 光異常的描述語言 General Description of Abnormalities",
    keywords: "X 光異常的描述語言 General Description of Abnormalities",
    snippet: "寫判讀報告時照這份清單描述，不要只寫「骨頭怪怪的」。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "density",
    sectionName: "骨密度增加與降低 Opacity Changes",
    keywords: "骨密度增加與降低 Opacity Changes 密度增加 Increased opacity 密度降低 Decreased opacity Osteolysis 三型",
    snippet: "不透射線性增加（硬化、死骨）與降低（疏鬆、溶骨）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "periosteal",
    sectionName: "骨膜反應 Periosteal Response",
    keywords: "骨膜反應 Periosteal Response 骨膜反應的九期 活躍度與侵略性 Codman's triangle",
    snippet: "骨頭受傷或生病時，骨膜被掀起並長出新骨。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "joint",
    sectionName: "關節疾病徵象與骨折癒合 Signs of Joint Disease & Fracture Healing",
    keywords: "關節疾病徵象與骨折癒合 Signs of Joint Disease & Fracture Healing Osteophyte vs Enthesophyte 關節疾病的 X 光徵象（Box 1.2） 骨折癒合 Fracture healing",
    snippet: "關節問題在 X 光上的八個徵象，以及骨折癒合的時間軸。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "classify",
    sectionName: "犬常見骨科疾病的分類",
    keywords: "犬常見骨科疾病的分類 發育期骨科疾病的共同點",
    snippet: "用發病年齡與原因把疾病先分成六大類。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "diseases",
    sectionName: "關鍵疾病：機制、臨床與影像",
    keywords: "關鍵疾病：機制、臨床與影像 1. 分離性骨軟骨炎 Osteochondritis dissecans（OCD） 2. 肘關節發育不良 Elbow dysplasia（UAP、FMCP、OCD） 3. 留存性軟骨核 Retained cartilage core 4. 髖關節發育不良 Hip dysplasia（CHD） 5. Legg-Calvé-Perthes 病（股骨頭缺血性壞死） 6. 內側膝蓋骨脫臼 Medial patellar luxation（MPL） 7. 前十字韌帶斷裂 Rupture of the ACL（CCL） 8. 免疫介導多發性關節炎 IMPA 9. 退化性關節疾病 DJD／骨關節病 OA 10. 骨肉瘤與軟骨肉瘤 Osteosarcoma & Chondrosarcoma 11. 骨髓炎 Osteomyelitis",
    snippet: "每個疾病都照「是什麼 → 誰會得 → 為什麼 → 怎麼查（理學＋影像）」整理；講義沒寫的內容標「補充」。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "fluid",
    sectionName: "關節液檢查與關節穿刺 Arthrocentesis",
    keywords: "關節液檢查與關節穿刺 Arthrocentesis",
    snippet: "臨床判讀：關節液黏稠度下降、混濁、白血球增加提示發炎；細菌性關節炎多為中性球顯著增多並找到細菌；免疫性多為中性球增加但培養陰性（一般臨床常識，非講義內容）。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "shoulder",
    sectionName: "肩部肌腱與肌肉疾病（二頭肌、棘上肌、棘下肌）",
    keywords: "肩部肌腱與肌肉疾病（二頭肌、棘上肌、棘下肌） 二頭肌腱鞘炎 Bicipital tenosynovitis 棘上肌腱鈣化 Calcification of supraspinatus tendon 棘下肌／棘上肌攣縮 Contracture of infraspinatus or supraspinatus muscle",
    snippet: "肩部肌腱與肌肉疾病（二頭肌、棘上肌、棘下肌）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "table",
    sectionName: "關鍵疾病總表（複習用）",
    keywords: "關鍵疾病總表（複習用）",
    snippet: "關鍵疾病總表（複習用）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "目前沒有這份講義的考古或老師提示，以下是依講義強調處與臨床邏輯推測的出題方向，不是官方範圍。拿到期末考古後會補上。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 10,
    weekTitle: "骨骼影像與骨科疾病",
    url: "大四上/獸醫臨床及影像診斷學/week10_骨骼影像與骨科疾病.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 胸腔 X 光（一）的大方向 這章在講什麼 胸腔 X 光的前半段： 怎麼拍 （適應症、擺位、該拍哪幾張）、 呼吸道怎麼看 （咽喉、氣管、主支氣管），以及這堂課的核心—— 肺紋理（lung pattern） ：支氣管型（b"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "technique",
    sectionName: "胸腔攝影的適應症與技術 Indications & Techniques",
    keywords: "胸腔攝影的適應症與技術 Indications & Techniques 什麼時候要拍胸腔 X 光（ p.2 ） 技術要點（ p.3 ） 擺位與照野 右側位、左側位、DV、VD 各看什麼（ p.8–11 ） 擺放影像的共識與 Röntgen 徵象（ p.12 ） 正常變異（ p.14 ）",
    snippet: "拍對時機、拍對張數，後面的判讀才可信。 【是什麼】DV（a）與 VD（b）擺位與實際保定照片。【看什麼】前肢往前拉，胸骨與脊椎要重疊在同一直線上。【所以呢】沒重疊＝有旋轉，心臟與縱膈會看起來偏移。 來源：課程講義 p.6 右側位、左側位、D"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "trachea",
    sectionName: "咽喉與氣管 Larynx, Pharynx & Trachea",
    keywords: "咽喉與氣管 Larynx, Pharynx & Trachea 氣管的解剖與要描述的四件事（ p.18 ） 位置（ p.21–24 ） 管徑：氣管／胸廓入口比值（ p.25–29 ） 管腔不透射度（ p.30–31 ） 管壁（ p.32 ）與 stripe sign（ p.33 ）",
    snippet: "描述氣管：位置、管徑、管腔、管壁四件事。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "bronchi",
    sectionName: "主支氣管 Main-stem Bronchi",
    keywords: "主支氣管 Main-stem Bronchi",
    snippet: "【是什麼】左：正常犬隆凸（VD，箭頭）；右：支氣管異常示意 (a) 正常 (b) 鈣化 (c) 管壁增厚 (d) 擴張。【所以呢】(b) 多為老化；(c) 是支氣管型肺紋理；(d) 是支氣管擴張（bronchiectasis）。 來源：課程"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "patterns",
    sectionName: "肺紋理總論：從構造層級去想",
    keywords: "肺紋理總論：從構造層級去想",
    snippet: "X 光告訴你「病在哪一層構造」，不是「什麼病」。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "bronchial",
    sectionName: "支氣管型肺紋理 Bronchial Lung Pattern",
    keywords: "支氣管型肺紋理 Bronchial Lung Pattern",
    snippet: "【是什麼】支氣管型 X 光。【看什麼】左上示意紅圈範圍內支氣管樹變明顯；X 光上可見成對平行線（tramline）與小圓圈（donut），小黑箭頭標示管壁。【所以呢】在肺野周邊找平行線與圈圈。 來源：課程講義 p.41 【是什麼】支氣管樹與"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "interstitial",
    sectionName: "間質型肺紋理 Interstitial Lung Pattern",
    keywords: "間質型肺紋理 Interstitial Lung Pattern 結構型：結節與腫塊（ p.44–48 ） 非結構型（ p.50–51 ）",
    snippet: "不是氣腔、霧霧的，但血管還看得到。 【是什麼】假性肺結節（Handbook of Small Animal Radiology and Ultrasound, Figure 6.12）。【看什麼】(A) 乳頭 (B) 老犬明顯的肋軟骨交界 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "alveolar",
    sectionName: "肺泡型肺紋理 Alveolar Lung Pattern",
    keywords: "肺泡型肺紋理 Alveolar Lung Pattern ① Air bronchogram（ p.55–56 ） ② Border effacement／silhouette sign（ p.57 ） ③ Lobar sign（ p.58 ） 原因（ p.59 ） 貓的肺水腫：沒有 air bronchogram 時怎麼辦（ p.60–61 ） 邊界不清的肺不透射度與鑑別（ p.62–63 ）",
    snippet: "肺泡沒有氣了：血管看不到，只剩支氣管裡的氣。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "vascular",
    sectionName: "血管型肺紋理 Vascular Pattern",
    keywords: "血管型肺紋理 Vascular Pattern",
    snippet: "【是什麼】左前葉肺血管示意（側位）。【看什麼】動脈（artery）在上、靜脈（vein）在下、支氣管（bronchus）夾在中間。【所以呢】這就是側位「動脈背側、靜脈腹側」的來源。 來源：課程講義 p.66 【是什麼】正常肺血管大小（VD）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "mixed",
    sectionName: "混合型肺紋理與判讀流程 Mixed Lung Pattern",
    keywords: "混合型肺紋理與判讀流程 Mixed Lung Pattern 判讀流程（整理）",
    snippet: "10 混合型肺紋理與判讀流程 Mixed Lung Pattern 主要（dominant）紋理應視為最重要 （ p.70 ）。 老師上課說 Lung pattern 通常是 mixed ；考試可能「打個箭頭給你，問你是哪一個」，你要找 最"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "summary",
    sectionName: "肺紋理分類總表 Lung Pattern Summary（含代表圖）",
    keywords: "肺紋理 判讀樹狀圖 decision tree 判讀流程 總表 lung pattern 分類 支氣管型 間質型 肺泡型 血管型 混合型 tramline donut nodule mass miliary reticular reticulonodular unstructured air bronchogram border effacement silhouette sign lobar sign atelectasis 肺塌陷 hypervascular hypovascular 代表圖",
    snippet: "判讀樹狀圖（技術→血管看得到嗎→多出來的是什麼→主要紋理）＋四種肺紋理加子型一張表：病在哪、怎麼認、血管看不看得到、講義列的原因，附講義代表圖。第一步先問血管看得到嗎？看不到＝肺泡型。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "11 考試方向（推測，期末考古尚未取得） 注意 以下是依講義強調（紅字）與老師上課說「一定會考」的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 看圖判斷肺紋理 （老師：會打箭頭問你是哪一個 lung pattern）：bro"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（一）氣管與肺臟",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-氣管與肺臟.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "13 參考資料（補充內容出處） 課程講義〈Cardiovascular and respiratory systems〉Ya-Jane Lee， p.1–70 ；上課錄音（2026-11-26，自動轉寫後整理）。 Macready DM, "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 胸腔 X 光（二）的大方向 這章在講什麼 胸腔 X 光的後半段： 心臟 （各腔室在哪、怎麼量大小、變大變小代表什麼）、 心包膜疾病 、 胸膜腔 （胸水、氣胸）、 縱膈 （胸腺、淋巴結、偏移、縱膈氣腫），最後簡介 心臟超"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "anatomy",
    sectionName: "心臟的 X 光解剖與時鐘位置 Clock Face",
    keywords: "心臟的 X 光解剖與時鐘位置 Clock Face 側位的時鐘（ p.72–73 ） VD／DV 的時鐘（ p.74–75 ）",
    snippet: "右前左後：先記這四個字，再把各腔室放上時鐘。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "position",
    sectionName: "心臟位置：非心臟原因的背側位移",
    keywords: "漏斗胸 pectus excavatum 胸骨異常 FSI VI 心臟位置：非心臟原因的背側位移",
    snippet: ""
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "size",
    sectionName: "心臟大小：VHS 與 VLAS",
    keywords: "VHS 黃線 尺 軟體 怎麼拉 T4 前緣 刻度 椎間隙 驗算 心臟大小：VHS 與 VLAS VHS（vertebral heart size／score）（ p.79–82 ） VLAS（vertebral left atrial size）（ p.83–85 ）",
    snippet: "【是什麼】實際量 VHS（Clinician's Brief 2016）。【看什麼】黃色標出 T4；L、S 兩線互相垂直（90°），沿脊椎標出椎體數。【所以呢】此例 4.5（S）＋5.3（L）＝9.8。 來源：課程講義 p.81 【是什麼】"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "small",
    sectionName: "心臟大小正常卻有病，以及小心臟 Microcardia",
    keywords: "心臟大小正常卻有病，以及小心臟 Microcardia 心臟輪廓正常但有病（ p.86 ） 小心臟（microcardia）（ p.87 ）",
    snippet: ""
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "enlarge",
    sectionName: "心臟變大 Cardiomegaly：全心、左心、右心",
    keywords: "心臟變大 Cardiomegaly：全心、左心、右心 心臟變大的原因（ p.88–89 ） 左心擴大（ p.90–92 ） 右心擴大（ p.93 ）",
    snippet: "【是什麼】犬左心房擴大（BSAVA；Vet Radiol Ultrasound 2012）。【看什麼】側位心臟後背側鼓起；DV 上兩條主支氣管的夾角，A 為 92°、C 為 72°。【所以呢】夾角變寬是左心房擴大的間接徵象（講義未說明兩例何"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "pericardial",
    sectionName: "心包膜疾病與 PPDH",
    keywords: "心包膜疾病與 PPDH 心包膜疾病（ p.95–97 ） 先天性腹膜心包膜橫膈疝氣（peritoneopericardial diaphragmatic hernia, PPDH）（ p.98 ）",
    snippet: "先天性腹膜心包膜橫膈疝氣（peritoneopericardial diaphragmatic hernia, PPDH）（ p.98 ） 理解 腹腔與心包腔之間先天相通，腹腔器官（肝、膽囊、腸、網膜、脂肪）進入心包膜，X 光上心臟輪廓變大"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "pleural",
    sectionName: "胸膜腔 Pleural Cavity：胸水與氣胸",
    keywords: "胸水 肺水腫 區分 pleural effusion pulmonary edema 葉間裂線 fissure line 肺外 肺裡 POCUS B-line 胸膜腔 Pleural Cavity：胸水與氣胸 解剖與正常 X 光（ p.100–104 ） 胸膜腔裡有東西時（ p.105 ） 氣胸（ p.110–112 ）",
    snippet: "【是什麼】正常 VD 上的肺葉輪廓（藍線描繪）。【看什麼】各肺葉之間的葉間裂正常看不到。【所以呢】看到葉間裂線＝胸膜腔裡有東西（通常是液體）。 來源：課程講義 p.102 【是什麼】縱膈反折與胸膜裂線的位置（側位 A、VD B）。【看什麼】"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "mediastinum",
    sectionName: "縱膈 Mediastinum：胸腺、淋巴結、偏移與縱膈氣腫",
    keywords: "縱膈 Mediastinum：胸腺、淋巴結、偏移與縱膈氣腫 解剖與 X 光特性（ p.113–116 ） 胸腺（ p.117–118 ） 縱膈淋巴結（ p.119–120 ） 縱膈偏移（mediastinal shift）（ p.121–123 ） 縱膈氣腫（pneumomediastinum）（ p.124–125 ）",
    snippet: "胸腺（ p.117–118 ） 必考 貓看側位、狗看 DV 。 4 月齡最大、1 歲消失 。 狗的胸腺在 DV 上呈前縱膈左側的三角形帆狀陰影： thymic sail（胸腺帆徵） 。 老師上課說 縱膈裡如果出現胸腺讓你看到、看到一片怪怪的"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "case",
    sectionName: "看圖練習：What's your diagnosis?（ p.126–127 ）",
    keywords: "看圖練習：What's your diagnosis?（ p.126–127 ）",
    snippet: "【是什麼】胸腔解剖照片（講義未附說明）。【看什麼】暗紅色、表面不平的肺組織，下方有一塊淡黃色組織。【所以呢】推測與 p.126 是同一病例，但講義與錄音都沒有說明，不在此下結論；之後若老師公布答案再補上。 來源：課程講義 p.127"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "echo",
    sectionName: "心臟超音波簡介 Echocardiography",
    keywords: "心臟超音波簡介 Echocardiography",
    snippet: "老師上課只花一兩分鐘帶過，說同學在超音波課學過了。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "table",
    sectionName: "徵象總表（複習用）",
    keywords: "徵象總表（複習用）",
    snippet: "12 徵象總表（複習用） 情況 X 光徵象 下一步／重點 左心房擴大 側位 12–2 點鼓起、主支氣管分開／抬高、氣管抬高；DV 2–3 點鼓起、主支氣管夾角變寬；VLAS ≥2.3 MMVD 小型中老年犬；心超分期 左心室擴大 tall "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "13 考試方向（推測，期末考古尚未取得） 注意 以下是依講義強調（紅字、獨立成頁）與老師上課說「要記下來」的內容 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 時鐘位置 ：側位與 VD／DV 各腔室與大血管的位置（老師：只能用背的"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "胸腔 X 光（二）心臟、胸膜與縱膈",
    url: "大四上/獸醫臨床及影像診斷學/week13_胸腔X光-心臟胸膜與縱膈.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "15 參考資料（補充內容出處） 課程講義〈Cardiovascular and respiratory systems〉Ya-Jane Lee， p.71–134 ；上課錄音（2026-11-26，自動轉寫後整理）。 Keene BW, e"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 基本眼科診斷的大方向 這章在講什麼 一套 從頭到尾的眼科檢查流程 ：先問（品種、年齡、病史、主訴）→ 一般光線下看外觀 → 淚液與螢光染色 → 暗室用放大與照明設備看眼前段與眼底 → 量眼壓 → 測視力與神經眼科反射 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "learning",
    sectionName: "學習臨床獸醫眼科的要點（ p.1–5 ）",
    keywords: "學習臨床獸醫眼科的要點（ p.1–5 ）",
    snippet: "【是什麼】不同動物的眼底照片（講義未附說明）。【看什麼】視神經盤、放射狀血管、毯部顏色都不一樣。【所以呢】眼底的正常外觀有很大的物種與個體差異（見 眼底 ）。 來源：課程講義 p.6 （投影片 11）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "anatomy",
    sectionName: "眼睛的臨床解剖與生理（ p.7–9 ）",
    keywords: "眼睛的臨床解剖與生理（ p.7–9 ） 附屬器（adnexa）（ p.7 ） 眼球的三層膜（ p.8 ）",
    snippet: "【是什麼】犬眼外觀。【看什麼】虹膜、瞳孔、睫毛、角膜緣（limbus）、結膜、上／下淚點、內眥與外眥、第三眼瞼。【所以呢】外觀檢查時逐一確認這些構造。 來源：課程講義 p.7 （投影片 14） 眼球的三層膜（ p.8 ） 必考 層 位置 構"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "history",
    sectionName: "眼科臨床診斷流程、Signalment 與病史（ p.10–13 ）",
    keywords: "眼科臨床診斷流程、Signalment 與病史（ p.10–13 ） 檢查 7 步驟（ p.10 ） Signalment（ p.11 ） 病史（ p.11–13 ）",
    snippet: "4 眼科臨床診斷流程、Signalment 與病史（ p.10–13 ） 檢查 7 步驟（ p.10 ） 必考 Signalment 與病史。 飼主主訴、先前治療。 臨床症狀。 一般理學檢查。 眼部檢查：眼科檢查、 視力測試 、 神經眼科檢"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "signs",
    sectionName: "常見的眼科主訴症狀與病例照片（ p.13–23 ）",
    keywords: "常見的眼科主訴症狀與病例照片（ p.13–23 ）",
    snippet: "講義列出 10 種主訴，接著是一連串沒有文字說明的病例照片；以下圖說中講義沒寫的判讀都是推測。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "external",
    sectionName: "一般光線下的外觀檢查（ p.24–25 ）",
    keywords: "一般光線下的外觀檢查（ p.24–25 ） 先遠看（ p.24 ，投影片 47） 再近看（ p.24–25 ）",
    snippet: "【是什麼】白色犬的雙眼外觀（講義未附說明）。【看什麼】由正面比較兩眼大小、位置、眼瞼與分泌物；右下為側面看眼瞼與淚痕。【所以呢】正面看對稱性，是外觀檢查的第一步。 來源：課程講義 p.25 （投影片 49）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "tear",
    sectionName: "淚膜功能與淚液檢查：Schirmer、TBUT、OSA（ p.26–33 ）",
    keywords: "乾眼分型 STT正常仍可能乾眼 TBUT看黑點 NIBUT TMH 瞼板腺攝影 干涉成像 淚膜功能與淚液檢查：Schirmer、TBUT、OSA（ p.26–33 ） 角膜前淚膜的功能（ p.26 ） Schirmer 淚液試驗（Schirmer tear test, STT）（ p.27–28 ） 淚膜品質：TBUT 與 OSA（ p.28–33 ）",
    snippet: "【是什麼】角膜病變（講義未附說明）。【看什麼】兩眼角膜混濁、無光澤、表面有黏稠分泌物，周邊有色素與血管。【所以呢】推測為乾眼症（KCS）的典型外觀：黏液膿性分泌物、角膜失去光澤、血管新生與色素沉著。 來源：課程講義 p.27 （投影片 53"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "fluorescein",
    sectionName: "螢光素染色 Fluorescein Stain（ p.33–35 ）",
    keywords: "螢光素染色 Fluorescein Stain（ p.33–35 ）",
    snippet: "【是什麼】鼻孔出現螢光素。【看什麼】犬的鼻孔周圍有綠色螢光素。【所以呢】代表同側鼻淚管通暢（2–3 分鐘內出現）。 來源：課程講義 p.35 （投影片 69） 【是什麼】淚膜破裂時間（TBUT）。【看什麼】點螢光素後，綠色淚膜上出現黑色的破"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "scope",
    sectionName: "暗室檢查：直接眼底鏡、裂隙燈與散瞳（ p.36–44 ）",
    keywords: "暗室檢查：直接眼底鏡、裂隙燈與散瞳（ p.36–44 ） 基本設備（ p.36 、 p.38 ） 暗室檢查步驟（ p.38 ） 直接眼底鏡（ p.38–41 ） 裂隙燈生物顯微鏡（ p.41–44 ）",
    snippet: "【是什麼】頭戴式放大鏡與光源（講義未附說明）。【所以呢】放大設備加光源是基本配備。 來源：課程講義 p.37 （投影片 73） 【是什麼】檢查者用筆燈或直接眼底鏡為犬做眼科檢查（講義未附說明）。【看什麼】助手保定頭部，檢查者靠近犬眼。【所以"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "fundus",
    sectionName: "間接眼底鏡與眼底檢查（ p.45–48 ）",
    keywords: "毯部反光 變亮 變暗 視網膜變薄 SARDS早期眼底正常 舊疤 視神經盤蒼白 間接眼底鏡與眼底檢查（ p.45–48 ） 間接眼底鏡（ p.45 ） 眼底要看的四個部分（ p.46 ） 毯部反光增強 vs 減弱（ p.47–49 ）",
    snippet: "【是什麼】各物種的眼底（The fundus）。【看什麼】兔（標示 area centralis）、貓（標示毯部眼底）、狗（一般型：毯部眼底、非毯部眼底、視神經盤、小動脈與靜脈，下方為顳側與鼻側）、馬（視神經盤）、牛（Stars of Wi"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "procedures",
    sectionName: "局部麻醉、細胞學與其他設備（ p.49–51 ）",
    keywords: "局部麻醉、細胞學與其他設備（ p.49–51 ）",
    snippet: "【是什麼】用器械夾住並翻開第三眼瞼（講義未附說明）。【看什麼】藍色鑷子夾第三眼瞼邊緣往外翻。【所以呢】檢查第三眼瞼後方有無異物或濾泡，要先點局部麻醉。 來源：課程講義 p.50 （投影片 100） 【是什麼】翻開第三眼瞼檢查（講義未附說明）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "iop",
    sectionName: "眼壓測量 Tonometry（ p.52–54 ）",
    keywords: "眼壓測量 Tonometry（ p.52–54 ）",
    snippet: "【是什麼】回彈式眼壓測量（rebound tonometry）：TonoVet。【看什麼】探針水平對準角膜中央，彈出後回彈。【所以呢】不需麻醉，探針要與角膜垂直、距離約 4–8 mm（補充）。 來源：課程講義 p.54 （投影片 107）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "vision",
    sectionName: "視力測試與神經眼科（ p.54–62 ）",
    keywords: "視力測試與神經眼科（ p.54–62 ） 測試項目（ p.54 ） 視覺傳導與 PLR 路徑（ p.57–61 ） 色光瞳孔對光反射（chromatic PLR, cPLR）（ p.61–62 ）",
    snippet: "【是什麼】走廊上用行李箱排出的障礙物（From Dr Stanley）。【所以呢】簡單的箱子就能做出障礙物試驗。 來源：課程講義 p.55 （投影片 110） 【是什麼】棉球試驗（講義未附說明）。【看什麼】上：檢查者在狗面前丟下棉球；下：貓"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "blind",
    sectionName: "動物失明病因的鑑別診斷（ p.63 ）",
    keywords: "動物失明病因的鑑別診斷（ p.63 ）",
    snippet: ""
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "advanced",
    sectionName: "眼超音波、ERG、隅角鏡、OCT、CT／MRI（ p.64–73 ）",
    keywords: "眼超音波、ERG、隅角鏡、OCT、CT／MRI（ p.64–73 ） 其他專科設備（ p.64 ） 眼超音波（ p.64–67 ） 視網膜電圖（ERG）（ p.68–69 ） 隅角鏡與 OCT（ p.70–71 ） CT 與 MRI（ p.72 ） 結論（ p.73 ）",
    snippet: "【是什麼】眼球 B-scan 解剖對照（Nyland et al., 2014）。【看什麼】前房、睫狀體、虹膜、水晶體、玻璃體、視網膜、視神經（ON）；右為解剖圖。【所以呢】正常玻璃體與水晶體內部是黑的，出現回聲就是異常。 來源：課程講義 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "16 考試方向（推測，期末考古尚未取得） 注意 以下是依講義強調（數字、列表、整頁標題） 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 眼科檢查 7 步驟；病史要問什麼；眼睛不是獨立器官（白內障—糖尿病、視網膜剝離與眼內出血—高血"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 13,
    weekTitle: "基本眼科診斷",
    url: "大四上/獸醫臨床及影像診斷學/week13_基本眼科診斷.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "18 參考資料（補充內容出處） 課程講義〈基本獸醫眼科診斷及學習要點〉林中天教授，Basic Ophthalmic Diagnosis for Diagnostics lecture, Nov. 2026（73 頁、146 張投影片）。 M"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 泌尿道影像（一）的大方向 這章在講什麼 腎臟與輸尿管怎麼用 X 光 、 排泄性尿路造影（excretory urogram, EU；又稱 IVU） 和 超音波 評估：正常在哪、多大、長什麼樣，異常時看 大小、外形、不透"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "normal",
    sectionName: "腎臟 X 光：適應症、正常位置與大小（ p.2–9 ）",
    keywords: "老師上課 先找左腎 貓好找 serosal detail 腎臟 X 光：適應症、正常位置與大小（ p.2–9 ） 幼年動物的腎臟（腹部）為什麼也比較看不清楚？",
    snippet: "【是什麼】右側位腹部的解剖示意。【看什麼】右圖為腹腔臟器與腎臟在側位的相對位置（編號標示各器官）。【所以呢】側位上兩腎重疊在腰椎腹側，右腎較前。 來源：課程講義 p.4 【是什麼】右側位腹部 X 光與對照線圖。【看什麼】兩腎在腰椎腹側、靠近"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "xray",
    sectionName: "腎臟 X 光異常：看不到、大小、外形、不透射度與位置（ p.10–22 ）",
    keywords: "老師上課 棕色脂肪 幼年動物 big kidney little kidney BKLK 結石定位 腎臟 X 光異常：看不到、大小、外形、不透射度與位置（ p.10–22 ） 看不到腎臟（ p.10 ） 大小正常（ p.12 ） 變小（ p.13–16 ） 變大（ p.17–20 ） 不透射度與位置（ p.21–22 ） 為什麼用 L2 椎體當尺？用在哪些地方？ CKD 為什麼腎臟變小？AKI 為什麼腎臟變大？",
    snippet: "【是什麼】老師團隊的 JVIM 論文摘要：貓的大腎小腎症候群。【所以呢】見上方補充框。 來源：課程講義 p.14 【是什麼】腎臟變小（A 側位、B VD）。【看什麼】B 黑箭頭圍出一顆很小、不規則的腎臟陰影，內有不透射的點。【所以呢】推測為"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "eu",
    sectionName: "腎臟與輸尿管造影：排泄性尿路造影（ p.23–34 ）",
    keywords: "老師上課 不可以補打 顯影劑腎毒性 濃縮 白照 腎臟與輸尿管造影：排泄性尿路造影（ p.23–34 ） 腎功能：腎影時序異常（ p.29–31 ） 腎盂期的變化（ p.33 ） 造影副作用（ p.34 ） 為什麼做排泄性尿路造影前要禁食、灌腸、補水？哪些動物要小心？",
    snippet: "【是什麼】左：腎實質期（nephrogram phase）；右：腎盂期（pyelogram phase）。【看什麼】左圖腎實質整體均勻變白；右圖對比劑集中在腎盂、憩室與輸尿管。 來源：課程講義 p.27 【是什麼】腎盂期 VD。【看什麼】對"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "usg",
    sectionName: "腎臟超音波：探頭、切面、正常大小與回音（ p.35–42 ）",
    keywords: "老師上課 側面掃 腎絲球 皮質較亮 3.7–4.4 cm 主動脈 5.5–9.1 同一深度 腎臟超音波：探頭、切面、正常大小與回音（ p.35–42 ） 正常大小（ p.38 ） 正常回音（ p.39–42 ） 為什麼右腎比左腎難掃？要怎麼辦？",
    snippet: "【是什麼】腎臟背側（冠狀）切面（dorsal／frontal）。【看什麼】超音波影像與示意圖：皮質、腎錐體（髓質）、腎盂、腎盂隱窩、腎動靜脈、葉間與弓狀血管、腎被膜。【所以呢】背側切面可同時看到皮質、髓質與腎盂。 來源：課程講義 p.36 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "parenchyma",
    sectionName: "腎臟實質病變：瀰漫性與局部（ p.41–51 ）",
    keywords: "老師上課 扇形 梗塞 血栓 末期腎 乙二醇 腎臟實質病變：瀰漫性與局部（ p.41–51 ） 瀰漫性皮質回音增加（ p.41–43 ） 局部病變（ p.44–48 ） Medullary rim sign 與 medullary band sign（ p.49–51 ） 腎臟超音波報告要描述哪些項目？",
    snippet: "【是什麼】皮髓分界消失：末期腎（end stage kidney）。【看什麼】腎臟小、整體回音增加、看不出皮質與髓質；示意圖標示 diffusely increased echogenicity and loss of corticomed"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "stone",
    sectionName: "腎結石、聲影與腎周圍異常（ p.52–60 ）",
    keywords: "老師上課 FIP 淋巴瘤 低回音 腎結石、聲影與腎周圍異常（ p.52–60 ） 結石為什麼會有聲影？彩色都卜勒上的 twinkling artifact 是什麼？",
    snippet: "【是什麼】結石／礦化與聲影（A、B）。【看什麼】腎盂與髓質區的高回音亮點，後方有黑色聲影。 來源：課程講義 p.53 【是什麼】聲影與後方增強示意。【看什麼】左：強反射物（結石）後方的黑色聲影；右：膽囊（GB）液體後方的後方增強（B）。下方"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "pelvis",
    sectionName: "腎盂擴張與水腎（ p.61–68 ）",
    keywords: "老師上課 單側 兩側 水腎 輸液 腎盂擴張 0.3 cm 腎盂擴張與水腎（ p.61–68 ） 腎盂擴張、腎囊腫、腎周假性囊腫怎麼分？",
    snippet: "【是什麼】腎盂擴張的原因與輸尿管囊腫示意。【看什麼】右圖：輸尿管在膀胱壁入口處局部膨大成囊（ureterocele）。 來源：課程講義 p.62 【是什麼】憩室擴張（腎盂腎炎）。【看什麼】彩色都卜勒影像：擴張的憩室（diverticuli）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "ureter",
    sectionName: "輸尿管疾病：結石、阻塞、擴張與破裂（ p.69–74 ）",
    keywords: "老師上課 cystine 看不到 腹水 肌酸酐 尿腹 輸尿管疾病：結石、阻塞、擴張與破裂（ p.69–74 ） 貓的輸尿管結石有什麼特別？為什麼一側阻塞也會氮血症？",
    snippet: "【是什麼】輸尿管阻塞（左側位、右超音波）。【看什麼】左：腹部側位；右：超音波上雙箭頭量擴張的輸尿管，管腔內有一顆高回音結石（+ 標記）。【所以呢】超音波上追著擴張的輸尿管找到阻塞的結石。 來源：課程講義 p.71 【是什麼】輸尿管阻塞。【看"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "10 考試方向（推測，期末考古尚未取得） 注意 以下是依講義強調（紅字與數字） 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 腎臟位置（犬右 T12–L1、左 L1–L3；貓 L1–L4；右比左前）與大小（犬 2.5–3.5、結紮"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz              ",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（一）腎臟與輸尿管",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-腎臟與輸尿管.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "12 參考資料（補充內容出處） 課程講義〈Urinary tract〉Ya-Jane Lee， p.1–74 。 Wu YT, Hung WC, Huang PY, Tsai HJ, Wu CH, Lee YJ. Evaluation of"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 泌尿道影像（二）的大方向 這章在講什麼 下泌尿道（ 膀胱、尿道 ）與 生殖系統 （卵巢、子宮、胎兒、前列腺、睪丸）的 X 光、造影與超音波。 為什麼重要 排尿困難、血尿、尿閉、外傷後的膀胱或尿道破裂、膀胱結石與腫瘤、子"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "ubxray",
    sectionName: "膀胱與尿道的 X 光（ p.75–78 ）",
    keywords: "老師上課 乳糜腹 輸液後膀胱還是小 破裂 膀胱與尿道的 X 光（ p.75–78 ） 外傷後膀胱還看得到、也能排尿，可以排除膀胱破裂嗎？",
    snippet: "【是什麼】膀胱疾病清單，右上為膀胱超音波（壁不規則增厚）。 來源：課程講義 p.77 讀書補充Note - 外傷後膀胱還看得到、也能排尿，可以排除膀胱破裂嗎？ 不行。 膀胱破裂後仍可能看到膀胱 ：小的破口、破在背側或頸部時，膀胱仍部分充盈，"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "cysto",
    sectionName: "膀胱造影 Cystography（ p.79–81 ）",
    keywords: "膀胱造影 Cystography（ p.79–81 ） 為什麼氣體造影要用 CO₂ 而不是空氣？",
    snippet: "【是什麼】各種造影下結構的相對不透射度（折線圖與三張影像）。【看什麼】氣體造影、平片、雙重對比三種條件下，膀胱內容物、參考物與結石的相對亮度；下方為三種條件下的結石。【所以呢】結石在雙重對比下最容易被看出（被對比劑小池包圍）。 來源：課程講"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "urethra",
    sectionName: "尿道疾病、尿道造影與破裂（ p.82–92 ）",
    keywords: "老師上課 後肢往前拉 異位輸尿管 漏尿 尿道疾病、尿道造影與破裂（ p.82–92 ） 尿道造影的適應症（ p.87 ）",
    snippet: "【是什麼】尿道阻塞（三張）。【看什麼】左、中：箭頭頭指出尿道內的不透射結石；右：逆行尿道造影，對比劑在阻塞處中斷。【所以呢】平片要把 整條尿道（含會陰區）拍進去 ，後肢往前拉，避免結石被股骨重疊。 來源：課程講義 p.84 【是什麼】膀胱造"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "ubusg",
    sectionName: "膀胱超音波（ p.93–107 ）",
    keywords: "老師上課 假沉積 站起來 靠近探頭 膀胱炎誤判腫瘤 息肉 貓尿油滴 打空氣 膀胱超音波（ p.93–107 ） 膀胱壁增厚（ p.96 ） 膀胱內容物（ p.100 ） 膀胱腫塊是腫瘤、息肉還是血塊？怎麼分？ 公貓尿道阻塞時，影像要看什麼？",
    snippet: "【是什麼】正常膀胱壁厚度。【看什麼】A 4 mm（膀胱較空）、B 3 mm、C 2 mm（膀胱充滿）。【所以呢】膀胱越滿壁越薄；壁厚一定要在膨脹時評估。 來源：課程講義 p.94 【是什麼】假性沉積物與旁瓣偽像。【看什麼】A 白箭頭：膀胱下"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "female",
    sectionName: "母犬貓：卵巢、子宮、懷孕與子宮蓄膿（ p.108–127 ）",
    keywords: "老師上課 子宮 腸道 氣體 蠕動 40–45 天 胎頭 骨盆 難產 殘株蓄膿 母犬貓：卵巢、子宮、懷孕與子宮蓄膿（ p.108–127 ） 卵巢（ p.108–112 ） 子宮（ p.113–114 ） 胎兒（ p.115–119 ） 子宮蓄膿與子宮內容物（ p.120–127 ） 懷孕診斷：什麼時候用超音波、什麼時候用 X 光？ 子宮蓄膿和早期懷孕怎麼分？開放型、閉鎖型有什麼不同？",
    snippet: "【是什麼】正常卵巢：左為休情期、右為發情前期末到發情期初。【看什麼】左腎（LK）尾側的小卵巢；右圖卵巢內有多個無回音濾泡。 來源：課程講義 p.109 【是什麼】卵巢超音波：左為懷孕期（箭頭頭：黃體）、右為卵巢囊腫（無回音、壁薄）。 來源："
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "male",
    sectionName: "公犬貓：前列腺與睪丸（ p.128–145 ）",
    keywords: "老師上課 包皮 50% 結紮公狗 前列腺腫瘤 睪丸扭轉 隱睪 公犬貓：前列腺與睪丸（ p.128–145 ） 前列腺（ p.128–138 ） 睪丸（ p.139–145 ） 前列腺疾病怎麼從影像與病史分？ 隱睪犬為什麼要建議摘除？三種睪丸腫瘤有什麼不同？",
    snippet: "【是什麼】What is it?（講義考題，VD）。【看什麼】黑箭頭圍出骨盆入口前方、脊椎左側的一團軟組織陰影。【所以呢】講義未附答案；此頁是公性生殖的開頭，推測為變大的前列腺，但也要和腰下淋巴結、膀胱區分。 來源：課程講義 p.129 【"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "8 考試方向（推測，期末考古尚未取得） 注意 以下是依講義強調（紅字、表格） 推測 的出題方向，不是考古題，考試範圍以老師上課為準。 膀胱平片看得到、尿道看不到；看不到膀胱的原因；膀胱變大 vs 變小的原因（破裂！）。 三種膀胱造影的做法與"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz              ",
    snippet: "14 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 14,
    weekTitle: "泌尿道影像（二）膀胱、尿道與生殖",
    url: "大四上/獸醫臨床及影像診斷學/week14_泌尿道影像-膀胱尿道與生殖.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "10 參考資料（補充內容出處） 課程講義〈Urinary tract〉Ya-Jane Lee， p.75–146 。 Tsai S. Radiographic evaluation of the lower urinary tract. M"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 KEY POINTS 這章在講什麼 兔子與天竺鼠的 X 光 與 超音波 ：怎麼拍、正常長怎樣、草食動物消化道怎麼判讀、牙齒怎麼評估（4–5 個視角＋參考線），以及泌尿生殖道常見病（子宮腺癌、卵巢囊腫）用超音波較容易診斷"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "position",
    sectionName: "X 光擺位（ p.2–7 ）",
    keywords: "X 光擺位（ p.2–7 ） 兔子保定拍片要注意什麼？",
    snippet: "【是什麼】兔的腹背位（VD）擺位。【看什麼】仰躺，四肢拉開，胸骨與脊椎重疊。 來源：課程講義 p.7 讀書補充Note - 兔子保定拍片要注意什麼？ 脊椎骨折 ：兔子後肢力量很強、骨骼相對輕，掙扎時猛踢可能造成 腰椎骨折 （常在 L7 附近"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "thorax",
    sectionName: "兔子胸腔的判讀（ p.8–13 、 p.39–40 ）",
    keywords: "兔子胸腔的判讀（ p.8–13 、 p.39–40 ） 兔 VHS（ p.39–40 ） 兔子胸腔前方有一團軟組織，是胸腺還是胸腺瘤？",
    snippet: "【是什麼】兔子正常 X 光（側位與 VD）。【看什麼】胸腔小、腹腔大；腹部充滿含食物的消化道。 來源：課程講義 p.10 【是什麼】兔子正常側位（放大）。【看什麼】胸腔佔身體比例很小；腹部大量盲腸內容物。 來源：課程講義 p.11 【是什麼"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "abdomen",
    sectionName: "兔子腹部的判讀（ p.14–17 ）",
    keywords: "兔子腹部的判讀（ p.14–17 ） 消化系統（ p.14 ） 泌尿生殖系統（ p.17 ） 兔子腸胃停滯和腸阻塞在 X 光上怎麼分？ 為什麼兔子膀胱有結晶是正常的？什麼時候算異常？",
    snippet: "【是什麼】胃擴張指標（異常影像）。【看什麼】側位上：綠線＝胃壁與腹側腹壁的關係、藍線＝胃後壁與 L2 椎體的關係、紅線＝胃長與 L1 到髖關節距離比較、以及胃內氣體與液體的量。【所以呢】用這四項客觀判斷胃有沒有擴張。 來源：課程講義 p.1"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "uterus",
    sectionName: "子宮腫瘤：兔子宮腺癌（ p.18–19 、 p.44 ）",
    keywords: "子宮腫瘤：兔子宮腺癌（ p.18–19 、 p.44 ） 兔子宮腺癌的臨床與轉移",
    snippet: "【是什麼】兔子宮腺癌的手術照片。【看什麼】子宮上多個不規則腫塊。【所以呢】未結紮的老母兔非常常見，結紮是最好的預防。 來源：課程講義 p.19 讀書補充Note - 兔子宮腺癌的臨床與轉移 症狀 ： 血尿 （其實是子宮出血混在尿中，常被誤認"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "gp",
    sectionName: "天竺鼠的判讀（ p.20–21 ）",
    keywords: "天竺鼠的判讀（ p.20–21 ）",
    snippet: "【是什麼】天竺鼠正常側位與 VD。【看什麼】胸腔小、腹部充滿含食物的盲腸與腸道。 來源：課程講義 p.21 國考相關 病理 102-2#73 ：成長中的天竺鼠一直以來使用品牌處方飼料，近來發現一些不明原因的皮下出血，X 光檢查發現其骨骺板較"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "contrast",
    sectionName: "小型哺乳類的消化道造影（ p.22 ）",
    keywords: "小型哺乳類的消化道造影（ p.22 ） 兔子做消化道造影要注意什麼？",
    snippet: "讀書補充Note - 兔子做消化道造影要注意什麼？ 給藥途徑 ：用口服針筒或胃管 經口（PO） 給予鋇劑。 不要禁食 ：兔子與天竺鼠不能嘔吐、胃本來就不會排空，禁食反而增加腸胃停滯與肝脂肪化的風險。 懷疑穿孔或要手術 ：改用碘劑（水溶性，漏"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "dental",
    sectionName: "頭部與牙科攝影：適應症、中耳炎、視角、齒式、參考線（ p.23–38 ）",
    keywords: "頭部與牙科攝影：適應症、中耳炎、視角、齒式、參考線（ p.23–38 ） 適應症（ p.23 ） 中耳炎與 CT（ p.24–25 ） 擺位與視角（ p.26–28 ） 齒式（ p.29 ） 參考線（ p.30–38 ） 為什麼兔子和天竺鼠那麼容易有牙齒問題？",
    snippet: "【是什麼】兔中耳疾病的 CT 研究（88 例）。【看什麼】上：側位頭骨 X 光上 B–E 為 CT 切面位置；下：CT 橫切面，鼓泡與鼓室（A 正常、B、C 鼓室內有軟組織密度）。【所以呢】很多兔子中耳有病卻沒有症狀，迷你品種較多。 來源："
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "usg",
    sectionName: "兔與天竺鼠的超音波（ p.41–45 ）",
    keywords: "兔與天竺鼠的超音波（ p.41–45 ） 肝臟（ p.42–43 ） 泌尿生殖（ p.44 ） 天竺鼠（ p.45 ） 結論（ p.46 ） 天竺鼠卵巢囊腫：兩種囊腫、怎麼治療？",
    snippet: "【是什麼】兔肝葉扭轉：手術照片與超音波。【看什麼】左上：扭轉、暗紅色的肝葉；下：超音波上的肝臟；右：切除的壞死肝葉。 來源：課程講義 p.43 泌尿生殖（ p.44 ） 必考 膀胱結石可能干擾下方器官的影像（聲影）。 腎臟變小、表面不規則 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "10 考試方向（推測，期末考古尚未取得） 注意 以下依講義重點 推測 ，不是考古題；這部分的錄音下週才拿到，老師上課強調的地方之後再補。考試範圍以老師上課為準。 兔子正常 X 光：胸腔小、心臟被脂肪包圍（第 2–3 到 5–6 肋）、胸腺在"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "12 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（一）兔與天竺鼠",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-兔與天竺鼠.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "12 參考資料（補充內容出處） 課程講義〈Diagnostic image of exotic animals〉 p.1–46 （台大大動物與野生動物醫學研究室）。 Onuma M, et al. 2010（兔 VHS，講義 p.39–40"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 KEY POINTS 這章在講什麼 鳥類的影像學： X 光是最重要的第一線工具 ，怎麼拍（擺位、保定）、怎麼讀（心肝葫蘆形、氣囊、骨骼、消化道），以及常見病例（外傷、產蛋與難產、缺鈣、睪丸腫瘤、腺胃擴張）；造影劑在鳥身"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "radiography",
    sectionName: "鳥類 X 光：適應症、保定與擺位（ p.48–59 ）",
    keywords: "鳥類 X 光：適應症、保定與擺位（ p.48–59 ） 為什麼鳥拍 X 光幾乎都要鎮靜或麻醉？",
    snippet: "【是什麼】鳥的器官投影在 X 光上（A VD、B 側位，Beaufrère 2016）。【看什麼】彩色區塊標出心、肝、腺胃、肌胃、腸道、腎臟在兩個視角的位置。【所以呢】先在腦中有這張圖，才看得出哪裡多了或少了東西。 來源：課程講義 p.55"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "reading",
    sectionName: "鳥類 X 光的判讀順序（整理）",
    keywords: "鳥類 X 光的判讀順序（整理） 鳥類 X 光的正常判讀流程",
    snippet: "講義沒有列出完整的判讀流程；以下依老師上課的判讀順序＋一般鳥類影像學整理。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "trauma",
    sectionName: "病例判讀（一）外傷：肝臟移位與骨折（ p.62–71 ）",
    keywords: "病例判讀（一）外傷：肝臟移位與骨折（ p.62–71 ）",
    snippet: "【是什麼】同一隻鳥的側位，畫有測量線（講義未附說明）。【看什麼】腺胃區域畫了兩條線。【所以呢】推測是示範腺胃的測量（見 腺胃擴張 ）。 來源：課程講義 p.63 【是什麼】外傷病例側位：翅膀骨折，已裝外固定器（講義未附說明）。【看什麼】肱骨"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "grit",
    sectionName: "肌胃砂礫 vs 重金屬（ p.70 錄音）",
    keywords: "肌胃砂礫 vs 重金屬（ p.70 錄音） 鸚鵡重金屬中毒（鉛、鋅）的 X 光怎麼看？看不到金屬就能排除嗎？",
    snippet: "5 肌胃砂礫 vs 重金屬（ p.70 錄音） 老師上課說 不是吃肉的鳥（雜食、草食），我們常會在身體裡看到很多亮點，甚至看到花生殼之類的。這些都在 肌胃 裡——肌胃又叫 砂囊 ，有很厚的肌肉層，鳥會吃小石頭放在肚子裡，加上肌肉收縮與砂子摩"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "calcium",
    sectionName: "病例判讀（二）產蛋、髓質骨、缺鈣（ p.72–75 ）",
    keywords: "病例判讀（二）產蛋、髓質骨、缺鈣（ p.72–75 ） 你筆記問的「Hyper...」：髓質骨、多骨性骨質增生、缺鈣怎麼分？ 難產（蛋阻塞）時影像要看什麼？",
    snippet: "【是什麼】同一隻鳥側位。【看什麼】蛋佔據大半個體腔，內臟細節全部看不到；長骨均質變亮。【所以呢】蛋在體內超過 24 小時就要擔心難產（急診）。 來源：課程講義 p.73 【是什麼】鳥類的鈣代謝（產蛋母鳥）。【看什麼】左：產蛋雞肱骨橫切面——"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "contrast",
    sectionName: "造影劑在鳥身上的用途：把消化道標出來（ p.76–84 ）",
    keywords: "造影劑在鳥身上的用途：把消化道標出來（ p.76–84 ） 鳥類消化道造影怎麼做？和狗貓有什麼不同？",
    snippet: "【是什麼】病例 VD（造影前）。【看什麼】心肝葫蘆形消失、體腔中段整片軟組織。【所以呢】是心大、肝大還是腺胃大？平片分不出來。 來源：課程講義 p.78 【是什麼】同一隻鳥側位（造影前）。【看什麼】體腔腹側大片軟組織，內臟細節不清。 來源："
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "pdd",
    sectionName: "腺胃擴張症（Proventricular Dilatation Disease, PDD）與腺胃比值（ p.85–92 ）",
    keywords: "腺胃擴張症（Proventricular Dilatation Disease, PDD）與腺胃比值（ p.85–92 ） 腺胃比值的量法（ p.90–91 ） 診斷方法（ p.92 ）",
    snippet: "【是什麼】腺胃比值的量法。【看什麼】A 烏喙骨後方的胸骨背側緣、B 龍骨高度（2.06 cm）、C 腺胃長軸、D 從胸腰交界垂直 C 的線、E 腺胃高度（1.44 cm）。 來源：課程講義 p.90 【是什麼】腺胃比值的判讀。【看什麼】E／"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "usg",
    sectionName: "鳥類超音波：窗口、限制、心臟與生殖道（ p.93–98 ）",
    keywords: "鳥類超音波：窗口、限制、心臟與生殖道（ p.93–98 ） 為什麼圈養鸚鵡那麼多動脈粥狀硬化？哪些鳥特別容易？",
    snippet: "【是什麼】腹背方向的探頭擺放示意（ventral dorsal projection）。【看什麼】探頭放在胸骨後方、往頭側打，不同角度看到心臟（紅）與肝臟。 來源：課程講義 p.94 【是什麼】心臟超音波切面示意與影像。【看什麼】左：(a)"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "ct",
    sectionName: "電腦斷層（CT）與血管攝影（ p.99–101 ）",
    keywords: "電腦斷層（CT）與血管攝影（ p.99–101 ）",
    snippet: "【是什麼】CT 血管攝影動脈期。【看什麼】上行主動脈、左右肺動脈、頭臂動脈幹（左右）、腹主動脈各自顯影（藍色標示）。【所以呢】要能說出看得到哪幾條大血管。 來源：課程講義 p.100"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "11 考試方向（推測，期末考古尚未取得） 注意 以下依講義與老師上課（用病例問答方式帶判讀） 推測 ，不是考古題，考試範圍以老師上課為準。 看圖判讀 ：心肝葫蘆形、氣囊、擺位好壞（龍骨與脊椎重疊、鎖骨烏喙骨重疊）；外傷（肝臟移位＋同側骨折）"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "12 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（二）鳥類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-鳥類.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "13 參考資料（補充內容出處） 課程講義〈Diagnostic image of exotic animals〉 p.47–101 ，余品奐助理教授；上課錄音（2026-12-10，自動轉寫後整理）；你的 GoodNotes 手寫筆記。 B"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "abstract",
    sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要",
    snippet: "1 大方向與重點摘要 KEY POINTS 這章在講什麼 烏龜、蜥蜴、蛇的影像：為什麼爬蟲類的 X 光比較難拍、難讀； 為什麼要用水平光束 ；各類群的標準視角；常見病例（骨折、骨髓炎、代謝性骨病、蛋）；超音波與 CT 的應用。 為什麼重要 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "basics",
    sectionName: "爬蟲類 X 光的基本原則（ p.102–106 ）",
    keywords: "爬蟲類 X 光的基本原則（ p.102–106 ） 為什麼爬蟲類的 X 光品質比哺乳類差（ p.102 ） 水平光束與背腹位（ p.104 ） 沒有橫膈為什麼影響那麼大？爬蟲類怎麼呼吸？",
    snippet: "【是什麼】水平光束的設備。【看什麼】X 光管轉成水平方向、片匣直立放在動物側面。 來源：課程講義 p.104 【是什麼】紅耳龜身體姿勢與頸部四肢伸展對肺容積的 CT 研究（Mans 等）。【看什麼】A–E 不同的姿勢與膠帶固定方式（四肢收起"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "turtle",
    sectionName: "烏龜的三個視角（ p.107–117 ）",
    keywords: "烏龜的三個視角（ p.107–117 ） 背腹位（DV）（ p.107–111 ） 側位（水平光束）（ p.112–115 ） 頭尾位（水平光束）（ p.116–117 ） 烏龜三個視角各看什麼？",
    snippet: "【是什麼】烏龜背腹位（螢幕翻拍，講義未附說明）。【看什麼】上下兩張背腹位，可見龜殼、肺區、四肢骨骼。 來源：課程講義 p.108 【是什麼】烏龜背腹位（講義未附說明）。【看什麼】龜殼內的軟組織與四肢。 來源：課程講義 p.109 【是什麼】"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "lizard",
    sectionName: "蜥蜴、蛇與病例（ p.118–126 ）",
    keywords: "蜥蜴、蛇與病例（ p.118–126 ） 蜥蜴（ p.118–119 ） 蛇（ p.120–125 ） 病例（ p.126 ） 爬蟲類的蛋滯留（dystocia）影像要看什麼？",
    snippet: "【是什麼】蜥蜴側位。【看什麼】左：側位擺位；右上：側面解剖（主支氣管、胸腹膜腔、心包腔）；右下：側位 X 光。 來源：課程講義 p.119 蛇（ p.120–125 ） 必考 不建議盤捲的姿勢 拍攝。 可以 分好幾次曝光 （分段拍）。 強烈"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "bone",
    sectionName: "骨折癒合、骨髓炎、代謝性骨病、脊椎骨病（ p.127–133 ）",
    keywords: "骨折癒合、骨髓炎、代謝性骨病、脊椎骨病（ p.127–133 ） 骨折癒合（ p.127–129 ） 骨髓炎（ p.130–131 ） 代謝性骨病（metabolic bone disease, MBD）（ p.132 ） 脊椎骨病（spinal osteopathy）（ p.133 ） 爬蟲類代謝性骨病的原因與影像",
    snippet: "【是什麼】烏龜病例（講義未附說明）。【看什麼】左：背腹位與四肢局部；右下：CT。【所以呢】推測為四肢骨折或骨髓炎病例，CT 評估骨骼細節。 來源：課程講義 p.129 骨髓炎（ p.130–131 ） 必考 好發部位 X 光表現 蛇 脊椎 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "usg",
    sectionName: "超音波、消化道造影參考值與 CT（ p.134–139 ）",
    keywords: "超音波、消化道造影參考值與 CT（ p.134–139 ） 超音波（ p.134–136 ） 鬣蜥消化道造影參考值（ p.137 ） CT 判讀肝臟脂肪變性（ p.138 ） 結論（ p.139 ） 為什麼脂肪肝的 HU 會下降？",
    snippet: "【是什麼】烏龜超音波的窗口與解剖。【看什麼】左上：烏龜體腔解剖；其他：探頭放在頸部與前肢之間、後肢前方的位置。 來源：課程講義 p.135 【是什麼】老師團隊的研究：黃喉擬水龜的雌性生殖週期（X 光與超音波）。【看什麼】左上：食蛇龜排卵後 "
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "exam",
    sectionName: "考試方向（推測，期末考古尚未取得）",
    keywords: "考試方向（推測，期末考古尚未取得）",
    snippet: "7 考試方向（推測，期末考古尚未取得） 注意 以下依講義重點 推測 ，不是考古題；這部分的錄音下週才拿到，老師上課強調的地方之後再補。考試範圍以老師上課為準。 爬蟲類 X 光品質較差的五個原因。 為什麼側位用水平光束、為什麼 DV 優於 V"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "quiz",
    sectionName: "練習題 Practice Quiz",
    keywords: "練習題 Practice Quiz",
    snippet: "10 題，答案預設隱藏；先自己寫再點開核對。"
  },
  {
    subject: "獸醫臨床及影像診斷學",
    semester: "大四上",
    week: 15,
    weekTitle: "異寵影像（三）爬蟲類",
    url: "大四上/獸醫臨床及影像診斷學/week15_異寵影像-爬蟲類.html",
    section: "refs",
    sectionName: "參考資料（補充內容出處）",
    keywords: "參考資料（補充內容出處）",
    snippet: "9 參考資料（補充內容出處） 課程講義〈Diagnostic image of exotic animals〉 p.102–139 。 Mans C, et al. Effects of body position and extensio"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "abstract", sectionName: "怎麼用這一頁",
    keywords: "期中統整 單選題 考點地圖 自我測驗 學長姐整理",
    snippet: "復健期中統整：第 1–9 週單選題考點地圖與自我測驗入口。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "framework", sectionName: "兩條主線：癒合三期與復健四階段",
    keywords: "傷口癒合 發炎期 修補期 重建期 四階段 急性期 增生期 鞏固期 組織期 肌腱 韌帶 軟骨 骨痂 膠原 收縮 萎縮",
    snippet: "癒合三期、四階段框架與各組織固定和強度恢復數字一張表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "neuroloc", sectionName: "神經定位：UMN／LMN、反射節段、IVDD 分級",
    keywords: "UMN LMN C1-C5 C6-T2 T3-L3 L4-S3 雙引擎 膝反射 回縮反射 膀胱 交叉伸肌 皮肌反射 IVDD 分級 深層痛覺 脊髓軟化",
    snippet: "UMN／LMN 定位表（學長姐：挖空考）、反射節段、膀胱、IVDD 1–5 級。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "neurodz", sectionName: "神經科疾病：每病特有的一格",
    keywords: "A/A CCSM Wobbler IVDD ANNPE HNPE FCE 臂神經叢 馬尾 骨刺 浣熊犬麻痺 坐骨神經 前庭 DM SOD1 Kathmann PNF 神經抑制",
    snippet: "十二種神經疾病的特有復健項目、DM 分期與存活數字、PNF 與神經抑制。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "ortho", sectionName: "骨科：量表、UWTM 水位、各病動作禁忌",
    keywords: "跛足 0-5 UWTM 水位 浮力 骨折 三不一要 MSI hobble vest Velpeau 二頭肌腱 FHNO THR 前十字 TPLO 膝蓋骨 跟腱 截肢",
    snippet: "跛足量表、UWTM 9／15／62%、前後肢疾病固定方式與全程避免動作。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "modal1", sectionName: "儀器（一）：冰熱敷、超音波、電刺激",
    keywords: "冰敷 熱敷 72 48 超音波 1 MHz 3.3 MHz duty cycle 探頭 NMES TENS 1:1 1:4 禁忌",
    snippet: "冰熱敷時機與禁忌、超音波參數、NMES 與 TENS 比較。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "modal2", sectionName: "儀器（二）：震波、雷射、水療、PEMF",
    keywords: "ESWT 聚焦 放射 雷射 波長 Class 4 劑量 J/cm2 水療 浮力 靜水壓 UWTM 水溫 PEMF",
    snippet: "震波、雷射波長與劑量計算、水療四原理與 UWTM、PEMF 用法。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "contra", sectionName: "八種理療禁忌總表",
    keywords: "禁忌 冰敷 熱敷 超音波 電刺激 ESWT 雷射 UWTM PEMF 電針 腫瘤 生長板 起搏器 癲癇",
    snippet: "九種治療各自的特色禁忌一張表。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "pain", sectionName: "慢性疼痛：途徑、金字塔、量表、注射",
    keywords: "疼痛途徑 轉換 傳送 調變 感知 wind-up 金字塔 tramadol gabapentin amantadine NSAID COX-2 PGE2 Adequan Cartrophen Tin-117m COAST 5H2M",
    snippet: "疼痛四步驟、止痛劑金字塔劑量、DMOAD 與關節注射、量表縮寫。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "geri", sectionName: "老年犬：骨刺、OA、肌少症、運動、失智",
    keywords: "骨刺 spondylosis L7-S1 OA 肌少症 MCS C-MMT 老年運動 TUG CCDS selegiline",
    snippet: "骨刺、OA、肌少症、老年運動原則與行動評估、犬失智症。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "exam8", sectionName: "檢查評量與步態",
    keywords: "病史 運動後 發炎性 機械性 步態 trot 患肢 頭部 骨盆 跛行分數 膝蓋骨異位 分級 測力板 壓力走道 Ortolani 抽屜",
    snippet: "病程推方向、辨別患肢、跛行分數、膝蓋骨分級、步態儀器、觸診。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "acu", sectionName: "針灸、推拿與按摩",
    keywords: "針灸 局部 節段 中樞 得氣 門控 頂椎 寸 BL-23 GB-30 TH-14 電針 水針 推拿 按摩",
    snippet: "針灸三層效應、取穴、電針頻率波形、水針、推拿與按摩分類。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "intro", sectionName: "概論：分類、分工與認證",
    keywords: "三大領域 七種理療 運動目標 CCRP CCRT CCRV CCAT DACVSMR 動物醫事助理",
    snippet: "概論的分類、人醫獸醫分工與認證縮寫。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "conflict", sectionName: "講義互相矛盾的地方",
    keywords: "矛盾 48 72 MSI 33 45 離心 下坡 Ruffini Pacini 關節活動度",
    snippet: "各週講義說法不同的地方，作答前對照。"
  },
  {
    subject: "伴侶動物復健及物理治療學", semester: "大四上", week: null, weekTitle: "期中統整",
    url: "大四上/伴侶動物復健及物理治療學/期中統整.html",
    section: "numbers", sectionName: "數字速背",
    keywords: "數字 時間 百分比 參數",
    snippet: "時間、百分比、儀器參數三欄速背。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "abstract", sectionName: "重點與數值總表",
    keywords: "TPLO TPA D1 D2 SAW 鋸片 Rotation 旋轉距離 骨板 2.7 broad 規劃",
    snippet: "TPLO 規劃片數值一覽：TPA 30.5° 轉到 5°、鋸片 21 mm、轉 9.3 mm。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "why", sectionName: "為什麼要轉平台",
    keywords: "脛骨前推力 cranial tibial thrust 前十字韌帶 CCL 動態穩定",
    snippet: "前十字斷裂後的脛骨前推力，與 TPLO 把平台改平的原理。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "tpa", sectionName: "TPA 怎麼量、怎麼拍",
    keywords: "TPA 量法 功能軸 髁間隆起 距骨 平台線 拍片 90 度 股骨髁重疊",
    snippet: "功能軸與平台線的定位、拍片條件、Oreo 術前片。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "plan", sectionName: "Oreo 規劃片逐項看",
    keywords: "D1 D2 脛骨粗隆 TTW 10 mm 骨折 鋸片選擇 弦長 弧長 9.3",
    snippet: "依手術順序看規劃數字；旋轉距離公式與 D1／TTW 風險。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "interactive", sectionName: "互動示意：轉平台",
    keywords: "互動 示意 TPA 旋轉 鋸片半徑 滑桿",
    snippet: "可拖動的 TPLO 轉平台示意與旋轉距離計算。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "postop", sectionName: "術後片怎麼看",
    keywords: "術後 X 光 術後 TPA 螺絲 腓骨 粗隆 對位",
    snippet: "TPLO 術後片檢查清單。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "rehab", sectionName: "術後復健與追蹤",
    keywords: "TPLO 術後復健 UWTM 冰敷 PROM 髕韌帶增厚 ESWT NSAID",
    snippet: "TPLO 術後時間表、全程禁忌與髕韌帶增厚處理。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "confirm", sectionName: "需要跟主刀確認的地方",
    keywords: "側別 目標 TPA 半月板",
    snippet: "規劃與術後需要跟主刀確認的事。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：TPLO 規劃數值解讀",
    url: "上群/2026-11-11_專題-TPLO規劃數值解讀.html",
    section: "refs", sectionName: "資料來源",
    keywords: "Todd 2026 Kim 2022 Fujino 2020 參考文獻",
    snippet: "TPLO 規劃相關文獻。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "abstract", sectionName: "重點與檢查流程",
    keywords: "神經學檢查 病灶定位 UMN LMN 五步驟 意識 姿勢反應 脊髓反射 痛覺",
    snippet: "神經學檢查五步驟與定位的核心問題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "umnlmn", sectionName: "UMN 與 LMN",
    keywords: "UMN LMN 上運動神經元 下運動神經元 反射 肌張力 萎縮 膀胱 神經叢 示意圖",
    snippet: "UMN 是幹線、LMN 是最後一條電線；兩者的反射、張力、萎縮、步態、膀胱差異。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "exam", sectionName: "簡短檢查五步驟",
    keywords: "腦神經 姿勢反應 本體感覺 脊髓反射 深層痛覺 ataxia paresis 站姿",
    snippet: "每一步看什麼、異常代表什麼。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "interactive", sectionName: "互動：病灶定位",
    keywords: "C1-C5 C6-T2 T3-L3 L4-S1 S1-S3 Cd1-Cd5 雙引擎 前肢 後肢 UMN LMN 互動",
    snippet: "點選脊髓節段看前後肢是 UMN、LMN 或正常。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "reflex", sectionName: "脊髓反射",
    keywords: "膝反射 L4-6 股神經 回縮反射 C6-T2 L6-S2 坐骨神經 肛門反射 皮肌反射 交叉伸肌反射",
    snippet: "各脊髓反射的節段與神經、交叉伸肌與皮肌反射。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "clinical", sectionName: "臨床串連",
    keywords: "深層痛覺 預後 IVDD Schiff-Sherrington 浣熊犬麻痺",
    snippet: "深層痛覺是預後、Schiff-Sherrington、周邊神經病不照此表。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "quiz", sectionName: "練習題",
    keywords: "練習題 UMN LMN 膀胱 深層痛覺 姿勢反應",
    snippet: "6 題神經學檢查與定位題。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：簡短神經學檢查與病灶定位",
    url: "上群/2026-11-11_專題-簡短神經學檢查與病灶定位.html",
    section: "refs", sectionName: "資料來源與圖示說明",
    keywords: "Repac BSAVA 神經學 參考",
    snippet: "資料來源與自繪圖說明。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "abstract", sectionName: "這頁是什麼",
    keywords: "B06 共筆 學長姐共筆 109 學年 葉光勝 對照 豬病",
    snippet: "109 學年豬病學共筆與本學期期末講義的對照與補充。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "exam", sectionName: "109 學年考試資訊",
    keywords: "考試資訊 題型 期中考檢討 期末 選擇 簡答 問答",
    snippet: "共筆記錄的 109 學年期中考題目檢討與期末題型。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "w9", sectionName: "細菌性疾病III",
    keywords: "鉤端螺旋體 血清型 Bratislava Canicola Icterohaemorrhagiae Hardjo 保毒",
    snippet: "鉤端螺旋體其他血清型與保毒動物。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "w10", sectionName: "細菌性疾病IV",
    keywords: "豬鏈球菌 睪丸炎 布氏桿菌 鑑別 開腦",
    snippet: "豬鏈球菌不造成睪丸炎；剖檢要開腦。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "w11", sectionName: "豬隻生產醫學",
    keywords: "生物安全 腳踏消毒槽 冷凍疫苗 蒼蠅 沙門氏菌 隔離區 離乳 垂直傳播 水簾 光照",
    snippet: "生物安全實務、離乳與垂直傳播、水簾豬舍。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "w14", sectionName: "營養與其他原因疾病",
    keywords: "胃潰瘍 cimetidine ranitidine famotidine omeprazole melatonin 刻板行為 10% 5% 缺鐵 transferrin phytase coumarin 維生素K 夜盲",
    snippet: "胃潰瘍藥物、刻板行為警戒值、缺鐵與角化不全、維生素補充。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "w15", sectionName: "寄生蟲黴菌與黴菌毒素",
    keywords: "球蟲 分娩架 環境 toltrazuril 20 mg/kg 弓蟲 冷凍 疥癬 rubbing index 搔癢指數 RI SPF 腎蟲 一胎淘汰 乳斑",
    snippet: "球蟲環境來源、弓蟲管理、疥癬搔癢指數、腎蟲防治。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "repro", sectionName: "生殖系統疾病（1231）",
    keywords: "生殖 發情 動情週期 114 天 配種 人工授精 分娩 誘導分娩 PGF2α oxytocin 難產 azaperone 母豬淘汰 WEI 公豬 精液",
    snippet: "本學期無講義：發情與配種、分娩與難產、母豬生產力與淘汰、公豬。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "slaughter", sectionName: "豬隻屠宰衛生（0107）",
    keywords: "屠宰衛生 HACCP 重要管制點 CCP 燙毛 屠體採樣 jowl belly ham peptone 沙門氏菌 彎曲桿菌 Yersinia STEC LA-MRSA",
    snippet: "本學期無講義：屠宰流程、HACCP 七大原則、屠體微生物採樣、食因性病原。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "B06 共筆補充",
    url: "大四上/豬病學/B06共筆補充.html",
    section: "diff", sectionName: "共筆與講義不同的地方",
    keywords: "差異 初乳 100 ml 30 週齡 公豬 toltrazuril 弓蟲 63°C 燙毛溫度",
    snippet: "共筆與講義說法不同之處，考試照講義。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "abstract", sectionName: "這頁是什麼",
    keywords: "110 學年 學長姐筆記 期末 對照 豬病",
    snippet: "110 學年豬病學學長姐期末筆記與本學期講義、B06 共筆的對照與補充。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "w9", sectionName: "細菌性疾病III",
    keywords: "豬赤痢 梭菌 下痢 年齡 鉤端螺旋體 疫苗",
    snippet: "小豬下痢想梭菌、大豬黏液血便想赤痢；鉤端疫苗的不同說法。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "w10", sectionName: "細菌性疾病IV",
    keywords: "增生性腸病 Lawsonia 減毒活毒疫苗 台灣",
    snippet: "增生性腸病口服減毒疫苗在台灣較少用（2021 年筆記）。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "w11", sectionName: "豬隻生產醫學",
    keywords: "寄養 cross-fostering 優碘 氣味",
    snippet: "寄養時在養母與仔豬身上噴優碘遮蓋氣味。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "w14", sectionName: "營養與其他原因疾病",
    keywords: "磨蹭 欄杆 疥癬 胃潰瘍 分娩後母豬 瘢痕 嘔吐",
    snippet: "磨欄杆表示很癢要想疥癬；分娩後母豬好發胃潰瘍，瘢痕狹窄造成嘔吐。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "w15", sectionName: "寄生蟲黴菌與黴菌毒素",
    keywords: "Isospora almaataensis neyrai 殺蟎劑 lindane malathion 腎蟲 3 個月 9–12 個月",
    snippet: "其他 Isospora 種名、殺蟎劑舊說法、腎蟲 3 個月與 9–12 個月的區別。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "repro", sectionName: "生殖：B06 沒寫的部分",
    keywords: "難產 原因比例 子宮無力 胎衣滯留 oxytocin 子宮脫出 卵巢動脈 誘導分娩 女豬 淘汰 公豬 隔離",
    snippet: "難產原因比例、胎衣滯留 oxytocin 20 IU、誘導分娩、女豬淘汰順序。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "slaughter", sectionName: "屠宰衛生：B06 沒寫的部分",
    keywords: "沙門氏菌 Derby Anatum Typhimurium Choleraesuis fluoroquinolone 彎曲桿菌 LA-MRSA 畜牧法",
    snippet: "台灣屠體沙門氏菌血清型、FQ 抗藥、LA-MRSA 與法規背景。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "ddn", sectionName: "豬病學動動腦（110 學年教案）",
    keywords: "動動腦 教案 發紺 cyanosis 鑑別 肺炎型態 間質性肺炎 橡膠 ONPG citrate 敗血性沙門氏菌",
    snippet: "110 學年動動腦教案：發紺鑑別、肺炎型態表與案例推測。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "110 學年筆記補充",
    url: "大四上/豬病學/110學年筆記補充.html",
    section: "diff", sectionName: "筆記與講義不同的地方",
    keywords: "差異 鉤端疫苗 腎蟲成熟 疥癬用藥 淘汰原因",
    snippet: "110 學年筆記和講義、B06 共筆說法不同的地方。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "期末模擬考 模擬卷 題型 配分 單選 問答 評分重點",
    snippet: "兩份 100 分模擬卷，照 108、111 學年考古題型。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "amcq", sectionName: "模擬卷 A：單選 30 題",
    keywords: "模擬考 單選 黴漿菌 梭菌 鉤端 豬赤痢 增生性腸病 鏈球菌 離乳 胃潰瘍 球蟲 弓蟲 黴菌毒素",
    snippet: "卷 A 單選 30 題，每個選項附對錯原因。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "aessay", sectionName: "模擬卷 A：問答 4 題",
    keywords: "問答 胃潰瘍 危險因子 球蟲 診斷 離乳 壓力 豬赤痢 增生性腸病 比較",
    snippet: "胃潰瘍危險因子、球蟲診斷、離乳壓力、豬赤痢與增生性腸病比較。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "bmcq", sectionName: "模擬卷 B：單選 30 題",
    keywords: "模擬考 單選 M. hyorhinis 破傷風 肉毒 Lawsonia 鍍銀 教槽料 寄養 維生素E 碘 蛔蟲 疥癬 DON 麥角",
    snippet: "卷 B 單選 30 題，每個選項附對錯原因。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "bessay", sectionName: "模擬卷 B：問答 4 題",
    keywords: "問答 咬尾 生物安全 MPS penicillin 鉤端螺旋體 公共衛生",
    snippet: "咬尾、生物安全六大要點、MPS 特性、鉤端螺旋體病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "map", sectionName: "題號與筆記對照",
    keywords: "題號 對照 講義 筆記",
    snippet: "每題對應的筆記章節。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "gaps", sectionName: "考古沒考過的重點",
    keywords: "考古沒考過 重點 漏洞 梭菌 鉤端 豬赤痢 增生性腸病 鏈球菌 人畜共通 離乳 佝僂病 骨軟化症 缺鐵 弓蟲 赭麴毒素",
    snippet: "逐節比對期末講義與 108、111 學年考古，列出考古沒出過的 21 個重點。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "cmcq", sectionName: "模擬卷 C：單選 30 題",
    keywords: "模擬卷 C 單選 type A no blood α 毒素 Pomona MAT 耐氧厭氧 tiamulin NE 莢膜多醣 耳聾 飲水量 3 倍能量 光照 換欄 咬外陰 咬仔 缺鐵 iron dextran 佝僂病 核黃素 弓蟲抗體 pyrimethamine 腎蟲 蛔蟲 10–15 天 ochratoxin",
    snippet: "針對考古沒考過的重點出的 30 題單選。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末模擬考",
    url: "大四上/豬病學/期末模擬考.html",
    section: "cessay", sectionName: "模擬卷 C：問答 4 題",
    keywords: "問答 梭菌腸炎比較 類毒素 豬鏈球菌 人畜共通 弓蟲 防治 缺鐵性貧血",
    snippet: "梭菌三型腸炎、豬鏈球菌公衛、弓蟲防治、仔豬缺鐵性貧血。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/豬病學/期末專題.html",
    section: "abstract", sectionName: "這頁怎麼用",
    keywords: "期末專題 跨章節 讀書補充Note 索引",
    snippet: "豬病學期末跨章節概念整理與各週讀書補充Note 索引。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/豬病學/期末專題.html",
    section: "mycotoxin", sectionName: "黴菌毒素與產毒黴菌",
    keywords: "黴菌毒素 mycotoxin 黃麴毒素 aflatoxin Aspergillus flavus 赭麴毒素 ochratoxin citrinin Penicillium 麥角 ergot Claviceps purpurea 菌核 sclerotium DON 嘔吐毒素 T-2 DAS trichothecenes zearalenone F-2 Fusarium fumonisin 肝 腎 壞疽 無乳 動情素 黴菌病 錢癬",
    snippet: "四個屬、八種毒素：黴菌、毒素、標的器官、豬的表現總表，症狀反查與考古國考。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末專題",
    url: "大四上/豬病學/期末專題.html",
    section: "notes", sectionName: "各週讀書補充Note 索引",
    keywords: "讀書補充Note 索引 黃框",
    snippet: "第 9–15 週筆記裡的讀書補充Note 列表。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/豬病學/期末讀書地圖.html",
    section: "abstract", sectionName: "大方向：這 5 份在講什麼",
    keywords: "讀書地圖 讀書方法 期末範圍 骨架 6 格 管理 傳染病 營養毒素",
    snippet: "期末 5 份講義的三層與三個貫穿觀念。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/豬病學/期末讀書地圖.html",
    section: "map", sectionName: "讀書地圖",
    keywords: "互動地圖 白板 故事線 胃潰瘍鏈 下痢鑑別 黴漿菌 人畜共通 自我測驗模式",
    snippet: "42 張卡片、7 條故事線的互動白板。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/豬病學/期末讀書地圖.html",
    section: "order", sectionName: "讀書順序",
    keywords: "讀書順序 區塊 管理地基 行為 胃潰瘍 腸道 呼吸道 寄生蟲",
    snippet: "六個區塊的讀書順序。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/豬病學/期末讀書地圖.html",
    section: "method", sectionName: "每一份怎麼讀",
    keywords: "讀書方法 主動回想 問答骨架 病例句子",
    snippet: "五個步驟與每天的節奏。"
  },
  {
    subject: "豬病學", semester: "大四上", week: null, weekTitle: "期末讀書地圖",
    url: "大四上/豬病學/期末讀書地圖.html",
    section: "final", sectionName: "考前怎麼收尾",
    keywords: "考前 收尾 期末考古 模擬考 統整 B06",
    snippet: "考前用考古、模擬考、統整收尾。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "abstract", sectionName: "怎麼用這頁",
    keywords: "怎麼用這頁 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "KEY POINTS 期末範圍 5 份講義： 細菌 III （黴漿菌、梭菌、鉤端、豬赤痢）、 細菌 IV （增生性腸病、鏈球菌、其他細菌）、 生產醫學 、 營養…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "master", sectionName: "一頁總表",
    keywords: "一頁總表 期末範圍一頁總表 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "@media(min-width:1040px){.pagewrap{max-width:none}.pagebody{max-width:none}} 疾病 …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "myco", sectionName: "四種黴漿菌",
    keywords: "四種黴漿菌 四種豬黴漿菌：一菌一系統 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "菌種 標的 病 好發 國考常見說法 M. hyopneumoniae 呼吸道纖毛 黴漿菌性肺炎；合併他菌＝地方性肺炎 所有年齡 梅干色前腹側病變、penicil…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "clos", sectionName: "梭菌對照",
    keywords: "梭菌對照 豬的梭菌對照 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "菌 群 病 日齡／對象 腸段或部位 毒素 關鍵字 C. perfringens type C 腸道 出血性壞死性腸炎 約 3 日齡 空腸（可到盲腸近端結腸） β…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "diarrhea", sectionName: "下痢鑑別",
    keywords: "下痢鑑別 下痢鑑別：用日齡與腸段分（期中＋期末） 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "日齡 病 腸段 糞便 關鍵病變 範圍 0–3 日 C. perfringens type C 空腸 血便 出血壞死、腸壁氣泡 期末 W9 0–7 日 C. pe…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "zoonosis", sectionName: "人畜共通",
    keywords: "人畜共通 期末範圍的人畜共通（講義有寫） 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "病原 人的感染途徑 人的表現 來源頁 Leptospira 黏膜或皮膚傷口接觸感染豬尿（養豬、屠宰） 發燒、結膜充血、肌痛；5–10% 黃疸腎衰竭（Weil's…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "mycotox", sectionName: "黴菌毒素與寄生蟲",
    keywords: "黴菌毒素與寄生蟲 黴菌毒素與寄生蟲比較 黴菌毒素 寄生蟲生活史比較 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "黴菌毒素 毒素 產生菌 標的 豬的表現 國考關鍵字 黃麴毒素 B1 A. flavus 、 A. parasiticus 肝 肝壞死、膽管增生、纖維化；免疫抑制…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "numbers", sectionName: "數字速背",
    keywords: "數字速背 數字速背（一律照講義） 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "主題 數字 週 MPS 感染率 30–90%；台灣豬群 25–93%、屠宰場 20–80% W9 type C 好發 約 3 日齡；母豬類毒素在配種或懷孕中期，…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末統整（跨講義對照表）",
    url: "大四上/豬病學/期末統整.html",
    section: "names", sectionName: "病原名稱字義",
    keywords: "病原名稱字義 病原名稱字義：用拆字記學名（補充） 期末統整 總表 對照表 黴漿菌 梭菌 下痢鑑別 日齡 腸段 人畜共通 黴菌毒素 寄生蟲 生活史 數字速背 字義 學名 hyopneumoniae hyorhinis hyosynoviae Clostridium Lawsonia Brachyspira Streptococcus suis Cystoisospora Stephanurus Ascaris zearalenone",
    snippet: "學名 字根 → 字義 對應特徵 Mycoplasma myco-（菌）＋ plasma（成形之物） 沒有細胞壁、形狀不固定 hyopneumoniae ／ hy…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "abstract", sectionName: "總覽與出題特色",
    keywords: "總覽與出題特色 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "KEY POINTS 兩場都是葉光勝老師出題： 單選 30 題 × 2 分＝60 分＋問答 40 分 ；題目多為中英對照，選擇題常附照片（陰戶腫大、腸黏膜腺瘤樣…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "y111", sectionName: "111 學年選擇題",
    keywords: "111 學年選擇題 111 學年期末考：選擇題（60 分） 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "展開原卷照片（6 頁） 第 1 頁 第 2 頁 第 3 頁 第 4 頁 第 5 頁 第 6 頁 111 學年 Q1（單選，2 分） 豬隻的疥癬（sarcopti…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "y111e", sectionName: "111 學年問答題",
    keywords: "111 學年問答題 111 學年期末考：問答題（40 分） 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "111 學年 問答 1（手寫） 豬隻胃潰瘍（胃食道區潰瘍）的危險因子可區分為 nutrition、housing/management 以及 other 三大成…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "y108", sectionName: "108 學年選擇題",
    keywords: "108 學年選擇題 108 學年期末考：選擇題（60 分） 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "展開原卷照片（5 頁） 第 1 頁 第 2 頁 第 3 頁 第 4 頁 第 5 頁 資訊 108 學年卷上的手寫答案是學長姐寫的，不是官方答案；本頁逐題依講義核…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "y108e", sectionName: "108 學年問答題",
    keywords: "108 學年問答題 108 學年期末考：問答題（40 分） 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "108 學年 問答 1（手寫） 請說明造成豬隻胃潰瘍（胃食道區潰瘍）的危險因子（risk factors）有哪些？（10 分） 答題骨架（非官方） 108 學年…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "other", sectionName: "其他年份片段",
    keywords: "其他年份片段 其他年份片段（年份不明） 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "108 學年檔案最後三頁是學長姐整理的「光勝考古」參考答案與其他年份考卷截圖拼貼，年份不明，題目多和上面兩場相同： 選擇：食因性肝病缺 Vit E／硒 ；過多植…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 16, weekTitle: "期末考古（108、111 學年）",
    url: "大四上/豬病學/期末考古.html",
    section: "repeat", sectionName: "重複考點表",
    keywords: "重複考點表 108 與 111 學年重複考點 期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬",
    snippet: "考點 111 學年 108 學年 疥癬刮取部位：內耳表面 Q1 Q1 陰戶腫大 → zearalenone Q2 Q2 球蟲發病日齡 7–14 日 Q3 Q3 …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "KEY POINTS 這份講義在講什麼 葉光勝老師細菌性疾病第三份，四個主題（p.2）： 黴漿菌疾病（Mycoplasmal diseases） 、 梭菌感染（…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "myco", sectionName: "黴漿菌是什麼",
    keywords: "黴漿菌是什麼 黴漿菌是什麼：沒有細胞壁的細菌 黴漿菌的特性 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "先搞懂「沒有細胞壁」，後面的藥物選擇和病變都從這裡推得出來。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "mps", sectionName: "豬黴漿菌肺炎 MPS",
    keywords: "豬黴漿菌肺炎 MPS 豬黴漿菌肺炎（Mycoplasmal Pneumonia of Swine, MPS） 病原與名稱 疾病特性 致病機制：黏在纖毛上 臨床症狀 病變 預防 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "傳統上俗稱「豬氣喘病」：不太會死，但整群慢慢咳、慢慢長，是經濟損失型的病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "mycoother", sectionName: "其他三種黴漿菌",
    keywords: "其他三種黴漿菌 其他三種黴漿菌： M. hyorhinis 、 M. hyosynoviae 、 M. suis M. hyorhinis （豬鼻黴漿菌） M. hyosynoviae （豬滑液黴漿菌） M. suis （豬黴漿菌，舊名附紅血球體） 四種黴漿菌一張表 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "名字就是病變位置：rhinis（鼻）→ 漿膜，synoviae（滑液）→ 關節，suis 則黏在紅血球上。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "clos", sectionName: "梭菌總論與毒素",
    keywords: "梭菌總論與毒素 梭菌總論：分類與 C. perfringens 四種毒素 病原 依致病方式分三群 C. perfringens （產氣莢膜芽孢梭菌）的四種毒素 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "梭菌依「怎麼傷人」分三群：腸道毒素型、神經毒素型、組織毒素型。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "cpc", sectionName: "C. perfringens type C",
    keywords: "C. perfringens type C C. perfringens type C：新生仔豬出血性壞死性腸炎 病原與流行病學 致病機制 臨床症狀與病變 預防 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "3 日齡仔豬、血便、整窩死亡：這是梭菌在豬最經典的考點。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "cpa", sectionName: "type A 與 C. difficile",
    keywords: "type A 與 C. difficile C. perfringens type A 腸炎與 C. difficile C. perfringens type A C. difficile （困難梭菌） 三種梭菌腸炎對照 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "同樣是第一週的仔豬下痢，但沒有血、很少死； C. difficile 則是大腸與結腸繫膜水腫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "histo", sectionName: "組織毒性梭菌",
    keywords: "組織毒性梭菌 組織毒性梭菌：惡性水腫、肌壞死、猝死 蜂窩組織炎與氣性壞疽 C. septicum ：惡性水腫 C. perfringens type A：肌壞死 C. novyi ：猝死與巧克力樣氣泡肝 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "傷口進去、在肌肉裡產氣產毒； C. novyi 則是大豬、母豬一夜猝死。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "neuro", sectionName: "破傷風與肉毒",
    keywords: "破傷風與肉毒 神經毒素型梭菌：破傷風與肉毒中毒 破傷風（Tetanus） 肉毒中毒（Botulism） 豬的梭菌一張表 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "破傷風是「關不掉的收縮」，肉毒是「打不開的收縮」；豬幾乎不得肉毒。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "lepto", sectionName: "鉤端螺旋體病",
    keywords: "鉤端螺旋體病 鉤端螺旋體病（Leptospirosis） 疾病概要 病原 公共衛生 流行病學：豬是 Pomona 的維持宿主 致病機制 臨床症狀 診斷 預防、控制與治療 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "在豬主要是繁殖問題；菌住在腎臟、從尿液出來，所以也是養豬人和屠宰人員的職業病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "sd", sectionName: "豬赤痢",
    keywords: "豬赤痢 豬赤痢（Swine Dysentery, SD） 概要 病原： Brachyspira hyodysenteriae 公共衛生 流行病學與致病機制 臨床症狀 病變 治療與預防 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "生長肥育豬的黏液血便，病變只在大腸；病原是會溶血的螺旋體，不感染人。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 9, weekTitle: "細菌性疾病 III（黴漿菌、梭菌、鉤端螺旋體、豬赤痢）",
    url: "大四上/豬病學/week09_細菌性疾病III.html",
    section: "exam", sectionName: "國考考點整理",
    keywords: "國考考點整理 講義附的國考題考點 依講義推測的問答題方向 推測 黴漿菌 Mycoplasma hyopneumoniae 豬黴漿菌肺炎 MPS 地方性肺炎 enzootic pneumonia 氣喘病 P97 纖毛 M. hyorhinis 多發性漿膜炎 M. hyosynoviae 關節炎 M. suis 附紅血球體 Eperythrozoon 貧血 oxytetracycline 梭菌 Clostridium perfringens type A type C beta toxin 出血性壞死性腸炎 C. difficile 結腸繫膜水腫 C. septicum 惡性水腫 C. novyi aerochocolate liver 猝死 C. chauvoei 黑腿病 氣腫疽 破傷風 C. tetani 鼓槌狀 肉毒 鉤端螺旋體 Leptospira pomona 流產 腎臟 MAT 顯微凝集試驗 Weil's disease streptomycin 豬赤痢 Swine dysentery Brachyspira hyodysenteriae 黏液出血性大腸炎 β溶血 tiamulin",
    snippet: "講義每個主題最後附的國考題（共 37 題有題庫可查），這裡只列「考什麼、答案是什麼」；完整題目、逐選項詳解與練習在期末國考頁。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "KEY POINTS 這份講義在講什麼 葉光勝老師細菌性疾病第四份，三個主題（p.3）： 增生性腸病（Proliferative enteropathies, …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "pe", sectionName: "增生性腸病：病原與流行病學",
    keywords: "增生性腸病：病原與流行病學 增生性腸病（Proliferative Enteropathies, PE）：病原與流行病學 定義與五個名稱 病原： Lawsonia intracellularis 公共衛生與流行病學 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "一個病原、五種名稱、共同的病變：腸黏膜變厚。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "pelesion", sectionName: "致病機制與病變",
    keywords: "致病機制與病變 增生性腸病：致病機制與病變 致病機制 慢性增生性腸病（PIA） 局部性迴腸炎（Regional ileitis） 壞死性腸炎與急性出血型（PHE） 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "被感染的腺窩細胞停在「不成熟、一直分裂」的狀態，黏膜就越長越厚。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "petx", sectionName: "治療與預防",
    keywords: "治療與預防 增生性腸病：治療與預防 治療 疫苗 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "治療 必考 首選 tiamulin（120 ppm）或 tylosin（100 ppm），連續 14 天 （p.27）。 給藥途徑： 水溶性製劑飲水（PO）、飼…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "strep", sectionName: "豬鏈球菌：病原與人畜共通",
    keywords: "豬鏈球菌：病原與人畜共通 豬鏈球菌（ Streptococcus suis ）：病原、公共衛生與流行病學 重要性 鏈球菌屬與 S. suis 的特性 公共衛生 流行病學 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "豬最重要的鏈球菌，也是會讓人腦膜炎、耳聾的職業病。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "strepcl", sectionName: "豬鏈球菌：臨床、病變、治療",
    keywords: "豬鏈球菌：臨床、病變、治療 豬鏈球菌：臨床、病變、致病機制與治療 臨床症狀 病變 致病機制與毒力因子 治療與預防 Streptococcus zooepidemicus 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "保育豬突然高燒、划水、角弓反張，剖開腦底一層黃白色膿：先想 S. suis 。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "asuis", sectionName: "Actinobaculum suis",
    keywords: "Actinobaculum suis Actinobaculum suis （豬放線桿菌）：母豬膀胱炎與腎盂腎炎 病原 流行病學與致病 臨床、病變、診斷 預防與控制 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "公豬包皮憩室帶菌，配種後 1–3 週母豬出現血尿、膿尿。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "melio", sectionName: "類鼻疽",
    keywords: "類鼻疽 類鼻疽（Melioidosis）： Burkholderia pseudomallei 病原與分布 流行病學與致病 臨床、病變、診斷 預防與控制 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "熱帶土壤與水裡的菌；豬多半沒症狀，屠宰時才發現一顆顆膿瘍，處理的人反而危險。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "campy", sectionName: "彎曲桿菌",
    keywords: "彎曲桿菌 彎曲桿菌（ Campylobacter spp.） 病原 在豬與公共衛生的角色 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "在豬是常在菌；重要性在於它是人類細菌性食媒腸胃炎的主因之一。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "enterokleb", sectionName: "腸球菌與克雷伯菌",
    keywords: "腸球菌與克雷伯菌 腸球菌（ Enterococcus ）與肺炎克雷伯菌（ Klebsiella pneumoniae ） 腸球菌：仔豬黏附型下痢 肺炎克雷伯菌：哺乳仔豬敗血症 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "腸球菌：仔豬黏附型下痢 理解 革蘭氏陽性球菌 ，正常腸道共生菌，也會是伺機性病原（p.93）。 常見 E. durans 、 E. villorum 、 E. …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "yersinia", sectionName: "耶氏菌",
    keywords: "耶氏菌 耶氏菌（ Yersinia spp.） 病原與宿主 公共衛生 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "豬多半沒症狀，卻是人類耶氏菌症的主要來源；能在冰箱溫度生長。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 10, weekTitle: "細菌性疾病 IV（增生性腸病、鏈球菌、其他細菌）",
    url: "大四上/豬病學/week10_細菌性疾病IV.html",
    section: "exam", sectionName: "國考考點整理",
    keywords: "國考考點整理 講義附的國考題考點 依講義推測的問答題方向 推測 增生性腸病 增殖性腸病 Proliferative enteropathy PE 迴腸炎 ileitis PHE 增生性出血性腸病 PIA 豬腸道腺瘤病 壞死性腸炎 局部性迴腸炎 regional ileitis hose pipe gut Lawsonia intracellularis 絕對細胞內寄生 Warthin-Starry tiamulin tylosin 活毒疫苗 鏈球菌 Streptococcus suis 豬鏈球菌 血清型2 莢膜多醣 化膿性腦膜炎 多發性漿膜炎 心內膜炎 suilysin MRP EF 人畜共通 耳聾 penicillin Lancefield S. zooepidemicus Actinobaculum suis Eubacterium suis 膀胱炎 腎盂腎炎 包皮憩室 類鼻疽 melioidosis Burkholderia pseudomallei Whitmore 彎曲桿菌 Campylobacter coli 腸球菌 Enterococcus 克雷伯菌 Klebsiella pneumoniae 耶氏菌 Yersinia enterocolitica 嗜冷 未熟豬肉",
    snippet: "講義在增生性腸病與鏈球菌最後各附 10 題國考題，這裡只列考點與答案；完整題目、逐選項詳解與練習在期末國考頁。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "KEY POINTS 這份講義在講什麼 豬隻生產醫學（swine production medicine） ：結合 獸醫疾病診斷技術、營養學、經濟學、人事管理、…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "intro", sectionName: "養豬現況與豬隻類型",
    keywords: "養豬現況與豬隻類型 台灣養豬現況與豬隻類型分類 台灣養豬現況與未來 豬隻類型分類 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "台灣養豬現況與未來 理解 現況（p.2） 內需產業 飼料需仰賴進口 飼養密度高，防疫與疾病管控問題多 生產成本高 人力及畜舍問題 未來發展（p.3） 種豬科技育…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "suckling", sectionName: "哺乳期管理",
    keywords: "哺乳期管理 哺乳期仔豬的管理：初乳、寄養、教槽料 初乳攝取 寄養（Cross fostering） 教槽料（Creep feeding） 液態飼料與其他促進採食的策略 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "吃到初乳、搶得到乳頭、提早認識固體飼料：哺乳期做好，離乳才不會垮。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "weaning", sectionName: "離乳",
    keywords: "離乳 離乳（Weaning）：日齡規範、壓力來源與 growth check 離乳日齡 離乳的四類壓力 離乳後生長停滯（Postweaning growth check） 離乳後行為 離乳體重的重要性 離乳料（Starter diet） 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "離乳是仔豬一生中壓力最集中的時刻：吃的、住的、同伴、交通，全部一次換掉。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "nursery", sectionName: "離乳後採食與飲水",
    keywords: "離乳後採食與飲水 離乳後的營養管理與飲水 讓豬想吃飼料 飼槽管理 飲水：先喝才會吃 結論 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "離乳後要「鼓勵吃」而不是「限制吃」；而且先讓牠喝水，牠才會吃。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "finisher", sectionName: "肥育豬的管理",
    keywords: "肥育豬的管理 肥育豬的管理（Management of Growing-Finishing Pigs） 目標與影響因素 豬的生長概念 有效環境溫度與空氣品質 群體大小、空間與移動 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "肥育期的目標是有效率地長瘦肉：吃得夠、吃得均衡、住得舒服。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "biosec", sectionName: "生物安全",
    keywords: "生物安全 生物安全（Biosecurity）六大要點 原則 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "預防勝於治療：環境衛生與隔離做好，就能少治療、少用藥。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "env", sectionName: "提供良好生長環境",
    keywords: "提供良好生長環境 提供豬隻良好生長環境 總原則 豬舍 溫度：看豬怎麼躺 台灣豬隻所需之適溫範圍與危害溫度 提供充足空間 種母豬的空間 適當的光照 減少緊迫與恐懼 種公豬的社交需求 減少混欄打鬥 換欄前的準備 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "生理不舒服與心理壓力會互相影響，最後都反映在生長、繁殖與免疫力上。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "numbers", sectionName: "數字速背",
    keywords: "數字速背 數字速背（一律照講義） 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "項目 數字 頁 哺乳豬 出生–28 日齡、6 kg 以下 p.7 保育豬 離乳–56 日齡、6–20 kg p.7 肉豬前期／後期 –130 日齡、20–60 …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 11, weekTitle: "豬隻生產醫學（哺乳保育、離乳、肥育、生物安全、生長環境）",
    url: "大四上/豬病學/week11_豬隻生產醫學.html",
    section: "exam", sectionName: "相關國考題與問答方向",
    keywords: "相關國考題與問答方向 依講義與考古推測的問答題方向 推測 豬隻生產醫學 swine production medicine 哺乳豬 保育豬 肉豬 生長豬 肥育豬 女豬 gilt 乾母豬 初乳 colostrum 寄養 cross fostering 教槽料 creep feeding 液態飼料 發酵液態飼料 離乳 weaning 21天 28天 postweaning growth check 代謝能 ME 分批離乳 split weaning 離乳料 starter diet spray-dried plasma 少量多次 飲水器 nipple drinker 瘦肉生長 飼料換肉率 有效環境溫度 群飼 飼養密度 生物安全 biosecurity 消毒 隔離 剪齒 剪尾 去勢 友善飼養 水簾式豬舍 負壓 適溫範圍 飼養面積 光照 緊迫 cortisol 混欄 換欄",
    snippet: "相關國考題 本講義沒有附國考題。六科題庫中直接相關的只有普通疾病學的 初乳吸收時限、母豬乳汁免疫球蛋白、仔豬去勢 等題，整理在 期末國考複習 的「豬隻生產醫學」…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "KEY POINTS 這份講義在講什麼 三個主題（p.2）： 行為問題（Behavioral problems） 、 胃潰瘍（Gastric ulcers） 、…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "behavior", sectionName: "行為總論、攻擊與怕人",
    keywords: "行為總論、攻擊與怕人 行為問題總論：攻擊、照料、怕人 定義 攻擊（Aggression） 害怕人類（Fear of humans） 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "行為問題的定義：環境或遺傳改變造成行為改變，進而損害生產效率、健康與福祉。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "tailbite", sectionName: "咬尾",
    keywords: "咬尾 咬尾（Tail biting） 原因 後果 預防與處理 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "問答題常客：原因、後果、預防，要能分項寫出來。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "otherbite", sectionName: "其他咬傷與異常行為",
    keywords: "其他咬傷與異常行為 咬耳、咬側腹、咬外陰、belly nosing、弄髒豬舍、刻板行為 咬耳與咬身體（Ear and flank biting） 咬外陰（Vulval biting） 用鼻碰身體（Belly nosing） 弄髒豬舍（Pen fouling） 刻板行為（Stereotypies） 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "咬耳與咬身體（Ear and flank biting） 理解 環境貧乏、空間不足時，豬會啃咬、拱同伴 → 耳或側腹出現傷口 → 引發更多同伴啃咬（p.30）。…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "maternal", sectionName: "母性與性行為",
    keywords: "母性與性行為 母性行為與性行為低落 母性行為：咬仔與壓死 公豬性行為低落 母豬性行為低落與發情檢查 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "母性行為：咬仔與壓死 必考 相當比例的活產仔豬活不過哺乳期； 母豬咬仔（savaging）與壓死（overlying）可佔離乳前損失的三分之一 （p.50）。 …"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "ulcer", sectionName: "胃潰瘍",
    keywords: "胃潰瘍 胃潰瘍（Gastric Ulcers）：胃食道部潰瘍 定義與部位 病因 危險因子總表（p.77） 流行病學 致病機制 臨床症狀與病變 治療 預防 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "期末問答題常客：危險因子分「營養、管理、其他」三類寫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "nutcause", sectionName: "營養缺乏與過量的原因",
    keywords: "營養缺乏與過量的原因 造成缺乏的原因 造成過量的原因 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "造成缺乏的原因 理解 採食量減少 ：飼糧依濃度配方，豬吃得比預期少就會缺乏；最常見於 懷孕母豬與種公豬 （為控制體重而限飼）（p.94）。 原料中營養素生體可用…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "minerals", sectionName: "碘、鐵、鋅",
    keywords: "碘、鐵、鋅 礦物質：碘缺乏、鐵缺乏、鋅缺乏（角化不全） 碘缺乏（Iodine deficiency） 鐵缺乏（Iron deficiency） 鋅缺乏：角化不全（Parakeratosis） 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "碘缺乏（Iodine deficiency） 必考 產下 虛弱或死亡、幾乎無毛 的仔豬；許多仔豬頭、頸、肩有 黏液水腫（myxedema） ，皮膚厚、麵團樣；舌…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "bone", sectionName: "佝僂病與骨軟化症",
    keywords: "佝僂病與骨軟化症 佝僂病與骨軟化症（Rickets and Osteomalacia） 佝僂病（Rickets） 骨軟化症（Osteomalacia）與骨質疏鬆 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "佝僂病（Rickets） 必考 生長中骨骼 的疾病，見於年輕生長豬， 鈣、磷或維生素 D 缺乏、不平衡或利用失敗（p.113）。 基本異常： 類骨質與軟骨基質礦…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "vite", sectionName: "維生素 E／硒缺乏",
    keywords: "維生素 E／硒缺乏 維生素 E／硒缺乏：桑葚心、食因性肝病、白肌病 作用與缺乏原因 三個症候群 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "一個原因、三個症候群；名字很像水果，跟吃桑葚沒關係。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "othervit", sectionName: "其他維生素",
    keywords: "其他維生素 其他維生素缺乏：Biotin、Vit A、泛酸、B2、Vit K 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "缺乏 表現 頁 Biotin（生物素） 蹄壁角質出血、 蹄壁龜裂 （但外傷也會造成出血）；實驗性長期缺乏：蹄與皮膚過度角化、蹄冠病變 p.132–133 維生素…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "salt", sectionName: "食鹽中毒",
    keywords: "食鹽中毒 食鹽中毒（Salt poisoning／Water deprivation） 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "名字叫食鹽中毒，真正的問題通常是「沒水喝」。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 14, weekTitle: "營養與其他原因疾病（行為問題、胃潰瘍、營養缺乏與過量）",
    url: "大四上/豬病學/week14_營養與其他原因疾病.html",
    section: "exam", sectionName: "國考考點與問答方向",
    keywords: "國考考點與問答方向 講義附的國考題考點與問答方向 依講義與考古推測的問答題方向 推測 行為問題 攻擊 aggression 優勢階層 怕人 fear of humans ProHand 咬尾 tail biting 斷尾 環境豐富化 膿血症 脊椎膿瘍 咬耳 咬側腹 咬外陰 belly nosing 弄髒豬舍 pen fouling 刻板行為 stereotypy bar biting sham chewing 母性行為 咬仔 savaging 壓死 overlying back-pressure test 胃潰瘍 胃食道部 pars oesophagea 飼料顆粒 hammer mill roller mill 黑便 omeprazole 營養缺乏 碘缺乏 無毛 甲狀腺腫 鐵缺乏 仔豬貧血 iron dextran 小球性低染色性 鋅缺乏 角化不全 parakeratosis 植酸 鈣過高 佝僂病 rickets 骨軟化症 osteomalacia 維生素E 硒 桑葚心 mulberry heart disease 食因性肝病 hepatosis dietetica 白肌病 鐵劑中毒 biotin 蹄裂 維生素A 小眼症 泛酸 鵝步 核黃素 維生素K 食鹽中毒 water deprivation 嗜酸性球腦膜腦炎",
    snippet: "相關國考題 本講的歷屆國考題（病理學最多，另有普通疾病、藥理、實驗診斷）整理在 期末國考複習 的「營養與其他原因疾病」章。 主題 考點 答案 國考 行為 較不易…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "abstract", sectionName: "大方向與重點摘要",
    keywords: "大方向與重點摘要 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "KEY POINTS 這份講義在講什麼 兩大部分（p.2–3）： 寄生蟲性疾病 ——球蟲症、弓蟲症、疥癬蟲症、豬腎蟲、豬蛔蟲； 黴菌性疾病與黴菌毒素 ——錢癬與…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "cocci", sectionName: "球蟲症",
    keywords: "球蟲症 球蟲症（Coccidiosis）： Cystoisospora suis 定義與病原 流行病學 生活史 臨床症狀 病變 診斷 治療與控制 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "分娩欄的溫度剛好讓卵囊最快變成感染型：越現代的分娩舍，球蟲越重要。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "toxo", sectionName: "弓蟲症",
    keywords: "弓蟲症 弓蟲症（Toxoplasmosis） 病原與傳播 生活史階段 流行病學 臨床症狀與病變 診斷 治療與控制 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "貓是唯一的源頭，豬是中間宿主；控制豬的弓蟲，是為了人的食品安全。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "mange", sectionName: "疥癬",
    keywords: "疥癬 疥癬（Sarcoptic mange） 病原與重要性 生活史 經濟損失與流行病學 致病機制 臨床與病變 診斷 控制 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "豬最重要的外寄生蟲；母豬耳朵裡的痂皮就是整場的蟎倉庫。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "kidney", sectionName: "豬腎蟲",
    keywords: "豬腎蟲 豬腎蟲（Kidney worm）： Stephanurus dentatus 定義與病原 流行病學與移行 病理與診斷 控制 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "在肝臟繞一大圈才到腎周，卵從尿排出，要 9–12 個月才成熟。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "ascaris", sectionName: "豬蛔蟲",
    keywords: "豬蛔蟲 豬蛔蟲（Ascariasis）： Ascaris suum 定義與病原 生活史與流行病學 致病機制與病變 臨床與診斷 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "最普遍、最重要的內寄生蟲；肝上的白斑是牠走過的腳印。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "fungal", sectionName: "黴菌性疾病",
    keywords: "黴菌性疾病 黴菌性疾病：錢癬與念珠菌 錢癬（Ringworm） 念珠菌症（Candidiasis） 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "錢癬（Ringworm） 必考 豬的黴菌病多為 淺層黴菌病 ，只侵犯角化上皮與毛（p.126）。 小芽孢菌病（Microsporosis） ： Microspo…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "myco", sectionName: "黴菌毒素總論、黃麴、赭麴",
    keywords: "黴菌毒素總論、黃麴、赭麴 黴菌毒素總論、黃麴毒素、赭麴毒素與 citrinin 黴菌毒素中毒總論 黃麴毒素（Aflatoxin） 赭麴毒素（Ochratoxin）與 citrinin 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "黴菌毒素中毒總論 必考 吃進含某些黴菌有毒代謝物的穀物或草料造成的中毒（p.133）。 黴菌常只在特定的 溫度、濕度 下產毒； 有黴不代表有毒素，沒看到黴也不代…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "ergot", sectionName: "麥角與新月毒素",
    keywords: "麥角與新月毒素 麥角（Ergot）與新月毒素（Trichothecenes） 麥角 新月毒素（Trichothecenes） 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "麥角 必考 Claviceps purpurea （麥角菌）寄生在穀物，尤其 黑麥、燕麥、小麥 （p.141）。 侵入禾草子房，形成深色長條的 菌核（scler…"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "zea", sectionName: "玉米黴菌毒素",
    keywords: "玉米黴菌毒素 玉米黴菌毒素（Zearalenone, F-2 toxin） 黴菌毒素一張表 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "吃的是發霉玉米，表現的卻是「動情」：女豬外陰紅腫、乳腺提早發育。"
  },
  {
    subject: "豬病學", semester: "大四上", week: 15, weekTitle: "寄生蟲、黴菌與黴菌毒素（球蟲、弓蟲、疥癬、腎蟲、蛔蟲、錢癬、黃麴、赭麴、麥角、新月毒素、zearalenone）",
    url: "大四上/豬病學/week15_寄生蟲黴菌與黴菌毒素.html",
    section: "exam", sectionName: "國考考點與問答方向",
    keywords: "國考考點與問答方向 講義附的國考題考點與問答方向 依講義與考古推測的問答題方向 推測 球蟲 coccidiosis Cystoisospora suis Isospora suis hazy body 第一型裂殖子 toltrazuril 弓蟲 Toxoplasma gondii 速殖體 tachyzoite 緩殖體 bradyzoite 組織囊體 卵囊 終宿主 貓 疥癬 Sarcoptes scabiei var suis 角化過度 過敏 耳朵 ivermectin 腎蟲 Stephanurus dentatus 蚯蚓 腎周脂肪 輸尿管 尿液 蛔蟲 Ascaris suum 乳斑肝 milk spot 幼蟲移行 錢癬 ringworm Microsporum nanum Trichophyton mentagrophytes 念珠菌 Candida 黴菌毒素 mycotoxin 黃麴毒素 aflatoxin B1 環氧化物 赭麴毒素 ochratoxin A citrinin 腎毒性 麥角 ergot Claviceps purpurea 壞疽 無乳 新月毒素 trichothecenes DON vomitoxin T-2 zearalenone F-2 動情素 外陰紅腫",
    snippet: "相關國考題 本講的歷屆國考題（傳染病學最多，另有病理、公衛、藥理）整理在 期末國考複習 的「寄生蟲、黴菌與黴菌毒素」章；旋毛蟲、囊蟲、鞭蟲等講義沒教的豬寄生蟲在…"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "flow", sectionName: "一頁流程",
    keywords: "低血糖 hypoglycemia 胰島素過量 insulin overdose 急救 葡萄糖 dextrose glucagon CRI 玉米糖漿 蜂蜜 誤打 10倍",
    snippet: "測血糖→口腔給糖→IV 葡萄糖 bolus→葡萄糖 CRI→補糖不穩加 glucagon；胰島素過量要每小時盯血糖，已知或疑似過量即使無症狀也要急診。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "what", sectionName: "低血糖是什麼",
    keywords: "低血糖 60 mg/dL 40 neuroglycopenic neurogenic 抽搐 肌陣攣 myoclonus CGM 時間延遲 假性低血糖",
    snippet: "<60 mg/dL 開始有症狀、≤40 嚴重；神經性與交感神經症狀；CGM 在血糖快速變動時有延遲。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "table", sectionName: "處置表（Plumb's）",
    keywords: "Plumb's Table 2 50% dextrose 0.5-1 g/kg 1-2 mL/kg 稀釋 1:4 5% 葡萄糖 CRI 2-3 mL/kg/h glucagon 0.05 µg/kg 0.005-0.01 µg/kg/min L-carnitine prednisone dexamethasone",
    snippet: "Plumb's Table 2 原文與對照：葡萄糖 bolus 0.5–1 g/kg、5% CRI 2–3 mL/kg/h、glucagon bolus 0.05 µg/kg 與 CRI 0.005–0.01 µg/kg/min；胰島素過量補糖中位數犬 18 h。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "overdose", sectionName: "胰島素過量",
    keywords: "胰島素過量 insulin overdose NPH U-40 U-100 延遲性低血糖 持續時間 Whitley 糖尿病",
    snippet: "過量多為給藥錯誤；持續時間難預測（注射量、部位、抗體、腎功能）；U-40 與 U-100 混淆是常見錯誤來源。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "case", sectionName: "Park 2023 個案",
    keywords: "Park 2023 迷你貴賓 NPH 60 U 11.1 U/kg glucagon 15-30 ng/kg/min 37 h mannitol levetiracetam midazolam 癲癇 96 h 反彈高血糖",
    snippet: "犬 NPH 10 倍過量，補糖 24 h 仍低血糖，glucagon CRI 37 h 後穩定，96 h 重啟胰島素；6 個月無神經後遺症。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "watch", sectionName: "觀察與後遺症",
    keywords: "血糖監測 每小時 後遺症 神經損傷 皮質 海馬迴 癲癇 反彈性高血糖 低血鉀 低血磷 觀察期",
    snippet: "每小時測血糖、延長觀察延遲性低血糖；嚴重低血糖可傷皮質與海馬迴；後遺症發生率資料缺乏。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "ddx", sectionName: "其他原因",
    keywords: "胰島素瘤 insulinoma 木糖醇 xylitol Addison 腎上腺皮質功能低下 門脈全身分流 PSVA 副腫瘤 IGF-2 幼犬空腹低血糖",
    snippet: "胰島素瘤、木糖醇、Addison、肝衰竭與門脈分流、副腫瘤、幼犬空腹性低血糖的線索簡表。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "owner", sectionName: "飼主衛教",
    keywords: "飼主衛教 在家急救 疑似胰島素過量 急診 糖漿 被咬 暫停胰島素",
    snippet: "已知或疑似胰島素過量即使沒症狀也要送急診；白話症狀教育與書面在家急救說明。"
  },
  {
    subject: "住院醫師筆記", semester: "上群", week: null, weekTitle: "專題：低血糖與胰島素過量急救",
    url: "上群/2026-12-20_專題-低血糖與胰島素過量急救.html",
    section: "calc", sectionName: "計算機",
    keywords: "計算機 胰島素 U/kg 倍數 葡萄糖 bolus mL glucagon CRI mL/h 2.4 kg",
    snippet: "輸入體重與預計／實際胰島素劑量，算 U/kg 與倍數，並換算葡萄糖與 glucagon 劑量。"
  }
];
