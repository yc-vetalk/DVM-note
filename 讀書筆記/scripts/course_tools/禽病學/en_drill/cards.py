"""期末英文速測的卡片。欄位：w 講義號、k 類型、en 英文提示、ask 要回想什麼、ans 答案（每個元素一行）、sec 筆記章節 id。
類型 k：p2d＝看病原說病名、d2p＝看病名／縮寫說病原（由 PATHOGENS 自動產生）、path／dis＝病原／病名詳述、term＝術語、pair＝比較。
內容只放講義筆記（第 13–33 份）有寫的；新增卡片請照同樣原則。"""

KINDS = {'p2d': '病原→病名', 'd2p': '病名／縮寫→病原', 'path': '病原詳述', 'dis': '病名詳述', 'term': '術語', 'pair': '比較', 'cname': 'C 開頭'}

CHAPTERS = {
    13: '黴菌感染症', 14: '非傳染性疾病', 15: '家禽生產', 16: '禽類免疫系統', 17: '疫苗與疫苗接種', 18: '雞血清抗體力價判讀',
    19: '禽間質肺病毒感染症', 20: '禽痘', 21: '水禽疾病一', 22: '水禽疾病二', 23: '葡萄球菌感染症', 24: '沙門氏菌感染症',
    25: '家禽結核病', 26: '家禽霍亂', 27: '傳染性漿膜炎', 28: '傳染性鼻炎', 29: '大腸桿菌症', 30: '梭菌感染症',
    31: '黴漿菌症', 32: '原蟲感染症', 33: '禽披衣菌病',
}

CARDS = []


def add(w, k, en, ask, ans, sec=None):
    CARDS.append(dict(w=w, k=k, en=en, ask=ask, ans=ans if isinstance(ans, list) else [ans], sec=sec))


# ── 13 黴菌 ──
add(13, 'path', '<em>Aspergillus fumigatus</em>', '病名、感染途徑、病變、防治',
    ['<strong>麴菌病</strong>（aspergillosis）：吸入潮濕墊料或飼料中的孢子；氣囊、胸膜、肺的<strong>白色粟粒狀肉芽腫</strong>。', '無有效治療；墊料保持乾燥、孵化設施消毒。'], 'aspagent')
add(13, 'dis', 'Aspergillosis', '病原、感染途徑、病變、確診條件',
    ['<em>A. fumigatus</em>；<strong>外源</strong>、吸入孢子；幼禽急性、成禽慢性。', '只有培養陽性、沒有病變<strong>不能診斷</strong>（麴菌環境無所不在）。'], 'aspdx')
add(13, 'path', '<em>Candida albicans</em>', '病名、來源、好發部位',
    ['<strong>念珠菌病</strong>（candidiasis）：消化道<strong>正常菌叢</strong>的內源伺機感染；最常在<strong>嗉囊</strong>。', '誘因：虛弱、長期抗菌劑、球蟲治療後。'], 'canagent')
add(13, 'dis', 'Candidiasis', '病變與爆發時的處置',
    ['嗉囊黏膜增厚、灰白色突起、易剝落的偽膜；可見菌絲與酵母兩種型態。', '改善衛生、減少緊迫、含碘消毒劑；爆發時飲水加 2000 倍稀釋硫酸銅。'], 'canlesion')
add(13, 'pair', 'Aspergillosis vs. Candidiasis', '感染來源與病變部位各是什麼',
    ['麴菌病：<strong>外源</strong>吸入孢子 → 氣囊、胸膜、肺。', '念珠菌病：<strong>內源</strong>伺機（正常菌叢）→ 嗉囊、口腔、食道。'], 'exam')

# ── 14 非傳染性 ──
add(14, 'dis', 'Aflatoxicosis', '毒素、最敏感與最耐受的禽種、病變、處置',
    ['<em>A. flavus</em>、<em>A. parasiticus</em> 產生；<strong>B1</strong> 毒性與致癌性最強；<strong>原形無害</strong>，經肝臟代謝後才有毒。', '<strong>鴨、火雞最敏感，雞最耐受</strong>；肝蒼白腫大變黃、萎縮，脂肪變性、膽管增生。', '飼料 HPLC 檢測；<strong>無解毒劑</strong>；免疫抑制 → 重新評估疫苗計畫。'], 'afla')
add(14, 'dis', 'Rickets', '缺什麼、病變',
    ['維生素 <strong>D3、鈣、磷</strong>缺乏或不平衡。', '胸骨彎曲、肋骨與脊椎交接處<strong>串珠狀腫大</strong>、脛骨生長板增厚。'], 'rickets')
add(14, 'dis', 'White muscle disease', '缺什麼、同一缺乏的其他病',
    ['維生素 <strong>E 與硒（selenium）</strong>缺乏；腿肌、胸肌灰白色壞死條紋；啄殼肌病變 → 孵化失敗。', '同一缺乏也造成<strong>腦軟化症</strong>與營養性肌病。'], 'vite')
add(14, 'dis', 'Encephalomalacia', '缺什麼、好發週齡、病變部位',
    ['維生素 E／硒缺乏；<strong>5 週齡以下</strong>（特別 2–3 週齡）；<strong>小腦</strong>水腫與出血。'], 'vite')
add(14, 'dis', 'Ascites syndrome', '又名、機轉、好發',
    ['又名<strong>肺高壓症候群</strong>（pulmonary hypertension syndrome）；繼發於<strong>右心室衰竭</strong>。', '上市前 5–6 週齡白肉雞；誘因：缺氧、CO2 過高、通風不良；淡黃色腹水、右心室擴張。'], 'ascites')

# ── 15 家禽生產 ──
add(15, 'term', 'GGP → GP → PS → broiler', '各代是什麼',
    ['曾祖代（great-grandparent）→ 祖代（grandparent）→ 種雞（<strong>parent stock</strong>）→ 肉雞；白肉雞<strong>育種金字塔</strong>，種雞出問題會一路放大到下游。'], 'broiler')
add(15, 'term', 'Egg traceability code：O / F / B / E / C', '第二行第 7 碼各代號的意思',
    ['<strong>O</strong> 有機（organic）、<strong>F</strong> 放牧（free range）、<strong>B</strong> 平飼（barn）、<strong>E</strong> 豐富籠飼（enriched cage）、<strong>C</strong> 格子籠飼（cage）。', '第一行 = 畜牧場編號＋<strong>洗選廠編號</strong>；第二行 = 包裝日期＋生產方式。'], 'hatchery')
add(15, 'term', 'ZZ / ZW', '誰是公、誰是母；有什麼用',
    ['雞的性染色體：公雞 <strong>ZZ</strong>、母雞 <strong>ZW</strong>；蛋雞孵化場可用<strong>性連遺傳</strong>鑑別雌雄。'], 'layer')
