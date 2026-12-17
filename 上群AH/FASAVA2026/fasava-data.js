/* ══════════════════════════════════════════════════════
   FASAVA 2026 課表與講義資料（FASAVA2026/index.html 專用）
   課表抄自官網 Program 頁（使用者截圖，2026-11-04）。
   之後拿到新講義或做好筆記，只要改下面的 MATERIALS，頁面會自己更新。
   ══════════════════════════════════════════════════════ */

/* 科別：key → [中文, English]；順序不影響畫面（畫面依資料多寡排序） */
const FASAVA_SPECIALTIES = {
  dent:   ['牙科與口腔外科', 'Dentistry and Oral Surgery'],
  abx:    ['抗生素治療', 'Antibiotic therapy'],
  rad:    ['放射影像學', 'Radiology'],
  onc:    ['腫瘤學', 'Oncology'],
  tcvm:   ['中獸醫學', 'Chinese Veterinary Medicine'],
  nutr:   ['營養學', 'Nutrition'],
  card:   ['心臟學', 'Cardiology'],
  gi:     ['腸胃學', 'Gastroenterology'],
  cp:     ['臨床病理學', 'Clinical pathology'],
  beh:    ['行為學', 'Behavior'],
  pain:   ['疼痛管理', 'Pain management'],
  neuro:  ['神經學', 'Neurology'],
  oph:    ['眼科學', 'Ophthalmology'],
  endo:   ['內分泌學', 'Endocrinology'],
  derm:   ['皮膚學', 'Dermatology'],
  neph:   ['腎臟學', 'Nephrology'],
  ent:    ['耳鼻喉科', 'Otolaryngology'],
  er:     ['急診', 'Emergency'],
  sts:    ['軟組織外科', 'Soft tissue surgery'],
  tx:     ['輸血醫學', 'Transfusion medicine'],
  resp:   ['呼吸醫學', 'Respiratory medicine'],
  exo:    ['異寵醫學', 'Exotics animal medicine']
};

const FASAVA_ROOMS = ['A', 'B', 'C', 'D', 'F', 'G', 'H'];   // 官網沒有 E 廳

/* 講者的共用寫法，避免同一人在課表裡拼法不一致 */
const S = {
  gawor: ['dent', 'Jerzy Gawor', 'English'],
  wuYC: ['abx', 'Ying-Chen Wu', 'Mandarin'],
  heng: ['rad', 'Hock Gan Heng', 'English'],
  cheng: ['onc', 'Han-Yun (Hannah) Cheng', 'English'],
  xie: ['tcvm', 'Huisheng Xie', 'English'],
  chiang: ['nutr', 'Chih-Fan (Jeff) Chiang', 'Mandarin'],
  mori: ['card', 'Takuya Mori', 'English'],
  nakashima: ['gi', 'Ko Nakashima', 'Japanese–English'],
  lee: ['onc', 'Thomas Lee', 'English'],
  ishida: ['cp', 'Takuo Ishida', 'English'],
  hung: ['card', 'Yong-Wei Hung', 'Mandarin'],
  kim: ['gi', 'Hakhyun Kim', 'Korean–Mandarin'],
  fatjo: ['beh', 'Jaume Fatjo', 'English'],
  steagall: ['pain', 'Paulo Steagall', 'English'],
  hong: ['neuro', 'Hsuan-Ping (Sissy) Hong', 'English'],
  ho: ['onc', 'Rita Ho', 'Mandarin'],
  jeong: ['oph', 'Manbok Jeong', 'Korean–English'],
  song: ['onc', 'Woojin Song', 'Korean–Mandarin'],
  bowen: ['beh', 'Jon Bowen', 'English'],
  su: ['endo', 'Bi-Ling Su', 'Mandarin'],
  wuCY: ['derm', 'Chi-Yen Wu', 'English'],
  jank: ['neph', 'Michal Jank', 'English'],
  morissette: ['cp', 'Eric Morissette', 'English'],
  liu: ['ent', 'Nai-Chieh Liu', 'English'],
  kobayashi: ['oph', 'Yoshitaka Kobayashi', 'English'],
  yamashita: ['neph', 'Saori Kobayashi-Yamashita', 'Japanese–English'],
  boyd: ['er', 'Corrin Boyd', 'English'],
  lai: ['sts', 'Grace Peichun Lai', 'English'],
  mills: ['beh', 'Daniel S Mills', 'English'],
  cote: ['card', 'Etienne Côté', 'English'],
  simpson: ['gi', 'Kenneth W. Simpson', 'English'],
  chang: ['neuro', 'Ya-Pei Chang', 'Mandarin'],
  manfred: ['exo', 'Manfred Hochleithner', 'English'],
  baranidharan: ['tx', 'GR Baranidharan', 'English'],
  lin: ['resp', 'Chung-Hui (Joan) Lin', 'Mandarin'],
  claudia: ['exo', 'Claudia Hochleithner', 'English']
};

