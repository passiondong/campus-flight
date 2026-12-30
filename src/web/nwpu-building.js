'use strict';
// Architectural kit for the Chang'an campus. Work in metres about the
// true building reference point, keeping the normal NPU court orientation.
Object.assign(NWPU,{
 at(s,x,z,a=0){
  const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+a);
  [t.x,t.z]=s.pt(x,z);t.base=s.base;return t
 },
 anchor(s,u,v,extra=0){
  const t=this.at(s,0,0,extra);[t.x,t.z]=this.world(u,v);return t
 },
 // Fine trim uses the same instancing as the collision-bearing solids,
 // without turning small shelves and rain screens into walking surfaces.
 trim(s,x,y,z,w,h,d,col,a=0){
  const [u,v]=s.pt(x,z);s.f.box(u,s.base+y,v,w,h,d,col,-s.angle-a)
 },
 edge(s,a,b){
  return this.at(s,(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],a[0]-b[0]))
 },
 pane(s,x,z,w,lo,hi,col=0xdce4e6,bays=null,levels=null,style=2){
  const a=x-w/2,b=x+w/2;
  s.walls[style].quad(s.v(a,lo,z),s.v(b,lo,z),s.v(b,hi,z),s.v(a,hi,z),
   col,(bays??Math.max(1,Math.round(w/3.28)))/4,
   (levels??Math.max(1,Math.round((hi-lo)/4)))/4,s.i)
 },
 strip(s,x,z,w,y,col,height=.23,depth=.48){
  this.trim(s,x,y,z,w,height,depth,col)
 },
 // A flat panel with true UVs. Used for sloping curtain walls, where
 // mapping a trapezoid as a single rectangle would compress the mullions.
 wall(s,a,b,lo,topA,topB,style=2,col=0xdce5e7,u0=0,u1=1,vStep=16){
  const A=s.v(a[0],lo,a[1]),B=s.v(b[0],lo,b[1]);
  const C=s.v(b[0],topB,b[1]),D=s.v(a[0],topA,a[1]);
  const v1=(topA-lo)/vStep,v2=(topB-lo)/vStep;
  const wall=s.walls[style];
  wall.tri(A,B,C,col,[u0,0,u1,0,u1,v2],s.i);
  wall.tri(A,C,D,col,[u0,0,u1,v2,u0,v1],s.i)
 },
 plate(s,pts,y,col,depth=.18,side=col){
  const p=pts.map(([x,z])=>s.v(x,typeof y==='number'?y:y(x,z),z));
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts.map(q=>new T.Vector2(...q)),[])){
   s.tops.tri(p[c],p[b],p[a],col,undefined,s.i)
  }
  if(depth>0)p.forEach(([x,h,z],j)=>{
   const [u,k,v]=p[(j+1)%p.length];
   s.tops.quad([x,h-depth,z],[u,k-depth,v],[u,k,v],[x,h,z],side,1,1,s.i)
  })
 },
 portal(t,w,y,col,name=''){
  const iw=Math.min(w,10.8),h=Math.max(3.32,y);
  this.trim(t,0,h*.5,.12,iw,h,.24,0x223746);
  this.pane(t,0,.26,iw-.3,.18,h-.28,0xb9ced2,Math.max(2,Math.floor(iw/2)),1);
  for(const side of [-1,1]){
   const x=side*iw*.49;
   this.trim(t,x,h*.5,.47,.37,h,.93,col);
   this.trim(t,.76*side,1.29,.42,1.46,2.48,.21,0x345367);
   for(const dx of [-.734,.734])this.trim(t,side*.76+dx,1.29,.58,.082,2.53,.094,0x909c99);
   this.trim(t,.19*side,1.13,.66,.066,.71,.077,0xc4c9bd)
  }
  this.trim(t,0,2.57,.57,3.1,.13,.1,0xaebaba);
  this.trim(t,0,h-.2,1.43,iw+1.82,.32,3.06,0x657276);
  this.trim(t,0,h-.017,1.4,iw+1.96,.108,3.18,0xe4e1d6);
  for(let j=-1;j<=1;j++)this.trim(t,j*(iw*.41),h-.43,1.5,.09,.14,2.9,0xb0b8b9);
  if(name){
   this.trim(t,0,h-.68,.46,iw-.32,.83,.18,0x304558);
   t.sign(name,0,h-.68,.57,Math.min(iw-.61,name.length*.78),.72,'#f3e4b3')
  }
 },
 model(s){
  const n=s.b.npu;
  if(['sail','qizhen','cone'].includes(n))this.library(s);
  else if(['east','he','sword','north','south'].includes(n))this.monument(s);
  else if(n==='qixiang'||s.b.id==='npu-qixiangwest')this.qixiang(s);
  else if(['stadium','annex','pool','outdoor','stand','museum'].includes(n))this.venue(s);
  else if(s.b.id===363091532||s.b.id===363091534)this.west(s);
  else this.fabric(s);
  return true
 },

 fabric(s){
  const b=s.b,n=b.npu,h=b.h,levels=b.l;
  const older=n==='res',hall=n==='haitian'||older;
  const school=n==='teaching'||n==='digital',food=n==='canteen';
  const industrial=n==='workshop',admin=n==='college'||n==='qixiang';
  const color=older?0xbbb5a6:hall?0xe6e7e4:school?0xc2bcb0:food?0xd6bfb0:industrial?0xd0dad9:0xd3d1cb;
  const roof=school?0x829254:older?0xaba28e:food?0x96635b:industrial?0xa7b2b7:0xaaa9a1;
  const fac=older?0x968a78:hall?0xd4dad8:industrial?0xc7d1d5:school?0x9b9990:0xbdbdb6;
  const outline=b.p.map(ps=>ps.map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]));
  const inds=T.ShapeUtils.triangulateShape(outline[0].map(p=>new T.Vector2(...p)),outline.slice(1).map(ps=>ps.map(p=>new T.Vector2(...p))));
  const pts=outline.flat(),low=Math.min(-.62,...b.p[0].map(([x,z])=>height(x,z)-s.base-.54));
  if(b.p.length===1)recordPrism(s,outline[0],low,h+.23);
  for(const [i,j,k]of inds){
   const tri=[pts[i],pts[j],pts[k]];
   if(b.p.length>1)recordPrism(s,tri,low,h+.23);
   const [a,m,d]=tri.map(([x,z])=>s.v(x,h,z));
   s.tops.tri(a,m,d,roof,undefined,s.i)
  }
  const sides=[];
  for(const [ring,ps]of outline.entries())ps.forEach((u,i)=>{
   const v=ps[(i+1)%ps.length],len=Math.hypot(u[0]-v[0],u[1]-v[1]);
   if(len<.08)return;
   const t=this.edge(s,u,v),front=Math.sin(t.angle-this.angle);
   const count=Math.max(1,Math.round(len/(hall?3.7:school?4.5:4.02)));
   const bands=hall&&len>16&&Math.abs(front)<.8;
   const style=industrial?6:bands?older?1:7:hall||school?0:food?4:admin?8:2;
   const a=-len*.5,bb=-a;
   t.tops.quad(t.v(a,low,0),t.v(bb,low,0),t.v(bb,.28,0),t.v(a,.28,0),0x837f77,1,1,t.i);
   this.pane(t,0,0,len,.28,h-.2,color,count,levels,style);
   t.tops.quad(t.v(a,h-.2,0),t.v(bb,h-.2,0),t.v(bb,h,0),t.v(a,h,0),fac,1,1,t.i);
   if(len<1.2)return;
   this.strip(t,0,0,len+.16,h+.1,fac,.65,.39);
   this.strip(t,0,.07,len+.28,h+.47,0xd3d4cc,.099,.58);
   if(len<7.4||ring)return;
   sides.push({t,len,a,bb,front,count});
   const bay=len/count;
   if(bands){
    // The early residence halls have projecting balcony runs interrupted
    // by darker stair stacks. The newer Haitian wards have glazed screens.
    const every=older?3:4;
    for(let i=0;i<count;i+=every){
     const width=Math.min(count-i,every)*bay-.69,x=a+i*bay+width*.5+.36;
     for(let j=1;j<levels;j++){
      const y=.22+j*(h-.32)/levels;
      this.trim(t,x,y,.38,width,.19,.91,older?0xe0dacd:0xe5ebed);
      this.trim(t,x,y+.91,.77,width,.079,.083,0x68777b)
     }
     this.trim(t,a+i*bay,h*.5,.29,.64,h-.1,.72,fac);
     if(older&&i%6===0){
      this.trim(t,x,h+.95,-2.52,3.61,1.85,3.65,0xb1a999);
      this.trim(t,x,h+1.92,-2.52,3.87,.16,3.9,0xd6d0c1);
      for(let j=-1;j<=1;j++)this.trim(t,x+j*.65,h+1.15,-.67,.29,.49,.069,0x475459)
     }
    }
   }else if(!industrial){
    for(let i=0;i<=count;i+=school?1:2){
     const depth=school?.88:.36;
     this.trim(t,a+i*bay,h*.486,depth*.44,school?.61:.38,h*.96,depth,fac)
    }
    for(let j=1;j<levels;j++)this.strip(t,0,.12,len+.13,.25+j*(h-.44)/levels,fac,school?.28:.19,.37)
   }else{
    for(let j=0;j<=count;j+=2)this.trim(t,a+j*bay,h*.492,.23,.39,h*.97,.46,0x7c898f);
    this.strip(t,0,.24,len,h-.86,0x829095,.58,.48)
   }
  });

  sides.sort((a,b)=>b.len-a.len);
  const face=b.n==='海天苑餐厅'?-1:1;
  const main=sides.find(a=>a.len>=Math.min(22,sides[0]?.len||1)&&Math.cos(a.t.angle-this.angle)*face>.84)||sides[0];
  if(!main)return;
  const {t,len}=main;
  if(n==='shuttle'){
   this.pane(t,0,.3,len-.51,.1,3.65,0xc7dada,12,1);
   for(let j=-5;j<=5;j++)this.trim(t,j*3.73,2.03,2.9,.27,4.5,.35,0xd5dbd9);
   this.trim(t,0,4.28,1.1,len,.84,4.2,0xe7e8e6);
   t.sign('校  车  候  车  厅',0,4.28,3.24,12,.85,'#0a5385');
   return
  }
  const visibleTitle=food||school||n==='qixiang'||['管理学院','电子信息学院','计算机学院','自动化学院','动力与能源学院','公共政策与管理学院','翱翔学生中心','海天苑活动中心','大学生双创楼'].includes(b.n);
  this.portal(t,Math.min(len*.63,hall?5.3:8.3),hall?3.59:4.31,fac,hall?b.n:'');
  if(food&&face<0){
   for(let x of [-8.88,8.88])this.portal(this.at(t,x,0),7.39,4.31,fac);
   this.trim(t,0,4.42,2.48,27.48,.51,5.19,0xabc1c7);
   this.trim(t,0,4.61,4.81,27.58,.4,.69,0x748084);
   for(let j=-3;j<=3;j++){
    const x=j*4.42;
    this.trim(t,x,4.73,2.59,.16,.14,5.24,0x718187);
    if(j!==0)t.post(x,2.04,4.72,.203,4.55,0x9c9c91)
   }
   for(let side of [-1,1]){
    this.trim(t,side*19.31,3.18,.59,7.79,5.68,.51,0xd3d4ca);
    this.trim(t,side*19.31,3.14,.93,6.42,4.77,.31,0x694e44);
    t.sign('海天苑',side*19.31,3.71,1.11,4.73,1.69,'#ffdda2');
    t.sign('餐 厅',side*19.31,2.31,1.11,2.58,1.27,'#ffdda2')
   }
  }
  if(visibleTitle&&len>15){
   const width=Math.min(len*.71,b.n.length*(food?1.66:1.3));
   this.trim(t,0,h-.79,.5,width+2.7,1.78,.96,school?0x787b75:fac);
   t.sign(b.n,0,h-.75,1.02,width,1.49,'#f4d56a');
   if(school&&b.n.includes('座')){
    const label=b.n.charAt(b.n.length-2);
    this.trim(t,len*.38,h*.68,.35,3.21,3.3,.85,0x707570);
    t.sign(label,len*.38,h*.7,.84,2.27,2.47,'#ffdc64')
   }
  }
  if(food){
   for(let j=1;j<3;j++)this.trim(t,0,h*j/3,.59,len,.42,1.4,0xdfd3b8);
   const can=b.n==='云天苑餐厅'?this.anchor(s,119,-445):null;
   if(can){
    can.mass(can.ring(0,0,17.6,28),-.86,h+.99,3,0xe7d8cd,0x9d635d,4);
    for(let r=0;r<28;r++){
     const a=tau*r/28;
     this.trim(can,Math.cos(a)*17.53,h*.5,Math.sin(a)*17.53,.42,h,.44,pearl)
    }
   }
  }
  // Roof gardens, north-south utility fins, vent banks and sun collectors.
  const sit=(a,x,z,w,d)=>[-1,1].every(i=>[-1,1].every(j=>inside(...a.pt(x+w*.5*i,z+d*.5*j),b.p)));
  for(const [j,o]of sides.slice(0,3).entries()){
   if(o.len<15)continue;
   const r=o.t,w=Math.min(o.len-7,23);
   if(!sit(r,0,-5.35,w,5.8))continue;
   if(industrial){
    for(let i=0;i<5;i++)this.trim(r,0,h+.16,-2.1-1.47*i,w,.31,.74,0xc0cacd)
   }else if(older||hall){
    for(let i=0;i<Math.floor(w/2.3);i++){
     const x=-w*.5+1.11+i*2.3;
     this.trim(r,x,h+.5,-5.5,1.98,.57,3.57,0x344961);
     this.trim(r,x,h+.84,-4.07,2.24,.24,.32,pearl)
    }
   }else{
    this.trim(r,0,h+.26,-5.21,w,.47,4.91,0xdbdcd4);
    this.trim(r,0,h+.64,-5.21,w-.72,.6,4.22,j===0&&school?0x869fa6:0xb0b6b8);
    const count=Math.max(3,Math.floor(w/2.7));
    for(let i=1;i<count;i++)this.trim(r,(i/count-.5)*w,h+.97,-5.21,.124,.12,4.32,0x727778);
    if(j===0&&sit(r,w*.69,-5,5.6,5)){
     this.trim(r,w*.69,h+1.41,-5,5.6,2.8,5,0xe4e3df);
     this.trim(r,w*.69,h+2.87,-5,5.88,.18,5.3,0xc9c8bc)
    }
   }
  }
 },

 // The two west teaching wings share an open north–south passage.
 // Keep the elevated links out of ground-level collision tests.
 west(s){
  const a=this.anchor(s,-175,-130),j=s.b.id===363091532?1:-1;
  const h=s.b.h,edge=j>0?66:72,mid=j*(edge+7.5)*.5,w=edge-7.5;
  const concrete=0xa29e94,pier=0x8a8880,plant=0x86944c;
  for(const v of [-28,27]){
   a.block(mid,v,w,19,-1.34,h+1.34,5,0xbab6ad,plant,0);
   a.block(3.75*j,v,7.5,19,h-4.6,4.6,1,0xa7a398,0xb1afa2,4);
   a.box(j*3.75,11.93,v,7.5,.63,16.2,concrete);
   for(const r of [-1,1]){
    const t=this.at(a,mid,v+r*9.6,r>0?0:PI),dir=j*r;
    const bays=Math.floor(w/4.15);
    for(let i=0;i<=bays;i++)this.trim(t,(i/bays-.5)*w,h*.485,.23,.51,h*.969,.6,pier);
    this.trim(t,-dir*(w*.5-2.72),h*.47,.71,5.36,h*.95,.92,concrete);
    for(let i=-1;i<=1;i++)for(let k=0;k<5;k++){
     this.trim(t,-dir*(w*.5-2.72)+i*1.09,1.6+k*4.22,1.187,.51,.57,.1,0x354551)
    }
    for(let i=1;i<5;i++)this.strip(t,0,.14,w,h*i*.2,0x8d8a82,.37,.7);
    this.strip(t,0,.25,w+1,h-.28,concrete,1.16,1.32);
    if(v*r>0){
     this.trim(t,dir*(w*.5-6.14),h*.55,.23,8.51,h*.91,.87,0xa8a9a3);
     t.sign(j>0?'C':'B',dir*(w*.5-6.14),h-.94,.71,1.47,1.79,'#ffda6b');
     this.portal(this.at(t,-dir*2.25,0),7.36,4.44,0xb2aea2)
    }
   }
   a.box(j*13,h+1.58,v,10.4,3.37,10.5,0xd5d5ce);
   this.trim(a,j*13,h+3.35,v,10.7,.29,10.81,0xb3b6b2);
   for(let i=-1;i<=1;i++){
    this.trim(a,j*13+i*1.8,h+1.84,v+5.29,.79,.87,.18,0x434849)
   }
   for(let i=0;i<3;i++){
    const x=j*(28+i*13.5);
    this.trim(a,x,h+.5,v,9.73,1,6.77,0xbac4c0);
    this.trim(a,x,h+1.08,v,9.76,.19,6.81,i?0x6097aa:0x91abad);
    for(let m=-1;m<=1;m++)this.trim(a,x+m*2.4,h+1.2,v,.16,.1,6.87,0xd7d7d2)
   }
  }
  a.block(j*(edge-3.15),0,13.8,38,-1.32,h+1.32,5,0xc4c3bb,plant,0);
  const outer=this.at(a,j*(edge+17),0,j>0?-PI/2:PI/2);
  outer.block(0,0,40,34,-1.35,h+1.35,5,0xb6b2aa,plant,0);
  for(let i=-5;i<=5;i++)this.trim(outer,i*3.82,h*.48,17.26,.67,h*.959,1.14,pier);
  this.trim(outer,0,h-.46,17.41,41,1.36,1.54,concrete);
  this.trim(outer,0,h+.28,0,19,.61,13,0xd2d9d5);
  this.trim(outer,0,h+.62,0,17.7,.23,11.82,0x7d969a);
  for(let j=-2;j<=2;j++)this.trim(outer,j*3.07,h+.79,0,.18,.19,11.91,pearl)
 }
});
