'use strict';
// SEU stadium group: the mapped outline also encloses its entry stairs,
// covered links and four detached training halls. Keep the intervening walks open.
function arena(s){
 const aluminium=0xc5ced3,grey=0x98a4ac,base=0xa5a4a1;
 const n=32;
 let ring=(r,N=96)=>s.ring(0,-1.3,r,N,.881);
 // The lower façade has two working entrances. Index the occupied annulus
 // without enclosing the floor or the upper landing in a solid prism.
 const shell=ring(43.2),inner=ring(42.85);
 for(let i=0;i<shell.length;i++){
  const j=(i+1)%shell.length,[x,z]=shell[i],[u,v]=shell[j];
  const door=Math.abs((z+v)*.5)<5.72;
  const top=door?6.53:9.54;
  const quad=[shell[i],shell[j],inner[j],inner[i]];
  recordPrism(s,quad,-2.32,top);
  s.walls[2].quad(s.v(x,-2.32,z),s.v(u,-2.32,v),s.v(u,top,v),s.v(x,top,z),0xebefe9,.235,.5,s.i)
 }
 s.belt(ring(43.2),ring(51.2),4.57,5.88,0xc3c2bc);
 s.belt(ring(51.2),ring(51.2),5.88,6.51,pearl);
 s.belt(ring(51.2),ring(43.2),6.51,6.51,0xe1ded8);
 const rim=ring(51.2);
 for(let i=0;i<rim.length;i++){
  const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length];
  if(Math.abs(z+v)<31)continue;
  const piece=(a,b,col)=>s.tops.quad(s.v(x,a,z),s.v(u,a,v),s.v(u,b,v),s.v(x,b,z),col,1,1,s.i);
  piece(6.51,7.28,0xaebcbf);piece(7.28,7.39,iron)
 }
 // Keep the two stairs clear.
 for(let j=0;j<n;j++){
  let angle=tau*j/n;
  for(let r of [42.9,48.4])if(Math.abs(-1.3+.881*r*Math.sin(angle))>5.4)s.post(r*Math.cos(angle),2.59,-1.3+.881*r*Math.sin(angle),.275,6.43,0xcdc7b8)
 }
 // Bowed, fluted metal cladding over a dark recessed window strip.
 const profile=[[43.35,9.16],[47,9.65],[49,11.02],[52.6,21.15],[52.3,22.7],[51.4,24.2],[49.4,25.8],[43,27.9]];
 const v=(r,h,a,wave=0)=>s.v((r+wave)*Math.cos(a),h,-1.3+.881*(r+wave)*Math.sin(a));
 for(let j=0;j<n;j++){
  let tint=j%3?aluminium:0xbcc7ce;
  for(let k=0;k<profile.length-1;k++){
   let [r,h]=profile[k],[R,H]=profile[k+1];
   let angles=[0,.065,.12,.34,.66,.88,.935,1],heights=[-.52,-.52,.04,.27,.27,.04,-.52,-.52];
   for(let f=0;f<angles.length-1;f++){
    let a=(j+angles[f])*tau/n,b=(j+angles[f+1])*tau/n,u=heights[f],w=heights[f+1];
    s.tops.quad(v(r,h,a,u),v(r,h,b,w),v(R,H,b,w),v(R,H,a,u),!f||f===6?0x607887:f===1||f===5?grey:f===3?tint:0xcfd7db,1,1,s.i)
   }
  }
  let a=tau*j/n;
  s.box(39*Math.cos(a),28.42,-1.3+34.4*Math.sin(a),1.62,.87,1.93,0xa1adb4,a);
  s.box(39*Math.cos(a),28.95,-1.3+34.4*Math.sin(a),1.4,.26,1.55,iron,a)
 }
 for(let i=0;i<profile.length-1;i++){
  let [r,h]=profile[i],[R,H]=profile[i+1];
  const outer=ring(Math.max(r,R)+.28,48),inner=ring(Math.min(r,R)-.48,48);
  for(let j=0;j<48;j++){const f=(j+1)%48;recordPrism(s,[inner[j],inner[f],outer[f],outer[j]],h,H)}
 }
 for(let [lo,hi,a,b,color] of [[43,30,27.9,28.55,0xd9dedf],[30,29.5,28.55,28.78,grey],[29.5,13,28.78,29.92,0xdce0e2],[13,12.3,29.92,30.1,grey],[12.3,6.45,30.1,30.46,0xe0e5e5]]){
  s.belt(ring(lo),ring(hi),a,b,color)
 }
 s.cap(ring(6.45),30.45,0x708e9e);
 recordPrism(s,ring(43,48),27.7,28.81);recordPrism(s,ring(29.6,48),28.7,30.56);
 for(let j=0;j<16;j++){
  const a=tau*j/16;
  s.box(3.15*Math.cos(a),30.5,-1.3+2.78*Math.sin(a),6.5,.06,.12,pearl,a)
 }
 // The main stair and back entrance run east to west, on the central axis.
 for(let side of [-1,1]){
  const t=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle-side*PI/2);
  t.box(0,2.85,49,28,7.39,13.8,0xb4b6b1);
  t.box(0,6.49,50,32,.16,13,0xd6d3cf);
  const low=t.stairs(0,56.6,31,6.53,38,.51,13.7);
  landingRail(t,0,56.6,10.3,6.53,low,38,.51);
  landingRail(t,0,56.6,30.9,6.53,low,38,.51);
  for(let i of [-1,1])for(let j=0;j<38;j++){
   const k=lerp(7.08,low+.64,j/38);
   t.box(i*16.45,(low+k-1)/2,56.6+j*.51,1.9,k-low+1,.53,0xc4c7c5)
  }
  t.box(0,10.214,44,28,.5,4.75,0xc7cdca);
  for(let j of [-1,1])t.box(8.71*j,8.296,43.24,7.51,3.43,.13,0x48616c);
  t.box(0,12.44,50.25,25,2.71,.62,0x405867);
  t.sign('九龙湖体育馆',0,12.46,50.68,21,2.8,'#fff9e5')
 }
 new ArenaHall(s);
 // Three single-storey sports halls and one double-height training block.
 for(let side of [-1,1])for(let row of [-1,1]){
  const twostorey=side<0&&row<0,high=twostorey?13.4:11.62;
  const ps=[[7.8,51],[44,48.4],[63,49],[94.7,53.2],[88.7,72],[3.66,72]];
  const local=ps.map(([x,z])=>[x*side,z*row]);
  s.mass(local,-2,high+2,twostorey?3:2,0xe7dfce,0xb0a69a,5);
  const inset=shrink(local,.934,48*side,60*row);
  s.cap(inset,high+.15,0xc0b1a0);
  s.box(47*side,high+.31,60.5*row,77,.31,18.5,0xc6bbaa);
  for(let j=-1;j<=1;j++)solarRoof(s,47*side,60.4*row+j*5.55,high+.72,72,4.6,41,4);
  for(let i=0;i<=9;i++){
   let x=side*(6.05+i*9.15);
   s.box(x,high*.49,72.23*row,.84,high+1.03,.96,0xb6aa98);
   if(i%3===1)s.box(x,high*.5,72.3*row,3.24,high,1.06,0x827c70)
  }
  s.box(46*side,high+.1,72*row,86,1,1.1,0xd3cbbc);
  s.box(49*side,.62,74*row,14,1.31,4.4,stone)
 }
 for(let side of [-1,1]){
  s.box(0,6.35,side*51,14,.78,29,0xbcb5a6);
  for(let i of [-1,1])for(let j of [42,48,54,60])s.post(i*6,2.86,side*j,.34,7.61,0xc1b9ad)
 }
}
function stadiumPaving(c){
 c.save();c.translate(564.6,12.4);c.rotate(-.064);
 c.fillStyle='#d5d2cb';c.fillRect(-100,-79,199,158);c.fillRect(93,-23,42,46);
 for(let a of [-1,1])for(let b of [-1,1]){
  poly(c,[[[a*62,b*26],[a*81,b*27],[a*81,b*43],[a*56,b*40]]],'#8aa05f');
  road(c,[[a*35,b*31],[a*46,b*44]],2,'#beb8a9')
 }
 for(let i=-95;i<=118;i+=6)road(c,[[i,-23],[i,23]],.58,'#a5a49c');
 for(let i of [-22,-10,10,22])road(c,[[-95,i],[118,i]],.62,'#aea89e');
 c.restore()
}
