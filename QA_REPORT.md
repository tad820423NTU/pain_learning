# Pain Study Room｜品質稽核與驗收

## 2026-12-19｜全目錄版本

- Node.js 讀入正式腳本，通過 26 個主題、295 個單元、130 題、125 張研究卡、32 個圖例位置的結構檢驗。共 30 個不同來源圖檔，重複引用按位置計。
- 以記憶體頁面逐一執行 97 個檢視、871 個閱讀畫面。檢查案例選項與解釋、舊版筆記、匯入索引、互動節點及文獻卡數量。
- 新版瀏覽器測試詳見 [GitHub Actions](https://github.com/tad820423ntu/pain_learning/actions)。既有報告中的數字僅對應各次版本。
- 台灣法規篇以《管制藥品管理條例》及食藥署 111 年 1 月 13 日版指引為主要依據。明示規範層級、適用對象、藥品及版本，分別處理個人遺失與機構減損。
- 核對部分原始論文、指引、藥品標示與圖例來源，並區分證據與應用限制。仍需專業人員逐條複核所有數值、外部影像及治療建議。法規和給付請於使用時再查最新版。未核對教科書全文，亦未修改私人 Notion 內容。

## 歷史版本

## 2026-12-05｜Cervical Plexus 與 Brachial Plexus

- **Scope/coverage**：兩篇各 10 章 Notion 正文、10×4 interactive steps、6 個可展開 Anatomy Atlas、5 篇連 DOI original paper cards、5 題考試情境題/隱藏答案；Notion 兩篇回讀 10/6/5/5，狀態待精讀、掌握度未評估。
- **Cross-topic safety**：cervical C1–C4 與 phrenic C3–C5、brachial C5–T1，分別呈現 upper limb cutaneous overlap（C3–C4 supraclavicular、T2 intercostobrachial）與 block coverage differences；避免 cervical supraclavicular cutaneous vs brachial supraclavicular approach 同名混淆。
- **Key evidence**：Jarvis 2023 BJA Educ `10.1016/j.bjae.2022.11.008`；Opperer 2022 RAPM `10.1136/rapm-2021-102851`（45 patients, superficial/intermediate/deep phrenic excursion），Riazi 2008 BJA `10.1093/bja/aen229`（5 vs 20 mL ISB），Kim 2019 Anesthesiology `10.1097/ALN.0000000000002841`（STB vs ISB）。各 paper card 都有研究方法、結果、限制及臨床意義。
- **Current QA**：已擴充 browser smoke test 並保留原有 285 項；新的兩篇各測 10 個環節 × 3 viewport，共預計 **345 checks**。首次驗收因 test 嘗試直接進入未開放的閱讀階段失敗，已只修正測試步進，不改產品設計。2026-12-05 run #47467740458 已完成 **345 通過、0 失敗**，並驗證新舊課程可正常導航。
- **Limitations**：部分 anatomy variations 未引入 frequency，因缺乏可靠 denominator；未取得 Bonica 原書全文，不宣稱逐頁核對或原圖授權。尚未完成臨床專家全面逐句審核，也未測真實患者情境／所有設備瀏覽器。

---

## 2026-11-20｜七個主題五篇原始文章的呈現更新

- **範圍**：CRPS、PHN、Trigeminal Neuralgia、Fibromyalgia、PSPS Type 2／FBSS、Myofascial Pain Syndrome、Opioid tolerance & OIH；每章五篇，**共 35 篇**。
- **原始來源**：依既有 Notion「一直複習」之各章 Paper 1–5 證據卡擷取完整文章標題、作者、期刊年份、研究方法、關鍵結果及限制。所有 DOI 使用網站原本的五篇連結，**未更換任何文章或 DOI**；另對數篇最新原文做抽查。
- **版型**：七章原本第二階段的「延伸五篇 DOI」改為可摺疊文章卡，顯示研究類型、文章標題、完整 bibliographic heading、重點與限制、原文 DOI。只新增 `paper-collection` 範圍的 CSS；其他學習內容、步驟、機轉、個人筆記、進度鍵及 Notion 未更動。Taiwan Opioid Regulation、Pain Neurobiology 原樣保留。
- **自動化驗證**：GitHub Actions [run #44702850600](https://github.com/tad820423NTU/pain_learning/actions/runs/44702850600)，**285 項通過，0 失敗**。涵蓋舊版 180 項，以及 7 主題 × 3 viewport × 5 類文章檢查。第一輪曾因 CRPS 統計字元 `P < 0.001` escape 不當造成 JS 語法錯誤；已修復並重測通過。
- **限制**：自動化瀏覽器測試使用 in-memory localStorage shim，不能代替正式網址上的所有裝置測試。文獻顯示重排**並非醫學全文的重新驗證**，仍需獨立臨床專家與最新藥品仿單複核。

---

## 2026-11-20｜Mechanism Atlas 排版統一

- **問題來源**：PHN/CRPS 使用具兩欄樣式的 `.mechanism-grid`；較新 TN、PSPS、Fibromyalgia、MPS、OIH、Taiwan regulation 使用未設定 grid 的 `.mechanism-map`，因此按鈕呈現不整齊的單欄清單。
- **修正範圍**：只調整共用 CSS，兩種 class 現在共用 grid spacing/兩欄等寬樣式；新增機轉按鈕自動顯示 01–06 編號。桌機和平板為 2×3，窄手機（≤520px）採 1×6 以維持可讀性。保留 active/hover/focus 狀態及 detail panel。
- **實際 QA**：2026-11-20 GitHub Actions [run #44686563119](https://github.com/tad820423NTU/pain_learning/actions/runs/44686563119) 已回報 **180 項通過、0 項失敗**。除原 156 項之外，新增八個 mechanism/policy atlas × 三個 viewport 的 geometry checks，確認欄數、等寬、行列對齊。
- **內容保護**：未修改任何章節的醫學文字、機轉解說、Notion 正文或閱讀進度鍵。這次是視覺與操作回歸測試，**不是重新進行醫學準確性驗證**。
- **限制**：CI 使用獨立 Chromium 測試環境與 localStorage 模擬，不等於已在所有真實瀏覽器或 GitHub Pages 網域完成跨裝置實測。

---

## 2026-11-15｜Opioid tolerance & OIH / Taiwan Opioid Regulation

- **Notion read-back**：OIH 12 專題章、法規與國際比較 13 章，兩篇均為六個獨立機轉／規範節點、5份核對來源卡、5題四選一病例含 5 個答案摺疊，待精讀、掌握度未評估。公開網站 OIH 12×4、Taiwan regulation 13×4 learning stages。
- **Bonica source grounding**：OIH 以 Bonica 5th Ch5 descending RVM/PAG（pp369–370）、Ch32 tolerance/dependence/OIH（pp1528–1533）及 opioid rotation/pharmacology 章節為基礎；不直接重製教科書全文。
- **OIH verified evidence**：Fletcher 2014 27 trials/1494 people，24h postoperative morphine SMD 0.70 (95% CI 0.37–1.02) DOI:10.1093/bja/aeu137；Wilson 2021 clinical review DOI:10.2217/pmt-2020-0105；2024 mouse HCN2 DOI:10.1523/JNEUROSCI.1368-23.2023；Trøstheim 2024 39 studies / 1385 OUD patients + 741 control DOI:10.1001/jamapsychiatry.2024.2176，cold tolerance difference cannot prove opioid causality；Darnall 2026 EMPOWER 562 people DOI:10.7326/ANNALS-25-04784，patient-centered taper not OIH-specific proof。
- **Legal/policy source hierarchy**：Taiwan Controlled Drugs Act (https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030010)，Articles 7/8/10/16/24/28/32；TFDA 2022-01-13 revised noncancer refractory pain guideline in official 2025 compendium，100 mg MEDD review reference, not statutory cap；14/15/7 prescription days, conditional 28/30, 4-month committee + case reporting, 6-month consent。Compare CDC 2022 DOI:10.15585/mmwr.rr7103a1 ≥50 MME reassessment，Canada 2017 DOI:10.1503/cmaj.170363 initiation <90 recommended/<50 suggested，NICE NG193 chronic primary pain no opioid initiation。Clinical guideline ≠ Taiwanese law。
- **Cross-chapter consistency**：OIH cannot be inferred solely from higher dose or worsening pain; distinguish tolerance, physical dependence, OUD and withdrawal. Regulation 100mg is different from opioid risk and from conversion table; no medication schedule/product authorization/insurance assumption without live local verification.
- **Important unresolved**：all Taiwan product-specific TFDA labels, NHIA reimbursement, legal agency updates after 2026-11-15, detailed procedural/high-dose exceptions, and independent medical/legal expert line-by-line review NOT performed. Public preview only.
- **Technical smoke**：new 156-check Playwright suite covers desktop/tablet/mobile, nine courses and all six new mechanisms; pending observed GitHub Actions result. Uses in-memory browser storage shim, does not prove real live multi-browser storage fidelity.

---


## 2026-11-15｜PSPS Type 2 與 Myofascial Pain Syndrome

- **Notion 內容完整度**：兩篇各 12 章、6 條 Mechanism Atlas、5 篇核心文獻、5 題含摺疊答案，狀態待精讀。網站兩篇各 12×4 學習階段，六個互動機轉；保留其他五篇。
- **PSPS2 證據**：Bonica 5th Ch75；Christelis 2021 doi:10.1093/pm/pnab015；van de Minkelis 2024 doi:10.1111/papr.13379；Kumar PROCESS 2007 doi:10.1016/j.pain.2007.07.028（leg pain responder 48% vs 9%，non-sham CMM comparator）；Traeger 2023 Cochrane doi:10.1002/14651858.CD014789.pub2（broader low back pain, sham at 6mo）及 Shanthanna 2023 doi:10.1136/rapm-2022-104097（trial selection guidance）。不可混為一個 PICO。
- **MPS 證據**：Bonica 5th Ch35；Fernández-de-Las-Peñas/Dommerholt Delphi 2018 doi:10.1093/pm/pnx207；Rathbone 2017 palpation κ=0.452 (CI 0.364–0.540) doi:10.1097/AJP.0000000000000459；Kietrys 2013 DN SR doi:10.2519/jospt.2013.4668；Debrosse 2022 injectate review doi:10.1016/j.inpm.2022.100076；Chen 2025 8 RCTs / 470 subjects, no important DN vs active physical modalities advantage doi:10.1016/j.jbmt.2025.08.015。Chen 原摘要的 CI 正負號/排序不自洽，避免自行修正引用。
- **醫學限制**：台灣 TFDA 仿單劑量／適應症逐項審查、侵入治療的全部術式風險及全篇獨立醫師逐句審閱尚未完成。網站僅為 public preview。
- **技術檢查**：新版 Playwright 120 項（3 viewport × 38 + 6 static）已通過，0 失敗；run #43703695323，測試用 in-memory localStorage shim，不等同於正式網域完整實測。

---

## 2026-11-14 TN / Fibromyalgia 新增章節驗收

- Notion 兩頁均已 read-back：各 12 章、5 篇核心文獻、5 題四選一臨床題（含 5 個答案摺疊）、6 條詳解機轉，status=待精讀。未更改使用者掌握度。
- 公開網站：新課程 chapters/tn.js、chapters/fibro.js，各 12×4 學習階段與六個可點選的 pathophysiology nodes，原有 CRPS、PHN、Pain neurobiology 保留。
- 首頁 5 個可用主題、21 個規劃中主題。新深連結 #/topic/tn、#/topic/fibro。
- **技術 QA 已驗證**：2026-11-14 GitHub Actions / Playwright with Chromium 實際執行 **84 項通過、0 項失敗**，見 [工作流程 run #43557712527](https://github.com/tad820423NTU/pain_learning/actions/runs/43557712527)；測試包括三種 viewport、CRPS/PHN 原有流程、TN/FM 各 12 模組與 6 機轉、首頁搜尋、進度鍵、JS errors、排版。CI 以 isolated browser + in-memory localStorage shim 運行，因此不代表已完成正式 GitHub Pages 網址上的真實跨裝置／跨瀏覽器測試。
- **醫學準確性重點查核**：ICHD-3 clinical TN、classical TN 的 morphological NVC 要求、MRI 高解析檢查及 CBZ/OXC 治療定位；2025 TN 非隨機五年 cohort 的失訪偏差；FM 2016 WPI/SSS+4/5 regions、EULAR exercise strong-for、2016 pregabalin 與 2018 SNRI 的效益及副作用。引用 DOI 見 Notion 各章。
- **未完成高風險驗證**：臺灣 TFDA／本地仿單各藥品核准適應症與完整劑量調整、特定神經毀損技術選病及風險、每一醫學敘述的原始文獻逐句對照、外部醫師專家覆核。公開頁面保留教育試讀標示，不可宣稱全篇臨床驗證通過。
- 體例跨章一致性：四階段先閱讀後測驗、英文臨床專業術語優先、proposed mechanism 與確定性療效分開描述，TN／FM 的「central sensitization」不與 neuropathic / nociplastic classification 混為一談。

---

# Pain Study Room｜初版品質稽核

**日期：2026-11-05**  
**狀態：可供公開試讀的教學原型。不是經同儕審查的完整醫學教材。**

## 0. 2026-11-05 主題首頁升級驗收（最新版）

- **66 項 Playwright / Chromium 測試通過、0 失敗**，實際結果見 [`qa-results.json`](qa-results.json)，可透過 [`tests/smoke_test.py`](tests/smoke_test.py) 重跑。測試以 1440 px 桌機、768 px 平板、390 px 手機三種 viewport 執行。
- 新增真正的**主題首頁**，確認 3 個可學習主題與 23 個規劃中主題（總計 26），搜尋與分類篩選正常。
- 四步驟排版：桌機 1×4、手機 2×2，等寬且無水平溢出。CRPS 12 單元、PHN 13、Pain neurobiology 4，CRPS／PHN 各有 6 個可切換機轉節點。
- 路由 `#/topic/crps` / `#/topic/phn`、從主題返回首頁，以及再回原章節的操作通過。
- **進度/筆記相容性測試**：比對既有 key 名稱未變，並在非網路測試頁注入 **in-memory localStorage shim** 驗證切換時不丟筆記。此項**不等於已在正式 GitHub Pages 瀏覽器確認跨重新整理的真實 localStorage**。實際部署後仍建議抽查。
- 用原始 release ZIP 逐段比較，`crpsModules`、`phnModules`、`fundamentalsModules` 的教材資料**完全未更動**。本次改版是導覽及版面更新，不宣稱新增或完成醫學全文審核。
- 未發現 JavaScript runtime errors、重複 DOM IDs 或公開的私人 Notion 連結。
- **發布狀態**：GitHub `main` 寫入和 Pages build / deploy 另行核對，未確認前不能宣稱上線成功。

## 1. 網站功能及排版

- 原始公開試讀版曾通過 **31** 項自動化測試；**最新主題首頁版為 66 通過、0 失敗**，詳見本報告第 0 節及 [`qa-results.json`](qa-results.json)。
- 1440 px 桌機顯示四個等寬的學習流程，行為正常。
- 390 px 行動裝置顯示 2×2 的流程格，不產生水平溢出。
- CRPS 12 modules、PHN 13 modules、兩組各 6 個 mechanism buttons，切換成功。
- 主題圖書館、概念分段導航、臨床機轉面板能正常操作。
- 沒有發現瀏覽器 JavaScript runtime error。
- 公開版本不含私人 Notion 頁面網址或可見的個人身分識別資訊。
- 測試未涵蓋所有作業系統、無障礙驗證、網路攻擊測試或所有瀏覽器。

## 2. 醫學高影響量化證據交叉核對

以下僅是**指定重點聲明的查核**，並不代表教材每句話已驗證。

| 主題 | 核對的資料 | 結果 | 來源 |
| --- | --- | --- | --- |
| CRPS | Budapest clinical sensitivity 0.99、specificity 0.68；1994 IASP specificity 0.41 | 符合原文摘要 | [Harden et al. 2010](https://pubmed.ncbi.nlm.nih.gov/20493633/) |
| CRPS | ACCURATE 下肢 CRPS/causalgia，DRG vs SCS 3 個月 success 81.2% vs 55.7%，12 個月 74.2% vs 53.0% | 符合原文，不能外推所有部位／病因 | [Deer et al. 2017](https://pubmed.ncbi.nlm.nih.gov/28030470/) |
| CRPS | Bisphosphonates 11 RCT/754 人；短期 MD −10.0/100（CI −18.9 至 −1.1），low certainty | 符合 2026 研究摘要 | [Ferraro et al. 2026](https://pubmed.ncbi.nlm.nih.gov/41397259/) |
| CRPS | 2022 practical diagnostic and treatment guidelines, DOI | DOI/出版資訊正確 | [Harden et al. 2022](https://pubmed.ncbi.nlm.nih.gov/35687369/) |
| CRPS | NEJM 2025 Clinical Practice；most patients improve within 18 months | 符合摘要，非個體康復保證 | [Goebel 2025](https://www.nejm.org/doi/full/10.1056/NEJMcp2415752) |
| PHN | Pregabalin 300mg/day PHN ≥50% responder NNTB 5.3（CI 3.9–8.1）；600mg/day 3.9（3.1–5.5） | 符合 Cochrane 原文 | [Derry et al. 2019](https://doi.org/10.1002/14651858.CD007076.pub3) |
| PHN | ZOE-70 ≥70 歲 HZ efficacy 89.8%；pooled PHN efficacy 88.8%（CI 68.7–97.1） | 符合原文。此為 primary prevention efficacy，非治療效果 | [Cunningham et al. 2016](https://pubmed.ncbi.nlm.nih.gov/27626517/) |
| PHN | 2026 Korean Pain Society refractory PHN guideline | DOI、作者與出版資訊核對 | [Kang et al. 2026](https://pubmed.ncbi.nlm.nih.gov/41887754/) |
| PHN | 2026 mechanisms/stratified management narrative review | DOI、作者與研究類型核對 | [Tang & Zhao 2026](https://pubmed.ncbi.nlm.nih.gov/42377991/) |

## 3. 仍需進一步醫學審核的內容

- 所有藥物的臺灣適應症、TFDA 仿單、renal dose adjustment、特殊族群使用與現行疫苗政策，仍需做本地化逐項查核。
- CRPS steroid、ketamine、bisphosphonate 等非一致性用藥的研究方案、off-label 情境及 contraindications，尚未完成完整 dose-level 稽核。
- PHN 各種神經阻斷、PRF、SCS/DRG、BTX-A 的研究比較與推薦強度，應逐項對照原始 PICO；不同 neuropathic pain 疾病不可直接外推。
- 部分 glial、P2X4/BDNF、central sensitization 細節由模型與機轉研究支持，不能當作所有病人的確定分子病因。
- 每一個句子與來源的段落對照尚未全面完成。**自我驗證不能替代醫師/專家複核。**

## 4. 結論

**技術功能與主題呈現已通過本次自動化測試；關鍵文獻數字已做來源交叉驗證。** 目前宜標示「公開試讀版」，後續在臨床處置相關內容及引用深度完成逐篇稽核後，再升級為正式驗證版。