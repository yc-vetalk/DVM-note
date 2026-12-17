# -*- coding: utf-8 -*-
"""豬病學期末考古頁（108、111 學年葉光勝老師期末考）。
用法（repo 根目錄）：python3 讀書筆記/scripts/swine_page_builder/kaogu/build_kaogu_final.py
產生 讀書筆記/scripts/course_tools/豬病學/期末考古.src，再呼叫 assemble_page.py 組成 DVM-note/大四上/豬病學/期末考古.html。
圖片在 DVM-note/大四上/豬病學/img/期末考古/（原卷整頁 y108_pN、y111_pN；108 第 1 頁已遮學號姓名；題目附圖 fig_*）。
答案都不是官方答案：依講義判斷，並註明考卷上學長姐的手寫記號；不確定標「⚠ 待確認」。"""
import os, subprocess, html
W9, W10, W11, W14, W15 = ('week09_細菌性疾病III.html', 'week10_細菌性疾病IV.html', 'week11_豬隻生產醫學.html',
                          'week14_營養與其他原因疾病.html', 'week15_寄生蟲黴菌與黴菌毒素.html')
P9, P10, P11, P14, P15 = 'pdf/細菌性疾病III.pdf', 'pdf/細菌性疾病IV.pdf', 'pdf/豬隻生產醫學.pdf', 'pdf/營養與其他原因疾病.pdf', 'pdf/寄生蟲黴菌與黴菌毒素.pdf'
def L(page, sec, text): return f'<a href="{page}#section-{sec}">{text}</a>'
def pg(pdf, n, label=None): return f'<a class="pdf-link" href="{pdf}#page={n}">{label or "p." + str(n)}</a>'
NOT = '<span class="lv lv-skim">今年講義尚未涵蓋</span> '
CHK = '<strong style="color:var(--amber-700)">⚠ 待確認</strong>'
FIG = 'img/期末考古/'

