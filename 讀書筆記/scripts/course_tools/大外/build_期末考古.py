import re, urllib.parse
D = "DVM-note/大四上/大動物外科手術及實習/"
tpl = open(D + "期中考古.html", encoding="utf-8").read()
QZ = "自我測驗/quiz.html?c=" + urllib.parse.quote("期末考古")

def fig(fn, cap, src):
    return f'<div class="figure"><img src="img/期末考古/{fn}" alt="{re.sub("<[^>]+>","",cap)[:60]}" loading="lazy"><div class="figure-caption">{cap}</div><div class="figure-source">來源：{src}</div></div>'
def q(tag, qq, ans):
    return f'<div class="quiz-item"><span class="quiz-type quiz-type-saq">{tag}</span><div class="quiz-q">{qq}</div><details class="quiz-reveal"><summary></summary><p class="quiz-explain">{ans}</p></details></div>'
def sec(i, sid, h2, body):
    return f'<div class="section" id="section-{sid}"><div class="section-head"><div class="section-num">{i}</div><h2>{h2}</h2></div>\n{body}\n</div>\n'
def alert(kind, label, body):
    return f'<div class="alert alert-{kind}"><div class="alert-label">{label}</div><p>{body}</p></div>'
HI = '<span class="tag tag-exam">高頻</span>'

S = []
# 1 overview
S.append(sec(1, "overview", "總覽：年份 × 老師", f'''
<p>大外期末也是三位老師各出一部分，但每位老師的題目<strong>幾乎年年一樣</strong>：<strong>季昭華</strong>＝馬（疝痛、結腸走向、齒科、圓鋸術，各 25 分）；<strong>許凱程</strong>＝英文填空（臍疝氣、臍感染三處、joint ill、肌腱切斷、輸血、Peterson 阻斷，2025 加脊椎旁麻醉）；<strong>余品奐</strong>＝小反芻獸泌尿道結石手術＋豬麻醉（2025 改成選擇題）。{HI}＝跨年重複出現。</p>
<div class="table-wrap"><table>
<thead><tr><th>年份</th><th>季昭華（馬）</th><th>許凱程（填空）</th><th>余品奐（泌尿結石、豬）</th><th>來源</th></tr></thead>
<tbody>
<tr><td>2015</td><td>—</td><td>臍疝氣內容物、臍感染三處、joint ill 三因素＋腦膜炎、肌腱切斷三條、Peterson 阻斷神經、貧血輸血（PCV、L 數、反應）</td><td>—</td><td>投影片照片（有學長姐答案）</td></tr>
<tr><td>2020</td><td>易疝痛原因、疝痛分類、盲腸到直腸結腸走向、齒科手術適應症與診斷要點、圓鋸四部位（各 20 分）</td><td>與 2015 同一份（「大外 2020 許」）</td><td>（見下方年份不明）</td><td>2020大外考古.pdf、大外期末考古.pdf</td></tr>
<tr><td>2022（111）</td><td>易疝痛原因、結腸走向、齒科、圓鋸（各 25 分）</td><td>臍疝氣、三處、joint ill、肌腱切斷、輸血、<strong>Peterson 的解剖邊界</strong></td><td>三個解剖構造讓公山羊難放導尿管；tube cystostomy 方法與併發症；zoletil＋xylazine 豬麻醉併發症</td><td>2022大外期末考古.pdf（原卷照片）</td></tr>
<tr><td>2025（114）</td><td><strong>疝痛手術適應症診斷要點（新）</strong>、結腸走向、齒科、圓鋸</td><td><strong>脊椎旁麻醉（新）</strong>、臍疝氣、臍感染三處（照片只拍到前 3 題）</td><td><strong>5 題選擇題</strong>：理學檢查、逆行導尿困難、各操作時機、併發症、手術方法</td><td>2025大外期末.pdf（原卷照片）</td></tr>
<tr><td>年份不明</td><td>—</td><td>—</td><td>① α2 豬麻醉兩項併發症、豬麻醉三項一般併發症、羊導尿困難的解剖原因、tube cystostomy vs marsupialization；② 豬 close／open castration、tube vs marsupialization、BUN／Cr／K 在術前腎功能評估</td><td>考卷照片（有學生姓名，未上網）、大外期末.jpg</td></tr>
<tr><td>舊制（年份不明）</td><td colspan="3">10 題各 10 分：尿道結石手術、<strong>牛子宮脫整復</strong>、<strong>子宮捻轉</strong>、乳房切除、牛馬齒式與齒科、圓鋸、<strong>馬喘鳴症</strong>、牛眼球摘除、大型野生動物麻醉、<strong>難產胎位圖示</strong>；另一份整理版還有豬實習麻醉流程、烏龜泄殖腔吸水、馬開腹切法</td><td>大外期末.docx.pdf、大外期末考古.pdf 整理頁</td></tr>
</tbody></table></div>
{alert("warn","注意",f"答案來自學長姐筆記、B06 共筆（2020 季昭華 12/16、12/30；余品奐 11/25、12/23）與本站筆記，<strong>非官方</strong>。<strong>今年期末資料夾沒有季昭華（馬）與余品奐（泌尿結石）的講義</strong>，這兩部分只能依共筆與考古；許凱程的題目都在今年講義裡（<a href=\"week13_牛雜項外科技術.html\">雜項外科技術</a>、<a href=\"week12_牛消化道外科.html\">消化道外科</a>）。有學生姓名學號的考卷照片沒有放上網站；舊制題的子宮脫、子宮捻轉、難產出自〈牛生殖器的外科〉，今年檔名標「期末不考」。")}
<p><a class="qz-btn primary" href="{QZ}">期末考古自我測驗 →</a></p>'''))

