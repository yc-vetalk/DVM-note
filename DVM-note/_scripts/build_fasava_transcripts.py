#!/usr/bin/env python3
"""把 FASAVA 錄音的 mlx-whisper 逐字稿（[H:MM:SS] 一行一句）做成好讀的「逐字稿閱讀版」HTML。
設定檔在 DVM-note/_scripts/fasava_transcripts/*.json：章節（起始時間、標題、對應筆記節、講義頁碼、中文提要）、
發言人切換時間、辨識錯誤校正表（正規式 → 正確寫法；第三欄 "guess" 表示推測）。
輸出放在 repo 的 研討會講義/FASAVA2026/逐字稿/，檔名「<設定檔名>_逐字稿閱讀版.html」（開頭是 日期_廳_節），
會進 git、上公開網站；錄音不上傳，經由 ../場次/（symlink）連到 repo 外的檔案，只有本機能播。
之後跑 build_fasava_files.py，課表與筆記頁就會列出它。
用法：python3 DVM-note/_scripts/build_fasava_transcripts.py [設定檔 …]（不給就全部重建）"""
import glob, html, json, os, re, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(os.path.dirname(REPO), '2026 Fasava')
OUT_DIR = os.path.join(REPO, '研討會講義', 'FASAVA2026', '逐字稿')


def secs(t):
    h, m, s = (int(x) for x in t.split(':'))
    return h * 3600 + m * 60 + s


def hms(n):
    return f'{n // 3600}:{n // 60 % 60:02d}:{n % 60:02d}'


def esc(s):
    return html.escape(s, quote=True)


def url(p):
    return '/'.join(urllib.parse.quote(x) for x in p.split('/'))


def load_segments(path):
    out = []
    for line in open(path, encoding='utf-8'):
        m = re.match(r'^\[(\d+:\d\d:\d\d)\]\s*(.*)$', line.rstrip('\n'))
        if m and m.group(2).strip():
            out.append([secs(m.group(1)), m.group(2).strip()])
    return out


class Fixer:
    """一次比對所有校正規則；替換過的字用 <u class="fix"> 標出原文，並統計次數。"""
    def __init__(self, fixes):
        self.rules = fixes
        self.rx = re.compile('|'.join(f'({p})' for p, *_ in fixes))
        self.count = [0] * len(fixes)

    def __call__(self, text):
        out, last = [], 0
        for m in self.rx.finditer(text):
            i = self._outer(m)
            rule = self.rules[i]
            self.count[i] += 1
            out.append(esc(text[last:m.start()]))
            cls = 'fix guess' if len(rule) > 2 and rule[2] == 'guess' else 'fix'
            tip = ('推測；' if 'guess' in cls else '') + '辨識原文：' + m.group(0)
            out.append(f'<u class="{cls}" title="{esc(tip)}">{esc(rule[1])}</u>')
            last = m.end()
        out.append(esc(text[last:]))
        return ''.join(out)

    def _outer(self, m):
        if not hasattr(self, '_starts'):
            # 每條規則在整串正規式裡對應的外層群組編號
            self._starts, g = [], 1
            for p, *_ in self.rules:
                self._starts.append(g)
                g += 1 + re.compile(p).groups
        for i, g in enumerate(self._starts):
            if m.group(g) is not None:
                return i
        raise ValueError(m.group(0))


