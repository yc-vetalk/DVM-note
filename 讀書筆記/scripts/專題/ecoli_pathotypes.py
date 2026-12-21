"""產生 DVM-note/國考/專題/大腸桿菌致病型.html（跨科專題）。
用法（repo 根目錄）：python3 讀書筆記/scripts/專題/ecoli_pathotypes.py
內容來源：豬病學 week06（ec-neo／ec-pwd／ec-other）、反芻 week03（gi）、禽病學 week29（etiology／systemic）、
國考題庫（獸醫傳染病學）；標「補充」＝講義沒寫、依教科書補充。模板沿用 專題/瘤胃蛋白質與氮代謝.html。"""
import re, os

D = 'DVM-note/'
OUT = D + '國考/專題/大腸桿菌致病型.html'
PIG, CALF, POU = '../../大四上/豬病學/week06_細菌性疾病I.html', '../../大四上/反芻動物疾病學/week03_仔牛疾病.html', '../../大四上/禽病學/week29_大腸桿菌症.html'


def L(url, sec, text):
    return f'<a href="{url}#section-{sec}">{text}</a>'


SUP = '<span class="tag">補充</span>'


def table(head, rows, style=''):
    th = ''.join(f'<th>{h}</th>' for h in head)
    tr = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows)
    return f'<div class="table-wrap"><table{style}><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'


def q(n, src, text, opts, ans, why, lk=''):
    lis = ''.join(f'<li>({k}) {v}</li>' for k, v in opts)
    ex = ''.join(f'<p class="quiz-explain">{w}</p>' for w in why)
    return (f'<div class="quiz-item"><div class="quiz-q"><strong>{n}</strong>　（國考 {src}）{text}</div>'
            f'<ul class="quiz-options">{lis}</ul><details class="quiz-reveal"><summary></summary>'
            f'<div class="quiz-answer correct">答案：({ans})</div>{ex}{lk}</details></div>')


SECS = []

# ── 1 ───────────────────────────────────────────────────────
SECS.append(('two', '兩套分法', '先分清楚：大腸桿菌有「兩套」分類', f'''
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li>大腸桿菌（<em>Escherichia coli</em>）是腸內細菌科的<strong>正常腸道菌</strong>，絕大部分無害，只有少數是病原。「有很多種」是因為有兩套完全不同的分法。</li>
<li><strong>血清型（serotype）</strong>：看<strong>表面抗原</strong>——O（菌體）、K（莢膜）、H（鞭毛）、F（線毛），例如 O157:H7、O78:K80。這是「它是哪一株」。</li>
<li><strong>致病型（pathotype）</strong>：看<strong>怎麼致病</strong>（用什麼黏附、有沒有毒素、侵不侵入、在不在腸道）：<strong>ETEC、EPEC（豬稱 AEEC）、STEC（豬稱 EDEC）</strong>……。臨床與國考問的「這型會怎麼拉」是這一套。</li>
<li>同一種血清型可以有不同致病因子，所以<strong>臨床上以致病型為主、血清型為輔</strong>。</li>
<li>各型對<strong>腸道的傷害方式</strong>確實不同（見第 3 節）：ETEC 不破壞黏膜、靠毒素；EPEC 抹除微絨毛；STEC 毒素進血液傷血管；ExPEC 根本不在腸道。</li>
</ol></div>
<h3>兩套分法對照</h3>
{table(['', '血清型（serotype）', '致病型（pathotype／pathovar）'], [
    ['依據', '表面抗原 <strong>O、K、H、F</strong>', '<strong>致病因子與致病方式</strong>（黏附、毒素、侵入、腸外）'],
    ['O／K／H／F 各是什麼', '<strong>O＝菌體（somatic）</strong>、<strong>K＝莢膜</strong>、<strong>H＝鞭毛</strong>、<strong>F＝線毛（fimbriae）</strong>；多數分型只測 O 與 H（國考 113-2 #8：H ＝ 鞭毛抗原）', '—'],
    ['例子', 'O157:H7；禽 APEC 常見 O1、O2、O35、O78', 'ETEC、EPEC／AEEC、STEC／EDEC、ExPEC（APEC、UPEC）'],
    ['用來回答', '「這是哪一株？疫苗同不同源？」（禽大腸桿菌苗限同血清群，{p}）', '「它怎麼致病？下痢長什麼樣？打哪個器官？」'],
]).replace('{p}', L(POU, 'etiology', '禽病學第 29 份'))}
<div class="alert alert-info"><div class="alert-label">資訊</div><p>同一個英文縮寫在不同動物名稱不同：豬講義的 <strong>AEEC</strong>（attaching and effacing <em>E. coli</em>）就是人類的 <strong>EPEC</strong>；豬的 <strong>EDEC</strong>（水腫病型）也稱 <strong>STEC</strong>。考題兩種寫法都會出現。</p></div>
'''))

