'use strict';
// The open court and the refectory use different axes. The furniture,
// signs, interactions and light footprints are all in those local metres.
const RiadyCommons=(()=>{
 const copper=0xffad49,amber=0xffcb74,milk=0xffedbc;
 const types=[0,6,3,9,7,2];
 const colors=['#24675e','#b55839','#53607b','#b27535','#643e37','#487457','#10654d'];
 // A single backlit board with drawings shared with the game kitchen.
 function fascia(s){
  const w=288,h=117,c=canvas(w*7,h);
  for(let i=0;i<7;i++){
   c.save();c.translate(w*i,0);
   c.fillStyle='#3a322b';c.fillRect(-1,-1,w+2,h+2);
   c.fillStyle=colors[i];c.fillRect(6,3,w-12,h-6);
   const k=types[i],names=DeckKitchen.menu[k];
   c.fillStyle='#fff5d7';c.textAlign='center';
   if(i===6){
    c.font='700 21px Arial';c.fillText('TRAY RETURN',w/2,42);
    c.font='600 27px Microsoft YaHei';c.fillText('餐 盘 回 收',w/2,83)
   }else{
    c.font='bold 16px Arial';c.fillText(names[0].toUpperCase(),w*.389,25,156);
    c.font='600 15px Microsoft YaHei';c.fillText(names[1],w*.794,25,68);
    c.fillStyle='#f1e6d0';c.fillRect(6,34,w-12,h-37);
    for(let j=0;j<3;j++){
     const x=53+j*91;
     DeckKitchen.sketch(c,x,65,27,k+j);
     c.fillStyle='#4c3529';c.font='bold 12px Arial';c.fillText(names[2+j],x,104,76)
    }
   }
   c.restore()
  }
  const map=texture(c);map.anisotropy=4;
  const o=mesh(new T.PlaneGeometry(25.06,1.415),new T.MeshBasicMaterial({map}),false,false);
  o.position.set(...s.v(0,3.204,-11.502));o.rotation.y=-s.angle;
  o.name='UTown · lunch boards'
 }
 function eatery(s,F,seats){
  const r=new RoomKit(s,'Flavours @ UTown',17,true);
  const shade=[];
  for(let i=-3;i<=3;i++)for(let z of [-4.815,-7.647])shade.push([3.83*i,F+.033,z,4.16,2.692,.57]);
  CampusSeating.place(r,seats,shade);
  CampusSeating.study(r,[[-8.47,F+.85,-3.958,0,.628,'book'],[.81,F+.85,-5.672,PI,.592,'laptop'],[7.66,F+.85,-6.79,0,.646,'book']]);
  r.cafeName=r.title;r.flavours=true;r.staticMeals=[];r.dinersDrawn=true;
  r.contains=p=>Math.abs(p.x)<14.6&&p.z> -13.489&&p.z<1.29&&p.y>F-.209&&p.y<4.987;
  r.update=(dt,p,inside)=>{if(Mealtime.lunchRoom===r)Mealtime.frame(dt,p,inside)};
  r.onHidden=()=>{if(Mealtime.lunchRoom===r)Mealtime.reset()};
  const b=Nantah.facade(s),cream=0xf7ecd9,light=0xffe9bb,steel=0x676966,cherry=0x9a5f3c;
  fascia(s);
  // Open serving windows. The queue aisle stays connected at both ends.
  s.box(0,F+.428,-12.19,25.27,.858,1.224,0xa66f42);
  b(0,1.139,-12.167,25.392,.098,1.374,cream);
  b(0,1.02,-11.532,25.337,.043,.117,0x473e36);
  b(0,3.942,-12.284,25.436,.087,1.722,cherry);
  b(0,2.448,-12.287,25.29,.086,1.674,0x564d43);
  for(let j=0;j<=7;j++){
   const x=-12.53+j*3.58;
   b(x,2.01,-11.665,.115,3.652,.342,steel)
  }
  for(let i=0;i<7;i++){
   const x=-10.74+i*3.58;
   b(x,1.911,-13.106,3.491,1.942,.195,i===6?0x347956:0xd0bd9d);
   b(x,2.373,-12.25,2.648,.053,.315,light);
   if(i===6){
    for(let h=0;h<4;h++)b(x-.632,1.207+h*.044,-11.89,.714,.041,.497,0x676352);
    for(let h=0;h<3;h++)s.f.post(...s.v(x+.714,1.226+h*.057,-11.912),.166,.06,cream);
    b(x,.642,-11.563,3.37,.76,.092,0x225c48);
    r.action(x,F,-11.11,1.792,'归还餐盘',()=>DeckKitchen.tray(r),-.469,.387)
   }else{
    for(let k=-1;k<=1;k++){
     const u=x-.411+.748*k;
     b(u,1.253,-11.975,.671,.121,.576,0x9a9a8e);
     b(u,1.321,-11.971,.579,.035,.496,[0x9c4e33,0xc98b41,0x689345,0xf0dba1][(i+k+1)%4])
    }
    b(x+1.147,1.343,-11.914,.403,.312,.132,0x3d4543);
    b(x+1.147,1.358,-11.842,.332,.212,.018,0x92c4bd);
    b(x-.246,1.807,-12.81,2.437,.078,.491,0xe0d7c1);
    const k=types[i];
    r.action(x,F,-11.053,1.822,'点餐 · '+DeckKitchen.menu[k][1],()=>DeckKitchen.order(r,k),-.436,.567)
   }
  }
  // The window rail is a continuous slatted counter. Match the same
  // stool and table centres when switching to a seated camera.
  b(0,F+.421,.033,28.517,.749,.313,cherry);
  for(let i=-66;i<=66;i++)b(i*.212,F+.414,-.147,.092,.742,.047,0xca9056);
  const sit=(x,z,d,h,bar=false)=>{
   const height=F+.019,eye=height+(bar?1.349:1.244);
   r.action(x,height,z+.174*d,1.11,bar?'窗边入座':'坐下用餐',()=>{
    if(Mealtime.lunchRoom!==r){Venues.sit(r.v(x,eye,z),s.angle+(d===1?0:PI));return}
    DeckKitchen.sit(r,x,height,z-.766*d,d);
    Venues.seat.point.copy(r.v(x,eye,z));camera.position.copy(Venues.seat.point);
    Venues.seat.servedAt=r.v(x,h+.012,z-(bar?.59:.657)*d)
   },.295,.315)
  };
  for(let i=-8;i<=8;i++)if(i%4!==0){
   const x=i*1.67;
   b(x,F+.214,-1.058,.353,.026,.11,steel);
   sit(x,-.961,-1,F+.88,true)
  }
  for(let i=-3;i<=3;i++){
   const x=i*3.83;
   for(let j=0;j<2;j++){
    const z=j?-7.647:-4.815;
    for(let d of [-1,1])for(let k=-1;k<=1;k++){
     const u=x+k*.81,v=z+d*(i%3!==0&&d<0?.804:.857);
     if(!j&&i===-2&&d===1&&k===-1||!j&&!i&&d===-1&&k===1||j&&i===2&&d===1&&!k)continue;
     sit(u,v,d,F+.848)
    }
    if((i+j)%2){
     b(x+.438,F+.926,z,.198,.145,.134,0x435954);
     b(x+.438,F+1.036,z,.116,.103,.018,cream)
    }
   }
  }
  for(let j=-3;j<=3;j++){
   const x=3.83*j;
   b(x,1.581,-9.719,2.383,.141,.388,cherry);
   for(let i=-3;i<=3;i++){
    b(x+i*.303,1.697+.048*Math.cos(7*i+3*j),-9.745,.335,.185,.323,(i+j)%2?0x4b743b:0x6f9037)
   }
  }
 }
 function terrace(s,F,seats){
  const r=new RoomKit(s,'李棕中心 · 橙椅露台',21,true);
  const shade=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)shade.push([12.677+i*2.434,F+.026,-3.679+j*2.427,2.173,1.994,.563]);
  CampusSeating.place(r,seats,shade);
  CampusSeating.study(r,[[12.677,F+.835,-2.922,0,.555,'laptop'],[12.677,F+.835,-4.436,PI,.555,'book'],[15.111,F+.835,1.932,0,.545,'laptop']]);
  r.contains=p=>p.x>10.762&&p.x<18.12&&p.z> -5.731&&p.z<4.351&&p.y>0&&p.y<4.826;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let d of [-1,1]){
   if(!i&&!j||i===1&&j===2&&d===1)continue;
   const x=12.677+i*2.434,z=-3.679+j*2.427+d*.757;
   r.action(x,F,z+.169*d,1.095,'坐在橙椅上',()=>Venues.sit(r.v(x,F+1.271,z),s.angle+(d===1?0:PI)),.154,.324)
  }
 }
 // Warm strips run along the *inner* fascia and behind the glazing.
 // Illumination on soffits and desks shares the same time-of-day control.
 function night(s,ref,F,B,P,Td,C,at,arc){
  const L=ArchitecturalLight;
  function ribbon(site,points,y,h,colour,gain){
   for(let i=1;i<points.length;i++){
    const [u,v]=points[i-1],[x,z]=points[i];
    L.strip(site,[u,y,v],[x,y,z],h,colour,gain)
   }
  }
  L.group();
  for(let i=-10;i<=10;i+=2){
   const x=1.143*i,d=Math.sqrt(14.45*14.45-x*x);
   L.strip(s,[-d,C-.533,-2.76+x],[d,C-.533,-2.76+x],.086,amber,.53);
   L.strip(s,[x+.113,C-.523,-2.76-d],[x+.113,C-.523,-2.76+d],.087,amber,.584)
  }
  const ring=arc(0,-2.76,14.62,0,tau,72);
  ribbon(s,ring,C-.756,.127,amber,.378);
  for(let y of [B,P,Td]){
   const h=y-(y===Td?.845:.783);
   ribbon(s,arc(0,-3.088,12.072,1.155*PI,1.845*PI,34),h+.104,.193,amber,.513);
   for(let i=2;i<=14;i++){
    const a=PI+PI*i/16,x=Math.cos(a),z=Math.sin(a);
    L.pool(s,14.393*x,h-.039,-3.088+14.393*z,3.296,3.841,copper,.134);
    L.pool(s,x*14.393,(y===Td?P:y===P?B:F)+.032,-3.088+z*14.393,3.128,4.156,amber,.164);
    if(i%2===0)L.glow(s,x*14.393,h-.114,-3.088+z*14.393,1.26,1.073,milk,.658)
   }
  }
  // Vertical lamps spill onto stone and planting, staying below the
  // gallery edge when seen from the running track.
  for(let j of [-1,1]){
   const q=at(s,j*7.79,-1.918,-j*.192);
   for(let t of [-1,1])for(let i=0;i<3;i++){
    const x=-1.118*j,z=t*3.513+2.733-i*2.729;
    L.glow(q,x,3.124,z+.091,.671,2.413,amber,.539);
    L.glow(q,x,3.124,z-.092,.553,2.117,amber,.422);
    L.pool(q,x,F+.042,z,2.544,3.153,amber,.303)
   }
   for(let i=0;i<4;i++){
    const t=(i+.521)*.1468,x=11.881*Math.cos(t)*j,z=-3.088-11.881*Math.sin(t);
    for(let y of [P,B]){
     const h=y+1.411+(i%2?0:.954);
     L.glow(s,x,h,z,1.734,1.566,amber,y===P?.626:.248)
    }
   }
  }
  for(let i=0;i<13;i++){
   const x=-12.282+i*1.764;
   L.glow(s,x,12.424,-29.647,2.144,2.542,amber,i%5?.683:.287)
  }
  for(let i=0;i<3;i++){
   const x=12.677+i*2.434;
   L.pool(s,x,5.105,-1.956,3.923,7.578,amber,.092);
   L.pool(s,x,F+.034,-1.532,3.273,5.791,amber,.328);
   L.glow(s,x,4.647,-.176,2.091,.651,milk,.413)
  }
  L.strip(s,[-9.404,.55,-27.452],[-.937,.55,-27.452],.31,0x7ce0de,.635);
  L.pool(s,-5.193,F+.362,-26.951,6.336,2.143,0x79d6dc,.33);
  for(let i=1;i<10;i++){
   const x=-32.1+i*1.892,z=-2.436+.098*(x+33.18);
   L.glow(s,x,2.568,z-1.374,2.964,3.151,amber,i%3?.314:.532);
   L.pool(s,x,F+.077,z+.79,3.122,4.683,amber,.358)
  }
  L.finish('UTown · oculus and court',.443);
  L.group();
  const read=at(s,-36.852,-2.771,.0713),gym=at(s,22.763,9.914,.797);
  for(let y of [B,P])for(let i=-9;i<=9;i++){
   const x=i*2.145,z=.318+(i%2)*.411;
   L.glow(read,x,y+1.842,-1.157,2.551,3.715,i%3?copper:amber,i%4?.576:.327);
   L.strip(read,[x-.726,y+3.725,z+.144],[x+.726,y+3.725,z+.144],.213,amber,.557)
  }
  for(let i=-4;i<=6;i++){
   const x=i*1.517;
   L.glow(gym,x,B+1.871,-3.944,2.258,3.248,amber,.318);
   L.glow(gym,x,B+1.475,.247,.517,.351,i%2?0x9bdeeb:0xb2f8e6,.788);
   L.pool(gym,x,B+.036,.397,2.267,4.254,amber,.174);
   if(i%2===0)L.pool(gym,x,P-.889,.136,4.532,4.254,milk,.417)
  }
  for(let i=-4;i<=4;i++){
   const x=i*3.352;
   L.pool(ref,x,F+.056,-5.883,3.571,8.48,milk,.193);
   L.pool(ref,x,4.926,-6.112,4.273,8.537,milk,.116);
   L.glow(ref,x,4.315,-1.813,1.35,.524,milk,.636)
  }
  L.finish('UTown · study halls and food court',.502)
 }
 return {eatery,terrace,night}
})();
