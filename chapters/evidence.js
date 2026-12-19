// Original study notes. Source metadata follows the cited PubMed record.
const evidence = {
 "headache": [
  {
   "title": "Randomized, double-blind, comparative-effectiveness study comparing pulsed radiofrequency to steroid injections for occipital neuralgia or migraine with occipital nerve tenderness.",
   "by": "Steven P Cohen et al.",
   "journal": "Pain",
   "year": 2015,
   "doi": "10.1097/j.pain.0000000000000373",
   "pmid": "26447705",
   "design": "雙盲比較試驗",
   "result": "81 位 ON 或枕神經壓痛的偏頭痛患者，PRF 與類固醇組六週平均枕痛變化為 −2.74 與 −1.38。",
   "limit": "族群混合，其他結局並未同步改善。分開追蹤失能與痛。"
  },
  {
   "title": "11. Cervicogenic headache and occipital neuralgia.",
   "by": "Nicole Lefel et al.",
   "journal": "Pain Pract",
   "year": 2025,
   "doi": "10.1111/papr.13405",
   "pmid": "39219023",
   "design": "臨床綜述",
   "result": "頸源性頭痛與 ON 都可向頭頂放射，文中依來源比較復健、阻斷與射頻選項。",
   "limit": "各術式證據強度不一，先辨認病灶與表型。"
  },
  {
   "title": "Occipital nerve blockade for cervicogenic headache: a double-blind randomized controlled clinical trial.",
   "by": "Zoher M Naja et al.",
   "journal": "Pain Pract",
   "year": 2006,
   "doi": "10.1111/j.1533-2500.2006.00068.x",
   "pmid": "17309715",
   "design": "雙盲安慰劑試驗",
   "result": "頸源性頭痛接受枕神經阻斷後短期痛強與止痛藥需求下降。",
   "limit": "頸源性頭痛也會反應，不能用來確診 ON。"
  },
  {
   "title": "Greater occipital nerve blockade for the preventive treatment of chronic migraine: A randomized double-blind placebo-controlled study.",
   "by": "Debashish Chowdhury et al.",
   "journal": "Cephalalgia",
   "year": 2023,
   "doi": "10.1177/03331024221143541",
   "pmid": "36739512",
   "design": "平行組雙盲試驗",
   "result": "慢性偏頭痛 44 人，lidocaine 相對安慰劑的頭痛日變化差 −4.2 天（95% CI −7.5 至 −0.8）。",
   "limit": "反覆雙側阻斷研究，勿外推單次 ON 治療。"
  },
  {
   "title": "A Randomized, Sham-Controlled Trial of Bilateral Greater Occipital Nerve Blocks With Bupivacaine for Acute Migraine Patients Refractory to Standard Emergency Department Treatment With Metoclopramide.",
   "by": "Benjamin W Friedman et al.",
   "journal": "Headache",
   "year": 2018,
   "doi": "10.1111/head.13395",
   "pmid": "30144034",
   "design": "急診假處置對照",
   "result": "28 位 metoclopramide 後仍痛的偏頭痛患者，雙側阻斷有短期無痛訊號。",
   "limit": "提前收案終止，效果不精確，僅供急性救援問題參照。"
  }
 ],
 "glossopharyngeal": [
  {
   "title": "Microvascular decompression in glossopharyngeal neuralgia: a systematic review and meta-analysis.",
   "by": "Bardia Hajikarimloo et al.",
   "journal": "Acta Neurol Belg",
   "year": 2026,
   "doi": "10.1007/s13760-025-02978-7",
   "pmid": "41428184",
   "design": "統合分析",
   "result": "25 篇共 1,009 人，MVD 後初期完全無痛合併比率 94.2%（95% CI 90.2–97.3%）。",
   "limit": "手術系列有選擇偏差，不能當作未篩選患者的長期成功率。"
  },
  {
   "title": "Glossopharyngeal Neuralgia Treatment Outcomes After Nerve Section, Microvascular Decompression, or Stereotactic Radiosurgery: A Systematic Review and Meta-Analysis.",
   "by": "Victor M Lu et al.",
   "journal": "World Neurosurg",
   "year": 2018,
   "doi": "10.1016/j.wneu.2018.09.042",
   "pmid": "30240868",
   "design": "系統回顧與統合分析",
   "result": "彙整 792 例神經切斷、減壓和放射手術，神經切斷系列的止痛反應較高。",
   "limit": "無直接隨機比較，選擇時需同看永久顱神經缺損。"
  },
  {
   "title": "Efficacy and safety of stereotactic radiosurgery for idiopathic glossopharyngeal neuralgia: A systematic review and meta-analysis.",
   "by": "Jie Zhang et al.",
   "journal": "Clin Neurol Neurosurg",
   "year": 2025,
   "doi": "10.1016/j.clineuro.2025.108878",
   "pmid": "40184818",
   "design": "統合分析",
   "result": "7 篇 79 位患者接受立體定位放射手術，部分難治或復發者仍可獲得緩解。",
   "limit": "小型病例系列、追蹤不一，應討論延遲生效與復發。"
  },
  {
   "title": "Neurovascular conflict patterns in glossopharyngeal neuralgia: a systematic review and meta-analysis of offending vessels and outcomes after microvascular decompression.",
   "by": "Khushal Gupta et al.",
   "journal": "Neurosurg Rev",
   "year": 2026,
   "doi": "10.1007/s10143-026-04587-1",
   "pmid": "43026375",
   "design": "解剖及外科統合分析",
   "result": "19 篇觀察研究、1,000 位 MVD 病人，後下小腦動脈是重要責任血管，可能存在多處衝突。",
   "limit": "僅限接受手術者，MRI 上接觸血管不能單獨確診。"
  },
  {
   "title": "Vago-glossopharyngeal neuralgia: a literature review of neurosurgical experience.",
   "by": "Jianqing Chen et al.",
   "journal": "Acta Neurochir (Wien)",
   "year": 2015,
   "doi": "10.1007/s00701-014-2302-7",
   "pmid": "25526720",
   "design": "外科文獻回顧",
   "result": "比較保留神經的減壓和破壞性處置，強調止痛與下位顱神經功能之間的取捨。",
   "limit": "主要為歷史系列，術前宜記錄吞嚥和發聲。"
  }
 ],
 "cancer": [
  {
   "title": "Use of Opioids for Adults With Pain From Cancer or Cancer Treatment: ASCO Guideline",
   "by": "Judith A Paice et al.",
   "journal": "J Clin Oncol",
   "year": 2023,
   "doi": "10.1200/JCO.22.02198",
   "pmid": "36469839",
   "design": "ASCO 指引",
   "result": "31 篇系統回顧及 16 項 RCT 支持在無禁忌時對中重度癌症或治療相關痛提供 opioid，早期複評。",
   "limit": "適用對象有限，依個別器官功能與副作用滴定。"
  },
  {
   "title": "Breakthrough cancer pain in 2020.",
   "by": "Erik T Løhre et al.",
   "journal": "Curr Opin Support Palliat Care",
   "year": 2020,
   "doi": "10.1097/SPC.0000000000000494",
   "pmid": "32332210",
   "design": "臨床綜述",
   "result": "背景痛控制門檻及突發幅度改變 BTcP 的辨識比例，建議先釐清患者偏好。",
   "limit": "定義異質，跨研究比較要先對齊時間軸。"
  },
  {
   "title": "Opioid analgesics for nociceptive cancer pain: A comprehensive review.",
   "by": "Christina Abdel Shaheed et al.",
   "journal": "CA: a cancer journal for clinicians",
   "year": 2024,
   "doi": "10.3322/caac.21823",
   "pmid": "38108561",
   "design": "綜合回顧",
   "result": "背景癌痛安慰劑對照有限，突發痛的多種 fentanyl 製劑有止痛效益也增加副作用。",
   "limit": "欠缺長期比較，個別製劑的起始條件仍須查仿單。"
  },
  {
   "title": "A network meta-analysis of the efficacy of opioid analgesics for the management of breakthrough cancer pain episodes.",
   "by": "Giovambattista Zeppetella et al.",
   "journal": "J Pain Symptom Manage",
   "year": 2014,
   "doi": "10.1016/j.jpainsymman.2013.05.020",
   "pmid": "23981487",
   "design": "網絡統合分析",
   "result": "部分經黏膜 fentanyl 製劑相對口服 morphine 或安慰劑較快降低突發痛。",
   "limit": "含間接比較，速度差異不能推算等效劑量。"
  },
  {
   "title": "Breakthrough cancer pain: a randomized trial comparing oral transmucosal fentanyl citrate (OTFC) and morphine sulfate immediate release (MSIR).",
   "by": "P H Coluzzi et al.",
   "journal": "Pain",
   "year": 2001,
   "doi": "10.1016/s0304-3959(00)00427-9",
   "pmid": "11240084",
   "design": "隨機交叉比較",
   "result": "接受固定 opioid 的患者中，口腔黏膜 fentanyl citrate 對突發痛的早期止痛優於速放 morphine。",
   "limit": "經篩選和滴定的患者，不能用於未耐受者。"
  }
 ],
 "acute": [
  {
   "title": "Management of Postoperative Pain: A Clinical Practice Guideline From the American Pain Society, the American Society of Regional Anesthesia and Pain Medicine, and the American Society of Anesthesiologists' Committee on Regional Anesthesia, Executive Committee, and Administrative Council.",
   "by": "Roger Chou et al.",
   "journal": "J Pain",
   "year": 2016,
   "doi": "10.1016/j.jpain.2015.12.008",
   "pmid": "26827847",
   "design": "跨學會實證指引",
   "result": "從術前計畫到出院整合多模式止痛、個別化評估及安全監測。",
   "limit": "不同術式與建議的把握度不一，需再對照手術別資料。"
  },
  {
   "title": "Peri-operative pain management in adults: a multidisciplinary consensus statement from the Association of Anaesthetists and the British Pain Society.",
   "by": "Kariem El-Boghdadly et al.",
   "journal": "Anaesthesia",
   "year": 2024,
   "doi": "10.1111/anae.16391",
   "pmid": "39319373",
   "design": "多專科共識",
   "result": "把衛教、功能目標、急性疼痛團隊與出院處方連成手術全程。",
   "limit": "共識無法代替特定術式的效果估計。"
  },
  {
   "title": "Analgesia for Acute Postoperative Pain in Adults: An Integrated Narrative Review of Current Practices and Future Directions.",
   "by": "Vincent Minville et al.",
   "journal": "Anaesth Crit Care Pain Med",
   "year": 2026,
   "doi": "10.1016/j.accpm.2026.102024",
   "pmid": "43172438",
   "design": "成人敘述性回顧",
   "result": "整合恢復室監測下滴定、多模式方案及出院後慢性術後痛風險追蹤。",
   "limit": "屬實務整理，院內流程要符合監測條件。"
  },
  {
   "title": "Perioperative Use of Gabapentinoids for the Management of Postoperative Acute Pain: A Systematic Review and Meta-analysis.",
   "by": "Michael Verret et al.",
   "journal": "Anesthesiology",
   "year": 2020,
   "doi": "10.1097/ALN.0000000000003428",
   "pmid": "32667154",
   "design": "系統回顧與統合分析",
   "result": "281 項試驗、24,682 人，gabapentinoids 的急性止痛差異未達臨床重要程度，暈眩和視覺異常增加。",
   "limit": "跨術式資料，避免例行新增，長期使用者另評估。"
  },
  {
   "title": "High dose glucocorticoids for treatment of postoperative pain: A systematic review of the literature and meta-analysis.",
   "by": "Giulia Laconi et al.",
   "journal": "J Clin Anesth",
   "year": 2024,
   "doi": "10.1016/j.jclinane.2023.111352",
   "pmid": "38091865",
   "design": "RCT 統合分析",
   "result": "47 項試驗、3,943 人，高劑量類固醇對術後 24 小時靜止痛差 −6.18／100 mm（95% CI −8.53 至 −3.83）。",
   "limit": "絕對效益小，不能據此保證特定高風險病人的安全。"
  }
 ],
 "phantom": [
  {
   "title": "The effectiveness of graded motor imagery for reducing phantom limb pain in amputees: a randomised controlled trial.",
   "by": "Katleho Limakatso et al.",
   "journal": "Physiotherapy",
   "year": 2020,
   "doi": "10.1016/j.physio.2019.06.009",
   "pmid": "31992445",
   "design": "隨機試驗",
   "result": "GMI 相比一般復健，截肢患者在六週與六個月有較多疼痛改善。",
   "limit": "樣本小，應追蹤參與度與功能。"
  },
  {
   "title": "A Randomized, Controlled Trial of Mirror Therapy for Upper Extremity Phantom Limb Pain in Male Amputees.",
   "by": "Sacha B Finn et al.",
   "journal": "Front Neurol",
   "year": 2017,
   "doi": "10.3389/fneur.2017.00267",
   "pmid": "28736545",
   "design": "隨機對照試驗",
   "result": "上肢截肢男性接受鏡像治療後，組內疼痛均值從 44.1 降至 27.5 mm，發作時間也下降。",
   "limit": "組內變化不等於組間差，外推至下肢需審慎。"
  },
  {
   "title": "The Efficacy of Graded Motor Imagery and Its Components on Phantom Limb Pain and Disability: A Systematic Review and Meta-Analysis.",
   "by": "Katleho Limakatso et al.",
   "journal": "Can J Pain",
   "year": 2023,
   "doi": "10.1080/24740527.2023.2188899",
   "pmid": "37214633",
   "design": "系統回顧與統合分析",
   "result": "11 篇研究，GMI 可能有益，鏡像相對遮鏡的特異效益仍不明。",
   "limit": "把握度很低，須考慮對照條件及耐受。"
  },
  {
   "title": "Ambulatory continuous peripheral nerve blocks to treat postamputation phantom limb pain: a multicenter, randomized, quadruple-masked, placebo-controlled clinical trial.",
   "by": "Brian M Ilfeld et al.",
   "journal": "Pain",
   "year": 2021,
   "doi": "10.1097/j.pain.0000000000002087",
   "pmid": "33021563",
   "design": "多中心隨機安慰劑對照",
   "result": "既有 PLP 接受六天連續周邊阻斷，四週平均痛 3.0 對 4.5，估計差 1.3（95% CI 0.4–2.2）。",
   "limit": "主要是短期治療效果，無法證實能預防新發 PLP。"
  },
  {
   "title": "Targeted Muscle Reinnervation Treats Neuroma and Phantom Pain in Major Limb Amputees: A Randomized Clinical Trial.",
   "by": "Gregory A Dumanian et al.",
   "journal": "Ann Surg",
   "year": 2019,
   "doi": "10.1097/SLA.0000000000003088",
   "pmid": "30371518",
   "design": "外科隨機試驗",
   "result": "TMR 與傳統神經切除術比較，一年 PLP 變化差 3.4，校正信賴區間跨零，縱向模型較支持 TMR。",
   "limit": "主要分析和次要分析分開解讀，殘肢痛另列。"
  }
 ],
 "lbp": [
  {
   "title": "Trial of Pregabalin for Acute and Chronic Sciatica.",
   "by": "Stephanie Mathieson et al.",
   "journal": "N Engl J Med",
   "year": 2017,
   "doi": "10.1056/NEJMoa1614292",
   "pmid": "28328324",
   "design": "PRECISE 雙盲試驗",
   "result": "209 人隨機，pregabalin 對安慰劑第八週腿痛校正差 0.5（95% CI −0.2 至 1.2），未見優勢。",
   "limit": "適用 sciatica，不能據此否定其他神經病理痛的療效。"
  },
  {
   "title": "Surgical versus non-surgical treatment for sciatica: systematic review and meta-analysis of randomised controlled trials.",
   "by": "Chang Liu et al.",
   "journal": "BMJ (Clinical research ed.)",
   "year": 2023,
   "doi": "10.1136/bmj-2022-070730",
   "pmid": "37076169",
   "design": "系統回顧與統合分析",
   "result": "24 項試驗，部分椎間盤切除患者較快減輕腿痛，組間效益隨追蹤下降。",
   "limit": "證據確定性低，應討論快速復原價值和手術負擔。"
  },
  {
   "title": "Effect of Transforaminal Epidural Corticosteroid Injections in Acute Sciatica: A Randomized Controlled Trial.",
   "by": "Bastiaan C Ter Meulen et al.",
   "journal": "Clin J Pain",
   "year": 2023,
   "doi": "10.1097/AJP.0000000000001155",
   "pmid": "37712323",
   "design": "隨機試驗",
   "result": "急性坐骨神經痛，經椎間孔類固醇注射相對一般照護的腿痛差 −0.96（95% CI −1.83 至 −0.09），其餘共同主要終點多無差異。",
   "limit": "多重結局，不能承諾減少手術。"
  },
  {
   "title": "Imaging strategies for low-back pain: systematic review and meta-analysis.",
   "by": "Roger Chou et al.",
   "journal": "Lancet",
   "year": 2009,
   "doi": "10.1016/S0140-6736(09)60172-0",
   "pmid": "19200918",
   "design": "影像策略統合分析",
   "result": "缺乏嚴重病因線索者，立即影像相對常規照護未改善疼痛或功能。",
   "limit": "警訊患者不在適用範圍，不能延誤急症影像。"
  },
  {
   "title": "ACR Appropriateness Criteria® Low Back Pain: 2021 Update.",
   "by": "Expert Panel on Neurological Imaging",
   "journal": "J Am Coll Radiol",
   "year": 2021,
   "doi": "10.1016/j.jacr.2021.08.002",
   "pmid": "34794594",
   "design": "ACR 適用性指引",
   "result": "無併發症的初發腰痛可先保守照護，警訊或持續症狀會改變影像選擇。",
   "limit": "依臨床情境選檢查，不提供治療比較。"
  }
 ],
 "facet": [
  {
   "title": "Effectiveness of Lumbar Facet Joint Blocks and Predictive Value before Radiofrequency Denervation: The Facet Treatment Study (FACTS), a Randomized, Controlled Clinical Trial.",
   "by": "Steven P Cohen et al.",
   "journal": "Anesthesiology",
   "year": 2018,
   "doi": "10.1097/ALN.0000000000002274",
   "pmid": "29847426",
   "design": "FACTS 隨機試驗",
   "result": "一個月時關節內、內側支與安慰劑組平均痛分數均下降約 0.7，未見持久治療優勢。",
   "limit": "預測 RFA 的價值與注射本身的止痛需分開。"
  },
  {
   "title": "Consensus practice guidelines on interventions for lumbar facet joint pain from a multispecialty, international working group.",
   "by": "Steven P Cohen et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2020,
   "doi": "10.1136/rapm-2019-101243",
   "pmid": "32245841",
   "design": "跨學會共識",
   "result": "以 17 個臨床問題評估腰椎小面關節處置，支持在選擇射頻候選者時重視 MBB。",
   "limit": "陽性門檻與阻斷次數有異議，應明示所採標準。"
  },
  {
   "title": "Effect of Radiofrequency Denervation on Pain Intensity Among Patients With Chronic Low Back Pain: The Mint Randomized Clinical Trials.",
   "by": "Johan W S Juch et al.",
   "journal": "JAMA",
   "year": 2017,
   "doi": "10.1001/jama.2017.7918",
   "pmid": "28672319",
   "design": "MINT 三項實務試驗",
   "result": "681 位慢性下背痛患者，標準化運動加射頻相對運動未達預設臨床重要減痛差。",
   "limit": "多種來源及實務選案，與嚴格雙重阻斷族群有差別。"
  },
  {
   "title": "Randomized trial of radiofrequency lumbar facet denervation for chronic low back pain.",
   "by": "M van Kleef et al.",
   "journal": "Spine (Phila Pa 1976)",
   "year": 1999,
   "doi": "10.1097/00007632-199909150-00013",
   "pmid": "10515020",
   "design": "假處置對照試驗",
   "result": "八週成功人數射頻 10／15、對照 6／16，選案族群見改善訊號。",
   "limit": "小型試驗且定義特定，勿視為所有軸痛效果。"
  },
  {
   "title": "Radiofrequency denervation of lumbar facet joints in the treatment of chronic low back pain: a randomized, double-blind, sham lesion-controlled trial.",
   "by": "Roelof M A W van Wijk et al.",
   "journal": "Clin J Pain",
   "year": 2005,
   "doi": "10.1097/01.ajp.0000120792.69705.c9",
   "pmid": "15951652",
   "design": "雙盲假處置對照",
   "result": "合併主要結局未見射頻優勢，部分主觀改善指標則有差異。",
   "limit": "不可選擇性報告有利的次要結局。"
  }
 ],
 "sij": [
  {
   "title": "Diagnostic Accuracy of Clusters of Pain Provocation Tests for Detecting Sacroiliac Joint Pain: Systematic Review With Meta-analysis.",
   "by": "Tobias Saueressig et al.",
   "journal": "J Orthop Sports Phys Ther",
   "year": 2021,
   "doi": "10.2519/jospt.2021.10469",
   "pmid": "34210160",
   "design": "診斷統合分析",
   "result": "5 篇研究，LR+ 2.13、LR− 0.33。假設檢前 20%，陽性後 35%、陰性後 8%。",
   "limit": "證據把握度很低，陰性較有助降低懷疑。"
  },
  {
   "title": "5. Sacroiliac joint pain.",
   "by": "Karolina Szadek et al.",
   "journal": "Pain Pract",
   "year": 2024,
   "doi": "10.1111/papr.13338",
   "pmid": "38155419",
   "design": "臨床回顧",
   "result": "病史與多項誘發試驗一起判讀，先多模式治療再選擇介入。",
   "limit": "試驗陽性不等同定位關節內來源。"
  },
  {
   "title": "A randomized, placebo-controlled study to assess the efficacy of lateral branch neurotomy for chronic sacroiliac joint pain.",
   "by": "Nilesh Patel et al.",
   "journal": "Pain Med",
   "year": 2012,
   "doi": "10.1111/j.1526-4637.2012.01328.x",
   "pmid": "22299761",
   "design": "隨機假處置對照",
   "result": "經篩選患者接受外側支冷卻射頻，三個月疼痛及功能優於假處置。",
   "limit": "神經阻斷篩選及後續交叉限制外推。"
  },
  {
   "title": "Cooled radiofrequency ablation versus standard medical management for chronic sacroiliac joint pain: a multicenter, randomized comparative effectiveness study.",
   "by": "Steven P Cohen et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2024,
   "doi": "10.1136/rapm-2023-104568",
   "pmid": "37407279",
   "design": "多中心隨機比較",
   "result": "210 人先有關節注射與外側支阻斷反應，三個月冷卻射頻及標準藥物照護反應率 52.3% 與 4.3%。",
   "limit": "非假處置對照，不可外推未經篩選的臀痛。"
  },
  {
   "title": "Sacroiliac joint pain: Prospective, randomised, experimental and comparative study of thermal radiofrequency with sacroiliac joint block.",
   "by": "L Cánovas Martínez et al.",
   "journal": "Rev Esp Anestesiol Reanim",
   "year": 2016,
   "doi": "10.1016/j.redar.2015.08.003",
   "pmid": "26642949",
   "design": "前瞻隨機比較",
   "result": "三種介入在一個月均有緩解，較廣覆蓋的射頻策略在後期仍見改善。",
   "limit": "技術與病例數受限，不足以指定通用處置。"
  }
 ],
 "neuropathy": [
  {
   "title": "Neuropathic pain: an updated grading system for research and clinical practice.",
   "by": "Nanna B Finnerup et al.",
   "journal": "Pain",
   "year": 2016,
   "doi": "10.1097/j.pain.0000000000000492",
   "pmid": "27115670",
   "design": "NeuPSIG 分級修訂",
   "result": "以病史、分布、感覺徵象和病灶檢查逐步建立 possible、probable、definite。",
   "limit": "最高可信層級仍要評估其他共存痛源。"
  },
  {
   "title": "Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis.",
   "by": "Nadia Soliman et al.",
   "journal": "Lancet Neurol",
   "year": 2025,
   "doi": "10.1016/S1474-4422(25)00068-7",
   "pmid": "40252663",
   "design": "更新系統回顧",
   "result": "313 項試驗、48,789 名成人，支持 TCA、α₂δ 配體及 SNRI 為主要一線選項，平均效果有限。",
   "limit": "病因與追蹤長度不同，需逐人重估。"
  },
  {
   "title": "NeuPSIG guidelines on neuropathic pain assessment.",
   "by": "Maija Haanpää et al.",
   "journal": "Pain",
   "year": 2011,
   "doi": "10.1016/j.pain.2010.07.031",
   "pmid": "20851519",
   "design": "評估指引",
   "result": "整合理學檢查、問卷與感覺功能測試，依臨床目的選擇工具。",
   "limit": "篩檢陽性仍須神經解剖定位。"
  },
  {
   "title": "Oral and Topical Treatment of Painful Diabetic Polyneuropathy: Practice Guideline Update Summary: Report of the AAN Guideline Subcommittee.",
   "by": "Raymond Price et al.",
   "journal": "Neurology",
   "year": 2022,
   "doi": "10.1212/WNL.0000000000013038",
   "pmid": "34965987",
   "design": "AAN 實證指引",
   "result": "痛性糖尿病神經病變的 gabapentinoid 效果量 SMD 0.44（95% CI 0.21–0.67），建議療效不足時考慮換類。",
   "limit": "適用糖尿病族群，避免常規 opioid。"
  },
  {
   "title": "Comparison of amitriptyline supplemented with pregabalin, pregabalin supplemented with amitriptyline, and duloxetine supplemented with pregabalin for the treatment of diabetic peripheral neuropathic pain (OPTION-DM): a multicentre, double-blind, randomised crossover trial.",
   "by": "Solomon Tesfaye et al.",
   "journal": "Lancet (London, England)",
   "year": 2022,
   "doi": "10.1016/S0140-6736(22)01472-6",
   "pmid": "36007534",
   "design": "OPTION-DM 交叉試驗",
   "result": "140 人隨機，130 人進入治療路徑，三種序列的疼痛改善相近；單藥不足時合併可能再改善。",
   "limit": "比較的是治療路徑，選擇時應看各藥副作用。"
  }
 ],
 "myalgia": [
  {
   "title": "Progressive exercise compared with best practice advice, with or without corticosteroid injection, for the treatment of patients with rotator cuff disorders (GRASP): a multicentre, pragmatic, 2 × 2 factorial, randomised controlled trial.",
   "by": "Sally Hopewell et al.",
   "journal": "Lancet",
   "year": 2021,
   "doi": "10.1016/S0140-6736(21)00846-1",
   "pmid": "34265255",
   "design": "GRASP 因子試驗",
   "result": "708 人，漸進運動對最佳實務衛教的 12 個月 SPADI 差 −0.66（99% CI −4.52 至 3.20），注射無長期優勢。",
   "limit": "對照也有主動衛教，沒有比較完全不治療。"
  },
  {
   "title": "Rotator Cuff Tendinopathy Diagnosis, Nonsurgical Medical Care, and Rehabilitation: A Clinical Practice Guideline",
   "by": "François Desmeules et al.",
   "journal": "J Orthop Sports Phys Ther",
   "year": 2025,
   "doi": "10.2519/jospt.2025.13182",
   "pmid": "40165544",
   "design": "肩袖臨床指引",
   "result": "針對肌腱病及部分撕裂，將臨床檢查與主動復健、重返功能連結。",
   "limit": "不能直接套用急性完整撕裂。"
  },
  {
   "title": "Overlapping, Masquerading, and Causative Cervical Spine and Shoulder Pathology: A Systematic Review.",
   "by": "Yoshihiro Katsuura et al.",
   "journal": "Global Spine J",
   "year": 2020,
   "doi": "10.1177/2192568218822536",
   "pmid": "32206519",
   "design": "系統回顧",
   "result": "76 篇文章呈現頸椎與肩部病變的重疊、互相模仿及共存；檢查需對照影像。",
   "limit": "異質研究不支持只憑 MRI 定位。"
  },
  {
   "title": "Value of physical tests in diagnosing cervical radiculopathy: a systematic review.",
   "by": "Erik J Thoomes et al.",
   "journal": "Spine J",
   "year": 2018,
   "doi": "10.1016/j.spinee.2017.08.241",
   "pmid": "28838857",
   "design": "診斷系統回顧",
   "result": "五項研究中 Spurling 較有特異性，敏感度有差異。",
   "limit": "單項陰性不足以排除，結合神經學徵象。"
  },
  {
   "title": "2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee.",
   "by": "Sharon L Kolasinski et al.",
   "journal": "Arthritis Rheumatol",
   "year": 2020,
   "doi": "10.1002/art.41142",
   "pmid": "31908163",
   "design": "ACR／AF 指引",
   "result": "膝、髖及手 OA 重視運動、自我管理及依部位選用治療。",
   "limit": "關節部位與共病不同，不應套用同一用藥順序。"
  }
 ],
 "neuraxial": [
  {
   "title": "Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition).",
   "by": "Sandra L Kopp et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2026,
   "doi": "10.1136/rapm-2024-105766",
   "pmid": "39880411",
   "design": "ASRA 第五版",
   "result": "依藥物劑量、藥動學與穿刺類型評估神經軸及深部神經阻斷的出血風險。",
   "limit": "罕見嚴重事件難以隨機試驗，應核對更新及導管移除規則。"
  },
  {
   "title": "Regional anaesthesia in patients on antithrombotic drugs: Joint ESAIC/ESRA guidelines.",
   "by": "Sibylle Kietaibl et al.",
   "journal": "Eur J Anaesthesiol",
   "year": 2022,
   "doi": "10.1097/EJA.0000000000001600",
   "pmid": "34980845",
   "design": "ESAIC／ESRA 聯合指引",
   "result": "區分深部與淺表可壓迫技術，依藥物、腎功能及操作情境評估時間。",
   "limit": "臨床研究有限，整體把握度低；不可僅憑超音波縮短間隔。"
  },
  {
   "title": "American Society of Regional Anesthesia and Pain Medicine Local Anesthetic Systemic Toxicity checklist: 2020 version.",
   "by": "Joseph M Neal et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2021,
   "doi": "10.1136/rapm-2020-101986",
   "pmid": "33148630",
   "design": "ASRA 危機清單",
   "result": "2020 版整理局麻藥全身毒性辨識、呼救、復甦與脂肪乳劑處置。",
   "limit": "屬緊急認知輔助，實際處置使用現行完整清單。"
  },
  {
   "title": "Ultrasound guidance versus anatomical landmarks for neuraxial anaesthesia in adults.",
   "by": "Yuto Makino et al.",
   "journal": "Cochrane Database Syst Rev",
   "year": 2025,
   "doi": "10.1002/14651858.CD014964.pub2",
   "pmid": "40421607",
   "design": "Cochrane 系統回顧",
   "result": "首次成功分析納入 50 項研究、5,205 人，超音波對體表標誌 RR 1.40（95% CI 1.29–1.52）。",
   "limit": "首次成功增加不能證明罕見重症下降。"
  },
  {
   "title": "Lumbar Neuraxial Ultrasound for Spinal and Epidural Anesthesia: A Systematic Review and Meta-Analysis.",
   "by": "Anahi Perlas et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2016,
   "doi": "10.1097/AAP.0000000000000184",
   "pmid": "25493689",
   "design": "系統回顧與統合分析",
   "result": "腰椎超音波可協助辨認椎間節段、估算深度和減少技術困難。",
   "limit": "操作者經驗及姿勢影響估測，影像不是固定深度處方。"
  }
 ],
 "lumbar": [
  {
   "title": "Anatomy and anaesthesia of the lumbar somatic plexus.",
   "by": "I W Sim et al.",
   "journal": "Anaesth Intensive Care",
   "year": 2004,
   "doi": "10.1177/0310057X0403200204",
   "pmid": "15957714",
   "design": "解剖回顧",
   "result": "比較腰神經叢與骨性標誌、肌肉及不同阻斷路徑的相對關係。",
   "limit": "傳統標誌只供空間理解，個人深度需另判讀。"
  },
  {
   "title": "A Human Cadaveric Study on Anatomical Variations in Formation and Branching Pattern of Lumbar Plexus.",
   "by": "Ritubhi Mehta et al.",
   "journal": "Ann Afr Med",
   "year": 2026,
   "doi": "10.4103/aam.aam_1568_26",
   "pmid": "43171429",
   "design": "屍體研究",
   "result": "80 側神經叢中 3 側為 prefixed（3.75%），可見節段變化。",
   "limit": "單一標本群，不能直接當成臨床族群發生率。"
  },
  {
   "title": "Lumbar plexus and psoas major muscle: not always as expected.",
   "by": "Lukas Kirchmair et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2008,
   "doi": "10.1016/j.rapm.2007.07.016",
   "pmid": "18299090",
   "design": "解剖研究",
   "result": "63 側中 61 側神經叢位於腰大肌內，2 側整體在肌後。",
   "limit": "屍體位置不直接預測局麻藥實際擴散。"
  },
  {
   "title": "Ultrasound with neurostimulation compared with ultrasound guidance alone for lumbar plexus block: A randomised single blinded equivalence trial.",
   "by": "Vanlapa Arnuntasupakul et al.",
   "journal": "Eur J Anaesthesiol",
   "year": 2018,
   "doi": "10.1097/EJA.0000000000000736",
   "pmid": "29135692",
   "design": "隨機等效性試驗",
   "result": "超音波合併刺激與單用超音波的平均總麻醉時間不同，差異仍在研究預定等效界值內。",
   "limit": "等效界值針對時間，不能據此宣稱神經傷害風險相等。"
  },
  {
   "title": "Lumbar plexus block reduces pain and blood loss associated with total hip arthroplasty.",
   "by": "R D Stevens et al.",
   "journal": "Anesthesiology",
   "year": 2000,
   "doi": "10.1097/00000542-200007000-00021",
   "pmid": "10861154",
   "design": "隨機手術研究",
   "result": "髖關節置換合併腰叢阻斷組較少需要術中追加 fentanyl，早期術後疼痛較低。",
   "limit": "年代與多模式背景不同，需另評估現代替代術式。"
  }
 ],
 "sacral": [
  {
   "title": "Surgical anatomy of the sciatic nerve: A meta-analysis.",
   "by": "Krzysztof A Tomaszewski et al.",
   "journal": "J Orthop Res",
   "year": 2016,
   "doi": "10.1002/jor.23186",
   "pmid": "26856540",
   "design": "解剖統合分析",
   "result": "45 篇、7,068 下肢，單束由梨狀肌下方離開占 85.2%（95% CI 78.4–87.0%）。",
   "limit": "解剖變異的比例不能當作症候群盛行率。"
  },
  {
   "title": "Sciatic Nerve Variants and the Piriformis Muscle: A Systematic Review and Meta-Analysis.",
   "by": "Frideriki Poutoglidou et al.",
   "journal": "Cureus",
   "year": 2020,
   "doi": "10.7759/cureus.11531",
   "pmid": "33354475",
   "design": "系統回顧與統合分析",
   "result": "整理坐骨神經與梨狀肌的多種相對路徑，典型單幹肌下型最常見。",
   "limit": "變異可無症狀，需比對理學檢查。"
  },
  {
   "title": "Anatomical Variation of the Pudendal Nerve and Related Structures.",
   "by": "Junjie Yang et al.",
   "journal": "Eur Urol Open Sci",
   "year": 2026,
   "doi": "10.1016/j.euros.2026.01.015",
   "pmid": "41705166",
   "design": "解剖文獻回顧",
   "result": "陰部神經 S2–4 的來源、分支和鄰近韌帶關係有變異，可影響卡壓假說。",
   "limit": "解剖可能性仍需臨床驗證。"
  },
  {
   "title": "Ultrasound guidance improves the success of sciatic nerve block at the popliteal fossa.",
   "by": "Anahi Perlas et al.",
   "journal": "Reg Anesth Pain Med",
   "year": 2008,
   "doi": "10.1016/j.rapm.2007.10.010",
   "pmid": "18433678",
   "design": "隨機比較",
   "result": "膕窩坐骨神經阻斷超音波組與刺激組成功率 89.2% 和 60.6%，操作時間相近。",
   "limit": "依研究技術及成功定義解讀，不代表所有操作者。"
  },
  {
   "title": "A randomized comparison between bifurcation and prebifurcation subparaneural popliteal sciatic nerve blocks.",
   "by": "De Q H Tran et al.",
   "journal": "Anesth Analg",
   "year": 2013,
   "doi": "10.1213/ANE.0b013e31828a73be",
   "pmid": "23492960",
   "design": "盲性評估隨機試驗",
   "result": "分叉處與分叉近端策略成功率約 85–88%，組間差 95% CI −14% 至 19%。",
   "limit": "區間仍寬，無顯著差異不能當作完全等效。"
  }
 ],
 "dermatomes": [
  {
   "title": "An evidence-based approach to human dermatomes.",
   "by": "M W L Lee et al.",
   "journal": "Clin Anat",
   "year": 2008,
   "doi": "10.1002/ca.20636",
   "pmid": "18470936",
   "design": "解剖證據回顧",
   "result": "比較不同皮節圖來源，凸顯皮節重疊與個體差異。",
   "limit": "圖譜描述代表區域，不宜畫成絕對邊界。"
  },
  {
   "title": "Pain patterns and descriptions in patients with radicular pain: does the pain necessarily follow a specific dermatome?",
   "by": "Donald R Murphy et al.",
   "journal": "Chiropr Osteopat",
   "year": 2009,
   "doi": "10.1186/1746-1340-17-9",
   "pmid": "19772560",
   "design": "臨床觀察研究",
   "result": "169 人、226 條神經根，頸根痛超過三分之二不遵循標準皮節，S1 較常符合。",
   "limit": "疼痛圖與感覺缺損圖測量不同現象。"
  },
  {
   "title": "Reliability and Diagnostic Accuracy of Standard Dermatomes and Myotomes for Determining the Pathologic Level in Surgically Verified Patients With Cervical Radiculopathy.",
   "by": "Chul Gie Hong et al.",
   "journal": "Neurospine",
   "year": 2022,
   "doi": "10.14245/ns.2244194.097",
   "pmid": "36597659",
   "design": "手術驗證研究",
   "result": "227 人有 142 人符合典型皮節，肌節可分析的 110 人中 74 人符合。",
   "limit": "選擇了手術患者，C5–6 節段變異尤其要注意。"
  },
  {
   "title": "Musculoskeletal mimics of lumbosacral radiculopathy.",
   "by": "Emma A Bateman et al.",
   "journal": "Muscle Nerve",
   "year": 2025,
   "doi": "10.1002/mus.28106",
   "pmid": "38726566",
   "design": "臨床回顧",
   "result": "髖關節、肌腱、肌筋膜等病變可表現為疑似腰薦根病變。",
   "limit": "存在肌骨痛不排除共存神經病變。"
  },
  {
   "title": "Clinical predictors of EMG-confirmed cervical and lumbosacral radiculopathy.",
   "by": "Ali Hassan et al.",
   "journal": "Can J Neurol Sci",
   "year": 2013,
   "doi": "10.1017/s0317167100013767",
   "pmid": "23419571",
   "design": "電診斷轉介研究",
   "result": "200 人的臨床表徵對 EMG 陽性的預測力不同，肌力與反射等客觀異常有助選案。",
   "limit": "EMG 對純感覺或早期病變有限。"
  }
 ],
 "peripheral": [
  {
   "title": "Evidence-based guideline: Neuromuscular ultrasound for the diagnosis of ulnar neuropathy at the elbow.",
   "by": "Steven J Shook et al.",
   "journal": "Muscle Nerve",
   "year": 2022,
   "doi": "10.1002/mus.27460",
   "pmid": "34921428",
   "design": "AANEM 指引",
   "result": "四項 Class I 研究支持肘部尺神經直徑或截面積輔助確認及定位卡壓。",
   "limit": "量測部位與姿勢要一致，需與臨床相符。"
  },
  {
   "title": "Ultrasound Diagnosis of Upper Extremity Peripheral Entrapment Neuropathies: A Narrative Review.",
   "by": "James E Gardner et al.",
   "journal": "JBJS Rev",
   "year": 2024,
   "doi": "10.2106/JBJS.RVW.24.00099",
   "pmid": "39348474",
   "design": "影像綜述",
   "result": "上肢神經超音波可補充局部解剖、壓迫與即時動態資訊。",
   "limit": "多種卡壓仍缺一致量測門檻。"
  },
  {
   "title": "Sonographic evaluation of common peroneal neuropathy in patients with foot drop.",
   "by": "Thomas H Grant et al.",
   "journal": "J Ultrasound Med",
   "year": 2015,
   "doi": "10.7863/ultra.34.4.705",
   "pmid": "25792587",
   "design": "病例系列",
   "result": "21 位腓總神經病變足下垂患者的影像示例，示範沿神經追查病灶。",
   "limit": "有症狀選案，不能估算篩檢準確度。"
  },
  {
   "title": "Diagnostic accuracy of ultrasound and MR imaging in peroneal neuropathy: A prospective, single-center study.",
   "by": "Christophe Oosterbos et al.",
   "journal": "Muscle Nerve",
   "year": 2024,
   "doi": "10.1002/mus.28187",
   "pmid": "38934723",
   "design": "診斷研究",
   "result": "22 位患者及 38 位對照，MRI 截面積存在組間差，閱片者變異限制應用。",
   "limit": "影像異常不直接等於功能預後。"
  },
  {
   "title": "Fibular (peroneal) neuropathy.",
   "by": "Timothy John Benstead",
   "journal": "Handbook of clinical neurology",
   "year": 2024,
   "doi": "10.1016/B978-0-323-90108-6.00008-9",
   "pmid": "38697737",
   "design": "臨床專章",
   "result": "以臨床分布、電診斷及影像區分腓神經損傷位置，提醒排除腫塊。",
   "limit": "屬專家整理，恢復不佳應重新評估結構因素。 "
  }
 ],
 "basics": [
  {
   "title": "Central sensitization: a generator of pain hypersensitivity by central neural plasticity.",
   "by": "Alban Latremoliere et al.",
   "journal": "J Pain",
   "year": 2009,
   "doi": "10.1016/j.jpain.2009.06.012",
   "pmid": "19712899",
   "design": "機轉回顧",
   "result": "中樞突觸可塑性、受體運輸和抑制改變可提高對輸入的反應。",
   "limit": "機轉證據無法單獨診斷患者。"
  },
  {
   "title": "The concept of nociplastic pain-where to from here?",
   "by": "Eva Kosek",
   "journal": "Pain",
   "year": 2024,
   "doi": "10.1097/j.pain.0000000000003305",
   "pmid": "39560415",
   "design": "概念回顧",
   "result": "Nociplastic pain 提供傷害感受改變的描述框架，也指出分型仍缺個別化檢測。",
   "limit": "可有混合機轉，避免僅憑正常影像分類。"
  },
  {
   "title": "Meta-analysis of neural systems underlying placebo analgesia from individual participant fMRI data.",
   "by": "Matthias Zunhammer et al.",
   "journal": "Nat Commun",
   "year": 2021,
   "doi": "10.1038/s41467-021-21179-3",
   "pmid": "33654105",
   "design": "個體資料統合分析",
   "result": "20 篇、603 位健康參與者，等刺激下安慰劑相關腦反應呈小幅、分散變化。",
   "limit": "實驗誘發痛的群體效應無法直接作個人預測。"
  },
  {
   "title": "A meta-analysis of brain mechanisms of placebo analgesia: consistent findings and unanswered questions.",
   "by": "Lauren Y Atlas et al.",
   "journal": "Handb Exp Pharmacol",
   "year": 2014,
   "doi": "10.1007/978-3-662-44519-8_3",
   "pmid": "25304525",
   "design": "神經影像統合分析",
   "result": "區分期待與接受刺激時的活動，調控與痛覺網路均有參與。",
   "limit": "峰值座標不能推論因果方向。"
  },
  {
   "title": "Placebo Effects on the Neurologic Pain Signature: A Meta-analysis of Individual Participant Functional Magnetic Resonance Imaging Data.",
   "by": "Matthias Zunhammer et al.",
   "journal": "JAMA Neurol",
   "year": 2018,
   "doi": "10.1001/jamaneurol.2018.2017",
   "pmid": "30073258",
   "design": "個體資料統合分析",
   "result": "20 項研究、603 人，安慰劑對 Neurologic Pain Signature 的效應較主觀止痛小。",
   "limit": "與另一項個體資料分析有樣本重疊，不能當成兩次獨立複驗。"
  }
 ]
};
