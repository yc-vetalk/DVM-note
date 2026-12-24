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
PART = '<span class="lv lv-know">答案選項在今年講義</span> '
G = '110 學年生殖講義'   # 葉光勝老師 2021-12-30「生殖系統疾病 配種豬隻的壽命」，今年沒教，只用來核對答案
CHK = '<strong style="color:var(--amber-700)">⚠ 待確認</strong>'
FIG = 'img/期末考古/'

ERGOT_ZEA = ('<div class="table-wrap"><table><thead><tr><th></th><th>麥角（ergot）</th><th>Zearalenone（F-2 毒素）</th></tr></thead><tbody>'
  '<tr><td>黴菌</td><td><em>Claviceps purpurea</em>（麥角菌）</td><td><em>Fusarium graminearum</em>（選項 B）</td></tr>'
  '<tr><td>長在哪</td><td><strong>黑麥、燕麥、小麥</strong>的穗上，長成黑色長條菌核（sclerotium，選項 C）</td><td><strong>發霉玉米</strong>（選項 D）、其他穀物、製粒飼料</td></tr>'
  '<tr><td>毒素</td><td>生物鹼：ergotamine、ergotoxine、ergometrine</td><td>zearalenone，結構像動情素</td></tr>'
  '<tr><td>機轉</td><td>血管平滑肌收縮＋內皮損傷 → 末端缺血；抑制泌乳素</td><td>結合動情素受體（選項 A 的「動情素作用」）</td></tr>'
  '<tr><td>豬的表現</td><td>跛行；尾、耳、蹄、後肢末端<strong>壞疽脫落</strong>；母豬<strong>無乳</strong></td><td>女豬外陰紅腫、陰道脫出、乳腺早熟；母豬乏情；公豬睪丸變小</td></tr>'
  '<tr><td>期末考古</td><td>111 Q6、108 Q8（名畫〈乞食者〉）</td><td>111 Q2、108 Q2（陰戶腫大照片）</td></tr>'
  '<tr><td>講義</td><td>p.141、p.143</td><td>p.150–152</td></tr>'
  '</tbody></table></div>')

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
  f'{NOT}(C) 對：{G} p.76「女豬淘汰的原因」圓餅圖（國內資料）：<strong>不發情 35%</strong>、屢配不孕 17%、腳弱 15%、其他 13%、疾病 11%、假懷孕 6%、<strong>流產 3%</strong>。同講義 p.82：女豬與第一胎母豬比老母豬更常因<strong>乏情（anestrus）</strong>被淘汰；<strong>流產不是主要淘汰原因，通常不到所有淘汰的 3%</strong>。(A) 流產只佔 3%，是陷阱（108 學年 Q4 就考「流產最高」是錯的）。(B) 疾病 11%。(D) 腳弱 15%，是第三名。', None),
 (5, '下列圖示為腸黏膜細胞的變化，左側為正常腸道，右側為感染後的腸道，這是因為細胞內受到一種微生物感染，而刺激腺窩細胞不正常增生及不斷進行有絲分裂所致，使腸黏膜呈現腺瘤樣結構。請問與此微生物相關的敘述，何者正確？',
  ['必須在細胞內生長的格蘭氏陰性菌（an obligately intracellular Gram negative bacterium）', '只會感染豬（only infects swine）', '是一種人畜共通傳染病原（a zoonotic agent）', '此微生物應該是 <em>Brachyspira hyodysenteriae</em>'], 'A',
  f'考卷 C、D 被叉掉。圖為增生性腸病（<em>Lawsonia intracellularis</em>）。(A) 對：絕對細胞內寄生、革蘭氏陰性（細菌 IV 講義 {pg(P10,7)}）。(B) 錯：幼馬、兔、倉鼠、犬、鹿等也會感染（{pg(P10,7)}）。(C) 錯：人類從未發現（{pg(P10,10)}）。(D) 錯：<em>B. hyodysenteriae</em> 是豬赤痢，只在大腸、不造成腺窩增生（{L(W10,"pe","第 10 週")}）。', 'fig_lawsonia.jpg'),
 (6, '法國巴黎羅浮宮內有一幅「乞食者（The beggars）」，為荷蘭畫家 Pieter Bruegel de Oude 的作品。其實畫作描述了在「聖安東尼之火（Saint Anthony\'s fire）」中的倖存者乞討為生的悲慘生活。其實「聖安東尼之火」，就是吃的東西受到一種黴菌毒素的污染。若我們觀察到豬隻有跛行、四肢末端缺血等現象，仔豬尾巴、耳朵與後肢自膝關節以下因壞疽而掉落，與此畫作內的人物也有類似之處。請問與此黴菌或其毒素相關的敘述，下列何者正確？',
  ['此黴菌毒素會刺激動情素（estrogen）釋放', '此黴菌為 <em>Fusarium graminearum</em>', '此黴菌黑色狹長的 sclerotium 會產生黴菌毒素', '此黴菌主要感染的農作物為玉米（corn）'], 'C',
  f'考卷 A、B 被叉掉。<strong>題目在講麥角中毒（ergotism）</strong>：中世紀歐洲人吃到被麥角菌汙染的黑麥麵包，四肢血管收縮、劇痛發黑（像被火燒）而壞疽脫落，當時稱「聖安東尼之火」；畫中拄拐杖、截肢的乞丐就是倖存者（背景為補充）。豬的表現一樣：跛行、四肢末端缺血，尾、耳、後肢末端壞疽掉落（{pg(P15,143)}）。<br>'
  f'(A) 錯：「刺激動情素」是 <strong>zearalenone</strong> 的特徵，麥角不會。<br>'
  f'(B) 錯：<em>Fusarium graminearum</em> 是產生 zearalenone（和 DON）的黴菌；麥角菌是 <em>Claviceps purpurea</em>。<br>'
  f'(C) 對（本題答案）：<em>Claviceps purpurea</em> 侵入穀物子房，長成深色長條的菌核（sclerotium），生物鹼（ergotamine、ergotoxine、ergometrine）就在菌核裡（{pg(P15,141)}；{L(W15,"ergot","第 15 週")}）。<br>'
  f'(D) 錯：麥角主要感染<strong>黑麥、燕麥、小麥</strong>（{pg(P15,141)}）；玉米是 zearalenone（和補充的 fumonisin）的原料。<br>'
  f'這題的陷阱是把兩個都會影響繁殖的黴菌毒素混在一起：A、B、D 三個選項其實都在描述 zearalenone。</p>{ERGOT_ZEA}<p class="quiz-explain">', 'fig_beggars.jpg'),
 (7, '下列何種病原主要造成豬化膿性腦膜炎（suppurative meningitis），慢性感染會造成增殖性瓣膜性心內膜炎（proliferative valvular endocarditis）？',
  ['<em>Mycoplasma hyosynoviae</em>', '<em>Brachyspira hyodysenteriae</em>', '<em>Streptococcus suis</em> type II', '<em>Leptospira</em>'], 'C',
  f'(C) 對：<em>S. suis</em> 造成敗血症、腦膜炎、多發性關節炎、漿膜炎與瓣膜性心內膜炎，以第 2 型為主（細菌 IV 講義 {pg(P10,40)}、{pg(P10,42)}；國考 104-1 #8 同題）。', None),
 (8, '下列何者可用來治療因子宮收縮不全所引起之分娩障礙，或者胎盤（placenta）滯留於子宮內時？', ['prostaglandin', 'azaperone', 'oxytocine', 'estradiol'], 'C',
  f'{NOT}(C) 對：{G}：胎膜滯留的處理是陰道檢查取出，並給 <strong>oxytocin 20 IU</strong>（p.53）；子宮無力（uterine inertia）是難產最常見原因，佔 37%（p.44）。但 oxytocin 要小心用：太早給反而讓前幾頭仔豬死產增加、難產比例上升（p.40–41）。(A) PGF2α 用來<strong>誘導分娩、同期化</strong>（p.38，本卷 Q19）。(B) azaperone 是鎮靜劑，用在母豬分娩時過度興奮（maternal excitement），2 mg/kg 肌肉注射（p.49）。(D) estradiol 不用於此。108 學年 Q10 同題（是非題，正確）。', None),
 (9, '下列那一種藥物不適合治療黴漿菌的感染？（Which drug is not suitable for treating mycoplasmal infections）', ['tylosin', 'tiamulin', 'lincomycin', 'penicillin'], 'D',
  f'(D) 對：黴漿菌沒有細胞壁，作用在細胞壁的 penicillin 無效（細菌 III 講義 {pg(P9,4)}；{L(W9,"myco","第 9 週")}）。tylosin、tiamulin、lincomycin 作用在核糖體，可用。', None),
 (10, '豬飼料中缺乏那一種礦物質時，如下圖所示，豬隻在患病處表皮會增厚，形成皺褶、裂隙與鱗屑，誘發豬隻的皮膚角化不全症（parakeratosis）？',
  ['鈣（calcium）', '鎂（magnesium）', '銅（copper）', '鋅（zinc）'], 'D',
  f'(D) 對：鋅（相對缺乏，常因飼料鈣過高或植酸過多）（營養講義 {pg(P14,105)}–{pg(P14,108)}；{L(W14,"minerals","第 14 週")}）。鈣過高反而誘發缺鋅。', 'fig_zinc_pig.jpg'),
 (11, '豬隻食鹽中毒（salt poisoning）的原因是為攝取的水分太少所導致，在豬隻腦部可發現下列何種炎症細胞浸潤？', ['B cells', 'T cells', 'basophils', 'eosinophils'], 'D',
  f'(D) 對：嗜酸性球腦膜腦炎（{pg(P14,138)}；{L(W14,"salt","第 14 週")}）。', None),
 (12, '下列敘述，何者錯誤？', ['豬的動情週期（estrus cycle）約 21 天', '一般說來，女豬約 5–6 個月才會發身（puberty）', '豬的懷孕期約 114–115 天', '當豬隻站立不動、耳朵豎立、可被騎乘（mount）時，是處於動情前期（proestrus）'], 'D',
  f'{PART}(D) 錯：站立不動、可被騎乘是<strong>動情期（estrus）</strong>的站立發情（standing heat），不是動情前期；考卷上 proestrus 被劃掉。<strong>這個選項今年講義有</strong>：營養與其他原因疾病「母豬性行為低落」的背壓試驗（back-pressure test，騎乘試驗）——壓背部時出現站立或脊椎前凸（lordosis）反應<strong>至少 10 秒</strong>，判定為接受交配、處於發情（{pg(P14,61)}，第 14 週筆記「母性與性行為」）。<br>(A)(B)(C) 都對，今年期末 5 份講義沒寫，出處在 {G}：(A) 豬的動情週期 21 天（p.13；p.11 寫每 18–22 天發情一次）；(B) 女豬約 169–186 日齡發身，約 5.5–6 個月（p.6）；(C) 懷孕約第 114 天子宮釋放 PGF2α 溶解黃體、開始分娩（p.12）。同講義 p.14–15：<strong>動情前期</strong>是卵泡發育、上一個黃體退化，發情前 2–3 天外陰紅腫（女豬明顯）；p.21：<strong>動情期</strong>母豬站著不動、耳朵豎起，用手壓腰背會站定不動。生產醫學講義只有「女豬（gilt）＝選作種用但尚未配種的年輕母豬」（{pg(P11,7)}）與「長期在黑暗中會發情延遲」（{pg(P11,102)}）。', None),
 (13, '有關豬肺炎黴漿菌（<em>Mycoplasma hyopneumoniae</em>）所引起的豬黴漿菌肺炎，下列敘述何者錯誤？',
  ['病原可透過直接接觸或飛沫傳播', '易受到二次病原感染', '高感染率及高死亡率', '所有年齡豬隻都可能感染'], 'C',
  f'考卷 C 被叉掉。(C) 錯：高感染率、<strong>低</strong>死亡率（細菌 III 講義 {pg(P9,6)}；國考 108-2 #3 同題）。', None),
 (14, '弓蟲（<em>Toxoplasma gondii</em>）在豬隻體內不會出現下列何項發育階段的蟲體？', ['緩殖體（bradyzoite）', '囊體（cyst）', '卵囊（oocyst）', '速殖體（tachyzoite）'], 'C',
  f'(C) 對：豬體內只有速殖體、緩殖體、囊體；卵囊只在貓（{pg(P15,41)}；國考 104-1 #1 同題）。', None),
 (15, '豬隻心臟病變區呈現蒼白，並可發現心外膜下層及心肌出血，這是所謂的豬隻桑葚心（mulberry heart）的病變，請問最主要的原因可能是下列何者缺乏？',
  ['蛋白質', '維生素 E 及硒', '鈣及維生素 D', '維生素 A 及 D'], 'B', f'(B) 對（營養講義 {pg(P14,123)}；{L(W14,"vite","第 14 週")}）。', None),
 (16, '請問正常豬隻分娩約幾個小時可完成，若超過太長時間，仍未完成整個分娩過程，可能有難產現象？', ['0.5', '2.5', '3', '4.5'], 'B',
  f'{NOT}(B) 對：{G} p.33：分娩第二期（產出仔豬）<strong>平均 2.5 小時</strong>完成，仔豬約每 15 分鐘出生一頭；第三期胎盤在最後一頭仔豬出生後 0.5–1 小時內排出。(A) 0.5 小時是胎盤排出的時間，是陷阱。', None),
 (17, '以下圖片：左：是從屠宰場地面所拍，這是從一隻豬的病變小腸取出的一種寄生蟲成蟲，長度可達 15–30 cm。右：在這隻豬的肝臟，可見乳白色斑點（milky spot），與此寄生蟲有關的敘述，何者正確？',
  ['需有中間宿主蚯蚓（requires intermediate host earth worm）傳播', '其蟲卵由糞便排出（eggs are passed in feces）', '可藉由皮膚穿透以感染豬隻（can infect swine by skin penetration）', '幼蟲成熟期約 9 個月（the patency of larvae is about 9 months）'], 'B',
  f'考卷「糞便」被圈、A、C、D 被叉掉。圖為豬蛔蟲。(B) 對：成蟲在小腸產卵，隨糞排出（{pg(P15,110)}）。(A)(C)(D) 都是<strong>豬腎蟲</strong>的特徵：蚯蚓運輸宿主、經皮感染、9–12 個月成熟（{pg(P15,87)}、{pg(P15,91)}）；蛔蟲 40–53 天就產卵。', 'fig_ascaris.jpg'),
 (18, '若豬隻走路呈現鵝行步伐（goose stepping gait），有可能是因為下列何種成分缺乏所導致？', ['泛酸（pantothenic acid）', '維他命 D（vitamin D）', '生物素（biotin）', '維他命 A（vitamin A）'], 'A',
  f'(A) 對（營養講義 {pg(P14,135)}）。biotin 是蹄裂；Vit A 是小眼症。', None),
 (19, '豬場為了使豬隻分娩可在同一時間，常會注射以下何者來誘導同期化？（Which is used to induce birth for synchronization purpose）', ['azaperone', 'oxytocin', 'prostaglandin F<sub>2α</sub>', 'estradiol'], 'C',
  f'{NOT}(C) 對：{G} p.37–39：批次分娩（batch farrowing）讓一批母豬同時進分娩舍、同時分娩與離乳、一起移出，方便清潔消毒；誘導分娩是在預產期前 1–2 天<strong>肌肉注射 PGF2α 或類似物（cloprostenol、luprostiol）</strong>；分成早上一劑、6–8 小時後再一劑，隔天上班時間分娩的比例 84%（單劑 56%）。(B) oxytocin 在 PGF2α 後 20–24 小時給可讓分娩更快更一致，但常造成分娩中斷、前幾頭仔豬死產，要小心用（p.40）；它是治療子宮收縮不全的藥（Q8）。(A) azaperone 是鎮靜劑（p.49）。', None),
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
  f'{NOT}(B) 對：{G} p.71：WEI 是從離乳日（第 0 天）到母豬第一次站立發情的天數；<strong>理想狀態下母豬在離乳後 7 天內發情</strong>。p.12：哺乳時仔豬吸吮抑制 LH、FSH，離乳後促性腺激素回升，母豬在 <strong>4–7 天</strong>回到發情。WEI 太長難以達到配種目標、母豬表現下降、提早被淘汰的風險增加（p.71）；最主要原因是<strong>哺乳期營養攝取不足</strong>，初產母豬食量較小，受環境影響更大（p.72）。108 學年 Q7 同題，手寫 B。</p><details class="alert alert-warn study-note" style="font-size:.9em;line-height:1.65;margin:1rem 0"><summary style="cursor:pointer;font-weight:700;color:var(--amber-700)">讀書補充Note - WEI 是什麼？為什麼是 7 天？（今年講義沒有；出處 110 學年生殖講義）</summary><ol><li><strong>名詞</strong><ol type="a"><li><strong>WEI（weaning-to-estrus interval，離乳至發情間隔）</strong>：從仔豬離乳那天（第 0 天）算起，到母豬<strong>第一次站立發情</strong>的天數（110 學年生殖講義 p.71）。</li><li>用來看母豬離乳後多快能再配種，是種母豬繁殖效率常用的指標。</li></ol></li><li><strong>為什麼離乳後才會發情</strong><ol type="a"><li>哺乳期間，仔豬吸吮抑制 LH、FSH 分泌，卵巢上沒有大卵泡，所以母豬哺乳時通常不發情（泌乳性乏情，lactational anestrus）（p.12）。</li><li>離乳後吸吮刺激消失 → 促性腺激素回升 → 卵泡快速生長、estradiol 上升 → 母豬在離乳後 <strong>4–7 天</strong>發情，estradiol 再引發 LH 高峰而排卵（p.12）。</li><li>所以理想 WEI 是 <strong>7 天內</strong>（p.71）。</li></ol></li><li><strong>WEI 拉長為什麼是問題</strong><ol type="a"><li>難以達到配種目標、母豬表現下降、<strong>提早被淘汰</strong>的風險增加（p.71）。</li><li>錯過這次發情，要再等一個動情週期（約 <strong>21 天</strong>，見 Q12）。選項 (D) 21 天就是在混這個數字。</li></ol></li><li><strong>常見讓 WEI 延長的原因</strong><ol type="a"><li><strong>哺乳期營養攝取不足</strong>是最主要原因；<strong>初產母豬</strong>食量較小，環境讓牠少吃時影響更大（110 學年生殖講義 p.72）。</li><li><strong>熱緊迫</strong>：夏天發情檢出率下降（今年營養講義 {pg(P14,63)}–{pg(P14,64)}；{L(W14,"maternal","第 14 週")}）。</li><li><strong>公豬接觸不足</strong>：背壓試驗時有公豬刺激，發情檢出率才高（{pg(P14,61)}）。</li><li><strong>光照不足</strong>：長期在黑暗中會發情延遲（生產醫學 {pg(P11,102)}；{L(W11,"env","第 11 週")}）。</li><li><strong>zearalenone（玉米赤黴烯酮，F-2 toxin）</strong>：發霉玉米裡由 <em>Fusarium graminearum</em> 產生的黴菌毒素，作用像動情素；3–10 ppm 可使母豬乏情（{pg(P15,151)}；{L(W15,"zea","第 15 週")}）。</li></ol></li></ol></details><p class="quiz-explain" style="display:none">', None),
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
  f'{NOT}(A) 正確：{G} p.30「影響發身時間的外在因素」：營養方面，<strong>瘦體素（leptin）是發身的許可性訊號（permissive signal）</strong>。同頁其他因素：涼爽天氣有助繁殖、接觸公豬會提早發身、熱帶動物發身較早、任何影響生長速度的疾病都會延後發身。', None),
]

