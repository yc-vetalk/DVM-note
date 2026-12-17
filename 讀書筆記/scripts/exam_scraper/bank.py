"""國考資料庫：詳解＋標籤的檢查、索引與網站練習系統資料。規格見 國考專區/詳解與標籤規格_草稿.md。

用法（repo 根目錄，用 .venv 的 python，需要 pymupdf／Pillow）：
  ./.venv/bin/python 讀書筆記/scripts/exam_scraper/bank.py check 獸醫傳染病學 [115-2 ...]   檢查詳解與標籤（不給年次＝整科）
  ./.venv/bin/python 讀書筆記/scripts/exam_scraper/bank.py build                          重建 國考專區/索引.tsv（六科）
  ./.venv/bin/python 讀書筆記/scripts/exam_scraper/bank.py site 獸醫傳染病學                產生網站練習系統資料與含圖題截圖（含筆記連結，見 note_links.py）

資料來源：
  題目  國考專區/考科/<科>/試卷/<年-次>.md
  詳解  國考專區/詳解/<科>/<年-次>.txt（新寫的，優先）＋ 國考專區/課程/*/詳解/*.txt（傳染病學舊有詳解，各課程對話框可能持續新增）
  標籤  國考專區/標籤/<科>/<年-次>.tsv
  連結  國考專區/連結/<科>.tsv（題目 ↔ 筆記，依章節＋關鍵詞比對，一個單元寫一次）
"""
import glob, json, os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import paths, species, note_links

ROOT = paths.root()
SUBJECTS = ['獸醫傳染病學', '獸醫病理學', '獸醫藥理學', '獸醫實驗診斷學', '獸醫普通疾病學', '獸醫公共衛生學']
SHORT = {'獸醫傳染病學': '傳染', '獸醫病理學': '病理', '獸醫藥理學': '藥理', '獸醫實驗診斷學': '實驗診斷', '獸醫普通疾病學': '普通疾病', '獸醫公共衛生學': '公衛'}
SPECIES_OK = {'犬', '貓', '牛', '羊', '豬', '馬', '禽', '兔齧齒', '特寵', '水產', '人', '通論'}
SYSTEM_OK = {'心血管', '呼吸', '消化', '肝膽胰', '泌尿', '生殖乳腺', '神經', '眼耳', '皮膚', '骨骼肌肉', '內分泌代謝', '血液免疫', '全身多系統', '無'}
TYPE_OK = {'記憶', '機轉', '臨床情境', '計算', '判圖'}
NOTIFY_OK = {'甲類', '乙類', '丙類', '非法定', '待查', ''}
CHAPTER_RE = {
    '獸醫傳染病學': r'I-(豬|禽|反芻|馬|犬貓|水產|兔齧齒|多宿主|總論)-(病毒|細菌|特殊菌|真菌|寄生蟲|普利昂|總論)',
    '獸醫病理學': r'P1\.[1-6]|P2\.([1-9]|10)',
    '獸醫藥理學': r'M(0[1-9]|1[01])(/.+)?',
    '獸醫實驗診斷學': r'L(0[1-9]|1[01])[a-d]?',
    # 規格第 9 節：物種群 × 系統的讀書單元；G3 依繁殖階段；技術篇跨物種
    '獸醫普通疾病學': r'G1-(牛羊|馬|豬|大動物)-(消化|代謝營養|呼吸|運動器|乳房|皮膚|神經|泌尿|心血管|血液免疫|眼|其他)'
                      r'|G2-犬貓-(心血管|呼吸|消化|肝膽|腎泌尿|內分泌|血液免疫|神經|皮膚耳|眼|骨骼肌肉|腫瘤|營養與其他)'
                      r'|G3-(生理內分泌|配種授精|妊娠|分娩難產|產後|不孕|雄性)|技術-(麻醉|影像)',
    '獸醫公共衛生學': r'H(1[a-d]?|2|3[a-e]?|4|5)',
}
NEG = re.compile(r'何(者|種|項)[^？?]{0,4}(錯誤|不(?!平衡|同|整|良|規則)|非)|最不|較不|錯誤[？?]|不正確|無關')   # 否定問法：只認問句本身，避免題幹敘述裡的「不會」「非退化」誤判
TSV_HEAD = ['ID', '章節', '物種', '系統', '題型', '通報', '關鍵詞', '標記']   # 標記（可空）：外科;麻醉;影像;注意
MARK_OK = {'外科', '麻醉', '影像', '注意'}   # 注意：官方答案與新文獻不同、題目用字有問題等，原因寫在詳解總評

