"""反芻動物疾病學期末讀書地圖：借禽病學 期末讀書地圖.html 的外殼與白板程式，換成反芻期末（week09–13）的資料與文字。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/study_map/build_map.py
卡片內容取自 week09–13 筆記與期末考古；分群、連線、讀書順序為整理者建議。
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[5]
SRC = ROOT / 'DVM-note/大四上/禽病學/期末讀書地圖.html'
SUB = ROOT / 'DVM-note/大四上/反芻動物疾病學'
OUT = SUB / '期末讀書地圖.html'
W = {9: 'week09_非傳染性腸胃道疾病.html', 10: 'week10_運動器疾病.html', 11: 'week11_代謝疾病.html',
     12: 'week12_乳牛疾病.html', 13: 'week13_牛雌性生殖道疾病.html', 0: '期末考古.html'}

CL = {
    'tool': {'n': '余品奐・酸鹼、輸液、尿檢', 'col': 'slate'},
    'neo': {'n': '余品奐・新生仔畜', 'col': 'green'},
    'sheep': {'n': '余品奐・羊的營養代謝', 'col': 'amber'},
    'fore': {'n': '前胃（瘤胃、網胃）', 'col': 'rust'},
    'abo': {'n': '皺胃、小腸、盲腸', 'col': 'amber'},
    'trans': {'n': '轉換期乳牛', 'col': 'gold'},
    'loco': {'n': '起不來的牛（運動器）', 'col': 'slate'},
    'repro': {'n': '雌性生殖道', 'col': 'green'},
    'hub': {'n': '共同起點', 'col': 'rust'},
}


def six(who, mech, see, conf, tx, exam):
    out = [['誰、何時', who], ['機轉', mech], ['看到什麼', see], ['怎麼確認', conf], ['怎麼處理', tx]]
    if exam:
        out.append(['怎麼考', exam])
    return out


# (id, 標題, 副標, 群組, 週, 節, 內容)
CARDS = [
 # ── 余品奐 week11 ──
 ('calc', '血氣判讀與 HCO₃ 計算', 'pH → 原發 → 代償', 'tool', 11, 'calc', [
   ['判讀順序', 'pH（酸血／鹼血）→ 看 HCO₃ 與 pCO₂ 誰跟 pH 同方向（代謝性／呼吸性）→ 另一個有沒有往反方向動（代償）'],
   ['公式', 'HCO₃（mEq）＝鹼缺乏 × 體重 × <strong>0.6（新生兒）／0.3（成年）</strong>'],
   ['補水', '脫水 % × 體重（kg）＝L；維持量 2–4 mL/kg/hr 或 50 mL/kg/day'],
   ['選輸液', '酸中毒 → 含鹼（Lactated Ringer’s、HCO₃）；鹼中毒 → 0.9% NaCl（高氯）'],
   ['怎麼考', '2025 余 10–15 整組題組：pH 7.63、HCO₃ 37.7、BE +16 → 代謝性鹼中毒、選 NaCl、算一日量、預估呼吸變慢']]),
 ('fluid', '口服輸液與腸外營養', '口服便宜安全、PPN 併發症', 'tool', 11, 'fluid', [
   ['口服輸液', '輕中度缺失有效、便宜、<strong>比 IV 安全</strong>（不易低血鉀、低血磷）'],
   ['腸外營養', '適應症＝厭食 &gt; 3 天'],
   ['併發症', '高血糖、脂血症、低血鉀、再餵食症候群、敗血症、靜脈炎'],
   ['怎麼考', '2025 余 3「何者不是 PPN 併發症」；余 4 投藥途徑']]),
 ('ua', '尿檢', '反芻獸尿是鹼性', 'tool', 11, 'ua', [
   ['正常', 'USG &gt; 1.025 有濃縮能力；pH <strong>7.5–8.5</strong>（鹼性）'],
   ['反常性酸尿', '代謝性鹼中毒卻排酸尿 → <strong>皺胃或近端腸道阻塞</strong>（不是盲腸結腸）'],
   ['陷阱', '鹼性尿 → 蛋白偽陽性；腎糖閾 81 mg/dL；試紙驗不到 BHB'],
   ['怎麼考', '2025 余 1 尿 pH、余 2 色素尿']]),
 ('fpt', '被動免疫失敗 FPT', '不經胎盤、800 mg/dL', 'neo', 11, 'fpt', six(
   '新生犢牛、羔羊；生後 24 小時內', '反芻獸免疫球蛋白<strong>不經胎盤</strong>，全靠初乳', '易感染、敗血症、下痢',
   '1 日齡 IgG 要 800 mg/dL', '口服初乳 24 小時內、體重 5%、第 4 與 12 小時；IV／IP 免疫球蛋白或血漿 10% 體重', '2025 余 5 被動免疫何者錯誤')),
 ('sepsis', '新生兒敗血症', '腸道是主要途徑', 'neo', 11, 'sepsis', six(
   '被動免疫失敗的新生兒', '腸道是主要入侵途徑（臍帶「被過度強調」）', '精神差、吸乳差、關節、眼前房、腦膜',
   '不等培養結果先治療', 'ceftiofur 1–2.2 mg/kg IM SID–BID；flunixin 1–2 mg/kg IM SID 2–3 天', '藥物劑量與途徑')),
 ('diarrhea', '新生兒下痢', '脫水＋代謝性酸中毒', 'neo', 11, 'diarrhea', six(
   '小羊死亡原因 46%', '等張液流失 → 脫水；HCO₃ 流失 → <strong>代謝性酸中毒</strong>', '脫水、精神沉鬱、站不起來',
   '依精神、脫水、pH、鹼缺乏分四級；脫水白蛋白「高」', '輕中度口服輸液；重度 IV、補 HCO₃（係數 0.6）', '算補水與 HCO₃')),
 ('sacid', '瘤胃酸中毒（羊）', '尿 pH 5–6', 'sheep', 11, 'acidosis', six(
   '吃太多精料後 12 小時內', '同牛的乳酸酸中毒', '瘤胃停滯、脫水；山羊少見蹄葉炎',
   '瘤胃液 pH &lt; 5.5；尿 pH 5–6（<strong>一致性</strong>酸尿）', '處理病因、<strong>瘤胃液移植</strong>、矯正酸中毒', '2025 余 6 小羊代謝病')),
 ('entero', '腸毒血症', 'C. perfringens D 型', 'sheep', 11, 'entero', six(
   '綿羊、山羊；常在菌過度增殖', '<em>Clostridium perfringens</em>（G+ 桿菌）；山羊 <strong>D 型最常見</strong>', '綿羊小羊神經症狀為主；山羊小羊下痢腹痛為主',
   '病史＋剖檢', 'C、D 型抗毒素；疫苗', '綿羊 vs 山羊症狀')),
 ('stetany', '低血鈣與低血鎂（羊）', '產前後、妊娠毒血症', 'sheep', 11, 'tetany', six(
   '產前數週到產後 2 週，發生率 5%；常和妊娠毒血症同時', '低血鎂＝高鉀低鈉飼料、高乳量', '顫抖、倒臥、抽搐',
   '血鈣、血鎂', '20% 葡萄糖酸硼鈣 30–60 mL，<strong>5–7 分鐘 IV、監測心律</strong>，或 SC；低血鎂：4–5% 氯化鎂＋20% 葡萄糖酸硼鈣 50 mL IV', '濃度、量、速度、監測')),
 # ── 許凱程 week09 ──
 ('indig', '急性消化不良', '輕度只有低血鈣', 'fore', 9, 'indigestion', six(
   '換料、飼料品質差', '前胃運動減少', '食慾、乳量下降，瘤胃收縮弱',
   '輕度：<strong>低血鈣是唯一預期的生化異常</strong>', '口服瀉劑／瘤胃促動劑＋注射鈣（講義未寫途徑）', '鑑別：原發性酮症')),
 ('lactic', '急性乳酸酸中毒', 'S. bovis、pH 4.5–5.0', 'fore', 9, 'lactic', six(
   '突然吃太多易發酵精料', '<em>Streptococcus bovis</em> 產乳酸 → 瘤胃 pH 4.5–5.0 → 滲透壓吸水', '脫水、瘤胃停滯；<strong>2–6 週後蹄葉炎</strong>',
   '瘤胃 pH；<strong>代謝性酸中毒</strong>；存活 &gt; 24 小時 pH 回 6.5–7.0', '依嚴重度：瘤胃切開、輸液與 HCO₃', '許凱程歷屆：瘤胃過酸')),
 ('sara', 'SARA', '亞急性、量最低點', 'fore', 9, 'sara', six(
   '泌乳牛', '瘤胃 pH 反覆偏低 → 小區域黏膜受損', '<strong>肝膿瘍、後腔靜脈栓塞</strong>、乳脂下降、蹄葉炎',
   '量 pH 抓最低點：分開餵 2–4 小時、TMR 6–8 小時', '調整精粗比與有效纖維', '量 pH 時機')),
 ('bloat', '瘤胃鼓脹', '泡沫性 vs 游離氣體性', 'fore', 9, 'bloat', six(
   '泡沫性＝豆科青草；游離氣體性＝食道阻塞等', '泡沫包住氣體排不出 vs 氣體排出路徑受阻', '左腹上方脹',
   '<strong>胃管能放氣＝游離氣體性；不能＝泡沫性</strong>', '泡沫性：界面活性劑、緊急瘤胃切開；套管針穿刺原則上<strong>禁忌</strong>', '許凱程歷屆：鼓脹')),
 ('trp', '創傷性網胃腹膜炎 TRP', '鐵絲 5–15 cm', 'fore', 9, 'hardware', six(
   '懷孕末期易穿孔', '鐵絲 5–15 cm、鐵釘穿出網胃', '疼痛、拱背、不願走',
   '<strong>低氯、低鉀、代謝性鹼中毒</strong>', '口服磁鐵、抗生素、限制活動', '後遺症：心包炎、迷走神經性消化不良')),
 ('vagus', '迷走神經性消化不良', 'L 形瘤胃、心搏過緩', 'fore', 9, 'vagus', six(
   'TRP 等損傷迷走神經後', '前胃／皺胃排空受阻', '從後面看<strong>左上、左下、右下</strong>脹；<strong>心搏過緩</strong>',
   '左側剖腹＋瘤胃切開確診；鹼中毒', '依病因', '腹部輪廓與心跳')),
 ('lda', '皺胃移位 LDA／RDA', '泌乳前 6 週', 'abo', 12, 'da', six(
   '幾乎只見於乳牛；LDA 在泌乳前 6 週', '皺胃運動低下＋產氣', '乳量降 30–50%；左側 ping',
   'ping 位置（week09 只有照片）', 'RDA 後可能扭轉（講義照片）', 'LDA 發生時間與病因')),
 ('ulcer', '皺胃潰瘍', '黑便、禁 NSAIDs', 'abo', 9, 'abomasum', six(
   '泌乳前 4–6 週最多', '出血型 vs 穿孔型', '出血型＝黑便、蒼白、PCV 低；穿孔型＝腹膜炎',
   'PCV、糞便潛血', '<strong>禁用皮質類固醇與 NSAIDs</strong>；大量出血輸全血 4–6 L', '禁忌藥物')),
 ('impact', '皺胃阻塞', '續發較多、預後差', 'abo', 9, 'impaction', six(
   '續發性較常見', 'TRP、穿孔潰瘍造成的腹膜炎最常見', '右下腹脹、少糞',
   '低氯低鉀代謝性鹼中毒', '腹膜炎續發者預後差', '原發 vs 續發')),
 ('si', '小腸阻塞', '右下腹脹、沒有糞便', 'abo', 9, 'si', six(
   '扭轉、套疊、出血性腸道症候群（HBS 最常見）', '腸道完全阻塞', '急性厭食、<strong>右下腹脹</strong>、腹痛、<strong>沒有糞便</strong>',
   '還有大量排便的牛不是小腸阻塞', '<strong>只能右側剖腹</strong>', '與消化不良鑑別')),
 ('cecum', '盲腸擴張與扭轉', '直腸一進去就摸到', 'abo', 9, 'cecum', six(
   '泌乳早期', '盲腸氣體與內容物蓄積', '右側 ping',
   '直腸檢查一進去就摸到', '依心跳、糞便、脫水、腹脹、腹痛決定內科或右側剖腹；<strong>預後好</strong>', '內科 vs 手術條件')),
 # ── week12 ──
 ('big4', '四大疾病與三大傳染病', 'Big 4、TB／Johne’s／BEF', 'trans', 12, 'big4', [
   ['Big 4', '乳房炎（mastitis）、跛行（lameness）、繁殖（fertility）、代謝疾病（metabolic diseases）'],
   ['USDA 2007', '生產者認為最重要：臨床型乳房炎 16.5%、跛行 14.0%、不孕 12.9%'],
   ['台灣三大傳染病', '結核病（TB）、副結核病（Johne’s）、牛流行熱（BEF）'],
   ['怎麼考', '2025 許 6 英文填空']]),
 ('lame', '跛行與蹄葉炎', '後肢外側蹄', 'trans', 12, 'lameness', [
   ['重點', '<strong>≥ 90% 在蹄</strong>；後肢外側蹄最多；水泥地 → 機械性蹄葉炎'],
   ['預防', '每年修蹄 1–2 次；精粗比太低 → 蹄葉炎'],
   ['連到', '乳酸酸中毒 2–6 週後、SARA 都會造成蹄葉炎']]),
 ('neb', 'NEB 生化機轉', '丙酸、NEFA、乙醯 CoA', 'trans', 12, 'neb', [
   ['起點', '反芻獸<strong>不從腸道吸收葡萄糖</strong>，靠<strong>丙酸</strong>糖質新生'],
   ['酮體', '丙酸不夠 → 草醯乙酸不足 → 乙醯 CoA 堆積 → 丙酮、乙醯乙酸、BHB'],
   ['脂肪肝', '脂肪分解 → NEFA 進肝；超過處理能力 → TAG 堆積'],
   ['怎麼考', '許凱程歷屆 NEFA 圖挖空（模擬考 S 題）']]),
 ('ketosis', '酮症與脂肪肝', 'BHB vs NEFA', 'trans', 12, 'ketosis', six(
   '產後牛約 15%', 'NEB → 酮體（BHB）；NEFA 過量 → 脂肪肝', '食慾降、乳量降；呼氣甜味',
   '酮症看 BHB；脂肪肝確診靠<strong>肝臟切片</strong>', '補充：50% 葡萄糖 IV、丙二醇 PO', '酮症 vs 脂肪肝')),
 ('milkfever', '乳熱', '分娩前 24 h 到產後 72 h', 'trans', 12, 'milkfever', six(
   '經產乳牛；分娩前 24 小時到產後 72 小時；約 8%', '泌乳開始的大量鈣需求', '倒臥、肌肉無力、冷',
   '血鈣', '預防：產前一個月調鈣磷比、<strong>產前低鉀</strong>、陰離子鹽', '發生時間與預防')),
 ('grass', '青草痙攣', '鉀干擾鎂吸收', 'trans', 12, 'tetany', six(
   '放牧牛', '單純型＝缺鎂；複雜型＝<strong>鉀干擾瘤胃吸收鎂</strong>（鉀 &gt; 3.5% DM）', '興奮、痙攣',
   '血鎂', '急救 IV 鎂＋鈣，80% 一次治療恢復', '鉀的角色')),
 ('rp', '胎衣滯留', '產後 8–12 小時', 'trans', 12, 'rp', six(
   '控制在 &lt; 10%', '應在產後 8–12 小時排出', '胎衣垂在陰門外',
   '超過 8–12 小時未排出', '預防：45–60 天乾乳期均衡飼料、運動、乾淨產房', '危險因子：子宮感染、<strong>雙胞胎（主要原因）</strong>、低血鈣、熱緊迫、難產、皮質類固醇引產')),
 # ── week10 ──
 ('downer', '倒牛 Downer cow', '治療無反應的乳熱', 'loco', 10, 'downer', six(
   '主因：治療無反應的乳熱（低血鈣）；難產、外傷', '硬地躺 <strong>6 小時</strong>就可能後肢永久神經損傷', '血鈣正常也起不來',
   '<strong>CK &gt; 100,000 或 AST &gt; 10,000 IU/L 預後極差</strong>', '軟墊、翻身、吊起；處理續發症', '定義、主因、預後切點')),
 ('compart', '腔室症候群', '下方肢缺血', 'loco', 10, 'compartment', six(
   '長時間躺臥的續發症', '下方肢（通常後肢）受壓 → <strong>缺血</strong>', '臀部與脛部腫脹',
   '病史＋腫脹位置', '縮短躺臥、翻身', '2025 許 2：prolonged、ischemia')),
 ('hip', '髖關節脫臼', '前背側 80%', 'loco', 10, 'hip', six(
   '倒牛掙扎滑倒', '三方向：<strong>Cranio-dorsal（80%）</strong>、Cranio-ventral、Caudo-ventral（入閉孔、可經直腸摸到 → 傷閉孔神經）', '患肢長短改變、大轉子位置異常',
   '旋轉股骨有摩擦音；後腹側可經直腸摸到', '<strong>24 小時內</strong>整復預後好；xylazine 鎮靜 → 牽引 → tolazoline IV 催醒；Ehmer 吊帶', '2025 許 3 填方向')),
 ('nerve', '周邊神經麻痺', '閉孔、坐骨、腓、橈、股', 'loco', 10, 'nerve', six(
   '閉孔＝難產；坐骨、腓＝產後；橈＝長時間側臥', '神經受壓或拉傷', '閉孔：<strong>開腳</strong>；坐骨：拖腳；腓：<strong>球節 knuckling、飛節不下沉</strong>；股：四頭肌萎縮',
   '看姿勢', '防滑、限制外展', '2025 許 4 看圖：Obturator／Sciatic／Peroneal；記法「生產堵住（obturate），壓到閉孔，腿往外劈」')),
 ('fracture', '骨折', '&lt; 1 歲最常見', 'loco', 10, 'fracture', six(
   '&lt; 1 歲最常見', '外傷；窄門趕牛 → 腰角骨折', '遠端趾骨骨折劇痛，內側趾受傷 → <strong>交叉站立</strong>',
   '觸診、X 光', '成牛主要長骨骨折通常不治療', '好發年齡、哪些不治療')),
 # ── week13 ──
 ('freemartin', 'Freemartin', '異性雙胎的母牛', 'repro', 13, 'freemartin', six(
   '與公牛雙胎的母犢', '絨毛尿囊膜 28–30 天融合；睪丸（第 45 天）比卵巢先 → AMH 讓穆勒氏管退化、<strong>wolffian</strong> 管發育', '不孕',
   '試管量陰道：5–8 cm vs 正常 13–15 cm（≤ 30 日齡）；最精確＝染色體', '淘汰（不孕）', '2025 許 1：45、wolffian')),
 ('fcyst', '濾泡囊腫', '沒有 LH 高峰、慕雄狂', 'repro', 13, 'cyst', six(
   '高產、NEB、緊迫', '雌激素正回饋失敗 → <strong>沒有 LH 高峰</strong> → 不排卵', '多個、25–60 mm；頻繁發情到<strong>慕雄狂</strong>；尾根抬高',
   '直腸觸診、超音波；壁薄', 'hCG、<strong>GnRH 100 µg</strong>、同步化程式、徒手擠破', '兩種囊腫比較')),
 ('lcyst', '黃體囊腫', 'LH 不足以排卵', 'repro', 13, 'cyst', six(
   '同濾泡囊腫', 'LH 足以黃體化、不足以排卵', '<strong>不發情</strong>',
   '&gt; 25 mm、持續 &gt; 7 天、無黃體、壁 &gt; 3 mm；超音波', '確診前提下 <strong>PGF2α</strong>、徒手擠破', '兩種囊腫比較')),
 ('dystocia', '難產', '初產 2 歲女牛', 'repro', 13, 'dystocia', six(
   '<strong>初產 2 歲女牛</strong>最多', '胎兒過大、胎位異常', '分娩過程延長',
   '產道檢查', '助產、剖腹', '後果：胎衣滯留、子宮感染、產犢間隔延長')),
 ('prolapse', '子宮脫與陰道脫', '產後 24 h vs 乾乳牛', 'repro', 13, 'prolapse', six(
   '子宮脫＝經產牛產後數小時、幾乎都在 24 小時內；陰道脫＝<strong>乾乳牛</strong>', '子宮脫＝低血鈣 → 子宮無力；陰道脫＝過胖、先前分娩受傷', '陰門外脫出物',
   '看脫出的是什麼、時間點', '整復（細節見筆記）', '兩者好發時間與族群')),
 ('abortion', '流產與木乃伊胎', '&lt; 25% 找得到原因', 'repro', 13, 'abortion', six(
   '任何懷孕期', '細菌（Brucella、Leptospira…）、病毒（IBR、BVD、BTV）、原蟲（Neospora）、黴菌、非感染性', '流產、早產、木乃伊胎',
   '只有 <strong>&lt; 25%</strong> 找得到原因；木乃伊胎子宮頸緊閉、胎兒無菌', '依病因', '木乃伊胎兩大原因：<strong>BVD、Neospora</strong>')),
 # ── 共同起點 ──
 ('calving', '分娩、開始泌乳', '轉換期的總開關', 'hub', 12, 'abstract', [
   ['發生什麼', 'DMI 下降 → 能量負平衡；鈣、鎂需求暴增'],
   ['會引出', '酮症、脂肪肝、乳熱 → LDA、胎衣滯留、子宮脫、倒牛；NEB 也和卵巢囊腫有關'],
   ['記法', '產後第一個月出事，先想這條鏈']]),
 ('grain', '精料多、纖維少', '酸中毒的起點', 'hub', 9, 'lactic', [
   ['發生什麼', '易發酵碳水化合物 → 乳酸 → 瘤胃 pH 下降'],
   ['會引出', '急性乳酸酸中毒、SARA、羊的瘤胃酸中毒、蹄葉炎'],
   ['酸鹼', '<strong>代謝性酸中毒</strong>，尿 pH 也酸（一致）']]),
 ('alk', '皺胃排空受阻', '低氯低鉀代謝性鹼中毒', 'hub', 9, 'compare', [
   ['發生什麼', 'HCl 分泌到皺胃卻送不到小腸回收 → Cl⁻、K⁺ 流失，HCO₃ 上升'],
   ['哪些病', 'TRP、迷走神經性消化不良、皺胃阻塞、皺胃移位、十二指腸阻塞'],
   ['尿', '<strong>反常性酸尿</strong>（尿檢余 1）'],
   ['輸液', '0.9% NaCl 補氯（血氣題組余 13）']]),
]

# 版面：每群 (起點 x, 起點 y, 欄數)
LAYOUT = {'tool': (40, 60, 3), 'neo': (668, 60, 3), 'sheep': (1296, 60, 3),
          'fore': (40, 250, 3), 'abo': (668, 250, 3), 'trans': (1296, 250, 3),
          'hub': (472, 500, 3), 'loco': (40, 640, 3), 'repro': (668, 640, 3)}
DX, DY = 196, 110

E = [
 # 因果
 ['grain', 'lactic', 'cause', '突然吃太多精料'], ['grain', 'sara', 'cause', '精粗比失衡'], ['grain', 'sacid', 'cause', '羊的版本'],
 ['lactic', 'lame', 'cause', '2–6 週後蹄葉炎'], ['sara', 'lame', 'cause', '蹄葉炎'], ['lactic', 'calc', 'cause', '代謝性酸中毒'],
 ['sacid', 'ua', 'cause', '一致性酸尿 pH 5–6'],
 ['trp', 'vagus', 'cause', '傷到迷走神經'], ['trp', 'impact', 'cause', '腹膜炎續發'], ['ulcer', 'impact', 'cause', '穿孔潰瘍腹膜炎'],
 ['trp', 'alk', 'cause', '排空受阻'], ['vagus', 'alk', 'cause', '排空受阻'], ['impact', 'alk', 'cause', '排空受阻'], ['lda', 'alk', 'cause', '排空受阻'],
 ['alk', 'ua', 'cause', '反常性酸尿'], ['alk', 'calc', 'cause', '選 0.9% NaCl'],
 ['fpt', 'sepsis', 'cause', '敗血症的前提'], ['diarrhea', 'calc', 'cause', 'HCO₃ 流失 → 算補鹼'], ['diarrhea', 'fluid', 'cause', '輕中度口服'],
 ['calving', 'neb', 'cause', 'DMI ↓、需求 ↑'], ['calving', 'milkfever', 'cause', '鈣需求暴增'], ['neb', 'ketosis', 'cause', 'BHB、NEFA'],
 ['neb', 'fcyst', 'cause', 'NEB 與卵巢囊腫'], ['milkfever', 'downer', 'cause', '治療無反應 → 倒牛'], ['milkfever', 'prolapse', 'cause', '子宮無力 → 子宮脫'],
 ['milkfever', 'rp', 'cause', '危險因子'], ['milkfever', 'indig', 'cause', '低血鈣 → 前胃停滯'], ['ketosis', 'lda', 'cause', '產後同時出現（補充）'],
 ['dystocia', 'rp', 'cause', '後果'], ['dystocia', 'nerve', 'cause', '閉孔神經麻痺'], ['dystocia', 'downer', 'cause', '原發原因之一'],
 ['downer', 'compart', 'cause', '長時間躺臥'], ['downer', 'nerve', 'cause', '硬地躺 6 小時'], ['downer', 'hip', 'cause', '掙扎滑倒'],
 ['hip', 'nerve', 'cause', '後腹側入閉孔 → 閉孔神經'],
 # 鑑別
 ['lactic', 'sara', 'diff', '急性全身 vs 亞急性、肝膿瘍'], ['bloat', 'vagus', 'diff', '左上脹 vs L 形三區脹'], ['si', 'cecum', 'diff', '沒有糞便 vs 直腸摸到'],
 ['si', 'indig', 'diff', '還有大量排便就不是小腸阻塞'], ['lda', 'cecum', 'diff', '左側 vs 右側 ping'], ['indig', 'ketosis', 'diff', '原發性酮症'],
 ['fcyst', 'lcyst', 'diff', '慕雄狂 vs 不發情；GnRH vs PGF2α'], ['milkfever', 'grass', 'diff', '產前鉀高 → 乳熱；放牧鉀高 → 低血鎂'],
 ['ketosis', 'neb', 'share', '同一條機轉'], ['sepsis', 'diarrhea', 'share', '新生兒、FPT'], ['ua', 'fluid', 'share', '余品奐「何者錯誤」常客'],
 ['sacid', 'lactic', 'share', '同一病：羊 vs 牛'], ['stetany', 'milkfever', 'share', '低血鈣'], ['stetany', 'grass', 'share', '低血鎂'],
 ['big4', 'lame', 'share', 'Big 4 之一'], ['big4', 'fcyst', 'share', '不孕（Big 4）'], ['abortion', 'big4', 'share', '繁殖障礙'],
 ['compart', 'nerve', 'share', '躺臥續發'], ['fracture', 'hip', 'share', '血鈣正常也起不來'], ['prolapse', 'rp', 'share', '產後子宮問題'],
]
CH = [
 ['trans', '轉換期連鎖', 'calving neb ketosis milkfever lda rp prolapse downer fcyst'],
 ['acid', '酸中毒（精料）', 'grain lactic sara lame sacid calc ua'],
 ['alk', '鹼中毒（皺胃排空受阻）', 'trp vagus impact lda alk ua calc ulcer'],
 ['down', '起不來的牛', 'milkfever dystocia downer compart hip nerve fracture'],
 ['yu', '余品奐：新生仔畜與輸液', 'fpt sepsis diarrhea calc fluid ua sacid entero stetany'],
 ['xu', '2025 許凱程考過', 'freemartin compart hip nerve big4 ketosis milkfever'],
 ['diff', '鑑別對照', '__diff__'],
]


def nodes():
    out, cnt = [], {}
    for cid, t, s, g, w, sec, d in CARDS:
        x0, y0, cols = LAYOUT[g]
        k = cnt.get(g, 0); cnt[g] = k + 1
        out.append({'id': cid, 't': t, 's': s, 'c': g, 'x': x0 + (k % cols) * DX, 'y': y0 + (k // cols) * DY,
                    'href': f'{W[w]}#section-{sec}', 'd': d})
    return out


N = nodes()
ids = [n['id'] for n in N]
assert len(ids) == len(set(ids))
for a, b, *_ in E:
    assert a in ids and b in ids, (a, b)
for c in CH:
    if c[2] != '__diff__':
        for i in c[2].split():
            assert i in ids, i
for n in N:
    f, sec = n['href'].split('#section-')
    assert f'id="section-{sec}"' in (SUB / f).read_text(encoding='utf-8'), n['href']


def rect(g):
    ns = [n for n in N if n['c'] == g]
    return (min(n['x'] for n in ns) - 18, min(n['y'] for n in ns) - 34, max(n['x'] for n in ns) + 176 + 18, max(n['y'] for n in ns) + 74 + 18)


gs = list(CL)
for i, a in enumerate(gs):
    for b in gs[i + 1:]:
        A, B = rect(a), rect(b)
        assert A[2] <= B[0] or B[2] <= A[0] or A[3] <= B[1] or B[3] <= A[1], ('overlap', a, b)


def lk(w, sec, text):
    return f'<a href="{W[w]}#section-{sec}">{text}</a>'


ABSTRACT = f'''
    <div class="section" id="section-abstract">
      <div class="section-head"><div class="section-num">1</div><h2>大方向：這 5 份在講什麼</h2></div>
      <p class="section-desc">先不要一份一份讀。先知道整個期末範圍的形狀，和兩位老師各考什麼，再把每份講義放進對的格子裡。</p>
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <dl>
          <dt>兩位老師、兩種考法</dt>
          <dd><ol>
            <li><strong>余品奐（第 11 份：代謝疾病）</strong>：選擇題全部問「<strong>何者錯誤</strong>」，加一組<strong>血氣題組</strong>（判讀 → 選輸液 → 算量 → 預測呼吸）。要真的懂、要會算，背原句沒用。2025 有 3 題考呼吸道，今年期末講義沒有這一講（見下方補充）。</li>
            <li><strong>許凱程（第 9、10、12、13 份）</strong>：<strong>講義英文原句挖空</strong>，答案是關鍵英文字或數字（45、wolffian、Cranio-dorsal、Obturator、ischemia…），加看圖判斷。歷屆重複率高：2025 的 6 題有 4 題期中考過。</li>
          </ol></dd>
          <dt>一個骨架：每個病都問同樣 6 題</dt>
          <dd><strong>誰、何時 → 機轉 → 看到什麼 → 怎麼確認（含酸鹼電解質）→ 怎麼處理 → 怎麼考</strong>。地圖上每張卡片就是這 6 格；許凱程的題目多半出在「誰、何時」與「機轉」的原句，余品奐的題目多半出在「怎麼確認」與「怎麼處理」。</dd>
          <dt>三個貫穿全部的觀念</dt>
          <dd><ol>
            <li><strong>酸鹼是兩位老師的交集</strong>：精料 → 乳酸 → <strong>代謝性酸中毒</strong>（尿也酸，一致）；皺胃排空受阻（TRP、迷走、皺胃阻塞、移位）→ <strong>低氯低鉀代謝性鹼中毒</strong>（尿反而酸，反常）；新生兒下痢 → HCO₃ 流失 → 酸中毒。看懂這條線，week09 的病和 week11 的血氣題一起拿分。</li>
            <li><strong>分娩是轉換期的總開關</strong>：DMI 下降＋鈣需求暴增 → NEB（酮症、脂肪肝）與乳熱 → LDA、胎衣滯留、子宮脫、倒牛、卵巢囊腫。week10、12、13 三份講義其實是同一條鏈的不同段。</li>
            <li><strong>成對記</strong>：兩種鼓脹（胃管能不能放氣）、兩種囊腫（慕雄狂 vs 不發情）、子宮脫 vs 陰道脫、乳熱 vs 青草痙攣（鉀）、坐骨 vs 腓神經。地圖上的虛線就是這些配對。</li>
          </ol></dd>
          <dt>這頁怎麼用</dt>
          <dd>先看<a href="#section-map">讀書地圖</a>有個整體印象 → 照<a href="#section-order">讀書順序</a>一塊一塊讀 → 每讀完一塊，回地圖開「自我測驗模式」點卡片回想 6 格 → 最後寫<a href="期末考古.html">期末考古</a>與<a href="期末模擬考.html">期末模擬考</a>。</dd>
        </dl>
      </div>
      <div class="alert alert-warn"><div class="alert-label">補充說明</div>
        <p>地圖上的卡片內容都取自本站各週筆記（講義內容）；分群方式、故事線、讀書順序與方法是整理者的建議，不是老師的分類。考試範圍與重點以老師上課為準。2025 余品奐卷第 7–9 題考反芻獸呼吸道（診斷、病原、治療），今年收到的期末講義沒有這一講；109 學年余老師同一堂課的共筆整理在 <a href="B06共筆補充.html#section-resp">B06 共筆補充・小反芻獸呼吸道</a>。布氏桿菌症與早產犢講義只列在大綱、沒有內容頁，地圖上沒有。</p>
      </div>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

ORDER = f'''
    <div class="section" id="section-order">
      <div class="section-head"><div class="section-num">3</div><h2>讀書順序：七個區塊</h2></div>
      <p class="section-desc">不照講義編號，照「先打通酸鹼、再依器官系統、最後轉換期一條鏈」。前一塊讀到的概念，後一塊會用到。</p>
      <div class="table-wrap"><table><thead><tr><th>區塊</th><th>讀哪裡</th><th>為什麼放這裡</th><th>讀完要能說出</th></tr></thead><tbody>
<tr><td>1. 酸鹼與輸液（余）</td><td>{lk(11, 'calc', '代謝疾病：輸液與 HCO₃ 計算')}、{lk(11, 'ua', '尿檢')}、{lk(11, 'fluid', '口服輸液與腸外營養')}；搭配 {lk(0, 'yucase', '2025 血氣題組')}</td><td>余品奐的題組每年都有，而且後面 week09 每個病都要說出酸鹼方向</td><td>拿到 pH、HCO₃、pCO₂、BE 能判讀；0.6／0.3 係數；補水＋維持；酸中毒 vs 鹼中毒選什麼液；尿 pH 一致 vs 反常</td></tr>
<tr><td>2. 余品奐的疾病</td><td>{lk(11, 'fpt', '被動免疫失敗')}、{lk(11, 'sepsis', '敗血症')}、{lk(11, 'diarrhea', '新生兒下痢')}、{lk(11, 'acidosis', '羊瘤胃酸中毒')}、{lk(11, 'entero', '腸毒血症')}、{lk(11, 'tetany', '低血鈣與低血鎂')}</td><td>考「何者錯誤」，每個數字與例外都可能是選項</td><td>800 mg/dL、體重 5%、第 4 與 12 小時；ceftiofur／flunixin 劑量與途徑；D 型；綿羊 vs 山羊症狀；鈣劑濃度、量、速度、監測心律</td></tr>
<tr><td>3. 前胃（許）</td><td>{lk(9, 'pe', '腸胃道：理學檢查')}、{lk(9, 'indigestion', '消化不良')}、{lk(9, 'lactic', '乳酸酸中毒')}、{lk(9, 'sara', 'SARA')}、{lk(9, 'bloat', '鼓脹')}、{lk(9, 'hardware', 'TRP')}、{lk(9, 'vagus', '迷走')}</td><td>2025 期末沒考 week09，但歷屆許凱程題（瘤胃過酸、鼓脹）都在這裡，今年機會高</td><td>S. bovis、pH 4.5–5.0、2–6 週蹄葉炎；SARA 量 pH 時機；兩種鼓脹與套管針禁忌；鐵絲 5–15 cm；L 形瘤胃＋心搏過緩</td></tr>
<tr><td>4. 皺胃與腸（許）</td><td>{lk(9, 'abomasum', '皺胃潰瘍')}、{lk(9, 'impaction', '皺胃阻塞')}、{lk(9, 'si', '小腸阻塞')}、{lk(9, 'cecum', '盲腸')}、{lk(9, 'compare', '鑑別比較')}</td><td>和區塊 3 一起讀「哪一側開刀、酸還是鹼」</td><td>潰瘍禁 NSAIDs 與類固醇、輸血 4–6 L；小腸阻塞沒有糞便、只能右側；盲腸預後好</td></tr>
<tr><td>5. 轉換期乳牛（許）</td><td>{lk(12, 'big4', '乳牛疾病')}全份</td><td>許 5、許 6 都出在這；NEFA 圖是歷屆挖空題</td><td>Big 4 與台灣三大傳染病英文；12 種代謝病；NEB → BHB／NEFA 圖；乳熱時間與預防；鉀的兩個角色；LDA 時間；胎衣 8–12 小時與危險因子</td></tr>
<tr><td>6. 起不來的牛（許）</td><td>{lk(10, 'downer', '運動器疾病')}全份</td><td>接在乳熱後面讀，因果最順；2025 許 2–4 三題都在這</td><td>6 小時、CK／AST 切點；compartment 的 prolonged、ischemia；三個脫臼方向與 80%；五條神經姿勢（看圖）</td></tr>
<tr><td>7. 雌性生殖道（許）</td><td>{lk(13, 'freemartin', '牛雌性生殖道疾病')}全份</td><td>最短的一份，原句密度高</td><td>28–30 天、45 天、AMH、wolffian、陰道長度；兩種囊腫比較；初產女牛；子宮脫 vs 陰道脫；&lt; 25%；BVD 與 Neospora</td></tr>
      </tbody></table></div>
      <div class="alert alert-info"><div class="alert-label">補充</div><p>時間不夠時，每塊先只讀各週筆記第 1 節「大方向與重點摘要」和最後的「考試方向」，把 5 份的骨架都過一次，再回頭補細節。許凱程的部分建議讀英文講義原句（筆記每節都有 PDF 頁碼連結），因為答案要寫英文。</p></div>
      <footer class="note-footer">本節為整理者建議的讀書順序，不是老師的上課順序。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

METHOD = '''
    <div class="section" id="section-method">
      <div class="section-head"><div class="section-num">4</div><h2>每一份怎麼讀：五個步驟</h2></div>
      <p class="section-desc">目標不是「看過」，而是闔上筆記還能把 6 格說出來；許凱程的部分還要寫得出英文關鍵字。</p>
      <div class="flow">
        <div class="flow-node"><strong>1. 看地圖</strong><br>這個病在哪一群、連到誰</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>2. 讀大方向</strong><br>筆記第 1 節，5 分鐘</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>3. 闔上填 6 格</strong><br>想不起來的格子打問號</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>4. 讀細節</strong><br>只補有問號的格子</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>5. 做題</strong><br>錯的那格隔天再測</div>
      </div>
      <h3>兩位老師分開練</h3>
      <ul>
        <li><strong>許凱程：讀英文原句、遮關鍵字</strong>。點筆記裡的 PDF 頁碼看原投影片，遮住數字與專有名詞自己填；<a href="期末模擬考.html#section-xgi">模擬考挖空題</a>就是照這個方式出的。拼字要練（Cranio-dorsal、Obturator、Peroneal、wolffian）。</li>
        <li><strong>余品奐：每個選項都問「為什麼錯」</strong>。「何者錯誤」的陷阱多在數字、方向（酸／鹼、高／低）和例外；<a href="期末考古.html#section-extend">期末考古延伸重點</a>整理了常見陷阱。血氣題組照固定順序寫：pH → 原發 → 代償 → 輸液 → 算量。</li>
      </ul>
      <h3>為什麼這樣讀</h3>
      <ul>
        <li><strong>先回想再讀</strong>（第 3 步）：自己先試著寫出來，比重讀三遍記得牢；想不起來的地方，就是第 4 步要專心讀的地方。</li>
        <li><strong>用病例句子記，不要背清單</strong>：「產後 2 天經產牛倒臥、補鈣後還是起不來 → 倒牛，查 CK」「乳牛左側 ping、產後 3 週 → LDA，低氯低鉀鹼中毒、反常性酸尿」「小羊下痢、pH 7.1 → 代謝性酸中毒，HCO₃ ＝ BD × BW × 0.6」。</li>
        <li><strong>新的病一定要找一個舊的病比</strong>：讀 SARA 時想急性乳酸酸中毒，讀黃體囊腫時想濾泡囊腫，讀腓神經時想坐骨神經。</li>
        <li><strong>數字只記會出選項或填空的</strong>：天數、mm、%、劑量、CK／AST 切點、pH。</li>
      </ul>
      <h3>每天的節奏（建議）</h3>
      <ul>
        <li>開始前 10 分鐘：用地圖的自我測驗模式，點昨天讀過的卡片，回想 6 格。</li>
        <li>主要時間：讀今天的區塊（上面五步）。</li>
        <li>結束前 10 分鐘：點今天區塊的故事線，用自己的話把整條鏈講一遍；余品奐的部分隨手出一組血氣數字自己判讀。</li>
      </ul>
      <footer class="note-footer">本節為整理者建議的讀書方法。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

FINALSEC = '''
    <div class="section" id="section-final">
      <div class="section-head"><div class="section-num">5</div><h2>考前怎麼收尾</h2></div>
      <p class="section-desc">最後幾天不要再讀新東西，換成「考古」與「跨病」的角度把 5 份重新洗一次。</p>
      <div class="table-wrap"><table><thead><tr><th>用什麼</th><th>怎麼用</th></tr></thead><tbody>
<tr><td><a href="期末考古.html">期末考古（2025）</a></td><td>先限時寫一次（余 15 題、許 6 題），再看每個選項的原因；「許凱程・歷屆題」那節的原句全部默寫一次</td></tr>
<tr><td><a href="期末模擬考.html">期末模擬考</a></td><td>83 題照老師分：余品奐式選擇與三組血氣題組、許凱程式挖空、簡答比較；錯的回原筆記</td></tr>
<tr><td>各週筆記「考試方向」節</td><td>{w9}、{w10}、{w11}、{w12}、{w13}：每一條推測題自己答一遍</td></tr>
<tr><td><a href="期末國考.html">期末國考複習</a></td><td>只做錯過的題，或用條件練習抽題</td></tr>
<tr><td><a href="自我測驗/index.html">自我測驗</a></td><td>只做第 9–13 章錯過的題</td></tr>
<tr><td><a href="期中考古.html">期中考古</a></td><td>許凱程期中舊題有一部分今年移到期末（瘤胃過酸、鼓脹、NEFA），考古頁已整理；期中頁可看當年的原卷脈絡</td></tr>
<tr><td><a href="B06共筆補充.html">B06 共筆補充</a></td><td>109 學年同兩位老師的共筆：各週筆記裡的藍框快速掃過；差異表確認考試照講義寫（BE 正負號、乳熱時間、胎衣 8–12 小時）；小反芻獸呼吸道一節是 2025 余 7–9 的出處</td></tr>
<tr><td>本頁地圖・自我測驗模式</td><td>隨機點卡片，6 格說不完整的，回原筆記補；點「鑑別對照」故事線，每一對說出關鍵差別</td></tr>
      </tbody></table></div>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''.replace('{w9}', lk(9, 'exam', '腸胃道')).replace('{w10}', lk(10, 'exam', '運動器')).replace('{w11}', lk(11, 'exam', '代謝')).replace('{w12}', lk(12, 'exam', '乳牛')).replace('{w13}', lk(13, 'exam', '生殖'))

INTRO_OLD = "'<li><strong>點卡片</strong>：看這個病的 6 格（病原、誰幾歲、怎麼傳、看到什麼、怎麼確認、怎麼防）和它連到誰。</li>'"
INTRO_NEW = "'<li><strong>點卡片</strong>：看這個病的 6 格（誰何時、機轉、看到什麼、怎麼確認、怎麼處理、怎麼考）和它連到誰。</li>'"

t = SRC.read_text(encoding='utf-8')
t = t.replace('<title>禽病學：期末讀書地圖 - yc._vetalk</title>', '<title>反芻動物疾病學：期末讀書地圖 - yc._vetalk</title>')
assert '反芻動物疾病學：期末讀書地圖' in t
t = t.replace('<a href="index.html">禽病學</a>', '<a href="index.html">反芻動物疾病學</a>')
t = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">反芻動物疾病學期末讀書地圖 Study Map</h1>', t, count=1)
t = re.sub(r'<p class="page-subtitle">.*?</p>', '<p class="page-subtitle">期末 5 份講義怎麼開始讀、彼此怎麼連起來：兩位老師的考法、一個骨架、九個群組、七條故事線，加上讀書順序與自我測驗模式</p>', t, count=1)
t, k = re.subn(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">反芻動物疾病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本站第 9–13 週筆記與<a href="期末考古.html">期末考古</a>；讀書方法為整理者建議</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-22</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">讀書指引（互動地圖）</div></div>
    </div>
  </div>
</section>''', t, count=1, flags=re.S)
assert k == 1
a = t.index('    <div class="section" id="section-abstract">'); b = t.index('    <div class="section" id="section-map">')
t = t[:a] + ABSTRACT.lstrip('\n') + '\n' + t[b:]
a = t.index('    <div class="section" id="section-order">'); b = t.index('  </main>')
t = t[:a] + ORDER.lstrip('\n') + METHOD + FINALSEC + t[b:]
t, k = re.subn(r'資料來源：本課程第[^；<]*；分群與連線為整理者歸納。', '資料來源：本課程第 9–13 週講義筆記；分群與連線為整理者歸納。', t)
assert k >= 1
t = re.sub(r"abstract: '大方向：這 \d+ 份在講什麼'", "abstract: '大方向：這 5 份在講什麼'", t)
assert INTRO_OLD in t
t = t.replace(INTRO_OLD, INTRO_NEW)
t = t.replace('點卡片看各病的 6 格', '點卡片看各病的 6 格')
J = lambda x: json.dumps(x, ensure_ascii=False)
for name, val in (('MAP_CL', CL), ('MAP_N', N), ('MAP_E', E), ('MAP_CH', CH)):
    t, k = re.subn(rf'^const {name}=.*$', lambda m: f'const {name}=' + J(val) + ';', t, count=1, flags=re.M)
    assert k == 1, name
OUT.write_text(t, encoding='utf-8')

# 頁內連結檢查
for m in re.finditer(r'href="([^"#:]+\.html)(?:#section-([a-z0-9-]+))?"', t):
    f = SUB / m[1]
    assert f.exists(), m[1]
    if m[2]:
        assert f'id="section-{m[2]}"' in f.read_text(encoding='utf-8'), m[0]
left = [m.start() for m in re.finditer('禽|雞|鴨|25 份|13–37', t)]
print('cards', len(N), 'edges', len(E), 'chains', len(CH), '| 殘留禽病學字樣', len(left))
for i in left[:10]:
    print('  ', re.sub(r'\s+', ' ', t[max(0, i - 50):i + 40]))
