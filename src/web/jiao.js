'use strict';
// Plan registered to the same public aerial as the natatorium. Local origin
// is the OSM centroid of the theatre, with an axis 0.04 radians west of north.
const jiaoGrey=0xbec4c5,jiaoWall=0xe4e2dc,jiaoRed=0xa04539,jiaoIron=0x4e666f;
function activityBar(s){
 const top=17.36;
 s.block(-29.04,-37.13,56.12,18.65,-2.19,18.23,4,jiaoWall,0xafa89c,4);
 s.block(20.02,-31.84,41.83,30.1,-2.25,top+2.25,4,0xebe4d6,jiaoGrey,4);
 s.block(42.47,-26.76,4,20.09,-2.25,top+2.27,4,0xeca689,0xa1a6a2,0);
 for(let x of [-53,-21,-5,26,39]){
  s.box(x,8.13,-46.93,1.44,16.52,1.23,jiaoGrey)
 }
 for(let i=0;i<3;i++){
  s.box(-6.13,4+4.02*i,-46.63,98.2,.45,1.71,pearl);
  s.box(44.42,4+4.02*i,-27.58,1.08,.35,20.64,pearl)
 }
 solarRoof(s,-29.25,-42.53,16.29,50.19,5.81,32,4);
 for(let i=0;i<3;i++)solarRoof(s,12.79,-40.36+i*8.61,17.8,32,7.16,20,4);
 s.box(37.66,18.24,-30.14,6.47,1.48,18,0x9eacb3);
 for(let z=-36;z< -21;z+=4){
  s.post(37.72,19.14,z,1.58,.32,jiaoIron)
 }
 const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-PI/2);
 t.x=s.x;t.z=s.z;
 lobby(t,27.53,44.91,.13,10,4);
 t.box(27.49,4.22,46.35,14.16,.64,4.66,jiaoIron);
 t.sign('大学生活动中心',27.5,6.17,45.26,16.23,2.11,'#663422')
}
function roundTheatre(s){
 // The west lecture hall is a shallow ellipse. The glazing is inset into
 // light cladding, with a staggered break at the intermediate floor.
 const N=96,dark=0x49545a,cream=0xf0efeb;
 const arc=(u,r,y)=>s.v(r*Math.cos(u*tau/N),y,r*.733*Math.sin(u*tau/N));
 const ribbon=(a,b,r,h,H,color)=>s.tops.quad(arc(a,r,h),arc(b,r,h),arc(b,r,H),arc(a,r,H),color,1,1,s.i);
 const oval=r=>s.ring(0,0,r,N,.733);
 s.mass(oval(18.55),-1.49,5.91,1,0xc1b4a7,0x716553,2);
 s.belt(oval(18.55),oval(21.86),3.996,4.31,0x8a8881);
 s.mass(oval(21.831),4.27,9.02,0,dark,0xbbbcb7);
 for(let i=0;i<N;i++){
  if(i%6===0)s.post(19.954*Math.cos(i*tau/N),1.933,19.954*.733*Math.sin(i*tau/N),.325,4.834,0xaaa797);
  ribbon(i,i+.08,18.58,.085,4.03,0x343d3e);
  for(let j=0;j<2;j++){
   const h=4.292+4.355*j,H=h+4.32;
   const glass=(i+j*2)%4===0;
   const color=(i*11)%13<4?0xd7dada:(i+j)%3===2?0xe9eae6:cream;
   if(glass){
    for(let k=0;k<4;k++)ribbon(i+.09,i+.91,21.963,lerp(h,H,k/4),lerp(h,H,(k+1)/4),[0x516670,0x74909c,0x7894a0,0x526a76][k]);
    for(let j of [i+.07,i+.9])ribbon(j,j+.031,22.026,h,H,0x6f7c81);
    for(let a of [h+.34,h+1.09,h+2.18,h+3.274,H-.03])ribbon(i+.091,i+.91,21.994,a,a+.059,dark);
    ribbon(i,i+.092,22.121,h,H,color);ribbon(i+.91,i+.993,22.121,h,H,color)
   }else{
    ribbon(i,i+.993,22.121,h,H,color);
    if(i%6===0)ribbon(i+.42,i+.443,22.127,h,H,0x9c9f9e)
   }
  }
  ribbon(i,i+1,22.131,4.17,4.307,0xd1d2cf);
  ribbon(i,i+1,22.149,12.994,13.62,cream);
  ribbon(i,i+.023,22.151,12.976,13.626,0x777879)
 }
 s.belt(oval(22.15),oval(21.25),13.62,13.69,0xebece8);
 s.box(3.61,13.49,1.81,2.35,.25,20.06,0x758e97);
 for(let i=0;i<12;i++)s.box(3.6,13.77,-7.71+i*1.72,2.74,.36,.18,0xabb5b9);
 for(let j=0;j<7;j++)s.box(-11+j*2.1,13.58,2,1.83,.36,.21,jiaoGrey);
 lobby(s,0,13.695,-.095,9.91,4,0xaab6b8,0x2f5460,3.96)
}