# ── 2 ───────────────────────────────────────────────────────
SECS.append(('types', '致病型總表', '致病型總表：靠什麼致病、腸道變成什麼樣', f'''
<p>講義（豬病學第 6 份）把豬的大腸桿菌分成 <strong>ETEC、AEEC（EPEC）、EDEC（STEC）</strong>三型，另有腸外的 UPEC 等（{L(PIG, 'ec-neo', '豬：新生仔豬下痢')}）。表中標 {SUP} 的是講義沒寫、依教科書補充的型。</p>
{table(['型', '英文全名', '怎麼致病', '腸道黏膜', '代表疾病與動物'], [
    ['<strong>ETEC</strong>', 'enterotoxigenic <em>E. coli</em>',
     '<strong>線毛黏附</strong>（F4／K88、F5／K99、F6／987P、F41）＋<strong>腸毒素</strong>（LT → cAMP↑、STa → cGMP↑；另有 STb）。<strong>只黏附、不侵入</strong>。',
     '<strong>不破壞絨毛、不發炎</strong>；毒素讓上皮細胞主動分泌碳酸氫根、鈉、水 → <strong>分泌性下痢（hypersecretion）</strong>',
     '豬：新生仔豬下痢（0–4 日齡）、離乳後下痢；仔牛：約 3 日齡白黃水樣下痢（無血、無黏液）'],
    ['<strong>EPEC</strong>（豬：<strong>AEEC</strong>）', 'enteropathogenic <em>E. coli</em>（attaching and effacing <em>E. coli</em>）',
     '<strong>緊密附著</strong>在上皮，造成 <strong>attaching and effacing（A/E）病灶</strong>：<strong>抹除微絨毛</strong>，有時還會侵入上皮細胞。',
     '<strong>微絨毛被破壞</strong>（所以吸收面積減少、也會下痢；推測）',
     '豬：離乳後下痢（可由 ETEC 或 AEEC 造成）'],
    ['<strong>STEC</strong>（豬：<strong>EDEC</strong>）', 'Shiga toxin-producing <em>E. coli</em>（edema disease <em>E. coli</em>）',
     '溶血性；<strong>F18 線毛</strong>黏附腸道＋<strong>Stx2e</strong>（志賀樣毒素）；毒素<strong>被吸收進血液</strong>，侵害<strong>血管內皮</strong>。',
     '腸道本身不是重點；<strong>病變在血管</strong>（水腫）',
     '豬：<strong>水腫病</strong>（離乳後保育豬）；人：EHEC O157:H7 → 出血性腸炎、HUS ' + SUP],
    ['<strong>EIEC</strong>', 'enteroinvasive <em>E. coli</em>', '<strong>侵入並在結腸上皮細胞內增殖</strong>，作用像志賀桿菌 ' + SUP, '黏膜被入侵破壞 → 發炎、血便與黏液 ' + SUP, '人類為主 ' + SUP],
    ['<strong>EAEC</strong>（EAggEC）', 'enteroaggregative <em>E. coli</em>', '在上皮表面<strong>聚集黏附</strong>，慢性或持續性下痢 ' + SUP, '黏附為主 ' + SUP, '人類為主；國考 114-2 #14 把它當干擾選項 ' + SUP],
    ['<strong>ExPEC</strong>', 'extraintestinal pathogenic <em>E. coli</em>', '<strong>離開腸道</strong>造成腸外感染：敗血症、泌尿道、腦膜、乳房、肺、關節、心包……',
     '<strong>腸道通常不是主要病變</strong>', '家禽 <strong>APEC</strong>（腸炎最少見，國考 115-2 #36）；豬 <strong>UPEC</strong>（type 1 + P 線毛）、母豬乳房炎、1–4 日齡原發性敗血症'],
])}
'''))

