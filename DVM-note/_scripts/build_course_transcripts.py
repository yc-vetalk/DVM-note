#!/usr/bin/env python3
"""課堂錄音的「逐字稿閱讀版」：版面與互動沿用 FASAVA（build_fasava_transcripts.py 的 TEMPLATE／Fixer），
只是來源、輸出位置與麵包屑換成課程。

設定檔：DVM-note/_scripts/course_transcripts/*.json，欄位
  src_dir    逐字稿與錄音所在資料夾（相對於 Desktop/（repo 的上兩層），在 repo 外、不進 git）
  transcript mlx-whisper 逐字稿（[H:MM:SS] 一行一句）     audio  錄音檔名（.m4a）
  out_dir    輸出資料夾（相對 repo 根目錄，例如 DVM-note/大四上/獸醫臨床及影像診斷學/逐字稿）
  crumb      [文字, 相對 out_dir 的連結]（例如 ["獸醫臨床及影像診斷學", "../index.html"]）
  note       筆記頁（相對 out_dir）       pdfs  {key: [相對 out_dir 的 PDF 路徑, "講義：說明"]}
  title / en / speaker / when / chapters / fixes / lang 與 FASAVA 設定檔相同
    chapters：[起始時間, 章名, 筆記節 id, [[pdf key, 起頁, 迄頁]], 中文提要]
    redact：選填，要遮掉的字串（例如同學姓名），直接換成「（同學）」，不列在校正表
    range：選填 ["0:00:00", "0:52:48"]，同一份錄音拆成多頁時只取這段時間
    fixes：[正規式, 改成, ("guess")]
錄音：放在 out_dir/錄音/（隨 repo 上傳，網站上可播放；2026-12-17 使用者同意）。
  audio_public: false → 錄音只放本機：out_dir/錄音/ 會放一個 .gitignore（忽略整個資料夾），網站上只有文字，頁面顯示「錄音只放在本機」（2026-12-23 大外起）。
用法：python3 DVM-note/_scripts/build_course_transcripts.py [設定檔 …]（不給就全部重建）"""
import glob, json, os, re, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_fasava_transcripts as F  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
DESK = os.path.dirname(os.path.dirname(REPO))   # repo 在 Desktop/DVM/上群


def url(p):
    return '/'.join(urllib.parse.quote(x) for x in p.split('/'))


