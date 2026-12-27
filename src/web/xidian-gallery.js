'use strict';
// A walkable interpretation of Xidian's two-storey technology exhibition.
// The subjects and visual language are documented. Proportions, individual
// exhibits and their arrangement are illustrative, not a measured floor plan.
const XidianGallery=(()=>{
 const wall=0x555962,edge=0x353e4c,black=0x191e25,blue=0x143bdd,crystal=0x548ef9,
  white=0xf7f8f6,floor=0xa4b0bb,tile=0x909aa9,al=0xbbbfc8,ink=0x163969,
  amber=0xc79f51,wine=0xb01331;
 function light(m){
  m.customProgramCacheKey=()=>'xidian-walk-through-1';
  m.onBeforeCompile=q=>{
   q.uniforms.dusk=night;
   q.vertexShader='varying vec3 roomAt;\n'+q.vertexShader.replace('#include <project_vertex>',`
    vec4 localPoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     localPoint=instanceMatrix*localPoint;
    #endif
    vec3 offset=(modelMatrix*localPoint).xyz-vec3(417.9686,-1.124,444.3804);
    roomAt=vec3(.461779*offset.x-.886995*offset.z,offset.y,.886995*offset.x+.461779*offset.z);
    #include <project_vertex>`);
   q.fragmentShader='varying vec3 roomAt;uniform float dusk;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 pos=roomAt,n=normalize(vNormal*mat3(viewMatrix));
    float y=pos.y>6.22?pos.y-6.266:pos.y-.106;
    float dist=min(min(21.75-pos.x,pos.x+22.61),min(pos.z+18.42,-pos.z-.36));
    float contact=1.-.31*(1.-smoothstep(.006,.29,y))*(1.-abs(n.y))-.29*(1.-smoothstep(.01,.61,dist))*abs(n.y);
    float edge=1.-smoothstep(.21,3.9,dist);
    float phase=mix(pos.x,pos.z,smoothstep(19.3,21.5,abs(pos.x)));
    float u=mod(phase+1.28,2.56)-1.28;
    float window=smoothstep(-6.,-.91,pos.z)*(1.-dusk);
    float wash=exp(-2.91*(u*u+pow(abs((y-2.365)*.691),2.)))*edge;
    float floorLamps=pow(.5+.5*cos(pos.x*1.546),2.)*pow(.5+.5*cos((pos.z+2.2)*1.747),2.);
    float back=1.-smoothstep(3.61,4.15,y);
    vec3 power=vec3(.54,.592,.65)+vec3(1.,.895,.676)*wash*1.848;
    power+=vec3(.18,.188,.23)*n.y+vec3(.166,.186,.24)*floorLamps+window*.296;
    power+=vec3(.17,.154,.119)*(.69+.19*n.x-.13*n.z)*back;
    vec3 c=diffuseColor.rgb;
    float stripe=step(c.r*5.,c.b)*smoothstep(.15,.35,c.b);
    outgoingLight=outgoingLight*.087+c*power*contact*mix(.88,1.,back)+c*stripe*1.85;
    #include <opaque_fragment>`)
  };
  return m
 }
 function atelier(s){
  const forms=new Forms(),tops=new Batch(),h=new Site(s.b,s.i,s.walls,tops,forms,s.angle);
  h.x=s.x;h.z=s.z;h.base=s.base;
  function finish(){
   for(let [rows,g] of [[forms.boxes,new T.BoxGeometry()],[forms.rounds,new T.CylinderGeometry(.966,1,1,13)]]){
    if(rows.length)tileRows(rows,g,light(new T.MeshLambertMaterial()),{max:398,span:159,cast:false,form:true})
   }
   tops.build(light(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),false,false)
  }
  return [h,finish]
 }
 function flight(h,Y){
  let b=Nantah.facade(h),x=-18.586,start=-11.67,run=.292,n=32,w=3.23;
  const band=(left,right,front,back)=>deckSlab(h,(left+right)/2,(front+back)/2,right-left,front-back,Y,.353,tile);
  band(-22.737,-20.234,-.731,-18.421);
  band(-16.941,21.832,-.731,-18.421);
  band(-20.234,-16.941,-.713,-2.256);
  band(-20.234,-16.941,start-run/2,-18.43);
  const bottom=.106;
  recordStairs(h,x,start,w,Y,n,run,1.733,bottom);
  for(let j=0;j<n;j++){
   let v=start+j*run,y=lerp(Y,bottom,j/n);
   h.box(x,(y+bottom-.217)/2,v,w,y-bottom+.217,run+.004,tile);
   b(x,y-.048,v+.17,w,.087,.039,edge);
   b(x,y+.004,v+.127,w-.05,.015,.032,white);
   for(let i of [-1,1]){
    if(j%2===0)h.f.post(...h.v(x+i*1.526,y+.498,v),.032,1.019,black);
    if(j%4===0)b(x+i*1.46,y+.011,v-.032,.126,.023,.146,0xffe7ae)
   }
  }
  for(let d of [-1,1]){
   let u=x+1.526*d,v=start+n*run;
   for(let o of [.51,1.04]){
    brace(h,[u,Y+o,start-.065],[u,bottom+o,v],.042,edge,6);
    b(u,Y+o,-7.006,.072,.084,9.397,edge)
   }
   h.box(u,Y+.483,-7.005,.09,.942,9.374,0x65818b);
   for(let i=0;i<9;i++)h.post(u,Y+.531,start+i*1.173,.038,1.047,black)
  }
  h.box(x,Y+.506,-2.312,w,.942,.108,0x65818b);
  b(x,Y+1.01,-2.312,w+.044,.087,.103,black);
  for(let i=0;i<=6;i++)h.post(x-1.579+i*.528,Y+.531,-2.312,.041,1.05,black)
 }
 function shell(h,Y){
  let b=Nantah.facade(h);
  deckSlab(h,-.481,-9.002,44.696,18.738,.106,.427,tile);
  flight(h,Y);
  for(let l of [.106,Y]){
   h.box(-.48,l+2.23,-18.291,44.498,4.521,.261,wall);
   for(let x of [-22.645,21.599])h.box(x,l+2.298,-9.458,.256,4.614,17.737,wall);
   h.box(2.584,l+4.524,-9.576,38.031,.376,17.89,0x252c36);
   if(l>1)h.box(-19.623,l+4.525,-9.668,6.209,.376,17.691,0x252c36);
   if(l<1){
    b(-4.169,l+4.467,-.834,37.967,.428,1.283,edge);
    b(18.267,l+4.377,-1.393,7.372,.538,1.427,edge)
   }
   for(let j=0;j<9;j++){
    let z=-1.747-j*1.922;
    b(2.53,l+4.253,z,37.94,.117,.118,0x151d2a);
    if(l>1)b(-19.536,l+4.259,z,6.16,.123,.123,0x151d2a)
   }
   for(let p=-4;p<=5;p++){
    let x=p*4.042;
    b(x,l+4.239,-9.963,.097,.144,16.176,black);
    for(let z of [-2.21,-5.8,-9.39,-12.98,-16.57]){
     h.f.post(...h.v(x,l+4.103,z),.107,.26,black);
     h.f.post(...h.v(x,l+3.956,z),.092,.046,0xffedd4)
    }
   }
   for(let j=0;j<2;j++){
    let z=-17.843+j*15.448;
    b(2.261,l+4.006,z,37.262,.107,.114,al);
    b(2.261,l+3.948,z,37.179,.046,.13,white)
   }
   for(let x of [-10.4,2.31,15.516]){
    h.box(x,l+2.126,-11.315,.54,4.352,.54,wall);
    b(x,l+1.244,-11.316,.564,.085,.566,blue);
    b(x,l+.153,-11.321,.592,.307,.615,edge)
   }
   for(let i=-8;i<9;i++){
    h.f.post(...h.v(i*2.56,l+4.057,-17.314),.094,.302,black);
    b(i*2.56,l+3.94,-17.435,.156,.132,.127,white)
   }
   h.box(-19.416,l+2.175,-13.505,6.487,4.524,.233,wall);
   h.box(-16.263,l+2.185,-15.812,.221,4.516,4.865,wall);
   lineDiagram(h,-19.316,-13.368,l+1.532,6.218);
   for(let z of [-3.51,-13.61,-16.48])b(.27,l+.031,z,43.846,.014,.033,0x667583);
   for(let x of [-12.19,-7.34,-2.471,2.401,7.314,12.163,17.032])b(x,l+.031,-9.798,.029,.012,16.081,0x6b7582)
  }
 }
 // One atlas for all seven gallery titles. The fine diagrams are original
 // illustrations of each technology, not scans of real exhibition panels.
 const themes=[
  ['西安电子科技大学博物馆','XIDIAN UNIVERSITY MUSEUM','电子科技的记忆','一层　通信 · 雷达　　　　二层　计算机 · 元器件 · 电子测量 · 未来'],
  ['通信','COMMUNICATIONS','从电报码到声音','电键按下的长短和停顿，给文字编上了节奏。'],
  ['雷达','RADAR','看见回声','电磁波从远处返回，留下目标的回声。'],
  ['计算机','COMPUTING','从字符到像素','老式显像管上的一串串字符，逐渐变成了今天的彩色画面。'],
  ['电子元器件','ELECTRONIC COMPONENTS','玻璃里的微光','电子管与晶体管见证了电子设备的小型化。'],
  ['电子测量仪器','MEASUREMENT','留住一个瞬间','示波器把电压的变化画成一条可见的曲线。'],
  ['未来','NEW HORIZONS','光的旅程','穿行于光纤中的光脉冲，把远方的问候送到眼前。']
 ];
 function atlas(h,Y){
  const c=canvas(2048,2048),batch=new Batch(),x=[12.42,.05,-11.62,-11.318,-2.38,6.57,15.63],w=[10.77,9.274,8.379,7.49,7.49,7.49,7.49];
  for(let i=0;i<7;i++){
   const [name,en,t,words]=themes[i],u=x[i],l=i<3?.106:Y;
   c.save();c.translate(0,i*288);
   const grad=c.createLinearGradient(0,0,2048,96);
   grad.addColorStop(0,'#0c2250');grad.addColorStop(.54,'#174697');grad.addColorStop(1,'#08307a');
   c.fillStyle=grad;c.fillRect(0,0,2048,288);
   c.lineWidth=1.4;
   for(let k=0;k<19;k++){
    c.strokeStyle='rgba(117,211,255,'+(.27+k*.022)+')';c.beginPath();
    for(let j=0;j<=120;j++){
     let r=j/120;
     c.lineTo(1392+j*5.55,153+(31+k*5.1)*Math.sin(r*6.21+k*.151+i)*Math.cos(r*(i+2)*.73))
    }
    c.stroke()
   }
   c.textAlign='left';c.textBaseline='middle';c.fillStyle='#bbdcf4';c.font='600 36px Arial,sans-serif';
   c.fillText('0'+(i+1),42,65);
   c.fillStyle='#ffdc86';c.fillRect(44,114,51,6);c.fillRect(44,128,28,4);
   c.font='700 76px "Microsoft YaHei UI",sans-serif';c.fillStyle='#f1f4f5';c.fillText(name,139,96,670);
   c.font='500 29px Arial,sans-serif';c.fillStyle='#98d4f7';c.fillText(en,144,196,654);
   c.fillStyle='#c9dcf6';c.fillRect(862,61,2,169);
   c.font='600 41px "Microsoft YaHei UI",sans-serif';c.fillStyle='#fdedc4';c.fillText(t,931,99,502);
   c.font='400 31px "Microsoft YaHei UI",sans-serif';c.fillStyle='#fff';c.fillText(words,931,186,993);
   c.restore();
   let width=w[i],z=-18.003,H=width*.14,y=l+2.883;
   h.box(u,y,z-.064,width+.063,H+.066,.11,edge);
   let A=h.v(u-width*.5,y-H*.5,z),B=h.v(u+width*.5,y-H*.5,z),C=h.v(u+width*.5,y+H*.5,z),D=h.v(u-width*.5,y+H*.5,z);
   const a=1-(i*288+286)/2048,b=1-(i*288+2)/2048;
   batch.tri(A,B,C,white,[0,a,1,a,1,b],h.i);
   batch.tri(A,C,D,white,[0,a,1,b,0,b],h.i)
  }
  batch.build(new T.MeshBasicMaterial({map:texture(c),side:T.DoubleSide}),false,false)
 }
 function lineDiagram(h,x,z,y,w,flip=false){
  for(let k=0;k<2;k++){
   let last=null;
   for(let [u,f]of [[0,0],[.18,0],[.29,1],[.44,1],[.65,-.507],[.86,-.507],[.939,0],[1,0]]){
    let p=[x+(flip?-1:1)*(u-.5)*w,y+(k?-.77:.54*f),z];
    if(last)brace(h,p,last,k?.034:.04,blue,5);
    last=p
   }
  }
 }
 function cabinet(h,x,y,z,w,d,glaze,hood=true){
  const b=Nantah.facade(h);
  h.box(x,y+.343,z,w,.701,d,white);
  b(x,y+.077,z,w+.035,.111,d+.04,black);
  b(x,y+.408,z,w+.026,.027,d+.045,blue);
  b(x,y+.716,z,w+.119,.102,d+.086,0xe1e9eb);
  b(x,y+.779,z,w-.159,.035,d-.133,0xced8e1);
  if(hood){
   let a=(w-.081)/2,c=(d-.1)/2;
   for(let i of [-1,1])for(let j of [-1,1]){
    b(x+a*i,y+1.32,z+c*j,.025,1.098,.025,0xa0bcca);
    b(x+a*i,y+1.871,z,.026,.021,c*2+.03,0xb5cbd2);
    b(x,y+1.871,z+c*j,a*2+.03,.021,.026,0xb5cbd2)
   }
   let p=(i,j,r)=>h.v(x+i*a,y+.794+r*1.069,z+j*c);
   for(let side of [-1,1]){
    glaze.quad(p(side,-1,0),p(side,1,0),p(side,1,1),p(side,-1,1),white);
    glaze.quad(p(-1,side,0),p(1,side,0),p(1,side,1),p(-1,side,1),white)
   }
   glaze.quad(p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1),white)
  }
 }
 function rail(h,x,y,z,w,d){
  let b=Nantah.facade(h);
  for(let i of [-1,1]){
   b(x+i*w/2,y+.846,z,.027,.067,d,wine);
   b(x,y+.846,z+i*d/2,w,.067,.026,wine);
   for(let t of [-1,0,1]){
    let u=x+t*w/2,v=z+i*d/2;
    h.f.post(...h.v(u,y+.048,v),.16,.072,black);
    h.f.post(...h.v(u,y+.462,v),.035,.889,black);
    h.f.post(...h.v(u,y+.874,v),.062,.194,edge)
   }
  }
  // Stop visitors walking through ribbon between the stanchions.
  addShape([[-1,1],[1,1],[1,-1],[-1,-1]].map(([u,v])=>h.pt(x+u*w*.5,z+v*d*.5)),h.base+y,h.base+y+.94)
 }
 function equipment(h,x,y,z,type,ix){
  let b=Nantah.facade(h),pin=(x1,y1,z1,r,d,c)=>h.f.post(...h.v(x+x1,y+y1,z+z1),r,d,c);
  if(type===1&&ix===0){
   // Brass telegraph key with a horizontal arm, return spring and a black knob.
   b(x,y+.088,z,.938,.131,.536,0x71442d);
   b(x,y+.189,z,.849,.072,.409,0xb79255);
   for(let i of [-1,1]){
    pin(.124,.317,i*.104,.038,.239,amber);
    pin(-.283,.29,i*.13,.045,.151,black)
   }
   b(x,y+.413,z,.749,.044,.094,0xb78641);
   pin(-.319,.451,0,.098,.072,black);
   return
  }
  if(type===6){
   // Fibre bundles on the upper shelf, opposite the optical table.
   b(x,y+.097,z,.911,.158,.671,edge);
   b(x,y+.199,z,.706,.069,.507,0xabadb6);
   for(let i=0;i<4;i++){
    let k=null;
    for(let j=0;j<=14;j++){
     let p=[x+(.148+i*.057)*Math.cos(PI*j/14),y+.226+(.143+i*.081)*Math.sin(PI*j/14),z+.037*(i-1.5)];
     if(k)brace(h,p,k,.016,[amber,crystal,blue,wine][(i+ix+1)%4],4);k=p
    }
   }
   return
  }
  if(type===2&&ix===1){
   b(x,y+.228,z,.918,.416,.534,0x6e735d);
   for(let i=0;i<11;i++)b(x-.426+i*.085,y+.489,z,.026,.123,.491,0x86886a);
   for(let j=0;j<8;j++){
    let a=j*PI/4;
    let p=t=>[x+.146*Math.cos(t),y+.213+.146*Math.sin(t),z+.284];
    brace(h,p(a),p(a+PI/4),.024,al,5)
   }
   b(x,y+.203,z+.273,.219,.202,.037,0x303e39);
   return
  }
  if(type===3){
   const beige=ix%2?0xd1c7ad:0x9e9da1;
   b(x,y+.126,z,.799,.209,.492,beige);
   b(x,y+.504,z,.61,.52,.51,beige);
   b(x,y+.54,z+.255,.529,.394,.053,black);
   b(x,y+.546,z+.292,.477,.34,.028,0x143835);
   for(let i=0;i<7;i++){
    b(x-.148,y+.629-i*.031,z+.308,.082,.009,.013,0x5cc788);
    b(x+.014,y+.629-i*.031,z+.308,.037+.162*sinNoise(i,ix),.009,.012,0x8ae8a1)
   }
   b(x,y+.052,z+.367,.739,.086,.196,beige);
   for(let j=0;j<3;j++)b(x,y+.101,z+.339+.051*j,.657,.024,.026,0x92938f);
   return
  }
  if(type===4){
   for(let i=-1;i<=1;i++){
    let l=.366+.188*Math.cos(i*3+ix*4);
    pin(i*.306,.103,0,.121,.158,black);
    pin(i*.306,.139+l*.5,0,.106,l,0x886e52);
    pin(i*.306,.171+l,0,.086,.066,al);
    for(let j of [-1,1])pin(i*.306,.14+l*(j+2)/3,0,.113,.032,amber);
    for(let j=-1;j<=1;j++)pin(i*.306+j*.04,l+.249,0,.011,.093,al)
   }
   return
  }
  let side=type===5?0x4f7e84:ix%2?0x6e725f:0x37444d;
  b(x,y+.291,z,.875,.565,.532,side);
  b(x,y+.289,z+.272,.798,.48,.033,ix%2?0x71797c:0xcbc6b0);
  b(x-.135,y+.352,z+.308,.446,.293,.047,black);
  b(x-.135,y+.342,z+.337,.377,.227,.016,type===5?0x13584a:0x877252);
  if(type===5){
   let a=null;
   for(let j=0;j<=26;j++){
    let p=[x-.312+j*.0135,y+.335+.077*Math.sin(j*.592),z+.352];
    if(a)brace(h,p,a,.008,0x65f8b3,4);a=p
   }
  }
  for(let j=0;j<3;j++)for(let k=0;k<2;k++){
   let u=x+.143+k*.153,v=y+.144+j*.126;
   brace(h,[u,v,z+.289],[u,v,z+.364],.044,black,7)
  }
  for(let j=0;j<5;j++)b(x-.303+j*.073,y+.119,z+.326,.043,.039,.057,j===0?wine:black);
  for(let j=0;j<7;j++)b(x-.292+j*.082,y+.578,z,.022,.017,.319,black)
 }
 function sinNoise(i,j){return .5+.5*Math.cos(1.3+i*9.791+j*4.393)}
 function optics(h,x,y,z){
  let b=Nantah.facade(h);
  b(x,y+.116,z,4.457,.237,1.623,0x4a515c);
  for(let i=-9;i<=9;i++)for(let j=-3;j<=3;j++)h.f.post(...h.v(x+.216*i,y+.243,z+j*.21),.021,.024,0x222631);
  let p=[];
  for(let [u,v] of [[-1.863,-.46],[-.282,-.46],[-.282,.522],[.938,.522],[.938,-.519],[1.914,-.519]]){
   let a=[x+u,y+.727,z+v];
   h.f.post(...h.v(x+u,y+.531,z+v),.044,.602,black);
   h.f.post(...h.v(x+u,y+.294,z+v),.116,.118,black);
   b(x+u,y+.728,z+v,.169,.23,.184,al);
   if(p.length)brace(h,p.at(-1),a,.021,crystal,5);
   p.push(a)
  }
 }
 function dish(h,x,y,z){
  let b=Nantah.facade(h);
  h.f.post(...h.v(x,y+.133,z),.511,.214,edge);
  h.f.post(...h.v(x,y+.524,z),.087,.786,al);
  for(let i=0;i<24;i++){
   let p=(t,r)=>[x+.971*r*Math.cos(t*tau/24),y+.824+.363*r*r+.324*r*Math.sin(t*tau/24),z+.691*r*Math.sin(t*tau/24)];
   let t=p(i,1);
   if(i%2===0)brace(h,p(0,0),t,.022,white,4);
   brace(h,t,p(i+1,1),.021,al,5);
   if(i%4===0)brace(h,t,[x,y+1.61,z-.344],.019,black,5);
   for(let k=0;k<4;k++)h.tops.quad(h.v(...p(i,k/4)),h.v(...p(i+1,k/4)),h.v(...p(i+1,(k+1)/4)),h.v(...p(i,(k+1)/4)),i%2?0x718894:0x94a6b2)
  }
  b(x,y+1.609,z-.345,.212,.154,.183,white)
 }
 function inside(s,Y){
  const [h,finish]=atelier(s),b=Nantah.facade(h),glaze=new Batch(),l=.106;
  shell(h,Y);atlas(h,Y);
  for(let level of [l,Y]){
   lineDiagram(h,1.448,-18.098,1.686+level,39.492);
   b(-.216,level+.182,-18.105,43.245,.347,.153,edge);
   for(let v of [-15.095,-8.181,-1.85]){
    h.box(21.146,level+1.973,v,.196,3.954,2.948,ink);
    b(21.051,level+1.926,v,.134,1.676,2.236,0xe0e0db);
    for(let j=0;j<6;j++)b(20.974,level+2.45-.201*j,v,.067,.073,1.817*sinNoise(j,v)+.159,0x8699a6)
   }
   for(let x of [7.2,-4.85]){
    h.box(x,level+1.974,-5.894,.182,3.962,3.616,wall);
    b(x,level+2.672,-5.892,.22,.145,3.646,blue);
    for(let j of [-1,1]){
     b(x+.111*j,level+1.786,-5.887,.024,1.123,2.976,white);
     for(let k=0;k<5;k++)b(x+.142*j,level+2.122-k*.172,-5.915,.036,.046,1.6+.855*sinNoise(j,k),ink)
    }
   }
  }
  // In the foyer, a small scattering of nodes floats above the stepped plinth.
  cabinet(h,12.55,l,-10.714,5.293,1.93,glaze,false);
  for(let i=0;i<3;i++){
   let prev;
   for(let j=0;j<=42;j++){
    let t=j*tau/42,dx=1.884*Math.cos(t),dy=.82*Math.sin(t),a=i*PI/3;
    let p=[12.55+dx,1.937+dy*Math.cos(a)+dx*.292*Math.sin(a),-10.714+dy*Math.sin(a)];
    if(prev)brace(h,prev,p,.032,[crystal,al,amber][i],5);
    if((j+i*3)%17===0)h.f.post(...h.v(...p),.115,.164,white);
    prev=p
   }
  }
  for(let i=0;i<12;i++)for(let j=0;j<7;j++){
   let p=(u,v)=>h.v(12.55+.383*Math.cos(u*tau/12)*Math.sin(v*PI/7),1.952+.383*Math.cos(v*PI/7),-10.714+.383*Math.sin(u*tau/12)*Math.sin(v*PI/7));
   h.tops.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),j<=2?0x3887e8:0x2353bc)
  }
  rail(h,12.55,l,-10.714,6.271,2.996);
  // The room sequence doubles as a loop with a clear, unobstructed return aisle.
  for(let [x,t]of [[.31,1],[-11.367,2],[-10.98,3],[-1.852,4],[6.672,5],[15.555,6]]){
   let y=t<3?l:Y;
   cabinet(h,x,y,-15.939,5.281,1.12,glaze);
   for(let j=-1;j<=1;j++)equipment(h,x+j*1.624,y+.788,-15.942,t,j+1);
   let z=-8.513;
   cabinet(h,x,y,z,4.777,1.777,glaze,t!==2&&t!==6);
   if(t===2)dish(h,x,y+.788,z);
   else if(t===6)optics(h,x,y+.788,z);
   else for(let j=-1;j<=1;j++)equipment(h,x+j*1.474,y+.803,z,t,j+1);
   rail(h,x,y,z,5.599,2.711)
  }
  // Brief labels at the change of level and a clear line back to the door.
  h.sign('2F　计算机 · 元器件 · 电子测量 · 未来',-18.739,3.72,-13.342,5.466,.368,'#f0f2f2');
  h.sign('1F　通信 · 雷达 · 出口',-18.681,Y+2.391,-13.325,4.872,.364,'#fff9dd');
  b(12.413,3.477,-2.203,2.331,.411,.168,ink);
  h.sign('出 口　EXIT',12.42,3.47,-2.311,1.686,.404,'#f3f2ec',PI);
  glaze.build(new T.MeshBasicMaterial({side:T.DoubleSide,color:0xc4eafa,transparent:true,opacity:.086,depthWrite:false}),false,false);
  finish()
 }
 return {inside}
})();
