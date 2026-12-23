'use strict';
// On a campus slope, Learning Hub North opens up under its upper floor plate.
// Sources for proportions and internal openings: KIRK and DCA project galleries.
function outline(s){return s.b.p[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s])}
function shrink(p,k,x=0,z=0){return p.map(([a,c])=>[x+(a-x)*k,z+(c-z)*k])}
function smoothEdge(ps,ends,res=2.4){
 let out=[];
 for(let i=0;i<ends.length-1;i++){
  let seg=ps.slice(ends[i],ends[i+1]+1);
  if(ends[i+1]===ps.length)seg.push(ps[0]);
  const curve=new T.CatmullRomCurve3(seg.map(([x,z])=>new V(x,0,z)),false);
  const n=Math.ceil(curve.getLength()/res);
  for(let j=0;j<n;j++){const p=curve.getPointAt(j/n);out.push([p.x,p.z])}
 }
 return out
}
function annulus(s,outer,inner,lo,hi,edge,roof=edge,under=edge){
 let rings=[outer,inner].map(ps=>ps.map(p=>new T.Vector2(...p)));
 let tri=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),p=outer.concat(inner);
 const vp=(i,y)=>s.v(p[i][0],y,p[i][1]);
 for(let [i,j,k] of tri){
  s.tops.tri(vp(i,hi),vp(k,hi),vp(j,hi),roof,undefined,s.i);
  s.tops.tri(vp(i,lo),vp(j,lo),vp(k,lo),under,undefined,s.i);
  recordPrism(s,[p[i],p[j],p[k]],lo,hi)
 }
 s.belt(outer,outer,lo,hi,edge);s.belt(inner,inner,lo,hi,edge)
}
function facadeLoop(s,p,y1,y2,levels,col,style=2,module=3.6){
 let total=0,lengths=[];
 p.forEach(([x,z],i)=>{let [a,c]=p[(i+1)%p.length];const d=Math.hypot(a-x,c-z);total+=d;lengths.push(d)});
 let sum=0,bays=Math.round(total/module)/4;
 p.forEach(([x,z],i)=>{
  const [a,c]=p[(i+1)%p.length],pt=s.v(x,y1,z),q=s.v(a,y1,c),r=s.v(a,y2,c),t=s.v(x,y2,z);
  const u=sum*bays/total,v=(sum+=lengths[i])*bays/total,h=levels/4;
  s.walls[style].tri(pt,q,r,col,[u,0,v,0,v,h],s.i);
  s.walls[style].tri(pt,r,t,col,[u,0,v,h,u,h],s.i)
 })
}
function spiralStair(s,x,z,start,end,r,w,turns){
 const steps=Math.ceil((end-start)/.177),a=i=>.62-tau*i*turns/steps;
 const pt=(i,r)=>[x+r*Math.cos(a(i)),z+r*Math.sin(a(i))];
 for(let i=0;i<steps;i++){
  const h=lerp(start,end,i/steps),l=lerp(start,end,(i+1)/steps);
  const p=[pt(i,r),pt(i+1,r),pt(i+1,r-w),pt(i,r-w)];
  s.cap(p,h,0xc0c5c3);
  const v=(i,y,r)=>{let [u,q]=pt(i,r);return s.v(u,y,q)};
  s.tops.quad(v(i+1,h,r),v(i+1,l,r),v(i+1,l,r-w),v(i+1,h,r-w),0x89979e,1,1,s.i);
  for(let d of [r,r-w]){
   s.tops.quad(v(i,h-.26,d),v(i+1,l-.26,d),v(i+1,l+1,d),v(i,h+1,d),0xd1d5d6,1,1,s.i);
   s.tops.quad(v(i,h+.96,d),v(i+1,l+.96,d),v(i+1,l+1.07,d),v(i,h+1.07,d),iron,1,1,s.i)
  }
 }
 recordPrism(s,s.ring(x,z,r,20),start-.3,end+1)
}
function theArc(s){
 const outlineCurve=smoothEdge(outline(s),[0,10,13,26],1.74),voidX=-3.75,voidZ=-4.7;
 const inner=s.ring(voidX,voidZ,7.14,56);
 const eave=0x7c7161,satin=0xdddcd6,base=0xa59e94,terrace=0xcdcbc2;
 const roof=shrink(outlineCurve,1.026);
 const upper=shrink(outlineCurve,.945);
 const skirt=shrink(outlineCurve,.926);
 const basement=shrink(outlineCurve,.85);
 // Recess the service spaces and keep a through route across the ground plane.
 s.block(22,-1,10,49,-8,13.5,3,0xd6e8ea,terrace,2);
 s.block(-25,-10,14.2,12.3,-6,11.5,2,0xe5d5af,terrace,5);
 s.mass(s.ring(5.3,14.3,8.4,32,.81),-6.5,12,2,0xe1c697,terrace,8);
 for(let [x,z] of basement.filter((_,i)=>i%5===1))s.post(x,-1.1,z,.37,14.4,satin);
 for(let [x,z] of s.ring(voidX,voidZ,9.3,12))s.post(x,-1.12,z,.32,14.4,satin);
 annulus(s,outlineCurve,inner,5.75,6.49,eave,terrace,0xd6c3ac);
 annulus(s,roof,shrink(inner,1.02,voidX,voidZ),19.16,19.79,eave,0xced2ce,0xcab6a2);
 // Continuous double-storey screen, with repeating glass panels behind the metal fins.
 facadeLoop(s,upper,6.38,19.28,2,0xe6f1ef,2,3.2);
 facadeLoop(s,shrink(inner,1.83,voidX,voidZ),6.5,19.28,2,0xb1d4d5,2,2.9);
 for(let i=0;i<upper.length;i++){
  let [a,c]=outlineCurve[i],[x,z]=upper[i];
  let [u,v]=outlineCurve[(i+1)%upper.length];
  const angle=Math.atan2(v-c,u-a);
  s.box(a*.99,12.88,c*.99,.084,12.88,.2,0x838c8b,angle);
  for(let j=1;j<=2;j++)s.box(lerp(a,u,j/3)*.99,12.88,lerp(c,v,j/3)*.99,.09,12.65,.055,0xe3e6df,angle);
  if(!(i%6))s.post(x,12.8,z,.13,13.5,satin);
  if(i%2===0)s.box(a*.978,19.82,c*.978,.18,.13,.72,0x98968f,angle);
  if(!(i%3))s.post(...[x*.975,5.65,z*.975,.18,.16,0xffe6be])
 }
 for(let y of [6.45,12.7,18.9])s.belt(skirt,outlineCurve,y,y+.08,satin);
 // Model the occupied ring as an annulus. The inner void remains navigable from above.
 const clear=s.ring(voidX,voidZ,12.84,56);
 const all=upper.concat(clear);
 const triangles=T.ShapeUtils.triangulateShape(upper.map(p=>new T.Vector2(...p)),[clear.map(p=>new T.Vector2(...p))]);
 for(let [i,j,k] of triangles)recordPrism(s,[all[i],all[j],all[k]],6.44,19.2);
 annulus(s,clear,inner,12.41,12.88,terrace,stone,0xd7d9d6);
 for(let y of [6.49,12.88]){
  s.belt(inner,inner,y,y+1.03,satin);
  s.belt(inner,inner,y+1.03,y+1.14,iron);
  for(let [x,z] of s.ring(voidX,voidZ,10.2,12))s.post(x,y+3.26,z,.26,6.4,pearl)
 }
 for(let [x,z] of s.ring(voidX,voidZ,7.18,32))s.post(x,13,z,.066,13.1,iron);
 s.belt(roof,roof,19.79,20.12,0xb0b4b3);
 s.belt(inner,inner,19.79,20.3,iron);
 s.belt(upper,upper,19.8,20.22,0xd3d7d6);
 for(let l=0;l<4;l++){
  const x=8+l*4.4;
  s.box(x,20.3,16,3.65,1.05,11,0x949c9e);
  for(let i=-1;i<=1;i++){
   s.post(x,20.92,16+i*3.33,1.38,.2,0x56616b);
   s.post(x,21.04,16+i*3.33,.43,.16,stone)
  }
 }
 const ground=(x,z)=>height(...s.pt(x,z))-s.base;
 spiralStair(s,-6.5,1.38,ground(-6.5,1.38),12.88,3.36,2.44,2.26);
 const h=ground(-2.2,-6.84);
 s.mass(s.ring(-2.2,-6.84,2.15),h-.54,1.13,0,satin,0x6e9245);
 s.post(-2.2,h+3.3,-6.84,.14,5.7,0x77563e);
 for(let i=0;i<6;i++){
  let x=-2.2+Math.cos(i*1.04)*.83,z=-6.84+Math.sin(i*1.04)*.83;
  s.band(x,z,.32,1.35,h+4.3,h+5.9,i%2?0x446c37:0x649442,8);
  s.band(x,z,1.35,.28,h+5.9,h+7.3+(i%3)*.26,i%2?0x6d9847:0x89ad65,8)
 }
 // Vertical planting on the low wing, at the downhill side.
 for(let i=-11;i<=11;i++){
  for(let j=0;j<5;j++){
   s.box(27.19,4.14-j*1.77,i*2,1.68,1.63,1.95,[0x48724b,0x89a766,0x597944,0x52844e][Math.abs(i*7+j*3)%4]);
   s.box(28.02,3.34-j*1.77,i*2,.27,.13,2,0x807862)
  }
 }
 let west=outlineCurve.filter(([x,z])=>z< -19&&x> -30&&x< -5);
 for(let [x,z] of west.filter((p,i)=>i%4===0))s.post(x,1,z,.17,9.5,iron);
 for(let [x,z] of [[1,-28],[8,-29],[18,-34],[-20,-27],[-34,-30]]){
  const g=ground(x,z);
  s.mass(s.ring(x,z,2.3,18,.7),g-.58,1.2,0,0xd3d2c7,0x7da05e)
 }
}