add(15, 'term', 'Incubation: 21 days, 37.8 °C', '這是什麼',
    ['雞蛋孵化約 <strong>21 天</strong>、<strong>37.8 °C</strong>；孵化場為單向流程（儲蛋 → 孵化 → 發生 → 出雛）。'], 'hatchery')

# ── 16 免疫 ──
add(16, 'term', 'Primary lymphoid organs (chicken)', '有哪些、雞沒有什麼',
    ['<strong>胸腺（thymus）、華氏囊（bursa of Fabricius）、骨髓（紅骨髓）</strong>；雞<strong>沒有淋巴結</strong>，以黏膜淋巴組織取代。'], 'organs')
add(16, 'term', 'Bursa of Fabricius', '功能、被什麼病毒破壞',
    ['B 細胞發育的初級淋巴器官；被 <strong>IBD</strong>（Gumboro）破壞 → 抗體做不出來。'], 'bursa')
add(16, 'term', 'Heterophil', '相當於哺乳類的什麼細胞', ['<strong>異嗜球</strong> ≈ 哺乳類的<strong>嗜中性球</strong>。'], 'cells')
add(16, 'term', 'IgY', '是什麼、怎麼傳給雛雞',
    ['相當於哺乳類 IgG；母雞<strong>經卵黃</strong>傳給雛雞（母源抗體）。'], 'antibody')
add(16, 'term', 'Maternal antibody half-life', '半衰期、何時歸零、什麼是保護缺口',
    ['半衰期約 <strong>4 天</strong>；3–4 週齡幾乎歸零。', '<strong>保護缺口</strong>：母源抗體已降到保護水準以下、主動免疫還沒建立的空窗期。'], 'maternal')

# ── 17 疫苗 ──
add(17, 'term', 'Maternal antibody interference: IBD > ND > IB > ILT', '這串在說什麼',
    ['母源抗體對活毒疫苗的<strong>干擾程度</strong>由大到小：IBD、ND、IB、ILT；所以 IBD 疫苗要估母源抗體下降時間再打。'], 'interfere')
add(17, 'term', 'Eye drop > spray > drinking water', '這串在說什麼、例外是什麼',
    ['疫苗接種途徑的<strong>效果</strong>：點眼 > 噴霧 > 飲水；<strong>IBD 例外</strong>（飲水）。'], 'route')
add(17, 'term', 'Live vaccine vs. killed vaccine: MHC I / MHC II', '各活化哪種 T 細胞',
    ['活毒 → <strong>MHC I → CD8</strong>（細胞免疫）；死毒 → <strong>MHC II → CD4</strong>（輔助 T、抗體）。'], 'immune')
add(17, 'term', 'Spray vaccination: particle size', '太細會怎樣',
    ['霧粒太細（約 5 µ）會深入氣囊 → 嚴重反應並繼發大腸桿菌敗血症；小雞用較粗的顆粒。'], 'spray')

# ── 18 抗體力價 ──
add(18, 'term', 'CV and VI', '公式與判讀',
    ['<strong>CV = SD ÷ Mean</strong>；CV &lt; 35% 表示雞隻反應相似；<strong>VI = Mean ÷ CV</strong>（免疫指數）。'], 'stats')
add(18, 'term', 'HI test (ND)', '力價怎麼判讀',
    ['ND 用 <strong>HI</strong>（以 2<sup>n</sup> 表示）；<strong>還能抑制凝集的最高稀釋倍數</strong>就是力價；其他疾病多用 ELISA。'], 'standard')
add(18, 'term', 'Sample size: prevalence 5%, 95% confidence', '至少抽幾隻', ['約 <strong>59 隻</strong>（OIE 公式）。'], 'sample')

# ── 19 aMPV ──
add(19, 'dis', 'aMPV：TRT / ART / SHS', '三個縮寫各是什麼',
    ['avian metapneumovirus：<strong>TRT</strong> 火雞鼻氣管炎（turkey rhinotracheitis）、<strong>ART</strong> 雞鼻氣管炎、<strong>SHS</strong> 腫頭症候群（swollen head syndrome）。'], 'disease')
add(19, 'path', 'Avian metapneumovirus', '科、核酸、台灣亞型、標的細胞、為什麼變腫頭',
    ['Pneumoviridae；(−)ssRNA；<strong>不凝集紅血球</strong>；A–D 亞型，台灣為 <strong>B</strong>。', '打呼吸道與生殖道<strong>纖毛上皮</strong>；單獨感染 7–14 天恢復，<strong>合併大腸桿菌</strong>等細菌 → 腫頭症候群。'], 'virus')
add(19, 'term', 'aMPV vaccine: live + killed', '各保護哪裡、間隔',
    ['<strong>活毒保護呼吸道</strong>、<strong>死毒保護生殖道（輸卵管）</strong>；兩者至少間隔 <strong>6 週</strong>，產蛋前完成。'], 'control')

# ── 20 禽痘 ──
add(20, 'path', 'Avipoxvirus', '包涵體在哪、叫什麼、兩個病型',
    ['大型有封套 dsDNA、在<strong>細胞質</strong>複製；嗜酸性質內包涵體 <strong>Bollinger bodies</strong>。', '皮膚型（dry pox）易恢復；白喉型（wet pox）偽膜<strong>不易剝落</strong>、可窒息。'], 'virus')
add(20, 'term', 'Bollinger bodies', '是什麼病的什麼', ['<strong>禽痘</strong>的嗜酸性<strong>細胞質內</strong>包涵體（ILT 則是核內）。'], 'histo')
add(20, 'term', 'Wing-web stab; "take"', '這是在做什麼',
    ['禽痘疫苗用<strong>翼膜刺種</strong>；接種後 <strong>7–10 天</strong>看有沒有發痘（take）來評估成功與否；靠細胞免疫，不看抗體。'], 'vaccine')
add(20, 'pair', 'Fowl pox diphtheritic form vs. ILT', '偽膜與包涵體位置差在哪',
    ['禽痘白喉型：黃白乾酪樣偽膜<strong>不易剝落</strong>、細胞質內包涵體。', 'ILT：喉頭氣管出血與血塊、<strong>核內</strong>包涵體、咳血。'], 'diphtheritic')

# ── 21 水禽一 ──
add(21, 'dis', 'DVH (duck viral hepatitis)', '病原、好發、特徵',
    ['<strong>DHAV</strong>（Picornaviridae Avihepatovirus）；只打 <strong>6 週齡以下</strong>雛鴨；潛伏期 24 小時、1 週內死亡率 95%。', '突然側臥、<strong>角弓反張</strong>（opisthotonos）；肝腫大出血。'], 'dvhvirus')
