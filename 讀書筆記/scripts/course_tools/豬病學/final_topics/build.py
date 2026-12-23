"""產生 DVM-note/大四上/豬病學/期末專題.html：期末「跨章節」概念的集中頁（比照禽病學、反芻期末專題）。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/豬病學/final_topics/build.py
- 跨章節或需要整理成總表的問題一題一節，加在 TOPICS（照時間順序往後加）。
- 只跟單一章節有關的問題，照舊做成週次筆記裡的黃框讀書補充Note；最後一節自動掃描 week09–15 的黃框 Note 列成索引。
- 國考原題用 trap_qs.block()、期末考古原題用 kaogu_insert.collect()，題目不手打。
- 版頭與腳本借 期末統整.html。
"""
import re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))            # kaogu_insert
sys.path.insert(0, str(HERE.parents[1]))        # trap_qs
import kaogu_insert
from trap_qs import block as exam_block

ROOT = HERE.parents[4]
SUB = ROOT / 'DVM-note/大四上/豬病學'
TPL = SUB / '期末統整.html'
OUT = SUB / '期末專題.html'
SRCDIR = HERE.parent
W15 = 'week15_寄生蟲黴菌與黴菌毒素.html'
PDF15 = 'pdf/寄生蟲黴菌與黴菌毒素.pdf'

def pg(n, label=None):
    return f'<a class="pdf-link" href="{PDF15}#page={n}">{label or "p." + str(n)}</a>'

def w15(sec, text):
    return f'<a href="{W15}#section-{sec}">{text}</a>'