# (題號, 題幹, [選項], 答案, 詳解HTML, 附圖或None)
Y111 = [
 (1, '豬隻的疥癬（sarcoptic mange）感染，從豬的哪一個位置刮取檢體，有較高的機會可觀察到豬疥癬蟲（<em>Sarcoptes scabiei</em> var. <em>suis</em>）蟲體？',
  ['足部（foot）', '內耳表面（internal surface of ear）', '尾巴（tail）', '鼻部（nose）'], 'B',
  f'(B) 對：大部分蟎活動集中在耳朵內面，刮耳內面蟎最多（寄生蟲講義 {pg(P15,68)}、{pg(P15,80)}；{L(W15,"mange","第 15 週")}）。(A)(C)(D) 不是蟎最多的部位；前腳後側是早期病變處，但刮取仍以耳內為佳（{pg(P15,75)}）。', None),
 (2, '若在豬場看到許多仔豬有陰戶腫大等症狀，如下圖所示。可合理懷疑餵飼母豬的飼料可能污染了某一種黴菌毒素（mycotoxin），下列相關敘述何者正確？',
  ['此黴菌毒素應該是 ochratoxin', '此黴菌毒素應該是 trichothecenes', '該黴菌毒素會造成平滑肌收縮', '此黴菌毒素具有類似動情素（estrogen）的功能'], 'D',
  f'考卷 A、B、C 被叉掉。(D) 對：zearalenone（F-2）有動情素作用；母豬吃到時仔豬外陰水腫（{pg(P15,151)}–{pg(P15,153)}；{L(W15,"zea","第 15 週")}）。(A) ochratoxin 是腎毒素。(B) trichothecenes 是拒食、皮膚黏膜刺激。(C) 平滑肌收縮是麥角。', 'fig_vulva.jpg'),
 (3, '豬球蟲感染（swine coccidiosis）出現臨床症狀最常見日齡為何？', ['出生三日內', '7–14 日', '21–28 日', '35–42 日'], 'B',
  f'(B) 對：7–11 日齡哺乳仔豬；講義診斷寫 7–14 日齡下痢、抗生素無效要想到球蟲（{pg(P15,15)}、{pg(P15,21)}）。出生三日內要想梭菌 type C；離乳後要想大腸桿菌、沙門氏菌。', None),
 (4, '下列何者是我們常看到在國內淘汰女豬原因（reasons for culling gilt）中所佔比例最高的項目（highest percentage）？',
  ['流產（abortion）', '疾病感染（infection）', '不發情（not in heat）', '腳弱（feet weakness）'], 'C',
  f'{NOT}生殖講義還沒到。108 學年卷 Q4 的手寫筆記在「流產最高」判錯並寫「不發情」，所以本題取 (C)。{CHK}：要等生殖講義核對淘汰原因的排序。', None),
 (5, '下列圖示為腸黏膜細胞的變化，左側為正常腸道，右側為感染後的腸道，這是因為細胞內受到一種微生物感染，而刺激腺窩細胞不正常增生及不斷進行有絲分裂所致，使腸黏膜呈現腺瘤樣結構。請問與此微生物相關的敘述，何者正確？',
  ['必須在細胞內生長的格蘭氏陰性菌（an obligately intracellular Gram negative bacterium）', '只會感染豬（only infects swine）', '是一種人畜共通傳染病原（a zoonotic agent）', '此微生物應該是 <em>Brachyspira hyodysenteriae</em>'], 'A',
  f'考卷 C、D 被叉掉。圖為增生性腸病（<em>Lawsonia intracellularis</em>）。(A) 對：絕對細胞內寄生、革蘭氏陰性（細菌 IV 講義 {pg(P10,7)}）。(B) 錯：幼馬、兔、倉鼠、犬、鹿等也會感染（{pg(P10,7)}）。(C) 錯：人類從未發現（{pg(P10,10)}）。(D) 錯：<em>B. hyodysenteriae</em> 是豬赤痢，只在大腸、不造成腺窩增生（{L(W10,"pe","第 10 週")}）。', 'fig_lawsonia.jpg'),
 (6, '法國巴黎羅浮宮內有一幅「乞食者（The beggars）」，為荷蘭畫家 Pieter Bruegel de Oude 的作品。其實畫作描述了在「聖安東尼之火（Saint Anthony\'s fire）」中的倖存者乞討為生的悲慘生活。其實「聖安東尼之火」，就是吃的東西受到一種黴菌毒素的污染。若我們觀察到豬隻有跛行、四肢末端缺血等現象，仔豬尾巴、耳朵與後肢自膝關節以下因壞疽而掉落，與此畫作內的人物也有類似之處。請問與此黴菌或其毒素相關的敘述，下列何者正確？',
  ['此黴菌毒素會刺激動情素（estrogen）釋放', '此黴菌為 <em>Fusarium graminearum</em>', '此黴菌黑色狹長的 sclerotium 會產生黴菌毒素', '此黴菌主要感染的農作物為玉米（corn）'], 'C',
  f'考卷 A、B 被叉掉。麥角中毒（ergotism）。(C) 對：<em>Claviceps purpurea</em> 侵入子房形成深色長條菌核（sclerotium），產生生物鹼（{pg(P15,141)}；{L(W15,"ergot","第 15 週")}）。(A)(B) 是 zearalenone 與其產生菌。(D) 錯：麥角主要感染黑麥、燕麥、小麥（{pg(P15,141)}）；玉米是 zearalenone、fumonisin。', 'fig_beggars.jpg'),
 (7, '下列何種病原主要造成豬化膿性腦膜炎（suppurative meningitis），慢性感染會造成增殖性瓣膜性心內膜炎（proliferative valvular endocarditis）？',
  ['<em>Mycoplasma hyosynoviae</em>', '<em>Brachyspira hyodysenteriae</em>', '<em>Streptococcus suis</em> type II', '<em>Leptospira</em>'], 'C',
  f'(C) 對：<em>S. suis</em> 造成敗血症、腦膜炎、多發性關節炎、漿膜炎與瓣膜性心內膜炎，以第 2 型為主（細菌 IV 講義 {pg(P10,40)}、{pg(P10,42)}；國考 104-1 #8 同題）。', None),
 (8, '下列何者可用來治療因子宮收縮不全所引起之分娩障礙，或者胎盤（placenta）滯留於子宮內時？', ['prostaglandin', 'azaperone', 'oxytocine', 'estradiol'], 'C',
  f'{NOT}(C) 對：oxytocin 促進子宮收縮（108 學年 Q10「oxytocin 常用來治療子宮收縮不全…」為正確）。(A) PGF2α 用於分娩同期化（本卷 Q19）。(B) azaperone 是豬用鎮靜劑。(D) estradiol 不用於此。', None),
 (9, '下列那一種藥物不適合治療黴漿菌的感染？（Which drug is not suitable for treating mycoplasmal infections）', ['tylosin', 'tiamulin', 'lincomycin', 'penicillin'], 'D',
  f'(D) 對：黴漿菌沒有細胞壁，作用在細胞壁的 penicillin 無效（細菌 III 講義 {pg(P9,4)}；{L(W9,"myco","第 9 週")}）。tylosin、tiamulin、lincomycin 作用在核糖體，可用。', None),
 (10, '豬飼料中缺乏那一種礦物質時，如下圖所示，豬隻在患病處表皮會增厚，形成皺褶、裂隙與鱗屑，誘發豬隻的皮膚角化不全症（parakeratosis）？',
  ['鈣（calcium）', '鎂（magnesium）', '銅（copper）', '鋅（zinc）'], 'D',
  f'(D) 對：鋅（相對缺乏，常因飼料鈣過高或植酸過多）（營養講義 {pg(P14,105)}–{pg(P14,108)}；{L(W14,"minerals","第 14 週")}）。鈣過高反而誘發缺鋅。', 'fig_zinc_pig.jpg'),
 (11, '豬隻食鹽中毒（salt poisoning）的原因是為攝取的水分太少所導致，在豬隻腦部可發現下列何種炎症細胞浸潤？', ['B cells', 'T cells', 'basophils', 'eosinophils'], 'D',
  f'(D) 對：嗜酸性球腦膜腦炎（{pg(P14,138)}；{L(W14,"salt","第 14 週")}）。', None),
 (12, '下列敘述，何者錯誤？', ['豬的動情週期（estrus cycle）約 21 天', '一般說來，女豬約 5–6 個月才會發身（puberty）', '豬的懷孕期約 114–115 天', '當豬隻站立不動、耳朵豎立、可被騎乘（mount）時，是處於動情前期（proestrus）'], 'D',
  f'{NOT}(D) 錯：站立不動、可被騎乘是<strong>動情期（estrus）</strong>的站立發情，不是動情前期；考卷上 proestrus 被劃掉。營養講義的背壓試驗提到站立反應 ≥10 秒＝接受交配（{pg(P14,61)}）。(A)(B)(C) 為一般生殖數字，等生殖講義核對。', None),
 (13, '有關豬肺炎黴漿菌（<em>Mycoplasma hyopneumoniae</em>）所引起的豬黴漿菌肺炎，下列敘述何者錯誤？',
  ['病原可透過直接接觸或飛沫傳播', '易受到二次病原感染', '高感染率及高死亡率', '所有年齡豬隻都可能感染'], 'C',
  f'考卷 C 被叉掉。(C) 錯：高感染率、<strong>低</strong>死亡率（細菌 III 講義 {pg(P9,6)}；國考 108-2 #3 同題）。', None),
 (14, '弓蟲（<em>Toxoplasma gondii</em>）在豬隻體內不會出現下列何項發育階段的蟲體？', ['緩殖體（bradyzoite）', '囊體（cyst）', '卵囊（oocyst）', '速殖體（tachyzoite）'], 'C',
  f'(C) 對：豬體內只有速殖體、緩殖體、囊體；卵囊只在貓（{pg(P15,41)}；國考 104-1 #1 同題）。', None),
 (15, '豬隻心臟病變區呈現蒼白，並可發現心外膜下層及心肌出血，這是所謂的豬隻桑葚心（mulberry heart）的病變，請問最主要的原因可能是下列何者缺乏？',
  ['蛋白質', '維生素 E 及硒', '鈣及維生素 D', '維生素 A 及 D'], 'B', f'(B) 對（營養講義 {pg(P14,123)}；{L(W14,"vite","第 14 週")}）。', None),
 (16, '請問正常豬隻分娩約幾個小時可完成，若超過太長時間，仍未完成整個分娩過程，可能有難產現象？', ['0.5', '2.5', '3', '4.5'], 'B',
  f'{NOT}一般母豬分娩平均約 2–3 小時（教科書常寫平均約 2.5 小時），所以取 (B)；(C) 3 小時也接近。{CHK}：考卷沒有手寫答案，等生殖講義核對老師給的數字。', None),
 (17, '以下圖片：左：是從屠宰場地面所拍，這是從一隻豬的病變小腸取出的一種寄生蟲成蟲，長度可達 15–30 cm。右：在這隻豬的肝臟，可見乳白色斑點（milky spot），與此寄生蟲有關的敘述，何者正確？',
  ['需有中間宿主蚯蚓（requires intermediate host earth worm）傳播', '其蟲卵由糞便排出（eggs are passed in feces）', '可藉由皮膚穿透以感染豬隻（can infect swine by skin penetration）', '幼蟲成熟期約 9 個月（the patency of larvae is about 9 months）'], 'B',
  f'考卷「糞便」被圈、A、C、D 被叉掉。圖為豬蛔蟲。(B) 對：成蟲在小腸產卵，隨糞排出（{pg(P15,110)}）。(A)(C)(D) 都是<strong>豬腎蟲</strong>的特徵：蚯蚓運輸宿主、經皮感染、9–12 個月成熟（{pg(P15,87)}、{pg(P15,91)}）；蛔蟲 40–53 天就產卵。', 'fig_ascaris.jpg'),
 (18, '若豬隻走路呈現鵝行步伐（goose stepping gait），有可能是因為下列何種成分缺乏所導致？', ['泛酸（pantothenic acid）', '維他命 D（vitamin D）', '生物素（biotin）', '維他命 A（vitamin A）'], 'A',
  f'(A) 對（營養講義 {pg(P14,135)}）。biotin 是蹄裂；Vit A 是小眼症。', None),
 (19, '豬場為了使豬隻分娩可在同一時間，常會注射以下何者來誘導同期化？（Which is used to induce birth for synchronization purpose）', ['azaperone', 'oxytocin', 'prostaglandin F<sub>2α</sub>', 'estradiol'], 'C',
  f'{NOT}(C) 對：PGF2α（或類似物 cloprostenol）溶解黃體，懷孕後期注射可誘導分娩、讓分娩集中（補充）。oxytocin 用於分娩中子宮收縮不全（Q8）。', None),
 (20, '下列何種黴菌毒素會刺激皮膚（skin irritation）、造成豬隻嘔吐或下痢症狀（vomiting or diarrhea）？', ['aflatoxin', 'ochratoxin A', 'zearalenone', 'trichothecenes'], 'D',
  f'(D) 對：trichothecenes（DON 嘔吐拒食；T-2 刺激皮膚黏膜、胃腸炎）（{pg(P15,145)}–{pg(P15,146)}）。', None),
 (21, '使用現代化的養豬設施，例如保溫燈，可使仔豬免受風寒，雖然有利仔豬的發育生長，但也提供了豬球蟲（<em>Isospora suis</em>）在哪一個階段發育所需要的條件？',
  ['孢子生殖（sporogeny）', '脫囊（excystation）', '內生性發育（endogenous development）', '以上皆非（none of the above）'], 'A',
  f'考卷旁手寫 A。(A) 對：分娩欄 32–35°C 讓卵囊 12 小時內孢子化（{pg(P15,8)}–{pg(P15,9)}）。脫囊與內生性發育在豬體內。', None),
 (22, '懷孕母豬最適宜的溫度範圍為 10°C–21°C，正確與否？', ['正確（true）', '錯誤（false）'], 'A',
  f'(A) 對：台灣豬隻適溫表，懷孕母豬 10–21°C（生產醫學講義 {pg(P11,94)}；{L(W11,"env","第 11 週")}）。', None),
 (23, '下列何者是豬隻感染鉤端螺旋體後之症狀？', ['肺炎', '胃腸炎', '流產或死產', '多發性漿膜炎'], 'C', f'(C) 對（細菌 III 講義 {pg(P9,103)}；國考 108-2 #16 同題）。', None),
 (24, '<em>Mycoplasma suis</em> 最主要是會造成豬隻哪一種症狀？', ['肺炎（pneumonia）', '腦膜炎（meningitis）', '貧血（anemia）', '下痢（diarrhea）'], 'C',
  f'(C) 對：<em>M. suis</em> 附著紅血球 → 貧血（細菌 III 講義 {pg(P9,26)}–{pg(P9,27)}）。考卷旁的手寫「A」與講義不符，不採用；肺炎是 <em>M. hyopneumoniae</em>。', None),
 (25, '母豬在理想狀態下，應維持 weaning to estrus interval（WEI）在幾天內？', ['3', '7', '14', '21'], 'B',
  f'{NOT}(B) 對：理想 WEI 在 7 天內（多數 4–6 天發情；國考普通疾病 98-2 #31）。108 學年 Q7 同題，手寫 B。', None),
 (26, '在保育及肥育豬豬舍，若看到豬隻有消瘦、下痢情形。下痢便較黏稠，色澤不一，看起來有鮮紅、暗紅或灰暗色澤，而且含多量黏液及纖維素及壞死黏膜碎片。請問下列診斷何者最接近？',
  ['豬球蟲感染（coccidiosis）', '豬赤痢（swine dysentery）', '豬蛔蟲感染（ascariasis）', '豬弓蟲感染（toxoplasmosis）'], 'B',
  f'(B) 對：生長肥育期黏液出血性大腸炎（細菌 III 講義 {pg(P9,117)}、{pg(P9,122)}）。球蟲是 7–14 日齡哺乳仔豬。', None),
 (27, '何者為豬腎蟲（<em>Stephanurus dentatus</em>）的中間宿主（intermediate host）？', ['野鳥（wild bird）', '貓（cat）', '蚯蚓（earth worm）', '跳蚤（flea）'], 'C',
  f'(C) 對：講義寫蚯蚓為運輸宿主（{pg(P15,91)}）；國考 104-1 #15、104-2 #21 稱中間宿主。', None),
 (28, '下列何者黴菌毒素會造成肝臟細胞壞死與膽管增生？', ['aflatoxin', 'ochratoxin A', 'T-2 toxin', 'zearalenone'], 'A', f'(A) 對（{pg(P15,135)}；國考 107-1 #11 同題）。', None),
 (29, '豬的胃食道部潰瘍（ulceration of the <em>pars esophagea</em>）與下列何者最無關？',
  ['注射 somatotropin（injecting somatotropin）', '豬幽門桿菌感染（<em>Helicobacter suis</em> infection）', '使用糖質類固醇（using glucocorticoids）', '基因的感受性（genetic susceptibility）'], 'C',
  f'考卷「無」被圈、B、D 被叉掉。(C) 對：糖質類固醇不在講義危險因子表中；somatotropin、<em>Helicobacter</em>、遺傳都在（營養講義 {pg(P14,77)}；國考普通疾病 104-1 #31 同題）。', None),
 (30, '女豬的發身須有瘦體素（leptin）存於體內，當做一種許可發身的訊息因子，此敘述正確與否？', ['正確（true）', '錯誤（false）'], 'A',
  f'{NOT}(A) 對：leptin 反映體脂與能量狀態，是啟動青春期的許可性訊號（permissive signal）（補充）。', None),
]

