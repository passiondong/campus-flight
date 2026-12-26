'use strict';
// An original public reading room behind the west portal. Keep the map
// footprint above it and recess just the lower course of the west wall.
function kentLibrary(s){
 const shell=outline(s),b=s.b,style=elevation(b),c=wallColor(b,style);
 const cut=shell.findIndex(([x,z],i)=>x< -26&&z<17&&shell[(i+1)%shell.length][1]>43);
 if(cut<0)return false;
 const poly=shell.slice(),[a,v]=shell[cut],[u,w]=shell[cut+1];
 const edge=z=>[a+(u-a)*(z-v)/(w-v),z];
 poly.splice(cut+1,0,edge(22.6),[-7.9,22.6],[-7.9,42.2],edge(42.2));
 s.mass(poly,.352,3.688,1,c,0xbcc2be,style);
 s.mass(shell,4.04,b.h-4.04,5,c,0xc9c9bc,style);
 s.belt(shell,shell,-8.9,.377,0x91978e);
 s.cap(shell,.361,0x86897d);
 for(let [x,z] of [[-30.3,.15],[28.3,.15]]){
  for(let i=0;i<7;i++)if(x>0||i!==3&&i!==4)s.box(x,2,z+8.38*i,.68,11,.7,0xe3ded2)
 }
 const old=recording;
 recording=null;
 centralVerandas(b,s.i,s.walls,s.tops,s.f);
 recording=old;
 const F=setAxis(s,-28.94,32.4,PI/2);
 F.base=s.base+.204;
 const R=new BridgeGallery(F,'Central Library · 阅览室',91);
 const y=.18,blue=0x393b3d,orange=0xb98456,pale=0xeeeae1,timber=0xc28959;
 R.contains=p=>p.z<.08&&p.z> -21.18&&Math.abs(p.x)<9.81&&p.y>.13&&p.y<3.91;
 R.part('floor',0,y-.133,-10.15,19.72,.265,21.77,0xe2ded4);
 R.hit(0,y-7.6,-10.09,19.76,7.6,21.73,true);
 R.box(0,3.79,-10.46,19.72,.191,21.47,pale);
 R.door(0,y,0,3.94,2.48,1,'','');
 R.spines=collectionTexture(R);
 R.displayBridge();
 for(let j of [-1,1]){
  R.part('glass',j*6.51,1.91,0,6.43,3.46,.05,0x87a9b8);
  R.hit(j*6.51,y,0,6.46,3.53,.1);
  for(let i=0;i<4;i++)R.box(j*(3.35+i*2.13),1.916,0,.1,3.46,.19,0x764329);
  R.box(j*6.52,1.33,0,6.38,.036,.087,0x99a9a8);
  R.box(j*6.52,3.478,0,6.38,.427,.134,0x634431);
  R.wood(j*9.68,1.92,-10.44,.17,3.53,20.95,timber);
  R.box(j*9.562,.472,-10.46,.083,.588,20.96,blue);
  R.wood(j*9.577,2.94,-10.44,.09,.121,20.96,0x754329);
  for(let t=0;t<59;t++)R.wood(j*9.565,1.94,-.344-t*.352,.106,3.532,.089,0xa37957);
  R.label('QUIET STUDY',j*9.461,2.1,-7.746,3.793,.632,-j*PI/2,'#fff7dc','#134559');
  for(let z of [-6.6,-12.54])studyTable(R,j*5.113,y,z,j);
  for(let z of [-16.44,-19.35])libraryStack(R,j*5.17,y,z,6.99);
  for(let z of [-1.58,-9.63,-15.144])indoorPot(R,j*(z===-1.58?3.788:8.894),y,z);
  readingSofa(R,j*8.871,y,-3.18,j);
  for(let t=0;t<3;t++){
   const x=j*(1.6+t*3.19);
   R.wood(x,3.626,-10.5,.112,.125,20.77,timber);
   for(let z of [-3.6,-8.93,-14.26,-18.66]){
    R.box(x,3.477,z,.21,.12,3.474,blue);
    R.lamp(x,3.407,z,.152,.038,3.351)
   }
  }
 }
 R.box(0,1.931,-20.91,19.46,3.56,.16,blue);
 R.wood(0,.896,-20.793,19.41,1.414,.076,timber);
 R.label('KENT RIDGE',0,2.418,-20.806,5.63,1.044,0,'#fcf6dc',null,'S I N G A P O R E');
 R.box(0,1.603,-20.758,19.44,.052,.059,orange);
 R.box(0,3.118,-14.597,6.21,.55,.163,blue);
 R.label('阅 览 区    /    COLLECTIONS',0,3.127,-14.507,5.764,.39,0,'#ffffff');
 for(let i of [-1,1])R.box(i*2.41,3.54,-14.597,.035,.354,.055,blue);
 for(let [i,p] of R.npc.entries())Object.assign(p,{id:'clb'+i,face:i?'jay':'maya',name:i?'Ren':'Tara'});
 R.npcAt('clb2',1.285,y,-18.28,-.607,'hiker','Ada','读书会成员','look_around');
 R.finish();
 return true
}