# 2 季
ji = f'''
<p><strong>2020、2022、2025 三年幾乎同一份</strong>：結腸走向、齒科、圓鋸每年都考；第 1 題 2020、2022 是「易疝痛的原因」，<strong>2025 換成「疝痛手術適應症診斷要點」</strong>。今年沒有季昭華馬的講義，答案依 <strong>2020 共筆（12/16 齒科與圓鋸、12/30 消化道與疝痛）</strong>。馬的疝痛應變與疝痛後照護另見<a href="week09_馬匹照護與護理技術.html#section-notcovered">馬匹照護講義 p.89–94</a>。</p>
{fig("2025_季.jpg","2025（114）原卷：季昭華部分四題。","2025大外期末.pdf")}
<h3>Q：試論馬易疝痛的原因 {HI}</h3>
<ol>
<li><strong>胃小</strong>（約 10 L，牛的瘤胃大得多），<strong>賁門不易打開</strong> → 不能嘔吐，容易鼓脹甚至胃破裂。</li>
<li><strong>腸繫膜上有很多神經末梢</strong>（學長姐答案）→ 對疼痛敏感。</li>
<li><strong>盲腸與結腸很大、腸繫膜固定效果弱</strong>，加上馬好動、敏感易激動 → 容易扭轉、變位。</li>
<li><strong>盲腸迴腸口、結腸骨盤曲</strong>食物流速變慢、容易停滯阻塞。</li>
<li><strong>寄生蟲</strong>：馬圓蟲（Strongylus）幼蟲在腸繫膜動脈移行破壞血管 → 動脈瘤、血栓 → 血塞疝；馬蠅幼蟲、條蟲、蛔蟲阻礙血流或蠕動。</li>
<li><strong>飼養管理不當</strong>：餵太多、突然換飼料、發霉、運動後馬上暴飲暴食、wind-sucking（啃柵欄吸入空氣）、氣候突變、喝河邊沙水（沙疝）。</li>
</ol>
<h3>Q（2020）：疝痛分類</h3>
<p>痙攣疝、急性胃擴張（食滯疝）、便秘疝（含沙疝、結石疝）、風氣疝、變位疝（嵌頓絞扼、扭轉、套疊）、血塞疝、寄生蟲疝。<strong>預後差、需外科</strong>：變位疝、腸捻轉、套疊、血塞疝、急性胃擴張；<strong>預後好</strong>：痙攣疝、便秘疝（共筆）。</p>
<h3>Q（2025 新題）：試述馬疝痛手術適應症診斷要點</h3>
<div class="alert alert-success"><div class="alert-label">建議寫法（依 2020 共筆整理）</div><ol>
<li><strong>手術適應症</strong>：大小腸<strong>捻轉、套疊、絞扼、變位、堵塞</strong>；<strong>內科治療無法改善</strong>（例如頑固的大結腸便秘）；<strong>原因不明的疝痛</strong>可做試驗性開腹。多為突發急性腹痛，需緊急開腹確認。</li>
<li><strong>什麼情況要想到手術</strong>：疼痛<strong>超過 36 小時且越來越痛</strong>；止痛藥無效；疼痛突然激化或<strong>突然消失</strong>（可能腸胃破了）；細弱不整脈、四肢冰冷、冷汗、腸蠕動消失、腹圍突然膨大、呼吸困難。</li>
<li><strong>診斷要點</strong>：時間有限，依<strong>疼痛程度與是否持續、腸音聽診（左右 fossa）、直腸檢查（位置改變、結石、擴張腸管）、經鼻胃管（胃液逆流量、氣體）、腹腔穿刺（顏色混濁、血樣、草渣＝腸破裂）</strong>判斷。</li>
<li><strong>能不能承受手術</strong>：心跳、黏膜顏色、CRT、脫水程度、肢端溫度、血液生化（脫水、酸中毒、BUN 上升）。</li>
</ol></div>
<h3>Q：試圖示說明從馬盲腸開始至直腸的結腸分布走向 {HI}</h3>
<div class="alert alert-success"><div class="alert-label">走向（共筆「重要必考題」）</div><p><strong>盲腸 → 右腹側結腸 →（往上往後轉）胸骨曲 → 左腹側結腸 → 骨盤曲 → 左背側結腸 → 橫膈曲 → 右背側結腸 → 小結腸 → 直腸</strong>。盲腸像竹筍，<strong>盲腸尖朝前</strong>、盲腸體在後；腹正中切開第一個看到的是<strong>盲腸尖</strong>。畫圖：大結腸是一個「U 套 U」的雙層馬蹄形，腹側層（右腹→胸骨曲→左腹）在下、背側層（左背→橫膈曲→右背）在上，兩層在左後方的骨盤曲接起來。</p></div>
<h3>Q：試述馬齒科手術適應症狀及診斷要點 {HI}</h3>
<ol>
<li>採食及咀嚼困難（飼料從嘴邊掉出）。</li>
<li>咀嚼音變低，有時因疼痛中斷，<strong>頭偏向疼痛側</strong>。</li>
<li>食塊掉下來。</li>
<li>特殊口臭（齒齦炎、蛀牙）。</li>
<li><strong>顎下淋巴結腫脹</strong>，觸診疼痛。</li>
<li><strong>下顎第三前臼齒、第一後臼齒</strong>最容易發生（接觸面最大）。</li>
<li>齒槽骨膜炎、齒裂、蛀牙可用 <strong>X 光</strong>判斷；開口器打開沖洗觀察，碰到患部會痛。</li>
</ol>
<p>常見問題：上下臼齒磨合異常（上臼齒外緣、下臼齒內緣尖銳）→ 斜齒、波狀齒、階梯狀齒 → 齒面鑢整、切斷；鉗子拔不掉（齒槽骨膜炎、齒冠缺損、齒裂、後臼齒）→ <strong>圓鋸術</strong>（全身麻醉，從鼻緣開洞把齒打出，小心齒與骨片殘留）。舊制也考<strong>齒式</strong>：公馬 3133／3133、母馬 3033／3033、牛 0033／4033（門–犬–前臼–後臼）。</p>
<h3>Q：試圖示馬圓鋸術前頭洞、大顎洞、小顎洞及甲介洞之圓鋸部位 {HI}</h3>
<div class="table-wrap"><table><thead><tr><th>洞</th><th>圓鋸部位（共筆）</th></tr></thead><tbody>
<tr><td><strong>前頭洞</strong></td><td>顏面正中線與假想線（左右外眼角連線）交點的<strong>左右約 2 cm</strong></td></tr>
<tr><td><strong>大顎洞</strong></td><td>從內外眼角各畫兩條線，分別平行正中線與假想線，形成長方形；畫兩條對角線分成四個三角形，<strong>靠近眼角那個三角形的中間</strong></td></tr>
<tr><td><strong>小顎洞</strong></td><td>大顎洞那個三角形的<strong>對面三角形</strong>的中間</td></tr>
<tr><td><strong>甲介洞</strong></td><td>長方形對角線交點與<strong>前頭洞</strong>連線的<strong>中點</strong></td></tr>
</tbody></table></div>
<p>補充：第六上顎臼齒打出術的圓鋸位置在正中線與左右<strong>內</strong>眼角連線交點左右約 4 cm（共筆）。適應症：副鼻腔蓄膿（單側惡臭鼻汁、顏面骨腫脹、叩診濁音）與第 4–6 上顎臼齒拔除。</p>
<h3>舊制題：馬喘鳴症</h3>
<p>喉頭片側麻痺（多左側，迷走神經／喉返神經退化）→ 披裂軟骨內翻、吸氣時發出笛聲。<strong>診斷</strong>：激烈運動中聽到喉部笛聲伴呼吸困難，安靜時多無症狀；<strong>內視鏡確診</strong>（披裂軟骨內翻）。<strong>手術</strong>：輕症＝<strong>聲囊摘除術</strong>（仰臥、20–40 分鐘內完成）；重症＝<strong>喉頭形成術</strong>，把<strong>披裂軟骨固定在輪狀軟骨</strong>上（左側臥、氣體麻醉）。術後抗生素 4–5 天、一週拆線、靜養 4–8 週、3 個月後正式訓練。</p>'''
S.append(sec(2, "ji", "季昭華：馬的疝痛、結腸走向、齒科、圓鋸術 " + HI, ji))