// A folded metal envelope, with return edges wrapping around the two
// dark air gaps at the eastern end. The roof plan follows the mapped
// footprint. Facade proportions follow the SEU Education Foundation views.
function jiaoScreen(s){
 const silver=0xe9ebe9,metal=0xc6cacb,shade=0x414f54,mat=0x859298;
 const X=[[-7.11,5.876],[-7.08,13.08],[6.79,20.33],[7.76,20.55],
  [32.96,20.55],[33.616,20.434],[34.218,19.972],[37.891,14.472],
  [38.225,13.754],[38.304,12.999],[38.238,12.246],[36.331,6.611],[35.81,6.055],[35.045,5.876]];
 const outside=(a,b,d=0)=>[a[0]+d*(b[0]-a[0]),a[1]+d*(b[1]-a[1])];
 const inner=X.map(([x,y])=>[x+(x<13?1.015:x>30?-1.147:0),y+(y>15?-1.04:y<9?.807:0)]);
 const Z=32.18;
 const flat=(p,z)=>s.v(p[0],p[1],z);
 const skin=(a,b,A,B,col)=>s.tops.quad(a,b,B,A,col,1,1,s.i);
 const panel=(p,q,z,t,c)=>skin(flat(p,z),flat(q,z),flat(p,t),flat(q,t),c);
 const rim=(p,q,r,b,z,col)=>skin(flat(p,z),flat(q,z),flat(r,z),flat(b,z),col);
 const side=(p,q,u,v,i)=>{
  const count=Math.max(1,Math.round(Math.abs(u-v)/1.85));
  for(let k=0;k<count;k++){
   const a=lerp(u,v,k/count),b=lerp(u,v,(k+1)/count);
   panel(p,q,a,b,(i*7+k*5)%9<3?0xd4d3cd:silver);
   if(k%2===0)panel(p,outside(p,q,.004),a,b,metal)
  }
 };
 const rear=-16.68;
 recordPrism(s,[[-6.64,rear],[37.767,rear],[37.767,32.14],[-6.64,32.14]],5.913,20.52);
 // Glazed face sits behind both the metallic reveal and external blinds.
 for(let i=1;i<X.length-1;i++){
  s.tops.tri(flat(X[0],31.176),flat(X[i],31.176),flat(X[i+1],31.176),i%5===1?0x344149:0x38474b,undefined,s.i);
  s.tops.tri(flat(X[0],rear),flat(X[i],rear),flat(X[i+1],rear),0xa6a8a7,undefined,s.i)
 }
 for(let i=0;i<X.length;i++){
  const n=(i+1)%X.length,p=X[i],q=X[n],r=inner[i],b=inner[n];
  panel(r,b,31.118,Z,0x676b6d);
  const steps=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/1.47);
  for(let j=0;j<steps;j++){
   const a=j/steps,c=(j+1)/steps,f=Math.min(c,a+.013/steps);
   rim(outside(p,q,a),outside(p,q,c),outside(r,b,a),outside(r,b,c),Z,((j+3*i)%7===0)?0xd5d4cf:silver);
   rim(outside(p,q,a),outside(p,q,f),outside(r,b,a),outside(r,b,f),Z+.013,0x858686)
  }
  panel(p,q,rear,Z,i===13?0x9c9b98:0x767d83);
  if(i<4||i===13)continue;
  const seam=[p[0]+.048,p[1]],tip=[q[0]+.048,q[1]];
  side(seam,tip,28.53,Z,i);
  side(seam,tip,rear,-13.14,i);
  if(i<7||i===12){
   panel(seam,tip,-13.10,27.9,0xd9d9d4)
  }
 }
 const crossings=(points,y)=>{
  const span=[];
  for(let i=0,j=points.length-1;i<points.length;j=i++){
   const a=points[i],b=points[j];
   if((a[1]<=y)!==(b[1]<=y))span.push(lerp(a[0],b[0],(y-a[1])/(b[1]-a[1])))
  }
  return [Math.min(...span),Math.max(...span)]
 };
 const trans=a=>a.map(([x,y])=>[y,x]);
 const vertical=trans(inner),panes=new Batch();
 for(let j=0;j<=29;j++){
  const x=-5.022+1.441*j;
  const [a,b]=crossings(vertical,x);
  if(!Number.isFinite(a))continue;
  s.box(x,(a+b)/2,31.402,.109,b-a,.376,shade);
  if(j%5===2)s.box(x+.127,(a+b)/2,31.508,.173,b-a,.392,0x9ea2a0);
  const end=x+1.391,[c,d]=crossings(vertical,end);
  if(!Number.isFinite(c))continue;
  const t=(x,y)=>s.v(x,y,31.251);
  for(let n=0;n<4;n++){
   const p=lerp(a,b,n/4),q=lerp(c,d,n/4),u=lerp(c,d,(n+1)/4),v=lerp(a,b,(n+1)/4);
   panes.quad(t(x,p),t(end,q),t(end,u),t(x,v),[0x648090,0x819494,0x7d979d,0x54636a][(n+(j%7===3?1:0))%4]);
  }
 }
 const curtain=panes.build(new T.MeshStandardMaterial({vertexColors:true,roughness:.154,metalness:.455,envMapIntensity:1.35,side:T.DoubleSide}),false,false);
 if(curtain)curtain.name='焦廷标馆 · 百叶后幕墙';
 for(let j=0;j<28;j++){
  const y=6.86+j*.459;
  const [a,b]=crossings(inner,y);
  if(!Number.isFinite(a))continue;
  s.box((a+b)/2,y,31.883,b-a,.077,.306,mat);
  s.box((a+b)/2,y+.047,32.025,b-a,.031,.053,0xaeb1ae)
 }
 // Slats follow the two folds instead of spanning an axis-aligned box.
 for(let j=0;j<12;j++){
  const y=6.709+.699*j,edge=crossings(X,y)[1];
  const a=-12.82,b=27.8;
  s.box(edge+.19,y,(a+b)/2,.487,.114,b-a,0xc3c4be);
  if(j===0||j===11)s.box(edge+.09,y+.109,(a+b)/2,.316,.061,b-a,shade)
 }
 for(let z of [-12.86,-6,1.32,8.105,15.13,21.05,27.926]){
  brace(s,[36.48,6.571,z],[38.39,12.433,z],.111,shade,5);
  brace(s,[38.39,12.433,z],[38.25,14.403,z],.118,shade,5)
 }
 for(let j=0;j<18;j++){
  const z=-16.023+2.688*j;
  if(z<30)s.box(34.791,19.191,z,.36,.176,.042,0x8b8f8f)
 }
 s.box(6.845,7.537,32.947,18.944,17.02,2.37,0xc8252f);
 s.box(6.862,16.035,32.946,19.021,.156,2.578,0x792527);
 s.box(16.255,7.53,33.066,.296,17.014,2.386,0x982022);
 s.box(16.465,3.257,33.062,.142,.736,2.297,0x27363c);
 for(let i=0;i<3;i++)s.box(16.53,3.257,34.205-i*1.13,.044,.746,.053,0x949c9f);
 s.box(13.102,3.251,34.169,6.134,.751,.121,0x313f43);
 for(let i=0;i<6;i++)s.box(10.47+i*1.089,3.254,34.241,.044,.762,.046,0x98a0a5);
 for(let i=0;i<4;i++){
  const y=13.592-i*1.997;
  s.box(13.826,y,34.175,1.446,1.541,.167,0x411e1c);
  s.box(13.827,y+.745,34.266,1.437,.025,.048,0xb58049)
 }
 columnSign(s,'焦廷标馆',13.824,10.598,34.304,1.665,7.992,'#edc98a');
 for(let i=0;i<4;i++)solarRoof(s,19.522,-10.994+i*10.94,20.801,24.21,10.242,18,8);
 s.box(19.441,20.57,5.41,25.72,.182,46.88,0xcdc8ba);
 for(let j=0;j<2;j++)s.box(19.798,20.67,30.35+j*.65,24.18,.249,.343,0x909998)
}

