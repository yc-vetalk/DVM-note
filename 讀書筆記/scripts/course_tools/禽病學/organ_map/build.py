"""禽病學「器官病變地圖」獨立頁（互動雞隻解剖圖＋病變照片＋文字版對照表）。
用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/禽病學/organ_map/build.py
輸出 DVM-note/大四上/禽病學/器官病變地圖.html（版頭與側欄腳本沿用 期末統整.html）；
期末統整「怎麼用這頁」連到這頁（2026-12-20 起從期末統整的一節改為獨立頁）。
資料在同資料夾 data.py；圖片沿用週次筆記已嵌入的講義截圖，圖說自動從週次頁抓。"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import CATS, DIS, ORG, L, PATHO

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', '..'))
SITE = os.path.join(ROOT, 'DVM-note', '大四上', '禽病學')
PAGE = os.path.join(SITE, '期末統整.html')
PREFIX = {'fun': 'week13_黴菌感染症', 'non': 'week14_非傳染性疾病', 'amp': 'week19_禽間質肺病毒感染症',
          'pox': 'week20_禽痘', 'wfa': 'week21_水禽疾病一', 'wfb': 'week22_水禽疾病二',
          'sta': 'week23_葡萄球菌感染症', 'sal': 'week24_沙門氏菌感染症', 'tb': 'week25_家禽結核病',
          'fc': 'week26_家禽霍亂', 'ra': 'week27_傳染性漿膜炎', 'ic': 'week28_傳染性鼻炎',
          'col': 'week29_大腸桿菌症', 'clo': 'week30_梭菌感染症', 'myc': 'week31_黴漿菌症',
          'pz': 'week32_原蟲感染症', 'ch': 'week33_禽披衣菌病'}

# ── 圖說：從週次頁抓 ──
CAP = {}
for pre, wk in PREFIX.items():
    s = open(os.path.join(SITE, wk + '.html'), encoding='utf-8').read()
    for m in re.finditer(r'<img src="img/[^/]+/(\w+)\.jpg"[^>]*>.*?<div class="figure-caption">(.*?)</div>', s, re.S):
        CAP[m.group(1)] = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(2)))).strip()


def img(name):
    pre = name.split('_')[0]
    path = f'img/{PREFIX[pre]}/{name}.jpg'
    assert os.path.exists(os.path.join(SITE, path)), path
    assert name in CAP, ('沒有圖說', name)
    return {'s': path, 'c': CAP[name], 'w': PREFIX[pre] + '.html'}


# ── 檢查資料 ──
seen = set()
for o, d, t, ims in L:
    assert o in ORG and d in DIS, (o, d)
    assert (o, d) not in seen, ('重複', o, d); seen.add((o, d))
data = {
    'cats': {k: {'n': v[0], 'c': v[1]} for k, v in CATS.items()},
    'dis': {k: {'n': v[0], 'en': v[1], 'cat': v[2], 'host': v[3], 'p': PATHO[k], 'url': f'{v[4]}#section-{v[5]}'} for k, v in DIS.items()},
    'org': {k: {'n': v[0], 'en': v[1], 'v': v[2]} for k, v in ORG.items()},
    'L': [{'o': o, 'd': d, 't': t, 'i': [img(x) for x in ims]} for o, d, t, ims in L],
}
for k in DIS: assert any(x['d'] == k for x in data['L']), ('沒有病變', k)
for k in ORG: assert any(x['o'] == k for x in data['L']), ('沒有病變', k)

# ── SVG：雞（側面，頭朝左）──
SIL = '''
  <path class="om-sil" d="M512 206 C540 150 590 110 640 100 C628 130 590 170 548 222 Z"/>
  <path class="om-sil" d="M528 214 C568 170 618 150 660 152 C640 178 600 206 556 234 Z"/>
  <path class="om-sil" d="M540 228 C580 212 626 210 664 222 C636 238 598 252 556 258 Z"/>'''
BODY = 'M196 96 C200 80 226 74 240 90 C252 104 258 128 266 150 C276 180 290 198 320 204 C370 212 440 200 500 202 C530 204 550 222 560 250 C568 280 556 310 530 330 C490 360 420 376 350 366 C290 356 250 320 240 280 C232 250 236 226 226 196 C218 170 206 146 200 124 C198 118 196 114 196 114 Z'
REAR_LEG = '''
  <path class="om-leg2" d="M440 398 L444 452"/>
  <path class="om-toe2" d="M444 454 L418 462 M444 454 L432 472 M444 454 L452 474 M444 454 L462 458"/>'''


def org(o, inner, extra=''):
    return f'<g class="om-org" data-org="{o}"{extra}><title>{ORG[o][0]}</title>{inner}</g>'


EXT = f'''<svg class="om-svg" id="omExt" viewBox="150 40 530 450" role="img" aria-label="雞外觀病變部位圖">
  {REAR_LEG}
  {org("skin", f'<path class="om-feather" d="{BODY}"/>' + SIL.replace('om-sil', 'om-feather'))}
  <path class="om-line" d="M228 112 C240 142 250 172 262 198 M242 106 C254 138 264 168 282 198 M218 128 C228 154 236 182 244 210"/>
  <path class="om-line" d="M530 206 C560 165 600 128 632 108 M546 222 C584 190 624 168 654 160 M556 240 C592 228 630 222 658 224"/>
  {org("neck", '<path class="om-feather om-hot" d="M200 124 C206 146 218 170 226 196 C232 214 236 228 238 244 C262 236 286 222 306 205 C290 196 276 180 266 150 C258 128 252 108 240 92 C230 100 214 112 200 124 Z"/><path class="om-line" d="M228 112 C240 142 250 172 262 198 M242 106 C254 138 264 168 282 198 M218 128 C228 154 236 182 244 210"/>')}
  {org("keel", '<path class="om-keel-hit" d="M250 288 C262 320 292 346 338 358"/><path class="om-keel" d="M250 288 C262 320 292 346 338 358"/>')}
  {org("wing", '<path class="om-wingf om-hot" d="M330 238 C385 216 472 224 515 258 C496 293 425 307 362 294 C337 284 320 258 330 238 Z"/><path class="om-line" d="M372 292 L392 262 M405 298 L420 266 M440 300 L450 268 M472 293 L478 266 M345 270 C380 250 440 248 500 262"/>')}
  {org("muscle", '<path class="om-feather om-hot" d="M362 350 C356 378 366 398 386 404 L404 398 C410 378 410 360 402 348 Z"/><path class="om-line" d="M374 364 L378 390 M390 360 L394 392"/>')}
  <path class="om-shank" d="M392 404 L388 452"/>
  {org("joint", '<circle class="om-jt" cx="392" cy="404" r="8"/><circle class="om-jt om-jt2" cx="440" cy="398" r="7"/>')}
  {org("foot", '<path class="om-toe" d="M388 454 L358 464 M388 454 L372 473 M388 454 L395 475 M388 454 L406 458"/><circle class="om-pad" cx="385" cy="459" r="6"/>')}
  {org("vent", '<ellipse class="om-vent" cx="549" cy="313" rx="6" ry="10" transform="rotate(-35 549 313)"/>')}
  {org("comb", '<path class="om-comb" d="M198 84 C192 66 205 58 210 74 C210 54 226 52 226 70 C230 52 246 55 242 74 C252 64 264 72 250 88 C235 84 212 82 198 84 Z"/><path class="om-comb" d="M198 118 C190 138 196 152 206 150 C215 148 216 130 211 119 Z"/>')}
  <ellipse class="om-lobe" cx="233" cy="114" rx="5" ry="7"/>
  {org("face", '<ellipse class="om-face" cx="197" cy="113" rx="11" ry="8"/>')}
  {org("beak", '<path class="om-beak" d="M193 97 L166 106 L193 115 Z"/><path class="om-line" d="M193 106 L172 106"/>')}
  {org("eye", '<circle class="om-eye" cx="211" cy="99" r="5.5"/><circle cx="210" cy="99" r="2.4" fill="#222"/>')}
  <g class="om-badges"></g>
</svg>'''

INT = f'''<svg class="om-svg" id="omInt" viewBox="150 40 530 450" role="img" aria-label="雞內臟病變部位圖">
  {REAR_LEG}
  {org("coelom", f'<path class="om-ghost" d="{BODY}"/>' + SIL.replace('om-sil', 'om-ghost'))}
  {org("airsac", '<ellipse class="om-air" cx="325" cy="278" rx="62" ry="44"/><ellipse class="om-air" cx="470" cy="290" rx="58" ry="44"/>')}
  {org("bone", '<path class="om-bone" d="M380 344 L393 402"/><path class="om-bone" d="M393 404 L389 452"/><circle class="om-bonej" cx="393" cy="403" r="5"/>')}
  <path class="om-toe om-toe-g" d="M388 454 L358 464 M388 454 L372 473 M388 454 L395 475 M388 454 L406 458"/>
  {org("brain", '<ellipse class="om-brain" cx="221" cy="96" rx="12" ry="9"/><ellipse class="om-brain" cx="235" cy="102" rx="6" ry="7"/><path class="om-line" d="M231 98 L239 98 M231 102 L240 102 M231 106 L239 106"/>')}
  {org("oral", '<path class="om-oral" d="M193 100 L170 106 L193 112 C202 113 206 110 206 106 C206 102 202 99 193 100 Z"/>')}
  {org("trachea", '<path class="om-trach" d="M207 114 C217 152 235 198 262 232 L284 246"/><path class="om-trach-r" d="M207 114 C217 152 235 198 262 232 L284 246"/>')}
  {org("esoph", '<path class="om-tube" d="M215 112 C229 150 243 186 254 214"/><path class="om-tube" d="M278 234 C295 240 310 246 322 252"/>')}
  {org("crop", '<ellipse class="om-crop" cx="262" cy="226" rx="20" ry="16"/>')}
  {org("lung", '<path class="om-lung" d="M308 220 C322 208 372 208 390 218 C380 236 330 240 308 220 Z"/><path class="om-line" d="M322 220 L376 220 M330 226 L368 226"/>')}
  {org("kidney", '<path class="om-kid" d="M398 222 C425 213 470 214 496 228 C472 240 424 240 398 232 Z"/><path class="om-line" d="M428 217 L426 236 M460 217 L460 238"/>')}
  {org("ovary", '<path class="om-ovi" d="M420 250 C445 254 470 248 492 254 C510 260 520 282 532 302"/><circle class="om-foll" cx="410" cy="242" r="7"/><circle class="om-foll" cx="423" cy="236" r="5"/><circle class="om-foll" cx="400" cy="234" r="4"/><circle class="om-foll" cx="419" cy="249" r="4"/>')}
  <ellipse class="om-prov" cx="336" cy="255" rx="16" ry="8" transform="rotate(20 336 255)"/>
  <ellipse class="om-giz" cx="370" cy="298" rx="24" ry="20"/><ellipse cx="372" cy="296" rx="10" ry="7" fill="#d6c6ad" opacity=".85"/>
  {org("liver", '<path class="om-liver" d="M262 272 C255 302 282 334 332 338 C352 334 356 304 340 288 C324 278 314 292 302 294 C290 294 276 276 262 272 Z"/>')}
  {org("heart", '<path class="om-heart" d="M272 252 C286 240 308 246 306 262 C303 280 292 293 284 298 C276 286 266 270 272 252 Z"/><path class="om-line om-line-l" d="M276 256 C286 262 296 262 304 258"/>')}
  {org("spleen", '<circle class="om-spleen" cx="353" cy="270" r="8"/>')}
  {org("smint", '<path class="om-gut" d="M424 330 C448 334 460 316 448 302 C436 288 458 276 480 284 C502 292 488 314 506 316"/>')}
  {org("duod", '<path class="om-gut" d="M386 314 C382 344 400 362 420 356 C434 350 428 332 424 330"/><path class="om-panc" d="M396 330 C400 344 410 350 418 346"/>')}
  {org("ceca", '<path class="om-cec" d="M506 316 C488 326 466 330 448 326"/><path class="om-cec" d="M509 322 C492 336 470 342 454 340"/>')}
  {org("rectum", '<path class="om-rect" d="M506 316 L532 308"/><circle class="om-clo" cx="537" cy="306" r="8"/>')}
  {org("yolk", '<circle class="om-yolk" cx="486" cy="352" r="11"/>')}
  <g class="om-badges"></g>
</svg>'''

BADGE = {  # 編號圓點位置
    'comb': (224, 60), 'eye': (219, 89), 'face': (195, 126), 'beak': (170, 92), 'neck': (258, 160), 'wing': (440, 264),
    'skin': (305, 330), 'keel': (262, 316), 'muscle': (386, 376), 'joint': (416, 414), 'foot': (360, 478), 'vent': (566, 324),
    'brain': (224, 80), 'oral': (178, 118), 'trachea': (204, 150), 'esoph': (244, 176), 'crop': (262, 226),
    'airsac': (318, 248), 'lung': (350, 220), 'heart': (288, 268), 'liver': (304, 318), 'spleen': (369, 258),
    'kidney': (452, 226), 'ovary': (410, 242), 'smint': (466, 300), 'duod': (406, 350), 'ceca': (470, 334),
    'rectum': (524, 300), 'yolk': (486, 352), 'coelom': (350, 352), 'bone': (376, 430),
}
for k in ORG:
    assert k == 'sys' or k in BADGE, k
data['badge'] = BADGE

CSS = r'''<style>
.om{--om-panel:var(--bg-soft,#f7f4ef)}
.om-bar{display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;margin:.2rem 0 .8rem}
.om-bar .om-lab{font-size:.8rem;color:var(--fg-muted,#777);margin-right:.1rem}
.om-chip{font:inherit;font-size:.84rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:999px;padding:3px 11px;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem}
.om-chip i{width:9px;height:9px;border-radius:50%;background:var(--c);display:inline-block}
.om-chip.on{background:var(--c,var(--accent,#9a6b3f));border-color:var(--c,var(--accent,#9a6b3f));color:#fff}
.om-chip.on i{background:#fff}
.om-bar select{font:inherit;font-size:.86rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:8px;padding:4px 8px;max-width:100%}
.om-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:1.2rem;align-items:start}
@media (max-width:980px){.om-grid{grid-template-columns:1fr}}
.om-fig{border:1px solid var(--line,#ddd);border-radius:10px;background:var(--om-panel);padding:.6rem .7rem .8rem}
.om-tabs{display:flex;gap:.3rem;margin-bottom:.3rem}
.om-tab{font:inherit;font-size:.88rem;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:8px;padding:4px 12px;cursor:pointer}
.om-tab.on{background:var(--fg,#333);color:var(--bg,#fff);border-color:var(--fg,#333)}
.om-tab small{opacity:.75;margin-left:.25rem}
.om-svg{display:block;margin:0 auto;width:min(100%, calc(var(--om-z,1) * 500px));height:auto}
.om-views{display:block}
.om-v{margin:0}
.om-v figcaption{display:none;font-size:.8rem;font-weight:700;color:var(--fg-muted,#777);text-align:center}
.om-both .om-views{display:grid;grid-template-columns:1fr 1fr;gap:.3rem}
.om-both .om-v figcaption{display:block}
.om-both .om-tab{opacity:.55}
.om-both .om-grid{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)}
.om-ih .om-orgh{font-size:.86rem;font-weight:700;background:var(--c);color:#fff}
.om-dbox{border:1px solid var(--line,#ddd);border-radius:10px;padding:.5rem .7rem;margin:0 0 .8rem;background:var(--bg,#fff)}
.om-dhead{display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem}
.om-dhead #omReset{margin-left:auto;font-size:.78rem;padding:2px 10px}
.om-drow{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;padding:.18rem 0}
.om-dcat{font-size:.72rem;font-weight:700;color:var(--c);min-width:3.6em}
.om-dchip{font:inherit;font-size:.8rem;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 7%,transparent);color:inherit;border-radius:999px;padding:1px 9px;cursor:pointer}
.om-dchip:hover{border-color:var(--c)}
.om-dchip.on{background:var(--c);border-color:var(--c);color:#fff;font-weight:700}
.om-li em{font-style:normal;font-size:.68rem;border:1px solid var(--line,#ccc);border-radius:4px;padding:0 3px;color:var(--fg-muted,#777)}
@keyframes omPulse{0%,100%{filter:drop-shadow(0 0 2px rgba(230,126,34,.9))}50%{filter:drop-shadow(0 0 7px rgba(230,126,34,1)) drop-shadow(0 0 3px #e67e22)}}
.om-both .om-svg .om-org.hit{animation:omPulse 1.6s ease-in-out infinite}
.om-both .om-svg .om-org.dim{opacity:.18}
.om-tabs{align-items:center;flex-wrap:wrap}
.om-zoom{margin-left:auto;display:flex;align-items:center;gap:.3rem;font-size:.8rem;color:var(--fg-muted,#777)}
.om-zoom button{font:inherit;width:26px;height:26px;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;border-radius:6px;cursor:pointer;line-height:1}
.om-zoom input{width:90px;accent-color:#e67e22}
.om-zoom output{min-width:2.6em;text-align:right}
.om-svg [hidden]{display:none}
.om-svg .om-feather{fill:#fbf6ec;stroke:#6b5848;stroke-width:1.6}
.om-svg .om-sil,.om-svg .om-ghost{fill:#f6efe4;stroke:#a8957f;stroke-width:1.3;stroke-dasharray:5 4}
.om-svg .om-wingf{fill:#efe4d2;stroke:#6b5848;stroke-width:1.6}
.om-svg .om-line{fill:none;stroke:#8c7763;stroke-width:1.1;opacity:.75}
.om-svg .om-line-l{stroke:#f2c0b8}
.om-svg .om-comb{fill:#d9433a;stroke:#8f231c;stroke-width:1.3}
.om-svg .om-lobe{fill:#f2ebe1;stroke:#9a8a78}
.om-svg .om-beak{fill:#e9b949;stroke:#9b7417;stroke-width:1.3}
.om-svg .om-eye{fill:#e39a2e;stroke:#5a3c12}
.om-svg .om-face{fill:#f0b6a6;fill-opacity:.55;stroke:#b5523f;stroke-dasharray:3 2}
.om-svg .om-keel{fill:none;stroke:#a07a4e;stroke-width:4;stroke-dasharray:7 4;stroke-linecap:round}
.om-svg .om-keel-hit{fill:none;stroke:transparent;stroke-width:18}
.om-svg .om-shank,.om-svg .om-leg2{stroke:#e0b04a;stroke-width:10;stroke-linecap:round;fill:none}
.om-svg .om-leg2{stroke:#cfb27a}
.om-svg .om-toe,.om-svg .om-toe2{stroke:#e0b04a;stroke-width:5;stroke-linecap:round;fill:none}
.om-svg .om-toe2{stroke:#cfb27a}
.om-svg .om-toe-g{stroke:#d9c7a3}
.om-svg .om-jt{fill:#e8bd57;stroke:#8f6a14;stroke-width:1.5}
.om-svg .om-jt2{fill:#d6bd88}
.om-svg .om-pad{fill:#d79c39;stroke:#8f6a14}
.om-svg .om-vent{fill:#e7a6a0;stroke:#9a4c45;stroke-width:1.3}
.om-svg .om-air{fill:#bcd7ea;fill-opacity:.38;stroke:#5b8db8;stroke-width:1.4;stroke-dasharray:6 4}
.om-svg .om-bone{stroke:#efe6d2;stroke-width:7;stroke-linecap:round;fill:none;filter:drop-shadow(0 0 .6px #8c7b5f)}
.om-svg .om-bonej{fill:#efe6d2;stroke:#8c7b5f}
.om-svg .om-brain{fill:#f3c9c2;stroke:#a5675c;stroke-width:1.2}
.om-svg .om-oral{fill:#e8928d;stroke:#9c4a44;stroke-width:1.2}
.om-svg .om-trach{fill:none;stroke:#a6826a;stroke-width:9;stroke-linecap:round}
.om-svg .om-trach-r{fill:none;stroke:#f3e3d0;stroke-width:6;stroke-dasharray:3 3}
.om-svg .om-tube{fill:none;stroke:#d99b86;stroke-width:7;stroke-linecap:round}
.om-svg .om-crop{fill:#ecd2a8;stroke:#a27d48;stroke-width:1.4}
.om-svg .om-lung{fill:#f2a2a4;stroke:#a44b51;stroke-width:1.3}
.om-svg .om-kid{fill:#8b2f2f;stroke:#561a1a;stroke-width:1.2}
.om-svg .om-ovi{fill:none;stroke:#f0b3c4;stroke-width:7;stroke-linecap:round}
.om-svg .om-foll{fill:#f4c542;stroke:#b08414;stroke-width:1.1}
.om-svg .om-prov{fill:#e3a88f;stroke:#9b5a44}
.om-svg .om-giz{fill:#9b4a3a;stroke:#5e261c;stroke-width:1.3}
.om-svg .om-liver{fill:#7d2f27;stroke:#4c1914;stroke-width:1.3}
.om-svg .om-heart{fill:#c8372d;stroke:#7a1d16;stroke-width:1.3}
.om-svg .om-spleen{fill:#8e3b6a;stroke:#561f40;stroke-width:1.2}
.om-svg .om-gut{fill:none;stroke:#e9b4a0;stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 .7px #9a6a55)}
.om-svg .om-panc{fill:none;stroke:#f3d9a4;stroke-width:4;stroke-linecap:round}
.om-svg .om-cec{fill:none;stroke:#d79b72;stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 .7px #8c5a3c)}
.om-svg .om-rect{fill:none;stroke:#d79b72;stroke-width:9;stroke-linecap:round}
.om-svg .om-clo{fill:#c98b6a;stroke:#7d4f36}
.om-svg .om-yolk{fill:#f6dc73;stroke:#b08414;stroke-dasharray:3 2}
.om-svg .om-org{cursor:pointer;transition:opacity .15s}
.om-svg .om-org:hover{filter:brightness(1.08) drop-shadow(0 0 3px rgba(230,126,34,.9))}
.om-svg .om-org.dim{opacity:.28}
.om-svg .om-org.dim[data-org="skin"],.om-svg .om-org.dim[data-org="coelom"]{opacity:1}
.om-svg .om-org.hit{filter:drop-shadow(0 0 4px rgba(230,126,34,.95))}
.om-svg .om-org.on{filter:drop-shadow(0 0 2.5px #e67e22) drop-shadow(0 0 6px rgba(230,126,34,.9))}
.om-svg .om-org[data-org="skin"]:hover,.om-svg .om-org[data-org="coelom"]:hover,.om-svg .om-org[data-org="skin"].hit,.om-svg .om-org[data-org="coelom"].hit{filter:drop-shadow(0 0 2px rgba(230,126,34,.7))}
.om-svg .om-badge{cursor:pointer}
.om-svg .om-badge circle{fill:#3b3029;stroke:#fff;stroke-width:1.5}
.om-svg .om-badge text{fill:#fff;font-size:10.5px;font-weight:700;text-anchor:middle;dominant-baseline:central;font-family:system-ui,sans-serif;pointer-events:none}
.om-svg .om-badge.zero circle{fill:#b8ada2}
.om-svg .om-badge.on circle{fill:#e67e22}
.om-svg .om-badge.hit circle{fill:#e67e22}
.om-leg{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:.25rem .5rem;margin-top:.45rem}
.om-li{font:inherit;font-size:.82rem;text-align:left;border:1px solid transparent;background:none;color:inherit;border-radius:6px;padding:2px 5px;cursor:pointer;display:flex;align-items:center;gap:.4rem}
.om-li:hover{background:var(--bg,#fff);border-color:var(--line,#ddd)}
.om-li.on{background:#e67e22;color:#fff}
.om-li.zero{opacity:.4}
.om-li b{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;border-radius:50%;background:#3b3029;color:#fff;font-size:.7rem}
.om-li.on b{background:#fff;color:#e67e22}
.om-li span.c{margin-left:auto;font-size:.74rem;opacity:.7}
.om-panel{border:1px solid var(--line,#ddd);border-radius:10px;padding:.8rem .9rem;max-height:calc(100vh - 110px);overflow:auto;position:sticky;top:84px;background:var(--bg,#fff)}
@media (max-width:980px){.om-panel{position:static;max-height:none}}
.om-ph{display:flex;align-items:baseline;gap:.5rem;flex-wrap:wrap;border-bottom:1px solid var(--line,#ddd);padding-bottom:.45rem;margin-bottom:.55rem}
.om-ph h4{margin:0;font-size:1.08rem}
.om-ph .en{font-size:.82rem;color:var(--fg-muted,#777)}
.om-ph .n{margin-left:auto;font-size:.78rem;color:var(--fg-muted,#777)}
.om-item{border-left:4px solid var(--c);padding:.35rem 0 .5rem .65rem;margin:0 0 .55rem}
.om-ih{display:flex;flex-wrap:wrap;gap:.35rem;align-items:baseline;font-size:.9rem}
.om-ih a{font-weight:700;color:inherit}
.om-ih .cat{font-size:.68rem;color:#fff;background:var(--c);border-radius:4px;padding:0 5px}
.om-ih .en{font-size:.76rem;color:var(--fg-muted,#777)}
.om-ih .pa{flex-basis:100%;font-size:.8rem;color:var(--fg-muted,#666)}
.om-ph .pa{flex-basis:100%;font-size:.88rem;margin-top:.15rem}
.om-ih .host{font-size:.72rem;border:1px solid var(--line,#ccc);border-radius:999px;padding:0 6px;color:var(--fg-muted,#777)}
.om-ih .org{font-size:.75rem;border:0;background:var(--bg-soft,#f3efe8);border-radius:4px;padding:1px 6px;cursor:pointer;color:inherit;font-family:inherit}
.om-item p{margin:.2rem 0 .3rem;font-size:.88rem;line-height:1.6}
.om-thumbs{display:flex;gap:.35rem;flex-wrap:wrap}
.om-thumbs button{border:1px solid var(--line,#ddd);padding:0;background:#fff;border-radius:6px;overflow:hidden;cursor:zoom-in;width:92px;height:68px}
.om-thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.om-hint{font-size:.9rem;color:var(--fg-muted,#666);line-height:1.7}
.om-hint ol{margin:.3rem 0 .2rem 1.2rem;padding:0}
#omLb{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;flex-direction:column;padding:2.5rem 1rem 1rem}
#omLb.open{display:flex}
#omLb img{max-width:min(1100px,96vw);max-height:76vh;object-fit:contain;background:#fff;border-radius:6px}
#omLb .cap{color:#f3f3f3;max-width:min(1000px,94vw);font-size:.9rem;line-height:1.6;margin-top:.6rem;text-align:center}
#omLb .cap a{color:#ffd27a}
#omLb .x,#omLb .nav{position:absolute;background:rgba(255,255,255,.15);color:#fff;border:0;font-size:1.4rem;border-radius:50%;width:42px;height:42px;cursor:pointer}
#omLb .x{top:12px;right:14px}
#omLb .prev{left:12px;top:50%}#omLb .next{right:12px;top:50%}
.om-text table td:first-child{white-space:nowrap;font-weight:700;vertical-align:top}
.om-text ul{margin:0;padding-left:1.1rem}
.om-text li{font-size:.88rem}
</style>'''

JS = r'''<script>
(function(){
const D = OM_DATA, S = {view:'ext', cat:'all', dis:'', org:null};
const box = document.getElementById('omBox'), panel = document.getElementById('omPanel');
const svgs = {ext: document.getElementById('omExt'), int: document.getElementById('omInt')};
const ORDER = {ext:[], int:[]};
Object.keys(D.org).forEach(k => { const v = D.org[k].v; if (ORDER[v]) ORDER[v].push(k); });
const NUM = {}; ['ext','int'].forEach(v => ORDER[v].forEach((k,i) => NUM[k] = i+1));
const catOrder = Object.keys(D.cats);
const pass = l => (S.cat==='all' || D.dis[l.d].cat===S.cat) && (!S.dis || l.d===S.dis);
const lesAt = o => D.L.filter(l => l.o===o && pass(l)).sort((a,b) => catOrder.indexOf(D.dis[a.d].cat)-catOrder.indexOf(D.dis[b.d].cat));
// 編號圓點
['ext','int'].forEach(v => {
  const g = svgs[v].querySelector('.om-badges');
  ORDER[v].forEach(k => {
    const [x,y] = D.badge[k];
    g.insertAdjacentHTML('beforeend', `<g class="om-badge" data-org="${k}"><circle cx="${x}" cy="${y}" r="9.5"/><text x="${x}" y="${y+.5}">${NUM[k]}</text></g>`);
  });
});
// 疾病按鈕
const dl = box.querySelector('#omDList');
dl.innerHTML = catOrder.map(c => `<div class="om-drow" data-cat-row="${c}" style="--c:${D.cats[c].c}"><span class="om-dcat">${D.cats[c].n}</span>` +
  Object.keys(D.dis).filter(k => D.dis[k].cat===c).map(k => `<button type="button" class="om-dchip" data-dis="${k}" title="${D.dis[k].p.replace(/<[^>]+>/g,'')}">${D.dis[k].n}</button>`).join('') + '</div>').join('');
const views = {}; box.querySelectorAll('.om-v').forEach(f => views[f.dataset.v] = f);
let LB = [], LBi = 0;
function item(l, showOrg){
  const d = D.dis[l.d], c = D.cats[d.cat];
  const th = l.i.map(im => { LB.push(im); return `<button type="button" data-lb="${LB.length-1}" title="${im.c.replace(/"/g,'&quot;')}"><img loading="lazy" src="${im.s}" alt=""></button>`; }).join('');
  const hd = showOrg
    ? `<button type="button" class="org om-orgh" data-go="${l.o}">${D.org[l.o].v==='sys'?'全':NUM[l.o]}｜${D.org[l.o].n}</button><span class="en">${D.org[l.o].en}</span>`
    : `<span class="cat">${c.n}</span><a href="${d.url}">${d.n}</a><span class="en">${d.en}</span><span class="host">${d.host}</span><span class="pa">病原：${d.p}</span>`;
  return `<div class="om-item" style="--c:${c.c}"><div class="om-ih">${hd}</div><p>${l.t}</p>${th?`<div class="om-thumbs">${th}</div>`:''}</div>`;
}
function render(){
  LB = [];
  // 圖
  ['ext','int'].forEach(v => {
    views[v].style.display = (S.dis || S.view===v) ? '' : 'none';
    svgs[v].querySelectorAll('[data-org]').forEach(el => {
      const o = el.dataset.org, n = lesAt(o).length;
      el.classList.toggle('dim', el.classList.contains('om-org') && n===0);
      el.classList.toggle('zero', n===0);
      el.classList.toggle('hit', !!S.dis && n>0);
      el.classList.toggle('on', S.org===o);
    });
  });
  box.querySelectorAll('.om-tab').forEach(b => {
    b.classList.toggle('on', b.dataset.v===S.view);
    const n = ORDER[b.dataset.v].filter(o => lesAt(o).length).length;
    b.querySelector('small').textContent = `${n} 處`;
  });
  box.querySelectorAll('.om-chip[data-cat]').forEach(b => b.classList.toggle('on', b.dataset.cat===S.cat));
  box.classList.toggle('om-both', !!S.dis);
  box.querySelectorAll('.om-dchip').forEach(b => b.classList.toggle('on', b.dataset.dis===S.dis));
  box.querySelectorAll('.om-drow').forEach(r => r.style.display = (S.cat==='all' || r.dataset.catRow===S.cat) ? '' : 'none');
  // 圖例
  const leg = box.querySelector('.om-leg');
  const legOrgs = S.dis ? ORDER.ext.concat(ORDER.int, ['sys']).filter(o => lesAt(o).length) : ORDER[S.view].concat(['sys']);
  leg.innerHTML = legOrgs.map(o => {
    const n = lesAt(o).length;
    return `<button type="button" class="om-li${S.org===o?' on':''}${n?'':' zero'}" data-go="${o}"><b>${o==='sys'?'全':NUM[o]}</b>${S.dis&&o!=='sys'?`<em>${D.org[o].v==='ext'?'外':'內'}</em>`:''}${D.org[o].n}<span class="c">${n}</span></button>`;
  }).join('');
  // 面板
  let h = '';
  if (S.org) {
    const ls = lesAt(S.org), o = D.org[S.org];
    h = `<div class="om-ph"><h4>${o.n}</h4><span class="en">${o.en}</span><span class="n">${ls.length} 個病${S.dis||S.cat!=='all'?'（已篩選）':''}</span></div>`;
    h += ls.length ? ls.map(l => item(l,false)).join('') : '<p class="om-hint">目前的篩選條件下，這個部位沒有講義列出的病變。</p>';
  } else if (S.dis) {
    const d = D.dis[S.dis], ls = D.L.filter(l => l.d===S.dis);
    const ord = Object.keys(D.org);
    ls.sort((a,b) => ord.indexOf(a.o)-ord.indexOf(b.o));
    h = `<div class="om-ph"><h4><a href="${d.url}" style="color:inherit">${d.n}</a></h4><span class="en">${d.en}</span><span class="host" style="font-size:.74rem;border:1px solid var(--line,#ccc);border-radius:999px;padding:0 6px">${d.host}</span><span class="n">${ls.length} 個部位（圖上發亮）</span><div class="pa">病原：${d.p}</div></div>`;
    h += ls.map(l => item(l,true)).join('');
  } else {
    h = `<div class="om-ph"><h4>怎麼用</h4></div><div class="om-hint"><ol>
      <li>點雞身上的<b>部位</b>或下方編號，右邊列出這個部位會出現病變的所有期末疾病，附講義的肉眼病變與組織切片照片（點照片放大）。</li>
      <li>上方切換<b>外觀／內臟</b>；「全」是沒有固定部位的全身性表現。</li>
      <li>反過來查：點上方的<b>疾病名稱</b>，外觀與內臟兩張圖並排，受影響的部位會發亮，右邊依部位列出病變；再點一次或按「清除選擇」取消。</li>
      <li>用<b>類別</b>只看病毒、細菌、原蟲……</li>
      <li>病名可以點進該病的完整筆記。</li></ol>
      <p>鴨、鵝的病（DVH、DVE、小病毒、HNEG、TMUV、傳染性漿膜炎）一樣標在這隻雞的對應器官上，看病名旁的宿主標籤。</p></div>`;
  }
  panel.innerHTML = h;
}
box.addEventListener('click', e => {
  const t = e.target.closest('[data-org],[data-go],[data-v],[data-cat],[data-dis],[data-lb],#omReset');
  if (!t) return;
  if (t.dataset.lb !== undefined) { openLb(+t.dataset.lb); return; }
  if (t.id==='omReset') { S.cat='all'; S.dis=''; S.org=null; render(); return; }
  if (t.dataset.dis) { S.dis = S.dis===t.dataset.dis ? '' : t.dataset.dis; S.org = null; render(); return; }
  if (t.dataset.v) { S.view=t.dataset.v; S.dis=''; render(); return; }
  if (t.dataset.cat) { S.cat=t.dataset.cat; render(); return; }
  const o = t.dataset.org || t.dataset.go;
  if (o) {
    if (D.org[o].v!=='sys' && D.org[o].v!==S.view) S.view = D.org[o].v;
    S.org = S.org===o && !t.dataset.go ? null : o; render();
    if (window.innerWidth<=980) panel.scrollIntoView({behavior:'smooth', block:'start'});
  }
});
// 燈箱
const lb = document.getElementById('omLb');
function openLb(i){ LBi=i; const im=LB[i]; let el=lb.querySelector('img'); if(!el){ el=document.createElement('img'); el.alt=''; lb.insertBefore(el, lb.querySelector('.cap')); } el.src=im.s; lb.querySelector('.cap').innerHTML = im.c + ` <a href="${im.w}">（原筆記）</a>`; lb.classList.add('open'); }
function closeLb(){ lb.classList.remove('open'); }
lb.addEventListener('click', e => {
  if (e.target.classList.contains('prev')) openLb((LBi-1+LB.length)%LB.length);
  else if (e.target.classList.contains('next')) openLb((LBi+1)%LB.length);
  else if (e.target===lb || e.target.classList.contains('x')) closeLb();
});
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key==='Escape') closeLb(); else if (e.key==='ArrowLeft') openLb((LBi-1+LB.length)%LB.length); else if (e.key==='ArrowRight') openLb((LBi+1)%LB.length);
});
// 縮放
const zr = box.querySelector('.om-zoom input'), zo = box.querySelector('.om-zoom output');
function setZ(v){ v = Math.max(50, Math.min(150, Math.round(v/5)*5)); zr.value = v; zo.textContent = v + '%'; box.style.setProperty('--om-z', v/100); try{ localStorage.setItem('om-zoom', v); }catch(e){} }
zr.addEventListener('input', () => setZ(+zr.value));
box.querySelectorAll('.om-zoom button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); setZ(+zr.value + 10*(+b.dataset.z)); }));
box.querySelector('.om-fig').addEventListener('wheel', e => { if (!(e.ctrlKey||e.metaKey)) return; e.preventDefault(); setZ(+zr.value + (e.deltaY<0?5:-5)); }, {passive:false});
setZ(+(localStorage.getItem('om-zoom') || 100));
render();
})();
</script>'''


def text_table():
    rows = []
    for o, (zh, en, v) in ORG.items():
        ls = [x for x in L if x[0] == o]
        lis = ''.join(f'<li><a href="{DIS[d][4]}#section-{DIS[d][5]}">{DIS[d][0]}</a>（{PATHO[d]}）：{t}</li>' for _, d, t, _ in ls)
        rows.append(f'<tr><td>{zh}<br><span style="font-weight:400;font-size:.8em;color:var(--fg-muted)">{en}</span></td><td><ul>{lis}</ul></td></tr>')
    return ''.join(rows)


chips = '<button type="button" class="om-chip" data-cat="all">全部</button>' + ''.join(
    f'<button type="button" class="om-chip" data-cat="{k}" style="--c:{c}"><i></i>{n}</button>' for k, (n, c) in CATS.items())
n_img = len({i['s'] for x in data['L'] for i in x['i']})

n_ext = sum(1 for v in ORG.values() if v[2] == 'ext'); n_int = sum(1 for v in ORG.values() if v[2] == 'int')
FOOT = '      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>\n'
MAP = f"""
    <div class="section" id="section-map">
      <div class="section-head"><div class="section-num">1</div><h2>器官病變地圖：點雞的部位，看哪些病、什麼病變</h2></div>
      <p class="section-desc">期末範圍 {len(DIS)} 個疾病、{len(L)} 筆病變，依「外觀 {n_ext} 處＋內臟 {n_int} 處＋全身性」標在雞身上；{n_img} 張講義的肉眼病變與組織切片照片可以直接放大看。</p>
{CSS}
      <div class="om" id="omBox">
        <div class="om-bar"><span class="om-lab">類別</span>{chips}</div>
        <div class="om-dbox"><div class="om-dhead"><span class="om-lab">點疾病 → 亮出受影響的部位</span><button type="button" class="om-chip" id="omReset">清除選擇</button></div><div id="omDList"></div></div>
        <div class="om-grid">
          <div class="om-fig">
            <div class="om-tabs"><button type="button" class="om-tab" data-v="ext">外觀 External<small></small></button><button type="button" class="om-tab" data-v="int">內臟 Internal<small></small></button><div class="om-zoom" title="縮放雞的大小（Ctrl／⌘＋滾輪也可以）"><span>縮放</span><button type="button" data-z="-1" aria-label="縮小">－</button><input type="range" min="50" max="150" step="5" value="100" aria-label="縮放比例"><button type="button" data-z="1" aria-label="放大">＋</button><output>100%</output></div></div>
            <div class="om-views"><figure class="om-v" data-v="ext"><figcaption>外觀</figcaption>{EXT}</figure><figure class="om-v" data-v="int"><figcaption>內臟</figcaption>{INT}</figure></div>
            <div class="om-leg"></div>
          </div>
          <aside class="om-panel" id="omPanel"></aside>
        </div>
      </div>
      <div id="omLb"><button type="button" class="x" aria-label="關閉">×</button><button type="button" class="nav prev" aria-label="上一張">‹</button><button type="button" class="nav next" aria-label="下一張">›</button><div class="cap"></div></div>
      <div class="alert alert-info"><div class="alert-label">補充</div><p>雞的解剖圖是示意圖（左側觀、器官位置簡化），不是比例正確的解剖圖。病變文字整理自<a href="期末統整.html#section-master">期末統整一頁總表</a>與各週筆記，照片都是講義截圖（各張圖說與來源見原筆記）。鴨鵝的病標在雞的對應器官上。</p></div>
