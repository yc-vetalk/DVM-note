"""產生 DVM-note/大四上/禽病學/期末專題.html：期末「跨章節」概念討論的集中頁。
用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/禽病學/final_topics/build.py
- 使用者在期末複習時問的跨章節概念問題，一題一節，加在 TOPICS（照時間順序往後加）。
- 只跟單一章節有關的問題，照舊做成該週筆記裡的黃框讀書補充Note；本頁最後一節會自動掃描期末範圍各頁的黃框 Note 列成索引。
- 版頭、PDF 側欄、目錄高亮腳本沿用 期末統整.html（同 vaccine_concept/build.py 的做法）。"""
import re, os, glob, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figs import fig_where, fig_serotype, fig_toxin, fig_genotype, fig_receptor, fig_gram_wall, fig_gram_stain, fig_spore, fig_oxygen, fig_bact_tree, fig_serology, fig_maternal, fig_serum_plasma, fig_membrane, fig_capd3, fig_biochem, fig_granuloma, fig_chlamydia

D = 'DVM-note/大四上/禽病學/'
OUT = D + '期末專題.html'
TODAY = '2026-12-21'


def W(page, sec, text):
    return f'<a href="{page}.html#section-{sec}">{text}</a>'


def P(pdf, page):
    return f'<a class="pdf-link" href="pdf/{pdf}.pdf#page={page}">p.{page}</a>'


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


def quiz(n, q, opts, ans, explain):
    lis = ''.join(f'<li>({k}) {v}</li>' for k, v in opts)
    return f'''      <div class="quiz-item">
        <div class="quiz-q">{n}. {q}</div>
        <ul class="quiz-options">{lis}</ul>
        <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：({ans})</div><p class="quiz-explain">{explain}</p></details>
      </div>'''


# ── 專題：(id, 標題, 圖示, 一句話結論, 牽涉章節, 提問日期, 內容) ──
TOPICS = []

# 1 ─ 免疫抑制 ───────────────────────────────────────────────
W08, W10, W11 = 'week08_馬立克病', 'week10_傳染性華氏囊病', 'week11_雞傳染性貧血'
TOPICS.append(('immuno', '免疫抑制：IBD、CIA 為什麼一直出現在別的病裡', '🛡️',
    'IBD、CIA、MD 會把雞的免疫打掉，伺機型的病（葡萄球菌、梭菌、大腸桿菌、球蟲……）就趁虛而入，所以講義把它們列為「誘因」。',
    '期中第 8、10、11 份；期末第 14、19、23、29、30、32、33 份', '2026-12-21', f'''
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>IBD、CIA 都是期中學過的病毒</strong>：IBD＝傳染性華氏囊病（Infectious bursal disease, IBD），CIA＝雞傳染性貧血（Chicken infectious anemia, CIA）。再加上馬立克病（Marek's disease, MD），是雞最重要的三個<strong>免疫抑制性疾病</strong>。</li>
          <li><strong>它們本身不一定有明顯症狀</strong>：IBD 在 3 週齡以下感染沒有症狀，但 B 細胞被破壞，造成免疫抑制（{W(W10, 'abstract', '第 10 份')}）；CIA 很多雞場是次臨床感染（{W(W11, 'abstract', '第 11 份')}）。</li>
          <li><strong>免疫被打掉的後果</strong>：伺機菌壓不住、疫苗打了沒反應、病變更嚴重、反覆發生。</li>
          <li><strong>所以期末的伺機型疾病都把它們列為誘因</strong>：葡萄球菌症、潰瘍性腸炎、壞疽性皮膚炎、雞球蟲症……。看到「伴隨、跟隨、誘因、免疫抑制」就想到這三個病。</li>
        </ol>
      </div>
      <h3>三個免疫抑制病：各打哪裡<span class="lv lv-must">必考</span></h3>
{table(['病', '病原', '打哪裡', '免疫的後果', '辨認特徵'], [
    [W(W10, 'abstract', '傳染性華氏囊病<br>Infectious bursal disease, IBD（Gumboro）'), 'Birnavirus（dsRNA）', '<strong>華氏囊</strong>未成熟的 <strong>B 細胞</strong>', '抗體做不出來；<strong>3 週齡以下</strong>感染 → 終生免疫抑制、其他疫苗失效', '3–6 週齡急性病；華氏囊先腫大出血、後萎縮'],
    [W(W11, 'abstract', '雞傳染性貧血<br>Chicken infectious anemia, CIA'), '雞貧血病毒（CAV），環狀 ssDNA', '<strong>骨髓</strong>造血細胞＋<strong>胸腺</strong> T 細胞前驅細胞', '<strong>T 細胞</strong>不成熟；同時貧血、血小板少 → 出血', '&lt; 2 週齡嚴重；PCV ≤ 27%、骨髓變黃、胸腺萎縮、藍翅病'],
    [W(W08, 'abstract', '馬立克病<br>Marek\'s disease, MD'), '疱疹病毒（Gallid alphaherpesvirus 2）', '早期溶細胞期感染 <strong>B 細胞</strong>（華氏囊、胸腺、脾臟），之後 T 細胞轉形', 'MDV 是重要的免疫抑制病原；之後長 T 細胞淋巴瘤', '神經腫大、腿翅麻痺、內臟淋巴瘤'],
])}
      <p>口語化地說：<strong>IBD 打 B 細胞（抗體）</strong>，<strong>CIA 打 T 細胞與造血</strong>，<strong>MD 兩邊都打、還會長腫瘤</strong>。三個病都是小雞越早感染越糟，所以都靠種雞免疫給移行抗體或 1 日齡接種來保護（{W(W11, 'control', 'CIA 疫苗打種雞')}；{W(W10, 'vaccine', 'IBD 疫苗時機')}；{W(W08, 'vaccine', 'MD 1 日齡接種')}）。</p>
      <h3>為什麼免疫抑制會讓「別的病」發生<span class="lv lv-know">理解</span></h3>
      <p>期末很多病原平常就在雞的環境或身上（皮膚的葡萄球菌、腸道的大腸桿菌與梭菌、墊料裡的球蟲卵囊），不是吃到就發病。發病需要「宿主這邊出問題」，講義列的誘因可以分成三類：</p>
{table(['誘因類型', '例子', '怎麼幫了病原'], [
    ['<strong>免疫抑制</strong>', 'IBD、CIA、MD；黃麴毒素中毒；緊迫（皮質固醇上升）', '壓不住伺機菌；疫苗打了沒反應'],
    ['<strong>黏膜或皮膚屏障破損</strong>', '球蟲把腸黏膜弄破；斷喙剪趾、注射、外傷；肚臍沒閉合', '病原有入口；腸道環境改變，梭菌更容易繁殖'],
    ['<strong>環境與管理</strong>', '墊料潮濕、擁擠、通風差、氨氣', '病原量增加、黏膜受刺激、雞更緊迫'],
])}
      <p>真實病例常常三類同時存在。例如 IBD 讓雞免疫變差 → 球蟲更嚴重 → 腸黏膜破損 → 壞死性腸炎或潰瘍性腸炎跟著發生（推測：講義是分別列出誘因，這條連鎖是把它們串起來）。</p>
      <h3>期末哪些病把它們列為誘因<span class="lv lv-must">必考</span></h3>
{table(['病', '講義寫法', '筆記位置'], [
    ['葡萄球菌症', '免疫器官功能受損／免疫抑制：<strong>IBD、CIA、MD</strong>（加上傷口、肚臍閉鎖不全等屏障缺口）', W('week23_葡萄球菌感染症', 'trans', '第 23 份：傳播')],
    ['潰瘍性腸炎（鵪鶉病）', '雞的爆發常伴隨或跟隨<strong>球蟲病、CIA、IBD 或緊迫</strong>', W('week30_梭菌感染症', 'ue', '第 30 份：潰瘍性腸炎')],
    ['壞疽性皮膚炎', '常被認為是<strong>免疫抑制後</strong>引起的疾病；不改善免疫抑制與環境會反覆發生', W('week30_梭菌感染症', 'gd', '第 30 份：壞疽性皮膚炎')],
    ['壞死性腸炎', '與<strong>球蟲</strong>有關、高纖飼料（屏障與腸道環境）', W('week30_梭菌感染症', 'ne', '第 30 份：壞死性腸炎')],
    ['雞球蟲症', '誘因：墊料潮濕、<strong>免疫抑制疾病 IBD、CIA</strong>', W('week32_原蟲感染症', 'coclesion', '第 32 份：球蟲病變')],
    ['大腸桿菌症', '宿主易感性比細菌毒力重要：屏障破壞、<strong>免疫抑制</strong>、過量暴露、緊迫', W('week29_大腸桿菌症', 'host', '第 29 份：宿主')],
    ['禽間質肺病毒', '惡化因子：氨氣、灰塵、擁擠、MG、<em>E. coli</em>、<strong>免疫抑制</strong>', W('week19_禽間質肺病毒感染症', 'disease', '第 19 份：疾病')],
    ['家禽披衣菌症', '列在誘發因子中：<strong>免疫抑制疾病</strong>', W('week33_禽披衣菌病', 'trans', '第 33 份：傳播')],
    ['黃麴毒素中毒（反過來）', '它本身<strong>造成</strong>免疫抑制 → 要重新評估疫苗計畫', W('week14_非傳染性疾病', 'aflales', '第 14 份：黃麴毒素')],
])}
      <p>期中也有一條相關的：CIA 的年齡抵抗性（3–6 週齡後）會被 <strong>IBD、MD、Reo 延遲</strong>，也就是免疫抑制病會互相加重（{W(W11, 'abstract', '第 11 份')}）。</p>
      <h3>國考怎麼考<span class="lv lv-must">必考</span></h3>
      <div class="alert alert-info"><div class="alert-label">國考</div>
        <p>105 年第二次第 35 題：雞隻罹患下列何項疾病<strong>不會直接造成免疫抑制</strong>？(A) 馬立克病 (B) 禽痘 (C) 傳染性華氏囊病 (D) 雞傳染性貧血 → 答 <strong>(B) 禽痘</strong>。其他三個正好就是這節的三個免疫抑制病（見 {W('week20_禽痘', 'diphtheritic', '第 20 份禽痘')} 的國考整理）。</p>
      </div>
      <p>可能的考法（推測）：「下列何者是某病的誘因／常併發」選 IBD、CIA、MD、球蟲；「某場疫苗反應差、伺機感染反覆」問最可能的根本原因；比較 IBD 與 CIA 打的細胞。</p>
      <h3>練習題</h3>
{quiz(1, '（國考 105-2 第 35 題）雞隻罹患下列何項疾病不會直接造成免疫抑制？', [('A', '馬立克病'), ('B', '禽痘'), ('C', '傳染性華氏囊病'), ('D', '雞傳染性貧血')], 'B',
      '(B) 對：禽痘是痘病毒造成的皮膚型與白喉型病灶，不是以免疫器官為目標的病，不會直接造成免疫抑制。(A) 錯：MDV 是重要的免疫抑制病原，早期溶細胞期破壞華氏囊、胸腺、脾臟的淋巴球（' + W(W08, 'abstract', '第 8 份') + '）。(C) 錯：IBD 破壞華氏囊 B 細胞，3 週齡以下感染造成終生免疫抑制（' + W(W10, 'abstract', '第 10 份') + '）。(D) 錯：CIA 破壞骨髓造血細胞與胸腺 T 細胞前驅細胞，造成貧血與免疫抑制（' + W(W11, 'abstract', '第 11 份') + '）。')}
{quiz(2, '（自編）某白肉雞場的小雞在 2 週齡左右曾經感染 IBD，當時沒有明顯症狀；之後這批雞葡萄球菌關節炎與壞疽性皮膚炎反覆發生，ND 疫苗抗體也偏低。最可能的根本原因是？', [('A', '葡萄球菌的毒力突然增強'), ('B', '早期 IBD 破壞華氏囊 B 細胞，造成免疫抑制'), ('C', '墊料太乾燥'), ('D', 'ND 疫苗接種劑量過多')], 'B',
      '(B) 對：3 週齡以下感染 IBD 不一定有症狀，但 B 細胞被破壞，造成免疫抑制，其他疫苗失效、二次感染增加（' + W(W10, 'abstract', '第 10 份') + '）；葡萄球菌症與壞疽性皮膚炎都把免疫抑制列為誘因（' + W('week23_葡萄球菌感染症', 'trans', '第 23 份') + '、' + W('week30_梭菌感染症', 'gd', '第 30 份') + '）。(A) 錯：葡萄球菌是皮膚黏膜正常菌叢，講義強調的是宿主屏障與免疫，不是細菌毒力改變。(C) 錯：講義列的環境誘因是墊料<strong>潮濕</strong>、環境差、擁擠，不是太乾。(D) 錯：劑量過多不會讓抗體偏低，也解釋不了伺機感染反覆。')}
{quiz(3, '（自編）關於 IBD 與 CIA 的比較，下列何者錯誤？', [('A', 'CIA 破壞骨髓造血細胞與胸腺 T 細胞前驅細胞'), ('B', 'IBD 破壞華氏囊未成熟的 B 細胞'), ('C', 'CIA 疫苗主要打種雞，讓小雞得到移行抗體'), ('D', '兩者都只有在出現臨床症狀的雞才會造成免疫抑制')], 'D',
      '(D) 錯誤（本題答案）：IBD 在 3 週齡以下感染沒有症狀，但仍造成免疫抑制；CIA 很多雞場是次臨床感染，雞看起來正常但吃不胖、加重其他疾病（' + W(W10, 'abstract', '第 10 份') + '、' + W(W11, 'abstract', '第 11 份') + '）。(A) 正確：CIA 的標的細胞（' + W(W11, 'pathogenesis', '第 11 份致病機轉') + '）。(B) 正確：IBD 的標的細胞（' + W(W10, 'pathogenesis', '第 10 份致病機轉') + '）。(C) 正確：CIA 減毒活毒打種雞（8 週齡至開產前 4 週），不打小雞（' + W(W11, 'control', '第 11 份防治') + '）。')}
'''))


