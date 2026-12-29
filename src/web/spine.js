'use strict';
const spineWhite=0xe7e5dd,spineRoof=0xa6aaa9,spineTrim=0xb7b8b1;
function roundLibrary(s,x,z,r,side,low,top){
 const rim=(d)=>Array.from({length:41},(_,i)=>{
  let a=PI*(i/40-.5);return [x+d*Math.cos(a)*side,z+d*Math.sin(a)]
 });
 const white=spineWhite,edge=spineTrim;
 const p=rim(r-2),flank=rim(r-4.35);
 s.mass(flank,low,top-8-low,Math.round((top-8-low)/4.55),0xe3e3de,0xb9bdbd,4);
 s.mass(p,top-8,8,2,0xeef2ee,spineRoof,4);
 for(let y of [top-8,top-4,top]){
  s.mass(rim(r-.62),y-.59,.76,0,white,edge);
  s.cap(rim(r-.62),y-.58,spineTrim)
 }
 for(let k=0;k<39;k+=2){
  let a=PI*((k+1)/40-.5),co=side*Math.cos(a),si=Math.sin(a);
  let high=top-8;
  s.box(x+(r-2.64)*co,(high+low)/2,z+(r-2.64)*si,1,high-low,.72,white,Math.atan2(si,co));
  for(let h of [top-5.9,top-2])s.box(x+(r-2.1)*co,h,z+(r-2.1)*si,.42,3.28,.35,white,Math.atan2(si,co))
 }
 for(let j=0;j<7;j++){
  let d=2.9+j*4.26,w=Math.sqrt(Math.max(0,(r-3.05)**2-(d+1.96)**2))*2;
  if(w<4.5)continue;
  solarRoof(s,x+side*d,z,top+.56,3.46,w,2,Math.round(w/2.12))
 }
}
function skylight(s,x0,x1,y){
 const field=new Batch(),white=0xe4dfce,tint=0xe5e7e1;
 const L=x1-x0,n=30,dx=L/n,ht=z=>y+1.84*(1-(z/18)**2);
 const point=(i,k)=>[x0+dx*i,ht(k*4.5),k*4.5];
 for(let j=0;j<n;j++){
  for(let k=-4;k<4;k++){
   let a=point(j,k),b=point(j+1,k),c=point(j+1,k+1),d=point(j,k+1);
   // Shallow cushions rise over a grid of perimeter beams.
   let vs=[a,b,c,d].map(u=>s.v(...u)),center=point(j+.5,k+.5);center[1]+=.28;
   let m=s.v(...center);
   for(let e=0;e<4;e++)field.tri(vs[e],vs[(e+1)%4],m,(e+j)%2===1?tint:0xf2f4ef,undefined,s.i);
   brace(s,a,d,j%3?.124:.228,white,5);
   if(j===n-1)brace(s,b,c,.19,white,5)
  }
 }
 for(let k=-4;k<=4;k++){
  let z=k*4.5;s.box((x1+x0)/2,ht(z),z,L,Math.abs(k)===4?.54:.22,.24,white)
 }
 for(let i=0;i<10;i++){
  let x=x0+dx*(i*3+1.5);
  for(let side of [-1,1]){
   let z=4.5*side;
   s.post(x,7.86,z,.446,6.65,white);
   s.post(x,5,z,.49,1.24,spineTrim);
   for(let j of [-1,1]){
    for(let k of [0,3]){
     let a=point(i*3+(j===1?3:0),side*k);
     brace(s,[x,10.94,z],a,.278,white,8)
    }
    brace(s,[x,10.94,z],[x+j*dx*1.5,ht(z),z],.15,white,5)
   }
  }
  let z=0;
  // Fine tie rods between the forked supports.
  for(let d of [-1,1])brace(s,[x,11.31,4.5*d],[x,ht(0),0],.106,0xb9bbae,5)
 }
 let gm=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.652,depthWrite:false,side:T.DoubleSide});
 gm.name='North Spine Plaza roof';gm.userData.translucent=true;field.build(gm,true,false);
 for(let j=-4;j<4;j++){
  let z=j*4.5,p=[[x0,z],[x1,z],[x1,z+4.5],[x0,z+4.5]];
  recordPrism(s,p,Math.min(ht(z),ht(z+4.5))-.21,Math.max(ht(z),ht(z+4.5))+.38)
 }
}
function northSpine(s){
 const white=spineWhite,trim=spineTrim,rail=0x576266,top=20.5,grey=0xaaa9a0;
 const low=-5.5;
 const tropical=courtNursery(s);
 // Lee Wee Nam Library at the northern head.
 roundLibrary(s,-114.6,.56,35.94,-1,low,top);
 leeWeeNam(s);
 for(let z of [-22,16])solarRoof(s,-98,z,21,27.5,19.5,14,10);
 s.mass(s.ring(-99,0,7.8),20.5,2.6,0,trim,white);
 for(let j=0;j<10;j++)s.box(-105+j*1.34,23.21,0,.31,.43,6,grey);
 // Central street and its inclined approaches.
 deckSlab(s,13.55,0,189,35.34,4.68,11,0xb7b1a6);
 for(let z of [-3,3,-9,9]){
  s.box(13.58,4.719,z,188.94,.038,.23,0xe0dbce);
  for(let i=0;i<36;i++)s.box(-78+i*5.22,4.722,z>0?z-1.48:z+1.48,.056,.05,3,0x969898)
 }
 const rotation=s.angle-PI/2;
 const stair=new Site(s.b,s.i,s.walls,s.tops,s.f,rotation);
 stair.stairs(0,108.22,24,4.68,31,.4,1.15);
 for(let j of [-1,0,1]){
  let z=j*10.8;
  brace(s,[108.1,5.71,z],[120.47,.71,z],.09,iron,6);
  for(let k=0;k<7;k++){
   let x=108.45+1.93*k;
   s.post(x,5.1-.77*k,z,.06,1.19,iron)
  }
 }
 for(let side of [-1,1]){
  let end=side<0?112.68:156.65,r=side<0?37.9:34.5;
  let start=-80.3,L=end-start,X=(end+start)/2,cz=(r+17)*side/2;
  let color=side<0?0xe6e8e5:0xe0e4dc;
  s.block(X,cz,L,r-17,low,10.16,2,color,trim,4);
  s.block(X,cz,L,r-17,4.66,15.63,4,color,spineRoof,4);
  for(let f=0;f<5;f++){
   let y=4.62+f*3.93,w=15.41+.31*f;
   s.box(X,y,side*(r-.4),L+.45,.92,1.81,white);
   s.box(X,y+.11,side*(17.01+w)*.5,L+.1,.65,17.1-w,white);
   if(f>0&&f<4){
    s.box(X,y+.98,side*(w+.13),L,.73,.28,trim);
    s.box(X,y+1.44,side*(w+.13),L,.089,.24,rail)
   }
  }
  const sideRooms=Math.floor(L/13);
  for(let i=0;i<sideRooms;i++){
   let x=start+(i+.5)*L/sideRooms;
   s.box(x,12.48,side*(r+.01),.67,15.98,.74,white);
   brace(s,[x,4.99,side*13.89],[x,20.53,side*17.65],.39,white,5);
   if(i%3===0){
    s.box(x,14.92,side*15.68,.72,12.63,3.3,white);
    s.box(x,16.4,side*13.91,.65,2.8,.27,i%2===1?0x8f3028:0x437e8b)
   }
  }
  const total=side===1?6:5;
  for(let i=0;i<total;i++){
   let w=L/total,x=start+(i+.5)*w;
   solarRoof(s,x,side*(r-5.8),20.98,w-4,8.2,Math.floor(w/2.22),4);
   s.box(x,21,side*21,6.92,1.75,5,trim);
   for(let j=0;j<3;j++)s.post(x-2+j*2,22,side*21,.71,.31,rail)
  }
  // Fins and planters along the plaza. Keep the middle three metres clear.
  for(let j=0;j<14;j++){
   let x=-72+j*13.05,z=side*9.8;
   if(j%3!==0)spineGarden(s,tropical,x,z,j,side);
  }
 }
 // Lecture theatre near the south gate fills the far west corner.
 s.block(134.28,5,45.38,22,low,25.82,5,white,trim,4);
 for(let n=0;n<4;n++)s.box(134.32,5.1+n*4,4.7,46.1,.78,22.65,white);
 s.box(132,20.92,5,19,.99,12.45,grey);
 solarRoof(s,133.23,5,21.75,38,14,18,7);
 skylight(s,-74.7,99.7,18.9);
 tropical.bind();
 spineShops(s);plazaWalk(s);
 s.b.zh='北区教学长廊 · 李伟南图书馆';s.b.alias='Lee Wee Nam Library'
}


