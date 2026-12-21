/* ══════════════════════════════════════════════════════
   上群動物醫院 — 頂列導覽選單資料
   每個科別一筆，topics 是該科別已整理的主題（用於下拉選單卡片）。
   新增一份主題筆記時，記得在對應科別的 topics 陣列補一筆
   { title, url, desc }（url 相對於網站根目錄，例如 "外科/xxx.html"）。
   這份資料同時也是 nav.js 建立頂列選單的唯一來源。
   ══════════════════════════════════════════════════════ */

const SITE_NAV = [
  {
    id: "內科",
    label: "內科",
    icon: "🩺",
    url: "內科/index.html",
    topics: [
      {
        title: "貓糖尿病照護指南",
        url: "內科/貓糖尿病照護指南.html",
        desc: "SGLT2 抑制劑時代的診斷、治療決策、居家監測與併發症整理"
      },
      {
        title: "貓慢性腎病（CKD）照護指南",
        url: "內科/貓慢性腎病CKD照護指南.html",
        desc: "IRIS 分期系統、依分期治療原則、常見併發症與共病處置、居家照護與監測預後"
      },
      {
        title: "犬化療照護與副作用管理指南",
        url: "內科/犬化療照護與副作用管理指南.html",
        desc: "CHOP 淋巴瘤方案、doxorubicin 心臟毒性監測、AGASACA／腸道腺癌化療實證、不良反應分級處置與腹瀉管理"
      },
      {
        title: "犬異位性皮膚炎治療指南（ICADA 2026）",
        url: "內科/犬異位性皮膚炎治療指南ICADA2026.html",
        desc: "2026 ICADA 新指南：反應期／維持期兩階段、2015→2026 改變、JAK 抑制劑與 lokivetmab 選擇"
      }
    ]
  },
  {
    id: "外科",
    label: "外科",
    icon: "🏥",
    url: "外科/index.html",
    topics: [
      {
        title: "皮下輸尿管繞道系統（SUB）",
        url: "外科/SUB皮下輸尿管繞道系統.html",
        desc: "貓／犬輸尿管阻塞的手術繞道裝置：原理、置放步驟、術後照護"
      },
      {
        title: "貓口腔與牙科照護指南",
        url: "外科/貓口腔與牙科照護指南.html",
        desc: "牙周病分期、常見口腔疾病、麻醉前用藥調整、拔牙照護與抗生素使用原則"
      }
    ]
  },
  {
    id: "影像診斷",
    label: "影像診斷",
    icon: "🩻",
    url: "影像診斷/index.html",
    topics: []
  },
  {
    id: "麻醉",
    label: "麻醉",
    icon: "😴",
    url: "麻醉/index.html",
    topics: []
  },
  {
    id: "急重症",
    label: "急重症",
    icon: "🚨",
    url: "急重症/index.html",
    topics: []
  },
  {
    id: "臨床病理與血檢判讀",
    label: "臨床病理",
    icon: "🧪",
    url: "臨床病理與血檢判讀/index.html",
    topics: []
  },
  {
    id: "藥物治療與劑量",
    label: "藥物治療",
    icon: "💊",
    url: "藥物治療與劑量/index.html",
    topics: []
  },
  {
    id: "技術操作與SOP",
    label: "技術SOP",
    icon: "🛠️",
    url: "技術操作與SOP/index.html",
    topics: [
      { title: "上群藥物劑量計算機", url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", desc: "針筒幫浦稀釋、CRI、急救用藥的劑量計算" },
      { title: "PPN 配製順序", url: "技術操作與SOP/PPN配製順序.html", desc: "胺基酸 → 脂肪 → 葡萄糖、稀釋不用 LRS、配好看外觀" }
    ]
  },
  {
    id: "FASAVA 2026",
    label: "FASAVA 2026",
    icon: "🎤",
    url: "FASAVA2026/index.html",
    topics: [
      { title: "10/31（六）第一天", url: "FASAVA2026/index.html#1031", desc: "牙科、放射、腫瘤、中獸醫、營養、心臟外科（Mori）等" },
      { title: "11/1（日）第二天", url: "FASAVA2026/index.html#1101", desc: "心臟、腸胃、行為、疼痛、神經、內分泌、皮膚、腎臟、眼科（Jeong、Kobayashi）等" },
      { title: "11/2（一）第三天", url: "FASAVA2026/index.html#1102", desc: "急診、軟組織外科、行為、心臟、腸胃、輸血、呼吸、異寵（Hochleithner）等" }
    ]
  },
  {
    id: "研討會",
    label: "研討會",
    icon: "📝",
    url: "研討會/index.html",
    topics: [
      {
        title: "犬淋巴瘤照護與診斷新趨勢",
        url: "研討會/犬淋巴瘤照護與診斷新趨勢.html",
        desc: "診斷工具比較、分期與分亞期預後、治療選擇與液態切片新工具整理"
      },
      {
        title: "貓眼的獨特性：眼表、虹膜與眼底疾病",
        url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
        desc: "FHV-1 角膜結膜炎、FDIM 虹膜黑色素瘤、高血壓視網膜剝離（FASAVA 2026）"
      },
      {
        title: "犬貓角膜顏色：診斷與治療",
        url: "研討會/犬貓角膜顏色診斷與治療.html",
        desc: "角膜顏色解碼、內皮病變與 ROCK 抑制劑、潰瘍分型與 SCCED（FASAVA 2026 Jeong）"
      },
      {
        title: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
        url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
        desc: "柴犬遺傳性白內障、PACG 青光眼、角膜內皮炎（FASAVA 2026 Kobayashi）"
      },
      {
        title: "鸚鵡醫學：幼雛、老年與腫瘤",
        url: "研討會/鸚鵡醫學-幼雛老年與腫瘤.html",
        desc: "幼雛嗉囊與病毒、老年關節與心血管、鳥類與異寵腫瘤（FASAVA 2026 預習）"
      },
      {
        title: "異寵超音波：從入門到進階",
        url: "研討會/異寵超音波-從入門到進階.html",
        desc: "鳥、爬蟲、小型哺乳類的超音波適應症、限制與檢查路徑（FASAVA 2026 預習）"
      },
      {
        title: "慢性疼痛評估與抗 NGF 單株抗體",
        url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
        desc: "OA 三步驟評估、犬貓慢性疼痛量表、bedinvetmab／frunevetmab 療效與骨重塑安全性（FASAVA 2026 Steagall）"
      },
      {
        title: "慢性疼痛藥物治療：證據整理",
        url: "研討會/慢性疼痛藥物治療-證據整理.html",
        desc: "NSAID、grapiprant、tramadol、gabapentin、amantadine 的證據與劑量，含圓桌問答（FASAVA 2026 Steagall）"
      },
      {
        title: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
        url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html",
        desc: "心肺交互作用、CPE 與頭罩 CPAP、HARD／KBr／礦物油／落健、支氣管軟化症與肺高壓、ILD（FASAVA 2026 林中惠）"
      },
      {
        title: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
        url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html",
        desc: "三個角度、擺位與演算法、品種與解剖變異、咳嗽犬貓的肺炎、支氣管疾病、心衰竭、肺腫瘤、氣管塌陷（FASAVA 2026 Heng）"
      },
      {
        title: "犬貓腹腔 X 光：基本功與嘔吐評估",
        url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html",
        desc: "L-M-N-O-S-S 描述法、密度與位置、肝脾腎腸大小、嘔吐犬貓的異物與線性異物、壓迫攝影、氣體結腸造影、禁食再拍流程（FASAVA 2026 Heng）"
      },
      {
        title: "出血性休克與輸液治療",
        url: "研討會/出血性休克與輸液治療.html",
        desc: "X-ABCD、灌流六指標、致命三角、輕度出血補液流程、大量輸血（自體回輸、冷藏血漿與全血）、鈣與 TXA；等張、高張、低張晶體液與膠體液怎麼選（FASAVA 2026 Boyd）"
      },
      {
        title: "急診床邊超音波 POCUS：用是非題穩定病患",
        url: "研討會/急診床邊超音波POCUS-三個病例.html",
        desc: "胸腔 tFAST／VetBLUE 六個問題、LA:Ao、腹腔 AFAST、膽囊壁水腫、後腔靜脈；呼吸窘迫貓、心包積液犬、外傷尿腹三個病例（FASAVA 2026 Boyd）"
      },
      {
        title: "急診實證醫學：研究設計與四篇近期論文",
        url: "研討會/急診實證醫學-研究設計與近期論文.html",
        desc: "四個問題判斷研究設計、證據等級、PETSORT；高流量鼻氧、液體過量、apomorphine vs ropinirole、犬過敏性休克四篇論文（FASAVA 2026 Boyd）"
      },
      {
        title: "喉麻痺（GOLPP）與環咽肌弛緩不能",
        url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html",
        desc: "老年大型犬喉麻痺是全身多發性神經病變（GOLPP），多合併食道功能異常；喉頭檢查陷阱、杓狀軟骨側拉術；環咽肌弛緩不能的診斷、透視吞嚥檢查與環咽肌切除術（FASAVA 2026 Lai）"
      },
      {
        title: "橫膈疝氣與胸腔創傷",
        url: "研討會/橫膈疝氣與胸腔創傷.html",
        desc: "外傷性橫膈疝氣與 PPDH：病理生理、開刀時機、通氣與肺再擴張傷害、Valsalva 效應、PPDH 開不開；被車撞的 8 個月大貓五個決策點（FASAVA 2026 Lai）"
      },
      {
        title: "肝葉切除與肝外門脈分流",
        url: "研討會/肝葉切除與肝外門脈分流.html",
        desc: "肝臟三區、CT vs 超音波定位、兩隻肝細胞癌病例（TA 釘合器 vs 後腔靜脈撕裂、Pringle 只擋入流）；肝外門脈分流的檢驗、CTA、內科穩定、ameroid／玻璃紙／液壓閉鎖器、術後低血糖、門脈高壓與癲癇（FASAVA 2026 Lai）"
      },
      {
        title: "犬貓慢性腸病的飲食治療",
        url: "研討會/犬貓慢性腸病的飲食治療.html",
        desc: "慢性腸病的定義、檢查與治療階梯；成分單純的飲食比水解更重要、一種沒效就換下一種；犬貓隨機對照試驗、PLE 與貓的資料（FASAVA 2026 Simpson）"
      },
      {
        title: "犬慢性腸病：菌叢調節與抗生素",
        url: "研討會/犬慢性腸病-菌叢調節與抗生素.html",
        desc: "抗生素反應性腸病與 tylosin、抗生素放大菌叢失衡、益生菌與 FMT 的證據；拳師犬與法鬥的大腸桿菌肉芽腫性結腸炎：FISH 確診、依藥敏給藥（FASAVA 2026 Simpson）"
      },
      {
        title: "犬貓貧血與輸血實務",
        url: "研討會/犬貓貧血與輸血實務.html",
        desc: "貧血分級與分類、IMHA、焦蟲病例；什麼時候輸血、犬貓血型與交叉配合、捐血與抽血、全血與濃縮紅血球的劑量與速度、輸血反應（FASAVA 2026 Baranidharan）"
      },
      {
        title: "出血犬的凝血異常與血品選擇",
        url: "研討會/出血犬的凝血異常與血品選擇.html",
        desc: "出血型態定位缺陷、PT／aPTT／血小板組合判讀；類鼠藥、vWD、血友病、DIC、血液原蟲；血小板濃縮液、FFP、冷凍沉澱品（FASAVA 2026 Baranidharan）"
      },
      {
        title: "慢性腎病的營養管理：磷、蛋白質與預防",
        url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html",
        desc: "真正傷腎的是無機磷、肥胖與肌少症而不是蛋白質；IRIS 何時開始腎臟處方、血磷目標、磷結合劑跟每一餐一起給；健康老年犬不吃腎臟處方（FASAVA 2026 Jank）"
      },
      {
        title: "貓多囊腎（ADPKD）：診斷、預後與營養",
        url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html",
        desc: "PKD1 突變與波斯血統、依年齡的超音波標準與基因檢測、日本 300 隻生命表、不要抽囊腫；DHA 與腸腎軸前導研究（FASAVA 2026 Kobayashi-Yamashita）"
      },
      {
        title: "犬貓心臟手術：體外循環、心肌保護與麻醉",
        url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html",
        desc: "為什麼心臟手術難：體外循環、低體溫與心肌保護的代價；JACCT 心臟團隊；MVP 麻醉流程與藥物、ACT、血管麻痺與低心輸出症候群、Del Nido 心麻痺液、魚精蛋白（FASAVA 2026 Mori）"
      },
      {
        title: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
        url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html",
        desc: "ACVIM 各期手術建議、肺高壓與三尖瓣逆流、腎功能與年齡體型；loop on loop 腱索重建與 JACCT 瓣環成形；出院率 97–99%、3 個月停藥率 95.8%；術後併發症與照顧（FASAVA 2026 Mori）"
      },
      {
        title: "先天性心臟病與貓的心臟手術",
        url: "研討會/先天性心臟病與貓的心臟手術.html",
        desc: "ASD、AVSD、VSD、DORV；二尖瓣發育不良、Ebstein 異常；肺動脈狹窄分型、DCRV、法洛氏四重症混合治療、法鬥 R2A 單一冠狀動脈；貓的心臟手術與未來（FASAVA 2026 Mori）"
      },
      {
        title: "犬癌症的酪胺酸激酶抑制劑（TKI）",
        url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html",
        desc: "RTK 與小分子抑制劑、TKI 分型、毒性反應與抗藥；toceranib 起始 2.75 mg/kg EOD、imatinib、lapatinib（泌尿上皮癌）、sorafenib、ibrutinib（FASAVA 2026 Cheng）"
      },
      {
        title: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
        url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html",
        desc: "腫瘤免疫逃脫、PD-1 與 CTLA-4；犬 gilvetmab（肥大細胞瘤 ORR 46%、黑色素瘤 20%）與日本抗 PD-1 試驗；iRECIST 偽惡化、irAE 分級；新輔助與預測因子（FASAVA 2026 Cheng）"
      },
      {
        title: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
        url: "研討會/錐狀射束CT在獸醫牙科的應用.html",
        desc: "CBCT vs 2D 牙科 X 光、哪些病患直接做 3D、讀片順序（3D 重建 → 全景 → MPR）；鼻腔腫塊、牙根掉進鼻腔、眶下膿腫病因、3D 列印規劃顏面重建（FASAVA 2026 Gawor）"
      },
      {
        title: "犬貓口腔、牙齒、顏面與頭部外傷處理",
        url: "研討會/犬貓口腔顏面與頭部外傷處理.html",
        desc: "貓高樓症候群：先穩定、止痛輸液、擠壓症候群；全口 X 光與 CT；斷牙先保護不急著拔；遠期慢性鼻炎與顳顎關節僵直；微型骨板、切除關節成形、腭裂等八個病例（FASAVA 2026 Gawor）"
      },
      {
        title: "犬貓抗生素治療與抗藥菌",
        url: "研討會/犬貓抗生素治療與抗藥菌.html",
        desc: "選藥三角：部位、抗菌譜、天然抗藥；泌尿道、腹腔、呼吸道、咬傷的經驗性用藥；fluoroquinolone 比較；中興大學 2021–2024 犬貓分離菌抗藥資料；ESBL、CRE 人醫證據（FASAVA 2026 吳迎晨）"
      },
      {
        title: "犬貓疼痛的針灸治療",
        url: "研討會/犬貓疼痛的針灸治療.html",
        desc: "術後疼痛與骨關節炎、十字韌帶的針灸研究；下行抑制與 β-腦內啡的機轉、「不通則痛」；常用穴位與法鬥頸背痛病例；附證據強度評論（FASAVA 2026 Xie）"
      },
      {
        title: "犬貓腫瘤的針灸與中草藥輔助治療",
        url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html",
        desc: "中獸醫在腫瘤病患的三個角色；淋巴瘤 Oscar 與未切片肝腫塊兩個病例；穴位、中藥原則、人醫研究與犬淋巴瘤研究；附證據強度與利益衝突提醒（FASAVA 2026 Xie）"
      },
      {
        title: "血液抹片判讀：白血球、紅血球與血小板",
        url: "研討會/血液抹片判讀-白血球紅血球與血小板.html",
        desc: "白血球總數會騙人：分類絕對數、左移分級、退化性左移、壓力；紅血球增多症；貧血分類與網狀紅血球判讀表；球形紅血球、Heinz 小體、偏心紅血球；血小板減少要看抹片（FASAVA 2026 Ishida）"
      },
      {
        title: "血液抹片判讀病例集",
        url: "研討會/血液抹片判讀病例集.html",
        desc: "11 個病例：FeLV 貓細菌性腹膜炎不是 FIP、子宮蓄膿續發 IHA、被當成 IHA 的焦蟲、貓 LGL 淋巴瘤、多發性骨髓瘤、淋巴母細胞、內臟肥大細胞瘤、騎士犬大血小板、非再生性 IHA、FIV 貓免疫性嗜中性球減少（FASAVA 2026 Ishida）"
      },
      {
        title: "AI輔助臨床病理-原理採樣與病例",
        url: "研討會/AI輔助臨床病理-原理採樣與病例.html",
        desc: "專用影像 AI 與大型語言模型的差別；AI 訓練與驗證四階段；血液抹片、尿沉渣標準化、細胞學、糞便離心浮游的採樣重點；九個教學病例（FASAVA 2026 Eric Morissette（Zoetis））"
      },
      {
        title: "犬貓心臟病診斷與治療新知",
        url: "研討會/犬貓心臟病診斷與治療新知.html",
        desc: "心因性咳嗽可能被過度診斷：只有極重度左心房擴大才和咳嗽明顯相關；B2 期 MINE Score 2 等次分期；利尿劑天花板與 D 期；SGLT2 抑制劑、貓用 pimobendan、ARNI（FASAVA 2026 Hung）"
      },
      {
        title: "貓心肌病的分類分期與擬表型",
        url: "研討會/貓心肌病的分類分期與擬表型.html",
        desc: "約 15% 健康貓有 HCM；HCM 是排除性診斷；ACVIM 2020 五種表現型與 A–D 分期；高血壓、甲狀腺機能亢進、心搏過速、暫時性心肌增厚等擬表型（FASAVA 2026 Etienne Côté）"
      },
      {
        title: "貓心肌病的診斷",
        url: "研討會/貓心肌病的診斷.html",
        desc: "貓心衰竭不咳嗽、胸骨上一定要聽、奔馬律用鐘面聽；有雜音 30–40% 有 HCM；床邊 LA:Ao 與 B 線；cTnI 與 NT-proBNP 切點；VHS（FASAVA 2026 Etienne Côté）"
      },
      {
        title: "貓心肌病的治療",
        url: "研討會/貓心肌病的治療.html",
        desc: "無症狀 HCM 沒有證實能延長存活的藥；rapamycin 與 FDA 有條件核准；clopidogrel 加 rivaroxaban 血栓預防；CHF 的 furosemide、benazepril、diltiazem、pimobendan 證據（FASAVA 2026 Etienne Côté）"
      },
      {
        title: "貓心臟病例討論",
        url: "研討會/貓心臟病例討論.html",
        desc: "B1 HCM 的追蹤；前縱膈腫塊與壓縮前胸；PPDH 的背側間皮殘留；心室停頓造成的缺氧性抽搐與節律器（FASAVA 2026 Etienne Côté）"
      },
      {
        title: "椎間盤疾病有什麼新知",
        url: "研討會/椎間盤疾病有什麼新知.html",
        desc: "法鬥胸腰椎間盤突出：較年輕、腰薦段多、硬膜外出血多、深部痛覺消失恢復較差、復發約五成；頸椎多處病變找最新的單一腹側開槽；水合髓核擠出（FASAVA 2026 張雅珮）"
      },
      {
        title: "貓癲癇的診斷與治療新知",
        url: "研討會/貓癲癇的診斷與治療新知.html",
        desc: "這是癲癇嗎；聽覺誘發反射性癲癇與 levetiracetam；陣發性運動障礙；年齡與 MRI；海馬迴壞死與 LGI1 邊緣腦炎；phenobarbital、levetiracetam、zonisamide、imepitoin（FASAVA 2026 張雅珮）"
      },
      {
        title: "犬貓糖尿病的轉型",
        url: "研討會/犬貓糖尿病的轉型.html",
        desc: "狗胰島素缺乏、貓像第二型可緩解；貓糖尿病前期；SGLT2 抑制劑選對病患與正常血糖型 DKA；連續血糖監測；DKA 不只是降血糖；控制不佳先查保存與注射，再找生長激素過多（FASAVA 2026 Su）"
      },
      {
        title: "犬慢性發炎性腸病的實務診治",
        url: "研討會/犬慢性發炎性腸病的實務診治.html",
        desc: "CIE 四型（FRE、MrMRE、IRE、NRE）與 PLE；臨床活性指數、血檢與超音波線索、何時內視鏡切片；處方與超低脂飲食、抗生素不再是例行步驟、免疫抑制劑選擇；無反應時重新檢查三件事（FASAVA 2026 Kim）"
      },
      {
        title: "皮膚結節、膿瘍與廔管的診斷思路",
        url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html",
        desc: "結節、膿瘍與廔管是型態不是診斷：五步驟（記錄型態、病史暴露、細胞學優先、深層切片培養 PCR、整合）；細菌、黴菌、卵菌與無菌性怪病；排除感染前不要免疫抑制（FASAVA 2026 Chi-Yen Wu）"
      },
      {
        title: "犬貓皮膚科急症",
        url: "研討會/犬貓皮膚科急症.html",
        desc: "皮膚急症的紅旗、先穩定與止痛、針對性病史與型態推理；多形性紅斑／SJS／TEN、壞死性筋膜炎、美容後癤腫症、臉部嗜酸性癤腫症、CAEDE、肝皮症候群（FASAVA 2026 Chi-Yen Wu）"
      },
      {
        title: "犬行為問題與費洛蒙",
        url: "研討會/犬行為問題與費洛蒙.html",
        desc: "行為描述不是診斷：多軸評估與心理生物學架構；犬安撫費洛蒙（DAP）在幼犬領養、就醫、坐車、巨大聲響與分離相關問題的證據強弱；附產品利益衝突提醒（FASAVA 2026 Fatjó）"
      },
      {
        title: "貓行為問題與費洛蒙",
        url: "研討會/貓行為問題與費洛蒙.html",
        desc: "獸醫低估貓的行為問題；台灣貓已多於狗、公寓多貓家庭；風險因素；個體氣味、群體氣味與 F3／CAP 費洛蒙；合成費洛蒙在維持、預防、貓間攻擊與噴尿的角色；附利益衝突提醒（FASAVA 2026 Bowen）"
      },
      {
        title: "行為問題的門診處理與評估架構",
        url: "研討會/行為問題的門診處理與評估架構.html",
        desc: "行為問題是棄養與安樂死主因；問卷與五軸評估；低緊迫保定；四大倫理原則；行為症候群不是診斷，用情境—動機—情緒（CME）架構；藥物是輔助；三種轉介層級（FASAVA 2026 Daniel S. Mills）"
      },
      {
        title: "疼痛與行為問題",
        url: "研討會/疼痛與行為問題.html",
        desc: "專科行為病例 28–82% 有疼痛參與；檢查正常不能排除疼痛；肌肉骨骼、腸胃、牙齒皮膚耳朵、神經病理性；止痛試驗原則；跟飼主的說法；疼痛—行為檢核表（FASAVA 2026 Daniel S. Mills）"
      },
      {
        title: "行為的遺傳與早期經驗迷思",
        url: "研討會/行為的遺傳與早期經驗迷思.html",
        desc: "遺傳影響易感性不決定命運；幼犬不是白紙；氣質可改變；社會化敏感期不是截止日；疫苗完成前的有管理社會化；alpha 迷思；幼年疼痛；創傷與 PTSD；littermate syndrome；流浪動物（FASAVA 2026 Daniel S. Mills）"
      },
      {
        title: "從診斷到化療：家醫科的腫瘤照護",
        url: "研討會/從診斷到化療-家醫科的腫瘤照護.html",
        desc: "依 2026 AAHA 腫瘤指引：取樣、細胞學 vs 切片、淋巴結分期；化療模式、mg/m² 雙人覆核、人員與飼主安全、外滲處置；VCOG-CTCAE、ANC 與 nadir、嗜中性球低下合併發燒；止吐、食慾、腹瀉與排程式預防；復發與溝通（FASAVA 2026 Rita Ho）"
      },
      {
        title: "犬貓淋巴癌的診斷與治療",
        url: "研討會/犬貓淋巴癌的診斷與治療.html",
        desc: "三軸定位（解剖位置、免疫型態、組織分級）；細胞學、流式、PARR；先採樣再用類固醇；犬 CHOP、THOP、LHOP、T 細胞 LOPP、T-zone 先觀察、救援與新藥；貓低惡性度消化道型口服方案；預後與溝通（FASAVA 2026 Rita Ho）"
      },
      {
        title: "破解犬貓肥大細胞瘤",
        url: "研討會/破解犬貓肥大細胞瘤.html",
        desc: "處置前先 FNA；細胞學確診不分級；Patnaik＋Kiupel＋mitotic count＋HTFM；皮下型 Thompson；前哨淋巴結 HN 分類；比例性邊界、再切除、放療、vinblastine、toceranib；控制去顆粒化；貓皮膚、脾臟、腸道型（FASAVA 2026 Rita Ho）"
      },
      {
        title: "看懂犬貓骨肉瘤",
        url: "研討會/看懂犬貓骨肉瘤.html",
        desc: "大型犬單肢跛行、NSAID 效果越來越短就照 X 光；破壞性骨病灶的判讀；FNA＋ALP 染色；胸腔影像在討論手術前完成；截肢＋carboplatin＋多模式止痛；保肢、SBRT、雙磷酸鹽、losartan＋toceranib；貓多數只需手術（FASAVA 2026 Rita Ho）"
      }
    ]
  }
];