<script>const OM_DATA = {json.dumps(data, ensure_ascii=False)};</script>
{JS}
{FOOT}    </div>
"""
TEXT = f"""
    <div class="section" id="section-text">
      <div class="section-head"><div class="section-num">2</div><h2>文字版：依部位列出全部病變</h2></div>
      <p class="section-desc">跟上面的地圖同一份資料，方便列印、搜尋與快速瀏覽；病名可以點進原筆記。</p>
      <div class="table-wrap om-text"><table><thead><tr><th>部位</th><th>疾病與病變</th></tr></thead><tbody>{text_table()}</tbody></table></div>
{FOOT}    </div>
"""

# ── 獨立頁面：版頭、側欄腳本沿用 期末統整.html ──
OUT = os.path.join(SITE, '器官病變地圖.html')
tpl = open(PAGE, encoding='utf-8').read()
head = tpl[:tpl.index('<style>/* 統整表格很寬')]
head = re.sub(r'<title>.*?</title>', '<title>禽病學：器官病變地圖 - yc._vetalk</title>', head, count=1)
head += '<style>@media (min-width:1040px){.pagewrap{max-width:none}.pagebody{max-width:none}}</style>\n</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('  </main>'):]
tail = re.sub(r'const SECTION_NAMES = \{.*?\};', "const SECTION_NAMES = {\n  map: '器官病變地圖',\n  text: '文字版對照表',\n};", tail, flags=re.S)
pagehead = """<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">禽病學</a><span class="sep">›</span><span class="current">器官病變地圖</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">🐔 器官病變地圖 Lesion Map</h1>
      <p class="page-subtitle">點雞的外觀或內臟部位，列出期末每個病在那裡造成什麼病變，附講義的肉眼與組織切片照片</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">禽病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期禽病學第 13–14、19–33 份講義筆記與講義照片；沒有講義以外的內容</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-20</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">跨筆記統整（互動圖）</div></div>
    </div>
  </div>
