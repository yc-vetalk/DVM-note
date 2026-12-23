"""大動物外科「許凱程考古統整」：期中＋期末所有許凱程題目，題目（英文原題＋中文）、原卷圖、答案（中英）、詳解。

用法（repo 根目錄）：python3 讀書筆記/scripts/course_tools/大外/build_許凱程考古.py
輸出 DVM-note/大四上/大動物外科手術及實習/許凱程考古.html；原卷裁圖在 img/許凱程考古/。
資料：2022 期中原卷、大外期中考古融合.pdf（2014–2016、2021）、2015 投影片（2020 沿用）、2022／2025 期末原卷。
答案來自參考答案、學長姐整理與本站筆記，非官方。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
SITE = ROOT / 'DVM-note/大四上/大動物外科手術及實習'
TPL = SITE / '期末考古.html'
OUT = SITE / '許凱程考古.html'
IMG = 'img/許凱程考古/'


def fig(src, cap, source):
    if not src.startswith('img/'):
        src = IMG + src
    assert (SITE / src).exists(), src
    return (f'<div class="figure"><img src="{src}" alt="{re.sub("<[^>]+>", "", cap)}" loading="lazy">'
            f'<div class="figure-caption">{cap}</div><div class="figure-source">來源：{source}</div></div>')


def ans_table(rows, head=('空格', '英文答案', '中文')):
    h = ''.join(f'<th>{c}</th>' for c in head)
    b = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows)
    return f'<div class="table-wrap"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'


def link(href, text):
    return f'<a href="{href}">{text}</a>'


# ════════════ 期中 ════════════
NOTE_OMENTO = r'''
      <details class="alert alert-warn study-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary>讀書補充Note - 為什麼左邊沒有大網膜固定術？</summary>
        <p><strong>一句話：固定的目的是把皺胃留在正常位置（右側腹底），大網膜和幽門本來就在右邊，只有從右邊開才拿得到、也才固定得到對的地方。</strong></p>
        <p><strong>1. 大網膜固定術在固定什麼</strong></p>
        <ul>
          <li>右膁部大網膜固定術（right-flank omentopexy）：把<strong>幽門附近的大網膜</strong>縫在右側腹壁切口邊緣。</li>
          <li>皺胃大彎連著大網膜 → 幽門區網膜被固定在右邊，皺胃就被拉住，不容易再往左跑（左側皺胃變位 left displaced abomasum, LDA）。</li>
          <li>右膁部切開後第一眼看到的就是十二指腸降部和包住腸道的大網膜，幽門區很好找。</li>
        </ul>
        <p><strong>2. 換成左邊做，會卡在三個地方</strong></p>
        <ul>
          <li><strong>固定點不對</strong>：網膜要縫在切口的腹壁上。左膁部切口在左腹壁 → 縫上去等於把皺胃固定在 LDA 的位置，正好相反。</li>
          <li><strong>拿不到</strong>：左側腹腔幾乎被瘤胃占滿，大網膜淺層附著在瘤胃左縱溝，深處才是幽門；從左邊看到的是瘤胃和移位脹氣的皺胃，碰不到幽門附近的網膜。</li>
          <li><strong>無法處理 RDA 與扭轉</strong>：右側皺胃變位（right displaced abomasum, RDA）與皺胃扭轉（abomasal volvulus, AV）都在右邊，左側切口構不到 → 左膁部手術只用在 LDA。</li>
        </ul>
        <p><strong>3. 那「左膁部皺胃固定術」是怎麼固定的？</strong></p>
        <ul>
          <li>左膁部皺胃固定術（left-flank abomasopexy，Utrecht 法）<strong>不是</strong>把皺胃縫在左腹壁。</li>
          <li>流程：① 左邊切開、放氣 → ② 在皺胃大彎縫一條長線 → ③ 把皺胃推回右側腹底 → ④ 用長針把線從腹底<strong>右側旁中線</strong>穿出體外打結。</li>
          <li>最後固定點一樣在右側腹底，只是從左邊下手，穿線那一步是盲穿。</li>
        </ul>
        <p><strong>4. 整理：四種手術的固定點都在右側</strong></p>
        <div class="table-wrap"><table>
          <thead><tr><th>術式</th><th>從哪裡開</th><th>固定點</th></tr></thead>
          <tbody>
            <tr><td>右膁部大網膜固定術（right-flank omentopexy）</td><td>右膁部，站立</td><td>大網膜 → 右腹壁</td></tr>
            <tr><td>右膁部皺胃固定術（right-flank abomasopexy）</td><td>右膁部，站立</td><td>皺胃 → 右腹壁</td></tr>
            <tr><td>左膁部皺胃固定術（left-flank abomasopexy，Utrecht）</td><td>左膁部，站立</td><td>皺胃 → 右側腹底（盲穿）</td></tr>
            <tr><td>腹側旁中線皺胃固定術（ventral paramedian abomasopexy）</td><td>腹底，仰躺</td><td>皺胃 → 右側腹底（直視）</td></tr>
          </tbody>
        </table></div>
      </details>
'''

MID = [
    dict(id='m1', no='期中 1', title='牛的蹄病（填圖）', lv='高頻',
         years='2011、2014、2015、2016、2018、2019、2021、2022；2023 改成十個挖五個填空',
         en='What are the possible hoof problems in dairy cows?（2022：在蹄底圖的引線上填病名）<br>1 {{Digital dermatitis}}　2 {{Sole ulcer}}　3 {{White line separation + abscessation}}　4 {{Interdigital necrobacillosis (foot rot)}}　5 {{Heel erosion}}　6 {{Interdigital dermatitis}}　7 {{Laminitis (sole haemorrhage)}}　8 {{Interdigital hyperplasia}}　9 {{Puncture (punctured sole)}}　10 {{Toe ulcer}}',
         zh='乳牛可能發生哪些蹄病？請把病名填在圖上對應的位置。（2014–2016 問法：「牛隻可能發生的蹄病（至少 4 項）」）<br>1 {{趾皮炎（草莓蹄）}}　2 {{蹄底潰瘍}}　3 {{白線分離與膿瘍}}　4 {{趾間壞死桿菌病（腐蹄病）}}　5 {{蹄踵糜爛}}　6 {{趾間皮膚炎}}　7 {{蹄葉炎（蹄底出血）}}　8 {{趾間增生}}　9 {{穿刺傷}}　10 {{蹄尖潰瘍}}',
         figs=[fig('mid2022_q1.jpg', '2022 期中第 1 題：蹄底圖（就是講義 p.9 Figure 7.2 的空白版）', '2022 大外期中原卷')],
         ans=ans_table([
             ('1', 'Digital dermatitis', '趾皮炎（草莓蹄）', '蹄踵球之間、趾間後方的<b>皮膚</b>'),
             ('2', 'Sole ulcer', '蹄底潰瘍', '蹄底與蹄踵交界的<b>典型位置</b>（多在後肢外側蹄）'),
             ('3', 'White line separation ＋ abscessation', '白線分離與膿瘍', '蹄底外緣的<b>白線</b>（多在遠軸側後段）'),
             ('4', 'Interdigital necrobacillosis（foot rot）', '趾間壞死桿菌病（腐蹄病）', '<b>趾間皮膚</b>，伴隨腫脹與惡臭'),
             ('5', 'Heel erosion', '蹄踵糜爛', '<b>蹄踵角質</b>'),
             ('6', 'Interdigital dermatitis', '趾間皮膚炎', '<b>趾間</b>皮膚表層'),
             ('7', 'Laminitis（sole haemorrhage）', '蹄葉炎（蹄底出血）', '<b>整片蹄底</b>'),
             ('8', 'Interdigital hyperplasia', '趾間增生（趾間瘤）', '兩趾之間、冠狀帶下方的增生組織'),
             ('9', 'Puncture（punctured sole）', '穿刺傷', '蹄底任何地方'),
             ('10', 'Toe ulcer', '蹄尖潰瘍', '<b>蹄尖</b>的蹄底'),
         ], head=('編號', '英文答案', '中文', '位置')),
         ans_figs=[fig('img/week06_牛蹄病/hoof_p09.jpg', '答案圖：講義 p.9 Figure 7.2 牛蹄重要病灶位置', '課程講義〈Diseases of bovine hoof〉p.9')],
         explain='''<p><b>解題關鍵：先看引線指到哪一種組織。</b></p>
<ol>
<li><b>指到皮膚</b>（趾間、蹄踵上方）→ 皮膚炎這一類：趾皮炎（1）、趾間壞死桿菌病（4）、趾間皮膚炎（6）、趾間增生（8）。</li>
<li><b>指到蹄底角質的某一點</b> → 潰瘍或白線：蹄底潰瘍（2，蹄底後段）、白線（3，蹄底外緣）、蹄尖潰瘍（10，蹄尖）、穿刺傷（9）。</li>
<li><b>指到蹄踵</b> → 蹄踵糜爛（5）；<b>指整片蹄底</b> → 蹄葉炎（7）。</li>
</ol>
<p>2022 的圖只畫了引線、沒有編號，位置和講義 p.9 同一張圖；2023 學長姐說是「十個挖五個填空」，所以十個都要會英文與中文。各病的原因與治療見 ''' + link('week06_牛蹄病.html#section-lesionmap', 'week06 牛蹄病・病灶位置圖') + '''。</p>'''),

    dict(id='m2', no='期中 2', title='遠觀：從後方看腹部輪廓（5 張圖）', lv='高頻',
         years='2015、2016、2018、2019、2022',
         en='Physical examination of cattle is to begin with observation at a distance. Please describe them.<br>Fig 1: {{Normal}}　Fig 2: {{Ruminal bloat}}　Fig 3: {{Ascites (or late pregnancy)}}　Fig 4: {{Vagal indigestion}}　Fig 5: {{Pneumoperitoneum}}',
         zh='牛的理學檢查從「遠觀」開始，請寫出各圖代表的狀況。（2016 問法：「外觀檢查時，可能是什麼疾病或症狀？（至少 4 項）」）<br>圖 1 {{正常}}　圖 2 {{瘤胃鼓脹}}　圖 3 {{腹水（或懷孕後期）}}　圖 4 {{迷走神經性消化不良}}　圖 5 {{氣腹}}',
         figs=[fig('mid2022_q2.jpg', '2022 期中第 2 題：從牛的後方看，十字線把腹部分成左上、右上、左下、右下四個象限', '2022 大外期中原卷')],
         ans=ans_table([
             ('Fig 1', 'Normal', '正常', '四個象限左右對稱'),
             ('Fig 2', 'Ruminal bloat', '瘤胃鼓脹', '<b>左上</b>（left dorsal）鼓起'),
             ('Fig 3', 'Ascites（或 late pregnancy）', '腹水（或懷孕後期）', '<b>左下＋右下</b>（兩側 ventral）鼓起'),
             ('Fig 4', 'Vagal indigestion', '迷走神經性消化不良', '<b>左上＋右下</b>鼓起（「papple」形）'),
             ('Fig 5', 'Pneumoperitoneum', '氣腹', '<b>左上＋右上</b>（兩側 dorsal）鼓起'),
         ], head=('圖', '英文答案', '中文', '哪裡鼓起')),
         ans_figs=[fig('img/期中考古/key_observation.jpg', '學長姐整理的對照圖（出自 2020 許凱程〈牛隻理學檢查〉）', '大外期中考古融合 p.15')],
         explain='''<p><b>解題關鍵：氣體往上浮、液體往下沉，左邊是瘤胃。</b></p>
<ol>
<li><b>Fig 2 瘤胃鼓脹</b>：瘤胃在左側，氣體積在瘤胃<b>背囊</b>，所以只有<b>左上</b>鼓。</li>
<li><b>Fig 3 腹水</b>：液體受重力沉到腹底，所以<b>兩側下方</b>一起鼓，像梨子。2022 參考答案寫「腹水、懷孕」，因為懷孕後期（或胎水過多）的子宮也讓兩側下腹變大；對照圖只標 ascites。</li>
<li><b>Fig 4 迷走神經性消化不良</b>：瘤胃排空障礙、內容物愈積愈多，瘤胃擴大成 L 形，背囊撐<b>左上</b>、腹囊越過中線撐到<b>右下</b>。左邊像蘋果、右邊像梨，所以叫 papple（apple＋pear）。</li>
<li><b>Fig 5 氣腹</b>：游離氣體在腹腔裡，會浮到最高處，左右兩側<b>上方</b>都鼓（瘤胃鼓脹只有左邊）。</li>
</ol>
<p>這部分今年大外講義沒有，出自 2020 許凱程〈牛隻理學檢查〉（見 ''' + link('期中考古.html#section-conote', '期中考古・2022 共筆補充') + '''）。</p>'''),

    dict(id='m3', no='期中 3／期末 2025', title='遠端（與近端）脊椎旁麻醉', lv='高頻',
         years='期中 2014、2015、2016、2018、2019、2021、2022；期末 2025 第 1 題（同一句）',
         en='Distal and Proximal paravertebral anesthesia provide excellent anesthesia of the entire flank region of the cow through blockade of {{T13}}, {{L1}} and {{L2}} at the tips of the transverse processes of the lumbar vertebrae. Distal injections are made with an 18-gauge, 1.5-inch needle inserted parallel to the tips of the processes of {{L1}}, {{L2}} and {{L4}}.',
         zh='遠端與近端脊椎旁麻醉藉由阻斷 {{第 13 胸神經（T13）}}、{{第 1 腰神經（L1）}}、{{第 2 腰神經（L2）}}，可以麻醉牛的整個脅腹。遠端注射用 18G、1.5 吋針，平行刺在 {{第 1 腰椎（L1）}}、{{第 2 腰椎（L2）}}、{{第 4 腰椎（L4）}} 的橫突末端。（2014–2016 問法：「遠端腰椎旁側麻醉需要麻醉的神經與施作的部位」）',
         figs=[fig('mid2022_q3.jpg', '2022 期中第 3 題', '2022 大外期中原卷'),
               fig('fin2025_q1.jpg', '2025 期末第 1 題：同一句（照片上的白色是拍照者遮住的答案）', '2025 大外期末原卷')],
         ans=ans_table([
             ('第 1 組（神經）', 'T13, L1, L2', '第 13 胸神經、第 1 與第 2 腰神經'),
             ('第 2 組（遠端打針的位置）', 'L1, L2, L4', '第 1、2、4 腰椎橫突末端'),
         ]),
         ans_figs=[],
         explain='''<ol>
<li><b>為什麼是 T13、L1、L2</b>：脅腹的皮膚、肌肉與腹膜，主要由這三條神經的背側支與腹側支支配。三條都麻掉，左腰旁窩整塊就沒有感覺（倒 L 阻斷的範圍也是這三條）。</li>
<li><b>為什麼遠端打 L1、L2、L4，跳過 L3</b>：神經從椎間孔出來後往<b>後下方斜走</b>，越往遠端越偏尾側。T13 在 L1 橫突末端附近、L1 在 L2 末端附近，L2 已經斜到 <b>L4</b> 橫突末端附近，所以打 L1、L2、L4（補充：一般教科書的說法）。共筆的說法是：L3 出來的神經離 L3 橫突太遠、針碰不到，所以在 L4 一起做。</li>
<li><b>遠端 vs 近端</b>：近端打在椎間孔附近（L1、L2、L3 橫突<b>前緣</b>、離中線 3–5 cm），會造成暫時性<b>脊柱側彎</b>；遠端打在橫突<b>末端</b>，上下各做扇形浸潤、每點 10–15 mL，<b>不會</b>脊柱側彎（week01）。</li>
</ol>
<p>見 ''' + link('week01_術前考量與麻醉.html#section-paravertebral', 'week01 脊椎旁神經阻斷') + '、' + link('week12_牛消化道外科.html#section-analgesia', 'week12 脅腹麻醉') + '。</p>'),

    dict(id='m4', no='期中 4', title='Ping：左右側腹部聽診加叩診', lv='高頻',
         years='2014、2015、2016、2018、2021、2022',
         en='A "ping" represents a fluid-gas interface. Gas may be present in the rumen, cecum, spiral colon, small intestine, duodenum, uterus (after calving), peritoneum, rectum, and abomasum (RDA, RTA, or LDA). Please identify.<br>Left side　A {{LDA}}　B {{Rumen gas cap}}　C {{Peritoneal cavity (pneumoperitoneum)}}<br>Right side　A {{RDA or RTA}}　B {{Spiral colon}}　C {{Cecum}}　D {{Uterus (after calving)}}　E {{Rectum}}',
         zh='「Ping」代表液體與氣體的交界面，氣體可能在瘤胃、盲腸、旋迴結腸、小腸、十二指腸、子宮（產後）、腹腔、直腸、皺胃。請寫出各字母是什麼。（2014–2016 問法：「腹腔聽診時，左右側的金屬音可能由哪些疾病或臟器發出（至少 4 項）」）<br>左側　A {{皺胃左方變位}}　B {{瘤胃氣帽}}　C {{腹腔游離氣體（氣腹）}}<br>右側　A {{皺胃右方變位或扭轉}}　B {{旋迴結腸}}　C {{盲腸}}　D {{產後子宮}}　E {{直腸}}',
         figs=[fig('mid2022_q4.jpg', '2022 期中第 4 題：左圖左側、右圖右側', '2022 大外期中原卷')],
         ans=ans_table([
             ('左 A', 'LDA（left displaced abomasum）', '皺胃左方變位'),
             ('左 B', 'Rumen gas cap', '瘤胃氣帽'),
             ('左 C', 'Peritoneal cavity（pneumoperitoneum）', '腹腔游離氣體（氣腹）'),
             ('右 A', 'RDA or RTA（right displaced abomasum／right abomasal torsion）', '皺胃右方變位或皺胃扭轉'),
             ('右 B', 'Spiral colon', '旋迴結腸'),
             ('右 C', 'Cecum', '盲腸'),
             ('右 D', 'Uterus（after calving）', '產後子宮'),
             ('右 E', 'Rectum', '直腸'),
         ]),
         ans_figs=[fig('img/期中考古/key_ping.jpg', '右側 ping 對照圖（Bovine Physical Exam）：A 皺胃右方變位±扭轉、B 旋迴結腸、C 盲腸、D 子宮、E 直腸', '大外期中考古融合 p.13')],
         explain='''<ol>
<li><b>Ping 怎麼來</b>：聽診器放在腹壁、手指在旁邊彈敲。臟器裡上面是氣、下面是液體時，會發出像敲鐵桶的高音調金屬音。</li>
<li><b>左側</b>：
  <ul><li><b>A LDA</b>：圈最大、位置在左側後幾根肋骨，是左側 ping 最常見的原因（共筆：左側 ping 超過 90% 是第四胃移位）。</li>
  <li><b>B 瘤胃氣帽</b>：在左腰旁窩背側。瘤胃弛緩、吃得少時氣帽變大也會 ping。LDA 與瘤胃的 ping 常同時出現，靠<b>兩種不同音調</b>區分。</li>
  <li><b>C 腹腔</b>：氣腹時氣體浮在腹腔最上方，ping 在背側。</li></ul></li>
<li><b>右側</b>：
  <ul><li><b>A RDA／RTA</b>：大圈、在右側肋骨區，扭轉時更大、更偏後（右側 ping 建議開腹，共筆）。</li>
  <li><b>B 旋迴結腸、C 盲腸</b>：在右腰旁窩，盲腸擴張時往腰角方向延伸。</li>
  <li><b>D 產後子宮、E 直腸</b>：靠近骨盆入口。</li></ul></li>
</ol>
<p>位置的鑑別與手術見 ''' + link('week03_腹腔手術.html#section-conotes', 'week03 腹腔手術・共筆') + '、' + link('牛解剖位置與手術地圖.html', '牛解剖位置與手術地圖') + '。</p>'),

    dict(id='m5', no='期中 5', title='皺胃變位的四種手術', lv='',
         years='2022 填空；2011、2015、2016 是「四擇二」申論（20%）',
         en='FOUR surgical Corrections of Abomasal Displacements and Torsion are {{Right-flank omentopexy}}, {{Ventral paramedian abomasopexy}}, {{Left-flank abomasopexy}}, and {{Right-flank abomasopexy}}.',
         zh='皺胃變位與扭轉的四種手術矯正術式是 {{右脅腹大網膜固定術}}、{{腹旁中線皺胃固定術}}、{{左脅腹皺胃固定術}}、{{右脅腹皺胃固定術}}。（2011、2015、2016 問法：「LDA 手術的矯正與施作要點，請簡述之（四擇二）」；week03 講義另一組見詳解）',
         figs=[fig('mid2022_q5.jpg', '2022 期中第 5 題', '2022 大外期中原卷')],
         ans=ans_table([
             ('1', 'Right-flank omentopexy', '右脅腹大網膜固定術'),
             ('2', 'Ventral paramedian abomasopexy', '腹旁中線皺胃固定術'),
             ('3', 'Left-flank abomasopexy', '左脅腹皺胃固定術'),
             ('4', 'Right-flank abomasopexy', '右脅腹皺胃固定術'),
         ]),
         ans_figs=[],
         explain='''<p><b>答哪一組？</b>題目的句子「Surgical Corrections of Abomasal Displacements and Torsion」就是今年 week12〈Bovine GI Surgery〉的標題頁，那一頁列的就是上面四種；舊年份四擇二申論與 2022 共筆也是這四種。week03〈腹腔手術〉p.55 列的是另一組：right-flank omentopexy、toggle-pin abomasopexy（套鎖針）、laparoscopic abomasopexy（腹腔鏡）、ventral paramedian abomasopexy。⚠ 兩份講義不一樣，考前可以問老師；寫上面那組最符合題目的原句。</p>
<ol>
<li><b>右脅腹大網膜固定術</b>：站立；放氣、把皺胃從瘤胃下方掃回右側，再把<b>靠近十二指腸的大網膜增厚皺褶</b>縫在腹橫肌與腹膜上。DA 首選，但看不到皺胃、無法預防 RDA 復發。</li>
<li><b>腹旁中線皺胃固定術</b>：仰躺；在劍突後、正中線右側切開，直接看到皺胃、縫在腹壁上。專門處理<b>皺胃潰瘍沾黏</b>；肺炎、肌肉骨骼傷、懷孕後期禁用。</li>
<li><b>左脅腹皺胃固定術</b>：站立；從左側直接看到 LDA 的皺胃，放氣後用長縫線穿出右側腹底固定（補充）。共筆：左側空間被瘤胃佔住，不建議。</li>
<li><b>右脅腹皺胃固定術</b>：站立；直接把皺胃縫在右腹壁，可和大網膜固定同時做（共筆）。</li>
</ol>
<p>申論題寫法：每種寫「保定姿勢 → 切口位置 → 放氣與復位 → 固定什麼到哪裡 → 適應症或缺點」。詳見 ''' + link('week03_腹腔手術.html#section-abomasopexy', 'week03 皺胃固定術式比較') + '、' + link('week12_牛消化道外科.html#section-others', 'week12 瘤胃與皺胃手術') + '。</p>' + NOTE_OMENTO),

    dict(id='m6', no='期中 6', title='懷孕檢查：直腸觸診的四個 positive signs', lv='高頻',
         years='2014、2015、2016、2021、2022；2014–2016 另問 supporting signs',
         en='Rectal palpation has been used for diagnosis of pregnancy since the early 1900s … useful to diagnose pregnancy as early as day 30. 4 positive signs of pregnancy can be recognized:<br>Palpation of {{the fetal membrane slip}}　Palpation of {{the amniotic vesicle}}　Palpation of {{placentomes}}　Palpation of {{the fetus}}<br>（2014–2016）Supporting signs of pregnancy: {{asymmetry of the uterine horns}}、{{resilience and fluctuation of the uterine wall}}、{{fixation of the cervix}}、{{hypertrophy and pulse of the middle uterine artery}}、{{ovarian changes (CL)}}',
         zh='直腸觸診最早約第 30 天可以診斷懷孕。可以確認懷孕的四個陽性徵象：<br>觸診到 {{胎膜滑動}}　{{羊膜囊}}　{{子葉（胎盤節）}}　{{胎兒}}<br>（2014–2016）懷孕的輔助徵象：{{兩側子宮角不對稱}}、{{子宮壁的彈性與波動感}}、{{子宮頸固定}}、{{子宮中動脈變粗、有震顫}}、{{卵巢變化（黃體）}}',
         figs=[fig('mid2022_q6.jpg', '2022 期中第 6 題', '2022 大外期中原卷')],
         ans=ans_table([
             ('Positive 1', 'the fetal membrane slip', '胎膜滑動'),
             ('Positive 2', 'the amniotic vesicle', '羊膜囊'),
             ('Positive 3', 'placentomes', '子葉（胎盤節）'),
             ('Positive 4', 'the fetus', '胎兒'),
             ('Supporting', 'asymmetry of the uterine horns', '兩側子宮角不對稱'),
             ('Supporting', 'resilience and fluctuation of the uterine wall', '子宮壁的彈性與波動感'),
             ('Supporting', 'fixation of the cervix（版本不一）', '子宮頸固定'),
             ('Supporting', 'hypertrophy and pulse of the middle uterine artery（fremitus）', '子宮中動脈變粗、有震顫'),
             ('Supporting', 'ovarian changes（corpus luteum）', '卵巢變化（黃體）'),
         ], head=('', '英文答案', '中文')),
         ans_figs=[],
         explain='''<ol>
<li><b>Positive 和 supporting 差在哪</b>：positive sign 是<b>直接摸到懷孕產物</b>（胎膜、羊膜囊、子葉、胎兒），摸到就能確診。supporting sign 是間接變化，別的情況也會有：子宮角不對稱也可能是子宮蓄膿或積液，有黃體也不代表懷孕，所以只能「支持」。</li>
<li><b>胎膜滑動</b>：用手指輕捏子宮角，絨毛尿囊膜會從指間滑過去的感覺。共筆：30–35 天靠胎膜反應確診。</li>
<li><b>子葉</b>：像香菇黏在子宮壁上的胎盤節；共筆說約 120 天摸得到。子宮中動脈約 75–80 天開始變粗搏動（以前書上寫 90 天）。</li>
<li>這部分今年大外講義沒有，出自 2020 許凱程〈繁殖檢查〉（見 ''' + link('期中考古.html#section-conote', '期中考古・2022 共筆補充') + '''）。</li>
</ol>'''),

    dict(id='m7', no='期中 7', title='胎位、胎向、胎勢（看圖寫）', lv='高頻',
         years='2014、2015、2016、2021、2022',
         en='上圖　Presentation: {{anterior}}　Position: {{dorsal}}　Posture: {{downward deviation of the head}}<br>下圖　Presentation: {{posterior}}　Position: {{dorsal}}　Posture: {{bilateral hip flexion (breech)}}<br>（2016 圖）Presentation: {{anterior}}　Position: {{dorsal}}　Posture: {{head and forelimbs normal, hind limbs vertical}}',
         zh='（2014–2016 另問定義）胎位＝{{胎兒縱軸與產道的關係：頭位、尾位、橫位、豎位}}；胎向＝{{胎兒背部與母體的關係：上胎向、下胎向、側胎向}}；胎勢＝{{頭與四肢伸直或彎曲}}<br>上圖　胎位 {{頭位}}　胎向 {{上胎向}}　胎勢 {{頭往下彎}}<br>下圖　胎位 {{尾位}}　胎向 {{上胎向}}　胎勢 {{雙側髖關節屈曲（臀位）}}',
         figs=[fig('mid2022_q7.jpg', '2022 期中第 7 題：上下兩張圖', '2022 大外期中原卷'),
               fig('mid2016_posture.jpg', '2016 期中的圖與學長姐註記', '大外期中考古融合 p.24')],
         ans=ans_table([
             ('定義 Presentation', '胎兒縱軸與產道的關係：anterior、posterior、transverse、vertical', '胎位：頭位（前肢先出）、尾位（後肢先出）、橫位、豎位'),
             ('定義 Position', '胎兒背部與母體的關係：dorsal、ventral、left／right lateral', '胎向：上胎向（背對母牛背，正常）、下胎向、側胎向'),
             ('定義 Posture', '頭、頸與四肢的姿勢：extended 或 flexed', '胎勢：頭與四肢伸直或彎曲'),
             ('2022 上圖', 'anterior, dorsal, downward deviation of the head', '頭位、上胎向、頭往下彎'),
             ('2022 下圖', 'posterior, dorsal, bilateral hip flexion（breech）', '尾位、上胎向、雙側髖關節屈曲（臀位）'),
             ('2016 圖', 'anterior, dorsal, head and forelimbs normal, hind limbs vertical', '頭位、上胎向、頭與前肢正常、後肢垂直'),
         ], head=('', '英文答案', '中文')),
         ans_figs=[],
         explain='''<ol>
<li><b>三個字分開問三件事</b>：presentation 問「<b>哪一端先進產道</b>」、position 問「<b>胎兒的背朝哪</b>」、posture 問「<b>頭和腳是伸直還是彎起來</b>」。</li>
<li><b>正常分娩</b>＝anterior、dorsal、頭放在兩隻伸直的前肢上。</li>
<li><b>判讀步驟</b>：先找胎兒的頭或尾在靠產道那一端 → 再看胎兒脊椎是貼著母牛的脊椎（dorsal）還是貼著母牛的腹部（ventral）→ 最後看頭與四肢有沒有彎。</li>
<li><b>2022 下圖</b>：屁股在產道口、後肢往前收在肚子下面，就是<b>臀位</b>（breech），後肢的髖關節是屈曲的。</li>
</ol>
<p>答案來自 2022 參考答案與學長姐整理，非官方。今年大外講義沒有這部分（2020 許凱程〈繁殖檢查〉）。</p>'''),
]

NOTE_ENT = r'''
      <details class="alert alert-warn study-note" style="font-size:.9em;line-height:1.65;margin:1rem 0">
        <summary>讀書補充Note - enterocele 是什麼？疝囊裡是腸子為什麼比較危險</summary>
        <p><strong>1. 拆字：enterocele ＝ 腸疝</strong></p>
        <ul>
          <li><strong>entero-</strong> ＝ 腸（同 enteritis 腸炎、enterotomy 腸切開術）；<strong>-cele</strong> ＝ 疝、膨出（某個構造跑進囊袋裡）。</li>
          <li>所以 enterocele 就是<strong>疝囊裡裝的是腸子</strong>。考題那句的意思是：臍疝的疝囊可能裝腸（enterocele）、皺胃（abomasum，最常見）、網膜（omentum）。</li>
          <li>同一套命名：omentocele（網膜疝）、cystocele（膀胱疝／膀胱膨出）、hydrocele（鞘膜積液，裡面是液體不是器官）。</li>
        </ul>
        <p><strong>2. 為什麼要特別點出「腸子」</strong></p>
        <ul>
          <li>網膜、皺胃：觸診通常軟、推得回腹腔（可復性疝 reducible hernia），比較不急。</li>
          <li>腸子：可能<strong>卡住</strong>（嵌頓 incarceration），再進展成<strong>絞扼</strong>（strangulation）：血流被阻斷 → 腸壁缺血壞死。</li>
          <li>警訊：小牛腹痛、腹脹、不吃、不排便；疝囊變<strong>硬、熱、痛、推不回去</strong> → 要盡快手術，不能等到 4 週齡以後。</li>
        </ul>
        <p><strong>3. 和臍膿瘍一起看</strong></p>
        <ul>
          <li>臍疝常和臍膿瘍並存。術前用觸診＋超音波分清楚：裡面是腸（可見蠕動、氣體）、皺胃、網膜，還是膿（有包膜、內含回音不均的液體）或兩者都有。</li>
          <li>這會決定手術怎麼開：單純疝氣 → 推回內容物、縫合疝環；合併感染 → 要整塊切除感染的臍部構造（見期末 2 的三個感染部位）。</li>
        </ul>
      </details>
'''

# ════════════ 期末 ════════════
FIN = [
    dict(id='f1', no='期末 1', title='臍疝氣的內容物', lv='高頻',
         years='2015、2020、2022、2025',
         en='Umbilical hernia is frequently coexistent with umbilical abscess. The hernial sac may contain {{intestines (enterocele)}}, {{abomasum}} (most commonly), and {{omentum}}.',
         zh='臍疝氣常和臍膿瘍同時存在。疝囊裡可能有 {{腸}}、{{皺胃}}（最常見）、{{網膜}}。',
         figs=[fig('fin2022_q1.jpg', '2022 期末第 1 題', '2022 大外期末原卷'),
               fig('fin2025_q2.jpg', '2025 期末第 2 題（同一句）', '2025 大外期末原卷')],
         ans=ans_table([
             ('1', 'intestines（enterocele）', '腸（腸疝）'),
             ('2', 'abomasum（most commonly）', '皺胃（最常見）'),
             ('3', 'omentum', '網膜'),
         ]),
         ans_figs=[],
         explain='''<ol>
<li><b>為什麼皺胃最常見</b>：皺胃在<b>腹底</b>、從劍突往後延伸到臍附近，正好壓在臍環上方，所以最容易掉進疝囊（補充）。共筆：吃越多東西，疝氣越明顯。</li>
<li>疝氣與膿瘍的分法：疝氣的內容物可以推回腹腔；膿瘍捏起來會痛（共筆）。</li>
<li>缺口 2–3 指幅可以不縫、4–5 指幅一定要縫；用 Vest-over-pants 或 Zimmerman 縫法；&gt; 10–15 cm 用網片。</li>
</ol>
<p>見 ''' + link('week13_牛雜項外科技術.html#section-umbilical', 'week13 臍疝氣與臍膿瘍') + '。</p>' + NOTE_ENT),

    dict(id='f2', no='期末 2', title='臍感染的三個部位（填圖）', lv='高頻',
         years='2015、2020、2022、2025',
         en='THREE sites of umbilical infection with intra-abdominal involvement.<br>A. {{umbilical vein}} (omphalophlebitis)　B. {{umbilical artery}} (omphaloarteritis)　C. {{urachus}} (urachitis)　D. liver; E. bladder.',
         zh='臍感染延伸到腹腔內的三個部位：A {{臍靜脈}}（臍靜脈炎）、B {{臍動脈}}（臍動脈炎）、C {{臍尿管}}（臍尿管炎）；D 肝臟、E 膀胱。',
         figs=[fig('fin2022_q2.jpg', '2022 期末第 2 題', '2022 大外期末原卷'),
               fig('fin2025_q3.jpg', '2025 期末第 3 題（同一題）', '2025 大外期末原卷')],
         ans=ans_table([
             ('A', 'umbilical vein', '臍靜脈（往肝臟）'),
             ('B', 'umbilical artery', '臍動脈（沿膀胱兩側）'),
             ('C', 'urachus', '臍尿管（連到膀胱頂端）'),
         ]),
         ans_figs=[fig('img/week13_牛雜項外科技術/misc_p003.jpg', '講義 p.3：A 臍靜脈、B 臍動脈、C 臍尿管；D 肝、E 膀胱', '課程講義〈Miscellaneous Surgical Techniques in Bovine Surgery〉p.3')],
         explain='''<p><b>解題關鍵：括號裡的病名已經告訴你答案，再對照圖上往哪裡走。</b></p>
<ol>
<li><b>omphalo-</b>＝臍、<b>phleb-</b>＝靜脈、<b>arter-</b>＝動脈、<b>urach-</b>＝臍尿管，看括號就能對回去。</li>
<li><b>A 臍靜脈</b>：往<b>頭側</b>走到 D 肝臟（出生後退化成肝圓韌帶），感染可以延伸成肝膿瘍。</li>
<li><b>B 臍動脈</b>：左右兩條，往<b>尾側</b>沿著膀胱兩側走（退化後成為膀胱側韌帶）。</li>
<li><b>C 臍尿管</b>：連到 E 膀胱頂端，是<b>最常被感染</b>的部位；共筆說摸起來像電線。</li>
<li>確診是膿瘍時開腹，常把三條全部移除。</li>
</ol>'''),

    dict(id='f3', no='期末 3', title='Joint ill：三個因素與腦膜炎', lv='高頻',
         years='2015、2020、2022',
         en='Joint ill (neonatal polyarthritis) is usually caused by hematogenous spread of septic infection from the umbilicus (navel ill), less commonly lungs or liver. The most important THREE factors of umbilical infection are {{inadequate hygiene}}, {{not disinfecting the umbilicus after birth}}, and {{passive immunity transfer failure}}. Furthermore, {{meningitis}} occurs in a minority of neonatal calves, usually in the first week, and is rapidly fatal.',
         zh='Joint ill（新生犢多發性關節炎）通常是臍感染經血液散播造成。臍感染最重要的三個因素是 {{衛生不佳}}、{{出生後沒有消毒臍帶}}、{{被動免疫轉移失敗}}。此外，少數新生犢會發生 {{腦膜炎}}，通常在第一週，而且很快致死。',
         figs=[fig('fin2022_q3.jpg', '2022 期末第 3 題', '2022 大外期末原卷')],
         ans=ans_table([
             ('1', 'inadequate hygiene', '衛生不佳'),
             ('2', 'not disinfecting the umbilicus after birth', '出生後沒有消毒臍帶'),
             ('3', 'passive immunity transfer failure（failure of passive transfer, FPT）', '被動免疫轉移失敗'),
             ('4', 'meningitis', '腦膜炎'),
         ]),
         ans_figs=[],
         explain='''<ol>
<li><b>三個因素就是三道防線</b>：環境髒（細菌多）→ 臍帶沒消毒（細菌從臍進去）→ 沒喝夠初乳（沒有抗體擋）。三個反過來就是預防方法。</li>
<li><b>為什麼會跑到關節與腦膜</b>：細菌從臍進入血液，散播到血流豐富的關節滑膜與腦膜。好發 3–4 週齡，常見腕、跗、膝、球節；TP &lt; 55 g/L 表示被動免疫不足。</li>
<li><b>治療</b>：關節灌洗＋廣效抗生素＋NSAID；若臍靜脈感染延伸到肝，要手術切除。</li>
</ol>
<p>見 ''' + link('week13_牛雜項外科技術.html#section-arthritis', 'week13 敗血性關節炎') + '。</p>'),

    dict(id='f4', no='期末 4', title='屈肌腱攣縮：肌腱切斷術切哪三條', lv='高頻',
         years='2015、2020、2022',
         en='In severe cases of fetlock and carpal flexion, surgical correction (tenotomy) may be attempted, including {{superficial digital flexor (SDFT)}} tendon, {{deep digital flexor (DDFT)}} tendon, and {{suspensory (interosseous muscle)}} ligament.',
         zh='球節與腕關節嚴重屈曲時，可以做肌腱切斷術，包括 {{淺屈肌腱}}、{{深屈肌腱}} 與 {{懸韌帶（骨間肌）}}。',
         figs=[fig('fin2022_q4.jpg', '2022 期末第 4 題：三張圖是三種嚴重程度（球節屈曲・蹄尖著地／球節重度屈曲・球節著地／球節重度屈曲・腕關節屈曲・球節著地）', '2022 大外期末原卷')],
         ans=ans_table([
             ('1', 'superficial digital flexor tendon（SDFT）', '淺屈肌腱'),
             ('2', 'deep digital flexor tendon（DDFT）', '深屈肌腱'),
             ('3', 'suspensory ligament（interosseous muscle）', '懸韌帶（骨間肌）'),
         ]),
         ans_figs=[fig('img/week13_牛雜項外科技術/misc_p019.jpg', '講義 p.19：輕度用夾板；重度加切淺屈肌腱或深屈肌腱', '課程講義 p.19')],
         explain='''<ol>
<li><b>順序就是答案的順序</b>：從影響最小的開始切。先切<b>淺屈肌腱</b>，球節還伸不直再切<b>深屈肌腱</b>，還不夠才在掌骨近端 1/3 切<b>懸韌帶</b>。</li>
<li><b>為什麼懸韌帶最後</b>：懸韌帶是支撐球節最主要的結構，切了球節容易過度下沉，所以留到最後（補充）。</li>
<li>切口在掌骨後面中央、約 6–7 cm；術後用夾板或石膏外固定。輕度只要夾板（跨兩個關節、每天換）。</li>
<li>多為乳牛的先天異常，常見<b>前肢雙側</b>。</li>
</ol>
<p>見 ''' + link('week13_牛雜項外科技術.html#section-tendon', 'week13 屈肌腱攣縮') + '。</p>'),

    dict(id='f5', no='期末 5', title='貧血牛的輸血', lv='高頻',
         years='2015、2020、2022',
         en='Cow with moderate anemia ({{10–15}} % PCV) usually have high respiratory rates, and extremely pale mucous membranes. A transfusion is recommended to aid in recovery. Routine transfusion at this clinic totals {{4–6}} L of whole blood from a healthy cow to the affected animal. And be aware of transfusion reactions (such as {{respiratory distress, edematous swellings, tachycardia, hiccupping, thrashing or sweating}}).',
         zh='中度貧血（PCV {{10–15}} %）的牛通常呼吸速率高、黏膜非常蒼白，建議輸血。這間診所的常規是從健康牛輸 {{4–6}} L 全血給病牛。並要注意輸血反應（例如 {{呼吸窘迫、水腫性腫脹、心搏過速、打嗝、掙扎或流汗}}）。',
         figs=[fig('fin2022_q5.jpg', '2022 期末第 5 題', '2022 大外期末原卷')],
         ans=ans_table([
             ('1', '10–15', 'PCV 10–15 %'),
             ('2', '4–6', '4–6 公升全血'),
             ('3', 'respiratory distress, edematous swellings, tachycardia, hiccupping, thrashing or sweating', '呼吸窘迫、水腫性腫脹、心搏過速、打嗝、掙扎或流汗'),
         ]),
         ans_figs=[fig('fin2015_all.jpg', '2015 投影片與學長姐答案（2020 沿用同一份）。⚠ 第 6 題輸血反應那格寫成「α2 agonists in 懷孕動物」是錯的，那是選供血牛時的鎮靜注意事項', '2020大外考古.pdf 第 1 頁')],
         explain='''<ol>
<li><b>4–6 L 怎麼來</b>：牛的血量約體重的 7–9%，500 kg 的供血牛約有 35–45 L 血，抽 4–6 L 大約是一成，供血牛能安全承受（補充：計算）。講義採血流程寫 4–5 L 約 5–10 分鐘。</li>
<li><b>輸血反應要寫題目要的那種</b>：題目問 transfusion reactions，要寫受血牛輸血時的反應：呼吸窘迫、水腫、心搏過速、打嗝、掙扎、流汗。日文投影片另寫泡沫流涎、全身顫抖、後軀踉蹌、倒地。<b>不要</b>寫成 α2 致效劑（那是選供血牛的注意事項）。</li>
<li>前 15 分鐘慢慢輸、邊輸邊觀察；第一次輸血通常不做交叉配血（牛血型多、反應少），重複輸血才要做。</li>
</ol>
<p>見 ''' + link('week13_牛雜項外科技術.html#section-transfusion', 'week13 牛輸血') + '。</p>'),

    dict(id='f6', no='期末 6', title='Peterson 阻斷：阻斷哪些神經／解剖邊界', lv='高頻',
         years='2015、2020（問神經）；2022（問解剖邊界）',
         en='（2015／2020）The {{oculomotor}} nerve, {{trochlear}} nerve, ophthalmic and maxillary branches of the {{trigeminal}} nerve and {{abducens}} nerve except for the optic nerve, pass through the orbital foramen can be blocked by this technique.<br>（2022）Peterson nerve block: a 12-cm needle is inserted subcutaneously at the angle between the frontal and temporal processes of zygomatic bone. This site is bounded by the {{zygomatic arch}} (Z) ventrally, the {{supraorbital process}} (S) rostrally, and the {{coronoid process}} (C) of the mandible caudally.',
         zh='（2015／2020）這個方法可以阻斷通過眶孔的 {{動眼}} 神經、{{滑車}} 神經、{{三叉}} 神經的眼支與上頜支，以及 {{外展}} 神經，但視神經除外。<br>（2022）Peterson 阻斷：12 cm 的針在顴骨額突與顳突的夾角處刺入皮下。這個位置的腹側是 {{顴弓}}（Z）、前方是 {{眶上突}}（S）、後方是下頜骨的 {{冠狀突}}（C）。',
         figs=[fig('fin2022_q6.jpg', '2022 期末第 6 題：照片上標 C、S（Z 在下方）', '2022 大外期末原卷')],
         ans=ans_table([
             ('2015 第 1 格', 'oculomotor', '動眼神經（III）'),
             ('2015 第 2 格', 'trochlear', '滑車神經（IV）'),
             ('2015 第 3 格', 'trigeminal（ophthalmic and maxillary branches）', '三叉神經（V）的眼支與上頜支'),
             ('2015 第 4 格', 'abducens', '外展神經（VI）'),
             ('2022 Z', 'zygomatic arch', '顴弓（腹側）'),
             ('2022 S', 'supraorbital process', '眶上突（前方）'),
             ('2022 C', 'coronoid process（of the mandible）', '下頜骨冠狀突（後方）'),
         ], head=('', '英文答案', '中文')),
         ans_figs=[fig('fin2015_peterson.jpg', '2015 投影片第 5 題（學長姐答案順序寫 trochlear、oculomotor，兩格互換也對）', '2020大外考古.pdf 第 1 頁'),
                   fig('img/week13_牛雜項外科技術/misc_p026.jpg', '講義 p.26：Peterson 阻斷的位置', '課程講義 p.26')],
         explain='''<ol>
<li><b>為什麼是這四條、視神經除外</b>：針尖打到<b>眶圓孔</b>（foramen orbitorotundum）附近，從這裡出入的是動眼（III）、滑車（IV）、三叉神經眼支與上頜支（V1、V2）、外展（VI）。<b>視神經（II）走另一個孔（視神經孔）</b>，所以不會被阻斷（補充：解剖）。</li>
<li><b>這些神經管什麼</b>：III、IV、VI 管眼球肌肉（阻斷後眼球不動），V1、V2 管眼周與眼球的感覺，所以可以做眼球摘除。Peterson 法另外會阻斷顏面神經的耳瞼支（week13）。</li>
<li><b>2022 的三個邊界</b>：照片上的字母就是英文字首：<b>Z</b>ygomatic arch（顴弓，在下）、<b>S</b>upraorbital process（眶上突，在前）、<b>C</b>oronoid process（冠狀突，在後）。三者圍成的凹陷就是進針點。</li>
<li>另一種方法是 4 點球後阻斷（18G、15 cm 彎針），成功的表現是眼球突出、角膜無感覺、瞳孔放大。</li>
</ol>
<p>見 ''' + link('week13_牛雜項外科技術.html#section-eye', 'week13 眼球摘除') + '。</p>'),
]


def blanks(t):
    return re.sub(r'\{\{(.+?)\}\}', lambda m: f'<button type="button" class="xb" title="點一下顯示答案"><span>{m.group(1)}</span></button>', t)


def card(q):
    lv = f'<span class="lv lv-must">{q["lv"]}</span>' if q['lv'] else ''
    figs = ''.join(q['figs'])
    ans_figs = ''.join(q['ans_figs'])
    return f'''
      <h3 id="{q["id"]}">{q["no"]}｜{q["title"]}{lv}</h3>
      <p style="font-size:.85em;color:var(--fg-muted)">出現年份：{q["years"]}</p>
      <div class="card xq">
        <div class="xq-tools"><button type="button" class="xq-all" data-show="1">全部顯示</button><button type="button" class="xq-all" data-show="0">全部隱藏</button></div>
        <p><b>原題</b>：{blanks(q["en"])}</p>
        <p><b>中文</b>：{blanks(q["zh"])}</p>
      </div>
      {figs}
      <details class="quiz-reveal"><summary></summary>
        <div class="quiz-answer correct">答案表與詳解</div>
        {q["ans"]}
        <div class="quiz-explain"><p><b>詳解</b></p>{q["explain"]}</div>
        {ans_figs}
      </details>
'''


def overview():
    rows = ''.join(f'<tr><td>{q["no"]}</td><td><a href="#{q["id"]}">{q["title"]}</a></td><td>{q["years"]}</td></tr>' for q in MID + FIN)
    return f'<div class="table-wrap"><table><thead><tr><th>題號</th><th>主題</th><th>出現年份</th></tr></thead><tbody>{rows}</tbody></table></div>'


def quick():
    rows = [
        ('蹄病', '1 digital dermatitis、2 sole ulcer、3 white line separation＋abscessation、4 interdigital necrobacillosis、5 heel erosion、6 interdigital dermatitis、7 laminitis、8 interdigital hyperplasia、9 puncture、10 toe ulcer'),
        ('遠觀', 'normal、ruminal bloat（左上）、ascites（兩側下）、vagal indigestion（左上＋右下）、pneumoperitoneum（兩側上）'),
        ('脊椎旁', 'T13、L1、L2；L1、L2、L4（18G、1.5 吋）'),
        ('Ping', '左：LDA、rumen gas cap、peritoneal cavity；右：RDA／RTA、spiral colon、cecum、uterus、rectum'),
        ('DA 四種', 'right-flank omentopexy、ventral paramedian abomasopexy、left-flank abomasopexy、right-flank abomasopexy'),
        ('懷孕', 'fetal membrane slip、amniotic vesicle、placentomes、fetus'),
        ('胎位', 'presentation（哪端先進產道）、position（背朝哪）、posture（頭與四肢彎不彎）'),
        ('臍疝氣', 'intestines、abomasum（最常見）、omentum'),
        ('臍感染', 'A umbilical vein、B umbilical artery、C urachus'),
        ('Joint ill', 'inadequate hygiene、not disinfecting the umbilicus、passive immunity transfer failure；meningitis'),
        ('肌腱切斷', 'superficial flexor tendon、deep flexor tendon、suspensory ligament'),
        ('輸血', '10–15 % PCV；4–6 L；respiratory distress、edematous swellings、tachycardia、hiccupping、thrashing、sweating'),
        ('Peterson', 'oculomotor、trochlear、trigeminal（ophthalmic＋maxillary）、abducens，optic 除外；zygomatic arch、supraorbital process、coronoid process'),
    ]
    ZH_QUICK = {'蹄病': '1 趾皮炎（草莓蹄）、2 蹄底潰瘍、3 白線分離＋膿瘍、4 趾間壞死桿菌病（腐蹄病）、5 蹄踵糜爛、6 趾間皮膚炎、7 蹄葉炎、8 趾間增生、9 穿刺傷、10 蹄尖潰瘍', '遠觀': '正常、瘤胃鼓脹（左上）、腹水（兩側下）、迷走神經性消化不良（左上＋右下）、氣腹（兩側上）', '脊椎旁': '阻斷第 13 胸神經、第 1、2 腰神經；針刺第 1、2、4 腰椎橫突末端（18G、1.5 吋）', 'Ping': '左：皺胃左方變位、瘤胃氣帽、腹腔游離氣體（氣腹）；右：皺胃右方變位／扭轉、旋迴結腸、盲腸、子宮（產後）、直腸', 'DA 四種': '右膁部大網膜固定術、腹側旁中線皺胃固定術、左膁部皺胃固定術、右膁部皺胃固定術', '懷孕': '胎膜滑動、羊膜囊、子葉（胎盤節）、胎兒', '胎位': '胎位＝胎兒縱軸與產道的關係（頭位、尾位…）；胎向＝胎兒背部朝哪（上、下、側胎向）；胎勢＝頭與四肢伸直或彎曲', '臍疝氣': '腸（腸疝）、皺胃（最常見）、網膜', '臍感染': 'A 臍靜脈、B 臍動脈、C 臍尿管', 'Joint ill': '衛生不佳、出生後沒有消毒臍帶、被動免疫轉移失敗；腦膜炎', '肌腱切斷': '淺屈肌腱、深屈肌腱、懸韌帶（骨間肌）', '輸血': 'PCV 10–15 %；輸 4–6 L 全血；呼吸窘迫、水腫性腫脹、心搏過速、打嗝、掙扎、流汗', 'Peterson': '動眼神經、滑車神經、三叉神經（眼支＋上頜支）、外展神經，視神經除外；顴弓、眶上突、下頜骨冠狀突'}
    b = ''.join(f'<tr><td><b>{a}</b></td><td><div>{c}</div><div class="qk-zh">{ZH_QUICK[a]}</div></td></tr>' for a, c in rows)
    return f'<div class="table-wrap"><table><thead><tr><th>主題</th><th>空格答案（上：英文／下：中文）</th></tr></thead><tbody>{b}</tbody></table></div>'


FOOT = '      <footer class="note-footer">本頁為個人課堂筆記整理，僅供學習與複習使用，不作為正式診斷依據。</footer>\n'


def section(sid, num, title, desc, body):
    return f'''
    <div class="section" id="section-{sid}">
      <div class="section-head"><div class="section-num">{num}</div><h2>{title}</h2></div>
      <p class="section-desc">{desc}</p>
{body}
{FOOT}    </div>
'''


BODY = (
    section('overview', 1, '總覽：許凱程出過的題目', '許凱程的題目考古率非常高，期中與期末都是英文填空或填圖，句子幾乎照講義抄。每一格空白<b>點一下就顯示答案</b>，再點一次隱藏；每題右上角可以整題顯示。<button type="button" class="xb-global" data-show="1">全頁顯示</button> <button type="button" class="xb-global" data-show="0">全頁隱藏</button>',
            overview() + '''
      <div class="alert alert-warn"><div class="alert-label">注意</div><p>答案來自 2022 參考答案、學長姐整理與本站筆記，<b>非官方</b>。期中的遠觀、ping、懷孕、胎位在今年大外講義裡沒有（出自 2020 許凱程〈牛隻理學檢查〉〈繁殖檢查〉）；2025 期末照片只拍到前 3 題，後面可能還有 joint ill、肌腱、輸血、Peterson。2018、2019 原卷有學生姓名，沒有放圖。</p></div>''')
    + section('mid', 2, '期中題（7 題）', '原卷圖在題目下方；答案與詳解預設收起，先自己寫再點開。', ''.join(card(q) for q in MID))
    + section('fin', 3, '期末題（6 題＋2025 脊椎旁）', '2015 與 2020 是同一份，2022 把 Peterson 改問解剖邊界，2025 第 1 題換成脊椎旁麻醉（見期中 3）。', ''.join(card(q) for q in FIN))
    + section('quick', 4, '考前速查：所有空格的答案（中英對照）', '只列答案，適合考前最後看一次。', quick())
)

XB_CSS = """<style>
.xq p{line-height:2.1}
.qk-zh{margin-top:.3rem;padding-top:.3rem;border-top:1px dashed var(--line,#ddd);color:var(--muted,#6b5d52);font-size:.92em}
.xb{display:inline-block;min-width:3.2em;margin:0 .15em;padding:0 .45em;border:0;border-bottom:2px solid var(--brand,#8a5a3b);border-radius:4px 4px 0 0;background:rgba(138,90,59,.08);font:inherit;line-height:1.6;cursor:pointer;vertical-align:baseline}
.xb span{visibility:hidden}
.xb:hover{background:rgba(138,90,59,.16)}
.xb.on{background:rgba(46,125,50,.12);border-bottom-color:#2e7d32}
.xb.on span{visibility:visible;color:#1b5e20;font-weight:600}
.xq-tools{display:flex;gap:.4rem;justify-content:flex-end;margin-bottom:.2rem}
.xq-all,.xb-global{font:inherit;font-size:.78rem;padding:.15rem .6rem;border:1px solid var(--line,#ccc);border-radius:999px;background:transparent;cursor:pointer;color:inherit}
.xq-all:hover,.xb-global:hover{background:rgba(138,90,59,.1)}
@media print{.xb span{visibility:visible}}
</style>
<script>
document.addEventListener('click', function (e) {
  var b = e.target.closest('.xb');
  if (b) { b.classList.toggle('on'); return; }
  var a = e.target.closest('.xq-all');
  if (a) { a.closest('.xq').querySelectorAll('.xb').forEach(function (x) { x.classList.toggle('on', a.dataset.show === '1'); }); return; }
  var g = e.target.closest('.xb-global');
  if (g) { document.querySelectorAll('.xb').forEach(function (x) { x.classList.toggle('on', g.dataset.show === '1'); }); }
});
</script>
"""

tpl = TPL.read_text(encoding='utf-8')
head = tpl[:tpl.index('</head>')]
head = re.sub(r'<title>.*?</title>', '<title>許凱程考古統整（大動物外科手術及實習） - yc._vetalk</title>', head, count=1) + XB_CSS + '</head>\n'
body_head = tpl[tpl.index('<body class="ah">'):tpl.index('<section class="pagehead">')]
tail = tpl[tpl.index('</main></div>') + len('</main></div>'):]
pagehead = '''<section class="pagehead">
  <div class="pagehead__inner">
    <div class="breadcrumb">
      <a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">大動物外科手術及實習</a><span class="sep">›</span><span class="current">許凱程考古統整</span>
    </div>
    <div class="page-head">
      <h1 class="page-title">許凱程考古統整（期中＋期末）</h1>
      <p class="page-subtitle">許凱程老師在大外期中、期末出過的所有題目：英文原題與中文、原卷圖、中英答案、詳解</p>
    </div>
    <div class="meta-bar">
      <div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">大動物外科手術及實習（大四上）</div></div>
      <div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">2022 期中原卷與參考答案、大外期中考古融合（2014–2016、2021）、2015 期末投影片（2020 沿用）、2022／2025 期末原卷；本站 week01、03、06、12、13 筆記</div></div>
      <div class="meta-item"><div class="meta-label">最後更新</div><div class="meta-value">2026-12-23</div></div>
      <div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">答案非官方</div></div>
    </div>
  </div>
</section>
'''
toc_items = [('overview', '📋', '總覽'), ('mid', '📝', '期中題'), ('fin', '📝', '期末題'), ('quick', '⚡', '考前速查')]
toc = '<div class="pagewrap">\n  <nav class="toc">\n    <div class="section-label">本頁</div>\n'
toc += ''.join(f'    <a{" class=\"active\"" if i == 0 else ""} onclick="showSection(\'{s}\')" id="nav-{s}"><span class="nav-icon">{ic}</span> {n}</a>\n' for i, (s, ic, n) in enumerate(toc_items))
toc += '''    <div class="section-label" style="margin-top:8px;">相關頁面</div>
    <a href="期中考古.html"><span class="nav-icon">📗</span> 期中考古（全部老師）</a>
    <a href="期末考古.html"><span class="nav-icon">📘</span> 期末考古（全部老師）</a>
    <a href="牛解剖位置與手術地圖.html"><span class="nav-icon">🐄</span> 牛解剖位置與手術地圖</a>
  </nav>

  <main class="pagebody" id="mainContent">
'''
OUT.write_text(head + body_head + pagehead + toc + BODY + '\n  </main>\n</div>' + tail, encoding='utf-8')
print('許凱程考古.html：期中', len(MID), '題、期末', len(FIN), '題')
