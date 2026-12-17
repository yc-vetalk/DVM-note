"""反芻動物疾病學「期末國考複習」頁：期末範圍（第 9–13 講）的歷屆國考題，依講義順序分章、章內依講義段落分小節。
用法（repo 根目錄）：./.venv/bin/python 讀書筆記/scripts/exam_scraper/build_ruminant_final_exam.py
題目、官方答案、詳解都從六科資料庫讀（bank.resolve）：
- 普通疾病學：依標籤（國考專區/標籤/獸醫普通疾病學/）的章節與關鍵詞，用下方 RULES 自動分章（先符合先歸類）。
- 其他考科（傳染、病理、實驗診斷、藥理）：在 PICK 手動指定；還沒寫詳解的題頁面上顯示「詳解待寫」，
  詳解寫進 國考專區/詳解/<科>/<年-次>.txt 後重跑本腳本即可。
條件練習的介面與樣式沿用禽病學 build_final_exam_review.py（從該檔原始碼讀出，不重複維護）。"""
import html, json, os, re, sys
from datetime import date
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bank
REPO = os.path.abspath(os.path.join(HERE, '../../..')); os.chdir(REPO)
D = 'DVM-note/大四上/反芻動物疾病學/'
OUT = D + '期末國考.html'
TPL = D + 'week12_乳牛疾病.html'
e = html.escape

LECT = {9: ('非傳染性腸胃道疾病', 'week09_非傳染性腸胃道疾病'), 10: ('運動器疾病', 'week10_運動器疾病'),
        11: ('小反芻獸常見疾病與代謝異常', 'week11_代謝疾病'), 12: ('乳牛疾病', 'week12_乳牛疾病'),
        13: ('牛雌性生殖道疾病', 'week13_牛雌性生殖道疾病')}
