'use strict';
// University Hall. The shared datum is the upper road elevation. Both wings
// follow their mapped outer edges and the inner drop-off loop at the foot of the hill.
function universityHall(s,east){
 s.x=239;s.z=101;s.base=19.35;
 const white=0xeeece6,soffit=0xc6c3ba,slate=0x475661,metal=0x9da6a7,teal=0x87bdc0;
 const local=(x,z,a)=>{let w=setAxis(s,x,z,a);w.base=s.base;return w};
 function plate(p,bot,top,storeys){
  const edge=edgeOffset(p,.09),lam=edgeOffset(p,.23);
  facadeLoop(s,p,bot,top,storeys,0xa4c2c4,2,1.81);
  recordPrism(s,p,bot,top);
  s.cap(p,bot-.01,soffit);s.cap(lam,top,0xbdbdb5);
  for(let j=0;j<storeys;j++){
   const a=lerp(bot,top,j/storeys),b=lerp(bot,top,(j+1)/storeys);
   s.belt(edge,edge,a,a+.92,white);s.belt(edge,edge,b-.87,b,white);
   s.belt(edge,lam,a+.89,a+.89,metal);s.belt(lam,lam,a+.89,a+1,metal);
   s.belt(lam,lam,b-.05,b,0x9b9d97)
  }
  for(let j=0;j<p.length;j++){
   const [x,z]=p[j],[a,b]=p[(j+1)%p.length],n=Math.max(1,Math.round(Math.hypot(x-a,z-b)/8.23));
   for(let k=0;k<n;k++)s.box(lerp(x,a,k/n),(bot+top)/2,lerp(z,b,k/n),k?.83:1.26,top-bot,.57,white,Math.atan2(b-z,a-x))
  }
  s.belt(lam,lam,top,top+.32,white);
  s.belt(lam,edgeOffset(p,-.1),top+.32,top+.32,white)
 }
 function garden(x,z,w,d,y){
  deckSlab(s,x,z,w,d,y,.63,soffit);
  balustrade(s,rectangle(x,z,w-.35,d-.35),y,1,slate);
  planter(s,x,y,z-d*.5+1.24,w-1.1,1.86,.51,white,0x5a8b42,25);
  if(d>3.8)for(let i of [-1,1])planted.push([...s.pt(x+i*w*.28,z-.5*d+1.2),38,1,s.base+y+.68]);
  curtainPlants(s,[[x-w*.45,z-d*.5+.06],[x+w*.45,z-d*.5+.06]],y+.56,3.41,1.63);
 }
 if(!east){
  const main=[[-37.5,-37.2],[-.52,-37.2],[-.52,12.46],[-30.4,6.3]];
  plate(main,-.62,20.5,5);
  const low=[[-32.1,-34.32],[-1.23,-34.32],[-1.23,12.34],[-30.8,6.2]];
  s.mass(low,-11,10.34,2,0x96b8b7,slate,2);
  const wall=local(-1.13,-23.7,-PI/2);
  deckSlab(s,-.97,-23.7,3.02,17.8,-5.68,2.53,stone);
  const stair=local(-.97,-32.6,PI);stair.stairs(0,.14,2.89,-5.68,11,.28,2);
  lobby(wall,0,.04,-5.68,6,3,metal,glass,4.13);
  wall.sign('TAN CHIN TUAN WING',0,-1.37,.37,9,.84,'#f8eee0');
  const sweep=[[-42.2,-16],[-31.52,-15.8],[-29.54,6.3],[-.47,12.48],[-.47,32.1],[-51.3,20.4]];
  plate(sweep,5.11,20.5,4);
  for(let [x,z] of [[-36.51,-35.6],[-41.04,-14],[-44,1],[-48,19.3],[-33,8.2],[-26,23.81],[-12,27.74],[-4,29.1],[-4,13.6]]){
   s.post(x,-2,z,.67,14.3,white)
  }
  garden(-13.41,-38.31,18.2,1.96,7.99);
  s.block(-30,-4,8.06,15,20.53,2.79,0,metal,0x99a1a5);
  for(let j=0;j<4;j++)roofUnit(s,-30,-10+j*4.05,23.37);
  for(let j=0;j<2;j++)roofUnit(s,-34+j*6,13.6,20.58);
  curtainPlants(s,[[-38.13,-35.22],[-41.02,-16.3]],20.62,4,7.2);
  return
 }
 const side=[[22.06,-32.3],[52.15,-31.37],[50.36,44.2],[-.43,32.2],[-.43,12.55],[22.06,17.9]];
 plate(side,5.13,20.5,4);
 const low=[[22.7,-30.3],[50.68,-29.58],[49.04,39.5],[38.91,37.4],[38.43,25.33],[22.7,18]];
 s.mass(low,-12,17.06,4,0x94baba,slate,2);
 s.block(10.69,3.88,22.23,22.74,-8.2,8.91,1,0x90aeb1,stone,2);
 for(let [x,z] of [[23.3,-31.48],[51.07,-30.2],[37.58,41.13],[16.19,36.37],[3.29,31.69],[5.52,16.68],[21.45,20.83]])s.post(x,-2,z,.66,14.3,white);
 const foyer=local(23,-23,PI/2);
 deckSlab(s,23.5,-23.1,5.43,14.72,-5.66,2.99,stone);
 foyer.stairs(.5,2.32,10.53,-5.66,7,.29,1.82);
 lobby(foyer,0,.52,-5.66,6.26,3,metal,glass,4.13);
 foyer.sign('LEE KONG CHIAN WING',0,-1.38,.84,9.12,.83);
 const front=local(34.16,-30.24,PI);
 front.sign('NUS',0,-3.53,.09,5.32,1.46);
 const apron=local(35.45,-30.56,PI);
 deckSlab(s,36.08,-30,22,5.74,-7.11,3.44,soffit);
 apron.stairs(0,2.49,16.1,-7.11,12,.32,2.01);
 lobby(apron,0,0,-7.11,7.13,3,metal,glass,4.54);
 for(let x of [24.16,50.42])for(let i=0;i<3;i++)s.post(x,-4.11,-31.6+9*i,.49,7.05,white);
 // The sloping central planting island leaves the two traffic lanes free.
 const pool=g=>easedCorners(rectangle(10.59,-24.5,8.12+g,17.35+g),3.36,6);
 const terrace=pool(0);
 function slope([x,z],lift=0){return s.v(x,height(...s.pt(x,z))-s.base+lift,z)}
 for(let j=0;j<terrace.length;j++){
  let a=terrace[j],b=terrace[(j+1)%terrace.length];
  s.tops.quad(slope(a,-.09),slope(b,-.09),slope(b,.42),slope(a,.42),0xe5d6ba,1,1,s.i);
  s.tops.tri(slope(a,.42),slope(b,.42),slope([10.59,-24.5],.53),0x789349,undefined,s.i)
 }
 for(let row of [8.2,13.1]){
  for(let z of [-28.42,-24.1,-19.62]){
   let [x,u]=s.pt(row,z);planted.push([x,u,21,1,height(x,u)+.41])
  }
 }
 for(let j=0;j<3;j++){
  let prior;
  for(let k=0;k<=26;k++){
   const a=PI*k/26,pt=[10.57+2.83*Math.cos(a),-6.84+Math.sin(a)*(2.1+.51*j),-28.89+j*.63+Math.cos(a)*(.71*j-.71)];
   if(k)brace(s,prior,pt,.13,0xe7c68a);prior=pt
  }
 }
 // First bridge across the vehicle court. The soffit, glazed side panels
 // and narrow ribs remain separate from the much deeper upper connection.
 deckSlab(s,10.8,-11.954,23.1,6.3,-.41,.51,slate);
 s.box(10.81,3.84,-11.954,23.14,.31,6.37,metal);
 const screen=new Batch();
 for(let side of [-1,1]){
  let z=-11.954+side*3.15;
  screen.quad(s.v(-.4,-.41,z),s.v(22.06,-.41,z),s.v(22.06,3.7,z),s.v(-.4,3.7,z),teal);
  for(let j=0;j<=12;j++)s.box(-.47+1.88*j,1.66,z,.096,4.3,.119,slate);
  for(let y of [-.34,.74,3.64])s.box(10.8,y,z,22.89,.084,.17,slate);
  recordPrism(s,rectangle(10.81,z,22.9,.1),-.41,3.75)
 }
 const panes=screen.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.49,depthWrite:false}),false,false);
 panes.name='UHall • glass link';
 for(let x of [.62,5.65,10.67,15.69,20.71])s.box(x,-.94,-11.954,.36,.26,6.45,metal);
 // The lettering is mounted on the upper stone span. The enclosed lower
 // walkway is recessed into the entry court, behind the flagpoles.
 const frontGate=local(10.8,-31.994,PI);
 plate(rectangle(10.8,-24.73,22.54,13.36),12.49,20.51,2);
 hallEntrance(s,frontGate);
 garden(12.57,-16.1,18.2,2.551,12.61);
 garden(10.64,12.35,19.9,6.24,4.71);
 // A pitched skylight over the lower court. Alternating gridded roof lights.
 for(let side of [-1,1]){
  const pane=new Batch(),u=10.78,v=10.78+11.56*side;
  pane.quad(s.v(u,12.24,-7.89),s.v(u,12.24,11),s.v(v,10.36,11),s.v(v,10.36,-7.89),0x78c1cb);
  pane.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.55,depthWrite:false}),false,false);
  for(let i=0;i<9;i++){
   const z=-7.89+18.89*i/8;
   brace(s,[u,12.24,z],[v,10.36,z],.11,white)
  }
  for(let i=0;i<=4;i++)s.box(lerp(u,v,i/4),lerp(12.24,10.36,i/4),1.55,.13,.1,18.97,white);
  for(let i=0;i<8;i++){
   let a=lerp(u,v,(i+.5)/8);
   recordPrism(s,rectangle(a,1.55,1.48,18.92),12.24-1.88*(i+1)/8-.11,12.24-1.88*i/8+.11)
  }
 }
 s.block(41.39,3.91,11.13,35.6,20.55,2.39,0,metal,0x878d8d);
 for(let j=0;j<6;j++)roofUnit(s,41.42,-8.76+j*5.05,23.02);
 for(let j=0;j<3;j++)roofUnit(s,28.9+j*5.2,31,20.57);
 // Raised round tower identified by CRISP. Its position over the higher
 // linking block is approximate, based on the relative heights in OB 2023.
 const u=-10.604,v=-27.014;
 s.mass(s.ring(u,v,9.09,48),20.5,1.13,0,soffit,slate);
 s.mass(s.ring(u,v,8.61,48),21.61,6.488,0,0x486a77,metal);
 for(let i=0;i<40;i++){
  const a=tau*i/40;
  s.box(u+8.61*Math.cos(a),24.663,v+8.61*Math.sin(a),.276,6.495,.15,white,a)
 }
 for(let [y,r,t] of [[20.8,9.45,.46],[22.06,9.04,.56],[26.661,10.17,1.464]]){
  s.band(u,v,8.48,r,y,y,slate,48);s.band(u,v,r,r,y,y+t,white,48);
  s.band(u,v,r,8.5,y+t,y+t,metal,48)
 }
 s.band(u,v,8.5,5.21,28.119,28.552,0xb6bcb9,48);
 s.mass(s.ring(u,v,5.24,40),28.078,.653,0,soffit,0xd8d6cd);
 s.mass(s.ring(u,v,2.75,36),28.731,.27,0,slate,0x729ca6);
}

