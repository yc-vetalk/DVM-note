"""產生 期末專題.src（影診期末專題：胸腔 X 光判讀統整）。
用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/影診/build_期末專題.py
  python3 讀書筆記/scripts/course_tools/assemble_page.py 讀書筆記/scripts/course_tools/影診/期末專題.src
內容大多直接從〈胸腔 X 光（一）〉〈胸腔 X 光（二）〉兩頁的 .src 抽出（判讀樹狀圖、肺紋理總表、各則讀書補充Note），
原頁改了以後重跑這支就會同步；本頁自己寫的只有總覽、技術、心臟大小與腔室表、看到什麼想到什麼、練習題。
圖片沿用兩頁已裁好的講義圖（img/week13_胸腔X光-心臟胸膜與縱膈/tc_pNNN.jpg 用 [[F:]]；肺臟頁 tl_ 系列用 LF()）。"""
import re, os

D = '讀書筆記/scripts/course_tools/影診/'
LUNG = open(D + 'week13_胸腔X光-氣管與肺臟.src', encoding='utf-8').read()
HEART = open(D + 'week13_胸腔X光-心臟胸膜與縱膈.src', encoding='utf-8').read()
EYE = open(D + 'week13_基本眼科診斷.src', encoding='utf-8').read()
EP = 'week13_基本眼科診斷.html'
LP = 'week13_胸腔X光-氣管與肺臟.html'
HP = 'week13_胸腔X光-心臟胸膜與縱膈.html'
B = '<span class="st st-b">補充</span>'
T = '<span class="st st-r">老師上課</span>'


def fixlinks(s, page):
    return re.sub(r'href="#section-', f'href="{page}#section-', s)


def note(src, key, page):
    """抽出 summary 含 key 的讀書補充Note 內文（去掉 details／summary），連結改指向原頁"""
    i = src.index(key)
    a = src.index('</summary>', i) + len('</summary>')
    b = src.index('\n      </details>', a)
    return fixlinks(src[a:b].strip('\n'), page)


def between(src, start, end, page, inclusive_end=True):
    a = src.index(start)
    b = src.index(end, a) + (len(end) if inclusive_end else 0)
    return fixlinks(src[a:b], page)


def LF(p, cap):
    """肺臟頁已裁好的講義整頁圖（tl_pNNN）"""
    fn = f'img/week13_胸腔X光-氣管與肺臟/tl_p{p:03d}.jpg'
    assert os.path.exists('DVM-note/大四上/獸醫臨床及影像診斷學/' + fn), fn
    alt = re.sub(r'<[^>]+>', '', cap)[:60]
    return (f'<div class="figure"><img src="{fn}" alt="{alt}" loading="lazy"><div class="figure-caption">{cap}</div>'
            f'<div class="figure-source">來源：課程講義 p.{p}（〈胸腔 X 光（一）〉同一份講義）</div></div>')


def src_line(*pages):
    links = '、'.join(f'<a href="{pg}#section-{sec}">{name}</a>' for pg, sec, name in pages)
    return f'      <p class="section-desc">原始筆記：{links}</p>'


tree = between(LUNG, '      <ul class="dtree">', '      </ul>\n      <div class="table-wrap"><table class="pt-table">', LP, False) + '      </ul>'
pt_table = between(LUNG, '      <div class="table-wrap"><table class="pt-table">', '</table></div>', LP)
lung_rep = note(LUNG, '每型的代表疾病怎麼記', LP)
n_vhs = note(HEART, '黃色那條線怎麼拉', HP)
n_eff = note(HEART, '胸水和肺水腫怎麼分', HP)
n_pec = note(HEART, '漏斗胸是什麼', HP)
n_tam = note(HEART, '為什麼右心房舒張期塌陷', HP)
n_ple = note(HEART, '胸膜腔到底是什麼', HP)
n_ptx = note(HEART, '氣胸再整理一次', HP)
# 專題頁不是練習題頁：拿掉指向原頁題號的句子
n_ple = re.sub(r'\s*<li>Q8 的 \(C\).*?</li>', '', n_ple)
n_ptx = n_ptx.replace('<h4>Q9 的四個選項怎麼分</h4>', '<h4>四種常被搞混的情況</h4>')


def eye_links(t):
    """眼科內容的 p.N 指眼科講義；寫成 p&#46;N 避開 assemble_page 的自動連結（那會連到胸腔講義）"""
    return re.sub(r'(?<![A-Za-z&])p\.(\d+)((?:[–-]\d+)?)',
                  lambda m: f'<a class="pdf-link" href="pdf/基本眼科診斷.pdf#page={m.group(1)}">p&#46;{m.group(1)}{m.group(2)}</a>', t)


def EF(n, cap):
    """眼科講義投影片圖（一頁 2 張，投影片 n 在 PDF 第 (n+1)//2 頁）"""
    fn = f'img/week13_基本眼科診斷/eye_s{n:03d}.jpg'
    assert os.path.exists('DVM-note/大四上/獸醫臨床及影像診斷學/' + fn), fn
    pg = (n + 1) // 2
    alt = re.sub(r'<[^>]+>', '', cap)[:60]
    return (f'<div class="figure"><img src="{fn}" alt="{alt}" loading="lazy"><div class="figure-caption">{cap}</div>'
            f'<div class="figure-source">來源：眼科講義 <a class="pdf-link" href="pdf/基本眼科診斷.pdf#page={pg}">p&#46;{pg}</a>（投影片 {n}）</div></div>')