// North Spine, library end. Upper entrance and the reading commons
// occupy a recess in the existing library; the deeper stacks stay solid.
// f's positive z looks down the plaza, positive x toward its east side.
function leeWeeNam(s){
 const f=setAxis(s,-94,0,-PI/2),trim=Nantah.facade(f);
 const y=9.125,white=0xeeeae2,cream=0xe3ded5,grille=0x5b6261,silver=0xa8b1ad;
 const low=-5.5;
 s.block(-97.32,.4,34.61,66.4,low,14.295,2,0xdcd9ce,spineRoof,4);
 s.block(-97.32,.4,34.61,66.4,19.811,.51,0,0xdcd9ce,spineRoof,0);
 s.block(-111.3,.4,6.585,66.4,8.772,11.241,3,white,spineRoof,4);
 for(let side of [-1,1]){
  s.block(-94.109,.4+side*23.664,28.258,19.072,8.775,11.409,3,white,spineRoof,4);
  f.box(side*10.534,14.521,14.174,7.94,11.493,.571,white);
  f.box(side*6.723,14.643,14.456,.31,11.566,.576,0xdbdad3);
  f.box(side*12.263,13.302,22.278,4.694,8.743,16.416,0xe8e5dd);
  f.block(side*12.51,21.986,4.28,15.642,9.48,6.102,1,0xadbac0,0x9c9d96,2);
  // Inward-facing louvred wing, with a projecting stone cap.
  f.box(side*12.346,15.948,22.081,5.933,.526,17.937,0xe5e0d9);
  for(let j=0;j<17;j++){
   trim(side*9.875,12.947,14.661+j*.933,.384,5.713,.125,grille);
   trim(side*(9.943+j*.29),12.925,30.713,.09,5.628,.155,0x3c4344)
  }
  trim(side*12.367,12.92,30.557,4.794,5.706,.212,grille);
  for(let j=0;j<24;j++)trim(side*12.41,10.322+j*.222,30.761,4.898,.099,.153,0x232f30);
  for(let j=0;j<4;j++)trim(side*6.71,12.18+j*2.092,14.765,.362,.037,.014,0xa9a098);
  f.box(side*4.884,10.919,13.876,3.499,3.65,.45,white)
 }
 f.box(0,16.639,13.936,13.249,7.804,.432,white);
 for(let j=-3;j<=3;j++)trim(j*1.928,17.432,14.163,.023,5.88,.052,0xb7b3ac);
 f.box(0,16.585,14.348,13.216,.228,.88,0xe6e4db);
 f.box(0,12.877,14.317,13.249,.324,1.083,0xdad6cd);
 f.sign('LEE WEE NAM LIBRARY',0,15.123,14.215,9.151,1.052,'#302d2b');
 f.sign('李 偉 南 圖 書 館',0,14.041,14.216,7.07,.929,'#302d2b');
 s.box(-97.4,4.75,.36,35.56,.65,68.11,white);
 s.box(-97.4,8.8,.36,35.56,.65,68.11,cream);
 for(let k of [12.85,16.9])for(let j of [-1,1])s.box(-97.4,k,.36+j*23.941,35.56,.65,20.228,white);
 s.box(-97.4,20.4,.36,35.56,.65,68.11,white);
 // A single raised threshold continues into the public reading room.
 walkPlate(f,rectangle(0,2.189,28.721,32.162),8.684,y,0xbfbcb3,0xd0c7b6,0x9c9587);
 const count=26,step=.353,start=18.271;
 recordStairs(f,0,start+step/2,11.286,y,count,step,.097,4.68);
 for(let i=0;i<count;i++){
  const z=start+step*(i+.5),h=lerp(y,4.68,i/count);
  f.box(0,(h+4.393)/2,z,11.291,h-4.393,step+.008,0xa6a29a);
  trim(0,h-.054,z+.179,11.331,.109,.044,0x817b72);
  const green=.44*Math.sin(i*.371);
  for(let k=-3;k<=3;k++){
   const m=Math.cos(k*.462+i*.184);
   trim(.47+k*.787+green,h-.087,z+.207,.797,.149,.023,m>.55?0x5e8056:m>.14?0x8eab72:m>-.4?0xc5cb95:0x8e8f6f)
  }
  for(let j of [-1,1]){
   f.box(j*5.966,h-.312,z,.621,1.266,.377,white);
   trim(j*5.966,h+.352,z,.662,.148,.371,0xfafaed)
  }
 }
 for(let x of [-5.467,0,5.467]){
  const v=start+count*step;
  for(let h of [.562,1.037])brace(f,[x,y+h,start],[x,4.68+h,v],.049,0xb8c3bf);
  for(let i=0;i<=9;i++)f.post(x,lerp(y,4.68,i/9)+.535,lerp(start,v,i/9),.042,1.099,silver)
 }
 // Frosted turquoise bridge returns, leaving a broad approach free.
 for(let j of [-1,1]){
  f.box(j*8.186,6.849,19.361,3.614,4.577,10.371,white);
  f.box(j*8.201,8.916,21.164,3.702,.484,6.938,0xd7d7cd);
  for(let i=0;i<5;i++){
   const u=j*(6.867+1.739*i);
   trim(u,5.343,29.163,1.676,1.137,.088,0xabcfc6);
   trim(u,5.893,29.163,1.746,.067,.141,silver);
   f.box(u+j*.837,5.336,29.16,.073,1.193,.182,grille)
  }
  recordPrism(f,rectangle(j*10.512,29.16,8.375,.18),4.686,5.91)
 }
 const hall=spineReading(f,y);
 (s.b.gateways??=[]).push({xz:f.pt(0,14.094),elev:f.base+y,angle:f.angle,width:3.78,door:2.65});
 return hall
}
function lwnReadingCorner(r,y,level){
 const oak=0xc6b294;
 for(let i=0;i<22;i++){
  const z=-5.611+i*.191;
  const h=3.906-i*.089;
  r.wood(-3.719,y+h*.5,z,.117,h,.143,oak)
 }
 // An illustrated library display. Generated once, with no video decoder.
 const c=canvas(704,320);
 c.fillStyle='#432843';c.fillRect(0,0,704,320);
 for(let i=0;i<17;i++){
  c.fillStyle=['#ba525a','#f79b77','#3f8692','#ffd794','#d9e5e1'][i%5];
  c.beginPath();c.arc(348+i*43,312+66*Math.sin(i),84+i%3*23,0,tau);c.fill()
 }
 c.fillStyle='#fee4c2';c.beginPath();c.arc(571,102,66,0,tau);c.fill();
 c.font='600 23px Arial';c.fillText('NTU  /  LIBRARY',36,51);
 c.fillStyle='#fff8e6';c.font='bold 86px Georgia';c.fillText('Read',34,161);
 c.font='italic 44px Georgia';c.fillText('together.',38,222);
 const screen=new T.Mesh(new T.PlaneGeometry(3.496,1.587),new T.MeshBasicMaterial({map:texture(c)}));
 screen.rotation.y=PI/2;screen.position.set(-3.596,y+1.432,-3.649);r.root.add(screen);
 r.box(-3.655,y+1.432,-3.649,.112,1.745,3.658,0x201f22);
 for(let i=-5;i<=5;i++){
  const a=i*.142,d=9.17,u=.133+d*Math.cos(a),v=d*Math.sin(a);
  r.box(u,y+3.726,v,.129,.075,1.329,0x536361,-a);
  for(let h of [y+1.886,y+2.081])r.box(u-.096*Math.cos(a),h,v-.096*Math.sin(a),.035,.041,1.286,0xa5936e,-a)
 }
 // Short counters along the outside wall behind the upper row.
 for(let j of [-1,1]){
  r.box(j*13.478,15.188,.01,.192,3.466,24.348,0xcad0c9);
  r.box(j*13.329,15.227,0,.132,2.419,23.976,0x58757c);
  for(let k=-7;k<=7;k++){
   r.box(j*13.213,15.221,k*1.588,.131,2.537,.082,0x3e5256);
   if(k%2===0)r.lamp(j*13.126,16.479,k*1.588,.085,.066,2.79,0xedfde9)
  }
  for(let h of [14.131,15.981])r.box(j*13.251,h,0,.193,.061,24.116,0x263d43);
  for(let k=-1;k<=1;k++){
   const x=12.781*j,z=6.662*k;
   r.wood(x,level+.764,z,1.114,.096,6.578,oak);
   r.hit(x,level,z,1.149,.811,6.58);
   for(let i of [-1,0,1]){
    const v=z+i*2.106;
    r.box(x,level+.366,v-.952,.824,.742,.069,0xa9af9e);
    r.box(x,level+1.107,v-.952,.89,.596,.061,0xa9af9e);
    r.round(11.88*j,level+.416,v,.262,.082,0x7f936c);
    r.round(11.88*j,level+.244,v,.044,.483,0x343737);
    r.round(11.88*j,level+.056,v,.223,.05,0x4b4d49);
    r.hit(11.88*j,level,v,.483,.476,.483);
    r.action(11.88*j,level,v,1.246,'窗边高桌 · 坐下',()=>Venues.sit(r.v(11.88*j,level+1.193,v),r.site.angle+j*PI/2))
   }
  }
 }
 for(let i=0;i<3;i++){
  const [a,b,c,face,name]=[[-6.975,y,-11.692,PI,'June'],[4.277,y,-11.692,PI,'Arun'],[-.361,level,9.853,PI,'Mei']][i];
  r.npcAt('lwn'+i,a,b+.026,c,face,i===1?'walker':'hiker',name,'图书馆里的同学','reading');
  Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.781,bookZ:.616})
 }
 for(let [j,i]of [[1,-1],[2,3]]){
  const a=i*.142,d=5.482+j*1.097-.374,cs=Math.cos(a),sn=Math.sin(a);
  const u=.133+d*cs,v=d*sn,base=y+.385*j+.079;
  r.npcAt('lwnstep'+j,u,base,v,a-PI/2,j===1?'hiker':'walker',j===1?'Aliya':'Wei','在阶梯上看书的同学','reading');
  Object.assign(r.npc.at(-1),{seated:true,desk:'book',bookZ:.491,deskTop:.753,shadowHeight:.029});
  // Small swivel tablet with a fixed support and an open book. The
  // reader's feet reach the lower tread and wrists target the page.
  const leaf=(p,t,h,w,b,l,col)=>r.box(u-cs*p+sn*t,base+h,v-sn*p-cs*t,w,b,l,col,-a);
  leaf(.147,.302,.519,.058,.368,.056,0x484a42);
  leaf(.251,.302,.668,.386,.069,.055,0x565852);
  leaf(.411,0,.685,.481,.048,.688,0xc0ad93);
  leaf(.426,0,.717,.317,.019,.443,j===1?0x804435:0x24535a);
  for(let k of [-1,1]){
   leaf(.426,.108*k,.738,.307,.023,.21,0xf2e8d0);
   for(let line=0;line<7;line++)leaf(.344+.031*line,.106*k,.751,.006,.003,.154,0x958d84)
  }
 }
}
function spineReading(s,y){
 // Learning Commons foreground, based on the published view down from
 // the reading steps. Preserve the existing collision plane under the rug.
 class LwnRoom extends RoomKit{
  surface(key){
   const m=super.surface(key);
   if(key==='floor')m.customProgramCacheKey=()=> 'libraryLight_lwnFloor';
   return m
  }
  grain(key){
   if(key!=='floor')return super.grain(key);
   return `
    vec2 p=roomPos.xz;
    vec2 weave=texture2D(roomSurface,p*.572).rg;
    float oval=length((p-vec2(.24,.02))*vec2(.92,.73));
    float rug=1.-smoothstep(4.25,4.302,oval);
    vec2 tile=p*vec2(.91,.65)+.5;
    tile.y+=mod(floor(tile.x),2.)*.5;
    vec2 piece=abs(fract(tile)-.5);
    vec2 mark=1.-smoothstep(vec2(.088,.168),vec2(.112,.194)+fwidth(tile),piece);
    float stripe=step(.38,fract(dot(floor(tile),vec2(.631,.447))));
    vec3 yarn=mix(vec3(.438,.416,.378),vec3(.634,.664,.243),mark.x*mark.y*stripe);
    diffuseColor.rgb=mix(vec3(.092,.101,.105),yarn,rug)*clamp(.746+weave.r*.983,.55,1.38);
   `
  }
 }
 const room=new LwnRoom(s,'Lee Wee Nam Library · 阅读空间',38);
 const r=room,white=0xd9d6cf,light=0xd2c9c1,sage=0x819e46,metal=0x606c69;
 const level=13.267;
 r.decks=new T.Vector2(y,level);
 r.door(0,y,14.122,3.78,2.613,1,'LIBRARY','LEE WEE NAM');
 r.compactDoors();
 r.part('floor',0,y-.054,0,27.61,.167,27.521,0xf2ede2);
 r.hit(0,y-.23,0,27.61,.23,27.521,true);
 r.box(0,19.677,0,27.838,.218,27.712,white);
 r.box(0,14.381,-13.74,27.754,10.652,.285,light);
 for(let side of [-1,1]){
  r.box(side*13.658,14.381,0,.273,10.652,27.86,white);
  r.box(side*8.413,14.381,13.736,10.449,10.652,.264,white);
  r.box(side*11.06,13.132,0,5.06,.36,27.616,white)
 }
 r.box(0,16.132,13.777,9.152,6.815,.279,white);
 r.box(0,13.134,11.653,26.881,.39,4.346,white);
 // Circular two-storey light well and a quiet upper gallery.
 const outer=rectangle(0,0,27.527,27.628),inner=s.ring(0,-.16,9.354,52,.917);
 // The walkable gallery belongs to this room, even when the campus
 // outside the doors has been removed from this camera pass.
 const ring=new Batch(),local=Object.assign(Object.create(s),{v:(x,h,z)=>[x,h,z],tops:ring});
 annulus(local,outer,inner,level-.362,level,0xe3ddcf,0x88887e,0xc1baa7,true);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(ring.p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(ring.c,3));
 const balcony=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
 balcony.name='Reading gallery';r.root.add(balcony);
 for(let i=0;i<52;i++){
  const a=tau*(i+.5)/52,x=9.351*Math.cos(a),z=-.16+8.58*Math.sin(a),angle=-Math.atan2(.917*Math.cos(a),-Math.sin(a));
  if(i===32||i===33||i===34||i===35)continue;
  r.box(x,level+.336,z,1.17,.842,.158,0xf5eddb,angle);
  r.box(x,level+1.011,z,1.163,.072,.167,0x919998,angle);
  r.hit(x,level,z,1.166,1.082,.164,false,-angle);
  if(i%2===0){
   r.round(x,level+.58,z,.035,.913,metal);
   r.lamp(x*1.092,level-.372,z*1.092,.223,.058,.203)
  }
 }
 for(let i=0;i<8;i++){
  const a=(i+.36)*tau/8,x=9.83*Math.cos(a),z=9.38*Math.sin(a);
  r.round(x,y+5.138,z,.293,10.569,white);
  r.hit(x,y,z,.572,10.471,.572);
  r.shade(x,y,z,.83,.827)
 }
 // Lower reading tables and study carrels under the overhang.
 function desk(x,z,base,active=false){
  r.wood(x,base+.735,z,3.694,.086,1.427,0xe4ca97);
  r.hit(x,base,z,3.663,.793,1.394);
  r.shade(x,base,z,3.599,1.26);
  for(let j of [-1,1]){
   for(let k of [-1,1]){
    const u=x+.885*j,v=z+1.035*k;
    r.box(x+1.68*j,base+.376,z+.492*k,.104,.754,.091,metal);
    r.box(u,base+.407,v,.521,.108,.523,0x444f51);
    r.box(u,base+.642,v+.228*k,.546,.463,.085,0x465452);
    r.round(u,base+.207,v,.045,.426,metal);
    r.round(u,base+.047,v,.23,.052,metal);
    r.hit(u,base,v,.414,.85,.477);
    if(k>0&&active){
     r.action(u,base,v+.196,1.468,'阅览桌 · 入座',()=>Venues.sit(r.v(u,base+1.174,v),r.site.angle))
    }
    r.wood(u,base+.786,z+.326*k,.432,.037,.332,j===k?0x8a574a:0x325555);
    r.box(u,base+.806,z+.332*k,.41,.015,.296,0xfff7e1)
   }
  }
  r.box(x,base+1.064,z,3.322,.567,.058,0xb3c4ba);
  r.lamp(x,base+1.353,z,3.417,.068,.105)
 }
 for(let x of [-7.86,-2.39,3.392,8.97])desk(x,-10.657,y,true);
 for(let x of [-6.18,-1.246,4.345])desk(x,10.888,level,true);
 // Reading terraces, with pale oak risers and soft green pads.
 for(let j=0;j<4;j++){
  const roof=y+.385*(j+1),d=5.482+j*1.097;
  for(let i=-5;i<=5;i++){
   const a=i*.142,x=.133+d*Math.cos(a),z=d*Math.sin(a);
   // Size at the outside radius so adjoining pads meet at the corners.
   const w=(d+.584)*.1424;
   r.wood(x,(roof+y)*.5,z,1.137,roof-y,w,0xdac4a1,-a);
   r.box(x,roof+.029,z,1.101,.084,w,sage,-a);
   r.hit(x,y-.098,z,1.11,roof-y+.14,w,true,a);
   if(j===3){
    const u=x+.424*Math.cos(a),v=z+.424*Math.sin(a);
    r.box(u,roof+.619,v,.096,1.226,w+.045,white,-a);
    r.box(u,roof+1.217,v,.137,.062,w+.075,0x6e7778,-a);
    r.part('glass',u,roof+1.685,v,.056,.973,w,0x83c4b4,-a);
    r.hit(u,roof,v,.141,2.06,w,false,a)
   }
   if(j===0&&i%2===0){
    r.action(x,y,z,1.45,'阶梯阅读区 · 坐下',()=>Venues.sit(r.v(x-.286*Math.cos(a),roof+.831,z-.286*Math.sin(a)),r.site.angle+a-PI/2,true))
   }
   if(j>0&&j!==3&&(i+2*j)%4===0){
    const puff=(off,h,b,t,depth,col)=>r.box(x+off*Math.cos(a),roof+h,z+off*Math.sin(a),b,t,depth,col,-a);
    puff(.237,.309,.183,.47,.638,0x686158);
    puff(.221,.513,.181,.096,.616,0x827e73);
    puff(-.076,.145,.684,.149,.647,0x8b8477);
    puff(-.086,.222,.661,.082,.633,0xb9b09f)
   }
  }
 }
 lwnReadingCorner(r,y,level);
 const x=-5.017,start=-5.812,end=2.844,n=24,run=(end-start)/n,w=2.562;
 recordStairs(s,x,start+run/2,w,level,n,run,.039,y);
 r.box(x,level-.192,-7.521,w,.398,3.456,white);
 r.hit(x,level-.297,-7.521,w,.297,3.456,true);
 for(let j=0;j<n;j++){
  const a=lerp(level,y,j/n),z=start+(j+.5)*run;
  r.box(x,(a+y-.12)/2,z,w,a-y+.12,run+.006,0xb5ad99);
  r.box(x,a-.026,z+run/2,w,.052,.024,0xe3decd)
 }
 for(let i of [-1,1]){
  const u=x+i*1.228;
  r.beam([u,level+1.041,start],[u,y+1.041,end],.057,metal);
  for(let j=0;j<=12;j++){
   const h=lerp(level,y,j/12);
   r.box(u,h+.522,lerp(start,end,j/12),.062,1.029,.058,metal);
   if(j<12)r.hit(u,y,lerp(start,end,j/12),.112,h-y+.916,.724)
  }
 }
 // One six-row atlas shared by all bays. Narrow alternating cloth spines,
 // call numbers and edge wear read up close without a box for each book.
 const shelf=new Batch(),paper=canvas(1024,384),cloth=['#59453e','#54696a','#284553','#975941','#d3b889','#bd835b','#7f8966','#9fa6a2','#925053','#556176','#cab27f'];
 const ink=(col,u,v,w,h)=>{paper.fillStyle=col;paper.fillRect(u,v,w,h)};
 ink('#372d29',0,0,1024,384);
 for(let row=0;row<6;row++){
  const base=row*64+63;
  let run=0,colour,size;
  for(let u=0;u<1024;){
   if(!run--){
    colour=cloth[Math.floor(r.rand()*cloth.length)];
    size=37+Math.floor(r.rand()*21);run=r.rand()>.81?2+Math.floor(r.rand()*6):0
   }
   const d=Math.floor(5+r.rand()*8),top=base-size;
   ink(colour,u,top,d-1,size);
   ink('#ffffff32',u,top,1,size);
   ink('#2318083d',u+d-2,top,1,size);
   ink('#201c1938',u,top,d-1,4);
   ink('#e8d199ad',u+1,top+5,d-3,1);
   for(let k=0;k<5;k++)ink('#fff7dc8c',u+2,top+10+k*2,d-4,1);
   if(r.rand()>.23){
    ink('#ebe9d5',u,base-12,d-1,8);
    ink('#4542359e',u+1,base-10,d-3,1);
    ink('#4542359e',u+1,base-8,d-3,1)
   }
   u+=d
  }
 }
 function books(x,z,base,wide){
  r.wood(x,base+1.323,z,wide,2.684,.43,0x584638);
  r.hit(x,base,z,wide,2.754,.868);
  const count=Math.round(wide/1.323);
  for(let k=0;k<=count;k++)r.wood(x+wide*(k/count-.5),base+1.36,z+.207,.051,2.587,.587,0xb19a7f);
  for(let h=0;h<=6;h++){
   const v=base+.112+.424*h;
   r.wood(x,v,z+.147,wide,.057,.668,0xc9b392);
   if(h===6)break;
   const row=(h+Math.round(32+x))%6,t=(row+1)/6,b=row/6;
   const u=wide*.5,mirror=x<0,m=mirror?1:0,n=1-m,f=z+.402;
   const a=[x-u,v+.028,f],c=[x+u,v+.399,f];
   shelf.tri(a,[x+u,v+.028,f],c,0xfdf7f1,[m,b,n,b,n,t]);
   shelf.tri(a,c,[x-u,v+.399,f],0xfdf7f1,[m,b,n,t,m,t])
  }
 }
 for(let j of [-1,0,1])books(6.98*j,-13.185,y,6.827);
 for(let j of [-1,1])books(6.63*j,-13.186,level,8.511);
 const bg=new T.BufferGeometry();
 bg.setAttribute('position',new T.Float32BufferAttribute(shelf.p,3));
 bg.setAttribute('uv',new T.Float32BufferAttribute(shelf.uv,2));
 const spines=new T.Mesh(bg,new T.MeshBasicMaterial({map:texture(paper),color:0xf5eddf}));
 spines.name='Reading stacks';r.root.add(spines);
 for(let i=-4;i<=4;i++){
  let a=i*.19,x=-7.671+3.231*Math.sin(a),z=3.326+3.231*Math.cos(a);
  r.wood(x,y+.507,z,.645,1.034,.767,0xd2c1a1,a);
  r.box(x,y+1.038,z,.667,.117,.868,white,a);
  r.hit(x,y,z,.648,1.071,.799,false,-a);
  if(!i||i===3){
   r.box(x,y+1.267,z,.088,.397,.129,metal);
   r.box(x,y+1.463,z,.689,.422,.094,0x212a30,a)
  }
 }
 r.label('INFORMATION',-7.671,y+.676,7.043,1.898,.34,0,'#574739','#e9dfc8');
 r.label('Learning Commons',.061,y+3.069,-13.527,6.941,.821,0,'#393935','#eee8da','LEE WEE NAM LIBRARY');
 r.label('Level 4',-5.036,level+2.482,-13.49,3.837,.998,0,'#433c37','#ede7dc');
 for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++){
  r.lamp(i*2.971,19.49,j*3.791,1.47,.186,.673,0xfffaeb);
  if(i*i+j*j>10)r.lamp(i*2.971,12.826,j*3.791,1.32,.152,.371)
 }
 for(let h of [17.18,17.53,17.89])for(let j of [-1,1])r.wood(j*13.19,h,0,.678,.162,27.04,0xb8a689);
 // Keep a generous opening including both fixed windows and sliding
 // leaves. The follow camera can be on the far side of a threshold.
 const door=new T.Box3().setFromPoints([-3.55,3.55].flatMap(x=>[13.39,14.632].flatMap(z=>[r.v(x,y-.15,z),r.v(x,12.947,z)])));
 const bounds=[-13.826,13.826,-13.911,14.3,y-.186,19.81];
 r.exitSight={bounds,site:r.site,gaps:[[-3.58,3.58,y-.166,13.03,13.736]]};
 r.enclosedView=(at,frustum)=>{
  const p=Venues.local(r.site,at);
  return Math.abs(p.x)<13.326&&p.z>-13.417&&p.z<13.385&&p.y>9.584&&p.y<19.233&&!frustum.intersectsBox(door)&&bounds
 };
 r.contains=p=>Math.abs(p.x)<13.966&&p.z>-13.914&&p.z<14.407&&p.y>8.62&&p.y<19.73;
 r.update=(_dt,p,inside)=>{
  r.root.visible=inside||(p.z>9&&p.z<55&&Math.abs(p.x)<29&&p.y<22)
 };
 r.finish();return r
}