function auditoriumComplex(s,unit){
 if(unit===2){roundTheatre(s);return}
 s.x=507;s.z=-155.1;
 if(unit===1){activityBar(s);return}
 const silver=0xd8d9d3,cap=0xb9b6ae,light=0xd6e1e4,slate=0x435057;
 s.block(-28.73,-23.45,45.36,11.96,-1.16,15.63,3,jiaoWall,cap,0);
 s.block(-18.04,-12.85,23,9.83,2.84,10.68,2,light,jiaoGrey,2);
 for(let j=-4;j<=4;j++)s.box(-18+j*2.73,8.11,-7.64,.26,10.88,.37,jiaoIron);
 s.box(-18.18,3.29,-8.82,22.4,.64,8.47,jiaoGrey);
 s.box(-18.18,10.39,-7.16,22.7,.53,3.27,silver);
 s.box(-18.47,13.48,-7.85,23.1,.54,2.63,jiaoGrey);
 s.block(-22.11,-13.86,6.1,11.82,2.08,13.35,3,0xd0dbe1,jiaoGrey,2);
 for(let j of [-1,1])for(let i=0;i<7;i++)s.box(-22.11+j*2.97,3.6+i*1.64,-13.79,.74,.19,11.85,pearl);
 // Pedestal below the overhang. The curtain wall steps back, leaving
 // standing room between the granite columns and the gallery doors.
 const floor=.927;
 s.block(14.674,6.157,34.056,43.103,-1.26,7.133,1,0xd8dddd,slate,2);
 deckSlab(s,15.13,7.2,40.32,48.15,floor,2.095,0xbab5aa);
 for(let i=0;i<6;i++){
  const h=floor-i*.201;
  s.box(25.33,h-.335,31.335+.408*i,17.826,.67,.422,0xbebeb8);
  s.box(25.33,h-.038,31.54+.408*i,17.84,.046,.041,0x858586)
 }
 recordStairs(s,25.33,31.33,17.826,.927,6,.408,1,-.279);
 for(let j=0;j<8;j++){
  const z=-14.79+j*6.293;
  s.box(33.797,3.34,z,.964,5.284,.998,silver);
  s.box(31.862,3.34,z,.233,5.284,1.05,0x7a8587)
 }
 for(let i=0;i<4;i++)s.box(15.889+i*5.817,3.24,29.77,.987,5.373,.939,silver);
 s.box(24.442,5.831,31.793,22.66,.378,1.572,0xb9bec0);
 lobby(s,25.11,27.895,floor,12.211,6,0x9ea3a4,0x42565d,4.811);
 jiaoScreen(s);
 // Return wall behind the red blade and inset link at the top of the stair.
 s.box(-3.148,10.952,24.265,1.47,9.792,16.5,0xae2929);
 s.box(-4.127,3.19,29.977,5.588,6.789,3.297,0x303f44);
 s.box(-4.121,5.542,31.668,5.642,1.597,.197,0x949797);
 s.box(-4.129,4.677,31.722,5.691,.323,.397,0xcac9c4);
 for(let v of [24.3,26.78,29.22])s.box(-6.753,4.397,v,.327,5.093,.367,0x9d9d92);
 for(let j=0;j<23;j++){
  const y=6.509+.265*j;
  s.box(-7.115,y,21.569,.148,.118,16.141,0x93999b)
 }
 for(let i of [-4,-2,0,2,4,6])s.box(-7.183,9.206,20.06+i*1.395,.239,6.478,.17,0xb5b6b5);
 // Central stair sits on the path between the two independent volumes.
 const aisle=-16.432,h=4.087;
 s.block(-17.63,2.71,25.13,22.62,-1.66,11.616,2,0xe2ebef,0xa2b8c1,2);
 for(let x=-29.97;x< -4.04;x+=2.37)s.box(x,6.73,14.275,.171,5.538,.49,0x73868b);
 s.box(-17.691,9.868,14.657,26.039,.447,3.717,silver);
 deckSlab(s,-16.76,16.53,25.18,5.57,h,4.737,0xb2b3b1);
 const w=18.552,run=.438,count=24,base=19.397;
 const low=s.stairs(aisle,base,w,h,count,run,5.41);
 for(let sign of [-1,1]){
  const x=aisle+sign*(w/2+.239),half=.264;
  for(let j=0;j<8;j++){
   const z=base-run/2+j*run*3,Z=z+3*run;
   const l=lerp(h,low,j/8)+.831,r=lerp(h,low,(j+1)/8)+.831;
   for(const side of [-1,1]){
    const u=x+side*half;
    s.tops.quad(s.v(u,-.49,z),s.v(u,-.49,Z),s.v(u,r,Z),s.v(u,l,z),0xc0beba,1,1,s.i)
   }
   recordPrism(s,[[x-half,z],[x+half,z],[x+half,Z],[x-half,Z]],-.68,l);
   s.tops.quad(s.v(x-half,l,z),s.v(x+half,l,z),s.v(x+half,r,Z),s.v(x-half,r,Z),pearl,1,1,s.i);
   if(j===7)s.box(x,r*.5-.27,Z,half*2,r+.54,.065,0xbdbab4)
  }
 }
 lobby(s,aisle,14.384,h,12.744,6,0xb3b8b4,0x507078,4.79);
 s.box(-15.927,9.756,18.982,27.948,.392,8.844,silver);
 s.box(-15.927,9.546,23.454,28.39,.161,.241,slate);
 for(let i of [-27.535,-22.29,-10.241,-3.785]){
  const x=i;
  s.post(x,6.737,18.898,.141,5.94,0xabb1b1);
  s.box(x,9.492,18.931,.117,.14,8.741,0x818887)
 }
 for(let i=0;i<21;i++)s.box(-28.8+i*1.269,9.537,18.981,.057,.038,8.861,0x777981);
 jiaoLanding(s,low)
}