</section>
"""
toc = """<div class="pagewrap">
  <nav class="toc">
    <div class="section-label">本頁</div>
    <a class="active" onclick="showSection('map')" id="nav-map"><span class="nav-icon">🐔</span> 器官病變地圖</a>
    <a onclick="showSection('text')" id="nav-text"><span class="nav-icon">📄</span> 文字版對照表</a>
    <div class="section-label" style="margin-top:8px;">相關頁面</div>
    <a href="期末統整.html#section-master"><span class="nav-icon">📋</span> 期末統整：一頁總表</a>
    <a href="期末統整.html#section-lookup"><span class="nav-icon">🔎</span> 期末統整：症狀反查</a>
  </nav>

  <main class="pagebody" id="mainContent">
"""
open(OUT, 'w', encoding='utf-8').write(head + body_head + pagehead + toc + MAP + TEXT + '\n' + tail)

# ── 期末統整：拿掉先前嵌入的整節，改成「怎麼用這頁」裡的連結 ──
s = open(PAGE, encoding='utf-8').read()
if '<!-- ORGAN_MAP_START -->' in s:
    a = s.index('<!-- ORGAN_MAP_START -->'); b = s.index('<!-- ORGAN_MAP_END -->') + len('<!-- ORGAN_MAP_END -->\n')
    s = s[:a] + s[b:].lstrip('\n')
s = re.sub(r"\n    <a onclick=\"showSection\('organmap'\)\" id=\"nav-organmap\">.*?</a>", '', s)
s = s.replace("  organmap: '器官病變地圖',\n", '')
s = s.replace('<a href="#section-organmap">器官病變地圖</a>', '<a href="器官病變地圖.html">器官病變地圖</a>（獨立頁）')
n = [0]
def renum(m):
    n[0] += 1; return f'<div class="section-num">{n[0]}</div>'
s = re.sub(r'<div class="section-num">\d+</div>', renum, s)
assert 'section-organmap' not in s and 'OM_DATA' not in s
open(PAGE, 'w', encoding='utf-8').write(s)
print('器官病變地圖.html：疾病', len(DIS), '部位', len(ORG), '病變', len(L), '圖片', n_img, '；期末統整章節數', n[0])