# 3 許
xu = f'''
<p>英文填空，句子幾乎照講義抄。<strong>2015、2020、2022 是同一份</strong>，2025 前面換成脊椎旁麻醉。答案都在今年講義：<a href="week13_牛雜項外科技術.html">牛雜項外科技術</a>（臍、joint ill、肌腱、Peterson、輸血）、<a href="week12_牛消化道外科.html#section-analgesia">牛消化道外科</a>與<a href="week01_術前考量與麻醉.html">第 1 週</a>（脊椎旁）。</p>
{fig("2025_許.jpg","2025 原卷：許凱程部分（照片只有前 3 題，後面可能還有）。","2025大外期末.pdf")}
<div class="table-wrap"><table><thead><tr><th>題目</th><th>答案</th><th>本站</th></tr></thead><tbody>
<tr><td><strong>脊椎旁麻醉</strong>（2025）：blockade of ___, ___ and ___；distal injections parallel to the tips of the processes of ___, ___ and ___</td><td><strong>T13、L1、L2</strong>；<strong>L1、L2、L4</strong>（18G、1.5 吋）</td><td><a href="week12_牛消化道外科.html#section-analgesia">week12</a></td></tr>
<tr><td><strong>臍疝氣內容物</strong> {HI}</td><td><strong>intestines</strong>（enterocele）、<strong>abomasum</strong>（most commonly）、<strong>omentum</strong></td><td rowspan="2"><a href="week13_牛雜項外科技術.html#section-umbilical">week13</a></td></tr>
<tr><td><strong>臍感染三處</strong>（填圖 A、B、C）{HI}</td><td>A <strong>umbilical vein</strong>（omphalophlebitis）、B <strong>umbilical artery</strong>（omphaloarteritis）、C <strong>urachus</strong>（urachitis）；D liver、E bladder</td></tr>
<tr><td><strong>Joint ill 三因素＋腦膜炎</strong> {HI}</td><td><strong>inadequate hygiene、not disinfecting the umbilicus after birth、passive immunity transfer failure</strong>；<strong>meningitis</strong> 在少數新生犢、多在第一週、迅速致命</td><td><a href="week13_牛雜項外科技術.html#section-arthritis">week13</a></td></tr>
<tr><td><strong>肌腱切斷（tenotomy）</strong> {HI}</td><td><strong>superficial flexor（SFT）</strong> tendon、<strong>deep flexor（DFT）</strong> tendon、<strong>suspensory ligament（interosseous muscle）</strong></td><td><a href="week13_牛雜項外科技術.html#section-tendon">week13</a></td></tr>
<tr><td><strong>輸血</strong> {HI}</td><td>moderate anaemia <strong>10–15</strong>% PCV；routine transfusion <strong>4–6</strong> L；transfusion reactions：<strong>respiratory distress, edematous swellings, tachycardia, hiccupping, thrashing or sweating</strong></td><td><a href="week13_牛雜項外科技術.html#section-transfusion">week13</a></td></tr>
<tr><td><strong>Peterson 阻斷</strong>（2015／2020：阻斷哪些神經）{HI}</td><td><strong>oculomotor、trochlear</strong> nerve，ophthalmic and maxillary branches of the <strong>trigeminal</strong> nerve and <strong>abducens</strong> nerve，except for the optic nerve（另有 facial 的 auriculopalpebral branch）</td><td rowspan="2"><a href="week13_牛雜項外科技術.html#section-eye">week13</a></td></tr>
<tr><td><strong>Peterson 阻斷</strong>（2022：解剖邊界，填 Z、S、C）</td><td><strong>zygomatic arch</strong>（Z）ventrally、<strong>supraorbital process</strong>（S）rostrally、<strong>coronoid process</strong>（C）of the mandible caudally；12 cm 針打在顴骨額突與顳突夾角</td></tr>
</tbody></table></div>
{alert("warn","學長姐答案的錯誤","2015 投影片上有人把輸血反應那格寫成「α2 agonists in 懷孕動物」——那是講義〈選擇供血牛〉的鎮靜注意事項，不是輸血反應。題目問 transfusion reactions，答 respiratory distress、edematous swellings、tachycardia、hiccupping、thrashing、sweating。")}
{fig("2022_許.jpg","2022 原卷：許凱程部分六題（臍、三處、joint ill、肌腱切斷、輸血、Peterson 邊界）。","2022大外期末考古.pdf")}'''
S.append(sec(3, "xu", "許凱程：英文填空（臍、joint ill、肌腱、Peterson、輸血、脊椎旁）" + HI, xu))

