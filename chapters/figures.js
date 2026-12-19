// Original figures linked to the authors' articles. Built-in labels in publications are never altered.
const figureSources={
 neck:['ijerph-20-02098','ijerph20032098','Adamczyk et al.'],
 arm:['diagnostics-10-00324','diagnostics10050324','Hsu et al.'],
 lumbar:['diagnostics-16-02509','diagnostics16162509','Bruno et al.'],
 hip:['jcm-10-03586','jcm10163586','Lim et al.'],
 quad:['toxins-17-00437','toxins17090437','Carda et al.'],
 leg:['diagnostics-16-02522','diagnostics16162522','Aydin et al.'],
 ankle:['jcm-14-06301','jcm14176301','Pascarella et al.'],
 wrist:['medicina-56-00279','medicina56060279','Drăghici et al.'],
 elbow:['diagnostics-13-01332','diagnostics13071332','Ferre-Martinez et al.'],
 facet:['healthcare-11-02355','healthcare11162355','Shin et al.'],
 ilium:['jcm-15-02285','jcm15062285','Isik et al.'],
 si:['surgeries-07-00080','surgeries7030080','De Meo et al.'],
 spine:['tomography-09-00023','tomography9010023','Maeda et al.']
};
const figures={
 cervical:[
 ['neck',3,'C7–8 橫切示意圖','由胸鎖乳突肌往深面找頸動脈、內頸靜脈、頸長肌及膈神經。'],
 ['neck',1,'C4 橫切超音波','辨認皮下、胸鎖乳突肌深面及更深的椎旁層次。'],
 ['neck',2,'C5 後頸肌群','從斜方肌追到頭夾肌、半棘肌與多裂肌，此為相鄰區域。'],
 ['neck',4,'C6 交感鏈周邊構造','對照頸長肌、甲狀腺、頸動脈與前結節。C6 影像不等於星狀神經節本體。']],
 brachial:[
 ['arm',1,'臂神經叢解剖','沿 C5–T1 追蹤神經幹、分支、束與終支。留意為顯露深層而移除的前斜角肌。'],
 ['arm',2,'鎖骨上與 C5 超音波','對照鎖骨下動脈、第一肋骨、胸膜與神經群。'],
 ['arm',3,'C7 與第一肋骨','辨識骨性標誌與聲影，單一斷面可能混淆。'],
 ['arm',5,'C8、T1 與下幹','核對深部神經和胸膜相對位置，思考上幹阻斷的覆蓋限制。'],
 ['arm',7,'Doppler 與血管','找出鄰近神經的血管。個別患者仍需動態掃描。'],
 ['arm',9,'神經根的早期分支','比較肩胛背與長胸神經和中斜角肌的關係。']],
 lumbar:[
 ['lumbar',1,'腰神經根 MR neurography','由冠狀面辨識 L1 到 L5 的近端路徑，留意腰薦幹。'],
 ['hip',2,'髖部神經與覆蓋比較','辨認股神經、股外側皮神經、閉孔及副閉孔關節支。圖示為預期靶區，實際筋膜擴散可變。'],
 ['quad',1,'股直肌分支超音波','由股神經的下游運動分支回推伸膝機能。'],
 ['ankle',6,'隱神經與內踝','將大隱靜脈、內踝與隱神經投影串起來。']],
 sacral:[
 ['leg',2,'坐骨神經分叉解剖','跟著腿後部向下，辨認不同高度的脛與腓總分部。'],
 ['ankle',2,'膕窩超音波','用膕動脈定位脛神經，追蹤腓總分部。'],
 ['leg',3,'高位分離的解剖變異','比較兩分部離開骨盆後的路徑與上孖肌關係。'],
 ['ankle',3,'內踝脛神經','在內踝後側辨識脛後動脈，思考足底皮感。']],
 dermatomes:[
 ['map',0,'人體皮節圖','以前後面對照節段。圖譜有個體差異，請勿把界線當成診斷閾值。'],
 ['ankle',1,'足部末梢神經皮區','比較內踝、第一趾蹼及足外緣與標準皮節圖。'],
 ['lumbar',1,'脊椎旁的根別','沿近端 L1–L5 走行，思考一條根如何進入多條末梢。'],
 ['ankle',4,'腓深神經超音波','第一趾蹼提供末梢線索，單憑這一點無法確定 L5 根病變。']],
 peripheral:[
 ['wrist',1,'腕隧道正中神經','比較手腕和前臂近端橫切面，觀察截面積及量測邊界。'],
 ['elbow',7,'肘部尺神經','對照尺側屈腕肌兩頭與神經出隧道的位置。'],
 ['ankle',4,'腓深神經','比對脛前動脈、脛骨和第一趾蹼感覺。'],
 ['ankle',5,'腓淺神經','找小腿外側筋膜與神經穿出位置。'],
 ['ankle',7,'腓腸神經','以小隱靜脈與外踝附近皮區追蹤純感覺分支。']],
 facet:[['facet',3,'腰椎內側支透視','比較正位與側位的骨性關係。靶點和節段支配依腰椎共識判讀。']],
 sij:[['ilium',1,'薦髂區超音波','以薦骨後孔、髂骨與骨面聲影定位。圖中的臭氧注射來自原研究，這裡只辨認構造。'],['si',3,'薦髂關節透視','找出關節投影與顯影區域。圖來自個案報告，無法由單一投影或個案推論介入療效。']],
 neuraxial:[['spine',9,'腰椎旁正中矢狀斜切','辨認椎板、椎板間隙與深部聲窗。'],['spine',10,'透視與 CT 切面','比較投影和斷面的造影劑分布。此為文獻影像，未推薦圖中技術。']]
};
function imageInfo([src,n,title,note]){
 if(src==='map')return {title,note,url:'https://upload.wikimedia.org/wikipedia/commons/4/47/Dermatoms.svg',article:'https://commons.wikimedia.org/wiki/File:Dermatoms.svg',credit:'Ralf Stephan · 公共領域'};
 const [key,doi,name]=figureSources[src], journal=key.split('-')[0];
 const url=`https://mdpi-res.com/${journal}/${key}/article_deploy/html/images/${key}-g${String(n).padStart(3,'0')}-550.jpg`;
 return {title,note,url,local:'media/atlas/'+url.split('/').pop(),article:'https://doi.org/10.3390/'+doi,credit:name+' · Fig. '+n};
}
function gallery(id){
 const list=figures[id];if(!list)return '';
 return `<section class="atlas-gallery"><h3>原圖與影像對照</h3><p>點圖可放大及切換影像。作者連結可查閱原文，影像僅供辨認構造。</p><div class="atlas-figures">${list.map(item=>{
 const {title,note,url,article,credit,local}=imageInfo(item);
 return `<figure class="atlas-figure"><a href="${url}" target="_blank" rel="noopener noreferrer"><img loading="lazy" decoding="async" data-original="${url}" src="${local||url}" alt="${title}" referrerpolicy="no-referrer"></a><figcaption><b>${title}</b><p>${note}</p><small>${link(credit,article)} ${item[0]==='map'?'':link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')}</small></figcaption></figure>`}).join('')}</div></section>`;
}
// The root graph is an original relationship diagram, not a spatial drawing.
function diagram(id,active=0,conceal=false){
 const rows=pathways[id], roots=[...new Set(rows.flatMap(x=>x[0].split(',')))];
 const h=rows.length*46+18, y=i=>32+46*i, ry=i=>32+(h-64)*i/Math.max(1,roots.length-1);
 roots.sort((a,b)=>'CTLS'.indexOf(a[0])-'CTLS'.indexOf(b[0])||parseInt(a.slice(1))-parseInt(b.slice(1)));
 const selected=rows[active][0].split(',');
 const wires=rows.flatMap(([set],i)=>set.split(',').map(root=>[i,roots.indexOf(root)])).sort(([a],[b])=>Number(a===active)-Number(b===active));
 return `<div class="map-box"><div class="spread"><b>${id==='dermatomes'?'肌節與代表動作':'神經根與分支'}</b><button class="btn-sm" data-mask>${conceal?'顯示標示':'隱藏標示'}</button></div>
 <p>點選右邊的分支追溯神經根。圖中列常見貢獻，線條表示支配關係。隱藏模式僅遮住互動圖的答案。</p>
 <svg class="network" viewBox="0 0 420 ${h}" aria-label="互動支配關係圖">
 ${wires.map(([i,j])=>`<path d="M51 ${ry(j)} C 121 ${ry(j)},107 ${y(i)},181 ${y(i)}" stroke="${active===i?'#c38a47':'#bccdc9'}" fill="none" stroke-width="${i===active?3:1.2}"/>`).join('')}
 ${roots.map((r,j)=>`<rect x="3" y="${ry(j)-15}" width="49" height="30" rx="9" fill="${selected.includes(r)?'#264f5b':'#dde8e4'}"/><text x="27" y="${ry(j)+5}" text-anchor="middle" fill="${selected.includes(r)?'#fff':'#375363'}">${r}</text>`).join('')}
 ${rows.map((r,i)=>`<g data-nerve="${i}" role="button" tabindex="0" aria-label="${conceal?'分支 '+(i+1):branchTitle(r[1])}" aria-pressed="${i===active}"><rect x="175" y="${y(i)-19}" width="241" height="38" rx="9" fill="${active===i?'#2b5d62':'#fff'}" stroke="#99b9b0"/><text x="186" y="${y(i)+5}" style="font-size:${r[1].length>26?12:r[1].length>21?14:15}px" fill="${active===i?'white':'#264650'}">${conceal?'分支 '+(i+1)+'  ·  ?':r[1]}</text></g>`).join('')}</svg>
 <div class="map-answer"><b>${conceal?'由動作與感覺推測分支':branchTitle(rows[active][1])+' · '+rows[active][0]}</b><p>${rows[active][2]} ｜ ${rows[active][3]}</p>${conceal?'':rows[active][4]}</div></div>`;
}
function compareTable(id,a=0,b=1){
 const r=pathways[id];return `<div class="pair">${[a,b].map((idx,n)=>`<label>對照 ${n?'B':'A'}<select data-compare="${n}">${r.map((x,i)=>`<option value="${i}" ${idx===i?'selected':''}>${branchTitle(x[1])}</option>`).join('')}</select></label>`).join('')}</div>
 ${tabulate(['項目',branchTitle(r[a][1]),branchTitle(r[b][1])],['根別','動作','感覺','定位'].map((t,i)=>[t,r[a][[0,2,3,4][i]],r[b][[0,2,3,4][i]]]))}`;
}
function compare(id){
 return `<section class="atlas-gallery"><h3>兩兩比較</h3><p>${id==='dermatomes'?'感覺欄為皮節代表區，動作欄列主要肌節。':'選擇兩條神經，找出能區分它們的保留動作。'}</p><div id="comparison">${compareTable(id)}</div></section>`;
}
