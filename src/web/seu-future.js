'use strict';
// P13, between Materials and Sanjiang East. The gate apron, envelope and
// equipment layout are estimated from SEU's dated construction photographs.
// The five storeys are from procurement documents. No public interior plan.
const FutureLab=(()=>{
 const angle=-.0606,x=45.782,z=-220.95,base=2.086;
 const source='https://jbjsc.seu.edu.cn/2026/1201/c44715a591470/page.htm';
 const portal=[-12.75,30.5],bays=[[-52.7,-16.75],[-8.75,26.5],[34.5,70.75]];
 const curve=Array.from({length:25},(_,i)=>{
  const a=Math.PI*(i/24+.5);return [-64.45+13.4*Math.cos(a),-4.19+10.68*Math.sin(a)]
 });
 const plan=[[-64.45,-19.814],[70.38,-19.814],[70.38,12.678],
  ...bays.slice().reverse().flatMap(([a,b])=>[[b,12.678],[b,22.4],[a,22.4],[a,12.678]]),
  [-64.45,12.678],...curve];
 const yard=[[-65.6,-24.32],[74.26,-24.32],[74.26,51.48],[50.92,71.85],[30.253,73.084],
  [1.84,48.78],[-29.64,35.045],[-60.22,24.72],[-80.5,11.63],[-81.4,-2.21]];
 const approach=[[51.2,27.7],[43.24,30.6],[35.22,36.7],[27.5,46.31],[23.5,53.9],[18.41,60.3],[13.51,69.55],[8.69,76.93],[5.842,86.64],[5.665,90.28]];
 const west=[[-62.38,14.73],[-64.8,19.02],[-70,20.33],[-77.74,19.288],[-82.7,15.6],[-85.988,21.17]];
 function prepare(d,paths){
  if(d.k!=='seu'||d.b.some(b=>b.id==='seu-future'))return;
  // On the photos the southern apron is approximately on grade. Retain
  // the original ridge at the street and blend into it in the lawn. Leave
  // a full terrain-cell buffer to Sanjiang East and the western service lane.
  const step=d.r*2/(d.g-1);
  for(let j=0;j<d.g;j++){
   const a=j*step-d.r-z;if(a<-34||a>71)continue;
   for(let i=0;i<d.g;i++){
    const b=i*step-d.r-x,u=.998164*b-.06056*a,v=.998164*a+.06056*b;
    const k=Math.min(1,(u+66)/18,(82.81-u)/13.37,(v+23.44)/26.4,(53.73-v)/19,
     (46.32+.722*u+9.27*clamp((u+42)/20,0,1)-v)/10.11);
    if(k<=0)continue;
    const n=j*d.g+i;
    d.ht[n]=Math.max(d.ht[n],Math.round(lerp(d.ht[n],19.9,k*k*(3-2*k))))
   }
  }
  const b={id:'seu-future',x,z,k:'edu',l:5,s:0,i:1,h:30.62,roof:'',
   n:'未来技术楼',zh:'未来技术楼 · 2026 年 11 月竣工验收阶段',
   sourceUrl:source,sourceLabel:'东南大学基建处 · 地上五层，轮廓及高度估算',
   alias:'P13 未来技术学院 Future Technology Building 三江东路'};
  const s=new Site(b,0,null,null,null,angle);
  b.a=Math.round(Math.abs(plan.reduce((v,[x,z],i)=>{const [u,t]=plan[(i+1)%plan.length];return v+x*t-z*u},0))/2);
  b.p=[plan.map(p=>s.pt(...p))];d.b.push(b);
  for(const [w,pts]of [[6.7,[[-57.62,-32.06],[-53.19,-29.1],[77.43,-29.1],[81.24,-26.58],[81.24,28.09],[79,43.21],[65.12,63.73],[59.61,71.69],[50.662,78.82],[32.67,86.24],[15.287,96.78],[13.823,100.166]]],
    [6.6,approach],[4.372,west],[3.564,[[-81.28,-7],[-80.32,5.39],[-76.45,11.81],[-69.25,14.9],[-64.6,15]]],
    [4.626,[[-8.23,35.03],[-21.51,41.3],[-25.93,47.35],[-32.12,54.36]]],
    [3.672,[[73.14,27.7],[65.83,32.14],[58.12,32.96],[44.34,31.06]]]]){
   const p=pts.map(q=>s.pt(...q));paths.set(p,'seuStone');d.roads.push(['walk',w,p,0,'','footway'])
  }
 }
 function clear(x0,z0){
  if(D.k!=='seu'||x0<-45||x0>142||z0<-266||z0>-116)return false;
  const u=(x0-x)*.998164-(z0-z)*.06056,v=(z0-z)*.998164+(x0-x)*.06056;
  return u>=-85&&u<85.94&&v> -33.91&&v<Math.min(96.33,Math.max(35.29,57.11+.632*u),122.2-.692*u)&&
   (u>-67||v> -28-(u+67)*.93)||v>22&&v<96.64&&Math.abs(u-16.2)<13.92&&z0<-126
 }
 function paint(c){
  c.save();c.translate(x,z);c.rotate(angle);
  poly(c,[yard],'#95a866','#c3b7a2',.63);
  poly(c,[[[-81.81,7.4],[-65.22,-24.95],[73.71,-24.95],[73.71,28.92],[-55.18,28.92],[-72.69,17.04]]],'#c7c4b9');
  road(c,approach,7.26,'#d2cbbd');road(c,west,4.95,'#c8c7bf');
  road(c,[[-32.37,30.43],[-26.56,31.17],[-12.5,37.92],[2.82,40.86],[31.05,40.49]],2.87,'#cabcac');
  road(c,[[63.41,33],[65.8,40.37],[60.94,49.72],[54.78,52.82],[44.77,52.36],[36.7,53.1],[25.47,55.19]],3.31,'#d9d6c9');
  c.restore()
 }
 function build(s){
  s.base=base;s.b.y=base+s.b.h;
  const wall=0xe6e3df,cream=0xf0ede5,silver=0xcfd1d1,edge=0xb7b5ae,joints=0xa5a2a1,
   cyan=0x6eb1b6,light=0x83c3c3,glass=0x375461,ink=0x2a3943,slate=0x475766,brown=0x695350;
  const trim=(x,y,z,w,h,d,c,ang=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-angle-ang);
  // The top floor continues across all three deep lower wings. The alternating
  // panels behind the white brise-soleil are visible from both ends.
  s.block(2.965,-3.568,134.83,32.492,-4.2,31.44,0,glass,0xb2afa9);
  function ribbons(t,length,start,end,n){
   const f=(u,y,v,w,h,d,c)=>t.f.box(...t.v(u,y,v),w,h,d,c,-t.angle);
   const w=length/n;
   f(0,(start+end)/2,.06,length,end-start,.184,ink);
   for(let j=0;j<n;j++){
    const u=(j+.5)*w-length/2;
    if(j%6===1||j%6===2||j%11===4)f(u,(start+end)/2,.192,w-.045,end-start,.11,j%3===2?light:cyan);
    f(u-w/2,(start+end)/2,.28,.086,end-start,.101,slate)
   }
   for(let y=end-.28;y>start;y-=1.224){
    f(0,y-.17,.37,length+.167,.238,.29,slate);
    f(0,y,.563,length+.44,.369,.716,silver);
    f(0,y+.127,.942,length+.481,.186,.071,cream)
   }
   f(0,end+.237,.11,length+.32,.64,1.54,wall)
  }
  ribbons(setAxis(s,2.965,12.678),134.83,18.92,27.24,89);
  ribbons(setAxis(s,-58.862,12.678),11.14,1.72,18.83,8);
  for(const side of [-1,1]){
   const t=setAxis(s,2.965+67.415*side,-3.568,-side*PI/2);
   ribbons(t,32.483,side<0?18.9:2.63,27.24,22);
   if(side<0)for(const u of [-13.31,13.72]){
    const g=setAxis(t,u,0);
    ribbons(g,5.13,2.72,18.71,4)
   }
  }
  // North court elevation facing Materials.
  const rear=setAxis(s,2.965,-19.814,PI);
  ribbons(rear,134.81,3.4,27.24,89);
  for(let j=0;j<=18;j++){
   const u=(j/18-.5)*134.12;
   rear.box(u,12.14,.93,.38,30.87,.49,j%3?wall:cream)
  }
  for(const u of [-45.2,-9.7,37.88]){
   rear.box(u,12.4,.69,5.44,31.1,2.376,wall);
   rear.box(u,15.7,1.942,1.42,22.37,.25,ink);
   for(let j=0;j<11;j++)rear.box(u,5.4+j*2.034,2.052,1.47,.114,.179,silver)
  }
  trim(2.965,-1.693,-19.96,134.66,3.71,.53,brown);
  for(let j=0;j<3;j++){
   const [a,b]=bays[j],span=b-a,m=(a+b)/2;
   const upper=j===0?6.638:-3.94;
   s.block(m,17.46,span,9.88,upper,19.976-upper,0,wall,0xa67b69);
   if(!j)s.block(m+4.781,17.46,span-9.562,9.88,-2.89,9.54,0,wall);
   trim(m,20.07,22.43,span+.1,.231,.213,silver);
   trim(m,20.045,17.7,span-.249,.078,9.17,0x9d7966);
   for(const dir of [-1,1]){
    const u=m+dir*span/2;
    trim(u,20.062,17.621,.159,.222,9.78,cream);
    for(let k=0;k<8;k++)trim(u+.008*dir,(upper+19.91)/2,13.27+k*1.179,.075,19.91-upper,.028,joints);
    if(dir===-1)for(let k=0;k<8;k++)trim(u-.093,18.73-k*1.291,14.38,.124,.316,1.9,ink)
   }
   if(!j)trim(a+4.792,6.619,17.414,9.6,.096,10.021,edge);
   const notches=[
    [[.153,13.53,20],[.367,4.58,20],[.558,.74,12.32],[.747,10.76,20],[.89,.74,13.39]],
    [[.082,6.31,20],[.217,.74,8.51],[.467,10.153,20],[.637,.74,8.84],[.866,6.788,20]],
    [[.221,8.218,20],[.422,.74,10.038],[.621,9.89,20],[.824,.74,9.708]]
   ][j];
   for(let k=1;k<20;k++){
    const lo=!j&&k<6?6.673:.81;
    trim(a+span*k/20,(lo+19.97)/2,22.41,.033,19.97-lo,.051,0xb9b6b3)
   }
   for(let k=1;k<11;k++){
    const low=!j&&k<4?9.558:0;
    trim(m+low/2,k*1.737+.838,22.421,span-low,.027,.04,0xd2cfca)
   }
   for(const [pos,lo,hi]of notches){
    const u=a+pos*span,h=hi-lo,w=1.891;
    trim(u,lo+h/2,22.456,w+.204,h,.11,0x817e79);
    trim(u,lo+h/2,22.53,w,h-.089,.09,ink);
    for(let k=1;k<=3;k++)trim(u+w*(k/4-.5),lo+h/2,22.587,.045,h,.073,slate);
    for(let y=1.137;y<19.917;y+=1.708)if(y>lo+.08&&y<hi-.08){
     trim(u,y,22.592,w+.053,.091,.117,0x706e69);
     if(y>lo+1.77&&y<hi-.67)trim(u,y-.722,22.58,w-.226,.899,.069,glass)
    }
    for(const dir of [-1,1])trim(u+dir*(w/2+.03),lo+h/2,22.66,.082,h,.441,0xc8c4be)
   }
   const low=!j?9.56:0;
   trim(m+low/2,-.612,22.439,span-low,2.742,.217,brown);
   trim(m+low/2,.757,22.481,span-low,.093,.271,edge)
  }
  // Two deeply recessed stairs/lifts separated by the three pale stone bays.
  for(const u of portal){
   s.block(u,16.725,7.981,8.321,-3.8,31.392,0,glass,0x868a89);
   for(let k=-3;k<=3;k++){
    trim(u+k*1.064,13.445,20.967,1.014,26.59,.146,k===-2||k===0?cyan:glass);
    trim(u+k*1.064-.511,13.445,21.057,.068,26.53,.098,0x8ba6a9)
   }
   for(const dir of [-1,1]){
    s.box(u+dir*3.694,13.427,17.691,.597,28.531,10.577,wall);
    trim(u+dir*3.594,13.45,22.953,.094,28.446,.096,edge)
   }
   for(const y of [4.683,9.643,14.434,19.295,26.936]){
    trim(u,y,21.856,7.847,.387,2.073,cream);
    trim(u,y-.291,21.763,7.44,.186,1.933,edge)
   }
   trim(u,27.547,17.726,8.35,.819,11.052,cream);
   trim(u,2.125,21.109,5.715,3.93,.224,ink);
   for(let i=-2;i<=2;i++)trim(u+i*1.11,1.899,21.264,.095,3.512,.121,silver);
   trim(u,3.262,21.277,5.797,.163,.195,silver)
  }
  // Half-round western auditorium and the horizontal cantilever over its door.
  s.mass(curve,-2.52,19.6,0,0xdededa,0x9d7966);
  s.belt(curve,curve,16.641,17.42,cream);
  for(const y of [2.26,7.32,12.5,16.49])s.belt(curve,curve.map(([a,b])=>[a-.073,b+(b+4.19)*.004]),y,y+.089,edge);
  for(let j=1;j<curve.length-1;j++){
   const [x,z]=curve[j],u=(x+64.45)/13.4,v=(z+4.19)/10.68;
   trim(x+u*.031,8.31,z+v*.031,.045,16.18,.043,0xb1b1af);
   if([2,18].includes(j)){
    const a=Math.atan2(-u,v),x1=x+u*.058,z1=z+v*.058;
    trim(x1,11.54,z1,1.615,10.086,.15,ink,a);
    for(let k=0;k<5;k++)trim(x1+u*.064,6.60+2.027*k,z1+v*.064,1.66,.092,.117,silver,a)
   }
  }
  s.box(-55.927,6.183,19.853,24.225,.947,13.848,wall);
  for(const u of [-64.91,-44.8])s.box(u,2.294,23.526,.987,7.31,1.649,edge);
  s.block(-50.336,14.49,12.916,3.812,-1.8,7.65,0,0x418c95);
  trim(-50.336,2.393,16.488,11.14,4.538,.112,0x306072);
  for(let j=-5;j<=5;j++)trim(-50.336+j*1.067,2.416,16.603,.095,4.64,.167,0xabbfc2);
  trim(-50.336,3.708,16.612,11.542,.149,.193,silver);
  trim(-55.966,6.639,19.713,24.44,.244,14.319,silver);
  trim(-55.966,6.803,19.713,24.029,.101,13.856,0xaaa9a4);
  for(let u=-66.321;u<-44;u+=1.971)trim(u,5.688,21.832,1.17,.079,.192,0xfff3d1);
  // Parapet, open rail over the north facade, ducts and two solar arrays.
  for(const dir of [-1,1]){
   s.box(2.965,27.591,-3.568+dir*16.15,135.136,.747,.407,wall);
   s.box(2.965+dir*67.294,27.59,-3.56,.46,.737,32.455,wall);
   s.box(2.964+dir*63.055,28.26,-4.72,8.02,2.012,25.616,silver);
   for(let j=0;j<7;j++){
    trim(2.964+dir*63.055,29.345,-15.58+j*3.624,7.979,.169,3.474,wall);
    trim(2.96+dir*55.731,28.18,-13.721+j*3.061,6.525,1.967,2.297,edge)
   }
  }
  for(let j=0;j<=14;j++)trim(-63.62+j*9.498,28.911,-18.968,.518,3.427,.617,wall);
  trim(2.951,30.334,-18.997,134.253,.533,.864,cream);
  trim(2.951,27.502,-18.72,131.311,.958,.82,wall);
  for(const [u,v,w,d]of [[-30.12,-5.65,19.5,4],[-36.4,3.13,31.9,3.9],[21.84,-6.4,15.31,4.57],[40,5.11,14,3.7]]){
   const n=Math.floor(w/3.324);
   for(let j=0;j<n;j++){
    const a=u+(j+.5-n*.5)*w/n;
    trim(a,28.13,v,w/n-.17,1.77,d,0xe3e0d8);
    trim(a,28.27,v+d*.501,w/n-.54,1.046,.115,slate);
    s.post(a,29.071,v,1.152,.164,0x939897);
    s.post(a,29.17,v,.881,.074,slate);
    s.post(a,29.221,v,.232,.071,0xb7b7ae)
   }
  }
  for(const [u,v,w,d]of [[-40.22,1.11,33.541,.33],[-40.22,1.82,33.541,.33],
    [-37.63,-3.057,38.71,.275],[29.64,-1.69,48.11,.217],[29.64,-1.162,48.11,.245],
    [-24.821,-3.24,.26,9.19],[45.1,-4.311,.212,10.46]]){
   trim(u,27.812,v,w,.238,d,silver);
   trim(u+(w>d?w*.49:0),27.56,v+(w>d?0:d*.49),.316,.715,.313,slate)
  }
  for(let j=0;j<13;j++){
   trim(44.536,28.167,-15.957+j*1.117,8.229,1.724,.639,j%4===0?silver:edge);
   trim(-19.78+j*1.071,28.342,2.94,.593,2.11,5.138,0xd3d3cd)
  }
  for(const [u,v,w,d]of [[-1.33,-11.48,70.531,6.852],[14.58,7.293,27.66,8.367]]){
   const n=Math.round(w/3.58);
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const x=u+(i+.5-n*.5)*w/n,z=v+(j-1)*d/3,X=w/n/2-.056,Z=d/6-.076;
    trim(x,27.817,z,.376,1.132,1.438,slate);
    const q=(a,b)=>s.v(x+a*X,28.601-b*.342,z+b*Z);
    s.tops.quad(q(-1,1),q(1,1),q(1,-1),q(-1,-1),i%3===2?0x314359:0x343f55,1,1,s.i)
   }
  }
  const flat=.312;
  deckSlab(s,8.911,24.795,126.693,4.63,flat,4.494,0xd2cec5);
  deckSlab(s,-55.875,19.425,24.872,13.921,flat,1.219,0xd2cec5);
  for(const u of portal)deckSlab(s,u,21.724,7.87,2.007,flat,3.984,0xc8c3b9);
  for(let j=0;j<32;j++)trim(-53.813+j*4.042,flat+.005,24.776,.043,.029,4.525,0xaea79c);
  for(const [u,w,n]of [[-47.26,13.22,3],[-12.75,12.479,4],[30.5,12.333,3],[60.45,17.622,3]]){
   s.stairs(u,27.313,w,flat,n,.414);
   for(const dir of [-1,1])for(let k=0;k<n;k++){
    const x=u+dir*(w/2+.133),z=27.314+k*.414;
    const h=lerp(flat,height(...s.pt(x,27.112+n*.414))-base,k/n)+.149;
    s.box(x,(h-4.193)/2,z,.315,4.193+h,.429,0xb8b6b3)
   }
  }
  deckSlab(s,-62.945,15.027,11.262,4.971,flat,1.166,0xc8c5c0);
  const blade=setAxis(s,-68.261,15.147,PI/2);
  blade.stairs(0,.19,4.11,flat,3,.429);
  for(let j=0;j<6;j++)trim(-56.624,.332,13.94+2.091*j,22.836,.038,.031,0xa6a097);
  garden(s);
  return true
 }
 function garden(s){
  // Arc of seating and glass cover over the mouth of the ramp. Only the
  // above-grade envelope is represented. No invented underground route.
  const g=setAxis(s,40.79,62.713,-.1881),sheet=new Batch();
  const y=height(...g.pt(0,0))-base;
  const trim=(x,h,z,w,H,d,col)=>g.f.box(...g.v(x,h+y,z),w,H,d,col,-g.angle);
  g.box(0,y-.086,0,21.832,.752,8.188,0x414d52);
  g.box(0,y+.283,0,21.693,.22,7.448,0x3f515a);
  for(const dir of [-1,1]){
   g.box(0,y+.291,dir*4.102,22.138,1.032,.38,0xceccc3);
   g.box(dir*10.784,y+.243,0,.396,1.033,8.31,0xc5c1b8)
  }
  for(let j=0;j<=6;j++){
   const u=-10.613+3.536*j;
   for(const d of [-1,1])g.box(u,y+1.744,d*3.82,.147,3.141,.154,0x808e91);
   trim(u,3.256,0,.179,.19,9.136,0xb2ada7)
  }
  for(let j=-3;j<=3;j++)trim(0,3.363,j*1.461,22.976,.131,.091,0xbfc5c5);
  for(let i=0;i<12;i++)for(let j=0;j<6;j++)
   trim((i-5.5)*1.814,3.391,(j-2.5)*1.461,1.744,.086,1.412,(i+j)%3?0x779ea6:0x668a98);
  for(const dir of [-1,1])for(let k=0;k<3;k++){
   const radius=13.32+k*.562,points=[],center=dir*1.077;
   for(let i=0;i<=16;i++){
    const a=(i/16-.5)*1.46+(dir===1?0:PI);
    points.push([Math.cos(a)*radius+center,Math.sin(a)*radius*.907]);
   }
   const inset=points.map(([a,b])=>[center+(a-center)*(1-.573/radius),b*(1-.573/radius)]);
   const ps=points.concat(inset.reverse()),level=y+.746+k*.34;
   g.mass(ps,y-1.294,level-y+1.294,0,0xe1ddd4,0xd4d1c9);
   addShape(ps.map(p=>g.pt(...p)),base+y-1.43,base+level,()=>base+level)
  }
  const pave=(u,v,w,d,col,o=0,h=.053)=>groundPatch(sheet,...s.pt(u,v),w,d,angle+o,h,col);
  pave(8.289,28.867,126.54,3.533,0xd3cfc6);
  pave(-.748,31.62,33,3.41,0x8c785d,-.018);
  pave(.255,35.361,40.61,2.422,0x717a46,.1334);
  for(let j=0;j<5;j++){
   const u=-15.37+7.28*j,v=32.672+.042*u;
   pave(u,v,6.633,5.137,0x7c8963,.143,.067);
   pave(u,v,6.628,3.921,0x745f4a,.143,.077);
   for(const dir of [-1,1])pave(u+dir*2.966,v,.578,5.76,0xc8c9c4,-.168,.095)
  }
  pave(48.184,35.479,15.93,4.11,0x849a60,.055);
  pave(65,54.82,2.36,14.64,0x958775,.56);
  for(const [a,b,w,d]of [[-50,30,11.6,1.31],[-63,12,10.34,2.544],[62,30,21.7,2.06]])
   pave(a,b,w,d,0xcbc5b8,0,.061);
  sheet.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,false)
 }
 return {prepare,build,clear,paint,angle}
})();
