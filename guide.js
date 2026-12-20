'use strict';
function originZone(f){return f.zone??SPECIES[f.sp].zone;}
function originText(f){
 const z=originZone(f);
 return [ZONES[z].name,BANKS[z][f.spot],TIMES[f.day],BAITS[f.bait]].filter(Boolean).join(' · ');
}
function options(items,current){
 return items.map((label,i)=>'<option value="'+i+'" '+(i===current?'selected':'')+'>'+label+'</option>').join('');
}
function showForecast(initial=state){
 const z=state.zone;
 modal('<div class="overline">'+ZONES[z].name+'</div><h2>鱼情预报</h2>'+
 '<div class="settings">'+[['spot','落点',BANKS[z]],['day','时段',TIMES],['bait','鱼饵',BAITS]].map(([key,label,items])=>
 '<label>'+label+'<select id="choose-'+key+'">'+options(items,initial[key])+'</select></label>').join('')+'</div>'+
 '<p class="explain">每次抛竿遇见各鱼种的概率。标有「仅观察」的鱼会从浮漂旁游过。</p>'+
 '<div id="odds"></div><div class="row forecast-footer"><button class="minor" id="applyGear">应用设置</button>'+
 '<button class="primary" id="castNow">在这里抛竿</button></div>');
 function read(){return {day:+$('choose-day').value,bait:+$('choose-bait').value,spot:+$('choose-spot').value};}
 function refresh(){
  const {day,bait,spot}=read();
  const pool=chances(z,spot,day,bait);
  $('odds').innerHTML=pool.map(({id,prob})=>{
   const s=SPECIES[id],record=state.records[id];
   return '<div class="odds-item"><div class="between"><b>'+s.name+observeBadge(s)+'</b><small>'+
    (record?.zones?.includes(z)?'本地已收录':record?'已遇见':'未遇见')+'</small><strong>'+percent(prob)+'</strong></div>'+
    '<div class="chance"><i style="width:'+100*prob+'%"></i></div><small>'+s.note+'</small></div>';
  }).join('');
  $('odds').scrollTop=0;
 }
 $('choose-day').onchange=$('choose-bait').onchange=$('choose-spot').onchange=refresh;
 refresh();
 function commit(){
  Object.assign(state,read());save();closePanel();navigate('lake');
 }
 $('applyGear').onclick=commit;
 $('castNow').onclick=()=>{commit();autoCast();};
}
function observeBadge(s){return s.observe?'<span class="wild-tag">仅观察</span>':'';}
function showJournal(z,illustrated=false){
 const old=SPECIES.slice(0,START).map((s,i)=>i).filter(i=>state.records[i]);
 const pages=[...ZONES.map(s=>s.name),'全部',...(old.length?['初版纪念']:[])];
 const ids=z===3?WILD:z===4?old:localSpecies(z);
 const legacy=z===4,global=z===3;
 const sub=legacy?'原版鱼种保存在此，已有解锁进度保留。':global?'同一种鱼跨水域只计一次。':(openZone(z)?'本地已收录 '+count(z)+' / '+ids.length+' 种':'在'+ZONES[z-1].name+'收录两种鱼后解锁')+' · 点击鱼种查看推荐条件';
 modal('<div class="overline">FIELD NOTES</div><h2>鱼类手记</h2><p>遇见 '+WILD.filter(i=>state.records[i]).length+' 种　·　拍照收录 '+photos()+' / '+WILD.length+' 种</p>'+
 '<div class="row book-nav">'+pages.map((name,i)=>'<button data-page="'+i+'" aria-current="'+(i===z)+'">'+name+'</button>').join('')+'</div>'+
 '<p class="explain">'+sub+'</p><button id="artMode" class="minor">'+(illustrated?'返回收录进度':'查看原色图鉴')+'</button><div class="grid">'+ids.map(i=>{
  const s=SPECIES[i],r=state.records[i];
  const found=global||legacy?r?.photo:r?.zones?.includes(z);
  return '<button class="entry" data-species="'+i+'">'+(r?.photo&&!illustrated?'<img id="img'+i+'" alt="手记留影">':'<canvas id="sample'+i+'"></canvas>')+
   '<b>'+s.name+observeBadge(s)+'</b><small>'+(found?'已收录':r?'待收录':'未遇见')+(r?' · 最大 '+r.best.toFixed(1)+' cm':'')+'</small></button>';
 }).join('')+'</div>',true);
 for(const id of ids){
  const r=state.records[id];
  if(r?.photo&&!illustrated)$('img'+id).src=r.photo;else preview($('sample'+id),id,!r&&!illustrated);
 }
 $('artMode').onclick=()=>showJournal(z,!illustrated);
 for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>showJournal(+b.dataset.page,illustrated);
 for(const b of document.querySelectorAll('[data-species]'))b.onclick=()=>showDetails(+b.dataset.species,z,illustrated);
}
function showDetails(id,page,illustrated=false){
 const s=SPECIES[id],r=state.records[id],legacy=id<START;
 const detail=fieldFish.models.get(s.name)?.detail;
 const photo=r?.photo&&!illustrated;
 const tips=legacy||s.observe?[]:ZONES.map((_,z)=>({z,best:whereToFind(id,z)})).filter(p=>p.best);
 modal('<div class="overline">'+(legacy?'初版纪念':s.observe?'野外观察':'鱼种档案')+'</div><h2>'+s.name+'</h2>'+
  (photo?'<img id="memory" alt="留影">':'<canvas id="specimen"></canvas>')+
  '<p>'+(detail?detail+'<br>':'')+s.note+(r?'<br>'+(s.observe?'遇见 '+r.total+' 次':'钓获 '+r.total+' 尾')+' · 最大 '+r.best.toFixed(1)+' cm':'')+
  (photo?'<br>留影 · '+escapeText(r.name)+(r.location?'<br>'+r.location:''):'')+'</p>'+
  (s.observe?'<b>仅观察 · 在水中留影</b><p class="explain">'+s.observe+'在'+ZONES.filter((_,z)=>localSpecies(z).includes(id)).map(z=>z.name).join('、')+'遇见它时，拍照就能收录，让它留在原水域。</p>':
   legacy?'':'<b>各水域推荐条件</b><p class="explain">按游戏出现概率推荐，可直接套用</p>')+
  tips.map(({z,best})=>'<button class="recommend" data-tip="'+z+'" '+(openZone(z)?'':'disabled')+'><span><b>'+ZONES[z].name+'</b><small>'+
  BANKS[z][best.spot]+' · '+TIMES[best.day]+' · '+BAITS[best.bait]+'</small></span><b>'+(openZone(z)?percent(best.prob)+' ›':'未解锁')+'</b></button>').join('')+
  '<button id="bookBack" class="plain">返回手记</button>');
 if(photo)$('memory').src=r.photo;else preview($('specimen'),id);
 $('bookBack').onclick=()=>showJournal(page,illustrated);
 for(const b of document.querySelectorAll('[data-tip]'))b.onclick=()=>{
  const {z,best}=tips.find(p=>p.z===+b.dataset.tip);
  Object.assign(state,{zone:z,spot:best.spot,day:best.day,bait:best.bait});
  save();closePanel();navigate('lake');notify('已为'+s.name+'选好条件，点「抛竿」试试。');
 };
}