add(21, 'dis', 'DVE (duck plague)', '病原、病變、包涵體',
    ['<em>Anatid herpesvirus 1</em>（疱疹病毒）；成鴨死亡可達 90%。', '全身出血、小腸 <strong>環狀帶出血</strong>、食道與泄殖腔偽膜；<strong>核內</strong>包涵體。'], 'dvesign')

# ── 22 水禽二 ──
add(22, 'dis', "Derzsy's disease", '病原、傳播、好發、病變、包涵體',
    ['<strong>水禽小病毒</strong>（GPV／MDPV，無封套 ssDNA）；<strong>垂直傳播</strong>；5 週內幼鵝幼鴨死亡率 45–100%。', '耐過鴨<strong>短嘴、舌外露</strong>；心肌與小腸腺窩上皮<strong>嗜鹼性核內</strong>包涵體；腸纖維性圓柱。'], 'parvovirus')
add(22, 'dis', 'HNEG', '全名、病原、特徵',
    ['<strong>鵝出血性腎炎腸炎</strong>（hemorrhagic nephritis enteritis of geese）；鵝出血性<strong>多瘤病毒</strong>。', '4–10 週齡鵝、冬天；腎腫大蒼白、內臟痛風、血便；<strong>無包涵體</strong>（和小病毒區別）；國內無疫苗。'], 'hneg')
add(22, 'dis', 'TMUV', '全名、病原、傳播、特徵',
    ['<strong>坦布蘇病毒</strong>（Tembusu virus）；<em>Flavivirus</em>；<strong>蚊媒</strong>。', '產蛋鴨產蛋驟降、高熱、綠色下痢、神經症狀；卵巢<strong>卵泡出血、變性、破裂</strong>；無疫苗。'], 'tmuv')

# ── 23 葡萄球菌 ──
add(23, 'path', '<em>Staphylococcus aureus</em>', '革蘭氏、哪項試驗陽性才致病、入侵誘因',
    ['革蘭氏<strong>陽性</strong>球菌、葡萄串狀；<strong>凝固酶（coagulase）陽性</strong>才被認為對家禽致病。', '皮膚黏膜正常菌叢；從傷口、肚臍、免疫抑制（IBD、CIA、MD）入侵；約 50% 菌株產腸毒素。'], 'trans')
add(23, 'dis', 'Staphylococcosis', '好發部位與病型',
    ['骨、關節、肌腱：<strong>關節炎、骨髓炎、趾瘤症（bumblefoot）、壞疽性皮膚炎、敗血症、臍炎</strong>。', '抗藥性常見，治療前要<strong>藥敏</strong>。'], 'lesion')

# ── 24 沙門氏菌 ──
add(24, 'dis', 'Pullorum disease', '病原、運動性、年齡、傳播、病徵',
    ['<em>Salmonella</em> <strong>Pullorum</strong>（雛白痢）；無運動性、宿主特異；<strong>經卵巢垂直傳播</strong>。', '2–3 週齡雛雞白色下痢、死亡率可近 100%；多器官白色結節。'], 'pullorum')
add(24, 'dis', 'Fowl typhoid', '病原、年齡、特徵病變',
    ['<em>Salmonella</em> <strong>Gallinarum</strong>；主要發生在<strong>成禽</strong>、較急性敗血症。', '雞冠肉垂蒼白、貧血、肝腫大易碎、<strong>膽汁染色（青銅色）</strong>。'], 'typhoid')
add(24, 'dis', 'Paratyphoid', '代表血清型、主要問題、傳播',
    ['<em>S.</em> Typhimurium、Enteritidis 等；<strong>有鞭毛</strong>、宿主廣；主要是<strong>公共衛生</strong>問題（屠體、蛋汙染）。', '多經蛋殼糞便汙染；Enteritidis 與 Arizonae 可經卵巢。'], 'paratyphoid')
add(24, 'term', 'Whole blood agglutination test', '用途與限制、後續確認',
    ['雛白痢的<strong>現場快速篩檢</strong>；<strong>不可用於火雞與鴨</strong>；陽性再用<strong>試管凝集</strong>確認。'], 'dx')
add(24, 'term', 'Salmonella on MacConkey / XLD', '菌落長相',
    ['MacConkey：<strong>無色</strong>菌落（不發酵乳糖）；XLD：紅色帶<strong>黑色中心</strong>（H2S）。'], 'dx')
add(24, 'term', 'Salmonellosis: why no antibiotics?', '三個理由',
    ['菌躲在<strong>細胞（巨噬細胞）內</strong>；用藥後<strong>仍會排菌</strong>；殺死腸內<strong>益生菌</strong>。', '控制：Salmonella-free 種雞、血清篩檢淘汰、生物安全、蛋消毒。'], 'control')

# ── 25 結核 ──
add(25, 'path', '<em>Mycobacterium avium</em>', '染色、生長、公衛、病變',
    ['<strong>抗酸性</strong>桿菌；生長慢（7 天到 3 週）；環境存活數年；<strong>人畜共通</strong>。', '慢性消瘦病；肝、脾、小腸、骨髓堅硬<strong>黃白色結節</strong>。'], 'etiology')
add(25, 'term', 'Acid-fast stain', '用在哪種菌、結果', ['<strong>結核菌</strong>（<em>M. avium</em>）：結節抹片做抗酸染色確認。'], 'dx')

# ── 26 家禽霍亂 ──
add(26, 'path', '<em>Pasteurella multocida</em>', '病名、染色與培養特性、台灣血清型',
    ['<strong>家禽霍亂</strong>（fowl cholera）；革蘭氏陰性、無運動性、<strong>兩端濃染</strong>、<strong>不長 MacConkey</strong>。', '莢膜 A、B、D、E、F 五型、菌體 1–16 型；台灣主要 <strong>1:A</strong>。'], 'etiology')
add(26, 'dis', 'Fowl cholera', '宿主敏感順序、傳播、急性病變',
    ['火雞 > 水禽 > 雞；台灣以鴨最常爆發。', '帶原禽<strong>鼻腔</strong>排菌，經口鼻眼傳播，<strong>很少從糞便排出</strong>。', '急性出血性敗血症：心冠狀溝出血點、肝白色壞死點、腸內容物<strong>巧克力紅</strong>、鴨腸環狀帶出血。'], 'trans')
add(26, 'term', 'PlpE', '是什麼', ['台灣有全球第一支家禽霍亂<strong>次單位疫苗</strong>（PlpE，2015）；常用血清型 1、3、4，水禽用鋁膠疫苗。'], 'control')
add(26, 'term', 'Bipolar staining', '哪些菌有、怎麼看', ['<strong>兩端濃染</strong>：<em>P. multocida</em>、<em>R. anatipestifer</em>；血液或組織抹片；兩者都<strong>不長 MacConkey</strong>。'], 'etiology')

