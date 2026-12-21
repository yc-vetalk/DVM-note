"""產生 DVM-note/大四上/禽病學/期末考古.html：114 學年（2025.12.16）禽病學期末考古＋非官方詳解。
用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/禽病學/final_kaogu/build.py
- 來源：NTU/大四上/禽病學/期末/考古/ 兩份掃描（吳乃慧 4 頁、陳慧文 2 頁）。考卷答案被塗白，答案全部依本學期講義推得。
- 不放考卷掃描圖；題目一律打成文字。
- 版頭、PDF 側欄、目錄高亮腳本沿用 期中考古.html（做法同 final_topics/build.py）。"""
import re, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wang import Q as WQ, UNCOLLECTED, REPEAT

D = 'DVM-note/大四上/禽病學/'
OUT = D + '期末考古.html'
TODAY = '2026-12-21'

W01, W02, W03, W04, W05 = 'week01_禽流感', 'week02_新城病', 'week03_傳染性支氣管炎', 'week04_傳染性喉頭氣管炎', 'week05_寵物鳥病毒病'
W13, W14, W15 = 'week13_黴菌感染症', 'week14_非傳染性疾病', 'week15_家禽生產'
W23, W24, W26, W27, W28 = 'week23_葡萄球菌感染症', 'week24_沙門氏菌感染症', 'week26_家禽霍亂', 'week27_傳染性漿膜炎', 'week28_傳染性鼻炎'
W29, W30, W31, W32 = 'week29_大腸桿菌症', 'week30_梭菌感染症', 'week31_黴漿菌症', 'week32_原蟲感染症'


def W(page, sec, text):
    return f'<a href="{page}.html#section-{sec}">{text}</a>'


def P(pdf, page):
    return f'<a class="pdf-link" href="pdf/{pdf}.pdf#page={page}">p.{page}</a>'


def links(*items):
    return '<p class="quiz-explain" style="margin-top:.4rem;">對應筆記：' + '、'.join(W(*x) for x in items) + '</p>'


