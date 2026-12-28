'use strict';
// Building 171399649. The entrance design and division of functions between
// floors follow the SEU logistics page. This is an original playable interior.
// The game uses the surveyed street orientation, local +Z toward the south.
function meiyuan(s){
 const r=new MeiHall(s);
 // Permanently visible outer shell. The interior is culled separately.
 const warm=0xe6e3d8,stone=0xded7c3,trim=0x52616a,bronze=0x90654e,brick=0xae6f54;
 const old=recording;recording=null;
 const lid=(x,z,w,d)=>{
  s.box(x,8.279,z,w,.287,d,0xbcbcb2);
  r.hit(x,8.135,z,w,.287,d)
 };
 const front=24.16,half=35.56;
 // Separate banks on the flat roof. Leave two clear exhaust runs, the
 // equipment alley and the glazed south entrance unobstructed.
 for(const [x,z,y,w,d] of [
  [-26.354,1.222,8.778,15.193,19.419],[10.811,1.022,8.778,13.987,19.548],
  [24.452,6.47,8.778,11.743,8.252],[-2.674,11.846,8.751,18.862,3.196],
  [-23.749,20.739,9.071,18.871,4.637],[23.951,19.137,9.071,19.611,7.75],
  [9.469,-20.186,8.754,36.117,3.823]
 ]){
  for(const q of [-1,1])s.box(x+q*w*.36,y-.194,z,.136,.385,d-.026,0x687075);
  solarRoof(s,x,z,y,w,d,Math.ceil(w/1.648),Math.ceil(d/2.858));
  r.hit(x,y-.09,z,w+.487,.258,d+.448)
 }
 for(const x of [-14.28,-9.518,-4.122]){
  s.box(x,8.893,-2.633,1.553,.931,9.396,0xadaaa2);
  s.box(x,9.391,-2.633,1.622,.135,9.478,0xd5d4d0);
  r.hit(x,8.919,-2.633,1.626,1.067,9.49)
 }
 lid(0,-5.024,71.38,38.43);
 for(const i of [-1,1]){
  lid(i*23.955,19.232,23.47,10.123);
  s.box(i*23.955,8.548,19.19,23.76,.425,10.296,0xadafa9);
  s.box(i*half,8.73,.17,.35,.63,48.85,warm);
  s.box(i*23.91,8.716,front,23.96,.67,.51,stone);
  s.box(i*22.1,8.56,-13.324,13.243,.63,5.241,0x858a85);
  s.box(i*22.1,8.91,-13.324,13.42,.18,5.43,warm);
  for(let j=-3;j<=3;j++){
   s.box(i*22.1+1.42*j,9.6,-13.324,1.27,1.33,3.85,0xa5a69e);
   for(const a of [-1,1]){
    s.post(i*22.1+1.42*j,10.28,-13.324+a*.96,.544,.067,0x414d53);
    s.post(i*22.1+1.42*j,10.32,-13.324+a*.96,.164,.07,0x868787)
   }
  }
 }
 s.box(0,8.61,-24.19,71.52,.624,.53,stone);
 s.box(0,.02,-.28,71.31,.29,47.92,0x958a7f);
 s.box(0,4.079,-23.49,71.14,8.12,1.38,brick);
 s.box(-36.79,3.66,2.83,2.59,8.39,31.98,brick);
 s.box(-36.79,8.04,2.83,2.7,.44,32.18,stone);
 s.box(.84,3.78,-20.42,75.24,8.52,7.4,brick);
 s.box(.84,8.193,-20.42,75.61,.29,7.67,stone);
 s.box(0,-.563,0,71.23,1.338,48.38,0x9f9689);
 // The bay furthest to the east opens on the path from the drop-off point.
 const wall=(x,z,w,h,y,depth,id,color)=>{
  const a=id===0?w:depth,d=id===0?depth:w;
  s.box(x,y+h/2,z,a,h,d,color)
 };
 function wing(x,z,dir,n,span,deep=false){
  const id=dir!==0,dx=id?0:1,dz=id?1:0;
  const bar=(u,y,h,w,t,color,out=0)=>wall(x+dx*u+dir*out,z+dz*u+dx*out,w,h,y,t,id,color);
  r.hit(x,-.02,z,id?.5:span,8.275,id?span:.5);
  for(const base of [.18,4.38]){
   bar(0,base-.146,.94,span,.416,brick);
   bar(0,base+3.226,.781,span,.48,brick);
   bar(0,base+3.513,.392,span+.21,.73,warm,.057);
   bar(0,base+.758,.128,span,.585,stone,.043);
   bar(0,base+2.585,.072,span,.209,trim,.035);
   if(deep)bar(0,base+1.928,2.458,span,.222,0x45606b);
   else r.part('glass',x,base+2,z,id?.036:span,2.48,id?span:.036,0x809cac);
   for(let j=0;j<=n;j++){
    const u=span*(j/n-.5),v=j%4===0||j===n;
    bar(u,base+.78,2.446,v?.42:.097,v?.456:.131,v?stone:trim,.084);
    if(v)bar(u,base-.18,4.19,.487,.265,warm,.303)
   }
  }
 }
 wing(-23.97,front,0,14,23.47);
 wing(23.97,front,0,14,23.47);
 wing(-half,0,-1,26,47.98,true);
 wing(half,-6.883,1,18,34.53);
 wing(half,20.546,1,4,7.29);
 s.box(half,6.297,13.653,.47,4.22,6.623,brick);
 s.box(half+.175,6.285,13.653,.27,2.32,5.961,0x5b757a);
 for(let j=-3;j<=3;j++)s.box(half+.29,6.285,13.653+.923*j,.128,2.41,.093,trim);
 s.box(half,8.104,13.653,.726,.39,6.85,warm);
 r.hit(half,4.18,13.653,.56,4.46,6.69);
 r.hit(0,-.28,-19.377,71.2,8.91,9.63);
 for(const i of [-1,1])s.box(i*12.269,4.276,19.17,.778,8.71,10.47,stone);
 for(const z of [14.18,17.575,20.97,24.365]){
  s.box(0,8.291,z,25.41,.902,.48,warm);
  for(const x of [-12,-6,0,6,12])s.box(x,8.716,z,.151,.135,.157,trim)
 }
 for(let j=-4;j<=4;j++){
  const x=j*3.025;
  s.box(x,8.297,19.27,.399,.904,10.53,warm);
  s.box(x,8.73,19.27,.086,.184,10.56,trim);
  if(j!==4)s.box(x+1.51,8.668,19.27,.056,.109,10.47,trim)
 }
 for(const x of [-11.89,-6.535,6.535,11.89]){
  s.box(x,4.24,24.138,.624,8.44,.58,warm);
  s.box(x,.407,24.138,.687,.663,.668,0xa19a8d);
  r.hit(x,.08,24.138,.624,8.41,.58)
 }
 // Sloping roof lights and their dark mullions, visible under the
 // deep canopy. Share one row of horizontal glass for the thin infills.
 r.part('glass',0,8.529,19.23,24.299,.046,10.19,0xaec4d4);
 for(let i=0;i<8;i++)for(let j=0;j<3;j++){
  const x=(i-3.5)*3.025,z=14.18+(j+.5)*3.395;
  for(const side of [-1,1]){
   s.box(x+side*.604,9.624,z,.055,.069,1.414,trim);
   s.box(x,9.624,z+side*.706,1.251,.069,.05,trim);
   for(const q of [-1,1])brace(s,[x+side*1.461,8.727,z+q*1.637],[x+side*.604,9.624,z+q*.706],.039,trim,4)
  }
 }
 r.hit(0,8.399,19.24,24.4,.19,10.16);
 for(const x of [-11.96,11.96])r.hit(x,.07,19.33,.93,8.448,10.6);
 // Backlit vertical fins behind the four characters.
 s.box(0,4.39,16.21,23.96,1.248,.457,0x9e9d99);
 for(let k=-86;k<=86;k++)s.box(k*.137,4.39,16.496,.068,1.245,.236,warm);
 s.sign('梅 园 食 堂',0,4.39,16.708,6.41,1.419,'#fffef6');
 s.box(35.77,4.06,13.66,.31,.24,8.49,stone);
 s.box(37.246,3.83,13.67,3.78,.184,8.45,warm);
 for(const z of [9.617,17.67])s.box(38.979,1.53,z,.154,4.622,.157,bronze);
 recording=old;
 r.interior();
}
class MeiHall extends RoomKit{
 constructor(s){
  super(s,'梅园食堂',100);Venues.canteen=this;
  this.floors=[.18,4.38];this.staticMeals=[];this.tables=[];this.crowd=[];
  this.contains=p=>Math.abs(p.x)<35.62&&p.z>=-14.64&&p.z<24.32&&p.y>-.15&&p.y<8.318;
  this.stepY=z=>.18+clamp(Math.ceil((10.7-z)/.425),0,24)*.175
 }
 surface(key){
  const leaf=key==='leaf';
  const m=super.surface(key);
  if(!['glass','lamp'].includes(key))m.customProgramCacheKey=()=>'meiyuan-food-v1-'+key;
  if(leaf)m.side=T.DoubleSide;
  return m
 }
 illuminate(key){
  const light=super.illuminate(key).replace('roomPos.x/51.2','roomPos.x/80.0').replace('step(4.52','step(4.24').replace('mix(.18,4.7','mix(.18,4.38');
  return light+[
   'float wall=1.-smoothstep(.4,8.,min(abs(roomPos.z-23.7),abs(abs(roomPos.x)-35.)));',
   'float atrium=smoothstep(13.,17.,roomPos.z)*(1.-smoothstep(10.,13.,abs(roomPos.x)));',
   'float roof=step(13.88,roomPos.z)*(1.-smoothstep(10.9,12.2,abs(roomPos.x)));',
   'vec2 frame=abs(fract((roomPos.xz+vec2(1.4,-.77)*roomPos.y+vec2(0.,-14.18))/vec2(3.03,3.39)+.5)-.5);',
   'float grid=smoothstep(.022,.11,min(frame.x,frame.y));',
   'outgoingLight*=.905+(.13*wall+.38*atrium*grid)*(1.-insideNight);',
   'outgoingLight+=skyWarm*(.06*wall+.24*atrium*grid)*(1.-insideNight)*diffuseColor.rgb*occlusion;'
  ].join('\n')
 }
 beforeRemove(){Mealtime.reset();MealProps.reset()}
 update(dt,p,inside){
  Mealtime.frame(dt,p,inside)
 }
}

