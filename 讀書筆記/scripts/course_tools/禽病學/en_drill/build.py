"""產生 DVM-note/大四上/禽病學/期末英文速測.html：只給英文，自己回想病名／病原／重點的翻卡頁。
用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/禽病學/en_drill/build.py
- 卡片資料在 cards.py（每張：章、類型、英文提示、要回答什麼、答案、連結）。新增卡片只改 cards.py。
- 版頭／目錄／腳本沿用 期中考古.html（同 final_kaogu/build.py 做法）。"""
import re, os, sys, json, html

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cards import CARDS, CHAPTERS, KINDS, PATHOGENS

D = 'DVM-note/大四上/禽病學/'
OUT = D + '期末英文速測.html'
TODAY = '2026-12-21'

WEEK = {}
for f in os.listdir(D):
    m = re.match(r'week(\d\d)_(.+)\.html$', f)
    if m:
        WEEK[int(m[1])] = f

# 驗證連結
bad = []
for c in CARDS:
    w, sec = c['w'], c.get('sec')
    assert w in WEEK, c
    if sec:
        t = open(D + WEEK[w], encoding='utf-8').read()
        if f'id="section-{sec}"' not in t:
            bad.append((w, sec, c['en']))
assert not bad, bad

data = []
for i, c in enumerate(CARDS):
    data.append({
        'id': f"{c['w']}-{i}", 'w': c['w'], 'k': c['k'], 'en': c['en'], 'ask': c['ask'],
        'ans': c['ans'], 'href': WEEK[c['w']] + (f"#section-{c['sec']}" if c.get('sec') else ''),
        'ch': CHAPTERS[c['w']],
    })

# ── 速查表（每章一張表，答案可遮住）──
by_w = {}
for d in data:
    by_w.setdefault(d['w'], []).append(d)
tables = ''
for w in sorted(by_w):
    rows = ''.join(
        f'<tr><td class="en-term">{d["en"]}</td><td class="en-ask">{d["ask"]}</td><td class="en-ans"><div class="en-blur">{"<br>".join(d["ans"])}'
        f' <a href="{d["href"]}">筆記</a></div></td></tr>' for d in by_w[w])
    tables += f'''      <h3>第 {w} 份・{CHAPTERS[w]}</h3>
      <div class="table-wrap"><table class="en-table"><thead><tr><th style="width:24%">英文</th><th style="width:16%">要回想</th><th>答案</th></tr></thead><tbody>{rows}</tbody></table></div>
'''

# ── 病原對照總表（可遮住病原欄或病名欄）──
ptables = ''
for g in ('黴菌', '病毒', '細菌', '原蟲'):
    rows = ''
    for (w, grp, pth, den, dzh, expl, sec, abbr, abbr_full) in PATHOGENS:
        if grp != g:
            continue
        ab = f'<br><span class="en-abbr">{abbr}</span>' if abbr else ''
        rows += (f'<tr><td class="col-p"><div class="en-blur2">{pth}</div></td>'
                 f'<td class="col-d"><div class="en-blur2"><strong>{dzh}</strong><br>{den}{ab}</div></td>'
                 f'<td>{expl} <a href="{WEEK[w]}#section-{sec}">筆記</a></td></tr>')
    ptables += f'''      <h3>{g}</h3>
      <div class="table-wrap"><table class="en-table"><thead><tr><th style="width:26%">病原</th><th style="width:26%">病名（中／英／縮寫）</th><th>一句解釋</th></tr></thead><tbody>{rows}</tbody></table></div>
'''
ptable_sec = '''
      <div class="en-controls"><div>
        <label class="en-chip"><input type="checkbox" id="enHideP"> 遮住「病原」欄（看病名說病原）</label>
        <label class="en-chip"><input type="checkbox" id="enHideD"> 遮住「病名」欄（看病原說病名）</label>
        <span class="en-hint">點被遮住的格子可單獨打開。</span></div></div>
''' + ptables

kind_chips = ''.join(f'<label class="en-chip"><input type="checkbox" data-kind="{k}" checked> {v}</label>' for k, v in KINDS.items())
grp = [('13–14', '黴菌與營養病', (13, 14)), ('15–18', '總論', (15, 16, 17, 18)), ('19–22', '病毒病', (19, 20, 21, 22)),
       ('23–31', '細菌病', tuple(range(23, 32))), ('32–33', '原蟲與披衣菌', (32, 33))]
ch_chips = ''.join(
    f'<label class="en-chip"><input type="checkbox" data-grp="{",".join(map(str, ws))}" checked> {t}（{n}）</label>'
    for n, t, ws in grp)

