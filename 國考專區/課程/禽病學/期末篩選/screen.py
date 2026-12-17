"""禽病學期末國考題初篩：六科（傳染、病理、普通疾病、實驗診斷、藥理、公衛）全部掃，依期末講義（第 13–33 份）分章。
用法（repo 根目錄）：python3 國考專區/課程/禽病學/期末篩選/screen.py [all] > 國考專區/課程/禽病學/期末篩選/screen_all.txt
加 all 會連「通論」「zz」「期中」「觀賞鳥」桶的題目都印出來。
判斷：用「題幹＋正確答案選項」分類（何者錯誤題的干擾選項常提到別的病）；只在干擾選項命中的放 zz 桶。
順序：期末專一病名 → 期中病名（另存）→ 總論章（黴菌、非傳染、生產、免疫、疫苗、血清學）。"""
import csv, re, collections, sys

R = list(csv.DictReader(open('國考專區/索引.tsv', encoding='utf-8'), delimiter='\t'))
EXIST = {(l.split('\t')[1], l.split('\t')[2].strip()): l.split('\t')[0]
         for l in open('國考專區/課程/禽病學/期末篩選/existing_305.tsv', encoding='utf-8') if l.strip()}

EMB = re.compile(r'雞胚胎?|雞蛋胚|雞胚纖維|chick(en)? embryo|embryonated|SPF ?雞蛋|雞紅血球|雞血球|chicken (red )?(blood|erythro)', re.I)
AV = re.compile(r'禽|雞|鴨|鵝|鴿|鵪鶉|雛|鴕鳥|鳥|poultry|chicken|chick\b|avian|fowl|duck|goose|geese|turkey|pigeon|quail|broiler|layer|\bhens?\b|bird|psittac|鸚鵡', re.I)
PET = re.compile(r'鸚鵡|鴿|觀賞鳥|寵物鳥|伴侶鳥|籠鳥|psittac|pigeon|parrot|budgerigar|虎皮|金絲雀|canary|cockatiel|玄鳳|雀科|文鳥|八哥|九官', re.I)
POULTRY = re.compile(r'家禽|雞|鴨|鵝|火雞|鵪鶉|poultry|chicken|broiler|layer|duck|goose|turkey|quail', re.I)

# (章, regex, 本身就是禽類專屬)
FINAL = [
 ('33 禽披衣菌病', r'Chlamyd|披衣菌|鸚鵡熱|psittacosis|ornithosis|鳥疫', 0),
 ('28 傳染性鼻炎', r'傳染性鼻炎|傳染性可利查|可利查|coryza|paragallinarum|Avibacterium|Haemophilus gallinarum', 1),
 ('27 傳染性漿膜炎', r'Riemerella|anatipestifer|傳染性漿膜炎|鴨疫|new duck disease|鴨傳染性漿膜炎', 1),
 ('26 家禽霍亂', r'家禽霍亂|禽霍亂|fowl cholera|avian cholera|Pasteurella multocida|多殺性巴氏|巴氏桿菌|巴斯德桿菌|PlpE', 0),
 ('25 家禽結核病', r'結核|tubercul|Mycobacter|分枝桿菌|抗酸', 0),
 ('23 葡萄球菌感染症', r'Staphylococc|葡萄球菌|bumblefoot|趾瘤|腳趾瘤', 0),
 ('24 沙門氏菌感染症', r'Salmonell|沙門|雛白痢|pullorum|gallinarum|家禽傷寒|fowl typhoid|副傷寒|paratyphoid|arizona|Enteritidis|Typhimurium|腸炎沙門', 0),
 ('19 禽間質肺病毒', r'肺病毒|pneumovir|metapneumo|腫頭|swollen head|火雞鼻氣管炎|turkey rhinotracheitis|\bTRT\b|\bAPV\b|aMPV', 1),
 ('29 大腸桿菌症', r'E\. ?coli|Escherichia|大腸桿菌|colibacill|臍炎|omphalitis|卵黃囊(炎|感染)|蜂窩性組織炎|cellulitis|Hjarre|輸卵管炎|卵黃性腹膜炎|egg peritonitis', 0),
 ('30 梭菌感染症', r'Clostridi|梭菌|梭狀|perfringens|colinum|潰瘍性腸炎|ulcerative enteritis|鵪鶉病|quail disease|壞死性腸炎|necrotic enteritis|肉毒|botulin|limberneck|軟頸|壞疽性皮膚炎|gangrenous dermatitis', 0),
 ('31 黴漿菌症', r'Mycoplasma|黴漿菌|徽漿菌|霉漿菌|gallisepticum|synoviae|meleagridis|慢性呼吸器病|慢性呼吸道病|\bCRD\b|傳染性滑膜炎|infectious synovitis|傳染性鼻竇炎|infectious sinusitis', 0),
 ('32 原蟲感染症', r'球蟲|coccidi|Eimeria|住血原蟲|白冠病|Leucocytozo|住白血球|組織滴蟲|黑頭病|Histomonas|blackhead|盲腸蟲|Heterakis|毛滴蟲|Trichomon|Plasmodium|瘧原蟲|Haemoproteus|血變原蟲|Cryptosporid|隱孢子|庫蠓|Culicoides', 0),
 ('20 禽痘', r'禽痘|雞痘|鴿痘|火雞痘|fowl ?pox|avipox|poxvir|痘病毒|Bollinger|Borrel|翼膜', 0),
 ('21 水禽疾病一', r'鴨病毒性肝炎|鴨肝炎|duck (viral |virus )?hepatitis|\bDVH\b|DHAV|鴨瘟|duck plague|鴨病毒性腸炎|duck virus enteritis|\bDVE\b|anatid', 1),
 ('22 水禽疾病二', r'小病毒|parvovir|Derzsy|雛鵝瘟|鵝瘟|小鵝瘟|短喙|短嘴|出血性腎炎腸炎|HNEG|goose hemorrhagic|坦布蘇|Tembusu|黃病毒', 0),
]
MID = re.compile(r'禽流感|禽流行性感冒|家禽流行性感冒|avian influenza|\bHPAI|\bLPAI|H5N\d|H7N\d|H9N2|新城病|Newcastle|\bNDV?\b|APMV|傳染性支氣管炎|infectious bronchitis|\bIBV?\b|喉頭氣管炎|laryngotracheitis|\bILTV?\b|馬立克|Marek|\bMDV?\b|淋巴性白血病|白血病|leukosis|\bALV\b|網狀內皮|reticuloendothel|\bREV\b|華氏囊病|infectious bursal|\bIBDV?\b|Gumboro|甘保羅|傳染性貧血|chicken (infectious )?an(a)?emia|\bCIAV?\b|\bCAV\b|里奧|呼腸孤|reovir|病毒性關節炎|viral arthritis|腱鞘炎|吸收不良|喙羽|PBFD|circovir|圓環病毒|多瘤|polyomavir|Pacheco|疱疹病毒.*鸚鵡', re.I)
GEN = [
 ('13 黴菌感染症', r'麴菌|Aspergill|aspergillosis|育雛肺炎|brooder pneumonia|念珠菌|Candida|candidiasis|鵝口瘡|thrush|嗉囊.*黴|真菌性|黴菌性|fungal|mycosis|Cryptococc|隱球菌', 0),
 ('14 非傳染性疾病', r'黃麴|aflatox|黴菌毒素|霉菌毒素|真菌毒素|mycotox|赭麴|ochratox|T-2|trichothec|zearalen|fumonisin|oosporein|deoxynivalenol|嘔吐毒|佝僂|rickets|腦軟化|encephalomalacia|白肌|滲出性素質|exudative diathes|營養性肌|維生素 ?E|vitamin E|硒|selenium|腹水症|ascites syndrome|肺高壓|pulmonary hypertens', 0),
 ('15 家禽生產', r'孵化|hatch|種蛋|育種|品種|白肉雞|蛋雞|肉雞|土雞|有色肉雞|強迫換羽|強制換羽|forced molt|光照|lighting|伴性|性連|sex.?link|雌雄鑑別|產蛋率|產蛋曲線|飼料效率|換肉率|入孵|出雛|速羽|遲羽|菜鴨|番鴨|土番鴨|祖代|父母代', 0),
 ('16 禽類免疫系統', r'華氏囊|bursa|Fabricius|胸腺|thymus|哈氏腺|Harderian|IgY|卵黃抗體|異嗜球|異嗜性|heterophil|H/L|母源抗體|移行抗體|maternal antibod|淋巴結', 0),
 ('17 疫苗與疫苗接種', r'疫苗|vaccin|點眼|噴霧|飲水免疫|in ovo|胚內|活毒|不活化|減毒|佐劑|adjuvant', 0),
 ('18 雞血清抗體力價判讀', r'血清學|血球凝集抑制|\bHI\b|ELISA|力價|titer|titre|樣本數|sample size|變異係數|\bCV\b|幾何平均|監測', 0),
]