Y108 = [
 (1, '要診斷豬隻的疥癬（sarcoptic mange）感染，從豬的哪一個位置刮取檢體，有較高的機會可觀察到豬疥癬蟲蟲體？', ['足部', '內耳表面', '尾巴', '鼻部'], 'B', '同 111 學年 Q1。', None),
 (2, '若您在豬場看到許多仔豬有陰戶腫大等症狀，如下圖所示。若排除其他感染病原，可合理懷疑餵飼母豬的飼料可能污染下列哪一種毒素？', ['aflatoxin', 'trichothecenes', 'ochratoxin', 'zearalenone'], 'D', '同 111 學年 Q2（考卷手寫 D、F2）。', 'fig_vulva.jpg'),
 (3, '豬球蟲感染出現臨床症狀最常見日齡為何？', ['出生三日內', '7–14 日', '21–28 日', '35–42 日'], 'B', '同 111 學年 Q3。', None),
 (4, '「流產」是我們常看到在國內淘汰女豬原因中所佔比例最高的。以上敘述正確與否？', ['正確', '錯誤'], 'B',
  f'{NOT}考卷手寫 B，旁註「不發情」，表示比例最高的是不發情。{CHK}。111 學年 Q4 同一考點。', None),
 (5, '下列圖示為腸黏膜細胞的變化，這是因為細胞內受到一種微生物感染，而刺激腺窩細胞不正常增生及不斷進行有絲分裂所致，使腸黏膜呈現腺瘤樣結構。請問最有可能是受哪一種微生物感染？',
  ['<em>Salmonella</em> Choleraesuis', '<em>Brachyspira hyodysenteriae</em>', '<em>Lawsonia intracellularis</em>', '<em>Brucella suis</em>'], 'C',
  f'(C) 對：增生性腸病（細菌 IV 講義 {pg(P10,12)}、{pg(P10,16)}）。111 學年 Q5 同圖改問病原特性。', 'fig_lawsonia.jpg'),
 (6, '「分娩及保育階段是豬場飼養管理正常之重心所在」，此敘述正確與否？', ['正確', '錯誤'], 'A',
  f'(A) 對（考卷手寫 A）：生產醫學講義第一大段就是哺乳與保育豬管理，離乳後第 1 週是生產循環的關鍵期（{pg(P11,45)}；{L(W11,"nursery","第 11 週")}）。', None),
 (7, '母豬在理想狀態下，應維持 weaning to estrus interval（WEI）在幾天內？', ['3', '7', '14', '21'], 'B', f'{NOT}同 111 學年 Q25。', None),
 (8, '下圖是在法國巴黎羅浮宮內的一幅「乞食者（The beggars）」，畫作描述了在「聖安東尼之火」中的倖存者乞討為生的悲慘生活。想想看，若觀察到豬隻有跛行、四肢末端缺血等現象。仔豬後肢自膝關節以下因壞疽而掉落，是否與此畫作也有類似之處。其實「聖安東尼之火」，就是吃的東西受到下列何者的污染？',
  ['aflatoxin', 'ergot alkaloids', 'ochratoxin', 'trichothecenes'], 'B', f'(B) 對：麥角生物鹼（{pg(P15,143)}）。111 學年 Q6 同畫改問麥角的特性。', 'fig_beggars.jpg'),
 (9, '下列哪一種血清型是過去台灣在 2000–2003 年自屠宰場的豬隻屠體表面所分離的沙門氏菌中，分離率最高的沙門氏菌血清型（Chen et al., <em>J. Food Prot.</em>, 2006, 69: 647-648）？', ['Anatum', 'Choleraesuis', 'Derby', 'Typhimurium'], 'C',
  f'{NOT}屠宰衛生相關，今年沒有這份講義。考卷紅筆手寫 C（Derby）；國內屠體調查常見 Derby、Anatum 等血清型。{CHK}。', None),
 (10, 'Oxytocin 常用來治療子宮收縮不全所引起之分娩障礙，或者胎盤滯留子宮內異物之排除。以上敘述正確與否？', ['正確', '錯誤'], 'A', f'{NOT}同 111 學年 Q8。', None),
 (11, '有一種病原感染豬隻後可見到腦膜炎的症狀，例如站立不穩、角弓反張、抽搐或眼球震顫等現象。或者感染關節，造成化膿性關節炎。此病原也會感染人類，是一種新興的人畜共通傳染病原。請問下列敘述何者正確？',
  ['此病原為螺旋體', '此病原在血液培養基不會造成溶血', 'suilysin 為 virulence factor 之一', '此病原的觸酶（catalase）反應為陽性'], 'C',
  f'<em>S. suis</em>。(C) 對：suilysin 是毒力因子（細菌 IV 講義 {pg(P10,56)}）。(A) 錯：是球菌。(B) 錯：α 溶血（{pg(P10,42)}）。(D) 錯：鏈球菌 catalase 陰性（{pg(P10,41)}）。考卷手寫與此相同。', None),
 (12, '下列何種原因與豬隻互咬尾巴之情形比較沒有太大的相關性？', ['豬欄內飼養密度過高', '環境溫度不良', '通風不良', '給與高蛋白飼料'], 'D',
  f'(D) 對：營養不均衡（不足）才是誘因（營養講義 {pg(P14,18)}、{pg(P14,20)}；國考普通疾病 106-2 #30 同題）。', None),
 (13, '如下圖所示，豬隻耳朵多病變處表皮增厚，形成皺褶、裂隙與鱗屑。這可能是豬飼料中缺乏那一種礦物質時，而誘發豬隻的皮膚角化不全症（parakeratosis）？', ['鈣', '鎂', '銅', '鋅'], 'D', f'(D) 對（{pg(P14,105)}–{pg(P14,107)}）。', 'fig_zinc_ear.jpg'),
 (14, '豬食鹽中毒在腦部可引起何種炎症細胞浸潤？', ['B cells', 'T cells', 'basophils', 'eosinophils'], 'D', '同 111 學年 Q11。', None),
 (15, '下列敘述，何者錯誤？', ['當豬隻站立不動、耳朵豎立、可被騎乘（mount）時，是處於動情前期（proestrus）', '一般說來，女豬約 5–6 個月才會發身（puberty）', '豬的懷孕期約 114–115 天', '豬的動情週期（estrus cycle）約 21 天'], 'A',
  f'{NOT}同 111 學年 Q12（選項順序不同，這裡是 A）。考卷手寫 A。', None),
 (16, '下列何者為豬球蟲（<em>Isospora suis</em>）感染性卵囊的特徵？', ['卵囊內含有 4 個胞子囊，每個胞子囊內含 2 個胞子蟲', '卵囊內含有 2 個胞子囊，每個胞子囊內含 4 個胞子蟲', '無胞子囊，卵囊內含有 8 個胞子蟲', '無胞子囊，卵囊內含有 4 個胞子蟲'], 'B',
  f'(B) 對（{pg(P15,9)}；國考 105-1 #15 同題）。(A) 是 <em>Eimeria</em>。', None),
 (17, '假設您在保育及肥育豬豬舍，看到豬隻有消瘦、下痢情形。下痢便較黏稠，色澤不一，看起來有鮮紅、暗紅或灰暗色澤，而且含多量黏液及纖維素及壞死黏膜碎片。請問下列診斷何者最接近？',
  ['swine erysipelas', 'swine brucellosis', 'greasy pig disease', 'swine dysentery'], 'D', '同 111 學年 Q26（選項改成英文病名）。', None),
 (18, '弓蟲（<em>Toxoplasma gondii</em>）在豬隻體內不會出現下列何項發育階段的蟲體？', ['緩殖體（bradyzoite）', '囊體（cyst）', '卵囊（oocyst）', '速殖體（tachyzoite）'], 'C', '同 111 學年 Q14。', None),
 (19, '何者為豬肺蟲（<em>Metastrongylus</em>）與豬腎蟲（<em>Stephanurus dentatus</em>）的中間宿主？', ['野鳥', '貓', '蚯蚓', '跳蚤'], 'C',
  f'(C) 對：豬腎蟲以蚯蚓為運輸宿主（{pg(P15,91)}）；豬肺蟲以蚯蚓為中間宿主（今年講義沒教肺蟲，補充）。', None),
 (20, '所謂豬隻桑葚心（Mulberry heart）的病變，最主要的原因可能是下列何者缺乏？', ['蛋白質', '維生素 A 及 D', '鈣與維生素 D', '維生素 E 及硒'], 'D', '同 111 學年 Q15（選項順序不同）。', None),
 (21, '以下圖片：左：是從屠宰場地面所拍，這是從一隻豬的病變小腸取出的一種寄生蟲成蟲。右：在這隻豬的肝臟，可見乳白色斑點，你覺得這隻豬應是感染了以下何者？', ['豬蛔蟲', '豬腎蟲', '豬鞭蟲', '豬旋毛蟲'], 'A',
  f'(A) 對：小腸成蟲＋乳斑肝（{pg(P15,111)}、{pg(P15,115)}）。111 學年 Q17 同圖改問特性。', 'fig_ascaris.jpg'),
 (22, '有關豬隻屠體表面微生物檢測，有一種病原細菌的檢測可當成是一種重要指標，若能降低此病原的污染，多數病原的污染也應會降低。請問以上所敘述的是以下何者？', ['<em>Staphylococcus aureus</em>', '<em>Clostridium perfringens</em>', '<em>Salmonella</em>', '<em>Campylobacter jejuni/coli</em>'], 'C',
  f'{NOT}屠宰衛生相關。考卷紅筆手寫 C；考卷題號被打叉，可能當年老師說不考或送分。{CHK}。', None),
 (23, '有關豬隻屠體表面微生物檢測的敘述，下列敘述何者正確？', ['採樣的時機點是經過火烤（singe）步驟後採樣', '每一隻豬屠體總採樣的面積為 300 平方公分', '採樣的部位分別為頰部（jowl）、背部（back）及腿臀（ham）三點', '所檢測的病原微生物主要都是造成呼吸道疾病的微生物'], 'B',
  f'{NOT}考卷紅筆手寫 B。屠體表面拭取常用三點、每點 100 cm²，共 300 cm²（補充）。{CHK}：採樣部位與時機依當年老師講義。', None),
 (24, '下列何者不是豬球蟲症在豬隻腸道常造成的病變？', ['絨毛萎縮', '出血', '壞死性腸炎', '腺窩增生'], 'B', f'(B) 對（{pg(P15,17)}；國考 107-2 #8 同題）。', None),
 (25, '哪一種寄生蟲的成蟲外表看起來為黑白相間，其幼蟲之成熟期約需 9 個月？', ['豬蛔蟲', '豬腎蟲', '豬球蟲', '豬肺蟲'], 'B', f'(B) 對：成蟲黑白斑駁、成熟 9–12 個月（{pg(P15,87)}）。', None),
 (26, '下列何種黴菌毒素主要造成肝細胞壞死與膽管增生？', ['aflatoxin', 'T-2 toxin', 'zearalenone', 'ochratoxin A'], 'A', '同 111 學年 Q28。', None),
 (27, '現代化的養豬設施及方法，例如使用保溫燈，免得仔豬受風寒，雖然有利仔豬的發育生長，但也提供了球蟲在哪一個階段發育所需要的條件？', ['sporogeny（孢子生殖）', 'excystation（脫囊）', 'endogenous development（內生性發育）', '以上皆非'], 'A', '同 111 學年 Q21。', None),
 (28, '不管是美國或者台灣所做的豬隻屠體表面微生物檢測，有一種病原細菌的分離率都比其他檢測的病原微生物高，但若完全煮熟豬肉食用，消費者應該可不用太擔心。請問以上所敘述的是以下何者？', ['<em>Staphylococcus aureus</em>', '<em>Campylobacter jejuni/coli</em>', '<em>Clostridium perfringens</em>', '<em>Salmonella</em>'], 'B',
  f'{NOT}考卷紅筆手寫 B。細菌 IV 講義提到豬是 <em>Campylobacter</em> 的常在宿主、屠體上常分離到 <em>C. coli</em>（{pg(P10,90)}；國考 113-2 #10）。{CHK}。', None),
 (29, '下列何者是豬隻感染鉤端螺旋體後之症狀？', ['肺炎', '胃腸炎', '流產或死產', '多發性漿膜炎'], 'C', '同 111 學年 Q23。', None),
 (30, '不管使用何種系統來改善豬隻的動物福祉，豬場工作人員的素質，其實才是最重要的一個決定因素。以上敘述為？', ['正確', '錯誤'], 'A',
  f'(A) 對（考卷手寫 A）：營養講義「害怕人類」與生產醫學講義都強調飼養人員的態度與行為（{pg(P14,14)}–{pg(P14,16)}；{pg(P11,103)}）。', None),
]

