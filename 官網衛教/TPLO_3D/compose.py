"""把 Blender 輸出的透明背景 PNG 疊到灰白漸層背景上；anim 模式另外用 ffmpeg 輸出 MP4。

用法（在 repo 根目錄）：
  ./.venv/bin/python 官網衛教/TPLO_3D/compose.py still
  ./.venv/bin/python 官網衛教/TPLO_3D/compose.py anim
"""
import os, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
MODE = sys.argv[1] if len(sys.argv) > 1 else "still"
SRC = os.path.join(ROOT, "renders", MODE)
DST = os.path.join(ROOT, "renders", MODE + "_final")
CENTER, EDGE = (244, 244, 246), (196, 199, 208)


def gradient(w, h):
    """中央偏左上亮、往外變灰的放射狀漸層。"""
    small = Image.new("RGB", (64, 48))
    px = small.load()
    for y in range(48):
        for x in range(64):
            d = min(1.0, (((x - 26) / 40) ** 2 + ((y - 20) / 34) ** 2) ** 0.5)
            px[x, y] = tuple(round(c + (e - c) * d ** 1.4) for c, e in zip(CENTER, EDGE))
    return small.resize((w, h), Image.BICUBIC)


def main():
    os.makedirs(DST, exist_ok=True)
    bg = None
    for name in sorted(os.listdir(SRC)):
        if not name.endswith(".png"):
            continue
        fg = Image.open(os.path.join(SRC, name)).convert("RGBA")
        if bg is None or bg.size != fg.size:
            bg = gradient(*fg.size).convert("RGBA")
        Image.alpha_composite(bg, fg).convert("RGB").save(os.path.join(DST, name))
    if MODE == "anim":
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30",
                        "-i", os.path.join(DST, "f%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p",
                        "-crf", "20", "-movflags", "+faststart",
                        os.path.join(ROOT, "renders", "stifle_flexion.mp4")], check=True)


main()
