'use strict';
// Pale concrete, narrow projecting hoods, dark ribbon glazing and
// a silver projecting entrance frame on the Computing Drive elevation.
const ComputingSkin=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const {R,P,B,F,H,U,T4,levels,corners,ends}=ComputingTwo;
 const chalk=0xe4ded0,wall=0xd5ccbb,old=0xc8bea9,shade=0x706c5f,grey=0x8a837a,steel=0x797a74,
  white=0xebeae3,slate=0x454c49,ivory=0xebe5d9,ash=0xb0aa9d;
 function solid(s,r,a,l,v,y,b,c,offset=0,d=.274){
  if(v-l<.013||b-y<.011)return;
  const {q,t}=a;
  box(s,...q((l+v)/2,(b+y)/2,offset),v-l+.024,b-y+.017,d,c,t);
  r.hit(...q((l+v)/2,y,offset),v-l+.006,b-y,d,false,t)
 }
 function band(s,r,g,a,l,v,y,b,j,tint){
  const {t,q,p}=a,w=v-l,x=(l+v)*.5,c=tint?wall:chalk;
  const sill=y+.935,hood=b-1.227;
  if(w<1.377){solid(s,r,a,l,v,y,b,c);return}
  solid(s,r,a,l,v,y-.103,sill,c);
  solid(s,r,a,l,v,hood,b-.071,c);
  const A=axis(...p(l+.072,-.099),...p(v-.072,-.099));
  HonSkin.glazing(s,r,g,A,0,A.w,sill,hood,false,tint?0x879698:0x96a7aa);
  box(s,...q(x,sill-.018,.088),w+.025,.099,.416,white,t);
  box(s,...q(x,hood+.032,.089),w,.126,.364,shade,t);
  for(let m=0;m<3;m++){
   const h=hood+.047-.236*m;
   box(s,...q(x,h,.389),w-.056,.099,.467,old,t);
   box(s,...q(x,h+.02,.637),w-.067,.049,.046,white,t)
  }
  for(let f of [.1,.5,.9]){
   const u=l+w*f;
   r.box(...q(u,hood-.16,.425),.029,.651,.042,steel,-t);
   r.box(...q(u,sill-.437,.146),.025,.778,.018,ash,-t)
  }
  r.box(...q(x,hood-1.11,-.124),w-.096,.046,.044,slate,-t);
  box(s,...q(x,y+.011,.147),w+.035,.044,.094,ash,t)
 }
 function ribbon(s,r,g,a,from,to,y,n,tint=true){
  const w=(to-from)/n,{q,t}=a;
  for(let i=0;i<n;i++){
   const l=from+w*i,v=l+w;
   for(let j=levels.indexOf(y);j<6;j++)band(s,r,g,a,l,v,levels[j],levels[j+1],j,tint)
  }
  for(let j=0;j<=n;j++){
   const u=from+j*w,side=j===0||j===n?.413:.593;
   box(s,...q(u,(R+y)*.5,.301),side,R-y,.744,tint?0xd2c8b5:wall,t);
   r.hit(...q(u,y,.278),side,R-y,.749,false,t);
   box(s,...q(u,R-.244,.389),side+.137,.317,.766,ivory,t);
   for(let h of levels.slice(1,-1))if(h>=y)r.box(...q(u,h,.664),side+.016,.043,.078,old,-t)
  }
  box(s,...q((from+to)/2,R-.322,.467),to-from+.314,.374,1.225,wall,t);
  box(s,...q((from+to)/2,R-.753,.436),to-from+.259,.403,.269,shade,t);
  box(s,...q((from+to)/2,R-.986,.473),to-from+.212,.083,.591,chalk,t)
 }
 function western(s,r,g){
  const a=axis(...corners[2],...corners[3]);
  ribbon(s,r,g,a,0,a.w,H,14);
  const {q,t}=a;
  const sides=[[-132.131,-127.408],[-108.175,-89.366],[-69.981,-35.211]];
  for(let [l,v]of sides){
   const lo=l+132.131,d=v-l,hi=v+132.131;
   const n=Math.max(1,Math.round(d/6.984));
   for(let j=0;j<n;j++)for(let k=0;k<3;k++)band(s,r,g,a,lo+j*d/n,lo+(j+1)*d/n,levels[k],levels[k+1],k,false);
   for(let i=0;i<=n;i++)box(s,...q(lo+i*d/n,(P+H)*.5,.281),.552,H-P,.679,chalk,t)
  }
  for(let z of ends){
   const u=z+132.131;
   solid(s,r,a,u-9.695,u+9.674,P,B+.055,wall);
   box(s,...q(u,H-.198,.106),19.457,.349,.617,ivory,t)
  }
  const end=axis(...corners[3],...corners[4]);
  for(let k=0;k<6;k++){
   solid(s,r,end,0,end.w,levels[k]-.063,levels[k+1]-.053,wall);
   box(s,...end.q(end.w*.5,levels[k]+.097,.223),end.w+.288,.148,.554,chalk,end.t);
   for(let j of [2.64,end.w-2.64])for(let i=0;i<6;i++)box(s,...end.q(j,levels[k]+1.316+.179*i,.133),2.81,.097,.126,steel,end.t)
  }
  for(let u of [.318,5.587,13.251,18.281])box(s,...end.q(u,(R+P)*.5,.37),.538,R-P,.638,wall,end.t)
 }
 function eastern(s,r,g){
  const a=axis(10.437,-35.204,11.212,-63.131);
  ribbon(s,r,g,a,0,a.w,P,4,false);
  for(let [x,z,X,Z]of [[11.182,-63.136,14.586,-63.127],[14.586,-63.138,14.586,-72.9],[14.586,-72.925,11.432,-72.925]]){
   const b=axis(x,z,X,Z);
   if(x===X){
    // The podium apron along the BIZ2 side meets the return wall.
    solid(s,r,b,0,b.w,P,F,wall);ribbon(s,r,g,b,0,b.w,F,2)
   }
   else solid(s,r,b,0,b.w,P,R,wall)
  }
  const b=axis(...corners[5],...corners[6]);
  // Open to LT19 at B1 and L1.
  solid(s,r,b,0,17.85,P,B,ash);
  ribbon(s,r,g,b,0,17.85,H,3);
  ribbon(s,r,g,b,17.85,b.w,P,5);
  const c=axis(...corners[6],...corners[7]);
  ribbon(s,r,g,c,0,c.w,F,7,false);
  const e=axis(...corners[7],...corners[8]);
  ribbon(s,r,g,e,0,e.w,F,2)
 }
 function drive(s,r,g){
  const a=axis(...corners[1],...corners[2]),{w,q,t}=a;
  const centre=28.051,start=centre-3.589,end=centre+3.589;
  ribbon(s,r,g,a,0,w,H,6,true);
  for(let [u,v]of [[0,start],[end,w]]){
   const n=Math.round((v-u)/6.32);
   for(let i=0;i<n;i++){
    const l=u+(v-u)*i/n,h=u+(v-u)*(i+1)/n;
    band(s,r,g,a,l,h,F,H,2,true);
    box(s,...q(l,H*.5,.31),.579,H,.721,wall,t)
   }
  }
  for(let u of [start,end]){
   box(s,...q(u,2.936,.561),1.157,6.492,1.07,white,t);
   r.hit(...q(u,-.22,.536),1.16,6.412,1.112,false,t);
   for(let i=0;i<5;i++)box(s,...q(u,.217+i*1.059,1.097),1.154,.019,.009,grey,t)
  }
  box(s,...q(centre,5.513,.514),8.338,1.39,1.192,white,t);
  box(s,...q(centre,6.245,.523),8.454,.103,1.227,grey,t);
  box(s,...q(centre,4.817,.572),6.021,.066,1.073,ash,t);
  box(s,...q(centre,3.793,-.051),6.021,1.996,.13,0x67635b,t);
  BizType.raised(s,...q(centre,5.015,1.124),t,[['COMPUTING',2.946,.377,.593,-1.473,.066],['COM2',1.433,.364,.032,-.715,.064]],'COM2 · steel lettering','silver');
  r.print.sign('COM2    ·    LEVEL   1',...q(centre,2.702,-.176),3.131,.448,PI-t,'#1d3452','#fff4e0');
  box(s,...q(centre,3.159,1.636),6.838,.173,3.802,0x899b9b,t);
  box(s,...q(centre,3.173,3.588),6.994,.292,.249,0xc6c9c8,t);
  for(let i=-3;i<=3;i++){
   box(s,...q(centre+i*.941,3.181,3.717),.023,.28,.025,grey,t)
  }
  for(let f of [-1,1])box(s,...q(centre+3.384*f,3.158,2.212),.139,.236,2.911,0xcfcfc9,t);
  for(let j=-4;j<=4;j++){
   const u=centre+j*.802;
   box(s,...q(u,3.056,1.707),.081,.201,3.728,slate,t);
   if(j%2===0)r.beam(q(u,4.798,.831),q(u,3.341,3.397),.038,steel,'rod')
  }
  const b=axis(...corners[0],...corners[1]);
  ribbon(s,r,g,b,0,b.w,F,2,true);
  const c=axis(...corners[10],...corners[0]);
  ribbon(s,r,g,c,0,c.w,F,3,true);
  const gap=axis(...corners[9],...corners[10]);
  solid(s,r,gap,0,5.413,F,R,wall);solid(s,r,gap,9.391,gap.w,F,R,wall);
  solid(s,r,gap,5.362,9.444,T4,R,wall);
  for(let y of [0,H,U]){
   r.box(...gap.q(7.451,y+2.755,-.331),3.161,.527,.123,0x1f3958,-gap.t);
   r.print.sign('COM1    ↑',...gap.q(7.435,y+2.767,-.413),3.126,.514,PI-gap.t,'#183458','#fff9df')
  }
  const side=axis(...corners[8],...corners[9]);
  solid(s,r,side,0,side.w,F,R,wall)
 }
 function roof(s,r){
  for(let v of [-53.809,-94.328,-121.176]){
   const length=v< -110?13.041:v< -86?33.689:28.991;
   for(let u of [-2.731,2.554])HonGround.solar(s,u,v,3.588,length,R+.018,true)
  }
  for(let [x,z,w,d,h]of [[10.518,-68.179,8.54,6.912,1.373],[8.872,-107.051,3.672,6.809,1.288],[28.318,-166.663,10.36,11.146,2.194]]){
   s.box(x,R+h/2,z,w,h,d,wall);
   box(s,x,R+h+.064,z,w+.287,.162,d+.284,ivory);
   for(let j=0;j<5;j++)box(s,x,R+.378+j*.136,z+d/2+.041,w*.748,.063,.116,steel)
  }
  const {q,t}=ComputingTwo.spine;
  for(let v of [-2.384,2.311]){
   box(s,...q(23.547,R+.081,v),30.409,.163,3.721,ash,t);
   box(s,...q(23.547,R+.246,v),30.035,.179,3.467,0x263944,t);
   for(let i=0;i<27;i++)box(s,...q(8.54+i*1.154,R+.341,v),.031,.048,3.48,i%8?0x758084:0xbcb8ad,t);
   for(let k of [-1,0,1])box(s,...q(23.547,R+.345,v+1.713*k),30.131,.063,.047,0x888d89,t)
  }
 }
 function build(s,r){
  const g=new Batch();
  western(s,r,g);eastern(s,r,g);drive(s,r,g);roof(s,r);
  BizGlass.finish(g,'COM2 · bronze glazing')
 }
 return {build}
})();
