'use strict';
const $=id=>document.getElementById(id);
const KEY='stillwater.journal.clean.folder.v1';
const tankSizes=[{limit:12,need:0},{limit:18,need:0},{limit:24,need:6},{limit:36,need:12},{limit:48,need:24}];
const blank=()=>({zone:0,records:{},fish:[],habitats:[],pending:null,night:false,selected:0,serial:0,day:0,bait:0,spot:0,capacity:tankSizes[0].limit});
let state=blank(),mode='lake',cast=null,held=false,t=0,last=0,meal=null,zen=false;
let storageOK=true;
try{
 const old=JSON.parse(localStorage.getItem(KEY));
 if(old&&Array.isArray(old.fish)&&old.records&&Array.isArray(old.habitats)&&ZONES[old.zone])state={...blank(),...old};
}catch{storageOK=false;}
// Older saves have no capacity field. Never discard fish when restoring a tank.
if(!tankSizes.some(s=>s.limit===state.capacity)||state.capacity<state.fish.length){
 state.capacity=tankSizes.find(s=>s.limit>=state.fish.length)?.limit??state.fish.length;
}
const selected=()=>state.fish.find(f=>f.id===state.selected);
const photos=()=>WILD.filter(i=>state.records[i]?.photo).length;
const count=z=>localSpecies(z).filter(i=>state.records[i]?.zones?.includes(z)).length;
const legacyCount=z=>[0,1,2].filter(i=>state.records[z*3+i]?.photo).length;
const progress=z=>count(z)+legacyCount(z);
const openZone=z=>!z||progress(z-1)>=2;
const collected=()=>Object.values(state.records).filter(r=>r.photo).length;
const hasLamp=()=>collected()>=9;
function expansion(){
 const n=collected();
 const available=tankSizes.filter(s=>s.need<=n&&s.limit>state.capacity).at(-1);
 const next=tankSizes.find(s=>s.limit>state.capacity&&s.need>n);
 return {n,available,next};
}
function upgradeTank(){
 const {available}=expansion();
 if(!available)return false;
 state.capacity=available.limit;
 return true;
}
$('expand').onclick=()=>{
 const {n,available,next}=expansion();
 const rows=tankSizes.slice(1).map(s=>{
  const status=s.limit<=state.capacity?'已扩容':n>=s.need?'可扩容':'差 '+(s.need-n)+' 种';
  return '<li class="'+(s.limit<=state.capacity?'done':n>=s.need?'ready':'')+'"><b>'+s.limit+' 尾</b><span>'+(s.need?'拍照收录 '+s.need+' 种':'首次免费')+'</span><strong>'+status+'</strong></li>';
 }).join('');
 modal('<div class="overline">AQUARIUM</div><h2>鱼缸扩容</h2>'+
  '<div class="tank-gauge"><div class="between"><b>已入住 '+state.fish.length+' / '+state.capacity+' 尾</b><span>剩余 '+(state.capacity-state.fish.length)+' 个空位</span></div>'+
  '<div><i style="width:'+state.fish.length/state.capacity*100+'%"></i></div></div>'+
  '<ul class="sizes">'+rows+'</ul><p>已拍照收录 '+n+' 种鱼，含初版纪念鱼。<br>放流后仍保留扩容进度。</p>'+
  (available?'<button id="upgrade" class="primary">免费扩至 '+available.limit+' 尾</button>':
   '<button id="upgrade" class="minor">'+(next?'再收录 '+(next.need-n)+' 种 · 查看手记':'已达最大容量 · 返回鱼缸')+'</button>'));
 $('upgrade').onclick=()=>{
  closePanel();
  if(upgradeTank()){save();tankUI();notify('鱼缸已扩容，可容纳 '+state.capacity+' 尾鱼。');}
  else if(next)showJournal(state.zone);
 };
};
const label=f=>f.nickname||SPECIES[f.sp].name;
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function save(){
 if(storageOK)try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageOK=false;}
 $('saveState').textContent=storageOK?'本机自动保存':'进度仅本次有效';
 $('saveState').classList.toggle('error',!storageOK);
}
function notify(text){
 $('notice').textContent=text;$('notice').hidden=false;
 clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('notice').hidden=true,2600);
}
function modal(html,album=false){
 $('panel').classList.toggle('album',album);$('content').innerHTML=html;
 $('close').hidden=!!state.pending;
 if(!$('panel').open)$('panel').showModal();
 $('panel').scrollTop=0;held=false;
}
function closePanel(){if(!state.pending)$('panel').close();}
$('panel').oncancel=e=>{if(state.pending)e.preventDefault();};
$('close').onclick=closePanel;
$('panel').onclick=e=>{if(e.target===$('panel'))closePanel();};
function navigate(where){
 mode=where;cast=null;held=false;meal=null;zen=false;
 $('world').className=mode==='home'?'tank':'';
 $('world').classList.toggle('moon',mode==='lake'&&state.day===3);
 $('watch').textContent='静观';$('fishing').hidden=mode!=='lake';$('aquarium').hidden=mode!=='home';
 $('view').setAttribute('aria-label',mode==='lake'?'湖面有三处鱼影，点击一处下竿':'点击选择鱼，靠近食物时它会主动进食');
 for(const name of ['home','lake'])$(name).setAttribute('aria-current',name===mode);
 $('notice').hidden=true;
 if(mode==='lake')lakeUI();else tankUI();
 makeScene();
}
$('home').onclick=()=>navigate('home');$('lake').onclick=()=>navigate('lake');
function lakeUI(){
 const z=state.zone,n=count(z);
 $('zoneNo').textContent='钓点  0'+(z+1)+'   /   03';
 $('zoneName').textContent=ZONES[z].name;
 const goal=z<2&&!openZone(z+1)?'再收录 '+(2-progress(z))+' 种，解锁'+ZONES[z+1].name:
  z<2&&!count(z+1)?'可前往'+ZONES[z+1].name:photos()===WILD.length?'已完成全图鉴':'全图鉴 '+photos()+' / '+WILD.length;
 $('mission').innerHTML='本地收录　<b>'+n+' / '+localSpecies(z).length+'</b><small>'+goal+'</small>';
 $('gear').hidden=!!cast;
 $('period').textContent=TIMES[state.day]+'⌄';$('bait').textContent=BAITS[state.bait]+'⌄';
 $('meter').hidden=cast?.phase!=='reel';
 $('action').classList.toggle('bite',cast?.phase==='bite');
 let action='抛 竿',tip='点鱼影直接下竿，或抛竿至「'+BANKS[z][state.spot]+'」';
 if(cast){
  if(cast.phase==='wait'){action='收回鱼竿';tip=BANKS[z][cast.i]+' · 看到「！」再提竿';}
  if(cast.phase==='bite'){action='提竿！';tip='鱼咬钩了，按住提竿收线';}
  if(cast.phase==='reel'){action='按住收线';tip='黄区松手，回绿再按。线松太久鱼会跑';}
 }
 $('action').textContent=action;$('tip').textContent=tip;
}
$('change').onclick=()=>{
 modal('<div class="overline">FISHING SPOTS</div><h2>选择钓点</h2><p>拍照收录两种本地鱼，就能去下一片水域。</p>'+
 ZONES.map((z,i)=>'<button class="spot" data-zone="'+i+'" '+(openZone(i)?'':'disabled')+'><b>'+z.name+'</b><small>'+
 (openZone(i)?(state.zone===i?'当前 · ':'')+'收录 '+count(i)+' / '+localSpecies(i).length:ZONES[i-1].name+'还差 '+(2-progress(i-1))+' 种')+'</small></button>').join(''));
 for(const b of document.querySelectorAll('[data-zone]'))b.onclick=()=>{state.zone=+b.dataset.zone;save();closePanel();navigate('lake');};
};
function startCast(i){
 if(cast||mode!=='lake')return;
 clearTimeout(notify.timer);
 $('notice').hidden=true;
 const a=spot(i,t);
 state.spot=i;
 const sp=sampleFish(chances(state.zone,i,state.day,state.bait));
 cast={i,sp,x:a.x/W,y:a.y/H,phase:'wait',time:1.1+Math.random()*1.25,tension:0,peak:0,progress:0};
 escapeWake=null;
 lakeUI();
}
function autoCast(){
 startCast(state.spot);
}
let escapeWake=null;
function cancelCast(text){
 if(cast.phase!=='wait'){
  escapeWake={x:cast.x,y:cast.y,i:cast.i,dir:cast.x>.5?-1:1,age:0};
 }
 cast=null;held=false;lakeUI();notify(text);
}
function actionDown(){
 if(!cast){autoCast();return;}
 if(cast.phase==='wait'){cancelCast('收竿了，换个位置试试。');return;}
 if(cast.phase==='bite'){
  const s=SPECIES[cast.sp];
  Object.assign(cast,{phase:'reel',tension:.16,loose:0,elapsed:0,run:0,
   heading:cast.x>.5?-1:1,vx:0,vy:0,runIn:.65+Math.random()*.48,
   strength:clamp(s.max/95*.65+s.speed*.24,.25,1)});
  lakeUI();fightUI(cast);
 }
 held=true;
}
const button=$('action');
button.onpointerdown=e=>{
 if(e.button!==0)return;
 button.setPointerCapture(e.pointerId);actionDown();
};
button.onpointerup=button.onlostpointercapture=button.onpointercancel=()=>held=false;
button.oncontextmenu=e=>e.preventDefault();
button.onclick=e=>{if(e.detail===0&&!cast)autoCast();};
document.addEventListener('keydown',e=>{
 if($('panel').open)return;
 if(e.key==='Escape'&&zen)$('watch').click();
 if(mode==='lake'&&(e.code==='Space'||e.key==='Enter'&&e.target===button)&&(e.target===document.body||e.target===button)){
  e.preventDefault();if(!e.repeat)actionDown();
 }
});
document.addEventListener('keyup',e=>{if(e.code==='Space'||e.key==='Enter')held=false;});
window.addEventListener('blur',()=>held=false);
document.addEventListener('visibilitychange',()=>{held=false;last=0;});
const SLACK_LIMIT=1.65;
function fightUI(f){
 const slack=f.loose>0;
 $('progress').textContent=Math.floor(f.progress*100)+'%';
 $('tension').style.left=f.tension*100+'%';
 $('meter').classList.toggle('slack',slack);
 $('meter').style.setProperty('--escape',100*f.loose/SLACK_LIMIT+'%');
 $('fight').textContent=slack?'快收线！':f.run>0?'鱼在冲刺':f.runIn<.32?'即将冲刺':f.tension>=.65?'卸力':'遛鱼中';
 $('action').textContent=slack?'赶快收线':f.tension>=.65?'松手卸力':held?'收线中…':'按住收线';
}
function fightFish(f,dt){
 f.elapsed+=dt;
 f.runIn-=dt;
 if(f.runIn<=0){
  f.run=.42+f.strength*.32;
  f.runIn=f.run+1.05+Math.random()*.68;
  f.heading=f.x<.3?1:f.x>.7?-1:-f.heading;
 }
 f.run=Math.max(0,f.run-dt);
 const sprint=f.run>0;
 const pull=sprint?.26+.25*f.strength:0;
 f.tension=clamp(f.tension+dt*(held?.52+state.zone*.055+pull:-.89+pull*.48),0,1);
 f.peak=Math.max(f.peak,f.tension);
 // A short release sheds tension. A slack line lets the fish take back ground.
 f.loose=!held&&f.tension<.055?f.loose+dt:0;
 if(held)f.progress+=dt*(.44-.034*state.zone)*(sprint?.65:1);
 else if(f.loose>.18)f.progress=Math.max(0,f.progress-dt*(.19+pull*.34));
 if(f.x<.11)f.heading=1;
 if(f.x>.88)f.heading=-1;
 const speed=(sprint?.31:.095)*(1+f.strength*.4)*(W<H?1.45:1);
 const targetY=.52+f.progress*.16+(sprint?-.035:.024*Math.sin(f.elapsed*5));
 const ease=1-Math.exp(-dt*9);
 f.vx+=(f.heading*speed+(held?(.52-f.x)*f.progress*.75:0)-f.vx)*ease;
 f.vy+=((targetY-f.y)*3-f.vy)*ease;
 f.x=clamp(f.x+f.vx*dt,.065,.93);
 f.y=clamp(f.y+f.vy*dt,.47,.72);
 if(f.tension>=1)return cancelCast('鱼线绷断了。指针到黄色时松手卸力。');
 if(f.loose>=SLACK_LIMIT)return cancelCast('鱼挣脱了！下次指针回到绿色就继续收线。');
 if(f.progress>=1)return land();
 fightUI(f);
}
function fishingStep(dt){
 if(escapeWake&&(escapeWake.age+=dt)>.95)escapeWake=null;
 if(!cast)return;
 if(cast.phase==='reel'){
  fightFish(cast,dt);
 }else{
  cast.time-=dt;
  if(cast.time<=0){
   if(cast.phase==='bite'){cancelCast('鱼游走了，再抛一竿吧。');return;}
   if(SPECIES[cast.sp].observe)return land();
   cast.phase='bite';cast.time=3.4-state.zone*.5;lakeUI();
  }
 }
}
function land(){
 const sp=cast.sp,s=SPECIES[sp],steady=!s.observe&&cast.peak<.83;
 const roll=steady?.5+Math.random()*.5:Math.random();
 const cm=Math.round((s.min+roll*(s.max-s.min))*10)/10;
 const record=state.records[sp]??={best:0,total:0};
 state.pending={sp,cm,first:!record.total,steady,zone:state.zone,day:state.day,bait:state.bait,spot:cast.i};
 if(s.observe)delete state.pending.bait;
 record.total++;record.best=Math.max(record.best,cm);
 cast=null;held=false;save();lakeUI();showCatch();
}
function preview(el,sp,hidden=false){
 el.width=540;el.height=270;
 const c=el.getContext('2d');
 drawFish(c,{sp,dir:1,phase:.6},sp>=START?270:289,135,107,4,true);
 if(hidden){
  c.globalCompositeOperation='source-in';
  c.fillStyle='#173b3b49';c.fillRect(0,0,el.width,el.height);
 }
}
function showObservation(f,s){
 const previous=!!state.records[f.sp].photo;
 modal('<div class="overline">野外偶遇 · 仅观察</div><h2>'+s.name+'</h2>'+
  '<canvas id="fieldShot" aria-label="'+s.name+'水下留影"></canvas>'+
  '<b>约 '+f.cm.toFixed(1)+' cm</b><div class="catch-place">'+originText(f)+'</div>'+
  '<p>'+s.observe+'<br>让它留在这片水域，'+(previous?'重拍会更新手记里的照片。':'拍一张照片就能收录。')+'</p>'+
  '<div class="row"><button class="minor" id="letGo">让它游走</button><button class="primary" id="capture"><svg><use href="#camera"/></svg>'+(previous?'更新留影':'拍照收录')+'</button></div>');
 fieldPortrait($('fieldShot'),f);
 function finish(capture){
  const a=spot(f.spot,t);
  escapeWake={x:a.x/W,y:a.y/H,i:f.spot,dir:a.x>W/2?-1:1,age:0};
  state.pending=null;
  if(capture)recordPhoto(f,$('fieldShot'));
  else{save();closePanel();notify(s.name+'游回了深水。');}
 }
 $('letGo').onclick=()=>finish(false);
 $('capture').onclick=()=>finish(true);
}
function showCatch(){
 const {sp,cm,first}=state.pending,s=SPECIES[sp],full=state.fish.length>=state.capacity;
 if(s.observe)return showObservation(state.pending,s);
 const {n,available,next}=expansion();
 const hint=available?'可免费扩至 '+available.limit+' 尾，保留所有住客。':next?'再收录 '+(next.need-n)+' 种可扩至 '+next.limit+' 尾。':'已达最大容量，可选择一条旧鱼放流。';
 modal('<div class="overline">'+(first?'第一次钓到':'本次渔获')+(state.pending.steady?' · 稳稳收线':'')+'</div><canvas id="specimen"></canvas><h2>'+s.name+'</h2>'+
 '<b>'+cm.toFixed(1)+' cm</b><div class="catch-place">'+originText(state.pending)+'</div><p>'+s.note+'<br>'+(full?'鱼缸已满。'+hint:'带回鱼缸照料，再拍照收录。')+'</p>'+
 '<input id="nickname" maxlength="10" placeholder="给它起个名字（可选）" aria-label="昵称">'+
 (full&&available?'<button class="primary" id="expandKeep">免费扩容并带回</button>':'')+
 '<div class="row"><button class="minor" id="returnFish">放回湖里</button><button class="'+(full&&available?'minor':'primary')+'" id="keep">'+(full?'选择替换':'带回鱼缸')+'</button></div>');
 preview($('specimen'),sp);
 if($('expandKeep'))$('expandKeep').onclick=()=>{
  if(!upgradeTank())return;
  keepFish($('nickname').value.trim());
  notify('鱼缸已扩至 '+state.capacity+' 尾，新鱼已入住。');
 };
 $('returnFish').onclick=()=>{state.pending=null;save();closePanel();notify('放流成功，钓获尺寸已记在手记里。');};
 $('keep').onclick=()=>{
  const nickname=$('nickname').value.trim();
  if(!full){keepFish(nickname);return;}
  modal('<h2>选择放流的鱼</h2><p>已经拍过的照片会保留。</p>'+state.fish.map(f=>'<button class="spot" data-replace="'+f.id+'">'+escapeText(label(f))+' · '+f.cm+' cm</button>').join('')+'<button class="plain" id="back">取消</button>');
  $('back').onclick=showCatch;
  for(const b of document.querySelectorAll('[data-replace]'))b.onclick=()=>releaseDialog(+b.dataset.replace,nickname);
 };
}
function keepFish(nickname){
 if(SPECIES[state.pending.sp].observe||state.fish.length>=state.capacity){showCatch();return;}
 const {sp,cm,zone,day,bait,spot}=state.pending;
 state.selected=++state.serial;
 state.fish.push({sp,cm,zone,day,bait,spot,nickname,id:state.selected,fed:false,photo:false});
 state.pending=null;save();closePanel();navigate('home');
}
function releaseDialog(id,replacement){
 const fish=state.fish.find(f=>f.id===id);
 modal('<h2>放回湖里？</h2><p>将「'+escapeText(label(fish))+'」放回'+ZONES[originZone(fish)].name+'。<br>这条鱼将离开鱼缸，已有照片会保留。</p><div class="row"><button class="minor" id="back">取消</button><button class="danger" id="release">确认放流</button></div>');
 $('back').onclick=state.pending?showCatch:closePanel;
 $('release').onclick=()=>{
  state.fish=state.fish.filter(f=>f.id!==id);swimmers.delete(id);meal=null;
  if(state.pending){keepFish(replacement);return;}
  state.selected=state.fish[0]?.id||0;save();closePanel();tankUI();
 };
}
$('journal').onclick=()=>showJournal(state.zone);
$('period').onclick=$('bait').onclick=$('forecast').onclick=()=>showForecast();
const swimmers=new Map();
function choose(id){
 if(!id||meal)return;
 state.selected=id;save();tankUI();
}
function tankUI(){
 const f=selected();
 $('population').textContent=state.fish.length+' / '+state.capacity+' 尾　·　收录 '+photos()+' / '+WILD.length+' 种';
 const {available,next}=expansion();
 $('expand').textContent=available?'＋ 免费扩容':next?'鱼缸扩容':'最大容量';
 $('expand').classList.toggle('available',!!available);
 $('night').hidden=!hasLamp();
 $('night').textContent=state.night?'日光灯':'星夜灯';
 if(!f){
  $('care').innerHTML='<p>鱼缸还空着，去湖边找第一位住客吧。</p><button class="primary" id="go">去钓鱼</button>';
  $('go').onclick=()=>navigate('lake');return;
 }
 const s=SPECIES[f.sp],ready=state.habitats.includes(s.habitat);
 let description,controls;
 if(meal){
  description='等它游过来，吃掉金色的饲料。';controls='';
 }else if(!f.fed){
  description='刚入缸，先喂它一点饲料吧。';controls='<button class="primary" id="feed">投喂</button>';
 }else if(!ready){
  description=s.note+' 为它布置'+HABITATS[s.habitat]+'。';
  controls=HABITATS.map((name,i)=>'<button class="choice" data-habitat="'+i+'" '+(state.habitats.includes(i)?'disabled':'')+'>'+name+'</button>').join('');
 }else{
  description=f.photo?'已经收录，随时可以更新照片。':'它喜欢这里的'+HABITATS[s.habitat]+'，可以拍照收录了。';
  controls='<button class="primary" id="photo"><svg><use href="#camera"/></svg>'+(f.photo?'重拍':'拍照收录')+'</button>';
  if(f.photo)controls+='<button class="choice" id="again">再去钓鱼</button><button class="choice" id="feed">投喂</button>';
 }
 const many=state.fish.length>1&&!meal;
 $('care').innerHTML='<div class="row">'+(many?'<button id="prev" aria-label="上一条">◀</button>':'')+
 '<strong>'+escapeText(label(f))+'</strong><span>'+(f.nickname?s.name+' · ':'')+f.cm.toFixed(1)+' cm</span>'+
 (many?'<button id="next" aria-label="下一条">▶</button>':'')+'</div><p>'+description+'</p><div class="row">'+controls+
 (meal?'':'<button class="plain" id="remove">放流</button>')+'</div>';
 if(many)for(const [id,k] of [['prev',-1],['next',1]])$(id).onclick=()=>choose(state.fish[(state.fish.indexOf(f)+k+state.fish.length)%state.fish.length].id);
 if($('remove'))$('remove').onclick=()=>releaseDialog(f.id);
 if($('feed'))$('feed').onclick=()=>{
  const a=swimmer(f);
  meal={x:a.x<.5?.64:.36,y:.28,target:.48};tankUI();
 };
 for(const el of document.querySelectorAll('[data-habitat]'))el.onclick=()=>{
  const i=+el.dataset.habitat;state.habitats.push(i);save();makeScene();tankUI();
  if(s.habitat!==i)notify('已布置'+HABITATS[i]+'，它更喜欢'+HABITATS[s.habitat]+'。');
 };
 if($('photo'))$('photo').onclick=()=>photograph(f);
 if($('again'))$('again').onclick=()=>navigate('lake');
}
$('watch').onclick=()=>{
 zen=!zen;$('world').classList.toggle('zen',zen);$('watch').textContent=zen?'退出静观':'静观';
};
$('night').onclick=()=>{state.night=!state.night;save();makeScene();tankUI();};
const taps=[];
function swimmer(f){
 if(!swimmers.has(f.id)){
  const s=SPECIES[f.sp],bottom=['cat','goby','loach','eel','dots'].includes(s.kind);
  const surface=['silver','filter','marble','bars'].includes(s.kind);
  const depth=bottom?.61:surface?.38:.49;
  const x=.17+.66*(f.id*.618034%1),dir=x<.5?1:-1;
  swimmers.set(f.id,{x,y:depth+.065*Math.sin(f.id*3.74),dir,angle:0,phase:f.id*3.65,sp:f.sp,hunger:1,
   depth,range:bottom||surface?.084:.16,heading:dir,cruise:0,panic:0,vx:dir*80,vy:0,beat:0,turn:1});
 }
 return swimmers.get(f.id);
}
function disturb(x,y,tap){
 const radius=Math.min(W,H)*(tap?.31:.22);
 if(tap)taps.push({x:x/W,y:y/H,age:0});
 for(const f of state.fish){
  if(meal&&f.id===state.selected)continue;
  const a=swimmer(f),dx=a.x*W-x,dy=a.y*H-y,d=Math.hypot(dx,dy);
  if(d>radius||(!tap&&a.panic>.14))continue;
  // Near a wall, escape along it instead of pressing against the glass.
  const side=a.x<.18?1:a.x>.82?-1:Math.sign(dx)||a.dir;
  const vertical=a.y<.35?1:a.y>.65?-1:Math.sign(dy)||Math.sign(Math.sin(a.phase));
  a.heading=side;
  a.escapeY=vertical*(.22+.55*Math.abs(dy)/(d||1));
  a.panic=(tap?.64:.39)+.31*(1-d/radius);
  a.cruise=0;
 }
}
function swimFish(dt){
 for(const wave of taps)wave.age+=dt;
 while(taps.length&&taps[0].age>.68)taps.shift();
 const unit=clamp(Math.min(W*.16,H*.26),68,225);
 for(const f of state.fish){
  const a=swimmer(f),food=meal&&f.id===state.selected?meal:null;
  const speed=SPECIES[f.sp].speed;
  let vx,vy;
  a.panic=Math.max(0,a.panic-dt);
  if(food){
   food.y=Math.min(food.target,food.y+dt*.16);
   const dx=food.x-a.x,dy=food.y-a.y,d=Math.hypot(dx,dy);
   const rate=Math.min(5,.4/(d||1));
   vx=dx*W*rate;vy=dy*H*rate;
   if(d<.022){
    f.fed=true;meal=null;a.cruise=0;save();tankUI();
   }
  }else if(a.panic){
   const dash=unit*(1.25+2.5*a.panic);
   vx=a.heading*dash;vy=a.escapeY*dash;
  }else{
   a.cruise-=dt;
   if(a.cruise<=0){
    a.cruise=1.2+Math.random()*3.3;
    if(Math.random()<.22&&a.x>.2&&a.x<.8)a.heading*=-1;
    a.goalY=a.depth+(Math.random()*2-1)*a.range;
    a.pace=.68+Math.random()*.62;
    a.kick=Math.random()*.36;
   }
   a.kick=Math.max(0,a.kick-dt);
   vx=a.heading*unit*speed*(a.pace+a.kick*1.6+.12*Math.sin(a.beat*.55));
   vy=clamp((a.goalY-a.y)*H*1.35,-unit*.6,unit*.6)+Math.sin(t*2.1+a.phase)*unit*.09;
  }
  const margin=clamp(fishSize(f)*1.4/W,.045,.15);
  if(!food&&((a.x<=margin+.028&&vx<0)||(a.x>=1-margin-.028&&vx>0))){
   a.heading*=-1;vx=-vx;a.cruise=0;
  }
  const blend=1-Math.exp(-dt*(food?16:a.panic?18:5));
  a.vx+=(vx-a.vx)*blend;a.vy+=(vy-a.vy)*blend;
  a.x=clamp(a.x+a.vx*dt/W,margin,1-margin);
  a.y=clamp(a.y+a.vy*dt/H,.27,.72);
  if(Math.abs(a.vx)>unit*.09)a.dir=Math.sign(a.vx);
  a.turn=.34+.66*clamp(Math.abs(a.vx)/(unit*.4),0,1);
  a.angle+=(a.dir*clamp(Math.atan2(a.vy,Math.abs(a.vx)+16),-.68,.68)-a.angle)*(1-Math.exp(-dt*8));
  a.beat+=dt*(4+Math.min(23,Math.hypot(a.vx,a.vy)/unit*6.5));
 }
 // Separate neighbours gently while keeping the feeding fish on course.
 const school=state.fish.map(swimmer),radii=state.fish.map(fishSize);
 for(let i=0;i<school.length;i++)for(let j=i+1;j<school.length;j++){
  const a=school[i],b=school[j];
  const dx=(a.x-b.x)*W,dy=(a.y-b.y)*H*1.65;
  const space=(radii[i]+radii[j])*1.04,d2=dx*dx+dy*dy;
  if(d2>=space*space)continue;
  const dist=Math.sqrt(d2)||1,push=(space-dist)*dt*5/dist;
  for(const k of [i,j]){
   if(meal&&state.fish[k].id===state.selected)continue;
   const p=school[k],sign=k===i?1:-1;
   p.x=clamp(p.x+sign*dx*push/W,.08,.92);
   p.y=clamp(p.y+sign*dy*push/H,.29,.71);
  }
 }
}
function fishSize(f){
 const scale=Math.sqrt(12/Math.max(12,state.fish.length));
 const normal=clamp(Math.min(W,H)*.068,24,65)*(.78+Math.sqrt(f.cm)*.077);
 return normal*Math.max(scale,!zen&&f.id===state.selected?.83:.5);
}
function drawTank(photo=false){
 if(!photo)for(const wave of taps){
  const k=wave.age/.68;
  ripple(wave.x*W,wave.y*H,Math.min(W,H)*.19,.08+k,.7*(1-k));
 }
 for(let i=0;i<40;i++){
  const x=W*((i*.673)%1)+Math.sin(i+t)*8,y=H*(1-(i*.361+t*.053)%1);
  g.strokeStyle='#dcfff44d';g.lineWidth=.9;g.beginPath();g.arc(x,y,1+i%4,0,TAU);g.stroke();
 }
 for(const f of state.fish.slice().sort((a,b)=>Number(a.id===state.selected)-Number(b.id===state.selected))){
  const a=swimmer(f),x=a.x*W,y=a.y*H,r=fishSize(f);
  if(f.id===state.selected&&!zen&&!photo){
   halo(g,x,y,r*2.2,'#98ffcd66');
   poly(g,[[x-5,y-r-7],[x+5,y-r-7],[x,y-r]],'#fff2c8');
  }
  drawFish(g,a,x,y,r,t*60);
 }
 if(meal){
  const x=meal.x*W,y=meal.y*H;
  halo(g,x,y,34,'#ffdc6eba');
  for(let j=0;j<5;j++)ellipse(g,x+Math.sin(j*14)*9,y+Math.cos(j*3)*5,3,3,'#ffc15e');
 }
}
function photograph(f){
 const a=swimmer(f);
 g.drawImage(back,0,0,W,H);drawTank(true);
 const photo=document.createElement('canvas');photo.width=560;photo.height=280;
 const w=Math.min(W,H*2,fishSize(f)*4.8),h=w/2;
 const x=clamp(a.x*W-w*.5,0,W-w),y=clamp(a.y*H-h*.5,0,H-h);
 photo.getContext('2d').drawImage(canvas,x*dpr,y*dpr,w*dpr,h*dpr,0,0,560,280);
 f.photo=true;recordPhoto(f,photo);
}
function recordPhoto(f,photo){
 const z=originZone(f),r=state.records[f.sp],old=progress(z),lit=hasLamp(),total=photos(),previous=expansion().available;
 const wild=mode==='lake';
 r.photo=photo.toDataURL('image/jpeg',.83);r.name=label(f);r.location=originText(f);
 r.zones=[...new Set([...(r.zones||[]),z])];save();
 if(wild)lakeUI();else tankUI();
 const unlocked=z<2&&old<2&&progress(z)>=2,all=!lit&&hasLamp();
 const {available}=expansion();
 const next=unlocked?z+1:z;
 const message=unlocked?'新钓点「'+ZONES[next].name+'」已解锁！':ZONES[z].name+' · 本地收录 '+count(z)+' / '+localSpecies(z).length+' 种';
 modal('<div class="overline">收录 '+photos()+' / '+WILD.length+'</div><h2>'+escapeText(label(f))+'</h2><img id="shot" alt="刚拍下的照片" style="width:100%;border-radius:16px"><p>'+
 (wild?'留影已存入手记，'+SPECIES[f.sp].name+'游回了深水。<br>':'')+
 (photos()===WILD.length&&total<photos()?'恭喜，全部鱼种已收录！':message)+(all?'<br>累计九种，星夜灯已解锁。':'')+
 (available&&available!==previous?'<br>可在鱼缸免费扩至 '+available.limit+' 尾。':'')+
 '</p><div class="row"><button class="minor" id="stay">'+(wild?'查看手记':'留在鱼缸')+'</button><button class="primary" id="continue">'+(all?'点亮星夜灯':unlocked?'去'+ZONES[next].name:'继续钓鱼')+'</button></div>');
 $('shot').src=r.photo;$('stay').onclick=wild?()=>showDetails(f.sp,z):closePanel;
 $('continue').onclick=()=>{closePanel();if(all){if(wild)navigate('home');$('night').click();return;}state.zone=next;save();navigate('lake');};
}
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
 if(mode==='lake'){
  if(cast&&cast.phase==='bite'){actionDown();held=false;return;}
  if(cast||y<H*.41||y>H*.83)return;
  const distances=[0,1,2].map(i=>{const a=spot(i,t);return Math.hypot(a.x-x,a.y-y);});
  startCast(distances.indexOf(Math.min(...distances)));
 }else{
  disturb(x,y,true);
  if(zen||meal)return;
  let closest=Infinity,target;
  for(const f of state.fish){
   const a=swimmer(f),d=Math.hypot(a.x*W-x,a.y*H-y);
   if(d<fishSize(f)*1.48&&d<closest){closest=d;target=f.id;}
  }
  choose(target);
 }
};
canvas.onpointermove=e=>{
 if(mode!=='home'||$('panel').open)return;
 const box=canvas.getBoundingClientRect();
 disturb(e.clientX-box.left,e.clientY-box.top,false);
};
function frame(now){
 requestAnimationFrame(frame);
 const dt=last?Math.min(.08,(now-last)/1000):0;last=now;
 if(document.hidden||$('panel').open)return;
 t+=dt;
 g.drawImage(back,0,0,W,H);
 if(mode==='lake'){fishingStep(dt);renderLake(t);}
 else{swimFish(dt);drawTank();}
}
resizeScene();navigate('lake');save();
if(state.pending)showCatch();
new ResizeObserver(resizeScene).observe(canvas);
requestAnimationFrame(frame);