# 4 余
yu = f'''
<p>主題固定：<strong>小反芻獸（公羊、公牛）泌尿道結石的外科處理</strong>＋<strong>豬麻醉</strong>。今年期末資料夾沒有余品奐的泌尿結石講義，答案依 <strong>2020 共筆 12/23〈Surgical Treatment of Urolithiasis in Farm Animals〉</strong>；豬麻醉見<a href="week07_豬麻醉與去勢.html">第 7 週</a>。</p>
<h3>泌尿結石的關鍵觀念（共筆）</h3>
<ul>
<li><strong>病因</strong>：飲食（只吃同一處的草、高蛋白精料）、年輕公畜搶精料。羊的結石細碎像沙或 BB 彈，不是一大顆。</li>
<li><strong>理學檢查</strong>：公羊 <strong>urethral process</strong> 最細、最容易卡住（可觸到結石）；母羊外陰毛上有尿沙；<strong>尿道破裂 → 包皮腫脹</strong>、觸診痛；<strong>膀胱破裂 → 下腹部腫脹</strong>（尿腹）。羊不吃、下腹腫大的鑑別：腹水、懷孕、膀胱破裂。</li>
<li><strong>生化</strong>：反芻獸的 <strong>BUN 會被瘤胃細菌代謝，不準 → 看 Creatinine</strong>（上升一半＝脫水低血容；2–3 倍＝腎臟病；更高＝腎後阻塞）；<strong>鉀</strong>會升但不像貓那樣致命（反芻獸可經唾液排鉀），仍要解決尿不出來。</li>
<li><strong>超音波</strong>：確認膀胱破裂（膀胱外有水）、腎盂腎炎；虛弱不能麻醉時可<strong>超音波導引膀胱穿刺</strong>先抽尿（診斷＋治療），穩定後再手術。</li>
<li><strong>為什麼不能逆行放導尿管</strong>：<strong>urethral process</strong>（開口最細）、<strong>sigmoid flexure</strong>（約 180 度彎曲）、<strong>陰莖牽引肌</strong>（拉不直）；補充：教科書還有<strong>尿道憩室（urethral diverticulum／recess，在坐骨弓處）</strong>，導管會滑進憩室。</li>
</ul>
<div class="table-wrap"><table><thead><tr><th>手術</th><th>時機</th><th>方法重點</th><th>併發症</th></tr></thead><tbody>
<tr><td><strong>Urethral process amputation</strong></td><td>結石卡在 urethral process</td><td>剪掉一小段讓結石出來</td><td>只是暫時，<strong>不能根治</strong>（還要解決根源）</td></tr>
<tr><td><strong>尿道造口 urethrostomy</strong></td><td>S 曲以下阻塞</td><td>位置一：切在 S 曲處（離肛門遠，但孔小）；位置二：更近端（孔大、復發少）；尿道開口與皮膚黏膜對合</td><td><strong>尿道狹窄</strong>（發炎、縫合刺激）；位置近肛門 → <strong>上行性感染</strong></td></tr>
<tr><td><strong>Tube cystostomy</strong>（Foley）</td><td>緊急、短期；尿道受損或腫脹時讓尿道消炎（約 <strong>11 天</strong>後常能自行排尿，結石常消失）</td><td>① 腹中線開腹：膀胱先做 purse string、Foley <strong>從旁邊另一個孔</strong>進來（不從腹中線切口，避免感染）、插入後收緊；固定力來自 <strong>balloon、膀胱 purse string、皮膚出口固定、膀胱固定在腹壁</strong>。② 快速法：套在金屬針上從 inguinal fossa 戳入（站立局麻）。③ <strong>腹股溝途徑（主流）</strong>：膀胱脹大時切開就看到膀胱，約 15 分鐘完成，<strong>仍要固定</strong></td><td><strong>balloon 消氣 → Foley 掉出</strong>、皮膚開口感染；balloon 或膀胱破裂 → 尿腹；動物磨牆拉斷；接 close system 可計尿量、降感染、看尿色</td></tr>
<tr><td><strong>膀胱造袋 bladder marsupialization</strong></td><td><strong>最後手段</strong>：Foley 11 天後仍不能排尿或已感染</td><td>膀胱 apex 拉到腹側造口，膀胱壁完全外翻</td><td><strong>mucosal prolapse</strong>、尿失禁、尿路感染、<strong>周圍皮膚尿灼傷</strong>（鹼性尿長期刺激）</td></tr>
<tr><td><strong>Vaginourethroplasty</strong></td><td>母畜</td><td>用已 OHE 的陰道當尿道</td><td>大動物少做、缺文獻</td></tr>
</tbody></table></div>
<p>術後：觀察排尿、輸液、止痛、增加飲水、必要時結石分析；反芻獸尿偏鹼，飲食酸化溶石效果差。</p>
<h3>2025 選擇題（5 題，答案為我依共筆推定）</h3>
{fig("2025_余.jpg","2025 原卷：余品奐部分 5 題選擇題。","2025大外期末.pdf")}
{q("2025 Q1","下列何者<strong>不是</strong>泌尿道結石的理學檢查發現？A 公羊 urethral process 觸診到結石；B 母羊外陰部毛髮上有許多細小結石沾汙；C 公羊包皮水腫、浮腫；D 公羊陰囊水腫","<strong>推定 D</strong>。A：urethral process 最容易卡結石；B：母羊陰道口尿沙（共筆有照片）；C：陰莖段尿道破裂 → 包皮腫脹。共筆沒有提到陰囊水腫（膀胱破裂是下腹部腫脹）。")}
{q("2025 Q2","下列何者<strong>不是</strong>公羊泌尿道結石不能用 retrograde 方式放導尿管的原因？A urethral process 開口太過細小；B 包皮過長讓陰莖無法推出；C 陰莖牽引肌使陰莖無法完全拉直；D sigmoid flexure 的近 180 度彎曲讓導尿管無法轉彎","<strong>推定 B</strong>。A、C、D 都是共筆列的原因；B 不是。")}
{q("2025 Q3","關於各操作的使用時機，何者<strong>錯誤</strong>？A 超音波導引膀胱穿刺可以是診斷也可以用於治療；B urethral process amputation 能擴大陰莖開口，能一勞永逸解決結石問題；C Foley catheter 可暫時緩解阻塞，但仍是暫時性；D bladder marsupialization 是最後的手術介入手段","<strong>推定 B</strong>。共筆：剪開 urethral process 結石「有可能可以出來，但還是要解決根源問題」，不是一勞永逸。")}
{q("2025 Q4","關於手術的併發症，何者<strong>錯誤</strong>？A Foley catheter 可能因為氣球消氣造成 bladder mucosal prolapse；B bladder marsupialization 會造成周圍皮膚嚴重的尿灼傷；C 尿道造口常因造口位置而有上行性感染的風險；D tube cystostomy 的導管不會從腹中線放置，以免傷口癒合受到影響","<strong>推定 A</strong>。氣球消氣的後果是 <strong>Foley 掉出</strong>；<strong>mucosal prolapse 是 marsupialization 的併發症</strong>（縫線張力讓黏膜與漿膜分離）。D 正確：Foley 從旁邊另一孔進來。")}
{q("2025 Q5","關於手術方法的描述，何者<strong>錯誤</strong>？A 確保 Foley 不鬆脫的方式包含膀胱壁與黏膜固定、Foley 上的氣球以及膀胱壁的 purse string suture；B 尿道造口為確保開口不受皮膚癒合而關閉，會將尿道開口與皮膚黏膜做環狀對合；C inguinal approach tube cystostomy 在會陰皮膚切開就會看到膀胱，是膀胱的自然位置，所以不需要進行膀胱固定；D tube cystostomy 都會在管口接一個 close system，有計算尿量、降低感染風險、觀察尿色等優點","<strong>推定 C</strong>。共筆：膀胱平常在較後面的位置，<strong>脹大時</strong>才會到腹股溝切口處，所以切開看到的不是自然位置；主流的腹股溝法「Foley 有固定」。A 的「膀胱壁與黏膜固定」措辭怪，共筆寫的是膀胱固定在腹壁漿膜面，但其餘兩項正確。")}
<h3>問答題（2022 與年份不明）</h3>
{fig("2022_余.jpg","2022（111）原卷：余品奐部分三題。","2022大外期末考古.pdf")}
{q("2022","請列出三個解剖構造說明公山羊難以放置導尿管的原因？","<strong>urethral process</strong>（開口細）、<strong>sigmoid flexure</strong>（約 180 度彎）、<strong>陰莖牽引肌</strong>（拉不直）；補充：尿道憩室（坐骨弓處，導管滑入盲端）。")}
{q("2022","請說明 tube cystostomy 手術方法及併發症。","時機：緊急、短期，讓受損腫脹的尿道休息約 11 天。方法：腹中線開腹或腹股溝途徑（主流）找到膀胱，膀胱做 purse string，Foley 從另一個皮膚孔穿入、插入膀胱、收緊 purse string、充氣 balloon，膀胱固定在腹壁、皮膚出口固定，接 close system。併發症：balloon 消氣 Foley 掉出、皮膚開口感染、balloon 或膀胱破裂造成尿腹、動物摩擦拉斷。")}
{q("2022","請說明以 zoletil＋xylazine 進行豬隻麻醉可能見到的併發症。","α2（xylazine）：<strong>嘔吐</strong>（豬要高劑量又易吐 → 禁食重要）、<strong>周邊血管收縮</strong>（上針難）、心律不整與心搏過慢；zoletil（tiletamine 似 ketamine）：<strong>大量黏稠流涎</strong>阻塞氣道、甦醒期躁動（划水）；一般：<strong>換氣不足、低血壓、低體溫</strong>、恢復延遲。見<a href=\"week07_豬麻醉與去勢.html\">第 7 週</a>。")}
{q("年份不明","列舉使用 alpha2 agonist 進行豬隻麻醉常見的兩項併發症（10）；豬隻麻醉常見的三項一般併發症（15），不與上題重複。","α2：嘔吐、血管收縮（上針困難）（學長姐答案得滿分）；一般：<strong>hypoventilation、hypotension、hypothermia</strong>（研究比例 67%、64%、48%）。")}
{q("年份不明","比較羊 tube cystostomy 與 bladder marsupialization 的使用時機與併發症（20）。","Tube cystostomy：緊急、快速、短期緩解，約 11 天；併發症 balloon 消氣掉出、膀胱破裂尿腹、上行感染。Marsupialization：Foley 失敗或感染後的最後手段、永久；併發症黏膜脫垂、尿失禁、尿路感染、皮膚尿灼傷。")}
{q("年份不明","請說明豬進行 close type 及 open type castration 的手術差異及優缺點（10）。","封閉式：不切開總鞘膜，連鞘膜一起 transfix 結紮；優點腹腔不暴露、不易疝氣；缺點鞘膜光滑結紮易滑脫。開放式：切開總鞘膜直接結紮精索血管；優點結紮確實；缺點腹腔開放、<strong>陰囊疝氣</strong>風險（先固定白膜、結紮後縫合白膜）。見<a href=\"week07_豬麻醉與去勢.html#section-castration\">第 7 週</a>。")}
{q("年份不明","請說明 BUN、Creatinine、鉀離子濃度在羊術前腎功能評估的角色（10）。","<strong>BUN</strong>：反芻獸會被瘤胃細菌利用，<strong>不可靠</strong>。<strong>Creatinine</strong>：主要指標，上升約一半＝脫水低血容、2–3 倍＝腎臟病、更高＝腎後阻塞。<strong>K</strong>：阻塞時會升，但反芻獸經唾液排鉀，較不像貓致命；仍需處理，必要時先超音波導引膀胱穿刺減壓再手術。")}'''
S.append(sec(4, "yu", "余品奐：泌尿道結石手術與豬麻醉", yu))

