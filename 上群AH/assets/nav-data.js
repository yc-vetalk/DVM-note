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
      { title: "針筒幫浦稀釋給藥與延長管死腔計算", url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", desc: "稀釋給藥時延長管死腔 1.5 mL 的抽量、VTBI、速率算法與計算器" }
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
        title: "犬貓心臟病診斷與治療新知",
        url: "研討會/犬貓心臟病診斷與治療新知.html",
        desc: "心因性咳嗽可能被過度診斷：只有極重度左心房擴大才和咳嗽明顯相關；B2 期 MINE Score 2 等次分期；利尿劑天花板與 D 期；SGLT2 抑制劑、貓用 pimobendan、ARNI（FASAVA 2026 Hung）"
      },
      {
        title: "犬貓糖尿病的轉型",
        url: "研討會/犬貓糖尿病的轉型.html",
        desc: "狗胰島素缺乏、貓像第二型可緩解；貓糖尿病前期；SGLT2 抑制劑選對病患與正常血糖型 DKA；連續血糖監測；DKA 不只是降血糖；控制不佳先查保存與注射，再找生長激素過多（FASAVA 2026 Su）"
      }
    ]
  }
];