Y108 = [
 (1, '要診斷豬隻的疥癬（sarcoptic mange）感染，從豬的哪一個位置刮取檢體，有較高的機會可觀察到豬疥癬蟲蟲體？', ['足部', '內耳表面', '尾巴', '鼻部'], 'B', '同 111 學年 Q1。', None),
 (2, '若您在豬場看到許多仔豬有陰戶腫大等症狀，如下圖所示。若排除其他感染病原，可合理懷疑餵飼母豬的飼料可能污染下列哪一種毒素？', ['aflatoxin', 'trichothecenes', 'ochratoxin', 'zearalenone'], 'D', '同 111 學年 Q2（考卷手寫 D、F2）。', 'fig_vulva.jpg'),
 (3, '豬球蟲感染出現臨床症狀最常見日齡為何？', ['出生三日內', '7–14 日', '21–28 日', '35–42 日'], 'B', '同 111 學年 Q3。', None),
 (4, '「流產」是我們常看到在國內淘汰女豬原因中所佔比例最高的。以上敘述正確與否？', ['正確', '錯誤'], 'B',
  f'{NOT}(B) 錯誤：{G} p.76 女豬淘汰原因<strong>最高的是不發情（35%）</strong>，流產只佔 3%，是最低的一項；p.82 也寫流產通常不到所有淘汰的 3%。順序：不發情 35% ＞ 屢配不孕 17% ＞ 腳弱 15% ＞ 其他 13% ＞ 疾病 11% ＞ 假懷孕 6% ＞ 流產 3%。考卷手寫 B、旁註「不發情」，與講義一致。111 學年 Q4 同一考點（改成四選一）。', None),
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
  f'{PART}同 111 學年 Q12（選項順序不同，這裡是 A）。考卷手寫 A。', None),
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
  f'{PART}考卷紅筆手寫 B。題目情境（屠體表面檢測）屬屠宰衛生，但<strong>答案的病原今年講義有</strong>：細菌性疾病 IV 講義寫 <em>Campylobacter</em> 目前不被認為會造成豬的疾病、在豬（與家禽）多為腸道共生菌，重要性在於它是人類細菌性食因性疾病的主要原因之一（{pg(P10,90)}，第 10 週筆記「彎曲桿菌」；國考 113-2 #10）。完全煮熟即可殺死，所以「分離率高但煮熟不必擔心」。{CHK}：美國與台灣屠體調查的分離率排序是當年屠宰衛生講義的內容。', None),
 (29, '下列何者是豬隻感染鉤端螺旋體後之症狀？', ['肺炎', '胃腸炎', '流產或死產', '多發性漿膜炎'], 'C', '同 111 學年 Q23。', None),
 (30, '不管使用何種系統來改善豬隻的動物福祉，豬場工作人員的素質，其實才是最重要的一個決定因素。以上敘述為？', ['正確', '錯誤'], 'A',
  f'(A) 對（考卷手寫 A）：營養講義「害怕人類」與生產醫學講義都強調飼養人員的態度與行為（{pg(P14,14)}–{pg(P14,16)}；{pg(P11,103)}）。', None),
]