Object.assign(MeiHall.prototype,{
 interior(){
  this.shades.forEach(c=>c.setTransform(6.4,0,0,10,256,512));
  const iron=0x304651,cream=0xf5efe2,white=0xf6f6f0,amber=0xb8733e;
  const deck=(x,y,z,w,d)=>{
   this.part('floor',x,y-.1,z,w,.2,d,y>1?0xc9bca4:0xc6c4b8);
   this.hit(x,y-.21,z,w,.21,d,true);
   if(y>1)this.hit(x,y-.191,z,w,.121,d)
  };
  deck(0,.18,4.638,71.16,39.945);
  // Narrow terraced aprons bridge the small change in terrain height.
  for(let j=1;j<=4;j++){
   deck(35.323+.452*j,.18-j*.135,13.69,.609,7.954);
   deck(0,.18-.067*j,24.361+.392*j,23.4,.45)
  }
  const l=-8.21,b=-4.61;
  deck(0,4.38,-7.899,71.16,15.68);
  deck(0,4.38,12.337,71.16,6.806);
  deck((-35.58+l)/2,4.38,4.438,35.58+l,9.01);
  deck((35.58+b)/2,4.38,4.438,35.58-b,9.01);
  for(const i of [-1,1])deck(i*23.839,4.38,19.94,23.48,8.4);
  // Skylit entrance with two transparent sliding leaves and a canopy.
  this.door(0,.18,16.14,5.41,2.811,1,'梅 园 食 堂','MEIYUAN    /    1F');
  this.sideDoor(35.38,.18,13.659,3.902,2.72,1,'梅园食堂　·　东门','EAST    /    1F');
  this.box(0,3.796,15.54,23.75,.28,1.574,iron);
  this.lamp(0,3.731,16.349,22.731,.08,.07);
  for(const i of [-1,1]){
   this.hit(i*8.309,.1,16.12,7.411,3.81,.24);
   this.part('glass',i*8.309,1.924,16.12,7.411,3.648,.049,0xb2d3cd);
   this.box(i*8.24,.275,16.16,7.549,.191,.14,iron);
   this.box(i*8.17,2.895,16.16,7.331,.093,.112,iron);
   for(let k=0;k<=4;k++)this.box(i*(4.546+k*1.817),1.951,16.166,.083,3.699,.103,iron);
   // Timber rails with curved supports below the winter garden windows.
   this.wood(i*8.23,.977,17.25,3.96,.082,.729,0xc39b78);
   for(const v of [-1,1]){
    for(const z of [16.971,17.529])this.box(i*8.23+v*1.74,.575,z,.062,.79,.064,iron);
    this.box(i*8.23+v*1.74,.262,17.25,.062,.089,.609,iron)
   }
   this.shade(i*8.23,.18,17.25,3.97,.752);
   this.hit(i*8.23,.18,17.25,3.96,.832,.729);
   this.plant(i*5.593,.18,17.47,1.335);
   this.plant(i*10.938,.18,22.625,1.64)
  }
  this.hit(0,4.19,15.69,24.63,4.167,.279);
  this.part('glass',0,6.363,15.699,24.38,3.991,.046,0x7f9da7);
  for(let j=-7;j<=7;j++)this.box(j*1.57,6.47,15.67,.073,4.166,.117,iron);
  for(const y of [5.28,7.65])this.box(0,y,15.67,23.969,.087,.118,iron);
  for(let j=-4;j<=4;j++){
   const x=j*7.78;
   for(const z of [-6.024,1.622,9.675,16.746]){
    if(!j||Math.abs(j)===1&&z>0||j===4&&z===16.746)continue;
    this.box(x,4.185,z,.606,7.996,.604,cream);
    this.hit(x,.18,z,.606,7.996,.604);
    for(const y of this.floors){
     this.shade(x,y,z,.593,.614);
     this.wood(x,y+.549,z,.633,1.097,.631);
     this.box(x,y+1.11,z,.659,.036,.68,0x917556);
     for(const i of [-1,1])this.lamp(x+i*.318,y+2.469,z,.031,1.551,.159)
    }
   }
  }
  for(let j=-4;j<=4;j++){
   const x=j*8;
   for(const y of this.floors){
    for(let z=-12;z<24;z+=6){
     if(y>3&&z>14&&Math.abs(x)<12||x===-8&&z>=0&&z<=9&&y<1)continue;
     this.box(x,y+3.514,z,4.827,.139,.515,white);
     this.lamp(x,y+3.449,z,4.63,.069,.417)
    }
    for(let k=-2;k<=4;k++){
     let z=k*5;
     if(Math.abs(x)<12.2&&z>=15||x===-8&&z>=0&&z<=9&&y<1)continue;
     this.box(x,y+3.798,z,8.1,.33,.274,cream)
    }
   }
  }
  this.stair();
  for(const [j,y] of this.floors.entries()){
   this.counter(j,y);
   this.dining(j,y);
   this.guests(j,y)
  }
  this.finish();
  this.foliage()
 },
 foliage(){
  const obj=this.root.children.find(o=>o.name==='室内 · leaf');
  if(!obj)return;
  const g=new T.PlaneGeometry(1,1,4,9),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i)+.5;
   const w=Math.pow(Math.max(0,Math.sin(PI*v)),.799)*(.72+.44*v);
   p.setXYZ(i,u*w,2.138*Math.abs(u)-1.26*Math.sin(v*PI)+2.14*(v-.5),v-.5)
  }
  g.computeVertexNormals();obj.geometry.dispose();obj.geometry=g;
  obj.computeBoundingSphere()
 },
 plant(x,y,z,t){
  this.box(x,y+.251,z,.62,.502,.62,0x273e3f);
  this.box(x,y+.514,z,.56,.033,.56,0x473a2a);
  this.round(x,y+.43+t*.31,z,.036,t*.754,0x625635);
  this.shade(x,y,z,.674,.675);this.hit(x,y,z,.672,.686,.662);
  for(let i=0;i<37;i++){
   const a=i*2.3999,f=(i+1)/38,r=t*(.18+.15*(1-f));
   const X=x+r*Math.cos(a),Z=z+r*Math.sin(a),Y=y+.33+t*(.16+f*.83);
   if(i%2)this.beam([x,Y-.205,z],[X,Y,Z],.022,0x60602f);
   this.part('leaf',X,Y,Z,r*.496,.034,r*1.424,[0x436635,0x72953f,0x7faf57,0x436e35,0x9bb765][i%5],PI/2-a,-.86+.91*f,.163*Math.sin(a))
  }
 },
 stair(){
  const x=-6.41,rail=0x775036,edge=0x3c5055;
  for(let j=0;j<24;j++){
   const z=10.7-(j+.5)*.425,y=.18+.175*(j+1);
   this.part('floor',x,y-.115,z,3.55,.23,.427,0xbababb);
   this.box(x,y-.028,z+.219,3.56,.054,.02,edge)
  }
  this.hit(x,-.05,5.36,3.56,4.45,10.99,(u,v)=>this.site.base+this.stepY(Venues.local(this.site,{x:u,z:v,y:0}).z));
  this.shade(x,.18,5.36,3.5,10.536);
  const pane=(x,z,x2,z2,y,y2)=>{
   const span=Math.hypot(x2-x,z2-z),n=Math.ceil(span/1.49);
   for(let j=0;j<=n;j++){
    const q=j/n,u=lerp(x,x2,q),v=lerp(z,z2,q),h=lerp(y,y2,q);
    this.round(u,h+.515,v,.032,1.089,edge)
   }
   for(const [h,size] of [[.175,.041],[.631,.035],[1.046,.083]])this.beam([x,y+h,z],[x2,y2+h,z2],size,size>.07?rail:edge)
  };
  for(const i of [-1,1]){
   const X=x+1.755*i;
   pane(X,10.638,X,.483,.309,4.394);
   for(let k=0;k<6;k++)this.hit(X,.15,9.85-1.695*k,.142,2.1+.7*k,1.819);
   pane(X,.51,X,8.96,4.38,4.38);
   this.hit(X,4.38,4.694,.117,1.094,8.54);
   this.part('glass',X,4.968,4.685,.041,.91,8.551,0x84b4c2)
  }
  pane(x-1.76,8.971,x+1.76,8.971,4.38,4.38);
  this.hit(x,4.38,8.971,3.58,1.053,.162);
  this.wood(x,4.341,9.149,3.66,.526,.196,0x885142);
  this.label('↑  二楼　·　自选餐厅',x,4.339,9.268,3.29,.471,0,'#ffc','#633528');
  this.box(x,2.887,11.071,2.904,.476,.097,0x19423a);
  this.label('↑　2F　自选餐厅',x,2.887,11.133,2.756,.42,0,'#fff3d7');
  for(const i of [-1,1])this.box(x+1.342*i,3.596,11.071,.029,1.095,.042,edge)
 },

 counter(j,y){
  const steel=0xb4bebe,iron=0x31474a,cream=0xece8d9,copper=0xad673d;
  const booths=j?
   [['谷 物',0x496867],['蒸 菜',0xa23e23],['瓦 罐 汤',0x72572c],['自 选 快 餐',0x15614f],['鲜 奶 吧',0x406e7d],['点 心',0xa56432],['热 饮',0x553c2f]]:
   [['粥 铺',0x625442],['铁 板',0x553631],['面 馆',0x3c624d],['百 变 厨 房',0x9d3822],['砂 锅',0xaf6c39],['小 火 锅',0x7e342b],['饮 品',0x246674]];
  this.box(0,y+1.997,-14.48,71.1,4.063,.364,cream);
  this.box(0,y+.584,-13.757,69.6,1.097,1.292,0x7b8b87);
  this.box(0,y+1.142,-13.685,69.71,.086,1.542,0xced5d4);
  // Metal cabinets and kitchen tile runs behind the chefs.
  for(let k=0;k<104;k++)this.box(-34.5+k*.667,y+1.989,-14.288,.011,1.634,.019,0xb5bbaf);
  for(let k=0;k<5;k++)this.box(0,y+1.27+k*.281,-14.279,69.226,.013,.019,0xb8bcbb);
  for(let k=-22;k<=22;k++){
   this.box(k*1.537,y+.636,-13.075,1.504,.915,.121,k%2?0xa3b0b0:0x99a6a6);
   this.box(k*1.537,y+.977,-12.988,.606,.048,.069,0x43555a)
  }
  this.box(0,y+2.968,-14.08,68.1,.69,.62,steel);
  this.lamp(0,y+2.539,-13.817,66.81,.085,.169);
  this.hit(0,y,-11.934,71.22,3.764,5.071);
  this.box(0,y+.507,-10.028,69.98,1.011,1.003,j?0x405855:0x854b3d);
  this.box(0,y+.11,-9.518,70.3,.193,.105,iron);
  this.wood(0,y+.587,-9.476,69.94,.64,.174,0xb98b5a);
  this.box(0,y+.973,-9.862,70,.106,1.321,0xdecdaf);
  this.box(0,y+.889,-9.303,70,.066,.284,iron);
  this.box(0,y+2.75,-9.836,71.111,1.238,1.486,0x393833);
  for(let v=0;v<166;v++)this.box(-34.74+v*.422,y+.558,-9.388,.026,.689,.018,0xa57550);
  this.shade(0,y,-10.102,70,1.75,.88,.77);
  for(let i=-3;i<=3;i++){
   const x=i*9.91,[title,col]=booths[i+3];
   const id='0'+(i+4);
   this.box(x,y+2.694,-9.081,9.86,1.01,.133,col);
   this.lamp(x,y+2.121,-9.487,9.15,.087,.719,0xffedb5);
   this.label(title,x,y+2.648,-8.996,5.63,.917,0,'#fff0ce',null,j?'02    /    DAILY KITCHEN':'01    /    MEIYUAN');
   this.label(id,x-3.977,y+2.663,-8.988,1.411,.87,0,'#ffe4bf');
   this.box(x-4.89,y+1.821,-9.972,.242,3.54,1.671,cream);
   this.wood(x-4.862,y+1.583,-9.035,.353,3.268,.165,copper);
   const service=i===0||j&&i===1;
   if(service){
    for(const t of [-1,1])this.part('glass',x+t*2.91,y+1.457,-9.737,3.582,.654,.028,0xadb9b3)
   }else this.part('glass',x,y+1.457,-9.737,9.41,.654,.028,0xadb9b3);
   for(let k=-4;k<=4;k++){
    const a=x+k*.945;
    if(!service||Math.abs(k)>=1)this.box(a,y+1.444,-9.737,.029,.714,.042,steel);
    if(!service||Math.abs(k)>=2)this.box(a,y+1.761,-9.75,.941,.043,.108,iron);
    this.box(a,y+1.016,-10.128,.739,.112,.495,steel);
    const dish=[0xbf5224,0xffd462,0x4d872b,0x692c18,0xf2e2a6][(k+11+i+j)%5];
    this.box(a,y+1.086,-10.128,.692,.058,.439,dish);
    for(let l=0;l<5;l++)
     this.box(a+(this.rand()-.5)*.565,y+1.128,-10.122+(this.rand()-.5)*.346,.079,.05,.093,l===4?0x89b44c:dish,l+.3*k);
    if(k===-3||k===2){
     this.box(a,y+1.561,-13.597,.683,.789,.655,0x51605e);
     this.box(a,y+1.646,-13.261,.578,.442,.018,0x233232);
     this.lamp(a+.244,y+1.323,-13.239,.027,.023,.018,0x86ee82);
     this.round(a,y+1.981,-13.6,.173,.09,0x728578)
    }else if(k%2===0){
     for(let f=0;f<7;f++)this.round(a,y+1.216+f*.042,-13.453,.19,.061,f%2?0xd2cec4:0xf9f4dc)
    }else{
     this.round(a,y+1.423,-13.477,.237,.472,0x868f92);
     this.round(a,y+1.676,-13.477,.258,.063,0xb0c2bf);
     this.box(a,y+1.726,-13.477,.189,.076,.049,0x284149)
    }
    if(k===0)this.label(j?'自选餐厅':'梅园食堂',a,y+2.054,-14.244,1.807,.529,0,'#e2dfd1','#22473e','MEIYUAN KITCHEN')
   }
   this.box(x+2.412,y+1.249,-9.388,.09,.448,.096,iron);
   this.box(x+2.412,y+1.449,-9.338,.431,.299,.106,iron);
   this.lamp(x+2.412,y+1.452,-9.273,.381,.252,.031,0x62e5c2);
   if(i===0||j&&i===1){
    this.part('metal',x+.918,y+1.034,-9.445,.506,.032,.4,0xc1d2cc);
    for(let k=0;k<6;k++)this.box(x+.918,y+1.062+k*.019,-9.445,.466,.021,.344,k%2?0x8e4724:0xb67739);
    this.label('X　取 餐',x+.196,y+.539,-9.32,1.411,.434,0,'#fffae9','#164d4a');
    this.action(x,y,-9.179,3.53,j?(i?'鲜奶吧 · 取餐':'自选快餐 · 取餐'):'百变厨房 · 点餐',()=>Mealtime.order(j&&i?2:j),-.16,1.16)
   }
  }
  // A short chain of pendant shades over the pickup area.
  for(let i=-11;i<=11;i++){
   const x=i*2.989;
   this.round(x,y+3.351,-5.446,.014,1.086,iron);
   this.round(x,y+2.833,-5.446,.191,.202,copper);
   this.round(x,y+2.743,-5.446,.283,.095,iron);
   this.lamp(x,y+2.689,-5.446,.284,.043,.296)
  }
  this.returns(j,y);
  const logo=this.label(j?'二楼  /  自选餐厅':'一楼  /  风味餐厅',.155,y+2.696,j?11.532:13.52,4.19,.682,PI,'#ffecd5','#214943','MEIYUAN  ·  DINING');
  logo.userData.inside=true;
  for(const i of [-1,1]){
   this.box(.155+i*1.88,y+3.419,j?11.532:13.52,.033,.828,.032,iron)
  }
 },
 returns(j,y){
  const x=5.2,z=j?9.77:11.29,ink=0x2a504e;
  this.box(x,y+.518,z,3.498,1.035,1.63,0xb4b5a3);
  this.hit(x,y,z,3.528,1.31,1.721);
  this.shade(x,y,z,3.58,1.763);
  this.box(x,y+.956,z,3.571,.183,1.695,0x405759);
  for(const i of [-1,1]){
   this.box(x+i*1.642,y+1.587,z,.116,1.211,.119,ink);
   this.wood(x,y+.462,z+.825*i,3.534,.71,.095,0xbb8e61);
   this.label('餐 具 回 收',x,y+2.069,z+.125*i,2.923,.554,i<0?PI:0,'#fff6e2','#275751','RETURN    /    '+(j?'2F':'1F'))
  }
  this.box(x,y+2.054,z,3.562,.564,.211,ink);
  for(let i=-5;i<=5;i++)this.box(x+i*.281,y+1.072,z,.117,.065,1.579,0xbbc4bf);
  for(let j=0;j<5;j++){
   this.box(x-.94,y+1.141+j*.023,z+.1,.487,.024,.447,j%2?0xbd6e51:0x743925);
   this.round(x+1.068,y+1.128+j*.044,z-.189,.15,.057,j%2?0xcabf96:0xfaf3d4)
  }
  this.action(x,y,z,3.17,'餐具回收',()=>Mealtime.returnDish(j))
 },

 dining(j,y){
  // Furnish in small islands with cross aisles, leaving a line of sight from
  // both doors. The first square table on each floor is reserved for the player.
  const table=(x,z,style=0)=>{
   const wood=j?0xa8784e:0xbd8a62,frame=0x444d4c;
   const tint=[0x267064,0xa45234,0xa69362,0x496b73,0xc59252][(style+j)%5];
   this.wood(x,y+.749,z,2.185,.064,.878,wood);
   this.box(x,y+.692,z,1.974,.059,.738,0x544638);
   this.hit(x,y,z,2.235,.782,2.223);
   this.shade(x,y,z,2.25,1.834,.687,.57);
   for(const s of [-1,1]){
    this.box(x+s*.751,y+.369,z,.092,.704,.498,frame);
    this.box(x+s*.751,y+.053,z,.415,.097,.733,frame);
    this.wood(x,y+.427,z+s*.781,2.116,.074,.409,j?0xa77e54:0xc49871);
    this.box(x,y+.479,z+s*.784,2.045,.054,.388,tint);
    this.part('stone',x,y+.697,z+s*1.004,2.089,.322,.075,tint,0,-s*.137);
    for(const i of [-1,1]){
     this.box(x+i*.883,y+.345,z+s*.963,.053,.67,.05,frame);
     this.box(x+i*.883,y+.193,z+s*.614,.052,.389,.059,frame)
    }
   }
   this.box(x-.945,y+.864,z,.163,.167,.149,0x365047);
   for(const v of [-1,0,1])this.part('stone',x-.954+v*.027,y+.989,z,.024,.125,.122,0xf5efe0,.115*v,0,v*.261);
   const b={x,y,z,index:this.tables.length,j,tint,taken:[]};
   this.tables.push(b);return b
  };
  this.special??=[];
  this.special[j]=table(4.705,1.727,4);
  this.label('06',3.593,y+.642,1.715,.649,.229,-PI/2,'#fffcf5','#214d46');
  this.action(3.741,y,1.73,2.196,'六号桌 · 入座',()=>Mealtime.table(this.special[j],-1),.122,1.32);
  this.plant(7.894,y,-2.962,1.232);
  this.plant(-3.201,y,-3.822,1.374);
  for(const i of [-1,1]){
   this.plant(i*19.241,y,8.175,1.711);
   this.plant(i*32.09,y,20.493,1.445);
   for(const x of [11.14,15.555,20.4,24.155,28.137,32.125])
    for(const [q,z] of [-3.04,.27,3.704,7.041,10.636,16.026,19.406,22.523].entries()){
     if(z>=16&&x<13||x===32.125&&z>17||x===20.4&&z===7.041||x===15.555&&z===.27)continue;
     if(x===15.555&&(z===10.636||z===16.026)||x===32.125&&(z===10.636||z===16.026))continue;
     const b=table(i*x,z,(q+Math.floor(x))%5);
     for(const dir of [-1,1]){
      this.action(b.x,y,b.z+dir*.928,1.293,'入座 · '+(j+1)+'F',()=>Mealtime.table(b,dir),2.31,.89)
     }
    }
  }
  // A wall in front of the private prep area blocks views beyond the servery.
  this.label(j?'←　鲜奶吧　　　楼梯　↑':'←　风味餐厅　　　南门　↑',21.224,y+2.814,13.644,4.02,.514,PI/2,'#fff6dc','#235453');
  for(const s of [-1,1])this.box(21.224,y+3.394,13.644+s*1.647,.05,.908,.05,0x314039);
  // Stair signs are visible from the pickup queue on both levels.
  this.label(j?'↓　1F':'↑　2F',-6.46,y+2.471,-2.966,2.42,.53,PI,'#ffefca','#504033',j?'FLAVOURS':'CAFETERIA');
  for(const s of [-1,1])this.box(-6.46+s*.962,y+3.24,-2.966,.041,1.133,.048,0x313c32)
 },
 guests(j,y){
  const add=(id,x,z,h,face,name,role,style,opts={})=>{
   this.npcAt('meal-'+id,x,y+.011,z,h,face==='ye'||face==='lin'||face==='maya'?'hiker':'walker',name,role,opts.seated?'reading':'idle');
   Object.assign(this.npc[this.npc.length-1],{face,style,meal:true,floor:j},opts)
  };
  if(!j){
   add('cook',-.082,-10.936,PI,'shen','罗师傅','百变厨房',0xefe8d3,{vendor:true});
   add('fan',-2.14,12.371,1.086,'ye','方一禾','食堂志愿者',0x2a805f);
   add('hao',3.347,-7.16,-.391,'jay','周浩','建筑系学生',0x774343);
   add('gui',24.44,11.717,2.542,'lin','桂茗','摄影社社员',0x15675e)
  }else{
   add('lan',.094,-10.904,PI,'ye','兰姐','自选快餐',0xf5ddbd,{vendor:true});
   add('tea',9.96,-10.902,PI,'jay','小庄','鲜奶吧',0xd9edfe,{vendor:true});
   add('jing',-4.075,-2.134,2.767,'lin','陆菁','读书会成员',0x123b42)
  }
  const sit=(x,z,seat,sign,face,name,i)=>{
   const t=this.tables.find(b=>b.x===x&&b.z===z&&b.j===j);if(!t)return;
   t.taken.push(sign);
   add('diner'+j+i,x+seat*.459,z+sign*.775,sign===1?0:PI,face,name,'用餐的同学',[0xaa623a,0x305879,0x923f5b,0x258073][i%4],{seated:true});
   this.staticMeals.push([x+seat*.459,y+.787,z+sign*.205,sign===1?0:PI,(j+i)%4])
  };
  sit(11.14,3.704,-1,1,'ning','邱炀',0);
  sit(11.14,3.704,1,-1,'maya','梅佳',1);
  sit(-11.14,-3.04,-1,-1,'jay','宋之安',2);
  sit(24.155,16.026,1,1,'ye','张怡',3);
  for(const b of this.tables){
   if(b.j!==j||b.x===4.705||b.taken.length||this.rand()>.185)continue;
   const side=this.rand()<.5?-1:1;
   this.crowd.push([b.x+.47,y,b.z+side*.78,side,Math.floor(this.rand()*4)]);
   b.taken.push(side);
   this.staticMeals.push([b.x+.47,y+.787,b.z+side*.202,side===1?0:PI,Math.floor(this.rand()*4)])
  }
 }
});

