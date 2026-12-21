"""反芻動物疾病學「病變部位地圖」（互動牛隻外觀／內臟圖＋講義照片＋文字版對照表）。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/反芻/organ_map/build.py
輸出 DVM-note/大四上/反芻動物疾病學/病變部位地圖.html。
互動腳本與樣式沿用禽病學 organ_map/build.py（從原始碼讀出 CSS、JS 再換字）；牛的 SVG 與資料在這裡與 data.py。
"""
import html, json, os, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from data import CATS, DIS, ORG, L, PATHO

ROOT = HERE.parents[4]
SITE = ROOT / 'DVM-note/大四上/反芻動物疾病學'
TPL = SITE / '期末考古.html'
OUT = SITE / '病變部位地圖.html'
PREFIX = {'gi': 'week09_非傳染性腸胃道疾病', 'loco': 'week10_運動器疾病', 'met': 'week11_代謝疾病',
          'dairy': 'week12_乳牛疾病', 'repro': 'week13_牛雌性生殖道疾病'}

# ── 圖說：從週次頁抓 ──
CAP = {}
for pre, wk in PREFIX.items():
    s = (SITE / f'{wk}.html').read_text(encoding='utf-8')
    for m in re.finditer(r'<img src="img/[^/]+/(\w+)\.jpg"[^>]*>.*?<div class="figure-caption">(.*?)</div>', s, re.S):
        CAP[m.group(1)] = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(2)))).strip()


def img(name):
    pre = name.split('_')[0]
    path = f'img/{PREFIX[pre]}/{name}.jpg'
    assert (SITE / path).exists(), path
    assert name in CAP, ('沒有圖說', name)
    return {'s': path, 'c': CAP[name], 'w': PREFIX[pre] + '.html'}


seen = set()
for o, d, t, ims in L:
    assert o in ORG and d in DIS, (o, d)
    assert (o, d) not in seen, ('重複', o, d); seen.add((o, d))
for k, v in DIS.items():
    assert f'id="section-{v[5]}"' in (SITE / v[4]).read_text(encoding='utf-8'), (k, v[5])
data = {
    'cats': {k: {'n': v[0], 'c': v[1]} for k, v in CATS.items()},
    'dis': {k: {'n': v[0], 'en': v[1], 'cat': v[2], 'host': v[3], 'p': PATHO[k], 'url': f'{v[4]}#section-{v[5]}'} for k, v in DIS.items()},
    'org': {k: {'n': v[0], 'en': v[1], 'v': v[2]} for k, v in ORG.items()},
    'L': [{'o': o, 'd': d, 't': t, 'i': [img(x) for x in ims]} for o, d, t, ims in L],
}
for k in DIS: assert any(x['d'] == k for x in data['L']), ('沒有病變', k)
for k in ORG: assert any(x['o'] == k for x in data['L']), ('沒有病變', k)

# ── SVG：牛（左側觀，頭朝左）＋右側小圖：從後方看 ──
BODY = ('M150 120 C180 108 205 112 222 120 C300 112 420 108 500 112 C540 110 572 114 590 128 '
        'C604 156 606 206 594 240 C584 266 562 284 528 296 C460 316 350 318 270 304 '
        'C236 298 212 286 196 268 C182 250 178 222 172 202 C164 184 150 172 138 164 Z')
HEAD = ('M150 120 C138 100 120 86 98 86 C80 86 66 98 58 118 C50 140 52 162 62 172 '
        'C74 180 90 174 102 166 C116 160 130 166 138 164 Z')
EAR = 'M140 104 C150 92 166 88 176 92 C168 102 156 108 144 112 Z'
LEGS_BACK = '''
  <path class="cw-leg2" d="M232 290 L236 398"/><path class="cw-hoof2" d="M228 398 L246 398 L246 412 L228 412 Z"/>
  <path class="cw-leg2" d="M520 288 C534 318 540 340 532 360 L528 398"/><path class="cw-hoof2" d="M520 398 L538 398 L538 412 L520 412 Z"/>'''
REAR = ('M632 150 C640 126 664 116 686 116 C708 116 732 126 740 150 C752 190 752 250 738 290 '
        'C728 312 712 322 686 324 C660 322 644 312 634 290 C620 250 620 190 632 150 Z')