# 5 舊制
old = '''
<p>這兩份題目的老師與年份不明，有些主題今年已不在範圍。列出來讓你判斷，答案指到本站或共筆。</p>
<div class="table-wrap"><table><thead><tr><th>舊題</th><th>今年對應</th></tr></thead><tbody>
<tr><td>尿道結石手術的適應症和方法</td><td>見第 4 節（余品奐）</td></tr>
<tr><td>牛子宮脫整復術、子宮捻轉、難產胎位圖示（正常頭位、頭＋二肢、頭＋一肢、只有頭、只有兩前肢）</td><td>出自〈牛生殖器的外科〉（香本穎利），今年檔名標<strong>期末不考</strong></td></tr>
<tr><td>牛乳房切除適應症與替代方法</td><td>乳房壞疽、腫瘍、放線桿菌症、難治乳房炎；現多以<strong>外陰部動脈結紮</strong>取代（乳房壞死脫落）。今年講義沒有</td></tr>
<tr><td>牛馬齒式、齒科適應症、圓鋸、馬喘鳴症</td><td>見第 2 節（季昭華）</td></tr>
<tr><td>牛眼球摘除的適應症與麻醉</td><td><a href="week13_牛雜項外科技術.html#section-eye">week13</a>：4 點球後阻斷或 Peterson；適應症如球後淋巴肉瘤、扁平上皮癌、嚴重傳染性角結膜炎、眼球破裂</td></tr>
<tr><td>大型野生動物麻醉注意事項</td><td>學長姐答案：個體辨識與基本資料不清、無菌操作環境不佳、保定與麻醉信心不足、醫療團隊經驗不足；今年講義沒有</td></tr>
<tr><td>豬實習麻醉流程（誘導、給藥途徑、維持、解劑）</td><td>Azaperone IM／Zoletil IM 或 IV、lidocaine local、Propofol IV；解劑 tolazoline、yohimbine、atipamezole。見<a href="week07_豬麻醉與去勢.html">第 7 週</a></td></tr>
<tr><td>烏龜除了口外哪個部位可以吸收水分</td><td>泄殖腔（學長姐答案；應是當年的異寵相關課）</td></tr>
<tr><td>馬的開腹最常用哪種切法、切開後看到什麼</td><td><strong>腹正中切開</strong>（仰臥，胸骨劍突到臍部），第一個看到<strong>盲腸尖</strong>；側面改良交叉切開依序外腹斜肌 → 內腹斜肌 → 腹橫肌，五層縫合（2020 共筆 12/30）</td></tr>
</tbody></table></div>'''
S.append(sec(5, "old", "舊制與整理版題目（年份不明）", old))

