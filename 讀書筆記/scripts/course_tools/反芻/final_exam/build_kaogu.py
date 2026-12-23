"""產生 DVM-note/大四上/反芻動物疾病學/期末考古.html

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/final_exam/build_kaogu.py
- 來源：NTU/大四上/反芻動物疾病學/期末/考古/ 的兩份 2025 期末掃描（余品奐 2 頁、許凱程 2 頁）。
  余品奐卷的作答被塗白、許凱程卷是空白卷：本頁答案全部依本學期講義推得，非官方。
- 同資料夾的 105反芻期中考、反芻期中2016、反芻.jpg 已收在 期中考古.html；本頁只摘出「今年改到期末範圍」的許凱程題。
- 不放考卷掃描圖；題目打成文字。看圖題用講義截圖（img/week10_運動器疾病/）。
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import SUB, mk, table, alert, fig, mcq, saq, assemble

TODAY = '2026-12-22'
SECS = []

# ── 1 怎麼用這頁 ─────────────────────────────────────────────
ab = f'''
<div class="overview">
  <div class="overview__title">期末考古的大方向</div>
  <dl>
    <dt>收了哪些</dt>
    <dd><strong>2025（114 學年）反芻動物疾病學期末考</strong>，兩位老師各一份掃描卷：<br>
    <strong>余品奐老師</strong>：單選 9 題（全部問「何者錯誤」或「何者不是」）＋ 血氣題組 6 題（第 10–15 題，給血氣報告、參考值、四種輸液組成）。<br>
    <strong>許凱程老師</strong>：英文填空 6 題（Freemartin、腔室症候群、髖關節脫臼、周邊神經麻痺看圖、5 項代謝疾病、Big 4 與台灣三大傳染病）。<br>
    考卷沒有印配分。題目照原卷題號打成文字，不放掃描圖。</dd>
    <dt>同資料夾的其他檔案</dt>
    <dd>105 期中、2016 期中、反芻.jpg（季昭華是非題）已經整理在 [[kz:overview|期中考古]]。其中<strong>許凱程老師的題目（瘤胃過酸、鼓脹、髖關節、神經、四大疾病、NEFA）今年改在期末範圍</strong>（講義〈Noninfectious GI〉〈Locomotor〉〈Diseases of Dairy Cattle〉都是期末講義），所以本頁第 5 節把它們整理成一張主題表；第 6、7 節再把許凱程（105–2023）與余品奐（第 11 講範圍）的歷屆原題<strong>逐題照原文列出</strong>，答案依今年期末講義。</dd>
    <dt>出題規律（依這兩份卷推測）</dt>
    <dd><ol>
      <li><strong>許凱程</strong>：<strong>英文投影片原句挖空</strong>。6 題每一句都能在講義找到一字不差的原文（{{loco:5}}、{{loco:6}}、{{repro:4}}、{{dairy:2}}、{{dairy:12}}）；6 題裡 4 題（髖關節、神經、代謝疾病、Big 4）以前期中就考過。讀法：每張文字投影片的<strong>數字、方向、專有名詞、第一句定義</strong>都要能填。</li>
      <li><strong>余品奐</strong>：選擇題每個選項都是講義句子的改寫，錯的那個通常是<strong>換掉對象</strong>（盲腸結腸）、<strong>講反</strong>（MgO 便秘、異種初乳）、<strong>講太絕對</strong>（缺一不可、都是）。題組則是<strong>完整讀一張血氣報告</strong>：酸或鹼 → 代謝或呼吸 → 有沒有代償 → 選輸液 → 算量 → 預測呼吸。</li>
      <li>余品奐第 7–9 題考<strong>呼吸道疾病</strong>（喉音、guarded swab、Mycoplasma、CAE、Tick pyemia），<strong>今年收到的期末講義沒有這一講</strong>；如果老師今年有上呼吸道，這幾題要再對講義。</li>
    </ol></dd>
    <dt>搭配</dt>
    <dd>寫完這份，接著做 <a href="期末模擬考.html">期末模擬考</a>（照這兩種出題方式，把五份期末講義重要的地方都出過一遍）；國考題在 [[gk:overview|期末國考複習]]。</dd>
  </dl>
  <div class="lv-legend"><span><span class="lv lv-must">必考</span>要能寫出來</span><span><span class="lv lv-know">理解</span>懂原理，不必逐字背</span><span><span class="lv lv-skim">看過</span>知道有這件事就好</span></div>
</div>
{alert('warn', '注意', '余品奐老師卷上的作答被塗白，許凱程老師卷是空白卷；<strong>本頁答案全部是整理者依本學期講義推出來的，不是官方答案</strong>。講義沒有直接寫、要靠推論的地方會標「推測」或「注意」。講義頁碼可以點開，右側會打開講義 PDF 對照。')}
<h3>題目一覽</h3>
{table(['老師', '題型', '題號', '考點', '對應講義'], [
    ['余品奐', '單選（何者錯誤）', '1–2', '尿 pH 與反常性酸尿；色素尿怎麼分', '〈Common diseases and metabolic disorders〉{meta:44}、{meta:48}'],
    ['余品奐', '單選（何者錯誤）', '3–4', '腸外營養併發症；投藥途徑（口服輸液、IV 鈣、MgO、瘤胃液移植）', '{meta:35}、{meta:37-40}'],
    ['余品奐', '單選（何者錯誤）', '5–6', '被動免疫；小羊敗血症與下痢', '{meta:4-16}'],
    ['余品奐', '單選（何者錯誤）', '7–9', '上呼吸道診斷；Mycoplasma、CAE；呼吸道疾病治療', '今年期末講義沒有'],
    ['余品奐', '血氣題組', '10–15', '讀血氣：鹼血、代謝性、代償；選輸液；算一日輸液量；預測呼吸', '{meta:19-22}'],
    ['許凱程', '英文填空', '1', 'Freemartin：睪丸發育天數、Wolffian duct', '〈Reproductive Diseases〉{repro:3-4}'],
    ['許凱程', '英文填空', '2–4', '腔室症候群；髖關節脫臼方向；三種周邊神經麻痺（看圖）', '〈Locomotor disorders〉{loco:5-6}、{loco:31-33}'],
    ['許凱程', '英文填空', '5–6', '5 項代謝疾病；Big 4 與台灣三大傳染病', '〈Diseases of Dairy Cattle〉{dairy:2}、{dairy:12}'],
])}
'''
SECS.append(('abstract', '怎麼用這頁', '⭐', '總覽', '', ab))

# ── 2 余品奐・選擇 ───────────────────────────────────────────
Y = [
 dict(id='余 1', q='關於尿檢的 pH 值，下列敘述何者<strong>錯誤</strong>？',
  opts=['通常能反映血中的酸鹼狀態',
        '當羊出現 colic 時，若尿檢 pH 值低，檢查發現瘤胃鼓脹，可能是 ketoacidosis 或 lactate acidosis',
        '當羊出現 colic 時，若尿檢 pH 值低，檢查未發現瘤胃鼓脹，需排除是 paradoxical aciduria',
        '上述的 paradoxical aciduria 指的是盲腸或結腸阻塞造成鹼血症，但尿檢呈酸性'],
  ans='D',
  ex=['腎臟會排出多餘的酸或鹼，所以尿 pH 大致跟著血液走。反芻獸吃草，正常尿是<strong>鹼性 7.5–8.5</strong>（{meta:44}）。「通常」能反映是對的；例外就是 (C)(D) 講的反常性酸尿，所以講義也提醒要謹慎判讀。',
      '腹痛、尿變酸、瘤胃又脹：瘤胃乳酸酸中毒（rumen lactic acidosis，羊尿 pH 5–6，{meta:24}）或酮酸中毒（例如妊娠毒血症）。這兩種情況血液和尿都是酸的，尿 pH 和血液方向<strong>一致</strong>。',
      '腹痛、尿變酸，但瘤胃沒有脹：不能直接當成酸中毒。皺胃或腸道阻塞會造成代謝性鹼中毒，尿卻是酸的，也就是反常性酸尿（paradoxical aciduria）。要抽血驗血氣才知道血液到底是酸還是鹼。',
      '錯在「盲腸或結腸」。反常性酸尿的起點是<strong>胃酸（HCl）被困在皺胃或逆流回前胃</strong>，造成低氯、低鉀的代謝性鹼中毒；腎臟為了保住鈉和水，只能拿 H⁺、K⁺ 去交換，尿反而變酸。所以阻塞要靠近皺胃才典型：講義寫 abomasal or intestinal obstruction（{meta:44}）；許凱程講義寫小腸阻塞的鹼中毒「遠端輕、十二指腸重」（{gi:40}），皺胃阻塞的鹼中毒程度取決於 HCl 滯留或逆流多少（{gi:37}）。盲腸、結腸阻塞困不住胃酸，不是典型原因。'],
  ext=['尿 pH 三種情況：<strong>正常鹼性</strong>（7.5–8.5）；<strong>一致的酸尿</strong>（瘤胃酸中毒、酮酸中毒、飢餓）；<strong>反常性酸尿</strong>（血液鹼、尿酸：皺胃阻塞、創傷性網胃腹膜炎〔Traumatic reticuloperitonitis, TRP〕、迷走神經性消化不良、十二指腸阻塞）。',
       '許凱程講義：TRP 病牛是 hypochloremic, hypokalemic, metabolic alkalosis，嚴重度和前胃、皺胃停滯程度成正比（{gi:23}）。',
       '公羊出現腹痛，講義的鑑別一定要想到<strong>尿結石（urolithiasis）</strong>（{meta:25}）。',
       '乳牛產前餵陰離子鹽讓尿變酸是<strong>故意的</strong>，用來預防乳熱，見 [[w01b:dcad|轉換期 DCAD]]。'],
  warn='原卷答案被塗白，答案依講義推定。也有人會覺得 (A) 太武斷，但 (D) 把阻塞位置換成盲腸結腸，是四個選項裡唯一和講義機轉直接矛盾的。',
  links=['[[w11:ua|week11 尿檢]]', '[[w09:impaction|week09 皺胃阻塞]]', '[[w09:si|week09 小腸阻塞]]']),
 dict(id='余 2', q='關於以尿檢區分色素尿的描述，何者<strong>錯誤</strong>？',
  opts=['若尿液離心後上清液透明，則可以排除 hemoglobinuria',
        '若尿液離心後上清液為紅棕色，myoglobinuria 為其中一個可能',
        '若尿液呈鮮紅色，則無法以顏色區分 hematuria 或 hemoglobinuria',
        '尿檢試紙可以區分血尿、血紅素尿、肌紅素尿'],
  ans='D',
  ex=['血尿是完整的紅血球，離心會沉到底部；血紅素、肌紅素是溶在尿裡的色素，離心也不會沉。上清液變清，代表紅色來自沉下去的紅血球，就是血尿，可以排除血紅素尿。講義寫的方法就是離心（centrifuge，{meta:48}）。',
      '離心後上清液還是紅或棕，就是色素尿，可能是血紅素或肌紅素。肌紅素尿常偏紅棕到咖啡色，是可能之一。',
      '血尿和血紅素尿用肉眼看都可能是鮮紅色，只看顏色分不出來，要離心。',
      '試紙的潛血格（occult blood）是靠 heme 的類過氧化酶活性變色，<strong>血紅素、肌紅素、完整紅血球都會陽性</strong>（講義：hemoglobin, myoglobin, or whole blood，{meta:48}）。試紙最多從「點狀 vs 均勻變色」略看出有沒有完整紅血球，分不出血紅素和肌紅素。'],
  ext=['<strong>紅色尿三分法</strong>：① 離心 → 沉澱有 RBC、上清清澈＝血尿；② 上清仍紅 → 看血漿：血紅素會和結合球蛋白（haptoglobin）結合、讓<strong>血漿變粉紅</strong>，肌紅素分子小、很快從腎排掉，<strong>血漿清澈</strong>；③ 再看 CK（肌肉）與 PCV（溶血、貧血）。',
       'Box 12-1 原因（{meta:48}）：血尿＝膀胱炎、腎盂腎炎、蕨類中毒、非阻塞性尿結石、外傷、DIC；血紅素尿＝<strong>銅中毒</strong>、<strong>水中毒（山羊最常見的同種溶血）</strong>、鉤端螺旋體、<em>C. haemolyticum</em>、洋蔥中毒、磷缺乏；肌紅素尿＝嚴重肌肉變性、<strong>長時間躺臥</strong>、外傷。',
       '倒牛（downer cow）明顯肌紅素尿 → 可能已有肌紅素腎病，預後更差（{loco:4}，[[w10:downer|week10 倒牛]]）。',
       '判讀時要問尿怎麼採的：膀胱穿刺、導尿可能造成少量出血（講義：blood taking）。'],
  links=['[[w11:ua|week11 尿檢・紅色尿 Note]]']),
 dict(id='余 3', q='下列何者<strong>不是</strong> PPN 的併發症？',
  opts=['細菌感染', '低血糖', '低血鉀', '高血脂'],
  ans='B',
  ex=['講義列的併發症有敗血症（septicemia）和靜脈炎（phlebitis）（{meta:40}）：靜脈導管要留置很多天、營養液又是細菌的好培養基，所以要無菌配製、每天檢查導管 3–4 次（{meta:41}）。',
      '腸外營養（parenteral nutrition, PN；PPN＝部分腸外營養）含大量葡萄糖，常見的是<strong>高血糖</strong>（hyperglycemia），不是低血糖。所以開始時只用目標速率的 25–50%、每 6–8 小時驗血糖（{meta:41}）。突然停掉可能反彈低血糖，這也是講義要求 24–48 小時慢慢減量的原因，但講義列的併發症是高血糖。',
      '是併發症（hypokalemia）：葡萄糖刺激胰島素分泌，胰島素把鉀帶進細胞；長期厭食後突然給醣，就是再餵食症候群（refeeding syndrome），會一起掉磷、鉀、鎂（{meta:40}）。',
      '是併發症（lipemia）：脂肪乳劑清除不及時血漿變混濁，所以每天要看血漿外觀（{meta:41}）。'],
  ext=['適應症：<strong>厭食超過 3 天</strong>、嚴重全身性疾病、有蛋白流失證據；特性：昂貴、要早開始、要嚴密監測（{meta:39}）。',
       '綿羊山羊 PPN 配方：平衡電解質液 5 L＋50% 葡萄糖 500 mL＋8.5% 胺基酸 1 L＋維生素 B 群 20 mL，IV；視需要加 KCl 與葡萄糖酸鈣（{meta:39}）。',
       '六個併發症一起背：<strong>高血糖、脂血症、低血鉀、再餵食症候群、敗血症、靜脈炎</strong>。'],
  links=['[[w11:fluid|week11 口服輸液與腸外營養]]']),
 dict(id='余 4', q='關於投藥途徑的描述，何者<strong>錯誤</strong>？',
  opts=['在大動物，口服輸液是實際的做法，因為可以單次大量投予，且較無感染風險',
        '靜脈注射補充鈣質需監控心跳',
        '口服 MgO 可以補充鎂離子，但副作用是便秘',
        '瘤胃酸血症時可藉由口服瘤胃液重建消化道菌叢'],
  ans='C',
  ex=['講義：口服輸液對輕中度缺失<strong>有效、經濟</strong>，在低血鉀、低血磷時比 IV <strong>更安全有效</strong>（{meta:38}）。瘤胃很大，可以一次灌很多；不用無菌、不用留置靜脈導管，所以沒有導管感染的問題。',
      '講義：20% calcium borogluconate 30–60 mL，<strong>5–7 分鐘</strong>慢慢 IV，<strong>監測心律</strong>（{meta:35}）。鈣打太快會造成心搏過緩、心律不整，甚至心跳停止。',
      '氧化鎂（MgO，milk of magnesia）PO 可以補鎂（{meta:37}），但它是制酸劑兼<strong>緩瀉劑</strong>，副作用是<strong>軟便、下痢</strong>，不是便秘。week06 講義也提醒：過量下痢反而造成代謝紊亂。',
      '瘤胃酸中毒的治療包含<strong>瘤胃液移植</strong>（transfaunation，{meta:26}）：從健康反芻獸取瘤胃液，經胃管 PO 灌給病畜，把被酸殺死的纖毛蟲和細菌補回來。'],
  ext=['途徑整理：<strong>IV</strong>＝急診、快速（鈣要慢推並監測心律）；<strong>SC</strong>＝無法上靜脈時的鈣劑（{meta:35}）；<strong>PO</strong>＝輕中度脫水、低鉀低磷、MgO、瘤胃液移植；<strong>IP</strong>＝羔羊免疫球蛋白或血漿（{meta:7}）。',
       'MgO 在許凱程講義也出現：牛乳酸酸中毒灌洗後給 <strong>milk of magnesia 2–4 quarts PO</strong> 當制酸劑（{gi:13}）。',
       '急救低血鎂合併低血鈣：4–5% 氯化鎂＋20% calcium borogluconate 50 mL IV（{meta:37}）。'],
  links=['[[w11:fluid|week11 口服輸液]]', '[[w11:tetany|week11 低血鈣與低血鎂]]', '[[w11:acidosis|week11 瘤胃酸中毒]]']),
 dict(id='余 5', q='關於被動免疫，何者<strong>錯誤</strong>？',
  opts=['出生後前 24 小時的初乳免疫球蛋白的濃度最高',
        '初乳中含高濃度的脂溶性維生素，所以輸血漿治療時需額外補充脂溶性維生素',
        '若新生小羊沒有初乳可以攝取，可用同日生產的母牛的初乳替代',
        '羊的被動免疫很重要是因為胎盤無法在孕期傳遞來自母體的免疫球蛋白'],
  ans='C',
  ex=['初乳的免疫球蛋白在分娩後第一次擠出時最高，之後很快被稀釋；新生兒腸道吸收完整抗體的能力也在約 24 小時後關閉（gut closure）。講義要求出生 24 小時內餵初乳（{meta:7}）。',
      '講義在免疫球蛋白或血漿 IV／IP 那一行寫了 <strong>Vit ADE supplement</strong>（{meta:7}）。初乳富含維生素 A、D、E，這些維生素也很少通過胎盤；只輸血漿補到了抗體，卻沒補到初乳裡的維生素，所以要另外補。',
      '講義寫要<strong>同物種</strong>初乳，否則可能<strong>溶血</strong>（Same species, Hemolysis，{meta:7}）。補充：實務上缺羊初乳時常拿牛初乳應急，但少數羔羊會發生免疫媒介的溶血性貧血；考試照講義答。',
      '反芻獸是上皮絨毛膜胎盤（epitheliochorial），層數多，免疫球蛋白<strong>不經胎盤</strong>（no transplacental passage），完全靠腸道吸收初乳抗體（{meta:4}）。'],
  ext=['數字：懷孕 <strong>80 天</strong>胎兒有功能淋巴球，但自己的抗體要到出生後 <strong>6 週</strong>才夠（{meta:4}）；1 日齡血中免疫球蛋白目標 <strong>800 mg/dL</strong>（{meta:5}）；TP <strong>5.5–6 g/dL</strong>，而且要在<strong>水合正常</strong>時判讀（{meta:6}）。',
       '處置：初乳 PO，<strong>每次體重 5%，第 4、12 小時</strong>；免疫球蛋白或血漿 IV／IP <strong>體重 10%</strong>（{meta:7}）。',
       '預防：母羊分娩前 <strong>6 週與 2 週</strong>打疫苗、剃毛（{meta:8}）。',
       '仔牛的數字不同（IgG > 10 mg/mL），見 [[w03:abstract|仔牛疾病]]，不要混用。'],
  links=['[[w11:fpt|week11 被動免疫失敗]]']),
 dict(id='余 6', q='關於小羊代謝性疾病，下列何者<strong>錯誤</strong>？',
  opts=['小羊敗血症的診斷依賴細菌培養、血檢數值，缺一不可',
        '臍帶感染不是小羊敗血症的主要來源；消化道才是',
        '嚴重的下痢，我們在現場可以假設 BD 為 10 mEq/L',
        '小羊被動免疫失敗、下痢、敗血症經常同時存在'],
  ans='A',
  ex=['講義紅字：敗血症惡化很快、早期治療最可能成功，所以<strong>多數臨床醫師依推定診斷就開始抗菌治療，不等實驗室確認</strong>（{meta:11}）。早期也可以只用臨床評分（糞便、水合、精神、臍帶、鞏膜血管，{meta:12}）。「缺一不可」錯。',
      '講義：臍帶途徑被過度強調（over emphasized）；主要途徑是<strong>腸胃道</strong>，新生兒腸道用非特異性胞飲作用吸收初乳時，細菌也一起進來（{meta:9}）。',
      '講義下痢分級：重度（severe）pH 6.9–7.10、<strong>BD 10 mEq/L</strong>（{meta:16}）。現場沒有血氣機時，依臨床分級假設鹼缺乏，再帶公式算碳酸氫鹽。2021 年期中考的題目也是 BD = 10。',
      '被動免疫失敗是敗血症的前提，下痢可以是原因也可以是敗血症末期的表現（{meta:9-10}），臨床上常一起出現。'],
  ext=['下痢分級（{meta:15-16}）：輕度 BD 0（能站、會吃）；中度 BD 5（沉鬱有反應、皮膚回彈延長、吃得慢、低頭）；重度 BD 10；極重度 BD 15–20。',
       '碳酸氫鹽（mEq）＝ BD × 體重 × <strong>0.6（新生兒）</strong>／<strong>0.3（成年）</strong>（{meta:19}）。',
       '敗血症用藥：<strong>ceftiofur 1–2.2 mg/kg IM，SID–BID</strong>；<strong>flunixin meglumine 1–2 mg/kg IM，SID，2–3 天</strong>；血漿輸注、輸液（{meta:13}）。',
       '下痢不建議預防性用抗生素，只用在有敗血症風險的個體，不做全群投藥（{meta:23}）。'],
  links=['[[w11:sepsis|week11 新生兒敗血症]]', '[[w11:diarrhea|week11 新生兒下痢]]']),
 dict(id='余 7', q='關於反芻獸上呼吸道疾病的診斷方法，何者<strong>錯誤</strong>？',
  opts=['Larynx sound 通常發生在吸氣時',
        '氣管灌洗可以做病原檢查，也可以做細胞學檢查',
        'Guarded swab 可以避免採樣時抹到非病灶區域的病原',
        '伸長脖子、張口、鼻孔開合明顯都是 inspiratory dyspnea 的症狀'],
  ans='A',
  ex=['推定為錯（刪去法）。B06 共筆 1201 記錄余老師的說法：咽部與喉部異音要靠「用手壓咽喉部，異音變不變」來區分（咽部是軟組織壓得扁、喉部有軟骨壓不扁），而咽部異音寫在「呼氣／吐氣的時候」；老師沒有說喉部異音「通常在吸氣」。另外三個選項在共筆裡都有原句支持，所以 (A) 最可能是要選的錯誤敘述。<br>但要知道：生理學上胸腔外的上呼吸道阻塞（包括喉部）吸氣時塌陷較明顯，教科書多寫喘鳴音（stridor）在<strong>吸氣期</strong>；單看教科書，(A) 是對的。',
      '共筆 1201：氣管灌洗液送檢「一定要做細胞學」（腫瘤、難培養的感染），同時送病原培養與 PCR。對。',
      '共筆 1201：一般棉棒不夠長、會沾到非目標區域的正常菌叢；guarded swab 外有多層護套，到病灶處才推出棉棒採樣、縮回後再退出。對。',
      '共筆 1201 的原句：吸氣困難（inspiratory dyspnea）「吸氣時間拉很長，可能會看到動物<strong>伸長脖子、張口呼吸、鼻孔撐大</strong>、呼吸動作起伏大」，多見於上呼吸道問題；呼氣困難才是吐氣延長、腹式呼吸。選項幾乎照抄這句，對。'],
  warn='<strong>今年收到的期末講義沒有呼吸道這一講</strong>。答案原本依教科書選 (D)；對照 <a href="B06共筆補充.html#section-resp">B06 共筆 1201（余品奐老師同一堂課）</a>後，(D) 是老師投影片原句、(B)(C) 也有原句，改為推定 (A)。(A) 和教科書說法不同，考試時請以老師上課說法為準。',
  links=['[[w06:auscult|week06 羊理學檢查・聽診]]', '<a href="B06共筆補充.html#section-resp">B06 共筆：小反芻獸呼吸道</a>']),
 dict(id='余 8', q='關於反芻獸呼吸道病原的描述，何者<strong>錯誤</strong>？',
  opts=['Mycoplasma 主要感染黏膜，呼吸道、乳腺都是感染源',
        'Mycoplasma 的採樣，以多檢體來源的方式採樣率最高，單以鼻腔拭子診斷易有偽陰性',
        'Mycoplasma、CAE 都是關節腫脹的區別診斷',
        'CAE 不會造成母羊乳腺炎'],
  ans='D',
  ex=['黴漿菌（<em>Mycoplasma</em>）住在黏膜表面（呼吸道、乳腺、結膜、生殖道）；帶原羊的呼吸道分泌物和乳汁都會排菌，例如山羊、綿羊的傳染性無乳症（contagious agalactia）。對。',
      '黴漿菌排菌是間歇性的、部位又多，同時採鼻腔、耳道、乳汁、關節液可以提高檢出率；只採一支鼻拭子容易偽陰性。對。',
      '小反芻獸關節腫的鑑別：黴漿菌多發性關節炎、山羊關節炎腦炎（Caprine arthritis encephalitis, CAE；成羊慢性腕關節炎）、細菌性關節炎。對。',
      'CAE 成羊的表現除了關節炎、間質性肺炎，還有<strong>硬乳房</strong>（indurative mastitis，"hard udder"）：分娩後乳房硬、乳量少。所以 CAE <strong>會</strong>造成乳腺炎，(D) 錯。'],
  ext=['CAE：小反芻獸慢病毒（SRLVs），主要經<strong>初乳與乳汁</strong>傳播；終生持續感染、只有 10–30% 發病；2–4 月齡小羊白質腦脊髓炎、成羊關節炎、硬乳房、間質性肺炎；<strong>沒有疫苗</strong>（見 [[w05:cae|week05 CAE]]）。',
       '黴漿菌沒有細胞壁，β-lactam 類（penicillin、ceftiofur）無效。'],
  warn='今年期末講義沒有呼吸道這一講；CAE 的內容在期中 week05。答案依講義與教科書推定。<a href="B06共筆補充.html#section-resp">B06 共筆 1201</a>（余老師同一堂課）也支持：黴漿菌感染黏膜、會經乳杯與吸奶傳播；鼻拭子敏感度只有 21%，氣管灌洗液、關節液陽性率較高；關節炎是黴漿菌與 CAE 共同的表現。共筆寫 CAE 乳房炎「老師沒有特別提到」，所以 (D) 的根據是 week05 講義的硬乳房。',
  links=['[[w05:cae|week05 山羊關節炎腦炎]]']),
 dict(id='余 9', q='關於呼吸道疾病的治療，何者<strong>錯誤</strong>？',
  opts=['Laryngeal chondritis 主要以抗生素及類固醇治療，內科治療可長期控制，癒後良好',
        'Tick pyemia 的治療主要是投予抗生素，治療 tick 藉叮咬傳播的口腔菌感染',
        'Mycoplasma 的治療以 fluoroquinolone 或四環類抗生素為主',
        '清場是管理 CAE 最有效的方式'],
  ans='A',
  ex=['喉軟骨炎（laryngeal chondritis，好發 Texel 綿羊與肉牛）早期可以用抗生素加抗發炎藥，但<strong>常復發</strong>；嚴重的上呼吸道阻塞要做氣管切開或喉部手術，預後保留到差。「長期控制、預後良好」錯。',
      '蜱膿毒症（tick pyaemia）：羔羊被蜱（<em>Ixodes ricinus</em>）叮咬後，<em>Staphylococcus aureus</em> 從叮咬傷口進入血流，造成關節、脊椎、內臟膿瘍；蜱傳的 tick-borne fever（<em>Anaplasma phagocytophilum</em>）造成免疫抑制是重要誘因。治療以抗生素（例如 penicillin、oxytetracycline，IM）為主，並要控蜱。題目寫「口腔菌」不精確（菌多來自皮膚），但方向正確，推定為對。',
      '黴漿菌沒有細胞壁，要用作用在蛋白質合成或 DNA 的藥：四環黴素類（tetracyclines）、巨環類（macrolides，例如 tylosin、tulathromycin）、fluoroquinolones（例如 enrofloxacin）、florfenicol。對。食用動物用 fluoroquinolone 要查台灣用藥規範。',
      'CAE 沒有治療、沒有疫苗，控制靠檢測淘汰、仔羊一出生就和母羊隔開並餵加熱初乳或代乳；陽性率高的場，全群淘汰後重新引進陰性羊（清場）最徹底。對。'],
  warn='今年期末講義沒有呼吸道這一講，答案依教科書推定。(A) 用了「長期控制」「癒後良好」兩個太樂觀的詞，是最明確的錯誤；(B) 的「口腔菌」用詞有疑義。<a href="B06共筆補充.html#section-resp">B06 共筆 1201</a> 支持 (A) 錯：喉軟骨炎早期抗生素加類固醇可減輕腫脹，但「長期下來大多沒有根治的方法」，緊急時要氣管切開；黴漿菌常用 tetracycline、doxycycline、oxytetracycline、fluoroquinolone（幼年反芻獸不可用 fluoroquinolone）。共筆對蜱膿毒症的解釋是蜱叮咬使嗜中性球反應變差，叮咬傷口才容易被細菌感染。',
  links=['[[w05:cae|week05 CAE 控制]]']),
]
y_body = alert('info', '資訊', '九題全是「何者錯誤／不是」。作答技巧：先找<strong>和講義原句不一樣的地方</strong>（換對象、講反、太絕對），不要一看到陌生名詞就選它。') + ''.join(mcq(x) for x in Y)
SECS.append(('yumcq', '余品奐・選擇 1–9', '🧪', '余品奐老師', '尿檢、腸外營養、投藥途徑、被動免疫、小羊敗血症與下痢、呼吸道。每個選項都寫了對或錯的原因。', y_body))

# ── 3 余品奐・血氣題組 ──────────────────────────────────────
bg = '<p>原卷：<strong>題組：1 歲、4 公斤小公羊，出現疝痛、食慾不佳現象。Blood gas 如下</strong>（VetStat 報告，靜脈血）；並附 ref（山羊參考值）與輸液組成表。請判讀血檢，說明第 10–15 題。</p>\n<div class="bg-tables">\n'
bg += table(['項目（靜脈）', '結果'], [
    ['pH', '<strong>7.63</strong>'], ['HCO₃⁻', '<strong>37.7 mmol/L</strong>'], ['pCO₂', '<strong>39.0 mmHg</strong>'],
    ['Anion gap（卷上畫底線）', '−3 mmol/L'], ['BE', '<strong>+16.0 mmol/L</strong>'], ['BEecf／BEb', '15.9／16.6 mmol/L'],
    ['tCO₂', '38.9 mmol/L'], ['pO₂', '41.0 mmHg'], ['tHb', '14.1 g/dL'], ['SO₂', '72.0%']], small=True)
bg += table(['山羊參考值（29 頭）', '平均', '2.5–97.5 百分位'], [
    ['pH', '7.38', '7.3–7.5'], ['pCO₂（mmHg）', '40.6', '34.6–48.8'], ['HCO₃⁻（mmol/L）', '25.0', '19.6–29.4'],
    ['TCO₂（mmol/L）', '26.2', '20.7–30.7'], ['BE（mmol/L）', '0.0', '−5.0 to 3.9'], ['pO₂（mmHg）', '48.8', '—']], small=True)
bg += table(['輸液', 'pH', 'Na⁺', 'K⁺', 'Ca²⁺', 'Cl⁻'], [
    ['LR（乳酸林格氏液）', '7', '130', '4', '3', '109'], ['R（林格氏液）', '6', '147', '4', '3', '155'],
    ['0.45% NaCl', '—', '77', '—', '—', '77'], ['0.9% NaCl', '5', '154', '—', '—', '154']], small=True)
bg += '</div>\n<p style="font-size:.9em;color:var(--fg-muted)">參考值表與輸液表就是講義 {meta:22}（山羊血氣參考值）與 {meta:21}（常用輸液比較表）的一部分；講義的輸液表還有乳酸的欄位：<strong>LR 含乳酸 28 mEq/L</strong>，考卷版本把這欄拿掉了。報告上的數字是從模糊的考卷照片判讀，次要欄位（BEecf、tHb 等）可能有誤差。</p>\n'
BG = [
 dict(id='余 10', q='病患為酸血症或鹼血症？',
  ans='<strong>鹼血症（alkalemia）</strong>',
  ex=['pH 7.63，高於山羊參考範圍上限 7.5（{meta:22}）。判讀第一步只看 pH：低於範圍＝酸血症、高於＝鹼血症。']),
 dict(id='余 11', q='代謝性或呼吸性？',
  ans='<strong>代謝性鹼中毒（metabolic alkalosis）</strong>',
  ex=['HCO₃⁻ 37.7（參考 19.6–29.4）明顯升高、BE +16（參考 −5.0 to 3.9），代表體內多了鹼，是<strong>代謝性</strong>的。',
      'pCO₂ 39.0 在參考範圍內（34.6–48.8）。如果是呼吸性鹼中毒，pCO₂ 應該要<strong>低</strong>（過度換氣把 CO₂ 吹掉），這裡沒有，所以不是呼吸性。']),
 dict(id='余 12', q='是否有代償？',
  ans='<strong>沒有明顯的呼吸代償</strong>（或代償不足）',
  ex=['<strong>依三步驟</strong>（見 <a href="期末專題.html#section-bloodgas">期末專題：血氣判讀</a>）：原發是代謝性鹼中毒 → 看 pCO₂ → <strong>pCO₂ 39.0 在參考範圍 34.6–48.8 內 → 沒有代償</strong>。作答可寫：「pCO₂ 39.0 mmHg 在參考範圍內，未見呼吸代償。」',
      '代謝性鹼中毒的代償方向是<strong>呼吸變慢變淺、留住 CO₂ → pCO₂ 上升</strong>（講義 {meta:22} 的四種原發異常與代償方向表）。這隻羊 pCO₂ 39.0，還在參考範圍內，甚至略低於平均 40.6，看不出 CO₂ 有上升。',
      '補充（估算）：常用的經驗式是 HCO₃⁻ 每升高 1，pCO₂ 約升 0.7 mmHg（此式源自犬，反芻獸只能參考）。HCO₃⁻ 比平均高約 12.7 → 預期 pCO₂ 約 40.6 + 9 ≈ 49.5 mmHg。實測 39 遠低於預期 → 沒有代償，或還在急性期來不及代償。另外疝痛的疼痛會讓呼吸變快，也可能抵消代償。',
      '為什麼沒代償（補充）：鹼中毒要靠少呼吸留 CO₂，但會缺氧（這張 pO₂ 只有 41 mmHg），身體不太願意壓低呼吸；疝痛的疼痛又讓呼吸變快；也可能還在急性期。若有預期的代償（pCO₂ 約 49.5），pH 會被拉回約 7.50；實際 pCO₂ 沒動，pH 才會是 7.63。'],
  warn='原卷答案被塗白。「沒有代償」和「代償不足」兩種寫法都合理，作答時寫出 pCO₂ 的數值和比較對象（參考範圍、預期值）最安全。'),
 dict(id='余 13', q='輸液優先選擇上述哪一種？',
  ans='<strong>0.9% NaCl</strong>（Ringer\'s solution 也可以）',
  ex=['這類代謝性鹼中毒通常是<strong>低氯</strong>的（胃酸 HCl 被困在皺胃或逆流），要補的是 <strong>Cl⁻</strong>：腎臟要有足夠的 Cl⁻ 才能把多餘的 HCO₃⁻ 排掉。',
      '<strong>0.9% NaCl</strong>：Cl⁻ 154、本身偏酸（pH 5），不含會變成鹼的成分 → 首選。',
      '<strong>R（Ringer\'s）</strong>：Cl⁻ 155，另含 K⁺ 4、Ca²⁺ 3，不含乳酸 → 也適合，尤其合併低血鉀、低血鈣時（皺胃阻塞常合併低鉀）。',
      '<strong>LR</strong>：含乳酸 28 mEq/L（講義 {meta:21}），乳酸在肝臟代謝成 HCO₃⁻ → <strong>加重鹼中毒</strong>，不選。',
      '<strong>0.45% NaCl</strong>：低張（Na⁺、Cl⁻ 各 77），補 Cl⁻ 的效率只有一半，還會把水帶進細胞，不適合拿來大量補充。'],
  ext=['反過來，<strong>代謝性酸中毒</strong>（新生羔羊下痢、瘤胃酸中毒）就選 LR 或加碳酸氫鈉，不要用大量 0.9% NaCl（高氯會讓酸中毒更重）。',
       '如果合併低血鉀，在 0.9% NaCl 裡加 KCl；反芻獸也可以用<strong>口服</strong>電解質補鉀，比 IV 安全（{meta:38}）。'],
  warn='原卷答案被塗白。0.9% NaCl 與 Ringer\'s 都是「高氯、不含乳酸」的合理答案；寫答案時附上「補 Cl⁻、不用含乳酸的 LR」的理由。'),
 dict(id='余 14', q='若小羊有 5% 脫水，一日總量會給予多少量的輸液？',
  ans='約 <strong>400 mL／天</strong>（補水 200 mL ＋ 維持量 200 mL）',
  ex=['<strong>補水量</strong>＝脫水比例 × 體重 × 1 L/kg ＝ 0.05 × 4 kg ＝ 0.2 L ＝ <strong>200 mL</strong>（{meta:20}）。',
      '<strong>維持量</strong>＝ 50 mL/kg/day × 4 kg ＝ <strong>200 mL/天</strong>（或 2–4 mL/kg/hr × 4 kg × 24 hr ＝ 192–384 mL/天）（{meta:21}）。',
      '一日總量＝補水＋維持＝ <strong>400 mL</strong>。如果還有持續流失（下痢、逆流），要再加上去。'],
  ext=['講義例題（{meta:20}）：3 kg、10% 脫水 → 補水 0.3 L；BD 16 → 碳酸氫鹽 0.6 × 16 × 3 ＝ 28.8 mEq。這題是鹼中毒，所以<strong>不用算碳酸氫鹽</strong>，不要反射性地帶公式。',
       '原卷寫「1 歲、4 公斤」，一歲羊通常不只 4 kg，可能是 1 月齡的筆誤；計算照 4 kg。'],
  warn='原卷答案被塗白。也有人只答補水量 200 mL；題目問「一日總量」，加上維持量比較完整，作答時把兩部分分開寫出來。'),
 dict(id='余 15', q='若不進行治療，你預估這隻小羊的呼吸會變快或變慢？',
  ans='<strong>變慢</strong>（變淺）',
  ex=['身體會用呼吸代償代謝性鹼中毒：<strong>減少換氣（hypoventilation）</strong>，把 CO₂ 留在體內、讓 pCO₂ 上升，把 pH 拉回來。所以預期呼吸變慢、變淺。',
      '對照：代謝性<strong>酸</strong>中毒（例如瘤胃酸中毒、羔羊下痢）會呼吸變快變深，把 CO₂ 吹掉；講義寫瘤胃酸中毒的血氣是「metabolic acidosis with respiratory compensation」（{meta:25}）。'],
  ext=['呼吸代償有上限：降低換氣會讓 pO₂ 下降，所以鹼中毒的呼吸代償通常不完全。',
       '這裡的 pCO₂ 是<strong>靜脈血</strong>的 CO₂ 分壓（反映換氣），不是 tCO₂（≈ HCO₃⁻，代謝成分）；麻醉機的 EtCO₂ 是呼氣末氣體的 CO₂ 分壓，可估動脈 PaCO₂，正常略低 2–5 mmHg（補充）。完整比較見 <a href="期末專題.html#section-bloodgas">期末專題：血氣判讀第 6 小節</a>。',
       '臨床上疝痛的疼痛、焦躁會讓呼吸變快，可能蓋過代償的效果；這題問的是酸鹼生理上的預期。']),
]
bg_body = bg + ''.join(saq(x, '題組') for x in BG)
bg_body += '<h3>這個題組怎麼想：從病史到診斷<span class="lv lv-know">理解</span></h3>\n<ol>\n<li><strong>小公羊＋疝痛</strong>：講義的鑑別第一個就是<strong>尿結石</strong>（urolithiasis，male，{meta:25}）；也要想到瘤胃酸中毒、腸毒血症、腸阻塞、線蟲症。</li>\n<li><strong>血氣是代謝性鹼中毒</strong> → 排除瘤胃酸中毒與腸毒血症（這兩個是酸中毒）；往<strong>胃酸困住</strong>的方向想：皺胃阻塞、近端腸阻塞（推測；也有研究指出尿結石的山羊會出現低氯性代謝性鹼中毒）。</li>\n<li><strong>這時尿 pH</strong>：若是酸的，就是第 1 題講的<strong>反常性酸尿</strong>；第 1 題和這個題組其實是同一個觀念。</li>\n<li><strong>陰離子間隙 −3</strong>：卷上特別畫底線。陰離子間隙沒有升高，表示沒有乳酸、酮體這類未測陰離子堆積（推測出題者用來排除乳酸酸中毒）；數值為負常是檢驗誤差或低白蛋白，不必過度解讀。</li>\n</ol>\n'
SECS.append(('yucase', '余品奐・血氣題組 10–15', '🧮', '余品奐老師', '給血氣報告、參考值、輸液表：判讀酸鹼、選輸液、算量、預測呼吸。', bg_body))

# ── 4 許凱程・填空 ──────────────────────────────────────────
X = [
 dict(id='許 1', q='A <strong>freemartin</strong> is defined as a female that is born as a twin with a male and is sterile as a result of exposure to masculinizing hormones produced by the male. In cattle, over 90% of twin calves have fused placentae, with a common blood supply. Once the male twin\'s testicular development begins (day <span class="blank">①</span> of gestation), they produce antimüllerian hormone (AMH), which aids in sexual differentiation by inducing the regression of the müllerian ducts (female) and allows for the <span class="blank">②</span> ducts (male) to further develop.',
  ans='① <strong>45</strong>　② <strong>wolffian</strong>',
  ex=['原句在 {repro:4}：testicular development (<strong>day 45</strong> of gestation) occurs prior to ovarian development (day 50–60)；müllerian ducts form into the female reproductive tract and <strong>wolffian ducts</strong> form into the male reproductive tract。',
      '邏輯：公胎的睪丸（第 45 天）比母胎的卵巢（50–60 天）早發育 → 公胎先分泌 AMH → 經過融合的胎盤血管流到母胎 → 母胎的穆勒氏管（將來的輸卵管、子宮、子宮頸、陰道前段）退化 → 不孕。'],
  ext=['絨毛尿囊膜在懷孕 <strong>28–30 天</strong>融合；牛雙胎 <strong>> 90%</strong> 胎盤融合、共用血液（{repro:3}）。',
       '田間診斷：試管量陰道長度，<strong>≤ 30 日齡</strong>的荷蘭犢牛 freemartin <strong>5–8 cm</strong>、正常 <strong>13–15 cm</strong>（{repro:5}）。',
       '國考愛問「最精確的診斷」：血液淋巴球染色體檢查（XX／XY 嵌合體）或 PCR 驗 Y 染色體。'],
  links=['[[w13:freemartin|week13 Freemartin]]']),
 dict(id='許 2', q='<strong>Compartmental syndrome</strong> is another secondary complication of primary metabolic, neurologic, or musculoskeletal diseases that results in <span class="blank">①</span> recumbency. Compartmental syndrome results in <span class="blank">②</span> to the down-side limbs—usually the hind limb in a recumbent cow. There was pronounced swelling and thickening of the gluteal region and further swelling around the tibia.',
  ans='① <strong>prolonged</strong>　② <strong>ischemia</strong>',
  ex=['原句在 {loco:5}，一字不差。',
      '機轉：肌肉被包在緊實的筋膜「腔室」裡；牛躺太久，壓在下面的那隻腳腫脹，腔室內壓力升高、壓扁微血管 → 肌肉與神經<strong>缺血</strong>壞死 → CK 上升，形成「躺 → 壞死 → 更站不起來」的惡性循環。'],
  ext=['倒牛（downer cow）：主因是<strong>治療無反應的乳熱（低血鈣）</strong>（{loco:2}）；躺在硬地或水溝邊<strong>只要 6 小時</strong>就可能造成後肢永久神經損傷（{loco:3}）。',
       '預後：<strong>CK > 100,000 IU/L</strong>（參考 77–265）或 <strong>AST > 10,000 IU/L</strong>（參考 53–162）預後極差；可能高血鉀、肌紅素腎病、代謝性酸中毒（{loco:3}）；明顯肌紅素尿更差（{loco:4}）。'],
  links=['[[w10:compartment|week10 腔室症候群]]', '[[w10:downer|week10 倒牛]]']),
 dict(id='許 3', q='Cattle with <strong>hip luxation</strong> happened in three ways. <span class="blank">①</span> dislocations are more frequent (80% of hip dislocations). <span class="blank">②</span> dislocation of the femoral head into the obturator foramen may also occur.（卷上附 Figure 7.15：髖臼周圍標 1、2、3 三個方向）',
  fig=fig('img/期末考古/hip_fig715.jpg', '考卷附圖：股骨頭脫臼的三個方向 1、2、3', '來源：課程講義〈Locomotor disorders〉p.6 Figure 7.15（裁掉文字，考卷用同一張圖）'),
  afig=fig('img/week10_運動器疾病/loco_p006.jpg', '講義 p.6 原頁：1 前背側（常見）、2 前腹側、3 後腹側進入閉孔（可觸診）', '來源：課程講義〈Locomotor disorders〉p.6'),
  ans='① <strong>Cranio-dorsal</strong>（前背側）　② <strong>Caudo-ventral</strong>（後腹側）',
  ex=['原句在 {loco:6}：<strong>Cranio-dorsal</strong> dislocations are more frequent (80% of hip dislocations)… <strong>Caudo-ventral</strong> dislocation of the femoral head into the obturator foramen may also occur, when damage may be caused to the <strong>obturator nerve</strong>.',
      '圖上三個方向：1＝前背側（cranio-dorsal，最常見）、2＝前腹側（cranio-ventral）、3＝後腹側（caudo-ventral，股骨頭卡進閉孔，<strong>直腸檢查摸得到</strong>）。'],
  ext=['<strong>24 小時內</strong>整復（徒手或手術）預後好（{loco:6}）；整復後用 <strong>Ehmer sling</strong>（{loco:8}）。',
       '旋轉股骨時偶爾可感覺到捻髮音（crepitus）（{loco:6}）。',
       '期中考古 105、108 年都考過「三個方向、最常見、哪一型直腸可摸到」，今年換成英文填空。'],
  links=['[[w10:hip|week10 髖關節脫臼]]', '[[kz:xu-ans|期中考古・許凱程答案要點]]']),
 dict(id='許 4', q='Please differentiate what types of <strong>peripheral paralyses</strong> below are.（卷上三張圖：Fig 1 從後方看整頭牛，一後肢向外張開；Fig 2 後肢拖著、球節彎曲、飛節下沉；Fig 3 球節向前折、飛節沒有下沉）',
  fig=fig('img/期末考古/peripheral_figs.jpg', '考卷附的三張圖（Fig 1–3）', '來源：課程講義〈Locomotor disorders〉p.31–33 的 Figure 14.15、14.12、14.13（裁掉標題與圖說，考卷用同樣的圖）'),
  ans='Fig 1 <strong>Obturator paralysis</strong>（閉孔神經）　Fig 2 <strong>Sciatic paralysis</strong>（坐骨神經）　Fig 3 <strong>Peroneal paralysis</strong>（腓神經）',
  ex=['三張圖依序就是講義 {loco:31}（Figure 14.15 obturator nerve paralysis: abduction of limb）、{loco:32}（Figure 14.12 sciatic nerve paralysis: dragging the leg）、{loco:33}（Figure 14.13 peroneal nerve paralysis: digit is knuckled over onto dorsum; hock is not dropped）。',
      '怎麼認：<strong>開腳（外展）</strong>＝閉孔神經（管內收肌）；<strong>整條腿拖著走</strong>＝坐骨神經（脛神經＋腓神經一起壞）；<strong>球節往前折、飛節還撐得住</strong>＝腓神經（管飛節屈肌與趾伸肌）。'],
  afig=fig('img/week10_運動器疾病/loco_p031.jpg', '講義 p.31：閉孔神經麻痺（Fig 1）', '來源：課程講義〈Locomotor disorders〉p.31') + fig('img/week10_運動器疾病/loco_p032.jpg', '講義 p.32：坐骨神經麻痺（Fig 2）', '來源：課程講義〈Locomotor disorders〉p.32') + fig('img/week10_運動器疾病/loco_p033.jpg', '講義 p.33：腓神經麻痺（Fig 3）', '來源：課程講義〈Locomotor disorders〉p.33'),
  ext=['五條神經與神經根（{loco:29}）：Obturator <strong>L5–L6</strong>；Sciatic <strong>L6、S1–2</strong>；Peroneal <strong>L6、S1、S2</strong>；Radial <strong>C7–8、T1</strong>；Femoral <strong>L4-5-6</strong>。',
       '原因：閉孔＝<strong>胎兒過大難產</strong>（{loco:31}）；坐骨＝<strong>剛分娩後</strong>，胎兒與骨盆不相稱壓迫缺血，少數是注射膿瘍（{loco:32}）；腓＝常見產後傷害，<strong>膝外側（股骨外髁）受壓缺血</strong>（{loco:33}）；橈＝成牛長時間側臥、<strong>肱骨外側</strong>受壓（{loco:34}）；股＝股四頭肌麻痺、膝蓋骨外側脫位（{loco:35}）。',
       '閉孔神經麻痺處置：軟尼龍帶綁在兩後肢<strong>飛節下方</strong>，限制張開不超過 <strong>3 ft（1 m）</strong>，避免內收肌受傷而永久躺臥（{loco:31}）。',
       '期中考古 105、108 問「三條神經」時有學長姐寫 Tibial／Peroneal／Sciatic；今年用圖考，答案就是講義這三頁的三條。',
       '<strong>英文要拼對</strong>：<strong>Obturator</strong>（ob‧tu‧ra‧tor，ob- 擋住＋tur 塞＝塞住的閉孔；結尾 -tor，常錯成 obturater；記法：生小牛時胎兒把產道<strong>堵住</strong>（obturate）→ 壓到骨盆內側的閉孔神經 → 內收肌沒力、後腿往外劈。「<strong>生產堵住，壓到閉孔，腿往外劈</strong>」。）；<strong>Sciatic</strong>（sci‧at‧ic，希臘文 ischion 坐骨；sci 開頭像 science，常漏 c）；<strong>Peroneal</strong>（per‧o‧ne‧al，希臘文 perone 腓骨；常錯成 peronial；同義字 fibular）。五條神經都用旁邊的骨頭命名（閉孔、坐骨、腓骨、橈骨、股骨）。',
       '記法：表現各取一字「<strong>開、拖、折、垂、萎</strong>」（閉孔開腳、坐骨拖腳、腓球節往前折、橈前肢下垂、股四頭肌萎縮）；神經根「股、閉、坐，從前到後」（L4–6 → L5–6 → L6、S1–2）。完整說明見 [[w10:nerve|week10 讀書補充Note]] 與 [[w10:vocab|week10 英文單字表]]。'],
  links=['[[w10:nerve|week10 周邊神經麻痺]]']),
 dict(id='許 5', q='Metabolic disorders of cattle are a group of diseases that affect dairy cows immediately after parturition. Please list 5 metabolic disorders: <span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>。',
  ans='講義 12 項任選 5 項：sub-acute and acute ruminal acidosis（SARA、ARA）、laminitis、ketosis、fatty liver、left displaced abomasum（LDA）、milk fever、downer cow、retained placenta、liver abscesses、metritis、mastitis、bloat',
  ex=['原句在 {dairy:12}：… during the first month after parturition and the most frequent ones are the following: (1) sub-acute and acute ruminal acidosis, (2) laminitis, (3) ketosis, (4) fatty liver, (5) left displaced abomasum (LDA), (6) milk fever, (7) downer cow, (8) retained placenta, (9) liver abscesses, (10) metritis, (11) mastitis, and (12) bloat.',
      '建議寫最沒有爭議的前 6 項（酸中毒、蹄葉炎、酮症、脂肪肝、LDA、乳熱），英文拼對。'],
  ext=['四個病的生化指標（{dairy:13}）：酮症＝血中<strong>酮體（BHBA）</strong>上升；脂肪肝＝<strong>NEFA</strong> 上升並堆在肝；酸中毒＝瘤胃<strong>有機酸</strong>（乙酸、丙酸、丁酸）增加、pH 低；乳熱＝<strong>血鈣下降</strong>。',
       '2021、2022 期中都考過「列 5 項 metabolic disorders」；2022 是英文作答。'],
  links=['[[w12:metabolic|week12 代謝疾病清單]]']),
 dict(id='許 6', q='BIG 4 diseases of specific concern in dairy cattle are <span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>。Furthermore, in Taiwan the most high-profile infectious diseases are <span class="blank">　</span>、<span class="blank">　</span>、<span class="blank">　</span>。',
  ans='Big 4：<strong>mastitis、lameness、fertility（infertility）、metabolic diseases</strong>；三大傳染病：<strong>tuberculosis、Johne\'s disease（paratuberculosis）、bovine ephemeral fever</strong>',
  ex=['原句在 {dairy:2}（{dairy:37} 再出現一次）：The Big FOUR: mastitis; lameness; fertility; metabolic diseases. And three important infections: Tuberculosis; Johne\'s; Bovine Ephemeral Fever.',
      '中文：乳房炎、跛行、繁殖障礙、代謝疾病；結核病、副結核病（約內氏病）、牛流行熱（Bovine ephemeral fever, BEF）。'],
  ext=['USDA 2007 生產者認為最重要的三項：<strong>臨床型乳房炎 16.5%、跛行 14.0%、不孕 12.9%</strong>；占大多數永久淘汰與<strong>三分之一</strong>乳牛死亡（{dairy:3}）。',
       '這題是許凱程老師的<strong>年年題</strong>：105、108、2021、2022 期中都考過（見 [[kz:xu-years|期中考古・許凱程各年出題]]）。',
       'BEF 與牛結核的內容在 [[w04o:abstract|week04 牛傳染病（三）]]；副結核本學期講義沒有。'],
  links=['[[w12:big4|week12 四大疾病與三大傳染病]]']),
]
x_body = alert('info', '資訊', '六題全部是<strong>講義投影片原句</strong>挖空。答案要寫英文；拼字（müllerian／wolffian、cranio-dorsal、obturator、peroneal）要練。') + ''.join(saq(x, '英文填空') for x in X)
SECS.append(('xufill', '許凱程・填空 1–6', '🐄', '許凱程老師', 'Freemartin、腔室症候群、髖關節脫臼、周邊神經麻痺（看圖）、代謝疾病、Big 4。', x_body))

# ── 5 許凱程・歷屆（今年在期末範圍） ────────────────────────
old = [
    ['四大疾病＋三大傳染病', '105、108、2021、2022、<strong>2025 期末</strong>', 'Mastitis、lameness、fertility、metabolic diseases；TB、Johne\'s、BEF', '{dairy:2}', '[[w12:big4|week12]]'],
    ['列 5 項 metabolic disorders', '2021、2022、<strong>2025 期末</strong>', '見上節許 5（12 項任選 5）', '{dairy:12}', '[[w12:metabolic|week12]]'],
    ['NEB → NEFA 致病機轉（2023 改成圖挖空）', '105、108、2021、2022、2023', '脂肪組織分解出 NEFA → 肝臟：NEFA → acetyl-CoA → Krebs → glucose；acetyl-CoA 過多 → 酮體（BHB）；NEFA → 三酸甘油酯 → VLDL 送出，送不完堆在肝＝<strong>脂肪肝</strong>；VLDL 到乳房變乳脂', '{dairy:20-23}', '[[w12:neb|week12 NEB]]'],
    ['乳房炎 10 種菌分 Contagious／Environmental', '108、2021、2022', 'C：<em>S. agalactiae</em>、<em>S. aureus</em>、<em>C. bovis</em>、<em>Mycoplasma</em>；E：<em>E. coli</em>、<em>Klebsiella</em>、<em>S. dysgalactiae</em>、<em>S. uberis</em>、<em>S. bovis</em>、<em>Pseudomonas</em>、<em>Proteus</em>', '{dairy:5}', '[[w12:mastitis|week12]]'],
    ['理想瘤胃 pH、急性酸中毒 pH', '2022', '<strong>6.0–6.4</strong>；急性 <strong>≤ 5.0</strong>', '{dairy:29}', '[[w12:acidosis|week12]]'],
    ['瘤胃過酸的病理機轉（20%）', '105（2016）', '精料 → 6 小時內 <em>S. bovis</em> 產 D、L 乳酸 → L 很快被利用、D 型留下 → pH 4.5–5.0 其他菌死光 → 瘤胃停滯；乳酸拉水進瘤胃 → 脫水；化學性瘤胃炎 → 細菌、內毒素進門脈', '{gi:10-11}', '[[w09:lactic|week09]]'],
    ['瘤胃過酸除蹄葉炎、肝膿瘍外的影響（至少 4 項）', '105（2016）', '講義原句：<strong>low milk fat content, low appetite and feed intake, diarrhea, accelerated respiration, salivation, depression, lethargy, lameness, and possibly death</strong>', '{dairy:29}', '[[w12:acidosis|week12]]'],
    ['急性鼓脹：frothy vs free-gas、怎麼區分、free-gas 病因', '105、2021、2022', '<strong>插胃管</strong>：能立刻放氣＝free-gas；不能＝frothy（豆科青草的穩定泡沫）。Free-gas：穀物過食；機械性、發炎性、神經性、代謝性（食道阻塞、迷走神經性消化不良、低血鈣、李斯特菌症、破傷風）；仔牛奶喝進瘤胃', '{gi:17-18}', '[[w09:bloat|week09]]'],
    ['髖關節脫臼三方向、最常見、直腸可摸到的型', '105、108、<strong>2025 期末</strong>', 'Cranio-dorsal（80%）、cranio-ventral、caudo-ventral（閉孔）', '{loco:6}', '[[w10:hip|week10]]'],
    ['產後後肢麻痺的三條神經', '105、108、<strong>2025 期末（看圖）</strong>', 'Obturator、Sciatic、Peroneal', '{loco:29-33}', '[[w10:nerve|week10]]'],
    ['BRDC 感染性與非感染性病因', '105', '學長姐註「沒教過」；今年期末講義也沒有', '—', '[[w04r:abstract|week04 呼吸道]]'],
]
o_body = '<p>2025 期末這 6 題，有 4 題是以前期中就考過的。許凱程老師今年把〈Noninfectious GI〉〈Locomotor〉〈Diseases of Dairy Cattle〉放在期末，所以下面這些<strong>歷屆題全部要當成期末考古</strong>。完整題目與學長姐答案在 [[kz:xu-years|期中考古・許凱程各年出題]] 與 [[kz:xu-ans|答案要點]]；這裡只列題目、答案要點和講義原句的位置。</p>\n'
o_body += table(['題目', '出現年份', '答案要點', '講義原句', '筆記'], old)
o_body += alert('warn', '注意', '期中考古頁有兩個學長姐版本不一致的地方，今年講義已經可以判斷：① 產後麻痺三條神經，講義 {loco:29} 紅字與 2025 期末看圖題都是 <strong>Obturator、Sciatic、Peroneal</strong>；② <em>S. dysgalactiae</em> 今年講義放在 <strong>Environmental</strong>（{dairy:5}）。')
SECS.append(('xuold', '許凱程・歷屆題（今年在期末）', '📜', '許凱程老師', '以前出在期中、今年講義改到期末的題目：照講義原句給答案要點。', o_body))

# ── 歷屆期中考古裡屬於期末範圍的原題（past_items.py）──
from past_items import body as _past_body
_xu_past, _yu_past = _past_body()
SECS.append(('xupast', '許凱程・歷屆原題 105–2023', '🗂️', '歷屆考古（期末範圍）', '期中考古裡許凱程老師的題目，主題今年都在期末講義：照原題列出，答案依今年講義。', _xu_past))
SECS.append(('yupast', '余品奐・歷屆原題 105–2022', '🗂️', '歷屆考古（期末範圍）', '期中考古裡余品奐老師屬於第 11 講（代謝疾病）的題目：照原題列出，答案依今年講義。', _yu_past))

# ── 6 延伸重點 ──────────────────────────────────────────────
ext = '<h3>1. 血氣判讀四步驟（題組 10–15 的通用解法）<span class="lv lv-must">必考</span></h3>\n'
ext += table(['步驟', '看什麼', '這題的答案'], [
    ['① 酸或鹼', 'pH 和參考範圍比（山羊 7.3–7.5）', '7.63 → 鹼血症'],
    ['② 代謝或呼吸', 'HCO₃⁻／BE 和 pH 同方向＝代謝性；pCO₂ 和 pH 反方向＝呼吸性', 'HCO₃⁻ 37.7、BE +16 → 代謝性'],
    ['③ 代償', '另一邊有沒有往「把 pH 拉回來」的方向動', 'pCO₂ 39 沒升 → 無代償'],
    ['④ 治療', '依原發問題選輸液、算量', '0.9% NaCl；補水＋維持'],
])
ext += table(['原發異常', '原發改變', '代償', '反芻獸常見原因'], [
    ['代謝性酸中毒', 'HCO₃⁻ ↓、BE 負', 'pCO₂ ↓（呼吸變快）', '新生羔羊下痢、瘤胃乳酸酸中毒、腸毒血症、倒牛肌肉壞死'],
    ['代謝性鹼中毒', 'HCO₃⁻ ↑、BE 正', 'pCO₂ ↑（呼吸變慢）', '皺胃阻塞、TRP、迷走神經性消化不良、十二指腸阻塞（低氯低鉀）'],
    ['呼吸性酸中毒', 'pCO₂ ↑', 'HCO₃⁻ ↑（腎臟，較慢）', '嚴重肺炎、麻醉換氣不足'],
    ['呼吸性鹼中毒', 'pCO₂ ↓', 'HCO₃⁻ ↓', '疼痛、焦慮、高熱過度換氣'],
], small=True)
ext += '<p style="font-size:.9em;color:var(--fg-muted)">代償方向表在講義 {meta:22}；「常見原因」欄整理自 week09、week10、week11 筆記。</p>\n'
ext += '<h3>2. 依酸鹼選輸液<span class="lv lv-must">必考</span></h3>\n'
ext += table(['情況', '選什麼', '為什麼'], [
    ['代謝性酸中毒（羔羊下痢）', 'LR（含乳酸 28）＋碳酸氫鈉', '乳酸在肝代謝成 HCO₃⁻；碳酸氫鹽 mEq ＝ BD × BW × 0.6（新生）／0.3（成年）'],
    ['低氯性代謝性鹼中毒（皺胃阻塞、TRP）', '0.9% NaCl（± KCl）或 Ringer\'s', '補 Cl⁻，腎臟才能排掉 HCO₃⁻；不含乳酸'],
    ['低血鉀、低血磷、輕中度脫水', '口服電解質（每公升水 NaCl 7 g、KCl 1.5 g、CaCl₂ 1 g）', '比 IV 安全、經濟（{meta:38}）'],
    ['厭食 > 3 天', '腸外營養（PPN）', '注意高血糖、脂血症、低血鉀、再餵食、敗血、靜脈炎（{meta:39-40}）'],
], small=True)
ext += '<h3>3. 余品奐「何者錯誤」的出題手法<span class="lv lv-know">理解</span></h3>\n'
ext += table(['手法', '2025 例子', '讀講義時要注意'], [
    ['換掉對象', '反常性酸尿 → 「盲腸或結腸」阻塞（余 1）；初乳 → 「母牛的」初乳（余 5）', '每個病的「部位」「物種」「哪一型」'],
    ['講反', 'MgO 副作用「便秘」（余 4）；PPN 併發症「低血糖」（余 3）', '藥物副作用、併發症的方向（高／低）'],
    ['講太絕對', '敗血症「缺一不可」（余 6）；「長期控制、預後良好」（余 9）', '講義的「不等確認先治療」「over emphasized」「inconsistent」這類保留字'],
    ['漏掉例外', '試紙「可以區分」三種紅色尿（余 2）', '講義寫「要離心」「要多次採樣」「要謹慎判讀」的地方'],
], small=True)
ext += '<h3>4. 許凱程投影片：今年期末一定要能填的原句<span class="lv lv-must">必考</span></h3>\n<p>2025 期末從 5 份講義裡各挑「第一張文字投影片」或「有數字的那句」。依這個規律，下面每一句都值得能默寫（完整挖空練習在 <a href="期末模擬考.html">期末模擬考</a>）：</p>\n'
ext += table(['講義', '關鍵句（挖空處粗體）'], [
    ['〈Noninfectious GI〉', 'Within <strong>6</strong> hours… <strong>Streptococcus bovis</strong>… rumen pH 4.5 to 5.0（{gi:10}）；frothy bloat is <strong>not relieved by a stomach tube</strong>（{gi:17}）；wires <strong>5.0 to 15.0 cm</strong>（{gi:21}）；hypochloremic, hypokalemic, <strong>metabolic alkalosis</strong>（{gi:23}）；<strong>L-shaped rumen</strong>、bradycardia（{gi:26}）'],
    ['〈Locomotor〉', 'non-responsive <strong>milk fever</strong>（{loco:2}）；as little as <strong>6 hours</strong>；CK > <strong>100,000</strong>、AST > <strong>10,000</strong> IU/L（{loco:3}）；reduction within <strong>24 hours</strong>（{loco:6}）；spreading > <strong>3 ft</strong>（{loco:31}）'],
    ['〈Diseases of Dairy Cattle〉', 'optimal ruminal pH <strong>6.0–6.4</strong>、acute <strong>≤ 5.0</strong>（{dairy:29}）；milk fever <strong>24 h before to 72 h after</strong> calving、incidence <strong>8%</strong>（{dairy:14}）；K > <strong>3.5%</strong> DM（{dairy:16}）；LDA in the first <strong>6 weeks</strong>（{dairy:32}）；placentas sloughed <strong>8–12 hours</strong>（{dairy:34}）'],
    ['〈Reproductive Diseases〉', 'fusion at day <strong>28 to 30</strong>、<strong>> 90%</strong>（{repro:3}）；vagina <strong>5–8 cm</strong> vs <strong>13–15 cm</strong>（{repro:5}）；luteal cyst <strong>> 25 mm、> 7 days、wall > 3 mm</strong>（{repro:8}）；abortion cause found in <strong>< 25%</strong>（{repro:18}）'],
], small=True)
SECS.append(('extend', '延伸重點', '🧭', '總整理', '從 2025 兩份考卷往外延伸：血氣判讀、輸液選擇、選擇題陷阱、許凱程投影片原句。', ext))

# ── 7 考點分析 ──────────────────────────────────────────────
an = table(['講義', '2025 考到的題目', '考點', '筆記'], [
    ['〈Common diseases and metabolic disorders〉（余品奐）', '余 1–6、題組 10–15', '尿 pH、色素尿、PPN、投藥途徑、被動免疫、敗血症、下痢、血氣、輸液', '[[w11:abstract|week11]]'],
    ['（今年沒有的呼吸道講義）', '余 7–9', '上呼吸道診斷、Mycoplasma、CAE、喉軟骨炎、蜱膿毒症', '[[w05:cae|week05 CAE]]'],
    ['〈Reproductive Diseases of Cattle〉', '許 1', 'Freemartin 天數與管', '[[w13:freemartin|week13]]'],
    ['〈Locomotor disorders〉', '許 2–4', '腔室症候群、髖關節脫臼、神經麻痺看圖', '[[w10:abstract|week10]]'],
    ['〈Diseases of Dairy Cattle〉', '許 5–6', '代謝疾病清單、Big 4 與三大傳染病', '[[w12:abstract|week12]]'],
    ['〈Noninfectious GI〉', '（2025 沒考；105、2021、2022 考過瘤胃過酸、鼓脹）', '乳酸酸中毒機轉、frothy vs free-gas', '[[w09:abstract|week09]]'],
])
an += '''<h3>依考古推測今年的準備重點<span class="lv lv-know">理解</span></h3>
<ol>
<li><strong>許凱程：GI 講義 2025 一題都沒考，今年機率高</strong>（推測）。最可能的是以前出過的瘤胃乳酸酸中毒機轉、frothy vs free-gas，以及 TRP、迷走神經性消化不良、盲腸擴張內科 vs 手術條件這些有清楚原句的段落。</li>
<li><strong>許凱程：生殖道講義只考了 freemartin 一題</strong>，卵巢囊腫（濾泡 vs 黃體的定義、大小、治療）、子宮脫 vs 陰道脫、流產原因 < 25%、木乃伊胎都是可以挖空的句子。</li>
<li><strong>余品奐：題組一定會有</strong>（期中、期末都有計算或判讀）。2025 是代謝性鹼中毒，今年可能換成講義例題那種<strong>新生羔羊下痢的代謝性酸中毒</strong>（要算碳酸氫鹽），兩種都要會。</li>
<li><strong>余品奐：選擇題逐句對講義</strong>。2025 的 9 題裡，6 題來自本學期講義的尿檢、腸外營養、低血鈣與低血鎂、被動免疫、敗血症、下痢；講義還沒被考過的段落有<strong>腸毒血症（C、D 型、綿羊 vs 山羊症狀）</strong>、<strong>瘤胃酸中毒（羊）</strong>、<strong>低血鎂危險因子</strong>、<strong>尿糖與腎糖閾 81</strong>、<strong>尿酮驗不到 BHB</strong>。</li>
</ol>
'''
an += alert('info', '資訊', '依這兩種出題方式出的新題目在 <a href="期末模擬考.html">期末模擬考</a>：余品奐式「何者錯誤」單選、三個血氣與輸液題組、許凱程式英文投影片挖空（5 份講義每份都有），以及幾題簡答。')
SECS.append(('analysis', '考點分析', '🔎', '總整理', '每題對到哪份講義，以及依考古推測今年要準備的地方。', an))

assemble(SUB / '期末考古.html', '反芻動物疾病學：期末考古', '期末考古',
         '反芻動物疾病學期末考古 Final Past Exam',
         '2025 期末考：余品奐老師（單選 9 題＋血氣題組 6 題）與許凱程老師（英文填空 6 題），加上今年改到期末範圍的許凱程歷屆題；每題附擬答、逐選項詳解、延伸重點、講義頁碼與筆記連結',
         [('科目', '反芻動物疾病學（大四上・期末考古）'),
          ('資料來源', '學長姐提供的 2025 期末考卷掃描（余品奐 2 頁、許凱程 2 頁）；答案與詳解為整理者依本學期講義撰寫，非官方'),
          ('最後更新', TODAY), ('整理狀態', '考古題＋詳解（非官方答案）')], SECS)