def org(o, inner):
    return f'<g class="om-org" data-org="{o}"><title>{ORG[o][0]}</title>{inner}</g>'


EXT = f'''<svg class="om-svg" id="omExt" viewBox="30 60 740 370" role="img" aria-label="牛外觀病變部位圖">
  {LEGS_BACK}
  {org("body", f'<path class="cw-skin" d="{BODY}"/><path class="cw-skin" d="{HEAD}"/><path class="cw-skin" d="{EAR}"/>')}
  <path class="cw-spot" d="M300 120 C330 150 380 150 400 118 Z M430 200 C460 180 500 200 490 240 C470 262 432 250 430 200 Z"/>
  {org("lflank", '<path class="cw-zone" d="M430 132 C470 128 520 132 540 150 C548 190 540 230 520 250 C490 262 450 258 430 240 C412 210 412 160 430 132 Z"/><path class="om-line" d="M396 140 C404 180 404 230 396 270 M376 142 C384 182 384 232 376 272"/>')}
  {org("neck", '<path class="cw-zone" d="M150 124 C176 118 204 122 222 132 C214 170 206 210 196 248 C182 232 176 208 172 196 C164 182 152 172 140 164 Z"/><path class="cw-jug" d="M146 162 C164 180 180 210 192 246"/>')}
  {org("mouth", '<path class="cw-muzzle" d="M56 140 C52 158 58 172 70 176 C82 176 90 166 88 152 C84 140 66 134 56 140 Z"/><circle cx="64" cy="152" r="3" fill="#5a3b2e"/>')}
  {org("eye", '<ellipse class="cw-eye" cx="104" cy="114" rx="8" ry="6"/><circle cx="104" cy="114" r="3" fill="#2a1d14"/>')}
  {org("forelimb", '<path class="cw-leg" d="M200 280 L204 396"/>')}
  {org("hindlimb", '<path class="cw-thigh" d="M500 170 C540 168 584 190 590 236 C592 268 576 292 556 304 C546 330 548 352 540 364 L520 362 C522 336 514 314 500 296 C486 266 478 210 500 170 Z"/><path class="cw-nerve" d="M520 196 C530 240 532 280 528 320 C526 340 534 356 532 372"/><path class="cw-leg" d="M532 364 L530 396"/>')}
  {org("hip", '<circle class="cw-bone" cx="508" cy="132" r="10"/><circle class="cw-joint" cx="540" cy="204" r="9"/>')}
  {org("udder", '<path class="cw-udder" d="M410 300 C412 324 430 336 456 336 C480 336 492 322 490 300 C470 306 432 306 410 300 Z"/><path class="cw-teat" d="M426 332 L426 346 M448 336 L448 350 M470 332 L470 346"/>')}
  {org("tail", '<path class="cw-tail" d="M590 128 C604 150 610 210 606 270 C604 292 602 306 606 318"/><path class="cw-switch" d="M600 316 C604 334 616 340 612 350 C606 344 598 336 600 316 Z"/><ellipse class="cw-vulva" cx="596" cy="196" rx="6" ry="12"/>')}
  {org("hoof", '<path class="cw-hoof" d="M196 396 L214 396 L216 412 L194 412 Z"/><path class="cw-hoof" d="M522 396 L540 396 L542 412 L520 412 Z"/>')}
  <text class="cw-lab" x="686" y="104">從後方看</text>
  {org("rear", f'<path class="cw-skin" d="{REAR}"/><path class="cw-quad" d="M686 120 L686 322 M628 216 L744 216"/><text class="cw-q" x="656" y="180">左上</text><text class="cw-q" x="716" y="180">右上</text><text class="cw-q" x="656" y="268">左下</text><text class="cw-q" x="716" y="268">右下</text>')}
  <g class="om-badges"></g>
</svg>'''

