"""禽病學「期末國考複習」頁：把期末範圍（第 13–33 份講義）的國考題依講義順序分章，章內依自我測驗 spec 的小節分組。
用法（repo 根目錄）：python3 讀書筆記/scripts/exam_scraper/build_final_exam_review.py
題目＋官方答案取自 國考題彙整.md；詳解取自 詳解/*.txt；分章取自 自我測驗/week13–31 spec 的 ('x', id)，
week32、33 與 spec 沒引用的題目用下方 EXTRA 手動指定。產生後會自動跑 embed_exam_figs.py 嵌入看圖題截圖。
2026-12-17 起另讀 國考專區/課程/禽病學/期末篩選/picks.tsv（六科跨科篩選新增的題，題目與詳解從 bank.resolve 讀），
併進各章；傳染病學題的 key 仍是「年-次#題號」（沿用錯題紀錄），其他科是「科 年-次#題號」。"""
import glob, html, json, os, re, runpy, subprocess, sys, difflib, unicodedata
from datetime import date
C = '國考專區/課程/禽病學/'
OUT = 'DVM-note/大四上/禽病學/期末國考.html'
TPL = 'DVM-note/大四上/禽病學/期末統整.html'
e = html.escape

# ---- 題庫（同 md_to_html.py 的解析）----
t = open(C + '國考題彙整.md', encoding='utf-8').read()
QS = {}
def key_of(label):
    m = re.match(r'(\d+)年第(.)次・第(\d+)題', label); return f"{m.group(1)}-{'1' if m.group(2) == '一' else '2'}#{m.group(3)}"
for s in re.split(r'\n## ', t)[1:]:
    for b in s.split('\n', 1)[1].split('\n---\n'):
        m = re.search(r'\*（([^）]*)）\*\n\n(.*?)\n\n((?:- [A-D]\. [^\n]*\n?)+)(.*)', b, re.S)
        if not m: continue
        a = re.search(r'\*\*官方答案：([^*]*)\*\*(（[^）]*）)?', m.group(4))
        QS[key_of(m.group(1))] = (m.group(1), m.group(2).strip(), re.findall(r'- ([A-D])\. (.*)', m.group(3)),
                                  a.group(1) if a else '', (a.group(2) or '') if a else '')
EXP = {}
for f in sorted(glob.glob(C + '詳解/s*.txt')):
    for ln in open(f, encoding='utf-8').read().split('\n'):
        if ln.strip(): k, _, v = ln.partition('|'); EXP[k] = v
def normo(o): return [re.sub(r'[\W_]+', '', unicodedata.normalize('NFKC', v)).lower() for _, v in o]
def similar(a, b):
    return all(u == v or (len(u) > 3 and difflib.SequenceMatcher(None, u, v).ratio() >= 0.6) for u, v in zip(normo(a), normo(b)))
def resolve(k):
    v = EXP.get(k)
    if v and v.startswith('='):
        assert similar(QS[v[1:]][2], QS[k][2]), ('alias mismatch', k)
        return resolve(v[1:])
    return v

# ---- 分章 ----
PAGES = {int(re.match(r'week(\d+)', os.path.basename(p)).group(1)): os.path.basename(p)
         for p in glob.glob('DVM-note/大四上/禽病學/week*.html')}
CH = []   # (week, title, [(小節名, [ids])])
for f in sorted(glob.glob(C + '自我測驗/week*.py')):
    w = int(re.search(r'week(\d+)', f).group(1))
    if w < 13: continue
    ns = runpy.run_path(f)
    groups = [(g[0], [q[1] for q in g[2] if q[0] == 'x']) for g in ns['GROUPS']]
    CH.append((w, ns['TITLE'], [g for g in groups if g[1]]))