# ── 27 RA ──
add(27, 'path', '<em>Riemerella anatipestifer</em>', '病名、宿主與年齡、血清型、培養條件',
    ['<strong>傳染性漿膜炎</strong>（新鴨病）；<strong>4 週內</strong>幼鴨幼鵝。', '革蘭氏陰性、無運動性、兩端濃染、<strong>喜 CO2</strong>、不長 MacConkey；<strong>21 種血清型</strong>、幾乎無交叉保護，台灣以 1、2、6、10 型為主。'], 'etiology')
add(27, 'dis', 'Infectious serositis', '病變與神經症狀',
    ['<strong>纖維素性</strong>心外膜炎、肝包膜炎、氣囊炎；斜頸、頭頸震顫、綠色下痢、共濟失調。'], 'sign')
add(27, 'term', 'RA: 16S rRNA PCR', '產物大小、分離用培養基',
    ['約 <strong>645 bp</strong>；血液瓊脂＋gentamicin、10% CO2。'], 'dx')

# ── 28 傳染性鼻炎 ──
add(28, 'path', '<em>Avibacterium paragallinarum</em>', '病名、舊名、需要什麼、宿主、台灣血清型',
    ['<strong>傳染性鼻炎</strong>（infectious coryza，可利查）；舊名 <em>Haemophilus paragallinarum</em>。', '需要 <strong>NAD（V 因子）與 CO2</strong>；<strong>雞是唯一自然宿主</strong>；Page 分型 A、B、C，台灣以 <strong>C</strong> 為主。'], 'etiology')
add(28, 'term', 'Satellitism', '是什麼、用來鑑定誰',
    ['與<strong>葡萄球菌</strong>交叉劃線、燭罐培養，傳染性鼻炎菌只在葡萄球菌旁長出小菌落；因葡萄球菌提供 <strong>NAD</strong>。'], 'etiology')
add(28, 'dis', 'Infectious coryza', '好發季節、傳播、症狀、疫苗',
    ['<strong>秋冬</strong>好發；慢性帶原雞、空氣傳播，<strong>不經蛋</strong>。', '臉腫、流鼻涕、肉垂水腫；發病率高、死亡率低；不活化疫苗保護<strong>限同血清型</strong>。'], 'host')
add(28, 'path', '<em>Bordetella avium</em>', '病名（和傳染性鼻炎容易混）', ['<strong>火雞可利查</strong>（turkey coryza）的病原（國考 105-2、107-2 考過）。'], 'host')

# ── 29 大腸桿菌 ──
add(29, 'dis', 'Colibacillosis', '病原縮寫、原發或繼發、最重要的傳播來源',
    ['<strong>APEC</strong>（avian pathogenic <em>E. coli</em>）；可<strong>原發也可繼發</strong>；宿主易感性比細菌毒力更重要。', '<strong>種蛋糞便汙染</strong>是場間傳播最重要來源。'], 'host')
add(29, 'dis', "Hjarre's disease", '又名、屬於哪型', ['<strong>大腸桿菌肉芽腫</strong>（coligranuloma）；全身型大腸桿菌症；<strong>不是結核</strong>（國考考過兩次）。'], 'systemic')
add(29, 'term', 'CCRD', '全名與機轉',
    ['<strong>複合型慢性呼吸器病</strong>（complicated CRD）= <strong>MG + <em>E. coli</em></strong>；黴漿菌感染後約 12–16 天雞對大腸桿菌易感性上升；纖維素性氣囊炎、心包炎、肝包膜炎。'], 'systemic')
add(29, 'term', '<em>E. coli</em> on MacConkey / EMB', '菌落長相',
    ['MacConkey：<strong>粉紅</strong>（發酵乳糖）；EMB：<strong>暗色金屬光澤</strong>；Tergitol-7：黃；indole 陽性。'], 'dx')
add(29, 'term', 'O78 / O157:H7 / STEC', '各是什麼',
    ['常見血清型 O1、O2、O35、<strong>O78</strong>；多數 APEC 只對鳥類致病，但要注意<strong>產志賀毒素大腸桿菌（STEC，如 O157:H7）</strong>。', '分型看 <strong>O（菌體）與 H（鞭毛）</strong>為主。'], 'etiology')
add(29, 'term', 'Swollen head syndrome (E. coli)', '原因', ['<strong>aMPV 破壞纖毛後</strong>，大腸桿菌等細菌繼發造成頭腫。'], 'local')

# ── 30 梭菌 ──
add(30, 'path', '<em>Clostridium perfringens</em>', '病名、毒素型、好發、特徵病變、誘因',
    ['<strong>壞死性腸炎</strong>（necrotic enteritis, NE）；type <strong>A、C、G</strong>（α、β、NetB 毒素）。', '2–5 週白肉雞；空腸迴腸偽膜、<strong>Turkish towel</strong>；誘因：<strong>球蟲</strong>、高纖飼料。'], 'ne')
add(30, 'path', '<em>Clostridium colinum</em>', '病名、又名、病變',
    ['<strong>潰瘍性腸炎</strong>（ulcerative enteritis）＝<strong>鵪鶉病</strong>；<strong>十二指腸</strong>深潰瘍（會穿孔）＋肝淡黃壞死；伴隨球蟲、CIA、IBD、緊迫。'], 'ue')
add(30, 'path', '<em>Clostridium botulinum</em>', '病名、家禽毒素型、症狀、有無病變、診斷',
    ['<strong>肉毒中毒</strong>（botulism）：<strong>外毒素</strong>中毒；家禽多為 <strong>C 型</strong>（禽類敏感 A、C、E）。', '腳 → 翅 → 頸 → 眼瞼<strong>弛緩性麻痺</strong>；<strong>無病變</strong>；驗<strong>血清</strong>毒素（首選）。'], 'bot')
add(30, 'term', 'Limberneck', '是什麼病、為什麼叫這名', ['<strong>肉毒中毒</strong>（軟頸病）；也叫 Western duck sickness；頸部麻痺垂軟。'], 'bot')
add(30, 'term', 'Carcass–maggot cycle', '什麼意思', ['<strong>腐屍—蛆循環</strong>：蛆吃腐屍累積毒素，雞吃蛆中毒、死亡又成腐屍；溫暖月份。'], 'bot')
add(30, 'term', 'Turkish towel', '指什麼病變、哪個病原、不是哪個',
    ['空腸、迴腸黏膜覆蓋黏附性偽膜，像毛巾 → <strong>壞死性腸炎（<em>C. perfringens</em>）</strong>。', '不是 <em>E. necatrix</em>（它是小腸中段膨大＋ salt-and-pepper）。'], 'ne')
