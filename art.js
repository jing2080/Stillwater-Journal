'use strict';
const canvas=document.getElementById('view'),g=canvas.getContext('2d');
const back=document.createElement('canvas'),b=back.getContext('2d');
let W,H,dpr,seed;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
function grad(c,y1,y2,colors){
 const fill=c.createLinearGradient(0,y1,0,y2);
 colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));return fill;
}
function line(c,points,color,width=1){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();
 points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
}
function poly(c,points,color){
 c.fillStyle=color;c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();c.fill();
}
function halo(c,x,y,r,color){
 const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00');
 c.fillStyle=f;c.fillRect(x-r,y-r,r*2,r*2);
}
function resizeScene(){
 W=canvas.clientWidth;H=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,2);
 for(const c of [g,b]){
  c.canvas.width=Math.round(W*dpr);c.canvas.height=Math.round(H*dpr);
  c.setTransform(dpr,0,0,dpr,0,0);c.lineCap='round';c.lineJoin='round';
 }
 makeScene();
}
function pine(c,x,y,h,color){
 const w=h*(.12+.12*random());
 c.fillStyle=color;c.fillRect(x-h*.017,y-h,h*.034,h*1.06);
 for(let i=1;i<=5;i++){
  const k=i/5,f=y-h*(.95-k*.89);
  poly(c,[[x-w*k,f],[x,f-h*(.18+.32*k)],[x+w*k,f],[x,f-h*.05]],color);
 }
}
function pads(c,x,y,s){
 for(let i=0;i<12;i++){
  const px=x+(random()-.5)*s*6,py=y+(random()-.5)*s*1.55,r=s*(.3+random()*.65);
  ellipse(c,px+3,py+3,r,r*.29,'#072f34a6');
  c.save();c.translate(px,py);c.scale(1,.28);c.beginPath();c.moveTo(0,0);c.arc(0,0,r,.35,6.2);c.closePath();
  c.fillStyle=['#427c5b','#80a966','#5b9871'][i%3];c.fill();c.strokeStyle='#d7df9a8a';c.lineWidth=1;c.stroke();c.restore();
 }
 for(let i=-3;i<=3;i++)ellipse(c,x+i*s*.1,y-s*.2,s*.1,s*.29,i%2?'#ffd9ac':'#fff8d6',i*.38);
 ellipse(c,x,y,s*.18,s*.07,'#efac4e');
}
function reed(c,x,y,h,color){
 const k=(random()-.55)*h*.65;
 c.fillStyle=color;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+k*.4,y-h*.72,x+k,y-h);c.quadraticCurveTo(x+k*.18,y-h*.65,x-h*.035,y);c.fill();
 if(random()<.23){
  line(c,[[x,y],[x+k,y-h]],color,1.4);
  ellipse(c,x+k,y-h,h*.021,h*.102,'#81502f',Math.atan(k/h));
 }
}
function lakeBackdrop(z){
 const zone=ZONES[z],h=H*.46,sx=W*.62,sy=h*[.66,.37,.7,.56][state.day],s=Math.min(W,H);
 const moon=state.day===3;
 const sky=[zone.sky,['#87c6df','#c7e6eb',zone.sky[1]],['#ddafc3','#ffd096','#e77a55'],['#102140','#35436c','#667499']][state.day];
 b.fillStyle=grad(b,0,h,sky);b.fillRect(0,0,W,h+2);
 if(moon)for(let i=0;i<125;i++)ellipse(b,W*(i*.618%1),h*(i*.8127%1),.94,.94,'#fff9cba4');
 halo(b,sx,sy,s*.39,moon?'#cfddff73':'#ffefa68c');ellipse(b,sx,sy,s*.053,s*.053,moon?'#f6fdff':'#fffde1');
 for(let i=0;i<34;i++){
  const x=random()*W,y=random()*h*.79;
  ellipse(b,x,y,W*(.02+random()*.14),H*(.001+random()*.006),'#fffff52b');
 }
 for(let layer=0;layer<4;layer++){
  const base=h*(.79+layer*.069),color=moon?['#515f85','#434e79','#2a4264','#14294a'][layer]:zone.hills[layer];
  let ridge=[],noise=0;
  for(let i=0;i<=400;i++){
   const k=i/400,x=W*k;
   noise=noise*.93+(random()-.5)*H*.005;
   const wave=Math.sin(k*17+layer*3+z)*.044+Math.cos(k*28+layer)*.026;
   const shore=(Math.pow(Math.abs(k-.59),1.15)*.34+wave)*H;
   const y=base-shore*(1-layer*.14)+noise+(layer===3?H*.072:0);
   ridge.push([x,y]);
   if(layer>=2&&y<h)pine(b,x,y+4,H*(.012+random()**2*.049)*(layer===2?.68:1),color);
  }
  poly(b,[[0,h+5],...ridge,[W,h+5]],grad(b,base-H*.09,h,[color,layer===3?color:moon?'#59698c':zone.hills[0]]));
 }
 for(let i=0;i<8;i++){
  const x=W*(.34+i*.024),y=h*(.59-.045*Math.sin(i*.75)+random()*.025),w=s*(.004+random()*.006);
  line(b,[[x-w,y-2],[x,y+1],[x+w*.9,y-3]],'#315559ae',1.4);
 }
 b.fillStyle=grad(b,h,H,moon?['#52698c','#234361','#0c243d','#06142e']:zone.lake);b.fillRect(0,h,W,H-h);
 // Reflect the shoreline in short displaced strips.
 b.save();
 for(let i=0;i<h-4;i+=3){
  b.globalAlpha=.33*(1-i/h)**2;
  b.drawImage(back,0,(h-i-3)*dpr,W*dpr,3*dpr,(random()-.5)*(3+i*.22),h+i,W,3.5);
 }
 b.restore();
 for(let i=0;i<650;i++){
  const k=random()**1.7,y=h+k*H*.5,x=random()*W;
  ellipse(b,x,y,(3+random()**2*W*.055)*(1-k*.4),.32+k*.55,i%2?'#fcf9c331':'#123d431f');
 }
 for(let i=0;i<230;i++){
  const k=random()**1.6;
  ellipse(b,sx+(random()+random()-1)*W*(.05+k*.24),h+k*H*.39,1+random()**2*W*.024,.32+random()*.7,'#fff3b8'+(k>.4?'42':'b3'));
 }
 for(const side of [0,1]){
  b.save();if(side){b.translate(W,0);b.scale(-1,1);}
  if(z===1)for(let i=0;i<44;i++){
   const x=random()**2*W*.19,y=H*(.49+random()*.07),r=s*(.006+random()*.037);
   ellipse(b,x,y,r,r*.54,grad(b,y-r*.55,y+r*.5,['#a0b5ae','#485f60','#293b43']));
  }
  for(let i=0;i<(z===1?14:95);i++){
   const x=random()**2*W*.21;
   reed(b,x,H*.53+random()*H*.025,(1-x/W*4.6)*H*(.045+random()*.12),i%2?'#254e43':'#406348');
  }
  if(z===0||z===2&&!side){
   pads(b,W*.075,H*(side?.58:.73),s*.034);
   pads(b,W*.16,H*(side?.62:.78),s*.021);
  }
  b.restore();
 }
 // Low timber jetty at the right edge.
 for(let i=0;i<6;i++){
  const y=H*(.805+i*.043),x=W*(.87-i*.033);
  poly(b,[[x,y],[W,y-H*.024],[W,y+H*.013],[x-W*.031,y+H*.04]],i%2?'#795444':'#865d49');
  line(b,[[x,y],[W,y-H*.024]],'#e3a46f99',2);
  for(let j=0;j<22;j++){
   const a=random(),xx=x+(W-x)*a,yy=y-a*H*.024+random()*H*.024;
   line(b,[[xx,yy],[xx+random()*W*.045,yy-1.3]],'#3b2c292f');
  }
 }
 for(const [x,y] of [[.91,.81],[.775,.975]]){
  const r=s*.03;b.fillStyle='#402e29';b.fillRect(x*W-r,y*H-r*2,r*2,r*3.4);
  ellipse(b,x*W,y*H-r*2,r,r*.36,'#b68659');
  ellipse(b,x*W,y*H-r*2,r*.7,r*.21,'#8a5b43');
 }
 for(let i=0;i<78;i++){
  const x=random()**2*W*.31;
  reed(b,x,H*1.05,(1-x/W*2.5)*H*(.17+random()*.23),['#0b3634','#1c5350','#41705b','#153e37'][i%4]);
 }
 if(moon){b.fillStyle='#091a4055';b.fillRect(0,h,W,H-h);}
 b.fillStyle=grad(b,H*.74,H,['#031d2100','#031d2155','#031d21a6']);b.fillRect(0,H*.74,W,H*.26);
}
function garden(c,x,y,h,phase){
 for(let j=-4;j<=4;j++){
  const len=h*(.8+.23*Math.sin(j*13.81+phase)),bend=j*len*.115;
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+bend*.35,y-len*.5,x+bend+len*.12,y-len*.7,x+bend,y-len);
  c.bezierCurveTo(x+bend+len*.22,y-len*.64,x+bend*.45+len*.12,y-len*.3,x+len*.04,y);
  c.fillStyle=['#64c4a6','#308775','#408d73','#1b7165','#53a788'][j+4>=5?j-1:j+4];c.fill();
 }
}
function tankBackdrop(){
 const night=state.night;
 b.fillStyle=grad(b,0,H,night?['#262958','#203255','#0c193c','#071126']:['#15535b','#287c80','#105260','#062633']);
 b.fillRect(0,0,W,H);halo(b,W*.48,0,H*.8,night?'#b889fb55':'#b3fce566');
 for(let i=0;i<18;i++){
  const x=random()*W;
  poly(b,[[x,0],[x+random()*W*.08,0],[x+H*.43,H],[x+H*.22,H]],grad(b,0,H,['#c5fff624','#bdffec00']));
 }
 for(let i=0;i<120;i++){
  const x=random()*W,y=random()*H;
  ellipse(b,x,y,1.1,1.1,night?'#ffeaba9c':'#d6eff44d');
 }
 const s=Math.min(W,H);
 for(let i=0;i<36;i++)ellipse(b,random()*W,H*.94,s*random()*.32,s*random()*.13,'#082c36cc');
 if(state.habitats.includes(2)){
  const twig=(x,y,a,len,r,n)=>{
   const bend=(random()-.5)*.68,endX=x+len*Math.cos(a+bend),endY=y+len*Math.sin(a+bend);
   const midX=x+len*.48*Math.cos(a),midY=y+len*.48*Math.sin(a);
   b.beginPath();b.moveTo(x-r,y+r*.38);b.quadraticCurveTo(midX-r,midY,endX-r*.42,endY);
   b.lineTo(endX+r*.42,endY);b.quadraticCurveTo(midX+r,midY,x+r,y-r*.6);
   b.fillStyle=grad(b,endY,y,['#76584a','#3b3031']);b.fill();
   line(b,[[x+r*.44,y],[midX+r*.5,midY],[endX,endY]],'#ce966639',r*.16);
   if(n>0){
    twig(endX,endY,a-.32,len*.76,r*.53,n-1);
    twig(endX,endY,a+.63,len*.66,r*.44,n-1);
   }
  };
  twig(W*.88,H*.99,-2.18,s*.245,s*.079,4);
 }
 if(state.habitats.includes(1)){
  for(let i=0;i<22;i++){
   const x=W*.07+random()*W*.28,y=H*.88+random()*H*.055,r=s*(.03+random()*.095);
   ellipse(b,x,y,r,r*.65,grad(b,y-r*.7,y+r*.4,['#849f94','#365c5b','#143a40']),random()-.5);
  }
 }
 if(state.habitats.includes(0)){
  for(let i=0;i<20;i++){
   const x=(i%2?random()*.18:1-random()*.11)*W;
   b.globalAlpha=.46+random()*.45;garden(b,x,H*1.02,s*(.12+random()*.37),i);
   if(i%4===0)for(let j=0;j<4;j++)reed(b,x,H,s*(.15+random()*.33),'#489c82');
  }
  b.globalAlpha=1;
 }
 for(let i=0;i<360;i++){
  const x=random()*W,y=H*(.932+random()*.07),r=s*(.002+.012*random());
  ellipse(b,x,y,r,r*.56,['#839181','#567c72','#199080','#1e5a5f'][i%4]);
 }
 b.fillStyle=grad(b,0,H*.42,['#001d2d70','#001d2d00']);b.fillRect(0,0,W,H*.42);
 b.fillStyle=grad(b,H*.72,H,['#011e2e00','#031621aa']);b.fillRect(0,H*.72,W,H*.28);
}
// The observation card and its saved photo share the same underwater view.
function fieldPortrait(el,f){
 el.width=560;el.height=280;
 const c=el.getContext('2d'),night=f.day===3;
 c.fillStyle=grad(c,0,280,night?['#49748a','#173e55','#0c2334']:['#80bbaa','#236465','#0b353b']);
 c.fillRect(0,0,560,280);
 halo(c,195,-5,286,night?'#adddff45':'#fff2c67a');
 for(const x of [90,150,174,260,485]){
  poly(c,[[x,0],[x+8+x%41,0],[x+176,280],[x+90,280]],grad(c,0,245,['#fff7c91c','#ffffff00']));
 }
 for(let i=0;i<85;i++)ellipse(c,i*129%560,i*i*13%271,1+i%3*.45,1+i%3*.45,'#faffeb40');
 for(let i=0;i<34;i++){
  const x=i*97%600-20,y=234+i*1.5+Math.cos(i*3)*8;
  ellipse(c,x,y,22+i%6*6,12+i%7,grad(c,y-17,y+6,[night?'#547382':'#708d78','#113a40','#0c2c32']),Math.sin(i)*.19);
 }
 drawFish(c,{sp:f.sp,dir:f.cm%2>1?1:-1,phase:0,angle:-.055},280,132,97,0,true);
}
function makeScene(){
 seed=327+state.zone*71;
 if(mode==='lake')lakeBackdrop(state.zone);else tankBackdrop();
 // Fine grain stays fixed between animation frames.
 for(let i=0;i<W*H*.046;i++){
  b.fillStyle=i%2?'#ffffff0a':'#0018160b';b.fillRect(random()*W,random()*H,1,1);
 }
}
function ripple(x,y,r,k,alpha){
 g.beginPath();g.ellipse(x,y,r*k,r*.33*k,0,0,TAU);g.strokeStyle='rgba(255,245,197,'+alpha+')';g.lineWidth=1.4;g.stroke();
}
function rod(tx,ty,bend){
 const p=u=>[W*.986+(tx-W*.986)*u+Math.sin(Math.PI*u)*bend,H*1.04+(ty-H*1.04)*u-Math.sin(Math.PI*u)*bend*.56];
 for(const outer of [true,false])for(let j=0;j<60;j++){
  const u=j/60,r=(W<700?9:14)*(1-u)+1.5;
  const fill=j<10?'#9d6337':j%12<2?'#382f29':'#deb477';
  line(g,[p(u),p(u+1/60)],outer?'#402c23':fill,outer?r+1.6:r*.66);
 }
 for(const u of [.35,.6,.8,1]){
  const [x,y]=p(u);
  g.beginPath();g.arc(x-3,y+2,3.5-u,0,TAU);g.strokeStyle='#362f28';g.lineWidth=1.4;g.stroke();
 }
}
function spot(i,t){
 const phone=W<H*.84;
 return {x:W*((phone?[.2,.5,.79]:[.26,.5,.747])[i]+(phone?.046:.072)*Math.sin(t*.78+3*i)),y:H*((phone?[.565,.68,.56]:[.595,.69,.574])[i]+.023*Math.sin(t*1.23+2*i))};
}
function shadowFish(x,y,r,dir,tilt,wag){
 g.save();g.translate(x,y);g.rotate(tilt);g.scale(dir,1);
 ellipse(g,0,0,r,r*.29,'#0c383ee0');
 poly(g,[[-r*.7,0],[-r*1.45,r*(wag-.32)],[-r*1.4,r*(wag+.32)]],'#0b3c42d9');
 ellipse(g,r*.15,-r*.1,r*.49,r*.04,'#9fd2b966');g.restore();
}
function swimmingWake(x,y,r,dir,clock,fast){
 for(let j=0;j<6;j++){
  const k=(clock*(fast?3.8:1.8)+j/6)%1;
  const spray=Math.sin(j*8.42)*k;
  ellipse(g,x-dir*r*(.85+1.8*k),y+r*(fast?.72:.35)*spray,3.2*(1-k),1.6*(1-k),'#fffde4bb');
 }
}
function renderLake(t){
 const s=Math.min(W,H);
 if(state.zone===2)for(let i=0;i<60;i++){
  const x=(i*.362+t*.081)%1*W,y=H*(.49+.23*(i*.863%1));
  line(g,[[x,y],[x+s*.066,y-1]],'#ffefc533',1);
 }
 for(let j=0;j<46;j++){
  const x=W*(.61+Math.sin(j*539+t*.4)*(.04+.12*(j%8)/8)),y=H*(.46+(j*.173%1)*.28);
  ellipse(g,x,y,3+Math.sin(j*37+t*2)*3,.85,'#ffefb9ae');
 }
 for(let i=0;i<3;i++){
  const a=spot(i,t),r=clamp(s*.044,14,46)*(i===1?1.24:1);
  if(cast?.i===i||escapeWake?.i===i)continue;
  g.save();if(cast)g.globalAlpha=.42;
  shadowFish(a.x,a.y,r,Math.cos(t*.78+i*3)>0?1:-1,.15*Math.sin(i+t),Math.sin(5*t+i)*.24);
  g.restore();
  if(!cast){
   const k=(t*.52+i*.33)%1;
   ripple(a.x,a.y,r*2.3,.63+k*.5,.67*(1-k));ripple(a.x,a.y,r*2.15,.67,.55);
   const chosen=state.spot===i,y=a.y-r*.7-17,name=BANKS[state.zone][i];
   g.save();g.font=(W<600?'12':'14')+'px "Microsoft YaHei", sans-serif';
   const w=g.measureText(name).width+22;
   g.beginPath();g.roundRect(a.x-w/2,y-13,w,26,13);g.fillStyle=chosen?'#ffdf9d':'#102e36be';g.fill();
   g.fillStyle=chosen?'#1d443a':'#fffbe9';g.textAlign='center';g.textBaseline='middle';g.fillText(name,a.x,y+1);g.restore();
  }
 }
 const tipX=W*.83,tipY=H*.4;
 if(!cast){
  if(escapeWake){
   const {age,dir,x,y}=escapeWake,r=s*.057;
   const fx=W*(x+dir*(1-Math.exp(-age*3))*.37),fy=H*(y-age*.11);
   g.save();g.globalAlpha=Math.max(0,1-age*1.08);
   shadowFish(fx,fy,r,dir,-dir*.21,Math.sin(age*33)*.48);
   swimmingWake(fx,fy,r,dir,age,true);ripple(x*W,y*H,r*2.8,age+.2,.85);g.restore();
  }
  const x=W*(W<H?.95:.85),y=H*.50;
  line(g,[[x,y],[x-4,y+H*.078]],'#fffaddb3',1);
  ellipse(g,x-4,y+H*.078,3.5,6,'#f17b42');
  rod(x,y,s*.014);
  return;
 }
 const x=cast.x*W,y=cast.y*H+(cast.phase==='bite'?Math.sin(t*27)*4:Math.sin(t*3)*2),pull=cast.tension;
 if(cast.phase==='reel'){
  const fast=cast.run>0||cast.loose>0,dir=Math.sign(cast.vx)||cast.heading;
  const r=clamp(s*(.039+cast.strength*.029),16,54);
  const tilt=dir*clamp(Math.atan2(cast.vy*H,Math.abs(cast.vx)*W+8),-.58,.58);
  const fx=x-dir*r*.74,fy=y+6-dir*Math.sin(tilt)*r*.74;
  shadowFish(fx,fy,r,dir,tilt,Math.sin(t*(fast?26:12))*(fast?.54:.28));
  swimmingWake(fx,fy,r,dir,t,fast);
  if(fast)ripple(fx,fy,r*2.1,.3+(t*3)%1,.64);
 }
 const tx=tipX-W*.08*pull,ty=tipY+H*.09*pull;
 g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+x)*.5,(ty+y)*.5+H*.12*(1-pull),x,y);g.strokeStyle=pull>.82?'#ff8364':'#fff7deed';g.lineWidth=1.3;g.stroke();
 rod(tx,ty,s*(.015+pull*.051));
 const bite=cast.phase==='bite';
 for(let j=0;j<3;j++){
  const k=(t*(bite?1.4:.45)+j/3)%1;ripple(x,y,s*.14,k,1-k);
 }
 if(bite){halo(g,x,y,75,'#ffd788a3');g.fillStyle='#fff7d9';g.font='bold 33px Georgia';g.fillText('!',x-6,y-31);}
 ellipse(g,x,y-8,7,12,'#fff1c3');ellipse(g,x,y-15,7,8,'#f35d35');
}
