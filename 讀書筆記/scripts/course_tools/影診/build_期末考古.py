"""產生 期末考古.src（影診期末考古頁）。用法：python3 讀書筆記/scripts/course_tools/影診/build_期末考古.py
之後 python3 讀書筆記/scripts/course_tools/assemble_page.py 讀書筆記/scripts/course_tools/影診/期末考古.src
圖檔在 DVM-note/大四上/獸醫臨床及影像診斷學/img/期末考古/（已裁切、遮蓋姓名學號與 X 光病歷資訊）。"""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '期末考古.src')

PE = 'week10_骨科理學檢查.html'; BI = 'week10_骨骼影像與骨科疾病.html'; EYE = 'week13_基本眼科診斷.html'
LU = 'week13_胸腔X光-氣管與肺臟.html'; HT = 'week13_胸腔X光-心臟胸膜與縱膈.html'
KI = 'week14_泌尿道影像-腎臟與輸尿管.html'; UB = 'week14_泌尿道影像-膀胱尿道與生殖.html'
RB = 'week15_異寵影像-兔與天竺鼠.html'; BD = 'week15_異寵影像-鳥類.html'; RP = 'week15_異寵影像-爬蟲類.html'

def L(page, sec, text):
    return f'<a href="{page}#section-{sec}">{text}</a>'

def fig(name, cap, src):
    return (f'      <div class="figure"><img src="img/期末考古/{name}.jpg" alt="{cap[:40]}" loading="lazy">'
            f'<div class="figure-caption">{cap}</div><div class="figure-source">來源：{src}</div></div>\n')

CHK = {}
def q(kind, text, ans, expl, figs='', opts=None):
    for key, v in CHK.items():
        if key in ans:
            expl = f'<strong>查證：{v}</strong>　' + expl
            break
    cls = {'單選': 'quiz-type-mcq', '問答': 'quiz-type-short', '看圖': 'quiz-type-short', '填空': 'quiz-type-short', '圈選': 'quiz-type-mcq', '排序': 'quiz-type-short', '加分': 'quiz-type-short'}.get(kind, 'quiz-type-short')
    o = ''
    if opts:
        o = '        <ul class="quiz-options">' + ''.join(f'<li>{x}</li>' for x in opts) + '</ul>\n'
    return (f'      <div class="quiz-item"><span class="quiz-type {cls}">{kind}</span>\n'
            f'        <div class="quiz-q">{text}</div>\n{figs}{o}'
            f'        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">{ans}</div><p class="quiz-explain">{expl}</p></details>\n      </div>\n')

def h3(t, lv='must'):
    name = {'must': '必考', 'know': '理解', 'skim': '看過'}[lv]
    return f'      <h3>{t}<span class="lv lv-{lv}">{name}</span></h3>\n'

def said(tag, items, cls=''):
    lis = ''.join(f'<li>{x}</li>' for x in items)
    c = ' said--cn' if cls == 'cn' else ''
    t = ' said-tag--cn' if cls == 'cn' else ''
    return f'      <div class="said{c}"><span class="said-tag{t}">{tag}</span><ul>{lis}</ul></div>\n'

def foot(src):
    return f'      <footer class="note-footer">資料來源：{src}。答案非官方（另有註明者除外）。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>\n'

KG = '考古〈影診期末考古〉'
Y25 = '考古〈2025 影診期末〉（114-1）'
Y22 = '考古〈2022 影診期末（只拍了一點）〉（111-1）'
ANS21 = '〈獸醫臨床及影像診斷學 期末考 李雅珍老師部分（給學生答案版）〉'

out = []
A = out.append
A('''@@meta dir=DVM-note/大四上/獸醫臨床及影像診斷學
@@meta template=期中考古.html
@@meta file=期末考古.html
@@meta pdfpages=0
@@meta crumb=期末考古
@@meta title=獸醫臨床及影像診斷學：期末考古
@@meta h1=期末考古（依老師分區） Final Past Exams
@@meta subtitle=劉以立（骨科理學檢查與骨骼影像）、林中天（眼科）、余品奐（異寵影像）、李雅珍（胸腔與泌尿生殖影像）各年期末題目，照原卷題型與配分呈現；每題先作答再展開答案與詳解，並連回本站筆記
@@meta source=考古〈2025 影診期末〉15 頁（114-1，完整）、〈2022 影診期末（只拍了一點）〉4 頁（111-1）、〈影診期末考古〉23 頁（108-1 與 109-1 兩份考卷＋B07 學長姐 2021 考後回憶）、〈李雅珍老師部分（給學生答案版）〉（110-1，老師答案）；From 駱資料夾的以立／雅珍／中天／品奐考古與「影像期末」照片是同一份 108-1 考卷。答案除李雅珍 110-1 外皆非官方
@@meta pdf=X光學基礎.pdf
@@meta imgdir=期末考古
@@meta prefix=kg
@@meta date=2026-12-23
@@group 總覽
@@sec abstract|⭐|總覽與使用方式|總覽與使用方式
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <dl>
          <dt>這頁收了什麼</dt>
          <dd>期末四位老師各年的題目，依<strong>老師</strong>分區、每區再依年份排；題目照原卷（看圖題、問答、單選、排序與配分），答案收在「顯示答案」裡：標明<strong>學長姐作答</strong>、<strong>老師答案</strong>（只有李雅珍 110-1 有）或<strong>整理者答案</strong>，再寫詳解並連回本站筆記。</dd>
          <dt>最重要的發現：劉以立幾乎每年同一份</dt>
          <dd>108-1、109-1、111-1、114-1 的骨科題<strong>題型與很多題目一字不差</strong>：檢查順序排列、小型犬後肢與前肢跛行的鑑別、阿基里斯腱完全與部分斷裂、12 歲黃金獵犬肩 OCD、十字韌帶的 X 光、古代牧羊犬或柴犬的髖關節、2 歲豹貓的跗關節、cranial drawer 操作步驟。<strong>先把<a href="#section-liu">劉以立</a>這區練熟。</strong></dd>
          <dt>各老師的考法</dt>
          <dd><ul style="margin:4px 0 0; padding-left:1.2em;">
            <li><a href="#section-liu">劉以立</a>：看圖說故事（history＋X 光 → 描述異常＋鑑別診斷）＋骨科檢查操作；2020 共筆也記「給一個 case 的 history、X 光，問區別診斷」；本學期上課也說「我會找一些 X 光的影像讓你們判斷」。</li>
            <li><a href="#section-lin">林中天</a>：<strong>每年只有一題</strong>，每年不同（螢光染色用途、瞳孔收縮肌肉與神經、明朗毯反光、混濁的位置與診斷、gPRA 的明朗毯）。</li>
            <li><a href="#section-yu">余品奐</a>：每年換題；2019–2022 是問答與看圖，<strong>2025 改成 10 題單選</strong>，涵蓋鳥、爬蟲、兔、天竺鼠，很多選項直接出自上課口述（蛇肺 CT、超音波窗口、兔胃三條線、牙齒參考線）。</li>
            <li><a href="#section-lee">李雅珍</a>：學長姐說「不考古、但不刁難，認真上課有唸有分，考試就看圖說故事，寫你看到的 finding 和 DDx」；固定考點：<strong>VHS 計算</strong>、<strong>lung pattern 命名</strong>、腎臟大小（倍數 L2）、medullary rim sign、acoustic shadow、stripe sign；2025 改成英文單選＋病例題組。</li>
          </ul></dd>
          <dt>怎麼讀詳解</dt>
          <dd>答案分四種：<strong>老師答案</strong>（只有李雅珍 110-1）、<strong>學長姐作答</strong>（附「查證」結果 ✓／⚠／✗）、<strong>依講義</strong>（整理者依講義原文寫）、<strong>整理者推測</strong>（講義沒有直接答案，或照片看不清楚）。詳解每一句前面標出處：<span class="st st-h">講義 p.N</span> 已逐頁打開講義 PDF 核對；<span class="st st-r">錄音</span> 本學期上課錄音；<span class="st st-c">共筆</span> 2020 B06、2021 B07 學長姐共筆；<span class="st st-b">補充</span> 講義與上課都沒有、由整理者依一般教科書知識補的；<span class="st st-g">推測</span> 整理者的判斷。各老師的講義不同：劉以立＝骨科 Locomotor、林中天＝基本眼科、余品奐＝異寵影像、李雅珍＝胸腔 Thoracic 與泌尿 Urinary。</dd>
          <dt>要小心</dt>
          <dd>學長姐的作答<strong>不一定對</strong>（例如 108-1 小型犬前肢跛行寫了「肘關節發育不良、OCD」，那是大型犬的病）；看圖題的照片多半很糊，不確定的地方都標「⚠」，彙整在<a href="#section-trust">最後一節</a>。</dd>
        </dl>
        <div class="lv-legend"><span><span class="lv lv-must">必考</span>要能寫出來</span><span><span class="lv lv-know">理解</span>懂原理，不必逐字背</span><span><span class="lv lv-skim">看過</span>知道有這件事就好</span></div>
      </div>
''')
A(h3('考卷 × 老師對照'))
A('''      <div class="table-wrap"><table>
        <thead><tr><th>考卷</th><th>劉以立（骨科）</th><th>林中天（眼科）</th><th>余品奐（異寵）</th><th>李雅珍（胸腔、泌尿）</th><th>答案來源</th></tr></thead>
        <tbody>
          <tr><td>108-1（2019，推測）</td><td>問答 6 題（缺第 6 題）</td><td>螢光染色三用途</td><td>問答 4 題</td><td>10 題＋加分</td><td>學長姐作答（紅字、藍字）</td></tr>
          <tr><td>109-1（2020）</td><td>8 題＋加分</td><td>瞳孔收縮（圈選）</td><td>3 題</td><td>9 題＋加分</td><td>學長姐作答</td></tr>
          <tr><td>110-1（2021）</td><td>學長姐回憶</td><td>回憶：明朗毯反光</td><td>回憶 5 題</td><td>6 題，<strong>老師答案版</strong></td><td>李雅珍：老師答案；其他：回憶</td></tr>
          <tr><td>111-1（2022）</td><td>前兩題（同 114-1）</td><td>兩個混濁病例</td><td>3 題</td><td>沒拍到</td><td>無</td></tr>
          <tr><td>114-1（2025）</td><td>8 題（14 格）</td><td>gPRA 的明朗毯</td><td>10 題單選</td><td>單選 4＋題組 7</td><td>無（整理者作答）</td></tr>
        </tbody>
      </table></div>
      <div class="alert alert-warn">
        <div class="alert-label">補充說明</div>
        <p>年份：〈影診期末考古〉前半份的作答者學號是 B05 開頭（四年級在 2019 年），影像日期為 2017–2018，推測是 108-1；後半份與 B07 學長姐回憶裡的「2020 考瞳孔收縮」吻合，判定為 109-1。考卷照片已遮蓋姓名、學號與 X 光上的病歷號；有些圖上的藍色圈線是學長姐作答，圖說會註明。「依講義」與「整理者推測」的答案都不是官方答案。考試範圍以老師上課為準。</p>
      </div>
''')
A(foot(f'{Y25}、{Y22}、{KG}、{ANS21}'))