def papers(subj):
    fs = glob.glob(f'{ROOT}考科/{subj}/試卷/*.md')
    return sorted((os.path.basename(f)[:-3] for f in fs), key=lambda p: tuple(map(int, p.split('-'))))

def load_paper(subj, p):
    t = open(f'{ROOT}考科/{subj}/試卷/{p}.md', encoding='utf-8').read()
    out = []
    for n, b in re.findall(r'\n### (\d+)\.\n(.*?)(?=\n### |\Z)', t, re.S):
        body = b.strip()
        stem = body.split('\n- A.')[0].strip()
        opts = dict(re.findall(r'^- ([ABCD])\. ?(.*)$', body, re.M))
        a = re.search(r'官方答案：([^*]+)\*', body); a = a.group(1).strip() if a else ''
        a = {'一律給分': '#', '尚未取得': ''}.get(a, a)
        pg = re.search(r'請對照原卷第 (\S+) 頁', body)
        note = re.search(r'原卷更正註記：(.*)', body)
        out.append({'id': f'{p}#{n}', 'p': p, 'n': int(n), 'q': stem, 'o': [opts.get(k, '') for k in 'ABCD'], 'a': a,
                    'flagpg': pg.group(1) if pg else None, 'note': note.group(1).strip() if note else ''})
    return out

def course_subjects(course_dir):
    """課程彙整 md 裡題幹以【考科名】開頭的題屬於其他考科（例如水產自測題），其餘預設傳染病學。回傳 {ID: 考科}。"""
    f = os.path.join(course_dir, '國考題彙整.md'); m = {}
    if not os.path.exists(f): return m
    t = open(f, encoding='utf-8').read()
    for y, b, n, stem in re.findall(r'\*（(\d+)年第(.)次・第(\d+)題）\*\s*\n\s*\n(.*)', t):
        s = re.match(r'【(獸醫[^】]+)】', stem)
        if s: m[f'{y}-{ {"一": "1", "二": "2"}[b] }#{n}'] = s.group(1)
    return m

def expl_sources(subj):
    """回傳 {ID: [(來源, 欄位list)]}，新資料夾的排前面。課程資料夾的詳解依彙整 md 的【考科名】分給對應考科。"""
    d = {}
    def add(f, keep):
        for ln in open(f, encoding='utf-8'):
            m = re.match(r'^(\d+-\d#\d+)\|(.*)$', ln.rstrip('\n'))
            if m and keep(m.group(1)): d.setdefault(m.group(1), []).append((os.path.relpath(f, ROOT), m.group(2).split('|')))
    for f in sorted(glob.glob(f'{ROOT}詳解/{subj}/*.txt')): add(f, lambda i: True)
    for cdir in sorted(glob.glob(f'{ROOT}課程/*/')):
        cs = course_subjects(cdir)
        for f in sorted(glob.glob(f'{cdir}詳解/*.txt')): add(f, lambda i: cs.get(i, '獸醫傳染病學') == subj)
    return d

def pick_expl(entries):
    """新資料夾優先；同層級多份時取最長的。"""
    new = [e for e in entries if e[0].startswith('詳解/')]
    pool = new or entries
    return max(pool, key=lambda e: sum(map(len, e[1])))

def load_tags(subj):
    d = {}
    for f in sorted(glob.glob(f'{ROOT}標籤/{subj}/*.tsv')):
        for i, ln in enumerate(open(f, encoding='utf-8')):
            c = ln.rstrip('\n').split('\t')
            if i == 0 or not c[0]: continue
            c += [''] * (len(TSV_HEAD) - len(c))
            d[c[0]] = dict(zip(TSV_HEAD, c), _file=os.path.relpath(f, ROOT))
    return d

def answer_letter(fields):
    """詳解中標「本題答案」或「正解」的選項字母；回傳 (字母list, 是否明確標記)。
    舊詳解沒標時，四個選項中只有一個以「正確」開頭（且不是「非答案」「敘述正確」）就推定為答案。"""
    hits = [k for k, s in zip('ABCD', fields[1:5]) if '本題答案' in s or '正解' in s]
    if hits: return hits, True
    legacy = [k for k, s in zip('ABCD', fields[1:5])
              if re.match(r'^\s*正確', s) and not re.search(r'非答案|敘述正確', s.split('：')[0])]
    return (legacy if len(legacy) == 1 else []), False

