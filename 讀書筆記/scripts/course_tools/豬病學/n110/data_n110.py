# 110 學年（2021 秋）豬病學學長姐筆記：期末範圍整合資料
# 來源：NTU/考古+國考/From 駱/大四上/豬病學/
#   豬病學筆記/期末/*.pages（11 份主題筆記，用 Pages 匯出文字）、期末豬病整理.xlsx、豬病學期末考筆記和考古整理.pdf
#   豬病學動動腦*.pdf（2021-12-09、12-16 分組案例）
# 同資料夾的 B06共筆/ 與 `From 駱 共筆/大四上/B06共筆（豬病）/` 逐檔相同，2026-12-17 已整合（見 ../b06/），這裡不重收。
# 2026-12-23 逐條對照 week09–15 的 .src 與 B06共筆補充：筆記內容九成以上本站已寫到，只收下列沒寫到或說法不同的部分。
# 頁面不列筆記作者姓名。
# 每週：sec＝插入週次筆記的哪一節；title＝框標題；items＝(內容, 筆記主題)

WEEKS = {
9: [dict(sec='sd', title='下痢豬的年齡判斷', items=[
    ('臨床判斷：<strong>小豬下痢先想梭菌</strong>（例如 <em>C. perfringens</em> type C、type A），<strong>生長肥育期的大豬出現黏液血便先想豬赤痢</strong>；可看會陰部被糞便沾染的情形判斷下痢程度。', '豬赤痢'),
]), dict(sec='lepto', title='豬用疫苗的不同說法', items=[
    ('筆記寫「小動物才有疫苗，<strong>豬還沒有疫苗</strong>，只能用抗生素控制」；本學期講義則寫爆發時 streptomycin 25 mg/kg（講義未寫途徑，臨床一般注射）<strong>配合疫苗</strong>（見本節上方）。兩種說法並列，考試照講義寫。', '鉤端螺旋體症'),
])],
10: [dict(sec='petx', title='疫苗在台灣的使用', items=[
    ('筆記補充（2021 年）：口服減毒活毒疫苗<strong>國外有，台灣比較少用</strong>，當時現場仍以 tiamulin、tylosin 等抗生素控制為主。', '增生性腸病'),
])],
11: [dict(sec='suckling', title='寄養時遮蓋氣味', items=[
    ('寄養（cross-fostering）時在<strong>養母與寄養仔豬身上噴優碘</strong>，蓋過原本的氣味，降低母豬排斥。', '台灣豬隻的生產醫學'),
])],
14: [dict(sec='behavior', title='磨欄杆是很癢的訊號', items=[
    ('豬平常會自己理毛，但如果看到豬<strong>一直在欄杆、柱子上磨蹭</strong>，代表已經癢到受不了，要想到<strong>疥癬</strong>（見<a href="week15_寄生蟲黴菌與黴菌毒素.html#section-mange">第 15 週疥癬</a>）；長期磨蹭也會磨壞硬體設備。', '行為問題'),
]), dict(sec='ulcer', title='好發族群與潰瘍後遺症', items=[
    ('除了 3–6 月齡的生長豬，<strong>分娩後的母豬</strong>也是胃潰瘍好發族群。', '胃潰瘍'),
    ('潰瘍癒合形成瘢痕 → 胃食道部的入口變窄 → 食物下不去 → <strong>嘔吐</strong>（慢性病豬嘔吐的原因之一）。', '胃潰瘍'),
])],
15: [dict(sec='cocci', title='其他 Isospora 種名', items=[
    ('筆記列的豬球蟲除了 <em>I. suis</em>（現名 <em>Cystoisospora suis</em>）與少見的 <em>Eimeria</em>，還有 <em>Isospora almaataensis</em>（筆記拼作 almataensis）與 <em>I. neyrai</em>；講義只寫 <em>C. suis</em>，臨床上主要致病的也是它。', '寄生蟲'),
]), dict(sec='mange', title='殺蟎劑的舊說法', items=[
    ('筆記列的殺蟎劑是 lindane、malathion、ivermectin。lindane（有機氯）與 malathion（有機磷）是較舊的藥，lindane 已列入斯德哥爾摩公約、多國禁用；考試照講義寫 ivermectin 與講義 p.82 表列藥物。', '寄生蟲'),
]), dict(sec='kidney', title='「3 個月」和「9–12 個月」不要搞混', items=[
    ('筆記的期末整理表寫「幼蟲在體內成熟需要 3 個月」，同一份筆記的寄生蟲篇與考古整理又寫 9–12 個月。對照講義：<strong>3 個月以上</strong>是年輕成蟲在<strong>肝臟遊走</strong>的時間；<strong>9–12 個月</strong>才是從感染到隨尿排卵的潛伏期。國考問「成熟需 9 個月」「幼蟲成熟期很長」都是指後者。', '期末整理表、寄生蟲'),
])],
}