add(30, 'dis', 'Gangrenous dermatitis', '病原、誘因',
    ['<em>C. septicum</em>、<em>C. perfringens</em> A、<em>S. aureus</em> 單獨或合併；胸腹翅腿皮膚皮下暗沉潮濕壞死、急性死亡。', '常是<strong>免疫抑制後</strong>、環境差；不改善會反覆。'], 'gd')
add(30, 'term', 'Clostridium: common properties', '三個共同特性', ['<strong>革蘭氏陽性、產芽孢、厭氧</strong>桿菌；芽孢讓環境汙染幾乎永久，所以控制重點在誘因。'], 'abstract')

# ── 31 黴漿菌 ──
add(31, 'dis', 'CRD', '全名、病原、症狀',
    ['<strong>慢性呼吸器病</strong>（chronic respiratory disease）：<em>M. gallisepticum</em>（MG）；囉音、咳嗽、鼻涕、結膜炎；<strong>冬天較嚴重</strong>。', '合併 <em>E. coli</em> → CCRD；火雞則是<strong>傳染性鼻竇炎</strong>（眼窩下竇腫）。', '記法：MG 的 G＝Gas（氣）→ 呼吸道；MS 的 S＝Synovial → 關節。'], 'mg')
add(31, 'path', '<em>Mycoplasma synoviae</em>', '病名、好發部位、對產蛋的影響、疫苗',
    ['<strong>傳染性滑膜炎</strong>：跗關節與足墊、灰黃色黏稠滲出；也造成氣囊炎。', '<strong>輕微產蛋下降</strong>、冬季；蛋殼尖端異常（EAA）；<strong>台灣沒有核准的 MS 疫苗</strong>。', '記法：<strong>synov</strong>iae＝滑液 → 關節；<em>M. <strong>galli</strong>septicum</em> 的 G＝Gas → 呼吸道。「G 走氣，S 走關節」。'], 'ms')
add(31, 'term', 'Fried-egg colony', '哪類菌、為什麼', ['<strong>黴漿菌</strong>：沒有細胞壁，在培養基上長成中央長入瓊脂、周圍扁平的煎蛋樣菌落；革蘭氏染色無法分類、對 penicillin 天生不敏感。'], 'general')
add(31, 'term', 'MG / MS: transmission', '傳播方式與 MS 最高的時間',
    ['<strong>水平</strong>（氣膠飛沫）＋<strong>垂直（介卵）</strong>；MS 介蛋傳播在感染後 <strong>4–6 週</strong>最高；帶原雞是控制關鍵。', '抗生素只能壓、無法清除 → 要無黴漿菌種禽。'], 'mgtrans')
add(31, 'pair', 'MG vs. MS', '各自代表的疾病',
    ['MG：<strong>呼吸道</strong>（CRD、火雞鼻竇炎）；MS：<strong>關節</strong>（滑膜炎）＋氣囊炎、蛋殼異常。', '台灣 MG 有疫苗、MS 沒有。'], 'ms')

# ── 32 原蟲 ──
add(32, 'path', '<em>Eimeria tenella</em>', '寄生部位、病變、生活史天數、台灣地位',
    ['<strong>盲腸</strong>；鮮血便、盲腸出血與凝血塊栓子；生活史 <strong>7 天</strong>；台灣最常見、致病性最強。'], 'cocsp')
add(32, 'path', '<em>Eimeria necatrix</em>', '寄生部位、特徵病變、其他極端值',
    ['<strong>小腸中段</strong>；腸膨大（ballooning）、漿膜 <strong>salt and pepper</strong>、黏血便；小腸型致病力最強；<strong>prepatent period 最長</strong>。'], 'cocsp')
add(32, 'path', '<em>Eimeria maxima</em> / <em>E. mitis</em>', '各極端值', ['<em>E. maxima</em>：卵囊<strong>最大</strong>（小腸中段）；<em>E. mitis</em>：卵囊<strong>最小</strong>（小腸中下段）。'], 'cocsp')
add(32, 'path', '<em>Eimeria praecox</em> / <em>E. acervulina</em> / <em>E. brunetti</em>', '各寄生部位與特色',
    ['<em>E. praecox</em>：十二指腸、小腸上段；prepatent period <strong>最短</strong>（約 83 小時）。', '<em>E. acervulina</em>：十二指腸，白色圓形病灶、梯狀條紋。', '<em>E. brunetti</em>：直腸、小腸下段。'], 'cocsp')
add(32, 'term', 'Sporulation', '條件與意義', ['卵囊排出後要在墊料<strong>芽孢化</strong>才有感染力；需要 <strong>25–30 °C、潮濕、氧氣</strong>；所以墊料保持乾燥。'], 'coclife')
add(32, 'term', 'Shuttle program vs. rotation program', '各是什麼',
    ['<strong>穿梭計畫</strong>：同一批雞前期（育雛）與中後期換不同類藥物（如 nicarbazin → ionophores）。', '<strong>輪換計畫</strong>：不同批次／每隔一段時間更換抗球蟲藥。'], 'coccontrol')
add(32, 'dis', 'Histomoniasis (blackhead disease)', '病原、攜帶者、特徵病變、發病天數、宿主',
    ['<em>Histomonas meleagridis</em>（組織滴蟲）；靠<strong>盲腸蟲（<em>Heterakis gallinarum</em>）卵</strong>與<strong>蚯蚓</strong>傳播。', '盲腸乾酪栓 ＋ 肝臟<strong>菊花狀</strong>壞死；硫磺色便；感染後 <strong>7–11 天</strong>發病；火雞重、雞輕。'], 'bh')
add(32, 'path', '<em>Heterakis gallinarum</em>', '在黑頭病的角色', ['<strong>盲腸蟲</strong>：黑頭病的<strong>攜帶者／傳播必要宿主</strong>，<strong>不是病原</strong>（國考 108-1 #33）；組織滴蟲躲在蟲卵裡可存活數月到數年。'], 'bh')
add(32, 'dis', 'Leucocytozoonosis', '俗名、病媒、台灣流行季節、最強的種、致命機轉',
    ['<strong>白冠病</strong>；<strong>庫蠓（糠蚊）、蚋</strong>傳播；台灣<strong>春末夏初至秋季</strong>；小雞死亡率 50–80%。', '<em>Leucocytozoon caulleryi</em> 最強；貧血、喀血、全身出血斑；末梢血液抹片看<strong>配子體</strong>；clopidol 飼料添加、有停藥期。'], 'leuco')

# ── 33 披衣菌 ──
add(33, 'path', '<em>Chlamydia psittaci</em>', '病名、細菌特性、最常感染的禽種、公衛',
    ['<strong>鸚鵡熱／家禽披衣菌症</strong>（psittacosis）；<strong>絕對細胞內寄生</strong>；<strong>人畜共通</strong>。', '鴿子最常感染；家禽中火雞、鴨比雞易感；多不顯性、緊迫才發病。'], 'etiology')