def resolve(subj):
    """把題目、詳解、標籤合在一起。詳解 '=ID' 會展開成被引用題的詳解（選項文字順序不同時標 warn）。"""
    allq = {q['id']: q for p in papers(subj) for q in load_paper(subj, p)}
    ex = expl_sources(subj); tags = load_tags(subj)
    for qid, q in allq.items():
        q['tag'] = tags.get(qid)
        if qid not in ex: q['e'] = None; continue
        src, f = pick_expl(ex[qid])
        q['esrc'] = src
        if len(f) == 1 and f[0].startswith('='):
            ref = f[0][1:]; q['eq'] = ref
            if ref in ex:
                _, rf = pick_expl(ex[ref]); r = allq.get(ref)
                q['e'] = rf if len(rf) == 5 else None
                if r and [re.sub(r'\s', '', o) for o in r['o']] != [re.sub(r'\s', '', o) for o in q['o']]:
                    q['eqwarn'] = '選項文字或順序與被引用題不同'
            else: q['e'] = None
        else: q['e'] = f
    return allq

def check(subj, only=None):
    allq = resolve(subj); errs = []; warns = []; stat = {'題數': 0, '有詳解': 0, '有標籤': 0}
    for qid, q in allq.items():
        if only and q['p'] not in only: continue
        stat['題數'] += 1
        e = q['e']
        if e:
            stat['有詳解'] += 1
            if len(e) != 5: errs.append(f'{qid} 詳解欄位數 {len(e)}（應為 總評＋4 選項）')
            else:
                hit, explicit = answer_letter(e)
                neg = bool(NEG.search(q['q']))
                if q['a'] in ('', '#'): pass
                elif not hit: warns.append(f'{qid} 詳解沒有標「本題答案／正解」（舊格式，無法自動核對）')
                elif not set(hit) & set(q['a'].replace('或', '')):
                    (errs if explicit else warns).append(f'{qid} 詳解{"標" if explicit else "推定"}的答案 {hit} ≠ 官方 {q["a"]}（{q.get("esrc", "")}）')
                if re.search(r'官方答案缺|依知識(判斷|暫判)', e[0]) and q['a'] not in ('', '#'):
                    warns.append(f'{qid} 詳解寫「官方答案缺」，但現在已有官方答案 {q["a"]}，要更新（{q.get("esrc", "")}）')
                if hit and explicit and neg and re.match(r'^\s*正確', e[1 + 'ABCD'.index(hit[0])]):
                    warns.append(f'{qid} 題幹是否定問法，但答案選項說明以「正確」開頭')
                if '⚠存疑' in e[0]: warns.append(f'{qid} 存疑：{e[0][:60]}')
            if q.get('eqwarn'): warns.append(f'{qid} ={q["eq"]}：{q["eqwarn"]}')
        elif only: errs.append(f'{qid} 缺詳解')
        t = q['tag']
        if t:
            stat['有標籤'] += 1
            if not re.fullmatch(f'({CHAPTER_RE[subj]})(;({CHAPTER_RE[subj]}))*', t['章節']): errs.append(f'{qid} 章節代碼不合規格：{t["章節"]}')
            for k, ok in (('物種', SPECIES_OK), ('系統', SYSTEM_OK)):
                bad = [x for x in t[k].split(';') if x not in ok]
                if bad: errs.append(f'{qid} {k}不在清單：{bad}')
            if t['題型'] not in TYPE_OK: errs.append(f'{qid} 題型不在清單：{t["題型"]}')
            if t['通報'] not in NOTIFY_OK: errs.append(f'{qid} 通報不在清單：{t["通報"]}')
            if subj in ('獸醫傳染病學',) and not t['通報']: warns.append(f'{qid} 傳染病學題沒填通報')
            if not t['關鍵詞']: warns.append(f'{qid} 沒有關鍵詞')
            bad = [x for x in t['標記'].split(';') if x and x not in MARK_OK]
            if bad: errs.append(f'{qid} 標記不在清單：{bad}')
        elif only: errs.append(f'{qid} 缺標籤')
    print(f'{subj}' + (f' {",".join(only)}' if only else '（整科）'), stat)
    for x in errs: print('  ✗', x)
    for x in warns: print('  △', x)
    print(f'  錯誤 {len(errs)}、提醒 {len(warns)}')
    return not errs

