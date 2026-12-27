'use strict';
// Four graded seminar spaces. The renovated section shows one 60-seat
// and three 75-seat rooms on the two upper floors. Seat spacing,
// demonstrations and the relative positions are part of the game.
const HonSeminar=(()=>{
 const {U,R,T:roof}=HonBuilding;
 const {glazing}=HonStudy;
 const ivory=0xf7f3eb,paper=0xeae6df,blue=0x223546,ink=0x39393b,stone=0xa5a5a2,
  putty=0xbeb4a6,carpet=0x827d79,cream=0xe6d3bb,desk=0xb99a7d,rail=0x62605e;
 function slide(g,w,h,level,second){
  g.textAlign='left';g.textBaseline='alphabetic';
  g.fillStyle='#f8f9f5';g.fillRect(-1,-1,w+2,h+2);
  g.fillStyle='#163453';g.fillRect(0,0,w,47);g.fillStyle='#fffefa';
  g.font='bold 15px Arial';g.fillText('NUS    /    BUSINESS   SCHOOL',28,30);
  g.font='bold 30px Arial';g.fillStyle='#163453';g.fillText(level===U?second?'Arrivals by hour':'Queueing at a café':second?'Demand by day':'The cost of waiting',27,93);
  if(second){
   const vals=level===U?[4,9,16,11,6,10,8,14]:[7,8,11,15,16,5,4];
   const day='MTWTFSS';
   for(let [i,v]of vals.entries()){
    const x=47+i*48;g.fillStyle=v>13?'#d96332':'#367792';
    g.fillRect(x,223-v*6.8,31,v*6.8);
    g.fillStyle='#283645';g.textAlign='center';g.font='14px Arial';
    g.fillText(level===U?10+i:day[i],x+16,240);g.fillText(v,x+16,217-v*6.8)
   }
  }else{
   for(let j=0;j<3;j++){
    const u=78+138*j;
    g.beginPath();g.arc(u,167,48,0,tau);g.fillStyle=j===1?'#b85127':'#234e68';g.fill();
    g.font='bold 20px Arial';g.fillStyle='white';g.textAlign='center';
    g.fillText((level===U?['Join','Order','Collect']:['Wait','Decide','Leave'])[j],u,175);
    if(j!==2){g.fillStyle='#d78b46';g.fillRect(u+48,166,42,3)}
   }
  }
 }
 function screens(r,x,z,y,w,h){
  r.wall(x,z,w,.235,y,h,ivory);
  r.wood(x,y+.396,z+.141,w,.786,.066,0xdabe9d);
  r.box(x,y+.061,z+.164,w,.114,.082,0x7a6f61);
  r.box(x,y+1.851,z+.171,w*.675,2.184,.095,0xb9b9b4);
  r.box(x,y+1.851,z+.216,w*.665,2.116,.081,0xebeae3);
  r.box(x,y+.799,z+.264,w*.674,.049,.251,rail);
  for(let j=0;j<3;j++)r.box(x+.285*j,y+.849,z+.297,.192,.029,.029,j?ink:0x9c4330);
  for(let k of [-1,1]){
   const a=x+w*.202*k;
   r.box(a,y+1.93,z+.29,4.075,2.316,.093,ink);
   r.box(a,y+3.115,z+.313,4.172,.128,.189,ink);
   r.graphic('hslides'+y+k,432,246,(g,W,H)=>slide(g,W,H,y,k>0),a,y+1.935,z+.351,3.962,2.233);
   r.box(a,y+.752,z+.267,4.177,.081,.135,ink);
   r.box(x+k*w*.378,y+2.782,z+.173,.288,.494,.184,0xcdceca);
   r.part('fabric',x+k*w*.378,y+2.782,z+.28,.262,.468,.035,0xb4b7b9);
   SeminarKit.projector(r,a,y+h-.144,z+5.08)
  }
  r.lamp(x,y+2.973,z+.282,3.12,.061,.104,0xfffaee);
  r.wood(x,y+.528,z+1.477,1.871,1.044,.682,0xd4b899);
  r.wood(x,y+1.083,z+1.474,2.036,.066,.792,0xe2c5a1);
  for(let k of [0,1,2])r.box(x+.614,y+.273+.278*k,z+1.839,.499,.227,.047,0xab9179);
  r.hit(x,y,z+1.474,1.979,1.139,.765);
  r.box(x-.168,y+1.129,z+1.52,.564,.042,.34,ink);
  r.box(x-.168,y+1.234,z+1.413,.073,.297,.063,rail);
  r.part('stone',x-.178,y+1.382,z+1.47,.651,.358,.052,ink,0,.217);
  r.box(x+.571,y+1.16,z+1.514,.303,.071,.235,ink);
  r.box(x+.582,y+1.199,z+1.507,.244,.024,.164,0x6a90a6);
  EducationCentre.cup(r,x-.731,y+1.121,z+1.375);
  r.box(x+.418,y+h-.162,z+4.189,.57,.099,.218,stone);
  r.part('disc',x+.418,y+h-.221,z+4.189,.108,.04,.107,rail)
 }
 function lights(r,x,z,w,d,top,arc){
  r.part(arc?'stone':'soffit',x,top+.053,z+d*.5,w,.12,d,arc?0xe5e1db:0xcdcece);
  const n=arc?10:7,m=arc?6:5;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=x+w*((i+.5)/n-.5),b=z+d*(j+.5)/m;
   if(arc){
    if(i%3===0&&j%3===1)SeminarKit.diffuser(r,a,top-.022,b);
    else SeminarKit.light(r,a,top-.027,b)
   }else{
    r.box(a,top-.022,b,.681,.057,.678,0xa0a39f);
    r.lamp(a,top-.058,b,.624,.023,.611,0xf9fff9);
    if(i<n-1&&i%2===0&&j%2===1){
     const f=a+w*.5/n;
     for(let l=0;l<8;l++){
      const s=.645-l*.082;r.box(f,top-.019-l*.011,b,s,.035,s,l%2?0xd3d5d6:0x727472)
     }
    }
   }
  }
  if(arc)for(let i=0;i<3;i++){
   const a=z+.683+d*.385*i;
   r.box(x,top-.107,a,w-.078,.218,.474,0xdfded9);
   for(let j=-4;j<=4;j++)SeminarKit.light(r,x+j*w/10,top-.229,a)
  }
 }
 function treatment(r,x,z,w,d,y,h,west,arc,k){
  const left=x-w*.5,right=x+w*.5,end=z+d,side=west?right:left;
  const h1=y+h*.5;
  function wall(u,a,b,off){
   r.part('baffle',u+off*.121,h1,(a+b)*.5,.067,h,b-a,0xb4b4b2);
   r.box(u+off*.138,y+.058,(a+b)*.5,.068,.106,b-a,0x7f7c7c);
   r.box(u+off*.127,y+h-.067,(a+b)*.5,.073,.104,b-a,0x757777)
  }
  wall(west?left:right,z+.139,end,k);
  wall(side,z+4.07,end-3.146,-k);
  SeminarKit.exit(r,side-.177*k,y+2.571,z+2.882,-k*PI*.5);
  SeminarKit.exit(r,side-.177*k,y+2.581,end-1.893,-k*PI*.5);
  if(west&&!arc){
   for(let j=0;j<10;j++){
    const f=left+(j+.5)*w/10;
    r.part('fabric',f,y+h-.813,end-.096,w/10-.026,1.626,.044,0x3f4142);
    r.box(f,y+h-1.628,end-.096,w/10-.022,.039,.057,rail)
   }
   r.wall(x+3.26,end-.197,.669,.383,y,h,ivory);
   r.wall(x-3.26,end-.197,.669,.383,y,h,ivory)
  }else{
   const spans=west?[[left,right]]:[[left,x-6.718],[x-4.304,x+4.304],[x+6.718,right]];
   for(let [u,v]of spans){
    r.part('baffle',(u+v)*.5,h1,end-.091,v-u,h,.067,0xababab);
    r.box((u+v)/2,y+.046,end-.111,v-u,.094,.079,rail)
   }
   if(arc)for(let a of [-1,1])r.wall(x+a*3.54,end-.277,.687,.492,y,h,ivory);
  }
  if(west&&!arc){
   r.part('stone',left+.228,y+2.332,z+d*.433,2.107,1.201,.131,0x27282b,PI/2,.082);
   r.part('glass',left+.289,y+2.337,z+d*.433,2.022,1.121,.043,0x96aab4,PI/2,.082)
  }else SeminarKit.monitor(r,x,y+2.284,end-.184);
  lights(r,x,z,w,d,y+h,arc)
 }
 function fittings(r,x,z,y,west,cols,span,channel,arc,number){
  const width=span*cols;
  for(let i=0;i<5;i++)for(let l=-1;l<=1;l++){
   const mid=x+l*channel;
   const front=z+(west?4.116:3.924)+(west?1.814:1.416)*i;
   const a0=arc?-l*.067:0,rise=arc?.082*i:0,base=y+.014+rise;
   if(arc){
    const d=west?1.814:1.416;
    // Low stepped decks stop at the two longitudinal aisles.
    r.part('ashFloor',mid,base-.194,front+.314,width+.049,.383,d-.017,0xc6b39d);
    if(i)r.hit(mid,y-.02,front+.314,width+.047,rise+.031,d-.025,true);
    for(let o of [-1,1])r.box(mid+o*width*.5,base,front+.318,.037,.022,d-.039,0x7f7870)
   }else{
    r.wood(mid,base+.745,front,width-.022,.065,.574,0xd7bb99);
    r.box(mid,base+.534,front-.21,width-.136,.298,.044,0xb4b4b1);
    r.hit(mid,base,front,width-.038,.783,.562);
    for(let u of [-1,0,1]){
     const v=mid+u*(width*.5-.106);
     r.box(v,base+.376,front,.04,.694,.134,0xc2c5c2);
     r.box(v,base+.05,front,.058,.064,.623,0xd3d0c9);
     for(let k of [-1,1])r.box(v,base+.037,front+.279*k,.055,.065,.052,rail)
    }
   }
   for(let j=0;j<cols;j++){
    const t=(j-(cols-1)*.5)*span,u=mid+t,v=front+t*a0-(arc?.034:0)*t*t;
    const a=arc?Math.atan(a0-.068*t):0;
    let seat;
    if(arc){
     seat=SeminarKit.bent(r,u,base,v,a,(span+.008)/Math.cos(a),!j?-1:j===cols-1?1:0,true);
     r.hit(u,base,v,span,.854,.514,false,a)
    }else{
     seat=[u,base,v+.673];SeminarKit.chair(r,...seat,0,false)
    }
    r.hit(...seat,.461,.886,.429,false,a);
    let guest=!west&&y===U?i===2&&l===1&&j===2?['Tom','hiker']:i===0&&l===-1&&j===1?['Ella']:null:null;
    if(guest||j===0||j===cols-1||i===4)SeminarKit.place(r,seat,a,'研讨室 '+number,'hsdata'+i,guest);
    if(guest)KentReading.openBook(r,u,base+.782,v+.126,1);
    else if((i*11+j*6+3*l)%19===1)r.wood(u+.024,base+.799,v,.321,.032,.247,j%2?0x2b475e:0x845733,-a);
    if(!arc&&j&&i%2===1)r.box(u-span*.5,base+.786,v-.069,.124,.017,.057,ink)
   }
  }
 }
 function room(r,y,west){
  const top=(y===U?R:roof)-.548,h=top-y;
  const x=west?-17.259:15.397,z=west?7.672:-5.537,w=west?19.178:21.327,d=west?16.184:12.397;
  const left=x-w*.5,right=x+w*.5,end=z+d,number=(y===U?'3':'4')+(west?'–2':'–1');
  const outside=west?right:left,k=west?1:-1;
  const closed=west?left:right;
  const arc=west?y===R:y===U;
  const cols=west&&y===U?4:5,span=(west?.887:.975),width=span*cols,channel=width+1.227;
  r.part(arc?'ashFloor':'fabric',x,y-.031,z+d/2,w,.086,d,arc?0xcab8a7:0x9a9896);
  screens(r,x,z,y,w,h+.118);
  r.wall(closed,z+d/2,.185,d,y,h+.16,ivory);
  for(let [a,b]of [[z,z+1.843],[z+3.921,end-3.069],[end-.702,end]]){
   r.wall(outside,(a+b)*.5,.176,b-a,y,h+.17,paper);
   r.box(outside-k*.086,y+.058,(a+b)*.5,.076,.114,b-a,stone)
  }
  for(let [v,l]of [[z+2.877,2.107],[end-1.893,2.384]]){
   r.wall(outside,v,.184,l,y+2.432,h-2.316,paper);
   r.box(outside+k*.095,y+2.761,v,.111,.624,l,blue);
   r.print.sign('SEMINAR   '+number,outside+k*.163,y+2.759,v,l-.045,.589,k*PI/2,'#223546','#faf9ef',15*cols+'   SEATS');
   for(let a of [-1,1])r.box(outside,y+1.223,v+a*l*.493,.231,2.493,.067,rail)
  }
  if(west)glazing(r,left,end,right,end,y,h);
  else{
   for(let [u,v]of [[left,x-6.671],[x-4.342,x+4.342],[x+6.671,right]])glazing(r,u,end,v,end,y,h);
   for(let a of [-1,1]){
    const u=x+a*5.509;
    r.box(u,y+2.696,end,2.391,.568,.146,blue);
    r.print.sign('SEMINAR  '+number,u,y+2.693,end+.085,2.357,.539,0,'#223546','#fffdf4','HSS  /  75')
   }
  }
  const openings=[[outside,z+1.826,outside,z+3.967],[outside,end-3.12,outside,end-.65]];
  if(!west)for(let d of [-1,1])openings.push([x+d*5.51-1.256,end,x+d*5.51+1.256,end,h]);
  else if(!arc)openings.push([left,end,right,end,h]);
  SeminarKit.roomBounds(r,left,right,z,end,y,top,openings);
  treatment(r,x,z,w,d,y,h,west,arc,k);
  fittings(r,x,z,y,west,cols,span,channel,arc,number)
 }
 function build(s,r){
  for(let y of [U,R])for(let k of [false,true])room(r,y,k)
 }
 return {build,slide}
})();
