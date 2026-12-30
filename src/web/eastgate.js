'use strict';
// The central inscription is independent of these two mapped side wings.
// Short square stone fins step down towards the full-height glazed booths.
function eastPavilion(s){
 const dir=s.b.id===300162243?1:-1;
 // The coarse ground grid rises about one metre from one lodge to
 // the other. The photo shows a shared lintel line across the lanes.
 s.base=height(880.03,-9.76)+.076;
 s.b.y=s.base+s.b.h;
 const gray=0xb4b7b9,tile=0xb4bbc2,seam=0x8e9599;
 const front=(x,z,w,d,h,col)=>{
  s.box(dir*x,h*.5-.56,z,w,h+1.12,d,col);
  s.box(dir*x,-.353,z,w+.084,1.062,d+.143,0x939593);
  for(const v of [-1,1])for(let j=0;j<5;j++){
   const width=w/3,mid=h*(j+.5)/5;
   for(let r=-1;r<=1;r++){
    const c=[0xb7bcc2,0xc7cace,0xcfd1cf,0xbac0c6,0xc4ccd1][(r+1+j*3+Math.round(Math.abs(x)))%5];
    s.box(dir*(x+r*width),mid,z+v*(d/2+.047),width-.021,h/5-.019,.062,c)
   }
  }
  for(const sign of [-1,1]){
   const v=z+sign*(d*.5+.011);
   for(let i=1;i*1.1<h-.2;i++)s.box(dir*x,i*1.1,v,w+.008,.025,.029,seam);
   for(const q of [-1,1])s.box(dir*(x+w*.301*q),h*.52,v,.017,h*.96,.027,seam);
   for(let j=1;j<=2;j++)for(let q of [-1,1])s.box(dir*(x+q*.306*w),j*2.188,v+sign*.079,.122,.049,.034,0x373b41)
  }
  for(const sign of [-1,1])for(let i=1;i*1.1<h-.17;i++)s.box(dir*(x+sign*w*.5),1.1*i,z,.031,.023,d+.011,seam)
 };
 s.box(dir*.23,2.054,-.21,13.99,6.149,7.96,0x343a40);
 for(let i=0;i<4;i++)front(-5.55+3.44*i,i%2?.073:-.051,2.336,9.11+i*.181,5.41+i*.078,i%2?gray:tile);
 // The booth projects slightly inwards. Its thin lower glass lights
 // return into the pedestrian entrance. The light spandrel is confined
 // to the band directly below the darker top window.
 const outline=[[-6.667,4.273],[-8.493,4.273],[-9.38,3.572],
  [-9.38,-3.081],[-8.732,-3.833],[-6.667,-3.833]].map(([x,z])=>[dir*x,z]);
 const pane=(lo,hi,col)=>{
  for(let i=0;i<outline.length-1;i++){
   const [x,z]=outline[i],[a,b]=outline[i+1];
   const n=Math.ceil(Math.hypot(a-x,b-z)/1.243);
   for(let j=0;j<n;j++){
    const t=j/n,U=lerp(x,a,t),V=lerp(z,b,t);
    const u=lerp(x,a,(j+1)/n),v=lerp(z,b,(j+1)/n);
    s.tops.quad(s.v(U,lo,V),s.v(u,lo,v),s.v(u,hi,v),s.v(U,hi,V),col);
    if(lo===.573||lo===1.38||lo===3.795){
     const w=Math.hypot(u-U,v-V),t=setAxis(s,(U+u)*.5,(V+v)*.5,Math.atan2(v-V,u-U));
     WirelessValley.pane(t,0,-dir*.028,w-.026,lo+.021,hi-.02,.61,.471,0xe1e9ef);
     if(lo===1.38)t.box(0,1.857,-dir*.064,w-.016,.024,.041,0x708082);
     if(lo===3.795)t.f.box(...t.v(0,4.279,-dir*.07),w-.044,.096,.052,0xa3b5bc,-t.angle);
     if(lo===.573)t.f.box(...t.v(0,.769,-dir*.067),w-.033,.381,.041,0x4b5759,-t.angle)
    }
    s.box(U,(lo+hi)/2,V,.092,hi-lo,.092,0x252e37)
   }
  }
 };
 s.mass(outline,-1.077,1.386,0,0x666865,0x515452);
 s.cap(outline,4.793,0x353941);
 for(let j=1;j<outline.length;j++){
  const a=s.pt(...outline[j-1]),b=s.pt(...outline[j]);
  s.f.bar(a,b,s.base+4.811,.167,.142,0x535961);
  s.f.bar(a,b,s.base+.318,.139,.114,0x787776)
 }
 if(recording)addShape(outline.map(t=>s.pt(...t)),s.base+.298,s.base+4.793);
 const end=outline.at(-1),start=outline[0];
 s.tops.quad(s.v(end[0],.301,end[1]),s.v(start[0],.301,start[1]),s.v(start[0],4.79,start[1]),s.v(end[0],4.79,end[1]),0x384551);
 for(const [y,h,c]of [[.31,.573,0x4a5054],[.573,1.019,0x52636a],[1.019,1.38,0x353e48],
   [1.38,2.125,0x4b6069],[2.125,2.599,0x343c47],[2.599,3.234,0xe4e2df],[3.234,3.795,0x384354],
   [3.795,4.353,0x5b6871],[4.353,4.799,0x3d444e]]){
  pane(y,h,c);
  for(let j=0;j<outline.length-1;j++)s.f.bar(s.pt(...outline[j]),s.pt(...outline[j+1]),s.base+h,.074,.046,0x28303a)
 }
 // A continuous sill wraps the chamfer. The dark ribbon above
 // the pale course is shallower than the window at eye level.
 for(let j=1;j<outline.length;j++){
  const a=outline[j-1],b=outline[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
  const t=setAxis(s,(a[0]+b[0])*.5,(a[1]+b[1])*.5,Math.atan2(b[1]-a[1],b[0]-a[0]));
  t.box(0,.343,-dir*.092,d+.036,.173,.185,0x6e7071);
  t.box(0,1.377,-dir*.057,d+.036,.057,.137,0x6f777a);
  t.box(0,4.729,-dir*.063,d+.063,.058,.138,0x626a73);
  const n=Math.max(1,Math.round(d/.854));
  for(let i=1;i<n;i++)t.box(d*(i/n-.5),2.909,-dir*.049,.014,.578,.019,0xa1a29e)
 }
 const e=-dir;
 // Recessed glass door in the bay between the fins, with a pull and
 // a metal kick plate. Keep this closed like the other guard rooms.
 for(const side of [-1,1]){
  const z=side*4.048-.21;
  s.box(3.811*e,1.376,z,.968,2.71,.106,0x334953);
  s.box(3.794*e,.287,z+side*.058,1.007,.322,.081,0x5d676b);
  s.box(3.438*e,1.192,z+side*.117,.046,.744,.047,0xc0bbac);
  s.box(3.794*e,2.817,z+side*.083,1.214,.165,.773,0x818589)
 }
 s.box(dir*7.94,2.167,0,1.72,6.401,9.33,tile)
}

function eastIsland(c){
 c.save();c.translate(731,1.65);
 const ring=(r,col)=>{
  c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=col;c.fill()
 };
 ring(33.1,'#cec5b4');ring(28.1,'#98928c');ring(17.2,'#dfd9cc');ring(15.46,'#759145');c.rotate(PI*.25-.073);
 for(let j=0;j<4;j++){
  c.rotate(PI/2);c.fillStyle='#d4cbba';c.fillRect(-1.46,0,2.92,17.28)
 }
 ring(8.48,'#c4b499');ring(7.11,'#9e8e77');ring(5.39,'#636f3f');
 c.restore();
 c.save();c.translate(880,-9.67);c.rotate(-.05);
 c.fillStyle='#c6bda8';c.fillRect(-15,-31,29,64);c.fillStyle='#9e988e';c.fillRect(-19,-11,37,22);c.restore()
}
function eastCircle(f){EastGarden.build(f)}