ESS111 = [
 ('1', '豬隻胃潰瘍（胃食道區潰瘍）的危險因子可區分為 nutrition、housing/management 以及 other 三大成因，請您就此三項中，擇一來說明即可（5 分）。另外，請說明如何預防胃潰瘍（5 分）。',
  f'骨架見{L(W14,"exam","第 14 週考試方向")}。擇一類寫 2–3 點並說明機制，例如營養：飼料太細（槌磨機、製粒）→ 胃內容物稀、排空快 → pH 梯度消失；玉米小麥較易致潰瘍、燕麥大麥有保護（{pg(P14,72)}–{pg(P14,73)}）。預防四點：避免太細、避免採食中斷、減少環境與社會緊迫、控制併發病（{pg(P14,84)}）。'),
 ('2', '請說明有哪些原因可能會造成豬隻的咬尾巴（tail biting）的行為？以及有哪些方法可預防減少這種行為？（10 分）',
  f'骨架見{L(W14,"tailbite","第 14 週咬尾")}：原因（擁擠、通風不良、飼料或飲水中斷、飼糧差、無稻草、品種；本質是缺乏口部刺激；傷口與血使啃咬升級）；預防（玉米穗、土壤、可咀嚼物；通風溫度空間飼槽飲水；移出受傷豬與咬尾豬；斷尾是最後手段）（{pg(P14,18)}–{pg(P14,22)}）。'),
 ('3', '在豬隻球蟲的診斷上，請分別就臨床症狀、顯微組織病理檢查、以及糞便檢查三項，說明您預期可以看到那些現象，來做為您診斷為球蟲感染的依據（若您願意畫圖加強說明也可以）。（10 分）',
  f'骨架見{L(W15,"exam","第 15 週考試方向")}：臨床（7–11 日齡、黃灰糊狀到水樣、酸奶臭、發病率高死亡率中等、抗生素無效）；組織（絨毛萎縮融合、腺窩增生、壞死性腸炎、上皮內各期蟲體、成對第一型裂殖子）；糞檢（糊狀便浮游、卵囊 2×4、hazy body，症狀後 2–3 天高峰）（{pg(P15,15)}–{pg(P15,22)}）。'),
 ('4', '在豬場這個層面，生物安全（biosecurity）須注意哪些事情？（10 分）',
  f'骨架見{L(W11,"exam","第 11 週問答方向")}：六大要點各寫 2–3 個做法（{pg(P11,64)}–{pg(P11,86)}）。'),
]
ESS108 = [
 ('1', '請說明造成豬隻胃潰瘍（胃食道區潰瘍）的危險因子（risk factors）有哪些？（10 分）', f'同 111 學年問答 1，本年要三類都寫（{pg(P14,77)}）。'),
 ('2', '請說明有哪些原因可能會造成豬隻的咬尾巴（tail biting）的行為？以及有哪些方法可預防減少這種行為？（10 分）', '同 111 學年問答 2。'),
 ('3', '在豬隻球蟲的診斷上，請分別就臨床症狀、顯微組織病理檢查、以及糞便檢查三項，說明您預期可以看到那些現象。（10 分）', '同 111 學年問答 3。'),
 ('4', '請說明豬黴漿菌肺炎（Mycoplasmal pneumonia of swine, MPS）的特性（5 分）。',
  f'細菌 III 講義 {pg(P9,6)} 的七點：慢性呼吸道病、空氣散佈、所有年齡、30–90% 高感染率低死亡率、降低生長與換肉率、破壞纖毛上皮、易二次感染；可補充無細胞壁 → β-lactam 無效（{L(W9,"mps","第 9 週")}）。'),
 ('5', '危害分析與重點管制（hazard analysis and critical control point, HACCP）有 7 項要點，請敘述之（5 分）。',
  f'{NOT}考卷題號被打叉，可能當年不考。七原則（補充，考卷旁紅字同）：1. 危害分析；2. 決定重要管制點（CCP）；3. 建立管制界限；4. 建立監測系統；5. 建立矯正措施；6. 建立確認（驗證）程序；7. 建立文件與紀錄。'),
]