// Smaller north wing behind the existing playable canteen.
// The twelve roof units and the notched link are visible from above.
// The two-storey elevations and the bay layout are estimates.
function meiNorthHall(s){
 const stone=0xe4ded3,warm=0xa8654f,frame=0x40505a,light=0xf0efe6;
 const X=12.207,n=-19.635,v=12.31;
 s.b.sourceLabel='梅园食堂北侧 · 屋顶按俯视，立面推定';
 s.b.sourceUrl='https://zwc.seu.edu.cn/2025/0630/c61646a534624/pagem.htm';
 s.block(0,(n+v)/2,X*2,v-n,-1.461,9.659,0,0xc2886c,0x9e9b91);
 const trim=(x,y,z,w,h,d,col)=>s.f.box(...s.v(x,y,z),w,h,d,col,-s.angle);
 function face(x,z,w,id,dark){
  const count=Math.max(7,Math.round(w/2.132));
  const bar=(u,y,W,h,t,col,a=0)=>trim(x+(id?u:a),y,z+(id?a:u),id?W:t,h,id?t:W,col);
  for(const y of [.178,4.293]){
   bar(0,y+.714,w,.131,.433,stone);
   bar(0,y+2.072,w,2.527,.259,dark?0x374d55:0x50656f);
   bar(0,y+2.694,w,.101,.371,frame);
   bar(0,y+3.646,w,.617,.614,stone);
   for(let j=0;j<=count;j++)bar(w*(j/count-.5),y+2.022,j%3?.126:.33,3.83,j%3?.374:.519,j%3?frame:light)
  }
  bar(0,.092,w,.367,.317,warm)
 }
 for(const q of [-1,1])face(q*X,(v+n)/2,v-n,false,q<0);
 face(0,n,2*X,true,true);face(0,v,2*X,true,false);
 // A covered passage along the mapped footway linking both courtyards.
 for(let i=-2;i<=2;i++){
  const x=i*5.741;
  s.box(x,2.028,18.46,.408,4.687,.441,light);
  s.box(x,.212,18.46,.537,.61,.573,0xa6a39c)
 }
 s.box(0,4.24,15.84,24.243,.446,6.994,light);
 s.box(0,4.456,16.071,23.816,.179,6.425,0x9e9c93);
 for(const j of [-1,1]){
  s.box(0,6.176,15.736+j*3.123,23.752,3.438,.227,stone);
  trim(0,6.113,15.736+j*3.123,22.847,2.365,.31,0x4b636d);
  for(let k=-6;k<=6;k++)trim(k*1.796,6.128,15.736+j*3.132,.092,2.433,.368,0xb9c0be)
 }
 for(const q of [-1,1]){
  s.box(q*11.793,6.214,15.776,.354,3.567,6.396,stone);
  trim(q*11.844,6.124,15.776,.378,2.384,5.412,0x4a6067)
 }
 s.box(0,8.06,15.695,24.301,.393,6.819,0xbcbab3);
 s.box(0,8.247,17.351,9.036,.456,5.55,light);
 lobby(s,0,v+.226,height(...s.pt(0,13.44))-s.base+.027,6.166,3,stone,frame,3.065);
 s.box(0,8.124,-3.43,X*2+.337,.519,32.84,stone);
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=(i-1)*8.05,z=-3.241+(j-1.5)*7.998;
  const low=rectangle(x,z,8.033,7.966),mid=rectangle(x,z,3.475,3.283),top=rectangle(x,z,.521,.548);
  s.belt(low,mid,8.365,8.809,0xeeeadd);
  s.belt(mid,top,8.809,9.935,light);
  s.cap(top,9.936,0xeae8dd);
  s.box(x,9.997,z,.571,.168,.61,0xcecbc1)
 }
}