# ---------- 自動預分類（標籤還沒寫的題目用，網站上標「自動」） ----------
EXTRA = [('犬貓', r'犬|狗|貓|canine|feline|\bdogs?\b|\bcats?\b|puppy|kitten|FIV|FeLV|FIP|FHV|FCV|CDV|CPV'),
         ('馬', r'馬(?!立克|鈴薯|來西亞)|equine|horse|foal|mare|stallion|pony'),
         ('兔齧齒', r'兔|鼠|rabbit|mouse|mice|\brats?\b|hamster|guinea pig|雪貂|ferret|murine')]
COURSE_MAP = [('禽', '禽病學'), ('豬', '豬病學'), ('反芻', '反芻動物疾病學'), ('水產', '水產動物疾病學')]
_MEMBER = None
def course_membership():
    """各課程 國考題彙整.md 收錄的題（不含「選項提及」那節、不含【其他考科】的題）→ {ID: {動物}}。"""
    global _MEMBER
    if _MEMBER is not None: return _MEMBER
    _MEMBER = {}
    for name, course in COURSE_MAP:
        f = paths.course_md(course)
        if not os.path.exists(f): continue
        for sec in re.split(r'\n## ', open(f, encoding='utf-8').read())[1:]:
            if sec.startswith('選項提及'): continue
            for y, b, n, stem in re.findall(r'\*（(\d+)年第(.)次・第(\d+)題）\*\s*\n\s*\n(.*)', sec):
                if stem.startswith('【'): continue
                _MEMBER.setdefault(f'{y}-{ {"一": "1", "二": "2"}[b] }#{n}', set()).add(name)
    return _MEMBER

def auto_animal(q):
    mem = course_membership().get(q['id'])
    if mem: return next(iter(mem)) if len(mem) == 1 else '多宿主'
    hits = []
    for name, course in COURSE_MAP:
        if re.search(species.SPECIES[course]['strong'], q['q']): hits.append(name)
    for name, rx in EXTRA:
        if re.search(rx, q['q']): hits.append(name)
    if not hits:
        allopt = ' '.join(q['o'])
        for name, course in COURSE_MAP:
            if re.search(species.SPECIES[course].get('weak', '$^'), allopt): hits.append(name)
    hits = list(dict.fromkeys(hits))
    return hits[0] if len(hits) == 1 else ('多宿主' if hits else '未分類')

# 六科共用的自動物種判斷（只看題幹；標籤寫好後以標籤為準）。判不出物種＝通論。
SPECIES_AUTO = [
    ('犬', r'犬|狗|canine|\bdogs?\b|pupp(y|ies)|拉布拉多|狼犬|臘腸|貴賓|吉娃娃|柯基|比格|獵犬|牧羊犬|雪納瑞|\bCPV\b|\bCDV\b'),
    ('貓', r'貓|feline|\bcats?\b|kitten|\bFIV\b|\bFeLV\b|\bFIP\b|\bFHV|\bFCV\b'),
    ('牛', r'(?<!蝸)牛(?!頓)|bovine|cattle|\bcows?\b|\bcalf\b|calves|heifer|\bbulls?\b|\bBVD|\bIBR\b'),
    ('羊', r'(?<!牧)羊(?!犬|水|膜)|ovine|caprine|sheep|\bgoats?\b|\blambs?\b|\bewes?\b'),
    ('豬', r'豬|swine|porcine|\bpigs?\b|piglets?|\bsows?\b|\bboars?\b|\bhogs?\b|PRRS|\bPEDV?\b|\bTGE\b'),
    ('馬', r'(?<![斑河海羅])馬(?!立克|鈴薯|來|爾他|拉松|兜鈴|尾藻|蹄形)|equine|horses?|\bfoals?\b|\bmares?\b|stallion|pony'),
    ('禽', r'雞|鴨|鵝|禽|(?<!鸚)鳥|火雞|鴿|鵪鶉|avian|poultry|chicken|\bducks?\b|goose|geese|turkey|pigeon|broiler'),
    ('兔齧齒', r'兔|鼠|rabbit|\bmouse\b|\bmice\b|\brats?\b|hamster|guinea pig|chinchilla|murine|rodent|齧齒'),
    ('特寵', r'鸚鵡|寵物鳥|爬蟲|(?<!海)龜(?!頭|裂)|蛇|雪貂|ferret|reptile|psittac|parrot|budgerigar|tortoise|turtle'),
    ('水產', r'魚|蝦|蟹|貝類|牡蠣|蛤|蛙|鰻|鱉|aquatic|fish|shrimp|prawn|tilapia|grouper|salmon|trout|\bcarp\b|\bkoi\b|crustacean|oyster'),
    ('人', r'人類|人體|人畜|感染人|於人|人的|病人|患者|human|zoono'),
]
def auto_species(q, subj):
    sp = [n for n, rx in SPECIES_AUTO if re.search(rx, q['q'], re.I)]
    if not sp and subj == '獸醫傳染病學' and q['id'] in course_membership():   # 傳染病學：題幹沒寫物種時，用課程彙整的收錄情形補
        for a in course_membership()[q['id']]:
            sp += {'豬': ['豬'], '禽': ['禽'], '水產': ['水產'], '反芻': ['牛', '羊']}.get(a, [])
    return list(dict.fromkeys(sp)) or ['通論']

