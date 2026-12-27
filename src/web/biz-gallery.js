'use strict';
// MRB Level 2. Re-created exhibition panels follow the school's published
// history. Their illustrations are drawn on the venue's lettering atlas.
const BizGallery=(()=>{
 const {F,M,H,R,levels}=BusinessSchool;
 const {west,east,north,south}=BizAtrium;
 const {glazing,rail,steps}=EducationCentre;
 const oak=0x9b7451,tan=0xc29f7b,black=0x28232a,
  light=0xe8e8df,ink=0x333942,ash=0xa0a49e,ivory=0xf5efe6;
 const history=[
  ['1961','Business as a subject','当时的新加坡大学经济系开始讲授工商管理。'],
  ['1965','A new department','工商管理系成立，最初只有五名教师。'],
  ['1987','A faculty','工商管理学院成立。'],
  ['2002','NUS Business School','学院正式使用 NUS Business School 这个名称。']
 ];
 function chapter(i){
  if(!walking||!history[i])return;
  closePanel();openPanel('bizHistory','商学院的故事　·　'+history[i][0],true);
  const p=document.createElement('p');
  p.textContent=history[i][2];panel.append(p);
  for(const [j,q]of history.entries()){
   if(i===j)continue;
   button(panel,q[0]+'　'+q[1],()=>chapter(j),'row')
  }
  button(panel,'继续参观',()=>closePanel(),'row','沿着玻璃栏杆走，可以看到楼下的捐赠墙。')
 }
 function exhibit(g,w,h,i,detail=false){
  g.fillStyle=i%2?'#eeeede':'#edeae1';g.fillRect(-2,-2,w+4,h+4);
  g.textAlign='left';g.fillStyle='#454745';
  const [year,t]=history[i];
  g.font='bold '+(detail?19:40)+'px Georgia';g.fillText(detail?['COURSES','PEOPLE','FACULTY','IDENTITY'][i]:year,16,46);
  g.font='bold 14px Georgia';g.fillText(detail?['The first classes','A new generation','Learning together','A new name'][i]:t,17,76,w-32);
  g.fillStyle='#787874';g.fillRect(17,86,w-32,1);
  const paper=['#818583','#909492','#807970','#878b8d'][i];
  const scene=(p,q,u,v,j)=>{
   g.fillStyle='#b8bcb5';g.fillRect(p-2,q-2,u+4,v+4);
   const c=g.createLinearGradient(p,q,p+u,q+v);
   c.addColorStop(0,'#cdccc3');c.addColorStop(1,'#918e83');
   g.fillStyle=c;g.fillRect(p,q,u,v);
   let n=3+j%3;
   if(detail){
    g.fillStyle='#f4edde';g.fillRect(p+u*.063,q+v*.15,u*.878,v*.698);
    g.fillStyle='#60574b';g.fillRect(p+u*.081,q+v*.201,u*.84,v*.426);
    for(let k=0;k<8;k++){
     let x=p+u*(.114+.105*k);
     g.fillStyle=['#b5b5aa','#9d9987','#c4baac'][(k+j)%3];g.fillRect(x,q+v*.233,u*.063,v*.377);
     g.fillStyle='#e2dfd6';g.fillRect(x-2,q+v*.422,u*.082,1.419)
    }
    for(let k=0;k<=n;k++){
     g.strokeStyle='#eeece2';g.lineWidth=3;g.beginPath();g.moveTo(p+u*(.077+.845*k/n),q+v*.145);g.lineTo(p+u*(.077+(.845*k+.385)/n),q+v*.853);g.stroke()
    }
    g.fillStyle=paper;g.fillRect(p+u*.106,q+v*.759,u*.743,v*.085);
    return
   }

   g.fillStyle='#d8d9d1';g.fillRect(p+.12*u,q+.223*v,.711*u,.604*v);
   for(let k=0;k<n;k++)for(let l=0;l<8;l++){
    g.fillStyle=(k+l)%4?'#6b6b62':'#9c9d98';
    g.fillRect(p+(.149+.084*l)*u,q+(.256+.482*k/n)*v,.061*u,.266*v/n)
   }
   g.fillStyle=paper;g.fillRect(p,q+v*.779,u,.221*v);
   for(let k=0;k<11;k++){
    g.fillStyle=k%3?'#5f5b53':'#767361';g.beginPath();
    g.ellipse(p+u*(.031+.079*k),q+v*(.663+.111*Math.cos(5.127*k)),u*.026,v*.104,.161,0,tau);g.fill()
   }
  };
  scene(19,102,w-39,91,i);scene(19,261,w-39,82,i+3);
  g.fillStyle='#77776e';
  for(let j=0;j<7;j++)for(let y of [207,355]){
   let x=19;
   for(let m=0;m<8;m++){
    let w0=8+Math.sin(m*1.529+j*.817+y*.222)*3.7+i*1.396;
    if(x+w0>w-13)break;
    g.fillRect(x,y+j*5.794,w0,1.487);x+=w0+4.529
   }
  }
 }
 function heritage(r){
  const x=-9.287,z=-9.636;
  r.wall(x,z,15.765,.317,M,3.758,0xb3aea5);
  r.box(x,M+1.433,z+.181,15.627,2.981,.152,0xeeeadf);
  r.box(x,M+3.154,z+.354,15.968,.815,.727,0xe5e0d4);
  r.graphic('mrb-history',878,76,(g,w,h)=>{
   g.fillStyle='#e5e0d4';g.fillRect(-2,-2,w+4,h+4);
   g.textBaseline='middle';g.textAlign='left';g.font='bold 18px Georgia';g.fillStyle='#4d4540';g.fillText('OUR',17,23);
   g.font='bold 28px Georgia';g.fillText('HERITAGE',17,49);
   g.font='39px Georgia';g.fillText('60s',286,37);g.fillText('80s',557,37);g.fillText('00s',753,37)
  },x,M+3.141,z+.728,15.797,.794);
  for(let j=0;j<4;j++){
   const m=x+(j-1.5)*3.715;
   r.graphic('bizpanel'+j,186,409,(...a)=>exhibit(...a,j),m-.643,M+1.379,z+.288,1.611,2.439);
   r.graphic('bizdetail'+j,186,409,(...a)=>exhibit(...a,j,true),m+.962,M+1.407,z+.289,1.334,2.389);
   r.beam([m-1.669,M+.033,z+.465],[m-1.922,M+2.76,z+.425],.188,0xb5afa5);
   r.box(m+.23,M+1.387,z+.303,.074,2.689,.108,0xc3beae);
   r.lamp(m,M+2.748,z+.603,3.14,.05,.076,0xffeed1);
   r.action(m,M,z+.796,1.879,'看校史 · '+history[j][0],()=>chapter(j),.031,.581)
  }
  r.part('glass',x,M+1.363,z+.35,15.684,2.692,.029,0xd8d4c8);
  r.shade(x,M,z+.23,15.728,.325,.818,.545);
  r.npcAt('bizhistory',-11.411,M,-8.422,.196,'hiker','Hana','参观校史展的学生','idle')
 }
 function ribbon(r){
  // A single long panorama of milestones on the handrail. The sketch
  // alternates packed lecture rows, the old crest colours and the MRB frame.
  const x=6.36,z=north+.218;
  r.box(x,M+.436,z,17.167,1.362,.053,0xcfc9b7);
  r.graphic('mrb-friends',1402,141,(g,w,h)=>{
   const grad=g.createLinearGradient(0,0,w,181);
   for(let [x,c]of [[0,'#ba5a32'],[.31,'#d79b29'],[.45,'#cc3c21'],[.709,'#214e93'],[1,'#48a9c8']])grad.addColorStop(x,c);
   g.fillStyle=grad;g.fillRect(-2,-2,w+4,h+4);
   for(let i=0;i<10;i++){
    let u=-13+i*156;
    g.save();g.translate(u,0);g.beginPath();g.rect(1,2,153,106);g.clip();
    g.fillStyle=['#969575','#365c72','#a4a899','#89916e'][i%4];g.fillRect(0,0,162,106);
    g.fillStyle=['#82695b','#9f6951','#ebd0ac'][i%3];g.fillRect(0,2,156,45);
    for(let j=0;j<11;j++){
     g.fillStyle=j%2?'#74736b':'#99755a';g.fillRect(j*14+3,9,11,19)
    }
    // The crowd is deliberately miniature, with no names or faces.
    for(let j=0;j<3;j++)for(let k=0;k<12;k++){
     let x=k*13.78+4*Math.cos(j*2.411)+3,y=j*22+32+Math.sin(k*12.77+i*1.805)*5;
     g.fillStyle=['#944537','#203965','#987146','#eae3ce','#343640','#7a2533'][(3*j+k*7+i)%6];
     g.beginPath();g.roundRect(x-8,y+3,16,26,6);g.fill();
     g.fillStyle=(i+j*k)%2?'#382927':'#242431';g.beginPath();g.arc(x,y-1,6,0,tau);g.fill();
     g.fillStyle=['#ebb994','#d5a782','#955f49','#ab7952'][(i+j+k)%4];g.beginPath();g.arc(x,y+2,4.5,0,tau);g.fill()
    }
    g.restore()
   }
   g.fillStyle='#b32424e5';g.fillRect(412,47,391,102);
   g.fillStyle='#ffb34d';g.beginPath();g.moveTo(774,143);g.lineTo(855,32);g.lineTo(922,143);g.fill();
   g.textAlign='left';g.fillStyle='#fcf8f1';g.font='bold 37px Georgia';g.fillText('NUS Business School',441,92);
   g.font='17px Segoe UI';g.fillText('A community through the years',443,124)
  },x,M+.45,z+.038,17.116,1.306);
  r.box(x,M+1.131,z,17.239,.058,.079,0xb3ac9c);
  r.box(x,M-.248,z,17.255,.058,.079,0xb3ac9c)
 }
 function northFlight(s,r){
  const l=2.419,u=10.984,z=-7.418,w=2.201,v=z-w/2;
  steps(r,u,z,l,z,F,M,w,27,true,0x5c5c60);
  const a=Math.atan2(M-F,u-l),x=(l+u)/2,h=(M+F)/2,d=Math.hypot(u-l,M-F);
  r.part('stone',x,h-.271,z,d+.059,.277,w,0xbabcc0,0,0,-a);
  r.part('stone',x,h-.441,z,d+.111,.086,w+.014,0x969a98,0,0,-a);
  for(let k of [-1,1]){
   r.part('glass',x,h+.499,z+k*(w*.5-.079),d,.747,.032,0x95abb4,0,0,-a)
  }
  rail(r,[[2.496,-8.639],[11.157,-8.639],[11.157,-6.082]],M);
  r.wall(11.198,-11.795,13.089,.215,F,4.246,0xecebe1);
  r.wall(3.489,-13.47,28.638,.26,F,4.227,0xe1dfd3);
  r.wall(17.813,-10.533,.215,2.457,F,4.19,0xc9cdca);
  r.wall(1.344,-9.469,.213,7.123,F,4.231,0xdbd8d1);
  r.wall(11.821,-11.364,9.322,.721,F,1.244,0xaa8673,'wood');
  r.wood(11.814,F+1.273,-11.348,9.416,.862,.727,0xc9b180);
  for(let i=0;i<8;i++){
   let x=8.006+i*1.116;
   r.box(x,F+.786,-10.997,1.027,1.426,.056,0xdecbac);
   r.box(x+.377,F+1.171,-10.953,.026,.158,.066,0x757572)
  }
  KentReading.tub(r,14.797,F,-9.344,2.767,0x715746);
  KentReading.tub(r,12.879,F,-9.225,3.69,0x70574b);
  r.buttonSign('L2    /    HERITAGE WALL     ↖','STUDY PODS   ·   SEMINAR ROOM',11.999,F+2.717,-11.536,3.781,.617,0);
  BizFoyer.plant(r,15.711,F,-9.014,1.871,0xe3dfd8)
 }
 function lower(s,r){
  // Line of glazing behind the lounge and jamb returns. No open edge
  // remains at Level 1, even when the scene is viewed from the basement.
  const p=[[west,south],[-3.869,south]];
  glazing(r,p,F,M-.421,1.664,ash,null,false);
  for(let h of [F+.201,F+2.868])r.box(-10.781,h,south,13.876,.112,.144,0xcacbc5);
  r.box(-10.771,F+2.165,south+.209,13.857,4.361,.049,0x334350);
  for(let j=0;j<9;j++){
   const x=-17.064+1.544*j;
   r.box(x,F+1.838,south+.16,1.502,3.653,.047,0x7f9295);
   for(let i=0;i<5;i++)r.box(x,F+.247+.411*i,south+.093,1.491,.221,.059,[0x758982,0x718088,0x617273][(i+j)%3])
  }
  r.wall(-17.983,south+.193,.731,.681,F,4.147,0xbabbb7);
  r.wall(19.538,5.092,2.278,.168,F,4.279,0xc5beb5);
  r.wall(20.461,4.514,.327,1.349,F,4.34,0xb4aea5);
  // The marked rectangles on the floor remain on top of the stone.
  for(let x of [-15.127,-11.573,-8.044,-4.442,-.942,2.703,6.388,10.14,13.581]){
   r.shade(x,F,north,.282,.179,.71,.653)
  }
 }
 function build(s,r){lower(s,r);northFlight(s,r);heritage(r);ribbon(r)}
 return {build}
})();
