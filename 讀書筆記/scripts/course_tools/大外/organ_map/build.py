"""大動物外科「牛解剖位置與手術地圖」（左側觀、右側觀、體表與四肢三張互動圖＋文字版）。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/大外/organ_map/build.py
輸出 DVM-note/大四上/大動物外科手術及實習/牛解剖位置與手術地圖.html。
互動腳本與樣式沿用禽病學 organ_map/build.py（從原始碼讀出 CSS、JS，改成支援三張圖）。
內容整理自 week12〈牛消化道外科〉、week13〈牛雜項外科技術〉與 week03〈腹腔手術〉筆記；講義以外的解剖位置標「補充」。
"""
import html, json, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
SITE = ROOT / 'DVM-note/大四上/大動物外科手術及實習'
TPL = SITE / '期末考古.html'
OUT = SITE / '牛解剖位置與手術地圖.html'
W3, W12, W13 = 'week03_腹腔手術.html', 'week12_牛消化道外科.html', 'week13_牛雜項外科技術.html'
PAGE = {'w3': W3, 'w12': W12, 'w13': W13}

# ── 三張圖 ──
VIEWS = {
    'L': {'n': '左側 Left', 's': '左', 'id': 'omL'},
    'R': {'n': '右側 Right', 's': '右', 'id': 'omR'},
    'B': {'n': '體表與四肢', 's': '體', 'id': 'omB'},
}

# ── 類別（依手術入路） ──
CATS = {
    'ana': ('解剖位置', '#5d6d7e'),
    'L':   ('左脅腹（站立）', '#2e7d32'),
    'R':   ('右脅腹（站立）', '#c0392b'),
    'V':   ('腹側（仰躺）', '#b9770e'),
    'X':   ('體表與四肢（第 13 週）', '#2e6da4'),
    'T':   ('麻醉與其他技術', '#8e44ad'),
}

# ── 部位：id → (中文, 英文, 圖) ──
ORG = {
    # 左側
    'Lflank':  ('左腰旁窩（左脅腹切口）', 'Left paralumbar fossa', 'L'),
    'esoph':   ('食道', 'Esophagus', 'L'),
    'heart':   ('心臟', 'Heart', 'L'),
    'spleen':  ('脾臟', 'Spleen', 'L'),
    'retic':   ('網胃', 'Reticulum', 'L'),
    'rumen':   ('瘤胃', 'Rumen', 'L'),
    'lda':     ('左側變位的皺胃（LDA）', 'Left displaced abomasum', 'L'),
    'lkid':    ('左腎', 'Left kidney', 'L'),
    'pelvic':  ('子宮與膀胱', 'Uterus & bladder', 'L'),
    # 右側
    'Rflank':  ('右腰旁窩（右脅腹切口）', 'Right paralumbar fossa', 'R'),
    'liver':   ('肝臟', 'Liver', 'R'),
    'gall':    ('膽囊', 'Gallbladder', 'R'),
    'omasum':  ('瓣胃', 'Omasum', 'R'),
    'abo':     ('皺胃（正常位置）', 'Abomasum', 'R'),
    'duod':    ('十二指腸', 'Duodenum', 'R'),
    'oment':   ('大網膜', 'Greater omentum', 'R'),
    'si':      ('小腸（空腸、迴腸）', 'Jejunum & ileum', 'R'),
    'cecum':   ('盲腸與結腸', 'Cecum & spiral colon', 'R'),
    'rkid':    ('右腎', 'Right kidney', 'R'),
    # 體表與四肢
    'eye':     ('眼睛', 'Eye', 'B'),
    'nose':    ('鼻孔與口', 'Nostril & mouth', 'B'),
    'neck':    ('頸部與頸靜脈', 'Neck & jugular vein', 'B'),
    'umb':     ('臍部', 'Umbilicus', 'B'),
    'joint':   ('四肢關節', 'Limb joints', 'B'),
    'flexor':  ('前肢屈肌腱', 'Flexor tendons (forelimb)', 'B'),
    'hoof':    ('蹄（趾）', 'Claw / digit', 'B'),
    'anus':    ('肛門與直腸', 'Anus & rectum', 'B'),
    'ventral': ('腹底（仰躺手術部位）', 'Ventral abdomen', 'B'),
}

# ── 手術／技術：id → (中文, 英文, 類別, 姿勢・入路, 筆記頁, 章節 id, 一句話重點) ──
DIS = {
    'anat':       ('解剖位置', 'Topographic anatomy', 'ana', '左右兩側', W12, 'explore', ''),
    'lexp':       ('左脅腹探查性剖腹', 'Left flank exploratory laparotomy', 'L', '站立・左脅腹', W12, 'explore',
                   '懷疑創傷性網胃腹膜炎走左側；左側摸得到瘤胃、脾、網胃與橫膈、肝左緣、左腎、子宮與膀胱'),
    'rumenot':    ('瘤胃切開術', 'Rumenotomy', 'L', '站立・左脅腹', W3, 'rumenotomy',
                   '進瘤胃取異物；先把瘤胃錨定在皮膚再切開，避免內容物進腹腔；最後全部縫回去'),
    'fistula':    ('瘤胃瘻管造口（瘤胃開窗）', 'Rumen fistulation', 'L', '站立・左脅腹', W3, 'rumenfistulation',
                   '瘤胃壁整圈縫在皮膚上、裝瘻管；用於營養試驗、慢性脹氣、瘤胃液供應牛'),
    'lfap':       ('左脅腹皺胃固定術', 'Left-flank abomasopexy', 'L', '站立・左脅腹', W12, 'others',
                   '從左側直接看到 LDA 的皺胃；講義只有圖（p.21），共筆說左側空間被瘤胃佔住、不建議'),
    'rexp':       ('右脅腹探查性剖腹', 'Right flank exploratory laparotomy', 'R', '站立・右脅腹', W12, 'explore',
                   '懷疑皺胃扭轉、盲腸擴張扭轉、腸套疊、腸糞石走右側；大多腸胃道手術從右側開'),
    'omentopexy': ('右脅腹大網膜固定術', 'Right-flank omentopexy', 'R', '站立・右脅腹', W3, 'abomasopexy',
                   'DA 首選；放氣、把皺胃掃回右側，再把靠十二指腸的大網膜增厚皺褶縫到腹壁'),
    'rfap':       ('右脅腹皺胃固定術', 'Right-flank abomasopexy', 'R', '站立・右脅腹', W12, 'others',
                   '直接把皺胃縫在右腹壁；可和大網膜固定同時做（講義只有圖 p.18–20）'),
    'typhlo':     ('盲腸切開／切除', 'Typhlotomy / typhlectomy', 'R', '站立・右脅腹', W12, 'cecum',
                   '盲腸拉出體外、尖端切開排空、擠出迴腸與近端結腸內容物、雙層縫合；復發率可達 20%'),
    'siresect':   ('小腸切除與吻合', 'Small intestinal resection & anastomosis', 'R', '站立・右脅腹', W12, 'anastomosis',
                   '腫瘤、扭轉、套疊、缺血、外傷、出血性腸症候群；Gambee 縫法或 GIA 吻合器'),
    'paramed':    ('腹旁中線皺胃固定術', 'Ventral paramedian abomasopexy', 'V', '仰躺・腹底', W3, 'abomasopexy',
                   '專門處理皺胃潰瘍沾黏腹壁；仰躺從腹底直接看到皺胃；肺炎、肌肉骨骼傷、懷孕後期禁用'),
    'toggle':     ('套鎖針固定術', 'Toggle-pin abomasopexy', 'V', '仰躺・經皮', W3, 'abomasopexy',
                   '仰躺、聽診定位後經皮刺入皺胃、放兩支 toggle 打結；快又便宜但是盲刺'),
    'umbil':      ('臍疝氣與臍膿瘍', 'Umbilical hernia & abscess', 'V', '仰躺（背臥）', W13, 'umbilical',
                   '疝囊最常含皺胃；4–5 指幅一定要縫；Vest-over-pants、Zimmerman；> 10–15 cm 用網片'),
    'arthritis':  ('敗血性關節炎（Joint ill）', 'Septic arthritis', 'X', '犢牛', W13, 'arthritis',
                   '衛生差、沒消毒臍帶、被動免疫失敗；腕、跗、膝、球節；關節灌洗＋抗生素＋NSAID'),
    'tendon':     ('屈肌腱攣縮', 'Contracted flexor tendons', 'X', '犢牛・前肢', W13, 'tendon',
                   '先天、前肢雙側；輕度夾板；重度先切淺屈肌腱，不夠再切深屈肌腱'),
    'atresia':    ('無肛症', 'Atresia ani (et recti)', 'X', '新生犢牛', W13, 'atresia',
                   '1 cm 圓形切口、把直腸拉出縫到皮膚；直腸可能通陰道、尿道或膀胱'),
    'enuc':       ('眼球摘除', 'Eye enucleation', 'X', '站立・局部阻斷', W13, 'eye',
                   '4 點球後阻斷或 Peterson 阻斷（不阻斷視神經）；經眼瞼摘除'),
    'digit':      ('截趾術與蹄關節固定術', 'Digit amputation / pedal arthrodesis', 'X', '蹄部深部感染', W13, 'digit',
                   '截趾快又便宜但生產壽命短；蹄關節固定壽命較長、需早期診斷'),
    'analg':      ('脅腹麻醉', 'Flank analgesia', 'T', '站立', W12, 'analgesia',
                   '脊椎旁阻斷 T13、L1、L2（遠端／近端）或倒 L；左右脅腹手術共用'),
    'fluid':      ('胃液／瘤胃液採取', 'Rumen fluid collection', 'T', '站立・經鼻', W12, 'fluid',
                   '胃管經鼻孔沿食道到瘤胃，負壓抽瘤胃液；吸一下有空氣進來＝插到氣管'),
    'transf':     ('輸血', 'Blood transfusion', 'T', '站立', W13, 'transfusion',
                   '牛焦蟲、皺胃潰瘍、出血性腸症候群、急性出血；3.8% 檸檬酸鈉；前 15 分鐘慢輸'),
}

