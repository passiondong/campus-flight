'use strict';
// Lecture Theatre 9. The level at the rear porch follows the FASS route
// photographs, with the stepped room and wood panelling derived from the
// speaker's wide shot. Fittings, dimensions and slide content are illustrative.
const ArtsLecture=(()=>{
 const {shellBox:box,axis,fence,ground}=ArtsLink;
 const {steps,line,plate}=EducationCentre;
 const B=-3.168,R=3.452,back=9.049,front=-8.851,half=PI/2;
 const wood=0xa3653f,cedar=0x854424,mid=0xad6534,cherry=0x522f32,
  wall=0xebe8dc,cream=0xd4cbbb,black=0x242024,arm=0x4d4642,red=0x82423f,
  brass=0xc9a377,alloy=0x82888a,canvasCol=0xb88d73,paper=0xf1f0e1,steel=0x464f52,
  night=0x153047,blue=0x134c65;
 const curtain=0x371d25,seam=0x452826,tread=0x9b5947;
 const pitchZ=.962,first=-4.828,last=first+pitchZ*12;
 class Theatre extends EducationCentre.Atrium{
  constructor(s){
   super(s,'LT 9 · 文社学院阶梯讲堂',93,0,0,0);
   this.viewBounds=[0,0,0,9.15,10.5];this.artsLecture=true;
   this.crowd=[];this.activeSlide=0
  }
  recipe(){return 'fass9'}
  contains(p){
   return p.y>B-.386&&p.y<3.437&&Math.abs(p.x)<8.20&&p.z>front-.08&&p.z<back+.044
  }
  update(dt,p,inside){
   if(!this.dinersReady&&inside&&Wardrobe.ready){
    this.dinersReady=true;MealProps.diners(this)
   }
   if(this.liveItems)for(let o of this.liveItems){
    const t=o.material.userData.clock;if(t)t.value+=dt
   }
   if(this.slideFace)this.slideFace.visible=inside||Math.abs(p.z)<12.526;
   const show=inside&&walking&&!mapOpen&&!which&&(Venues.seat?.theatre||p.z< -4.36);
   if(this.zoom&&this.zoom.hidden===!!show)this.zoom.hidden=!show
  }
  beforeRemove(){
   this.zoom?.remove();if(which==='lecture')closePanel()
  }
  grain(k){
   if(k==='carpet'||k==='felt')return `{
    vec2 p=roomPos.xz;
    vec2 s=floor((p+.011)*86.);
    float dots=fract(sin(dot(s,vec2(131.3,302.64)))*7830.16);
    float nd=1.-smoothstep(.002,.023,max(fwidth(p.x),fwidth(p.y)));
    vec3 grain=texture2D(roomSurface,p*.736+roomPos.yy*.128).rgb;
    diffuseColor.rgb*=.805+.358*grain+nd*.235*(dots-.5);
    diffuseColor.rgb*=.939+.066*cos(151.71*p.x)*nd;
   }`;
   return super.grain(k)
  }
  illuminate(k){return `
    vec3 p=roomPos;
    vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float faces=.68+.25*N.y+.072*N.z;
    float g=pow(.5+.5*cos((p.x+.132)*2.701),2.);
    float stage=1.-smoothstep(-8.20,-4.433,p.z);
    float stageLight=stage*(.412+.29*g+.18*smoothstep(-3.,2.6,p.y));
    float lamps=.26+.74*pow(.5+.5*cos((p.z-.712)*3.176),3.);
    float warm=.613+.226*lamps+.149*g+stageLight;
    vec3 ceiling=vec3(1.,.811,.652)*warm;
    float tr=1.-smoothstep(.141,3.184,distance(vec2(abs(p.x)-5.968,p.z-8.973),vec2(0.)));
    float spill=(1.-insideNight)*tr;
    vec3 lower=vec3(.796,.876,1.)*spill*.473+vec3(.819,.769,.730)*.182;
    vec2 st=.5+vec2(p.x/51.2,-p.z/102.4);
    float floorY=-3.168+.264*clamp(1.+floor((p.z+4.828)/.962),0.,12.);
    float occ=mix(1.,texture2D(shadeLow,st).r,1.-smoothstep(.015,.518,abs(p.y-floorY)));
    outgoingLight=(diffuseColor.rgb*(ceiling*faces+lower)+outgoingLight*.179)*occ;
   `}
  geometry(k){
   if(k==='disk')return new T.CylinderGeometry(1,1,1,18);
   if(k==='recess')return new T.CylinderGeometry(1,.913,1,16);
   if(k==='corner')return new T.CylinderGeometry(1,1,1,9);
   return null
  }
 }
 function layout(s,r){
  // Service levels beneath the lecture floor. Leave the top level of
  // the public route open to both doors.
  const base=ground(s,-6.279,-5.837)-1.57;
  const outside=[[8.588,9.172],[8.701,-8.987],[-8.614,-9.052],[-8.735,9.091]];
  s.mass(outside,base,B-base-.353,Math.max(1,Math.round((B-base)/3.762)),0xcfcabe,0xbcb8af,2);
  for(let i=0;i<3;i++){
   const h=B-.551-3.412*i;
   box(s,0,h,.081,17.52,.388,18.331,cream)
  }
  for(let x of [-1,1]){
   for(let v of [-7.673,-3.672,.276,4.212,8.481]){
    const y=ground(s,x*8.643,v)-.962;
    box(s,x*8.53,(y+3.351)*.5,v,.597,3.351-y,.451,wall)
   }
   box(s,8.325*x,.262,.135,.373,6.996,18.395,cream);
   r.wall(8.096*x,.132,.216,17.916,B,6.62,plum);
   for(let i=0;i<6;i++){
    const v=-7.061+i*2.978;
    r.box(7.976*x,.116,v,.108,6.637,2.911,curtain);
    r.wood(7.911*x,.136,v-1.463,.209,6.598,.141,wood);
    r.box(7.87*x,2.22,v,.189,1.143,2.843,canvasCol);
    r.wood(7.827*x,-2.294+i*.528,v,.164,.594,2.883,cedar)
   }
  }
  r.wall(0,front,16.838,.278,B,6.728,mid,'wood');
  box(s,0,.162,front-.127,17.234,6.941,.344,wall);
  box(s,0,3.61,.11,17.827,.376,18.827,wall);
  box(s,0,3.886,.098,17.478,.184,18.479,0xb0b0a8);
  for(let i of [-1,1]){
   box(s,8.758*i,4.067,.163,.17,.573,18.899,wall);
   box(s,0,4.067,.163+i*9.341,17.606,.573,.146,wall)
  }
  for(let x of [-7.441,-6.312])for(let z of [-6.127,-4.781]){
   box(s,x,4.337,z,.951,.678,1.028,cream);
   s.f.post(...s.v(x,4.742,z),.379,.131,steel)
  }
  r.floor(0,(front+first)*.5,16.727,first-front+.043,B,.444,tread,'carpet');
  r.floor(0,(last+back+.462)*.5,16.684,back-last+.521,0,.443,tread,'carpet');
  for(let x of [-1,1])entrance(r,x*5.973);
  for(let [x,w]of [[0,9.753],[-7.721,1.517],[7.721,1.517]]){
   r.wall(x,back,w,.264,0,3.606,wood,'wood');
   box(s,x,1.747,back+.072,w,3.498,.225,wall)
  }
  box(s,0,B*.5-.183,back,17.233,-B,.38,cream);
  box(s,0,3.096,back+.042,17.397,.818,.371,wall);
  r.buttonSign('LECTURE  THEATRE  9','FACULTY   OF   ARTS   AND   SOCIAL   SCIENCES',0,2.412,back+.249,6.162,.752);
  for(let j=-1;j<=1;j++){
   let x=3.108*j;
   r.box(x,1.288,back+.246,2.327,1.233,.103,steel);
   r.box(x,1.293,back+.308,2.276,1.174,.064,0xe7d8bd);
   for(let i=-1;i<=1;i++){
    const u=x+i*.711;
    r.box(u,1.291,back+.35,.614,.911,.024,0xf9f3df);
    r.box(u,1.554,back+.373,.583,.321,.028,[0x417276,0x865235,0x4d7086][(j-i+3)%3]);
    for(let k=0;k<6;k++)r.box(u,1.345-.073*k,back+.373,.471-(k%3)*.041,.021,.017,0x796d64)
   }
  }
 }
 const plum=0x493135;
 function entrance(r,x,ten=false){
  const z=ten?0:back,w=2.081,h=2.367;
  const door={x,y:0,z,w,open:0,parts:[]};r.doors.push(door);
  const g=new T.BoxGeometry(),oak=new T.MeshStandardMaterial({color:0x965638,roughness:.61,emissive:0x211209}),
   trim=new T.MeshStandardMaterial({color:0x877461,roughness:.26,metalness:.43}),
   glass=new T.MeshStandardMaterial({color:0x91c8bd,roughness:.184,opacity:.375,transparent:true,depthWrite:false});
  for(let dir of [-1,1]){
   const leaf=new T.Group();
   const item=(u,h,v,w,H,d,m=oak)=>{
    let o=new T.Mesh(g,m);o.position.set(u,h,v);o.scale.set(w,H,d);leaf.add(o)
   };
   r.box(x+dir*(w*.5+.039),h*.5,z,.098,h,.413,seam);
   const win=-dir*.207;
   item(0,.566,0,w*.5,1.132,.114);
   item(0,2.155,0,w*.5,.429,.114);
   item(.215*dir,1.538,0,.611,.814,.112);
   item(-.459*dir,1.538,0,.116,.814,.112);
   item(win,1.538,0,.319,.812,.044,glass);
   for(let side of [-1,1]){
    for(let d of [-1,1])item(win+d*.147,1.528,.047*side,.034,.817,.045,trim);
    item(-.319*dir,.941,.092*side,.052,.329,.059,trim);
    item(-.299*dir,.951,.128*side,.246,.037,.044,trim)
   }
   leaf.position.set(x+dir*w*.25,0,z);
   leaf.name=ten?'LT 10 · door':'LT 9 · door';r.root.add(leaf);door.parts.push([dir,leaf])
  }
  r.wall(x,z,w,.271,h,1.082,wood,'wood');
  r.box(x,h+.067,z,w+.23,.114,.397,cedar);
  if(ten){
   r.print.sign('LT 10',x,h+.457,z-.236,1.894,.528,PI,'#13324c','#fff6de','LECTURE  THEATRE');
   r.print.sign('EXIT',x,h+.193,z+.226,.682,.283,0,'#069577','#ecfffd');return
  }
  r.buttonSign('LT 9','LECTURE THEATRE',x,h+.421,z+.201,1.427,.386);
  r.print.sign('EXIT',x,h+.348,z-.189,.864,.272,PI,'#1e7151','#eaffdd')
 }
 function row(r,j){
  const v=first+(j+.5)*pitchZ,y=B+(j+1)*.264;
  const face=(x,n)=>{
   const wide=n*.591;
   r.hit(x,y-.055,v+.046,wide+.052,1.146,.574);
   r.shade(x,0,v,wide,.441,.67,.455);
   r.box(x,y+.289,v+.051,wide,.102,.098,arm);
   for(let i=0;i<n;i++){
    const a=x+(i-(n-1)/2)*.591,ang=-a*.0188,z=v+.071-.11*(Math.abs(a)/8)**2;
    const piece=(k,u,h,s,w,d,t,c,lean=0)=>{
     r.part(k,a+Math.cos(ang)*u+Math.sin(ang)*s,y+h,z+Math.cos(ang)*s-Math.sin(ang)*u,w,d,t,c,ang,lean)
    };
    piece('felt',0,.46,-.027,.493,.119,.444,j%3===0?0x96464c:0x7f353e,-.11);
    piece('stone',0,.378,-.019,.501,.072,.431,black,-.11);
    piece('felt',0,.762,.203,.513,.593,.117,j%3===0?0x6b3338:0x572932,.119);
    piece('stone',0,.774,.27,.531,.638,.078,0x2c2927,.119);
    piece('stone',0,1.067,.304,.456,.08,.082,0x34302d,.119);
    piece('stone',0,.218,.021,.089,.427,.128,0x5b514a);
    piece('stone',0,.039,.041,.213,.056,.286,0x484443);
    for(let f of i===0?[-1,1]:[1]){
     piece('stone',.296*f,.522,.068,.051,.276,.317,0x494746);
     piece('stone',.296*f,.674,.003,.067,.049,.412,0x242424);
     piece('corner',.296*f,.536,-.138,.042,.054,.042,alloy,PI/2)
    }
    const aisle=i===0||i===n-1;
    if(aisle){
     const sign=i===0?-1:1;
     r.action(a+sign*.324,y,z-.064,1.152,'入座 · '+String.fromCharCode(65+j)+' 排',()=>{
      const look=Math.atan2(-a,z+8.448);
      Venues.sit(r.v(a,y+1.267,z-.081),r.site.angle+look);
      Venues.seat.theatre=true;
      pitch=Math.atan2(B+3.719-y-1.267,Math.hypot(a,z+8.448))
     },.106,.31)
    }else if(r.rand()<(j===4||j===8?.74:j===3?.096:.312)){
     r.crowd.push([a,y+.013,z-.011,1,Math.floor(r.rand()*4)]);
     if((j+i)%3===1){
      piece('wood',.077,.716,-.266,.372,.027,.236,0xa0896b);
      piece('stone',.057,.744,-.264,.294,.024,.21,0xe9e3d8)
     }else if((j+i)%3===2){
      piece('stone',-.013,.701,-.243,.293,.023,.19,0x595654);
      piece('stone',-.013,.799,-.341,.298,.202,.015,0x5f6061,.209);
      piece('lamp',-.013,.801,-.331,.27,.179,.012,0xb0d4ea,.209)
     }
    }
   }
  };
  // Paired short risers in the aisles. The seat platforms stay level.
  for(let [x,w]of [[0,5.972],[-5.808,3.367],[5.808,3.367]]){
   r.floor(x,v,w,pitchZ+.006,y,.342,tread,'carpet')
  }
  face(0,10);face(-5.8,5);face(5.8,5);
  for(let dir of [-1,1]){
   const x=3.555*dir;
   const edge=v-pitchZ*.5;
   for(let i=0;i<2;i++){
    const h=y+(i-1)*.132;
    r.floor(x,edge+pitchZ*(i+.5)/2,1.164,pitchZ*.5+.01,h,.271,tread,'carpet');
    r.box(x,h+.006,edge+pitchZ*i/2+.017,1.153,.014,.029,0x574c40);
    r.box(x,h+.013,edge+pitchZ*i/2+.042,1.146,.011,.018,0xaf957a);
    r.lamp(x-.508*dir,h-.054,edge+pitchZ*i/2-.009,.097,.029,.011,0xffbf63)
   }
   r.floor(dir*7.872,v,.807,pitchZ+.006,y,.316,tread,'carpet');
   r.box(dir*7.658,y+.192,v,.319,.391,pitchZ,cedar);
   r.hit(dir*7.658,y,v,.321,.891,pitchZ)
  }
 }
 function dais(r){
  let stagez=-7.285;
  r.floor(-.151,stagez,9.258,2.491,B+.159,.197,wood,'wood');
  r.wood(-.141,B+.082,stagez+1.222,9.389,.137,.094,brass);
  for(let x=-7.993;x<8.029;x+=1){
   for(let j=0;j<6;j++)r.wood(x+.499,B+.555+j*1.074,-8.682,.991,1.067,.081,j%2===0?mid:0xac673a)
  }
  const Z=-8.48,Y=B+.159;
  for(let dir of [-1,1]){
   let x=dir*6.479;
   r.wood(x,B+1.197,Z,1.547,2.374,.139,cedar);
   r.wood(x-.324*dir,B+1.185,Z+.081,.733,2.291,.054,wood);
   r.wood(x+.406*dir,B+1.179,Z+.081,.721,2.291,.054,wood);
   r.wood(x,B+2.394,Z+.179,1.936,.154,.451,cedar);
   r.lamp(x,B+2.637,Z+.073,.804,.279,.043,0x70ef9a);
   r.print.sign('EXIT',x,B+2.637,Z+.098,.788,.242,0,'#207445','#ecffef');
   r.box(dir*7.167,B+4.61,Z+.277,.678,.941,.573,black);
   for(let j=0;j<12;j++)r.box(dir*7.167,B+4.212+.067*j,Z+.57,.563,.029,.035,0x383438);
   r.box(x,B+3.802,Z+.119,1.108,.494,.123,black);
   r.print.sign('10 · 11',x,B+3.801,Z+.185,1.046,.443,0,'#1f1412','#ef7154','LT  9')
  }
  // The long front desk has a separate AV rack and gooseneck microphone.
  r.wall(-.011,-6.324,5.871,.712,Y,.883,cedar,'wood');
  r.wood(-.011,Y+.915,-6.341,5.981,.112,.763,0xbf8552);
  for(let x of [-2.221,-1.194,-.161,.866,1.897])r.wood(x,Y+.477,-5.958,.962,.676,.058,wood);
  r.box(1.379,Y+1.024,-6.31,1.205,.106,.61,0x50473b);
  r.box(1.17,Y+1.277,-6.114,.664,.438,.077,black);
  r.lamp(1.17,Y+1.271,-6.157,.617,.385,.019,0xa4c6cd);
  r.box(.848,Y+1.112,-6.486,.394,.037,.18,steel);
  r.beam([1.869,Y+1.052,-6.179],[1.821,Y+1.441,-6.408],.024,black);
  r.beam([1.821,Y+1.441,-6.408],[1.785,Y+1.498,-6.495],.042,black);
  for(let i=0;i<3;i++){
   const x=-2.146+i*.946;
   r.part('felt',x,Y+.562,-7.314,.598,.128,.481,red);
   r.part('felt',x,Y+.87,-7.576,.597,.608,.11,red);
   for(let j of [-1,1])r.box(x+.234*j,Y+.244,-7.279,.047,.498,.384,arm)
  }
  r.hit(-1.137,Y,-7.337,2.751,1.187,.64);
  // Wheeled whiteboard, standing off the side wall.
  const p=axis(-7.259,-6.66,-5.084,-7.553);
  const board=(u,h,v,w,H,d,col)=>r.box(...p.q(u,B+h,v),w,H,d,col,-p.t);
  board(1.176,1.595,0,2.391,1.529,.101,alloy);
  board(1.176,1.596,.062,2.318,1.444,.035,paper);
  for(let u of [.083,2.255]){
   board(u,.652,0,.051,1.263,.046,alloy);board(u,.091,0,.086,.063,.639,alloy)
  }
  board(1.171,.883,.113,2.312,.019,.21,alloy);
  r.hit(...p.q(1.176,B),2.437,2.398,.581,false,p.t);
  board(.641,.911,.18,.177,.022,.029,blue);
  board(.876,.911,.18,.186,.022,.028,red)
 }
 function ceiling(r){
  // Repeating shallow curves, recessed spots and circular air returns.
  for(let j=0;j<9;j++){
   const z=-8.827+1.971*j,y=2.971-j*.0725;
   for(let i=0;i<16;i++){
    let x=-7.645+i*1.019;
    let a=.026*x,v=z+.0163*x*x;
    const rot=-a;
    const length=Math.min(2.047,back-v-.038);
    r.box(x,y+.112,v+length*.5-.037,1.126,.238,length,0xd6c4b1);
    r.box(x,y-.037,v,1.179,.238,.123,0x6b5045,rot);
    r.box(x,y+.022,v+.067,1.164,.031,.023,0x8a7264,rot);
    if(v+1.185>back)continue;
    if(i%4===0||i%4===2){
     r.part('disk',x,y-.033,v+.875,.183,.051,.183,arm);
     r.part('disk',x,y-.068,v+.875,.152,.022,.151,0xe4dbcc);
     r.lamp(x,y-.082,v+.875,.203,.018,.19,0xfff6e3)
    }else if(i%4===1&&j%2===0){
     for(let k=0;k<4;k++)r.part('recess',x,y-.027-.017*k,v+.868,.335-.069*k,.038,.335-.069*k,k%2?alloy:cream)
    }
   }
  }
  r.box(0,2.563,8.219,16.037,.364,1.366,0xc3b8a8);
  r.box(0,2.899,-8.632,16.873,.272,1.824,0xc1ac9a);
  r.box(.071,2.337,1.197,.133,1.079,.108,steel);
  r.box(.071,1.883,1.197,.744,.237,.58,0xcac7b8);
  r.lamp(-.119,1.878,.903,.168,.126,.044,0xd4e5fd);
  for(let i=0;i<6;i++)r.box(.231,1.802+.036*i,.901,.261,.011,.033,steel)
 }
 function slide(c,k){
  const W=1024,H=608;
  c.fillStyle='#f8f4ed';c.fillRect(0,0,W,H);
  c.fillStyle='#263661';c.fillRect(0,0,W,96);c.textAlign='left';
  c.fillStyle='#fff8f1';c.font='500 39px Segoe UI';
  c.fillText(['Walking across Kent Ridge','Learning in the shade','Lunch at The Deck'][k],49,62);
  c.fillStyle='#c17d48';c.fillRect(49,134,64,5);
  c.fillStyle='#213b47';c.font='bold 21px Segoe UI';c.fillText('CAMPUS     /     FIELD NOTES',48,173);
  const l=(p,col,n)=>{
   c.lineWidth=n;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';
   c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
  };
  const dot=(x,y,R,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,R,0,tau);c.fill()};
  if(k===0){
   const points=[[126,343],[337,243],[512,377],[647,296],[846,417]];
   l(points,'#c5d7ca',27);l(points,'#31625f',6);
   let names=['Central Library','AS6','AS1','LT 9','The Deck'];
   for(let j=0;j<5;j++){
    let [x,y]=points[j];dot(x,y,21,'#354c60');dot(x,y,11,j===4?'#f5a74f':'#f2f4ef');
    c.textAlign='center';c.font='bold 24px Segoe UI';c.fillStyle='#253d45';
    c.fillText(names[j],x,y+(j%2?-38:56))
   }
  }else if(k===1){
   l([[109,463],[917,463]],'#547055',11);
   for(let j=0;j<5;j++){
    let x=193+j*152;
    c.fillStyle='#cbbca4';c.fillRect(x,285,18,172);c.fillRect(x-15,445,49,13);
    c.fillStyle='#dcaa50';c.fillRect(x-44,273,147,13)
   }
   l([[112,271],[912,271]],'#415261',18);
   dot(814,196,41,'#e2b05a');
   for(let i=0;i<3;i++){
    let y=331+i*37;
    l([[125,y],[339,y-17],[532,y+6],[772,y],[893,y-17]],'#4d9c9f',6);
    l([[875,y-25],[893,y-17],[877,y-4]],'#4d9c9f',6)
   }
  }else{
   for(let j=0;j<3;j++){
    const x=201+308*j;
    c.save();c.translate(x,327);c.scale(1,.625);
    dot(0,9,126,'#d1c8b7');dot(0,0,119,'#bcbdaf');dot(0,0,116,'#fffdf5');dot(0,0,96,'#efd6a6');
    for(let i=0;i<41;i++){
     let a=i*2.399,d=82*Math.sqrt(i/41);
     dot(Math.cos(a)*d,Math.sin(a)*d,17,['#dc942d','#7a5536','#77945d','#c96141','#e1bc72'][(i+j+Math.floor(d*.063))%5])
    }
    c.restore();c.textAlign='center';c.fillStyle='#263641';c.font='bold 23px Segoe UI';
    c.fillText(['Choose a stall','Share a table','Return your tray'][j],x,473)
   }
  }
  l([[49,527],[975,527]],'#99a49f',1.4);
  c.fillStyle='#596876';c.font='22px Segoe UI';c.textAlign='left';c.fillText('KENT RIDGE     /     LT 9',49,575);
  c.textAlign='right';c.fillText('0'+(k+1)+'    /    03',974,575)
 }
 function show(r){
  const x=-.239,y=B+3.887,z=-8.449,w=6.224,h=3.696;
  r.box(x,y,z-.079,w+.083,h+.074,.124,black);
  r.box(x,y+2.016,z-.054,w+.417,.174,.323,steel);
  r.box(x,y-1.921,z-.023,w+.29,.083,.077,black);
  const c=canvas(1024,608);slide(c,0);
  const tex=texture(c),m=new T.MeshBasicMaterial({map:tex,toneMapped:false});
  const plane=r.slideFace=new T.Mesh(new T.PlaneGeometry(w,h),m);
  plane.name='LT 9 · projector';plane.position.set(x,y,z);
  r.root.add(plane);
  const controls=button($('talkKey').parentElement,'查看投影',()=>{
   if(!openPanel('lecture','LT 9　·　投影'))return;
   Journey.clearInput();
   const css=document.createElement('style');
   css.textContent='#panel:has(#lectureScreen){left:50%!important;right:auto!important;top:50%!important;bottom:auto!important;transform:translate(-50%,-50%)!important;width:min(95vw,905px,calc(166vh - 174px))!important;max-width:95vw;max-height:94vh!important;padding:12px!important} #lectureScreen{display:block;width:100%;height:auto;border-radius:6px;margin:4px 0 10px}.lectureControls{display:flex;align-items:center;gap:10px}.lectureControls button{flex:1;height:40px;background:#245158;color:white;border-radius:9px}.lectureControls b{color:#effffa;font:600 13px system-ui}';
   panel.append(css);
   const out=document.createElement('canvas');out.width=1024;out.height=608;
   out.id='lectureScreen';out.setAttribute('role','img');panel.append(out);
   const bar=document.createElement('div');bar.className='lectureControls';panel.append(bar);
   const num=document.createElement('b');
   const change=n=>{
    r.activeSlide=(r.activeSlide+n+3)%3;
    slide(c,r.activeSlide);tex.needsUpdate=true;
    out.setAttribute('aria-label',['肯特岗步行路线','有盖连廊的通风','在 The Deck 用餐'][r.activeSlide]);
    out.getContext('2d').drawImage(c.canvas,0,0);
    num.textContent=(r.activeSlide+1)+' / 3'
   };
   button(bar,'上一页',()=>change(-1),'');bar.append(num);button(bar,'下一页',()=>change(1),'');
   change(0)
  },'');
  controls.id='lectureZoom';controls.hidden=true;
  controls.style.cssText='position:absolute;right:var(--pad);top:max(115px,28%);height:40px;padding:0 14px;color:#f6faf3;background:#153636eb;border:1px solid #eaffff47;pointer-events:auto;font-size:13px;border-radius:14px;z-index:3';
  r.zoom=controls;
  const next=()=>{
   r.activeSlide=(r.activeSlide+1)%3;slide(c,r.activeSlide);tex.needsUpdate=true;
   notice('LT 9   /   '+['穿过肯特岗','有盖连廊','The Deck 午餐'][r.activeSlide]+'　·　'+(r.activeSlide+1)+' / 3')
  };
  for(let v of [-7.04,-5.653])r.action(1.373,B+.075,v,2.098,'投影 · 下一页',next,-.19,.55)
 }
 function make(s){
  s.x=-363.4865;s.z=338.1864;s.base=39.019;
  const r=new Theatre(s);
  layout(s,r);for(let j=0;j<12;j++)row(r,j);
  dais(r);ceiling(r);show(r);
  r.finish();return true
 }
 return {make,entrance,Theatre}
})();
