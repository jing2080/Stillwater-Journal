function ellipse(c,x,y,rx,ry,color,rotation=0){c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,TAU);c.fillStyle=color;c.fill();}
function drawFish(c,f,x,y,size,t,preview=false){
 if(f.sp>=START)return fieldFish.draw(c,f,x,y,size,t,preview);
 const sp=SPECIES[f.sp],beat=f.beat??t*.12*sp.speed,wag=Math.sin(beat+f.phase)*(f.panic?1.9:1),dir=f.dir||1;
 c.save();c.translate(x,y);c.rotate(f.angle||0);c.scale(dir*(f.turn??1),1);c.globalAlpha=preview?1:.65+f.hunger*.35;
 // The tail flexes independently from the body.
 if(sp.kind==='eel'||sp.kind==='loach'){
  c.scale(size,size);
  const bend=Math.sin(beat+f.phase)*(f.panic?.43:.31);
  c.beginPath();c.moveTo(.75,-.09);c.bezierCurveTo(.02,-.41,-.65,bend-.14,-1.5,-bend*.72);
  c.bezierCurveTo(-.84,bend+.24,.06,.16,.72,.105);c.quadraticCurveTo(.97,.03,.75,-.09);
  c.fillStyle=sp.body;c.fill();c.clip();
  for(let i=0;i<45;i++)ellipse(c,.55-(i%15)*.13,Math.sin(i*6.8)*.12,.024,.018,sp.fin);
  ellipse(c,.63,-.046,.046,.045,'#2a291e');ellipse(c,.645,-.06,.014,.014,'#fff');c.restore();return;
 }
 if(sp.kind==='cat'||sp.kind==='snake'||sp.kind==='silver'||sp.kind==='dots'||sp.kind==='line')c.scale(1.07,.66);
 if(sp.kind==='deep'||sp.kind==='band'||sp.kind==='perch')c.scale(.91,1.24);
 if(sp.kind==='goby')c.scale(.95,.72);
 if(sp.kind==='perch')for(let i=0;i<9;i++){
  const x=size*(.25-.09*i);
  c.beginPath();c.moveTo(x,-size*.24);c.lineTo(x-size*.1,-size*(.51+.06*Math.sin(i)));c.lineTo(x-size*.13,-size*.25);
  c.fillStyle=sp.fin;c.fill();
 }
 if(sp.kind==='veil'||sp.kind==='star'){
  c.save();c.scale(size,size);
  for(const flip of [1,-1]){
   c.save();c.scale(1,flip);c.beginPath();c.moveTo(.1,-.18);c.bezierCurveTo(-.6,-.5,-1.1,-.32,-1.63,-.84+wag*.18);c.quadraticCurveTo(-1.4,.14,-.36,0);c.fillStyle=sp.fin+'bd';c.fill();c.restore();
  }
  c.restore();
 }
 c.save();c.translate(-size*.73,0);c.rotate(wag*.19);c.beginPath();c.moveTo(size*.15,0);c.bezierCurveTo(-size*.16,-size*.14,-size*.25,-size*.45,-size*.55,-size*.45);c.quadraticCurveTo(-size*.43,0,-size*.55,size*.45);c.bezierCurveTo(-size*.25,size*.45,-size*.16,size*.14,size*.15,0);c.fillStyle=sp.fin;c.globalAlpha*=.82;c.fill();c.strokeStyle=sp.accent+'50';c.lineWidth=.7;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(0,0);c.lineTo(-size*.46,k*size*.17);c.stroke();}c.restore();
 c.beginPath();c.moveTo(-size*.52,-size*.22);c.quadraticCurveTo(-size*.2,-size*.7,size*.22,-size*.4);c.lineTo(size*.48,-size*.15);c.closePath();c.fillStyle=sp.fin+'b0';c.fill();
 c.beginPath();c.moveTo(-size*.1,size*.2);c.quadraticCurveTo(-size*.1,size*.68,-size*.47,size*.48);c.lineTo(-size*.45,size*.2);c.fill();
 const ry=size*(sp.kind==='arowana'?.25:sp.kind==='neon'?.3:.43),grad=c.createLinearGradient(0,-ry,0,ry);grad.addColorStop(0,sp.accent);grad.addColorStop(.28,sp.body);grad.addColorStop(.8,sp.body);grad.addColorStop(1,sp.fin);
 c.beginPath();c.moveTo(size*.84,-size*.04);c.bezierCurveTo(size*.62,-ry*1.12,-size*.43,-ry*1.4,-size*.8,0);c.bezierCurveTo(-size*.43,ry*1.16,size*.55,ry*1.1,size*.84,size*.07);c.quadraticCurveTo(size*.96,size*.015,size*.84,-size*.04);c.closePath();c.fillStyle=grad;c.fill();c.save();c.clip();
 if(['dots','goby','snake','marble','perch','cat'].includes(sp.kind)){
  for(let i=0;i<17;i++){
   const x=(i%7)*.167-.55,y=Math.sin(i*3.79)*.23;
   ellipse(c,x*size,y*size,(sp.kind==='dots'?.048:.105)*size,size*(.048+.033*Math.sin(i)),'#2838298e',i*.4);
  }
 }
 if(['line','band','silver'].includes(sp.kind)){
  c.fillStyle=sp.kind==='silver'?'#ecfcff99':'#1e3d49a3';c.fillRect(-size*.79,0,size*(sp.kind==='band'?.56:1.15),size*.051);
 }
 if(['scales','carp','deep','redEye'].includes(sp.kind)){
  c.lineWidth=.009*size;c.strokeStyle='#273e3959';
  for(let j=-2;j<=2;j++)for(let i=-4;i<3;i++){c.beginPath();c.arc(size*(i*.127+(j%2)*.064),j*.121*size,.08*size,-1.1,1.1);c.stroke();}
 }
 if(['bands','bars'].includes(sp.kind)){
  for(let i=0;i<7;i++)ellipse(c,(i*.155-.54)*size,-ry*.33,.034*size,ry*.78,sp.kind==='bands'?'#443e29ae':'#35578585',-.17);
 }
 if(sp.kind==='stripe'){
  for(let i=0;i<4;i++)ellipse(c,(i*.26-.47)*size,0,.065*size,ry*1.25,'#421d40b8',-.16);
 }
 if(sp.kind==='spot'||sp.kind==='star'){
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)ellipse(c,(i*.2-.47+.08*(j%2))*size,(j-1)*ry*.47,.036*size,.036*size,sp.kind==='star'?'#fff9b3':sp.fin);
 }
 if(sp.kind==='neon'){c.fillStyle='#bcfff0';c.fillRect(-size*.64,-size*.08,size*1.32,size*.085);c.fillStyle='#df8777';c.fillRect(-size*.64,size*.08,size*.7,size*.23);}
 if(sp.kind==='koi'){ellipse(c,-size*.27,-size*.22,size*.3,size*.24,'#dc8061',.3);ellipse(c,size*.47,-size*.13,size*.22,size*.2,'#de916b',-.4);ellipse(c,-size*.52,size*.18,size*.2,size*.14,'#65766b',.2);}
 if(sp.kind==='arowana'){c.strokeStyle='#e6edf33c';c.lineWidth=.6;for(let j=-1;j<=1;j++)for(let i=-4;i<4;i++){c.beginPath();c.arc(i*size*.16+(j%2)*size*.08,j*size*.14,size*.13,-1,1);c.stroke();}}
 const shine=c.createLinearGradient(0,-ry,0,0);shine.addColorStop(0,'#ffffff50');shine.addColorStop(1,'#ffffff00');c.fillStyle=shine;c.fillRect(-size,-ry,size*2,ry);c.restore();
 c.strokeStyle='#233e3d44';c.lineWidth=.8;c.beginPath();c.ellipse(size*.36,size*.015,size*.12,ry*.75,-.25,-1.1,1.1);c.stroke();
 c.save();c.translate(size*.05,size*.1);c.rotate(wag*.25);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-size*.3,size*.02,-size*.32,size*.27);c.quadraticCurveTo(size*.05,size*.34,0,0);c.fillStyle=sp.fin+'b5';c.fill();c.restore();
 if(sp.kind==='cat'||sp.kind==='carp'){
  c.strokeStyle=sp.fin;c.lineWidth=size*.014;
  for(const len of [.6,.93]){
   c.beginPath();c.moveTo(.81*size,.044*size);c.quadraticCurveTo(.94*size,size*.22,size*(.95-len*(sp.kind==='cat'?1:.26)),size*len*.41);c.stroke();
  }
 }
 if(['marble','filter'].includes(sp.kind))c.translate(0,.145*size);
 ellipse(c,size*.59,-size*.075,size*.075,size*.075,sp.kind==='redEye'?'#e85731':'#e9e4c9');ellipse(c,size*.606,-size*.077,size*.045,size*.05,'#10252b');ellipse(c,size*.617,-size*.095,size*.015,size*.015,'#ffffff');c.restore();
}
