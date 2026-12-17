#!/usr/bin/env python3
"""從上群AH的稀釋計算頁產生獨立單檔版：稀釋計算器/index.html
用法：python3 讀書筆記/scripts/build_dilution_calculator.py
- 內嵌 上群AH/assets/ah.css（保留原本排版與顏色），不載入任何外部檔案
- 拿掉頂部導覽、麵包屑、深色切換與站內腳本
- 藥物只保留 KEEP_DRUGS
"""
import re, pathlib

# ---- 上方分頁版（一般藥物｜心臟/一般藥物 CRI｜急救｜劑量概念｜稀釋表；算法說明放在一般藥物最下方） ----
def tabify(s):
    # 0. 拿掉左側目錄
    s = re.sub(r'\s*<nav class="toc">.*?</nav>', '', s, count=1, flags=re.S)
    # 1. 頁首說明移出
    m = re.search(r'\s*<p class="page-subtitle">(.*?)</p>', s, re.S); sub = m.group(1); s = s[:m.start()] + s[m.end():]
    # 2. 取出算法節內容（section-head 之後），刪掉整節
    a = s.index('<div class="section" id="section-rule">'); b = s.index('<div class="section" id="section-calculator">')
    rule = s[a:b]
    h = rule.index('</h2></div>') + len('</h2></div>')
    inner = rule[h:rule.rstrip().rindex('</div>')]
    s = s[:a] + s[b:]
    # 3. 一般藥物：上方放說明、最下方放算法
    c = s.index('<div class="section" id="section-calculator">')
    h = s.index('</h2></div>', c) + len('</h2></div>')
    s = s[:h] + '\n      <p class="calc-intro">' + sub + '</p>' + s[h:]
    e = s.index('<div class="section" id="section-cri">')
    end = s.rindex('</div>', c, e)
    s = s[:end] + '  <div class="rule-block"><h3>算法說明</h3>' + inner + '</div>\n    ' + s[end:]
    # 4. 分頁列
    tabs = [('calculator', '一般藥物'), ('cri', '心臟/一般藥物 CRI'), ('er', '急救'), ('ref', '劑量概念'), ('drugs', '稀釋表')]
    bar = '\n<nav class="tabbar"><div class="tabbar__in">' + ''.join(f'<a class="tab' + (' tab-er' if k == 'er' else '') + f'" data-tab="{k}" href="#tab-{k}">{n}</a>' for k, n in tabs) + '</div></nav>\n'
    i = s.index('</section>', s.index('<section class="pagehead">')) + len('</section>')
    s = s[:i] + bar + s[i:]
    css = '''
/* ===== 上方分頁版 ===== */
.pagehead__inner { max-width: 1180px !important; padding-bottom: 1.6rem !important; }
.tabbar { position: sticky; top: 0; z-index: 20; background: var(--bg-soft); border-bottom: 1px solid var(--line); }
.tabbar__in { max-width: 1180px; margin: 0 auto; padding: 0 var(--sp-5); display: flex; gap: .25rem; overflow-x: auto; }
.tabbar .tab { padding: .85rem 1.1rem .75rem; font-size: .95rem; color: var(--fg-muted); text-decoration: none; border-bottom: 2px solid transparent; white-space: nowrap; }
.tabbar .tab:first-child { margin-left: -1.1rem; }
.tabbar .tab:hover { color: var(--accent-deep); }
@media (max-width: 720px) { .tabbar .tab { padding: .8rem .7rem .7rem; font-size: .9rem; } .tabbar .tab:first-child { margin-left: -.7rem; } }
.tabbar .tab.on { color: var(--accent-deep); font-weight: 700; border-bottom-color: var(--accent); }
.tabbar .tab-er, .tabbar .tab-er.on { color: var(--rust-700); }
.tabbar .tab-er.on { border-bottom-color: var(--rust-700); }
.pagewrap { display: block !important; max-width: 1180px; padding-top: 1.6rem; }
.pagebody { max-width: none !important; }
.pagebody > .section { display: none; margin-top: 0; }
.pagebody > .section.on { display: block; }
.pagebody > .section > .section-head { display: none; }
.calc-intro { margin: 0 0 1rem; color: var(--fg-muted); font-size: .95rem; }
.rule-block { margin-top: 2.4rem; padding-top: 1.4rem; border-top: 1px solid var(--line); }
.rule-block h3 { margin: 0 0 1rem; font-size: 1.1rem; color: var(--accent-deep); }
'''
    s = s.replace('</style>', css + '</style>', 1)
    js = '''<script>
(function () {
  const tabs = [...document.querySelectorAll('.tabbar .tab')];
  function go(k) {
    tabs.forEach(t => t.classList.toggle('on', t.dataset.tab === k));
    document.querySelectorAll('.pagebody > .section').forEach(s => s.classList.toggle('on', s.id === 'section-' + k));
  }
  tabs.forEach(t => t.addEventListener('click', e => { e.preventDefault(); go(t.dataset.tab); history.replaceState(null, '', '#tab-' + t.dataset.tab); window.scrollTo(0, 0); }));
  const h = location.hash.replace('#tab-', '');
  go(tabs.some(t => t.dataset.tab === h) ? h : 'calculator');
})();
</script>
'''
    return s.replace('</body>', js + '</body>', 1)


ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "上群AH/技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html"
CSS = ROOT / "上群AH/assets/ah.css"
OUT = ROOT / "稀釋計算器/index.html"
KEEP_DRUGS = ["Acetylcysteine", "Pantoprazole", "Meropenem", "自訂"]  # 一般藥物下拉選單；CRI 與急救不篩選
KEEP_TABLE_ROWS = ["Acetylcysteine", "Pantoprazole", "Meropenem"]
TITLE = "上群藥物劑量計算機"
SUBTITLE = "針筒幫浦稀釋給藥用。延長管要先用藥液填滿（約 1.5 mL，不會進到病患），所以要多配；預留 2 mL 保守估計。"
EXTRA_CSS = """
:root { --measure: 92ch; }
.pagewrap { --max: 1360px; padding-top: 2.2rem; }
html { font-size: 92%; }
.pagehead__inner { padding: 1.5rem var(--sp-5) 1.2rem; }
.frac { max-width: 470px !important; }
.sq-brand { display: flex; align-items: center; gap: 1.1rem; }
.pagehead .sq-logo { display: block; height: 54px !important; width: auto !important; max-width: none !important; margin: 0; border: 0 !important; background: none !important; }
.sq-brand .page-eyebrow { margin-bottom: .25rem; }
.page-eyebrow { margin: 0 0 .55rem; font-size: .72rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--accent-mid); }
.page-title { font-size: clamp(1.45rem, 1.15rem + .8vw, 1.85rem); font-weight: 650; letter-spacing: .04em; line-height: 1.3; }
.page-subtitle { margin-top: .7rem; max-width: 62ch; font-size: .95rem; line-height: 1.7; }
.section-head h2 { font-size: 1.22rem; letter-spacing: .02em; }
.section-num { font-size: .95rem; }
"""

