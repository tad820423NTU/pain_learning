'use strict';
// Run the actual reader against a minimal in-memory page. Layout is covered in Chromium.
const {ctx,read,scripts,output}=require('./validate.cjs');
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const staticIds=new Set([...fs.readFileSync('index.html','utf8').matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
const nodes={},element=key=>nodes[key]??={classList:{add(){},remove(){},toggle(){}},value:'',style:{},setAttribute(){},replaceChildren(){this.innerHTML=''},scrollIntoView(){}};
const storage=new Map();
ctx.document={body:element('body'),getElementById(k){assert(staticIds.has(k)||['lawSearch','mechanismDetail'].includes(k),k);return element(k)},addEventListener(){},querySelectorAll:()=>[],querySelector:k=>k==='.paper'?element(k):null};
ctx.location={hash:''};ctx.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
ctx.addEventListener=ctx.scrollTo=()=>{};
vm.runInContext(scripts.find(x=>x[0]==='chapters/reader.js')[1],ctx,{filename:'chapters/reader.js'});
let views=0,screens=0;
assert.equal(read("catalog.filter(t=>normalized(searchText(t)).includes('phn')).length"),1);
const check=(k,s)=>{assert(s.length>6 && !/\bundefined\b|\[object Object\]|\bNaN\b/.test(s),k+' '+(s.match(/.{0,25}(?:undefined|NaN|\[object Object\]).{0,45}/)||''))};
for(const t of output){
 for(const [v] of read("modes('"+t.id+"')")){
  ctx.location.hash='#/topic/'+t.id+'/'+v;
  read('routeByHash()');
  assert.equal(read('mode'),v);assert.equal(nodes.heroTitle.textContent,t.name);views++;
  check(t.id,nodes.sourceFooter.innerHTML);
  if(v==='learn'){
   const n=nodes.stageNav.hidden?1:4;
   for(let i=0;i<t.modules;i++)for(let j=0;j<n;j++){
    read('go('+i+','+j+')');check(t.id+':'+i,nodes.stageContent.innerHTML);
    check(t.id,nodes.navList.innerHTML);screens++;
   }
  }else{
   check(t.id+' '+v,nodes.altView.innerHTML);
   if(v==='cases'){
    assert.equal((nodes.altView.innerHTML.match(/data-case=/g)||[]).length,5);
    read('questions[id].forEach((q,i)=>store.answers[i]=q.answer);renderExtra()');
    assert(nodes.altView.innerHTML.includes('答對 5 題'));assert.equal((nodes.altView.innerHTML.match(/class="reason"/g)||[]).length,5);
   }
  }
 }
}
console.log({views,screens,notesKeys:storage.size});
assert.equal(storage.size,26);
assert(storage.has('pain-study-room-crps-v1'));
assert(read("clean('crps',{current:1,steps:{1:2},done:[0],notes:{1:'old'}}).notes[1]==='old'"));
assert.throws(()=>read("clean('crps',{current:1,steps:{},done:[0],notes:{},answers:{9:1}},true)"));
assert.equal(read("Object.keys(discussions).length"),16);
for(const [k,rows] of Object.entries(read('pathways'))){
 for (const r of rows) {
  const zh=read("branchZh("+JSON.stringify(r[1])+")");
  assert(zh&&read("searchText(topic('"+k+"'))").includes(zh),k+r[1]);
 }
}
assert(read("searchText(topic('lumbar')).includes('股外側皮神經')"));
