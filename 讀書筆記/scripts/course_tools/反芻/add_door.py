"""在反芻 index 的「期末範圍・講義筆記」加一張卡片（同檔名已存在則取代）。
用法：python3 add_door.py <檔名.html> <編號> <標題> <描述> [顏色 rust|amber|green|slate]"""
import sys, re
f, n, t, d = sys.argv[1:5]; c = sys.argv[5] if len(sys.argv) > 5 else 'slate'
p = 'DVM-note/大四上/反芻動物疾病學/index.html'; s = open(p, encoding='utf-8').read()
door = f'''    <li>
      <a class="hero-door hero-door--{c}" href="{f}">
        <div class="hero-door__body">
          <span class="hero-door__index">{n}</span>
          <h3 class="hero-door__title">{t}</h3>
          <p class="hero-door__desc">{d}</p>
          <span class="hero-door__link">閱讀筆記 →</span>
        </div>
      </a>
    </li>
'''
s = re.sub(r'    <li>\n      <a class="hero-door[^"]*" href="' + re.escape(f) + r'">.*?</li>\n', '', s, flags=re.S)
i = s.index('id="final-doors">'); j = s.index('  </ul>', i)
s = s[:j] + door + s[j:]
open(p, 'w', encoding='utf-8').write(s); print('door', f)