# ===== 選擇題完整詳解（2026-12-24 重寫）：每個選項都寫為什麼對／錯，不寫「同某題」「見第 X 週」 =====
def E(head, *opts):
    s = f'<strong>{head}</strong>'
    for lt, ok, why in opts:
        mark = '✓' if ok else '✗'
        s += f'<br>({lt}) {mark} {why}'
    return s
GEN = '110 學年生殖講義'
SRC_CHEN = '<a href="https://scholars.lib.ntu.edu.tw/entities/publication/b2a26451-1c8e-483c-b7db-f0f58d4e96e8" target="_blank" rel="noopener">Chen et al., J. Food Prot. 2006;69(3):674–678（台大學術庫摘要）</a>'
SRC_LIN = '<a href="https://tdr.lib.ntu.edu.tw/handle/123456789/32505" target="_blank" rel="noopener">台大碩士論文（2003–2005 屠宰場豬隻沙門氏菌）</a>'
SRC_TW = '<a href="https://agris.fao.org/search/en/records/65de446a0f3e94b9e5ccb272" target="_blank" rel="noopener">Yeh et al., 2003 年全國豬屠體微生物基線調查（J. Food Prot. 2005）</a>'
SRC_FR = '<a href="https://www.govinfo.gov/content/pkg/FR-1996-07-25/html/96-17837.htm" target="_blank" rel="noopener">USDA FSIS Pathogen Reduction／HACCP 最終規則（61 FR 38806, 1996）</a>'
SRC_CFR = '<a href="https://www.law.cornell.edu/cfr/text/9/310.25" target="_blank" rel="noopener">9 CFR 310.25</a>'
SRC_TTU = '<a href="https://www.depts.ttu.edu/icfie/upcoming_events/ICFIE_pork.sampling.pdf" target="_blank" rel="noopener">Texas Tech 豬屠體採樣教材</a>'

MANGE = lambda a,b,c,d: (
 E('答案 (B) 內耳表面：疥癬蟎的活動大多集中在耳朵內面，刮耳內面找到的蟎最多。',
   (a, False, f'足部不是蟎最集中的地方。講義提到的是「前腳後側」常先出現病變，因為後蹄會去抓那裡（{pg(P15,75)}），但那是病變位置，不是刮檢最好的位置。'),
   (b, True,  f'講義：大部分蟎的活動侷限在耳朵內面（{pg(P15,68)}）；診斷時刮耳內面通常比其他部位找到更多蟎（{pg(P15,80)}）。刮下的皮屑加 10% KOH 低倍鏡檢，或放黑紙上找會動的淺色小蟎。'),
   (c, False, '尾巴不是疥癬蟎集中的部位。'),
   (d, False, '鼻部也不是疥癬蟎集中的部位。')))
COCCI_AGE = (
 E('答案 (B) 7–14 日：豬球蟲（<em>Cystoisospora suis</em>）典型侵犯 7–11 日齡哺乳仔豬。',
   ('A', False, '出生三日內就下痢，要先想到梭菌 type C（壞死性腸炎）或大腸桿菌；球蟲吃進卵囊後約 5 天才完成一輪發育、造成病變，所以不會這麼早。'),
   ('B', True,  f'講義：臨床多見於 7–11 日齡（{pg(P15,15)}）；7–14 日齡下痢、抗生素治療無效就要想到球蟲（{pg(P15,21)}）。'),
   ('C', False, '21–28 日已接近或過了離乳，這時下痢多是離乳後大腸桿菌、輪狀病毒等；球蟲在剛離乳的大豬偶爾發生，但少得多也輕得多（p.5）。'),
   ('D', False, '35–42 日是保育期，不是球蟲的好發日齡。')))
ERGOT_Q = None
SALT = lambda a,b,c,d: E('答案 (D) eosinophils：食鹽中毒（缺水）的特徵病變是腦血管周圍嗜酸性球浸潤（嗜酸性球性腦膜腦炎）。',
   (a, False, 'B 細胞浸潤不是食鹽中毒的特徵。'),
   (b, False, 'T 細胞（淋巴球）袖套是病毒性腦炎較常見的表現，不是食鹽中毒。'),
   (c, False, '嗜鹼性球不是答案；不要和「嗜酸性球」搞混。'),
   (d, True,  f'講義照片：CNS 血管周圍可見嗜酸性球（{pg(P14,138)}）。這個病通常是缺水造成，不是鹽太多；只要水夠，豬可以耐受高鹽。臨床：口渴、便秘、強直陣攣抽搐、角弓反張，看起來又瞎又聾，常頭頂牆角。'))
TOXO = lambda a,b,c,d: E('答案 (C) 卵囊：弓蟲在豬體內只會有速殖體、緩殖體與囊體；卵囊只在終宿主貓的腸道形成。',
   (a, False, f'緩殖體會出現在豬體內，在組織囊體裡慢慢增殖（{pg(P15,41)}）。'),
   (b, False, f'囊體會出現在豬肌肉等組織中，是人吃未煮熟豬肉感染的來源（{pg(P15,41)}）。'),
   (c, True,  f'講義：弓蟲在豬體內的發育階段只限於 tachyzoite、bradyzoite、cyst（{pg(P15,41)}）；卵囊是在貓腸道有性生殖後排出，剛離乳、初次感染的小貓會排出大量卵囊汙染豬場環境（{pg(P15,42)}）。'),
   (d, False, f'速殖體會出現在豬體內，是急性感染時快速增殖的型態（{pg(P15,41)}）。'))
MHD = lambda opts: E('答案：維生素 E 及硒缺乏。桑葚心（mulberry heart disease）是維生素 E／硒缺乏的三種表現之一。',
   *[(lt, ok, why) for lt, ok, why in opts])
def mhd(pro, ad, cad, ese):
    return MHD([
     (pro, False, '蛋白質缺乏造成生長差，不會造成心肌壞死出血。'),
     (ad,  False, f'維生素 A 缺乏是小眼畸形（{pg(P14,134)}）；維生素 D 缺乏是佝僂病。'),
     (cad, False, '鈣與維生素 D 和骨骼（佝僂病、骨軟化症）有關，不是心臟病變。'),
     (ese, True,  f'講義：維生素 E／硒缺乏有三種症候群，第一種就是桑葚心，常見於 2–16 週齡、突然死亡；心肌有交錯的壞死與出血區，外觀斑駁像桑葚；心包囊積液與纖維素（{pg(P14,123)}）。另外兩種是食因性肝病、白肌病。')])
LEPTO = E('答案 (C) 流產或死產：豬鉤端螺旋體病最主要的表現是慢性期的繁殖障礙。',
   ('A', False, '肺炎不是鉤端螺旋體的主要症狀；豬的肺炎要想黴漿菌、APP、流感等。'),
   ('B', False, '胃腸炎也不是；鉤端螺旋體主要侵犯腎臟與生殖道。'),
   ('C', True,  f'講義：慢性鉤端螺旋體病的主要症狀是流產、死產、產下虛弱仔豬（{pg(P9,103)}）；急性期與菌血症同時，偶有黃疸與血紅素尿。'),
   ('D', False, '多發性漿膜炎是 Glässer 氏病（<em>Glaesserella</em>／<em>Haemophilus parasuis</em>）或豬鏈球菌、黴漿菌的表現，不是鉤端螺旋體。'))
AFLA = lambda a,b,c,d: E('答案 (A) aflatoxin：黃麴毒素的主要標的器官是肝臟。',
   (a, True,  f'講義：主要病變在肝臟，初期腫大、淡黃褐或黏土色，後期縮小、纖維化，可有腹水、黃疸（{pg(P15,135)}）；照片中肝臟表面因廣泛壞死呈結節狀（{pg(P15,136)}）。另外黃麴毒素會免疫抑制，症狀常被二次感染掩蓋。'),
   (b, False, f'ochratoxin A 是<strong>腎毒素</strong>，由 <em>Aspergillus ochraceus</em>、<em>Penicillium viridicatum</em> 產生（{pg(P15,137)}）。'),
   (c, False, f'T-2 toxin 屬 trichothecenes，抑制蛋白質合成，造成口腔與胃腸黏膜刺激、皮膚刺激、免疫抑制（{pg(P15,146)}），不是肝毒。'),
   (d, False, f'zearalenone 有動情素作用，造成外陰紅腫、陰道脫出（{pg(P15,150)}–{pg(P15,151)}），不是肝毒。'))
SPORO = E('答案 (A) 孢子生殖：保溫燈的溫度剛好讓球蟲卵囊在分娩欄裡很快變成有感染力。',
   ('A', True,  f'講義：糞便排出的卵囊還沒孢子化、沒有感染力，要在環境中孢子化；20–37°C 就會快速孢子化，而給新生仔豬保溫的 32–35°C 讓卵囊在分娩欄 12 小時內完成（{pg(P15,8)}–{pg(P15,9)}）。'),
   ('B', False, '脫囊（excystation）是豬吃進卵囊後，在胃與小腸裡受膽鹽、消化酵素作用，孢子體離開卵囊，發生在豬體內，和保溫燈無關（p.10）。'),
   ('C', False, '內生性發育是在小腸上皮細胞內的裂殖生殖與配子生殖，也在豬體內，和環境溫度無關（p.11–13）。'),
   ('D', False, '(A) 是對的，所以不是「以上皆非」。'))
SD = lambda wrong: E('答案：豬赤痢（swine dysentery）。生長肥育豬、含大量黏液與血、帶纖維素與壞死黏膜碎片的下痢，就是黏液出血性大腸炎。',
   *wrong)