# ================= 來源標籤（第二版：每句標出處；講義頁碼已逐頁核對 PDF）
def H(p, book=''):
    return f'<span class="st st-h">{book}講義 p.{p}</span>'
R = '<span class="st st-r">錄音</span>'
def C(y='2020、2021'):
    return f'<span class="st st-c">共筆 {y}</span>'
B = '<span class="st st-b">補充</span>'
G = '<span class="st st-g">推測</span>'
def TH(p): return H(p, '胸腔')
def UR(p): return H(p, '泌尿')

def q(kind, text, ans, expl, figs='', opts=None, chk=None):
    cls = {'單選': 'quiz-type-mcq', '圈選': 'quiz-type-mcq'}.get(kind, 'quiz-type-short')
    o = ('        <ul class="quiz-options">' + ''.join(f'<li>{x}</li>' for x in opts) + '</ul>\n') if opts else ''
    c = f'<strong>查證：{chk}</strong><br>' if chk else ''
    return (f'      <div class="quiz-item"><span class="quiz-type {cls}">{kind}</span>\n'
            f'        <div class="quiz-q">{text}</div>\n{figs}{o}'
            f'        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">{ans}</div><p class="quiz-explain">{c}{expl}</p></details>\n      </div>\n')

# ================= 劉以立（骨科 Locomotor 講義）
A('@@group 各老師\n@@sec liu|🦴|劉以立：骨科|劉以立：骨科理學檢查與骨骼影像（108-1、109-1、111-1、114-1）\n')
A(f'      <p class="section-desc">題目幾乎每年重複，所以依「題型」整理，每題標出出現年份。本節「講義 p.N」指〈Locomotor system〉講義。對應筆記：{L(PE,"map","骨科理學檢查・一頁抓重點")}、{L(BI,"diseases","骨骼影像・關鍵疾病")}。</p>\n')
A(said('學長姐回憶（2021）', ['「以立不考古，但骨頭病就那些」：看診順序排序題（給 history、PE、general palpation、radiology、joint fluid examination 等選項）。', '加分題是簡述 tibial compression test 跟 cranial drawer test。', '其他就是<strong>看圖說故事</strong>：要能描述是哪個部位（tibia、femur、hip、elbow…）出了什麼問題，通常就是問你看到什麼異常、下鑑別診斷。', '有一題比較特別：問<strong>這張影像拍得好不好</strong>——要知道哪些疾病要觀察哪些部位、擺位標準是什麼。'], 'cn'))
A(h3('一、檢查順序排序（111-1、114-1；110-1 回憶也有）'))
A(q('排序', '當一隻狗主訴為跛行而來醫院看診時，請依序排列以下檢查項目的順序。A. Joint fluid examination　B. History　C. Orthopaedic examination　D. Physical examination (ROM, muscle volume)　E. Image　F. General palpation　G. Observation (stance and gait)',
    '依講義：B → G → D → F → C → E → A',
    f'{H(3)} 流程原文：History → Observation（stance and gait）→ Physical examination（ROM、muscle volume）→ General palpation → Orthopedic examination → Image → Joint fluid examination，和題目選項一字不差。（{L(PE,"map","一頁抓重點")}）'))
A(h3('二、幼犬跛行的鑑別（108-1、109-1、111-1、114-1）'))
A(q('問答', '（108-1、109-1）一隻 6–7 個月齡的小型犬（吉娃娃），主訴為<strong>後肢</strong>跛行來醫院看診，請列出兩個可能的鑑別診斷 (a)。若此犬主訴為<strong>前肢</strong>跛行，請列出兩個可能的鑑別診斷 (b)。',
    '依講義：(a) 股骨頭壞死（Legg-Calvé-Perthes）、內側膝蓋骨脫臼；(b) 橈尺骨遠端骨折、先天性肩關節或肘關節脫臼',
    f'{H(13)} 成長期後肢：髖發育不良（大型犬、兩側）、股骨頭壞死 LCP（小型犬、單側）、膝蓋骨脫臼（小型犬內側；大型犬外側）、股骨遠端成長板骨折。{H(12)} 成長期前肢：肩 OCD、肘發育不良（大型犬）、橈尺骨遠端骨折（小型犬）、先天性肩關節脫臼、先天性肘關節脫臼、尺骨遠端成長板早期閉鎖。（{L(PE,"ddx","年齡與前後肢鑑別")}）',
    chk='學長姐 (a) ✓；(b) ✗ 108-1 寫「肘關節發育不良、OCD」、109-1 寫「OCD」，講義 p.12 標明這兩個是<strong>大型犬</strong>；109-1 另寫的橈尺骨遠端骨折 ✓'))
A(q('看圖', '（111-1、114-1）一隻 10 月齡貴賓犬，主人發現動物從三月齡開始，左後腳跛行越來越明顯，<strong>請根據病史</strong>列出兩個可能的鑑別診斷 (2)？從病患 X 光影像可發現什麼異常 (3)？',
    '依講義：(2) 股骨頭壞死（LCP）、內側膝蓋骨脫臼（MPL）；(3) 整理者推測（照片解析度不足，下面是判讀重點）',
    f'(2) {H(13)} 小型犬、成長期、單側後肢；{H(125)} LCP 在 4–10 月齡發病、單側、患肢不負重、進行性肌肉萎縮、後伸疼痛。(3) {G} 看左側股骨頭與股骨頸：{H("126")} LCP 是股骨頭缺血性壞死、頭被破壞；{R} 上課描述股骨頸變粗、兩側肌肉量不同。再看膝蓋骨在不在滑車溝：{H("131–133")} MPL 的 X 光看膝蓋骨位置、股骨與脛骨的 S 形變形。兩側都要比較。（{L(BI,"diseases","LCP 與 MPL")}）',
    fig('y25_lq2', '114-1 第二題：骨盆與後肢 VD（左）與左後肢側位（右）。X 光上的病歷資訊已遮蓋。', Y25 + ' p.1')))
A(h3('三、阿基里斯腱（108-1、109-1、114-1）'))
A(q('問答', '請簡述阿基里斯腱完全斷裂和部分斷裂所呈現的臨床症狀差異。',
    '依錄音與共筆：部分斷裂（只斷腓腸肌腱、淺趾屈肌腱還在）→ 跗關節下沉、腳趾被拉彎，像<strong>墊腳尖</strong>；完全斷裂（兩條都斷）→ 整個跗關節著地，<strong>蹠行（plantigrade）</strong>',
    f'{H(55)} 講義只寫：阿基里斯腱主要由腓腸肌腱與淺趾屈肌腱組成；觀察站立時的跗關節角度；觸摸腱的活動性並加壓確認張力——<strong>講義沒有寫部分與完全斷裂的差別</strong>。{R} 老師上課解釋：淺趾屈肌腱經跟骨延伸到趾頭，只斷腓腸肌時腳趾被拉彎、像墊腳尖；兩條都斷時跗關節整個著地。{C("2021")} 另一條是股薄肌、股二頭肌、半腱肌匯成的總跟骨腱。（{L(PE,"hind","後肢觸診・阿基里斯腱")}）',
    chk='學長姐 108-1「部分斷裂：hock 還有一些角度、腳趾會彎曲；全斷裂：腳掌貼地」✓ 與錄音一致'))
A(h3('四、12 歲黃金獵犬的肩關節（108-1、109-1、114-1）'))
A(q('看圖', '這是 12 歲黃金獵犬的 X 光影像，臨床症狀為右前肢跛行，經過觸診後發現肩關節有異常。請簡述右前肢的影像中有何異常？該犬若進行哪種骨科學觸診會呈現疼痛的症狀？',
    '學長姐作答：肱骨頭關節面有透亮的凹陷（往下凹）＝OCD，可能合併骨贅；做<strong>肩關節伸展（extension）</strong>會痛',
    f'{H(49)} 肩關節伸展：一手固定肩關節、一手握肱骨，慢慢伸展；疼痛見於 OCD、肩胛盂尾側未癒合。{H("115–117")} OCD：大型犬，好發肩、肘、膝、跗關節，公：母＝3：1，約 50% 雙側；p.117 是 OCD 的影像與病灶位置。{R} 老師說這張 OCD 片「可能考試會出現」。{B} OCD 典型在成長期發病，12 歲出現多半是長期病灶加上續發退化。（{L(BI,"diseases","OCD")}、{L(PE,"fore","肩關節伸展")}）',
    fig('y25_lq4', '114-1 第四題：右肩關節側位（與 108-1、109-1 同一張）。', Y25 + ' p.2'),
    chk='✓ 診斷與觸診都和講義 p.49、p.115–117 一致'))
A(h3('五、十字韌帶與膝關節（108-1、109-1、114-1）'))
A(q('看圖', '（114-1）一隻惡霸犬 6 歲，主訴為後腳跛行，BCS 7/9，右後腳 Cranial drawer test (+)、Tibial compression test (+)，醫生決定進行 x ray with tibial compression，請簡述你所觀察到的影像異常 (7)，可能的鑑別診斷為 (8)。',
    '依講義：(8) 右前十字韌帶斷裂；(7) 整理者推測：右膝脛骨相對股骨往前位移、關節積液把髕下脂肪墊往前推，左膝為對照',
    f'{H(134)} ACL 斷裂：關節腔內出現軟組織或液體密度，把脂肪墊往頭側推；{H(135)} 為影像例。{H(64)} tibial compression test 的做法（膝伸直、跗關節最大屈曲）。{R} 斷裂時只有脛骨往前動。{B} 中年、肥胖、大體型是好發因子。{G} 照片中右膝的位移程度無法精確判斷，作答時依片子描述。（{L(BI,"diseases","前十字韌帶斷裂")}）',
    fig('y25_lq5', '114-1 第五題：左（L）右（R）膝關節側位，tibial compression 下拍攝。', Y25 + ' p.3')))
A(q('看圖', '（109-1）一隻混種中型犬 10 歲，主訴後腳跛行，BCS 9/9，左後腳 Cranial drawer test (+)、Tibial compression test (+)，醫生決定進行 x ray with tibial compression，請簡述你所觀察到的影像異常以及可能的鑑別診斷 (9)，對於左腳和右腳的 lateral view 影像你滿意嗎？為什麼滿意或不滿意 (10)？',
    '學長姐作答：(9) 前十字韌帶斷裂、關節腔變大、有骨贅；(10) 滿意，因為兩側股骨髁有重疊',
    f'{H(134)} ACL 斷裂的影像。{H("84–85")} 是膝關節擺位的照片頁，沒有文字標準。{C("2021")} 擺位標準：側位要兩側股骨髁完全重疊，脫臼時髁會大小不一；老師會摸股骨內外髁確認角度。（{L(BI,"principle","擺位")}）',
    fig('b_lq6', '109-1 第六題：雙膝 VD 與左右側位（照片翻拍，解析度低）。', KG + ' p.17'),
    chk='⚠ 診斷 ✓；擺位判斷的依據（髁重疊）來自共筆，講義只有擺位照片；「關節腔變大」照片無法核對'))