s = SRC.read_text()
css = CSS.read_text()

def cut(text, start, end, repl=""):
    i = text.index(start); j = text.index(end, i) + len(end)
    return text[:i] + repl + text[j:]

# 1. 樣式：外部連結 → 內嵌；內容區加寬
s = re.sub(r'<link rel="stylesheet" href="\.\./assets/nav\.css[^"]*">\n', "", s)
s = re.sub(r'<link rel="stylesheet" href="\.\./assets/ah\.css[^"]*">',
           "<style>\n" + css + "\n/* 獨立版：內容區加寬、標題縮小 */\n" + EXTRA_CSS + "\n</style>", s)
# 2. 標題
s = re.sub(r"<title>.*?</title>", "<title>" + TITLE + "</title>", s)
import base64
LOGO = ROOT / "上群AH/assets/logo.svg"
svg = LOGO.read_text()
# 只留左邊的狗貓圖案：刪掉右邊文字那一組（Group_9805），viewBox 改成圖案範圍
a = svg.index('<g id="Group_9805"'); z = svg.index('<g id="Group_9807"')
svg = svg[:a] + svg[z:]
svg = re.sub(r'width="430.18" height="95.777" viewBox="0 0 430.18 95.777"', 'width="144.872" height="95.777" viewBox="0 0 144.872 95.777"', svg, count=1)
logo_uri = "data:image/svg+xml;base64," + base64.b64encode(svg.encode()).decode()
s = re.sub(r'<h1 class="page-title">.*?</h1>', '<div class="sq-brand"><img class="sq-logo" src="' + logo_uri + '" alt="上群動物醫院"><div><p class="page-eyebrow">Dose Calculator</p>\n      <h1 class="page-title">' + TITLE + '</h1></div></div>', s)
s = re.sub(r'<p class="page-subtitle">.*?</p>', '<p class="page-subtitle">' + SUBTITLE + '</p>', s)
# 3. 拿掉頂部導覽與麵包屑
s = cut(s, "<header>", "</header>\n")
s = s.replace('<div class="nav-panel" id="navPanel"></div>\n', "")
s = cut(s, '    <div class="breadcrumb">', "    </div>\n")
# 4. 藥物清單只留指定的
m = re.search(r"const DRUGS = \[\n(.*?)\n\];", s, re.S)
lines = [l for l in m.group(1).split("\n") if any("name: '" + d in l for d in KEEP_DRUGS)]
lines = [l.rstrip(",") for l in lines]
s = s[:m.start(1)] + ",\n".join(lines) + s[m.end(1):]
# 5. 稀釋表只留指定的列；來源只留相關的
def keep_row(mm):
    row = mm.group(0)
    return row if any("<td>" + d in row for d in KEEP_TABLE_ROWS) else ""