INT = f'''<svg class="om-svg" id="omInt" viewBox="30 60 740 370" role="img" aria-label="牛內臟病變部位圖">
  {LEGS_BACK}
  {org("periton", f'<path class="cw-ghost" d="{BODY}"/><path class="cw-ghost" d="{HEAD}"/>')}
  <path class="cw-leg cw-legg" d="M200 280 L204 396"/><path class="cw-leg cw-legg" d="M532 300 L530 396"/>
  <path class="cw-diaph" d="M236 124 C222 170 218 230 234 296"/>
  <path class="cw-lung" d="M196 140 C214 128 232 132 236 150 C232 190 226 214 214 226 C200 214 192 180 196 140 Z"/>
  {org("heart", '<path class="cw-heart" d="M196 224 C206 210 228 214 228 232 C226 252 214 268 206 274 C198 262 188 244 196 224 Z"/>')}
  {org("liver", '<path class="cw-liver" d="M238 150 C262 140 290 150 296 172 C298 196 284 212 262 214 C246 214 236 196 238 150 Z"/>')}
  {org("rumen", '<path class="cw-rumen" d="M300 136 C346 118 440 120 480 142 C500 178 498 236 478 268 C446 296 350 298 312 280 C288 252 284 176 300 136 Z"/><path class="om-line" d="M298 208 C350 200 430 200 486 214"/>')}
  {org("reticulum", '<circle class="cw-retic" cx="270" cy="254" r="24"/><path class="om-line" d="M256 246 L284 246 M256 256 L284 256 M262 236 L262 272 M276 236 L276 272"/>')}
  {org("omasum", '<ellipse class="cw-omasum" cx="300" cy="226" rx="18" ry="15"/><path class="om-line" d="M290 218 L310 218 M288 226 L312 226 M290 234 L310 234"/>')}
  {org("abomasum", '<path class="cw-abo" d="M250 282 C280 300 340 306 392 300 C408 296 410 286 398 282 C350 288 296 286 262 270 Z"/>')}
  {org("cvc", '<path class="cw-cvc" d="M530 150 C440 156 330 158 262 168 C238 176 222 196 214 214"/>')}
  {org("kidney", '<path class="cw-kid" d="M500 128 C516 120 536 124 538 136 C536 148 516 150 502 144 Z"/><ellipse class="cw-blad" cx="566" cy="262" rx="14" ry="11"/>')}
  {org("ovary", '<circle class="cw-ovary" cx="530" cy="214" r="7"/><circle class="cw-ovary cw-ov2" cx="544" cy="224" r="5"/>')}
  {org("uterus", '<path class="cw-uterus" d="M536 222 C520 230 512 246 524 254 C540 262 560 250 576 236 L592 222"/><path class="cw-vag" d="M576 236 L600 210"/>')}
  {org("cecum", '<path class="cw-cec" d="M500 176 C530 176 556 186 570 204"/><path class="cw-colon" d="M512 226 C528 214 548 222 544 238 C540 250 522 250 520 240 C518 232 530 230 532 236"/>')}
  {org("si", '<path class="cw-gut" d="M488 284 C506 300 530 296 524 280 C518 266 498 270 500 256 C502 244 524 244 530 258 M470 290 C460 304 476 312 490 304"/>')}
  <g class="om-badges"></g>
</svg>'''

BADGE = {
    'eye': (104, 98), 'mouth': (46, 160), 'neck': (180, 160), 'lflank': (482, 170), 'rear': (686, 216),
    'udder': (450, 356), 'hoof': (230, 424), 'hip': (508, 112), 'hindlimb': (566, 252), 'forelimb': (186, 340),
    'tail': (620, 196), 'body': (330, 280),
    'rumen': (392, 168), 'reticulum': (270, 228), 'omasum': (300, 206), 'abomasum': (330, 312),
    'si': (512, 300), 'cecum': (572, 190), 'liver': (266, 180), 'cvc': (420, 152), 'heart': (192, 248),
    'periton': (300, 102), 'kidney': (518, 112), 'uterus': (560, 242), 'ovary': (530, 200),
}
for k in ORG:
    assert k == 'sys' or k in BADGE, k
data['badge'] = BADGE