# 2 ─ 幾型幾型怎麼背 ─────────────────────────────────────────
TOPICS.append(('types', '血清型、毒素型、基因型：「幾型幾型」怎麼背', '🔢',
    '不要整串背：每個病只抓「台灣／最常見是哪型」「疫苗用哪型」兩件事；再記住型別重要是因為「型與型之間有沒有交叉保護」。',
    '期末第 19、21、22、24、26–30、33 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>三個名詞一句話</strong>：<strong>血清型</strong>＝抗體認得的「長相」；<strong>毒素型</strong>＝它分泌什麼毒素；<strong>基因型</strong>＝基因序列像誰（第零步有圖）。</li>
          <li><strong>先砍掉一半</strong>：「共有幾型」（例如 RA 21 型、菌體 16 型）考得少；常考的是<strong>台灣是哪型、最常見哪型、疫苗用哪型</strong>。</li>
          <li><strong>型別為什麼重要</strong>：型與型之間<strong>沒有交叉保護</strong>時，疫苗一定要用同型，所以講義才要列型別。傳染性鼻炎「限同血清型」、RA「幾乎無交叉保護」；反過來 aMPV 的 A、B 型交叉保護好。</li>
          <li><strong>同一個字母在不同病代表不同東西</strong>：肉毒的 C 型是毒素型，傳染性鼻炎的 C 是 Page 血清型，披衣菌的 C 是基因型。背的時候把「病＋分型依據＋字母」綁在一起。</li>
          <li><strong>肉毒先記一句</strong>：<strong>家禽看 C</strong>（水禽也是 C）；鳥禽敏感 A、C、E；人是 A、B、E、F。</li>
        </ol>
      </div>
      <h3>第零步：血清型、毒素型、基因型到底在說什麼（圖解）<span class="lv lv-know">理解</span></h3>
      <p>「型」就是把<strong>同一種病原再細分成幾群</strong>。三個名詞的差別只在<strong>用什麼標準分</strong>。先看一隻細菌和一顆病毒身上，各種分型分別在看哪個部位：</p>
      <figure class="tp-fig">{fig_where()}<figcaption>圖 1　分型看的位置（示意圖）。編號對照下表。</figcaption></figure>
{table(['編號', '看哪裡', '叫什麼型', '期末例子'], [
    ['1', '<strong>莢膜</strong>（菌體外面那層黏黏的多醣）', '莢膜型', '家禽霍亂莢膜 <strong>A</strong>、B、D、E、F'],
    ['2', '<strong>細胞壁上的 O 抗原</strong>（脂多醣伸出來的糖鏈）', '菌體型／血清群', '家禽霍亂菌體 1–16（台灣 1:<strong>A</strong> 就是「菌體 1、莢膜 A」）；大腸桿菌 <strong>O78</strong>:K80（O＝菌體、K＝莢膜）；沙門氏菌 B、C、D 群（補充：群是依 O 抗原分）'],
    ['3', '<strong>鞭毛</strong>的 H 抗原', '（補充）', '沙門氏菌細分血清型時也看 H 抗原；期末講義沒有考'],
    ['4', '<strong>染色體 DNA</strong>', '基因型', '家禽披衣菌症的基因型 A–D'],
    ['5', '<strong>分泌到外面的毒素</strong>', '毒素型', '肉毒 <strong>C</strong> 型；產氣莢膜梭菌 type A、C、G'],
    ['6', '<strong>病毒的表面蛋白</strong>', '亞型／血清型', 'aMPV 依 G、F 蛋白分 A–D（台灣 B）；期中的禽流感 H1–H16、N1–N9 也是'],
    ['7', '<strong>病毒的核酸</strong>', '基因型', '用定序分群（概念同 4）'],
])}
      <h4>三個名詞比較</h4>
{table(['名詞', '用什麼分', '實驗室怎麼分', '期末例子', '跟疫苗、治療的關係'], [
    ['<strong>血清型</strong><br>serotype', '表面抗原的「長相」：<strong>抗體認不認得</strong>', '拿一組已知的抗血清去做凝集、血球凝集抑制（HI）或中和，哪一支有反應就是哪一型', '傳染性鼻炎 Page A、B、C；RA 21 型；家禽霍亂莢膜＋菌體；大腸桿菌 O 群；aMPV 亞型', '<strong>直接決定疫苗能不能保護</strong>：抗體認不得別型 → 沒有交叉保護'],
    ['<strong>毒素型</strong><br>toxinotype', '它<strong>分泌哪些毒素</strong>，或毒素本身是哪一型', '驗毒素基因（PCR），或用抗毒素看能不能中和', '產氣莢膜梭菌 type A、C、G；肉毒毒素 A–G（家禽 C）', '關係到致病方式；肉毒的 A–G 其實就是「毒素的血清型」'],
    ['<strong>基因型</strong><br>genotype', '某段<strong>基因的序列</strong>像誰', 'PCR、定序，畫親緣樹，相近的歸一群', '家禽披衣菌症 A 鸚鵡、B 鴿、C 水禽、D 火雞', '常用來追來源、看宿主偏好；基因型不同不一定代表抗體就認不得（補充）'],
])}
      <h4>血清型：用抗體去「配」</h4>
      <figure class="tp-fig">{fig_serotype()}<figcaption>圖 2　血清型的定義方式（示意圖）。抗體的結合位跟抗原形狀要合；合不起來就是不同血清型，疫苗打 A 型保護不了 C 型。</figcaption></figure>
      <p>所以講義寫「傳染性鼻炎疫苗限同血清型」「RA 幾乎無交叉保護」，意思都是：<strong>抗 A 的抗體卡不上別型的抗原</strong>。反過來 aMPV 的 A、B 型抗原長得像，抗體兩邊都卡得上，所以交叉保護好。</p>
      <h4>毒素型：看它分泌什麼毒素</h4>
      <figure class="tp-fig">{fig_toxin()}<figcaption>圖 3　兩種梭菌的「型」意思不一樣（示意圖）。左：產氣莢膜梭菌依帶哪些毒素分型（補充：新分類每型都有 α 毒素）；右：肉毒梭菌依毒素本身能被哪一型抗毒素中和分型。</figcaption></figure>
      <h4>基因型：讀序列、看像誰</h4>
      <figure class="tp-fig">{fig_genotype()}<figcaption>圖 4　基因型的做法（示意圖；序列是虛構的示範）。右邊的分群以家禽披衣菌症的基因型 A–D 為例。</figcaption></figure>
      <h4>跟病毒的受體有關嗎？</h4>
      <p><strong>不是用受體來分型</strong>，但兩者有關：病毒用<strong>表面蛋白</strong>去抓細胞上的<strong>受體</strong>才能進入細胞；抗體如果剛好蓋住這個表面蛋白，病毒就抓不到受體，這就是<strong>中和</strong>。中和抗體瞄準的正是這些表面蛋白，所以表面蛋白的「長相」（血清型、亞型）一不同，疫苗產生的抗體就蓋不住。</p>
      <figure class="tp-fig">{fig_receptor()}<figcaption>圖 5　受體、表面蛋白與中和抗體（示意圖）。</figcaption></figure>
      <ul>
        <li>禽流感的 <strong>HA</strong> 抓細胞的唾液酸受體，H 亞型就是依 HA 分（期中 {W('week01_禽流感', 'proteins', '第 1 份：HA 與 NA')}）。</li>
        <li>aMPV 的 <strong>G</strong> 是附著蛋白、<strong>F</strong> 是融合蛋白，亞型 A–D 就是依 G、F 分（{W('week19_禽間質肺病毒感染症', 'virus', '第 19 份')}）。</li>
        <li>細菌也類似：傳染性鼻炎的毒力因子是 <strong>HA（黏附素）</strong>和莢膜（{W('week28_傳染性鼻炎', 'etiology', '第 28 份')}）；補充：Page 血清型就是用血球凝集抑制來分的。</li>
      </ul>
      <h3>第一步：肉毒的型別（這張截圖的問題）<span class="lv lv-must">必考</span></h3>
{table(['對象', '型別', '怎麼記'], [
    ['<strong>家禽、水禽（最主要）</strong>', '<strong>C 型</strong>', '只記一個字母：家禽＝C。講義：大多數禽類病例由 <em>C. botulinum</em> type C 引起，而且沒有人類 C 型中毒與禽類爆發相關（' + P('梭菌感染症', 36) + '）'],
    ['鳥禽敏感的型別', 'A、C、E', '家禽的 C，加上人和鳥共有的 A、E（' + P('梭菌感染症', 40) + '）'],
    ['人類', 'A、B、E、F', '跟鳥重疊的是 A、E；B、F 是人才有（' + P('梭菌感染症', 40) + '）'],
])}
      <p>用重疊來記：人 {{A、B、E、F}} 和鳥 {{A、C、E}} 共有 A、E；<strong>B、F 只在人</strong>，<strong>C 只在鳥</strong>。所以題目說「家禽肉毒主要是 B、E、F」一定錯（112-2 第 34 題），「水禽最常是哪型」答 C（106-1 第 32 題），「鳥禽感受性最高的一組」答 A、C（108-1 第 31 題）。</p>
      <p>同一份講義的另一組字母：<strong>壞死性腸炎</strong>的 <em>C. perfringens</em> 是 <strong>type A（α 毒素）、C（β 毒素）、G（NetB）</strong>（{W('week30_梭菌感染症', 'ne', '第 30 份：壞死性腸炎')}）。這是產氣莢膜梭菌的毒素型，跟肉毒的 A–G 是兩套系統，不要混在一起。</p>
      <h3>第二步：期末各病只抓「台灣型」與「疫苗型」<span class="lv lv-must">必考</span></h3>
{table(['病', '分型依據', '台灣／最常見', '疫苗用哪型', '交叉保護'], [
    [W('week26_家禽霍亂', 'etiology', '家禽霍亂（FC）'), '莢膜 A、B、D、E、F；菌體 1–16', '<strong>台灣 1:A</strong>；莢膜 A 最常見', '血清型 <strong>1、3、4</strong>', '講義未寫'],
    [W('week27_傳染性漿膜炎', 'etiology', '傳染性漿膜炎（RA）'), '血清型 21 型', '台灣 <strong>1、2、6、10</strong>', '<strong>1、2、5</strong> 型', '<strong>幾乎無交叉保護</strong>'],
    [W('week28_傳染性鼻炎', 'serotype', '傳染性鼻炎（IC）'), 'Page A、B、C（Page 是人名：1962 年 Page 用平板凝集分成 3 型；1990 年起改用 HI 試驗，仍依 Page 系統命名）', '<strong>台灣 C</strong>', '不活化疫苗，限同血清型', '<strong>限同血清型</strong>'],
    [W('week29_大腸桿菌症', 'etiology', '大腸桿菌症'), 'O 抗原（血清群）', '常見 <strong>O1、O2、O35、O78</strong>', '不活化 <strong>O2:K1、O78:K80</strong>', '同血清群才有效'],
    [W('week19_禽間質肺病毒感染症', 'virus', '禽間質肺病毒（aMPV）'), 'G、F 蛋白：A、B、C、D 亞型', '<strong>台灣 B 型</strong>', '活毒＋死毒', '<strong>A、B 交叉保護好</strong>'],
    [W('week21_水禽疾病一', 'dvhvirus', '鴨病毒性肝炎（DVH）'), 'I 型＝DHAV-1、2、3；II、III 型＝鴨星狀病毒', '台灣新型 <strong>DHAV-2</strong>', '卵黃抗體、減毒活毒', '—'],
    [W('week22_水禽疾病二', 'parvovirus', '水禽小病毒'), 'GPV、MDPV（相似 80%）', '台灣有 GPV、MDPV、rMDPV', '台灣 GPV 活毒＋DPV 死毒', '<strong>鵝鴨株可交叉保護</strong>'],
    [W('week33_禽披衣菌病', 'etiology', '家禽披衣菌症'), '基因型 A–D', 'A 鸚鵡、B 鴿、C 水禽、D 火雞', '無疫苗', '—'],
    [W('week24_沙門氏菌感染症', 'etiology', '沙門氏菌'), '血清群（O 抗原）', '家禽多為 <strong>B、C、D 群</strong>', '副傷寒活菌苗', '—'],
])}
      <p>完整數字（試管凝集溫度、疫苗週齡等）在{W('期末統整', 'numbers', '期末統整：數字速背')}，這裡只留「型別」。</p>
      <h3>第三步：記憶掛鉤（口訣）<span class="lv lv-skim">看過</span></h3>
      <ol>
        <li><strong>台灣型一句話</strong>：aMPV 是 B、鼻炎是 C、霍亂是 1:A、鴨肝炎新型是 2。</li>
        <li><strong>RA 台灣 1、2、6、10，疫苗 1、2、5</strong>：兩組都從 1、2 開始；台灣多了 6、10，疫苗多了 5。</li>
        <li><strong>大腸桿菌 O1、O2、O78</strong>（＋O35）；疫苗就是其中的 O2 和 O78。</li>
        <li><strong>披衣菌基因型「鸚、鴿、水、火」</strong>：A 鸚鵡（病名鸚鵡熱的來源）、B 鴿（最常感染）、C 水禽、D 火雞。口訣：<strong>鸚鵡排第一（A）、鴿子挺胸（B）、鴨鵝下海（C＝sea）、火雞上桌（D＝Dinner）</strong>；雞沒分到字母（雞少見）。</li>
        <li><strong>肉毒「鳥 C 人 BF」</strong>：C 只在鳥，B、F 只在人，A、E 兩邊都有。</li>
      </ol>
      <h3>第四步：怎麼練</h3>
      <ol>
        <li>把上面第二步的表格蓋住「台灣／最常見」與「疫苗用哪型」兩欄，自己填，錯的再看一次。</li>
        <li>做國考題：期末範圍的型別題集中在肉毒、家禽霍亂、傳染性鼻炎、RA、aMPV，見<a href="期末國考.html">期末國考複習</a>（條件練習可以選章節）。</li>
        <li>寫題目時先問自己：「這題的字母是<strong>哪一種分型</strong>（毒素型、莢膜型、血清型、基因型）？」避免把肉毒的 C 和鼻炎的 C 混在一起。</li>
      </ol>
      <h3>練習題</h3>
{quiz(1, '（國考 106-1 第 32 題）最常引起水禽肉毒梭狀桿菌中毒的毒素為下列那一型？', [('A', 'A 型'), ('B', 'B 型'), ('C', 'C 型'), ('D', 'D 型')], 'C',
      '(C) 對：大多數禽類病例由 type C 引起，水禽也是（' + P('梭菌感染症', 36) + '）。(A) 錯：A 型鳥禽與人都敏感，但不是水禽最常見的型。(B) 錯：B 型是人類的型別（人：A、B、E、F），講義沒有列為禽類型。(D) 錯：D 型講義沒有列為禽類主要型別（' + P('梭菌感染症', 40) + '）。')}
{quiz(2, '（國考 108-1 第 31 題）鳥禽類對於下列那一組的肉毒桿菌毒素型別感受性最高？', [('A', 'A、B'), ('B', 'C、D'), ('C', 'A、C'), ('D', 'B、D')], 'C',
      '(C) 對：講義列家禽的型別為 A、C、E（' + P('梭菌感染症', 40) + '），選項中只有 A、C 這組都在裡面。(A) 錯：B 是人類的型別。(B) 錯：C 對但 D 不在講義列的家禽型別。(D) 錯：B、D 都不是講義列的家禽型別。')}
{quiz(3, '（國考 112-2 第 34 題）有關家禽肉毒桿菌毒素中毒之敘述，下列何者錯誤？', [('A', '該毒素為外毒素的一種'), ('B', '最主要導致家禽肉毒中毒的毒素為 B、E 和 F'), ('C', '雞、火雞、鴨與鴕鳥都可見發病'), ('D', '主要產生毒素的細菌為 <em>Clostridium botulinum</em>')], 'B',
      '(B) 錯誤（本題答案）：家禽主要是 <strong>C 型</strong>；B、F 是人類才有的型別（' + P('梭菌感染症', 36) + '、' + P('梭菌感染症', 40) + '）。(A) 正確：肉毒中毒是肉毒梭菌外毒素引起（' + P('梭菌感染症', 36) + '）。(C) 正確：講義列 C 型發生在肉雞、蛋雞、火雞、鴨（' + P('梭菌感染症', 41) + '）；鴕鳥講義沒有寫，官方視為正確。(D) 正確：最常見的產毒菌是 <em>C. botulinum</em>（' + P('梭菌感染症', 38) + '）。')}
{quiz(4, '（自編）下列型別與疾病的配對，何者錯誤？', [('A', '傳染性鼻炎：台灣以 Page C 型為主'), ('B', '禽間質肺病毒：台灣為 B 亞型'), ('C', '家禽霍亂：台灣常見 1:A'), ('D', '傳染性漿膜炎：各血清型之間交叉保護良好，一種疫苗即可')], 'D',
      '(D) 錯誤（本題答案）：RA 有 21 型，<strong>幾乎無交叉保護</strong>，所以疫苗要用 1、2、5 型並配合場內型別（' + W('week27_傳染性漿膜炎', 'etiology', '第 27 份') + '）。(A) 正確：Page A、B、C，台灣 C（' + W('week28_傳染性鼻炎', 'serotype', '第 28 份') + '）。(B) 正確：A、B、C、D 四亞型，台灣 B 型（' + W('week19_禽間質肺病毒感染症', 'virus', '第 19 份') + '）。(C) 正確：台灣 1:A（' + W('week26_家禽霍亂', 'etiology', '第 26 份') + '）。')}
"""))


# 3 ─ 革蘭氏、芽孢、厭氧 ───────────────────────────────────────
W23, W24, W25, W26, W27, W28, W29, W30, W31 = ('week23_葡萄球菌感染症', 'week24_沙門氏菌感染症', 'week25_家禽結核病', 'week26_家禽霍亂',
    'week27_傳染性漿膜炎', 'week28_傳染性鼻炎', 'week29_大腸桿菌症', 'week30_梭菌感染症', 'week31_黴漿菌症')
TOPICS.append(('gram', '細菌的三個基本特徵：革蘭氏陽性／陰性、產芽孢、厭氧', '🧫',
    '革蘭氏看細胞壁構造（決定染色、MacConkey、內毒素、penicillin）；芽孢是耐環境的休眠型態（梭菌病是「環境病」）；厭氧決定它在哪裡長、怎麼採檢。',
    '期末第 23–31、33 份（所有細菌病）', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>三個特徵各回答一個問題</strong>：革蘭氏＝<strong>細胞壁長怎樣</strong>；芽孢＝<strong>能不能休眠、撐過壞環境</strong>；厭氧＝<strong>在有沒有氧的地方長</strong>。</li>
          <li><strong>革蘭氏陽性</strong>：厚肽聚糖、染<strong>紫色</strong>、沒有 LPS。期末只有<strong>葡萄球菌</strong>和<strong>梭菌</strong>（結核菌也算陽性，但要用抗酸染色）。其他細菌（沙門氏菌、家禽霍亂、RA、傳染性鼻炎、大腸桿菌）都是<strong>陰性</strong>，染<strong>紅色</strong>。</li>
          <li><strong>產芽孢、厭氧</strong>：期末只有<strong>梭菌</strong>（潰瘍性腸炎、壞死性腸炎、肉毒、壞疽性皮膚炎）。所以「梭菌共同特性＝革蘭氏陽性、產芽孢、厭氧」（{W(W30, 'ue', '第 30 份')}）。</li>
          <li><strong>不要混</strong>：球蟲卵囊的「芽孢化」是原蟲的發育步驟，跟細菌的芽孢不是同一件事。</li>
        </ol>
      </div>
      <h3>革蘭氏陽性 vs 陰性：差在細胞壁<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_gram_wall()}<figcaption>圖 6　細胞壁剖面（示意圖，厚度未依比例）。陽性：厚厚一層肽聚糖；陰性：薄肽聚糖外面再包一層外膜，外膜上有 LPS。</figcaption></figure>
      <figure class="tp-fig">{fig_gram_stain()}<figcaption>圖 7　革蘭氏染色四步驟（示意圖）。兩種菌前兩步都是紫色，差別出現在第 ③ 步酒精脫色。</figcaption></figure>
{table(['', '革蘭氏陽性', '革蘭氏陰性'], [
    ['染色結果', '<strong>紫色</strong>（例：葡萄球菌成串的紫色球菌，' + W(W23, "etiology", "第 23 份") + '）', '<strong>紅色／粉紅</strong>（例：雛白痢的紅色桿菌，' + W(W24, "etiology", "第 24 份") + '）'],
    ['細胞壁', '厚肽聚糖、沒有外膜', '薄肽聚糖＋<strong>外膜</strong>'],
    ['LPS（內毒素）', '沒有', '<strong>有</strong>：外膜上的 LPS；它的 O 抗原就是分血清群的依據（見上一個專題）'],
    ['MacConkey 培養基', '<strong>不長</strong>（培養基裡的膽鹽、結晶紫抑制陽性菌；補充）', '<strong>腸道菌才長</strong>：大腸桿菌（粉紅）、沙門氏菌（無色）；<strong>家禽霍亂、RA 雖是陰性但不長</strong>（非腸內菌）'],
    ['penicillin', '作用在細胞壁合成，陽性菌通常較敏感（補充）', '外膜擋住，多數較不敏感；<strong>家禽霍亂是陰性菌中少見對 penicillin 敏感的</strong>（' + W(W26, "control", "第 26 份") + '）'],
    ['期末的菌', '葡萄球菌、梭菌（結核菌見下方特例）', '沙門氏菌、家禽霍亂、RA、傳染性鼻炎、大腸桿菌'],
])}
      <h4>三個特例：革蘭氏染色不適用</h4>
{table(['菌', '為什麼', '改用什麼'], [
    ['結核菌（<em>M. avium</em>）', '細胞壁富含脂質與<strong>分枝桿菌酸</strong>，革蘭氏染不上', '<strong>抗酸性染色</strong>：細長桿菌染成紅色（' + W(W25, "etiology", "第 25 份") + '）'],
    ['黴漿菌（MG、MS）', '<strong>沒有細胞壁</strong>', '培養看煎蛋樣菌落、PCR；<strong>penicillin 等 β-lactam 無效</strong>，分離時反而加 penicillin 抑制雜菌（' + W(W31, "general", "第 31 份") + '）'],
    ['披衣菌', '<strong>絕對細胞內寄生</strong>，一般培養基（血液瓊脂、MacConkey）都長不出來', '雞胚、細胞培養、PCR（' + W("week33_禽披衣菌病", "etiology", "第 33 份") + '）'],
])}
      <h3>產芽孢：細菌的「休眠膠囊」<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_spore()}<figcaption>圖 8　芽孢循環（示意圖）。期末會產芽孢的只有梭菌。</figcaption></figure>
      <ul>
        <li><strong>芽孢不是繁殖</strong>：一隻菌只做一個芽孢，目的是<strong>撐過壞環境</strong>（乾燥、高溫、消毒劑）。環境變好再發芽，變回會長、會產毒的營養細胞。</li>
        <li><strong>所以梭菌病常常是「環境病」</strong>：芽孢長期留在土壤、墊料、池底與屍體裡。肉毒的「腐屍－蛆循環」、池塘低水位與腐爛植被形成厭氧環境（{W(W30, "bot", "第 30 份：肉毒")}），都是芽孢加上厭氧條件一起成立的例子。</li>
        <li><strong>消毒很難</strong>：一般消毒劑殺得了營養細胞，殺不了芽孢（補充）。</li>
      </ul>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>球蟲的「芽孢化」不是細菌的芽孢</strong>：球蟲卵囊排出後要在 25–30 °C、潮濕、有氧的墊料裡「芽孢化」（sporulation），裡面發育出芽孢囊與芽孢子，雞吃進去才會感染（{W("week32_原蟲感染症", "coclife", "第 32 份")}）。中文都叫「芽孢」，但一個是原蟲變成有感染力，一個是細菌進入休眠。而且球蟲芽孢化<strong>需要氧氣</strong>，梭菌卻是厭氧。</p></div>
      <h3>厭氧：在哪裡長<span class="lv lv-know">理解</span></h3>
      <figure class="tp-fig">{fig_oxygen()}<figcaption>圖 9　細菌對氧氣的需求（示意圖）。左邊三管是把菌接種在上層有氧、下層無氧的培養管裡，看長在哪一層；右邊是需要 CO2 的菌用燭罐或 CO2 培養箱培養。</figcaption></figure>
{table(['類型', '意思', '期末例子', '跟疾病或採檢的關係'], [
    ['兼性厭氧', '有氧、沒氧都能長', '沙門氏菌、家禽霍亂（講義：好氧或厭氧皆可）；大腸桿菌、葡萄球菌（補充）', '一般培養就長得出來'],
    ['<strong>嚴格厭氧</strong>', '碰到氧就長不好', '<strong>梭菌</strong>（肉毒「嚴格厭氧」，' + W(W30, "bot", "第 30 份") + '）', '病發生在沒有氧的地方：腸道（壞死性腸炎、潰瘍性腸炎）、深部壞死組織（壞疽性皮膚炎）、腐屍與池底；培養要用厭氧條件'],
    ['喜 CO2', '要 5–10% CO2 才長得好', '傳染性鼻炎（需 CO2，用燭罐）、RA（CO2 培養箱）、結核菌（5–10% CO2）', '國考常考「在 CO2 下培養會抑制發育」這種反過來的錯誤敘述'],
])}
      <h3>期末細菌一覽<span class="lv lv-must">必考</span></h3>
{table(['菌', '革蘭氏／形態', '芽孢', '氧氣', 'MacConkey', '要記的一點'], [
    [W(W23, 'etiology', '<em>Staphylococcus aureus</em>'), '<strong>陽性</strong>球菌，葡萄串狀', '無', '兼性（補充）', '不長', '凝固酶陽性＝致病'],
    [W(W24, 'etiology', '<em>Salmonella</em>'), '陰性桿菌', '無', '好氧或厭氧皆可', '長（無色，非乳糖發酵）', 'Pullorum、Gallinarum 無運動性（沒有鞭毛 H 抗原）'],
    [W(W25, 'etiology', '<em>Mycobacterium avium</em>'), '<strong>抗酸性</strong>桿菌', '無', '5–10% CO2', '—', '含蛋培養基 7 天到 3 週'],
    [W(W26, 'etiology', '<em>Pasteurella multocida</em>'), '陰性短桿菌，<strong>兩端濃染</strong>', '無', '好氧或厭氧皆可', '<strong>不長</strong>', '陰性菌中少見對 penicillin 敏感'],
    [W(W27, 'etiology', '<em>Riemerella anatipestifer</em>'), '陰性桿菌，<strong>兩端濃染</strong>', '無', '<strong>喜 CO2</strong>', '<strong>不長</strong>', '分離加 gentamicin、CO2 培養'],
    [W(W28, 'etiology', '<em>Avibacterium paragallinarum</em>'), '陰性短桿菌', '—', '<strong>需 CO2</strong>', '—', '需 NAD（V 因子）、衛星現象'],
    [W(W29, 'etiology', '<em>Escherichia coli</em>'), '陰性桿菌，多數周鞭毛會動', '無', '兼性（補充）', '長（<strong>粉紅</strong>）', 'EMB 金屬光澤'],
    [W(W30, 'ue', '<em>Clostridium</em> spp.'), '<strong>陽性</strong>桿菌', '<strong>產芽孢</strong>', '<strong>厭氧</strong>', '—', '產外毒素；環境中芽孢長期存在'],
    [W(W31, 'general', '<em>Mycoplasma</em> spp.'), '<strong>無細胞壁</strong>', '無', '—', '—', 'β-lactam 無效；煎蛋樣菌落'],
    [W('week33_禽披衣菌病', 'etiology', '<em>Chlamydia psittaci</em>'), '絕對細胞內寄生', '—', '—', '不長', '雞胚、細胞培養'],
])}
      <p>看表的方法：陽性只有兩個（葡萄球菌、梭菌），產芽孢與厭氧只有梭菌，<strong>其他細菌預設是陰性</strong>；再記住三個例外（結核菌抗酸、黴漿菌無細胞壁、披衣菌細胞內寄生）就夠了。</p>
      <h3>練習題</h3>
{quiz(1, '（國考 105-2 第 38 題）下列有關雛白痢的敘述，何者錯誤？', [('A', '菌體 O 抗原為病原的血清型分類依據'), ('B', '病原沒有鞭毛 H 抗原'), ('C', '病原為革蘭氏陽性菌'), ('D', '可藉卵感染')], 'C',
      '(C) 錯誤（本題答案）：<em>S.</em> Pullorum 是<strong>革蘭氏陰性</strong>桿菌（' + W(W24, 'etiology', '第 24 份') + '）。(A) 正確：O 抗原在陰性菌外膜的 LPS 上，是沙門氏菌分血清群的依據（見圖 6、上一個專題圖 1）。(B) 正確：Pullorum 無運動性，鞭毛失去功能，所以沒有 H 抗原。(D) 正確：雛白痢以經卵巢垂直傳播為主。')}
{quiz(2, '（國考 105-2 第 24 題）下列有關 <em>Riemerella anatipestifer</em> 之敘述，何者錯誤？', [('A', '為革蘭氏陽性桿菌'), ('B', '初代分離時，可用血液培養基'), ('C', '於 1–5% CO2 條件下培養發育較佳'), ('D', '不具運動性')], 'A',
      '(A) 錯誤（本題答案）：RA 是<strong>革蘭氏陰性</strong>、兩端濃染的桿菌（' + W(W27, 'etiology', '第 27 份') + '）。(B) 正確：分離用血液瓊脂（加 gentamicin）。(C) 正確：RA 喜 CO2。(D) 正確：無運動性。')}
{quiz(3, '（國考 106-1 第 25 題）下列有關 <em>Avibacterium paragallinarum</em> 之敘述，何者錯誤？', [('A', '引起雞傳染性可利查'), ('B', '可採新鮮眼窩下竇內滲出物或氣管黏液進行培養'), ('C', '於 5% CO2 條件下培養會抑制發育'), ('D', '生化鑑定 catalase 陰性')], 'C',
      '(C) 錯誤（本題答案）：傳染性鼻炎菌<strong>需要</strong> 5–10% CO2 才長得好，不是被抑制（' + W(W28, 'etiology', '第 28 份') + '）。(A) 正確：可利查（coryza）就是傳染性鼻炎。(B) 正確：用棉棒深入眶下竇採樣。(D) 正確：本菌 catalase 陰性（國考官方答案視為正確敘述）。')}
{quiz(4, '（自編）下列哪一種菌是革蘭氏陰性，但<strong>不會</strong>在 MacConkey 培養基上生長？', [('A', '<em>Escherichia coli</em>'), ('B', '<em>Salmonella</em> Pullorum'), ('C', '<em>Pasteurella multocida</em>'), ('D', '<em>Staphylococcus aureus</em>')], 'C',
      '(C) 對：家禽霍亂菌是革蘭氏陰性，但不是腸內菌，MacConkey 不長（' + W(W26, 'etiology', '第 26 份') + '）。(A) 錯：大腸桿菌在 MacConkey 長成粉紅色（乳糖發酵）。(B) 錯：沙門氏菌在 MacConkey 長成無色菌落（非乳糖發酵）。(D) 錯：葡萄球菌不長在 MacConkey，但它是<strong>革蘭氏陽性</strong>，不符合題目「陰性」的條件。')}
{quiz(5, '（自編）關於「芽孢」，下列何者正確？', [('A', '梭菌產生芽孢是為了大量繁殖'), ('B', '球蟲卵囊的芽孢化需要厭氧環境'), ('C', '梭菌芽孢可在土壤、墊料與屍體中長期存活，一般消毒劑不易殺滅'), ('D', '葡萄球菌與大腸桿菌也會產生芽孢')], 'C',
      '(C) 對：芽孢耐乾、耐熱、耐消毒劑，所以梭菌病常是環境來源（' + W(W30, 'bot', '第 30 份') + '；消毒劑部分為補充）。(A) 錯：一隻菌只形成一個芽孢，目的是休眠存活，不是繁殖。(B) 錯：球蟲卵囊芽孢化需要 25–30 °C、潮濕與<strong>氧氣</strong>（' + W('week32_原蟲感染症', 'coclife', '第 32 份') + '），而且跟細菌芽孢是不同的東西。(D) 錯：期末範圍只有梭菌產芽孢；大腸桿菌講義明寫「不產芽孢」。')}
"""))


