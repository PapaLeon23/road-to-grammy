/* ROAD TO GRAMMY v1.24.0 — js/scene-renderer.js */

const sdLooks182={
 male:[
 {hair:'#302a42',shine:'#777087',skin:'#f4c7b5',eye:'#543b53',cut:'wave',wear:'#f5e6db',trim:'#c6a46c',acc:'ear',mood:'soft'},
 {hair:'#20263e',shine:'#6e748d',skin:'#efc1ab',eye:'#39405c',cut:'part',wear:'#30334c',trim:'#b5a8cb',acc:'chain',mood:'sharp'},
 {hair:'#765143',shine:'#c5997b',skin:'#f9c4af',eye:'#6c443a',cut:'fluffy',wear:'#e4b866',trim:'#f9f1f3',acc:'hood',mood:'smile'},
 {hair:'#c9a16a',shine:'#ffe2b3',skin:'#f8d0bc',eye:'#8a664f',cut:'blond',wear:'#84394c',trim:'#e9bc79',acc:'ear',mood:'soft'},
 {hair:'#29283d',shine:'#666581',skin:'#eec0ac',eye:'#534059',cut:'cap',wear:'#a99acb',trim:'#e9e2fb',acc:'phones',mood:'sharp'}],
 female:[
 {hair:'#4a293a',shine:'#a86c8b',skin:'#f8c8bb',eye:'#724456',cut:'ribbon',wear:'#f1c5d9',trim:'#fff3ef',acc:'ribbon',mood:'soft'},
 {hair:'#202339',shine:'#655b86',skin:'#f5c9bd',eye:'#514363',cut:'straight',wear:'#303044',trim:'#d0a6d7',acc:'drop',mood:'sharp'},
 {hair:'#d87ca2',shine:'#ffcee3',skin:'#ffd0c3',eye:'#a75379',cut:'twins',wear:'#f4b6d8',trim:'#fff0f4',acc:'bow',mood:'smile'},
 {hair:'#caa06a',shine:'#ffe4b3',skin:'#f9cbb9',eye:'#8d5e4c',cut:'longwave',wear:'#8b3d59',trim:'#efc78c',acc:'drop',mood:'soft'},
 {hair:'#30243d',shine:'#8b6d9d',skin:'#efb8a9',eye:'#593b60',cut:'pony',wear:'#a28bce',trim:'#e5dafa',acc:'hoop',mood:'sharp'}]
};
/* Positions are keyed in degrees at the shoulder/elbow/hip/knee, not whole-limb rotation.
   A single action is shared by all 10 character skins. */
