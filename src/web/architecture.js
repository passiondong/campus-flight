'use strict';
// Building-local coordinates in metres. Positive z faces the main entrance.
const pearl=0xf1ece0,stone=0xd3c9b5,glass=0x427084,iron=0x49565d,clay=0xb76041,gold=0xdba45a;
class Site {
 constructor(b,i,walls,tops,forms,angle=0){
  this.b=b;this.i=i;this.walls=walls;this.tops=tops;this.f=forms;this.angle=angle;
  this.c=Math.cos(angle);this.s=Math.sin(angle);this.base=b.y-b.h;this.x=b.x;this.z=b.z
 }
 pt(x,z){return [this.x+this.c*x-this.s*z,this.z+this.c*z+this.s*x]}
 v(x,y,z){let [u,v]=this.pt(x,z);return [u,y+this.base,v]}
 box(x,y,z,w,h,d,color,turn=0){let [a,b]=this.pt(x,z);recordBox(a,y+this.base,b,w,h,d,this.angle+turn);this.f.box(a,this.base+y,b,w,h,d,color,-this.angle-turn)}
 post(x,y,z,r,h,color){let [a,b]=this.pt(x,z);if(r>.18)recordBox(a,y+this.base,b,r*1.9,h,r*1.9,0);this.f.post(a,this.base+y,b,r,h,color)}
 ring(x,z,r,n=32,stretch=1){return Array.from({length:n},(_,i)=>[x+Math.cos(tau*i/n)*r,z+Math.sin(tau*i/n)*r*stretch])}
 block(x,z,w,d,y,h,levels,color=pearl,roof=stone,style=0){
  this.mass([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y,h,levels,color,roof,style)
 }
 mass(ps,y,h,levels,col,roof,style=0){
  const p=ps.map(([x,z])=>this.pt(x,z));
  if(recording)addShape(p,y+this.base,y+h+this.base);
  for(let j=0;j<p.length;j++){
   let [x,z]=p[j],[a,c]=p[(j+1)%p.length],len=Math.hypot(a-x,c-z),lo=y+this.base,hi=lo+h;
   (levels?this.walls[style]:this.tops).quad([x,lo,z],[a,lo,c],[a,hi,c],[x,hi,z],col,Math.max(1,Math.round(len/3.6))/4,levels/4,this.i);
   if(levels&&len>7)this.f.bar([x,z],[a,c],hi,.38,.8,pearl)
  }
  if(roof)this.cap(ps,y+h,roof)
 }
 cap(ps,y,col){
  const p=ps.map(([x,z])=>this.v(x,y,z));
  for(let [a,b,c] of T.ShapeUtils.triangulateShape(ps.map(([x,z])=>new T.Vector2(x,z)),[]))
   this.tops.tri(p[c],p[b],p[a],col,undefined,this.i)
 }
 belt(bottom,top,y1,y2,col){
  bottom.forEach(([x,z],i)=>{
   let j=(i+1)%bottom.length,[a,c]=bottom[j],[b,d]=top[j],[u,v]=top[i];
   this.tops.quad(this.v(x,y1,z),this.v(a,y1,c),this.v(b,y2,d),this.v(u,y2,v),col,1,1,this.i)
  })
 }
 band(x,z,r1,r2,y1,y2,col,n=40){
  this.belt(this.ring(x,z,r1,n),this.ring(x,z,r2,n),y1,y2,col)
 }
 stairs(x,z,w,y,count,step=.52,landing=0){
  let end=z+(count-.5)*step;
  const bottom=Math.min(y-.18,height(...this.pt(x,end))-this.base);
  const low=Math.min(-.6,bottom,height(...this.pt(x-w/2,end))-this.base,height(...this.pt(x+w/2,end))-this.base)-.52;
  recordStairs(this,x,z,w,y,count,step,landing,bottom);
  for(let j=0;j<count;j++){
   let h=lerp(y,bottom,j/count),v=z+j*step;
   this.box(x,(h+low)/2,v,w,h-low,step+.025,stone);
   this.box(x,h-.038,v+step*.5+.015,w,.075,.028,0x897e70)
  }
  return bottom
 }
 sign(text,x,y,z,w,h,color='#fff2dd',side=0){
  const labelWidth=clamp(Math.round(w/h*160),136,1376);
  let ctx=canvas(labelWidth,160);ctx.font='700 117px "Microsoft YaHei UI",sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';
  ctx.fillStyle=color;ctx.shadowColor='#0008';ctx.shadowBlur=5;ctx.shadowOffsetY=4;if(!StoneNames.render(ctx,text,labelWidth,160,color))ctx.fillText(text,labelWidth*.5,83,labelWidth*.955);
  let o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(ctx),transparent:true,depthWrite:false,side:T.FrontSide}),false,false);
  o.position.set(...this.v(x,y,z));o.rotation.y=-this.angle+side
 }
}
function boxAxis(b){
 const p=b.p[0],sides=p.map(([x,z],i)=>{let [a,c]=p[(i+1)%p.length];return [Math.hypot(a-x,c-z),Math.atan2(c-z,a-x)]}).sort((a,b)=>b[0]-a[0]);
 return [sides[0][0],sides[0][1],sides[2]?.[0]]
}
function cyber(s){
 const tan=0xd6ab7a,steel=0x516d7b;
 s.block(0,0,140,146,-3,11,2,0xf6e6ce,0xb3a999,2);
 for(let a of [-1,1]){
  s.block(a*52,-2,29,132,8,40,10,0xf6d8ae,0xd8c4a5,2);
  s.block(a*49,-9,19,100,48,3.5,0,stone,0xaaa998);
  s.block(a*49,15,16,33,51.5,1.5,0,iron,steel);
  for(let i=-62;i<=62;i+=5)s.box(a*67.1,28,i,1.6,41,1,tan);
  for(let i=-65;i<=65;i+=6)s.box(a*37,28,i,1.5,40,1,0xe8c28b);
  for(let f=0;f<=10;f++)s.box(a*52,8+f*4,-2,30.6,.34,133,0xccaa83);
  for(let d of [-1,1])for(let i=0;i<6;i++)s.box(a*(39.5+5*i),28,d*66-2,1,41,1.7,tan)
 }
 s.block(0,-53,75,27,8,34,8,0xf6e4c3,0xd6c2a6,2);
 s.block(0,50,75,19,19,13,3,0xedd2aa,0xd8c3aa,2);
 s.box(0,19,50,76,.65,20,pearl);
 for(let i=-36;i<=36;i+=4)s.box(i,25.5,60,.62,13,1.4,tan);
 s.box(0,8.23,0,54,.42,57,0x72975e);
 s.mass(s.ring(0,0,17),8.45,1,0,stone,0x609aa4);
 s.box(0,8.4,70,47,.78,18,pearl);
 for(let u of [-21,-14,14,21])s.box(u,3,77,.95,10,.95,stone);
 s.sign('网络安全大楼',0,6.1,73.3,31,4,'#ffdfa0')
}
function xduLibrary(s){
 const pale=0xf2f0e7,gh=0xdde9eb,slab=0xafb7b5,glassColor=0x628595;
 // Long reading room with an upper glass wall and four projections towards the walk.
 s.block(-8,-9.65,161.34,53.85,-2.45,25.72,4,gh,slab,2);
 for(let y of [4.1,9.06,13.86,18.53,23.21])s.box(-8,y,17.24,162.27,.56,1.21,pale);
 for(let i=0;i<31;i++){
  let x=-87.41+i*4.42;
  s.box(x,11.8,17.33,.31,23.5,.84,pale);
  if(i%2===1)brace(s,[x-2.23,9.17,17.85],[x+2.22,23.45,17.85],.19,pale,5)
 }
 for(let x of [-80.31,-47.4,-14.47,18.46]){
  s.block(x,27.21,19.52,23.74,-2.6,16.1,2,0xccd5d4,0xc2bdb4,2);
  s.box(x,13.48,27.53,20.24,.52,24.22,pale);
  for(let j of [-1,1]){
   s.box(x+j*9.59,6.2,38.71,.95,14.9,1.14,pale);
   s.box(x+j*9.69,7.27,27.22,.57,12.17,10.7,slab)
  }
  for(let j=-3;j<=3;j++)s.box(x+j*2.44,6.31,39.21,.14,13.62,.34,iron)
 }
 // Curved glazed entrance on the east side of the campus library.
 s.mass(s.ring(56.9,15.35,19.8,52),-1.44,25.07,5,0xe6f5ff,0x89afc0,2);
 for(let i=0;i<6;i++)s.band(56.9,15.35,20.18,20.18,4.64*i,4.64*i+.49,pale,52);
 s.band(56.9,15.35,20.21,20.21,23.52,25.72,pale,52);
 s.band(56.9,15.35,20.21,15.12,25.72,25.72,pale,52);
 for(let j=0;j<26;j++){
  const a=j*PI/13,c=Math.cos(a),q=Math.sin(a);
  s.box(56.9+19.94*c,12.8,15.35+19.94*q,.61,25.5,.66,pale,a);
  s.box(56.9+16.82*c,24.6,15.35+16.82*q,6.3,.27,.21,pale,a)
 }
 s.block(79.72,-11.12,21.57,49.57,-2.8,27.21,4,0xf2e5d0,0xc1b7a9,4);
 for(let j=0;j<=5;j++){
  let y=4.78*j+.3;
  s.box(90.61,y,-10.97,1.37,1.89,49.65,0xdfd7c7);
  s.box(80.13,y,13.92,22.3,1.87,1.32,0xe1d8c8)
 }
 for(let i=0;i<8;i++)s.box(-81+i*18.45,23.66,-7.91,.13,.61,49,0xbcbab7);
 for(let j of [-22,-10,2])s.box(-14,23.66,j,147,.35,.42,0x979da3);
 for(let x of [-60,-31,-2,27])for(let z of [-27,7]){
  s.box(x,23.88,z,15,.95,7.24,0x9cabad);
  for(let i=-3;i<=3;i++)s.box(x+i*2,24.41,z,.18,.25,7.47,pearl)
 }
 // The pedestrian deck ends at the glazed doors. Keep a flat landing
 // between the last tread and the facade, including the handrail returns.
 deckSlab(s,83,15.71,14.73,3.79,4.38,6.4,pale);
 lobby(s,83,14.73,4.38,9.2,4,0xad9f86,0x354e5f,3.62);
 s.box(83,8.19,15.46,12.64,.33,3.67,0xe3dad0);
 s.box(83,8.08,17.25,12.78,.14,.15,0x666d6e);
 for(let i of [-1,1]){
  s.box(83+i*6,6.07,15.07,.52,3.87,.94,0xece3d8);
  balustrade(s,[[83+i*7.24,14.69],[83+i*7.24,17.61]],4.38,1.01,0x747d7d,true)
 }
 const bottom=s.stairs(83,17.83,14.73,4.38,23,.48,0);
 landingRail(s,83,17.83,14.48,4.38,bottom,23,.48);
 s.box(56.9,4.51,35.4,19,.71,4.22,0x993332);
 s.sign('西 安 电 子 科 技 大 学 图 书 馆',56.9,4.54,37.53,16.9,1.06);
 for(let j of [-1,1])s.post(56.9+j*8.72,2.17,36.41,.29,4.73,pale)
}
function landmark(b,i,walls,tops,f){
 const site=a=>new Site(b,i,walls,tops,f,a);
 if(b.valley){WirelessValley.model(site(0));return true}
 if(D.k==='xdu'){
  if(b.id===159349111){steelAtrium(site(xduAxis));return true}
  if(b.id===158043082){axisPassage(site(xduAxis));return true}
  if(b.id===1434525996){cyber(site(.481));return true}
  if(b.id===158043090){studentHouse(site(.507-PI/2));return true}
  if(b.id===158043094){xduLibrary(site(.47));return true}
  if(b.id===1434552854){
   b.y+=23.6-b.h;b.h=23.6;b.k='gym';b.n='远望谷体育馆 · 大金碗';b.l=2;b.s=5;
   b.method='Xidian / architectural height';b.sourceUrl='https://jjh.xidian.edu.cn/info/1108/1014.htm';bowl(site(.48));return true
  }
  if(b.id===1434552862){trainingHall(site(.481));return true}
  if(b.phase){hallsXDU(site(b.azimuth));return true}
  if(b.residence){xduHall(site(b.rotation));return true}
 }
 return specialBuildings(b,site)
}