# 4 ─ 鑑定試驗 ─────────────────────────────────────────────
TOPICS.append(('tests', '鑑定與檢驗試驗：每個試驗到底在看什麼', '🧪',
    '試驗分五類：看染色長相、看長在什麼培養基、看會做什麼化學反應（生化）、看抗體或抗原（血清學）、看核酸（PCR）；每個試驗都在回答一個「是或不是」的問題。',
    '期末第 17–33 份（所有細菌病、病毒分離、抗體判讀）', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>五類試驗，各回答一個問題</strong>：
            <ol type="a">
              <li><strong>染色</strong>：長什麼樣子？（革蘭氏、抗酸、兩端濃染）</li>
              <li><strong>培養基</strong>：長不長得出來、長成什麼顏色？（MacConkey、XLD、EMB、血液瓊脂）</li>
              <li><strong>生化試驗</strong>：會不會做某個化學反應？（凝固酶、甘露醇、catalase、oxidase、indole）</li>
              <li><strong>血清學</strong>：血清裡有沒有抗體、有多少？（凝集、HI、ELISA、中和）</li>
              <li><strong>分子診斷</strong>：有沒有這段核酸？（PCR、RT-PCR）</li>
            </ol></li>
          <li><strong>生化試驗的結果只有「＋」或「−」</strong>，所以要看<strong>表格</strong>：哪隻菌是＋、哪隻是−。考題常給一串結果問是哪隻菌。</li>
          <li><strong>截圖這題</strong>：<em>S. aureus</em> 與 <em>S. epidermidis</em> 都是葡萄球菌，形狀、染色都一樣，只能靠<strong>凝固酶</strong>（會不會讓血漿凝固）和<strong>甘露醇</strong>（會不會發酵）分開；<em>S. aureus</em> 兩個都＋，而且<strong>凝固酶陽性＝致病</strong>（{W('week23_葡萄球菌感染症', 'dx', '第 23 份')}）。</li>
        </ol>
      </div>
      <h3>先看全貌：期末的細菌怎麼一路分下去<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_bact_tree()}<figcaption>圖 10　期末細菌鑑定決策樹（示意圖）。每一個分岔就是一個試驗；試驗內容與結果整理自各週筆記，排成樹狀是整理者的安排。</figcaption></figure>
      <h3>1. 染色：看長相<span class="lv lv-must">必考</span></h3>
{table(['染色', '在看什麼', '結果怎麼讀', '期末用在'], [
    ['<strong>革蘭氏染色</strong>', '細胞壁（見上一個專題）', '紫＝陽性；紅＝陰性', '所有細菌的第一步'],
    ['<strong>抗酸染色</strong>（石炭酸複紅）', '細胞壁有沒有分枝桿菌酸', '紅色細長桿菌＝抗酸性', W('week25_家禽結核病', 'etiology', '結核菌')],
    ['<strong>兩端濃染</strong>（bipolar，Wright 或 Giemsa）', '菌的兩端特別深', '像安全別針的短桿菌', W('week26_家禽霍亂', 'etiology', '家禽霍亂') + '、' + W('week27_傳染性漿膜炎', 'etiology', 'RA')],
    ['<strong>PAS、GMS</strong>', '黴菌的細胞壁多醣', 'PAS 紫紅、GMS 黑色的菌絲', W('week13_黴菌感染症', 'asplesion', '麴菌、念珠菌')],
    ['<strong>血液抹片</strong>', '血球裡有沒有原蟲', '紅血球或白血球裡的配子體', W('week32_原蟲感染症', 'leucolesion', '白冠病')],
    ['<strong>糞便浮游法</strong>', '把比重輕的卵囊浮上來', '看到卵囊；比直接法敏感', W('week32_原蟲感染症', 'cocdx', '球蟲')],
])}
      <h3>2. 培養基：長不長、長成什麼樣<span class="lv lv-must">必考</span></h3>
{table(['培養基', '原理', '結果', '期末用在'], [
    ['<strong>血液瓊脂</strong>（blood agar）', '營養豐富，幾乎都長；可看溶血', '<strong>β 溶血</strong>：菌落周圍完全透明（葡萄球菌）；α：綠色；γ：不溶血（腸球菌）', '葡萄球菌、家禽霍亂、RA（＋gentamicin、CO<sub>2</sub>）'],
    ['<strong>MacConkey</strong>', '膽鹽與結晶紫抑制陽性菌（補充）；含乳糖與指示劑', '<strong>粉紅＝發酵乳糖</strong>（大腸桿菌）；<strong>無色＝不發酵</strong>（沙門氏菌）；<strong>不長</strong>：陽性菌、家禽霍亂、RA', W('week29_大腸桿菌症', 'etiology', '大腸桿菌') + '、' + W('week24_沙門氏菌感染症', 'dx', '沙門氏菌')],
    ['<strong>XLD</strong>', '選擇沙門氏菌；H<sub>2</sub>S 讓菌落中心變黑（補充）', '<strong>紅色帶黑色中心</strong>＝沙門氏菌', '沙門氏菌'],
    ['<strong>EMB</strong>、Tergitol-7', '乳糖發酵的指示培養基', '大腸桿菌：EMB <strong>暗綠金屬光澤</strong>、Tergitol-7 黃', '大腸桿菌'],
    ['<strong>含蛋培養基</strong>', '結核菌要蛋黃的脂質，長很慢', '7 天到 3 週才長', '結核菌'],
    ['<strong>黴漿菌培養基</strong>', '黴漿菌沒有細胞壁、要特殊營養', '37 °C 3–5 天、<strong>煎蛋樣菌落</strong>', 'MG、MS'],
    ['<strong>交叉劃線＋燭罐</strong>', '傳染性鼻炎菌需要 <strong>NAD（V 因子）</strong>；葡萄球菌會提供 NAD（補充）', '只在葡萄球菌劃線旁長出小菌落＝<strong>衛星現象</strong>', W('week28_傳染性鼻炎', 'dx', '傳染性鼻炎')],
])}
      <h4>MacConkey 怎麼記：只有腸內菌長（2025 期末多選 2）</h4>
      <p>MacConkey 是給<strong>革蘭氏陰性腸內菌</strong>用的選擇培養基。判斷任何一種菌長不長，只問一個問題：<strong>它是不是腸內菌（Enterobacteriaceae）？</strong>不是就不長。</p>
{table(['類別', '菌', 'MacConkey', '為什麼'], [
    ['腸內菌（革蘭氏陰性）', '<em>E. coli</em>', '<strong>長，粉紅</strong>', '發酵乳糖'],
    ['腸內菌（革蘭氏陰性）', '<em>Salmonella</em>（含 Pullorum、Gallinarum）', '<strong>長，無色</strong>', '不發酵乳糖；Pullorum 菌落比其他沙門氏菌小'],
    ['革蘭氏陽性', '葡萄球菌、梭菌（<em>C. perfringens</em> 另外還是厭氧）', '<strong>不長</strong>', '膽鹽與結晶紫抑制陽性菌（梭菌這點是推測，講義梭菌章沒有直接寫）'],
    ['革蘭氏陰性，但不是腸內菌（挑食）', '<em>P. multocida</em>（家禽霍亂）、<em>R. anatipestifer</em>、<em>Av. paragallinarum</em>', '<strong>不長</strong>', '要血液瓊脂、CO<sub>2</sub> 或 NAD 等特殊條件；家禽霍亂與 RA 抹片都是兩端濃染'],
    ['沒有細胞壁／細胞內寄生／抗酸', '黴漿菌、披衣菌、結核菌', '<strong>不長</strong>', '各有專用培養方式（黴漿菌培養基、細胞或雞胚、含蛋培養基）'],
])}
      <p>期末範圍裡<strong>只有大腸桿菌和沙門氏菌會長</strong>；長出來再用顏色分：<strong>粉紅＝大腸桿菌、無色＝沙門氏菌</strong>。</p>
      <h4>為什麼陰性菌也不長：MacConkey＝腸道環境（模擬考 M14）</h4>
      <p>MacConkey 選出來的不是「所有陰性菌」，而是<strong>受得了膽鹽、又不挑食的陰性菌</strong>＝住在腸道的腸內菌。</p>
{table(['成分（補充）', '作用'], [
    ['<strong>膽鹽</strong>', '像清潔劑破壞細胞膜；腸內菌天天泡在膽汁裡，早就適應'],
    ['<strong>結晶紫</strong>', '抑制革蘭氏陽性菌'],
    ['乳糖＋中性紅', '發酵乳糖 → 粉紅（大腸桿菌）；不發酵 → 無色（沙門氏菌）'],
    ['沒有血液、NAD、血清', '挑食的菌吃不飽'],
])}
{table(['病原', '住哪裡', '卡在哪'], [
    [W(W26, 'etiology', '<em>P. multocida</em>（家禽霍亂）'), '<strong>上呼吸道</strong>（帶菌雞的鼻腔、喉頭）', '不耐膽鹽；要<strong>血液瓊脂</strong>'],
    [W(W28, 'etiology', '<em>Av. paragallinarum</em>（鼻炎）'), '<strong>鼻腔、眶下竇</strong>', '最挑食：要 <strong>NAD、NaCl、CO<sub>2</sub></strong>，MacConkey 都沒有'],
    [W(W27, 'etiology', '<em>R. anatipestifer</em>'), '呼吸道（喉頭拭子分離）', '要血液瓊脂＋CO<sub>2</sub>'],
    [W(W31, 'general', '<em>Mycoplasma</em>（MG、MS）'), '<strong>呼吸道、關節</strong>', '<strong>沒有細胞壁</strong>，膽鹽一碰膜就破；要 Frey’s 培養基（豬血清、NAD），3–5 天'],
])}
      <p>記法：<strong>「MacConkey＝腸道；住腸道的才長，住呼吸道、關節的不長。」</strong>例外（補充）：綠膿桿菌不是腸內菌但很耐膽鹽，會長無色菌落；期末只出現在第 35 份肝炎表。</p>
      <h4>哪些要特殊培養條件（模擬考 M13）</h4>
      <p>一般細菌在普通培養基上<strong>隔夜就長</strong>（<em>E. coli</em>、<em>S. aureus</em> 血液瓊脂 18–24 小時）；要特殊條件的，都是「<strong>缺了什麼</strong>」或「<strong>特別挑剔</strong>」。</p>
{table(['病原', '需要什麼', '為什麼'], [
    [W(W28, 'etiology', '<strong>傳染性鼻炎菌</strong>'), '<strong>NAD（V 因子）</strong>、NaCl、<strong>CO<sub>2</sub></strong>（' + P('傳染性鼻炎', 4) + '）', '<strong>自己做不出 NAD</strong>；和葡萄球菌交叉劃線 → 衛星現象；燭罐給 CO<sub>2</sub>'],
    [W(W27, 'dx', '<strong>RA</strong>'), '血液瓊脂＋<strong>gentamicin</strong>、<strong>10% CO<sub>2</sub></strong>（' + P('傳染性漿膜炎', 24) + '）', '喜歡 CO<sub>2</sub>；RA 對 gentamicin <strong>天然抗性</strong>，加進去是殺喉頭拭子裡的雜菌（補充）'],
    [W(W25, 'etiology', '<strong>結核菌</strong>'), '<strong>含蛋培養基</strong>、5–10% CO<sub>2</sub>、<strong>7 天到 3 週</strong>（' + P('家禽結核病', 4) + '）', '細胞壁厚、富含脂質，<strong>長很慢</strong>，要營養豐富撐好幾週'],
    [W('week33_禽披衣菌病', 'dxctrl', '<strong>披衣菌</strong>'), '<strong>雞胚、小白鼠或細胞培養</strong>（' + P('禽披衣菌病', 15) + '）', '<strong>絕對細胞內寄生</strong>，一般培養基根本不長（見本頁「披衣菌是什麼菌」）'],
    [W(W31, 'mglesion', '黴漿菌'), 'Frey’s 培養基、7 日齡雞胚卵黃囊', '沒有細胞壁、要血清等營養'],
])}
      <p>記法：<strong>「鼻炎缺 NAD、RA 愛 CO<sub>2</sub>、結核長很慢、披衣要活細胞」</strong>。要 CO<sub>2</sub> 的有三個：鼻炎、RA、結核。</p>
      <h3>3. 生化試驗：會不會做某個反應<span class="lv lv-must">必考</span></h3>
      <p>白話版：把菌放進含某種物質的試劑，看它<strong>有沒有某個酵素</strong>，或<strong>能不能吃某種糖</strong>。每一個試驗都只有＋或−。</p>
{table(['試驗', '在看什麼（補充說明原理）', '期末講義的結果'], [
    ['<strong>凝固酶（coagulase）</strong>', '菌會不會讓血漿凝固（把纖維蛋白原變成纖維蛋白）', '<em>S. aureus</em> <strong>＋</strong>（＝致病）；其他葡萄球菌 −'],
    ['<strong>甘露醇（mannitol）發酵</strong>', '會不會分解甘露醇產酸（甘露醇鹽瓊脂會變黃，補充）', '<em>S. aureus</em> ＋；<em>S. epidermidis</em> −（補充）'],
    ['<strong>catalase</strong>', '滴雙氧水，會不會冒泡（分解 H<sub>2</sub>O<sub>2</sub>）', '家禽霍亂 ＋；RA ＋；傳染性鼻炎 −（國考 106-1 #25）'],
    ['<strong>oxidase</strong>', '有沒有細胞色素氧化酶，試紙會變紫（補充）', 'RA ＋'],
    ['<strong>indole</strong>', '能不能把色胺酸分解成吲哚（加試劑變紅，補充）', '大腸桿菌 ＋；家禽霍亂 ＋'],
    ['<strong>H<sub>2</sub>S</strong>', '會不會產生硫化氫（變黑）', '大腸桿菌 −；沙門氏菌在 XLD 黑心（補充）'],
    ['<strong>ornithine decarboxylase</strong>', '能不能分解鳥胺酸', '家禽霍亂 ＋；雛白痢 ＋、家禽傷寒 −'],
    ['<strong>糖發酵</strong>', '能不能吃某種糖、產不產氣', '雛白痢：葡萄糖產氣；家禽傷寒：不產氣、maltose 與 dulcitol ＋；家禽霍亂：葡萄糖、蔗糖 ＋；RA：<strong>不發酵醣類</strong>'],
    ['<strong>明膠液化</strong>', '會不會分解明膠', 'RA ＋'],
    ['urease', '會不會分解尿素', '大腸桿菌 −'],
])}
      <p style="font-size:.9em; color:var(--fg-muted);">結果欄整理自第 23、24、26、27、28、29 份筆記；「原理」欄與標補充的項目是講義以外的說明。<em>S. epidermidis</em> 甘露醇陰性是一般微生物學的知識，講義只寫「凝固酶、甘露醇試驗」。</p>
      <h3>3-1. 家禽霍亂 vs RA：這四個生化試驗在做什麼<span class="lv lv-must">必考</span></h3>
      <p>模擬考 B1 的 (C)「RA 不發酵醣類、明膠液化陽性；<em>P. multocida</em> 的 indole、ornithine 陽性」出自 {P('家禽霍亂', 39)} 的鑑別表。兩隻菌<strong>形狀、染色、MacConkey 都一樣</strong>（陰性桿菌、兩端濃染、不長 MacConkey），所以只能看「<strong>有沒有某個酵素</strong>」。每個試驗都是：把菌養在含某種物質的培養基裡，酵素有作用就會產生看得到的變化（變色、變液體）。</p>
      <figure class="tp-fig">{fig_biochem()}<figcaption>圖 10b　四個生化試驗的陰性與陽性長相（示意圖，補充）。結果欄依講義 p.39；家禽霍亂明膠液化陰性是一般微生物學知識，講義表上沒列 RA 的 indole 與 ornithine。</figcaption></figure>
{table(['試驗', '菌要有什麼', '怎麼做（補充）', '怎麼看', '講義結果（p.39）'], [
    ['<strong>醣類發酵</strong>', '能<strong>吃糖</strong>（分解葡萄糖、蔗糖）的酵素', '培養液加一種糖和 pH 指示劑（常用酚紅）', '菌吃糖會<strong>產酸</strong> → pH 下降 → <strong>紅變黃</strong>＝＋；不變＝−', '家禽霍亂：葡萄糖、蔗糖 <strong>＋</strong>；RA：<strong>不發酵醣類</strong>'],
    ['<strong>明膠液化</strong>', '<strong>明膠酶（gelatinase）</strong>：一種分解蛋白質的酵素', '把菌穿刺接種到明膠培養基，培養後<strong>放冰箱冷卻</strong>再看', '明膠冰過本來會凝固；<strong>冰過還是液體</strong>＝明膠被酵素切斷＝＋', 'RA <strong>＋</strong>'],
    ['<strong>indole（吲哚）</strong>', '<strong>色胺酸酶（tryptophanase）</strong>', '培養在含色胺酸（tryptophan）的液體，再滴 <strong>Kovács 試劑</strong>', '色胺酸被切成吲哚 → 和試劑反應，<strong>液面出現紅環</strong>＝＋；黃＝−', '家禽霍亂 <strong>＋</strong>（大腸桿菌也 ＋）'],
    ['<strong>ornithine decarboxylase（鳥胺酸脫羧酶，ODC）</strong>', '能把<strong>鳥胺酸</strong>去掉羧基的酵素', '培養液含鳥胺酸、少量葡萄糖、紫色 pH 指示劑，上面封油（隔絕空氣）', '先吃葡萄糖產酸變黃；有酵素就把鳥胺酸變成<strong>鹼性的腐胺（putrescine）</strong>，pH 回升<strong>變回紫色</strong>＝＋；一直黃＝−', '家禽霍亂 <strong>＋</strong>'],
])}
      <ul>
        <li><strong>為什麼 RA「不發酵醣類」很好用</strong>：大部分會在雞鴨分離到的陰性桿菌（腸內菌、家禽霍亂）都會吃葡萄糖產酸；RA 是少數<strong>完全不吃糖</strong>的，醣類發酵管全部不變色，一看就跟家禽霍亂分開（補充）。</li>
        <li><strong>ornithine 試管為什麼「紫色才是陽性」</strong>：容易搞反。黃色只代表「菌吃了葡萄糖」，所有菌都會先變黃；有脫羧酶的菌才會再把它「拉回」紫色。所以<strong>黃＝陰性、紫＝陽性</strong>（補充）。</li>
        <li><strong>明膠為什麼要冰過再看</strong>：明膠在 37 °C 培養箱裡本來就會融化（像果凍加熱），冰過還是液體才代表被酵素切斷（補充）。</li>
        <li>考試只要記<strong>誰陽性</strong>：<strong>RA＝不吃糖、會液化明膠</strong>；<strong>家禽霍亂＝吃糖、indole＋、ornithine＋</strong>。試驗原理是幫你看懂選項，講義只考結果。</li>
        <li>臨床上不用等生化：<strong>RA 是幼鴨纖維素性漿膜炎＋神經症狀</strong>，<strong>家禽霍亂是出血性敗血症、成禽為主</strong>（{W(W27, 'etiology', '第 27 份')}、{W(W26, 'etiology', '第 26 份')}）。</li>
      </ul>
      <h3>4. 血清學：測抗體（或抗原）<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_serology()}<figcaption>圖 11　四種常見血清學試驗的原理（示意圖）。凝集與 ELISA 直接測抗體；HA 是看病毒會不會黏紅血球，HI 再用這個現象反過來測抗體。</figcaption></figure>
{table(['試驗', '怎麼做（白話）', '陽性長怎樣', '期末用在'], [
    ['<strong>全血凝集</strong>', '在現場滴一滴雞血加染色抗原', '幾分鐘內出現顆粒', '雛白痢、家禽傷寒（<strong>不能用於火雞、鴨</strong>）'],
    ['<strong>平板凝集（SPA）</strong>', '血清加抗原在玻片上搖', '出現凝集顆粒；MG：雞 2 分鐘、火雞 3 分鐘內', '沙門氏菌初篩、MG、MS'],
    ['<strong>試管凝集</strong>', '血清稀釋後加抗原，37 °C 過夜', '<strong>顆粒沉積、上清透明</strong>', '沙門氏菌確認'],
    ['<strong>HA（血球凝集）</strong>', '病毒液加紅血球', '紅血球平鋪成網（沒沉成紅點）', '尿囊液裡有沒有 ND、AI 這類病毒'],
    ['<strong>HI（血球凝集抑制）</strong>', '血清稀釋後先加病毒、再加紅血球', '抗體擋住病毒 → 紅血球沉成紅點；還能擋住的最高倍數＝力價', 'ND、AI 抗體；傳染性鼻炎分型'],
    ['<strong>ELISA</strong>', '盤底塗抗原，加血清，再加酵素標記抗體呈色', '顏色越深抗體越多（機器讀數值）', '多數病的抗體判讀；家禽霍亂評估疫苗'],
    ['<strong>中和試驗（VN）</strong>', '血清與病毒混合後接種雞胚或細胞', '細胞或雞胚沒事＝抗體中和了病毒', 'aMPV、水禽小病毒'],
    ['<strong>IFA、FA</strong>', '用螢光標記的抗體去找組織裡的抗原', '螢光顯微鏡下發亮', 'DVH 肝、DVE、水禽小病毒'],
    ['間接血球凝集、瓊脂擴散', '用來<strong>分型</strong>', '—', '家禽霍亂莢膜型（A–F）、菌體型（1–16）'],
])}
      <p style="font-size:.9em; color:var(--fg-muted);">補充：HI、力價、母源抗體怎麼判讀在第 17、18 份筆記；「力價」就是「稀釋到多少倍還有反應」，例如 HI 64× 表示稀釋 64 倍還能抑制。aMPV 不凝集紅血球，所以不能用 HA／HI（第 19 份）。</p>
      <h3>5. 病毒分離與分子診斷<span class="lv lv-know">理解</span></h3>
{table(['方法', '在看什麼', '期末例子'], [
    ['<strong>雞胚接種</strong>：CAM（絨毛尿囊膜）、尿囊腔（AC）、卵黃囊（YS）', '病毒在雞胚裡複製造成的變化', '禽痘 CAM <strong>痘斑（pock）</strong>；DVH 胚胎肝綠色化；MG 用 7 日齡卵黃囊'],
    ['<strong>氣管環器官培養（TOC）</strong>', '切一段氣管環養著，看<strong>纖毛會不會停止擺動</strong>', 'aMPV'],
    ['<strong>細胞培養</strong>', '細胞病變（CPE）', 'DVE 鴨胚纖維母細胞 2–4 天 CPE'],
    ['<strong>PCR／RT-PCR</strong>', '有沒有這段 DNA／RNA（RNA 病毒先反轉錄）', 'aMPV、HNEG、披衣菌、RA 16S rRNA 645 bp'],
    ['<strong>多引子 PCR</strong>', '一次放好幾組引子，看片段大小分病原', 'AI 330、ND 534、IB 619、ILT 797 bp（第 37 份）'],
    ['<strong>real-time PCR 的 ct 值</strong>', '要幾個循環才偵測到；<strong>ct 越小，核酸越多</strong>', '越南病例 AI ct 28、ND ct 33（第 37 份）'],
    ['PCR-RFLP、定序', '把 PCR 產物切開或定序比對，分型', '水禽小病毒；IB 株別'],
])}
      <h3>回到截圖這題<span class="lv lv-must">必考</span></h3>
      <p>題目問「區別 <em>S. aureus</em> 與 <em>S. epidermidis</em>」：兩隻都是革蘭氏陽性球菌、都長在血液瓊脂上，<strong>染色與培養分不開</strong>，所以要用<strong>生化試驗</strong>。<strong>凝固酶</strong>是最關鍵的：家禽只有凝固酶陽性的 <em>S. aureus</em> 被認為有致病性，分離到葡萄球菌不等於致病，要看凝固酶（第 23 份）。其他選項：抗酸染色是結核菌（染色類）、HI 是病毒抗體（血清學類）、衛星現象是傳染性鼻炎（培養類），各屬不同的類別、用在不同的病。</p>
      <h3>練習題</h3>
{quiz(1, '（自編）分離到一株革蘭氏陰性桿菌：MacConkey 上長出粉紅色菌落、EMB 有金屬光澤、indole 陽性。最可能是？', [('A', '沙門氏菌'), ('B', '大腸桿菌'), ('C', '家禽霍亂菌'), ('D', '傳染性鼻炎菌')], 'B',
      '(B) 對：粉紅＝發酵乳糖；EMB 金屬光澤、indole 陽性都是大腸桿菌（' + W('week29_大腸桿菌症', 'etiology', '第 29 份') + '）。(A) 錯：沙門氏菌在 MacConkey 是<strong>無色</strong>（不發酵乳糖）。(C) 錯：家禽霍亂菌雖然 indole 陽性，但 MacConkey <strong>不長</strong>。(D) 錯：傳染性鼻炎菌需要 NAD，一般 MacConkey 長不出來。')}
{quiz(2, '（自編）「衛星現象」是用來鑑定哪一種細菌？其原理是？', [('A', '葡萄球菌；它會溶血'), ('B', '傳染性鼻炎菌；它需要葡萄球菌提供的 NAD（V 因子）'), ('C', '大腸桿菌；它會發酵乳糖'), ('D', '結核菌；它需要蛋黃')], 'B',
      '(B) 對：與葡萄球菌交叉劃線、放燭罐，傳染性鼻炎菌只在葡萄球菌旁長出小菌落（' + W('week28_傳染性鼻炎', 'dx', '第 28 份') + '）；「葡萄球菌提供 NAD」是補充說明的原理。(A) 錯：葡萄球菌是被利用的那隻（提供 NAD），不是被鑑定的。(C) 錯：乳糖發酵看 MacConkey，不是衛星現象。(D) 錯：結核菌用含蛋培養基，跟衛星現象無關。')}
{quiz(3, '（自編）HI 試驗中，血清稀釋到 64 倍時，孔底的紅血球仍沉成一個紅點；稀釋到 128 倍時，紅血球平鋪。這個血清的 HI 力價是？', [('A', '32×'), ('B', '64×'), ('C', '128×'), ('D', '0，因為最後平鋪了')], 'B',
      '(B) 對：紅點＝抗體擋住病毒（抑制），還能抑制的最高稀釋倍數就是力價（見圖 11）。(A) 錯：32× 也會抑制，但不是「最高」。(C) 錯：128× 平鋪表示抗體已經不夠，沒有抑制。(D) 錯：平鋪只代表那個稀釋度抗體不夠，前面有抑制就有抗體。')}
{quiz(4, '（自編）下列哪一個是「看核酸」的檢驗？', [('A', '全血凝集試驗'), ('B', '凝固酶試驗'), ('C', '多引子 RT-PCR'), ('D', 'ELISA')], 'C',
      '(C) 對：RT-PCR 偵測病毒 RNA（' + W('week37_病例討論二', 'resp', '第 37 份') + '）。(A) 錯：全血凝集測<strong>抗體</strong>（血清學）。(B) 錯：凝固酶是<strong>生化試驗</strong>，看細菌的酵素。(D) 錯：ELISA 測<strong>抗體</strong>（或抗原），是血清學。')}
{quiz(5, '（國考 106-1 第 25 題）下列有關 <em>Avibacterium paragallinarum</em> 之敘述，何者錯誤？', [('A', '引起雞傳染性可利查'), ('B', '可採新鮮眼窩下竇內滲出物或氣管黏液進行培養'), ('C', '於 5% CO<sub>2</sub> 條件下培養會抑制發育'), ('D', '生化鑑定 catalase 陰性')], 'C',
      '(C) 錯誤（本題答案）：傳染性鼻炎菌<strong>需要</strong> CO<sub>2</sub>（燭罐、5–10% CO<sub>2</sub>）（' + W('week28_傳染性鼻炎', 'etiology', '第 28 份') + '）。(A) 正確：可利查就是 coryza。(B) 正確：棉棒深入鼻竇採樣才是純菌。(D) 正確：本菌 catalase 陰性（官方視為正確敘述）；對照家禽霍亂、RA 是 catalase 陽性。')}
{quiz(6, '（2025 期末多選 2）下列哪些細菌<strong>無法</strong>在 MacConkey\'s agar 生長？（多選）', [('A', '<em>Clostridium perfringens</em>'), ('B', '<em>Escherichia coli</em>'), ('C', '<em>Riemerella anatipestifer</em>'), ('D', '<em>Salmonella</em> Pullorum'), ('E', '<em>Pasteurella multocida</em>')], 'A)(C)(E',
      '先問「是不是腸內菌」：(B) 大腸桿菌長（粉紅）、(D) 沙門氏菌長（無色）。(A) 梭菌是革蘭氏陽性又厭氧，不長（推測）；(C) RA、(E) <em>P. multocida</em> 是革蘭氏陰性但不是腸內菌，不長（' + W(W27, 'dx', '第 27 份') + '、' + W(W26, 'dx', '第 26 份') + '）。完整詳解見 <a href="期末考古.html#section-wumcq">期末考古</a>。')}
"""))


# 5 ─ 移行（母源）抗體 ──────────────────────────────────────
TOPICS.append(('maternal', '移行抗體（母源抗體）：什麼是、為什麼疫苗要等它掉', '🥚',
    '移行抗體是母雞經蛋傳給小雞的抗體，幫小雞擋感染，卻也會把活毒疫苗中和掉；它每 4 天減半，所以疫苗要打在「母源抗體掉下去、又還沒空窗太久」的時間。',
    '期末第 11、16、17、18、19、21 份；期中第 10 份；第 35、36 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>移行抗體＝母源抗體（maternal antibody）</strong>：講義有的寫「移行抗體」（水禽、CIA），有的寫「母源抗體」，是同一件事：<strong>母雞把自己的抗體放進蛋裡，小雞孵出時就帶著</strong>，這是小雞<strong>被動免疫</strong>（不是自己做的）。</li>
          <li><strong>好處</strong>：保護小雞度過最脆弱的前幾週。<strong>壞處</strong>：它會<strong>中和活毒疫苗</strong>，疫苗打進去還沒複製就被擋掉，等於白打（{W('week16_禽類免疫系統', 'maternal', '第 16 份')}）。</li>
          <li><strong>它一直掉</strong>：半衰期約 <strong>4 天</strong>，<strong>3–4 週齡幾乎歸零</strong>（{W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')}）。掉到保護不了、自己的疫苗抗體又還沒上來，中間就是<strong>保護缺口</strong>。</li>
          <li><strong>所以有「時機的兩難」</strong>：太早打被中和；太晚打落在缺口。有移行抗體就<strong>延後</strong>接種，沒有就可以早打；也可以反過來<strong>打母雞，讓母源抗體保護小雞</strong>（CIA、DVH 的種鴨）。</li>
        </ol>
      </div>
      <h3>什麼是移行抗體？怎麼傳？<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_maternal()}<figcaption>圖 12　左：母雞把抗體放進蛋，小雞孵化前吸收（{P('禽類免疫系統', 21)}、{P('禽類免疫系統', 22)}）。右：母源抗體（紅）逐日下降、疫苗抗體（藍）慢慢上升，中間的空窗是保護缺口（示意圖，曲線形狀為示意，不是講義的實測值）。</figcaption></figure>
{table(['抗體', '蛋裡的位置', '小雞怎麼拿到', '小雞體內'], [
    ['<strong>IgY</strong>', '<strong>卵黃</strong>（濃度常高於母雞）', '胚胎從卵黃吸收', '<strong>血液循環</strong>'],
    ['<strong>IgM、IgA</strong>', '<strong>蛋白</strong>（蛋經過輸卵管時加入）', '蛋白擴散進羊水，胚胎吞羊水', '<strong>腸道</strong>'],
])}
      <ul>
        <li>胚胎<strong>第 7 天</strong>開始吸收，<strong>孵出前 3 天大量吸收</strong>，<strong>孵出後 2 天齡最高</strong>（{P('禽類免疫系統', 22)}）。</li>
        <li>這是<strong>被動免疫</strong>：抗體是借來的，小雞自己的免疫系統還沒學過這個病原，所以會用完。</li>
      </ul>
      <h3>它有多久？掉得多快？<span class="lv lv-must">必考</span></h3>
      <ul>
        <li><strong>半衰期約 4 天</strong>；ND 的 HI 力價 1–3 日齡 64×、7 日齡 32×、11 日齡 16×、15 日齡 8×、19 日齡 4×（每 4 天減半）；<strong>3–4 週齡幾乎等於 0</strong>（{W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')}；{W('week16_禽類免疫系統', 'maternal', '第 16 份')}）。</li>
        <li>肉雞 ELISA 例：Day 1 約 3,285、Day 9 約 1,784、Day 13 約 589、Day 17 以後約 100–200、Day 29 約 41（{W('week16_禽類免疫系統', 'maternal', '第 16 份')}）。</li>
        <li>所以<strong>1 週齡時各種抗體都很高，是母源抗體，不代表小雞被感染</strong>（{W('week18_雞血清抗體力價判讀', 'dx', '第 18 份')}；{W('week35_器官系統疾病診斷', 'nervous', '第 35 份：ND 抗體 256×、512× 的歪頭小雞')}）。</li>
      </ul>
      <h3>為什麼會把活毒疫苗中和掉？<span class="lv lv-know">理解</span></h3>
      <p>活毒疫苗要<strong>在小雞體內複製</strong>，免疫系統才會看到它並產生記憶。如果血液裡已經有大量抗體，抗體會<strong>先把疫苗病毒黏住、擋掉</strong>（就像中和試驗），疫苗毒還沒複製就被清除，小雞自己的免疫系統沒被刺激到（補充：機轉是一般免疫學知識，講義寫「母源抗體會中和活毒疫苗」）。死毒疫苗本來就不複製，也會被抗體影響，但講義重點放在活毒。</p>
      <h3>怎麼用：看病決定「打誰、什麼時候打」<span class="lv lv-must">必考</span></h3>
{table(['病', '依賴母源抗體保護嗎', '講義怎麼做', '來源'], [
    ['<strong>IBD</strong>', '<strong>最依賴、最受干擾</strong>（+++）', '依母源抗體力價選接種日齡；<strong>早期感染會抑制免疫</strong>；強毒（vvIBDV、variant）可在母源抗體仍高時突破', W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')],
    ['ND、Reo、AE', '++', '干擾程度 IBD、AE &gt; ND &gt; IB &gt; ILT', W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')],
    ['IB', '+（較不受干擾）', '<strong>依需要可隨時免疫</strong>', W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')],
    ['黴漿菌、禽痘、ILT', '−（不靠母源抗體）', '—', W('week17_疫苗與疫苗接種', 'maternal', '第 17 份')],
    ['<strong>CIA</strong>', '<strong>唯一的保護</strong>', '活毒疫苗<strong>打種雞</strong>（8 週齡至開產前 4 週），<strong>產蛋期不能打</strong>；小雞太小不能打', W('week11_雞傳染性貧血', 'control', '第 11 份') + '、' + W('week36_病例討論一', 'serology', '第 36 份')],
    ['<strong>aMPV</strong>', '局部呼吸道免疫<strong>不受影響</strong>', '3 週齡內母源抗體影響全身免疫、不影響呼吸道局部免疫；<strong>肉雞母源抗體低 → 1 日齡噴霧</strong>，中到高 → 約 2 週齡；種雞用活毒＋死毒讓子代得到<strong>高且整齊</strong>的母源抗體', W('week19_禽間質肺病毒感染症', 'control', '第 19 份')],
    ['<strong>DVH</strong>', '種鴨疫苗給雛鴨移行抗體', '種鴨 4–6 週齡打、產蛋前再打、每 6 個月補強；雛鴨 1 日齡接種，<strong>有移行抗體延到 10–14 日齡</strong>', W('week21_水禽疾病一', 'dvhdx', '第 21 份')],
])}
      <h3>回到截圖這題（DVH 雛鴨為什麼要延後）<span class="lv lv-must">必考</span></h3>
      <ol>
        <li><strong>種鴨先打疫苗</strong> → 種鴨產生抗體 → 經蛋給雛鴨<strong>移行抗體</strong>，保護孵出的前幾週（講義 p.42）。</li>
        <li>雛鴨孵出就帶著移行抗體；如果<strong>1 日齡就打活毒疫苗</strong>，疫苗毒會被這些抗體中和，白打（講義 p.40）。</li>
        <li>所以<strong>有移行抗體時延到 10–14 日齡</strong>，等它掉一些再打；<strong>沒有移行抗體的雛鴨</strong>（種鴨沒打疫苗）則可以在 1 日齡接種（補充：這是題目「若有移行抗體」這個條件的反面）。</li>
        <li>2008 年疫情的背景（講義 p.40）：種鴨場顧慮<strong>疫苗緊迫造成產蛋下降</strong>、<strong>移行抗體干擾讓疫苗效果不彰</strong>、疫苗免疫後要一段時間才有保護，對雛鴨緩不濟急，所以雛鴨改用<strong>被動免疫（卵黃抗體）</strong>，見{W('week21_水禽疾病一', 'dvhdx', '第 21 份')}。</li>
      </ol>
      <div class="alert alert-info"><div class="alert-label">補充資訊</div><p><strong>卵黃抗體</strong>也是「借來的抗體」：從耐過或人工感染的鴨取血清或蛋黃抗體直接給雛鴨，<strong>約 2–3 週被動保護</strong>，不用等小鴨自己產生免疫。跟移行抗體的原理一樣，差別是母鴨給的是「蛋裡的」，這個是「人給的」。</p></div>
      <h3>常見混淆<span class="lv lv-must">必考</span></h3>
{table(['容易搞混', '正確'], [
    ['1 週齡 ND 抗體 256× → 小雞得了新城病', '<strong>母源抗體</strong>；ND 不介蛋傳染；有抗體保護反而不會發病（第 35 份）'],
    ['母源抗體越高越好', '保護小雞，但<strong>會干擾活毒疫苗</strong>；要依力價選時機'],
    ['母源抗體可以拿來診斷小雞感染', '<strong>不能</strong>；1 週齡的抗體是母源的，要看免疫前後的變化（第 18 份）'],
    ['所有疫苗都被母源抗體干擾一樣多', '<strong>IBD &gt; ND &gt; IB &gt; ILT</strong>；黏膜局部免疫（aMPV）不太受影響'],
    ['小雞太小所以疫苗不能打', 'CIA 就是因為小雞不能打，才<strong>打種雞、靠母源抗體</strong>'],
])}
      <h3>練習題</h3>
{quiz(1, '（自編）下列何者是母源抗體的特性？', [('A', '小雞孵出後自己產生，持續終生'), ('B', '來自母雞，經卵黃（IgY）與蛋白（IgA、IgM）傳給小雞，半衰期約 4 天'), ('C', '只在腸道出現，血液沒有'), ('D', '會增強活毒疫苗的效果')], 'B',
      '(B) 對：' + W('week16_禽類免疫系統', 'maternal', '第 16 份') + '、' + W('week17_疫苗與疫苗接種', 'maternal', '第 17 份') + '。(A) 錯：是母雞給的被動抗體，會一直下降。(C) 錯：IgY 在血液，IgM、IgA 在腸道，兩個地方都有。(D) 錯：母源抗體會<strong>中和</strong>活毒疫苗，降低效果。')}
{quiz(2, '（自編）種鴨有施打 DVH 疫苗，其雛鴨的活毒疫苗接種日齡應？為什麼？', [('A', '1 日齡，因為越早越好'), ('B', '延到 10–14 日齡，因為移行抗體會中和活毒疫苗'), ('C', '不需要接種，因為終生免疫'), ('D', '延到 8 週齡，因為雛鴨太小')], 'B',
      '(B) 對：講義 p.42「有移行抗體延到 10–14 日齡」，p.40 說明移行抗體會干擾疫苗效果（' + W('week21_水禽疾病一', 'dvhdx', '第 21 份') + '）。(A) 錯：1 日齡是沒有移行抗體的雛鴨的接種日齡。(C) 錯：移行抗體會下降，不是終生。(D) 錯：講義寫 10–14 日齡，8 週齡不是這個病的接種日齡。')}
{quiz(3, '（自編）CIA 疫苗為什麼打種雞、不打小雞？', [('A', '小雞免疫系統完全不會反應'), ('B', '疫苗是活毒，對 8 週齡以下有致病性；種雞產生的移行抗體保護小雞'), ('C', '因為 CIA 只感染成雞'), ('D', '因為種雞疫苗可以在產蛋期補打')], 'B',
      '(B) 對：' + W('week11_雞傳染性貧血', 'control', '第 11 份') + '：不可施打於 8 週齡以下，靠種雞的移行抗體保護小雞。(A) 錯：不是不會反應，而是疫苗本身會致病。(C) 錯：CIA 以 2 週齡以下最嚴重。(D) 錯：產蛋期<strong>不可以</strong>打，疫苗毒會傳給小雞使小雞發病（第 36 份 p.32）。')}
{quiz(4, '（自編）一群肉雞 1 週齡時 ND HI 抗體多數 128×，農民說小雞得了新城病。你的判斷是？', [('A', '確診新城病，應該撲殺'), ('B', '是母源抗體，不代表感染；ND 不介蛋傳染'), ('C', '是疫苗抗體'), ('D', '一定是 IB')], 'B',
      '(B) 對：1 週齡的抗體是母源抗體，有抗體保護小雞不太可能得 ND（' + W('week35_器官系統疾病診斷', 'nervous', '第 35 份') + '、' + W('week18_雞血清抗體力價判讀', 'dx', '第 18 份') + '）。(A) 錯：抗體高不能當作感染的證據。(C) 錯：1 週齡還沒打疫苗，抗體來自母雞。(D) 錯：沒有依據。')}
"""))