drill = f'''
      <div class="en-controls">
        <div><strong>範圍</strong>　{ch_chips}</div>
        <div><strong>類型</strong>　{kind_chips}</div>
        <div class="en-btnrow">
          <label class="en-chip"><input type="checkbox" id="enWrong"> 只練還沒答對的（含未作答）</label>
          <button type="button" id="enShuffle">重新洗牌</button>
          <button type="button" id="enReset">清除紀錄</button>
          <span id="enStat" class="en-stat"></span>
        </div>
      </div>
      <div id="enCard" class="en-card" tabindex="0">
        <div class="en-meta"><span id="enCh"></span><span id="enPos"></span></div>
        <div class="en-front" id="enFront"></div>
        <div class="en-ask" id="enAsk"></div>
        <div class="en-back" id="enBack" hidden></div>
        <div class="en-actions">
          <button type="button" id="enShow" class="en-primary">顯示答案（空白鍵）</button>
          <button type="button" id="enKnow" hidden>會了（1）</button>
          <button type="button" id="enDont" hidden>還不會（2）</button>
          <button type="button" id="enPrev">上一張（←）</button>
          <button type="button" id="enNext">跳過（→）</button>
        </div>
      </div>
      <p class="en-hint">做法：只看英文，<strong>先在心裡（或寫在紙上）答出</strong>題目問的東西，再按空白鍵看答案；答對按 1、不會按 2。紀錄存在這台瀏覽器，下次可以只練還沒答對的（含未作答）。</p>
'''

abstract = '''
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <ol>
          <li>照 2025 期末考的問法練習：<strong>只看英文</strong>（病原學名、病名、英文術語），自己說出「這是什麼菌／什麼病／重點是什麼」。</li>
          <li>每張卡只問<strong>一件事</strong>：看到病原 → 說病名與重點；看到病名 → 說病原與重點；看到術語（例如 Turkish towel、satellitism）→ 說意思與對應的病。</li>
          <li>答案裡的重點都來自第 13–33 份講義筆記，右下角「筆記」連回原處；講義沒寫的不放。</li>
          <li><strong>病原 ⇄ 病名是雙向的</strong>：看到 <em>Salmonella</em> Pullorum → 說「雛白痢」＋一句解釋；看到 UE → 說「<em>Clostridium colinum</em>」（潰瘍性腸炎、鵪鶉病）＋一句解釋。縮寫（UE、NE、GD、MG、MS、CCRD、DVH、DVE、HNEG、TMUV……）也各有一張卡。</li>
          <li>第 2 節是翻卡練習（可篩章節與類型、只練不會的）；第 3 節是<strong>病原對照表</strong>（可遮住病原或病名欄自己對）；第 4 節是依講義排的速查表。</li>
        </ol>
      </div>
      <div class="alert alert-info"><div class="alert-label">資訊</div><p>考卷是中英混合（填充、問答多是中文題幹加英文學名），所以這頁專練「看到英文要馬上反應出是什麼」。要練中文題的寫法請看 <a href="期末考古.html">期末考古</a> 與 <a href="期末模擬考.html">期末模擬考</a>。</p></div>
'''

table_sec = '''
      <label class="en-chip" style="margin-bottom:.6rem"><input type="checkbox" id="enBlur" checked> 遮住答案（點一格可打開）</label>
''' + tables

SECS = [
    ('abstract', '怎麼用這頁', '⭐', '總覽', '', abstract),
    ('drill', '翻卡練習', '🃏', '練習', f'共 {len(data)} 張卡，依章節與類型篩選。', drill),
    ('ptable', '病原對照表', '🦠', '練習', '每個病原 ↔ 病名（含縮寫）與一句解釋；可以遮住一欄自己對。', ptable_sec),
    ('table', '速查表', '📋', '練習', '所有卡片依講義排成表格，答案預設遮住。', table_sec),
]

