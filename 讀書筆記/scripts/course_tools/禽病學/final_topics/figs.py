"""期末專題「幾型幾型」的示意圖（inline SVG）。顏色固定、底色淺，深色模式下以淺色圖版呈現。"""
import math

FONT = 'font-family="system-ui,-apple-system,PingFang TC,Noto Sans TC,sans-serif"'


def badge(x, y, n, c='#3b3029'):
    return (f'<circle cx="{x}" cy="{y}" r="11" fill="{c}" stroke="#fff" stroke-width="1.5"/>'
            f'<text x="{x}" y="{y + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" {FONT}>{n}</text>')


def wrap(svg, vb, label):
    return (f'<svg class="tp-svg" viewBox="{vb}" role="img" aria-label="{label}" xmlns="http://www.w3.org/2000/svg">'
            f'<rect x="0" y="0" width="100%" height="100%" fill="#fbf8f2"/>{svg}</svg>')


# ── 圖 1：細菌與病毒，分型各看哪裡 ──
def fig_where():
    s = []
    # 細菌
    s.append(f'<text x="210" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>細菌（例：家禽霍亂、大腸桿菌）</text>')
    s.append('<rect x="70" y="60" width="280" height="140" rx="70" fill="#fdf0d8" stroke="#c9a26b" stroke-width="1.6" stroke-dasharray="6 4"/>')
    # 鞭毛
    s.append('<path d="M338 110 C360 96 372 124 394 110 C410 100 418 112 426 104" fill="none" stroke="#7d6a55" stroke-width="2"/>')
    s.append('<path d="M338 150 C360 164 374 138 394 152 C410 162 418 150 428 158" fill="none" stroke="#7d6a55" stroke-width="2"/>')
    # 菌體
    s.append('<rect x="100" y="85" width="220" height="90" rx="45" fill="#f1cf9a" stroke="#9c6b2f" stroke-width="2"/>')
    # O 抗原：沿著菌體邊緣的短糖鏈
    for i in range(26):
        t = i / 26 * 2 * math.pi
        cx, cy, ax, ay = 210, 130, 110, 45
        # 圓角矩形近似：用超橢圓
        ct, st = math.cos(t), math.sin(t)
        r = (abs(ct) ** 4 + abs(st) ** 4) ** -0.25
        x, y = cx + ax * r * ct, cy + ay * r * st
        x2, y2 = cx + (ax + 13) * r * ct, cy + (ay + 13) * r * st
        s.append(f'<path d="M{x:.1f} {y:.1f} L{x2:.1f} {y2:.1f}" stroke="#b0602a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 2"/>')
    # 染色體 DNA
    s.append('<path d="M170 130 C175 108 200 112 205 126 C210 140 232 146 240 128 C248 110 226 102 214 118 C202 134 180 150 172 140 Z" fill="none" stroke="#7a4fa0" stroke-width="2.4"/>')
    # 毒素
    s.append('<path d="M100 130 L52 130" stroke="#c0392b" stroke-width="1.6" marker-end="url(#ar)"/>')
    for (x, y) in [(30, 112), (42, 140), (22, 150), (18, 124)]:
        s.append(f'<polygon points="{x},{y - 6} {x + 6},{y} {x},{y + 6} {x - 6},{y}" fill="#c0392b"/>')
    s.append(badge(88, 70, 1) + badge(158, 75, 2) + badge(420, 88, 3) + badge(206, 128, 4) + badge(30, 96, 5))
    # 病毒
    s.append(f'<text x="640" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>有封套的病毒（例：aMPV）</text>')
    cx, cy, r = 640, 132, 58
    for i in range(16):
        t = i / 16 * 2 * math.pi
        x1, y1 = cx + r * math.cos(t), cy + r * math.sin(t)
        x2, y2 = cx + (r + 18) * math.cos(t), cy + (r + 18) * math.sin(t)
        if i % 2 == 0:  # G 附著蛋白：棒棒糖
            s.append(f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="#c0392b" stroke-width="2.4"/><circle cx="{x2:.1f}" cy="{y2:.1f}" r="5" fill="#c0392b"/>')
        else:  # F 融合蛋白：三角頭
            hx, hy = cx + (r + 22) * math.cos(t), cy + (r + 22) * math.sin(t)
            px, py = -math.sin(t) * 5, math.cos(t) * 5
            s.append(f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="#2e6da4" stroke-width="2.4"/><polygon points="{x2 + px:.1f},{y2 + py:.1f} {x2 - px:.1f},{y2 - py:.1f} {hx:.1f},{hy:.1f}" fill="#2e6da4"/>')
    s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#e8eef7" stroke="#5b7fa6" stroke-width="2.4"/>')
    s.append(f'<path d="M610 130 C618 112 636 116 640 130 C644 144 662 150 670 134 C676 120 662 112 654 122" fill="none" stroke="#7a4fa0" stroke-width="2.4"/>')
    s.append(badge(722, 82, 6) + badge(640, 158, 7))
    s.append(f'<text x="560" y="230" font-size="12" fill="#c0392b" {FONT}>● G 附著蛋白</text><text x="660" y="230" font-size="12" fill="#2e6da4" {FONT}>▲ F 融合蛋白</text>')
    defs = '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#c0392b"/></marker></defs>'
    return wrap(defs + ''.join(s), '0 0 820 245', '細菌與病毒的分型位置示意圖')


# ── 圖 2：血清型＝用抗體去配 ──
def antibody(x, y, ang, color, tip):
    """Y 字形抗體；tip='tri' 或 'sq' 代表兩臂末端的形狀（抗原結合位）"""
    g = f'<g transform="translate({x} {y}) rotate({ang})">'
    g += f'<path d="M0 0 L0 26 M0 0 L-14 -16 M0 0 L14 -16" stroke="{color}" stroke-width="4" stroke-linecap="round" fill="none"/>'
    for sx in (-1, 1):
        ex, ey = 14 * sx + 4 * sx, -16 - 5
        if tip == 'tri':
            g += f'<path d="M{14 * sx - 5} -20 L{14 * sx + 5} -20 L{14 * sx} -12 Z" fill="#fbf8f2" stroke="{color}" stroke-width="2"/>'
        else:
            g += f'<rect x="{14 * sx - 5}" y="-25" width="10" height="9" fill="#fbf8f2" stroke="{color}" stroke-width="2"/>'
    return g + '</g>'


def cell(x, y, shape, fill, stroke):
    s = f'<circle cx="{x}" cy="{y}" r="36" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
    for i in range(8):
        t = i / 8 * 2 * math.pi + 0.2
        px, py = x + 42 * math.cos(t), y + 42 * math.sin(t)
        if shape == 'tri':
            s += f'<polygon points="{px:.1f},{py - 6:.1f} {px + 6:.1f},{py + 5:.1f} {px - 6:.1f},{py + 5:.1f}" fill="{stroke}"/>'
        elif shape == 'tri2':
            s += f'<path d="M{px:.1f} {py - 6:.1f} Q{px + 8:.1f} {py + 6:.1f} {px:.1f} {py + 5:.1f} Q{px - 8:.1f} {py + 6:.1f} {px:.1f} {py - 6:.1f} Z" fill="{stroke}"/>'
        else:
            s += f'<rect x="{px - 5:.1f}" y="{py - 5:.1f}" width="10" height="10" fill="{stroke}"/>'
    return s


def fig_serotype():
    s = []
    cols = [
        (140, 'A 型菌＋抗 A 抗體', 'tri', 'tri', '✓ 抗體卡上去', '凝集、中和 → 有保護', '#2e7d32'),
        (410, 'C 型菌＋抗 A 抗體', 'sq', 'tri', '✗ 形狀不合', '不反應 → 沒有交叉保護', '#c62828'),
        (680, 'aMPV A、B 型＋抗 A 抗體', 'tri2', 'tri', '✓ 形狀相近也卡得上', '交叉保護（aMPV A、B）', '#2e7d32'),
    ]
    for x, title, cshape, tip, mark, note, mc in cols:
        s.append(f'<text x="{x}" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#4a3b2f" {FONT}>{title}</text>')
        s.append(cell(x + 30, 118, cshape, '#f6e3c6', '#9c6b2f'))
        if mark.startswith('✓'):
            s.append(antibody(x - 33, 110, 90, '#2e6da4', tip))
        else:
            s.append(antibody(x - 62, 110, 90, '#2e6da4', tip))
            s.append(f'<text x="{x - 25}" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#c62828" {FONT}>✗</text>')
        s.append(f'<text x="{x}" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="{mc}" {FONT}>{mark}</text>')
        s.append(f'<text x="{x}" y="222" text-anchor="middle" font-size="12.5" fill="#4a3b2f" {FONT}>{note}</text>')
    s.append(f'<text x="410" y="252" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>藍色 Y 字＝抗體（抗血清）；菌表面的小形狀＝抗原。實驗室用一組已知的抗血清去試，哪一支有反應，就叫哪一型。</text>')
    return wrap(''.join(s), '0 0 820 265', '血清型以抗體反應定義的示意圖')


# ── 圖 3：毒素型＝看它分泌什麼毒素 ──
def fig_toxin():
    s = []
    s.append(f'<text x="250" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>產氣莢膜梭菌：看「分泌哪幾種毒素」</text>')
    rows = [(70, 'type A', ['a']), (140, 'type C', ['a', 'b']), (210, 'type G', ['a', 'n'])]
    for y, name, tox in rows:
        s.append(f'<rect x="40" y="{y - 16}" width="110" height="32" rx="16" fill="#f1cf9a" stroke="#9c6b2f" stroke-width="2"/>')
        s.append(f'<text x="95" y="{y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#4a3b2f" {FONT}>{name}</text>')
        s.append(f'<path d="M152 {y} L200 {y}" stroke="#8c7763" stroke-width="1.6" marker-end="url(#ar2)"/>')
        xx = 222
        for t in tox:
            if t == 'a':
                s.append(f'<circle cx="{xx}" cy="{y}" r="10" fill="#e67e22"/><text x="{xx}" y="{y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" {FONT}>α</text>')
            elif t == 'b':
                s.append(f'<polygon points="{xx},{y - 12} {xx + 12},{y} {xx},{y + 12} {xx - 12},{y}" fill="#8e44ad"/><text x="{xx}" y="{y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" {FONT}>β</text>')
            else:
                s.append(f'<circle cx="{xx}" cy="{y}" r="11" fill="none" stroke="#2e7d32" stroke-width="5"/><text x="{xx + 28}" y="{y + 4}" font-size="11" font-weight="700" fill="#2e7d32" {FONT}>NetB</text>')
            xx += 34
    s.append(f'<text x="250" y="262" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>同一種菌，依帶哪些毒素基因分 A、C、G…（每型都有 α，差在多出來的那個）</text>')
    # 肉毒
    s.append(f'<text x="640" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>肉毒梭菌：看「毒素本身」是哪一型</text>')
    s.append(f'<rect x="520" y="54" width="110" height="32" rx="16" fill="#f1cf9a" stroke="#9c6b2f" stroke-width="2"/><text x="575" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#4a3b2f" {FONT}>C. botulinum</text>')
    s.append('<path d="M632 70 L680 70" stroke="#8c7763" stroke-width="1.6" marker-end="url(#ar2)"/>')
    s.append(f'<rect x="690" y="56" width="44" height="28" rx="6" fill="#c0392b"/><text x="712" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" {FONT}>C</text>')
    s.append(f'<text x="750" y="75" font-size="12" fill="#4a3b2f" {FONT}>BoNT/C</text>')
    s.append(antibody(690, 150, 0, '#2e6da4', 'sq'))
    s.append(f'<text x="560" y="140" font-size="12.5" fill="#4a3b2f" {FONT}>抗 C 抗毒素</text><text x="560" y="158" font-size="12.5" fill="#2e7d32" font-weight="700" {FONT}>→ 中和 C 型毒素</text>')
    s.append(f'<text x="560" y="182" font-size="12.5" fill="#c62828" font-weight="700" {FONT}>→ 中和不了 A、E 型</text>')
    s.append(f'<text x="640" y="232" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>A–G 是「毒素的血清型」：用哪一型抗毒素能中和來分</text>')
    s.append(f'<text x="640" y="252" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>（講義：BoNT 傳統分血清型 A 到 G）</text>')
    defs = '<defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker></defs>'
    s.append('<line x1="470" y1="44" x2="470" y2="250" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(defs + ''.join(s), '0 0 820 275', '毒素型示意圖')


# ── 圖 4：基因型＝讀序列 ──
def fig_genotype():
    s = []
    s.append(f'<text x="250" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>把同一段基因定序，逐字比較</text>')
    seqs = [('分離株 1', 'ATGCCTAGGATCAAG', set()), ('分離株 2', 'ATGCCTAGGATCAAG', {}), ('分離株 3', 'ATGTCTAGCATCGAG', {3, 8, 12}),
            ('分離株 4', 'ATGTCTAGCATCGAG', {3, 8, 12})]
    for i, (name, seq, diff) in enumerate(seqs):
        y = 62 + i * 34
        s.append(f'<text x="20" y="{y + 5}" font-size="12.5" fill="#4a3b2f" {FONT}>{name}</text>')
        for j, ch in enumerate(seq):
            x = 92 + j * 22
            hi = j in diff
            s.append(f'<rect x="{x}" y="{y - 12}" width="20" height="22" rx="3" fill="{"#f6c6c0" if hi else "#efe8dc"}"/>'
                     f'<text x="{x + 10}" y="{y + 4}" text-anchor="middle" font-size="12.5" font-family="ui-monospace,Menlo,monospace" font-weight="{700 if hi else 400}" fill="{"#c0392b" if hi else "#4a3b2f"}">{ch}</text>')
    s.append(f'<text x="250" y="210" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>序列相似的歸成同一群 → 1、2 一群，3、4 另一群（紅字＝不同的鹼基）</text>')
    # 樹
    s.append(f'<text x="640" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3b2f" {FONT}>再畫成親緣樹：每一群＝一個基因型</text>')
    tree = [('A', '鸚鵡', 62), ('B', '鴿', 102), ('C', '水禽', 142), ('D', '火雞', 182)]
    s.append('<path d="M520 122 L560 122 M560 82 L560 162 M560 82 L600 82 M560 162 L600 162 M600 62 L600 102 M600 142 L600 182" stroke="#8c7763" stroke-width="2" fill="none"/>')
    for g, host, y in tree:
        s.append(f'<path d="M600 {y} L650 {y}" stroke="#8c7763" stroke-width="2"/><rect x="652" y="{y - 13}" width="26" height="26" rx="5" fill="#b9770e"/>'
                 f'<text x="665" y="{y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" {FONT}>{g}</text>'
                 f'<text x="688" y="{y + 5}" font-size="13" fill="#4a3b2f" {FONT}>基因型 {g}：主要在{host}</text>')
    s.append(f'<text x="640" y="230" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>例：家禽披衣菌症 <tspan font-style="italic">C. psittaci</tspan> 的基因型 A–D</text>')
    s.append('<line x1="470" y1="44" x2="470" y2="240" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(''.join(s), '0 0 820 250', '基因型示意圖')


# ── 圖 5：受體與中和抗體 ──
def fig_receptor():
    s = []
    s.append(f'<text x="210" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#4a3b2f" {FONT}>① 病毒表面蛋白抓住細胞受體 → 進入細胞</text>')
    s.append(f'<text x="620" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#4a3b2f" {FONT}>② 抗體蓋住表面蛋白 → 抓不到受體（中和）</text>')
    for ox, blocked in ((0, False), (410, True)):
        # 細胞膜
        s.append(f'<path d="M{ox + 30} 200 L{ox + 390} 200" stroke="#a6826a" stroke-width="6"/>')
        s.append(f'<rect x="{ox + 30}" y="203" width="360" height="40" fill="#f6e3c6"/>')
        s.append(f'<text x="{ox + 210}" y="230" text-anchor="middle" font-size="12" fill="#7a5a3a" {FONT}>宿主細胞</text>')
        for rx in range(ox + 70, ox + 380, 60):
            s.append(f'<path d="M{rx} 200 L{rx} 182 M{rx - 8} 174 Q{rx} 190 {rx + 8} 174" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>')
        # 病毒
        vx, vy = ox + 190, 100
        s.append(f'<circle cx="{vx}" cy="{vy}" r="36" fill="#e8eef7" stroke="#5b7fa6" stroke-width="2.2"/>')
        for t in (math.pi / 2 - 0.5, math.pi / 2, math.pi / 2 + 0.5, -math.pi / 2, 0.3, math.pi - 0.3):
            x1, y1 = vx + 36 * math.cos(t), vy + 36 * math.sin(t)
            x2, y2 = vx + 52 * math.cos(t), vy + 52 * math.sin(t)
            s.append(f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="#c0392b" stroke-width="2.6"/><circle cx="{x2:.1f}" cy="{y2:.1f}" r="5" fill="#c0392b"/>')
        if blocked:
            s.append(antibody(vx, 168, 0, '#2e6da4', 'tri'))
            s.append(f'<text x="{vx + 34}" y="186" font-size="16" font-weight="700" fill="#c62828" {FONT}>✗</text>')
        else:
            s.append(f'<path d="M{vx} 152 L{vx} 172" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="3 2"/>')
    s.append(f'<text x="410" y="262" text-anchor="middle" font-size="12" fill="#7a6a5a" {FONT}>紅色＝病毒表面蛋白（例：禽流感 HA、aMPV 的 G）；綠色＝細胞受體；藍色 Y＝抗體</text>')
    s.append('<line x1="410" y1="44" x2="410" y2="245" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(''.join(s), '0 0 820 275', '受體與中和抗體示意圖')


# ── 專題 3：革蘭氏、芽孢、氧氣 ──
def _t(x, y, txt, size=12.5, color='#4a3b2f', anchor='start', weight=400):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{color}" {FONT}>{txt}</text>'


def fig_gram_wall():
    """細胞壁剖面：左陽性（厚肽聚糖），右陰性（外膜＋LPS＋薄肽聚糖）；標籤在兩側外緣"""
    s = []
    s.append(_t(240, 22, '革蘭氏陽性（Gram +）', 15, '#5b2c83', 'middle', 700))
    s.append(_t(580, 22, '革蘭氏陰性（Gram −）', 15, '#b03a5b', 'middle', 700))
    def membrane(x0, x1, y):
        out = ''
        for x in range(x0, x1, 12):
            out += f'<circle cx="{x + 6}" cy="{y}" r="4" fill="#e9b949"/><circle cx="{x + 6}" cy="{y + 16}" r="4" fill="#e9b949"/>'
            out += f'<path d="M{x + 4} {y + 4} L{x + 4} {y + 12} M{x + 8} {y + 4} L{x + 8} {y + 12}" stroke="#b08a2a" stroke-width="1"/>'
        return out
    g = []
    # 陽性：x 110–380
    g.append('<rect x="110" y="60" width="270" height="86" fill="#c7a6e0" stroke="#5b2c83" stroke-width="1.5"/>')
    for y in range(68, 146, 10):
        g.append(f'<path d="M110 {y} L380 {y}" stroke="#8e63b3" stroke-width="1.2"/>')
    for x in range(125, 380, 45):
        g.append(f'<path d="M{x} 146 L{x} 50" stroke="#5b2c83" stroke-width="2"/><circle cx="{x}" cy="48" r="3.5" fill="#5b2c83"/>')
    g.append(membrane(110, 380, 152))
    g.append('<rect x="110" y="176" width="270" height="26" fill="#f6efe4"/>')
    g.append(_t(245, 194, '細胞質', 12, '#7a6a5a', 'middle'))
    g.append(_t(102, 52, '磷壁酸', 12, '#5b2c83', 'end'))
    g.append(_t(102, 100, '厚肽聚糖', 12.5, '#5b2c83', 'end', 700) + _t(102, 116, '20–80 nm', 11, '#5b2c83', 'end'))
    g.append(_t(102, 166, '細胞膜', 12, '#8c6a14', 'end'))
    # 陰性：x 440–710
    ox, w = 440, 270
    for x in range(ox + 14, ox + w, 30):
        g.append(f'<path d="M{x} 62 C{x - 4} 54 {x + 4} 48 {x} 40 C{x - 4} 34 {x + 3} 30 {x} 24" stroke="#b03a5b" stroke-width="2" fill="none" stroke-dasharray="3 2"/>')
    g.append(membrane(ox, ox + w, 62))
    g.append(f'<rect x="{ox}" y="86" width="{w}" height="56" fill="#fdf0f3"/>')
    g.append(f'<rect x="{ox}" y="104" width="{w}" height="12" fill="#f2b8c6" stroke="#b03a5b" stroke-width="1"/>')
    g.append(membrane(ox, ox + w, 146))
    g.append(f'<rect x="{ox}" y="170" width="{w}" height="32" fill="#f6efe4"/>')
    g.append(_t(ox + w / 2, 192, '細胞質', 12, '#7a6a5a', 'middle'))
    L = ox + w + 8
    g.append(_t(L, 36, 'LPS', 12, '#b03a5b', 'start', 700) + _t(L, 51, 'O 抗原＋內毒素', 11, '#b03a5b'))
    g.append(_t(L, 76, '外膜', 11.5, '#8c6a14'))
    g.append(_t(L, 98, '周質空間', 11, '#7a6a5a'))
    g.append(_t(L, 114, '薄肽聚糖', 12, '#b03a5b', 'start', 700) + _t(L, 129, '2–7 nm', 11, '#b03a5b'))
    g.append(_t(L, 160, '內膜', 11.5, '#8c6a14') + _t(L, 174, '（細胞膜）', 11, '#8c6a14'))
    g.append('<line x1="410" y1="24" x2="410" y2="206" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    s.append('<g transform="translate(0 14)">' + ''.join(g) + '</g>')
    s.append(_t(410, 246, '酒精脫色時：陽性的厚肽聚糖把紫色鎖住；陰性的外膜被酒精溶掉、薄肽聚糖鎖不住 → 紫色被洗掉', 12, '#4a3b2f', 'middle'))
    return wrap(''.join(s), '0 0 820 260', '革蘭氏陽性與陰性細胞壁剖面示意圖')


def fig_gram_stain():
    """四個步驟，上排陽性、下排陰性"""
    s = []
    steps = [('① 結晶紫', '#6a3d9a', '#6a3d9a'), ('② 碘液', '#4b2577', '#4b2577'), ('③ 酒精脫色', '#4b2577', '#f2ece6'), ('④ 番紅（複染）', '#4b2577', '#d8607e')]
    for i, (name, cpos, cneg) in enumerate(steps):
        x = 120 + i * 180
        s.append(_t(x, 26, name, 13.5, '#4a3b2f', 'middle', 700))
        for row, (col, lab) in enumerate(((cpos, '陽性'), (cneg, '陰性'))):
            y = 70 + row * 70
            s.append(f'<rect x="{x - 40}" y="{y - 16}" width="80" height="32" rx="16" fill="{col}" stroke="#7a6a5a" stroke-width="1"/>')
        if i < 3:
            s.append(f'<path d="M{x + 52} 102 L{x + 120} 102" stroke="#8c7763" stroke-width="1.6" marker-end="url(#ar3)"/>')
    s.append(_t(22, 75, '陽性', 13, '#5b2c83', 'start', 700) + _t(22, 145, '陰性', 13, '#b03a5b', 'start', 700))
    s.append(_t(660, 192, '→ 最後：陽性＝紫色、陰性＝粉紅／紅色', 13, '#4a3b2f', 'middle', 700))
    s.append(_t(300, 192, '關鍵在第 ③ 步：陰性菌被酒精洗成無色，才會被番紅染紅', 12, '#7a6a5a', 'middle'))
    defs = '<defs><marker id="ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker></defs>'
    return wrap(defs + ''.join(s), '0 0 820 210', '革蘭氏染色步驟示意圖')


def fig_spore():
    """芽孢循環"""
    s = []
    s.append(_t(410, 26, '芽孢（endospore）：細菌的「休眠膠囊」', 15, '#4a3b2f', 'middle', 700))
    # 營養細胞
    s.append('<rect x="60" y="80" width="130" height="50" rx="25" fill="#f1cf9a" stroke="#9c6b2f" stroke-width="2"/>')
    s.append(_t(125, 150, '① 營養細胞（會長、會產毒）', 12, '#4a3b2f', 'middle'))
    # 形成芽孢
    s.append('<rect x="290" y="80" width="130" height="50" rx="25" fill="#f1cf9a" stroke="#9c6b2f" stroke-width="2"/><ellipse cx="390" cy="105" rx="18" ry="13" fill="#fff8e6" stroke="#5e4630" stroke-width="3"/>')
    s.append(_t(355, 150, '② 環境變差 → 在菌體內形成芽孢', 12, '#4a3b2f', 'middle'))
    # 游離芽孢
    s.append('<ellipse cx="590" cy="105" rx="22" ry="16" fill="#fff8e6" stroke="#5e4630" stroke-width="4"/><ellipse cx="590" cy="105" rx="12" ry="8" fill="#e8d6b4"/>')
    s.append(_t(590, 150, '③ 菌體破掉，芽孢留在土裡、墊料、屍體', 12, '#4a3b2f', 'middle'))
    s.append(_t(590, 168, '耐熱、耐乾、耐消毒劑，可存活多年', 12, '#c0392b', 'middle', 700))
    # 回到營養細胞
    s.append('<path d="M195 105 L280 105" stroke="#8c7763" stroke-width="1.8" marker-end="url(#ar4)"/><path d="M425 105 L560 105" stroke="#8c7763" stroke-width="1.8" marker-end="url(#ar4)"/>')
    s.append('<path d="M590 180 C590 214 150 214 125 168" stroke="#2e7d32" stroke-width="1.8" fill="none" marker-end="url(#ar5)"/>')
    s.append(_t(360, 236, '④ 進到適合的環境（例：腸道、厭氧的傷口或腐屍）→ 發芽變回營養細胞', 12, '#2e7d32', 'middle', 700))
    defs = ('<defs><marker id="ar4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker>'
            '<marker id="ar5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2e7d32"/></marker></defs>')
    return wrap(defs + ''.join(s), '0 0 820 250', '芽孢循環示意圖')


def fig_oxygen():
    """硫乙醇酸鹽培養管：菌長在哪一層"""
    s = []
    tubes = [('需氧', '只長在最上面', [(0, 4)], '例：結核菌（補充）'),
             ('兼性厭氧', '有氧沒氧都能長', [(0, 9), (1, 7), (2, 6), (3, 5), (4, 5), (5, 4)], '例：沙門氏菌、家禽霍亂'),
             ('嚴格厭氧', '只長在下面，碰到氧就不行', [(4, 4), (5, 6), (6, 8)], '例：梭菌（肉毒、產氣莢膜）')]
    for i, (name, note, layers, ex) in enumerate(tubes):
        x = 100 + i * 170
        s.append(_t(x, 26, name, 14, '#4a3b2f', 'middle', 700))
        s.append(f'<defs><linearGradient id="og{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c6c6"/><stop offset=".35" stop-color="#fbf1e6"/><stop offset="1" stop-color="#f4ecdf"/></linearGradient></defs>')
        s.append(f'<path d="M{x - 26} 44 L{x - 26} 190 Q{x - 26} 210 {x} 210 Q{x + 26} 210 {x + 26} 190 L{x + 26} 44" fill="url(#og{i})" stroke="#8c7763" stroke-width="2"/>')
        import random
        rnd = random.Random(i)
        for layer, n in layers:
            for _ in range(n):
                px, py = x + rnd.uniform(-18, 18), 54 + layer * 22 + rnd.uniform(0, 16)
                s.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="2.6" fill="#5e4630"/>')
        s.append(_t(x, 232, note, 11.5, '#4a3b2f', 'middle'))
        s.append(_t(x, 250, ex, 11.5, '#7a6a5a', 'middle'))
    s.append(_t(560, 60, '← 上：氧多', 11, '#c0392b', 'start') + _t(560, 200, '← 下：無氧', 11, '#7a6a5a', 'start'))
    # 燭罐／CO2 培養
    jx = 705
    s.append(_t(jx, 26, '喜 CO2', 14, '#4a3b2f', 'middle', 700))
    s.append(f'<rect x="{jx - 60}" y="50" width="120" height="150" rx="14" fill="#eef4f8" stroke="#5b7fa6" stroke-width="2"/><rect x="{jx - 66}" y="42" width="132" height="14" rx="5" fill="#5b7fa6"/>')
    for k in range(4):
        y = 180 - k * 14
        s.append(f'<ellipse cx="{jx - 18}" cy="{y}" rx="30" ry="6" fill="#f4d7d2" stroke="#b56a5e"/>')
    s.append(f'<rect x="{jx + 26}" y="150" width="12" height="38" fill="#fff" stroke="#9a8a78"/><path d="M{jx + 32} 150 C{jx + 26} 140 {jx + 34} 134 {jx + 32} 128 C{jx + 40} 138 {jx + 38} 146 {jx + 32} 150 Z" fill="#f39c12"/>')
    s.append(_t(jx, 100, 'CO2 5–10%', 12, '#5b7fa6', 'middle', 700))
    s.append(_t(jx, 232, '燭罐或 CO2 培養箱', 11.5, '#4a3b2f', 'middle'))
    s.append(_t(jx, 250, '例：傳染性鼻炎、RA、結核', 11.5, '#7a6a5a', 'middle'))
    s.append('<line x1="610" y1="40" x2="610" y2="250" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(''.join(s), '0 0 820 262', '細菌對氧氣需求的示意圖')


# ── 專題 4：鑑定試驗 ──
def _box(x, y, w, h, lines, fill='#fff', stroke='#8c7763', bold_first=True, size=12):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="7" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
    n = len(lines); y0 = y + h / 2 - (n - 1) * (size + 3) / 2 + size * .35
    for i, ln in enumerate(lines):
        out += _t(x + w / 2, y0 + i * (size + 3), ln, size, '#3b3029', 'middle', 700 if (bold_first and i == 0) else 400)
    return out


def _ln(x1, y1, x2, y2, label=''):
    s = f'<path d="M{x1} {y1} L{x2} {y2}" stroke="#8c7763" stroke-width="1.5" fill="none" marker-end="url(#ar6)"/>'
    if label:
        s += f'<rect x="{(x1 + x2) / 2 - len(label) * 6.5 - 4}" y="{(y1 + y2) / 2 - 10}" width="{len(label) * 13 + 8}" height="17" rx="4" fill="#fbf8f2"/>'
        s += _t((x1 + x2) / 2, (y1 + y2) / 2 + 3, label, 11.5, '#b05a2a', 'middle', 700)
    return s


def fig_bact_tree():
    """期末細菌的鑑定決策樹"""
    s = []
    P, N, G = '#efe4f7', '#fbe6ec', '#eef4f8'
    s.append(_box(330, 12, 200, 40, ['分離到細菌 → 先做革蘭氏染色'], '#fff8e6'))
    # 第一層
    s.append(_box(40, 92, 170, 40, ['革蘭氏陽性（紫）'], P))
    s.append(_box(345, 92, 170, 40, ['革蘭氏陰性（紅）'], N))
    s.append(_box(650, 84, 210, 56, ['革蘭氏染不出來的特例', '抗酸染色 → 結核菌', '無細胞壁 → 黴漿菌'], G, size=11.5))
    s.append(_ln(380, 52, 140, 92) + _ln(430, 52, 430, 92) + _ln(480, 52, 740, 84))
    # 陽性分支
    s.append(_box(8, 180, 100, 56, ['球菌、葡萄串', 'β 溶血'], P))
    s.append(_box(116, 180, 100, 56, ['桿菌', '產芽孢、厭氧'], P))
    s.append(_ln(100, 132, 58, 180) + _ln(150, 132, 166, 180))
    s.append(_box(8, 280, 100, 70, ['葡萄球菌', '凝固酶＋', '甘露醇＋', '＝ S. aureus'], '#fff', size=11.5))
    s.append(_box(116, 280, 100, 70, ['梭菌', 'NE、UE、', '肉毒、GD'], '#fff', size=11.5))
    s.append(_ln(58, 236, 58, 280) + _ln(166, 236, 166, 280))
    # 陰性分支：MacConkey
    s.append(_ln(390, 132, 330, 180, '長') + _ln(470, 132, 560, 180, '不長'))
    s.append(_box(260, 180, 150, 40, ['MacConkey 會長', '（腸內菌）'], N, size=11.5))
    s.append(_box(490, 180, 150, 40, ['MacConkey 不長', ''], N, size=11.5))
    s.append(_ln(300, 220, 285, 280, '粉紅') + _ln(375, 220, 395, 280, '無色'))
    s.append(_box(225, 280, 115, 70, ['大腸桿菌', '乳糖發酵', 'EMB 金屬光澤', 'indole＋'], '#fff', size=11.5))
    s.append(_box(350, 280, 115, 70, ['沙門氏菌', '不發酵乳糖', 'XLD 紅帶黑心', '（H₂S）'], '#fff', size=11.5))
    s.append(_ln(520, 220, 520, 280, '兩端濃染') + _ln(615, 220, 690, 280, '需 NAD'))
    s.append(_box(470, 280, 170, 100, ['兩端濃染兩個怎麼分', '家禽霍亂：indole＋、', 'ornithine＋、發酵葡萄糖', 'RA：oxidase＋、明膠液化＋、', '不發酵醣、需 CO₂'], '#fff', size=11))
    s.append(_box(650, 280, 150, 70, ['傳染性鼻炎', '需 V 因子（NAD）', '衛星現象、燭罐'], '#fff', size=11.5))
    s.append(_t(430, 408, '示意圖：只放期末講義的細菌；實際鑑定要多項試驗一起看', 11.5, '#7a6a5a', 'middle'))
    defs = '<defs><marker id="ar6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker></defs>'
    return wrap(defs + ''.join(s), '0 0 870 420', '期末細菌鑑定決策樹')


def _well(cx, cy, kind):
    s = f'<circle cx="{cx}" cy="{cy}" r="24" fill="#fff" stroke="#9a8a78" stroke-width="1.5"/>'
    if kind == 'button':
        s += f'<circle cx="{cx}" cy="{cy}" r="7" fill="#b3262b"/>'
    elif kind == 'mat':
        s += f'<circle cx="{cx}" cy="{cy}" r="21" fill="#e9a5a5" opacity=".85"/>'
    return s


def fig_serology():
    s = []
    cols = [(110, '凝集反應'), (330, 'HA'), (550, 'HI'), (770, 'ELISA')]
    for x, t in cols:
        s.append(_t(x, 26, t, 15, '#4a3b2f', 'middle', 700))
    s.append(_t(110, 46, '測血清裡的抗體', 11.5, '#7a6a5a', 'middle') + _t(330, 46, '看病毒會不會黏紅血球', 11.5, '#7a6a5a', 'middle'))
    s.append(_t(550, 46, '用 HA 反過來測抗體', 11.5, '#7a6a5a', 'middle') + _t(770, 46, '用酵素顏色定量抗體', 11.5, '#7a6a5a', 'middle'))
    # 凝集：陽性結塊、陰性均勻
    import random
    r = random.Random(3)
    for (ox, lab, pos) in ((60, '陽性：結塊', True), (160, '陰性：均勻', False)):
        s.append(f'<rect x="{ox - 40}" y="70" width="80" height="80" rx="8" fill="#f6efe4" stroke="#b9a68f"/>')
        if pos:
            for cx, cy in ((ox - 15, 95), (ox + 14, 112), (ox - 6, 130)):
                for _ in range(9):
                    s.append(f'<circle cx="{cx + r.uniform(-7, 7):.1f}" cy="{cy + r.uniform(-6, 6):.1f}" r="2.6" fill="#5b4a3a"/>')
        else:
            for _ in range(26):
                s.append(f'<circle cx="{ox + r.uniform(-34, 34):.1f}" cy="{110 + r.uniform(-34, 34):.1f}" r="2.2" fill="#5b4a3a"/>')
        s.append(_t(ox, 168, lab, 11.5, '#4a3b2f', 'middle', 700))
    s.append(_t(110, 196, '抗原（死菌）＋血清', 11, '#7a6a5a', 'middle') + _t(110, 212, '有抗體 → 菌被黏成塊', 11, '#7a6a5a', 'middle'))
    s.append(_t(110, 236, '沙門氏菌、MG、MS', 11.5, '#b05a2a', 'middle', 700))
    # HA
    s.append(_well(290, 110, 'mat') + _well(370, 110, 'button'))
    s.append(_t(290, 152, '有病毒：', 11, '#4a3b2f', 'middle', 700) + _t(290, 167, '紅血球被拉成網、', 11, '#4a3b2f', 'middle') + _t(290, 182, '平鋪', 11, '#4a3b2f', 'middle'))
    s.append(_t(370, 152, '沒病毒：', 11, '#4a3b2f', 'middle', 700) + _t(370, 167, '紅血球沉成', 11, '#4a3b2f', 'middle') + _t(370, 182, '一顆紅點', 11, '#4a3b2f', 'middle'))
    s.append(_t(330, 212, '尿囊液做 HA，陽性代表', 11, '#7a6a5a', 'middle') + _t(330, 236, 'ND、AI 這類病毒', 11.5, '#b05a2a', 'middle', 700))
    # HI
    s.append(_well(510, 110, 'button') + _well(590, 110, 'mat'))
    s.append(_t(510, 152, '血清＋病毒：', 11, '#4a3b2f', 'middle', 700) + _t(510, 167, '抗體擋住病毒', 11, '#4a3b2f', 'middle') + _t(510, 182, '→ 紅點＝抑制', 11, '#4a3b2f', 'middle'))
    s.append(_t(590, 152, '稀釋太多：', 11, '#4a3b2f', 'middle', 700) + _t(590, 167, '抗體不夠', 11, '#4a3b2f', 'middle') + _t(590, 182, '→ 又平鋪', 11, '#4a3b2f', 'middle'))
    s.append(_t(550, 212, '還能抑制的最高稀釋倍數', 11, '#7a6a5a', 'middle') + _t(550, 236, '＝ HI 力價（ND、AI）', 11.5, '#b05a2a', 'middle', 700))
    # ELISA
    for i, a in enumerate((.15, .45, .8)):
        cx = 720 + i * 50
        s.append(f'<rect x="{cx - 18}" y="80" width="36" height="60" rx="6" fill="#fff" stroke="#9a8a78" stroke-width="1.4"/>')
        s.append(f'<rect x="{cx - 16}" y="104" width="32" height="34" rx="4" fill="#e0a020" opacity="{a}"/>')
    s.append(_t(770, 160, '顏色越深＝抗體越多', 11, '#4a3b2f', 'middle', 700))
    s.append(_t(770, 180, '盤底塗抗原 → 加血清 →', 11, '#7a6a5a', 'middle') + _t(770, 196, '加酵素標記二抗 → 呈色', 11, '#7a6a5a', 'middle'))
    s.append(_t(770, 236, '大多數病的抗體判讀', 11.5, '#b05a2a', 'middle', 700))
    for x in (220, 440, 660):
        s.append(f'<line x1="{x}" y1="16" x2="{x}" y2="244" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(''.join(s), '0 0 880 252', '凝集、HA、HI、ELISA 原理示意圖')


# ── 專題 5：移行（母源）抗體 ──
def fig_maternal():
    s = []
    # 左：怎麼傳
    s.append(_t(215, 24, '① 母雞怎麼把抗體傳給小雞', 14, '#4a3b2f', 'middle', 700))
    s.append(f'<ellipse cx="90" cy="130" rx="46" ry="58" fill="#fdf3dc" stroke="#9c6b2f" stroke-width="2"/>')
    s.append(f'<ellipse cx="90" cy="142" rx="24" ry="26" fill="#f6c94a" stroke="#b08414"/>')
    s.append(_t(90, 147, 'IgY', 12.5, '#5a3c00', 'middle', 700) + _t(90, 100, '蛋白', 11.5, '#7a5a2a', 'middle') + _t(90, 112, 'IgA、IgM', 11, '#7a5a2a', 'middle'))
    s.append(_t(90, 208, '卵黃：IgY（濃度常高於母雞）', 10.5, '#4a3b2f', 'middle') + _t(90, 222, '蛋白：IgA、IgM（輸卵管加入）', 10.5, '#4a3b2f', 'middle'))
    s.append('<path d="M142 142 L196 142" stroke="#8c7763" stroke-width="2" marker-end="url(#ar7)"/>')
    s.append(_t(169, 132, '胚胎吸收', 10.5, '#b05a2a', 'middle', 700) + _t(169, 160, '第 7 天起', 10, '#7a6a5a', 'middle'))
    s.append(f'<circle cx="262" cy="118" r="34" fill="#fff5d6" stroke="#9c6b2f" stroke-width="2"/><circle cx="262" cy="150" r="38" fill="#fff5d6" stroke="#9c6b2f" stroke-width="2"/>')
    s.append(_t(262, 114, '小雞', 12, '#4a3b2f', 'middle', 700) + _t(262, 154, '血液：IgY', 11, '#4a3b2f', 'middle', 700) + _t(262, 168, '腸道：IgM、IgA', 10.5, '#4a3b2f', 'middle'))
    s.append(_t(262, 208, '孵出前 3 天大量吸收', 10.5, '#4a3b2f', 'middle') + _t(262, 222, '孵出後 2 天齡最高', 10.5, '#4a3b2f', 'middle'))
    s.append('<line x1="340" y1="40" x2="340" y2="236" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    # 右：曲線
    s.append(_t(610, 24, '② 母源抗體一路掉，疫苗抗體還沒起來 → 保護缺口', 14, '#4a3b2f', 'middle', 700))
    X0, Y0, W, H = 380, 210, 440, 150
    s.append(f'<path d="M{X0} {Y0 - H} L{X0} {Y0} L{X0 + W} {Y0}" stroke="#8c7763" stroke-width="1.6" fill="none"/>')
    s.append(_t(X0 - 6, Y0 - H + 4, '抗體', 11, '#7a6a5a', 'end') + _t(X0 + W, Y0 + 16, '日齡 →', 11, '#7a6a5a', 'end'))
    # 閾值
    ty = Y0 - 52
    s.append(f'<line x1="{X0}" y1="{ty}" x2="{X0 + W}" y2="{ty}" stroke="#2e7d32" stroke-width="1.4" stroke-dasharray="6 4"/>')
    s.append(_t(X0 + W + 4, ty + 4, '保護力', 10.5, '#2e7d32', 'start', 700))
    # 被動（母源）下降曲線
    pts = [(X0, Y0 - 140), (X0 + 60, Y0 - 100), (X0 + 120, Y0 - 66), (X0 + 180, Y0 - 44), (X0 + 240, Y0 - 24), (X0 + 300, Y0 - 12)]
    s.append('<path d="M' + ' L'.join(f'{x} {y}' for x, y in pts) + '" stroke="#c0392b" stroke-width="3" fill="none"/>')
    s.append(_t(X0 + 20, Y0 - 140, '母源抗體（被動）', 11.5, '#c0392b', 'start', 700))
    # 主動（疫苗）上升
    ap = [(X0 + 150, Y0 - 4), (X0 + 215, Y0 - 20), (X0 + 280, Y0 - 62), (X0 + 340, Y0 - 100), (X0 + 420, Y0 - 120)]
    s.append('<path d="M' + ' L'.join(f'{x} {y}' for x, y in ap) + '" stroke="#2e6da4" stroke-width="3" fill="none" stroke-dasharray="8 4"/>')
    s.append(_t(X0 + 300, Y0 - 128, '疫苗抗體（主動）', 11.5, '#2e6da4', 'start', 700))
    # 缺口
    gx0 = X0 + 190; gx1 = X0 + 262
    s.append(f'<rect x="{gx0}" y="{ty}" width="{gx1 - gx0}" height="{Y0 - ty}" fill="#f5b7b1" opacity=".45"/>')
    s.append(_t((gx0 + gx1) / 2, Y0 - 22, '缺口', 12.5, '#a93226', 'middle', 700))
    s.append(_t((gx0 + gx1) / 2, Y0 - 8, '沒有保護', 10.5, '#a93226', 'middle'))
    # 太早/太晚
    s.append(_t(X0 + 60, Y0 + 34, '太早打：活毒被母源抗體中和', 11, '#c0392b', 'middle', 700))
    s.append(_t(X0 + 340, Y0 + 34, '太晚打：落在缺口裡', 11, '#2e6da4', 'middle', 700))
    s.append('<path d="M' + f'{X0 + 60} {Y0 + 2} L{X0 + 60} {Y0 + 22}' + '" stroke="#c0392b" stroke-width="1.6" marker-end="url(#ar7)"/>')
    s.append(_t(X0, Y0 + 52, '半衰期約 4 天：每 4 天減半；3–4 週齡幾乎歸零（第 16、17 份講義）', 10.5, '#7a6a5a', 'start'))
    defs = '<defs><marker id="ar7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker></defs>'
    return wrap(defs + ''.join(s), '0 0 880 285', '移行（母源）抗體傳遞與保護缺口示意圖')


# ── 專題 6：血清、血漿與採血管 ──
def _tube(x, y, layers, w=44, h=120):
    """layers: [(比例, 顏色, 標記)] 由上到下"""
    s = f'<defs><clipPath id="tc{x}"><path d="M{x} {y} L{x} {y + h - w / 2} Q{x} {y + h} {x + w / 2} {y + h} Q{x + w} {y + h} {x + w} {y + h - w / 2} L{x + w} {y} Z"/></clipPath></defs>'
    cy = y
    s += f'<g clip-path="url(#tc{x})">'
    for frac, col in layers:
        hh = h * frac
        s += f'<rect x="{x}" y="{cy}" width="{w}" height="{hh + 1}" fill="{col}"/>'
        cy += hh
    s += '</g>'
    s += f'<path d="M{x} {y} L{x} {y + h - w / 2} Q{x} {y + h} {x + w / 2} {y + h} Q{x + w} {y + h} {x + w} {y + h - w / 2} L{x + w} {y}" fill="none" stroke="#8c7763" stroke-width="2"/>'
    s += f'<rect x="{x - 3}" y="{y - 9}" width="{w + 6}" height="10" rx="3" fill="#8c7763"/>'
    return s


def fig_serum_plasma():
    s = []
    s.append(_t(440, 22, '同一管血，拿出來後兩條路', 15, '#4a3b2f', 'middle', 700))
    s.append(_box(330, 36, 220, 36, ['全血：血球＋血小板＋血漿'], '#fff8e6'))
    s.append(_ln(380, 72, 215, 112) + _ln(500, 72, 665, 112))
    # 左：不加抗凝劑
    s.append(_box(70, 112, 290, 34, ['不加抗凝劑：靜置，讓它凝固'], '#fbe9e7'))
    s.append(_t(215, 166, '纖維蛋白原 → 纖維蛋白，把血球黏成血塊', 11.5, '#4a3b2f', 'middle'))
    s.append(_t(215, 183, '（凝固需要 Ca²⁺）', 11, '#7a6a5a', 'middle'))
    s.append('<path d="M215 192 L215 208" stroke="#8c7763" stroke-width="1.5" marker-end="url(#ar6)"/>' + _t(285, 204, '離心', 11, '#b05a2a', 'start', 700))
    s.append(_tube(120, 212, [(.55, '#f3d06a'), (.45, '#7d1f1f')], h=100))
    s.append(_t(184, 248, '血清', 13, '#8a6200', 'start', 700) + _t(184, 264, '沒有纖維蛋白', 11, '#4a3b2f', 'start') + _t(184, 280, '鉀較高', 11, '#4a3b2f', 'start'))
    s.append(_t(184, 306, '血塊（血球＋纖維蛋白）', 11, '#7d1f1f', 'start'))
    # 右：加抗凝劑
    s.append(_box(520, 112, 290, 34, ['加抗凝劑：不讓它凝固'], '#e8f1f8'))
    s.append(_t(665, 166, 'EDTA、citrate、oxalate：抓走血鈣 → 凝固停住', 11.5, '#4a3b2f', 'middle'))
    s.append(_t(665, 183, '肝素：不抓鈣，用來測離子', 11, '#7a6a5a', 'middle'))
    s.append('<path d="M665 192 L665 208" stroke="#8c7763" stroke-width="1.5" marker-end="url(#ar6)"/>' + _t(735, 204, '離心', 11, '#b05a2a', 'start', 700))
    s.append(_tube(570, 212, [(.5, '#f9e79f'), (.04, '#f6f6f2'), (.46, '#b02a2a')], h=100))
    s.append(_t(634, 248, '血漿', 13, '#8a6200', 'start', 700) + _t(634, 264, '含纖維蛋白原', 11, '#4a3b2f', 'start') + _t(634, 280, '總蛋白較高', 11, '#4a3b2f', 'start'))
    s.append(_t(634, 306, '血球沉在底部', 11, '#b02a2a', 'start'))
    s.append('<line x1="440" y1="100" x2="440" y2="320" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    defs = '<defs><marker id="ar6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8c7763"/></marker></defs>'
    s.append(defs)
    return wrap(''.join(s), '0 0 880 330', '血清與血漿的製備示意圖')


# ── 專題 8：偽膜好不好剝 ──
def fig_membrane():
    """兩欄：淺層偽膜（黏膜底下完整，好剝） vs 深層偽膜（壞死到固有層，剝了流血）"""
    s = []

    def tissue(x0, deep):
        w = 330
        # 固有層＋微血管
        s.append(f'<rect x="{x0}" y="150" width="{w}" height="70" fill="#f6e3dc" stroke="#c9a99a"/>')
        for k in range(6):
            cx = x0 + 30 + k * 55
            s.append(f'<ellipse cx="{cx}" cy="192" rx="14" ry="6" fill="#d9534f" opacity=".75"/>')
        # 基底膜
        s.append(f'<line x1="{x0}" y1="150" x2="{x0 + w}" y2="150" stroke="#7a5c4a" stroke-width="2" stroke-dasharray="{"5 4" if deep else "0"}"/>')
        # 上皮細胞
        for k in range(11):
            cx = x0 + 15 + k * 30
            if deep and 3 <= k <= 8:
                s.append(f'<rect x="{cx - 13}" y="118" width="26" height="30" rx="4" fill="#cfc8c0" stroke="#9a8f86" stroke-dasharray="3 2"/>')
            else:
                s.append(f'<rect x="{cx - 13}" y="118" width="26" height="30" rx="4" fill="#f4c7b8" stroke="#b07a66"/><circle cx="{cx}" cy="133" r="5" fill="#8a4f3d"/>')
        # 偽膜
        if deep:
            s.append(f'<path d="M{x0 + 90} 104 Q{x0 + 170} 86 {x0 + 250} 104 L{x0 + 250} 116 L{x0 + 90} 116 Z" fill="#f2d36b" stroke="#b8962b"/>')
            for k in range(9):
                fx = x0 + 98 + k * 18
                s.append(f'<path d="M{fx} 112 L{fx + 4} 140 L{fx - 3} 168" stroke="#b8962b" stroke-width="2" fill="none"/>')
        else:
            s.append(f'<path d="M{x0 + 90} 96 Q{x0 + 170} 78 {x0 + 250} 96 L{x0 + 250} 110 L{x0 + 90} 110 Z" fill="#f2d36b" stroke="#b8962b"/>')
        s.append(_t(x0 + 170, 101 if not deep else 108, '偽膜', 11.5, '#5e4a12', 'middle', 700))
        # 標籤
        s.append(_t(x0 + w + 6, 136, '上皮', 11, '#7a6a5a') + _t(x0 + w + 6, 154, '基底膜', 11, '#7a6a5a') + _t(x0 + w + 6, 196, '固有層（血管）', 11, '#7a6a5a'))

    tissue(20, False)
    s.append(_t(185, 30, '① 淺層：偽膜「蓋在」表面', 14, '#3b3029', 'middle', 700))
    s.append(_t(185, 52, '上皮與基底膜大致完整，偽膜沒有長進組織', 11.5, '#4a3b2f', 'middle'))
    s.append(f'<path d="M150 74 Q185 50 220 74" stroke="#2e7d32" stroke-width="2.5" fill="none" marker-end="url(#mArr)"/>')
    s.append(_t(185, 246, '→ 一撥就掉，底下黏膜還在（不太出血）', 12, '#2e7d32', 'middle', 700))
    s.append(_t(185, 266, '念珠菌（嗉囊）、ILT（氣管）', 11.5, '#7a6a5a', 'middle'))

    tissue(470, True)
    s.append(_t(635, 30, '② 深層：偽膜「長進」壞死組織', 14, '#3b3029', 'middle', 700))
    s.append(_t(635, 52, '上皮壞死、纖維素網深入到固有層', 11.5, '#4a3b2f', 'middle'))
    s.append(_t(635, 246, '→ 黏得很牢；硬剝會連組織撕下，留下出血潰瘍', 12, '#c0392b', 'middle', 700))
    s.append(_t(635, 266, '禽痘白喉型、壞死性腸炎（Turkish towel）、鴨瘟偽膜性潰瘍', 11.5, '#7a6a5a', 'middle'))
    s.append('<defs><marker id="mArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2e7d32"/></marker></defs>')
    s.append('<line x1="440" y1="20" x2="440" y2="270" stroke="#d8cbb8" stroke-dasharray="4 4"/>')
    return wrap(''.join(s), '0 0 900 280', '淺層與深層偽膜的組織示意圖')


def fig_capd3():
    """鈣、磷、D3、PTH 調控網：D3 活化三步、PTH 三個作用、腸／骨／腎"""
    s = ['<defs>'
         '<marker id="cpA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#5a4a3c"/></marker>'
         '<marker id="cpR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#c0392b"/></marker>'
         '<marker id="cpB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#2e6da4"/></marker>'
         '</defs>']

    def box(x, y, w, h, t1, t2, fill, stroke):
        s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="1.8"/>')
        s.append(_t(x + w / 2, y + h / 2 - 4, t1, 14, '#3b3029', 'middle', 700))
        s.append(_t(x + w / 2, y + h / 2 + 15, t2, 11.5, '#4a3b2f', 'middle'))

    def ln(d, col='#5a4a3c', m='cpA', dash=''):
        s.append(f'<path d="{d}" stroke="{col}" stroke-width="2.2" fill="none" marker-end="url(#{m})"{" stroke-dasharray=" + chr(34) + dash + chr(34) if dash else ""}/>')

    Y, B_ = '#fdf0d8', '#c9a26b'
    box(20, 30, 180, 60, '皮膚（UV）／飼料', '維生素 D3（還沒活化）', Y, B_)
    box(255, 30, 180, 60, '肝臟', '→ 25(OH)D3', Y, B_)
    box(490, 30, 390, 60, '腎臟（1α-羥化酶）', '→ 1,25(OH)₂D3＝活性 D3（calcitriol）', '#f6dcc0', '#b0602a')
    box(20, 185, 200, 80, '副甲狀腺', '分泌 PTH', '#e8eef7', '#5b7fa6')
    box(340, 185, 220, 80, '血液', 'Ca²⁺、磷酸根（P）', '#fbe3e1', '#c0392b')
    box(680, 185, 200, 80, '腸道', '吸收 Ca、P', '#e5f1e3', '#5a8f4f')
    box(340, 345, 220, 70, '骨', 'Ca＋P＝羥基磷灰石', '#efe9e1', '#7a6a5a')
    box(680, 345, 200, 70, '腎小管', '留 Ca、排 P', '#efe9e1', '#7a6a5a')

    ln('M200 60 L252 60'); ln('M435 60 L487 60')
    ln('M785 90 L785 182', '#b0602a')
    s.append(_t(795, 132, '① 腸道多吸收', 11.5, '#b0602a', 'start', 700))
    s.append(_t(795, 148, 'Ca 和 P', 11.5, '#b0602a', 'start', 700))
    ln('M680 225 L563 225', '#5a8f4f')
    s.append(_t(621, 216, 'Ca、P 進血', 11.5, '#5a8f4f', 'middle'))
    ln('M340 212 L223 212', '#c0392b', 'cpR', '6 4')
    s.append(_t(281, 203, '血鈣 ↓ → 刺激', 11.5, '#c0392b', 'middle', 700))
    ln('M120 185 L120 128 L640 128 L640 93', '#2e6da4', 'cpB')
    s.append(_t(380, 121, '② PTH 讓腎臟活化更多 D3', 11.5, '#2e6da4', 'middle', 700))
    ln('M120 265 L120 380 L337 380', '#2e6da4', 'cpB')
    s.append(_t(113, 300, '③ PTH：骨吸收', 11.5, '#2e6da4', 'end', 700))
    s.append(_t(113, 316, '釋出 Ca＋P', 11.5, '#2e6da4', 'end', 700))
    ln('M180 265 L180 330 L650 330 L695 343', '#2e6da4', 'cpB')
    s.append(_t(600, 322, '④ PTH：腎留 Ca、排 P', 11.5, '#2e6da4', 'middle', 700))
    ln('M420 268 L420 342')
    s.append(_t(414, 300, 'Ca×P 夠', 11, '#5a4a3c', 'end'))
    s.append(_t(414, 314, '→ 礦化', 11, '#5a4a3c', 'end'))
    ln('M480 345 L480 271')
    s.append(_t(486, 300, '骨吸收', 11, '#5a4a3c'))
    s.append(_t(486, 314, '→ 釋出', 11, '#5a4a3c'))
    return wrap(''.join(s), '0 0 900 430', '鈣、磷、維生素 D3 與副甲狀腺素的調控關係圖')


def fig_biochem():
    """家禽霍亂 vs RA 的四個生化試驗：每格一支陰性、一支陽性試管"""
    s = []
    E = '#fbf8f2'
    panels = [
        ('醣類發酵', '糖＋酚紅（pH 指示劑）', [(0.18, E), (0.82, '#e0807a')], [(0.18, E), (0.82, '#f2d36b')],
         '紅＝沒產酸', '黃＝吃糖產酸', 'RA −', '家禽霍亂 ＋'),
        ('明膠液化', '明膠培養基，冰過再看', [(0.18, E), (0.82, '#e9d9b8')], [(0.30, E), (0.70, '#f6ecd6')],
         '仍是固體', '冰過還是液體', '家禽霍亂 −', 'RA ＋'),
        ('Indole', '含色胺酸的液體＋Kovács 試劑', [(0.18, E), (0.10, '#f2d36b'), (0.72, '#f1e3c2')], [(0.18, E), (0.10, '#d0342c'), (0.72, '#f1e3c2')],
         '上層黃', '上層紅環', '（講義未列 RA）', '家禽霍亂 ＋'),
        ('Ornithine 脫羧酶', '鳥胺酸＋葡萄糖＋紫色指示劑', [(0.18, E), (0.82, '#f2d36b')], [(0.18, E), (0.82, '#8e5fb3')],
         '黃＝只產酸', '紫＝產鹼回升', '（講義未列 RA）', '家禽霍亂 ＋'),
    ]
    for i, (name, med, neg, pos, ln_, lp, wn, wp) in enumerate(panels):
        x0 = 15 + i * 222
        s.append(f'<rect x="{x0}" y="10" width="208" height="285" rx="10" fill="#fffdf8" stroke="#e2d6c4"/>')
        s.append(_t(x0 + 104, 34, name, 14, '#3b3029', 'middle', 700))
        s.append(_t(x0 + 104, 53, med, 10.5, '#7a6a5a', 'middle'))
        for j, (lay, lab, who, col) in enumerate([(neg, ln_, wn, '#7a6a5a'), (pos, lp, wp, '#2e7d32')]):
            tx = x0 + 36 + j * 92
            s.append(_tube(tx, 78, lay))
            if i == 1 and j == 1:
                s.append(f'<path d="M{tx} {78 + 120 * 0.30} q11 -5 22 0 t22 0" stroke="#b8962b" fill="none" stroke-width="1.5"/>')
            s.append(_t(tx + 22, 222, '−' if j == 0 else '＋', 15, col, 'middle', 700))
            s.append(_t(tx + 22, 242, lab, 10.5, '#4a3b2f', 'middle'))
            s.append(_t(tx + 22, 262, who, 10.5, col, 'middle', 700))
    return wrap(''.join(s), '0 0 905 305', '醣類發酵、明膠液化、indole、ornithine 脫羧酶四個生化試驗的陰性與陽性試管示意圖')


def fig_granuloma():
    """肉芽腫同心圓構造＋右側四個病的位置提示"""
    s = []
    cx, cy = 200, 165
    s.append(f'<circle cx="{cx}" cy="{cy}" r="128" fill="#efe6d6" stroke="#8c7763" stroke-width="3"/>')   # 纖維包膜
    for k in range(70):   # 淋巴球
        a = k / 70 * 2 * math.pi
        r = 112 + (k % 3) * 4
        s.append(f'<circle cx="{cx + r * math.cos(a):.1f}" cy="{cy + r * math.sin(a):.1f}" r="3.2" fill="#3f5a99"/>')
    s.append(f'<circle cx="{cx}" cy="{cy}" r="100" fill="#f4d9cf"/>')   # 巨噬細胞層
    for k in range(22):
        a = k / 22 * 2 * math.pi
        x, y = cx + 80 * math.cos(a), cy + 80 * math.sin(a)
        s.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="11" ry="6" transform="rotate({a * 180 / math.pi + 90:.0f} {x:.1f} {y:.1f})" fill="#e8b9a8" stroke="#b07a66"/>')
    for a in (0.6, 2.6, 4.4):   # 多核巨細胞
        x, y = cx + 82 * math.cos(a), cy + 82 * math.sin(a)
        s.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="15" fill="#e0a894" stroke="#8a4f3d" stroke-width="1.5"/>')
        for j in range(6):
            b = j / 6 * 2 * math.pi
            s.append(f'<circle cx="{x + 10 * math.cos(b):.1f}" cy="{y + 10 * math.sin(b):.1f}" r="2.4" fill="#5b2d22"/>')
    s.append(f'<circle cx="{cx}" cy="{cy}" r="60" fill="#f6e7b0" stroke="#c9a26b" stroke-dasharray="4 3"/>')   # 中心壞死
    for x, y in ((cx - 12, cy - 8), (cx + 14, cy + 6), (cx - 2, cy + 18), (cx + 6, cy - 20)):
        s.append(f'<rect x="{x}" y="{y}" width="7" height="3" rx="1.5" fill="#c0392b"/>')
    s.append(_t(cx, cy + 44, '病原', 11, '#c0392b', 'middle', 700))
    labels = [(cy - 20, '① 中心：壞死（乾酪樣），裡面藏著清不掉的病原', cx + 50),
              (cy + 35, '② 巨噬細胞（類上皮細胞）＋多核巨細胞：圍起來', cx + 75),
              (cy + 80, '③ 淋巴球：外圍的免疫細胞', cx + 80),
              (cy + 118, '④ 纖維包膜：最外層把病灶隔開', cx + 36)]
    for y, txt, x0 in labels:
        s.append(f'<line x1="{x0}" y1="{y}" x2="350" y2="{y}" stroke="#7a6a5a"/>')
        s.append(_t(356, y + 4, txt, 12.5, '#3b3029'))
    s.append(_t(356, 40, '肉眼：白色到黃白色、硬的結節', 14, '#3b3029', 'start', 700))
    s.append(_t(356, 62, '身體清不掉 → 包起來隔離（慢性炎症）', 12.5, '#4a3b2f'))
    s.append(_t(356, 84, '菌絲太大（麴菌）、蠟質細胞壁（結核）、躲在巨噬細胞裡（沙門氏菌）', 11.5, '#7a6a5a'))
    return wrap(''.join(s), '0 0 900 310', '肉芽腫的同心圓構造示意圖')


def fig_chlamydia():
    """披衣菌發育循環：EB 進入 → RB → 分裂（包涵體）→ 變回 EB → 破細胞釋出"""
    s = ['<defs><marker id="chA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#5a4a3c"/></marker></defs>']
    s.append('<ellipse cx="465" cy="150" rx="345" ry="112" fill="#fbe9e2" stroke="#b07a66" stroke-width="2.2"/>')
    s.append('<ellipse cx="465" cy="72" rx="62" ry="24" fill="#e7c3b6" stroke="#8a4f3d"/>')
    s.append(_t(465, 77, '細胞核', 11.5, '#5b2d22', 'middle', 700))
    s.append(_t(465, 285, '宿主細胞（細胞質）', 12, '#7a6a5a', 'middle'))

    def eb(x, y):
        s.append(f'<circle cx="{x}" cy="{y}" r="4.5" fill="#3b3029"/>')

    def rb(x, y, r=11):
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f6dfa0" stroke="#b8962b" stroke-width="1.4"/>')

    def vac(x, r):
        s.append(f'<circle cx="{x}" cy="160" r="{r}" fill="#fffaf0" stroke="#9c8a74" stroke-dasharray="4 3"/>')
    # ① 細胞外 EB
    for x, y in ((40, 140), (55, 165), (32, 180)):
        eb(x, y)
    s.append(badge(45, 110, 1))
    s.append('<path d="M66 160 L170 160" stroke="#5a4a3c" stroke-width="2" marker-end="url(#chA)"/>')
    # ② 吞入
    vac(200, 22); eb(200, 160); s.append(badge(200, 122, 2))
    s.append('<path d="M226 160 L296 160" stroke="#5a4a3c" stroke-width="2" marker-end="url(#chA)"/>')
    # ③ RB
    vac(330, 30); rb(330, 160, 15); s.append(badge(330, 114, 3))
    s.append('<path d="M364 160 L420 160" stroke="#5a4a3c" stroke-width="2" marker-end="url(#chA)"/>')
    # ④ 分裂
    vac(480, 54)
    for dx, dy in ((-24, -20), (0, -26), (24, -18), (-30, 6), (-4, 2), (22, 8), (-16, 28), (12, 30)):
        rb(480 + dx, 160 + dy, 11)
    s.append(badge(538, 112, 4))
    s.append('<path d="M538 160 L594 160" stroke="#5a4a3c" stroke-width="2" marker-end="url(#chA)"/>')
    # ⑤ 變回 EB
    vac(645, 48)
    for k in range(26):
        a = k * 2.4
        r = 8 + (k % 5) * 7
        eb(645 + r * math.cos(a), 160 + r * math.sin(a))
    s.append(badge(645, 98, 5))
    # ⑥ 釋出
    s.append('<path d="M700 160 L800 160" stroke="#5a4a3c" stroke-width="2" marker-end="url(#chA)"/>')
    for x, y in ((830, 130), (848, 152), (826, 175), (858, 190), (870, 140)):
        eb(x, y)
    s.append(badge(850, 110, 6))
    labs = [(45, '原體 EB', '細胞外、有感染力'), (200, '被吞進泡泡', ''), (330, '變成網狀體 RB', '沒有感染力'),
            (480, 'RB 一直分裂', '＝細胞質內包涵體'), (645, '變回 EB', ''), (850, '細胞破裂釋出', '感染下一個')]
    for x, a, b in labs:
        s.append(_t(x, 232, a, 11.5, '#3b3029', 'middle', 700))
        if b:
            s.append(_t(x, 249, b, 10.5, '#7a6a5a', 'middle'))
    s.append(_t(20, 24, '● 黑點＝原體（EB）：小、硬、會傳染　　○ 黃圈＝網狀體（RB）：大、在細胞裡分裂', 12, '#4a3b2f'))
    return wrap(''.join(s), '0 0 900 300', '披衣菌在細胞內的發育循環示意圖')