def h4_to_h3(s):
    return s.replace('<h4>', '<h3>').replace('</h4>', '</h3>')


def q(n, stem, opts, ans, expl):
    lis = ''.join(f'<li>({k}) {v}</li>' for k, v in opts)
    return (f'      <div class="quiz-item"><span class="quiz-type quiz-type-mcq">選擇題</span>\n'
            f'        <div class="quiz-q">Q{n}. {stem}</div>\n'
            f'        <ul class="quiz-options">{lis}</ul>\n'
            f'        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：{ans}</div>'
            f'<p class="quiz-explain">{expl}</p></details>\n      </div>')


n_eye = eye_links(note(EYE, 'STT、TBUT、OSA 各在問什麼', EP))
n_fun = eye_links(note(EYE, '毯部反光為什麼會變亮或變暗', EP))

QUIZ = [
    ('一張胸腔側位片是在吐氣時拍的、動物又偏胖，最容易被誤判成哪一種肺紋理？',
     [('A', '支氣管型'), ('B', '間質型'), ('C', '血管型'), ('D', '氣胸')], '(B)',
     '(A) 錯：支氣管型要看到管壁的平行線與圈圈，不是整片變灰。(B) 對：吐氣時肺裡空氣少、肥胖又多一層軟組織，整片肺偏灰，像非結構型間質型；講義要求吸氣末拍（p.3），呼吸時相與體態都列為正常變異（p.14）。(C) 錯：血管型是看血管粗細，跟背景灰不灰無關。(D) 錯：氣胸是變黑，不是變灰。'),
    ('判讀樹狀圖的第一個問題「變白的地方血管看得到嗎」，答案是看不到時代表？',
     [('A', '支氣管型'), ('B', '間質型'), ('C', '肺泡型'), ('D', '血管型 hypovascular')], '(C)',
     '(A) 錯：支氣管型血管看得到。(B) 錯：間質型背景變灰，但血管還看得到（p.43、50）。(C) 對：肺泡被液體或細胞填滿、或肺葉塌陷，該區看不到血管（p.53）。(D) 錯：hypovascular 是血管變細，肺野反而偏黑，不是「變白看不到血管」。'),
    ('一隻貓的胸片上，某一葉肺變白、體積變小，但看不到 air bronchogram。下列何者最正確？',
     [('A', '沒有 air bronchogram，所以不是肺泡型'), ('B', '可能是肺塌陷，要拍 VD 看縱膈有沒有往患側偏'), ('C', '一定是胸水'), ('D', '一定是肺腫塊')], '(B)',
     '(A) 錯：貓的肺泡型可能沒有 air bronchogram（p.61），要看該區血管（p.53）；支氣管被黏液堵住的塌陷，支氣管裡也沒空氣（補充）。(B) 對：肺塌陷是肺泡型的原因之一（p.59），講義寫要拍 VD；縱膈會往塌陷那側偏（p.123）。(C) 錯：胸水會有葉間裂線、肺離開胸壁，不是單一葉變小。(D) 錯：腫塊邊界清楚、體積不會讓該葉變小（p.63）。'),
    ('貓的胸片看到明顯的 tramline 與 donut，最先要想到？',
     [('A', '細菌性肺炎'), ('B', '貓氣喘／慢性支氣管炎'), ('C', '心因性肺水腫'), ('D', '轉移性腫瘤')], '(B)',
     '(A) 錯：細菌性肺炎的典型表現是肺泡型，常在前腹側（補充）。(B) 對：tramline、donut 是支氣管型（p.40–41），講義列的原因以慢性支氣管炎為首（p.42），貓最常見的是貓氣喘（補充）。(C) 錯：肺水腫是肺泡型或間質型（p.59）。(D) 錯：轉移多是多發結節（p.48）。'),
    ('下列哪一個徵象最支持「胸水」而不是「肺水腫」？',
     [('A', 'Air bronchogram'), ('B', '葉間裂線（pleural fissure lines）變明顯'), ('C', '只有心臟後緣的一段邊界消失'), ('D', '肺門周圍對稱變白')], '(B)',
     '(A) 錯：air bronchogram 是肺泡裡有液體、支氣管還有氣，屬於肺泡型（p.55）。(B) 對：葉間裂線正常看不到，胸膜腔有液體才會變白（p.102、105）。(C) 錯：局部邊界消失是 border effacement，肺泡型病灶貼著心臟（p.57）；胸水會讓整個心臟、橫膈邊界都不見（老師上課）。(D) 錯：肺門周圍對稱變白是狗心因性肺水腫的典型分布（補充）。'),
    ('氣胸的側位片上「心臟離開胸骨」，原因是？',
     [('A', '空氣把心臟往上推，心臟真的浮起來'), ('B', '側躺時塌陷的肺托不住心臟，心臟往下掉，心臟和胸骨之間被空氣填滿'), ('C', '右心擴大'), ('D', '胸骨下脂肪')], '(B)',
     '(A) 錯：老師：「看起來好像心臟浮起來，其實心臟是沉下去的。」(B) 對：肺塌陷後心臟受重力往靠桌面那側掉，原本的位置被空氣填滿，片子上就多一條黑帶（p.110）。(C) 錯：右心擴大是心臟和胸骨接觸增加，剛好相反（p.93）。(D) 錯：胸骨下脂肪也會讓心臟看起來離開胸骨（p.78），但那段是脂肪密度，不是空氣，也不會有周邊沒血管、透亮度增加。'),
    ('用影像軟體量 VHS 時，沿脊椎的黃線（尺）拉得比實際 5 節椎體長，VHS 會？',
     [('A', '變大'), ('B', '變小'), ('C', '不變'), ('D', '看 S 的方向而定')], '(B)',
     '(A) 錯：拉短才會變大。(B) 對：軟體以為每節椎體變長，同樣長的 L、S 換算出的節數變少。(C) 錯：VHS 就是 L、S 除以一節椎體長，尺變了結果就變。(D) 錯：L、S 都用同一把尺，方向無關。正確拉法：起點 T4 前緣（p.79、84），刻度對齊椎間隙；拉完用 mm ÷ 節數驗算。'),
    ('貓的 VHS 量得 6.0，量法確認無誤。下列哪一個最不可能是原因？',
     [('A', '脫水、低血容'), ('B', 'Addison\'s disease'), ('C', '肥厚性心肌病'), ('D', '肺過度充氣')], '(C)',
     '貓 VHS 正常 6.7–8.1（p.82），6.0 偏小，要想小心臟（p.87）。(A) 可能：低血容（休克、脫水）。(B) 可能：Addison\'s 列在低血容與肌肉量流失（p.87）。(C) 最不可能：心肌病多讓心臟變大或正常，不會變小。(D) 可能：肺過度充氣是 p.87 列的假象。'),
    ('心臟超音波看到右心房在舒張期塌陷，為什麼是右心房先塌？',
     [('A', '右心房壁最厚'), ('B', '右心房壓力最低、壁最薄，心包壓力一升高就最先被壓扁'), ('C', '右心房最靠近心包積液'), ('D', '右心房收縮力最強')], '(B)',
     '(A) 錯：右心房壁最薄。(B) 對：心包壓力超過腔室內壓就壓扁它；右心房內壓只有幾 mmHg，所以第一個塌，代表心包填塞（p.97）。(C) 錯：積液包住整顆心臟，不是只靠近右心房。(D) 錯：收縮力和塌陷無關，塌陷發生在壓力最低的時候。'),
    ('一隻 12 歲吉娃娃有嚴重二尖瓣疾病，突然虛脫，超音波看到少量心包積液與右心房塌陷。最可能的原因？',
     [('A', '特發性心包積液'), ('B', '左心房破裂造成急性血心包'), ('C', '心基部腫瘤'), ('D', '右心衰竭的漏出液')], '(B)',
     '(A) 錯：特發性多見於中大型犬，積液通常是慢慢累積、量多（補充）。(B) 對：小型犬嚴重 MMVD 時左心房被撐破，急性出血，心包來不及撐開，<strong>少量就填塞</strong>（補充）。(C) 錯：心基部腫瘤好發短吻犬，病程較慢（補充）。(D) 錯：右心衰竭的心包積液量少、很少填塞，也不會突然發生。講義 p.96 把血心包、腫瘤性（出血性）、凝血異常列為心包積液原因。'),
    ('關於胸膜腔，下列何者正確？',
     [('A', '胸膜腔包含心臟以外的所有胸腔構造'), ('B', '肺位在胸膜腔裡面'), ('C', '正常只有少量潤滑液，X 光看不到'), ('D', '貓的左右胸膜腔相通')], '(C)',
     '(A) 錯：那是縱膈（除了肺、後腔靜脈、右膈神經以外都有，p.100）。(B) 錯：肺被臟層胸膜包著，位在胸膜腔外側；胸膜腔是兩層胸膜之間的潛在空間（p.101）。(C) 對：正常看不到胸膜腔，也看不到葉間裂（p.100、102）。(D) 錯：狗有開窗相通，貓沒有（p.101）。'),
    ('一隻幼年法鬥的側位片上，後段胸骨往背側凹、心臟被往背側推，VD 上心臟偏左、看起來很大。下列何者正確？',
     [('A', 'VHS 偏大就可以診斷心臟擴大'), ('B', '這是漏斗胸，心臟可能是被擠壓的假性變大，要用心臟超音波確認'), ('C', '心臟離開胸骨一定是氣胸'), ('D', '要立刻胸腔穿刺')], '(B)',
     '(A) 錯：胸廓變形時心臟被擠壓、輪廓變形，VHS 不可靠（補充）。(B) 對：漏斗胸是講義「胸骨異常」造成心臟背側位移的代表（p.78）；心臟本身有沒有病要用超音波確認（補充）。(C) 錯：心臟背側位移還有脂肪、胸骨異常、縱膈偏移等原因（p.78）。(D) 錯：沒有胸水或氣胸的證據，不需要穿刺。'),
    ('一隻狗眼睛紅、有分泌物，STT 20 mm/min，TBUT 5 秒，OSA 看到脂質層很薄、瞼板腺大量缺失。最可能是？',
     [('A', '水液不足型乾眼'), ('B', '蒸發型乾眼（瞼板腺功能異常）'), ('C', '正常，因為 STT 正常'), ('D', '角膜潰瘍')], '(B)',
     '(A) 錯：水液不足型的 STT 會低（≤14 mm/min 就算輕度以上）。(B) 對：瞼板腺缺失 → 脂質層不足 → 眼淚蒸發快 → TBUT 短（正常狗約 20 秒），STT 卻可能正常。(C) 錯：STT 只看分泌量，<strong>STT 正常仍然可能乾眼</strong>。(D) 錯：潰瘍要看螢光素染色的綠色區，題目沒有提到。'),
    ('做 TBUT 和做角膜潰瘍螢光素染色，看的東西有什麼不同？',
     [('A', '兩者都看綠色染色區'), ('B', 'TBUT 看第一個黑色破裂點並計時；潰瘍看綠色染色區'), ('C', 'TBUT 不用螢光素'), ('D', '潰瘍染色要計時')], '(B)',
     '(A) 錯：TBUT 看的是黑點。(B) 對：螢光素是水溶性、分布在淚膜裡，淚膜破裂處沒有染劑變成黑點；潰瘍是上皮缺損、外露的基質吸附染劑變綠。(C) 錯：不用螢光素的是 OSA 的 NIBUT。(D) 錯：計時的是 TBUT。'),
]