COW_CSS = '''<style>
.om-svg{width:min(100%, calc(var(--om-z,1) * 640px))}
.om-svg .cw-skin{fill:#fbf6ee;stroke:#5c4636;stroke-width:1.6}
.om-svg .cw-ghost{fill:#f6efe4;stroke:#a8957f;stroke-width:1.3;stroke-dasharray:5 4}
.om-svg .cw-spot{fill:#3b2e27;opacity:.12;pointer-events:none}
.om-svg .cw-zone{fill:#e7c9a3;fill-opacity:.35;stroke:#a27d48;stroke-width:1.2;stroke-dasharray:4 3}
.om-svg .cw-jug{fill:none;stroke:#3f6ea8;stroke-width:3;stroke-linecap:round;opacity:.8}
.om-svg .cw-muzzle{fill:#e8a99c;stroke:#8f5146;stroke-width:1.3}
.om-svg .cw-eye{fill:#f4ead8;stroke:#4b3526;stroke-width:1.2}
.om-svg .cw-leg{stroke:#e9dccb;stroke-width:22;stroke-linecap:round;fill:none;filter:drop-shadow(0 0 .8px #5c4636)}
.om-svg .cw-legg{stroke:#efe6da;filter:drop-shadow(0 0 .6px #a8957f)}
.om-svg .cw-leg2{stroke:#ddd0bf;stroke-width:20;stroke-linecap:round;fill:none}
.om-svg .cw-thigh{fill:#efe2cf;stroke:#5c4636;stroke-width:1.4}
.om-svg .cw-nerve{fill:none;stroke:#e0b100;stroke-width:3;stroke-dasharray:6 3}
.om-svg .cw-bone{fill:#efe6d2;stroke:#8c7b5f;stroke-width:1.5}
.om-svg .cw-joint{fill:#e8bd57;stroke:#8f6a14;stroke-width:1.5}
.om-svg .cw-udder{fill:#f2bfb5;stroke:#9a4c45;stroke-width:1.4}
.om-svg .cw-teat{stroke:#c97a6e;stroke-width:6;stroke-linecap:round}
.om-svg .cw-tail{fill:none;stroke:#5c4636;stroke-width:7;stroke-linecap:round}
.om-svg .cw-switch{fill:#3b2e27}
.om-svg .cw-vulva{fill:#e7a6a0;stroke:#9a4c45}
.om-svg .cw-hoof{fill:#4a3a30;stroke:#231a14}
.om-svg .cw-hoof2{fill:#7c6a5e}
.om-svg .cw-quad{stroke:#a8957f;stroke-dasharray:4 3;fill:none}
.om-svg .cw-q{font-size:11px;fill:#8a7462;text-anchor:middle;pointer-events:none}
.om-svg .cw-lab{font-size:12px;font-weight:700;fill:#8a7462;text-anchor:middle}
.om-svg .cw-diaph{fill:none;stroke:#b49a7e;stroke-width:1.5;stroke-dasharray:6 4}
.om-svg .cw-lung{fill:#f2c3c4;fill-opacity:.55;stroke:#c99a9c}
.om-svg .cw-heart{fill:#c8372d;stroke:#7a1d16;stroke-width:1.3}
.om-svg .cw-liver{fill:#7d2f27;stroke:#4c1914;stroke-width:1.3;fill-opacity:.85}
.om-svg .cw-rumen{fill:#cfe0b4;stroke:#5c7a2e;stroke-width:1.5}
.om-svg .cw-retic{fill:#b8cf94;stroke:#5c7a2e;stroke-width:1.4}
.om-svg .cw-omasum{fill:#d9c49a;stroke:#8a6a2e;stroke-width:1.3}
.om-svg .cw-abo{fill:#e9a98f;stroke:#9b5a44;stroke-width:1.4}
.om-svg .cw-cvc{fill:none;stroke:#3f6ea8;stroke-width:5;stroke-linecap:round;opacity:.85}
.om-svg .cw-kid{fill:#8b2f2f;stroke:#561a1a}
.om-svg .cw-blad{fill:#f3e3a6;stroke:#a9933e}
.om-svg .cw-ovary{fill:#f4c542;stroke:#b08414}
.om-svg .cw-uterus{fill:none;stroke:#e48fb0;stroke-width:9;stroke-linecap:round}
.om-svg .cw-vag{stroke:#e48fb0;stroke-width:6;stroke-linecap:round}
.om-svg .cw-cec{fill:none;stroke:#d79b72;stroke-width:12;stroke-linecap:round}
.om-svg .cw-colon{fill:none;stroke:#cf8f66;stroke-width:5;stroke-linecap:round}
.om-svg .cw-gut{fill:none;stroke:#e9b4a0;stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 .7px #9a6a55)}
.om-svg .om-org.dim[data-org="body"],.om-svg .om-org.dim[data-org="periton"]{opacity:1}
.om-svg .om-org[data-org="body"]:hover,.om-svg .om-org[data-org="periton"]:hover,.om-svg .om-org[data-org="body"].hit,.om-svg .om-org[data-org="periton"].hit{filter:drop-shadow(0 0 2px rgba(230,126,34,.7))}
</style>'''