# 6 ─ 血清、血漿與採血管 ─────────────────────────────────────
TOPICS.append(('serum', '血清、血漿與採血管：差在哪、為什麼要加抗凝劑', '🩸',
    '血清＝血液凝固後流出的液體（沒有纖維蛋白）；血漿＝加了抗凝劑、沒凝固的液體（有纖維蛋白）；抗凝劑多半是抓走血鈣讓凝固停住，所以管子的添加物決定能做什麼檢驗。',
    '期末第 34 份（現場調查）；第 18、17 份（抗體判讀）；第 32 份（球蟲、白冠病血液抹片）；延伸：小動物心臟標記（補充）', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>血清</strong>：血液在體外<strong>凝固</strong>後流出的液體，<strong>沒有纖維蛋白</strong>、沒有抗凝劑。<strong>血漿</strong>：體內本來就有的液體，抽出來<strong>加抗凝劑不讓它凝固</strong>，<strong>有纖維蛋白</strong>（{W('week34_現場調查', 'blood', '第 34 份')}）。</li>
          <li><strong>測抗體或一般血液化學用血清</strong>；冬天或屠宰場血液凝不好、血清分不出來，才改用抗凝劑取血漿。</li>
          <li><strong>兩個數值差異</strong>：血清的<strong>鉀較高</strong>（凝固時從紅血球與血小板流出）；血漿的<strong>總蛋白較高</strong>（含纖維蛋白）。其他成分沒有差別。</li>
          <li><strong>抗凝劑 EDTA、citrate、oxalate 都是「抓走血鈣」</strong>，血鈣是凝固必需的；所以它們會干擾離子；<strong>測離子要用肝素</strong>。</li>
        </ol>
      </div>
      <h3>血清與血漿怎麼來的<span class="lv lv-must">必考</span></h3>
      <figure class="tp-fig">{fig_serum_plasma()}<figcaption>圖 13　同一管全血的兩種處理（示意圖）。左：不加抗凝劑，血液凝固，離心後上層是血清；右：加抗凝劑，不凝固，離心後上層是血漿。血球層的比例為示意。</figcaption></figure>
{table(['', '血漿（plasma）', '血清（serum）'], [
    ['本質', '體內本來就有的液體', '血液在體外凝固後的產物'],
    ['纖維蛋白', '<strong>有</strong>', '無'],
    ['抗凝劑', '<strong>有</strong>：EDTA、citrate、oxalate，或<strong>肝素</strong>', '無'],
    ['<strong>鉀離子</strong>', '較低', '<strong>較高</strong>：凝固時鉀從紅血球與血小板流出'],
    ['<strong>總蛋白</strong>', '<strong>較高</strong>（含纖維蛋白）', '較低'],
    ['amylase、AST', '有報告稍高', '稍低'],
    ['怎麼拿到', '加抗凝劑後離心', '靜置凝固後離心'],
])}
      <p>（{P('現場調查', 31)}）其他成分都沒有差別。</p>
      <h3>為什麼加抗凝劑就不凝固？<span class="lv lv-know">理解</span></h3>
      <ol>
        <li>凝固是一連串酵素反應，最後把<strong>纖維蛋白原變成纖維蛋白</strong>，把血球黏成血塊；這條反應鏈需要<strong>鈣離子（Ca²⁺）</strong>當輔因子（補充）。</li>
        <li><strong>EDTA、citrate（檸檬酸鹽）、oxalate（草酸鹽）都是把血鈣抓走或沉澱掉</strong>，鏈子斷在鈣這一步，血液就不凝固（講義：「可除去血鈣而阻礙血液凝固」，{P('現場調查', 31)}）。</li>
        <li><strong>肝素（heparin）不抓鈣</strong>，是增強體內的抗凝血酶、阻止凝固（補充），所以<strong>不會改變血裡的離子</strong>，講義說「若須測定血液離子成份則要用肝素抗凝」。</li>
      </ol>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>為什麼不能用 EDTA 測離子？</strong>因為它本身就是抓鈣的，血鈣會被它拿走，數值失真；EDTA 常以鉀鹽形式添加、citrate 常以鈉鹽形式添加，也會把鉀、鈉加進樣本（補充）。這就是第 34 份練習題 6「測定血中離子時，應使用 EDTA 抗凝」是錯誤敘述的原因。</p></div>
      <h3>採血管（管蓋顏色）與用途<span class="lv lv-know">理解</span></h3>
      <p>講義沒有列管子的顏色；下表是一般臨床常用的對照（補充），管蓋顏色<strong>依廠牌與實驗室略有不同</strong>，使用前看管上的標示。</p>
{table(['管子', '添加物', '得到什麼', '常用來做什麼（補充）'], [
    ['<strong>紅頭</strong>（無添加或促凝管）', '無，或促凝劑', '<strong>血清</strong>', '血清學、抗體、一般生化'],
    ['<strong>金／黃頭</strong>（血清分離管）', '促凝劑＋分離凝膠', '血清（凝膠把血清與血塊隔開）', '生化、抗體'],
    ['<strong>綠頭</strong>', '<strong>肝素</strong>', '<strong>血漿</strong>', '<strong>測離子</strong>、緊急生化；禽類常用（補充）'],
    ['<strong>紫頭</strong>', '<strong>EDTA</strong>', '全血或血漿', '血液學（血球計數、血液抹片，血球形態保存較好）；<strong>不適合測離子</strong>'],
    ['<strong>藍頭</strong>', '<strong>檸檬酸鈉（citrate）</strong>', '血漿', '凝血功能檢查（PT、aPTT，需精確比例）'],
    ['灰頭', '氟化鈉＋草酸鹽', '血漿', '血糖（抑制血球代謝葡萄糖）'],
])}
      <h3>現場怎麼採、怎麼處理（講義）<span class="lv lv-must">必考</span></h3>
      <ol>
        <li>採血在<strong>生前</strong>做；2 週齡以上翼靜脈，1 日齡頸靜脈或心臟，鴨用隱靜脈或蹠底靜脈（{W('week34_現場調查', 'blood', '第 34 份')}）。</li>
        <li>採 <strong>1–2 cc</strong>，針筒拔出後<strong>垂直向上、拉到底部刻度增加空間，平放保溫</strong>；約 <strong>5 分鐘自然凝固</strong>，全部採完後一起郵寄（{P('現場調查', 23)}）。</li>
        <li><strong>切記不要加冰塊</strong>，以免血清形成不良；<strong>冬天血清形成不良可用紙箱加燈泡保溫</strong>（{P('現場調查', 23)}）。</li>
        <li><strong>溶血最常見</strong>：<strong>輕度溶血不影響（但要避免）、重度溶血要丟棄</strong>（{P('現場調查', 32)}）（補充：溶血是紅血球破裂，內容物流出會影響數值）。</li>
        <li>血液凝固不好、分不出血清（冬天、屠宰場接血）→ 改用<strong>抗凝劑取血漿</strong>（{P('現場調查', 31)}）。</li>
      </ol>
      <p style="font-size:.9em; color:var(--fg-muted);">補充：為什麼不加冰塊？低溫會讓血液凝固與血塊收縮變慢，血清擠不出來；而且血球在低溫下比較容易破裂溶血。講義只寫結論。</p>
      <h3>用在哪些期末的檢驗<span class="lv lv-know">理解</span></h3>
{table(['檢驗', '用哪種檢體', '來源'], [
    ['ELISA、HI、凝集（抗體）', '<strong>血清</strong>', W('week18_雞血清抗體力價判讀', 'dx', '第 18 份') + '；' + W('week34_現場調查', 'blood', '第 34 份')],
    ['沙門氏菌全血凝集', '<strong>全血</strong>（現場）；平板、試管凝集用血清', W('week24_沙門氏菌感染症', 'dx', '第 24 份')],
    ['肉毒毒素', '<strong>血清（首選）</strong>、嗉囊、腸內容物', W('week30_梭菌感染症', 'bot', '第 30 份')],
    ['白冠病、血液原蟲', '<strong>血液抹片</strong>（末梢血，用抗凝或直接抹）', W('week32_原蟲感染症', 'leucolesion', '第 32 份')],
    ['血液生化、血球計數', '依項目選血清、血漿（肝素）或 EDTA 全血', '補充'],
])}
      <h3>延伸（小動物臨床）：犬貓心臟標記為什麼要黃頭管<span class="lv lv-skim">看過</span></h3>
      <div class="alert alert-warn"><div class="alert-label">補充說明</div><p>這一節是臨床檢驗的一般原理，<strong>不是禽病學講義內容</strong>；各家實驗室與試劑的要求不同，<strong>送檢前以該實驗室的採檢手冊為準</strong>，下面的原因是常見的解釋，不是每套試劑都適用。</p></div>
      <p>犬貓常驗的心臟標記：<strong>NT-proBNP</strong>（心室壁被拉扯時釋出）、<strong>cTnI／fTnI（心肌肌鈣蛋白 I）</strong>（心肌細胞受損時釋出）。這些檢驗多半用<strong>血清</strong>，所以常指定<strong>黃頭管（血清分離管，SST）</strong>。</p>
{table(['原因', '說明（補充）'], [
    ['<strong>檢驗用血清</strong>', '免疫分析法多半拿血清驗；黃頭管有促凝劑加分離凝膠，離心後凝膠在血清與血塊之間形成隔板，血清可以直接送、不再混到血球'],
    ['<strong>胜肽怕降解</strong>', 'NT-proBNP 是胜肽，血液裡的蛋白酶會慢慢分解它；血清與血球越早分開越穩定。有些實驗室還要求冷藏或特殊保存管'],
    ['<strong>怕抗凝劑干擾</strong>', '有些免疫分析會被 EDTA 干擾（例如偵測系統的酵素需要金屬離子，EDTA 會把金屬離子抓走）；不同試劑不一定，所以實驗室只收它驗證過的檢體'],
    ['<strong>怕溶血</strong>', '溶血會干擾免疫分析的讀值，所以採血要避免溶血，這點跟講義的溶血處理是同一原則'],
])}
      <p>對照上面的採血管表：<strong>紫頭（EDTA）不適合測離子</strong>，也常不被這類免疫分析接受；<strong>綠頭（肝素）</strong>有些項目可以（例如部分肌鈣蛋白檢驗接受肝素血漿），但要看實驗室規定。</p>
      <h3>練習題</h3>
{quiz(1, '（第 34 份練習題 6）關於血清與血漿，何者錯誤？', [('A', '血漿含纖維蛋白，血清沒有'), ('B', '血清的鉀離子比血漿高'), ('C', '測定血中離子時，應使用 EDTA 抗凝'), ('D', '血漿的總蛋白比血清高')], 'C',
      '(C) 錯誤（本題答案）：測離子要用<strong>肝素</strong>；EDTA 靠抓走血鈣抗凝，會干擾離子數值（' + P('現場調查', 31) + '）。(A) 正確：血漿含纖維蛋白。(B) 正確：凝固時鉀從紅血球與血小板流出，血清鉀較高。(D) 正確：血漿含纖維蛋白，總蛋白較高。')}
{quiz(2, '（自編）EDTA、citrate、oxalate 共同的抗凝血原理是？', [('A', '把紅血球溶掉'), ('B', '除去血鈣，阻礙凝固'), ('C', '增強抗凝血酶'), ('D', '讓纖維蛋白溶解')], 'B',
      '(B) 對：講義 p.31「可除去血鈣而阻礙血液凝固」。(A) 錯：溶血是要避免的現象。(C) 錯：這是肝素的機轉（補充），不是這三者。(D) 錯：它們是阻止凝固發生，不是溶解已形成的纖維蛋白。')}
{quiz(3, '（自編）冬天採血後血液一直凝固不好、血清分不出來，講義的做法是？', [('A', '放進冰塊中冷藏'), ('B', '用紙箱加燈泡保溫，或改用抗凝劑取血漿'), ('C', '直接丟棄'), ('D', '加更多針筒空氣')], 'B',
      '(B) 對：p.23 冬天可保溫，p.31 凝固不好改用抗凝劑取血漿。(A) 錯：講義「切記不要加冰塊」。(C) 錯：重度溶血才丟棄，不是凝固不好。(D) 錯：針筒要先壓出空氣；拔出後拉到底部刻度是增加空間，不是加空氣。')}
{quiz(4, '（自編）血清的鉀離子為什麼比血漿高？', [('A', '血清裡加了鉀鹽'), ('B', '凝固時鉀從紅血球與血小板流出'), ('C', '血清含有纖維蛋白'), ('D', '血漿的鉀被抗凝劑抓走')], 'B',
      '(B) 對：p.31。(A) 錯：血清不加任何添加物。(C) 錯：血清<strong>沒有</strong>纖維蛋白（凝固時用掉了）。(D) 錯：抗凝劑 EDTA、citrate、oxalate 抓的是鈣，不是鉀。')}
{quiz(5, '（自編，小動物臨床，非講義內容）犬貓的 NT-proBNP 檢驗常指定用黃頭管（血清分離管），下列何者不是合理的原因？', [('A', '檢驗用血清，凝膠隔板可把血清與血球分開'), ('B', '胜肽可能被血液中的蛋白酶分解，血清盡早與血球分開比較穩定'), ('C', '免疫分析可能被 EDTA 等抗凝劑干擾'), ('D', '黃頭管含有大量的鉀，可以提高 NT-proBNP 的數值')], 'D',
      '(D) 不是原因（本題答案）：黃頭管不是用來加鉀的，血清的鉀較高是因為凝固時血球釋出，跟 NT-proBNP 的數值無關（' + P('現場調查', 31) + '）。(A)(B)(C) 都是常見的原因（補充）；實際要求以各實驗室的採檢手冊為準。')}
"""))


# ── 各章讀書補充Note索引（自動掃描期末範圍各頁的黃框 Note）──
def note_index():
    rows = []
    for f in sorted(glob.glob(D + 'week*.html')) + [D + '疫苗與防治概念.html']:
        name = os.path.basename(f)[:-5]
        m = re.match(r'week(\d+)_(.*)', name)
        if m and int(m.group(1)) < 13:
            continue
        s = open(f, encoding='utf-8').read()
        secs = [(x.start(), x.group(1)) for x in re.finditer(r'id="section-([\w\-]+)"', s)]
        for x in re.finditer(r'<details class="alert alert-warn study-note"[^>]*>\s*<summary[^>]*>(.*?)</summary>', s, re.S):
            sid = [k for p, k in secs if p < x.start()][-1]
            title = re.sub(r'^讀書補充Note\s*-\s*', '', re.sub(r'<[^>]+>', '', x.group(1))).strip()
            where = f'第 {int(m.group(1))} 份：{m.group(2)}' if m else name
            rows.append([where, W(name, sid, title)])
    return rows


# ── 組頁 ──
# 7 ─ 多處發炎：大腸桿菌 vs 沙門氏菌 ─────────────────────────
TOPICS.append(('ecoli_sal', '多處發炎：大腸桿菌 vs. 沙門氏菌（心臟、關節）', '🔀',
    '心包、肝包膜一層白色纖維素膜（纖維素性漿膜炎）→ 大腸桿菌；心、肺、肝上一顆顆白色結節＋2–3 週齡雛雞白色下痢 → 雛白痢（<em>S.</em> Pullorum）。',
    '期末第 24、29 份；也連到第 27、31 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>兩個病都會「心臟＋關節＋多器官」一起發炎，所以容易混。分法：<strong>病變長相</strong>＋<strong>年齡</strong>＋<strong>培養</strong>。</li>
          <li><strong>大腸桿菌症（<em>E. coli</em>，APEC）</strong>：各年齡；<strong>纖維素性</strong>心包炎＋心肌炎、肝包膜炎、氣囊炎（心臟、肝臟表面一層<strong>白色纖維素膜</strong>）；關節炎與骨髓炎是敗血症的<strong>後遺症</strong>。</li>
          <li><strong>雛白痢（<em>S.</em> Pullorum）</strong>：<strong>2–3 週齡雛雞</strong>；肝、脾、肺、心、肌胃、腸腫大並有<strong>白色壞死點到灰白色結節（肉芽腫）</strong>；跗關節腫、跛行；<strong>白色下痢、死亡率近 100%</strong>。</li>
          <li>培養：MacConkey 上 <strong>大腸桿菌粉紅（發酵乳糖）、沙門氏菌無色</strong>。</li>
        </ol>
      </div>
      <h3>對照表<span class="lv lv-must">必考</span></h3>
{table(['', '大腸桿菌症（<em>E. coli</em>）', '雛白痢（<em>S.</em> Pullorum）'], [
    ['好發年齡', '各年齡；宿主易感時發病（誘因：黴漿菌、免疫抑制、氨氣、緊迫）', '<strong>2–3 週齡雛雞</strong>（成雞多無症狀帶菌）'],
    ['心臟', '<strong>纖維素性心包炎＋心肌炎</strong>：表面覆蓋白色纖維素', '心臟表面<strong>灰白色結節</strong>（肉芽腫）'],
    ['關節', '敗血症後遺症：<strong>關節炎、骨髓炎、滑膜炎、腱鞘炎</strong>', '<strong>跗關節腫</strong>、跛行；關節有白至黃色乾酪樣滲出物'],
    ['其他部位', '肝包膜炎、<strong>氣囊炎</strong>、腦膜炎、全眼球炎、臍炎、輸卵管炎、Hjarre\'s 肉芽腫', '肝、脾、肺、肌胃、腸的<strong>白色壞死點／結節</strong>；失明；卵黃囊吸收不良'],
    ['糞便與死亡', '不一定下痢；氣囊病、敗血症為主', '<strong>白色下痢</strong>（含大量尿酸鹽）、高峰在孵出後 2–3 週、死亡率近 100%'],
    ['傳播', '<strong>種蛋糞便汙染</strong>最重要；也經蛋', '<strong>經卵巢垂直傳播</strong>；宿主特異、無運動性'],
    ['MacConkey', '<strong>粉紅</strong>（乳糖發酵）；EMB 金屬光澤', '<strong>無色</strong>（不發酵乳糖）；XLD 紅色帶黑心'],
    ['一句話', '纖維素性<strong>漿膜炎</strong>', '多器官<strong>白色結節</strong>'],
])}
      <p>講義來源：{W('week29_大腸桿菌症', 'systemic', '第 29 份：全身型')}、{W('week24_沙門氏菌感染症', 'pullorum', '第 24 份：雛白痢')}。</p>
      <h3>怎麼分：先看三件事</h3>
      <ol>
        <li><strong>是一層膜還是一顆顆結節？</strong>覆蓋在心臟、肝臟表面的白色<strong>纖維素膜</strong> → 大腸桿菌（或鴨的 RA）；組織裡長出<strong>圓形白色結節</strong> → 雛白痢。</li>
        <li><strong>幾週齡？有沒有白色下痢？</strong>2–3 週齡雛雞、白色下痢、死亡近 100% → 雛白痢；氣囊炎＋心包炎＋肝包膜炎、尤其前面有黴漿菌或呼吸道病 → 大腸桿菌（CCRD）。</li>
        <li><strong>培養</strong>：MacConkey 粉紅 → 大腸桿菌；無色 → 沙門氏菌。</li>
      </ol>
      <div class="alert alert-info"><div class="alert-label">資訊</div><p>還有第三個會跟它們混的：<strong>家禽傷寒（<em>S.</em> Gallinarum）</strong>是成禽、貧血、肝腫大易碎、青銅色；鴨的纖維素性心包炎、肝包膜炎、氣囊炎要想到 <strong>RA</strong>（{W('week27_傳染性漿膜炎', 'sign', '第 27 份')}）。「大腸桿菌有哪幾型、對腸道傷害有什麼差別」另做在<a href="../../國考/專題/大腸桿菌致病型.html">國考專題：大腸桿菌致病型</a>。</p></div>
      <h3>看圖題（模擬考 F14）：白膜蓋在心、肝表面，雞想「MG 開門、大腸桿菌進來」<span class="lv lv-must">必考</span></h3>
      <p><strong>先看照片怎麼判讀</strong>：白色膜蓋在心臟和肝臟的<strong>表面</strong>，撥開底下的肝是正常深紫色，沒有壞死點。這是<strong>漿膜</strong>的纖維素性滲出：心包炎（常伴心肌炎）、肝包膜炎，通常還有氣囊炎，合稱<strong>多發性漿膜炎</strong>（{P('大腸桿菌症', 22)}、{P('大腸桿菌症', 29)}）。和肝實質的壞死點、菊花狀壞死不同（見本頁「肝臟壞死灶與結節」）。</p>
      <h4>雞：為什麼是 MG 之後長大腸桿菌（呼吸道源敗血症＝氣囊病）</h4>
      <ol>
        <li><strong>MG 先打壞氣管纖毛</strong>：氣管纖毛幾乎完全被破壞（{P('黴漿菌症', 27)}）。纖毛平常像掃把，把吸進來的灰塵和細菌掃出去。</li>
        <li><strong>灰塵裡大量大腸桿菌</strong>：每克 10<sup>5</sup>–10<sup>6</sup>（{P('大腸桿菌症', 15)}）；纖毛壞了，菌就一路吸到<strong>氣囊</strong>。</li>
        <li><strong>氣囊緊貼心包與肝</strong>：菌在氣囊繁殖、擴散到旁邊的漿膜 → <strong>氣囊炎＋心包炎＋肝包膜炎</strong>（{P('大腸桿菌症', 23)}：亞急性多發性漿膜炎）。</li>
        <li>時間：MG 感染後 <strong>12–16 天</strong>對 <em>E. coli</em> 易感性增加，至少持續 <strong>30 天</strong>（{P('大腸桿菌症', 23)}）；MG＋<em>E. coli</em>＝<strong>CCRD</strong>（國考 111-2 #24）。</li>
      </ol>
      <ul>
        <li><strong>宿主比細菌毒力更重要</strong>（{P('大腸桿菌症', 12)}）：正常雞很能抵抗大腸桿菌，要有東西先破壞屏障。MG 最典型；IB、ND 疫苗反應、氨氣、灰塵也會打壞纖毛（補充）。</li>
        <li><strong>採樣</strong>：病變處分離純菌；雞死後腸道菌擴散很快，可採<strong>骨髓</strong>（{P('大腸桿菌症', 33)}）。</li>
      </ul>
      <h4>鴨：同樣病變先想 RA</h4>
{table(['', '傳染性漿膜炎（RA）', '鴨的大腸桿菌症'], [
    ['年齡', '<strong>4 週內</strong>幼鴨、幼鵝', '各年齡'],
    ['病變', '多發性<strong>纖維素性</strong>漿膜炎（心外膜、肝包膜、氣囊）', '同樣的纖維素性漿膜炎'],
    ['多的線索', '<strong>神經症狀</strong>：斜頸、頭頸震顫（' + P('傳染性漿膜炎', 10) + '）', '—'],
    ['MacConkey', '<strong>不長</strong>；要血液瓊脂＋gentamicin、10% CO<sub>2</sub>', '<strong>粉紅</strong>'],
    ['抹片', '兩端濃染', '均質染色'],
])}
      <p>記法：<strong>看到器官表面蓋白膜：雞先想「MG 開門、大腸桿菌進來」，鴨先想 RA。</strong></p>
      <h3>國考怎麼考</h3>
      <div class="alert alert-info"><div class="alert-label">國考</div>
        <p>「雛雞心臟或肺臟白色結節的主要病原」→ <em>S.</em> Pullorum（106-1，見 {W('week24_沙門氏菌感染症', 'dx', '第 24 份')}）；「最常與家禽黴漿菌複合感染造成心包炎、肝包炎和氣囊炎」→ 大腸桿菌（111-2 #24）；「Hjarre's disease」→ 大腸桿菌（100-2、107-2）。</p>
      </div>
      <h3>練習題</h3>
{quiz(1, '（自編）2 週齡雛雞白色下痢、死亡率高，剖檢見心臟表面與肺有灰白色結節、跗關節腫。培養物在 MacConkey 上長出無色菌落。最可能是？', [('A', '大腸桿菌'), ('B', '<em>Salmonella</em> Pullorum'), ('C', '<em>S.</em> Gallinarum'), ('D', '<em>Pasteurella multocida</em>')], 'B',
      '(B) 對：2–3 週齡、白色下痢、多器官白色結節、關節腫、MacConkey 無色 → 雛白痢（' + W('week24_沙門氏菌感染症', 'pullorum', '第 24 份') + '）。(A) 錯：大腸桿菌在 MacConkey 是粉紅色，病變是纖維素膜而非結節。(C) 錯：家禽傷寒主要在成禽（貧血、青銅色肝）。(D) 錯：<em>P. multocida</em> 不長 MacConkey。')}
{quiz(2, '（自編）肉雞 4 週齡，前面兩週有呼吸道症狀；剖檢見氣囊增厚、心臟與肝臟表面覆蓋白色纖維素膜，關節腫。培養物在 MacConkey 上長出粉紅色菌落。最可能是？', [('A', '大腸桿菌（CCRD 的繼發菌）'), ('B', '<em>S.</em> Pullorum'), ('C', '<em>R. anatipestifer</em>'), ('D', '<em>Av. paragallinarum</em>')], 'A',
      '(A) 對：氣囊炎＋纖維素性心包炎＋肝包膜炎＋粉紅色菌落＝大腸桿菌；前面的呼吸道病（黴漿菌、病毒）是誘因（' + W('week29_大腸桿菌症', 'systemic', '第 29 份') + '）。(B) 錯：雛白痢是 2–3 週齡雛雞、無色菌落、結節病變。(C) 錯：RA 是幼鴨鵝，且不長 MacConkey。(D) 錯：傳染性鼻炎是臉腫鼻涕、不長 MacConkey。')}
{quiz(3, '（自編）關於雞的「多處發炎」，下列何者正確？', [('A', '大腸桿菌症與雛白痢都以 2–3 週齡雛雞為主、都有白色下痢'), ('B', '大腸桿菌症的心臟病變是纖維素性心包炎，雛白痢是心臟表面的灰白色結節'), ('C', '兩者在 MacConkey 上都長粉紅色菌落'), ('D', '兩者的關節病變都是主要症狀，所以無法區分')], 'B',
      '(B) 對：一個是纖維素膜、一個是肉芽腫結節。(A) 錯：白色下痢、2–3 週齡是雛白痢的特徵；大腸桿菌症各年齡都可發病。(C) 錯：沙門氏菌長無色菌落。(D) 錯：可以依病變型態、年齡、培養區分。')}
{quiz(4, '（模擬考 F14 改）5 週齡肉雞心臟與肝臟表面覆蓋白色滲出物、氣囊混濁。下列敘述何者<strong>錯誤</strong>？', [('A', '病變是肝實質的多發性白色壞死點'), ('B', 'MG 破壞纖毛後，雞對 <em>E. coli</em> 易感性增加'), ('C', '同樣病變在 3 週齡小鴨要先想 RA'), ('D', '採樣可採骨髓，避免死後腸道菌汙染')], 'A',
      '(A) 錯（本題答案）：白膜蓋在<strong>表面</strong>，是纖維素性心包炎與肝包膜炎，不是實質壞死（' + P('大腸桿菌症', 22) + '）。(B) 對：MG 感染後 12–16 天易感性增加（' + P('大腸桿菌症', 23) + '）。(C) 對：4 週內幼鴨的纖維素性漿膜炎＝RA。(D) 對：' + P('大腸桿菌症', 33) + '。')}
"""))