def table(head, rows):
    th = ''.join(f'<th>{h}</th>' for h in head)
    tr = '\n'.join('            <tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows)
    return f'''      <div class="table-wrap">
        <table>
          <thead><tr>{th}</tr></thead>
          <tbody>
{tr}
          </tbody>
        </table>
      </div>'''


def info(rows):
    return '      <div class="table-wrap"><table><tbody>' + ''.join(
        f'<tr><td style="width:20%;"><strong>{k}</strong></td><td>{v}</td></tr>' for k, v in rows) + '</tbody></table></div>'


def mcq(label, q, opts, ans, explain, lk, kind='單選題'):
    lis = ''.join(f'<li>({k}) {v}</li>' for k, v in opts)
    ex = ''.join(f'<p class="quiz-explain">{e}</p>' for e in explain)
    return f'''      <div class="quiz-item"><span class="quiz-type quiz-type-mcq">{kind}</span>
        <div class="quiz-q"><strong>{label}</strong>　{q}</div>
        <ul class="quiz-options">{lis}</ul>
        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：{ans}</div>{ex}{lk}</details>
      </div>
'''


def saq(label, q, ans, explain, lk, kind='手寫（填充）'):
    a = f'<div class="quiz-answer correct">答案：{ans}</div>' if ans else ''
    ex = ''.join(f'<p class="quiz-explain">{e}</p>' for e in explain)
    return f'''      <div class="quiz-item"><span class="quiz-type quiz-type-saq">{kind}</span>
        <div class="quiz-q"><strong>{label}</strong>　{q}</div>
        <details class="quiz-reveal"><summary></summary>{a}{ex}{lk}</details>
      </div>
'''


SECS = []

# ── 1 怎麼用這頁 ────────────────────────────────────────────
SECS.append(('abstract', '怎麼用這頁', '⭐', '總覽', '', f'''
      <div class="overview">
        <div class="overview__title">期末考古的大方向</div>
        <dl>
          <dt>收了哪些</dt>
          <dd><strong>114 學年度（2025.12.16）禽病學期末考</strong>，兩位老師各一份：<br>
          <strong>吳乃慧老師</strong>（期末細菌、原蟲、非傳染性疾病、家禽生產）：58 分＋加分題 8 分。填充 9 題（18 格，每格 1 分）、單選 5 題（每題 2 分）、多選 3 題（每題 4 分）、問答 3 題（18 分）、加分題 2 題。<br>
          <strong>陳慧文老師</strong>（禽流感、新城病、傳染性支氣管炎、傳染性喉頭氣管炎、寵物鳥病毒病）：全部問答，共 42%。<strong>考的是期中範圍（第 1–5 份講義）</strong>，期末還是要把陳老師的期中內容拿出來複習。<br>
          兩份加起來剛好 100 分。題目照原卷的題型、編號、配分打成文字。<br>
          <strong>王金和老師</strong>（家禽生產、免疫系統、疫苗、血清判讀；本學期期末第 15–18 份）：2025 期末沒有收到王老師的考卷，另收<strong>歷屆考古 58 題</strong>（108、109 期中，111 期末，2011 期末，2016 課堂投影片，題庫），依講義分成「確定在範圍內」38 題與「可能是範圍」20 題，見 {W('期末考古', 'wang', '王金和・確定範圍')}。</dd>
          <dt>出題規律（依這份考卷推測）</dt>
          <dd>
            <ol>
              <li><strong>吳乃慧老師</strong>：填充題考<strong>病原學名、台灣主要血清型、最常見的種、缺什麼營養</strong>，一格一個名詞；選擇題考<strong>「看病變認病原」（Turkish towel）、複合感染、培養特性（MacConkey 長不長）、好發季節</strong>；問答題考<strong>「為什麼不用抗生素」「傳播鏈」「傳播機制」</strong>這類要講出因果的題目。</li>
              <li><strong>陳慧文老師</strong>：每題都是<strong>「機轉＋防疫」</strong>：F 蛋白切位和毒力、HPAI 定義、台灣怎麼防 AI／ND、IB 對產業的衝擊、ILT 潛伏感染、IBV 腎病變的機轉、雞胚接種位置。寵物鳥病毒病考 PDD 與多瘤病毒的特徵。</li>
              <li><strong>王金和老師</strong>：考古以<strong>是非題、單選題</strong>為主，而且<strong>同一題年年重複</strong>（褐殼蛋不是土雞蛋、孵化場流程、MD 疫苗無水平傳播、母源抗體影響最大 IBD 最小 ILT）。考古檔最後一頁的考試提示：<strong>① 是非題考古 ② 雞蛋的號碼和字母代表什麼 ③ live and killed vaccine</strong>。</li>
              <li>和期中考古對照：陳老師的 <strong>ILT 潛伏感染</strong>、<strong>ND 切位與毒力</strong>、<strong>IB 與 ILT 比較</strong>又出現了（見 {W('期中考古', 'repeat', '期中考古・重複考點')}）。</li>
            </ol>
          </dd>
          <dt>搭配</dt>
          <dd>做完這份，再去 {W('期末模擬考', 'abstract', '期末模擬考')} 練同樣風格的新題目（已依這份考卷的題型加題）；大方向看 <a href="期末讀書地圖.html">期末讀書地圖</a>、總表看 <a href="期末統整.html">期末統整</a>。</dd>
        </dl>
        <div class="lv-legend"><span><span class="lv lv-must">必考</span>要能寫出來</span><span><span class="lv lv-know">理解</span>懂原理，不必逐字背</span><span><span class="lv lv-skim">看過</span>知道有這件事就好</span></div>
      </div>
      <div class="alert alert-warn">
        <div class="alert-label">注意</div>
        <p>兩份 2025 考卷上的作答都被塗白了，<strong>本頁答案全部是整理者依本學期講義推出來的，不是官方答案</strong>；王金和老師的歷屆考古原卷答案多是學生手寫，已逐題對過講義，有疑問的題目標「注意」。講義沒有直接寫、需要推論的地方會在詳解中標「推測」或說明不確定的原因。講義頁碼可以點開，右側會打開講義 PDF 對照。</p>
      </div>
      <h3>配分一覽</h3>
{table(['老師', '題型', '題數', '配分', '範圍'], [
    ['吳乃慧', '填充題', '9 題（18 格）', '每格 1 分，共 18 分', '期末：原蟲、家禽霍亂、非傳染性疾病、傳染性鼻炎、梭菌、沙門氏菌'],
    ['吳乃慧', '單選題', '5 題', '每題 2 分，共 10 分', '期末：梭菌、球蟲、大腸桿菌、黴漿菌'],
    ['吳乃慧', '多選題', '3 題', '每題 4 分，共 12 分', '期末：黃麴毒素、培養特性、好發季節'],
    ['吳乃慧', '問答題', '3 題', '共 18 分', '期末：沙門氏菌、黑頭病、家禽霍亂'],
    ['吳乃慧', '加分題', '2 題', '共 8 分', '家禽生產（雞蛋溯源碼）、課程回饋'],
    ['陳慧文', '問答題', '4 大題（10 小題）', '4% × 8 ＋ 5% × 2 ＝ 42%', '<strong>期中</strong>：第 1–5 份講義'],
    ['王金和', '（2025 卷未收到）', '歷屆 58 題', '—', '期末第 15–18 份：生產、免疫、疫苗、血清判讀'],
])}
'''))

# ── 2 吳乃慧・填充 ────────────────────────────────────────
fill = ''
fill += saq('填充 1', '球蟲卵囊（oocysts）芽孢化必要的三個因子為（　）、（　）、（　）。',
    '溫度（25–30 °C）、濕度（潮濕）、氧氣',
    [f'排出體外的卵囊還沒有感染力，要在墊料中<strong>芽孢化（sporulation）</strong>後才會感染下一隻雞。芽孢化需要適當溫度（25–30 °C）、濕度與氧氣（原蟲感染症 {P("原蟲感染症", 12)}）。',
     '這三個條件也是防治的依據：<strong>墊料保持乾燥</strong>是控制球蟲最基本的管理（缺水就無法芽孢化）。注意「球蟲芽孢化」和「細菌芽孢（spore）」是兩件事，見 <a href="期末專題.html">期末專題</a>的細菌三特徵。'],
    links((W32, 'coclife', '原蟲感染症・球蟲生活史')))
fill += saq('填充 2', '（　）為 <em>Pasteurella multocida</em> 於台灣主要的血清型。',
    '1:A（菌體型 1、莢膜型 A）',
    [f'<em>P. multocida</em> 以莢膜抗原分 A、B、D、E、F 五型（A 最常見），以菌體抗原分 1–16 型；寫法是「菌體:莢膜」，台灣以 <strong>1:A</strong> 為主（家禽霍亂 {P("家禽霍亂", 8)}）。',
     '延伸：疫苗常用血清型 1、3、4；水禽用鋁膠疫苗；台灣有全球第一支 PlpE 次單位疫苗。'],
    links((W26, 'etiology', '家禽霍亂・病原')))
fill += saq('填充 3', '台灣最常見、致病性最強的球蟲為（　），其 life cycle 為（　）天，主要的寄生部位為（　）。',
    '<em>Eimeria tenella</em>；7 天；盲腸（ceca）',
    [f'<em>E. tenella</em> 寄生在盲腸，造成盲腸出血、鮮血便，後期盲腸內凝血塊形成栓子（原蟲感染症 {P("原蟲感染症", 5)}、{P("原蟲感染症", 12)}）。',
     '容易混的極端值：卵囊最大 <em>E. maxima</em>、最小 <em>E. mitis</em>；prepatent period 最長 <em>E. necatrix</em>、最短 <em>E. praecox</em>。小腸型致病力最強的是 <em>E. necatrix</em>（小腸中段）。'],
    links((W32, 'cocsp', '原蟲感染症・七種球蟲比較'), (W32, 'coclife', '生活史')))
fill += saq('填充 4', 'White muscle disease（白肌病）是因為缺乏（　）及（　）所導致之營養性疾病。',
    '維生素 E（vitamin E）、硒（selenium, Se）',
    [f'維生素 E 與硒都是抗氧化系統的一部分，缺乏時氧化作用多的組織受損。同一個缺乏在講義列了幾種表現：<strong>腦軟化症</strong>（encephalomalacia，5 週齡以下、特別 2–3 週齡，小腦水腫出血）、<strong>營養性肌病</strong>與<strong>白肌病</strong>（腿肌與胸肌灰白色壞死條紋；啄殼肌病變造成孵化失敗）（非傳染性疾病 {P("非傳染性疾病", 23)}）。'],
    links((W14, 'vite', '非傳染性疾病・維生素 E／硒缺乏')))
fill += saq('填充 5', '缺乏（　）、（　）及（　）易導致 Rickets（佝僂病）。',
    '維生素 D3、鈣（Ca）、磷（P）',
    [f'佝僂病是幼禽骨骼礦化不良：缺乏或比例不平衡都會發生。病變：骨頭軟、胸骨彎曲、肋骨與脊椎骨交接處<strong>串珠狀腫大</strong>、脛骨生長板增厚（非傳染性疾病 {P("非傳染性疾病", 14)}）。',
     '延伸：鈣／D3 缺乏與磷缺乏在副甲狀腺與生長板血管侵入的表現不同，見筆記。'],
    links((W14, 'rickets', '非傳染性疾病・佝僂病')))
fill += saq('填充 6', '（　）為 infectious coryza 唯一之自然宿主，本病的病原與（　）（細菌）共同培養會形成衛星現象。',
    '雞；葡萄球菌（<em>Staphylococcus</em>，例如 <em>S. aureus</em>）',
    [f'傳染性鼻炎（Infectious coryza）的病原 <em>Avibacterium paragallinarum</em> 只感染雞，不感染火雞、鴿、麻雀、鴨（傳染性鼻炎 {P("傳染性鼻炎", 8)}）。',
     '衛星現象（satellitism）：多數分離株生長需要 <strong>NAD（V 因子）</strong>，葡萄球菌會分泌 NAD，所以 <em>Av. paragallinarum</em> 只在葡萄球菌劃線旁長出小菌落。國考也考過「自然宿主範圍最窄的禽類細菌病原」＝本菌。'],
    links((W28, 'host', '傳染性鼻炎・宿主'), (W28, 'etiology', '病原與衛星現象')))
fill += saq('填充 7', 'Clostridial Diseases 中造成 Necrotic Enteritis 的病原為（　），而造成 Ulcerative Enteritis 的病原為（　）。',
    '<em>Clostridium perfringens</em>（type A、C、G）；<em>Clostridium colinum</em>',
    [f'壞死性腸炎（Necrotic enteritis, NE）：<em>C. perfringens</em>，2–5 週白肉雞，病變在<strong>空腸、迴腸</strong>（偽膜、Turkish towel），和球蟲綁在一起（梭菌感染症 {P("梭菌感染症", 19)}）。',
     f'潰瘍性腸炎（Ulcerative enteritis, UE，又名鵪鶉病）：<em>C. colinum</em>，病變在<strong>十二指腸</strong>（深潰瘍、會穿孔）＋肝壞死，鵪鶉最敏感（{P("梭菌感染症", 5)}）。'],
    links((W30, 'ne', '梭菌・壞死性腸炎'), (W30, 'ue', '潰瘍性腸炎')))
fill += saq('填充 8', '最常造成禽類 Botulism 為 <em>Clostridium botulinum</em> type A～G 其中哪種？（　）',
    'Type C',
    [f'家禽與水禽的肉毒中毒多為 <strong>C 型</strong>毒素；鳥禽對 A、C、E 敏感；人是 A、B、E、F（梭菌感染症 {P("梭菌感染症", 36)}）。',
     '肉毒是外毒素中毒，所以<strong>沒有肉眼與組織病變</strong>，確診靠驗血清（首選）、嗉囊或腸內容物中的毒素。'],
    links((W30, 'bot', '梭菌・肉毒中毒')))
fill += saq('填充 9', '雛白痢是家禽感染（　）（病原名）所造成的疾病。',
    '<em>Salmonella</em> Pullorum（<em>Salmonella enterica</em> serovar Pullorum）',
    ['雛白痢（Pullorum disease）：<em>S.</em> Pullorum，無運動性、宿主特異、經卵巢垂直傳播；幼雛白色下痢、死亡率可近 100%、多器官白色結節。',
     '對照：家禽傷寒（Fowl typhoid）是 <em>S.</em> Gallinarum，主要在成禽，肝腫大易碎、膽汁染色（青銅色）。兩者都靠種雞血清篩檢淘汰。'],
    links((W24, 'pullorum', '沙門氏菌・雛白痢')))

SECS.append(('wufill', '吳乃慧・填充題', '✏️', '吳乃慧老師（期末範圍）',
    '每格 1 分，共 18 分。全部是「一格一個名詞」，考病原學名、血清型、條件、缺乏的營養素。', '''
''' + info([('考試', '114 學年度國立臺灣大學獸醫專業學院獸醫學系禽病學期末考試題（吳乃慧老師授課部分）2025.12.16'),
            ('配分', '共 58 分，另有加分題 8 分；填充題每格 1 分、共 18 分'),
            ('答案', '原卷作答已塗白，以下答案依講義推得，非官方')]) + '''
      <h3>填充題（每格 1 分、共 18 分）<span class="lv lv-must">必考</span></h3>
''' + fill))

# ── 3 吳乃慧・選擇 ────────────────────────────────────────
mc = '      <h3>單選題（共 5 題、1 題 2 分、共 10 分）<span class="lv lv-must">必考</span></h3>\n'
mc += mcq('單選 1', '下列何種病原感染導致家禽小腸黏膜呈現 Turkish towel 外觀？',
    [('A', '<em>Clostridium perfringens</em>'), ('B', '<em>Salmonella</em> Gallinarum'), ('C', '<em>Escherichia coli</em>'), ('D', '<em>Eimeria necatrix</em>')], '(A)',
    [f'(A) 對：壞死性腸炎（Necrotic enteritis）的空腸、迴腸充氣易碎，黏膜覆蓋黏附性偽膜，外觀像毛巾（Turkish towel）（梭菌感染症 {P("梭菌感染症", 27)}）。',
     '(B) 錯：家禽傷寒（Fowl typhoid）的特徵病變在<strong>肝臟</strong>：腫大易碎、膽汁染色呈青銅色，加上貧血、雞冠肉垂蒼白，不是腸黏膜毛巾樣。',
     '(C) 錯：大腸桿菌症的典型病變是心包炎、肝包膜炎、氣囊炎（纖維素性滲出）與臍炎、輸卵管炎，講義沒有把 Turkish towel 列為它的病變。',
     '(D) 錯：<em>E. necatrix</em> 也在小腸中段，但病變是<strong>小腸中段膨大（ballooning）</strong>、漿膜可見白點與出血點（salt and pepper），黏液血便。這是本題最像的陷阱選項：球蟲是 NE 的誘因，但毛巾樣偽膜是梭菌造成的。'],
    links((W30, 'ne', '梭菌・壞死性腸炎'), (W32, 'cocsp', '球蟲七種比較')))
mc += mcq('單選 2', '雞球蟲常併發下列何種細菌而造成腸管壞死？',
    [('A', '<em>Staphylococcus</em>'), ('B', '<em>Pasteurella</em>'), ('C', '<em>Streptococcus</em>'), ('D', '<em>Clostridium</em>')], '(D)',
    [f'(D) 對：球蟲破壞腸黏膜、使腸內滲出蛋白增加，<em>C. perfringens</em> 大量增殖產毒 → 壞死性腸炎；講義把球蟲列為 NE 最重要的誘因（梭菌感染症 {P("梭菌感染症", 19)}）。潰瘍性腸炎（<em>C. colinum</em>）也常伴隨球蟲。',
     '(A) 錯：葡萄球菌從皮膚傷口、肚臍入侵，造成關節炎、骨髓炎、敗血症、皮膚炎，不造成腸管壞死。',
     '(B) 錯：<em>Pasteurella multocida</em> 是家禽霍亂，急性出血性敗血症或慢性肉垂、關節局部感染，與球蟲無關。',
     '(C) 錯：鏈球菌不是期末講義的主題，也沒有和球蟲併發腸壞死的關聯。'],
    links((W30, 'ne', '梭菌・壞死性腸炎'), (W32, 'coclesion', '球蟲病變與誘因')))
mc += mcq('單選 3', '最常與家禽黴漿菌產生複合感染，而造成心包炎、肝包膜炎和氣囊炎的是下列何種病原？',
    [('A', '<em>Clostridium perfringens</em>'), ('B', '<em>Escherichia coli</em>'), ('C', '<em>Riemerella anatipestifer</em>'), ('D', '<em>Staphylococcus gallinarum</em>')], '(B)',
    [f'(B) 對：MG（<em>Mycoplasma gallisepticum</em>）造成慢性呼吸器病（CRD），繼發 <em>E. coli</em> 就是<strong>複合型慢性呼吸器病（CCRD）</strong>，也就是氣囊病：纖維素性心包炎、肝包膜炎、氣囊炎。黴漿菌感染後 12–16 天雞對 <em>E. coli</em> 的易感性上升（大腸桿菌症 {P("大腸桿菌症", 23)}）。國考 111-2 #24 也考過。',
     '(A) 錯：<em>C. perfringens</em> 造成腸道病變（壞死性腸炎）與壞疽性皮膚炎，不造成漿膜炎。',
     '(C) 錯：RA 造成的也是纖維素性心包炎、肝包膜炎、氣囊炎，所以是陷阱；但它是<strong>4 週內幼鴨、幼鵝</strong>的病（傳染性漿膜炎），講義沒有說它和雞的黴漿菌複合感染。',
     '(D) 錯：葡萄球菌在雞主要造成關節炎、骨髓炎、皮膚炎、敗血症；<em>S. gallinarum</em> 不是講義列的主要病原（講義主角是 <em>S. aureus</em>）。'],
    links((W29, 'systemic', '大腸桿菌症・全身型'), (W31, 'mg', '黴漿菌症・MG'), (W27, 'abstract', '傳染性漿膜炎')))
mc += mcq('單選 4', '下列關於 <em>Mycoplasma synoviae</em> infection 的敘述何者<strong>錯誤</strong>？',
    [('A', '病原菌之菌落呈煎蛋樣（fried egg）'), ('B', '造成禽類呼吸道症狀'), ('C', '造成禽類滑膜炎及腱鞘炎'), ('D', '不會影響產蛋')], '(D)',
    [f'(D) 錯誤（本題答案）：MS 會造成<strong>輕微產蛋下降</strong>、常見於冬季（黴漿菌症 {P("黴漿菌症", 53)}），也會造成<strong>蛋殼尖端異常</strong>（eggshell apex abnormalities, EAA）（{P("黴漿菌症", 70)}）。',
     f'(A) 正確：黴漿菌沒有細胞壁，在培養基上長成中央長入瓊脂、周圍扁平的煎蛋樣菌落（{P("黴漿菌症", 4)}）。',
     f'(B) 正確：MS 常是亞臨床的上呼吸道感染，經呼吸道感染時可有輕微囉音，合併 ND／IB 造成氣囊病（{P("黴漿菌症", 52)}）。',
     f'(C) 正確：MS 的代表病是傳染性滑膜炎，主要在跗關節與足墊，灰黃色黏稠滲出（{P("黴漿菌症", 52)}）。'],
    links((W31, 'ms', '黴漿菌症・MS'), (W31, 'general', '黴漿菌總論')))
mc += mcq('單選 5', '下列關於 Colibacillosis 的敘述何者<strong>正確</strong>？',
    [('A', 'avian pathogenic <em>Escherichia coli</em>（APEC）會引起人類嚴重的疾病'), ('B', '主要以 O 及 F antigen 區分 <em>E. coli</em> 血清型'), ('C', '只可能為二次性（繼發性）感染'), ('D', '引起 Hjarre\'s Disease')], '(D)',
    [f'(D) 對：Hjarre\'s disease 就是<strong>大腸桿菌肉芽腫</strong>（coligranuloma），屬全身型大腸桿菌症（大腸桿菌症 {P("大腸桿菌症", 24)}）。',
     f'(A) 錯：多數 APEC 只對鳥類致病，對人與其他動物風險低；要注意的是禽產品可能帶有產志賀毒素大腸桿菌（STEC，例如 O157:H7）（{P("大腸桿菌症", 3)}）。',
     f'(B) 錯：Kauffmann 系統有 O（菌體）、K（莢膜）、H（鞭毛）、F（線毛）四種抗原，但<strong>多數分型只測 O 與 H</strong>（例 O157:H7）（{P("大腸桿菌症", 9)}–10）。',
     f'(C) 錯：以前認為只是繼發（病毒感染、緊迫、氨氣之後），現在認為 APEC 也可以<strong>原發</strong>（{P("大腸桿菌症", 3)}）。'],
    links((W29, 'etiology', '大腸桿菌症・病原與血清型'), (W29, 'systemic', '全身型')))

mc += '      <h3>多選題（共 3 題、1 題 4 分、共 12 分）<span class="lv lv-must">必考</span></h3>\n'
mc += mcq('多選 1', '下列關於黃麴毒素中毒的描述，何者<strong>錯誤</strong>？',
    [('A', 'B1 的毒性最強'), ('B', '主要導致腎臟病變'), ('C', '黃麴毒素的原形會對動物造成極大危害'), ('D', '無特定解毒劑或治療方式')], '(B)(C)',
    [f'(B) 錯誤：黃麴毒素主要傷<strong>肝臟</strong>：肝蒼白腫大、變黃或黃綠、後期萎縮；鏡下脂肪變性、膽管增生。腎臟也會蒼白腫大，但不是「主要」（非傳染性疾病 {P("非傳染性疾病", 5)}）。',
     '(C) 錯誤：黃麴毒素<strong>原形無害</strong>，要經肝臟代謝（活化）後的產物才有毒，所以肝臟首當其衝。',
     '(A) 正確：B1 的毒性與致癌性最強。',
     '(D) 正確：沒有解毒劑，處置是盡快移除汙染飼料；因為會免疫抑制，要重新評估疫苗計畫。'],
    links((W14, 'afla', '非傳染性疾病・黃麴毒素'), (W14, 'aflales', '黃麴毒素病變')), kind='多選題')
mc += mcq('多選 2', '下列哪些細菌<strong>無法</strong>在 MacConkey\'s agar 生長？',
    [('A', '<em>Clostridium perfringens</em>'), ('B', '<em>Escherichia coli</em>'), ('C', '<em>Riemerella anatipestifer</em>'), ('D', '<em>Salmonella</em> Pullorum'), ('E', '<em>Pasteurella multocida</em>')], '(A)(C)(E)',
    ['先記原則：MacConkey 是給<strong>腸內菌（革蘭氏陰性、好氧或兼性厭氧）</strong>用的選擇性培養基，膽鹽與結晶紫抑制革蘭氏陽性菌與非腸道菌。',
     '(A) 不長：<em>C. perfringens</em> 是革蘭氏陽性、<strong>厭氧</strong>菌，在一般好氧培養的 MacConkey 上不會長（推測：講義梭菌章沒有直接寫 MacConkey，這是依革蘭氏陽性＋厭氧兩點推出）。',
     f'(C) 不長：RA 喜 CO2，MacConkey 不生長（傳染性漿膜炎 {P("傳染性漿膜炎", 24)}）。',
     f'(E) 不長：<em>P. multocida</em> 不是腸內菌，血液瓊脂可長、MacConkey 不長（家禽霍亂 {P("家禽霍亂", 35)}）。',
     f'(B) 會長：<em>E. coli</em> 發酵乳糖 → <strong>粉紅色</strong>菌落（大腸桿菌症 {P("大腸桿菌症", 6)}）。',
     f'(D) 會長：沙門氏菌不發酵乳糖 → <strong>無色</strong>菌落；<em>S.</em> Pullorum 菌落比其他沙門氏菌小（沙門氏菌 {P("沙門氏菌感染症", 37)}）。'],
    links((W27, 'dx', '傳染性漿膜炎・診斷'), (W26, 'dx', '家禽霍亂・診斷'), (W24, 'dx', '沙門氏菌・培養基')), kind='多選題')
mc += mcq('多選 3', '下列何種疾病於秋冬發生的機率高於夏天？',
    [('A', 'Aspergillosis'), ('B', '<em>Mycoplasma synoviae</em> infection'), ('C', 'Leucocytozoonosis'), ('D', 'Infectious coryza'), ('E', 'chronic respiratory disease')], '(B)(D)(E)（擬答；A 不確定）',
    [f'(B) 選：MS 的輕微產蛋下降「常見於冬季」（黴漿菌症 {P("黴漿菌症", 53)}）。',
     f'(D) 選：傳染性鼻炎「秋冬為好發季節」（傳染性鼻炎 {P("傳染性鼻炎", 9)}）。',
     f'(E) 選：CRD（MG 造成的慢性呼吸器病）「冬天通常較嚴重、病程較長」（黴漿菌症 {P("黴漿菌症", 16)}）；冬天門窗關緊、通風差、氨氣高，呼吸道病都會加重。',
     f'(C) 不選：白冠病（住血原蟲症）要靠吸血昆蟲（庫蠓、蚋）傳播，台灣<strong>春末夏初至秋季</strong>流行，是夏季病（原蟲感染症 {P("原蟲感染症", 63)}）。',
     f'(A) <strong>不確定</strong>：麴菌病講義只寫「墊料潮濕、通風不良時好發」「好發季節墊料先用 nystatin 和硫酸銅處理」，<strong>沒有寫是哪個季節</strong>（黴菌感染症 {P("黴菌感染症", 28)}）。台灣夏季高溫潮濕黴菌易長，冬季則門窗緊閉、墊料不易乾，兩邊都說得通；本頁擬答不選 A，作答時以老師上課說法為準。'],
    links((W31, 'ms', '黴漿菌症・MS'), (W28, 'host', '傳染性鼻炎・傳播'), (W32, 'leuco', '白冠病・流行'), (W13, 'aspcontrol', '麴菌病・防治')), kind='多選題')

SECS.append(('wumcq', '吳乃慧・選擇題', '☑️', '吳乃慧老師（期末範圍）',
    '單選 5 題（每題 2 分）＋多選 3 題（每題 4 分），共 22 分。多選題每個選項都要判斷，詳解逐項說明。', mc))

# ── 4 吳乃慧・問答與加分 ────────────────────────────────────
es = '      <h3>問答題（共 18 分）<span class="lv lv-must">必考</span></h3>\n'
es += saq('問答 1', '請說明不建議使用抗生素治療 salmonellosis 的原因（6 分）。', '',
    ['<strong>擬答（三個原因，各 2 分）</strong>：',
     '① <strong>菌躲在細胞內</strong>：沙門氏菌是細胞內寄生菌，躲在腸上皮細胞與巨噬細胞內，抗生素不容易進去，殺不乾淨。',
     '② <strong>用藥後仍會排菌</strong>：症狀改善但雞變成帶菌者，持續排菌、甚至經卵巢垂直傳播（雛白痢、家禽傷寒），反而讓帶原雞留在群中。',
     '③ <strong>破壞腸道正常菌叢</strong>：抗生素殺死腸內益生菌，失去競爭排除（competitive exclusion），反而提高雞對沙門氏菌的易感性；另外也有抗藥性與殘留的問題（補充）。',
     f'<strong>那要怎麼控制</strong>：<em>Salmonella</em>-free 種雞、血清學篩檢（全血凝集、血清平板凝集→試管凝集確認）淘汰帶菌雞、生物安全、種蛋消毒（沙門氏菌 {P("沙門氏菌感染症", 52)}）。寫出控制方法可以讓答案更完整。'],
    links((W24, 'control', '沙門氏菌・控制')), kind='手寫（問答）')
es += saq('問答 2', '請寫出造成黑頭病疾病傳播必要的中間宿主（2 分）及說明黑頭病的傳播及致病機轉（6 分）。',
    '中間宿主：盲腸蟲（<em>Heterakis gallinarum</em>）',
    ['黑頭病（Histomoniasis, blackhead）的病原是組織滴蟲（<em>Histomonas meleagridis</em>）。',
     '<strong>傳播</strong>：',
     '① 組織滴蟲被盲腸蟲吃下 → 進入盲腸蟲的卵巢 → 被包進<strong>盲腸蟲卵</strong>內。',
     '② 盲腸蟲卵隨雞糞排到墊料；<strong>蚯蚓</strong>吃進蟲卵，使蟲卵更集中（蚯蚓是運輸宿主）。',
     '③ 雞（或火雞）吃進盲腸蟲卵或蚯蚓；<strong>蟲卵保護組織滴蟲不被肌胃破壞</strong>。',
     '④ 組織滴蟲在體外只能存活幾分鐘，但在盲腸蟲卵或蚯蚓體內可存活數月到數年，所以<strong>沒有盲腸蟲就很難傳播</strong>。',
     '<strong>致病</strong>：',
     '① 盲腸蟲卵在胃中孵化，幼蟲到盲腸；組織滴蟲游離出來，侵入<strong>盲腸黏膜</strong>後失去鞭毛、在細胞中增殖 → 盲腸壁增厚、乾酪樣栓子。',
     '② 經<strong>門脈血流到肝臟</strong>繼續增殖、造成細胞壞死 → 肝臟表面<strong>菊花狀（同心圓）壞死灶</strong>。',
     '③ 感染後 7–11 天發病；硫磺色（黃色）下痢；火雞死亡率高、雞較輕（推測：講義強調火雞損失嚴重）。',
     f'依據：原蟲感染症 {P("原蟲感染症", 40)}–49。注意國考陷阱：盲腸蟲<strong>不是</strong>黑頭病的病原，只是攜帶者。'],
    links((W32, 'bh', '黑頭病・傳播'), (W32, 'bhlesion', '黑頭病・病變')), kind='手寫（問答）')
es += saq('問答 3', '請簡單說明 Fowl Cholera 的傳播機制（Transmission）（4 分）。', '',
    ['<strong>擬答</strong>：',
     '① <strong>傳染源</strong>：慢性感染禽與無症狀帶原禽，細菌存在帶原禽的<strong>鼻腔</strong>（上呼吸道）。',
     '② <strong>傳播途徑</strong>：口、鼻、結膜分泌物汙染飼料與飲水 → 經口、鼻、眼黏膜感染；也經呼吸道分泌物（飛沫）傳播；病死禽屍體被同伴啄食。',
     '③ <strong>不經糞便</strong>：<em>P. multocida</em> 無法在消化道增殖，所以很少從糞便排出。',
     f'④ <strong>台灣的情況</strong>：以鴨最常爆發，雞散發；土雞運動場容易累積細菌而爆發（家禽霍亂 {P("家禽霍亂", 14)}）。野鳥、鼠類也可能把細菌帶進場（補充）。'],
    links((W26, 'trans', '家禽霍亂・傳播'), (W26, 'host', '宿主')), kind='手寫（問答）')
es += '      <h3>加分題（共 8 分）<span class="lv lv-skim">看過</span></h3>\n'
es += saq('加分 1', '洗選蛋都有二行的雞蛋溯源編碼，有一顆蛋標示為<br><code>V57118</code><br><code>250923C</code><br>第一行的前 3 碼 V57 是代表蛋雞場，請問其後三碼 118 是代表（　），第二行的第 7 碼 C 是代表（　）。（4 分）',
    '118＝<strong>洗選廠編號</strong>；C＝<strong>格子籠飼</strong>（cage）',
    [f'兩行編碼（家禽生產 {P("家禽生產", 63)}）：第一行＝原料蛋來源畜牧場編號（V57）＋洗選廠編號（118）；第二行＝包裝日期（250923＝2025/09/23）＋生產方式代號。',
     f'第 7 碼生產方式：<strong>O 有機</strong>（organic）、<strong>F 放牧</strong>（free range）、<strong>B 平飼</strong>（barn）、<strong>E 豐富籠飼</strong>（enriched cage）、<strong>C 格子籠飼</strong>（conventional cage）（{P("家禽生產", 62)}–63）。原卷附一張蛋殼照片，本頁改用文字表示編碼。'],
    links((W15, 'hatchery', '家禽生產・雞蛋溯源編碼')), kind='加分（填充）')
es += saq('加分 2', '請寫下關於禽病課的回饋或建議（如：想聽業師分享哪方面的主題）（4 分）。', '',
    ['開放題，沒有標準答案。'], '', kind='加分（開放）')

SECS.append(('wuessay', '吳乃慧・問答與加分題', '📝', '吳乃慧老師（期末範圍）',
    '問答 3 題共 18 分，加分題 2 題共 8 分。問答題都要講出因果，條列寫最好拿分。', es))

# ── 5 陳慧文 ─────────────────────────────────────────────
ch = info([('考試', '禽病學　期末考　陳慧文老師部分（12/16/2025）'),
           ('配分', '第 1、2 大題各 4 小題、每小題 4%；第 3、4 題各 5%；共 42%'),
           ('範圍', '<strong>期中講義第 1–5 份</strong>（禽流感、新城病、傳染性支氣管炎、傳染性喉頭氣管炎、寵物鳥病毒病）'),
           ('答案', '原卷作答已塗白，以下擬答依講義整理，非官方')]) + '\n'
ch += '      <div class="alert alert-warn"><div class="alert-label">注意</div><p>陳老師的期末題考的是<strong>期中範圍</strong>。期末複習時不要只看第 13 份以後的講義，第 1–5 份的機轉與防疫題要再寫一次。</p></div>\n'
ch += '      <h3>1. 有關新城病（ND）與禽流感（AI），請回答下列問題<span class="lv lv-must">必考</span></h3>\n'
ch += saq('1a', '請說明 NDV 的 F<sub>0</sub> 蛋白切割位序列中有「多個鹼性胺基酸」在病毒毒力上的意義。（4%）', '',
    ['NDV 的融合蛋白前驅物 F<sub>0</sub> 必須被宿主蛋白酶切成 F<sub>1</sub>＋F<sub>2</sub>，病毒才有感染力。',
     '① 切位有<strong>多個鹼性胺基酸</strong>（R、K；113–116 位 ≥ 3 個，且 117 位為 F）→ 可被<strong>全身細胞都有的蛋白酶</strong>（如 furin）切開 → 病毒在全身各組織增殖 → 病毒血症、全身感染 → <strong>強毒</strong>（velogenic）。',
     '② 只有單一鹼性胺基酸 → 只能被 <strong>trypsin 類</strong>蛋白酶切開；這類酶只存在<strong>呼吸道與消化道上皮</strong> → 病毒侷限在這兩處 → <strong>弱毒</strong>（lentogenic），所以弱毒株可以做疫苗。',
     f'延伸：這是 WOAH 定義 ND 的分子標準之一（另一個是 ICPI ≥ 0.7）（新城病 {P("新城病", 9)}–13）。'],
    links((W02, 'pathogenesis', '新城病・F 蛋白切位與毒力')), kind='問答')
ch += saq('1b', '承上題，AIV 又是如何定義其病毒之高病原性或低病原性？（4%）', '',
    ['符合下列<strong>任一項</strong>即為高病原性禽流感（HPAI），否則為低病原性（LPAI）：',
     '① <strong>IVPI ≥ 1.2</strong>（靜脈內接種 6 週齡雞 10 隻，觀察 10 天計分）。',
     '② 4–8 週齡雞 8 隻靜脈接種，<strong>10 天內死亡 ≥ 6 隻（≥ 75%）</strong>。',
     '③ H5 或 H7 亞型：雖然動物試驗不符合上述標準，但 <strong>HA<sub>0</sub> 切位序列</strong>有多個鹼性胺基酸、與已知 HPAI 相似 → 也算 HPAI。',
     f'和 ND 同一套邏輯：切位鹼性胺基酸多 → 全身蛋白酶都能切 → 全身感染（禽流感 {P("禽流感", 27)}–31）。另外 H5、H7 的 LPAI 也要通報，因為可能突變成 HPAI。'],
    links((W01, 'pathogenicity', '禽流感・病原性'), (W01, 'diagnosis', '診斷')), kind='問答')
ch += saq('1c', '針對 AI，目前台灣如何防疫？（4%）', '',
    ['① <strong>通報、撲殺、清消</strong>：HPAI 確診場全場撲殺、清潔消毒，周邊移動管制。',
     '② <strong>禽場生物安全</strong>：防鳥網（隔絕野鳥、候鳥）、人車進出消毒、不混養水禽與雞。',
     '③ <strong>監測</strong>：主動監測（禽場、野鳥、候鳥定期採樣）＋被動監測（異常死亡通報）。',
     f'④ <strong>疫苗只是補充工具</strong>：不能取代撲殺與監測；使用時要搭配監測（例如能區分感染與免疫動物的策略），避免疫苗掩蓋感染（禽流感 {P("禽流感", 46)}–60）。'],
    links((W01, 'control', '禽流感・防疫'), (W01, 'vaccine', '疫苗')), kind='問答')
ch += saq('1d', '針對 ND，目前台灣如何防疫？（4%）', '',
    ['① <strong>法規</strong>：ND 是台灣<strong>甲類動物傳染病</strong>、WOAH 法定通報疾病；發生要通報、撲殺、清消。',
     '② <strong>疫苗為主</strong>：幾乎每隻商用雞都接種。弱毒活毒疫苗（B1、La Sota、Clone 30）<strong>點眼</strong>或噴霧、飲水；種雞與蛋雞在開產前加打<strong>油質死毒疫苗</strong>（先活後死），維持高而持久的抗體。',
     '③ <strong>監測</strong>：用 <strong>HI</strong> 監測雞群抗體力價，評估疫苗效果與決定補強時機。',
     f'④ 生物安全：防野鳥、人車消毒（新城病 {P("新城病", 14)}–15、{P("新城病", 24)}–44）。'],
    links((W02, 'epidemiology', '新城病・流行病學'), (W02, 'vaccine', '疫苗')), kind='問答')
ch += '      <h3>2. 有關傳染性支氣管炎（IB）與傳染性喉頭氣管炎（ILT），請回答下列問題<span class="lv lv-must">必考</span></h3>\n'
ch += saq('2a', '請說明發生 IB 在蛋雞與種雞產業的衝擊。（4%）', '',
    ['① <strong>產蛋下降</strong>：可達 50%，6–8 週後才回升，但多數無法回復到原本水準。',
     '② <strong>蛋品質變差</strong>：蛋殼薄、軟殼、畸形、粗糙；蛋白水樣稀薄。',
     '③ <strong>種雞</strong>：受精蛋品質差、<strong>孵化率下降</strong>。',
     f'④ <strong>False layer</strong>：1 日齡（雛雞期）感染 → 輸卵管永久受損（囊腫、發育不全），長大後有排卵卻不產蛋，看起來像產蛋雞但沒有產量（傳染性支氣管炎 {P("傳染性支氣管炎", 8)}–14）。'],
    links((W03, 'clinical', '傳染性支氣管炎・臨床'), (W03, 'lesions', '病變')), kind='問答')
ch += saq('2b', '請說明相較於發生急性感染為主的 IB，ILT 有什麼特殊的感染機制加重了疾病防疫之複雜性？（4%）', '',
    ['① <strong>潛伏感染（latency）</strong>：ILTV 是疱疹病毒，康復雞（包括打過活毒疫苗的雞）會把病毒潛伏在<strong>三叉神經節</strong>，可長達 15 個月。',
     '② <strong>緊迫再活化</strong>：移舍、開產、混群等緊迫時病毒再活化，<strong>間歇性排毒</strong>，帶毒雞看起來健康，卻成為日後的感染源。',
     f'③ 所以雞場一旦有 ILT 就很難清除：不能靠「發病雞淘汰」解決；疫苗株也會潛伏、甚至回毒（傳染性喉頭氣管炎 {P("傳染性喉頭氣管炎", 5)}–6、{P("傳染性喉頭氣管炎", 17)}–18）。',
     '對照 IB：IBV 是冠狀病毒，以急性感染為主，沒有這種神經節潛伏。期中考古 2016、2022 也考過「哪個病會潛伏帶毒」。'],
    links((W04, 'latency', '傳染性喉頭氣管炎・潛伏感染')), kind='問答')
ch += saq('2c', '請說明雞隻感染 IBV 導致腎臟尿酸鹽沉積（urate deposition）的病生理機制。（4%）', '',
    ['① 腎病原型 IBV 感染<strong>腎小管上皮</strong>，上皮的<strong>微絨毛消失</strong>、細胞變性壞死。',
     '② 腎小管的<strong>重吸收與分泌功能變差</strong> → 多尿、電解質流失 → 酸血症、脫水。',
     '③ 脫水加上腎小管功能受損 → 尿酸排不出去，<strong>腎小管擴張、尿酸鹽堆積</strong>（腎臟腫大蒼白、花斑狀），並有<strong>間質性腎炎</strong>；嚴重時輸尿管也塞滿尿酸鹽。',
     f'依據：傳染性支氣管炎 {P("傳染性支氣管炎", 13)}。鑑別時要和其他造成腎尿酸鹽沉積的原因（脫水、高鈣、禽流感）區分。'],
    links((W03, 'lesions', '傳染性支氣管炎・病變'), (W03, 'pathotype', '病原型')), kind='問答')
ch += saq('2d', '請說明用雞胚胎分離 IB 或 ILT 病毒時，在接種位置或方法上的差異。（4%）', '',
    ['<table style="width:100%"><tr><th></th><th>IB</th><th>ILT</th></tr><tr><td>雞胚</td><td>9–11 日齡 SPF 雞胚</td><td>9–11 日齡雞胚</td></tr><tr><td>接種位置</td><td><strong>尿囊腔</strong>（allantoic cavity）</td><td><strong>絨毛尿囊膜</strong>（chorioallantoic membrane, CAM）</td></tr><tr><td>陽性判讀</td><td>胚胎<strong>矮小、捲曲</strong>（dwarfing、curling），常需盲繼代數次</td><td>CAM 上出現<strong>白色斑塊</strong>（plaque／pock），可見核內包涵體</td></tr></table>',
     '記法：IB 從呼吸道、腎增殖，放尿囊腔看胚胎發育；ILT 是疱疹病毒，在膜上長斑塊。'],
    links((W03, 'diagnosis', '傳染性支氣管炎・診斷'), (W04, 'diagnosis', '傳染性喉頭氣管炎・診斷')), kind='問答')
ch += '      <h3>3–4. 寵物鳥病毒病<span class="lv lv-must">必考</span></h3>\n'
ch += saq('3', '請說明鸚鵡玻那病毒（parrot bornavirus）在鸚鵡發病之特徵以及如何預防？（5%）', '',
    ['<strong>特徵</strong>：',
     '① 病毒<strong>高度親神經</strong>，造成各臟器神經節的淋巴球浸潤（神經節神經炎），臨床稱<strong>腺胃擴張症</strong>（Proventricular dilatation disease, PDD）。',
     '② <strong>消化道</strong>：腺胃與肌胃擴張、糞便有未消化的食物（種子）、逆流嘔吐、消瘦；X 光<strong>腺胃／龍骨比 ＞ 0.48</strong>（正常 ＜ 0.48）。',
     '③ <strong>神經症狀</strong>（約 66%）：運動失調、行為異常、眼盲、昏厥、猝死。',
     '④ 病毒會<strong>持續感染、潛伏帶毒</strong>，從無症狀到高死亡率變異大；台灣盛行率高。',
     '<strong>預防</strong>：',
     '① <strong>沒有疫苗</strong>、沒有抗病毒藥；抗體似乎無法清除病毒。',
     '② 檢疫（新鳥引進先隔離，泄殖腔拭子 RT-PCR）、消毒、陽性鳥隔離。',
     f'③ 發病鳥支持療法：輸液、少量多餐、減少緊迫；<span class="tag">補充</span> 文獻常用 COX-2 抑制劑（celecoxib）減輕神經節發炎（講義未寫，非講義內容）（寵物鳥病毒病 {P("寵物鳥病毒病", 4)}–20）。'],
    links((W05, 'pdd', '寵物鳥病毒病・PDD')), kind='問答')
ch += saq('4', '請說明鳥感染多瘤病毒（polyomavirus）之特徵性肉眼病變與顯微病變為何？（5%）', '',
    ['<strong>肉眼病變</strong>：',
     '① <strong>心、肝、脾腫大</strong>。',
     '② <strong>出血</strong>：點狀出血、皮下出血、羽毛毛囊出血。',
     '③ 心包積水、腹水；肌肉蒼白。',
     '④ 存活幼鳥：主翼羽與尾羽發育不良（French molt）。',
     '<strong>顯微病變</strong>：',
     '① 肝、脾、腎<strong>壞死</strong>。',
     f'② <strong>嗜鹼性核內包涵體</strong>：脾、腎繫膜細胞、肝 Kupffer 細胞；虎皮鸚鵡常見於毛囊與生長中的羽毛（寵物鳥病毒病 {P("寵物鳥病毒病", 21)}–32）。',
     '對照：PBFD 是<strong>細胞質內</strong>嗜鹼性包涵體；痘病毒是細胞質內 Bollinger bodies。'],
    links((W05, 'polyoma', '寵物鳥病毒病・多瘤病毒'), (W05, 'compare', '四病比較')), kind='問答')

SECS.append(('chen', '陳慧文・問答（期中範圍）', '🧾', '陳慧文老師（期中範圍）',
    '4 大題、10 小題，共 42%。全部手寫問答，範圍是期中第 1–5 份講義。', ch))

# ── 王金和 歷屆考古 ─────────────────────────────────────
PDFN = {'生產': '家禽生產', '免疫': '禽類免疫系統', '疫苗': '疫苗與疫苗接種'}


def wtext(t):
    return re.sub(r'\{P:(生產|免疫|疫苗):(\d+)\}', lambda m: P(PDFN[m[1]], int(m[2])), t)


def wcard(x):
    choice = x['k'] in ('單選', '多選', '是非', '二選一')
    lab = {'單選': '單選題', '多選': '多選題', '是非': '是非題', '二選一': '二選一'}.get(x['k'], '手寫（' + x['k'] + '）')
    typ = 'quiz-type-mcq' if choice else 'quiz-type-saq'
    opts = ('<ul class="quiz-options">' + ''.join('<li>(%s) %s</li>' % (k, v) for k, v in x['o']) + '</ul>') if x['o'] else ''
    ans = x['a'] if (not x['o'] or len(x['a']) > 2) else '(%s)' % x['a']
    ex = ''.join('<p class="quiz-explain">%s</p>' % wtext(w) for w in x['why'])
    warn = ('<div class="alert alert-warn"><div class="alert-label">注意</div><p>%s</p></div>' % x['warn']) if x['warn'] else ''
    lk = ('<p class="quiz-explain" style="margin-top:.4rem;">對應筆記：' + '、'.join(W(a, b, c) for a, b, c in x['lk']) + '</p>') if x['lk'] else ''
    return ('      <div class="quiz-item"><span class="quiz-type %s">%s</span> <span class="tag">%s</span>\n'
            '        <div class="quiz-q"><strong>王 %s</strong>　%s</div>\n'
            '        %s\n'
            '        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：%s</div>%s%s%s</details>\n'
            '      </div>\n') % (typ, lab, x['src'], x['n'], x['q'], opts, ans, ex, warn, lk)


def wblock(part):
    out, g = '', None
    for x in WQ:
        if x['part'] != part:
            continue
        if x['group'] != g:
            g = x['group']
            lv = '<span class="lv lv-must">必考</span>' if part == 1 else '<span class="lv lv-skim">看過</span>'
            out += '      <h3>%s%s</h3>\n' % (g, lv)
        out += wcard(x)
    return out


wang_head = info([('來源', '學長姐整理的王金和老師歷屆考古（原檔「王.pdf」13 頁）：111 期末、108 期中（卷上標「王金和老師授課部分」）、109 期中（「王金和部分」）、2011 期末、2016 課堂投影片、題庫'),
                  ('答案', '原卷答案多是學生手寫，不是官方答案；已逐題對過本學期四份講義（頁碼＝講義投影片編號）與三段上課錄音'),
                  ('老師的考試提示', '<strong>① 是非題考古　② 雞蛋的號碼和字母代表什麼　③ live and killed vaccine</strong>（對應本節王 1–7、王 24、王 38）')]) + '\n'
wang_head += '      <h3>重複考最多次的題目<span class="lv lv-must">必考</span></h3>\n' + table(['次數', '題目'], REPEAT) + '\n'
SECS.append(('wang', '王金和・確定範圍', '🐣', '王金和老師（期末範圍：第 15–18 份）',
             '歷屆考古中確定在本學期四份講義範圍內的 38 題，依講義章節排列，重複題已合併；每題附對錯理由與講義頁碼。', wang_head + wblock(1)))
SECS.append(('wang2', '王金和・可能範圍', '🔍', '王金和老師（期末範圍：第 15–18 份）',
             '20 題：王老師以前考過但這次四份講義沒有的（108 期中），以及不確定出題老師、但觀念與講義部分相關的題目。講義以外的內容標「補充」。',
             '      <div class="alert alert-info"><div class="alert-label">資訊</div><p>' + UNCOLLECTED + '</p></div>\n' + wblock(2)))

# ── 6 考點分析 ───────────────────────────────────────────
rows = [
    ['原蟲感染症（第 32 份）', '填充 1、3；單選 2（球蟲＋梭菌）；多選 3C；問答 2（黑頭病）', '球蟲芽孢化條件、<em>E. tenella</em>、黑頭病傳播鏈、白冠病季節', W(W32, 'abstract', '第 32 份')],
    ['梭菌感染症（第 30 份）', '填充 7、8；單選 1、2；多選 2A', 'NE／UE 病原、肉毒 C 型、Turkish towel、球蟲誘因', W(W30, 'abstract', '第 30 份')],
    ['非傳染性疾病（第 14 份）', '填充 4、5；多選 1', '白肌病（E、Se）、佝僂病（D3、Ca、P）、黃麴毒素', W(W14, 'abstract', '第 14 份')],
    ['家禽霍亂（第 26 份）', '填充 2；多選 2E；問答 3', '台灣 1:A、MacConkey 不長、傳播（鼻腔、不經糞便）', W(W26, 'abstract', '第 26 份')],
    ['沙門氏菌（第 24 份）', '填充 9；單選 1B；多選 2D；問答 1', '雛白痢病原、MacConkey 無色、不用抗生素的理由', W(W24, 'abstract', '第 24 份')],
    ['大腸桿菌症（第 29 份）', '單選 3、5；多選 2B', 'CCRD、APEC 原發、O／H 分型、Hjarre\'s', W(W29, 'abstract', '第 29 份')],
    ['黴漿菌症（第 31 份）', '單選 4；多選 3B、3E', 'MS 影響產蛋、煎蛋菌落、冬季', W(W31, 'abstract', '第 31 份')],
    ['傳染性鼻炎（第 28 份）', '填充 6；多選 3D', '唯一宿主＝雞、衛星現象、秋冬', W(W28, 'abstract', '第 28 份')],
    ['傳染性漿膜炎（第 27 份）', '單選 3C（陷阱）；多選 2C', 'MacConkey 不長', W(W27, 'abstract', '第 27 份')],
    ['黴菌感染症（第 13 份）', '多選 3A', '季節（講義沒寫）', W(W13, 'abstract', '第 13 份')],
    ['家禽生產（第 15 份）', '加分 1', '雞蛋溯源碼', W(W15, 'hatchery', '第 15 份')],
    ['家禽生產（第 15 份，王金和）', '王 1–25', 'A／B／C／D 系、褐殼蛋、生長激素、ZZ／ZW、白肉種雞平飼、遺傳率、FCR 1.5、雞胸肉脂肪 1.3%、菁山母雛金褐速羽、孵化流程 21 天、溯源碼、鐵架分飼', W(W15, 'abstract', '第 15 份')],
    ['禽類免疫系統（第 16 份，王金和）', '王 26–29', '胸腺在頸部、點眼 → 哈氏腺、IgG 經蛋黃、母源抗體 3–4 週消失', W('week16_禽類免疫系統', 'abstract', '第 16 份')],
    ['疫苗與接種（第 17 份，王金和）', '王 30–38', 'MD 無水平傳播、母源抗體干擾 IBD 最大 ILT 最小、點眼最好、晚上噴霧、禽痘翼膜與 take、Live／Killed', W('week17_疫苗與疫苗接種', 'abstract', '第 17 份')],
    ['雞血清抗體力價判讀（第 18 份，王金和）', '（歷屆沒考過）', '樣本數、CV 爭議、VI、抗體能不能診斷、樓上樓下 IBD 案例', W('week18_雞血清抗體力價判讀', 'abstract', '第 18 份')],
    ['期中第 1–5 份（陳老師）', '1a–d、2a–d、3、4', '切位與毒力、HPAI 定義、AI／ND 防疫、IB 衝擊、ILT 潛伏、IBV 腎病變、雞胚接種、PDD、多瘤', W(W01, 'abstract', '第 1–5 份')],
]
an = '      <h3>每題對到哪份講義<span class="lv lv-must">必考</span></h3>\n' + table(['講義', '考到的題目', '考點', '筆記'], rows)
an += '''
      <h3>吳乃慧老師的出題偏好（推測）<span class="lv lv-know">理解</span></h3>
      <ol>
        <li><strong>病原名寫得出學名</strong>：NE／UE、雛白痢、最常見球蟲，都要寫拉丁學名，拼字要練。</li>
        <li><strong>「台灣」「最常見」「唯一」</strong>：台灣主要血清型、台灣最常見的球蟲、唯一自然宿主。讀講義看到這些字就畫起來。</li>
        <li><strong>培養特性</strong>：MacConkey 長不長、衛星現象、煎蛋樣菌落。建議把期末十種細菌的「革蘭氏、需氧、MacConkey、特殊需求」做成一張表（見 <a href="期末專題.html">期末專題</a>的細菌三特徵與鑑定試驗）。</li>
        <li><strong>好發季節</strong>：秋冬（鼻炎、MG／MS）vs 夏季（白冠病、肉毒溫暖月份）。</li>
        <li><strong>看病變認病原</strong>：Turkish towel、肝菊花狀壞死、青銅色肝、心包炎＋肝包膜炎＋氣囊炎。</li>
        <li><strong>問答考「為什麼」與「怎麼傳」</strong>：不用抗生素的理由、黑頭病傳播鏈、霍亂傳播。期末其他病的傳播（葡萄球菌入侵誘因、白冠病病媒）也可能這樣考。</li>
        <li><strong>加分題考家禽生產的生活題</strong>（雞蛋溯源碼）。</li>
      </ol>
      <h3>王金和老師的出題偏好（依歷屆考古）<span class="lv lv-know">理解</span></h3>
      <ol>
        <li><strong>是非題陷阱在「一半對一半錯」</strong>：A／B 系都是公的、褐殼蛋都是土雞蛋、ZZ 是母雞、白肉種雞籠飼、菜鴨肉用、鵪鶉是公告家禽。讀講義時把這幾句的<strong>正確版本</strong>背起來。</li>
        <li><strong>同一題換句話說</strong>：生長激素是非題 109、111 敘述相反；母源抗體影響「最大」「最小」連著出；菁山母雛兩題選項順序不同。</li>
        <li><strong>數字題</strong>：FCR 1.5、雞胸肉脂肪 1.3%、年屠宰 3.35 億隻、39 對染色體、孵化 21 天。</li>
        <li><strong>疫苗必考</strong>：MD 無水平傳播、IBD 受母源抗體影響最大、點眼最好、Live vs Killed 特性。</li>
        <li><strong>血清判讀歷屆沒考過</strong>，但本學期有講義與錄音（CV 爭議、VI 寫反、抗體能不能診斷），可能是新題來源（推測）。</li>
      </ol>
      <h3>陳慧文老師的出題偏好（推測）<span class="lv lv-know">理解</span></h3>
      <ol>
        <li>每個病都問<strong>機轉</strong>（切位、潛伏、腎病變）＋<strong>台灣怎麼防</strong>。</li>
        <li>喜歡<strong>兩個病對照著問</strong>：ND vs AI、IB vs ILT（期中考古也是）。</li>
        <li>寵物鳥病毒病考「特徵＋預防」「肉眼＋顯微病變」，四個病（PDD、多瘤、PBFD、痘）的比較表要熟。</li>
      </ol>
      <div class="alert alert-info"><div class="alert-label">資訊</div><p>依這份考卷的風格，已在 <a href="期末模擬考.html">期末模擬考</a> 加上同類型、換考點的新題目，可以接著練。</p></div>
'''
SECS.append(('analysis', '考點分析', '🔎', '總整理', '把每題對到講義，整理三位老師的出題偏好，考前最後看這節。', an))


# ── 組裝 ─────────────────────────────────────────────────
def section(i, sid, name, desc, body):
    d = f'      <p class="section-desc">{desc}</p>\n' if desc else ''
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{name}</h2></div>
{d}{body}
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''


tpl = open(D + '期中考古.html', encoding='utf-8').read()
head = tpl[:tpl.index('<body class="ah">')]
head = re.sub(r'<title>.*?</title>', '<title>禽病學：期末考古 - yc._vetalk</title>', head, count=1)
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('  </main>'):]
names = ',\n'.join(f"  {sid}: '{name}'" for sid, name, *_ in SECS)
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + names + ',\n};', tail, flags=re.S)
pagehead = f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">禽病學</a><span class="sep">›</span><span class="current">期末考古</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">禽病學期末考古 Final Past Exam</h1>
      <p class="page-subtitle">114 學年（2025.12.16）期末考：吳乃慧老師（期末範圍，填充＋選擇＋問答）與陳慧文老師（期中範圍，問答）；另收王金和老師歷屆考古 58 題；每題附擬答、詳解、講義頁碼與筆記連結</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末考古）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">學長姐提供的 2025 期末考卷掃描（吳乃慧 4 頁、陳慧文 2 頁）與王金和老師歷屆考古整理檔；答案與詳解為整理者依本學期講義撰寫，非官方</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{TODAY}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">考古題＋詳解（非官方答案）</div></div>
    </div>
  </div>
</section>
'''
toc = ['<div class="pagewrap">\n  <nav class="toc">']
last = None
for k, (sid, name, icon, group, *_) in enumerate(SECS):
    if group != last:
        toc.append(f'    <div class="section-label"{"" if last is None else " style=\"margin-top:8px;\""}>{group}</div>')
        last = group
    toc.append(f'    <a{" class=\"active\"" if k == 0 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>')
toc.append('  </nav>\n\n  <main class="pagebody" id="mainContent">')
body = ''.join(section(i, sid, name, desc, content) for i, (sid, name, icon, group, desc, content) in enumerate(SECS, 1))
open(OUT, 'w', encoding='utf-8').write(head + body_head + pagehead + '\n'.join(toc) + '\n' + body + '\n' + tail)
print('wrote', OUT, '；章節', len(SECS), '；題目', body.count('class="quiz-item"'))