// Hanging climbers, palms and curved timber seating at the atrium gardens.
function spineGarden(s,plants,x,z,j,side){
 let keep=seed;seed=20733+133*j+19*side;
 let lo=4.759,y=5.19,k=2.24,r=1.34,n=23,wall=0x935d40;
 const ring=(q)=>s.ring(x,z,q,n,r/k);
 s.belt(ring(k),ring(k),lo,y,wall);
 s.belt(ring(k+.13),ring(k+.13),y,y+.109,0xbe9464);
 s.cap(ring(k+.13),y+.105,0x956d4a);
 s.cap(ring(k-.215),y+.129,0x574f3a);
 recordPrism(s,ring(k),lo,y+.105);
 const green=()=>pick([0x33632f,0x487837,0x65933f,0x608032,0x78a642,0x437c31]);
 for(let i=0;i<15;i++){
  let a=i*tau/15;
  plants.shrub(x+1.39*Math.cos(a),y+.41,z+.741*Math.sin(a),.709,.36+.27*rand(),.68,green(),a)
 }
 if(j%3===1){
  // A planted cable trellis reaching the white roof truss, open at eye level.
  for(let i=0;i<9;i++){
   let a=i/9*tau,u=x+1.49*Math.cos(a),v=z+.91*Math.sin(a);
   let hx=x+.47*Math.cos(a),hz=z+.482*Math.sin(a);
   brace(s,[u,y+.1,v],[hx,19.69,hz],.022,0x627062,4);
   let count=10+Math.floor(rand()*7);
   for(let k=0;k<count;k++){
    let f=(k+.165)/16,h=lerp(y+.2,19.58,f),m=.42+rand()*.23-.15*f;
    if(rand()<.11&&f>.24)continue;
    plants.shrub(lerp(u,hx,f)+(rand()-.5)*.22,h,lerp(v,hz,f),m,.62+rand()*.25,m,green(),a+k*.713)
   }
  }
  s.band(x,z,.57,.57,19.41,19.718,0x77766c,14)
 }else{
  plants.palm(x+.13,y,z,6.437+.47*rand(),2.98);
  plants.palm(x-1.09,y,z+.19,5.53+rand()*.42,2.43,-.59);
  plants.palm(x+1.1,y,z-.23,4.624,1.924,.51)
 }
 seed=keep
}
// A small, procedurally printed group of six shop fronts shared along
// the concourse. Sign categories are illustrative, not a tenant map.
function plazaWindows(s){
 const art=canvas(1024),batch=new Batch(),box=Nantah.facade(s);
 const labels=[['BOOKSHOP','#3c4d55','#d3def0'],['FOOD COURT','#74382c','#ffe5b2'],['COFFEE','#374740','#e5d4ae'],['MARKET','#305f47','#eaf494'],['BAKERY','#774430','#f8dcbb'],['STATIONERY','#2f4a60','#bdddeb']];
 const quad=(v,x,h,w,d,j,u,U)=>{
  const point=(i,y)=>s.v(x-v*i*w,h+y*d,15.155*v);
  const top=1-(j*170+u)/1024,bottom=1-(j*170+U)/1024;
  const a=point(-.5,0),b=point(.5,0),c=point(.5,1),e=point(-.5,1);
  batch.tri(a,b,c,0xffffff,[0,bottom,1,bottom,1,top]);
  batch.tri(a,c,e,0xffffff,[0,bottom,1,top,0,top])
 };
 for(let j=0;j<6;j++){
  art.save();art.translate(0,j*170);
  const [name,col,ink]=labels[j];
  art.fillStyle=col;art.fillRect(0,0,1024,169);
  art.fillStyle='#171f21';art.fillRect(0,43,1024,126);
  art.textAlign='center';art.fillStyle=ink;
  art.font='bold 31px Arial,sans-serif';art.fillText(name,505,32);
  art.font='bold 12px Arial,sans-serif';art.fillText('NORTH SPINE',82,26);
  art.font='15px Arial,sans-serif';art.fillText('0'+(j+1),960,27);
  for(let i=0;i<14;i++){
   const x=7+i*72;
   art.fillStyle=i%3===0?'#364143':'#263032';art.fillRect(x,46,70,120);
   art.fillStyle='#efdbc1';art.fillRect(x+14,48,41,2);
   if(i===6||i===7){
    art.fillStyle='#95846f';art.fillRect(x+2,126,66,37);continue
   }
   const palette=j===1||j===4?['#e1b168','#794632','#9c6940','#efc480','#513322']:['#b79564','#54777f','#b6a989','#8a543e','#d4b67e'];
   for(let k=0;k<4;k++){
    const y=158-k*21;
    art.fillStyle='#b69870';art.fillRect(x+2,y,67,2);
    for(let t=0;t<9;t++){
     const h=9+Math.round(7*Math.abs(Math.sin(i*2.116+k+t)));
     art.fillStyle=palette[(i+k*t+j+k+t)%5];
     art.fillRect(x+4+t*7,y-h,6,h)
    }
   }
   art.fillStyle=i%2?'#d7b578':'#834433';art.fillRect(x+3,58,64,15);
   art.fillStyle='#f6ebcf';art.fillRect(x+9,62,37,2);art.fillRect(x+9,67,25,2)
  }
  const shine=art.createLinearGradient(0,42,0,166);
  for(const [k,c]of [[0,'#101821b4'],[.21,'#c7e6ed24'],[.57,'#93b6c338'],[1,'#171c21bc']])shine.addColorStop(k,c);
  art.fillStyle=shine;art.fillRect(0,44,1024,125);art.restore()
 }
 for(let v of [-1,1])for(let [i,x]of [-45.32,-18.44,8.29,34.96,61.83,88.21].entries()){
  const j=v>0?i:(i+3)%6;
  const point=(a,y)=>s.v(x-v*a*19.541,y,16.731*v);
  const a=point(-.5,4.721),b=point(.5,4.721),c=point(.5,7.954),d=point(-.5,7.954);
  const hi=1-(j*170+45)/1024,lo=1-(j*170+167)/1024;
  batch.tri(a,b,c,0xffffff,[0,lo,1,lo,1,hi]);batch.tri(a,c,d,0xffffff,[0,lo,1,hi,0,hi]);
  quad(v,x,8.044,19.631,.895,j,1.3,41);
  for(let k of [-1,1]){
   box(x+9.772*k,6.366,15.961*v,.327,3.45,1.651,0x45423c);
   box(x+.194*k,5.917,15.129*v,.048,.808,.081,0xc4bdb4);
   box(x+1.077*k,5.876,15.267*v,2.09,.094,.084,0x9eb1b1);
   box(x+5.467*k,5.431,15.999*v,6.093,.913,.519,i%2?0xb9865e:0x777971);
   box(x+5.467*k,5.944,15.94*v,6.188,.146,.724,0xd4c8af)
  }
  for(let k=-4;k<=4;k++){
   box(x+k*2.17,6.355,v*15.309,.081,3.095,.105,0x344044);
   if(!k)continue;
   box(x+2.171*k,8.003,v*15.182,.493,.071,.263,0xf6edbb)
  }
  recordPrism(s,rectangle(x,15.466*v,19.672,.372),4.68,8.81)
 }
 const obj=batch.build(new T.MeshBasicMaterial({map:texture(art),side:T.DoubleSide}),false,false);
 obj.name='North Spine · retail arcade'
}