def card(yr, q):
    n, stem, opts, ans, exp, fig = q
    tf = len(opts) == 2
    neg = any(k in stem for k in ('錯誤', '不是', '不會', '最無關', '不適合', '比較沒有'))
    tag = f'{yr} 學年 Q{n}（單選{"・是非" if tf else ""}{"，問「否定」" if neg else ""}，2 分）'
    figh = f'\n        <div class="figure"><img src="{FIG}{fig}" alt="考卷附圖" loading="lazy"><div class="figure-caption">考卷附圖</div><div class="figure-source">來源：{yr} 學年期末考卷照片（學長姐提供）</div></div>' if fig else ''
    lis = ''.join(f'\n          <li>({c}) {o}</li>' for c, o in zip('ABCD', opts))
    return f'''      <div class="quiz-item exam-card">
        <span class="quiz-type quiz-type-mcq">{tag}</span>
        <div class="quiz-q">{stem}</div>{figh}
        <ul class="quiz-options">{lis}
        </ul>
        <details class="quiz-reveal">
          <summary></summary>
          <div class="quiz-answer correct">答案（非官方）：({ans})</div>
          <p class="quiz-explain">{exp}</p>
        </details>
      </div>'''
def ess(yr, q):
    n, stem, exp = q
    return f'''      <div class="quiz-item exam-card">
        <span class="quiz-type quiz-type-short">{yr} 學年 問答 {n}（手寫）</span>
        <div class="quiz-q">{stem}</div>
        <details class="quiz-reveal">
          <summary></summary>
          <div class="quiz-answer correct">答題骨架（非官方）</div>
          <p class="quiz-explain">{exp}</p>
        </details>
      </div>'''
