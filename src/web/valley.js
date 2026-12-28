'use strict';
// Nanjing Wireless Valley, outside the campus. Preserve the main axes, IDs and
// road network. See ValleyLayout for the revised manual outlines. Heights and fine details are photo estimates.
const WirelessValley={
 model(s){
  const b=s.b,form=b.valley;
  const p=b.p[0].map(([x,z])=>[x-s.x,z-s.z]),w=Math.max(...p.map(v=>v[0])),d=Math.max(...p.map(v=>v[1]));
  // Aerial views show landscaped approaches here, not two more office blocks.
  if(b.id.startsWith('wv-northgarden')){
   Object.assign(b,{y:s.base+1.06,h:1.06,l:0,k:'garden',sourceLabel:'无线谷 · 北侧广场绿化估算'});
   this.garden(s);return
  }
  switch(form){
   case 'hall':this.hall(s);this.square(s);this.entry(s);break;
   case 'forum':this.forum(s,w,d);break;
   case 'north':this.north(s,w,d);break;
   case 'court':this.court(s,p);this.link(s);break;
   case 'wing':this.wing(s,w,d);break;
   case 'tower':this.tower(s,w,d,true);break;
   case 'centre':NetworkCentre.build(s,w,d);break;
   case 'glass':this.tower(s,w,d,false);break;
   case 'courtGreen':break;
   case 'vault':this.vault(s,w,d);break;
   case 'labs':this.labs(s,w,d);break;
   case 'ceni':this.ceni(s);break;
   case 'pavilion':this.pavilion(s,w,d);break;
   case 'residences':this.residences(s);break;
   default:this.tower(s,w,d,false)
  }
 },
 // Cut a sheet from the native facade atlas. The frame is modelled separately.
 pane(s,x,z,w,lo,hi,n,rows,col=0xe9f3ff,a=0,style=2){
  const u=w*.5*Math.cos(a),v=w*.5*Math.sin(a);
  s.walls[style].quad(s.v(x-u,lo,z-v),s.v(x+u,lo,z+v),s.v(x+u,hi,z+v),s.v(x-u,hi,z-v),col,n/4,rows/4,s.i)
 },
 joint(s,x,z,w,y,h,c=0xb7b8b6,pitch=1.42){
  const n=Math.ceil(w/pitch),r=Math.ceil(h/pitch);
  for(let j=1;j<n;j++)s.box(x+w*(j/n-.5),y,z,.024,h,.028,c);
  for(let j=1;j<r;j++)s.box(x,y+h*(j/r-.5),z,w,.026,.028,c)
 },
 roof(s,x,z,y,w,d,col,boxes=1){
  const zinc=0x9ba3a7;
  for(const k of [-1,1]){
   s.box(x,y+.29,z+k*(d/2-.19),w,.605,.38,col);
   s.box(x+k*(w/2-.18),y+.29,z,.37,.608,d-.59,col)
  }
  if(!boxes)return;
  const pitch=w/boxes;
  for(let j=0;j<boxes;j++){
   const u=x+pitch*(j-(boxes-1)/2),b=Math.min(pitch*.64,12.52);
   s.box(u,y+.882,z-1.02,b,1.794,Math.min(8.3,d*.51),zinc);
   s.box(u,y+1.862,z-1.02,b+.22,.223,Math.min(8.5,d*.51+.2),0xc9cfcb);
   for(let i=0;i<3;i++){
    const v=u+(i-1)*b*.272;
    s.post(v,y+2.021,z-1.42,.744,.22,0x484e52);
    s.post(v,y+2.159,z-1.42,.206,.098,zinc)
   }
   if(d>18)for(let k=-1;k<=1;k++){
    s.box(u+k*b*.27,y+.481,z+5.13,2.034,.968,2.28,0x899398);
    s.box(u+k*b*.27,y+.994,z+5.13,2.112,.128,2.36,0xc2c4bb)
   }
  }
 },
 // Roof fields are grouped by run. Preserve the spacing through the
 // interruptions around the glazed lantern, lift rooms and ductwork.
 field(s,h,left,right,z,rows,step=3.214,depth=2.64){
  const n=Math.max(1,Math.round((right-left)/2.071)),width=(right-left)/n;
  for(let j=0;j<rows;j++){
   const mid=z+j*step;
   const pt=(x,v,dy=0)=>s.v(x,h+.51-.316*v+dy,mid+v*depth*.5);
   const quad=(a,b,c,d,t)=>s.tops.quad(a,b,c,d,t,1,1,s.i);
   quad(pt(left,1,-.019),pt(right,1,-.019),pt(right,-1,-.019),pt(left,-1,-.019),0x8d9699);
   for(let i=0;i<n;i++){
    const a=left+i*width+.035,b=left+(i+1)*width-.035;
    const tint=[0x34414c,0x39454d,0x36414a,0x354049,0x394651][(j*3+4*i)%5];
    quad(pt(a,.965),pt(b,.965),pt(b,-.965),pt(a,-.965),tint)
   }
   quad(pt(left,-1,-.037),pt(right,-1,-.037),pt(right,-1,-.39),pt(left,-1,-.39),0x687079);
   for(const u of [-.644,.668]){
    const x=.5*(right+left+(right-left)*u);
    s.box(x,h+.339,mid-.797,.154,.699,.219,0x677175)
   }
  }
 },
 plantDeck(s,h,x,z,n,sign=1){
  // Individual cabinets with a pair of recessed fan wells and a shared return.
  const turn=sign<0?-1:1;
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)*.5)*2.214;
   s.box(u,h+.128,z,2.038,.257,5.832,0x697779);
   s.box(u,h+.887,z,1.959,1.347,5.432,0xc3cdd2);
   s.box(u,h+1.539,z,2.027,.12,5.504,0xe5e6dc);
   for(const v of [-1,1]){
    s.box(u,h+.967,z+v*2.728,1.771,.849,.095,0x68757b);
    s.post(u,h+1.617,z+v*1.289,.803,.093,0x384448);
    s.post(u,h+1.672,z+v*1.289,.195,.082,0x849598)
   }
   for(const q of [-1,1])s.box(u+q*.558,h+.579,z+turn*3.194,.134,.372,1.26,0x979994)
  }
  s.box(x,h+.461,z+turn*3.641,2.215*n-.207,.483,.671,0x879096);
  s.box(x,h+.734,z+turn*3.641,2.215*n-.078,.094,.734,0xc6d3da)
 },
 hallRoof(s,h){
  this.roof(s,0,-.238,h,89.7,27.123,0xc0bfb6,0);
  const field=(...a)=>this.field(s,h,...a);
  field(-42.862,-32.82,-7.823,6);
  field(-8.852,17.992,2.417,1);
  field(-8.852,42.792,5.639,3);
  field(-30.291,-22.68,-11.329,1);
  field(-21.91,-16.298,8.568,2);
  // Pale roof return on the east end. The lantern below it shows
  // four low curved ridges in the view looking over the main inscription.
  s.box(28.757,h+.611,-9.035,15.119,1.203,8.616,0xbbbab3);
  s.box(28.757,h+1.247,-9.035,15.416,.097,8.787,0xe0d7c8);
  const u=27.999,w=13.137,z=-.649,d=9.469;
  s.box(u,h+.243,z,w+.493,.501,d+.414,0xe0dfd9);
  const unit=w/4;
  for(let j=0;j<4;j++){
   const x=u+(j-1.5)*unit;
   const pt=(t,v,a=0)=>s.v(x+t*.5*unit,h+.519+.672*(1-t*t)+a,z+d*v*.5);
   for(let k=-3;k<3;k++){
    const a=k/3,b=(k+1)/3;
    s.tops.quad(pt(a,1),pt(b,1),pt(b,-1),pt(a,-1),k<0?0x7c999d:0x95afb3,1,1,s.i);
    for(const v of [-1,1])s.tops.tri(pt(a,v),pt(b,v),pt(0,v,-.678),0xc4cbca,undefined,s.i);
    for(const v of [-.611,-.21,.21,.611])
     s.tops.quad(pt(a,v-.011,.041),pt(b,v-.011,.041),pt(b,v+.011,.041),pt(a,v+.011,.041),0xd5dedb,1,1,s.i)
   }
   s.box(x,h+1.217,z,.079,.085,d+.034,0xb7c6be)
  }
  this.plantDeck(s,h,-8.996,-6.967,5,-1);
  this.plantDeck(s,h,39.793,-4.468,3,1);
  // Silvery duct elbows west of the red title, separated from the dark fields.
  for(const [x,z,w,d] of [[-25.838,-5.294,3.541,8.842],[-28.746,-9.186,8.713,1.471],
   [-24.551,9.442,2.603,3.171],[-14.678,.395,8.433,1.634],[1.738,-6.636,3.871,1.473]]){
   s.box(x,h+.648,z,w,1.29,d,0x9da7a9);
   s.box(x,h+1.315,z,w+.011,.113,d+.089,0xd9dbd5)
  }
  for(const v of [-1,1]){
   s.box(-27.428,h+.753,4.917+v*2.473,9.532,1.357,1.269,0xa2aaae,v*.659);
   for(let j=-1;j<=1;j++)s.box(-27.428+j*2.04,h+1.44,4.917+v*(2.473+j*1.579),.161,.093,1.378,0xe2e6e2,v*.659)
  }
  for(const [x,z,w,d] of [[-12.737,7.747,4.546,6.272],[6.872,-8.141,6.164,8.153],[14.58,-8.895,4.848,6.524]]){
   s.box(x,h+1.298,z,w,2.604,d,0xa5a7a5);
   s.box(x,h+2.653,z,w+.198,.111,d+.191,0xcac9bf)
  }
 },
 courtRoof(s,h){
  const field=(...a)=>this.field(s,h,...a);
  field(-42.233,-21.554,-39.068,4);
  field(-.971,41.99,-39.068,4);
  field(-42.233,41.99,-26.176,2);
  field(-42.233,-35.981,-11.907,3);
  field(35.623,41.99,-11.923,3);
  field(-42.233,-23.037,.356,8);
  field(23.203,41.99,2.134,3);
  s.box(-10.296,h+1.13,-34.353,8.147,2.265,8.207,0xa19579);
  s.box(-10.296,h+2.303,-34.353,8.373,.136,8.451,0xc1b49e);
  for(const q of [-1,1]){
   this.plantDeck(s,h,q*28.253,-8.928,4,-1);
   this.plantDeck(s,h,q*32.738,29.682,7,1);
   if(q>0)this.plantDeck(s,h,32.738,37.937,7,-1);
   for(let n=0;n<3;n++){
    const x=q*(32.466+n*.968);
    s.box(x,h+.461,-12.879,.561,.846,8.552,0xbbc5c6);
    s.box(x-q*.676,h+.442,-16.809,1.815,.825,.726,0xcdd5d4)
   }
  }
  s.box(34.856,h+1.039,18.277,6.721,2.074,6.39,0xa39887);
  s.box(34.856,h+2.127,18.277,6.98,.116,6.712,0xc4b7a5);
  // A low crossbar is visible inside the open court, in line with the
  // gallery across the east service lane. The ground below remains open.
  const z=23;
  const lo=7.82,hi=15.543;
  const plan=[[-21.55,z-3.96],[-11.71,z-3.96],[-11.71,z-7.491],[9.118,z-7.491],
   [9.118,z-3.96],[21.55,z-3.96],[21.55,z+3.96],[-21.55,z+3.96]];
  s.mass(plan,lo,hi-lo,2,0xc7dbde,0x797579,2);
  s.cap(plan,lo,0x928f88);
  s.belt(plan,plan,hi-.433,hi+.384,0xb8b4a7);
  s.belt(plan,plan,lo-.087,lo+.371,0xd7d3c9);
  for(let j=-10;j<=10;j++)s.box(j*2.025,11.789,z+4.001,.091,7.312,.138,0x707e7f);
  s.box(0,11.792,z+4.064,42.87,.384,.115,0xc3bbad);
  s.box(-2.455,hi+.179,z-3.733,4.844,.33,2.52,0xc5c4bb);
  // The middle path is a light strip with short paved spurs on either side.
  this.ribbon(s,-7.931,-14.917,-7.931,14.21,4.612,0xcec4b1,.081);
  for(let j=0;j<3;j++){
   const v=-9.113+7.114*j;
   this.ribbon(s,-11.585,v,-4.267,v,2.114,0xd7cdbf,.089)
  }
 },
 hall(s){
  const h=s.b.h,tan=0xe3e5e6,edge=0xafb7bb,blue=0x8797ad,dark=0x465867,stone=0xbeb7ac;
  s.block(0,-.64,90,28.72,-3.1,h+3.1,5,0xe2eaf3,0xa3a39f,2);
  s.box(0,h-.917,14.81,90,2.214,2.263,tan);
  s.box(0,h+.293,15.74,90.45,.149,.47,edge);
  this.joint(s,0,15.951,89.7,h-.92,2.19,0xc2c6c8);
  for(const [u,w] of [[-34.04,21.94],[37.68,14.64]]){
   s.box(u,8.49,14.681,w,22.536,2.42,tan);
   s.box(u,.292,15.945,w,.588,.162,0x797572);
   this.joint(s,u,15.903,w,9.878,19.6,0xccced0);
   for(let j=-1;j<=1;j++)for(const side of [-1,1]){
    const x=(u<0?-32.35:37.72)+j*3.884+side*.799;
    for(let r=0;r<5;r++){
     const y=2.06+3.947*r;
     s.box(x,y,15.944,.904,2.602,.121,dark);
     this.pane(s,x,16.012,.784,y-1.224,y+1.201,.3,1,0xf7ffff);
     s.box(x,y-.38,16.044,.79,.068,.051,edge);
     s.box(x-.481,y,16.02,.086,2.62,.219,0xc6cad1);
     s.box(x,y-1.31,16.026,1.06,.079,.248,tan)
    }
   }
  }
  // Setback ribbon and five storeys of cool graphite and blue-grey cladding.
  const left=-23.14,right=30.49,pitch=(right-left)/8;
  s.box(3.664,9.365,14.027,53.73,21.727,.654,dark);
  this.pane(s,3.69,14.414,53.75,.1,19.71,16,5,new T.Color().setRGB(1.56,1.77,1.993));
  for(let i=0;i<=8;i++){
   const x=left+pitch*i;
   s.box(x,10.04,14.667,i===0||i===8?.468:.876,19.447,.616,blue);
   if(i===8)break;
   const u=x+pitch/2;
   // Slim vents stand out against the upper, pale-blue spandrels.
   if(i>=5||i===0)for(let n=0;n<4;n++){
    const a=u+(i===6?1:-1)*(1.869-.088*n),b=6.496+n*3.936;
    s.f.box(...s.v(a,b,14.743),.697,1.028,.187,0x4a5b69,0);
    s.f.box(...s.v(a,b,14.857),.58,.871,.065,0x95a7b4,0);
    if((n+i)%3===1){
     s.f.box(...s.v(a,b-.271,14.925),.724,.467,.14,0x49565f,0);
     s.f.box(...s.v(a,b-.142,15.034),.692,.075,.208,0xb1bec7,0)
    }
   }
   for(let y of [4.09,8.055,12.03,16.011]){
    s.box(u,y,14.68,pitch-.813,.776,.473,blue);
    for(const k of [-1,0,1])s.box(u,y+.557+k*.109,14.824,pitch-.951,.056,.319,0x758898);
    for(const k of [-1,0,1]){
     s.box(u+k*1.613,y-.11,14.934,.042,.872,.059,dark);
     if(k)s.box(u+k*1.711,y+2.08,14.583,.101,2.789,.32,0x394454)
    }
   }
  }
  // Vertical concrete core and two-storey outer portal, recessed atrium behind.
  s.box(-14.222,10.905,15.746,7.753,13.239,2.778,stone);
  this.joint(s,-14.162,17.176,7.41,10.805,13.334,0x858488,1.26);
  for(let j=0;j<4;j++){
   const y=9.029+j*2.171;
   s.box(-12.655,y,17.194,1.224,1.194,.117,0x474b50);
   s.box(-12.655,y,17.267,.985,.997,.043,0xc9d6e3)
  }
  s.box(-.307,10.328,15.183,20.257,11.51,1.386,0x344957);
  this.pane(s,-.322,15.922,20.184,5.045,16.252,4,2,new T.Color().setRGB(.897,1.647,1.59));
  for(let j=0;j<=13;j++)s.box(-10.42+1.553*j,10.53,15.981,.069,11.536,.101,dark);
  for(let j=0;j<=5;j++)s.box(-.32,5.02+2.239*j,16.005,20.244,.063,.119,dark);
  s.box(-.2,16.957,16.168,20.49,1.392,2.991,blue);
  s.box(-.2,16.185,16.58,20.56,.221,2.154,dark);
  this.joint(s,-.2,17.681,20.441,16.95,1.39,dark,1.654);
  for(const i of [-1,1]){
   const x=i*10.817;
   s.box(x,5.814,16.04,.954,11.819,2.069,blue);
   s.box(i*15.66,5.142,16.515,18.879,1.935,2.71,0xc4cacf);
   s.box(i*15.66,6.181,17.844,18.937,.127,.177,0xd8d6cb);
   this.joint(s,i*15.66,17.879,18.858,5.169,1.832,0x9da6ae,1.877);
   for(let j=0;j<13;j++)s.box(i*(6.672+j*1.38),6.613,17.763,.046,1.03,.067,dark);
   s.box(i*15.46,7.128,17.758,18.662,.068,.114,edge);
   s.box(i*6.11,4.359,17.468,.782,8.481,2.094,dark);
   s.box(i*3.45,4.73,17.781,.404,9.472,.419,blue);
   s.box(i*3.55,2.9,20.778,.309,5.797,.308,0x707980);
   s.box(i*6.12,4.62,18.57,.39,7.757,.36,0xa1a7a8);
   // Red lower sleeves and exposed stainless-steel returns.
   s.box(i*6.11,1.887,18.665,.694,3.203,.253,0xb2382b);
   s.box(i*6.11,3.552,18.667,.731,.128,.279,0xbfc6c8);
   s.box(i*6.11,5.873,18.673,.602,4.513,.209,0x809399);
   s.box(i*6.074,5.943,18.795,.203,4.414,.046,0xbdc8cb)
  }
  s.box(17.725,2.147,16.994,8.936,4.294,1.821,0xd1d7db);
  for(let i of [-1,1])for(let row of [-1,1])
   s.box(17.71+i*1.04,2.212+.838*row,17.93,.862,1.367,.151,0x445460);
  s.box(0,8.242,17.19,12.999,.974,2.58,0x747d84);
  for(let j=-3;j<=3;j++){
   s.box(j*1.669,8.284,18.545,1.573,.657,.142,j%2?0xe8ebec:0xd5dee3);
   s.box(j*1.669,8.76,18.586,1.67,.076,.332,0xb4c4c8)
  }
  for(let k=0;k<4;k++)s.box(0,6.566+.202*k,17.619,11.378,.115,.73,dark);
  // The entry photograph shows a shallow bow over the doors,
  // independent of the higher square frame and strip of upper lights.
  const lip=(t,v,dy=0)=>s.v(5.421*t,5.625+.343*(1-t*t)+dy,v);
  for(let j=-8;j<8;j++){
   const a=j/8,b=(j+1)/8;
   s.tops.quad(lip(a,16.87),lip(b,16.87),lip(b,22.29),lip(a,22.29),0xd5e5eb,1,1,s.i);
   s.tops.quad(lip(a,22.29,-.203),lip(b,22.29,-.203),lip(b,22.29,.043),lip(a,22.29,.043),0xf2f2e5,1,1,s.i);
   if(!(j%2))s.box(5.421*a,5.47+.343*(1-a*a),19.55,.102,.286,5.389,0x69747d)
  }
  s.box(5.421,5.47,19.55,.102,.286,5.389,0x69747d);
  recordPrism(s,[[-5.42,16.87],[5.42,16.87],[5.42,22.29],[-5.42,22.29]],5.432,6.006);
  this.pane(s,0,16.974,11.784,.19,5.61,3,1,0xc4d7d8);
  s.box(0,1.762,17.098,5.595,3.426,.221,0x202e33);
  for(let j=-2;j<=2;j++){
   if(j<2)this.pane(s,(j+.5)*1.196,17.237,1.164,.321,3.184,.34,1,0xb6cec9);
   s.box(1.196*j,1.713,17.303,.081,3.226,.166,0x707574)
  }
  s.box(0,3.421,17.342,6.448,.318,.957,edge);
  s.box(0,1.251,17.414,4.844,.061,.062,0xce5936);
  for(let i=0;i<3;i++){
   const y=.338-.107*i,d=i?.43:5.494,z=i?22.55+.42*(i-1):19.599;
   deckSlab(s,0,z,14.899,d,y,.418,0xbab9b4);
   s.box(0,y-.038,z+d*.5+.015,14.92,.052,.037,0x716e71)
  }
  this.hallRoof(s,h);
  for(const x of [-35.3,34.4]){
   for(let n=-2;n<=2;n++){
    const X=x+2.13*n;
    s.post(X,h+1.434,12.521,.055,2.873,0x636873);
    brace(s,[X,h+1.56,12.52],[X-1.31,h+.17,13.796],.035,0x595b5e)
   }
  }
  // Independent channel letters leave only the supporting rail on the skyline.
  s.box(0,h+.491,15.487,20.972,.089,.24,0x515055);
  for(let i=-5;i<=5;i++)s.box(i*1.733,h+1.319,15.415,.074,2.351,.147,0x626262);
  s.sign('紫 金 山 实 验 室',0,h+1.643,15.688,21.442,3.475,'#bd2833');
  s.sign('CNV  中国无线谷',37.38,20.792,15.984,13.87,1.965,'#aa4b46');
  s.box(0,9.8,-16.61,7.19,3.781,5.55,blue)
 },
 forum(s,w,d){
  const h=s.b.h,metal=0x548181;
  s.block(0,0,w*2,d*2,-1.3,h+1.3,3,new T.Color().setRGB(.908,1.736,1.466),0x92989c,2);
  // Pale blue spandrels are visible below and above the taller clear band.
  for(let y of [1.899,11.761]){
   for(let j=-8;j<8;j++){
    if(y<4&&Math.abs(j+.5)<2.35)continue;
    const x=(j+.5)*w/8;
    s.f.box(...s.v(x,y,d+.073),w/8-.078,y<4?3.65:2.132,.047,
     [0x83acaf,0x86b3b6,0x9dc0bb,0x8bb8b8][(j+8)%4],0)
   }
   for(let q of [-1,1])s.f.box(...s.v(q*(w+.067),y,0),.044,y<4?3.62:2.124,2*d,0x86a9a8,0)
  }
  s.box(0,h+.094,0,2*w+.437,.251,2*d+.46,0x8ba09f);
  for(let j=-8;j<=8;j++){
   s.box(j*w/8,6.556,d+.138,.09,h+.11,.197,metal);
   if(j%2===0)s.box(j*w/8+.086,6.55,d+.169,.033,h,.067,0xb3c9c7)
  }
  for(let i of [-1,1])for(let j=-3;j<=3;j++)s.box(i*(w+.104),6.55,j*d/4,.17,h,.099,metal);
  for(const y of [.22,4.069,5.64,10.04,12.96]){
   s.box(0,y,d+.132,2*w+.12,.087,.23,metal);
   for(const i of [-1,1])s.box(i*(w+.118),y,0,.212,.084,2*d+.18,metal)
  }
  s.box(.35,2.21,d+.398,10.48,4.471,.439,0x32454c);
  this.pane(s,.35,d+.649,8.58,.213,3.656,2,1,0xb6e1dc);
  for(let k=-2;k<=2;k++)s.box(.35+k*2.08,2.021,d+.785,.118,3.774,.196,0x768686);
  s.box(.35,4.45,d+1.641,12.131,.137,3.25,metal);
  for(let j=-4;j<=4;j++)s.box(.35+j*1.37,4.319,d+1.713,.076,.108,3.108,0x41545e);
  deckSlab(s,.35,d+1.853,12.31,3.923,.171,.386,0xbab9b2);
  this.roof(s,0,0,h+.223,2*w-1,2*d-1.1,0x94999a,0)
 },
 square(s){
  // A real water polygon goes through the existing mirror and foot-contact
  // passes. The north edge stops south of the end of mapped footway 706.
  const name='无线谷 · 南广场镜池',x=94.8,z=1903.5,w=3.78,d=16;
  if(!D.areas.some(a=>a[4]===name)){
   const ring=[[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]];
   D.areas.push(['water',[ring],'',[],name,4*w*d])
  }
  const stone=0x424f54,lights=[];
  for(const side of [-1,1]){
   s.box(side*3.91,.089,67.5,.278,.192,32.553,stone);
   s.box(0,.089,67.5+side*16.14,7.902,.194,.279,stone);
   const lane=side*9.801;
   s.box(lane,.031,67.5,11.48,.112,32.76,0xbbb8b2);
   for(let j=0;j<23;j++)s.box(lane,.093,51.72+j*1.432,11.456,.014,.028,0x949697);
   for(let j=0;j<=7;j++)s.box(side*(4.181+1.556*j),.093,67.49,.033,.014,32.42,0x97989a);
   for(let j=0;j<5;j++){
    const u=side*4.47,v=52.04+j*7.697;
    s.box(u,.144,v,.53,.121,.527,stone);
    s.box(u,.735,v,.472,.081,.473,stone);
    lights.push([...s.v(u,.455,v),.388,.469,.389,0xf6dfa0,0]);
    for(const a of [-1,1])for(const b of [-1,1])s.box(u+.19*a,.428,v+.19*b,.046,.556,.046,stone);
    for(let k=0;k<2;k++){
     const f=j*19+k*7+(side+1);
     const xx=(k?12.083:6.565)+.511*Math.sin(f*3),zz=v+.916+Math.sin(f);
     const W=k?6.03+1.86*Math.cos(f*11):1.79+.46*Math.cos(f+.35);
     s.box(side*xx,.113,zz,W,.064,k?3.942:1.996,0x798f4d);
     s.box(side*(xx+.56),.117,zz+1.381,k?5.17:1.456,.063,1.751,0x809755)
    }
   }
   // Staggered rectangles extend the lawns into the stone walk.
   for(let j=0;j<6;j++){
    s.box(side*16.3,.042,54+j*5.038,6.318,.086,j%2?2.71:1.68,0xbab9b3);
    for(const x of [20.65,31.16]){
     const v=51.665+j*6.76;
     s.box(side*x,.282,v,.128,.563,.164,0x4c5051);
     lights.push([...s.v(side*x,.491,v),.153,.134,.168,0xfaeab6,0])
    }
   }
   for(const x of [23.6,28.78,33.65]){
    planted.push([...s.pt(side*x,53.19+1.394*(x%4)),91+Math.round(x*.74),1])
   }
   for(let i=0;i<4;i++){
    const z=59.722+i*6.338;
    planted.push([...s.pt(side*(34.381+1.512*Math.sin(i)),z),117+i*3,1]);
    planted.push([...s.pt(side*(26.653+1.623*Math.cos(i)),z+2.023),107+(3-i)*6,1])
   }
   for(let i=0;i<2;i++)planted.push([...s.pt(side*(17.997+i*.742),60.43+14.84*i),87+11*i,1])
  }
  for(let j=-8;j<=8;j++)for(const z of [86,49.08])
   s.box(j*1.847,.056,z,1.819,.092,3.854,0xbcbab4);
  s.box(0,.038,86.32,31.19,.08,4.899,0xb5b8b6);
  s.box(0,.039,48.26,31.04,.081,6.122,0xbebfbc);
  s.box(0,.114,86.41,5.647,.051,3.258,0x819651);
  const lamps=tileRows(lights,new T.BoxGeometry(),new T.MeshBasicMaterial(),{cast:false,max:380});
  lamps.name='无线谷 · 镜池庭院灯'
 },
 entry(s){
  ValleyLayout.edge(s);
  // Keep the whole median between the existing inbound and outbound lanes.
  const y=.12,z=123.18;
  // The 2025 city photograph shows one long split-faced stone and
  // polished lettering, with little uplights in the turf in front.
  const x=.672,cream=0xbbbbac;
  s.box(x,y+.127,z,11.234,.274,.631,0x626056);
  s.box(x,y+.279,z,12.07,.122,1.074,0xdbd9ca);
  s.box(x,y+.838,z,11.31,1.095,.599,cream);
  const sc=canvas(2000,198),rock=['#a4a797','#989c8e','#b8bbac','#aeb1a0','#b1b2a0','#bcbcad'];
  // A separate local sequence keeps vegetation placement deterministic.
  let stoneSeed=640197;
  const chip=()=>{stoneSeed=(Math.imul(1664525,stoneSeed)+1013904223)>>>0;return stoneSeed/4294967296};
  sc.fillStyle='#abae9f';sc.fillRect(0,0,2000,198);
  for(let i=0;i<5943;i++){
   const u=2000*chip(),v=198*chip(),len=3+148*chip();
   sc.fillStyle=rock[Math.floor(chip()*6)];
   sc.globalAlpha=.21+.57*chip();sc.fillRect(u,v,len,.6+3.672*chip());
   if(i%4===0){
    sc.fillStyle=i%12?'#888b7f':'#e1e0d6';sc.fillRect(u,v+1.1,len*.433,.782)
   }
  }
  sc.globalAlpha=1;
  const face=mesh(new T.PlaneGeometry(11.302,1.081),
   new T.MeshLambertMaterial({map:texture(sc)}),false,true);
  face.position.set(...s.v(x,y+.837,z+.304));face.rotation.y=-s.angle;
  const text=canvas(2048,164),c=text.createLinearGradient(0,7,0,160);
  for(const [t,k] of [[0,'#39443d'],[.164,'#888c81'],[.256,'#e1e2d6'],[.316,'#797e73'],[.418,'#393e3d'],[.545,'#272b2e'],[.647,'#555950'],[.801,'#93907e'],[1,'#393e39']])c.addColorStop(t,k);
  text.textAlign='center';text.textBaseline='middle';
  for(const [label,font,u,w] of [['CNV','bold italic 149px Arial',194,381],['中国无线谷（未来网络谷）','bold 132px Microsoft YaHei UI, sans-serif',1191,1578]]){
   text.font=font;text.shadowBlur=6;text.shadowColor='#29261c';text.shadowOffsetY=7;
   text.fillStyle='#373735';text.fillText(label,u+3,87,w);
   text.shadowBlur=0;text.shadowOffsetY=0;text.strokeStyle='#9e9f88';text.lineWidth=1.8;
   text.strokeText(label,u,82,w);text.fillStyle=c;text.fillText(label,u,82,w)
  }
  // A varying glint on the raised letter faces, drawn into the same atlas.
  text.globalCompositeOperation='source-atop';text.lineWidth=1.3;
  for(let i=0;i<380;i++){
   const x=chip()*2048,y=chip()*164;
   text.strokeStyle=i%2?'#fbfff652':'#35362c38';
   text.beginPath();text.moveTo(x,y);text.lineTo(x+chip()*26,y+chip()*33);text.stroke()
  }
  text.strokeStyle='#b71a25';text.lineWidth=22;
  for(const X of [327,486]){
   text.beginPath();text.moveTo(X-16,109);text.lineTo(X+25,45);text.stroke()
  }
  text.globalCompositeOperation='source-over';
  text.fillStyle='#ba2030';
  text.beginPath();text.moveTo(316,111);text.quadraticCurveTo(321,62,372,31);
  text.quadraticCurveTo(361,81,316,111);text.fill();
  const script=mesh(new T.PlaneGeometry(10.448,.824),
   new T.MeshBasicMaterial({map:texture(text),transparent:true,depthWrite:false}),false,false);
  script.position.set(...s.v(x,y+.869,z+.348));script.rotation.y=-s.angle;
  const uplights=[];
  for(const dx of [-6.164,-4.045,-2.077,.213,1.761,3.43,4.682,6.025]){
   const X=x+dx,Z=z+1.142+.077*Math.sin(dx*7.78);
   s.box(X,.173,Z,.431,.093,.235,0x7c827f);
   s.box(X,.228,Z,.456,.036,.246,0xb5b5a6);
   uplights.push([...s.v(X,.253,Z),.415,.031,.211,0xffeabe,0])
  }
  const lamps=instances(uplights,new T.BoxGeometry(),new T.MeshBasicMaterial(),false);
  lamps.onBeforeRender=()=>lamps.material.color.setScalar(lights==='night'?1.73:lights==='gold'?.815:.56);
  // The gate photograph has a single pruned tree behind the lintel.
  // Offset the crown to the right of the portal, with daylight between tiers.
  const shrubs=[],trunk=[[2.173,.121,118.872],[2.195,1.935,118.824],[2.096,2.881,118.686],
   [2.265,3.734,118.705],[2.148,4.071,118.875]];
  for(let i=1;i<trunk.length;i++)brace(s,trunk[i-1],trunk[i],.113-.013*i,0x917157,8);
  const dome=(x,y,z,w,h,c,n)=>{
   for(let i=0;i<n;i++){
    const a=i*2.39996,crown=Math.sqrt((i+.47)/n),v=Math.sqrt(1-crown*crown);
    const r=w*crown*.866,X=x+Math.cos(a)*r,Y=y+h*v*.711,Z=z+Math.sin(a)*r*.883;
    shrubs.push([...s.v(X,Y,Z),w*.366,h*(.52+chip()*.324),w*.349,c[i%c.length],a])
   }
  };
  const leaf=[0x87a043,0x929c3a,0x96a44c,0x889743,0x6b8631,0x9fb251];
  for(const [j,dx,y,dz,w,h] of [[1,.877,1.867,-.173,.583,.284],[1,-.132,2.164,.124,.861,.326],
    [2,.278,2.911,-.076,.749,.247],[2,-.483,3.426,.067,.574,.221],[3,.132,4.046,.113,.994,.403]]){
   const end=[2.173+dx,y,118.87+dz];
   brace(s,trunk[j],end,.051,0x806345);
   for(let q of [-1,1])brace(s,end,[end[0]+w*q*.614,y+.086,end[2]-.137],.031,0x785d42);
   dome(...end,w,h,leaf,21)
  }
  recordPrism(s,s.ring(2.175,118.84,.161,8),0,4.082);
  for(let i=0;i<49;i++){
   const xx=.68+(i%25-12)*.449,zz=120.84+Math.floor(i/25)*.53;
   shrubs.push([...s.v(xx,.453+.072*Math.sin(i),zz),.678,.504,.68,
    [0x637832,0x819634,0x516534,0x698139][i%4],i*2.401])
  }
  for(const side of [-1,1])for(let i=0;i<4;i++){
   dome(.7+side*(5.455+.04*i),.31,121.541+i*.636,.558,.427,[0x607635,0x778d39,0x899a42],7)
  }
  const detail=canopyMesh(26,61),mat=new T.MeshLambertMaterial({vertexColors:true});
  tileRows(shrubs,clusterGeometry([[0,0,0,1.136,1.12,1.13,.93],[-.33,.32,.06,.813,.725,.878,1.029]]),
   mat,{span:51,max:393,cast:true,detail});
  treeParts.push({material:mat},{material:detail.mat});
  s.box(.653,.277,121.027,10.91,.49,1.153,0x52602c);
  // A low, frost-aware lawn surface hides the square seams of the kerb mesh.
  const grass=canvas(256),blade=grass.createImageData(256,256);
  for(let i=0;i<blade.data.length;i+=4){
   const x=(i>>2)%256,z=i>>10;
   const v=(chip()+chip()+chip()-1.5)*26+4*Math.cos(tau*(x+2*z)/256)+3*Math.sin(tau*(9*x-z)/256);
   blade.data[i]=129+v;blade.data[i+1]=162+v;blade.data[i+2]=63+.82*v;blade.data[i+3]=255
  }
  grass.putImageData(blade,0,0);
  const green=new Batch();
  // Level the shoulders over their own terrain samples. The white
  // crossing spans both lanes, immediately outside the rounded nose.
  const strip=(a,b,c,d,w,col,y)=>this.ribbon(s,a,b,c,d,w,col,y);
  for(let q of [-1,1]){
   strip(.772+q*15.241,107.8,.772+q*15.241,139.211,.236,0xdddaca,.095);
   strip(.772+q*16.911,108.494,.772+q*16.911,140.36,2.796,0xbaa290,.09);
   strip(.772+q*15.318,138.364,.772+q*23.266,138.364,2.284,0xad705c,.108);
   strip(.772+q*15.318,136.864,.772+q*23.296,136.864,.724,0xe2b040,.104)
  }
  const ax=.772,r=6.748,lo=112.272,hi=131.299;
  const oval=ext=>{
   const p=[];
   for(let i=0;i<2;i++)for(let k=0;k<=22;k++){
    const a=(i+k/22)*PI;
    p.push([ax+(r+ext)*Math.cos(a),(i?lo:hi)+(r+ext)*Math.sin(a)])
   }
   return p
  };
  const inside=oval(0),outside=oval(.316),line=oval(.816);
  s.belt(outside,outside,-.063,.254,0x808381);
  s.belt(inside,outside,.197,.254,0xb5b6b1);
  s.cap(inside,.123,0x799d39);
  const point=([x,z])=>s.v(x,.139,z),uv=([x,z])=>[x/4.762,z/4.762];
  for(let j=0;j<inside.length;j++){
   const a=inside[j],b=inside[(j+1)%inside.length],c=[ax,(lo+hi)*.5];
   green.tri(point(b),point(a),point(c),0xffffff,[...uv(b),...uv(a),...uv(c)]);
   const u=outside[j],v=outside[(j+1)%outside.length],w=line[j],t=line[(j+1)%outside.length];
   s.tops.quad(s.v(w[0],.108,w[1]),s.v(t[0],.108,t[1]),s.v(t[0]+(v[0]-t[0])*.456,.108,t[1]+(v[1]-t[1])*.456),
    s.v(w[0]+(u[0]-w[0])*.456,.108,w[1]+(u[1]-w[1])*.456),0xf0efe8,1,1,s.i)
  }
  green.build(seasonal(new T.MeshLambertMaterial({map:texture(grass,true)}),'paving'),false,true);
  for(const side of [-1,1]){
   for(let i=0;i<8;i++){
    const u=side*(23.593+i%2*5.617),z=113.17+i*3.034;
    if(side>0&&z<117)continue;
    planted.push([...s.pt(u,z),97+i*3,1])
   }
   const x=.772+16.788*side;
   s.post(x,4.388,111.823,.121,8.888,0xd5d7d3);
   s.post(x,.628,111.823,.239,1.394,0x909597);
   // Pair of swept, dark scrolls, central point and slim lamps.
   s.post(x,8.862,111.815,.074,.902,0x5a4646);
   for(const y of [7.19,7.41,8.231,8.861])s.post(x,y,111.815,.173,.104,0x5f4f50);
   if(side>0){
    const face=canvas(160);
    face.fillStyle='#c32b22';face.beginPath();face.arc(80,80,79,0,tau);face.fill();
    face.fillStyle='#f4f5ef';face.beginPath();face.arc(80,80,61,0,tau);face.fill();
    face.fillStyle='#2c2c31';face.textAlign='center';face.font='bold 107px Arial';face.fillText('5',80,119);
    const sign=mesh(new T.PlaneGeometry(.686,.686),new T.MeshLambertMaterial({map:texture(face),alphaTest:.46}),false,true);
    sign.position.set(...s.v(x,2.42,112.048));sign.rotation.y=-s.angle
   }
   for(let j of [-1,1]){
    for(let n=0;n<7;n++){
     const arc=(i,lower)=>[x+j*(.06+1.743*i/7),lower?7.168+1.277*Math.sqrt(i/7):8.376+.492*(1-i/7)**3,111.803];
     for(let lower of [true,false])brace(s,arc(n,lower),arc(n+1,lower),.048,0x58454b,6)
    }
    brace(s,[x+j*1.781,8.412,111.803],[x+j*2.231,8.619,111.803],.057,0x594648,5);
    s.box(x+j*2.174,8.634,111.803,1.235,.194,.411,0x60676b);
    ValleyLayout.fixtures.push(...s.v(x+j*2.174,8.426,111.803))
   }
  }

  const gate=22.561;
  strip(20.55,110.231,20.55,117.93,7.64,0xb1b1a8,.126);
  for(let t of [-1,1]){
   s.box(gate+2.266*t,1.704,115.159,.115,3.563,.303,0x818e95);
   s.box(gate+2.282*t,1.715,109.737,.125,3.539,.323,0x818e95);
   s.box(gate+2.608*t,2.183,112.412,.13,1.68,.084,0xcacac9)
  }
  s.box(gate,1.132,115.193,5.264,.168,.412,0x838888);
  s.box(gate,3.058,115.193,5.244,.086,.168,0xc3bfb8);
  for(let j=0;j<3;j++)s.box(gate+1.017,1.067+j*.639,115.254,.976,.055,.083,0x8797a4);
  for(let a of [-1,1]){
   const x=a<0?-16.413:17.089,z=115.621;
   s.post(x,.529,z+1.455,.129,1.132,0x3c4b51);
   s.box(x,1.142,z+1.455,.407,.371,.397,0x282e34);
   s.box(x,1.131,z+1.667,.185,.103,.067,0x4cbe79);
   s.box(x,3.173,z,.143,4.211,.125,0xe8e9dc);
   for(let k=0;k<7;k++)s.box(x,1.411+k*.597,z,.151,.222,.151,0xa0392b)
  }
  s.box(gate,1.778,112.441,4.915,3.656,5.351,0xbfbdb8);
  s.box(gate,2.088,112.421,5.034,1.66,5.484,0x435867);
  for(let j=-1;j<=1;j++){
   s.box(gate+2.381*j,2.021,115.19,.087,1.72,.147,0xd5d9d9);
   s.box(gate-2.533,2.021,112.45+2.533*j,.154,1.72,.087,0xd5d9d9)
  }
  s.box(gate,3.805,112.52,5.996,.368,6.226,0xf1f0ec);
  s.box(gate,4.213,112.52,5.243,.51,5.34,0xdad9d7);
  for(const x of [17.113,-16.594]){
   s.box(x,.526,115.625,.34,1.097,.52,0x444e50);
   s.box(x,1.085,115.625,.384,.173,.558,0xd57839)
  }
 },
 court(s,p){
  const h=s.b.h,stone=0xd3c5b7,ink=0x5b6262;
  s.mass(p,-2.8,h+2.8,5,0xf9eee0,0xbfbfbc,4);
  for(const sign of [-1,1]){
   const x=sign*32.596;
   for(const u of [21.474,43.861]){
    for(const y of [4.79,9.56,14.318,19.077,h])
     s.box(sign*u,y,-.114,.809,.661,u>40?83.98:59.591,stone);
    for(let i=0;i<8;i++)s.box(sign*u,11.832,-12.214+7.124*i,.549,24.147,.591,stone)
   }
   s.box(x,11.682,42.416,22.547,24.369,.94,stone);
   for(let i=-2;i<=2;i++)for(let j=0;j<5;j++)
    s.box(x+3.195*i,2.37+j*4.695,42.92,2.271,2.48,.139,ink);
   this.roof(s,x,10.383,h,21.869,62.7,0xc9c7be,0);
   for(let j=0;j<5;j++)planted.push([...s.pt(sign*(15.4+Math.sin(j*7)*.95),-9.25+10.445*j),87+j*5,1])
  }
  this.roof(s,0,-30.31,h,86.774,22.97,0xc4c4bd,0);
  this.courtRoof(s,h);
  s.box(0,5.093,-14.752,14.191,.352,6.754,0xa5adb2);
  s.box(0,2.318,-17.815,11.124,4.782,.863,0x425367);
  for(const k of [-1,1])s.post(k*6.111,2.264,-12.164,.157,5.426,stone)
 },
 link(s){
  // The glazed gallery joins the three pairs at their inner ends. A
  // narrower western neck links it to the central courtyard. Keep the
  // service roads below and leave daylight on both sides of each pier.
  const z=1799-s.z,steel=0x637380,frost=0xd0ccc3;
  for(let [a,b,depth,bottom,top]of [[138.08,171.44,6.18,7.82,15.543],[171.4,328.61,15.02,6.136,15.543]]){
   const start=a-s.x,u=(a+b)/2-s.x,w=b-a,d=depth*.5,ht=top-bottom,n=Math.ceil(w/2.122);
   s.box(u,(top+bottom)/2,z,w,ht,depth,steel);
   for(let q of [-1,1]){
    this.pane(s,u,z+q*(d+.037),w,bottom+.242,top-.243,n/2,2,0xc2e1f0,q>0?0:PI);
    for(let y of [bottom+.081,(top+bottom)/2,top-.206])s.box(u,y,z+q*(d+.18),w,.428,.451,frost);
    for(let i=0;i<=n;i++)s.box(start+w*i/n,(top+bottom)/2,z+q*(d+.216),i%4===0?.216:.091,ht-.161,.326,0x80939c)
   }
   s.box(u,top+.121,z,w+.106,.343,depth+.944,0xd3cfc7);
   s.box(u,bottom-.159,z,w+.176,.367,depth+.856,0xbdbeba);
   s.box(u,top+.353,z,w-.637,.099,depth-.189,0xa5a69f)
  }
  for(const x of [143.886,168.41,196.367,232.26,267.441,305.84]){
   const ht=x<171?7.916:6.229,d=x<171?2.414:6.32;
   for(const k of [-1,1]){
    s.box(x-s.x,ht*.5-1.1,z+d*k,.88,ht+2.25,.804,0xb4b2a9);
    s.box(x-s.x,ht-.801,z+d*k,1.516,1.312,.862,0xadaea6)
   }
   s.box(x-s.x,ht-.512,z,1.302,.646,2*d+1.153,0x8d989a)
  }
  // Between the six roof ends and the transverse gallery there are
  // short links. They clear the walk below. The middle two are staggered.
  for(const q of [-1,1]){
   const wall=q<0?1782:1811.5,span=Math.abs(wall-1799)-7.47;
   const centre=z+q*(7.47+span*.5);
   for(const x of [181,q<0?258.125:249,319]){
    const U=x-s.x,width=7.483,lo=6.217,top=15.106;
    s.box(U,(lo+top)*.5,centre,width,top-lo,span+.16,0x535c67);
    for(let sign of [-1,1]){
     const u=U+sign*width*.5;
     this.pane(s,u+.032*sign,centre,span,lo+.216,top-.216,span/4,2,0xcbe9ee,sign>0?-PI*.5:PI*.5);
     const count=Math.ceil(span/1.284);
     for(let i=1;i<count;i++)s.f.box(...s.v(u+.106*sign,(lo+top)*.5,centre+span*(i/count-.5)),.128,top-lo,.072,0xbbc3c1,0);
     for(let y of [lo+.172,10.631,top-.203])s.box(u+.077*sign,y,centre,.272,.292,span,0xddd6c9);
    }
    s.box(U,top+.077,centre,width+.733,.368,span+.176,0xd0c8be);
    s.box(U,top+.28,centre,width+.125,.078,span+.123,0x989591);
    s.box(U,lo-.148,centre,width+.359,.345,span+.202,0xaea79f);
    // Windows of the recessed end, above the narrow connector.
    for(let a=-2;a<=2;a++){
     const X=U+2.051*a;
     s.box(X,17.302,wall-s.z-q*.069,1.556,1.482,.161,0x4a5865);
     s.f.box(...s.v(X,16.518,wall-s.z-q*.114),1.829,.144,.264,0xd6c8b9,0)
    }
    for(let sign of [-1,1])for(let j=0;j<3;j++){
     const X=U+sign*(5.492+1.714*j);
     for(let y of [7.633,12.314]){
      s.box(X,y,wall-s.z-q*.067,.777,2.252,.165,0x4f5459);
      s.f.box(...s.v(X,y-.242,wall-s.z-q*.185),.808,.081,.12,0xbab4a7,0)
     }
    }
   }
  }
  // The plan shows two groups of three open steel frames, each
  // casting a long shadow across the pale gallery. Leave the tops open.
  for(let x of [212.954,279.871]){
   const c=x-s.x;
   for(let i=-1;i<=1;i++){
    const u=c+i*6.169;
    for(let k of [-1,1]){
     s.box(u,18.977,z+k*5.733,.215,6.072,.218,0x76858c);
     s.box(u,16.137,z+k*5.733,.492,.41,.547,0x9a9490);
     brace(s,[u,20.51,z+k*5.711],[u,21.961,z+k*4.345],.064,0x8a9596,5)
    }
    s.box(u,22.012,z,.284,.272,11.761,0x70838a);
    for(let t of [-1,1])s.f.box(...s.v(u,22.012+t*.139,z),.383,.039,11.84,0x9da6a6,0)
   }
   for(let k of [-1,1]){
    s.box(c,22.038,z+k*5.729,12.673,.213,.251,0x80939a);
    s.f.box(...s.v(c,20.578,z+k*5.727),12.416,.114,.114,0x95a3a5,0)
   }
   s.box(c,16.015,z,13.171,.195,10.202,0xbcb7b1);
   for(let i=-3;i<=3;i++)s.f.box(...s.v(c+i*1.847,16.119,z),.049,.032,10.196,0x8b847d,0)
  }
  for(let x of [201.465,241.37,265.345,296.853]){
   const X=x-s.x;
   s.box(X,16.207,z,5.933,.621,5.436,0xb0a99c);
   s.box(X,16.535,z,5.762,.103,5.189,0x9e9992);
   for(let a of [-1,1])s.f.box(...s.v(X,16.611,z+a*2.553),5.889,.097,.179,0xd3cdc0,0)
  }
  for(let x of [192.138,252.773,307.748])s.box(x-s.x,16.031,z,.559,.311,14.918,0x675f5a);
  s.box(185.038-s.x,16.019,z,26.173,.168,14.488,0x595452);
  this.ribbon(s,40,z,239,z,3.984,0xc4bcb2)
 },
 pave(s,x,z,w,d,col,bias=.057){
  const pt=(u,v)=>{
   const [a,b]=s.pt(u,v);return [a,height(a,b)+bias,b]
  };
  s.tops.quad(pt(x-w*.5,z-d*.5),pt(x-w*.5,z+d*.5),pt(x+w*.5,z+d*.5),pt(x+w*.5,z-d*.5),col,1,1,s.i)
 },
 garden(s){
  const cx=s.x<100?-.863:1.601;
  for(let j=0;j<4;j++){
   const z=(j-1.5)*6.852;
   for(let k=-1;k<=1;k++){
    const x=cx+k*6.67;
    if(Math.abs(s.x+x-99)<12.6)continue;
    const y=height(...s.pt(x,z))-s.base;
    this.pave(s,x,z,6.391,6.411,j%2?0x829653:0x79924c,.076);
    if(k)planted.push([...s.pt(x,z),81+((j*11+k*7+11)%42),1]);
    else if(j%2===0){
     for(const v of [-1,1])s.box(x+v*.757,y+.212,z,.127,.438,.644,0x4b5052);
     for(let n=-2;n<=2;n++)s.box(x,y+.475,z+.122*n,2.21,.074,.104,0x9a7454)
    }
   }
  }
 },
 northFabric(s,one,w,d,h){
  const pale=0xc3c4be,frame=0xaeb6b7,rib=0x4b5862,post=0xd5d4cb;
  const path=ValleyLayout.northOutline(one,w,d);
  const roof=(x,z,w,d,c)=>s.f.box(...s.v(x,h+.182,z),w,.302,d,c,0);
  s.mass(path,-2.977,h+2.977,s.b.l,one?0xc8dff2:0xaacbe3,0x989d9e,2);
  for(let i=0;i<path.length;i++){
   const [x,z]=path[i],[u,v]=path[(1+i)%path.length];
   const length=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x);
   s.f.box(...s.v((x+u)/2,h+.422,(z+v)/2),length+.251,.774,.337,pale,-a)
  }
  const ranges=one?[[-w,-15.993],[15.993,w]]:[[-w,-46.48],[-14.62,14.62],[46.48,w]];
  for(const [l,r]of ranges){
   const x=(l+r)*.5,q=Math.sign(x)||1;
   s.block(x-q*1.62,.49,8.493,29.617,h+.022,1.449,0,0xa9aea8,0xc8c5b9);
   s.block(x+q*.387,one?10.763:-11.137,11.064,8.443,h+1.461,1.473,0,0x989e9f,0xcdcbc2);
   for(let k=0;k<3;k++){
    const u=x+q*(5.776+k*2.414);
    s.box(u,h+.541,-.834,1.637,1.099,19.833,0x7c8b92);
    s.box(u,h+1.175,-.834,1.686,.222,19.812,0xbec3c1)
   }
   const bank=one?-18.918:17.279;
   for(let j=-3;j<=3;j++){
    const z=bank+j*1.737;
    roof(x,z,20.129,1.526,0x47545b);
    s.box(x,h+.622,z,19.781,.673,.833,0xb0b6b5);
    s.box(x,h+1.013,z,19.825,.184,.856,0xd2d0ca)
   }
   for(let k=-3;k<=3;k++){
    const v=(r-l)*(k/7)+x;
    for(let j=0;j<=9;j++){
     const y=h*(j+.5)/10;
     s.f.box(...s.v(v,y,-d-.417),.861,h/10-.309,.981,(j+k)%4?frame:0x929fa8,0);
     if(quality)s.f.box(...s.v(v-.63,y,-d-.006),.127,h/10,.391,rib,0)
    }
   }
  }
  // The openings on opposite sides are recessed through the entire
  // height of the upper floors. Continuous horizontal bands turn inwards.
  for(const u of one?[0]:[-30.55,30.55]){
   const p=setAxis(s,u,one?-.416:.261,one?PI:0),z=one?26.584:25.327,w=one?15.993:15.93;
   for(const q of [-1,1]){
    const wall=setAxis(p,q*w,.5*z,q>0?PI*.5:-PI*.5);
    for(let i=-4;i<=4;i++){
     const ux=i*2.798;
     wall.box(ux,h/2,.187,.227,h,.512,0x6e777a);
     if(Math.abs(i)%3===1)wall.box(ux+.674,h/2,.287,.81,h,.772,frame)
    }
    for(let n=0;n<=10;n++)wall.box(0,n*h/10-.051,.153,z-.214,.343,.581,rib);
    wall.box((q>0?-1:1)*z*.45,h/2,.381,1.69,h,.838,0x9aa6ab)
   }
   if(one){
    this.pane(p,0,.042,31.254,.064,h-.411,9,10,0xb6ccdc);
    for(let j=0;j<=10;j++)p.box(0,h*j/10,.127,31.708,.361,.376,0x566675);
    for(let k=-4;k<=4;k++)p.box(k*3.486,h*.5,.127,.135,h,.424,frame);
    for(let q of [-1,1]){
     this.ribbon(p,q*12.031,.116,q*12.031,37.838,4.679,0xaaaaa1,.08);
     for(let j=0;j<3;j++)this.stake(p,q*8.298,8.68+7.419*j,78+j*7,true)
    }
    this.ribbon(p,0,.101,0,37.971,5.772,0xb3b4ad,.079);
    for(let k=-4;k<=4;k++)roof(k*3.494,12.283,3.471,18.971,0xb7b8b2)
   }else{
    for(let k=-6;k<=6;k++){
     const x=u+k*2.31;
     s.box(x,h*.5,.504,.138,h,.614,0x345468)
    }
    for(let j=1;j<=10;j++)s.box(u,j*h/10-.142,.383,31.811,.406,.721,rib);
    for(let j=0;j<7;j++)for(let k=-5;k<=5;k++){
     const v=8.906+j*3.117,x=u+2.779*k;
     this.pave(s,x,v,2.783,3.124,k%3?0xb8b5ac:0xacaca2,.083)
    }
    for(let q of [-1,1]){
     const x=u+q*10.573;
     for(let j=0;j<3;j++){
      const z=12.46+5.398*j;
      this.pave(s,x,z,2.116,2.117,0x66723f,.099);
      this.stake(s,x,z,60+j*8,true)
     }
     for(let k=-2;k<=2;k++)this.ribbon(s,u+q*6.841+.232*k,8.431,u+q*6.841+.232*k,26.113,.091,0x797873,.104)
    }
    for(let k=-3;k<=3;k++){
     const x=u+4.031*k;
     roof(x,-12.194,3.978,21.192,0x596269);
     for(let j=0;j<9;j++){
      const z=-22.114+j*2.527;
      s.f.box(...s.v(x,h+.481,z),3.886,.348,1.26,0x9a9d96,0);
      s.f.box(...s.v(x,h+.678,z),3.752,.086,.832,0xb7b7ad,0)
     }
    }
   }
  }
  for(let side of [-1,1]){
   for(let j=0;j<16;j++){
    const z=-d+.416+j*(2*d-2.227)/15;
    s.box(side*(w+.33),h/2-.784,z,.997,h+1.692,j%4===1?.793:1.342,frame);
    if(quality)s.box(side*(w+.383),h*.5,z+.821,.929,h+.03,.129,0x78888f)
   }
   for(let i=0;i<=10;i++)s.box(side*(w+.19),h*(i/10),-.766,.624,.184,d*2-1.246,rib)
  }
  const lane=one?30.947:30.967;
  // Pale stone aprons below the office fingers. The central street and
  // the original drive graph remain at grade.
  for(let k=0,n=Math.ceil(2*w/2.476);k<n;k++){
   const x=(k+.5)*2*w/n-w;
   this.pave(s,x,lane,2*w/n+.006,8.19,k%5===0?0xb0b0a6:0xc4c4b8,.064)
  }
  for(let [l,r]of ranges){
   for(let j=0;j<4;j++){
    const x=l+(j+.5)*(r-l)/4;
    if(one&&Math.abs(x)<19)continue;
    this.stake(s,x,37.079,72+7*(j%3),true);
    this.pave(s,x,37.079,2.421,2.516,0x889454,.066)
   }
  }
  if(one){
   // A low flat canopy between the two groups. Thin columns are
   // placed outside the gap and the north-south walkway.
   const x=53.946,z=14.164;
   this.ribbon(s,x,-34.621,x,40.32,6.541,0xb3b5b0,.075);
   this.ribbon(s,43.474,z,64.885,z,9.127,0xbcb9ad,.079);
   s.box(x,6.813,z,19.178,.669,8.599,0x9ea8a7);
   s.box(x,7.143,z,19.321,.197,8.795,post);
   for(let j=-3;j<=3;j++)s.box(x,7.272,z+1.192*j,18.315,.122,.996,0x7f9b9e);
   for(let a of [-1,1]){
    for(let q of [-1,1]){
     s.box(x+a*5.747,2.969,z+q*3.649,.474,7.022,.641,post)
    }
    s.box(x+5.747*a,6.289,z,.638,.688,8.018,post)
   }
  }
 },
 north(s,w,d){
  const h=s.b.h,one=s.b.id==='wv-n1',zinc=0x9da5a6,frame=0xd0cabe,dark=0x3d4b57;
  this.northFabric(s,one,w,d,h);
  const bays=one?1:2;
  const center=i=>one?0:(i-.5)*61.1;
  for(let i=0;i<bays;i++){
   const x=center(i),r=one?15.991:15.421,lo=one?33.688:47.111,front=one?d:1.678;
   s.box(x,lo/2,front-.868,2*r,lo,.689,dark);
   this.pane(s,x,front-.5,r*2-.14,7.754,lo-1.672,one?8:6,one?5:8,0xe8edff);
   s.box(x,lo-1.489,front-.498,2*r-.061,2.678,.093,0x172334);
   s.box(x,lo-.396,front-.081,2*r+.71,.67,1.43,0x1d2834);
   for(let k=-2;k<=2;k++)s.box(x+k*r*.408,lo-1.461,front-.321,.799,2.779,.892,0x828383);
   for(let u=-r;u<r+.021;u+=r/10)s.box(x+u,lo*.52+2.603,front-.362,.089,lo-9,.196,dark);
   for(const y of [7.668,16.696,25.637])s.box(x,y,front-.238,r*2,.224,.682,0x354455);
   s.box(x,3.927,front-.38,r*1.686,8.8,1.748,0x223b44);
   this.pane(s,x,front+.529,17.243,.27,7.94,5,2,0xb3d8df);
   for(let n=-3;n<=3;n++)s.box(x+2.731*n,3.95,front+.695,.119,7.909,.191,zinc);
   s.box(x,8.271,front+2.74,22.832,.258,6.351,0x7ea4a9);
   for(let n=-6;n<=6;n++)s.box(x+n*1.822,8.013,front+2.764,.091,.279,6.362,0x586673);
   for(const a of [-1,1])s.box(x+a*8.123,3.895,front+4.913,.481,8.299,.48,0xc1c5bc);
   s.box(x,3.695,front+.871,14.412,.402,.569,0xa7abac);
   for(let k=0;k<3;k++){
    const y=height(...s.pt(x,front+7.941))-s.base+.306-.103*k;
    deckSlab(s,x,front+(k===0?3.582:7.085+(k-1)*.453),19.832,k===0?6.721:.46,y,.493,0xc2bfb7)
   }
  }
  // Alternating widths and split fins, with a deep unobstructed entrance bay.
  const count=one?21:35,step=2*w/count;
  for(let n=0;n<count;n++){
   const x=-w+(n+.5)*step;
   if(!one&&Math.abs(Math.abs(x)-30.55)<15.95)continue;
   const inset=one&&Math.abs(x)<15.38;
   const y=inset?33.614:-1.72;
   for(const side of [-1,1]){
    const a=n%3===1?1.34:.936,b=side<0?(n%2?.703:1.245):n%2?1.514:.524;
    const X=x+(side<0?-.667:.689),H=h-y;
    s.box(X,(h+y)*.5,d+.043,b,H,a,side>0?frame:0xbebcb9);
    if(H>20)for(const k of [1,2,3,4])s.box(X,y+H*k/5,d+.052+a*.5,b+.017,.051,.033,0x878b8c)
   }
  }
  if(!one)return;
  s.sign('PML',19.877,46.144,d+1.121,4.997,2.134,'#eef8ff');
  s.sign('紫金山实验室',33.169,45.961,d+1.122,16.18,2.965,'#f0f8ff');
  for(let u of [-1,1]){
   const X=23.637;
   brace(s,[X+u*1.495,44.995,d+1.082],[X,47.162,d+1.099],.19,0x258fc4,6);
   brace(s,[X+u*1.495,44.966,d+1.099],[X,44.966,d+1.098],.168,0x1073a9,6)
  }
  // Pairs of dark inlays and a transverse crossing, seen at eye level.
  for(let [a,b] of [[31.165,39.71],[47.017,94.248]]){
   const N=Math.ceil((b-a)/2.327);
   for(let j=0;j<N;j++){
    const z=lerp(a,b,(j+.5)/N);
    for(let k=-4;k<=4;k++)this.pave(s,k*2.444,z,2.446,(b-a)/N+.002,
      [0xcdcbc6,0xc4c4c0,0xc8c7c2,0xc7c6c5][(j*7+k+8)%4],.073)
   }
   for(let k=-4;k<=4;k++){
    if(!k)continue;
    const x=k*2.549;
    for(let t of [-1,1]){
     const u=x+t*.26;
     this.ribbon(s,u,a,u,b,.094,0x54595a,.097)
    }
    this.ribbon(s,x,a,x,b,.418,0x979797,.098)
   }
   if(a>40)for(let q of [-1,1])for(let k of [-1,1]){
    this.ribbon(s,q*(2.56+k*.261),75.574,q*(4.86+k*.261),77.08,.114,0x575f61,.116);
    this.ribbon(s,q*(4.86+k*.261),77.08,q*(5.06+k*.261),94.131,.114,0x575f61,.116)
   }
  }
  for(let side of [-1,1]){
   for(let j=0;j<8;j++){
    const z=50.862+j*5.517,x=side*10.081,y=height(...s.pt(x,z))-s.base;
    this.pave(s,x,z,1.596,1.57,0x888881,.121);
    this.pave(s,x,z,1.42,1.39,0x696959,.13);
    this.stake(s,x,z,69+(j*7+5)%17,true);
    if(j%2===0)this.stake(s,side*15.954,z+1.027,89+(j*5)%19,true);
    if(j%2){
     s.post(x+side*1.986,y+.354,z-2.463,.093,.743,0x4b5250);
     s.post(x+side*1.986,y+.643,z-2.463,.101,.092,0xfff3ce)
    }
   }
  }
  // The freestanding ring and the water table sit on opposite sides
  // of the mapped east-west access street. Water is contained in a
  // raised basin, not a second lake over the roadway.
  const z=36.689,y=height(...s.pt(0,z))-s.base;
  s.box(0,y+.287,z,5.124,.438,1.296,0x8c9298);
  s.box(0,y+.643,z,4.773,.365,1.177,0xeee9de);
  const arc=(t,r)=>[r*Math.sin(t)+.327,y+2.262+r*Math.cos(t),z];
  for(let n=0;n<39;n++){
   let a=-.844+n*.118,b=a+.118;
   for(let k of [0,1])brace(s,arc(a,1.426-k*.325),arc(b,1.426-k*.325),k?.135:.205,k?0x6e9cbb:0xe5e6de,6)
  }
  for(let j=0;j<32;j++)brace(s,arc(j*tau/32,.495),arc((j+1)*tau/32,.495),.161,0xe2e3e0,6);
  s.box(-.164,y+1.191,z+.203,3.286,.557,.641,0xdbdedf);
  const centerZ=63.662,base=height(...s.pt(0,centerZ))-s.base,r=1.72,l=8.263;
  const oval=radius=>Array.from({length:34},(_,k)=>{
   const a=(k%17)*PI/16;
   return [Math.cos(a)*radius,centerZ+(k<17?1:-1)*(l+Math.sin(a)*radius)]
  }).map(([x,v],k)=>[k<17?x:-x,v]);
  const edge=oval(r);
  recordPrism(s,edge,base-.101,base+.741);
  for(const [w,lo,hi,color]of [[r+.192,.051,.123,0x686c69],[r,.103,.389,0x303c3e],[r-.237,.375,.416,0xf2e8cf],[r-.571,.407,.715,0x1d2e32]]){
   const rim=oval(w);
   s.belt(rim,rim,base+lo,base+hi,color);
   s.cap(rim,base+hi,color)
  }
  s.cap(oval(r-.639),base+.727,0x325d66);
  for(let q of [-1,1])for(let j=0;j<89;j++){
   const z=centerZ+(j/88-.5)*l*2;
   s.f.box(...s.v(q*(1.313+.068*Math.cos(j*4)),base+.421,z),.123,.058,.139,[0xece7da,0xd9d2be,0xe7dfcd][j%3],j*2.381)
  }
  for(let k=-6;k<=6;k++){
   const z=centerZ+1.316*k;
   s.post(0,base+.752,z,.068,.086,0xd2c9ad);
   for(let i=0;i<3;i++){
    const a=(i-1)*.044;
    brace(s,[0,base+.755,z],[a,base+.909+.065*Math.cos(k),z-a],.012,0xecf9fa,4);
    brace(s,[a,base+.909+.065*Math.cos(k),z-a],[a*2.37,base+.724,z-a*2.733],.013,0xd3e5df,4)
   }
   s.band(0,z,.136,.159,base+.739,base+.739,0x94babd,10);
   s.band(0,z,.301,.321,base+.736,base+.736,0x688d94,15)
  }
 },
 // A shorter, dark-topped return between the two southeastern bars.
 // Position is relative to the ends of the two roofs in the air photos.
 // Keep the model's north-south service lane and garden walk open below.
 eastReturn(root){
  const s=setAxis(root,33.694,22.934),w=18.164,d=10.306,lo=5.574,hi=14.413;
  const sand=0xc4b5a5,reveal=0x8d816e,iron=0x647483,wall=0xb5ada2;
  s.block(0,0,2*w,2*d,lo,hi-lo,0,wall,0x4f4e4a);
  s.box(0,lo-.182,0,2*w+.506,.416,2*d+.526,0xc5c6bd);
  // Two recessed ends engage the long wings above the existing ground floors.
  for(const sign of [-1,1]){
   const len=sign<0?6.677:9.07,cx=sign*(w+len*.5-.195);
   s.block(cx,-1.262,len,9.494,5.886,8.258,2,0xc4daea,0x565756,2);
   for(const v of [5.948,10.075,14.153])s.box(cx,v,-1.262,len+.153,.358,9.683,sand);
   for(const side of [-1,1]){
    for(let i=-2;i<=2;i++)s.box(cx+i*(len/4-.133),9.989,-1.262+side*4.823,.128,8.274,.214,iron)
   }
   const t=setAxis(s,0,0,sign===1?0:PI);
   for(let i=-6;i<=6;i++){
    const u=i*2.664;
    t.box(u,10.246,d+.128,.591,8.497,.375,i%3===0?sand:0xbaac9c);
    if(i===6)continue;
    for(let j=0;j<2;j++){
     const x=u+1.332,y=6.688+j*4.106;
     t.box(x,y+1.087,d+.106,2.003,2.419,.158,0x567082);
     this.pane(t,x,d+.194,1.916,y-.018,y+2.184,1,1,0xc8e0e7);
     for(const dx of [-.923,0,.923])t.box(x+dx,y+1.135,d+.24,.064,2.279,.116,0x42515c);
     t.box(x,y+1.682,d+.249,1.886,.062,.143,0x41505d);
     t.box(x,y-.154,d+.261,2.106,.116,.52,sand)
    }
   }
   for(let y of [5.886,10.126,14.171])t.box(0,y,d+.159,2*w+.619,.334,.575,reveal);
   const x=sign<0?-14.365:17.35,W=sign<0?7.69:1.753;
   s.box(x,1.87,0,W,7.516,19.616,0x8f877b);
   s.box(x,.568,0,W+.086,1.742,19.687,0x73716b);
   for(let y of [-1,1]){
    s.box(x,2.927,y*9.862,W-.414,3.074,.211,iron);
    s.box(x,4.637,y*9.962,W-.215,.146,.74,sand);
    if(sign<0)for(let i=-3;i<=3;i++)s.box(x+i*1.081,2.941,y*9.996,.08,3.201,.145,0xb8bbb3)
   }
  }
  for(const v of [-8.566,0,8.566]){
   s.box(2.876,2.032,v,.873,7.342,.79,0xaa9b86);
   s.box(2.876,4.932,v,1.616,.521,1.049,0xb7aaa0);
   s.box(2.876,.286,v,1.009,1.176,.923,0x686760)
  }
  // Carry the hardscape under the lobby without painting over the two-way drive.
  this.ribbon(s,-20.73,-.159,6.851,-.159,22.05,0xb7b3a8,.078);
  this.ribbon(s,13.963,-.159,21.15,-.159,22.05,0xb7b3a8,.078);
  for(let x of [-9.95,2.903,15.59])this.ribbon(s,x,-11.057,x,10.72,.232,0x847d71,.092);
  for(let j=-2;j<=2;j++)for(const u of [-5.673,10.47]){
   s.box(u,5.173,j*3.712,2.719,.102,.313,0x545752);
   s.box(u,5.107,j*3.712,2.446,.036,.159,0xffedcc)
  }
  // Dark flat roof, pale coping, short runs of rooftop plant.
  for(let q of [-1,1]){
   s.box(q*(w-.162),hi+.279,0,.297,.61,d*2,0xada9a0);
   s.box(0,hi+.278,q*(d-.137),2*w,.636,.273,0xaaa291);
   s.box(0,hi+.583,q*(d-.137),2*w+.037,.081,.311,0xd3d4cd)
  }
  s.box(0,hi+.067,0,2*w-.485,.108,2*d-.432,0x4a4a46);
  for(let i=-3;i<=3;i++)s.box(i*4.57,hi+.129,0,.062,.014,2*d-.51,0x565755);
  for(let i=-1;i<=1;i++){
   roofUnit(s,4.152,-5.416+i*2.883,hi+.126,2.831);
   s.box(6.308+i*.43,hi+.466,2.372,.266,.37,6.863,0xa7a799)
  }
  for(let i=-1;i<=1;i++)s.box(2.996,hi+.435,4.955+i*.389,6.763,.301,.264,0x999c9d);
  const lane=(x,z,X,Z,W,c)=>this.ribbon(s,x,z,X,Z,W,c,.133);
  lane(-24.111,-12.139,6.672,-12.139,2.511,0xb6b6aa);
  lane(-24.148,12.307,6.671,12.307,2.835,0xc9c6b9);
  // The continuous west path through this bay is in quadGarden.
  // A second longitudinal strip would bury its kerb and cross the tiles.
  this.ribbon(s,-.639,-11.38,-.639,11.582,4.399,0xb3aea4,.086);
  root.b.method='南排两栋科研楼之间的深色屋面及短连接段按航拍建模。高度、内部构造与架空车道为估计，保留原路网。'
 },
 // The west elevations can be read from two obliques. Use the roof ends
 // to locate each projection, relative to the existing walk-through bay.
 // The dish building has a long uninterrupted bank ABOVE three short ones.
 westBays(s,w){
  const south=s.z>1800,outer=s.x===319,centre=!outer&&s.x!==181;
  const stone=0xc0ac9d,glass=0x314858,trim=0xeee6da,sub=0xb4a493;
  const edge=south?[-50,55]:[-58.5,49.5],upper=12.877,lower=4.112;
  const layouts=south?(
   centre?[[-26.94,17.418,9],[25.075,44.236,5]]:
    outer?[[-49.436,-29.862,5],[-12.596,17.071,7]]:
     [[-41.059,-21.046,5],[-12.568,7.828,5],[14.935,35.582,5]]
  ):centre||outer?[[-49.642,-31.364,5],[-22.409,-4.112,5],[4.235,22.613,5]]:
    [[-37.391,-18.112,5],[-9.377,10.53,5],[18.896,39.015,5]];
  const low=south?(
   centre?[[-26.94,-9.792,5],[5.396,17.418,3],[25.075,44.236,5]]:
    outer?[[-12.596,-5.203,3],[5.124,17.071,3]]:
     [[-41.059,-21.046,5],[14.935,35.582,5]]
  ):[layouts[0],layouts[2]].map(([a,b,n])=>[a<0?a:Math.max(a,5.095),b,n]);
  const box=(z,y,depth,len,H,D,c)=>s.f.box(...s.v(-w-depth,y,z),D,H,len,c,-s.angle);
  // Keep shallow window trim out of the pedestrian collision set.
  const slit=(z,y,a,b,deep=false)=>{
   box(z,y,.047,a+.167,b+.179,.127,0x897364);
   box(z,y,.119,a,b,.066,deep?0x293542:0x394755);
   box(z,y-b*.5+.579,.172,a,.053,.054,0x8f9793);
   box(z,y-b*.5-.031,.119,a+.275,.089,.318,0xd4c2ae);
   if(deep)box(z,y+.274,.169,a,.051,.048,0x829299)
  };
  const contains=(rows,z,margin=.445)=>rows.some(([a,b])=>z>a-margin&&z<b+margin);
  // Top and bottom coincide only in parts. Behind the open storey is a
  // row of much smaller lights, recessed lintels and exposed stonework.
  let index=0;
  for(let z=edge[0]+1.766;z<edge[1]-1.507;z+=2.832,index++){
   const w0=index%4===2?.87:.592;
   if(south&&centre&&z>17.09&&z<25.649)continue;
   if(!contains(layouts,z,.938))slit(z,15.505,w0,1.934);
   if(!contains(low,z,.974)&&Math.abs(z)>5.275)slit(z,6.677,w0,2.226);
   if(index%4!==1||!contains(layouts,z))slit(z,10.955,index%4===0?.518:.707,2.08);
   if(index%2&&z<edge[1]-1.896){
    const lowEdge=Math.abs(z)<4.23?4.781:.118;
    box(z+.915,(lowEdge+18.982)/2,.013,.023,18.982-lowEdge,.032,0x968477)
   }
  }
  for(let y of [5.224,9.405,13.558,17.905]){
   box((edge[0]+edge[1])*.5,y,.019,edge[1]-edge[0]-.091,.029,.025,0xa59080)
  }
  if(south&&centre){
   // Three close vertical reveals between two banks, with a higher pair
   // by the stair landing. The letter on the corner plate is illegible.
   for(let i=0;i<3;i++){
    const z=19.071+1.837*i;
    box(z,8.139,.095,.735,7.657,.174,0x293440);
    for(let k=1;k<7;k++)box(z,4.228+k*1.12,.191,.771,.079,.079,0x988578)
   }
   for(let z of [20.117,21.445])slit(z,15.732,.71,2.446,true);
   box(52.97,15.497,.078,1.29,1.203,.128,0xdbc0a8);
   box(52.97,15.512,.149,1.076,.987,.057,0x9a7262);
   box(50.515,9.506,.067,.112,18.994,.117,0xd6c1b2)
  }
  // The blades are actual fins. Alternating warm infill panels, blue
  // glazing and pale edge beams remain distinct in a distant view.
  const shade=(a,b,n,base)=>{
   const len=b-a,z=(a+b)*.5,over=2.372,ht=4.945,mid=base+ht*.5;
   s.box(-w-1.017,mid,z,2.033,ht-.311,len,glass);
   for(const y of [base+.365,base+ht-.361]){
    s.box(-w-1.192,y,z,2.464,.726,len+.17,trim);
    box(z,y-.366,2.4,len+.174,.073,.139,0x9b9189)
   }
   box(z,base+ht+.04,1.206,len+.194,.117,2.445,0x78665d);
   box(z,base+ht+.105,1.038,len-.123,.053,1.799,0x5a5150);
   for(let u of [a,b]){
    box(u,mid,1.003,.089,ht-.316,2.123,stone);
    box(u,mid,2.171,.144,ht-.59,.426,0x545d61)
   }
   const widths=Array.from({length:n},(_,i)=>i%2?4:n===9?7:6);
   const count=widths.reduce((a,b)=>a+b,0),pitch=len/count;
   let k=0;
   for(let i=0;i<n;i++){
    const cells=widths[i],panel=(i%2)===1,span=cells*pitch,c=a+k*pitch+span*.5;
    if(!panel){
     this.pane(s,-w-2.07,c,span,base+.639,base+4.33,span/3.78,.99,0xdff7ff,PI*.5);
     box(c,base+1.404,2.089,span,.068,.069,0x85999e);
     box(c,base+3.806,2.076,span,.052,.063,0x96abb4)
    }
    for(let j=0;j<cells;j++,k++){
     const u=a+k*pitch,off=u+pitch*.5;
     if(panel)box(off,mid,2.079,pitch+.006,3.559,.064,[0xc08c77,0xc79983,0xaf7d6f,0xce9e87][(i+j)%4]);
     else{
      box(off,mid,2.051,pitch-.02,3.544,.026,[0x548196,0x6d91a2,0x456d87,0x789bab,0x50788a][(j+i+3)%5]);
      if(j===1||j===4)box(off,base+3.956,2.121,pitch*.89,.406,.047,0x83a4b9)
     }
     s.f.box(...s.v(-w-over+.099,mid,u),.509,3.644,j?.079:.113,
      panel?0x8b6658:j%3?0x9babb1:0xc2cccd,-s.angle+.205)
    }
   }
   for(let u of [a+.116,b-.116])box(u,mid,2.273,.076,3.544,.523,0xaca69f)
  };
  for(const [a,b,n]of layouts)shade(a,b,n,upper);
  for(const [a,b,n]of low)shade(a,b,n,lower);
  // A shadow gap below the top coping and the small service railing
  // visible along the end of the dish roof in the west photograph.
  box((edge[0]+edge[1])*.5,19.279,.112,edge[1]-edge[0]+.165,.16,.265,0xd6c6b6);
  if(south&&centre){
   for(const [x,z,len]of [[-8.156,45.438,16.1],[8.185,43.781,19.347]]){
    for(let j=0;j<=6;j++)box(z-len/2+j*len/6,20.313,-w-x,.055,1.903,.066,0xafbab8);
    for(const ht of [20.262,21.28])box(z,ht,-w-x,len,.059,.067,0xc3c8c5)
   }
   for(let k=-4;k<=4;k++)box(53.49,20.336,-w-k*1.996,.066,1.888,.057,0x949f9e);
   for(const y of [20.251,21.265])box(53.513,y,-w,.066,.055,16.372,0xc4c8c8)
  }
 },
 wing(s,w,d){
  // Keep the two through walks, outside entry doors and road approaches
  // fixed. Measure the inner ends from the transverse openings instead.
  const depth=d,origin=s.z;
  s=setAxis(s,0,(origin>1800?1861.5:1732.5)-origin);
  const shift=origin-s.z,reach=dir=>depth+shift*dir;
  d=reach(origin>1800?1:-1);
  const h=s.b.h,south=s.z>1799,face=south?1:-1,stone=0xc1aea0,cream=0xece4d5,shale=0x475159;
  // Four occupiable bands. The ground-floor break goes right through to
  // the next garden. The dark glazed end is cantilevered over a lobby.
  const soffit=4.713,gap=4.171,cut=4.22;
  const outer=s.x===319;
  s.block(0,shift,2*w,2*depth,soffit,h-soffit,0,stone,outer?0x534f4e:0xc6beb1);
  s.box(0,soffit-.071,shift,2*w,.152,depth*2,0xa59b90);
  for(let r of [-1,1]){
   const n=reach(r)-(r===face?cut:0),len=n-gap;
   s.block(0,r*(n+gap)*.5,2*w,len,-3,soffit+3,0,stone,0);
   s.box(0,-.522,r*(gap+.39),w*2+.083,.977,.779,0x777678);
   this.pane(s,0,r*(gap-.021),w*2-.07,.11,4.172,5,1,0x9ba6ad,r<0?0:PI,6);
   s.box(0,4.446,r*3.997,w*2+.189,.619,.401,0xb5a591);
   for(let side of [-1,1]){
    s.box(side*(w+.069),1.424,r*gap,.362,6.222,.416,0xad9d92);
    s.box(side*w*.966,2.179,r*(gap-.25),.181,4.714,.177,0xd4cdc1)
   }
  }
  for(let i=-4;i<=4;i++)s.box(i*2.128,4.525,0,.171,.062,1.359,0xfcf7d7);
  // Face the approaching pedestrian with three storeys behind a deep,
  // continuous masonry reveal. Refer to the lab's A1 end-on photograph.
  const f=face,z=f*d;
  const bar=(x,y,q,a,b,t,c)=>s.box(x,y,z+f*q,a,b,t,c);
  bar(0,12.113,.122,2*w-1.46,13.694,.217,0x525359);
  for(let k of [-1,1]){
   bar(k*(w-.499),12.006,.621,1.042,14.828,1.276,stone);
   bar(k*(w-1.019),11.976,.651,.084,12.729,1.213,0x86786f);
   bar(k*(w-1.031),2.236,-cut+.181,.177,5.23,.457,shale)
  }
  for(const y of [5.155,h-.529])bar(0,y,.54,w*2+.028,1.084,1.153,stone);
  // A1 has a pale spandrel over a darker guard, a bank of small
  // outward-tilting lights and three thin sunshades between floors.
  const faceWidth=2*w-2.152,pitch=faceWidth/16;
  const mullion=0x46545c;
  const fillet=(x,y,depth,W,H,D,col)=>s.f.box(...s.v(x,y,z+f*depth),W,H,D,col,-s.angle);
  for(let j=0;j<3;j++){
   const y=5.721+j*4.126;
   this.pane(s,0,z+f*.252,faceWidth,y,y+4.111,4.72,1,0xc9e5f4,f>0?0:PI);
   fillet(0,y+.627,.309,faceWidth,j?.995:.483,.091,j?0xa5c3d0:0x58727f);
   fillet(0,y+1.168,.408,faceWidth,.093,.217,mullion);
   for(let n=0;n<=16;n++){
    const x=(n-8)*pitch;
    fillet(x,y+2.022,.461,.061,4.105,.141,mullion);
    if(!j||n===16)continue;
    const X=x+pitch*.5;
    fillet(X,y+.584,.421,pitch-.046,.991,.061,
     [0x91b2bf,0xb2cdda,0x91b5c7,0x97bac7][(n+j*5)%4]);
    const top=[0x7497ac,0x6c8a9e,0x8ba9be,0x516d80,0x7a9cb6][(j*7+n*3)%5];
    if((n+2*j)%5!==0)fillet(X,y+3.011,.281,pitch-.086,1.728,.031,top);
    if(((n*11+7*j+9)%13)<4){
     for(let t=0;t<3;t++)fillet(X-pitch*.262+t*.134,y+2.346,.337,.097,2.143,.053,t%2?0x889397:0xb3bfc2)
    }
    if(!(j===2?[1,2,5,6,10]:[1,5,11,14]).includes(n))continue;
    fillet(X,y+2.729,.409,pitch-.063,.907,.135,0x1f2f38);
    fillet(X,y+3.187,.624,pitch-.067,.077,.663,0x4c555a);
    const points=[[-1,2.469,.979],[1,2.469,.979],[1,3.146,.49],[-1,3.146,.49]]
     .map(([q,v,d0])=>s.v(X+q*(pitch*.489-.024),y+v,z+f*d0));
    s.tops.quad(...points,0x53626c,1,1,s.i);
    s.tops.quad(...points.slice().reverse(),0x607785,1,1,s.i);
    fillet(X,y+2.426,.962,pitch-.027,.071,.122,0x353f46);
    for(const q of [-1,1])brace(s,[X+q*.47,y+2.437,z+f*.95],[X+q*.47,y+3.169,z+f*.474],.028,0x77868d,4)
   }
   for(let t=0;t<3;t++)fillet(0,y+3.979-t*.209,.862,faceWidth+.137,.082,1.062,t?0x41474b:0x626a6b);
   for(let k=-3;k<=3;k++)brace(s,[k*2.553,y+3.293,z+f*.381],[k*2.553,y+3.993,z+f*1.389],.034,shale,4);
   const guard=y+(j?1.172:.083);
   if(quality>0){
    for(let i=0;i<=112;i++)fillet(faceWidth*(i/112-.5),guard+.518,.451,.023,1.027,.039,i%7?0x7a8991:0x444e54);
    for(const h0 of [.077,1.026])fillet(0,guard+h0,.484,faceWidth,.055,.087,0x627077)
   }
  }
  for(const v of [5.286,18.687,19.162])fillet(0,v,1.137,2*w-.063,.026,.055,0x92887d);
  for(const x of [-1,1])fillet(x*(w-.047),12.125,1.29,.079,14.216,.093,0xd6cbaa);
  bar(3.816*f,1.747,-2.401,8.582,5.819,4.334,stone);
  bar(3.816*f,1.453,-.248,8.584,.158,.084,0x8c8378);
  bar(-w*f+.306*f,2.183,-2.301,.664,5.491,4.302,stone);
  bar(-4.7*f,1.744,-4.142,8.373,5.758,.343,shale);
  this.pane(s,-4.712*f,z-3.932*f,8.291,-1.278,4.351,2.31,1,0xa9c6d2,f>0?0:PI);
  for(let j=0;j<6;j++)bar(f*(-8.885+1.499*j),1.564,-3.813,.069,5.641,.198,shale);
  const y=height(...s.pt(-4*f,z))-s.base;
  bar(-4.851*f,y+.021,-1.911,8.637,.136,4.271,0xb4ac9d);
  bar(2.819*f,y+.851,.028,2.19,1.542,.346,0xb6ac99);
  bar(2.819*f,y+1.606,.04,2.253,.057,.392,0xd9c8a5);
  for(let x of [1.063,5.037,6.224]){
   fillet(x*f,3.327,-.168,.636,1.404,.152,0x77695e);
   fillet(x*f,3.319,-.076,.539,1.247,.074,0x33434d);
   for(let i=0;i<3;i++)fillet(x*f,3.272+i*.126,-.016,.534,.039,.082,0x9e998f)
  }
  for(let y0 of [1.23,3.878])fillet(-4.628*f,y0,-3.704,8.31,.078,.11,0x727978);
  // The lab portrait shows the east tower behind this end and a
  // raised strip of high windows. Only the east bar has that roof box.
  if(south&&s.x===319){
   const bay=11.342,L=5.914,x=.602;
   bar(x,h+1.923,-3.911,bay,3.846,L,0xc2b19e);
   bar(x,h+1.877,-.868,bay-2.072,1.589,.26,0x243743);
   bar(x,h+3.904,-3.894,bay+.284,.188,L+.492,0x666662);
   for(let i=-4;i<=4;i++)fillet(x+i*1.144,h+1.89,-.692,.085,1.532,.236,0x595e62);
   for(let i=-1;i<=1;i++){
    fillet(x+i*3.059,h+2.128,-.66,2.929,.604,.152,0x4f606c);
    fillet(x+i*3.059,h+2.429,-.461,2.937,.092,.469,0x343e41)
   }
   for(let v of [.588,1.626])fillet(x,h+v,-.449,bay-2.053,.069,.089,0xb6c6c7);
   for(let i=-21;i<=21;i++)fillet(x+.218*i,h+1.104,-.449,.033,1.022,.037,0xacbbbe)
  }
  this.westBays(s,w);
  // The top floors switch sides at the cross passage. The long shade
  // trays flank a short return, with slim vertical blades and opaque panels.
  for(const q of [-1,1]){
   const tray=(u,v,a,b,lo,hi,col)=>s.box(q*(w+(lo+hi)/2),v,u,hi-lo,b,a,col);
   for(let side of [-1,1]){
    const d=reach(side),start=gap+.617,end=d-(side===face?cut+.82:.986),span=end-start,c=side*(end+start)*.5;
    this.pane(s,q*(w+.047),c,span,1.92,4.069,span/4.38,.685,0xbcd6db,q>0?-PI/2:PI/2);
    tray(c,2.846,span,.131,.039,.163,0x889394);
    tray(c,4.064,span,.181,.038,.321,0x8b8681);
    for(let k=0;k<24;k++){
     const u=side*lerp(start,end,(k+.5)/24);
     tray(u,3.02,.075,2.219,.059,.157,0x869498);
     if((k+side+q+7)%9===1){
      tray(u+.523,2.267,1.05,.779,.176,.314,shale);
      tray(u+.523,2.7,1.133,.081,.111,.54,0x949595)
     }
    }
    if(q<0)continue;
    const inner=side*q>0?5.43:7.39,outer=d-(side===f?9.4:4.666),len=outer-inner;
    const off=side*(inner+outer)*.5;
    for(let k=0;k<16;k++){
     const u=side*lerp(gap+1.166,d-1.173,(k+.514)/16);
     for(let j=0;j<3;j++){
      if(j===1&&Math.abs(u)<outer||j===2&&k%7===5)continue;
      const Y=6.939+4.625*j,a=(k%4===3?.737:1.134);
      tray(u,Y,a,2.367,.004,.089,0x454d54);
      tray(u,Y-.263,a+.018,.084,.026,.129,0x909698);
      tray(u,Y-1.191,a+.293,.117,.069,.193,0xc9b9a8)
     }
    }
    const screened=(u,L,base,over,index)=>{
     tray(u,base+2.075,L,4.207,.001,over-.513,0x5b6365);
     this.pane(s,q*(w+over-.46),u,L-.092,base+.288,base+3.982,L/4,.949,0xd6ecfe,q>0?-PI/2:PI/2);
     for(let v of [base,base+4.241]){
      tray(u,v,L+.498,.769,-.028,over+.089,cream);
      tray(u,v-.376,L+.516,.054,.06,over+.111,0xa29e95)
     }
     const n=Math.ceil(L/.686),a=L/n;
     for(let k=0;k<=n;k++){
      const z=u+L*(k/n-.5),opaque=(k+index*7+side+q+18)%17<6;
      if(opaque&&k<n)tray(z+a*.5,base+2.119,a+.008,3.48,over-.42,over-.379,k%3?0xb38f7e:0xbba397);
      s.f.box(...s.v(q*(w+over-.191),base+2.109,z),.529,3.628,.104,opaque?0x685a53:k%3?0x869298:0xa1aeb5,-s.angle-.179*q)
     }
    };
    screened(off,len,9.351,1.736,0);
    const center=side*(d*.533+q*4.1),trayLen=10.44;
    screened(center,trayLen,side===q?13.614:5.081,2.015,1);
    for(let j=0;j<3;j++){
     const u=side*(d-1.417-j*1.578);
     for(let k=0;k<3;k++)tray(u,6.953+k*4.582,.639,2.226,.051,.122,0x575c62)
    }
   }
   if(q<0)continue;
   for(const y of [4.943,13.682]){
    const len=10.54;
    tray(0,y+2.162,len,4.374,0,1.818,0x61707c);
    this.pane(s,q*(w+1.853),0,len,y+.169,y+4.121,3,1,0xe4f1ff,q>0?-PI/2:PI/2);
    for(let j=-8;j<=8;j++)tray(j*.648,y+2.138,.098,3.697,1.871,2.326,0x899498);
    for(let j of [0,1])tray(0,y+j*4.266,len+.247,.751,-.031,2.4,cream)
   }
   tray(0,9.235,19.504,.626,.007,1.812,cream);
   tray(0,13.673,19.504,.623,.007,1.809,cream);
   tray(shift,h-.138,2*depth+.232,.291,.007,.24,0xd2c5b5)
  }
  this.roof(s,0,shift,h,2*w,2*depth,0xcbbbad,0);
  // The aerial distinguishes pale and dark roofs, transverse strips,
  // opposed service rooms and the banks of five fans on their inner sides.
  for(const pos of [-1,1]){
   const sg=pos*(s.x>200&&!outer?1:-1),u=sg*4.164;
   const z=pos*(south?(pos>0?31.63:36.58):(pos>0?36.114:33.587));
   const end=outer&&south&&pos>0;
   const cx=end?.152:u,cz=end?z+2.477:z;
   s.box(cx,h+1.312,cz,9.511,2.617,11.36,outer?0xb7a693:0xac9c8d);
   s.box(cx,h+2.67,cz,9.662,.178,11.603,0xc4bdb1);
   for(let j=-2;j<=2;j++){
    const x=sg*(2.131+j*2.518),v=cz-pos*10.459;
    s.box(x,h+.619,v,2.28,1.253,5.884,0xd2d3cf);
    s.box(x,h+1.231,v,2.326,.123,5.925,0xb4b8b6);
    // The fan openings remain visible from the oblique aerial even
    // when the fine guards disappear. Side vents face both walkways.
    for(const a of [-1,1]){
     const r=v+a*1.437;
     s.cap(s.ring(x,r,.846,12),h+1.342,0x454c52);
     s.post(x,h+1.414,r,.212,.106,0x879291);
     for(const k of [-1,0,1])s.box(x+.44*k,h+1.409,r,.043,.057,k?1.389:1.666,0x758189);
     s.box(x,h+.687,v+a*2.968,1.966,.712,.082,0x677277);
     s.box(x,h+.504,v+a*3.018,1.982,.066,.043,0xb6bdbb);
     s.box(x,h+.866,v+a*3.018,1.982,.066,.043,0xa9b1ae)
    }
    s.box(x,h+.567,v+pos*3.716,.346,.461,1.916,0x91a1a5);
    s.box(x,h+.826,v+pos*3.716,.321,.078,1.936,0xc2c9c8)
   }
   s.box(cx,h+.386,cz-pos*6.402,6.854,.79,1.936,0x949997);
   for(const q of [-1,1]){
    s.box(cx+q*4.756,h+1.467,cz,.116,1.68,3.316,0x5f6567);
    for(let j=-3;j<=3;j++)s.box(cx+q*4.828,h+1.468+.216*j,cz,.083,.056,3.341,0x9ea29d)
   }
   s.box(cx+sg*2.36,h+1.115,cz+pos*5.686,1.427,2.171,.169,0x575f64);
   for(const dx of [-3.251,3.251])s.box(cx+dx,h+.362,cz-pos*6.45,.423,.612,2.44,0xbcc1ba)
  }
  const v=south?-7.319:-4.34;
  if(!outer){
   s.box(0,h+.039,v,2*w-.769,.088,8.826,0x534e49);
   for(let q of [-1,1])s.box(0,h+.283,v+q*4.349,2*w-.746,.518,.207,0x938f86);
   s.box(0,h+.17,v,2*w-.77,.133,.847,0x827e75);
   s.post(-.632,h+.329,v,.394,.537,0xd8ded5)
  }else for(let z0 of [-36.84,-12.48,12.59,36.74])s.box(0,h+.067,z0+shift,2*w-.772,.136,.161,0x837c75);
  for(const a of [-1,1])s.box(-w*.858+a*.238,h+.227,-3,.279,.479,d*1.33,0xbbb9af);
  if(south&&s.x===249)for(let n=0;n<2;n++){
   const z=n?11.234:-15.872,centre=n?2.764:2.273;
   s.box(centre,h+.136,z,2.183,.286,2.641,0x928f88);
   s.post(centre,h+1.378,z,.171,2.619,0xe2e0d8);
   // Two offset white reflectors and their tilted feed supports, visible
   // over the middle roof only. The shallow backs catch the light from the west.
   const tilt=-.969,c=Math.cos(tilt),t=Math.sin(tilt),az=n?.612:.071;
   const dish=(u,y,v)=>[centre+u*Math.cos(az)-v*Math.sin(az),h+3.512+y,z+v*Math.cos(az)+u*Math.sin(az)];
   const ring=(r,lift=0)=>Array.from({length:24},(_,j)=>{
    const a=j*tau/24,u=r*Math.cos(a),rise=.117*r*r+lift;
    return dish(c*u-t*rise,t*u+c*rise,Math.sin(a)*r)
   });
   const belt=(A,B,col)=>{
    const hub=A[0].every((t,j)=>t===A[6][j]);
    for(let i=0;i<24;i++){
     const j=(i+1)%24;
     if(hub)s.tops.tri(s.v(...A[i]),s.v(...B[j]),s.v(...B[i]),col[i%col.length],undefined,s.i);
     else s.tops.quad(s.v(...A[i]),s.v(...A[j]),s.v(...B[j]),s.v(...B[i]),col[i%col.length],1,1,s.i)
    }
   };
   const p=[0,.524,1.067,1.758,2.284];
   for(let j=1;j<p.length;j++)belt(ring(p[j-1]),ring(p[j]),[0xf7f9f6,0xe0e9e8,0xe3ebeb]);
   for(let j=1;j<4;j++)belt(ring(p[j-1],-.056),ring(p[j],-.056),
    j===1?[0x81a4b5]:n?[0x699db5,0x6897ac]:[0x98b9c7,0xaeccd7]);
   belt(ring(2.284),ring(2.284,-.094),[0xe3ebe6]);
   const feed=dish(-t*1.879,c*1.879,0);
   for(let i of [0,8,16])brace(s,ring(1.988)[i],feed,.043,0xa2b1b7,4);
   brace(s,[centre,h+.954,z],[centre,h+3.501,z],.164,0xc4cfd1,6);
   for(let j of [-1,1])brace(s,[centre,h+.193,z+j*1.114],[centre,h+2.292,z],.082,0xd2d6cf,4);
   s.post(feed[0],feed[1],feed[2],.111,.293,0x577884)
  }
  if(south&&s.x===249)this.eastReturn(s);
  if(s.x===181)this.quadGarden(s,34,d,true);
  if(s.x>200&&!outer)this.quadGarden(s,south?28:23.011,d,false)
 },
 stake(s,x,z,size,blue=false){
  const y=height(...s.pt(x,z))-s.base;
  planted.push([...s.pt(x,z),size,1]);
  if(blue)s.post(x,y+1.113,z,.157,2.174,0x42858b);
  const r=blue?1.261:1.036;
  for(let j=0;j<3;j++){
   const a=2.0944*j+.452,dx=r*Math.cos(a),dz=r*Math.sin(a);
   brace(s,[x+dx,y-.065,z+dz],[x+dx*.058,y+1.902,z+dz*.058],.037,blue?0x86715b:0x594338,4)
  }
  s.post(x,y+1.753,z,.174,.083,0x626350)
 },
 ribbon(s,x,z,u,v,width,col,lift=.073){
  const len=Math.hypot(u-x,v-z),a=(v-z)*width*.5/len,b=(x-u)*width*.5/len;
  if(s.b.valley==='wing'){
   // The portico shadow makes very shallow intersections visible. Clip
   // both crossing strips and their borders to the same terrain faces.
   groundPatch(s.tops,...s.pt((x+u)*.5,(z+v)*.5),len,width,s.angle+Math.atan2(v-z,u-x),lift,col);
   return
  }
  const at=(t,q)=>{
   const [X,Z]=s.pt(lerp(x,u,t)+a*q,lerp(z,v,t)+b*q);
   return [X,height(X,Z)+lift,Z]
  };
  const N=Math.ceil(len/1.722);
  for(let i=0;i<N;i++)s.tops.quad(at(i/N,1),at(i/N,-1),at((i+1)/N,-1),at((i+1)/N,1),col,1,1,s.i)
 },
 quadGarden(s,x,d,wide){
  const trim=0xd6d1c6,shade=0x807a73,south=s.z>1800;
  const edge=wide?21.52:south?14.928:9.52,length=d+3.681;
  const wave=(a,b,c,e,mat)=>{
   this.ribbon(s,x+a,b,x+c,e,3.239,trim,.095);
   this.ribbon(s,x+a,b,x+c,e,2.966,mat,.112)
  };
  const pts=[[-4.37,-length],[-4.37,-23],[-4.197,-20.4],[-3.84,-18.8],[-2.86,-16],
   [4.02,11.76],[4.28,14.31],[4.44,17.2],[4.44,27],[3.79,29],[-4.37,44],[-4.37,length]];
  for(let j=1;j<pts.length;j++)wave(...pts[j-1],...pts[j],0x995b50);
  for(let q of [-1,1]){
   if(q<0||wide){
    const side=q>0&&wide&&!south?30.645:q*edge;
    this.ribbon(s,x+side,-d-.35,x+side,d+.35,3.59,trim,.111);
    this.ribbon(s,x+side,-d-.35,x+side,d+.35,3.229,shade,.127)
   }
   for(const t of [0,1]){
    const z=q*(t?d-9.17:d*.508);
    if(!wide&&south&&z>10&&z<38)continue;
    const arm=Math.min(23.991,edge+1.277);
    this.ribbon(s,x-arm,z,x+(wide?south?arm:31.713:south?12.389:8.237),z,2.351,0xc6c2b9,.153)
   }
  }
  // Align the walk through each pair of opposed open ground-floor bays.
  this.ribbon(s,x-(wide?34.1:29.1),0,x+(wide?34.1:42.12),0,3.631,trim,.14);
  this.ribbon(s,x-(wide?34.1:29.1),0,x+(wide?34.1:42.12),0,2.842,0x997969,.149);
  for(let k=-9;k<=9;k++)this.ribbon(s,x+3.084*k,-1.428,x+3.084*k,1.429,.048,0xb6967b,.169);
  for(let k of [-1,1])for(let t of [-1,1]){
   const x1=x+k*(wide?17.323:south?9.169:k<0?6.996:6.553);
   for(let j=0;j<5;j++){
    let z=t*(6.713+j*9.457);
    if(Math.abs(z)>d-10||Math.abs(Math.abs(z)-.508*d)<2.439)continue;
    if(!wide&&south&&z>10.21&&z<39.553)continue;
    const X=x1+.637*Math.sin(t*2+j*8+.6);
    // Lower, staked saplings at the openings leave the cross-aisle
    // free even at the widest seasonal crown spread.
    this.stake(s,X,z,j===0?76+(t+1)*2:101+(j*13+t*8+k*3+19)%27);
    const u=x+k*(!wide&&!south?6.183:6.729),y=height(...s.pt(u,z))-s.base;
    s.post(u,y+.328,z,.099,.691,0x354449);
    s.post(u,y+.583,z,.105,.084,0xe7d494);
    if(wide&&j%3!==1){
     const w=x+k*10.145,v=z+t*2.591;
     planted.push([...s.pt(w,v),128+((j+2)*3)%20,1])
    }
   }
   if(!wide)continue;
   for(let i=0;i<3;i++){
    const z=t*(d*.5+5.448+i*2.472),y=height(...s.pt(x+k*10.921,z))-s.base;
    s.box(x+k*10.921,y+.117,z,10.218,.278,.391,0xc0bcae)
   }
  }
  // White-banded walkway and perimeter trees behind the low south ends.
  if(south){
   for(let u of [-16.33,8.931,26.421])planted.push([...s.pt(x+u,d+4.1),99,1]);
   this.ribbon(s,x-31.54,d+6.75,x+33.61,d+6.75,3.474,0xd0cbbf);
   if(wide)this.parking(s)
  }
 },
 parking(s){
  const path=(x,z,u,v,w,c,b=.042)=>this.ribbon(s,x-s.x,z-s.z,u-s.x,v-s.z,w,c,b);
  // South-facing parking and the leafy seam between the hall and labs.
  for(const [x,z,angle,occupied]of ValleyLayout.parking){
   const dx=2.696*Math.cos(angle),dz=2.696*Math.sin(angle);
   path(x-dx,z-dz,x+dx,z+dz,2.789,0x8b8d8c,.032);
   // The driving solver already knows each car. Keep pedestrians and
   // close-up free flight out of the parked bodies as well.
   if(occupied){
    const c=Math.cos(angle),s=Math.sin(angle),h=height(x,z);
    const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+2.247*c*u-.923*s*v,z+2.247*s*u+.923*c*v]);
    addShape(p,h-.137,h+1.38)
   }
  }
  for(let [x,u] of [[172.26,287.12],[299.13,350.51]]){
   path(x,1940.117,u,1940.117,2.689,0x8b8d8c,.03);
  }
  // The southern parallel lane has two aprons, one each side of
  // its asphalt. Leave a break for the lab entrance facing the gallery.
  path(171.438,1946.02,347.62,1946.02,.942,0x8b8d8c,.026);
  path(172.417,1952.406,330.549,1952.406,.712,0x8b8d8c,.026);
  for(let [x,u] of [[171.677,204.734],[206.916,232.331],[243.282,257.854],[278.84,302.65],[303.91,320.73]])
   path(x,1957.729,u,1957.729,.209,0xc9c6bc,.068);
  for(const [v,n]of ValleyLayout.labRow){
   const w=v+(n-1)*2.78,z=v-1.415,t=w+1.415;
   path(ValleyLayout.eastX(z)-4.583,z,ValleyLayout.eastX(t)-4.583,t,2.053,0x8b8e8d,.024);
   path(ValleyLayout.eastX(z)-10.821,z,ValleyLayout.eastX(t)-10.821,t,.248,0xc8c5b9,.073);
   for(let j=0;j<n;j++){
    const Z=v+2.78*j,X=ValleyLayout.eastX(Z);
    for(const k of [-1,1])s.f.box(X-10.066,height(X-10.066,Z)+.109,Z+k*.68,.197,.175,.431,0x767770,0)
   }
  }
  // Continue the open strip along the laboratory faces, leaving the
  // cross paths opposite the undercrofts and the raised gallery clear.
  for(const [start,end]of [[1675.71,1790.562],[1807.294,1916.127]]){
   path(342.129,start,342.129,end,2.871,0xbbb7ad,.075);
   for(const q of [-1,1])path(342.129+1.356*q,start,342.129+1.356*q,end,.159,0xdad6cc,.096)
  }
  for(const z of [1732.5,1799,1861.5]){
   path(330.98,z,351.074,z,3.148,0xc4c0b5,.089);
   path(330.98,z,351.074,z,2.622,0x9e8378,.114)
  }
  for(const [a,b]of [[1841.84,1855.689],[1866.32,1880.173],[1882.98,1924.64]]){
   path(158.584,a,158.584,b,3.697,0x8b8d8c,.03);
   path(151.593,a,151.593,b,.187,0xc3c0bb,.069)
  }
  for(let j=0;j<33;j++){
   const x=119.213+j*7.058;
   if(x>348||Math.abs(x-163.5)<6.762)continue;
   const walk=Math.min(Math.abs(x-331.88),Math.abs(x-195.742));
   if(x<158)planted.push([x,1949.305+Math.cos(x)*1.367,114+j*7%23,1]);
   else if(walk>3.116){
    // The crowns grow over the fronts of the north-facing parking row.
    const z=1939.945;
    this.pave(s,x-s.x,z-s.z,1.411,1.167,0x736d58,.078);
    planted.push([x,z,104+(j*11%28),1])
   }
   planted.push([x+1.122*Math.cos(j),1964.111+1.422*Math.sin(j),134+(j*7+3)%23,1])
  }
  for(const [x,Z] of [[126.994,1948.111],[173.119,1958.791],[213.186,1958.791],
    [255.477,1958.791],[282.44,1958.791],[320.47,1958.791]]){
   s.f.post(x,height(x,Z)+3.456,Z,.087,6.927,0x5b6a71);
   s.f.box(x,height(x,Z)+6.836,Z-.632,.462,.153,1.431,0xe2dbc2,0);
   ValleyLayout.fixtures.push(x,height(x,Z)+6.65,Z-.719)
  }
  for(let a of [0,1])for(let j=0;j<12;j++){
   const x=a===0?140.216+Math.sin(j*1.982)*1.1:168.661,z=1681.77+j*20.849;
   if(z>1784&&z<1818||z>1854&&z<1868||x<142&&z<1876)continue;
   planted.push([x,z,a===1&&z>1814&&z<1862?48:102+((j+1)*7)%18,1])
  }
  for(let j=0;j<21;j++){
   const z=1676.77+j*11.983;
   if(Math.min(...[1732.5,1799,1861.5].map(t=>Math.abs(t-z)))<5.24)continue;
   for(let x of [200.631,229.334,303.885,339.184]){
    const u=x+(z<1791&&x===229.334?7.873:0)+.55*Math.sin(j*1.462+x);
    const edge=Math.min(Math.abs(z-1732.5),Math.abs(z-1861.5));
    planted.push([u,z,edge<9.08?86:119+((j*7+x|0)%24),1])
   }
  }
  for(let j=0;j<12;j++){
   const z=1676.835+j*10.533,x=146.129;
   if(z<1789)planted.push([x,z,93+j*2,1])
  }
  // In the bird's-eye view mature crowns fill the gaps beside the
  // three pairs of bars. Leave light over the transverse walks.
  for(let x of [166.343,196.878,234.011,264.23,303.127,335.79]){
   for(let j=0;j<16;j++){
    const z=1679.576+j*15.491;
    if(Math.min(...[1732.5,1799,1861.5].map(t=>Math.abs(t-z)))<8.34)continue;
    if(x<170&&z>1780&&z<1883)continue;
    const edge=Math.min(Math.abs(z-1732.5),Math.abs(z-1861.5));
    const dx=z<1791?(x===234.011?8.02:x===264.23?10.562:0):0;
    planted.push([x+dx+.555*Math.sin(j*7.71+x),z,edge<10.46?91:122+((j*11+x)|0)%22,1])
   }
  }
  for(let j=0;j<8;j++)planted.push([138.984+(j%2)*2.186,1879.267+j*6.236,112+j%4*3,1]);
  for(let j=0;j<9;j++)planted.push([45.416+(j%2)*1.793,1744.832+j*9.647,121,1]);
  for(let j=0;j<13;j++){
   const x=127.336+17.533*j;
   if(x>340)continue;
   if(Math.abs(x-163.5)>5.9)planted.push([x,x<158?1956.649:1960.302+.441*Math.sin(x),124+(j*5%16),1]);
   if(x<166||Math.min(...[181,249,319].map(t=>Math.abs(t-x)))<12.762)continue;
   planted.push([x,1920.359+.75*Math.cos(x),103+j%4*5,1])
  }
 },

 tower(s,w,d,twin){
  const h=s.b.h,n=s.b.l,ink=twin?0x164455:0x334d5c,glaze=twin?0x98e6f6:0xb4e5ff;
  const edge=twin?0x386577:0x537082;
  s.block(0,0,2*w,2*d,-2.773,h+2.773,n,glaze,twin?0x505354:0xb6b8b6,2);
  for(const side of [-1,1]){
   for(const dir of (twin?[0]:[0,1])){
    const width=dir?d:w,span=2*width;
    const bar=(u,y,len,ht,col,out=.187,th=.244)=>{
     // Decorative mullions share two draw batches. The solid wall
     // immediately behind them already provides pedestrian contact.
     if(dir)s.f.box(...s.v(side*(w+out),y,u),th,ht,len,col,-s.angle);
     else s.f.box(...s.v(u,y,side*(d+out)),len,ht,th,col,-s.angle)
    };
    const bays=Math.ceil(span/(twin?1.441:3.111));
    for(let k=0;k<=bays;k++){
     const v=span*k/bays-width;
     bar(v,h*.501,k===0||k===bays?.448:.123,h+.382,k%3?ink:edge,.161,.355);
     if(twin&&k%4===2)bar(v,h*.911,.318,h*.189,edge,.346,.209);
    }
    bar(0,h-.234,span+.44,.511,ink,.22,.532);
    for(let j=1;j<n;j++){
     const y=h*j/n;
     bar(0,y,span+.198,twin?.764:.303,ink,.088,.216);
     if(j%4===2||twin&&j>n-5)bar(0,y+.461,span+.216,.103,edge,.102,.248)
    }
    if(twin&&quality>0){
     // Slightly different blinds are set back behind the continuous fins.
     for(let k=0;k<bays;k++){
      const u=span*(k+.5)/bays-width;
      for(let j=2;j<n;j++){
       const t=(k*19+j*23+side*11+dir*17+(s.x|0))%37;
       if(t>9&&t!==14)continue;
       const y=h*j/n;
       const cyan=[0x699eaa,0x4b899a,0x6a9fa9,0x4a8096];
       bar(u,y+1.959,span/bays-.168,1.848,cyan[Math.abs(t)%4],.069,.056)
      }
     }
    }
    if(twin){
     // Wider cyan spandrels and a cluster of lighter office blinds at the crown.
     for(let j=2;j<n;j++){
      const y=h*j/n;
      bar(0,y+.511,span-.106,.471,j>n-7?0x497987:0x2a5b70,.076,.203);
      if(j>n-8||j<12){
       const a=(j*133+dir*17+side*3+Math.floor(s.x))%13;
       for(let i=0;i<bays;i++){
        if((i*17+a*7)%19<6)continue;
        const u=span*(i+.5)/bays-width;
        bar(u,y+2.11,span/bays-.137,j>n-7?1.98:1.592,j>n-7?0x84b4ba:j>9?0x4e8ba1:0x418298,.136,.052)
       }
      }
     }
     bar(0,h*.068,span-.41,h*.126,ink,.034,.089);
     for(let k=0;k<6;k++)bar(-width+(k+.5)*span/6,5.779,span*.136,8.794,0x346474,.11,.085)
    }
   }
  }
  this.roof(s,0,0,h,2*w,2*d,twin?edge:0x9caaac,Math.max(1,Math.floor(w/7.45)));
  for(const side of [-1,1]){
   s.box(0,h+.872,side*(d-.886),2*w-1.64,1.719,.172,0x849398);
   s.box(side*(w-.847),h+.848,0,.158,1.678,2*d-1.61,0x869094);
  }
  if(twin){
   // The twin glazed faces look west across the laboratory roofs. The
   // shared lower podium runs north-south, beside (not across) the road.
   if(s.b.id==='wv-pair0')s.sign('紫 金 山 科 技 城',-w-.818,h-2.352,-.227,26.046,3.484,'#f1f9fe',-PI/2);
   else{
    s.sign('Chinasoft',-w-.811,h-2.273,6.66,14.577,3.706,'#f1f9fe',-PI/2);
    s.sign('Chinasoft',-11.075,h-2.273,d+.926,12.68,3.251,'#d1e7f0')
   }
   // The long west faces have around two dozen visible horizontal bands.
   // The number of occupied floors and the overall elevation are estimates.
   const cols=24,pitch=(2*d-.447)/cols,step=h/n;
   for(let j of [-1,1]){
    s.box(j*(w+.249),h*.494,0,.408,h*.976,d*2-.286,0x1d5265);
    this.pane(s,j*(w+.487),0,d*2-.133,.266,h-.413,7.36,n,0xabe8f3,j>0?-PI/2:PI/2);
    for(let i=-12;i<=12;i++)s.f.box(...s.v(j*(w+.58),h*.502,i*pitch),.199,h+.233,.118,0x385a6a,0);
    for(let k=0;k<n;k++){
     const y=step*k,sky=k>=n-6,ink=sky?0x387183:0x153e51;
     s.f.box(...s.v(j*(w+.557),y+.379,0),.171,.778,2*d+.198,ink,0);
     for(let i=-12;i<12;i++){
      const bright=k>1&&k<n-8&&(s.b.id==='wv-pair1'||(k*7+6)%5>1);
      if((k*3+i*7+114)%19>(sky?17:bright?15:6))continue;
      const u=(i+.5)*pitch,half=sky?1.453:bright?1.032:.919;
      const color=sky?[0xb0dae5,0x99cedd,0x72b4c9,0x8bc7d6][(i*7+k*3+100)%4]:
       bright?[0x6cb4c9,0x78bfd3,0x78b3c7][(k*3+i+24)%3]:0x377888;
      const p=(a,b)=>s.v(j*(w+.604),y+.568*step+half*b,u+a*(pitch*.5-.073));
      s.tops.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),color,1,1,s.i)
     }
    }
   }
   // Aerial outlines show a circular deck on each dark square roof.
   // Recessed perimeter, radial supports and faint joints. No speculative
   // rooftop markings or landing symbols.
   const R=12.938;
   for(let i=0;i<36;i++){
    const a=tau*i/36;
    s.box((R-.265)*Math.cos(a),h+2.436,(R-.265)*Math.sin(a),.248,.806,.247,0x85898c)
   }
   for(let k=-1;k<=1;k++){
    s.box(0,h+2.354,8.307*k,2*w-1.538,.439,.348,0x929d9f);
    s.box(8.307*k,h+2.356,0,.349,.437,2*d-1.626,0xb2b3ab)
   }
   const ring=s.ring(0,0,R,64);
   s.cap(ring,h+3.028,0xdad9d0);s.belt(ring,ring,h+2.61,h+3.027,0x959b99);
   s.band(0,0,R-.264,R,h+3.045,h+3.049,0xb4b3ad,64);
   for(let i=-3;i<=3;i++){
    const a=i*3.641,length=2*Math.sqrt((R-.251)**2-a*a);
    s.box(0,h+3.037,a,length,.028,.049,0xbdbbb5);
    s.box(a,h+3.036,0,.051,.027,length,0xb3b5b1)
   }
   for(const q of [-1,1]){
    s.box(q*7.276,h+3.103,q*2.904,.907,.139,4.469,0x9d9f9c);
    s.box(q*7.276,h+3.195,q*2.904,.656,.065,4.164,0x737d7d)
   }
   if(s.b.id==='wv-pair0'){
    const half=33.492,len=(half-d)*2;
    s.block(.47,half,28.944,len+.293,-1.924,18.064,4,0x9ecadb,0x818b97,2);
    s.box(-.481,16.312,half,30.236,.468,len+.381,0x697783);
    for(let j=0;j<10;j++)s.box(-14.14,8.065,d+.691+(len-1.382)*j/9,.344,16.067,.186,0x809199);
    s.box(-14.39,8.541,half,1.043,15.321,len-.186,0x536772);
    for(let k=0;k<13;k++)s.f.box(...s.v(-14.968,k*1.148+1.188,half),.139,.043,len-.174,0x739197,0);
    for(let k=0;k<9;k++)s.f.box(...s.v(-14.972,8.53,d+.441+k*(len-.882)/8),.132,15.322,.042,0x3f5464,0);
    for(let j=-2;j<=2;j++)s.box(-.515,16.972,half+4.928*j,16.42,1.007,2.616,0x627482)
   }
   s.box(-w-2.221,5.426,-1.599,6.021,.318,12.648,0x698794);
   for(let a of [-1,1])s.post(-w-4.639,2.311,-1.599+a*5.791,.181,6.361,0xb5bdbb);
   this.pave(s,-w-7.34,0,14.334,31.316,0xb5b3ae);
   for(let n=-2;n<=2;n++){
    this.stake(s,-w-18.016,7.146*n,88+n*6);
    this.stake(s,w+9.006,6.423*n,98+n*4)
   }
  }
 },
 // Rounded corners are part of the occupied volume, including their
 // ground contact. Keep each curtain seam radial on the quarter turns.
 round(s,x,z,w,d,r,lo,hi,levels,tint,top,bands,step=2.721){
  const path=amount=>{
   const p=[];
   for(let k=0;k<4;k++){
    const u=x+(w/2-r)*(k===0||k===3?1:-1),v=z+(d/2-r)*(k<2?1:-1);
    for(let j=0;j<=5;j++){
     const a=(k+j/5)*PI/2;
     p.push([u+(r+amount)*Math.cos(a),v+(r+amount)*Math.sin(a)])
    }
   }
   return p
  };
  const p=path(0),rim=path(.381);
  const ceni=s.b.id==='wv-links';
  const panel=ceni?new T.Color().setRGB(.719,1.78,1.664):tint;
  s.mass(p,lo,hi-lo,levels,panel,top,2);
  for(let y of bands){
   s.belt(p,rim,y-.266,y-.268,0x86898e);
   s.belt(rim,rim,y-.268,y+.272,0xe1dfd6);
   s.belt(rim,p,y+.272,y+.277,0xc2c8c9)
  }
  const ht=hi-lo;
  for(let k=0;k<p.length;k++){
   const [a,b]=p[k],[u,v]=p[(k+1)%p.length];
   const dx=u-a,dz=v-b,len=Math.hypot(dx,dz),n=Math.ceil(len/step),angle=Math.atan2(dz,dx);
   for(let j=0;j<n;j++){
    const X=lerp(a,u,j/n),Z=lerp(b,v,j/n);
    const bar=(x,y,z,width,h,color,out=.151,dep=.389)=>s.f.box(...s.v(x+dz/len*out,y,z-dx/len*out),width,h,dep,color,-s.angle-angle);
    const paneWidth=len/n;
    bar(X,(lo+hi)/2,Z,n===1?.086:j%4===2?.283:.126,ht,ceni?0x465964:0x465963);
    if(ceni){
     // Projecting fins and alternate tinted panes in a continuous,
     // curved blue-green curtain wall. Leave gaps for the reflected sky.
     const U=X+dx/(2*n),V=Z+dz/(2*n),outer=w>46;
     if(n===1||j%4===2)bar(X,(lo+hi)/2,Z,.056,ht,0x85a6ac,.358,.072);
     for(let i=0;i<levels;i++){
      const y=lo+(i+.51)*ht/levels,dy=ht/levels;
      const index=(i*83+k*29+j*17+(i%3)*j*9)%73;
      if(n===1){
       if(i%3===1)bar(U,y,V,paneWidth-.084,dy*.51,i%2?0x5faebf:0x5a9aa9,.046,.043);
       continue
      }
      if(index<38){
       const c=[0x599ca6,0x609da5,0x75b8b7,0x4e97a1,0x95c8c6,0x386e79,0x5da5a5][index%7];
       bar(U,y-dy*.134,V,paneWidth-.147,dy*(outer?.419:.388),c,.062,.04)
      }
      if(quality&&index%5===2){
       bar(U,y+dy*.228,V,paneWidth*.857,.092,0x98afb7,.122,.078);
       bar(U,y+dy*.115,V,paneWidth*.908,.041,0x3a515a,.085,.069)
      }
     }
     continue
    }
    if(!quality||n===1)continue;
    for(let i=0;i<levels;i++){
     const m=(i*29+k*7+j*41)%37;
     if(m>11)continue;
     bar(X+dx/(2*n),lo+ht/levels*(i+.673),Z+dz/(2*n),len/n-.234,ht/levels*.439,
      [0x53858e,0x6db1b5,0x6f999f,0x416571,0x9bb3b4][m%5],.061,.081)
    }
   }
  }
  s.belt(p,p,hi+.011,hi+.675,0xabb1b0);
  s.belt(path(-.173),p,hi+.674,hi+.674,0xd9dbd4);
  return path
 },
 ceni(s){
  // The district's 2024 handover record identifies a 17-storey C building.
  // Rounded teal tower, much lower offset wing, tall inset colonnade.
  const h=s.b.h,c=0x9fe4e8;
  this.round(s,9.7,10.169,41.67,41.485,4.45,-2.629,8.744,2,c,0x757a7c,[]);
  this.round(s,9.7,10.169,46.538,45.383,5.084,8.745,h,15,c,0xd8d9d6,[8.944,24.842,41.316,57.645,h],2.047);
  this.round(s,-8.711,-18.771,44.397,25.352,3.93,-2.67,9.005,2,0x9ccfdb,0x819196,[]);
  this.round(s,-10.724,-18.571,45.075,28.442,4.19,8.731,24.406,4,0x92c4cf,0xd9dedb,[8.968,24.225],2.289);
  // In the SW photograph the lower return spans about two thirds
  // of the tower's projected width. In the NW view its end is set back
  // behind a white panel, with the service units against the inner wall.
  this.round(s,-27.754,-3.244,31.724,33.217,3.411,-2.244,8.782,2,c,0x98a2a3,[],2.164);
  this.round(s,-27.939,-3.592,35.277,37.986,3.935,8.823,24.516,4,c,0xd5d5ce,[8.974],2.581);
  s.box(-35.312,24.638,-3.146,16.562,.227,25.619,0xd8d8d2);
  for(let i=0;i<6;i++)s.f.box(...s.v(-35.4,24.758,-14.286+i*4.453),16.245,.011,.039,0x989a95,0);
  for(let i=0;i<7;i++)s.f.box(...s.v(-42.425+i*2.431,24.759,-3.212),.039,.012,25.442,0x9e9f98,0);
  for(let i=0;i<5;i++){
   const z=-12.792+i*4.611;
   s.box(-16.27,25.202,z,2.529,1.297,3.439,0xd5d6d3);
   for(let q of [-1,1])s.post(-16.195,25.917,z+q*.802,.677,.143,0x586269)
  }
  for(let i=0;i<5;i++){
   const x=-40.315+6.115*i;
   s.f.box(...s.v(x,16.746,15.782),1.302,15.623,.137,0x43545c,0);
   if(quality)for(let j=0;j<8;j++)s.f.box(...s.v(x,9.932+j*1.943,15.854),1.259,.057,.045,0x61747b,0)
  }
  // The lower west wing, tower and podium have separate spandrels.
  // Stop the soffit short of the roof parapet at the recessed corner.
  s.f.box(...s.v(-28.027,8.838,14.577),29.344,.583,2.198,0xe2e1dc,0);
  s.f.box(...s.v(-44.437,8.863,-3.156),2.487,.536,31.42,0xd3d8d3,0);
  s.box(11.24,16.391,-18.315,4.377,15.663,11.659,0x6c8c91);
  for(let j=-2;j<=2;j++)for(let k of [-1,1]){
   s.post(9.7+k*22.697,3.143,10.169+8.073*j,.468,11.366,0xd7d6d0);
   s.post(9.7+8.454*j,3.143,10.169+k*22.023,.467,11.374,0xd7d6d0)
  }
  // The northwest view puts the low return wing in the foreground
  // and the ribbed laboratory to the east. The lettering thus reads
  // PML on the north face, then CENI around the corner on the west.
  const west=-14.15,north=-13.14;
  s.sign('CENI',west,h-1.906,1.21,10.214,4.197,'#2466ca',-PI/2);
  s.sign('未来网络',west,h-1.91,13.537,13.855,4.022,'#faf9ee',-PI/2);
  s.sign('PML',22.511,h-1.782,north,7.698,4.084,'#f2f8f6',PI);
  s.sign('紫金山实验室',5.371,h-1.782,north,18.02,4.017,'#edf4f3',PI);
  const badge=(x,y)=>[16.556+x,h-1.793+y,north-.04];
  const frame=[badge(-1.681,-1.269),badge(1.681,-1.269),badge(0,1.589)];
  for(let i=0;i<3;i++)brace(s,frame[i],frame[(i+1)%3],.195,i?0x0079b4:0x025493,7);
  brace(s,badge(-1.232,-.648),badge(.556,-.678),.142,0x148194,7);
  brace(s,badge(.556,-.678),badge(-.258,.813),.142,0x2787a9,7);
  s.box(9.721,h+1.124,6.128,14.038,2.263,20.461,0xa7b1b6);
  this.roof(s,9.721,6.128,h+2.214,14.038,20.461,0xc3cac9,1);
  this.roof(s,-10.32,-16.09,24.399,23.196,14.422,0xc2cbca,2);
  // Pale return wall over the colonnade; rooftop air-conditioning
  // banks stay below the higher tower's second band of glazing.
  s.box(-21.278,16.728,-33.015,16.345,15.823,.666,0xd8dbd9);
  s.box(-21.287,24.783,-32.865,16.394,.616,1.499,0xe9ebe6);
  for(let n=0;n<9;n++)s.f.box(...s.v(-28.22+n*1.754,16.73,-33.364),.033,15.372,.049,0xb1b3b5,0);
  for(let n=0;n<7;n++){
   for(let [x,z,y] of [[-28.4+n*3.329,-28.143,24.425],[28.261,-.42+n*4.174,h]]){
    s.box(x,y+.755,z,2.976,1.454,2.513,0xa6b0b4);
    s.post(x,y+1.523,z,.987,.127,0x50595d);
    s.post(x,y+1.608,z,.687,.056,0x71797a);
    if(quality)for(let v=0;v<6;v++)s.f.box(...s.v(x,y+.296+v*.171,z-1.276),2.669,.061,.072,0x404b52,0)
   }
  }
  for(let q of [-1,1])for(let n=0;n<3;n++){
   s.box(9.7+q*(8.467+3.325*n),h+.38,24.789,2.629,.677,6.344,0xbfc6c5);
   s.box(9.7+q*(8.467+3.325*n),h+.77,24.789,2.513,.197,5.913,0xb4baba)
  }
  s.box(-14.182,5.09,-34.623,17.921,.282,5.957,0x7e979e);
  for(let x of [-22.5,-14.182,-5.916])s.post(x,1.781,-36.94,.193,6.744,0x868f92);
  this.ribbon(s,-14.136,-40.011,-14.136,-30.31,21.511,0xc0bebb);
  this.ribbon(s,-50.156,-36.324,-50.156,38.527,3.112,0xc9c8bd);
  this.ribbon(s,-51.712,37.343,36.697,37.343,2.51,0xbfbcb1);
  this.ribbon(s,-51.712,-34.538,-24.675,-34.538,2.571,0xc5c3b8);
  this.ribbon(s,-28.714,11.993,-28.714,37.349,4.967,0xd6d4c9);
  this.ribbon(s,-49.491,19.441,-12.612,19.441,2.079,0xd1d0c7);
  for(let i=0;i<9;i++){
   const z=-29.211+i*7.336;
   if(z>20){
    this.stake(s,-18.813,z,63+(i%3)*6);
    this.stake(s,-40.366,z,55+i)
   }
   this.stake(s,-54.332,z,70+(i%4)*5)
  }
  for(let i=0;i<5;i++)this.stake(s,17.225+i*5.47,-36.823,74+4*i);
  s.box(8.574,6.169,33.411,12.609,.244,5.335,0x678492);
  this.ribbon(s,8.6,30.297,8.6,41.01,13.977,0xbebbb2);
  this.ribbon(s,34.599,-17.295,34.599,39.766,4.312,0xb4b7b6);
  for(let i=0;i<7;i++)this.stake(s,38.229,-29.857+i*9.997,86+i,false)
 },
 vault(s,w,d){
  // F building. The pale ribs turn over the eaves, leaving the two
  // glazed short ends exposed. The dark returns are visible from the gate.
  const h=s.b.h,ink=0x293848,edge=0x687078;
  s.block(0,0,2*w,2*d-3.474,-3,h+1.921,7,0xabc0ce,0x525960,2);
  for(const q of [-1,1]){
   const x=q*(w+.175);
   for(let i=-9;i<=9;i++)s.box(x,h*.463,i*3.319,.444,h-1.543,.151,0x33414c);
   for(let j=0;j<4;j++){
    s.box(x+q*.406,j*8.217+5.675,0,.847,j===3?1.537:.541,2*d-2.902,ink);
    for(let k=-2;k<=2;k++)s.box(x+q*.498,4.827+j*8.166,k*9.021,.146,.186,3.521,0x738994)
   }
   s.box(x+q*.32,h-1.248,0,.935,1.969,2*d-5.481,ink);
   s.box(x+q*.26,h-2.777,0,.947,.286,2*d-4.383,0x476071);
   s.box(x,5.873,0,5.461,.282,15.658,0x819197);
   for(let t of [-1,1])s.box(x+q*2.248,1.96,t*6.895,.335,7.778,.479,0x5e6a73);
   s.box(0,4.019,q*(d-1.511),2*w-.237,10.432,.428,0x334c59);
   this.pane(s,0,q*(d+.791),2*w-.223,-2.576,7.731,2*w/4.006,2.29,0x8cc3d0,q>0?0:PI);
   for(let i=-37;i<=37;i++)s.f.box(...s.v(i*1.735,3.475,q*(d+.849)),.089,10.061,.191,0x263c4c,0);
   for(let y of [3.92,7.436])s.f.box(...s.v(0,y,q*(d+.857)),2*w-.251,.197,.222,0x495866,0);
   for(let j=0;j<19;j++){
    const width=2*w/19,x=(j-9)*width;
    const part=(u,width,r,col,y)=>{
     const pt=(t,b)=>[u+b,h-4.621+Math.sin(t)*r,q*(d-3.674+Math.cos(t)*r)];
     const face=(p,k)=>s.tops.quad(s.v(...p(-width/2)),s.v(...p(width/2)),s.v(...k(width/2)),s.v(...k(-width/2)),col,1,1,s.i);
     face(b=>[u+b,y,q*(d-3.674+r)],b=>pt(0,b));
     for(let k=0;k<9;k++){
      const a=k*PI/18,e=a+PI/18;
      face(b=>pt(a,b),b=>pt(e,b))
     }
     face(b=>pt(PI/2,b),b=>[u+b,h-4.621+r,q*(d-10.663)])
    };
    part(x,width+.022,4.389,ink,2.341);
    part(x,width-1.074,4.591,j%3?0xc8cacc:0xb8bec2,7.755);
    for(let k of [-1,1]){
     const X=x+k*(width*.5-.604);
     s.f.box(...s.v(X,19.497,q*(d+.972)),.116,23.593,.121,0xdaddde,0)
    }
    if(quality)for(let k=1;k<12;k++)s.f.box(...s.v(x+(k/12-.5)*(width-1.109),19.529,q*(d+.93)),.025,23.578,.046,0x777e85,0);
    s.box(x+width*.5-.376,14.016,q*(d+1.056),.493,35.062,.799,ink);
    s.box(x,7.625,q*(d+.935),width-.943,.224,.55,edge);
    if(quality)for(let k=0;k<4;k++)s.box(x,9.328+k*5.663,q*(d+.944),width-1.042,.045,.117,edge)
   }
  }
  s.box(0,h-.304,0,2*w,.603,2*d-13.847,0x525b61);
  for(let i=-9;i<=9;i++){
   s.box(i*w/9.6,h+.079,0,6.394,.137,2*d-19.486,0x3e4c52);
   for(let j=-2;j<=2;j++)s.box(i*w/9.6,h+.184,j*8.114,6.087,.153,.148,0x84888a)
  }
  this.ribbon(s,w+6.674,-40.68,w+6.674,39.002,3.213,0xcac7be);
  for(let k=0;k<7;k++)this.stake(s,w+10.992,-31.814+k*10.702,76+k,true)
 },
 roofCourts(s){
  // Aerial: two equal-width north/south fields, with red keys to
  // the west and a single red 2.2:1 infield to the east. The equipment
  // and line widths are inferred, not individually visible from above.
  const blue=0x344975,green=0x54824f,dark=0x29494b,light=0xe6ecde;
  const y=23.968,cx=1.996,cz=-.767;
  const g=setAxis(s,cx,cz),nets=new Batch(),hoops=[];
  deckSlab(g,0,0,70.822,39.128,y,.361,blue);
  g.box(0,y+.029,0,38.149,.051,36.741,green);
  for(let q of [-1,1]){
   const tennis=q>0,x=q*9.371,d=tennis?18:15.9,w=9.05;
   const layer=new Batch();
   layer.quad(g.v(x-w,y+.077,-d),g.v(x-w,y+.077,d),g.v(x+w,y+.077,d),g.v(x+w,y+.077,-d),0xffffff);
   const paint=new T.MeshLambertMaterial({map:courtLines(tennis?'tennis':'basketball',false,false,true),side:T.DoubleSide});
   seasonal(paint,'roof');
   layer.build(paint,false,false).name=tennis?'Roof · east':'Roof · west';
   const [u,v]=g.pt(-9.371,q*12.425);
   hoops.push([u,g.base+y+.08,v,1,1,1,0xffffff,-q*PI*.5]);
   recordPrism(g,[[-.515,-.536],[-.515,.536],[.515,.536],[.515,-.536]].map(([u,v])=>[u-9.371,v+q*14.367]),y,y+3.28);
   g.post(9.371+q*6.389,y+.605,0,.072,1.224,dark);
   // Shallow parapets, blue surfacing and stair-head enclosures.
   g.box(0,y+.331,q*19.382,70.646,.731,.317,0x888e89);
   g.box(0,y+.758,q*19.382,70.689,.141,.401,0xcfcbc2);
   for(let j of [-1,1]){
    g.box(j*35.224,y+.403,q*9.613,.411,.921,19.359,0x969c9c);
    if(q>0&&j<0)continue;
    g.block(j*29.773,q*16.117,8.889,5.938,y,2.937,0,0xb3b3af,0xe0dcd2);
    const door=setAxis(g,j*25.298,q*16.117,PI*.5*j);
    door.box(0,y+1.117,0,2.111,2.24,.105,0x4e6363);
    door.box(0,y+1.773,.068,1.854,.557,.037,0x93aaac)
   }
  }
  const metal=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  tileRows(hoops,hoopModel(true),metal,{max:487});
  for(let j=0;j<12;j++){
   const v=k=>[9.371+12.762*(k/12-.5),y+1.156-.155*(1-(k/6-1)**2),0];
   const a=v(j),b=v(j+1);
   nets.quad(g.v(...a),g.v(...b),g.v(b[0],y+.097,0),g.v(a[0],y+.097,0),0xeaeadd,13,11);
   brace(g,a,b,.038,light,6)
  }
  addShape([[2.924,-.05],[15.82,-.05],[15.82,.05],[2.924,.05]].map(p=>g.pt(...p)),g.base+y,g.base+y+1.166);
  function screen(p,w){
   const n=Math.ceil(w/2.87);
   for(let i=0;i<=n;i++)p.post(w*(i/n-.5),y+1.923,0,.053,3.865,dark);
   p.box(0,y+3.861,0,w,.094,.087,dark);
   p.box(0,y+.193,0,w,.074,.072,dark);
   nets.quad(p.v(-w/2,y+.15,0),p.v(w/2,y+.15,0),p.v(w/2,y+3.851,0),p.v(-w/2,y+3.851,0),0xaecabf,w/.154,24);
   addShape([[-w/2,-.061],[w/2,-.061],[w/2,.061],[-w/2,.061]].map(t=>p.pt(...t)),p.base+y,p.base+y+3.88)
  }
  for(const q of [-1,1]){
   screen(setAxis(g,0,q*18.835),38.893);
   screen(setAxis(g,q*19.441,1.691,PI*.5),34.288);
   screen(setAxis(g,0,q*10.238,PI*.5),17.152)
  }
  const tex=canvas(64);
  tex.fillStyle='#263f40';tex.fillRect(0,0,64,4);tex.fillRect(0,0,4,64);
  const netmat=new T.MeshLambertMaterial({map:texture(tex,true),side:T.DoubleSide,transparent:true,depthWrite:false,vertexColors:true});
  partition(nets.build(netmat,false,false),94,362)
 },
 labs(s,w,d){
  // Two higher ends and a setback over columns facing the vaulted block.
  this.round(s,0,0,w*2-8,2*d-6,2.712,-2.675,9.324,2,0x9ac7d6,0x697078,[]);
  this.round(s,0,-1.634,w*2-1,2*d-3.37,3.369,9.343,23.612,3,0xadc5d7,0x788a96,[9.384,23.511],2.949);
  for(let side of [-1,1]){
   const u=side*(w-22.187);
   this.round(s,u,-.329,43.738,2*d-1.45,3.379,23.612,s.b.h,4,0xbdcede,0xafb5b6,[40.808]);
   this.roof(s,u,1.178,s.b.h,32.887,39.121,0xb1b8b8,2);
   for(let i=0;i<6;i++){
    const x=side*(2.948+8.021*i);
    s.box(x,3.366,d-.713,.764,12.081,.695,0xcdcec8);
    s.box(x+.485,3.366,d-.713,.154,12.081,.659,0x83888b)
   }
   for(let i=0;i<=14;i++)s.box(side*(w-.102),25.125,i*3.144-22.231,.87,31.188,.373,0x3f5567)
  }
  // The short west facade returns over the paved end of the long
  // double walk. Large white supports are visible from across the lane.
  for(let j=-2;j<=2;j++){
   s.box(-w+.612,3.338,9.733*j,.931,12.556,.898,0xd7d5ca);
   s.f.box(...s.v(-w+.139,4.627,9.733*j),.072,9.166,.576,0xe8e9e3,0)
  }
  s.box(-w+.219,9.581,0,.918,.724,46.195,0xd7d6cc);
  s.box(-w+.862,6.734,0,5.26,.243,17.197,0x8c9b9c);
  this.ribbon(s,-w-6.212,0,-w+1.863,0,5.471,0xd4d4cd,.118);
  for(let j=-3;j<=3;j++)s.box(-w+.757,5.622,j*2.313,5.32,.095,.123,0x6c7b83);

  this.roofCourts(s);
  // At grade the column line carries the upper glass corners. The
  // centre steps back beside the two planted walks between E and F.
  for(let q of [-1,1]){
   const x=q*(w-22.187);
   this.round(s,x,24.671,43.685,7.796,2.617,9.354,s.b.h,7,0xa6cbd9,0x99a2ad,[9.558],2.341);
   for(let k=-10;k<=10;k++){
    const u=x+1.898*k;
    s.f.box(...s.v(u,25.627,28.882),.237,31.854,.733,k%3?0x334856:0x53687a,0);
    if(quality){
     s.f.box(...s.v(u+.134,25.759,29.261),.069,31.654,.064,0x637b8a,0);
     for(let j=0;j<14;j++)s.f.box(...s.v(u+.977,10.621+2.158*j,28.756),1.698,.064,.148,0x475760,0)
    }
   }
   for(let j=0;j<5;j++)s.post(x+q*(16.164-8.184*j),3.466,27.399,.394,11.987,0xd2d3cf);
   s.box(x,9.455,27.274,40.294,.589,2.986,0xdcdcd8);
   s.box(q*(w+.096),9.378,0,.788,.553,d*1.815,0xddded6)
  }
  for(let k=-23;k<=23;k++){
   s.f.box(...s.v(1.82*k,16.753,23.893),.225,14.728,1.169,0x374b5b,0);
   s.f.box(...s.v(1.82*k,16.725,24.427),.133,14.491,.207,0x63737b,0)
  }
  this.scienceWalk(s)
 },
 scienceWalk(s){
  // Survey photographs from the west: two parallel pavement strips,
  // interlocking grass beds, two small glazed enclosures and a service
  // road beside the curved sun screens. Respect the existing road slope.
  const path=(x,z,u,v,w,col=0xd5d5cd,y=.096)=>this.ribbon(s,x-s.x,z-s.z,u-s.x,v-s.z,w,col,y);
  const Y=(x,z)=>height(x,z)-s.base;
  const tree=(x,z,i,blue=false)=>this.stake(s,x-s.x,z-s.z,i,blue);
  const white=0xd6d6cc,border=0xb2b9b6;
  const cross=[-169,-138.862,-117.27,-87.009,-65.124,-43.997,-18.298,6.213,22.13];
  for(let z of [1734.261,1741.427]){
   const w=z<1736?1.991:2.861;
   path(-184.217,z,29.861,z,w+.239,border,.082);
   path(-184.217,z,29.861,z,w,white,.11);
   for(let j=0;j<44;j++)path(-182.43+4.896*j,z-w*.494,-182.43+4.896*j,z+w*.494,.023,0xb4b7b5,.124)
  }
  path(-154.834,1728.116,17.426,1728.116,6.513,0xb8bcb9);
  path(-111.275,1730.625,-24.033,1730.625,4.224,0xb8bcb9,.098);
  path(-155.447,1732.041,17.154,1732.041,1.564,white,.111);
  for(let j=0;j<cross.length;j++){
   const x=cross[j];
   path(x,j%3===1?1728.755:1733.257,x,j%3===1?1748.556:1742.866,j%3===1?3.563:1.762,white,.119);
   if(j===cross.length-1)break;
   const d=cross[j+1]-x;
   path(x+3.417,1740.278,x+d-5.038,1740.278,2.677,white,.123);
   path(x+d-6.718,1742.837,x+d-3.414,1742.837,2.607,white,.123);
   for(let k of [-1,1]){
    const u=x+d*.456+k*(d*.244-1.149),z=1736.928+.635*Math.sin(x*4.361+k);
    if(u< -50&&u> -61||u> -106&&u< -96)continue;
    tree(u,z,48+((j*11+k*3+11)%21));
    const v=1744.859+.574*Math.sin(j);
    if(k===1){
     s.post(u-s.x,Y(u,v)+.342,v-s.z,.094,.739,0x46515a);
     s.post(u-s.x,Y(u,v)+.666,v-s.z,.098,.083,0xf7ebbd)
    }
   }
  }
  for(let j=0;j<28;j++){
   const x=-178.013+j*7.344;
   if(cross.some((u,k)=>k%3===1&&Math.abs(u-x)<4.017))continue;
   const z=1746.268-.0074*(x+128.1)+.571*Math.sin(x);
   tree(x,z,44+((j*17)%19),true)
  }
  for(let i of [-100.119,-54.775]){
   const x=i-s.x,z=1737.089-s.z,y=Y(i,1737.089);
   s.box(x,y+.561,z,6.239,1.561,2.178,0x599093);
   s.box(x,y+1.343,z,6.419,.168,2.345,0x557989);
   for(let j=-2;j<=2;j++)s.box(x+j*1.521,y+.889,z,.081,1.679,2.429,0x4e6269);
   s.box(x+3.664,y+1.574,z,1.091,3.799,2.421,0x4a5f66);
   s.box(x+3.548,y+3.51,z,1.434,.189,2.67,0x647981);
   for(let q of [-1,1])for(let j=0;j<7;j++)s.f.box(...s.v(x+3.642,y+1.937+.18*j,z+1.231*q),.888,.103,.084,0x333f41,0)
  }
  const line=x=>1753.2-(x+188)*2/222.6;
  for(let t of [-2.792,2.792])path(-181.82,line(-181.82)+t,28.229,line(28.229)+t,.164,0xdfe0ce,.127);
  for(let x=-180.69;x<25.66;x+=5.849)path(x,line(x),x+2.712,line(x+2.712),.179,0xe8bf48,.134);
  for(let x of [-174.55,-135.02,-93.88,-52.72,-12.076,24.76]){
   const z=line(x)+4.31,y=height(x,z);
   s.f.post(x,y+3.115,z,.087,6.271,0x515e62);
   s.f.box(x,y+6.223,z-.636,.274,.126,1.492,0x626d72,0);
   ValleyLayout.fixtures.push(x,y+6.07,z-.987)
  }
  // The smaller trees continue across the road in front of CENI.
  for(let i=0;i<7;i++){
   tree(-193.336,1697.801+7.161*i,48+(i*3)%15);
   tree(-218.944+Math.sin(i+3),1696.773+7.356*i,52+i)
  }
  for(let i=0;i<4;i++)tree(-230.34+i*10.41,1675.414,46+4*i);
  // Paths turning west around the tower forecourt.
  for(let x of [-181.386,-141.707])path(x,1757.287,x,1834.197,1.918);
  path(-186.37,1788.525,-132.717,1788.525,3.383);
  path(-186.37,1795.376,-132.717,1795.376,3.374);
  path(-160.341,1761.348,-160.341,1829.728,2.002);
  for(let x of [-177.442,-166.324,-147.599])for(let j=0;j<8;j++){
   const z=1761.544+j*9.682+Math.sin(x+j)*1.721;
   if(z>1783.41&&z<1799.472)continue;
   tree(x+Math.cos(j*8.474+x)*1.733,z,63+j%5*7)
  }
  for(let j=0;j<8;j++){
   const z=1678.69+9.144*j;
   if(z>1698&&z<1709)continue;
   tree(-165.621+Math.sin(j)*1.764,z,71+j*3)
  }
  path(-184.176,1702.621,-153.353,1702.621,4.723);
  path(-184.164,1678.962,-158.324,1678.962,2.551);
  path(-170.216,1677.243,-170.216,1735.119,2.516);
  path(-182.594,1729.129,-158.744,1729.129,2.343)
 },
 residences(s){YouhuCourt.build(s)},
 pavilion(s,w,d){
  // The small corner building below the towers has warm horizontal
  // bands that wrap both radiused ends and a recessed rooftop yard.
  const path=this.round(s,0,0,w*2,d*2,6.261,-1.976,s.b.h,3,0xb3dced,0xb8b6b4,[],1.757);
  const wall=path(.241),edge=path(.593);
  for(let k of [4.261,8.211,11.829]){
   const low=k-(k>11?1.775:.551);
   s.belt(wall,edge,low-.075,low-.075,0x735141);
   s.belt(edge,edge,low-.075,k+.485,0xc2845d);
   s.belt(edge,wall,k+.483,k+.483,0xdeb596);
   for(let v=low;v<k+.42;v+=.417)s.belt(path(.601),path(.601),v,v+.062,0x9c6e55)
  }
  for(let q of [-1,1])for(let i=-8;i<=8;i++)s.f.box(...s.v(i*.987,11.279,q*(d+.63)),.047,2.049,.071,0x79563f,0);
  this.roof(s,0,0,s.b.h,20.215,13.317,0xaea69f,1);
  for(let j=-2;j<=2;j++){
   s.box(j*4.511,12.852,0,4.24,1.659,6.839,0xc9c8bc);
   for(let q of [-1,1]){
    s.post(j*4.511,13.686,q*1.686,1.247,.083,0x838a87);
    s.post(j*4.511,13.764,q*1.686,.942,.09,0x5c6b6c)
   }
  }
  for(let k=-7;k<=7;k++)s.f.box(...s.v(k*1.595,14.277,0),.114,.135,11.371,0xd2d2cb,0);
  for(let q of [-1,1]){
   s.box(0,14.189,q*5.472,23.271,.192,.131,0x858c90);
   for(let k=-3;k<=3;k++)s.box(k*3.709,13.166,q*5.474,.127,2.294,.121,0x707e83)
  }
  this.ribbon(s,-w-4.881,-d-3.617,w+4.36,-d-3.617,4.652,0xb9b6ab);
  this.ribbon(s,-w-4.881,d+4.054,w+4.36,d+4.054,4.942,0xc4c2b9);
  for(let q of [-1,1]){
   this.ribbon(s,q*(w+3.364),-d-5.9,q*(w+3.364),d+6.513,4.477,0xbdbda9);
   for(let n=-2;n<=2;n++)this.stake(s,q*(w+8.361),n*7.844,87+(n+2)*6)
  }
 },
 lift(d,L,p){
  const [m,a,b]=p;
  const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  return .105+m*(a>0?ease(d/a):a<0?ease((L-d)/a+1):1)*(b>0?ease((L-d)/b):b<0?ease(d/b+1):1)
 }
};