# 8 ─ 偽膜：有沒有、好不好剝 ───────────────────────────────
W04, W13, W20, W21, W22, W30x = 'week04_傳染性喉頭氣管炎', 'week13_黴菌感染症', 'week20_禽痘', 'week21_水禽疾病一', 'week22_水禽疾病二', 'week30_梭菌感染症'
TOPICS.append(('membrane', '偽膜：哪些病有、好不好剝、為什麼', '🩹',
    '偽膜好不好剝，看它「蓋在表面」還是「長進壞死的組織裡」：禽痘白喉型、壞死性腸炎黏得牢，硬剝會流血；ILT、念珠菌的偽膜一撥就掉。',
    '期中第 4 份；期末第 13、20、21、22、30 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>偽膜（pseudomembrane）</strong>不是真的膜，是<strong>纖維素＋壞死細胞＋炎症細胞（有時加上病原）</strong>在黏膜表面凝成的一層（補充）。</li>
          <li><strong>好不好剝取決於壞死有多深</strong>：只在表面、底下黏膜還完整 → <strong>一撥就掉</strong>；上皮整層壞死、纖維素網長進底下的固有層 → <strong>黏得牢，硬剝會撕下組織、留下出血潰瘍</strong>（補充，見圖）。</li>
          <li>講義明寫<strong>不易剝落</strong>的：<strong>禽痘白喉型</strong>（{P('禽痘', 37)}）、<strong>壞死性腸炎</strong>「緊密黏附」的 Turkish towel（{P('梭菌感染症', 27)}）。講義明寫<strong>易剝落</strong>的：<strong>ILT</strong>（{P('禽痘', 37)}）、<strong>念珠菌病</strong>（{P('黴菌感染症', 33)}）。</li>
          <li>喉頭氣管有黃白色偽膜時，三個病要分：<strong>禽痘白喉型</strong>（不易剝、細胞質內包涵體）、<strong>ILT</strong>（易脫落、核內包涵體、咳血）、<strong>維生素 A 缺乏</strong>（無包涵體、上皮化生）。</li>
        </ol>
      </div>
      <h3>為什麼有的好剝、有的不好剝<span class="lv lv-know">理解</span></h3>
      <figure class="tp-fig">{fig_membrane()}<figcaption>圖 1　淺層與深層偽膜（示意圖，補充）。左：偽膜蓋在上皮表面，基底膜完整，一撥就掉；右：上皮壞死、纖維素網往下長進固有層，剝下來會帶走組織、碰到血管而出血。</figcaption></figure>
      <ul>
        <li><strong>想成「貼紙」和「長了根的草」</strong>：淺層偽膜像貼紙，只是黏在表面；深層偽膜像長了根，根抓在壞死的組織裡，拔起來會連土（組織）一起帶走（比喻為補充）。</li>
        <li><strong>剝了出不出血</strong>是現場最實用的判斷：底下黏膜完整 → 不太出血；底下已經是壞死、潰瘍 → 剝了出血。</li>
        <li>病理學上常把牢固黏附、剝了會潰瘍的稱 diphtheritic membrane，鬆鬆蓋著的稱 croupous（補充）；但講義的 ILT 病變也寫 diphtheritic membrane（{W(W04, 'lesions', '第 4 份')}），名詞用法沒那麼嚴格，<strong>考試看「易不易剝落」這句描述就好</strong>。</li>
      </ul>
      <h3>期中＋期末範圍：哪些病有偽膜<span class="lv lv-must">必考</span></h3>
{table(['疾病', '部位', '偽膜長相', '好不好剝', '為什麼（組織）', '一起看的鑑別點'], [
    [W(W20, 'diphtheritic', '禽痘白喉型<br>（wet pox）'), '口腔、鼻腔、舌、喉頭、氣管', '黃白色乾酪樣', '<strong>不易剝落</strong>（' + P('禽痘', 37) + '）；可塞住喉頭窒息', '痘病毒讓上皮<strong>增生</strong>、水腫樣變性後壞死（' + P('禽痘', 52) + '）；病灶是黏膜本身長出來再壞死，不是蓋上去的（連結為推測）', '嗜酸性<strong>細胞質內</strong>包涵體（Bollinger bodies）；常合併皮膚痘'],
    [W(W04, 'lesions', '傳染性喉頭氣管炎<br>（ILT）'), '喉頭、氣管', '乾酪樣物、偽膜、血塊', '<strong>易脫落</strong>（' + P('禽痘', 37) + '）；雞會咳出帶血黏液', '病毒破壞纖毛上皮，壞死脫落的上皮、黏液、血液、纖維素堆在<strong>管腔</strong>（推測：所以蓋在表面、咳得出來）', '嗜酸性<strong>核內</strong>包涵體、融合細胞；病變只在呼吸道'],
    [W(W20, 'dx', '維生素 A 缺乏'), '口腔、食道、氣管', '有時氣管有偽膜', '講義沒寫', '黏液腺的<strong>單層柱狀上皮化生成複層扁平上皮</strong>（' + P('禽痘', 37) + '）；角化物與分泌物堆積（後半補充）', '<strong>沒有包涵體</strong>；營養問題，查飼料'],
    [W(W13, 'canlesion', '念珠菌病'), '<strong>嗉囊</strong>、口腔、食道', '灰白色突起、皺摺；壞死偽膜', '<strong>易剝落</strong>（' + P('黴菌感染症', 33) + '）', '嗉囊是複層扁平上皮；菌絲、酵母和脫落的表層細胞堆在表面（推測）', '鏡檢<strong>菌絲＋酵母（偽菌絲）</strong>；PAS、GMS'],
    [W(W30x, 'ne', '壞死性腸炎（NE）'), '空腸、迴腸', '棕褐到黃綠色偽膜（<strong>Turkish towel</strong>）', '<strong>緊密黏附</strong>（' + P('梭菌感染症', 27) + '）', '腸黏膜嚴重壞死，纖維素與細胞碎屑黏附，<strong>可延伸到黏膜下層與肌層</strong>（' + P('梭菌感染症', 28) + '）', '2–5 週肉雞；跟在球蟲之後'],
    [W(W21, 'dvesign', '鴨瘟（DVE）'), '食道、泄殖腔', '黃色<strong>偽膜性潰瘍</strong>', '講義沒寫', '偽膜底下就是潰瘍，表示壞死已到深層（推測：黏得牢）', '嗜酸性核內包涵體；全身出血、小腸環狀帶出血'],
    [W(W22, 'parvosign', '水禽小病毒（慢性）'), '小腸<strong>腔內</strong>', '<strong>纖維性圓柱</strong>：壞死性偽膜包住腸內容物', '講義沒寫', '纖維素性壞死性腸炎，滲出物在腸腔凝成管狀（推測：可整條拉出）', '嗜鹼性核內包涵體；耐過鴨短嘴吐舌'],
])}
      <p style="font-size:.9em;color:var(--fg-muted)">表中「講義沒寫」的格子，考試不要自己發明答案；「推測」是把講義的組織描述串起來的解釋。</p>
      <div class="alert alert-info"><div class="alert-label">資訊</div><p><strong>長得像但不是偽膜</strong>：盲腸裡的<strong>乾酪樣栓子</strong>（<em>E. tenella</em>、黑頭病）是塞在腸腔的凝塊；心包、肝包膜、氣囊上的白色纖維素（大腸桿菌、RA）是<strong>漿膜</strong>的纖維素性滲出，不是黏膜的偽膜（見本頁「多處發炎」專題）。</p></div>
      <h3>回到 V3：喉頭氣管有偽膜，三步分出來<span class="lv lv-must">必考</span></h3>
      <ol>
        <li><strong>撥撥看</strong>：不易剝落、剝了出血 → 想禽痘白喉型；一撥就掉、雞在咳血 → 想 ILT。</li>
        <li><strong>看包涵體</strong>：<strong>細胞質內</strong>（Bollinger bodies）→ 禽痘（痘病毒在細胞質複製）；<strong>核內</strong>＋融合細胞 → ILT（疱疹病毒在核內複製）；<strong>沒有</strong> → 維生素 A 缺乏。</li>
        <li><strong>看別處</strong>：冠、肉垂、眼周有痘痂 → 禽痘；病變只在呼吸道、咳出帶血黏液 → ILT；全群營養問題、唾液腺黏液腺化生 → 維生素 A 缺乏。</li>
      </ol>
      <p>V3 題目給「不易剝落＋上皮增生＋嗜酸性細胞質內包涵體」，三個線索都指向<strong>禽痘白喉型</strong>（{W(W20, 'dx', '第 20 份鑑別診斷')}）。</p>
      <h3>練習題</h3>
{quiz(1, '（自編）剖檢 3 週齡肉雞，嗉囊黏膜增厚，表面有灰白色、輕輕一刮就掉的偽膜；刮下物直接鏡檢看到菌絲與酵母。最可能是？', [('A', '禽痘白喉型'), ('B', '念珠菌病'), ('C', '維生素 A 缺乏'), ('D', '傳染性喉頭氣管炎')], 'B',
      '(B) 對：嗉囊、易剝落偽膜、菌絲＋酵母是念珠菌病（' + W(W13, 'canlesion', '第 13 份') + '）。(A) 錯：禽痘偽膜在口腔喉頭氣管、不易剝落，鏡檢是細胞質內包涵體不是菌絲。(C) 錯：維生素 A 缺乏沒有病原，組織是上皮化生。(D) 錯：ILT 病變只在呼吸道，不在嗉囊。')}
{quiz(2, '（自編）為什麼禽痘白喉型的偽膜不易剝落？最合理的解釋是：', [('A', '病灶是增生後壞死的黏膜本身，纖維素長進底下的組織'), ('B', '偽膜裡有大量黏液，所以很黏'), ('C', '痘病毒在細胞核內複製，讓細胞黏在一起'), ('D', '偽膜很乾燥，所以很硬')], 'A',
      '(A) 對：痘病毒讓上皮增生、變性再壞死，偽膜和底下組織連在一起，硬剝會撕下組織出血（推測，依講義組織描述串起來）。(B) 錯：黏液多的是 ILT 管腔內的滲出，反而容易咳出。(C) 錯：痘病毒在<strong>細胞質</strong>複製（Bollinger bodies），核內是 ILT。(D) 錯：乾不乾和黏附在哪一層無關。')}
{quiz(3, '（自編）一群蛋雞伸頸呼吸、咳出帶血黏液，喉頭偽膜一撥就掉；組織見融合細胞與嗜酸性核內包涵體。最可能是？', [('A', '禽痘白喉型'), ('B', '傳染性喉頭氣管炎（ILT）'), ('C', '念珠菌病'), ('D', '維生素 A 缺乏')], 'B',
      '(B) 對：咳血、偽膜易脫落、融合細胞＋核內包涵體是 ILT（' + W(W04, 'lesions', '第 4 份') + '）。(A) 錯：禽痘偽膜不易剝落、包涵體在細胞質。(C) 錯：念珠菌在嗉囊、鏡檢菌絲。(D) 錯：沒有包涵體、不會咳血。')}
{quiz(4, '（自編）壞死性腸炎的 Turkish towel 偽膜為什麼「緊密黏附」？', [('A', '因為腸黏膜壞死嚴重，可延伸到黏膜下層與肌層'), ('B', '因為偽膜是由球蟲卵囊構成'), ('C', '因為它在漿膜面'), ('D', '因為肉毒毒素讓腸壁麻痺')], 'A',
      '(A) 對：講義 ' + P('梭菌感染症', 28) + ' 寫腸黏膜嚴重壞死、纖維素與細胞碎屑黏附，可延伸到黏膜下層與肌層，壞死越深偽膜越牢。(B) 錯：球蟲是誘因，偽膜是壞死組織與纖維素。(C) 錯：偽膜在黏膜面（腸腔內）。(D) 錯：肉毒中毒沒有病變，和 NE 是不同的病。')}
"""))

W14, W35, W36 = 'week14_非傳染性疾病', 'week35_器官系統疾病診斷', 'week36_病例討論一'
TOPICS.append(('capd3', '鈣、磷、維生素 D3：生理怎麼調控，缺哪個長怎樣', '🦴',
    '鈣和磷是骨頭的「材料」，D3 是讓腸道吸收材料的「鑰匙」，PTH 只看「血鈣」；所以缺鈣或缺 D3 → 低血鈣 → 副甲狀腺增生，缺磷血鈣不低 → 副甲狀腺小。',
    '期末第 14、35、36 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>骨頭的礦物是<strong>羥基磷灰石（hydroxyapatite）＝鈣＋磷</strong>，兩個都要夠才會礦化，缺一個就骨軟、生長板增厚（{P('非傳染性疾病', 14)}）。</li>
          <li><strong>維生素 D3 不是材料，是鑰匙</strong>：促進<strong>鈣、磷在腸道吸收</strong>、促進鈣在骨質沉積（{P('非傳染性疾病', 15)}）；要經過<strong>肝 → 腎</strong>兩次加工才有活性（補充）。</li>
          <li><strong>副甲狀腺素（parathyroid hormone, PTH）只看血鈣</strong>：血鈣低 → PTH ↑ → 拆骨頭、腎臟留鈣排磷、腎臟活化更多 D3，三招都在「把血鈣拉回來」（補充）。</li>
          <li>所以：<strong>缺鈣、缺 D3 → 低血鈣 → PTH 一直被叫 → 副甲狀腺增生</strong>；<strong>缺磷 → 血鈣不低 → PTH 沒被叫 → 副甲狀腺小</strong>（講義結論 {P('非傳染性疾病', 14)}，機轉為補充）。</li>
          <li>生長板：缺鈣／D3 卡在「軟骨細胞長不大」→ 增殖區厚、<strong>血管幾乎進不來</strong>；缺磷卡在「長大的軟骨清不掉」→ 肥大區厚、<strong>血管有進來</strong>。</li>
        </ol>
      </div>
      <h3>先認識四個角色<span class="lv lv-know">理解</span></h3>
{table(['角色', '本質', '從哪來', '做什麼', '缺了'], [
    ['<strong>鈣（Ca）</strong>', '礦物材料', '飼料（石灰石、貝殼粉）', '骨的羥基磷灰石；血鈣也管神經肌肉收縮、蛋殼（補充）', '低血鈣 → PTH ↑'],
    ['<strong>磷（P）</strong>', '礦物材料', '飼料；植物裡的磷多是<strong>植酸磷（phytate）</strong>，雞利用差，所以飼料要補無機磷或加植酸酶（補充）', '骨的羥基磷灰石；ATP、細胞膜磷脂（補充）', '低血磷；血鈣不低'],
    ['<strong>維生素 D3</strong>', '激素「原料」（本身沒活性）', '<strong>皮膚照紫外光</strong>合成、飼料（' + P('非傳染性疾病', 15) + '）；雞利用 D2 遠不如 D3，飼料用 D3（補充）', '活化後讓<strong>腸道吸收鈣和磷</strong>、鈣在骨沉積（' + P('非傳染性疾病', 15) + '）', '鈣、磷都吸收不到 → 低血鈣為主'],
    ['<strong>PTH</strong>', '激素', '副甲狀腺', '血鈣低時分泌：拆骨、腎留鈣排磷、腎活化 D3（補充）', '（本頁不討論）'],
])}
      <h3>調控怎麼運作<span class="lv lv-know">理解</span></h3>
      <figure class="tp-fig">{fig_capd3()}<figcaption>圖 1　鈣、磷、D3、PTH 的調控關係（示意圖，補充；一般生理學，禽類細節以講義為準）。紅色虛線：血鈣下降刺激副甲狀腺；藍線：PTH 的三個作用；咖啡線：D3 活化與骨的礦化／釋出。</figcaption></figure>
      <ol>
        <li><strong>D3 要活化兩次</strong>：皮膚（UV）或飼料來的 D3 → 肝臟加一個 OH 成 25(OH)D3 → 腎臟的 1α-羥化酶再加一個 OH 成 <strong>1,25(OH)₂D3（calcitriol，活性 D3）</strong>。所以<strong>光照不足、飼料 D3 不足、消化道病吸收不良</strong>都會造成 D3 缺乏（誘因見 {P('非傳染性疾病', 15)}）。</li>
        <li><strong>① 活性 D3 → 腸道多吸收鈣和磷</strong>：這是 D3 最主要的工作；缺 D3 等於材料吃進去卻吸收不到。</li>
        <li><strong>血鈣下降 → 副甲狀腺分泌 PTH</strong>。PTH 有三招：
          <ul>
            <li><strong>② 叫腎臟活化更多 D3</strong> → 腸道多吸收鈣（間接）。</li>
            <li><strong>③ 骨吸收（拆骨頭）</strong>：把骨裡的鈣和磷一起放回血液 → 血鈣回來，但骨變軟。</li>
            <li><strong>④ 腎小管留鈣、排磷</strong>：因為拆骨時磷也一起放出來，把磷排掉，血中「鈣×磷」才不會太高而亂沉積（補充）。</li>
          </ul></li>
        <li><strong>血磷低本身也會刺激腎臟活化 D3</strong>（不經 PTH），讓腸道多吸收磷（補充）。</li>
        <li><strong>礦化要「鈣×磷」夠高</strong>：兩個都夠，羥基磷灰石才會在軟骨基質、類骨質上沉積；只有一個高沒有用（補充，見 {W(W14, 'rickets', '第 14 份 Note 第 5 點')}）。</li>
      </ol>
      <div class="alert alert-info"><div class="alert-label">重點</div><p>記一句話：<strong>PTH 是「血鈣」的警報器，不管血磷</strong>。這句話就能推出為什麼缺鈣、缺 D3 時副甲狀腺增生，缺磷時不會。</p></div>
      <h3>用調控圖推：缺哪個會怎樣<span class="lv lv-must">必考</span></h3>
{table(['', '缺鈣', '缺 D3', '缺磷'], [
    ['第一步', '飼料鈣不夠', '腸道吸收<strong>鈣和磷</strong>都下降', '飼料磷不夠（或鈣太多把磷綁住）'],
    ['血鈣', '<strong>↓</strong>', '<strong>↓</strong>', '<strong>正常或偏高</strong>'],
    ['血磷', '可能 ↓（PTH 讓腎排磷）', '↓', '<strong>↓</strong>'],
    ['PTH', '<strong>↑</strong>（警報響）', '<strong>↑</strong>（警報響）', '<strong>不升</strong>（血鈣沒掉，警報不響）'],
    ['副甲狀腺', '<strong>增生</strong>（' + P('非傳染性疾病', 14) + '）', '<strong>增生</strong>（' + P('非傳染性疾病', 14) + '）', '<strong>小</strong>（' + P('非傳染性疾病', 14) + '）'],
    ['骨', '軟；PTH 還在拆骨，更軟', '軟；同左', '軟'],
    ['生長板增厚的區域', '增殖／前肥大區', '增殖／前肥大區', '<strong>肥大區</strong>'],
    ['血管侵入軟骨', '<strong>幾乎沒有</strong>（' + P('非傳染性疾病', 14) + '）', '<strong>幾乎沒有</strong>', '<strong>有</strong>（' + P('非傳染性疾病', 14) + '）'],
])}
      <ul>
        <li><strong>為什麼缺鈣和缺 D3 長一樣</strong>：缺 D3 的結果就是「吃進去的鈣吸收不到」，對身體來說等於缺鈣，同樣低血鈣、同樣 PTH ↑。講義原文：「病變與鈣 &amp; vit D3 缺乏相似，但與磷缺乏不同」（{P('非傳染性疾病', 14)}）。</li>
        <li><strong>為什麼缺磷時血鈣不低</strong>：血磷低 → 腎臟活化更多 D3 → 腸道鈣吸收也增加；加上鈣沒有被磷拉去沉積到骨，留在血裡。所以 PTH 不升，甚至被壓低（補充）。</li>
        <li><strong>鈣太多 ≈ 缺磷</strong>：飼料鈣過多會在腸道和磷結合、減少磷吸收，造成相對性缺磷，病變和缺磷一樣（Long 等人的實驗；見 {W(W14, 'rickets', '第 14 份 Note')}）。所以講義說的是「缺乏<strong>或不平衡</strong>」（{P('非傳染性疾病', 14)}）。</li>
      </ul>
      <h3>生長板為什麼不一樣<span class="lv lv-know">理解</span></h3>
      <p>長骨變長靠<strong>軟骨內骨化（endochondral ossification）</strong>，像一條生產線：軟骨細胞<strong>增殖</strong> → <strong>肥大</strong> → 基質<strong>礦化</strong> → 肥大細胞死掉、<strong>血管從幹骺端長進來</strong> → 軟骨被吸收、換成骨。卡在哪一站，那一站的細胞就堆積、生長板就變厚。</p>
{table(['', '缺鈣／D3', '缺磷'], [
    ['卡在哪一站', '<strong>增殖 → 肥大</strong>：軟骨細胞延遲長大（補充）', '<strong>肥大 → 被清除</strong>：肥大細胞長大了，但基質不礦化、細胞清不掉（補充）'],
    ['堆積的區域', '增殖／前肥大區', '<strong>肥大區</strong>（講義 ' + P('非傳染性疾病', 21) + ' 圖 B：磷缺乏肥大區明顯變寬）'],
    ['血管', '叫血管進來的是<strong>肥大軟骨</strong>；肥大細胞很少 → 血管<strong>幾乎沒有</strong>進來（推測：哺乳類 VEGF 資料）', '肥大細胞有 → 血管<strong>有</strong>進來，只是軟骨沒礦化，換不成骨'],
    ['磷特別的地方', '—', '磷酸根除了是材料，也會<strong>誘導肥大軟骨細胞凋亡</strong>；低血磷時細胞死不掉、清不掉（小鼠資料，禽類未查證）'],
])}
      <p>生長板三區的示意圖與文獻在 {W(W14, 'rickets', '第 14 份佝僂病的讀書補充Note')}（自繪圖：正常、鈣／D3 缺乏、磷缺乏三欄對照）。</p>
      <h3>在其他講義出現的地方<span class="lv lv-know">理解</span></h3>
      <ul>
        <li><strong>佝僂病（幼禽）</strong>：軟骨、胸骨彎曲、肋骨與脊椎交接處串珠狀腫大、脛骨生長板增厚、站立不穩（{P('非傳染性疾病', 16)}，{W(W14, 'rickets', '第 14 份')}）；治療給維生素 D3、平衡鈣磷（{W(W35, 'locomotor', '第 35 份跛腳')}，{P('器官系統疾病診斷', 89)}）。</li>
        <li><strong>籠飼蛋雞疲勞症（cage layer fatigue）</strong>：產蛋母雞缺鈣，骨質疏鬆（{P('器官系統疾病診斷', 89)}）；AAAP 病例：45 週齡蛋雞突然大量死亡，喙、肋骨、胸骨變軟，<strong>低血鈣</strong>（{W(W36, 'aaap', '第 36 份病例 9')}）。蛋殼幾乎全是碳酸鈣，產蛋雞每天要搬大量鈣，飼料鈣跟不上就拆骨頭（補充）。</li>
        <li><strong>骨軟化</strong>（成禽）：講義列「磷不平衡」（{P('器官系統疾病診斷', 89)}）；生長板已關閉，所以只有骨軟，沒有生長板增厚（補充）。</li>
        <li><strong>里奧病毒吸收不良症</strong>：腸道吸收差 → 也可能出現佝僂病（{W(W35, 'locomotor', '第 35 份')}）；對應講義「消化道疾病影響 D3 吸收」的誘因（{P('非傳染性疾病', 15)}）。</li>
      </ul>
      <h3>練習題</h3>
{quiz(1, '（自編）一群 3 週齡肉雞腳軟、胸骨彎曲。剖檢副甲狀腺明顯增大，脛骨生長板增厚，組織見幾乎沒有血管侵入軟骨。最不可能的原因是？', [('A', '飼料鈣不足'), ('B', '飼料維生素 D3 不足'), ('C', '雞舍光照不足、飼料 D3 偏低'), ('D', '飼料磷不足')], 'D',
      '(D) 對（最不可能）：缺磷時血鈣不低，PTH 不升，副甲狀腺<strong>小</strong>，而且血管<strong>有</strong>侵入軟骨（' + P('非傳染性疾病', 14) + '）。(A)(B) 錯：缺鈣、缺 D3 都會低血鈣 → PTH ↑ → 副甲狀腺增生、幾乎沒有血管侵入，正好符合。(C) 錯：光照不足讓皮膚合成 D3 減少，是 D3 缺乏的誘因（' + P('非傳染性疾病', 15) + '）。')}
{quiz(2, '（自編）為什麼維生素 D3 缺乏的病變與鈣缺乏相似？', [('A', 'D3 是羥基磷灰石的成分'), ('B', 'D3 缺乏讓腸道吸收鈣（和磷）下降，結果同樣是低血鈣、PTH 上升'), ('C', 'D3 缺乏會直接破壞副甲狀腺'), ('D', 'D3 缺乏會讓腎臟大量排鈣')], 'B',
      '(B) 對：D3 的工作是促進腸道吸收鈣、磷（' + P('非傳染性疾病', 15) + '）；缺 D3 等於吃了鈣也吸收不到，身體看到的是低血鈣，所以副甲狀腺一樣增生。(A) 錯：羥基磷灰石只有鈣、磷（和 OH），D3 不是材料。(C) 錯：副甲狀腺是被低血鈣刺激而<strong>增生</strong>，不是被破壞。(D) 錯：PTH 升高反而讓腎臟<strong>留鈣</strong>、排磷。')}
{quiz(3, '（自編）飼料中鈣含量過高，最可能出現哪一種病變？', [('A', '和缺磷相似：副甲狀腺小、血管有侵入軟骨'), ('B', '和缺鈣相似：副甲狀腺增生'), ('C', '完全不影響骨頭'), ('D', '維生素 E 缺乏的腦軟化')], 'A',
      '(A) 對：鈣太多會在腸道和磷結合，減少磷吸收，造成相對性缺磷；Long 等人的實驗中，鈣過多組和磷缺乏組病變相同（' + W(W14, 'rickets', '第 14 份 Note') + '）。(B) 錯：鈣多不會低血鈣，PTH 不升。(C) 錯：講義寫佝僂病是缺乏<strong>或不平衡</strong>（' + P('非傳染性疾病', 14) + '）。(D) 錯：腦軟化是維生素 E／硒缺乏。')}
{quiz(4, '（自編）PTH 分泌增加時，下列何者<strong>錯誤</strong>？', [('A', '骨吸收增加，釋出鈣和磷'), ('B', '腎臟活化更多維生素 D3'), ('C', '腎小管排出更多鈣'), ('D', '腎小管排出更多磷')], 'C',
      '(C) 錯（本題答案）：PTH 讓腎小管<strong>留鈣</strong>、排磷，目的是把血鈣拉回來（補充，見本專題圖 1）。(A) 對：拆骨把鈣、磷一起放出。(B) 對：PTH 促進腎臟 1α-羥化酶，生成活性 D3，間接增加腸道鈣吸收。(D) 對：拆骨也放出磷，排掉磷可避免鈣×磷過高。')}
{quiz(5, '（自編）45 週齡籠飼蛋雞突然大量死亡，趴下、麻痺，喙、肋骨、胸骨變軟、骨質疏鬆，血鈣低。最可能是？', [('A', '佝僂病'), ('B', '籠飼蛋雞疲勞症'), ('C', '脛骨軟骨發育不良'), ('D', '白肌病')], 'B',
      '(B) 對：產蛋母雞缺鈣、骨質疏鬆、低血鈣是籠飼蛋雞疲勞症（' + P('器官系統疾病診斷', 89) + '；' + W(W36, 'aaap', '第 36 份病例 9') + '）。(A) 錯：佝僂病是<strong>幼禽</strong>，看生長板增厚（' + P('非傳染性疾病', 14) + '）。(C) 錯：脛骨軟骨發育不良是膝關節腫大變形，多見於快速生長的肉雞。(D) 錯：白肌病是維生素 E／硒缺乏的肌肉病變。')}
"""))