def photos(tag, n, yr):
    imgs = ''.join(f'<div class="figure"><img src="{FIG}{tag}_p{i}.jpg" alt="{yr} 學年期末考卷第 {i} 頁" loading="lazy"><div class="figure-caption">第 {i} 頁</div></div>' for i in range(1, n + 1))
    return f'<details class="study-note" style="margin:1rem 0"><summary style="cursor:pointer;font-weight:700">展開原卷照片（{n} 頁）</summary>{imgs}</details>'

HEAD = '''@@meta dir=DVM-note/大四上/豬病學
@@meta template=week07_細菌性疾病II.html
@@meta file=期末考古.html
@@meta pdfpages=0
@@meta crumb=期末考古
@@meta title=豬病學：期末考古（108、111 學年）
@@meta h1=豬病學期末考古：108、111 學年
@@meta subtitle=葉光勝老師兩場期末考：單選 30 題×2 分＋問答 40 分。題目照原卷呈現，答案與詳解依今年講義整理（非官方），兩場重複考點很多。
@@meta source=108、111 學年豬病學期末考卷照片（學長姐提供；108 學年卷有手寫答案與一頁打字參考答案）
@@meta pdf=細菌性疾病III.pdf
@@meta imgdir=期末考古
@@meta prefix=y
@@meta subject=豬病學
@@meta semester=大四上
@@meta week=16
@@meta weekTitle=期末考古（108、111 學年）
@@meta kw=期末考古 考古題 葉光勝 108 111 學年 單選 問答 疥癬 zearalenone 球蟲 Lawsonia 麥角 乞食者 S. suis 鋅 角化不全 食鹽中毒 桑葚心 蛔蟲 乳斑肝 腎蟲 胃潰瘍 咬尾 生物安全 HACCP 黴漿菌肺炎 WEI leptin 淘汰女豬
@@meta date=2026-12-17
'''