// North approach. The front elevation is modelled in the same coordinates
// as the two separate UHall wing footprints, with the road between them.
function hallEntrance(s,g){
 const stone=0xf0efed,white=0xf0eee5,frame=0x647c82,obsidian=0x24303a,
  glass=0x93bec0,edge=0xabaeaa;
 const wing=(x,z,a=PI)=>{const t=setAxis(s,x,z,a);t.base=s.base;return t};
 const face=wing(35.928,-32.629),west=wing(-18.887,-37.648);
 function clerestory(t,W,levels,h,first){
  for(let i=0;i<levels;i++){
   const y=first+i*h;
   t.box(0,y+.708,.01,W,1.539,.692,stone);
   t.box(0,y+h-.48,.011,W,1.086,.671,stone);
   t.box(0,y+1.46,.286,W,.137,.36,edge);
   t.box(0,y+h-1.026,.277,W,.109,.24,frame);
   // Pale celadon strip glass with dark mullion returns.
   const n=Math.max(2,Math.round(W/1.679));
   for(let j=0;j<=n;j++){
    const X=W*(j/n-.5);
    t.box(X,y+.5*h+.132,.211,j%4===0?.466:.071,h-2.469,.392,j%4===0?stone:frame)
   }
   for(let j=0;j<n;j++){
    const X=W*((j+.5)/n-.5);
    const col=(j+i*7)%6===2?0xafc3be:0x91b9bc;
    const a=X-W/n*.5+.023,b=X+W/n*.5-.023,y0=y+1.46,y1=y+h-1.016;
    t.walls[2].quad(t.v(a,y0,.198),t.v(b,y0,.198),t.v(b,y1,.198),t.v(a,y1,.198),col,.25,.25,t.i);
    t.box(X,y+h*.429,.207,W/n-.163,.046,.089,frame)
   }
  }
 }
 clerestory(west,36.817,5,4.183,-.529);
 clerestory(face,29.166,4,3.852,5.085);
 g.box(0,13.653,.121,23.93,2.921,1.293,stone);
 g.box(0,12.199,.284,24.11,.167,1.281,0xa9a99e);
 g.box(0,16.571,.027,23.82,2.086,.765,stone);
 g.box(0,19.671,.065,23.861,1.899,.652,stone);
 g.box(0,18.219,.079,23.77,1.347,.134,glass);
 for(let i=-7;i<=7;i++)g.box(i*1.558,18.151,.255,i%3?.081:.3,1.645,.407,i%3?frame:stone);
 // Separate letters with a small recessed shadow on the backing slab.
 const name='UNIVERSITY  HALL',letters=canvas(1536,133);
 letters.font='bold 87px Arial';letters.textAlign='center';letters.textBaseline='middle';
 letters.fillStyle='#2a2c2f';letters.shadowColor='#443f3269';letters.shadowBlur=3;letters.shadowOffsetX=3;letters.shadowOffsetY=5;
 for(let i=0;i<name.length;i++)letters.fillText(name[i],(i+.5)*96,69,92);
 const label=mesh(new T.PlaneGeometry(16.154,1.535),new T.MeshBasicMaterial({map:texture(letters),transparent:true,depthWrite:false}),false,false);
 label.position.set(...g.v(0,13.654,.831));label.rotation.y=-g.angle;
 label.name='University Hall · sign';
 // Baffles give the deep entry shadow a readable, finely lined underside.
 g.box(0,12.292,-6.251,22.607,.34,13.176,obsidian);
 for(let x=-36;x<=36;x++)g.box(x*.305,12.106,-6.221,.062,.114,13.336,0x606363);
 for(let i=0;i<5;i++)g.box(0,11.976,-.719-i*2.793,22.49,.114,.104,0x505151);
 // Light frame and inclined glazed penthouse above the main arch.
 g.box(.212,20.764,-3.861,25.936,.363,4.911,edge);
 for(let j=-9;j<=9;j++){
  const x=j*1.374;
  brace(g,[x,20.882,-1.512],[x,23.459,-3.19],.081,0x657778);
  g.box(x,22.066,-3.247,.122,2.788,.111,frame)
 }
 g.box(0,23.37,-3.213,25.324,.171,.178,white);
 g.box(0,21.64,-3.727,25.13,1.738,.151,glass);
 face.box(-.37,21.37,.002,26.973,5.413,.791,stone);
 face.box(-.372,24.13,0,27.236,.154,.864,edge);
 face.box(-.38,22.083,-5.967,26.9,3.4,11.18,stone);
 for(let x of [-11.569]){
  face.box(x,21.73,.434,2.05,3.394,.347,glass);
  face.box(x,21.921,.635,2.017,.067,.077,frame)
 }
 hallName(face);
 // Vertical glazed returns at the corners of the two wings.
 for(let [t,x] of [[west,-15.86],[face,12.57]]){
  t.box(x,.941,.648,4.078,11.964,.684,glass);
  for(let i of [-1,0,1])t.box(x+i*1.923,.916,1.04,.114,11.98,.189,frame);
  for(let j=-1;j<=1;j++)t.box(x,1.452+j*3.727,1.04,4.146,.116,.121,frame)
 }
 for(let i=-1;i<=1;i++){
  const x=10.769+i*2.492,z=-31.891;
  const h=height(...s.pt(x,z))-s.base;
  const top=h+15.015-Math.abs(i)*.743;
  s.post(x,(top+h)/2,z,.073,top-h+.158,0xafb5b3);
  s.post(x,h+.459,z,.219,1.31,0xb9bdba);
  s.post(x,top+.078,z,.113,.187,0xdbc793);
  universityStandard(s,x,top-.22,z,i)
 }
 for(let j=0;j<35;j++)brace(s,[-10.604+8.727*Math.cos(j*tau/35),21.339,-27.014+8.727*Math.sin(j*tau/35)],[-10.604+10.301*Math.cos(j*tau/35),26.739,-27.014+10.301*Math.sin(j*tau/35)],.067,0xdee3e0);
 hallAccents(s,face,west,g)
}