A(q('看圖', '（108-1）一隻中型犬 15 歲，主訴雙側後腳跛行，BCS 9/9，膝關節觸診為雙側膝蓋骨內側脫臼 Grade 1，其右腳膝關節影像如下圖。請簡述你所觀察到的異常。',
    '學長姐作答：關節輕微鈣化、有骨贅與肌腱附著處骨贅（osteophytes、enthesophytes）、fat pad 被擠壓',
    f'{H("110–111")} 關節疾病徵象：osteophyte（關節軟骨邊緣、非負重區）、enthesophyte（肌腱、韌帶、關節囊附著處）等。{H(134)} 脂肪墊被往前推＝關節積液。{H(131)} MPL「通常是沒有症狀」，要思考造成跛行的真正原因。{G} 老、胖、雙側後肢跛行，Grade 1 MPL 不足以解釋，應想前十字韌帶疾病與續發退化。（{L(BI,"joint","關節疾病徵象")}）',
    fig('a_lq4', '108-1 第四題：右膝側位（病歷資訊已遮蓋）。', KG + ' p.3'),
    chk='✓ 三個徵象都在講義；「輕微鈣化」用詞不精確'))
A(h3('六、髖關節（108-1、109-1、114-1）'))
A(q('看圖', '（108-1、109-1）一隻古代牧羊犬 9 歲，主訴雙側後腳無力，髖關節觸診有明顯疼痛，其兩側髖關節影像如下圖。請簡述你所觀察到的異常。',
    '學長姐作答：股骨頭與股骨頸增厚、髖臼變淺且硬化、骨贅生成 → 推測髖關節發育不良造成的 DJD',
    f'{H("123–124")} 髖關節發育不良（正常 vs 異常的影像頁）。{H(143)} Hip DJD 影像；{H(145)} DJD X 光：關節骨變形、關節面不平整、骨贅、軟骨下硬化。{C("2021")} 正常股骨頭至少 50% 在髖臼內。（{L(BI,"diseases","髖關節發育不良")}）',
    fig('a_lq5', '108-1 第五題：骨盆 VD（病歷資訊已遮蓋）。', KG + ' p.3'),
    chk='✓ 與講義 p.143–145 的 DJD 表現一致'))
A(q('看圖', '（114-1）一隻柴犬 9 歲，主訴為後腳跛行也有後腳無力的症狀，BCS 6/9，髖關節觸診有明顯異常，其兩側髖關節影像如下圖。請簡述你所觀察到的髖關節部分影像異常，左右腳分開說明 (9)(10)。若進行左側和右側髖關節骨科學檢查（Thumb pinch test、三角試驗及 hip caudal extension）時，你會各自有什麼發現？(11)(12)',
    '整理者推測（照片很暗，以下是答題架構）：脫臼側——股骨頭離開髖臼、三角試驗三點變一直線、thumb test 拇指不會被推開；退化側——股骨頭頸變形、骨贅、往後伸展時疼痛',
    f'{H(66)} 髖關節伸展：伸展與外旋時疼痛。{H(70)} 三角試驗：坐骨結節、髂骨嵴、大轉子。{H(71)} thumb pinch test。{R} 脫臼時三點變一直線；thumb test 正常時拇指被擠出去、脫臼時不會；Ortolani 只對半脫位有反應。{C("2021")} 側位可看脫臼往背側或腹側。{G} 哪一側脫臼、哪一側退化要依片子判斷。（{L(PE,"hind","髖關節試驗")}）',
    fig('y25_lq6', '114-1 第六題：右側位（左）與骨盆 VD（右）。', Y25 + ' p.4')))
A(h3('七、2 歲豹貓的跗關節（108-1、109-1）'))
A(q('看圖', '一隻 2 歲豹貓，主訴左後腳跛行，觸診踝關節疼痛，其影像如下圖。請簡述你所觀察到的異常及可能的鑑別診斷。',
    '學長姐作答：脛骨遠端出現溶骨（空洞）、遠端看起來有斷裂；跗關節呈 90°，阿基里斯腱可能斷裂。鑑別：外傷、免疫性、骨髓炎（另一份寫 bone marrow 炎或 tumor）',
    f'{H(102)} 密度降低：外傷、疾病、感染、腫瘤造成骨被破壞或吸收；{H(104)} osteolysis 型態。{H(148)} 骨髓炎與骨腫瘤的不同：新骨生成較不嚴重、可發生在任何地方、<strong>會跨過關節</strong>、正常與異常骨的界線較明顯；惡性腫瘤不容易和骨髓炎區分。{B} 貓的骨髓炎常來自咬傷。',
    fig('b_lq8', '109-1 第八題：雙側脛骨 VD 與左側位（照片翻拍）。108-1 第七題為同一病例。', KG + ' p.18'),
    chk='⚠ 部分正確：溶骨 ✓；「X 光上跗關節 90° → 阿基里斯腱斷裂」✗ 片子上的角度是擺位造成，腱斷裂要靠站姿與觸診（講義 p.55）；「免疫性」不適合解釋單一骨的溶骨，應列骨髓炎、腫瘤（講義 p.148）'))
A(h3('八、其他看圖題（109-1）', 'know'))
A(q('看圖', '一隻 1.5 歲的臘腸狗，主訴是在外散步一段時間後，主人碰觸後腳會疼痛咬人，但步態沒有明顯異常，請描述你在 x 光上關於 stifle 和 hock 的發現。',
    '學長姐作答：股骨遠端骨密度改變、有骨贅、關節腔變大、皮質礦化變亮',
    f'{H("110–111")} 依關節疾病徵象分 stifle、hock 兩部分描述：關節腔、骨贅或肌腱附著處骨贅、軟骨下骨、周圍軟組織，並和對側比較。（{L(BI,"joint","關節疾病徵象")}）',
    fig('b_lq3', '109-1 第三題：雙後肢 VD 與左右側位（照片翻拍，很糊）。', KG + ' p.15'),
    chk='⚠ 無法核對（照片太糊）'))
A(q('看圖', '一隻 10 歲混種貓咪，BCS 8/9，主訴為走路時偶爾會突然出現喀喀聲，步態一切正常，骨科學檢查發現左側膝關節 ROM 操作時會縮腳，請簡述後肢的影像中有何異常？對於左腳和右腳的 lateral view 影像你滿意嗎？為什麼？',
    '學長姐作答：股骨大轉子模糊、有骨贅；lateral view 滿意，因為股骨髁有重疊',
    f'{H(139)} DJD：軟骨緩衝能力下降、軟骨下骨受壓硬化變形、ROM 下降、疼痛。{C("2020")} 貓在診間不一定表現疼痛，要靠飼主在家觀察。{C("2021")} 擺位標準同上（股骨髁重疊）。（{L(PE,"history","病史")}）',
    fig('b_lq5', '109-1 第五題：骨盆 VD 與左右膝側位（照片翻拍）。', KG + ' p.16'),
    chk='⚠ 影像描述無法核對；擺位判斷與共筆一致'))
A(h3('九、操作與影像特徵（109-1 加分、114-1）'))
A(q('問答', '（114-1 第七題；109-1、110-1 加分題）請簡述 Cranial drawer test 操作步驟；（109-1）請簡述犬隻前十字韌帶的骨科學檢查。',
    '依講義與錄音：側躺；一手固定股骨（食指在膝蓋骨、拇指在股骨外側髁後方），另一手固定脛骨（食指在脛骨粗隆、拇指在腓骨頭）；把脛骨往前推；<strong>屈曲與伸直兩種姿勢都要做</strong>',
    f'{H(63)} cranial drawer：flexion and extension；手指位置 patella、sesamoid、tibial tuberosity、fibular head。{H(64)} tibial compression：膝伸直，手放 patella、patellar tendon、tibial tuberosity，另一手讓跗關節最大屈曲而膝不屈曲。{R} 正常只有約 2 mm 以內的移動；兩種姿勢都做是因為前內側束任何姿勢都緊、後外側束只在伸直時緊。（{L(PE,"hind","前十字韌帶")}）',
    chk='學長姐 109-1 加分題作答：「手抓 femur 和 patella、另一手抓 tibia 前後移動看穩定度；tibial compression 壓 tibial crest、折跗關節看有無移動」✓ 方向正確'))
A(q('問答', '（114-1 第八題）請簡述犬貓關節疾病會觀察到的影像特徵 3 個。',
    '依講義（任三）：骨贅（osteophyte）、肌腱附著處骨贅（enthesophyte）、軟骨下骨硬化或局部溶骨、關節囊擴張與周圍軟組織腫脹、關節腔寬度改變、骨骼排列異常',
    f'{H("110–111")} Signs of joint disease（osteophyte、enthesophyte 的定義在 p.110）；{H(145)}–{H(146)} DJD 的 X 光：關節面不平整、骨贅、軟骨下硬化、關節周圍硬化。{C("2021")} 關節內出現空氣不常見，通常是感染。（{L(BI,"joint","關節疾病徵象")}）'))
A(foot(f'{Y25} p.1–4、{Y22} p.1、{KG} p.1–4、p.13、p.15–18；講義頁碼皆指〈Locomotor system〉'))

# ================= 林中天（基本眼科講義）
A('@@sec lin|👁️|林中天：眼科|林中天：基本眼科診斷（每年一題）\n')
A(f'      <p class="section-desc">每年只有一題、每年不同。本節「講義 p.N」指〈Basic Ophthalmic Diagnosis〉講義的 PDF 頁碼。對應筆記：{L(EYE,"abstract","基本眼科診斷")}。</p>\n')
A(said('學長姐回憶（2021）', ['「眼睛的影診每年題目都很少」。', '2020 考把正確答案圈起來：瞳孔收縮是內圈／外圈 sphincter muscle 控制、交感／副交感神經控制？', '某年考螢光染色三個眼科檢查應用：TBUT、鼻淚管暢通測試、角膜潰瘍。', '今年（B07，2021）考 tapetal hyperreflectivity 通常是發生何種病症？tapetal hyporeflectivity 通常是發生何種病症？'], 'cn'))
A(q('問答', '（108-1）請問螢光染色（fluorescein staining）最常應用在眼科診斷的三個方面？',
    '學長姐作答：角膜潰瘍檢查、淚膜分解時間（TBUT）、鼻淚管阻塞與否',
    f'{H(33)} Indications of fluorescein stain：corneal ulcers、nasolacrimal function、tear quality（TBUT）。{H(34)} 染劑會染上上皮受損後露出的角膜基質；鼻淚管通暢時 2–3 分鐘內出現在鼻孔。{H(35)} TBUT：狗約 20 秒、貓約 15 秒。（{L(EYE,"fluorescein","螢光染色")}）',
    chk='✓ 三項都和講義 p.33 相同'))
A(q('圈選', '（109-1）A. 當光線刺激瞳孔發生收縮時，主要是虹膜（外圈；或內圈）肌肉的作用？B. 瞳孔收縮時，主要受到自主神經的（交感；或副交感）神經的控制？',
    '學長姐作答：A 內圈；B 副交感',
    f'{H(60)} PLR 輸出路徑：pretectal nucleus → Edinger-Westphal nucleus → ciliary ganglion → 虹膜<strong>括約肌（sphincter, constrictor）</strong>；EW 核與睫狀神經節屬副交感。{C()} 縮瞳＝副交感、內圈；散瞳＝交感、外圈。（{L(EYE,"vision","PLR")}）',
    chk='✓ 與講義 p.60 一致'))