def ids_of(fn, idx): rows = [l.split('|')[0] for l in open(C + f'詳解/{fn}.txt', encoding='utf-8') if l.strip()]; return [rows[i - 1] for i in idx]
CH.append((32, '第 32 份・原蟲感染症', [
    ('1. 雞球蟲症', ids_of('s32_原蟲與寄生蟲', [5, 7, 14, 17, 19, 22, 34, 35, 36, 39, 41, 46, 37, 38, 24, 30, 47])),
    ('2. 住白血球蟲症（白冠病）', ids_of('s32_原蟲與寄生蟲', [1, 10, 18, 31, 21, 25, 33, 16, 32, 42, 45, 49, 12, 11, 23])),
    ('3. 組織滴蟲症（黑頭病）', ids_of('s32_原蟲與寄生蟲', [3, 6, 40, 26, 27, 44])),
    ('4. 其他原蟲（講義外補充）', ids_of('s32_原蟲與寄生蟲', [9, 13, 29])),
    ('5. 蠕蟲（講義外補充）', ids_of('s32_原蟲與寄生蟲', [2, 4, 8, 15, 20, 28, 43, 48, 50])),
]))
CH.append((33, '第 33 份・禽披衣菌病', [
    ('1. 病原與培養', ['98-2#43', '99-1#51', '100-2#58', '106-2#78', '103-2#20', '99-2#28', '112-2#30', '108-2#33']),
    ('2. 病變與人畜共通', ['108-1#30', '111-2#28']),
    ('3. 鑑別：鴿糞裡的隱球菌（講義外補充）', ['102-1#29', '106-2#65']),
]))
# spec 沒引用、但已寫詳解的期末題
EXTRA = {13: ['97-2#34', '102-2#23'], 21: ['114-2#26', '114-2#31'], 24: ['100-1#20'],
         26: ['100-2#20', '113-2#28', '100-1#19', '109-2#34'], 27: ['100-1#21', '105-2#40'],
         28: ['103-1#22', '106-2#41'], 30: ['102-1#35', '103-2#22', '108-2#25', '109-2#33'], 31: ['99-1#26'],
         32: ['100-1#17', '104-1#25', '102-1#71']}
for w, ids in EXTRA.items():
    ch = next(c for c in CH if c[0] == w); ch[2].append(('其他相關題', ids))
CH.append((99, '延伸：講義外的相關題', [
    ('1. 跨疾病比較', ['106-1#22', '105-2#23']),
    ('2. 講義沒教的細菌（補充）', ['97-2#26', '98-1#49', '110-2#25', '98-1#50', '108-1#28', '101-2#16', '103-1#20', '105-2#27', '108-2#27']),
]))
CH.sort(key=lambda c: c[0])

# ---- 六科跨科篩選新增的題（picks.tsv）----
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bank
LONGN = {'傳染': '獸醫傳染病學', '病理': '獸醫病理學', '藥理': '獸醫藥理學', '實驗診斷': '獸醫實驗診斷學', '普通疾病': '獸醫普通疾病學', '公衛': '獸醫公共衛生學'}
RES = {}
SUBJ = {}   # key -> 科（只有新增題）
def kid(k):
    return (k.split(' ', 1)[0], k.split(' ', 1)[1]) if ' ' in k else ('傳染', k)
for l in open(C + '期末篩選/picks.tsv', encoding='utf-8'):
    ch, grp, sj, qid = l.split('\t')[:4]; ch = int(ch)
    if LONGN[sj] not in RES: RES[LONGN[sj]] = bank.resolve(LONGN[sj])
    q = RES[LONGN[sj]][qid]; f = q.get('e')
    pp, no = qid.split('#'); y, t = pp.split('-')
    key = qid if sj == '傳染' else f'{sj} {qid}'
    lab = f"{y}年第{'一二'[int(t) - 1]}次・第{no}題" if sj == '傳染' else f'{sj} {pp} #{no}'
    a = '一律給分' if q['a'] == '#' else (q['a'] or '尚未取得')
    if key not in QS: QS[key] = (lab, q['q'], list(zip('ABCD', q['o'])), a, '')
    if f and not EXP.get(key): EXP[key] = '|'.join(f)
    SUBJ[key] = sj
    chap = next(c for c in CH if c[0] == ch)
    g = next((g for g in chap[2] if g[0] == grp), None)
    if g is None: g = (grp, []); chap[2].append(g)
    g[1].append(key)