REPRO = [
    ('難產', [
        '難產原因比例（筆記表格）：子宮無力 37.0%、胎位不正 33.5%、產道阻塞 13.0%、子宮偏折 9.5%、胎兒與骨盆不相稱 4.0%、母豬過度興奮 3.0%。',
        '胎衣滯留：陰道檢查後移除，給 <strong>oxytocin 20 IU</strong>（筆記沒寫途徑）。',
        '子宮脫出少見但死亡率高：脫出時<strong>卵巢動脈破裂</strong>造成突然大出血死亡。急性敗血性子宮炎多因死胎留在子宮，預後差，治療常不符經濟效益而淘汰。',
        '誘導分娩：預產期前 1–2 天 IM 注射 PGF2α 或類似物（cloprostenol、luprostiol），<strong>6–8 小時後打第二次</strong>效果較好；筆記另寫可用半量注射在陰戶黏膜下。',
    ]),
    ('女豬與公豬的配種管理', [
        '女豬多在約 <strong>170 日齡</strong>選入，和其他女豬同欄，再每天短時間放入公豬刺激並觀察發情。',
        '女豬淘汰原因依好發順序：<strong>不發情、屢配不孕、腳弱</strong>、其他、疾病、假懷孕、流產（B06 共筆寫「不發情，其次腳弱」）。',
        '新引進的公豬至少<strong>隔離 2 週</strong>，之後和未懷孕母豬同欄約一個月才開始使用。',
    ]),
]

SLAUGHTER = [
    ('沙門氏菌與抗藥性', [
        '台灣屠體分離到的沙門氏菌血清型：<strong><em>S.</em> Derby &gt; <em>S.</em> Anatum &gt; <em>S.</em> Typhimurium</strong>；<em>S.</em> Choleraesuis 少見於屠體或豬肉汙染。',
        '對 fluoroquinolone 有抗藥性的 <em>S.</em> Choleraesuis 可由豬傳給人，筆記據此寫「經濟動物應禁用 fluoroquinolone」（實際用藥以現行法規為準）。',
        '6 種食因性病原中<strong>彎曲桿菌總量最多</strong>；<strong>沙門氏菌最受關注</strong>，因為是嚴重的人畜共通病。',
    ]),
    ('LA-MRSA 與法規背景', [
        '伴侶動物分離到的 MRSA 仍以<strong>人類型</strong>為主；隱憂是 LA-MRSA 最後可能適應人類、造成長期感染。',
        '民國 87 年 6 月 24 日施行畜牧法後，屠宰衛生檢查改由當時的農委會動植物防疫檢疫局執行；至民國 107 年 12 月有家禽屠宰場 114 家、家畜屠宰場 58 家，由駐場屠宰衛生檢查獸醫師採樣。',
    ]),
]