# 6 freq
freq = '''
<div class="table-wrap"><table><thead><tr><th>主題</th><th>出現</th><th>建議</th></tr></thead><tbody>
<tr><td>馬結腸走向（畫圖）</td><td>2020、2022、2025、整理版</td><td>背到能畫：盲腸 → 右腹 → 胸骨曲 → 左腹 → 骨盤曲 → 左背 → 橫膈曲 → 右背 → 小結腸 → 直腸</td></tr>
<tr><td>馬圓鋸四個洞（畫圖）</td><td>2020、2022、2025、舊制、整理版</td><td>先畫正中線、外眼角連線、內外眼角長方形與對角線</td></tr>
<tr><td>馬齒科適應症與診斷要點</td><td>2020、2022、2025、舊制、整理版</td><td>7 點</td></tr>
<tr><td>馬易疝痛原因／疝痛手術適應症</td><td>2020、2022（原因）、2025（手術適應症）</td><td>兩題都準備</td></tr>
<tr><td>臍疝氣內容物、臍感染三處</td><td>2015、2020、2022、2025</td><td>英文拼字要對：omphalophlebitis、urachus</td></tr>
<tr><td>Joint ill、肌腱切斷、輸血、Peterson</td><td>2015、2020、2022</td><td>照講義原句背</td></tr>
<tr><td>Tube cystostomy（vs marsupialization）</td><td>2022、年份不明兩次、2025 選擇題</td><td>時機、方法、併發症三欄對照</td></tr>
<tr><td>公羊導尿困難的解剖原因</td><td>2022、年份不明、2025 選擇題</td><td>urethral process、sigmoid flexure、陰莖牽引肌</td></tr>
<tr><td>豬麻醉併發症</td><td>2022、年份不明</td><td>α2：嘔吐、血管收縮；一般：換氣不足、低血壓、低體溫</td></tr>
</tbody></table></div>'''
S.append(sec(6, "freq", "跨年高頻主題（考前優先）", freq))

