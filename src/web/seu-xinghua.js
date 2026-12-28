'use strict';
// Landmark opposite the southern edge of the dormitories. The red cottage
// and open timber sign are visible together in the 2019 and 2022 reports.
// Precise offsets in the planted island are estimates, not surveyed points.
const SEUXinghua=(()=>{
 const plans=new WeakMap(),X=546.26,Z=702.03,a=-.0454,C=Math.cos(a),S=Math.sin(a);
 const pt=(x,z)=>[X+x*C-z*S,Z+x*S+z*C];
 const lot=(x,z)=>[502.381+x*C-z*S,722.177+x*S+z*C];
 const timber=0x623b33,oak=0x835037,lead=0x484948,slate=0x555a60,stone=0x9b8b77,
  red=0xa33e2e,cream=0xe8ddb9,glass=0x30474c,leaf=0x556e37;
 function prepare(d,info,junctions,paths){
  if(plans.has(d)||!junctions[171]?.[2]||d.roads[577]?.[0]!=='walk')return;
  const axis=junctions[171][2],main=x=>{
   let n=axis.findIndex(([u])=>u>x);
   const [u,v]=axis[n-1],[U,V]=axis[n],p=[x,v+(x-u)*(V-v)/(U-u)];
   axis.splice(n,0,p);return p
  };
  const inway=main(545.76),outway=main(596.663);
  const fork=[562.716,695.213],bend=[560.24,708.35];
  function add(p,w,one=0){
   const i=d.roads.length;
   d.roads.push(['road',w,p,0,'','service']);junctions[i]=[one,0,null];
   info.set(p,{i,active:true,one,asphalt:'seuEmpty',name:''})
  }
  add([inway,[550.382,680.87],[557.338,687.97],fork,[571.347,689.588],[585.616,681.91],outway],6.884,1);
  add([fork,[563.408,700.814],bend,[553.199,714.11],[543.228,717.41],[531.276,724.45],
   lot(19.63,5.889),lot(-18.618,5.889),lot(-20.324,2.572),lot(-20.362,-8.221),lot(-17.269,-10.986),
   lot(15.671,-10.986),lot(19.316,-7.899),lot(19.63,5.889)],5.895);
  // The narrow track leading into the park remains open to pedestrians.
  const q=d.roads[577];
  q[2].splice(1,0,[575.972,686.362],[575.177,697.491],[573.413,704.812],[566.212,719.913],[558.756,730.047]);
  q[1]=3.541;paths.set(q[2],'seuStone');
  for(let [w,p]of [[3.105,[lot(24,-3.652),[541.38,714.755],[555.086,710.371],bend,[568.168,707.287],[573.413,704.812]]],
    [2.834,[[557.27,733.676],[549.621,760.041],[548.61,779.561],[560.19,802.61],[574.24,819.055],[603.19,828.11],
      [642.85,822.179],[665.134,801.021],[677.893,766.26],[673.99,728.36],[641.494,702.917],[611.236,697.315],[575.177,697.491]]]]){
   d.roads.push(['walk',w,p,0,'','path']);paths.set(p,'seuStone')
  }
  const p=[[-9.011,-4.569],[9.011,-4.569],[9.011,4.569],[-9.011,4.569]].map(q=>pt(...q));
  d.b.push({id:'seu-xh-hut',n:'秣陵杏花村 · 路边入口',i:1,s:0,k:'edu',x:X,z:Z,h:6.746,l:1,a:164.7,p:[p],roof:'',
   alias:'东南大学路 杏花村 荷花',sourceLabel:'江宁融媒体中心 · 2022 年入口实景。按公园临路通道估放，未核实当前开放状况',
   sourceUrl:'https://www.thepaper.cn/newsDetail_forward_20965331'});
  plans.set(d,{inway,outway});d.trees=d.trees.filter(([x,z])=>!clear(x,z));
  if(typeof streetData!=='undefined'&&streetData.seu){
   const cars=streetData.seu.parking;
   if(!cars.some(q=>q[4]==='xinghua'))for(const [j,z]of [-16.72,-5.327,.158,11.52].entries()){
    for(let k=-5;k<6;k++)cars.push([...lot(k*2.865,z),Math.PI*.5+a,((j*15+k*11+95)%13)<6?1:0,'xinghua'])
   }
  }
 }
 function build(s){
  const t=setAxis(s,0,0,a);
  t.block(0,0,17.929,8.993,-1.635,2.521,0,stone,0xa88d77);
  t.block(0,0,17.744,8.846,.886,3.519,0,red,0x9c4631);
  // Both photographs show a long, low, gabled building. The later grey
  // ridge is used in place of the earlier straw-coloured covering.
  for(let d of [-1,1]){
   t.tops.tri(t.v(d*8.879,4.316,-4.41),t.v(d*8.879,4.316,4.41),t.v(d*8.879,6.35,0),red,undefined,t.i);
   const q=setAxis(t,0,0,d<0?Math.PI:0);
   for(let [x,w]of [[-5.858,3.883],[-.607,2.158],[5.684,2.374]]){
    q.box(x,2.617,4.468,w,2.139,.123,timber);
    q.box(x,2.64,4.552,w-.18,1.894,.118,glass);
    for(let j of [-1,0,1])q.box(x+j*w*.236,2.622,4.634,.065,1.927,.077,oak);
    for(let y of [1.61,3.197,3.604])q.box(x,y,4.637,w,.084,.087,timber);
    q.box(x,1.513,4.632,w+.227,.129,.319,cream)
   }
   const side=setAxis(t,0,0,-Math.PI*.5*d);
   side.box(0,2.488,8.941,2.525,3.257,.194,oak);
   for(let b of [-1,1])side.box(b*.558,2.772,9.065,.975,1.526,.085,glass);
   t.tops.quad(t.v(-9.754,6.436,0),t.v(9.754,6.436,0),t.v(9.754,3.936,d*5.411),t.v(-9.754,3.936,d*5.411),slate,1,1,t.i);
   brace(t,[-9.78,3.922,d*5.432],[9.78,3.922,d*5.432],.162,lead,7);
   for(let x=-9.67;x<9.75;x+=.561)brace(t,[x,6.433,0],[x,3.966,d*5.401],.04,0x656969,4)
  }
  t.box(0,6.482,0,19.831,.261,.367,lead);
  // Timber sign, open ridge, four masonry plinths and a suspended panel.
  const q=setAxis(t,23.188,-1.821,Math.PI-.106);
  q.base=height(q.x,q.z);
  for(let b of [-1,1]){
   for(let d of [-1,1]){
    q.box(d*1.938,.541,b*1.523,.81,1.715,.816,stone);
    q.box(d*1.938,1.285,b*1.523,.847,.195,.852,cream);
    q.box(d*1.938,5.235,b*1.523,.523,7.931,.531,0x96604e);
    q.box(d*1.938,9.095,b*1.523,.842,.313,.854,timber);
    q.box(d*1.938,9.414,b*1.523,.248,.718,.246,timber)
   }
   for(let y of [8.927,9.632])q.box(0,y,b*1.523,4.856,.201,.226,timber);
   q.box(b*1.938,9.38,0,.239,.211,4.313,timber);
   for(let k=-5;k<=5;k++){
    const z=k*.507;
    brace(q,[-b*.291,11.941,z],[b*2.968,9.75,z],.104,k%3?oak:timber,7)
   }
   for(let k of [-2.112,2.112])brace(q,[0,11.653,k],[b*2.41,9.732,k],.154,timber,6)
  }
  q.box(0,11.577,0,.258,.212,5.917,timber);
  for(let k of [-1,1])q.box(0,9.834,k*1.901,4.692,.167,.182,oak);
  for(let x of [-1.851,1.851])q.box(x,9.645,0,.176,.218,4.93,timber);
  q.box(0,5.421,.409,1.878,5.827,.338,0x391f1e);
  for(let h of [2.643,8.194])q.box(0,h,.341,3.887,.137,.322,timber);
  const chars=[...'秣陵杏花村'];
  for(let [i,c]of chars.entries())q.sign(c,0,7.561-i*1.073,.603,1.209,1.159,'#f6dc84');
  for(let x of [-.78,.78])q.box(x,8.52,.41,.049,.977,.049,lead);
  // Low shrubs and lamps either side of the entrance.
  for(let [x,z]of [[7.46,-11.121],[25.54,-6.62]]){
   const lamp=setAxis(t,x,z,0);lamp.base=height(lamp.x,lamp.z);
   lamp.post(0,2.466,0,.092,5.314,0xb5934e);
   lamp.box(0,4.367,0,1.19,.129,.19,0xb5934e);
   for(let a of [-1,1]){
    lamp.box(a*.452,3.755,0,.306,.984,.284,cream);
    lamp.box(a*.452,4.226,0,.425,.141,.354,timber)
   }
  }
  for(let [x,z,w,d]of [[25.994,-1.892,2.186,6.173],[-3.221,-6.85,12.034,1.7],
   [5.261,-6.853,3.726,1.688],[-11.175,.255,1.902,8.816],[30.513,3.9,2.16,5.847]]){
   const h=height(...t.pt(x,z))-t.base;
   t.box(x,h-.093,z,w+.149,.596,d+.132,0xada897);
   t.box(x,h+.433,z,w,.548,d,leaf);
   for(let i=0;i<10;i++){
    const p=.34*Math.sin(i*4.23),m=(i-4.5)*.085;
    t.box(x+w*(w>d?m:p),h+.721+.073*Math.cos(i),z+d*(w>d?p:m),.72,.385,.764,i%2?0x788637:0x743f39,i)
   }
  }
  return true
 }
 function clear(x,z){
  return x>464&&x<619&&z>647&&z<749
 }
 function apron(x,z,b){
  return z>666-b&&z<685+b&&(Math.abs(x-547.46)<6.137+b||Math.abs(x-594.75)<7.356+b)
 }
 function surface(mk){
  if(!plans.has(D))return;
  const road=mk('seuEmpty'),stone=mk('seuStone');
  for(let j=-3;j<=3;j++)for(let k=-2;k<=2;k++)groundPatch(road,...lot(j*7.014,k*8.389),7.021,8.402,a,.054);
  for(let [x,z,w,v,r]of [[546.61,674.994,8.911,6.445,.818],[593.314,673.208,8.814,7.053,-.643],
   [562.376,694.641,8.222,8.416,.114],[560.411,703.441,8.102,12.379,.199]])groundPatch(road,x,z,w,v,r,.074);
  for(let [x,z,w,v]of [[546.013,702.372,22.892,12.331],[569.35,699.95,8.842,8.887]])
   groundPatch(stone,x,z,w,v,a,.049)
 }
 function paint(g){
  if(!plans.has(D))return;
  // The aerial shows two staggered crossings on the divided carriageway.
  for(let [x,z,r]of [[539.517,668.588,-.048],[609.476,665.983,-.0297]]){
   for(let j=-9;j<=9;j++){
    const m=j*.919;
    groundPatch(g,x-m*Math.sin(r),z+m*Math.cos(r),4.356,.451,r,.155,0xf1ede0)
   }
   for(let j of [-1,1])groundPatch(g,x-j*3.794,z+j*4.29,.338,7.132,r,.153,0xededde)
  }
 }
 function shade(add){
  if(!plans.has(D))return;
  const site=[];
  const tree=(x,z,k,size=68)=>{
   if(motorRoad(x,z,null,2.295)||site.some(([u,v])=>Math.hypot(u-x,v-z)<4.677))return;
   if(x>532&&x<579&&z>676&&z<716||x>475&&x<533&&z>699&&z<746)return;
   site.push([x,z]);add(x,z,size+Math.round(Math.sin(k*1.53)*11),k%5===1?4:1,undefined,true)
  };
  for(let i=0;i<29;i++){
   const x=423.77+i*8.736,z=688.675-.046*(x-424);
   tree(x,z,i,77);tree(x+.533,z+6.854,i+4)
  }
  for(let i=0;i<16;i++){
   tree(479.18+i*5.051,746.34+.643*Math.cos(i),i,68);
   tree(569.78+i*7.698,809.27+9.22*Math.sin(i*.21),i,71)
  }
  for(let j=0;j<22;j++){
   tree(545.837+j*3.782,751.21+4.646*Math.sin(j*3.883),j,79);
   tree(582.316+3.92*j,743.162+2.716*Math.cos(j*3.883),j,67)
  }
  for(let j=0;j<14;j++)tree(533.356+.756*j,688.314+j*4.237,3+j,73);
  for(let j=0;j<13;j++)tree(582.163,702.241+j*6.868,3+j,74);
  for(let i=0;i<12;i++){
   tree(581+2.039*i,703+i*9.636,4+i);
   tree(673.432+Math.sin(i*.53)*13.28,714.439+i*7.732,i,77)
  }
 }
 return {prepare,build,clear,apron,paint,surface,shade}
})();
