"""產生 DVM-note/大四上/反芻動物疾病學/期末模擬考.html

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/final_exam/build_mock.py
- 依 2025 期末考古的兩種出題方式（余品奐：「何者錯誤」單選＋血氣題組；許凱程：英文投影片原句挖空）
  把五份期末講義（week09–13）重要的地方出過一遍。題數不設限，以覆蓋為主。
- 填空題的英文句子都取自講義原文（頁碼寫在答案）；計算題的病例數字為自擬。
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import SUB, mk, table, alert, fig, mcq, saq, assemble

TODAY = '2026-12-22'
B = '<span class="blank">{}</span>'


def bl(n):
    return B.format('①②③④⑤⑥⑦⑧⑨⑩'[n - 1])


SECS = []
COVER = []  # (題號, 講義, 主題)

# ═══ Part 1 余品奐・單選 ═══════════════════════════════════
YM = [
 dict(id='Y1', t='被動免疫失敗', q='關於羔羊被動免疫失敗（Failure of passive transfer, FPT）的診斷，何者<strong>錯誤</strong>？',
  opts=['懷孕約 80 天胎兒已有功能性淋巴球，但抗體量少、反應慢',
        '羔羊自己的免疫球蛋白要到出生後約 6 週才足夠',
        '1 日齡羔羊血中免疫球蛋白目標約 800 mg/dL',
        '血清總蛋白 5.5–6 g/dL 即表示被動免疫足夠，不需考慮水合狀態'],
  ans='D',
  ex=['講義 {meta:4}：80 days of gestation、functional lymphocyte、low level、slow response。',
      '講義 {meta:4}：Until 6 weeks of life；這段期間靠初乳抗體。',
      '講義 {meta:5}：800 mg/dL immunoglobulin in 1 day old。',
      '講義 {meta:6} 在 TP 5.5–6 旁邊寫了 <strong>well hydrated</strong>：脫水會讓 TP 濃縮偽高，下痢脫水的羔羊 TP 看起來正常，實際可能是 FPT。'],
  links=['[[w11:fpt|week11 被動免疫失敗]]']),
 dict(id='Y2', t='被動免疫失敗', q='關於羔羊被動免疫失敗的處置與預防，何者<strong>錯誤</strong>？',
  opts=['口服初乳要在出生 24 小時內，每次體重 5%，第 4 與 12 小時給',
        '免疫球蛋白或血漿可 IV 或 IP，給體重 10%，並補充維生素 A、D、E',
        '母羊在分娩前 6 週與 2 週接種疫苗，可提高初乳抗體',
        '綿羊乳房周圍剃毛會干擾羔羊找乳頭，應避免'],
  ans='D',
  ex=['講義 {meta:7}：Within 24 hr、5% BW、4, 12 hr、Same species。',
      '講義 {meta:7}：IV IP route、10% body weight、Plasma、Vit ADE supplement。',
      '講義 {meta:8}：Vaccination 6, 2 weeks before parturition。',
      '講義 {meta:8} 把 <strong>hair clipping（剃毛）列為預防措施</strong>：綿羊乳房周圍的毛太多，羔羊反而找不到乳頭、吸到的是毛。'],
  links=['[[w11:fpt|week11 被動免疫失敗]]']),
 dict(id='Y3', t='新生兒敗血症', q='關於新生羔羊敗血症（neonatal sepsis），何者<strong>正確</strong>？',
  opts=['臍帶是最主要的感染途徑', '發燒是一致出現的症狀', '休克與下痢屬於末期表現', '緊迫時高皮質醇會增強嗜中性球功能'],
  ans='C',
  ex=['講義 {meta:9}：Umbilicus「over emphasized」；主要是腸胃道（non-specific pinocytosis）。',
      '講義 {meta:10}：Fever／Hypothermia「Inconsistent」，可能發燒也可能低體溫。',
      '講義 {meta:10}：Shock — End stage；Diarrhea — End stage。',
      '講義 {meta:9}：Neutrophil function「<strong>Impaired</strong> by high cortisol」，是減弱。'],
  links=['[[w11:sepsis|week11 新生兒敗血症]]']),
 dict(id='Y4', t='新生兒敗血症', q='一頭 4 kg 敗血症羔羊，依講義處置，何者<strong>錯誤</strong>？',
  opts=['Ceftiofur 1–2.2 mg/kg，IM，SID–BID',
        'Flunixin meglumine 1–2 mg/kg，IM，SID，2–3 天',
        '應先等血液培養與藥敏結果，再決定是否給抗生素',
        '可輸注血漿並給予輸液'],
  ans='C',
  ex=['講義 {meta:13}。4 kg × 2 mg/kg ＝ 8 mg。',
      '講義 {meta:13}。補充：美國標示多為 IV，IM 可能造成注射部位壞死與殘留；考試照講義寫 IM。',
      '講義 {meta:11} 紅字：多數臨床醫師<strong>依推定診斷先開始抗菌治療，不等實驗室確認</strong>，因為惡化快、早治療最有效。',
      '講義 {meta:13}：Plasma transfusion、Fluid therapy。'],
  links=['[[w11:sepsis|week11 新生兒敗血症・治療]]']),
 dict(id='Y5', t='新生兒下痢', q='關於新生羔羊下痢，何者<strong>錯誤</strong>？',
  opts=['占羔羊死亡約 46%', '等張液流失造成脫水與代謝性酸中毒', '典型表現是大量水樣下痢合併高燒', '脫水使血液出現高白蛋白與氮血症'],
  ans='C',
  ex=['講義 {meta:14}：46% lamb mortality。',
      '講義 {meta:14}：Isotonic fluid loss → Dehydration、Metabolic acidosis。',
      '講義 {meta:15}：Profuse, watery diarrhea、<strong>No fever</strong>。發燒要想到敗血症。',
      '講義 {meta:17}：Dehydration → Hyperalbuminemia、Azotemia（濃縮）；白血球正常或緊迫型。'],
  links=['[[w11:diarrhea|week11 新生兒下痢]]']),
 dict(id='Y6', t='新生兒下痢', q='一頭下痢羔羊「沉鬱但有反應、皮膚回彈延長、吃得慢、低頭」，依講義分級，預期血液 pH 與鹼缺乏（BD）約為？',
  opts=['7.30–7.50；0 mEq/L', '7.10–7.25；5 mEq/L', '6.9–7.10；10 mEq/L', '6.8–7.0；15–20 mEq/L'],
  ans='B',
  ex=['輕度（mild）：Bright, Alert, Stand, Eat、脫水 < 5%（{meta:15}）。這隻已經沉鬱，不是輕度。',
      '中度（moderate）：Dull but response、Prolonged skin tenting、Eat slowly、Head down（{meta:16}），完全符合。',
      '重度（severe）：講義只給 pH 與 BD，臨床上通常已無法站立（{meta:16}）。',
      '極重度（very severe）：pH 6.8–7.0、BD 15–20（{meta:16}），通常昏迷。'],
  links=['[[w11:diarrhea|week11 下痢分級]]']),
 dict(id='Y7', t='輸液計算', q='一頭 5 kg 新生羔羊，血氣鹼缺乏（BD）12 mEq/L，依講義需要多少 mEq 碳酸氫鹽？',
  opts=['18 mEq', '36 mEq', '60 mEq', '72 mEq'],
  ans='B',
  ex=['12 × 5 × <strong>0.3</strong> ＝ 18：用了成年係數，錯。',
      '12 × 5 × <strong>0.6</strong> ＝ 36：新生兒係數（{meta:19}），對。換成 8.4% NaHCO₃（1 mEq/mL）約 36 mL。',
      '12 × 5 ＝ 60：沒有乘分布係數。',
      '72 ＝ 36 × 2：係數用成 1.2，沒有根據。'],
  links=['[[w11:calc|week11 輸液與碳酸氫鹽計算]]']),
 dict(id='Y8', t='瘤胃酸中毒（羊）', q='關於小反芻獸瘤胃酸中毒（rumen acidosis），何者<strong>錯誤</strong>？',
  opts=['吃下大量碳水化合物後 12 小時內發病', '尿 pH 約 5–6', '血氣為代謝性酸中毒合併呼吸代償', '山羊常見嚴重蹄葉炎，是診斷重點'],
  ans='D',
  ex=['講義 {meta:24}：Within 12 hours。',
      '講義 {meta:24}：Urine pH 5–6（反芻獸正常尿 7.5–8.5，這是酸的，而且和血液一致）。',
      '講義 {meta:25}：Metabolic acidosis with respiratory compensation。',
      '講義 {meta:24}：Laminitis「<strong>Infrequent in goat</strong>」。牛的瘤胃酸中毒 2–6 週後常見蹄葉炎（{gi:8}），羊不一樣。'],
  links=['[[w11:acidosis|week11 瘤胃酸中毒（羊）]]']),
 dict(id='Y9', t='瘤胃酸中毒（羊）', q='一頭公山羊出現疝痛（磨牙、呻吟、回頭看腹），下列何者<strong>不是</strong>講義列出的鑑別診斷？',
  opts=['瘤胃酸中毒', '腸毒血症', '尿結石', '乳熱'],
  ans='D',
  ex=['講義 {meta:25} Colic sign 的第一個。', '講義 {meta:25}：enterotoxemia。',
      '講義 {meta:25}：Urolithiasis — <strong>Male</strong>。公羊腹痛一定要想到尿結石（尿道細長、有 S 狀彎曲與尿道突）。',
      '乳熱（低血鈣）是步態僵硬、肌肉顫抖、倒臥、強直（{meta:33}），不是疝痛，也不在講義的疝痛鑑別裡。'],
  links=['[[w11:acidosis|week11 瘤胃酸中毒・鑑別]]']),
 dict(id='Y10', t='腸毒血症', q='關於腸毒血症（enterotoxemia），何者<strong>錯誤</strong>？',
  opts=['<em>Clostridium perfringens</em> 是革蘭氏陽性桿菌，平常就少量住在腸道',
        '綿羊羔羊以神經症狀為主、下痢輕微；山羊羔羊以下痢與腹痛為主',
        '山羊最常見的是 C 型',
        'D 型腸毒血症可出現糖尿'],
  ans='C',
  ex=['講義 {meta:28}：G(+), Rod、Resident、Low number、Rapid proliferation。',
      '講義 {meta:29}：Lambs — overt neurologic signs, minimal diarrhea；Kids — prominent diarrhea and abdominal discomfort（踢腹、大聲嚎叫、帶血與黏液碎片的水樣下痢）。',
      '講義 {meta:28} 的分型表：山羊最常見的是 <strong>D 型（α＋ε）</strong>；C 型（α＋β）少見。',
      '講義 {meta:46}：腎糖閾 81 mg/dL，<em>C. perfringens</em> type D enterotoxemia 是糖尿的原因之一。'],
  links=['[[w11:entero|week11 腸毒血症]]']),
 dict(id='Y11', t='腸毒血症', q='關於腸毒血症的診斷與治療，何者<strong>錯誤</strong>？',
  opts=['病史常是搶食的羊（aggressive eater）',
        '可從糞便或瘤胃液培養分離出 <em>C. perfringens</em>',
        '有 C 型與 D 型抗毒素可用',
        '因為是梭菌，抗生素首選 aminoglycoside'],
  ans='D',
  ex=['講義 {meta:30}：History — Aggressive eater；誘因是突然換料、碳水化合物多（{meta:29}）。',
      '講義 {meta:30}。注意它是常在菌，分離到不等於確診，要配合症狀與毒素檢測。',
      '講義 {meta:31}：Type C and D antitoxin available。',
      '講義 {meta:31} 列的是 <strong>penicillin、tetracycline、trimethoprim-sulfa</strong>。Aminoglycoside 需要氧氣才能進入細菌，對厭氧的梭菌無效（補充）。'],
  links=['[[w11:entero|week11 腸毒血症]]']),
 dict(id='Y12', t='低血鈣', q='關於母羊產前後低血鈣（peri-parturient hypocalcemia），何者<strong>錯誤</strong>？',
  opts=['發生在產前數週到產後 2 週，發生率約 5%',
        '常與妊娠毒血症同時發生，要同時驗血鈣與 β-羥丁酸',
        '20% calcium borogluconate 30–60 mL 要在 30 秒內 IV 推完，盡快止住強直',
        '無法上靜脈時可以 SC 給予'],
  ans='C',
  ex=['講義 {meta:33}：Weeks before、2 weeks after、5%。和乳牛乳熱（產前 24 h 到產後 72 h）時間點不同。',
      '講義 {meta:34}：Often concurrent with pregnancy toxemia；Blood calcium and beta-hydroxybutyrate。',
      '講義 {meta:35}：<strong>Over 5–7 minutes</strong>、<strong>Monitor cardiac rhythm</strong>；鈣推太快會心律不整、心跳停止。通常 5 分鐘內就有反應。',
      '講義 {meta:35}：Subcutaneous administration。'],
  links=['[[w11:tetany|week11 低血鈣與低血鎂]]']),
 dict(id='Y13', t='低血鎂', q='關於小反芻獸低血鎂（hypomagnesemia），何者<strong>錯誤</strong>？',
  opts=['飼料鉀高（苜蓿乾草、半乾青貯）和／或鈉低是危險因子',
        '高乳量是危險因子',
        '成年母羊能大量動員骨骼中的鎂，所以低血鎂多半是慢性',
        '合併低血鈣的急救：4–5% 氯化鎂＋20% calcium borogluconate 50 mL IV'],
  ans='C',
  ex=['講義 {meta:36}：Increased potassium (alfalfa hay or haylage) and/or reduced sodium。鉀高會降低瘤胃壁吸收鎂。',
      '講義 {meta:36}：Increased milk yield（鎂從乳汁流失）。',
      '講義 {meta:36}：Adult ewes and does have a <strong>limited ability to mobilize</strong> magnesium body reserves；所以<strong>依賴每天攝取</strong>，一兩天吃不夠就會掉下來，是急性的。',
      '講義 {meta:37}；之後可口服 MgO 維持。'],
  links=['[[w11:tetany|week11 低血鎂]]']),
 dict(id='Y14', t='口服輸液與 PN', q='關於反芻獸的特殊輸液，何者<strong>錯誤</strong>？',
  opts=['口服輸液適合輕到中度的水分與電解質缺失',
        '低血鉀、低血磷時，口服補充比 IV 更安全有效',
        '腸外營養的適應症包括厭食超過 3 天、嚴重全身性疾病、蛋白流失',
        '腸外營養一開始就用目標速率全速輸注，才能盡快補足熱量'],
  ans='D',
  ex=['講義 {meta:38}。', '講義 {meta:38}：Safer and more effective than IV supplement — Hypokalemia、Hypophosphatemia。',
      '講義 {meta:39}。',
      '講義 {meta:41} Box 1：先用目標速率的 <strong>25–50%</strong> 跑幾小時，沒有高血糖再加上去；停止時 24–48 小時慢慢減。全速開始容易高血糖與再餵食症候群。'],
  links=['[[w11:fluid|week11 口服輸液與腸外營養]]']),
 dict(id='Y15', t='尿檢', q='關於綿羊、山羊尿檢，何者<strong>錯誤</strong>？',
  opts=['USG > 1.025 表示濃縮能力足夠，但結果變動大，應多次採樣',
        '正常鹼性尿會使試紙蛋白偽陽性，可改用磺基水楊酸混濁試驗',
        '2 日齡羔羊出現蛋白尿表示腎臟受損',
        '腎糖閾約 81 mg/dL，xylazine 或皮質類固醇可造成糖尿'],
  ans='C',
  ex=['講義 {meta:43}：> 1.025、Variable results、Multiple samples。',
      '講義 {meta:45}：falsely elevated protein readings、Sulfosalicylic acid turbidity test。',
      '講義 {meta:45}：Normal in 2 day old lamb；吸收進來的初乳蛋白從尿排出。',
      '講義 {meta:46}：81 mg/dL；corticosteroid、xylazine、dextrose、stress、D 型腸毒血症。'],
  links=['[[w11:ua|week11 尿檢]]']),
 dict(id='Y16', t='尿檢', q='一頭妊娠末期母羊疑似妊娠毒血症，尿酮試紙陰性。下列敘述何者<strong>正確</strong>？',
  opts=['試紙主要偵測 β-羥丁酸，陰性可以排除',
        '試紙驗不到 β-羥丁酸，且酮體會揮發，可能偽陰性或低估',
        '尿酮陰性表示是低血鈣而不是妊娠毒血症',
        '應改驗尿糖來確診妊娠毒血症'],
  ans='B',
  ex=['講義 {meta:47}：試紙驗 acetoacetate 和 acetone，<strong>不驗</strong> β-hydroxybutyrate（偏偏它是反芻獸血中最多的酮體）。',
      '講義 {meta:47}：False negative／Underestimated、Volatility of the ketone bodies；要即時判讀，確診驗血中 BHB。',
      '兩者常同時發生（{meta:34}），尿酮陰性不能拿來分辨，要同驗血鈣與 BHB。',
      '尿糖和妊娠毒血症的確診無關；確診靠血中 BHB。'],
  links=['[[w11:ua|week11 尿檢・酮體]]', '[[w11:tetany|week11 低血鈣]]']),
 dict(id='Y17', t='尿檢', q='紅色或棕色尿的原因配對，何者<strong>錯誤</strong>？',
  opts=['銅中毒 → 血紅素尿', '長時間躺臥 → 肌紅素尿', '水中毒（同種溶血）→ 血紅素尿', '蕨類中毒 → 肌紅素尿'],
  ans='D',
  ex=['講義 Box 12-1（{meta:48}）：銅中毒造成溶血危象 → 血紅素尿（綿羊特別敏感）。',
      'Box 12-1：prolonged recumbency → 肌紅素尿（同 week10 倒牛的肌肉壞死）。',
      'Box 12-1：水中毒／同種溶血 → 血紅素尿，山羊最常見。',
      'Box 12-1 把<strong>蕨類中毒（bracken fern）放在血尿</strong>：膀胱出血、腫瘤（地方性血尿症），是真的紅血球。'],
  links=['[[w11:ua|week11 尿檢・紅色尿]]']),
 dict(id='Y18', t='投藥途徑', q='下列藥物或處置與途徑的配對，何者<strong>錯誤</strong>？',
  opts=['羔羊被動免疫失敗：免疫球蛋白 IP', '瘤胃酸中毒：瘤胃液移植 PO（胃管）', '低血鎂維持：MgO PO', '厭食山羊低血鉀：高濃度 KCl 快速 IV 推注'],
  ans='D',
  ex=['講義 {meta:7}：IV IP route of immunoglobulin。', '講義 {meta:26}：Transfaunation；經胃管灌入（{meta:27} 圖）。',
      '講義 {meta:37}：MgO。注意它有緩瀉作用。',
      'IV 鉀太快會心律不整甚至致死；講義 {meta:38}：低血鉀時<strong>口服</strong>比 IV 安全有效。IV 補鉀要稀釋、限速（補充）。'],
  links=['[[w11:fluid|week11 口服輸液]]']),
]
y_body = alert('info', '資訊', '比照 2025 期末余品奐 1–9 題：多數題目問「何者錯誤」，選項都是講義句子的改寫。先自己選，再點開看每個選項的理由。') + ''.join(mcq(x) for x in YM)
SECS.append(('ymcq', '余品奐式單選', '🧪', '第一部分・余品奐', '18 題，涵蓋 week11 每一節：被動免疫、敗血症、下痢、計算、瘤胃酸中毒、腸毒血症、低血鈣鎂、輸液、尿檢、途徑。', y_body))
COVER += [(x['id'], 'week11', x['t']) for x in YM]

# ═══ Part 2 余品奐・題組 ═══════════════════════════════════
REF = table(['山羊參考值（講義 p.22，29 頭）', '2.5–97.5 百分位'], [['pH', '7.3–7.5'], ['pCO₂', '34.6–48.8 mmHg'], ['HCO₃⁻', '19.6–29.4 mmol/L'], ['BE', '−5.0 to 3.9 mmol/L']], small=True)
FLU = table(['輸液', 'pH', 'Na⁺', 'K⁺', 'Ca²⁺', 'Cl⁻', '乳酸'], [
    ['LR', '7', '130', '4', '3', '109', '28'], ['R', '6', '147', '4', '3', '155', '—'],
    ['0.45% NaCl', '—', '77', '—', '—', '77', '—'], ['0.9% NaCl', '5', '154', '—', '—', '154', '—']], small=True)

caseA = '<h3>題組 A：新生羔羊下痢<span class="lv lv-must">必考</span></h3>\n<p><strong>2 日齡、3 kg 山羊羔羊</strong>，水樣下痢 2 天，沉鬱、皮膚回彈延長、無法站立，體溫 38.6 °C。母羊乳房小。靜脈血氣：</p>\n<div class="bg-tables">\n'
caseA += table(['項目', '結果'], [['pH', '7.04'], ['pCO₂', '31 mmHg'], ['HCO₃⁻', '8.5 mmol/L'], ['BE', '−16 mmol/L'], ['Na⁺／K⁺／Cl⁻', '132／6.1／106 mmol/L'], ['TP', '4.6 g/dL']], small=True)
caseA += REF + '</div>\n' + FLU + '<p style="font-size:.9em;color:var(--fg-muted)">病例數字為自擬；參考值與輸液表取自講義 {meta:21-22}。</p>\n'
CA = [
 dict(id='A1', q='酸血或鹼血？代謝性或呼吸性？有沒有代償？',
  ans='<strong>酸血症；代謝性酸中毒；有呼吸代償（部分）</strong>',
  ex=['pH 7.04 < 7.3 → 酸血症。HCO₃⁻ 8.5、BE −16 都很低 → 代謝性。',
      'pCO₂ 31 低於參考下限 34.6 → 呼吸變快把 CO₂ 吹掉，是<strong>代償</strong>；pH 還沒回到正常，所以是部分代償。講義：metabolic acidosis with respiratory compensation（{meta:25}，瘤胃酸中毒那頁的寫法，下痢也一樣）。']),
 dict(id='A2', q='依講義下痢分級，這隻是哪一級？如果現場沒有血氣機，BD 可以假設多少？',
  ans='<strong>重度到極重度</strong>；現場可假設 <strong>BD 10</strong>（重度）到 <strong>15–20</strong>（極重度）',
  ex=['講義 {meta:16}：重度 pH 6.9–7.10、BD 10；極重度 pH 6.8–7.0、BD 15–20。這隻 pH 7.04、BD 16，數字落在兩級之間；臨床上無法站立，至少是重度。',
      '2025 期末余 6 (C)：「嚴重的下痢，現場可假設 BD 10 mEq/L」。']),
 dict(id='A3', q='估計脫水 8%。請算補水量、碳酸氫鹽（mEq；若用 8.4% NaHCO₃ 要幾 mL）、一天維持量、一日總量。',
  ans='補水 <strong>240 mL</strong>；碳酸氫鹽 <strong>28.8 mEq ≈ 28.8 mL</strong>（8.4%）；維持 <strong>150 mL/天</strong>；一日總量約 <strong>390 mL</strong>（另加持續下痢的流失）',
  ex=['補水＝ 0.08 × 3 kg × 1 L/kg ＝ 0.24 L（{meta:20}）。',
      '碳酸氫鹽＝ BD × 體重 × 0.6 ＝ 16 × 3 × 0.6 ＝ 28.8 mEq（新生兒係數，{meta:19}）；8.4% NaHCO₃ 是 1 mEq/mL（補充）。',
      '維持＝ 50 mL/kg/day × 3 ＝ 150 mL（或 2–4 mL/kg/hr ＝ 6–12 mL/hr）（{meta:21}）。',
      '速度：依發病快慢決定（{meta:20}）；常見做法先給計算量的一半，再依血氣複查調整（補充）。']),
 dict(id='A4', q='在題目的四種輸液中，基礎輸液選哪一種？為什麼不選 0.9% NaCl？',
  ans='<strong>LR</strong>（再加碳酸氫鈉）',
  ex=['LR 含乳酸 28 mEq/L，在肝臟代謝成 HCO₃⁻，有鹼化作用，適合代謝性酸中毒（{meta:21}）。',
      '0.9% NaCl 的 Cl⁻ 154 遠高於血漿，大量給會造成高氯性酸中毒，讓酸中毒更重。',
      '和 2025 期末題組（代謝性鹼中毒選 0.9% NaCl）剛好相反：<strong>酸中毒選 LR，鹼中毒選 NaCl</strong>。'],
  warn='碳酸氫鈉不要和含鈣的 LR 混在同一條管路（會沉澱碳酸鈣），要分開給（補充）。'),
 dict(id='A5', q='K⁺ 6.1 偏高，在這個病例最可能的原因？矯正酸中毒後血鉀會怎麼變？',
  ans='酸中毒時 H⁺ 進細胞、K⁺ 被換出來 → 血鉀偏高；矯正酸中毒後 K⁺ 回到細胞內，<strong>血鉀會下降</strong>，要追蹤',
  ex=['講義沒有寫鉀的機轉，屬補充。脫水、腎灌流下降也會讓鉀排不出去。',
      '仔牛下痢也常見高血鉀造成心搏過緩（見 [[w03:abstract|仔牛疾病]]）。']),
 dict(id='A6', q='TP 4.6 g/dL 代表什麼？還要補什麼處置？',
  ans='即使在脫水（TP 應偽高）狀態下 TP 仍 < 5.5，強烈表示<strong>被動免疫失敗</strong>；已超過 24 小時，口服初乳吸收有限 → <strong>血漿或免疫球蛋白 IV／IP，體重 10%（約 300 mL）</strong>，補維生素 A、D、E；屬於「有敗血症風險的個體」，給 ceftiofur、flunixin',
  ex=['講義 {meta:6}：TP 5.5–6、well hydrated；{meta:7}：IV IP 10% BW、Vit ADE。母羊乳房小是病史線索（No production of colostrum）。',
      '講義 {meta:23}：抗生素不做預防性全群投藥，但 risk of septicemia 的個體要用；{meta:13}：ceftiofur 1–2.2 mg/kg IM SID–BID、flunixin 1–2 mg/kg IM SID 2–3 天。',
      '之後：口服輸液、逐步加回乳汁（{meta:23}）；檢查母羊營養與疫苗（{meta:8}）。']),
 dict(id='A7', q='若不治療，這隻羔羊的呼吸會變快或變慢？',
  ans='<strong>變快變深</strong>',
  ex=['代謝性酸中毒 → 呼吸中樞受刺激 → 過度換氣吹掉 CO₂（這隻 pCO₂ 已經 31）。和 2025 期末題 15（鹼中毒 → 變慢）相反。']),
]
caseB = '<h3>題組 B：乳牛的代謝性鹼中毒<span class="lv lv-must">必考</span></h3>\n<p><strong>5 歲荷蘭乳牛，600 kg，產後 3 週</strong>。食慾時好時壞、乳量下降、糞量少而稀。從正後方看，腹部<strong>左上、左下、右下</strong>都脹。心跳 56 次/分。血氣（靜脈）：pH 7.53、pCO₂ 47 mmHg、HCO₃⁻ 39 mmol/L、BE +14、Cl⁻ 81 mmol/L（低）、K⁺ 2.9 mmol/L（低）。</p>\n<p style="font-size:.9em;color:var(--fg-muted)">病例數字為自擬（題組 B 結合許凱程〈Noninfectious GI〉與余品奐的酸鹼、輸液觀念）。</p>\n'
CB = [
 dict(id='B1', q='依外觀與心跳，最可能是什麼？外觀叫什麼？心跳為什麼慢？',
  ans='<strong>迷走神經性消化不良（vagus indigestion）</strong>；從後方看的 <strong>L 形瘤胃（L-shaped rumen）</strong>；<strong>心搏過緩</strong>',
  ex=['講義 {gi:26}：distention in the upper left, lower left, and lower right quadrants (L-shaped rumen)；Bradycardia (heart rate 60 beats/min) … reflex retrograde irritation of the vagus nerve。',
      '皺胃阻塞的外觀也一樣（high left, low left, low right），而且常下痢（液體繞過阻塞流出，{gi:37}）。']),
 dict(id='B2', q='判讀血氣：酸或鹼、代謝或呼吸、有無代償？為什麼會低氯低鉀？',
  ans='<strong>鹼血症；低氯低鉀的代謝性鹼中毒；pCO₂ 47 偏高（牛的參考約 35–45），有部分呼吸代償</strong>',
  ex=['講義 {gi:23}：hypochloremic, hypokalemic, metabolic alkalosis that varies in severity in direct proportion to the degree of stasis；皺胃阻塞依 HCl retention or reflux into the forestomach 決定程度（{gi:37}）。',
      '機轉：皺胃分泌的 HCl 出不去、逆流回瘤胃 → 血中 Cl⁻ 被抽走、HCO₃⁻ 留下；腎臟保鈉保水時用 K⁺、H⁺ 交換 → 低鉀。'],
  warn='題目沒有給牛的參考值；牛靜脈 pCO₂ 一般約 35–45 mmHg（補充）。作答要寫出「pCO₂ 上升＝呼吸代償」的方向。'),
 dict(id='B3', q='這頭牛的尿 pH 預期？叫什麼？',
  ans='<strong>酸性</strong>；<strong>反常性酸尿（paradoxical aciduria）</strong>',
  ex=['講義 {meta:44}：Paradoxical aciduria — Metabolic alkalosis — Abomasal or intestinal obstruction。正常反芻獸尿 7.5–8.5。',
      '低氯時腎小管沒有足夠 Cl⁻ 和 Na⁺ 一起重吸收，只好用 H⁺、K⁺ 交換 Na⁺ → 排 H⁺ → 尿變酸，鹼中毒反而更難改善（補充）。']),
 dict(id='B4', q='輸液選哪一種？估計脫水 6%，補水量多少？維持量多少？實務上要怎麼給？',
  ans='<strong>0.9% NaCl（加 KCl）或 Ringer\'s</strong>；補水 <strong>36 L</strong>；維持 <strong>30 L/天</strong>；大量液體可經胃管<strong>口服</strong>電解質＋部分 IV',
  ex=['選 Cl⁻ 高、不含乳酸的輸液（見 2025 期末題 13）。',
      '補水＝ 0.06 × 600 ＝ 36 L；維持＝ 50 mL/kg/day × 600 ＝ 30 L（{meta:20-21}）。',
      '600 kg 的牛 IV 66 L 不實際；講義 {meta:38}：口服輸液有效、經濟，低鉀時比 IV 安全；成年反芻獸口服配方每公升水 NaCl 7 g、KCl 1.5 g、CaCl₂ 1 g。<strong>但如果是皺胃阻塞，口服的液體可能過不去</strong>，要評估（推測）。']),
 dict(id='B5', q='要怎麼確診？如果確定是神經損傷造成的皺胃阻塞，預後如何？',
  ans='<strong>左側剖腹＋瘤胃切開探查</strong>（或右側剖腹）；<strong>保留（guarded）</strong>',
  ex=['講義 {gi:28}：Left-sided exploratory laparotomy and rumenotomy offer the best means of making a definitive diagnosis；超音波可評估腹水、纖維素、膿瘍（{gi:27}）。',
      '講義 {gi:38}：續發於腹膜炎 → poor；<strong>神經損傷 → guarded</strong>；原因不明 → 可能 good（右側剖腹按摩＋促動劑、咖啡 1 lb 灌入瘤胃 2–5 天）。']),
 dict(id='B6', q='這類病最常見的源頭是什麼？怎麼預防？',
  ans='<strong>創傷性網胃腹膜炎（Traumatic reticuloperitonitis, TRP，hardware disease）</strong>；<strong>1 歲以上的女牛、配種年齡的牛與年輕公牛投強力預防性磁鐵</strong>',
  ex=['講義 {gi:25}：網胃膿瘍常在網胃前壁或右壁，直接或間接傷到腹側迷走神經分支 → vagus indigestion；{gi:36}：TRP 與穿孔性皺胃潰瘍的腹膜炎是皺胃阻塞最常見的原因。',
      '講義 {gi:25} Prevention：All breeding age heifers or heifers 1 year of age, as well as young bulls, should receive strong prophylactic magnets。']),
]
caseC = '<h3>題組 C：產前母羊倒臥<span class="lv lv-must">必考</span></h3>\n<p><strong>4 歲母山羊</strong>，懷三胎，預產期前 10 天。最近一週食慾下降，今天倒臥、肌肉顫抖、四肢僵直。飼料以<strong>苜蓿乾草</strong>為主，近期乳羊群泌乳量高。尿酮試紙：陰性。</p>\n'
CC = [
 dict(id='C1', q='要先同時驗哪兩項血液檢查？為什麼？',
  ans='<strong>血鈣</strong>與<strong>血中 β-羥丁酸（BHB）</strong>',
  ex=['講義 {meta:34}：Peri-parturient hypocalcemia often concurrent with pregnancy toxemia — Blood calcium and beta-hydroxybutyrate。多胎妊娠末期吃不夠 → 能量負平衡（酮體）＋鈣攝取不足，兩病共用危險因子，症狀又重疊。']),
 dict(id='C2', q='尿酮試紙陰性，可以排除妊娠毒血症嗎？',
  ans='<strong>不行</strong>',
  ex=['講義 {meta:47}：試紙驗 acetoacetate、acetone，<strong>不驗 BHB</strong>；酮體會揮發 → 偽陰性或低估。確診驗血中 BHB。']),
 dict(id='C3', q='若血鈣低，講義的鈣劑用法（濃度、量、速度、監測、替代途徑）？',
  ans='<strong>20% calcium borogluconate 30–60 mL，IV 5–7 分鐘，監測心律；或 SC</strong>；5 分鐘內應有反應',
  ex=['講義 {meta:35}。Merck 寫 23% 濃度、IV 50–100 mL（文獻補充），作答照講義。']),
 dict(id='C4', q='若同時低血鎂，急救用什麼？這隻羊有哪些低血鎂危險因子？',
  ans='<strong>4–5% 氯化鎂＋20% calcium borogluconate 的溶液 50 mL IV</strong>，之後口服 MgO；危險因子：<strong>苜蓿乾草（高鉀）、高乳量</strong>、成羊動員鎂的能力有限',
  ex=['講義 {meta:36-37}。乳牛青草痙攣（grass tetany）的鉀切點：飼料 K > 3.5% DM（{dairy:16}）；乳牛也要 Mg、Ca 一起 IV，80% 一次治療就恢復（{dairy:18}）。']),
 dict(id='C5', q='羊的產前後低血鈣和乳牛乳熱，時間點有什麼不同？',
  ans='羊：<strong>產前數週到產後 2 週</strong>（發生率 5%）；乳牛：<strong>分娩前 24 小時到產後 72 小時</strong>（發生率約 8%）',
  ex=['講義 {meta:33}；{dairy:14}。羊懷多胎時胎兒骨骼鈣化需求在妊娠末期最高，所以產前就可能發生；乳牛是泌乳一開始突然大量用鈣（補充）。']),
]
case_body = alert('info', '資訊', '比照 2025 期末題組 10–15：給血氣與病史，依序判讀、選輸液、算量。三個題組分別練<strong>代謝性酸中毒</strong>（羔羊）、<strong>代謝性鹼中毒</strong>（乳牛，結合許凱程 GI 講義）和<strong>產前低血鈣</strong>（母羊）。')
case_body += caseA + ''.join(saq(x, '題組') for x in CA)
case_body += caseB + ''.join(saq(x, '題組') for x in CB)
case_body += caseC + ''.join(saq(x, '題組') for x in CC)
SECS.append(('ycase', '血氣與輸液題組', '🧮', '第一部分・余品奐', '三個病例：羔羊代謝性酸中毒、乳牛代謝性鹼中毒、產前母羊倒臥。', case_body))
COVER += [('A1–A7', 'week11', '羔羊下痢酸中毒：判讀、分級、計算、選輸液、FPT'),
          ('B1–B6', 'week09＋week11', '迷走神經性消化不良：L 形、鹼中毒、反常性酸尿、輸液、預後、磁鐵'),
          ('C1–C5', 'week11＋week12', '產前低血鈣、妊娠毒血症、低血鎂、羊 vs 牛')]

# ═══ Part 3 許凱程・英文挖空 ═══════════════════════════════
def fill(id_, t, src, q, ans, ex, ext=None, links=None):
    return dict(id=id_, t=t, src=src, q=q, ans=ans, ex=ex, ext=ext, links=links)

GI = [
 fill('G1', '急性消化不良', 'gi', f'Hypocalcemia is the only biochemical abnormality anticipated with mild ruminal indigestion… These two goals are accomplished by administration of oral laxative-ruminotoric mixtures and {bl(1)} solutions parenterally. An important differential diagnosis is primary {bl(2)}.',
      '① <strong>calcium</strong>　② <strong>ketosis</strong>', ['原句 {gi:7}。單純消化不良唯一預期的生化異常是<strong>低血鈣</strong>，所以注射鈣；食慾、乳量下降的表現和原發性酮症很像，要驗尿或血酮區分。'],
      links=['[[w09:indigestion|week09 急性消化不良]]']),
 fill('G2', '乳酸酸中毒', 'gi', f'Within {bl(1)} hours of ingestion, the easily fermentable concentrate is broken down to lactic acid of both the D and L forms. The L isomer can be utilized rapidly, whereas the {bl(2)} isomer persists… {bl(3)} is the primary organism responsible for this conversion… the rumen pH may decrease to {bl(4)}, at which time microbes other than <em>S. bovis</em> have been destroyed.',
      '① <strong>6</strong>　② <strong>D</strong>　③ <strong><em>Streptococcus bovis</em></strong>　④ <strong>4.5 to 5.0</strong>', ['原句 {gi:10}。105 年期中考「瘤胃過酸的病理機轉」（20%）的答案就是這一段，學長姐版本幾乎照抄。'],
      ext=['別名：toxic indigestion、grain overload、rumen overload、acute carbohydrate engorgement（{gi:10}）。'], links=['[[w09:lactic|week09 乳酸酸中毒]]']),
 fill('G3', '乳酸酸中毒', 'gi', f'Rapid accumulation of lactic acid in the rumen osmotically draws water into the rumen, causing the cow to {bl(1)}. In addition, the chemical or acid rumenitis damages the rumen mucosa, allowing plasma transudation into the rumen and endotoxin and escape of bacteria into the {bl(2)} circulation. Affected cattle … have elevated heart ({bl(3)} beats/min) and respiratory rates (50 to 80 breaths/min).',
      '① <strong>dehydrate</strong>　② <strong>portal</strong>　③ <strong>90 to 120</strong>', ['原句 {gi:11}。滲透壓把水拉進瘤胃＝脫水；細菌經門脈到肝＝肝膿瘍。'], links=['[[w09:lactic|week09 乳酸酸中毒]]']),
 fill('G4', '乳酸酸中毒', 'gi', f'Cattle with lactic acidosis that survive for 24 hours or more often have rumen pH values that increase to {bl(1)} because of the buffering effects of swallowed {bl(2)} and plasma dilution of the rumen contents… Several flushes with {bl(3)} gallons of water are necessary… Affected cattle should not be allowed to engorge on {bl(4)} because their atonic rumens will only distend again.',
      '① <strong>6.5 to 7.0</strong>　② <strong>saliva</strong>　③ <strong>10 to 20</strong>　④ <strong>water</strong>', ['原句 {gi:13}。pH 回到 6.5–7.0 不代表黏膜沒壞（損傷已經決定）。灌洗後給 milk of magnesia 2–4 quarts、活性碳、促動劑，皆經胃管 PO；鈣劑與 IV 輸液支持。'],
      links=['[[w09:lactic|week09 乳酸酸中毒・治療]]']),
 fill('G5', 'SARA', 'gi', f'Subacute ruminal acidosis (SARA) occurs more commonly in {bl(1)} cows… small areas of rumenitis … result in liver abscesses … and caudal vena caval {bl(2)} syndrome. When sampling ruminal pH, practitioners should aim for the nadir; for component-fed herds, this is about {bl(3)} hours postfeeding, whereas in TMR-fed herds … about {bl(4)} hours postfeeding.',
      '① <strong>lactating</strong>　② <strong>thrombosis</strong>　③ <strong>2 to 4</strong>　④ <strong>6 to 8</strong>', ['原句 {gi:14-15}。SARA 牛群還有皺胃病、乳脂下降、蹄葉炎。'], links=['[[w09:sara|week09 SARA]]']),
 fill('G6', '鼓脹', 'gi', f'Frothy bloat results from stable froth of dietary origin that usually is higher in chloroplast membrane fragments and soluble protein. This type of bloat occurs with exposure to succulent {bl(1)} and clovers. This form of bloat is not relieved by a {bl(2)}.',
      '① <strong>legumes</strong>　② <strong>stomach tube</strong>', ['原句 {gi:17}。2022 期中填空「有泡沫稱＿、否則稱＿；用＿區分」的答案：frothy、free-gas、stomach tube。'], links=['[[w09:bloat|week09 鼓脹]]']),
 fill('G7', '鼓脹', 'gi', f'Free-gas bloat occurs secondary to over-ingestion of {bl(1)}… Free-gas bloat results from mechanical, inflammatory, neurologic, or metabolic conditions that interfere with {bl(2)} or affect outflow (e.g., esophageal choke, vagal indigestion, {bl(3)}, listeriosis, or tetanus). Free-gas and sometimes fluid bloat occurs in calves following ruminal drinking of {bl(4)}.',
      '① <strong>grain</strong>　② <strong>eructation</strong>　③ <strong>hypocalcemia</strong>　④ <strong>milk</strong>', ['原句 {gi:18}；105 期中「free-gas bloat 的病因」的標準答案。仔牛喝奶後 30 分鐘內可發生（多為桶餵）。'], links=['[[w09:bloat|week09 鼓脹]]']),
 fill('G8', '鼓脹', 'gi', f'In cases of acute frothy bloat… treatment with {bl(1)} agents such as Therabloat or vegetable oil to break down the froth. Emergency {bl(2)} is the treatment of choice for progressive and severe frothy bloat. Percutaneous rumen {bl(3)} as a treatment for acute bloat of any cause is contraindicated in the dairy cow except in extreme cases.',
      '① <strong>surfactant</strong>　② <strong>rumenotomy</strong>　③ <strong>trocharization</strong>', ['原句 {gi:20}。'], links=['[[w09:bloat|week09 鼓脹・治療]]']),
 fill('G9', 'TRP', 'gi', f'In most cases, the wires range in length from {bl(1)} cm… Such objects are ingested, drop into the rumen, and within {bl(2)} hours are propelled into the {bl(3)}… During the last {bl(4)}, the combined weight and size of the gravid uterus may allow the organ to act like a pendulum.',
      '① <strong>5.0 to 15.0</strong>　② <strong>24 to 48</strong>　③ <strong>reticulum</strong>　④ <strong>trimester</strong>', ['原句 {gi:21}。短於 2.5 cm 的鐵絲、螺帽、墊圈通常不會穿孔。'], links=['[[w09:hardware|week09 TRP]]']),
 fill('G10', 'TRP', 'gi', f'Patients with hardware disease have a {bl(1)}, {bl(2)}, metabolic {bl(3)}… The most helpful ancillary tests are abdominal {bl(4)} and reticular {bl(5)}. Treatment consists of a {bl(6)} administered orally, systemic antibiotics … and stall rest. {bl(7)} pericarditis is perhaps the best-known complication.',
      '① <strong>hypochloremic</strong>　② <strong>hypokalemic</strong>　③ <strong>alkalosis</strong>　④ <strong>ultrasonography</strong>　⑤ <strong>radiography</strong>　⑥ <strong>magnet</strong>　⑦ <strong>Septic</strong>', ['原句 {gi:23-25}。'], links=['[[w09:hardware|week09 TRP]]']),
 fill('G11', '迷走神經性消化不良', 'gi', f'The abdominal distention that develops is classical, with distention in the upper left, lower left, and lower right quadrants ({bl(1)} rumen) as the cow is viewed from the rear. {bl(2)} (heart rate 60 beats/min) appears to be caused by reflex retrograde irritation of the vagus nerve.',
      '① <strong>L-shaped</strong>　② <strong>Bradycardia</strong>', ['原句 {gi:26}。'], links=['[[w09:vagus|week09 迷走神經性消化不良]]']),
 fill('G12', '皺胃潰瘍', 'gi', f'Most clinically detectable abomasal ulcers in dairy cattle occur within the first {bl(1)} weeks of lactation… Cattle with bleeding abomasal ulcers causing major hemorrhage have normal temperatures but show obvious {bl(2)}… Corticosteroids and {bl(3)} are contraindicated… whole blood transfusion ({bl(4)} L) is the only treatment that will stabilize the cow if the blood loss is severe.',
      '① <strong>4 to 6</strong>　② <strong>melena</strong>　③ <strong>NSAIDs</strong>　④ <strong>4 to 6</strong>', ['原句 {gi:32-35}。穿孔性潰瘍的腹腔穿刺：WBC > 5000–6000/µL、蛋白 > 3.0 g/dL（{gi:34}）。'], links=['[[w09:abomasum|week09 皺胃潰瘍]]']),
 fill('G13', '小腸阻塞', 'gi', f'Metabolic alkalosis may be mild in {bl(1)} small intestinal obstruction or severe in {bl(2)} obstruction… It is extremely important to recognize that a cow passing substantial quantities of {bl(3)} does not have a small bowel obstruction… {bl(4)} has been the most common cause of small intestinal obstruction.',
      '① <strong>distal</strong>　② <strong>duodenal</strong>　③ <strong>manure</strong>　④ <strong>Hemorrhagic bowel syndrome</strong>', ['原句 {gi:40-42}。唯一的治療是右側剖腹探查與矯正（{gi:43}）。'], links=['[[w09:si|week09 小腸阻塞]]']),
 fill('G14', '盲腸擴張', 'gi', f'Further distention of the organ leads to rotation of the cecum that tends to occur in a {bl(1)} direction, as viewed from the right side… Rectal examination provides the key to diagnosis because the dilated cecum is easily palpable in the right caudal abdomen… Surgical treatment consists of right flank laparotomy followed by {bl(2)} or typhlectomy. Prognosis is {bl(3)}.',
      '① <strong>clockwise</strong>　② <strong>typhlotomy</strong>　③ <strong>good</strong>', ['原句 {gi:44}、{gi:46}、{gi:48}。'], links=['[[w09:cecum|week09 盲腸擴張]]']),
]
LO = [
 fill('L1', '倒牛', 'loco', f'Metabolic disease, and specifically a non-responsive {bl(1)} or hypocalcemia, is the major cause of the downer cow syndrome. Lying on hard concrete … for as little as {bl(2)} hours can cause permanent nerve damage in the hind leg… CK values exceeding {bl(3)} IU/L or AST levels exceeding {bl(4)} IU/L carry an extremely poor prognosis.',
      '① <strong>milk fever</strong>　② <strong>6</strong>　③ <strong>100,000</strong>　④ <strong>10,000</strong>', ['原句 {loco:2-3}。參考值 CK 77–265、AST 53–162，切點高了好幾百倍。'], links=['[[w10:downer|week10 倒牛]]']),
 fill('L2', '倒牛', 'loco', f'These cattle may have elevated serum {bl(1)} in the acute phase as a result of muscle cell breakdown and are at risk for {bl(2)} nephrosis. Metabolic {bl(3)} may be present because of profound lactic acid release from muscle cells and/or poor perfusion.',
      '① <strong>potassium</strong>　② <strong>myoglobin</strong>　③ <strong>acidosis</strong>', ['原句 {loco:3}；Frank myoglobinuria 表示可能已腎病變，預後更差（{loco:4}）。'], links=['[[w10:downer|week10 倒牛]]']),
 fill('L3', '髖關節脫臼', 'loco', f'{bl(1)} can occasionally be detected on circumrotation of the femur… Caudo-ventral dislocation … may also occur, when damage may be caused to the {bl(2)} nerve. Manipulative or surgical reduction within {bl(3)} hours has a good prognosis.',
      '① <strong>Crepitus</strong>　② <strong>obturator</strong>　③ <strong>24</strong>', ['原句 {loco:6}。整復後裝 Ehmer sling（{loco:8}）。', 'obturator（ob‧tu‧ra‧tor）＝ob-（擋住）＋tur（塞）＝「塞住的閉孔」。畫面記法：生小牛時胎兒把產道<strong>堵住</strong>（obturate）→ 壓到骨盆內側的閉孔神經 → 內收肌沒力、後腿往外劈。「<strong>生產堵住，壓到閉孔，腿往外劈</strong>」。'], links=['[[w10:hip|week10 髖關節脫臼]]']),
 fill('L4', '神經麻痺', 'loco', f'Obturator paralysis ({bl(1)} nerve roots)；Sciatic paralysis (L6, S1–2)；Peroneal paralysis (L6, S1, S2)；Radial paralysis ({bl(2)} nerve roots)；Femoral paralysis ({bl(3)} nerve roots)',
      '① <strong>L5–L6</strong>　② <strong>C7–8, T1</strong>　③ <strong>L4-5-6</strong>', ['原句 {loco:29}。'], links=['[[w10:nerve|week10 周邊神經麻痺]]']),
 fill('L5', '神經麻痺', 'loco', f'Obturator: Dystocia from fetal {bl(1)} may produce unilateral or bilateral nerve paralysis, with subsequent limb {bl(2)}… The limbs are restrained from "spreading" &gt; {bl(3)} ft (1 m) apart. Sciatic: Feto-pelvic disproportion produces pressure {bl(4)} on sciatic nerve, rarely secondary to injection abscess.',
      '① <strong>oversize</strong>　② <strong>abduction</strong>　③ <strong>3</strong>　④ <strong>ischemia</strong>', ['原句 {loco:31-32}。', '畫面記法：生小牛時胎兒把產道<strong>堵住</strong>（obturate）→ 壓到骨盆內側的閉孔神經 → 內收肌沒力、後腿往外劈。「<strong>生產堵住，壓到閉孔，腿往外劈</strong>」。'], links=['[[w10:nerve|week10 周邊神經麻痺]]']),
 fill('L6', '神經麻痺', 'loco', f'Peroneal paralysis is a common postpartum injury. Pressure ischemia over lateral {bl(1)} region (lateral femoral condyle) is the cause. The stance resulted from paralysis of the hock {bl(2)} and digital {bl(3)}. Radial nerve paralysis is seen primarily in adult cattle after prolonged lateral recumbency, due to pressure ischemia over the lateral aspect of the {bl(4)}. In femoral paralysis, paralysis of the {bl(5)} muscles … a lateral patellar luxation may develop.',
      '① <strong>stifle</strong>　② <strong>flexors</strong>　③ <strong>extensors</strong>　④ <strong>humerus</strong>　⑤ <strong>quadriceps</strong>', ['原句 {loco:33-35}。腓神經麻痺：knuckling 嚴重到球節背側磨傷。'], links=['[[w10:nerve|week10 周邊神經麻痺]]']),
 fill('L7', '骨折', 'loco', f'Bone fractures … are most common in those &lt; {bl(1)} yr old… Fractures of major long bones in adult cattle usually are {bl(2)}. The {bl(3)} may fracture when cattle are hurried through narrow doorways… If the medial digit is involved (distal phalanx fracture), the animal may seek relief from the pain by {bl(4)} its legs.',
      '① <strong>1</strong>　② <strong>not treated</strong>　③ <strong>tuber coxae</strong>　④ <strong>crossing</strong>', ['原句 {loco:36}。'], links=['[[w10:fracture|week10 骨折]]']),
]
DA = [
 fill('D1', '乳房炎', 'dairy', f'Mastitis comes in two flavors: contagious and environmental. Contagious agents spread from cow to cow primarily during {bl(1)}… Environmental agents infect cows mostly through contaminated {bl(2)}. There are two risk periods when the teat is more likely to be invaded: just after {bl(3)} and before {bl(4)}.',
      '① <strong>milking</strong>　② <strong>bedding</strong>　③ <strong>dryoff</strong>　④ <strong>freshening</strong>', ['原句 {dairy:4}。'], links=['[[w12:mastitis|week12 乳房炎]]']),
 fill('D2', '乳房炎', 'dairy', '把下列 10 種病原分成 Contagious（C）或 Environmental（E）：<em>Streptococcus agalactiae</em>、<em>Staphylococcus aureus</em>、<em>Corynebacterium bovis</em>、<em>Mycoplasma</em> spp.、<em>Escherichia coli</em>、<em>Klebsiella pneumoniae</em>、<em>Streptococcus dysgalactiae</em>、<em>Streptococcus uberis</em>、<em>Pseudomonas</em>、<em>Proteus</em>',
      'C：<em>S. agalactiae</em>、<em>S. aureus</em>、<em>C. bovis</em>、<em>Mycoplasma</em>；E：<em>E. coli</em>、<em>Klebsiella</em>、<em>S. dysgalactiae</em>、<em>S. uberis</em>、<em>Pseudomonas</em>、<em>Proteus</em>（另有 <em>S. bovis</em>）', ['原表 {dairy:5}。2022 期中考過同一題。<em>S. dysgalactiae</em> 以前的投影片放在 C，今年講義放在 <strong>E</strong>，照今年講義。'], links=['[[w12:mastitis|week12 乳房炎]]']),
 fill('D3', '跛行', 'dairy', f'{bl(1)}% or more of lameness in dairy cattle involves the foot. For anatomical reasons, it most commonly involves the feet of the pelvic limbs, particularly the {bl(2)} claw… Most dairy cows benefit from hoof trimming {bl(3)} times per year… Laminitis is a sequel to bloat and indigestion when the {bl(4)}-to-concentrate ratio is too low.',
      '① <strong>90</strong>　② <strong>lateral</strong>　③ <strong>1–2</strong>　④ <strong>forage</strong>', ['原句 {dairy:7-8}。'], links=['[[w12:lameness|week12 跛行]]']),
 fill('D4', '繁殖', 'dairy', f'Emaciated cows have breeding problems due to prolonged time interval before resuming normal heat cycles ({bl(1)} days post-calving). Lactating cows, at peak production, should not drop below BCS {bl(2)}. They should be dried off at {bl(3)}, and maintained at this throughout the dry period. Obese cows have more problems post-calving due to retained placentas, metritis, and cystic {bl(4)}.',
      '① <strong>30–40</strong>　② <strong>2.5</strong>　③ <strong>3.5</strong>　④ <strong>ovaries</strong>', ['原句 {dairy:10}。太胖或太瘦繁殖效率降一半。'], links=['[[w12:fertility|week12 繁殖障礙]]']),
 fill('D5', '代謝疾病', 'dairy', f'Ketosis is associated with enhanced ketone bodies (i.e. {bl(1)}) in the blood; Fatty liver is associated with enhanced {bl(2)} and their accumulation in the liver; Acidosis is associated with increased production of organic acids … in the rumen and low rumen pH; Milk fever is associated with decreased blood {bl(3)}.',
      '① <strong>beta-hydroxybutyric acid（BHBA）</strong>　② <strong>nonesterified fatty acids（NEFA）</strong>　③ <strong>calcium</strong>', ['原句 {dairy:13}。'], links=['[[w12:metabolic|week12 代謝疾病]]']),
 fill('D6', '乳熱', 'dairy', f'Typically signs are seen between {bl(1)} hours before and {bl(2)} hours after calving. A typical annual incidence of milk fever … is around {bl(3)}%… Keep pre-calving {bl(4)} levels low… Feeding an {bl(5)} salt supplement reduces the risk of hypocalcemia.',
      '① <strong>24</strong>　② <strong>72</strong>　③ <strong>8</strong>　④ <strong>potassium</strong>　⑤ <strong>anionic</strong>', ['原句 {dairy:14-15}。乳熱會引發難產、子宮脫、胎衣滯留、子宮感染。'], links=['[[w12:milkfever|week12 乳熱]]', '[[w01b:dcad|week01 DCAD]]']),
 fill('D7', '青草痙攣', 'dairy', f'Complex form – {bl(1)} is the most important factor which interferes with magnesium absorption from the rumen… The absorption of magnesium is reduced by a high potassium intake (more than {bl(2)}% dry matter)… Magnesium needs to be given {bl(3)}. It is helpful to give {bl(4)} along with magnesium… {bl(5)}% of treated cattle recover with one treatment.',
      '① <strong>potassium</strong>　② <strong>3.5</strong>　③ <strong>intravenously</strong>　④ <strong>calcium</strong>　⑤ <strong>80</strong>', ['原句 {dairy:16-18}。'], links=['[[w12:tetany|week12 青草痙攣]]']),
 fill('D8', 'NEB 與酮症', 'dairy', f'In ruminants … the main source of glucose is gluconeogenesis of volatile fatty acids, primarily {bl(1)}… If there is not enough propionate available, the excess acetate builds up in the liver, then acetate molecules combine to make acetone, acetoacetate, and {bl(2)}… In a typical herd ketosis affects about {bl(3)}% of all early post-partum cows… An increase in {bl(4)} acid would be undesirable since this acid is a potential source of ketone bodies.',
      '① <strong>propionate</strong>　② <strong>beta-hydroxybutyrate（BHB）</strong>　③ <strong>15</strong>　④ <strong>butyric</strong>', ['原句 {dairy:20}、{dairy:26}。'], links=['[[w12:neb|week12 NEB]]', '[[w12:ketosis|week12 酮症]]']),
 fill('D9', '脂肪肝', 'dairy', f'Fatty liver disease is initiated by the ratio of {bl(1)}:insulin being high at calving… In the liver, the NEFA are either used for energy production or synthesized into triacylglycerols (TAG). The TAG then are … released into blood in the form of {bl(2)}… A liver {bl(3)} is the definitive diagnosis for fatty liver.',
      '① <strong>growth hormone</strong>　② <strong>VLDL</strong>（very low density lipoproteins）　③ <strong>biopsy</strong>', ['原句 {dairy:23}、{dairy:27-28}。'], links=['[[w12:neb|week12 NEB]]']),
 fill('D10', '瘤胃酸中毒', 'dairy', f'The optimal ruminal pH should range between {bl(1)}. Acute acidosis is characterized by a significant decrease in ruminal pH (≤ {bl(2)})… Bulk fat test is not accurate… Therefore, {bl(3)} milk fat testing is recommended. In fact, the best diagnostic test for subclinical acidosis is measurement of {bl(4)}.',
      '① <strong>6.0 and 6.4</strong>　② <strong>5.0</strong>　③ <strong>individual</strong>　④ <strong>ruminal pH</strong>', ['原句 {dairy:29-30}；2022 期中考過 ① ②。預防：增加粗料比例、減少澱粉。'], links=['[[w12:acidosis|week12 瘤胃酸中毒]]']),
 fill('D11', '皺胃移位', 'dairy', f'LDA generally happens in the first {bl(1)} weeks of lactation… milk production is down (typically, by {bl(2)}%). This results in the classical "off feed and down on milk" complaint… Genetic predisposition: {bl(3)} cows.',
      '① <strong>6</strong>　② <strong>30–50</strong>　③ <strong>deep-bodied</strong>', ['原句 {dairy:32-33}。病因：皺胃蠕動降低（低血鈣、乳房炎／子宮炎內毒素、瘤胃不滿、高精料低粗料 → VFA 與氣體多）。'], links=['[[w12:da|week12 皺胃移位]]']),
 fill('D12', '胎衣滯留', 'dairy', f'Placentas should be sloughed {bl(1)} hours after birth. With proper management it can be maintained at &lt; {bl(2)}%… Retained placentas may occur due to womb infections, {bl(3)} (a big one), hypocalcemia, heat stress, or dystocia, after chemical induction of parturition (esp. with {bl(4)}).',
      '① <strong>8–12</strong>　② <strong>10</strong>　③ <strong>twinning</strong>　④ <strong>corticosteroids</strong>', ['原句 {dairy:34-35}。預防：乾乳期 45–60 天均衡飼料、每天運動、乾淨的產房。'], links=['[[w12:rp|week12 胎衣滯留]]']),
 fill('D13', 'VFA', 'dairy', f'Acetate: mostly from {bl(1)}, important for milk {bl(2)} synthesis. Propionate: mostly from {bl(3)}, important to produce glucose. Butyrate: mostly derived from acetate, important in {bl(4)} usage as an energy source.',
      '① <strong>cellulose</strong>　② <strong>fat</strong>　③ <strong>starch</strong>　④ <strong>ketones</strong>', ['原圖 {dairy:42}（Wheel Theory）。木桶理論：最短的那片木板（例如蛋白質）限制產量（{dairy:39-40}）。'], links=['[[w12:theory|week12 木桶與齒輪理論]]']),
]
RE = [
 fill('R1', 'Freemartin', 'repro', f'The development of the infertility is a result of the fusion of the {bl(1)} portion of the placenta, which occurs around day {bl(2)} of gestation. In cattle, over {bl(3)}% of twin calves have fused placentae… Freemartin Holstein calves of up to one month-old present a vagina {bl(4)} cm long, while in normal females it is {bl(5)} cm long.',
      '① <strong>chorioallantois</strong>　② <strong>28 to 30</strong>　③ <strong>90</strong>　④ <strong>5–8</strong>　⑤ <strong>13–15</strong>', ['原句 {repro:3}、{repro:5}。2025 期末考的是同一段的下一張（{repro:4}：day 45、wolffian）。'], links=['[[w13:freemartin|week13 Freemartin]]']),
 fill('R2', '卵巢囊腫', 'repro', f'Cystic ovary disease (COD) is commonly considered to be associated with {bl(1)} energy balance and stress factors in dairy cows that are high milk producers. Follicular cyst: … failure of {bl(2)} feedback of follicular estrogen on the hypothalamus … to release sufficient GnRH during estrus to trigger an {bl(3)} surge. Luteal cyst: The release of LH … sufficient to initiate {bl(4)} of follicles but inadequate to cause {bl(5)}.',
      '① <strong>negative</strong>　② <strong>positive</strong>　③ <strong>LH</strong>　④ <strong>luteinization</strong>　⑤ <strong>ovulation</strong>', ['原句 {repro:6}。'], links=['[[w13:cyst|week13 卵巢囊腫]]']),
 fill('R3', '卵巢囊腫', 'repro', f'Follicular cysts frequently are {bl(1)} and varying in size from 25 mm to 50–60 mm… Behavioral aberrations range from frequent, intermittent estrus … to {bl(2)} behavior… Luteal COD is defined as … a fluid-filled ovarian structure &gt; {bl(3)} mm diameter persisting &gt; {bl(4)} days in the absence of a CL and with a wall diameter &gt; {bl(5)} mm; {bl(6)} behavior.',
      '① <strong>multiple</strong>　② <strong>bull-like</strong>　③ <strong>25</strong>　④ <strong>7</strong>　⑤ <strong>3</strong>　⑥ <strong>anestrous</strong>', ['原句 {repro:7-8}。慢性濾泡囊腫還有尾根抬高（骨盆韌帶鬆弛）。'], links=['[[w13:cyst|week13 卵巢囊腫]]']),
 fill('R4', '卵巢囊腫', 'repro', f'Follicular cyst: Hormone therapy — {bl(1)}; GnRH may be effective at {bl(2)} mcg and less antigenic than hCG; ovulation synchronization protocols (combine GnRH and PGF2α); manual rupture. Luteal cyst: the treatment of choice is luteolytic doses of {bl(3)}.',
      '① <strong>human chorionic gonadotropin（hCG）</strong>　② <strong>100</strong>　③ <strong>PGF2α</strong>', ['原句 {repro:9}。季昭華是非題「濾泡囊腫可以 PGF2α 治療」答案是錯（見期中考古），同一個觀念。途徑講義未寫（補充：GnRH、PGF2α 一般 IM）。'], links=['[[w13:cyst|week13 卵巢囊腫・治療]]']),
 fill('R5', '難產與產後', 'repro', f'Most dystocia: {bl(1)} 2-yr-old heifers… The postpartum diseases of greatest interest are milk fever, ketosis, displaced abomasum, retained placenta, uterine infections, and {bl(2)}. Sensor technology to detect metabolic diseases: {bl(3)}, temperature sensors, body weight, milk analysis, real-time location.',
      '① <strong>primiparous</strong>　② <strong>lameness</strong>　③ <strong>Accelerometers</strong>', ['原句 {repro:10}、{repro:13}、{repro:15}。'], links=['[[w13:dystocia|week13 難產]]', '[[w13:postpartum|week13 產後併發症]]']),
 fill('R6', '脫出', 'repro', f'Uterine prolapse: Uterine atony is frequently associated with {bl(1)} in multiparous dairy cattle. Prolapse usually occurs within hours of calving and almost always within {bl(2)} hours of calving. Vaginal prolapse: In dairy cattle, vaginal prolapse occurs primarily in {bl(3)} cows that are {bl(4)}.',
      '① <strong>hypocalcemia</strong>　② <strong>24</strong>　③ <strong>dry</strong>　④ <strong>overconditioned</strong>', ['原句 {repro:16-17}。子宮脫＝產後、經產牛；陰道脫＝產前、乾乳牛。'], links=['[[w13:prolapse|week13 子宮脫與陰道脫]]']),
 fill('R7', '流產', 'repro', f'Despite careful investigation, the cause of abortion is found in less than {bl(1)}% of all cases. Mummified fetus: {bl(2)} remains tightly closed in this condition and the fetus will be sterile. {bl(3)} and {bl(4)} are two common causes of mummification.',
      '① <strong>25</strong>　② <strong>Cervix</strong>　③ <strong>BVD</strong>　④ <strong><em>Neospora</em></strong>', ['原句 {repro:18}、{repro:20}。流產原因的病原清單也在 {repro:18}：<em>Brucella abortus</em>、<em>Leptospira hardjo</em>、vibriosis、<em>Chlamydia</em>、<em>Listeria</em>；IBR、BVD、藍舌；<em>Neospora</em>、<em>Toxoplasma</em>；<em>Aspergillus</em>。'], links=['[[w13:abortion|week13 流產與木乃伊胎]]']),
]
for grp, data, sid, name, icon, desc in [
        ('GI', GI, 'xgi', '挖空：非傳染性腸胃道', '🌾', '〈Noninfectious Diseases of the GI Tract〉：2025 期末沒考，今年機率高（推測）。'),
        ('LO', LO, 'xlo', '挖空：運動器疾病', '🦵', '〈Locomotor disorders〉：2025 考過的（腔室、脫臼方向、三條神經）不重出，改考同頁的其他句子。'),
        ('DA', DA, 'xda', '挖空：乳牛疾病', '🐄', '〈Diseases of Dairy Cattle〉：Big 4、代謝疾病清單 2025 考過，這裡出其他段落。'),
        ('RE', RE, 'xre', '挖空：雌性生殖道', '🧬', '〈Reproductive Diseases of Cattle〉：Freemartin 之外的段落。')]:
    body = alert('info', '資訊', '比照 2025 期末許凱程 1–6 題：講義原句挖空，答案寫英文。每題答案附講義頁碼，點開對照原句。') if grp == 'GI' else ''
    body += ''.join(saq(x, '英文填空') for x in data)
    SECS.append((sid, name, icon, '第二部分・許凱程', desc, body))
    wk = {'GI': 'week09', 'LO': 'week10', 'DA': 'week12', 'RE': 'week13'}[grp]
    COVER += [(x['id'], wk, x['t']) for x in data]

# ═══ Part 4 簡答 ═══════════════════════════════════════════
S = [
 dict(id='S1', q='（2023 期中改成圖挖空）依講義〈NEB biochemistry〉的圖，填入 ①–⑦：<br>脂肪組織 → 血液中的 <span class="blank">①</span> → 肝臟：<span class="blank">①</span> → <span class="blank">②</span> → 進入 Krebs 循環產生 <span class="blank">③</span>；<span class="blank">②</span> 過多（缺丙酸）→ <span class="blank">④</span>（以 BHB 為主）釋入血液、供肌肉等利用；<span class="blank">①</span> 也可合成 <span class="blank">⑤</span>，以 <span class="blank">⑥</span> 送出，到乳房變成 <span class="blank">⑦</span>；送不出去就堆在肝臟＝脂肪肝。',
  ans='① <strong>NEFAs</strong>　② <strong>acetyl-CoA</strong>　③ <strong>glucose</strong>　④ <strong>ketones</strong>　⑤ <strong>triglycerides</strong>　⑥ <strong>VLDL</strong>　⑦ <strong>milk fat</strong>',
  ex=['講義 {dairy:22} 的 Figure 1（下圖）；文字在 {dairy:20-23}。NEFA 是 105、108、2021、2022、2023 年年考的題目。'],
  afig=fig('img/week12_乳牛疾病/dairy_p022.jpg', 'NEFA 進入肝臟後的去向（Figure 1）', '來源：課程講義〈Diseases of Dairy Cattle〉p.22'),
  links=['[[w12:neb|week12 NEB → NEFA]]']),
 dict(id='S2', q='比較泡沫性鼓脹（frothy bloat）與游離氣體性鼓脹（free-gas bloat）：原因、插胃管的反應、治療。',
  ans='見下表',
  ex=[table(['', 'Frothy', 'Free-gas'], [
      ['原因', '多汁豆科青草、苜蓿、三葉草（穩定泡沫：葉綠體膜碎片、可溶性蛋白）', '穀物過食；噯氣障礙：食道阻塞、迷走神經性消化不良、低血鈣、李斯特菌症、破傷風；仔牛奶進瘤胃'],
      ['插胃管', '<strong>不能</strong>緩解（但有助診斷、可灌藥）', '<strong>能立即放氣</strong>＝確診 free-gas'],
      ['治療', '界面活性劑（Therabloat、植物油）經胃管；嚴重進行性 → <strong>緊急瘤胃切開</strong>', '胃管放氣＋注射鈣、瀉劑、制酸劑、促動劑；處理原因'],
      ['共同', '套管針穿刺（trocharization）原則上禁忌，除非極端緊急', '同左'],
  ]) + '<p class="quiz-explain">講義 {gi:16-20}。</p>'],
  links=['[[w09:bloat|week09 鼓脹]]']),
 dict(id='S3', q='乳牛盲腸擴張（cecal dilatation），哪些條件適合內科治療？哪些需要手術？',
  ans='內科：<strong>心跳正常、還有糞便與食慾、輕微或沒有脫水、輕中度腹脹且直腸可摸到盲腸尖、可能低血鈣（好治）</strong>；手術：<strong>心跳上升、幾乎沒有糞便與食慾、可見脫水、中重度腹脹且盲腸與近端結腸很脹、疝痛</strong>',
  ex=['講義 {gi:47-48}：五項對五項，剛好相反。手術＝右腰旁窩剖腹＋盲腸切開或切除，預後好。內科＝每天瀉劑促動劑、鈣、處理併發的酮症、子宮炎、乳房炎。'],
  links=['[[w09:cecum|week09 盲腸擴張]]']),
 dict(id='S4', q='比較濾泡囊腫（follicular cyst）與黃體囊腫（luteal cyst）：機轉、數量與大小、壁厚、行為、治療。',
  ans='見下表',
  ex=[table(['', '濾泡囊腫', '黃體囊腫'], [
      ['機轉', '雌激素正回饋失敗 → GnRH 不足 → <strong>沒有 LH 高峰</strong>、不排卵', 'LH 足以黃體化、<strong>不足以排卵</strong>'],
      ['數量與大小', '常<strong>多個</strong>，25 到 50–60 mm', '> 25 mm、持續 > 7 天、沒有黃體'],
      ['壁', '薄', '<strong>> 3 mm</strong>'],
      ['行為', '頻繁發情 → <strong>慕雄狂（bull-like）</strong>、尾根抬高', '<strong>不發情（anestrous）</strong>'],
      ['治療', 'hCG、<strong>GnRH 100 mcg</strong>、同步化程式（GnRH＋PGF2α）、手捏破', '<strong>PGF2α</strong>（溶黃體劑量）、手捏破'],
  ]) + '<p class="quiz-explain">講義 {repro:6-9}；超音波可協助區分（{repro:8}）。</p>'],
  links=['[[w13:cyst|week13 卵巢囊腫]]']),
 dict(id='S5', q='乳熱（低血鈣）為什麼會讓乳牛更容易發生難產、子宮脫、胎衣滯留、子宮炎與皺胃左方移位？請用一條因果鏈說明。',
  ans='鈣是肌肉收縮必需 → 低血鈣使<strong>子宮與腹部、骨盆肌肉無力</strong>（難產、子宮無力 → 子宮脫、胎衣排不出 → 子宮炎）、<strong>皺胃與前胃蠕動降低</strong>（皺胃充氣 → LDA）；加上吃得少、免疫下降',
  ex=['講義 {dairy:15}：Milk fever predisposes cattle to slow or difficult calving (due to muscle weakness in uterus and abdominal/pelvic muscles), uterine prolapse, retained placenta, and infections of the uterus。',
      '講義 {repro:16}：Uterine atony is frequently associated with hypocalcemia；{dairy:33}：abomasal hypomotility — hypocalcemia。',
      '這也是〈Reproductive Diseases〉講義產後併發症關係圖的核心（{repro:14}，見 week13）。'],
  links=['[[w12:milkfever|week12 乳熱]]', '[[w13:postpartum|week13 產後併發症]]']),
 dict(id='S6', q='一頭倒牛已經補過鈣仍站不起來。請寫出：(1) 這叫什麼？(2) 判斷預後要驗哪兩個酵素、切點多少？(3) 躺太久會引發哪些續發問題？',
  ans='(1) <strong>Downer cow</strong>；(2) <strong>CK > 100,000 IU/L</strong> 或 <strong>AST > 10,000 IU/L</strong> 預後極差；(3) <strong>腔室症候群</strong>（下方後肢缺血）、<strong>周邊神經損傷</strong>（硬地 6 小時）、掙扎造成<strong>髖關節脫臼、肌肉斷裂、股骨骨折</strong>；高血鉀、<strong>肌紅素腎病</strong>、代謝性酸中毒',
  ex=['講義 {loco:2-5}。'],
  links=['[[w10:downer|week10 倒牛]]', '[[w10:compartment|week10 腔室症候群]]']),
]
s_body = alert('info', '資訊', '許凱程老師以前期中出過機轉、比較題（20% 一題）。這幾題把五份講義裡最適合出成簡答的段落各出一題。') + ''.join(saq(x, '簡答') for x in S)
SECS.append(('saq', '簡答與比較', '✍️', '第三部分・整合', '', s_body))
COVER += [('S1', 'week12', 'NEFA 圖挖空'), ('S2', 'week09', 'frothy vs free-gas'), ('S3', 'week09', '盲腸擴張內科 vs 手術'),
          ('S4', 'week13', '濾泡 vs 黃體囊腫'), ('S5', 'week12＋week13', '低血鈣的連鎖併發症'), ('S6', 'week10', '倒牛預後與續發')]

# ── 題號對照 ───────────────────────────────────────────────
cnt = {}
for _, wk, _ in COVER:
    for w in wk.split('＋'):
        cnt[w] = cnt.get(w, 0) + 1
mp = table(['講義', '題數（含題組小題）', '筆記'], [
    ['week09 非傳染性腸胃道（許凱程）', str(cnt.get('week09', 0)), '[[w09:abstract|week09]]'],
    ['week10 運動器（許凱程）', str(cnt.get('week10', 0)), '[[w10:abstract|week10]]'],
    ['week11 小反芻獸代謝（余品奐）', str(cnt.get('week11', 0)), '[[w11:abstract|week11]]'],
    ['week12 乳牛疾病（許凱程）', str(cnt.get('week12', 0)), '[[w12:abstract|week12]]'],
    ['week13 雌性生殖道（許凱程）', str(cnt.get('week13', 0)), '[[w13:abstract|week13]]'],
])
mp += table(['題號', '講義', '主題'], [[f'<a href="#q-{i}">{i}</a>' if '–' not in i else i, w, t] for i, w, t in COVER], small=True)
SECS.append(('map', '題號與講義對照', '🗺️', '總整理', '每題考哪份講義、哪個主題；沒有被出到的段落代表不是重點或已在期末考古出過。', mp))

# ── 怎麼用這頁（放最前面） ──────────────────────────────────
nq = len(YM) + len(CA) + len(CB) + len(CC) + len(GI) + len(LO) + len(DA) + len(RE) + len(S)
ab = f'''
<div class="overview">
  <div class="overview__title">期末模擬考</div>
  <dl>
    <dt>怎麼出的</dt>
    <dd>依 [[kg:abstract|2025 期末考古]] 的兩種出題方式，把五份期末講義（week09–13）<strong>重要的地方都出過一遍</strong>，不限題數，共 {nq} 題（題組算小題）：
    <ol>
      <li><strong>余品奐式</strong>：「何者錯誤」單選 {len(YM)} 題 ＋ 三個血氣與輸液題組（羔羊酸中毒、乳牛鹼中毒、產前母羊）。</li>
      <li><strong>許凱程式</strong>：英文講義原句挖空，四份講義共 {len(GI) + len(LO) + len(DA) + len(RE)} 題。2025 已經考過的句子不重出，改出同一份講義的其他重點句。</li>
      <li><strong>簡答與比較</strong> {len(S)} 題：NEFA 圖、兩種鼓脹、盲腸擴張、兩種囊腫、低血鈣連鎖、倒牛。</li>
    </ol></dd>
    <dt>怎麼用</dt>
    <dd>先遮住答案自己寫，再點開核對。每題答案附<strong>講義頁碼</strong>（點開在右側看原文）和筆記連結；選擇題每個選項都寫了理由。填空題的英文句子全部取自講義原文；題組的病例數字是自擬的。</dd>
    <dt>還沒做考古？</dt>
    <dd>先做 [[kg:yumcq|期末考古]]（2025 真題＋詳解），再做這份。國考題在 [[gk:overview|期末國考複習]]。</dd>
  </dl>
</div>
{alert('warn', '注意', '模擬考是依考古風格自擬的練習題，<strong>不是考古題，也不代表今年會考</strong>。講義沒寫、屬於補充或推測的地方，答案中都有標明。')}
'''
SECS.insert(0, ('abstract', '怎麼用這頁', '⭐', '總覽', '', ab))

assemble(SUB / '期末模擬考.html', '反芻動物疾病學：期末模擬考', '期末模擬考',
         '反芻動物疾病學期末模擬考 Mock Final',
         f'依 2025 期末考古的出題方式自擬：余品奐式「何者錯誤」單選與血氣題組、許凱程式英文講義挖空、簡答比較；五份期末講義重點各出一遍，共 {nq} 題，每題附答案、理由、講義頁碼',
         [('科目', '反芻動物疾病學（大四上・期末模擬考）'),
          ('資料來源', '本學期期末五份講義（許凱程四份、余品奐一份）；出題方式參考 2025 期末考古'),
          ('最後更新', TODAY), ('整理狀態', '自擬模擬題＋詳解')], SECS)
