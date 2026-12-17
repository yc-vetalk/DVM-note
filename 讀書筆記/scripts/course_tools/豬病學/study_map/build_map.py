"""豬病學期末讀書地圖：借禽病學 期末讀書地圖.html 的外殼與白板程式，換成豬病學的資料與文字。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/豬病學/study_map/build_map.py
卡片內容取自 week09–15 筆記與期末統整；分群、連線、讀書順序為整理者建議。
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[5]
SRC = ROOT / 'DVM-note/大四上/禽病學/期末讀書地圖.html'
SUB = ROOT / 'DVM-note/大四上/豬病學'
OUT = SUB / '期末讀書地圖.html'
W = {9: 'week09_細菌性疾病III.html', 10: 'week10_細菌性疾病IV.html', 11: 'week11_豬隻生產醫學.html',
     14: 'week14_營養與其他原因疾病.html', 15: 'week15_寄生蟲黴菌與黴菌毒素.html'}

CL = {
    'base': {'n': '地基：管理與行為', 'col': 'slate'},
    'cause': {'n': '誘因：豬為什麼會生病', 'col': 'gold'},
    'resp': {'n': '呼吸道、漿膜、關節', 'col': 'green'},
    'gut': {'n': '腸道與胃（下痢鑑別）', 'col': 'amber'},
    'sys': {'n': '猝死、傷口、血液', 'col': 'rust'},
    'repro': {'n': '繁殖與泌尿', 'col': 'rust'},
    'para': {'n': '寄生蟲', 'col': 'green'},
    'tox': {'n': '黴菌毒素', 'col': 'gold'},
    'nutri': {'n': '營養', 'col': 'amber'},
    'zoo': {'n': '食媒與環境人畜共通', 'col': 'slate'},
}

def six(a, b, c, d, e, f):
    return [['病原', a], ['誰、幾歲', b], ['怎麼傳', c], ['看到什麼', d], ['怎麼確認', e], ['怎麼防、怎麼治', f]]

# (id, 標題, 副標, 群組, 週, 節, 內容)
CARDS = [
 ('prod', '豬隻類型與哺乳期', '分期、初乳、寄養', 'base', 11, 'suckling', [['分期', '哺乳 ≤28 日、6 kg；保育至 56 日、6–20 kg；肉豬前期至 130 日、20–60 kg；後期至 200 日、60–110 kg'], ['初乳', '24 小時內每頭至少 200–250 g，愈早愈好'], ['寄養', '先確保初乳再寄養；不超過有功能乳頭數、體型配對、盡量只寄養一次'], ['教槽料', '7–10 日齡起，薄薄一層、少量多次']]),
 ('wean', '離乳', '四類壓力、growth check', 'base', 11, 'weaning', [['日齡', '多國 14–28 日；歐盟 ≥28（可 21）；台灣 ≥21 天'], ['四類壓力', '營養、環境、社會、物理'], ['Growth check', 'ME 第 3–5 天才達維持、10–14 天恢復；越早離乳越嚴重'], ['對策', '教槽料、離乳體重、分批離乳、高消化性離乳料、少量多次、促進飲水']]),
 ('biosec', '生物安全', '六大要點', 'base', 11, 'biosec', [['六大要點', '避免病原污染、注重醫療品質、注重現場操作衛生、使用安全設備、注意環境清潔、注意豬隻健康及設置隔離區'], ['常考做法', '圍牆、人車管制、消毒池、腳踏消毒槽；注射衛生；無銳角地面；無氨味、控制蚊蠅；每日巡視、隔離區'], ['友善飼養', '原則上不剪齒、不剪尾'], ['考古', '111 學年問答 10 分']]),
 ('env', '生長環境', '溫度、通風、面積', 'base', 11, 'env', [['判斷溫度', '均勻分散＝適中；擠成一堆＝太冷；躲在周圍＝太熱'], ['數字', '新生仔豬 34–38°C、保育 25–30、大豬 10–21；風速 0.3 m/s ≈ −1°C；冷濕地面 −7～−10°C'], ['和疾病', '通風差、粉塵、氨味 → 咬尾、呼吸道病（MPS）加重']]),
 ('behav', '咬尾與行為', '口部刺激不足', 'base', 14, 'tailbite', [['原因', '缺乏口部刺激（每天本來拱土 7 小時）；擁擠、通風差、斷料斷水、飼糧差、無稻草、品種'], ['後果', '膿血症 → 脊椎膿瘍、後軀麻痺、化膿性關節炎、屠體廢棄'], ['預防', '環境豐富化（玉米穗、土壤）、改善通風空間飼槽飲水、移出受傷與咬尾豬；斷尾是最後手段'], ['考古', '108、111 學年問答都考']]),
 ('maternal', '母性與發情', '咬仔、背壓試驗', 'base', 14, 'maternal', [['咬仔', '初產母豬、常咬第一頭；咬仔與壓死佔離乳前損失約三分之一'], ['發情', '背壓試驗站立 ≥10 秒；公豬接觸 59% → 90% → 100%'], ['公豬', '30 週齡以下需要社會（觸覺）接觸']]),
 ('stress', '緊迫與採食中斷', '混群、運輸、留置', 'cause', 14, 'ulcer', [['重點', '混群 24 小時內打鬥、48 小時形成階層；採食中斷是胃潰瘍主要危險因子；留置 24 小時潰瘍明顯增加'], ['連到', '離乳四類壓力、胃潰瘍、咬尾']]),
 ('finefeed', '飼料太細', '槌磨機、製粒', 'cause', 14, 'ulcer', [['重點', '顆粒太細 → 胃內容物稀 → pH 梯度消失 → 胃食道部潰瘍'], ['比較', '槌磨機比滾筒磨易致潰瘍；玉米小麥較易、燕麥大麥有保護']]),
 ('inject', '注射與傷口衛生', '去勢、臍帶、鐵劑', 'cause', 11, 'biosec', [['重點', '注射、去勢、剪尾剪齒、耳號不衛生 → 梭菌傷口感染'], ['例子', '鐵劑注射後 type A 肌壞死；去勢後破傷風；咬尾傷口 → 膿血症']]),
 ('vector', '保毒動物', '老鼠、貓、蒼蠅', 'cause', 9, 'lepto', [['重點', '老鼠：鉤端；貓：弓蟲（唯一排卵囊）；蒼蠅：機械性傳播沙門氏菌（共筆）'], ['對策', '滅鼠、貓不可進豬舍、飼料加蓋、控制蚊蠅']]),
 ('mps', '豬黴漿菌肺炎 MPS', 'M. hyopneumoniae', 'resp', 9, 'mps', six('<em>M. hyopneumoniae</em>，沒有細胞壁', '所有年齡；台灣盛行', '空氣、直接接觸', '慢性乾咳、生長慢；前腹側梅干色實質化、支氣管周圍淋巴濾泡增生；高感染低死亡', '病變與病原檢測', '環境通風＋疫苗；<strong>penicillin 無效</strong>（無細胞壁）')),
 ('hyorhinis', 'M. hyorhinis', '多發性漿膜炎', 'resp', 9, 'mycoother', six('<em>M. hyorhinis</em>', '3–10 週齡', '上呼吸道常在', '多發性漿膜炎、關節炎、耳炎', '病變、培養或 PCR', '和 <em>G. parasuis</em> 鑑別')),
 ('hyosyn', 'M. hyosynoviae', '關節炎', 'resp', 9, 'mycoother', six('<em>M. hyosynoviae</em>', '初產女豬、大豬', '上呼吸道帶菌', '急性跛行；滑膜絨毛肥大、血管翳；沒有漿膜炎', '關節液', '—')),
 ('strep', '豬鏈球菌症', 'S. suis 第 2 型', 'resp', 10, 'strep', six('<em>S. suis</em>，血清型依莢膜多醣，第 2 型最重要；suilysin、MRP、EF', '5–10 週齡（16 週以下）', '扁桃腺帶菌；空氣、接觸；Trojan horse 經單核球入腦', '高燒 42.5°C、急死、腦膜炎（划水、角弓反張）、化膿性關節炎、漿膜炎、心內膜炎', '臨床＋腦膿培養；剖檢要開腦', 'penicillin 注射；全進全出。<strong>人畜共通</strong>（皮膚傷口、耳聾）')),
 ('cpc', 'C. perfringens type C', '約 3 日齡血便', 'gut', 9, 'cpc', six('<em>C. perfringens</em> type C，β 毒素', '約 3 日齡（0–3 日）', '母豬糞便、環境', '整窩血便猝死；空腸出血壞死、腸壁氣泡', '病變＋大型 G+ 桿菌', '治療無效；母豬 type C 類毒素（配種或懷孕中期，分娩前 2–3 週）')),
 ('cpa', 'type A 與 C. difficile', '第一週、無血', 'gut', 9, 'cpa', six('<em>C. perfringens</em> type A（α）；<em>C. difficile</em>（toxin A、B）', '0–7 日；<em>C. difficile</em> 1–7 日', '常在菌、抗生素使用', 'type A：乳脂狀糊便、小腸薄壁充氣；<em>C. difficile</em>：黃色糊便、<strong>結腸繫膜水腫</strong>', '病變、毒素', '<em>C. difficile</em> 也可感染人')),
 ('cocci', '球蟲症', 'Cystoisospora suis', 'gut', 15, 'cocci', six('<em>Cystoisospora suis</em>', '7–11 日齡（1–3 週）', '環境（分娩欄）卵囊；32–35°C 12 小時孢子化', '黃灰糊狀到水樣、酸奶臭；絨毛萎縮、偽膜；<strong>抗生素無效</strong>', '卵囊 hazy body、2 × 4；成對第一型裂殖子', 'toltrazuril（PO）；分娩欄清潔、全進全出。108、111 學年問答都考')),
 ('entero', '腸球菌', '2–20 日齡', 'gut', 10, 'enterokleb', six('<em>Enterococcus</em>', '2–20 日齡', '—', '水樣到乳脂狀下痢；G+ 球菌黏附絨毛', '組織切片', '—')),
 ('sd', '豬赤痢', 'B. hyodysenteriae', 'gut', 9, 'sd', six('<em>Brachyspira hyodysenteriae</em>，厭氧 G(-) 疏螺旋菌、強 β 溶血', '生長肥育（3 週以下少見）', '帶菌豬糞便', '黏液出血性、鮮紅到暗紅下痢；<strong>病變只在大腸</strong>、偽膜', '厭氧培養、PCR', 'tiamulin 等；不是人畜共通')),
 ('pe', '增生性腸病', 'Lawsonia intracellularis', 'gut', 10, 'pe', six('<em>Lawsonia intracellularis</em>，絕對細胞內寄生', '生長肥育、年輕種豬', '糞口', '消瘦下痢；迴腸末端黏膜增厚；PHE 黑色血便、迴腸腔內血塊', '鍍銀或免疫染色見細胞內菌、PCR', 'tiamulin 120／tylosin 100 ppm 14 天；口服活菌疫苗；不是人畜共通')),
 ('ulcer', '胃潰瘍', '胃食道部', 'gut', 14, 'ulcer', six('多因子：營養、管理、其他', '3–6 月齡最高；分娩母豬', '—', '蒼白、黑色焦油便、猝死；胃內血塊', '剖檢', '飼料不要太細、避免斷料、減少緊迫、控制併發病。108、111 學年問答都考')),
 ('novyi', 'C. novyi 猝死', 'aerochocolate liver', 'sys', 9, 'histo', six('<em>C. novyi</em>', '大肥育豬、母豬', '—', '猝死、快速腐敗；肝褐色多氣泡', '病變', '—')),
 ('malig', '惡性水腫與肌壞死', 'C. septicum、type A', 'sys', 9, 'histo', six('<em>C. septicum</em>、<em>C. perfringens</em> type A', '有傷口的豬；注射鐵劑的仔豬', '傷口', '惡性水腫 24 小時內死；患肢腫到臍部、皮下氣體', '病變、大型 G+ 桿菌', '注射與手術衛生')),
 ('tetanus', '破傷風', 'C. tetani', 'sys', 9, 'neuro', six('<em>C. tetani</em>，終端芽孢鼓槌狀', '幼豬', '去勢、臍帶傷口', '豎耳、四肢僵直、痙攣', '臨床', '傷口衛生。豬對<strong>肉毒</strong>抵抗力很高')),
 ('msuis', '附紅血球體症', 'M. suis', 'sys', 9, 'mycoother', six('<em>M. suis</em>（舊名 <em>Eperythrozoon</em>）', '各年齡', '血液', '貧血、蒼白、黃疸、耳發紺；溶血、脾腫大', 'real-time PCR（不能培養）', 'oxytetracycline；無疫苗')),
 ('lepto', '鉤端螺旋體病', 'Pomona', 'repro', 9, 'lepto', six('<em>Leptospira interrogans</em>，豬維持 Pomona 血清群', '繁殖母豬', '腎臟帶菌、尿液；老鼠等保毒動物', '流產、死產、弱仔；腎白斑；胎兒肝壞死', 'MAT、暗視野', 'streptomycin 25 mg/kg＋疫苗；飼料 CTC／OTC 600–800 g/ton；滅鼠。<strong>職業性人畜共通</strong>')),
 ('asuis', 'A. suis 泌尿道感染', '配種後母豬', 'repro', 10, 'asuis', six('<em>Actinobaculum suis</em>', '配種後 1–3 週母豬；公豬 6 月齡以上帶菌', '自然配種', '血尿、膿尿、猝死；膀胱炎、腎盂腎炎', '臨床＋厭氧培養', 'ampicillin 20 mg/kg 長期 20 天（講義未寫途徑）；人工授精')),
 ('toxo', '弓蟲症', 'Toxoplasma gondii', 'para', 15, 'toxo', six('<em>Toxoplasma gondii</em>；貓是終宿主', '任何年齡', '吃貓糞卵囊或鼠的組織囊體；經胎盤', '多不顯性；流產；速殖體造成多器官壞死', '血清學、壓印抹片', 'pyrimethamine 或 TMP＋磺胺；禁貓、滅鼠。人吃未熟豬肉（≥63°C、絞肉 ≥71°C）')),
 ('mange', '疥癬', 'Sarcoptes scabiei var. suis', 'para', 15, 'mange', six('<em>Sarcoptes scabiei</em> var. <em>suis</em>', '經產母豬（角化過度型）；生長豬（過敏型）', '直接接觸', '搔癢、磨蹭；耳內厚痂；皮膚增厚', '耳內刮皮、10% KOH；搔癢指數 RI &gt; 0.1（共筆）', 'ivermectin 等；控制以種豬群為主')),
 ('kidney', '豬腎蟲', 'Stephanurus dentatus', 'para', 15, 'kidney', six('<em>Stephanurus dentatus</em>', '種豬（潛伏期 9–12 個月）', '吃 L3、吃蚯蚓、經皮', '肝大片瘢痕、腎周囊腫', '<strong>尿液</strong>找蟲卵、剖檢', '避免潮濕陰涼地；從種豬群防治')),
 ('ascaris', '豬蛔蟲', 'Ascaris suum', 'para', 15, 'ascaris', six('<em>Ascaris suum</em>', '生長豬', '吃蟲卵（卵活 15 年）', '肝－肺移行 → 乳斑肝、肺出血、咳嗽；生長差', '<strong>糞便</strong>浮游法、乳斑肝', '驅蟲；40–53 天產卵')),
 ('afla', '黃麴毒素', 'Aspergillus flavus', 'tox', 15, 'myco', [['標的', '肝：B1 最毒，代謝成環氧化物 → 肝壞死、膽管增生、肝癌'], ['另外', '免疫抑制'], ['比較', '赭麴毒素 A、citrinin 是腎毒素']]),
 ('ergot', '麥角', 'Claviceps purpurea', 'tox', 15, 'ergot', [['標的', '血管收縮 → 尾、耳、蹄壞疽'], ['另外', '抑制泌乳素 → 無乳']]),
 ('don', 'DON（嘔吐毒素）', 'Fusarium', 'tox', 15, 'ergot', [['標的', '蛋白合成；豬最敏感'], ['表現', '拒食、嘔吐、生長下降；不是神經症狀']]),
 ('zea', 'Zearalenone', 'F-2 toxin', 'tox', 15, 'zea', [['標的', '動情素受體（類雌激素）'], ['表現', '女豬外陰紅腫、乳腺早熟、陰道脫；母豬週期中段 3–10 ppm → 乏情']]),
 ('iron', '缺鐵性貧血', '仔豬', 'nutri', 14, 'minerals', [['重點', '仔豬出生鐵儲存少，乳汁只供每日需求約 15%'], ['表現', '小球性低染色性貧血'], ['預防', '口服或注射 iron dextran；注射要注意衛生']]),
 ('zinc', '角化不全', '相對缺鋅', 'nutri', 14, 'minerals', [['重點', '2–4 月齡；飼料鈣過高或植酸過多造成相對缺鋅'], ['表現', '對稱紅斑、厚痂、龜裂']]),
 ('vite', '維生素 E／硒缺乏', '桑葚心', 'nutri', 14, 'vite', [['三症候群', '桑葚心（2–16 週齡猝死）、食因性肝病、白肌病'], ['注意', '缺乏的仔豬對 iron dextran 中毒特別敏感']]),
 ('salt', '食鹽中毒', '其實是缺水', 'nutri', 14, 'salt', [['重點', 'Salt poisoning／water deprivation'], ['表現', '口渴、痙攣、頭頂牆角'], ['病理', '<strong>嗜酸性球</strong>腦膜腦炎'], ['處置', '少量多次恢復飲水（補充）；檢查飲水系統']]),
 ('campy', '彎曲桿菌', 'C. coli', 'zoo', 10, 'campy', [['重點', '豬是常在菌；豬屠體最常分離到 <em>C. coli</em>'], ['人', '食媒腸胃炎']]),
 ('yersinia', '耶氏菌', 'Y. enterocolitica', 'zoo', 10, 'yersinia', [['重點', '嗜冷菌，冷藏仍可生長'], ['人', '未熟豬肉 → 胃腸結腸炎']]),
 ('melio', '類鼻疽', 'B. pseudomallei', 'zoo', 10, 'melio', [['重點', '土壤、水；豬多不顯性，屠宰時見多器官膿瘍'], ['人', '食入、吸入、皮膚接觸；人畜共通'], ['防', '乾淨或加氯飲水']]),
]

# 版面：每群 (起點 x, 起點 y, 欄數)；群內卡片依序排列
LAYOUT = {'base': (40, 60, 3), 'cause': (668, 60, 2), 'resp': (40, 340, 2), 'gut': (472, 340, 4),
          'sys': (40, 620, 4), 'repro': (864, 620, 2), 'para': (40, 790, 4), 'tox': (864, 790, 2),
          'nutri': (40, 960, 4), 'zoo': (40, 1130, 3)}
DX, DY = 196, 110

E = [
 ['wean', 'stress', 'cause', '四類壓力'], ['stress', 'ulcer', 'cause', '採食中斷'], ['finefeed', 'ulcer', 'cause', 'pH 梯度消失'],
 ['env', 'behav', 'cause', '擁擠、通風差 → 咬尾'], ['env', 'mps', 'cause', '通風差、粉塵加重'], ['biosec', 'inject', 'cause', '醫療與操作衛生'],
 ['inject', 'malig', 'cause', '鐵劑注射 → 肌壞死'], ['inject', 'tetanus', 'cause', '去勢、臍帶傷口'], ['vector', 'lepto', 'cause', '老鼠保毒'],
 ['vector', 'toxo', 'cause', '貓排卵囊、鼠'], ['vite', 'iron', 'cause', '缺 E 對鐵劑中毒敏感'], ['prod', 'wean', 'cause', '初乳、教槽料 → 離乳順利'],
 ['behav', 'stress', 'share', '混群打鬥'],
 ['sd', 'pe', 'diff', '大腸 vs 迴腸'], ['pe', 'ulcer', 'diff', '黑便猝死：迴腸 vs 胃內血塊'], ['cpc', 'cpa', 'diff', '3 日齡血便 vs 第一週無血'],
 ['cpa', 'cocci', 'diff', '第一週 vs 7–11 日齡'], ['cocci', 'entero', 'diff', '原蟲 vs G+ 球菌'], ['hyorhinis', 'hyosyn', 'diff', '漿膜炎＋關節 vs 只有關節'],
 ['hyorhinis', 'strep', 'diff', '多發性漿膜炎；化膿與否'], ['novyi', 'malig', 'diff', '猝死肝 vs 傷口水腫'], ['kidney', 'ascaris', 'diff', '乳斑；尿 vs 糞'],
 ['mange', 'zinc', 'diff', '皮膚厚痂：蟎 vs 缺鋅'], ['afla', 'zea', 'diff', '肝 vs 生殖'],
 ['mps', 'msuis', 'share', '黴漿菌：無細胞壁'], ['mps', 'hyorhinis', 'share', '黴漿菌'], ['lepto', 'asuis', 'share', '泌尿生殖、尿'],
 ['lepto', 'zea', 'share', '繁殖障礙'], ['don', 'zea', 'share', 'Fusarium'], ['toxo', 'cocci', 'share', '卵囊 2 × 4'],
 ['toxo', 'yersinia', 'share', '未熟豬肉'], ['campy', 'yersinia', 'share', '食媒'], ['lepto', 'strep', 'share', '職業性人畜共通'],
]
CH = [
 ['ulcer', '胃潰瘍鏈', 'finefeed stress wean ulcer pe behav'],
 ['mgmt', '管理與行為（問答常客）', 'prod wean biosec env behav stress maternal'],
 ['wound', '傷口與注射', 'biosec inject malig tetanus iron vite'],
 ['gut', '下痢鑑別（日齡）', 'cpc cpa cocci entero sd pe ulcer'],
 ['myco', '黴漿菌與漿膜炎', 'mps hyorhinis hyosyn msuis strep env'],
 ['zoo', '人畜共通', 'lepto strep toxo campy yersinia melio vector'],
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
ids = {n['id'] for n in N}
for a, b, *_ in E:
    assert a in ids and b in ids, (a, b)
for c in CH:
    if c[2] != '__diff__':
        for i in c[2].split():
            assert i in ids, i
# 檢查連結節存在
for n in N:
    f, sec = n['href'].split('#section-')
    assert f'id="section-{sec}"' in (SUB / f).read_text(encoding='utf-8'), n['href']
# 群組框不重疊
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
      <p class="section-desc">先不要一份一份讀。先知道整個期末範圍的形狀，再把每份講義放進對的格子裡。</p>
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <dl>
          <dt>期末範圍的三層</dt>
          <dd><ol>
            <li><strong>管理（生產醫學＋營養與其他的前半）</strong>：豬隻分期、初乳與寄養、離乳、生物安全、生長環境、行為、胃潰瘍。<strong>問答題幾乎都出在這一層</strong>（108、111 學年：胃潰瘍、咬尾、生物安全）。</li>
            <li><strong>傳染病（細菌 III、細菌 IV、寄生蟲）</strong>：依「<strong>你在豬身上看到什麼</strong>」分成呼吸道與關節、腸道（下痢鑑別）、猝死與傷口、繁殖與泌尿、寄生蟲五群。選擇題的主力。</li>
            <li><strong>營養與毒素（營養與其他的後半、黴菌毒素）</strong>：一個缺乏或一個毒素對一個標的器官，最適合用配對表記。</li>
          </ol></dd>
          <dt>一個骨架：每個病都問同樣 6 題</dt>
          <dd><strong>病原 → 誰、幾歲 → 怎麼傳 → 看到什麼 → 怎麼確認 → 怎麼防、怎麼治</strong>。這也是<a href="期末統整.html#section-master">期末統整總表</a>的欄位。選擇題幾乎都是在某一格裡出選項。</dd>
          <dt>三個貫穿全部的觀念</dt>
          <dd><ol>
            <li><strong>管理問題要寫成「原因 → 機制 → 對策」</strong>：胃潰瘍（飼料太細 → pH 梯度消失）、咬尾（缺乏口部刺激 → 啃咬升級）、離乳（四類壓力 → growth check）。老師的問答都是這種結構。</li>
            <li><strong>下痢先看日齡、再看腸段</strong>：3 日齡血便（type C）、第一週（type A、<em>C. difficile</em>）、7–11 日齡（球蟲）、生長肥育大腸（豬赤痢）或迴腸（增生性腸病）。地圖上的「下痢鑑別」故事線就是這張表。</li>
            <li><strong>人畜共通要記「怎麼傳給人」</strong>：鉤端（尿、職業）、鏈球菌（皮膚傷口、耳聾）、弓蟲與耶氏菌（未熟豬肉）、類鼻疽（土壤水）；豬赤痢與增生性腸病<strong>不是</strong>。</li>
          </ol></dd>
          <dt>這頁怎麼用</dt>
          <dd>先看<a href="#section-map">讀書地圖</a>有個整體印象 → 照<a href="#section-order">讀書順序</a>一塊一塊讀 → 每讀完一塊，回地圖開「自我測驗模式」點卡片回想 6 格 → 最後做<a href="期末模擬考.html">期末模擬考</a>。</dd>
        </dl>
      </div>
      <div class="alert alert-warn"><div class="alert-label">補充說明</div>
        <p>地圖上的卡片內容都取自本站各週筆記（講義內容）；分群方式、故事線、讀書順序與方法是整理者的建議，不是老師的分類。考試範圍與重點以老師上課為準。生殖系統疾病與屠宰衛生本學期沒有講義，地圖上沒有；需要時看 <a href="B06共筆補充.html#section-repro">B06 共筆補充</a>。</p>
      </div>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

ORDER = f'''
    <div class="section" id="section-order">
      <div class="section-head"><div class="section-num">3</div><h2>讀書順序：六個區塊</h2></div>
      <p class="section-desc">不照講義編號，照「先問答常客、再依症狀分群」。前一塊讀到的概念，後一塊會用到。</p>
      <div class="table-wrap"><table><thead><tr><th>區塊</th><th>讀哪裡</th><th>為什麼放這裡</th><th>讀完要能說出</th></tr></thead><tbody>
<tr><td>1. 管理地基</td><td>{lk(11, 'suckling', '生產醫學')}全份</td><td>問答最常出；後面每個病的「怎麼防」都回到生物安全與飼養管理</td><td>豬隻分期數字、初乳 200–250 g、寄養原則、離乳四類壓力與 growth check、生物安全六大要點各兩個做法、躺臥判斷溫度</td></tr>
<tr><td>2. 行為與胃潰瘍</td><td>{lk(14, 'behavior', '營養與其他')}前半（行為、咬尾、母性、胃潰瘍）</td><td>108、111 學年問答兩年都考胃潰瘍與咬尾</td><td>胃潰瘍三類危險因子＋機制＋預防；咬尾原因、後果、預防；背壓試驗 10 秒</td></tr>
<tr><td>3. 腸道</td><td>{lk(9, 'clos', '細菌 III 梭菌')}、{lk(9, 'sd', '豬赤痢')}、{lk(10, 'pe', '細菌 IV 增生性腸病')}、{lk(10, 'enterokleb', '腸球菌')}、{lk(15, 'cocci', '寄生蟲球蟲')}</td><td>跨三份講義，用<a href="期末統整.html#section-diarrhea">下痢鑑別表</a>一起讀最省力；球蟲診斷是問答常客</td><td>日齡 × 腸段 × 糞便；豬赤痢 vs 增生性腸病；球蟲診斷三方面</td></tr>
<tr><td>4. 呼吸道、漿膜、猝死</td><td>{lk(9, 'myco', '細菌 III 黴漿菌')}、{lk(9, 'histo', '組織毒性梭菌')}、{lk(9, 'neuro', '破傷風')}、{lk(10, 'strep', '豬鏈球菌')}</td><td>四種黴漿菌一菌一系統；梭菌按「腸道／組織／神經」分</td><td>MPS 特性與 penicillin 無效的原因（108 學年問答）；四種黴漿菌；<em>S. suis</em> 人畜共通</td></tr>
<tr><td>5. 繁殖泌尿與人畜共通</td><td>{lk(9, 'lepto', '鉤端')}、{lk(10, 'asuis', 'A. suis')}、{lk(10, 'melio', '類鼻疽')}、{lk(10, 'campy', '彎曲桿菌')}、{lk(10, 'yersinia', '耶氏菌')}</td><td>細菌 IV 後半的小病很多，用「怎麼傳給人」串起來</td><td>鉤端傳播與防治數字；A. suis 與人工授精；哪些是／不是人畜共通</td></tr>
<tr><td>6. 寄生蟲、營養、毒素</td><td>{lk(15, 'toxo', '寄生蟲')}其餘、{lk(14, 'minerals', '營養')}、{lk(15, 'myco', '黴菌毒素')}</td><td>配對型知識，最後用表格一次收</td><td>寄生蟲生活史比較（尿 vs 糞）、缺乏症對病變、毒素對標的器官</td></tr>
      </tbody></table></div>
      <div class="alert alert-info"><div class="alert-label">補充</div><p>時間不夠時，每塊先只讀各週筆記第 1 節「大方向與重點摘要」，把 5 份的骨架都過一次，再回頭補細節。區塊 1、2 建議一定先讀，因為問答 40 分大多在這裡。</p></div>
      <footer class="note-footer">本節為整理者建議的讀書順序，不是老師的上課順序。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

METHOD = '''
    <div class="section" id="section-method">
      <div class="section-head"><div class="section-num">4</div><h2>每一份怎麼讀：五個步驟</h2></div>
      <p class="section-desc">目標不是「看過」，而是闔上筆記還能把 6 格說出來、把問答骨架寫出來。</p>
      <div class="flow">
        <div class="flow-node"><strong>1. 看地圖</strong><br>這個病在哪一群、連到誰</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>2. 讀大方向</strong><br>筆記第 1 節，5 分鐘</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>3. 闔上填 6 格</strong><br>想不起來的格子打問號</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>4. 讀細節</strong><br>只補有問號的格子</div><div class="flow-arrow">→</div>
        <div class="flow-node"><strong>5. 做題</strong><br>錯的那格隔天再測</div>
      </div>
      <h3>為什麼這樣讀</h3>
      <ul>
        <li><strong>先回想再讀</strong>（第 3 步）：自己先試著寫出來，比重讀三遍記得牢；想不起來的地方，就是第 4 步要專心讀的地方。</li>
        <li><strong>問答題用骨架練</strong>：管理題寫成「原因 → 機制 → 對策」，每點一行。各週筆記最後一節有「問答方向」骨架，<a href="期末模擬考.html">期末模擬考</a>的問答附評分重點，可以自己對著給分。</li>
        <li><strong>用病例句子記，不要背清單</strong>：「約 3 日齡整窩血便、腸壁氣泡 → type C」「7–11 日齡糊便、抗生素無效 → 球蟲」「肥育豬蒼白黑便猝死，迴腸有血塊 → PHE；胃裡有血塊 → 胃潰瘍」。考題的情境題就是這種句子。</li>
        <li><strong>新的病一定要找一個舊的病比</strong>：讀增生性腸病時想豬赤痢，讀 <em>M. hyorhinis</em> 時想 <em>S. suis</em>，讀腎蟲時想蛔蟲。地圖上的虛線就是建議的配對。</li>
        <li><strong>數字只記會出選項的</strong>：日齡、溫度、劑量、ppm、天數。整理好的在<a href="期末統整.html#section-numbers">數字速背</a>。</li>
      </ul>
      <h3>每天的節奏（建議）</h3>
      <ul>
        <li>開始前 10 分鐘：用地圖的自我測驗模式，點昨天讀過的卡片，回想 6 格。</li>
        <li>主要時間：讀今天的區塊（上面五步）。</li>
        <li>結束前 10 分鐘：點今天區塊的故事線，用自己的話把整條鏈講一遍；管理題就默寫一次骨架。</li>
      </ul>
      <footer class="note-footer">本節為整理者建議的讀書方法。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

FINALSEC = '''
    <div class="section" id="section-final">
      <div class="section-head"><div class="section-num">5</div><h2>考前怎麼收尾</h2></div>
      <p class="section-desc">最後幾天不要再讀新東西，換成「跨病」與「考古」的角度把 5 份重新洗一次。</p>
      <div class="table-wrap"><table><thead><tr><th>用什麼</th><th>怎麼用</th></tr></thead><tbody>
<tr><td><a href="期末考古.html">期末考古</a></td><td>108、111 學年問答幾乎一樣：胃潰瘍、咬尾、球蟲診斷、生物安全、MPS。每題默寫一次骨架</td></tr>
<tr><td><a href="期末模擬考.html">期末模擬考</a></td><td>兩份 100 分卷，計時做；問答用評分重點自己給分</td></tr>
<tr><td><a href="期末統整.html">期末統整</a></td><td>一頁總表遮住一欄（例如「怎麼傳」），從上往下念每個病的答案；下痢鑑別、人畜共通、數字速背最後看</td></tr>
<tr><td><a href="期末國考.html">期末國考複習</a></td><td>只做錯過的題，或用條件練習抽題</td></tr>
<tr><td><a href="B06共筆補充.html">B06 共筆補充</a></td><td>看差異表，確認考試照講義的數字寫（初乳、30 週齡公豬、弓蟲溫度）</td></tr>
<tr><td>本頁地圖・自我測驗模式</td><td>隨機點卡片，6 格說不完整的，回原筆記補</td></tr>
      </tbody></table></div>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''

t = SRC.read_text(encoding='utf-8')
t = t.replace('<title>禽病學：期末讀書地圖 - yc._vetalk</title>', '<title>豬病學：期末讀書地圖 - yc._vetalk</title>')
t = t.replace('<a href="index.html">禽病學</a>', '<a href="index.html">豬病學</a>')
t = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">豬病學期末讀書地圖 Study Map</h1>', t)
t = re.sub(r'<p class="page-subtitle">.*?</p>', '<p class="page-subtitle">期末 5 份講義怎麼開始讀、彼此怎麼連起來：一個骨架、十個群組、七條故事線，加上讀書順序與自我測驗模式</p>', t, count=1)
t = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', '''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本站第 9–11、14–15 週筆記與<a href="期末統整.html">期末統整</a>；讀書方法為整理者建議</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-17</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">讀書指引（互動地圖）</div></div>
    </div>
  </div>
</section>''', t, count=1, flags=re.S)
a = t.index('    <div class="section" id="section-abstract">'); b = t.index('    <div class="section" id="section-map">')
t = t[:a] + ABSTRACT.lstrip('\n') + '\n' + t[b:]
a = t.index('    <div class="section" id="section-order">'); b = t.index('  </main>')
t = t[:a] + ORDER.lstrip('\n') + METHOD + FINALSEC + t[b:]
t = t.replace('資料來源：本課程第 13–33 份講義筆記；分群與連線為整理者歸納。', '資料來源：本課程第 9–11、14–15 週講義筆記與期末統整；分群與連線為整理者歸納。')
t = t.replace("abstract: '大方向：這 21 份在講什麼'", "abstract: '大方向：這 5 份在講什麼'")
J = lambda x: json.dumps(x, ensure_ascii=False)
t = re.sub(r'^const MAP_CL=.*$', lambda m: 'const MAP_CL=' + J(CL) + ';', t, count=1, flags=re.M)
t = re.sub(r'^const MAP_N=.*$', lambda m: 'const MAP_N=' + J(N) + ';', t, count=1, flags=re.M)
t = re.sub(r'^const MAP_E=.*$', lambda m: 'const MAP_E=' + J(E) + ';', t, count=1, flags=re.M)
t = re.sub(r'^const MAP_CH=.*$', lambda m: 'const MAP_CH=' + J(CH) + ';', t, count=1, flags=re.M)
OUT.write_text(t, encoding='utf-8')

left = [m.start() for m in re.finditer('禽|雞|21 份|13–33', t)]
print('cards', len(N), 'edges', len(E), 'chains', len(CH), '| 殘留禽病學字樣', len(left))
for i in left[:8]:
    print('  ', re.sub(r'\s+', ' ', t[max(0, i - 40):i + 40]))