allids = [i for c in CH for g in c[2] for i in g[1]]
miss = [i for i in allids if i not in QS]; noexp = [i for i in allids if not resolve(i)]
assert not miss, ('題庫找不到', miss)
s32 = [l.split('|')[0] for l in open(C + '詳解/s32_原蟲與寄生蟲.txt', encoding='utf-8') if l.strip()]
assert sorted(set(s32)) == sorted({i for c in CH if c[0] == 32 for g in c[2] for i in g[1]} - set(EXTRA[32]) - set(SUBJ)), 'week32 分組漏題或重複'

PX_JS = r'''
(function () {
  var KEY = 'poultry-final-exam-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { wrong: {} }; } catch (_) { return { wrong: {} }; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (_) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var st = load(); st.wrong = st.wrong || {};
  var setup = document.getElementById('px-setup'), run = document.getElementById('px-run');
  var chips = [].slice.call(setup.querySelectorAll('.px-chip input'));
  function val(name) { var r = setup.querySelector('input[name="' + name + '"]:checked'); return r ? +r.value : 0; }
  function pool() {
    var ws = {}; chips.forEach(function (c) { if (c.checked) ws[c.value] = 1; });
    var yr = val('yr'), wo = document.getElementById('px-wrong').checked;
    return PX_DATA.filter(function (d) { return ws[d.w] && d.y >= yr && (!wo || st.wrong[d.k]); });
  }
  function refresh() {
    document.getElementById('px-wrongn').textContent = Object.keys(st.wrong).length;
    var n = pool().length, want = val('num');
    document.getElementById('px-avail').textContent = '符合條件 ' + n + ' 題' + (n ? '，這次出 ' + (want && want < n ? want : n) + ' 題' : '');
    document.getElementById('px-start').disabled = !n;
  }
  setup.addEventListener('change', refresh);
  setup.querySelectorAll('.px-quick button').forEach(function (b) {
    b.onclick = function () {
      var q = b.dataset.q, on = {};
      if (q !== 'all' && q !== 'none') q.split(',').forEach(function (r) { var a = r.split('-'), lo = +a[0], hi = +(a[1] || a[0]); for (var i = lo; i <= hi; i++) on[i] = 1; });
      chips.forEach(function (c) { c.checked = q === 'all' || (q !== 'none' && !!on[c.value]); });
      refresh();
    };
  });
  document.getElementById('px-clear').onclick = function () {
    if (!confirm('確定清除錯題紀錄？')) return; st.wrong = {}; save(st); refresh();
  };
  document.getElementById('px-start').onclick = function () {
    var p = pool().slice();
    for (var i = p.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = p[i]; p[i] = p[j]; p[j] = t; }
    var want = val('num'); if (want) p = p.slice(0, want);
    start(p);
  };
  var hideChap = function () { return document.getElementById('px-hidechap').checked; };
  function start(list) {
    var i = 0, right = 0, wrongs = [];
    setup.hidden = true; run.hidden = false; document.body.classList.add('px-on');
    document.getElementById('section-practice').scrollIntoView({ block: 'start' });
    function src(d) { return '出處：' + (d.w < 99 ? '第 ' + d.w + ' 份・' : '') + esc(d.cn) + ' › ' + esc(d.g); }
    function show() {
      var d = list[i];
      run.innerHTML = '<div class="px-bar"><span>第 ' + (i + 1) + ' / ' + list.length + ' 題</span><div class="px-prog"><i style="width:' + (i / list.length * 100) + '%"></i></div><span>答對 ' + right + '</span><button type="button" class="px-btn" id="px-quit">結束</button></div>' +
        '<div class="px-card"><span class="quiz-type quiz-type-mcq">' + esc(d.lab) + '</span>' + (hideChap() ? '' : '<div class="px-src">' + src(d) + '</div>') +
        '<div class="px-q">' + esc(d.q) + '</div>' + (d.fig ? '<div class="figure exam-fig"><img src="' + d.fig + '" alt="原卷附圖"><div class="figure-source">來源：考選部試題原卷截圖</div></div>' : '') +
        '<div class="px-opts">' + d.o.map(function (o, j) { return '<button type="button" class="px-opt" data-j="' + j + '">(' + 'ABCD'[j] + ') ' + esc(o) + '</button>'; }).join('') + '</div>' +
        '<div class="px-hint" style="margin-top:8px">可按鍵盤 A–D 或 1–4 作答，Enter 下一題</div><div id="px-after"></div></div>';
      document.getElementById('px-quit').onclick = finish;
      run.querySelectorAll('.px-opt').forEach(function (b) { b.onclick = function () { answer(+b.dataset.j); }; });
    }
    function answer(j) {
      var d = list[i], card = run.querySelector('.px-card'); if (card.classList.contains('done')) return;
      card.classList.add('done');
      var ok = !d.ans.length || d.ans.indexOf(j) >= 0;
      run.querySelectorAll('.px-opt').forEach(function (b, x) { b.disabled = true; if (d.ans.indexOf(x) >= 0) b.classList.add('right'); });
      if (!ok) run.querySelectorAll('.px-opt')[j].classList.add('wrong');
      card.classList.add(ok ? 'ok' : 'no');
      if (ok) { right++; delete st.wrong[d.k]; } else { wrongs.push(d); st.wrong[d.k] = 1; }
      save(st);
      document.getElementById('px-after').innerHTML = '<div class="px-exp"><strong>' + (ok ? '✓ 答對' : '✗ 答錯') + '</strong>　官方答案：' + esc(d.off) +
        '<p style="margin:.5em 0 0"><strong>解析</strong>：' + esc(d.s) + '</p><ul>' +
        d.x.map(function (t, x) { return '<li' + (d.ans.indexOf(x) >= 0 ? ' style="font-weight:600"' : '') + '><strong>(' + 'ABCD'[x] + ')</strong> ' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<div class="px-src">' + src(d) + '</div></div><div class="px-next"><button type="button" class="px-btn primary" id="px-nx">' + (i + 1 < list.length ? '下一題 →' : '看結果') + '</button></div>';
      document.getElementById('px-nx').onclick = next;
    }
    function next() { i++; if (i < list.length) { show(); document.getElementById('section-practice').scrollIntoView({ block: 'start' }); } else finish(); }
    function finish() {
      document.removeEventListener('keydown', key);
      var done = i + (run.querySelector('.px-card.done') && i < list.length ? 1 : 0); if (done > list.length) done = list.length;
      var by = {}; wrongs.forEach(function (d) { var n = (d.w < 99 ? d.w + ' ' : '') + d.cn; by[n] = (by[n] || 0) + 1; });
      var rows = Object.keys(by).map(function (n) { return '<tr><td>' + esc(n) + '</td><td>' + by[n] + '</td></tr>'; }).join('');
      run.innerHTML = '<div class="px-res"><h3>' + right + ' / ' + done + ' 題答對' + (done ? '（' + Math.round(right / done * 100) + '%）' : '') + '</h3>' +
        (wrongs.length ? '<p>答錯 ' + wrongs.length + ' 題，已加入錯題紀錄。依講義分：</p><div class="table-wrap"><table><thead><tr><th>講義</th><th>錯題</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : (done ? '<p>全部答對！</p>' : '')) +
        '<div class="px-next" style="justify-content:flex-start">' + (wrongs.length ? '<button type="button" class="px-btn primary" id="px-redo">重做這次的錯題</button>' : '') + '<button type="button" class="px-btn" id="px-back">回設定</button></div></div>';
      var redo = document.getElementById('px-redo'); if (redo) redo.onclick = function () { document.addEventListener('keydown', key); start(wrongs.slice()); };
      document.getElementById('px-back').onclick = function () { run.hidden = true; setup.hidden = false; document.body.classList.remove('px-on'); refresh(); };
    }
    function key(ev) {
      if (ev.metaKey || ev.ctrlKey || ev.altKey || /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
      var card = run.querySelector('.px-card'); if (!card) return;
      var m = 'abcd'.indexOf(ev.key.toLowerCase()); if (m < 0) m = '1234'.indexOf(ev.key);
      if (m >= 0 && !card.classList.contains('done')) { ev.preventDefault(); answer(m); }
      else if (ev.key === 'Enter' && card.classList.contains('done')) { ev.preventDefault(); next(); }
    }
    document.removeEventListener('keydown', key); document.addEventListener('keydown', key);
    show();
  }
  refresh();
})();
'''