# 各章小節（依講義順序）
GROUPS = {
    9: ['1. 檢查：ping、叩聽診、瘤胃液與腹水', '2. 急性乳酸酸中毒、SARA 與瘤胃炎', '3. 瘤胃鹼中毒與尿素中毒（講義外，常和酸中毒對比）',
        '4. 鼓脹與食道阻塞', '5. 創傷性網胃腹膜炎與創傷性心囊炎', '6. 迷走神經性消化不良', '7. 皺胃潰瘍、皺胃與瓣胃食滯',
        '8. 小腸阻塞', '9. 盲腸擴張扭轉與結腸積氣', '10. 瘤胃切開術（大外範圍）'],
    10: ['1. 倒牛與周邊神經麻痺', '2. 骨折'],
    11: ['1. 被動免疫', '2. 新生兒下痢與輸液計算', '3. 腸毒血症', '4. 妊娠毒血症', '5. 小反芻獸的低血鈣與低血鎂', '6. 尿檢與生化判讀'],
    12: ['1. 跛行與蹄葉炎', '2. 乳熱與 DCAD', '3. 青草痙攣（低血鎂）', '4. 能量負平衡、酮症與脂肪肝', '5. 皺胃移位與扭轉',
         '6. 皺胃移位的手術（大外範圍）', '7. 胎衣滯留'],
    13: ['1. 先天異常：freemartin 與白色女牛病', '2. 卵巢囊腫', '3. 難產', '4. 產後子宮炎與子宮內膜炎', '5. 子宮脫與陰道脫', '6. 流產與木乃伊胎'],
}
G = lambda w, i: (w, GROUPS[w][i - 1])
# 普通疾病學：(章節前綴 regex, 關鍵詞 regex, 去處)；去處 None＝不收。先符合先歸類。
RULES = [
    (r'G3-分娩難產', r'剖腹產|截胎|會陰裂傷|縫合法', None),
    (r'G1-牛羊', r'倒臥|downer|腓腸肌斷裂|(閉孔|坐骨|腓|脛|股|橈)神經', G(10, 1)),
    (r'技術-麻醉', r'橈神經麻痺', G(10, 1)),
    (r'G1-牛羊', r'骨折', G(10, 2)),
    (r'G1-牛羊', r'犢牛下痢|新生仔(羊|畜)下痢', G(11, 2)),
    (r'G1-牛羊', r'妊娠毒血症', G(11, 4)),
    (r'G1-牛羊', r'運輸病', G(11, 5)),
    (r'G1-牛羊-(消化|運動器)', r'腸毒血症', G(11, 3)),
    (r'G1-牛羊', r'皺胃固定|大網膜固定|toggle|栓釘|站立手術保定|皺胃瘻管|滾牛|牛體回轉', G(12, 6)),
    (r'G1-牛羊', r'皺胃(左側|右側)?異位|皺胃扭轉', G(12, 5)),
    (r'G1-牛羊', r'迷走神經', G(9, 6)),
    (r'G1-牛羊', r'皺胃(潰瘍|食滯|沾黏)|黑便|重瓣胃食滯', G(9, 7)),
    (r'G1-牛羊', r'TRP|創傷性|金屬探測|腹膜炎|鬐甲', G(9, 5)),
    (r'G1-牛羊', r'蹄葉炎|蹄底潰瘍|白線病|修蹄', G(12, 1)),
    (r'G1-牛羊', r'臌脹|bloat|食道(阻塞|梗塞)', G(9, 4)),
    (r'G1-牛羊', r'瘤胃酸中毒|SARA|角化不全|瘤胃炎', G(9, 2)),
    (r'G1-牛羊', r'瘤胃鹼中毒|尿素中毒|瘤胃腐敗|嘔吐', G(9, 3)),
    (r'G1-牛羊', r'腸套疊|腸阻塞|腸繫膜脂肪壞死', G(9, 8)),
    (r'G1-牛羊', r'盲腸|結腸積氣', G(9, 9)),
    (r'G1-牛羊', r'瘤胃切開|瘤胃開窗', G(9, 10)),
    (r'G1-牛羊', r'(?<![a-z])ping|叩聽診|瘤胃液|瘤胃聽診|瘤胃蠕動|瘤胃運動|腹腔穿刺|腹水', G(9, 1)),
    (r'G1-牛羊', r'低血鎂', G(12, 3)),
    (r'G1-牛羊', r'乳熱|DCAD|陰離子', G(12, 2)),
    (r'G1-牛羊', r'酮病|酮尿|BHB|NEFA|過肥牛|脂肪肝', G(12, 4)),
    (r'G3', r'胎衣滯留', G(12, 7)),
    (r'G3', r'Freemartin|白色女牛病', G(13, 1)),
    (r'G3', r'卵巢囊腫|濾泡囊腫|黃體囊腫|囊腫性黃體', G(13, 2)),
    (r'G3', r'難產|胎位|胎勢|胎兒(母體不相稱|過大)|子宮扭轉|子宮無力|助產器', G(13, 3)),
    (r'G3', r'子宮炎|子宮內膜炎|惡露|子宮防禦', G(13, 4)),
    (r'G3', r'子宮脫出|陰道脫', G(13, 5)),
    (r'G3', r'流產|新孢子蟲|木乃伊|浸漬胎|Q 熱|border', G(13, 6)),
]
# 其他考科：手動指定（科簡稱 ID → 去處）
PICK = {
    G(9, 2): ['病理 107-1#25', '病理 113-2#46', '實驗診斷 105-1#60', '病理 104-2#47', '病理 105-1#18', '病理 106-1#66', '病理 107-1#62', '傳染 97-2#57'],
    G(9, 4): ['病理 98-1#56', '病理 99-2#46', '病理 102-1#34', '病理 105-2#24', '病理 109-2#38', '病理 111-2#9', '藥理 104-2#26'],
    G(9, 5): ['病理 97-1#32'],
    G(9, 7): ['實驗診斷 102-1#67', '病理 114-2#43'],
    G(11, 1): ['實驗診斷 101-1#35', '實驗診斷 108-2#10', '實驗診斷 109-1#37'],
    G(11, 3): ['傳染 99-1#49', '傳染 98-2#54', '傳染 105-1#77', '傳染 103-2#37', '病理 97-2#54', '病理 109-2#53'],
    G(11, 4): ['實驗診斷 115-2#22', '病理 98-1#6'],
    G(11, 5): ['實驗診斷 102-2#56'],
    G(11, 6): ['實驗診斷 101-2#49', '實驗診斷 106-2#65', '實驗診斷 106-2#22', '實驗診斷 107-2#31', '實驗診斷 113-2#61'],
    G(12, 2): ['病理 107-1#4', '實驗診斷 98-2#63', '實驗診斷 99-2#11', '實驗診斷 101-1#65', '實驗診斷 108-1#32', '藥理 100-1#49'],
    G(12, 3): ['病理 102-2#72', '藥理 100-2#47', '藥理 109-2#48'],
    G(12, 4): ['實驗診斷 106-1#51', '實驗診斷 102-2#36', '實驗診斷 109-1#41', '藥理 98-1#43'],
    G(12, 5): ['病理 115-2#50', '實驗診斷 99-1#29'],
    G(12, 1): ['藥理 102-1#46'],
    G(13, 1): ['病理 97-1#49', '病理 103-2#54', '病理 113-2#72'],
    G(13, 2): ['病理 108-2#69', '病理 98-2#66', '藥理 103-2#48', '藥理 107-2#40', '病理 102-2#57', '病理 109-1#75'],
    G(13, 6): ['傳染 97-1#59', '傳染 97-1#64', '傳染 99-1#48', '傳染 99-2#43', '傳染 100-1#38', '傳染 100-1#53', '傳染 104-2#64',
               '傳染 103-2#45', '傳染 109-2#42', '傳染 114-2#52', '傳染 109-1#47',
               '傳染 108-1#44', '傳染 109-2#43', '傳染 109-2#52', '傳染 114-2#64', '傳染 110-2#51', '傳染 110-2#52', '傳染 112-2#48',
               '病理 114-2#74', '病理 115-2#75'],
}

