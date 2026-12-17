"""豬病學期末國考題初篩：六科全部掃，依期末講義主題分章。輸出供人工逐題審閱。"""
import csv, re, collections, sys, os
os.chdir('/Users/yuchenchiu/Library/Mobile Documents/com~apple~CloudDocs/Desktop/DVM/上群')
R = list(csv.DictReader(open('國考專區/索引.tsv', encoding='utf-8'), delimiter='\t'))
SW = re.compile(r'豬|swine|porcine|\bpigs?\b|piglet|\bsows?\b|\bhogs?\b|\bgilts?\b|\bboars?\b|豚', re.I)
# (去處, regex, 是否本身就是豬專屬)
RULES = [
 ('09.1 黴漿菌', r'Mycoplasma|黴漿菌|徽漿菌|霉漿菌|氣喘病|地方性肺炎|enzootic pneumonia|Eperythrozoon|附紅血球|hyopneumoniae|hyorhinis|hyosynoviae|M\.\s?suis', 0),
 ('09.2 梭菌', r'Clostridi|梭菌|梭狀芽孢|產氣莢膜|perfringens|破傷風|tetan|difficile|novyi|septicum|肉毒|botulin|壞死性腸炎', 0),
 ('09.3 鉤端螺旋體', r'Leptospir|鉤端|鈎端|螺旋體病', 0),
 ('10.1 增生性腸病', r'Lawsonia|intracellularis|增(生|殖)性腸|迴腸炎|回腸炎|ileitis|proliferative ent|腸腺瘤', 1),
 ('09.4 豬赤痢', r'Brachyspira|Serpulina|hyodysenteriae|赤痢|血痢|痢疾|dysenter|螺旋體(性)?結腸|pilosicoli', 0),
 ('10.2 鏈球菌', r'Streptococc|鏈球菌|S\.\s?suis', 0),
 ('10.3 其他細菌', r'Actinobaculum|Eubacterium suis|Actinomyces suis|Burkholderia|Pseudomonas pseudomallei|類鼻疽|melioid|Campylobacter|彎曲桿菌|曲狀桿菌|Enterococc|腸球菌|Klebsiella|克雷伯|Yersinia|耶氏|耶爾森|膀胱炎|腎盂腎炎', 0),
 ('14.1 行為問題', r'咬尾|tail.?bit|咬耳|咬外陰|惡癖|刻板行為|stereotyp|攻擊行為|belly nos|食仔|savag|行為', 0),
 ('14.2 胃潰瘍', r'胃潰瘍|胃食道部|食道部|pars oesoph|pars esoph|gastric ulcer|胃(出血|潰瘍)', 0),
 ('14.3 礦物質', r'碘|iodine|鐵(缺乏|劑|葡聚糖|注射)|iron|缺鐵|貧血|角化不全|parakeratosis|鋅|zinc|佝僂|rickets|骨軟化|osteomalacia|骨質疏鬆|osteopor|鈣|磷|銅|copper|錳', 0),
 ('14.4 維生素', r'維生素|維他命|vitamin|硒|selenium|桑(椹|葚|椹)心|mulberry|食因性肝|營養性肝|hepatosis|白肌|biotin|生物素|泛酸|pantothen|鵝步|goose.?step|核黃素|riboflavin|小眼', 0),
 ('14.5 食鹽中毒', r'食鹽|鹽中毒|salt|鈉離子中毒|sodium ion|缺水|水中毒|water depriv|嗜酸(性)?(球|細胞)(性)?腦', 0),
 ('15.1 球蟲', r'球蟲|coccidi|Isospora|Cystoisospora|Eimeria', 0),
 ('15.2 弓蟲', r'弓(形)?蟲|弓漿蟲|Toxoplasm', 0),
 ('15.3 疥癬', r'疥癬|疥蟲|Sarcoptes|mange|scabie', 0),
 ('15.4 腎蟲', r'腎蟲|Stephanurus', 1),
 ('15.5 蛔蟲', r'蛔蟲|Ascaris|乳斑肝|milk.?spot', 0),
 ('15.6 黴菌病', r'黴菌病|真菌病|fungal|mycosis|Aspergill|Candida|念珠菌|麴菌病|Mucor|Pneumocystis|Histoplasm|皮癬菌|Microsporum|Trichophyton', 0),
 ('15.7 黴菌毒素', r'黴菌毒素|霉菌毒素|mycotox|黃麴|aflatox|赭麴|ochratox|citrinin|麴青黴|麥角|ergot|trichothec|新月毒|T-2|deoxynivalenol|\bDON\b|嘔吐毒|vomitox|zearalenon|玉米(黴|赤)|F-2|fumonisin|伏馬|肺水腫.*豬|豬.*肺水腫|雌激素.*(外陰|陰門)', 0),
 ('11 生產醫學', r'生物安全|biosecur|保育|離乳|剪齒|剪牙|斷尾|閹割|全進全出|all.?in|豬舍|飼養密度|飼育密度|分娩舍|分娩欄|哺乳仔|仔豬(死亡|保溫)|保溫|溫度|通風|水簾|育成率|離乳(前|後)|WEI|發情|配種|人工授精|淘汰|胎次|產仔數|窩仔|緊迫|PSS|惡性高熱|halothane|飼料效率|換肉率|屠宰', 0),
]
def text(r): return ' '.join(r[k] for k in ['題幹', 'A', 'B', 'C', 'D'])
def prim(r):  # 題幹＋正確答案選項（「何者錯誤」題的答案是錯誤敘述，但主題仍然對）
    return r['題幹'] + ' ' + ' '.join(r[x] for x in 'ABCD' if x in r['答案'])
