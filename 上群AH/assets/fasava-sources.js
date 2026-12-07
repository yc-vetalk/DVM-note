/* FASAVA 筆記頁頂端的「原始資料」列：<div class="fas-sources" data-sessions="1101|D|1 1101|D|2"></div>
   依 FASAVA2026/fasava-files.js（build_fasava_files.py 自動產生）列出那幾節的逐字稿閱讀版、錄音，加上回課表的連結。
   講義 PDF 已經在頁首按鈕與內文頁碼裡，這裡不重複列。閱讀版有上傳；錄音與原始逐字稿只在本機，公開網站只顯示文字說明。 */
(function () {
  const FILE_BASE = '../../研討會講義/FASAVA2026/場次/';
  const IS_LOCAL = location.protocol === 'file:' || /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname);
  const fileUrl = p => FILE_BASE + p.split('/').map(encodeURIComponent).join('/');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const st = document.createElement('style');
  st.textContent =
    '.fas-sources{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .5rem;margin-top:.6rem;font-size:var(--text-xs,.8rem)}' +
    '.fas-sources__label{font-weight:700;color:var(--fg-faint)}' +
    '.fas-sources a{padding:.15rem .65rem;border:1px solid var(--line);border-radius:999px;color:var(--fg);text-decoration:none;background:var(--bg)}' +
    '.fas-sources a:hover{border-color:var(--accent);color:var(--accent-deep)}' +
    '.fas-sources__off{color:var(--fg-faint)}';
  document.head.appendChild(st);

  function render(box) {
    const all = typeof FASAVA_FILES === 'undefined' ? {} : FASAVA_FILES;
    const keys = (box.dataset.sessions || '').split(/\s+/).filter(Boolean);
    const many = keys.length > 1;
    const items = [], off = new Set(), pub = [];
    keys.forEach(k => {
      const files = all[k] || [], slot = many ? '（第' + k.split('|')[2] + '節）' : '';
      const read = files.filter(f => f[0] === 'read'), audio = files.filter(f => f[0] === 'audio'), text = files.filter(f => f[0] === 'text');
      read.forEach((f, i) => { const a = '<a href="' + fileUrl(f[2]) + '">📝 逐字稿閱讀版' + slot + (read.length > 1 ? ' ' + (i + 1) : '') + '</a>'; items.push(a); pub.push(a); });
      if (!read.length) text.forEach(f => { off.add('逐字稿'); items.push('<a href="' + fileUrl(f[2]) + '" target="_blank" rel="noopener">📝 逐字稿原始檔' + slot + '</a>'); });
      audio.forEach(f => { off.add('錄音'); items.push('<a href="' + fileUrl(f[2]) + '" target="_blank" rel="noopener">🎧 錄音' + slot + '</a>'); });
    });
    const day = keys[0] ? keys[0].split('|')[0] : '';
    const back = '<a href="../FASAVA2026/index.html' + (day ? '#' + day : '') + '">← FASAVA 課表</a>';
    if (!items.length) { box.innerHTML = back; return; }
    box.innerHTML = '<span class="fas-sources__label">原始資料</span>' + (IS_LOCAL ? items.join('')
      : pub.join('') + (off.size ? '<span class="fas-sources__off">' + esc([...off].join('與')) + '只放在本機</span>' : '')) + back;
  }
  function go() { document.querySelectorAll('.fas-sources').forEach(render); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
