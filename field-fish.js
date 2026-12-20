'use strict';
// Illustrated side views, nose at 0, end of tail at 200, facing left.
// Profiles sample the back and belly at fixed fractions of snout-to-peduncle length.
// Head = eye x, y, radius, operculum x, jaw. Fin = start, end, height.
// Tail = half span, fork depth (negative means round). Colours run back to belly, then fin.
const fieldFish=(()=>{
const models=new Map();
function shape(name,L,top,low,head,dorsal,anal,tail,colors,scales,mark,detail){
 const [back,side,belly,fin]=colors.split(' ').map(h=>'#'+h);
 models.set(name,{name,L,top,low,head,dorsal,anal,tail,back,side,belly,fin,scales,mark,detail});
}
shape('鲫鱼',158,[3,-4,-12,-21,-28,-31,-27,-18,-10,-9],[3,10,17,23,28,29,24,16,10,9],
 [16,-2,5.3,36,'small'],[57,126,18],[108,127,14],[32,19],'545945 b2ad85 fdeed0 867557',7,'gold','背部高而圆，口小无须，背鳍的基底很长。');
shape('鲤鱼',162,[11,3,-7,-16,-26,-28,-24,-17,-10,-9],[11,15,17,20,24,24,21,16,11,10],
 [19,0,4.5,39,'carp'],[56,132,18],[115,134,14],[31,18],'644630 d6a048 ffe7aa c56432',8,'carp','吻向前伸，嘴角有须，背部拱起，大鳞带深色边。');
shape('麦穗鱼',162,[-5,-8,-12,-16,-17,-17,-14,-10,-7,-7],[-5,2,8,12,15,17,14,11,7,6],
 [15,-5,5,36,'up'],[74,100,17],[111,128,10],[22,14],'4a5140 b4b890 efe7c8 998957',6,'line','嘴小而朝上，深色纵带从吻端穿过眼睛延伸至尾柄。');
shape('高体鳑鲏',151,[0,-8,-18,-27,-34,-37,-34,-23,-12,-10],[0,9,20,30,37,39,33,22,13,11],
 [17,-4,7,38,'small'],[64,116,24],[83,119,21],[33,20],'294949 60bca9 f3ac77 da6550',7,'jade','身形短而高，背腹轮廓近似菱形，尾侧有蓝绿色条纹。');
shape('中华鳑鲏',155,[-2,-8,-17,-22,-27,-28,-24,-16,-10,-9],[-2,7,15,22,28,30,25,17,11,9],
 [16,-5,6.2,38,'small'],[62,114,19],[88,124,16],[28,18],'465442 b8bd6f ff9359 e96252',6,'rainbow','以繁殖期雄鱼为参考，腹部橘红，尾柄有亮蓝色纵纹。');
shape('草鱼',159,[3,-6,-13,-17,-20,-21,-19,-14,-10,-9],[3,10,16,19,21,22,19,14,10,9],
 [17,-3,4.4,36,'plain'],[74,99,17],[112,135,14],[27,17],'3c503d a4ad74 f2e2b5 8e825c',7,'net','头较宽，身体近圆筒形，鳞片边缘连成明显的网纹。');
shape('团头鲂',154,[1,-7,-17,-27,-36,-40,-32,-20,-10,-8],[1,8,18,27,33,35,29,20,11,8],
 [15,-3,4.7,32,'small'],[68,91,24],[89,132,14],[33,22],'344b49 94aca2 e9e5c8 576968',5,'bream','小头高背，背鳍短而高，长臀鳍沿着腹部斜向尾柄。');
shape('乌鳢',172,[0,-6,-11,-14,-15,-14,-14,-13,-11,-10],[0,6,11,14,16,16,15,12,10,9],
 [16,-5,3.3,46,'big'],[39,166,10],[90,165,8],[18,-10],'24352e 717d58 d4ce99 515d42',4,'snake','头扁口大，背鳍很长，深色斑块交错排列，尾鳍圆。');
shape('泥鳅',176,[5,0,-7,-10,-11,-10,-9,-8,-7,-7],[5,8,10,11,11,10,9,8,7,7],
 [16,-2,2.8,32,'loach'],[90,110,11],[124,140,7],[14,-9],'4e3a27 b29151 ffdfa1 a28245',0,'loach','体形细长，嘴边有多对短须，尾柄上方有深斑。');
shape('大鳞副泥鳅',174,[5,-1,-9,-12,-13,-13,-12,-11,-10,-10],[5,10,12,13,14,14,13,11,10,10],
 [15,-3,3,33,'loach'],[84,109,13],[121,138,9],[15,-7],'504834 b6a259 f6dfa9 b69b55',3.7,'weather','比泥鳅粗壮，尾柄较高，侧面的鳞片更显眼。');
shape('黄鳝',200,[0,-4,-7,-7,-6.6,-6.3,-5.5,-4,-2,0],[0,4,7,7,7,6.5,5.5,4,2,0],
 [10,-1.5,1.85,26,'eel'],null,null,null,'55311b c58b30 ffda72 c58b30',0,'eel','身体像长带，头后没有胸鳍，尾端逐渐收成细尖。');
shape('黄颡鱼',160,[3,-4,-10,-15,-19,-17,-14,-10,-8,-8],[3,10,15,18,19,18,14,10,8,8],
 [16,-3,3.8,41,'whisker'],[46,72,23],[97,131,12],[26,19],'483c28 d1a73c ffe787 a57a31',0,'yellow','长口须，黄色体侧有深色斑块，背鳍后还有脂鳍。');
shape('白条鱼',157,[-9,-10,-11,-14,-15,-15,-14,-11,-7,-6],[-9,0,8,14,17,18,16,11,7,6],
 [16,-4,5,37,'up'],[86,108,17],[99,134,11],[24,17],'344e56 b1d2d5 f6f9ee 7b9ba1',4,'white','身体纤细，背线平缓，银白色腹缘比背缘更弯。');
shape('鲢鱼',157,[-6,-11,-14,-17,-23,-25,-22,-17,-10,-8],[-6,5,15,23,27,28,25,17,10,9],
 [19,5,4.6,46,'filter'],[82,103,20],[99,135,12],[30,19],'395b63 c4d9d7 fffff5 73979d',3.3,'white','眼睛在头侧偏下，身体银白，头部比鳙鱼小。');
shape('鳙鱼',158,[-7,-14,-18,-21,-25,-26,-22,-15,-9,-8],[-7,7,20,26,30,30,25,16,10,8],
 [21,7,5.4,59,'filter'],[88,107,18],[110,137,12],[32,20],'243c42 86a9a5 e4e4c7 526b70',0,'marble','头部宽大，眼位比鲢鱼更低，灰黑云斑散布在体侧。');
shape('青鱼',162,[2,-3,-11,-16,-19,-19,-17,-13,-10,-9],[2,8,14,17,19,18,16,13,10,9],
 [20,-3,3.7,39,'plain'],[74,98,16],[116,136,13],[25,15],'192d36 537883 bbc8bc 2e4552',6.6,'dark','身体长而结实，体色偏青黑，鳍的颜色也深。');
shape('马口鱼',156,[-6,-8,-11,-14,-16,-17,-15,-10,-7,-7],[-6,1,9,14,16,18,16,11,8,7],
 [23,-4,4.8,43,'notch'],[80,102,19],[104,135,15],[26,16],'354f56 8ebbc0 f6d6aa e47a4d',4.5,'horse','嘴裂长，颌缘有凹口，体侧泛蓝并带有横斑。');
shape('宽鳍鱲',151,[-4,-9,-14,-17,-19,-19,-17,-13,-9,-8],[-4,5,12,17,21,22,20,14,9,8],
 [16,-5,5.1,35,'plain'],[76,99,21],[99,131,26],[29,18],'294e54 7bcacd f5dbb0 f47757',4.8,'chub','以雄鱼为参考，体侧有彩色横带，臀鳍宽大醒目。');
shape('光唇鱼',160,[9,0,-11,-17,-21,-23,-20,-13,-9,-9],[9,13,17,19,20,20,17,12,9,8],
 [18,-3,4.6,34,'under'],[71,99,23],[113,131,13],[27,18],'4c513b cabd75 fceac0 b78c42',6.5,'bands','吻部圆钝，口朝下，侧面有数条宽暗带。');
shape('子陵吻虾虎鱼',166,[1,-6,-13,-14,-14,-13,-12,-11,-10,-9],[1,9,15,16,15,14,12,10,9,9],
 [16,-10,5,40,'big'],[46,79,20],[94,142,12],[18,-13],'443c32 a89b72 ead6a5 937c4e',4,'goby','眼睛靠近头顶，背鳍分成两段，胸鳍像把小扇子。');
shape('棒花鱼',163,[7,0,-8,-13,-16,-16,-13,-10,-8,-7],[7,10,13,15,15,15,13,10,8,7],
 [20,-4,4.5,40,'under'],[71,94,16],[114,131,10],[21,12],'544738 bca879 fce4b3 a98859',5,'blotch','头部粗，腹面较平，体侧有一列醒目的深色斑块。');
shape('鳜鱼',163,[-9,-11,-16,-24,-31,-32,-28,-20,-11,-11],[-9,3,14,23,29,30,24,17,12,11],
 [21,-7,5.6,53,'bass'],[44,144,18],[101,139,17],[26,-11],'37472d a2aa55 f7e2a3 8d9152',0,'mandarin','大口斜裂，背鳍前半有一排硬棘，身上有不规则迷彩斑块。');
shape('鲇鱼',178,[-2,-7,-11,-14,-16,-16,-13,-10,-7,-6],[-2,7,14,17,18,15,11,8,6,6],
 [13,-5,2.9,40,'silurus'],[54,63,9],[66,178,10],[13,-7],'293c3a 627c69 caca98 566c59',0,'silurus','头扁眼小，背鳍短小，臀鳍从腹部一直延伸到尾部。');
shape('大口鲇',180,[-4,-9,-14,-17,-19,-17,-12,-8,-6,-5],[-4,5,14,19,21,17,11,7,5,5],
 [17,-6,2.7,52,'silurus'],[58,68,8],[74,180,11],[12,-7],'29393d 70847d dcd7b6 647774',0,'sheat','头部宽扁，下颌前伸，口裂明显超过眼睛。');
shape('翘嘴鲌',160,[-17,-11,-12,-14,-16,-18,-16,-12,-7,-6],[-17,-1,9,14,18,20,18,13,8,6],
 [19,-5,4.6,42,'hook'],[89,109,20],[102,139,13],[27,20],'203c4c 98bdcc f5f6ec 4a6470',3.5,'blade','下颌陡然上翘，背线较平，身体修长而侧扁。');
shape('红鳍原鲌',155,[-8,-10,-14,-19,-22,-22,-20,-14,-9,-8],[-8,1,12,19,23,24,20,14,9,7],
 [17,-5,5,36,'up'],[80,101,20],[95,132,15],[30,19],'364c50 b7cfbe fff1cf d85636',5,'redfin','身体较高，头后背部隆起，腹鳍和臀鳍透红。');
shape('蒙古鲌',158,[-9,-10,-12,-14,-17,-19,-17,-12,-8,-7],[-9,2,12,18,21,22,18,13,8,7],
 [19,-4,4.4,39,'up'],[84,105,18],[100,135,12],[28,18],'635b4a bdbca1 fff4db ce9958',4.3,'mongol','头背平直，尾鳍下叶偏橘红，口部没有翘嘴鲌那么陡。');
shape('赤眼鳟',160,[2,-4,-11,-16,-19,-20,-17,-12,-9,-8],[2,9,15,17,20,21,18,13,9,8],
 [18,-3,4.8,37,'plain'],[76,98,18],[116,135,13],[27,17],'425245 b6b17d f7e6be a56641',6,'ruby','眼睛上缘有一抹鲜红，鳞片上的暗点排列成细纹。');
shape('长春鳊',152,[0,-5,-13,-22,-28,-31,-27,-17,-10,-8],[0,7,15,22,28,31,28,20,11,8],
 [15,-3,4.8,31,'small'],[72,91,22],[76,134,14],[33,21],'405762 a2bbc0 f8f4da 718995',5,'bream','小头侧扁，腹部向后延伸出很长的臀鳍。');
shape('鳡鱼',164,[-3,-5,-8,-11,-13,-14,-13,-10,-6,-6],[-3,2,7,11,13,15,13,10,7,6],
 [25,-3,3.6,42,'long'],[92,111,16],[112,135,12],[24,17],'384740 a7af8b fbf0c5 8a8660',4,'pike','吻部长而尖，身体呈梭形，背鳍位置靠后。');
shape('银鲴',157,[7,0,-10,-16,-21,-22,-19,-13,-8,-7],[7,11,16,18,20,20,18,13,8,7],
 [17,-3,4.3,34,'under'],[70,95,19],[107,132,12],[26,17],'465c60 bbd0cd fff9df 8e9890',5,'silver','背部青灰，侧面银亮，嘴小而偏下。');
shape('圆吻鲴',160,[6,-3,-13,-18,-22,-22,-18,-13,-9,-8],[6,12,16,18,20,19,16,12,9,8],
 [17,-4,4.2,35,'scrape'],[67,94,22],[110,131,14],[29,19],'48574b a6b493 fff0c4 d18446',5.6,'round','圆吻突出，嘴开在吻部下方，下颌边缘较平直。');
shape('花䱻',161,[9,4,-7,-13,-16,-17,-15,-10,-8,-7],[9,12,14,16,17,17,14,11,8,7],
 [22,-4,4,41,'under'],[69,94,20],[115,134,11],[25,17],'544939 bba67f f7e3b5 b58751',5,'barbel','吻较长，背部和体侧带有深色斑点，口角有须。');
shape('蛇鮈',166,[6,1,-6,-10,-12,-13,-11,-8,-6,-5],[6,9,11,12,13,13,11,8,6,5],
 [22,-3,3.6,42,'under'],[71,96,15],[116,134,10],[21,13],'49564e bfbfab fcebd1 918367',4,'gudgeon','鱼身窄长，吻尖而突出，口角长有一对须。');
shape('铜鱼',161,[9,5,-6,-13,-18,-19,-16,-11,-7,-6],[9,12,15,17,18,17,14,10,7,6],
 [24,-2,3.6,41,'under'],[62,90,21],[112,132,13],[27,19],'755338 cf9a54 f8e4b4 b9773f',5,'bronze','体侧有铜色光泽，吻部向前突出，尾柄细长。');
shape('江黄颡鱼',155,[2,-3,-9,-13,-16,-16,-13,-9,-6,-6],[2,9,13,16,17,17,14,9,7,6],
 [17,-3,3.6,40,'whisker'],[43,67,22],[96,128,12],[27,21],'3b4031 a79756 ead495 827344',0,'river','头部稍扁，长须向后延伸，尾鳍叉口深，体色偏灰黄。');

// Both the body outline and the roots of the fins follow the same contour.
const stations=[0,.035,.115,.2,.30,.45,.6,.75,.9,1];
function contour(m,points,x){
 const u=clamp(x/m.L,0,1);
 let j=0;
 while(j<8&&u>stations[j+1])j++;
 const k=(u-stations[j])/(stations[j+1]-stations[j]);
 const a=points[j],b=points[j+1],d=b-a;
 const slope=(p,q)=>p*q<=0?0:2*p*q/(p+q);
 const s=j?slope(a-points[j-1],d):d;
 const e=j<8?slope(d,points[j+2]-b):d;
 return a+k*(s+k*(3*d-2*s-e+k*(s+e-2*d)));
}
const above=(m,x)=>contour(m,m.top,x),below=(m,x)=>contour(m,m.low,x);
function paint(c,path,fill,stroke,width=.42){
 if(typeof path==='string')path=new Path2D(path);
 if(fill){c.fillStyle=fill;c.fill(path)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(path)}
}
function gradient(c,x,y,X,Y,colors){
 const f=c.createLinearGradient(x,y,X,Y);
 colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color));
 return f;
}
function pencil(c,x,y,X,Y,color,w=.4){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke();
}
function surface(width,height,x,y){
 const canvas=document.createElement('canvas');
 canvas.width=width*2;canvas.height=height*2;
 const c=canvas.getContext('2d');
 c.scale(2,2);c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 return c;
}
function fin(c,m,range,upper,style='sail',ink=m.fin){
 if(!range)return;
 const [start,end,h]=range,d=upper?-1:1,edge=x=>upper?above(m,x):below(m,x);
 const rays=Math.max(7,Math.floor((end-start)/3.3));
 const rim=[],roots=[];
 for(let i=0;i<=rays;i++){
  const k=i/rays,x=start+(end-start)*k;
  let f=1-.62*Math.pow(k,.48)-.095*Math.sin(Math.PI*k),sweep=h*(.46+.52*k);
  if(style==='sail'&&end-start>38){
   f=.96-.51*Math.sqrt(k)+.08*Math.sin(5*k);
   sweep=h*(.3+.36*k);
  }
  if(style==='sail'&&end-start<15){
   f=.95-.59*k*k;
   sweep=h*(.6+.72*k);
  }
  if(style==='ribbon'){f=.25+.75*Math.sin(Math.PI*k)**.4;sweep=h*.66}
  if(style==='fan'){f=.55+.45*Math.sin(Math.PI*k);sweep=h*(.29+.63*k)}
  if(style==='saw'){f=.55+.46*Math.sin(Math.PI*k);sweep=4+4*k}
  if(style==='tip'){sweep=h*(.2+k*.64);f=1-.6*Math.sqrt(k)-.14*Math.sin(Math.PI*k)}
  const y=edge(x),tip=[x+sweep,y+f*d*h];
  if(i){
   const prev=rim.at(-1);rim.push([(prev[0]+tip[0])*.5,(prev[1]+tip[1])*.5-d*(style==='saw'?4:.42)]);
  }
  rim.push(tip);roots.push([x,y-2*d]);
 }
 const p=new Path2D();
 for(const v of [...roots,...rim.slice().reverse()])p.lineTo(...v);
 p.closePath();
 const y=edge(start);
 paint(c,p,gradient(c,start,y,start,y+d*h,[m.back+'dd',ink+'df',ink+'ba']),m.back+'bb',.5);
 c.save();c.clip(p);
 for(let i=0;i<=rays;i++){
  const [x0,y0]=roots[i],[x1,y1]=rim[i*2];
  pencil(c,x0,y0,x1,y1,m.back+'95',.7);
  pencil(c,x0+.7,y0,x1+.45,y1,'#fff5bd93',.45);
  if(['goby','barbel','blotch','mandarin','snake'].includes(m.mark))
   for(const k of [.38,.74])ellipse(c,x0+(x1-x0)*k,y0+(y1-y0)*k,.69,.76,m.back+'b0');
 }
 c.restore();
}
function caudal(m){
 if(!m.tail)return;
 const c=surface(68,84,10,42),[h,notch]=m.tail,l=200-m.L,a=m.top[9],b=m.low[9];
 const p=new Path2D();
 p.moveTo(-6,a+1);p.bezierCurveTo(4,a,l*.5,-h,l-(notch>0?0:6),-h);
 if(notch>0){
  p.bezierCurveTo(l-3,-h*.62,l-notch,-h*.24,l-notch,0);
  p.bezierCurveTo(l-notch,h*.22,l-3,h*.66,l,h);
 }else p.bezierCurveTo(l+3,-h*.79,l+3,h*.74,l-6,h);
 p.bezierCurveTo(l*.52,h,6,b,-6,b-1);p.closePath();
 const ink=m.mark==='redfin'?'#95775e':m.fin;
 const fade=m.mark==='mongol'?'#e15826':ink;
 paint(c,p,gradient(c,0,-h,0,h,[ink+'eb',ink+'bd',m.side+'d9',fade+'bf',fade+'ef']),m.back+'b5',.55);
 c.save();c.clip(p);
 for(let i=-9;i<=9;i++){
  const k=i/9,x=notch>0?l-notch*(1-Math.abs(k)**1.6):l-5*k*k,y=h*k;
  const u=k*b*.7;
  pencil(c,0,u,x,y,m.back+'a0',.56);
  pencil(c,1,u+.4,x,y+.64,'#fff9d486',.45);
  if(['goby','snake','blotch','barbel','perch','mandarin'].includes(m.mark))
   for(const j of [.38,.61,.82])ellipse(c,x*j,u+(y-u)*j,.95,.81,m.back+'b5');
 }
 if(m.mark==='river')for(const k of [-1,1])pencil(c,0,0,l*.94,k*h*.91,'#3534289e',2.4);
 c.restore();return c.canvas;
}
function fins(c,m){
 const k=m.mark;
 if(k==='eel')return;
 const ribbon=['snake','silurus','sheat'].includes(k);
 let dorsal=m.fin;
 if(['carp','redfin','ruby','chub','mongol','round'].includes(k))dorsal=m.back;
 if(k==='mandarin'){
  fin(c,m,[45,103,19],true,'saw');
  fin(c,m,[101,143,16],true,'fan');
 }else{
  fin(c,m,m.dorsal,true,ribbon?'ribbon':k==='goby'?'fan':m.dorsal[2]>20?'tip':'sail',dorsal);
  if(k==='goby')fin(c,m,[83,143,14],true,'ribbon');
  if(['yellow','river'].includes(k))fin(c,m,[98,139,7],true,'ribbon');
 }
 fin(c,m,m.anal,false,ribbon?'ribbon':k==='mandarin'?'fan':'sail');
 const x=k==='goby'?47:k==='blade'?71:m.L*.5;
 if(!['silurus','sheat','loach','weather'].includes(k))fin(c,m,[x,x+9,k==='goby'?6:k==='chub'?14:11],false,'sail');
}
function outline(m){
 const p=new Path2D();
 for(let x=0;x<=m.L;x++)p.lineTo(x,above(m,x));
 for(let x=m.L;x>=0;x--)p.lineTo(x,below(m,x));
 p.closePath();return p;
}
function shading(c,m){
 // Build colour bands along the flank, narrowing toward the tail stalk.
 const colors=[m.back,m.side,m.side,m.belly,m.belly];
 const levels=[0,.38,.5,.89,1];
 for(let x=0;x<m.L;x+=2){
  const y=above(m,x+1),h=below(m,x+1)-y;
  const fill=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((v,i)=>fill.addColorStop(levels[i],v));
  c.fillStyle=fill;c.fillRect(x,-52,2,104);
 }
 const sheen=c.createLinearGradient(0,-29,0,27);
 sheen.addColorStop(0,'#132f3944');sheen.addColorStop(.29,'#00212a00');
 sheen.addColorStop(.52,'#fffaf333');sheen.addColorStop(.85,'#b3f5ec14');sheen.addColorStop(1,'#78633a29');
 c.fillStyle=sheen;c.fillRect(0,-48,m.L,96);
}
function scales(c,m,random){
 const step=m.scales;
 if(!step)return;
 const edge=['net','carp','dark'].includes(m.mark);
 const w=step*.97;
 for(let j=-10;j<=10;j++){
  const y=j*w*.79;
  for(let x=m.head[3]-3+(j%2)*step*.5;x<m.L+step;x+=step){
   const v=y*Math.max(.41,1-Math.max(0,x/m.L-.56)*1.3);
   if(v<above(m,x)-3||v>below(m,x)+3)continue;
   const p=new Path2D();p.moveTo(x-w*.21,v-w*.55);
   p.quadraticCurveTo(x+w*.84,v,x-w*.21,v+w*.55);
   p.quadraticCurveTo(x-w*.72,v,x-w*.21,v-w*.55);
   paint(c,p,random()>.5?'#fff8cc23':'#02191e0a');
   const lip=new Path2D();lip.moveTo(x-w*.21,v-w*.55);lip.quadraticCurveTo(x+w*.84,v,x-w*.21,v+w*.55);
   paint(c,lip,null,edge?'#19352e84':'#1d434339',edge?.83:.43);
   pencil(c,x-.7,v-w*.26,x+w*.16,v-w*.14,'#feffee85',.49);
   if(m.mark==='ruby'||m.mark==='bream')ellipse(c,x+.15*w,v,.57,.43,'#19352d8f');
  }
 }
}
function markings(c,m,random){
 const k=m.mark;
 function freckles(count,ink,radius,from=0){
  for(let j=0;j<count;j++){
   const x=from+random()*(m.L-from),y=above(m,x)+(below(m,x)-above(m,x))*random();
   const r=(.2+random())*radius;
   ellipse(c,x,y,r,r*(.4+random()*.61),ink,random()*3);
  }
 }
 function blot(x,y,w,h,ink){
  const path=new Path2D();
  for(let j=0;j<19;j++){
   const a=TAU*j/19,r=.68+random()*.56;
   path.lineTo(x+w*Math.cos(a)*r,y+h*Math.sin(a)*r);
  }
  path.closePath();paint(c,path,ink);
 }
 if(k==='rainbow'||k==='jade'){
  const glow=c.createRadialGradient(59,19,2,59,19,45);
  glow.addColorStop(0,k==='jade'?'#ed5b6799':'#ff5024d9');glow.addColorStop(1,'#ff6a3200');
  c.fillStyle=glow;c.fillRect(0,-10,m.L,55);
  paint(c,'M 58 1 Q 105 -2 158 -4 L 158 3 Q 100 8 58 1','#006082d6','#6df6ff',.9);
  if(k==='jade')ellipse(c,55,-9,5,4,'#225462e0');
  pencil(c,76,2,149,-1,'#68e2ee',1.15);
 }
 if(k==='line')paint(c,'M 0 -5 Q 48 -1 165 -3 L 165 3 Q 42 4 0 -5','#202d24d6');
 if(k==='chub'||k==='horse'||k==='bands'){
  const n=k==='bands'?5:k==='horse'?10:12;
  for(let i=0;i<n;i++){
   const x=45+(m.L-53)*i/(n-1),w=k==='bands'?8:3.9;
   const y=above(m,x),end=below(m,x)*(i%2?.67:.92);
   const p=new Path2D();
   p.moveTo(x-w,y);p.quadraticCurveTo(x-1,2,x+w*.4,end);
   p.quadraticCurveTo(x+w*1.1,1,x+w,y);p.closePath();
   paint(c,p,k==='bands'?'#252c24ba':k==='horse'?'#3058809e':'#28558ec4');
   if(k==='chub')pencil(c,x+4,y*.48,x+6,end*.65,'#f2725794',3.2);
  }
 }
 if(k==='snake'||k==='marble'||k==='mandarin'||k==='goby'){
  const n=k==='goby'?6:9;
  for(let i=0;i<n;i++){
   const x=m.head[3]+(m.L-m.head[3])*i/n;
   blot(x,above(m,x)*.66,5+random()*6,5+random()*7,'#1c2c22a6');
   blot(x+6,below(m,x)*.22,4+random()*5,4+random()*4,'#10292096');
  }
  freckles(k==='marble'?160:65,'#22322672',k==='marble'?3.5:2);
  if(k==='mandarin'){
   paint(c,'M6 -8 L70 -27 58 -13 97 2 87 10 49 -6 17 -4Z M92 -34L97 -15 120 4 114 20 106 3 84 -10 77 -29Z','#132a20bd');
   freckles(80,'#f4d98a9c',1.05);
  }
 }
 if(k==='yellow'||k==='river'){
  paint(c,'M0 -2 Q53 -2 78 -10 L110 -12 160 -4 160 -24 0 -25Z','#24271ba3');
  if(k==='yellow'){
   for(const [x,y,w,h] of [[45,-2,14,12],[73,2,16,9],[107,1,13,7],[142,-1,9,7]])blot(x,y,w,h,'#2d281bae');
  }else pencil(c,38,0,156,-1,'#292c2488',2.6);
 }
 if(['loach','weather','eel','silurus','sheat'].includes(k)){
  freckles(k==='eel'?200:120,'#2b281c75',k==='eel'?1.1:1.8);
  if(k==='loach')ellipse(c,m.L-4,-3,3.1,2.7,'#261f16dc');
  if(k==='weather')pencil(c,38,0,174,0,'#55391e55',2);
  if(k==='silurus')freckles(110,'#ebdcaf4a',2.5);
 }
 if(['blotch','barbel','gudgeon'].includes(k)){
  const n=k==='gudgeon'?11:k==='barbel'?9:7;
  for(let i=0;i<n;i++){
   const x=44+(m.L-49)*i/(n-1);
   blot(x,Math.sin(i*4),k==='blotch'?6:3.6,k==='gudgeon'?2.1:4,'#372e26c7');
   blot(x-3,above(m,x),5,5,'#503c27a6');
  }
  freckles(95,'#3f352882',.95);
 }
 if(k==='bronze')pencil(c,40,-2,156,-1,'#fff7afaf',1.5);
 if(k==='pike')pencil(c,38,-2,161,-1,'#27413b61',1);
 if(m.scales){
  const path=new Path2D();path.moveTo(m.head[3],0);
  path.quadraticCurveTo(88,k==='blade'?16:7,m.L,0);
  c.save();c.setLineDash([.84,1.9]);paint(c,path,null,'#172c397a',.66);c.restore();
 }
 freckles(440,'#fdf8d64c',.38);
}