function plazaWalk(s){
 const box=Nantah.facade(s),metal=0x545b5c;
 // Dark mall fronts at pedestrian height and glass parapets above.
 for(let d of [-1,1]){
  box(11.39,9.264,15.509*d,178.11,.818,.653,0x414546);
  box(11.39,9.748,15.43*d,178.11,.132,.581,metal);
  for(let j=0;j<44;j++){
   const x=-72.98+4.057*j;
   box(x,10.311,15.632*d,4.015,.985,.071,0xa4b9b5);
   box(x,10.874,15.61*d,4.063,.104,.139,0x505855);
   box(x+2.017,10.314,15.606*d,.061,1.112,.116,0x565b55)
  }
  // Join the glass edges with a low band of cascading planting.
  for(let k=0;k<6;k++){
   const x=-59.16+k*26.79;
   box(x,10.141,15.09*d,6.924,.574,.978,0x565344);
   for(let j=-7;j<=7;j++){
    const u=x+j*.467,colour=[0x496831,0x607d3a,0x375c34,0x7d9949][(j+k+8)%4];
    const h=.699+.277*Math.sin(k+4.11*j);
    box(u,10.391,d*14.72,.498,.313+.16*Math.sin(j*2.876),.828,colour,.041*j);
    for(let p of [-1,1]){
     const uv=(dx,y,z)=>s.v(u+dx,y,d*z);
     s.tops.tri(uv(p*.23,10.409,14.516),uv(.149*p,10.32-h,14.186),uv(-p*.064,10.281,14.312),colour,undefined,s.i)
    }
   }
  }
  for(let j=0;j<13;j++){
   const x=-65.73+13.05*j;
   box(x,4.797,6.649*d,.157,.087,3.168,0x9c9284);
   box(x,4.805,12.581*d,.161,.088,3.297,0x9c9284)
  }
 }
 // Circular tables, tray return and four-legged chairs at the food
 // court. This furniture never intrudes into the central accessible aisle.
 const r=new RoomKit(s,'North Spine Plaza · 共享桌',111);
 r.viewBounds=[13,7,0,88,12];
 for(let [j,x]of [-32.85,6.31,45.45,84.614].entries()){
  for(let d of [-1,1])for(let k of [-1,1]){
   const u=x+k*2.4,z=d*9.8;
   r.round(u,5.407,z,.781,.074,j%2?0xeee4cb:0xdac49e);
   r.round(u,5.026,z,.067,.684,metal);
   r.round(u,4.77,z,.326,.117,0x444a45);
   r.hit(u,4.719,z,1.296,.713,1.24);
   for(let m=0;m<4;m++){
    const a=m*PI/2,t=u+1.138*Math.cos(a),q=z+1.138*Math.sin(a);
    r.box(t,5.148,q,.438,.094,.526,0x916649,-a);
    r.box(t+.203*Math.cos(a),5.356,q+.203*Math.sin(a),.071,.416,.491,0xb68359,-a);
    r.hit(t,4.729,q,.447,.756,.45);
    for(let e of [-1,1])for(let f of [-1,1])r.box(t+e*.167,4.914,q+f*.199,.032,.421,.032,metal);
    if(m%2===1&&d*Math.sin(a)<0){
     r.action(t,4.68,q,1.491,'休息一下',()=>Venues.sit(r.v(t,5.929,q),r.site.angle+a-PI/2,true),.048)
    }
   }
   if((j+k*d)%2===0){
    r.round(u+.22,5.56,z+.17,.092,.256,0xb28855);
    r.round(u+.22,5.697,z+.17,.108,.033,0x605145);
    r.box(u-.286,5.464,z-.128,.44,.036,.325,0x474445,-.147);
    r.box(u-.286,5.487,z-.128,.42,.02,.279,0xf3e3c5,-.147)
   }
  }
 }
 r.finish();
 r.update=(_dt,p)=>{r.root.visible=Math.abs(p.z)<25.04&&p.x>-69&&p.x<119&&p.y<23};
 plazaWindows(s)
}