MID = re.compile(r'豬瘟|CSF|ASF|PRRS|生殖(與|及)呼吸|圓環|PCV|假性狂犬|Aujeszky|口蹄|FMD|水疱|流行性下痢|PED|TGE|胃腸炎|冠狀|輪狀|流感|influenza|日本腦炎|細小病毒|parvovir|豬痘|胸膜肺炎|pleuropneumon|萎縮性鼻炎|Bordetella|Pasteurella|Glässer|Glaesser|parasuis|大腸桿菌|E\.? ?coli|水腫病|丹毒|Erysipel|沙門|Salmonell|滲出性表皮|hyicus|布氏|布魯氏|Brucell|E型肝炎|HEV', re.I)
def classify(tx):
    for dst, rx, own in RULES:
        if re.search(rx, tx, re.I): return dst, own
    return None, 0
out = collections.defaultdict(list)
for r in R:
    t = text(r)
    sw = '豬' in r['物種'] or '豬' in r['自動物種'] or bool(SW.search(t))
    swst = bool(SW.search(r['題幹'])) or '豬' in r['物種']
    dst, own = classify(prim(r))
    if dst:
        if own or sw: out[dst].append((r, 'S' if (own or swst) else 'o'))
        else: out[dst + '｜通論'].append((r, 'g'))
        continue
    d2, own2 = classify(t)
    if d2 and (own2 or sw):
        out['zz 只在干擾選項｜' + d2].append((r, 'x'))
lec = {(l.split('\t')[4], l.split('\t')[5]): l.split('\t')[0] + ' p.' + l.split('\t')[1] for l in open(sys.argv[1], encoding='utf-8') if l.split('\t')[5]}
for k in sorted(out):
    L = out[k]
    print(f'\n######## {k}  ({len(L)}；科：{dict(collections.Counter(r["科"] for r,_ in L))})')
    if ('通論' in k or k.startswith('zz')) and len(sys.argv) < 3: continue
    for r, f in L:
        ex = '詳' if r['詳解'] else '　'
        l = lec.get((r['科'], r['ID']), '')
        print(f"[{f}{ex}] {r['科']} {r['ID']} ({r['答案']}) {r['題幹'][:90]} ‖ " + ' / '.join(r[x][:28] for x in 'ABCD') + (f' 《講義{l}》' if l else ''))