# ── 3 ───────────────────────────────────────────────────────
SECS.append(('severity', '腸道侵略程度', '對腸道的「侵略」有差別嗎？——有，差在傷害方式', f'''
<p>答案是<strong>有</strong>，但差別在<strong>傷害腸黏膜的方式</strong>，不是單純的「誰比較兇」。依傷害方式由輕到重排：</p>
{table(['層次', '型', '對腸黏膜做了什麼', '怎麼拉', '記法'], [
    ['① 不傷黏膜', '<strong>ETEC</strong>', '只黏附，<strong>不侵入、不破壞絨毛</strong>；靠毒素讓細胞主動往外分泌', '水樣、<strong>無血無黏液</strong>；腸壁薄透明、腸腔積液、不發炎', '黏著＋放毒素（像霍亂：LT ≈ cholera toxin）'],
    ['② 破壞表面', '<strong>EPEC／AEEC</strong>', '緊密附著並<strong>抹除微絨毛</strong>（A/E 病灶）', '吸收減少的下痢', '「附著＋抹除」'],
    ['③ 入侵上皮 ' + SUP, '<strong>EIEC</strong>', '<strong>侵入</strong>結腸上皮、細胞內增殖', '黏液血便（類似志賀桿菌）', '「侵入」＝最像痢疾'],
    ['④ 毒素進血液', '<strong>STEC／EDEC</strong>', '黏附後釋出 Stx，<strong>毒素入血</strong>傷害血管內皮', '豬：不一定下痢，而是水腫（眼瞼、胃黏膜下層、結腸繫膜）；人：出血性腸炎、HUS ' + SUP, '「傷血管」'],
    ['⑤ 不在腸道', '<strong>ExPEC（APEC、UPEC）</strong>', '離開腸道造成全身或其他器官感染', '腸炎很少見', '「腸外」'],
])}
<div class="alert alert-warn"><div class="alert-label">注意</div><p><strong>不是嚴重度排名。</strong>ETEC 對黏膜最「溫和」，但新生仔豬 1–2 日齡就會因脫水、酸中毒死亡（{L(PIG, 'ec-neo', '講義 p.124')}）；水腫病一旦發病預後差、死亡率高。嚴重度要看<strong>宿主日齡</strong>與<strong>毒素</strong>，不是看有沒有入侵。</p></div>
<h3>下痢長相：容易拿來當陷阱的三件事</h3>
{table(['看到', '想到', '為什麼'], [
    ['腸絨毛<strong>嚴重萎縮</strong>', '<strong>輪狀病毒、TGE／冠狀病毒</strong>，<strong>不是 ETEC</strong>', 'ETEC 不破壞絨毛（國考 100-1、104-1 把「絨毛嚴重萎縮」當成大腸桿菌症的錯誤敘述；104-2 #14、97-1 #21 答病毒）'],
    ['下痢便<strong>帶血與黏液</strong>、黏膜破壞嚴重', '<strong>不是 ETEC</strong>', '107-2 #16 的錯誤選項；ETEC 是水樣、無血無黏液'],
    ['肥育豬<strong>血痢</strong>', '<strong>豬赤痢（<em>Brachyspira</em>）</strong>或沙門氏菌，<strong>不是大腸桿菌</strong>', '104-2 #13：大腸桿菌造成初生仔豬下痢、離乳豬下痢、保育豬水腫病，沒有肥育豬血痢'],
])}
'''))