# ── 部位 × 手術：(部位, 手術, 說明, [圖片 'w12:gi_p009.jpg']) ──
L = [
    # ═══ 解剖位置 ═══
    ('Lflank', 'anat', '最後一根肋骨、腰椎橫突、腰角（髖結節）圍成的凹陷。左脅腹切口開在這裡，一打開正對<b>瘤胃背囊</b>（補充）。', []),
    ('esoph', 'anat', '頸部食道走在氣管的<b>左側</b>，穿過橫膈後在網胃與瘤胃交界的<b>賁門</b>進入前胃（補充）。胃管就是沿這條路走到瘤胃。', []),
    ('heart', 'anat', '在胸腔下方、左側約第 3–6 肋，左側聽診最清楚。和網胃之間只隔一層橫膈，所以網胃裡的鐵絲可以刺穿橫膈到心包，造成創傷性心包炎（補充）。', []),
    ('spleen', 'anat', '扁長形，貼在瘤胃背囊左前方與橫膈之間、最後幾根肋骨的內側（補充）。左脅腹探查摸得到（講義 p.9）。', []),
    ('retic', 'anat', '最前、最腹側的胃，緊貼橫膈，大約在第 6–8 肋、胸骨劍突上方（補充）。重的異物會沉在這裡，所以是<b>創傷性網胃腹膜炎</b>的位置。左側探查可摸到網胃與相關的橫膈區域（講義 p.9）。', []),
    ('rumen', 'anat', '佔滿<b>左半腹腔</b>，從橫膈一路延伸到骨盆入口，分背囊與腹囊（補充）。因為瘤胃把左側塞滿，除了瘤胃手術以外，大多腸胃道手術都從右側開（2022 共筆）。', []),
    ('lda', 'anat', '正常皺胃在腹底偏右（week03 講義 p.49）。LDA 時皺胃充氣、沿瘤胃與左腹壁之間往上跑，所以在<b>左側後幾根肋骨附近</b>聽診加叩診聽得到 ping（week03 p.54）。共筆：左側 ping 超過 90% 是第四胃移位。', ['w3:ab_p054.jpg']),
    ('lkid', 'anat', '反芻獸的左腎被瘤胃推到<b>正中線右側</b>、位在右腎後方，可以移動（補充）。左側探查時手要伸到瘤胃背側後方才摸得到（講義 p.9 列為左側可觸診）。', []),
    ('pelvic', 'anat', '在骨盆入口、瘤胃後方；懷孕子宮會往前、往腹側擴大（補充）。左右兩側探查都摸得到（講義 p.9）。', []),
    ('Rflank', 'anat', '右側最後一根肋骨、腰椎橫突與腰角之間的凹陷。大網膜固定術的切口：距最後一根肋骨後方約 10 cm、腰椎橫突下方約 20 cm，約 15 cm 垂直切口（week03 p.58）。', ['w3:rightflank_incision_site.png']),
    ('liver', 'anat', '幾乎整個在<b>右側</b>，貼著橫膈、藏在右側肋骨內側（補充）。右側探查摸得到肝臟面，左側只摸得到肝左緣（講義 p.9）。', []),
    ('gall', 'anat', '在肝臟腹側緣，大約右側第 10–11 肋間（補充）。右側探查可摸到（講義 p.9）。', []),
    ('omasum', 'anat', '右側約第 7–11 肋、腹腔中下段，在肝臟內側、網胃的右後方（補充）。右側探查可摸到（講義 p.9）。', []),
    ('abo', 'anat', '底部在<b>胸骨劍突上方</b>，胃體大部分略偏<b>中線右側</b>，幽門在<b>右側第 9 或第 10 肋</b>處並往上延伸（week03 講義 p.49）。RDA 或皺胃扭轉時，皺胃往右後上方脹大，右側聽得到 ping（補充）。', ['w3:abomasum_anatomy.png']),
    ('duod', 'anat', '從幽門往背側，再沿右腹壁背側往後走（降十二指腸），到腰角附近折返（補充）。右側探查可摸到（講義 p.9）；大網膜固定術就是找「靠近十二指腸的增厚大網膜皺褶」來縫。', []),
    ('oment', 'anat', '從皺胃大彎垂下、像窗簾一樣包住右側的腸子；右側一打開<b>先看到的就是大網膜</b>（2022 共筆）。小腸、盲腸、結腸都在大網膜包起來的空間裡（講義的「網膜囊內臟器」）。', []),
    ('si', 'anat', '空腸與迴腸，在右側大網膜包住的空間（網膜上隱窩）裡（補充）。右側探查可摸到大小腸（講義 p.9）。', []),
    ('cecum', 'anat', '盲腸在右腰旁窩深處、尖端朝向骨盆入口；旋迴結腸在腸繫膜內盤成圓盤狀（補充）。盲腸擴張時直腸觸診右上方摸到「像一堵牆」（2022 共筆）。', []),
    ('rkid', 'anat', '在右側最後一根肋骨到前幾個腰椎橫突下方（補充）。右側探查摸得到左右兩腎（講義 p.9）。', []),

    # ═══ 左脅腹 ═══
    ('Lflank', 'lexp', '適應症：心率 &gt; 100、腸蠕動低下且排糞少、腹痛 &gt; 8 小時。<b>左腰旁窩最適合創傷性網胃腹膜炎</b>。共筆：左側開腹也用在剖腹產（借瘤胃把其他臟器壓住再拿出子宮）。', ['w12:gi_p008.jpg', 'w12:gi_p009.jpg']),
    ('rumen', 'lexp', '左側一打開正對瘤胃。', []),
    ('spleen', 'lexp', '左側可觸診（講義 p.9）。', []),
    ('retic', 'lexp', '可摸到網胃與相關的橫膈區域：創傷性網胃腹膜炎要找的地方（講義 p.9）。', []),
    ('lkid', 'lexp', '左側可觸診（講義 p.9）。', []),
    ('pelvic', 'lexp', '左側可觸診子宮與膀胱（講義 p.9）。', []),
    ('Lflank', 'rumenot', '切口在左腰旁窩約 15–20 cm（剖腹產約 30–40 cm），依序切皮膚、外腹斜肌、內腹斜肌、腹橫肌、腹膜（2022 共筆）。', ['w3:ab_p025.jpg']),
    ('rumen', 'rumenot', '先用錨定縫合（Cushing 或 stay suture）把瘤胃壁固定在皮膚再切開，放瘤胃撐開環、環下墊布，避免內容物進腹腔；關閉時第一層單純連續、第二層內翻縫合。', ['w12:gi_p011.jpg', 'w3:ab_p029.jpg']),
    ('retic', 'rumenot', '手從瘤胃切口伸進網胃，可以取出鐵絲、鐵釘等異物（補充）。', []),
    ('Lflank', 'fistula', '在左腰旁窩把皮膚切掉一塊：教科書切圓形（約 10 cm），老師切方形或紡錘形（共筆）。', ['w3:ab_p031.jpg']),
    ('rumen', 'fistula', '先在 3、6、9、12 點鐘四點錨定，再切開瘤胃，以 3 號非吸收線單純連續把瘤胃壁整圈縫到皮膚，裝上瘻管與蓋子；約 14 天拆線。', ['w3:ab_p037.jpg', 'w3:ab_p038.jpg', 'w12:gi_p015.jpg']),
    ('lda', 'lfap', '從左側直接看到移位的皺胃（講義只有圖 p.21）。共筆：左側開不建議，空間被瘤胃佔住；也可用器械直接穿過第四胃與腹壁固定，但內容物外流、感染風險高。', ['w12:gi_p021.jpg']),
    ('Lflank', 'lfap', '切口在左腰旁窩。', []),

    # ═══ 右脅腹 ═══
    ('Rflank', 'rexp', '<b>右腰旁窩</b>適合皺胃扭轉、盲腸擴張與扭轉、腸套疊、腸植物性糞石；右側 ping 建議開腹（共筆）。一打開先看到像窗簾的大網膜。', ['w12:gi_p007.jpg', 'w12:gi_p009.jpg']),
    ('oment', 'rexp', '右側一打開先看到大網膜與降十二指腸（講義 p.9、共筆）。', []),
    ('duod', 'rexp', '右側可觸診降十二指腸（講義 p.9）。', []),
    ('abo', 'rexp', '右側可觸診皺胃與幽門區（講義 p.9）。', []),
    ('omasum', 'rexp', '右側可觸診（講義 p.9）。', []),
    ('liver', 'rexp', '右側可觸診肝臟面與右半橫膈（講義 p.9）。', []),
    ('gall', 'rexp', '右側可觸診（講義 p.9）。', []),
    ('si', 'rexp', '網膜囊內的大小腸（講義 p.9）。', []),
    ('cecum', 'rexp', '網膜囊內的盲腸（講義 p.9）。', []),
    ('rkid', 'rexp', '右側可摸到左右兩腎（講義 p.9）。', []),
    ('Rflank', 'omentopexy', '站立；右脅腹約 15 cm 垂直切口，切開腹外斜肌、鈍性分離腹內斜肌、腹橫肌與腹膜一起切開。', ['w3:rightflank_incision_site.png']),
    ('lda', 'omentopexy', '手從右側切口經瘤胃後方伸到左側，摸到 LDA 的皺胃 → 針刺最背側<b>放氣</b> → 沿瘤胃與腹壁之間往下，把皺胃從瘤胃下方<b>掃回右側</b>。', ['w3:abomasum_palpation.png', 'w3:ab_p064.jpg', 'w3:ab_p066.jpg']),
    ('oment', 'omentopexy', '把大網膜拉出切口，找<b>靠近十二指腸的增厚皺褶</b>，以 3 號非吸收線單純間斷縫在腹橫肌與腹膜上。', ['w3:ab_p067.jpg', 'w3:omentum_suture.png', 'w12:gi_p017.jpg']),
    ('duod', 'omentopexy', '縫合定位點：靠近十二指腸的大網膜增厚皺褶。', []),
    ('abo', 'omentopexy', '不直接縫皺胃（縫的是大網膜），所以看不到皺胃本身，也<b>無法預防 RDA 復發</b>。', []),
    ('Rflank', 'rfap', '右側開約 20–25 cm，先確認有沒有扭轉（共筆）。', []),
    ('abo', 'rfap', '直接把皺胃縫在右腹壁；共筆：切開第四胃用管子洩氣才能移動、復位後固定，abomasopexy 用 interlocking suture，可和大網膜固定同時做，一定要固定在腹壁上才拉得住。', ['w12:gi_p018.jpg']),
    ('Rflank', 'typhlo', '右脅腹剖腹（講義 p.27–29）。', []),
    ('cecum', 'typhlo', '盲腸拉出體外 → 尖端切開（typhlotomy）排空 → 把近端結腸與迴腸內容物擠出來 → 雙層縫合；壞死或復發做部分盲腸切除（typhlectomy）。擴張預後好、轉位保留。', ['w12:gi_p027.jpg', 'w12:gi_p028.jpg', 'w12:gi_p029.jpg']),
    ('si', 'typhlo', '迴腸內容物也要一起擠出來。', []),
    ('Rflank', 'siresect', '右脅腹剖腹（講義 p.30–33）。', []),
    ('si', 'siresect', '先結紮腸繫膜血管再切；用腸鉗避免傷腸；Gambee 縫法（單層，因為腸要蠕動）或 GIA 吻合器側側吻合（講義＋共筆）。', ['w12:gi_p030.jpg', 'w12:gi_p031.jpg', 'w12:gi_p032.jpg']),

    # ═══ 腹側（仰躺） ═══
    ('ventral', 'paramed', '仰躺；切口在劍突後方、正中線右側，和乳靜脈的相對位置見照片（week03 p.81）。', ['w3:ventral_paramedian.png', 'w12:gi_p022.jpg']),
    ('abo', 'paramed', '適應症：<b>皺胃潰瘍沾黏腹壁</b>，從腹底可以直接看到皺胃、用手處理沾黏再縫固定。', []),
    ('ventral', 'toggle', '仰臥；聽診定位：<b>劍突尾側約 4–7 吋、正中線右側約 2–3 吋</b>；套管刺入皺胃、放氣，放兩支 toggle 後在腹壁外打結（week03 p.76–77）。共筆：放倒時稍微右側躺。', ['w3:toggle_pin_illustration.png', 'w3:ab_p075.jpg', 'w3:ab_p077.jpg', 'w12:gi_p023.jpg']),
    ('abo', 'toggle', '盲刺：可能錯過皺胃、固定在錯誤位置、皺胃液流入腹腔、傷到乳靜脈造成靜脈炎。可從套管聞氣味或測 pH 確認在皺胃內；48–72 小時內食慾與乳量改善。', []),
    ('umb', 'umbil', '疝囊內容物：<b>皺胃最常見</b>、腸、網膜。2–3 指幅可不縫、4–5 指幅一定要縫（共筆）。禁食 24 小時、背臥；Vest-over-pants 或 Zimmerman；&gt; 10–15 cm 用網片＋筋膜覆蓋。', ['w13:misc_p002.jpg', 'w13:misc_p005.jpg', 'w13:misc_p006.jpg']),
    ('liver', 'umbil', '臍靜脈往肝臟走（退化後成為肝圓韌帶），感染可一路延伸到肝。', ['w13:misc_p003.jpg']),
    ('pelvic', 'umbil', '臍尿管連到膀胱頂端，是<b>最常被感染</b>的部位；臍動脈沿膀胱兩側（膀胱側韌帶）。膿瘍開腹時常三條全部移除。', []),

    # ═══ 體表與四肢 ═══
    ('joint', 'arthritis', '三大因素：衛生差、沒消毒臍帶、被動免疫失敗；3–4 週齡；常見腕、跗、膝、球節；TP &lt; 55 g/L。治療：<b>關節灌洗</b>＋廣效抗生素＋NSAID。', ['w13:misc_p009.jpg', 'w13:misc_p010.jpg', 'w13:misc_p011.jpg']),
    ('umb', 'arthritis', '臍感染是重要的入侵門戶；臍靜脈感染延伸到肝要手術切除。', []),
    ('flexor', 'tendon', '先天、多在前肢雙側；輕度用夾板（跨兩個關節、每天換）；重度先切<b>淺屈肌腱</b>，不夠再切<b>深屈肌腱</b>，必要時在掌骨近端 1/3 切懸韌帶。切口在掌骨後面中央約 6–7 cm。', ['w13:misc_p013.jpg', 'w13:misc_p019.jpg', 'w13:misc_p020.jpg']),
    ('joint', 'tendon', '依<b>球節與腕關節</b>屈曲的程度分三級。', ['w13:misc_p018.jpg']),
    ('anus', 'atresia', '直腸可能通到陰道、尿道或膀胱；1 cm 圓形切口、rectal pull-through、4–6 針縫皮下、直腸黏膜縫到皮膚；術後 5–6 分飽。', ['w13:misc_p022.jpg', 'w13:misc_p023.jpg']),
    ('eye', 'enuc', '<b>4 點球後阻斷</b>（18G、15 cm 彎針；成功＝眼球突出、角膜無感覺、瞳孔放大）或 <b>Peterson 阻斷</b>（顴弓、眶上突、下顎冠狀突圍成的區域，不阻斷視神經）；經眼瞼摘除。', ['w13:misc_p025.jpg', 'w13:misc_p026.jpg', 'w13:misc_p028.jpg']),
    ('hoof', 'digit', '截趾：快、便宜、生產壽命縮短。蹄關節固定：壽命較長，對體重重的牛與後肢外側趾、前肢內側趾較好，需早期診斷。術後 2 天換敷料、再包 6 天、3 週乾燥環境。', ['w13:misc_p029.jpg', 'w13:misc_p032.jpg', 'w13:misc_p037.jpg']),

    # ═══ 麻醉與其他技術 ═══
    ('Lflank', 'analg', '脊椎旁阻斷 <b>T13、L1、L2</b>，可麻醉整個脅腹；遠端在 L1、L2、L4 橫突末端，近端離背中線 1–2 cm；每點 10–15 mL 2% lidocaine。也可倒 L 或切口局部浸潤。', ['w12:gi_p004.jpg', 'w12:gi_p005.jpg']),
    ('Rflank', 'analg', '右脅腹手術一樣用脊椎旁阻斷或倒 L。共筆：剃毛範圍要夠大，太窄容易感染、造成皮下氣腫。', []),
    ('nose', 'fluid', '胃液採取導管經鼻孔插入，頭低、往前伸直；稍微吸一下，有空氣進來就是插到氣管（共筆）。', ['w12:gi_p035.jpg', 'w12:gi_p036.jpg']),
    ('esoph', 'fluid', '導管沿食道到賁門；導管上有到咽喉、食道、賁門的長度標記（講義 p.36）。', []),
    ('rumen', 'fluid', '負壓抽瘤胃液，一次灌 3–4 L 給病牛（瘤胃液移植）；有瘤胃開窗的牛可以直接從瘻管取（共筆）。', []),
    ('neck', 'transf', '採血：剃毛無菌、皮下局麻、2–3 cm 小切口，4–5 L 約 5–10 分鐘；抗凝劑 3.8% 檸檬酸鈉（講義 p.44）。牛通常從頸靜脈採血與輸血（補充）。前 15 分鐘慢慢輸、觀察休克。', ['w13:misc_p040.jpg', 'w13:misc_p044.jpg', 'w13:misc_p045.jpg']),
    ('abo', 'transf', '適應症之一：皺胃潰瘍出血。', []),
    ('si', 'transf', '適應症之一：出血性腸症候群（空腸出血）。', []),
    ('pelvic', 'transf', '適應症之一：急性出血，台灣最常見的是產後陰道壁血管受損（共筆）。', []),
]