TOPICS.append(('antifungal', '硫酸銅與 nystatin：各做什麼、為什麼麴菌病和念珠菌病用法不同', '💊',
    '兩個都是抗黴菌，差在用在哪：麴菌病處理墊料減少孢子（預防），念珠菌病硫酸銅加飲水直接碰到嗉囊病灶；nystatin 是多烯類、打麥角固醇、口服不吸收。',
    '期末第 13 份（p.28、p.31、p.39）', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>麴菌病</strong>：好發季節墊料先用 <strong>nystatin＋硫酸銅處理</strong>（{P('黴菌感染症', 28)}）；目的是<strong>減少環境孢子</strong>，已發病的雞<strong>無有效治療藥物</strong>（{P('黴菌感染症', 28)}）。</li>
          <li><strong>念珠菌病</strong>：爆發時<strong>飲水加 2000 倍稀釋硫酸銅</strong>（{P('黴菌感染症', 39)}）；水流過口腔、食道、嗉囊，直接接觸病灶。</li>
          <li><strong>Nystatin</strong>（耐絲菌素）：<strong>多烯類抗黴菌藥</strong>，抓黴菌膜上的<strong>麥角固醇</strong>打洞；<strong>不抗細菌</strong>；<strong>口服幾乎不吸收</strong>，只在消化道作用（補充）。</li>
          <li><strong>硫酸銅</strong>：非特異性消毒、抑黴菌劑；1:2000 ≈ 0.05%；銅對禽類也有毒，倍數要記準（補充）。</li>
        </ol>
      </div>
      <h3>兩個藥是什麼<span class="lv lv-know">理解</span></h3>
{table(['', 'Nystatin（耐絲菌素）', '硫酸銅（CuSO<sub>4</sub>）'], [
    ['類別', '<strong>多烯類（polyene）抗黴菌藥</strong>，和 amphotericin B 同類；<em>Streptomyces noursei</em> 產生', '無機銅鹽；<strong>非特異性</strong>消毒、抑黴菌劑'],
    ['怎麼殺', '抓住黴菌膜上的<strong>麥角固醇（ergosterol）</strong>、打洞 → 離子漏光；動物細胞用膽固醇，所以傷害小', '銅離子破壞黴菌蛋白質與酵素；對細菌、藻類也有作用'],
    ['抗細菌嗎', '<strong>不抗</strong>（細菌膜沒有麥角固醇）', '有一些作用（非特異性）'],
    ['吸收', '<strong>口服幾乎不吸收</strong> → 只在消化道；注射毒性大', '—'],
    ['注意', '打不到肺、氣囊', '<strong>銅對禽類也有毒</strong>；2000 倍 ≈ 0.05%（每公升約 0.5 g）；會腐蝕金屬，用塑膠容器'],
])}
      <p style="font-size:.9em;color:var(--fg-muted)">本表全部是補充（一般藥理），講義只寫用途與倍數。</p>
      <h3>為什麼兩個病用法不同<span class="lv lv-must">必考</span></h3>
{table(['', '麴菌病', '念珠菌病'], [
    ['黴菌在哪', '<strong>環境</strong>：潮濕墊料、飼料的孢子；雞<strong>吸入</strong>到肺、氣囊（外源）', '<strong>雞自己的消化道</strong>：正常菌叢失衡（內源、伺機）；嗉囊、口腔、食道'],
    ['藥用在哪', '<strong>墊料</strong>：nystatin＋硫酸銅（' + P('黴菌感染症', 28) + '）', '<strong>飲水</strong>：2000 倍硫酸銅（' + P('黴菌感染症', 39) + '）'],
    ['目的', '減少孢子 → <strong>預防</strong>吸入', '水直接<strong>接觸</strong>病灶 → 控制爆發'],
    ['已發病能治嗎', '<strong>不能</strong>（' + P('黴菌感染症', 28) + '）', '可以控制'],
    ['其他控制', '墊料乾燥（飼料槽、飲水器旁）、孵化設施消毒', '生物安全、減少緊迫、含碘消毒劑、孵化器與蛋消毒（' + P('黴菌感染症', 39) + '）'],
])}
      <ul>
        <li><strong>麴菌病為什麼治不了</strong>（推測）：病灶在肺與氣囊，而且是<strong>肉芽腫</strong>，藥很難進去；nystatin 口服又不吸收、到不了肺。所以只能從環境端把孢子源頭處理掉。</li>
        <li><strong>念珠菌病為什麼用飲水</strong>：病灶就在消化道表面，喝的水會直接經過口腔、食道、嗉囊。</li>
        <li><strong>念珠菌病不能再加抗生素</strong>：長期用抗菌劑本身就是誘因（{P('黴菌感染症', 31)}），細菌被殺、黴菌少了競爭（見 {W(W13, 'canagent', '第 13 份 Note')}）。</li>
      </ul>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>三種答案要分場合</strong>：① 課堂考照講義：念珠菌病＝<strong>飲水 2000 倍硫酸銅</strong>，nystatin 出現在麴菌病墊料。② 參考書：念珠菌病治療也常寫 <strong>nystatin 拌飼料</strong>（口服不吸收、停在消化道，正好打嗉囊），講義沒寫。③ 國考 102 年第一次第 30 題：念珠菌病控制最有效的藥物官方答案 <strong>Hyamine 1622</strong>（四級銨鹽消毒劑），不是硫酸銅（{W(W13, 'cancontrol', '第 13 份')}）。</p></div>
      <h3>練習題</h3>
{quiz(1, '（自編）依本學期講義，家禽念珠菌病爆發時的控制方法是？', [('A', '飲水添加 2000 倍稀釋硫酸銅'), ('B', '飲水添加 nystatin 與四環黴素'), ('C', '飲水添加 200 倍稀釋硫酸銅'), ('D', '墊料噴灑 nystatin 即可，不需處理飲水')], 'A',
      '(A) 對：' + P('黴菌感染症', 39) + '。(B) 錯：四環黴素是抗生素，長期抗菌劑本身是念珠菌病的誘因（' + P('黴菌感染症', 31) + '）；nystatin 在講義是麴菌病的墊料處理。(C) 錯：倍數錯，200 倍濃度高 10 倍，銅對禽類也有毒。(D) 錯：念珠菌在雞自己的嗉囊，不是墊料來的外源感染。')}
{quiz(2, '（自編）Nystatin 為什麼對麴菌病的肺、氣囊病灶幾乎沒有幫助？', [('A', '口服幾乎不吸收，只在消化道作用，到不了肺'), ('B', '麴菌的細胞膜沒有麥角固醇'), ('C', 'Nystatin 只抗細菌'), ('D', '麴菌是酵母，nystatin 只殺菌絲')], 'A',
      '(A) 對：nystatin 口服不吸收、注射毒性大，所以只能打消化道表面（補充）；講義也寫麴菌病無有效治療（' + P('黴菌感染症', 28) + '）。(B) 錯：黴菌（包括麴菌）的膜都用麥角固醇。(C) 錯：nystatin 只抗黴菌、不抗細菌。(D) 錯：麴菌是菌絲型；念珠菌才有酵母型。')}
{quiz(3, '（自編）講義寫麴菌病「好發季節墊料先用 nystatin 和硫酸銅處理」，目的是什麼？', [('A', '減少墊料中的黴菌孢子，預防雞吸入'), ('B', '治療已發病雞的肺部肉芽腫'), ('C', '補充雞隻缺乏的銅'), ('D', '殺死墊料中的球蟲卵囊')], 'A',
      '(A) 對：麴菌病是外源、吸入墊料或飼料的孢子，處理墊料是從源頭預防（' + P('黴菌感染症', 28) + '）。(B) 錯：講義寫無有效治療藥物。(C) 錯：用途是抗黴菌，不是營養。(D) 錯：nystatin 只抗黴菌。')}
"""))

TOPICS.append(('granuloma', '肉芽腫：跟哪些病有關、白色結節怎麼分', '⚪',
    '肉芽腫是身體把清不掉的病原包起來的慢性炎症；期末四個主角：麴菌病（肺、氣囊）、結核（肝脾腸骨髓、成禽）、雛白痢（雛雞多器官、腦）、Hjarre’s（大腸桿菌：肝、盲腸、腸繫膜）。',
    '期末第 13、24、25、29、35、36 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>肉芽腫（granuloma）</strong>是<strong>慢性炎症</strong>：病原清不掉，巨噬細胞把它一層層包起來；肉眼是<strong>白色到黃白色、硬的結節</strong>（補充）。</li>
          <li>四個主角：<strong>麴菌病</strong>（肺、氣囊，{P('黴菌感染症', 18)}）、<strong>家禽結核病</strong>（肝、脾、小腸、骨髓，{P('家禽結核病', 14)}）、<strong>雛白痢</strong>（雛雞多器官與腦，{P('沙門氏菌感染症', 23)}）、<strong>Hjarre’s disease</strong>（大腸桿菌：肝、盲腸、十二指腸、腸繫膜，{P('大腸桿菌症', 24)}）。</li>
          <li>分法：<strong>看位置、看年齡、看染色</strong>（菌絲＝麴菌；抗酸性＝結核；革蘭氏陰性桿菌＝雛白痢或大腸桿菌）。</li>
          <li><strong>馬立克病的結節是腫瘤</strong>（淋巴球增生），不是肉芽腫。</li>
        </ol>
      </div>
      <h3>肉芽腫是什麼、為什麼會長<span class="lv lv-know">理解</span></h3>
      <figure class="tp-fig">{fig_granuloma()}<figcaption>圖 1　肉芽腫的構造（示意圖，補充）。結核講義的組織照片：中心凝固性壞死、周圍巨噬細胞與巨細胞、淋巴球、外層纖維包被（{P('家禽結核病', 14)}）。</figcaption></figure>
      <ul>
        <li>急性炎症（異嗜球衝過去）清不掉病原時，身體改用<strong>巨噬細胞把它圍起來隔離</strong>，形成肉芽腫；多個巨噬細胞融合成<strong>多核巨細胞</strong>（補充）。</li>
        <li>會造成肉芽腫的病原，共同點是<strong>難清除</strong>（補充）：
          <ul>
            <li><strong>黴菌菌絲</strong>太大，巨噬細胞吞不下（麴菌）。</li>
            <li><strong>細胞壁富含脂質與分枝桿菌酸</strong>，消化不掉（結核，{W(W25, 'etiology', '第 25 份')}）。</li>
            <li><strong>能在巨噬細胞裡存活</strong>（沙門氏菌）。</li>
          </ul></li>
        <li><strong>禽類的膿是乾酪樣的固體</strong>，不像哺乳類是液體，所以病灶常一剖開就是黃白色硬塊（補充）。</li>
      </ul>
      <h3>四個主角<span class="lv lv-must">必考</span></h3>
{table(['疾病', '病原', '結節在哪', '誰、什麼時候', '鑑別點'], [
    [W(W13, 'asplesion', '<strong>麴菌病</strong>'), '<em>Aspergillus fumigatus</em>（黴菌）', '<strong>肺、氣囊、胸膜</strong>：白色粟粒狀顆粒、肉芽腫性肺炎（' + P('黴菌感染症', 18) + '）', '幼禽；<strong>吸入</strong>潮濕墊料中的孢子', '病變內看到<strong>菌絲</strong>（PAS、GMS）；<strong>只有培養陽性不算</strong>（' + P('黴菌感染症', 26) + '）'],
    [W(W25, 'lesion', '<strong>家禽結核病</strong>'), '<em>Mycobacterium avium</em>', '<strong>肝、脾、小腸、骨髓</strong>：大小不一的堅硬黃白色結節', '<strong>成禽</strong>、後院雞；食慾正常但<strong>漸進消瘦</strong>；商用肉雞少見', '<strong>中心凝固性壞死、巨細胞、纖維包被</strong>（' + P('家禽結核病', 14) + '）；<strong>抗酸染色</strong>＋'],
    [W(W24, 'pullorum', '<strong>雛白痢</strong>'), '<em>Salmonella</em> Pullorum', '<strong>多器官</strong>：心、肺、肝、脾、肌胃、腸的白色結節；<strong>腦</strong>肉芽腫（' + P('沙門氏菌感染症', 23) + '）', '<strong>2–3 週齡</strong>雛雞，白色下痢；成雞是<strong>肉芽腫性卵巢炎</strong>', '國考：雛雞心肺白色結節（106-1 #23）、腦部肉芽腫＋神經症狀（107-1 #22）都答 Pullorum'],
    [W(W29, 'systemic', '<strong>Hjarre’s disease</strong><br>（大腸桿菌肉芽腫，coligranuloma）'), '<em>E. coli</em>', '<strong>肝、盲腸、十二指腸、腸繫膜</strong>多發性肉芽腫（' + P('大腸桿菌症', 24) + '）', '雞、火雞', '國考 100-2 #31、107-2 #22：病原是 <em>E. coli</em>'],
])}
      <h3>器官鑑別表裡的肉芽腫（第 35 份）<span class="lv lv-must">必考</span></h3>
{table(['器官', '講義列的原因'], [
    [W(W35, 'intestine', '腸道肉芽腫'), '雛白痢、大腸桿菌、結核（' + P('器官系統疾病診斷', 19) + '）'],
    [W(W35, 'serosa', '肝臟肉芽腫'), '雛白痢、大腸桿菌、耶氏桿菌、糞腸球菌、毛滴蟲（' + P('器官系統疾病診斷', 29) + '）'],
    [W(W36, 'intl', '注射部位'), '菌苗注射部位常見<strong>肉芽腫性肌炎</strong>（出血性肝病症候群病例，' + P('病例討論一', 41) + '）；油質佐劑與菌體留在肌肉裡（後半為補充）'],
])}
      <p>交集最多的是<strong>雛白痢和大腸桿菌</strong>：腸、肝兩張表都有，是最常考的兩個。</p>
      <h3>看到白色結節，三步分出來<span class="lv lv-must">必考</span></h3>
      <ol>
        <li><strong>看位置</strong>：只在<strong>肺、氣囊</strong> → 麴菌病；<strong>肝、脾、腸、骨髓</strong>＋消瘦老雞 → 結核；雛雞<strong>多器官、連心肌和腦</strong> → 雛白痢；<strong>肝、盲腸、腸繫膜</strong> → Hjarre’s。</li>
        <li><strong>看年齡</strong>：雛雞（2–3 週）想雛白痢、幼禽急性呼吸道想麴菌；成禽慢性消瘦想結核。</li>
        <li><strong>看染色</strong>：菌絲 → 麴菌；<strong>抗酸性桿菌</strong> → 結核；革蘭氏陰性桿菌 → 沙門氏菌或大腸桿菌，再用 MacConkey 分（無色＝沙門氏菌、粉紅＝大腸桿菌，見本頁「鑑定與檢驗試驗」）。</li>
      </ol>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>長得像但不是肉芽腫</strong>：<strong>馬立克病</strong>的內臟結節是<strong>腫瘤</strong>（T 淋巴球增生），切面均質、沒有中心壞死與巨細胞（補充）；第 35 份肌胃、胰臟的「結節」也列了 MD、AE（{W(W35, 'intestine', '第 35 份')}）。<strong>黃麴毒素中毒</strong>打肝臟、不會造成肺部肉芽腫（{W(W14, 'afla', '第 14 份')}）。</p></div>
      <h3>練習題</h3>
{quiz(1, '（自編）2 週齡雛雞白色下痢、死亡率高，剖檢心肌、肺、肌胃多處灰白色結節，部分雛雞歪頭、腦有黃白色病灶。最可能是？', [('A', '雛白痢'), ('B', '家禽結核病'), ('C', '麴菌病'), ('D', 'Hjarre’s disease')], 'A',
      '(A) 對：雛雞、白色下痢、多器官白色結節、腦肉芽腫＋神經症狀都是雛白痢（' + P('沙門氏菌感染症', 23) + '；國考 106-1 #23、107-1 #22）。(B) 錯：結核是成禽慢性消瘦。(C) 錯：麴菌結節在肺與氣囊，不會在心肌、肌胃。(D) 錯：Hjarre’s 在肝、盲腸、腸繫膜，不是雛雞急性下痢。')}
{quiz(2, '（自編）後院飼養的老母雞漸進消瘦、胸骨突出但食慾正常；肝、脾、小腸有大小不一的堅硬黃白色結節。抹片最可能看到？', [('A', '抗酸性桿菌'), ('B', '帶分隔的菌絲'), ('C', '革蘭氏陽性成串球菌'), ('D', '嗜酸性核內包涵體')], 'A',
      '(A) 對：家禽結核病，<em>M. avium</em> 抗酸染色陽性（' + W(W25, 'lesion', '第 25 份') + '）。(B) 錯：菌絲是麴菌病，病灶在肺與氣囊。(C) 錯：葡萄球菌是化膿、異嗜球聚集，不是肉芽腫。(D) 錯：包涵體是病毒病。')}
{quiz(3, '（自編）下列哪一個病的「結節」不是肉芽腫？', [('A', '馬立克病'), ('B', '麴菌病'), ('C', '雛白痢'), ('D', '家禽結核病')], 'A',
      '(A) 對：馬立克病內臟結節是淋巴球增生的<strong>腫瘤</strong>，不是發炎（補充）。(B)(C)(D) 錯：三個都是肉芽腫（' + P('黴菌感染症', 18) + '、' + P('沙門氏菌感染症', 23) + '、' + P('家禽結核病', 14) + '）。')}
{quiz(4, '（國考 100-2、107-2）Hjarre’s disease（家禽全身性肉芽腫）的病原是？', [('A', '<em>Escherichia coli</em>'), ('B', '<em>Salmonella</em> Pullorum'), ('C', '<em>Mycobacterium avium</em>'), ('D', '<em>Aspergillus fumigatus</em>')], 'A',
      '(A) 對：Hjarre’s disease＝大腸桿菌肉芽腫（coligranuloma），肝、盲腸、十二指腸、腸繫膜多發性肉芽腫（' + P('大腸桿菌症', 24) + '）。(B)(C)(D) 錯：三者也會造成肉芽腫，但不叫 Hjarre’s。')}
"""))

W17 = 'week17_疫苗與疫苗接種'
TOPICS.append(('vacspread', '疫苗的水平傳播：什麼意思、為什麼 MD 不會', '🔁',
    '活毒疫苗在雞體內複製、排出，傳給同群沒打到的雞＝水平傳播（疫苗在雞群中循環）；IBD、ND、IB、AE 傳得好，MD 幾乎不傳，所以每隻都要打到。',
    '期末第 17、31、36 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>疫苗的水平傳播</strong>：打了<strong>活毒疫苗</strong>的雞，疫苗病毒在體內複製，隨糞便、呼吸道分泌物<strong>排出</strong>，傳給<strong>同一群</strong>沒打到或打不夠的雞。講義叫「<strong>活毒疫苗在雞群中循環</strong>」（{P('疫苗與疫苗接種', 6)}）。</li>
          <li>「水平」＝同一代雞傳雞；「垂直」＝經蛋，母雞傳小雞。<strong>死毒不會複製，沒有東西可以排出去，所以不會水平傳播</strong>。</li>
          <li>循環得好、雞群免疫好：<strong>IBD、ND、IB、AE</strong>；循環差：<strong>MD</strong>；會造成疾病：<strong>AE、H52</strong>（{P('疫苗與疫苗接種', 6)}）。</li>
          <li>歷屆考古（3 次）：「哪種疫苗接種後<strong>幾乎無水平傳播</strong>能力？」答 <strong>MD</strong>（<a href="期末考古.html#section-wang">王 30</a>）。</li>
        </ol>
      </div>
      <h3>為什麼 MD 疫苗不會水平傳播<span class="lv lv-must">必考</span></h3>
      <div class="said"><span class="said-tag">老師上課</span>
        <p><strong>野外 MD 病毒</strong>會在<strong>羽毛毛囊上皮</strong>成熟、釋出，隨皮屑經空氣傳播，所以傳染力很強；<strong>疫苗毒</strong>這種能力低很多，<strong>幾乎不排毒</strong>，所以<strong>每一隻都要打到</strong>（{W(W17, 'immune', '第 17 份')}）。</p>
      </div>
      <p style="font-size:.9em;color:var(--fg-muted)">補充：MD 疫苗多是細胞相關型，必須注射（1 日齡皮下或 in ovo），不像 IBD、ND、IB 這類呼吸道、腸道的活毒疫苗會從黏膜複製後排出。</p>
      <h3>好處與壞處<span class="lv lv-know">理解</span></h3>
{table(['', '內容', '出處'], [
    ['<strong>好處：補打</strong>', '噴霧、飲水沒打到的雞被同伴「補打」，整群免疫比較一致', P('疫苗與疫苗接種', 6)],
    ['<strong>平飼 vs 籠飼</strong>', '平飼時 AE 疫苗毒在雞之間傳，漏喝到的也會被感染；<strong>籠飼傳不開，漏接就是漏接</strong>（水線一端灌疫苗，前段雞喝光、後段不夠）', W(W17, 'immune', '第 17 份老師案例')],
    ['<strong>好處：省劑量</strong>', 'AE 疫苗缺貨時，飲水免疫可水平傳播到全群，依經驗半劑量可能可以；但和禽痘一起翼穿刺的 AE 疫苗，廠商強調不要低於一劑量', P('病例討論一', 31)],
    ['<strong>壞處：疫苗株致病</strong>', 'AE、H52 疫苗株本身會造成疾病；傳到太小、太弱的雞可能發病', P('疫苗與疫苗接種', 6)],
    ['<strong>壞處：反應起伏</strong>', '同一棟沒有一天內打完 → 疫苗病毒在已免疫與未免疫雞之間輪流傳（rolling reaction）', '第 19 份 p.47'],
])}
      <p>更完整的「活毒散毒的好處與風險」與「活毒經蛋傳給小雞為什麼危險」見 <a href="疫苗與防治概念.html#section-spread">疫苗與防治概念第 4 節</a>。</p>
      <h3>別搞混：三種「傳播」<span class="lv lv-must">必考</span></h3>
{table(['說法', '傳的是什麼', '例子'], [
    ['<strong>疫苗的水平傳播</strong>', '<strong>疫苗病毒</strong>，雞傳雞', 'IBD、ND、IB、AE 好；MD 幾乎不傳'],
    ['<strong>疫苗毒經蛋傳播（垂直）</strong>', '<strong>疫苗病毒</strong>，母雞經蛋傳小雞', '種雞<strong>產蛋期不可打 AE、CAV 活毒</strong>，小雞會發病（' + P('病例討論一', 32) + '）'],
    ['<strong>病原的水平傳播</strong>', '<strong>野外病原</strong>，雞傳雞', '「MG <strong>死菌疫苗無法降低產蛋雞水平傳播</strong>」（' + P('黴漿菌症', 43) + '）：打了死菌苗，雞還是會被野外 MG 感染、還會傳給別隻，只是減輕氣囊炎、保住產蛋率'],
])}
      <h3>練習題</h3>
{quiz(1, '（歷屆考古，王 30）下列哪種疫苗接種後幾乎無水平傳播能力？', [('A', 'IB'), ('B', 'IBD'), ('C', 'ND'), ('D', 'MD')], 'D',
      '(D) 對：MD 疫苗毒幾乎不排毒，雞群循環差（' + P('疫苗與疫苗接種', 6) + '）；野外毒才會在羽毛毛囊上皮成熟、隨皮屑傳播（老師上課）。(A)(B)(C) 錯：IB、IBD、ND 活毒會在雞群中循環，雞群免疫好。')}
{quiz(2, '（自編）某種雞場<strong>籠飼</strong>，AE 疫苗從水線一端灌入，後段的雞抗體偏低。最合理的解釋是？', [('A', '籠飼時疫苗毒傳不開，漏喝的雞不會被同伴補打'), ('B', 'AE 疫苗毒完全不會水平傳播'), ('C', 'AE 疫苗是死毒'), ('D', '母源抗體干擾')], 'A',
      '(A) 對：AE 活毒會在雞群循環（' + P('疫苗與疫苗接種', 6) + '），但籠飼雞彼此接觸少，傳不開；前段的雞把疫苗喝光，後段就漏接（第 17 份老師案例）。(B) 錯：AE 平飼時會傳。(C) 錯：講義寫的 AE 是飲水活毒。(D) 錯：種雞 8–16 週齡接種時母源抗體早已消失，而且前段雞正常。')}
{quiz(3, '（自編）「MG 死菌疫苗無法降低產蛋雞水平傳播」這句話的意思是？', [('A', '打了死菌苗的雞仍會被野外 MG 感染並傳給同群'), ('B', '死菌疫苗會從雞身上排出傳給別隻'), ('C', '死菌疫苗會經蛋傳給小雞'), ('D', '死菌疫苗完全無效')], 'A',
      '(A) 對：這裡的水平傳播指<strong>野外 MG</strong> 在雞之間傳（' + P('黴漿菌症', 43) + '）。(B) 錯：死菌不會複製，不會排出。(C) 錯：講的是水平不是垂直。(D) 錯：死菌苗可保護肉雞免於氣囊炎、保護蛋雞產蛋率。')}
"""))

TOPICS.append(('mgms', 'MG vs MS：黴漿菌兩兄弟怎麼分（含數字整理）', '🦵',
    'MG 打呼吸道（CRD、火雞鼻竇炎），MS 打關節滑膜（跗關節、腳墊腫、不化膿）也造成蛋殼尖端變薄；MS 傳得比 MG 快（常 100%）；台灣 MG 有疫苗、MS 沒有。',
    '期末第 31、35、36 份', '2026-12-21', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>MG</strong>（<em>Mycoplasma gallisepticum</em>，敗血性雞黴漿菌）打<strong>呼吸道</strong>：雞的慢性呼吸器病（CRD），加大腸桿菌變 CCRD；火雞傳染性鼻竇炎（{P('黴漿菌症', 7)}）。</li>
          <li><strong>MS</strong>（<em>M. synoviae</em>，滑液囊黴漿菌）打<strong>關節滑膜</strong>：跗關節、腳墊腫，<strong>灰黃色黏稠分泌物、不化膿</strong>；呼吸道常是亞臨床；還有<strong>蛋殼尖端異常</strong>（{P('黴漿菌症', 47)}、{P('黴漿菌症', 70)}）。</li>
          <li>兩個都會<strong>水平＋介蛋（垂直）</strong>傳播；<strong>MS 傳得更快，常 100% 感染</strong>；MS 介蛋傳播在<strong>感染後 4–6 週最高</strong>（{P('黴漿菌症', 51)}）。</li>
          <li>台灣：<strong>MG 有疫苗、MS 無</strong>（{P('黴漿菌症', 70)}）；兩個都靠<strong>無黴漿菌種禽＋生物安全</strong>。</li>
        </ol>
      </div>
      <h3>怎麼記不反：看學名<span class="lv lv-must">必考</span></h3>
{table(['', '學名拆字', '打哪裡', '記法'], [
    ['<strong>MG</strong>', '<em>Mycoplasma <strong>galli</strong>septicum</em>：galli（雞）＋ septicum（敗血）', '<strong>呼吸道</strong>', '<strong>G＝Gas（氣）</strong> → 走呼吸道'],
    ['<strong>MS</strong>', '<em>Mycoplasma <strong>synov</strong>iae</em>：synovia（滑液，synovial fluid）', '<strong>關節滑膜</strong>', '<strong>S＝Synovial（滑膜）</strong> → 病名就叫傳染性滑膜炎'],
])}
      <ul>
        <li><strong>先記 S</strong>：synoviae 直接就是滑液，最不會錯；剩下的呼吸道給 G。一句話：<strong>G 走氣，S 走關節</strong>。</li>
        <li><strong>MS 的三個 S</strong>：<strong>S</strong>ynovitis（滑膜炎，{P('黴漿菌症', 50)}）、<strong>S</strong>hell（蛋殼尖端異常，{P('黴漿菌症', 70)}）、<strong>S</strong>ternum（胸部水腫或創傷，{P('黴漿菌症', 55)}；文獻稱胸部水泡 breast blister，補充）。</li>
        <li>陷阱：MS 也會造成<strong>亞臨床上呼吸道感染與氣囊炎</strong>（{P('黴漿菌症', 47)}），「MS 只侵犯關節」是錯的；MG 比較嚴重、經濟損失最大（{P('黴漿菌症', 8)}）。</li>
        <li>培養（補充）：MS 生長<strong>需要 NAD</strong>、MG 不需要；講義 Frey’s medium 配方加 NAD 就是為了讓 MS 也長得起來。</li>
      </ul>
      <h3>共同點：黴漿菌的基本性質<span class="lv lv-know">理解</span></h3>
      <ul>
        <li><strong>沒有細胞壁</strong>，只有細胞膜 → penicillin 等作用在細胞壁的抗生素<strong>無效</strong>；培養基反而加 penicillin 抑制雜菌（{W(W31, 'general', '第 31 份')}）。</li>
        <li><strong>煎蛋樣（fried egg）菌落</strong>；生長慢（37 °C 3–5 天）；改良 Frey's medium（含豬血清、NAD）。</li>
        <li>宿主外活不久、消毒劑多有效，但<strong>進入宿主很頑固</strong>，康復雞也帶菌（{P('黴漿菌症', 2)}、{P('黴漿菌症', 14)}）。</li>
        <li><strong>抗生素只能壓、不能清</strong>：降低感染與介蛋傳播，但停藥常復發（{P('黴漿菌症', 42)}、{P('黴漿菌症', 69)}）。</li>
        <li>診斷都靠<strong>分離＋PCR＋血清學</strong>（SPA、HI、ELISA）。</li>
      </ul>
      <h3>MG vs MS 對照<span class="lv lv-must">必考</span></h3>
{table(['', 'MG（敗血性雞黴漿菌）', 'MS（滑液囊黴漿菌）'], [
    ['主要打哪', '<strong>呼吸道</strong>', '<strong>關節滑膜</strong>（＋呼吸道、輸卵管／蛋殼）'],
    ['疾病名稱', '雞 <strong>CRD</strong>；＋<em>E. coli</em> → <strong>CCRD</strong>；火雞<strong>傳染性鼻竇炎</strong>（' + P('黴漿菌症', 7) + '）', '<strong>傳染性滑膜炎</strong>；亞臨床上呼吸道感染；合併 ND／IB → 氣囊病（' + P('黴漿菌症', 47) + '）'],
    ['症狀', '囉音、咳嗽、流鼻涕、結膜炎；產蛋下降；火雞眼窩下竇腫（' + P('黴漿菌症', 16) + '）', '先蹲坐 → <strong>跛腳</strong>；雞冠蒼白、生長遲緩；綠色尿酸鹽便（' + P('黴漿菌症', 52) + '）'],
    ['典型病變', '卡他性滲出、<strong>乾酪樣氣囊炎</strong>、肝包膜炎、心包炎、輸卵管炎（' + P('黴漿菌症', 18) + '）', '<strong>跗關節、腳墊、腱鞘</strong>內灰黃色黏稠 → 乾酪樣分泌物；肝脾腎腫大（' + P('黴漿菌症', 54) + '）'],
    ['好發年齡', '肉雞 <strong>4 週齡後</strong>；火雞 8–15 週齡（' + P('黴漿菌症', 16) + '、' + P('黴漿菌症', 17) + '）', '急性：雞 <strong>4–16 週齡</strong>、火雞 10–24 週齡（' + P('黴漿菌症', 50) + '）'],
    ['季節', '冬天較嚴重', '常見於冬季'],
    ['火雞 vs 雞', '<strong>火雞比雞嚴重</strong>', '火雞與雞相似；火雞鼻竇炎中與 <em>M. meleagridis</em> 協同'],
    ['潛伏期', '<strong>6–21 天</strong>（' + P('黴漿菌症', 15) + '）', '<strong>11–21 天</strong>（' + P('黴漿菌症', 51) + '）'],
    ['水平傳播', '氣膠、飛沫，<strong>短距離</strong>（' + P('黴漿菌症', 12) + '）', '與 MG 相似但<strong>更快，常 100%</strong>；終身帶菌（' + P('黴漿菌症', 51) + '）'],
    ['介蛋傳播', '有（經卵巢、介卵）（' + P('黴漿菌症', 13) + '）', '有；<strong>感染後 4–6 週最高</strong>（' + P('黴漿菌症', 51) + '）'],
    ['蛋的問題', '產蛋下降、孵化率降低', '<strong>蛋殼尖端變薄（EAA）</strong>、產蛋下降（' + P('黴漿菌症', 70) + '；' + W(W36, 'limb', '第 36 份') + '）'],
    ['疫苗（台灣）', '<strong>有</strong>：死菌；活菌 F（點眼、點鼻、噴霧）、6/85（噴霧）、TS-11；致病力 F &gt; 6/85、TS-11（' + P('黴漿菌症', 43) + '、' + P('黴漿菌症', 44) + '）', '<strong>無</strong>：MS-H 未核准（' + P('黴漿菌症', 69) + '）'],
    ['國考', 'CRD 病原（97-2 #23、112-2 #28）；火雞竇炎（104-2 #30）；非 MG 疫苗株答 SB1（109-2 #23）', '跛腳、關節滑膜炎（103-2 #30 等）；<strong>無化膿</strong>滑膜炎（103-1 #39）；蛋殼尖端異常（108-1 #29、109-1 #29）'],
])}
      <div class="alert alert-warn"><div class="alert-label">注意</div><p>講義 {P('黴漿菌症', 69)} 寫「<strong>MS-H 死菌疫苗</strong>」；但一般文獻中 MS-H 是<strong>溫度敏感型的減毒活菌疫苗</strong>（點眼），不是死菌（補充）。課堂考照講義寫，國考或實務以活菌為準。</p></div>
      <h3>數字最容易混：一次整理<span class="lv lv-must">必考</span></h3>
{table(['數字', '是什麼', '屬於'], [
    ['<strong>4–6 週</strong>', '<strong>介蛋傳播機率最高</strong>（感染後）', '<strong>MS</strong>（' + P('黴漿菌症', 51) + '）← 模擬考 B21'],
    ['<strong>4–8 週</strong>', '上呼吸道<strong>最容易分離到</strong>（感染後）', 'MG（' + P('黴漿菌症', 28) + '）'],
    ['<strong>12–16 天</strong>', '感染後雞對 <em>E. coli</em> 易感性上升（→ CCRD）', 'MG（第 29 份）'],
    ['<strong>6–21 天</strong>', '潛伏期', 'MG'],
    ['<strong>11–21 天</strong>', '潛伏期', 'MS'],
    ['<strong>4 週齡後</strong>', '肉雞爆發', 'MG'],
    ['<strong>4–16 週齡</strong>', '雞急性感染', 'MS（火雞 10–24 週齡）'],
    ['<strong>8–15 週齡</strong>', '肉火雞好發', 'MG'],
    ['<strong>雞每 2 週、火雞每 3 週</strong>', '種雞群定期血清檢查', 'MG（' + P('黴漿菌症', 13) + '）'],
    ['<strong>雞 2 分鐘、火雞 3 分鐘</strong>', 'SPA 出現凝集＝陽性', 'MG（' + P('黴漿菌症', 32) + '）'],
    ['<strong>7 日齡</strong>', '雞胚卵黃囊接種分離', 'MG（' + P('黴漿菌症', 28) + '）'],
    ['<strong>5–15%</strong>／<strong>90–100%</strong>／<strong>&lt; 1%</strong>', '滑膜炎發病率／呼吸道感染率／死亡率', 'MS（' + P('黴漿菌症', 53) + '）'],
])}
      <p>記法：<strong>「週」講傳播與分離</strong>（MS 介蛋 4–6 週、MG 分離 4–8 週），<strong>「天」講潛伏與易感</strong>（6–21、11–21、12–16 天）。</p>
      <h3>跛腳時怎麼和其他病分<span class="lv lv-must">必考</span></h3>
{table(['病原', '關節特徵', '出處'], [
    ['<strong>MS</strong>', '<strong>雙側</strong>、關節液增加、灰黃色黏稠、<strong>不化膿</strong>', W(W35, 'locomotor', '第 35 份 p.88') + '、國考 103-1 #39'],
    ['<strong>葡萄球菌</strong>', '<strong>單側、化膿</strong>；趾瘤症（bumble foot）', W(W35, 'locomotor', '第 35 份 p.88')],
    ['<strong>里奧病毒</strong>', '<strong>雙側、腱鞘炎</strong>，腱鞘可能斷裂', W(W35, 'locomotor', '第 35 份 p.88') + '、' + W(W36, 'limb', '第 36 份')],
])}
      <h3>防治：介蛋傳播怎麼擋<span class="lv lv-know">理解</span></h3>
      <ul>
        <li><strong>無黴漿菌種禽</strong>是根本：台灣有規模的白肉種雞原種雞大多沒有 MS；雛雞從<strong>單一來源</strong>、無病雞場採購；禽舍保持距離、不同年齡不混養、all in all out（{P('黴漿菌症', 68)}）。</li>
        <li>種蛋處理（{W(W36, 'limb', '第 36 份')} p.16）：<strong>熱蛋浸冷抗生素液</strong>（蛋 37.8 °C 浸 1.7–4.4 °C 溶液 15–20 分鐘）；<strong>蛋加熱 46.1 °C 12–14 小時</strong>殺死 MG、MS，但孵化率降 8–12%。</li>
        <li>MG 種雞場用活菌苗：野外株毒力強時先用 F 株，再換 6/85 或 TS-11（{P('黴漿菌症', 44)}）。</li>
      </ul>
      <h3>練習題</h3>
{quiz(1, '（模擬考 B21）MS 感染的種雞，介蛋傳播的機率在感染後何時最高？', [('A', '感染後 1 週'), ('B', '感染後 4–6 週'), ('C', '感染後 12–16 週'), ('D', '終生都一樣高')], 'B',
      '(B) 對：' + P('黴漿菌症', 51) + '「種雞介蛋傳播機率在感染後 4–6 週最高」。(A) 錯：太早。(C) 錯：12–16 是 MG 感染後對 <em>E. coli</em> 易感性上升的<strong>天數</strong>，單位和菌都不同。(D) 錯：雞雖然終身帶菌，但講義特別寫 4–6 週最高。')}
{quiz(2, '（自編）10 週齡蛋雞跛腳，跗關節與腳墊腫脹，剖開有灰黃色黏稠分泌物、沒有化膿；群內也有蛋殼尖端變薄的蛋。最可能是？', [('A', 'MS'), ('B', 'MG'), ('C', '葡萄球菌'), ('D', '里奧病毒')], 'A',
      '(A) 對：跗關節、腳墊、灰黃色黏稠不化膿，加上蛋殼尖端異常，是 MS（' + P('黴漿菌症', 54) + '、' + P('黴漿菌症', 70) + '）。(B) 錯：MG 打呼吸道。(C) 錯：葡萄球菌單側、化膿。(D) 錯：里奧病毒是雙側腱鞘炎，不會造成蛋殼尖端變薄。')}
{quiz(3, '（自編）下列關於 MG 與 MS 的敘述，何者<strong>錯誤</strong>？', [('A', '兩者都沒有細胞壁，penicillin 無效'), ('B', 'MS 的水平傳播比 MG 快，常 100% 感染'), ('C', '台灣 MG 與 MS 都有核准的疫苗'), ('D', '兩者都可以經蛋傳播')], 'C',
      '(C) 錯（本題答案）：台灣 <strong>MG 有疫苗、MS 無</strong>（' + P('黴漿菌症', 70) + '）。(A) 對：黴漿菌無細胞壁（' + P('黴漿菌症', 4) + '）。(B) 對：' + P('黴漿菌症', 51) + '。(D) 對：MG ' + P('黴漿菌症', 13) + '、MS ' + P('黴漿菌症', 51) + '。')}
{quiz(4, '（自編）肉雞 5 週齡出現囉音、咳嗽，剖檢氣囊有乾酪樣物，心包與肝表面覆蓋白色纖維素。最可能的組合是？', [('A', 'MG＋<em>E. coli</em>（CCRD）'), ('B', 'MS 單獨感染'), ('C', '家禽霍亂'), ('D', 'MG 單獨感染')], 'A',
      '(A) 對：MG 感染後 12–16 天雞對 <em>E. coli</em> 易感性上升；乾酪樣氣囊炎＋纖維素性心包炎、肝包膜炎是 CCRD（' + P('黴漿菌症', 7) + '、' + P('黴漿菌症', 18) + '）。(B) 錯：MS 主要是關節。(C) 錯：家禽霍亂是出血性敗血症。(D) 錯：B06 共筆：出現滲出物就是共同感染。')}
"""))