# ── 4 ───────────────────────────────────────────────────────
SECS.append(('pig', '豬：依日齡', '豬：依日齡想哪一型', f'''
<p>豬病學把大腸桿菌感染分五種病（{L(PIG, 'ec-neo', '總覽與新生仔豬下痢')}、{L(PIG, 'ec-pwd', '離乳後下痢與水腫病')}、{L(PIG, 'ec-other', '乳房炎與尿道感染')}）：</p>
{table(['日齡／對象', '疾病', '型', '黏附因子與毒素', '特徵'], [
    ['<strong>0–4 日齡</strong>', '新生仔豬下痢', '<strong>ETEC</strong>', '線毛 <strong>F4、F5、F6、F41</strong>；毒素 <strong>STa、STb、LT</strong>', '1–2 日齡下痢脫水死亡；小腸擴張、腸壁薄透明、<strong>胃內充滿乳汁（凝乳塊）</strong>、黏膜蒼白不發炎'],
    ['1–4 日齡', '原發性敗血症', 'E. coli（國考 115-2 #17）', '—', '好發於 1–4 日齡'],
    ['<strong>離乳後</strong>', '離乳後下痢（PWD）', '<strong>ETEC</strong>、<strong>AEEC（EPEC）</strong>', '常帶 <strong>F4（K88）或 F18</strong> 線毛', '離乳時失去乳汁抗體是主要原因；AEEC 的 A/E 病灶'],
    ['<strong>離乳後 1–3 週</strong>、生長快', '<strong>水腫病</strong>', '<strong>EDEC（STEC）</strong>', '<strong>F18</strong> 線毛＋<strong>Stx2e</strong>', '眼瞼與額頭水腫、<strong>胃黏膜下層與結腸繫膜水腫</strong>；<strong>通常不發燒</strong>、預後差'],
    ['母豬', '乳房炎（MMA）', '—', '—', '腸桿菌性乳房炎、乳房炎—子宮炎—無乳症候群'],
    ['母豬', '尿道感染', '<strong>UPEC</strong>', '<strong>type 1</strong> 與 <strong>P</strong> 線毛', '國考 104-2 #16'],
])}
<h3>線毛編號怎麼對應</h3>
<p><strong>F4＝K88、F5＝K99、F6＝987P</strong>（同一個線毛有兩個名字，F＝fimbriae，數字只是流水號）。新生仔豬下痢 → F4／F5／F6／F41；離乳後與水腫病 → F4、<strong>F18</strong>；尿道感染 → type 1、P（講義「F4、F5、F6、F18、F41、987P、P、type 1」讀書補充 Note：{L(PIG, 'ec-pwd', '豬病學第 6 份')}）。</p>
<h3>仔牛與家禽</h3>
{table(['動物', '型', '特徵'], [
    ['仔牛', '<strong>ETEC</strong>', '約 <strong>3 日齡</strong>；白到黃色水樣下痢、<strong>無血無黏液</strong>、快速脫水；腸毒素刺激黏膜過度分泌；可續發細菌性關節炎、多發性漿膜炎、腦膜炎、腎盂腎炎（' + L(CALF, 'gi', '反芻第 3 份') + '）'],
    ['家禽', '<strong>APEC</strong>（ExPEC 類）', '<strong>腸炎相當少見</strong>；主要是敗血症（心包炎＋心肌炎、肝包膜炎、氣囊病）、臍炎、輸卵管炎、Hjarre’s 肉芽腫；可原發也可繼發（' + L(POU, 'systemic', '禽病學第 29 份') + '）'],
    ['人', 'STEC（EHEC）', '禽產品可能帶有 O157:H7；多數 APEC 對人風險低（' + L(POU, 'etiology', '禽病學第 29 份') + '）'],
])}
'''))

# ── 5 國考 ──────────────────────────────────────────────────
Q = []
Q.append(q('1', '103-2 #2', '造成新生仔豬下痢的 <em>Escherichia coli</em> strain 通常帶有 F4 或 F5 因子，是屬於下列哪一種抗原？',
           [('A', '鞭毛抗原'), ('B', '莢膜抗原'), ('C', '體抗原'), ('D', '線毛抗原')], 'D',
           ['(D) 對：F＝fimbriae（線毛）；F4＝K88、F5＝K99。', '(A) 錯：鞭毛是 H 抗原。', '(B) 錯：莢膜是 K 抗原。', '(C) 錯：體（菌體）抗原是 O 抗原。']))
Q.append(q('2', '107-2 #16', '有關 <em>E. coli</em> 造成的新生仔豬下痢，何者正確？',
           [('A', '由 enteropathogenic <em>E. coli</em> strain 所造成'), ('B', '腸黏膜破壞嚴重，所以下痢便通常帶有血液及黏液'), ('C', '病原通常帶有線毛及腸毒素二個重要致病因子'), ('D', '通常發生在 1 週齡以上的仔豬')], 'C',
           ['(C) 對：ETEC＝線毛黏附＋腸毒素。', '(A) 錯：新生仔豬下痢是 <strong>ETEC</strong>，EPEC／AEEC 主要是離乳後。', '(B) 錯：ETEC 不破壞黏膜、不發炎，水樣、無血無黏液。', '(D) 錯：最常見於 0–4 日齡。']))
