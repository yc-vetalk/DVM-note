"""豬病學「期末國考複習」頁（由 build_ruminant_final_exam.py 改寫；題目清單讀 國考專區/課程/豬病學/期末篩選/picks.tsv）。原說明：反芻動物疾病學「期末國考複習」頁：期末範圍（第 9–13 講）的歷屆國考題，依講義順序分章、章內依講義段落分小節。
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
D = 'DVM-note/大四上/豬病學/'
OUT = D + '期末國考.html'
TPL = D + 'week09_細菌性疾病III.html'
e = html.escape
PICKS = '國考專區/課程/豬病學/期末篩選/picks.tsv'
LECT = {9: ('細菌性疾病 III', 'week09_細菌性疾病III'), 10: ('細菌性疾病 IV', 'week10_細菌性疾病IV'),
        11: ('豬隻生產醫學', 'week11_豬隻生產醫學'), 14: ('營養與其他原因疾病', 'week14_營養與其他原因疾病'),
        15: ('寄生蟲、黴菌與黴菌毒素', 'week15_寄生蟲黴菌與黴菌毒素'), 99: ('延伸：今年講義沒教的相關題', None)}
SUBNAME = {'11 生產醫學': '初乳、免疫球蛋白與去勢', '講義外': '豬緊迫症候群（PSS）與其他', '講義外-其他寄生蟲': '其他豬寄生蟲（旋毛蟲、囊蟲、鞭蟲、胃蟲）'}
MOVE = {('傳染', '99-1#13'): '15.4 腎蟲'}   # 篩選後人工更正：答案是豬腎蟲，講義有教
GROUPS = {w: [] for w in LECT}; BUCKET = {}
for ln in open(PICKS, encoding='utf-8'):
    c = ln.rstrip('\n').split('\t')
    if len(c) < 3 or c[0].startswith('待'): continue
    g, s, qid = c[0], c[1], c[2]
    g = MOVE.get((s, qid), g)
    if g.startswith('講義外'): w = 99
    else: w = int(g.split()[0].split('.')[0])
    sub = SUBNAME.get(g) or g.split(' ', 1)[1]
    num = g.split()[0].split('.')[1] if '.' in g.split()[0] else '1'
    name = f'{num}. {sub}' if w != 99 else f'{1 if g == "講義外" else 2}. {sub}'
    if name not in GROUPS[w]: GROUPS[w].append(name)
    BUCKET.setdefault((w, name), []).append((s, qid, '~'))
GROUPS = {w: sorted(v) for w, v in GROUPS.items() if v}
LONG = {v: k for k, v in bank.SHORT.items()}
RES = {s: bank.resolve(s) for s in bank.SUBJECTS}
TAGS = {s: bank.load_tags(s) for s in bank.SUBJECTS}
def yr(qid): return int(qid.split('-')[0])

# ---- 沿用禽病學頁的條件練習腳本與樣式 ----
src = open(os.path.join(HERE, 'build_final_exam_review.py'), encoding='utf-8').read()
PX_JS = re.search(r"PX_JS = r'''(.*?)'''", src, re.S).group(1).replace('poultry-final-exam-v1', 'swine-final-exam-v1')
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
    CHIPS.append((w, f'{w:02d}' if w != 99 else '—', name))
    toc += f'<a onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{n}</span> {e(name)}（{len(keys)}）</a>\n'
    links = f'<a href="{page}.html">講義筆記</a>' if page else '今年講義沒教'
    wl = f'{w:02d}' if w != 99 else '—'
    rows += (f'<tr><td>{wl}</td><td><a onclick="showSection(\'{sid}\')" href="#section-{sid}">{e(name)}</a></td>'
             f'<td>{len(keys)}</td><td>{recent}</td><td>{links}</td></tr>\n')
    body += (f'<div class="section" id="section-{sid}"><div class="section-head"><div class="section-num">{n}</div><h2>{("第 " + str(w) + " 週・") if w != 99 else ""}{e(name)}</h2></div>\n'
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
<li>專技高考獸醫師六科 97–115 年試題中，和期末範圍（第 9–11、14–15 週，葉光勝老師 5 份講義）相關的豬題共 {uniq} 題（{bysubj}），依講義順序分章，章內依講義段落分小節，讀完一份講義就做那一章。</li>
<li>篩選方式：六科題庫依「題幹＋正確答案」的關鍵字初篩，再逐題人工確認；講義每個主題後附的國考題（111 題）全部收入。題目沒提到豬、但考的是講義教過的病原或機轉（例如黴菌毒素、梭菌毒素、缺鐵性貧血、類鼻疽）也收入。期中範圍的病、生殖與屠宰（講義未到）不收。</li>
<li>細菌與寄生蟲主要考在<strong>傳染病學</strong>；營養、胃潰瘍、病變型態多在<strong>病理學</strong>；類鼻疽、耶氏菌、弓蟲的公共衛生面在<strong>公衛</strong>。</li>
<li><strong>要練習請用第 2 節「條件練習」</strong>：勾章節、年份、題數，題目混在一起隨機出、一次一題，點選項才知道對錯，答錯的題會記在這個瀏覽器，下次可以只練錯題。</li>
<li>瀏覽列表時，每題先自己選，再點「顯示答案」：會看到官方答案、總評，以及 A–D 每個選項對或錯的原因；官方答案那一個選項用粗體標出。題號前的「普通疾病」「病理」等是考科。</li>
<li>同一個病的歷年題排在一起，看得出哪些是高頻考點。標「近五年」的是 111–115 年。最後一章「延伸」收今年講義沒教、但歷屆常考的豬題（豬緊迫症候群、旋毛蟲、豬肉囊蟲、鞭蟲等），時間不夠可以最後再看。</li>
</ul></div>
<div class="toolbar"><button type="button" onclick="toggleAll(true)">全部顯示答案</button><button type="button" onclick="toggleAll(false)">全部收起</button><label><input type="checkbox" id="recentOnly" onchange="filterRecent(this.checked)"> 只看近五年</label></div>
<div class="table-wrap"><table><thead><tr><th>週</th><th>講義</th><th>題數</th><th>近五年</th><th>連結</th></tr></thead><tbody>
{rows}</tbody></table></div>
<div class="alert alert-info"><div class="alert-label">資訊</div><p>詳解來自本站國考資料庫，逐選項寫原因，能對到講義的標頁碼；不是官方詳解。100 年第一次沒有官方答案，總評寫「依知識判斷」；官方一律給分的題照實標示。看圖題附原卷截圖。期中範圍的傳染病學國考題見 <a href="../../國考/獸醫傳染病學/豬病學統整.html">豬病學統整</a>；六科全部題目可在 <a href="../../國考/練習/index.html">國考練習系統</a>依章節或關鍵字查詢。</p></div>
</div>
'''
chips = ''.join(f'<label class="px-chip"><input type="checkbox" value="{w}" checked> <b>{lb}</b> {e(nm)} <span class="px-n">{sum(d["w"] == w for d in DATA)}</span></label>' for w, lb, nm in CHIPS)
practice = f'''<div class="section" id="section-practice"><div class="section-head"><div class="section-num">2</div><h2>條件練習（混合抽題）</h2></div>
<div id="px-setup">
<p class="sec-meta">設定條件後按「開始」。題目從勾選的章節混在一起隨機抽，作答前不會告訴你是哪一章，答完才顯示出處，練習先認出是哪個病。</p>
<div class="px-row"><div class="px-lab">範圍</div><div>
<div class="px-quick"><button type="button" data-q="all">全選</button><button type="button" data-q="9,10">細菌（09、10）</button><button type="button" data-q="11,14">生產與營養（11、14）</button><button type="button" data-q="15">寄生蟲與黴菌（15）</button><button type="button" data-q="9,10,11,14,15">不含延伸</button><button type="button" data-q="none">全部取消</button></div>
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
top = re.sub(r'<title>.*?</title>', '<title>豬病學：期末國考複習 - yc._vetalk</title>', tpl[:tpl.index('<section class="pagehead">')], count=1)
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
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">豬病學</a><span class="sep">›</span><span class="current">期末國考複習</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">豬病學期末國考複習</h1>
      <p class="page-subtitle">期末範圍 5 份講義（細菌 III、細菌 IV、生產醫學、營養、寄生蟲與黴菌）的歷屆國考題 {uniq} 題，跨六科，依講義順序分章</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">考選部專技高考獸醫師六科 97–115 年試題與官方答案；詳解取自本站國考資料庫，對照本學期葉光勝老師講義</div></div>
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