add(33, 'term', 'C. psittaci genotypes A / B / C / D', '各自的主要宿主', ['<strong>A 鸚鵡、B 鴿、C 水禽、D 火雞</strong>（火雞常見心包炎）。', '口訣：鸚鵡排第一（A）、鴿子挺胸（B）、鴨鵝下海（C＝sea）、火雞上桌（D＝Dinner）；雞沒分到字母。'], 'etiology')
add(33, 'term', 'Chlamydia: diagnosis & prevention', '分離方式與預防',
    ['不能用一般培養基；用<strong>雞胚、小白鼠或細胞培養</strong>、PCR；<strong>無疫苗</strong>。', '運輸前後飼料添加 <strong>0.5% 氯四環素 45 天</strong>；糞便墊料存活 30 天、紫外線 3 分鐘即死。'], 'dxctrl')


# ══ 病原 ⇄ 病名（雙向卡＋對照表）══
# (w, 類別, 病原, 病名英文, 病名中文, 一句解釋, 筆記章節, 縮寫或 None, 縮寫全名)
PATHOGENS = [
    (13, '黴菌', '<em>Aspergillus fumigatus</em>', 'Aspergillosis', '麴菌病', '吸入潮濕墊料或飼料裡的孢子；氣囊、胸膜、肺長白色粟粒狀肉芽腫；沒有有效治療。', 'aspagent', None, None),
    (13, '黴菌', '<em>Candida albicans</em>', 'Candidiasis', '念珠菌病', '消化道正常菌叢的伺機感染（內源）；嗉囊黏膜增厚、灰白色易剝落偽膜。', 'canagent', None, None),
    (14, '黴菌', '<em>Aspergillus flavus</em> / <em>A. parasiticus</em>（另有 <em>Penicillium puberulum</em>）', 'Aflatoxicosis', '黃麴毒素中毒', '黴菌產生的<strong>毒素</strong>中毒（不是感染）；B1 最強；原形無害、經肝臟代謝後才有毒，主要傷肝；鴨、火雞最敏感、無解毒劑。', 'afla', None, None),
    (19, '病毒', 'Avian metapneumovirus（aMPV）', 'aMPV infection（TRT／ART／SHS）', '禽間質肺病毒感染症（火雞鼻氣管炎、腫頭症候群）', '打呼吸道與生殖道的纖毛上皮；合併大腸桿菌等細菌繼發 → 腫頭症候群；活毒保呼吸道、死毒保輸卵管。', 'virus', None, None),
    (19, '病毒', 'Avian metapneumovirus（aMPV）', 'Swollen head syndrome', '腫頭症候群', '肉雞頭、眼周、肉垂皮下黃色膠樣水腫；aMPV 破壞纖毛後大腸桿菌繼發。', 'disease', 'SHS', 'Swollen head syndrome'),
    (20, '病毒', 'Avipoxvirus', 'Fowl pox', '禽痘', '蚊蟲與傷口傳播；皮膚型（dry）長痂皮、白喉型（wet）口喉偽膜不易剝落；細胞質內 Bollinger bodies。', 'virus', None, None),
    (21, '病毒', 'Duck hepatitis A virus（DHAV；Picornaviridae）', 'Duck viral hepatitis', '鴨病毒性肝炎', '6 週齡以下雛鴨；潛伏期 24 小時、1 週內死亡率 95%；角弓反張、肝出血。', 'dvhvirus', 'DVH', 'Duck viral hepatitis'),
    (21, '病毒', '<em>Anatid herpesvirus 1</em>', 'Duck viral enteritis（duck plague）', '鴨病毒性腸炎（鴨瘟）', '成鴨為主；全身出血、小腸環狀帶出血、食道與泄殖腔偽膜；核內包涵體。', 'dvevirus', 'DVE', 'Duck viral enteritis（duck plague）'),
    (22, '病毒', 'Waterfowl parvovirus（GPV／MDPV）', "Derzsy's disease", '水禽小病毒感染症', '垂直傳播；5 週內幼鵝幼鴨死亡率 45–100%；耐過鴨短嘴、舌外露；嗜鹼性核內包涵體。', 'parvovirus', None, None),
    (22, '病毒', 'Goose hemorrhagic polyomavirus', 'Hemorrhagic nephritis enteritis of geese', '鵝出血性腎炎腸炎', '4–10 週齡鵝、冬天；腎炎、內臟痛風、血便；<strong>無包涵體</strong>。', 'hneg', 'HNEG', 'Hemorrhagic nephritis enteritis of geese'),
    (22, '病毒', 'Tembusu virus（<em>Flavivirus</em>）', 'Tembusu virus infection', '坦布蘇病毒感染症', '蚊媒；產蛋鴨產蛋驟降、卵泡出血破裂、神經症狀；無疫苗。', 'tmuv', 'TMUV', 'Tembusu virus'),
    (23, '細菌', '<em>Staphylococcus aureus</em>', 'Staphylococcosis', '葡萄球菌症', '皮膚黏膜正常菌叢，傷口、肚臍、免疫抑制時入侵；關節炎、骨髓炎、趾瘤症、壞疽性皮膚炎、敗血症。', 'trans', None, None),
    (24, '細菌', '<em>Salmonella</em> Pullorum', 'Pullorum disease', '雛白痢', '無運動性、經卵巢垂直傳播；2–3 週齡雛雞白色下痢、死亡率近 100%；成雞多無症狀帶菌。', 'pullorum', None, None),
    (24, '細菌', '<em>Salmonella</em> Gallinarum', 'Fowl typhoid', '家禽傷寒', '無運動性；主要在成禽、急性敗血症；貧血、肝腫大易碎、青銅色膽汁染色。', 'typhoid', None, None),
    (24, '細菌', '<em>Salmonella</em> Typhimurium / Enteritidis', 'Paratyphoid', '副傷寒', '有鞭毛、宿主廣；主要是公共衛生問題（屠體、蛋汙染 → 食物中毒）。', 'paratyphoid', None, None),
    (25, '細菌', '<em>Mycobacterium avium</em>', 'Avian tuberculosis', '家禽結核病', '抗酸性、生長慢；慢性消瘦；肝脾腸骨髓黃白色堅硬結節；人畜共通。', 'etiology', None, None),
    (26, '細菌', '<em>Pasteurella multocida</em>', 'Fowl cholera', '家禽霍亂', '兩端濃染、不長 MacConkey；火雞與水禽最敏感；急性出血性敗血症，慢性肉垂與關節局部感染。', 'etiology', 'FC', 'Fowl cholera'),
    (27, '細菌', '<em>Riemerella anatipestifer</em>', 'Infectious serositis（new duck disease）', '傳染性漿膜炎（新鴨病）', '4 週內幼鴨幼鵝；纖維素性心外膜炎、肝包膜炎、氣囊炎＋神經症狀；21 種血清型。', 'etiology', 'RA', 'Riemerella anatipestifer infection'),
    (28, '細菌', '<em>Avibacterium paragallinarum</em>', 'Infectious coryza', '傳染性鼻炎（可利查）', '雞唯一宿主；需要 NAD、衛星現象；臉腫、流鼻涕、肉垂水腫；發病率高死亡率低。', 'etiology', 'IC', 'Infectious coryza'),
    (28, '細菌', '<em>Bordetella avium</em>', 'Turkey coryza', '火雞可利查', '病原不是 <em>Avibacterium</em>，是這個（國考 105-2、107-2 考過）。', 'host', None, None),
    (29, '細菌', '<em>Escherichia coli</em>（APEC）', 'Colibacillosis', '大腸桿菌症', '可原發也可繼發；氣囊病、心包炎、肝包膜炎、臍炎、輸卵管炎、Hjarre\'s 肉芽腫；宿主易感性比毒力重要。', 'host', 'APEC', 'Avian pathogenic <em>E. coli</em>'),
    (30, '細菌', '<em>Clostridium colinum</em>', 'Ulcerative enteritis（quail disease）', '潰瘍性腸炎（鵪鶉病）', '鵪鶉最敏感；十二指腸深潰瘍（會穿孔）＋肝淡黃壞死；伴隨球蟲、CIA、IBD、緊迫。', 'ue', 'UE', 'Ulcerative enteritis'),
    (30, '細菌', '<em>Clostridium perfringens</em>（type A、C、G）', 'Necrotic enteritis', '壞死性腸炎', '2–5 週白肉雞；空腸迴腸偽膜（Turkish towel）；誘因是球蟲與高纖飼料。', 'ne', 'NE', 'Necrotic enteritis'),
    (30, '細菌', '<em>Clostridium botulinum</em>（家禽多 C 型）', 'Botulism', '肉毒中毒', '外毒素中毒；腳 → 翅 → 頸 → 眼瞼弛緩性麻痺；無病變；腐屍—蛆循環；溫暖月份。', 'bot', None, None),
    (30, '細菌', '<em>Clostridium septicum</em>（也可為 <em>C. perfringens</em> A、<em>S. aureus</em>）', 'Gangrenous dermatitis', '壞疽性皮膚炎', '胸腹翅腿皮膚皮下暗沉潮濕壞死、急性死亡；常是免疫抑制之後。', 'gd', 'GD', 'Gangrenous dermatitis'),
    (31, '細菌', '<em>Mycoplasma gallisepticum</em>（MG）', 'Chronic respiratory disease', '慢性呼吸器病（CRD）', '雞：囉音、咳嗽、鼻涕；火雞：傳染性鼻竇炎；合併大腸桿菌 → CCRD；冬天較嚴重。', 'mg', 'CRD', 'Chronic respiratory disease'),
    (31, '細菌', '<em>Mycoplasma synoviae</em>（MS）', 'Infectious synovitis', '傳染性滑膜炎', '跗關節與足墊腫、灰黃色黏稠滲出；氣囊炎；輕微產蛋下降與蛋殼尖端異常；台灣無核准疫苗。', 'ms', 'MS', '<em>Mycoplasma synoviae</em> infection'),
    (29, '細菌', '<em>Mycoplasma gallisepticum</em> ＋ <em>E. coli</em>', 'Complicated CRD', '複合型慢性呼吸器病', 'MG 感染後約 12–16 天對大腸桿菌易感性上升；纖維素性氣囊炎、心包炎、肝包膜炎。', 'systemic', 'CCRD', 'Complicated chronic respiratory disease（MG + <em>E. coli</em>）'),
    (33, '細菌', '<em>Chlamydia psittaci</em>', 'Avian chlamydiosis（psittacosis）', '家禽披衣菌症（鸚鵡熱）', '絕對細胞內寄生、人畜共通；鴿子最常感染；多不顯性、緊迫才發病；無疫苗。', 'etiology', None, None),
    (32, '原蟲', '<em>Eimeria</em> spp.（七種）', 'Coccidiosis', '雞球蟲症', '糞口傳播、無中間宿主；各種寄生不同腸段；血便、貧血；墊料潮濕是誘因。', 'cocsp', None, None),
    (32, '原蟲', '<em>Eimeria tenella</em>', 'Coccidiosis（cecal form）', '盲腸球蟲（雞球蟲症盲腸型）', '台灣最常見、致病性最強；盲腸出血、鮮血便、凝血塊栓子；生活史 7 天。', 'cocsp', None, None),
    (32, '原蟲', '<em>Histomonas meleagridis</em>', 'Histomoniasis（blackhead disease）', '黑頭病', '靠盲腸蟲卵與蚯蚓傳播；火雞重、雞輕；盲腸乾酪栓＋肝臟菊花狀壞死；硫磺色便。', 'bh', None, None),
    (32, '原蟲', '<em>Leucocytozoon caulleryi</em>', 'Leucocytozoonosis（white comb disease）', '住血原蟲白冠病', '庫蠓、蚋傳播；台灣春末夏初至秋季；病原性最強，貧血、喀血、全身出血斑。', 'leuco', None, None),
    (32, '原蟲', '<em>Leucocytozoon sabrazesi</em>', 'Leucocytozoonosis（chronic form）', '白冠病（慢性型）', '山坡地、河川附近雞場多為慢性；紅血球內可存 2–3 個月；長期貧血削瘦、產蛋降低。', 'leuco', None, None),
    (32, '原蟲', '<em>Leucocytozoon andrewsi</em>', 'Leucocytozoonosis（mild form）', '白冠病（輕微型）', '病原性微弱，散發、慢性、輕微貧血。', 'leuco', None, None),
]

