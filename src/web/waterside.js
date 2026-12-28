'use strict';
// The inlet below Liangjiang North Road is visible in the Jiulonghu air views.
// Keep the mapped water polygons and put the quay on their eastern bank.
function lakeApron(x,z){
 if(D.k!=='seu'||x> -318||x< -557||Math.abs(z+360)>72)return false;
 const dx=x+391.7,dz=z+360,u=dx*.99755-dz*.06994,v=dz*.99755+dx*.06994;
 return (v> -48&&v<23&&u> -148&&u<33)||(v>=23&&v<41&&u> -69&&u<45)
}
function lakeForecourt(s){
 const grey=0xb7b7b0,buff=0xdedbd2,brown=0x887e71;
 const floor=.19;
 deckSlab(s,-89.83,-22.9,85.48,38.37,floor,2.26,grey);
 deckSlab(s,-66.47,6.95,95.46,21.57,floor,1.78,buff);
 deckSlab(s,-41.95,25.27,42.96,15.12,floor,1.79,buff);
 deckSlab(s,-19.4,-.2,64,24.7,floor,1.44,buff);
 // West end of the glazed wing. Low silver rails return along the
 // lake edge; the break in the south run leads to the stepped beds.
 deckSlab(s,-135.866,-22.943,6.807,38.426,floor,2.26,buff);
 function quayRail(x,z,a,b,y=.19){
  const n=Math.ceil(Math.hypot(x-a,z-b)/1.61),rail=0x747e82;
  for(let j=0;j<=n;j++){
   const U=lerp(x,a,j/n),V=lerp(z,b,j/n);
   s.box(U,y+.477,V,.056,.99,.056,rail);
   s.box(U,y+.055,V,.114,.142,.114,0x9fa39f)
  }
  const dx=a-x,dz=b-z,length=Math.hypot(dx,dz);
  const g=setAxis(s,(x+a)/2,(z+b)/2,Math.atan2(dz,dx));
  for(const [r,d]of [[.211,.022],[.486,.024],[.751,.024],[.984,.074]])g.box(0,y+r,0,length,d,d,rail);
  addShape(rectangle(0,0,length,.069).map(o=>g.pt(...o)),g.base+y-.082,g.base+y+1.031)
 }
 quayRail(-138.968,-41.61,-138.968,-4.018);
 quayRail(-138.968,-4.018,-130.351,-4.018);
 quayRail(-123.824,-4.018,-111.081,-4.018);
 quayRail(-107.972,-37.969,-107.972,-7.478,2.235);
 // Two narrow, rising planting strips beside the abutment.
 for(let i=0;i<2;i++){
  const z=-44.211-4.091*i,h=1.381+i*1.05;
  s.block(-127.172,z,23.309,4.09,-2.094,h+2.094,0,0x979994,0x4e5946);
  s.box(-127.17,h,z+2.028,23.76,.131,.373,0xd0d2c7);
  s.box(-138.698,h,z,.31,.127,4.032,0xc8ccc4);
  for(let j=0;j<5;j++)SlopeGarden.bed(s,-137.87+j*4.61,z,-133.67+j*4.61,z,2.974,.494,i===1?0:1,h+.083)
 }
 // Return from the promenade to the bridge on six shallow risers.
 for(let i=0;i<6;i++){
  const y=.19+.14*(i+1);
  deckSlab(s,-112.51,-42.384-i*.546,5.742,.558,y,y+2.13,i%2?0xc4c3b8:0xd2d2cd)
 }
 const landing=(x,z)=>{
  const [u,v]=s.pt(x,-51.74),edge=(Liangjiang.grade(u,v,true)??height(u,v))-s.base;
  return lerp(1.03,edge,clamp((-z-46.21)/4.336,0,1))
 };
 for(let j=0;j<7;j++){
  const a=-45.372-.851*j,b=a-.851,l=-115.34,r=-109.681;
  const p=rectangle((l+r)/2,(a+b)/2,r-l,a-b);
  const q=p.map(([x,z])=>s.v(x,landing(x,z),z));
  s.tops.quad(...q,buff,1,1,s.i);
  for(const side of [l,r]){
   const v=(z,y)=>s.v(side,y,z);
   s.tops.quad(v(a,-1.546),v(b,-1.546),v(b,landing(side,b)),v(a,landing(side,a)),grey,1,1,s.i)
  }
  addShape(p.map(o=>s.pt(...o)),s.base-1.617,s.base+1.521,(x,z)=>s.base+landing((x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s))
 }
 for(let j=0;j<=29;j++)s.box(-123.37,.219,-41.681+j*1.276,30.659,.015,.022,0xaaa797);
 for(let j=0;j<8;j++){
  let h=.19-j*.167;
  deckSlab(s,-123.48,-3.39+j*.74,18.5,.75,h,h+2.2,grey)
 }
 for(let j=0;j<7;j++)deckSlab(s,-114.47-.82*j,10.56,.83,14.46,.18-j*.136,1.27,buff);
 for(let j=0;j<5;j++)deckSlab(s,-41.95,33.24+j*.73,42.9,.74,.19-j*.131,1.18,grey);
 for(let side of [-1,1]){
  s.box(-81.98,1.05,-22.53+side*14.75,52.4,2.23,.74,brown);
  s.box(-81.98,2.24,-22.53+side*14.75,52.66,.21,1.01,pearl);
  for(let j=0;j<17;j++)s.box(-105.76+2.95*j,.237,-22.1+side*17,2.81,.054,2.52,0x929690)
 }
 s.box(-107.91,1.1,-22.53,.52,2.14,29.78,brown);
 s.box(-107.91,2.23,-22.53,.83,.21,30.24,pearl);
 for(let j=0;j<12;j++)s.box(-138.013+j*2.585,.226,-22.831,.027,.016,37.743,0x97958e);
 const shapes=[
 [[-111,-.42],[-111,14.93],[-90.5,14.93],[-81,-.42]],
 [[-75,-.42],[-84.27,14.94],[-65.5,14.94],[-73.4,-.42]],
 [[-60.51,8.52],[-46.13,30.11],[-60.51,30.11]],
 [[-54.23,7.05],[-40.87,26.04],[-31.11,26.04],[-45.23,7.05]]];
 for(let [i,ps] of shapes.entries()){
  s.mass(ps,.19,.32,0,grey,i%2?0x65664a:0x948464);
  for(let j=0;j<ps.length;j++){
   let [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length];
   s.box((x+u)/2,.49,(z+v)/2,Math.hypot(x-u,z-v),.28,.48,pearl,Math.atan2(v-z,u-x))
  }
 }
 for(let i=0;i<6;i++)planter(s,-108.8+i*3.37,.51,11.97,3.28,2.7,.12,0x857a65,0x718342);
 for(let i=0;i<3;i++)planter(s,-102.3+i*5.47,.51,4.52,5.21,3.2,.12,0x857a65,0x819048);
 // Alternating sandstone seams, sedge beds and flush drainage channels.
 for(let [x,X,z]of[[-106,-50,-3.977],[-86,-66,-1.753],[-55,-39,3.236],[-132,-111,-4.637]]){
  s.box((X+x)*.5,.237,z,X-x,.034,.153,0x615e59);
  s.box((X+x)*.5,.249,z+.194,X-x,.018,.062,0x9c9487)
 }
 for(let i=0;i<6;i++){
  SlopeGarden.bed(s,-108.93+i*1.91,1.675,-108.93+i*1.91,12.76,1.68,.741,i%3?0:2,.771);
  SlopeGarden.bed(s,-83.5+i*1.511,13.763,-74.103+i*.266,1.001,1.38,.68,i%3?0:1,.511)
 }
 SlopeGarden.bed(s,-51.99,10.534,-41.223,25.141,2.924,.694,1,.574);
 SlopeGarden.bed(s,-46.32,9.384,-35.569,24.249,2.06,.63,2,.566);
 for(let x of [-123,-110,-66])for(let z of [-40,1]){
  s.post(x,2.32,z,.085,4.76,0x646467);
  s.post(x,4.79,z,.28,.31,pearl)
 }
}
function northLakeBridge(pts){
 return D.k==='seu'&&Math.abs(pts[0][0]+594.6)<.42&&Math.abs(pts[0][1]+408)<.42
}
function roadLift(distance,length,lake){
 if(lake)return Liangjiang.lift(distance);
 return .21+Math.sin(PI*distance/length)*Math.min(length*.013,1.4)
}
// Liangjiang North Road. Keep the original two junctions and the lake.
// Use the same grade on the visible spans, adjoining banks, walking
// surfaces, vehicle tyres and aircraft obstacles. Local x runs west to east.
const Liangjiang=(()=>{
 const X=-594.6,Z=-408,L=Math.hypot(60.6,4.2),C=60.6/L,S=-4.2/L,A=Math.atan2(S,C);
 const start=-36.24,end=L+45.36,road=7.162,walk=2.866,edge=road+walk;
 const out=d=>d<0?-d:d>L?d-L:0;
 const shift=d=>d<0?d*d*.01025:d>L?.456*Math.min(1,(d-L)/18):0;
 const radius=d=>road+(d<0?.003213*d*d:d>L?1.587*Math.min(1,(d-L)/17):0);
 const side=d=>d<0?walk-.812*Math.min(1,-d/26):d>L?walk-1.151*Math.min(1,(d-L)/28):walk;
 const extent=d=>radius(d)+side(d);
 const on=(d,o=0)=>[X+d*C-(o+shift(d))*S,Z+d*S+(o+shift(d))*C];
 const local=(x,z)=>{
  const d=(x-X)*C+(z-Z)*S;return [d,(z-Z)*C-(x-X)*S-shift(d)]
 };
 const active=new WeakSet();
 function prepare(d){
  const r=d.roads[468];
  if(d.k!=='seu'||r?.[4]!=='两江北路'||r[2]?.[0]?.[0]!==X||active.has(d))return;
  active.add(d);
  r[1]=2*road;
  // One automatically scattered stone fell between the lanes at the east end.
  if(d.gardens?.rocks)d.gardens.rocks=d.gardens.rocks.filter(([x,z])=>Math.hypot(x+533.8,z+412.9)>.237)
 }
 // A level water surface is retained. Only the roadway rises, with short
 // flared embankments where the two one-way roads meet the bridge.
 function lift(d){
  if(d>=0&&d<=L)return 4.656+1.31*(1-(2*d/L-1)**2);
  const t=clamp(1-out(d)/(d<0?-start:end-L),0,1);
  return .094+4.562*t*(.807+.193*t)
 }
 const curb=(d,o)=>Math.abs(o)>radius(d)-.034?.143:0;
 const point=(d,o,f=0)=>{
  const [x,z]=on(d,o);return [x,height(x,z)+lift(d)+f,z]
 };
 function near(x,z,extra=0){
  if(x< -637||x> -485||z< -433||z> -370||!active.has(D))return false;
  const [d,o]=local(x,z);
  return d>=start&&d<=end&&Math.abs(o)<=extent(d)+extra
 }
 function grade(x,z,foot=false){
  if(!near(x,z))return null;
  const [d,o]=local(x,z);
  return height(x,z)+lift(d)+(foot?curb(d,o):0)
 }
 function bands(fn){
  for(const [left,right,count]of [[start,0,34],[0,L,60],[L,end,38]]){
   for(let i=0;i<count;i++)fn(lerp(left,right,i/count),lerp(left,right,(i+1)/count))
  }
 }
 function paint(mk){
  if(!active.has(D))return;
  const highway=mk('seuEmpty'),walkway=mk('seuStone'),median=mk('seuWalk');
  const strip=(g,a,b,x,u,y,v,dy,k,ch=0xffffff)=>{
   const A=point(a,x,dy),B=point(a,u,dy),E=point(b,y,dy),F=point(b,v,dy);
   g.tri(A,B,F,ch,[0,a/k,1,a/k,1,b/k]);g.tri(A,F,E,ch,[0,a/k,1,b/k,0,b/k])
  };
  bands((a,b)=>{
   for(const q of [-1,1]){
    const u=q*radius(a),v=q*radius(b),e=q*extent(a),f=q*extent(b);
    strip(highway,a,b,0,u,0,v,0,6);
    strip(walkway,a,b,u,e,v,f,.146,4.257);
    const m=Math.max(.001,radius(a)-road-.486),n=Math.max(.001,radius(b)-road-.486);
    if(m+n>.071)strip(median,a,b,0,q*m,0,q*n,.129,4.815)
   }
  })
 }
 function rail(f,g,a,b,q,i){
  if(q===1&&a>L+22.31&&a<L+28.613)return;
  const p=(d,n=0,k=0)=>point(d,q*(extent(d)-.179+k),n);
  const block=(l,r,y,Y,w,col,k=0)=>{
   const F=(s,h)=>p(s,h,k-w*.5),B=(s,h)=>p(s,h,k+w*.5);
   g.quad(B(l,y),B(r,y),B(r,Y),B(l,Y),col);
   g.quad(F(l,y),F(r,y),F(r,Y),F(l,Y),col);
   g.quad(B(l,Y),B(r,Y),F(r,Y),F(l,Y),col);
   g.quad(B(l,y),B(r,y),F(r,y),F(l,y),col)
  };
  const pale=0xd6d2c8,grey=0xaaa9a2;
  const h=out(a)===0&&out(b)===0?1.293:1.161;
  block(a,b,.066,.323,.304,pale);
  block(a,b,h-.159,h,.256,0xe3dfd3);
  block(a,b,.443,h-.334,.128,0xc7c5bc);
  block(a+.195,b-.195,.526,h-.398,.153,grey);
  block(a+.267,b-.267,.581,h-.458,.174,pale);
  for(const k of [.082,.332,.668,.918]){
   const d=lerp(a,b,k),[x,y,z]=p(d);
   f.box(x,y+.714,z,.123,.867,.171,pale,-A)
  }
  const [x,y,z]=p(a),large=i%8===0;
  f.box(x,y+.778,z,.28,1.246,.293,pale,-A);
  f.box(x,y+1.355,z,.313,.153,.336,grey,-A);
  f.box(x,y+1.428,z,.345,.055,.348,0xe7e2d5,-A);
  if(large)f.post(x,y+1.491,z,.137,.107,0xd0ccbd);
  const poly=[p(a,0,-.15),p(a,0,.157),p(b,0,.157),p(b,0,-.15)];
  addShape(poly.map(([x,,z])=>[x,z]),Math.min(poly[0][1],poly[2][1])-.163,Math.max(poly[0][1],poly[2][1])+1.427)
 }
 function light(f,g,d,q){
  const [x,y,z]=point(d,q*(extent(d)-.626),.142);
  const s=new Site({x,z,y,h:0},-1,null,g,f,A);
  const c=0xe2e1d9;
  s.post(0,.317,0,.208,.666,0x777d7b);
  s.post(0,4.118,0,.113,7.437,c);
  s.post(0,.662,0,.161,.238,0xadb4b0);
  for(let k of [-1,1]){
   const v=t=>[k*(.604-t*.604)*(.604-t*.604)*.93,7.68-1.712*t,(1-t)**2*(-1.56*q)];
   for(let j=0;j<6;j++)brace(s,v(j/6),v((j+1)/6),.048,c,6);
   s.box(k*.351,7.664,-1.57*q,.572,.123,.821,0xa7aaa3);
   s.box(k*.351,7.583,-1.57*q,.489,.081,.739,0xfff3ce)
  }
  lamps.push(x,y+7.567,z);
  addShape(rectangle(x,z,.341,.341),y-.097,y+7.747)
 }
 // Smooth vaulted soffits, radial stone courses, pier capitals and shallow
 // open panels in the parapet. Four pairs of lamps line up over the piers.
 function build(f,g){
  const off=9.954,W=8.919,scale=L/3,top=0xd7d3c8,stone=0xb9b8b1;
  const under=(d,o,y)=>{const [x,z]=on(d,o);return [x,y,z]};
  const deck=(a,b,h,H,w)=>{
   const p=[on(a,-w),on(a,w),on(b,w),on(b,-w)];
   addShape(p,Math.min(h,H)-.092,Math.max(...p.map(([x,z])=>grade(x,z,true)??height(x,z)))+.347,
    (x,z)=>grade(x,z,true)??height(x,z))
  };
  for(let j=0;j<3;j++){
   const mid=scale*(j+.5),R=j===1?4.986:4.473;
   const base=-1.57,level=t=>base+R*Math.sin(t)**.813;
   const u=t=>mid-W*Math.cos(t);
   for(let i=0;i<40;i++){
    const t=Math.PI*i/40,T=Math.PI*(i+1)/40,a=u(t),b=u(T),h=level(t),H=level(T);
    const lo=(d,y)=>under(d,-off,y),hi=(d,y)=>under(d,off,y);
    g.quad(lo(a,h),lo(b,H),hi(b,H),hi(a,h),i%4===0?0x93908c:0x9e9c93);
    deck(a,b,h,H,edge);
    for(let q of [-1,1]){
     const face=(d,y,width=0)=>under(d,(off+width)*q,y);
     g.quad(face(a,h),face(b,H),point(b,q*off,-.162),point(a,q*off,-.162),stone);
     const ring=(t,r,w)=>face(mid-(W+r)*Math.cos(t),level(t)+r*Math.sin(t),w);
     const tone=i%5===0?0xbdbaaf:i%3===0?0xd1cfc6:0xdcd9ce;
     g.quad(ring(t,0,0),ring(T,0,0),ring(T,0,.182),ring(t,0,.182),0x9e9c96);
     g.quad(ring(t,0,.182),ring(T,0,.182),ring(T,.412,.182),ring(t,.412,.182),tone);
     g.quad(ring(t,.412,.182),ring(T,.412,.182),ring(T,.412,.004),ring(t,.412,.004),0xb2b0a6);
     g.quad(ring(t,.43,.186),ring(T,.43,.186),ring(T,.49,.186),ring(t,.49,.186),top)
    }
   }
  }
  for(let j=0;j<=3;j++){
   const d=j*scale,half=scale*.5-W,a=Math.max(0,d-half),b=Math.min(L,d+half);
   deck(a,b,-2.632,-2.632,edge);
   for(let q of [-1,1]){
    const low=(d,h)=>under(d,q*off,h);
    g.quad(low(a,-2.72),low(b,-2.72),point(b,q*off,-.144),point(a,q*off,-.144),stone);
    const [x,z]=on(d,q*(off-.148));
    f.box(x,-1.126,z,2.251,.811,1.056,0x949490,-A);
    f.box(x,-.687,z,2.361,.147,1.197,top,-A);
    const y=point(d,q*off)[1];
    f.box(x,y-.792,z,1.086,.976,.527,stone,-A);
    f.box(x,y-.764,z,.865,.747,.553,top,-A);
    f.box(x,y-.611,z,.661,.071,.574,stone,-A);
    light(f,g,d,q)
   }
   const [x,y,z]=point((a+b)/2,0);
   f.box(x,(y-2.991)*.5,z,b-a+.012,y+2.322,19.886,stone,-A)
  }
  bands((a,b)=>{
   const w=extent(a),W=extent(b),r=radius(a),R=radius(b);
   const bank=out(a)>0||out(b)>0;
   if(bank)deck(a,b,-2.864,-2.864,Math.min(w,W));
   for(const q of [-1,1]){
    const strip=(l,h,m,n,color,dy=0,Hy=dy)=>{
     const A=point(a,l*q,dy),B=point(a,h*q,Hy),E=point(b,m*q,dy),F=point(b,n*q,Hy);
     g.quad(A,B,F,E,color)
    };
    if(bank)strip(w,w,W,W,0x989891,-5,.111);
    strip(w+.105,w+.105,W+.105,W+.105,stone,-.287,.128);
    strip(w+.105,w-.066,W+.105,W-.066,top,.136);
    strip(w+.117,w-.076,W+.117,W-.076,0x959489,-.292);
    strip(r-.039,r-.039,R-.039,R-.039,stone,.005,.146);
    strip(r-.041,r+.188,R-.041,R+.188,top,.157);
    strip(r-.626,r-.504,R-.626,R-.504,0xf0eee1,.018);
    const yellow=.147+Math.max(0,r-road-.236),Y=.147+Math.max(0,R-road-.236);
    strip(yellow-.059,yellow+.059,Y-.059,Y+.059,0xe3bc59,.021);
    if((Math.floor((a+2.246)/2.83)+100)%2===0)strip(.5*r-.052,.5*r+.052,.5*R-.052,.5*R+.052,0xe1e1d8,.017);
    if(bank){
     const m=Math.max(.001,r-road-.486),n=Math.max(.001,R-road-.486);
     if(m+n>.071){
      strip(m,m,n,n,0x8e8981,.007,.137);
      strip(m-.019,m+.075,n-.019,n+.075,0xd9d5c9,.139)
     }
    }
   }
  });
  for(let q of [-1,1]){
   for(const [a,b,n] of [[start+3.887,0,16],[0,L,32],[L,end-4.061,20]]){
    for(let i=0;i<n;i++)rail(f,g,lerp(a,b,i/n),lerp(a,b,(i+1)/n),q,i)
   }
  }
 }
 return {prepare,near,grade,paint,build,lift}
})();
// Deyue Terrace, west of Jiuqu Bridge. The open end faces the lake.
// The curve is fitted to the mapped plaza (area 207), then checked against
// the completed amphitheatre in the SEU construction office aerial.
const Deyue=(()=>{
 const X=-478.775,Z=-136.827,A=.8086,C=Math.cos(A),S=Math.sin(A);
 const near=new WeakSet(),base=-.821,W=19.746,F=17.644,N=5;
 const run=1.247,rise=.314,half=2.974,angle=1.192,front=F+N*run;
 function prepare(d){
  if(d.k!=='seu'||near.has(d)||d.areas[207]?.[0]!=='square')return;
  near.add(d);
  const grid=d.r*2/(d.g-1);
  for(let i=Math.floor((X-49+d.r)/grid);i<(X+48+d.r)/grid;i++){
   for(let j=Math.floor((Z-47+d.r)/grid);j<(Z+45+d.r)/grid;j++){
    const x=i*grid-d.r-X,z=j*grid-d.r-Z,k=j*d.g+i;
    const u=x*C+z*S,v=z*C-x*S,r=Math.hypot(.912*u,v);
    const t=clamp((r-24.7)/6.818,0,1)*clamp((42.674-r)/14.553,0,1)*clamp((-v-1.197)/10.857,0,1);
    if(t>0)d.ht[k]=Math.round(lerp(d.ht[k],6.87,t));
    if(r<23.956)d.ht[k]=clamp(d.ht[k],-11,-10)
   }
  }
  d.areas[207][4]='得月台'
 }
 function open(x,z){
  if(!near.has(D)||Math.abs(x-X)>48||Math.abs(z-Z)>46)return false;
  const u=(x-X)*C+(z-Z)*S,v=(z-Z)*C-(x-X)*S;
  return v<0&&(Math.hypot(.921*u,v)<24.94||Math.abs(u)<3.574&&v> -52.12)
 }
 function wash(m){
  if(!near.has(D))return m;
  const old=m.onBeforeCompile;
  m.customProgramCacheKey=()=>'seu-plaza-wash-1';
  m.onBeforeCompile=s=>{
   old(s);
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 stage=vPlace.xz-vec2(-478.775,-136.827);
    if(evening>.01 && dot(stage,stage)<802. && vPlace.y<1.53){
     vec2 d=vec2(dot(stage,vec2(.69049,.72337)),dot(stage,vec2(-.72337,.69049)));
     float r=length(d/vec2(19.75,17.64));
     float inside=1.-smoothstep(.94,1.01,r);
     vec2 q=mod(d+vec2(1.658,1.689),vec2(3.316,3.378))-vec2(1.658,1.689);
     float seats=(1.-smoothstep(1.3,1.38,r))*smoothstep(.972,1.026,r)*(1.-smoothstep(-10.3,-5.41,d.y));
     outgoingLight+=evening*evening*vec3(.84,.758,.62)*(.24+.72*diffuseColor.rgb)*(inside*(.576+1.068*(1.-smoothstep(.07,1.9,length(q))))+.79*seats);
    }
    #include <opaque_fragment>`)
  };
  return m
 }
 function build(k){
  if(!near.has(D))return;
  const s=k.site(X,Z,A),g=k.areas,faces=new Batch();
  const granite=0xd3cfc5,dark=0x8c908f,edge=0xe6e3d9;
  const p=(x,z,h=0)=>[x,h+base-s.base,z];
  function tri(a,b,c,color,buf=g){
   // Both halves must face up. The back of a riser has no planar UV area.
   const cross=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);
   if(Math.abs(cross)<.000001)buf=faces;
   else if(cross>0)[b,c]=[c,b];
   buf.tri(s.v(...a),s.v(...b),s.v(...c),color,[a[0]/5.76,-a[2]/5.76,b[0]/5.76,-b[2]/5.76,c[0]/5.76,-c[2]/5.76])
  }
  function quad(a,b,c,d,color,buf=g){
   tri(a,b,c,color,buf);tri(a,c,d,color,buf)
  }
  const outline=[],point=(a,r=0)=>[(W+r)*Math.sin(a),-(F+r)*Math.cos(a)];
  const top=(a,r,y)=>p(...point(a,r),y);
  for(let i=0;i<136;i++){
   const a=i*tau/136,b=(i+1)*tau/136;
   outline.push(s.pt(...point(a)));
   tri(p(0,0),top(b,0,0),top(a,0,0),0xbdbbb3);
   quad(top(a,0,-1.289),top(b,0,-1.289),top(b,0,0),top(a,0,0),dark);
   for(let [r,l,c]of [[-.842,-.637,dark],[-.607,-.235,granite],[-.232,.056,edge]]){
    quad(top(a,r,.013),top(b,r,.013),top(b,l,.013),top(a,l,.013),c)
   }
  }
  addShape(outline,base-1.324,base,()=>base);
  // Pale bands and round insets form a grid visible after dark.
  for(let i=-5;i<=5;i++){
   const x=3.316*i,limit=16.647*Math.sqrt(1-(x/18.715)**2);
   quad(p(x-.139,-limit,.025),p(x-.139,limit,.025),p(x+.139,limit,.025),p(x+.139,-limit,.025),edge);
   for(let j=-4;j<=4;j++){
    const z=j*3.378;
    if(Math.hypot(x/18.185,z/16.16)>1)continue;
    for(let m=0;m<10;m++){
     const pt=(a,r,y)=>p(x+r*Math.cos(a*tau/10),z+r*Math.sin(a*tau/10),y);
     quad(pt(m,.737,.042),pt(m,.887,.042),pt(m+1,.887,.042),pt(m+1,.737,.042),edge);
     tri(p(x,z,.043),pt(m+1,.735,.043),pt(m,.735,.043),0xdad6ca);
     tri(p(x,z,.057),pt(m+1,.476,.059),pt(m,.476,.059),0xf5efe0,k.sconces)
    }
   }
  }
  for(let j=-4;j<=4;j++){
   const z=j*3.378,span=18.657*Math.sqrt(1-(z/16.641)**2);
   quad(p(-span,z-.153,.034),p(-span,z+.153,.034),p(span,z+.153,.034),p(span,z-.153,.034),edge)
  }
  for(let sign of [-1,1]){
   // A low curb runs along the water side; leave both promenade connections open.
   for(let i=0;i<22;i++){
    const a=Math.PI+sign*i*.724/22,b=Math.PI+sign*(i+1)*.724/22;
    const v=[point(a,.047),point(b,.047),point(b,.681),point(a,.681)];
    const x=top(a,.047,.194),y=top(b,.047,.194),u=top(a,.681,.194),w=top(b,.681,.194);
    quad(x,y,w,u,edge);
    quad(x,y,top(b,.047,-.674),top(a,.047,-.674),granite);
    quad(u,w,top(b,.681,-.674),top(a,.681,-.674),dark);
    addShape(v.map(o=>s.pt(...o)),base-.381,base+.194,()=>base+.194)
   }
   const at=(j,t)=>{
    const r=j*run,a=lerp(Math.asin(half/(W+r)),angle,t);
    return [sign*(W+r)*Math.sin(a),-(F+r)*Math.cos(a)]
   };
   // Five seat rows either side of ten individual stair treads.
   for(let j=0;j<N;j++)for(let i=0;i<31;i++){
    const a=i/31,b=(i+1)/31,h=(j+1)*rise;
    const v=[at(j,a),at(j,b),at(j+1,b),at(j+1,a)];
    const pos=(i,y=h)=>p(...v[i],y);
    quad(pos(0),pos(1),pos(2),pos(3),j%2?granite:0xcbccca);
    quad(pos(0),pos(1),pos(1,h-rise-.103),pos(0,h-rise-.103),0xa5a7a2);
    quad(pos(0,h+.014),pos(1,h+.014),p(...at(j+.174,b),h+.014),p(...at(j+.174,a),h+.014),edge);
    if(i===30)quad(pos(1),pos(2),pos(2,-.919),pos(1,-.919),dark);
    if(i===0)quad(pos(0),pos(3),pos(3,-.53),pos(0,-.53),0xb8b9b3);
    if(j===N-1)quad(pos(2),pos(3),pos(3,-.784),pos(2,-.784),0x9c9b94);
    addShape(v.map(o=>s.pt(...o)),base-.813,base+h,()=>base+h)
   }
   // A planted bank behind the seating returns to the original walking path.
   const bank=(x,z)=>{
    const t=clamp((Math.hypot(x/(W+N*run),z/front)-1)*4.825,0,1);
    return lerp(base+N*rise-.044,height(...s.pt(x,z))+.022,t)
   };
   const surface=(x,z)=>bank((x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S);
   for(let j=0;j<6;j++)for(let i=0;i<30;i++){
    const coord=(l,t)=>{
     const [x,z]=at(N,t/30);
     const u=x+sign*(Math.abs(x)-half)*.0412*l,v=z*(1+.0412*l);
     return p(u,v,bank(u,v)-base)
    };
    const ring=[coord(j,i),coord(j,i+1),coord(j+1,i+1),coord(j+1,i)];
    quad(...ring,j===0?0xbfbdaf:[0x788647,0x728347,0x83984f,0x839044,0x7d8848][(i+j)%5],faces);
    addShape(ring.map(([x,y,z])=>s.pt(x,z)),base-1,base+2.756,surface)
   }
   for(const j of [0,2,4]){
    const [u,v]=at(j+.69,.982);
    k.shadow.add(s,u,v,1.14,1.17,.54,.281)
   }
  }
  const step=(u,v,h)=>{
   quad(p(-half,u,h),p(-half,v,h),p(half,v,h),p(half,u,h),0xaaaead);
   quad(p(-half,u,h),p(half,u,h),p(half,u,h-.328),p(-half,u,h-.328),0x848888);
   quad(p(-half,u,h+.017),p(-half,u-.119,h+.017),p(half,u-.119,h+.017),p(half,u,h+.017),edge);
   addShape(rectangle(0,(u+v)*.5,half*2.004,u-v+.011).map(o=>s.pt(...o)),base-.427,base+h,()=>base+h)
  };
  for(let j=0;j<2*N;j++)step(-F+.26-run*j/2,-F+.26-run*(j+1)/2,rise*(j+1)/2);
  // The central aisle continues over the red path up to the bend in Sanjiang West.
  const plaza=(x,z)=>{
   const g=height(...s.pt(x,z))+.068;
   const t=clamp((z+32.042)/8.974,0,1);
   return lerp(g,base+N*rise,t)
  };
  for(let j=0;j<32;j++){
   const z=-front+.314-j*.799,v=z-.799;
   const l=half-.065;
   const dot=(x,z)=>p(x,z,plaza(x,z)-base);
   const poly=[[-l,z],[-l,v],[l,v],[l,z]];
   quad(...poly.map(o=>dot(...o)),granite);
   addShape(poly.map(o=>s.pt(...o)),base-.97,base+2.176,plazaAt);
   for(let sign of [-1,1]){
    const edge=sign*l;
    quad(dot(edge,z),dot(edge,v),p(edge,v,-.94),p(edge,z,-.94),dark)
   }
  }
  function plazaAt(x,z){return plaza(C*(x-X)+S*(z-Z),C*(z-Z)-S*(x-X))}
  k.ink(s,0,-36.427,5.793,25.571,'#d7d0bc',.115);
  stoneAprons.push([s.x,s.z,s.angle,0,-36.427,5.793,25.571]);
  // Keep the view from the stage open, with foliage only along the outer arc.
  const plants=[];
  for(let i=0;i<57;i++){
   const a=2.278*(i/56-.5),[x,z]=point(a,8.096+.33*Math.cos(i*4.173));
   if(Math.abs(x)<4.937)continue;
   const [u,v]=s.pt(x,z),r=.836+.214*Math.sin(i*4.12);
   plants.push([u,Math.max(height(u,v)+.56,base+N*rise+.078),v,1.331,r,1.377,[0x627837,0x739147,0x4e7734][i%3],a])
  }
  const wall=faces.build(wash(seasonal(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),'paving')),false,true);
  if(wall)wall.name='Deyue · risers and banks';
  const detail=canopyMesh(24,87),mat=new T.MeshLambertMaterial({vertexColors:true});
  treeParts.push({material:mat},{material:detail.mat});
  tileRows(plants,clusterGeometry([[0,0,0,1,1,1,1],[-.45,0,.23,.679,.696,.624,.898]]),mat,{max:415,span:66,cast:false,detail,lowDetail:true})
 }
 return {prepare,build,open,wash}
})();