# ── 圖說：從三份筆記抓 ──
CAP = {}
for key, pg in PAGE.items():
    s = (SITE / pg).read_text(encoding='utf-8')
    for m in re.finditer(r'<img src="img/[^/"]+/([^"]+\.(?:jpg|png))"[^>]*>.*?<div class="figure-caption">(.*?)</div>', s, re.S):
        CAP.setdefault((key, m.group(1)), re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(2)))).strip())


def img(ref):
    key, name = ref.split(':')
    pg = PAGE[key]
    path = f'img/{pg[:-5]}/{name}'
    assert (SITE / path).exists(), path
    assert (key, name) in CAP, ('沒有圖說', ref)
    return {'s': path, 'c': CAP[(key, name)], 'w': pg}


seen = set()
for o, d, t, ims in L:
    assert o in ORG and d in DIS, (o, d)
    assert (o, d) not in seen, ('重複', o, d); seen.add((o, d))
for k, v in DIS.items():
    assert f'id="section-{v[5]}"' in (SITE / v[4]).read_text(encoding='utf-8'), (k, v[5])
data = {
    'views': VIEWS,
    'cats': {k: {'n': v[0], 'c': v[1]} for k, v in CATS.items()},
    'dis': {k: {'n': v[0], 'en': v[1], 'cat': v[2], 'host': v[3], 'p': v[6], 'url': f'{v[4]}#section-{v[5]}'} for k, v in DIS.items()},
    'org': {k: {'n': v[0], 'en': v[1], 'v': v[2]} for k, v in ORG.items()},
    'L': [{'o': o, 'd': d, 't': t, 'i': [img(x) for x in ims]} for o, d, t, ims in L],
}
for k in DIS: assert any(x['d'] == k for x in data['L']), ('沒有部位', k)
for k in ORG: assert any(x['o'] == k for x in data['L']), ('沒有內容', k)