for (w, grp, pth, den, dzh, expl, sec, abbr, abbr_full) in PATHOGENS:
    add(w, 'p2d', pth, '這是什麼病？（病名＋一句解釋）',
        [f'<strong>{dzh}</strong>（{den}）', expl], sec)
    add(w, 'd2p', den, '病原是什麼？（學名＋一句解釋）',
        [f'病原：<strong>{pth}</strong>（{dzh}）', expl], sec)
    if abbr:
        add(w, 'd2p', abbr, '全名與病原是什麼？',
            [f'<strong>{abbr_full}</strong>（{dzh}）', f'病原：<strong>{pth}</strong>', expl], sec)

# 球蟲：看寄生部位或特色 → 種
for en, ans in [
    ('Coccidia of the ceca', '<em>E. tenella</em>：盲腸出血、鮮血便、凝血塊栓子；台灣最常見、致病性最強。'),
    ('Coccidia of the duodenum / upper small intestine', '<em>E. acervulina</em>（十二指腸、白色圓形病灶、梯狀條紋）與 <em>E. praecox</em>（十二指腸、小腸上段；prepatent period 最短）。'),
    ('Coccidia of the middle small intestine', '<em>E. maxima</em>（卵囊最大）與 <em>E. necatrix</em>（小腸型致病力最強、salt and pepper、prepatent period 最長）；<em>E. mitis</em> 在中下段。'),
    ('Coccidia of the rectum / lower small intestine', '<em>E. brunetti</em>。'),
    ('Largest oocyst / smallest oocyst', '最大 <em>E. maxima</em>；最小 <em>E. mitis</em>。'),
    ('Longest / shortest prepatent period', '最長 <em>E. necatrix</em>；最短 <em>E. praecox</em>（約 83 小時）。'),
    ('Salt-and-pepper serosa, ballooning', '<em>E. necatrix</em>：小腸中段膨大、漿膜白點加出血點。'),
]:
    add(32, 'd2p', en, '是哪一種球蟲？', [ans], 'cocsp')

