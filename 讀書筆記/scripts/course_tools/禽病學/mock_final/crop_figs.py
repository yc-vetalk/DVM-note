"""把看圖題用的講義截圖裁掉會洩漏答案的標題文字，存到 img/期末模擬考/。
用法：./.venv/bin/python 讀書筆記/scripts/course_tools/禽病學/mock_final/crop_figs.py
"""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[5] / 'DVM-note/大四上/禽病學/img'
OUT = ROOT / '期末模擬考'
OUT.mkdir(exist_ok=True)
CROPS = {
 'week32_原蟲感染症/pz_p049': (60, 340, 1225, 772),
 'week21_水禽疾病一/wfa_p068': (0, 110, 1300, 975),
 'week19_禽間質肺病毒感染症/amp_p037': (0, 0, 1075, 350),
 'week32_原蟲感染症/pz_p025': (60, 445, 1295, 935),
 'week32_原蟲感染症/pz_p029': (10, 490, 1160, 985),
 'week20_禽痘/pox_p033': (40, 180, 620, 805),
 'week20_禽痘/pox_p039': (15, 188, 1290, 592),
 'week21_水禽疾病一/wfa_p024': (15, 200, 1300, 670),
 'week22_水禽疾病二/wfb_p032': (0, 175, 1300, 640),
 'week22_水禽疾病二/wfb_p024': (0, 175, 1300, 750),
}
for src, box in CROPS.items():
    im = Image.open(ROOT / (src + '.jpg'))
    w, h = im.size
    box = (box[0], box[1], min(box[2], w), min(box[3], h))
    out = OUT / (src.split('/')[1] + '.jpg')
    im.crop(box).convert('RGB').save(out, quality=85)
    print(out.name, im.size, '->', box)
