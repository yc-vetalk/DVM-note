"""產生 DVM-note/國考/易錯題統整.html：複習時請 Claude「這題再解釋一次」的國考題、練習題，跨科目集中一頁。
用法（repo 根目錄）：python3 讀書筆記/scripts/易錯題/build.py
- 新題目加在 QA（照科目分組，同科照時間往後加）；完整說明仍做成該週筆記的黃框讀書補充Note，這裡連過去。
- 版頭、PDF 側欄、目錄高亮腳本沿用 大四上/禽病學/期末統整.html，路徑從 ../../ 改成 ../。"""
import re

ROOT = 'DVM-note/'
OUT = ROOT + '國考/易錯題統整.html'
TODAY = '2026-12-24'

# 科目：id → (顯示名稱, 圖示, 課程資料夾（相對 DVM-note/）)
COURSES = {
    'poultry': ('禽病學', '🐔', '大四上/禽病學'),
    'imaging': ('獸醫臨床及影像診斷學', '🩻', '大四上/獸醫臨床及影像診斷學'),
}


def N(course, page, sec, text):
    """連到某科筆記頁的某節"""
    return f'<a href="../{COURSES[course][2]}/{page}.html#section-{sec}">{text}</a>'


def P(course, pdf, page):
    return f'<a class="pdf-link" href="../{COURSES[course][2]}/pdf/{pdf}.pdf#page={page}">p.{page}</a>'


# (科目, 出處, 題目, 選項 [(代號, 文字)] 或 None（是非題）, 答案, 一句話關鍵, 解說, 延伸閱讀, 加入日期)
QA = []
QA.append(('poultry', '禽病學第 30 份：梭菌感染症 練習題 10', '是非題：C 型肉毒中毒的雞剖檢可見明顯的神經組織病變。', None, '×（錯）',
    '肉毒壞的是「功能」不是「結構」：毒素擋住乙醯膽鹼釋放，神經和肌肉本身完好，所以沒有肉眼或組織病變。',
    '(1) BoNT 阻止運動神經末梢釋放乙醯膽鹼 → 肌肉收不到訊號 → 弛緩性麻痺（腳 → 翅 → 頸 → 眼瞼）。(2) 神經沒有發炎、壞死、浸潤或腫大，講義 ' + P('poultry', '梭菌感染症', 49) + ' 寫「沒有肉眼或組織病變」。(3) 所以鑑別診斷靠「臨床症狀＋沒有病變」（' + P('poultry', '梭菌感染症', 50) + '）；對照馬立克病是神經腫大、有淋巴球浸潤。確診要驗毒素，血清是首選（' + P('poultry', '梭菌感染症', 51) + '）。',
    N('poultry', 'week30_梭菌感染症', 'bot', '第 30 份肉毒節的讀書補充Note'), '2026-12-21'))

