'use strict';
// Two postal service points. The west one is the converted waiting room.
// The east one uses the mapped site of the former supermarket, not the
// temporary counter beneath the stairs of the sports hall.
const SEUServices=(()=>{
 const sites=[[-623.21,34.02,-.063,29.356,16.2],[445.2,146.9,Math.PI/2+.13176,27.32,18.39]];
 const names=['东南大学九龙湖快递服务中心','东门快递服务中心'];
 const source='https://me.seu.edu.cn/2017/0330/c1549a186505/pagem.htm';
 function prepare(d){
  const original=d.b.find(b=>b.id===630142838);
  if(d.k!=='seu'||!original||d.b.some(b=>b.id==='seu-westpost'))return;
  const [x,z,a,w,t]=sites[0];
  const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
   [x+(Math.cos(a)*i*w-Math.sin(a)*j*t)/2,z+(Math.sin(a)*i*w+Math.cos(a)*j*t)/2]);
  d.b.push({id:'seu-westpost',x,z,n:'西门快递服务中心',alias:'西门原候车室 橘园快递中心',zh:'',h:5.437,l:1,
   k:'edu',a:Math.round(w*t),i:1,s:0,roof:'',p:[p],sourceLabel:'西门原候车室 · 位置及尺寸估计',sourceUrl:source});
  Object.assign(original,{alias:'梅园快递中心 东门快递 原中超超市',h:5.437,l:1,sourceUrl:source,
   sourceLabel:'东门快递点 · 旧址与沿街柱廊，现状细部推定'});
  // Outside the two concrete aprons.
  for(const t of d.trees){
   if(t[0]===-641.1&&t[1]===42.7)t[1]=36.411;
   if(t[0]===-642.4&&t[1]===23.8)t[1]=28.862
  }
 }
 function paving(k){
  for(let i=0;i<sites.length;i++){
   if(i&&MeiSite.active)continue;
   const [x,z,a,w,d]=sites[i],g=k.site(x,z,a);
   const slab=(u,v,W,D,y=.075,col=0xd2cdc3)=>{
    k.ink(g,u,v,W,D,'#c4bdb2',.24);k.pavement(g,u,v,W,D,col,y,2.04)
   };
   const edge=d/2;
   slab(0,edge+1.25,w+4.093,i?7.07:13.32);
   slab(0,edge+.836,w,1.94,.094,0xc1bdb5);
   if(i){
    slab(13.35,1.182,4.64,22.51,.061);
    slab(-13.984,1.61,4,22.57,.046)
   }else{
    slab(-2.35,-11.119,38.78,7.811);
    slab(-18.16,10.714,6.064,5.762,.066);
    slab(16.364,-1.129,4.162,18.93,.065);
    const n=k.siteAt(g,8.866,32.83,-.238);
    k.ink(n,0,0,4.366,38.513,'#cac6b9');k.pavement(n,0,0,4.366,38.513,0xcdc7b7,.058)
   }
   for(const j of [-1,1]){
    const u=j*w*.376;
    k.shadow.add(g,u,edge+.58,5.64,1.21,.78,.6);
    k.lamp(g,j*(w/2+1.159),edge+1.47,3.683)
   }
  }
 }
 function station(s,i){
  const [, , ,w,d]=sites[i],X=w*.5,Z=d*.5,V=Z-3.62,bar=4.207;
  const pale=0xe8e5d9,grey=0xb6b3ab,metal=0x475150,pane=0x355461;
  const trim=(u,y,v,W,H,D,c)=>s.f.box(...s.v(u,y,v),W,H,D,c,-s.angle);
  const floor=.257,high=5.055;
  s.block(0,-1.821,w-.418,d-3.641,-1.138,5.65,0,0xdeddd5,0x858580);
  // Recessed front behind an external beam-and-column frame.
  s.box(0,4.266,-.086,w+.09,.335,d-.223,0xdad9d1);
  s.box(0,4.585,0,w,.94,d,grey);
  s.box(0,5.058,-.49,w-.706,.104,d-1.467,0x81827e);
  for(const q of [-1,1]){
   s.box(q*(X-.14),high-.43,0,.276,1.062,d,pale);
   s.box(0,high-.418,q*(Z-.127),w,.968,.315,pale);
   s.box(q*(X-.27),2.017,-1.606,.249,4.18,d-3.248,pale);
   trim(q*(X-.122),2.076,-1.201,.131,2.5,d-6.122,pane);
   trim(q*(X-.104),.728,-1.201,.154,.115,d-5.956,grey);
   for(let k=0;k<=8;k++)trim(q*(X-.055),2.093,-1.201+(k/8-.5)*(d-6.105),.134,2.724,.099,metal);
   const gate=q*bar;
   for(const u of [gate,q*(X-.292),q*(X*.5+bar*.5)]){
    s.box(u,2.514,Z+.333,.386,5.402,.456,pale);
    s.box(u,5.015,Z-.112,.39,.321,1.283,pale);
    trim(u,.255,Z+.331,.438,.417,.491,grey);
    trim(u,4.418,Z+.333,.407,.035,.465,0x848683)
   }
   trim(q*(X+bar)/2,3.961,Z+.071,X-bar,.431,.375,pale);
   for(let j=0;j<6;j++){
    const u=q*(bar+.186+(j+.5)*(X-bar-.613)/6);
    trim(u,2.264,V,X*.113,3.562,.116,0x425862);
    trim(u,3.252,V+.117,.082,1.511,.127,0xc4c5bc)
   }
   lockers(q*(X*.5+bar*.5),V+.948,X-bar-1.09,q);
   const lampX=q*(bar+X)*.5;
   for(const off of [-2.18,0,2.18]){
    trim(lampX+off,4.084,V+1.992,.521,.068,.416,0xfff9d9);
    trim(lampX+off,3.746,V+3.072,.083,.069,1.137,grey)
   }
   // Low planted islands with cycads in the west photo.
   if(!i){
    const u=q*(bar+2.285),v=Z+1.121;
    trim(u,.155,v,4.587,.193,1.291,0xa39c88);
    trim(u,.237,v,4.379,.107,1.107,0x594837);
    addShape(rectangle(u,v,4.57,1.293).map(p=>s.pt(...p)),s.base-.22,s.base+.339);
    s.post(u,.587,v,.169,.692,0x745337);
    for(let j=0;j<18;j++){
     const a=2.4*j,c=Math.cos(a),z=Math.sin(a),l=.745+.215*(j%3);
     const point=(r,h,t)=>s.v(u+r*c-t*z,h,v+r*z+t*c);
     const mid=point(l*.646,1.12+j%4*.09,0),color=[0x365533,0x516829,0x34502a][j%3];
     for(const dir of [-1,1]){
      const rim=point(l*.617,1.055+j%4*.09,.116*dir);
      s.tops.tri(point(0,.76,0),mid,rim,color,undefined,s.i);
      s.tops.tri(mid,point(l,.985+j%4*.084,0),rim,color,undefined,s.i)
     }
    }
   }
   // Low parapets and paired ventilation slots.
   for(let j=0;j<=5;j++)trim(q*(X-2.986),5.196,-4.288+j*1.494,2.343,.199,.324,0x6a706e)
  }
  s.box(0,4.018,Z+.206,bar*2,.546,.577,pale);
  s.box(0,2.123,V,bar*2,3.952,.174,0x284550);
  for(let j=-4;j<=4;j++)trim(j*1.014,2.176,V+.125,.082,3.986,.124,metal);
  trim(0,3.333,V+.166,bar*2,.094,.11,metal);
  const board=Z+.317;
  if(i){
   // Deep metal screen and an expanded grid on the old retail facade.
   for(let j=0;j<18;j++)trim(0,3.737+.115*j,board+.347,8.282,.051,.37,metal);
   for(let j=-5;j<=5;j++)trim(j*.818,4.706,board+.395,.045,2.011,.197,metal);
   for(let q of [-1,1]){
    trim(1.413*q,3.343,V+.626,2.675,.48,.114,0x516d77);
    s.sign(q>0?'出口  EXIT':'入口  ENTRY',1.413*q,3.342,V+.701,1.522,.398,'#fff9dd');
    trim(q*(X-2.49),3.121,V+.266,3.53,1.372,.135,0x45555a);
    for(let k=-14;k<=14;k++)trim(q*(X-2.49)+k*.121,3.107,V+.359,.021,1.346,.09,grey)
   }
  }
  s.box(0,4.801,board+.57,i?6.46:8.097,1.075,.158,i?0x465d6a:0x1e5890);
  for(let j of [-1,1])trim(0,4.801+j*.53,board+.692,i?6.492:8.068,.059,.102,0xc0c4bf);
  s.sign(names[i],0,4.977,board+.69,i?5.886:7.558,.54,'#fffef4');
  s.sign(i?'EAST GATE  ·  EXPRESS SERVICE':'SEU  Jiulonghu  Express  Service  Center',0,4.577,board+.689,i?5.647:7.095,.291,'#f0fbff');
  s.box(0,floor-.227,Z-1.635,w-.656,.44,4.316,0xc6c1ae);
  s.box(0,floor-.305,Z+.574,bar*2-.323,.47,.618,0xddd9c7);
  lobby(s,0,V+.284,floor,4.996,3,metal,0x36525d,2.998);
  for(let j of [-1,0,1])trim(2.517*j,4.043,V+2.027,1.31,.074,.392,0xfaf6d8);
  // Parcel cart at one end, clear of the two standing aisles.
  const u=X-1.513,v=Z-.778;
  s.box(u,.524,v,1.323,.126,.81,0x728085);
  for(let a of [-1,1])for(let j of [-1,1])s.post(u+a*.522,.394,v+j*.295,.097,.23,metal);
  for(let j of [-1,1])s.box(u+.602,1.03,v+j*.33,.044,1.062,.053,metal);
  s.box(u+.602,1.558,v,.047,.068,.711,metal);
  for(let k=0;k<3;k++){
   const x=u+(k===1?.31:-.315),y=.799+(k===2?.433:0),V=v+(k===2?.011:-.031);
   trim(x,y,V,.538,.411,.625,0xb78b57);
   trim(x,y+.012,V,.092,.424,.639,0xc7a674)
  }
  addShape(rectangle(u,v,1.336,.814).map(p=>s.pt(...p)),s.base+.267,s.base+1.481);
  return true
  function lockers(x,z,W,q){
   const n=19,cell=W/n;
   s.box(x,1.393,z,W,2.281,.854,0xd8dad4);
   trim(x,.347,z+.412,W,.146,.186,0x6e706a);
   for(let j=0;j<=n;j++)trim(x+(j/n-.5)*W,1.422,z+.434,.018,2.211,.033,0x737d7f);
   for(let j=0;j<=9;j++)trim(x,.409+j*.23,z+.446,W,.017,.032,0x899493);
   for(let j=0;j<n;j++){
    if(j===9){
     trim(x,1.497,z+.477,cell-.046,1.291,.071,0x394d55);
     trim(x,1.673,z+.525,cell*.691,.346,.031,0x9ec1ce);
     continue
    }
    for(let k=0;k<9;k++)trim(x+cell*(j-9+.329*q),.542+k*.23,z+.463,.042,.03,.025,0x343c42)
   }
  }
 }
 return {prepare,paving,station,angle:i=>sites[i][2]}
})();