LONG = {v: k for k, v in bank.SHORT.items()}
RES = {s: bank.resolve(s) for s in bank.SUBJECTS}
TAGS = {s: bank.load_tags(s) for s in bank.SUBJECTS}
BUCKET = {g: [] for g in [(w, n) for w in GROUPS for n in GROUPS[w]]}
def yr(qid): return int(qid.split('-')[0])
# 普通疾病學（依標籤）
gd = '獸醫普通疾病學'
for qid, t in sorted(TAGS[gd].items(), key=lambda x: (yr(x[0]), x[0])):
    for cre, kre, dst in RULES:
        if re.search(cre, t['章節']) and re.search(kre, t['關鍵詞'], re.I):
            if dst and (not t['章節'].startswith('G3') or re.search(r'牛|羊|通論', t['物種'])):
                BUCKET[dst].append(('普通疾病', qid, t['關鍵詞'].split(';')[0]))
            break
for g, ids in PICK.items():
    for x in ids:
        s, qid = x.split(' '); assert qid in RES[LONG[s]], ('題庫找不到', x)
        BUCKET[g].append((s, qid, '~'))
for g in BUCKET:   # 同一個病的題排在一起，再依年份；手動指定的其他考科排在最後
    BUCKET[g].sort(key=lambda r: (r[2] == '~', r[2], yr(r[1]), r[1]))

# ---- 沿用禽病學頁的條件練習腳本與樣式 ----
src = open(os.path.join(HERE, 'build_final_exam_review.py'), encoding='utf-8').read()
PX_JS = re.search(r"PX_JS = r'''(.*?)'''", src, re.S).group(1).replace('poultry-final-exam-v1', 'ruminant-final-exam-v1')
STYLE = re.search(r"top\.replace\('</head>', '''(<style>.*?</style>)", src, re.S).group(1)
STYLE = STYLE.replace('</style>', '.subj{font-size:.72rem;padding:1px 6px;border-radius:4px;background:var(--bg-soft,#f2ede6);margin-right:6px;vertical-align:middle}\n.noexp{color:var(--muted,#888);font-size:.88rem}\n</style>')

DATA = []; SEEN = set(); noexp = []
def ansidx(a, f):
    if a == '#': return []
    L = [x for x in 'ABCD' if x in a]
    return ['ABCD'.index(x) for x in L] or ([i for i in range(4) if '本題答案' in f[i + 1]] if f else [])