OV = {
 (111,1): MANGE('A','B','C','D'),
 (108,1): MANGE('A','B','C','D'),
 (111,3): COCCI_AGE, (108,3): COCCI_AGE,
 (111,7): E('答案 (C) <em>Streptococcus suis</em> type II：化膿性腦膜炎＋慢性瓣膜性心內膜炎＋會感染人，是豬鏈球菌，以第 2 型為主。',
   ('A', False, '<em>Mycoplasma hyosynoviae</em> 造成生長肥育豬的非化膿性關節炎、跛行，不造成腦膜炎。'),
   ('B', False, f'<em>Brachyspira hyodysenteriae</em> 是豬赤痢，只侵犯大腸（{pg(P9,117)}）。'),
   ('C', True,  f'講義：豬鏈球菌主要侵犯 5–10 週齡豬，造成敗血症急死、腦膜炎、多發性關節炎、多發性漿膜炎、瓣膜性心內膜炎，也是重要人畜共通病原（{pg(P10,40)}）；多數國家分離株以第 2 血清型為主（{pg(P10,42)}）。'),
   ('D', False, f'<em>Leptospira</em> 主要造成流產、死產（{pg(P9,103)}），不是化膿性腦膜炎。')),
 (111,9): E('答案 (D) penicillin：黴漿菌沒有細胞壁，作用在細胞壁的藥物無效。',
   ('A', False, 'tylosin 是巨環內酯類（macrolide），作用在核糖體 50S、抑制蛋白質合成，對黴漿菌有效。'),
   ('B', False, 'tiamulin 是 pleuromutilin 類，也作用在核糖體 50S，是豬黴漿菌常用藥。'),
   ('C', False, 'lincomycin 是 lincosamide 類，同樣作用在核糖體 50S，對黴漿菌有效。'),
   ('D', True,  f'講義：黴漿菌和其他細菌最大的不同是<strong>沒有細胞壁</strong>、細胞膜含膽固醇（{pg(P9,4)}）。penicillin 屬 β-lactam，靠抑制細胞壁合成殺菌，對沒有細胞壁的黴漿菌無作用點。')),
 (111,10): None, (108,13): None,
 (111,11): SALT('A','B','C','D'), (108,14): SALT('A','B','C','D'),
 (111,13): E('答案 (C) 錯：豬黴漿菌肺炎是<strong>高感染率、低死亡率</strong>。',
   ('A', False, '敘述正確：病原經直接接觸或飛沫傳播；講義寫「空氣散佈、範圍廣」（p.6）。'),
   ('B', False, f'敘述正確：黴漿菌破壞呼吸道纖毛上皮這道天然防禦，所以容易二次感染（{pg(P9,6)}）。'),
   ('C', True,  f'敘述錯誤（本題答案）：講義寫 30–90% 的高感染率、<strong>低死亡率</strong>（{pg(P9,6)}），損失主要來自生長變慢、換肉率變差。'),
   ('D', False, f'敘述正確：所有年齡的豬都可能感染（{pg(P9,6)}）。')),
 (111,14): TOXO('A','B','C','D'), (108,18): TOXO('A','B','C','D'),
 (111,15): mhd('A','D','C','B'), (108,20): mhd('A','B','C','D'),
 (111,16): E('答案 (B) 2.5 小時：母豬產出仔豬的時間平均 2.5 小時，拖太久就要懷疑難產。',
   ('A', False, f'0.5 小時太短。0.5–1 小時是<strong>胎盤</strong>在最後一頭仔豬出生後排出所需的時間（第三期）（{GEN} p.33），是陷阱。'),
   ('B', True,  f'{GEN} p.33：分娩第二期（產出胎兒）平均 2.5 小時完成，仔豬約每 15 分鐘出生一頭；母豬多側躺，努責不太明顯。'),
   ('C', False, '3 小時比講義的平均值長；題目問的是「正常約幾小時」，講義數字是 2.5。'),
   ('D', False, '4.5 小時已明顯超過平均值，屬於分娩延長、要檢查有沒有難產的範圍。')),
 (111,18): E('答案 (A) 泛酸：「鵝行步態（goose stepping）」是泛酸缺乏的招牌症狀。',
   ('A', True,  f'講義：泛酸（維生素 B 群）參與脂肪、醣類、蛋白質代謝；缺乏時食慾差、生長差、下痢、咳嗽，以及以鵝行步態為特徵的運動障礙；多見於吃廚餘的豬（{pg(P14,135)}）。'),
   ('B', False, '維生素 D 缺乏是佝僂病（骨骼變形、跛行），不是鵝行步態。'),
   ('C', False, f'生物素（biotin）缺乏是<strong>蹄壁裂開</strong>、蹄冠病變、蹄與皮膚角化（{pg(P14,132)}–{pg(P14,133)}）。'),
   ('D', False, f'維生素 A 缺乏是懷孕早期胎兒發育異常造成的<strong>小眼畸形</strong>（{pg(P14,134)}）。')),
 (111,19): None,
 (111,20): E('答案 (D) trichothecenes（新月毒素）：抑制蛋白質合成，DON 造成拒食、嘔吐；T-2／DAS 刺激皮膚與胃腸黏膜。',
   ('A', False, f'aflatoxin 是肝毒素、免疫抑制（{pg(P15,135)}）。'),
   ('B', False, f'ochratoxin A 是腎毒素（{pg(P15,137)}）。'),
   ('C', False, f'zearalenone 是動情素作用（{pg(P15,151)}）。'),
   ('D', True,  f'講義：重要的 trichothecenes 有 DON（嘔吐毒素 vomitoxin）、T-2、DAS，由 <em>Fusarium</em> 產生（{pg(P15,145)}）；機轉是抑制蛋白質合成。DON：豬非常敏感，主要拒食，高劑量嘔吐；T-2／DAS：刺激口腔與胃腸黏膜、胃腸炎、<strong>皮膚刺激</strong>、淋巴耗竭（{pg(P15,146)}）。')),
 (111,21): SPORO, (108,27): SPORO,
 (111,22): E('答案 (A) 正確：台灣豬隻適溫表中，懷孕母豬的適溫範圍就是 10–21°C。',
   ('A', True,  f'生產醫學講義適溫表：懷孕母豬 10–21°C，最高危害溫度 30°C、最低 4°C（{pg(P11,94)}）。大種豬與哺乳母豬也是 10–21°C；對照新生仔豬 34–38°C、保育豬 25–30°C，可以看出越小越怕冷、越大越怕熱。'),
   ('B', False, '錯誤不對，因為題目數字與講義表格一致。')),
 (111,23): LEPTO, (108,29): LEPTO,
 (111,24): E('答案 (C) 貧血：<em>Mycoplasma suis</em>（舊名 <em>Eperythrozoon suis</em>）附著、侵入紅血球。',
   ('A', False, f'肺炎是 <em>M. hyopneumoniae</em>（豬黴漿菌肺炎）。考卷旁手寫的「A」和講義不符，不採用。'),
   ('B', False, '腦膜炎要想豬鏈球菌、Glässer 氏病，不是 <em>M. suis</em>。'),
   ('C', True,  f'講義：多數黴漿菌附著在呼吸道、泌尿生殖道上皮，但 <em>M. suis</em> 附著並侵入紅血球（{pg(P9,4)}）；急性期大量菌血症可造成嚴重、甚至致死的貧血（{pg(P9,26)}）；症狀有蒼白、發燒、偶爾黃疸、四肢末端（尤其耳朵）發紺；首選藥 oxytetracycline，無法在無細胞培養基培養、沒有疫苗（{pg(P9,27)}）。'),
   ('D', False, '下痢不是 <em>M. suis</em> 的主要症狀。')),
 (111,26): SD([
   ('A', False, '豬球蟲感染是 7–14 日齡<strong>哺乳仔豬</strong>的黃灰色糊狀或水樣下痢，不帶血，不是保育肥育豬。'),
   ('B', True,  f'講義：豬赤痢是黏液出血性大腸炎，主要在生長肥育期，3 週齡以下少見（{pg(P9,117)}）；最先看到黃或灰色黏液便，很快變成黏液血便，會陰沾血；久了脫水、眼窩凹陷、虛弱、腹部凹陷、消瘦（{pg(P9,122)}）。'),
   ('C', False, f'豬蛔蟲主要造成生長變差、幼蟲移行的乳斑肝與肺出血（{pg(P15,111)}），不是黏液血便。'),
   ('D', False, '弓蟲感染在豬多不顯症狀，或造成流產、新生仔豬虛弱，不是這種大腸炎下痢。')]),
 (108,17): SD([
   ('A', False, '豬丹毒（swine erysipelas）：急性敗血症、皮膚菱形疹（diamond skin），慢性為關節炎與心內膜炎，不是黏液血便。'),
   ('B', False, '豬布氏桿菌病（swine brucellosis）：母豬流產、公豬睪丸炎、不孕，不是下痢。'),
   ('C', False, '油豬病（greasy pig disease）是 <em>Staphylococcus hyicus</em> 引起的滲出性表皮炎，仔豬全身油膩滲出的皮膚病，不是下痢。'),
   ('D', True,  f'豬赤痢（swine dysentery）是黏液出血性大腸炎，主要在生長肥育期（{pg(P9,117)}）；黃灰色黏液便很快變成黏液血便，會陰沾血，之後脫水消瘦（{pg(P9,122)}）。')]),
 (111,27): E('答案 (C) 蚯蚓：豬腎蟲的 L3 可以待在蚯蚓體內，豬吃到蚯蚓而感染。',
   ('A', False, '野鳥不是豬腎蟲的宿主。'),
   ('B', False, '貓是弓蟲的終宿主，和豬腎蟲無關。'),
   ('C', True,  f'講義：從蟲卵到 L3 是典型的擬圓蟲發育，蚯蚓可以介入當<strong>運輸宿主（transport host）</strong>；感染途徑有三：吃進 L3、吃進帶 L3 的蚯蚓、L3 經皮膚穿透（{pg(P15,91)}）。講義用「運輸宿主」，考卷與國考（104-1 #15、104-2 #21）用「中間宿主」，選蚯蚓就對。'),
   ('D', False, '跳蚤是犬貓絛蟲（<em>Dipylidium</em>）的中間宿主，不是豬腎蟲。')),
 (108,19): E('答案 (C) 蚯蚓：豬肺蟲和豬腎蟲都和蚯蚓有關。',
   ('A', False, '野鳥不是這兩種線蟲的宿主。'),
   ('B', False, '貓是弓蟲的終宿主。'),
   ('C', True,  f'豬腎蟲：蚯蚓是運輸宿主，豬吃到帶 L3 的蚯蚓而感染（{pg(P15,91)}）。豬肺蟲（<em>Metastrongylus</em>）：蚯蚓是<strong>必需</strong>的中間宿主，蟲卵被蚯蚓吃進後在蚯蚓體內發育成 L3，所以放牧、會拱土的豬才容易感染（今年講義沒教肺蟲，補充）。'),
   ('D', False, '跳蚤是犬貓絛蟲的中間宿主。')),
 (111,28): AFLA('A','B','C','D'), (108,26): AFLA('A','D','B','C'),
 (111,29): E('答案 (C) 使用糖質類固醇：講義胃潰瘍危險因子表裡，somatotropin、<em>Helicobacter</em>、遺傳都有列，糖質類固醇沒有列。',
   ('A', False, f'注射 somatotropin（生長激素）列在危險因子表「其他」欄（{pg(P14,77)}），所以「有關」。'),
   ('B', False, f'<em>Helicobacter</em> 感染列在危險因子表「其他」欄（{pg(P14,77)}），所以「有關」。'),
   ('C', True,  f'糖質類固醇沒有出現在講義的危險因子表（{pg(P14,77)}）；國考普通疾病 104-1 #31 同題答案也是它。注意：在人或犬，類固醇會增加胃潰瘍風險；這題是依豬胃食道部潰瘍的「已報告危險因子」清單來問。'),
   ('D', False, f'遺傳感受性有關：生長快、背脂薄的豬胃潰瘍盛行率較高（{pg(P14,76)}）。')),
 (108,2): E('答案 (D) zearalenone：仔豬陰戶腫大＝動情素作用，是母豬吃到含 zearalenone 的發霉玉米，毒素經胎盤與乳汁影響仔豬。',
   ('A', False, f'aflatoxin 是肝毒素：肝腫大、黃疸、免疫抑制（{pg(P15,135)}）。'),
   ('B', False, f'trichothecenes（DON、T-2）是拒食、嘔吐、皮膚與黏膜刺激（{pg(P15,146)}）。'),
   ('C', False, f'ochratoxin 是腎毒素（{pg(P15,137)}）。'),
   ('D', True,  f'zearalenone（F-2）由 <em>Fusarium graminearum</em> 產生，結合動情素受體 → 外陰腫脹、陰道脫出、乳腺早熟（{pg(P15,150)}–{pg(P15,151)}）；母豬吃到時，所生仔豬外生殖器腫大，毒素也會進入乳汁（{pg(P15,152)}–{pg(P15,153)}）。考卷手寫 D、F2。')),
 (108,5): E('答案 (C) <em>Lawsonia intracellularis</em>：腺窩上皮異常增生、黏膜變厚呈腺瘤樣，就是增生性腸病（PE）。',
   ('A', False, '<em>Salmonella</em> Choleraesuis 造成敗血症與壞死性腸炎（鈕扣狀潰瘍），不是腺窩增生。'),
   ('B', False, f'<em>Brachyspira hyodysenteriae</em> 是豬赤痢，黏液出血性<strong>大腸炎</strong>，不造成腺窩增生（{pg(P9,117)}）。'),
   ('C', True,  f'<em>L. intracellularis</em> 是絕對細胞內寄生、革蘭氏陰性彎曲桿菌，在腸上皮細胞質內生長（{pg(P10,7)}）；感染刺激腺窩細胞不斷分裂，黏膜增厚呈腺瘤樣（{pg(P10,12)}、{pg(P10,16)}）。'),
   ('D', False, '<em>Brucella suis</em> 造成流產、睪丸炎，不侵犯腸道。')),
 (108,6): E('答案 (A) 正確：分娩與保育階段是豬場管理的重心。',
   ('A', True,  f'生產醫學講義第一大段就是哺乳豬與保育豬的管理；離乳後頭幾週是整個生產循環的關鍵期，仔豬要適應、緊迫大，要用營養與管理策略降低緊迫，讓牠們盡快開始吃乾料（{pg(P11,45)}）。考卷手寫 A。'),
   ('B', False, '錯誤不對，理由同上。')),
 (108,7): None,
 (108,8): E('答案 (B) ergot alkaloids：「聖安東尼之火」就是麥角中毒（ergotism）。',
   ('A', False, f'aflatoxin 是肝毒素（{pg(P15,135)}），不會讓肢端壞疽。'),
   ('B', True,  f'中世紀歐洲人吃到被麥角菌（<em>Claviceps purpurea</em>）汙染的黑麥麵包，生物鹼使血管收縮，四肢劇痛發黑、壞疽脫落，像被火燒；畫中拄拐、截肢的乞丐就是倖存者（背景為補充）。豬的表現一樣：跛行、尾、耳、四肢末端壞疽；母豬抑制泌乳素而無乳（{pg(P15,141)}、{pg(P15,143)}）。'),
   ('C', False, f'ochratoxin 是腎毒素（{pg(P15,137)}）。'),
   ('D', False, f'trichothecenes 是拒食、嘔吐、皮膚黏膜刺激（{pg(P15,146)}）。')),
 (108,9): E('答案 (C) Derby。',
   ('A', False, f'Anatum 是第二常見。注意另一份 2003–2005 年屠宰場研究中 Anatum（31.5%）比 Derby（25.2%）多（{SRC_LIN}），但題目指定的是 2000–2003 年屠體篩檢那篇。'),
   ('B', False, 'Choleraesuis 是豬的宿主適應型血清型，主要造成活豬敗血症，在屠體表面篩檢中不是主要分離株。'),
   ('C', True,  f'題目引用的論文（考卷寫 69:647，實際頁碼是 69(3):674–678）分析 2000–2003 年台灣全國豬屠體篩檢的 158 株沙門氏菌：最常見的是 <strong>Derby</strong>、Anatum、Typhimurium、Schwarzengrund，四者共佔 76%（{SRC_CHEN}）。考卷紅筆手寫 C。'),
   ('D', False, 'Typhimurium 排第三，是人類食因性沙門氏菌重要的血清型，但不是這篇屠體調查的第一名。')),
 (108,10): None,
 (108,12): E('答案 (D) 給與高蛋白飼料：營養不均衡（尤其蛋白質、必需胺基酸不足）才會誘發咬尾，給足蛋白質反而是預防。',
   ('A', False, f'飼養密度過高（擁擠）是講義列的咬尾誘因（{pg(P14,18)}），所以「有關」。'),
   ('B', False, f'溫度控制不良有關：講義預防措施要注意通風與溫度控制（{pg(P14,22)}）。'),
   ('C', False, f'通風不良是講義列的誘因（{pg(P14,18)}）；豬舍嗆鼻、粉塵多也會引發咬尾（生產醫學 {pg(P11,83)}）。'),
   ('D', True,  f'講義寫的是「飼糧品質差」「營養不均衡可能促成咬尾」（{pg(P14,18)}、{pg(P14,20)}）；蛋白質或必需胺基酸、鹽不足時，豬對血與尾巴更有興趣（補充）。所以給足蛋白質不是誘因。國考普通疾病 106-2 #30 同題。')),
 (108,16): E('答案 (B) 2 個孢子囊，每個孢子囊含 4 個孢子體。',
   ('A', False, '4 個孢子囊、每個 2 個孢子體，是 <em>Eimeria</em> 屬卵囊的結構。'),
   ('B', True,  f'講義：<em>C. suis</em>（舊名 <em>Isospora suis</em>）完全孢子化的卵囊含 2 個孢子囊，每個含 4 個孢子體（{pg(P15,9)}）。國考 105-1 #15 同題。'),
   ('C', False, '沒有孢子囊、直接含孢子體的是隱孢子蟲（<em>Cryptosporidium</em>），而且是 4 個不是 8 個。'),
   ('D', False, '沒有孢子囊、含 4 個孢子體是隱孢子蟲卵囊，不是豬球蟲。')),
 (108,21): E('答案 (A) 豬蛔蟲：小腸裡 15–30 cm 的大型線蟲＋肝臟乳白色斑點（乳斑肝）。',
   ('A', True,  f'講義：重度感染時小腸可見大量成蟲（{pg(P15,112)}）；幼蟲穿過肝臟引起強烈發炎，留下灰白色疤痕，就是肝被膜下的「乳斑（milk spots）」（{pg(P15,111)}、{pg(P15,115)}）。'),
   ('B', False, f'豬腎蟲成蟲在腎周圍脂肪與輸尿管，長 20–45 mm、黑白斑駁（{pg(P15,87)}），不在小腸。'),
   ('C', False, '豬鞭蟲（<em>Trichuris suis</em>）寄生在大腸（盲腸、結腸），蟲體小、前端細長像鞭子。'),
   ('D', False, '旋毛蟲成蟲非常小（幾毫米）在小腸，幼蟲包囊在肌肉，不會在地上看到 15–30 cm 的蟲。')),
 (108,22): E('答案 (C) <em>Salmonella</em>。',
   ('A', False, '<em>S. aureus</em> 的問題在耐熱腸毒素，不被當成屠體減菌的目標病原。'),
   ('B', False, '<em>C. perfringens</em> 在台灣屠體調查分離率很低（{}），也不是減菌目標。'.format(SRC_TW)),
   ('C', True,  f'美國 1996 年的病原減量／HACCP 法規以 <em>Salmonella</em> 為目標病原：它是肉品相關食因性疾病最常見的原因，而且針對降低沙門氏菌的處理措施也可能減少其他腸道病原的汙染（{SRC_FR}）。同一份法規另用<strong>一般大腸桿菌（generic <em>E. coli</em>）</strong>作為糞便汙染與製程控制的指標菌。考卷紅筆手寫 C（考卷題號被打叉，當年可能不計分）。'),
   ('D', False, '<em>Campylobacter</em> 分離率最高（Q28），但不是減菌規範選定的指標病原。')),
 (108,23): E('答案 (B) 每頭屠體總採樣面積 300 cm²：三個部位、每個部位 100 cm²。',
   ('A', False, f'不是在火烤（singe）後採樣，而是在<strong>屠體冷卻（chilled）後</strong>採樣，才能反映整個屠宰製程結束時的汙染程度（{SRC_CFR}）。'),
   ('B', True,  f'法規規定每頭屠體以拭取或切取方式採三個部位（{SRC_CFR}），每個部位用無菌模板框出 100 cm²（{SRC_TTU}），合計 300 cm²。考卷紅筆手寫 B。'),
   ('C', False, f'豬屠體的三個採樣部位是<strong>腿臀（ham）、腹部（belly）、頰部（jowl）</strong>，不是背部（{SRC_CFR}）。'),
   ('D', False, '屠體表面檢測的是食因性病原（沙門氏菌、彎曲桿菌、金黃色葡萄球菌等）與指標菌（大腸桿菌），不是呼吸道病原。')),
 (108,24): E('答案 (B) 出血：豬球蟲造成絨毛萎縮、腺窩增生、壞死性腸炎，但不會大出血。',
   ('A', False, f'絨毛萎縮是典型病變（{pg(P15,17)}）。'),
   ('B', True,  f'講義列的病變是絨毛萎縮、絨毛融合、腺窩增生、壞死性腸炎；嚴重時空腸、迴腸有纖維素壞死性偽膜（{pg(P15,17)}），沒有出血。下痢是黃灰色糊狀到水樣，不帶血。國考 107-2 #8 同題。'),
   ('C', False, f'壞死性腸炎是典型病變（{pg(P15,17)}）。'),
   ('D', False, f'腺窩增生是典型病變，絨毛上皮被破壞後腺窩加速增生來修補（{pg(P15,17)}）。')),
 (108,25): E('答案 (B) 豬腎蟲：成蟲黑白相間、成熟期 9–12 個月。',
   ('A', False, f'豬蛔蟲 40–53 天就成熟產卵（{pg(P15,110)}），成蟲乳白色。'),
   ('B', True,  f'講義：豬腎蟲成蟲 20–45 mm，生殖道與腸道內容物透過角皮看起來黑白斑駁；生活史很長，很少在 9–12 個月內成熟，多半在種豬才達到成熟（{pg(P15,87)}）。'),
   ('C', False, '豬球蟲是原蟲，沒有「成蟲」；從吃進卵囊到排出卵囊約 5 天。'),
   ('D', False, '豬肺蟲成蟲白色細長，在支氣管；成熟期約 4 週（補充），不是 9 個月。')),
 (108,28): None,
 (108,30): E('答案 (A) 正確：飼養人員的素質是動物福祉最重要的決定因素。',
   ('A', True,  f'營養講義「害怕人類」：飼養人員對豬的負面態度（認為趕豬要大聲、要用力，不需要摸豬）和負面的對待行為有關（{pg(P14,15)}）；恐懼 → 慢性緊迫 → cortisol 上升（{pg(P14,15)}）；可用 ProHand 等訓練計畫改善飼養員的態度與行為（{pg(P14,16)}）。生產醫學講義也寫豬的恐懼多半是飼養人員錯誤對待造成，長期恐懼會使生長、繁殖、免疫力下降、肉質變差（{pg(P11,103)}）。考卷手寫 A。'),
   ('B', False, '錯誤不對，理由同上。')),
}
# 需要用到變數或保留標籤的另外組
OV[(111,10)] = OV[(108,13)] = E('答案 (D) 鋅：皮膚角化不全（parakeratosis）是鋅反應性皮膚病，通常是「相對」缺鋅。',
   ('A', False, f'鈣不是缺乏，反而是<strong>鈣太多</strong>會干擾鋅吸收而誘發角化不全（{pg(P14,105)}）。'),
   ('B', False, '鎂缺乏不造成這種皮膚病變。'),
   ('C', False, '銅缺乏在豬造成貧血、骨骼與血管異常，不是角化不全。'),
   ('D', True,  f'講義：常見於 2–4 月齡豬，原因是飼料鈣太高、或植酸（大豆蛋白多時）太多，干擾鋅吸收；養在水泥地、接觸不到含鋅土壤的豬較易發生（{pg(P14,105)}–{pg(P14,106)}）。病變從腹部與大腿內側的紅疹、丘疹開始，接著覆蓋鱗屑與痂，再到四肢下段、眼耳鼻尾周圍；患部角化過度、皺褶、裂隙並繼發感染（{pg(P14,106)}–{pg(P14,107)}）。'))