W33 = 'week33_禽披衣菌病'
TOPICS.append(('chlamydia', '披衣菌是什麼菌：細菌，但只能住在細胞裡', '🔬',
    '披衣菌是真正的細菌（DNA＋RNA、核糖體、細胞壁、抗生素有效），但做不出足夠 ATP，只能絕對細胞內寄生；EB 傳染、RB 在細胞裡分裂；用四環素、要長療程。',
    '期末第 33 份（與第 31 份黴漿菌對照）', '2026-12-22', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>披衣菌是細菌</strong>，不是病毒：有 DNA 和 RNA、核糖體、細胞壁，抗生素有效（補充）。</li>
          <li>特別在<strong>絕對細胞內寄生</strong>（{P('禽披衣菌病', 3)}）：自己做不出足夠的 ATP，要偷宿主的（補充）；所以一般培養基長不出來，要<strong>雞胚、小白鼠、細胞培養</strong>（{P('禽披衣菌病', 15)}）。</li>
          <li>兩種型態：<strong>原體（EB）有感染力</strong>、在細胞外；<strong>網狀體（RB）在細胞裡分裂</strong>、沒有感染力（國考 103-2 #20）。</li>
          <li>治療用<strong>四環素類</strong>（能進細胞、打核糖體）；運輸前後 <strong>0.5% 氯四環素 45 天</strong>（{P('禽披衣菌病', 16)}）；無疫苗。</li>
          <li>國考分類答「<strong>披衣體</strong>」，不是立克次體（99-1 #51）；講義 p.3 寫「屬立克次體綱」。</li>
        </ol>
      </div>
      <h3>在細胞裡怎麼生活<span class="lv lv-know">理解</span></h3>
      <figure class="tp-fig">{fig_chlamydia()}<figcaption>圖 1　披衣菌的發育循環（示意圖，補充；講義沒有畫）。抗生素只對正在分裂的 RB 有效，所以療程要拉長。</figcaption></figure>
      <h3>和其他「怪」微生物比<span class="lv lv-must">必考</span></h3>
{table(['', '披衣菌', '黴漿菌', '一般細菌', '病毒'], [
    ['是不是細菌', '<strong>是</strong>', '<strong>是</strong>', '是', '不是'],
    ['特別在哪', '<strong>絕對細胞內寄生</strong>（' + P('禽披衣菌病', 3) + '）', '<strong>沒有細胞壁</strong>（' + W(W31, 'general', '第 31 份') + '）', '—', '只有一種核酸、沒有核糖體'],
    ['一般培養基', '<strong>不長</strong>：雞胚、小白鼠、細胞', '長，但要特殊培養基（Frey’s）、煎蛋樣菌落', '長', '不長'],
    ['penicillin', '效果差（細胞壁幾乎沒有肽聚糖，補充）', '<strong>無效</strong>（沒有細胞壁）', '看菌', '無效'],
    ['常用藥', '<strong>四環素類</strong>', 'tiamulin、tylosin、tilmicosin 等', '看菌', '—'],
    ['疫苗', '<strong>無</strong>（' + P('禽披衣菌病', 16) + '）', 'MG 有、MS 無（台灣）', '看病', '看病'],
])}
      <ul>
        <li><strong>為什麼常被當成病毒</strong>：一樣要活細胞才長得出來、一樣在細胞裡看到包涵體。但它會被抗生素殺死，病毒不會。</li>
        <li><strong>為什麼要 45 天</strong>：藥只打正在分裂的 RB；EB 不分裂、不受影響，要等它們陸續進細胞變成 RB，所以療程要涵蓋很多次循環，否則復發、持續帶原（補充）。</li>
        <li><strong>人畜共通</strong>：鸚鵡熱；人主要因吸入病原或直接接觸病鴿感染（{P('禽披衣菌病', 8)}）。</li>
      </ul>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p>講義 {P('禽披衣菌病', 3)} 寫「屬<strong>立克次體綱</strong>」，國考 99-1 #51 官方答「<strong>披衣體</strong>」（立克次體是錯誤選項）；現行分類兩者不同群（補充）。課堂考照講義，國考答披衣體（{W(W33, 'etiology', '第 33 份')}）。</p></div>
      <h3>練習題</h3>
{quiz(1, '（自編）關於 <em>Chlamydia psittaci</em>，下列何者正確？', [('A', '是細菌，但只能在活細胞內繁殖'), ('B', '是病毒，所以抗生素無效'), ('C', '沒有細胞壁，所以 penicillin 無效'), ('D', '可在 MacConkey 上生長')], 'A',
      '(A) 對：絕對細胞內寄生菌（' + P('禽披衣菌病', 3) + '）。(B) 錯：是細菌，四環素類有效（' + P('禽披衣菌病', 16) + '）。(C) 錯：「沒有細胞壁」是黴漿菌。(D) 錯：一般培養基長不出來，要雞胚、小白鼠或細胞培養（' + P('禽披衣菌病', 15) + '）。')}
{quiz(2, '（國考 103-2 #20 改）披衣菌的哪一型具有感染力？', [('A', '原體（elementary body, EB）'), ('B', '網狀體（reticulate body, RB）'), ('C', '兩者都有'), ('D', '兩者都沒有')], 'A',
      '(A) 對：EB 小而硬、在細胞外存活、負責傳染。(B) 錯：RB 在細胞內分裂，沒有感染力。(C)(D) 錯。')}
{quiz(3, '（自編）為什麼披衣菌的預防投藥要用氯四環素、而且長達 45 天？', [('A', '四環素能進入細胞，且藥只對分裂中的 RB 有效，療程要涵蓋多次循環'), ('B', '四環素破壞細胞壁'), ('C', '45 天是疫苗產生抗體所需時間'), ('D', '因為披衣菌是病毒')], 'A',
      '(A) 對：' + P('禽披衣菌病', 16) + '「運輸前後添加 0.5% 氯四環素 45 天」；原理為補充。(B) 錯：四環素抑制核糖體，不是打細胞壁。(C) 錯：披衣菌沒有疫苗。(D) 錯：是細菌。')}
"""))

W19, W28, W32 = 'week19_禽間質肺病毒感染症', 'week28_傳染性鼻炎', 'week32_原蟲感染症'
TOPICS.append(('vertical', '垂直（經蛋）傳播：哪些會、為什麼、怎麼防', '🥚',
    '會垂直的病原要「跑得到卵巢或輸卵管」又「讓母雞慢性帶原」：沙門 4（雛白痢、傷寒、SE、Arizonae）、黴漿 2（MG、MS）、披衣菌、水禽小病毒；只在上呼吸道或急性致死的不會。',
    '期末第 21、22、24、26、28、31、33 份', '2026-12-22', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>垂直傳播</strong>＝母禽經<strong>種蛋</strong>傳給下一代（經卵巢、介卵）；<strong>水平傳播</strong>＝同一代之間傳。</li>
          <li>會垂直的要同時做到兩件事（推測，講義沒寫原因）：<strong>① 跑得到卵巢或輸卵管</strong>；<strong>② 母禽能長期帶著它卻不死</strong>（慢性帶原）。</li>
          <li>口訣：<strong>「沙門黴漿躲生殖道，披衣小病毒跟著蛋」</strong>；不會的：<strong>「霍亂鼻炎只在頭，DVH、aMPV 不進蛋」</strong>。</li>
          <li>會垂直的病，防治重點都在<strong>種禽與種蛋</strong>：無病原種禽、血清篩檢淘汰、種蛋處理、不同來源種蛋分開孵。</li>
        </ol>
      </div>
      <h3>會垂直傳播的病：為什麼、有沒有疫苗、怎麼防<span class="lv lv-must">必考</span></h3>
{table(['疾病', '為什麼會垂直（推測）', '有無疫苗', '怎麼防'], [
    [W(W24, 'pullorum', '<strong>雛白痢</strong>') + '、' + W(W24, 'typhoid', '<strong>家禽傷寒</strong>'), '宿主特異的沙門氏菌，躲在成雞<strong>卵巢</strong>長期帶菌（成雞卵巢炎）；<strong>經卵巢</strong>為主（' + P('沙門氏菌感染症', 17) + '）', '<strong>無（不靠疫苗）</strong>', '<strong>Salmonella-free 種雞</strong>、血清篩選淘汰帶菌雞、蛋的消毒；不建議抗生素'],
    [W(W24, 'paratyphoid', '副傷寒 <strong>Enteritidis、Arizonae</strong>'), '能進到生殖道；其他副傷寒主要是蛋殼糞便汙染', '<strong>有</strong>：副傷寒活菌苗（蛋雞、種雞，1 日齡可飲水）', '種蛋消毒、生物安全、活菌苗'],
    [W(W31, 'mgcontrol', '<strong>MG</strong>'), '感染輸卵管（輸卵管炎），康復雞仍帶菌（' + P('黴漿菌症', 13) + '、' + P('黴漿菌症', 14) + '）', '<strong>有</strong>：死菌；活菌 F、6/85、TS-11', '<strong>無黴漿菌種禽</strong>；種雞血清監測（雞每 2 週、火雞每 3 週）；抗生素降介蛋傳播但清不掉'],
    [W(W31, 'ms', '<strong>MS</strong>'), '感染輸卵管（<strong>蛋殼尖端變薄</strong>就是證據），終身帶菌；介蛋在感染後 <strong>4–6 週最高</strong>（' + P('黴漿菌症', 51) + '）', '<strong>無</strong>（MS-H 未核准）', '無黴漿菌種禽、單一來源雛雞；種蛋浸浴（熱蛋浸冷抗生素液）或 46.1 °C 加熱'],
    [W(W33, 'trans', '<strong>披衣菌</strong>'), '全身性、細胞內寄生、多為不顯性帶原；<strong>火雞、雞、鴨</strong>證實可垂直（' + P('禽披衣菌病', 8) + '）', '<strong>無</strong>', '避免野鳥與齧齒類、四環素類預防、檢疫（' + P('禽披衣菌病', 16) + '）'],
    [W(W22, 'parvotrans', '<strong>水禽小病毒</strong>'), '全身性病毒；<strong>大部分雛鵝爆發</strong>是垂直傳播（' + P('水禽疾病二', 13) + '）', '<strong>有</strong>：GPV 活毒＋DPV 死毒，打種禽給移行抗體', '<strong>不由疫區引種、不同來源種蛋不同孵化器、耐過禽不當種禽</strong>；種禽產蛋前 1 個月完成接種'],
])}
      <h3>不會垂直傳播的病（常當陷阱）<span class="lv lv-must">必考</span></h3>
{table(['疾病', '為什麼不會（推測）', '有無疫苗', '怎麼防'], [
    [W(W26, 'trans', '<strong>家禽霍亂</strong>'), '急性敗血症，母禽多半直接死；帶菌在上呼吸道。國考 107-1 #25：不經卵', '<strong>有</strong>：死菌（常含 1、3、4 型）、台灣 PlpE 次單位', '生物安全、淘汰帶菌禽、種鴨蛋鴨 6–8 週齡接種'],
    [W(W28, 'host', '<strong>傳染性鼻炎</strong>'), '只待在<strong>上呼吸道</strong>（鼻、眶下竇），不往下跑；不經蛋（' + P('傳染性鼻炎', 9) + '）', '<strong>有</strong>：不活化，10–20 週齡兩次；台灣 C 型', '帶原雞是來源：all in all out、不混養不同年齡'],
    [W(W21, 'dvhepi', '<strong>DVH</strong>'), '打 4 週齡內雛鴨，成鴨不帶毒排毒；<strong>沒有介蛋傳播</strong>（' + P('水禽疾病一', 15) + '）', '<strong>有</strong>：減毒活毒（種鴨給移行抗體、雛鴨 1 日齡）', '種鴨接種、雛鴨被動免疫度過前 3 週'],
    [W(W19, 'host', '<strong>aMPV</strong>'), '講義：水平、空氣傳播，<strong>無垂直傳播</strong>', '<strong>有</strong>：活毒＋死毒，產蛋前完成', '疫苗、同一棟一天內打完（避免 rolling reaction）'],
    [W(W29, 'host', '大腸桿菌'), '<strong>糞便沾蛋殼再穿透</strong>，是「蛋殼汙染」不是經卵巢；題目寫「經種蛋」要看出題意思', '<strong>有</strong>：不活化（O2:K1、O78:K80）、活菌 BT-7', '<strong>種蛋管理</strong>（地面蛋不當種蛋、集蛋後消毒）'],
])}
      <div class="alert alert-info"><div class="alert-label">重點</div><p>判斷原則：<strong>只在上呼吸道、或很快把宿主殺死 → 不會垂直；能跑到生殖道、讓母禽慢性帶原 → 會垂直</strong>。會垂直的病，疫苗不一定有（雛白痢、MS、披衣菌都沒有），所以防治一律從<strong>種禽篩檢、種蛋與孵化場</strong>下手。</p></div>
      <p style="font-size:.9em;color:var(--fg-muted)">「為什麼」欄是把講義的描述串起來的推測；疫苗與防治細節見<a href="期末統整.html">期末統整</a>疫苗表、<a href="疫苗與防治概念.html#section-spread">疫苗與防治概念第 4 節</a>（疫苗毒經蛋傳給小雞為什麼危險）。</p>
      <h3>練習題</h3>
{quiz(1, '（模擬考 M1 改）下列何者<strong>不會</strong>經種蛋垂直傳播？', [('A', '雛白痢'), ('B', 'MS'), ('C', '水禽小病毒'), ('D', '傳染性鼻炎')], 'D',
      '(D) 對：傳染性鼻炎只在上呼吸道，不經蛋（' + P('傳染性鼻炎', 9) + '）。(A) 錯：經卵巢傳播為主（' + P('沙門氏菌感染症', 17) + '）。(B) 錯：介蛋，感染後 4–6 週最高（' + P('黴漿菌症', 51) + '）。(C) 錯：大部分雛鵝爆發是垂直傳播（' + P('水禽疾病二', 13) + '）。')}
{quiz(2, '（自編）某鵝場雛鵝連續爆發水禽小病毒，最優先的處置是？', [('A', '追查種蛋來源，不同來源種蛋分開孵化、耐過禽不當種禽'), ('B', '雛鵝全面投予抗生素'), ('C', '加強防蚊'), ('D', '改用飲水疫苗接種雛鵝')], 'A',
      '(A) 對：水禽小病毒主要垂直傳播，防治從種禽與孵化場下手（' + W(W22, 'parvocontrol', '第 22 份') + '）。(B) 錯：病毒病，抗生素無效。(C) 錯：防蚊是坦布蘇、白冠病。(D) 錯：台灣疫苗是打<strong>種禽</strong>給移行抗體。')}
"""))

TOPICS.append(('novaccine', '台灣沒有疫苗的病：四組記法與怎麼防', '🚫',
    '照「為什麼沒有」分四組：黴毒蟲（麴菌、念珠菌、黃麴毒素、黑頭病、白冠病）、靠蟲傳（坦布蘇、白冠病）、水禽台灣沒有（DVE 禁用、HNEG 國內無）、細菌例外（雛白痢、傷寒、MS、披衣菌）。',
    '期末第 13、14、21、22、24、31、32、33 份', '2026-12-22', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>口訣：<strong>「黴毒蟲不打針，蚊子傳的要防蚊；鴨瘟鵝腎台灣沒，沙門 MS 披衣是例外」</strong>（鴨瘟＝DVE、鵝腎＝HNEG）。</li>
          <li>沒有疫苗的病，防治由「<strong>病原從哪裡來</strong>」決定：經蛋 → 乾淨種禽；病媒 → 控制蚊、庫蠓；誘因 → 管墊料、盲腸蟲；毒素 → 管飼料。</li>
          <li>陷阱：<strong>傳染性鼻炎有疫苗</strong>（不活化，台灣 C 型）；<strong>球蟲</strong>是原蟲裡的例外，有活蟲疫苗。</li>
        </ol>
      </div>
      <h3>四組：為什麼沒有、怎麼防<span class="lv lv-must">必考</span></h3>
{table(['組別', '疾病', '為什麼沒有疫苗', '怎麼防'], [
    ['<strong>① 黴、毒、蟲</strong>', W(W13, 'aspcontrol', '麴菌病') + '、' + W(W13, 'cancontrol', '念珠菌病'), '黴菌，靠環境', '麴菌：墊料乾燥、孵化設施消毒、好發季節墊料 nystatin＋硫酸銅；念珠菌：減緊迫、含碘消毒劑、爆發時飲水 2000 倍硫酸銅'],
    ['', W(W14, 'aflales', '黃麴毒素中毒'), '中毒，不是感染', '<strong>無解毒劑</strong>；移除汙染飼料、注意儲存溫濕度'],
    ['', W(W32, 'bhlesion', '<strong>黑頭病</strong>'), '原蟲，主動免疫效果差（' + P('原蟲感染症', 61) + '）', '控制<strong>盲腸蟲</strong>（帶原）、不與火雞混養、日曬乾燥'],
    ['<strong>② 靠蟲傳</strong>', W(W32, 'leucotx', '<strong>白冠病</strong>'), '原蟲＋吸血昆蟲傳（' + P('原蟲感染症', 81) + '）', '<strong>控制庫蠓、蚋</strong>（國考 115-2 #26）；合法飼料添加藥物'],
    ['', W(W22, 'tmuv', '<strong>坦布蘇</strong>'), '新興病毒（台灣 2019 首例）', '<strong>防蚊</strong>、定期消毒、隔離病禽'],
    ['<strong>③ 水禽，台灣不准或沒有</strong>', W(W21, 'dvesign', '<strong>DVE</strong>（鴨瘟）'), '國外有雞胚馴化活毒，<strong>台灣禁止進口與使用</strong>（' + P('水禽疾病一', 77) + '）', '生物安全、隔離野生水禽'],
    ['', W(W22, 'hneg', '<strong>HNEG</strong>（鵝腎）'), '2015 才確認，<strong>國內無疫苗</strong>', '統進統出、<strong>勿混養鴨鵝</strong>、減少緊迫'],
    ['<strong>④ 細菌例外</strong>', W(W24, 'control', '<strong>雛白痢、家禽傷寒</strong>'), '<strong>不靠疫苗</strong>：經卵垂直，菌躲在巨噬細胞', '<strong>Salmonella-free 種雞</strong>、血清篩選淘汰帶菌雞、蛋的消毒'],
    ['', W(W31, 'ms', '<strong>MS</strong>'), 'MS-H 台灣<strong>未核准</strong>（' + P('黴漿菌症', 69) + '）', '無黴漿菌種禽、單一來源雛雞、生物安全'],
    ['', W(W33, 'dxctrl', '<strong>披衣菌</strong>'), '無疫苗（' + P('禽披衣菌病', 16) + '）', '避免野鳥與齧齒類、<strong>四環素類</strong>預防（運輸前後 0.5% 氯四環素 45 天）、檢疫'],
])}
      <p style="font-size:.9em;color:var(--fg-muted)">另外：葡萄球菌、結核、梭菌各病講義未列疫苗，靠管理誘因（傷口、免疫抑制、球蟲、腐屍、環境）。</p>
      <h3>反過來：常拿來當陷阱、其實<strong>有</strong>疫苗的<span class="lv lv-must">必考</span></h3>
{table(['疾病', '疫苗', '重點'], [
    [W(W28, 'control', '<strong>傳染性鼻炎</strong>'), '不活化（' + P('傳染性鼻炎', 22) + '）', '10–20 週齡兩次；只保護同血清型（台灣 C 型）'],
    [W(W26, 'control', '家禽霍亂'), '死菌、PlpE 次單位', '常含 1、3、4 型；水禽用鋁膠'],
    [W(W31, 'mgcontrol', 'MG'), '死菌；活菌 F、6/85、TS-11', 'MG 有、MS 無'],
    [W(W29, 'control', '大腸桿菌'), '不活化、活菌 BT-7', '只保護同源血清群'],
    [W(W32, 'coccontrol', '<strong>雞球蟲</strong>'), '未減毒活蟲、早熟株', '<strong>原蟲裡的例外</strong>；4 種都要含、種間無交叉保護'],
    ['DVH、水禽小病毒、禽痘、aMPV、RA', '各有', 'DVH、水禽小病毒打種禽給移行抗體'],
])}
      <h3>練習題</h3>
{quiz(1, '（模擬考 M4 改）下列何者在台灣<strong>有</strong>可用的疫苗？', [('A', '傳染性鼻炎'), ('B', 'HNEG'), ('C', 'MS'), ('D', 'DVE')], 'A',
      '(A) 對：不活化疫苗（' + P('傳染性鼻炎', 22) + '）。(B) 錯：國內無疫苗（第 ③ 組）。(C) 錯：MS-H 未核准（' + P('黴漿菌症', 69) + '，第 ④ 組）。(D) 錯：台灣禁止進口與使用（' + P('水禽疾病一', 77) + '，第 ③ 組）。')}
{quiz(2, '（國考 115-2 #26）白冠病最有效且合法的預防方法是？', [('A', '接種疫苗'), ('B', '飲水添加抗生素'), ('C', '控制傳播媒介庫蠓及蚋'), ('D', '淘汰全群')], 'C',
      '(C) 對：白冠病無疫苗，必經吸血昆蟲傳播（' + W(W32, 'leucotx', '第 32 份') + '，第 ② 組）。(A) 錯：沒有疫苗。(B) 錯：原蟲，抗生素不是重點。(D) 錯：不是首選。')}
"""))

W30, W23 = 'week30_梭菌感染症', 'week23_葡萄球菌感染症'
TOPICS.append(('liver', '肝臟壞死灶與結節：看「長相」和「怎麼到肝」', '🫀',
    '血流帶來（敗血症）→ 散在的小白點（霍亂、雛白痢、葡萄球菌）；門脈從腸帶來 → 大片有形狀的壞死（黑頭病菊花、潰瘍性腸炎淺黃斑）；慢性 → 結節（結核、雛白痢、黃麴毒素）；只在腸或沒病變的（球蟲、肉毒）不會。',
    '期末第 14、21、23、24、25、26、30、32、35 份', '2026-12-22', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>先問<strong>病原怎麼到肝</strong>（推測的歸類，講義是逐病寫的）：
            <ul>
              <li><strong>血流（敗血症）</strong>：全身撒過去 → <strong>散在的小白色壞死點</strong>。家禽霍亂、雛白痢、副傷寒、葡萄球菌。</li>
              <li><strong>門脈（從腸過來）</strong>：腸道先有病 → 肝出現<strong>大片、有形狀的壞死</strong>。黑頭病（菊花狀）、潰瘍性腸炎（淺黃色斑）。</li>
              <li><strong>慢性</strong>：身體包起來 → <strong>結節</strong>。結核（堅硬）、雛白痢（灰白）、黃麴毒素（硬化萎縮）。</li>
            </ul></li>
          <li>口訣：<strong>「霍亂撒白點，黑頭開菊花，潰瘍淺黃斑，結核硬結節；球蟲不出腸，肉毒沒病變」</strong>。</li>
          <li>最大陷阱：<strong>黑頭病和 <em>E. tenella</em> 都打盲腸</strong>，但只有黑頭病會「<strong>先盲腸、再到肝</strong>」（{P('原蟲感染症', 45)}）；球蟲只留在腸。</li>
        </ol>
      </div>
      <h3>依長相分：一張表<span class="lv lv-must">必考</span></h3>
{table(['長相', '疾病', '肝臟病變', '怎麼到肝（推測）', '一起看的線索'], [
    ['<strong>散在小白點</strong>', W(W26, 'lesion', '<strong>家禽霍亂（急性）</strong>'), '<strong>多發性白色壞死點</strong>（' + P('家禽霍亂', 29) + '）', '血流（出血性敗血症）', '心冠狀溝出血點；成禽、鴨'],
    ['', W(W24, 'pullorum', '<strong>雛白痢</strong>') + '、副傷寒', '白色壞死點 → 灰白色結節（' + P('沙門氏菌感染症', 23) + '）', '血流', '2–3 週齡雛雞、白色下痢；多器官'],
    ['', W(W23, 'lesion', '葡萄球菌（敗血症）'), '<strong>綠肝</strong>（B06 共筆）、白色壞死點', '血流', '關節化膿、皮膚傷口'],
    ['', W(W21, 'dvesign', 'DVE（鴨瘟）'), '局部壞死灶；肝細胞嗜酸性核內包涵體', '血流（全身性病毒）', '食道、泄殖腔偽膜性潰瘍'],
    ['<strong>大片有形狀</strong>', W(W32, 'bhlesion', '<strong>黑頭病</strong>'), '<strong>菊花狀（火山口、同心圓）壞死</strong>，邊界清楚（' + P('原蟲感染症', 49) + '）', '<strong>先盲腸、再移行到肝</strong>（' + P('原蟲感染症', 45) + '）', '<strong>盲腸乾酪栓</strong>＋硫磺黃色便；火雞重'],
    ['', W(W30, 'ue', '<strong>潰瘍性腸炎</strong>（鵪鶉病）'), '<strong>淺黃色壞死斑</strong>（' + P('梭菌感染症', 10) + '）', '<strong>小腸潰瘍 → 門脈</strong>到肝（' + P('梭菌感染症', 8) + '）', '小腸、盲腸<strong>鈕扣狀潰瘍</strong>；脾臟梗塞'],
    ['<strong>出血＋白點</strong>', W(W32, 'leucolesion', '<strong>白冠病</strong>'), '散發<strong>出血斑</strong>與針尖到蠶豆大<strong>白點</strong>（' + P('原蟲感染症', 74) + '）', '血液原蟲（庫蠓、蚋叮咬）', '夏季小雞<strong>貧血、喀血</strong>、雞冠蒼白'],
    ['', W(W21, 'dvhsign', 'DVH'), '肝腫大、<strong>出血斑點</strong>；肝細胞廣泛壞死', '病毒直接打肝', '4 週齡內雛鴨、角弓反張'],
    ['<strong>結節</strong>', W(W25, 'lesion', '<strong>家禽結核病</strong>'), '<strong>堅硬黃白色結節</strong>，大小不一，可破裂出血', '慢性肉芽腫（經腸進來）', '成禽漸進消瘦；脾、腸、骨髓也有；抗酸'],
    ['', W(W14, 'aflales', '黃麴毒素中毒'), '蒼白腫大 → 變黃、萎縮、<strong>結節</strong>；脂肪變性、膽管增生', '毒素經肝代謝', '鴨、火雞最敏感；查飼料'],
])}
      <div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>肝「包膜炎」不是肝壞死</strong>：大腸桿菌、MG、RA 是<strong>肝表面</strong>蓋一層白色纖維素膜，肝實質本身沒有壞死點（見本頁「多處發炎」專題）。題目問「壞死灶或結節」時不要選它們。</p></div>
      <h3>不會的兩個：為什麼<span class="lv lv-must">必考</span></h3>
{table(['疾病', '為什麼肝沒事', '病變在哪'], [
    [W(W32, 'coclesion', '<strong><em>E. tenella</em> 球蟲</strong>'), '球蟲在<strong>腸上皮細胞內</strong>繁殖，不會跑到肝（推測：宿主與部位特異性很強）', '<strong>盲腸</strong>出血、鮮血便、凝血塊栓子'],
    [W(W30, 'bot', '<strong>肉毒中毒</strong>'), '毒素只擋神經肌肉接合處的乙醯膽鹼釋放，<strong>沒有任何肉眼或組織病變</strong>', '無（弛緩性麻痺）'],
])}
      <h3>黑頭病 vs <em>E. tenella</em>：兩個都打盲腸<span class="lv lv-must">必考</span></h3>
{table(['', '黑頭病', '<em>E. tenella</em> 球蟲'], [
    ['盲腸', '增厚、<strong>乾酪栓</strong>', '<strong>出血</strong>、凝血塊栓子'],
    ['肝', '<strong>菊花狀壞死</strong>', '<strong>沒事</strong>'],
    ['糞便', '<strong>硫磺黃色</strong>', '<strong>鮮血便</strong>'],
    ['怎麼來', '吃到帶原蟲的<strong>盲腸蟲卵</strong>或蚯蚓', '吃到孢子化卵囊（糞口）'],
    ['最重的禽', '<strong>火雞</strong>', '雞'],
])}
      <p>記法：<strong>黑頭病「跑得遠」（盲腸 → 肝），球蟲「待在家」（只在腸）</strong>。</p>
      <h3>練習題</h3>
{quiz(1, '（自編）火雞排硫磺黃色便，剖檢盲腸增厚有乾酪栓，肝臟有邊界清楚的同心圓狀壞死。最可能是？', [('A', '黑頭病'), ('B', '<em>E. tenella</em> 球蟲症'), ('C', '潰瘍性腸炎'), ('D', '家禽結核病')], 'A',
      '(A) 對：盲腸乾酪栓＋肝菊花狀壞死＋硫磺黃色便、火雞重（' + P('原蟲感染症', 49) + '）。(B) 錯：球蟲盲腸出血、不到肝。(C) 錯：潰瘍性腸炎是小腸鈕扣狀潰瘍＋肝淺黃色壞死斑。(D) 錯：結核是堅硬結節、成禽慢性消瘦。')}
{quiz(2, '（自編）下列何者的肝臟病變<strong>不是</strong>肝實質的壞死或結節？', [('A', '大腸桿菌症的肝包膜炎'), ('B', '家禽霍亂的白色壞死點'), ('C', '潰瘍性腸炎的淺黃色壞死斑'), ('D', '結核的黃白色結節')], 'A',
      '(A) 對：肝包膜炎是肝<strong>表面</strong>的纖維素膜，不是實質壞死。(B)(C)(D) 錯：都是肝實質病變（' + P('家禽霍亂', 29) + '、' + P('梭菌感染症', 10) + '、' + W(W25, 'lesion', '第 25 份') + '）。')}
{quiz(3, '（自編）潰瘍性腸炎為什麼會在肝臟出現壞死斑？', [('A', '小腸潰瘍處的細菌經門脈循環到肝'), ('B', '病原從呼吸道吸入後到肝'), ('C', '毒素經神經傳到肝'), ('D', '經蛋垂直傳到胚胎肝')], 'A',
      '(A) 對：細菌黏附腸絨毛造成腸炎與潰瘍，經門脈循環到肝產生壞死灶（' + P('梭菌感染症', 8) + '）。(B)(C)(D) 錯：講義沒有這些途徑。')}
"""))