const sdMotion182={
 idle:{label:'대기',t:3.8,b:[0,-1,0,-1,0],h:[0,1,0,-1,0],a:[8,10,8,6,8],e:[-12,-15,-12,-10,-12],r:[-8,-10,-8,-6,-8],q:[12,15,12,10,12],l:[0,1,0,-1,0],k:[0,2,0,2,0]},
 sing:{label:'보컬 · 녹음',t:2.4,b:[0,-2,0,-1,0],h:[-3,0,4,1,-3],a:[25,43,25,12,25],e:[-25,-48,-25,-14,-25],r:[-22,-25,-22,-18,-22],q:[155,150,155,152,155],l:[0,3,0,-2,0],k:[0,4,0,3,0],mouth:true},
 dance:{label:'안무 · 퍼포먼스',t:1.6,b:[0,-4,1,-4,0],h:[-7,6,8,-6,-7],a:[55,115,35,70,55],e:[-75,-30,-100,-45,-75],r:[-35,-75,-55,-115,-35],q:[100,45,75,30,100],l:[-15,12,15,-12,-15],k:[22,-32,12,-35,22],move:[-12,0,12,0,-12]},
 stage:{label:'라이브 공연',t:2.4,b:[0,-3,0,-2,0],h:[-6,2,6,0,-6],a:[48,100,65,25,48],e:[-40,-15,-50,-60,-40],r:[-24,-20,-25,-18,-24],q:[153,150,152,150,153],l:[-6,6,8,-4,-6],k:[10,-12,12,-8,10],move:[-4,0,4,0,-4],mouth:true},
 acting:{label:'연기 · 대본 리허설',t:3.4,b:[0,-1,0,-2,0],h:[9,2,-5,4,9],a:[20,30,25,18,20],e:[-105,-115,-90,-105,-105],r:[-24,-55,-30,-18,-24],q:[100,75,110,120,100],l:[0,1,0,0,0],k:[0,2,0,2,0],mouth:true},
 talk:{label:'예능 · 방송 촬영',t:2.6,b:[0,-2,0,-1,0],h:[-4,4,0,-3,-4],a:[30,60,25,52,30],e:[-45,-75,-25,-60,-45],r:[-20,-70,-35,-48,-20],q:[40,70,100,50,40],l:[0,1,0,-1,0],k:[0,3,0,3,0],mouth:true},
 writing:{label:'작곡 · 건반 연주',t:1.8,b:[0,1,0,1,0],h:[8,11,6,10,8],a:[12,17,12,17,12],e:[-95,-110,-95,-110,-95],r:[-12,-17,-12,-17,-12],q:[110,95,110,95,110],l:[-65,-65,-65,-65,-65],k:[80,80,80,80,80],seat:true},
 fitness:{label:'체력 · 웨이트 수업',t:1.8,b:[0,-3,0,-3,0],h:[0,3,0,3,0],a:[12,16,12,16,12],e:[-25,-145,-25,-145,-25],r:[-12,-16,-12,-16,-12],q:[25,145,25,145,25],l:[-8,-8,-8,-8,-8],k:[4,14,4,14,4]},
 style:{label:'비주얼 · 스타일링',t:3,b:[0,-1,0,-1,0],h:[-8,7,0,5,-8],a:[20,15,25,20,20],e:[-15,-25,-35,-15,-15],r:[-82,-98,-75,-92,-82],q:[100,115,120,110,100],l:[0,1,0,1,0],k:[0,2,0,2,0]},
 rest:{label:'휴식 · 재충전',t:4,b:[0,1,0,1,0],h:[12,13,12,11,12],a:[15,15,15,15,15],e:[-75,-78,-75,-72,-75],r:[-15,-15,-15,-15,-15],q:[75,78,75,72,75],l:[-37,-37,-37,-37,-37],k:[62,62,62,62,62],seat:true,sleep:true},
 audition:{label:'오디션 · 무대 평가',t:2.5,b:[0,-2,0,-1,0],h:[-3,1,3,0,-3],a:[20,55,30,15,20],e:[-25,-35,-40,-20,-25],r:[-22,-25,-22,-20,-22],q:[155,150,155,152,155],l:[0,3,0,-2,0],k:[0,4,0,3,0],mouth:true},
 award:{label:'시상식 · 수상',t:3,b:[0,-2,0,-1,0],h:[-4,1,5,0,-4],a:[28,75,35,25,28],e:[-25,-45,-30,-15,-25],r:[-75,-105,-80,-65,-75],q:[30,25,45,35,30],l:[0,2,0,0,0],k:[0,3,0,3,0],mouth:true},
 contract:{label:'소속사 · 계약',t:3.4,b:[0,1,0,1,0],h:[9,4,10,5,9],a:[22,26,22,26,22],e:[-95,-105,-95,-105,-95],r:[-18,-23,-18,-23,-18],q:[100,115,100,115,100],l:[-65,-65,-65,-65,-65],k:[80,80,80,80,80],seat:true},
 ad:{label:'광고 · 화보 촬영',t:3,b:[0,-2,0,-1,0],h:[-9,2,9,-2,-9],a:[25,60,40,15,25],e:[-30,-65,-45,-20,-30],r:[-20,-35,-65,-25,-20],q:[40,75,50,30,40],l:[-6,3,6,-3,-6],k:[0,5,0,5,0]}
};
let sdSerial182=0;
function sdArt182(c,mode='idle'){
 const m=sdMotion182[mode]||sdMotion182.idle, female=c.gender107==='female',idx=((Math.abs(Number(c.avatarSeed)||0)%5)|0),p=sdLooks182[female?'female':'male'][idx],u='sd182_'+(++sdSerial182),quiet=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const D=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>',C=(x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>',E=(x,y,rx,ry,fill,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+extra+'/>',line=(d,stroke,w=1.6)=>D(d,'none','stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'),gr=n=>'url(#'+u+n+')';
 const stroke='stroke="#55404b" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round"',dark='#322a40',light=p.shine;
 const anim=(vals,type='rotate',dur=m.t,delay='0s')=>quiet?'':'<animateTransform attributeName="transform" type="'+type+'" values="'+vals.join(';')+'" keyTimes="0;0.25;0.5;0.75;1" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1;.42 0 .58 1;.42 0 .58 1" dur="'+dur+'s" begin="'+delay+'" repeatCount="indefinite"/>';
 const rot=(vals,content,delay='0s')=>'<g transform="rotate('+vals[0]+')">'+anim(vals,'rotate',m.t,delay)+content+'</g>',shift=(x,y,content)=>'<g transform="translate('+x+' '+y+')">'+content+'</g>';
 const skin=gr('skin'),hair=gr('hair'),formal=['award','contract'].includes(mode),sport=['dance','fitness'].includes(mode),home=mode==='rest',stage=['stage','award','ad'].includes(mode);
 const cloth=formal?(female?'#703b58':'#33364e'):sport?(female?'#8574ad':'#465d79'):home?'#827a9a':p.wear,trim=formal?'#e9ca87':p.trim,inner=home?'#eae1ed':sport?'#e9eaf5':female?'#f5e4e8':'#f4eee8';
 const jacket=gr('cloth'),pants=formal?'#343047':sport?'#39445c':female?'#4d405d':'#484054';
 const defs='<defs><linearGradient id="'+u+'skin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffdbc2"/><stop offset=".52" stop-color="'+p.skin+'"/><stop offset="1" stop-color="#e8a187"/></linearGradient><linearGradient id="'+u+'hair" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+light+'"/><stop offset=".28" stop-color="'+p.hair+'"/><stop offset="1" stop-color="#282337"/></linearGradient><linearGradient id="'+u+'cloth" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="'+trim+'"/><stop offset=".25" stop-color="'+cloth+'"/><stop offset=".87" stop-color="'+cloth+'"/><stop offset="1" stop-color="#51445f"/></linearGradient><radialGradient id="'+u+'blush"><stop stop-color="#e993a3" stop-opacity=".72"/><stop offset="1" stop-color="#ef9da7" stop-opacity="0"/></radialGradient><linearGradient id="'+u+'iris" x2="0" y2="1"><stop stop-color="#36293e"/><stop offset=".75" stop-color="'+p.eye+'"/><stop offset="1" stop-color="#d19a9c"/></linearGradient></defs>';
 let back='';
 if(p.cut==='ribbon'||p.cut==='straight'||p.cut==='longwave')back=D('M-37 -88Q-53 -73 -49 -40Q-53 -16 -62 9Q-54 19 -40 10L-27 16 -14 -2H18L29 14 45 10Q62 18 58 1Q45 -26 48 -55Q52 -83 29 -96Z',hair,stroke)+line('M-44 -63Q-45 -27 -52 3M43 -58Q40 -28 49 4',light,2);
 if(p.cut==='twins')back=D('M-33 -83Q-64 -81 -64 -56Q-64 -27 -51 -13Q-43 -25 -47 -42Q-31 -47 -26 -67Z M33 -83Q64 -81 64 -56Q64 -27 51 -13Q43 -25 47 -42Q31 -47 26 -67Z',hair,stroke)+line('M-55 -67Q-60 -46 -51 -31M55 -67Q60 -46 51 -31',light,3)+E(-43,-84,14,13,hair,stroke)+E(43,-84,14,13,hair,stroke);
 if(p.cut==='pony')back=D('M25 -89Q54 -106 63 -80Q69 -52 52 -29Q45 -11 56 12Q38 9 34 -10Q31 -31 45 -58Q44 -79 24 -75Z',hair,stroke)+line('M48 -86Q63 -68 45 -39Q40 -25 46 -9',light,3);
 if(back)back=rot([0,-3,1,3,0],back,'-.2s');
 const face=E(-39,-41,7,10,skin,stroke)+E(39,-41,7,10,skin,stroke)+line('M-41 -44q7 -3 5 6M41 -44q-7 -3 -5 6','#d38d89',1.4)+D('M-40 -61C-40 -83 -21 -91 0 -91S40 -83 40 -61L38 -38C36 -21 21 -9 10 -7Q0 -3 -10 -7C-21 -9 -36 -21 -38 -38Z',skin,stroke)+E(-25,-30,12,7,gr('blush'))+E(25,-30,12,7,gr('blush'))+line('M-2 -28q2 2 4 0','#d89480',1.2)+E(0,-31,1.6,1,'#ffe7d4');
 let eye=(side)=>{
   const x=side*(female?17:16),sharp=p.mood==='sharp',smile=p.mood==='smile',up=sharp?3:0,edge=p.hair;
   const closed=line('M-10 0Q0 -5 10 0',edge,2.5);
   if(m.sleep)return shift(x,-43,closed);
   const shape=D('M-11 '+up+'Q-6 -7 0 -6Q7 -7 11 '+(-up)+'Q7 5 0 5Q-7 5 -11 '+up+'Z','#fff3e9')+E(0,-.5,5.9,6.2,gr('iris'))+E(0,-.9,3.7,4.5,'#392b40')+C(-1.9,-2.7,1.8,'#fffaf3')+C(1.8,2.4,.8,'#ffe9d7')+line('M-11 '+up+'Q-7 -7 0 -6Q7 -7 11 '+(-up),edge,female?2.9:2.0)+line('M-7 3Q0 6 7 3','#c48179',.85)+(female?line(side===-1?'M-10 -1l-2 -3':'M10 -1l2 -3',edge,1.5):'');
   return shift(x,-43,'<g transform="scale(1 1)">'+(quiet?'':'<animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .12;1 1;1 1" keyTimes="0;.45;.48;.51;1" dur="4.7s" repeatCount="indefinite"/>')+shape+'</g>');
 };
 const brows=line(p.mood==='sharp'?'M-29 -57L-8 -53M8 -53L29 -57':'M-28 -54Q-18 -60 -8 -55M8 -55Q18 -60 28 -54',p.hair,1.8);
 const lips=m.sleep?line('M-5 -17q5 1 10 0','#a75d70',1.8):m.mouth?shift(0,-16,'<g transform="scale(1 1)">'+D('M-5 -1Q0 1 5 -1Q4 5 0 5Q-4 5 -5 -1Z','#a75e62')+D('M-3 2Q0 1 3 2Q2 4 -2 4Z','#ee9b96')+(quiet?'':'<animateTransform attributeName="transform" type="scale" values="1 .35;1 1;.85 .6;1 1;1 .35" keyTimes="0;.25;.5;.75;1" dur=".62s" repeatCount="indefinite"/>')+'</g>'):p.mood==='smile'?D('M-7 -18Q0 -15 7 -18Q5 -10 0 -10Q-5 -10 -7 -18Z','#ae666b')+D('M-5 -17Q0 -15 5 -17L4 -14H-4Z','#fff4e9'):line('M-5 -17Q0 -14 5 -17','#ac6b69',1.6);
 const cuts={
 wave:'M-43 -48Q-55 -73 -38 -89Q-23 -103 -6 -99Q8 -108 25 -97Q48 -94 49 -72Q54 -61 40 -47L34 -70Q24 -52 13 -59Q18 -70 12 -78Q6 -58 -10 -60L-8 -78Q-18 -57 -32 -53L-36 -65Z',
 part:'M-43 -48Q-50 -64 -44 -81Q-35 -99 -11 -98Q1 -105 10 -96Q39 -102 48 -77Q53 -60 41 -48L33 -71Q23 -78 12 -84L4 -56Q-3 -57 0 -83Q-18 -85 -33 -56L-35 -73Z',
 fluffy:'M-44 -44Q-56 -57 -45 -70L-49 -78 -38 -80 -42 -90 -26 -89 -22 -102 -10 -95 3 -105 12 -96 27 -101 32 -92 45 -90 43 -82 51 -74Q56 -59 39 -45L32 -63 25 -59 17 -75 9 -59 0 -72 -9 -58 -17 -68 -27 -55 -32 -67Z',
 blond:'M-43 -47Q-54 -71 -38 -91Q-22 -104 -3 -98Q13 -108 29 -93Q47 -89 50 -72L43 -48 35 -63 30 -76Q17 -84 10 -87Q11 -65 -2 -57Q-1 -73 -8 -83Q-19 -60 -33 -53L-36 -67Z',
 cap:'M-43 -48Q-49 -65 -38 -81L37 -84Q52 -66 42 -47L35 -66 26 -53 16 -67 4 -56 -8 -67 -21 -54 -29 -69 -36 -58Z',
 ribbon:'M-43 -44Q-53 -66 -40 -84Q-25 -103 -2 -99Q24 -106 43 -84Q53 -67 43 -40L36 -60Q25 -72 11 -84Q2 -91 -3 -93Q-14 -77 -29 -65L-36 -54Z',
 straight:'M-43 -42Q-50 -67 -39 -85Q-21 -103 0 -99Q24 -102 39 -85Q51 -69 43 -42L35 -68Q14 -72 0 -88Q-11 -72 -33 -66Z',
 twins:'M-43 -47Q-50 -64 -39 -82Q-21 -105 0 -98Q24 -105 40 -82Q50 -61 43 -45L33 -65 25 -60 18 -74 10 -57 0 -71 -11 -57 -19 -71 -27 -59 -34 -67Z',
 longwave:'M-43 -44Q-54 -64 -40 -87Q-22 -105 -4 -99Q18 -106 38 -88Q54 -69 43 -43L35 -62Q26 -79 7 -88Q-2 -66 -15 -57Q-33 -55 -36 -43L-37 -63Z',
 pony:'M-43 -46Q-54 -66 -37 -88Q-20 -104 2 -99Q28 -105 43 -83Q52 -67 43 -46L35 -66Q18 -77 10 -89Q-8 -66 -29 -57L-35 -67Z'
 };
 let front=D(cuts[p.cut],hair,stroke)+line('M-36 -79Q-24 -94 -9 -94M8 -96Q29 -94 40 -79',light,3)+line('M-30 -83Q-19 -91 -14 -89M20 -89Q32 -86 34 -79',light,1.5)+line('M-40 -67Q-38 -58 -37 -54M41 -68Q43 -59 40 -55',light,1.2);
 if(female&&['ribbon','straight','longwave'].includes(p.cut))front+=D('M-40 -65Q-39 -32 -45 -9Q-40 5 -31 8Q-37 -20 -29 -46L-31 -69Z M40 -65Q39 -32 45 -9Q40 5 31 8Q37 -20 29 -46L31 -69Z',hair,stroke)+line('M-37 -51Q-39 -18 -37 -3M37 -51Q39 -18 37 -3',light,1.7);
 if(p.cut==='cap')front+=D('M-47 -75Q-48 -100 -14 -104Q19 -111 42 -94L47 -75Q21 -88 -18 -83L-55 -68Z','#484060',stroke)+line('M-35 -94Q-15 -103 13 -99','#a599c7',2)+D('M-20 -83Q7 -91 32 -85L35 -79Q7 -84 -20 -78Z','#232333')+D('M-14 -83L13 -85 14 -80 -13 -79Z','#c2b6d4');
 const bow=(x,y)=>shift(x,y,D('M0 0Q-16 -14 -14 1Q-15 12 0 4Q14 15 14 1Q15 -10 0 0Z','#f5e8f5','stroke="#a77aab" stroke-width="1.2"')+C(0,2,3.6,'#d9b0df'));
 let acc='';
 if(p.acc==='ribbon')acc=bow(-43,-72)+bow(44,-72)+line('M26 -66l12 4M27 -61l12 4','#f9e6f0',2)+E(39,-28,2.7,4.5,'#f4e5ed')+C(39,-35,2.3,'#fff3f4');
 if(p.acc==='bow')acc=bow(-43,-86)+bow(43,-86);
 if(['ear','drop','hoop','ribbon'].includes(p.acc)){let x=female?38:-39;acc+=female?E(x,-31,4.5,7.3,'none','stroke="#edcd85" stroke-width="2.5"'):C(x,-34,2.6,'#e6cf9c');if(p.acc==='drop')acc+=D('M'+x+' -24l-4 5 4 6 4 -6Z','#ffe2b0','stroke="#bc9768" stroke-width="1"');}
 const head=back+face+brows+eye(-1)+eye(1)+lips+front+acc;
 let top=D('M-7 -9H7L10 1Q0 8 -10 1Z',skin,stroke)+D('M-17 0Q0 6 17 0L22 12 16 42Q0 49 -16 42L-22 12Z',jacket,stroke)+D('M-8 1Q0 7 8 1L6 37H-6Z',inner)+line('M-17 3L-11 13 -15 19 -6 30M17 3L11 13 15 19 6 30',trim,2)+line('M-14 41Q0 45 14 41',trim,1.4);
 if(female&&!sport&&!home)top+=D('M-13 30Q0 35 13 30L23 58Q0 66 -23 58Z',jacket,stroke)+line('M-11 36L-15 55M0 38V58M11 36L15 55',trim,1.1)+line('M-20 55Q0 61 20 55',trim,2);
 else top+=D('M-17 38H17V45H-17Z',pants,stroke)+C(0,42,2,trim);
 if(formal&&!female)top+=D('M-5 8L0 11 5 8 5 15 0 12 -5 15Z','#d5b67c');
 if(p.acc==='chain'||stage)top+=line('M-9 2Q0 15 9 2','#dfbd83',1.5)+C(0,12,1.8,'#f1d99b');
 if(p.acc==='phones'&&!formal)top+=line('M-13 -1Q0 17 13 -1','#38334c',4)+E(-11,9,5,7,'#29283c',stroke)+E(11,9,5,7,'#29283c',stroke);
 if(p.acc==='hood'&&!formal)top+=line('M-14 1Q0 15 14 1','#f3eaf3',5)+line('M-5 7V20M5 7V20','#f4eff3',1.1);
 function prop(side){if(side===1&&['sing','stage','audition'].includes(mode))return shift(0,22,D('M-3 -1H3V21H-3Z','#a9adbd',stroke)+E(0,-3,5.8,6.5,'#45475f',stroke)+line('M-3 -5L3 -5M-4 -2H4','#bfc4d3',.8));
 if(side===1&&mode==='award')return shift(0,24,D('M-9 -10H9L7 -1Q4 5 0 5Q-4 5 -7 -1Z M-2 5H2V12H-2Z M-7 12H7V16H-7Z','#f4d286',stroke)+line('M-8 -7Q-16 -7 -8 1M8 -7Q16 -7 8 1','#f4d286',2));
 if(mode==='fitness')return shift(0,22,line('M-12 0H12','#aab2c7',4)+D('M-13 -7H-8V7H-13Z M8 -7H13V7H8Z','#383d53',stroke));
 if(side===-1&&mode==='acting')return shift(0,19,D('M-12 -9H11V14H-12Z','#fff1da',stroke)+line('M-8 -4H7M-8 1H7M-8 6H4','#a79a8e',1));
 if(side===1&&mode==='style')return shift(0,20,D('M-2 -3H2V14H-2Z','#c0a9c8',stroke)+E(0,-7,7,8,'#e9d5e5',stroke)+line('M-3 -10L3 -5','#fff6ff',1.5));
 if(side===1&&mode==='contract')return shift(0,19,line('M-2 -3L3 15','#e3c79f',2.4));return '';}
 function arm(side){const upper=D('M-6 -2Q0 -7 6 -2L5 19Q0 23 -5 19Z',jacket,stroke)+line('M-3 1L-3 17',trim,1.3),lower=D('M-5 -2H5L4 14H-4Z',jacket,stroke)+D('M-4 12H4V17H-4Z',trim)+D('M-4 16Q-7 21 -3 25Q0 28 4 24Q7 20 4 16Z',skin,stroke)+line('M-1 20L-1 23M2 20L2 23','#ce918a',.7)+prop(side);
 return shift(side*19,7,rot(side===-1?m.a:m.r,upper+shift(0,18,rot(side===-1?m.e:m.q,lower))));}
 function leg(side){let skirt=female&&!sport&&!home,thigh=D('M-7 -2H7L6 17H-6Z',skirt?skin:pants,stroke),shin=D('M-6 -1H6L5 18H-5Z',skirt?skin:pants,stroke)+D('M-5 13H5V19H-5Z',skirt?inner:trim)+D('M-6 17H5Q10 19 11 24L10 27H-8L-9 23Z',sport||home?'#e9e6ee':dark,stroke)+line('M-7 25H10',trim,1.5);
 let lv=m.seat?(side===-1?m.l:m.l.map(x=>-x)):side===-1?m.l:m.l.map(x=>-x),kv=side===-1?m.k:m.k.map(x=>-x);
 return shift(side*10,skirt?50:42,rot(lv,thigh+shift(0,16,rot(kv,shin))));}
 const dx=m.move||[0,0,0,0,0],dy=m.b,translation=dx.map((x,i)=>x+' '+dy[i]),foot=m.seat?71:86;
 const headGroup=shift(0,-2,rot(m.h,head));
 const model=leg(-1)+leg(1)+arm(-1)+top+headGroup+arm(1);
 return '<svg class="sd-artist182" viewBox="-75 -115 150 216" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+defs+E(0,foot+3,32,5,'#100f1d','opacity=".3"')+'<g transform="translate('+translation[0]+')">'+anim(translation,'translate')+model+'</g></svg>';
}
function sdSet182(mode,u){
 const m=sdMotion182[mode]||sdMotion182.idle,stroke='stroke="#8f86a3" stroke-opacity=".48" stroke-width="2"',stage=['stage','award','audition'].includes(mode),desk=['writing','contract'].includes(mode);
 let bg=stage?'<path d="M12 0H388L355 22H45Z" fill="#17182b"/><path d="M40 10L8 205H150ZM360 10L250 205H392Z" fill="#d6afe7" opacity=".15"/><path d="M0 207Q200 178 400 207V240H0Z" fill="#363049"/><g fill="#f1d58f">'+Array.from({length:12},(_,i)=>'<circle cx="'+(19+i*33)+'" cy="19" r="3" opacity=".8"/>').join('')+'</g>':mode==='dance'||mode==='fitness'?'<rect x="25" y="24" width="350" height="123" rx="4" fill="#777d91" opacity=".22" '+stroke+'/><path d="M140 24V147M260 24V147M25 85H375" stroke="#9fa3b9" opacity=".25"/><path d="M15 155H385" stroke="#b69c83" stroke-width="6" opacity=".7"/>':mode==='rest'?'<rect x="94" y="115" width="212" height="70" rx="18" fill="#786683" '+stroke+'/><rect x="105" y="133" width="190" height="45" rx="12" fill="#a18aa1"/><rect x="82" y="147" width="31" height="47" rx="9" fill="#6e5e7e"/><rect x="287" y="147" width="31" height="47" rx="9" fill="#6e5e7e"/><path d="M320 160V53L350 28 380 53V58H320" fill="#d6ba85" opacity=".6"/>':desk?'<rect x="29" y="24" width="78" height="105" rx="5" fill="#353a51" '+stroke+'/><path d="M36 48H100M36 74H100M36 101H100" stroke="#c3a87d" opacity=".5"/><rect x="272" y="26" width="94" height="80" rx="5" fill="#222638" '+stroke+'/><path d="M282 66L294 52 307 77 320 45 335 67 352 50" stroke="#a9d3c5" stroke-width="2" fill="none"/>':mode==='sing'?'<g fill="#6d6683" opacity=".35">'+Array.from({length:7},(_,i)=>'<rect x="'+(18+i*53)+'" y="22" width="32" height="126" rx="3"/>').join('')+'</g><path d="M285 188V61L247 72" stroke="#9892ab" stroke-width="4"/><circle cx="243" cy="72" r="10" fill="#272b3b" '+stroke+'/>':mode==='style'?'<rect x="260" y="20" width="110" height="115" rx="8" fill="#77738d" opacity=".5" '+stroke+'/><g fill="#ffdeb1">'+Array.from({length:5},(_,i)=>'<circle cx="253" cy="'+(30+i*24)+'" r="3"/><circle cx="377" cy="'+(30+i*24)+'" r="3"/>').join('')+'</g><rect x="253" y="145" width="124" height="12" rx="4" fill="#9c8292"/>':'<rect x="24" y="26" width="100" height="85" rx="4" fill="#6c6680" opacity=".35" '+stroke+'/><path d="M74 26V111M24 68H124" stroke="#a9a4b8" opacity=".4"/><path d="M325 111V197M325 155L305 197M325 155L345 197" stroke="#827d95" stroke-width="3"/><rect x="305" y="91" width="41" height="26" rx="4" fill="#4e4b66" '+stroke+'/><circle cx="309" cy="104" r="7" fill="#b0a7b9"/>';
 let foreground=desk?'<rect x="112" y="160" width="176" height="10" rx="3" fill="#aa8a78"/><path d="M119 170V213M281 170V213" stroke="#806b76" stroke-width="6"/>'+(mode==='writing'?'<rect x="122" y="148" width="156" height="14" rx="2" fill="#4f4b66"/>'+Array.from({length:20},(_,i)=>'<rect x="'+(125+i*7.5)+'" y="150" width="6.5" height="10" fill="#e6e2ec"/>'+ (i%3!==2?'<rect x="'+(130+i*7.5)+'" y="150" width="3" height="6" fill="#353345"/>':'')).join(''):'<rect x="170" y="148" width="57" height="13" fill="#f1e5d0"/><path d="M175 152H220M175 156H214" stroke="#978e86"/>'):'';
 return {bg,foreground};
}
function sdScene182(c,mode,label,compact=false){
 if(!c)return '';const m=sdMotion182[mode]||sdMotion182.idle,u='sdset'+(++sdSerial182),set=sdSet182(mode,u),seat=m.seat,artist=sdArt182(c,mode);
 return '<div class="sd-scene182 sd-mode-'+mode+(compact?' sd-compact182':'')+'" role="img" aria-label="'+esc(label||m.label)+' · '+esc(c.name||'아티스트')+'"><svg class="sd-set182" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="'+u+'"><stop stop-color="#62546e"/><stop offset="1" stop-color="#171b2b"/></radialGradient></defs><rect width="400" height="240" fill="url(#'+u+')"/><path d="M0 172H400V240H0Z" fill="#29293d"/><path d="M0 172H400M20 240L150 172M380 240L250 172M0 207H400" stroke="#77738b" stroke-opacity=".25"/>'+set.bg+'</svg><div class="sd-char182'+(seat?' sd-seated182':'')+'">'+artist+'</div>'+(set.foreground?'<svg class="sd-set182 sd-front182" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+set.foreground+'</svg>':'')+'<div class="sd-label182"><span>ROAD TO GRAMMY</span><strong>'+esc(label||m.label)+'</strong><small>'+esc(c.name||'ARTIST')+'</small></div></div>';
}
function scene56(k){const c=G||draft;const mode={audition:'audition',stage:'stage',album:'sing',award:'award',training:'dance',broadcast:'talk',rest:'rest',contract:'contract'}[k]||'idle';return sdScene182(c,mode,null,true);}


function room185(c,mode,label,compact=false){
 if(!c)return '';const m=sdMotion182[mode]||sdMotion182.idle,u='room185_'+(++sdSerial182);
 const R=(x,y,w,h,f,rx=0,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" '+extra+'/>',P=(d,f,e='')=>'<path d="'+d+'" fill="'+f+'" '+e+'/>',L=(d,s,w=1)=>P(d,'none','stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'),E=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>',C=(x,y,r,f)=>E(x,y,r,r,f),T=(x,y,t,size=9,color='#e4d9e1')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-family="system-ui,sans-serif" letter-spacing="1">'+esc(t)+'</text>',Gx=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>',gr=n=>'url(#'+u+n+')';
 const stage=['stage','award','audition'].includes(mode),practice=['dance','fitness'].includes(mode),desk=['writing','contract'].includes(mode),home=mode==='rest',studio=mode==='sing',beauty=mode==='style',film=['acting','talk','ad'].includes(mode);
 let wall=home?'#79666c':studio?'#4b536d':practice?'#5b6575':stage?'#35304e':desk?'#54536b':'#5f536b',floor=home?'#98766a':practice?'#a59789':stage?'#53435e':'#796b73';
 let bg=R(0,0,640,240,gr('wall'))+R(0,153,640,87,gr('floor'))+L('M0 153H640','#c5ada3',2)+L('M0 158H640','#443749',3),fg='',x=320,y=54,w=114,hh=164;
 for(let i=0;i<10;i++)bg+=L('M'+(i*75-30)+' 240L'+(90+i*53)+' 158','#d3b7a329');
 for(let yy of [178,201,228])bg+=L('M0 '+yy+'H640','#30283c32');
 const plant=(x,y)=>Gx(x,y,E(0,3,17,4,'#24203355')+P('M-11 -16H11L8 4H-8Z','#be8b78')+R(-13,-18,26,6,'#d5ab92',2)+L('M0 -17V-52M0 -31L-14 -43M0 -35L15 -49','#719b8b',2)+P('M-1 -40Q-19 -60 -20 -45Q-15 -32 -1 -40M1 -45Q18 -65 20 -49Q12 -37 1 -45M0 -52Q-11 -73 1 -73Q12 -64 0 -52','#8cb4a0')+P('M0 -33Q18 -44 21 -31Q10 -23 0 -33M-1 -27Q-20 -40 -23 -28Q-13 -20 -1 -27','#5e8c83'));
 const win=(x,y,w,h)=>Gx(x,y,R(-5,-5,w+10,h+10,'#bba4aa',3)+R(0,0,w,h,gr('sky'))+Array.from({length:12},(_,i)=>R(i*w/12,h-12-(i*19%45),w/13,12+(i*19%45),'#494d6b')).join('')+Array.from({length:20},(_,i)=>R(5+i*23%(w-8),h-8-i*13%(h/2),2,2,'#e8c995')).join('')+L('M'+w/2+' 0V'+h+'M0 '+h/2+'H'+w,'#d3bbc2',3)+R(-8,h,w+16,5,'#c0a4a0',1));
 const lamp=(x,y)=>Gx(x,y,E(0,4,23,4,'#30263d55')+L('M0 0V-109','#d7b99b',3)+E(0,-108,36,29,'#e8c18722')+P('M-17 -136H17L27 -103H-27Z','#e8cc9d')+L('M-25 -103H25','#b69575',2)+E(0,0,16,4,'#a88b7c'));
 const rug=(x,y,rx,ry)=>E(x,y,rx,ry,'#43384d55')+E(x,y-1,rx-4,ry-3,'#c1a5a1')+E(x,y-1,rx-10,ry-6,'#a38b98');
 const shelf=(x,y)=>Gx(x,y,R(0,0,84,112,'#4a394b',3)+R(5,5,74,102,'#74606a')+Array.from({length:3},(_,j)=>R(5,34+j*33,74,4,'#b18d79')+Array.from({length:7},(_,i)=>R(9+i*10,12+j*33+(i*3%9),7,22-(i*3%9),['#ad878c','#d2b494','#778b9b','#c8a0b5'][i%4],1)).join('')).join(''));
 const poster=(x,y,text)=>Gx(x,y,R(0,0,49,63,'#c3a9a0',2)+R(3,3,43,57,'#463c58')+C(25,22,13,'#c4a0bf')+P('M10 48L24 24 39 48Z','#766c8e')+T(8,55,text,5,'#f0ded6'));
 const speaker=(x,y)=>Gx(x,y,R(0,0,33,55,'#282638',4)+C(16,35,12,'#5f586d')+C(16,35,6,'#333143')+C(16,13,6,'#8c8297')+C(16,13,3,'#333143'));
 const camera=(x,y)=>Gx(x,y,L('M0 12V79M0 45L-22 79M0 45L22 79','#302f43',4)+R(-22,-14,44,28,'#343345',4)+R(22,-7,13,14,'#777185',2)+C(-9,0,8,'#756e82')+C(-9,0,4,'#a6b5cc')+R(-5,-22,18,8,'#343345',2));
 if(home){
   bg+=win(45,22,145,105)+shelf(510,31)+lamp(455,184)+plant(582,193)+poster(226,21,'ART')+poster(284,21,'MUSIC')+rug(320,211,182,23);
   bg+=E(320,190,151,13,'#382c3b66')+R(188,101,264,74,'#655466',15)+R(200,111,240,54,'#a58b9d',12)+R(207,145,226,30,'#b39aa8',7)+L('M320 112V145M205 149H435','#806b83',2)+R(177,139,33,48,'#796779',10)+R(430,139,33,48,'#796779',10)+R(191,178,258,9,'#6f5669',3)+R(199,187,10,10,'#4e404d')+R(431,187,10,10,'#4e404d')+R(215,118,37,32,'#d2a99d',6)+R(392,118,29,30,'#b5a8c9',6);
   x=318;y=60;w=108;hh=156;
   fg+=E(345,219,77,7,'#3b303e66')+R(292,199,106,9,'#a98473',4)+L('M302 208V225M388 208V225','#664d4e',4)+R(321,190,24,9,'#efe0ce',2)+C(351,195,6,'#d8b89b')+R(363,188,10,12,'#f1dfc6',2);
 }else if(stage){
   bg=R(0,0,640,240,gr('wall'))+P('M0 0H640V21H0Z','#211c35')+L('M0 22H640M0 32H640','#9182b6',2)+R(92,43,456,107,'#27273f',7)+R(104,52,432,90,'#49415e',4);
   for(let i=0;i<10;i++)bg+=R(113+i*42,57,28,80,i%2?'#705780':'#4e507b',3);
   bg+=P('M36 24L0 192H224ZM600 24L416 192H640Z','#bb92d42d')+P('M210 24L154 192H350ZM430 24L290 192H486Z','#ebc7a320')+E(320,201,241,35,'#65516c')+E(320,197,218,29,'#9680a2')+E(320,195,198,25,'#514765')+speaker(35,129)+speaker(572,129)+T(320-(mode==='award'?36:31),81,mode==='award'?'AWARDS':mode==='audition'?'AUDITION':'LIVE STAGE',10,'#f2d2ac');
   for(let i=0;i<12;i++)bg+=C(25+i*53,19,5,i%2?'#e3b8d9':'#f2d3a1');
   if(mode==='stage'||mode==='award')for(let i=0;i<19;i++)fg+=E(10+i*34,237+(i%3)*3,19,20,'#211c35')+C(10+i*34,220+i%3*3,9,'#2d253c')+L('M'+(14+i*34)+' 218l3 -12',i%2?'#f2b9d5':'#c5b5fa',2);
   x=320;y=37;w=118;hh=170;
 }else if(practice){
   bg+=R(90,22,460,116,'#b4a5ae',3)+R(97,29,446,102,'#788495')+P('M105 35H225L145 130H103ZM310 29H386L310 131H234Z','#b9c4ce24')+L('M208 29V131M320 29V131M432 29V131','#c4c9d0',2)+L('M82 142H558','#d0b393',5)+L('M110 142V156M530 142V156','#6b5869',3)+speaker(35,114)+plant(588,174);
   if(mode==='fitness'){bg+=R(100,166,90,8,'#424053',3)+L('M110 174V199M180 174V199','#403d4d',4)+L('M460 118V190M537 118V190M460 150H537','#494351',5);for(let i=0;i<4;i++)bg+=C(464+i*23,151,8+i%2*3,'#403f55');}
   else bg+=R(22,41,50,17,'#3c3a50',3)+T(27,53,'STUDIO',7)+R(569,32,38,13,'#d3b6ad',2);
   x=320;y=43;w=118;hh=170;
 }else if(desk){
   bg+=shelf(40,29)+win(428,22,145,103)+plant(591,176)+poster(143,25,'MUSIC')+R(253,103,94,65,'#635467',9)+R(263,112,74,47,'#8a7689',6);
   bg+=R(369,57,109,65,'#302e43',4)+R(374,62,99,50,'#5a6178')+L('M380 86L392 74 401 91 416 69 430 88 444 77 467 83','#b3d8cd',1.6)+L('M423 122V136M408 136H438','#343249',3);
   x=300;y=46;w=113;hh=164;
   fg+=E(321,218,149,11,'#30283b55')+R(180,151,280,12,'#b78e79',3)+R(189,163,263,8,'#846678')+L('M198 171V221M445 171V221','#625061',6);
   if(mode==='writing'){fg+=R(224,138,151,15,'#444155',3);for(let i=0;i<20;i++)fg+=R(228+i*7,141,6,10,'#ece2d9')+(i%3!==2?R(232+i*7,141,3,6,'#423c50'):'');}
   else fg+=R(265,139,65,13,'#eee2d4')+L('M269 143H322M269 147H310','#ad9690');
   fg+=R(405,140,16,12,'#d4b4a1',3)+C(422,146,4,'#d4b4a1');
 }else if(studio){
   for(let i=0;i<9;i++)bg+=R(20+i*69,20,47,112,'#303449',3)+Array.from({length:6},(_,j)=>L('M'+(25+i*69)+' '+(25+j*17)+'H'+(62+i*69),'#6c637b',1)).join('');
   bg+=R(80,40,159,78,'#b69da4',3)+R(85,45,149,68,'#4b6177')+P('M89 50H144L104 111H89Z','#9fa8c63b')+R(111,95,94,13,'#343348',2)+speaker(474,100)+speaker(544,100)+R(260,20,120,17,'#2b283e',3)+T(279,32,'●  RECORDING',9,'#f0a6a5')+rug(320,209,101,17);
   x=316;y=42;w=117;hh=170;bg+=L('M371 102V205M371 102L345 98','#9c94a5',3)+C(343,99,6,'#39394a')+E(371,206,16,4,'#343145');
 }else if(beauty){
   bg+=win(48,23,140,103)+plant(590,180)+R(403,25,127,113,'#c4a2ad',6)+R(414,35,105,93,'#8d839b',4)+P('M421 41H471L425 118H417Z','#d5cad03b')+R(389,142,155,10,'#b898a6',3)+L('M399 153V196M536 153V196','#72576d',5);
   for(let i=0;i<6;i++)bg+=C(402,34+i*18,4,'#ffdcad')+C(531,34+i*18,4,'#ffdcad');
   for(let i=0;i<6;i++)bg+=R(412+i*18,128-i%3*4,8,14+i%3*4,['#b17d99','#d6b4a5','#706782'][i%3],2);
   bg+=R(80,142,100,13,'#a88b96',3)+R(90,155,80,39,'#7d697e',5);x=320;y=42;w=118;hh=170;
 }else if(film){
   bg+=R(146,29,352,119,'#8f7592',6)+R(160,41,324,98,'#b39aaf',4)+P('M160 41H484V139H160Z','#b3a2b914')+L('M146 29L130 164M498 29L513 164','#514457',5)+camera(86,111)+camera(550,104)+L('M36 187V67M604 187V67','#454053',4)+P('M10 45H62L73 79H0Z M578 45H630L640 79H567Z','#ead6c7')+P('M10 81L111 169H209L62 81ZM578 81L431 169H529L630 81Z','#f5e5c51a');
   x=320;y=42;w=118;hh=170;
 }else{bg+=win(57,25,150,100)+shelf(491,31)+plant(582,184)+rug(320,211,130,21);}
 const actor=sdArt182(c,mode).replace(/^<svg[^>]*>/,'<svg x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+hh+'" viewBox="-75 -115 150 216" overflow="visible">');
 const defs='<defs><linearGradient id="'+u+'wall" x2="0" y2="1"><stop stop-color="'+wall+'"/><stop offset="1" stop-color="#44384e"/></linearGradient><linearGradient id="'+u+'floor" x2="0" y2="1"><stop stop-color="'+floor+'"/><stop offset="1" stop-color="#4d3e50"/></linearGradient><linearGradient id="'+u+'sky" x2="0" y2="1"><stop stop-color="#676c9a"/><stop offset="1" stop-color="#d2a0b0"/></linearGradient></defs>';
 return '<div class="sd-scene182 room185'+(compact?' roomcompact185':'')+'" role="img" aria-label="'+esc(label||m.label)+' · '+esc(c.name||'아티스트')+'"><svg class="room-art185" viewBox="0 0 640 240" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+defs+bg+actor+fg+'</svg><div class="room-caption185"><span>'+esc(label||m.label)+'</span><small>'+esc(c.name||'ARTIST')+'</small></div></div>';
}
sdScene182=room185;


/* V1.19: native pixel sprites and discrete, shared animation frames.
   No vector character, image crop or portrait overlay is used. */
const pixelActions190={
 idle:{seq:[0,0,1,1,0,0,2,0],ms:220},sing:{seq:[0,1,2,3,2,1,4,1],ms:130},stage:{seq:[0,1,2,3,4,3,2,1],ms:120},dance:{seq:[0,1,2,3,4,5,6,7],ms:115},acting:{seq:[0,1,2,3,2,1,4,0],ms:180},talk:{seq:[0,1,2,3,4,3,2,1],ms:155},writing:{seq:[0,1,2,3,4,5,2,1],ms:115},fitness:{seq:[0,1,2,3,4,3,2,1],ms:135},style:{seq:[0,1,2,3,2,1,4,0],ms:170},rest:{seq:[0,0,1,1,0,0,2,0],ms:300},medical:{seq:[0,1,2,3,4,5,6,7],ms:340},audition:{seq:[0,1,2,3,2,1,4,0],ms:150},award:{seq:[0,1,2,3,4,3,2,1],ms:160},contract:{seq:[0,1,2,3,4,3,2,1],ms:150},ad:{seq:[0,1,2,3,4,3,2,1],ms:180}
};



/* Detailed 2x resolution pixel head: shared motion and separate character art. */




/* V1.20: generated original chibi artwork, shared pose animation. */
const spriteBounds200=[
 [76,14,253,424],[419,11,250,428],[755,11,262,428],[1095,7,256,431],[1445,6,261,433],
 [50,458,304,418],[400,456,293,420],[719,456,345,420],[1088,458,303,418],[1447,441,284,435]
];
/* v1.22.18 컨디션 저하용 지친 표정 스프라이트(배치는 원본과 같은 발·머리 기준) */
const tiredBounds218=[[0,0,253,424],[257,0,250,428],[511,0,262,428],[777,0,256,431],[1037,0,261,433],[1302,0,304,418],[1610,0,293,420],[1907,0,345,420],[2256,0,303,418],[2563,0,284,435]];
const artTired218=new Image();
let tiredReady218=false;
const art200=new Image();
let artReady200=false;
const skins200=new Map(),timers200=new Map();
const frame200=Object.fromEntries(['idle','sing','stage','dance','acting','talk','writing','fitness','style','rest','audition','award','contract','ad','medical'].map(k=>[k,[0,1,2,3,4,5,6,7]]));
function skin200(gender,index,tired=false){
 const n=(gender==='female'?5:0)+index,useTired=tired&&tiredReady218,k=useTired?'t'+n:n;
 if(skins200.has(k))return skins200.get(k);
 const [x,y,w,h]=(useTired?tiredBounds218:spriteBounds200)[n],c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d',{willReadFrequently:true});
 q.drawImage(useTired?artTired218:art200,x,y,w,h,0,0,w,h);
 const im=q.getImageData(0,0,w,h),p=im.data;
 for(let i=0;i<p.length;i+=4){if(p[i+3]<18)p[i+3]=0;}
 q.putImageData(im,0,0);
 skins200.set(k,c);return c;
}
function pixelScene190(c,mode,label,compact=false){
 if(!c)return '';
 const m=sdMotion182[mode]||sdMotion182.idle,original=room185(c,mode,label,compact);
 const svg=original.match(/<svg class="room-art185"[\s\S]*<\/svg><div class="room-caption185">/)?.[0];
 if(!svg)return original;
 const content=svg.slice(0,svg.lastIndexOf('<div class="room-caption185">')),at=content.indexOf('<svg x="'),end=content.indexOf('</svg>',at);
 if(at<0||end<0)return original;
 const bg=content.slice(0,at)+'</svg>',fg=content.slice(end+6,content.lastIndexOf('</svg>'));
 const gender=c.gender107==='female'?'female':'male',index=Math.floor(Math.abs(Number(c.avatarSeed)||0))%5;
 const rest=mode==='rest',desk=['writing','contract'].includes(mode);
 const x=36.25,y=desk?7:rest?8:10;
 const key='art200-'+(++sdSerial182);
 return '<div class="pixel-scene190 pixel-stable192 art-scene200" role="img" aria-label="'+esc(label||m.label)+' · '+esc(c.name||'아티스트')+'">'+bg+'<canvas width="192" height="224" class="art-actor200" style="left:'+x+'%;top:'+y+'%" data-art-key="'+key+'" data-gender="'+gender+'" data-index="'+index+'" data-mode="'+mode+'"'+(tired218(c)?' data-tired="1"':'')+' aria-hidden="true"></canvas><canvas width="640" height="240" class="fx218" aria-hidden="true"></canvas><svg class="pixel-foreground192" viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+fg+'</svg><div class="room-caption185"><span>'+esc(label||m.label)+'</span><small>'+esc(c.name||'ARTIST')+'</small></div></div>';
}
/* ===== v1.22.18 캐릭터 모션 · 소품 · 이펙트 =====
   - 원본 스프라이트를 목표 크기로 한 번만 축소해 캐시하고(의상 틴트 포함), 매 프레임 그 캐시를 그린다.
   - 얼굴(머리 영역)은 항상 1:1로 그려 도트가 흔들리지 않게 하고, 숨쉬기·스쿼시는 몸통에만 적용한다.
   - 이펙트는 장면 전체를 덮는 별도 캔버스(fx218)에 도트로 그린다. */

/* 활동별 8프레임 모션: x 이동, y 이동, 기울기(rad), 몸통 세로 배율, 전체 가로 배율 */
const MOTION218 = {
  idle: {x: [0, 0, 0, 0, 0, 0, 0, 0], y: [0, 0, 0, -1, -1, 0, 0, 0], r: [0, 0, .01, .01, 0, 0, -.01, -.01], sy: [1, 1.01, 1.02, 1.02, 1.01, 1, 1, 1], sx: [1, 1, 1, 1, 1, 1, 1, 1]},
  sing: {x: [0, 0, 0, 0, 0, 1, -1, 0], y: [0, -1, -2, -2, -1, 0, 0, 0], r: [-.02, -.03, -.01, .02, .03, .01, -.01, 0], sy: [1, 1.015, 1.03, 1.03, 1.015, 1.04, 1.04, 1.01], sx: [1, 1, 1, 1, 1, 1, 1, 1]},
  stage: {x: [0, -5, 0, 7, 2, -4, 0, 3], y: [0, -5, -2, -7, -1, -4, 0, -3], r: [-.045, -.025, .035, .06, .015, -.04, 0, .025], sy: [.97, 1.02, 1, 1.03, .98, 1.02, .97, 1.01], sx: [1.02, 1, 1, .99, 1.01, 1, 1.02, 1]},
  dance: {x: [-18, -8, 6, 18, 12, 0, -10, -18], y: [0, -10, -16, -6, 0, -10, -16, -6], r: [-.085, -.045, 0, .085, .05, 0, -.045, -.085], sy: [.94, 1.04, 1.06, 1.02, .94, 1.04, 1.06, 1.02], sx: [1.04, .97, .86, .97, 1.04, .97, .86, .97]},
  fitness: {x: [0, 0, 0, 0, 0, 0, 0, 0], y: [0, 4, 8, 4, 0, -10, -16, -6], r: [0, 0, 0, 0, 0, 0, 0, 0], sy: [1, .96, .92, .96, 1, 1.03, 1.05, 1.02], sx: [1, 1.02, 1.04, 1.02, 1, .99, .98, .99]},
  writing: {x: [0, 0, 0, 0, 0, 0, 0, 0], y: [0, 1, 2, 1, 0, 1, 2, 1], r: [0, .015, .03, .015, 0, .015, .03, .015], sy: [1, 1, 1, 1, 1, 1, 1, 1], sx: [1, 1, 1, 1, 1, 1, 1, 1]},
  talk: {x: [0, 1, 2, 1, 0, -1, -2, -1], y: [0, -2, -3, -1, 0, -2, -3, -1], r: [0, -.03, -.05, -.02, 0, .03, .05, .02], sy: [1, 1.01, 1.02, 1.01, 1, 1.01, 1.02, 1.01], sx: [1, 1, 1, 1, 1, 1, 1, 1]},
  acting: {x: [0, -2, -4, -4, -2, 0, 2, 0], y: [0, -1, -2, -2, -1, 0, -1, 0], r: [0, -.04, -.07, -.07, -.04, 0, .03, 0], sy: [1, 1.01, 1.02, 1.02, 1.01, 1, 1, 1], sx: [1, 1, 1, 1, 1, 1, 1, 1]},
  style: {x: [0, 2, 4, 4, 2, 0, -2, 0], y: [0, 0, -1, -1, 0, 0, 0, 0], r: [0, .02, .03, .03, .02, 0, -.02, 0], sy: [1, 1, 1.01, 1.01, 1, 1, 1, 1], sx: [1, .97, .94, .94, .97, 1, 1, 1]},
  ad: {x: [0, 0, 3, 3, 0, 0, -3, -3], y: [0, -2, 0, 0, 0, -2, 0, 0], r: [0, 0, .04, .04, 0, 0, -.04, -.04], sy: [1, 1.01, 1, 1, 1, 1.01, 1, 1], sx: [1, 1, .97, .97, 1, 1, .97, .97]},
  award: {x: [0, 0, 0, 0, 0, 0, 0, 0], y: [0, -4, -8, -4, 0, -2, 0, 0], r: [0, -.02, 0, .02, 0, -.01, 0, .01], sy: [.97, 1.03, 1.04, 1.02, .98, 1.01, 1, 1], sx: [1.01, 1, 1, 1, 1.01, 1, 1, 1]},
  rest: {x: [0, 0, 0, 0, 0, 0, 0, 0], y: [0, 0, 0, 0, 0, 0, 0, 0], r: [0, 0, 0, 0, 0, 0, 0, 0], sy: [1, 1.008, 1.016, 1.022, 1.022, 1.016, 1.008, 1], sx: [1, 1, 1, 1, 1, 1, 1, 1]}
};
MOTION218.audition = MOTION218.stage;
MOTION218.contract = MOTION218.writing;

const OUTFIT218 = {stage: [190, 150, 95], film: [93, 103, 120], broadcast: [139, 110, 160], home: [152, 128, 119], formal: [65, 77, 99], studio: [89, 117, 139], practice: [92, 104, 116]};
const sized218 = new Map();

/* 목표 높이로 한 번 축소한 스프라이트(+의상 틴트) 캐시 */
function sizedSprite218(gender, index, height, outfit, tired = false) {
  tired = tired && tiredReady218;
  const key = gender + index + '|' + height + '|' + (outfit || '') + (tired ? '|t' : '');
  if (sized218.has(key)) return sized218.get(key);
  const source = skin200(gender, index, tired),
    width = Math.round(source.width * height / source.height),
    c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const q = c.getContext('2d', {willReadFrequently: true});
  q.imageSmoothingEnabled = false;
  q.drawImage(source, 0, 0, source.width, source.height, 0, 0, width, height);
  const tint = outfit && OUTFIT218[outfit];
  if (tint) {
    // 몸통 영역만, 흰색·검은색·채도 높은 장식·피부톤은 그대로 두고 약하게 섞는다.
    const x = Math.floor(width * .28), y = Math.floor(height * .625), w = Math.ceil(width * .44), h = Math.min(height - y, Math.ceil(height * .19));
    const im = q.getImageData(x, y, w, h), p = im.data, alpha = outfit === 'stage' ? .08 : .16;
    for (let j = 0; j < p.length; j += 4) {
      if (p[j + 3] < 210) continue;
      const r = p[j], g = p[j + 1], b = p[j + 2], lum = (r + g + b) / 3, sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (lum > 215 || lum < 40 || sat > 110 || (r > g * 1.16 && g > b * 1.1 && r > 140)) continue;
      for (let k = 0; k < 3; k++) p[j + k] = Math.round(p[j + k] * (1 - alpha) + (tint[k] * .65 + lum * .35) * alpha);
    }
    q.putImageData(im, x, y);
  }
  sized218.set(key, c);
  return c;
}

/* 캐릭터 본체: 머리는 1:1, 몸통만 세로 배율 적용. 장면 좌표(geo)를 캔버스에 기록한다. */
function paintArtBase200(canvas, frame) {
  if (!artReady200) return false;
  const d = canvas.dataset,
    mode = d.mode,
    q = canvas.getContext('2d');
  if (!q) return false;
  const desk = ['writing', 'contract'].includes(mode),
    rest = mode === 'rest',
    height = desk ? 208 : rest ? 204 : 202,
    sprite = sizedSprite218(d.gender, Number(d.index), height, d.outfit, d.tired === '1'),
    width = sprite.width,
    m = MOTION218[mode] || MOTION218.idle,
    step = frame % 8;
  const sx = m.sx[step], bob = m.y[step], tilt = m.r[step], sy = m.sy[step],
    room = Math.max(0, Math.floor((192 - width * sx) / 2) - 2),
    shift = Math.max(-room, Math.min(room, m.x[step]));
  const headH = Math.round(height * .48),
    bodyH = height - headH,
    bodyDrawH = Math.round(bodyH * sy),
    feetY = 214 + bob,
    cx = 96 + shift;
  q.clearRect(0, 0, 192, 224);
  q.imageSmoothingEnabled = false;
  q.save();
  q.fillStyle = '#241e3250';
  q.beginPath();
  q.ellipse(cx, 215, Math.max(20, width * .34 * (2 - sy)), 4, 0, 0, Math.PI * 2);
  q.fill();
  q.translate(cx, feetY);
  q.rotate(tilt);
  q.scale(sx, 1);
  // 하나의 스프라이트를 위·아래로 이어 그린다(1px 겹침으로 이음새 없음). 위치를 따로 움직이지 않는다.
  q.drawImage(sprite, 0, headH, width, bodyH, -width / 2, -bodyDrawH, width, bodyDrawH);
  q.drawImage(sprite, 0, 0, width, headH + 1, -width / 2, -bodyDrawH - headH, width, headH + 1);
  q.restore();
  const headTop = feetY - bodyDrawH - headH;
  canvas._geo218 = {cx, feetY, headTop, headH, bodyDrawH, width, height, step, headShift: headTop - (214 - height)};
  return true;
}

/* 활동별 소품 */
function paintArtOutfit216(canvas, frame) {
  const ok = paintArtBase200(canvas, frame);
  if (!ok) return ok;
  const g = canvas._geo218, q = canvas.getContext('2d'), mode = canvas.dataset.mode, step = g.step;
  const R = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(Math.round(x), Math.round(y), w, h); };
  const chestY = g.headTop + g.headH + g.bodyDrawH * .25, right = g.cx + g.width * .3, left = g.cx - g.width * .3;
  q.save();
  q.imageSmoothingEnabled = false;
  if (['stage', 'audition'].includes(mode)) {
    // 핸드 마이크
    q.save();
    q.translate(right - 4, chestY - 18);
    q.rotate(-.35);
    R(-3, -1, 6, 22, '#2a2636');
    R(-2, 0, 4, 20, '#7a6d8c');
    R(-5, -10, 10, 11, '#2a2636');
    R(-4, -9, 8, 9, '#4a4560');
    R(-3, -8, 6, 2, '#d8cbe4');
    R(-3, -4, 6, 1, '#d8cbe4');
    q.restore();
  }
  if (mode === 'sing') {
    // 헤드폰 + 팝 필터 달린 스탠드 마이크
    const hy = g.headTop + g.headH * .55;
    for (const s of [-1, 1]) { R(g.cx + s * g.width * .3 - 4, hy - 9, 8, 17, '#2b2938'); R(g.cx + s * g.width * .3 - 3, hy - 7, 6, 13, '#5c5674'); }
    R(g.cx - g.width * .3, g.headTop + 4, g.width * .6, 3, '#2b2938');
    const mx = g.cx + g.width * .42, my = hy + 6;
    R(mx, my + 10, 3, 214 - my - 10, '#3a3648');
    R(mx - 8, 212, 19, 3, '#3a3648');
    R(mx - 4, my - 2, 11, 13, '#2b2938');
    R(mx - 3, my - 1, 9, 11, '#6e6684');
    R(mx - 12, my - 4, 7, 16, '#d9d2e6');
    R(mx - 11, my - 3, 5, 14, '#a99fc0');
  }
  if (mode === 'acting') {
    R(right - 9, chestY - 6, 21, 27, '#8f7869');
    R(right - 8, chestY - 7, 19, 25, '#f4e4d3');
    for (let i = 0; i < 4; i++) R(right - 5, chestY - 2 + i * 5, 13 - (i % 2) * 4, 1, '#a68a86');
  }
  if (mode === 'talk') {
    const yy = chestY - [0, 3, 6, 3, 0, 3, 6, 3][step];
    R(right - 2, yy, 6, 15, '#2a2636');
    R(right - 1, yy + 1, 4, 13, '#8a7f9e');
    R(right - 4, yy - 7, 10, 9, '#2a2636');
    R(right - 3, yy - 6, 8, 7, '#e0758f');
  }
  if (mode === 'award') {
    const ty = chestY - 14 - [0, 4, 8, 4, 0, 2, 0, 0][step];
    R(right - 1, ty + 12, 6, 14, '#a77949');
    R(right - 6, ty + 25, 16, 4, '#7d5632');
    R(right - 8, ty - 2, 20, 4, '#eccb82');
    R(right - 7, ty + 2, 18, 9, '#d9b56e');
    R(right - 4, ty + 3, 3, 6, '#fff1c2');
    R(right - 11, ty, 4, 7, '#d9b56e');
    R(right + 11, ty, 4, 7, '#d9b56e');
  }
  if (mode === 'fitness') {
    const lift = [0, 3, 6, 3, 0, 8, 14, 8][step];
    for (const s of [-1, 1]) {
      const xx = g.cx + s * g.width * .3, yy = chestY + 6 - lift;
      R(xx - 8, yy, 16, 3, '#bdb1cb');
      R(xx - 11, yy - 4, 5, 11, '#2b2938');
      R(xx + 6, yy - 4, 5, 11, '#2b2938');
    }
  }
  if (mode === 'writing') {
    // 책상 위에서 건반을 누르는 손
    const hy = chestY + 26 + [0, 2, 4, 2, 0, 2, 4, 2][step];
    R(left + 4, hy, 10, 6, '#e9c9b3');
    R(right - 14, hy + 4 - [0, 2, 4, 2, 0, 2, 4, 2][step], 10, 6, '#e9c9b3');
  }
  if (mode === 'contract') {
    R(left - 4, chestY + 22, 26, 20, '#8f7869');
    R(left - 3, chestY + 21, 24, 18, '#f6eddf');
    for (let i = 0; i < 3; i++) R(left, chestY + 25 + i * 4, 16 - i * 3, 1, '#9c8b86');
    const px = left + 8 + [0, 3, 6, 9, 6, 3, 0, 3][step];
    R(px, chestY + 30, 2, 10, '#3a3648');
    R(px, chestY + 39, 2, 2, '#d9b56e');
  }
  if (mode === 'rest') {
    R(right - 6, chestY + 10, 13, 10, '#eee1c9');
    R(right - 5, chestY + 11, 11, 3, '#9b7b62');
    R(right + 7, chestY + 12, 3, 5, '#eee1c9');
  }
  q.restore();
  return ok;
}

/* 입원·치료: 휴식 모션 위에 지친 눈꺼풀과 입을 얹는다(머리 위치 변화에 맞춰 이동) */
function paintArt200(canvas, frame) {
  const d = canvas?.dataset;
  if (d?.mode !== 'medical') return paintArtOutfit216(canvas, frame);
  d.mode = 'rest';
  let ok = false;
  try {
    ok = paintArtOutfit216(canvas, frame);
  } finally {
    d.mode = 'medical';
  }
  if (!ok) return false;
  const q = canvas.getContext('2d');
  const x = 96, y = 66 + (canvas._geo218?.headShift || 0);
  q.save();
  q.imageSmoothingEnabled = false;
  q.fillStyle = '#b9c8d8';
  q.fillRect(x + 19, y + 5, 3, 5);
  q.fillRect(x + 18, y + 9, 2, 3);
  q.restore();
  return true;
}

/* 도트 아이콘 ('#'=주색, '+'=보조색) */
const ICON218 = {
  note: ['..##.', '..#.#', '..#..', '..#..', '###..', '###..', '.#...'],
  note2: ['.#####', '.#...#', '.#...#', '.#...#', '##..##', '##..##'],
  spark: ['..#..', '..#..', '##+##', '..#..', '..#..'],
  star: ['...#...', '...#...', '..+#+..', '###+###', '..+#+..', '...#...', '...#...'],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  z: ['####', '..#.', '.#..', '####'],
  drop: ['.#.', '###', '###', '.#.'],
  cloud: ['..###....', '.#####.#.', '#########', '.#######.'],
  puff: ['.##.', '####', '.##.'],
  clap: ['#.#', '...', '#.#']
};
function icon218(q, name, x, y, s, c, c2) {
  const rows = ICON218[name];
  s = Math.max(2, Math.round(s * 1.5));
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const ch = rows[j][i];
      if (ch === '.') continue;
      q.fillStyle = ch === '+' ? (c2 || c) : c;
      q.fillRect(Math.round(x + i * s), Math.round(y + j * s), s, s);
    }
}

/* 장면 전체 이펙트 캔버스(640×240). 캐릭터 캔버스 좌표를 장면 좌표로 바꿔 그린다. */
function paintFx218(fx, canvas, frame) {
  const q = fx.getContext('2d'), g = canvas._geo218;
  if (!q || !g) return;
  q.clearRect(0, 0, 640, 240);
  q.imageSmoothingEnabled = false;
  const d = canvas.dataset, mode = d.mode === 'medical' ? 'rest' : d.mode, mood = d.mood || '', step = frame % 8;
  const ox = parseFloat(canvas.style.left) / 100 * 640, oy = parseFloat(canvas.style.top) / 100 * 240, kx = .275 * 640 / 192, ky = .86 * 240 / 224;
  const X = v => ox + v * kx, Y = v => oy + v * ky;
  const hx = X(g.cx), hy = Y(g.headTop + g.headH * .45), top = Y(g.headTop), feet = Y(g.feetY), halfW = g.width * kx / 2;
  const A = (a, f) => { q.globalAlpha = a; f(); q.globalAlpha = 1; };
  if (['stage', 'audition'].includes(mode)) {
    // 리듬에 맞춰 밝아지는 스포트라이트와 바닥 반사광
    const pulse = [.16, .22, .26, .3, .22, .26, .18, .24][step];
    A(pulse, () => {
      q.fillStyle = '#fff1c4';
      q.beginPath();
      q.moveTo(hx - 10, 0);
      q.lineTo(hx + 10, 0);
      q.lineTo(hx + halfW + 18, feet);
      q.lineTo(hx - halfW - 18, feet);
      q.closePath();
      q.fill();
    });
    A(pulse + .15, () => { q.fillStyle = '#f6d98f'; q.beginPath(); q.ellipse(hx, feet + 2, halfW + 14, 5, 0, 0, Math.PI * 2); q.fill(); });
  }
  if (['sing', 'stage', 'audition', 'writing'].includes(mode)) {
    // 떠오르는 음표 두 개(엇갈린 박자)
    for (const [k, side, col, name] of [[0, 1, '#f3d58f', 'note'], [4, -1, '#c8b6f2', 'note2']]) {
      const t = (step + k) % 8;
      A(t < 6 ? 1 : .5, () => icon218(q, name, hx + side * (halfW + 6) - (side < 0 ? 12 : 0) + Math.sin(t) * 2, hy - t * 4, 2, col));
    }
    if (mode !== 'writing') for (let i = 0; i < 3; i++) if ((step + i) % 2 === 0) A(.6, () => { q.fillStyle = '#e8dcff'; q.fillRect(hx + halfW * .55 + i * 5, hy + 14 - i * 3, 2, 6 + i * 3); });
  }
  if (['dance', 'fitness'].includes(mode)) {
    // 땀방울, 착지 먼지, (댄스) 리듬 스파크
    const s = step % 4;
    icon218(q, 'drop', hx + (step < 4 ? 1 : -1) * (halfW * .7) - 3, top + 10 + s * 4, 2, '#9fd3ff');
    if ([0, 4].includes(step) || (mode === 'fitness' && step === 2)) for (const sd of [-1, 1]) A(.7, () => icon218(q, 'puff', hx + sd * (halfW * .55) - 4, feet - 5, 2, '#a89bb8'));
    if (mode === 'dance') for (const [k, c] of [[1, '#f6c453'], [3, '#9fe3d0'], [6, '#f28aa6']]) if (step === k || step === (k + 1) % 8) icon218(q, 'spark', hx + (k % 2 ? 1 : -1) * (halfW + 10) - 5, top + 20 + k * 6, 2, c, '#ffffff');
  }
  if (['talk', 'ad', 'style', 'award', 'acting'].includes(mode)) {
    // 카메라 플래시, 반짝임, 하트, 환호
    if (['ad', 'style'].includes(mode) && [2, 6].includes(step)) {
      A(.85, () => icon218(q, 'star', hx - halfW - 22, top + 6, 3, '#ffffff', '#fff3c4'));
      A(.12, () => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, 640, 240); });
    }
    if (mode === 'ad' || mode === 'style') {
      // 촬영 프레임
      const fx0 = hx - halfW - 8, fy0 = top - 4, fw = halfW * 2 + 16, fh = feet - top + 6, L = 12;
      q.fillStyle = '#efe6ff';
      for (const [x, y, w, h] of [[fx0, fy0, L, 2], [fx0, fy0, 2, L], [fx0 + fw - L, fy0, L, 2], [fx0 + fw - 2, fy0, 2, L], [fx0, fy0 + fh - 2, L, 2], [fx0, fy0 + fh - L, 2, L], [fx0 + fw - L, fy0 + fh - 2, L, 2], [fx0 + fw - 2, fy0 + fh - L, 2, L]]) q.fillRect(Math.round(x), Math.round(y), w, h);
      if (step % 2 === 0) { q.fillStyle = '#e0758f'; q.fillRect(Math.round(fx0 + 6), Math.round(fy0 + 6), 4, 4); }
    }
    if (mode === 'talk') for (const [k, sd] of [[0, 1], [3, -1], [6, 1]]) { const t = (step - k + 8) % 8; if (t < 4) A(1 - t * .2, () => icon218(q, 'heart', hx + sd * (halfW + 4) - (sd < 0 ? 14 : 0), hy - 6 - t * 5, 2, '#f28aa6')); }
    if (mode === 'award') {
      for (const [k, x0] of [[0, -1], [2, 1], [5, -1], [7, 1]]) if ((step + k) % 3 !== 2) icon218(q, 'spark', hx + x0 * (halfW + 6 + k * 2) - 5, top + 4 + k * 7, 2, '#f6c453', '#ffffff');
      for (let i = 0; i < 10; i++) { q.fillStyle = ['#f6c453', '#f28aa6', '#9fe3d0', '#c8b6f2'][i % 4]; q.fillRect(Math.round(hx - 120 + i * 26 + (step * 3 + i * 7) % 9), Math.round(((step * 9 + i * 23) % 70) + 4), 3, 4); }
    }
    if (mode === 'acting' && step % 4 === 1) icon218(q, 'spark', hx - halfW - 14, top + 14, 2, '#fff3c4');
  }
  if (mode === 'rest') {
    // 천천히 떠오르는 Zzz, 찻잔 김
    for (let i = 0; i < 3; i++) { const t = (step + i * 3) % 8; A(t < 6 ? .9 : .4, () => icon218(q, 'z', hx + halfW * .5 + i * 7 + t, top + 6 - t * 3 - i * 6, 2 + (i === 2 ? 1 : 0), '#d9cff2')); }
    for (let i = 0; i < 3; i++) { const t = (step + i * 2) % 8; A(.5, () => { q.fillStyle = '#f2ece4'; q.fillRect(Math.round(X(g.cx + g.width * .3) + Math.sin(t + i) * 2), Math.round(Y(g.headTop + g.headH + g.bodyDrawH * .25) + 2 - t * 3 - i * 4), 2, 4); }); }
  }
  if (mood === 'tired') {
    // 피로: 머리 옆 먹구름(+빗방울)과 관자놀이 식은땀
    const cx0 = hx + halfW * .55, cy0 = top + 6 + (step % 2);
    A(.9, () => icon218(q, 'cloud', cx0, cy0 - 4, 3, '#5d5a73'));
    if (step % 4 < 3) for (const k of [0, 1, 2]) icon218(q, 'drop', cx0 + 4 + k * 8, cy0 + 14 + ((step + k) % 3) * 4, 1, '#9fd3ff');
    icon218(q, 'drop', hx - halfW * .55, hy - 6 + (step % 4) * 2, 2, '#9fd3ff');
  } else if (mood === 'shine') {
    // 급성장·대성공: 황금빛 반짝임
    for (const [k, ax, ay] of [[0, -1, .1], [2, 1, .3], [4, -1, .6], [6, 1, .8]]) if ((step + k) % 4 !== 3) icon218(q, 'star', hx + ax * (halfW + 8) - 7, top + (feet - top) * ay - 7, 2, '#f6c453', '#fff3c4');
  }
}