Q.append(q('3', '104-1 #19', '下列有關豬大腸桿菌症之敘述，何者<strong>錯誤</strong>？',
           [('A', '易發生在出生至離乳後 2–3 週的仔豬'), ('B', '腸管上皮絨毛嚴重萎縮'), ('C', '疾病發生無季節性'), ('D', '剖檢胃內常見凝乳塊，小腸失去彈性')], 'B',
           ['(B) 錯誤（本題答案）：ETEC <strong>不破壞絨毛</strong>；絨毛嚴重萎縮是輪狀病毒或 TGE 的特徵。', '(A) 對：新生到離乳後 2–3 週都可發生。', '(C) 對：沒有季節性。', '(D) 對：胃內充滿乳汁、凝乳塊；小腸擴張壁薄。']))
Q.append(q('4', '115-2 #15', '病原性大腸桿菌所產生的 heat-labile toxin，其作用機制最接近下列哪一個毒素？',
           [('A', 'Shiga toxin'), ('B', 'cholera toxin'), ('C', 'listeriolysin'), ('D', 'suilysin')], 'B',
           ['(B) 對：LT 活化 adenylate cyclase → cAMP↑，和霍亂毒素最接近。', '(A) 錯：Shiga toxin 抑制蛋白質合成、傷血管內皮（STEC）。', '(C)(D) 錯：listeriolysin（李斯特菌）、suilysin（豬鏈球菌）都是成孔溶血素。']))
Q.append(q('5', '115-2 #22', '下列何種病原可造成豬隻過度分泌型（hypersecretion）下痢？',
           [('A', '<em>Brachyspira hyodysenteriae</em>'), ('B', '<em>Lawsonia intracellularis</em>'), ('C', '<em>Escherichia coli</em>'), ('D', '<em>Clostridium perfringens</em> Type C')], 'C',
           ['(C) 對：ETEC 毒素讓腸細胞主動分泌電解質與水。', '(A) 錯：豬赤痢是大腸黏膜出血壞死性發炎。', '(B) 錯：增生性腸病是腸細胞增生。', '(D) 錯：C 型產氣莢膜梭菌是出血性壞死性腸炎。']))
Q.append(q('6', '114-2 #14', '下列何種豬致病型大腸桿菌，會造成豬隻腸上皮細胞 attaching and effacing 病灶？',
           [('A', 'Enterotoxigenic <em>E. coli</em>（ETEC）'), ('B', 'Enteropathogenic <em>E. coli</em>（EPEC）'), ('C', 'Extraintestinal pathogenic <em>E. coli</em>（ExPEC）'), ('D', 'Enteroaggregative <em>E. coli</em>（EAggEC）')], 'B',
           ['(B) 對：A/E 病灶＝EPEC（豬講義稱 AEEC）。', '(A) 錯：ETEC 只黏附、不破壞絨毛。', '(C) 錯：ExPEC 是腸外致病。', '(D) 錯：EAggEC 是聚集黏附（補充）。']))
Q.append(q('7', '112-2 #6', '下列何種病原性大腸桿菌可造成剛離乳保育豬之水腫病？',
           [('A', 'enteroaggregative <em>E. coli</em>'), ('B', 'enterotoxigenic <em>E. coli</em>'), ('C', 'enteropathogenic <em>E. coli</em>'), ('D', 'Shiga toxin-producing <em>E. coli</em>')], 'D',
           ['(D) 對：水腫病＝EDEC＝STEC，F18 ＋ Stx2e。', '(B) 錯：ETEC 造成下痢。', '(C) 錯：EPEC／AEEC 是 A/E 病灶下痢。', '(A) 錯：EAEC 不是豬水腫病的病原。']))
Q.append(q('8', '112-2 #17', '大腸桿菌除線毛外，下列何種因子是造成豬水腫病的主要原因？',
           [('A', '莢膜'), ('B', '毒素'), ('C', '脂多醣'), ('D', '鞭毛')], 'B',
           ['(B) 對：Stx2e（志賀樣毒素）入血傷害血管內皮 → 水腫。', '(A)(C)(D) 錯：莢膜、LPS、鞭毛都不是水腫病的主要原因。']))