# 7 caveat
cav = '''
<ul>
<li><strong>檔名與內容年份</strong>：「2020大外考古.pdf」第一頁的許凱程填空，投影片標題是「<strong>2015</strong> 大動物外科學期末考試題」；另一份整理寫「大外 2020 許」題目完全相同，我判斷 2020 沿用 2015 的題目。</li>
<li><strong>2025 許凱程</strong>：照片只拍到 3 題，後面可能還有（例如 joint ill、Peterson），不要以為只考這 3 題。</li>
<li><strong>2025 余品奐選擇題的答案是我推定的</strong>，沒有官方答案；Q5 選項 A 措辭與共筆不完全相同。</li>
<li><strong>今年沒有季昭華、余品奐的期末講義</strong>：只能依 2020 共筆，老師今年若換內容要以上課為準。</li>
<li><strong>舊制「大外期末.docx.pdf」</strong>寫「去年的大動物考題」，年份與老師不明；子宮脫、子宮捻轉、難產出自今年標「期末不考」的講義。</li>
<li>學長姐答案中「腸系膜上有很多神經末梢」（易疝痛原因）共筆沒寫，但學長姐的版本都有，保留。</li>
</ul>'''
S.append(sec(7, "caveat", "資料可信度與各版本不一致處", cav))

# 8 practice (季 + 許 from originals)
pr = f'''
<p>先自己寫，再點開核對。即時作答的選擇題版本在 <a href="{QZ}">期末考古自我測驗</a>。余品奐的題目在第 4 節。</p>
{fig("2022_季.jpg","2022 原卷：季昭華部分四題（各 25 分）。","2022大外期末考古.pdf")}
{q("季昭華","試論馬易疝痛的原因。","胃小賁門不易開（不能吐）；腸繫膜神經末梢多；盲結腸大、腸繫膜固定弱＋馬易激動 → 扭轉變位；盲腸迴腸口與骨盤曲易停滯；寄生蟲（圓蟲移行 → 血塞疝）；飼養管理不當（暴食、換料、發霉、wind-sucking、飯後激烈運動、沙）。")}
{q("季昭華","試述馬疝痛手術適應症診斷要點。","適應症：腸捻轉、套疊、絞扼、變位、堵塞，內科無法改善者，不明原因可試驗性開腹。診斷：疼痛程度與持續（> 36 小時、越來越痛、止痛無效、突然消失）、腸音、直腸檢查、經鼻胃管、腹腔穿刺；評估能否承受手術：心跳、黏膜、CRT、脫水、肢端溫度、血液生化。")}
{q("季昭華","試圖示說明從馬盲腸開始至直腸的結腸分布走向。","盲腸 → 右腹側結腸 → 胸骨曲 → 左腹側結腸 → 骨盤曲 → 左背側結腸 → 橫膈曲 → 右背側結腸 → 小結腸 → 直腸。")}
{q("季昭華","試述馬齒科手術適應症狀及診斷要點。","採食咀嚼困難；咀嚼音低、因痛中斷、頭偏；食塊掉落；口臭；顎下淋巴結腫痛；下顎第三前臼齒與第一後臼齒最易；齒槽骨膜炎、齒裂、蛀牙用 X 光。")}
{q("季昭華","試圖示馬圓鋸術前頭洞、大顎洞、小顎洞及甲介洞之圓鋸部位。","前頭洞：正中線與外眼角連線交點左右 2 cm；大顎洞：內外眼角長方形的對角線分出的、靠近眼角的三角形中間；小顎洞：對面三角形中間；甲介洞：對角線交點與前頭洞連線中點。")}
{q("許凱程","（2025）Paravertebral anesthesia：blockade of ___, ___ and ___；distal injections parallel to the tips of ___, ___ and ___.","T13、L1、L2；L1、L2、L4。")}
{q("許凱程","The hernial sac may contain ___ (enterocele), ___ (most commonly), and ___.","intestines、abomasum、omentum。")}
{q("許凱程","THREE sites of umbilical infection：A ___ (omphalophlebitis)、B ___ (omphaloarteritis)、C ___ (urachitis)。","umbilical vein、umbilical artery、urachus。")}
{q("許凱程","The most important THREE factors of umbilical infection are ___, ___, and ___. Furthermore, ___ occurs in a minority of neonatal calves, usually in the first week.","inadequate hygiene、not disinfecting the umbilicus after birth、passive immunity transfer failure；meningitis。")}
{q("許凱程","Surgical correction (tenotomy) may be attempted, including ___ tendon, ___ tendon, and ___ ligament.","superficial flexor、deep flexor、suspensory（interosseous muscle）。")}
{q("許凱程","Cow with moderate anemia (___% PCV)… Routine transfusion totals ___ L… transfusion reactions (such as ___).","10–15；4–6；respiratory distress、edematous swellings、tachycardia、hiccupping、thrashing、sweating。")}
{q("許凱程","Peterson nerve block：bounded by the ___ (Z) ventrally, the ___ (S) rostrally, and the ___ (C) of the mandible caudally.","zygomatic arch、supraorbital process、coronoid process。")}
{q("許凱程","（2015／2020）Peterson：The ___ nerve, ___ nerve, ophthalmic and maxillary branches of the ___ nerve and ___ nerve except for the optic nerve…","oculomotor、trochlear、trigeminal、abducens（順序可互換）。")}'''
S.append(sec(8, "practice", "考古題練習（照原題，先寫再核對）", pr))

