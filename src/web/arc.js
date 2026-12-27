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
function annulus(s,outer,inner,lo,hi,edge,roof=edge,under=edge,deck=false){
 let rings=[outer,inner].map(ps=>ps.map(p=>new T.Vector2(...p)));
 let tri=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),p=outer.concat(inner);
 const vp=(i,y)=>s.v(p[i][0],y,p[i][1]);
 for(let [i,j,k] of tri){
  s.tops.tri(vp(i,hi),vp(k,hi),vp(j,hi),roof,undefined,s.i);
  s.tops.tri(vp(i,lo),vp(j,lo),vp(k,lo),under,undefined,s.i);
  const bound=[p[i],p[j],p[k]];
  if(deck)addShape(bound.map(t=>s.pt(...t)),lo+s.base,hi+s.base,()=>s.base+hi);
  else recordPrism(s,bound,lo,hi)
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
 const roof=shrink(outlineCurve,1.071);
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
 arcLouvres(s,upper,outlineCurve,skirt,roof);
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
 s.belt(roof,roof,19.79,19.962,0xb0a194);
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
 // The living wall has a curved, uneven planting line at its top and base.
 const bed=[],box=Nantah.facade(s);
 let save=seed;seed=7261;
 for(let i=-11;i<=11;i++){
  const z=i*2,g=ground(27,z),h=5.2+.29*Math.sin(i*.72);
  box(27.24,(g+h)*.5,z,.697,h-g+.19,2.09,0x30412a);
  for(let j=0;j<6;j++){
   const y=g+(j+.5)*(h-g)/6;
   let [x,t,v]=s.v(27.73+rand()*.163,y,z+(rand()-.5)*.34);
   bed.push([x,t,v,.744,.27+(h-g)/8,1.353,pick([0x3c6a3a,0x669246,0x58964d,0x4b692d,0x799943]),0])
  }
 }
 for(let [u,v]of [[1,-28],[8,-29],[18,-34],[-20,-27],[-34,-30]]){
  let h=ground(u,v)+.68;
  for(let j=0;j<12;j++){
   let a=j*tau/12,[x,y,z]=s.v(u+1.74*Math.cos(a),h,v+1.22*Math.sin(a));
   bed.push([x,y,z,.846,.261+rand()*.324,.873,pick([0x76a145,0x5b9045,0x779340]),a])
  }
 }
 Understory.row(bed);seed=save;
  let west=outlineCurve.filter(([x,z])=>z< -19&&x> -30&&x< -5);
 for(let [x,z] of west.filter((p,i)=>i%4===0))s.post(x,1,z,.17,9.5,iron);
 for(let [x,z] of [[1,-28],[8,-29],[18,-34],[-20,-27],[-34,-30]]){
  const g=ground(x,z);
  s.mass(s.ring(x,z,2.3,18,.7),g-.58,1.2,0,0xd3d2c7,0x7da05e)
 }
}

// Finely perforated aluminium screen in front of the double-height curtain wall.
// Mipmaps collapse the perforations to their physical open area at a distance.
function arcLouvres(s,glass,edge,skirt,roof){
 const panels=new Batch(),rail=Nantah.facade(s),col=0xaf9d89;
 const ctx=canvas(256,512);
 ctx.fillStyle='#f2eae6';ctx.fillRect(0,0,256,512);
 ctx.globalCompositeOperation='destination-out';
 for(let j=0;j<64;j++){
  for(let i=0;i<16;i++){
   let x=i*16+(j%2?8:0),y=j*8+1;
   ctx.fillRect(x,y,13.98,4.68);
   if(x>242)ctx.fillRect(x-256,y,13.98,4.68)
  }
 }
 ctx.globalCompositeOperation='source-over';
 const map=new T.MeshLambertMaterial({map:texture(ctx,true),vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
 map.emissive.setHex(0x261b13);
 map.name='The Arc · ventilated sun screen';
 const bronze=0xa6917c,shade=0x756556,edgeTint=0x96816d;
 for(let j=0;j<edge.length;j++){
  let n=(j+1)%edge.length;
  let [a,b]=edge[j],[c,d]=edge[n],len=Math.hypot(c-a,d-b),ang=Math.atan2(d-b,c-a);
  const v=(t,y,r=.995)=>s.v(lerp(a,c,t)*r,y,lerp(b,d,t)*r);
  let [x,z]=glass[j];
  rail(a*.995,12.87,b*.995,.066,12.932,.131,bronze,ang);
  if(j%6===0)s.post(x,12.8,z,.13,13.5,0xe3dfd7);
  if(j%3===0)rail(x*.978,5.725,z*.978,.47,.078,.122,0xfff1cc,ang);
  for(let i=0;i<2;i++){
   let lo=6.49+i*6.35,hi=lo+6.27;
   let k=j%5===1?0xcab7a2:j%5===0?0xb5a490:0xc3b3a2;
   panels.quad(v(0,lo),v(1,lo),v(1,hi),v(0,hi),k,len/.87,(hi-lo)/1.891);
   s.tops.quad(v(0,lo,.987),v(1,lo,.987),v(1,lo+1.14,.987),v(0,lo+1.14,.987),shade,1,1,s.i);
   s.tops.quad(v(0,hi-1.02,.987),v(1,hi-1.02,.987),v(1,hi,.987),v(0,hi,.987),edgeTint,1,1,s.i);
   s.tops.quad(v(0,hi,1.001),v(1,hi,1.001),v(1,hi+.082,1.001),v(0,hi+.082,1.001),bronze,1,1,s.i);
   for(let y of [lo+1.12,hi-.976]){
    rail((a+c)*.499,y,(b+d)*.499,len+.03,.048,.085,col,ang)
   }
  }
  let w=(t,y)=>[lerp(a,c,t)*1.085,y,lerp(b,d,t)*1.085];
  // Sloped apron, a thin dark band and deep champagne soffit.
  s.tops.quad(v(0,5.81,1.002),v(1,5.81,1.002),s.v(...w(1,5.365)),s.v(...w(0,5.365)),0xbdab99,1,1,s.i);
  s.tops.quad(s.v(...w(0,5.365)),s.v(...w(1,5.365)),s.v(...w(1,5.201)),s.v(...w(0,5.201)),0x817365,1,1,s.i);
  s.tops.quad(v(0,5.7,.96),v(1,5.7,.96),s.v(...w(1,5.201)),s.v(...w(0,5.201)),0xbeae97,1,1,s.i);
  for(let h of [5.609,19.026]){
   let y=h>10?19.16:5.75;
   s.tops.quad(v(0,y-.021,.946),v(1,y-.021,.946),v(1,y-.021,1.07),v(0,y-.021,1.07),j%3?0xbaab95:0xc0b099,1,1,s.i);
   brace(s,[a*.946,y-.035,b*.946],[a*1.07,y-.035,b*1.07],.032,shade,4)
  }
 }
 for(let y of [6.45,12.7,18.9])s.belt(skirt,edge,y,y+.08,0xb7a89c);
 const o=panels.build(map,false,false);o.userData.translucent=true;
 s.belt(shrink(roof,1.0007),shrink(roof,1.0007),19.16,19.363,0x625142)
}