def build(spec_path):
    spec = json.load(open(spec_path, encoding='utf-8'))
    src = os.path.join(DESK, spec['src_dir'])
    segs = F.load_segments(os.path.join(src, spec['transcript']))
    if 'range' in spec:   # 同一份錄音拆成多頁：只取 [起, 迄) 秒的句子
        lo, hi = [F.secs(x) for x in spec['range']]
        segs = [x for x in segs if lo <= x[0] < hi]
    for name in spec.get('redact', []):   # 同學姓名等個資：轉寫前直接遮掉，不進校正表、不留原文提示
        segs = [[t, x.replace(name, '（同學）')] for t, x in segs]
    fixer = F.Fixer(spec['fixes'])
    out_dir = os.path.join(REPO, spec['out_dir'])
    os.makedirs(out_dir, exist_ok=True)
    # 錄音放在 out_dir/錄音/（2026-12-17 使用者同意上傳，隨 repo 公開）；沒有就從 src_dir 複製
    import shutil
    adir = os.path.join(out_dir, '錄音'); os.makedirs(adir, exist_ok=True)
    if not os.path.exists(os.path.join(adir, spec['audio'])):
        shutil.copy2(os.path.join(src, spec['audio']), adir)
    public = spec.get('audio_public', True)
    if not public:
        gi = os.path.join(adir, '.gitignore')
        if not os.path.exists(gi):
            open(gi, 'w').write('# 錄音只放本機，不上傳（使用者 2026-12-23 指示）\n*\n!.gitignore\n')
    up = os.path.relpath(REPO, out_dir) + '/'
    note = url(spec['note'])
    chapters = [[F.secs(c[0])] + c[1:] for c in spec['chapters']]
    esc = F.esc

    def pdf_links(pages):
        out = []
        for key, a, b in pages:
            f, label = spec['pdfs'][key]
            short = label.split('：')[0]
            out.append(f'<a class="pdf-link" href="{url(f)}#page={a}" data-label="{esc(short)} p.{a}" target="_blank" rel="noopener">'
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
        toc.append(f'<a href="#{cid}" data-ch="{cid}"><span class="toc-t">{F.hms(start)}</span>{esc(title)}</a>')
        meta = [f'<button type="button" class="tx-t" data-t="{start}">▶ {F.hms(start)}</button>']
        if pages:
            meta.append(pdf_links(pages))
        meta.append(f'<a href="{note}#section-{sec}">筆記這一節 ↗</a>')
        body.append(f'<section class="tx-ch" id="{cid}"><div class="tx-head"><span class="tx-num">{ci + 1}</span><h2>{esc(title)}</h2></div>'
                    f'<p class="tx-meta">{"｜".join(meta)}</p>'
                    f'<div class="tx-zh"><b>中文提要</b>{esc(zh)}</div>')
        paras, cur = [], []
        for t, text in part:   # 中文沒有標點：累積約 200 字斷一段
            if cur and sum(len(x[1]) for x in cur) > 200:
                paras.append(cur); cur = []
            cur.append([t, text])
        if cur:
            paras.append(cur)
        for p in paras:
            spans = '　'.join(f'<span class="seg" data-t="{t}">{fixer(x)}</span>' for t, x in p)
            body.append(f'<p class="tx-p" id="t{p[0][0]}"><button type="button" class="tx-t" data-t="{p[0][0]}">{F.hms(p[0][0])}</button>{spans}</p>')
        body.append('</section>')

    fixes = sorted(((c, r) for c, r in zip(fixer.count, spec['fixes']) if c), key=lambda x: -x[0])
    def shown(p):
        return re.sub(r'\\[bs]\+?', ' ', p).replace('\\', '').strip()
    fix_rows = ''.join(f'<tr><td>{esc(shown(r[0]))}</td><td>{esc(r[1])}{"（推測）" if len(r) > 2 else ""}</td><td>{c}</td></tr>'
                       for c, r in fixes)
    tpl = F.TEMPLATE.replace('<a href="{fasava}">FASAVA 2026 課表</a>', '<a href="{fasava}">{crumb}</a>')
    if public:
        tpl = (tpl.replace('錄音只放在本機，公開網站只有文字。', '點時間或句子可以從那裡開始播放錄音。轉錄錯字很多，請以筆記頁整理過的內容為準。')
               .replace('錄音只放在本機，這裡只能讀文字；要邊聽邊看，請在自己的電腦用「開啟筆記網站.command」開啟。', '錄音載入失敗，這裡只能讀文字；請重新整理頁面再試一次。'))
    else:
        tpl = (tpl.replace('錄音只放在本機，公開網站只有文字。', '錄音只放在本機，公開網站只有文字；轉錄錯字很多，請以筆記頁整理過的內容為準。')
               .replace('錄音只放在本機，這裡只能讀文字；要邊聽邊看，請在自己的電腦用「開啟筆記網站.command」開啟。', '錄音只放在本機，網站上只能讀文字；在自己的電腦用「開啟筆記網站.command」開啟就可以邊聽邊看。'))
    tpl = (tpl
           .replace('逐字稿為講者演講內容的自動轉錄，僅供個人複習；未經講者同意請勿公開或轉傳。',
                    '逐字稿為老師上課內容的自動轉錄（含錯字），僅供個人複習；未經老師同意請勿轉傳。'))
    page = tpl.format(
        title=esc(spec['title']), en=esc(spec['en']), speaker=esc(spec['speaker']), when=esc(spec['when']),
        note=note, fasava=url(spec['crumb'][1]), crumb=esc(spec['crumb'][0]),
        audio='錄音/' + url(spec['audio']), toc=''.join(toc), body='\n'.join(body), fix_rows=fix_rows,
        nfix=sum(c for c, _ in fixes), nrule=len(fixes), css=up + '上群AH/assets/pdf-panel.js', nseg=len(segs),
        dur=F.hms(segs[-1][0]) if segs else '0:00:00')
    out = os.path.join(out_dir, os.path.splitext(os.path.basename(spec_path))[0] + '_逐字稿閱讀版.html')
    open(out, 'w', encoding='utf-8').write(page)
    unused = [r[0] for c, r in zip(fixer.count, spec['fixes']) if not c]
    print(f'{spec["title"]}：{len(chapters)} 章、{len(segs)} 句、校正 {sum(c for c, _ in fixes)} 處 → {os.path.relpath(out, REPO)}')
    if unused:
        print('  沒有用到的校正規則：', unused)


if __name__ == '__main__':
    for s in sys.argv[1:] or sorted(glob.glob(os.path.join(HERE, 'course_transcripts', '*.json'))):
        build(s)
