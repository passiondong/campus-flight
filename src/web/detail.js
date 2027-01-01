'use strict';
function cross2(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])}
function inRing(x,z,p){
 let odd=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const b=p[i][1],d=p[j][1];
  if((b>z)===(d>z))continue;
  const a=p[i][0];
  if(x<(p[j][0]-a)*(z-b)/(d-b)+a)odd=!odd
 }
 return odd
}
function inside(x,z,rings){
 if(!inRing(x,z,rings[0]))return false;
 for(let i=1;i<rings.length;i++)if(inRing(x,z,rings[i]))return false;
 return true
}
function outlineAzimuth(b){
 let ps=b.p[0],longest=0,out;
 for(let j=0;j<ps.length;j++){
  const [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length],l=Math.hypot(u-x,v-z);
  if(l<.02||l<longest)continue;
  longest=l;
  let a=Math.atan2(v-z,u-x),mx=(x+u)*.5,mz=(z+v)*.5;
  if(inside(mx-Math.sin(a)*.27,mz+Math.cos(a)*.27,b.p))a+=PI;
  out={a,x:mx,z:mz,l}
 }
 return out
}
function pickedRoof(b,fallback){return b.roofRGB||fallback}
function pitched(s,w,d,h,col){
 const p=[[1,1],[-1,1],[-1,-1],[1,-1]],slope=Math.min(d*.26,4.8);
 let ps=p.map(([x,z])=>[x*(w*.5+.58),z*(d*.5+.58)]),end=p.map(([x,z])=>[x*Math.max(.25,(w-d*.7)*.5),z*.13]);
 s.belt(ps,end,h,h+slope,col);
 s.box(0,h+slope,0,Math.max(.4,w-d*.65),.32,.5,0xcf7958);
 for(let a of [-1,1])s.box(0,h-.14,a*(d/2+.4),w+1.2,.38,.44,pearl)
}
function roofDetails(b,idx,walls,tops,f){
 if(b.k==='cover'||b.a<120||!b.i)return;
 const side=outlineAzimuth(b);if(!side)return;
 const {a,x,z,l}=side;
 let s=new Site(b,idx,walls,tops,f,a);
 const h=b.h,ps=b.p[0],home=b.k==='res';
 if((b.roof==='hipped'||b.roof==='gabled'||(tropic&&home&&b.l<=6&&b.a>200))&&ps.length===4){
  let depth=b.a/l;
  if(depth>3&&depth<l*1.15){pitched(s,l,depth,h,pickedRoof(b,pick([0xc86645,0xa9452c,0xb45134,0xbc5034])));return}
 }

 if(b.id===300020024){
  let l=new Site(b,idx,walls,tops,f,0);
  l.mass(l.ring(14,5,21),h-1,4,1,pearl,0x9f9e93,2);l.band(14,5,22,6,h+3,h+8,0x779099);
  l.cap(l.ring(14,5,6),h+8,glass)
 }
 if(b.id===83889958){
  for(let i=0;i<ps.length;i++){
   let p=ps[i],q=ps[(i+1)%ps.length];
   for(let j=0;j<=6;j++)f.bar(p,q,b.y-h+h*j/6,1.8,.46,pearl)
  }
 }
 if(b.a>=480&&h>7){
  const extent=Math.sqrt(b.a),count=Math.min(8,Math.ceil(b.a/1250));
  let success=0;
  for(let i=0;i<25&&success<count;i++){
   let u=(rand()-.5)*extent*1.65,v=(rand()-.5)*extent*1.5;
   let w=success===0?Math.min(extent*.38,18):6,d=success===0?Math.min(extent*.23,9):3.5;
   if(![[-1,-1],[1,1],[-1,1],[1,-1],[0,0]].every(([i,j])=>inside(...s.pt(u+i*(w/2+1),v+j*(d/2+1)),b.p)))continue;
   if(success===0){
    s.box(u,h+1.25,v,w,2.5,d,pick([stone,0xc8c3b6,0x999e99]));
    s.box(u,h+2.63,v,w+.48,.35,d+.48,0xd6d4c8);
    if(b.a>1800)s.post(u,h+4.3,v,.11,4.3,iron)
   }else if(success%2){
    s.box(u,h+.57,v,w,1.14,d,0xd5d6d1);
    s.box(u,h+1.16,v,w-.35,.09,d-.35,0x9b9c98);
    for(let a of [-1,1])s.post(u+1.42*a,h+1.23,v,1,.18,iron)
   }else{
    for(let j=-1;j<=1;j++)s.box(u,h+.44,v+j*1.4,w,.45,1.27,0x50667b)
   }
   success++
  }
 }
 // Floor bands, downpipes and structural bays.
 const meg=D.k==='xdu'&&/^[A-G]楼$/.test(b.n);
 for(let j=0;j<ps.length;j++){
  let p=ps[j],q=ps[(j+1)%ps.length],len=Math.hypot(q[0]-p[0],q[1]-p[1]);
  if(len<11)continue;
  f.bar(p,q,b.y-.85,.81,.36,0xf3e9d6);
  const bottom=Math.min(b.y-h-.3,height(...p)-.45,height(...q)-.45);
  const edge=b.y-h+.76;
  f.bar(p,q,(edge+bottom)*.5,.54,edge-bottom,0xa7a49c);
  if(b.a>1500||home){
   const bays=Math.ceil(len/(meg?14.8:18));
   for(let m=0;m<bays;m++){
    let t=m/bays,xx=lerp(p[0],q[0],t),zz=lerp(p[1],q[1],t);
    let edgeBase=Math.min(b.y-h,height(xx,zz)-.32);
    f.box(xx,(b.y+edgeBase)*.5,zz,meg?1.8:.75,b.y-edgeBase+.45,meg?1.8:.75,meg?0xd5ad78:pearl,-Math.atan2(q[1]-p[1],q[0]-p[0]))
   }
  }
  if(meg||b.id===54583490||b.id===125774787){
   for(let m=1;m<b.l;m++)f.bar(p,q,b.y-h*m/b.l,1.42,.4,meg?0xccab80:pearl)
  }
 }
 if(meg){
  for(let j=-1;j<=1;j++){
   let u=j*l*.26,v=0;
   if(inside(...s.pt(u,-8),b.p)){
    s.box(u,h+1,-7,14,2,10,0x9d9d99);
    s.box(u,h*.5,0,9,h,1.3,glass);
    for(let i=0;i<=b.l;i++)s.box(u,h*i/b.l,.8,10,.42,1.8,pearl)
   }
  }
 }
}