def build():
    rep = [('疥癬刮取部位：內耳表面', 'Q1', 'Q1'), ('陰戶腫大 → zearalenone', 'Q2', 'Q2'), ('球蟲發病日齡 7–14 日', 'Q3', 'Q3'),
           ('淘汰女豬原因（不發情）', 'Q4', 'Q4'), ('增生性腸病圖（<em>Lawsonia</em>）', 'Q5', 'Q5'), ('乞食者名畫 → 麥角', 'Q6', 'Q8'),
           ('<em>S. suis</em>（腦膜炎）', 'Q7', 'Q11'), ('oxytocin 治子宮收縮不全', 'Q8', 'Q10'), ('鋅缺乏角化不全（附圖）', 'Q10', 'Q13'),
           ('食鹽中毒 → 嗜酸性球', 'Q11', 'Q14'), ('生殖數字錯誤選項（proestrus）', 'Q12', 'Q15'), ('弓蟲在豬體內無卵囊', 'Q14', 'Q18'),
           ('桑葚心 → Vit E／硒', 'Q15', 'Q20'), ('蛔蟲圖＋乳斑肝', 'Q17', 'Q21'), ('球蟲孢子生殖與保溫', 'Q21', 'Q27'),
           ('鉤端 → 流產死產', 'Q23', 'Q29'), ('WEI 7 天內', 'Q25', 'Q7'), ('豬赤痢病例描述', 'Q26', 'Q17'), ('豬腎蟲中間宿主蚯蚓', 'Q27', 'Q19'),
           ('黃麴毒素 → 肝壞死膽管增生', 'Q28', 'Q26'), ('問答：胃潰瘍危險因子', '問答 1', '問答 1'), ('問答：咬尾原因與預防', '問答 2', '問答 2'),
           ('問答：球蟲診斷三面向', '問答 3', '問答 3')]
    reprows = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in rep)
    s = HEAD + f'''@@group 總覽
@@sec abstract|⭐|總覽與出題特色|總覽與出題特色
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ul>
          <li>兩場都是葉光勝老師出題：<strong>單選 30 題 × 2 分＝60 分＋問答 40 分</strong>；題目多為中英對照，選擇題常附照片（陰戶腫大、腸黏膜腺瘤樣、名畫〈乞食者〉、角化不全、蛔蟲與乳斑肝）。</li>
          <li><strong>兩場重複很多</strong>（見<a href="#section-repeat">重複考點表</a>）：111 學年 30 題中約 20 題在 108 學年出現過（有些改成問病原特性）；問答題胃潰瘍、咬尾、球蟲三題兩年都考。</li>
          <li><strong>答案都不是官方的</strong>：依今年講義判斷並附講義頁碼；考卷上的手寫答案與記號只當參考，和講義不符的照實寫出（例如 111 學年 Q24）。不確定的標「⚠ 待確認」。</li>
          <li>約 9 題考生殖（淘汰原因、WEI、分娩、oxytocin、PGF2α、leptin）與屠宰衛生（屠體微生物、HACCP），<strong>今年這兩份講義還沒到</strong>，詳解依現有資料寫並標「今年講義尚未涵蓋」。</li>
          <li>照片中的姓名、學號已遮蓋。</li>
        </ul>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>學年</th><th>選擇題</th><th>問答題</th><th>作答記號</th></tr></thead>
        <tbody>
          <tr><td><a href="#section-y111">111</a></td><td>單選 30 題 × 2 分（含是非 2 題）</td><td>4 題共 40 分：胃潰瘍、咬尾、球蟲診斷、生物安全</td><td>藍筆少量圈叉；問答頁手寫答案已被塗白</td></tr>
          <tr><td><a href="#section-y108">108</a></td><td>單選 30 題 × 2 分（含是非 5 題）</td><td>5 題共 40 分：胃潰瘍、咬尾、球蟲診斷、MPS 特性、HACCP</td><td>學長姐藍筆、紅筆答案與問答手寫；另附一頁打字參考答案</td></tr>
        </tbody>
      </table></div>
      <div class="alert alert-warn"><div class="alert-label">注意</div><p>題目範圍對照：細菌（第 9、10 週）、生產醫學（第 11 週）、營養與其他（第 14 週）、寄生蟲與黴菌毒素（第 15 週）；生殖與屠宰今年尚無講義。準備方式：先做本頁，再到<a href="期末國考.html">期末國考複習</a>練同主題國考題。</p></div>
@@group 111 學年
@@sec y111|📄|111 學年選擇題|111 學年期末考：選擇題（60 分）
      {photos('y111', 6, 111)}
''' + '\n'.join(card(111, q) for q in Y111) + '''
@@sec y111e|✍️|111 學年問答題|111 學年期末考：問答題（40 分）
''' + '\n'.join(ess(111, q) for q in ESS111) + f'''
@@group 108 學年
@@sec y108|📄|108 學年選擇題|108 學年期末考：選擇題（60 分）
      {photos('y108', 5, 108)}
      <div class="alert alert-info"><div class="alert-label">資訊</div><p>108 學年卷上的手寫答案是學長姐寫的，不是官方答案；本頁逐題依講義核對，兩者不同時以講義為準並註明。題號被打叉的 Q9、Q22、Q23、Q28 都是屠宰衛生題，可能當年老師宣布不考或送分。</p></div>
''' + '\n'.join(card(108, q) for q in Y108) + '''
@@sec y108e|✍️|108 學年問答題|108 學年期末考：問答題（40 分）
''' + '\n'.join(ess(108, q) for q in ESS108) + f'''
@@group 其他與整理
@@sec other|🧩|其他年份片段|其他年份片段（年份不明）
      <p>108 學年檔案最後三頁是學長姐整理的「光勝考古」參考答案與其他年份考卷截圖拼貼，年份不明，題目多和上面兩場相同：</p>
      <ul>
        <li>選擇：食因性肝病缺 <strong>Vit E／硒</strong>；過多植酸、鈣 → 角化不全缺 <strong>鋅</strong>；廚餘豬 goose stepping → <strong>泛酸</strong>；豬赤痢病原 → <strong>螺旋體</strong>；細胞質內增生、弧菌樣 → <strong><em>Lawsonia</em></strong>；上呼吸道、生殖道、消化道常在，腦膜炎與關節炎 → <strong><em>S. suis</em></strong>（serotype II）。</li>
        <li>選擇：豬關節炎的黴漿菌 → <strong><em>M. hyosynoviae</em> 與 <em>M. hyorhinis</em></strong>；與 <em>Lawsonia</em> 無關 → <strong>arthritis</strong>（regional ileitis、hose pipe gut、proliferative intestinal adenomatosis 都有關）；<em>B. hyodysenteriae</em> 病變在<strong>大腸</strong>。</li>
        <li>問答：胃潰瘍危險因子三類各 2 點（5 分）；寫一種豬的行為及可能結果（5 分，參考答案寫咬尾：原因、主因缺乏口部刺激、惡性循環、膿瘍膿血症癱瘓）；胸膜肺炎放線桿菌的致病機制（期中範圍）；MPS 特性。</li>
      </ul>
      {photos('y108', 8, 108).replace('展開原卷照片（8 頁）', '展開 108 學年檔案全部 8 頁（含參考答案與拼貼）')}
@@sec repeat|🔁|重複考點表|108 與 111 學年重複考點
      <div class="table-wrap"><table>
        <thead><tr><th>考點</th><th>111 學年</th><th>108 學年</th></tr></thead>
        <tbody>{reprows}</tbody>
      </table></div>
      <p>只在 111 出現：penicillin 對黴漿菌無效（Q9）、MPS 錯誤敘述（Q13）、分娩時數（Q16）、鵝步（Q18）、PGF2α 同期化（Q19）、trichothecenes（Q20）、懷孕母豬適溫（Q22）、<em>M. suis</em> 貧血（Q24）、胃潰瘍最無關（Q29）、leptin（Q30）、生物安全問答。只在 108 出現：分娩保育是管理重心（Q6）、屠宰衛生（Q9、Q22、Q23、Q28）、<em>S. suis</em> 特性（Q11）、咬尾最無關（Q12）、球蟲卵囊（Q16）、球蟲病變（Q24）、腎蟲黑白相間 9 個月（Q25）、人員素質（Q30）、MPS 特性與 HACCP 問答。</p>
      <footer class="note-footer">資料來源：108、111 學年豬病學期末考卷照片（學長姐提供，姓名學號已遮蓋）；答案與詳解為個人依講義整理，非官方答案。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
'''
    src = '讀書筆記/scripts/course_tools/豬病學/期末考古.src'
    open(src, 'w', encoding='utf-8').write(s)
    subprocess.run(['python3', '讀書筆記/scripts/course_tools/assemble_page.py', src], check=True)

if __name__ == '__main__':
    build()