# ── SVG ──
BODY = ('M150 120 C180 108 205 112 222 120 C300 112 420 108 500 112 C540 110 572 114 590 128 '
        'C604 156 606 206 594 240 C584 266 562 284 528 296 C460 316 350 318 270 304 '
        'C236 298 212 286 196 268 C182 250 178 222 172 202 C164 184 150 172 138 164 Z')
HEAD = ('M150 120 C138 100 120 86 98 86 C80 86 66 98 58 118 C50 140 52 162 62 172 '
        'C74 180 90 174 102 166 C116 160 130 166 138 164 Z')
EAR = 'M140 104 C150 92 166 88 176 92 C168 102 156 108 144 112 Z'
RIBS = ''.join(f'<path class="cw-rib" d="M{x} 118 C{x-6} 170 {x-18} 226 {x-36} 286"/>' for x in (262, 296, 330, 364, 398))
SHELL = f'''<path class="cw-leg2" d="M232 290 L236 398"/><path class="cw-leg2" d="M520 288 C534 318 540 340 532 360 L528 398"/>
  <path class="cw-ghost" d="{BODY}"/><path class="cw-ghost" d="{HEAD}"/><path class="cw-ghost" d="{EAR}"/>
  <path class="cw-leg cw-legg" d="M200 280 L204 396"/><path class="cw-leg cw-legg" d="M532 300 L530 396"/>
  <path class="cw-hoof" d="M196 396 L214 396 L216 412 L194 412 Z"/><path class="cw-hoof" d="M522 396 L540 396 L542 412 L520 412 Z"/>
  {RIBS}<text class="cw-q" x="398" y="112">最後肋骨</text>
  <path class="cw-diaph" d="M236 124 C222 170 218 230 234 296"/><text class="cw-q" x="236" y="116">橫膈</text>
  <path class="cw-lung" d="M178 150 C196 128 230 130 234 150 C230 190 222 214 208 224 C190 212 174 186 178 150 Z"/>
  <circle class="cw-bone" cx="508" cy="132" r="9"/><text class="cw-q" x="508" y="112">腰角</text>'''


