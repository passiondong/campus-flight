'use strict';
// SEU stadium group: the mapped outline also encloses its entry stairs,
// covered links and four detached training halls. Keep the intervening walks open.
function arena(s){
 const grey=0x98a4ac;
 const n=32;
 let ring=(r,N=96)=>s.ring(0,-1.3,r,N,.881);
 // The lower façade has two working entrances. Index the occupied annulus
 // without enclosing the floor or the upper landing in a solid prism.
 const shell=ring(43.2),inner=ring(42.85);
 for(let i=0;i<shell.length;i++){
  const j=(i+1)%shell.length,[x,z]=shell[i],[u,v]=shell[j];
  const door=Math.abs((z+v)*.5)<5.72;
  const top=door?6.53:10.795;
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
 arenaScreen(s,ring);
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
  t.box(0,2.85,49,41.2,7.39,13.8,0xb4b6b1);
  t.box(0,6.49,50,42,.16,13,0xd6d3cf);
  const low=t.stairs(0,56.6,42.2,6.53,38,.51,13.7);
  landingRail(t,0,56.6,13.72,6.53,low,38,.51);
  landingRail(t,0,56.6,42.17,6.53,low,38,.51);
  for(let i of [-1,1])for(let j=0;j<38;j++){
   const k=lerp(7.08,low+.64,j/38);
   t.box(i*22.05,(low+k-1)/2,56.6+j*.51,1.9,k-low+1,.53,0xc4c7c5)
  }
  arenaDoors(s,t,low)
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
// The pale skin wraps around the shoulders of the arena. The slots are
// recessed glass. Anti-aliased flutes use the local panel coordinate so the
// finished envelope only adds a single batch at all viewing distances.
function arenaScreen(s,ring){
 const screen=new Batch(),n=24;
 const profile=[[43,10.558],[46.8,11.624],[47.528,12.12],[50.53,18.97],
  [52.01,23.07],[52.24,23.829],[52.11,24.469],[51.54,25.218],
  [50.32,26.025],[48.76,26.759],[46.324,27.581],[43,27.984]];
 const v=(r,h,a)=>s.v(r*Math.cos(a),h,-1.3+.881*r*Math.sin(a));
 const knots=[[0,-.684],[.061,-.684],[.077,-.39],[.084,.27],[.115,.334],
  [.361,.33],[.368,.201],[.379,.31],[.621,.31],[.632,.201],[.639,.33],[.885,.334],[.916,.27],[.923,-.39],[.939,-.684],[1,-.684]];
 for(let j=0;j<n;j++){
  for(let k=0;k<profile.length-1;k++){
   let [r,h]=profile[k],[R,H]=profile[k+1];
   for(let f=0;f<knots.length-1;f++){
    let [u,o]=knots[f],[w,b]=knots[f+1];
    let a=(j+u-.5)*tau/n,c=(j+w-.5)*tau/n;
    let slot=f<=1||f>=13;
    let tone=slot?0x597387:f===2||f===12?0x778791:k===0?0x929b9f:f===4||f===10?0xd6e0e9:0xe0e4e7;
    let p=v(r+o,h,a),q=v(r+b,h,c),z=v(R+b,H,c),t=v(R+o,H,a);
    // Winding and the associated UVs are held together on the turned lip.
    screen.tri(p,t,q,tone,[u,h,u,H,w,h],s.i);
    screen.tri(t,z,q,tone,[u,H,w,H,w,h],s.i)
   }
  }
  let a=tau*j/n;
  if(j%2)continue;
  s.box(39*Math.cos(a),28.42,-1.3+34.4*Math.sin(a),1.62,.87,1.93,0xa1adb4,a);
  s.box(39*Math.cos(a),28.95,-1.3+34.4*Math.sin(a),1.4,.26,1.55,0x52616a,a)
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.285,roughness:.473,envMapIntensity:.53});
 mat.customProgramCacheKey=()=>'stadium-flute-1';
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,{bowlNight:Venues.night,bowlSun:Venues.gold,bowlIce:snowAmount});
  sh.vertexShader='varying vec2 profileUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nprofileUV=uv;');
  sh.fragmentShader='varying vec2 profileUV;uniform float bowlNight,bowlSun,bowlIce;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float t=profileUV.x,y=profileUV.y;
   float arc=min(t,1.-t);
   float aa=max(.0001,fwidth(t));
   float alloy=smoothstep(.078-aa,.088+aa,arc);
   float pitch=t*42.;
   float flute=cos(6.283185*pitch);
   float fade=1.-smoothstep(.19,.67,fwidth(pitch));
   float bay=abs(arc-.367);
   float gap=1.-smoothstep(.001,.010+aa,bay);
   float lower=smoothstep(11.49,12.718,y);
   float cover=smoothstep(24.7,27.8,y);
   float stripe=(.793+fade*(.183*flute-.402*pow(max(0.,-flute),5.))-.33*gap);
   diffuseColor.rgb*=mix(1.,stripe,alloy);
   diffuseColor.rgb*=.73+.27*lower;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.842,.906,.974),bowlIce*cover);
  `).replace('#include <opaque_fragment>',`
   float amber=(bowlNight+.43*bowlSun)*alloy*lower;
   float pattern=.39+.61*smoothstep(.079,.242,arc);
   float zone=.42+.58*exp(-.031*(y-18.49)*(y-18.49));
   outgoingLight+=vec3(.913,.441,.181)*zone*amber*stripe*pattern*.731;
   outgoingLight+=vec3(.139,.172,.211)*(.6+.4*flute*fade)*(1.-alloy)*(.82-.711*bowlNight);
   outgoingLight+=vec3(.074,.118,.174)*(.46+.54*abs(flute)*fade)*alloy*(1.-bowlNight);
   #include <opaque_fragment>
  `)
 };
 const panel=screen.build(mat,false,true);
 panel.name='九龙湖体育馆 · 折板外屏';panel.userData.ids=screen.ids;targets.push(panel);
 for(let i=0;i<profile.length-1;i++){
  let [r,h]=profile[i],[R,H]=profile[i+1];
  const outer=ring(Math.max(r,R)+.33,48),inner=ring(Math.min(r,R)-.52,48);
  for(let j=0;j<48;j++){const f=(j+1)%48;recordPrism(s,[inner[j],inner[f],outer[f],outer[j]],h,H)}
 }
 // Tubular edge and expansion joint just above the atrium glazing.
 s.belt(ring(46.837),ring(46.893),11.423,11.63,0x727c81);
 s.belt(ring(46.93),ring(47.439),11.651,11.89,0xc3c6c5)
}
function arenaDoors(s,t,low){
 const light=0xe4e4db,stone=0xc5c6c0,glass=0x405965,white=0xeae9e2;
 // Middle leaves open on approach. Dark lateral vestibules are part of
 // the outer envelope. The concourse and the two exit routes remain clear.
 for(let i of [-1,1]){
  for(let u of [5.38,15.66]){
   const x=u*i;
   t.box(x,8.998,43.664,2.584,4.928,1.281,stone);
   for(let j=-4;j<=4;j++)t.box(x+j*.281,9.019,44.328,.164,4.937,.087,j%2?0xa3a9a4:0xd0d0c9)
  }
  const x=i*10.491;
  t.box(x,8.935,43.308,7.76,4.768,.265,glass);
  for(let j=-1;j<=1;j++)t.box(x+j*1.719,9.033,43.494,.088,4.863,.231,0x7a898e);
  for(let j of [-1,1]){
   t.box(x+j*3.074,7.963,43.729,.144,2.859,.207,white);
   t.box(x+j*3.472,7.863,43.708,.572,2.688,.175,glass)
  }
  for(let j=-2;j<=2;j++){
   t.box(x+j*1.052,7.946,43.77,.097,2.717,.154,light);
   if(j%2)t.box(x+j*1.066,7.651,43.899,.121,.777,.131,0xddc698)
  }
  for(let y of [6.64,7.719,9.233,10.461])t.box(x,y,43.578,7.693,.102,.144,0x9ea6a5);
  // Narrow linear planting divides the flights as in the entrance photograph.
  for(let j=0;j<38;j++){
   let y=lerp(6.53,low,j/38),z=56.6+j*.51;
   t.box(10.444*i,y+.136,z,2.364,.228,.538,0x63793a);
   for(let a of [-1,1])t.box(10.444*i+a*1.132,y+.193,z,.191,.475,.53,stone);
   if(!(j%2))SlopeGarden.tuft(t,10.444*i,y+.252,z,2.098,.396,j%8?0:1)
  }
  for(let x of [9.297,11.582]){
   brace(t,[x*i,7.405,56.35],[x*i,low+1.082,75.54],.057,0x606869)
  }
 }
 for(let i of [-1,0,1]){
  let x=i*10.491;
  t.box(x,9.398,44.119,6.346,.204,1.291,white);
  t.box(x,9.294,44.58,5.993,.066,.147,0xf2d895);
  for(let j of [-1,1])t.box(x+j*3.176,7.945,44.515,.131,2.831,.132,0xe2dfd3)
 }
 t.box(0,10.682,43.213,7.769,1.435,.181,glass);
 t.box(0,10.79,43.315,7.804,.094,.185,0x9caba7);
 for(let j=-4;j<=4;j++)t.box(j*3.802,11.382,45.071,.161,.167,3.363,0x717a78);
 t.box(0,11.491,44.791,32.827,.147,4.052,0xb5b6ad);
 t.box(0,11.529,46.882,32.94,.296,.438,light)
}
// Faceted maroon light posts and stacked shades flanking the approach.
function arenaForecourt(k){
 const s=k.site(564.6,12.4,-.064),red=0x632927,iron=0x4b4f4f;
 for(let dir of [-1,1]){
  let t=k.siteAt(s,0,0,-dir*PI/2);
  t.base=Venues.arena.site.base;
  for(let i of [-1,0,1]){
   const x=i*10.491;
   k.strip(t,x,9.313,44.795,6.301,.071,0xffe5b3);
   for(let j of [-1,1])k.strip(t,x+j*3.177,7.934,44.586,.053,2.767,0xffe4bd)
  }
  for(let side of [-1,1])for(let u of [81.33,89.11,97.467,105.348,113.216]){
   if(dir<0&&u>99)continue;
   let v=side*15.906,b=k.siteAt(t,v,u);
   b.post(0,.154,0,.271,.33,iron);
   b.box(0,2.18,0,.383,4.26,.385,red);
   lamps.push(b.x,b.base+4.996,b.z);
   for(let j=0;j<4;j++){
    const c=k.siteAt(b,0,0,j*PI/2);
    k.strip(c,0,2.71,.201,.203,2.22,0xffd38c);
    c.box(.132,2.71,.197,.041,2.227,.017,0xab7f49);
    c.box(-.132,2.71,.197,.041,2.227,.017,0xab7f49);
    c.box(0,3.885,.198,.126,.13,.026,0xb98b57);
    c.box(0,1.543,.198,.131,.121,.026,0xb98b57);
    c.box(.099,4.891,.115,.038,1.315,.042,iron)
   }
   b.post(0,4.79,0,.142,.968,0xefe4c4);
   for(let j=0;j<10;j++){
    let w=.392+.166*Math.max(0,j-4);
    b.box(0,4.329+j*.122,0,w,.038,w,iron)
   }
   k.shadow.add(b,0,0,.57,.57,.98,.6)
  }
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