/* 지친 표정 스프라이트 조건: 건강 25 이하, 스트레스 85 이상, 부상 직후(같은·다음 분기). 입원 장면은 항상 지친 표정. */
function tired218(c) {
  const st = c?.st || [];
  if ((st[4] ?? 100) <= 25 || (st[5] ?? 0) >= 85) return true;
  const hurt = c?.injury218, now = Number.isInteger(c?.age) ? c.age * 2 + (c.half || 0) : null;
  return Number.isInteger(hurt) && now != null && now - hurt >= 0 && now - hurt <= 1;
}

/* 장면의 컨디션 표시 값: tired(건강<35, 스트레스>75, 슬럼프) / shine(급성장, 대성공) */
function sceneMood218(c, success = false) {
  const st = c?.st || [];
  if ((st[4] ?? 100) < 35 || (st[5] ?? 0) > 75 || c?.growth128?.phase === 'slump') return 'tired';
  if (success || c?.growth128?.phase === 'surge') return 'shine';
  return '';
}

function pixelMount190(){
 for(const [canvas,timer] of timers200)if(!canvas.isConnected){clearInterval(timer);timers200.delete(canvas);}
 if(!artReady200)return;
 document.querySelectorAll('canvas[data-art-key]:not([data-ready])').forEach(canvas=>{
  canvas.dataset.ready='1';const d=canvas.dataset,seq=frame200[d.mode]||frame200.idle,a=pixelActions190[d.mode]||pixelActions190.idle;
  let i=0,last=-1;const paint=()=>{try{const f=seq[i%seq.length];if(f!==last){paintArt200(canvas,f);const fx=canvas.parentElement?.querySelector('canvas.fx218');if(fx)paintFx218(fx,canvas,f);last=f;}return true;}catch(e){console.error('Artwork rendering',e);return false;}};
  if(!paint()||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  const timer=setInterval(()=>{if(!canvas.isConnected){clearInterval(timer);timers200.delete(canvas);return;}if(!document.hidden){i++;if(!paint()){clearInterval(timer);timers200.delete(canvas);}}},Math.max(130,a.ms));
  timers200.set(canvas,timer);
 });
}
art200.onload=()=>{artReady200=true;pixelMount190();};
art200.onerror=()=>{console.error('Character artwork failed to load');};
art200.src='./assets/rtg-chibi-sprites-v1213.png';
artTired218.onload=()=>{tiredReady218=true;document.querySelectorAll('canvas[data-tired="1"][data-ready]').forEach(c=>{try{paintArt200(c,0);}catch(e){}});};
artTired218.onerror=()=>{console.error('Tired artwork failed to load');};
artTired218.src='./assets/rtg-chibi-sprites-tired-v1218.png';
sdScene182=pixelScene190;
const pixelObserver190=new MutationObserver(pixelMount190);
pixelObserver190.observe(document.getElementById('app'),{childList:true,subtree:true});