CSS = '''<style>
.en-controls{border:1px solid var(--line,#ddd);border-radius:10px;padding:.8rem 1rem;margin:.4rem 0 1rem;display:grid;gap:.5rem}
.en-chip{display:inline-flex;align-items:center;gap:.3rem;margin:.15rem .5rem .15rem 0;font-size:.9rem;cursor:pointer}
.en-btnrow{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
.en-btnrow button,.en-actions button{font:inherit;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:8px;padding:.35rem .9rem;cursor:pointer}
.en-btnrow button:hover,.en-actions button:hover{border-color:var(--accent,#9a6b3f)}
.en-primary{background:var(--accent,#9a6b3f)!important;color:#fff!important;border-color:var(--accent,#9a6b3f)!important}
.en-stat{font-size:.85rem;color:var(--ink-3,#777);margin-left:auto}
.en-card{border:1px solid var(--line,#ddd);border-radius:14px;padding:1.2rem 1.4rem;min-height:15rem;outline:none}
.en-card:focus-visible{box-shadow:0 0 0 2px var(--accent,#9a6b3f)}
.en-meta{display:flex;justify-content:space-between;font-size:.8rem;color:var(--ink-3,#777)}
.en-front{font-size:clamp(1.5rem,4vw,2.2rem);font-weight:700;margin:1rem 0 .4rem;line-height:1.3}
.en-card .en-ask{display:inline-block;font-size:.85rem;border:1px solid var(--line,#ccc);border-radius:999px;padding:.05rem .7rem;margin-bottom:.6rem}
.en-back{border-top:1px dashed var(--line,#ccc);padding-top:.7rem;margin-top:.6rem}
.en-back p{margin:.25rem 0}
.en-back a{font-size:.85rem}
.en-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem}
.en-hint{font-size:.88rem;color:var(--ink-3,#777);margin-top:.8rem}
.en-table td{vertical-align:top}.en-table .en-term{font-weight:600}
.en-blur.on,.en-blur2.on{filter:blur(6px);cursor:pointer;user-select:none}
.en-abbr{display:inline-block;margin-top:.15rem;font-size:.8rem;border:1px solid var(--line,#ccc);border-radius:6px;padding:0 .4rem}
</style>
'''

JS = '''<script>
(function(){
const DATA = __DATA__;
const KEY = 'enDrill_v1';
let rec = {}; try { rec = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e) {}
const $ = id => document.getElementById(id);
let deck = [], pos = 0, shown = false;
function save(){ try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch(e) {} }
function shuffle(a){ for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function build(keepOrder){
  const ws = new Set(); document.querySelectorAll('input[data-grp]').forEach(c => { if (c.checked) c.dataset.grp.split(',').forEach(x => ws.add(+x)); });
  const ks = new Set(); document.querySelectorAll('input[data-kind]').forEach(c => { if (c.checked) ks.add(c.dataset.kind); });
  const onlyWrong = $('enWrong').checked;
  deck = DATA.filter(d => ws.has(d.w) && ks.has(d.k) && (!onlyWrong || rec[d.id] !== 1));
  if (!keepOrder) shuffle(deck);
  pos = 0; render();
}
function stat(){
  const vals = DATA.map(d => rec[d.id]); const k = vals.filter(v => v === 1).length, w = vals.filter(v => v === 0).length;
  $('enStat').textContent = '已會 ' + k + '／還不會 ' + w + '／未作答 ' + (DATA.length - k - w) + '（全部 ' + DATA.length + ' 張）';
}
function render(){
  shown = false; stat();
  const card = $('enCard');
  if (!deck.length){ $('enFront').textContent = '這個範圍沒有卡片'; $('enAsk').style.display='none'; $('enBack').hidden = true; $('enPos').textContent = ''; $('enCh').textContent = ''; ['enShow','enKnow','enDont'].forEach(i => $(i).hidden = true); return; }
  const d = deck[pos];
  $('enAsk').style.display = ''; $('enFront').innerHTML = d.en; $('enAsk').textContent = d.ask;
  $('enCh').textContent = '第 ' + d.w + ' 份・' + d.ch; $('enPos').textContent = (pos+1) + ' / ' + deck.length + (rec[d.id] === 1 ? '　✔ 已會' : rec[d.id] === 0 ? '　✘ 還不會' : '');
  $('enBack').hidden = true; $('enShow').hidden = false; $('enKnow').hidden = true; $('enDont').hidden = true;
}
function reveal(){
  if (!deck.length) return; const d = deck[pos]; shown = true;
  $('enBack').innerHTML = d.ans.map(x => '<p>' + x + '</p>').join('') + '<p><a href="' + d.href + '">回筆記對照 →</a></p>';
  $('enBack').hidden = false; $('enShow').hidden = true; $('enKnow').hidden = false; $('enDont').hidden = false;
}
function mark(v){ if (!deck.length || !shown) return; rec[deck[pos].id] = v; save(); next(); }
function next(){ if (!deck.length) return; pos = (pos + 1) % deck.length; render(); }
function prev(){ if (!deck.length) return; pos = (pos - 1 + deck.length) % deck.length; render(); }
$('enShow').onclick = reveal; $('enKnow').onclick = () => mark(1); $('enDont').onclick = () => mark(0);
$('enNext').onclick = next; $('enPrev').onclick = prev;
$('enShuffle').onclick = () => build(false);
$('enReset').onclick = () => { if (confirm('清除所有作答紀錄？')) { rec = {}; save(); build(false); } };
document.querySelectorAll('.en-controls input').forEach(c => c.addEventListener('change', () => build(false)));
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
  const inDrill = document.getElementById('section-drill').getBoundingClientRect(); if (inDrill.bottom < 0 || inDrill.top > innerHeight) return;
  if (e.key === ' ' || e.key === 'Enter'){ if (e.target.tagName === 'BUTTON') return; e.preventDefault(); shown ? next() : reveal(); }
  else if (e.key === '1') mark(1); else if (e.key === '2') mark(0);
  else if (e.key === 'ArrowRight') next(); else if (e.key === 'ArrowLeft') prev();
});
// 速查表遮罩
function blurAll(on){ document.querySelectorAll('.en-blur').forEach(b => b.classList.toggle('on', on)); }
document.querySelectorAll('.en-blur').forEach(b => b.addEventListener('click', e => { if (b.classList.contains('on')) { e.preventDefault(); b.classList.remove('on'); } }));
$('enBlur').onchange = e => blurAll(e.target.checked); blurAll(true);
function hideCol(cls, on){ document.querySelectorAll('td.'+cls+' .en-blur2').forEach(b => b.classList.toggle('on', on)); }
document.querySelectorAll('.en-blur2').forEach(b => b.addEventListener('click', () => b.classList.remove('on')));
$('enHideP').onchange = e => hideCol('col-p', e.target.checked); $('enHideD').onchange = e => hideCol('col-d', e.target.checked);
build(false);
})();
</script>
'''.replace('__DATA__', json.dumps(data, ensure_ascii=False))


