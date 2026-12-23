/* ══════════════════════════════════════════════════════
   yc._vetalk — 頂列導覽選單資料
   每個年級一筆，topics 是該年級底下的科目（用於下拉選單卡片）。
   新增一個科目時，記得在對應年級的 topics 陣列補一筆
   { title, url, desc }（url 相對於網站根目錄，例如 "大四上/禽病學/index.html"）。
   這份資料同時也是 nav.js 建立頂列選單的唯一來源。
   ══════════════════════════════════════════════════════ */

const SITE_NAV = [
  {
    id: "上群",
    label: "住院醫師筆記",
    icon: "📋",
    url: "index.html",
    topics: [
      { title: "藥名對照", url: "上群/藥名對照.html", desc: "院內商品名 ↔ 學名查詢" },
      { title: "急救流程：犬貓 CPR", url: "上群/急救流程_犬貓CPR.html", desc: "2024 RECOVER；劑量計算與 2 分鐘計時器" },
      { title: "病例筆記", url: "上群/index.html", desc: "住院／門診期間之病例回顧，與臨床推理及決策過程紀錄" }
    ]
  },
  {
    id: "大四",
    label: "大四",
    icon: "🩺",
    url: "index.html",
    topics: [
      { title: "大動物外科手術及實習", url: "大四上/大動物外科手術及實習/index.html", desc: "術前考量與麻醉、縫合技術、乳頭手術、腹腔手術（瘤胃／皺胃）、手術器械圖鑑、牛蹄病、豬的麻醉與去勢、馬匹照護與外傷包紮、牛消化道外科、牛雜項外科技術等 11 份筆記" },
      { title: "禽病學", url: "大四上/禽病學/index.html", desc: "期中 12 份：禽流感、新城病、傳染性支氣管炎、傳染性喉頭氣管炎、寵物鳥病毒病、總論與解剖、種禽生產醫學、馬立克病、禽白血病與網狀內皮增生症、傳染性華氏囊病、雞傳染性貧血、里奧病毒；期末 21 份：黴菌感染症、非傳染性疾病、家禽生產、禽類免疫系統、疫苗與疫苗接種、血清抗體判讀、禽間質肺病毒、禽痘、水禽疾病一二、葡萄球菌、沙門氏菌、結核病、家禽霍亂、傳染性漿膜炎、傳染性鼻炎、大腸桿菌症、梭菌、黴漿菌、原蟲感染症、禽披衣菌病；期末診斷與病例 4 份：現場調查、依器官系統診斷、病例討論一、二" },
      { title: "豬病學", url: "大四上/豬病學/index.html", desc: "已整理 16 份講義（期中第 1–8 週；期末第 9–11、14–15 週）＋期末國考、考古、統整、模擬考、讀書地圖、期末專題、B06 共筆、110 學年筆記" },
      { title: "反芻動物疾病學", url: "大四上/反芻動物疾病學/index.html", desc: "期中 8 份講義：營養與 DCAD、臨床檢查與眼科、仔牛、牛傳染病、羊傳染病、羊理學檢查、乳房與乳房炎；期末：非傳染性腸胃道疾病、運動器疾病、小反芻獸代謝異常、乳牛疾病、雌性生殖道疾病" },
      { title: "伴侶動物復健及物理治療學", url: "大四上/伴侶動物復健及物理治療學/index.html", desc: "期中範圍第 1–9 週全數整理：概論、解剖生理、神經科、骨科、兩份儀器、慢性疼痛與老年、復健檢查與步態、針灸推拿按摩；期中統整、自我測驗 533 題" },
      { title: "水產動物疾病學", url: "大四上/水產動物疾病學/index.html", desc: "已整理 2 份講義（養殖模式與水質管理、魚類解剖與生理）；魚類免疫與疫苗" },
      { title: "獸醫臨床及影像診斷學", url: "大四上/獸醫臨床及影像診斷學/index.html", desc: "已整理第2週：超音波診斷入門；第3週X光學：X光學基礎、脊椎影像判讀、脊椎影像解剖圖譜；第4週：CT與MRI原理；第5週：神經影像課前預習（IVDD／ANNPE／脊椎黏連性關節病／椎間盤脊椎炎／寰樞椎不穩定）；第6週：消化道臨床檢查與影像；第7週：犬貓完整口腔評估與治療COHAT；第8週：實驗動物影像與影像中心設計；第9週臨床檢查：物理檢查、檢體採集；期末範圍第10週：骨科 Locomotor（骨科理學檢查、骨骼影像與骨科疾病）；第13週：胸腔X光（氣管與肺紋理；心臟、胸膜腔、縱膈與心超）、基本眼科診斷；第14週：泌尿道影像（腎臟與輸尿管；膀胱、尿道與生殖系統）；第15週：異寵影像（兔與天竺鼠、鳥類、爬蟲類）" }
    ]
  },
  {
    id: "大三",
    label: "大三",
    icon: "💉",
    url: "index.html",
    topics: [
      { title: "獸醫病理學及實習", url: "大三/獸醫病理學及實習/index.html", desc: "尚無筆記" },
      { title: "獸醫臨床病理學及實習", url: "大三/獸醫臨床病理學及實習/index.html", desc: "尚無筆記" },
      { title: "獸醫藥理學", url: "大三/獸醫藥理學/index.html", desc: "已整理 35 個主題（抗原蟲與殺蟲劑講義待補）：總論、中樞神經、麻醉與鎮靜、鴉片類、抗癲癇、自主神經三類、心血管與凝血、Autacoids、腸胃道、NSAID、抗生素四類、抗黴菌、抗病毒、抗寄生蟲（抗蠕蟲）、消毒劑、利尿劑、腦下垂體／甲狀腺／胰臟、類固醇、性腺、抗癌；另含藥品索引" },
      { title: "獸醫針灸學", url: "大三/獸醫針灸學/index.html", desc: "尚無筆記" },
      { title: "獸醫麻醉學及實習", url: "大三/獸醫麻醉學及實習/index.html", desc: "尚無筆記" },
      { title: "獸醫公共衛生", url: "大三/獸醫公共衛生/index.html", desc: "尚無筆記" }
    ]
  },
  {
    id: "大二",
    label: "大二",
    icon: "📝",
    url: "index.html",
    topics: [
      { title: "獸醫生理學", url: "總複習/獸醫生理學/index.html", desc: "已整理 22 / 22 主題：全部完成" }
    ]
  },
  {
    id: "大一",
    label: "大一",
    icon: "📔",
    url: "index.html",
    topics: [
      { title: "獸醫解剖學", url: "總複習/解剖生理學/index.html", desc: "已整理 11 / 11 主題：骨骼、關節、肌肉（含四肢）、神經、特殊感覺、生殖、禽類解剖、循環、消化、呼吸、泌尿系統" }
    ]
  },
  {
    id: "Textbook",
    label: "Textbook",
    icon: "📚",
    url: "index.html",
    topics: [
      { title: "犬貓正常影像解剖圖譜", url: "Textbook/犬貓正常影像解剖圖譜/index.html", desc: "Atlas of Normal Radiographic Anatomy and Anatomic Variants in the Dog and Cat, 3rd Ed.（Thrall & Robertson）依章節整理，已完成第3章：脊椎、第7章：腹腔" },
      { title: "犬隻解剖實習指南", url: "Textbook/犬隻解剖實習指南/index.html", desc: "Miller's Guide to the Dissection of the Dog, 8th Ed.（Evans & de Lahunta）依章節整理的原創筆記＋自繪示意圖，已完成第1章：解剖學術語" }
    ]
  },
  {
    id: "國考",
    label: "國考",
    icon: "🎯",
    url: "國考/index.html",
    topics: [
      { title: "獸醫病理學", url: "國考/獸醫病理學/index.html", desc: "歷屆試題 97–115 年 2560 題（練習系統、錯題本）" },
      { title: "獸醫藥理學", url: "國考/獸醫藥理學/index.html", desc: "歷屆試題 97–115 年 2560 題（練習系統、錯題本）" },
      { title: "獸醫實驗診斷學", url: "國考/獸醫實驗診斷學/index.html", desc: "歷屆試題 97–115 年 2560 題（練習系統、錯題本）" },
      { title: "獸醫普通疾病學", url: "國考/獸醫普通疾病學/index.html", desc: "歷屆試題 97–115 年 2560 題（練習系統、錯題本）" },
      { title: "獸醫傳染病學", url: "國考/獸醫傳染病學/index.html", desc: "歷屆試題 2560 題（練習系統、錯題本）、豬病學統整（歷屆國考題 607 題含詳解）、禽病學統整（554 題）、反芻動物疾病學統整（320 題）、水產動物疾病學統整（362 題）、統整表格" },
      { title: "獸醫公共衛生學", url: "國考/獸醫公共衛生學/index.html", desc: "歷屆試題 97–115 年 2560 題（練習系統、錯題本）" },
      { title: "跨科專題", url: "國考/專題/index.html", desc: "病毒科與核酸類型、大腸桿菌致病型、瘤胃 pH 與酸中毒、瘤胃蛋白質與氮代謝" }
    ]
  }
];

/* 本機限定分類：資料放在 nav-data-local.js（gitignore，不上傳），
   檔案存在時才會加進 SITE_NAV；公開網站沒有這個檔案，導覽不受影響。 */
if (document.currentScript && document.readyState === 'loading') {
  document.write('<script src="' + document.currentScript.src.replace(/nav-data\.js(\?.*)?$/, 'nav-data-local.js') + '" onerror="this.remove()"><\/script>');
}
