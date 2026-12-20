'use strict';
const TAU=2*Math.PI;
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
const ZONES=[
 {name:'芦苇湾',sky:['#99ceca','#ffebbc','#ffbb80'],hills:['#e1b58c','#92a597','#548781','#215956'],lake:['#90c6af','#398d88','#0a4149','#062b33']},
 {name:'雾松湖',sky:['#9ac5d9','#e1f8f7','#dde3ec'],hills:['#c0c9dd','#8caab8','#567986','#153f54'],lake:['#9ccbd2','#558faa','#154566','#092334']},
 {name:'晚霞屿',sky:['#bcabd2','#ffcbab','#ff8a6c'],hills:['#d08d91','#a06c85','#684e73','#392f54'],lake:['#e59c98','#855985','#41385f','#161f37']}
];
const HABITATS=['水草','卵石','沉木'];
// Indices 0–8 are reserved for fish and photos saved in the original release.
const SPECIES=[
 ['青竹鳑鲏','neon','#72cbbb','#267b78','#d3ffdd',6,11,0,'鳞片透着青绿色，喜欢钻进细叶之间。'],
 ['丹砂锦鲤','koi','#faefcf','#cc9267','#fffcec',18,38,1,'背上仿佛落了几滴朱砂，常在石缝找食。'],
 ['琥珀花鳉','spot','#f5b85f','#da7040','#fff4a7',4,8,2,'尾鳍布满琥珀色斑点，喜欢躲在树根下。'],
 ['银线白鲦','arowana','#b9d9e4','#5c94bb','#fbfbff',12,24,2,'体侧的银线闪过水面，常沿着倒木巡游。'],
 ['绯霞鳍鱼','stripe','#eb807a','#ab4766','#ffdab5',8,16,0,'在叶影里停下时，背鳍像一抹晚霞。'],
 ['苍蓝溪鳟','spot','#7db5ce','#375583','#d0f8fa',22,45,1,'背鳍有深蓝色小点，喜欢清凉的石滩。'],
 ['金环鲃','stripe','#edc459','#c97132','#fff2af',8,15,1,'金色的环纹在晚霞里格外亮，常在石边觅食。'],
 ['月白长鳍','veil','#ccdbf3','#938fd4','#fffade',14,30,2,'月色般的长尾在沉木旁轻轻展开。'],
 ['紫星灯鱼','star','#b397ea','#714999','#efecff',5,10,0,'一身星斑，喜欢成片的水草。']
].map(([name,kind,body,fin,accent,min,max,habitat,note],i)=>({name,kind,body,fin,accent,min,max,habitat,note,speed:1.1-i%3*.12,zone:Math.floor(i/3)}));
