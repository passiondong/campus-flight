'use strict';
// Double-height study area on the valley elevation. Rounded timber
// tables have cable covers down the seam and slim pedestals at each end.
const ComputingStudy=(()=>{
 const {B}=ComputingBasement;
 const oak=0xd7b891,egg=0xf2eddf,iron=0x262c31,steel=0x747876,
  black=0x27262b,red=0xc44a30,slate=0x434653,blue=0x2e5664;
 const tint=[red,slate,egg,blue,0x47474c,0x42637c];
 function notebook(r,x,z,f,kind){
  const y=B+.79;
  if(kind==='book'){
   for(let k of [-1,1]){
    r.box(x,y+.009,z+k*.097,.265,.027,.196,0x78474a);
    r.part('stone',x,y+.041,z+k*.097,.263,.046,.193,egg,0,-k*.039);
    for(let j=0;j<6;j++)r.part('stone',x+f*(j*.03-.1),y+.064,z+k*.097,.01,.006,j%4?.131:.086,j?0x88887e:0xb45a47,0,-k*.039)
   }
   r.box(x+.037,y+.047,z+.32,.168,.014,.017,0x214467,0,0,.029);return
  }
  const u=x+.133*f;
  r.box(x,y+.019,z,.264,.026,.394,0xb8babe);
  r.box(x+.077*f,y+.035,z,.101,.008,.124,0x929598);
  for(let i=0;i<6;i++)r.box(x+f*(-.096+i*.018),y+.035,z,.015,.008,.331,0x333c41);
  r.part('stone',u-.283*f,y+.159,z,.018,.256,.391,0x3b4145,0,0,f*.159);
  r.part('lamp',u-.271*f,y+.16,z,.008,.224,.364,kind==='code'?0x1e3148:0x91b7c6,0,0,f*.159);
  for(let j=0;j<9;j++){
   const w=.153+.074*Math.sin(j*38+x),h=.244-.02*j;
   r.part('stone',u+f*(-.263-(h-.16)*.16),y+h,z+.087*f,.009,.009,w,j%4?0x63768a:0xc28750,0,0,f*.159)
  }
 }
 function pack(r,x,z,k){
  const c=[0x3c3f50,0x5b6460,0x503839,0x292e38][k%4];
  r.part('pod',x,B+.284,z,.183,.462,.141,c);
  r.part('pod',x+.043,B+.204,z,.163,.226,.167,0x343d45);
  for(let d of [-1,1]){
   r.beam([x-.133,B+.473,z+d*.062],[x-.24,B+.216,z+d*.074],.027,black);
   r.beam([x-.233,B+.222,z+d*.072],[x-.101,B+.096,z+d*.052],.023,black);
   r.box(x+d*.052,B+.539,z,.021,.071,.028,iron)
  }
  r.box(x,B+.568,z,.125,.023,.025,iron)
 }
 function bottle(r,x,z,n){
  const c=[blue,red,0x74959a,0xd8ccc7][n%4];
  r.part('fluted',x,B+.918,z,.044,.242,.044,c);
  r.part('fluted',x,B+1.048,z,.036,.045,.036,black);
  r.part('fluted',x,B+.925,z,.046,.062,.046,0xf0dbbc)
 }
 const people={
  '000':['Rina','walker','book'],'002':['Mo','hiker','code'],'013':['Shawn','hiker','code'],
  '004':['Hannah','walker','code'],'011':['Mark','hiker','book'],'100':['Noor','walker','code'],'102':['Ian','hiker','book'],
  '111':['Luke','hiker','book'],'113':['Tian','walker','code'],'104':['Joey','walker','book'],
  '201':['Cindy','walker','book'],'212':['Arnav','hiker','code'],'214':['Wen','walker','code'],
  '300':['Janice','walker','code'],'313':['Ray','hiker','book'],'401':['Iris','walker','code']
 };
 function writing(r,x,k){
  const z=-15.304,w=.761,len=2.479;
  for(const f of [-1,1]){
   r.part('pod',x,B+.746,z+f*len,w,.079,w,oak);
   r.part('pod',x,B+.364,z+f*(len-.214),.288,.717,.272,0xb8966e);
   r.part('pod',x,B+.066,z+f*(len-.214),.31,.107,.301,steel);
   r.shade(x,B,z+f*len,1.31,1.361,.558,.657)
  }
  r.wood(x,B+.746,z,2*w,.078,2*len,oak);
  r.box(x,B+.788,z,.042,.009,4.925,0x8e795c);
  r.wood(x,B+.421,z,.172,.553,4.317,0xac8d67);
  r.hit(x,B,z,1.477,.777,6.173);
  for(let j=0;j<5;j++){
   const v=z+(j-2)*1.104;
   r.box(x,B+.792,v,.124,.011,.153,slate);
   for(let i=0;i<2;i++){
    const f=i?1:-1,id=''+k+i+j,u=x+f*1.033;
    const person=people[id],a=-f*PI/2;
    const angle=person?a:a+.209*Math.sin(j+k*3.884);
    const used=(i+j+k)%4===1,chairX=person?u:used?x+f*.988:u+f*(.041+.057*r.rand()),col=tint[(j+2*k+3*i)%tint.length];
    r.chair(chairX,v,angle,col);
    r.part('seatMesh',chairX-Math.sin(angle)*.212,B+.689,v+Math.cos(angle)*.212,.483,.389,.064,col,-angle);
    r.hit(chairX,B,v,.437,.834,.464,false,angle);
    if(person){
     const [name,role,task]=person;
     r.npcAt('cbread'+id,u,B,v,a,role,name,task==='book'?'在读课程笔记':'在做编程练习','reading');
     Object.assign(r.npc.at(-1),{seated:true,desk:task==='book'?'book':'laptop',deskTop:.792,bookZ:.573});
     notebook(r,x+f*.436,v,f,task);
     if(j%2===0)bottle(r,x+f*.219,v-.361,k+j);
     else EducationCentre.cup(r,x+f*.23,B+.786,v+.376,true);
     if(j<4)pack(r,x+f*.514,v+.32,j+k)
    }else{
     if(used)notebook(r,x+f*.443,v,f,'idle');
     r.action(chairX+.162*f,B,v,1.233,'入座 · 窗边自习',()=>{
      Venues.sit(r.v(chairX,B+1.253,v),r.site.angle+a);
      Object.assign(Venues.seat,{desk:used?'laptop':'book',deskTop:used?.813:.783,bookZ:.563});pitch=used?-.32:-.247
     },.084,.364)
    }
   }
  }
 }
 function build(r){
  r.deck=B;
  for(let [i,x]of [30.037,33.739,39.772,43.746,47.619].entries())writing(r,x,i);
  for(let z of [-18.441,-14.767,-11.091])for(let i=0;i<8;i++){
   const x=27.691+i*3.294;
   r.box(x,B+.007,z,.138,.019,.746,0xb3a795)
  }
  r.buttonSign('STUDENT   AREA','COM1       /       BASEMENT',52.17,B+2.463,-15.333,3.882,.581,-PI/2);
  for(let x of [30.963,41.788])BizJunction.pinboard(r,x,-7.881,B,5.761,PI);
  for(let x of [28.46,48.281])BizFoyer.plant(r,x,B,-8.279,1.397,0xc4a683);
  r.buttonSign('LIFT   →','COM1    /    B1',25.79,B+2.115,-13.611,1.364,.359);
  r.box(25.803,B+1.099,-13.613,1.373,.023,.029,0x42463f);
  r.buttonSign('COM1   ↑','LEVEL    1',26.529,B+1.471,-19.724,1.021,.454)
 }
 return {build}
})();