# ── 沿用禽病學的 CSS 與 JS ──
SRC = (ROOT / '讀書筆記/scripts/course_tools/禽病學/organ_map/build.py').read_text(encoding='utf-8')
CSS = re.search(r"^CSS = r'''(.*?)'''", SRC, re.S | re.M)[1]
JS = re.search(r"^JS = r'''(.*?)'''", SRC, re.S | re.M)[1]
CSS = CSS.replace('.om-svg .om-org.dim[data-org="skin"],.om-svg .om-org.dim[data-org="coelom"]{opacity:1}', '')
JS = JS.replace('病原：${d.p}', '重點：${d.p}')
HINT = '''h = `<div class="om-ph"><h4>怎麼用</h4></div><div class="om-hint"><ol>
      <li>點牛身上的<b>部位</b>或下方編號，右邊列出這個部位在期末範圍會出什麼事，附講義照片（點照片放大）。</li>
      <li>上方切換<b>外觀／內臟</b>；外觀右邊的小圖是<b>從後方看的腹部輪廓</b>（四象限）；「全」是血液、酸鹼、代謝這類全身性變化。</li>
      <li>反過來查：點上方的<b>疾病名稱</b>，外觀與內臟兩張圖並排，受影響的部位會發亮；再點一次或按「清除選擇」取消。</li>
      <li>用<b>類別</b>只看某一講（腸胃道、運動器、小反芻獸代謝、乳牛、生殖道）。</li>
      <li>病名可以點進該病的完整筆記。</li></ol>
      <p>羊的病（第 11 講）一樣標在這頭牛的對應部位，看病名旁的標籤。</p></div>`;'''
JS, k = re.subn(r'h = `<div class="om-ph"><h4>怎麼用</h4></div>.*?</div>`;', lambda m: HINT, JS, count=1, flags=re.S)
assert k == 1
assert '雞' not in JS and '鴨' not in JS, '殘留禽病學字樣'


def text_table():
    rows = []
    for o, (zh, en, v) in ORG.items():
        ls = [x for x in L if x[0] == o]
        lis = ''.join(f'<li><a href="{DIS[d][4]}#section-{DIS[d][5]}">{DIS[d][0]}</a>：{t}</li>' for _, d, t, _ in ls)
        rows.append(f'<tr><td>{zh}<br><span style="font-weight:400;font-size:.8em;color:var(--fg-muted)">{en}</span></td><td><ul>{lis}</ul></td></tr>')
    return ''.join(rows)


chips = '<button type="button" class="om-chip" data-cat="all">全部</button>' + ''.join(
    f'<button type="button" class="om-chip" data-cat="{k}" style="--c:{c}"><i></i>{n}</button>' for k, (n, c) in CATS.items())
