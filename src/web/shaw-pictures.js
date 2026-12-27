'use strict';
// The official tour describes seven themes but does not reproduce the
// text or positions of the originals. This game exhibition uses a new
// chronological sequence based on the published history of NUS and NUSS.
const ShawPictures=(()=>{
 const {F,M,L,N}=ShawHouse;
 const {axis}=ArtsLink;
 const oak=0x754530,navy=0x272c49,steel=0x8b8b89,pale=0xe0d8c8,gold=0xd19f56,warm=0xffe2b5;
 const story=[
  ['1905','The medical school','医学教育的起点','新加坡的第一所高等学府是一所医学校。它后来改名为爱德华七世医学院。','#5b7377'],
  ['1928','Raffles College','文理课程','莱佛士学院创办，为学生提供文科和理科的高等教育课程。它的旧校址在武吉知马。','#a36c4e'],
  ['1949','University of Malaya','两所学院合并','莱佛士学院和爱德华七世医学院合并为马来亚大学。原有的文、理、医科由此汇入一所大学。','#3f4b68'],
  ['1955','Nanyang University','华社与南洋大学','新加坡华人社群集资创办南洋大学。切换到南洋理工大学地图，还能在云南园一带看到当年的校舍。','#486953'],
  ['1962','University of Singapore','武吉知马校园','马来亚大学在新加坡的分校独立成为新加坡大学，校园位于武吉知马。','#965c4b'],
  ['1980','A new home on the Ridge','迁往肯特岗','8 月 8 日，新加坡大学与南洋大学合并，成立新加坡国立大学。各院系随后陆续迁入肯特岗。','#365f75'],
  ['2009','The Alumni Complex','校友回到校园','邵氏基金会校友楼和肯特岗校友会所组成校友中心。出门沿有盖走廊走，庭院里的五道金属环就在两座楼之间。','#375455']
 ];
 function read(i){
  if(!walking||!story[i])return;
  closePanel();openPanel('shawChapter',story[i][0]+'　'+story[i][2],true);
  const p=document.createElement('p');
  const board=canvas(428,692);board.scale(2,2);draw(board,214,346,i);
  board.canvas.style.cssText='display:block;margin:0 auto;max-height:29vh;max-width:72%;border-radius:3px';
  p.textContent=story[i][3];panel.append(board.canvas,p);
  if(i<6)button(panel,'下一幅　'+story[i+1][0]+' · '+story[i+1][2],()=>read(i+1));
  if(i>0)button(panel,'上一幅　'+story[i-1][0]+' · '+story[i-1][2],()=>read(i-1));
  button(panel,'继续参观',closePanel,'row','校史选段 '+(i+1)+' / 7　·　根据 NUS 和 NUSS 的公开沿革为游戏重新编排。')
 }
 function draw(g,w,h,j){
  const [year,title,,,tint]=story[j];
  const fill=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)};
  const arch=(x,y,u,r,c)=>{
   g.fillStyle=c;g.beginPath();g.arc(x,y,u,PI,2*PI);g.lineTo(x+u,r);
   g.lineTo(x-u,r);g.closePath();g.fill()
  };
  const colour='#f9f1df',sepia='#deab61',ink='#253443';
  fill(-2,-2,w+4,h+4,colour);
  fill(-2,-2,w+4,227,tint);
  fill(16,14,41,2,sepia);
  g.font='bold 12px Arial';g.fillStyle=colour;g.fillText('0'+(j+1)+'   /   07',16,33);
  g.font='48px Georgia';g.fillText(year,14,81);
  g.save();g.beginPath();g.rect(0,0,w,224);g.clip();
  g.globalAlpha=.18;
  for(let i=0;i<=16;i++){
   let t=j*.212+i*.089;
   g.strokeStyle=colour;g.lineWidth=.92;
   g.beginPath();g.ellipse(w*.952,76,145,27,t,0,tau);g.stroke()
  }
  g.globalAlpha=.92;
  if(j<5){
   let n=[6,9,5,7,10][j],x=j===3?108:67+j*8;
   fill(15,149,180,64,colour);
   fill(11,145,188,4,sepia);
   fill(15,139,179,5,colour);
   for(let i=0;i<n;i++){
    let u=15+(i+.5)*180/n;
    if(j===1||j===3){
     fill(u-7,156,14,15,tint);fill(u-7,176,14,19,tint);
     fill(u-7,201,14,9,tint)
    }else{
     arch(u,162,60/n,172,tint);arch(u,194,67/n,213,tint);
     fill(u-.56,158,1.12,16,colour)
    }
   }
   fill(x-22,116,44,97,colour);fill(x-15,124,30,11,tint);
   fill(x-13,139,26,6,tint);arch(x,191,14,213,tint);
   if(j===3){
    for(let i=0;i<4;i++)for(let t=0;t<7;t++)fill(x+i*9-17,153+t*6,7,4,tint);
    fill(x-28,115,56,5,sepia);fill(x-33,108,66,4,sepia)
   }else{
    g.fillStyle=sepia;g.beginPath();g.moveTo(x-32,117);g.lineTo(x,100);g.lineTo(x+32,117);g.fill();
    fill(x-8,148,16,13,tint);fill(x-1,148,2,13,colour)
   }
  }else if(j===5){
   for(let i=0;i<7;i++){
    let x=9+i*27,h=45+Math.round(3+Math.sin(i*3.74))*14;
    fill(x,214-h,32,h,i%2?sepia:colour);
    for(let a=0;a<h/11-2;a++)fill(x+5,208-a*11,24,6,tint)
   }
  }else{
   fill(85,129,95,78,colour);fill(68,110,51,105,colour);
   fill(61,107,152,5,sepia);fill(81,127,22,39,tint);
   fill(145,135,30,66,tint);fill(110,201,82,13,tint);
   g.strokeStyle=sepia;g.lineWidth=1.98;
   for(let i=0;i<5;i++){g.beginPath();g.ellipse(52,169,28,39,i*.454,0,tau);g.stroke()}
  }
  fill(0,214,w,10,ink);g.restore();
  fill(0,229,w,3,sepia);
  g.fillStyle=ink;g.font='bold 18px Georgia';g.fillText(title,13,259,w-24);
  g.fillStyle=tint;g.font='16px "Microsoft YaHei",Arial';g.fillText(story[j][2],13,288,w-21);
  fill(14,307,w-27,1,sepia);
  g.fillStyle=ink;g.font='bold 11px Arial';g.fillText('NUS   /   ALUMNI STORIES',14,330)
 }
 function timeline(r){
  const z=-10.315;
  r.part('wood',-10.178,1.669,z,12.399,3.264,.16,oak);
  for(let h of [.184,2.658]){
   r.box(-10.163,h,z+.123,12.457,.107,.193,steel);
   r.lamp(-10.18,h-.018,z+.153,12.351,.017,.164,warm)
  }
  for(let j=0;j<=74;j++){
   let x=-16.343+.166*j;
   r.box(x,1.521,z+.085,.014,2.765,.017,0x613824)
  }
  r.print.sign('THE WATERWAY     /     NUS',-12.147,2.89,z+.338,4.632,.279,0,'#754530','#fff8db');
  for(let j=0;j<7;j++){
   let x=-15.462+j*1.704;
   r.box(x,1.473,z+.13,1.367,2.095,.13,0xd4b387);
   r.box(x,1.473,z+.216,1.313,2.047,.094,0x382f25);
   r.graphic('sfah-'+j,214,346,(...a)=>draw(...a,j),x,1.473,z+.268,1.234,1.981);
   r.shade(x,F,z+.231,1.412,.22,.614,.642);
   r.round(x,2.815,z+.468,.107,.122,navy);
   r.lamp(x,2.745,z+.468,.134,.018,.132,warm);
   r.action(x,F,z+.425,2.023,'校友楼 · '+story[j][0]+'　'+story[j][2],()=>read(j),.172)
  }
  r.wood(-20.982,1.605,z,2.601,3.168,.173,oak);
  r.print.sign('ALUMNI TERRACE    →',-21.096,1.939,z+.127,2.058,.394,0,'#263249','#f6f4e6','NUSS    /    KENT RIDGE GUILD HOUSE');
  BizFoyer.plant(r,-21.169,0,-9.277,1.617,0xaa8873);
  ShawConcourse.suspended(r,-18.193,-8.173,F,0,'↑   ALUMNI TERRACE','NUSS    /    GUILD HOUSE',2.851)
 }
 function mezzanine(r){
  // Open the upper viewing bay over the donor wall. Put a small
  // windowed reading space on the return by the bridge.
  const x=-9.264,z=-2.227;
  EducationCentre.glazing(r,[[-11.854,z],[-6.845,z]],L,L+3.23,1.442,0x77736d,null,false);
  r.wall(x,z,5.217,.173,L,.826,pale);
  r.wall(x,z,5.217,.173,L+3.184,.358,pale);
  r.box(x,L+1.073,z+.063,5.106,.069,.076,steel);
  r.print.sign('BENEFACTORS’ FOYER',x,L+.617,z+.106,2.146,.209,0,'#293646','#fffbe2','LOOKOUT    /    LEVEL 3');
  r.wall(-5.451,-2.129,2.941,.243,L,3.468,pale);
  r.wall(-16.535,2.168,.16,9.113,L,3.515,0xbeb6a5);
  for(let h of [1.918,6.621])r.wall(-14.369,h,5.18,.163,L,3.484,pale);
  r.wall(-14.26,z,5.083,.155,L,3.562,pale);
  for(let i=0;i<2;i++){
   let u=i===0?-.129:4.371;
   r.wood(-14.116,L+.761,u,1.287,.096,2.493,0xbb9b71);
   for(let t of [-1,1])for(let d of [-1,1]){
    r.box(-14.116+t*.586,L+.376,u+d*1.117,.054,.71,.049,0x494b48);
    let x=-14.116+t*.931,v=u+d*.627;
    r.part('fabric',x,L+.446,v,.576,.184,.532,d>0?0x688881:0x485769);
    r.part('fabric',x+t*.249,L+.683,v,.172,.675,.507,d>0?0x688881:0x485769);
    r.round(x,L+.211,v,.071,.366,steel);
    r.round(x,L+.054,v,.269,.081,0x404346)
   }
   r.box(-16.381,L+1.611,u,.081,2.336,3.721,0x596c72);
   for(let m=0;m<19;m++)r.box(-16.311,L+1.565,u-1.784+m*.198,.092,2.363,.068,0x9dbab5);
   r.part('soffit',-14.21,N-.663,u,4.884,.082,4.834,pale);
   r.lamp(-14.154,N-.781,u,.168,.071,2.607,warm);
   EducationCentre.cup(r,-13.731,L+.811,u+.257);
   EducationCentre.cup(r,-14.577,L+.811,u-.693);
   for(let j=0;j<4;j++)r.box(-14.003,L+.826+j*.041,u-.412,.313,.039,.224,j%2?navy:gold,j*.13)
  }
 }
 function stairBay(r){
  // A change of flooring in front of the curved flight makes its top
  // and bottom tread easy to pick out. Keep the open part of the well.
  r.part('floor',-8.994,M-.01,9.498,16.534,.051,1.38,0xc6baa5);
  r.part('floor',-6.061,M-.008,15.39,10.153,.047,10.591,0xcac2b4);
  r.part('floor',-14.318,M-.011,17.821,6.638,.044,4.963,0xd1cbbe);
  r.part('floor',-16.813,M-.011,12.733,1.019,.044,5.245,0xd1cbbe);
  r.part('tile',-17.868,M-.024,18.174,4.61,.073,4.657,0xe8ded4);
  r.part('tile',3.744,M-.018,17.059,9.307,.057,6.803,0xdcd5c4);
  r.part('soffit',-8.659,L-.437,13.773,16.17,.086,13.782,pale);
  r.part('soffit',-18.799,L-.43,18.013,4.334,.082,5.631,pale);
  r.part('soffit',3.647,L-.443,17.07,9.984,.083,7.302,pale);
  r.part('tile',-13.809,M-.004,10.214,5.013,.047,.125,0xbfb5a3);
  for(let i=0;i<4;i++){
   const z=7.889+3.019*i;
   for(let j=0;j<7;j++){
    let x=-18.795+j*2.762;
    if(z<14&&x< -16.91)continue;
    r.round(x,L-.49,z,.127,.101,steel);
    r.lamp(x,L-.546,z,.149,.021,.137,0xffefda)
   }
  }
  r.part('wood',-11.613,M+1.51,20.285,16.193,3.076,.168,0x967154);
  for(let i=0;i<32;i++){
   const x=-19.338+i*.493;
   r.box(x,M+1.55,20.197,.017,2.847,.021,0x77503e)
  }
  r.box(-11.582,M+.082,20.096,16.211,.165,.328,steel);
  for(let j=0;j<7;j++){
   const x=-18.694+2.392*j;
   r.box(x,M+1.692,20.128,1.284,1.976,.146,navy);
   r.graphic('sfah-'+(6-j),214,346,(...a)=>draw(...a,6-j),x,M+1.697,20.043,1.164,1.877,PI);
   r.lamp(x,L-.669,19.808,.611,.061,.138,warm)
  }
  r.deck=M;
  for(let j of [0,1]){
   let x=-18.762+12.991*j;
   r.wood(x,M+.468,18.371,2.336,.16,.567,0xb47d52);
   for(let d of [-1,1])r.box(x+d*.938,M+.232,18.37,.172,.422,.493,steel);
   r.hit(x,M,18.371,2.35,.67,.607);r.shade(x,M,18.371,2.47,.701,.776,.557);
   BizFoyer.plant(r,x+1.556,M,18.625,1.646,0x985934)
  }
  r.deck=F;
  for(let i=0;i<=14;i++){
   const z=-7.392+i*1.529;
   r.part('wood',-20.291,M+1.641,z,.141,3.101,1.505,0xae8258);
   r.box(-20.209,M+1.608,z,.067,.856,1.461,i%3===0?0x426b68:i%3===1?0x335455:0x307974);
   r.lamp(-20.166,M+2.146,z,.024,.027,1.34,warm)
  }
 }
 function build(s,r){
  r.print.finish();r.print=new E4Letters(r.root);r.print.compact=true;
  timeline(r);mezzanine(r);stairBay(r)
 }
 return {build,read}
})();