# ---- 產生 HTML ----
SEEN = set()   # 同一題出現在兩章時，只有第一次給 id
DATA = []      # 條件練習用：每題一筆（重複題只收第一次出現的章）
IMGDIR = 'DVM-note/國考/練習/img/獸醫傳染病學'
def pdata(k, w, cn, gname):
    lab, q, opts, a, note = QS[k]
    f = resolve(k).split('|')
    letters = [L for L in 'ABCD' if L in a]
    ans = ['ABCD'.index(L) for L in letters] or [i for i in range(4) if '正解' in f[i + 1] or '本題答案' in f[i + 1]]
    if '一律給分' in a + f[0]: ans = []            # 一律給分：選哪個都算對
    sj, qid = kid(k); yr, rest = qid.split('-'); n_, no = rest.split('#'); img = f'{yr}-{n_}_{no}.jpg'
    idir = IMGDIR if sj == '傳染' else f'DVM-note/國考/練習/img/{LONGN[sj]}'
    fig = os.path.relpath(os.path.join(idir, img), os.path.dirname(OUT)) if '圖' in q and os.path.exists(os.path.join(idir, img)) else None
    DATA.append(dict(k=k, w=w, cn=cn, g=gname, lab=lab, q=q, o=[v for _, v in opts], ans=ans,
                     off=(a if a and a != '尚未取得' else '官方未公布') + note, s=f[0], x=f[1:5], y=int(yr), fig=fig))
