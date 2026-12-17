"""把新的 FASAVA 研討會筆記頁接進上群AH：
  1. FASAVA2026/fasava-data.js 的 FASAVA_MATERIALS（講者已存在就補 notes，否則在最前面新增），並把 FASAVA2026/index.html 的 fasava-data.js?v 加 1
  2. 研討會/index.html 主題卡片（接在 after_title 那張後面，流水號自動重排）
  3. index.html 研討會卡片的 <li>
  4. assets/nav-data.js 研討會 topics
  5. search-index.js（在檔尾陣列結束前追加；關鍵字在該節找不到的會被拿掉並印出）
讀、改、寫都在同一次執行內完成（多對話框規則）。
spec: {"speaker": "課表上的講者名", "short": "卡片上的短名", "after_title": "接在哪個主題之後",
       "kind": "含投影片／含講義", "pages": [{"title","file","n","sessions":[...],"desc",
       "search":[[section, sectionName, keywords, snippet], ...]}]}
用法：python3 integrate.py spec.json"""
import json, re, sys
from pathlib import Path

AH = Path(__file__).resolve().parents[3] / '上群AH'


def rd(p):
    return (AH / p).read_text(encoding='utf-8')


def wr(p, s):
    (AH / p).write_text(s, encoding='utf-8')


def js(s):
    return s.replace('\\', '\\\\').replace('"', '\\"')


spec = json.load(open(sys.argv[1], encoding='utf-8'))
pages = spec['pages']

# 1. fasava-data.js
fd = rd('FASAVA2026/fasava-data.js')
notes = ',\n'.join(f"      {{ title: '{p['title']}（{p['n']}）', url: '研討會/{p['file']}', sessions: [{', '.join(repr(s) for s in p['sessions'])}] }}" for p in pages)
key = f"  '{spec['speaker']}': {{"
if key in fd:
    i = fd.index(key)
    j = fd.index('notes: [', i) + len('notes: [')
    depth, close = 1, j
    while depth:
        close += 1
        depth += {'[': 1, ']': -1}.get(fd[close], 0)
    inner = fd[j:close].rstrip()
    fd = fd[:j] + (inner + ',\n' if inner.strip() else '\n') + notes + '\n    ' + fd[close:]
else:
    anchor = 'const FASAVA_MATERIALS = {\n'
    fd = fd.replace(anchor, anchor + f"{key}\n    notes: [\n{notes}\n    ]\n  }},\n", 1)
wr('FASAVA2026/fasava-data.js', fd)
fi = rd('FASAVA2026/index.html')
fi = re.sub(r'fasava-data\.js\?v=(\d+)', lambda mt: f'fasava-data.js?v={int(mt.group(1)) + 1}', fi, count=1)
wr('FASAVA2026/index.html', fi)

# 2. 研討會/index.html
si = rd('研討會/index.html')
cards = ''
for p in pages:
    cards += f'''    <li>
      <a class="hero-door" href="{p['file']}">
        <div class="hero-door__body">
          <span class="hero-door__index">0</span>
          <h3 class="hero-door__title">{p['title']}</h3>
          <p class="hero-door__desc">{p['desc']}（FASAVA 2026 {spec['speaker']}，{spec.get('kind', '含投影片')}）</p>
          <span class="hero-door__link">閱讀筆記 →</span>
        </div>
      </a>
    </li>
'''
t = si.index(f'<h3 class="hero-door__title">{spec["after_title"]}</h3>')
end = si.index('</li>', t) + len('</li>\n')
si = si[:end] + cards + si[end:]
cnt = [0]
def renum(_):
    cnt[0] += 1
    return f'<span class="hero-door__index">{cnt[0]}</span>'
si = re.sub(r'<span class="hero-door__index">\d+</span>', renum, si)
wr('研討會/index.html', si)

# 3. index.html
ix = rd('index.html')
t = ix.index(f'<li>{spec["after_title"]}</li>')
end = ix.index('\n', t) + 1
ix = ix[:end] + ''.join(f'            <li>{p["title"]}</li>\n' for p in pages) + ix[end:]
wr('index.html', ix)

# 4. nav-data.js
nd = rd('assets/nav-data.js')
t = nd.index(f'title: "{spec["after_title"]}"')
end = nd.index('}', t) + 1
add = ''.join(f''',
      {{
        title: "{js(p['title'])}",
        url: "研討會/{p['file']}",
        desc: "{js(p['desc'])}（FASAVA 2026 {spec['short']}）"
      }}''' for p in pages)
nd = nd[:end] + add + nd[end:]
wr('assets/nav-data.js', nd)

# 5. search-index.js
sx = rd('search-index.js')
entries = ''
for p in pages:
    html = rd('研討會/' + p['file'])
    for sec, name, kw, snip in p['search']:
        m = re.search(rf'<div class="section" id="section-{sec}">(.*?)(?=<div class="section" id="section-|<footer)', html, re.S)
        text = re.sub('<.*?>', '', m.group(1)).lower() if m else ''
        good = [w for w in kw.split() if w.lower() in text]
        bad = [w for w in kw.split() if w.lower() not in text]
        if bad:
            print('drop', p['file'][:12], sec, bad)
        entries += f'''  {{
    subject: "研討會", week: null, weekTitle: "{js(p['title'])}",
    url: "研討會/{p['file']}", section: "{sec}", sectionName: "{js(name)}",
    keywords: "{js(' '.join(good))}",
    snippet: "{js(snip)}"
  }},
'''
k = sx.rstrip().rindex('];')
sx = sx[:k] + entries + sx[k:]
wr('search-index.js', sx)
print('ok:', len(pages), 'pages;', entries.count('subject:'), 'search entries')
