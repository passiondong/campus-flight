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
  for(let i=0;i<7;i++)s.box(x,2,x<0&&i===4?36.33:x<0&&i===3?28.47:z+8.38*i,.68,11,.7,0xe3ded2)
 }
 const old=recording;
 recording=null;
 centralVerandas(b,s.i,s.walls,s.tops,s.f);
 recording=old;
 const F=setAxis(s,-28.94,32.4,PI/2);
 F.base=s.base+.204;
 const R=new RoomKit(F,'Central Library · 阅览室',57);
 const y=.18,blue=0x0c455d,orange=0xe59044,pale=0xe7e3da,timber=0xc0946c;
 R.contains=p=>p.z<.08&&p.z> -21.18&&Math.abs(p.x)<9.81&&p.y>.13&&p.y<3.91;
 R.part('floor',0,y-.133,-10.15,19.72,.265,21.77,0xbfc6c5);
 R.hit(0,y-7.6,-10.09,19.76,7.6,21.73,true);
 R.box(0,3.79,-10.46,19.72,.191,21.47,pale);
 R.door(0,y,0,3.94,2.48,1,'READING ROOM','CENTRAL LIBRARY');
 R.spines=collectionTexture(R);
 for(let j of [-1,1]){
  R.part('glass',j*6.51,1.91,0,6.43,3.46,.05,0x87a9b8);
  R.hit(j*6.51,y,0,6.46,3.53,.1);
  for(let i=0;i<4;i++)R.box(j*(3.35+i*2.13),1.916,0,.1,3.46,.19,blue);
  R.box(j*6.52,1.33,0,6.38,.067,.087,orange);
  R.box(j*6.52,3.478,0,6.38,.427,.134,blue);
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
