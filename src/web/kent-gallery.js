'use strict';
// NUS Central Library. Align the reading wing to the mapped column grid.
// +z points to the Forum, +x towards the park and -x towards Kent Ridge
// Crescent. Only the BookBridge shelf length / height and 3.1 m bay are
// published dimensions. The tiers, circulation and displays are interpretive.
const KentGallery=(()=>{
 const {glazing,rail,steps,plate,line,arc,laptop,cup}=EducationCentre;
 const X=-271,Z=160.5,A=.327,c=Math.cos(A),sn=Math.sin(A),Y=26.646;
 const L=.151,B=4.197,C=8.274,D4=12.416,E=16.557,F=20.647,R=24.931;
 const floors=[L,B,C,D4,E,F];
 const white=0xedede6,stone=0xcac8bc,plaster=0xe3e1d9,ash=0x939995,ink=0x303739,
  iron=0x424946,coal=0x252526,bronze=0x88573a,brass=0xb78554,copper=0x834527,
  timber=0xc7915f,teak=0x915737,oak=0xc79b6c,navy=0x1a3145,blue=0x386478;
 const prepared=new WeakSet();
 const rot=Math.PI/2;
 const box=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
 const local=(x,z)=>[(x-X)*c+(z-Z)*sn,(z-Z)*c-(x-X)*sn];
 const toWorld=(x,z)=>[X+x*c-z*sn,Z+x*sn+z*c];
 function level(map){
  if(map.k!=='nus'||prepared.has(map))return;
  prepared.add(map);
  const n=map.g,step=map.r*2/(n-1);
  for(let j=0;j<n;j++){
   let z=step*j-map.r;
   if(z<45||z>261)continue;
   for(let i=0;i<n;i++){
    let x=step*i-map.r;
    if(x< -360||x> -189)continue;
    const [u,v]=local(x,z),k=i+j*n;
    // Keep the original approach and changing bus-stop grade. Resolve
    // that grade with the steps and side landings, not by raising the road.
    const edge=Math.min((u+39.637)/13,(58-u)/20,(v+67)/36,(84-v)/25);
    if(edge<=0)continue;
    let q=clamp(edge,0,1),h=map.ht[k]*.1;
    const near=lerp(Y-.07,Y-.517,clamp((Math.abs(u)-22)/21,0,1));
    const aim=u< -23.69?Math.min(h,near):near;
    const t=clamp((u+27.461)/10.44,.0,1.);
    const base=lerp(Math.min(h,aim),aim,t*t*(3-2*t));
    map.ht[k]=Math.round(10*lerp(h,base,q*q*(3-2*q)))
   }
  }
 }
 function open(x,z){
  if(D.k!=='nus'||x< -337||x> -206||z<92||z>239)return false;
  const [u,v]=local(x,z);
  return u> -36.387&&u<36.791&&v> -45.297&&v<56.592||u> -54.062&&u< -26&&v>27&&v<48.865
 }
 class Room extends EducationCentre.Atrium{
  constructor(s,title,bound,x,z,lo){
   super(s,title,bound,x,z,lo);
   this.uid=3571+Math.round(lo*12)
  }
  recipe(){return 'clb3'}
  contains(p){
   return p.x> -26.491&&p.x<25.14&&p.z> -31.44&&p.z<50.87&&p.y>=this.levelY&&p.y<this.levelY+4.111
  }
  geometry(k){
   if(k==='scoop')return scoop();
   if(k==='drum')return new T.CylinderGeometry(1,1,1,34);
   if(k==='lens')return new T.SphereGeometry(1,16,11);
   if(k==='hoop')return new T.TorusGeometry(1,.032,5,36);
   if(k==='soft'){
    // Rounded shell for the low circular lounge chairs.
    const outline=new T.Shape();
    outline.moveTo(-.37,-.5);outline.lineTo(.37,-.5);outline.quadraticCurveTo(.5,-.5,.5,-.37);
    outline.lineTo(.5,.37);outline.quadraticCurveTo(.5,.5,.37,.5);
    outline.lineTo(-.37,.5);outline.quadraticCurveTo(-.5,.5,-.5,.37);
    outline.lineTo(-.5,-.37);outline.quadraticCurveTo(-.5,-.5,-.37,-.5);
    return new T.ExtrudeGeometry(outline,{depth:.854,bevelThickness:.073,bevelSize:.034,bevelSegments:2,curveSegments:3}).translate(0,0,-.427).rotateX(-rot)
   }
   return null
  }
  surface(k){
   if(k==='archive')return new T.MeshStandardMaterial({map:this.rare,emissiveMap:this.rare,roughness:.871,emissive:0xfac68b,emissiveIntensity:.803,envMapIntensity:.165});
   if(k==='spines')return new T.MeshStandardMaterial({map:this.spines,roughness:.866,envMapIntensity:.206,emissiveMap:this.spines,emissive:0xfff2df,emissiveIntensity:.47});
   return super.surface(k)
  }
  grain(k){
   if(k==='soft'||k==='scoop'||k==='lens')return `
    vec2 uv0=vec2(roomPos.x+roomPos.z*.719,roomPos.y+roomPos.z*.567);
    float f=texture2D(roomSurface,uv0*1.716).r;
    diffuseColor.rgb*=.862+f*.608+sin(uv0.x*548.)*.056;
   `;
   if(k==='slab')return `
    vec2 q=roomPos.xz/vec2(1.079,.807);
    vec2 cell=abs(fract(q+.5)-.5);
    vec2 grout=(1.-smoothstep(vec2(.0),.0038+.72*fwidth(q),cell))*min(vec2(1.),.3/(.001+fwidth(q)));
    float b=texture2D(roomSurface,q*.216).g;
    float s=fract(sin(dot(floor(q+.5),vec2(53.77,133.71)))*4525.17);
    diffuseColor.rgb*=.853+.42*b+.053*s-.136*max(grout.x,grout.y);
   `;
   if(k==='carpet')return `
    vec2 q=roomPos.xz;
    float idx=floor(2.*q.y)+floor(2.*q.x)*2.;
    float block=fract(sin(idx*71.73)*3164.54);
    vec2 grain=mix(q.xy,q.yx,step(.461,block))*vec2(2.77,.174);
    float a=texture2D(roomSurface,grain).r;
    float b=fract(sin(floor(grain.x*31.)+idx)*1828.37);
    diffuseColor.rgb*=.663+a*.858+.129*block+.181*b/(1.+6.*fwidth(grain.x));
    diffuseColor.rgb+=vec3(.047,.039,.007)*smoothstep(.792,.931,b*block);
   `;
   if(k==='lining')return `
    vec2 q=roomPos.xz/.61;
    vec2 seam=abs(fract(q+.5)-.5);
    vec2 aa=fwidth(q);
    float line=1.-smoothstep(.0,.009+length(aa)*.672,min(seam.x,seam.y));
    float tint=texture2D(roomSurface,q*.32).r;
    diffuseColor.rgb*=.92+.193*tint-.211*line;
   `;
   if(k==='oak')return `
    float fibre=texture2D(roomSurface,vec2(roomPos.x*.188+roomPos.y*.029,roomPos.y*1.6+roomPos.z*1.817)).r;
    float layers=abs(fract(roomPos.y*82.)-.5);
    float band=1.-smoothstep(.004,.088+fwidth(roomPos.y)*2.,layers);
    diffuseColor.rgb*=.672+3.281*fibre-band*.211;
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec2 rel=roomPos.xz-cdeOrigin.xz;
    float h=roomPos.y-cdeOrigin.y;
    vec2 st=.5+vec2(rel.x/51.2,-rel.y/102.4);
    float fall=smoothstep(.0,.033,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
    float foot=1.-smoothstep(.0,.534,abs(h));
    float AO=mix(1.,texture2D(shadeLow,st).r,fall*foot);
    float gl=1.-smoothstep(1.14,4.23,abs(roomPos.z-30.449));
    gl*=smoothstep(2.7,4.72,roomPos.y)*(1.-smoothstep(6.31,7.31,roomPos.y));
    float edge=smoothstep(16.,26.,abs(roomPos.x));
    float front=smoothstep(23.,34.,roomPos.z);
    float daylight=(1.-insideNight)*(.744+.186*insideGold);
    float pool=.464+.244*cos(roomPos.x*2.451)+.246*cos(roomPos.z*1.817);
    float porch=smoothstep(32.451,33.07,roomPos.z)*(1.-smoothstep(7.14,8.194,roomPos.y));
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 warm=vec3(1.,.826,.603),cold=mix(vec3(.745,.853,.964),warm,insideGold);
    vec3 light=mix(vec3(.878,.846,.811),cold,.19+.31*edge+.312*porch);
    light*=.45+.219*pool+.384*daylight*max(edge,front);
    light*=1.-.725*insideNight*porch;
    light+=warm*gl*(.334+.227*pool);
    light*=.638+.31*abs(n.y)+.117*max(n.x*.878+n.z*.49,.0);
    outgoingLight=(outgoingLight*(.304+.426*porch)+diffuseColor.rgb*light)*(.204+.796*AO);
    ${k==='oak'?`
     float aisle=abs(roomPos.z-30.159);
     float deep=1.-smoothstep(.018,.335,abs(aisle-1.307));
     float module=abs(fract(roomPos.x/3.1)-.5);
     float upright=1.-smoothstep(.0,.147,min(module,.5-module));
     float lit=1.-smoothstep(.0,.178,abs(aisle-.95));
     outgoingLight*=vec3(.768,.588,.426)*(.92-.43*deep-.157*upright+.174*lit)*(.734+.322*max(0.,n.y));
     outgoingLight+=vec3(.052,.027,.012)*lit;
    `:''}
    ${k==='slab'?`
     float reflection=.73+.27*cos(roomPos.x*3.1+roomPos.z*1.241);
     float stripe=exp(-.652*abs(roomPos.z-30.296));
     outgoingLight+=vec3(.059,.051,.041)*AO*pow(pool,2.)+vec3(.261,.132,.046)*stripe*reflection*AO;
    `:''}
    ${k==='lining'?'outgoingLight+=vec3(.097,.086,.076)*pool;':''}
   `
  }
  // Use one local shade mask per level, including the mezzanine. The
  // upper floors are separate instanced groups with their own origins.
  shade(x,y,z,...rest){super.shade(x,0,z,...rest)}
  lit(x,y,z,w,d,c){this.lamp(x,y,z,w,.046,d,c)}
  frame(x,z,w,d,y,h,col=white,type='stone'){this.wall(x,z,w,d,y,h,col,type)}
 }
 // The Rare Books Collection is behind glass over the Forum. Visitors
 // to the game get a virtual tour, as in the Library's online tour.
 function bindings(r){
  const g=canvas(2048,512);
  const palette=['#3f271c','#744733','#1c2727','#713823','#a1774b','#512b26','#291e1b','#483530','#403e2d','#231c22','#854238','#ad8b5a','#231e19','#ab6a37'];
  const words=['ALMANAC','FLORA','ATLAS','HISTORY','MALAYA','SINGAPORE','NATURE','JOURNAL','NOTES','BOTANY'];
  const pick=a=>a[Math.floor(a.length*r.rand())];
  g.fillStyle='#1e1610';g.fillRect(0,0,2048,512);
  for(let x=0;x<2048;){
   const w=Math.ceil(34+68*r.rand()),h=Math.round(402+110*r.rand()),y=512-h;
   g.fillStyle=pick(palette);g.fillRect(x,y,w,h);
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
   const l=g.createLinearGradient(0,0,w,0);
   for(let [k,col]of [[0,'#100802e6'],[.114,'#36160774'],[.19,'#ffdb9274'],[.373,'#f8d79222'],[.712,'#2e170d22'],[1,'#100703cc']])l.addColorStop(k,col);
   g.fillStyle=l;g.fillRect(0,0,w,h);
   for(let j=0;j<112;j++){
    g.fillStyle=j%2?'#e3c27c2b':'#17090456';g.fillRect(w*r.rand(),h*r.rand(),1+4*r.rand(),1+9*r.rand())
   }
   if(w>44){
    const label=pick(['#2a1716','#351411','#17241c','#dbc188','#602218']);
    g.fillStyle=label;g.fillRect(5,74,w-10,136);
    g.textAlign='center';g.fillStyle=label==='#dbc188'?'#3b2923':'#f5d683';
    g.font='bold '+Math.round(w*.187)+'px Georgia';
    g.fillText(pick(words),w/2,110,w-12);g.fillText(pick(['VOL. II','V','III','I','IV']),w/2,143,w-15);
    g.font=Math.round(w*.173)+'px Georgia';g.fillText('✦',w/2,179)
   }
   g.fillStyle='#f8c567';g.globalAlpha=.69;
   for(let v of [14,19,46,51,215,219,h-58,h-52,h-16])g.fillRect(4,v,w-8,r.rand()*2.5+1);
   g.fillStyle='#eae4d6';if(r.rand()>.491)g.fillRect(7,h-111,w-14,42);
   g.restore();x+=w+1
  }
  const out=texture(g);out.anisotropy=4;return out
 }
 function exhibit(j){
  const info=[
   ['BookBridge　/　珍本书墙','架起一座书桥','长 31 米的木构件沿大厅立面排成十跨。走到两排书架之间，能看到层板之间的开口。阳光从这里穿进来，白天站在大厅也能看见珍本的书脊。'],
   ['装帧　/　书背','观察一册精装书','横向的凸起与烫金细线勾勒出书背。深色皮面在低角度的光线下显出纹理，书名通常落在靠近上端的书签框里。这里展示的是示意装帧。'],
   ['建筑　/　木材','圆角与层板','近看书架端部，能看到不同方向的木层压在一起，边缘打磨成圆弧。这种做法让一道细长的书架也能成为入口上方醒目的建筑构件。']
  ][j];
  if(!openPanel('kentCase',info[0],true))return;
  const title=document.createElement('h3'),p=document.createElement('p'),tip=document.createElement('p');
  title.textContent=info[1];p.textContent=info[2];tip.textContent='游戏内虚拟参观。实地书墙内部仅供工作人员进入。';
  p.style.cssText='line-height:1.8;margin:12px 0 16px';tip.className='streetTag';
  panel.append(title,p,tip);
  button(panel,'下一张展签',()=>exhibit((j+1)%3),'row streetActive');
  button(panel,'返回书廊',closePanel,'row')
 }
 function bridge(r){
  r.rare=bindings(r);
  const low=B+.213,mid=30.159,half=15.5;
  // Structural timber bays, radiused ends and paired cases with a clear
  // band at eye level. All the rare book spines share one small atlas.
  r.floor(0,mid,36.94,4.478,B,.371,0xa99571,'slab');
  r.shade(0,B,mid,30.91,2.491,.524,.756);
  for(let dir of [-1,1]){
   const z=mid+1.307*dir,edge=z-dir*.357;
   r.hit(0,B,z,31.05,2.32,.718);
   r.box(0,B+.114,z,30.868,.218,.638,0x69523b);
   for(let j=0;j<=5;j++){
    const h=low+j*.403;
    r.part('oak',0,h+.043,z,30.284,.085,.716,0xc18a53);
    for(let side of [-1,1]){
     r.part('drum',15.142*side,h+.043,z,.358,.085,.358,0xc08b53);
     for(let y of [.017,.038,.061])r.part('drum',15.142*side,h+y,z,.359,.003,.359,0x986a44)
    }
    for(let d of [1,-1]){
     r.part('oak',0,h+.042,z+d*.354,30.333,.081,.029,0xd6a269);
     r.lit(0,h-.008,z+d*.306,30.229,.028,0xffc77f)
    }
    if(j===5||j===2)continue;
    for(let i=0;i<10;i++)for(let k=0;k<3;k++){
     const x=-half+3.1*(i+(k+.5)/3),v=z+.0156*Math.cos(i+4*k+dir);
     let w=.992-(i===0&&k===0||i===9&&k===2?.176:0);
     let t=x+(i===0&&k===0?.092:i===9&&k===2?-.092:0);
     const gap=r.rand()>.742?.21:0,H=.229+.077*r.rand();
     r.part('archive',t-gap*.5,h+.085+H/2,v,w-gap,H,.461+r.rand()*.076,
      [0xfff4d9,0xd9c097,0xe3d8bc,0xf1ccc0][Math.floor(r.rand()*4)],r.rand()>.52?PI:0);
     if(k===1)r.part('oak',t,h+.239,z-dir*.202,.033,.347,.287,0xab7442);
     if(gap)for(let b=0;b<4;b++)r.wood(t+w*.5-gap*.5,h+.108+b*.054,v,gap-.01,.051,.387,0xb58452)
    }
   }
   for(let k of [-1,1]){
    r.part('oak',15.074*k,low+1.049,z,.121,2.095,.687,0xb37439);
    r.part('oak',14.978*k,low+1.042,z,.044,2.012,.603,0x825232)
   }
   for(let i=1;i<10;i++){
    const x=-half+i*3.1;
    r.part('oak',x,low+1.046,z,.086,2.086,.689,0xbc8651);
    r.part('oak',x,low+1.047,edge,.077,2.094,.036,0xd6af72)
   }
   r.wood(0,low+2.103,z,30.673,.045,.725,0xe5b071);
   r.wood(0,B+.068,edge,.03,.05,.021,ink);
   for(let i=0;i<15;i++){
    // Thin interruptions in the continuous light and the plinth.
    let x=(i-7)*2.017;
    r.lit(x,B+.048,edge-dir*.013,2.006,.036,0xffdfa0)
   }
  }
  for(let j=-73;j<=73;j++){
   const x=j*.246;
   r.box(x,B+3.411,mid,.076,.312,4.567,0xdfd8cb)
  }
  for(let dir of [-1,1]){
   r.lit(0,B+3.231,mid+.161*dir,35.896,.117,0xfff3cd);
   r.lit(0,B+.014,mid+.214*dir,31.256,.073,0xffe5be)
  }
  r.box(0,B+.012,mid,31.418,.019,.316,0x76604b);
  r.part('glass',0,B+1.711,32.15,36.88,3.349,.038,0xb3c3bf);
  r.hit(0,B,32.15,36.92,3.582,.109);
  rail(r,[[-18.392,32.19],[-18.392,29.161]],B);
  rail(r,[[18.384,32.19],[18.384,27.981],[-13.073,27.981]],B);
  for(let j=0;j<3;j++){
   const x=[.031,8.86,-12.386][j];
   r.action(x,B,mid-.145,3.678,'查看书墙展签',()=>exhibit(j),-.377,.559)
  }
  r.print.sign('BookBridge',-17.077,B+1.616,32.049,1.316,.555,PI,'#674329','#fff1d9','VIRTUAL TOUR');
  r.print.sign('RARE BOOKS',17.023,B+1.419,32.049,1.631,.586,PI,'#693c20','#fff8e1','NUS LIBRARIES')
 }
 const stairL=-12.829,stairR=-5.274,k0=2.277,k1=11.17,lx=-17.664,lz=14.206;
 const shaft=box(lx-1.654,lz-3.308,lx+1.652,lz+.029);
 const voids=[box(stairL,k0,stairR,k1),shaft];
 function band(r,x,z,w,d,h,th,col,k='stone'){r.panel(x,z,w,d,h-th,th,col,k)}
 function wall(r,x,z,w,d,y,h,col=plaster,kind='stone'){r.wall(x,z,w,d,y,h,col,kind)}
 function useLift(r){
  const lift=new GalleryLift(r,lx,lz,0,'CLB',['L1','L2','L3','L4','L5','L6'],floors,
   Array(6).fill(3.423),[-1.34,-.064,-.62,-.759,.141,-.74],[
    ['一层大厅','主入口、服务台、中央广场'],
    ['BookBridge','珍本书墙 · 虚拟参观'],
    ['讨论区','小组学习与讨论室'],
    ['数字学习空间','研讨室、项目室与外廊'],
    ['馆藏书架','书架、阅览桌和电话亭'],
    ['安静阅览区','窗边自习与高层景观']
   ]);
  for(let i=0;i<6;i++){
   const y=floors[i],high=floors[i+1]||R;
   for(let d of [-1,1])wall(r,lx+d*1.854,lz-1.57,.259,3.412,y,high-y,0x917f6f);
   wall(r,lx,lz-3.251,3.668,.19,y,high-y,0x85837c);
   r.box(lx,lerp(y+3.318,high,.5),lz-.035,4.036,high-y-3.316,.362,0xc7bbaa);
   r.print.sign('CLB   /   '+(i+1),lx+2.477,y+1.62,lz-.847,.793,.567,0,'#15324a','#ffe5bd','LIFT')
  }
  wall(r,-22.28,10.524,5.204,6.982,L,R-L,0xb2a28c);
  wall(r,-17.222,7.693,5.391,6.13,L,R-L,0xb4ada4);
  wall(r,-14.042,9.419,2.221,9.077,L,R-L,0xbbaa92);
  return lift
 }
 function stairs(r,j){
  const y=floors[j],top=floors[j+1],land=(y+top)/2,w=3.572,a=stairR-w*.5-.081,b=stairL+w*.5+.092,stop=k0+2.491;
  steps(r,a,k1,a,stop,y,land,w,13,true,0xb29a7d);
  steps(r,b,stop,b,k1,land,top,w,13,true,0xb29a7d);
  r.floor((a+b)*.5,k0+1.252,stairR-stairL,2.526,land,.259,0xb7a88b,'slab');
  rail(r,[[stairL+.068,stop],[stairL+.068,k0+.089],[stairR-.044,k0+.089],[stairR-.044,stop]],land);
  r.lit((a+b)/2,land-.268,k0+1.182,3.866,.173);
  // The landing ends in a solid edge at the outside of each storey.
  // The centre and upper return stay open for passengers in both directions.
  if(j>0)rail(r,[[stairL,k1-.13],[stairL,k0],[stairR,k0],[stairR,k1-.13]],y);
  if(j===4)rail(r,[[stairL,k1],[stairL,k0],[stairR,k0],[stairR,k1],[(a+b)*.5,k1]],top);
  r.box(-13.023,y+1.236,12.218,.32,2.456,.312,0xc9b6a2);
  r.print.sign('S6',-13.022,y+1.694,12.387,.379,.392,0,'#96663f','#f7eee4','L '+(j+1));
  r.print.sign('LEVEL  '+(j+2),-12.767,y+2.113,12.117,.765,.402,rot,'#204557','#fff4dc','STAIR 6');
  for(let k of [-1,1]){
   const x=(a+b)*.5+k*3.79;
   for(let z of [k0+.02,k1-.066])r.round(x,(y+top)*.5,z,.076,top-y,iron)
  }
 }
 function structure(s,r){
  // L1 and L3 share an 8 m hall. L2 has just the display bridge, a
  // connecting walkway over the lobby and the service core landing.
  const lobby=box(-27.538,-12.781,25.802,52.642);
  s.belt(lobby,lobby,-6.546,L-.008,0x8b8d83);
  r.floor(-.872,19.934,53.388,65.426,L,.479,0xbab5a9,'slab');
  const mezz=[[-25.424,-6.282],[-3.048,-6.282],[-3.048,17.866],[-13.128,17.866],[-13.128,27.983],[-18.454,27.983],[-18.454,18.322],[-25.424,18.322]];
  plate(s,mezz,voids,B,.31,0xb2aa9f,0xd0cec5,white);
  rail(r,[[-25.328,-6.24],[-3.082,-6.24],[-3.082,17.781],[-13.181,17.781],[-13.181,27.894]],B);
  rail(r,[[-25.262,-6.24],[-25.262,18.262],[-18.409,18.262],[-18.409,27.983]],B);
  // Keep public stair and lift voids physically open at every level.
  for(let j=2;j<6;j++){
   let y=floors[j];
   const ring=box(-27.395,-12.803,25.742,52.511);
   plate(s,ring,voids,y,.362,0xbcb7a9,0xd2d3c9,white);
   for(let d of [-1,1]){
    r.box(-.823,y-.187,19.853+d*32.68,53.765,.498,.24,0xf4f3eb);
    r.box(-.828+26.663*d,y-.186,19.881,.24,.486,65.724,0xf1f1e9)
   }
  }
  for(let j=0;j<5;j++)stairs(r,j);
  useLift(r);
  const south=box(-28.264,-13.048,26.628,53.442);
  plate(s,south,[],R,.406,0xa5aba9,white,white);
  for(let x of [-24.288,-17.186,-8.274,2.724,11.77,21.008]){
   for(let z of [-7.19,1.157,15.309,24.731]){
    if(x< -14&&z===15.309||x> -10&&x<8&&z>12||x===-8.274&&z===1.157)continue;
    if(z===24.731)continue;
    s.box(x,(L+R)/2,z,.497,R-L,.497,0xe7e9e5)
   }
  }
  bridge(r)
 }
 function letters(r){
  const x=.032,z=32.512;
  r.graphic('lib-sign',946,118,(g,w,h)=>{
   g.fillStyle='#2e3332';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#fafcfa';g.font='bold 78px Arial';g.textBaseline='middle';g.textAlign='center';
   g.shadowColor='#b4d7f1';for(let b of [17,8,3]){g.shadowBlur=b;g.fillText('CENTRAL  LIBRARY',w*.5,h*.505,w-49)}
  },x,L+3.083,z,5.967,.677,0)
 }
 function forumFace(s,r){
  const z=32.271;
  r.door(0,L,z,3.848,2.536,1,'CENTRAL LIBRARY','NUS   /   KENT RIDGE',true);
  r.box(0,L+3.203,z+.141,6.58,.911,.133,0x34342f);
  letters(r);
  const lo=L+3.638;
  for(let k of [-1,1]){
   // One long transom, bronze posts and smaller recessed glazing bars.
   r.box(11.714*k,3.988,z,17.172,.113,.227,0x744e35);
   glazing(r,[[k*3.369,z],[k*20.897,z]],L,lo,2.171,0x69503a,null,false);
   for(let i=0;i<11;i++){
    const x=k*(1.964+i*1.932);
    r.box(x,5.871,z+.033,.089,4.18,.127,i%2?0x61432b:0x865a32)
   }
   for(let x of [4.151,12.473,20.837]){
    s.box(k*x,(C+L)/2,z+.21,1.251,C-L,.805,0xecebe6);
    r.box(k*x,L+.134,z+.662,1.256,.272,.114,0xaaa69d)
   }
   for(let x of [1.996,2.055]){
    r.box(k*x,L+1.27,z+.134,.041,2.498,.071,0x886848);
    r.lit(k*x,L+2.271,z+.174,.051,.068,0xf6dbb6)
   }
   r.box(k*19.578,5.73,z,2.541,4.18,.161,0x9f947b);
   r.part('glass',k*19.578,5.713,z+.113,2.648,4.153,.084,0x6e7d81);
   r.part('glass',k*7.627,L+1.106,z+.056,6.312,.049,.053,0xc1d6ce);
   r.box(k*11.741,L+3.488,z+.046,17.188,.422,.157,0x734835);
   // Narrow entrance pedestals and planted tubs flank the through-way.
   for(let u of [2.432,2.823]){
    r.round(k*u,L+.641,z+1.159,.041,1.217,0x515756);
    r.round(k*u,L+.049,z+1.159,.163,.095,0x484d4d);
    r.box(k*u,L+1.27,z+1.159,.184,.176,.16,0x3f5858)
   }
   r.print.sign(k===1?'IN':'OUT',k*2.633,L+1.234,z+1.257,.566,.219,0,'#133949','#f3f0d7')
  }
  r.box(0,3.925,z,36.719,.516,.39,0x9a9d8d);
  r.box(0,7.41,z,37.608,.793,.37,0xada797);
  r.box(0,5.843,z+.055,.126,4.095,.131,bronze);
  r.box(0,6.789,z+.048,36.931,.091,.171,0x76513e);
  // Perpendicular paving bands lead out to the steps and Forum.
  for(let i=-32;i<=32;i++){
   const x=i*.744;
   r.box(x,L+.007,42.369,i%4===0?.307:i%2?.129:.219,.012,19.211,i%4===0?0x545654:0x8b8d88)
  }
  for(let z of [32.551,33.053,33.531])r.box(0,L+.021,z,4.259,.018,.319,0x7d817f);
  for(let i=-83;i<=83;i++){
   const x=i*.284;
   r.box(x,C-.637,39.167,.093,.367,16.127,0x565958);
   r.box(x,C-.821,39.167,.071,.024,16.124,0x898780);
   if(i%10===0)for(let j=0;j<4;j++)r.lit(x+.137,C-.828,33.561+j*3.629,.069,1.873)
  }
  for(let i of [1,-1]){
   r.box(21.834*i,L+1.911,32.336,1.145,3.813,.227,plaster);
   r.box(22.312*i,L+3.944,32.341,3.18,7.694,.239,plaster)
  }
 }
 // The top floors have deep horizontal brows and continuous railings.
 // Use simple concrete caps for the longer runs, then separate spindles.
 function bal(r,x,z,len,h,a=0){
  const s=Math.sin(a),c=Math.cos(a);
  const part=(y,w,d,col)=>r.box(x,h+y,z,len,w,d,col,-a);
  part(.094,.175,.171,0xd6d4ca);
  part(1.068,.049,.068,iron);
  part(.874,.023,.023,0x586060);
  let n=Math.max(2,Math.round(len/.222));
  for(let j=0;j<=n;j++){
   const u=(j/n-.5)*len;
   r.box(x+c*u,h+.578,z+s*u,j%5?.016:.038,.955,.037,0x53585a,-a)
  }
  r.hit(x,h,z,len,1.099,.108,false,a)
 }
 function joinery(r,ps,lo,hi,w=1.776,sill=true){
  glazing(r,ps,lo,hi,w,0x48392e,null,false);
  for(let i=1;i<ps.length;i++){
   const a=ps[i-1],b=ps[i];
   for(let y of [lo+.118,hi-.732,hi-.114])line(r,a,b,y,.07,.189,0x5a4332);
   if(sill)line(r,a,b,lo,.462,.182,0xc4bdb0)
  }
 }
 function entrance(r,x,y,z,side,sub){
  r.sideDoor(x,y,z,3.2,2.594,side,'Central Library',sub);
  for(let k of [-1,1])wall(r,x,z+2.966*k,.283,.504,y,3.764,0xb99d81);
  r.box(x,y+3.639,z,.342,.367,6.127,0xcfcac0)
 }
 function envelope(s,r){
  for(let k of [-1,1]){
   const face=k<0?-25.718:23.698;
   for(let z of [-6.377,1.12,9.023,17.127,25.25,33.552,41.843,50.338]){
    const x=k<0?-27.267:25.792;
    if(z===25.25){
     for(let off of [-3.927,3.857])s.box(x,(L+C)*.5,z+off,.565,C-L,.675,white);
     s.box(x,(C+R)*.5,z,.664,R-C,.695,white);
     s.box(x,C-.649,z,.697,.65,8.286,0xd9dacf)
    }else{
     s.box(x,(L+R)*.5,z,.671,R-L,.704,white);
     r.box(x-.387*k,12.272,z-.293,.122,24.263,.137,0x7c5544)
    }
    for(let j of [C,D4,E,F])for(let d of [-1,1]){
     r.beam([x,j-1.029,z+d*.26],[x,j-.292,z+1.127*d],.227,0xe2e4db)
    }
   }
   for(let y of [C,D4,E,F,R]){
    const x=k<0?-26.137:24.752,zz=22.276;
    r.box(x,y-.248,zz,4.472,.497,62.383,0xe7ebe5);
    r.box(x,y-.492,zz+k*.037,4.324,.052,62.449,0xc3cac6);
    if(y<R){
     const j=y===C?3:y===D4?4:y===E?5:6;
     const wall=k<0?-23.144:21.83;
     const hi=y+3.779;
     if(j===4&&k>0){
      joinery(r,[[wall,-11.28],[wall,30.678]],y,hi);
      entrance(r,wall,y,33.928,1,'L4  /  PROJECT ROOMS');
      joinery(r,[[wall,37.121],[wall,49.024]],y,hi)
     }else joinery(r,[[wall,-11.284],[wall,49.119]],y,hi);
     r.box(wall+k*.127,y+3.439,19.017,.065,.547,60.423,0x5d655e);
     r.box(wall+k*.229,y+2.453,19.017,.228,.104,60.421,0x563822);
     for(let i=0;i<15;i++)r.box(wall+k*.163,y+1.852,-10.804+i*4.143,.117,3.651,.119,0x38342c);
     if(k<0)bal(r,-27.185,21.184,61.597,y,rot);
     else{
      for(let [m,n]of [[-11.546,-9.6],[16.486,27.373],[31.551,34.544],[39.969,40.917],[42.898,51.734]])bal(r,25.497,(m+n)/2,n-m,y,rot)
     }
     for(let i=0;i<7;i++)r.lit(x,y+3.626,-4.053+i*8.221,.147,1.31)
    }
   }
   // Glazed ground-level connection. The west door faces the bus stop,
   // the opposite one opens onto the park and the external stair.
   entrance(r,face,L,25.042,k,k<0?'KENT RIDGE CRESCENT':'PARK ENTRANCE');
   joinery(r,[[face,28.153],[face,32.352],[20.882*k,32.352]],L,L+3.741,1.473,false);
   joinery(r,[[face,-12.233],[face,21.819]],L,L+3.741,1.696,false);
   joinery(r,[[face,-12.188],[face,32.322],[20.909*k,32.322]],L+3.855,C-.417,1.699);
   r.box(face,L+3.817,10,.256,.331,44.665,0xd0d1c4);
   // The overhang carries on in front of the book wall over the Forum court.
   for(let i of [32.58,50.009]){
    r.box(k*20.851,L+3.852,i,.791,7.742,.721,white)
   }
  }
  for(let i=2;i<6;i++){
   const y=floors[i],top=floors[i+1]||R;
   joinery(r,[[-23.181,49.026],[21.834,49.026]],y,top-.356,1.737);
   for(let j=0;j<7;j++){
    const x=(j-3)*8.318;
    r.box(x+Math.sign(j-3)*.143,y+(top-y)*.5,51.026,.588,top-y,.514,white)
   }
   bal(r,-.898,52.129,53.253,y);
   r.box(-.917,y-.27,50.989,54.297,.611,4.23,white);
   r.box(-.891,y+3.439,49.177,44.931,.524,.146,0x50504a)
  }
  r.box(-.584,R-.208,51.06,55.557,.486,5.191,white);
  r.box(-.549,R+.167,53.382,55.363,.36,.203,0xc4c8c2);
  for(let k of [-1,1]){
   const x=k*12.493;
   s.box(x,L+3.72,50.628,.869,7.758,.762,white);
   r.shade(x,L,50.628,1.351,1.227,.719,.838)
  }
 }
 function processional(s,r){
  const bridge=(x0,z0,x1,z1,w,n=0)=>{
   const H=height(...s.pt(x0,z0))-Y+.051,t=Math.atan2(z1-z0,x1-x0),length=Math.hypot(x1-x0,z1-z0);
   const lo=Math.min(H,L),hi=Math.max(H,L);
   if(Math.abs(H-L)<.57||!n){
    slope(s,x0,z0,x1,z1,w,H,L);
    return
   }
   if(H<L)steps(r,x0,z0,x1,z1,H,L,w,n,true,0xbcbab1);
   else steps(r,x1,z1,x0,z0,L,H,w,n,true,0xbcbab1);
   for(let k of [-1,1]){
    let u=(x0+x1)*.5-k*(w/2+.08)*Math.sin(t),v=(z0+z1)*.5+k*(w/2+.08)*Math.cos(t);
    let m=(hi+lo)/2;
    r.box(u,lo-.609,v,length,1.282,.293,ash,-t);
    r.beam([u-(x1-x0)/2,H-.369,v-(z1-z0)/2],[u+(x1-x0)/2,L-.369,v+(z1-z0)/2],.371,plaster)
   }
  };
  bridge(-38.018,39.18,-27.44,39.18,14.684,22);
  bridge(41.52,38.282,25.788,38.282,12.452);
  bridge(-2.217,65.586,-2.217,52.58,18.97);
  // A gently graded path round the corner of the building brings the
  // entrance in line with the bus-stop side footway.
  slope(s,-50.911,27.528,-27.531,25.169,5.631,height(...s.pt(-50.911,27.528))-Y+.082,L);
  r.floor(-26.149,25.086,3.056,5.163,L+.023,.183,0xaaa49a,'slab');
  r.floor(24.321,25.061,2.979,5.372,L+.027,.155,0xb2b6ac,'slab');
  bridge(39.93,29.498,25.722,25.143,5.301)
 }
 function slope(s,x0,z0,x1,z1,w,y,h){
  const dx=x1-x0,dz=z1-z0,d=Math.hypot(dx,dz),n=Math.max(2,Math.ceil(d*.427));
  const p=(t,v)=>[lerp(x0,x1,t)-v*dz/d,lerp(z0,z1,t)+v*dx/d];
  const pt=(t,v,b=0)=>{const [x,z]=p(t,v);return s.v(x,lerp(y,h,t)+b,z)};
  const b=w/2;
  for(let i=0;i<n;i++){
   const a=i/n,c=(i+1)/n;
   s.tops.quad(pt(a,-b),pt(a,b),pt(c,b),pt(c,-b),i%2?0xbcbcb5:0xc7c6bf,1,1,s.i);
   for(let v of [-b,b])s.tops.quad(pt(a,v),pt(c,v),pt(c,v,-3.021),pt(a,v,-3.021),0x898f89,1,1,s.i)
  }
  const poly=[p(0,-b),p(0,b),p(1,b),p(1,-b)].map(v=>s.pt(...v));
  addShape(poly,Y+Math.min(h,y)-.483,Y+Math.max(h,y),(x,z)=>{
   const [u,v]=local(x,z);
   return Y+lerp(y,h,clamp(((u-x0)*dx+(v-z0)*dz)/(d*d),0,1))
  })
 }
 function parkside(s,r){
  // Two flights on each visible diagonal are separated by an intermediate
  // landing. The return is a second, recessed run instead of a solid block.
  const a=32.886,b=29.188,top=11.449,end=-.571,mid=5.434;
  for(let j=0;j<5;j++){
   const y=floors[j],h=floors[j+1],x=j%2?b:a,dir=j%2?1:-1;
   const z=dir<0?top:end,v=dir<0?end:top,m=(y+h)*.5;
   steps(r,x,z,x,mid-dir*.979,y,m,3.176,13,true,0xb6b5ab);
   steps(r,x,mid+dir*.979,x,v,m,h,3.176,13,true,0xb6b5ab);
   r.floor(x,mid,3.222,2.017,m,.296,0xb4a898,'slab');
   for(let k of [-1,1]){
    const U=x+k*1.549;
    rail(r,[[U,mid-.971],[U,mid+.976]],m,false,false);
    for(let [p,q,H,K]of [[z,mid-.979*dir,y,m],[mid+.979*dir,v,m,h]]){
     r.beam([U,H-.249,p],[U,K-.249,q],.287,0xf1f0e8);
     r.beam([U,H-.074,p],[U,K-.074,q],.16,0xe8e6de);
     for(let i=1;i<=18;i++){
      const v=i/19,y=lerp(H,K,v),w=lerp(p,q,v);
      r.box(U,y+.452,w,.017,1.011,.025,0x687073)
     }
    }
   }
   for(let u of [x-1.566,x+1.566])r.box(u,m-.241,mid,.317,.492,2.092,white)
  }
  for(let j=0;j<6;j++){
   const f=floors[j],odd=j%2,near=odd?end:top;
   const z=near+(odd?-1:1)*2.11;
   if(j===0){
    r.floor(30.213,z,9.943,4.257,L,.298,0xb6a499,'slab');
    r.floor(32.463,17.952,4.089,4.732,L,.326,0xb4a797,'slab');
    continue
   }
   r.floor(29.738,z,9.961,4.273,f,.337,0xb8a59b,'slab');
   r.box(34.537,f-.308,z,.496,.644,4.421,white);
   const last=near+(odd?-1:1)*4.121;
   bal(r,34.476,z,4.195,f,rot);
   bal(r,30.006,last,9.082,f);
   bal(r,26.319,near,2.25,f);
   if(j===5)bal(r,29.172,near,3.158,f);
   if(j===1)bal(r,24.946,z,4.173,f,rot)
  }
  for(let x of [28.45,34.096])for(let z of [-4.44,15.198]){
   s.box(x,(F+L)/2,z,.388,F-L,.471,white);
   r.round(x+.256,L+(F-L)/2,z,.041,F-L,ash)
  }
  for(let i=0;i<3;i++){
   const y=[0,B,C][i];
   r.lit(29.752,y+3.661,12.885,1.648,.162);
   r.lit(31.065,y+3.713,-2.319,1.671,.152)
  }
  const x=28.817,z=34.771;
  // The glass express lift is independent of the library's six-stop car.
  // Its doors and landing are on the Forum side of the transparent shaft.
  new GalleryLift(r,x,z,0,'Forum',['L1','L4'],[L,D4],[3.384,2.713],[.738,1.295]);
  const h=F-.066,w=4.514;
  glazing(r,[[x-w*.5,z],[x-w*.5,z-4.013],[x+w*.5,z-4.013],[x+w*.5,z]],L,h,2.298,iron,null,false);
  for(let i=0;i<11;i++){
   const b=L+(h-L)*i/11;
   for(let l of [-1,1])r.box(x+l*2.284,b,z-1.966,.119,.087,4.087,iron);
   r.box(x,b,z-4.057,w,.087,.12,iron);
   for(let j=0;j<6;j++){
    r.box(x+2.248,b+(j+.353)*.297,z-2.036,.056,.204,3.884,0x235471)
   }
  }
  for(let u of [x-2.391,x+2.391]){
   for(let off of [-3.999,-.039])s.box(u,(h+L)*.5,z+off,.181,h-L,.236,0xd8dfde);
   for(let j=0;j<8;j++)s.f.box(...s.v(u,L+1.076+2.491*j,z-2.009),.243,.068,3.976,0xa5b9be,-s.angle)
  }
  for(let [a,b]of [[L+3.396,D4-.292],[D4+3.384,h]])r.box(x,(a+b)/2,z,w,b-a,.271,0x496b78);
  s.box(x,h+.026,z-2.007,5.148,.288,4.892,white);
  s.box(30.516,(L+h)*.5,z-1.994,.077,h-L,3.701,0x274554);
  r.floor(x,38.064,5.635,7.122,L,.307,0xb6ae9d,'slab');
  r.floor(28.262,37.313,6.874,4.916,D4,.413,0xb9b0a2,'slab');
  r.floor(25.847,33.691,1.424,3.817,D4,.413,0xb5ada2,'slab');
  rail(r,[[25.226,39.681],[26.777,39.681]],D4);
  rail(r,[[30.886,39.681],[31.593,39.681],[31.593,34.927],[31.024,34.927]],D4);
  for(let j of [-1,1])r.box(30.2,D4-.378,37.125+j*2.281,2.876,.274,.368,white);
  r.buttonSign('Central Library','EXTERNAL  LIFT',x,D4+3.208,z+.316,3.096,.569);
  r.buttonSign('Central Library','FORUM  /  LIFT',x,L+3.217,z+.316,3.098,.531);
  // Tall clear span and twin downpipes framing the opening in the hill.
  for(let i=0;i<8;i++){
   const z=-7.613+i*8.439;
   if(i===4)continue;
   s.box(26.066,(L+F)/2,z,.637,F-L,.642,0xf0eee7);
   r.box(26.419,(L+F)/2,z-.348,.119,F-L,.133,0x875b3f);
   for(let h of [C,D4,E,F]){
    if(h===D4&&z>29)continue;
    r.box(25.783,h-.37,z,2.071,.444,1.141,0xe3e5de)
   }
  }
 }

 function roof(s){
  // Roof strips follow the two photographed groups, with a cross-axis
  // gap for the ventilators. The side decks shade the two approaches.
  s.box(-.976,R+.244,20.111,51.894,.493,63.077,0xa7a8a2);
  for(let j=0;j<7;j++){
   let x=-18.342+j*5.74;
   for(let [z,d]of [[12.826,18.243],[41.665,14.291]]){
    solarRoof(s,x,z,R+.812,4.21,d,3,Math.round(d/1.437))
   }
  }
  for(let z of [25.72,30.018])solarRoof(s,-1.617,z,R+.796,30.161,2.04,21,2);
  for(let k of [-1,1]){
   let x=-.932+k*25.759;
   s.box(x,R+.713,19.565,.236,.484,63.351,white);
   s.box(-1.039,R+.705,20.013+k*31.661,51.637,.477,.217,white);
   for(let j=0;j<6;j++){
    let z=-8.79+j*4.911;
    s.box(-23.177,R+.834,z,2.414,.71,2.087,0x989f9d);
    s.post(-23.177,R+1.236,z,.866,.169,0x505856);
    s.post(-23.177,R+1.332,z,.213,.073,ash)
   }
  }
  s.box(23.107,E-.238,24.713,8.182,.447,56.351,0xeee9de);
  for(let j=0;j<32;j++){
   let z=-3.492+j*1.811;
   s.f.box(...s.v(z<15?25.294:26.934,E-.367,z),z<15?3.56:5.66,.206,.147,0xd7dbd7,-s.angle)
  }
  for(let j=0;j<3;j++)solarRoof(s,-4.396+j*5.528,-21.687,R+.307,4.445,13.412,3,10)
 }
 // A continuous upholstered shell. Lift and incline the rear half of
 // the seat while keeping the leading lip low and the sides rounded.
 function scoop(){
  const point=[],face=[],uv=[],n=26;
  const layer=[[.072,.114,.0],[.43,.105,.01],[.756,.139,.041],[.941,.216,.072],[1,.331,.127],[1,.423,.413],[.941,.478,.613],[.873,.481,.697],[.765,.464,.694],[.682,.422,.613],[.594,.384,.156],[.482,.371,.023],[.218,.383,.0],[0,.392,0]];
  for(let j=0;j<layer.length;j++)for(let i=0;i<=n;i++){
   const t=tau*i/n,[rad,h,b]=layer[j],z=Math.cos(t),x=Math.sin(t);
   const lift=Math.pow(.5+.5*z,2.278)*b,tilt=lift*.247;
   point.push(x*rad*.424,h+lift,z*rad*.436+tilt);
   uv.push(i/n,j/(layer.length-1));
   if(i===n||j===0)continue;
   const a=j*(n+1)+i;
   face.push(a-n-1,a-n,a,a-n,a+1,a)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(point,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(face);g.computeVertexNormals();return g
 }
 function make(s){
  s.base=Y;
  const r=new Room(s,'Central Library · Galleria',218,0,20.341,L);
  structure(s,r);forumFace(s,r);envelope(s,r);processional(s,r);
  parkside(s,r);roof(s);
  const ctx={Room,L,B,C,D4,E,F,R,rot,joinery,bal,floors};
  KentReading.build(s,r,ctx);KentNorth.make(s,r,ctx);KentLink.all(s,ctx);
  r.finish();return true
 }
 function indoors(x,z){
  if(x< -325||x> -220||z<133||z>198)return false;
  const [u,v]=local(x,z);
  return u> -28.3&&u<41.362&&v> -8.1&&v<3.794
 }
 return {make,level,open,indoors}
})();
