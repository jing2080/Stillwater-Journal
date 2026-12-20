'use strict';
// Relative game weights. Each triplet is left / centre / right in one fishing area.
// Leave old indices untouched. New species must be appended for save compatibility.
const BANKS=[
 ['芦苇草边','湾中明水','淤泥底'],
 ['入湖石滩','湖心明水','深水石缝'],
 ['回水汊','江心上层','河床深槽']
];
const TIMES=['清晨','白天','黄昏','夜晚'];
const BAITS=['通用饵','谷物饵','虫饵','鱼虾饵','雾化粉饵'];
const DIETS={
 杂食:[1,1.9,1.6,.45,.72],
 植食:[1,3.6,.22,.06,.95],
 滤食:[1,.42,.08,.05,5],
 底食:[1,.6,3,.95,.22],
 捕食:[1,.05,.88,3.8,.06],
 虫食:[1,.3,3.2,1.35,.18]
};
const HOURS={
 晨昏:[1.7,.85,1.65,.53],
 日行:[1.25,1.7,1,.23],
 夜行:[.73,.21,1.55,2.6],
 全时:[1,1,1,1]
};
const START=SPECIES.length;
const catalog=[
 // Name, proportions/markings, body/fin, playable length, tank furnishing, feeding guild,
 // activity preset, site weights and one field observation.
 ['鲫鱼','deep','baa974','827851',9,31,0,'杂食','晨昏','934 102 302','在静缓水的草丛和底部寻找食物。'],
 ['鲤鱼','carp','c69b52','b76241',17,62,2,'杂食','晨昏','418 113 504','有口须，常在泥底拱食底栖小动物。'],
 ['麦穗鱼','line','afa986','8b7753',4,10,0,'杂食','日行','740 310 500','常在岸边浅水结群，体侧有深色纵线。'],
 ['高体鳑鲏','deep','8ebdb2','d46759',4,9,0,'杂食','日行','820 000 000','体高而侧扁，常在草丛间穿梭，繁殖依赖河蚌。'],
 ['中华鳑鲏','band','b6b797','ce8356',5,12,0,'杂食','日行','530 000 400','常在缓水岸边群游，与河蚌的生活史紧密相关。'],
 ['草鱼','scales','92a479','787d59',24,72,0,'植食','日行','740 020 430','在水草丰富的岸边取食水生植物。'],
 ['团头鲂','deep','97aca1','63777a',16,42,0,'植食','日行','550 020 300','体形宽而高，常在湖湾取食水草。'],
 ['乌鳢','snake','747967','485042',18,55,0,'捕食','晨昏','801 000 400','藏身水草间，突然冲出捕捉小鱼。'],
 ['泥鳅','loach','b69457','876b44',7,20,0,'底食','夜行','309 000 200','偏爱软泥底，常钻入泥中躲藏。'],
 ['大鳞副泥鳅','loach','9e965d','736b41',9,23,0,'底食','夜行','205 000 000','在静水或缓流的泥底翻找小动物。'],
 ['黄鳝','eel','c29947','846029',18,55,2,'捕食','夜行','505 000 000','白天躲在泥岸洞穴，夜里出来觅食。'],
 ['黄颡鱼','cat','e1ba4e','876239',8,26,2,'底食','夜行','206 105 404','有多对口须，白天伏底，夜间游出觅食。'],
 ['白条鱼','silver','b2d1d2','728f98',7,21,0,'杂食','日行','390 350 260','沿岸或开阔水面的中上层常有成群的白条。'],
 ['鲢鱼','filter','c4dbdc','8fa5b4',24,76,0,'滤食','日行','060 070 050','眼位偏低，在中上层滤取浮游生物。'],
 ['鳙鱼','marble','829da0','4c5d68',27,85,2,'滤食','日行','040 080 060','头部宽大，体侧斑驳，常在开阔水域滤食。'],
 ['青鱼','scales','62757c','354752',26,86,1,'底食','全时','000 004 204','在中下层寻找螺、蚌等软体动物。'],
 ['马口鱼','bars','90b6be','d57655',8,24,1,'捕食','日行','000 820 000','常在有水流的砂石浅滩追逐小鱼和昆虫。'],
 ['宽鳍鱲','bars','74b5b2','e1866f',6,17,1,'虫食','日行','000 920 000','多在溪流中上层群游，繁殖期雄鱼色彩鲜明。'],
 ['光唇鱼','bands','a7a77d','b48a57',9,25,1,'植食','日行','000 803 000','贴近溪底岩石，刮食石面附着的藻类。'],
 ['子陵吻虾虎鱼','goby','a69271','806542',4,10,1,'虫食','日行','000 705 201','贴着浅水石块停栖，伺机捕食小型动物。'],
 ['棒花鱼','dots','b2a375','b29d77',6,13,1,'底食','日行','302 602 402','在沙砾底部寻找小型底栖动物。'],
 ['鳜鱼','perch','a4ab71','908254',13,48,2,'捕食','夜行','101 008 304','靠石块或障碍物隐蔽，常在夜间伏击小鱼。'],
 ['鲇鱼','cat','687467','484a37',15,55,2,'捕食','夜行','000 005 307','头宽而扁，常在深水乱石附近藏身。'],
 ['大口鲇','cat','858b80','495a55',25,82,2,'捕食','夜行','000 000 105','多在深水区活动，大口适于捕食鱼类。'],
 ['翘嘴鲌','silver','adc7da','647991',20,68,2,'捕食','晨昏','030 080 180','下颌上翘，常在开阔水域的中上层追鱼。'],
 ['红鳍原鲌','silver','b2c6bb','df7242',16,46,0,'捕食','晨昏','020 040 360','在中上层游弋，腹鳍和臀鳍透出红色。'],
 ['蒙古鲌','silver','bdc3bd','c88562',18,57,2,'捕食','晨昏','000 000 170','多在江湖中上层追捕小鱼。'],
 ['赤眼鳟','redEye','b5ae84','bd7357',14,38,0,'杂食','日行','120 230 560','眼的上缘有红斑，常在流水的中上层觅食。'],
 ['长春鳊','deep','9ab0ba','748199',12,36,0,'植食','日行','130 020 650','在江河和湖汊中结群活动，取食水生植物。'],
 ['鳡鱼','silver','a0aa92','716e4e',35,95,2,'捕食','晨昏','000 000 040','体形修长，在宽阔水域快速追逐鱼群。'],
 ['银鲴','line','b4bfb7','788c82',13,34,1,'杂食','日行','000 102 306','常在河床附近取食藻类和有机碎屑。'],
 ['圆吻鲴','scales','a4b39a','cc9457',13,35,1,'植食','日行','000 403 205','以口部刮取水底附着物。'],
 ['花䱻','dots','c4ae7d','b37f4c',10,30,1,'底食','全时','000 202 508','常在江河砂砾底觅食，体侧有成排斑点。'],
 ['蛇鮈','dots','b3b3a1','84795f',9,23,1,'底食','全时','000 000 308','身体细长，在流水河床附近寻找食物。'],
 ['铜鱼','line','c7a467','aa793f',16,45,1,'底食','全时','000 000 007','偏好江河流水，主要在河槽底层活动。','湖南省将铜鱼的野外种群列为地方重点保护动物。'],
 ['江黄颡鱼','cat','c5a249','72634c',11,33,1,'底食','夜行','000 000 306','在江河近底层活动，利用口须探查食物。']
];
for(const [name,kind,body,fin,min,max,habitat,diet,activity,pattern,note,observe] of catalog){
 const weights=pattern.replaceAll(' ','').split('').map(Number);
 SPECIES.push({name,kind,body:'#'+body,fin:'#'+fin,accent:'#f4eacd',min,max,habitat,diet,activity,weights,note,observe,
  speed:['cat','loach','goby','eel'].includes(kind)?.7:kind==='silver'?1.4:1});
}
const WILD=catalog.map((_,i)=>START+i);
const localSpecies=z=>WILD.filter(id=>SPECIES[id].weights.slice(z*3,z*3+3).some(Boolean));
function chances(zone,spot,day,bait){
 const pool=[];
 let sum=0;
 for(const id of WILD){
  const s=SPECIES[id];
  const weight=s.weights[zone*3+spot]*HOURS[s.activity][day]*DIETS[s.diet][bait];
  if(weight>0){sum+=weight;pool.push({id,weight});}
 }
 return pool.map(p=>({id:p.id,prob:p.weight/sum})).sort((a,b)=>b.prob-a.prob);
}
function sampleFish(pool,rng=Math.random){
 let x=rng();
 for(const item of pool){x-=item.prob;if(x<0)return item.id;}
 return pool.at(-1).id;
}
function percent(p){return p<.0005?'＜0.1%':(100*p).toFixed(1)+'%';}
function whereToFind(id,zone){
 let best=null;
 for(let i=0;i<3;i++)for(let d=0;d<TIMES.length;d++)for(let b=0;b<BAITS.length;b++){
  const match=chances(zone,i,d,b).find(p=>p.id===id);
  if(match&&(!best||match.prob>best.prob))best={spot:i,day:d,bait:b,prob:match.prob};
 }
 return best;
}