# ── 多處發炎：E. coli vs S. Pullorum（2026-12-21 使用者問）──
add(29, 'pair', 'Multi-organ inflammation (heart + joints): <em>E. coli</em> vs. <em>S.</em> Pullorum', '怎麼分',
    ['<strong><em>E. coli</em></strong>：各年齡；<strong>纖維素性</strong>心包炎＋肝包膜炎＋氣囊炎（表面一層白色纖維素膜）；關節炎是敗血症後遺症；MacConkey <strong>粉紅</strong>。',
     '<strong><em>S.</em> Pullorum</strong>：<strong>2–3 週齡雛雞</strong>；心、肺、肝<strong>白色結節（肉芽腫）</strong>＋跗關節腫；<strong>白色下痢</strong>、死亡近 100%；MacConkey <strong>無色</strong>。'], 'systemic')
add(29, 'term', 'Fibrinous pericarditis + perihepatitis + airsacculitis', '最常是哪個菌、前面常有什麼病',
    ['<strong>大腸桿菌</strong>（氣囊病）；常跟在 <strong>MG（CCRD）</strong>或呼吸道病毒之後；在鴨則要想 <strong>RA</strong>。'], 'systemic')
add(24, 'term', 'White nodules on heart / lung of chicks', '哪個菌', ['<em>S.</em> Pullorum（雛白痢）；國考 106-1 考過。'], 'pullorum')


# ── C 開頭的病原（2026-12-22 使用者要求；與期末專題 cgenus 同一份）──
add(13, 'cname', '<em>Candida albicans</em>', '是什麼、什麼病', ['<strong>黴菌</strong>（酵母型）→ <strong>念珠菌病</strong>；嗉囊<strong>灰白色</strong>、易剝落偽膜；長期抗菌劑後。字源：<em>albicans</em>＝變白。'], 'canagent')
add(30, 'cname', '<em>Clostridium colinum</em>', '什麼病、病變', ['<strong>潰瘍性腸炎（鵪鶉病）</strong>；小腸、盲腸<strong>鈕扣狀潰瘍</strong>＋肝<strong>淺黃色壞死斑</strong>。字源：<em>Colinus</em>＝鵪鶉屬名（≠ <em>E. coli</em>）。'], 'ue')
add(30, 'cname', '<em>Clostridium perfringens</em>', '什麼病、病變', ['<strong>壞死性腸炎</strong>；2–5 週肉雞、空迴腸 <strong>Turkish towel</strong>、跟在球蟲之後。字源：<em>perfringere</em>＝穿破。'], 'ne')
add(30, 'cname', '<em>Clostridium botulinum</em>', '什麼病、特徵', ['<strong>肉毒中毒</strong>；家禽多 <strong>C 型</strong>毒素、腐屍－蛆循環、腳 → 翅 → 頸 → 眼瞼弛緩性麻痺、<strong>無病變</strong>。字源：<em>botulus</em>＝香腸。'], 'bot')
add(30, 'cname', '<em>Clostridium septicum</em>', '什麼病、誘因', ['<strong>壞疽性皮膚炎</strong>；<strong>免疫抑制後</strong>（IBD、CIA）；常合併 <em>C. perfringens</em>、葡萄球菌。字源：<em>septic</em>＝腐敗。'], 'gd')
add(30, 'cname', '<em>Clostridium tetani</em>', '是家禽肉毒的病原嗎', ['<strong>不是</strong>，它是<strong>破傷風</strong>；家禽肉毒是 <em>C. botulinum</em>（國考 112-2 #25）。'], 'bot')
add(33, 'cname', '<em>Chlamydia psittaci</em>', '是什麼、什麼病', ['<strong>細菌</strong>，但<strong>絕對細胞內寄生</strong> → <strong>家禽披衣菌症（鸚鵡熱）</strong>；人畜共通、鴿最常感染、四環素。字源：<em>Psittacus</em>＝鸚鵡。'], 'etiology')
add(33, 'cname', '<em>Chlamydia gallinacea</em>', '是什麼', ['<strong>雞自己的披衣菌</strong>（另一菌種，不是 <em>C. psittaci</em> 的基因型）。字源：<em>gallina</em>＝母雞。'], 'host')
add(33, 'cname', '<em>Chlamydophila psittaci</em>', '和講義哪個名字一樣', ['＝<em>Chlamydia psittaci</em>，<strong>舊屬名</strong>；國考舊題常用。'], 'etiology')
add(32, 'cname', '<em>Culicoides</em>', '是什麼、傳什麼', ['<strong>庫蠓（糠蚊）</strong>，是<strong>病媒</strong>不是病原 → 傳<strong>白冠病</strong>（<em>Leucocytozoon caulleryi</em>）。'], 'leuco')
add(22, 'cname', '<em>Culex</em>', '是什麼、傳什麼', ['<strong>家蚊</strong>，病媒 → 傳<strong>坦布蘇病毒</strong>（台灣 2019 環帶庫蚊）。'], 'tmuv')
add(30, 'cname', '鵪鶉病（Quail disease）', '病原學名', ['<em>Clostridium <strong>colinum</strong></em>（潰瘍性腸炎）。'], 'ue')
add(30, 'cname', 'Turkish towel', '哪個病、哪隻菌', ['<strong>壞死性腸炎</strong>，<em>C. <strong>perfringens</strong></em>。'], 'ne')
add(30, 'cname', 'Limberneck（軟頸病）', '哪個病、哪隻菌', ['<strong>肉毒中毒</strong>，<em>C. <strong>botulinum</strong></em>。'], 'bot')