body = "<main class=\"pagebody\">" + "".join(S) + '<footer class="note-footer">本頁為個人整理的考古題，答案非官方，僅供學習與複習使用。</footer>\n</main></div>'
toc = f'''<div class="pagewrap"><nav class="toc">
<div class="section-label">總覽</div>
<a class="active" onclick="showSection('overview')" id="nav-overview"><span class="nav-icon">1</span> 年份 × 老師</a>
<div class="section-label" style="margin-top:8px;">各老師</div>
<a onclick="showSection('ji')" id="nav-ji"><span class="nav-icon">2</span> 季昭華（馬）</a>
<a onclick="showSection('xu')" id="nav-xu"><span class="nav-icon">3</span> 許凱程（填空）</a>
<a onclick="showSection('yu')" id="nav-yu"><span class="nav-icon">4</span> 余品奐（泌尿結石、豬）</a>
<a onclick="showSection('old')" id="nav-old"><span class="nav-icon">5</span> 舊制題</a>
<div class="section-label" style="margin-top:8px;">整合</div>
<a onclick="showSection('freq')" id="nav-freq"><span class="nav-icon">6</span> 跨年高頻</a>
<a onclick="showSection('caveat')" id="nav-caveat"><span class="nav-icon">7</span> 不一致處</a>
<a onclick="showSection('practice')" id="nav-practice"><span class="nav-icon">8</span> 考古題練習</a>
<div class="section-label" style="margin-top:8px;">練習</div>
<a href="{QZ}" id="nav-quiz-link"><span class="nav-icon">📝</span> 期末考古自我測驗</a>
</nav>'''
head = f'''<section class="pagehead"><div class="pagehead__inner">
<div class="breadcrumb"><a href="../../index.html">網頁筆記首頁</a><span class="sep">›</span><a href="index.html">大動物外科手術及實習</a><span class="sep">›</span><span class="current">期末考古</span></div>
<div class="page-head"><h1 class="page-title">期末考古（依老師分類）</h1><p class="page-subtitle">季昭華（馬：疝痛、結腸走向、齒科、圓鋸術）、許凱程（英文填空）、余品奐（泌尿道結石手術、豬麻醉）的大外期末考古：2015、2020、2022、2025 與年份不明的舊題，各年題目、答案要點、高頻考點</p></div>
<div class="meta-bar"><div class="meta-item"><div class="meta-label">科目</div><div class="meta-value">大動物外科手術及實習（大四上・期末範圍）</div></div>
<div class="meta-item"><div class="meta-label">資料來源</div><div class="meta-value">學長姐提供的考古（2025、2022 原卷照片，2015／2020 投影片與答案，舊制與整理版）；答案對照本站筆記與 B06 共筆（2020 季昭華 12/16、12/30，余品奐 11/25、12/23）</div></div>
<div class="meta-item"><div class="meta-label">自我測驗</div><div class="meta-value"><a href="{QZ}">做題 →</a></div></div>
<div class="meta-item"><div class="meta-label">整理狀態</div><div class="meta-value">答案非官方；2025 余品奐選擇題為推定答案（2026-12-22）</div></div></div></div></section>
'''
a = tpl.index('<section class="pagehead">'); b = tpl.index('</main></div>') + len('</main></div>')
out = tpl[:a] + head + toc + body + tpl[b:]
out = out.replace("<title>期中考古（大動物外科手術及實習） - yc._vetalk</title>", "<title>期末考古（大動物外科手術及實習） - yc._vetalk</title>")
open(D + "期末考古.html", "w", encoding="utf-8").write(out)
print("ok", len(out))