OV[(111,19)] = E('答案 (C) PGF<sub>2α</sub>：溶解黃體、讓黃體素下降，就能誘導分娩，讓一批母豬在同一時間分娩。',
   ('A', False, f'azaperone 是鎮靜劑，用在分娩時過度興奮的母豬，2 mg/kg 肌肉注射（{GEN} p.49）。'),
   ('B', False, f'oxytocin 是讓子宮收縮的藥，用在子宮收縮不全、胎膜滯留（本卷 Q8）。在 PGF<sub>2α</sub> 後 20–24 小時給可以讓分娩更快、更一致，但常造成分娩中斷、前幾頭仔豬死產，要小心用（{GEN} p.40–41）；它本身不是同期化的主藥。'),
   ('C', True,  f'{GEN} p.12：懷孕約第 114 天子宮釋放大量 PGF<sub>2α</sub> 溶解黃體 → 黃體素下降 → 子宮收縮、分娩開始。p.37–39：批次分娩（batch farrowing）讓一批母豬同時進分娩舍、分娩、離乳、一起移出，方便清洗消毒；誘導分娩是在預產期前 1–2 天<strong>肌肉注射 PGF<sub>2α</sub> 或類似物（cloprostenol、luprostiol）</strong>；分成早上一劑、6–8 小時後再一劑，隔天上班時間分娩的比例 84%（單劑 56%）。'),
   ('D', False, 'estradiol（動情素）不會溶解黃體，不能誘導分娩。'))