def qcard(k):
    lab, q, opts, a, note = QS[k]
    sj, qid = kid(k); yr = int(qid.split('-')[0]); recent = '<span class="tag tag-recent">近五年</span>' if yr >= 111 else ''
    fig = ''
    if sj != '傳染' and '圖' in q:   # 傳染病學的截圖由 embed_exam_figs.py 嵌入；其他科在這裡嵌（class 不同，embed 不會移除）
        img = os.path.join(f'DVM-note/國考/練習/img/{LONGN[sj]}', qid.replace('#', '_') + '.jpg')
        if os.path.exists(img):
            fig = (f'<div class="figure exam-fig exam-fig-x"><img src="{os.path.relpath(img, os.path.dirname(OUT))}" alt="{e(lab)} 原卷附圖" loading="lazy">'
                   f'<div class="figure-source">來源：考選部{LONGN[sj]}試題原卷截圖</div></div>')
    hid = k.replace('#', '_').replace(' ', '-')
    h = (f'<div class="quiz-item"{"" if k in SEEN else f' id="q-{hid}"'}>{recent}<span class="quiz-type quiz-type-mcq">{e(lab)}</span>'
         f'<div class="quiz-q">{e(q)}</div>' + fig + '<ul class="quiz-options">' + ''.join(f'<li>({L}) {e(v)}</li>' for L, v in opts) + '</ul>')
    ex = resolve(k); expl = ''
    if ex:
        f = ex.split('|'); ans = a.replace('或', '').replace('、', '').replace('一律給分', '').replace('尚未取得', '')
        lis = ''.join(f'<li{" class=\"ans\"" if L in ans else ""}><strong>({L})</strong> {e(f[i + 1])}</li>' for i, L in enumerate('ABCD'))
        expl = f'<p class="quiz-explain"><strong>解析</strong>：{e(f[0])}</p><ul class="opt-explain">{lis}</ul>'
    SEEN.add(k)
    return h + f'<details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">官方答案：{e(a) if a and a != "尚未取得" else "官方未公布"}{e(note)}</div>{expl}</details></div>\n'

