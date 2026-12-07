/* 講義 PDF 側欄（#pdfPanel）升級：用 PDF.js 自己畫頁面，可以像 Mac 預覽程式一樣用觸控板捏合縮放。
   由 nav.js 在頁面有 #pdfPanel 時自動載入；各頁原本的 iframe 程式不用改。
   用 file:// 直接開檔（瀏覽器不讓網頁讀本機 PDF）或 PDF.js 載入失敗時，保留原本的 iframe 檢視器。 */
(function () {
  var panel = document.getElementById('pdfPanel');
  if (!panel || window.__pdfPanel) return;
  // 直接雙擊開檔（file://）時瀏覽器不允許網頁讀 PDF，只能用內建檢視器：在工具列放提示，避免以為壞掉
  function hint(msg) {
    var bar = panel.querySelector('.pdfbar'); if (!bar || bar.querySelector('.pp-hint')) return;
    var h = document.createElement('button'); h.type = 'button'; h.className = 'pp-hint'; h.textContent = 'ⓘ 無法縮放';
    h.title = msg; h.onclick = function () { alert(msg); };
    bar.insertBefore(h, document.getElementById('pdfNewTab'));
  }
  var HINT = '這個視窗是直接雙擊開檔（file://），瀏覽器不允許網頁讀取 PDF，所以只能用瀏覽器內建檢視器，不能捏合縮放。\n\n請改用「開啟筆記網站.command」（本機伺服器 http://localhost:8765）或網站網址開啟。';
  if (location.protocol === 'file:') { hint(HINT); return; }
  window.__pdfPanel = true;

  var CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/';
  var frame = document.getElementById('pdfFrame');
  var title = document.getElementById('pdfTitle');
  var newTab = document.getElementById('pdfNewTab');
  var MIN = 0.3, MAX = 5;

  var st = document.createElement('style');
  st.textContent =
    '#pdfView{flex:1;overflow:auto;background:#525659;position:relative;display:none}' +
    '#pdfPanel.pp-js #pdfView{display:block}#pdfPanel.pp-js #pdfFrame{display:none}' +
    '#pdfView .pp-pages{padding:10px 0;width:max-content;min-width:100%;box-sizing:border-box}' +
    '#pdfView .pp-pg{margin:0 auto 10px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45);position:relative}' +
    '#pdfView .pp-pg canvas{display:block;width:100%;height:100%}' +
    '#pdfView .pp-msg{color:#fff;padding:24px;line-height:1.7}' +
    '#pdfPanel .pp-zoom{min-width:3.6em;text-align:center;font-variant-numeric:tabular-nums}';
  document.head.appendChild(st);

  var view = document.createElement('div'); view.id = 'pdfView';
  var wrap = document.createElement('div'); wrap.className = 'pp-pages'; view.appendChild(wrap);
  frame.parentNode.insertBefore(view, frame);

  // 工具列：縮小、目前倍率（點一下回到符合寬度）、放大
  function btn(txt, tip) { var b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.title = tip; return b; }
  var bOut = btn('−', '縮小（也可以用觸控板捏合）'), bPct = btn('100%', '符合寬度'), bIn = btn('＋', '放大（也可以用觸控板張開）');
  bPct.className = 'pp-zoom';
  [bOut, bPct, bIn].forEach(function (b) { newTab.parentNode.insertBefore(b, newTab); });

  // 換掉上一頁／下一頁按鈕，拿掉原本只改 iframe 的處理
  function rebind(id, fn) { var o = document.getElementById(id), n = o.cloneNode(true); o.parentNode.replaceChild(n, o); n.onclick = fn; }

  var lib = null, libLoading = null, doc = null, file = '', pages = [], scale = 1, fitScale = 1, cur = 1;
  var dpr = Math.min(window.devicePixelRatio || 1, 2), io = null, rerenderT = 0, token = 0;

  function loadLib() {
    if (lib) return Promise.resolve(lib);
    if (libLoading) return libLoading;
    libLoading = new Promise(function (ok, bad) {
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
    panel.classList.remove('pp-js'); file = f; doc = null; cur = p;
    title.textContent = '講義 p.' + p; newTab.href = f + '#page=' + p;
    var url = f + '#page=' + p;
    if (frame.dataset.file === f) { frame.src = 'about:blank'; setTimeout(function () { frame.src = url; }, 30); }
    else { frame.src = url; frame.dataset.file = f; }
  }

  function setTitle() {
    title.textContent = '講義 p.' + cur + (doc ? ' / ' + doc.numPages : '');
    newTab.href = file + '#page=' + cur;
    bPct.textContent = Math.round(scale / fitScale * 100) + '%';
  }

  function layout() {
    pages.forEach(function (p) { p.div.style.width = p.w * scale + 'px'; p.div.style.height = p.h * scale + 'px'; });
  }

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
  view.addEventListener('scroll', function () { trackPage(); renderVisible(); }, { passive: true });

  function goto(n) {
    n = Math.max(1, Math.min(pages.length, n));
    var p = pages[n - 1]; if (!p) return;
    view.scrollTop = p.div.offsetTop - 10; cur = n; setTitle(); renderVisible();
  }

  // 以 (cx, cy)（相對於 #pdfView 的座標）為中心縮放，讓手指底下那一點不跑掉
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
    if (!e.ctrlKey) return;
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

  function open(f, p) {
    var my = ++token;
    file = f; doc = null; pages = []; wrap.innerHTML = '<div class="pp-msg">載入講義中…</div>';
    panel.classList.add('pp-js');
    return loadLib().then(function (L) {
      return L.getDocument({ url: new URL(f, location.href).href, cMapUrl: CDN + 'cmaps/', cMapPacked: true, standardFontDataUrl: CDN + 'standard_fonts/' }).promise;
    }).then(function (d) {
      if (my !== token) return;
      doc = d;
      return d.getPage(1).then(function (pg1) {
        var v = pg1.getViewport({ scale: 1 });
        wrap.innerHTML = '';
        for (var i = 1; i <= d.numPages; i++) {
          var div = document.createElement('div'); div.className = 'pp-pg';
          var c = document.createElement('canvas'); div.appendChild(c); wrap.appendChild(div);
          pages.push({ n: i, div: div, canvas: c, w: v.width, h: v.height, done: 0, task: null });
        }
        // 各頁尺寸不同時，背景補上實際大小
        for (var k = 2; k <= d.numPages; k++) (function (k) {
          d.getPage(k).then(function (pg) { var vv = pg.getViewport({ scale: 1 }), p = pages[k - 1];
            if (p && (vv.width !== p.w || vv.height !== p.h)) { p.w = vv.width; p.h = vv.height; p.div.style.width = p.w * scale + 'px'; p.div.style.height = p.h * scale + 'px'; } });
        })(k);
        fitScale = scale = Math.max(0.2, (view.clientWidth - 24) / v.width);
        layout(); goto(p);
      });
    }).catch(function (err) {
      window.__pdfPanelError = String(err && err.message || err);
      if (my !== token) return;
      hint('PDF 縮放程式（PDF.js）載入失敗，暫時改用瀏覽器內建檢視器，不能捏合縮放。可能是網路連不上 cdn.jsdelivr.net。錯誤：' + window.__pdfPanelError);
      useIframe(f, p);   // PDF.js 失敗就退回瀏覽器內建檢視器
    });
  }

  function show(f, p) {
    document.body.classList.add('pdf-open');
    title.textContent = '講義 p.' + p; newTab.href = f + '#page=' + p;
    if (f === file && doc) { goto(p); return; }
    open(f, p);
  }

  // 比各頁原本的 iframe 程式早一步攔下點擊（capture 階段）
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.pdf-link, a.pdf-open-link');
    if (!a || e.metaKey || e.ctrlKey) return;
    var m = (a.getAttribute('href') || '').match(/^(.*?)(?:#page=(\d+))?$/);
    if (!m || !/\.pdf$/i.test(m[1])) return;
    e.preventDefault(); e.stopImmediatePropagation();
    show(m[1], parseInt(m[2] || '1', 10));
  }, true);

  rebind('pdfPrev', function () { if (doc) goto(cur - 1); else if (file && cur > 1) useIframe(file, cur - 1); });
  rebind('pdfNext', function () { if (doc) goto(cur + 1); else if (file) useIframe(file, cur + 1); });

  // 拖曳調整側欄寬度後，保持同樣的相對倍率
  var lastW = 0;
  new ResizeObserver(function () {
    var w = view.clientWidth; if (!w || !pages.length) { lastW = w; return; }
    if (lastW && Math.abs(w - lastW) > 2) {
      var ratio = scale / fitScale, n = cur;
      fitScale = Math.max(0.2, (w - 24) / pages[0].w); scale = fitScale * ratio; layout(); goto(n);
      clearTimeout(rerenderT); rerenderT = setTimeout(renderVisible, 160);
    }
    lastW = w;
  }).observe(view);
})();
