"""影診「骨骼與骨科疾病地圖」：狗全身骨骼（側位＋腹背位 VD）互動圖，點骨頭看中英名稱、重要構造、好發疾病與骨科檢查。
用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/影診/bone_map/build.py
  python3 讀書筆記/scripts/course_tools/assemble_page.py 讀書筆記/scripts/course_tools/影診/骨骼地圖.src
資料在同資料夾 data.py；截圖沿用 week10 兩頁已嵌入的講義截圖，圖說自動從週次頁抓。
注意：assemble_page 會把內文的「p.數字」換成 PDF 連結，所以 JS 與資料裡不要出現這種寫法（頁碼用整數陣列）。"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import CATS, B, D, E

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', '..'))
SITE = os.path.join(ROOT, 'DVM-note', '大四上', '獸醫臨床及影像診斷學')
OUT = os.path.join(ROOT, '讀書筆記', 'scripts', 'course_tools', '影診', '骨骼地圖.src')
PE, BI = 'week10_骨科理學檢查', 'week10_骨骼影像與骨科疾病'

CAP = {}
for wk in (PE, BI):
    s = open(os.path.join(SITE, wk + '.html'), encoding='utf-8').read()
    for m in re.finditer(r'<img src="img/[^/]+/(\w+)\.jpg"[^>]*>.*?<div class="figure-caption">(.*?)</div>', s, re.S):
        CAP.setdefault(m.group(1), re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(2)))).strip())


def img(name):
    wk = PE if name.startswith('lm_') else BI
    path = f'img/{wk}/{name}.jpg'
    assert os.path.exists(os.path.join(SITE, path)), path
    return {'s': path, 'c': CAP.get(name, '講義截圖'), 'w': wk + '.html'}


for k, d in D.items():
    for a in d['at']: assert a in B, (k, a)
for k, e in E.items(): assert e[2] in B, k
data = {
    'cats': {k: {'n': v[0], 'c': v[1]} for k, v in CATS.items()},
    'b': {k: {'n': v[0], 'en': v[1], 'r': v[2], 'lm': v[3], 'tip': v[4]} for k, v in B.items()},
    'd': {k: dict(d, img=[img(x) for x in d['img']], url=f'{BI if d["w"] in ("diseases","joint","shoulder") else PE}.html#section-{d["w"]}') for k, d in D.items()},
    'e': {k: {'n': v[0], 'en': v[1], 'at': v[2], 't': v[3], 'pg': v[4], 'img': img(v[5]) if v[5] else None} for k, v in E.items()},
}
J = json.dumps(data, ensure_ascii=False)
J = re.sub(r'(?<![A-Za-z])p\.(?=\d)', 'p.\u200b', J)  # 圖說裡的 p.N：加零寬空白，避免被 assemble_page 改成連結
assert not re.search(r'(?<![A-Za-z])p\.\d', J), '資料裡不能有 p.數字'


# ── SVG 小工具 ──
def bone(x1, y1, x2, y2, w=10):
    return (f'<line class="bm-b" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke-width="{w}"/>'
            f'<circle class="bm-e" cx="{x1}" cy="{y1}" r="{w*0.62:.1f}"/><circle class="bm-e" cx="{x2}" cy="{y2}" r="{w*0.62:.1f}"/>')


def chain(x1, y1, x2, y2, n, w=9, spine=0):
    s = ''
    for i in range(n):
        ax = x1 + (x2 - x1) * i / n; ay = y1 + (y2 - y1) * i / n
        bx = x1 + (x2 - x1) * (i + 0.8) / n; by = y1 + (y2 - y1) * (i + 0.8) / n
        s += f'<line class="bm-v" x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke-width="{w}"/>'
        if spine:
            mx, my = (ax + bx) / 2, (ay + by) / 2
            s += f'<line class="bm-sp" x1="{mx:.1f}" y1="{my:.1f}" x2="{mx - 2:.1f}" y2="{my - spine:.1f}"/>'
    return s


def jt(cx, cy, r=8):
    return f'<circle class="bm-j" cx="{cx}" cy="{cy}" r="{r}"/>'


def g(k, inner):
    return f'<g class="bm-o" data-k="{k}"><title>{B[k][0]} {B[k][1]}</title>{inner}</g>'


def lab(x, y, k, anchor='middle'):
    return f'<text class="bm-l" x="{x}" y="{y}" text-anchor="{anchor}" data-k="{k}">{B[k][0].split("（")[0]}</text>'


# ── 側位（頭朝左）viewBox 0 0 900 520 ──
ribs = ''.join(f'<path class="bm-r" d="M{x} 206 C{x-14} 255 {x-2} 305 {x+14} 333"/>' for x in range(300, 472, 14))
LAT_BODY = 'M40 166 C60 120 150 104 205 130 C250 150 270 180 300 186 C380 178 500 176 610 190 C660 196 690 205 700 230 C700 250 690 262 680 270 L680 300 L700 380 L690 450 L680 484 L612 486 L640 470 L630 400 L600 370 L585 330 C540 345 470 350 450 350 L330 352 L320 400 L320 470 L310 486 L262 486 L296 470 L290 400 L280 330 C250 300 225 230 200 196 L60 190 Z'
LAT = f'''<svg class="bm-svg" id="bmLat" viewBox="20 90 860 410" role="img" aria-label="狗骨骼側位圖">
  <path class="bm-sil" d="{LAT_BODY}"/>
  {g("skull", '<path class="bm-bone" d="M40 166 C45 140 90 120 150 118 C190 118 210 140 206 168 C200 185 170 188 140 182 L62 178 Z"/><circle class="bm-hole" cx="150" cy="146" r="10"/><path class="bm-bone" d="M50 182 L150 194 C176 197 190 190 194 178 L186 176 C180 186 166 188 150 186 L56 176 Z"/>')}
  {g("cerv", chain(208, 168, 288, 204, 7, 11, 6))}
  {g("thor", chain(292, 203, 482, 193, 13, 9, 16))}
  {g("lumb", chain(486, 193, 612, 205, 7, 11, 10))}
  {g("sacr", chain(615, 206, 652, 212, 3, 11) + '<path class="bm-tail" d="M656 214 C700 232 760 246 860 196"/>')}
  {g("rib", ribs)}
  {g("stern", chain(300, 336, 470, 340, 8, 7))}
  {g("scap", '<path class="bm-bone" d="M296 172 L350 176 L330 286 L314 288 Z"/><line class="bm-sp2" x1="322" y1="176" x2="322" y2="284"/>')}
  {g("hum", bone(322, 300, 300, 384, 13))}
  {g("uln", bone(290, 374, 314, 456, 6))}
  {g("rad", bone(300, 392, 304, 458, 9))}
  {g("manus", bone(306, 470, 298, 480, 6) + '<path class="bm-toe" d="M298 481 L268 485 M298 481 L276 489"/>')}
  {g("pelvis", '<path class="bm-bone" d="M600 196 L652 196 L660 232 L668 258 L702 252 L708 270 L664 280 L640 276 L636 236 Z"/>')}
  {g("fem", bone(646, 268, 614, 360, 14))}
  {g("tib", bone(618, 372, 656, 444, 11))}
  {g("fib", bone(630, 373, 664, 438, 4))}
  {g("pat", '<ellipse class="bm-bone" cx="601" cy="356" rx="6" ry="9"/>')}
  {g("achil", '<path class="bm-ten" d="M640 318 C665 360 676 400 682 424"/>')}
  {g("pes", bone(658, 456, 646, 478, 7) + '<path class="bm-toe" d="M646 479 L616 485 M646 479 L624 489"/>')}
  {g("shoulder", jt(320, 294, 9))}
  {g("elbow", jt(300, 388, 9))}
  {g("carp", jt(306, 464, 7))}
  {g("hip", jt(646, 264, 10))}
  {g("stifle", jt(615, 366, 10))}
  {g("hock", jt(658, 450, 8) + bone(662, 446, 684, 424, 7))}
  <g class="bm-labs">{lab(122, 108, "skull")}{lab(236, 160, "cerv")}{lab(390, 178, "thor")}{lab(548, 184, "lumb")}{lab(770, 214, "sacr")}{lab(392, 274, "rib")}{lab(385, 360, "stern")}{lab(354, 228, "scap", "start")}{lab(338, 300, "shoulder", "start")}{lab(278, 340, "hum", "end")}{lab(282, 392, "elbow", "end")}{lab(320, 430, "rad", "start")}{lab(326, 468, "carp", "start")}{lab(272, 478, "manus", "end")}{lab(672, 200, "pelvis", "start")}{lab(668, 268, "hip", "start")}{lab(600, 310, "fem", "end")}{lab(588, 352, "pat", "end")}{lab(632, 372, "stifle", "start")}{lab(618, 412, "tib", "end")}{lab(674, 392, "fib", "start")}{lab(692, 428, "achil", "start")}{lab(676, 456, "hock", "start")}{lab(614, 476, "pes", "end")}</g>
</svg>'''


# ── 腹背位 VD（頭朝上；動物的右邊在畫面左邊）viewBox 0 0 600 770 ──
def side(m):  # m=1 畫面左側（動物右側）、m=-1 鏡像
    X = (lambda x: x) if m == 1 else (lambda x: 600 - x)
    def B2(x1, y1, x2, y2, w=10): return bone(X(x1), y1, X(x2), y2, w)
    r = ''.join(f'<path class="bm-r" d="M{X(296)} {y} C{X(226)} {y+2} {X(200)} {y+34} {X(286)} {y+58}"/>' for y in range(214, 372, 13))
    return {
        'rib': r,
        'scap': f'<path class="bm-bone" d="M{X(232)} 214 L{X(262)} 210 L{X(266)} 300 L{X(246)} 304 Z"/>',
        'hum': B2(246, 200, 232, 138, 12),
        'uln': B2(240, 140, 236, 80, 5),
        'rad': B2(230, 136, 228, 78, 8),
        'manus': B2(228, 70, 228, 46, 6) + f'<path class="bm-toe" d="M{X(228)} 44 L{X(220)} 26 M{X(228)} 44 L{X(232)} 24"/>',
        'shoulder': jt(X(248), 206, 9), 'elbow': jt(X(234), 140, 8), 'carp': jt(X(228), 74, 7),
        'fem': B2(266, 528, 254, 614, 13), 'tib': B2(254, 626, 252, 702, 10), 'fib': B2(240, 628, 240, 698, 4),
        'pat': f'<ellipse class="bm-bone" cx="{X(254)}" cy="618" rx="6" ry="8"/>',
        'achil': f'<path class="bm-ten" d="M{X(262)} 640 C{X(258)} 672 {X(256)} 690 {X(252)} 704"/>',
        'pes': B2(252, 714, 252, 744, 6) + f'<path class="bm-toe" d="M{X(252)} 746 L{X(244)} 764 M{X(252)} 746 L{X(258)} 764"/>',
        'hip': jt(X(268), 522, 10), 'stifle': jt(X(254), 620, 9), 'hock': jt(X(252), 708, 8),
    }


SL, SR = side(1), side(-1)
both = lambda k: SL[k] + SR[k]
VD = f'''<svg class="bm-svg" id="bmVd" viewBox="0 0 600 770" role="img" aria-label="狗骨骼腹背位圖">
  <path class="bm-sil" d="M300 4 C350 4 360 60 350 120 L380 190 C400 260 396 380 372 470 L360 560 L350 760 L250 760 L240 560 L228 470 C204 380 200 260 220 190 L250 120 C240 60 250 4 300 4 Z"/>
  <text class="bm-rl" x="18" y="40">R</text><text class="bm-rl" x="566" y="40">L</text>
  {g("skull", '<ellipse class="bm-bone" cx="300" cy="74" rx="44" ry="62"/><ellipse class="bm-hole" cx="282" cy="66" rx="9" ry="11"/><ellipse class="bm-hole" cx="318" cy="66" rx="9" ry="11"/><path class="bm-line" d="M266 110 C280 132 320 132 334 110"/>')}
  {g("cerv", chain(300, 138, 300, 206, 7, 12))}
  {g("thor", chain(300, 210, 300, 382, 13, 10))}
  {g("lumb", chain(300, 386, 300, 478, 7, 13))}
  {g("sacr", chain(300, 482, 300, 508, 3, 14) + '<path class="bm-tail" d="M300 512 C302 600 296 680 300 750"/>')}
  {g("rib", both("rib"))}
  {g("stern", '<path class="bm-st" d="M306 226 L306 372"/>')}
  {g("scap", both("scap"))}
  {g("pelvis", '<path class="bm-bone" d="M262 470 L338 470 L344 510 L336 560 L310 568 L290 568 L264 560 L256 510 Z"/><ellipse class="bm-hole" cx="282" cy="546" rx="10" ry="12"/><ellipse class="bm-hole" cx="318" cy="546" rx="10" ry="12"/>')}
  {''.join(g(k, both(k)) for k in ("hum", "uln", "rad", "manus", "fem", "tib", "fib", "pat", "achil", "pes", "shoulder", "elbow", "carp", "hip", "stifle", "hock"))}
  <g class="bm-labs">{lab(300, 30, "skull")}{lab(322, 172, "cerv", "start")}{lab(322, 300, "thor", "start")}{lab(322, 436, "lumb", "start")}{lab(408, 260, "rib", "start")}{lab(316, 362, "stern", "start")}{lab(196, 262, "scap", "end")}{lab(270, 206, "shoulder", "start")}{lab(206, 172, "hum", "end")}{lab(206, 140, "elbow", "end")}{lab(206, 108, "rad", "end")}{lab(206, 76, "carp", "end")}{lab(206, 50, "manus", "end")}{lab(300, 462, "pelvis")}{lab(232, 520, "hip", "end")}{lab(234, 578, "fem", "end")}{lab(232, 622, "stifle", "end")}{lab(276, 614, "pat", "start")}{lab(232, 666, "tib", "end")}{lab(276, 676, "achil", "start")}{lab(232, 712, "hock", "end")}{lab(232, 748, "pes", "end")}{lab(310, 700, "sacr", "start")}</g>
</svg>'''

CSS = r'''<style>
.bm-bar{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:.2rem 0 .6rem}
.bm-bar .lab{font-size:.8rem;color:var(--fg-muted,#777)}
.bm-chip{font:inherit;font-size:.82rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:999px;padding:2px 10px;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem}
.bm-chip i{width:9px;height:9px;border-radius:50%;background:var(--c);display:inline-block}
.bm-chip.on{background:var(--c,#9a6b3f);border-color:var(--c,#9a6b3f);color:#fff}.bm-chip.on i{background:#fff}
.bm-dbox{border:1px solid var(--line,#ddd);border-radius:10px;padding:.45rem .7rem;margin:0 0 .8rem;background:var(--bg,#fff)}
.bm-drow{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;padding:.15rem 0}
.bm-dcat{font-size:.72rem;font-weight:700;color:var(--c);min-width:4.6em}
.bm-dchip{font:inherit;font-size:.8rem;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 7%,transparent);color:inherit;border-radius:999px;padding:1px 9px;cursor:pointer}
.bm-dchip.on{background:var(--c);border-color:var(--c);color:#fff;font-weight:700}
.bm-view{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:0 0 .5rem}
.bm-seg{display:inline-flex;border:1px solid var(--line,#ccc);border-radius:8px;overflow:hidden}
.bm-seg button{font:inherit;font-size:.84rem;border:0;background:var(--bg,#fff);color:inherit;padding:4px 12px;cursor:pointer}
.bm-seg button+button{border-left:1px solid var(--line,#ccc)}
.bm-seg button.on{background:var(--fg,#333);color:var(--bg,#fff)}
.bm-view label{font-size:.82rem;color:var(--fg-muted,#777);cursor:pointer;display:inline-flex;gap:.25rem;align-items:center}
.bm-fsbtn{margin-left:auto;font:inherit;font-size:.84rem;border:1px solid #e67e22;background:#fff7ef;color:#a5520f;border-radius:8px;padding:4px 12px;cursor:pointer;font-weight:700}
.bm-stage{display:grid;grid-template-columns:1fr;gap:.8rem}
.bm-figs{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:.6rem;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--bg-soft,#f7f4ef);padding:.5rem .6rem .6rem}
.bm-figs.v-lat,.bm-figs.v-vd{grid-template-columns:1fr}
.bm-figs.v-lat .bm-fig[data-f="vd"],.bm-figs.v-vd .bm-fig[data-f="lat"]{display:none}
.bm-figs.v-vd .bm-fig[data-f="vd"] .bm-svg{max-height:78vh}
@media (max-width:640px){.bm-figs{grid-template-columns:1fr}}
.bm-fig{margin:0;position:relative;min-width:0}
.bm-fig figcaption{font-size:.8rem;font-weight:700;color:var(--fg-muted,#777);text-align:center;margin-bottom:.2rem}
.bm-zw{position:relative;overflow:hidden;border-radius:8px;background:var(--bg,#fffdf9);touch-action:pan-y}
.bm-zw.zoomed{touch-action:none;cursor:grab}.bm-zw.dragging{cursor:grabbing}
.bm-zc{position:absolute;right:6px;top:6px;display:flex;flex-direction:column;gap:4px;z-index:2}
.bm-zc button{font:700 15px/1 system-ui,sans-serif;width:30px;height:30px;border:1px solid var(--line,#ccc);background:rgba(255,255,255,.92);color:#3b3029;border-radius:7px;cursor:pointer}
.bm-zc output{font-size:.68rem;text-align:center;color:var(--fg-muted,#777);background:rgba(255,255,255,.85);border-radius:4px}
.bm-side{min-width:0}
.bm.fs{position:fixed;inset:0;z-index:1600;background:var(--bg,#fff);padding:.7rem 1rem;display:flex;flex-direction:column;overflow:hidden}
.bm.fs .bm-dbox{max-height:22vh;overflow:auto}
.bm.fs .bm-stage{flex:1;min-height:0;grid-template-columns:minmax(0,1fr) minmax(320px,420px)}
.bm.fs .bm-figs{min-height:0;overflow:auto;align-content:start}
.bm.fs .bm-svg{max-height:calc(100vh - 230px)}
.bm.fs .bm-side{min-height:0;overflow:auto}
@media (max-width:900px){.bm.fs .bm-stage{grid-template-columns:1fr;grid-template-rows:minmax(0,1.2fr) minmax(0,1fr)}}
.bm.fs .bm-help{display:none}
.bm-svg{display:block;width:100%;height:auto}
.bm-tools{grid-column:1/-1;display:flex;gap:.8rem;align-items:center;font-size:.8rem;color:var(--fg-muted,#777);flex-wrap:wrap}
.bm-tools label{cursor:pointer;display:inline-flex;gap:.25rem;align-items:center}
.bm-svg .bm-sil{fill:#f6efe4;stroke:#b7a58f;stroke-width:1.3;stroke-dasharray:5 4}
.bm-svg .bm-bone{fill:#efe6d2;stroke:#7d6a50;stroke-width:1.5}
.bm-svg .bm-hole{fill:#f6efe4;stroke:#9c8a72;stroke-width:1}
.bm-svg .bm-line,.bm-svg .bm-sp2{fill:none;stroke:#9c8a72;stroke-width:1.2}
.bm-svg .bm-b{stroke:#efe6d2;stroke-linecap:round;filter:drop-shadow(0 0 .8px #6e5c44)}
.bm-svg .bm-e{fill:#efe6d2;stroke:#7d6a50;stroke-width:1}
.bm-svg .bm-v{stroke:#e9dec7;stroke-linecap:round;filter:drop-shadow(0 0 .8px #6e5c44)}
.bm-svg .bm-sp{stroke:#cbbd9f;stroke-width:3;stroke-linecap:round}
.bm-svg .bm-r{fill:none;stroke:#e3d6bb;stroke-width:4;stroke-linecap:round;filter:drop-shadow(0 0 .6px #6e5c44)}
.bm-svg .bm-st{fill:none;stroke:#d8c9a8;stroke-width:6;stroke-dasharray:9 4;stroke-linecap:round}
.bm-svg .bm-tail{fill:none;stroke:#e3d6bb;stroke-width:6;stroke-dasharray:7 3;stroke-linecap:round}
.bm-svg .bm-toe{fill:none;stroke:#e3d6bb;stroke-width:4;stroke-linecap:round;filter:drop-shadow(0 0 .6px #6e5c44)}
.bm-svg .bm-ten{fill:none;stroke:#d98b6a;stroke-width:4;stroke-linecap:round;stroke-dasharray:6 3}
.bm-svg .bm-j{fill:#f4c56b;stroke:#9b6d16;stroke-width:1.5}
.bm-svg .bm-rl{font:700 22px system-ui,sans-serif;fill:#b7a58f}
.bm-svg .bm-l{font:600 12px system-ui,sans-serif;fill:#4a3e33;paint-order:stroke;stroke:#fbf7ef;stroke-width:3px;cursor:pointer}
.bm-nolab .bm-labs{display:none}
.bm-svg .bm-o{cursor:pointer;transition:opacity .15s}
.bm-svg .bm-o:hover{filter:drop-shadow(0 0 3px rgba(230,126,34,.95))}
.bm-svg .bm-o.dim{opacity:.25}
.bm-svg .bm-o.hit{filter:drop-shadow(0 0 3px #e67e22) drop-shadow(0 0 6px rgba(230,126,34,.9))}
.bm-svg .bm-o.hit .bm-b,.bm-svg .bm-o.hit .bm-v,.bm-svg .bm-o.hit .bm-r{stroke:#f6b26b}
.bm-svg .bm-o.hit .bm-bone,.bm-svg .bm-o.hit .bm-e,.bm-svg .bm-o.hit .bm-j{fill:#f6b26b}
.bm-svg .bm-l.hit{fill:#c0581a}
.bm-panel{border:1px solid var(--line,#ddd);border-radius:12px;padding:.8rem .95rem;background:var(--bg,#fff);scroll-margin-top:90px}
.bm.fs .bm-panel{height:100%;overflow:auto;box-sizing:border-box}
.bm-close{position:sticky;top:0;float:right;font:inherit;border:1px solid var(--line,#ccc);background:var(--bg,#fff);border-radius:999px;width:30px;height:30px;cursor:pointer;color:inherit}
.bm-help{font-size:.88rem;color:var(--fg-muted,#666);line-height:1.7;margin:.6rem 0 0}
.bm-ph{border-bottom:1px solid var(--line,#ddd);padding-bottom:.45rem;margin-bottom:.55rem}
.bm-ph h4{margin:0;font-size:1.08rem}.bm-ph .en{font-size:.85rem;color:var(--fg-muted,#777)}
.bm-sub{font-size:.8rem;font-weight:700;color:var(--fg-muted,#777);margin:.7rem 0 .3rem;letter-spacing:.04em}
.bm-lm{display:flex;flex-wrap:wrap;gap:.3rem}
.bm-lm span{font-size:.8rem;background:var(--bg-soft,#f3efe8);border-radius:5px;padding:1px 7px}
.bm-lm span em{font-style:normal;color:var(--fg-muted,#777);margin-left:.25rem}
.bm-tip{font-size:.85rem;color:var(--fg-muted,#666);margin:.4rem 0 0}
.bm-item{border-left:4px solid var(--c);padding:.3rem 0 .45rem .65rem;margin:0 0 .55rem}
.bm-ih{display:flex;flex-wrap:wrap;gap:.35rem;align-items:baseline;font-size:.92rem}
.bm-ih .cat{font-size:.68rem;color:#fff;background:var(--c);border-radius:4px;padding:0 5px}
.bm-ih b{cursor:pointer}.bm-ih .en{font-size:.76rem;color:var(--fg-muted,#777)}
.bm-item dl{margin:.25rem 0 0;font-size:.86rem;line-height:1.6;display:grid;grid-template-columns:auto 1fr;gap:.1rem .5rem}
.bm-item dt{font-weight:700;color:var(--fg-muted,#666);white-space:nowrap}.bm-item dd{margin:0}
.bm-at{font:inherit;font-size:.74rem;border:0;background:var(--bg-soft,#f3efe8);border-radius:4px;padding:1px 6px;cursor:pointer;color:inherit;margin:0 .15rem .15rem 0}
.bm-pg a{font-size:.8rem;margin-right:.3rem}
.bm-thumbs{display:flex;gap:.35rem;flex-wrap:wrap;margin-top:.3rem}
.bm-thumbs button{border:1px solid var(--line,#ddd);padding:0;background:#fff;border-radius:6px;overflow:hidden;cursor:zoom-in;width:92px;height:68px}
.bm-thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.bm-ex{font-size:.86rem;border:1px dashed var(--line,#ccc);border-radius:8px;padding:.35rem .55rem;margin:0 0 .4rem}
.bm-ex b{margin-right:.3rem}
.bm-hint{font-size:.9rem;color:var(--fg-muted,#666);line-height:1.7}.bm-hint ol{margin:.3rem 0 .2rem 1.2rem;padding:0}
#bmToast{position:fixed;left:50%;bottom:18px;transform:translate(-50%,140%);z-index:1500;font:inherit;font-size:.88rem;border:0;border-radius:999px;padding:8px 16px;background:#3b3029;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;transition:transform .2s}
#bmToast.on{transform:translate(-50%,0)}
#bmLb{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;flex-direction:column;padding:2.5rem 1rem 1rem}
#bmLb.open{display:flex}
#bmLb img{max-width:min(1100px,96vw);max-height:76vh;object-fit:contain;background:#fff;border-radius:6px}
#bmLb .cap{color:#f3f3f3;max-width:min(1000px,94vw);font-size:.9rem;line-height:1.6;margin-top:.6rem;text-align:center}
#bmLb .cap a{color:#ffd27a}
#bmLb .x{position:absolute;top:12px;right:14px;background:rgba(255,255,255,.15);color:#fff;border:0;font-size:1.4rem;border-radius:50%;width:42px;height:42px;cursor:pointer}
</style>'''

JS = r'''<script>
(function(){
const D = BM_DATA, S = {cat:'all', dis:'', b:null};
const box = document.getElementById('bmBox'), panel = document.getElementById('bmPanel');
const PDF = 'pdf/骨科Locomotor.pdf#page=';
const catOrder = Object.keys(D.cats);
const pgs = a => '<span class="bm-pg">' + a.map(n => `<a class="pdf-link" href="${PDF}${n}">p${'.'}${n}</a>`).join('') + '</span>';
const passCat = k => S.cat==='all' || D.d[k].cat===S.cat;
const disAt = b => Object.keys(D.d).filter(k => D.d[k].at.includes(b) && passCat(k));
const exAt = b => Object.keys(D.e).filter(k => D.e[k].at===b);
let LB = [];
box.querySelector('#bmDList').innerHTML = catOrder.map(c => `<div class="bm-drow" data-row="${c}" style="--c:${D.cats[c].c}"><span class="bm-dcat">${D.cats[c].n}</span>` +
  Object.keys(D.d).filter(k => D.d[k].cat===c).map(k => `<button type="button" class="bm-dchip" data-dis="${k}" title="${D.d[k].en}">${D.d[k].n}</button>`).join('') + '</div>').join('');
function thumbs(list){ return list.length ? '<div class="bm-thumbs">' + list.map(im => { LB.push(im); return `<button type="button" data-lb="${LB.length-1}" title="${im.c.replace(/"/g,'&quot;')}"><img loading="lazy" src="${im.s}" alt=""></button>`; }).join('') + '</div>' : ''; }
function disItem(k, full){
  const d = D.d[k], c = D.cats[d.cat];
  const at = d.at.map(b => `<button type="button" class="bm-at" data-go="${b}">${D.b[b].n.split('（')[0]}</button>`).join('');
  return `<div class="bm-item" style="--c:${c.c}"><div class="bm-ih"><span class="cat">${c.n}</span><b data-dis="${k}">${d.n}</b><span class="en">${d.en}</span></div>
  <dl><dt>部位</dt><dd>${at}</dd><dt>好發／特徵</dt><dd>${d.sig}</dd><dt>X 光</dt><dd>${d.xr}</dd><dt>檢查</dt><dd>${d.ex}</dd><dt>講義</dt><dd>${pgs(d.pg)} <a href="${d.url}">筆記 ↗</a></dd></dl>${full ? thumbs(d.img) : thumbs(d.img.slice(0,2))}</div>`;
}
function render(){
  LB = [];
  const hitSet = new Set(S.dis ? D.d[S.dis].at : []);
  box.querySelectorAll('.bm-o').forEach(el => {
    const k = el.dataset.k, n = disAt(k).length + (S.cat==='all' ? exAt(k).length : 0);
    el.classList.toggle('hit', S.dis ? hitSet.has(k) : S.b===k);
    el.classList.toggle('dim', S.dis ? !hitSet.has(k) : (S.cat!=='all' && !disAt(k).length));
  });
  box.querySelectorAll('.bm-l').forEach(el => el.classList.toggle('hit', S.dis ? hitSet.has(el.dataset.k) : S.b===el.dataset.k));
  box.querySelectorAll('.bm-chip[data-cat]').forEach(b => b.classList.toggle('on', b.dataset.cat===S.cat));
  box.querySelectorAll('.bm-dchip').forEach(b => b.classList.toggle('on', b.dataset.dis===S.dis));
  box.querySelectorAll('.bm-drow').forEach(r => r.style.display = (S.cat==='all' || r.dataset.row===S.cat) ? '' : 'none');
  let h = '';
  if (S.dis) {
    h = `<div class="bm-ph"><h4>${D.d[S.dis].n}</h4><span class="en">${D.d[S.dis].en}</span></div>` + disItem(S.dis, true) + '<div class="bm-tip">圖上發亮的是這個病會出現的部位；點部位按鈕看那裡還有哪些病。</div>';
  } else if (S.b) {
    const b = D.b[S.b], ds = disAt(S.b), es = exAt(S.b);
    const reg = {fore:'前肢 Forelimb', hind:'後肢 Hindlimb', axial:'中軸骨骼 Axial skeleton'}[b.r];
    h = `<div class="bm-ph"><h4>${b.n}</h4><span class="en">${b.en}｜${reg}</span></div>`;
    h += `<div class="bm-sub">重要構造（中英）</div><div class="bm-lm">${b.lm.map(x => `<span>${x[0]}<em>${x[1]}</em></span>`).join('')}</div>`;
    if (b.tip) h += `<div class="bm-tip">${b.tip}</div>`;
    if (es.length) h += '<div class="bm-sub">這裡做的骨科檢查</div>' + es.map(k => { const e = D.e[k]; return `<div class="bm-ex"><b>${e.n}</b><span class="en" style="font-size:.78rem;color:var(--fg-muted,#777)">${e.en}</span><br>${e.t} ${pgs(e.pg)}${e.img ? thumbs([e.img]) : ''}</div>`; }).join('');
    h += `<div class="bm-sub">好發疾病（${ds.length}${S.cat!=='all'?'，已篩選':''}）</div>` + (ds.length ? ds.map(k => disItem(k, false)).join('') : '<p class="bm-hint">講義沒有列出這個部位的疾病（或被類別篩掉了）。</p>');
  }
  if (!h) h = `<div class="bm-ph"><h4>怎麼用</h4></div><div class="bm-hint"><ol>
    <li>點圖上的<b>骨頭、關節（黃點）或名稱</b>，這裡顯示中英名稱、重要構造、在這裡做的骨科檢查與好發疾病（附講義截圖，點圖放大）。兩張圖同一個部位會一起發亮。</li>
    <li>點上方<b>疾病名稱</b>，圖上會亮出它出現的位置。</li>
    <li>圖太小：用上方<b>側位／腹背位</b>單獨看，或右上角 <b>＋</b> 放大後拖曳；<b>全螢幕</b>時圖和這欄左右並排。</li></ol></div>`;
  else h = '<button type="button" class="bm-close" id="bmClose" aria-label="清除選擇">×</button>' + h;
  panel.innerHTML = h;
  panel.scrollTop = 0;
}
box.addEventListener('click', e => {
  if (DRAG.moved) { DRAG.moved = false; return; }
  const t = e.target.closest('[data-k],[data-go],[data-cat],[data-dis],[data-lb],[data-view],[data-z],#bmReset,#bmClose,#bmFs');
  if (!t) return;
  if (t.id==='bmFs') { setFs(!box.classList.contains('fs')); return; }
  if (t.dataset.view) { box.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b===t)); const f = document.getElementById('bmFigs'); f.classList.remove('v-lat','v-vd'); if (t.dataset.view!=='both') f.classList.add('v-'+t.dataset.view); return; }
  if (t.dataset.z) { const z = Z.get(t.closest('.bm-zw')); if (t.dataset.z==='reset') z.reset(); else z.zoom(t.dataset.z==='in' ? 1.4 : 1/1.4); return; }
  if (t.dataset.lb !== undefined) { const im = LB[+t.dataset.lb]; const lb = document.getElementById('bmLb'); if (!lb.querySelector('img')) lb.insertBefore(document.createElement('img'), lb.querySelector('.cap')); lb.querySelector('img').src = im.s; lb.querySelector('.cap').innerHTML = `${im.c}　<a href="${im.w}">看筆記 ↗</a>`; lb.classList.add('open'); return; }
  if (t.id==='bmClose') { S.dis=''; S.b=null; render(); return; }
  if (t.id==='bmReset') { S.cat='all'; S.dis=''; S.b=null; render(); return; }
  if (t.dataset.dis) { S.dis = S.dis===t.dataset.dis && !t.closest('.bm-ih') ? '' : t.dataset.dis; S.b=null; render(); return; }
  if (t.dataset.cat) { S.cat=t.dataset.cat; render(); return; }
  const k = t.dataset.k || t.dataset.go;
  if (k) { S.dis=''; S.b = (S.b===k && t.dataset.k) ? null : k; render(); revealPanel(); }
});
document.getElementById('bmLab').addEventListener('change', e => box.classList.toggle('bm-nolab', !e.target.checked));
const lb = document.getElementById('bmLb');
lb.addEventListener('click', e => { if (e.target===lb || e.target.classList.contains('x')) lb.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key!=='Escape') return; if (lb.classList.contains('open')) lb.classList.remove('open'); else if (box.classList.contains('fs')) setFs(false); else if (S.b || S.dis) { S.dis=''; S.b=null; render(); } });
function setFs(on){ box.classList.toggle('fs', on); document.documentElement.style.overflow = on ? 'hidden' : ''; document.getElementById('bmFs').textContent = on ? '✕ 離開全螢幕（Esc）' : '⤢ 全螢幕（圖＋說明並排）'; Z.forEach(z => z.apply()); }
function revealPanel(){ if (box.classList.contains('fs')) return; const r = panel.getBoundingClientRect(); if (r.top > window.innerHeight - 80) { const t = document.getElementById('bmToast'); t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3500); } }
document.getElementById('bmToast').addEventListener('click', () => { panel.scrollIntoView({behavior:'smooth', block:'start'}); document.getElementById('bmToast').classList.remove('on'); });

// ── 縮放與平移（改 viewBox）──
const DRAG = {moved:false};
const Z = new Map();
box.querySelectorAll('.bm-zw').forEach(w => {
  const svg = w.querySelector('svg'), out = w.querySelector('output');
  const [bx, by, bw, bh] = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  let s = 1, cx = bx + bw/2, cy = by + bh/2;
  const z = {
    apply(){ const vw = bw/s, vh = bh/s; cx = Math.min(Math.max(cx, bx + vw/2), bx + bw - vw/2); cy = Math.min(Math.max(cy, by + vh/2), by + bh - vh/2);
      svg.setAttribute('viewBox', `${(cx-vw/2).toFixed(1)} ${(cy-vh/2).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`); out.textContent = Math.round(s*100) + '%'; w.classList.toggle('zoomed', s > 1.01); },
    zoom(f, px, py){ const ns = Math.min(Math.max(s*f, 1), 6); if (px !== undefined) { cx = px + (cx - px) * s / ns; cy = py + (cy - py) * s / ns; } s = ns; z.apply(); },
    reset(){ s = 1; cx = bx + bw/2; cy = by + bh/2; z.apply(); },
    pan(dx, dy){ const r = svg.getBoundingClientRect(); cx -= dx * (bw/s) / r.width; cy -= dy * (bh/s) / r.height; z.apply(); },
    pt(e){ const r = svg.getBoundingClientRect(), vw = bw/s, vh = bh/s; return [cx - vw/2 + (e.clientX - r.left) / r.width * vw, cy - vh/2 + (e.clientY - r.top) / r.height * vh]; }
  };
  Z.set(w, z);
  w.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey || box.classList.contains('fs'))) return; e.preventDefault(); const [px, py] = z.pt(e); z.zoom(e.deltaY < 0 ? 1.15 : 1/1.15, px, py); }, {passive:false});
  const P = new Map(); let last = null, pinch = 0;
  w.addEventListener('pointerdown', e => { if (e.target.closest('.bm-zc')) return; P.set(e.pointerId, [e.clientX, e.clientY]); last = [e.clientX, e.clientY]; DRAG.moved = false; DRAG.d = 0;
    if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0]-b[0], a[1]-b[1]); } });
  w.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]);
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]); if (pinch) { const [px, py] = z.pt({clientX:(a[0]+b[0])/2, clientY:(a[1]+b[1])/2}); z.zoom(d / pinch, px, py); } pinch = d; DRAG.moved = true; e.preventDefault(); return; }
    if (s <= 1.01) return;
    const dx = e.clientX - last[0], dy = e.clientY - last[1]; DRAG.d += Math.abs(dx) + Math.abs(dy); last = [e.clientX, e.clientY];
    if (DRAG.d > 5) { DRAG.moved = true; w.classList.add('dragging'); if (!w.hasPointerCapture(e.pointerId)) w.setPointerCapture(e.pointerId); z.pan(dx, dy); e.preventDefault(); } });
  const up = e => { P.delete(e.pointerId); if (P.size < 2) pinch = 0; w.classList.remove('dragging'); };
  w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up);
  z.apply();
});
render();
})();
</script>'''

ZC = '<div class="bm-zc"><button type="button" data-z="in" aria-label="放大">＋</button><button type="button" data-z="out" aria-label="縮小">－</button><button type="button" data-z="reset" aria-label="重置">⟲</button><output>100%</output></div>'
cat_chips = ''.join(f'<button type="button" class="bm-chip" data-cat="{k}" style="--c:{v[1]}"><i></i>{v[0]}</button>' for k, v in CATS.items())
MAP = f'''{CSS}
      <div class="bm" id="bmBox">
        <div class="bm-bar"><span class="lab">類別</span><button type="button" class="bm-chip" data-cat="all">全部</button>{cat_chips}<button type="button" class="bm-chip" id="bmReset" style="margin-left:auto">清除選擇</button></div>
        <div class="bm-dbox"><div id="bmDList"></div></div>
        <div class="bm-view"><span class="bm-seg"><button type="button" data-view="both" class="on">並排</button><button type="button" data-view="lat">側位 Lateral</button><button type="button" data-view="vd">腹背位 VD</button></span><label><input type="checkbox" id="bmLab" checked> 顯示名稱</label><button type="button" class="bm-fsbtn" id="bmFs">⤢ 全螢幕（圖＋說明並排）</button></div>
        <div class="bm-stage">
          <div class="bm-figs" id="bmFigs">
            <figure class="bm-fig" data-f="lat"><figcaption>側位 Lateral view（頭朝左）</figcaption><div class="bm-zw">{ZC}{LAT}</div></figure>
            <figure class="bm-fig" data-f="vd"><figcaption>腹背位 VD view（頭朝上，R＝動物右側）</figcaption><div class="bm-zw">{ZC}{VD}</div></figure>
            <div class="bm-tools"><span>縮放：右上角 ＋／－（⟲ 重置）、Ctrl／⌘＋滾輪、觸控雙指；放大後拖曳平移</span><span>黃色圓點＝關節；虛線紅＝阿基里斯腱</span></div>
          </div>
          <div class="bm-side"><div class="bm-panel" id="bmPanel"></div></div>
        </div>
        <p class="bm-help">VD 的慣例是頭朝上、<strong>動物的右邊在畫面左邊</strong>（講義 Reading of radiograph）。骨頭是示意圖，比例簡化過。</p>
      </div>
      <button type="button" id="bmToast">說明在下方 ↓（點這裡跳過去）</button>
      <div id="bmLb"><button type="button" class="x" aria-label="關閉">×</button><div class="cap"></div></div>
<script>const BM_DATA = {J};</script>
{JS}
'''

# ── 文字版對照表 ──
def plist(a): return '、'.join(f'p.{n}' for n in a)
rows = ''
for c in CATS:
    for k, d in D.items():
        if d['cat'] != c: continue
        at = '、'.join(B[a][0].split('（')[0] for a in d['at'])
        rows += f'<tr><td><strong>{d["n"]}</strong><br><span style="font-size:.8em;color:var(--fg-muted,#777)">{d["en"]}</span></td><td>{CATS[c][0]}</td><td>{at}</td><td>{d["ex"]}</td><td>{plist(d["pg"])}</td></tr>\n'
erows = ''.join(f'<tr><td><strong>{v[0]}</strong><br><span style="font-size:.8em;color:var(--fg-muted,#777)">{v[1]}</span></td><td>{B[v[2]][0]}</td><td>{v[3]}</td><td>{plist(v[4])}</td></tr>\n' for v in E.values())
brows = ''.join(f'<tr><td><strong>{v[0]}</strong><br><span style="font-size:.8em;color:var(--fg-muted,#777)">{v[1]}</span></td><td>{"、".join(f"{a}（{b}）" for a, b in v[3])}</td></tr>\n' for v in B.values())

SRC = f'''@@meta dir=DVM-note/大四上/獸醫臨床及影像診斷學
@@meta template={BI}.html
@@meta file=骨骼與骨科疾病地圖.html
@@meta crumb=骨骼與骨科疾病地圖
@@meta title=獸醫臨床及影像診斷學：骨骼與骨科疾病地圖
@@meta h1=骨骼與骨科疾病地圖 Canine Skeleton &amp; Orthopedic Disease Map
@@meta subtitle=狗全身骨骼的側位與腹背位（VD）互動圖：點骨頭或關節，看中英名稱、重要構造、在這裡做的骨科檢查與好發疾病；點疾病，看它出現在哪裡
@@meta source=劉以立〈Locomotor system〉講義（骨科理學檢查 p.1–72、骨骼影像與骨科疾病 p.74–164）；骨頭名稱與構造對照一般獸醫解剖學；圖為示意圖
@@meta pdf=骨科Locomotor.pdf
@@meta pdfpages=164
@@meta imgdir={BI}
@@meta prefix=ld
@@meta date=2026-12-24
@@group 地圖
@@sec map|🦴|互動骨骼地圖|互動骨骼地圖（側位＋腹背位）
{MAP}
@@sec abstract|⭐|怎麼用這頁|怎麼用這頁
      <div class="overview">
        <div class="overview__title overview__title--kp">KEY POINTS</div>
        <dl>
          <dt>這頁是什麼</dt><dd>把劉以立骨科講義裡的<strong>骨頭、關節、骨科檢查、疾病</strong>放到同一隻狗身上：側位與腹背位兩張圖並排，點哪裡就看哪裡。</dd>
          <dt>考試怎麼用</dt><dd>看圖題要先說出<strong>是哪一根骨頭、哪個關節</strong>，再想那個位置的好發病：例如「小型犬成長期後肢」→ 股骨頭（LCP）、膝蓋骨（MPL）；「大型犬成長期前肢」→ 肩（OCD）、肘（FMCP、UAP、OCD）。</dd>
          <dt>前肢、後肢由近到遠</dt><dd>前肢：肩胛骨 → 肩關節 → 肱骨 → 肘關節 → 橈骨＋尺骨 → 腕關節 → 掌骨、指骨。後肢：骨盆 → 髖關節 → 股骨 → 膝關節（膝蓋骨）→ 脛骨＋腓骨 → 跗關節 → 蹠骨、趾骨。</dd>
          <dt>對應筆記</dt><dd><a href="{PE}.html">骨科理學檢查</a>、<a href="{BI}.html">骨骼影像與骨科疾病</a>、<a href="期末考古.html#section-liu">期末考古・劉以立</a>。</dd>
        </dl>
      </div>
@@group 文字版
@@sec table|📋|疾病位置總表|疾病 × 位置 × 檢查總表
      <p class="section-desc">和地圖同一份資料的文字版，依類別排列。</p>
      <div class="table-wrap"><table>
        <thead><tr><th style="width:22%;">疾病</th><th style="width:9%;">類別</th><th style="width:17%;">部位</th><th>檢查／臨床</th><th style="width:13%;">講義</th></tr></thead>
        <tbody>
{rows}        </tbody>
      </table></div>
@@sec exams|🖐️|骨科檢查位置|骨科檢查做在哪裡
      <div class="table-wrap"><table>
        <thead><tr><th style="width:22%;">檢查</th><th style="width:14%;">部位</th><th>做法</th><th style="width:13%;">講義</th></tr></thead>
        <tbody>
{erows}        </tbody>
      </table></div>
@@sec bones|🔤|骨頭名稱中英|骨頭與重要構造中英對照
      <div class="table-wrap"><table>
        <thead><tr><th style="width:24%;">骨頭／關節</th><th>重要構造（中文＋English）</th></tr></thead>
        <tbody>
{brows}        </tbody>
      </table></div>
      <p style="color:var(--fg-muted,#777);font-size:.88em">（骨頭數目與構造名稱為一般獸醫解剖學補充；講義用到的構造見各疾病與檢查的頁碼。）</p>
      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>
'''
open(OUT, 'w', encoding='utf-8').write(SRC)
print('wrote', OUT, len(D), 'diseases', len(E), 'exams', len(B), 'parts')