toc = '<div class="section-label">總覽</div>\n<a onclick="showSection(\'overview\')" id="nav-overview"><span class="nav-icon">1</span> 怎麼用這頁</a>\n<a onclick="showSection(\'practice\')" id="nav-practice"><span class="nav-icon">2</span> 條件練習（混合抽題）</a>\n<div class="section-label" style="margin-top:8px;">依講義分章</div>\n'
names = {'overview': '怎麼用這頁', 'practice': '條件練習'}; rows = ''; body = ''
n = 2
CHIPS = []
for w, title, groups in CH:
    sid = f'w{w}'; name = re.sub(r'^第 \d+ 份・', '', title); ids = [i for g in groups for i in g[1]]
    names[sid] = name; recent = sum(int(kid(i)[1].split('-')[0]) >= 111 for i in ids)
    label = f'{w:02d}' if w < 99 else '＋'
    if not ids:   # 這份講義國考沒考過：只在總表列出
        rows += f'<tr><td>{label}</td><td>{e(name)}</td><td>0</td><td>0</td><td><a href="{PAGES[w]}">講義筆記</a>（國考未出過題）</td></tr>\n'
        continue
    n += 1
    CHIPS.append((w, label, name, len(set(ids))))
    toc += f'<a onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{n}</span> {e(name)}（{len(ids)}）</a>\n'
    links = []
    if w in PAGES: links.append(f'<a href="{PAGES[w]}">講義筆記</a>')
    if os.path.exists(C + f'自我測驗/{PAGES.get(w, "")[:-5]}.py'): links.append(f'<a href="自我測驗/quiz.html?c={PAGES[w][:-5]}">自我測驗</a>')
    rows += (f'<tr><td>{label}</td><td><a onclick="showSection(\'{sid}\')" href="#section-{sid}">{e(name)}</a></td>'
             f'<td>{len(ids)}</td><td>{recent}</td><td>{"・".join(links) or "—"}</td></tr>\n')
    body += (f'<div class="section" id="section-{sid}"><div class="section-head"><div class="section-num">{n}</div><h2>{e(title if w < 99 else name)}</h2></div>\n'
             f'<p class="sec-meta">{len(ids)} 題（近五年 {recent} 題）' + (f'。{"・".join(links)}' if links else '') + '</p>\n')
    for gname, gids in groups:
        for k in gids:
            if k not in SEEN: pdata(k, w, name, gname)
        body += f'<h3>{e(gname)}（{len(gids)}）</h3>\n' + ''.join(qcard(k) for k in gids)
    body += '</div>\n'
