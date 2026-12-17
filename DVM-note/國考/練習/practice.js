/* 國考題庫練習系統：?s=考科&m=read|exam|practice（&p=年-次；依章節讀可加 &u=單元名稱、&k=關鍵字，給筆記頁連回題庫用）
   資料：data/<考科>.js（由 讀書筆記/scripts/exam_scraper/bank.py site 產生，勿手改）
   紀錄：localStorage「vetbank:<考科>」，可匯出／匯入 JSON（手機與電腦不會自動同步） */
(function () {
  const P = new URLSearchParams(location.search);
  const SUBJ = P.get('s') || '獸醫傳染病學';
  const MODE = ['read', 'exam', 'practice'].includes(P.get('m')) ? P.get('m') : 'read';
  const MODE_NAME = { read: '依章節讀', exam: '整份試卷', practice: '練習' };
  const ROOT = document.getElementById('pk-root');
  const BYID = {};
  const ABCD = 'ABCD';

  // ---------- 各科分組設定（第一層、第二層） ----------
  const CONF = {
    '獸醫傳染病學': {
      g1: ['豬', '禽', '反芻', '馬', '犬貓', '水產', '兔齧齒', '多宿主', '總論', '未分類'],
      g2: ['病毒', '細菌', '特殊菌', '真菌', '寄生蟲', '普利昂', '總論', '未標'],
      g2name: { 特殊菌: '黴漿菌／立克次體／披衣菌', 未標: '尚未標病原' },
      group(q) {
        if (q.tg) { const c = q.tg.ch.split(';')[0].split('-'); return [c[1], c[2], false]; }
        return [q.auto || '未分類', '未標', true];
      },
    },
  };
  // 其他五科：章節代碼見 國考專區/詳解與標籤規格_草稿.md；還沒寫標籤的題歸「未分章」，先用物種篩選
  function codeConf(g1, g1name, g2of, g2name) {
    return {
      g1: g1.concat(['未分章']), g1name, g2: [], g2name: g2name || {},
      group(q) { if (!q.tg) return ['未分章', '', true]; const c = q.tg.ch.split(';')[0]; return [g1.find(k => c.startsWith(k)) || '未分章', g2of(c), false]; },
    };
  }
  Object.assign(CONF, {
    '獸醫病理學': codeConf(['P1', 'P2'], { P1: '通論', P2: '各論' }, c => c, {
      'P1.1': '變性及死亡', 'P1.2': '色素及礦物質沉積', 'P1.3': '發育異常', 'P1.4': '循環障礙', 'P1.5': '炎症、癒合及免疫病理', 'P1.6': '腫瘤',
      'P2.1': '心血管', 'P2.2': '呼吸', 'P2.3': '消化', 'P2.4': '泌尿', 'P2.5': '神經及感官', 'P2.6': '皮膚', 'P2.7': '骨骼肌肉', 'P2.8': '生殖', 'P2.9': '內分泌', 'P2.10': '造血及淋巴' }),
    '獸醫藥理學': codeConf(['M01', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11'],
      { M01: '總論', M02: '自主神經', M03: '中樞神經與麻醉', M04: '抗微生物', M05: '心血管', M06: 'Autacoids／抗發炎／胃腸', M07: '利尿與體液', M08: '內分泌與類固醇', M09: '抗癌', M10: '毒理與殘留', M11: '營養藥理' },
      c => c.split('/')[1] || ''),
    '獸醫實驗診斷學': codeConf(['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11'],
      { L01: '檢體與總論', L02: '血液學', L03: '蛋白脂質醣', L04: '肝膽與酵素', L05: '消化', L06: '肌肉', L07: '泌尿', L08: '內分泌', L09: '體液電解質酸鹼', L10: '細胞學', L11: '其他' },
      c => c, { L02a: '紅血球與貧血', L02b: '白血球', L02c: '止血與凝血', L02d: '血型與輸血' }),
    // 普通疾病學（規格第 9 節）：G1 大動物／G2 小動物／G3 產科／技術篇 → 讀書單元（物種群・系統）；未標的題依試卷區塊自動分
    '獸醫普通疾病學': {
      g1: ['G2', 'G1', 'G3', '技術', '未分章'], g1name: { G1: '大動物', G2: '小動物', G3: '產科與繁殖', 技術: '技術篇（麻醉、影像）' },
      g2: [], dyn: true, g2label: '單元', g2name: {},
      group(q) {
        if (q.tg) { const c = q.tg.ch.split(';')[0].split('-'); return [c[0], c.slice(1).join('・'), false]; }
        return [q.ablk || '未分章', '', true];
      },
    },
    '獸醫公共衛生學': codeConf(['H1', 'H2', 'H3', 'H4', 'H5'], { H1: '流行病學', H2: '公衛行政', H3: '畜產品衛生', H4: '人畜共通', H5: '環境衛生' }, c => c,
      { H1a: '研究設計與指標', H1b: '診斷試驗', H1c: '統計與抽樣', H1d: '疫學調查', H3a: '乳', H3b: '肉與屠宰', H3c: '蛋', H3d: '水產品', H3e: '食品中毒與殘留' }),
  });
  const DEF = { g1: [], g2: [], g2name: {}, group: q => [q.tg ? q.tg.ch.split(';')[0] : '未分章', '', !q.tg] };
  const C = CONF[SUBJ] || DEF;
  const SP_ORDER = ['犬', '貓', '牛', '羊', '豬', '馬', '禽', '兔齧齒', '特寵', '水產', '人', '通論'];
  const spOf = q => q.tg ? q.tg.sp : (q.asp || []);   // 標籤優先，沒有標籤用程式自動判斷
  const MARKS = ['注意', '外科', '麻醉', '影像'];   // 注意＝整理者標的爭議題（官方答案與新文獻不同、題目用字有問題），原因寫在詳解
  const mkMatch = (q, f) => !f.mk.size || !!(q.tg && q.tg.mk && q.tg.mk.some(x => f.mk.has(x)));
  const g2List = cnt => C.g2.length ? C.g2 : (C.dyn ? Object.keys(cnt).filter(Boolean).sort((a, b) => a.localeCompare(b, 'zh-Hant')) : []);

  // ---------- 紀錄 ----------
  const KEY = 'vetbank:' + SUBJ;
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.q = S.q || {}; S.star = S.star || {}; S.note = S.note || {}; S.exams = S.exams || [];   // note：自己寫的筆記 {x: 文字, t: 時間}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  function record(id, ok) {
    const r = S.q[id] || { c: 0, w: 0, s: 0 };
    if (ok) { r.c++; r.s++; } else { r.w++; r.s = 0; }
    r.l = ok ? 1 : 0;   // 最後一次結果
    r.t = Date.now(); S.q[id] = r; save();
  }
  const inWrong = id => { const r = S.q[id]; return !!(r && r.w > 0 && r.s < 2); };   // 錯過、且之後還沒連續答對 2 次
  // 作答狀態篩選：all 全部／new 還沒做過／done 做過的／wrong 錯題本／star 星號
  function stMatch(id, st) {
    if (st === 'new') return !S.q[id];
    if (st === 'done') return !!S.q[id];
    if (st === 'wrong') return inWrong(id);
    if (st === 'star') return !!S.star[id];
    if (st === 'note') return !!S.note[id];
    if (st === 'mine') return !!(S.star[id] || S.note[id]);
    return true;
  }

  // ---------- 小工具 ----------
  function el(tag, attrs, kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
    }
    [].concat(kids == null ? [] : kids).forEach(c => n.append(c instanceof Node ? c : String(c)));
    return n;
  }
  const label = id => { const m = id.match(/^(\d+)-(\d)#(\d+)$/); return m ? `${m[1]} 年第${m[2] === '1' ? '一' : '二'}次・第 ${m[3]} 題` : id; };
  const paperOf = id => id.split('#')[0];
  const yearOf = id => +id.split('-')[0];
  const correctSet = q => (!q.a ? null : q.a === '#' ? ABCD : q.a.replace(/[^ABCD]/g, ''));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const url = (m, extra) => `?s=${encodeURIComponent(SUBJ)}&m=${m}` + (extra || '');

  // ---------- 題目卡片 ----------
  function expBlock(q) {
    const cs = correctSet(q) || '';
    const d = el('div', { class: 'pk-exp' });
    d.append(el('p', {}, el('b', {}, '官方答案：' + (q.a === '#' ? '一律給分' : (q.a || '官方答案缺')))));
    if (q.note) d.append(el('p', {}, '原卷更正註記：' + q.note));
    if (q.e) {
      d.append(el('p', {}, q.e[0]));
      const ol = el('ol');
      q.e.slice(1).forEach((t, i) => ol.append(el('li', { class: cs.includes(ABCD[i]) ? 'ans' : '' }, t)));
      d.append(ol);
      if (q.eq) d.append(el('p', { class: 'pk-muted' }, '同 ' + label(q.eq) + '（詳解共用）'));
    } else d.append(el('p', { class: 'pk-muted' }, '這題還沒有詳解，之後會補上。'));
    if (q.tg && q.tg.kw) d.append(el('div', { class: 'kw' }, '關鍵詞：' + q.tg.kw.replace(/;/g, '、')));
    if (q.lk) d.append(noteLinks(q.lk, '相關筆記'));
    d.append(myNote(q));
    return d;
  }
  // 自己的筆記：存在這個瀏覽器（S.note），跟著匯出／匯入
  function myNote(q) {
    const cur = S.note[q.id];
    const ta = el('textarea', { class: 'pk-note', rows: '3', placeholder: '寫下自己的注意事項、記憶點或疑問（自動儲存）' });
    ta.value = cur ? cur.x : '';
    ta.addEventListener('input', () => {
      const v = ta.value.trim();
      if (v) S.note[q.id] = { x: ta.value, t: Date.now() }; else delete S.note[q.id];
      clearTimeout(ta._t); ta._t = setTimeout(save, 400);
    });
    const d = el('details', { class: 'pk-mynote' }, [el('summary', {}, cur ? '我的筆記' : '＋ 寫自己的筆記'), ta]);
    if (cur) d.open = true;
    return d;
  }
  // 題目 ↔ 筆記連結（國考專區/連結/<科>.tsv，由 bank.py site 寫進資料）；另開分頁，不打斷作答
  function noteLinks(ls, title) {
    return el('div', { class: 'pk-links' }, [el('span', { class: 'lbl' }, title + '：')].concat(
      ls.map(([h, n]) => el('a', { href: h, target: '_blank', rel: 'noopener' }, n))));
  }
  // 作答狀態標籤：未做過／上次答對／上次答錯／錯題本，加上次數與最後日期
  function statusTag(id) {
    const r = S.q[id];
    if (!r) return el('span', { class: 'pk-tag st-new' }, '未做過');
    const last = r.l != null ? r.l : (r.s > 0 ? 1 : 0);
    const d = r.t ? new Date(r.t) : null;
    const when = d ? `・${d.getMonth() + 1}/${d.getDate()}` : '';
    const head = inWrong(id) ? '錯題本' : last ? '上次答對' : '上次答錯';
    return el('span', { class: 'pk-tag ' + (last ? 'st-ok' : 'st-no'), title: `答對 ${r.c} 次、答錯 ${r.w} 次` }, `${head}・做過 ${r.c + r.w} 次（錯 ${r.w}）${when}`);
  }
  function metaRow(q, n, bare) {   // bare：考試中不顯示分類標籤，避免提示答案
    const [g1, g2, auto] = C.group(q);
    const m = el('div', { class: 'pk-meta' }, [n ? el('span', {}, '#' + n) : '', el('span', {}, label(q.id))]);
    const g1n = C.g1name && C.g1name[g1] ? `${g1} ${C.g1name[g1]}` : g1;
    if (g1 && !bare && g1 !== '未分章') m.append(el('span', { class: 'pk-tag' + (auto ? ' auto' : '') }, (auto ? '自動分類：' : '') + g1n + (g2 && !auto ? '・' + (C.g2name[g2] || g2) : '')));
    if (!q.tg && q.asp && !bare && !q.auto) m.append(el('span', { class: 'pk-tag auto' }, '自動物種：' + q.asp.join('、')));
    if (q.tg && !bare) {
      (q.tg.mk || []).forEach(x => m.append(el('span', { class: 'pk-tag ' + (x === '注意' ? 'warn' : 'nt'), title: x === '注意' ? '有爭議或易混淆，看詳解說明' : '' }, x === '注意' ? '⚠ 注意' : x)));
      if (q.tg.ty) m.append(el('span', { class: 'pk-tag' }, q.tg.ty));
      if (q.tg.nt && !['非法定', '待查'].includes(q.tg.nt)) m.append(el('span', { class: 'pk-tag nt' }, q.tg.nt + '動物傳染病'));
    }
    m.append(statusTag(q.id));
    if (S.note[q.id]) m.append(el('span', { class: 'pk-tag mine' }, '有我的筆記'));
    const star = el('button', { class: 'pk-star' + (S.star[q.id] ? ' on' : ''), title: '標記這題', type: 'button' }, S.star[q.id] ? '★' : '☆');
    star.addEventListener('click', () => { if (S.star[q.id]) delete S.star[q.id]; else S.star[q.id] = 1; save(); star.className = 'pk-star' + (S.star[q.id] ? ' on' : ''); star.textContent = S.star[q.id] ? '★' : '☆'; });
    m.append(star);
    return m;
  }
  // how：'answer'＝點選即判分（read／practice）；'exam'＝只記選擇，交卷才判分
  function card(q, n, how, onDone) {
    const c = el('div', { class: 'pk-card' });
    let meta = metaRow(q, n, how === 'exam');
    c.append(meta);
    const h = q.ctx && BYID[q.ctx];
    if (h) {   // 題組：「承上題」可展開看題組第一題的題目與附圖
      const d = el('details', { class: 'pk-ctx' }, [el('summary', {}, `題組：看 ${label(h.id)} 的題目${h.img ? '與附圖' : ''}`), el('p', { class: 'pk-q' }, h.q)]);
      if (h.img) d.append(el('img', { class: 'pk-img', src: h.img, alt: '題組附圖', loading: 'lazy' }));
      c.append(d);
    }
    c.append(el('p', { class: 'pk-q' }, q.q));
    if (q.img) c.append(el('img', { class: 'pk-img', src: q.img, alt: '題目附圖', loading: 'lazy' }));
    else if (q.pg) c.append(el('p', { class: 'pk-pg' }, `⚠ 原卷第 ${q.pg} 頁可能有圖或表`));
    const opts = el('div', { class: 'pk-opts' });
    const btns = q.o.map((t, i) => el('button', { class: 'pk-opt', type: 'button' }, `${ABCD[i]}. ${t}`));
    btns.forEach(b => opts.append(b));
    c.append(opts);
    const cs = correctSet(q);
    let done = false;
    function reveal(pick, rec) {
      if (done) return; done = true;
      btns.forEach((b, i) => { b.disabled = true; if (cs && cs.includes(ABCD[i])) b.classList.add('right'); });
      if (pick != null && cs && !cs.includes(ABCD[pick])) btns[pick].classList.add('wrong');
      if (pick != null && cs) { const ok = cs.includes(ABCD[pick]); c.classList.add(ok ? 'ok' : 'no'); if (rec) { record(q.id, ok); const m2 = metaRow(q, n); meta.replaceWith(m2); meta = m2; } }
      c.append(expBlock(q));
      if (det) det.remove();
      if (onDone) onDone(pick, cs ? (pick != null && cs.includes(ABCD[pick])) : null);
    }
    let det = null;
    if (how === 'answer') {
      btns.forEach((b, i) => b.addEventListener('click', () => reveal(i, true)));
      det = el('details', { class: 'pk-reveal' }, el('summary', {}, '不作答，直接看答案'));
      det.addEventListener('toggle', () => det.open && reveal(null, false));
      c.append(det);
    } else {
      c.pick = null;
      btns.forEach((b, i) => b.addEventListener('click', () => { if (done) return; btns.forEach(x => x.classList.remove('pick')); b.classList.add('pick'); c.pick = i; if (onDone) onDone(i, undefined); }));
      c.grade = () => { const p = c.pick; const m2 = metaRow(q, n); meta.replaceWith(m2); meta = m2; done = false; btns.forEach(x => x.classList.remove('pick')); onDone = null; reveal(p, p != null); return p; };
    }
    return c;
  }

  // ---------- 篩選 ----------
  function chips(values, selected, counts, names, onChange) {
    const row = el('div', { class: 'pk-row' });
    values.forEach(v => {
      if (counts && !counts[v]) return;
      const b = el('button', { class: 'pk-chip' + (selected.has(v) ? ' on' : ''), type: 'button' }, [names && names[v] || v, counts ? el('small', {}, counts[v]) : '']);
      b.addEventListener('click', () => { selected.has(v) ? selected.delete(v) : selected.add(v); b.classList.toggle('on'); onChange(); });
      row.append(b);
    });
    return row;
  }
  const countBy = (qs, f) => qs.reduce((o, q) => { [].concat(f(q)).forEach(k => { if (k) o[k] = (o[k] || 0) + 1; }); return o; }, {});
  const textOf = q => (q.q + ' ' + q.o.join(' ') + ' ' + (q.tg ? q.tg.kw : '') + ' ' + (q.e ? q.e.join(' ') : '')).toLowerCase();

  // 年份範圍：起訖下拉＋近 5／10 年、全部（f.y0／f.y1）
  function yearRange(Q, f, onChange) {
    const years = [...new Set(Q.map(q => yearOf(q.id)))].sort((a, b) => a - b);
    const first = years[0], last = years[years.length - 1];
    f.y0 = first; f.y1 = last;
    const ysel = v => { const s = el('select', { class: 'pk-select' }); years.forEach(y => s.append(el('option', { value: y }, y + ' 年'))); s.value = v; return s; };
    const s0 = ysel(f.y0), s1 = ysel(f.y1);
    const set = (a, b) => { f.y0 = Math.min(a, b); f.y1 = Math.max(a, b); s0.value = f.y0; s1.value = f.y1; onChange(); };
    s0.addEventListener('change', () => set(+s0.value, f.y1)); s1.addEventListener('change', () => set(f.y0, +s1.value));
    const quick = (t, a) => { const b = el('button', { class: 'pk-chip', type: 'button' }, t); b.addEventListener('click', () => set(a, last)); return b; };
    return el('span', { class: 'pk-row' }, [s0, '到', s1, quick('近 5 年', last - 4), quick('近 10 年', last - 9), quick('全部', first)]);
  }
  function stSelect(Q, onChange) {
    const s = el('select', { class: 'pk-select' });
    const n = st => Q.filter(q => stMatch(q.id, st)).length;
    [['all', '全部題目'], ['new', `還沒做過（${n('new')}）`], ['done', `做過的（${n('done')}）`], ['wrong', `錯題本（${n('wrong')}）`], ['star', `星號標記（${n('star')}）`], ['note', `我寫了筆記（${n('note')}）`], ['mine', `我標注的（星號或筆記，${n('mine')}）`]].forEach(([v, t]) => s.append(el('option', { value: v }, t)));
    s.addEventListener('change', () => onChange(s.value));
    return s;
  }
  const inYears = (q, f) => { const y = yearOf(q.id); return y >= f.y0 && y <= f.y1; };

  // ---------- 模式一：依章節讀 ----------
  function modeRead(Q) {
    const g1c = countBy(Q, q => C.group(q)[0]), g2c = countBy(Q, q => C.group(q)[1]);
    const f = { g1: new Set([(C.g1.length ? C.g1 : Object.keys(g1c)).find(k => g1c[k]) || '']), g2: new Set(), mk: new Set(), sp: new Set(), kw: '', onlyE: false, y0: 0, y1: 999, st: 'all' };
    const pu = P.get('u'), pk = (P.get('k') || '').trim();
    if (pu && g2c[pu]) { f.g2.add(pu); f.g1 = new Set(Q.filter(q => C.group(q)[1] === pu).map(q => C.group(q)[0])); }
    if (pk) f.kw = pk.toLowerCase();
    const UL = (window.QLINKS || {})[SUBJ] || {};
    const panel = el('div', { class: 'pk-panel' });
    const unitBox = el('div');
    const list = el('div');
    let shown = 0, cur = [];
    const more = el('button', { class: 'pk-btn pk-more', type: 'button' }, '載入更多');
    more.addEventListener('click', () => page());
    function page() {
      cur.slice(shown, shown + 30).forEach((q, i) => list.append(card(q, shown + i + 1, 'answer')));
      shown = Math.min(shown + 30, cur.length);
      more.style.display = shown < cur.length ? '' : 'none';
    }
    function run() {
      cur = Q.filter(q => {
        const [g1, g2] = C.group(q);
        if (f.g1.size && !f.g1.has(g1)) return false;
        if (f.g2.size && !f.g2.has(g2)) return false;
        if (f.sp.size && !spOf(q).some(x => f.sp.has(x))) return false;
        if (!mkMatch(q, f)) return false;
        if (f.onlyE && !q.e) return false;
        if (!inYears(q, f)) return false;
        if (!stMatch(q.id, f.st)) return false;
        if (f.kw && !textOf(q).includes(f.kw)) return false;
        return true;
      });
      const [a, b] = [C.g2, C.g1];
      const g2o = q => { const g = C.group(q)[1]; const i = a.indexOf(g); return i >= 0 ? String(i).padStart(3, '0') : g; };
      const dz = q => (q.tg && q.tg.kw ? q.tg.kw.split(';')[0] : '\uffff');   // 單元內同一個病排在一起（關鍵詞第一個＝疾病）
      cur.sort((x, y) => g2o(x).localeCompare(g2o(y), 'zh-Hant') || dz(x).localeCompare(dz(y), 'zh-Hant') || (yearOf(y.id) - yearOf(x.id)) || x.id.localeCompare(y.id, undefined, { numeric: true }));
      list.innerHTML = ''; shown = 0; unitBox.innerHTML = '';
      const chs = new Set(cur.map(q => q.tg ? q.tg.ch.split(';')[0] : ''));   // 只選到一個單元時，列出整個單元的筆記
      if (f.g2.size === 1 && chs.size === 1 && UL[[...chs][0]]) unitBox.append(noteLinks(UL[[...chs][0]], '這個單元的筆記'));
      list.append(el('p', { class: 'pk-muted' }, `共 ${cur.length} 題（同章節內依${C.g2label || '病原'}分組，同一個病排在一起，新年份在前）。點選項作答，或展開「直接看答案」。`));
      page();
    }
    panel.append(el('h2', {}, '選章節'));
    if (C.g1.length) panel.append(el('div', { class: 'pk-row' }, el('span', { class: 'lbl' }, CONF[SUBJ] === C && SUBJ === '獸醫傳染病學' ? '動物／章' : '章（可複選）')), chips(C.g1, f.g1, g1c, C.g1name, run));
    else panel.append(chips(Object.keys(g1c).sort(), f.g1, g1c, null, run));
    const g2vals = g2List(g2c);
    if (g2vals.length) panel.append(el('div', { class: 'pk-row' }, el('span', { class: 'lbl' }, (C.g2label || '病原') + '（可不選）')), chips(g2vals, f.g2, g2c, C.g2name, run));
    const spc = countBy(Q, spOf);
    panel.append(el('div', { class: 'pk-row' }, [el('span', { class: 'lbl' }, '物種（可不選）'), chips(SP_ORDER, f.sp, spc, null, run)]));
    const mkc = countBy(Q, q => q.tg && q.tg.mk || []);
    if (Object.keys(mkc).length) panel.append(el('div', { class: 'pk-row' }, [el('span', { class: 'lbl' }, '標記（可不選）'), chips(MARKS, f.mk, mkc, null, run)]));
    const kw = el('input', { class: 'pk-input', type: 'search', placeholder: '關鍵字（題目、選項、詳解）', value: pk });
    kw.addEventListener('input', () => { f.kw = kw.value.trim().toLowerCase(); clearTimeout(kw._t); kw._t = setTimeout(run, 250); });
    panel.append(el('div', { class: 'pk-row' }, [el('span', { class: 'lbl' }, '作答狀態'), stSelect(Q, v => { f.st = v; run(); })]));
    const oe = el('label', {}, [el('input', { type: 'checkbox' }), ' 只看有詳解的題']);
    oe.firstChild.addEventListener('change', e => { f.onlyE = e.target.checked; run(); });
    panel.append(el('div', { class: 'pk-row' }, [el('span', { class: 'lbl' }, '年份'), yearRange(Q, f, run)]));
    panel.append(el('div', { class: 'pk-row' }, [kw, oe]));
    if (Q.some(q => q.auto)) panel.append(el('p', { class: 'pk-muted' }, '虛線框的「自動分類」是程式依題目關鍵字先分的，寫詳解時會逐題確認並補上病原分類。'));
    ROOT.append(panel, unitBox, list, more);
    run();
  }

  // ---------- 模式二：整份試卷 ----------
  function modeExam(Q) {
    const papers = [...new Set(Q.map(q => paperOf(q.id)))].sort((a, b) => yearOf(b + '#') - yearOf(a + '#') || b.localeCompare(a));
    const p = P.get('p');
    if (!p || !papers.includes(p)) {
      ROOT.append(el('div', { class: 'pk-panel' }, [el('h2', {}, '選一份試卷'), el('p', { class: 'pk-muted' }, '80 題一次作答、計時，交卷後計分並顯示全部詳解。作答結果會記進錯題本。')]));
      const g = el('div', { class: 'pk-grid' });
      papers.forEach(pp => {
        const last = S.exams.filter(x => x.p === pp).slice(-1)[0];
        const [y, b] = pp.split('-');
        g.append(el('a', { href: url('exam', '&p=' + pp) }, [`${y} 年第${b === '1' ? '一' : '二'}次`, el('small', {}, (last ? `上次 ${last.score} 分・` : '') + `做過 ${Q.filter(q => paperOf(q.id) === pp && S.q[q.id]).length}/80 題`)]));
      });
      ROOT.append(g);
      return;
    }
    const qs = Q.filter(q => paperOf(q.id) === p);
    const t0 = Date.now();
    const bar = el('div', { class: 'pk-bar' });
    const cnt = el('span', {}, `已作答 0 / ${qs.length}`), clock = el('span', {}, '00:00'), prog = el('div', { class: 'prog' }, el('i'));
    const submit = el('button', { class: 'pk-btn primary', type: 'button' }, '交卷');
    bar.append(cnt, prog, clock, submit);
    const cards = [];
    const upd = () => { const n = cards.filter(c => c.pick != null).length; cnt.textContent = `已作答 ${n} / ${qs.length}`; prog.firstChild.style.width = (100 * n / qs.length) + '%'; };
    const timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); clock.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
    ROOT.append(bar);
    const box = el('div');
    qs.forEach((q, i) => { const c = card(q, i + 1, 'exam', upd); cards.push(c); box.append(c); });
    ROOT.append(box);
    submit.addEventListener('click', () => {
      const blank = cards.filter(c => c.pick == null).length;
      if (blank && !confirm(`還有 ${blank} 題沒作答，確定交卷？`)) return;
      clearInterval(timer);
      let right = 0, graded = 0;
      cards.forEach((c, i) => { const cs = correctSet(qs[i]); const pk = c.grade(); if (cs) { graded++; if (pk != null && cs.includes(ABCD[pk])) right++; } });
      const score = graded ? Math.round(100 * right / graded * 10) / 10 : 0;
      const sec = Math.floor((Date.now() - t0) / 1000);
      S.exams.push({ p, score, right, graded, sec, t: Date.now() }); save();
      submit.disabled = true;
      const res = el('div', { class: 'pk-result' }, [el('h2', {}, `${score} 分`), el('div', { class: 'pk-stats' }, [
        el('span', {}, [el('b', {}, right), ` / ${graded} 題答對`]), el('span', {}, [el('b', {}, Math.round(sec / 60)), ' 分鐘']),
        graded < qs.length ? el('span', {}, `（${qs.length - graded} 題官方答案缺，不計分）`) : '']),
        el('p', { class: 'pk-muted' }, '每題的詳解已展開在下面；答錯的題已加入錯題本。')]);
      ROOT.insertBefore(res, box);
      res.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ---------- 模式三：練習 ----------
  function modePractice(Q) {
    const f = { g1: new Set(), g2: new Set(), mk: new Set(), sp: new Set(), sy: new Set(), ty: new Set(), nt: new Set(), st: 'all', y0: 0, y1: 999, img: false, kw: '', n: 20, order: 'rand' };
    const panel = el('div', { class: 'pk-panel' });
    const hit = el('b', {}, '0');
    const start = el('button', { class: 'pk-btn primary', type: 'button' }, '開始練習');
    function pool() {
      return Q.filter(q => {
        const [g1, g2] = C.group(q);
        if (f.g1.size && !f.g1.has(g1)) return false;
        if (f.g2.size && !f.g2.has(g2)) return false;
        const t = q.tg;
        if (f.sp.size && !spOf(q).some(x => f.sp.has(x))) return false;
        if (!mkMatch(q, f)) return false;
        if (f.sy.size && !(t && t.sy.some(x => f.sy.has(x)))) return false;
        if (f.ty.size && !(t && f.ty.has(t.ty))) return false;
        if (f.nt.size && !(t && f.nt.has(t.nt))) return false;
        if (!inYears(q, f)) return false;
        if (f.img && !q.img) return false;
        if (f.st !== 'exp' && !stMatch(q.id, f.st)) return false;
        if (f.st === 'exp' && !q.e) return false;
        if ((f.st === 'note' || f.st === 'mine') && !stMatch(q.id, f.st)) return false;
        if (f.kw && !textOf(q).includes(f.kw)) return false;
        return true;
      });
    }
    const upd = () => { const n = pool().length; hit.textContent = n; start.disabled = !n; };
    const tagged = Q.filter(q => q.tg);
    const row = (name, node) => el('div', { class: 'pk-row' }, [el('span', { class: 'lbl' }, name), node]);
    panel.append(el('h2', {}, '練習範圍'));
    if (C.g1.length) panel.append(row(SUBJ === '獸醫傳染病學' ? '動物／章' : '章', chips(C.g1, f.g1, countBy(Q, q => C.group(q)[0]), C.g1name, upd)));
    const pg2c = countBy(Q, q => C.group(q)[1]), pg2 = g2List(pg2c);
    if (pg2.length) panel.append(row(C.g2label || '病原', chips(pg2, f.g2, pg2c, C.g2name, upd)));
    panel.append(row('物種', chips(SP_ORDER, f.sp, countBy(Q, spOf), null, upd)));
    const pmk = countBy(Q, q => q.tg && q.tg.mk || []);
    if (Object.keys(pmk).length) panel.append(row('標記', chips(MARKS, f.mk, pmk, null, upd)));
    if (tagged.length < Q.length) panel.append(el('p', { class: 'pk-muted' }, `物種：已寫標籤的題用標籤，其餘由程式依題幹自動判斷（題幹沒提到物種的歸「通論」），可能有誤。${tagged.length ? `以下系統、題型、通報只篩得到已寫標籤的題（目前 ${tagged.length} 題）。` : ''}`));
    if (tagged.length) {
      panel.append(row('系統', chips(Object.keys(countBy(tagged, q => q.tg.sy)).sort(), f.sy, countBy(tagged, q => q.tg.sy), null, upd)));
      panel.append(row('題型', chips(['記憶', '機轉', '臨床情境', '計算', '判圖'], f.ty, countBy(tagged, q => q.tg.ty), null, upd)));
      const ntc = countBy(tagged, q => q.tg.nt);
      if (Object.keys(ntc).some(k => k !== '非法定')) panel.append(row('通報', chips(['甲類', '乙類', '丙類', '非法定'], f.nt, ntc, null, upd)));
    }
    panel.append(row('年份', yearRange(Q, f, upd)));
    const st = el('select', { class: 'pk-select' });
    [['all', '全部題目'], ['new', `還沒做過（${Q.filter(q => !S.q[q.id]).length}）`], ['done', `做過的（${Q.filter(q => S.q[q.id]).length}）`], ['wrong', `錯題本（${Q.filter(q => inWrong(q.id)).length}）`], ['star', `星號標記（${Q.filter(q => S.star[q.id]).length}）`], ['note', `我寫了筆記（${Q.filter(q => S.note[q.id]).length}）`], ['mine', `我標注的（${Q.filter(q => S.star[q.id] || S.note[q.id]).length}）`], ['exp', '有詳解的題']].forEach(([v, t]) => st.append(el('option', { value: v }, t)));
    st.addEventListener('change', () => { f.st = st.value; upd(); });
    const im = el('label', {}, [el('input', { type: 'checkbox' }), ' 只做看圖題']);
    im.firstChild.addEventListener('change', e => { f.img = e.target.checked; upd(); });
    panel.append(row('題目', el('span', { class: 'pk-row' }, [st, im])));
    const kw = el('input', { class: 'pk-input', type: 'search', placeholder: '關鍵字（例如 PRRS、Mycoplasma、乳房炎）' });
    kw.addEventListener('input', () => { f.kw = kw.value.trim().toLowerCase(); clearTimeout(kw._t); kw._t = setTimeout(upd, 250); });
    panel.append(row('關鍵字', kw));
    const nsel = el('select', { class: 'pk-select' });
    [10, 20, 40, 80, 0].forEach(v => nsel.append(el('option', { value: v }, v ? v + ' 題' : '全部')));
    nsel.value = 20; nsel.addEventListener('change', () => { f.n = +nsel.value; });
    const osel = el('select', { class: 'pk-select' });
    [['rand', '隨機順序'], ['seq', '依年份題號']].forEach(([v, t]) => osel.append(el('option', { value: v }, t)));
    osel.addEventListener('change', () => { f.order = osel.value; });
    panel.append(el('div', { class: 'pk-row' }, [el('span', {}, ['符合 ', hit, ' 題・出']), nsel, osel, start]));
    panel.append(el('p', { class: 'pk-muted' }, '錯題本：答錯的題會自動收進來，之後連續答對 2 次才移出。'));
    ROOT.append(panel);
    upd();
    start.addEventListener('click', () => {
      let qs = pool();
      qs = f.order === 'rand' ? shuffle(qs) : qs.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
      if (f.n) qs = qs.slice(0, f.n);
      session(qs);
    });
    function session(qs) {
      ROOT.innerHTML = '';
      let i = 0; const res = [];
      const bar = el('div', { class: 'pk-bar' });
      const cnt = el('span'), prog = el('div', { class: 'prog' }, el('i')), sc = el('span');
      const quit = el('a', { class: 'pk-btn', href: url('practice') }, '結束');
      bar.append(cnt, prog, sc, quit);
      const box = el('div'), nav = el('div', { class: 'pk-nav' });
      ROOT.append(bar, box, nav);
      function show() {
        const right = res.filter(r => r.ok).length;
        cnt.textContent = `第 ${i + 1} / ${qs.length} 題`; sc.textContent = `答對 ${right} / ${res.length}`;
        prog.firstChild.style.width = (100 * res.length / qs.length) + '%';
        box.innerHTML = ''; nav.innerHTML = '';
        const next = el('button', { class: 'pk-btn primary', type: 'button' }, i + 1 < qs.length ? '下一題 →' : '看結果');
        next.disabled = true;
        next.addEventListener('click', () => { i++; i < qs.length ? show() : finish(); window.scrollTo({ top: 0 }); });
        box.append(card(qs[i], i + 1, 'answer', (pick, ok) => { res.push({ q: qs[i], ok: ok === true, skip: pick == null }); next.disabled = false; sc.textContent = `答對 ${res.filter(r => r.ok).length} / ${res.length}`; }));
        nav.append(el('span'), next);
      }
      function finish() {
        box.innerHTML = ''; nav.innerHTML = '';
        const right = res.filter(r => r.ok).length, wrong = res.filter(r => !r.ok);
        const again = el('button', { class: 'pk-btn primary', type: 'button' }, '只重做錯的題');
        again.addEventListener('click', () => session(shuffle(wrong.map(r => r.q))));
        box.append(el('div', { class: 'pk-result' }, [el('h2', {}, `答對 ${right} / ${res.length}`),
          el('p', { class: 'pk-muted' }, wrong.length ? '答錯或跳過的題：' : '全部答對！'),
          el('ul', {}, wrong.map(r => el('li', {}, label(r.q.id) + '　' + r.q.q.slice(0, 40) + (r.q.q.length > 40 ? '…' : '')))),
          el('div', { class: 'pk-row' }, [wrong.length ? again : '', el('a', { class: 'pk-btn', href: url('practice') }, '回到練習設定')])]));
      }
      show();
    }
  }

  // ---------- 匯出／匯入 ----------
  function backupPanel() {
    const exp = el('button', { class: 'pk-btn', type: 'button' }, '匯出做題紀錄');
    exp.addEventListener('click', () => {
      const all = {};
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('vetbank:')) all[k] = JSON.parse(localStorage.getItem(k)); } } catch (e) {}
      const blob = new Blob([JSON.stringify({ app: 'vetbank', v: 1, t: new Date().toISOString(), data: all })], { type: 'application/json' });
      const a = el('a', { href: URL.createObjectURL(blob), download: `國考做題紀錄_${new Date().toISOString().slice(0, 10)}.json` });
      document.body.append(a); a.click(); a.remove();
    });
    const file = el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
    const imp = el('button', { class: 'pk-btn', type: 'button' }, '匯入做題紀錄');
    imp.addEventListener('click', () => file.click());
    file.addEventListener('change', () => {
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const j = JSON.parse(fr.result); if (j.app !== 'vetbank') throw new Error('格式不符');
          let n = 0;
          for (const [k, v] of Object.entries(j.data || {})) {
            let cur = {}; try { cur = JSON.parse(localStorage.getItem(k)) || {}; } catch (e) {}
            cur.q = cur.q || {}; cur.star = Object.assign(cur.star || {}, v.star || {});
            cur.note = cur.note || {}; for (const [id, x] of Object.entries(v.note || {})) if (!cur.note[id] || (x.t || 0) > (cur.note[id].t || 0)) cur.note[id] = x;
            for (const [id, r] of Object.entries(v.q || {})) { if (!cur.q[id] || (r.t || 0) > (cur.q[id].t || 0)) { cur.q[id] = r; n++; } }
            const seen = new Set((cur.exams || []).map(x => x.t));
            cur.exams = (cur.exams || []).concat((v.exams || []).filter(x => !seen.has(x.t)));
            localStorage.setItem(k, JSON.stringify(cur));
          }
          alert(`匯入完成，更新了 ${n} 題的紀錄。`); location.reload();
        } catch (e) { alert('匯入失敗：' + e.message); }
      };
      fr.readAsText(file.files[0]);
    });
    const done = Object.keys(S.q).length, wrongN = Object.keys(S.q).filter(inWrong).length;
    return el('div', { class: 'pk-panel' }, [el('h2', {}, '做題紀錄'),
      el('p', { class: 'pk-muted' }, `這個瀏覽器在本科做過 ${done} 題、錯題本 ${wrongN} 題、整份試卷 ${S.exams.length} 次。紀錄只存在這個瀏覽器，換手機或電腦前請先匯出，再到另一台匯入（會合併，不會覆蓋較新的紀錄）。`),
      el('div', { class: 'pk-row' }, [exp, imp, file])]);
  }

  // ---------- 啟動 ----------
  document.getElementById('pk-title').textContent = `${SUBJ}・${MODE_NAME[MODE]}`;
  document.getElementById('pk-mode-name').textContent = MODE_NAME[MODE];
  const sl = document.getElementById('pk-subj-link'); sl.textContent = SUBJ; sl.href = `../${SUBJ}/index.html`;
  const tabs = document.getElementById('pk-tabs');
  Object.entries(MODE_NAME).forEach(([m, t]) => tabs.append(el('a', { href: url(m), class: m === MODE ? 'on' : '' }, t)));
  const s = document.createElement('script');
  s.src = `data/${SUBJ}.js`;
  s.onload = () => {
    const Q = (window.QBANK || {})[SUBJ];
    (Q || []).forEach(q => { BYID[q.id] = q; });
    ROOT.innerHTML = '';
    if (!Q) { ROOT.append(el('p', {}, '這一科的題庫還沒建立。')); return; }
    const nE = Q.filter(q => q.e).length;
    document.getElementById('pk-lede').textContent = `專技高考獸醫師歷屆試題 ${Q.length} 題，${nE} 題已有逐選項詳解。官方答案來自考選部；詳解為整理者依知識撰寫，不是官方詳解。`;
    ({ read: modeRead, exam: modeExam, practice: modePractice })[MODE](Q);
    if (MODE !== 'exam' || !P.get('p')) ROOT.append(backupPanel());
  };
  s.onerror = () => { ROOT.innerHTML = ''; ROOT.append(el('p', {}, '這一科的題庫還沒建立。')); };
  document.head.append(s);
})();