OV[(108,10)] = E('答案 (A) 正確：oxytocin 用來處理子宮收縮不全的難產與胎膜滯留。',
   ('A', True,  f'{GEN}：子宮無力（uterine inertia）是母豬難產最常見的原因，佔 37%（p.44）；胎膜滯留的處理是陰道檢查取出，並給 oxytocin 20 IU（p.53）。但 oxytocin 要小心用：太早給反而讓前幾頭仔豬死產、難產比例上升（p.40–41）。'),
   ('B', False, '錯誤不對，理由同上。'))
OV[(108,7)] = E('答案 (B) 7 天：理想狀態下母豬在離乳後 7 天內發情。',
   ('A', False, f'3 天太短。離乳後要先讓 LH、FSH 回升、卵泡長大，多數母豬 4–7 天才發情（{GEN} p.12）。'),
   ('B', True,  f'{GEN} p.71：WEI 是從離乳日（第 0 天）到母豬第一次站立發情的天數，理想狀態下在 7 天內；WEI 太長難以達到配種目標、表現下降、提早被淘汰的風險增加。最主要原因是哺乳期營養攝取不足，初產母豬食量小、受影響更大（p.72）。'),
   ('C', False, '14 天已經是 WEI 延長，不是理想值。'),
   ('D', False, '21 天是一個動情週期的長度（p.13）；錯過離乳後那次發情，要再等約 21 天才會再發情，是拿來混淆的數字。'))
OV[(108,28)] = E('答案 (B) <em>Campylobacter jejuni/coli</em>：台灣與美國屠體調查中分離率最高，但完全煮熟就能殺死。',
   ('A', False, f'<em>S. aureus</em> 在台灣屠體調查分離率排第二（{SRC_TW}）；而且它的腸毒素耐熱，煮熟不一定能破壞，不符合「煮熟就不用擔心」。'),
   ('B', True,  f'台灣 2000–2002 年屠體調查 <em>Campylobacter</em> 分離率 21.5–28.4%，遠高於沙門氏菌 2.9–8.5%；2003 年全國基線調查也是彎曲桿菌最高（{SRC_TW}）。今年細菌 IV 講義：<em>Campylobacter</em> 目前不被認為會造成豬的疾病，在豬多為腸道共生菌，重要性在於它是人類細菌性食因性腸胃炎的主要原因（{pg(P10,90)}）；不耐熱，完全煮熟即可殺死。考卷紅筆手寫 B。'),
   ('C', False, f'<em>C. perfringens</em> 在台灣屠體調查分離率最低（{SRC_TW}）；它會形成耐熱芽孢，煮過放涼後還能增殖產毒。'),
   ('D', False, f'<em>Salmonella</em> 分離率比彎曲桿菌低（{SRC_TW}）。'))
def estrus_q(proe, pub, ges, cyc):
    return E('答案：「站立不動、耳朵豎立、可被騎乘」是動情前期——這句錯。那是<strong>動情期（estrus）</strong>的站立發情。',
   (proe, True, f'敘述錯誤（本題答案）。{GEN} p.21：發情高峰時母豬站立僵直、耳朵豎起，對周圍好像沒感覺；用雙手壓腰背會站著不動，沒發情的會反抗。今年營養講義的背壓試驗（騎乘試驗）也是同一件事：壓背時站立或背部下凹至少 10 秒＝接受交配（{pg(P14,61)}）。<strong>動情前期</strong>是卵泡發育、上一個黃體退化、子宮內膜充血水腫（{GEN} p.14）；發情前 2–3 天外陰紅腫（女豬明顯）（p.15），這時還<strong>不會</strong>讓公豬騎乘。考卷上 proestrus 被劃掉。'),
   (pub,  False, f'敘述正確：{GEN} p.6 寫女豬約 169–186 日齡發身，約 5.5–6 個月；p.97 公豬也是 5–6 月齡發身。'),
   (ges,  False, f'敘述正確：{GEN} p.12 寫懷孕約第 114 天子宮釋放 PGF<sub>2α</sub> 溶解黃體、開始分娩；俗稱「3 個月 3 週 3 天」≈ 114 天（補充）。'),
   (cyc,  False, f'敘述正確：{GEN} p.13「Estrus cycle of pig is 21 days」；p.11 寫每 18–22 天發情一次。'))
OV[(111,12)] = estrus_q('D','B','C','A')
OV[(108,15)] = estrus_q('A','B','C','D')
OV[(111,25)] = OV[(108,7)]
OV[(111,17)] = E('答案 (B) 其蟲卵由糞便排出：圖是豬蛔蟲（小腸大型成蟲＋乳斑肝）。',
   ('A', False, f'需要蚯蚓的是<strong>豬腎蟲</strong>（蚯蚓當運輸宿主，{pg(P15,91)}）和豬肺蟲；豬蛔蟲是直接生活史，豬吃進含感染性幼蟲的蟲卵就感染。'),
   ('B', True,  f'講義：幼蟲從肺爬上氣管、被吞下，10–15 天回到小腸；40–53 天在小腸成熟、開始產卵，<strong>卵隨糞便排出</strong>，在環境中要 2–3 週才成熟（{pg(P15,110)}）。考卷「糞便」被圈起。'),
   ('C', False, f'經皮膚穿透感染的是<strong>豬腎蟲</strong>的 L3（{pg(P15,91)}），蛔蟲不會。'),
   ('D', False, f'成熟期約 9 個月是<strong>豬腎蟲</strong>（9–12 個月，{pg(P15,87)}）；蛔蟲 40–53 天就成熟（{pg(P15,110)}）。'))

# 108 學年與 111 學年同題（108 題號 → 111 題號），kaogu_insert.py 用來合併卡片
DUP108 = {1: 1, 2: 2, 3: 3, 7: 25, 10: 8, 14: 11, 15: 12, 17: 26, 18: 14, 20: 15, 26: 28, 27: 21, 29: 23}
def _apply(lst, yr):
    out = []
    for q in lst:
        k = (yr, q[0])
        if k in OV and OV[k]:
            old = q[4]
            pre = NOT if old.startswith(NOT) else (PART if old.startswith(PART) else '')
            new = pre + OV[k]
            i = old.find('</p><details')
            if i >= 0:
                new += old[i:]
            q = (q[0], q[1], q[2], q[3], new, q[5])
        out.append(q)
    return out
Y111 = _apply(Y111, 111)
Y108 = _apply(Y108, 108)

# ---- 問答題完整參考答案（直接寫出來，不叫讀者跳回週次筆記）----
def _ol(*items): return '<ol>' + ''.join(f'<li>{i}</li>' for i in items) + '</ol>'
def _ans(*parts): return '<div class="quiz-explain">' + ''.join(parts) + '</div>'
def _h(t): return f'<p style="margin:.8rem 0 .3rem"><strong>{t}</strong></p>'

ULCER_NUT = _ol(
  f'<strong>飼料粒徑太細（最重要）</strong>：用槌磨機（hammer mill）粉碎比滾壓機（roller mill）容易打出細粉；小麥比燕麥、大麥容易碎成細粉；<strong>製粒（pelleting）</strong>也會增加風險（{pg(P14,72)}–{pg(P14,73)}）。',
  f'<strong>機轉</strong>：飼料太細 → 胃內容物很稀 → 排空變快 → 胃近端（中性）到遠端（酸性）的 <strong>pH 梯度消失</strong>（{pg(P14,73)}）→ 胃酸接觸<strong>胃食道部（pars oesophagea，沒有腺體保護的鱗狀上皮）</strong> → 上皮增生、角化，從 1–20 層增厚到 60–80 層以上；細胞長太快、不成熟，又長得比血液供應還厚 → 細胞間緊密連接破壞 → 消化液進入下層組織 → 先糜爛，持續下去深達固有層、黏膜肌層、黏膜下層而成潰瘍（{pg(P14,79)}–{pg(P14,80)}）。'
  '<div class="alert alert-info" style="margin:.6rem 0 .2rem"><div class="alert-label">簡單版</div>'
  '<p style="margin:.2rem 0"><strong>一句話：飼料太細 → 胃酸跑到沒有保護的那一區 → 黏膜越補越不牢 → 破洞。</strong></p>'
  '<ol style="margin:.3rem 0 0">'
  '<li>正常的胃內容物比較硬實，前段偏中性、後段才是強酸，胃酸碰不太到胃入口。</li>'
  '<li>飼料磨太細，胃內容物變得很稀、整團混在一起，這個前後分層就沒了，胃酸可以流到胃入口的<strong>胃食道部</strong>。</li>'
  '<li>胃食道部跟食道一樣是鱗狀上皮，沒有腺體、沒有黏液保護，一直被酸泡著。</li>'
  '<li>上皮被刺激後拚命增生變厚，但新細胞長得太快、不成熟，太厚的地方血液也供應不到，細胞之間就接不牢。</li>'
  '<li>酸和消化液從縫隙滲進下面的組織，先是表淺的糜爛，持續下去越爛越深，就變成潰瘍。</li>'
  '</ol></div>',
  f'<strong>穀物種類</strong>：<strong>玉米、小麥</strong>較容易致潰瘍；<strong>燕麥、大麥</strong>有保護作用（{pg(P14,72)}）。',
  f'其他營養因子：缺乏纖維、維生素 E／硒缺乏、油脂酸敗、加熱處理、餵飼方式（{pg(P14,77)}）。',
  f'總原則：<strong>讓胃內容物變硬實的因子有保護作用，讓內容物變稀的因子增加風險</strong>（{pg(P14,72)}）。')
