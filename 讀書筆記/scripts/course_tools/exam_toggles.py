"""在 .src 筆記裡，每個「提到國考題號」的區塊後面自動加上「國考原題」折疊清單。

用法（repo 根目錄）：
  python3 讀書筆記/scripts/course_tools/exam_toggles.py check <src...>    # 只列出抓到的題號與考科，不寫檔
  python3 讀書筆記/scripts/course_tools/exam_toggles.py apply <src...>    # 寫回 .src（可重跑：先移除舊的自動清單再重插）
之後照各科 build.sh 重建頁面。

規則（2026-12-24 使用者要求，見 讀書筆記/講義整理指引.md）：
- 內文提到的國考題，在該區塊（段落、清單、alert 框、表格、黃框）之後放預設收起的 toggle，裡面是完整題目＋選項，答案再收一層。
- 題號寫法：`115-2 #13`、`國考 115-2 #13`、`病理 106-1 #3、107-2 #4`（考科前綴對後面以頓號連接的題號都有效）；沒寫考科的預設獸醫傳染病學。
- 自動產生的 toggle 帶 class `trap-qs auto`，重跑時會先刪掉；手寫的（只有 `trap-qs`）不動。
- 同一區塊內重複的題只放一次；已經是完整題卡（quiz-item）的區塊不再加。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / 'exam_scraper'))
import bank
from trap_qs import card

SUBJ = {'藥理': '獸醫藥理學', '公衛': '獸醫公共衛生學', '病理': '獸醫病理學', '普通疾病': '獸醫普通疾病學',
        '普疾': '獸醫普通疾病學', '實驗診斷': '獸醫實驗診斷學', '實診': '獸醫實驗診斷學', '傳染': '獸醫傳染病學'}
REF = re.compile(r'(藥理|公衛|病理|普通疾病|普疾|實驗診斷|實診|傳染)?\s*(?:國考\s*)?((?:9\d|1[01]\d)-[12])\s?#(\d+)')
_BANK = {}

def qbank(subj):
    if subj not in _BANK:
        _BANK[subj] = bank.resolve(subj)
    return _BANK[subj]

LABEL = re.compile(r'(藥理|公衛|病理|普通疾病|普疾|實驗診斷|實診|傳染)(?=\s*(?:國考|常考)?\s*(?:[：:]|\s*(?:9\d|1[01]\d)-[12]|國考|常考))')

def refs_in(html):
    """回傳 [(考科, ID)]，依出現順序、去重。
    考科＝同一句（以 。、換行、清單項目為界）裡、題號前面最近的考科標籤（「病理 105-2」「公衛常考：」「國考普通疾病 100-1」）；沒有就是傳染病學。"""
    text = re.sub(r'</?(li|p|br|tr|td|summary)\b[^>]*>', '\n', html)
    text = re.sub(r'<[^>]+>', '', text)
    out = []
    all_labels = [(l.start(), l.group(1)) for l in LABEL.finditer(text)]
    for m in REF.finditer(text):
        num_at = m.start(2)
        seg_start = max(text.rfind('。', 0, num_at), text.rfind('\n', 0, num_at)) + 1
        labels = [g for p, g in all_labels if seg_start <= p < num_at]
        subj = SUBJ[labels[-1]] if labels else '獸醫傳染病學'
        key = (subj, f'{m.group(2)}#{m.group(3)}')
        if key not in out:
            out.append(key)
    return out

TAGS = r'(div|ul|ol|details|table|p)'

def blocks(lines):
    """把一節切成頂層區塊：回傳 [(start, end)]（行號，含頭不含尾）。"""
    res, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('@@') or not ln.strip() or ln.startswith('      [[F:'):
            i += 1; continue
        depth, j = 0, i
        while True:
            depth += len(re.findall(r'<' + TAGS + r'\b', lines[j])) - len(re.findall(r'</' + TAGS + r'>', lines[j]))
            j += 1
            if depth <= 0 or j >= len(lines):
                break
        res.append((i, j)); i = j
    return res

def toggle(refs):
    cards = []
    for subj, qid in refs:
        q = qbank(subj).get(qid)
        if q is None:
            raise SystemExit(f'題庫找不到 {subj} {qid}')
        cards.append(card(q, subj))
    return (f'''      <details class="trap-qs auto" style="margin:-.4rem 0 1.2rem;font-size:.92em">
        <summary style="cursor:pointer;font-weight:700;color:var(--rust-700)">國考原題（{len(cards)} 題）：先自己作答，再點「顯示答案」</summary>
        <div style="margin-top:.6rem">
''' + ''.join(cards) + '''        </div>
      </details>''').split('\n')

def strip_auto(text):
    return re.sub(r'\n      <details class="trap-qs auto".*?\n      </details>(?=\n)', '', text, flags=re.S)

def process(path, write):
    text = strip_auto(Path(path).read_text(encoding='utf-8'))
    lines = text.split('\n')
    out, report = [], []
    blks = blocks(lines); bi = 0; i = 0
    starts = {s: e for s, e in blks}
    while i < len(lines):
        if i in starts:
            e = starts[i]; chunk = '\n'.join(lines[i:e])
            out.extend(lines[i:e])
            skip = 'quiz-item' in chunk or 'class="trap-qs' in chunk or chunk.lstrip().startswith('<h')
            nxt = lines[e] if e < len(lines) else ''
            if not skip and 'class="trap-qs' not in nxt:
                rs = refs_in(chunk)
                if rs:
                    out.extend(toggle(rs)); report.append(rs)
            i = e
        else:
            out.append(lines[i]); i += 1
    if write:
        Path(path).write_text('\n'.join(out), encoding='utf-8')
    return report

if __name__ == '__main__':
    mode, files = sys.argv[1], sys.argv[2:]
    for f in files:
        rep = process(f, mode == 'apply')
        n = sum(len(r) for r in rep)
        print(f'{Path(f).name}: {len(rep)} 個 toggle、{n} 題')
        if mode == 'check':
            for r in rep:
                print('   ', '、'.join(f'{s[2:4]}{i}' for s, i in r))