def build(spec_path):
    spec = json.load(open(spec_path, encoding='utf-8'))
    folder = os.path.join(SRC, spec['folder'])
    segs = load_segments(os.path.join(folder, spec['transcript']))
    fixer = Fixer(spec['fixes'])
    up = '../../../'   # 研討會講義/FASAVA2026/逐字稿/ → repo 根目錄
    note = up + url(spec['note'])
    chapters = [[secs(c[0])] + c[1:] for c in spec['chapters']]
    speakers = [[secs(t), who] for t, who in spec.get('speakers', [])]

    def who_at(t):
        w = None
        for st, name in speakers:
            if st <= t:
                w = name
        return w

    def pdf_links(pages):
        out = []
        for key, a, b in pages:
            f, label = spec['pdfs'][key]
            short = label.split('：')[0]
            out.append(f'<a class="pdf-link" href="../{url(f)}#page={a}" data-label="{esc(short)} p.{a}" target="_blank" rel="noopener">'
                       f'{esc(short)} p.{a}' + (f'–{b}' if b != a else '') + '</a>')
        return '、'.join(out)

    body, toc = [], []
    for ci, ch in enumerate(chapters):
        start, title, sec, pages, zh = ch
        end = chapters[ci + 1][0] if ci + 1 < len(chapters) else 10 ** 9
        part = [s for s in segs if start <= s[0] < end]
        if not part:
            continue
        cid = f'ch-{ci + 1}'
        toc.append(f'<a href="#{cid}" data-ch="{cid}"><span class="toc-t">{hms(start)}</span>{esc(title)}</a>')
        meta = [f'<button type="button" class="tx-t" data-t="{start}">▶ {hms(start)}</button>']
        if pages:
            meta.append(pdf_links(pages))
        meta.append(f'<a href="{note}#section-{sec}">筆記這一節 ↗</a>')
        body.append(f'<section class="tx-ch" id="{cid}"><div class="tx-head"><span class="tx-num">{ci + 1}</span><h2>{esc(title)}</h2></div>'
                    f'<p class="tx-meta">{"｜".join(meta)}</p>'
                    f'<div class="tx-zh"><b>中文提要</b>{esc(zh)}</div>')
        # 併成段落：遇到換人說話一定斷；累積夠長且上一句有句點才斷，太長就硬斷
        # 中文逐字稿（"lang": "zh"）沒有標點，只看長度；句與句之間用全形空格隔開
        zh_mode = spec.get('lang') == 'zh'
        soft, hard = (200, 320) if zh_mode else (420, 900)
        paras, cur, cur_who = [], [], None
        for t, text in part:
            w = who_at(t)
            n = sum(len(x[1]) for x in cur)
            if cur and (w != cur_who or (n > soft and (zh_mode or re.search(r'[.?!]["”]?$', cur[-1][1]))) or n > hard):
                paras.append((cur_who, cur)); cur = []
            if not cur:
                cur_who = w
            cur.append([t, text])
        if cur:
            paras.append((cur_who, cur))
        prev = None
        for w, p in paras:
            label = f'<span class="tx-sp tx-sp--{"host" if w == "主持人" else "q" if w and w.startswith("提問") else "spk"}">{esc(w)}</span>' if w and (w != prev or w != '講者') else ''
            prev = w
            spans = ('　' if zh_mode else ' ').join(f'<span class="seg" data-t="{t}">{fixer(x)}</span>' for t, x in p)
            body.append(f'<p class="tx-p" id="t{p[0][0]}"><button type="button" class="tx-t" data-t="{p[0][0]}">{hms(p[0][0])}</button>{label}{spans}</p>')
        body.append('</section>')

    fixes = sorted(((c, r) for c, r in zip(fixer.count, spec['fixes']) if c), key=lambda x: -x[0])
    def shown(p):   # 把規則的正規式寫法還原成可讀的原文
        return re.sub(r'\\[bs]\+?', ' ', p).replace('\\', '').strip()
    fix_rows = ''.join(
        f'<tr><td>{esc(shown(r[0]))}</td><td>{esc(r[1])}{"（推測）" if len(r) > 2 else ""}</td><td>{c}</td></tr>'
        for c, r in fixes)
    total = sum(c for c, _ in fixes)

    audio = '../場次/' + url(spec['folder'] + '/' + spec['audio'])
    page = TEMPLATE.format(
        title=esc(spec['title']), en=esc(spec['en']), speaker=esc(spec['speaker']), when=esc(spec['when']),
        note=note, fasava=up + '上群AH/FASAVA2026/index.html#' + spec['session'].split('|')[0],
        audio=audio, toc=''.join(toc), body='\n'.join(body), fix_rows=fix_rows, nfix=total, nrule=len(fixes),
        css=up + '上群AH/assets/pdf-panel.js', nseg=len(segs), dur=hms(segs[-1][0]) if segs else '0:00:00')
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, os.path.splitext(os.path.basename(spec_path))[0] + '_逐字稿閱讀版.html')
    open(out, 'w', encoding='utf-8').write(page)
    unused = [r[0] for c, r in zip(fixer.count, spec['fixes']) if not c]
    print(f'{spec["session"]}：{len(chapters)} 章、{len(segs)} 句、校正 {total} 處 → {out}')
    if unused:
        print('  沒有用到的校正規則：', unused)


