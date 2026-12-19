'use strict';
const el=id=>document.getElementById(id);
const $=selector=>document.querySelector(selector);
const storageKey=id=>id==='crps'?'pain-study-room-crps-v1':'pain-study-room-'+id+'-v3';
const cache=new Map();
const readRaw=k=>{try{return localStorage.getItem(k)??cache.get(k)}catch{return cache.get(k)}};
function writeRaw(k,v){
 cache.set(k,v);
 try{localStorage.setItem(k,v);return true}catch{
  el('storageAlert').hidden=false;
  el('storageAlert').textContent='瀏覽器無法存檔。請在離開前到首頁匯出備份。';return false;
 }
}
function clean(id,data,strict=false){
 const n=topicModules[id].length, valid=i=>Number.isInteger(i)&&i>=0&&i<n;
 const bad=()=>{if(strict)throw Error('資料格式不符，未變更紀錄。')};
 const out={current:0,steps:{},high:{},done:[],notes:{},answers:{},last:0};
 if(!data||typeof data!=='object'||!Array.isArray(data.done)||!data.notes||!data.steps){bad();return out}
 if(valid(data.current))out.current=data.current;else if(data.current!==undefined)bad();
 if(Number.isSafeInteger(data.last)&&data.last>0)out.last=data.last;
 for(const i of data.done)if(valid(i)){if(!out.done.includes(i))out.done.push(i)}else bad();
 for(const kind of ['steps','high','notes','answers']){
  if(data[kind]!==undefined&&(!data[kind]||typeof data[kind]!=='object'||Array.isArray(data[kind]))){bad();continue}
  for(const [index,val] of Object.entries(data[kind]??{})){
   if(!/^(0|[1-9]\d*)$/.test(index)||!valid(+index)){bad();continue}
   const ok=kind==='notes'?typeof val==='string':Number.isInteger(val)&&val>=0&&(kind!=='answers'?val<4:val<(questions[id][index]?.choices.length||0));
   if(ok)out[kind][index]=val;else bad();
  }
 }
 return out;
}
function loadState(id){
 const k=storageKey(id);
 let s=null;try{s=JSON.parse(cache.get(k)??readRaw(k)??'null')}catch{}
 return clean(id,s);
}
let id=null, mode='learn', store=null, current=0, step=0, scenario=0, clinicalIndex=0, drugIndex=0;
const save=()=>{if(!id)return;store.current=current;store.last=Date.now();writeRaw(storageKey(id),JSON.stringify(store))};
const states=()=>ids.map(id=>[id,loadState(id)]);
el('exportBtn').onclick=()=>{
 const topics=Object.fromEntries(states().filter(([key])=>cache.has(storageKey(key))||readRaw(storageKey(key))));
 const url=URL.createObjectURL(new Blob([JSON.stringify({format:'pain-study-room/1',topics},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='pain-study-room-'+new Date().toISOString().slice(0,10)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
 el('backupStatus').textContent='已匯出 '+Object.keys(topics).length+' 個主題。';
};
el('importBtn').onclick=()=>el('importFile').click();
el('importFile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 const status=el('backupStatus');
 try{
  if(f.size>10000000)throw Error('備份過大。');
  const data=JSON.parse(await f.text());
  if(data?.format!=='pain-study-room/1'||!data.topics||typeof data.topics!=='object'||Array.isArray(data.topics))throw Error();
  const batch=Object.entries(data.topics).map(([k,d])=>{
   if(!ids.includes(k))throw Error();return [k,clean(k,d,true)];
  });
  if(!batch.length)throw Error();
  if(!confirm('會取代以下主題的進度、筆記和作答，其他主題保留。\n'+batch.map(([k])=>topic(k).title).join('、')+'\n確定匯入？')){status.textContent='已取消。';return}
  const backups=batch.map(([k])=>[storageKey(k),localStorage.getItem(storageKey(k))]);
  try{for(const [k,d] of batch)localStorage.setItem(storageKey(k),JSON.stringify(d))}
  catch{for(const [k,old] of backups){if(old===null)localStorage.removeItem(k);else localStorage.setItem(k,old)}throw Error()}
  for(const [k] of batch)cache.delete(storageKey(k));
  status.textContent='已匯入 '+batch.length+' 個主題。';renderHome();
 }catch{status.textContent='匯入失敗，請檢查備份格式及瀏覽器儲存空間。'}
};
const aliases={tn:'TN 三叉',mps:'MPS 觸發點 激痛點',psps:'PSPS2',fibro:'FM 纖維肌痛',neuropathy:'DPN 糖尿病神經痛',reg:'台灣 臺灣 管制藥品 醫學法律 醫療法律 TFDA MEDD 處方',sij:'SIJ 薦髂 骶髂',facet:'腰椎 小面關節 內側支 medial branch radiofrequency 射頻消融',acute:'PCA 術後 多模式止痛',lbp:'腰痛 坐骨神經痛 sciatica',cancer:'BTcP 爆發痛 突發痛',headache:'migraine 偏頭痛 ON',glossopharyngeal:'GPN CN IX',neuraxial:'硬膜外 抗凝 凝血 LAST epidural spinal',oih:'opioid-induced hyperalgesia 藥物比較 戒斷',basics:'placebo nocebo 安慰劑 dorsal horn',peripheral:'腕隧道 尺神經 足下垂 LFCN 腓總神經 peroneal',lumbar:'閉孔神經 股神經 LFCN',sacral:'陰部神經 坐骨神經 peroneal 後股皮神經 上臀神經 下臀神經',cervical:'頸叢 頸神經 皮支 橫膈神經 大耳神經 小枕神經',brachial:'臂叢 臂神經 麻醉'};
const searchText=t=>[t.title,t.subtitle,t.group,names[t.id],aliases[t.id],...(pathways[t.id]||[]).flatMap(r=>[...r,branchZh(r[1])]),...topicModules[t.id].map(m=>m.title)].join(' ').toLowerCase();
const normalized=s=>s.toLowerCase().replaceAll('臺','台').replace(/\s+/g,' ').trim();
const filters={home:'全部',library:'全部'};
function catalogCard(t){
 const state=loadState(t.id),total=topicModules[t.id].length,done=state.done.length;
 return `<article class="topic-card live"><div class="topic-top"><span class="topic-group">${t.group}</span><span class="subcount">${done} / ${total}</span></div><h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p>
 <div class="mini-bar"><i style="width:${100*done/total}%"></i></div><div class="topic-actions">
 <button class="btn primary" data-home-topic="${t.id}" aria-label="開啟 ${esc(t.title)}">${done===total?'重新翻閱':state.last||done?'接著讀':pathways[t.id]?'看圖譜':t.id==='reg'?'看情境':'進入教材'} →</button>
 <button class="quiet" data-topic-view="${t.id}/quick">速讀</button><button class="quiet" data-topic-view="${t.id}/cases">病例</button></div></article>`;
}
function drawCatalog(scope){
 const home=scope==='home',group=filters[scope],query=normalized(el(scope+'Search').value);
 const options=catalog.filter(t=>(group==='全部'||t.group===group)&&normalized(searchText(t)).includes(query));
 const field=home?'home-group':'group';
 el(scope+'Filters').innerHTML=groups.map(g=>`<button type="button" data-${field}="${g}" class="filter-pill ${group===g?'active':''}" aria-pressed="${group===g}">${g}</button>`).join('');
 if(home)el('homeCatalogCount').textContent=options.length+' 個主題';
 el(home?'homeCatalog':'catalogList').innerHTML=options.length?'<div class="catalog-grid">'+options.map(catalogCard).join('')+'</div>':'<p role="status">找不到相符的主題，請更換關鍵字或分類。</p>';
}
function renderHome(){
 const records=states(), done=records.reduce((v,[,s])=>v+s.done.length,0), total=ids.reduce((v,k)=>v+topicModules[k].length,0);
 const recent=records.filter(([,s])=>s.last||s.done.length||Object.keys(s.notes).length).sort((a,b)=>b[1].last-a[1].last).slice(0,3);
 el('localSummary').textContent=`已讀 ${done} / ${total} 個單元`;
 el('homeReadyCount').textContent=ids.length;
 el('caseCount').textContent=Object.values(questions).flat().length;
 el('featuredHeading').textContent=recent.length?'接著上次的進度':'從這裡開始';
 el('featuredNote').textContent=recent.length?'最近開啟的主題，筆記和進度都會保留。':'先讀一篇疾病、認一張圖，或練習法規判讀。';
 el('homeFeatured').innerHTML=(recent.length?recent:['crps','brachial','reg'].map(k=>[k,loadState(k)])).map(([k,s])=>{
  const t=topic(k),ms=topicModules[k];
  return `<article class="featured-card"><div class="feature-top"><span class="feature-eyebrow">${kindNames[t.group]}</span><small>${s.done.length} / ${ms.length}</small></div><h3>${esc(t.title)}</h3><p>${recent.length?pad(s.current+1)+' · '+esc(ms[s.current].title):names[k]}</p><div class="feature-action"><button data-home-topic="${k}">${recent.length?'繼續閱讀':'開始學習'} →</button><button class="quiet" data-topic-view="${k}/quick">快速複習</button></div></article>`;
 }).join('');
 drawCatalog('home');
}
function showHome(){
 id=null;mode='learn';el('lessonView').hidden=true;el('homeView').hidden=false;document.body.classList.add('at-home');
 document.title='Pain Study Room｜疼痛專科互動學習室';renderHome();topOfPage();
}
function topOfPage(){window.scrollTo({top:0,behavior:'instant'})}
function switchTo(k,view){const h='#/topic/'+k+(view?'/'+view:'');if(location.hash===h)routeByHash();else location.hash=h}
function modes(k){
 const more=k==='reg'?[['scenario','臨床情境'],['rules','法規速查'],['learn','完整講義']]:
   pathways[k]?[['learn','解剖圖譜'],['compare','神經比較'],['localize','病灶定位']]:
   procedures[k]?[['learn',k==='neuraxial'?'完整講義':'疾病與判讀'],['procedure','介入與影像']]:
   k==='oih'?[['learn','深度學習'],['drugs','藥物比較']]:
   k==='basics'?[['learn','深度學習'],['circuit','神經路徑']]:[['learn','深度學習']];
 return [...more,['quick','快速複習'],['cases','病例練習']];
}
function routeByHash(){
 closePanels();
 const m=location.hash.match(/^#\/topic\/([a-z0-9-]+)(?:\/([a-z]+))?$/);
 if(!m||!ids.includes(m[1])){showHome();return}
 id=m[1];store=loadState(id);current=store.current;
 const choices=modes(id);mode=choices.some(([k])=>k===m[2])?m[2]:choices[0][0];
 el('lessonView').hidden=false;el('homeView').hidden=true;document.body.classList.remove('at-home');
 el('heroEyebrow').textContent=kindNames[topic(id).group]+'　 /　'+topic(id).group;
 el('heroTitle').textContent=topic(id).title;
 el('heroDesc').textContent=names[id]+'　 · 　'+topicModules[id].length+' 單元';
 document.title=topic(id).title+'｜Pain Study Room';
 el('modes').innerHTML=choices.map(([k,t])=>`<button data-view="${k}" aria-pressed="${mode===k}">${t}</button>`).join('');
 el('courseBody').hidden=mode!=='learn';el('altView').hidden=mode==='learn';
 el('courseBody').classList.toggle('manual',!!pathways[id]||!!procedures[id]||id==='reg');
 el('stageContent').replaceChildren();el('altView').replaceChildren();
 el('sourceFooter').innerHTML=`<section class="connections"><b>一起複習</b>${related[id].map(k=>`<button class="filter-pill" data-home-topic="${k}">${esc(topic(k).title)}</button>`).join('')}</section>
 <div class="source-links">${(sourceLinks[id]||[]).map(([t,u])=>link(t,u)).join(' ')}</div>
 <p>教育試讀版 · 2026.12　｜　研究重點經部分查核，臨床處置內容仍持續接受專業審閱。法規、劑量及處置應回查現行官方文件、仿單與院內流程。請勿在筆記中輸入病人個資。</p>`;
 if(mode==='learn')render();else renderExtra()
 topOfPage();
}
function showMechanism(k){
 const d=mechanismDetails[k],target=el('mechanismDetail');if(!d||!target)return;
 target.innerHTML=`<div class="mech-head"><span class="mini-tag">${pathways[id]?'解剖定位':id==='reg'?'制度判讀':'機轉拆解'}</span><h3>${d.title}</h3><p>${d.subtitle}</p></div>${d.body}`;
 document.querySelectorAll('.mechanism-button').forEach(b=>{b.classList.toggle('active',b.dataset.mech===k);b.setAttribute('aria-pressed',String(b.dataset.mech===k))});
}
const viewButton=(k,t)=>`<button class="btn primary" data-view="${k}">${t} →</button>`;
function render(){
 const list=topicModules[id],total=list.length,m=list[current],atlas=!!pathways[id],procedure=!!procedures[id],manual=atlas||procedure||id==='reg';
 step=manual?0:Math.max(0,Math.min(3,store.steps[current]||0));
 store.high[current]=Math.max(step,store.high[current]||0);
 el('sideTitle').textContent='學習目錄 · '+total+' MODULES';
 el('navList').innerHTML=list.map((x,i)=>`<button class="nav-item ${i===current?'selected':''} ${store.done.includes(i)?'done':''}" data-nav="${i}" ${i===current?'aria-current="true"':''}><span class="nav-num">${store.done.includes(i)?'✓':pad(i+1)}</span><span class="nav-label">${x.title}<small>${x.en}</small></span></button>`).join('');
 el('crumb').textContent=`MODULE ${pad(current+1)} / ${total}`;
 el('chapterTitle').textContent=m.title;el('chapterEn').textContent=m.en;el('chapterSub').textContent=m.sub;
 el('stageNav').hidden=manual;
 el('stageNav').innerHTML=manual?'':stages.map((s,i)=>`<button class="stage ${i===step?'active':i<step?'past':''}" data-step="${i}" ${i>Math.max(step,store.high?.[current]||0)&&!store.done.includes(current)?'disabled':''}><span class="dot">${i<step?'✓':i+1}</span>${s}</button>`).join('');
 el('stageEyebrow').textContent=manual?'自由閱讀 · 手動標記':stages[step]+' · STEP '+(step+1);
 el('stageQuestion').textContent=m.q;el('stageQuestion').hidden=m.q===m.sub||m.q.startsWith(m.title+' ｜');
 const labels=current===total-2?['研究問題','核心資料','臨床意義','重點整理']:current===total-1?['病例導讀','自我檢核','病例討論','重點整理']:
 atlas?['解剖定位','分層與關係','臨床應用','重點整理']:id==='reg'?['適用情境','法源與條件','案例判讀','考點']:['臨床問題','原理與限制','情境推理','重點整理'];
 let prefix='';
 if(atlas&&current===0)prefix=diagram(id)+gallery(id);
 if(atlas&&current===1)prefix=diagram(id);
 if(atlas&&current===3)prefix=compare(id);
 if(atlas&&current===5)prefix=gallery(id);
 if(procedure&&(current===2||current===6))prefix=gallery(id);
 if(id==='reg')prefix='<p class="source-links">'+link('法律條文',taiwanLaw)+' '+link('TFDA 111 年版',tfda)+'</p>';
 let content=manual?m.steps.map((s,i)=>`<section class="atlas-reading"><h3>${labels[i]}</h3>${s}</section>`).join(''):m.steps[step];
 if(current===total-1&&(manual||step>=2))content+=viewButton('cases','開始五題練習');
 if(procedure&&current===3)content+=viewButton('procedure','切換到介入判讀');
 el('stageContent').innerHTML=prefix+content;
 const first=$('#stageContent [data-mech]');if(first)showMechanism(first.dataset.mech);
 el('backBtn').disabled=current===0&&step===0;
 el('backBtn').textContent=manual?'← 上一單元':'← 上一段';
 el('stageCount').textContent=manual?(store.done.includes(current)?'已標記完成':'自由閱讀'):`${step+1} / 4 小段`;
 el('nextBtn').textContent=!manual&&step<3?'繼續閱讀 →':current===total-1?(store.done.includes(current)?'前往病例練習 →':'標記本單元完成 ✓'):'完成，下一單元 →';
 el('noteInput').value=store.notes[current]||'';
 el('progressNum').textContent=store.done.length+' / '+total;
 el('progressTrack').setAttribute('aria-valuemax',String(total));el('progressTrack').setAttribute('aria-valuenow',String(store.done.length));
 el('progressBar').style.width=100*store.done.length/total+'%';
 save();
}
function go(i,s){
 current=i;if(Number.isInteger(s))store.steps[i]=s;
 render();$('.paper').scrollIntoView({block:'start',behavior:'instant'});
}
el('backBtn').onclick=()=>{
 if(step>0)go(current,step-1);
 else if(current>0)go(current-1,store.done.includes(current-1)?3:undefined);
};
el('nextBtn').onclick=()=>{
 if(!el('stageNav').hidden&&step<3){go(current,step+1);return}
 const done=store.done.includes(current);
 if(!done)store.done.push(current);save();
 if(current<topicModules[id].length-1)go(current+1);
 else if(done)switchTo(id,'cases');else render();
};
el('noteInput').oninput=e=>{store.notes[current]=e.target.value;save()};
el('resetProgress').onclick=()=>{if(confirm('重設此主題的閱讀進度？會保留筆記與病例作答。')){store.done=[];store.steps={};store.high={};go(0,0)}};
function panel(title,detail,html){
 return `<article class="paper extra"><div class="paper-head"><div class="crumb">${esc(topic(id).subtitle)}　 /　${kindNames[topic(id).group]}</div><h2>${title}</h2><p>${detail}</p></div><div class="paper-body reading">${html}</div></article>`;
}
function inLesson(n,t){return `<button class="filter-pill" data-open-unit="${n}">${esc(t||topicModules[id][n].title)} ↗</button>`}
function quick(){
 const [heading,...highlights]=core[id];
 const refs=topicModules[id],points=highlights.filter(s=>!/^\d+$/.test(s));
 const list=points.map((s,i)=>`<li><b>${pad(i+1)}</b><p>${esc(s)}</p></li>`).join('');
 const target=id==='reg'?'rules':procedures[id]?'procedure':pathways[id]?'compare':null;
 return panel('快速複習',esc(heading),`<ol class="quicklist">${list}</ol>
 <details class="recall"><summary>闔書自問　·　${esc(questions[id][0].stem)}</summary><p>${esc(questions[id][0].why)}</p></details>
 <div class="connections">${viewButton('cases','五題病例')} ${inLesson(refs.length-2,id==='reg'?'政策來源':'五篇核心文獻')} ${target?viewButton(target, target==='rules'?'法規速查':target==='compare'?'比較分支':'看影像'):''}</div>`);
}
function questionCard(q,n){
 const chosen=store.answers[n],attempted=Number.isInteger(chosen);
 return `<section class="quiz-card" data-case="${n}"><div class="crumb">CASE ${pad(n+1)}</div><h3>${esc(q.stem)}</h3>
 ${q.choices.map((s,i)=>`<button class="option ${attempted?(q.answer===i?'right':chosen===i?'wrong':''):''}" ${attempted?'disabled':''} data-answer="${n},${i}"><span>${'ABCD'[i]}</span>${esc(s)}${attempted&&i===chosen?'（你的答案）':''}</button>`).join('')}
 ${attempted?`<div class="reason" role="status" tabindex="-1"><b>${chosen===q.answer?'答對了':'正確答案為 '+ 'ABCD'[q.answer]}</b><p>${esc(q.why)}</p></div>`:''}</section>`;
}
function casePage(){
 const all=questions[id],answered=Object.keys(store.answers).length,right=all.filter((q,i)=>store.answers[i]===q.answer).length;
 const retry=answered>right?'<button class="btn-sm" data-retry="wrong">重練錯題</button>':'';
 return panel('病例練習','每題選一個最合適的答案。作答後立即顯示解析，離開後仍可回來檢視。',`<div class="spread case-summary"><b>已答 ${answered} / 5　答對 ${right} 題</b><div>${retry} ${answered?'<button class="btn-sm" data-retry="all">重新練習</button>':''}</div></div>
 ${all.map(questionCard).join('')}<div class="connections">${viewButton('quick','回顧考點')} ${inLesson(topicModules[id].length-2,id==='reg'?'政策來源':'對照文獻')}</div>`);
}
function locate(){
 const k=clinicalIndex,q=questions[id][k];return panel('病灶定位','從病例出發，先說出定位依據，再比對保留的功能。這裡使用病例題庫練習，不計分。',`<div class="choice-row">${questions[id].map((x,i)=>`<button class="filter-pill ${i===k?'active':''}" data-locate="${i}">情境 ${i+1}</button>`).join('')}</div>
 <h3>${esc(q.stem)}</h3><details class="recall"><summary>展開定位與理由</summary><p><b>${esc(q.choices[q.answer])}</b></p><p>${esc(q.why)}</p></details>
 ${compare(id)}${inLesson(4)}`)
}
function referenceCard(n){
 const [group,title,body,src]=lawRules[n];
 return `<article class="rule" data-layer="${group}"><span class="rule-tag">${group}</span><h3>${title}</h3><p>${body}</p>${src===null?'<small>請比對實際院內規範及權責單位</small>':link(...lawLinks[src])}</article>`;
}
function chooser(){
 const [title,q,action,refs]=scenarios[scenario];
 return panel('臨床情境','台灣非癌症慢性頑固性疼痛 · 適用藥品及族群請先對照食藥署原文。',`<div class="scenario-grid">${scenarios.map(([t],i)=>`<button class="pick" aria-pressed="${scenario===i}" data-scenario="${i}"><small>${pad(i+1)}</small>${t}</button>`).join('')}</div>
 <div class="scenario" aria-live="polite"><div class="crumb">${title}</div><h3>${q}</h3><p>${action}</p></div>
 <div class="rules">${refs.map(referenceCard).join('')}</div>${viewButton('rules','查全部規範與期限')}`)
}
function lawBook(){
 const layers=['全部',...new Set(lawRules.map(r=>r[0]))];
 return panel('法規速查','查核日期 2026-12-19 · 非癌慢痛管理依食藥署 111 年 1 月 13 日版。實際適用請回查主管機關最新文件。',`<details class="recall"><summary>法規版本與期限總表</summary>
 <p>管理文件沿革　民國 85 年 7 月訂定，107 年 12 月、110 年 1 月及 9 月修訂，111 年 1 月 13 日以 FDA 管字第 1101860033 號函修訂。以下依該版整理。</p>
 ${tabulate(['要判斷的事','數字','適用條件'],[['長期使用','連續 >14 日或三個月內間歇累計 >28 日','依指引界定病人和藥品'],['一般單次','14／15／7 日','口服或舌下／貼片／針劑'],['有條件延長','28／30 日','行動不便、病情穩定及委員會審查通過，限口服或舌下／貼片'],['院內審查、外部列報','4 個月','院內至少每四個月；使用及停用資料另行列報'],['同意書','至少每半年','診斷改變即重新填寫'],['劑量再評估','100 mg MEDD','指引評估參考，不能當作法定上限']])}</details>
 <input type="search" class="home-search" id="lawSearch" placeholder="搜尋期限、委員會、貼片、24…" aria-label="搜尋法規">
 <div class="choice-row">${layers.map((x,i)=>`<button class="filter-pill ${i===0?'active':''}" data-law="${x}">${x}</button>`).join('')}</div>
 <div class="rules" id="lawList">${lawRules.map((_,i)=>referenceCard(i)).join('')}</div>${viewButton('scenario','回到臨床情境')}`)
}
function filterLaw(){
 const q=normalized(el('lawSearch').value),layer=$('[data-law].active').dataset.law;
 el('lawList').innerHTML=lawRules.map((r,i)=>(layer==='全部'||r[0]===layer)&&normalized(r.join(' ')).includes(q)?referenceCard(i):'').join('')||'<p>此層級找不到符合內容。請改選「全部」或縮短搜尋詞。</p>';
}
function drugBook(){
 const row=drugCompare[drugIndex];
 return panel('神經痛藥物比較','用藥物動力學理解腎功能分層。下列為美國指定仿單的教學示例，台灣產品須另核對適應症、製劑和最新仿單。',`<div class="choice-row">${drugCompare.map(([k],i)=>`<button class="filter-pill ${drugIndex===i?'active':''}" data-drug="${i}">${k}</button>`).join('')}</div><div class="softbox"><h3>${row[0]}</h3><p>${esc(row[1])}</p><p>${esc(row[2])}</p><p>${esc(row[3])}</p>${link('DailyMed · 本製劑原文','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid='+row[4])}</div>
 ${tabulate(['藥物','機轉與排除','重要風險'],drugCompare.map(r=>[r[0],r[1],r[3]]))}
 <p>CrCl 和標準化 eGFR 不應直接互換。範例未涵蓋透析、急性腎損傷及全部適應症。與 opioid 併用需另評估鎮靜及呼吸風險。</p>`);
}
function technique(){
 const p=procedures[id];
 return panel('介入與影像','先辨識結構，再用病例討論適應症、限制與安全。',`${gallery(id)}<h3>讀圖順序</h3><ol>${p.read.map(s=>'<li>'+s+'</li>').join('')}</ol>
 ${p.lessons.slice(4).map(([title,a,b,c,d],i)=>`<details class="recall" ${!i?'open':''}><summary>${title}</summary><p>${a}</p><p>${b}</p><div class="softbox">${c}</div><b>${d}</b></details>`).join('')}
 ${articles(id)}<div class="connections">${inLesson(0)} ${viewButton('cases','病例練習')}</div>`)
}
function circuit(){
 const rows=[[1,'周邊受器','閾值與發炎'],[2,'脊髓背角','突觸增益'],[4,'上行路徑','交叉與分流'],[7,'皮質網路','感覺與評價'],[5,'下行調控','PAG / RVM / LC'],[6,'神經免疫','膠細胞與抑制'],[8,'期待與學習','Placebo / Nocebo']];
 return panel('疼痛神經路徑','上行傳入與調控系統彼此影響。點選任一節點，可跳到對應課程。',`<h3>由周邊往中樞</h3><div class="circuit">${rows.slice(0,4).map(([n,t,h])=>`<button class="pick" data-open-unit="${n}">${t}<small>${h}</small></button>`).join('')}</div><h3>改變訊號的三種途徑</h3>${rows.slice(4).map(([n,t,h])=>`<div class="softbox"><b>${t}　·　${h}</b>${topicModules.basics[n].steps[0]}${inLesson(n)}</div>`).join('')}`)
}
function renderExtra(){
 const makers={quick,cases:casePage,scenario:chooser,rules:lawBook,drugs:drugBook,procedure:technique,circuit,localize:locate,
 compare:()=>panel('神經比較','對照支配和定位，點圖切換分支。',compare(id)+diagram(id)+viewButton('localize','練習定位'))};
 el('altView').innerHTML=makers[mode]();
 if(mode==='rules')el('lawSearch').oninput=filterLaw;
}
function drawTerms(){
 const q=normalized(el('termSearch').value);
 el('termResults').innerHTML=terms.filter(t=>normalized(t.join(' ')).includes(q)).map(t=>`<div class="term"><strong>${t[0]}</strong><span>${t[1]}</span><p>${t[2]}</p></div>`).join('')||'<p>沒有相符的術語。</p>';
}
let returnFocus;
function closePanels(){
 if(el('figureViewer').open)el('figureViewer').close();
 for(const k of ['libraryBack','glossaryBack'])el(k).classList.remove('open');
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;
}
el('glossaryOpen').onclick=e=>{returnFocus=e.currentTarget;el('glossaryBack').classList.add('open');el('termSearch').value='';drawTerms();el('termSearch').focus()};
el('libraryOpen').onclick=e=>{returnFocus=e.currentTarget;el('libraryBack').classList.add('open');el('librarySearch').value='';filters.library='全部';drawCatalog('library');el('librarySearch').focus()};
el('glossaryClose').onclick=el('libraryClose').onclick=closePanels;
el('termSearch').oninput=drawTerms;
el('homeSearch').oninput=()=>drawCatalog('home');
el('librarySearch').oninput=()=>drawCatalog('library');
el('homeOpen').onclick=()=>{location.hash='/'};
el('exploreTopics').onclick=()=>el('topics').scrollIntoView({behavior:'smooth'});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-compare]')){
  const values=[...document.querySelectorAll('[data-compare]')].map(x=>Number(x.value));
  el('comparison').innerHTML=compareTable(id,...values);
  $('[data-compare="'+e.target.dataset.compare+'"]').focus({preventScroll:true});
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closePanels();
 const g=e.target.closest?.('[data-nerve]');
 if(g&&(e.key===' '||e.key==='Enter')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 const dialog=$('[role="dialog"].open');
 if(dialog&&e.key==='Tab'){
  const focusable=[...dialog.querySelectorAll('a[href],button,input')].filter(b=>!b.disabled);
  const from=e.shiftKey?focusable[0]:focusable.at(-1),to=e.shiftKey?focusable.at(-1):focusable[0];
  if(document.activeElement===from){e.preventDefault();to.focus()}
 }
});
document.addEventListener('click',e=>{
 const thumbnail=e.target.closest?.('.atlas-figure > a:not(.source-fallback)');
 if(thumbnail&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();
  plates=[...thumbnail.closest('.atlas-gallery').querySelectorAll('.atlas-figure img:not([hidden])')];
  changeFigure(plates.indexOf(thumbnail.querySelector('img')));
  el('figureViewer').showModal();return;
 }
 if(e.target===el('libraryBack')||e.target===el('glossaryBack'))return closePanels();
 const b=e.target.closest('button,[data-nerve]');if(!b)return;const d=b.dataset;
 if(d.homeTopic)return switchTo(d.homeTopic);
 if(d.topicView)return switchTo(...d.topicView.split('/'));
 if(d.view)return switchTo(id,d.view);
 if(d.homeGroup||d.group){const scope=d.homeGroup?'home':'library';filters[scope]=d.homeGroup||d.group;return drawCatalog(scope)}
 if(!id)return;
 if(d.openUnit!==undefined){
  current=+d.openUnit;save();switchTo(id,'learn');return;
 }
 if(d.nav!==undefined)return go(+d.nav);
 if(d.step!==undefined)return go(current,+d.step);
 if(d.mech)return showMechanism(d.mech);
 if(b.classList.contains('reveal-btn')){b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',b.parentElement.classList.contains('open'));return}
 if(d.nerve!==undefined||d.mask!==undefined){
  const box=b.closest('.map-box'),i=Number(d.nerve??box.querySelector('[aria-pressed="true"]').dataset.nerve);
  const mask=box.querySelector('[data-mask]').textContent.includes('顯示');
  box.outerHTML=diagram(id,i,d.mask!==undefined?!mask:mask);
  $(d.mask!==undefined?'[data-mask]':'[data-nerve="'+i+'"]').focus({preventScroll:true});return;
 }
 if(d.answer){
  const [i,j]=d.answer.split(',').map(Number);store.answers[i]=j;save();
  const old=b.closest('.quiz-card').getBoundingClientRect().top;
  renderExtra();const card=$('[data-case="'+i+'"]');window.scrollBy({top:card.getBoundingClientRect().top-old,behavior:'instant'});
  card.querySelector('.reason').focus({preventScroll:true});return;
 }
 if(d.retry){
  if(d.retry==='all'&&!confirm('清除這個主題的五題作答並重新開始？閱讀進度與筆記都會保留。'))return;
  questions[id].forEach((q,i)=>{if(d.retry==='all'||store.answers[i]!==q.answer)delete store.answers[i]});
  save();renderExtra();$('.option:not(:disabled)')?.focus();return;
 }
 if(d.law){document.querySelectorAll('[data-law]').forEach(x=>x.classList.toggle('active',x===b));filterLaw();return}
 if(d.scenario!==undefined)scenario=+d.scenario;
 else if(d.locate!==undefined)clinicalIndex=+d.locate;
 else if(d.drug!==undefined)drugIndex=+d.drug;
 else return;
 renderExtra();
});
document.addEventListener('error',e=>{
 const img=e.target;if(!img.matches?.('.atlas-figure img'))return;
 const box=img.closest('figure'),a=box.querySelector('small a');
 if(!img.dataset.external&&img.src!==img.dataset.original){img.dataset.external='yes';img.src=img.dataset.original;return}
 if(!img.dataset.retried&&img.src.includes('-550.jpg')){img.dataset.retried='yes';img.src=img.src.replace('-550.jpg','.jpg');img.parentElement.href=img.src;return}
 img.hidden=true;img.parentElement.href=a.href;img.parentElement.classList.add('source-fallback');img.parentElement.append('前往原文查看影像 ↗');
},true);
window.addEventListener('storage',e=>{
 if(e.key===null)cache.clear();else cache.delete(e.key);
 if(!id)renderHome();
});
window.addEventListener('hashchange',routeByHash);
routeByHash();
let plates=[],plate=0;
function changeFigure(n){
 if(!plates.length)return;
 for(let i=0;i<plates.length;i++){
  plate=(n+plates.length+i)%plates.length;
  if(!plates[plate].hidden)break;
 }
 const img=plates[plate],box=img.closest('figure');
 const old=el('largePicture'),target=new Image();
 target.id='largePicture';target.alt=img.alt;target.referrerPolicy='no-referrer';
 target.onclick=()=>target.classList.toggle('zoomed');
 old.replaceWith(target);target.src=img.currentSrc||img.src;
 el('imageHeading').textContent=img.alt;
 const details=el('pictureCaption');
 details.replaceChildren(box.querySelector('figcaption p').cloneNode(true),box.querySelector('small').cloneNode(true));
 const original=document.createElement('a');
 original.href=img.dataset.original;original.target='_blank';original.rel='noopener noreferrer';
 original.textContent='出版者影像 ↗';details.append('　',original);
 el('imageIndex').textContent=(plate+1)+' / '+plates.length;
 el('priorFigure').hidden=el('nextFigure').hidden=plates.length===1;
 el('pictureArea').scrollTop=0;el('pictureArea').scrollLeft=0;
}
el('closeFigure').onclick=()=>el('figureViewer').close();
el('priorFigure').onclick=()=>changeFigure(plate-1);
el('nextFigure').onclick=()=>changeFigure(plate+1);

el('figureViewer').onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();changeFigure(plate+(e.key==='ArrowLeft'?-1:1));
 }
};
el('figureViewer').onclose=()=>{plates=[];el('largePicture').removeAttribute('src')};
