'use strict';
// A teaching room looking through the glass to the banners opposite.
// Instrument names and samples are invented for the campus display.
// The screen is driven entirely locally. No accounts or live price feed.
const BizLab=(()=>{
 const {levels}=BusinessSchool;
 const Y=levels[2],near=-9.04,far=-16.145,left=-8.574,right=6.902;
 const cream=0xe1ddd0,wall=0xb8b1a3,black=0x19191a,iron=0x5e6060,
  wood=0xddbc8f,vase=0x958459,grey=0x90867d,glass=0x568d8c,red=0x99253c;
 const ticker=['ORCH','CAMP','BAY','SURF','NOVA','TOWN','COCO','SHR','PINE','RIVR','FIVE','VERD'];
 function display(r){
  const g=canvas(2048,64);
  g.fillStyle='#131318';g.fillRect(0,0,2048,64);
  g.textAlign='left';g.textBaseline='middle';
  for(let [i,name]of ticker.entries()){
   const x=i*2048/ticker.length+8,up=i%3!==1&&i%5!==0;
   g.font='bold 21px Consolas, monospace';g.fillStyle='#c7d2b1';g.fillText(name,x,34);
   g.fillStyle=up?'#81ca65':'#ec5850';
   g.fillText((up?'▲ ':'▼ ')+(4+7*Math.cos(.68*i)**2).toFixed(2),x+65,34)
  }
  for(let x=0;x<2048;x+=3){g.fillStyle='#110e194a';g.fillRect(x,0,1,64)}
  const map=texture(g);map.wrapS=T.RepeatWrapping;map.repeat.x=1.447;
  const m=new T.MeshBasicMaterial({map});
  const o=new T.Mesh(new T.PlaneGeometry(13.583,.265),m);
  o.position.set(-.764,Y+2.934,far+.573);r.root.add(o);
  o.name='BIZ1 · classroom simulation ribbon';
  r.box(-.768,Y+2.931,far+.497,13.683,.352,.111,black);
  for(let j=0;j<5;j++)r.box(-7.34+3.247*j,Y+3.269,far+.478,.031,.443,.041,iron);
  r.labTick=(dt,p)=>{
   if(Math.abs(p.x)<21&&p.z<1&&p.z> -24&&Math.abs(p.y-Y-1.67)<5.18)
    map.offset.x=(map.offset.x+dt*.038)%1
  };
  r.graphic('bizticker',455,112,(c,w,h)=>{
   c.fillStyle='#121118';c.fillRect(-2,-2,w+4,h+4);
   c.font='bold 18px Consolas';c.textAlign='left';
   for(let j=0;j<3;j++){
    c.fillStyle=j===0?'#d9c886':'#ef514f';
    c.fillText(['INVESTMENT & TRADING LAB','MARKET SESSION   /   DEMO   02','MONDAY        09:00        OPEN'][j],25,30+31*j)
   }
   for(let y=0;y<112;y+=4){c.fillStyle='#1312175b';c.fillRect(0,y,w,1)}
  },left+.19,Y+2.749,-12.847,3.511,.773,PI/2)
 }
 function monitor(g,w,h,i){
  g.fillStyle='#13202c';g.fillRect(-1,-1,w+2,h+2);
  g.fillStyle='#34424c';g.fillRect(0,0,w,22);
  g.fillStyle='#ffb34c';g.font='bold 13px Consolas';g.textAlign='left';g.fillText('TRAINING    /    '+ticker[i],9,16);
  g.strokeStyle='#FFFFFF22';g.lineWidth=1;
  for(let j=0;j<=4;j++){
   g.beginPath();g.moveTo(7,34+19*j);g.lineTo(w-7,34+19*j);g.stroke();
   g.beginPath();g.moveTo(13+j*40,27);g.lineTo(13+j*40,133);g.stroke()
  }
  let y=65;
  for(let k=0;k<29;k++){
   const x=12+k*7,v=11*Math.sin(k*.59+i*3)+13*Math.cos(5*k+i),u=clamp(y+v,37,102);
   g.fillStyle=u<y?'#4ad1b0':'#ff735b';
   g.fillRect(x,Math.min(y,u),4,Math.max(2,Math.abs(y-u)));g.fillRect(x+1,Math.min(y,u)-4,1,Math.abs(y-u)+9);
   g.fillRect(x,129,4,-Math.abs(v)*.772);y=u
  }
  for(let j=0;j<6;j++){
   g.font='bold 10px Consolas';g.fillStyle=j%3===1?'#df7356':'#7cce9e';
   g.fillText(ticker[(i+2*j)%12]+'  '+(2.67*j+1.5*i).toFixed(1),221,39+15*j)
  }
 }
 function workstation(r,x,z,a,n,lively,person){
  const c=Math.cos(a),s=Math.sin(a),p=(u,h,v)=>[x+u*c-v*s,Y+h,z+v*c+u*s];
  const solid=(u,h,v,w,b,d,t)=>r.box(...p(u,h,v),w,b,d,t,-a);
  solid(0,.837,-.168,.229,.046,.178,black);
  solid(0,1.011,-.222,.057,.342,.032,iron);
  solid(0,1.196,-.205,.63,.371,.057,black);
  if(lively){
   r.graphic('mrb-quotes'+n%3,282,141,(...q)=>monitor(...q,n%3),...p(0,1.199,-.173),.602,.335,-a)
  }else solid(0,1.203,-.171,.609,.344,.016,0x252731);
  solid(0,.835,.239,.405,.031,.135,black);
  for(let j=0;j<5;j++)solid(-.033,.854,.189+j*.023,.303,.007,.006,0x5a585b);
  solid(.371,.821,.215,.164,.018,.181,0x323135);
  r.part('soft',...p(.364,.851,.222),.033,.021,.062,0x303035,-a);
  solid(-.483,.823,.208,.179,.016,.094,0xece8e1);
  const [u,h,v]=p(0,0,.768);
  r.chair(u,v,a,ebony());
  function ebony(){return 0x282427}
  r.hit(u,Y,v,.483,.831,.482,false,a);
  r.part('fabric',...p(0,.739,.987),.471,.282,.047,0x222326,-a,.087);
  r.beam(p(-.221,.299,.767),p(.224,.299,.767),.057,0x3f4444);
  if(person){
   r.npcAt('bizlab'+n,u,Y,v,a,n%2?'hiker':'walker',person,'实验室学生','reading');
   Object.assign(r.npc.at(-1),{seated:true,desk:'laptop',deskTop:.854,bookZ:.526})
  }else{
   r.action(...p(0,0,.984),1.411,'模拟终端 · 入座 '+n,()=>{
    Venues.sit(r.v(u,h+1.248,v),a+r.site.angle);
    Object.assign(Venues.seat,{desk:'laptop',deskTop:.854,bookZ:.526,terminal:true});
    Object.assign(Venues.seat,{booth:n%2?1:-1});Avatar.boothView()
   },.19,.273)
  }
 }
 function desks(r){
  r.deck=Y;
  for(let [j,[z,d]]of [[near-.466,-1],[-12.497,1],[-12.574,-1],[far+.561,1]].entries()){
   const mid=j===1||j===2;
   const w=10.023,x=.354,t=z+(mid?.389*d:0);
   r.wood(x,Y+.779,t,w,.066,.724,wood);
   r.box(x,Y+.684,t,w,.151,.055,iron);
   r.box(x,Y+.81,t-.261*d,w,.026,.149,0x373433);
   r.hit(x,Y,t,w,.822,.728);
   r.shade(x,Y,t,w,.688,.781,.453);
   for(let k=0;k<5;k++)r.box(x+(k-2)*2.497,Y+.373,t,.06,.779,.581,0x625956);
   for(let k=0;k<8;k++){
    const id=j*8+k+1;
    workstation(r,x+1.249*(k-3.5),t,d>0?0:PI,id,id%3===1||id%8===0,({4:'Natalie',13:'Louis',28:'Mina'})[id])
   }
  }
 }
 function build(s,r){
  const x=(left+right)/2,w=right-left,z=(near+far)/2,d=near-far,y=Y;
  // Two glass returns and the red strip in front of the teaching board.
  r.wall(left,z,.217,d+.156,y,4.046,cream);
  r.wall(right,z,.246,d+.189,y,4.051,cream);
  r.wall(-8.179,near,.785,.157,y,3.862,cream);
  r.wall(-6.928,near,1.748,.143,y+2.682,1.412,cream);
  r.deck=y;r.slider(-6.912,near,1.762,2.661);
  r.buttonSign('INVESTMENT MANAGEMENT','& TRADING LAB',-6.916,y+2.999,near+.078,2.047,.493);
  EducationCentre.glazing(r,[[-5.941,near],[right,near]],y,y+3.386,2.093,silver(),null,false);
  function silver(){return 0xb7b8b3}
  r.box(.41,y+.938,near,12.959,.127,.082,0xc8c8c2);
  r.print.sign('Investment Management & Trading Lab',.38,y+1.246,near+.068,4.998,.213,0,'#c1cbc8','#4a595d');
  r.box(.371,y+1.244,near,5.018,.207,.085,0xc1cbc8);
  r.part('soffit',x,y+3.553,z,w,.125,d+.187,0xcecbc0);
  r.part('fabric',x,y-.003,z,w,.04,d,0x49454a);
  r.part('fabric',-6.004,y+.008,z,1.264,.041,d,red);
  for(let i=0;i<12;i++){
   const u=left+.769+i*1.238,h=1.658+.352*Math.cos(i*.635);
   r.box(u,y+1.609,far,1.244,3.558,.142,0x6d8498);
   r.lamp(u,y+1.878,far+.083,1.173,2.476,.043,0xafcdde);
   r.part('fabric',u,y+3.313-h*.5,far+.154,1.187,h,.066,0x9e9989);
   r.box(u,y+3.309-h,far+.155,1.214,.047,.083,0x838478)
  }
  for(let i=0;i<6;i++)for(let k=0;k<3;k++){
   const u=left+1.222+2.578*i,v=near-1.282-2.297*k;
   r.box(u,y+3.458,v,1.506,.088,.437,0xbdb7a7);
   r.lamp(u,y+3.403,v,1.4,.017,.296,0xfffaed);
   for(let j=0;j<13;j++)r.box(u+(j-6)*.103,y+3.387,v,.018,.045,.327,0xd6d4d1)
  }
  r.box(left+.126,y+1.748,-12.867,.109,1.517,4.253,0x9caf99);
  r.part('glass',left+.238,y+1.753,-12.869,.057,1.511,4.219,0xaedacc);
  r.box(left+.126,y+.973,-12.869,.206,.079,4.297,black);
  for(let z0 of [-9.872,-15.54])r.box(left+.153,y+2.542,z0,.174,.742,1.235,black);
  r.wall(-7.578,-15.103,1.641,.898,Y,1.141,cream);
  r.box(-7.546,y+1.296,-15.169,.623,.338,.074,black);
  display(r);desks(r)
 }
 return {build}
})();
