"""產生 DVM-note/大四上/反芻動物疾病學/期末專題.html：期末「跨章節」概念的集中頁（比照禽病學期末專題）。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/final_topics/build.py
- 跨章節的概念問題一題一節，加在 TOPICS（照時間順序往後加）。
- 只跟單一章節有關的問題，照舊做成週次筆記裡的黃框讀書補充Note；最後一節自動掃描 week09–13 的黃框 Note 列成索引。
- 版頭與腳本沿用 final_exam/common.py 的 assemble（借 week11 外殼）。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'final_exam'))
from common import SUB, PAGE, table, mcq, fig, assemble

OUT = SUB / '期末專題.html'
WEEKS = ['w09', 'w10', 'w11', 'w12', 'w13']

TOPICS = []

# ── 1 血氣判讀 ────────────────────────────────────────────────
bg = '''
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li><strong>三步驟</strong>：pH 看酸血或鹼血 → 誰和 pH 的方向一致（HCO₃⁻＝代謝性；pCO₂＝呼吸性）→ 另一個有沒有往「拉回來」的方向動（代償）。</li>
<li><strong>代償時 HCO₃⁻ 與 pCO₂ 同方向</strong>；兩者反方向要懷疑混合型。代償不會把 pH 完全拉回正常。</li>
<li><strong>BE 負值＝鹼缺乏＝代謝性酸中毒，要補鹼</strong>；正值＝鹼過剩＝代謝性鹼中毒（B06 共筆把正負號寫反了）。</li>
<li><strong>選輸液跟著酸鹼走</strong>：酸中毒 → 含鹼（LRS、NaHCO₃）；低氯鹼中毒 → 0.9% NaCl（＋KCl）。</li>
<li>這是<strong>余品奐老師每年必考</strong>的題組（109 學年共筆：「給離子和 blood gas，要知道如何矯正、用什麼輸液」；2025 期末余 10–15）。</li>
</ol></div>

<h3>0. 先看懂名詞</h3>
""" + table(['縮寫／名詞', '中文（英文）', '白話'], [
    ['pH', '酸鹼值', '&lt; 7.35 左右＝酸血症，&gt; 7.45 左右＝鹼血症（依參考範圍）'],
    ['<strong>HCO₃⁻</strong>', '碳酸氫根（bicarbonate）', '血中的「鹼」，由腎臟與代謝決定；代表<strong>代謝成分</strong>'],
    ['<strong>pCO₂</strong>', '二氧化碳分壓（partial pressure of CO₂）', '溶在血中的 CO₂，等於血中的「酸」，由呼吸決定；代表<strong>呼吸成分</strong>'],
    ['<strong>BE／BD</strong>', '鹼過剩（base excess）／鹼缺乏（base deficit）', '血中鹼多了還是少了多少 mEq/L；BE 負值＝鹼缺乏＝要補鹼'],
    ['<strong>AG</strong>', '陰離子間隙（anion gap）', '(Na⁺＋K⁺) − (Cl⁻＋HCO₃⁻)；升高代表血中多了沒測到的酸（乳酸、酮體、尿毒酸）'],
    ['代償', 'compensation', '一個器官出問題，另一個器官幫忙把 pH 拉回來（代謝問題由肺代償）'],
    ['tCO₂', '總二氧化碳（total CO₂）', '幾乎等於 HCO₃⁻，單位 mmol/L，和 pCO₂ 不同'],
    ['mEq', '毫當量（milliequivalent）', '電荷的量；一價離子 mEq＝mmol'],
    ['LRS', '乳酸林格氏液（Lactated Ringer’s solution）', '含乳酸鹽（代謝成 HCO₃⁻）的輸液，酸中毒時用'],
    ['Kussmaul 呼吸', 'Kussmaul breathing', '代謝性酸中毒時又深又快的呼吸，把 CO₂ 吹掉'],
]) + """
<h3>1. 最簡單的方法：怎麼判斷有沒有代償<span class="lv lv-must">必考</span></h3>
<ol>
<li><strong>先找原發</strong>：代謝性 → 另一個值看 <strong>pCO₂</strong>；呼吸性 → 另一個值看 <strong>HCO₃⁻</strong>。</li>
<li><strong>拿另一個值對照參考範圍</strong>：</li>
</ol>
''' + table(['另一個值', '判斷'], [
    ['<strong>在參考範圍內</strong>', '<strong>沒有代償</strong>'],
    ['超出範圍，和原發<strong>同方向</strong>（都 ↓ 或都 ↑）', '<strong>有代償</strong>'],
    ['超出範圍，和原發<strong>反方向</strong>', '不是代償，是<strong>混合型</strong>（兩個問題同時存在）'],
]) + '''
<ol start="3">
<li><strong>有代償的話看 pH</strong>：還在範圍外＝<strong>部分代償</strong>（考試幾乎都是這種）；回到範圍內才是完全代償，但代償通常拉不回正常，看到要想是不是混合型。</li>
</ol>
<p><strong>為什麼同方向就是代償</strong>：HCO₃⁻ 是鹼、pCO₂ 是酸。鹼少了（HCO₃⁻ ↓），要把 pH 拉回來只能讓酸也少一點（pCO₂ ↓）→ 兩個一起往下。若 HCO₃⁻ ↓ 而 pCO₂ ↑，等於鹼少了酸又多了，兩邊都讓 pH 更低，不可能是在救 pH。</p>
''' + table(['步驟', 'p.22 山羊（pH 7.016、HCO₃⁻ 4.2、pCO₂ 16.3）', '2025 題組（pH 7.63、HCO₃⁻ 37.7、pCO₂ 39）'], [
    ['① 原發', 'pH ↓、HCO₃⁻ ↓ → 代謝性酸中毒 → 看 pCO₂', 'pH ↑、HCO₃⁻ ↑ → 代謝性鹼中毒 → 看 pCO₂'],
    ['② 另一個值', '16.3 &lt; 34.6，和 HCO₃⁻ 同方向 → <strong>有代償</strong>', '39 在 34.6–48.8 內 → <strong>沒有代償</strong>'],
    ['③ pH', '7.016 未回 7.3–7.5 → <strong>部分代償</strong>', '—'],
]) + '''
<h4>為什麼 2025 題組 pCO₂ 在範圍內就是「沒有代償」</h4>
<ul>
<li>代謝性鹼中毒要代償，pCO₂ 應該<strong>往上、超出範圍</strong>（和 HCO₃⁻ 同方向）；實際 39 在 34.6–48.8 內，還略低於平均 40.6 → 完全沒往上 → <strong>沒有代償</strong>。</li>
<li>用數字看（補充）：實際（37.7／39）算出 pH 約 7.61（報告 7.63）；若有預期代償（pCO₂ 約 49.5，犬的經驗式估算），pH 約 7.50。pCO₂ 沒動，pH 才這麼高。</li>
<li>為什麼沒代償（補充）：少呼吸會缺氧（這張 pO₂ 41 mmHg），身體不太願意壓低呼吸；疝痛的疼痛讓呼吸變快；可能還在急性期。</li>
<li>「沒有代償」是和<strong>參考範圍</strong>比；「代償不足」是和<strong>預期值</strong>比，兩種都說得通。作答寫出依據：「pCO₂ 39.0 mmHg 在參考範圍內，未見呼吸代償。」</li>
</ul>
''' + table(['', 'p.22 山羊（酸中毒）', '2025 題組（鹼中毒）'], [
    ['原發', 'HCO₃⁻ ↓', 'HCO₃⁻ ↑'],
    ['代償時 pCO₂ 該怎麼走', '往下', '往上'],
    ['實際 pCO₂', '16.3，<strong>低於範圍</strong>', '39，<strong>在範圍內</strong>'],
    ['判斷', '有代償（部分）', '沒有代償'],
]) + '''
<div class="quiz-item"><span class="quiz-type quiz-type-saq">練習</span>
  <div class="quiz-q">pH 7.25、HCO₃⁻ 15、pCO₂ 30（山羊參考範圍），有沒有代償？</div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：代謝性酸中毒，有呼吸代償（部分代償）</div><p class="quiz-explain">pH 低、HCO₃⁻ 低 → 原發代謝性酸中毒；pCO₂ 30 低於 34.6，兩者都 ↓ 同方向 → 有代償；pH 7.25 還沒到 7.3 → 部分代償。</p></details>
</div>

<h3>2. 為什麼這樣判讀：pH 由比值決定<span class="lv lv-know">理解</span></h3>
<ul>
<li>CO₂ ＋ H₂O ⇌ H₂CO₃ ⇌ H⁺ ＋ HCO₃⁻：pH 取決於 <strong>HCO₃⁻（鹼，腎臟與代謝管）／pCO₂（酸，肺管）</strong> 的比值。</li>
<li>哪一邊先出問題＝原發；身體用<strong>另一個器官</strong>把比值拉回來＝代償。代謝問題由肺代償（快，數分鐘到數小時）；呼吸問題由腎代償（慢，數天）（補充）。</li>
<li>因為代償是讓分子分母「一起動」來維持比值，所以代償時兩者<strong>同方向</strong>。</li>
</ul>
<p><strong>用 p.22 山羊的數字算一次</strong>（pH ＝ 6.1 ＋ log［HCO₃⁻ ÷ (0.03 × pCO₂)］，補充）：</p>
''' + table(['情況', 'HCO₃⁻', 'pCO₂', '比值', '算出的 pH'], [
    ['正常山羊（參考範圍中間值）', '24.5', '41.7', '約 20', '約 7.39'],
    ['這頭羊如果肺完全沒代償', '4.2', '41.7', '約 3.4', '<strong>約 6.63</strong>'],
    ['這頭羊實際的數值', '4.2', '16.3', '約 8.6', '約 7.03（報告 7.016）'],
]) + '''
<ul>
<li><strong>為什麼要代償</strong>：分子掉到 4.2，若肺不動 pH 會是 6.6 左右，動物活不了。</li>
<li><strong>為什麼同方向</strong>：分子變小，只能讓分母也變小（吹掉 CO₂）才能把比值拉回來。</li>
<li><strong>為什麼不完全</strong>：比值要回到 20，pCO₂ 得降到約 7 mmHg，吹不到、呼吸肌也會累；而且代償是被「異常的 pH」推動的，pH 一正常刺激就消失 → 停在接近但未到正常，<strong>不會矯枉過正</strong>。</li>
<li><strong>反方向＝混合型</strong>：HCO₃⁻ ↓＋pCO₂ ↑ → 代謝性＋呼吸性酸中毒（下痢犢牛併發肺炎或喘不動）；HCO₃⁻ ↑＋pCO₂ ↓ → 代謝性＋呼吸性鹼中毒（皺胃移位又疼痛過度換氣）（補充）。兩邊都把 pH 推向同一側，病況更危險。</li>
<li><strong>鹼中毒的代償本來就有限</strong>：要靠呼吸變慢留 CO₂，但會缺氧，所以常看不出來；2025 題組 pCO₂ 39 在正常範圍 → 答「沒有代償」（寫「代償不足」也說得通）。</li>
<li><strong>進階（補充，應該不考）</strong>：小動物與人醫估算代謝性酸中毒的預期 pCO₂ ≈ 1.5 × HCO₃⁻ ＋ 8（±2）；這頭羊 12.3–16.3，實際 16.3 → 代償程度符合預期。反芻獸沒有確立的公式。</li>
</ul>

<h3>3. 四種原發異常與代償方向<span class="lv lv-must">必考</span></h3>
''' + table(['原發異常', 'pH', '原發變化', '代償', '反芻獸常見原因'], [
    ['代謝性酸中毒', '↓', 'HCO₃⁻ ↓、BE 負', 'pCO₂ ↓（呼吸變深變快，Kussmaul）', '新生兒下痢、穀物過食（乳酸）、腸毒血症、休克、腎衰竭、妊娠毒血症（酮體）'],
    ['代謝性鹼中毒', '↑', 'HCO₃⁻ ↑、BE 正', 'pCO₂ ↑（呼吸變慢變淺）', '<strong>皺胃排空受阻</strong>：皺胃移位或扭轉、皺胃阻塞、迷走神經性消化不良、TRP、十二指腸阻塞（低氯低鉀）'],
    ['呼吸性酸中毒', '↓', 'pCO₂ ↑', 'HCO₃⁻ ↑（腎，慢）', '換氣不足：嚴重肺炎（BRD）、麻醉或鎮靜過深、腹脹壓迫橫膈（嚴重鼓脹）（補充）'],
    ['呼吸性鹼中毒', '↑', 'pCO₂ ↓', 'HCO₃⁻ ↓（腎，慢）', '過度換氣：熱緊迫、疼痛、焦慮（補充）'],
]) + '''
<div class="alert alert-warn"><div class="alert-label">注意</div><p>pCO₂ 低不一定是呼吸性鹼中毒：pH 低時，pCO₂ 低是在<strong>代償</strong>代謝性酸中毒。先看 pH，再決定誰是原發。</p></div>

<h3>4. 兩個病例並排練：方向剛好相反<span class="lv lv-must">必考</span></h3>
''' + table(['步驟', '2025 期末題組（1 歲公羊疝痛）', 'p.22 山羊病例'], [
    ['數值', 'pH 7.63、pCO₂ 39、HCO₃⁻ 37.7、BE +16', 'pH 7.016、pCO₂ 16.3、HCO₃⁻ 4.2、BE −26.9'],
    ['① pH', '&gt; 7.5 → <strong>鹼血症</strong>', '&lt; 7.3 → <strong>酸血症</strong>（很嚴重）'],
    ['② 原發', 'HCO₃⁻ ↑、BE 正，和 pH 同方向 → <strong>代謝性鹼中毒</strong>', 'HCO₃⁻ ↓、BE 負 → <strong>代謝性酸中毒</strong>'],
    ['③ 代償', 'pCO₂ 39 在正常範圍 → <strong>沒有（或尚未）代償</strong>', 'pCO₂ 16.3 ↓，和 HCO₃⁻ 同方向 → <strong>有呼吸代償，不完全</strong>'],
    ['可能原因', '疝痛＋鹼中毒 → 想皺胃或近端腸道阻塞（HCl 卡住）', 'AG ≈ 22 偏高（尿毒酸、酮體、D-乳酸）；高血糖要想腸毒血症'],
    ['選輸液', '<strong>0.9% NaCl</strong>（補 Cl⁻，讓腎能排掉 HCO₃⁻）；缺鉀加 KCl', '<strong>含鹼</strong>：LRS、1.3% 等張 NaHCO₃；不用 NaCl'],
    ['算量', '4 kg、脫水 5%：補水 200 mL ＋ 維持 50 mL/kg/day × 4 ＝ 200 mL → <strong>400 mL／天</strong>', '補鹼 ＝ 26.9 × BW × 0.3（成羊）；40 kg 假設 ≈ 323 mEq（8.4% NaHCO₃ ≈ 323 mL），先給一半再複查'],
    ['預測呼吸', '不治療 → 呼吸<strong>變慢</strong>（留 CO₂ 代償鹼中毒）', '已在代償 → 呼吸變深變快；pH 改善後才慢下來'],
    ['陷阱', '尿可能是酸的（<strong>反常性酸尿</strong>）', '酸矯正後 K⁺ 回細胞 → 複查 K⁺ 2.7 → <strong>要補鉀</strong>'],
]) + '''
<p style="font-size:.9em">題組原題與逐題詳解見 [[kg:yucase|期末考古・余品奐血氣題組]]；p.22 病例逐項判讀見 [[w11:calc|week11 第 5 節讀書補充Note]]。</p>

<h3>5. 判讀時順手看的三個東西<span class="lv lv-know">理解</span></h3>
''' + table(['項目', '怎麼算／看', '代表什麼'], [
    ['BE（鹼過剩／鹼缺乏）', '負值＝缺鹼；數字直接代進補鹼公式', 'HCO₃⁻（mEq）＝ BD × BW × <strong>0.6</strong>（新生兒）／<strong>0.3</strong>（成年）；8.4% NaHCO₃ ＝ 1 mEq/mL'],
    ['陰離子間隙（AG）', '(Na⁺＋K⁺) − (Cl⁻＋HCO₃⁻)；講義參考約 12–16', '升高＝多了沒測到的酸（乳酸、酮體、尿毒酸）；正常或偏低＋高氯＝流失 HCO₃⁻（下痢）'],
    ['K⁺ 與 Cl⁻', '酸中毒時 K⁺ 理應偏高；低氯合併鹼中毒', '酸中毒卻 K⁺ 正常或低 → 全身缺鉀，矯正後會更低；低氯低鉀鹼中毒 → 皺胃排空受阻'],
]) + '''

<h3>6. pCO₂、tCO₂、EtCO₂ 差在哪<span class="lv lv-know">理解</span></h3>
<ul>
<li><strong>pCO₂</strong>：溶在血液裡的 CO₂ <strong>分壓（mmHg）</strong>，反映<strong>換氣</strong>，是血氣的「呼吸成分」。動脈 PaCO₂ 直接反映肺；靜脈 PvCO₂ 經過組織後多收一些，通常比動脈高約 3–6 mmHg（補充）。2025 題組是<strong>靜脈血</strong>，判斷酸鹼、代償可以，評估肺功能要抽動脈血（講義：看氧合抽動脈血）。</li>
<li><strong>tCO₂</strong>：總二氧化碳（<strong>mmol/L</strong>），幾乎等於 HCO₃⁻，屬<strong>代謝成分</strong>；2025 題組 tCO₂ 38.9，和 pCO₂ 39 數字接近只是巧合，單位與意義都不同。</li>
<li><strong>EtCO₂（end-tidal CO₂）</strong>：麻醉機 capnography 量<strong>呼出氣體</strong>的呼氣末 CO₂ 分壓；呼氣末氣體來自肺泡、和動脈血接近平衡 → 可以<strong>估 PaCO₂</strong>，不用抽血、每口氣都看得到。</li>
</ul>
''' + table(['', '量什麼', '和 PaCO₂ 的關係'], [
    ['PvCO₂（靜脈血氣）', '經過組織後的血', '比 PaCO₂ 高約 3–6 mmHg'],
    ['PaCO₂（動脈血氣）', '剛離開肺的血', '標準'],
    ['EtCO₂（麻醉機）', '呼氣末的氣體', '正常比 PaCO₂ 低約 2–5 mmHg'],
]) + '''
<ul>
<li>大小順序通常：<strong>PvCO₂ ＞ PaCO₂ ＞ EtCO₂</strong>（補充）。</li>
<li>EtCO₂ 比 PaCO₂ 低，是因為<strong>死腔</strong>（有通氣沒血流的肺泡）的氣體沒有 CO₂，混進呼出氣把它稀釋；死腔越大差越多：低血壓、心輸出量下降、肺栓塞、<strong>大動物麻醉側躺或仰躺的通氣血流不匹配</strong>（反芻獸、馬常比犬貓大很多）。所以大動物 EtCO₂ 看<strong>趨勢</strong>，要準確數字還是抽動脈血氣（補充）。</li>
<li>和代償連起來：代謝性鹼中毒 → 呼吸變慢 → pCO₂ ↑（麻醉中 EtCO₂ 也偏高）；代謝性酸中毒 → 呼吸變深變快 → pCO₂ ↓（EtCO₂ 偏低，例如 p.22 山羊 pCO₂ 16.3）。</li>
</ul>

<h3>7. 尿 pH 和血氣怎麼對照<span class="lv lv-must">必考</span></h3>
''' + table(['情境', '血液', '尿', '說明'], [
    ['正常反芻獸', '正常', '<strong>鹼性 7.5–8.5</strong>', '吃草，鹼性飲食'],
    ['瘤胃酸中毒', '酸', '酸（pH 5–6）', '<strong>一致</strong>：腎在排酸'],
    ['皺胃阻塞、移位', '鹼', '<strong>酸</strong>', '<strong>反常性酸尿</strong>：缺氯缺鉀＋脫水，腎只能排 H⁺ 換 Na⁺（2025 余 1）'],
    ['陰離子鹽（乾乳期）', '輕度酸', '酸化', '用尿 pH 監測陰離子鹽有沒有效（B06 共筆 1006）'],
]) + '''

<h3>8. 考試怎麼考<span class="lv lv-must">必考</span></h3>
<ol>
<li><strong>題組固定問法</strong>：酸血或鹼血 → 代謝或呼吸 → 有無代償 → 選哪一種輸液 → 補水／補鹼量或一日總量 → 不治療呼吸變快或變慢；可能再加「治療後注意哪個離子」。</li>
<li><strong>「何者錯誤」陷阱</strong>：
  <ol type="a">
  <li>「pCO₂ 低代表原發呼吸性鹼中毒」→ 錯，要先看 pH。</li>
  <li>「BE 正值要補鹼」→ 錯。</li>
  <li>「代謝性酸中毒選 0.9% NaCl」→ 錯；「皺胃阻塞選 LRS」→ 錯（缺的是 Cl⁻）。</li>
  <li>「代償後 pH 會回到正常」→ 錯。</li>
  <li>「反常性酸尿是盲腸或結腸阻塞」→ 錯，是皺胃或近端腸道（2025 余 1）。</li>
  <li>「新生兒補鹼係數 0.3」→ 錯，新生兒 0.6、成年 0.3。</li>
  </ol></li>
<li><strong>練法</strong>：上面兩個病例遮住右邊兩欄，自己從數值一路答到「陷阱」；再做 [[mk:ycase|期末模擬考的三組血氣題組]]。</li>
</ol>

<h3>9. 小測驗</h3>
''' + ''.join(mcq(q) for q in [
    dict(id='BG1', q='一頭乳牛 pH 7.52、HCO₃⁻ 38、pCO₂ 50、Cl⁻ 78（低），尿 pH 6.0。下列判讀何者<strong>錯誤</strong>？',
         opts=['代謝性鹼中毒', 'pCO₂ 升高是呼吸代償', '尿 pH 6.0 是反常性酸尿', '應選 Lactated Ringer’s 矯正'],
         ans='D', ex=['pH ↑、HCO₃⁻ ↑ 同方向 → 代謝性鹼中毒。對。',
                      '鹼中毒時呼吸變慢、留下 CO₂ → pCO₂ ↑，和 HCO₃⁻ 同方向＝代償。對。',
                      '反芻獸正常尿是鹼性；血鹼尿酸＝反常性酸尿，常見於皺胃排空受阻。對。',
                      '缺的是 Cl⁻（與 K⁺），要給 <strong>0.9% NaCl（＋KCl）</strong>；LRS 含乳酸鹽會代謝成 HCO₃⁻，加重鹼中毒。錯，選這個。']),
    dict(id='BG2', q='3 kg 羔羊下痢，BE −16 mEq/L，脫水 10%。下列何者<strong>正確</strong>？',
         opts=['補鹼 ＝ 16 × 3 × 0.3 ＝ 14.4 mEq', '補鹼 ＝ 16 × 3 × 0.6 ＝ 28.8 mEq，8.4% NaHCO₃ 約 29 mL', '補水 ＝ 0.1 × 3 ＝ 30 mL', 'BE 負值代表鹼過剩，不需補鹼'],
         ans='B', ex=['新生兒係數是 0.6 不是 0.3。錯。',
                      '講義例題（p.20）：0.6 × 16 × 3 ＝ 28.8 mEq；8.4% NaHCO₃ ＝ 1 mEq/mL → 約 29 mL。對。',
                      '0.1 × 3 kg ＝ 0.3 L ＝ <strong>300 mL</strong>，不是 30 mL。錯。',
                      'BE 負值＝鹼缺乏＝代謝性酸中毒，要補鹼。錯。']),
    dict(id='BG3', q='pH 7.10、HCO₃⁻ 10、pCO₂ 30 的羔羊，下列何者<strong>錯誤</strong>？',
         opts=['酸血症', '代謝性酸中毒', 'pCO₂ 30 偏低，表示另有原發呼吸性鹼中毒', '有呼吸代償但 pH 仍低'],
         ans='C', ex=['pH &lt; 7.3。對。', 'HCO₃⁻ ↓ 和 pH 同方向。對。',
                      'pH 低時 pCO₂ 低是<strong>代償</strong>，兩者同方向，不需要另一個原發異常來解釋。錯，選這個。',
                      '代償不會把 pH 完全拉回正常。對。']),
    dict(id='BG4', q='山羊代謝性酸中毒（pH 7.02），K⁺ 3.5 mEq/L。以 NaHCO₃ 矯正後最需要注意什麼？',
         opts=['高血鉀', '低血鉀', '高血鈉', '低血糖'],
         ans='B', ex=['酸中毒時 K⁺ 本應從細胞移出而偏高；矯正後不會更高。錯。',
                      '酸中毒時 K⁺ 只有 3.5 → 全身已缺鉀；矯正後 H⁺ 出細胞、K⁺ 回細胞 → 血鉀更低（p.22 複查值 2.7）→ 要補鉀。對。',
                      'NaHCO₃ 含鈉，但量算好通常不是最主要問題。錯。',
                      '這個病例是高血糖（318 mg/dL）。錯。']),
])

TOPICS.append(('bloodgas', '血氣判讀：怎麼判讀、為什麼、怎麼考', '🩸',
               '先 pH、再找原發、最後看代償；BE 負值才補鹼；輸液跟著酸鹼與 Cl⁻ 走。', 'week09、week11、2025 期末余 10–15', '2026-12-22', bg))


# ── 2 NEB → NEFA → 酮症與脂肪肝 ─────────────────────────────────
nefa = """
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li><strong>一句話</strong>：產後吃不夠（能量負平衡，negative energy balance, NEB）→ 分解身體脂肪 → 大量<strong>游離脂肪酸（non-esterified fatty acids, NEFA）</strong>進肝 → 燒不完的變成<strong>酮體</strong>（酮症）或堆成<strong>三酸甘油酯（TAG）</strong>（脂肪肝）。名詞看不懂先看下面第 0 節。</li>
<li>反芻獸<strong>不從腸道吸收葡萄糖</strong>，靠<strong>丙酸</strong>糖質新生；丙酸不夠是整條鏈卡住的關鍵。</li>
<li>許凱程老師 <strong>105、108、2021、2022、2023 都考</strong>：簡述機轉、解釋圖、2023 改成圖挖空。</li>
</ol></div>
<h3>0. 先看懂名詞（下面一直會用到）</h3>
""" + table(['縮寫／名詞', '中文（英文全名）', '白話：它是什麼'], [
    ['<strong>NEB</strong>', '能量負平衡（negative energy balance）', '吃進來的能量 &lt; 用掉的能量，入不敷出。產後乳量暴增、食慾卻下降時就會發生'],
    ['<strong>DMI</strong>', '乾物質採食量（dry matter intake）', '扣掉水分後牛一天吃進多少飼料；產前後會下降'],
    ['<strong>TAG</strong>', '三酸甘油酯（triacylglycerol／triglyceride）', '身體儲存脂肪的形式：一個甘油接三條脂肪酸。脂肪組織、肝臟裡的油都是它'],
    ['<strong>NEFA</strong>', '非酯化脂肪酸，又叫游離脂肪酸（non-esterified fatty acids）', 'TAG 被拆開後掉下來的「單條脂肪酸」，在血液裡游來游去、送去給各器官當燃料。NEFA 高＝身體正在大量燒自己的脂肪'],
    ['lipolysis／lipogenesis', '脂肪分解／脂肪合成', '分解＝把 TAG 拆成 NEFA＋甘油；合成＝反過來存成脂肪'],
    ['荷爾蒙敏感脂解酶', 'hormone-sensitive lipase', '負責拆脂肪的酵素；升糖素、皮質類固醇、ACTH（促腎上腺皮質素）、兒茶酚胺讓它變快，胰島素讓它變慢'],
    ['丙酸', 'propionate', '瘤胃細菌發酵產生的揮發性脂肪酸之一；肝臟拿它做葡萄糖'],
    ['糖質新生', 'gluconeogenesis', '肝臟用非糖的原料（反芻獸主要是丙酸）自己做葡萄糖'],
    ['β-氧化', 'β-oxidation', '把脂肪酸一段一段切成 acetyl CoA 的過程'],
    ['<strong>acetyl CoA</strong>', '乙醯輔酶 A（acetyl coenzyme A）', '脂肪、醣類燒到一半的共同中間產物；要進克氏循環才能完全燒成能量'],
    ['克氏循環', 'Krebs cycle（檸檬酸循環、TCA cycle）', '細胞裡把 acetyl CoA 燒成能量的循環'],
    ['草醯乙酸', 'oxaloacetate', '克氏循環的「接手分子」：acetyl CoA 要和它結合才進得去；也是做葡萄糖的原料，反芻獸主要來自丙酸'],
    ['<strong>酮體</strong>', 'ketone bodies', 'acetyl CoA 進不了克氏循環時，肝臟把它改做成的替代燃料：乙醯乙酸、<strong>BHB</strong>、丙酮'],
    ['<strong>BHB</strong>', 'β-羥丁酸（β-hydroxybutyrate）', '血中最多、最穩定的酮體，用來驗酮症（尿試紙驗不到它）'],
    ['<strong>VLDL</strong>', '極低密度脂蛋白（very low density lipoprotein）', '肝臟把 TAG 打包送出去的「貨車」；送到乳房變成乳脂'],
    ['酯化', 'esterification', '把脂肪酸重新接回甘油、做成 TAG'],
    ['酮症／脂肪肝', 'ketosis／fatty liver', '酮體太多堆在血中＝酮症；TAG 堆在肝細胞裡＝脂肪肝'],
]) + """
""" + fig('img/week12_乳牛疾病/dairy_p022.jpg', '講義 Figure 1：NEFA 進入肝臟後的去向（考試的圖）', '來源：課程講義〈Diseases of Dairy Cattle〉p.22') + """
<h3>1. 為什麼會能量負平衡（NEB）<span class="lv lv-must">必考</span></h3>
<ul>
<li>分娩後乳量快速上升，做乳糖要大量葡萄糖；但分娩前後<strong>乾物質採食量（DMI）反而下降</strong>。</li>
<li>反芻獸的葡萄糖要靠肝臟用瘤胃的<strong>丙酸</strong>做（糖質新生）；吃少 → 丙酸少 → 葡萄糖不夠 → <strong>NEB（negative energy balance）</strong>。</li>
</ul>
<h3>2. 脂肪組織：脂肪被拆開<span class="lv lv-must">必考</span></h3>
""" + fig('img/week12_乳牛疾病/dairy_p024.jpg', '講義：脂肪組織與肝細胞（荷爾蒙敏感脂解酶的開關與肝內去向）', '來源：課程講義〈Diseases of Dairy Cattle〉p.24') + """
<ul>
<li>脂肪組織的<strong>三酸甘油酯（TAG）</strong>被<strong>荷爾蒙敏感脂解酶</strong>分解（<strong>lipolysis</strong>）→ <strong>NEFA ＋ glycerol</strong>。</li>
<li>促進（＋）：glucagon、皮質類固醇、ACTH、兒茶酚胺（分娩緊迫時都升高）；抑制（−）：<strong>胰島素</strong>（產後血糖低、胰島素低 → 煞車放開）。</li>
<li>所以「lipolysis exceeds lipogenesis」→ 血中 NEFA 上升，大部分被<strong>肝臟</strong>吸收（血中越高、肝吸收越多）；一部分直接到乳房做乳脂（補充）。</li>
</ul>
<h3>3. 肝臟：NEFA 的三條路<span class="lv lv-must">必考</span></h3>
""" + table(['路線', '發生什麼', '結果'], [
    ['① 往上：燒掉', 'β-oxidation → <strong>acetyl CoA</strong> → <strong>Krebs cycle</strong>', '產生能量；同時肝臟用丙酸做葡萄糖（圖上 Krebs → GLUCOSE）'],
    ['② 往上但卡住', 'acetyl CoA 進克氏循環要<strong>草醯乙酸（oxaloacetate）</strong>接手，它也來自丙酸；產後丙酸不足、草醯乙酸又被拿去做葡萄糖 → acetyl CoA 堆積', '做成<strong>酮體</strong>：乙醯乙酸、<strong>BHB</strong>、丙酮；心、骨骼肌、腎、乳腺、腸可利用；過多 → <strong>酮症</strong>'],
    ['③ 往下：再包回去', 'NEFA <strong>再酯化</strong>＋glycerol → <strong>triglycerides</strong> → 包成 <strong>VLDL</strong> 送到乳房成乳脂', '反芻獸肝臟輸出 VLDL 能力差（補充）→ TAG 堆在肝細胞 → <strong>脂肪肝</strong>'],
]) + """
<h3>4. 造成的疾病<span class="lv lv-must">必考</span></h3>
""" + table(['疾病', '來自', '表現與診斷'], [
    ['<strong>酮症</strong> ketosis', '路線 ②', '約 15% 產後牛；呼氣、乳、尿有甜味（丙酮）；食慾乳量降、體重快速下降；血中 <strong>BHB</strong> ↑；驗血不要靠尿試紙（驗不到 BHB）'],
    ['<strong>脂肪肝</strong> fatty liver（fat cow syndrome）', '路線 ③', '肝腫大、變黃、邊緣圓鈍；<strong>NEFA</strong> ↑；<strong>肝臟切片確診</strong>；過肥牛症候群可視為酮症的一型'],
    ['連鎖疾病（加分）', 'NEB、NEFA ↑ → 免疫抑制', '皺胃移位、胎衣滯留、子宮炎、乳房炎（week13 [[w13:postpartum|產後疾病關係圖]]）'],
]) + """
<ul>
<li><strong>太胖的牛風險更高</strong>：乾乳期太胖 → 產後脂肪動員更兇 → NEFA 大量湧進肝；所以乾乳時 BCS 控制在 3.5、巔峰泌乳不低於 2.5（[[w12:fertility|week12]]）。</li>
<li><strong>羊也是同一條路</strong>：多胎母羊妊娠末期吃不夠 → 酮體堆積＝<strong>妊娠毒血症</strong>，常合併低血鈣，要同時驗血鈣與 BHB（[[w11:tetany|week11]]）。</li>
</ul>
<h3>5. 考試這樣寫（約 6 點，關鍵字中英並列）<span class="lv lv-must">必考</span></h3>
<ol>
<li>分娩後乳量上升、DMI 下降 → <strong>能量負平衡（NEB）</strong>；反芻獸靠丙酸糖質新生，丙酸不足。</li>
<li>脂肪組織 <strong>lipolysis &gt; lipogenesis</strong>：hormone-sensitive lipase（glucagon、皮質類固醇、兒茶酚胺 ↑；胰島素 ↓）把 TAG 分解為 <strong>NEFA ＋ glycerol</strong>，NEFA 經血液大部分被肝攝取。</li>
<li>肝內去向 ①：β-oxidation → <strong>acetyl CoA → Krebs cycle</strong> 產能、合成葡萄糖。</li>
<li>去向 ②：丙酸與草醯乙酸不足 → acetyl CoA 堆積 → <strong>酮體（acetoacetate、BHB、acetone）</strong>；可被心、骨骼肌、腎、乳腺、腸利用，過多 → <strong>酮症</strong>。</li>
<li>去向 ③：<strong>再酯化成 triglycerides</strong>，以 <strong>VLDL</strong> 輸出成乳脂；反芻獸 VLDL 輸出有限 → TAG 堆積 → <strong>脂肪肝</strong>（肝臟切片確診）。</li>
<li>後續：免疫抑制，皺胃移位、胎衣滯留、子宮炎、乳房炎風險上升。</li>
</ol>
<h3>6. 挖空練習（2023 考法）</h3>
<p>遮住上面的 Figure 1，自己填這 10 個位置：<strong>GLUCOSE、KREBS、ACETYL CoA、KETONES（BHB）、NEFAs、TRIGLYCERIDES（Fatty Liver）、VLDL、milk fat、MUSCLE、ADIPOSE</strong>。歷屆原題見 [[kg:xupast|期末考古・許凱程歷屆原題]]；同圖挖空也在 [[mk:saq|期末模擬考・簡答]]。</p>
<h3>7. 小測驗</h3>
""" + ''.join(mcq(q) for q in [
    dict(id='NF1', q='關於乳牛產後 NEFA 代謝，下列何者<strong>錯誤</strong>？',
         opts=['胰島素抑制荷爾蒙敏感脂解酶', '反芻獸主要從腸道吸收葡萄糖，所以丙酸不重要', '丙酸不足時 acetyl CoA 會轉成酮體', '肝內 NEFA 可再酯化成三酸甘油酯'],
         ans='B', ex=['胰島素是脂解的煞車；產後胰島素低 → 脂解增加。對。',
                      '反芻獸<strong>不從腸道吸收葡萄糖</strong>，靠丙酸糖質新生，丙酸是關鍵。錯，選這個。',
                      '草醯乙酸（來自丙酸）不足，acetyl CoA 進不了克氏循環 → 酮體。對。',
                      '再酯化成 TAG，再以 VLDL 輸出；輸出不及 → 脂肪肝。對。']),
    dict(id='NF2', q='脂肪肝的確診方法是？', opts=['尿酮試紙', '血中 BHB', '肝臟切片', '瘤胃液 pH'],
         ans='C', ex=['尿酮試紙驗不到 BHB，而且是看酮症。錯。', 'BHB 主要反映酮症。錯。', '講義：脂肪肝確診靠<strong>肝臟切片</strong>（{dairy:28}）。對。', '瘤胃液 pH 是酸中毒。錯。']),
    dict(id='NF3', q='下列哪一個組織<strong>不在</strong>講義列出能利用酮體的組織中？', opts=['心臟', '骨骼肌', '泌乳中的乳腺', '肝臟'],
         ans='D', ex=['講義列出：heart、skeletal muscle、kidney、lactating mammary glands、intestinal tissues。對（在名單上）。', '在名單上。', '在名單上。',
                      '肝臟是<strong>製造</strong>酮體的地方，講義列的利用組織沒有肝臟（補充：肝臟缺少把酮體轉回乙醯乙醯 CoA 的酶）。選這個。']),
])
TOPICS.append(('nefa', '能量負平衡（NEB）→ 游離脂肪酸（NEFA）→ 酮症與脂肪肝', '🧈',
               '產後吃不夠（能量負平衡 NEB）→ 脂肪分解 → 游離脂肪酸（NEFA）進肝 → 燒不完變酮體（酮症）或堆成三酸甘油酯（TAG，脂肪肝）；丙酸不足是關鍵。', 'week11、week12、week13；許凱程 105／108／2021／2022／2023', '2026-12-22', nefa))

# ── 3 乳房炎病原 C 或 E ─────────────────────────────────────────
mb = """
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li><strong>接觸性（C）</strong>＝住在乳房、靠擠乳牛傳牛；<strong>環境性（E）</strong>＝住在糞便、墊料、水。</li>
<li>接觸性只有 4 隻：<strong>金、無、棒、黴</strong>（<em>S. aureus</em>、<em>S. agalactiae</em>、<em>C. bovis</em>、<em>Mycoplasma</em>）；其他全部環境性。</li>
<li>許凱程老師 108、2021、2022 都考；2022 是 10 隻菌填 C 或 E（英文）。</li>
</ol></div>
<h3>1. 接觸性：金、無、棒、黴<span class="lv lv-must">必考</span></h3>
""" + table(['記法', '中文', '英文', '字根'], [
    ['<strong>金</strong>', '金黃色葡萄球菌', '<em>Staphylococcus aureus</em>', 'aureus＝金色'],
    ['<strong>無</strong>', '無乳鏈球菌', '<em>Streptococcus agalactiae</em>', 'a-（無）＋ galact（乳）；只能住乳房'],
    ['<strong>棒</strong>', '牛棒狀桿菌', '<em>Corynebacterium bovis</em>', 'coryne＝棍棒；bovis＝牛的'],
    ['<strong>黴</strong>', '黴漿菌', '<em>Mycoplasma</em> spp.', 'myco＋plasma；沒有細胞壁'],
]) + """
<p>英文記法：兩個 A（aureus、agalactiae）＋一個 B（<em>C. bovis</em>）＋一個 M（<em>Mycoplasma</em>）。</p>
<h3>2. 環境性：糞、水、鏈球菌<span class="lv lv-must">必考</span></h3>
""" + table(['來源', '中文', '英文', '字根'], [
    ['糞便、墊料（coliforms）', '大腸桿菌', '<em>Escherichia coli</em>', 'coli＝結腸'],
    ['', '克雷伯氏肺炎桿菌', '<em>Klebsiella pneumoniae</em>', '人名 Klebs；pneumon＝肺'],
    ['', '變形桿菌', '<em>Proteus</em>', '會變形的海神 Proteus'],
    ['水', '綠膿桿菌（假單胞菌）', '<em>Pseudomonas</em>', 'pseudo（假）＋ monas'],
    ['環境性鏈球菌', '停乳鏈球菌', '<em>Streptococcus dysgalactiae</em>', 'dys-（不良）＋ galact（乳）'],
    ['', '乳房鏈球菌', '<em>Streptococcus uberis</em>', 'uber＝乳房'],
    ['', '牛鏈球菌', '<em>Streptococcus bovis</em>', 'bovis＝牛的'],
]) + """
<p>規則：<strong>鏈球菌裡只有無乳鏈球菌是接觸性</strong>，其他鏈球菌都是環境性。講義出處 [[w12:mastitis|week12 乳房炎]]（{dairy:4}–{dairy:5}）。</p>
<h3>3. 三個陷阱<span class="lv lv-must">必考</span></h3>
<ol>
<li><em>S. uberis</em> 名字是「乳房」，卻是<strong>環境性</strong>（住墊料）。</li>
<li><em><strong>C.</strong> bovis</em>（棒狀桿菌）＝C；<em><strong>S.</strong> bovis</em>（鏈球菌）＝E——它就是[[w09:lactic|瘤胃乳酸酸中毒]]產乳酸的那隻，住瘤胃與糞便。看屬名分。</li>
<li><em>S. dysgalactiae</em>：2021 投影片放接觸型，<strong>今年講義放環境型</strong>，考試寫 E。</li>
</ol>
<h3>4. 一張圖記全部</h3>
<div class="alert alert-info"><div class="alert-label">重點</div><p><strong>C（住乳房，靠擠乳傳）</strong>：金、無、棒、黴＝<em>S. aureus</em>、<em>S. agalactiae</em>、<em>C. bovis</em>、<em>Mycoplasma</em><br><strong>E（住糞、水、墊料）</strong>：糞便＝<em>E. coli</em>、<em>Klebsiella</em>、<em>Proteus</em>；水＝<em>Pseudomonas</em>；鏈球菌＝<em>S. dysgalactiae</em>、<em>S. uberis</em>、<em>S. bovis</em></p></div>
<h3>5. 練習（2022 期中原題）</h3>
<div class="quiz-item"><span class="quiz-type quiz-type-saq">練習</span>
  <div class="quiz-q">Mastitis: contagious（C）or environmental（E）？ <em>E. coli</em>、<em>S. agalactiae</em>、<em>S. bovis</em>、<em>S. aureus</em>、<em>C. bovis</em>、<em>Mycoplasma</em>、<em>K. pneumoniae</em>、<em>Pseudomonas</em>、<em>S. dysgalactiae</em>、<em>S. uberis</em></div>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">C：<em>S. agalactiae</em>、<em>S. aureus</em>、<em>C. bovis</em>、<em>Mycoplasma</em>；E：<em>E. coli</em>、<em>S. bovis</em>、<em>K. pneumoniae</em>、<em>Pseudomonas</em>、<em>S. dysgalactiae</em>、<em>S. uberis</em></div><p class="quiz-explain">接觸性只有「金、無、棒、黴」四隻，其餘全部環境性。陷阱：<em>S. uberis</em>（名字是乳房）、<em>S. bovis</em> vs <em>C. bovis</em>、<em>S. dysgalactiae</em>（今年講義放 E）。</p></details>