def figpath(s, qid):
    p, n = qid.split('#'); f = f'DVM-note/國考/練習/img/{LONG[s]}/{p}_{n}.jpg'
    return os.path.relpath(f, D) if os.path.exists(f) else None
def offa(a): return '一律給分' if a == '#' else (a or '官方未公布')
def qcard(s, qid):
    q = RES[LONG[s]][qid]; key = f'{s} {qid}'; p, n = qid.split('#')
    lab = f'{s} {p} #{n}'; f = q.get('e')
    recent = '<span class="tag tag-recent">近五年</span>' if yr(qid) >= 111 else ''
    fig = figpath(s, qid)
    h = (f'<div class="quiz-item"{"" if key in SEEN else " id=\"q-" + s + "-" + qid.replace("#", "_") + "\""}>{recent}'
         f'<span class="quiz-type quiz-type-mcq">{e(lab)}</span><div class="quiz-q">{e(q["q"])}</div>'
         + (f'<div class="figure exam-fig"><img src="{fig}" alt="原卷附圖" loading="lazy"><div class="figure-source">來源：考選部試題原卷截圖</div></div>' if fig else '')
         + '<ul class="quiz-options">' + ''.join(f'<li>({L}) {e(v)}</li>' for L, v in zip('ABCD', q['o'])) + '</ul>')
    if f:
        ans = ansidx(q['a'], f)
        lis = ''.join(f'<li{" class=\"ans\"" if i in ans else ""}><strong>({L})</strong> {e(f[i + 1])}</li>' for i, L in enumerate('ABCD'))
        ex = f'<p class="quiz-explain"><strong>解析</strong>：{e(f[0])}</p><ul class="opt-explain">{lis}</ul>'
    else:
        ex = '<p class="noexp">逐選項詳解尚未寫（資料庫這一科還沒寫到這題）。</p>'; noexp.append(key)
    SEEN.add(key)
    return h + f'<details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">官方答案：{e(offa(q["a"]))}</div>{ex}</details></div>\n'
def pdata(s, qid, w, cn, gname):
    q = RES[LONG[s]][qid]; f = q.get('e'); p, n = qid.split('#')
    DATA.append(dict(k=f'{s} {qid}', w=w, cn=cn, g=gname, lab=f'{s} {p} #{n}', q=q['q'], o=q['o'], ans=ansidx(q['a'], f),
                     off=offa(q['a']), s=f[0] if f else '（逐選項詳解尚未寫）', x=f[1:5] if f else ['', '', '', ''], y=yr(qid), fig=figpath(s, qid)))

names = {'overview': '怎麼用這頁', 'practice': '條件練習'}
toc = ('<div class="section-label">總覽</div>\n<a onclick="showSection(\'overview\')" id="nav-overview"><span class="nav-icon">1</span> 怎麼用這頁</a>\n'
       '<a onclick="showSection(\'practice\')" id="nav-practice"><span class="nav-icon">2</span> 條件練習（混合抽題）</a>\n'
       '<div class="section-label" style="margin-top:8px;">依講義分章</div>\n')
rows = body = ''; n = 2; CHIPS = []; subjcount = {}
for w in sorted(GROUPS):
    name, page = LECT[w]; sid = f'w{w}'; groups = [(g, BUCKET[(w, g)]) for g in GROUPS[w] if BUCKET[(w, g)]]
    keys = [f'{s} {q}' for _, rs in groups for s, q, _ in rs]
    for k in keys: subjcount[k.split()[0]] = subjcount.get(k.split()[0], 0) + 1
    names[sid] = name; n += 1; recent = sum(yr(k.split()[1]) >= 111 for k in keys)
    CHIPS.append((w, f'{w:02d}', name))
    toc += f'<a onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{n}</span> {e(name)}（{len(keys)}）</a>\n'
    links = f'<a href="{page}.html">講義筆記</a>'
    rows += (f'<tr><td>{w:02d}</td><td><a onclick="showSection(\'{sid}\')" href="#section-{sid}">{e(name)}</a></td>'
             f'<td>{len(keys)}</td><td>{recent}</td><td>{links}</td></tr>\n')
    body += (f'<div class="section" id="section-{sid}"><div class="section-head"><div class="section-num">{n}</div><h2>第 {w} 講・{e(name)}</h2></div>\n'
             f'<p class="sec-meta">{len(keys)} 題（近五年 {recent} 題）。{links}</p>\n')
    for gname, rs in groups:
        for s, q, _ in rs:
            if f'{s} {q}' not in SEEN: pdata(s, q, w, name, gname)
        body += f'<h3>{e(gname)}（{len(rs)}）</h3>\n' + ''.join(qcard(s, q) for s, q, _ in rs)
    body += '</div>\n'