A(q('問答', '（110-1 回憶）Tapetal hyperreflectivity 通常是發生何種病症？Tapetal hyporeflectivity 通常是發生何種病症？',
    '依講義：hyperreflectivity＝視網膜退化（degenerative retina），例如晚期 gPRA、SARDS；hyporeflectivity＝脈絡膜或視網膜發炎（inflammatory choroid/retina）',
    f'{H(47)} Tapetal hyperreflectivity（degenerative retina）：advanced stage retinal degenerations（gPRA or SARDS）。{H(49)} Tapetal hyporeflectivity（inflammatory choroid/retina）。{C("2021")} 原理：視網膜變薄，光經過的組織少、反射多；發炎時視網膜下滲出液多、偏暗。（{L(EYE,"fundus","眼底")}）'))
A(q('看圖', '（111-1）以下兩個眼睛混濁病例，請問：A. 各為何眼睛部位之混濁？（50%）B. 各為何病名或診斷？（50%）',
    '整理者推測（學長姐作答被遮蓋）：左圖貓——瞳孔內灰白、虹膜清楚 → 水晶體混濁（白內障；需排除水晶體脫位）；右圖狗——眼球整體藍白霧狀、看不清瞳孔 → 角膜混濁（角膜水腫，需量眼壓排除青光眼）',
    f'{H(13)} Cloudy eye 是常見就診症狀之一；{H(52)} 所有紅眼、藍眼、混濁眼都要量眼壓（可能是青光眼或葡萄膜炎）。{C()} 判斷原則：眼表（角膜）混濁時看不到瞳孔與虹膜；水晶體混濁時看得到瞳孔。{G} 兩張圖的診斷是依外觀推測，沒有裂隙燈與眼壓不能確定。（{L(EYE,"signs","Cloudy eye")}）',
    fig('y22_eye', '111-1 眼科題：左貓、右狗的混濁眼睛。', Y22 + ' p.2')))
A(q('問答', '（114-1）一隻六歲貴賓犬，因為患遺傳性視網膜退化（gPRA）致完全失明。檢查牠的眼底，其明朗毯（tapetum）會呈現何種特徵？',
    '依講義：明朗毯<strong>反光增加（tapetal hyperreflectivity）</strong>',
    f'{H(47)} 晚期 gPRA 或 SARDS 的視網膜退化表現為 tapetal hyperreflectivity。{B} 同時常見視網膜血管變細、視神經盤蒼白，講義這頁沒有寫。（{L(EYE,"fundus","眼底")}）'))
A(foot(f'{KG} p.5、p.13、p.23；{Y22} p.2；{Y25} p.5；講義頁碼皆指〈Basic Ophthalmic Diagnosis〉PDF'))

# ================= 余品奐（異寵影像講義）
A('@@sec yu|🦜|余品奐：異寵|余品奐：鳥、爬蟲、兔與天竺鼠影像（108-1、109-1、110-1、111-1、114-1）\n')
A(f'      <p class="section-desc">每年換題。本節「講義 p.N」指〈Diagnostic image of exotic animals〉講義。很多 2025 選項出自上課口述，講義只有圖或關鍵字，所以本節「錄音」標籤特別多。本學期錄音最後老師說「沒講到的（不）會考，只唸有講到的」。對應筆記：{L(BD,"abstract","鳥類")}、{L(RP,"abstract","爬蟲類")}、{L(RB,"abstract","兔與天竺鼠")}。</p>\n')
A(h3('114-1（2025）單選 10 題'))
A(q('單選', '1. 下列何者不會見到 hyperostosis？', '整理者推測：(D)',
    f'{H(74)} 產蛋母鳥蛋殼鈣化時會動用髓質骨（medullary bone）的鈣庫。{R}{C()} 老師與共筆把發情抽鈣和缺鈣抽鈣都叫 hyperostosis；共筆：蛋可能已經生出來，只剩骨頭變實心；公鳥睪丸腫瘤（Sertoli cell tumor、seminoma）分泌雌激素也會出現。(A)(B)(C) 都符合。{G} (D) 只是發情造成的生理性睪丸變大，沒有提到雌激素過多，所以選 D；講義與上課都沒有直接討論這個情況。（{L(BD,"calcium","產蛋與髓質骨")}）',
    opts=['(A) hypocalcemia', '(B) hyperestrogenemia', '(C) 產後的母鸚鵡', '(D) 因發情而睪丸腫大的公鸚鵡']))
A(q('單選', '2. 鳥類的下列哪一個部位無法用超音波掃描進行檢查？', '依講義：(B)',
    f'{H(93)} 鳥類超音波的限制：掃描窗口小、<strong>氣囊</strong>、胸骨、羽毛。{R} 從胸骨後窗口掃得到肝、心、腸；短肋骨的鳥從肋骨旁窗口可掃到腎臟、性腺。（{L(BD,"usg","鳥類超音波")}）',
    opts=['(A) 脾臟', '(B) 氣囊', '(C) 腎臟', '(D) 腸道']))
A(q('單選', '3. 下列哪一個情況不會造成心肝輪廓的漏斗型（葫蘆形）消失？', '整理者推測：(C)',
    f'{R} 心肝葫蘆形不見：肝大、或前胃在肝後面變大疊上去，要用造影區分。{C("2021")} 氣囊炎時旁邊該黑的氣囊不黑，葫蘆形就襯不出來；腎臟在側位的後段、綜荐骨下方，用另一條線判斷。{G} 所以 (A)(B)(D) 都會、(C) 不會；講義沒有直接列出葫蘆形消失的原因。（{L(BD,"reading","判讀順序")}）',
    opts=['(A) 肝腫大', '(B) 前胃擴張', '(C) 腎腫大', '(D) 氣囊炎']))
A(q('單選', '4. 下列哪一個情況，不需要用到斷層掃描輔助就可以診斷？', '整理者推測：(B)',
    f'(A) {H(24)} 兔子 27% 沒有症狀但 CT 有中耳異常；{R} 中耳炎黃金標準是 CT。(C) {H(138)} 龜肝 HU：正常 50–70、脂肪肝 &lt;20；{R} 以前要切片，現在 CT 非侵入診斷。(D) {H(99)} CT 適應症：angiography；{R} 動脈硬化靠 CT 血管攝影。(B) {H(127)} 爬蟲類骨折癒合：臨床穩定早於 X 光癒合，骨折線可終生可見；{R} 拔釘看功能。{G} 所以 B 不需要 CT。',
    opts=['(A) 兔子的中耳炎', '(B) 爬蟲類的骨折癒合', '(C) 烏龜的脂肪肝', '(D) 鸚鵡的動脈硬化']))
A(q('單選', '5. 下列哪一個情況，必須要把蛇拉直且水平射線才能診斷？', '依錄音：(C)',
    f'{H(120)} 蛇不建議盤捲拍、可分段曝光、強烈建議全身麻醉。{R} 只看蛋或骨頭（骨髓炎）時盤著拍也可以；看肺要拉直，盤捲會壓迫肺；評估蛇肺的黃金標準是 CT。{C()} 側位一律用水平光束，蛇要拉直才能比對臟器位置。<br>逐項：(A) 關節炎、(B) 骨髓炎 ✗：{R} 看骨頭時「就算扭來扭去也不影響骨頭」，盤著拍可以。(C) 肺炎 ✓：{R} 老師直接舉例「考試說要評估一隻蛇有沒有肺炎」，要拉直拍。(D) 便秘 ✗：錄音與講義都沒有提到便秘；{G} 便秘看腸道內容物就好，不需要拉直來避免壓迫肺。（{L(RP,"lizard","蛇")}）',
    opts=['(A) 關節炎', '(B) 骨髓炎', '(C) 肺炎', '(D) 便秘']))
A(q('單選', '6. 關於烏龜的影像描述何者錯誤？', '依講義與錄音：(A)',
    f'(A) {H(130)} 骨髓炎：蛇＝溶骨＋旺盛骨膜反應；蜥蜴＝嚴重溶骨、骨膜反應差。{R} 烏龜也是溶骨、沒有骨膜反應，邊緣平滑。所以 A 錯。(B) {H(116)} 頭尾位可分開比較左右肺；{R} 側位看前後、頭尾位看左右。(C) {H(136)} 超音波追蹤濾泡與蛋；{R} 判斷成熟度、能不能催產。(D) {H("105–106")} 擺位改變肺容積；{R} 可故意擺位撐開懷疑側。',
    opts=['(A) 強烈的骨膜反應暗示骨髓炎的發生', '(B) 單側的肺炎必須用 cranial-caudal view, horizontal beam 才能診斷', '(C) 超音波掃描可以幫助確認催產的介入時機', '(D) 必要時，可以藉由身體位置的移動和傾斜來協助影像更清晰']))
A(q('單選', '7. 關於蜥蜴的影像描述何者錯誤？', '整理者推測：(A)　⚠ (C) 也可議',
    f'(A) {H(132)} MBD：骨量流失、四肢與下顎變形、周圍軟組織腫脹——<strong>沒有</strong>骨膜反應；骨膜反應是蛇骨髓炎的表現（{H(130)}）。所以 A 錯。(B) {R} 鱗片間有空氣，要擠大量凝膠把空氣擠出去；{B} 泡水掃描是同樣原理的做法，講義與上課沒提。(C) {C()} 蜥蜴的脂肪墊在 X 光上像臟器，過多時反而干擾判讀——所以 C 也有爭議。(D) {H(137)} 綠鬣蜥大腸通過與排空 15、66 小時；{R} 爬蟲類造影可能一週才排完。{G} A 錯得最明確，選 A。',
    opts=['(A) 骨膜反應通常暗示代謝性骨病', '(B) 若鱗片嚴重影響超音波影像時可將動物泡到水中進行掃描，減少空氣的影響', '(C) 脂肪墊可以協助 X 光影像各臟器的判讀', '(D) Contrast radiograph 的結果通常要追蹤數日到一週才有答案']))
A(q('單選', '8. 下列何者不是用到超音波診斷的時機？', '依講義：(D)',
    f'(A) {H(45)} 天竺鼠卵巢囊腫用超音波。(B) {H(42)} 兔肝葉扭轉：超音波看肝葉變大、沒有血流。(C) {H(44)} 腎臟變小、表面不規則＝慢性病如 <em>E. cuniculi</em>。(D) {H(20)} 天竺鼠 GDV 寫在腹部 X 光判讀（要和胃停滯區分）。（{L(RB,"usg","超音波")}）',
    opts=['(A) 天竺鼠的濾泡囊腫', '(B) 兔子的肝扭轉', '(C) 兔子的 E. cuniculi 引起的慢性腎病', '(D) 天竺鼠的 GDV']))
A(q('單選', '9. 下列何者不是兔子消化道蠕動異常的影像特徵？', '依講義與錄音：(B)',
    f'{H(15)} 胃擴張指標圖（綠線胃壁對腹壁、藍線胃後緣對 <strong>L2</strong>、紅線胃長對 L1 到髖關節，以及氣體液體量）。{R} 三條線：胃後緣超過 L2、胃下緣貼腹壁、藍＋紅大於綠；側躺時空氣堆在胃頂端＝air cap；胃、盲腸、小腸都有氣＝第四級。(B) 把 L2 換成 L1，是陷阱。（{L(RB,"abdomen","兔腹部")}）',
    opts=['(A) 胃的腹側緣緊貼腹壁', '(B) 胃的後側緣超過 L1', '(C) 胃的 air cap', '(D) 胃、盲腸、小腸都脹氣']))