Q.append(q('9', '107-1 #20', '下列有關豬水腫病的敘述，何者<strong>錯誤</strong>？',
           [('A', '罹病後因毒素侵害血管內皮細胞而水腫'), ('B', '常發生於離乳後到保育期'), ('C', '罹病後有急性發熱現象'), ('D', '與溶血性大腸桿菌有關')], 'C',
           ['(C) 錯誤（本題答案）：水腫病通常<strong>不發燒</strong>、預後差（對照豬丹毒才是急性高熱）。', '(A)(B)(D) 對。']))
Q.append(q('10', '103-1 #4', '下列有關豬隻水腫病的敘述，何者正確？',
           [('A', '常發生於離乳前仔豬'), ('B', '水腫較常見於胃黏膜下層及腸繫膜'), ('C', '病原為 <em>Clostridium perfringens</em>'), ('D', '病原在 blood agar 上通常不具溶血性')], 'B',
           ['(B) 對：胃黏膜下層與結腸繫膜水腫。', '(A) 錯：離乳後保育豬。', '(C) 錯：是大腸桿菌。', '(D) 錯：水腫病菌是溶血性大腸桿菌。']))
Q.append(q('11', '104-2 #16', '引起豬尿道感染的大腸桿菌最常看到帶有 P 線毛及下列哪一種線毛？',
           [('A', 'F4'), ('B', 'F5'), ('C', 'curli'), ('D', 'type 1')], 'D',
           ['(D) 對：UPEC＝type 1 ＋ P 線毛。', '(A)(B) 錯：F4、F5 是 ETEC 的線毛。', '(C) 錯：curli 是另一種纖維，不是講義配對。']))
Q.append(q('12', '115-2 #36', '家禽病原性大腸桿菌感染所造成的病症，下列何者<strong>最少見</strong>？',
           [('A', '臍帶炎'), ('B', '腹膜炎'), ('C', '輸卵管炎'), ('D', '腸炎')], 'D',
           ['(D) 對：APEC 屬腸外型，腸炎相當少見（113-2 #29 也考「腸炎相當少見」）。', '(A)(B)(C) 都是講義列的局部型大腸桿菌症。']))
Q.append(q('13', '104-2 #13', '下列有關豬隻大腸桿菌症之敘述，何者<strong>錯誤</strong>？',
           [('A', '造成初生仔豬下痢'), ('B', '造成離乳豬下痢'), ('C', '造成保育豬水腫病'), ('D', '造成肥育豬血痢')], 'D',
           ['(D) 錯誤（本題答案）：肥育豬血痢是豬赤痢（<em>Brachyspira hyodysenteriae</em>）或沙門氏菌，不是大腸桿菌。', '(A)(B)(C) 對：新生仔豬下痢、離乳後下痢、水腫病。']))
Q.append(q('14', '113-2 #8', '利用鑑定 <em>E. coli</em> 表面不同的 O、H、K 或 F 抗原可進行血清分型，其中 H 代表哪一種抗原？',
           [('A', '線毛抗原'), ('B', '莢膜抗原'), ('C', '菌體抗原'), ('D', '鞭毛抗原')], 'D',
           ['(D) 對：H＝鞭毛（H 來自德文 Hauch）。', '(A) 錯：線毛是 F。(B) 錯：莢膜是 K。(C) 錯：菌體是 O。']))

SECS.append(('exam', '國考題', '國考怎麼考（14 題，含逐選項詳解）', '<p>題目取自獸醫傳染病學歷屆國考（官方答案）；點「顯示答案」展開。出處標年份與題號。</p>' + ''.join(Q)))