n_img = len({i['s'] for x in data['L'] for i in x['i']})
n_ext = sum(1 for v in ORG.values() if v[2] == 'ext'); n_int = sum(1 for v in ORG.values() if v[2] == 'int')
FOOT = '      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>\n'
MAP = f"""
    <div class="section" id="section-map">
      <div class="section-head"><div class="section-num">1</div><h2>病變部位地圖：點牛的部位，看可能發生什麼事</h2></div>
      <p class="section-desc">期末範圍 {len(DIS)} 個疾病、{len(L)} 筆變化，依「外觀 {n_ext} 處＋內臟 {n_int} 處＋全身性」標在牛身上；{n_img} 張講義照片可以直接放大。</p>
{CSS}
{COW_CSS}
      <div class="om" id="omBox">
        <div class="om-bar"><span class="om-lab">類別</span>{chips}</div>
        <div class="om-dbox"><div class="om-dhead"><span class="om-lab">點疾病 → 亮出受影響的部位</span><button type="button" class="om-chip" id="omReset">清除選擇</button></div><div id="omDList"></div></div>
        <div class="om-grid">
          <div class="om-fig">
            <div class="om-tabs"><button type="button" class="om-tab" data-v="ext">外觀 External<small></small></button><button type="button" class="om-tab" data-v="int">內臟 Internal<small></small></button><div class="om-zoom" title="縮放牛的大小（Ctrl／⌘＋滾輪也可以）"><span>縮放</span><button type="button" data-z="-1" aria-label="縮小">－</button><input type="range" min="50" max="150" step="5" value="100" aria-label="縮放比例"><button type="button" data-z="1" aria-label="放大">＋</button><output>100%</output></div></div>
            <div class="om-views"><figure class="om-v" data-v="ext"><figcaption>外觀</figcaption>{EXT}</figure><figure class="om-v" data-v="int"><figcaption>內臟</figcaption>{INT}</figure></div>
            <div class="om-leg"></div>
          </div>
          <aside class="om-panel" id="omPanel"></aside>
        </div>
      </div>
      <div id="omLb"><button type="button" class="x" aria-label="關閉">×</button><button type="button" class="nav prev" aria-label="上一張">‹</button><button type="button" class="nav next" aria-label="下一張">›</button><div class="cap"></div></div>
      <div class="alert alert-info"><div class="alert-label">補充</div><p>牛的圖是示意圖（左側觀，內臟位置簡化；瓣胃、皺胃、肝臟、盲腸其實多在右側，這裡畫在同一張圖上方便點選），不是比例正確的解剖圖。文字整理自第 9–13 講筆記，照片都是講義截圖（圖說與來源見原筆記）；講義以外的說明標「補充」。</p></div>
<script>const OM_DATA = {json.dumps(data, ensure_ascii=False)};</script>
{JS}
{FOOT}    </div>
"""
TEXT = f"""
    <div class="section" id="section-text">
      <div class="section-head"><div class="section-num">2</div><h2>文字版：依部位列出全部變化</h2></div>
      <p class="section-desc">跟上面的地圖同一份資料，方便列印、搜尋與快速瀏覽；病名可以點進原筆記。</p>
      <div class="table-wrap om-text"><table><thead><tr><th>部位</th><th>疾病與變化</th></tr></thead><tbody>{text_table()}</tbody></table></div>
{FOOT}    </div>
"""

tpl = TPL.read_text(encoding='utf-8')
head = tpl[:tpl.index('</head>')]
head = re.sub(r'<title>.*?</title>', '<title>反芻動物疾病學：病變部位地圖 - yc._vetalk</title>', head, count=1)
head += '<style>@media (min-width:1040px){.pagewrap{max-width:none}.pagebody{max-width:none}}</style>\n</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('  </main>'):]
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', "const SECTION_NAMES = {\n  map: '病變部位地圖',\n  text: '文字版對照表',\n};", tail, flags=re.S)
pagehead = """<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">反芻動物疾病學</a><span class="sep">›</span><span class="current">病變部位地圖</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">🐄 病變部位地圖 Lesion Map</h1>
      <p class="page-subtitle">點牛的外觀或內臟部位，列出期末範圍每個病在那裡會發生什麼，附講義照片</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">反芻動物疾病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本站第 9–13 講筆記與講義照片；講義以外的說明標「補充」</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-22</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">跨筆記統整（互動圖）</div></div>
    </div>
  </div>
</section>
"""
toc = """<div class="pagewrap">
  <nav class="toc">
    <div class="section-label">本頁</div>
    <a class="active" onclick="showSection('map')" id="nav-map"><span class="nav-icon">🐄</span> 病變部位地圖</a>
    <a onclick="showSection('text')" id="nav-text"><span class="nav-icon">📄</span> 文字版對照表</a>
    <div class="section-label" style="margin-top:8px;">相關頁面</div>
    <a href="期末讀書地圖.html"><span class="nav-icon">🗺️</span> 期末讀書地圖</a>
    <a href="期末專題.html"><span class="nav-icon">🧩</span> 期末專題</a>
  </nav>

  <main class="pagebody" id="mainContent">
"""
OUT.write_text(head + body_head + pagehead + toc + MAP + TEXT + '\n' + tail, encoding='utf-8')
print('病變部位地圖.html：疾病', len(DIS), '部位', len(ORG), '變化', len(L), '圖片', n_img)