A(q('單選', '10. 關於上圖的齒科疾病描述何者錯誤？', '整理者推測：(D)',
    f'{H("31–35")} 兔參考線。{R} 上下顎線在遠端應交會，平行或分開＝牙太長、嘴巴閉不起來；「考試大概就是這種圖」。{G} 片中門齒極度過長捲曲（A 對），這種程度通常無法正常咬合，所以 D 最可能是錯的；B、C 要畫線確認，照片看不清楚。（{L(RB,"dental","牙科與參考線")}）',
    fig('y25_pq10', '114-1 第 10 題：兔頭部側位。', Y25 + ' p.6'),
    opts=['(A) 門齒過長', '(B) 下排頰齒齒根過長', '(C) 上排第一顆頰齒往口內過長', '(D) 嘴巴開合程度正常']))
A(h3('108-1（2019，推測）'))
A(q('問答', '1. 請列舉三項鳥類在影像上出現長骨過度骨化時的區別診斷（15%）',
    '學長姐作答：正在產蛋的母鳥、缺鈣的鳥、有 seminoma 的公鳥',
    f'{H(74)} 產蛋母鳥的髓質骨。{R}{C()} 發情母鳥、缺鈣的鳥、公鳥睪丸腫瘤（Sertoli cell tumor、seminoma 分泌雌激素）。（{L(BD,"calcium","產蛋、髓質骨與缺鈣")}）',
    chk='✓ 與錄音、共筆一致'))
A(q('問答', '2. 請列舉三項兔子出現縱膈團塊時的影像特徵（15%）',
    '學長姐作答：氣管被壓縮或往上抬、心臟後方的肺三角區消失或變小、心臟前方有 mass 讓心臟看起來一大坨',
    f'{H("8–9")} 兔胸腺在心臟前方、佔胸腔前部；心臟被大量脂肪包住。{R} 胸腺瘤：只剩後葉肺充氣、看起來心臟很大其實是胸腺、氣管被往上抬、管徑可被壓扁。{C()} 三特徵：前胸肺葉不見後葉變小、心臟被往後推、氣管與脊椎平行。（{L(RB,"thorax","兔胸腔")}）',
    chk='✓ 三點都對應錄音或共筆'))
A(q('看圖', '3. 請繪製參考線診斷此兔的齒科疾病（20%）',
    '學長姐作答：上臼齒超出咬合面（只寫了一點）',
    f'{H("31–35")} 兔參考線：鼻骨到枕骨粗隆、鼓泡下 1/3 到硬顎前端（咬合面）、下顎腹側緣；上下顎線在前方匯集。{R} 每個異常都要描述。（{L(RB,"dental","參考線")}）',
    fig('a_pq3', '108-1 第 3 題：兔頭側位（藍線為作答者所畫）。', KG + ' p.12'),
    chk='⚠ 不完整：只寫一項、沒有說明畫了哪些線'))
A(q('問答', '4. 請說明在爬蟲類使用 contrast study 的時機及原因（10%）',
    '整理者推測：懷疑消化道阻塞或要定位消化道時；但通過時間很長、受溫度影響，所以很少用，常改用內視鏡',
    f'{H(137)} 綠鬣蜥參考值：胃排空中位數 8 小時、大腸通過與排空 15 與 66 小時，降低溫度會延長；最佳劑量 25 ml/kg 25% 鋇劑經胃管給予（PO）。{H(139)} 結論：內視鏡可能是所有困難的解答。{R} 「關鍵在於時間」，分不出阻塞還是本來就慢。（{L(RP,"usg","消化道造影")}）'))
A(h3('109-1（2020）'))
A(q('看圖', '1. 請依下圖數字說明各解剖構造',
    '依講義 p.57（同一張圖）：1 trachea、2 brachiocephalic artery & aorta、3 lung、4 thoracic air sac、5 liver、6 intestine、7 crop、8 clavicular air sac、9 heart、10 proventriculus、11 kidney、12 ventriculus、13（講義文字截斷）',
    f'{H(57)} 非洲灰鸚鵡 VD 的編號清單，和這題的 1–13 號是同一張圖。{C("2021")} 「考試不會幫你畫線」。（{L(BD,"radiography","擺位與解剖")}）',
    fig('b_pq1', '109-1 第 1 題：鳥 VD（右圖有編號 1–13）。', KG + ' p.22'),
    chk='⚠ 學長姐作答「1 trachea、2 thymus、3 lung、4 thoracic air sac、5 liver、6 intestine、7 crop、8 interclavicular air sac、9 heart、10 kidney、11 gizzard、12 proventriculus、13 abdominal air sac」：1、3–9 ✓；<strong>2 ✗</strong>（應為頭臂動脈與主動脈）；<strong>10–12 ✗</strong>（講義順序是 10 前胃、11 腎臟、12 肌胃）；13 無法核對'))
A(q('問答', '2. 請說明爬蟲類 X 光擺位的注意事項並舉文獻實例說明重要的原因',
    '學長姐作答：有殼、鱗片、脂肪墊 → 擺好位很重要；烏龜 DV 位置不壓迫肺，側位用水平射線、不把烏龜側躺；蛇要拉直；文獻：不同擺位下肺的容積不同',
    f'{H(104)} 側位用水平光束（沒有橫膈，側躺時內臟位置改變），DV 優於 VD。{H("105–106")} 紅耳龜 CT 研究：姿勢與四肢伸展改變肺容積。{H(120)} 蛇不建議盤捲。（{L(RP,"basics","基本原則")}）',
    chk='✓ 與講義一致'))
A(q('問答', '3. 請舉一例說明在特殊寵物何種情況／解剖構造之疾病診斷，斷層掃描為黃金準則及原因',
    '學長姐作答：兔子的鼓室泡是否有血、水、骨折——鼓室泡在 X 光上會與頭骨重疊看不清楚，CT 可以一片一片看',
    f'{H("24–25")} 兔中耳：沒有症狀但 CT 有異常、化膿性中耳炎常無明顯症狀。{R} 中耳炎黃金標準是 CT。其他可答：{R} 蛇的肺、鳥的動脈硬化。',
    chk='✓ 與講義、錄音一致'))
A(h3('110-1（2021）學長姐回憶'))
A(said('學長姐回憶（2021）', ['1. 舉例上課講過的擺位的重要性，以及如何確定擺位有正（舉一種動物即可）。', '2. 鳥的三個（明明有四個，不知道是不是老師打錯）氣囊名稱以及各舉一例他們有重疊到什麼器官。', '3. 承上，氣囊炎在影像上的變化。', '4. 什麼疾病診斷需要用到 CT。', '5. 爬蟲類骨膜炎在影像上的變化。'], 'cn'))
A(f'      <p>答題提示：1 {C()} 鳥 VD 龍骨與脊椎重疊、側位鎖骨烏喙骨與股骨頭重疊；{H(104)} 烏龜用水平光束不翻動物。2 {C("2021")} 鎖骨下氣囊（心臟）、前胸氣囊（食道、肝、一點前胃）、後胸氣囊（腸道、腎臟、性腺）、腹氣囊（下消化道、最後一葉腎、泄殖腔）。3 {C("2021")} 氣囊變白、看得到氣囊壁、結節。4 {R} 兔中耳炎、蛇肺炎、鳥動脈硬化、龜脂肪肝。5 {H(130)} 蛇：溶骨＋骨膜反應；蜥蜴：溶骨、骨膜反應差；{R} 烏龜同蜥蜴。</p>\n')
A(h3('111-1（2022）'))
A(q('看圖', '1. 請描述上列 X 光影像並說明消化道影像之分級',
    '整理者推測（學長姐作答被遮蓋）：胃、盲腸與腸道都有大量氣體、腹部膨大 → 第三到第四級',
    f'{H(14)} 消化道應該一直有食物、不該有過多氣體。{R}{C()} 分級：一級只有胃有氣、還會吃；二級胃有氣、不吃；三級胃＋盲腸；四級胃、盲腸、小腸都有氣（共筆與錄音的處置寫法略有不同，見兔子頁）。{G} 片中是否有小腸積氣照片看不清楚，所以寫三到四級。（{L(RB,"abdomen","腸胃停滯分級")}）',
    fig('y22_pq1', '111-1 第 1 題：兔子側位與 VD。', Y22 + ' p.3')))
A(q('問答', '2. 請說明爬蟲類 X 光影像呈像細節不佳的原因',
    '依講義：器官彼此靠得很近、體內脂肪少、沒有橫膈、外骨骼或鱗片造成影像劣化、典型的肺泡、胸膜、支氣管紋理與血管常看不清楚',
    f'{H(102)} 原文五點：close anatomic proximity of organs、paucity of internal fat、lack of diaphragm、image degradation from exoskeleton or scales、typical alveolar/pleural/bronchial patterns and vessels often not visualized。{C()} 補：脂肪集中成脂肪墊，不分布在臟器之間。'))
A(q('看圖', '3. 請描述下列 X 光影像並說明給予照影劑的原因',
    '整理者推測（只拍到側位）：鋇劑在嗉囊與消化道、體腔有團塊；給造影劑是為了<strong>把消化道標出來</strong>，排除後才知道變大的是肝、前胃、腎還是性腺',
    f'{H(76)} 造影劑在鳥類的用途這一頁；{R} 在狗貓看阻塞與通過時間，在鳥是幫忙知道「哪裡發生什麼事」：會亮的一定是消化道，團塊沒亮就不是消化道。{G} 這張片的團塊是什麼，照片無法判斷。（{L(BD,"contrast","造影")}）',
    fig('y22_pq3', '111-1 第 3 題：鳥側位消化道造影（病歷資訊已遮蓋）。', Y22 + ' p.4')))
A(foot(f'{Y25} p.6–7、{Y22} p.3–4、{KG} p.12–14、p.22；講義頁碼皆指〈Diagnostic image of exotic animals〉'))

# ================= 李雅珍（胸腔 Thoracic、泌尿 Urinary 講義）
A('@@sec lee|🫁|李雅珍：胸腔與泌尿|李雅珍：胸腔、泌尿與生殖影像（108-1、109-1、110-1、114-1）\n')
A(f'      <p class="section-desc">本節講義標籤分兩本：「胸腔講義」＝〈X ray of Thoracic Cavity〉、「泌尿講義」＝〈Urinary tract〉。對應筆記：{L(LU,"abstract","氣管與肺臟")}、{L(HT,"abstract","心臟胸膜縱膈")}、{L(KI,"abstract","腎臟與輸尿管")}、{L(UB,"abstract","膀胱尿道與生殖")}。</p>\n')
A(said('學長姐回憶（2021）', ['「雅貞不考古，但他不刁難，認真上課有唸有分，要真的懂什麼情況會有什麼影像變化，然後考試就看圖說故事，寫你看到的 finding 和 dxx。」'], 'cn'))
A(h3('114-1（2025）Part 1 單選（5 分）'))
A(q('單選', '1. Which of the following statements is mostly TRUE for diagnosing a thoracic disease?', '依講義：(B)',
    f'(A) {TH(105)} 「elevation of cardiac silhouette」列在<strong>氣胸</strong>（gas），不是胸水。(B) {TH(40)} bronchial pattern＝支氣管壁可見度增加（tramline、donut）；{C("2021")} 原因包括慢性支氣管炎、老年與軟骨營養不良犬的鈣化。(C) {TH(57)} 心臟邊界消失是 border effacement（肺泡型或液體）。(D) {B} 間質型不能排除轉移。',
    opts=['(A) Pleural effusion can be confirmed by elevation of the heart from the sternum.', '(B) A bronchial lung pattern indicates the presence of bronchitis or calcification.', '(C) Pneumothorax can be identified by an indistinct heart silhouette.', '(D) An unstructured interstitial lung pattern can rule out lung metastasis of a neoplasia.']))