function spineShops(s){
 const box=Nantah.facade(s);
 for(let d of [-1,1]){
  for(let [j,x]of [-45.32,-18.44,8.29,34.96,61.83,88.21].entries()){
   let y=4.72,v=d*15.619;
   box(x,8.49,v,19.65,1.053,.61,j%2?0x515b5e:0x8c644a);
   box(x,7.934,v,19.97,.112,.91,0xc2c2ae);
   box(x,8.966,v,19.97,.118,1.12,0x9c9283);
   for(let i=-4;i<=4;i++){
    let u=x+i*2.17;
    box(u,y+1.671,v,.104,3.43,.22,0x2b393d);
    box(u+1,7.691,v,1.56,.039,.449,0xf8e5b2);
    if((i+1)%4===0)box(u+.21,y+1.21,v,.164,2.4,.223,0x293738)
   }
   for(let k of [-1,1]){
    let u=x+k*8;
    box(u,6.06,d*14.652,1.34,2.497,.252,0x2a3234);
    box(u,6.396,d*14.491,1.12,1.416,.153,j%2?0x9b745a:0x75888a);
    for(let n=0;n<4;n++)box(u,6.23+n*.23,d*14.402,.622+(n%2)*.21,.055,.051,0xd9d4b8)
   }
  }
 }
 // Fans under the white trusses. Hubs and blades share the static detail pass.
 for(let x of [-49,-13,22,56,89]){
  s.post(x,18,0,.059,5.02,0x686864);
  s.post(x,15.493,0,.23,.394,0x5c6063);
  for(let j=0;j<6;j++){
   let a=j*PI/3+x*.25;
   box(x+1.85*Math.cos(a),15.45,1.85*Math.sin(a),3.634,.065,.241,0x46494a,a)
  }
 }
}