</div>
""" + ''.join(mcq(q) for q in [
    dict(id='MB1', q='下列哪一種乳房炎病原屬於<strong>環境性</strong>？', opts=['<em>Streptococcus agalactiae</em>', '<em>Corynebacterium bovis</em>', '<em>Streptococcus uberis</em>', '<em>Staphylococcus aureus</em>'],
         ans='C', ex=['無乳鏈球菌：接觸性（只能住乳房）。', '牛棒狀桿菌：接觸性。', '乳房鏈球菌：名字是乳房，但住墊料，<strong>環境性</strong>。選這個。', '金黃色葡萄球菌：接觸性。']),
    dict(id='MB2', q='關於乳房炎病原分類，下列何者<strong>錯誤</strong>？', opts=['接觸性病原主要在擠乳時牛傳牛', '<em>S. bovis</em> 和 <em>C. bovis</em> 都是接觸性', '大腸菌群屬環境性', '黴漿菌屬接觸性'],
         ans='B', ex=['講義 {dairy:4}：接觸性在擠乳時傳。對。', '<em>C. bovis</em> 是接觸性，但 <em>S. bovis</em>（鏈球菌，住瘤胃糞便）是<strong>環境性</strong>。錯，選這個。', '對。', '對。']),
])
TOPICS.append(('mastitisbug', '乳房炎病原：接觸性或環境性怎麼背', '🥛',
               '接觸性只有「金、無、棒、黴」四隻（住乳房、靠擠乳傳），其他全部環境性（住糞、水、墊料）。', 'week08、week12、week09（S. bovis）；許凱程 108／2021／2022', '2026-12-22', mb))

# ── 4 幼羊呼吸道＋母羊乳房炎 ─────────────────────────────────────
km = """
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li><strong>關鍵</strong>：同一個病原可以從母羊乳汁傳給幼羊 → 先想<strong>黴漿菌（<em>Mycoplasma</em> spp.）</strong>與<strong>山羊關節炎腦炎（caprine arthritis encephalitis, CAE）</strong>。</li>
<li><strong>鑑別五步</strong>（余品奐老師的思路）：病史與族群 → 理學檢查找呼吸道以外的線索 → 採對檢體（經氣管灌洗、乳汁、關節液）→ 血液與血清學 → <strong>糞便檢查</strong>（排除寄生蟲性肺炎）。</li>
<li>這是 <strong>2025 期末余 7–9</strong> 的範圍（今年沒有呼吸道講義，內容在 [[w05:cae|week05 CAE]] 與 <a href="B06共筆補充.html#section-resp">B06 共筆 1201</a>）。</li>
</ol></div>
<h3>0. 先看懂名詞</h3>
""" + table(['名詞', '中文（英文）', '白話'], [
    ['<strong>黴漿菌</strong>', '<em>Mycoplasma</em> spp.', '沒有細胞壁的細菌，住在黏膜（呼吸道、乳腺、結膜、關節）；β-lactam 類抗生素無效'],
    ['<strong>CAE</strong>', '山羊關節炎腦炎（caprine arthritis encephalitis）', '小反芻獸慢病毒（small ruminant lentivirus, SRLV）引起的終生感染；經初乳與乳汁傳播，沒有治療也沒有疫苗'],
    ['硬乳房', 'indurative mastitis（hard udder）', 'CAE 的乳房表現：分娩後乳房硬、乳量少，通常不紅不熱'],
    ['間質性肺炎', 'interstitial pneumonia', '發炎在肺泡壁之間的組織，CAE 小羊的肺炎型態'],
    ['經氣管灌洗', 'transtracheal wash', '從頸部穿刺氣管、注水再抽回，採下呼吸道檢體，不會沾到口腔雜菌'],
    ['guarded swab', '有護套的拭子', '伸到病灶處才推出棉棒採樣，避免沾到正常菌叢'],
    ['PCR', '聚合酶連鎖反應（polymerase chain reaction）', '直接驗病原的 DNA，黴漿菌最快的確診方法'],
    ['Baermann 法', 'Baermann technique', '讓糞便裡的幼蟲游出來沉到底部，用來找<strong>肺蟲幼蟲</strong>'],
    ['漂浮法', 'fecal flotation', '用高比重溶液讓蟲卵、卵囊浮上來，看腸胃道寄生蟲'],
    ['FAMACHA', '眼結膜顏色評分', '用下眼瞼結膜的顏色估貧血程度（捻轉胃蟲）'],
]) + """
<h3>1. 可能的病原<span class="lv lv-must">必考</span></h3>
""" + table(['病原', '為什麼兩邊都有', '幼羊', '母羊乳房', '出處'], [
    ['<strong>黴漿菌</strong>（首要懷疑）', '母羊經<strong>沒清洗的乳杯</strong>互傳；耐過後菌躲在乳房，<strong>幼羊吸奶時被感染</strong>', '肺炎，常合併<strong>關節炎</strong>、結膜炎', '乳房炎、乳量驟降（補充：傳染性無乳症 contagious agalactia）', 'B06 共筆 1201；2025 余 8 (A)'],
    ['<strong>CAE</strong>', '經<strong>初乳與乳汁</strong>傳給幼羊，也可能子宮內', '不顯性<strong>間質性肺炎</strong>（咳嗽、打噴嚏）；2–4 月齡可能白質腦脊髓炎', '<strong>硬乳房</strong>', 'week05；B06 共筆 1201；2025 余 8 (D)'],
    ['巴氏桿菌科（補充）<br><em>Mannheimia haemolytica</em>、<em>Pasteurella multocida</em>', '肺炎幼羊鼻咽帶菌，吸奶時傳到乳頭', '細菌性支氣管肺炎', '急性、可能壞疽性乳房炎（乳房發紫發冷）', '講義列為呼吸道病原；乳房炎部分為教科書補充'],
    ['<strong>寄生蟲</strong>（要排除）', '不是母傳子；溫暖潮濕的台灣常見', '<strong>寄生蟲性肺炎</strong>（肺蟲）；腸胃道寄生蟲讓幼羊虛弱、易繼發感染', '不會造成乳房炎', 'B06 共筆 1201'],
]) + """
<p style="font-size:.9em">補充：綿羊另想梅迪–維斯納病（Maedi-visna，和 CAE 同屬小反芻獸慢病毒），也有間質性肺炎與硬乳房。</p>
<h3>2. 鑑別診斷五步<span class="lv lv-must">必考</span></h3>
<h4>① 病史與族群資料</h4>
<ul>
<li>幼羊幾日齡、幾月齡？喝誰的初乳？母乳、代乳還是混合乳？出生後有沒有立刻和母羊分開？</li>
<li>母羊用機器還是人工擠乳？乳杯有沒有清洗消毒？有沒有新引進的羊？做過 CAE 檢測嗎？</li>
<li>多少隻發病？飼養密度、通風、墊料（緊迫因子）、驅蟲紀錄。</li>
</ul>
<h4>② 理學檢查：定位＋找呼吸道以外的線索</h4>
""" + table(['看到', '偏向'], [
    ['幼羊<strong>關節腫</strong>、結膜炎', '黴漿菌'],
    ['成羊<strong>腕關節</strong>腫大；幼羊神經症狀', 'CAE'],
    ['母羊乳房<strong>硬、乳量少、不紅不熱</strong>，精神還好', 'CAE（硬乳房）'],
    ['母羊乳房<strong>急性紅腫熱痛</strong>、乳汁異常、發燒', '細菌性或黴漿菌'],
    ['幼羊消瘦、貧血（眼結膜白）、下痢', '寄生蟲負擔 → 做糞檢'],
    ['<strong>吸氣困難</strong>（伸頸、張口、鼻孔撐大）vs <strong>呼氣困難</strong>（吐氣延長、腹式呼吸）', '上呼吸道 vs 下呼吸道'],
]) + """
<h4>③ 採對檢體</h4>
<ul>
<li><strong>幼羊下呼吸道：經氣管灌洗</strong> → <strong>一定要做細胞學</strong>，同時送培養＋藥敏＋<strong>PCR</strong>；黴漿菌在灌洗液中存活較久，比肺組織更容易驗出。</li>
<li><strong>鼻腔拭子</strong>：方便，但黴漿菌<strong>敏感度只有 21%</strong>，陰性不能排除；上呼吸道用 guarded swab。</li>
<li><strong>關節液</strong>：有關節炎時陽性率高。</li>
<li><strong>母羊乳汁</strong>：細菌培養＋藥敏；黴漿菌要特殊培養基、<strong>14–16 天</strong>（培養一週沒長就丟會漏掉），最快是<strong>乳汁 PCR</strong>（牛場送總乳）。</li>
<li>死亡個體<strong>剖檢</strong>：CAE 為間質性肺炎；黴漿菌、巴氏桿菌多為支氣管肺炎或胸膜肺炎（補充）。</li>
</ul>
<h4>④ 血液與血清學</h4>
<ul>
<li><strong>CAE 血清學</strong>（例如 ELISA）：終生持續感染，抗體陽性＝帶病毒。</li>
<li>血液學（嗜中性球、band 上升 → 感染或敗血）；重症幼羊驗血氣看酸鹼。</li>
</ul>
<h4>⑤ 糞便檢查：排除寄生蟲性肺炎</h4>
<ul>
<li>余老師：寄生蟲性肺炎症狀（咳嗽、呼吸快、雙側鼻分泌物、消瘦）<strong>沒有特異性</strong>，「看起來不相關的系統也要查」，糞檢可以看到蟲體或卵囊。</li>
<li>方法（補充）：<strong>肺蟲</strong>（<em>Dictyocaulus filaria</em>、<em>Muellerius capillaris</em>）糞便排第一期幼蟲 → <strong>Baermann 法</strong>（漂浮法容易漏）；腸胃道線蟲卵、球蟲卵囊 → <strong>漂浮法</strong>；捻轉胃蟲貧血配合 FAMACHA；灌洗液嗜酸性球多也提示寄生蟲。</li>
<li>糞檢<strong>不能解釋母羊乳房炎</strong>；陽性代表可能兩個問題同時存在。</li>
</ul>
<h3>3. 結果怎麼判讀</h3>
""" + table(['結果', '診斷方向'], [
    ['灌洗液、乳汁、關節液黴漿菌 PCR 陽性', '黴漿菌症'],
    ['母羊 CAE 血清陽性＋硬乳房＋幼羊間質性肺炎', 'CAE'],
    ['灌洗液與乳汁培養出同一種巴氏桿菌', '細菌性肺炎＋乳房炎'],
    ['Baermann 找到肺蟲幼蟲', '寄生蟲性肺炎（乳房炎另找原因）'],
    ['兩種以上陽性', '混合感染（族群常見）'],
]) + """
<h3>4. 處置與控制</h3>
<ul>
<li><strong>黴漿菌</strong>：沒有細胞壁 → <strong>β-lactam 無效</strong>；四環黴素類（tetracycline、oxytetracycline、doxycycline）；幼年反芻獸不能用 fluoroquinolone；考慮停藥期；常要長期治療、效果不一定好。</li>
<li><strong>CAE</strong>：無治療無疫苗；陽性母羊與幼羊隔離、幼羊出生立刻分開改餵健康母羊乳或加熱初乳（補充）；定期檢測淘汰、必要時清場。</li>
<li><strong>寄生蟲</strong>：環境清潔、驅蟲計畫、定期糞檢、不餵過期草料、驅蟲藥輪替。</li>
<li><strong>共同</strong>：乳杯與擠乳設備清潔消毒、新進隔離、降低密度。</li>
</ul>
<h3>5. 考試怎麼問</h3>
<ol>
<li>2025 余 8：(A) 黴漿菌感染黏膜、呼吸道乳腺都是感染源＝對；(C) 黴漿菌、CAE 都是關節腫的鑑別＝對；(D)「CAE 不會造成母羊乳腺炎」＝<strong>錯</strong>。</li>
<li>申論題照五步寫：病史 → 理學定位 → 採檢（灌洗＋細胞學、乳汁 PCR）→ 血清學 → 糞檢；余老師：「病原不用背，要會檢查、採樣、列鑑別」。</li>
</ol>
<h3>6. 小測驗</h3>
""" + ''.join(mcq(q) for q in [
    dict(id='KM1', q='幼羊肺炎合併關節腫，母羊乳房炎、乳量驟降。治療時下列何者<strong>錯誤</strong>？', opts=['懷疑黴漿菌時可用 oxytetracycline', '黴漿菌可用 penicillin 治療', '幼年反芻獸避免使用 fluoroquinolone', '產乳動物用藥要考慮停藥期'],
         ans='B', ex=['四環黴素類是常用藥。對。', '黴漿菌<strong>沒有細胞壁</strong>，penicillin（β-lactam）完全無效。錯，選這個。', '余老師：fluoroquinolone 影響幼年動物骨骼發育。對。', '對。']),
    dict(id='KM2', q='幼羊慢性咳嗽、消瘦，懷疑肺蟲。下列哪個檢查最適合？', opts=['糞便漂浮法看蟲卵', '糞便 Baermann 法找幼蟲', '乳汁 PCR', '鼻腔拭子培養'],
         ans='B', ex=['肺蟲在糞便中排的是幼蟲，漂浮法容易漏掉。', '<strong>Baermann 法</strong>讓幼蟲游出沉底，用來找肺蟲幼蟲（補充）。對。', '乳汁 PCR 是驗黴漿菌。', '鼻拭子驗不到肺蟲，驗黴漿菌敏感度也只有 21%。']),
    dict(id='KM3', q='關於 CAE，下列何者<strong>錯誤</strong>？', opts=['主要經初乳與乳汁傳播', '成羊可能出現硬乳房', '有效疫苗可預防', '小羊可出現間質性肺炎'],
         ans='C', ex=['對。', '對（indurative mastitis）。', 'CAE <strong>沒有疫苗、沒有治療</strong>，靠檢測、隔離、淘汰。錯，選這個。', '余老師：小羊才有呼吸道症狀，主要傳染源是成羊。對。']),
])
TOPICS.append(('kidmastitis', '幼羊呼吸道＋母羊乳房炎：可能病原與鑑別診斷', '🐐',
               '同一病原可母傳子 → 先想黴漿菌與 CAE；鑑別五步：病史 → 理學定位 → 採對檢體 → 血清學 → 糞便檢查（排除寄生蟲性肺炎）。', 'week05、B06 共筆 1201、2025 余 7–9、week12 乳房炎', '2026-12-22', km))

def notes_index():
    rows = []
    for k in WEEKS:
        f = SUB / f'{PAGE[k]}.html'
        s = f.read_text(encoding='utf-8')
        for m in re.finditer(r'<div class="section" id="section-([a-z0-9-]+)">.*?(?=<div class="section" id="section-|\Z)', s, flags=re.S):
            sid, body = m[1], m[0]
            h2 = re.search(r'<h2>(.*?)</h2>', body)
            for t in re.findall(r'讀書補充Note - (.*?)</summary>', body):
                t = re.sub(r'<[^>]+>', '', t)
                rows.append([PAGE[k].split('_', 1)[1], f'<a href="{PAGE[k]}.html#section-{sid}">{re.sub("<[^>]+>", "", h2[1]) if h2 else sid}</a>', t])
    return '<p>單一章節的問題放在各週筆記的黃框「讀書補充Note」；這裡自動列出 week09–13 的所有黃框，方便考前一次掃過。</p>\n' + table(['筆記', '節', '讀書補充Note'], rows, small=True), len(rows)


def build():
    idx, nn = notes_index()
    lis = ''.join(f'<li><a href="#section-{t[0]}">{t[1]}</a>：{t[3]}（牽涉：{t[4]}；{t[5]}）</li>' for t in TOPICS)
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>這頁放期末複習時問到的<strong>跨章節概念</strong>，一題一節；只跟單一章節有關的問題，做成該週筆記的黃框讀書補充Note（最後一節有索引，目前 {nn} 則）。</li>
<li>內容以講義為主；講義以外的解釋標「補充」，出題方向標「推測」。</li>
</ul></div>
<h3>目前的專題</h3><ol>{lis}</ol>'''
    secs = [('abstract', '這頁怎麼用', '⭐', '總覽', '', abstract)]
    for sid, title, icon, concl, scope, date, body in TOPICS:
        secs.append((sid, title, icon, '專題', f'{concl}（牽涉：{scope}；整理日期 {date}）', body))
    secs.append(('notes', '各週讀書補充Note 索引', '📒', '索引', '', idx))
    assemble(OUT, '反芻動物疾病學：期末專題', '期末專題', '反芻動物疾病學期末專題 Final Topics',
             '期末複習時問到的跨章節概念集中整理，加上各週讀書補充Note 的索引',
             [('科目', '反芻動物疾病學（大四上・期末）'), ('資料來源', '本站第 9–13 週筆記、期末考古、B06 共筆；講義以外的解釋標「補充」'),
              ('最後更新', '2026-12-22'), ('整理狀態', f'{len(TOPICS)} 個專題')], secs)


if __name__ == '__main__':
    build()