def org(o, inner):
    return f'<g class="om-org" data-org="{o}"><title>{ORG[o][0]}</title>{inner}</g>'


SVG_L = f'''<svg class="om-svg" id="omL" viewBox="30 60 740 370" role="img" aria-label="牛左側觀：器官位置">
  {SHELL}
  <text class="cw-lab" x="400" y="80">左側觀（頭朝左）</text>
  {org("esoph", '<path class="cw-eso" d="M104 146 C150 162 200 178 236 186 C252 190 266 192 282 196"/>')}
  {org("heart", '<path class="cw-heart" d="M192 226 C202 212 226 214 226 232 C224 252 212 268 204 274 C196 262 184 246 192 226 Z"/>')}
  {org("rumen", '<path class="cw-rumen" d="M276 132 C330 116 440 118 506 132 C536 146 548 196 542 240 C534 280 494 298 430 300 C360 302 300 294 282 274 C266 238 264 170 276 132 Z"/><path class="om-line" d="M280 214 C340 206 460 206 544 220"/><text class="cw-q" x="470" y="250">腹囊</text><text class="cw-q" x="330" y="150">背囊</text>')}
  {org("spleen", '<path class="cw-spleen" d="M244 128 C258 122 272 126 274 138 C268 170 258 200 248 214 C240 204 236 170 244 128 Z"/>')}
  {org("retic", '<circle class="cw-retic" cx="262" cy="258" r="24"/><path class="om-line" d="M248 250 L276 250 M248 260 L276 260 M256 240 L256 276 M268 240 L268 276"/>')}
  {org("lda", '<path class="cw-lda" d="M300 176 C326 154 378 156 390 182 C398 212 380 246 346 252 C316 254 298 232 298 206 Z"/><text class="cw-q" x="345" y="208">LDA</text>')}
  {org("Lflank", '<path class="cw-zone" d="M412 124 C446 120 486 122 498 130 C504 160 498 196 486 212 C462 220 432 216 418 204 C408 180 406 150 412 124 Z"/><text class="cw-q" x="456" y="176">左腰旁窩</text>')}
  {org("lkid", '<path class="cw-kid cw-behind" d="M516 140 C530 132 548 136 550 148 C548 160 530 162 518 156 Z"/>')}
  {org("pelvic", '<ellipse class="cw-blad" cx="562" cy="272" rx="13" ry="10"/><path class="cw-uterus" d="M548 240 C538 248 536 258 548 262 C562 266 574 256 584 244 L596 228"/>')}
  <g class="om-badges"></g>
</svg>'''

MIRROR = 'matrix(-1 0 0 1 800 0)'
SVG_R = f'''<svg class="om-svg" id="omR" viewBox="30 60 740 370" role="img" aria-label="牛右側觀：器官位置">
  <g transform="{MIRROR}">{re.sub(r'<text[^>]*>.*?</text>', '', SHELL)}</g>
  <text class="cw-q" x="402" y="112">最後肋骨</text><text class="cw-q" x="564" y="116">橫膈</text><text class="cw-q" x="292" y="112">腰角</text>
  <text class="cw-lab" x="400" y="80">右側觀（頭朝右）</text>
  {org("oment", '<path class="cw-oment" d="M446 178 C420 166 330 166 258 186 C242 220 244 270 266 294 C320 304 390 302 446 292 Z"/><text class="cw-q" x="300" y="296">大網膜</text>')}
  {org("Rflank", '<path class="cw-zone" d="M388 124 C354 120 314 122 302 130 C296 160 302 196 314 212 C338 220 368 216 382 204 C392 180 394 150 388 124 Z"/><text class="cw-q" x="346" y="140">右腰旁窩</text>')}
  {org("liver", '<path class="cw-liver" d="M470 128 C500 120 540 124 560 138 C566 170 560 206 546 226 C520 236 488 230 474 212 C462 186 462 150 470 128 Z"/>')}
  {org("gall", '<ellipse class="cw-gb" cx="496" cy="234" rx="10" ry="7"/>')}
  {org("omasum", '<ellipse class="cw-omasum" cx="524" cy="254" rx="24" ry="18"/><path class="om-line" d="M508 246 L540 246 M504 254 L544 254 M508 262 L540 262"/>')}
  {org("abo", '<path class="cw-abo" d="M392 282 C430 300 506 304 552 290 C564 282 558 270 546 270 C504 280 446 280 410 270 C398 266 388 272 392 282 Z"/>')}
  {org("duod", '<path class="cw-duo" d="M398 276 C386 256 386 230 398 210 C406 192 404 172 390 162 C362 152 322 150 294 154 C282 158 282 170 294 174 C322 178 350 178 372 184"/>')}
  {org("si", '<path class="cw-gut" d="M300 252 C316 268 340 264 334 248 C328 234 308 238 310 226 M352 256 C340 272 362 284 378 272 C392 262 378 246 366 252 M290 274 C300 288 320 288 324 276"/>')}
  {org("cecum", '<path class="cw-cec" d="M338 212 C306 212 268 220 244 238"/><path class="cw-colon" d="M372 222 C384 212 400 220 396 234 C392 246 374 246 372 236 C370 228 382 226 384 232"/>')}
  {org("rkid", '<path class="cw-kid" d="M402 126 C418 118 438 122 440 134 C438 146 418 148 404 142 Z"/>')}
  <g class="om-badges"></g>
</svg>'''