def section(i, sid, name, desc, body):
    d = f'      <p class="section-desc">{desc}</p>\n' if desc else ''
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{i}</div><h2>{name}</h2></div>
{d}{body}
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
    </div>
'''


tpl = open(D + '期中考古.html', encoding='utf-8').read()
head = tpl[:tpl.index('<body class="ah">')]
head = re.sub(r'<title>.*?</title>', '<title>禽病學：期末英文速測 - yc._vetalk</title>', head, count=1)
head = head.replace('</head>', CSS + '</head>', 1)
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('  </main>'):]
names = ',\n'.join(f"  {sid}: '{name}'" for sid, name, *_ in SECS)
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', 'const SECTION_NAMES = {\n' + names + ',\n};', tail, flags=re.S)
tail = tail.replace('</script>\n', '</script>\n' + JS, 1) if '<div id="pdfPanel"' not in tail else tail.replace('<div id="pdfPanel"', JS + '<div id="pdfPanel"', 1)
assert 'enDrill_v1' in tail
pagehead = f'''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">禽病學</a><span class="sep">›</span><span class="current">期末英文速測</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">禽病學期末英文速測 English Term Drill</h1>
      <p class="page-subtitle">只給英文（病原、病名、術語），自己回想是什麼菌、什麼病、重點是什麼；翻卡練習與速查表，涵蓋期末第 13–33 份講義</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期禽病學第 13–33 份講義筆記；問法參考 2025 期末考古</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">{TODAY}</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">{len(data)} 張卡</div></div>
    </div>
  </div>
</section>
'''
toc = ['<div class="pagewrap">\n  <nav class="toc">']
last = None
for k, (sid, name, icon, group, *_) in enumerate(SECS):
    if group != last:
        toc.append(f'    <div class="section-label"{"" if last is None else " style=\"margin-top:8px;\""}>{group}</div>')
        last = group
    toc.append(f'    <a{" class=\"active\"" if k == 0 else ""} onclick="showSection(\'{sid}\')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {name}</a>')
toc.append('  </nav>\n\n  <main class="pagebody" id="mainContent">')
body = ''.join(section(i, sid, name, desc, content) for i, (sid, name, icon, group, desc, content) in enumerate(SECS, 1))
open(OUT, 'w', encoding='utf-8').write(head + body_head + pagehead + '\n'.join(toc) + '\n' + body + '\n' + tail)
print('wrote', OUT, '；卡片', len(data))
from collections import Counter
print(Counter(c['k'] for c in CARDS)); print(sorted(Counter(c['w'] for c in CARDS).items()))