function face(c,m){
 const [x,y,r,g,jaw]=m.head;
 const ink='#19282be6',lip=m.top[0];
 if(jaw!=='eel'){
  const a=above(m,g),b=below(m,g);
  const arch=new Path2D();arch.moveTo(g*.7,a*.73);
  arch.bezierCurveTo(g+1,a*.57,g+3,b*.57,g*.84,b*.86);
  const cheek=new Path2D(arch);cheek.quadraticCurveTo(g*.22,b*.72,0,lip);
  cheek.lineTo(0,a);cheek.closePath();
  c.save();c.clip(outline(m));
  paint(c,cheek,gradient(c,x,a,g,b,[m.back+'40',m.side+'61','#f3ddb44f']));
  c.restore();
  paint(c,arch,null,'#152e3294',1.05);
  c.save();c.translate(-1,0);paint(c,arch,null,'#fffde37d',.78);c.restore();
  paint(c,'M'+g*.64+' '+a*.13+' Q'+g*.91+' '+b*.33+' '+g*.74+' '+b*.67,null,'#2333376c',.65);
  if(!['cat','silurus','whisker'].includes(jaw))ellipse(c,g*.78,b*.41,3.8,1.7,'#e0906244',.51);
 }
 const mouths={
  small:[9,lip+1],plain:[13,lip+1],carp:[12,10],under:[14,lip+3],scrape:[13,12],
  up:[13,2],filter:[13,3],whisker:[18,6],loach:[10,8],eel:[11,2],big:[25,3],
  silurus:[m.mark==='sheat'?36:27,4],bass:[31,9],notch:[24,5],hook:[10,3],long:[23,4]
 };
 const [end,height]=mouths[jaw];
 const mouth=new Path2D();
 if(jaw==='hook'){
  paint(c,'M0 -17 Q-2 -4 10 4 L9 -5 3 -9Z',m.side,m.back,.67);
  mouth.moveTo(2,lip);mouth.quadraticCurveTo(2,-6,10,3);
 }else if(jaw==='notch'){
  mouth.moveTo(0,lip);mouth.lineTo(6,-1);mouth.lineTo(9,-3);mouth.lineTo(11,1);mouth.lineTo(end,height);
 }else{
  mouth.moveTo(['under','loach','scrape'].includes(jaw)?2:0,lip+(['under','scrape'].includes(jaw)?3:0));
  mouth.quadraticCurveTo(end*.54,height+1.3,end,height);
 }
 c.save();c.translate(.25,1.1);paint(c,mouth,null,m.belly+'bb',1.6);c.restore();
 paint(c,mouth,null,ink,['bass','silurus','big','hook'].includes(jaw)?1.47:.91);
 ellipse(c,x*.44,(lip+y)*.5-1,.86,.57,m.back);
 const iris=m.mark==='ruby'?'#e93318':['rainbow','jade','chub'].includes(m.mark)?'#ff9c52':'#e9bc66';
 ellipse(c,x,y,r+1.05,r+.95,'#122128be');
 const gold=gradient(c,x,y-r,x,y+r,[iris,'#ffe49e','#815733','#ffecae']);
 ellipse(c,x,y,r,r,gold);
 ellipse(c,x-.06*r,y,r*.72,r*.74,'#0a1a20');
 ellipse(c,x-.3*r,y-.35*r,.23*r,.19*r,'#fffff5');
 ellipse(c,x+.39*r,y+.3*r,.09*r,.09*r,'#fffbd9a8');
}
function barbels(c,m){
 const j=m.head[4],y=m.top[0];
 const lengths=j==='whisker'?[68,46,23,13]:j==='silurus'?[49,22]:j==='carp'?[18,10]:
  j==='loach'?[15,12,9,6,4]:['barbel','gudgeon','bronze'].includes(m.mark)?[18]:[];
 lengths.forEach((len,i)=>{
  const p=new Path2D(),x=2+(i%2)*3;
  if(j==='whisker'&&i===1){
   p.moveTo(8,y-6);p.quadraticCurveTo(18,y-19,43,y-11);
  }else{
   p.moveTo(x,y+1);
   p.bezierCurveTo(x-6,y+8,len*.17,y+8+len*.33,len-(j==='loach'?10:0),y+6+len*.28);
  }
  paint(c,p,null,'#fbe6b498',1.66);paint(c,p,null,'#423327e8',.95);
 });
}
function build(m){
 const c=surface(224,136,12,68);
 let seed=m.name.charCodeAt(0)*37+m.name.length;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 fins(c,m);
 const p=outline(m);
 c.save();c.clip(p);
 shading(c,m);
 scales(c,m,random);markings(c,m,random);
 const sheen=c.createLinearGradient(0,-20,0,20);
 sheen.addColorStop(0,'#3c493d00');sheen.addColorStop(.37,'#fafcff23');sheen.addColorStop(.55,'#f3fafd00');sheen.addColorStop(1,'#fffcc624');
 c.fillStyle=sheen;c.fillRect(0,-42,m.L,84);
 c.restore();
 paint(c,p,null,m.back+'b8',.75);
 face(c,m);
 barbels(c,m);
 const joint=m.head[3],height=below(m,joint)*.45;
 const pec=surface(66,56,4,15);
 if(m.mark!=='eel'){
  const len=m.mark==='marble'?52:m.mark==='filter'?41:m.mark==='loach'?17:31;
  pec.scale(len/32,m.mark==='goby'?1.45:m.mark==='loach'?.57:1);
  const shape=m.mark==='goby'?'M1 -2 Q20 -9 29 -5 Q39 5 26 14 Q10 15 0 5Z':'M0 -2 Q9 -1 33 12 Q26 16 14 15 Q5 13 0 4Z';
  paint(pec,shape,gradient(pec,0,0,28,14,[m.back+'f5',m.fin+'ce',m.fin+'a2']),m.back+'96',.66);
  for(let i=0;i<7;i++){
   const x=m.mark==='goby'?28:30-i*2.6,h=m.mark==='goby'?i*2.7-4:11+i*.45;
   pencil(pec,1,i*.9-1,x,h,i%2?'#fff6be93':'#2b32184a',.56);
  }
 }
 m.art={body:c.canvas,tail:caudal(m),pectoral:pec.canvas,joint,height};
 return m.art;
}
// Downsample once per size so thin rays and scales don't shimmer in motion.
function tankArt(full,width){
 const factor=width<55?8:width<110?4:width<220?2:1;
 if(factor===1)return full;
 if(!full.levels)full.levels={};
 if(full.levels[factor])return full.levels[factor];
 function reduce(source){
  if(!source)return null;
  const canvas=document.createElement('canvas');
  canvas.width=Math.ceil(source.width/factor);
  canvas.height=Math.ceil(source.height/factor);
  const brush=canvas.getContext('2d');
  brush.imageSmoothingQuality='high';
  brush.drawImage(source,0,0,canvas.width,canvas.height);
  return canvas;
 }
 return full.levels[factor]={body:reduce(full.body),tail:reduce(full.tail),
  pectoral:reduce(full.pectoral),joint:full.joint,height:full.height};
}
function draw(c,f,x,y,size,t,preview){
 const m=models.get(SPECIES[f.sp].name);
 const full=m.art||build(m);
 const art=preview?full:tankArt(full,size*2.24*dpr);
 const beat=(f.beat??t*.12*SPECIES[f.sp].speed)+f.phase;
 const wave=preview?0:Math.sin(beat),power=f.panic?1.5:1;
 // Preserve the two-radius in-tank footprint used for picking and separation.
 const scale=size*(preview?.0195:.0112);
 c.save();c.translate(x,y);c.rotate(f.angle||0);
 c.scale(-(f.dir||1)*scale*(f.turn??1),scale);
 c.translate(-99,0);
 const long=['eel','loach','weather','snake','silurus','sheat'].includes(m.mark);
 // The rear spine follows a travelling wave. The caudal fin pivots at the last joint.
 const bend=x=>{
  const k=clamp((x-24)/(m.L-24),0,1);
  const amplitude=m.mark==='eel'?17:6;
  return (preview?Math.sin(k*5.5)*.6:Math.sin(beat-k*5.5)*power)*k*amplitude;
 };
 if(art.tail){
  c.save();c.translate(m.L,long?bend(m.L):0);
  const wag=long?Math.sin(beat-5.5):wave;
  c.rotate(preview?0:wag*power*.165);
  c.scale(preview?1:1-.14*wag*wag,1);
  c.drawImage(art.tail,-10,-42,68,84);c.restore();
 }
 if(long){
  const px=art.body.width/224;
  c.drawImage(art.body,0,0,44*px,art.body.height,-12,-68,44,136);
  for(let start=32;start<m.L;start+=10){
   const end=Math.min(m.L,start+10);
   const h=bend(start),slope=(bend(end)-h)/(end-start);
   c.save();c.transform(1,slope,0,1,start,h);
   c.drawImage(art.body,(start+11)*px,0,(end-start+2)*px,art.body.height,-1,-68,end-start+2,136);
   c.restore();
  }
 }else c.drawImage(art.body,-12,-68,224,136);
 if(m.mark!=='eel'){
  c.translate(art.joint,art.height+(long?bend(art.joint):0));
  c.rotate(.12+wave*.17);
  c.drawImage(art.pectoral,-4,-15,66,56);
 }
 c.restore();
}
return {models,draw};
})();