_BLOCK = {}
def auto_block(subj):
    """普通疾病學：依題號位置＋前後題物種，自動判斷官方三大類 G1 大動物／G2 小動物／G3 產科（規格第 9 節）。"""
    if subj != '獸醫普通疾病學': return {}
    if subj in _BLOCK: return _BLOCK[subj]
    LA, SA = {'牛', '羊', '豬', '馬', '禽'}, {'犬', '貓'}
    repro = re.compile(r'分娩|難產|發情|妊娠|懷孕|卵巢|子宮|胎(?!盤炎)|精液|精子|受胎|黃體|授精|繁殖|不孕|產後|陰道|睪丸|陰囊|陰莖|副性腺|助產|剖腹產|流產|動情|配種|交配|GnRH|PGF')
    out = {}
    allq = resolve(subj)
    for p in papers(subj):
        lab = {}
        for n in range(1, 81):
            q = allq.get(f'{p}#{n}')
            if not q: continue
            sp = set(auto_species(q, subj))
            lab[n] = 'G3' if repro.search(q['q']) else 'G1' if sp & LA and not sp & SA else 'G2' if sp & SA and not sp & LA else None
        for n in lab:
            v = {}
            for m in range(max(1, n - 3), min(80, n + 3) + 1):
                if lab.get(m): v[lab[m]] = v.get(lab[m], 0) + 1
            own = lab[n]
            out[f'{p}#{n}'] = own if own and v.get(own, 0) >= 2 else (max(v, key=v.get) if v else '')
    _BLOCK[subj] = out
    return out

