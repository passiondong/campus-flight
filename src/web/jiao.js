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
 // The westmost screen reads as an independent vertical rectangle in
 // the 2020 view from the teaching group. A grid stands off the dark glass.
 const w=setAxis(s,-57.384,-32.184,PI/2);
 w.box(0,9.384,.337,28.078,20.683,1.014,0x4b5256);
 w.box(0,9.168,1.108,26.577,19.228,.707,0x354452);
 for(let i=0;i<22;i++){
  const x=-12.893+i*1.23;
  for(let j=0;j<5;j++)elevationPanel(w,x,1.083+j*3.442,1.488,1.144,3.311,(i*3+7*j)%7<4?0x536974:0x35424c);
  trimWest(x,9.311,1.842,.103,18.744,.188,0x9b9c98)
 }
 function trimWest(...q){w.f.box(...w.v(...q.slice(0,3)),...q.slice(3),-w.angle)}
 for(let j=0;j<=26;j++)trimWest(0,.476+j*.696,2.097,27.139,.116,.283,0xd0d0c6);
 for(let x of [-13.756,13.756])w.box(x,9.212,1.268,.814,21.095,2.712,0x6b6967);
 w.box(0,19.236,1.255,27.162,.559,2.519,0x959593);
 t.sign('大学生活动中心',27.5,6.17,45.26,16.23,2.11,'#663422')
}
function roundTheatre(s){
 // The west lecture hall is a shallow ellipse. The glazing is inset into
 // light cladding, with separate stone rows at the sill, lintel and intermediate floor.
 const N=156,dark=0x49545a,cream=0xf0efeb;
 const arc=(u,r,y)=>s.v(.948*r*Math.cos(u*tau/N),y,r*.683*Math.sin(u*tau/N));
 const ribbon=(a,b,r,h,H,color)=>s.tops.quad(arc(a,r,h),arc(b,r,h),arc(b,r,H),arc(a,r,H),color,1,1,s.i);
 const oval=r=>s.ring(0,0,.948*r,N,.683/.948);
 recordPrism(s,oval(20.794),-1.311,4.01);
 s.mass(oval(18.55),-1.49,5.91,0,0x5d686b,0x716553);
 s.belt(oval(18.55),oval(21.86),3.996,4.31,0x8a8881);
 s.mass(oval(21.831),4.27,9.02,0,dark,0xbbbcb7);
 for(let i=0;i<N;i++){
  if(i>=60&&i<123||i<24||i>143){
   ribbon(i,i+1,20.812,-1.279,4.04,(i%5?0xd3cfc4:0xcac9bf));
   for(let n=0;n<7;n++)ribbon(i,i+1,20.831,.237+n*.543,.269+n*.543,0x968d81);
   if(i%3===0)ribbon(i,i+.027,20.834,.017,4.04,0x9a9289)
  }else{
   ribbon(i,i+1,20.458,-.26,4.04,0x384849);
   for(let a of [0,.5]){
    ribbon(i+a+.079,i+a+.492,20.492,.367,2.594,(i*7+2*a)%4?0x56717d:0x758991);
    ribbon(i+a+.079,i+a+.492,20.492,2.726,3.812,(i*5+2*a)%7<3?0x57717a:0x4d5b5b);
    ribbon(i+a,i+a+.079,20.516,.091,4.032,0xa6a8a6)
   }
   ribbon(i,i+1,20.537,2.608,2.723,0xa2a69e);
   ribbon(i,i+1,20.641,-.371,.349,0xc5c1b9);
   if(i%9===0)s.post(19.692*Math.cos(i*tau/N),1.98,14.192*Math.sin(i*tau/N),.218,4.736,0xb9b6ac)
  }
  for(let j=0;j<2;j++){
   const h=4.292+4.355*j,H=h+4.32;
   const glass=i%4===0;
   const color=(i*11)%13<4?0xd7dada:(i+j)%3===2?0xe9eae6:cream;
   if(glass){
    const lo=j?h:h+1.06,hi=j?h+3.107:H;
    if(j)ribbon(i,i+1,22.121,hi,H,color);
    else ribbon(i,i+1,22.121,h,lo,color);
    ribbon(i+.018,i+.968,22.066,lo,hi,0x536069);
    for(let k=0;k<3;k++)ribbon(i+.115,i+.888,22.094,lerp(lo,hi,k/3)+.064,lerp(lo,hi,(k+1)/3),
     [0x6b7f8b,0x839a9e,0x607880,0x8a9699][(k+j+(i>>2))%4]);
    for(let a of [i+.077,i+.93])ribbon(a,a+.048,22.127,lo,hi,0x444e4e);
    for(let k=0;k<=3;k++){
     const v=lerp(lo,hi,k/3);ribbon(i+.072,i+.936,22.137,v-.031,v+.027,0x384243)
    }
    if((i*13+j*3)%19<2){
     const y=lo+.076,Y=lo+1.03;
     s.tops.quad(arc(i+.096,22.587,y),arc(i+.93,22.587,y),arc(i+.93,22.131,Y),arc(i+.096,22.131,Y),0x4f656c,1,1,s.i);
     ribbon(i+.091,i+.934,22.608,y,y+.065,0x7d8580)
    }
    ribbon(i,i+.079,22.121,lo,hi,color);ribbon(i+.959,i+.997,22.121,lo,hi,color)
   }else{
    ribbon(i,i+.993,22.121,h,H,color);
    ribbon(i,i+.041,22.142,h,H,0x8f9490);
    ribbon(i,i+.993,22.161,j?h+3.093:h+1.064,j?h+3.123:h+1.094,0xa1a5a2)
   }
  }
  ribbon(i,i+1,22.131,4.17,4.307,0xd1d2cf);
  ribbon(i,i+1,22.164,8.598,8.675,0x737878);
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
// dark air gaps across the south return. The roof plan follows the mapped
// footprint. Facade proportions follow the SEU Education Foundation views.
function jiaoScreen(g){
 // The theatre's name and the recessed glazed gable face the round
 // auditorium. The short return with the two high slots faces Nangong
 // North Road. Use the west end of the shed as the section plane.
 const s=setAxis(g,26.94,-5.781,PI/2);
 const silver=0xe9ebe9,metal=0xc6cacb,shade=0x414f54,mat=0x859298;
 const X=[[-7.11,5.876],[-7.08,13.08],[6.79,20.33],[7.76,20.55],
  [32.96,20.55],[33.616,20.434],[34.218,19.972],[37.891,14.472],
  [38.225,13.754],[38.304,12.999],[38.238,12.246],[36.331,6.611],[35.81,6.055],[35.045,5.876]];
 const outside=(a,b,d=0)=>[a[0]+d*(b[0]-a[0]),a[1]+d*(b[1]-a[1])];
 const inner=X.map(([x,y])=>[x+(x<13?1.015:x>30?-1.147:0),y+(y>15?-1.04:y<9?.807:0)]);
 const Z=26.545;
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
 const rear=-11.35;
 s.block(-8.393,7.166,2.861,36.024,5.84,7.226,0,0xaaa9a2,0x9e9d98);
 recordPrism(s,[[-6.64,rear],[37.767,rear],[37.767,26.505],[-6.64,26.505]],5.913,20.52);
 // Glazed face sits behind both the metallic reveal and external blinds.
 for(let i=1;i<X.length-1;i++){
  s.tops.tri(flat(X[0],25.541),flat(X[i],25.541),flat(X[i+1],25.541),i%5===1?0x344149:0x38474b,undefined,s.i);
  s.tops.tri(flat(X[0],rear),flat(X[i],rear),flat(X[i+1],rear),0xa6a8a7,undefined,s.i)
 }
 for(let i=0;i<X.length;i++){
  const n=(i+1)%X.length,p=X[i],q=X[n],r=inner[i],b=inner[n];
  panel(r,b,25.483,Z,0x676b6d);
  const steps=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/1.47);
  for(let j=0;j<steps;j++){
   const a=j/steps,c=(j+1)/steps,f=Math.min(c,a+.013/steps);
   rim(outside(p,q,a),outside(p,q,c),outside(r,b,a),outside(r,b,c),Z,((j+3*i)%7===0)?0xd5d4cf:silver);
   rim(outside(p,q,a),outside(p,q,f),outside(r,b,a),outside(r,b,f),Z+.013,0x858686)
  }
  panel(p,q,rear,Z,i===13?0x9c9b98:0x767d83);
  if(i<4||i===13)continue;
  const seam=[p[0]+.048,p[1]],tip=[q[0]+.048,q[1]];
  side(seam,tip,22.895,Z,i);
  side(seam,tip,rear,-8.52,i);
  if(i<7||i===12){
   panel(seam,tip,-8.570,22.265,0xd9d9d4)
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
  s.box(x,(a+b)/2,25.767,.109,b-a,.376,shade);
  if(j%5===2)s.box(x+.127,(a+b)/2,25.873,.173,b-a,.392,0x9ea2a0);
  const end=x+1.391,[c,d]=crossings(vertical,end);
  if(!Number.isFinite(c))continue;
  const t=(x,y)=>s.v(x,y,25.616);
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
  s.box((a+b)/2,y,26.248,b-a,.105,.323,mat);
  s.box((a+b)/2,y+.047,26.39,b-a,.051,.067,0xd6d7d4)
 }
 // In both foundation photographs the high slit is separated from
 // the lower grille by a wide fold in the silver skin. Wrap the
 // three staggered panel runs round the south return on the same curve.
 const edgeAt=(y,push=.084)=>[crossings(X,y)[1]+push,y];
 const trim=(a,b,z1,z2,offset,col)=>panel(edgeAt(a,offset),edgeAt(b,offset),z1,z2,col);
 const folded=(z1,z2,a,b)=>{
  const layers=[a,...X.map(r=>r[1]).filter(y=>y>a+.002&&y<b-.002).sort((a,b)=>a-b),b];
  const n=Math.max(1,Math.round((z2-z1)/1.653));
  for(let k=0;k<n;k++){
   const u=lerp(z1,z2,k/n),v=lerp(z1,z2,(k+1)/n);
   for(let j=1;j<layers.length;j++){
    const f=layers[j-1],g=layers[j];
    trim(f,g,u,v,.105,(k+j*5)%7?0xe3e4df:0xd5d7d5);
    trim(f,g,u,u+.027,.118,0x92999d)
   }
  }
 };
 folded(-8.57,22.31,6.128,6.913);
 folded(16.129,22.306,6.89,14.336);
 folded(-8.56,-4.975,6.89,14.336);
 folded(-8.56,22.306,14.291,16.926);
 folded(-8.56,22.306,18.486,19.959);
 for(let [a,b]of [[-8.56,-7.425],[-4.991,-2.166],[15.727,22.306]])folded(a,b,16.915,18.507);
 for(let [a,b]of [[-7.447,-4.979],[-2.177,15.765]]){
  trim(16.894,18.527,a,b,.151,0x29373f);
  trim(16.871,17.011,a,b,.207,0x7e8483);
  trim(18.321,18.506,a,b,.196,0x1d2528);
  for(let z=a+.116;z<b;z+=1.619)trim(16.91,18.481,z,z+.089,.187,0x77878d)
 }
 for(let y of [7.102,9.026,10.902,12.777,14.294,15.568,16.919,18.452,19.642]){
  const full=y>14.123;
  for(let [x,z]of (full?[[-8.575,22.287]]:[[-8.575,-4.986],[16.118,22.287]]))trim(y,y+.028,x,z,.152,0x969d9c)
 }
 for(let z of [-8.722,22.579]){
  for(let j=7;j<12;j++)trim(X[j+1][1],X[j][1],z-.264,z+.271,.153,0x405159);
  trim(14.429,19.93,z-.272,z+.269,.144,0x3f4b4f)
 }
 // Behind the horizontal fins, the glazing breaks into setback panes.
 for(let j=0;j<14;j++){
  const z=-4.979+1.504*j;
  trim(6.924,12.209,z,z+1.459,.089,[0x364b50,0x486067,0x4e686f,0x415559][j%4]);
  trim(12.215,14.293,z,z+1.457,.094,[0x50676f,0x364b50,0x455e66][j%3])
 }
 for(let j=0;j<8;j++){
  const y=7.121+.976*j,edge=crossings(X,y)[1];
  const a=-4.971,b=16.09;
  s.box(edge+.236,y,(a+b)/2,.577,.159,b-a,0xc8caca);
  s.box(edge+.52,y+.048,(a+b)/2,.086,.109,b-a,0xdfded8);
  if(j===0||j===7)s.box(edge+.09,y+.123,(a+b)/2,.316,.061,b-a,shade)
 }
 for(let z of [-4.959,-2.477,-.288,3.82,8.093,11.981,13.944,16.093]){
  brace(s,[36.591,6.944,z],[38.476,12.433,z],.102,shade,5);
  brace(s,[38.476,12.433,z],[38.423,14.389,z],.105,shade,5);
  for(let y of [8.097,10.049,12.001,13.952])s.box(crossings(X,y)[1]+.318,y-.197,z,.139,.364,.111,0x576569)
 }
 for(let j=0;j<16;j++){
  const z=-10.818+2.688*j;
  if(z<26)s.box(34.791,19.191,z,.36,.176,.042,0x8b8f8f)
 }
 for(let i=0;i<4;i++)solarRoof(s,19.522,-6.72+i*8.633,20.801,24.21,8.131,18,8);
 s.box(19.441,20.57,7.452,25.72,.182,36.83,0xcdc8ba);
 for(let j=0;j<2;j++)s.box(19.798,20.67,24.71+j*.65,24.18,.249,.343,0x909998)
}

// The red wall stops well short of the bowed end. A narrow window wraps
// the radiused corner, below the four bronze panels and above the apron.
function jiaoBlade(s){
 const t=setAxis(s,1.522,-1.213,PI/2),red=0xc13136,end=0x9f2028;
 const trim=(x,y,z,w,h,d,col)=>t.f.box(...t.v(x,y,z),w,h,d,col,-t.angle);
 t.box(14.769,6.733,5.274,21.912,15.176,2.457,red);
 t.box(14.774,14.351,5.274,21.911,.123,2.469,end);
 t.box(25.989,6.734,4.946,.623,15.16,1.796,end);
 const corner=(y,u,d=0)=>t.v(25.696+(.627+d)*Math.sin(u),y,5.871+(.647+d)*Math.cos(u));
 for(let j=0;j<10;j++){
  const a=j*PI/20,b=(j+1)*PI/20;
  for(let [v,y,d,c] of [[-.53,3.344,0,j<6?red:end],[3.344,3.946,.018,0x5a747a],[3.946,14.361,0,j<6?red:end]]){
   t.tops.quad(corner(v,a,d),corner(v,b,d),corner(y,b,d),corner(y,a,d),c,1,1,t.i)
  }
 }
 for(let j=0;j<14;j++)trim(4.377+1.521*j,7.117,6.513,.013,14.269,.019,0xa83236);
 for(let j=0;j<10;j++)trim(14.823,.135+j*1.557,6.52,21.848,.016,.027,0xb73236);
 trim(23.438,3.659,6.539,4.532,.632,.058,0x27393f);
 for(let j=0;j<5;j++){
  trim(21.623+j*.904,3.663,6.576,.844,.501,.052,[0x47606b,0x3d5359,0x688088,0x4f656f,0x91a7ac][j]);
  trim(21.189+j*.904,3.662,6.614,.052,.58,.062,0x353e47)
 }
 for(let y of [3.344,3.95])trim(23.431,y,6.582,4.564,.054,.141,0x39383a);
 trim(26.333,3.655,4.962,.098,.636,1.822,0x293c41);
 for(let j=0;j<2;j++)trim(26.407,3.648,4.497+j*.899,.061,.521,.816,j?0x6b838f:0x496067);
 for(let i=0;i<4;i++){
  const y=12.773-i*1.693;
  trim(23.049,y,6.602,1.034,1.181,.145,0x532723);
  trim(23.049,y+.59,6.701,1.047,.024,.043,0xb78d64)
 }
 columnSign(t,'焦廷标馆',23.049,10.234,6.738,1.231,6.629,'#cfac78');
 // The wall returns to a darker metal screen, between the canopy and
 // the theatre shell. Keep the landing clear in front of it.
 s.box(-1.233,8.517,12.981,3.012,12.102,18.684,0x495056);
 s.box(-1.194,5.581,24.347,2.772,.769,1.301,0x9e9f9d);
 s.box(-2.172,3.096,23.91,.588,6.473,8.076,0x2c4246);
 for(let j=0;j<=7;j++)s.box(-2.488,3.121,20.21+j*1.081,.102,5.314,.071,0x9da7a1);
 for(let y of [1.11,2.63,3.84,5.21])s.box(-2.492,y,23.941,.138,.077,7.888,0x9ba3a2);
 s.box(-.587,5.741,28.343,4.073,.398,3.78,0xa1a3a2);
 for(let x of [2.414,8.553,14.371]){
  s.box(x,3.4,29.833,1.008,5.38,1.039,0xd0d2d0);
  for(let i=1;i<=5;i++)trimColumn(s,x,.872+i*.861,29.833,1.032,.027,1.071,0x898e8a)
 }
 function trimColumn(t,x,y,z,w,h,d,col){t.f.box(...t.v(x,y,z),w,h,d,col,-t.angle)}
 s.box(7.786,5.871,31.307,15.409,.359,1.27,0xb9bec0);
 for(let j=0;j<13;j++){
  const x=-1.584+j*1.425;
  elevationPanel(s,x,.911,27.786,1.388,4.485,j%4===1?0x526c73:0x3d555f);
  s.box(x-.695,3.143,27.889,.081,4.62,.134,0x97a197)
 }
 for(let y of [1.147,2.608,3.854,5.229])s.box(6.847,y,27.887,18.617,.093,.131,0xa8aeab);
 for(let k=0;k<6;k++){
  const z=25.446+k*.396,h=.927-.193*k;
  s.box(-3.744,h-.532,z,2.483,1.064,.401,0xc6c5bd);
  trimColumn(s,-3.744,h-.033,z+.202,2.479,.046,.044,0x8f8b87)
 }
 recordStairs(s,-3.744,25.446,2.481,.927,6,.396,0,-.231)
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
 deckSlab(s,16.398,7.2,37.784,48.15,floor,2.095,0xbab5aa);
 for(let i=0;i<6;i++){
  const h=floor-i*.201;
  s.box(18.461,h-.335,31.335+.408*i,31.566,.67,.422,0xbebeb8);
  s.box(18.461,h-.038,31.54+.408*i,31.584,.046,.041,0x858586)
 }
 recordStairs(s,18.461,31.33,31.566,.927,6,.408,1,-.279);
 for(let j=0;j<8;j++){
  const z=-14.79+j*6.293;
  s.box(33.797,3.34,z,.964,5.284,.998,silver);
  s.box(31.862,3.34,z,.233,5.284,1.05,0x7a8587)
 }
 for(let i=0;i<4;i++)s.box(15.889+i*5.817,3.24,29.77,.987,5.373,.939,silver);
 s.box(24.442,5.831,31.793,22.66,.378,1.572,0xb9bec0);
 lobby(s,25.11,27.895,floor,12.211,6,0x9ea3a4,0x42565d,4.811);
 jiaoScreen(s);
 jiaoBlade(s);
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
 deckSlab(s,-6.072,16.734,2.143,5.123,h,4.712,0xb4b5b1);
 s.box(-5.986,2.128,19.197,2.167,3.587,.169,0x5c6463);
 for(const y of [4.241,5.04])s.box(-6.084,y,19.031,1.872,.078,.117,0xabb3b4);
 s.box(-17.391,9.756,17.696,25.024,.392,6.27,silver);
 s.box(-17.391,9.546,20.934,25.46,.161,.241,slate);
 for(let i of [-27.535,-22.29,-10.241,-6.061]){
  const x=i;
  s.post(x,6.737,18.898,.141,5.94,0xabb1b1);
  s.box(x,9.492,17.681,.117,.14,6.241,0x818887)
 }
 for(let i=0;i<19;i++)s.box(-28.8+i*1.269,9.537,17.641,.057,.038,6.261,0x777981);
 jiaoLanding(s,low)
}

// The cycle and pedestrian paths share the granite square. The banding
// follows the hall axis. Keep the T junction at x = -28 unobstructed.
function jiaoPlaza(k){
 const s=k.site(507,-155.1,-.04),g=k.garden,col=0xcfcac2;
 // The mapped apron widens to the northwest where the two campus
 // paths meet. Fit the grid to that edge, not to the road centre.
 const west=z=>-100.047+(z+39.441)*.21286,grid=0xb0aaa1;
 for(let j=0;j<38;j++){
  const d=88.257/38,z=-39.434+(j+.5)*d,x=west(z),end=-55.412;
  k.pavement(s,(x+end)/2,z,end-x,d+.005,col,.059,2.65)
 }
 k.pavement(s,-51.453,-1.002,8.314,40.726,col,.053,1.92);
 k.pavement(s,53.826,19.684,20.842,55.65,col,.062,2.3);
 k.pavement(s,39.778,6.228,7.317,26.815,col,.052,2.1);
 k.pavement(s,-46.466,50.291,63.667,2.93,col,.058,2.37);
 for(let z of [-28.256,-18.878,-9.499,-.12,9.259,18.638,28.017,34.881,44.368]){
  const x=west(z)+.201,end=z>29?-55.488:-50.347;
  k.pavement(s,(x+end)*.5,z,end-x,.288,grid,.084,2.7)
 }
 for(let x=-88.5;x<-54;x+=9.015){
  const end=Math.min(48.461,(x+100.041)/.21286-39.457);
  k.pavement(s,x,(end-39.114)/2,.285,end+39.114,grid,.089,2.77)
 }
 for(let z of [-2.274,7.036,16.346,25.656,34.881,44.368])k.pavement(s,53.713,z,20.856,.238,grid,.085,2.668);
 for(let x of [46.703,55.718])k.pavement(s,x,19.723,.254,55.13,grid,.089,2.797);
 const shadow=(x,z)=>1-.44*Math.exp(-Math.max(0,z-(x< -27?20:x< -6?29.1:33.6))*.59);
 k.pavement(s,-6,34.11,99,29.6,col,.065,1.65,shadow);
 for(let x=-52.44;x<43;x+=9.015){
  const a=x< -32?20:x< -5?30.27:34.818;
  k.pavement(s,x,(a+47.8)/2,.34,47.8-a,0xa99888,.088,1.2);
  k.pavement(s,x+.256,(a+47.8)/2,.081,47.8-a,0xc3b3a6,.09,1.2)
 }
 for(let z of [34.881,44.368,47.8])k.pavement(s,-6.09,z,98.63,.46,0xb09e90,.101,1.6);
 k.pavement(s,-27.42,53.68,11.668,9.54,0xd6cfc1,.06,1.36);
 for(let x of [-62.41,-41.185,20.607,39.58])k.lamp(s,x,47.012,3.457);
 for(let x of [-58.416,-38.589,-11.194,5.69,23.74,36.563])k.bench(s,x,47.044,PI,0x864f37,2.71);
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
 for(let j=0;j<12;j++){
  const x=-29.23+j*2.066;
  for(let k=0;k<3;k++)b(x,9.997,15.386+k*2.085,1.981,.079,1.986,[0xa7bcc0,0x849c9f,0x99b0b3][(3*k+j)%3]);
  b(x-.97,10.02,17.533,.097,.122,6.276,silver)
 }
 for(let j=0;j<4;j++){
  b(-17.436,10.041,14.352+j*2.101,25.327,.126,.121,silver);
  b(-17.401,9.524,14.841+j*1.813,25.113,.074,.138,0x6c7576)
 }
 for(let x of [-27.535,-22.29,-10.241,-6.061]){
  for(let sign of [-1,1]){
   brace(s,[x,8.646,18.898],[x,9.519,18.898+sign*1.74],.046,ash,6);
   b(x,9.416,18.898+sign*1.74,.272,.132,.356,metal)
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
 for(let j=0;j<12;j++)b(13.85+j*1.891,5.641,31.934,.068,.093,1.46,0x7f8584)
}
function jiaoParking(rows){
 // The photographed cars sit opposite the red blade. Keep the mapped
 // through-route for walkers and cyclists in front of the theatre clear.
 for(let [x,z,a,shade]of [[-2.68,37.064,-1.62,0xf7f8f6],[.547,37.144,1.573,0xc4b39a],[3.694,37.176,-1.61,0xf5f6f4]]){
  const u=507+Math.cos(.04)*x+Math.sin(.04)*z,v=-155.1-Math.sin(.04)*x+Math.cos(.04)*z;
  const y=height(u,v)+.138,row=[u,y,v,1,1,1,shade,-a];
  row.detail={x:u,y,z:v,color:shade,id:garageRows.length,parked:true,parts:[]};
  garageRows.push(row.detail);rows.push(row)
 }
}