# 豬病學動動腦（110 學年 2021-12-09、12-16）
DDN_CASE = [
    ('教案 1-1', '一貫豬場 11–15 週齡的豬有些生病、有些死亡：活力差、沉鬱、發燒（41.5°C）；部分豬耳朵與鼻吻部紅色到紫色發紺；有些咳嗽、體重減輕；全身皮膚可見大小不一的出血點與出血斑。'),
    ('教案 1-2', '剖檢：胃內無食物，肝、脾腫大，淋巴結出血；肺臟藍灰色變色（blue-grey discoloration）、摸起來像橡膠般堅實；氣道有黏液性滲出物。從臟器分離到<strong>革蘭氏陰性</strong>細菌，商品化生化套組：<strong>citrate 陽性、ONPG 陰性</strong>。'),
]
DDN_CYAN = [
    ('營養', '桑葚心（Vit E／硒缺乏，少見）'),
    ('細菌', '<em>Actinobacillus suis</em>、APP（甚急性型全身發紺、末期嚴重呼吸困難）、<em>E. coli</em>、豬丹毒、敗血性沙門氏菌症、<em>S. suis</em>、嚴重腎盂腎炎、<em>M. suis</em>（耳朵發紺、貧血、黃疸）、巴氏桿菌（耳尖發紺）、<em>Klebsiella pneumoniae</em>（離乳後 1–4 週猝死、發紺）'),
    ('病毒', '豬瘟（CSF）、非洲豬瘟（ASF，肢端、耳、胸腹不規則紫色）、PRRS、血球凝集性腦脊髓炎病毒（新生仔豬呼吸困難與發紺）、豬惡性卡他熱（Ovine herpesvirus 2）'),
    ('黴菌毒素', 'Fumonisin（<em>Fusarium moniliforme</em>、<em>F. proliferatum</em>，豬肺水腫）'),
    ('其他', '血紅素異常（一氧化碳血紅素、變性血紅素）、內臟扭轉'),
]
DDN_PNEU = [
    ('化膿性支氣管肺炎', '前腹側實質化', '病變部位堅實', '支氣管內有滲出物', '細菌（<em>P. multocida</em>、<em>S. suis</em>、<em>G. parasuis</em>、<em>B. bronchiseptica</em>、<em>T. pyogenes</em>）、<em>M. hyopneumoniae</em>'),
    ('間質性肺炎', '瀰漫', '<strong>整片像橡膠</strong>', '看不到', '病毒（PRRSV、PCV2）、革蘭氏陰性敗血症（沙門氏菌、<em>G. parasuis</em>）、蛔蟲幼蟲移行'),
    ('支氣管間質性肺炎', '前腹側實質化，其餘肺不塌陷', '前腹側堅實、後側像橡膠', '前腹側支氣管內有滲出物', '支氣管肺炎與間質性肺炎病原合併感染'),
    ('出血性支氣管肺炎', '肺門區或前腹側', '壞死或出血區非常堅實', '胸膜表面有纖維素、支氣管內有滲出物', 'APP、<em>Bordetella</em>'),
]

DIFF = [
    ('鉤端螺旋體疫苗', '豬還沒有疫苗，只能用抗生素（鉤端螺旋體症筆記）', '爆發時 streptomycin 25 mg/kg 配合疫苗', '兩種說法都列在第 9 週筆記；考試照講義'),
    ('腎蟲成熟時間', '期末整理表寫「3 個月」，寄生蟲篇寫 9–12 個月', '肝臟遊走 3 個月以上；潛伏期 9–12 個月', '筆記表格把肝內遊走時間寫成成熟時間；寫考卷用 9–12 個月'),
    ('疥癬用藥', 'lindane、malathion、ivermectin', 'ivermectin；p.82 表列 amitraz、phosmet、doramectin 等', '考試照講義；lindane 多國已禁用'),
    ('女豬淘汰原因順序', '不發情 → 屢配不孕 → 腳弱', 'B06 共筆：不發情，其次腳弱（本學期沒有生殖講義）', '兩份學生筆記都把不發情放第一'),
]
