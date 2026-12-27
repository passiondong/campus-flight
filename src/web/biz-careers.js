'use strict';
// On the long side opposite the study stairs, the donor panels stand
// between BIZCareers and the tables. All small lines on the glass stand
// in for inscriptions. There is no register of real names.
const BizCareers=(()=>{
 const {F,M}=BusinessSchool;
 const {west,east,north,south}=BizAtrium;
 const {glazing,laptop}=EducationCentre;
 const warm=0x9e714f,paper=0xf6f3e7,dust=0xc2c3bb,glass=0xb4d3cc,al=0x969d9a,
  shale=0x423d39;
 function donors(r){
  const x=.214,y=F+1.727,z=north+.137;
  r.wall(x,z-.107,6.76,.217,F,3.632,0x726f67);
  const primary=0x476475;
  r.graphic('mrb-donors',974,505,(c,w,h)=>{
   c.textAlign='center';
   const g=c.createLinearGradient(333,0,725,89);
   g.addColorStop(0,'#4a3228');g.addColorStop(.25,'#65b4bd');g.addColorStop(1,'#25769e');
   c.fillStyle=g;c.fillRect(-2,-2,w+4,h+4);
   for(let j=0;j<6;j++){
    let x=j*(w/6),p=w/6;
    const color=['#a0211b','#143d74','#e98523','#782557','#5c9427','#0b9ac1'][j];
    let l=c.createLinearGradient(0,76,65,478);
    l.addColorStop(0,color);l.addColorStop(.71,color+'e9');l.addColorStop(1,color);
    c.fillStyle=l;c.fillRect(x,82,p+1,431);
    c.fillStyle='rgba(255,244,213,.82)';
    c.font='bold 9px Georgia';c.fillText(['INSPIRATION','OPPORTUNITY','CONNECTIONS','INNOVATION','COMMUNITY','GIVING'][j],x+p*.5,104);
    c.lineWidth=.69;c.strokeStyle='#ffffff48';c.strokeRect(x,82,p,h);
    for(let i=0;i<51;i++){
     if((i+j*4)%19>16)continue;
     const n=4+Math.round(r.rand()*6);
     c.fillStyle='rgba(255,255,233,'+(.428+r.rand()*.443)+')';
     for(let k=0;k<n;k++){
      const a=x+p*.5-6.3*n+k*12.6;
      c.fillRect(a,116+7.351*i,3+r.rand()*8.666,1.291)
     }
    }
   }
   c.fillStyle='#c8b478';c.font='italic 46px Georgia';c.fillText('Giving',482,54);
   c.fillStyle='#fff7ce';c.font='10px Arial';c.fillText('N U S    B U S I N E S S    S C H O O L',484,73);
   c.textAlign='left';c.font='bold 15px Georgia';c.fillText('Our Donors',29,44);
   for(let i=0;i<14;i++){
    const x=124+Math.sin(i*381.1)*468+377,y=225+199*Math.cos(i*76.3);
    c.fillStyle=i%3?'#ffffff18':'#0721331c';c.fillRect(x,y,11+r.rand()*53,91+r.rand()*82)
   }
   c.fillStyle='#ffffff19';c.beginPath();c.moveTo(86,0);c.lineTo(365,0);c.lineTo(579,h);c.lineTo(311,h);c.closePath();c.fill()
  },x,y,z+.067,6.337,3.464);
  for(let i=0;i<=6;i++){
   const u=x+(i-3)*1.056;
   r.box(u,y,z+.083,.013,3.487,.025,0x77716c);
   for(let h of [F+.28,F+2.87,F+3.308])r.round(u,h,z+.114,.018,.026,dust)
  }
  r.part('glass',x,y,z+.097,6.387,3.478,.026,0xb0d9e0);
  r.wall(x,z+.398,4.886,.615,F,.823,0x855534,'wood');
  r.wood(x,F+.836,z+.425,4.931,.044,.669,0xbc8359);
  for(let i=0;i<19;i++)r.wood(x,F+.053+i*.041,z+.707,4.846,.015,.032,0x54331f);
  r.shade(x,F,z+.502,4.83,.493,.783,.352);
  for(let i of [-1,1]){
   const u=x+1.451*i;
   r.box(u,F+.878,z+.441,1.428,.048,.432,0xdebf81);
   r.box(u,F+.892,z+.439,1.398,.04,.397,primary);
   for(let j=0;j<8;j++)r.box(u,F+.917,z+.318+j*.033,1.231,.013,.005,0xdac198)
  }
  for(let i of [-1,1])r.box(x+i*3.168,y,z+.079,.035,3.495,.109,0xc8c7c1);
  r.action(x,F,z+1.291,2.194,'查看捐赠墙',()=>notice('Donor Wall　·　六块彩色玻璃纪念支持商学院的捐赠者。二楼的校史长廊就在头顶。'))
 }
 function work(r){
  r.deck=F;
  const z=north;
  r.wall(-10.652,-12.978,13.887,.166,F,4.163,0xe7e1d8);
  r.wall(-17.712,-9.462,.154,7.129,F,4.194,0xdedbd2);
  r.wall(-3.531,-9.465,.212,7.087,F,4.193,dust);
  glazing(r,[[-10.491,z],[-3.473,z]],F,M-1.228,1.315,0xc3c7bc,null,false);
  for(let j=0;j<8;j++){
   const u=-9.942+j*.837;
   r.box(u,F+.52,z-.249,.812,1.023,.424,[0x8c877a,0xc4b99f,0xd7d2c1,0xa39882][j%4]);
   r.box(u,F+.916,z-.27,.814,.147,.496,0xc7bfa8)
  }
  r.wall(-12.778,z-.317,4.37,.177,F,3.526,0xe4e0d7);
  // The doorway is set back from the plane of the windows.
  r.wall(-17.433,z-.089,.475,.181,F,3.381,0xe5e1d9);
  r.wall(-13.836,z-.105,6.819,.214,F+2.541,.938,0xe7e5df);
  r.wall(-12.742,z-.106,4.499,.214,F,2.68,0xefece7);
  r.slider(-15.995,z-.081,1.98,2.536);
  r.buttonSign('BIZCareers','NUS BUSINESS SCHOOL',-14.048,F+1.586,z+.172,1.629,.514);
  for(let X of [-16.937,-15.058]){
   r.box(X,F+1.272,z-.086,.051,2.559,.107,0x858b89);
   r.box(X,F+1.137,z+.026,.056,.415,.049,al)
  }
  r.wall(-11.213,-7.567,.211,3.638,F,3.379,0xe7e4d9);
  r.wood(-10.897,F+2.753,-9.428,13.497,.127,6.683,0xbed0c3);
  for(let i=0;i<4;i++)r.lamp(-10.934,F+2.652,-12.017+1.557*i,12.214,.053,.127,0xfff7d9);
  r.wood(-14.393,F+.531,-9.911,4.012,1.064,.616,0xddb36d);
  for(let j=0;j<26;j++)r.wood(-16.354+.157*j,F+.539,-9.572,.072,.886,.061,0xb77843);
  r.hit(-14.383,F,-9.905,4.019,1.092,.63);
  r.box(-14.391,F+1.072,-9.892,4.111,.059,.702,paper);
  laptop(r,-13.305,F+1.109,-9.987,-1);
  r.print.sign('BIZCareers',-14.471,F+1.751,-12.854,3.248,.867,0,'#e7e2d9','#34435c','CAREER SERVICES');
  r.npcAt('bizcareers',-14.932,F,-10.698,PI,'hiker','陈怡','职业咨询','idle');
  r.desk(-7.178,-7.835,5.744,.812,.762,0xe1ded3);
  r.hit(-7.178,F,-7.833,5.741,.761,.86);
  for(let i=0;i<4;i++){
   let x=-9.267+i*1.396;
   r.chair(x,-8.58,PI);
   laptop(r,x,F+.768,-7.967,-1);
   r.hit(x,F,-8.58,.5,.801,.492)
  }
  // Illuminated angular motifs against a recessed light box.
  r.box(-13.198,F+1.573,z+.062,3.915,2.698,.104,0xe4dccb);
  const p=(x,y)=>[x,F+y,z+.136];
  const v=[p(-15.028,.317),p(-11.559,2.092),p(-14.945,2.626),p(-13.275,1.205),p(-11.389,1.296)];
  for(let i=1;i<v.length;i++)r.beam(v[i-1],v[i],.171,0xfff5ca,'lamp');
  r.box(-12.21,F+.693,z+.226,1.827,.061,.319,0xcabca6);
  for(let i=0;i<3;i++)r.box(-12.772+i*.525,F+.892,z+.207,.156,.355,.114,0xb5ae99)
 }
 function build(s,r){donors(r);work(r)}
 return {build}
})();