SVG_B = f'''<svg class="om-svg" id="omB" viewBox="30 60 740 370" role="img" aria-label="牛體表與四肢">
  <path class="cw-leg2" d="M232 290 L236 398"/><path class="cw-leg2" d="M520 288 C534 318 540 340 532 360 L528 398"/>
  <path class="cw-skin" d="{BODY}"/><path class="cw-skin" d="{HEAD}"/><path class="cw-skin" d="{EAR}"/>
  <path class="cw-leg" d="M200 280 L204 396"/><path class="cw-thigh" d="M500 170 C540 168 584 190 590 236 C592 268 576 292 556 304 C546 330 548 352 540 364 L520 362 C522 336 514 314 500 296 C486 266 478 210 500 170 Z"/><path class="cw-leg" d="M532 364 L530 396"/>
  <path class="cw-tail" d="M590 128 C604 150 610 210 606 270 C604 292 602 306 606 318"/><path class="cw-switch" d="M600 316 C604 334 616 340 612 350 C606 344 598 336 600 316 Z"/>
  <text class="cw-lab" x="330" y="80">體表與四肢（左側觀）</text>
  {org("eye", '<ellipse class="cw-eye" cx="104" cy="114" rx="8" ry="6"/><circle cx="104" cy="114" r="3" fill="#2a1d14"/>')}
  {org("nose", '<path class="cw-muzzle" d="M56 140 C52 158 58 172 70 176 C82 176 90 166 88 152 C84 140 66 134 56 140 Z"/><circle cx="64" cy="152" r="3" fill="#5a3b2e"/>')}
  {org("neck", '<path class="cw-zone" d="M150 124 C176 118 204 122 222 132 C214 170 206 210 196 248 C182 232 176 208 172 196 C164 182 152 172 140 164 Z"/><path class="cw-jug" d="M146 162 C164 180 180 210 192 246"/>')}
  {org("umb", '<path class="cw-umb" d="M368 308 C366 326 380 336 392 334 C404 332 410 322 406 306 C394 312 380 312 368 308 Z"/>')}
  {org("flexor", '<path class="cw-flex" d="M213 334 L214 376"/>')}
  {org("joint", '<circle class="cw-joint" cx="203" cy="330" r="8"/><circle class="cw-joint" cx="204" cy="378" r="7"/><circle class="cw-joint" cx="540" cy="226" r="8"/><circle class="cw-joint" cx="534" cy="340" r="8"/><circle class="cw-joint" cx="530" cy="380" r="7"/>')}
  {org("hoof", '<path class="cw-hoof" d="M196 396 L214 396 L216 412 L194 412 Z"/><path class="cw-hoof" d="M522 396 L540 396 L542 412 L520 412 Z"/>')}
  {org("anus", '<circle class="cw-anus" cx="596" cy="168" r="6"/>')}
  <text class="cw-lab" x="690" y="96">仰躺・從腹側看</text>
  {org("ventral", '''<path class="cw-skin" d="M690 112 C720 112 742 130 744 170 C748 230 742 290 720 318 C708 332 672 332 660 318 C638 290 632 230 636 170 C638 130 660 112 690 112 Z"/>
    <path class="cw-mid" d="M690 116 L690 326"/><path class="cw-milk" d="M664 300 C660 260 672 230 664 190 M716 300 C720 260 708 230 716 190"/>
    <path class="cw-xiph" d="M682 132 L690 146 L698 132"/><circle class="cw-umbd" cx="690" cy="232" r="5"/>
    <path class="cw-udder" d="M668 300 C668 322 712 322 712 300 C700 306 680 306 668 300 Z"/>
    <path class="cw-cut" d="M676 160 L676 214"/><circle class="cw-pin" cx="680" cy="176" r="3.5"/><circle class="cw-pin" cx="680" cy="196" r="3.5"/>
    <text class="cw-q" x="690" y="128">劍突</text><text class="cw-q" x="690" y="248">臍</text><text class="cw-q" x="650" y="160">牛右</text><text class="cw-q" x="730" y="160">牛左</text>''')}
  <g class="om-badges"></g>
</svg>'''

BADGE = {
    'Lflank': (456, 196), 'esoph': (160, 150), 'heart': (176, 250), 'spleen': (256, 166), 'retic': (236, 278),
    'rumen': (500, 268), 'lda': (344, 230), 'lkid': (533, 126), 'pelvic': (582, 280),
    'Rflank': (346, 196), 'liver': (520, 158), 'gall': (474, 240), 'omasum': (552, 262), 'abo': (470, 300),
    'duod': (288, 140), 'oment': (424, 270), 'si': (318, 284), 'cecum': (254, 222), 'rkid': (420, 110),
    'eye': (104, 98), 'nose': (46, 162), 'neck': (180, 160), 'umb': (386, 352), 'flexor': (230, 356),
    'joint': (186, 330), 'hoof': (230, 424), 'anus': (614, 160), 'ventral': (744, 300),
}
for k in ORG:
    assert k in BADGE, k
data['badge'] = BADGE

COW_CSS = '''<style>
.om-svg{width:min(100%, calc(var(--om-z,1) * 640px))}
.om-both .om-views{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.om-svg .cw-skin{fill:#fbf6ee;stroke:#5c4636;stroke-width:1.6}
.om-svg .cw-ghost{fill:#f6efe4;stroke:#a8957f;stroke-width:1.3;stroke-dasharray:5 4}
.om-svg .cw-zone{fill:#e7c9a3;fill-opacity:.3;stroke:#a27d48;stroke-width:1.4;stroke-dasharray:4 3}
.om-svg .cw-rib{fill:none;stroke:#cdbba3;stroke-width:1.2;stroke-dasharray:2 4}
.om-svg .cw-jug{fill:none;stroke:#3f6ea8;stroke-width:3;stroke-linecap:round;opacity:.8}
.om-svg .cw-muzzle{fill:#e8a99c;stroke:#8f5146;stroke-width:1.3}
.om-svg .cw-eye{fill:#f4ead8;stroke:#4b3526;stroke-width:1.2}
.om-svg .cw-leg{stroke:#e9dccb;stroke-width:22;stroke-linecap:round;fill:none;filter:drop-shadow(0 0 .8px #5c4636)}
.om-svg .cw-legg{stroke:#efe6da;filter:drop-shadow(0 0 .6px #a8957f)}
.om-svg .cw-leg2{stroke:#ddd0bf;stroke-width:20;stroke-linecap:round;fill:none}
.om-svg .cw-thigh{fill:#efe2cf;stroke:#5c4636;stroke-width:1.4}
.om-svg .cw-bone{fill:#efe6d2;stroke:#8c7b5f;stroke-width:1.5}
.om-svg .cw-joint{fill:#e8bd57;stroke:#8f6a14;stroke-width:1.5}
.om-svg .cw-flex{stroke:#e0b100;stroke-width:5;stroke-linecap:round;stroke-dasharray:6 3}
.om-svg .cw-udder{fill:#f2bfb5;stroke:#9a4c45;stroke-width:1.4}
.om-svg .cw-tail{fill:none;stroke:#5c4636;stroke-width:7;stroke-linecap:round}
.om-svg .cw-switch{fill:#3b2e27}
.om-svg .cw-anus{fill:#e7a6a0;stroke:#9a4c45;stroke-width:1.4}
.om-svg .cw-umb{fill:#f2c9a8;stroke:#a0613a;stroke-width:1.4}
.om-svg .cw-hoof{fill:#4a3a30;stroke:#231a14}
.om-svg .cw-q{font-size:11px;fill:#8a7462;text-anchor:middle;pointer-events:none}
.om-svg .cw-lab{font-size:13px;font-weight:700;fill:#8a7462;text-anchor:middle}
.om-svg .cw-diaph{fill:none;stroke:#b49a7e;stroke-width:1.5;stroke-dasharray:6 4}
.om-svg .cw-lung{fill:#f2c3c4;fill-opacity:.5;stroke:#c99a9c}
.om-svg .cw-heart{fill:#c8372d;stroke:#7a1d16;stroke-width:1.3}
.om-svg .cw-eso{fill:none;stroke:#d98a8a;stroke-width:6;stroke-linecap:round}
.om-svg .cw-spleen{fill:#8e3b5e;stroke:#5a1f3a;stroke-width:1.2;fill-opacity:.85}
.om-svg .cw-liver{fill:#7d2f27;stroke:#4c1914;stroke-width:1.3;fill-opacity:.85}
.om-svg .cw-gb{fill:#7fae4a;stroke:#3f6a1e;stroke-width:1.2}
.om-svg .cw-rumen{fill:#cfe0b4;stroke:#5c7a2e;stroke-width:1.5}
.om-svg .cw-retic{fill:#b8cf94;stroke:#5c7a2e;stroke-width:1.4}
.om-svg .cw-omasum{fill:#d9c49a;stroke:#8a6a2e;stroke-width:1.3}
.om-svg .cw-abo{fill:#e9a98f;stroke:#9b5a44;stroke-width:1.4}
.om-svg .cw-lda{fill:#e9a98f;fill-opacity:.7;stroke:#9b5a44;stroke-width:1.6;stroke-dasharray:5 3}
.om-svg .cw-duo{fill:none;stroke:#e39a7e;stroke-width:6;stroke-linecap:round}
.om-svg .cw-oment{fill:#f7e7a8;fill-opacity:.55;stroke:#c6a84a;stroke-width:1.3;stroke-dasharray:6 3}
.om-svg .cw-kid{fill:#8b2f2f;stroke:#561a1a}
.om-svg .cw-behind{opacity:.55;stroke-dasharray:3 2}
.om-svg .cw-blad{fill:#f3e3a6;stroke:#a9933e}
.om-svg .cw-uterus{fill:none;stroke:#e48fb0;stroke-width:9;stroke-linecap:round}
.om-svg .cw-cec{fill:none;stroke:#d79b72;stroke-width:12;stroke-linecap:round}
.om-svg .cw-colon{fill:none;stroke:#cf8f66;stroke-width:5;stroke-linecap:round}
.om-svg .cw-gut{fill:none;stroke:#e9b4a0;stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 .7px #9a6a55)}
.om-svg .cw-mid{stroke:#a8957f;stroke-dasharray:4 3}
.om-svg .cw-milk{fill:none;stroke:#3f6ea8;stroke-width:3;opacity:.7}
.om-svg .cw-xiph{fill:none;stroke:#8c7b5f;stroke-width:2}
.om-svg .cw-umbd{fill:#f2c9a8;stroke:#a0613a}
.om-svg .cw-cut{stroke:#c0392b;stroke-width:3;stroke-dasharray:5 3}
.om-svg .cw-pin{fill:#2e6da4}
.om-svg .om-org[data-org="Lflank"].dim,.om-svg .om-org[data-org="Rflank"].dim,.om-svg .om-org[data-org="oment"].dim{opacity:.35}
</style>'''

