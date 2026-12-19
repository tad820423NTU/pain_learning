'use strict';
const esc = val=>String(val).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(label,url)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const pad=n=>String(n).padStart(2,'0');
const tabulate=(heads,rows)=>`<div class="table-scroll" tabindex="0"><table><thead><tr>${heads.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
const clinicalTitles=['Definition & classification','Epidemiology & risk','Mechanism atlas','Clinical phenotype','Diagnostic strategy','Differential diagnosis','Rehabilitation & prevention','Pharmacology','Interventional management','Follow-up & prognosis'];
const atlasTitles=['Region & landmarks','Roots & branches','Anatomical variations','Motor & sensory map','Lesion localization','Imaging & ultrasound','Regional anesthesia & safety','Clinical integration'];
const procTitles=['Indications','Anatomy & context','Target identification','Clinical evaluation','Diagnostic reasoning','Safety & selection','Technical principles','Evidence in practice'];
const groups=['全部','疾病','解剖','介入技術','藥理學','醫學法規','神經科學'];
const kindNames={'疾病':'Clinical Monograph','解剖':'Anatomy Atlas','介入技術':'Interventional Atlas','藥理學':'Pharmacology','醫學法規':'Clinical Law','神經科學':'Pain Neuroscience'};
const ids=catalog.map(t=>t.id);
const topic=id=>catalog.find(x=>x.id===id);
const names={crps:'從區域性疼痛回到功能重建',phn:'從病毒再活化到神經病理性疼痛',tn:'三叉神經痛的表型、影像與決策',psps:'脊椎手術後再定位',fibro:'廣泛疼痛、疲倦與睡眠',mps:'從激痛點到轉移痛',oih:'耐受、戒斷與痛覺過敏',reg:'台灣非癌慢痛的管制藥品規範',cervical:'從 C1–4 到頸部筋膜層次',brachial:'從 C5–T1 到上肢神經阻斷',basics:'從傷害感受、腦網路到安慰劑止痛',lumbar:'腰大肌、髖關節與伸膝肌群',sacral:'梨狀肌、坐骨神經與骨盆底',dermatomes:'皮節、肌節與反射的交叉定位',peripheral:'以保留功能反推周邊神經損傷'};
const sourceLinks={reg:lawLinks,basics:[['下行 α₂ 調控','https://pubmed.ncbi.nlm.nih.gov/?term=Spinal+alpha2+adrenoceptors+and+neuropathic+pain+modulation']],cervical:[['頸叢與皮支','https://pmc.ncbi.nlm.nih.gov/articles/PMC9845551/'],['阻斷與分層','https://pmc.ncbi.nlm.nih.gov/articles/PMC6078883/'],['相鄰解剖','https://pmc.ncbi.nlm.nih.gov/articles/PMC7719858/']],brachial:[['Interscalene','https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-interscalene-brachial-plexus-block/'],['Supraclavicular','https://nysora.com/regional-anesthesia/topics/regional-anesthesia-for-specific-surgical-procedures/upper-extremity-regional-anesthesia-for-specific-surgical-procedures/anesthesia-and-analgesia-for-elbow-and-forearm-procedures/ultrasound-guided-supraclavicular-brachial-plexus-block/'],['Infraclavicular','https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-infraclavicular-brachial-plexus-block/'],['Axillary','https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-axillary-brachial-plexus-block/']]};
function articles(id){
 return `<details class="paper-collection"><summary>展開五篇核心文獻</summary><div class="paper-collection-body">${evidence[id].map((p,i)=>`<article class="paper-card">
 <div class="paper-card-heading"><span class="paper-index">PAPER ${pad(i+1)}</span><span class="paper-type">${esc(p.design)}</span></div>
 <h4 class="paper-title">${esc(p.title)}</h4><p class="paper-meta">${esc(p.by)} · ${esc(p.journal)} · ${p.year}</p>
 <p class="paper-finding"><strong>研究與結果　</strong>${esc(p.result)}</p><p class="paper-limits"><strong>限制與應用　</strong>${esc(p.limit)}</p>
 <a class="paper-doi" target="_blank" rel="noopener" href="https://doi.org/${esc(p.doi)}">DOI ${esc(p.doi)} ↗</a>　${link('PMID '+p.pmid,'https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/')}</article>`).join('')}</div></details>`;
}
function atlasNodes(id,items){
 return `<div class="mechanism-map">${items.map((s,i)=>{
 const [title,body]=s.split('|'), key=id+'-'+i;
 mechanismDetails[key]={title:pad(i+1)+' · '+esc(title),subtitle:topic(id).subtitle,body:'<p>'+esc(body)+'</p>'};
 return `<button class="mechanism-button" data-mech="${key}">${esc(title)}</button>`;
 }).join('')}</div><div class="mechanism-detail" id="mechanismDetail" aria-live="polite"></div>`;
}
function lesson(row,en){
 const [title,a,b,c,d]=row;
 return {title,en,sub:d,q:title+' ｜ '+en,steps:[a,b,c,d].map((s,i)=>i===3?'<div class="review-box"><b>記住這一點</b><p>'+esc(s)+'</p></div>':'<p>'+esc(s)+'</p>')};
}
function evidenceLesson(id){
 const p=evidence[id];
 return {title:'五篇核心文獻',en:'Evidence & journal club',q:'這份研究能回答什麼問題？',sub:p[0].design+' · '+p[0].journal+' · '+p[0].year,
 steps:[`<p>先比較以下兩個問題，再看另外三篇的資料。</p><ol><li>${esc(p[0].title)}</li><li>${esc(p[1].title)}</li></ol>`,articles(id),
 `<h3>療效或定位如何應用？</h3><p>${esc(p[2].result)}</p><p>${esc(p[2].limit)}</p>`,
 `<div class="review-box"><b>闔書回想</b><p>${esc(p[4].design)}能否直接套用到眼前的病人？</p><p>${esc(p[4].limit)}</p></div>`]};
}
function caseLesson(id){
 return {title:'五題病例與整合',en:'Clinical cases',q:'能以線索說明你的選擇嗎？',sub:topic(id).subtitle,steps:[
 '<p>'+esc(questions[id][0].stem)+'</p>','<ol>'+questions[id].map(x=>'<li>'+esc(x.stem)+'</li>').join('')+'</ol>',
 '<p>選項和解析會依作答逐題顯示。答題不會更動章節閱讀進度。</p>',
 '<p>完成後可以回到這個單元，將容易混淆的線索寫入自己的筆記。</p>']};
}
const questions={};
for(const [id,raw] of Object.entries(caseText)){
 questions[id]=raw.trim().split('\n').map((row,i)=>{
 const [stem,right,b,c,why]=row.split('|'),choices=[b,c],answer=(i*2+ids.indexOf(id)+stem.length)%3;
 choices.splice(answer,0,right);return {stem,choices,answer,why};
 });
}
for(const [id,pack] of Object.entries({reg:PAIN_REG,oih:PAIN_OIH,brachial:PAIN_BRACHIAL,cervical:PAIN_CERVICAL})){
 questions[id]=pack.questions.map(r=>({stem:r.stem||r.q, choices:(r.choices||r.options).map(s=>s.replace(/^[A-D][.、]\s*/,'')),answer:'ABCD'.indexOf(r.answer),why:r.why}));
}
for(const [id,pack] of Object.entries(clinical)){
 const list=pack.lessons.map((r,i)=>lesson(r,clinicalTitles[i]));
 list[2].steps[1]+=atlasNodes(id,pack.nodes);
 topicModules[id]=[...list,evidenceLesson(id),caseLesson(id)];
 names[id]=pack.title;sourceLinks[id]=pack.links||[];
 core[id]=[pack.title,...[0,2,5,8,9].map(i=>pack.lessons[i][i===9?4:1])];
}
for(const [id,rows] of Object.entries(atlasText)){
 const list=rows.map((r,i)=>lesson(r,atlasTitles[i]));
 const map=pathways[id];
 list[1].steps[1]+=atlasNodes(id,map.slice(0,6).map(r=>r[1]+'|'+r[0]+' · '+r.slice(2).join('。')));
 list[3].steps[1]+=tabulate(['主要根別','神經／節段','肌肉與動作','代表皮區'],map.map(r=>r.slice(0,4)));
 topicModules[id]=[...list,evidenceLesson(id),caseLesson(id)];
 core[id]=[names[id],rows[0][1],rows[3][2],rows[4][1],rows[6][2],rows[7][3]];
}
for(const [id,pack] of Object.entries(procedures)){
 const list=pack.lessons.map((r,i)=>lesson(r,procTitles[i]));
 topicModules[id]=[...list,evidenceLesson(id),caseLesson(id)];
 names[id]=pack.title;sourceLinks[id]=pack.links;
 core[id]=[pack.title,...[0,2,4,6,7].map(i=>pack.lessons[i][1])];
}
fundamentalsModules.push(...neuralExtension.map(([title,en,...r])=>lesson([title,...r],en)),evidenceLesson('basics'),caseLesson('basics'));
for(const id of ids){
 const record=core[id];if(record?.[5]&&/^\d+$/.test(record[5]))sourceLinks[id]=[['補充查核 · PMID '+record[5],'https://pubmed.ncbi.nlm.nih.gov/'+record[5]+'/']];
}
const related={
 crps:['neuropathy','basics','phantom'],phn:['neuropathy','dermatomes','oih'],tn:['glossopharyngeal','headache'],glossopharyngeal:['tn','headache'],headache:['cervical','myalgia','tn'],fibro:['basics','mps','myalgia'],mps:['myalgia','fibro'],myalgia:['brachial','mps','dermatomes'],oih:['reg','acute','cancer'],reg:['oih','cancer'],cancer:['reg','neuropathy','neuraxial'],acute:['neuraxial','oih'],phantom:['neuropathy','peripheral'],lbp:['dermatomes','facet','sij','psps'],facet:['sij','lbp','neuraxial'],sij:['facet','sacral','lbp'],neuraxial:['acute','lumbar','brachial'],basics:['crps','fibro','neuropathy'],psps:['lbp','facet','sij'],neuropathy:['peripheral','dermatomes','phn'],lumbar:['sacral','dermatomes','lbp'],sacral:['lumbar','sij','peripheral'],dermatomes:['peripheral','lbp','brachial'],peripheral:['dermatomes','neuropathy','brachial'],cervical:['headache','brachial'],brachial:['cervical','peripheral','myalgia']
};
terms.push(...[
 ['MBB','內側支阻斷','Medial branch block，暫時改變特定後支傳入，判讀應對照活動及時間。'],
 ['RFA','射頻消融','Radiofrequency ablation，治療目的不同於暫時性預測阻斷。'],
 ['SIJ','薦髂關節','Sacroiliac joint，關節內與後方韌帶複合體須分開判讀。'],
 ['LAST','局部麻醉藥全身毒性','Local anesthetic systemic toxicity，神經與心血管表現可不典型。'],
 ['SNAP','感覺神經動作電位','Sensory nerve action potential，協助區別節前與節後病變。'],
 ['MEDD','每日嗎啡等效劑量','Morphine equivalent daily dose，風險比較工具，不能直接用作藥物轉換處方。'],
 ['OIH','類鴉片誘發痛覺過敏','Opioid-induced hyperalgesia，需與耐受、戒斷、原疾病進展分辨。'],
 ['BTcP','癌症突發痛','Breakthrough cancer pain，背景痛相對穩定而控制良好時出現的短暫痛峰。'],
 ['DRG','背根神經節','Dorsal root ganglion，感覺神經元胞體所在。'],
 ['PRF','脈衝射頻','Pulsed radiofrequency，作用方式與常規熱射頻不同。'],
 ['LFCN','股外側皮神經','Lateral femoral cutaneous nerve，L2–3 為主，純感覺。'],
 ['SCS','脊髓刺激','Spinal cord stimulation，評估需同看功能、風險和對照條件。']
]);

for(const [name,zh] of Object.entries(branchLabels)){
 const r=Object.values(pathways).flat().find(v=>v[1]===name);
 if(!r||terms.some(t=>t[1]===zh))continue;
 terms.push([name,zh,r[0]+' · '+r[2]+' ｜ '+r[3]+'。'+r[4]]);
}