uniq = len(SEEN); today = date.today().isoformat()
bysubj = '、'.join(f'{k} {v}' for k, v in sorted(subjcount.items(), key=lambda x: -x[1]))
overview = f'''<div class="section" id="section-overview"><div class="section-head"><div class="section-num">1</div><h2>怎麼用這頁</h2></div>
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>專技高考獸醫師六科 97–115 年試題中，屬於期末範圍（第 9–13 講）的牛羊題共 {uniq} 題（{bysubj}），依講義順序分章，章內依講義段落分小節，讀完一份講義就做那一章。</li>
<li>這門課的期末內容（消化、代謝、運動器、產科）主要考在<strong>普通疾病學</strong>，其次是病理學與實驗診斷學；傳染病學只有腸毒血症與流產病原。</li>
<li><strong>要練習請用第 2 節「條件練習」</strong>：勾章節、年份、題數，題目混在一起隨機出、一次一題，點選項才知道對錯，答錯的題會記在這個瀏覽器，下次可以只練錯題。</li>
<li>瀏覽列表時，每題先自己選，再點「顯示答案」：會看到官方答案、總評，以及 A–D 每個選項對或錯的原因；官方答案那一個選項用粗體標出。題號前的「普通疾病」「病理」等是考科。</li>
<li>同一個病的歷年題排在一起，看得出哪些是高頻考點。標「近五年」的是 111–115 年。小節標「講義外」「大外範圍」的是講義沒教、但和本章內容緊密相關的題，時間不夠可以最後再看。</li>
</ul></div>
<div class="toolbar"><button type="button" onclick="toggleAll(true)">全部顯示答案</button><button type="button" onclick="toggleAll(false)">全部收起</button><label><input type="checkbox" id="recentOnly" onchange="filterRecent(this.checked)"> 只看近五年</label></div>
<div class="table-wrap"><table><thead><tr><th>講</th><th>講義</th><th>題數</th><th>近五年</th><th>連結</th></tr></thead><tbody>
{rows}</tbody></table></div>
<div class="alert alert-info"><div class="alert-label">資訊</div><p>詳解來自本站國考資料庫：普通疾病學已全部寫完；病理學、實驗診斷學、藥理學與部分傳染病學題目還在寫，這些題先顯示官方答案（目前 {len(noexp)} 題）。100 年第一次沒有官方答案，總評會寫「依知識判斷為 X」。看圖題附原卷截圖。期中範圍（第 1–8 講）的傳染病學國考題見 <a href="../../國考/獸醫傳染病學/反芻動物疾病學統整.html">歷屆國考題統整</a>；六科全部題目可在 <a href="../../國考/練習/index.html">國考練習系統</a>依章節或關鍵字查詢。</p></div>
</div>
'''
chips = ''.join(f'<label class="px-chip"><input type="checkbox" value="{w}" checked> <b>{lb}</b> {e(nm)} <span class="px-n">{sum(d["w"] == w for d in DATA)}</span></label>' for w, lb, nm in CHIPS)
practice = f'''<div class="section" id="section-practice"><div class="section-head"><div class="section-num">2</div><h2>條件練習（混合抽題）</h2></div>
<div id="px-setup">
<p class="sec-meta">設定條件後按「開始」。題目從勾選的章節混在一起隨機抽，作答前不會告訴你是哪一章，答完才顯示出處，練習先認出是哪個病。</p>
<div class="px-row"><div class="px-lab">範圍</div><div>
<div class="px-quick"><button type="button" data-q="all">全選</button><button type="button" data-q="9,12">消化與代謝（09、12）</button><button type="button" data-q="10,13">運動器與產科（10、13）</button><button type="button" data-q="11">小反芻獸（11）</button><button type="button" data-q="none">全部取消</button></div>
<div class="px-chips">{chips}</div></div></div>
<div class="px-row"><div class="px-lab">年份</div><div class="px-radio" data-name="yr"><label><input type="radio" name="yr" value="0" checked> 不限</label><label><input type="radio" name="yr" value="106"> 近十年（106–115）</label><label><input type="radio" name="yr" value="111"> 近五年（111–115）</label></div></div>
<div class="px-row"><div class="px-lab">題數</div><div class="px-radio"><label><input type="radio" name="num" value="10"> 10</label><label><input type="radio" name="num" value="20" checked> 20</label><label><input type="radio" name="num" value="30"> 30</label><label><input type="radio" name="num" value="50"> 50</label><label><input type="radio" name="num" value="0"> 全部</label></div></div>
<div class="px-row"><div class="px-lab">其他</div><div class="px-radio"><label><input type="checkbox" id="px-wrong"> 只練錯題（目前 <span id="px-wrongn">0</span> 題）</label><label><input type="checkbox" id="px-hidechap" checked> 作答前隱藏出處</label></div></div>
<div class="px-go"><button type="button" class="px-btn primary" id="px-start">開始</button><span id="px-avail"></span><button type="button" class="px-btn" id="px-clear" title="清除這個瀏覽器記錄的錯題">清除錯題紀錄</button></div>
</div>
<div id="px-run" hidden></div>
</div>
'''
tpl = open(TPL, encoding='utf-8').read()
top = re.sub(r'<title>.*?</title>', '<title>反芻動物疾病學：期末國考複習 - yc._vetalk</title>', tpl[:tpl.index('<section class="pagehead">')], count=1)
top = top.replace('</head>', STYLE + '\n</head>', 1)
script = tpl[tpl.index('<script>\nfunction showSection'):]
i = script.index('const SECTION_NAMES'); j = script.index('};', i) + 2
script = script[:i] + 'const SECTION_NAMES = ' + json.dumps(names, ensure_ascii=False) + ';' + script[j:]
script = script.replace('</script>', '''function toggleAll(open) { document.querySelectorAll('details.quiz-reveal').forEach(d => d.open = open); }
function filterRecent(on) {
  document.querySelectorAll('.quiz-item').forEach(q => { q.style.display = on && !q.querySelector('.tag-recent') ? 'none' : ''; });
}
</script>''', 1)
script = script.replace('<div id="pdfPanel"', '<script>\nconst PX_DATA = ' + json.dumps(DATA, ensure_ascii=False).replace('</', '<\\/') + ';\n' + PX_JS + '</script>\n<div id="pdfPanel"', 1)
page = top + f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">反芻動物疾病學</a><span class="sep">›</span><span class="current">期末國考複習</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">反芻動物疾病學期末國考複習</h1>
      <p class="page-subtitle">期末範圍 5 份講義（第 9–13 講）的歷屆國考題 {uniq} 題，跨普通疾病學、病理學、實驗診斷學、藥理學、傳染病學，依講義順序分章</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">反芻動物疾病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">考選部專技高考獸醫師六科 97–115 年試題與官方答案；詳解取自本站國考資料庫，對照本學期講義</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{today}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">{uniq - len(noexp)} / {uniq} 題有逐選項詳解</div></div>
    </div>
  </div>
</section>

<div class="pagewrap">
  <nav class="toc">
{toc}  </nav>
  <main class="pagebody">
{overview}{practice}{body}<footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。題目來源：考選部公開試題。</footer>
  </main>
</div>

''' + script
open(OUT, 'w', encoding='utf-8').write(page)
print('題', uniq, bysubj, '無詳解', len(noexp))
for w in sorted(GROUPS):
    print(w, [(g.split('.')[0], len(BUCKET[(w, g)])) for g in GROUPS[w]])
if '-v' in sys.argv: print('\n'.join(noexp))