TOPICS.append(('cgenus', 'C 開頭的病原：Candida、Clostridium、Chlamydia、Campylobacter 一次分清', '🔤',
    '先看屬名分大類：Candida＝黴菌（念珠菌）、Clostridium＝梭菌（陽性、芽孢、厭氧）、Chlamydia＝披衣菌（細胞內寄生）、Campylobacter＝彎曲桿菌；再用種名字源記病：colinum 鵪鶉、perfringens 穿破、botulinum 香腸、septicum 腐敗。',
    '期末第 13、30、33、36 份（另有第 22、32、35 份的 C 開頭病媒與寄生蟲）', '2026-12-22', f"""
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li><strong>先看屬名分大類</strong>：<strong>Ca</strong>ndida＝黴菌；<strong>Cl</strong>ostridium＝梭菌；<strong>Ch</strong>lamydia＝披衣菌；<strong>Cam</strong>pylobacter＝彎曲桿菌。四個屬是四種完全不同的東西。</li>
          <li><strong>梭菌四種四病</strong>：<em>C. colinum</em> 潰瘍性腸炎（鵪鶉病）、<em>C. perfringens</em> 壞死性腸炎、<em>C. botulinum</em> 肉毒中毒、<em>C. septicum</em> 壞疽性皮膚炎（{P('梭菌感染症', 2)}）。</li>
          <li><strong>種名字源</strong>是最好的記法（字源為補充）：colinum＝鵪鶉屬名、perfringens＝穿破、botulinum＝香腸、septicum＝腐敗；albicans＝變白；psittaci＝鸚鵡。</li>
          <li>最常錯的陷阱：<strong><em>C. colinum</em>（鵪鶉病）≠ <em>E. coli</em>（大腸桿菌）</strong>；<strong>肉毒是 <em>C. botulinum</em>，不是 <em>C. tetani</em></strong>（國考 112-2 #25）。</li>
        </ol>
      </div>
      <h3>翻卡背誦：先看正面想答案，再點開<span class="lv lv-must">必考</span></h3>
      <p>每張卡先想「是什麼、什麼病」再點「顯示答案」。同樣的卡也在 <a href="期末英文速測.html">期末英文速測</a>（類型勾「C 開頭」、其他取消，可隨機抽、記錄熟練度）。</p>
      <div class="cflash">
        <div class="cflash__card"><div class="cflash__front"><em>Candida albicans</em></div><div class="cflash__ask">是什麼、什麼病？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>黴菌</strong>（酵母型）→ <strong>念珠菌病</strong>；嗉囊<strong>灰白色</strong>、易剝落偽膜；長期抗菌劑後。字源：<em>albicans</em>＝變白。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Clostridium colinum</em></div><div class="cflash__ask">什麼病、病變？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>潰瘍性腸炎（鵪鶉病）</strong>；小腸、盲腸<strong>鈕扣狀潰瘍</strong>＋肝<strong>淺黃色壞死斑</strong>。字源：<em>Colinus</em>＝鵪鶉屬名（≠ <em>E. coli</em>）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Clostridium perfringens</em></div><div class="cflash__ask">什麼病、病變？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>壞死性腸炎</strong>；2–5 週肉雞、空迴腸 <strong>Turkish towel</strong>、跟在球蟲之後。字源：<em>perfringere</em>＝穿破。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Clostridium botulinum</em></div><div class="cflash__ask">什麼病、特徵？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>肉毒中毒</strong>；家禽多 <strong>C 型</strong>毒素、腐屍－蛆循環、腳 → 翅 → 頸 → 眼瞼弛緩性麻痺、<strong>無病變</strong>。字源：<em>botulus</em>＝香腸。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Clostridium septicum</em></div><div class="cflash__ask">什麼病、誘因？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>壞疽性皮膚炎</strong>；<strong>免疫抑制後</strong>（IBD、CIA）；常合併 <em>C. perfringens</em>、葡萄球菌。字源：<em>septic</em>＝腐敗。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Clostridium tetani</em></div><div class="cflash__ask">是家禽肉毒的病原嗎？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>不是</strong>，它是<strong>破傷風</strong>；家禽肉毒是 <em>C. botulinum</em>（國考 112-2 #25）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Chlamydia psittaci</em></div><div class="cflash__ask">是什麼、什麼病？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>細菌</strong>，但<strong>絕對細胞內寄生</strong> → <strong>家禽披衣菌症（鸚鵡熱）</strong>；人畜共通、鴿最常感染、四環素。字源：<em>Psittacus</em>＝鸚鵡。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Chlamydia gallinacea</em></div><div class="cflash__ask">是什麼？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>雞自己的披衣菌</strong>（另一菌種，不是 <em>C. psittaci</em> 的基因型）。字源：<em>gallina</em>＝母雞。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Chlamydophila psittaci</em></div><div class="cflash__ask">和講義哪個名字一樣？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain">＝<em>Chlamydia psittaci</em>，<strong>舊屬名</strong>；國考舊題常用。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Culicoides</em></div><div class="cflash__ask">是什麼、傳什麼？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>庫蠓（糠蚊）</strong>，是<strong>病媒</strong>不是病原 → 傳<strong>白冠病</strong>（<em>Leucocytozoon caulleryi</em>）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Culex</em></div><div class="cflash__ask">是什麼、傳什麼？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>家蚊</strong>，病媒 → 傳<strong>坦布蘇病毒</strong>（台灣 2019 環帶庫蚊）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front">鵪鶉病（Quail disease）</div><div class="cflash__ask">病原學名？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><em>Clostridium <strong>colinum</strong></em>（潰瘍性腸炎）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front">Turkish towel</div><div class="cflash__ask">哪個病、哪隻菌？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>壞死性腸炎</strong>，<em>C. <strong>perfringens</strong></em>。</p></details></div>
        <div class="cflash__card"><div class="cflash__front">Limberneck（軟頸病）</div><div class="cflash__ask">哪個病、哪隻菌？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>肉毒中毒</strong>，<em>C. <strong>botulinum</strong></em>。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Campylobacter hepaticus</em></div><div class="cflash__ask">什麼病？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain">蛋雞<strong>斑點肝病</strong>（spotty liver disease），第 36 份美國病例；肝表面多發白點。字源：<em>hepar</em>＝肝。</p></details></div>
        <div class="cflash__card"><div class="cflash__front"><em>Capillaria</em></div><div class="cflash__ask">是什麼？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain"><strong>毛細線蟲</strong>（寄生蟲），第 35 份食道、腸出血病因；不是彎曲桿菌。</p></details></div>
        <div class="cflash__card"><div class="cflash__front">CRD vs CCRD</div><div class="cflash__ask">各是什麼？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain">CRD＝MG 單獨的慢性呼吸器病；<strong>CCRD</strong>＝MG＋<em>E. coli</em>（多一個 C＝複雜型）。</p></details></div>
        <div class="cflash__card"><div class="cflash__front">CAV／CIA</div><div class="cflash__ask">全名？</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain">chicken anemia virus（病毒名）／chicken infectious anemia（病名）：雞傳染性貧血，免疫抑制。</p></details></div>
      </div>
      <h3>第一步：屬名分大類<span class="lv lv-must">必考</span></h3>
{table(['屬名', '中文', '是什麼', '期末的病', '一句話特徵'], [
    [W(W13, 'canagent', '<strong><em>Ca</em>ndida</strong>'), '念珠菌', '<strong>黴菌</strong>（酵母型＋偽菌絲）', '念珠菌病（嗉囊黴菌病）', '內源伺機；長期抗菌劑後；嗉囊易剝落偽膜'],
    [W(W30, 'abstract', '<strong><em>Cl</em>ostridium</strong>'), '梭菌', '<strong>細菌</strong>：革蘭氏<strong>陽性</strong>、<strong>產芽孢</strong>、<strong>厭氧</strong>桿菌', '四種四病（下表）', '期末唯一「產芽孢＋厭氧」的菌'],
    [W(W33, 'etiology', '<strong><em>Ch</em>lamydia</strong>'), '披衣菌', '<strong>細菌</strong>，但<strong>絕對細胞內寄生</strong>', '家禽披衣菌症（鸚鵡熱）', '人畜共通；鴿最常感染；四環素；舊名 <em>Chlamydophila</em>'],
    [W(W36, 'aaap', '<strong><em>Cam</em>pylobacter</strong>'), '彎曲桿菌', '<strong>細菌</strong>：彎曲、螺旋狀', '<em>C. hepaticus</em> 蛋雞<strong>斑點肝病</strong>（spotty liver disease）', '第 36 份美國病例；肝表面多發白點；近親 <em>C. jejuni</em>、<em>C. coli</em> 致病力低'],
])}
      <p>記法：看第二、三個字母 → <strong>Ca 黴菌、Cl 梭菌、Ch 披衣、Cam 彎曲</strong>。只有 Candida 不是細菌。</p>
      <h3>第二步：梭菌四種四病（最容易混）<span class="lv lv-must">必考</span></h3>
{table(['種名', '字源記法（補充）', '病', '重點'], [
    ['<strong><em>C. colinum</em></strong>', '<strong><em>Colinus</em></strong>＝北美鵪鶉（山齒鶉）的屬名 → <strong>鵪鶉病</strong>', W(W30, 'ue', '<strong>潰瘍性腸炎</strong>（UE，鵪鶉病）'), '鵪鶉最敏感；小腸、盲腸<strong>鈕扣狀潰瘍</strong>；經門脈 → 肝<strong>淺黃色壞死斑</strong>（' + P('梭菌感染症', 8) + '、' + P('梭菌感染症', 10) + '）'],
    ['<strong><em>C. perfringens</em></strong>', '拉丁文 <em>perfringere</em>＝<strong>穿破、打碎</strong> → 把腸黏膜<strong>壞死</strong>打穿', W(W30, 'ne', '<strong>壞死性腸炎</strong>（NE）'), '2–5 週肉雞；空迴腸 <strong>Turkish towel</strong>；跟在<strong>球蟲</strong>之後；type A、C、G（NetB）'],
    ['<strong><em>C. botulinum</em></strong>', '拉丁文 <em>botulus</em>＝<strong>香腸</strong>（最早是香腸中毒）→ <strong>吃進毒素</strong>', W(W30, 'bot', '<strong>肉毒中毒</strong>'), '家禽多 <strong>C 型毒素</strong>；腐屍－蛆循環；腳 → 翅 → 頸 → 眼瞼弛緩性麻痺；<strong>無病變</strong>'],
    ['<strong><em>C. septicum</em></strong>（等）', '<em>septic</em>＝<strong>腐敗、敗血</strong> → 皮膚<strong>壞疽</strong>腐爛', W(W30, 'gd', '<strong>壞疽性皮膚炎</strong>（GD）'), '<strong>免疫抑制後</strong>（IBD、CIA）；也可合併 <em>C. perfringens</em>、葡萄球菌'],
])}
      <ul>
        <li>產肉毒毒素的不只 <em>C. botulinum</em>（I–IV 群），還有 <em>C. butyricum</em>（V）、<em>C. baratii</em>（VI）（{P('梭菌感染症', 39)}）。</li>
        <li><strong><em>C. tetani</em></strong>＝破傷風，<strong>不是</strong>家禽肉毒的病原（國考 112-2 #25「肉毒桿菌症：<em>C. tetani</em>」是錯誤組合）。</li>
        <li><em>C. septicum</em> 與 <em>C. perfringens</em> 都屬家禽<strong>正常菌叢</strong>，緊迫下才致病（國考 105-2 #23）。</li>
      </ul>
      <h3>第三步：其他種名也有意思（補充）</h3>
{table(['學名', '字源', '幫你記'], [
    ['<em>Candida <strong>albicans</strong></em>', '<em>candidus</em>＝白、<em>albicans</em>＝變白', '嗉囊<strong>灰白色</strong>偽膜'],
    ['<em>Chlamydia <strong>psittaci</strong></em>', '<em>Psittacus</em>＝鸚鵡', '病名鸚鵡熱；基因型 <strong>A＝鸚鵡</strong>'],
    ['<em>Chlamydia <strong>gallinacea</strong></em>', '<em>gallina</em>＝母雞', '雞自己的披衣菌（另一菌種，' + P('禽披衣菌病', 5) + '）'],
    ['<em>Campylobacter <strong>hepaticus</strong></em>', '<em>hepar</em>＝肝；<em>kampylos</em>＝彎曲', '彎曲的菌打<strong>肝</strong> → 斑點肝'],
])}
      <h3>陷阱：長得像但不是同一個<span class="lv lv-must">必考</span></h3>
{table(['容易混', '其實是', '怎麼分'], [
    ['<em>C. <strong>colinum</strong></em> vs <em>E. <strong>coli</strong></em> vs <strong>coli</strong>granuloma', '鵪鶉病梭菌 vs 大腸桿菌 vs 大腸桿菌肉芽腫（Hjarre’s）', '<strong>colinum 多了 -num，是鵪鶉（Colinus）</strong>，和大腸（colon）無關'],
    ['<em>C. botulinum</em> vs <em>C. tetani</em>', '肉毒 vs 破傷風', '家禽肉毒是 <em>C. botulinum</em>（香腸）'],
    ['<em>Candida</em> vs <em>Chlamydia</em>', '黴菌 vs 細菌', '<strong>Ca</strong>ndida 長嗉囊；<strong>Ch</strong>lamydia 住細胞裡'],
    ['<em>Chlamydia</em> vs <em>Chlamydophila</em>', '同一隻菌，新舊屬名', '國考舊題用 <em>Chlamydophila psittaci</em>'],
    ['<em>Campylobacter</em> vs <em>Capillaria</em>', '彎曲桿菌 vs <strong>毛細線蟲</strong>（寄生蟲）', '<em>Capillaria</em> 在第 35 份食道、出血病因'],
    ['<em>Culicoides</em> vs <em>Culex</em>', '<strong>庫蠓（糠蚊）</strong> vs <strong>家蚊</strong>（都是病媒，不是病原）', '<em>Culicoides</em> 傳<strong>白冠病</strong>（' + W(W32, 'leuco', '第 32 份') + '）；<em>Culex</em> 傳<strong>坦布蘇</strong>（' + W(W22, 'tmuv', '第 22 份') + '）'],
    ['「C 型」', '肉毒 C 型毒素、鼻炎 Page C 型（台灣）、<em>C. perfringens</em> type C、披衣菌基因型 C（水禽）', '見本頁「幾型幾型」專題：病＋分型依據＋字母綁在一起背'],
])}
      <h3>縮寫也有一堆 C<span class="lv lv-know">理解</span></h3>
{table(['縮寫', '全名', '是什麼'], [
    ['<strong>CRD</strong>', 'chronic respiratory disease', 'MG 單獨感染的慢性呼吸器病'],
    ['<strong>CCRD</strong>', 'complicated CRD', 'MG＋<em>E. coli</em>（多一個 C＝複雜型）'],
    ['<strong>CAV</strong>／<strong>CIA</strong>', 'chicken anemia virus／chicken infectious anemia', '病毒名／病名：雞傳染性貧血（免疫抑制）'],
    ['<strong>CAM</strong>', 'chorioallantoic membrane', '絨毛尿囊膜（禽痘雞胚接種長痘斑）'],
    ['<strong>CALT</strong>', 'conjunctiva-associated lymphoid tissue', '結膜相關淋巴組織（次級免疫器官，第 16 份）'],
    ['<strong>CELO</strong>', 'chicken embryo lethal orphan', '家禽腺病毒（第 34 份：分離到不等於病因）'],
    ['<strong>CV</strong>', 'coefficient of variation', '變異係數（第 18 份血清判讀）'],
])}
      <h3>練習題</h3>
{quiz(1, '（自編）鵪鶉十二指腸與盲腸有鈕扣狀潰瘍、肝臟淺黃色壞死斑。病原是？', [('A', '<em>Clostridium colinum</em>'), ('B', '<em>Escherichia coli</em>'), ('C', '<em>Clostridium perfringens</em>'), ('D', '<em>Campylobacter coli</em>')], 'A',
      '(A) 對：潰瘍性腸炎（鵪鶉病），colinum 來自鵪鶉屬名 <em>Colinus</em>（' + W(W30, 'ue', '第 30 份') + '）。(B) 錯：大腸桿菌不造成鈕扣狀潰瘍。(C) 錯：<em>C. perfringens</em> 是壞死性腸炎（Turkish towel）。(D) 錯：<em>C. coli</em> 是彎曲桿菌，第 36 份寫其致病力低。')}
{quiz(2, '（國考 112-2 #25 改）下列病名與病原的組合，何者<strong>錯誤</strong>？', [('A', '肉毒中毒：<em>C. tetani</em>'), ('B', '壞死性腸炎：<em>C. perfringens</em>'), ('C', '壞疽性皮膚炎：<em>C. septicum</em>'), ('D', '念珠菌病：<em>Candida albicans</em>')], 'A',
      '(A) 錯（本題答案）：肉毒是 <em>C. botulinum</em>；<em>C. tetani</em> 是破傷風。(B)(C) 對：' + P('梭菌感染症', 2) + '。(D) 對：' + W(W13, 'canagent', '第 13 份') + '。')}
{quiz(3, '（自編）下列 C 開頭的學名，何者<strong>不是</strong>細菌？', [('A', '<em>Candida albicans</em>'), ('B', '<em>Chlamydia psittaci</em>'), ('C', '<em>Clostridium botulinum</em>'), ('D', '<em>Campylobacter hepaticus</em>')], 'A',
      '(A) 對：念珠菌是黴菌（酵母型）。(B) 錯：披衣菌是細菌，只是住在細胞裡。(C) 錯：梭菌是陽性產芽孢厭氧桿菌。(D) 錯：彎曲桿菌是細菌。')}
{quiz(4, '（自編）白冠病的病媒是？', [('A', '<em>Culicoides</em>（庫蠓）'), ('B', '<em>Culex</em>（家蚊）'), ('C', '<em>Capillaria</em>'), ('D', '<em>Campylobacter</em>')], 'A',
      '(A) 對：<em>L. caulleryi</em> 以糠蚊（庫蠓，<em>Culicoides</em>）傳播（' + W(W32, 'leuco', '第 32 份') + '）。(B) 錯：<em>Culex</em> 傳坦布蘇。(C) 錯：毛細線蟲是寄生蟲。(D) 錯：彎曲桿菌是細菌。')}
"""))

SECS = []
idx_rows = [[f'<a href="#section-{t[0]}">{t[1]}</a>', t[3], t[4], t[5]] for t in TOPICS]
SECS.append(('abstract', '怎麼用這頁', '⭐', '總覽', '期末複習時問到的「跨章節」概念，一題一節，集中在這裡。', f'''
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>這頁收<strong>跨好幾份講義</strong>的概念：同一個觀念在很多病裡出現（例如免疫抑制、經蛋傳播、伺機感染），單看一份講義看不出來。</li>
          <li>每個專題都附：一句話結論、牽涉哪些講義、連回原筆記、國考怎麼考、練習題。</li>
          <li>只跟單一章節有關的問題（例如「HPLC 是什麼」），照舊放在該週筆記的黃框讀書補充Note；本頁最後一節列出全部索引。</li>
          <li><strong>易錯題</strong>：請我「這題再解釋一次」的國考題、練習題，集中在國考區的<a href="../../國考/易錯題統整.html">易錯題統整</a>（跨科目），可以直接拿來自我測驗。</li>
        </ol>
      </div>
      <h3>專題目錄</h3>
{table(['專題', '一句話結論', '牽涉講義', '整理日期'], idx_rows)}
      <h3>其他跨章節的整理頁</h3>
      <ul>
        <li><a href="期末統整.html">期末統整</a>：一頁總表、症狀反查、集合題（垂直傳播、人畜共通……）、數字速背。</li>
        <li><a href="疫苗與防治概念.html">疫苗與防治概念</a>：活毒與死毒、先活後死、接種計畫怎麼看、每個病為什麼這樣防。</li>
        <li><a href="器官病變地圖.html">器官病變地圖</a>：點雞的部位看哪些病、什麼病變；或點病看它打哪些部位。</li>
      </ul>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p>內容以本學期講義筆記為準並附連結；講義沒寫、我把幾件事串起來的地方標「推測」。考試範圍以老師上課為準。</p></div>
'''))
for tid, title, icon, one, chapters, date, body in TOPICS:
    SECS.append((tid, title.split('：')[0], icon, '專題', f'{one}（整理於 {date}；牽涉：{chapters}）', body))
SECS.append(('notes', '各章讀書補充Note索引', '🗂️', '索引', '期末範圍各週筆記裡的黃框讀書補充Note（單一章節的問題），點標題直接跳到該處。',
             table(['講義', 'Note 標題'], note_index())))


def section(i, sid, name, desc, body):
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{name if sid not in [t[0] for t in TOPICS] else [t[1] for t in TOPICS if t[0] == sid][0]}</h2></div>
      <p class="section-desc">{desc}</p>
{body}
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''


tpl = open(D + '期末統整.html', encoding='utf-8').read()
head = tpl[:tpl.index('<style>/* 統整表格很寬')]
head = re.sub(r'<title>.*?</title>', '<title>禽病學：期末專題 - yc._vetalk</title>', head, count=1)
head += '<style>@media (min-width:1040px){.pagewrap{max-width:none}.pagebody{max-width:none}}\n.pagebody .table-wrap table th,.pagebody .table-wrap table td{padding:.5rem .6rem}\n.tp-fig{margin:1rem 0 1.2rem}.tp-svg{display:block;width:100%;max-width:860px;height:auto;border:1px solid var(--line,#ddd);border-radius:10px}.tp-fig figcaption{font-size:.85rem;color:var(--fg-muted,#777);margin-top:.35rem}.cflash{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:.7rem;margin:.6rem 0 1.2rem}.cflash__card{border:1px solid var(--line,#ddd);border-radius:10px;padding:.7rem .8rem;background:var(--bg,#fff)}.cflash__front{font-size:1.05rem;font-weight:700}.cflash__ask{font-size:.85rem;color:var(--fg-muted,#777);margin:.15rem 0 .35rem}.cflash__card .quiz-explain{font-size:.9rem;margin:.35rem 0 0}</style>\n</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('  </main>'):]
names = ',\n'.join(f"  {sid}: '{name}'" for sid, name, *_ in SECS)
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + names + ',\n};', tail, flags=re.S)
pagehead = f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">禽病學</a><span class="sep">›</span><span class="current">期末專題</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">期末專題：跨章節概念 Cross-chapter Concepts</h1>
      <p class="page-subtitle">複習時問到、跨好幾份講義的觀念，一題一節：一句話結論、牽涉講義、國考考法與練習題</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期禽病學講義筆記（期中第 1–12 份、期末第 13–33 份）；串連推論另標「推測」</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{TODAY}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">持續新增（目前 {len(TOPICS)} 個專題）</div></div>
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
print('wrote', OUT, '專題', len(TOPICS), '；Note 索引', len(note_index()))
