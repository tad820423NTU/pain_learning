'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').join(__dirname,'..');process.chdir(root);
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].map(m=>[m[1]||'inline',m[1]?fs.readFileSync(m[1],'utf8'):m[2]]);
const ctx=vm.createContext({console});ctx.window=ctx;
for(const [filename,s] of scripts)if(filename!=='chapters/reader.js')vm.runInContext(s,ctx,{filename});
const read=s=>vm.runInContext(s,ctx);
const ids=read('ids');assert.equal(new Set(ids).size,26);
const papers=[];
let modules=0,count=0,figs=0,output=[];
for(const id of ids){
 const [t,ms,qs,quick,refs,images,near]=read(`[topic('${id}'),topicModules.${id},questions.${id},core.${id},evidence.${id},figures.${id},related.${id}]`);
 assert(t.ready && ms.length>=10 && quick.length>=5,id);
 assert(near.every(x=>ids.includes(x)),id);
 modules+=ms.length;count+=qs.length;figs+=images?.length||0;
 assert.equal(qs.length,5,id);
 for(const q of qs)assert(q.stem&&q.choices[q.answer]&&q.why&&new Set(q.choices).size===q.choices.length,id+JSON.stringify(q));
 for(const m of ms){assert(m.title&&m.steps.length===4&&m.steps.every(x=>typeof x==='string'&&x.trim().length>0),id+m.title);
 for(const key of m.steps.join('').matchAll(/data-mech="([^"]+)"/g))assert(read('mechanismDetails['+JSON.stringify(key[1])+']'),key[1]);}
 const html=ms.flatMap(m=>m.steps).join('');
 for(const [,target] of html.matchAll(/href="([^"]*)"/g)){
  const url=new URL(target);
  assert.equal(url.protocol,'https:',id+target);
  assert(!url.hostname.includes('notion.'),id+target);
 }
 const cards=(html.match(/class="paper-card"/g)||[]).length;
 if(id!=='reg')assert.equal(cards,5,id);
 for (const block of ms.at(-2).steps.join('').split('class="paper-card"').slice(1)) {
  const title=block.match(/class="paper-title">([^<]+)/)?.[1];
  const doi=block.match(/https:\/\/doi.org\/([^"]+)/)?.[1];
  assert(title&&doi&&doi.startsWith('10.'),id+' missing paper information');
  papers.push({id,title,doi,pmid:refs?.find(v=>v.doi===doi)?.pmid});
 }
 if(refs){assert.equal(new Set(refs.map(r=>r.doi)).size,5);for(const r of refs)assert(/^10\.[0-9]{4,9}\//.test(r.doi)&&r.pmid&&r.title&&r.by&&r.year&&r.result&&r.limit&&r.journal,id);}
 if(images)assert(!read(`gallery('${id}')`).includes('undefined'));
 output.push({id,name:t.title,category:t.group,modules:ms.length,board_cases:qs.length,evidence_cards:cards,figures:images?.length||0,interactive_nodes:(html.match(/data-mech=/g)||[]).length});
}
const files=read("Object.values(figures).flat().map(imageInfo).map(x=>x.local).filter(Boolean)");
assert.equal(new Set(files).size,29);
for(const f of files){
 assert(f.startsWith('media/atlas/')&&fs.readFileSync(f).readUInt16BE(0)===0xffd8, f);
}
console.log({topics:ids.length,modules,cases:count,figures:figs,papers:output.reduce((s,x)=>s+x.evidence_cards,0)});
assert.equal(papers.length,125);
if(process.argv.includes('--papers'))console.log(JSON.stringify(papers));
if(process.argv.includes('--figures'))console.log(JSON.stringify(read('Object.values(figures).flat().map(imageInfo)')));
if(process.argv.includes('--metadata'))console.log(JSON.stringify(output));
module.exports={ctx,read,scripts,output};