// BookBridge, seen from the west landing. Glass, timber, spines and the
// slatted soffit have separate depths; no photographs are used as textures.
class BridgeGallery extends RoomKit{
 surface(key){
  if(key==='archive')return new T.MeshStandardMaterial({
   map:this.spines,emissiveMap:this.spines,emissive:0xffc075,
   emissiveIntensity:1.21,envMapIntensity:.14,roughness:.72
  });
  if(key==='brass')return new T.MeshStandardMaterial({
   metalness:.44,roughness:.38,envMapIntensity:.5,emissive:0x271707
  });
  if(key==='canopy')return new T.MeshStandardMaterial({roughness:.65,metalness:.21,envMapIntensity:.33});
  return super.surface(key)
 }
 displayBridge(){
  const bronze=0x79462c,frame=0x5d3826,smoke=0x42433f;
  const brass=(x,y,z,w,h,d,c=bronze)=>this.part('brass',x,y,z,w,h,d,c);
  const batten=(x,y,z,w,h,d,c)=>this.part('canopy',x,y,z,w,h,d,c);
  // Full-height fixed panes. The middle pair of leaves still use RoomKit.
  for(let j=-5;j<=5;j++){
   if(Math.abs(j)<3)continue;
   const x=j*1.804;
   brass(x,5.386,.114,.122,3.845,.187,j%3?bronze:frame);
   brass(x,1.962,.105,.114,3.41,.152,bronze)
  }
  for(let r of [-1,1]){
   this.part('glass',r*4.737,5.301,.012,9.44,3.964,.055,0xcccaca);
   brass(r*1.974,1.429,.182,.107,2.439,.135,frame);
   this.lamp(r*1.975,1.408,.252,.012,2.342,.009,0xe1c9a7);
   this.box(r*8.588,.437,-.273,2.173,.533,.519,0x803335);
   this.shade(r*3.868,.18,-.15,1.451,2.41,.53,1.05)
  }
  for(let y of [2.751,3.733,5.822,7.176])brass(0,y,.117,19.254,.084,.191,y===2.751?frame:bronze);
  // Keep the lettering between the two door jambs. A narrow transom
  // and smoked sidelight sit in front of the existing sliding mechanism.
  this.box(0,3.126,.176,6.67,.753,.096,smoke);
  brass(0,2.758,.223,6.731,.112,.057,frame);
  brass(0,5.038,.241,.094,4.485,.061,bronze);
  for(let j of [-1,1]){
   brass(j*1.977,5.002,.21,.105,4.402,.102);
   brass(j*3.29,3.702,.226,.113,7.068,.164,frame);
   brass(j*2.635,1.665,.176,1.244,.064,.116);
   for(let i=0;i<8;i++)this.round(j*(2.09+i*.144),1.467,.059,.015,.032,0x737471)
  }
  // The projected halo is drawn into a small sign, not added as scene bloom.
  const c=canvas(1536,155);
  c.font='900 99px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.shadowColor='#a1cbff';c.fillStyle='#faffff';
  for(let d of [32,12,3]){c.shadowBlur=d;c.fillText('CENTRAL   LIBRARY',768,86,1445)}
  const sign=new T.Mesh(new T.PlaneGeometry(3.641,.459),new T.MeshBasicMaterial({
   map:texture(c),transparent:true,depthWrite:false,toneMapped:false
  }));
  sign.position.set(0,3.013,.282);sign.name='Central Library · illuminated lettering';this.root.add(sign);
  // The rare-book cases sit on a pale gallery beam with rounded shelf ends.
  this.box(0,3.671,-.558,19.72,.493,.393,0xcfd1c5);
  this.wood(0,5.247,-.812,18.748,2.591,.127,0x754330);
  this.part('glass',0,4.823,-.176,19.163,2.661,.037,0x91bbbb);
  // A through-slot separates the two tiers of shelving. The recess and
  // slim uprights follow the same 1.18 m bay as the rows of book spines.
  const courses=[3.962,4.416,4.87,5.424,5.878,6.332];
  for(let i=0;i<courses.length;i++){
   const y=courses[i];
   this.wood(0,y,-.56,18.011,.072,.571,0xd99d58);
   brass(0,y-.024,-.252,17.989,.037,.082,0xc89a68);
   if(i!==3)this.lamp(0,y-.05,-.316,17.946,.023,.105,0xffd388);
   for(let side of [-1,1])this.round(side*8.996,y,-.555,.286,.071,0xd9a25d);
   if(i===5)break;
   for(let j=-7;j<=7;j++){
    const x=1.18*j,offset=(j*7+i*29+168)%11;
    const w=offset===3?.767:offset===9?.888:1.105;
    if(i!==2)this.part('archive',x+(w-1.114)*.5,y+.207,-.492,w,.304+.004*offset,.236+offset*.012,0xffefcd,offset%2?PI:0);
    if(w<1){
     for(let t=0;t<5;t++){
      const W=(1.093-w)*(.72+.21*this.rand());
      // Retain the seeded sequence for furniture placed after the gallery.
      if(i!==2)this.wood(x+.531-W/2,y+.066+t*.048,-.444,W,.044,.195,0xb98765+t*0x050411)
     }
    }
   }
  }
  for(let i=-8;i<8;i++)this.wood((i+.5)*1.18,5.146,-.52,.043,2.38,.485,0xc89760);
  this.part('glass',0,5.144,-.337,17.604,.463,.021,0x8d9a92);
  this.wood(0,6.409,-.518,18.294,.089,.595,0xe7b468);
  // At the entrance the bronze baffles recede in perspective. Slim recessed
  // lights break the rhythm without any point lights or extra shadow passes.
  for(let i=-62;i<=62;i++){
   const x=i*.181;
   batten(x,7.195,3.468,.083,.253,8.489,0x666564);
   batten(x,7.056,3.468,.067,.018,8.48,0xe2dfd6);
   if((i+64)%13===0){
    for(let j=0;j<3;j++)this.lamp(x+.091,7.107,1.369+2.546*j,.067,.048,1.237,0xfffaea)
   }
  }
  // Continuous alternating-width bands run from the landing into the lobby.
  batten(0,.186,3.452,21.786,.029,5.374,0xc2bfba);
  for(let i=-13;i<=13;i++){
   const x=i*.776;
   batten(x,.208,3.439,i%3===0?.253:.154,.019,5.373,i%3===0?0x777a7c:0x928f8e);
   for(let z of [1.471,3.327,5.163])batten(x+.369,.221,z,.773,.006,.015,0xb0b2b3)
  }
  for(let z of [-.53,-.899,-1.262])this.part('floor',0,.194,z,6.152,.021,.237,0x656967);
  for(let x of [-2.317,-1.158,0,1.158,2.317])for(let i=0;i<7;i++){
   this.lamp(x,3.665,-1.263-i*1.529,.296,.03,.612,0xfff8ed)
  }
  for(let j of [-1,1]){
   this.round(j*2.813,.19,.458,.221,.074,0x383d41);
   this.round(j*2.813,.72,.458,.027,1.076,0x545860);
   this.box(j*2.813,1.321,.458,.575,.438,.039,0x393d41);
   this.label(j<0?'WELCOME':'LIBRARY',j*2.813,1.326,.486,.519,.379,0,'#e8edf1','#214956',j<0?'IN':'OUT');
  }
 }
}