A(q('單選', '2. Which of the following statements is NOT included in the "Alveolar lung pattern"?', '依講義：(B)',
    f'{TH(53)} alveolar pattern；{TH("55–56")} air bronchogram；{TH(57)} border effacement；lobar sign 在 {TH(58)} 一帶。{TH("121–123")} mediastinal shift 是縱膈的變化（心臟、氣管、主動脈弓、後腔靜脈位置改變）。',
    opts=['(A) Lobar sign.', '(B) Mediastinal shift.', '(C) Air bronchogram.', '(D) Border effacement.']))
A(q('單選', '3. Which of the following statements about the kidneys on ultrasonography is mostly TRUE?', '依講義：(C)',
    f'(A) {UR(42)} Spleen &gt; liver ≥ renal cortex，腎皮質比肝脾亮是異常。(B) {UR(44)} 講義列的是 chronic renal infarcts；{B} 急性梗塞早期多為低回音，慢性才高回音凹陷。(C) {UR(49)} Medullary rim sign：not a sensitive or specific sign of renal disease——和選項原句相同。(D) {B} 腎盂擴張可因阻塞、腎盂腎炎、異位輸尿管，不能說是正常。',
    opts=['(A) Commonly, the renal cortex is more intensely hyperechoic than the liver and spleen parenchyma.', '(B) An acute renal infarct will present as a hyperechoic triangle with an irregular kidney margin because the thrombus is hyperechoic.', '(C) The medullary rim sign is neither sensitive nor specific to renal diseases.', '(D) A dilated renal pelvis indicates increased urine production and is a normal finding.']))
A(q('單選', '4. Which of the following urogenital diseases is LEAST likely to show abnormalities on abdominal X-ray?', '整理者推測：(B)',
    f'(A) {UR(13)} 腎臟變小與 {B} 對側代償變大，大小改變 X 光看得到。(C) {UR(53)} 結石與礦化。(D) {UR(130)} 前列腺頭尾徑不超過骨盆入口 70%，腫大可見結腸被往背側推。(B) {B} 單純細菌性膀胱炎沒有結石，X 光多半正常。',
    opts=['(A) Feline big kidney-little kidney renal syndrome.', '(B) Bacterial cystitis without urolithiasis formation.', '(C) Nephrolithiasis.', '(D) Prostatic carcinoma without significant calcification.']))
A(h3('114-1（2025）Part 2 病例題組'))
A(q('看圖', '5. Thoracic X-rays from a 10 y/o intact male Maltese. Respiratory distress and panting after <strong>force-feeding 6 hours earlier</strong>. Mild systolic murmur at the Lt. apical region; crackles over the Lt. thoracic wall. Leukocytosis with mild toxic change. Measurements (from T3 / from T4): a 2.1 cm (2 / 1.8)、b 4.6 cm (4.2 / 4.1)、c 5.6 cm (5.1 / 4.9)、d 3.9 cm (3.6 / 3.5)、e 4.7 cm (4.3 / 4.2)、f 6.3 cm (5.7 / 5.5)。(5-a) VHS and VLAS? (10 pts)　(5-b) Image findings? (5 pts)　(5-c) Differential diagnosis? (5 pts, bonus)',
    '依講義：(5-a) VHS＝f 5.5＋e 4.2＝<strong>9.7</strong>；VLAS＝a <strong>1.8</strong>（&lt;2.3，正常）。(5-b)(5-c) 整理者推測：吸入性肺炎（腹側肺泡型）；雜音但心臟未變大',
    f'{TH(79)} VHS：L＝carina 到心尖（最長軸）、S＝垂直 L 的最寬處，從 T4 開始數。{TH(84)} VLAS：carina 腹側中點到左心房最尾側（與後腔靜脈背側緣交會處），從 T4 前緣開始。{TH(85)} VLAS &lt;2.3 與心超無左心房擴大相關；≥2.3–2.5 提示擴大。圖上 f 是 carina 到心尖、e 垂直 f、a 是 carina 到左心房尾側，c、d 只是三角形的邊；「from T3」那欄是陷阱。{R} 狗 VHS 記 10.5。{B} 灌食後急性呼吸困難＋中毒性白血球＋單側 crackles → 吸入性肺炎，典型在右中葉、前葉腹側。{G} 肺部病灶位置照片看不清楚。（{L(HT,"size","VHS 與 VLAS")}）',
    fig('y25_yq5', '114-1 第 5 題：右側位（含 a–f 量線）與 VD。', Y25 + ' p.9')))
A(q('看圖', '6. Thoracic X-rays from a 13 y/o castrated male DSH cat. Respiratory distress and recent open-mouth breathing; harsh lung sound bilaterally. (6-a) Describe the radiographic findings (location, increased or decreased opacity, tramline, etc.) (5 pts)　(6-b) Differential diagnosis? (5 pts)',
    '整理者推測：(6-a) 瀰漫性支氣管型（tramline、donut）；(6-b) 貓氣喘、慢性支氣管炎，鑑別肺蟲、肺炎、腫瘤',
    f'{TH(40)} bronchial pattern：tramline、donut。{C("2021")} bronchial pattern 的原因：慢性支氣管炎、老年或軟骨營養不良犬、腫瘤、支氣管壁水腫、支氣管擴張。{B} 貓氣喘常合併肺過度充氣（橫膈變平）與右中葉塌陷，講義沒有寫。{G} 照片中這些細節無法確認，作答時依片子描述。（{L(LU,"bronchial","支氣管型")}）',
    fig('y25_yq6', '114-1 第 6 題：左側位與 VD。', Y25 + ' p.10')))
A(q('看圖', '7. Thoracic X-rays from a 3 y/o intact female Corgi. Exercise intolerance for 2 years; slightly low blood pressure, increased heart rate; blood work normal. (7-a) Describe the findings (5 pts)　(7-b) Top differential diagnosis? A. alveolar pattern in Rt. middle lobe　B. mediastinal mass　C. cardiomegaly　D. PPDH　(7-c) Which examination is LEAST likely to be conducted? A. thoracic ultrasound to identify ill-defined structured region　B. bronchoscopy to identify the cause of bronchitis　C. CT　D. arterial blood gas',
    '整理者推測：(7-a) 胸腔腹側一大片圓形軟組織密度、肺被往背側推，VD 上標示的 Heart 和這團分開；(7-b) (B)，另需考慮 (D)；(7-c) (B)',
    f'{TH(96)} 心臟整體變大的原因含心包積液、PPDH；{TH(98)} PPDH 影像頁。{G} 題目特別用箭頭標出「Heart」，代表那一大團不是心臟本身，所以不選 C；沒有 air bronchogram 不像 A；團塊和心臟分開，較偏縱膈團塊。PPDH 與縱膈團塊要靠超音波或 CT 區分。(7-c) 沒有支氣管炎的證據，支氣管鏡最不可能做。⚠ 這題沒有答案，判讀有不確定性。（{L(HT,"mediastinum","縱膈")}、{L(HT,"pericardial","PPDH")}）',
    fig('y25_yq7', '114-1 第 7 題：右側位與 VD（箭頭標示 Heart）。', Y25 + ' p.11')))
A(q('看圖', '8. Abdominal X-rays from a 10 y/o castrated male <strong>Chinchilla</strong> (cat). Chronic lethargy, hyporexia, vomiting for 2 months; abdominal enlargement; azotemia, hyperphosphatemia, hypokalemia. L1 1.75 cm、L2 1.83 cm、L3 2.00 cm、Lt. kidney 6.55 cm、Rt. kidney 6.75 cm。(8-a) Interpret the size of the bilateral kidneys (5 pts)　(8-b) What criteria do you use? (5 pts)　(8-c) At least 2 differential diagnoses (5 pts, bonus)',
    '依講義：(8-a) 左 6.55／1.83＝<strong>3.58 倍 L2</strong>、右 6.75／1.83＝<strong>3.69 倍 L2</strong> → 兩側腎臟<strong>變大</strong>；(8-b) 結紮貓 1.9–2.6 倍 L2。(8-c) 整理者推測：多囊腎（PKD）、腎淋巴瘤、FIP 等',
    f'{UR(3)} Size：2.5–3.5 L2 in dogs；<strong>1.9–2.6 L2 in neutered cats</strong>；2.1–3.2 L2 in intact cats。{UR(13)} 另寫 cats 2.4–3.0、older cats 1.9——兩頁數字不同，這題用哪一組都判定為變大。{C("2021")} 腎臟變大的鑑別含 PKD、FIP、淋巴瘤、水腎。{B} 金吉拉貓屬波斯系，PKD 是波斯系的遺傳病，講義沒有寫。（{L(KI,"normal","腎臟大小")}）',
    fig('y25_yq8', '114-1 第 8 題：側位與 VD（標示 L1–L3 與兩側腎長）。', Y25 + ' p.12')))
A(q('看圖', '9. Abdominal US from a 13 y/o spayed female mixed dog; hematuria for 1 month; azotemia. (9-a) Describe the findings (10 pts)　(9-b) Which statement is most likely TRUE?', '(9-a) 整理者推測：膀胱頭側壁有等回音、寬基底的局部突起（約 0.5 cm），尾側有高回音物質；(9-b) 依講義：(A)',
    f'(A) {UR(99)} polypoid cystitis；{C("2021")} 膀胱壁增厚的局部原因：腫瘤、息肉、肉芽腫、假影。(B) {B} 沒有高回音物質不能排除細菌性膀胱炎。(C) 有局部病灶，血尿可能來自膀胱。(D) {UR(95)} pseudosludge 與 side-lobe artefacts；{C("2021")} 假影會隨探頭角度改變，讓動物站起來或搖一搖可以區分。',
    fig('y25_yq9', '114-1 第 9 題：膀胱頭側（上）與尾側（下）超音波。', Y25 + ' p.13'),
    opts=['(A) DDx for the isoechoic material on the cranial urinary bladder wall includes neoplasia, polyp, and cystitis.', '(B) Bacterial cystitis or bacteriuria can be ruled out because there is no hyperechoic intraluminal material.', '(C) The urinary bladder wall is smooth and thin overall, indicating that the hematuria does not originate from the urinary bladder.', '(D) If the hyperechoic material on the caudal bladder is an artifact, it won\'t change when scanned from a different angle.']))