quiz_html = '\n'.join(q(i, *x) for i, x in enumerate(QUIZ, 1))

LOOKUP = [
    ('心臟和胸骨之間有黑色空氣帶，肺野周邊沒有血管', '氣胸', 'p.110'),
    ('心臟離開胸骨，但中間是脂肪密度', '胸骨下／心包脂肪、胸骨異常（漏斗胸）', 'p.78'),
    ('心臟和胸骨接觸面積增加、前緣變圓', '右心擴大', 'p.93'),
    ('VD／DV 心臟呈倒 D 字形', '右心擴大', 'p.93'),
    ('側位 12–2 點鼓起、tall heart、左主支氣管被抬高', '左心（左心房）擴大', 'p.90'),
    ('VD／DV 1–2 點有東西凸出', '主肺動脈幹變大', 'p.75'),
    ('貓 VD 心臟呈愛心形', '兩側心房擴大（貓心肌病）', 'p.92'),
    ('整顆心臟圓球狀、邊緣特別銳利', '心包積液', 'p.95'),
    ('細白線從胸壁往肺門走（葉間裂線）', '胸水', 'p.105、109'),
    ('肺邊緣離開胸壁、中間沒有血管；肋膈角變鈍', '氣胸（DV 最清楚）', 'p.111'),
    ('白色實質化區域裡有黑色分岔的支氣管', 'Air bronchogram → 肺泡型', 'p.55'),
    ('病灶貼著心臟，交界那段邊緣消失', 'Border effacement → 肺泡型', 'p.57'),
    ('含氣肺葉旁一條白色直線邊緣', 'Lobar sign → 肺泡型', 'p.58'),
    ('平行線＋空心小圓圈', 'Tramline／donut → 支氣管型', 'p.40–41'),
    ('整片背景變灰、血管還看得到', '非結構型間質型（先排除吐氣、肥胖、曝光不足）', 'p.43、50'),
    ('多個 2–3 mm 以上的小結節', '多發結節：轉移、淋巴瘤、黴菌', 'p.48'),
    ('邊界清楚的圓形 &gt; 4 cm', '肺腫塊', 'p.44、63'),
    ('肺血管比第 9／10 肋骨寬（DV）、或超過第 4 肋 75%（側位）', 'Hypervascular', 'p.67–68'),
    ('肺血管細如線、心臟也小', 'Hypovascular：低血容、Addison\'s', 'p.68、87'),
    ('氣管和胸椎平行', '心臟變大或心基部／前縱膈腫塊把氣管往上推', 'p.21–24'),
    ('沿著線一路往後都看得到的 stripe sign', '食道有氣 → 想巨食道', 'p.33'),
    ('單一肺葉變白變小、縱膈往同側偏', '肺塌陷', 'p.59、123'),
]
lookup_rows = ''.join(f'<tr><td>{a}</td><td><strong>{b}</strong></td><td>{c}</td></tr>' for a, b, c in LOOKUP)

