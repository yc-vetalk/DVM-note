"""由 .src 產生 search-index.js 條目（每節一筆），寫入 DVM-note/search-index.js。

用法（在 repo 根目錄執行）：
  python3 讀書筆記/scripts/course_tools/src_to_search.py <頁面.src> [<頁面.src> ...]

.src 需要的 meta（assemble_page.py 會忽略這些）：
  @@meta subject=禽病學  @@meta semester=大四上  @@meta week=13
  @@meta weekTitle=黴菌感染症（麴菌病、念珠菌病）
  @@meta kw=Aspergillosis Candidiasis 麴菌病 念珠菌病     ← 每一筆都加的關鍵字（中英名、縮寫、病原）

- keywords：節的目錄文字＋h2＋各 h3 標題（去標籤）＋ kw。
- snippet：該節 section-desc；沒有就取內文前 80 字。
- 同一個 url 的舊條目會先刪掉再加（可重複執行）；新條目插在同科目最後一筆之後。
- 寫完自己跑 node -c DVM-note/search-index.js。
"""
import re, sys, os, json, html

IDX = 'DVM-note/search-index.js'


def strip(t):
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|\[\[[FS]:\d+\|.*?\]\]', ' ', t, flags=re.S))).strip()


def entries(path):
    src = open(path, encoding='utf-8').read()
    meta = dict(re.findall(r'^@@meta (\w+)=(.*)$', src, re.M))
    url = meta['dir'].replace('DVM-note/', '') + '/' + meta['file']
    out = []
    for blk in re.split(r'^(?=@@sec )', src, flags=re.M)[1:]:
        head, body = blk.split('\n', 1)
        sid, _icon, label, h2 = head[6:].split('|', 3)
        body = re.split(r'^@@', body, flags=re.M)[0]
        h3 = [strip(x) for x in re.findall(r'<h3>(.*?)</h3>', body, re.S)]
        h3 = [re.sub(r'(必考|理解|看過)$', '', x).strip() for x in h3]
        kw = ' '.join(dict.fromkeys([label, strip(h2)] + h3 + [meta.get('kw', '')]))
        m = re.search(r'<p class="section-desc">(.*?)</p>', body, re.S)
        snip = strip(m.group(1)) if m else strip(body)[:80] + '…'
        out.append(dict(subject=meta['subject'], semester=meta['semester'], week=int(meta['week']),
                        weekTitle=meta['weekTitle'], url=url, section=sid, sectionName=label,
                        keywords=kw, snippet=snip))
    return url, meta['subject'], out


def fmt(e):
    j = lambda v: json.dumps(v, ensure_ascii=False)
    return ('  {\n'
            f'    subject: {j(e["subject"])}, semester: {j(e["semester"])}, week: {e["week"]}, weekTitle: {j(e["weekTitle"])},\n'
            f'    url: {j(e["url"])},\n'
            f'    section: {j(e["section"])}, sectionName: {j(e["sectionName"])},\n'
            f'    keywords: {j(e["keywords"])},\n'
            f'    snippet: {j(e["snippet"])}\n'
            '  },\n')


s = open(IDX, encoding='utf-8').read()
for p in sys.argv[1:]:
    url, subj, es = entries(p)
    # 刪掉同 url 舊條目
    s = re.sub(r'  \{\n    subject: [^\n]*\n    url: ' + re.escape(json.dumps(url, ensure_ascii=False)) + r',\n.*?\n  \},\n', '', s, flags=re.S)
    # 插在同科目最後一筆之後
    ms = list(re.finditer(r'  \{\n    subject: ' + re.escape(json.dumps(subj, ensure_ascii=False)) + r',.*?\n  \},\n', s, re.S))
    assert ms, '找不到科目 ' + subj
    i = ms[-1].end()
    s = s[:i] + ''.join(fmt(e) for e in es) + s[i:]
    print(url, len(es), '筆')
open(IDX, 'w', encoding='utf-8').write(s)
