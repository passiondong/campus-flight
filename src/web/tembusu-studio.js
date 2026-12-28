'use strict';
// The Abbey, a silent rehearsal scene, and the adjoining reading nook.
// Room positions and circulation here are an interpretation of the lobe.
const TembusuStudio=(()=>{
 const {B,white,ivory,clay,steel,grey,oak,walnut,coal,teal,slat,glazing}=CollegeSouth;
 const {floor,wall}=CollegeGarden,{couch,coffee,volume,plant,lamp,uplight}=CollegeRooms;
 const black=0x1f191d,nickel=0xb5b6b4;
 function drumkit(r,x,y,z){
  const drum=(u,v,h,d,w,j=0)=>{
   for(let [q,a,c]of [[0,d,black],[.474,d*.068,nickel],[-.474,d*.068,nickel],[.514,d*.014,0xe1dbcf]])
    r.part('disc',x+u,y+h+Math.cos(j)*q*d,z+v+Math.sin(j)*q*d,w,a,w,c,0,j);
   for(let i=0;i<6;i++){
    let t=i*PI/3;
    r.part('rod',x+u+w*Math.cos(t),y+h-Math.sin(t)*Math.sin(j)*w,z+v+Math.sin(t)*Math.cos(j)*w,.014,d,.014,nickel,0,j)
   }
  };
  drum(0,.445,.352,.592,.341,PI/2);drum(-.416,-.193,.659,.317,.263);drum(.486,-.094,.533,.424,.253);
  for(let i of [-1,1]){
   drum(i*.234,.276,.898,.255,.218,.293);
   r.beam([x,y+.494,z+.411],[x+.26*i,y+.934,z+.224],.019,nickel,'rod')
  }
  for(let [u,v]of [[-.71,.422],[.738,.332],[-.677,-.487]]){
   let h=v>0?1.235:1.104;
   r.part('rod',x+u,y+h*.5,z+v,.012,h,.012,nickel);
   for(let i=0;i<3;i++){
    const t=i*tau/3;r.beam([x+u,y+.298,z+v],[x+u+.226*Math.cos(t),y+.015,z+v+.226*Math.sin(t)],.022,nickel)
   }
   r.part('dish',x+u,y+h,z+v,.283,.038,.283,0xc69745,0,PI+.126);
   r.part('soft',x+u,y+h+.029,z+v,.039,.029,.043,black)
  }
  r.part('disc',x,y+.483,z-.743,.223,.081,.223,black);
  r.part('rod',x,y+.201,z-.743,.025,.423,.025,steel);
  r.hit(x,y,z,1.829,1.026,1.424);
  r.action(x,y,z-1.302,1.35,'在鼓架后坐下',()=>Venues.sit(r.v(x,y+1.25,z-.773),r.site.angle+PI))
 }
 function keys(r,x,y,z){
  for(let j of [-1,1])for(let i of [-1,1])r.beam([x-.438*i,y,z+j*.096],[x+.274*i,y+.782,z+j*.096],.039,steel);
  r.box(x,y+.817,z,1.472,.126,.426,black);
  for(let i=0;i<52;i++){
   r.box(x+(i-25.5)*.025,y+.884,z+.095,.024,.023,.179,0xfffdee);
   if(i<51&&![1,4].includes(i%7))r.box(x+(i-25)*.025,y+.901,z+.059,.012,.025,.104,black)
  }
  r.box(x,y+.878,z-.088,.16,.024,.074,teal);
  r.part('stone',x,y+1.051,z-.184,.823,.343,.017,0x303334,0,-.212);
  r.box(x,y+.27,z+.159,.457,.06,.221,black);
  r.hit(x,y,z,1.544,.966,.477);
  r.part('frCushion',x,y+.499,z+.749,.893,.092,.373,black);
  for(let i of [-1,1])for(let j of [-1,1])r.box(x+.377*i,y+.222,z+.129*j+.754,.039,.443,.039,coal);
  r.action(x,y,z+1.27,1.229,'坐到键盘前',()=>Venues.sit(r.v(x,y+1.273,z+.739),r.site.angle))
 }
 function mural(c,w,h){
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#e8c29c');g.addColorStop(1,'#9e603f');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let j=0;j<4;j++){
   c.beginPath();c.moveTo(0,h);
   for(let i=0;i<=w;i+=2){
    let k=.232+.161*j+.16*Math.sin(i*.012+2.814*j)+.067*Math.cos(i*.036+j);
    c.lineTo(i,h*k-11*(i%3)-7*Math.sin(i*3.63))
   }
   c.lineTo(w,h);c.fillStyle=['#a86d40','#8d4526','#673b2a','#41332c'][j];c.fill()
  }
 }
 function stand(r,x,y,z,a=0){
  const st=Math.sin(a),ct=Math.cos(a);
  const q=(u,v,h)=>[x+u*ct+v*st,y+h,z-u*st+v*ct];
  for(let i=0;i<3;i++)r.beam(q(0,0,.284),q(.309*Math.sin(i*2.094),.309*Math.cos(i*2.094),.021),.019,black,'rod');
  r.beam(q(0,0,.114),q(0,0,1.186),.017,black,'rod');
  r.beam(q(-.281,0,1.104),q(.624,-.084,1.382),.014,nickel,'rod');
  r.part('soft',...q(.649,-.084,1.387),.096,.033,.032,0x272a2b,a,0,.28);
  r.part('rod',x,y+1.191,z,.042,.11,.039,coal)
 }
 function monitor(r,x,y,z,a=0){
  r.part('stone',x,y+.209,z,.679,.388,.52,black,a,.431);
  r.part('disc',x+.258*Math.sin(a),y+.269,z+.258*Math.cos(a),.175,.048,.175,0x292629,a,1.133);
  r.hit(x,y,z,.681,.456,.554,false,-a)
 }
 function cable(r,y,way){
  for(let i=1;i<way.length;i++){
   const [x,z]=way[i-1],[u,v]=way[i];
   r.beam([x,y,z],[u,y,v],.011,black,'rod')
  }
 }
 function detail(r){
  // Alternating horizontal and vertical acoustic tiles, whiteboard
  // wrap and a few knotty runs of cable on the timber.
  const y=B+.044;
  for(let j=0;j<9;j++){
   const v=-5.911+j*1.078;
   for(let i=0;i<3;i++){
    const h=y+.781+i*.994;
    r.box(-6.472,h,v,.166,.962,1.058,0x262326);
    for(let k=0;k<8;k++){
     const t=(k-3.5)*.121;
     if((i+j)%2)r.box(-6.367,h+t,v,.056,.074,1.034,0x413a3e);
     else r.box(-6.368,h,v+t,.061,.948,.068,0x464042)
    }
   }
  }
  r.wood(-.071,y+.514,-6.415,9.146,.161,.361,0x835638);
  for(let i of [-1,1]){
   r.box(i*4.998,y+1.81,-6.471,1.321,2.343,.191,black);
   for(let n=0;n<18;n++)r.box(i*4.998,y+.751+n*.121,-6.354,1.249,.067,.093,0x454045)
  }
  r.graphic('tc-open-studio',672,192,(c,w,h)=>{
   c.fillStyle='#e7e4db';c.fillRect(0,0,w,h);
   c.textAlign='left';c.font='italic bold 20px Segoe Print, Georgia';c.fillStyle='#41607b';
   c.fillText('OPEN STUDIO',34,40);
   c.lineWidth=2;c.strokeStyle='#487485';c.beginPath();c.moveTo(32,46);c.quadraticCurveTo(121,42,197,49);c.stroke();
   for(let [i,t]of ['18.00    Sound check','18.30    Rehearsal','20.00    Open floor'].entries()){
    c.fillStyle=i===0?'#945145':'#4d5562';c.font='italic 15px Segoe Print,Georgia';c.fillText(t,36,80+i*28)
   }
   for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    c.fillStyle=['#5d7773','#ac624c','#54698a'][j];
    c.fillRect(278+135*j,38+i*18,57+(i*19+31*j)%53,1.63)
   }
   for(let i=0;i<12;i++){
    c.fillStyle=i%2?'#b7dbba':'#ffe5aa';
    c.fillRect(192+i%2*31,51+Math.floor(i/2)*22,26,18)
   }
  },.189,y+1.742,-6.406,8.574,2.074,0);
  const cords=[[-3.24,-3.693],[-3.51,-4.275],[-3.719,-4.522],[-4.566,-4.531],[-5.251,-4.56]];
  cable(r,y+.013,cords);
  cable(r,y+.013,[[1.542,-3.32],[1.919,-3.88],[2.081,-4.179],[2.421,-4.288],[3.62,-4.631]]);
  cable(r,y+.013,[[2.292,-1.438],[2.489,-1.94],[2.869,-1.875],[3.604,-1.416],[3.687,-.734],[3.551,-.181]]);
  for(let i=0;i<9;i++){
   let t=.734*i;
   r.beam([2.858+.237*Math.cos(t),y+.016+.002*i,-1.312+.193*Math.sin(t)],
     [2.858+.237*Math.cos(t+.734),y+.018+.002*i,-1.312+.193*Math.sin(t+.734)],.013,0x252125,'rod')
  }
  for(let i of [-1,1]){
   r.part('glass',-3.118+i*1.283,y+.867,-3.034,.022,1.71,1.991,0x89a5a9);
   r.box(-3.118+i*1.283,y+.867,-2.065,.025,1.71,.025,nickel)
  }
  for(let k=0;k<2;k++){
   r.part('glass',-3.112+(k-.5)*1.286,y+.867,-2.068,1.275,1.711,.016,0xb8caca);
   r.box(-3.116,y+.867,-2.072,.026,1.706,.022,nickel)
  }
  r.box(-3.117,y+1.716,-2.051,2.601,.021,.028,nickel);
  monitor(r,-2.457,y,-1.538,-.48);monitor(r,3.479,y,-.175,.42);
  stand(r,-4.794,y,-1.81,.31);stand(r,2.292,y,-1.438,PI);
  r.wood(3.148,y+.845,3.553,2.481,.916,.173,0x875a34);
  r.box(3.192,y+.538,3.065,1.192,.898,.51,black);
  r.hit(3.192,y,3.065,1.181,.898,.522);
  for(let j=0;j<16;j++)r.box(2.706+.066*j,y+1.011,2.981,.023,.068,.153,j%6?nickel:0xad6045);
  for(let j=0;j<3;j++){
   r.box(.147,y+3.441,.049+j*.139,3.667,.076,.052,coal);
   for(let i=-2;i<=2;i++)r.part('disc',.131+i*.712,y+3.197,.082+j*.127,.083,.382,.083,coal,0,-.361)
  }
 }
 function build(s,r){
  floor(r,-6.579,4.651,-6.771,3.89,B+.039,0x92623e,'wood',.051);
  wall(r,-6.719,-6.561,-6.714,3.764,B,3.878,0x444040);
  wall(r,4.581,4.758,-6.748,3.835,B,3.883,ivory);
  wall(r,-6.698,-.784,3.752,3.907,B,3.859,ivory);
  wall(r,1.56,4.709,3.752,3.907,B,3.859,ivory);
  r.print.sign('THE ABBEY',.39,B+3.308,3.922,2.431,.444,0,'#343638','#faf1d2');
  r.box(.39,B+3.364,3.817,2.651,.964,.141,white);
  floor(r,4.847,10.774,-6.701,3.904,B+.027,0x807263,'fabric',.059);
  wall(r,4.733,6.997,3.747,3.918,B,3.839,0x825737);
  wall(r,9.218,10.943,3.747,3.918,B,3.839,ivory);
  r.buttonSign('OASIS','QUIET ROOM',8.057,B+3.19,3.924,2.25,.684);
  r.graphic('tc-oasis',406,334,mural,7.779,B+1.953,-6.584,5.815,3.929,0);
  for(let u of [-5.935,-4.081,-2.271,-.417,1.415,3.218]){
   r.box(u,B+3.338,-6.519,1.819,.922,.142,black);
   for(let i=0;i<10;i++)r.box(u,B+2.963+.077*i,-6.432,1.763,.042,.08,0x4a4247)
  }
  r.box(.201,B+1.751,-6.518,8.628,2.127,.095,white);
  for(let i=0;i<7;i++)r.box(2.372-.664*Math.sin(i),B+1.905+.121*i,-6.462,1.713-i*.144,.023,.009,i===1?0xb55332:0x525b60);
  for(let k=0;k<2;k++){
   const x=k?3.812:-5.53;
   r.box(x,B+.527,-4.51,.799,.973,.446,black);
   for(let j of [-1,1])r.part('disc',x,B+.522+j*.179,-4.261,.168,.053,.168,0x46424a,0,PI/2);
   r.box(x,B+.817,-4.262,.663,.071,.059,0xae9055);
   r.hit(x,B,-4.51,.799,.982,.457)
  }
  detail(r);
  drumkit(r,-3.119,B+.052,-3.274);keys(r,1.045,B+.038,-3.229);
  uplight(r,-.991,B,-1.318,10.882,9.943,3.559,0x464043);
  for(let i=0;i<4;i++)r.lamp(-4.848+i*2.444,B+3.438,-3.815,1.676,.067,.143);
  couch(r,6.054,B+.041,-3.524,PI/2,2,0xada38f,0xe6d2a3,'靠窗安静坐一会');
  lamp(r,5.624,B+.033,-4.992,1.768);plant(r,10.071,B+.037,-5.855);
  coffee(r,7.361,B+.04,-3.271,.775,1.132,oak);volume(r,7.37,B+.483,-3.227,teal);
  for(let i=0;i<3;i++)r.part('frCushion',6.232+i*1.567,B+.228,.072,1.307,.371,1.577,i===1?0xa09586:0xbdaf9c);
  r.box(7.891,B+3.593,-1.016,6.074,.119,9.981,0xc7bba3)
 }
 return {build,drumkit,keys,monitor,stand,cable}
})();