A(q('看圖', '10. US images from a 6 m/o intact male DSH cat; lethargy and hyporexia for 2 weeks; hyperthermia and bilateral red eyes; mild non-regenerative anemia, leukocytosis, hyperglobulinemia. (10-a) Describe the findings (10 pts)　(10-b) Which statement is LEAST likely?', '(10-a) 整理者推測：左腎皮質高回音、輪廓不規則；右腎腎盂擴張、腎周無回音積液；(10-b) 依講義：(C)',
    f'{UR(53)} 結石或礦化會產生 acoustic shadow；{C("2021")} 腎盂裡白色亮點＋聲影才算結石。所以「漂浮、散在」的高回音物質不支持結石（C 最不可能）。{C("2021")} 腎周回音異常的鑑別含膿瘍、出血、腫瘤、AKI、FIP。{B} 年輕貓、發燒、葡萄膜炎（紅眼）、高球蛋白 → 優先想 FIP；腎盂內漂浮物較像細胞碎屑或膿（腎盂腎炎）。',
    fig('y25_yq10', '114-1 第 10 題：左腎（左）與右腎（右）超音波。', Y25 + ' p.14'),
    opts=['(A) The dilated renal pelvis indicates a potential urinary tract obstruction (e.g., neoplasia, calculi) or pyelonephritis', '(B) DDx for the perirenal effusion includes renal hemorrhage, nephritis, and abscess.', '(C) The disseminated hyperechoic material floating in Rt. renal pelvis strongly indicates the presence of uroliths.', '(D) The hyperechoic renal cortex and irregular renal contour indicate that neoplasia and renal infarct can be considered.']))
A(q('看圖', '11. Abdominal US from a 16 y/o <strong>castrated male</strong> Dachshund; chronic LUTS (pollakiuria, hematuria) for 1 month. (a) Describe the findings (5 pts)　(b) DDx for the prostate imaging findings (5 pts)',
    '整理者推測：(a) 膀胱壁不規則增厚；前列腺變大（測量 2.23 cm）、回音不均、有高回音點；(b) 前列腺腫瘤（腺癌）為首，其次前列腺炎、膿瘍',
    f'{UR(131)} 前列腺異常：膿瘍、腫瘤、礦化、前列腺炎、囊腫；{UR(137)} prostatic adenocarcinoma 影像頁。{C("2021")} 前列腺礦化或結石出現在<strong>已結紮</strong>公狗幾乎一定是惡性。{B} 結紮後前列腺應萎縮，還變大就要想腫瘤。{G} 高回音點是否為礦化，照片無法確定。（{L(UB,"male","前列腺")}）',
    fig('y25_yq11', '114-1 第 11 題：膀胱（左）與前列腺（右，PG 2.23 cm）超音波。', Y25 + ' p.15')))
A(h3('110-1（2021）老師答案版'))
A(q('看圖', '1. A 12-year-old castrated male Wire Fox Terrier with a week history of coughing following exercise intolerance. a. Please calculate the VHS of this patient, and describe how you measure it. (10%)　b. Is the size of heart normal? Please give the normal reference. (10%)　c. Image findings (10%) and differential diagnosis (5% bonus)',
    '老師答案：a. 拉出長軸 L（氣管分叉處到心尖）與短軸 S（垂直長軸的心臟最寬處），從 T4 開始計算各佔幾節椎體，L＋S＝VHS；VHS &gt; 11 基本上都給分（助教用電腦量約 11–11.5）。b. Abnormal，狗 &lt;10.5。c. inverted D、和胸骨接觸增加、心臟前緣變圓；DDx 列講義心臟變大的原因',
    f'{TH(93)} 右心變大：心臟前緣變圓、和胸骨接觸增加、inverted D——和老師答案一致。{TH(96)} 心臟整體變大的原因。（{L(HT,"size","VHS")}、{L(HT,"enlarge","心臟變大")}）'))
A(q('看圖', '2. A 10y/o intact male dog had hematuria. a. Calculate the size of Lt. kidney and draw how you measure it. (10%)　b. Is the size normal? Give the normal reference. (10%)　c. Image findings (10%) and DDx (5% bonus)',
    '老師答案：a. 4–5 倍 L2（VD 下腎臟長軸除以 L2 長度）；b. Abnormal，狗 2.5–3.5 倍 L2；c. 右腎消失、左腎腫大。DDx：代償性腎肥大、腎腫瘤、腎被膜下膿瘍、腎淋巴肉瘤、FIP、急性腎損傷、腎炎、急性腎盂腎炎、水腎、類澱粉沉積',
    f'{UR(3)} 狗 2.5–3.5 L2。{UR(10)} 看不到腎臟的原因。（{L(KI,"xray","看不到腎臟")}）'))
A(q('看圖', '3. Please write down the name of the sign pointed out by white arrow. (5%)', '老師答案：(medullary) rim sign', f'{UR(49)}（{L(KI,"parenchyma","medullary rim sign")}）'))
A(q('看圖', '4. Please write down the name of the artefact (5%) and one possible cause (5%).', '老師答案：Acoustic shadow；原因：calcification 或 mineralization（寫結石也有給分，但這題依位置正解是鈣化）', f'{UR(53)}（{L(KI,"stone","聲影")}）'))
A(q('看圖', '5. Name the sign pointed out by white arrow (5%) and red arrow (5% bonus).', '老師答案：白色箭頭 stripe sign；紅色箭頭 lobar sign', f'{TH(33)} tracheal-esophageal stripe sign。（{L(LU,"trachea","stripe sign")}、{L(LU,"alveolar","lobar sign")}）'))
A(q('看圖', '6. Please name and describe all the pictures with their lung pattern. (20%)', '老師答案：VD 那張：bronchial pattern（donut）；右側照那張：interstitial pattern（reticular and nodular）', f'{TH(40)}（{L(LU,"patterns","肺紋理總論")}）'))
A(h3('109-1（2020）'))
A(q('看圖', '1. A 9-year-old spayed female Vizsla with a 3-week history of stumbling and weakness following exercise and regurgitation following eating. a. Name the sign pointed out by white arrow (5%)　b. Top differential diagnosis (5%)',
    '學長姐作答：a. stripe sign；b. 食道有空氣、消化不良',
    f'{TH(33)} stripe sign：食道內有空氣時，氣管背側壁與食道腹側壁疊加而可見。{C("2021")} 可用來評估食道是否異常，例如巨食道症。{B} 運動後無力、步態不穩＋回流 → 成犬後天巨食道最該想到<strong>重症肌無力（myasthenia gravis）</strong>，講義與上課沒有提。（{L(LU,"trachea","stripe sign")}）',
    fig('b_yq1', '109-1 第 1 題：胸腔側位（白色箭頭）。', KG + ' p.19'),
    chk='⚠ a ✓；b ✗「消化不良」不是鑑別診斷，應寫巨食道症'))
A(q('看圖', '2. A 9-year-old spayed female cat with a cough and lethargy; crackles and wheezes. a. Name the special finding pointed out by white arrow (5%)　b. Top differential diagnosis (5%)',
    '學長姐作答：a. pleural fissure line；b. 胸膜腔有水、pleurisy 胸膜炎', f'{TH(102)} 正常看不到肺葉間裂；{TH(105)} 胸膜腔有液體時肺葉塌陷、看得到葉間裂。{C()} 貓正常胸膜腔有一點軟組織密度，積液時看到兩條線。（{L(HT,"pleural","胸膜腔")}）',
    fig('b_yq2', '109-1 第 2 題：胸腔側位與 VD。', KG + ' p.19'),
    chk='✓ 與講義 p.105 一致'))
A(q('看圖', '3. Name the special findings pointed out by white arrow and black arrow, and describe this lung pattern.', '學長姐作答：白箭頭 donut、黑箭頭 tramline → bronchial lung pattern', f'{TH(40)}（{L(LU,"bronchial","支氣管型")}）', fig('b_yq3', '109-1 第 3 題。', KG + ' p.20'), chk='✓ 與講義 p.40 一致'))
A(q('看圖', '4. Name the special findings pointed out by white arrow, and describe this lung pattern.', '學長姐作答：air bronchogram → alveolar lung pattern', f'{TH("53–56")}（{L(LU,"alveolar","肺泡型")}）', fig('b_yq4', '109-1 第 4 題。', KG + ' p.20'), chk='✓ 與講義一致'))
A(q('看圖', '5. A 10-year-old mixed dog; labored breath and cough; grade V/VI heart murmur and focal soft lung crackle. a. Calculate the VHS and draw on the picture how you measure it (15%)',
    '學長姐作答：L 從 carina 到心尖、S 垂直 L 於心臟最寬處，從 T4 往後量；L 7＋S 5＝12 → 大於 10.5 代表心臟變大', f'{TH(79)} 量法。{R} 狗記 10.5。（{L(HT,"size","VHS")}）', fig('b_yq5', '109-1 第 5 題（線為學長姐作答）。', KG + ' p.20'), chk='✓ 量法與判讀和講義、錄音一致；12 這個數字照片無法核對'))
A(q('看圖', '6. Please write down the name of the views of kidney under USG (10%)', '學長姐作答：a. sagittal view；b. transverse view', f'{UR(37)} SAGITTAL、TRANSVERSE 兩個切面。（{L(KI,"usg","腎臟超音波")}）', fig('b_yq6', '109-1 第 6 題：腎臟超音波兩個切面。', KG + ' p.21'), chk='✓ 與講義 p.37 相同'))
A(q('問答', '7. Two possible differential diagnoses for each finding on radiography (12%): a. small kidney　b. enlarged kidney　c. kidney with irregular outline',
    '依講義：a. 慢性腎病、實質萎縮（梗塞、慢性阻塞性尿路病）；b. 急性腎損傷、腎炎或急性腎盂腎炎、水腎、代償性肥大、腫瘤（淋巴肉瘤）、FIP；c. 腎梗塞、外傷疤痕、腫瘤、囊腫',
    f'{UR(13)} small kidney：CKD、parenchymal atrophy（secondary to renal infarct or chronic obstructive uropathy）。{C("2021")} 大小 × 輪廓平滑或不規則的整理表（老師 110-1 答案也列同一組 DDx）。（{L(KI,"xray","腎臟 X 光")}）',
    chk='⚠ 學長姐寫「幼年動物的腎臟較小、renal failure」「hyperplasia by tumor、inflammation、infection」：方向大致對，但「hyperplasia by tumor」用詞不對，不規則輪廓漏了腎梗塞'))
A(q('看圖', '8. Name of the sign pointed out by black arrow (10%)', '學長姐作答：medullary rim sign', f'{UR(49)}（{L(KI,"parenchyma","medullary rim sign")}）', fig('b_yq8', '109-1 第 8 題（黑色箭頭）。', KG + ' p.21'), chk='✓ 與講義、110-1 老師答案一致'))
A(q('看圖', '9. Name of the artefact (10%) and one possible cause (8%).', '學長姐作答：acoustic shadow', f'{UR(53)} calculi／mineralization → acoustic shadow。原卷照片太糊，圖片未附；同類型的片子見 108-1 第 9 題。（{L(KI,"stone","聲影")}）', chk='✓ 與講義一致'))
A(q('加分', 'Bonus: please arrange the phases of excretory urogram in order of time following injection of contrast agent (5%): (a) Angiogram phase (b) Nephrogram phase (c) Pyelogram phase', '依講義：angiogram → nephrogram → pyelogram（學長姐另加 cystogram）', f'{UR(25)} 1. Angiogram phase 2. Nephrogram phase（about 2 mins）3. Pyelogram phase（more than 2 hrs）。', chk='✓ 順序與講義一致'))
A(h3('108-1（2019，推測）'))
A(q('看圖', '1. Please name the following structures of the right lateral recumbency and the dorsoventral thoracic view (2.5 points/each)',
    '學長姐作答（紅字為訂正）：① Aorta　② caudal vena cava　③ Carina　④ 橫膈　⑤ Aorta　⑥ Main pulmonary trunk　⑦ 左心房　⑧ 左心室　⑨ 右心房',
    f'{C("2021")} DV 時鐘位置：12 點主動脈、1 點肺動脈幹、3 點左心房、5 點左心室、7 點右心室、10 點右心房（2021 共筆版本；各來源時鐘劃分略有不同）。（{L(HT,"anatomy","時鐘位置")}）',
    fig('a_yq1', '108-1 第 1 題：右側位與 DV 的心臟解剖線圖。', KG + ' p.6'),
    chk='⚠ 無法核對：照片看不清每個編號指的位置'))