tb = re.search(r"<tbody>(.*?)</tbody>", s[s.index('id="section-drugs"'):], re.S)
i0 = s.index('id="section-drugs"') + tb.start(1); i1 = s.index('id="section-drugs"') + tb.end(1)
s = s[:i0] + re.sub(r"\s*<tr>.*?</tr>", lambda mm: keep_row(mm), s[i0:i1], flags=re.S) + "\n        " + s[i1:]
s = re.sub(r"(?:Meropenem 配法與劑量依院內規範。)?來源：.*?未查到 Plumb's 原文。",
           "Meropenem 配法與劑量依院內規範。來源：Acetylcysteine — VetSafeCare 藥物說明；Pantoprazole — MSD Veterinary Manual 抗潰瘍藥表、PetPlace。未查到 Plumb's 原文。", s, flags=re.S)
s = s.replace("標「待確認」的藥，請把院內實際配法給我，我再補上。", "請依院內實際配法與主治獸醫師指示。")
s = s.replace("（同一種藥不同廠牌濃度可能不同，例如 Enrofloxacin 有 2.27% 與 5%）", "（同一種藥不同廠牌濃度可能不同）")
# 6. 腳本：拿掉深色切換、站內導覽
s = cut(s, "function toggleTheme() {", "})();\n")
s = re.sub(r'<script src="\.\./assets/[^"]+"></script>\n', "", s)
s = re.sub(r"<script>\s*initSiteNav\('siteNav', 'navPanel'\);\s*</script>\n", "", s)
s = s.replace('<body class="ah">', '<body class="ah" style="--nav-h:0px;">')

# 來源頁（上群AH）已經是分頁版，這裡不再轉換
assert "../" not in s, "還有站內相對連結"
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(s)
print("寫入", OUT.relative_to(ROOT), len(s), "字元")
