'use strict';
// Science Drive 2 undercroft. The main fascia and zinc blades are
// independent of the lecture enclosure, which sits behind the louvres.
const TahirPortico=(()=>{
 const {U,M,white,shade,steel,ink,silver,slate,plaster,north,west,ceil,east,cream,marble,support,glazing}=Tahir;
 const dark=0x3b4046,zinc=0x838991,smoke=0x656568,blades=0x76534d;
 const face=north-.367;
 const supports=[-48.128,-38.394,-28.762,-19.156,-9.553,.069,9.665,19.316,29.019];
 function screen(s,x,z,w,b,t,n){
  const v=(t-b)/n;
  support(s,x,(t+b)*.5,z+.416,w,t-b,.25,0x282f37);
  for(let j=0;j<n;j++){
   const y=b+(j+.5)*v;
   support(s,x,y,z+.083,w,v*.446,.381,j%2?0x765954:blades);
   support(s,x,y+.384*v,z-.099,w,.037,.095,0xc0b9ad)
  }
  const count=Math.round(w/2.071);
  for(let j=0;j<=count;j++)support(s,x+w*(j/count-.5),(b+t)*.5,z-.129,.044,t-b,.085,j%4===0?dark:steel)
 }
 function fascia(s,r){
  // Outermost edge behind the raised letters. The white band passes
  // through the screen and stops well before the west return.
  const w=east-west,x=(east+west)/2;
  support(s,x,8.864,face,w,.823,.434,white);
  support(s,x,8.372,face-.022,w,.159,.214,shade);
  r.hit(x,8.176,face,w,1.267,.359);
  screen(s,x,face+.129,w-.546,9.214,11.846,15);
  screen(s,-37.315,face+.102,25.387,11.581,17.98,33);
  support(s,-.571,12.373,face-.157,66.74,2.163,.578,white);
  support(s,-37.781,18.311,face+.027,25.823,.838,.792,white);
  support(s,-50.141,13.427,face+.054,.583,10.117,.758,white);
  for(let i=0;i<42;i++)support(s,-33.938+1.627*i,12.338,face-.457,.018,2.05,.02,0xaeb0b2);
  for(let i=0;i<=15;i++)support(s,-50.073+i*1.651,18.231,face-.376,.024,.762,.043,silver);
  s.sign('TAHIR FOUNDATION BUILDING',-36.975,9.691,face-.569,22.12,1.207,'#fffef9',PI);
  // The aluminium letters are mounted slightly proud of the blades.
  for(let j=0;j<4;j++)support(s,-45.714+j*5.648,9.383,face-.252,.047,.52,.482,0xb0aeac);
  support(s,-37.109,9.304,face-.411,21.689,.089,.078,0x9d9f9e);
  support(s,-50.28,13.312,-5.186,.488,10.513,27.235,white);
  for(let j=0;j<13;j++)support(s,-50.536,13.249,-17.693+2.03*j,.017,10.392,.032,0x8f959a);
  for(let y of [9.239,11.369,13.487,15.63,17.741])support(s,-50.526,y,-5.192,.053,.044,26.967,silver);
  // Air plant and the narrow planted roof of the learning wing.
  s.block(-38.046,-5.082,24.844,27.27,17.994,.511,0,shade,0xb8b8b4);
  support(s,-37.865,18.701,-16.796,23.03,.474,1.06,0x445835);
  for(let i=0;i<3;i++){
   const x=-44.681+i*6.529;
   s.block(x,-5.389,5.453,9.76,18.503,1.147,0,0xb4b4b0,0xaaa9a2);
   for(let k=0;k<13;k++)support(s,x,19.683,-9.646+.694*k,5.28,.11,.449,0x676b70)
  }
 }
 function col(s,r,x,z,deep=true){
  const h=8.347,w=1.802,d=deep?2.442:1.11;
  support(s,x,h*.5,z,w,h,d,0xadafb2);
  r.hit(x,0,z,w,h,d);
  for(let k of [-1,1]){
   const u=x+k*.456;
   support(s,u,h*.5+.145,z,.88,h-.246,d+.064,k>0?0xbec0c3:0xb9b9bb);
   support(s,x,4.174,z+k*(d*.5+.024),.046,h,.029,0x626165);
   support(s,x+k*.903,4.17,z,.024,h,.042,0x515158)
  }
  support(s,x,.568,z,w+.026,1.179,d+.068,0x525354);
  for(let j=0;j<4;j++)support(s,x,1.129+1.788*j,z,w+.053,.018,d+.073,0x6b7179);
  if(x<-47&&deep)s.sign('MD1',x,2.599,z-d/2-.12,1.62,.703,'#fffdf1',PI);
  if(deep){
   r.lamp(x,1.594,z-d/2-.062,.2,.312,.039,0xfff2cb);
   r.shade(x,.032,z,w+.339,d+.526,.861,.77)
  }
 }
 function canopy(s,r){
  const x=-37.092,z=-19.734;
  for(let j=0;j<11;j++){
   const u=x+1.936*(j-5);
   support(s,u,4.031,z,.118,.239,4.722,0x9ba1a8);
   if(j===10)continue;
   r.part('glass',u+.968,4.098,z,1.908,.086,4.44,0xa9cccc);
   for(let k of [-1,1])r.box(u+k*.075,4.19,z-1.705,.049,.108,.139,steel)
  }
  for(let v of [-21.981,-20.423,-17.565])support(s,x,4.121,v,19.496,.113,.087,0x717b80);
  for(let i of [1,4,7,9]){
   const u=x+1.936*(i-5);
   r.beam([u,4.131,-21.625],[u,8.358,-18.799],.025,0x6f706f,'rod')
  }
  // Street canopy facing the white blades over the open drop-off.
  for(let j=0;j<42;j++){
   const u=-50.262+1.986*j;
   support(s,u,8.139,-19.228,.095,.146,2.319,silver);
   r.part('glass',u+.995,8.173,-19.236,1.981,.066,2.209,0xb5d0c8)
  }
  support(s,-8.604,8.126,-20.313,83.426,.114,.134,0xabb6b6);
  r.part('soffit',-8.534,8.434,-13.366,83.717,.36,11.428,0x777c7d);
  for(let i=0;i<52;i++)support(s,-49.795+i*1.614,8.166,-13.394,.077,.16,11.361,0xc1c4bf);
  for(const x of supports)col(s,r,x,-17.162);
  for(let j=0;j<16;j++){
   const u=-46.73+j*5.068;
   r.lamp(u,8.181,-14.564,.193,.042,.188,0xffefd7)
  }
  for(let z of [-18.604,-9.374])r.lamp(-37.852,8.173,z,23.43,.056,.079,0xffefce)
 }
 function back(s,r){
  const stone=0xb9b7ac;
  // Retain the surveyed change of depth at the east end of the
  // podium. The return is visible from the MD2 and MD3 approach.
  s.block(37.716,12.925,17.16,23.313,3.086,12.511,3,0xb8bfc2,shade,5);
  s.block(6.482,12.895,45.835,14.574,4.261,9.986,2,0xd0d3d1,shade,5);
  s.block(34.73,-.657,4.217,6.151,-.37,12.842,0,shade,stone);
  for(let z of [-3.202,4.247,11.829,18.239])support(s,46.422,11.173,z,.338,8.906,.274,shade);
  for(let [u,v,w,h]of [[37.925,24.645,16.684,15.422],[6.782,20.171,44.835,14.154]]){
   support(s,u,h-.169,v,w+.416,.614,.877,white);
   support(s,u,h-4.32,v,w+.42,.519,.877,white);
   support(s,u,h-8.719,v,w+.419,.498,.871,white);
   for(let x=0;x<Math.floor(w/2);x++)support(s,u-w/2+1.01+2.02*x,h-4.32,v+.137,.119,8.391,1.176,0x846f5c)
  }
  support(s,4.036,9.063,6.286,58.204,.625,1.162,white);
  s.block(-37.91,7.732,25.296,2.398,9.185,8.839,2,0xcbced1,shade,2);
  support(s,-37.739,17.858,9.031,25.639,.981,.418,white)
 }
 function build(s,r){fascia(s,r);canopy(s,r);back(s,r)}
 return {build,col,supports}
})();