A(q('看圖', '2. Please name all the pictures with their lung pattern/finding (2.5 points/each)', '學長姐作答：① pleural fissure　② bronchial lung pattern　③ air bronchogram', f'{TH(105)}、{TH(40)}、{TH("55–56")}。（{L(LU,"patterns","肺紋理")}）', fig('a_yq2', '108-1 第 2 題。', KG + ' p.6'), chk='✓ 三個名稱都在講義'))
A(q('看圖', '3. This is a right lateral recumbent thoracic radiography of a dog. A. Describe the measurement method of VHS (10 points; use codes A–H and draw on the picture). B. Assess the VHS of this patient; is it within the general accepted normal range? Write down the normal range (5 points)',
    '學長姐作答：L 從 carina 到心尖、S 垂直 L 於最寬處，兩條線從 T4 往後各量幾節，例：S 5、L 5.5，VHS＝10.5；正常狗 9.2–10.5、貓 6.7–8.1', f'{TH(79)} 量法。{TH(82)} 貓 6.7–8.1（平均 7.5），簡化記 &lt;8。{R} 狗記 10.5；110-1 老師答案寫狗 &lt;10.5。{B} 教科書常用狗 8.7–10.7（Buchanan）。（{L(HT,"size","VHS")}）', fig('a_yq3', '108-1 第 3 題（藍線為學長姐作答）。', KG + ' p.7'),
    chk='⚠ 量法 ✓；貓 6.7–8.1 ✓（講義 p.82）；狗「9.2–10.5」不在講義，老師用 &lt;10.5'))
A(q('看圖', '4. A 5-year-old, 15 kg mongrel dog suffered from severe regurgitation and cough for weeks. Lung crackle on bilateral middle lobe; no specific finding on heart auscultation. Point out 3 abnormalities on this left lateral thoracic view and the reason (15 points)',
    '學長姐作答：lobar sign（某一肺葉出問題、和其他肺葉之間出現明顯界線）、air bronchogram（肺泡積水，只剩支氣管有空氣）、stripe sign（食道有空氣，看得到食道與氣管的界線）',
    f'{TH(33)} stripe sign；{TH("53–56")} alveolar pattern 與 air bronchogram。{G} 合起來＝巨食道症＋吸入性肺炎（回流病史、兩側中葉 crackles）。（{L(LU,"alveolar","肺泡型")}）',
    fig('a_yq4', '108-1 第 4 題：左側位（藍色小箭頭為學長姐標記）。', KG + ' p.8'),
    chk='✓ 三個徵象的名稱與意義都和講義一致'))
A(q('看圖', '5. A 3-year-old, 11 kg mongrel dog; continuous panting and effort breathing; muffled heart sound. State your findings and give your diagnosis (5 points)',
    '學長姐作答：pneumothorax（心臟浮起來、心音聽起來悶悶的）；另一處註記 blunting of costophrenic angles', f'{TH(105)} 胸水：肺葉塌陷、看得到葉間裂；氣胸：肺葉塌陷、心臟輪廓被抬高（elevation of cardiac silhouette）。{B} 肋膈角變鈍是胸水的徵象。{G} 照片太小無法判斷是哪一個。（{L(HT,"pleural","胸水與氣胸")}）',
    fig('a_yq5', '108-1 第 5 題：VD 與左側位（藍色圈線為學長姐標記）。', KG + ' p.8'),
    chk='⚠ 自相矛盾：「心臟浮起來」是氣胸、「肋膈角變鈍」是胸水'))
A(q('問答', '6. Please draw how to evaluate the size of kidney on radiography and write down the normal range of kidney size in dogs and cats (10 points)', '學長姐作答：VD 上量腎臟長軸與 L2 椎體長度；狗 2.5–3.5 倍 L2、結紮貓 1.9–2.6、未結紮貓 2.1–3.2', f'{UR(3)}（{L(KI,"normal","腎臟大小")}）', chk='✓ 數值與講義 p.3 相同'))
A(q('看圖', '7. A 13 year-old, 35.3 kg intact female Labrador retriever with enlarged abdomen; spirit and appetite decreased for two months. Describe radiographic findings (location, shape, size, opacity) and 2 differential diagnoses corresponding to radiography and ultrasonography (10 points)',
    '學長姐作答：管腔樣、soft tissue opacity、在腹腔、腫大 → 母狗：pyometra；腸道有液體（但腸道會蠕動、有氣體）', f'{UR(120)} pyometra 影像頁。{C("2021")} 子宮蓄膿與腸道的區分：腸道常有空氣、會蠕動；子宮沒有氣體、長條狀、不蠕動、回音低、壁較厚。（{L(UB,"female","子宮")}）',
    fig('a_yq7x', '108-1 第 7 題：腹部側位與 VD。', KG + ' p.9') + fig('a_yq7u', '108-1 第 7 題：腹部超音波。', KG + ' p.9'),
    chk='✓ 與講義、共筆一致'))
A(q('問答', '8. Please list 5 reasons of kidney in radiograph-non-visualization (10 points)', '學長姐作答：腎臟摘除、先天位置不同、腎臟太小、腹膜炎（腹中有水、膿、血）、幼年動物、被腫瘤推移、正常但被擋住', f'{UR(10)} Normal（especially right）、kidney in abnormal location、nephrectomy、very small kidney、unilateral renal agenesis、peritoneal effusion。{C()} 幼年動物（腎小、棕色脂肪）；「此圖極為重要」。（{L(KI,"xray","看不到腎臟")}）', chk='✓ 涵蓋講義 p.10 的項目'))
A(q('看圖', '9. A 7 year-old, 2.12 kg spayed female Pomeranian, normal spirit and appetite, health examination. Describe the abnormality of the left kidney and write down your diagnosis (5 points)', '學長姐作答：高回音的白色亮點＋acoustic shadow → 腎結石', f'{UR(53)}（{L(KI,"stone","結石")}）', fig('a_yq9', '108-1 第 9 題：左腎超音波。', KG + ' p.10'), chk='✓ 與講義一致'))
A(q('看圖', '10. A 14 year-old, 26 kg spayed female Labrador retriever has difficulty in urination. Findings on ultrasonography and 2 differential diagnoses (5 points)', '學長姐作答：膀胱黏膜增厚、沒有 acoustic shadow → cystitis、tumor', f'{UR(99)} polypoid cystitis。{C("2021")} 膀胱壁增厚的鑑別：腫瘤、息肉、肉芽腫、慢性膀胱炎；膀胱三角的腫瘤通常惡性。（{L(UB,"ubusg","膀胱超音波")}）', fig('a_yq10', '108-1 第 10 題：膀胱超音波。', KG + ' p.10'), chk='✓ 合理，可再補息肉'))
A(q('加分', 'Bonus: A 16-year-old mongrel dog; labored breathing; chronic cough for months; bilateral lung crackle and grade V/VI systolic murmur over left apex. Describe your findings with reasons and point out their location (2 points/each)',
    '學長姐作答：左心肥大，將氣管往上頂，所以氣管與脊椎呈現平行', f'{C("2021")} 左心變大：心臟「站起來」、carina 被頂高、主支氣管分岔角度變平。{TH(85)} VLAS ≥2.3–2.5 提示左心房擴大。{B} 二尖瓣疾病合併肺水腫時常見肺門周圍間質到肺泡型。（{L(HT,"enlarge","左心變大")}）', fig('a_ybonus', '108-1 加分題：左側位（藍圈為學長姐標記）。', KG + ' p.11'),
    chk='⚠ 方向對但不完整'))
A(foot(f'{Y25} p.8–15、{ANS21}、{KG} p.6–11、p.14、p.19–21'))

# ================= trust
A('@@group 複習\n@@sec trust|⚠️|可信度與待確認|資料可信度與待確認\n')
A('''      <div class="table-wrap"><table>
        <thead><tr><th style="width:22%;">位置</th><th>問題</th><th>本頁處理</th></tr></thead>
        <tbody>
          <tr><td>年份</td><td>〈影診期末考古〉前半份沒有寫年份</td><td>依作答者學號與影像日期推測 108-1；後半份依 B07 回憶判定 109-1</td></tr>
          <tr><td>劉以立 小型犬前肢鑑別</td><td>學長姐答「肘關節發育不良、OCD」</td><td>講義 p.12 標明是大型犬；改寫小型犬的橈尺骨遠端骨折、先天性脫臼</td></tr>
          <tr><td>劉以立 豹貓跗關節</td><td>學長姐由 X 光上跗關節 90° 推論阿基里斯腱斷裂；鑑別寫免疫性</td><td>角度是擺位；單一骨溶骨應列骨髓炎、腫瘤（講義 p.148）</td></tr>
          <tr><td>余品奐 109-1 鳥類解剖</td><td>學長姐第 2、10–12 號與講義 p.57 不同</td><td>依講義 p.57 改正</td></tr>
          <tr><td>李雅珍 108-1 第 3 題</td><td>學長姐寫狗正常 VHS 9.2–10.5</td><td>不在講義；老師與 110-1 老師答案都寫 &lt;10.5</td></tr>
          <tr><td>李雅珍 108-1 第 5 題</td><td>學長姐同時寫氣胸與 blunting of costophrenic angles</td><td>兩者徵象不同（講義 p.105），照片太小無法判斷</td></tr>
          <tr><td>李雅珍 109-1 第 1 題</td><td>鑑別寫「消化不良」</td><td>應為巨食道症</td></tr>
          <tr><td>泌尿講義 貓腎大小</td><td>p.3 寫結紮貓 1.9–2.6、未結紮 2.1–3.2；p.13 寫貓 2.4–3.0、老貓 1.9</td><td>兩頁並列；考試建議用 p.3</td></tr>
          <tr><td>余品奐 114-1 第 1、3、4、7、10 題</td><td>沒有答案，講義沒有直接寫</td><td>標「整理者推測」並寫出依據</td></tr>
          <tr><td>李雅珍 114-1 第 4、6、7 題與各影像描述</td><td>沒有答案，照片看不清細節</td><td>標「整理者推測」</td></tr>
          <tr><td>林中天 111-1</td><td>學長姐作答被遮蓋</td><td>寫判讀原則與推測</td></tr>
          <tr><td>109-1 第 9 題、各題翻拍照片</td><td>照片太糊</td><td>沒有附圖或附圖但註明</td></tr>
        </tbody>
      </table></div>
''')
A(foot('同上各考卷'))
open(OUT, 'w', encoding='utf-8').write(''.join(out))
print('wrote', OUT)
