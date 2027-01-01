'use strict';
// University Town, Education Resource Centre. Town Green looks onto the
// Learning Cafe, two reading floors and the red drum of the auditorium.
// The 2022 second-storey diagram informs the connections between these
// rooms. Step heights, joinery and furnishings are visual reconstructions.
const EducationCentre=(()=>{
 const sea=0x455658,ash=0xa7afa9,white=0xf1efe9,linen=0xe6e3d9,navy=0x202d37,
  bronze=0x946744,coffee=0x3a2a28,lamp=0xffedca,L=.218,M=5.025,H=9.678,A=6.635;
 const anchor=()=>height(-272,-828);
 function edges(ps,next,closed=true){
  for(let i=0;i<ps.length-(closed?0:1);i++){
   const [x,z]=ps[i],[u,v]=ps[(i+1)%ps.length],w=Math.hypot(x-u,z-v);
   if(w<.001)continue;
   next((x+u)/2,(z+v)/2,w,Math.atan2(v-z,u-x),x,z,u,v,i)
  }
 }
 function arc(x,z,w,d,r,n=8){return TownGreen.rounded(w,d,r,n).map(([u,v])=>[x+u,z+v])}
 function inset(ps,f,x=0,z=0){return ps.map(([a,b])=>[x+(a-x)*f,z+(b-z)*f])}
 function glazing(r,ps,lo,hi,spacing=1.47,cap=sea,skip=null,closed=true){
  edges(ps,(x,z,w,t,a,b,c,d,i)=>{
   if(skip?.(i))return;
   const n=Math.max(1,Math.round(w/spacing)),h=hi-lo,y=lo+h*.5;
   r.part('glass',x,y,z,w+.012,h,.036,0x99c8cf,-t);
   r.hit(x,lo,z,w+.028,h,.106,false,t);
   for(let j=0;j<n;j++){
    const u=lerp(a,c,j/n),v=lerp(b,d,j/n);
    r.box(u,y,v,h>6&&!(j%4)?.094:.058,h,.137,cap,-t)
   }
   for(let yy of [lo+.047,hi-.053])r.box(x,yy,z,w+.023,.103,.137,cap,-t)
  },closed)
 }
 function rail(r,ps,y,closed=false,glass=true){
  edges(ps,(x,z,w,t,a,b,c,d)=>{
   const n=Math.max(1,Math.ceil(w/1.798));
   if(glass)r.part('glass',x,y+.523,z,w+.028,.986,.029,0xc5dedd,-t);
   r.box(x,y+1.063,z,w+.043,.054,.064,sea,-t);
   r.box(x,y+.08,z,w+.034,.16,.137,ash,-t);
   if(!glass)r.box(x,y+.471,z,w+.025,.038,.043,ash,-t);
   r.hit(x,y,z,w+.03,1.06,.108,false,t);
   for(let j=0;j<n;j++)r.box(lerp(a,c,j/n),y+.562,lerp(b,d,j/n),.05,1,.052,sea,-t)
  },closed)
 }
 function steps(r,x0,z0,x1,z1,y0,y1,width,count,hand=true,col=0xb78c70){
  const dx=x1-x0,dz=z1-z0,d=Math.hypot(dx,dz),c=dx/d,s=dz/d,t=Math.atan2(dz,dx);
  const pt=(j,off=0,h=0)=>[x0+dx*j-s*off,y0+(y1-y0)*j+h,z0+dz*j+c*off];
  for(let i=0;i<count;i++){
   const [x,y,z]=pt((i+.5)/count),top=lerp(y0,y1,(i+1)/count);
   r.box(x,top-.136,z,d/count+.004,.272,width,col,-t);
   r.box(x-c*d/count*.431,top-.009,z-s*d/count*.431,.046,.021,width-.007,0x735e50,-t);
   // Continuous ramp for movement, stepped nosings for contact and light.
   const p=[[i,-1],[i,1],[i+1,1],[i+1,-1]].map(([j,l])=>{
    const [u,h,v]=pt(j/count,l*width/2);return r.pt(u,v)
   });
   const q=r.site;
   addShape(p,q.base+top-.418,q.base+top,(u,v)=>{
    const X=(u-q.x)*q.c+(v-q.z)*q.s,Z=(v-q.z)*q.c-(u-q.x)*q.s;
    return q.base+lerp(y0,y1,clamp(((X-x0)*c+(Z-z0)*s)/d+.431/count,0,1))
   })
  }
  for(const dir of [-1,1]){
   const k=dir*(width*.5-.062);
   r.beam(pt(0,k,-.171),pt(1,k,-.17),.206,0xb6aca0);
   if(!hand)continue;
   for(let j=0;j<count;j+=4){
    const f=Math.min(1,(j+3.96)/count),g=j/count;
    r.beam(pt(g,k),pt(g,k,1.018),.056,sea);
    const [x,y,z]=pt(.5*(g+f),k);
    r.hit(x,y-.18,z,(f-g)*d+.02,1.164,.083,false,t)
   }
   r.beam(pt(1,k),pt(1,k,1.018),.056,sea);
   for(let h of [.32,1.02])r.beam(pt(0,k,h),pt(1,k,h),h>.5?.077:.042,h>.5?0x50443d:ash)
  }
 }
 class Atrium extends CDECommons{
  surface(k){
   if(k==='glass')return CampusLight.theatre(new T.MeshLambertMaterial({transparent:true,opacity:.216,depthWrite:false}),'pane',this instanceof Foyer?.274:.149);
   return super.surface(k)
  }
 }
 class Foyer extends Atrium{
  recipe(){return 'utown-lantern'}
  grain(k){
   if(k==='copper')return `
    vec2 p=vec2(atan(roomPos.x,roomPos.z)*8.25,roomPos.y);
    float patina=texture2D(roomSurface,p*vec2(.14,.57)).r;
    float join=abs(fract(p.y*1.32)-.5);
    float line=1.-smoothstep(.0,.004+fwidth(p.y),join);
    diffuseColor.rgb*=.571+1.018*patina-.29*line;
    diffuseColor.rgb+=vec3(.024,.011,.004)*sin(floor(p.y*1.32+.5)*5.)+vec3(.012,.009,.008)*cos(p.x*1.64);
   `;
   if(k==='velvet')return `
    vec2 p=(roomPos.xz+roomPos.y*vec2(.4,1.))*vec2(1.64,2.687);
    diffuseColor.rgb*=.812+.824*texture2D(roomSurface,p).r;
    vec2 mesh=abs(fract((roomPos.xz+roomPos.y)*29.)-.5);
    diffuseColor.rgb*=1.-.31*(1.-smoothstep(.046,.187,length(mesh)))*(1.-smoothstep(.126,.8,length(fwidth(roomPos))*29.));
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec2 centre=abs(roomPos.xz-vec2(.26,-.223))-vec2(7.914,9.214);
    float exterior=smoothstep(-.1,.165,max(centre.x,centre.y));
    float glints=.5+.5*cos(dot(roomPos.xz,vec2(3.963,-1.313)));
    float floorP=1.-smoothstep(.04,.38,abs(roomPos.y-6.636));
    float side=smoothstep(8.69,10.76,abs(roomPos.x));
    float front=smoothstep(9.91,12.34,roomPos.z);
    float stripes=mix(glints,.5+.5*cos(dot(roomPos.xz,vec2(1.558,4.12))),side);
    float shadow=smoothstep(.06,.18,stripes);
    float warm=exp(-.722*abs(roomPos.y-12.78))*(.72+.28*cos(roomPos.z*2.3));
    float bright=(.57+.43*glints)*(1.-smoothstep(5.19,10.47,abs(roomPos.z+4.65)));
    vec3 house=vec3(.29,.186,.114)+vec3(.52,.34,.171)*warm+bright*vec3(.246,.207,.168);
    vec3 sky=mix(vec3(.215,.226,.233),vec3(.49,.559,.611),1.-insideNight);
    sky+=vec3(.392,.271,.148)*(.75+.25*glints)*(.5+.5*insideNight);
    vec3 diffuse=mix(house,sky,exterior);
    float fill=1.-.42*floorP*(1.-smoothstep(.0,1.,abs(max(centre.x,centre.y))));
    float sun=pow(smoothstep(.008,.069,abs(fract(dot(roomPos.xz,side>.2?vec2(.221,.643):vec2(.642,-.222)))-.5)),2.)*floorP*(.66*side+front)*(.18+.82*exterior)*(1.-insideNight);
    outgoingLight=(outgoingLight*(.293+.439*exterior)+diffuseColor.rgb*diffuse)*fill;
    outgoingLight+=sun*vec3(.166,.151,.123);
    ${k==='copper'?'outgoingLight+=vec3(.096,.021,.009)*(.22+.78*glints)*(.58+.42*cos(roomPos.y*1.61));outgoingLight*=.644+.137*patina+.291*shadow;':''}
    ${k==='wood'?'outgoingLight+=vec3(.657,.34,.08)*warm;':''}
   `
  }
 }
 function auditorium(s){
  s.base=anchor();
  const hull=arc(0,0,12.54,13.89,2.84),edge=arc(0,0,13.63,14.89,3.85),upper=19.666;
  const r=new Foyer(s,'UTown · Ngee Ann Kongsi Auditorium',274,0,0,A);
  r.viewBounds=[-1.4,12.6,0,16.52,15.1];
  // The short western bridge is on a different bearing to the courtyard.
  // Leave a real opening in the curtain wall for the climb into the foyer.
  walkPlate(s,arc(0,0,12.878,14.209,3.205),A-.379,A-.056,0xd0d1c9,0x888684,0xd3d2c8);
  r.floor(0,0,24.88,27.586,A,.072,0x66625b,'velvet');
  const seam=arc(0,0,12.657,13.975,2.948);
  const blank=i=>i===17;
  glazing(r,hull,A,upper,1.554,0x344042,blank);
  for(let [a,b] of [[-11.05,-9.046],[-3.978,11.05]])glazing(r,[[-12.54,a],[-12.54,b]],A,upper,1.548,0x344042,null,false);
  glazing(r,[[-12.54,-9.046],[-12.54,-3.978]],A+3.522,upper,1.689,0x344042,null,false);
  for(let y of [13.605,18.314,upper-.119])s.belt(seam,seam,y-.023,y+.025,0x3b4748);
  edges(hull,(x,z,w,t,a,b,c,d,i)=>{
   if(i!==17){
    r.box(x,A+.492,z,w+.018,.991,.103,0xb1c2c0,-t);
    r.box(x,8.173,z,w+.012,.06,.188,sea,-t)
   }
   r.box(x,19.283,z,w+.029,.572,.084,0x82999c,-t)
  });
  const slab=arc(0,0,12.895,14.132,3.052);
  s.belt(slab,slab,6.151,6.387,0x99a8a4);
  s.mass(edge,upper,.674,0,white,0xced3cc);
  s.cap(edge,upper-.024,0xeee9dd);
  s.belt(hull,edge,upper-.12,upper+.015,linen);
  s.belt(edge,edge,upper+.612,upper+.786,0xd0cec9);
  walkPlate(s,arc(0,0,12.81,14.086,3.08),20.381,20.564,0xddd7c9,0x989a91,0xbbb9af);
  s.belt(hull,hull,20.716,20.811,sea);
  for(let x of [-11.198,11.197])for(let i=-5;i<=5;i++){
   const z=i*2.164;
   r.lamp(x,19.625,z,.197,.049,.194,lamp);
   if(Math.abs(i)<=4)r.lamp(i*2.358,19.626,x*1.104,.198,.049,.19,lamp)
  }
  // Bent acoustic screen. A side entrance leads to the foot of the rake.
  const lining=arc(.26,-.223,8.392,9.72,1.663);
  edges(lining,(x,z,w,t,a,b,c,d,i)=>{
   const strip=(u,v,len,y,h)=>{
    r.part('copper',u,y+h/2,v,len+.021,h,.418,0x8e3021,-t);
    r.hit(u,y,v,len+.015,h,.419,false,t);
    for(let q=1;q<5;q++){
     let v0=A+2.469*q;
     if(v0>y)r.box(u,v0,v,len+.027,.059,.427,0x682e29,-t)
    }
   };
   if(i===17){
    for(let [v,w] of [[-8.28,-6.8],[-2.76,7.835]])strip(x,(v+w)/2,w-v,A,12.215);
    strip(x,-4.78,4.043,A+3.183,9.032)
   }else strip(x,z,w,A,12.215);
   if(i!==17)r.box(x,A+.117,z,w+.026,.214,.448,0x54352b,-t);
   if(i!==17)r.box(x,A+10.784,z,w+.04,.076,.485,0x542627,-t)
  });
  r.sideDoor(-8.131,A,-4.781,2.409,2.376,-1,'Ngee Ann Kongsi Auditorium','EDUCATION RESOURCE CENTRE',false);
  r.label('The Ngee Ann Kongsi Auditorium',-8.371,A+1.815,1.234,4.864,.356,-PI/2,'#f2debd');
  steps(r,-16.12,-6.504,-12.716,-6.504,M,A,4.884,10,true,0xd2c9b5);
  r.floor(-12.488,-6.504,.489,4.923,A,.171,ash);
  for(const z of [-9.184,-3.818])r.wall(-12.497,z,.36,.243,A,3.527,white);
  theatre(r);
  r.finish()
 }
 function theatre(r){
  // A wide stage opposite a stepped bank of upholstered seats. Floor-level
  // lights continue down both aisles. The middle aisle and front are open.
  const wax=0x322825,ink=0x161c22,up=0x595049;
  r.panel(.266,0,15.813,18.724,A+8.982,.418,0x26252b);
  for(const k of [-1,1]){
   let z=k>0?8.814:-9.038;
   r.wood(.25,A+7.77,z,14.673,2.817,.347,0xe2a96c);
   r.lamp(.25,A+6.334,z,14.838,.047,.397,0xffdb9d);
   r.wood(.25+7.624*k,A+7.768,-.13,.39,2.794,17.693,0xd79d5b);
   r.lamp(.25+7.624*k,A+6.337,-.13,.464,.044,17.726,0xffde90);
   for(let j=0;j<66;j++){
    let c=j%7===0?0x9b5e39:0xba8446;
    r.box(.25+k*7.414,A+7.892,-8.743+.266*j,.035,2.566,.022,c);
    r.box(-7.026+.223*j,A+7.892,z-k*.175,.018,2.565,.036,c)
   }
   for(let j=0;j<8;j++){
    r.lamp(6.754*k,A+8.965,-7.274+j*2.055,.226,.067,.226);
    r.lamp(4.347*k,A+8.965,-7.274+j*2.055,.126,.067,.126)
   }
   const x=.26+k*7.872;
   for(let j=0;j<52;j++){
    const v=-8.01+.298*j;
    if(k<0&&v> -7.18&&v< -2.427)continue;
    r.part('velvet',x,A+3.154,v,.158,.01+6.296,.287,[0x59422e,0x443328,0x4d3c2e,0x635142][(j*53%17)%4],.068*Math.sin(j))
   }
   for(let i=0;i<7;i++)r.lamp(.26+k*(.565+i*1.085),A+8.343,-5.204,.198,.052,.197)
  }
  r.box(.26,A+8.781,-5.197,14.692,.846,1.327,ink);
  r.part('velvet',.26,A+3.053,8.917,14.116,6.368,.136,0x393337);
  r.part('velvet',.26,A+2.94,-9.55,14.877,6.4,.474,0x202127);
  r.box(.251,A+3.325,-9.205,9.626,5.577,.122,0x171e28);
  r.graphic('town-screen',986,546,(g,W,h)=>{
   g.fillStyle='#f5ede3';g.fillRect(0,0,W,h);
   g.fillStyle='#17334a';g.fillRect(0,0,W,73);g.fillRect(0,h-21,W,21);
   g.font='600 22px Arial';g.fillStyle='#ffefd4';g.fillText('NUS     /     UNIVERSITY TOWN',52,46);
   g.font='700 68px Georgia';g.fillStyle='#17334a';g.fillText('Learning in the shade',50,171);
   g.font='500 27px Arial';g.fillStyle='#995538';g.fillText('Architecture and the tropical campus',54,219);
   g.fillStyle='#d2d4c0';g.fillRect(0,459,W,66);
   for(let [x,y,w,h]of [[126,382,364,80],[201,313,257,65],[459,357,202,106],[582,287,278,145]]){
    g.fillStyle='#99b8bc';g.beginPath();g.roundRect(x,y,w,h,13);g.fill();
    g.fillStyle='#274156';
    for(let j=0;j<w-14;j+=13)g.fillRect(x+8+j,y+6,3,h-6);
    g.fillRect(x-14,y-3,w+28,7);g.fillRect(x-7,y+h-13,w+14,12)
   }
   for(let [x,h]of [[116,45],[860,82],[939,58],[66,76],[16,54]]){
    g.fillStyle='#91623b';g.fillRect(x-4,468-h,9,h+12);
    g.fillStyle='#64836d';g.beginPath();g.ellipse(x,468-h,53,h*.55,0,0,tau);g.fill()
   }
   g.fillStyle='#e58144';g.fillRect(51,94,76,7)
  },.251,A+3.321,-9.124,9.236,5.127);
  r.floor(.251,-7.631,13.334,3.124,A+.187,.19,0x51453b,'velvet');
  r.floor(.251,-7.941,13.349,2.556,A+.368,.192,0x76543b,'wood');
  r.floor(.251,-8.171,13.315,2.145,A+.541,.18,0x94694a,'wood');
  r.wood(-4.158,A+1.038,-7.718,.681,1.001,.442,bronze);
  r.hit(-4.158,A+.516,-7.718,.681,1.069,.456);
  r.box(-4.158,A+1.571,-7.718,.913,.088,.656,wax);
  r.print.sign('NUS',-4.158,A+1.173,-7.478,.483,.312,0,'#15354f','#ffe8c7');
  r.beam([-4.335,A+1.601,-7.597],[-4.263,A+1.95,-7.821],.026,ink);
  for(let i=0;i<12;i++){
   const z=-3.088+i*.94,h=A+i*.218;
   r.part('velvet',.261,h-.218,z,14.728,.442,.94,0x4c4643);
   r.hit(.261,h-.344,z,14.722,.347,.94,true);
   for(const k of [-1,1]){
    r.lamp(.26+k*6.412,h-.086,z-.474,.193,.044,.022,lamp);
    r.lamp(.26+k*6.751,h+.005,z,.105,.012,.653,lamp);
    r.hit(.26+k*3.443,h,z,5.198,.939,.814);
    for(let j=0;j<8;j++){
     let x=.26+k*(1.178+j*.646);
     // Walnut arm caps, swept backs and fabric seat pans sit on a shared rail.
     r.box(x,h+.245,z,.128,.47,.146,ink);
     r.wood(x,h+.452,z,.541,.094,.511,0x93633f);
     r.part('velvet',x,h+.499,z-.031,.557,.103,.463,0x453735);
     r.part('velvet',x,h+.759,z+.187,.553,.672,.136,j%3?0x363134:0x423539,0,.132);
     r.part('wood',x,h+.756,z+.27,.555,.645,.036,0x87573c,0,.133);
     r.wood(x+k*.3,h+.694,z,.063,.072,.47,0xb4814a);
     if((i===0||i===4||i===9)&&(j===0||j===7))r.action(x,h,z,1.563,'礼堂入座',()=>Venues.sit(r.v(x,h+1.291,z-.111),r.site.angle),.24)
    }
   }
  }
  r.hit(.26,A+1.963,8.074,14.722,.438,1.815,true);
  r.part('velvet',.26,A+2.18,8.074,14.73,.443,1.815,0x403d3e);
  for(const k of [-1,1]){
   r.box(.26+7.49*k,A+3.494,7.881,.089,2.281,1.755,0x242934);
   r.print.sign('EXIT',.26+7.409*k,A+4.793,7.881,.772,.231,-k*PI/2,'#125d46','#ddfbcf');
   r.box(.26+7.427*k,A+3.336,7.881,.096,.066,1.546,ash)
  }
 }
 // The lecture theatre and the study building meet at an angle of 19.5°.
 // Clip the upper terraces to the line of the curtain wall.
 function trim(ps){return ps.map(([x,z])=>[Math.min(x,20.126+.355*z),z])}
 function boxRing(l,t,r,b){return [[l,t],[r,t],[r,b],[l,b]]}
 function plate(s,loop,holes,y,th,top=0xb4b1a9,ceiling=0xd5d6d4,side=white,walk=true){
  const points=[...loop,...holes.flat()];
  const vector=ps=>ps.map(([x,z])=>new T.Vector2(x,z));
  const faces=T.ShapeUtils.triangulateShape(vector(loop),holes.map(vector));
  for(let tri of faces){
   const pts=tri.map(i=>points[i]);
   const xyz=h=>pts.map(([x,z])=>s.v(x,h,z));
   s.tops.tri(...xyz(y).reverse(),top,undefined,s.i);
   s.tops.tri(...xyz(y-th),ceiling,undefined,s.i);
   if(walk)addShape(pts.map(([x,z])=>s.pt(x,z)),s.base+y-th,s.base+y,()=>s.base+y)
  }
  s.belt(loop,loop,y-th,y,side);
  for(let p of holes)s.belt(p,p,y-th,y,side)
 }
 function line(r,a,b,y,h,w,col,k='stone',solid=false){
  edges([a,b],(x,z,l,t)=>{
   r.part(k,x,y+h*.5,z,l+.01,h,w,col,-t);
   if(solid)r.hit(x,y,z,l,h,w,false,t)
  },false)
 }
 function trees(rows){
  // Unlike roadside planting, preserved rain trees are rooted in the
  // centre of a bench. Their canopies extend up through both gallery voids.
  // The small western tree is on the roof rim, outside the penthouse.
  // Insert it here so the clear zone for the paths below cannot remove it.
  const c=Math.cos(.194),s=Math.sin(.194);
  for(const [u,v,h,w,a,y] of [[-4.22,-28.16,26.28,8.434,.762,.32],[-14.283,-55.777,18.06,5.33,1.523,5.058],[-23.052,-12.237,14.923,3.694,1.31,.142],[-18.82,-.814,5.912,2.163,.531,14.406]]){
   const x=-294.23+c*u-s*v,z=-837.47+c*v+s*u;
   Planting.add(rows,x,anchor()+y,z,anchor()+y,1,h*8,h,w,a);
   if(u===-4.22){
    Planting.add(rows,x-.392,anchor()+y,z-.191,anchor()+y,1,76,9.314,4.956,a+.93);
    Planting.add(rows,x+.327,anchor()+y,z+.424,anchor()+y,1,107,12.657,5.42,a+2.176)
   }
  }
 }
 class Learning extends Atrium{
  recipe(){return 'utown-gallery'}
  npcAt(id,...args){
   super.npcAt(id,...args);
   const p=this.npc.at(-1);
   if(p.pose!=='reading')return;
   const study=id.startsWith('ercStudy'),view=id.startsWith('ercView');
   Object.assign(p,{seated:true,face:['shen','lin','jay','ye','ning','maya'][this.npc.length%6],
    desk:study?'book':'laptop',deskTop:study?.756:view?.764:.81,bookZ:study?.506:.56,shadowHeight:.027})
  }
  shade(x,y,z,...args){if(y<9)super.shade(x,y,z,...args)}
  geometry(k){
   if(k==='loop')return loopGeometry();
   if(k==='bark')return new T.CylinderGeometry(.686,1.081,1,11);
   if(k==='ring')return new T.TorusGeometry(1,.026,5,48);
   if(k==='disk')return new T.CylinderGeometry(1,1,1,38)
  }
  grain(k){
   if(k==='bark')return `
    float uneven=texture2D(roomSurface,(roomPos.xz+.146*roomPos.y)*4.).r;
    diffuseColor.rgb*=.451+1.818*uneven;
   `;
   if(k==='loop')return `
    vec2 p=(roomPos.xz+vec2(4.22,28.16))*vec2(1.,.98912);
    float radius=length(p);
    float bearing=atan(p.y,p.x);
    float distB=4.417+1.166*sin(bearing-.323);
    float cloth=radius+smoothstep(4.,7.,radius)*.063+max(0.,radius-distB)*.365;
    vec2 planks=vec2(cloth*6.14,bearing*2.54648);
    planks.y+=floor(planks.x)*.326;
    vec2 edge=abs(fract(planks+.5)-.5);
    vec2 gx=abs(fwidth(vec2(cloth*6.14,bearing*2.54648)))+.0001;
    vec2 detail=(1.-smoothstep(vec2(.0),vec2(.023,.0035)+.79*gx,edge))*min(.386/gx,vec2(1.));
    float grain=texture2D(roomSurface,vec2(bearing*2.84,cloth*.346)).r;
    float timberTex=texture2D(roomSurface,p*.111).r;
    float variation=.926+.053*sin(floor(planks.y)*6.87+floor(planks.x)*25.34);
    diffuseColor.rgb*=variation*(.71+grain*.71+timberTex*.281)*(1.-.542*max(detail.x,detail.y))*(.732+.268*smoothstep(2.08,2.629,radius));
   `;
   if(k==='coffee')return `
    vec2 a=roomPos.xz*vec2(3.33,.643);
    a.y+=floor(a.x)*.39;
    vec2 ant=fwidth(a)+.0001;
    vec2 joints=(1.-smoothstep(vec2(.0),ant+vec2(.005,.0012),abs(fract(a+.5)-.5)))*min(vec2(1.),.41/ant);
    vec2 m=fract(floor(a)*.177);
    float warmth=fract(sin(dot(floor(a),vec2(11.68,23.31)))*137.455);
    float fibres=texture2D(roomSurface,(a*.421+m)).r;
    diffuseColor.rgb*=.838+.113*warmth+.624*fibres-.257*max(joints.x,joints.y);
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec2 d=roomPos.xz-cdeOrigin.xz;
    vec2 uvShade=.5+vec2(d.x/51.2,-d.y/102.4);
    float uvFade=smoothstep(.0,.073,min(min(uvShade.x,uvShade.y),min(1.-uvShade.x,1.-uvShade.y)));
    float heightY=roomPos.y;
    float layer=heightY>9.376?9.678:heightY>4.661?5.025:.218;
    float lift=heightY-layer;
    float lower=1.-step(4.661,heightY);
    float shadows=mix(texture2D(shadeHigh,uvShade).r,texture2D(shadeLow,uvShade).r,lower);
    float AO=1.-(1.-shadows)*uvFade*(1.-smoothstep(.0,.57,lift))*(1.-step(9.45,heightY));
    float cool=smoothstep(4.,10.21,roomPos.z)*(1.-insideNight);
    float glow=.5+.5*cos(2.092*roomPos.x)*cos(2.117*roomPos.z);
    float off=1.-smoothstep(.0,1.29,lift);
    vec3 sky=mix(vec3(.287,.367,.429),vec3(.478,.333,.175),insideGold);
    vec3 bounce=mix(vec3(.472,.397,.362),vec3(.294,.231,.187),lower);
    vec3 light=bounce+vec3(.422,.314,.158)*(.38+glow*.62)*(.38+insideNight*.639+.36*lower)+cool*sky;
    float back=1.-smoothstep(-13.1,-11.2,roomPos.z);
    light=mix(light,sky*(1.-insideNight)+vec3(.207,.16,.118),back);
    float skySide=smoothstep(8.,13.,abs(roomPos.x))*.615;
    outgoingLight=(outgoingLight*(.53+.33*back)+diffuseColor.rgb*(light+.184*skySide))*(.147+.853*AO);
    ${k==='loop'?'outgoingLight*=.757+.243*smoothstep(2.,6.85,radius)-.185*(1.-smoothstep(.21,.84,abs(radius-distB-.644)));':''}
    ${k==='coffee'||k==='tile'?'outgoingLight+=vec3(.061,.046,.032)*glow*glow*AO*off;':''}
   `
  }
 }
 function cafeWindow(r){
  const p=arc(0,0,17.51,10.671,3.257),y=L,h=3.376;
  glazing(r,p,y,h,1.671,sea,i=>i===8||i===26||i===35);
  const two=(a,b)=>glazing(r,[a,b],y,h,1.68,sea,null,false);
  for(let j of [-1,1]){
   two([2.37*j,10.671],[14.253*j,10.671]);
   two([2.37*j,-10.671],[14.253*j,-10.671]);
   r.box(j*2.396,y+1.474,10.672,.184,3.181,.291,white);
   r.box(j*2.856,.332,10.826,1.028,.207,.047,0xe9eee3);
   for(let i=0;i<6;i++){
    const x=j*(3.07+i*1.975);
    for(let v of [10.678,-10.678])r.box(x,L+1.117,v,1.841,.039,.064,0xa6c7bc)
   }
  }
  two([17.51,-7.414],[17.51,2.178]);two([17.51,6.425],[17.51,7.414]);
  r.door(0,L,10.671,2.814,2.311,1,'Learning Cafe','EDUCATION RESOURCE CENTRE');
  r.door(0,L,-10.671,2.814,2.337,-1,'Learning Cafe','TOWN GREEN');
  r.sideDoor(17.51,L,4.307,2.521,2.304,1,'Learning Cafe','COMMONS');
  // Deep entry reveals, a warm planked floor and interlocking circles of
  // black metal trim, recessed into the disc lights in the ceiling.
  plate(r.s,inset(p,1.007),[],L-.041,.386,0xc09f79,ash,0x948270);
  r.floor(0,0,34.23,21.292,L,.061,0xcdad86,'coffee');
  for(let side of [-1,1])for(const x of [-15.917,-7.267,.162,7.632,15.837]){
   if(x>.1&&x<.3)continue;
   let z=side>0?8.422:-7.797;
   if(x>15&&side<0||x< -15&&side>0)continue;
   r.round(x,1.736,z,.286,3.298,linen);
   r.round(x,.359,z,.296,.296,ash);
   r.hit(x,L,z,.567,2.989,.574);
   r.shade(x,L,z,.73,.73,.894,.719)
  }
  r.panel(0,0,33.691,21.303,3.268,.213,0xece8e0);
  for(let [x,z,rad]of [[-13.251,4.146,2.47],[-8.334,6.358,2.794],[-2.27,5.17,3.26],[4.44,6.726,3.592],[10.622,7.841,2.653],[13.756,3.73,2.476],[5.295,-1.532,4.383],[-1.752,-5.634,3.67],[-6.563,-1.352,2.746],[-12.68,-2.434,3.258]]){
   r.part('ring',x,3.234,z,rad,rad,rad,0x1e2424,0,PI*.5);
   r.part('disk',x,3.258,z,rad*.966,.084,rad*.966,0xf5f2e8);
   for(let i=0;i<5;i++){
    const u=x+Math.sin(i*tau/5)*rad*.76,v=z+Math.cos(i*tau/5)*rad*.76;
    r.round(u,3.202,v,.106,.052,sea);
    r.lamp(u,3.167,v,.132,.035,.132)
   }
  }
  for(let x of [13.46,-13.54,6.083,-4.687])for(let z of [-7.574,1.374,8.933])r.lamp(x,3.207,z,.126,.073,.126);
  r.label('EDUCATION RESOURCE CENTRE',-4.431,4.131,11.574,13.651,.976,0,'#20282a',null,'','Arial')
 }
 function cup(r,x,y,z,dark=false){
  r.round(x,y+.077,z,.059,.151,dark?0x6d4835:0xf0e6d1);
  r.round(x,y+.118,z,.061,.034,0x1f624c);
  r.round(x,y+.162,z,.068,.022,0x372f27)
 }
 function laptop(r,x,y,z,d=1){
  r.box(x,y+.019,z,.356,.025,.242,0x969fa2);
  r.box(x,y+.034,z,.321,.009,.117,navy);
  r.part('stone',x,y+.151,z-.135*d,.349,.236,.027,0x465151,0,-d*.184);
  r.part('lamp',x,y+.151,z-.118*d,.319,.193,.006,0xa4cbe2,0,-d*.184);
  for(let i=0;i<7;i++)r.part('stone',x-.04*d,y+.212-i*.019,z+(-.122+.0035*i)*d,.162+.071*Math.sin(i*2.711),.008,.006,i%4?0x3a5767:0xac6156,0,-d*.184)
 }
 function coffeeshop(r){
  cafeWindow(r);
  // Back bar, steel equipment, illuminated menu and ribbed timber returns.
  const x=-9.594,w=10.21;
  r.wall(x,-3.712,w,.533,L,3.142,coffee,'wood');
  r.shade(x,L,-.934,w,1.089,.728,.72);
  r.wall(x,-.717,w,.972,L,.945,0xc88346,'wood');
  r.wood(x,L+.402,-.219,w,.616,.046,0xe0a562);
  r.box(x,L+.936,-.732,w+.127,.115,1.123,0x45392b);
  r.wall(x,-2.95,w,.93,L,.936,0x665446,'wood');
  r.lamp(x,L+.831,-.193,w,.155,.036,0xffcd76);
  for(let i=0;i<61;i++){
   const u=x-5+i/6;
   r.wood(u,2.966,-.345,.141,.673,1.086,i%2?0x805336:0x90684b);
   if(i%6===0)r.lamp(u,2.604,-.566,.074,.066,.084)
  }
  r.box(x,2.918,.213,4.507,.573,.091,0x332e2d);
  r.label('STARBUCKS',x,2.922,.266,4.237,.57,0,'#e7f8ff',null,'','Arial');
  for(let i of [-1,0,1]){
   const u=x+i*1.044,c=i===1?'#426552':'#a54332';
   r.box(u,2.24,-2.814,1.067,.926,.094,0x362c24);
   r.print.sign(['TEA','COFFEE','BAKERY'][i+1],u,2.238,-2.762,.99,.864,0,c,'#f8ebcd',['Matcha    /    Earl Grey','Espresso    /    Latte','Pastries    /    Muffins'][i+1],.642)
  }
  for(let k of [-1,1]){
   let u=x+2.353*k;
   r.box(u,1.429,-.679,1.112,.525,.618,0xc0baac);
   r.box(u,1.47,-.344,1.102,.356,.049,sea);
   for(let j=0;j<5;j++){
    r.round(u+.173*(j-2),1.493,-.31,.019,.236,ash);
    for(let i=0;i<3;i++)cup(r,u+.177*(j-2),1.701+i*.024,-.616)
   }
   r.box(u,1.781,-.687,1.132,.112,.65,0x5c5249);
   for(let j=0;j<4;j++){
    r.wood(x+3.426*k,1.356+.424*j,-3.306,2.593,.062,.398,0xa78553);
    for(let l=0;l<8;l++){
     r.box(x+(2.416+.295*l)*k,1.523+.424*j,-3.254,.188,.275,.197,[0xa67745,0xd3a45c,0xe4d6bf,0x8d4d2d][(l+j)%4]);
     r.box(x+(2.416+.295*l)*k,1.492+.424*j,-3.142,.136,.078,.021,0xeee3c6)
    }
    if(j<3)r.lamp(x+3.416*k,1.73+.424*j,-3.105,2.56,.034,.031)
   }
  }
  for(let i=0;i<10;i++)cup(r,-5.593+.164*(i%5),1.212,i<5?-.356:-.555,i%3===0);
  r.npcAt('ercHost',-8.95,L,-1.876,PI,'walker','Yu','咖啡师');
  r.npcAt('ercWait',-10.115,L,.953,0,'hiker','Jia','等饮料的同学');
  for(let i=0;i<3;i++){
   r.box(-14.764,1.714,-2.143+.782*i,.458,3.052,.731,i%2?0xceba9a:0xd5b891);
   r.part('disk',-14.744,1.768,-.943+i*.047,.233,.041,.233,0xb79061,0,PI/2)
  }
  r.wood(-9.102,1.643,-4.907,11.817,2.955,.097,0x886147);
  r.hit(-9.102,L,-4.907,11.855,2.96,.102);
  for(let k of [-1,1]){
   const z=-4.907;
   for(let i=0;i<10;i++){
    r.wood(-4.136-i*1.04,1.666,z+k*.075,.032,2.923,.093,0xb69975);
    if(i%2)r.lamp(-4.133-i*1.04,3.052,z+k*.207,.611,.068,.059)
   }
  }
  r.deck=L;
  // Slatted chairs around round tables. Reserve a straight path between
  // both automatic entrances even when other visitors occupy the tables.
  const table=(x,z,j,visit)=>{
   const tones=[0xd5b67e,0xc89e67,0xead5a0],top=L+.789;
   r.round(x,L+.405,z,.072,.778,sea);r.round(x,L+.039,z,.394,.062,sea);
   r.part('disk',x,top-.034,z,.619,.068,.619,tones[j%3]);
   r.shade(x,L,z,1.297,1.297,.874,.745);
   r.hit(x,L,z,1.933,.926,1.941);
   for(let k=0;k<4;k++){
    const a=k*PI*.5+(k?.116*Math.sin(j+k):0);
    const c=Math.cos(a),s=Math.sin(a),u=x-.902*s,v=z+.902*c;
    const make=(ox,y,oz,w,h,d,col)=>r.wood(u+c*ox-s*oz,L+y,v+c*oz+s*ox,w,h,d,col,-a);
    for(let side of [-1,1]){
     make(.193*side,.239,-.159,.039,.473,.04,tones[1]);
     make(.193*side,.457,.192,.044,.908,.047,tones[1]);
     make(.079*side,.664,.208,.045,.429,.027,tones[0])
    }
    make(0,.429,0,.467,.062,.447,tones[1]);
    make(0,.468,0,.447,.028,.415,tones[2]);
    make(0,.864,.216,.46,.079,.052,tones[0]);
    r.shade(u,L,v,.409,.394,.612,.218);
    if(visit&&k===0){
     r.npcAt('ercCafe'+j,u,L+.029,v,0,j%2?'walker':'hiker',visit,'在咖啡厅复习','reading');
     laptop(r,u,top,z+.174)
    }else if(k===0||k===2&&j%2===0)r.action(u,L,v,1.506,'咖啡厅入座',()=>Venues.sit(r.v(u,L+1.25,v),r.site.angle+a),.324,.253)
   }
   cup(r,x+.342,top,z+.207,j%2);
   if(j%3===0){
    r.box(x-.244,top+.016,z-.233,.374,.029,.257,0x56534c,.158);
    r.box(x-.244,top+.036,z-.233,.362,.009,.248,0xf2eee6,.158)
   }
  };
  let j=0;
  for(let [u,v,guest]of [[-14.59,3.343],[-10.725,4.43,'Ryan'],[-6.391,3.691],[-3.137,6.124],[-13.657,8.618,'Ava'],[-10.134,8.469],[-4.417,8.929],[3.724,8.61,'Vivian'],[10.449,8.63],[14.117,7.362],[5.932,.006],[3.93,-4.607,'Sam'],[-12.669,-7.594],[-4.169,-7.624]])table(u,v,j++,guest);
  studio(r)
 }
 function studio(r){
  // Radio Pulze next to the Learning Cafe. Acoustic lining and waveform
  // panel are original artwork. No streaming service or embedded audio.
  const x=11.274,z=-3.93;
  r.wall(x,-7.82,8.047,.27,L,3.109,0x262021);
  r.wall(15.202,z+.097,.27,7.665,L,3.126,0x613d32,'wood');
  glazing(r,[[7.328,-7.73],[7.328,.017],[15.236,.017]],L,3.258,1.337,sea,null,false);
  for(let j=0;j<52;j++){
   r.wood(7.532+j*.146,1.777,-7.657,.085,2.773,.033+.057*Math.sin(j*.6286),j%3?0x885443:0x885d3f)
  }
  r.box(x,2.092,-7.533,3.456,1.377,.056,0x1e1b20);
  r.print.sign('RADIO PULZE',x,2.186,-7.492,3.263,1.141,0,'#211c23','#ff8166','NUS   /   UNIVERSITY TOWN');
  r.desk(x,-3.715,4.546,1.615,.812,0x826042);
  for(let j of [-1,1]){
   r.chair(x+.943*j,-4.982,PI,navy);
   r.npcAt('radio'+(j+1),x+.943*j,L+.024,-4.982,PI,j>0?'hiker':'walker',j>0?'Cleo':'Glen','校园电台主持人','reading');
   laptop(r,x+.933*j,1.042,-4.262,-1);
   r.box(x+.482*j,1.068,-3.892,.404,.113,.676,navy);
   for(let i=0;i<7;i++)r.box(x+.482*j+.04*(i-3),1.137,-3.781+.047*Math.sin(i),.022,.026,.167,i%2?ash:0xab3d33);
   let p=[x+1.93*j,1.036,-3.95],q=[x+1.716*j,1.794,-4.014],b=[x+1.14*j,1.618,-4.708];
   r.beam(p,q,.041,navy);r.beam(q,b,.043,navy);
   r.round(...b,.059,.217,0x282529);
   r.lamp(x+1.77*j,3.126,-4.766,2.569,.068,.108)
  }
  r.print.sign('ON AIR',x,2.657,.106,.991,.312,0,'#af3227','#fff7ed');
  for(let i=0;i<6;i++){
   r.part('velvet',9.434+i*.753,1.206,-6.69,.74,1.981,.532,0x272a31)
  }
 }
 function frontage(s,r){
  const inset=arc(0,0,17.92,11.526,3.69);
  plate(s,inset,[],M,1.794,0xbebbb2,0xdbd9cf,0xd7d5cc);
  const foot=arc(0,0,18.04,11.643,3.751);
  s.belt(foot,foot,4.931,5.04,0xd9d7cd);
  for(let x of [-14.68,-7.36,.247,7.671,14.79]){
   s.post(x,(M+8.091)/2,8.568,.237,8.088-M,linen);
   s.post(x,(M+8.873)/2,-.654,.216,8.879-M,white);
   s.post(x,M+.099,8.568,.248,.2,ash)
  }
  // A clear line of sight through to the rain tree court. Both stair
  // flights have their own opening through the structural deck.
  const front=trim(arc(0,0,22.328,13.674,6.65)),rim=trim(arc(0,0,21.223,12.378,5.807));
  const cut=boxRing(-2.791,2.985,6.274,6.083);
  const thin=(p,z,lo,hi,col)=>{
   const lip=p.filter(([x,v])=>v>=z-.001);
   const first=lip[0],last=lip[lip.length-1];
   const ps=[[first[0],z],...lip,[last[0],z]];
   return [ps,col,lo,hi]
  };
  // Higher soffit towards the auditorium, leaving space above the last
  // few steps of the east connector. The leading edge dips over the lawn.
  plate(s,rim,[cut],H,.352,0xb9b4aa,linen,0xe4e3d9);
  for(let [p,y,z,c]of [[front,7.981,8.227,0xf2f0ea],[rim,8.192,9.581,white]]){
   const [ps]=thin(p,1.703);
   plate(s,ps,[cut],z,z-y,0xd1cec5,0xe1ded4,c,false)
  }
  for(let x of [-16.727,-13.194,-9.68,-6.141,10.018,13.504,17.029]){
   r.lamp(x,7.961,4.308,2.701,.038,.061);
   r.lamp(x,7.96,10.312,2.601,.039,.057)
  }
  const bal=arc(0,0,17.712,11.24,3.574).filter(([x,v])=>v>=.914);
  rail(r,[[17.706,1.154],...bal,[-17.714,-6.492]],M);
  const x=4.543;
  steps(r,-2.776,x,6.309,x,M,H,2.963,28,true,0xb9744a);
  rail(r,[cut[1],cut[0],cut[3],cut[2]],H);
  // Ground and upper gallery are aligned with the original door axis.
  r.floor(-.136,0,33.553,19.92,M+.024,.046,0xc9c2b3,'tile');
  const upper=trim(arc(0,0,20.667,11.865,5.304));
  glazing(r,upper,H,12.918,1.554,0x3d535c,i=>i===26);
  glazing(r,[[-15.363,-11.865],[-.63,-11.865]],H,12.918,1.494,sea,null,false);
  glazing(r,[[3.424,-11.865],[15.363,-11.865]],H,12.918,1.494,sea,null,false);
  r.door(1.391,H,-11.865,2.412,2.369,-1,'Ian and Peony Ferguson Study','LEVEL 3');
  for(let k of [-1,1]){
   r.floor(-.119,k>0?8.29:-3.599,31.493,k>0?4.377:13.123,H+.017,.053,0xaaa8a1,'tile');
   r.floor(k>0?11.167:-9.462,4.524,k>0?9.499:13.056,3.105,H+.017,.053,0xaaa8a1,'tile')
  }
  for(let i of [-1,1]){
   // Four recessed porch lights tucked into the outer curves.
   r.lamp(15.798*i,3.187,7.489,.977,.036,.071);
   r.lamp(15.798*i,3.187,-7.489,.976,.036,.071)
  }
  r.buttonSign('3   ↑    Ian and Peony Ferguson Study','LEVEL  2     /     THE STUDY      ←',-3.942,M+2.559,2.675,3.773,.574);
  r.buttonSign('Ngee Ann Kongsi   →','AUDITORIUM     /     LEVEL   2',12.889,M+2.411,-1.034,2.956,.533);
  r.buttonSign('Town Green    ↓','LEVEL  1    /    LEARNING CAFE',7.434,H+2.646,6.794,2.413,.456,-PI/2)
 }
 function readers(r){
  // The Study. Low, warm-white dividers form carrels with open aisles at
  // the ends. A concealed reading light shines across the shared divider.
  const y=M+.024;
  r.wall(-16.265,-4.972,.289,8.674,y,3.085,0xb77360);
  r.wall(-3.66,-9.575,25.544,.29,y,3.085,0xa9685b);
  r.wall(9.425,-4.975,.311,9.49,y,3.121,0xa96150);
  r.floor(-3.419,-5.298,25.29,8.906,y+.016,.035,0x908b7e,'velvet');
  r.panel(-3.49,-5.164,25.716,9.474,y+2.987,.255,0xf6f2eb);
  r.door(-2.975,y,-.77,2.522,2.238,1,'The Study','LEVEL   2      /      QUIET READING');
  for(const [a,b]of [[-16.221,-5.099],[-.853,9.465]])glazing(r,[[a,-.776],[b,-.776]],y,y+3.053,1.628,sea,null,false);
  r.label('THE STUDY',-3.969,y+1.812,-9.41,3.788,.497,0,'#faebd2');
  r.deck=y+.024;
  let guests=['Hana','Michael','Jules','May','Maya','Daniel'],ii=0;
  for(let i of [-1,1]){
   for(let j=0;j<3;j++){
    const x=-3.239+i*(2.542+4.169*j),z=-5.277;
    r.hit(x,y,z,2.448,1.457,5.783);
    r.shade(x,y,z,2.333,5.787,.829,.546);
    r.wood(x,y+.718,z,1.618,.073,5.565,0xcdbda6);
    for(let m=0;m<4;m++)r.wood(x,y+.828+m*.183,z,.103,.109,5.53,0xc0b192);
    r.lamp(x,y+1.333,z,.248,.061,5.54,0xffdaad);
    r.wood(x,y+1.463,z,.373,.145,5.692,0xf6ecda);
    for(let k=0;k<=5;k++){
     let v=z-2.797+k*1.119;
     r.wood(x,y+.363,v,1.57,.707,.064,0xf1e9d5);
     r.wood(x,y+.788,v,.766,1.468,.087,0xede2cc);
     if(k>0)for(let side of [-1,1]){
      let u=x+side*1.074,V=v-.543;
      r.chair(u,V,side>0?-PI/2:PI/2,i>0&&k%3===2?0x555c61:0xbdbeba);
      if((k===2||k===4&&j===0)&&side===-i&&j!==2){
       r.npcAt('ercStudy'+ii,u,y+.044,V,side>0?-PI/2:PI/2,ii%2?'hiker':'walker',guests[ii++],'自习室的同学','reading');
       r.box(x+side*.543,y+.782,V,.324,.039,.468,0xf1e8d6);
       r.box(x+side*.547,y+.805,V,.335,.015,.008,0x807973);
       r.round(x+side*.328,y+.877,V+.36,.056,.24,0x936244)
      }else if(k===1||k===5){
       r.action(u,y,V,1.429,'自习室入座',()=>Venues.sit(r.v(u,y+1.289,V),r.site.angle-side*PI/2),.351,.238)
      }
     }
    }
    for(let k=-2;k<=2;k++)r.lamp(x,y+2.975,z+k*1.759,.163,.026,.157)
   }
  }
 }
 function upper(r){
  const y=H+.023;
  // Individual bays along the windows with a wider active zone on the
  // courtyard side. The lower stair landing remains open to the view.
  r.deck=y;
  for(let i=0;i<13;i++){
   const x=(i-6)*2.253,z=10.361;
   r.desk(x,z,2.242,.737,.749,0xf1eddf);
   r.chair(x,z-.69,PI,i%2?0x494c4b:0x839090);
   r.hit(x,y,z-.289,2.196,.843,1.368);
   r.box(x-1.073,y+1.018,z,.054,.522,.721,0xcab79b);
   if(i===1||i===5||i===8||i===12){
    r.npcAt('ercView'+i,x,y+.052,z-.69,PI,i%2?'walker':'hiker',['','Chloe','','','','Ria','','','Sean','','','','Owen'][i],'临窗自习的同学','reading');
    laptop(r,x,y+.762,z-.074,-1)
   }else r.action(x,y,z-.69,1.791,'坐下看草坪',()=>Venues.sit(r.v(x,y+1.284,z-.691),r.site.angle+PI),.249);
   r.box(x,y+2.736,z-1.669,2.244,.483,.073,0xa2b0b0)
  }
  for(let x of [-13.142,-8.903,-4.697,7.761,11.418]){
   for(let z of [-6.674,-1.566]){
    r.station(x,z,2.634,true);
    r.box(x,y+1.187,z,2.171,.334,.087,0xc39d70);
    r.lamp(x,y+1.412,z,2.617,.098,.087,lamp)
   }
  }
  for(const x of [-16.173,-8.05,-.3,7.58,15.162]){
   for(const z of [-8.772,.463,8.178]){
    if(z>0&&x<7&&x> -4)continue;
    r.round(x,y+1.61,z,.266,3.307,linen);
    r.hit(x,y,z,.523,3.198,.523)
   }
  }
  for(let j=-4;j<=4;j++){
   const z=j*2.369;
   r.box(0,12.841,z,32.02,.16,.663,white);
   r.lamp(0,12.742,z,31.383,.043,.183);
   if(j%2)r.box(0,12.737,z+.244,31.962,.025,.045,sea)
  }
 }
 function backRooms(t,r){
  // Keep the long west wall and the research centre aligned to the bends
  // in the mapped footprint. Roll off the exposed corners of each bay.
  const bay=(ps,top=17.221,col=0xb7c9c8)=>{
   t.mass(ps,-2.491,top+2.491,4,col,0x6d8a53,2);
   const skin=inset(ps,1.012,ps[0][0],ps[0][1]);
   for(let v of [4.951,9.498,13.905,top]){
    if(v>top+.01)continue;
    t.belt(ps,skin,v-.927,v-.864,ash);
    t.belt(skin,skin,v-.864,v+.027,white);
    t.belt(skin,ps,v+.019,v+.069,0xded7c5)
   }
   for(const y of [top+.255,top+.897])t.belt(ps,ps,y,y+.046,sea);
   edges(ps,(x,z,w,a,u,v,X,Z)=>{
    let n=Math.ceil(w/2.168);
    for(let i=0;i<n;i++){
     t.f.box(...t.v(lerp(u,X,i/n),top+.538,lerp(v,Z,i/n)),.057,.98,.055,ash,-a-t.angle)
    }
   })
  };
  bay([[-36.85,-77.011],[-20.895,-103.375],[-18.734,-105.17],[-15.875,-105.136],[-12.714,-103.374],[-10.506,-99.714],[-24.836,-73.792],[-30.078,-68.317],[-33.638,-68.571],[-36.258,-72.866]],19.943);
  bay([[-11.435,-94.11],[-7.314,-95.469],[7.631,-90.763],[9.847,-87.471],[5.833,-67.976],[1.632,-65.183],[-11.516,-65.588],[-16.103,-70.575],[-16.974,-80.589]],20.089);
  bay([[9.227,-19.556],[7.375,-46.783],[7.626,-57.247],[11.541,-61.661],[15.836,-62.935],[19.778,-59.424],[39.905,-30.216],[39.003,-26.51],[21.18,-17.345],[14.022,-16.657],[11.06,-17.218]],19.928);
  bay([[-37.278,-21.765],[-40.747,-45.517],[-38.282,-48.136],[-29.282,-47.951],[-26.189,-44.963],[-23.48,-24.658],[-26.846,-20.037],[-34.579,-19.774]],16.556);

  // Small signs face the galleries, using the public diagram's names.
  for(let y of [M+2.361,H+2.453]){
   r.buttonSign('SCALE','SCHOOL OF CONTINUING AND LIFELONG EDUCATION',7.492,y,-37.988,3.64,.745,-PI/2+.068);
   r.buttonSign('Seminar Rooms','SR 9    •    SR 10    •    SR 11',-24.32,y,-30.481,3.691,.536,PI/2+.13);
   r.buttonSign('Active Learning Room','UNIVERSITY TOWN',-4.675,y,-64.868,3.681,.624)
  }
 }
 function courtyard(t,r){
  const outer=[[-18.03,-7.303],[-22.34,-11.281],[-23.974,-15.653],[-26.88,-18.288],[-34.676,-21.51],[-39.282,-49.431],[-32.537,-71.113],[-18.004,-99.722],[6.503,-85.437],[5.505,-64.381],[9.272,-59.328],[32.848,-28.83],[21.077,-17.566],[15.949,-14.784],[14.724,-10.318],[13.988,-8.981],[-15.833,-9.545]];
  const tree=arc(-4.22,-28.16,10.658,10.976,7.82,9);
  const bush=arc(-14.283,-55.777,8.691,7.919,6.718,8);
  const stairs=boxRing(-3.58,-15.478,6.238,-11.941);
  const base=arc(-1.624,-20.728,20.819,21.114,6.866);
  plate(t,base,[],L-.027,.364,0xccb99e,0x90948d);
  plate(t,outer,[tree,bush,stairs,boxRing(-21.866,-31.066,-18.339,-26.735)],M-.018,.326,0xc9bcb1,0xe5e1d8);
  plate(t,outer,[tree,bush],H-.069,.319,0xb5afa6,0xdedbd6);
  const crown=inset(outer,1.013,-4,-51);
  plate(t,crown,[inset(tree,.939,-4.22,-28.16),inset(bush,.958,-14.283,-55.777)],14.443,.597,0x87a15f,0xdedcdb);
  walkPlate(t,bush,-1.72,M-.029,0xb4afa4,0xae997b,0x9a8879);
  walkPlate(t,t.ring(-14.283,-55.777,5.264,39),M-.126,M+.312,0x7c725f,0x62803e,0x84715e);
  for(const ps of [tree,bush]){
   rail(r,ps,M,true);
   rail(r,ps,H,true);
   edges(ps,(u,v,w,rot,x,z,X,Z)=>{
    line(r,[x,z],[X,Z],H-.224,.184,.124,0x737978);
    line(r,[x,z],[X,Z],M,.439,.146,white);
    for(let i=0;i<Math.ceil(w/2.371);i++){
     const a=i/Math.ceil(w/2.371);
     if(a===0&&w<2)continue;
     t.post(lerp(x,X,a),14.881,lerp(z,Z,a),.031,.925,ash)
    }
   });
   t.belt(ps,ps,15.291,15.355,sea)
  }
  rail(r,[stairs[1],stairs[0],stairs[3],stairs[2]],M);
  steps(r,-3.513,-13.708,6.293,-13.708,L-.027,M-.018,3.429,30,true,0xc6673b);
  // Leave the west entrance open from the drop-off to both stairs.
  for(let [x,z]of [[-16.509,-14.378],[-17.648,-23.637],[-17.57,-33.277],[-18.928,-42.196],[7.878,-18.813],[7.898,-27.895],[7.665,-36.857],[3.685,-45.367],[-3.207,-46.378],[-3.194,-56.412],[-27.919,-58.005],[-25.769,-46.845],[-27.371,-53.24],[-14.882,-66.049]]){
   t.post(x,6.698,z,.284,14.394,white);
   t.post(x,M+.231,z,.293,.462,ash)
  }
  r.buttonSign('Learning Cafe   ↑','TOWN GREEN    /    RADIO PULZE',.017,2.918,-10.985,3.746,.476,PI);
  r.buttonSign('The Study   ↗','LEVEL  2    /    AUDITORIUM',-5.996,2.694,-11.664,3.46,.512,PI);
  r.buttonSign('Ngee Ann Kongsi   →','THE STUDY   ↑',9.532,M+2.67,-11.024,3.267,.51,PI);
  r.buttonSign('ERC   /   LEVEL  2','SEMINAR ROOMS     ↑     SCALE',4.219,M+2.646,-17.19,3.379,.638);
  backRooms(t,r)
 }
 // Membrane of long timber boards separated by narrow dark joints.
 // Contacts sample the very same section used for the rippled seat top.
 function rise(u,v){
  const a=Math.atan2(v,u),d=Math.hypot(u,v);
  const eased=x=>{let q=clamp(x,0,1);return q*q*(3-2*q)};
  const low=.658+.337*Math.cos(a+.523);
  const lip=4.417+1.166*Math.sin(a-.323);
  const climb=eased((d-2.09)/(lip-2.09));
  const side=eased((d-lip)/(.866+1.792*eased(.519-.776*Math.cos(a-.15))));
  const bench=.14+.173*Math.cos(a-.12);
  return L+.015+climb*(1.-side)*(.184+low*.983)+.226*(1.-eased((d-2.267)/1.071))+Math.max(0,bench)*.073*eased(8.-d)
 }
 function loopGeometry(){
  const f=[],pos=[],uv=[],sections=144,rows=49;
  for(let i=0;i<=sections;i++)for(let j=0;j<=rows;j++){
   const t=tau*i/sections,d=lerp(2.072,8.948,j/rows);
   const u=d*Math.cos(t),v=d*Math.sin(t);
   pos.push(-4.22+u,rise(u,v),-28.16+v*1.011);
   uv.push(i/sections,j/rows);
   if(i&&j){
    let n=i*(rows+1)+j,m=n-rows-1;
    f.push(m-1,n-1,n,n,m,m-1)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(f);g.computeVertexNormals();return g
 }
 function woodDeck(t,r){
  const X=-4.22,Z=-28.16,y=L+.015,grey=0x716259;
  r.part('loop',0,0,0,1,1,1,0xb17c57);
  const pit=t.ring(X,Z,2.105,48,1.011),pad=t.ring(X,Z,8.948,88,1.011);
  walkPlate(t,pit,L-.133,L+.368,0x926139,0x655439,grey,false);
  t.belt(pit,pit,L+.266,L+.477,0x966848);
  const plateY=t.base;
  addShape(pad.map(p=>t.pt(...p)),t.base+L-.11,t.base+L+1.939,(x,z)=>{
   const u=(x-t.x)*t.c+(z-t.z)*t.s-X,v=((z-t.z)*t.c-(x-t.x)*t.s-Z)/1.011;
   return plateY+rise(u,v)
  });
  // Narrow return down to the rest of the deck. Skip the flight landing.
  const shade=0xae7352,outer=t.ring(X,Z,8.956,144,1.011);
  t.belt(outer,outer,L-.03,y,0x86694e);
  r.floor(X,-17.92,22.34,2.388,L-.006,.108,shade,'coffee');
  for(let k of [-1,1])r.floor(X+k*10.08,-28.197,2.11,18.49,L-.004,.097,shade,'coffee');
  r.floor(X,-38.614,22.34,2.581,L-.003,.094,shade,'coffee');
  for(let j=0;j<43;j++){
   const a=j*2.39997,v=1.671-.278*Math.cos(j*.418);
   r.part('round',X+Math.cos(a)*v,L+.479,Z+Math.sin(a)*v,.18+.042*Math.cos(j),.291+.133*Math.sin(a),.18,[0x789536,0x758846,0x506936,0x436334][j%4],a,.42,.293)
  }
  for(const [a,b]of [[.336,1.019],[1.88,2.527],[3.731,4.937]]){
   let last=null;
   for(let j=0;j<=10;j++){
    const h=lerp(a,b,j/10),u=2.202*Math.cos(h),v=2.202*Math.sin(h);
    const p=[X+u,L+.689,Z+v*1.011];
    if(j%3===0)r.round(p[0],L+.552,p[2],.019,.289,ash);
    if(last)r.beam(last,p,.034,ash);
    last=p
   }
  }
  for(let a of [.145,.631,1.622,2.309,3.286,4.721,5.396]){
   const d=4.417+1.166*Math.sin(a-.323),u=d*Math.cos(a),v=d*Math.sin(a),h=rise(u,v);
   r.action(X+u,h-.162,Z+v*1.011,1.781,'树下歇一会',()=>Venues.sit(r.v(X+u,h+.931,Z+v*1.011),t.angle+a+PI*.5,true),.302,.313)
  }
  // Panelled wall and window bays retain the higher ground to the north.
  r.wall(-3.679,-40.251,28.761,.377,L,4.616,0xbcb9ac);
  r.wall(-19.11,-35.584,.512,9.057,L,4.622,0x928977);
  r.wall(-19.335,-25.045,.512,3.389,L,4.622,0x928977);
  for(let j=0;j<59;j++)r.wood(-17.836+.486*j,2.366,-40.034,.037,4.295,.061,0x988a7c);
  for(let j=0;j<4;j++){
   const u=-13.923+6.754*j;
   r.box(u,1.617,-39.983,2.17,2.907,.089,0x4d5450);
   for(let k of [-1,1]){
    r.box(u+k*.493,1.562,-39.917,.943,2.744,.049,0x797d73);
    r.box(u+k*.112,1.32,-39.869,.038,.459,.064,ash)
   }
   r.lamp(u,3.273,-39.804,.461,.116,.073,0xc0ffae)
  }
  r.wood(-5.17,.393,-38.948,24.848,.591,1.329,0x825e42);
  r.hit(-5.17,.153,-38.948,24.848,.558,1.329);
  for(let i=-3;i<=3;i++){
   let x=-4.435+3.667*i;
   r.lamp(x,4.649,-39.62,.152,.032,.151);
   r.lamp(x,4.645,-16.384,.152,.046,.156)
  }
  // Two lighter branch systems join the old central stem well below
  // the upper canopy. Their shadows carry through the circular openings.
  for(let j=0;j<7;j++){
   const a=j*2.398,c=Math.cos(a),s=Math.sin(a),h=4.142+(j%3)*1.467;
   const A=[X+.262*c,1.69+.312*(j%4),Z+.155*s],B=[X+1.419*c,h,Z+1.418*s],C=[X+4.671*c,h+1.862,Z+4.34*s];
   const arm=(p,q,w)=>{
    let mid=new V(...p).lerp(new V(...q),.5),d=new V(...p).sub(new V(...q));
    let m=new T.Quaternion().setFromUnitVectors(new V(0,-1,0),d.clone().normalize());
    r.part('bark',mid.x,mid.y,mid.z,w,d.length()+w*.96,w*.922,j%2?0x523c2e:0x604533,m)
   };
   arm(A,B,.197);arm(B,C,.114);
   arm(C,[C[0]-.79*s,C[1]+1.576,C[2]+1.111*c],.066);
   arm(B,[B[0]+.319*s,h+3.666,B[2]-.667*c],.122)
  }
 }
 function garden(k){
  const t=k.site(-294.23,-837.47,.194),y=anchor();
  const state=k.garden.state;
  for(let j=0;j<15;j++){
   const a=j*tau/15;
   let [x,z]=t.pt(-4.22+1.317*Math.cos(a),-28.16+1.319*Math.sin(a));
   k.garden.add('fern',x,y+.632,z,1.392,.621,1.131,j%2?0x617832:0x86a63b,j)
  }
  for(let j=0;j<11;j++){
   let [x,z]=t.pt(-16.536+2.264*j,-38.961);
   k.garden.add('sedge',x,y+.619,z,2.274,.624,1.169,j%2?0x578641:0x92ab45,t.angle)
  }
  for(let j=0;j<29;j++){
   let a=tau*j/29,[x,z]=t.pt(-14.283+4.814*Math.cos(a),-55.777+4.971*Math.sin(a));
   k.garden.add('sedge',x,y+M+.394,z,1.589,.8,1.547,j%2?0x7d9245:0x62763e,t.angle+a)
  }
  k.garden.state=state
 }
 function west(t,r){
  const y=L-.022,x=-18.301,z=-28.91,h=M-.018;
  const graphite=0x36393b;
  // Return the charcoal wall towards the taxi loop. The lower openings
  // frame the timber bowl and the burnt-orange stairs beyond.
  plate(t,[[-17.36,-17.513],[-22.683,-16.485],[-26.377,-11.318],[-26.036,-4.866],[-19.28,.772],[-14.587,-1.106],[-15.724,-10.572]],[],y-.031,.414,0xc9b899,0xbab39e);
  r.floor(-18.317,-29.526,5.792,20.613,L-.016,.093,0xaa9c88,'tile');
  r.floor(-15.226,-26.73,4.13,17.918,L-.014,.059,0xa59887,'tile');
  r.wall(-19.965,-19.511,.44,6.935,y-.78,5.19,0xd2c6ad);
  r.wall(-24.723,-18.432,9.974,4.23,y-.795,5.181,graphite);
  r.wall(-29.634,-18.079,.373,4.569,y-.747,5.164,0xd6d1bf);
  for(let j=0;j<32;j++)r.box(-29.275+j*.296,2.18,-16.277,.015,4.516,.062,j%8?0x444243:0x272525);
  r.label('Education Resource Centre',-24.08,2.17,-16.172,4.39,.404,0,'#eedec4',null,'','Arial');
  r.label('8   COLLEGE   AVENUE   WEST',-22.703,1.833,-16.163,1.624,.104,0,'#ecd7bb');
  // Continuous west sweep and recessed horizontal rail.
  const canopy=[[-19.106,-20.642],[-33.93,-20.244],[-32.661,-18.707],[-29.63,-17.276],[-25.29,-15.185],[-23.336,-14.056],[-21.984,-12.664],[-21.314,-10.905],[-20.749,-6.139],[-19.95,-3.727],[-18.346,-1.814],[-16.663,-1.185],[-16.51,-7.948]];
  plate(t,canopy,[],M-.037,.587,0xb6b9b4,0xd3cdc4,0xeeeeeb);
  rail(r,canopy.slice(1,-1),M-.037);
  for(let j of [-1,1]){
   r.wall(x-1.919,z+j*2.081,3.846,.226,y,9.584,0xd6c9b4);
   r.box(x-.218,y+4.714,z+j*1.873,.313,9.608,.167,0xcec9bd)
  }
  r.wall(x-3.497,z,.275,4.181,y,9.597,0xe1dcd4);
  r.wall(x-.125,z,.257,4.053,y+3.242,h-y-3.165,0xded9cb);
  r.wall(x-.125,z,.256,4.066,h+3.261,1.233,0xded9cb);
  for(let p of [y,h]){
   
   r.lamp(x+.562,p+3.573,z,.194,.044,2.884);
   r.box(x+.553,p+3.655,z,1.459,.134,4.46,0xded2c3);
   r.print.sign('ERC',x+.312,p+1.892,z+1.486,.568,.359,PI/2,'#3f3e39','#fff0d7','LIFT');
   r.buttonSign('ERC   /   '+(p===h?'L2':'L1'),p===h?'THE STUDY   →':'LEARNING CAFE   →',x+.855,p+3.11,z,2.453,.467,PI/2)
  }
  new GalleryLift(r,x,z,-PI/2,'ERC',['L1','L2'],[y,h],[2.669,2.589],[1.069,1.454]);
  // The western gallery becomes an informal learning area. Keep the lane
  // beside the void and both lift thresholds clear for the foot controller.
  for(let [i,v] of [-35.168,-39.14,-42.976].entries()){
   for(let deck of [h,H-.069]){
    const u=-20.868;
    r.deck=deck;r.station(u,v,2.786,true);
    r.lamp(u,deck+3.968,v,3.943,.066,.084);
    r.lamp(u,deck+3.984,v+.868,3.943,.054,.051);
    r.box(u,deck+3.994,v,4.012,.096,.186,sea);
    r.box(u,deck+4.007,v+.868,4.012,.087,.192,sea);
    if(i===1){
     r.wood(u+.012,deck+1.091,v,.544,.04,.281,ash);
     r.round(u-.563,deck+1.198,v,.054,.294,sea)
    }
   }
  }
  // The overhead signs share the same typeface in both directions.
  r.buttonSign('Lift  ↑','ERC    /    L1   –   L2',-17.959,3.116,-19.502,2.063,.524);
  r.buttonSign('The Study    →','NGEE ANN KONGSI AUDITORIUM   ↑',-17.613,M+2.541,-21.32,3.011,.594,PI);
  for(let v of [-32.162,-25.838,-18.423]){
   r.lamp(-17.135,4.637,v,1.261,.035,.12,lamp);
   r.lamp(-17.178,9.283,v,1.256,.049,.113,lamp);
   r.lamp(-17.178,13.828,v,1.256,.049,.113,lamp)
  }
 }
 function exhibits(t,r){
  // The wayfinding diagram is drawn from this model, with its two open
  // courts. It deliberately uses broad directions, not an emergency map.
  const blue='#233f57',cream='#efe5cd';
  const map=(c,w,h)=>{
   c.fillStyle=blue;c.fillRect(0,0,w,h);
   c.fillStyle=cream;c.font='600 35px Arial';c.fillText('ERC     /     2',22,52);
   c.save();c.translate(w*.53,361);c.rotate(-.194);c.scale(4.321,4.321);c.translate(0,12);
   const pod=(a,b,x,z,rc,color='#e3d7c4')=>{
    c.fillStyle=color;c.beginPath();c.roundRect(a,b,x,z,rc);c.fill()
   };
   pod(-31,-72,48,71,12,'#7299a4');
   pod(-26,-65,20,18,8,blue);pod(-16,-39,23,23,8,blue);
   pod(-18,-10,28,12,4,'#f2a05a');pod(7,-18,12,23,4,'#988371');
   pod(19,-16,25,26,4);pod(25,-10,13,15,2,'#d57d5f');
   pod(-33,-45,9,24,3);pod(8,-57,15,33,4);
   c.strokeStyle='#fff1ce';c.lineWidth=1.17;c.setLineDash([1.84,1.18]);c.beginPath();
   c.moveTo(-2,-11);c.lineTo(12,-10);c.lineTo(12,-5);c.lineTo(23,-5);c.stroke();c.restore();
   c.font='600 21px Arial';
   for(let [i,n]of ['The Study','Ngee Ann Kongsi Auditorium','Seminar Rooms','Rain tree courts'].entries()){
    c.fillStyle=['#f2a05a','#d57d5f','#e3d7c4','#7299a4'][i];c.fillRect(24,497+i*31,17,17);
    c.fillStyle=cream;c.fillText(n,56,512+i*31)
   }
  };
  const y=M+.019;
  for(let [x,z,dir]of [[2.638,-9.796,PI],[9.653,-4.162,PI/2]]){
   r.box(x,y+1.572,z,1.607,2.301,.102,navy,dir);
   r.graphic('town-map',426,644,map,x+.061*Math.sin(dir),y+1.636,z+.061*Math.cos(dir),1.398,2.124,dir)
  }
  // Silver cap, a row of bulletin frames and a shallow display sill.
  r.box(-3.633,y+.199,-9.805,25.616,.371,.164,0x855043);
  r.box(-3.633,y+2.941,-9.799,25.617,.287,.209,0xb28a74);
  for(let j=0;j<22;j++){
   let x=-15.646+j*1.158;
   r.box(x,y+1.642,-9.744,.018,2.632,.038,0x783522);
   if(j%4===0)r.lamp(x+.434,y+2.719,-9.833,1.215,.043,.112,lamp)
  }
  for(let [x,title,sub,col]of [
   [-11.673,'01   /   IDEAS','STUDENT PROJECTS','#2f485a'],[-9.69,'02   /   READ','THE STUDY','#b95b3e'],
   [-7.71,'03   /   CREATE','DESIGN AND ENGINEERING','#77535e'],[-5.731,'04   /   MEET','THE COMMONS','#307573']]){
   r.wood(x,y+1.693,-9.836,1.647,1.679,.099,0xc0a180);
   r.print.sign(title,x,y+1.693,-9.898,1.547,1.576,PI,col,'#ffeed4',sub,.316);
   for(let j=0;j<6;j++)r.box(x-.572+j*.223,y+1.468,-9.914,.208,.031,.014,0xceb078);
   r.box(x,y+.827,-9.892,1.58,.052,.316,ash)
  }
  r.buttonSign('The Study   ←','QUIET    /    LEVEL  2',9.748,M+2.431,-.448,2.133,.431);
  for(let x of [-15.346,-12.616,-9.886]){
   r.wood(x,M+.462,1.171,2.272,.124,.571,0x9a6b43);
   r.hit(x,M,1.17,2.28,.518,.574);
   for(let s of [-1,1])r.box(x+.902*s,M+.217,1.168,.156,.431,.491,sea);
   r.action(x,M,1.272,1.585,'长廊坐一会',()=>Venues.sit(r.v(x,M+1.317,1.201),t.angle+PI,true))
  }
  // Grid-jointed landing, a planted crescent and tree grate at the west
  // drop-off. Only the space behind the actual kerb receives a raised deck.
  plate(t,[[-34.161,-17.781],[-28.716,-16.955],[-22.487,-16.856],[-22.251,-13.336],[-23.561,-10.099],[-27.661,-13.213],[-33.997,-14.492]],[],.156,.624,0xb7a78d,ash);
  const ring=t.ring(-23.052,-12.237,1.122,32,.776);
  t.belt(ring,ring,.055,.237,0x988474);t.cap(ring,.242,0x453a2d);
  for(let j=0;j<15;j++){
   let a=j*PI/15,x=-23.052+.726*Math.cos(a),z=-12.237+.564*Math.sin(a);
   r.box(x,.241,z,.431,.041,.043,ash,-a)
  }
  for(let j=-1;j<=1;j++){
   const x=-16.987;
   r.lamp(x,4.259,-13.19+j*1.49,1.293,.057,.122)
  }
  for(let i=0;i<7;i++){
   const x=-17.24+i*2.151;
   r.lamp(x,8.716,-14.186,1.582,.036,.09);
   r.box(x,8.931,-14.186,.03,.451,.031,sea)
  }
 }
 function erc(t){
  const r=new Learning(t,'ERC · Learning Cafe & The Study',226,0,-9,L);
  r.viewBounds=[0,6.2,-24.2,35,41.7];
  frontage(t,r);coffeeshop(r);readers(r);upper(r);courtyard(t,r);woodDeck(t,r);west(t,r);exhibits(t,r);
  r.finish()
 }
 return {auditorium,erc,trees,trim,garden,Atrium,glazing,edges,arc,rail,plate,steps,line,cup,laptop}
})();