# ---------- 索引 ----------
def build():
    rows = ['\t'.join(['科', 'ID', '答案', '題幹', 'A', 'B', 'C', 'D', '章節', '物種', '系統', '題型', '通報', '關鍵詞', '含圖頁', '詳解', '自動物種', '標記', '自動區塊'])]
    for subj in SUBJECTS:
        for qid, q in resolve(subj).items():
            t = q['tag'] or {}
            clean = lambda s: re.sub(r'\s+', ' ', s).replace('\t', ' ')
            rows.append('\t'.join([SHORT[subj], qid, q['a'], clean(q['q'])] + [clean(o) for o in q['o']] +
                                  [t.get(k, '') for k in ('章節', '物種', '系統', '題型', '通報', '關鍵詞')] +
                                  [q['flagpg'] or '', '有' if q['e'] else '', ';'.join(auto_species(q, subj)), t.get('標記', ''), auto_block(subj).get(qid, '')]))
    open(f'{ROOT}索引.tsv', 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
    print('索引.tsv', len(rows) - 1, '題')

# ---------- 網站資料 ----------
def code_of(subj, p):
    rows = json.load(open(os.path.join(HERE, 'workdir/rows_all.json')))
    y, b = p.split('-'); bz = {'1': '一', '2': '二'}[b]
    for exam, cat, name, links in rows:
        m = re.match(r'0?(\d+)年第(.)次', exam)
        if name == subj and m and m.group(1) == y and m.group(2) == bz:
            return re.search(r'code=(\d+)', links[0]).group(1)

def squeeze_blank(im, keep=14):
    """把截圖裡連續的空白橫帶（跨頁時的頁尾＋頁首留白、頭尾留白）壓到最多 keep 像素高。"""
    from PIL import Image
    g = im.convert('L').point(lambda v: 255 if v < 235 else 0)
    W, H = im.size
    ink = [g.crop((0, y, W, y + 1)).getbbox() is not None for y in range(H)]
    rows, run = [], 0
    for y, k in enumerate(ink):
        run = 0 if k else run + 1
        if k or run <= keep: rows.append(y)
    out = Image.new('RGB', (W, len(rows)), 'white')
    for i, y in enumerate(rows): out.paste(im.crop((0, y, W, y + 1)), (0, i))
    return out

def crop_questions(subj, p, qs, outdir):
    """依題號位置切出每題的區域；區域內有嵌入圖片、或題幹提到圖，就輸出截圖。回傳 {題號: 檔名}。"""
    import pymupdf
    from PIL import Image
    pdf = f'{ROOT}考科/{subj}/原始試卷/{code_of(subj, p)}.pdf'
    if not os.path.exists(pdf): return {}
    doc = pymupdf.open(pdf); pos = []; apos = []; want = 1
    for page in doc:   # 97–99 年舊卷題目上直接印「<正確答案>」，截圖前塗白（只改記憶體中的副本，不存檔）
        hits = page.search_for('<正確答案>')
        for r in hits: page.add_redact_annot(r, fill=(1, 1, 1))
        if hits: page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE)
    foot = {}   # 每頁頁碼（「共 N 頁，第 N 頁」「頁次」）的位置；題目可能貼著頁底，不能固定切掉 40 pt
    for pi, page in enumerate(doc):
        lines = []
        for b in page.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                s = ''.join(sp['text'] for sp in l['spans']).strip()
                if s: lines.append((l['bbox'][1], l['bbox'][0], s))
        h = page.rect.height
        fy = [y for y, x, s in lines if y > h * 0.85 and re.search(r'共\s*\d+\s*頁|第\s*\d+\s*頁|頁次', s)]
        foot[pi] = (min(fy) - 2) if fy else h - 12
        for y, x, s in sorted(lines):
            if want <= len(qs) and x < 80 and re.match(rf'^{want}\s*[\.．]', s):
                pos.append((pi, y)); want += 1
            elif pos and len(apos) < len(pos) and x < 120 and re.match(r'^A\s*[\.．]', s):
                apos.append((pi, y))
        while len(apos) < len(pos) - 1: apos.append(None)
    if len(pos) != len(qs): print(f'  {p} 題號定位 {len(pos)}/{len(qs)}，略過截圖'); return {}
    figre = re.compile(r'本圖|如圖|下圖|圖中|圖示|附圖|照片|圖片|圖[A-Z一二三四\d]|如表|下表|表[一二三\d]')
    res = {}
    for i, q in enumerate(qs):
        p0, y0 = pos[i]; p1, y1 = pos[i + 1] if i + 1 < len(pos) else (len(doc) - 1, foot[len(doc) - 1])
        def region(pa, ya, pb, yb):
            out = []
            for pi in range(pa, pb + 1):
                r = doc[pi].rect
                top = ya if pi == pa else 20
                bot = yb if pi == pb else foot[pi]
                if bot - top > 8: out.append((pi, pymupdf.Rect(0, top, r.width, bot)))
            return out
        def imgs_in(sg):   # 舊卷的圖常被切成多條 3–4 pt 高的細條，先合併同區域的圖片再看大小
            for pi, rect in sg:
                u = pymupdf.Rect()
                for im in doc[pi].get_image_info():
                    b = pymupdf.Rect(im['bbox'])
                    if b.intersects(rect): u |= b & rect
                if not u.is_empty and u.height > 20 and u.width > 20: return True
            return False
        segs = region(p0, y0 - 4, p1, y1 - 2)
        has_img = imgs_in(segs)
        # 選項文字完整、且選項區沒有圖：只截題幹＋圖（選項由網頁顯示，也避免舊卷塗白處洩漏答案）
        a = apos[i] if i < len(apos) else None
        if a and all(o.strip() for o in q['o']) and not imgs_in(region(a[0], a[1], p1, y1 - 2)):
            segs = region(p0, y0 - 4, a[0], a[1] - 3)
        if not (has_img or figre.search(q['q'])): continue
        ims = []
        for pi, rect in segs:
            pix = doc[pi].get_pixmap(dpi=110, clip=rect)
            ims.append(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
        W = max(im.width for im in ims); H = sum(im.height for im in ims)
        canvas = Image.new('RGB', (W, H), 'white'); yy = 0
        for im in ims: canvas.paste(im, (0, yy)); yy += im.height
        name = f'{p}_{q["n"]}.jpg'
        canvas = squeeze_blank(canvas)
        canvas.save(os.path.join(outdir, name), quality=70, optimize=True)
        res[q['n']] = name
    return res

def site(subj):
    base = os.path.join(paths.REPO, 'DVM-note/國考/練習')
    imgdir = os.path.join(base, 'img', subj); os.makedirs(imgdir, exist_ok=True)
    allq = resolve(subj); out = []; nimg = 0
    rows = note_links.load(subj)   # 題目 ↔ 筆記連結（國考專區/連結/<科>.tsv）；路徑相對 repo 根目錄，網頁上要從 DVM-note/國考/練習/ 退三層
    up = lambda ls: [['../../../' + h, n] for h, n in ls]
    for p in papers(subj):
        qs = [allq[f'{p}#{n}'] for n in range(1, 81) if f'{p}#{n}' in allq]
        imgs = crop_questions(subj, p, qs, imgdir); nimg += len(imgs)
        head = None; left = 0   # 題組：「承上題」或「請依序回答下列 N 題」的後續題，連到題組第一題（網頁上可展開看題目與附圖）
        for q in qs:
            if (left > 0 or re.search(r'承上', q['q'][:12])) and head:
                q['ctx'] = head; left -= 1
            else:
                head = q['id']; left = 0
                m = re.search(r'(回答|作答)\s*(以下|下列)\s*([0-9０-９一二三四五六])\s*題', q['q'])
                if m: left = int(unicodedata.normalize('NFKC', m.group(3)).translate(str.maketrans('一二三四五六', '123456'))) - 1
            t = q['tag']
            d = {'id': q['id'], 'q': q['q'], 'o': q['o'], 'a': q['a']}
            if q['note']: d['note'] = q['note']
            if q['n'] in imgs: d['img'] = f'img/{subj}/{imgs[q["n"]]}'
            elif not imgs and q['flagpg']: d['pg'] = q['flagpg']   # 該份試卷沒辦法定位截圖時，才退回顯示原卷頁碼
            if q['e'] and len(q['e']) == 5: d['e'] = q['e']
            if q.get('eq'): d['eq'] = q['eq']
            if q.get('ctx'): d['ctx'] = q['ctx']
            if t:
                d['tg'] = {'ch': t['章節'], 'sp': t['物種'].split(';'), 'sy': t['系統'].split(';'), 'ty': t['題型'], 'nt': t['通報'], 'kw': t['關鍵詞']}
                if t.get('標記'): d['tg']['mk'] = t['標記'].split(';')
                lk = note_links.links_for(rows, t['章節'], t['關鍵詞'])
                if lk: d['lk'] = up(lk)
            else:
                d['asp'] = auto_species(q, subj)
                if subj == '獸醫傳染病學': d['auto'] = auto_animal(q)
                if subj == '獸醫普通疾病學': d['ablk'] = auto_block(subj).get(q['id'], '')
            out.append(d)
    os.makedirs(os.path.join(base, 'data'), exist_ok=True)
    js = f'window.QBANK = window.QBANK || {{}};\nQBANK[{json.dumps(subj, ensure_ascii=False)}] = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
    ul = {k: up(v) for k, v in note_links.unit_links(rows).items()}
    if ul: js += f'window.QLINKS = window.QLINKS || {{}};\nQLINKS[{json.dumps(subj, ensure_ascii=False)}] = ' + json.dumps(ul, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(base, 'data', f'{subj}.js'), 'w', encoding='utf-8').write(js)
    print(subj, len(out), '題；截圖', nimg, '張；有詳解', sum('e' in d for d in out), '；有標籤', sum('tg' in d for d in out))

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'check': sys.exit(0 if check(sys.argv[2], sys.argv[3:] or None) else 1)
    elif cmd == 'build': build()
    elif cmd == 'site': [site(s) for s in sys.argv[2:]]
    else: print(__doc__)