ULCER_HOUSE = _ol(
  f'列舉：侷限飼養、豬群大、混群、過度擁擠、運輸與停留、停料（{pg(P14,77)}）。',
  f'<strong>採食中斷是主要危險因子</strong>：空胃時胃酸直接作用在胃食道部。到屠宰場後停留 24 小時才屠宰的豬，潰瘍的嚴重度與盛行率明顯高於同一場、到場當天就屠宰的豬（{pg(P14,75)}）。',
  '混群、擁擠造成社會緊迫，也會讓豬少吃或吃吃停停。')
ULCER_OTHER = _ol(
  f'列舉：季節、併發疾病、分娩、遺傳、生長激素（somatotropin）、組織胺、<em>Helicobacter</em> 感染、PCV2（{pg(P14,77)}）。',
  f'<strong>併發疾病</strong>：全身性或呼吸道疾病使豬吃不下 → 採食中斷；實驗中 PRRS 與 PCV2 共感染可造成胃病變（{pg(P14,75)}）；感染使組織胺增加，組織胺強力刺激胃酸分泌（{pg(P14,76)}）。',
  f'<strong>遺傳</strong>：生長快、背脂薄的豬胃潰瘍盛行率較高（{pg(P14,76)}）。',
  f'<strong>分娩</strong>：分娩前後的母豬是高風險群，淘汰母豬檢查 60% 有胃病變、10–15% 有潰瘍（{pg(P14,78)}）。')
ULCER_PREV = _ol(
  f'<strong>避免飼料太細</strong>：粉碎粗一點、改用滾壓機、少用製粒；給較粗、適口性好的飼料（{pg(P14,83)}–{pg(P14,84)}）。',
  f'<strong>避免採食中斷</strong>：穩定供應飼料與飲水，恢復規律採食（{pg(P14,83)}–{pg(P14,84)}）；運輸、屠宰前停料時間不要拉太長（補充，依 {pg(P14,75)} 推論）。',
  f'<strong>減少環境與社會緊迫</strong>：降低飼養密度、減少混群，注意溫度與通風（{pg(P14,84)}）。',
  f'<strong>控制併發疾病</strong>：呼吸道病、PRRS、PCV2 等（{pg(P14,84)}）。')
ULCER_TX = f'已經發病的豬：移到別欄，給容易吃到的飼料與飲水；有價值的個體可給輸液與支持療法，種豬或個別動物可考慮質子幫浦抑制劑（omeprazole）；商業豬群沒有經濟可行的常規藥物；嚴重貧血、衰弱的豬預後差（{pg(P14,83)}）。'

ANS_ULCER111 = _ans(
  _h('第一部分（5 分）：三類擇一。建議選「營養（nutrition）」，機轉最好發揮'),
  ULCER_NUT,
  _h('如果選「飼養與管理（housing/management）」'), ULCER_HOUSE,
  _h('如果選「其他（other）」'), ULCER_OTHER,
  _h('第二部分（5 分）：預防四大點'), ULCER_PREV,
  f'<p>{ULCER_TX}</p>')
ANS_ULCER108 = _ans(
  _h('108 學年這題要三類都寫（10 分）'),
  _h('1. 營養（nutrition）'), ULCER_NUT,
  _h('2. 飼養與管理（housing/management）'), ULCER_HOUSE,
  _h('3. 其他（other）'), ULCER_OTHER,
  '<p>答完危險因子可以補一句預防四點：避免飼料太細、避免採食中斷、減少環境與社會緊迫、控制併發疾病（' + pg(P14,84) + '）。</p>')

PROTEIN_NOTE = '''<details class="alert alert-warn study-note" style="font-size:.9em;line-height:1.65;margin:1rem 0"><summary style="cursor:pointer;font-weight:700;color:var(--amber-700)">讀書補充Note - 給高蛋白飼料可以預防咬尾嗎？</summary>
<ol>
<li><strong>講義怎麼寫</strong>
<ol type="a">
<li>講義只寫「飼糧品質差（poor quality diets）」是誘因，以及「營養不均衡可能促成咬尾（nutritional imbalance may contribute tail-biting）」（@P18@、@P20@），沒有特別寫蛋白質。</li>
<li>國考普通疾病 106-2 #30 問「下列何者較不易造成咬尾」，答案就是「給與高蛋白飼料」；其他選項（飼養密度過高、環境溫度不良、通風不良）都是誘因。</li>
</ol></li>
<li><strong>正確的意思是「蛋白質不足會誘發咬尾」</strong>（補充）
<ol type="a">
<li>飼料中蛋白質或必需胺基酸（特別是 lysine、tryptophan）不足，或鹽（鈉）不足時，豬對血液與同伴尾巴的興趣會增加，咬尾變多。</li>
<li>Tryptophan 是血清素（serotonin）的前驅物，不足時可能讓豬更容易焦躁、出現啃咬行為。</li>
</ol></li>
<li><strong>所以預防是「給夠、給平衡」，不是「越高越好」</strong>（補充）
<ol type="a">
<li>蛋白質與胺基酸達到需要量、比例平衡，就能去掉這個誘因。</li>
<li>超過需要量並沒有額外的預防效果；多餘的氮從糞尿排出，豬舍<strong>氨氣</strong>變重，而空氣差、嗆鼻本身就是咬尾的誘因（生產醫學講義 @P83@）；保育豬吃太高蛋白也比較容易下痢。</li>
</ol></li>
<li><strong>考試怎麼寫</strong>：寫「飼糧品質與營養均衡（蛋白質與必需胺基酸、礦物質足夠）」，不要寫「給高蛋白飼料」。</li>
</ol>
</details>'''

ANS_TAIL = _ans(
  _h('一、原因（約 5 分）'),
  _ol(
    f'<strong>本質：缺乏口部刺激</strong>。豬在草地上一天約花 7 小時拱土（rooting），舍飼環境沒有東西可拱可咬，無聊的豬就開始啃同伴的尾巴（{pg(P14,18)}）。',
    f'<strong>誘發因子（講義列 6 個）</strong>：① 擁擠 ② 通風不良 ③ 飼料或飲水供應中斷 ④ 飼糧品質差 ⑤ 沒有稻草 ⑥ 品種（{pg(P14,18)}）；營養不均衡也可能促成（{pg(P14,20)}）。另外豬舍嗆鼻味或粉塵過高也是原因之一（生產醫學 {pg(P11,83)}）。',
    f'<strong>為什麼會越咬越嚴重</strong>：尾巴遠端一半比較不敏感，被咬時豬不太反應，所以最容易受傷；傷口刺激使豬用力甩尾，反而吸引更多同欄豬來咬；傷口的血也會吸引豬，讓咬尾升級（{pg(P14,19)}）。',
    f'<strong>後果</strong>（可順帶寫）：不安、生長差；傷口感染可造成膿血症，膿瘍跑到脊椎造成骨髓炎、後肢麻痺，甚至死亡；屠體廢棄（{pg(P14,19)}，{pg(P14,24)}–{pg(P14,29)}）。'),
  _h('二、預防與減少（約 5 分）'),
  _ol(
    f'<strong>環境豐富化</strong>：給豬可拱、可咬的東西，例如<strong>玉米穗</strong>、<strong>土壤</strong>（同時補鐵）、稻草或其他可咀嚼的物品（{pg(P14,20)}，{pg(P14,22)}）。',
    f'<strong>改善飼養環境</strong>：注意通風、溫度控制、飼養空間、<strong>飼槽空間</strong>與飲水設備，避免搶食與斷料斷水（{pg(P14,22)}）。',
    f'<strong>飼糧品質與營養均衡</strong>（{pg(P14,18)}，{pg(P14,20)}）。',
    f'<strong>發生後立即處理</strong>：受傷的豬移出欄外治療；盡量找出咬尾的豬，與群體分開飼養，避免再發（{pg(P14,22)}）。',
    f'<strong>斷尾（tail docking）是最後手段</strong>：剪掉遠端一半，剩下的部分夠敏感，被咬時豬會反應（{pg(P14,20)}）。但現代動物福利的觀念是先改善環境與管理，歐盟規定不得例行斷尾（{pg(P14,20)}）；台灣友善飼養指南也原則上不剪尾（生產醫學 {pg(P11,79)}）。'),
  PROTEIN_NOTE.replace('@P18@', pg(P14,18)).replace('@P20@', pg(P14,20)).replace('@P83@', pg(P11,83)))

ANS_COCCI = _ans(
  _h('一、臨床症狀'),
  _ol(
    f'<strong>日齡</strong>：<strong>7–11 日齡</strong>的哺乳仔豬（常見範圍 7–14 日齡）（{pg(P15,15)}，{pg(P15,21)}）。',
    f'<strong>下痢</strong>：<strong>黃色到灰色</strong>，起初鬆軟、糊狀，後來變水樣；仔豬全身沾滿糞便、濕濕的，有<strong>酸奶的腐臭味</strong>（{pg(P15,15)}）。',
    f'被毛粗糙、脫水、增重下降；<strong>發病率高、死亡率中等</strong>（{pg(P15,15)}）。',
    f'<strong>抗生素治療無效</strong>，這點是提示球蟲的重要線索（{pg(P15,21)}）。',
    f'剖檢：嚴重感染時空腸、迴腸可見纖維素壞死性偽膜（{pg(P15,17)}）。'),
  _h('二、顯微組織病理'),
  _ol(
    f'病變在<strong>小腸（空腸、迴腸最多）</strong>，蟲體在腸上皮細胞質內，通常在絨毛遠端的細胞（{pg(P15,11)}）。',
    f'<strong>絨毛萎縮、絨毛融合、腺窩增生、壞死性腸炎</strong>（{pg(P15,17)}）。',
    f'絨毛頂端的高柱狀腸細胞被破壞，固有層露出，或被扁平、不成熟的細胞取代 → 吸收能力下降 → 下痢（{pg(P15,17)}）。',
    f'腸上皮細胞內可看到<strong>各發育期的蟲體</strong>：裂殖體、小配子母體、大配子母體、發育中的卵囊（{pg(P15,18)}）。',
    f'黏膜抹片見<strong>成對、並排的第一型裂殖子</strong>具診斷性，因為豬的 <em>Eimeria</em> 不以這種方式分裂（{pg(P15,12)}，{pg(P15,22)}）。'),
  _h('三、糞便檢查'),
  _ol(
    f'用浮游法找<strong>卵囊</strong>（{pg(P15,21)}）。',
    f'<strong>卵囊排出高峰在臨床症狀出現後 2–3 天</strong>；剛開始下痢時可能還找不到，要多採幾次（{pg(P15,21)}）。',
    f'<strong>糊狀便比水樣便含較多卵囊</strong>，採樣優先挑糊狀便（{pg(P15,21)}）。',
    f'<em>C. suis</em> 卵囊的卵囊壁與孢子原體之間有霧狀的 <strong>hazy body</strong>，豬的 <em>Eimeria</em> 卵囊都沒有，具診斷性（{pg(P15,21)}）。',
    f'孢子化卵囊含 <strong>2 個孢子囊、每個孢子囊含 4 個孢子體</strong>（{pg(P15,9)}）。'),
  '<p><strong>畫圖可以畫</strong>：卵囊（標出 hazy body）、孢子化後 2×4 的結構、腸上皮內成對的第一型裂殖子。</p>')