QA.append(('poultry', '禽病學第 21 份：水禽疾病一 練習題 12', '簡答：寫出 DVH 的疫苗接種計畫（種鴨與雛鴨），並說明為什麼雛鴨有移行抗體時要延後。', None, '見解說（簡答）',
    '移行抗體是種鴨經蛋傳給雛鴨的抗體；它會中和活毒疫苗，所以有移行抗體的雛鴨要延到 10–14 日齡再打。',
    '種鴨：4–6 週齡打一次雞胚馴化活毒、產蛋前再打、每 6 個月補強，讓雛鴨得到移行抗體（' + P('poultry', '水禽疾病一', 42) + '）。雛鴨：1 日齡口服、噴霧或腳蹼注射；有移行抗體就延到 10–14 日齡（' + P('poultry', '水禽疾病一', 42) + '）。原因：移行抗體會中和活毒疫苗、降低疫苗效果（' + P('poultry', '水禽疾病一', 40) + '；原理見第 16、17 份）。',
    N('poultry', '期末專題', 'maternal', '期末專題：移行抗體（含圖）') + '；' + N('poultry', 'week21_水禽疾病一', 'dvhdx', '第 21 份疫苗接種計畫的讀書補充Note'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 G9（第 18 份：雞血清抗體力價判讀）', '依 OIE 公式，要以 95% 信心在預期盛行率 5% 的雞群中至少檢出一隻陽性；若檢驗敏感度（Se）只有 90%，至少要抽幾隻？', [('A', '29'), ('B', '59'), ('C', '65'), ('D', '149')], '(C)',
    '公式在算「抽 n 隻全部陰性」的機率，要壓到 5% 以下；敏感度 90% 時，每隻驗出陽性的機率只剩 5% × 0.9 ＝ 4.5%，所以要多抽。',
    '(1) 盛行率 5% → 每隻陰性機率 0.95 → n 隻全陰性 0.95<sup>n</sup> ≤ 0.05 → n ≥ ln 0.05 ／ ln 0.95 ≈ 58.4 → 59（' + P('poultry', '雞血清抗體力價判讀', 10) + '）。(2) Se 90%：p 換成 p × Se ＝ 0.045 → n ≥ ln 0.05 ／ ln 0.955 ≈ 65.1（嚴格進位 66，講義約算 65）→ 選 (C)。(3) (A) 29 是盛行率 10%；(B) 59 是 Se 100%；(D) 149 是盛行率約 2%。(4) 雞群大小幾乎不影響樣本數。',
    N('poultry', 'week18_雞血清抗體力價判讀', 'sample', '第 18 份樣本數節的讀書補充Note'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 G10（第 18 份：雞血清抗體力價判讀）', '某種雞場遭 ND 強毒感染，整群 HI 力價都很高。依王金和老師對變異係數（CV）的看法，這時 CV 最可能：', [('A', '變大，因為強毒感染＝CV 大'), ('B', '變小，因為整群都高，SD 小、mean 大'), ('C', '不變，CV 與感染無關'), ('D', '無法計算，HI 不能算 CV')], '(B)',
    'CV ＝ SD ÷ 平均，看的是「整不整齊」；強毒讓整群都感染、都很高，大家差不多，所以 CV 小。CV 大是有高有低（接種不均、免疫不良、感染剛開始擴散）。',
    '(B) 對：例如 10 隻 HI 都在 2<sup>10</sup>–2<sup>11</sup>，平均 10.4、SD 0.49，CV 4.7%；反過來飲水疫苗喝不均的雞群（一半 2–3、一半 8–9），CV 約 57%。(A) 錯：這是舊說法（' + P('poultry', '雞血清抗體力價判讀', 19) + ' 引用），老師指出說不通。(C) 錯：CV 反映群體反應是否一致，會受感染、接種影響。(D) 錯：HI 先把 2<sup>n</sup> 換成 n 再算（' + P('poultry', '雞血清抗體力價判讀', 17) + '）。',
    N('poultry', 'week18_雞血清抗體力價判讀', 'stats', '第 18 份 CV 節的讀書補充Note'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 V12（第 13 份：黴菌感染症）', '麴菌病（aspergillosis）與念珠菌病（candidiasis）的比較，下列何者正確？', [('A', '麴菌病是內源性伺機感染'), ('B', '念珠菌病常發生在長期使用抗菌劑或球蟲治療之後'), ('C', '只要肺組織培養出麴菌，就可以診斷為麴菌病'), ('D', '兩個病的硫酸銅都是加在飲水中')], '(B)',
    '念珠菌本來就住在消化道，平常被細菌壓住；抗菌劑殺細菌卻殺不到黴菌，念珠菌少了競爭就大量增生。',
    '(B) 對：念珠菌是消化道正常菌叢、伺機性內源感染；長期用抗菌劑、球蟲治療後容易誘發（' + P('poultry', '黴菌感染症', 31) + '；國考 97-2 #27 答抗生素）。球蟲治療後的原因講義沒寫，推測是腸黏膜受損、雞虛弱，加上磺胺類等藥物同時打亂菌叢。(A) 錯：麴菌病是外源，吸入發霉墊料的孢子。(C) 錯：麴菌在環境無所不在，要有病變才算（' + P('poultry', '黴菌感染症', 26) + '）。(D) 錯：麴菌病的硫酸銅是處理墊料，念珠菌病才加在飲水（' + P('poultry', '黴菌感染症', 39) + '）。',
    N('poultry', 'week13_黴菌感染症', 'canagent', '第 13 份念珠菌病原與誘因的讀書補充Note'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 V3（第 20 份：禽痘）', '剖檢一隻呼吸困難的蛋雞：喉頭與氣管有黃白色偽膜，不易剝落；組織切片見上皮增生，細胞內有嗜酸性細胞質內包涵體。最可能是：', [('A', '禽痘白喉型（diphtheritic form, wet pox）'), ('B', '傳染性喉頭氣管炎（ILT）'), ('C', '維生素 A 缺乏'), ('D', '念珠菌病（candidiasis）')], '(A)',
    '偽膜好不好剝看它「蓋在表面」還是「長進壞死組織」：禽痘的病灶是增生後壞死的黏膜本身，黏得牢；ILT、念珠菌的偽膜蓋在表面，一撥就掉。',
    '(A) 對：不易剝落、上皮增生、嗜酸性細胞質內包涵體（Bollinger bodies，痘病毒在細胞質複製）三個線索都指向禽痘白喉型（' + P('poultry', '禽痘', 37) + '）。(B) 錯：ILT 偽膜易脫落、咳血，包涵體在核內（疱疹病毒）。(C) 錯：維生素 A 缺乏沒有包涵體，組織是黏液腺上皮化生成複層扁平上皮。(D) 錯：念珠菌在嗉囊、口腔、食道，偽膜易剝落，鏡檢菌絲＋酵母。',
    N('poultry', '期末專題', 'membrane', '期末專題：偽膜（含圖與七個病的對照表）'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 B1（第 26、27 份：家禽霍亂、傳染性漿膜炎）', '雷氏桿菌（<em>Riemerella anatipestifer</em>, RA）與 <em>Pasteurella multocida</em> 都常在鴨分離到。下列哪一項可以用來區分兩者？', [('A', '革蘭氏染色結果'), ('B', '在 MacConkey 培養基上能否生長'), ('C', 'RA 不發酵醣類、明膠液化陽性；<em>P. multocida</em> 的 indole、ornithine 陽性'), ('D', '血液或組織抹片是否兩端濃染')], '(C)',
    '兩隻菌形狀、染色、MacConkey 都一樣，只能看「有沒有某個酵素」：RA 不吃糖、會液化明膠；家禽霍亂吃糖、indole＋、ornithine＋。',
    '(C) 對（' + P('poultry', '家禽霍亂', 39) + ' 鑑別表）：① <strong>醣類發酵</strong>：菌吃糖產酸，酚紅由紅變黃；RA 完全不吃糖。② <strong>明膠液化</strong>：有明膠酶的菌把明膠切斷，冰過仍是液體；RA ＋。③ <strong>indole</strong>：色胺酸酶把色胺酸切成吲哚，滴 Kovács 試劑出現紅環；家禽霍亂 ＋。④ <strong>ornithine 脫羧酶</strong>：先吃葡萄糖變黃，有酵素再把鳥胺酸變成鹼性腐胺、變回紫色（紫＝陽性）；家禽霍亂 ＋。(A) 錯：兩者都是革蘭氏陰性桿菌。(B) 錯：兩者都不長 MacConkey（不是腸內菌）。(D) 錯：兩者抹片都兩端濃染。試驗原理是補充，講義只列結果。',
    N('poultry', '期末專題', 'tests', '期末專題：鑑定與檢驗試驗 3-1（含試管圖）'), '2026-12-21'))

QA.append(('poultry', '禽病學期末模擬考 P10（第 33 份：禽披衣菌病）', '<em>C. psittaci</em> 基因型與主要宿主的配對，何者錯誤？', [('A', '基因型 A：鸚鵡'), ('B', '基因型 B：鴿'), ('C', '基因型 C：水禽'), ('D', '基因型 D：雞')], '(D)',
    '「主要宿主」是地方性宿主：A 鸚鵡、B 鴿、C 水禽、D 火雞（口訣：鸚鵡排第一（A）、鴿子挺胸（B）、鴨鵝下海（C＝sea）、火雞上桌（D＝Dinner））；雞會被 B、D 型感染，但不是任何一型的主要宿主。',
    '(A) 對：A 型在鸚鵡，病名鸚鵡熱的來源（' + P('poultry', '禽披衣菌病', 6) + '）。(B) 對：B 型在鴿，鴿子最常被感染（' + P('poultry', '禽披衣菌病', 4) + '）。(C) 對：C 型在水禽（鴨、鵝）。(D) 錯（本題答案）：D 型的地方性宿主是<strong>火雞</strong>，火雞常見心包炎、心肌炎（' + P('poultry', '禽披衣菌病', 13) + '）。陷阱：p.7 MSD 表雞也有 D++，但那是「其他宿主」；家禽中主要發生在鴨及火雞，<strong>雞少見</strong>（' + P('poultry', '禽披衣菌病', 13) + '）。雞自己的披衣菌是另一個菌種 <em>C. gallinacea</em>（' + P('poultry', '禽披衣菌病', 5) + '）。',
    N('poultry', 'week33_禽披衣菌病', 'host', '第 33 份宿主與基因型的讀書補充Note'), '2026-12-22'))

QA.append(('poultry', '禽病學期末模擬考 M13（第 23、25、27、28、29、33 份）', '下列哪些病原的分離培養需要特殊條件（CO2、特殊培養基或活細胞）？', [('A', '<em>Avibacterium paragallinarum</em>'), ('B', '<em>Riemerella anatipestifer</em>'), ('C', '<em>Mycobacterium avium</em>'), ('D', '<em>Chlamydia psittaci</em>'), ('E', '<em>E. coli</em>'), ('F', '<em>Staphylococcus aureus</em>')], '(A)(B)(C)(D)',
    '一般細菌隔夜就長；要特殊條件的是「缺了什麼或特別挑剔」：鼻炎缺 NAD、RA 愛 CO2、結核長很慢、披衣要活細胞。',
    '(A) 要：NAD（V 因子）、NaCl、CO2；自己做不出 NAD，和葡萄球菌交叉劃線出現衛星現象（' + P('poultry', '傳染性鼻炎', 4) + '）。(B) 要：血液瓊脂＋gentamicin、10% CO2（' + P('poultry', '傳染性漿膜炎', 24) + '）；RA 對 gentamicin 天然抗性，加它是殺雜菌。(C) 要：含蛋培養基、5–10% CO2、7 天到 3 週；細胞壁厚、長很慢（' + P('poultry', '家禽結核病', 4) + '）。(D) 要：雞胚、小白鼠或細胞培養；絕對細胞內寄生（' + P('poultry', '禽披衣菌病', 15) + '）。(E) 不用：一般培養基、MacConkey 隔夜就長。(F) 不用：血液瓊脂 18–24 小時。',
    N('poultry', '期末專題', 'tests', '期末專題：鑑定與檢驗試驗（哪些要特殊培養條件）'), '2026-12-22'))

QA.append(('poultry', '禽病學期末模擬考 M14 延伸（第 26、28、31 份）', '為什麼 <em>P. multocida</em>、<em>Av. paragallinarum</em>（革蘭氏陰性）與 <em>M. synoviae</em>（無細胞壁）都不能在 MacConkey 上生長？', None, '見解說',
    'MacConkey＝腸道環境：膽鹽像清潔劑，只有住腸道、天天泡膽汁的腸內菌受得了；住呼吸道、關節的不長，挑食的也吃不飽。',
    '(1) MacConkey 含膽鹽（破壞細胞膜）、結晶紫（抑制陽性菌）、乳糖＋指示劑，沒有血液、NAD、血清（補充）。(2) <em>P. multocida</em>：住上呼吸道、不耐膽鹽，要血液瓊脂。(3) <em>Av. paragallinarum</em>：住鼻腔眶下竇，要 NAD、NaCl、CO2，MacConkey 都沒有。(4) <em>M. synoviae</em>：沒有細胞壁，膽鹽一碰膜就破；要 Frey’s 培養基。(5) 期末範圍只有大腸桿菌（粉紅）和沙門氏菌（無色）會長。例外：綠膿桿菌不是腸內菌但耐膽鹽，會長（補充）。',
    N('poultry', '期末專題', 'tests', '期末專題：鑑定與檢驗試驗（MacConkey＝腸道環境）'), '2026-12-22'))

QA.append(('poultry', '禽病學期末模擬考 F14（看圖題；第 27、29、31 份）', '5 週齡肉雞，剖檢心臟與肝臟表面覆蓋白色滲出物。(1) 寫出病變名稱。(2) 在雞最先想到哪個病原？常合併哪一個病原？(3) 如果同樣病變出現在 3 週齡小鴨，要先想到什麼病？', None, '(1) 纖維素性心包炎＋肝包膜炎（常伴氣囊炎）(2) 大腸桿菌（APEC），常合併 MG → CCRD (3) 傳染性漿膜炎（RA）',
    '白膜蓋在器官「表面」＝漿膜的纖維素性滲出；雞先想 MG 打壞纖毛、E. coli 隨灰塵進氣囊再擴散到心包與肝包膜，鴨先想 RA。',
    '(1) 白色膜在心包、肝表面，是<strong>纖維素性漿膜炎</strong>：心包炎（常伴心肌炎）、肝包膜炎，通常還有氣囊炎；肝實質本身沒有壞死點（' + P('poultry', '大腸桿菌症', 22) + '、' + P('poultry', '大腸桿菌症', 29) + '）。(2) 雞最常見的全身型是<strong>呼吸道源敗血症（氣囊病）</strong>：MG 破壞氣管纖毛（' + P('poultry', '黴漿菌症', 27) + '）→ 黏液纖毛清除失效 → 灰塵裡的 <em>E. coli</em>（10<sup>5</sup>–10<sup>6</sup>/g，' + P('poultry', '大腸桿菌症', 15) + '）吸進氣囊 → 氣囊緊貼心包與肝 → 多發性漿膜炎。MG 感染後 12–16 天對 <em>E. coli</em> 易感性增加、至少持續 30 天（' + P('poultry', '大腸桿菌症', 23) + '）；MG＋<em>E. coli</em>＝CCRD，國考 111-2 #24。宿主因素比細菌毒力重要（' + P('poultry', '大腸桿菌症', 12) + '）：IB、ND 疫苗反應、氨氣、灰塵也會打壞纖毛（補充）。(3) 4 週內幼鴨的多發性纖維素性漿膜炎＋<strong>神經症狀</strong>（斜頸、震顫）＝RA；鴨也會得大腸桿菌症，靠分離區分：<em>E. coli</em> MacConkey 粉紅，RA 不長、要血液瓊脂＋CO2。採樣：病變處分離純菌，死後腸道菌擴散快，可採骨髓（' + P('poultry', '大腸桿菌症', 33) + '）。',
    N('poultry', '期末專題', 'ecoli_sal', '期末專題：多處發炎（含 F14 看圖題整理）') + '；' + N('poultry', 'week29_大腸桿菌症', 'systemic', '第 29 份全身型'), '2026-12-22'))


QA.append(('imaging', '影診〈胸腔 X 光（二）〉練習題 Q9', '側位上心臟與胸骨分開、肺野周邊看不到血管、透亮度增加，最可能是？', [('A', '胸水'), ('B', '氣胸'), ('C', '右心擴大'), ('D', '肺泡型肺紋理')], '(B)',
    '空氣進胸膜腔 → 肺往肺門縮 → 外圍只剩沒有血管的空氣；側躺時肺托不住心臟，心臟往下掉，心臟和胸骨之間被空氣填滿，看起來像「浮起來」。',
    '(1) 三個徵象都寫在講義 ' + P('imaging', '胸腔Thoracic', 110) + '：心臟離開胸骨、周邊沒有血管、透亮度增加；DV 上看回縮的肺邊緣與肋膈角變鈍最清楚（' + P('imaging', '胸腔Thoracic', 111) + '）。(2) 老師：「看起來好像心臟浮起來，其實心臟是沉下去的。」(3) (A) 胸水是變白加葉間裂線（' + P('imaging', '胸腔Thoracic', 105) + '）；(C) 右心擴大是心臟和胸骨<strong>接觸增加</strong>，剛好相反（' + P('imaging', '胸腔Thoracic', 93) + '）；(D) 肺泡型是肺裡面變白。(4) 別和肺過度充氣搞混：過度充氣也很黑，但血管一路延伸到胸壁。',
    N('imaging', 'week13_胸腔X光-心臟胸膜與縱膈', 'pleural', '〈胸腔 X 光（二）〉胸膜腔「氣胸再整理一次」讀書補充Note'), '2026-12-24'))


def card(i, src, q, opts, ans, key, exp, more, date):
    lis = f'<ul class="quiz-options">{"".join(f"<li>({k}) {v}</li>" for k, v in opts)}</ul>' if opts else ''
    return f"""      <div class="quiz-item">
        <div class="quiz-q">{i}. {q}<br><span style="font-size:.8em;font-weight:400;color:var(--fg-muted)">出處：{src}｜加入：{date}</span></div>
        {lis}
        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：{ans}</div><p class="quiz-explain"><strong>關鍵：</strong>{key}</p><p class="quiz-explain">{exp}</p><p class="quiz-explain">延伸：{more}</p></details>
      </div>"""


SECS = []
counts = {c: sum(1 for x in QA if x[0] == c) for c in COURSES}
rows = ''.join(f'<tr><td><a href="#section-{c}">{COURSES[c][1]} {COURSES[c][0]}</a></td><td>{counts[c]}</td></tr>' for c in COURSES)
SECS.append(('abstract', '怎麼用這頁', '⭐', f'''
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>這頁收<strong>我曾經卡住、請 Claude 再解釋一次</strong>的國考題與各科練習題，依科目分組。</li>
          <li>每題一張卡：先看題目自己想，再點開看<strong>答案、關鍵一句、解說</strong>；完整說明連到原筆記的黃框讀書補充Note。</li>
          <li>考前把這頁從頭做一遍，就是自己的錯題本。</li>
        </ol>
      </div>
      <div class="table-wrap"><table><thead><tr><th>科目</th><th>題數</th></tr></thead><tbody>{rows}</tbody></table></div>
'''))
for c, (name, icon, _) in COURSES.items():
    items = [x for x in QA if x[0] == c]
    SECS.append((c, name, icon, '\n'.join(card(i, *x[1:]) for i, x in enumerate(items, 1)) or '      <p>（尚無題目）</p>'))


def section(i, sid, name, body):
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{name}</h2></div>
{body}
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''


tpl = open(ROOT + '大四上/禽病學/期末統整.html', encoding='utf-8').read()
head = tpl[:tpl.index('<style>/* 統整表格很寬')].replace('../../', '../')
head = re.sub(r'<title>.*?</title>', '<title>國考：易錯題統整 - yc._vetalk</title>', head, count=1)
head += '</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')].replace('../../', '../').replace('data-current="大四"', 'data-current="國考"')
tail = tpl[tpl.index('  </main>'):].replace('../../', '../')
names = ',\n'.join(f"  {sid}: '{name}'" for sid, name, *_ in SECS)
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + names + ',\n};', tail, flags=re.S)
tail = re.sub(r'const SITE_ROOT = "[^"]*";', 'const SITE_ROOT = "../";', tail)
pagehead = f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">國考</a><span class="sep">›</span><span class="current">易錯題統整</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">易錯題統整 Tricky Questions</h1>
      <p class="page-subtitle">複習時卡住、再解釋一次的國考題與練習題，依科目集中成自己的錯題本</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">範圍</div><div class="meta-value">各科國考題與課程練習題</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">各科講義筆記與國考資料庫；解說連回原筆記</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{TODAY}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">持續新增（目前 {len(QA)} 題）</div></div>
    </div>
  </div>
</section>
'''
toc = ['<div class="pagewrap">\n  <nav class="toc">', '    <div class="section-label">總覽</div>']
for k, (sid, name, icon, _) in enumerate(SECS):
    if k == 1:
        toc.append('    <div class="section-label" style="margin-top:8px;">科目</div>')
    toc.append(f'    <a{" class=\"active\"" if k == 0 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>')
toc.append('  </nav>\n\n  <main class="pagebody" id="mainContent">')
body = ''.join(section(i, sid, name, b) for i, (sid, name, icon, b) in enumerate(SECS, 1))
open(OUT, 'w', encoding='utf-8').write(head + body_head + pagehead + '\n'.join(toc) + '\n' + body + '\n' + tail)
print('wrote', OUT, len(QA), '題')