function universityStandard(s,x,y,z,i){
 const c=canvas(384,256);
 if(i===0){
  c.fillStyle='#fff';c.fillRect(0,0,384,256);c.fillStyle='#dc283b';c.fillRect(0,0,384,128);
  const disk=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
  disk(73,64,48,'#fff');disk(92,64,48,'#dc283b');
  for(let j=0;j<5;j++){
   const a=tau*j/5-PI/2;
   c.fillStyle='#fff';c.beginPath();
   for(let n=0;n<10;n++){
    const h=tau*n/10-PI/2,r=n%2?4.375:10.926;
    c.lineTo(94+29*Math.cos(a)+r*Math.cos(h),64+29*Math.sin(a)+r*Math.sin(h))
   }
   c.closePath();c.fill()
  }
 }else{
  c.fillStyle=i<0?'#143270':'#dc7529';c.fillRect(0,0,384,256);
  c.fillStyle=i>0?'#103879':'#e78831';c.beginPath();
  c.moveTo(0,34);c.lineTo(384,214);c.lineTo(384,256);c.lineTo(0,210);c.closePath();c.fill();
  c.font='bold 79px Arial';c.fillStyle='white';c.fillText('NUS',92,149)
 }
 const geo=new T.PlaneGeometry(2.128,1.411,23,9),pos=geo.attributes.position,uv=geo.attributes.uv;
 const cloth=mesh(geo,new T.MeshLambertMaterial({map:texture(c),side:T.DoubleSide}),false,false);
 cloth.position.set(...s.v(x,y,z));cloth.rotation.y=PI-s.angle-.619;
 const wave=t=>{
  for(let j=0;j<pos.count;j++){
   const a=uv.getX(j),b=uv.getY(j),f=Math.sin(6.15*a+b*.951-2.876*t+.63*i);
   pos.setXYZ(j,.057+a*(1.887-.078*f),1.396*(b-1)-.316*a*a+.076*a*f,
    a*(.268*f+.084*Math.cos(t*3.176-a*11.1+b*.27)))
  }
  pos.needsUpdate=true;geo.computeVertexNormals()
 };
 wave(0);let last=-1;
 cloth.onBeforeRender=()=>{if(phase.value-last>.038){last=phase.value;wave(last)}};
 cloth.name='University Hall · flags'
}