ANS_BIO = _ans(
  f'<p>原則：預防勝於治療，做好防疫、檢疫與隔離，避免病原進入豬場，就能少治療、少用藥（{pg(P11,64)}）。答題時六大要點逐點寫，每點 2–3 個具體做法。</p>',
  _ol(
    f'<strong>避免病原污染</strong>：① <strong>場內與場外隔離</strong>：設圍牆，管制鼠、鳥、貓、狗與人、車進出；車輛進出要消毒，入口設消毒池。② <strong>場內豬舍之間隔離</strong>：管制人員在不同豬舍間進出，豬舍入口設腳踏消毒槽，進出換雨鞋（{pg(P11,65)}）。',
    f'<strong>注重醫療品質</strong>：豬場備有藥物與醫療設備，醫療設備與藥品室保持清潔；疫苗的使用與保存要遵守規定；注射時注重衛生與消毒，避免造成再次感染（{pg(P11,74)}）。',
    f'<strong>注重現場操作衛生</strong>：去勢、剪尾、剪齒、剪耳號、打耳標時要消毒；剪耳號、打耳標要避開大血管（{pg(P11,77)}）。管理得當可以不剪尾，母豬乳量足夠可以不剪齒；友善飼養指南原則上不剪齒、不剪尾，去勢要注意日齡與疼痛管理（{pg(P11,77)}–{pg(P11,79)}）。',
    f'<strong>使用安全設備</strong>：分娩欄仔豬吸奶或休息區鋪墊子；用趕豬板等正確工具趕豬；豬舍、豬欄、走道沒有銳角，地面不破損、不太滑，避免腳受傷、夾傷母豬乳頭、滑倒劈腿（{pg(P11,80)}）。',
    f'<strong>注意環境清潔</strong>：豬與豬舍保持清潔，沒有嗆鼻臭味與氨味；豬舍與水溝清潔就不會聚集蚊蠅傳播病原；嗆鼻味或粉塵過高也會造成咬尾（{pg(P11,83)}）。',
    f'<strong>注意豬隻健康並設置隔離區</strong>：飼養人員每天巡視，觀察體表傷痕、腫塊，脫肛、跛腳要立刻治療並找出原因改善；規劃治療專用的區域或欄舍，病弱豬盡快移到隔離區治療，避免污染健康豬（{pg(P11,85)}–{pg(P11,86)}）。'))

ESS111 = [
 ('1', '豬隻胃潰瘍（胃食道區潰瘍）的危險因子可區分為 nutrition、housing/management 以及 other 三大成因，請您就此三項中，擇一來說明即可（5 分）。另外，請說明如何預防胃潰瘍（5 分）。',
  ANS_ULCER111),
 ('2', '請說明有哪些原因可能會造成豬隻的咬尾巴（tail biting）的行為？以及有哪些方法可預防減少這種行為？（10 分）',
  ANS_TAIL),
 ('3', '在豬隻球蟲的診斷上，請分別就臨床症狀、顯微組織病理檢查、以及糞便檢查三項，說明您預期可以看到那些現象，來做為您診斷為球蟲感染的依據（若您願意畫圖加強說明也可以）。（10 分）',
  ANS_COCCI),
 ('4', '在豬場這個層面，生物安全（biosecurity）須注意哪些事情？（10 分）',
  ANS_BIO),
]
ESS108 = [
 ('1', '請說明造成豬隻胃潰瘍（胃食道區潰瘍）的危險因子（risk factors）有哪些？（10 分）', ANS_ULCER108),
 ('2', '請說明有哪些原因可能會造成豬隻的咬尾巴（tail biting）的行為？以及有哪些方法可預防減少這種行為？（10 分）', ANS_TAIL),
 ('3', '在豬隻球蟲的診斷上，請分別就臨床症狀、顯微組織病理檢查、以及糞便檢查三項，說明您預期可以看到那些現象。（10 分）', ANS_COCCI),
 ('4', '請說明豬黴漿菌肺炎（Mycoplasmal pneumonia of swine, MPS）的特性（5 分）。',
  _ans(
   _h(f'核心答案：講義「豬黴漿菌肺炎特性」七點（{pg(P9,6)}），5 分題寫滿這七點就夠'),
   _ol(
    f'<strong>病原與病程</strong>：由<strong>豬肺炎黴漿菌（<em>Mycoplasma hyopneumoniae</em>）</strong>引起的<strong>慢性呼吸道疾病</strong>；主要症狀是持續數週到數月的<strong>慢性、乾咳（nonproductive cough）</strong>，環境粉塵多時咳得更厲害（{pg(P9,15)}）。',
    f'<strong>空氣散佈，範圍廣</strong>：經飛沫、空氣與直接接觸傳播，豬隻飼養密集、交流頻繁時很容易擴散；台灣場內感染範圍 25–93%，屠宰場肺臟檢出率 20–80%（{pg(P9,7)}）。',
    '<strong>所有年齡的豬都可能感染</strong>。',
    f'<strong>高感染率、低死亡率</strong>：感染率 30–90%，但單純感染很少致死（morbidity high, mortality low，{pg(P9,15)}）。',
    f'<strong>降低生長速度與飼料換肉率</strong>：豬不太會死，但長得慢、吃得多長得少，是主要經濟損失來源（美國估計每年逾 20 億元，{pg(P9,7)}）。',
    f'<strong>破壞呼吸道的天然防禦——纖毛上皮</strong>：菌以 P97、P102、P159 等黏附蛋白附著在氣管、支氣管上皮的<strong>纖毛</strong>，造成纖毛停止擺動、聚集、脫落，上皮細胞與杯狀細胞流失（{pg(P9,9)}–{pg(P9,10)}）。',
    f'<strong>容易受到二次感染</strong>：纖毛清除功能壞了，其他細菌（<em>Pasteurella multocida</em>、<em>Streptococcus suis</em>、<em>Glaesserella parasuis</em>、<em>Actinobacillus pleuropneumoniae</em>）容易跟著感染，合併感染稱為<strong>地方性肺炎（enzootic pneumonia）</strong>（{pg(P9,5)}、{pg(P9,9)}）。'),
   _h('時間夠可以加分的補充'),
   _ol(
    f'<strong>病變</strong>：肺臟<strong>尖葉、心葉（與中間葉、膈葉前腹側）的前腹面</strong>出現紫紅到灰色（梅乾色）實質化區，較周圍正常組織塌陷；氣道有卡他性滲出物、所屬淋巴結腫大（{pg(P9,16)}–{pg(P9,17)}、{pg(P9,21)}）。組織學可見支氣管、細支氣管與血管周圍<strong>淋巴濾泡增生（lymphoid hyperplasia）</strong>形成袖套（{pg(P9,19)}–{pg(P9,20)}）。',
    f'<strong>沒有細胞壁</strong>（{pg(P9,4)}）：所以 <strong>penicillin 等 β-lactam 類抗生素無效</strong>（國考 104 年考過「分離出的單一病原對 penicillin 無感受性」，{pg(P9,38)}）。',
    f'<strong>預防</strong>：提供良好環境——空氣品質、通風、適當溫度、不過度擁擠；並廣泛使用 <em>M. hyopneumoniae</em> 疫苗控制臨床症狀（{pg(P9,25)}）。'))),
 ('5', '危害分析與重點管制（hazard analysis and critical control point, HACCP）有 7 項要點，請敘述之（5 分）。',
  f'{NOT}考卷題號被打叉，可能當年不考。HACCP 七原則（考卷旁紅字相同；出處：<a href="https://www.fda.gov/food/hazard-analysis-critical-control-point-haccp/haccp-principles-application-guidelines" target="_blank" rel="noopener">FDA HACCP Principles &amp; Application Guidelines</a>，與 Codex 相同）：<br>1. <strong>進行危害分析</strong>（hazard analysis）：列出各步驟可能的生物、化學、物理性危害。<br>2. <strong>決定重要管制點</strong>（critical control points, CCP）：能預防、消除或降低危害到可接受程度的步驟，例如屠體冷卻。<br>3. <strong>建立管制界限</strong>（critical limits）：每個 CCP 必須達到的數值，例如溫度、時間。<br>4. <strong>建立監測程序</strong>（monitoring）：怎麼量、多久量、誰量。<br>5. <strong>建立矯正措施</strong>（corrective actions）：監測發現偏離管制界限時怎麼處理。<br>6. <strong>建立確認程序</strong>（verification）：確認整個 HACCP 計畫有效，例如抽驗、檢查紀錄、大腸桿菌檢測。<br>7. <strong>建立紀錄與文件</strong>（record-keeping and documentation）。'),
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
          {exp if exp.startswith('<div') else f'<p class="quiz-explain">{exp}</p>'}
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
          <li><strong>答案都不是官方的</strong>：依今年講義判斷並附講義頁碼；考卷上的手寫答案與記號只當參考，和講義不符的照實寫出（例如 111 學年 Q24）。<strong>每一題的每個選項都寫出為什麼對或錯</strong>。</li>
          <li>約 9 題考生殖（淘汰原因、WEI、分娩、oxytocin、PGF2α、leptin）與屠宰衛生（屠體微生物、HACCP），<strong>今年沒有這兩份講義</strong>，標「今年講義尚未涵蓋」。生殖題用同一位老師 <strong>110 學年的生殖講義</strong>（2021-12-30「生殖系統疾病 配種豬隻的壽命」）逐題核對並寫頁碼；屠宰衛生題查了題目引用的論文、台灣屠體調查與美國法規，詳解裡附連結。其中 2 題答案在今年講義，插回週次筆記：111 學年 Q12（＝108 學年 Q15）站立發情＝背壓試驗（營養 p.61）、108 學年 Q28 <em>Campylobacter</em>（細菌 IV p.90）。</li>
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