/* 每個 session 列依序對應 FASAVA_ROOMS：A B C D F G H */
const FASAVA_DAYS = [
  {
    id: '1031', label: '10/31（六）', en: 'Sat', title: '第一天',
    rows: [
      { time: '09:00–10:00', cells: [S.gawor, S.wuYC, S.heng, S.cheng, S.xie, S.chiang, S.mori] },
      { time: '10:00–10:15', note: '休息' },
      { time: '10:15–11:15', cells: [S.gawor, S.wuYC, S.heng, S.cheng, S.xie, S.chiang, S.mori] },
      { time: '11:15–11:30', note: '休息' },
      { time: '11:30–12:30', note: '開幕典禮 Opening Ceremony', sub: 'TaiNEX 2，4F', event: true },
      { time: '12:30–14:00', note: '午餐 · 營養特別場 Nutrition Special Event', sub: 'Stanley Marks，開幕典禮後 4F', event: true },
      { time: '14:00–15:30', cells: [S.gawor, S.nakashima, S.heng, S.lee, S.ishida, S.chiang, S.mori] },
      { time: '15:30–16:00', note: '休息' },
      { time: '16:00–17:30', cells: [S.gawor, S.nakashima, S.heng, S.lee, S.ishida, S.chiang, S.mori] },
      { time: '18:00–20:00', note: '歡迎晚會 Welcome Party', sub: 'TaiNEX 2，4F', event: true }
    ]
  },
  {
    id: '1101', label: '11/1（日）', en: 'Sun', title: '第二天',
    rows: [
      { time: '09:00–10:30', cells: [S.hung, S.kim, S.fatjo, S.steagall, S.hong, S.ho, S.jeong] },
      { time: '10:30–11:00', note: '休息' },
      { time: '11:00–12:30', cells: [S.hung, S.song, S.bowen, S.steagall, S.hong, S.ho, S.jeong] },
      { time: '12:30–14:00', note: '午餐 · 營養特別場 Nutrition Special Event', sub: 'Stanley Marks，7F Hall A', event: true },
      { time: '14:00–15:30', cells: [S.su, S.wuCY, S.jank, S.morissette, S.liu, S.ho, S.kobayashi] },
      { time: '15:30–16:00', note: '休息' },
      { time: '16:00–17:30', cells: [S.su, S.wuCY, S.yamashita, S.morissette, S.liu, S.ho, S.kobayashi] },
      { time: '18:30–21:30', note: '晚宴 Gala Dinner', sub: 'TaiNEX 2，4F', event: true }
    ]
  },
  {
    id: '1102', label: '11/2（一）', en: 'Mon', title: '第三天',
    rows: [
      { time: '09:00–10:30', cells: [S.boyd, S.lai, S.mills, S.cote, S.simpson, S.chang, S.manfred] },
      { time: '10:30–11:00', note: '休息' },
      { time: '11:00–12:30', cells: [S.boyd, S.lai, S.mills, S.cote, S.simpson, S.chang, S.manfred] },
      { time: '12:30–14:00', note: '午餐 · 營養特別場 Nutrition Special Event', sub: 'Stanley Marks，7F Hall A', event: true },
      { time: '14:00–15:30', cells: [S.boyd, S.lai, S.mills, S.cote, S.baranidharan, S.lin, S.claudia] },
      { time: '15:30–16:00', note: '休息' },
      { time: '16:00–17:30', cells: [S.boyd, S.lai, S.mills, S.cote, S.baranidharan, S.lin, S.claudia] },
      { time: '17:30–18:00', note: '閉幕典禮 Closing Ceremony', sub: 'TaiNEX 2，4F', event: true }
    ]
  }
];

/* 講義與筆記，用講者英文名當 key。
   notes：已做好的筆記頁；status 不填代表已依講義整理完；sessions 填這份筆記對應哪幾節（日期|廳|節），
   課表上那幾格點了會直接開筆記，沒填的格子照舊開視窗。
   講義／錄音／逐字稿不寫在這裡：放進 DVM/2026 Fasava/ 對應的節資料夾後，
   跑 python3 DVM-note/_scripts/build_fasava_files.py 重建 fasava-files.js。
   talks：官網列出的講題（有抄到才填）。 */