SRC = f'''@@meta dir=DVM-note/大四上/獸醫臨床及影像診斷學
@@meta template=week13_胸腔X光-心臟胸膜與縱膈.html
@@meta file=期末專題.html
@@meta pdfpages=135
@@meta crumb=期末專題：胸腔 X 光與眼科檢查統整
@@meta title=獸醫臨床及影像診斷學：期末專題－胸腔 X 光與眼科檢查統整
@@meta h1=期末專題：胸腔 X 光與眼科檢查統整 Final Review
@@meta subtitle=把胸腔兩堂課與複習時的問答整理成一頁：判讀順序、肺紋理樹狀圖與總表、胸膜腔（胸水 vs 肺水腫、氣胸）、心臟大小與 VHS 怎麼量、心包填塞、胸骨異常，眼科淚液檢查（STT、TBUT、OSA 與乾眼分型）與眼底毯部反光，以及「看到什麼想到什麼」速查表與練習題
@@meta source=課程講義〈Cardiovascular and respiratory systems〉Ya-Jane Lee（p.1–134）、〈基本獸醫眼科診斷及學習要點〉林中天教授＋上課錄音＋複習時的問答；內容由〈胸腔 X 光（一）〉〈胸腔 X 光（二）〉〈基本眼科診斷〉三頁整理，圖取自各自的講義
@@meta pdf=胸腔Thoracic.pdf
@@meta imgdir=week13_胸腔X光-心臟胸膜與縱膈
@@meta prefix=tc
@@meta date=2026-12-24
@@group 總覽
@@sec abstract|⭐|大方向與判讀順序|大方向與判讀順序
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>先確認片子能判讀</strong>：吸氣末、沒有旋轉、前肢往前拉、曝光夠；吐氣與肥胖會讓肺看起來像間質型。</li>
          <li><strong>肺紋理第一個問題</strong>：變白的地方血管看得到嗎？看不到＝肺泡型。</li>
          <li><strong>胸水在肺外、肺水腫在肺裡</strong>：胸水有葉間裂線、肺離開胸壁；氣胸是肺離開胸壁、外圍沒有血管。</li>
          <li><strong>VHS 用動物自己的椎體當尺</strong>：從 T4 前緣數，貓 &lt;8（6.7–8.1）、狗看品種；軟體的尺要拉對。</li>
          <li><strong>右心房舒張期塌陷＝心包填塞</strong>：右心房壓力最低、最先被壓扁。</li>
          <li><strong>STT 正常仍然可能乾眼</strong>：STT 看量、TBUT 看穩定度、OSA 找原因；TBUT 看黑點、潰瘍看綠色。</li>
        </ol>
      </div>
      <p>這頁把〈胸腔 X 光（一）〉〈胸腔 X 光（二）〉兩頁的判讀方法、表格，以及複習時問過的問題（肺塌陷的貓、VHS 黃線、胸水 vs 肺水腫、氣胸、心包填塞、漏斗胸）統整在一起。每一節最上面有連回原筆記的連結；胸腔各節的頁碼是講義〈Cardiovascular and respiratory systems〉，眼科那一節是眼科講義。標「補充」的是講義以外的教科書內容，標「老師上課」的是本學期錄音。</p>
      <h3>一張胸片的判讀順序（整理）</h3>
      <ol>
        <li><strong>技術</strong>：哪一側躺、吸氣還是吐氣、有沒有旋轉、曝光（<a href="#section-tech">下一節</a>）。</li>
        <li><strong>胸廓與骨骼</strong>：肋骨、胸骨（漏斗胸）、脊椎。</li>
        <li><strong>胸膜腔</strong>：有沒有葉間裂線、肺有沒有離開胸壁（胸水、氣胸）。</li>
        <li><strong>縱膈</strong>：氣管位置、有沒有腫塊、偏移、積氣。</li>
        <li><strong>心臟</strong>：位置、大小（VHS）、哪個腔室變大。</li>
        <li><strong>肺血管</strong>：和肋骨比粗細。</li>
        <li><strong>肺實質</strong>：用樹狀圖判斷紋理，找出主要紋理。</li>
      </ol>
      <p>{B}由外往內、固定順序看，才不會被最明顯的病灶吸走注意力而漏看其他地方。</p>
@@sec tech|📸|技術與擺位|第 0 步：片子能判讀嗎？
{src_line((LP, 'technique', '〈胸腔 X 光（一）〉適應症與攝影技術'))}
      <div class="table-wrap"><table>
        <thead><tr><th style="width:26%;">想看什麼</th><th>拍哪幾張（p.11）</th></tr></thead>
        <tbody>
          <tr><td>肺實質</td><td><strong>VD</strong></td></tr>
          <tr><td>心臟大小、形狀、後葉肺血管</td><td><strong>DV</strong></td></tr>
          <tr><td>心臟病</td><td><strong>RLR＋DV</strong>（右側躺時心臟被右肺的 cardiac notch 托住，位置較固定）</td></tr>
          <tr><td>整個胸腔</td><td><strong>LLR＋VD</strong>；最好 RLR、LLR、DV／VD 都拍</td></tr>
          <tr><td>轉移篩檢</td><td>{B}左右側位＋VD 三張</td></tr>
        </tbody>
      </table></div>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:26%;">檢查項目</th><th>標準</th><th>做錯會怎樣</th></tr></thead>
        <tbody>
          <tr><td>呼吸時相</td><td>吸氣末拍、低 mAs（p.3）</td><td>吐氣時肺偏灰，像間質型；橫膈往前、肺看起來變小</td></tr>
          <tr><td>擺位</td><td>前肢往前拉；側位胸骨與脊椎同高、DV／VD 胸骨與脊椎重疊（p.4、6）</td><td>前肢蓋住前胸；旋轉讓心臟、縱膈看起來偏移</td></tr>
          <tr><td>看片方向</td><td>側位頭在左；DV／VD 頭朝上、動物左側在看片者右邊（p.12）</td><td>左右搞反</td></tr>
          <tr><td>正常變異</td><td>品種、年齡（胸腺、老化）、體態（脂肪）、呼吸時相、心動週期、姿勢（p.14）</td><td>把正常變異當病灶</td></tr>
        </tbody>
      </table></div>
      <div class="grid-2">
      {LF(4, '側位擺位：照野要包含胸廓入口到橫膈，中心在肩胛骨後緣、約胸高 2/3。')}
      {LF(10, '同一隻狗的右側位與左側位：心臟形狀、橫膈不一樣是正常的，判讀前先確認哪一側躺。')}
      </div>
@@group 肺
@@sec lung|🫁|肺紋理樹狀圖與總表|肺紋理：判讀樹狀圖、總表與代表疾病
{src_line((LP, 'summary', '〈胸腔 X 光（一）〉肺紋理總表'), (LP, 'patterns', '肺紋理總論'))}
      <div class="alert alert-success"><div class="alert-label">重點</div><p>第一步先問<strong>「血管看得到嗎？」</strong>看不到＝肺泡型；看得到，再找平行線與圈圈（支氣管型）或背景變灰、線網、結節（間質型），最後看血管本身的粗細（血管型）。</p></div>
      <h3>判讀樹狀圖 Decision Tree</h3>
{tree}
      <h3>肺紋理分類總表（含代表圖，點圖放大）</h3>
{pt_table}
      <h3>每型的代表疾病（複習時修正過的版本）</h3>
{h4_to_h3(lung_rep).replace('<ol>', '<ol>', 1)}
@@group 胸膜腔
@@sec pleural|💧|胸膜腔是什麼|胸膜腔、縱膈與心包：三個空間
{src_line((HP, 'pleural', '〈胸腔 X 光（二）〉胸膜腔'))}
{h4_to_h3(n_ple)}
      <div class="grid-2">
      [[F:101|【是什麼】胸膜腔解剖示意。【看什麼】肺胸膜貼在肺上，肋胸膜貼胸壁、縱膈胸膜貼縱膈；兩層之間是胸膜腔。【所以呢】胸膜腔是潛在空間，正常沒有東西。]]
      [[F:104|【是什麼】縱膈反折與葉間裂的位置（側位 A、VD B）。【所以呢】胸水時葉間裂線會沿這些位置出現，先知道正常位置才不會誤判。]]
      </div>
@@sec effusion|🌊|胸水 vs 肺水腫|胸水 vs 肺水腫
{src_line((HP, 'pleural', '〈胸腔 X 光（二）〉胸膜腔'), (LP, 'alveolar', '〈胸腔 X 光（一）〉肺泡型'))}
{h4_to_h3(n_eff)}
      <div class="grid-2">
      [[F:106|【是什麼】胸水 VD：左正常肺葉輪廓（藍線），右胸水。【看什麼】肺葉邊緣被液體分開、葉間出現白色裂線、肋膈角變圓。]]
      [[F:109|【是什麼】各種葉間裂線（pleural fissure lines）。【看什麼】白色箭頭指出細白的裂線。【所以呢】細白線從胸壁往肺門走 → 胸水。]]
      </div>
      <div class="grid-2">
      [[F:108|【是什麼】胸水在 VD（c）與 DV（d）的差別。【看什麼】VD 時液體流向背側、心臟仍被肺襯出；DV 時液體積在胸骨側包住心臟。【所以呢】液體會跟著姿勢移動，肺水腫不會。]]
      {LF(61, '對照：貓的肺水腫（VD）。圈內一片白、看不到血管，但沒有 air bronchogram；肺沒有離開胸壁、也沒有葉間裂線。')}
      </div>
@@sec ptx|🫧|氣胸|氣胸：每個徵象為什麼會出現
{src_line((HP, 'pleural', '〈胸腔 X 光（二）〉胸膜腔（氣胸）'))}
{h4_to_h3(n_ptx)}
      <div class="grid-2">
      [[F:110|【是什麼】氣胸側位。【看什麼】左示意：側躺時肺塌陷、心臟落下但與胸骨間有空氣；右 X 光：心臟與胸骨分開、周邊沒有肺紋理。【所以呢】「心臟浮起來」是側躺時的投影假象。]]
      [[F:111|【是什麼】氣胸 DV（A）與局部放大（B）。【看什麼】黑箭頭＝回縮的肺邊緣、白箭頭＝胸壁，兩者之間是沒有血管的空氣。【所以呢】肺邊緣到胸壁之間沒有血管＝氣胸。]]
      </div>
@@group 心臟
@@sec heartsize|📏|心臟大小與 VHS|心臟大小：VHS 怎麼量、偏大偏小怎麼想
{src_line((HP, 'size', '〈胸腔 X 光（二）〉VHS 與 VLAS'), (HP, 'small', '正常大小與小心臟'), (HP, 'enlarge', '心臟變大'))}
      <h3>VHS 量法（p.79–82）</h3>
      <ol>
        <li><strong>L</strong>：隆凸腹側 → 心尖，最長軸。<strong>S</strong>：與 L 垂直、心臟最寬處。</li>
        <li>L、S 分別從 <strong>T4 前緣</strong>沿胸椎往後放，數幾節（到 0.1 節）；VHS＝L＋S。</li>
        <li>正常值：<strong>貓 6.7–8.1（平均 7.5，簡化成 &lt;8）</strong>（p.82）；狗一般 9.2–10.5，品種差異大（p.80）。</li>
        <li>{T}「不要說 T4 算一個——就是從 T4 前緣直接開始數。」</li>
      </ol>
      <div class="grid-2">
      [[F:79|【是什麼】VHS 量法示意。【看什麼】L（隆凸到心尖）、S（垂直最寬）；上方兩條線從 T4 前緣沿胸椎放置。【所以呢】此例 L＝6、S＝5，VHS＝11。]]
      [[F:82|【是什麼】貓的 VHS。【看什麼】側位上量得 3.3（S）＋4.4（L）＝7.7。【所以呢】貓正常 6.7–8.1，&lt;8 視為正常。]]
      </div>
      <h3>用軟體量：黃線怎麼拉</h3>
{h4_to_h3(n_vhs).replace('<h3>', '<h4>').replace('</h3>', '</h4>')}
      <h3>偏小、偏大各想什麼</h3>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:15%;"></th><th>原因（講義）</th><th>下一步</th></tr></thead>
        <tbody>
          <tr><td><strong>偏小</strong>（microcardia，p.87）</td><td>假象：深胸犬、肺過度充氣、氣胸與縱膈偏移、深吸氣；低血容：休克、脫水、Addison's；肌肉量流失：消瘦、Addison's、萎縮性肌病；收縮性心包炎；開胸手術後</td><td>先確認 L、S 沒量短；看肺血管是否也變細（hypovascular）</td></tr>
          <tr><td><strong>偏大</strong>（p.88–89）</td><td>運動犬種（greyhound）、心包與縱膈脂肪、輸液過量、心搏過緩（鎮靜）、二尖瓣閉鎖不全、先天心臟病、心肌病、心包膜疾病、慢性貧血等</td><td>看是哪個腔室（下表）；X 光分不出擴張或肥厚，要心臟超音波（p.88）</td></tr>
          <tr><td><strong>形狀正常卻有病</strong>（p.86）</td><td>心律不整、利尿劑用太多、向心性肥厚、小分流、心內膜炎、急性心肌衰竭</td><td>心臟超音波與 ECG</td></tr>
        </tbody>
      </table></div>
@@sec chambers|❤️|哪個腔室變大|哪個腔室變大：時鐘位置與左右心擴大
{src_line((HP, 'anatomy', '〈胸腔 X 光（二）〉時鐘位置'), (HP, 'enlarge', '心臟變大'))}
      <p>{T}口令：<strong>右前左後</strong>。</p>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:18%;">時鐘位置</th><th>側位（p.72–73）</th><th>VD／DV（p.74–75）</th></tr></thead>
        <tbody>
          <tr><td>11–1 點</td><td>心基部：主動脈弓、隆凸</td><td>主動脈弓（藏在縱膈）</td></tr>
          <tr><td>1–2 點</td><td rowspan="2">12–3 點：<strong>左心房</strong></td><td><strong>主肺動脈幹</strong></td></tr>
          <tr><td>2–3 點</td><td><strong>左心耳</strong></td></tr>
          <tr><td>3–5 點</td><td>3–6 點：左心室</td><td>左心室</td></tr>
          <tr><td>5–9 點</td><td>6–9 點：右心室</td><td>右心室</td></tr>
          <tr><td>9–11 點</td><td>9–12 點：主動脈、右心房、肺動脈幹</td><td>右心房</td></tr>
        </tbody>
      </table></div>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:18%;"></th><th>側位</th><th>VD／DV</th><th>其他</th></tr></thead>
        <tbody>
          <tr><td><strong>左心擴大</strong>（p.90）</td><td>12–2 點鼓起、<strong>tall heart</strong>、左主支氣管被抬高壓扁</td><td>2–3 點左心耳變大、左心房像夾在主支氣管間的腫塊、心尖被推向右</td><td>主支氣管夾角變寬（p.91）</td></tr>
          <tr><td><strong>貓左心房擴大</strong>（p.92）</td><td>—</td><td><strong>愛心形（valentine heart）</strong></td><td>{B}反映兩側心房擴大，不能只憑形狀診斷 HCM</td></tr>
          <tr><td><strong>右心擴大</strong>（p.93）</td><td>前緣變圓、<strong>和胸骨接觸增加</strong></td><td><strong>倒 D 字形</strong></td><td>右心衰竭：後腔靜脈變粗、肝腫大、腹水</td></tr>
          <tr><td><strong>心包積液</strong>（p.95）</td><td colspan="2">整顆<strong>圓球狀</strong>、看不出哪一腔；邊緣<strong>銳利</strong>（搏動傳不出來）</td><td>確診靠超音波</td></tr>
        </tbody>
      </table></div>
      <div class="grid-2">
      [[F:90|【是什麼】左心擴大示意。【看什麼】A 側位：12–2 點鼓起、tall heart；B DV：2–3 點左心耳變大、心尖被推向右。]]
      [[F:93|【是什麼】右心擴大。【看什麼】側位前緣變圓、與胸骨接觸增加；DV 倒 D 字形。]]
      </div>
      <div class="grid-2">
      [[F:91|【是什麼】犬左心房擴大。【看什麼】側位心臟後背側鼓起；DV 上兩條主支氣管的夾角變寬（例中 92° 與 72°）。]]
      [[F:92|【是什麼】貓左心房擴大（BSAVA）。【看什麼】VD 上藍線描出愛心形輪廓。]]
      </div>
@@sec tamponade|🎈|心包填塞|心包填塞：為什麼右心房先塌、原因是什麼
{src_line((HP, 'pericardial', '〈胸腔 X 光（二）〉心包膜疾病'))}
{h4_to_h3(n_tam)}
      [[F:97|【是什麼】心包積液。【看什麼】側位與 VD：心臟圓球狀擴大、邊緣銳利；右上超音波：心包積液包圍心臟，箭頭為右心房舒張期塌陷。【所以呢】右心房塌陷＝心包填塞，要立即處置。]]
@@sec sternum|🦴|心臟背側位移與漏斗胸|心臟背側位移與漏斗胸
{src_line((HP, 'position', '〈胸腔 X 光（二）〉心臟位置'))}
      <p>心臟往背側位移（離開胸骨）但不是心臟本身的問題（p.78）：心包或腹側縱膈<strong>脂肪</strong>、<strong>胸骨異常</strong>、<strong>氣胸（側躺時）</strong>、縱膈偏移、腫塊、疝氣、骨骼異常。分辨方法：心臟和胸骨之間是<strong>脂肪密度</strong>（脂肪）、<strong>空氣而且周邊沒血管</strong>（氣胸），還是<strong>胸骨本身變形</strong>（漏斗胸）。</p>
      [[F:78|【是什麼】心臟背側位移。【看什麼】側位上心臟與胸骨之間出現一段距離。【所以呢】先想氣胸與胸骨下脂肪，不要直接判為心臟病。]]
      <h3>漏斗胸 Pectus excavatum</h3>
{h4_to_h3(n_pec).replace('<h3>', '<h4>').replace('</h3>', '</h4>')}
@@group 眼科
@@sec tear|💦|淚液檢查 STT／TBUT／OSA|眼科：淚液檢查 STT、TBUT、OSA 與乾眼分型
      <p class="section-desc">原始筆記：<a href="{EP}#section-tear">〈基本眼科診斷〉淚膜與淚液檢查</a>、<a href="{EP}#section-fluorescein">螢光染色</a>。本節頁碼是眼科講義（林中天教授），一頁兩張投影片。</p>
      <h3>STT 怎麼判讀</h3>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:30%;">STT（mm/min）</th><th>判讀</th></tr></thead>
        <tbody><tr><td><strong>15–25</strong></td><td>正常</td></tr><tr><td><strong>11–14</strong></td><td>早期或輕度乾眼</td></tr><tr><td><strong>5–10</strong></td><td>中度乾眼</td></tr><tr><td><strong>≤5</strong></td><td>嚴重乾眼</td></tr></tbody>
      </table></div>
      <p>（眼科講義 <a class="pdf-link" href="pdf/基本眼科診斷.pdf#page=28">p&#46;28</a>）試紙勾在下眼瞼與角膜之間量 1 分鐘，<strong>要在點任何藥水之前做</strong>（<a class="pdf-link" href="pdf/基本眼科診斷.pdf#page=27">p&#46;27</a>）。</p>
{h4_to_h3(n_eye)}
      <div class="grid-2">
      {EF(52, '淚膜三層構造：脂質層（瞼板腺）、水液層（淚腺與第三眼瞼腺）、黏液層（杯狀細胞）。')}
      {EF(70, 'TBUT：點螢光素後綠色淚膜上出現黑色破裂點；狗約 20 秒、貓約 15 秒。')}
      </div>
      <div class="grid-2">
      {EF(60, 'OSA 脂質層厚度（干涉成像）：由 No LL 到 &gt;100 nm 分級，太薄＝蒸發型乾眼。')}
      {EF(61, 'OSA 淚河高度（TMH）：STT 正常的動物狗 0.53 ± 0.11 mm、貓 0.31 ± 0.09 mm。')}
      </div>
      <div class="grid-2">
      {EF(64, 'OSA 非接觸紅外線瞼板腺攝影（上狗下貓）：正常是一排排白色梳狀腺體。')}
      {EF(65, '臨床病例：瞼板腺缺失右眼 43%、左眼 46% → 脂質層不足、蒸發型乾眼。')}
      </div>
@@sec fundus|🔴|眼底與毯部反光|眼科：眼底四部分與毯部反光增強 vs 減弱
      <p class="section-desc">原始筆記：<a href="{EP}#section-fundus">〈基本眼科診斷〉眼底檢查</a>。本節頁碼是眼科講義。</p>
{h4_to_h3(n_fun)}
      <div class="grid-2">
      {EF(93, '毯部在視網膜後面：光穿過視網膜、被毯部反射，再穿過視網膜一次。')}
      {EF(95, '正常 vs 萎縮視網膜：萎縮的視網膜吸收少、反射多，所以看起來更亮。')}
      </div>
      <div class="grid-2">
      {EF(94, '毯部反光增強：晚期視網膜退化（gPRA、SARDS），血管變細。')}
      {EF(97, '毯部反光減弱：發炎的脈絡膜／視網膜，灰暗、邊界不清的斑塊。')}
      </div>
@@group 複習
@@sec lookup|🔎|看到什麼想到什麼|看到什麼想到什麼（速查表）
      <p class="section-desc">考試看圖題常常只給一個徵象，先反射到「這代表什麼」，再回去用樹狀圖確認。</p>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:44%;">看到</th><th>想到</th><th style="width:12%;">講義</th></tr></thead>
        <tbody>{lookup_rows}</tbody>
      </table></div>
@@sec quiz|📝|練習題|練習題 Practice Quiz
      <p class="section-desc">{len(QUIZ)} 題，答案預設隱藏；每個選項都寫了對或錯的原因。</p>
{quiz_html}
@@sec refs|📚|參考資料|參考資料
      <ul>
        <li>課程講義〈Cardiovascular and respiratory systems〉Ya-Jane Lee，2026（p.1–134）；講義圖多取自 BSAVA Manual of Canine and Feline Thoracic Imaging、Handbook of Small Animal Radiology and Ultrasound、Clinician's Brief。</li>
        <li>本學期上課錄音（胸腔兩堂）；2020 B06、2021 B07 共筆。</li>
        <li>補充：Thrall DE《Textbook of Veterinary Diagnostic Radiology》；Ettinger《Textbook of Veterinary Internal Medicine》心包疾病章；Fossum TW et al. JAVMA 1989（漏斗胸）。</li>
        <li>原始筆記：<a href="{LP}">〈胸腔 X 光（一）攝影技術、氣管與肺臟紋理〉</a>、<a href="{HP}">〈胸腔 X 光（二）心臟、胸膜腔、縱膈與心臟超音波〉</a>、<a href="期末考古.html">期末考古</a>。</li>
      </ul>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
'''
open(D + '期末專題.src', 'w', encoding='utf-8').write(SRC)
print('wrote', D + '期末專題.src', len(QUIZ), '題')
