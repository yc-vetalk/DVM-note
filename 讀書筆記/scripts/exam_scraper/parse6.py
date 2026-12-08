"""97–99 年舊版試卷（題號、「A.<正確答案>」標記與文字混排）的解析器。
parse4 逐頁解析，題目跨頁會被切成兩題；這裡改成整份 PDF 依閱讀順序（sort=True）串起來再切題，
頁尾「共 N 頁，第 N 頁」與右側「經試題疑義會議決議…」更正註記另外處理。
回傳格式同 parse4：[{'n', 'q', 'opts': {A..D}, 'ans', 'note'}]"""
import re, pymupdf

QRE = re.compile(r'^\s*(\d{1,2})\s*[\.．]\s*(.*)$')
ORE = re.compile(r'^\s*([A-D])\s*[\.．](<正確答案>)?\s*(.*)$')
NOTE = re.compile(r'\s{3,}(經試題疑義.*|題更正.*|更正答案.*|本?題正確答案.*|[^\s]{0,12}(給分|更正).*)$')

def parse(path):
    lines = []
    for pi, p in enumerate(pymupdf.open(path)):
        for s in p.get_text(sort=True).split('\n'):
            if re.search(r'共\s*\d+\s*頁，第', s) or s.strip().startswith(('類科名稱', '科目名稱', '※注意')): continue
            if pi == 0 and re.search(r'年第.次專門職業|考試$|分試考試', s): continue
            if s.strip(): lines.append(s.rstrip())
    qs, cur, field, notes = [], None, None, []
    for s in lines:
        m = NOTE.search(s)
        if m and cur is not None:
            note, *rest = re.split(r'\s{3,}', m.group(1).strip())   # 註記與選項文字同列時，把選項文字還回去
            notes.append(note); s = s[:m.start()] + (' ' + ' '.join(rest) if rest else '')
        mq, mo = QRE.match(s), ORE.match(s)
        if mq and int(mq.group(1)) == len(qs) + 1 and (cur is None or len(cur['opts']) >= 2):
            if cur is not None: cur['note'] = ''.join(notes); notes = []
            cur = {'n': int(mq.group(1)), 'q': mq.group(2).strip(), 'opts': {}, 'ans': None}
            qs.append(cur); field = 'q'; continue
        if cur is None: continue
        if mo and mo.group(1) == 'ABCD'[len(cur['opts'])] if len(cur['opts']) < 4 else False:
            k = mo.group(1); cur['opts'][k] = mo.group(3).strip(); field = k
            if mo.group(2): cur['ans'] = k
            continue
        t = s.strip()
        if field == 'q': cur['q'] += ('' if re.search(r'[一-鿿）]$', cur['q']) else ' ') + t if cur['q'] else t
        elif field: cur['opts'][field] += t
    if cur is not None: cur['note'] = ''.join(notes)
    for q in qs: q['q'] = re.sub(r'\s+', ' ', q['q']).strip()
    return qs
