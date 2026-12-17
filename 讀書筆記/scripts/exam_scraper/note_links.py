"""國考題 ↔ 筆記連結。連結表：國考專區/連結/<科>.tsv（手寫，一個單元寫一次，不用逐題寫）

連結表欄位（tab 分隔，第一行是表頭）：
  章節    章節代碼，例如 G2-犬貓-心血管（前綴比對，寫 G2-犬貓 就涵蓋整個小動物）
  關鍵詞  用 | 分隔；題目標籤的「關鍵詞」任一個包含其中一個詞就連（詞前加 = 表示要完全相同，給 P、PR 這種短詞用）。留空＝單元層級，只在「依章節讀」選到這個單元時顯示在題目列表上方
  頁面    相對於 repo 根目錄的路徑，可加 #section-xxx，例如 DVM-note/大三/獸醫藥理學/強心配糖體.html#section-digoxintoxicity
  名稱    （可空）顯示文字；留空就用「頁面名：章節標題」

用法（repo 根目錄）：
  python3 讀書筆記/scripts/exam_scraper/note_links.py suggest PDA 動脈導管   找哪些筆記頁的哪一節提到這些詞（寫連結表前先查，不花 token 讀整頁）
  python3 讀書筆記/scripts/exam_scraper/note_links.py check 獸醫普通疾病學      檢查連結表的頁面與章節 id 是否存在、列出每列連到幾題
bank.py site 產生網站資料時會呼叫 links_for() 把連結寫進題目。
"""
import glob, html, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import paths

ROOT = paths.root()
HEAD = ['章節', '關鍵詞', '頁面', '名稱']
# 本機限定資料夾名單在 DVM-note/_scripts/local_only_dirs.txt（不進 git），不進連結表
_LO = os.path.join(HERE, '..', '..', '..', 'DVM-note', '_scripts', 'local_only_dirs.txt')
_LOCAL = [re.escape(l.strip()) for l in open(_LO, encoding='utf-8') if l.strip() and not l.startswith('#')] if os.path.exists(_LO) else []
SKIP = re.compile(r'/(' + '|'.join(_LOCAL + ['_scripts', '國考', 'Textbook', '自我測驗']) + r')/|/(logbook|考前重點|quiz|index_old)\.html$')
RE_SEC = re.compile(r'<div[^>]*\bid="section-([\w\-]+)"[^>]*>', re.I)
RE_H2 = re.compile(r'<h2\b[^>]*>(.*?)</h2>', re.S | re.I)
RE_DROP = re.compile(r'<script\b.*?</script>|<style\b.*?</style>|<header\b.*?</header>|<nav\b.*?</nav>|<!--.*?-->', re.S | re.I)
text = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

def pages():
    for base in ('DVM-note', '上群AH'):
        for f in sorted(glob.glob(os.path.join(paths.REPO, base, '**', '*.html'), recursive=True)):
            rel = os.path.relpath(f, paths.REPO)
            if not SKIP.search('/' + rel): yield rel

_cache = {}
def sections(rel):
    """{section id: (h2 標題, 該節純文字)}"""
    if rel not in _cache:
        src = RE_DROP.sub(' ', open(os.path.join(paths.REPO, rel), encoding='utf-8').read())
        ms = list(RE_SEC.finditer(src)); out = {}
        for i, m in enumerate(ms):
            body = src[m.end(): ms[i + 1].start() if i + 1 < len(ms) else len(src)]
            h = RE_H2.search(body)
            out[m.group(1)] = (text(h.group(1)) if h else m.group(1), text(body))
        _cache[rel] = out
    return _cache[rel]

def page_name(rel):
    n = os.path.splitext(os.path.basename(rel))[0]
    n = re.sub(r'^\d{4}-\d{2}-\d{2}_(專題-)?', '', n)
    return re.sub(r'^week\d+_', '', n)

def load(subj):
    f = f'{ROOT}連結/{subj}.tsv'
    if not os.path.exists(f): return []
    rows = []
    for ln in open(f, encoding='utf-8').read().splitlines()[1:]:
        if not ln.strip() or ln.startswith('#'): continue
        c = (ln.split('\t') + [''] * 4)[:4]
        rel, _, sec = c[2].partition('#')
        name = c[3]
        if not name:
            h2 = sections(rel).get(sec.replace('section-', ''), ('',))[0] if sec and os.path.exists(os.path.join(paths.REPO, rel)) else ''
            h2 = re.split(r'\s+[A-Z(（]', h2)[0] if re.search(r'[一-鿿]', h2) else h2   # 中英並列的標題只留中文那段
            name = page_name(rel) + ('：' + h2 if h2 else '')
        rows.append({'ch': c[0], 'kw': [k for k in c[1].split('|') if k], 'href': c[2], 'name': name})
    return rows

def links_for(rows, ch, kw):
    """單題的連結（只用有關鍵詞的列）；ch＝章節欄、kw＝關鍵詞欄（; 分隔）"""
    chs, kws = ch.split(';'), kw.split(';')
    out = []
    for r in rows:
        if r['kw'] and any(c.startswith(r['ch']) for c in chs) and any((t[1:] == k) if t[0] == '=' else (t in k) for t in r['kw'] for k in kws):
            if r['href'] not in [x[0] for x in out]: out.append([r['href'], r['name']])
    return out[:5]

def unit_links(rows):
    u = {}
    for r in rows:
        if not r['kw']: u.setdefault(r['ch'], []).append([r['href'], r['name']])
    return u

def check(subj):
    import csv
    rows = load(subj); bad = 0
    tags = []
    for f in glob.glob(f'{ROOT}標籤/{subj}/*.tsv'):
        tags += list(csv.DictReader(open(f, encoding='utf-8'), delimiter='\t'))
    for r in rows:
        rel, _, sec = r['href'].partition('#')
        msg = ''
        if not os.path.exists(os.path.join(paths.REPO, rel)): msg = '找不到頁面'
        elif sec and sec.replace('section-', '') not in sections(rel): msg = '找不到章節 ' + sec
        n = sum(1 for t in tags if links_for([r], t['章節'], t['關鍵詞'])) if r['kw'] else '單元'
        if msg: bad += 1
        print(f"{'✗ ' + msg if msg else '✓'}\t{r['ch']}\t{'|'.join(r['kw']) or '（單元）'}\t{n}\t{r['name']}")
    print(f'{len(rows)} 列，錯誤 {bad}')
    return bad == 0

def suggest(terms):
    hits = []
    for rel in pages():
        for sid, (h2, body) in sections(rel).items():
            n = sum(body.count(t) for t in terms)
            if n: hits.append((n, rel, sid, h2))
    for n, rel, sid, h2 in sorted(hits, reverse=True)[:25]:
        print(f'{n:3d}  {rel}#section-{sid}  {h2[:40]}')

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'suggest': suggest(sys.argv[2:])
    elif cmd == 'check': sys.exit(0 if check(sys.argv[2]) else 1)
    else: print(__doc__)