TEMPLATE = '''<!DOCTYPE html>
<html lang="zh-TW" data-theme="light">
<head>
<script>try{{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t);}}catch(e){{}}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>逐字稿：{title} - yc._vetalk</title>
<style>
:root{{--bg:#fff;--bg-soft:#f8f5f2;--fg:#1a1816;--fg-muted:#55504b;--fg-faint:#756e68;--line:#e6e3df;--accent:#6b5645;--accent-deep:#3e322b;--accent-mid:#8f7562;--accent-tint:#ede6df;--now:#f5f5cf;--zh:#f8f5f2;--zh-line:#b9a595;--guess:#92610c;--host-bg:#e8eef4;--host-fg:#3f5468;--q-bg:#fbeae4;--q-fg:#9a3d22}}
/* 配色同上群AH（ah.css）：預設淺色，網站右上角切到深色（localStorage theme）時跟著變 */
[data-theme="dark"]{{--bg:#1e1e1e;--bg-soft:#262626;--fg:#e5e5e5;--fg-muted:#a8a8a8;--fg-faint:#8a8a8a;--line:#383838;--accent:#aeaeb2;--accent-deep:#f2f2f2;--accent-mid:#8e8e93;--accent-tint:#3a3a3c;--now:#4a4215;--zh:#262626;--zh-line:#636366;--guess:#e0a63c;--host-bg:#3a3a3c;--host-fg:#d1d1d6;--q-bg:#2e1a13;--q-fg:#ef8a6e}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:16px/1.75 "Inter","Noto Sans TC","PingFang TC","Microsoft JhengHei",-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased}}
a{{color:var(--accent)}}
.top{{padding:20px 16px 12px;border-bottom:1px solid var(--line);background:var(--bg-soft)}}
.top .crumb{{font-size:13px;color:var(--fg-faint)}}
.top h1{{margin:6px 0 2px;font-size:1.5rem;line-height:1.3;color:var(--accent-deep)}}
.top .en{{margin:0;font-size:14px;color:var(--fg-muted)}}
.top .meta{{margin:8px 0 0;font-size:13px;color:var(--fg-faint)}}
.top .go{{display:inline-block;margin-top:10px;padding:6px 14px;border-radius:999px;background:var(--accent);color:var(--bg);text-decoration:none;font-weight:700;font-size:14px}}
.top{{position:relative}}
.theme-btn{{position:absolute;top:16px;right:16px;width:36px;height:36px;border:1px solid var(--line);border-radius:8px;background:var(--bg);cursor:pointer;font-size:16px}}
.player{{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:8px 16px;background:var(--bg);border-bottom:1px solid var(--line)}}
.player audio{{flex:1 1 320px;min-width:0;height:36px}}
.noaudio{{flex:1 1 320px;font-size:13px;color:var(--fg-muted)}}
.player.off audio,.player.off label{{display:none}}
.player label,.player select{{font-size:13px;color:var(--fg-muted)}}
.player select{{font:inherit;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:2px 4px}}
.wrap{{display:grid;grid-template-columns:230px minmax(0,1fr);gap:28px;max-width:1180px;margin:0 auto;padding:16px}}
nav.toc{{position:sticky;top:64px;align-self:start;max-height:calc(100vh - 80px);overflow:auto;font-size:13.5px}}
nav.toc a{{display:block;padding:5px 8px;border-left:2px solid var(--line);color:var(--fg-muted);text-decoration:none;line-height:1.4}}
nav.toc a.on{{border-left-color:var(--accent);color:var(--accent-deep);font-weight:700;background:var(--accent-tint)}}
.toc-t{{display:block;font-size:11px;color:var(--fg-faint);font-variant-numeric:tabular-nums}}
main{{min-width:0;max-width:760px}}
.legend{{margin:0 0 18px;padding:10px 14px;border:1px solid var(--line);border-radius:8px;font-size:13.5px;color:var(--fg-muted)}}
.legend summary{{cursor:pointer;font-weight:700;color:var(--fg)}}
.legend table{{width:100%;border-collapse:collapse;margin-top:8px;font-size:13px}}
.legend td,.legend th{{border-bottom:1px solid var(--line);padding:3px 6px;text-align:left;vertical-align:top}}
.tx-ch{{scroll-margin-top:60px;margin:0 0 36px}}
.tx-head{{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding-bottom:6px}}
.tx-num{{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:6px;background:var(--accent-tint);color:var(--accent-deep);font-weight:700;font-size:14px}}
.tx-head h2{{margin:0;font-size:1.2rem;color:var(--accent-deep)}}
.tx-meta{{margin:8px 0;font-size:13px;color:var(--fg-faint)}}
.tx-zh{{margin:0 0 14px;padding:10px 14px;border-left:3px solid var(--zh-line);background:var(--zh);font-size:14.5px;line-height:1.7}}
.tx-zh b{{display:block;font-size:12px;color:var(--fg-faint);letter-spacing:.05em}}
.tx-p{{margin:0 0 14px;scroll-margin-top:70px}}
.tx-t{{font:12px/1.4 ui-monospace,Menlo,monospace;color:var(--fg-faint);background:none;border:1px solid var(--line);border-radius:4px;padding:0 5px;margin-right:6px;cursor:pointer;vertical-align:1px}}
.tx-t:hover{{color:var(--accent-deep);border-color:var(--accent)}}
.tx-meta .tx-t{{margin:0}}
.tx-sp{{display:inline-block;margin-right:6px;padding:0 7px;border-radius:999px;font-size:12px;font-weight:700;line-height:1.7;vertical-align:1px}}
.tx-sp--spk{{background:var(--accent-tint);color:var(--accent-deep)}}
.tx-sp--host{{background:var(--host-bg);color:var(--host-fg)}}
.tx-sp--q{{background:var(--q-bg);color:var(--q-fg)}}
.seg{{cursor:pointer;border-radius:3px}}
.seg:hover{{background:var(--accent-tint)}}
.seg.now{{background:var(--now)}}
u.fix{{text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:3px}}
u.fix.guess{{text-decoration-style:dotted;text-decoration-color:var(--guess)}}
footer{{max-width:1180px;margin:0 auto;padding:16px;font-size:12.5px;color:var(--fg-faint);border-top:1px solid var(--line)}}
@media (max-width:860px){{.wrap{{grid-template-columns:1fr}}nav.toc{{position:static;max-height:none;display:flex;flex-wrap:wrap;gap:4px}}nav.toc a{{border:1px solid var(--line);border-radius:6px}}}}
</style>
</head>
<body>
<header class="top">
  <div class="crumb"><a href="{fasava}">FASAVA 2026 課表</a> › 逐字稿閱讀版</div>
  <h1>{title}</h1>
  <p class="en">{en}｜{speaker}</p>
  <p class="meta">{when}｜錄音約 {dur}｜mlx-whisper 自動轉錄，專有名詞已依講義校正（{nfix} 處）。錄音只放在本機，公開網站只有文字。</p>
  <a class="go" href="{note}">← 回到筆記頁</a>
  <button type="button" class="theme-btn" id="themeBtn" title="切換深色/淺色模式">🌙</button>
</header>
<div class="player">
  <audio id="au" controls preload="metadata" src="{audio}"></audio>
  <span id="noaudio" class="noaudio" hidden>錄音只放在本機，這裡只能讀文字；要邊聽邊看，請在自己的電腦用「開啟筆記網站.command」開啟。</span>
  <label>速度 <select id="rate"><option>0.8</option><option selected>1</option><option>1.25</option><option>1.5</option><option>1.75</option><option>2</option></select></label>
  <label><input type="checkbox" id="follow" checked> 跟著播放捲動</label>
</div>
<div class="wrap">
  <nav class="toc" aria-label="章節">{toc}</nav>
  <main>
    <details class="legend">
      <summary>怎麼讀這份逐字稿</summary>
      <p>點時間或任一句話，錄音就從那裡開始播；播放時正在講的那句會反白。每一章開頭的綠框是中文提要，「講義 p.N」會在右側開啟投影片，「筆記這一節」回到整理好的筆記。</p>
      <p><u class="fix">實線底線</u>是依講義或常用寫法校正過的辨識錯誤，<u class="fix guess">點狀底線</u>是推測（講義查不到），游標移上去可以看辨識原文。其餘文字保留自動轉錄原樣，口語重複、文法不通的地方沒有改寫。</p>
      <table><thead><tr><th>辨識原文（規則）</th><th>改成</th><th>次數</th></tr></thead><tbody>{fix_rows}</tbody></table>
    </details>
{body}
  </main>
</div>
<footer>逐字稿為講者演講內容的自動轉錄，僅供個人複習；未經講者同意請勿公開或轉傳。本頁不作為正式診斷依據。</footer>
<script>
(function () {{
  var au = document.getElementById('au'), follow = document.getElementById('follow');
  var segs = [].slice.call(document.querySelectorAll('.seg')), times = segs.map(function (s) {{ return +s.dataset.t; }});
  var cur = -1, html = document.documentElement, tb = document.getElementById('themeBtn');
  function themeIcon() {{ tb.textContent = html.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙'; }}
  themeIcon();
  tb.onclick = function () {{
    var t = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', t); themeIcon();
    try {{ localStorage.setItem('theme', t); }} catch (e) {{}}
  }};
  // 公開網站沒有錄音：載入失敗就收起播放器，改顯示說明
  function noAudio() {{ document.querySelector('.player').classList.add('off'); document.getElementById('noaudio').hidden = false; }}
  au.addEventListener('error', noAudio);
  if (au.error) noAudio();
  function seek(t, play) {{ if (au.error) return; au.currentTime = t; if (play) au.play(); }}
  document.addEventListener('click', function (e) {{
    var b = e.target.closest('.tx-t');
    if (b) {{ seek(+b.dataset.t, true); return; }}
    var s = e.target.closest('.seg');
    if (s && !String(window.getSelection())) seek(+s.dataset.t, true);
  }});
  document.getElementById('rate').onchange = function () {{ au.playbackRate = +this.value; }};
  au.addEventListener('timeupdate', function () {{
    var t = au.currentTime, lo = 0, hi = times.length - 1, i = -1;
    while (lo <= hi) {{ var m = (lo + hi) >> 1; if (times[m] <= t) {{ i = m; lo = m + 1; }} else hi = m - 1; }}
    if (i === cur) return;
    if (cur >= 0) segs[cur].classList.remove('now');
    cur = i;
    if (i >= 0) {{
      segs[i].classList.add('now');
      if (follow.checked && !au.paused) segs[i].scrollIntoView({{ block: 'center', behavior: 'smooth' }});
    }}
  }});
  // #t=秒數：從筆記頁「錄音 0:12」連過來時，捲到那一段並把播放位置設好
  function fromHash() {{
    var m = location.hash.match(/^#t=(\\d+)/); if (!m) return;
    var t = +m[1], k = 0;
    for (var j = 0; j < times.length; j++) {{ if (times[j] <= t) k = j; else break; }}
    if (segs[k]) {{ segs[k].scrollIntoView({{ block: 'center' }}); segs[k].classList.add('now'); cur = k; }}
    var set = function () {{ au.currentTime = t; }};
    if (au.readyState >= 1) set(); else au.addEventListener('loadedmetadata', set, {{ once: true }});
  }}
  fromHash(); window.addEventListener('hashchange', fromHash);
  // 目錄捲動高亮
  var links = {{}}; [].forEach.call(document.querySelectorAll('nav.toc a'), function (a) {{ links[a.dataset.ch] = a; }});
  var io = new IntersectionObserver(function (es) {{
    es.forEach(function (e) {{ if (e.isIntersecting) {{
      Object.keys(links).forEach(function (k) {{ links[k].classList.toggle('on', k === e.target.id); }});
    }} }});
  }}, {{ rootMargin: '-15% 0px -75% 0px' }});
  [].forEach.call(document.querySelectorAll('.tx-ch'), function (c) {{ io.observe(c); }});
}})();
</script>
<script src="{css}"></script>
</body>
</html>
'''

if __name__ == '__main__':
    specs = sys.argv[1:] or sorted(glob.glob(os.path.join(HERE, 'fasava_transcripts', '*.json')))
    for s in specs:
        build(s)
