/* 講義 PDF 側欄（比照 DVM-note 復健課頁面的 #pdfPanel）：
   點 a.fig-link／a.pdf-link／a.pdf-open-link（href="xxx.pdf#page=N"）→ 右側開啟講義，正文往左讓位、可拖曳調寬。
   用本機伺服器（開啟筆記網站.command）開時改用 PDF.js 自己畫，可以觸控板捏合縮放、顯示頁碼／總頁數；
   直接雙擊開檔（file://）或 PDF.js 載入失敗時，退回瀏覽器內建檢視器（iframe）。
   研討會講義 PDF 與逐字稿閱讀版有上傳；repo 外的檔案（研討會講義/FASAVA2026/場次/ 底下的錄音、原始逐字稿、各節講義）
   只有本機打得開，在公開網站上點到只顯示說明。
   頁面只要載入這一支，不需要另外放 HTML／CSS。 */
(function () {
  if (window.__ahPdfPanel) return;
  window.__ahPdfPanel = true;

  var CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/';
  var MIN = 0.3, MAX = 5;
  var IS_FILE = location.protocol === 'file:';
  var IS_LOCAL = IS_FILE || /^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname) || /\.local$/.test(location.hostname);
  var LOCAL_ONLY = /研討會講義\/FASAVA2026\/場次\//;
  var localOnly = function (h) { try { h = decodeURIComponent(h); } catch (e) {} return !IS_LOCAL && LOCAL_ONLY.test(h); };

  var st = document.createElement('style');
  st.textContent =
    ':root{--pdfw:46vw}' +
    '.fig-link,.pdf-link{color:inherit;text-decoration:underline dotted;text-underline-offset:2px;cursor:pointer}' +
    '.fig-link:hover,.pdf-link:hover{color:var(--accent)}' +
    '.btn.fig-link{text-decoration:none}' +
    '.fig-link.active,.pdf-link.active{background:var(--accent-soft,#f3d9b1);border-radius:3px}' +
    '#pdfPanel{position:fixed;top:0;right:0;bottom:0;width:var(--pdfw);z-index:900;display:none;flex-direction:column;background:var(--bg,#fff);border-left:1px solid var(--line,#ddd);box-shadow:-6px 0 18px rgba(0,0,0,.08)}' +
    'body.pdf-open #pdfPanel{display:flex}' +
    'body.pdf-open{padding-right:var(--pdfw)}' +
    '#pdfPanel .pdfbar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line,#ddd);font-size:.85rem;background:var(--bg-soft,#f7f4ef);flex-wrap:wrap}' +
    '#pdfPanel .pdfbar strong{flex:1;min-width:8em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#pdfPanel .pdfbar button,#pdfPanel .pdfbar a{font:inherit;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:var(--fg,#333);border-radius:6px;padding:3px 9px;cursor:pointer;text-decoration:none}' +
    '#pdfPanel iframe{flex:1;width:100%;border:0;background:#525659}' +
    '#pdfDrag{position:absolute;left:-5px;top:0;bottom:0;width:10px;cursor:col-resize;z-index:2}' +
    '#pdfDrag::after{content:"";position:absolute;left:4px;top:50%;width:2px;height:48px;margin-top:-24px;border-radius:2px;background:var(--line,#bbb)}' +
    'body.pdf-dragging iframe{pointer-events:none}body.pdf-dragging{user-select:none;cursor:col-resize}' +
    '#pdfView{flex:1;overflow:auto;background:#525659;position:relative;display:none}' +
    '#pdfPanel.pp-js #pdfView,#pdfPanel.pp-msgmode #pdfView{display:block}#pdfPanel.pp-js #pdfFrame,#pdfPanel.pp-msgmode #pdfFrame{display:none}' +
    '#pdfView .pp-pages{padding:10px 0;width:max-content;min-width:100%;box-sizing:border-box}' +
    '#pdfView .pp-pg{margin:0 auto 10px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45);position:relative}' +
    '#pdfView .pp-pg canvas{display:block;width:100%;height:100%}' +
    '#pdfView .pp-msg{color:#fff;padding:24px;line-height:1.7}' +
    '#pdfPanel .pp-zoom{min-width:3.6em;text-align:center;font-variant-numeric:tabular-nums}' +
    '#pdfPanel .pp-hide{display:none}' +
    '@media (max-width:900px){:root{--pdfw:100vw}body.pdf-open{padding-right:0}}';
  document.head.appendChild(st);

  var panel = document.createElement('div');
  panel.id = 'pdfPanel'; panel.setAttribute('aria-label', '講義 PDF');
  panel.innerHTML =
    '<div id="pdfDrag" title="拖曳調整寬度"></div>' +
    '<div class="pdfbar">' +
      '<strong id="pdfTitle">講義</strong>' +
      '<button type="button" id="pdfPrev" title="上一頁">‹</button>' +
      '<button type="button" id="pdfNext" title="下一頁">›</button>' +
      '<button type="button" id="pdfOut" class="pp-hide" title="縮小（也可以用觸控板捏合）">−</button>' +
      '<button type="button" id="pdfPct" class="pp-zoom pp-hide" title="符合寬度">100%</button>' +
      '<button type="button" id="pdfIn" class="pp-hide" title="放大（也可以用觸控板張開）">＋</button>' +
      '<a id="pdfNewTab" href="#" target="_blank" rel="noopener" title="在新分頁開啟">↗</a>' +
      '<button type="button" id="pdfClose" title="關閉（Esc）">✕</button>' +
    '</div>' +
    '<div id="pdfView"><div class="pp-pages"></div></div>' +
    '<iframe id="pdfFrame" title="講義 PDF"></iframe>';
  function mount() { document.body.appendChild(panel); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  function $(id) { return panel.querySelector('#' + id); }
  var frame = $('pdfFrame'), title = $('pdfTitle'), newTab = $('pdfNewTab'), view = $('pdfView'), wrap = view.firstChild;
  var bOut = $('pdfOut'), bPct = $('pdfPct'), bIn = $('pdfIn');

  var lib = null, libLoading = null, doc = null, file = '', label = '', pages = [], scale = 1, fitScale = 1, cur = 1;
  var dpr = Math.min(window.devicePixelRatio || 1, 2), rerenderT = 0, token = 0, activeLink = null;

  function zoomButtons(on) { [bOut, bPct, bIn].forEach(function (b) { b.classList.toggle('pp-hide', !on); }); }
  function setTitle() {
    title.textContent = (label || '講義') + ' · p.' + cur + (doc ? ' / ' + doc.numPages : '');
    newTab.href = file + '#page=' + cur;
    if (doc) bPct.textContent = Math.round(scale / fitScale * 100) + '%';
  }
  function message(html) {
    panel.classList.remove('pp-js'); panel.classList.add('pp-msgmode'); doc = null; pages = []; zoomButtons(false);
    wrap.innerHTML = '<div class="pp-msg">' + html + '</div>';
  }

  function loadLib() {
    if (lib) return Promise.resolve(lib);
    if (libLoading) return libLoading;
    libLoading = new Promise(function (ok, bad) {
      if (window['pdfjs-dist/build/pdf']) { lib = window['pdfjs-dist/build/pdf']; lib.GlobalWorkerOptions.workerSrc = CDN + 'build/pdf.worker.min.js'; return ok(lib); }
      var s = document.createElement('script'); s.src = CDN + 'build/pdf.min.js';
      s.onload = function () {
        lib = window['pdfjs-dist/build/pdf'];
        if (!lib) return bad(new Error('pdf.js'));
        lib.GlobalWorkerOptions.workerSrc = CDN + 'build/pdf.worker.min.js';
        ok(lib);
      };
      s.onerror = bad; document.head.appendChild(s);
    });
    return libLoading;
  }

  function useIframe(f, p) {
    panel.classList.remove('pp-js', 'pp-msgmode'); file = f; doc = null; cur = p; zoomButtons(false); setTitle();
    var url = f + '#page=' + p;
    // 同一份 PDF 只改 #page 時 Safari 不會跳頁，先清空再載入
    if (frame.dataset.file === f) { frame.src = 'about:blank'; setTimeout(function () { frame.src = url; }, 30); }
    else { frame.src = url; frame.dataset.file = f; }
  }

  function layout() { pages.forEach(function (p) { p.div.style.width = p.w * scale + 'px'; p.div.style.height = p.h * scale + 'px'; }); }
  function render(p) {
    if (p.done === scale || !doc) return;
    var want = scale;
    if (p.task) { p.task.cancel(); p.task = null; }
    doc.getPage(p.n).then(function (pg) {
      if (want !== scale) return;
      var vp = pg.getViewport({ scale: scale * dpr });
      var c = p.canvas; c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      p.task = pg.render({ canvasContext: c.getContext('2d'), viewport: vp });
      p.task.promise.then(function () { p.done = want; p.task = null; }, function () {});
    });
  }
  function renderVisible() {
    var top = view.scrollTop - 600, bot = view.scrollTop + view.clientHeight + 600;
    pages.forEach(function (p) {
      var y = p.div.offsetTop, h = p.div.offsetHeight;
      if (y + h > top && y < bot) render(p);
      else if (p.done && (y + h < top - 3000 || y > bot + 3000)) { p.canvas.width = p.canvas.height = 0; p.done = 0; }
    });
  }
  function trackPage() {
    var mid = view.scrollTop + view.clientHeight * 0.35, n = 1;
    for (var i = 0; i < pages.length; i++) { if (pages[i].div.offsetTop <= mid) n = pages[i].n; else break; }
    if (n !== cur) { cur = n; setTitle(); }
  }
  view.addEventListener('scroll', function () { if (doc) { trackPage(); renderVisible(); } }, { passive: true });

  function goto(n) {
    n = Math.max(1, Math.min(pages.length, n));
    var p = pages[n - 1]; if (!p) return;
    view.scrollTop = p.div.offsetTop - 10; cur = n; setTitle(); renderVisible();
  }
  // 以 (cx, cy) 為中心縮放，讓手指底下那一點不跑掉
  function zoomTo(s, cx, cy) {
    s = Math.max(MIN * fitScale, Math.min(MAX * fitScale, s));
    if (!pages.length || Math.abs(s - scale) < 1e-4) return;
    if (cx == null) { cx = view.clientWidth / 2; cy = view.clientHeight / 2; }
    var r = s / scale, x = view.scrollLeft + cx, y = view.scrollTop + cy;
    scale = s; layout();
    view.scrollLeft = x * r - cx; view.scrollTop = y * r - cy;
    setTitle();
    clearTimeout(rerenderT); rerenderT = setTimeout(renderVisible, 160);
  }
  function rel(e) { var b = view.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
  // 觸控板捏合：Chrome、Edge、Firefox 送出帶 ctrlKey 的 wheel 事件；Safari 送 gesture 事件
  view.addEventListener('wheel', function (e) {
    if (!e.ctrlKey || !doc) return;
    e.preventDefault();
    var dy = Math.max(-25, Math.min(25, e.deltaY)), c = rel(e); zoomTo(scale * Math.exp(-dy * 0.008), c[0], c[1]);
  }, { passive: false });
  var g0 = 1;
  view.addEventListener('gesturestart', function (e) { e.preventDefault(); g0 = scale; }, { passive: false });
  view.addEventListener('gesturechange', function (e) { e.preventDefault(); var c = rel(e); zoomTo(g0 * e.scale, c[0], c[1]); }, { passive: false });
  view.addEventListener('gestureend', function (e) { e.preventDefault(); }, { passive: false });
  bIn.onclick = function () { zoomTo(scale * 1.25); };
  bOut.onclick = function () { zoomTo(scale / 1.25); };
  bPct.onclick = function () { var n = cur; zoomTo(fitScale, 0, 0); goto(n); };

  function openJs(f, p) {
    var my = ++token;
    file = f; doc = null; pages = []; cur = p; setTitle();
    panel.classList.remove('pp-msgmode'); panel.classList.add('pp-js');
    wrap.innerHTML = '<div class="pp-msg">載入講義中…</div>';
    return loadLib().then(function (L) {
      return L.getDocument({ url: new URL(f, location.href).href, cMapUrl: CDN + 'cmaps/', cMapPacked: true, standardFontDataUrl: CDN + 'standard_fonts/' }).promise;
    }).then(function (d) {
      if (my !== token) return;
      doc = d; zoomButtons(true);
      return d.getPage(1).then(function (pg1) {
        var v = pg1.getViewport({ scale: 1 });
        wrap.innerHTML = '';
        for (var i = 1; i <= d.numPages; i++) {
          var div = document.createElement('div'); div.className = 'pp-pg';
          var c = document.createElement('canvas'); div.appendChild(c); wrap.appendChild(div);
          pages.push({ n: i, div: div, canvas: c, w: v.width, h: v.height, done: 0, task: null });
        }
        for (var k = 2; k <= d.numPages; k++) (function (k) {
          d.getPage(k).then(function (pg) { var vv = pg.getViewport({ scale: 1 }), q = pages[k - 1];
            if (q && (vv.width !== q.w || vv.height !== q.h)) { q.w = vv.width; q.h = vv.height; q.div.style.width = q.w * scale + 'px'; q.div.style.height = q.h * scale + 'px'; } });
        })(k);
        fitScale = scale = Math.max(0.2, (view.clientWidth - 24) / v.width);
        layout(); goto(p);
      });
    }).catch(function (err) {
      if (my !== token) return;
      window.__pdfPanelError = String(err && err.message || err);
      useIframe(f, p);   // PDF.js 失敗（例如連不上 cdn.jsdelivr.net）就退回瀏覽器內建檢視器
    });
  }

  function show(f, p, lab) {
    document.body.classList.add('pdf-open');
    if (lab != null) label = lab;
    if (localOnly(f)) {
      file = f; cur = p; title.textContent = (label || '講義') + ' · p.' + p; newTab.href = f + '#page=' + p;
      message('這份檔案只放在本機，沒有上傳到公開網站。<br><br>請在自己的電腦用「開啟筆記網站.command」開啟上群AH，再點一次這個連結。');
      return;
    }
    if (f === file && doc) { goto(p); return; }
    if (IS_FILE) { useIframe(f, p); return; }   // file:// 不能讓網頁讀 PDF，只能用內建檢視器（不能捏合縮放）
    openJs(f, p);
  }
  window.openPdfPanel = show;

  // 連結的 data-label 是「評估 p.12」這種格式，標題列只取前面的講義名稱
  function labelOf(a) {
    var l = a.getAttribute('data-label') || a.getAttribute('data-pdf') || '';
    if (!l && !a.classList.contains('fig-link') && !a.classList.contains('pdf-link')) l = a.textContent;   // 講義按鈕：用按鈕文字當標題
    return l.replace(/\s*p\.\s*\d+.*$/, '').replace(/[↗→⇗📄]/g, '').trim();
  }
  document.addEventListener('click', function (e) {
    // 公開網站上點到只在本機的錄音／原始逐字稿：說明原因，不要開出 404
    var loc = e.target.closest && e.target.closest('a[href]');
    if (loc && localOnly(loc.getAttribute('href')) && !/\.pdf(#|$)/i.test(loc.getAttribute('href'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      document.body.classList.add('pdf-open'); file = ''; title.textContent = '只放在本機的檔案'; newTab.removeAttribute('href');
      message('錄音與原始逐字稿只放在本機，沒有上傳到公開網站。<br><br>請在自己的電腦用「開啟筆記網站.command」開啟上群AH，再點一次這個連結。');
      return;
    }
    // 本站的 .pdf 連結一律在右側開（含 class="btn" target="_blank" 的講義按鈕、FASAVA 課表彈窗裡的講義）；
    // 外部網站的 PDF（http/https 開頭）維持開新分頁：PDF.js 讀不到外站檔案，很多外站也不給嵌入
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute('download') || a.hasAttribute('data-no-panel')) return;
    var href = a.getAttribute('href') || '';
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.indexOf('//') === 0) return;
    var m = href.match(/^(.*?)(?:#page=(\d+))?$/);
    if (!m || !/\.pdf$/i.test(m[1])) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var dlg = a.closest('dialog');
    if (dlg && dlg.open) dlg.close();   // 彈出視窗在最上層，不關掉會蓋住右側面板
    if (activeLink) activeLink.classList.remove('active');
    activeLink = a; a.classList.add('active');
    show(m[1], parseInt(m[2] || '1', 10), labelOf(a));
  }, true);

  function close() { document.body.classList.remove('pdf-open'); if (activeLink) activeLink.classList.remove('active'); }
  $('pdfClose').onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('pdf-open')) close(); });
  $('pdfPrev').onclick = function () { if (doc) goto(cur - 1); else if (file && cur > 1 && !panel.classList.contains('pp-msgmode')) useIframe(file, cur - 1); };
  $('pdfNext').onclick = function () { if (doc) goto(cur + 1); else if (file && !panel.classList.contains('pp-msgmode')) useIframe(file, cur + 1); };

  // 拖曳左緣調整寬度，記在瀏覽器裡
  $('pdfDrag').addEventListener('mousedown', function (e) {
    e.preventDefault(); document.body.classList.add('pdf-dragging');
    function mv(ev) { var w = Math.min(Math.max(window.innerWidth - ev.clientX, 320), window.innerWidth - 360); document.documentElement.style.setProperty('--pdfw', w + 'px'); }
    function up() { document.body.classList.remove('pdf-dragging'); removeEventListener('mousemove', mv); removeEventListener('mouseup', up);
      try { localStorage.setItem('pdfw', getComputedStyle(document.documentElement).getPropertyValue('--pdfw')); } catch (_) {} }
    addEventListener('mousemove', mv); addEventListener('mouseup', up);
  });
  try { var w = localStorage.getItem('pdfw'); if (w) document.documentElement.style.setProperty('--pdfw', w); } catch (_) {}

  // 拖曳調整寬度後，保持同樣的相對倍率
  var lastW = 0;
  if (window.ResizeObserver) new ResizeObserver(function () {
    var cw = view.clientWidth; if (!cw || !pages.length) { lastW = cw; return; }
    if (lastW && Math.abs(cw - lastW) > 2) {
      var ratio = scale / fitScale, n = cur;
      fitScale = Math.max(0.2, (cw - 24) / pages[0].w); scale = fitScale * ratio; layout(); goto(n);
      clearTimeout(rerenderT); rerenderT = setTimeout(renderVisible, 160);
    }
    lastW = cw;
  }).observe(view);
})();