function hallGarden(k){
 const s=k.site(239,101,.32),a=k.siteAt(s,32.421,-45.168,PI);
 a.box(0,.551,0,9.886,1.002,.643,0xe4e2da);
 a.box(0,1.085,0,9.986,.092,.697,0xf4f0df);
 a.sign('U N I V E R S I T Y   H A L L',0,.853,.336,7.691,.244,'#343841');
 a.sign('L E E   K O N G   C H I A N   W I N G',0,.493,.338,9.063,.565,'#333640');
 for(let i of [-1,1]){
  k.garden.bed(a,7.98*i,-.314,5.744,3.257,1.287,'hedge',0x507538,.144);
  k.garden.bed(a,8.39*i,-1.911,5.28,3.147,1.921,'palm',0x5e8736,.16);
  k.garden.bed(s,10.636+i*2.019,-30.31,3.429,3.847,.793,'sedge',0x6f8c49,.427);
  k.garden.bed(s,-11.791+i*5.346,-40.202,9.145,2.221,1.213,'hedge',0x699340,.135)
 }
 k.garden.bed(a,0,-1.057,9.922,1.28,.805,'fern',0x5e9044,.06);
 for(let x of [29.5,39.1,45.6,-30.1])k.lamp(s,x,-44.3,3.68)
}