# ── 沿用禽病學的 CSS 與 JS，改成三張圖 ──
SRC = (ROOT / '讀書筆記/scripts/course_tools/禽病學/organ_map/build.py').read_text(encoding='utf-8')
CSS = re.search(r"^CSS = r'''(.*?)'''", SRC, re.S | re.M)[1]
JS = re.search(r"^JS = r'''(.*?)'''", SRC, re.S | re.M)[1]
CSS = CSS.replace('.om-svg .om-org.dim[data-org="skin"],.om-svg .om-org.dim[data-org="coelom"]{opacity:1}', '')


def sub(old, new, n=1):
    global JS
    c = JS.count(old)
    assert c == n, (old, c)
    JS = JS.replace(old, new)


VK = 'Object.keys(D.views)'
sub("S = {view:'ext'", "S = {view:'L'")
sub("const svgs = {ext: document.getElementById('omExt'), int: document.getElementById('omInt')};",
    f"const svgs = {{}}; {VK}.forEach(v => svgs[v] = document.getElementById(D.views[v].id));")
sub("const ORDER = {ext:[], int:[]};", f"const ORDER = {{}}; {VK}.forEach(v => ORDER[v] = []);")
sub("['ext','int'].forEach", f"{VK}.forEach", 3)
sub("views[v].style.display = (S.dis || S.view===v) ? '' : 'none';",
    "views[v].style.display = (S.dis ? ORDER[v].some(o => lesAt(o).length) : S.view===v) ? '' : 'none';")
sub("ORDER.ext.concat(ORDER.int, ['sys'])", f"{VK}.flatMap(v => ORDER[v])")
sub("ORDER[S.view].concat(['sys'])", "ORDER[S.view]")
sub("${D.org[o].v==='ext'?'外':'內'}", "${D.views[D.org[o].v].s}")
sub('<span class="pa">病原：${d.p}</span>', '${d.p?`<span class="pa">重點：${d.p}</span>`:\'\'}')
sub('<div class="pa">病原：${d.p}</div>', '${d.p?`<div class="pa">重點：${d.p}</div>`:\'\'}')
sub('個病${S.dis', '項${S.dis')
sub('這個部位沒有講義列出的病變。', '這個部位沒有對應的期末手術或技術。')
HINT = '''h = `<div class="om-ph"><h4>怎麼用</h4></div><div class="om-hint"><ol>
      <li>上方切換<b>左側／右側／體表與四肢</b>三張圖。左側被瘤胃佔滿；皺胃、瓣胃、肝、腸幾乎都在右側。</li>
      <li>點牛身上的<b>部位</b>或下方編號：右邊先列出它的<b>解剖位置</b>，再列出期末講義哪些手術會碰到它（附講義圖，點圖放大）。</li>
      <li>反過來查：點上方的<b>手術名稱</b>，相關的圖會並排、受影響的部位會發亮；再點一次或按「清除選擇」取消。</li>
      <li>用<b>類別</b>只看某一種入路：左脅腹、右脅腹、腹側仰躺、體表與四肢。</li>
      <li>手術名稱可以點進原本的筆記。</li></ol>
      <p>牛的圖是示意圖，器官位置有簡化；講義以外的位置描述標「補充」。</p></div>`;'''
JS, k = re.subn(r'h = `<div class="om-ph"><h4>怎麼用</h4></div>.*?</div>`;', lambda m: HINT, JS, count=1, flags=re.S)
assert k == 1
assert '雞' not in JS and '鴨' not in JS and "'ext'" not in JS, '殘留禽病學字樣'


def text_table():
    rows = []
    for v, vv in VIEWS.items():
        rows.append(f'<tr><td colspan="2" style="background:var(--bg-soft,#f6f1ea);font-weight:700">{vv["n"]}</td></tr>')
        for o, (zh, en, ov) in ORG.items():
            if ov != v:
                continue
            ls = [x for x in L if x[0] == o]
            lis = ''.join(f'<li><a href="{DIS[d][4]}#section-{DIS[d][5]}">{DIS[d][0]}</a>：{t}</li>' if d != 'anat'
                          else f'<li><b>位置</b>：{t}</li>' for _, d, t, _ in ls)
            rows.append(f'<tr><td>{zh}<br><span style="font-weight:400;font-size:.8em;color:var(--fg-muted)">{en}</span></td><td><ul>{lis}</ul></td></tr>')
    return ''.join(rows)


def side_table():
    rows = [
        ('入路', '<b>左脅腹</b>（站立）', '<b>右脅腹</b>（站立）', '<b>腹側</b>（仰躺）'),
        ('打開先看到', '瘤胃背囊', '大網膜（像窗簾）＋降十二指腸', '皺胃（腹底）'),
        ('摸得到（講義 p.9）', '瘤胃、脾、網胃與橫膈、肝左緣、左腎、網膜囊、子宮與膀胱', '大網膜、降十二指腸、皺胃與幽門、瓣胃、肝臟面、膽囊、右半橫膈、大小腸與盲腸、左右腎、膀胱與子宮', '—'),
        ('期末講義的手術', '左脅腹探查（創傷性網胃腹膜炎）、瘤胃切開、瘤胃開窗、左脅腹皺胃固定（不建議）', '右脅腹探查、大網膜固定（DA 首選）、右脅腹皺胃固定、盲腸切開／切除、小腸切除吻合', '腹旁中線皺胃固定（潰瘍沾黏）、套鎖針、臍疝氣'),
        ('ping 在這邊通常是', '左側變位的皺胃（LDA，&gt; 90%）', '皺胃右側變位／扭轉、盲腸擴張（補充）', '—'),
    ]
    head = ''.join(f'<th>{c}</th>' for c in rows[0])
    body = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows[1:])
    return f'<div class="table-wrap"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>'