# ── 6 ───────────────────────────────────────────────────────
SECS.append(('guess', '出題方向', '易混淆與出題方向', f'''
<ul>
<li><strong>「ETEC 還是 EPEC？」</strong>：看到 <strong>線毛＋腸毒素、分泌性、無血無黏液、絨毛沒萎縮</strong> → ETEC；看到 <strong>A/E 病灶、抹除微絨毛</strong> → EPEC／AEEC。</li>
<li><strong>「下痢還是水腫？」</strong>：離乳後保育豬、<strong>眼瞼水腫、胃黏膜下層水腫、不發燒</strong> → 水腫病（STEC／EDEC，F18＋Stx2e）；不是下痢型。</li>
<li><strong>線毛配對</strong>：F4＝K88、F5＝K99、F6＝987P；<strong>線毛是黏附，毒素才是下痢的原因</strong>（兩個缺一不可）。</li>
<li><strong>家禽 vs 豬</strong>：家禽大腸桿菌症是<strong>腸外型</strong>（敗血症、氣囊病、心包炎、肝包膜炎），腸炎少見；豬的大腸桿菌症<strong>以腸道（下痢、水腫）為主</strong>。</li>
<li><strong>絨毛萎縮</strong>是病毒（輪狀、TGE）的標誌，不是大腸桿菌。</li>
</ul>
<p>可能考法（推測）：致病型與疾病配對、各型的致病因子（線毛、LT／STa、Stx2e）、ETEC 與霍亂毒素的類比、與腸絨毛萎縮或血痢的鑑別、血清型（O、K、H、F）與致病型的差別。考試範圍以老師上課為準。</p>
<footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。標「補充」處為教科書知識，未逐一查證文獻；國考題取自歷屆試卷與官方答案。</footer>
'''))

# ── 組裝 ─────────────────────────────────────────────────────
tpl = open(D + '國考/專題/瘤胃蛋白質與氮代謝.html', encoding='utf-8').read()
head = tpl[:tpl.index('<section class="pagehead">')]
head = re.sub(r'<title>.*?</title>', '<title>專題・大腸桿菌致病型 - yc._vetalk</title>', head, count=1)
tail = tpl[tpl.index('</main></div>'):]
pagehead = '''<section class="pagehead"><div class="pagehead__inner">
<div class="breadcrumb"><a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="../index.html">國考</a><span class="sep">›</span><a href="index.html">專題</a><span class="sep">›</span><span class="current">大腸桿菌致病型</span></div>
<div class="page-head"><h1 class="page-title">大腸桿菌致病型</h1><p class="page-subtitle">跨科專題：血清型 vs 致病型、ETEC／EPEC（AEEC）／STEC（EDEC）／EIEC／ExPEC 對腸道的傷害方式，豬、牛、禽各怎麼出現（單頁，往下滑即可）</p></div>
<div class="meta-bar"><div class="meta-item"><div class="meta-label">性質</div><div class="meta-value">跨科專題（不限單一考科）</div></div>
<div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">豬病學第 6 份、反芻動物疾病學第 3 份、禽病學第 29 份講義＋獸醫傳染病學歷屆國考；標「補充」＝教科書</div></div>
<div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">國考 14 題含逐選項詳解</div></div></div></div></section>
'''
groups = {'two': '分類', 'pig': '各動物', 'exam': '考試'}
toc = '<div class="pagewrap"><nav class="toc">\n'
for k, (sid, nav, title, body) in enumerate(SECS):
    if sid in groups:
        toc += f'<div class="section-label"{"" if k == 0 else " style=\"margin-top:8px;\""}>{groups[sid]}</div>\n'
    toc += f'<a{" class=\"active\"" if k == 0 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{k + 1}</span> {nav}</a>\n'
toc += '</nav><main class="pagebody">'
body = ''.join(
    f'<div class="section" id="section-{sid}"><div class="section-head"><div class="section-num">{k + 1}</div><h2>{title}</h2></div>\n{b}</div>\n'
    for k, (sid, nav, title, b) in enumerate(SECS))
open(OUT, 'w', encoding='utf-8').write(head + pagehead + toc + body + tail)

# 連結驗證
s = open(OUT, encoding='utf-8').read()
base = os.path.dirname(OUT)
bad = []
for rel, sec in re.findall(r'href="([^"#]+\.html)#section-([a-z0-9_-]+)"', s):
    p = os.path.normpath(os.path.join(base, rel))
    if not os.path.exists(p) or f'id="section-{sec}"' not in open(p, encoding='utf-8').read():
        bad.append((rel, sec))
print('wrote', OUT, '題', s.count('class="quiz-item"'), '壞連結', bad or '無')