total = len(allids); uniq = len(set(allids)); today = date.today().isoformat()
_sc = {}
for _k in set(allids): _sc[kid(_k)[0]] = _sc.get(kid(_k)[0], 0) + 1
SUBJCOUNT = '、'.join(f'{a} {b}' for a, b in sorted(_sc.items(), key=lambda x: -x[1]))
overview = f'''<div class="section" id="section-overview"><div class="section-head"><div class="section-num">1</div><h2>怎麼用這頁</h2></div>
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>專技高考獸醫師六科（傳染病學、病理學、藥理學、公共衛生學、實驗診斷學、普通疾病學）97–115 年，屬於期末範圍（第 13–33 份講義）的禽病相關題共 {uniq} 題（各科題數：{SUBJCOUNT}），依講義順序排，章內依講義段落分小節，讀完一份講義就做那一章。</li>
<li>傳染病學以外的題目標籤會寫科目（例如「病理 103-2 #61」），放在各章的「其他科」小節或專題小節，例如第 14 份的黃麴毒素、維生素 E／硒，第 32 份的抗球蟲藥，第 33 份的鸚鵡熱公共衛生。</li>
<li><strong>要練習請用第 2 節「條件練習」</strong>：勾章節、年份、題數，題目混在一起隨機出、一次一題，點選項才知道對錯，答錯的題會記在這個瀏覽器，下次可以只練錯題。下面各章的題目列表適合讀講義前先瀏覽出題方向。</li>
<li>瀏覽列表時，每題先自己選，再點「顯示答案」：會看到官方答案、總評，以及 A–D 每個選項對或錯的原因；官方答案那一個選項用粗體標出。</li>
<li>詳解有標來源：寫「講義 p.N」的是講義內容，寫「補充」的是講義沒教、為了解題補的，寫「推測」的是推論。</li>
<li>標「近五年」的是 111–115 年的題目。最後一章「延伸」是講義沒教、但國考考過的相關題（講義外細菌與病毒、痛風、蛋品與屠宰衛生等），時間不夠可以最後再看。</li>
</ul></div>
<div class="toolbar"><button type="button" onclick="toggleAll(true)">全部顯示答案</button><button type="button" onclick="toggleAll(false)">全部收起</button><label><input type="checkbox" id="recentOnly" onchange="filterRecent(this.checked)"> 只看近五年</label></div>
<div class="table-wrap"><table><thead><tr><th>份</th><th>講義</th><th>題數</th><th>近五年</th><th>連結</th></tr></thead><tbody>
{rows}</tbody></table></div>
<div class="alert alert-info"><div class="alert-label">資訊</div><p>100 年第一次沒有官方答案，這些題的總評會寫「依知識判斷為 X」。官方「一律給分」的題，選哪個都算對。總評開頭寫「⚠存疑」的題，是詳解與官方答案或講義說法有出入，作答依官方答案。期中範圍與觀賞鳥的跨科題另存在 國考專區/課程/禽病學/期末篩選/，期末做完再處理。少數題目同時跟兩份講義有關，會在兩章各出現一次（共 {total - uniq} 題）。全部禽病國考題（含期中範圍與寵物鳥）見 <a href="../../國考/獸醫傳染病學/禽病學統整.html">歷屆國考題統整</a>。</p></div>
</div>
'''
chips = ''.join(f'<label class="px-chip"><input type="checkbox" value="{w}" checked> <b>{lb}</b> {e(nm)} <span class="px-n">{sum(d["w"] == w for d in DATA)}</span></label>' for w, lb, nm, c in CHIPS)
practice = f'''<div class="section" id="section-practice"><div class="section-head"><div class="section-num">2</div><h2>條件練習（混合抽題）</h2></div>
<div id="px-setup">
<p class="sec-meta">設定條件後按「開始」。題目從勾選的章節混在一起隨機抽，作答前不會告訴你是哪一章，答完才顯示出處，練習先認出是哪個病。</p>
<div class="px-row"><div class="px-lab">範圍</div><div>
<div class="px-quick"><button type="button" data-q="all">全選</button><button type="button" data-q="13-22">病毒・黴菌・非傳染（13–22）</button><button type="button" data-q="23-31,99">細菌（23–31＋講義外）</button><button type="button" data-q="32-33">原蟲・披衣菌（32–33）</button><button type="button" data-q="none">全部取消</button></div>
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
top = tpl[:tpl.index('<section class="pagehead">')].replace('禽病學：期末統整', '禽病學：期末國考複習')
top = top.replace('</head>', '''<style>
.tag-recent{font-size:.72rem;padding:1px 6px;border-radius:4px;border:1px solid var(--accent,#9a5b2e);color:var(--accent,#9a5b2e);margin-right:6px;vertical-align:middle}
.opt-explain{margin:.4em 0 0;padding-left:1.2em;list-style:none}
.opt-explain li.ans{font-weight:600}
.sec-meta{color:var(--muted,#777);font-size:.9rem}
.toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:12px 0}
.toolbar button{font:inherit;font-size:.88rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:6px;padding:4px 12px;cursor:pointer}
.toolbar label{font-size:.88rem;cursor:pointer}
.exam-fig img{max-width:460px}
.px-row{display:grid;grid-template-columns:4em 1fr;gap:10px;margin:14px 0;align-items:start}
.px-lab{font-weight:600;padding-top:4px}
.px-quick{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.px-quick button,.px-btn{font:inherit;font-size:.85rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer}
.px-btn.primary{background:var(--accent,#9a5b2e);border-color:var(--accent,#9a5b2e);color:var(--bg,#fff);font-weight:600;padding:6px 20px}
.px-chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:4px 12px}
.px-chip{font-size:.88rem;cursor:pointer;line-height:1.5}
.px-chip b{color:var(--accent,#9a5b2e);font-weight:600}
.px-n{color:var(--muted,#888);font-size:.8rem}
.px-radio{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.9rem;padding-top:4px}
.px-radio label{cursor:pointer}
.px-go{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:18px}
#px-avail{font-size:.9rem;color:var(--muted,#777)}
#px-clear{margin-left:auto}
.px-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;font-size:.9rem;margin-bottom:12px}
.px-prog{flex:1 1 120px;height:7px;border-radius:9px;background:var(--line,#ddd);overflow:hidden}
.px-prog i{display:block;height:100%;width:0;background:var(--accent,#9a5b2e);transition:width .2s}
.px-card{border:1px solid var(--line,#ddd);border-radius:10px;padding:16px 18px}
.px-card.ok{border-color:#3f7d4e}.px-card.no{border-color:#a8452f}
.px-q{font-weight:600;margin:.5em 0 .8em}
.px-opts{display:grid;gap:6px}
.px-opt{text-align:left;font:inherit;padding:8px 12px;border:1px solid var(--line,#ddd);border-radius:6px;background:var(--bg,#fff);color:inherit;cursor:pointer}
.px-opt:hover:not(:disabled){border-color:var(--accent,#9a5b2e)}
.px-opt:disabled{cursor:default}
.px-opt.right{border-color:#3f7d4e;background:rgba(63,125,78,.12);font-weight:600}
.px-opt.wrong{border-color:#a8452f;background:rgba(168,69,47,.12)}
.px-exp{margin-top:12px;padding:10px 12px;border-left:3px solid var(--accent,#9a5b2e);background:var(--bg-soft,#f7f4ef);border-radius:6px;font-size:.92rem}
.px-exp ul{margin:.4em 0 0;padding-left:1.1em;list-style:none}
.px-exp li{margin:.2em 0}
.px-src{font-size:.85rem;color:var(--muted,#777);margin-top:6px}
.px-next{display:flex;justify-content:flex-end;gap:10px;margin-top:12px}
.px-res table{font-size:.9rem}
.px-hint{font-size:.8rem;color:var(--muted,#888)}
body.px-on .pagebody>.section:not(#section-practice){display:none}
@media (max-width:600px){.px-row{grid-template-columns:1fr}.px-lab{padding-top:0}}
</style>
</head>''', 1)
script = tpl[tpl.index('<script>\nfunction showSection'):]
script = script[:script.index('const SECTION_NAMES')] + 'const SECTION_NAMES = ' + repr(names).replace("'", '"') + ';\n' + script[script.index('};', script.index('const SECTION_NAMES')) + 2:]
script = script.replace('</script>', '''function toggleAll(open) { document.querySelectorAll('details.quiz-reveal').forEach(d => d.open = open); }
function filterRecent(on) {
  document.querySelectorAll('.quiz-item').forEach(q => { q.style.display = on && !q.querySelector('.tag-recent') ? 'none' : ''; });
}
</script>''', 1)
script = script.replace('<div id="pdfPanel"', '<script>\nconst PX_DATA = ' + json.dumps(DATA, ensure_ascii=False).replace('</', '<\\/') + ';\n' + PX_JS + '</script>\n<div id="pdfPanel"', 1)
page = top + f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">禽病學</a><span class="sep">›</span><span class="current">期末國考複習</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">禽病學期末國考複習</h1>
      <p class="page-subtitle">期末範圍 21 份講義的歷屆國考題（六科）{uniq} 題，依講義順序分章，每個選項都有對錯原因</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">考選部專技高考獸醫師六科 97–115 年試題與官方答案；詳解對照本學期講義</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{today}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">{uniq - len(set(noexp))} / {uniq} 題有逐選項詳解</div></div>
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
print('章', len(CH), '題', total, '不重複', uniq, '無詳解', noexp)
subprocess.run([sys.executable, '讀書筆記/scripts/exam_scraper/embed_exam_figs.py', OUT], check=True)