// A raking light catches the raised characters and jambs. Draw the small
// shield from simple paths so the game needs no off-site marks or fonts.
function hallName(s){
 const c=canvas(896,264),navy='#14284b',gold='#e58031',ink='#1a222a';
 function mark(x,y){
  c.save();c.translate(x,y);
  const shield=new Path2D('M6 8 Q96 25 180 8 L178 115 Q176 188 95 235 Q13 191 9 114 Z');
  c.lineWidth=12;c.fillStyle='#ebe5d8';c.fill(shield);c.strokeStyle=navy;c.stroke(shield);c.clip(shield);
  c.fillStyle=navy;c.fillRect(0,0,193,83);c.fillStyle=gold;
  const disc=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
  for(let x of [37,150]){
   disc(x,51,20);c.fillStyle='#f1dfca';disc(x,51,12);c.fillStyle=gold;disc(x,51,6)
  }
  c.fillStyle='#f7eddd';
  c.fill(new Path2D('M65 31 L91 39 L119 31 L119 63 L91 68 L65 63 Z'));
  c.fillStyle=navy;c.fillRect(90,39,4,32);
  c.fillStyle=gold;c.fill(new Path2D('M-5 94 L85 123 L188 93 L192 130 L85 161 L-5 130 Z'));
  c.strokeStyle=navy;c.lineWidth=7;
  c.stroke(new Path2D('M-5 92 L85 121 L188 91 M-5 130 L85 159 L188 128'));
  c.lineCap='round';c.lineWidth=11;
  c.stroke(new Path2D('M88 109 L62 142 L44 135 M72 115 L53 113 M94 112 Q83 143 121 149 L135 174 L125 185 M103 152 Q84 149 82 189 M117 147 C175 140 94 117 139 111'));
  c.fillStyle=navy;disc(82,104,15);disc(71,105,9);
  c.restore()
 }
 c.shadowColor='#0d111d99';c.shadowBlur=5;c.shadowOffsetY=6;c.shadowOffsetX=4;
 mark(11,8);
 c.fillStyle=navy;c.textBaseline='alphabetic';c.textAlign='left';
 c.font='bold 164px Arial';c.fillText('NUS',216,139,412);
 c.fillStyle=ink;c.font='bold 32px Arial';c.fillText('National University',226,184,396);c.fillText('of Singapore',226,219,348);
 let o=mesh(new T.PlaneGeometry(10.29,3.046),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),false,false);
 o.position.set(...s.v(-2.722,21.577,.538));o.rotation.y=-s.angle;o.name='NUS · facade emblem'
}
function hallAccents(s,face,west,front){
 const white=0xeee9e4,frame=0x697572,light=0xc6c7bf,deep=0x515b5e;
 const bar=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const line=(t,x,y,z,w,h,c)=>t.walls[2].quad(t.v(x-.5*w,y,z),t.v(x+.5*w,y,z),t.v(x+.5*w,y+h,z),t.v(x-.5*w,y+h,z),c,.25,.25,t.i);
 // Two large panes, each divided into four, sit beside the emblem.
 for(let x of [3.443,7.666]){
  bar(face,x,21.107,.468,3.731,4.372,.083,deep);
  line(face,x,19.061,.565,3.582,4.061,0x7ca6a4);
  bar(face,x,21.192,.598,.104,4.15,.152,frame);
  bar(face,x,21.171,.593,3.657,.102,.177,frame);
  bar(face,x,18.971,.631,3.864,.171,.224,deep)
 }
 for(let y=0;y<4;y++){
  const y0=5.085+y*3.852;
  for(let x of [-6.664,3.997,9.192]){
   if(y===3&&x>2)continue;
   bar(face,x,y0+1.642,.322,1.778,.43,.101,0x465660)
  }
 }
 bar(face,5.527,14.291,.558,.321,18.606,.441,white);
 for(let j=0;j<=6;j++){
  let x=-8.431+j*2.836;
  bar(front,x,18.226,.387,.068,1.442,.176,frame)
 }
 // Grid in the deep soffit, as seen standing at the vehicle court.
 for(let j=0;j<=35;j++)bar(front,.011,12.062,-12.61+j*.355,22.416,.077,.049,0x6a7070);
 for(let j=-2;j<=2;j++)bar(front,0,11.936,-6.187+j*2.615,22.512,.136,.248,0x848581);
 for(let panel of [[face,12.508,-4.976],[west,-15.698,-5.111]]){
  const [t,x,y]=panel;
  for(let j=0;j<3;j++){
   for(let i=0;i<3;i++)line(t,x+(i-1)*1.352,y+4.037*j,1.091,1.308,3.929,0x9cb7b8);
   for(let k=-1;k<=2;k++)bar(t,x+(k-.5)*1.352,y+4.037*j+1.988,1.122,.083,4.018,.122,frame);
   bar(t,x,y+4.037*j+2.272,1.123,4.108,.081,.151,frame)
  }
  for(let d of [-1,1])bar(t,x+d*2.108,y+6.141,.663,.17,12.322,1.387,white);
  bar(t,x,y+12.106,.639,4.422,.188,1.523,light)
 }
 // A sheltered, glazed link at the back of the arch and the small round
 // observatory on the skyline. Keep the drop-off below open to traffic.
 for(let j=0;j<12;j++){
  const x=.516+j*1.864;
  bar(s,x,1.672,-15.195,.086,4.221,.104,slateLite);
  bar(s,x,2.66,-15.166,1.82,1.736,.049,j%3===0?0x718481:0x809698);
  bar(s,x,-.192,-15.152,1.817,.42,.066,deep)
 }
 for(let x of [.534,5.632,10.778,15.896,21.068])bar(s,x,-.976,-11.913,.348,.292,6.475,frame);
 // V-shaped steel ribs and a projecting roof-light.
 const p=new Batch();
 for(let j=-9;j<9;j++){
  const x=j*1.374;
  p.quad(front.v(x,20.873,-1.464),front.v(x+1.374,20.873,-1.464),front.v(x+1.374,24.702,.278),front.v(x,24.702,.278),0x88beca);
  brace(front,[x,20.836,-1.478],[x,24.717,.296],.057,light);
  brace(front,[x,24.717,.296],[x,24.717,-3.19],.052,light)
 }
 bar(front,0,24.718,.288,24.946,.147,.177,white);
 bar(front,0,24.718,-3.195,24.946,.142,.16,white);
 p.build(new T.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:.185,metalness:.271,side:T.DoubleSide,depthWrite:false,opacity:.386}),false,false);
 // Narrow vertical caps and individual spandrels, rather than a single
 // translucent block below the lecture and office windows.
 for(let [x,z,w,y,n]of [[-16.63,-34.39,30.97,-10.89,3],[36.782,-30.413,28.462,-11.757,4]]){
  const base=y;
  for(let j=0;j<=17;j++)bar(s,x+(j/17-.5)*w,lerp(base,n===4?5.093:-.658,.5),z,.089,(n===4?5.093:-.658)-base,.154,deep);
  for(let j=0;j<=n;j++){
   const v=lerp(base,n===4?5.093:-.658,j/n);
   bar(s,x,v,z,w,.193,.208,frame);
   if(j)bar(s,x,v-.584,z,w,.889,.167,white)
  }
 }
 // Above the entrance of the left wing a pale wall screens the plant room.
 bar(face,-.045,.552,.25,28.74,8.986,.646,white);
 for(let j=0;j<3;j++){
  const y=-3.656+j*3.102;
  for(let i=0;i<4;i++){
   const x=-10.934+5.674*i;
   line(face,x,y,.616,5.451,1.401,0x8bbcbd);
   bar(face,x,y-.025,.648,5.471,.083,.141,deep);
   for(let k=-1;k<=1;k++)bar(face,x+k*1.361,y+.672,.673,.063,1.412,.063,frame)
  }
 }
 // The outer frontage and flag court have low plantings behind their signs.
 for(let [x,z,w]of [[35.198,-41.849,9.87],[-21.22,-42.5,6.6]]){
  const ground=height(...s.pt(x,z))-s.base;
  SlopeGarden.bed(s,x-w,z,x+w*.811,z+.318,1.835,1.57,1);
  SlopeGarden.bed(s,x-w,z+1.773,x+w*.74,z+1.946,1.31,2.594);
  SlopeGarden.tuft(s,x,ground,z+.332,2.913,2.819)
 }
 for(let d of [-1,1]){
  SlopeGarden.bed(s,10.681+d*2.126,-19.265,10.682+d*2.173,-32.131,1.342,1.028,1);
  SlopeGarden.bed(s,10.681+d*2.126,-21.938,10.682+d*2.173,-33.511,.881,.889,2)
 }
}
const slateLite=0x455859;
function hallAxisClear(x,z){
 if(D.k!=='nus'||Math.abs(x-239)>76||Math.abs(z-101)>116)return false;
 const X=x-239,Z=z-101,u=.949235*X+.314567*Z,v=.949235*Z-.314567*X;
 return v< -29.217&&v> -63&&(u> -15.932&&u<40.36)
}
