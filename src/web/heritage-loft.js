'use strict';
// The mezzanine links the stairheads around an open gallery. Alternating
// light wells and dark joinery lead to a wall of collection drawers.
const HeritageLoft=(()=>{
 const ink=0x241f21,walnut=0x804422,brass=0xc29a5c,bright=0xffd693;
 function record(r,x,z,y,a,w,items){
  const {hit,add,sign,plate}=NaturalCollections.joinery(r,x,y,z,a);
  hit(0,0,w,3.09,1.092);r.shade(x,y,z,w+.219,1.281,.697,.53,-a);
  add('wood',0,1.53,0,w,3.063,1.06,ink);
  for(let i=0;i<items.length;i++){
   const [key,label,sub]=items[i],span=w/items.length,U=span*(i-(items.length-1)/2);
   add('lamp',U,.071,.537,span-.24,.055,.053,bright);
   add('wood',U,1.498,.554,span-.354,2.744,.167,walnut);
   add('stone',U,1.827,.647,span-.44,1.935,.076,ink);
   plate(key,U,1.769,.691,span-.551,1.548);
   add('lamp',U,2.652,.724,span-.498,.038,.122,bright);
   add('glass',U,1.748,.834,span-.433,1.914,.025,0xe9dacf);
   add('stone',U,.912,.765,span-.444,.07,.254,brass);
   sign(label,sub,U,.523,.652,span-.495,.53,'#312825','#f6dfb8')
  }
 }
 function drawers(r,x,H,z,a){
  const {add,hit,sign}=NaturalCollections.joinery(r,x,H,z,a);
  hit(0,0,6.631,2.938,1.387);
  r.shade(x,H,z,6.917,1.725,.74,.563,-a);
  add('wood',0,1.411,0,6.641,2.794,.995,0x3f2820);
  add('wood',0,2.912,0,6.813,.226,1.245,0x6e4734);
  add('lamp',0,2.788,.57,6.361,.048,.068,bright);
  for(let u of [-3.239,-1.091,1.091,3.239])add('wood',u,1.193,.542,.094,2.246,.102,0xaa6b32);
  for(let j=0;j<8;j++)for(let k=0;k<6;k++){
   const U=1.078*(k-2.5),Y=.284+.247*j;
   if(j===2&&k===2)continue;
   add('wood',U,Y,.491,.987,.223,.164,[0xac602f,0xb97641,0x98562a][(7*k+11*j)%3]);
   add('stone',U,Y+.02,.581,.304,.111,.025,brass);
   add('stone',U,Y+.032,.597,.243,.063,.012,0xf0e7d0);
   add('stone',U,Y-.047,.622,.231,.037,.052,0xb08d4d)
  }
  sign('RESEARCH    COLLECTIONS','自然史档案    /    04     ·     取阅标本',0,2.478,.589,5.843,.546,'#36261f');
  r.archive={x,z,H,a,open:false,amount:0}
 }
 function build(r,H){
  const {seat,stand,vitrine}=NaturalCollections;
  drawers(r,-16.411,H,4.155,PI/2);
  record(r,-16.345,-5.48,H,PI/2,10.671,[['old','01    /    标本','COLLECTIONS'],['shell','02    /    西格拉普','SIGLAP'],['coast','03    /    海岸','COAST']]);
  record(r,-11.648,13.196,H,PI,9.261,[['history','01    /    博物馆','NATURAL HISTORY'],['old','02    /    档案','ARCHIVE']]);
  r.sign('HERITAGE   GALLERY','1M     /     自然史展廊',-16.902,H+1.737,10.25,4.746,1.332,PI/2,'#482a1e');
  stand(r,-11.669,H,-3.782,3.672,3.717,.382,0x574132);
  r.sign('LEATHERBACK TURTLE','棱皮龟    /    SIGLAP    ·    1883',-11.668,H+.215,-1.911,2.761,.316,0,'#31211a');
  for(let u of [-1,1]){
   r.round(-11.659+u*.469,H+.814,-3.826,.021,.863,brass);
   r.round(-11.659+u*.469,H+.417,-3.826,.108,.073,ink)
  }
  for(let x of [-5.43,3.477,12.491,21.41])for(let z of [-13.544,-9.061]){
   r.wood(x,H+1.81,z,.218,3.62,.25,0x805334);
   r.lamp(x,H+1.739,z+(z<-12?.131:-.131),.065,3.141,.031,0xffdc9d)
  }
  vitrine(r,5.172,H,-13.718,0,['history','old','shells','shell','wings','fronds','birds'],3.462,true);
  r.sign('NATURAL   HISTORY     /     SINGAPORE','1M    ·    从标本到馆藏',6.289,H+1.677,-8.771,9.713,1.199,PI,'#51311f');
  vitrine(r,10.94,H,13.706,PI,['jurassic','fossil','old','history','forest'],3.323,true);
  r.sign('1M     /     DINOSAUR   OVERLOOK','俯瞰恐龙展厅',-.717,H+1.594,13.792,5.612,.996,PI,'#583a27');
  seat(r,6.244,H,10.301,PI,4.22);seat(r,15.941,H,10.301,PI,4.157);
  record(r,25.072,1.273,H,-PI/2,9.724,[['east','01     /     红树林','TIDAL FOREST'],['birds','02     /     飞羽','ORNITHOLOGY'],['wings','03     /     鳞翅','LEPIDOPTERA']]);
  r.sign('SINGAPORE    /    NATURAL    HISTORY','热带雨林与海岸    ·    HABITATS',25.633,H+1.716,1.275,7.78,1.428,PI/2,'#593f2c');
  vitrine(r,32.228,H,-6.392,-PI/2,['reef','pec','coast'],3.47,true);
  vitrine(r,25.31,H,-13.748,0,['shells','fronds','plants'],3.181,true);
  r.sign('1M    /    HERITAGE GALLERY    →','沿扶手走，经过恐龙展厅到自然史展廊',25.119,H+1.863,13.764,7.212,1.119,PI,'#593b29');
  for(let z of [-10.912,-7.052,-3.192,.66,4.531,8.393])for(let x of [-14.632,-9.771]){
   r.part('lens',x,H+3.134,z,.14,.049,.14,0xffcd79);
   r.part('round',x,H+3.318,z,.194,.342,.194,ink)
  }
 }
 return {build}
})();