def table(head, rows):
    return ('<div class="table-wrap"><table><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>' +
            ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')

def mcq(qid, stem, opts, ans, reasons):
    lis = ''.join(f'<li>({k}) {o}</li>' for k, o in zip('ABCD', opts))
    exp = '<br>'.join(f'({k}) {r}' for k, r in zip('ABCD', reasons))
    return f'''<div class="quiz-item"><span class="quiz-type quiz-type-mcq">練習 {qid}</span>
  <div class="quiz-q">{stem}</div>
  <ul class="quiz-options">{lis}</ul>
  <details class="quiz-reveal"><summary></summary><div class="quiz-answer correct">答案：({'ABCD'[ans]})</div><p class="quiz-explain">{exp}</p></details>
</div>'''

def kaogu_toggle(keys):
    groups, _ = kaogu_insert.collect()
    cards = [c for k in keys for c in groups.get(k, [])]
    return kaogu_insert.toggle(cards).replace('完整考卷見<a href="期末考古.html">', '完整考卷見<a href="期末考古.html">')

TOPICS = []

# ── 1 黴菌毒素與產毒黴菌 ───────────────────────────────────────
myco = '''
<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ol>
<li><strong>先分清楚兩件事</strong>：黴菌<strong>病</strong>是黴菌長在豬身上（錢癬、念珠菌）；黴菌<strong>毒素</strong>中毒是豬吃到黴菌在飼料裡產生的毒，豬身上沒有黴菌。</li>
<li><strong>四個屬、八種毒素</strong>：<em>Aspergillus</em>（黃麴、赭麴）、<em>Penicillium</em>（赭麴、citrinin）、<em>Claviceps</em>（麥角）、<em>Fusarium</em>（DON、T-2、DAS、zearalenone；國考另考 fumonisin）。</li>
<li><strong>用標的器官記最快</strong>：肝＝黃麴；腎＝赭麴與 citrinin；末梢血管＝麥角；動情素受體＝zearalenone；不吃與嘔吐＝DON；皮膚黏膜刺激＝T-2、DAS。</li>
<li><strong>有黴不代表有毒，沒看到黴也不代表沒毒</strong>；確診要病理變化＋飼料中驗到毒素（講義 p.133；國考 105-2 #17）。</li>
<li>期末考古 6 題（111 Q2、Q6、Q20、Q28；108 Q8、Q26）全都考「毒素 ↔ 表現」或「毒素 ↔ 黴菌」配對。</li>
</ol></div>

<h3>0. 先看懂名詞</h3>
''' + table(['名詞', '中文（英文）', '白話'], [
    ['黴菌毒素', '黴菌毒素（mycotoxin）', '黴菌在特定溫度、濕度下產生的有毒代謝物；豬吃進含毒的穀物而中毒（p.133）'],
    ['黴菌毒素中毒', 'mycotoxicosis', '吃到毒素造成的病，不會傳染'],
    ['黴菌病', 'mycosis', '黴菌本身感染身體，例如錢癬（ringworm）、念珠菌症（candidiasis）'],
    ['菌核', 'sclerotium', '麥角菌在穀穗上長成的深色長條硬塊，生物鹼就在這裡（p.141）'],
    ['生物鹼', 'alkaloid', '麥角產生的 ergotamine、ergotoxine、ergometrine，會讓平滑肌收縮'],
    ['環氧化物', 'epoxide', '黃麴毒素 B1 在肝臟被代謝成的活性產物，會和 DNA、蛋白質結合 → 肝癌（p.134）'],
    ['DON', '去氧雪腐鐮刀菌烯醇（deoxynivalenol），俗稱嘔吐毒素（vomitoxin）', '<em>Fusarium</em> 的新月毒素之一，豬吃到就不吃、嘔吐'],
    ['T-2、DAS', 'T-2 毒素（T-2 toxin）、二乙酸藨草鐮刀菌烯醇（diacetoxyscirpenol, DAS）', '同屬新月毒素，刺激皮膚與腸胃黏膜'],
    ['新月毒素', 'trichothecenes', 'DON、T-2、DAS 這一群的總稱，抑制蛋白質合成（p.146）'],
    ['F-2 毒素', 'zearalenone（玉米赤黴烯酮）', '長得像動情素（estrogen），結合動情素受體'],
]) + '''

<h3>1. 黴菌 → 毒素 → 打哪裡：一張總表<span class="lv lv-must">必考</span></h3>
''' + table(['黴菌（屬／種）', '產生的毒素', '常見原料', '主要標的', '豬的表現', '出處'], [
    ['<em>Aspergillus flavus</em>、<em>A. parasiticus</em>', '<strong>黃麴毒素（aflatoxin）</strong>B1、B2、G1、G2，<strong>B1 最多也最毒</strong>', '穀物、油籽（收穫前與儲存中都會）', '<strong>肝</strong>', '肝細胞壞死、膽管增生、肝腫大轉為縮小纖維化、腹水黃疸；<strong>免疫抑制</strong>；急性中毒少見', f'{pg(134)}–{pg(135)}'],
    ['<em>Aspergillus ochraceus</em>、<em>Penicillium viridicatum</em>', '<strong>赭麴毒素（ochratoxin）</strong>，<strong>A 型最毒</strong>', '玉米、大麥、黑麥、小麥', '<strong>腎</strong>（近端腎小管）', '腎臟腫大蒼白、生長與飼料效率下降', pg(137)],
    ['<em>Penicillium citrinum</em>', '<strong>citrinin</strong>', '同上（常和赭麴一起出現）', '<strong>腎</strong>', '同赭麴，常一起討論', pg(137)],
    ['<em>Claviceps purpurea</em>（麥角菌）', '<strong>麥角生物鹼</strong>：ergotamine、ergotoxine、ergometrine', '<strong>黑麥、燕麥、小麥</strong>（不是玉米）', '<strong>血管平滑肌</strong>、泌乳素', '血管收縮 → 尾、耳、蹄、後肢末端<strong>壞疽脫落</strong>；抑制泌乳素 → 母豬<strong>無乳</strong>', f'{pg(141)}、{pg(143)}'],
    ['<em>Fusarium graminearum</em>、<em>F. sporotrichioides</em>', '<strong>DON（嘔吐毒素）</strong>', '玉米、小麥等', '採食中樞與腸胃', '<strong>拒食、嘔吐</strong>、生長下降；豬最敏感', f'{pg(145)}–{pg(146)}'],
    ['同上', '<strong>T-2、DAS</strong>', '同上', '皮膚、口腔與腸胃黏膜、淋巴組織', '口腔腸胃<strong>刺激潰瘍</strong>、皮膚刺激、免疫抑制', pg(146)],
    ['<em>Fusarium graminearum</em>', '<strong>zearalenone（F-2）</strong>', '<strong>發霉玉米</strong>、製粒飼料', '<strong>動情素受體</strong>', '女豬外陰紅腫、陰道（直腸）脫出、乳腺早熟；3–10 ppm 在發情中段使母豬乏情；公豬包皮腫大、睪丸變小', f'{pg(150)}–{pg(152)}'],
    ['<em>Fusarium verticillioides</em>（補充）', '<strong>fumonisin</strong>（今年講義沒有）', '玉米', '肺、肝', '豬<strong>肺水腫</strong>、肝毒性（馬是腦白質軟化）', '國考 103-1 #9、109-1 #10'],
]) + '''
<div class="alert alert-info"><div class="alert-label">重點</div><p>兩個要特別注意的「交叉」：<strong>同一個屬會產好幾種效果完全不同的毒</strong>（<em>Fusarium</em> 產 DON、T-2、zearalenone、fumonisin）；<strong>同一種毒可以由不同屬產生</strong>（赭麴毒素由 <em>Aspergillus</em> 和 <em>Penicillium</em> 產生）。所以題目給黴菌屬名時，還要看題幹描述的表現才能選出毒素。</p></div>

<h3>2. 從症狀反查毒素</h3>
''' + table(['看到什麼', '先想', '為什麼不是其他'], [
    ['肝腫大、黃疸、膽管增生；群體免疫力差、一直繼發感染', '<strong>黃麴毒素</strong>', '其他毒素主要不打肝；國考 102-1 #16 陷阱：黃麴毒素是免疫抑制，不是「淋巴結和脾臟腫大」'],
    ['腎臟腫大蒼白、生長慢', '<strong>赭麴毒素 A／citrinin</strong>', '唯一主打腎的一組'],
    ['尾、耳、蹄乾性壞疽脫落；母豬沒奶', '<strong>麥角</strong>', '壞疽是血管平滑肌收縮造成缺血（國考 101-1 #8、113-2 #17）'],
    ['女豬外陰紅腫、陰道脫出、假發情、母豬乏情', '<strong>zearalenone</strong>', '唯一有動情素作用；<strong>不會</strong>造成黃疸或肝病變（國考 107-2 #9、102-2 #8）'],
    ['整群豬突然不吃、嘔吐', '<strong>DON</strong>', 'DON 不造成神經症狀（國考 108-1 #8）'],
    ['口腔、皮膚、腸胃黏膜發炎潰瘍', '<strong>T-2、DAS</strong>', '國考 100-2 #7 答 T-2、HT-2'],
    ['肺水腫（今年講義沒有）', '<strong>fumonisin</strong>（補充）', '只有它打肺'],
]) + '''

<h3>3. 黴菌病和黴菌毒素不要混在一起</h3>
''' + table(['', '黴菌病（mycosis）', '黴菌毒素中毒（mycotoxicosis）'], [
    ['黴菌在哪', '長在豬的皮膚、毛', '長在飼料穀物上，豬身上沒有'],
    ['會不會傳染', '會（接觸傳染）', '不會；換掉飼料就停'],
    ['豬的病原', f'<em>Microsporum nanum</em>（最常見）、<em>Trichophyton mentagrophytes</em>：錢癬；<em>Candida albicans</em>：念珠菌症（{w15("fungal", "第 15 週黴菌病")}）', '上表的四個屬'],
    ['怎麼處理', '環境清潔、治療病豬', '移除或稀釋汙染飼料、換乾淨飼料；zearalenone 可用活性碳或 cholestyramine 減少吸收（p.152）'],
]) + f'''

<h3>4. 診斷與控制（通則）</h3>
<ul>
<li>黴菌只在特定溫度、濕度下產毒：<strong>有黴不代表有毒素，沒看到黴也不代表沒有毒素</strong>（{pg(133)}）。</li>
<li>所以<strong>確診要組織病理＋飼料中驗到毒素殘留</strong>；只分離到黴菌不夠（國考 105-2 #17）。</li>
<li>有些毒素會<strong>經母豬乳汁傳給仔豬</strong>（{pg(133)}）：例如 zearalenone 使哺乳仔豬也出現動情素效應（{pg(152)}）。</li>
<li>控制的核心都一樣：<strong>移除或稀釋汙染飼料、換乾淨飼料</strong>，並改善穀物乾燥與儲存（{pg(146)}、{pg(152)}）。</li>
</ul>
<p>各毒素的完整筆記：{w15("myco", "黃麴、赭麴與 citrinin")}、{w15("ergot", "麥角與新月毒素")}、{w15("zea", "zearalenone 與黴菌毒素一張表")}。</p>

<h3>5. 期末考古怎麼考</h3>
<p>六題都是配對題：陰戶腫大圖 → zearalenone（111 Q2、108 Q2）；名畫〈乞食者〉→ 麥角（111 Q6 問菌核產毒、108 Q8 問麥角生物鹼）；皮膚刺激與嘔吐下痢 → trichothecenes（111 Q20）；肝細胞壞死與膽管增生 → aflatoxin（111 Q28、108 Q26）。</p>
<h4>容易搞混：麥角 vs zearalenone（111 學年 Q6 的陷阱）</h4>
<p>兩個都會影響繁殖、都長在穀物上，考古把它們放在同一題：111 Q6 問麥角，但 A、B、D 三個選項都在描述 zearalenone。逐項對照：</p>
''' + '@@EZ@@' + '''
''' + '@@KAOGU@@' + '''
<h3>6. 國考怎麼考</h3>
<p>常見考法：B1 最毒（98-1 #4）、赭麴 A 型最毒（106-2 #10、98-1 #28）、確診證據（105-2 #17）、麥角壞疽機轉（113-2 #17、101-1 #8）、zearalenone 的動情素作用與「不是它的特徵」（112-2 #13、107-2 #9、102-2 #8）、DON 不造成神經症狀（108-1 #8）、fumonisin 的病變（109-1 #10）。</p>
''' + '@@EXAM@@' + '''
<h3>7. 自己練習</h3>
''' + '\n'.join([
    mcq('1', '某批飼料驗出 <em>Fusarium</em> 汙染。下列何者<strong>不是</strong> <em>Fusarium</em> 產生的毒素？',
        ['Deoxynivalenol（DON）', 'Zearalenone', 'T-2 toxin', 'Ochratoxin A'], 3,
        ['是：<em>Fusarium</em> 的新月毒素（p.145）。', '是：<em>F. graminearum</em> 產生（p.150）。', '是：新月毒素（p.145）。', '不是（本題答案）：赭麴毒素由 <em>Aspergillus ochraceus</em> 與 <em>Penicillium viridicatum</em> 產生（p.137）。']),
    mcq('2', '一群生長豬腎臟腫大蒼白，組織見近端腎小管損傷。飼料中最可能驗到哪一組毒素？',
        ['Aflatoxin B1', 'Ochratoxin A 與 citrinin', 'Zearalenone', 'Ergotamine'], 1,
        ['錯誤：黃麴毒素打肝。', '正確（本題答案）：兩者都是腎毒素，常一起出現（p.137）。', '錯誤：動情素作用。', '錯誤：麥角是血管收縮壞疽。']),
    mcq('3', '母豬分娩後完全沒有乳汁，部分仔豬尾巴末端乾黑壞死。最可能的原因是？',
        ['飼料中的黑麥受麥角菌汙染', '發霉玉米中的 zearalenone', '花生粕中的黃麴毒素', '小麥中的 DON'], 0,
        ['正確（本題答案）：麥角生物鹼抑制泌乳素 → 無乳；血管收縮 → 末端壞疽（p.143）。', '錯誤：zearalenone 是動情素效應，不造成壞疽。', '錯誤：黃麴毒素打肝、免疫抑制。', '錯誤：DON 是拒食、嘔吐。']),
    mcq('4', '下列哪一項證據<strong>最足以</strong>證明豬場發生的是黃麴毒素中毒？',
        ['飼料上看得到大量黴菌', '從飼料分離到 <em>Aspergillus flavus</em>', '肝臟組織病理變化，加上飼料中驗出黃麴毒素', '豬隻食慾下降'], 2,
        ['錯誤：有黴不代表有毒素（p.133）。', '錯誤：分離到黴菌不代表有產毒。', '正確（本題答案）：國考 105-2 #17。', '錯誤：非特異。']),
]) + '\n'

TOPICS.append(('mycotoxin', '黴菌毒素與產毒黴菌：誰產什麼毒、打哪裡', '🌾',
               '四個屬、八種毒素，用標的器官記；黴菌病與黴菌毒素中毒分開', '第 15 週黴菌毒素、黴菌病', '2026-12-24', myco,
               [('week15', 'zea'), ('week15', 'ergot'), ('week15', 'myco')],
               ['獸醫傳染病學:98-1#4', '獸醫傳染病學:106-2#10', '獸醫傳染病學:105-2#17', '獸醫傳染病學:102-1#16', '獸醫傳染病學:113-2#17',
                '獸醫傳染病學:101-1#8', '獸醫傳染病學:112-2#13', '獸醫傳染病學:107-2#9', '獸醫傳染病學:102-2#8', '獸醫傳染病學:108-1#8',
                '獸醫傳染病學:100-2#7', '獸醫傳染病學:109-1#10']))


def notes_index():
    rows, n = [], 0
    for src in sorted(SRCDIR.glob('week*.src')):
        html_name = src.stem + '.html'
        t = src.read_text(encoding='utf-8')
        sec = None
        for ln in t.split('\n'):
            m = re.match(r'@@sec (\w+)\|[^|]*\|([^|]*)\|', ln)
            if m:
                sec, secname = m.group(1), m.group(2)
            s = re.search(r'讀書補充Note - (.*?)</summary>', ln)
            if s and sec:
                n += 1
                rows.append([f'第 {int(src.stem[4:6])} 週', f'<a href="{html_name}#section-{sec}">{secname}</a>', s.group(1)])
    return table(['週次', '節', '讀書補充Note'], rows), n


FOOT = '<footer class="note-footer">內容以本學期講義為主，講義以外的解釋標「補充」。本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>'

def build():
    idx, nn = notes_index()
    lis = ''.join(f'<li><a href="#section-{t[0]}">{t[1]}</a>：{t[3]}（牽涉：{t[4]}；{t[5]}）</li>' for t in TOPICS)
    abstract = f'''<div class="overview"><div class="overview__title overview__title--kp">KEY POINTS</div><ul>
<li>這頁放期末複習時問到、需要<strong>整理成總表或跨章節</strong>的概念，一題一節；只跟單一章節有關的問題，做成該週筆記的黃框讀書補充Note（最後一節有索引，目前 {nn} 則）。</li>
<li>內容以講義為主；講義以外的解釋標「補充」。每節附期末考古原題與國考原題（預設收起，先自己作答）。</li>
</ul></div>
<h3>目前的專題</h3><ol>{lis}</ol>'''
    secs = [('abstract', '這頁怎麼用', '⭐', '總覽', '', abstract)]
    for sid, title, icon, concl, scope, date, body, kao, exams in TOPICS:
        body = body.replace('@@EZ@@', kaogu_insert.K.ERGOT_ZEA).replace('@@KAOGU@@', kaogu_toggle(kao)).replace('@@EXAM@@', exam_block(exams))
        secs.append((sid, title, icon, '專題', f'{concl}（牽涉：{scope}；整理日期 {date}）', body))
    secs.append(('notes', '各週讀書補充Note 索引', '📒', '索引', '', idx))

    num = {s[0]: i + 1 for i, s in enumerate(secs)}
    main = '<main class="pagebody" id="mainContent">\n'
    for sid, title, icon, grp, desc, body in secs:
        d = f'<p class="section-desc">{desc}</p>' if desc else ''
        main += f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{num[sid]}</div><h2>{title}</h2></div>
      {d}
{body}
      {FOOT}
    </div>
'''
    main += '\n  </main>'
    t = TPL.read_text(encoding='utf-8')
    head = t[:t.index('<div class="pagewrap">')]
    tail = t[t.index('</main>') + len('</main>'):]
    head = re.sub(r'<title>.*?</title>', '<title>豬病學：期末專題 - yc._vetalk</title>', head)
    head = head.replace('<span class="current">期末統整</span>', '<span class="current">期末專題</span>')
    head = re.sub(r'<h1 class="page-title">.*?</h1>', '<h1 class="page-title">豬病學期末專題 Final Topics</h1>', head)
    head = re.sub(r'<p class="page-subtitle">.*?</p>', '<p class="page-subtitle">期末複習時問到的跨章節概念集中整理，加上各週讀書補充Note 的索引</p>', head)
    head = re.sub(r'<div class="meta-bar">.*?</div>\n  </div>\n</section>', f'''<div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">豬病學（大四上・期末）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">本學期期末講義與本站第 9–15 週筆記、期末考古、歷屆國考；講義以外的解釋標「補充」</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-24</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">{len(TOPICS)} 個專題</div></div>
    </div>
  </div>
</section>''', head, flags=re.S)
    toc = '<div class="pagewrap">\n  <nav class="toc">\n'
    last = None
    for sid, title, icon, grp, _, _ in secs:
        if grp != last:
            style = '' if last is None else ' style="margin-top:8px;"'
            toc += f'    <div class="section-label"{style}>{grp}</div>\n'; last = grp
        act = ' class="active"' if sid == 'abstract' else ''
        toc += f'''    <a{act} onclick="showSection('{sid}')" id="nav-{sid}"><span class="nav-icon">{icon}</span> {title.split('：')[0]}</a>\n'''
    toc += '  </nav>\n\n  '
    names_js = 'const SECTION_NAMES = {\n' + ''.join(f"  '{s[0]}': '{s[1].split('：')[0]}',\n" for s in secs) + '};'
    tail = re.sub(r'const SECTION_NAMES = \{.*?\};', names_js, tail, flags=re.S)
    html = head + toc + main + tail
    OUT.write_text(html, encoding='utf-8')
    ids = re.findall(r'\sid="([^"]+)"', html)
    print('sections', [s[0] for s in secs], '| dup', {x for x in ids if ids.count(x) > 1} or 'none',
          '| details', html.count('<details'), html.count('</details>'), '| notes', nn)


if __name__ == '__main__':
    build()