def text(r): return ' '.join(r[k] for k in ['題幹', 'A', 'B', 'C', 'D'])
def prim(r): return r['題幹'] + ' ' + ' '.join(r[x] for x in 'ABCD' if x in r['答案'])
def first(rules, tx):
    for dst, rx, own in rules:
        if re.search(rx, tx, re.I): return dst, own
    return None, 0


out = collections.defaultdict(list)
for r in R:
    key = (r['科'], r['ID'])
    t = EMB.sub(' ', text(r)); p = EMB.sub(' ', prim(r)); st = EMB.sub(' ', r['題幹'])
    av = '禽' in r['物種'] or '禽' in r['自動物種'] or bool(AV.search(t))
    avst = bool(AV.search(st)) or '禽' in r['物種']
    pet = bool(PET.search(t)) and not POULTRY.search(t)
    ex = 'E' if key in EXIST else ''
    d, own = first(FINAL, p)
    if not d and MID.search(p) and (av or MID.search(st)):
        out['MID 期中範圍'].append((r, 'm' + ex)); continue
    if not d:
        d, own = first(GEN, p)
    if d:
        if pet and not ex:
            out['PET 觀賞鳥｜' + d].append((r, 'p')); continue
        if own or av:
            out[d].append((r, ('S' if (own or avst) else 'o') + ex))
        else:
            out[d + '｜通論'].append((r, 'g' + ex))
        continue
    d2, own2 = first(FINAL + GEN, t)
    if d2 and (own2 or av):
        out['zz 只在干擾選項｜' + d2].append((r, 'x' + ex))
    elif ex:
        out['?? 現有題未分類'].append((r, ex))

ALL = len(sys.argv) > 1
for k in sorted(out):
    L = out[k]
    print(f'\n######## {k}  ({len(L)}；科：{dict(collections.Counter(r["科"] for r, _ in L))}；現有：{sum("E" in f for _, f in L)})')
    if not ALL and ('通論' in k or k.startswith(('zz', 'MID', 'PET'))): continue
    for r, f in L:
        e = '詳' if r['詳解'] else '　'
        print(f"[{f}{e}] {r['科']} {r['ID']} ({r['答案']}) {r['題幹'][:90]} ‖ " + ' / '.join(r[x][:28] for x in 'ABCD'))
miss = [k for k in EXIST if not any((r['科'], r['ID']) == k for L in out.values() for r, _ in L)]
print('\n現有題沒進任何桶：', len(miss), miss[:20])
