/* ══════════════════════════════════════════════════════
   上群動物醫院 — 跨科別／跨主題搜尋索引
   每新增/修改一份主題筆記，務必在此補上對應分節的搜尋條目。
   欄位說明：
     subject     科別名稱（例如「內科」「麻醉」）
     week        本站不分週次，固定填 null
     weekTitle   主題標題（例如「休克的初步處置」）
     url         相對於本檔案（網站根目錄）的頁面路徑
     section     頁面內對應的 section id（不含 "section-" 前綴）
     sectionName 該分節在側欄顯示的名稱
     keywords    額外關鍵字（空白分隔），提高搜尋命中率
     snippet     內容摘要，會顯示在搜尋結果中
   ══════════════════════════════════════════════════════ */

const SEARCH_INDEX = [
  // 範例（新增主題頁時比照此格式補上，完成後可刪除此範例）：
  // {
  //   subject: "內科",
  //   week: null,
  //   weekTitle: "急性腎損傷（AKI）",
  //   url: "內科/急性腎損傷.html",
  //   section: "overview",
  //   sectionName: "總覽",
  //   keywords: "AKI 腎功能 BUN creatinine SDMA",
  //   snippet: "急性腎損傷的分期、常見病因與初步處置原則..."
  // },

  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "overview",
    sectionName: "SUB 系統總覽",
    keywords: "SUB subcutaneous ureteral bypass 輸尿管阻塞 腎造廔 膀胱造廔 Y-connector X-connector SwirlPort Berent Weisse",
    snippet: "SUB 是治療貓（少數犬）輸尿管阻塞的介入性裝置，利用腎造廔導管、膀胱造廔導管與皮下注射座建立人工輸尿管..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "prep",
    sectionName: "適應症與器材準備",
    keywords: "SUB3-2001K SUB3-2002K SUB3-3001K 套組 locking loop catheter 適應症 結石 狹窄 腫瘤",
    snippet: "功能性輸尿管阻塞（結石、狹窄、腫瘤）不論位置大小數量皆可考慮 SUB；套組型號依貓／小型犬／大型犬／雙側選擇..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "procedure",
    sectionName: "手術步驟",
    keywords: "Seldinger technique 腎造廔導管 膀胱造廔導管 Y-connector 鎖繩 pigtail 剖腹 螢光透視 guidewire",
    snippet: "改良式 Seldinger 技術放置腎造廔導管：18G留置針穿刺腎盂、導絲、6.5F導管沿導絲推進形成pigtail、Dacron環固定..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "flushing",
    sectionName: "術後沖洗與照護",
    keywords: "SUB flush kit t-EDTA T-FloLoc Huber needle 沖洗 超音波導引 腎盂過度擴張",
    snippet: "術後出院前、1週、1個月、之後每3個月沖洗一次；超音波導引下以0.25-0.5mL脈衝注入生理食鹽水與t-EDTA，監測腎盂避免過度擴張..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "complications",
    sectionName: "併發症與預後",
    keywords: "kinking leakage 血塊阻塞 mineralization 礦化 TPA 存活率 creatinine",
    snippet: "SUB 3.0 扭結率降至0%；出院存活率>93%；裝置內血塊約8%可用TPA溶解；常規t-EDTA沖洗使礦化率24.5%降至12.7%、慢性UTI由8%降至0%..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "皮下輸尿管繞道系統（SUB）",
    url: "外科/SUB皮下輸尿管繞道系統.html",
    section: "evidence",
    sectionName: "文獻補充與參考資料",
    keywords: "SUB 沖洗時程 flushing schedule 術後照護 抗生素 marbofloxacin t-EDTA Berent 2025 Kulendra Vrijsen 獨立研究 SOP 尿培養 存活率",
    snippet: "各來源共識：出院前、約1個月、之後每3個月（原廠另有1週）；Berent 2025建議2年後每6個月；獨立研究重大併發症48%、感染26%；t-EDTA預防2%與治療4%濃度不同..."
  },

  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "overview",
    sectionName: "總覽與病理機轉",
    keywords: "diabetes mellitus 糖尿病 fructosamine HbA1c 壓力性高血糖 HST 肢端肥大症 iCatCare AAHA",
    snippet: "貓糖尿病沒有單一最好的治療方式；第二型糖尿病佔75-80%，肢端肥大症(HST)相關佔20-25%..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "choice",
    sectionName: "胰島素 vs SGLT2 抑制劑",
    keywords: "治療選擇 禁忌症 DKA eDKA 篩檢 BCS",
    snippet: "厭食嗜睡脫水先當DKA/eDKA處理；SGLT2抑制劑適合臨床穩定沒有禁忌症的貓..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "sglt2",
    sectionName: "SGLT2 抑制劑治療",
    keywords: "SGLT2 inhibitor Bexacat bexagliflozin Senvelgo velagliflozin 機轉 eDKA 正常血糖酮酸血症 近端小管 BHB 監測排程 腹瀉 嘔吐補藥",
    snippet: "只適用於未用過胰島素的新診斷貓；BHB>3.6mmol/L不應起始；Table6.1監測排程第2-3/7/14/30天與每3個月；eDKA發生率5-7%..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "insulin",
    sectionName: "胰島素治療",
    keywords: "insulin glargine U300 PZI ProZinc Vetsulin lente degludec 基礎胰島素 血糖目標 滴定 CGM",
    snippet: "胰島素配方沒有哪一種更優越；Glargine U100/PZI起始1U/cat q12h；Degludec與Glargine U300屬基礎（peakless）胰島素..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "monitor",
    sectionName: "居家與院內監測",
    keywords: "CGM FreeStyle Libre 血糖曲線 DCS diabetic clinical score 尿糖",
    snippet: "不再建議常規院內血糖曲線；CGM FreeStyle Libre可配戴14天，低血糖範圍準確度較低需謹慎判讀..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "special",
    sectionName: "特殊情境與併發症",
    keywords: "HST 肢端肥大症 IGF-1 hypophysectomy hypercortisolism Cushing 胰臟炎 DKA eDKA 葡萄糖輸液 低血糖 難以regulate 第二線診斷",
    snippet: "每3-5隻糖尿病貓就有1隻是HST；DKA輸液6-12hr矯正、鉀>3.0-3.5才給胰島素；難以regulate常見肥胖/牙科疾病/蹠行姿勢..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓糖尿病照護指南",
    url: "內科/貓糖尿病照護指南.html",
    section: "diet",
    sectionName: "飲食與緩解",
    keywords: "低碳水飲食 remission 緩解 體重管理 BCS DKA病史",
    snippet: "低碳水化合物飲食與較高緩解率相關；早期有效減重與緩解機率增加15倍相關；約25%於2-3個月內緩解、多數6個月內達成..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "overview",
    sectionName: "總覽與腎臟功能",
    keywords: "CKD chronic kidney disease 慢性腎病 iCatCare 2026 腎元 nephron",
    snippet: "CKD好發於7歲以上貓；腎臟代償能力強，喪失部分功能仍可能沒有明顯症狀..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "staging",
    sectionName: "IRIS 分期與分亞期",
    keywords: "IRIS staging creatinine SDMA UP/C 蛋白尿 proteinuria 血壓 hypertension substaging",
    snippet: "IRIS分期依creatinine/SDMA分1-4期，再依蛋白尿UP/C與血壓分亞期；貓Stage2 creatinine 1.6-2.8mg/dL..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "treatment",
    sectionName: "依分期治療原則",
    keywords: "腎臟處方飲食 治療原則 stage 磷結合劑 FGF23 維持輸液 IRIS 2023",
    snippet: "IRIS 2023治療建議：每期共通5步驟、依分期疊加重點、血磷目標隨分期放寬(1.5→1.6→1.9 mmol/L)、維持輸液配方..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "complications",
    sectionName: "常見併發症處置",
    keywords: "amlodipine telmisartan benazepril maropitant darbepoetin molidustat mirtazapine ondansetron omeprazole capromorelin cisapride PEG3350 psyllium 高血壓 蛋白尿 低血鉀 便秘 代謝性酸中毒 貧血 眼內出血",
    snippet: "高血壓目標理想<140、至少<160 mmHg；telmisartan治療蛋白尿1mg/kg與治療高血壓2mg/kg劑量不同；便秘用PEG3350／cisapride；貧血用darbepoetin或molidustat..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "comorbidities",
    sectionName: "常見共病與麻醉考量",
    keywords: "甲狀腺機能亢進 hyperthyroidism thiamazole NSAID DJD 慢性疼痛 gabapentin 糖尿病 SGLT2 麻醉 anesthesia MAP",
    snippet: "CKD併發甲亢比例15-51%，不應為保護腎臟而少治療甲亢；穩定期CKD才能謹慎使用NSAID；麻醉時調整輸液速率與腎排除藥物劑量..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "homecare",
    sectionName: "飲食與居家照護",
    keywords: "腎臟處方飲食 五大支柱 five pillars 皮下輸液 subcutaneous fluids 居家採尿",
    snippet: "腎臟處方飲食需漸進轉換1-2週；五大支柱居家環境調整；皮下輸液每1-3天一次..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "貓慢性腎病（CKD）照護指南",
    url: "內科/貓慢性腎病CKD照護指南.html",
    section: "monitoring",
    sectionName: "監測與預後",
    keywords: "回診頻率 monitoring prognosis 存活期 心腎症候群 cardiorenal syndrome BCS MCS",
    snippet: "診斷初期每2-4週回診，穩定後每3-6個月；病程穩定貓中位存活期894天，持續惡化者僅287天..."
  },

  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "chop",
    sectionName: "淋巴瘤化療：CHOP-19 方案",
    keywords: "CHOP UW-Madison lymphoma 淋巴瘤 vincristine cyclophosphamide doxorubicin prednisone furosemide 週次劑量",
    snippet: "UW-Madison CHOP-19方案每週用藥：vincristine 0.5-0.7mg/m² IV、cyclophosphamide 250mg/m² PO搭配furosemide 1mg/kg、doxorubicin 30mg/m² IV..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "mdr1",
    sectionName: "MDR1 基因型與毒性放大",
    keywords: "MDR1 ABCB1 P-glycoprotein P-gp Collie 柯利犬 Australian Shepherd 澳洲牧羊犬 牧羊犬 基因檢測 vincristine doxorubicin loperamide 中樞神經毒性",
    snippet: "Collie帶因率約70%、Australian Shepherd約50%；帶ABCB1突變犬vincristine標準劇量下嗜中性球低下75% vs野生型11.5%(P=.0005)；doxorubicin腸道暴露量增加約174%..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "doxorubicin",
    sectionName: "Doxorubicin：劑量、給藥與心臟毒性",
    keywords: "doxorubicin 心臟毒性 cardiotoxicity Boxer 外滲 extravasation dexrazoxane EF ejection fraction vesicant 小型犬劑量",
    snippet: "doxorubicin ≥15kg用30mg/m²、<15kg改1mg/kg；Boxer犬心臟毒性15.4% vs其他品種3.0%；外滲3-6小時內給dexrazoxane解毒..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "carboplatin",
    sectionName: "腺癌化療實證：AGASACA 與腸道腺癌",
    keywords: "carboplatin AGASACA 肛門腺腺癌 anal sac adenocarcinoma Wouda 輔助化療 存活期 腸道腺癌 intestinal adenocarcinoma 5-FU 5-fluorouracil gemcitabine",
    snippet: "Wouda 2016研究n=74：手術+carboplatin組723天 vs單純手術581天存活期,P=.174無統計顯著差異；腸道腺癌目前無良好對照試驗支持任何化療方案，單純手術中位存活期僅2-4個月..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "grading",
    sectionName: "不良反應分級與處置流程",
    keywords: "VCOG-CTCAE 分級 grading 嗜中性球低下 neutropenia ANC 血小板低下 thrombocytopenia 嘔吐 腹瀉 vomiting diarrhea 劑量調整",
    snippet: "VCOG-CTCAE Grade1-5通用分級；嗜中性球ANC<500為Grade4；CHOP-19依ANC門檻決定照常給藥/暫緩/住院給抗生素..."
  },
  {
    subject: "內科",
    week: null,
    weekTitle: "犬化療照護與副作用管理指南",
    url: "內科/犬化療照護與副作用管理指南.html",
    section: "supportive",
    sectionName: "支持性照護",
    keywords: "maropitant 止吐 禁食 fasting G-CSF 嗜中性球 出血性膀胱炎 hemorrhagic cystitis furosemide vincristine 便秘 腹瀉 diarrhea CID smectite 蒙脫石 crofelemer Canalevia metronidazole loperamide Imodium 禁忌 MDR1",
    snippet: "禁食24小時降低doxorubicin延遲性嘔吐67%→10%；smectite 0.5g/kg PO縮短CID緩解時間19.5小時vs對照53小時；crofelemer為FDA核准CID專用藥；loperamide因MDR1風險不建議作常規止瀉選擇..."
  },

  {
    subject: "研討會",
    week: null,
    weekTitle: "犬淋巴瘤照護與診斷新趨勢",
    url: "研討會/犬淋巴瘤照護與診斷新趨勢.html",
    section: "diagnostics",
    sectionName: "診斷工具比較",
    keywords: "FNA biopsy IHC ICC PARR flow cytometry 免疫分型 淋巴瘤診斷",
    snippet: "FNA為第一線診斷；PARR特異度89-94%判讀10-14天；流式細胞儀特異度95-100%判讀3-5天..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬淋巴瘤照護與診斷新趨勢",
    url: "研討會/犬淋巴瘤照護與診斷新趨勢.html",
    section: "staging",
    sectionName: "分期與分亞期",
    keywords: "lymphoma staging substage stage migration 分期偏移 犬淋巴瘤五期",
    snippet: "Stage1單一淋巴結至Stage5骨髓/眼/CNS/肺/皮膚；substage a/b預後差異顯著；分期偏移現象..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬淋巴瘤照護與診斷新趨勢",
    url: "研討會/犬淋巴瘤照護與診斷新趨勢.html",
    section: "treatment",
    sectionName: "治療選擇比較",
    keywords: "CHOP Tanovea rabacfosadine Laverdia verdinexor prednisone 緩和治療 化療 生活品質",
    snippet: "CHOP多藥方案MST B細胞14個月/T細胞6-7個月；Laverdia口服每週兩次；化療多數不影響生活品質..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬淋巴瘤照護與診斷新趨勢",
    url: "研討會/犬淋巴瘤照護與診斷新趨勢.html",
    section: "liquidbiopsy",
    sectionName: "液態切片新工具",
    keywords: "IDEXX Cancer Dx 液態切片 liquid biopsy SEARCHER Nascimento 篩檢 陽性預測值",
    snippet: "特異度98.9%敏感度79.3%；SEARCHER篩檢研究中陽性後確診率僅約5/17；緩解後轉陰、復發時轉陽相關性..."
  },

  {
    subject: "外科",
    week: null,
    weekTitle: "貓口腔與牙科照護指南",
    url: "外科/貓口腔與牙科照護指南.html",
    section: "periodontal",
    sectionName: "牙周病與分期系統",
    keywords: "periodontal disease PD0 PD1 PD2 PD3 PD4 牙周病分期 附著喪失 attachment loss 牙菌斑指數 牙結石指數 牙齦指數 根分岔 furcation 動搖度",
    snippet: "牙周病須逐牙評估分期，PD2<25%附著喪失、PD3為25-50%、PD4>50%；完整評估含六點探診、根分岔與動搖度..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "貓口腔與牙科照護指南",
    url: "外科/貓口腔與牙科照護指南.html",
    section: "otherdisease",
    sectionName: "其他常見口腔疾病",
    keywords: "FCGS 貓慢性齒齦口腔炎 齒根吸收 tooth resorption TR Type1 Type2 Type3 咬合不正 malocclusion MAL 口腔腫瘤 SCC 鱗狀細胞癌 MRONJ FOPS 口面部疼痛",
    snippet: "FCGS共識為及早手術，全口或後段拔牙；TR無法預防、依型態拔除或截冠術，確診後建議每年複查；口腔病灶68%為惡性..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "貓口腔與牙科照護指南",
    url: "外科/貓口腔與牙科照護指南.html",
    section: "anesthesia",
    sectionName: "麻醉前用藥與麻醉照護",
    keywords: "ACEI ARB benazepril telmisartan amlodipine 胰島素 insulin 麻醉前用藥 停藥 continue discontinue 輸液 fluid rate IRIS 區域神經阻斷 nerve block",
    snippet: "ACEI/ARB術前至少24小時停用，amlodipine例外要繼續；胰島素依血糖給全劑量/半劑量/不給；IRIS≥Stage3輸液3-5mL/kg/h..."
  },
  {
    subject: "外科",
    week: null,
    weekTitle: "貓口腔與牙科照護指南",
    url: "外科/貓口腔與牙科照護指南.html",
    section: "postop",
    sectionName: "術後止痛、營養與抗生素原則",
    keywords: "抗生素 antibiotics 牙周病 拔牙 antimicrobial stewardship Feline Grimace Scale 止痛 食道造口管 esophagostomy tube",
    snippet: "常規牙周治療與拔牙術後多不需抗生素，僅免疫抑制或高感染風險考慮；多模式止痛3-7天，以Feline Grimace Scale追蹤..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "overview",
    sectionName: "貓眼的三個臨床陷阱",
    keywords: "貓 狗 差異 鑑別 FHV-1 FDIM 視網膜剝離 高血壓 Kobayashi FASAVA 2026",
    snippet: "持續性角膜炎狗找局部原因、貓先想FHV-1；虹膜變黑貓進展預後差；視網膜剝離貓先想高血壓..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "fhv",
    sectionName: "角膜結膜炎與 FHV-1",
    keywords: "貓疱疹病毒 FHV-1 樹枝狀潰瘍 dendritic 角膜黑色壞死 sequestrum 嗜酸性角膜炎 短頭 披衣菌 內翻",
    snippet: "沒有樹枝狀潰瘍不能排除FHV-1；短頭貓潰瘍OR 3.0、黑色壞死OR 9.0；需排除披衣菌、內翻、淚膜異常..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "fhv-tx",
    sectionName: "FHV-1 治療與復發",
    keywords: "famciclovir 90 mg/kg idoxuridine IDU 玻尿酸 益生菌 SF68 L-lysine 干擾素 潛伏 三叉神經節 PACK-CXL",
    snippet: "famciclovir 90 mg/kg PO q12h；IDU 每日6次；玻尿酸與益生菌為講者首選；病毒潛伏、緩解後不減量..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "cases-ocular",
    sectionName: "眼表病例：Lyli 與 Neko",
    keywords: "Lyli Neko 淋巴瘤 化療 類固醇 NSAID 眼藥 防腐劑 第三眼瞼糜爛 免疫抑制",
    snippet: "FHV-1合併免疫抑制與不當消炎眼藥導致惡化；免疫支持是關鍵..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "fdim",
    sectionName: "瀰漫性虹膜黑色素瘤 FDIM",
    keywords: "FDIM 虹膜黑色素瘤 melanosis 轉移 19-63% Kayes 摘除時機 Gregorio Moco 青光眼",
    snippet: "FDIM轉移率19-63%；基質侵犯定義惡性；晚期存活顯著較短；摘除時機的新資料僅為假說..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "fdim-dx",
    sectionName: "FDIM 診斷與雷射",
    keywords: "虹膜切片 iris biopsy AS-OCT 前眼節OCT PN比值 二極體雷射 diode laser Fuchs Popo Featherstone Beetz",
    snippet: "切片陽性支持摘除、陰性不能安心等；OCT輔助不確診；雷射1年存活96%，術後青光眼5%..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "rd",
    sectionName: "視網膜剝離鑑別",
    keywords: "視網膜剝離 retinal detachment 滲出性 孔源性 FIP 弓形蟲 隱球菌 淋巴瘤 GS-441524 急性失明 量血壓",
    snippet: "貓以滲出性剝離為主；老貓急性雙側失明先量血壓；年輕貓想FIP、流浪貓想弓形蟲隱球菌、老貓排除淋巴瘤..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "貓眼的獨特性：眼表、虹膜與眼底疾病",
    url: "研討會/貓眼的獨特性-眼表虹膜與眼底.html",
    section: "htn",
    sectionName: "高血壓脈絡視網膜病變",
    keywords: "高血壓 hypertension amlodipine 0.625 mg ACVIM 2018 TOD 脈絡膜 CKD 甲狀腺機能亢進 benazepril telmisartan Young 2019",
    snippet: "視網膜剝離即TOD不必等重複測量；amlodipine 0.625 mg/cat q24h起始；失明貓57.6%恢復視力..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "abstract",
    sectionName: "重點摘要",
    keywords: "Manbok Jeong 角膜顏色 corneal color 臨床速覽 ROCK 抑制劑 SCCED 潰瘍分型 FASAVA 2026",
    snippet: "藍=水腫、紅=血管、白=疤痕或沉積、黑=色素、黃=膿瘍、黃白=細胞浸潤；SCCED螢光陽性但不痛不要重做..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "exam",
    sectionName: "角膜檢查的基本流程",
    keywords: "STT Purkinje 影像 前房閃輝 aqueous flare 睫狀充血 hypopyon hyphema dyscoria 後照法 retro-illumination 螢光染色 cobalt blue blue-free 細胞學 第三眼瞼",
    snippet: "遠距→STT→近距多角度看Purkinje影像與閃輝→細胞學→眼壓→散瞳後照法→螢光染色..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "colors",
    sectionName: "角膜顏色解碼總表",
    keywords: "角膜 顏色 解碼 水腫 血管新生 疤痕 沉積 色素 melanosis 膿瘍 細胞浸潤",
    snippet: "講者分類：藍、紅、白、黑、黃、黃白，各對應病理、原因與先做的檢查..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "blue",
    sectionName: "藍：角膜水腫",
    keywords: "角膜水腫 corneal edema 內皮失養 endothelial dystrophy 內皮退化 5% NaCl Muro 128 ROCK ripasudil netarsudil TKP thermokeratoplasty keratoleptynsis 貓急性角膜水腫 hydrops 大泡 bullae",
    snippet: "先排除青光眼、葡萄膜炎、水晶體脫位、潰瘍；內皮病變用5% NaCl、ROCK抑制劑，嚴重時TKP..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "red",
    sectionName: "紅：血管新生與出血",
    keywords: "血管新生 neovascularization 淺層 深層 角膜內出血 pannus 血管翳 red-free filter Optimmune cyclosporine",
    snippet: "血管是對角膜傷害或發炎的非特異反應；淺層與深層血管、角膜內出血、血管翳..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "black",
    sectionName: "黑：色素沉著與黑色壞死",
    keywords: "色素沉著 pigmentation 色素性角膜炎 兔眼 lagophthalmos 內翻 雙排睫 倒睫 異位睫毛 sequestrum 黑色壞死 FHV-1 trifluridine doxycycline OCT 角膜切除",
    snippet: "黑色是慢性刺激的結果：找保護不足與刺激過多；貓的黑色斑塊想角膜黑色壞死..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "white",
    sectionName: "白：疤痕與異常沉積",
    keywords: "角膜纖維化 疤痕 脂質 礦物質 沉積 角膜失養 角膜退化 lipid keratopathy ICK 感染性結晶角膜病變 keratectomy",
    snippet: "白色＝疤痕或脂質／礦物質沉積；有發炎疼痛要想ICK這類感染..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "yellow",
    sectionName: "黃：膿瘍與包涵囊腫",
    keywords: "基質膿瘍 stromal abscess 上皮包涵囊腫 epithelial inclusion cyst OCT 淺層角膜切除 西施犬",
    snippet: "黃色＝基質膿瘍、上皮包涵囊腫；OCT看深度、淺層角膜切除..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "ulcer",
    sectionName: "黃灰：角膜潰瘍",
    keywords: "角膜潰瘍 SCCED 融解性潰瘍 melting descemetocele 後彈力層膨出 穿孔 細胞學 cefazolin ofloxacin tobramycin moxifloxacin chloramphenicol 血清 grid keratotomy diamond burr 隱形眼鏡 tarsorrhaphy 第三眼瞼瓣 結膜瓣 角膜結膜轉位",
    snippet: "先分型；依細胞學選抗生素；SCCED清創＋格狀切開，螢光陽性但不痛不要重做..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "犬貓角膜顏色：診斷與治療",
    url: "研討會/犬貓角膜顏色診斷與治療.html",
    section: "decision",
    sectionName: "內科或手術",
    keywords: "內科 手術 轉診 TKP 結膜瓣 角膜切除",
    snippet: "各顏色與潰瘍類型的先做檢查、內科處理與手術選項對照..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "cataract",
    sectionName: "白內障基礎與併發症",
    keywords: "柴犬 Shiba Inu 白內障 cataract LIU 水晶體誘發葡萄膜炎 phacolytic phacoclastic 水晶體脫位 糖尿病 分期",
    snippet: "柴犬白內障手術年齡中位2.1歲；LIU未成熟也可能發生；併發症造成疼痛..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "cataract-shiba",
    sectionName: "柴犬白內障：資料與篩檢",
    keywords: "柴犬 手術年齡 2.1歲 8.4歲 phaco 後照法 retroillumination 87.7% 視力保留 轉診",
    snippet: "柴犬 vs 其他品種手術年齡與術後視力；後照法篩檢與轉診前檢查..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "pacg",
    sectionName: "PACG：認識與診斷",
    keywords: "原發性隅角閉鎖青光眼 PACG 柴犬 隅角鏡 gonioscopy 眼壓 Kato 2006 80.6%",
    snippet: "柴犬占日本青光眼33%；隅角鏡是風險分級不是診斷；瞇眼當天量眼壓..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "pacg-tx",
    sectionName: "PACG：治療、病例與預防",
    keywords: "latanoprost 前列腺素 CAI timolol mannitol Ahmed valve AGV 72小時 對側眼預防 SRBD1 SIX6",
    snippet: "72小時內就診86.7%有視力；Ahmed閥12個月視力69.2% vs 藥物7.7%；對側眼預防..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "endo",
    sectionName: "角膜內皮疾病與內皮炎",
    keywords: "角膜內皮炎 endotheliitis PCED 柴犬 地圖狀內皮混濁 局部類固醇 ripasudil 鏡面顯微鏡 CAV-1 藍眼",
    snippet: "柴犬角膜內皮炎對類固醇有反應但會復發；緩解不等於內皮恢復..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "柴犬的眼睛：白內障、青光眼與角膜內皮炎",
    url: "研討會/柴犬眼科-白內障青光眼與角膜內皮炎.html",
    section: "endo-case",
    sectionName: "病例 3：35 個月追蹤",
    keywords: "內皮炎 病例 betamethasone ripasudil 內皮細胞密度 cells/mm2 鏡面顯微鏡",
    snippet: "病例3：右眼細胞密度1511→595，加ripasudil後35個月緩解維持..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "鸚鵡醫學：幼雛、老年與腫瘤",
    url: "研討會/鸚鵡醫學-幼雛老年與腫瘤.html",
    section: "juvenile",
    sectionName: "幼雛與青年鸚鵡",
    keywords: "鸚鵡 幼雛 嗉囊停滯 crop stasis 酸嗉囊 禽波納病毒 ABV PDD PBFD 喙羽病 多瘤病毒 APV 念珠菌 嗉囊燒傷 代謝性骨病",
    snippet: "幼雛嗉囊排空延遲是紅旗；先查飼養管理；每天秤重；嗉囊與糞便細胞學最快..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "鸚鵡醫學：幼雛、老年與腫瘤",
    url: "研討會/鸚鵡醫學-幼雛老年與腫瘤.html",
    section: "geriatric",
    sectionName: "老年鸚鵡",
    keywords: "老年鸚鵡 骨關節炎 動脈粥樣硬化 腎病 痛風 白內障 麻醉 meloxicam pimobendan",
    snippet: "老年鸚鵡多系統評估；鳥的疼痛隱晦；環境調整就是治療；麻醉前先給氧..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "鸚鵡醫學：幼雛、老年與腫瘤",
    url: "研討會/鸚鵡醫學-幼雛老年與腫瘤.html",
    section: "oncology",
    sectionName: "鳥類腫瘤",
    keywords: "鳥類腫瘤 鱗狀細胞癌 SCC 淋巴瘤 垂體腺瘤 黃瘤 脂肪瘤 化療 carboplatin 光動力 PDT 細胞學",
    snippet: "鳥類腫瘤沒有標準治療；細胞學與組織病理一致率72.8%；惡性87.5%、良性55.6%..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "鸚鵡醫學：幼雛、老年與腫瘤",
    url: "研討會/鸚鵡醫學-幼雛老年與腫瘤.html",
    section: "other",
    sectionName: "爬蟲與小型哺乳類腫瘤",
    keywords: "兔 子宮腺癌 天竺鼠 脂肪瘤 雪貂 腎上腺 胰島素瘤 蛇 軟組織肉瘤 爬蟲腫瘤",
    snippet: "未結紮母兔子宮腺癌5歲前可達80%；雪貂腎上腺腫瘤內科治療無病期較長..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "異寵超音波：從入門到進階",
    url: "研討會/異寵超音波-從入門到進階.html",
    section: "overview",
    sectionName: "設備、保定與檢查路徑",
    keywords: "異寵 超音波 探頭 5-11 MHz 線性 24 MHz 保定 isoflurane 檢查路徑 蛇 心臟",
    snippet: "鳥麻醉下檢查；呼吸窘迫不麻醉；蛇從心臟往尾側，其他從肝與膽囊開始..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "異寵超音波：從入門到進階",
    url: "研討會/異寵超音波-從入門到進階.html",
    section: "bird",
    sectionName: "鳥類超音波",
    keywords: "鳥 超音波 氣囊 air sac 聲窗 劍突 腹水 卵阻塞 心血管 動脈粥樣硬化 心衰竭",
    snippet: "氣囊反射超音波；4個聲窗；腹水是最佳對比；心衰竭是老鳥主因..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "異寵超音波：從入門到進階",
    url: "研討會/異寵超音波-從入門到進階.html",
    section: "reptile",
    sectionName: "爬蟲超音波",
    keywords: "爬蟲 超音波 蛻皮 ecdysis 卵泡停滯 卵阻塞 egg binding 異物 肛囊",
    snippet: "蛻皮前後不能掃；生殖道最重要；可區分卵阻塞與卵泡停滯..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "異寵超音波：從入門到進階",
    url: "研討會/異寵超音波-從入門到進階.html",
    section: "mammal",
    sectionName: "小型哺乳類超音波",
    keywords: "天竺鼠 兔 雪貂 卵巢囊腫 腸氣 結石 懷孕 腎上腺",
    snippet: "小型哺乳類像狗貓，限制為腸氣；生殖道為首選；雪貂腎上腺腫瘤..."
  },
  {
    subject: "FASAVA 2026",
    week: null,
    weekTitle: "FASAVA 2026 三天課表",
    url: "FASAVA2026/index.html",
    section: "",
    sectionName: "課表與依科別瀏覽",
    keywords: "FASAVA 2026 課表 program 講者 Gawor Heng Xie Mori Nakashima Ishida Steagall Fatjo Bowen Mills Jeong Kobayashi Jank Morissette Boyd Côté Simpson Baranidharan Hochleithner Stanley Marks",
    snippet: "10/31–11/2 三天課表，可依日期或科別查看講者、講義與筆記..."
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "abstract",
    sectionName: "重點摘要",
    keywords: "骨關節炎 OA 慢性疼痛 Steagall FASAVA 重點",
    snippet: "OA 不是老狗的病；X 光無法告訴你多痛；抗 NGF 單抗與 APBR 安全訊號"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "concept",
    sectionName: "急性與慢性疼痛",
    keywords: "適應性 非適應性 中樞敏感化 wind-up 持續性術後疼痛 PPSP 眼睛疼痛 FCGS 去爪 感覺過敏症候群 配合度 compliance",
    snippet: "慢性疼痛是神經系統的改變；常見原因；多重用藥讓配合度下降"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "assess",
    sectionName: "OA 的三步驟臨床評估",
    keywords: "病史 飼主參與 家中影片 兔跳 bunny hop 理學檢查 X 光 34% 危險因子",
    snippet: "病史與飼主參與、低壓力理學檢查、X 光只能確認不能告訴你多痛"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "scales",
    sectionName: "慢性疼痛量表",
    keywords: "CBPI HCPI LOAD COAST Feline MiPSC FMPI-sf CSOM 量表 篩檢清單 Gober",
    snippet: "慢性量表沒有給藥切點、要同一位飼主填；貓三步驟量表"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "ngf",
    sectionName: "OA 疼痛與 NGF 機轉",
    keywords: "NGF TrkA 神經性發炎 neurogenic inflammation QST 安慰劑 NSAID 不良反應 厭食",
    snippet: "NGF 結合發炎細胞 TrkA，釋放介質與更多 NGF，促進並延續慢性疼痛"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "mab",
    sectionName: "Bedinvetmab 與 frunevetmab",
    keywords: "bedinvetmab frunevetmab Librela Solensia 單株抗體 起效 第 2 劑 每 4 週 SC",
    snippet: "物種專一抗 NGF 單抗，最早 2 週見效，第 2 劑後達最大效果"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "safety",
    sectionName: "安全性與藥物警戒",
    keywords: "藥物警戒 pharmacovigilance VMD FDA APBR 骨重塑 Budsberg 肘 跗 NSAID 併用 RPOA tanezumab Farrell",
    snippet: "9.48 件／萬劑屬罕見；186 隻狗 APBR；不建議與 NSAID 併用；關節腫脹拍 X 光考慮停藥"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛評估與抗 NGF 單株抗體",
    url: "研討會/慢性疼痛評估與抗NGF單株抗體.html",
    section: "quiz",
    sectionName: "練習題",
    keywords: "練習題 情境 Librela carprofen 併用 關節腫脹",
    snippet: "7 題臨床情境問答"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "abstract",
    sectionName: "重點摘要",
    keywords: "慢性疼痛 治療 證據 Steagall 輔助止痛藥",
    snippet: "第一線 NSAID 與抗 NGF 單抗；tramadol 狗無效；gabapentin CKD 貓減量"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "overview",
    sectionName: "課程架構與劑量總表",
    keywords: "劑量 grapiprant paracetamol tramadol gabapentin pregabalin amitriptyline amantadine mg/kg PO",
    snippet: "輔助止痛藥與抗發炎藥的劑量、途徑、物種與證據一覽"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "screen",
    sectionName: "篩檢的新證據",
    keywords: "Wright 2022 篩檢清單 carprofen 年輕狗 Enomoto 39.8% 盛行率",
    snippet: "37.6% 確認 OA；4 歲以下的狗 39.8% 有 X 光 OA 但幾乎沒治療"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "plan",
    sectionName: "治療計畫與止痛試驗",
    keywords: "止痛試驗 analgesic challenge 4-6 週 照顧者負擔 金字塔 嚴重度 安樂死",
    snippet: "止痛試驗 4–6 週是專家共識；依 OA 嚴重度逐層加藥"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "nsaid",
    sectionName: "NSAID",
    keywords: "NSAID 禁忌 厭食 嘔吐 5% 監測 washout 48 小時 robenacoxib meloxicam carprofen CKD",
    snippet: "一種 NSAID 禁忌通常全部禁忌；換藥 washout 約 48 小時；厭食是最早徵兆"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "other",
    sectionName: "其他抗發炎藥與比較試驗",
    keywords: "grapiprant EP4 paracetamol 貓禁忌 bedinvetmab meloxicam Innes COI 不良事件",
    snippet: "Grapiprant 2 mg/kg PO q24h；bedinvetmab 與 meloxicam 一樣有效、不良事件較少"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "tramadol",
    sectionName: "Tramadol",
    keywords: "tramadol O-desmethyltramadol M1 血清素 狗無效 貓 2-5 mg/kg",
    snippet: "狗幾乎不產生活性代謝物；貓 2–5 mg/kg PO q8–12h"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "gaba",
    sectionName: "Gabapentin 與 pregabalin",
    keywords: "gabapentin pregabalin CKD 貓 減量 Quimby 運送焦慮 鎮靜 急性疼痛 麻醉減量",
    snippet: "5–10 mg/kg PO q8–12h；CKD 貓減量；不建議用於急性疼痛"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "nmda",
    sectionName: "Amitriptyline、amantadine 與 ketamine",
    keywords: "amitriptyline amantadine NMDA ketamine 皮下 FIC 骨肉瘤 Lascelles",
    snippet: "Amantadine 3–5 mg/kg PO q24h 有證據；amitriptyline 證據不足；每月皮下 ketamine 沒有證據"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "qa",
    sectionName: "圓桌問答",
    keywords: "保健品 葡萄糖胺 軟骨素 pentosan omega-3 FCGS 齦口炎 CKD 貓 肌少症 監測頻率",
    snippet: "關節保健品證據弱；CKD＋OA 貓首選抗 NGF 單抗；FCGS 先做口腔處置"
  },
  {
    subject: "研討會",
    week: null,
    weekTitle: "慢性疼痛藥物治療：證據整理",
    url: "研討會/慢性疼痛藥物治療-證據整理.html",
    section: "quiz",
    sectionName: "練習題",
    keywords: "練習題 情境 tramadol gabapentin 保健品 meloxicam",
    snippet: "7 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "abstract", sectionName: "重點摘要",
    keywords: "林中惠 呼吸照護 臨床速覽 FASAVA 2026 心肺交互作用 CPAP 支氣管軟化症 肺高壓",
    snippet: "正壓在 CPE 加分、NCPE 不能照抄；HARD、KBr、礦物油、落健知道就能避免；支氣管軟化症中位存活約 2.7 年"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "heartlung", sectionName: "心肺交互作用",
    keywords: "心肺交互作用 heart-lung interaction 跨壁壓 transmural pressure 胸膜腔壓 上呼吸道阻塞 UAO 後負荷 afterload 正壓通氣",
    snippet: "UAO 時胸膜腔 −20 mmHg，左心室跨壁壓 140；正壓 +10 時降到 110"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "cpe", sectionName: "心因性肺水腫與頭罩式 CPAP",
    keywords: "心因性肺水腫 CPE CPAP helmet 頭罩 PEEP FiO2 MMVD 利尿劑 furosemide torsemide HFNC 高流量 JAVMA 2023 停氧",
    snippet: "頭罩 CPAP FiO₂ 40%、PEEP 5–6 cmH₂O：用氧 5.4 vs 14 小時、利尿劑少約四成"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "subtract", sectionName: "減法：支氣管擴張劑與噴霧",
    keywords: "支氣管擴張劑 bronchodilator terbutaline aminophylline theophylline 噴霧 nebulization 生理食鹽水 鈉 sodium 3% saline 7% saline 心衰竭",
    snippet: "β₂ 促效劑與甲基黃嘌呤造成心搏過速；10 mL 生理食鹽水噴霧佔 4 kg 心衰竭犬每日鈉 30%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "ncpe", sectionName: "非心因性肺水腫",
    keywords: "非心因性肺水腫 NCPE ARDS 負壓性肺水腫 神經性肺水腫 再擴張性肺水腫 TRALI U 型曲線 肺血管阻力 PVR",
    snippet: "NCPE 是一堆病；正壓要考慮 U 型曲線；依機轉處理，利尿劑不一定有用"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "harm", sectionName: "容易忽略、可預防的傷害",
    keywords: "HARD 貓心絲蟲 抗體 heartworm 溴化鉀 KBr bromide 貓支氣管炎 礦物油 脂質肺炎 lipid pneumonia NTM 落健 minoxidil 中毒 norepinephrine esmolol ILE",
    snippet: "HARD 要驗抗體、靠預防；貓不用 KBr；礦物油不可口服通便；落健一滴就能讓貓中毒"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "ph", sectionName: "肺心症與第三類肺高壓",
    keywords: "肺心症 cor pulmonale 肺高壓 pulmonary hypertension mPAP 20 25 mmHg ACVIM 2020 分類 第三類 precapillary postcapillary",
    snippet: "肺心症不等於右心衰竭或肺高壓；人醫 mPAP > 20、獸醫仍 ≥ 25 mmHg"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "bm", sectionName: "支氣管軟化症",
    keywords: "支氣管軟化症 bronchomalacia 支氣管鏡 肺高壓 PRIME score 三尖瓣逆流 pTRV TAPSE 肺炎 IAD 類固醇 氣管塌陷 預後 存活 998",
    snippet: "中位存活 998 天、64% 心肺死因；肺高壓 28%→44%；35% 肺炎、44% 首次即死"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "ild", sectionName: "間質性肺病",
    keywords: "間質性肺病 ILD 肺纖維化 IPF 西高地白㹴 NSIP 組織化肺炎 COP 過敏性肺炎 hypersensitivity pneumonitis 馬勃菇 Lycoperdon",
    snippet: "間質型態不等於 ILD；COP 可逆；馬勃菇孢子過敏性肺炎，臨床恢復不等於疾病消失"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "case", sectionName: "病例：半夜反覆咳血的西施犬",
    keywords: "咳血 hemoptysis 西施犬 紅血球增多 PCV 交感 prazosin sildenafil furosemide EIPH 神經性肺水腫",
    snippet: "反覆夜間咳血與暫時性紅血球增多，推測交感失調，prazosin 後 23 個月無復發"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓呼吸照護：氣道、肺臟與心臟的挑戰",
    url: "研討會/犬貓呼吸照護-氣道肺臟與心臟的挑戰.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 情境 CPAP 噴霧 HARD KBr 礦物油 落健 支氣管軟化症 過敏性肺炎",
    snippet: "8 題臨床情境問答"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "abstract", sectionName: "版本速覽與重點摘要",
    keywords: "ICADA 2026 2015 新指南 犬異位性皮膚炎 cAD atopic dermatitis 反應期 維持期 reactive proactive 重點",
    snippet: "2026 年 ICADA 全面重寫：先完全緩解再長期維持；反應期首選類固醇，ciclosporin 只用於維持期"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "changes", sectionName: "2015 → 2026 改了什麼",
    keywords: "2015 2026 改變 比較 急性 慢性 預防復發 作用機轉 MoA 作用廣度 ilunocitinib atinvicitinib lokivetmab 新藥",
    snippet: "三段式（急性／慢性／預防）改成兩階段（反應期／維持期），依機轉與廣度選藥"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "workflow", sectionName: "兩階段治療流程",
    keywords: "Phase 1 Phase 2 反應期 維持期 起效速度 作用廣度 廣譜 窄譜 半廣譜 苔癬化 外耳炎 趾間炎 選藥",
    snippet: "起效速度 × 作用廣度定位圖；依病灶型態選藥表"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "drugs", sectionName: "抗炎止癢藥物",
    keywords: "prednisolone 類固醇 hydrocortisone aceponate HCA oclacitinib Apoquel ilunocitinib Zenrelia atinvicitinib Numelvi lokivetmab Cytopoint ciclosporin Atopica tacrolimus 抗組織胺 hydroxyzine cetirizine 劑量 疫苗",
    snippet: "各藥劑量途徑、適用階段與監測；oclacitinib 減頻反彈、ilunocitinib 疫苗規範、合併用藥原則"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "barrier", sectionName: "皮膚屏障與營養",
    keywords: "洗澡 洗毛精 屏障 保濕 TEWL EFA 必需脂肪酸 omega PEA 處方飼料",
    snippet: "每週洗澡為有用輔助（SOR A）；EFA 安全輕度有效，可減少類固醇／ciclosporin／oclacitinib 用量"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "infection", sectionName: "感染控制與微生物組",
    keywords: "膿皮症 Staphylococcus pseudintermedius Malassezia 馬拉色菌 細胞學 chlorhexidine 外用消毒 pulse 益生菌 microbiome",
    snippet: "外用消毒劑為第一線、避免 pulse 抗菌；外用益生菌可用於輕症"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "allergen", sectionName: "誘發因子與免疫療法",
    keywords: "跳蚤 食物排除試驗 elimination diet 6-10 週 IgE 血清 塵蟎 HDM 儲藏蟎 AIT 減敏 免疫療法 ILIT 淋巴結內 IDT",
    snippet: "全年性 cAD 都要做 6–10 週食物試驗，血清不可測食物過敏；AIT 50–80% 改善、≥1 年評估"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "others", sectionName: "其他與無效療法",
    keywords: "干擾素 interferon mycophenolate masitinib PLN pentoxifylline methotrexate TRPV1 低能量雷射 fluoxetine 無效",
    snippet: "masitinib 有 PLN 風險；低能量雷射與 fluoxetine RCT 無效"
  },
  {
    subject: "內科", week: null, weekTitle: "犬異位性皮膚炎治療指南（ICADA 2026）",
    url: "內科/犬異位性皮膚炎治療指南ICADA2026.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 情境 ciclosporin oclacitinib 反彈 lokivetmab 疫苗 食物 IgE AIT",
    snippet: "8 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "abstract", sectionName: "重點摘要",
    keywords: "胸腔 X 光 三個角度 擺位 演算法 cat-o-gram 品種變異 咳嗽 Heng FASAVA",
    snippet: "影像品質是醫師的責任：三個角度、擺位、演算法；認得品種與生理變化"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "quality", sectionName: "先把片子拍對",
    keywords: "三個角度 右側躺 左側躺 VD 胸腔套餐 收費 擺位 pseudo reversed D 假性心臟擴大 鎮靜 演算法 準直 collimation 整隻貓片",
    snippet: "只拍兩張可能漏掉病灶；VD 歪斜像右心擴大；同一隻貓換演算法從支氣管炎變正常"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "normal", sectionName: "把正常看成異常",
    keywords: "尾段食道 食道異物 胸骨淋巴結 sternal lymph node 左側躺 右側躺",
    snippet: "左側躺看得到尾段食道、右側躺看得到正常胸骨淋巴結"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "breed", sectionName: "品種與年齡造成的假象",
    keywords: "小型犬 氣管 脊椎平行 心臟偏圓 greyhound 假性心臟擴大 鬥牛犬 縱膈腔 老貓 主動脈凸起 VHS",
    snippet: "桶狀胸小型犬心臟看起來大是正常；老貓主動脈凸起；VHS 用來追蹤"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "anatomy", sectionName: "解剖變異：結節、肺泡、脂肪",
    keywords: "乳頭 假結節 nipple 左前葉 縱膈腔反折 bulla 肺泡 心包脂肪 貓",
    snippet: "乳頭疊成假結節；左前葉尖端像肺泡；貓心包脂肪讓心臟輪廓模糊"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "physio", sectionName: "生理狀態：食道氣體與肺擴張",
    keywords: "吞氣 aerophagia 巨食道 食道異物 食道炎 肺沒吸飽 under-inflation 積液 脂肪三角 過度充氣 氣胸 皮膚皺褶 skin fold",
    snippet: "食道炎不是 X 光診斷；看得到脂肪三角就不是積液；肺紋理越線是皮膚皺褶"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "pneumonia", sectionName: "肺炎與支氣管擴張",
    keywords: "吸入性肺炎 aspiration pneumonia 右前葉 右中葉 air bronchogram 空氣支氣管圖 擺位性肺塌陷 atelectasis 犬窩咳 kennel cough",
    snippet: "吸入性肺炎多在右前、右中葉腹側；X 光可能落後臨床 24 小時"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "bronchial", sectionName: "支氣管疾病與貓氣喘",
    keywords: "支氣管炎 peribronchial cuffing Cheerios 甜甜圈 貓氣喘 feline asthma tree-in-bud 樹芽狀 支氣管結石 broncholithiasis 支氣管擴張 纖毛運動障礙",
    snippet: "要整片「一碗 Cheerios」才診斷支氣管疾病；樹芽狀常被誤認為轉移"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "chf", sectionName: "心衰竭與心絲蟲",
    keywords: "鬱血性心衰竭 CHF 肺門 右後葉 貓 沒有規則 HCM 波浪狀主動脈 高血壓 心絲蟲 反 D 字形 melarsomine",
    snippet: "犬 CHF 從肺門往外；貓 CHF 沒有規則；波浪狀主動脈想高血壓"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "neoplasia", sectionName: "原發性肺腫瘤",
    keywords: "肺腫瘤 貓 空洞 cavitary 不咳 右中葉 肺炎 鑑別 bronchocentric 伯恩山 組織球肉瘤",
    snippet: "貓原發肺腫瘤常有空洞、多不咳；有空氣支氣管圖不一定是肺炎"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "trachea", sectionName: "氣管與主支氣管塌陷",
    keywords: "氣管塌陷 collapsing trachea 背側膜 redundant dorsal membrane 主支氣管塌陷 動態 透視 fluoroscopy 軸向旋轉 axial rotation",
    snippet: "多餘背側膜不是塌陷；塌陷合併軸向旋轉會像氣管異物"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓胸腔 X 光：避免誤判與咳嗽評估",
    url: "研討會/犬貓胸腔X光判讀-避免誤判與咳嗽評估.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 情境 三個角度 臘腸 cat-o-gram 吸入性肺炎 伯恩山 氣管塌陷",
    snippet: "8 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "abstract", sectionName: "重點摘要",
    keywords: "腹腔 X 光 嘔吐 LMNOSS 三個角度 左側躺 幽門 異物 Heng FASAVA",
    snippet: "拍 X 光為了縮短鑑別清單；嘔吐先拍整個腹部再做目標超音波"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "basics", sectionName: "拍片目的、角度與擺位",
    keywords: "三個角度 左側躺 幽門 擺位 子宮蓄膿 pyometra L7-S1 品質管控",
    snippet: "歪著拍像積液、擺正是子宮蓄膿；讀片前先檢查擺位"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "opacity", sectionName: "密度：氣體、脂肪、礦物質",
    keywords: "五種密度 厚度 重疊 腸壁積氣 pneumatosis 貓胃壁脂肪 脂肪瘤 lipoma 骨髓脂肪瘤 Bates body 前列腺 礦物化 結紮 移行上皮癌",
    snippet: "已結紮公犬前列腺礦物化要想腫瘤；Bates 小體不在膀胱內"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "location", sectionName: "位置：腫塊從哪裡來",
    keywords: "腹膜後腔 腫塊 腹膜腔 游離氣體 pneumoperitoneum 橫膈 水平射束 脾臟腫塊 帶莖肝腫塊 腸繫膜淋巴結 腰下淋巴結 前列腺 膀胱 肛門囊",
    snippet: "游離氣體看橫膈後方；腰下淋巴結腫大找前列腺、膀胱、肛門囊"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "margin", sectionName: "邊緣與漿膜細節",
    keywords: "邊緣 漿膜細節 serosal detail 積液 腹膜炎 肝 邊緣圓 細針抽吸",
    snippet: "肝脾變大邊緣變圓；漿膜細節模糊想積液或腹膜炎"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "size", sectionName: "數目與大小：肝、脾、腎、腸",
    keywords: "腎臟 L2 2.5-3.5 絕育貓 1.9-2.6 脾腫大 鎮靜 血管肉瘤 積液 肝腫大 胃軸 microhepatia 小腸 L5 2.4 12 mm",
    snippet: "腎長度比 L2；肝腫大三條件；小腸犬 2.4 倍 L5、貓 12 mm"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "vomit", sectionName: "X 光能回答什麼",
    keywords: "嘔吐 腸胃炎 潰瘍 胰臟炎 腸壁厚度 肝膿瘍 超音波 CT",
    snippet: "X 光不能診斷腸胃炎、看不到腸壁厚度；嘔吐可能是肝或腎"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "gas", sectionName: "氣體分布與拍攝順序",
    keywords: "左側躺 幽門 氣體 右側躺 GDV Popeye 分隔 拍攝順序",
    snippet: "左側躺氣體到幽門；GDV 在右側躺看到分隔；拍攝順序要固定"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "fb", sectionName: "異物、阻塞與線性異物",
    keywords: "異物 阻塞 小腸 擴張 L5 線性異物 中斷氣體 plication 皺摺 地毯 騎士查理王",
    snippet: "線性異物不一定擴張，看中斷的氣體型態與皺摺"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "skills", sectionName: "壓迫攝影與氣體結腸造影",
    keywords: "壓迫攝影 compression 木壓舌板 spatula 氣體結腸造影 pneumocolonogram 5-10 mL/kg 軟導管",
    snippet: "用壓舌板分開腸道；氣體結腸造影分辨結腸與小腸"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "algorithm", sectionName: "第 1 天、第 2 天決策流程",
    keywords: "禁食 12 小時 再拍 住院 胃排空 手術探查 胃鏡 鋇劑 upper GI",
    snippet: "胃有東西、小腸不擴張、穩定 → 住院禁食 12 小時再拍"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "us", sectionName: "非腸胃原因、超音波與胰臟炎",
    keywords: "輸尿管結石 腎 超音波 五層結構 腫瘤 異物 聲影 線性異物 胰臟炎 fat stranding 肥大細胞瘤",
    snippet: "線性異物不典型時推薦超音波；胰臟炎 X 光與超音波都不敏感"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腹腔 X 光：基本功與嘔吐評估",
    url: "研討會/犬貓腹腔X光判讀-基本功與嘔吐評估.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 情境 左側躺 前列腺 脾腫塊 肝腫大 L5 線性異物 氣體結腸造影 輸尿管",
    snippet: "8 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "出血性休克 輸液 X-ABCD 大量輸血 Boyd FASAVA",
    snippet: "X-ABCD、PCV 初期正常、人工膠體不要用、大量輸血與補鈣"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "survey", sectionName: "初步評估與「生命之樹」",
    keywords: "primary survey X-ABCD 大量失血 氧氣運送 心輸出量 前負荷 血壓",
    snippet: "大量失血排第一；血壓正常不代表氧氣運送足夠"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "assess", sectionName: "三個評估目標",
    keywords: "出血來源 Cullen 徵象 灌流指標 貓 心搏過緩 耳廓 溫度 乳酸 鹼剩餘 PCV TS 5.5 ATLS",
    snippet: "TS < 5.5 g/dL 提示大量失血；貓中度以上常心搏過緩"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "triad", sectionName: "致命三角與全身影響",
    keywords: "致命三角 低體溫 凝血異常 酸中毒 TEG VCM 黏彈性 過度纖溶 器官傷害",
    snippet: "PT/aPTT 不敏感；黏彈性檢測抓得到過度纖溶"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "mild", sectionName: "輕度或已控制的出血",
    keywords: "PCV 30% 10-40 mL/kg LRS 輸血 5-15 mL/kg/h 血漿 10-20 mL/kg 人工膠體 高張",
    snippet: "PCV > 30% 給 10–40 mL/kg、< 30% 給 10–20 mL/kg，仍休克就輸血"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "severe", sectionName: "嚴重不受控出血：大量輸血",
    keywords: "大量輸血 1:1:1 PROPPR 自體回輸 冷藏血漿 32 天 28 天 冷藏全血 DEA 1 血型 TRACS",
    snippet: "腔內血自體回輸不需抗凝劑；冷藏血漿與全血可常備"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "adjunct", sectionName: "鈣、TXA 與確定止血",
    keywords: "低血鈣 檸檬酸鹽 葡萄糖酸鈣 TXA 傳明酸 20 mg/kg maropitant desmopressin 損傷控制手術",
    snippet: "大量輸血主動補鈣；TXA 20 mg/kg IV 先給 maropitant"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "fluidbasic", sectionName: "輸液是藥：四個適應症",
    keywords: "輸液 適應症 低血容 脫水 維持 流失 體液分布 1/4 血管內",
    snippet: "等張晶體液約 1/4 留在血管內"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "isotonic", sectionName: "等張晶體液",
    keywords: "LRS Hartmann Plasma-Lyte Normosol 0.9% NaCl 代謝性鹼中毒 低氯 等張碳酸氫鈉 Wilson 襪子",
    snippet: "0.9% NaCl 只在低氯性代謝性鹼中毒有優勢"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "tonicity", sectionName: "高張與低張晶體液",
    keywords: "高張食鹽水 7% 3-5 mL/kg 腦水腫 mannitol D5W 自由水 高血鈉 3.7 mL/kg/h 低血糖 Princess CKD",
    snippet: "高張 3–5 mL/kg 後要接等張；D5W 不能治低血糖"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "colloid", sectionName: "膠體液",
    keywords: "膠體 HES 明膠 Voluven 醣萼 Starling 急性腎傷害 凝血 白蛋白 人白蛋白 過敏 血漿",
    snippet: "人工膠體傷凝血；只在確定低血容且晶體液反應短暫時考慮"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "additive", sectionName: "添加物：葡萄糖與鉀",
    keywords: "50% 葡萄糖 稀釋 0.25-1 g/kg 2.5% 5% KCl 0.5 mEq/kg/h 推注",
    snippet: "鉀不超過 0.5 mEq/kg/h、絕不推注"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血性休克與輸液治療",
    url: "研討會/出血性休克與輸液治療.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 出血性休克 大量輸血 鈣 高張 0.9% NaCl D5W 膠體 葡萄糖",
    snippet: "8 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "abstract", sectionName: "重點摘要",
    keywords: "POCUS 床邊超音波 是非題 急診 Boyd FASAVA",
    snippet: "POCUS 回答有或沒有的問題，不取代完整影像"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "concept", sectionName: "POCUS 是是非題",
    keywords: "POCUS 完整超音波 差異 探頭 凸面 設定",
    snippet: "10 分鐘內、病患舒服的姿勢、只抓明顯異常"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "thorax", sectionName: "胸腔 POCUS：方法與六個問題",
    keywords: "tFAST VetBLUE 胸水 氣胸 滑動徵象 肺點 B 線 濕肺 A 線 心包積液 LA:Ao 1.6",
    snippet: "LA:Ao > 1.6:1 為左心房擴大；B 線代表濕肺"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "abdomen", sectionName: "腹腔 POCUS：AFAST 與器官問題",
    keywords: "AFAST DH SR CC HR 腹水 膽囊壁水腫 過敏性休克 後腔靜脈 產尿",
    snippet: "膽囊壁水腫見於過敏性休克、心包積液、右心疾病"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "barney", sectionName: "病例 1：呼吸窘迫的貓",
    keywords: "貓 呼吸窘迫 胸水 左心房擴大 心衰竭 furosemide butorphanol clopidogrel",
    snippet: "低緊迫處理；POCUS 支持心衰竭"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "labrador", sectionName: "病例 2：在院子倒下的拉不拉多",
    keywords: "心包積液 心包填塞 DH 心包穿刺 血管肉瘤",
    snippet: "從 DH 位置透過橫膈看心包積液"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "peppa", sectionName: "病例 3：被車輾過的巴哥",
    keywords: "外傷 尿腹 膀胱撕脫 肌酸酐 鉀 腹水分析 高血鉀",
    snippet: "腹水肌酸酐與鉀遠高於血液 → 尿腹"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診床邊超音波 POCUS：用是非題穩定病患",
    url: "研討會/急診床邊超音波POCUS-三個病例.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 POCUS 胸水 心包積液 膽囊壁水腫 尿腹 B 線",
    snippet: "6 題臨床情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "abstract", sectionName: "重點摘要",
    keywords: "實證醫學 研究設計 證據等級 Boyd FASAVA",
    snippet: "先看研究設計再看結論"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "features", sectionName: "四個判斷特徵",
    keywords: "描述 分析 暴露 結果 觀察 介入 回溯 前瞻",
    snippet: "四個問題判斷研究設計"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "designs", sectionName: "七種研究設計與證據等級",
    keywords: "病例報告 病例系列 橫斷研究 世代研究 病例對照 實驗研究 臨床試驗 證據等級",
    snippet: "病例對照適合罕見結果；觀察性只能證明相關"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "trials", sectionName: "好的臨床試驗與系統性回顧",
    keywords: "隨機 盲性 檢定力 PETSORT CONSORT EQUATOR 系統性回顧 統合分析 森林圖 furosemide",
    snippet: "PETSORT 與 EQUATOR 是評讀檢核表"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "hvni", sectionName: "高流量鼻氧治療左心衰竭",
    keywords: "高流量鼻氧 HVNI high flow 左心衰竭 1-2 L/kg/min PEEP 呼吸器",
    snippet: "12 隻傳統氧氣失敗的犬 10 隻脫離出院"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "overload", sectionName: "住院犬的液體過量",
    keywords: "液體過量 fluid overload 10% 體重 PLN CKD AKI 心血管 升壓藥 敗血症",
    snippet: "心血管病、PLN、腎病風險最高；相關非因果"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "emesis", sectionName: "Apomorphine vs ropinirole",
    keywords: "催吐 apomorphine 0.03 mg/kg IV ropinirole 眼藥水 隨機對照試驗",
    snippet: "apomorphine 第一劑 99%、1.6 分鐘"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "anaphylaxis", sectionName: "犬過敏反應與過敏性休克",
    keywords: "過敏性休克 anaphylaxis 臘腸犬 疫苗 皮膚症狀 血管收縮性休克 抗組織胺",
    snippet: "可以沒有皮膚症狀；預後好"
  },
  {
    subject: "研討會", week: null, weekTitle: "急診實證醫學：研究設計與四篇近期論文",
    url: "研討會/急診實證醫學-研究設計與近期論文.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 研究設計 病例系列 高流量鼻氧 液體過量 催吐 過敏性休克",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "abstract", sectionName: "重點摘要",
    keywords: "喉麻痺 GOLPP 多發性神經病變 食道 環咽肌弛緩不能",
    snippet: "老年大型犬喉麻痺是全身神經病變的第一個徵兆；年輕犬吞不下去要想到環咽肌弛緩不能"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "anatomy", sectionName: "喉部解剖與神經支配",
    keywords: "喉 杓狀軟骨 喉返神經 迷走神經",
    snippet: "喉部解剖與神經支配"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "golpp", sectionName: "GOLPP：全身神經病變",
    keywords: "GOLPP 多發性神經病變 老年",
    snippet: "喉麻痺是全身多發性神經病變的一部分"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "diagnosis", sectionName: "症狀、檢查與喉頭檢查陷阱",
    keywords: "喉頭檢查 麻醉 喘鳴",
    snippet: "喉頭檢查的陷阱"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "treatment", sectionName: "急救、內科與杓狀軟骨側拉術",
    keywords: "杓狀軟骨側拉術 tie-back 吸入性肺炎 鎮靜 降溫",
    snippet: "喉麻痺急救、內科與手術"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "esophagus", sectionName: "食道也是疾病的一部分",
    keywords: "食道 吸入性肺炎",
    snippet: "GOLPP 犬多合併食道功能異常"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "cpa", sectionName: "疾病、吞嚥生理與好發品種",
    keywords: "環咽肌弛緩不能 CPA 吞嚥 好發品種 黃金獵犬",
    snippet: "環咽肌弛緩不能的吞嚥生理與好發品種"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "cpadx", sectionName: "診斷：排除相似疾病與透視吞嚥檢查",
    keywords: "透視吞嚥",
    snippet: "用透視吞嚥檢查區分相似疾病"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "cpatx", sectionName: "治療階梯與環咽肌切除術",
    keywords: "環咽肌切除 肉毒桿菌 治療",
    snippet: "環咽肌弛緩不能的治療階梯"
  },
  {
    subject: "研討會", week: null, weekTitle: "喉麻痺（GOLPP）與環咽肌弛緩不能",
    url: "研討會/喉麻痺GOLPP與環咽肌弛緩不能.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 喉麻痺 環咽肌 情境題",
    snippet: "臨床情境問答題"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "abstract", sectionName: "重點摘要",
    keywords: "橫膈疝氣 PPDH 外傷",
    snippet: "外傷性橫膈疝氣與 PPDH 的重點"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "anatomy", sectionName: "橫膈解剖與破裂機轉",
    keywords: "橫膈 解剖 破裂 機轉",
    snippet: "解剖決定哪裡會破"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "traumatic", sectionName: "外傷性橫膈疝氣",
    keywords: "外傷性橫膈疝氣 胃",
    snippet: "外傷性橫膈疝氣的病理生理與診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "ppdh", sectionName: "PPDH：診斷與相關異常",
    keywords: "PPDH 先天 心包",
    snippet: "PPDH 的診斷與相關異常"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "ppdhdecide", sectionName: "PPDH：開不開刀",
    keywords: "PPDH 手術 保守 偶然",
    snippet: "PPDH 該不該開刀"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "timing", sectionName: "開刀時機、通氣與 Valsalva",
    keywords: "開刀時機 肺再擴張 Valsalva 正壓通氣",
    snippet: "開刀時機與通氣策略"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "technique", sectionName: "PPDH 手術技巧與併發症",
    keywords: "手術技巧 胸管 併發症",
    snippet: "PPDH 手術技巧與併發症"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "case", sectionName: "病例：被車撞的 8 個月大貓",
    keywords: "病例 貓 決策",
    snippet: "被車撞的 8 個月大貓五個決策點"
  },
  {
    subject: "研討會", week: null, weekTitle: "橫膈疝氣與胸腔創傷",
    url: "研討會/橫膈疝氣與胸腔創傷.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 橫膈疝氣 PPDH 情境題",
    snippet: "臨床情境問答題"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "abstract", sectionName: "重點摘要",
    keywords: "肝葉切除 門脈分流 肝細胞癌 Pringle",
    snippet: "肝臟三區、CT 定位、Pringle 只擋入流；門脈分流術後低血糖、門脈高壓、癲癇"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "liveranat", sectionName: "肝臟解剖與生理",
    keywords: "肝臟 肝葉 門靜脈 肝動脈 65–70%",
    snippet: "依肝靜脈分三區；可承受切除 65–70%"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "workup", sectionName: "檢驗與影像：哪一葉？",
    keywords: "ALP 黃疸 超音波 CT Wormser Cheney",
    snippet: "CT 預測肝葉 84%，超音波 52–74%"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "pasha", sectionName: "病例 1 Pasha 與手術方法",
    keywords: "Pasha TA 釘合器 LigaSure cefoxitin",
    snippet: "左區有蒂肝細胞癌的部分肝葉切除"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "cooper", sectionName: "病例 2 Cooper：後腔靜脈撕裂",
    keywords: "Cooper 後腔靜脈 Pringle Satinsky 肝門剝離",
    snippet: "右區肝門腫塊與後腔靜脈撕裂"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "tumors", sectionName: "肝臟腫瘤類型與技巧",
    keywords: "肝細胞癌 膽管癌 神經內分泌腫瘤 肉瘤 預後",
    snippet: "巨塊型肝細胞癌手術後中位存活 > 1460 天"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "pss", sectionName: "分類與臨床表現",
    keywords: "門脈分流 肝外 肝內 PVH-MVD 肝性腦病 HE 尿酸銨",
    snippet: "門脈分流的分類與症狀"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "pssdx", sectionName: "檢驗與影像",
    keywords: "膽酸 血氨 氨耐受試驗 蛋白 C CT 血管攝影 閃爍攝影",
    snippet: "沒有血檢能確診；CTA 是實務金標準"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "pssmed", sectionName: "內科穩定與長期管理",
    keywords: "lactulose metronidazole 內科 預後",
    snippet: "術前內科穩定至少 2 週"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "psssurg", sectionName: "手術：結紮裝置與術中判斷",
    keywords: "Ameroid 玻璃紙 液壓閉鎖器 levetiracetam 門脈高壓 肝臟切片",
    snippet: "漸進式結紮裝置與術中判斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "psspostop", sectionName: "術後併發症與貓",
    keywords: "低血糖 門脈高壓 癲癇 貓 尿酸結石",
    snippet: "44% 術後 4 小時內低血糖；癲癇最晚 80 小時"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "pssfail", sectionName: "追蹤、預後與手術失敗",
    keywords: "追蹤 預後 多發肝外分流 迷你雪納瑞 左胃膈分流",
    snippet: "術後 3 個月評估與手術失敗原因"
  },
  {
    subject: "研討會", week: null, weekTitle: "肝葉切除與肝外門脈分流",
    url: "研討會/肝葉切除與肝外門脈分流.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 肝葉切除 門脈分流 情境題",
    snippet: "7 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "慢性腸病 飲食 水解 成分限制 PLE B12",
    snippet: "飲食是第一步；成分單純比水解更重要；沒效換下一種"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "define", sectionName: "定義與分類",
    keywords: "慢性腸病 IBD PLE 分類 白蛋白",
    snippet: "先排除其他原因，再依白蛋白與治療反應分類"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "workup", sectionName: "檢查：先排除其他原因",
    keywords: "EPI TLI 鈷胺素 葉酸 低白蛋白 超音波 切片",
    snippet: "白蛋白 < 2、B12 < 200、內視鏡分數 > 3 預後較差"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "severity", sectionName: "嚴重度與治療階梯",
    keywords: "治療階梯 CCECAI 白蛋白 類固醇 菌叢調節",
    snippet: "輕中度依序試、重度同時開始"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "options", sectionName: "有哪些飲食選擇",
    keywords: "水解蛋白 新蛋白 低脂 MCT 超低脂",
    snippet: "低脂 < 2–3 g/100 kcal"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "why", sectionName: "飲食有效嗎？為什麼有效？",
    keywords: "食物過敏 上皮 Allenspach 鮭魚",
    snippet: "多數對飲食有反應的狗不是食物過敏"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "dogrct", sectionName: "犬的隨機對照試驗",
    keywords: "隨機對照 水解魚 HF 交叉 鈷胺素",
    snippet: "非 PLE 犬 83% 對第一種飲食有反應"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "ple", sectionName: "蛋白質流失性腸病（PLE）",
    keywords: "PLE 類固醇 白蛋白",
    snippet: "類固醇無效 PLE 只換飲食 8/10 緩解"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "cats", sectionName: "貓的慢性腸病",
    keywords: "貓 口服 B12 適口性 淋巴瘤",
    snippet: "依序換飲食 38% → 57% → 76%；口服氰鈷胺 0.25 mg"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "microbiome", sectionName: "菌叢與代謝體",
    keywords: "菌叢 代謝 hiranonis 大腸桿菌",
    snippet: "飲食重塑菌叢與代謝體"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓慢性腸病的飲食治療",
    url: "研討會/犬貓慢性腸病的飲食治療.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 慢性腸病 飲食 情境題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "abstract", sectionName: "重點摘要",
    keywords: "菌叢 抗生素 益生菌 FMT 肉芽腫性結腸炎",
    snippet: "不再下痢先給抗生素；FMT 是輔助；肉芽腫性結腸炎依藥敏"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "are", sectionName: "抗生素反應性腸病與 tylosin",
    keywords: "tylosin 抗生素反應性 德國牧羊犬 SIBO",
    snippet: "復發時 tylosin 5 mg/kg 可能就夠"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "dysbiosis", sectionName: "菌叢失衡",
    keywords: "菌叢失衡 Faecalibacterium 大腸桿菌 hiranonis 次級膽酸",
    snippet: "飲食緩解讓 C. hiranonis 回升"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "abx", sectionName: "抗生素會放大菌叢失衡",
    keywords: "metronidazole tylosin 抗藥性",
    snippet: "抗生素讓菌叢更失衡"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "biotics", sectionName: "益生菌、益生質、後生元",
    keywords: "益生菌 益生質 合生質 後生元 prausnitzii",
    snippet: "慢性腸病益生菌證據不一致"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "fmt", sectionName: "糞便菌叢移植（FMT）",
    keywords: "FMT 捐贈者 菌叢失衡指數",
    snippet: "41 隻犬 31/41 有反應；捐贈者菌叢失衡指數 < 0"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "when", sectionName: "什麼時候考慮抗生素",
    keywords: "轉位 發燒 嗜中性球 肉芽腫",
    snippet: "有細菌轉位或侵入才給抗生素"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "gc", sectionName: "拳師犬與法鬥的肉芽腫性結腸炎",
    keywords: "拳師犬 法鬥 肉芽腫性結腸炎 FISH enrofloxacin 藥敏",
    snippet: "依藥敏治療 > 80% 長期良好"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "cases", sectionName: "FISH 陰性與兩個病例",
    keywords: "FISH 原藻 組織漿菌 棒狀桿菌",
    snippet: "染色陰性不代表沒有細菌"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性腸病：菌叢調節與抗生素",
    url: "研討會/犬慢性腸病-菌叢調節與抗生素.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 菌叢 抗生素 FMT 情境題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "abstract", sectionName: "重點摘要",
    keywords: "貧血 輸血 血型 輸血反應",
    snippet: "輸血不是治療；貓第一次輸血要驗血型"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "define", sectionName: "定義、分級與灌流不良",
    keywords: "貧血 分級 PCV 灌流",
    snippet: "犬重度 PCV < 20%、貓 < 15%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "types", sectionName: "再生性 vs 非再生性與紅血球型態",
    keywords: "再生性 非再生性 RDW 球形紅血球 Heinz",
    snippet: "紅血球指數與抹片線索"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "causes", sectionName: "IMHA、氧化、缺鐵、CKD 貧血",
    keywords: "IMHA 生理食鹽水凝集 洋蔥 Iron dextran 紅血球生成素 Darbepoetin",
    snippet: "IMHA、氧化溶血、缺鐵、CKD 貧血"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "cases", sectionName: "病例：外傷、鉤蟲、焦蟲、艾利希體",
    keywords: "焦蟲 gibsoni vogeli 鉤蟲 艾利希體 imidocarb Atovaquone",
    snippet: "黃疸貧血先想到焦蟲"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "decide", sectionName: "什麼時候輸血",
    keywords: "輸血 Hb 灌流",
    snippet: "犬 Hb < 4、貓 < 3 g/dL 考慮輸血"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "groups", sectionName: "血型與交叉配合試驗",
    keywords: "DEA 1.1 血型 交叉配合 異種輸血",
    snippet: "DEA 1 陰性可當萬用捐血者；貓要驗血型"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "donor", sectionName: "捐血犬貓與抽血",
    keywords: "捐血 頸靜脈 鎮靜 xylazine",
    snippet: "不要用 xylazine 鎮靜捐血者"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "products", sectionName: "全血、濃縮紅血球：劑量與速度",
    keywords: "全血 濃縮紅血球 劑量 速度 CPDA",
    snippet: "體重 × 90 × PCV 差 ÷ 捐血者 PCV"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "reactions", sectionName: "輸血反應與注意事項",
    keywords: "輸血反應 TACO 蕁麻疹",
    snippet: "只用 0.9% 生理食鹽水；全血不超過 20 mL/kg"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "setup", sectionName: "診所怎麼建立輸血能力",
    keywords: "血庫 捐血者 資料庫",
    snippet: "捐血者資料庫與 WhatsApp 群組"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓貧血與輸血實務",
    url: "研討會/犬貓貧血與輸血實務.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 輸血 貧血 情境題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "abstract", sectionName: "重點摘要",
    keywords: "出血 凝血 PT aPTT 血小板 血品",
    snippet: "出血型態定位缺陷；讀組合"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "basics", sectionName: "止血三臂與血小板",
    keywords: "初級止血 次級止血 纖溶 BMBT 假性血小板減少",
    snippet: "止血三臂；BMBT 2–4 分鐘"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "pattern", sectionName: "出血型態與病史線索",
    keywords: "點狀出血 瘀斑 Evans 杜賓",
    snippet: "點狀出血看血小板、瘀斑看因子"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "firstmin", sectionName: "最初幾分鐘與檢驗",
    keywords: "檸檬酸 穩定 休克 參考區間",
    snippet: "先穩定、先抽檸檬酸管再治療"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "reading", sectionName: "PT、aPTT、血小板一起讀",
    keywords: "PT aPTT 血小板 vWD 判讀",
    snippet: "PT／aPTT 正常不能排除 vWD"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "vwd", sectionName: "vWD 與血友病",
    keywords: "vWD 血友病 FVIII FIX DDAVP 冷凍沉澱品",
    snippet: "FVIII < 2% 為重度；冷凍沉澱品補 FVIII"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "acquired", sectionName: "類鼠藥、肝病、腫瘤、血小板疾病",
    keywords: "類鼠藥 維生素 K 肝病 腫瘤 血小板功能",
    snippet: "類鼠藥 2–5 天後才出血"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "dic", sectionName: "DIC 與血栓",
    keywords: "DIC 血栓 D-dimer heparin",
    snippet: "控制誘因；heparin 不是每隻都要"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "protozoa", sectionName: "血液原蟲與鼻出血",
    keywords: "焦蟲 錐蟲 鼻出血 鼻腔腫瘤",
    snippet: "鼻出血 30% 腫瘤、29% 外傷"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "products", sectionName: "選擇血品",
    keywords: "血品 FFP 冷凍沉澱品 濃縮紅血球",
    snippet: "依缺陷選血品"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "platelets", sectionName: "血小板產品",
    keywords: "血小板濃縮液 PRP 凍乾血小板",
    snippet: "每 10 kg 一單位"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "plasma", sectionName: "FFP、冷凍沉澱品與輸血反應",
    keywords: "FFP 冷凍沉澱品 TRALI 輸血反應",
    snippet: "FFP 10–20 mL/kg；冷凍沉澱品 vWD 5 mL/kg"
  },
  {
    subject: "研討會", week: null, weekTitle: "出血犬的凝血異常與血品選擇",
    url: "研討會/出血犬的凝血異常與血品選擇.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 出血 凝血 情境題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "abstract", sectionName: "重點摘要",
    keywords: "CKD 磷 蛋白質 腎臟處方 肌少症",
    snippet: "磷才是主要風險；腎臟處方是限制蛋白不是低蛋白"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "risk", sectionName: "營養風險因子",
    keywords: "蛋白質 無機磷 肥胖 肌少症 血壓 FGF-23",
    snippet: "無機磷、肥胖、肌少症是風險，蛋白質不是"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "when", sectionName: "腎臟處方什麼時候開始",
    keywords: "IRIS 蛋白尿 SDMA ARB",
    snippet: "第 2 期、蛋白尿或血磷 > 4.6 開始腎臟處方"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "phosphorus", sectionName: "磷：毒性、FGF-23 與目標",
    keywords: "FGF-23 PTH 血磷 目標 鈣化",
    snippet: "血磷目標依分期 3.5–4.5／5.0／6.0"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "binders", sectionName: "磷結合劑",
    keywords: "磷結合劑 氫氧化鋁 碳酸鑭 碳酸鈣 Sevelamer 幾丁聚醣",
    snippet: "每一餐給；30–60 mg/kg/天起始"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "diet", sectionName: "腎臟處方與蛋白質",
    keywords: "腎臟處方 蛋白質 消化率 支鏈胺基酸 capromorelin",
    snippet: "貓的處方蛋白 28–35% DM"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "supplements", sectionName: "Omega-3、植物成分、維生素 D",
    keywords: "Omega-3 魚油 EPA DHA 黃耆 木賊 維生素 D",
    snippet: "EPA＋DHA 每天至少 200–300 mg"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "prevention", sectionName: "健康老年犬的預防飲食",
    keywords: "老年犬 預防 SDMA 肌肉 FEDIAF",
    snippet: "健康老年犬不需要腎臟處方"
  },
  {
    subject: "研討會", week: null, weekTitle: "慢性腎病的營養管理：磷、蛋白質與預防",
    url: "研討會/慢性腎病的營養管理-磷蛋白質與預防.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 CKD 營養 情境題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "abstract", sectionName: "重點摘要",
    keywords: "ADPKD 波斯貓 PKD1 基因檢測",
    snippet: "年輕貓超音波陰性不能排除；不要抽囊腫"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "pkd", sectionName: "疾病、遺傳與機轉",
    keywords: "PKD1 體染色體顯性 波斯貓 盛行率 肝囊腫",
    snippet: "全球波斯貓約 37–38%、台灣 16%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "dx", sectionName: "臨床表現與診斷",
    keywords: "超音波 基因檢測 囊腫數 敏感度",
    snippet: "≤ 16 週敏感度 75%、≥ 36 週 91%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "prognosis", sectionName: "預測病程與進展風險",
    keywords: "生命表 存活 TKV 囊腫感染",
    snippet: "平均壽命 12.7 歲；10 歲存活 61%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "treatment", sectionName: "治療目標與 CKD 治療",
    keywords: "beraprost 腎臟處方 補鐵",
    snippet: "治療同 CKD，第 4 期以生活品質為優先"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "nutrition", sectionName: "DHA、腸腎軸與帶回家的訊息",
    keywords: "DHA MAM 腸腎軸 繁殖",
    snippet: "DHA 250 mg/kg 28 天 SDMA 下降（前導研究）"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓多囊腎（ADPKD）：診斷、預後與營養",
    url: "研討會/貓多囊腎ADPKD-診斷預後與營養.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 多囊腎 情境題",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "abstract", sectionName: "重點摘要",
    keywords: "心臟手術 體外循環 心肌保護 麻醉",
    snippet: "讓心臟停下來需要的三樣東西本身就有併發症"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "why", sectionName: "為什麼心臟手術這麼難",
    keywords: "體外循環 低體溫 心肌保護 SIRS",
    snippet: "體溫每降 1°C 耗氧降約 5%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "team", sectionName: "心臟團隊",
    keywords: "JACCT 團隊 灌流師 麻醉",
    snippet: "最重要的是團隊"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "anesthesia", sectionName: "MVP 的麻醉流程與藥物",
    keywords: "remifentanil carperitide 肝素 ACT",
    snippet: "ACT > 480 秒才開始體外循環"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "oncpb", sectionName: "體外循環中的管理",
    keywords: "血管麻痺 低心輸出 魚精蛋白 MAP",
    snippet: "MAP 65–80 mmHg；VPS 與 LOS 的區分"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "circuit", sectionName: "體外循環迴路與「好數字」",
    keywords: "超過濾 血液稀釋 DO₂ 流量",
    snippet: "流量 60–80 mL/kg/min"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "protection", sectionName: "心肌保護與恢復心跳",
    keywords: "Del Nido 心麻痺液 再灌流",
    snippet: "[K⁺] 約 24 mEq/L、4°C"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟手術：體外循環、心肌保護與麻醉",
    url: "研討會/犬貓心臟手術-體外循環心肌保護與麻醉.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 體外循環 麻醉",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "abstract", sectionName: "重點摘要",
    keywords: "MVP MMVD 手術",
    snippet: "MVP 是 MMVD 唯一可能治癒的治療"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "indication", sectionName: "手術適應症",
    keywords: "B2 肺高壓 三尖瓣逆流 腎功能 年齡",
    snippet: "B2 期起可考慮手術"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "chordae", sectionName: "瓣葉與腱索重建",
    keywords: "腱索 ePTFE loop",
    snippet: "loop on loop 適合小型犬"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "annuloplasty", sectionName: "瓣環成形",
    keywords: "瓣環成形 DeVega 冠狀動脈 SAM",
    snippet: "JACCT 瓣環成形"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "outcome", sectionName: "治療結果",
    keywords: "出院率 停藥率 MR",
    snippet: "3 個月停藥率 95.8%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "complications", sectionName: "併發症與術後照顧",
    keywords: "併發症 心內膜炎 血栓 免疫 類固醇",
    snippet: "術後 3 個月抗血栓、1 個月內避免類固醇"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬二尖瓣修復術（MVP）：適應症、技術與結果",
    url: "研討會/犬二尖瓣修復術MVP-適應症技術與結果.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 手術",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "abstract", sectionName: "重點摘要",
    keywords: "先天性心臟病 貓 心臟手術",
    snippet: "很多先天性心臟病在有經驗團隊可以矯正"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "shunt", sectionName: "分流病：ASD、AVSD、VSD",
    keywords: "ASD AVSD VSD 補片",
    snippet: "補片選擇：自體心包、異種心包、ePTFE"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "valve", sectionName: "房室瓣發育不良",
    keywords: "二尖瓣發育不良 Ebstein 三尖瓣",
    snippet: "螺旋懸吊治療功能性三尖瓣逆流"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "stenosis", sectionName: "狹窄性心臟病",
    keywords: "氣球擴張 DCRV 法洛氏四重症",
    snippet: "PS A 型氣球、B 型跨瓣環補片"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "r2a", sectionName: "單一冠狀動脈造成的肺動脈狹窄",
    keywords: "R2A 法鬥 Rastelli 人工血管",
    snippet: "法鬥 PS 介入前先查冠狀動脈"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "future", sectionName: "貓與未來展望",
    keywords: "貓 未來 MVP",
    snippet: "目標術後 5 年無逆流無狹窄不吃藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "先天性心臟病與貓的心臟手術",
    url: "研討會/先天性心臟病與貓的心臟手術.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "4 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "abstract", sectionName: "重點摘要",
    keywords: "TKI toceranib 小分子 抗藥",
    snippet: "Toceranib 起始約 2.75 mg/kg EOD"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "signaling", sectionName: "細胞訊息傳遞與 RTK",
    keywords: "RTK 酪胺酸激酶 VEGFR",
    snippet: "受體與非受體酪胺酸激酶"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "smi", sectionName: "小分子抑制劑與 TKI",
    keywords: "小分子 單株抗體 分型 oclacitinib",
    snippet: "小分子 vs 單株抗體"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "tox", sectionName: "毒性、反應與抗藥性",
    keywords: "毒性 抗藥 生物有效劑量",
    snippet: "反應多為部分緩解或穩定"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "drugs", sectionName: "犬用過的 TKI",
    keywords: "toceranib Palladia imatinib lapatinib sorafenib ibrutinib",
    snippet: "各藥劑量、毒性與證據"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "future", sectionName: "其他小分子與未來",
    keywords: "verdinexor 精準醫療 RAS",
    snippet: "比較不等於相同"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬癌症的酪胺酸激酶抑制劑（TKI）",
    url: "研討會/犬癌症的酪胺酸激酶抑制劑TKI.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 toceranib",
    snippet: "4 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "abstract", sectionName: "重點摘要",
    keywords: "ICI gilvetmab PD-1",
    snippet: "犬已有商品化抗 PD-1 抗體"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "mechanism", sectionName: "機轉：腫瘤怎麼躲過免疫",
    keywords: "PD-1 CTLA-4 免疫編輯 Treg",
    snippet: "腫瘤免疫逃脫與癌症免疫循環"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "vet", sectionName: "犬貓的 ICI",
    keywords: "gilvetmab 黑色素瘤 肥大細胞瘤 PD-L1",
    snippet: "Gilvetmab 10 mg/kg IV q2w"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "response", sectionName: "反應與副作用評估",
    keywords: "iRECIST irAE",
    snippet: "iUPD 後 4–8 週再評估"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "when", sectionName: "什麼時候用、誰會有反應",
    keywords: "新輔助 淋巴結 TMB 菌叢",
    snippet: "引流淋巴結工作完成前不要破壞"
  },
  {
    subject: "研討會", week: null, weekTitle: "獸醫腫瘤的免疫檢查點抑制劑（ICI）",
    url: "研討會/獸醫腫瘤的免疫檢查點抑制劑.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 ICI",
    snippet: "4 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "abstract", sectionName: "重點摘要",
    keywords: "CBCT 牙科 3D 全口",
    snippet: "某些情況 3D 影像應該是第一步"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "why", sectionName: "CBCT 是什麼、和 2D 差在哪",
    keywords: "CBCT 體素 偽影",
    snippet: "0.15 或 0.3 mm 體素、掃描 18–36 秒"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "read", sectionName: "病患準備與讀片順序",
    keywords: "MPR 全景 讀片",
    snippet: "3D 重建 → 全景 → 多平面重組"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "cases", sectionName: "3D 改變了什麼：病例",
    keywords: "眶下 鼻腔 牙根",
    snippet: "2D 常低估病灶範圍"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "indications", sectionName: "主要適應症",
    keywords: "短吻 外傷 顳顎關節 小型哺乳類",
    snippet: "主要適應症"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "trauma", sectionName: "外傷與重建的實例",
    keywords: "3D 列印 腭裂 骨折 夾板",
    snippet: "3D 列印規劃重建"
  },
  {
    subject: "研討會", week: null, weekTitle: "錐狀射束 CT（CBCT）在獸醫牙科與口腔顏面的應用",
    url: "研討會/錐狀射束CT在獸醫牙科的應用.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 CBCT",
    snippet: "3 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "abstract", sectionName: "重點摘要",
    keywords: "高樓症候群 外傷 口腔 顳顎關節",
    snippet: "先穩定、再修口腔"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "hrs", sectionName: "高樓症候群",
    keywords: "高樓症候群 終端速度 貓",
    snippet: "至少二樓；5 kg 貓終端速度約 111 km/h"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "stabilize", sectionName: "穩定：急救、輸液、止痛",
    keywords: "輸液 止痛 擠壓症候群 mannitol",
    snippet: "放留置針前就給氧"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "diagnosis", sectionName: "診斷影像",
    keywords: "全口 X 光 CT 顳顎關節",
    snippet: "CT 比 X 光多找到 81.5% 的問題"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "hrsplan", sectionName: "治療考量與遠期併發症",
    keywords: "斷牙 活髓 慢性鼻炎 僵直",
    snippet: "慢性鼻炎 20%、顳顎關節問題 10%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "cases", sectionName: "八個病例",
    keywords: "微型骨板 關節成形 腭裂 Langenbeck 假性僵直",
    snippet: "八個顏面外傷病例"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓口腔、牙齒、顏面與頭部外傷處理",
    url: "研討會/犬貓口腔顏面與頭部外傷處理.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 外傷",
    snippet: "3 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "abstract", sectionName: "重點摘要",
    keywords: "天然抗藥 大腸桿菌 腸球菌",
    snippet: "選經驗性抗生素先問三件事"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "framework", sectionName: "選藥的三角",
    keywords: "天然抗藥 耐受 腸球菌 imipenem meropenem",
    snippet: "腸球菌天生抗頭孢菌素、clindamycin、TMP-SMX"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "uti", sectionName: "泌尿道感染",
    keywords: "UTI 多菌 腸球菌 linezolid 腎盂腎炎 攝護腺炎 療程",
    snippet: "治療大腸桿菌後，腸球菌通常會自己消失"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "abdominal", sectionName: "腹腔、膽道與其他混合感染",
    keywords: "腹腔 膽道 肛門腺 子宮蓄膿 厭氧菌 metronidazole",
    snippet: "大腸桿菌＋腸球菌＋厭氧菌"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "resp", sectionName: "呼吸道感染",
    keywords: "肺炎 吸入性 黴漿菌 綠膿桿菌",
    snippet: "健康犬貓的下呼吸道也培養得出細菌"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "cases", sectionName: "藥敏報告實例",
    keywords: "藥敏 咬傷 Pasteurella clindamycin Klebsiella",
    snippet: "咬傷不要單用 clindamycin"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "groups", sectionName: "依菌群整理",
    keywords: "葡萄球菌 鏈球菌 綠膿桿菌 CLSI",
    snippet: "各菌群抗菌譜與天然抗藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "fq", sectionName: "Fluoroquinolone 比較與選藥流程",
    keywords: "enrofloxacin marbofloxacin pradofloxacin ciprofloxacin 菌量效應",
    snippet: "貓口服 ciprofloxacin 只吸收 22–33%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "taiwan", sectionName: "台灣犬貓分離菌的抗藥現況",
    keywords: "中興 3GCR MRSP CRE VRE",
    snippet: "第三代頭孢抗藥的大腸桿菌 68% 也抗 fluoroquinolone"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "mdr", sectionName: "ESBL 與 CRE",
    keywords: "ESBL CRE carbapenem cefepime 降階 IDSA",
    snippet: "藥敏 S 不等於臨床有效"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "special", sectionName: "特殊情況",
    keywords: "分枝桿菌 SUB 亞臨床菌尿 CDC 超級細菌",
    snippet: "SUB 的亞臨床菌尿多半不需要治療"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓抗生素治療與抗藥菌",
    url: "研討會/犬貓抗生素治療與抗藥菌.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "針灸 疼痛 電針 百會",
    snippet: "針灸作為多模式止痛的輔助"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "postop", sectionName: "術後疼痛的隨機對照試驗",
    keywords: "半椎板切除 卵巢子宮切除 fentanyl butorphanol",
    snippet: "電針組 fentanyl 用量較少"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "oa", sectionName: "骨關節炎與十字韌帶損傷",
    keywords: "骨關節炎 CBPI Adequan 穴位注射 十字韌帶",
    snippet: "只有 CSOM 有顯著差異"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "mechanism", sectionName: "針灸止痛的機轉",
    keywords: "腦內啡 下行抑制 PAG 氣滯",
    snippet: "讓疼痛閾值回到正常"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "points", sectionName: "常用穴位與技術",
    keywords: "穴位 乾針 電針 B12 推拿",
    snippet: "一般止痛的六個穴位"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "case", sectionName: "病例：法鬥的頸背痛",
    keywords: "法鬥 頸背痛 脊椎 針灸",
    snippet: "4 次針灸後停藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "appraisal", sectionName: "證據強度怎麼看",
    keywords: "證據 安慰劑",
    snippet: "輔助而非取代止痛藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓疼痛的針灸治療",
    url: "研討會/犬貓疼痛的針灸治療.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 針灸",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "腫瘤 中藥 針灸",
    snippet: "先處理腸胃"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "goals", sectionName: "中獸醫在腫瘤病患的目標",
    keywords: "輔助 維持緩解 單獨治療",
    snippet: "三個目標"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "oscar", sectionName: "病例 Oscar",
    keywords: "T 細胞 淋巴瘤 化療 辨證",
    snippet: "持續化療下維持生活品質"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "liver", sectionName: "病例：未切片的肝臟腫塊",
    keywords: "肝腫塊 八綱 五行 破裂",
    snippet: "飼主拒絕切片"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "acupuncture", sectionName: "針灸穴位與研究",
    keywords: "NK 細胞 白血球",
    snippet: "依目的分組的穴位"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "herbal", sectionName: "中藥使用原則",
    keywords: "Wei Qi Booster Stasis Breaker 利益衝突 肝癌",
    snippet: "扶正與攻邪"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "lymphoma", sectionName: "犬淋巴瘤研究",
    keywords: "CHOP 淋巴瘤 Wei Qi Bu 存活",
    snippet: "未見發表版本"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "appraisal", sectionName: "證據強度與用藥安全",
    keywords: "交互作用 證據 安全",
    snippet: "告知腫瘤科醫師"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓腫瘤的針灸與中草藥輔助治療",
    url: "研討會/犬貓腫瘤的針灸與中草藥輔助治療.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 腫瘤",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "abstract", sectionName: "重點摘要",
    keywords: "抹片 CBC 左移 網狀紅血球",
    snippet: "沒有抹片的 CBC 不完整"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "why", sectionName: "為什麼一定要看抹片",
    keywords: "分類計數 抗生素",
    snippet: "同樣 10,000/µL 五種解讀"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "wbc", sectionName: "白血球判讀",
    keywords: "桿狀核 左移 退化性 毒性 淋巴球減少 單核球",
    snippet: "桿狀核 >300/µL 為左移"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "abnormal", sectionName: "淋巴球與異常細胞",
    keywords: "反應性淋巴球 LGL AML",
    snippet: "異常淋巴球"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "erythrocytosis", sectionName: "紅血球增多症",
    keywords: "紅血球增多 AHDS EPO 放血",
    snippet: "先排除相對性"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "anemia", sectionName: "貧血：嚴重度、分類與網狀紅血球",
    keywords: "網狀紅血球 再生性 輸血 MCV",
    snippet: "用絕對數不是百分比"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "morphology", sectionName: "紅血球形態與溶血",
    keywords: "球形紅血球 自體凝集 Heinz 偏心紅血球 洋蔥",
    snippet: "紅血球形態指向病因"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "nonregen", sectionName: "非再生性貧血",
    keywords: "缺鐵 PRCA MDS 骨髓癆 FeLV",
    snippet: "非再生性貧血的原因"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "platelet", sectionName: "血小板減少要用抹片確認",
    keywords: "血小板 大血小板 騎士犬 凝集",
    snippet: "<100,000/µL 要看抹片"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀：白血球、紅血球與血小板",
    url: "研討會/血液抹片判讀-白血球紅血球與血小板.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "abstract", sectionName: "重點摘要",
    keywords: "病例 抹片 淋巴球 焦蟲",
    snippet: "11 個病例"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "peritonitis", sectionName: "病例 1：FeLV 貓的腹水",
    keywords: "FIP FCoV 腹膜炎 毒性變化",
    snippet: "FCoV PCR 陽性不等於 FIP"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "pyometra", sectionName: "病例 4b：子宮蓄膿術後的 IHA",
    keywords: "子宮蓄膿 IHA 球形紅血球 GM-CSF",
    snippet: "PCV 不升"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "babesia", sectionName: "病例 8：被當成 IHA 的焦蟲",
    keywords: "焦蟲 Babesia atovaquone 沖繩",
    snippet: "沒看抹片就當 IHA"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "lgl", sectionName: "病例 2：貓腸道大顆粒淋巴球淋巴瘤",
    keywords: "LGL 淋巴瘤 COPLA 腸穿孔",
    snippet: "第二意見"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "myeloma", sectionName: "病例 3：貓多發性骨髓瘤",
    keywords: "骨髓瘤 單株性 IgG",
    snippet: "單株性高球蛋白"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "lymphoma", sectionName: "病例 4：臘腸犬多中心型淋巴瘤第 5 期",
    keywords: "淋巴瘤 淋巴球正常 第 5 期",
    snippet: "生病但淋巴球正常"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "all", sectionName: "病例 5：淋巴母細胞",
    keywords: "淋巴母細胞 骨髓癆 T 細胞",
    snippet: "看起來像小淋巴球"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "mct", sectionName: "病例 6：內臟肥大細胞瘤",
    keywords: "嗜酸性球 肥大細胞 結腸",
    snippet: "血中肥大細胞"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "cavalier", sectionName: "病例 7：騎士犬的假性血小板減少",
    keywords: "騎士犬 大血小板 拔牙",
    snippet: "假性血小板減少"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "nrima", sectionName: "病例 9：貓非再生性 IHA",
    keywords: "非再生性 IHA 骨髓 Coombs 血清鐵",
    snippet: "骨髓紅血球系增生"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "fiv", sectionName: "病例 10：FIV 貓的嗜中性球減少與腎淋巴瘤",
    keywords: "FIV 嗜中性球減少 腎淋巴瘤 prednisolone",
    snippet: "抗生素 72 小時無效就做骨髓"
  },
  {
    subject: "研討會", week: null, weekTitle: "血液抹片判讀病例集",
    url: "研討會/血液抹片判讀病例集.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 病例",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "abstract", sectionName: "重點摘要",
    keywords: "咳嗽 二尖瓣 心雜音 pimobendan",
    snippet: "心因性咳嗽可能被過度診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "cough", sectionName: "心因性咳嗽",
    keywords: "咳嗽 左心房擴大 LA/Ao 肺水腫 氣道",
    snippet: "只有極嚴重的左心房擴大才和咳嗽明顯相關"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "b2", sectionName: "B2 期 MMVD 的次分期評分",
    keywords: "MINE B2 LVIDDN 次分期",
    snippet: "MINE Score 2 移除 FS"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "diuretic", sectionName: "利尿劑",
    keywords: "furosemide torsemide D 期 難治性",
    snippet: "狗 8 mg/kg/day、貓 6 mg/kg/day"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "newdrugs", sectionName: "新藥與應用進展",
    keywords: "SGLT2 dapagliflozin pimobendan ARNI Entresto",
    snippet: "從 ACEI 換 ARNI 要有洗除期"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓心臟病診斷與治療新知",
    url: "研討會/犬貓心臟病診斷與治療新知.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 心臟",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "abstract", sectionName: "重點摘要",
    keywords: "糖尿病 貓 SGLT2 Happy Cat",
    snippet: "Treat the patient, not just the glucose"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "species", sectionName: "同一疾病、兩個物種",
    keywords: "糖尿病 緩解 葡萄糖毒性 β 細胞",
    snippet: "狗胰島素缺乏、貓像第二型"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "prediabetes", sectionName: "貓糖尿病前期",
    keywords: "糖尿病前期 果糖胺",
    snippet: "還沒有公認的診斷切點"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "sglt2", sectionName: "SGLT2 抑制劑",
    keywords: "SGLT2 EDKA BHB 酮體",
    snippet: "重點是選對病患"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "cgm", sectionName: "連續血糖監測",
    keywords: "CGM 低血糖 組織間液",
    snippet: "看模式與趨勢"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "dka", sectionName: "DKA",
    keywords: "DKA 鉀 磷 胰島素",
    snippet: "不是只把血糖降下來"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "resistance", sectionName: "控制不佳不等於胰島素阻抗",
    keywords: "胰島素阻抗 保存 生長激素過多 肢端肥大",
    snippet: "先查實務因素"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓糖尿病的轉型",
    url: "研討會/犬貓糖尿病的轉型.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 糖尿病",
    snippet: "5 題情境問答"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "PPN 配製順序",
    url: "技術操作與SOP/PPN配製順序.html", section: "overview", sectionName: "一句話版",
    keywords: "PPN TPN 腸外營養 配製順序 胺基酸 脂肪 葡萄糖 脂肪栓塞 破乳 LRS NaCl",
    snippet: "胺基酸 → 脂肪 → 葡萄糖；脂肪碰到濃葡萄糖會破乳、脂肪栓塞"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "PPN 配製順序",
    url: "技術操作與SOP/PPN配製順序.html", section: "check", sectionName: "注意事項",
    keywords: "LRS 鈣 磷 沉澱 creaming cracking 黃色油滴 避光 24 小時 專用管路 再餵食症候群 反彈性低血糖",
    snippet: "稀釋不用 LRS、鈣磷分開、黃色油滴丟掉、管路專用、慢慢加慢慢減"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "calculator", sectionName: "一般藥物（算法說明）",
    keywords: "死腔 延長管 1.5 VTBI 針筒幫浦 稀釋 填管 沖管 Acetylcysteine",
    snippet: "原液量×倍數＝推到，＋預留 2 mL＝總量，÷倍數＝抽原液"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "calculator", sectionName: "一般藥物",
    keywords: "計算器 Acetylcysteine Pantoprazole VTBI 速率 原液抽量",
    snippet: "選藥物輸入體重，算抽量、VTBI、速率"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "drugs", sectionName: "常用針劑稀釋表",
    keywords: "Enrofloxacin Baytril Vitamin K1 Calcium gluconate Pantoprazole Acetylcysteine Famotidine 稀釋 給藥時間",
    snippet: "常用針劑的原液、稀釋倍數、最短給藥時間與注意事項"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "cri", sectionName: "心臟/一般藥物 CRI",
    keywords: "CRI Dopamine Dobutamine Metoclopramide 腸胃蠕動 止吐 Furosemide Lasix mg/kg/h 1 mL/h µg/kg/min 恆速輸注 速率 心臟藥物",
    snippet: "配一支針筒讓 1 mL/h ＝ X µg/kg/min，劑量與速率互換"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "ref", sectionName: "常見體重的劑量概念",
    keywords: "劑量概念 10 kg 5 kg 貓 4 kg Meropenem Acetylcysteine Dobutamine 量級 防呆",
    snippet: "常見體重大約抽多少、打多少，避免差到好幾倍"
  },
  {
    subject: "技術操作與SOP", week: null, weekTitle: "上群藥物劑量計算機",
    url: "技術操作與SOP/針筒幫浦稀釋給藥與延長管死腔計算.html", section: "er", sectionName: "急救",
    keywords: "急救 CPR Epinephrine Atropine Diazepam Midazolam 直腸 癲癇 過敏性休克 反轉劑 RECOVER",
    snippet: "輸入體重直接看各急救藥要抽幾 mL；上群常用急救用藥＋其他參考"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "abstract", sectionName: "重點摘要",
    keywords: "CIE 飲食試驗 免疫抑制 PLE",
    snippet: "CIE 是排除性診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "overview", sectionName: "定義、致病機轉與分型",
    keywords: "FRE MrMRE IRE NRE PLE 菌叢失衡",
    snippet: "食物反應型 55–65%"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "approach", sectionName: "臨床評估",
    keywords: "CIBDAI CCECAI 大腸性腹瀉 黑便 品種",
    snippet: "腹瀉嚴重不等於疾病嚴重"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "diagnostics", sectionName: "血檢、糞檢與超音波",
    keywords: "白蛋白 鈷胺素 NLR 梨形鞭毛蟲 TLI 皮質醇 高回音條紋",
    snippet: "基礎皮質醇 >2 µg/dL 可排除艾迪森氏症"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "endoscopy", sectionName: "內視鏡與組織病理",
    keywords: "內視鏡 切片 淋巴管擴張 組織病理",
    snippet: "開始免疫抑制前應該切片"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "strategy", sectionName: "治療策略",
    keywords: "step up step down 處置流程",
    snippet: "先切片再加強治療"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "fre", sectionName: "食物反應型與 PLE 的飲食",
    keywords: "水解蛋白 新蛋白 超低脂 約克夏",
    snippet: "2 週 CAI 下降 <25% 算反應不足"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "are", sectionName: "抗生素反應型",
    keywords: "metronidazole tylosin 抗生素 菌叢",
    snippet: "抗生素不再是例行步驟"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "ire", sectionName: "類固醇／免疫抑制劑反應型",
    keywords: "prednisolone cyclosporine chlorambucil azathioprine",
    snippet: "prednisolone 2 mg/kg/day 3–6 週後減量"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "nre", sectionName: "無反應型",
    keywords: "膽酸性腹瀉 cholestyramine 鈷胺素 VSL#3 糞便移植 SOD",
    snippet: "無反應時問三件事"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "monitoring", sectionName: "治療目標與長期預後",
    keywords: "預後 白蛋白 臨床緩解",
    snippet: "PLE 目標白蛋白 ≥2.0 g/dL"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬慢性發炎性腸病的實務診治",
    url: "研討會/犬慢性發炎性腸病的實務診治.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "abstract", sectionName: "重點摘要",
    keywords: "結節 廔管 感染 免疫抑制 細胞學",
    snippet: "型態不是診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "history", sectionName: "步驟 2：病患特徵、病史與暴露",
    keywords: "德國狼犬 波斯 孢子絲菌 室內",
    snippet: "室內飼養不代表沒有環境暴露"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "cytology", sectionName: "步驟 3：細胞學優先",
    keywords: "細胞學 化膿性肉芽腫 嗜酸性",
    snippet: "細胞學陰性不能排除感染"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "tests", sectionName: "步驟 4：進一步檢查",
    keywords: "深層切片 培養 PCR 抗酸 隱球菌",
    snippet: "深層切片優於表面拭子"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "bacterial", sectionName: "細菌性的怪病",
    keywords: "分枝桿菌 諾卡氏菌 放線菌 癤腫症",
    snippet: "同一位置復發要做影像與組織採樣"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "fungal", sectionName: "黴菌、卵菌、藻類與寄生蟲",
    keywords: "腐霉菌 孢子絲菌 假足菌腫 原藻 利什曼",
    snippet: "卵菌以手術為核心"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "therapy", sectionName: "抗菌、抗黴菌與免疫調節治療",
    keywords: "itraconazole cyclosporine azathioprine 藥敏",
    snippet: "貓避免 azathioprine"
  },
  {
    subject: "研討會", week: null, weekTitle: "皮膚結節、膿瘍與廔管的診斷思路",
    url: "研討會/皮膚結節膿瘍與廔管的診斷思路.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 皮膚",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓皮膚科急症",
    url: "研討會/犬貓皮膚科急症.html", section: "abstract", sectionName: "重點摘要",
    keywords: "皮膚急症 紅旗 壞死性筋膜炎",
    snippet: "辨認警訊、先穩定"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓皮膚科急症",
    url: "研討會/犬貓皮膚科急症.html", section: "redflags", sectionName: "紅旗",
    keywords: "紅旗 水腫 黏膜 紫斑 疼痛",
    snippet: "疼痛和外觀不成比例"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓皮膚科急症",
    url: "研討會/犬貓皮膚科急症.html", section: "approach", sectionName: "初步評估、病史與型態推理",
    keywords: "止痛 藥物 美容 型態",
    snippet: "前幾週的藥物暴露特別重要"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓皮膚科急症",
    url: "研討會/犬貓皮膚科急症.html", section: "conditions", sectionName: "各種皮膚急症",
    keywords: "SJS TEN 壞死性筋膜炎 美容後癤腫症 綠膿桿菌 嗜酸性 肝皮症候群",
    snippet: "避免 fluoroquinolone"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓皮膚科急症",
    url: "研討會/犬貓皮膚科急症.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "5 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬行為問題與費洛蒙",
    url: "研討會/犬行為問題與費洛蒙.html", section: "abstract", sectionName: "重點摘要",
    keywords: "DAP 行為",
    snippet: "DAP 不是通用答案"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬行為問題與費洛蒙",
    url: "研討會/犬行為問題與費洛蒙.html", section: "dap", sectionName: "犬安撫費洛蒙",
    keywords: "DAP 母犬 CBD 擴散器",
    snippet: "沒有無效安慰劑組"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬行為問題與費洛蒙",
    url: "研討會/犬行為問題與費洛蒙.html", section: "assessment", sectionName: "從複雜行為到臨床假設",
    keywords: "多軸評估 分離相關問題 情緒",
    snippet: "描述不是診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬行為問題與費洛蒙",
    url: "研討會/犬行為問題與費洛蒙.html", section: "situations", sectionName: "五個臨床情境",
    keywords: "幼犬 就醫 坐車 煙火 分離",
    snippet: "嚴重恐慌需要事件計畫"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬行為問題與費洛蒙",
    url: "研討會/犬行為問題與費洛蒙.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 行為",
    snippet: "4 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "abstract", sectionName: "重點摘要",
    keywords: "貓 行為 費洛蒙 F3",
    snippet: "多數問題沒進到病歷"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "prevalence", sectionName: "行為問題有多常見",
    keywords: "焦慮 攻擊 亂大小便 抓",
    snippet: "英國病歷只記錄 2.7%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "taiwan", sectionName: "台灣養貓型態的改變",
    keywords: "台灣 公寓 多貓 室內",
    snippet: "貓首次多於狗"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "risk", sectionName: "影響行為問題的因素",
    keywords: "貓砂盆 豐富化 處罰 衝突",
    snippet: "能選擇、能掌控最有助福祉"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "scent", sectionName: "氣味在貓生活中的角色",
    keywords: "群體氣味 噴尿 犁鼻器 F3",
    snippet: "核心區域的親和標記"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "synthetic", sectionName: "合成費洛蒙的成分",
    keywords: "CAP F3 貓薄荷 油酸",
    snippet: "F3 是四種脂肪酸混合"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "roles", sectionName: "合成費洛蒙的三個角色",
    keywords: "噴尿 貓間攻擊 新貓 擴散器",
    snippet: "氣味為基礎的重新引入"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓行為問題與費洛蒙",
    url: "研討會/貓行為問題與費洛蒙.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 貓行為",
    snippet: "4 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "abstract", sectionName: "重點摘要",
    keywords: "化療 AAHA ANC nadir",
    snippet: "看 ANC，不看白血球總數"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "diagnosis", sectionName: "臨床腫瘤診斷流程",
    keywords: "FNA 細胞學 切片 PARR 流式 間葉性",
    snippet: "同一顆腫塊連抽兩次不具診斷性就換方法"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "staging", sectionName: "分期與新興檢測",
    keywords: "淋巴結 分期 液態切片 BRAF",
    snippet: "淋巴結靠細胞學分期"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "modalities", sectionName: "三種化療模式",
    keywords: "節拍式 toceranib cyclophosphamide 催吐",
    snippet: "MTD、節拍式、TKI"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "safety", sectionName: "劑量、人員與飼主安全",
    keywords: "BSA PPE 72 小時 懷孕",
    snippet: "給藥前六格檢核"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "extravasation", sectionName: "藥物外滲",
    keywords: "外滲 dexrazoxane hyaluronidase vincristine doxorubicin",
    snippet: "停止輸注、勿再推液體、回抽"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "grading", sectionName: "副作用分級與 nadir",
    keywords: "VCOG ANC nadir BAG",
    snippet: "nadir 約第 7 天"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "neutropenia", sectionName: "嗜中性球低下與抗生素",
    keywords: "發燒 低下 enrofloxacin marbofloxacin 減量",
    snippet: "低下合併發燒＝住院"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "gi", sectionName: "嘔吐、腹瀉與食慾",
    keywords: "maropitant ondansetron metronidazole mirtazapine",
    snippet: "不要反射性開 metronidazole"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "specific", sectionName: "藥物特異性毒性",
    keywords: "lomustine 出血性膀胱炎 rabacfosadine 西高地",
    snippet: "cyclophosphamide 病患要排尿檢"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "support", sectionName: "排程式預防與支持治療",
    keywords: "備用藥 疼痛 營養 生食",
    snippet: "副作用管理是排程出來的"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "communication", sectionName: "轉診、復發與溝通",
    keywords: "救援 CHOP 復發 緩和",
    snippet: "換一個藥不等於重來一次"
  },
  {
    subject: "研討會", week: null, weekTitle: "從診斷到化療：家醫科的腫瘤照護",
    url: "研討會/從診斷到化療-家醫科的腫瘤照護.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 化療",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "淋巴癌 CHOP 類固醇 T-zone",
    snippet: "先採樣，再用類固醇"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "forms", sectionName: "疾病輪廓：三軸定位",
    keywords: "多中心型 消化道型 縱隔 惰性 DLBCL",
    snippet: "三軸都清楚，治療是選擇"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "cytology", sectionName: "從腫大的淋巴結到細胞學",
    keywords: "FNA 下頜 唾液腺 芽細胞",
    snippet: "避開下頜淋巴結"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "immuno", sectionName: "免疫型態",
    keywords: "流式 PARR IHC CD45 黃金獵犬",
    snippet: "PARR 陰性不能排除"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "staging", sectionName: "分期與高血鈣",
    keywords: "WHO 亞分期 高血鈣 PTHrP 離子鈣",
    snippet: "免疫型態優先於完整影像"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "steroid", sectionName: "已經用過類固醇",
    keywords: "類固醇 預後",
    snippet: "和劑量天數無關"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "feline_dx", sectionName: "貓：低惡性度消化道型 vs 慢性腸病",
    keywords: "內視鏡 全層切片 鈷胺素",
    snippet: "治療性診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "dog_tx", sectionName: "犬多中心型：一線方案",
    keywords: "CHOP vincristine doxorubicin THOP LHOP temozolomide",
    snippet: "CHOP-19 與 CHOP-25 結果相近"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "execution", sectionName: "每次給藥前的檢查與副作用處置",
    keywords: "ANC 血小板 lomustine 出血性膀胱炎 L-asparaginase",
    snippet: "ANC ≥1,500 而且血小板 ≥50,000"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "tcell", sectionName: "T 細胞型與惰性淋巴癌",
    keywords: "LOPP procarbazine T-zone 觀察",
    snippet: "非惰性 T 細胞型 LOPP 是合理首線"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "relapse", sectionName: "復發、救援與新藥",
    keywords: "rabacfosadine verdinexor 救援 PD",
    snippet: "治療中惡化就換機轉不同的藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "cat_tx", sectionName: "貓淋巴癌的治療",
    keywords: "chlorambucil 鼻腔型 放療 腎臟型 cytarabine",
    snippet: "口服方案就能做得很好"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "prognosis", sectionName: "預後因子與飼主溝通",
    keywords: "亞分期 轉診",
    snippet: "中位數不是保證"
  },
  {
    subject: "研討會", week: null, weekTitle: "犬貓淋巴癌的診斷與治療",
    url: "研討會/犬貓淋巴癌的診斷與治療.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題 淋巴癌",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "abstract", sectionName: "重點摘要",
    keywords: "肥大細胞瘤 MCT FNA Kiupel",
    snippet: "處置前先 FNA"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "biology", sectionName: "生物學與臨床行為",
    keywords: "組織胺 肝素 Darier KIT 沙皮",
    snippet: "偽裝高手"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "cytology", sectionName: "FNA 與細胞學",
    keywords: "diphenhydramine Diff-Quik toluidine",
    snippet: "細胞學不是分級"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "grading", sectionName: "組織病理分級",
    keywords: "Patnaik Kiupel 皮下型 Thompson mitotic",
    snippet: "兩套系統要一起用"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "prognostic", sectionName: "預後 panel 與部位",
    keywords: "Ki67 AgNOR c-kit 口吻",
    snippet: "mitotic count 最可靠"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "staging", sectionName: "臨床分期",
    keywords: "WHO 分期 buffy coat 肝脾抽吸",
    snippet: "犬不建議 buffy coat"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "nodes", sectionName: "前哨淋巴結與 HN 分類",
    keywords: "前哨淋巴結 HN2 HN3 Weishaar Lipiodol",
    snippet: "HN2 不等於要化療"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "surgery", sectionName: "手術邊界與不完全切除",
    keywords: "比例性邊界 筋膜 HTFM",
    snippet: "HTFM <2 mm 比照不完全切除"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "rt_chemo", sectionName: "放射治療與化學治療",
    keywords: "vinblastine lomustine 放療 前導性",
    snippet: "誠實說明證據不完整"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "toceranib", sectionName: "標靶治療",
    keywords: "toceranib Palladia c-kit",
    snippet: "c-kit 不能預測反應"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "support", sectionName: "控制去顆粒化",
    keywords: "famotidine omeprazole diphenhydramine 黑便",
    snippet: "口服 diphenhydramine 生體可用率低"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "feline", sectionName: "貓的肥大細胞瘤",
    keywords: "貓 脾臟 切脾 腸道 硬化型 Sabattini",
    snippet: "切脾 856 vs 342 天"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "taiwan", sectionName: "台灣現場與尚未上市的選項",
    keywords: "Stelfonta tigilanol gilvetmab 許可證",
    snippet: "toceranib 已有台灣許可證"
  },
  {
    subject: "研討會", week: null, weekTitle: "破解犬貓肥大細胞瘤",
    url: "研討會/破解犬貓肥大細胞瘤.html", section: "quiz", sectionName: "練習題",
    keywords: "練習題",
    snippet: "6 題情境問答"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "abstract", sectionName: "重點摘要",
    keywords: "骨肉瘤 截肢 carboplatin X 光",
    snippet: "截肢＋carboplatin＋多模式止痛是台灣最務實的標準方案"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "biology", sectionName: "認識骨肉瘤",
    keywords: "肺轉移 體型 絕育",
    snippet: "病灶在局部，疾病在全身"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "signs", sectionName: "臨床表現",
    keywords: "跛行 NSAID 病理性骨折",
    snippet: "NSAID 效果越來越短是重要線索"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "imaging", sectionName: "X 光判讀與鑑別診斷",
    keywords: "Codman 骨膜反應 骨溶解 鑑別",
    snippet: "破壞性骨病灶不能單靠影像區分腫瘤與感染"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "cytology", sectionName: "FNA＋ALP 染色與切片",
    keywords: "ALP 染色 細胞學 切片 超音波導引",
    snippet: "FNA 加 ALP 染色準確度與切片相當"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "staging", sectionName: "分期",
    keywords: "胸腔 CT 淋巴結 尿液",
    snippet: "三張胸腔 X 光；CT 只在會改變決定時做"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "prognosis", sectionName: "預後判讀與溝通",
    keywords: "ALP 肱骨 預後因子 統合分析",
    snippet: "ALP 是討論的起點，不是治療的門檻"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "local", sectionName: "局部控制",
    keywords: "截肢 保肢 SBRT 緩和性放療",
    snippet: "先問三個問題再選局部控制"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "chemo", sectionName: "全身治療",
    keywords: "carboplatin doxorubicin Selmic Skorupski",
    snippet: "carboplatin 300 mg/m² IV q21d × 4–6"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "pain", sectionName: "疼痛控制與飼主衛教",
    keywords: "gabapentin amantadine bedinvetmab",
    snippet: "NSAID 持續使用＋多模式止痛"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "metastatic", sectionName: "轉移期與免疫治療",
    keywords: "losartan toceranib 轉移灶切除 免疫治療",
    snippet: "高劑量 losartan＋toceranib 臨床獲益率 50%"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "feline", sectionName: "貓的骨肉瘤",
    keywords: "貓 截肢 軟骨肉瘤 轉移率",
    snippet: "貓多數單靠手術即可長期控制"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "taiwan", sectionName: "台灣臨床現場",
    keywords: "台灣 pamidronate zoledronate 轉診",
    snippet: "台灣做得到與做不到的治療"
  },
  {
    subject: "研討會", week: null, weekTitle: "看懂犬貓骨肉瘤",
    url: "研討會/看懂犬貓骨肉瘤.html", section: "cases", sectionName: "病例討論",
    keywords: "黃金 拉布拉多 轉移灶切除",
    snippet: "三個病例的處置思路"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "abstract", sectionName: "重點摘要",
    keywords: "HCM B1 B2",
    snippet: "說 HCM 之前先排除擬表型"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "prevalence", sectionName: "種類與盛行率",
    keywords: "CatScan 盛行率 780",
    snippet: "健康貓 15% 有心臟病，96% 是 HCM"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "congenital", sectionName: "先天性心臟病",
    keywords: "VSD 二尖瓣發育不良 PPDH",
    snippet: "小 VSD 雜音大聲預後好"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "phenotypes", sectionName: "五種表現型",
    keywords: "RCM DCM ARVC NSCM 6 mm",
    snippet: "ACVIM 2020 表現型分類"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "staging", sectionName: "HCM 分期",
    keywords: "B1 B2 左心房 奔馬律 血栓",
    snippet: "B1／B2 以左心房大小切分"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "phenocopies", sectionName: "擬表型",
    keywords: "高血壓 甲狀腺機能亢進 心搏過速 對稱性",
    snippet: "對稱性增厚先想擬表型"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "tmt", sectionName: "暫時性心肌增厚",
    keywords: "TMT 心肌炎 麻醉 Novo Matos",
    snippet: "年輕貓、有誘因、cTnI 高"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的分類分期與擬表型",
    url: "研討會/貓心肌病的分類分期與擬表型.html", section: "workflow", sectionName: "診斷前檢查清單",
    keywords: "T4 血壓 肢端肥大 白袍效應",
    snippet: "≥6 歲測 T4、量血壓"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "abstract", sectionName: "重點摘要",
    keywords: "聽診 奔馬律 NT-proBNP 超音波",
    snippet: "病史與理學檢查最有價值"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "history", sectionName: "病史",
    keywords: "咳嗽 反常呼吸 鮪魚 鈉",
    snippet: "貓心衰竭不咳嗽"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "exam", sectionName: "理學檢查與聽診",
    keywords: "胸骨 心尖 聽診",
    snippet: "一定要聽胸骨上"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "heartsounds", sectionName: "雜音與第三心音",
    keywords: "奔馬律 第三心音 SAM 雜音",
    snippet: "奔馬律是唯一低頻的第三心音"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "echo", sectionName: "心臟超音波",
    keywords: "超音波 RCM 血栓 異常率",
    snippet: "不同主訴的超音波異常率"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "pocus", sectionName: "床邊超音波",
    keywords: "B 線 LA/Ao Ward",
    snippet: "左心房擴大敏感度 97%、特異度 100%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "troponin", sectionName: "心肌旋轉蛋白",
    keywords: "cTnI troponin 0.24 0.66",
    snippet: "呼吸困難貓 cTnI 切點"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "ntprobnp", sectionName: "NT-proBNP",
    keywords: "NT-proBNP SNAP 敏感度 特異度 270",
    snippet: "SNAP 陰性不能排除"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的診斷",
    url: "研討會/貓心肌病的診斷.html", section: "radiographs", sectionName: "X 光",
    keywords: "VHS VLAS 肺水腫 胸水",
    snippet: "VHS <8.0 不太可能、>9.3 很可能 CHF"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "abstract", sectionName: "重點摘要",
    keywords: "atenolol clopidogrel pimobendan furosemide",
    snippet: "無症狀 HCM 沒有證實能延長存活的藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "atenolol", sectionName: "Atenolol",
    keywords: "atenolol β 阻斷劑",
    snippet: "5 年存活無令人信服的好處"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "acei", sectionName: "ACE 抑制劑",
    keywords: "benazepril ramipril 左心室質量",
    snippet: "ramipril 沒有改變左心室質量"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "rapamycin", sectionName: "Rapamycin",
    keywords: "rapamycin sirolimus RAPACAT Felycin REVEAL",
    snippet: "唯一能逆轉肥厚的藥，存活效益未知"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "thrombo", sectionName: "血栓預防",
    keywords: "clopidogrel rivaroxaban aspirin warfarin dalteparin FATCAT",
    snippet: "clopidogrel 18.75 mg/隻 PO q24h"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "chf", sectionName: "CHF 標準治療",
    keywords: "furosemide enalapril butorphanol 胸腔穿刺",
    snippet: "急性 furosemide 2–4 mg/kg IV"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "acei_chf", sectionName: "CHF 時的 ACEI",
    keywords: "benazepril 151",
    snippet: "隨機雙盲 benazepril 無益"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "diltiazem", sectionName: "Diltiazem",
    keywords: "diltiazem verapamil propranolol",
    snippet: "1991 年研究結果未被重現"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "pimobendan", sectionName: "Pimobendan",
    keywords: "pimobendan 半衰期 LVOT",
    snippet: "只考慮用在嚴重病例"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心肌病的治療",
    url: "研討會/貓心肌病的治療.html", section: "evidence", sectionName: "證據判讀",
    keywords: "樞紐性 安慰劑 雙盲",
    snippet: "替代指標改善不等於存活改善"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心臟病例討論",
    url: "研討會/貓心臟病例討論.html", section: "abstract", sectionName: "重點摘要",
    keywords: "HCM PPDH 昏厥 前縱膈",
    snippet: "四個病例各教一件事"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心臟病例討論",
    url: "研討會/貓心臟病例討論.html", section: "case1", sectionName: "Case 1 B1 HCM",
    keywords: "B1 複查 雜音",
    snippet: "B1 不開藥、每年複查"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心臟病例討論",
    url: "研討會/貓心臟病例討論.html", section: "case2", sectionName: "Case 2 呼吸困難",
    keywords: "前縱膈 胸水 壓縮前胸",
    snippet: "先壓縮前胸"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心臟病例討論",
    url: "研討會/貓心臟病例討論.html", section: "case3", sectionName: "Case 3 PPDH",
    keywords: "PPDH 間皮殘留 手術",
    snippet: "背側間皮殘留是特徵性徵象"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓心臟病例討論",
    url: "研討會/貓心臟病例討論.html", section: "case4", sectionName: "Case 4 腦還是心臟",
    keywords: "心室停頓 缺氧性抽搐 Holter 節律器 sotalol",
    snippet: "像癲癇又像昏厥時先查昏厥"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "abstract", sectionName: "重點摘要",
    keywords: "法鬥 臘腸 IVDE 腹側開槽",
    snippet: "法鬥不是小一號的臘腸"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "terms", sectionName: "名詞",
    keywords: "IVDE IVDP HNPE ANNPE",
    snippet: "擠出與突出要分清楚"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "frenchie", sectionName: "法鬥的不同之處",
    keywords: "法鬥 L4–S3 後凸",
    snippet: "病灶不只在胸腰交界"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "prognosis", sectionName: "預後",
    keywords: "DEEH 深部痛覺 PMM 硬膜外出血",
    snippet: "DEEH 法鬥 41% vs 臘腸 11%"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "recurrence", sectionName: "復發",
    keywords: "復發 腸胃 呼吸",
    snippet: "法鬥術後復發約五成"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "multiple", sectionName: "頸椎多處病變",
    keywords: "腹側開槽 馬爾濟斯 多處",
    snippet: "找出最新的那一個"
  },
  {
    subject: "研討會", week: null, weekTitle: "椎間盤疾病有什麼新知",
    url: "研討會/椎間盤疾病有什麼新知.html", section: "hnpe", sectionName: "水合髓核擠出",
    keywords: "HNPE 雪納瑞 水合髓核",
    snippet: "不一定要開刀"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "abstract", sectionName: "重點摘要",
    keywords: "癲癇 phenobarbital levetiracetam MRI",
    snippet: "先問這是癲癇嗎"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "epidemiology", sectionName: "盛行率與 IVETF",
    keywords: "IVETF 盛行率 特發性",
    snippet: "IVETF 是為狗寫的"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "fars", sectionName: "FARS 與 SLOME",
    keywords: "FARS 聽覺 肌陣攣 伯曼 levetiracetam",
    snippet: "肌陣攣 levetiracetam 93% vs PB 3%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "pd", sectionName: "陣發性運動障礙",
    keywords: "陣發性運動障礙 無麩質 dyskinesia",
    snippet: "清醒、無自律神經症狀"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "etiology", sectionName: "病因與年齡",
    keywords: "結構性 原因不明 年齡 Tier",
    snippet: "5 歲切點準確度 74%"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "workup", sectionName: "檢查策略",
    keywords: "MRI CSF 5–7",
    snippet: ">5–7 歲優先 MRI"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "case", sectionName: "英國短毛貓病例",
    keywords: "叢集 midazolam 英國短毛 cyclosporine",
    snippet: "叢集局部發作合併發燒"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "fhn", sectionName: "海馬迴壞死",
    keywords: "海馬迴 FHN 顳葉 流口水",
    snippet: "口臉部複雜局部發作"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "lgi1", sectionName: "LGI1 邊緣腦炎",
    keywords: "LGI1 VGKC CASPR2 邊緣腦炎",
    snippet: "80% MRI 正常"
  },
  {
    subject: "研討會", week: null, weekTitle: "貓癲癇的診斷與治療新知",
    url: "研討會/貓癲癇的診斷與治療新知.html", section: "asd", sectionName: "抗癲癇藥",
    keywords: "phenobarbital levetiracetam zonisamide imepitoin 血球減少",
    snippet: "PB 76.8% 血球減少"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "abstract", sectionName: "重點摘要",
    keywords: "五軸 CME 轉介",
    snippet: "行為症候群不是診斷"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "mindset", sectionName: "行為的定位",
    keywords: "家中便溺 未被滿足的需求",
    snippet: "把報復換成需求"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "lsh", sectionName: "低緊迫保定",
    keywords: "低緊迫 鯨魚眼 看診前用藥 gabapentin",
    snippet: "硬做不如改天用藥"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "axes", sectionName: "五軸評估",
    keywords: "五軸 特質 生活品質",
    snippet: "行為、特質、健康、環境、功能"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "cme", sectionName: "CME 架構",
    keywords: "ABC 前因 後果 動機",
    snippet: "情境—動機—情緒"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "fae", sectionName: "情緒評估",
    keywords: "恐懼 挫折 疼痛 依附 確認偏誤",
    snippet: "四條證據判斷情緒"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "ethics", sectionName: "倫理原則",
    keywords: "自主 行善 不傷害 正義",
    snippet: "四大倫理原則"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "drugs", sectionName: "藥物",
    keywords: "benzodiazepine 仿單外",
    snippet: "藥物是輔助"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為問題的門診處理與評估架構",
    url: "研討會/行為問題的門診處理與評估架構.html", section: "referral", sectionName: "轉介",
    keywords: "轉介 守門員 訓練師",
    snippet: "評估、風險、治療三種轉介"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "abstract", sectionName: "重點摘要",
    keywords: "疼痛 28–82% 止痛試驗",
    snippet: "行為改變先想疼痛"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "missed", sectionName: "為什麼漏掉",
    keywords: "代償 壓抑 檢查正常",
    snippet: "檢查正常不能排除疼痛"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "types", sectionName: "疼痛來源",
    keywords: "骨關節炎 腸—腦軸 神經病理性 梨形鞭毛蟲",
    snippet: "不只關節"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "trial", sectionName: "止痛試驗",
    keywords: "止痛試驗 行為日誌",
    snippet: "夠長、要記錄、沒反應也不能排除"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "communication", sectionName: "溝通",
    keywords: "兇狗 結紮",
    snippet: "避免只是行為問題"
  },
  {
    subject: "研討會", week: null, weekTitle: "疼痛與行為問題",
    url: "研討會/疼痛與行為問題.html", section: "checklist", sectionName: "檢核表",
    keywords: "檢核表 判若兩狗 睡覺地點",
    snippet: "疼痛—行為檢核表"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "abstract", sectionName: "重點摘要",
    keywords: "遺傳 早期經驗 迷思",
    snippet: "十二個迷思"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m1", sectionName: "遺傳",
    keywords: "品種 毛色 狂怒症候群 品種限制",
    snippet: "看行為不看品種"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m5", sectionName: "社會化",
    keywords: "社會化 敏感期",
    snippet: "不是硬性截止日"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m8", sectionName: "疫苗與社會化",
    keywords: "疫苗 WSAVA 犬小病毒",
    snippet: "有管理的社會化"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m7", sectionName: "支配迷思",
    keywords: "alpha 支配 領導",
    snippet: "攻擊代表群體不穩定"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m9", sectionName: "幼年疼痛",
    keywords: "幼犬 疼痛 偏誤",
    snippet: "從小就有也可能是痛"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m10", sectionName: "創傷",
    keywords: "PTSD 創傷 預測",
    snippet: "現在是什麼在維持"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m11", sectionName: "Littermate syndrome",
    keywords: "littermate 手足 溶小體",
    snippet: "沒有科學證據"
  },
  {
    subject: "研討會", week: null, weekTitle: "行為的遺傳與早期經驗迷思",
    url: "研討會/行為的遺傳與早期經驗迷思.html", section: "m12", sectionName: "流浪動物",
    keywords: "流浪 救援 福利",
    snippet: "成功以福利定義"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "abstract", sectionName: "重點摘要",
    keywords: "AI LLM 血液抹片 離心浮游",
    snippet: "AI 很強但不是萬能"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "coi", sectionName: "利益衝突",
    keywords: "Zoetis Imagyst data on file",
    snippet: "廠商簡報"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "llm", sectionName: "AI vs LLM",
    keywords: "ChatGPT Copilot Perplexity 幻覺",
    snippet: "通用聊天機器人不能判讀細胞學"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "pipeline", sectionName: "訓練與驗證",
    keywords: "precision recall ground truth epoch",
    snippet: "專家標註與資料分池"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "blood", sectionName: "血液抹片",
    keywords: "推片 30° 羽狀緣 貧血",
    snippet: "貧血樣本 40–45°"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "urine", sectionName: "尿液",
    keywords: "尿沉渣 再懸浮 膀胱穿刺 冷藏",
    snippet: "尿量與再懸浮體積要固定"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "cytology", sectionName: "細胞學製片",
    keywords: "福馬林 冷藏 Diff-Quik 染液",
    snippet: "染液每週更換"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "fecal", sectionName: "糞便檢查",
    keywords: "離心浮游 硫酸鋅 梨形鞭毛蟲",
    snippet: "被動浮游可能漏掉一半"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "cases_dog", sectionName: "犬病例",
    keywords: "敗血性腹膜炎 烤肉串 缺鐵 aspirin 皮下肥大細胞瘤",
    snippet: "基本資料一小時內指出方向"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "cases_cat", sectionName: "貓病例",
    keywords: "Heinz 肝脂肪 甲狀腺 脾臟 肥大細胞",
    snippet: "貓脾臟型肥大細胞瘤"
  },
  {
    subject: "研討會", week: null, weekTitle: "AI輔助臨床病理-原理採樣與病例",
    url: "研討會/AI輔助臨床病理-原理採樣與病例.html", section: "cases_derm", sectionName: "皮膚病例",
    keywords: "上皮趨向性淋巴瘤 天疱瘡 嗜酸性斑塊 食物",
    snippet: "皮膚病例的細胞學與切片"
  },
];