chips = '<button type="button" class="om-chip" data-cat="all">全部</button>' + ''.join(
    f'<button type="button" class="om-chip" data-cat="{k}" style="--c:{c}"><i></i>{n}</button>' for k, (n, c) in CATS.items())
tabs = ''.join(f'<button type="button" class="om-tab" data-v="{k}">{v["n"]}<small></small></button>' for k, v in VIEWS.items())
figs = ''.join(f'<figure class="om-v" data-v="{k}"><figcaption>{VIEWS[k]["n"]}</figcaption>{svg}</figure>'
               for k, svg in (('L', SVG_L), ('R', SVG_R), ('B', SVG_B)))
n_img = len({i['s'] for x in data['L'] for i in x['i']})
n_surg = len(DIS) - 1
FOOT = '      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>\n'
MAP = f"""
    <div class="section" id="section-map">
      <div class="section-head"><div class="section-num">1</div><h2>互動地圖：點部位看位置與手術</h2></div>
      <p class="section-desc">{len(ORG)} 個部位（左側 {sum(v[2]=='L' for v in ORG.values())}、右側 {sum(v[2]=='R' for v in ORG.values())}、體表 {sum(v[2]=='B' for v in ORG.values())}）、{n_surg} 項期末手術與技術、{n_img} 張講義圖。</p>
{CSS}
{COW_CSS}
      <div class="om" id="omBox">
        <div class="om-bar"><span class="om-lab">類別</span>{chips}</div>
        <div class="om-dbox"><div class="om-dhead"><span class="om-lab">點手術 → 亮出相關部位</span><button type="button" class="om-chip" id="omReset">清除選擇</button></div><div id="omDList"></div></div>
        <div class="om-grid">
          <div class="om-fig">
            <div class="om-tabs">{tabs}<div class="om-zoom" title="縮放牛的大小（Ctrl／⌘＋滾輪也可以）"><span>縮放</span><button type="button" data-z="-1" aria-label="縮小">－</button><input type="range" min="50" max="150" step="5" value="100" aria-label="縮放比例"><button type="button" data-z="1" aria-label="放大">＋</button><output>100%</output></div></div>
            <div class="om-views">{figs}</div>
            <div class="om-leg"></div>
          </div>
          <aside class="om-panel" id="omPanel"></aside>
        </div>
      </div>
      <div id="omLb"><button type="button" class="x" aria-label="關閉">×</button><button type="button" class="nav prev" aria-label="上一張">‹</button><button type="button" class="nav next" aria-label="下一張">›</button><div class="cap"></div></div>
      <div class="alert alert-info"><div class="alert-label">補充</div><p>牛的圖是示意圖，不是比例正確的解剖圖：器官畫在同一個平面上，前後、內外的重疊關係有簡化（例如瓣胃其實在肝臟內側、左腎其實被推到中線右側）。手術內容整理自 week12〈牛消化道外科〉、week13〈牛雜項外科技術〉，詳細步驟在 week03〈腹腔手術〉；肋骨範圍等講義沒寫的解剖位置為一般解剖學知識，標「補充」。</p></div>
<script>const OM_DATA = {json.dumps(data, ensure_ascii=False)};</script>
{JS}
{FOOT}    </div>
"""
SIDE = f"""
    <div class="section" id="section-side">
      <div class="section-head"><div class="section-num">2</div><h2>左邊 vs 右邊 vs 腹底：一張表比較</h2></div>
      <p class="section-desc">決定從哪裡開刀，就是在問「問題器官在哪一側」。</p>
      {side_table()}
      <div class="alert alert-warn"><div class="alert-label">重點</div><p>左側幾乎被<b>瘤胃</b>佔滿，所以除了瘤胃本身、網胃異物、剖腹產以外，<b>大多腸胃道手術走右側</b>（2022 共筆）。LDA 雖然皺胃跑到左邊，最常用的大網膜固定術仍從<b>右側</b>開：手伸過瘤胃後方把皺胃掃回右側，再固定在右側。</p></div>
{FOOT}    </div>
"""
TEXT = f"""
    <div class="section" id="section-text">
      <div class="section-head"><div class="section-num">3</div><h2>文字版：依部位列出位置與手術</h2></div>
      <p class="section-desc">跟上面的地圖同一份資料，方便列印、搜尋與快速瀏覽；手術名稱可以點進原筆記。</p>
      <div class="table-wrap om-text"><table><thead><tr><th>部位</th><th>位置與相關手術</th></tr></thead><tbody>{text_table()}</tbody></table></div>
{FOOT}    </div>
"""

tpl = TPL.read_text(encoding='utf-8')
head = tpl[:tpl.index('</head>')]
head = re.sub(r'<title>.*?</title>', '<title>牛解剖位置與手術地圖（大動物外科手術及實習） - yc._vetalk</title>', head, count=1)
head += '<style>@media (min-width:1040px){.pagewrap{max-width:none}.pagebody{max-width:none}}</style>\n</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('</main></div>') + len('</main></div>'):]
pagehead = """<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">大動物外科手術及實習</a><span class="sep">›</span><span class="current">牛解剖位置與手術地圖</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">🐄 牛解剖位置與手術地圖</h1>
      <p class="page-subtitle">左側、右側、體表三張牛的圖：每個器官在哪裡，期末講義的哪些手術會碰到它</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">大動物外科手術及實習（大四上・期末範圍）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">week12 牛消化道外科、week13 牛雜項外科技術、week03 腹腔手術筆記與講義圖；2022 共筆；解剖位置補充標「補充」</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-23</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">跨筆記統整（互動圖）</div></div>
    </div>
  </div>
</section>
"""
toc = """<div class="pagewrap">
  <nav class="toc">
    <div class="section-label">本頁</div>
    <a class="active" onclick="showSection('map')" id="nav-map"><span class="nav-icon">🐄</span> 互動地圖</a>
    <a onclick="showSection('side')" id="nav-side"><span class="nav-icon">↔️</span> 左右腹底比較</a>
    <a onclick="showSection('text')" id="nav-text"><span class="nav-icon">📄</span> 文字版對照表</a>
    <div class="section-label" style="margin-top:8px;">相關頁面</div>
    <a href="week12_牛消化道外科.html"><span class="nav-icon">📘</span> week12 牛消化道外科</a>
    <a href="week13_牛雜項外科技術.html"><span class="nav-icon">📘</span> week13 牛雜項外科技術</a>
    <a href="week03_腹腔手術.html"><span class="nav-icon">📗</span> week03 腹腔手術</a>
    <a href="期末考古.html"><span class="nav-icon">📝</span> 期末考古</a>
  </nav>

  <main class="pagebody" id="mainContent">
"""
OUT.write_text(head + body_head + pagehead + toc + MAP + SIDE + TEXT + '\n  </main>\n</div>' + tail, encoding='utf-8')
print('牛解剖位置與手術地圖.html：部位', len(ORG), '手術', n_surg, '對應', len(L), '圖片', n_img)