const FASAVA_MATERIALS = {
  'Eric Morissette': {
    notes: [
      { title: 'AI輔助臨床病理-原理採樣與病例（第 3、4 節）', url: '研討會/AI輔助臨床病理-原理採樣與病例.html', sessions: ['1101|D|3', '1101|D|4'] }
    ]
  },
  'Daniel S Mills': {
    notes: [
      { title: '行為問題的門診處理與評估架構（第 1、3 節）', url: '研討會/行為問題的門診處理與評估架構.html', sessions: ['1102|C|1', '1102|C|3'] },
      { title: '疼痛與行為問題（第 2 節）', url: '研討會/疼痛與行為問題.html', sessions: ['1102|C|2'] },
      { title: '行為的遺傳與早期經驗迷思（第 4 節）', url: '研討會/行為的遺傳與早期經驗迷思.html', sessions: ['1102|C|4'] }
    ]
  },
  'Ya-Pei Chang': {
    notes: [
      { title: '椎間盤疾病有什麼新知（第 1 節）', url: '研討會/椎間盤疾病有什麼新知.html', sessions: ['1102|G|1'] },
      { title: '貓癲癇的診斷與治療新知（第 2 節）', url: '研討會/貓癲癇的診斷與治療新知.html', sessions: ['1102|G|2'] }
    ]
  },
  'Etienne Côté': {
    notes: [
      { title: '貓心肌病的分類分期與擬表型（第 1 節）', url: '研討會/貓心肌病的分類分期與擬表型.html', sessions: ['1102|D|1'] },
      { title: '貓心肌病的診斷（第 2 節）', url: '研討會/貓心肌病的診斷.html', sessions: ['1102|D|2'] },
      { title: '貓心肌病的治療（第 3 節）', url: '研討會/貓心肌病的治療.html', sessions: ['1102|D|3'] },
      { title: '貓心臟病例討論（第 4 節）', url: '研討會/貓心臟病例討論.html', sessions: ['1102|D|4'] }
    ]
  },
  'Rita Ho': {
    notes: [
      { title: '從診斷到化療：家醫科的腫瘤照護（第 1 節）', url: '研討會/從診斷到化療-家醫科的腫瘤照護.html', sessions: ['1101|G|1'] },
      { title: '犬貓淋巴癌的診斷與治療（第 2 節）', url: '研討會/犬貓淋巴癌的診斷與治療.html', sessions: ['1101|G|2'] },
      { title: '破解犬貓肥大細胞瘤（第 3 節）', url: '研討會/破解犬貓肥大細胞瘤.html', sessions: ['1101|G|3'] },
      { title: '看懂犬貓骨肉瘤（第 4 節）', url: '研討會/看懂犬貓骨肉瘤.html', sessions: ['1101|G|4'] }
    ]
  },
  'Jon Bowen': {
    notes: [
      { title: '貓行為問題與費洛蒙（第 2 節）', url: '研討會/貓行為問題與費洛蒙.html', sessions: ['1101|C|2'] }
    ]
  },
  'Jaume Fatjo': {
    notes: [
      { title: '犬行為問題與費洛蒙（第 1 節）', url: '研討會/犬行為問題與費洛蒙.html', sessions: ['1101|C|1'] }
    ]
  },
  'Chi-Yen Wu': {
    notes: [
      { title: '皮膚結節、膿瘍與廔管的診斷思路（第 3 節）', url: '研討會/皮膚結節膿瘍與廔管的診斷思路.html', sessions: ['1101|B|3'] },
      { title: '犬貓皮膚科急症（第 4 節）', url: '研討會/犬貓皮膚科急症.html', sessions: ['1101|B|4'] }
    ]
  },
  'Hakhyun Kim': {
    notes: [
      { title: '犬慢性發炎性腸病的實務診治（第 1 節）', url: '研討會/犬慢性發炎性腸病的實務診治.html', sessions: ['1101|B|1'] }
    ]
  },
  'Bi-Ling Su': {
    notes: [
      { title: '犬貓糖尿病的轉型（第 3 節）', url: '研討會/犬貓糖尿病的轉型.html', sessions: ['1101|A|3'] }
    ]
  },
  'Yong-Wei Hung': {
    notes: [
      { title: '犬貓心臟病診斷與治療新知（第 1 節）', url: '研討會/犬貓心臟病診斷與治療新知.html', sessions: ['1101|A|1'] }
    ]
  },
  'Takuo Ishida': {
    notes: [
      { title: '血液抹片判讀：白血球、紅血球與血小板（第 1 講）', url: '研討會/血液抹片判讀-白血球紅血球與血小板.html', sessions: ['1031|F|3'] },
      { title: '血液抹片判讀病例集（第 2 講）', url: '研討會/血液抹片判讀病例集.html', sessions: ['1031|F|4'] }
    ]
  },
  'Huisheng Xie': {
    notes: [
      { title: '犬貓疼痛的針灸治療（第 1 節）', url: '研討會/犬貓疼痛的針灸治療.html', sessions: ['1031|F|1'] },
      { title: '犬貓腫瘤的針灸與中草藥輔助治療（第 2 節）', url: '研討會/犬貓腫瘤的針灸與中草藥輔助治療.html', sessions: ['1031|F|2'] }
    ]
  },
  'Ying-Chen Wu': {
    notes: [
      { title: '犬貓抗生素治療與抗藥菌（第 1–2 節）', url: '研討會/犬貓抗生素治療與抗藥菌.html', sessions: ['1031|B|1', '1031|B|2'] }
    ]
  },
  'Jerzy Gawor': {
    notes: [
      { title: '錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用（第 1 節）', url: '研討會/錐狀射束CT在獸醫牙科的應用.html', sessions: ['1031|A|1'] },
      { title: '犬貓口腔、牙齒、顏面與頭部外傷處理（第 3 節）', url: '研討會/犬貓口腔顏面與頭部外傷處理.html', sessions: ['1031|A|3'] }
    ]
  },
  'Han-Yun (Hannah) Cheng': {
    notes: [
      { title: '犬癌症的酪胺酸激酶抑制劑（TKI）（第 1 節）', url: '研討會/犬癌症的酪胺酸激酶抑制劑TKI.html', sessions: ['1031|D|1'] },
      { title: '獸醫腫瘤的免疫檢查點抑制劑（ICI）（第 2 節）', url: '研討會/獸醫腫瘤的免疫檢查點抑制劑.html', sessions: ['1031|D|2'] }
    ]
  },
  'Takuya Mori': {
    talks: [
      '10/31 09:00 獸醫心臟外科概況與現況：體外循環、心肌保護、麻醉考量',
      '10/31 10:15 進階技術：體外循環實務與圍手術期管理',
      '10/31 14:00 犬二尖瓣成形術：手術技巧、策略與臨床結果',
      '10/31 16:00 術後管理與長期預後：先天性心臟病手術、貓的心臟手術、未來展望'
    ],
    notes: [
      { title: '犬貓心臟手術：體外循環、心肌保護與麻醉（第 1、2 節）', url: '研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html', sessions: ['1031|H|1', '1031|H|2'] },
      { title: '犬二尖瓣修復術（MVP）：適應症、技術與結果（第 3 節）', url: '研討會/犬二尖瓣修復術MVP-適應症技術與結果.html', sessions: ['1031|H|3'] },
      { title: '先天性心臟病與貓的心臟手術（第 4 節）', url: '研討會/先天性心臟病與貓的心臟手術.html', sessions: ['1031|H|4'] }
    ]
  },
  'Manbok Jeong': {
    notes: [
      { title: '犬貓角膜顏色：診斷與治療', url: '研討會/犬貓角膜顏色診斷與治療.html', sessions: ['1101|H|1', '1101|H|2'] }
    ]
  },
  'Yoshitaka Kobayashi': {
    notes: [
      { title: '貓眼的獨特性：眼表、虹膜與眼底疾病', url: '研討會/貓眼的獨特性-眼表虹膜與眼底.html', sessions: ['1101|H|3'] },
      { title: '柴犬的眼睛：白內障、青光眼與角膜內皮炎', url: '研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html', sessions: ['1101|H|4'] }
    ]
  },
  'Manfred Hochleithner': {
    notes: [
      { title: '鸚鵡醫學：幼雛、老年與腫瘤', url: '研討會/鸚鵡醫學-幼雛老年與腫瘤.html', status: '預習版：課後未補' },
      { title: '異寵超音波：從入門到進階', url: '研討會/異寵超音波-從入門到進階.html', status: '預習版：課後未補' }
    ]
  },
  'Claudia Hochleithner': {
    notes: []
  },
  'Paulo Steagall': {
    notes: [
      { title: '慢性疼痛評估與抗 NGF 單株抗體（第 1 節）', url: '研討會/慢性疼痛評估與抗NGF單株抗體.html', sessions: ['1101|D|1'] },
      { title: '慢性疼痛藥物治療：證據整理（第 2 節）', url: '研討會/慢性疼痛藥物治療-證據整理.html', sessions: ['1101|D|2'] }
    ]
  },
  'Corrin Boyd': {
    notes: [
      { title: '急診實證醫學：研究設計與四篇近期論文（第 1 節）', url: '研討會/急診實證醫學-研究設計與近期論文.html', sessions: ['1102|A|1'] },
      { title: '出血性休克與輸液治療（第 2、4 節）', url: '研討會/出血性休克與輸液治療.html', sessions: ['1102|A|2', '1102|A|4'] },
      { title: '急診床邊超音波 POCUS（第 3 節）', url: '研討會/急診床邊超音波POCUS-三個病例.html', sessions: ['1102|A|3'] }
    ]
  },
  'Michal Jank': {
    notes: [
      { title: '慢性腎病的營養管理（第 3 節）', url: '研討會/慢性腎病的營養管理-磷蛋白質與預防.html', sessions: ['1101|C|3'] }
    ]
  },
  'Saori Kobayashi-Yamashita': {
    notes: [
      { title: '貓多囊腎 ADPKD：診斷、預後與營養（第 4 節）', url: '研討會/貓多囊腎ADPKD-診斷預後與營養.html', sessions: ['1101|C|4'] }
    ]
  },
  'Kenneth W. Simpson': {
    notes: [
      { title: '犬貓慢性腸病的飲食治療（第 1 節）', url: '研討會/犬貓慢性腸病的飲食治療.html', sessions: ['1102|F|1'] },
      { title: '犬慢性腸病：菌叢調節與抗生素（第 2 節）', url: '研討會/犬慢性腸病-菌叢調節與抗生素.html', sessions: ['1102|F|2'] }
    ]
  },
  'GR Baranidharan': {
    notes: [
      { title: '犬貓貧血與輸血實務（第 3 節）', url: '研討會/犬貓貧血與輸血實務.html', sessions: ['1102|F|3'] },
      { title: '出血犬的凝血異常與血品選擇（第 4 節）', url: '研討會/出血犬的凝血異常與血品選擇.html', sessions: ['1102|F|4'] }
    ]
  },
  'Grace Peichun Lai': {
    notes: [
      { title: '喉麻痺 GOLPP 與環咽肌弛緩不能（第 1 節）', url: '研討會/喉麻痺GOLPP與環咽肌弛緩不能.html', sessions: ['1102|B|1'] },
      { title: '橫膈疝氣與胸腔創傷（第 2 節）', url: '研討會/橫膈疝氣與胸腔創傷.html', sessions: ['1102|B|2'] },
      { title: '肝葉切除與肝外門脈分流（第 3、4 節）', url: '研討會/肝葉切除與肝外門脈分流.html', sessions: ['1102|B|3', '1102|B|4'] }
    ]
  },
  'Hock Gan Heng': {
    notes: [
      { title: '犬貓胸腔 X 光：避免誤判與咳嗽評估（第 1、4 節）', url: '研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html', sessions: ['1031|C|1', '1031|C|4'] },
      { title: '犬貓腹腔 X 光：基本功與嘔吐評估（第 2、3 節）', url: '研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html', sessions: ['1031|C|2', '1031|C|3'] }
    ]
  },
  'Chung-Hui (Joan) Lin': {
    notes: [
      { title: '犬貓呼吸照護：氣道、肺臟與心臟的挑戰（第 3、4 節）', url: '研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html', sessions: ['1102|G|3', '1102|G|4'] }
    ]
  }
};

/* 只有短摘要（1–2 頁）的場次：先不做筆記，課表上標「摘要・待整理」，之後再回來看（使用者 2026-12-03 指示） */
const FASAVA_PENDING = {
  '1031|B|3': '只有 2 頁 Hill’s 研討會摘要',
  '1031|B|4': '只有 2 頁 Hill’s 研討會摘要',
  '1031|G|1': '只有 1 頁摘要',
  '1031|G|2': '只有 1 頁摘要',
  '1031|G|3': '只有 1 頁摘要',
  '1031|G|4': '只有 1 頁摘要',
  '1101|A|2': '只有 2 頁講義',
  '1101|F|1': '只有 1 頁課程概要',
  '1101|F|2': '只有 1 頁課程概要',
  '1101|F|3': '只有 2 頁 proceedings',
  '1101|F|4': '只有 2 頁 proceedings'
};