// The cycle and pedestrian paths share the granite square. The banding
// follows the hall axis. Keep the T junction at x = -28 unobstructed.
function jiaoPlaza(k){
 const s=k.site(507,-155.1,-.04),g=k.garden,col=0xcfcac2;
 const shadow=(x,z)=>1-.44*Math.exp(-Math.max(0,z-(x< -27?20:x< -6?29.1:33.6))*.59);
 k.pavement(s,-6,34.11,99,29.6,col,.065,1.65,shadow);
 for(let x=-52.44;x<43;x+=9.015){
  const a=x< -32?20:x< -5?30.27:34.818;
  k.pavement(s,x,(a+47.8)/2,.34,47.8-a,0xa99888,.088,1.2);
  k.pavement(s,x+.256,(a+47.8)/2,.081,47.8-a,0xc3b3a6,.09,1.2)
 }
 for(let z of [34.881,44.368,47.8])k.pavement(s,-6.09,z,98.63,.46,0xb09e90,.101,1.6);
 k.pavement(s,-27.42,53.68,11.668,9.54,0xd6cfc1,.06,1.36);
 for(let x of [-48.8,-34.68,-24.15,-5.47,20.607,39.58])k.lamp(s,x,47.012,3.457);
 for(let x of [-45.796,-36.983,-13.86,5.69,23.74,36.563])k.bench(s,x,47.044,PI,0x864f37,2.71);
 for(let j=0;j<3;j++){
  const x=-7.327+j*19.37,z=51.149-j*.396;
  g.bed(s,x,z,17.34,1.325,.49,'hedge',0x638c40,.097);
  g.bed(s,x,z-.833,17.58,.676,.32,'bloom',[0xc52f46,0xff926c,0xf9edcf],.1)
 }
}
// Square glazing bars, steel cross ties and stair returns visible below
// the silver canopy. Keep the centre of the entrance free of columns.
function jiaoLanding(s,low){
 const b=(x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const silver=0xc4caca,metal=0x3b4b53,ash=0x8e9699;
 for(let j=0;j<14;j++){
  const x=-29.23+j*2.066;
  for(let k=0;k<4;k++)b(x,9.997,15.386+k*2.085,1.981,.079,1.986,[0xa7bcc0,0x849c9f,0x99b0b3][(3*k+j)%3]);
  b(x-.97,10.02,18.698,.097,.122,8.706,silver)
 }
 for(let j=0;j<5;j++){
  b(-15.882,10.041,14.352+j*2.061,28.9,.126,.121,silver);
  b(-15.891,9.524,15.368+j*1.813,28.181,.074,.138,0x6c7576)
 }
 for(let x of [-27.535,-22.29,-10.241,-3.785]){
  for(let sign of [-1,1]){
   brace(s,[x,8.646,18.898],[x,9.519,18.898+sign*2.71],.046,ash,6);
   b(x,9.416,18.898+sign*2.7,.272,.132,.356,metal)
  }
  s.f.post(...s.v(x,4.224,18.898),.233,.263,0x979695);
  s.f.post(...s.v(x,9.324,18.898),.208,.166,0xd6dddc)
 }
 for(let j=0;j<13;j++){
  const x=-22.794+j*1.062;
  b(x,6.491,14.708,.059,4.468,.085,0x99a8a7);
  if(j===12)continue;
  b(x+.527,4.879,14.714,1.012,.054,.045,0x91afb2);
  b(x+.531,6.641,14.704,1.011,.048,.048,ash)
 }
 b(-16.432,9.102,14.689,13.206,.627,.395,0x48595c);
 s.sign('大 学 生 活 动 中 心',-16.432,9.107,14.92,5.63,.554,'#f9eed4');
 for(let side of [-1,1]){
  const x=-16.432+side*8.904;
  for(let j=0;j<=8;j++){
   const t=j/8;
   b(x,lerp(4.087,low,t)+.503,19.178+10.512*t,.065,1.018,.069,ash);
   b(x,lerp(4.087,low,t)+.087,19.178+10.512*t,.135,.16,.127,0x777f81)
  }
  for(let h of [.706,1.01]){
   brace(s,[x,4.087+h,19.178],[x,low+h,29.69],h>1?.047:.028,silver,7);
   b(x,4.087+h,18.674,.076,.074,1.097,silver);
   b(x,low+h,30.012,.068,.077,.732,silver)
  }
 }
 for(let j=0;j<24;j++){
  const y=lerp(4.087,low,j/24),z=19.397+.438*j;
  b(-16.432,y+.004,z+.123,18.54,.019,.039,0x9b9b93);
  for(let i=-4;i<=4;i++)b(-16.432+i*2.038+(j%2)*.41,y+.011,z,.022,.018,.42,0xaaa9a0)
 }
 // A thin shadow in each fold, and a continuous return at the
 // recessed slit at the base of the red flank.
 for(let j=0;j<13;j++){
  const x=-2.181+1.468*j;
  b(x,7.754,34.138,.012,16.355,.024,0x992631)
 }
 for(let j=0;j<9;j++)b(6.844,.041+j*1.937,34.139,18.883,.016,.031,0xad2c35);
 b(13.142,3.685,34.275,6.251,.101,.277,0xb4b5ac);
 b(13.141,2.848,34.267,6.241,.091,.263,0x8a8c88);
 // Recessed glazing beneath the stepped east return.
 for(let j=0;j<7;j++){
  const x=-6.792+j*.682;
  b(x,2.304,31.722,.053,4.68,.109,0x909898);
  if(j<6)b(x+.341,2.38,31.658,.633,4.46,.048,j%3?0x486068:0x55717a)
 }
 for(let h of [.261,1.517,3.842,4.596])b(-4.701,h,31.761,4.246,.082,.172,0x9fa5a3);
 for(let x of [-6.681,-2.679])b(x,2.257,31.844,.382,4.862,.453,0xcbcac0);
 for(let j=0;j<12;j++)b(13.85+j*1.891,5.641,31.934,.068,.093,1.46,0x7f8584)
}
function jiaoParking(rows){
 // The photographed cars sit opposite the red blade. Keep the mapped
 // through-route for walkers and cyclists in front of the theatre clear.
 for(let [x,z,a,shade]of [[8.03,42.292,-1.62,0xf7f8f6],[11.214,42.408,1.573,0xc4b39a],[14.36,42.32,-1.61,0xf5f6f4]]){
  const u=507+Math.cos(.04)*x+Math.sin(.04)*z,v=-155.1-Math.sin(.04)*x+Math.cos(.04)*z;
  const y=height(u,v)+.138,row=[u,y,v,1,1,1,shade,-a];
  row.detail={x:u,y,z:v,color:shade,id:garageRows.length,parked:true,parts:[]};
  garageRows.push(row.detail);rows.push(row)
 }
}
