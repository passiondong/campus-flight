'use strict';
// Wan Boo Sow Chinese Library, the north wing of the Central Library.
// Coordinates share the south wing's column axes. Level order follows
// CLMap and the library maps. Floor elevations and stair runs are estimates.
const KentNorth=(()=>{
 const white=0xeae7de,bone=0xdbdacd,pale=0xc8c6bc,iron=0x424b4c,navy=0x1c3546,bronze=0x9c5b2d,
  amber=0xce8b22,mahogany=0x833c32,umber=0x6c3e30,silver=0x979b97,deep=0x214d43,oak=0xc7925c;
 const {plate,line,rail,glazing,steps,laptop}=EducationCentre;
 const {sticker,desk,tub,range,joint,array,pod,phoneBooth,read,openBook}=KentReading;
 const A=PI/2,rect=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
 const west=-10.764,court=-12.782,x0=-4.673,entry=-58.29,lp=29.519,lz=-32.398;
 const outline=[
  [-23.261,court],[25.802,court],[25.802,-8.448],[31.768,-8.448],[31.768,-5.735],[41.285,-5.735],[41.285,-20.023],
  [34.642,-20.023],[34.642,-29.644],[42.594,-29.644],[42.879,-74.228],[35.129,-74.229],[35.129,-81.766],
  [7.742,-81.766],[7.742,-77.762],[1.83,-77.762],[1.83,-74.024],[west,-74.024],[west,-58.389],[-19.574,-58.389],
  [-19.574,-41.468],[-29.162,-41.468],[-29.34,-17.261],[-23.261,-17.261]
 ];
 const lpVoid=rect(lp-1.599,lz-.04,lp+1.606,lz+3.234);
 const s7Void=rect(18.148,-39.779,24.861,-31.213);
 const innerVoid=rect(-3.924,-48.175,3.385,-39.973);
 function plateAt(s,ps,voids,y){
  plate(s,ps,voids,y,.326,0xb7ac9c,0xd2d1c8,white)
 }
 function shape(s,r,g){
  const {L,B,C,D4,E,F,R}=g;
  // Step back over the loading road and stop the lower solid at the
  // fourth-floor slab. The two wings meet over the full width here.
  s.mass(outline,-4.536,D4+4.341,3,0xcaccbd,0xcfc3ae,2);
  plateAt(s,outline,[],D4);
  plateAt(s,outline,[lpVoid,s7Void],E);
  plateAt(s,outline,[lpVoid,s7Void,innerVoid],F);
  plateAt(s,outline,[],R);
  for(let i=1;i<outline.length;i++){
   const a=outline[i],b=outline[(i+1)%outline.length];
   let dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz);
   if(w<1.227)continue;
   let x=.5*(a[0]+b[0]),z=.5*(a[1]+b[1]),t=-Math.atan2(dz,dx);
   for(let y of [B,C,D4,E,F,R]){
    r.box(x,y-.284,z,w+.201,.521,.836,white,t);
    r.box(x,y-.587,z,w+.18,.084,.796,0x9c978f,t);
    if(y<R&&!(y===F&&(i===16||i===17)))r.box(x,y+.422,z,w+.09,.946,.267,bone,t)
   }
   for(let [j,y]of [D4,E,F].entries()){
    if((i===16||i===17)&&j===2)continue;
    const high=[E,F,R][j];
    g.joinery(r,[a,b],y+.839,high-.436,1.972);
    // A low sill under each run prevents movement through opaque panels.
    r.hit(x,y,z,w,.904,.174,false,-t)
   }
   let n=Math.max(1,Math.ceil(w/8.15));
   for(let j=0;j<n;j++){
    const u=a[0]+dx*j/n,v=a[1]+dz*j/n;
    r.box(u,(L+R)/2,v,.621,R-L,.684,white,t)
   }
   r.box(x,R+.332,z,w+.146,.718,.223,0xbfc2ba,t)
  }
  for(let k=0;k<7;k++){
   const x=6.317+k*5.002;
   solarRoof(s,x,-54.199,R+.403,4.313,k===0?33.762:43.385,3,k===0?23:29)
  }
  for(let j of [-1,1])for(let k=0;k<2;k++)solarRoof(s,-11.483+j*3.666,-36.328-k*12.396,R+.423,5.827,10.312,4,7);
  solarRoof(s,-1.734,-55.885,R+.419,4.763,32.274,3,22);
  for(let j=0;j<4;j++)solarRoof(s,14.738+j*4.759,-20.829,R+.446,3.989,14.113,3,9);
  for(let x of [-6.611,-3.838,-1.214])for(let z of [-69.21,-72.598]){
   s.box(x,R+.597,z,2.381,1.152,2.492,0xa7adb1);
   s.post(x,R+1.228,z,.952,.124,iron);
   for(let k=0;k<4;k++)s.f.box(...s.v(x,R+1.325,z),1.919,.079,.093,0x76808a,k*PI/4)
  }
  // The upper quiet room does not connect through the IT Care office.
  // Visitors use Level 5 and its dedicated stair or LP3 instead.
  r.wall(-.774,court,44.901,.29,F,R-F,0x9e7451,'wood');
  r.wall(-.786,court,46.411,.24,L,D4-L,0xd6d1c6);
  for(let y of [D4,E]){
   for(let [x,w]of [[-17.994,10.201],[21.263,2.112]])r.wall(x,court,w,.32,y,4.043,0xab7c54,'wood');
   r.box(3.621,y+3.274,court,33.338,.932,.433,white)
  }
 }
 function connections(r,g){
  const {D4,E,F,R}=g;
  const floors=[D4,E,F];
  new GalleryLift(r,lp,lz,PI,'LP3',['L4','L5','L6'],floors,[3.457,3.463,3.415],
   [-1.677,-1.584,-1.847],[['四层 · Tech Central','讨论区和数字学习空间'],['五层 · 阅览区','新马馆藏与东南亚中文文献'],['六层 · 中文图书馆','安静学习区与中文书架']]);
  for(let j=0;j<3;j++){
   const low=floors[j],high=floors[j+1]||R;
   for(let k of [-1,1])r.wall(lp+k*1.845,lz+1.614,.241,3.512,low,high-low,0xa58065);
   r.wall(lp,lz+3.376,3.737,.184,low,high-low,0x95826b);
   r.box(lp,low+3.686,lz,3.961,.938,.316,0xd8d0b9);
   sticker(r,'LP 3','04  /  05  /  06',lp-2.33,low+1.716,lz-.217,.708,.541,PI);
   r.box(lp-2.368,low+1.929,lz,.846,3.78,.333,white)
  }
  for(let j=0;j<2;j++){
   const y=floors[j],h=floors[j+1],m=(y+h)/2;
   // Flight 7 connects the north-east corner on the last three floors.
   steps(r,22.976,-39.809,22.976,-33.602,y,m,3.287,13,true,0xbfa590);
   steps(r,19.916,-33.602,19.916,-39.809,m,h,3.097,13,true,0xbfa590);
   r.floor(21.511,-32.404,6.749,2.416,m,.218,0xb9ad9b,'slab');
   rail(r,[[18.205,-33.731],[18.205,-31.331],[24.803,-31.331],[24.803,-33.731]],m);
   rail(r,[[18.205,-39.832],[18.205,-31.331],[24.803,-31.331],[24.803,-39.832]],h);
   r.box(24.721,y+1.331,-39.822,.471,2.694,.417,0xe1d3ba);
   sticker(r,'S 7','LEVEL '+(j+4),24.751,y+1.963,-40.079,.71,.477,PI)
  }
  for(let i of [18.174,24.811])r.round(i,(D4+R)/2,-39.806,.117,R-D4,iron);
  rail(r,[[21.537,-39.812],[24.837,-39.812]],F);
  // Dedicated stair inside the Chinese Library. Two full flights and a
  // landing turn back toward the check-out lobby at the head of the stair.
  let m=(E+F)/2;
  steps(r,-2.131,-39.963,-2.131,-45.948,E,m,3.487,13,true,0xc8ab84);
  steps(r,1.592,-45.948,1.592,-39.961,m,F,3.471,13,true,0xc8ab84);
  r.floor(-.276,-47.063,7.344,2.318,m,.254,0xb39576,'slab');
  rail(r,[[-3.895,-45.844],[-3.895,-48.148],[3.33,-48.148],[3.33,-45.844]],m);
  rail(r,[[-.271,-40.004],[-3.867,-40.004],[-3.867,-48.104],[3.326,-48.104],[3.326,-40.004]],F);
  for(let k of [-1,1]){
   const x=k<0?-3.851:3.377;
   r.round(x,(E+R)/2,-39.824,.114,R-E,0x524d41);
   r.box(x,E+2.669,-39.811,.796,.599,.17,0x693e26);
   r.print.sign('06 ↑',x,E+2.667,-39.714,.686,.509,0,'#603e29','#f5f0d8','中文图书馆');
   r.box(x,F+2.669,-39.811,.796,.609,.17,0x663723);
   r.print.sign('05 ↓',x,F+2.667,-39.714,.686,.511,0,'#603e29','#f5f0d8','东南亚馆藏')
  }
  r.wall(-.262,-48.561,7.797,.297,E,R-E,0xd0b28b,'wood');
  // A little original ink landscape inspired by the display along the
  // staircase. No photograph, scanned calligraphy or artwork is embedded.
  r.graphic('waterInk',754,363,(c,w,h)=>{
   c.fillStyle='#eee6d3';c.fillRect(-2,-2,w+4,h+4);
   for(let j=0;j<12;j++){
    c.fillStyle=j<7?'#677c7717':'#48545523';c.beginPath();c.moveTo(0,h);
    for(let i=0;i<=100;i++){
     let t=i*.01;
     c.lineTo(w*t,89+j*12+64*Math.cos(t*5.74+j*.378)+13*Math.sin(t*22+j)+2*Math.cos(i*4.11))
    }
    c.lineTo(w,h);c.fill()
   }
   c.strokeStyle='#344441';c.lineWidth=5;c.beginPath();c.moveTo(92,258);c.lineTo(722,258);c.stroke();
   for(let j=0;j<5;j++){
    c.beginPath();c.arc(169+j*118,305,55,PI,tau);c.stroke()
   }
   c.fillStyle='#9d4333';c.fillRect(63,51,24,23)
  },-.32,m+1.578,-48.392,3.248,1.576);
  r.box(-.321,m+1.574,-48.404,3.411,1.701,.016,umber);
  r.lit(-.28,F+1.049,-47.51,2.657,.144,0xffebbd)
 }
 function door(r,x,z,y,opens,sign=false){
  const w=2.566,t=2.99;
  const across={x,z,w,y,across:true,side:-1,parts:[],open:0};
  if(opens)r.doors.push(across);
  const material=new T.MeshStandardMaterial({color:0x925026,metalness:.34,roughness:.627,emissive:0x281005});
  const handle=new T.MeshStandardMaterial({color:0xb9b7ab,metalness:.52,roughness:.227});
  const pane=new T.MeshStandardMaterial({color:0xe1dac4,roughness:.127,transparent:true,opacity:.141,depthWrite:false});
  const brass=new T.MeshStandardMaterial({color:0xc69550,roughness:.32,metalness:.198,emissive:0x371e0a});
  for(let k of [-1,1]){
   const side=-k;
   const leaf=new T.Group();leaf.name='中文图书馆 · 圆饰对开门';
   leaf.position.set(x,y,z+side*w*.25);r.root.add(leaf);
   if(opens)across.parts.push([k,leaf]);
   function put(geometry,mat,X,Y,Z){
    const o=new T.Mesh(geometry,mat);leaf.add(o);o.position.set(X,Y,Z);return o
   }
   put(new T.BoxGeometry(.036,t-.042,w*.5-.053),pane,0,t/2,0);
   for(let i of [-1,1]){
    put(new T.BoxGeometry(.079,t,.067),material,0,t/2,i*(w*.25-.032));
    put(new T.BoxGeometry(.086,.078,w/2),material,0,t*.5+i*(t*.5-.038),0);
    put(new T.CylinderGeometry(.026,.026,1.336,12),handle,.121*i,1.284,k*(w*.25-.106));
    for(let j of [-1,1])put(new T.BoxGeometry(.101,.034,.034),handle,.069*i,1.284+j*.625,k*(w*.25-.106))
   }
   for(let R of [1.116,1.222]){
    const pts=[];
    for(let j=0;j<=28;j++){
     const a=lerp(.047,PI-.047,j/28);
     pts.push(new V(0,1.493+Math.cos(a)*R,k*(w*.25-Math.sin(a)*R)))
    }
    put(new T.TubeGeometry(new T.CatmullRomCurve3(pts),32,.012,5,false),R>1.14?brass:material,-.03,0,0)
   }
   for(let j of [-1,1]){
    const v=z+side*(2.701+j*.688);
    r.part('glass',x+.093,y+1.489,v,.041,2.919,1.388,0xe9dbc2);
    r.box(x+.087,y+1.491,v+.69*side,.162,t,.079,bronze);
    r.box(x+.031,y+1.297,v,.027,.154,1.368,0xccc8b6)
   }
   const v=z+side*2.715;
   r.hit(x+.053,y,v,.142,3.081,2.884);
   r.box(x+.042,y+1.49,z+side*w*.509,.154,t,.09,bronze);
   for(let j of [-1,1])r.box(x+.064,y+1.483+j*1.445,v,.184,.098,2.842,bronze)
  }
  if(!opens)r.hit(x,y,z,.128,t,w);
  r.box(x,y+3.262,z,.225,.587,8.39,0xc4871d);
  r.box(x,y+3.029,z,.242,.123,8.428,0x723b20);
  r.box(x-.925,y+.031,z,1.638,.031,3.872,0x918373);
  r.box(x-.931,y+.019,z,1.721,.017,3.969,iron);
  if(!sign)return;
  const p=z-4.578;
  r.wall(x-.041,p,.822,.985,y,3.562,white);
  r.wood(x-.475,y+1.553,p,.092,3.026,.767,0x4b241f);
  r.graphic('wbs',227,916,(g,W,H)=>{
   const grain=g.createLinearGradient(0,0,W,0);
   grain.addColorStop(0,'#5a342c');grain.addColorStop(.5,'#693b30');grain.addColorStop(1,'#4c2a22');
   g.fillStyle=grain;g.fillRect(-1,-1,W+2,H+2);
   g.textAlign='center';g.textBaseline='middle';g.font='bold 94px KaiTi,STKaiti,serif';
   for(let [i,t] of Array.from('雲茂潮中文圖書館').entries()){
    g.fillStyle='#3f231b';g.fillText(t,W*.5+3,131+93.072*i);
    g.fillStyle='#6fb339';g.fillText(t,W*.5,127+93.072*i);
    g.lineWidth=1.5;g.strokeStyle='#b2d688';g.strokeText(t,W*.5,127+93.072*i)
   }
  },x-.523,y+1.557,p,.747,2.979,-A)
 }
 function foyer(r,y){
  const z=entry;
  r.panel(-8.316,-56.728,7.422,36.026,y,.024,0x75452c,'brick');
  r.panel(-5.846,-57.691,14.027,33.413,y+3.103,.142,0xee9915,'lacquer');
  const far=z+9.422;
  for(let j=0;j<7;j++){
   const v=-71.242+5.075*j;
   for(let x of [-9.382,-6.312,-1.091]){
    r.box(x,y+3.083,v,.843,.096,.866,0x98571a);
    r.lit(x,y+3.022,v,.732,.746,0xffedbb)
   }
  }
  door(r,x0,z,y,true,true);door(r,x0,far,y,false);
  r.wall(x0,z+4.711,.791,1.18,y,3.433,white);
  r.wall(x0,-67.968,.494,9.602,y,3.379,mahogany);
  r.wall(x0,-40.239,.387,8.719,y,3.562,white);
  for(let x of [-8.441,-5.317]){
   r.box(x,y+.031,-41.886,.134,.021,10.683,0xdeaf4e);
   for(let i=0;i<18;i++)r.box(x+.257,y+.032,-37.024-i*.562,.377,.022,.024,0xd99d35)
  }
  for(let v of [-60.926,-59.522,-57.106,-55.728]){
   r.wall(-2.694,v,1.244,.214,y,1.056,0x62594b);
   r.box(-2.697,y+1.087,v,1.293,.09,.239,0x292a2b);
   r.lit(-3.041,y+1.144,v,.316,.104,0x71ccff);
   r.part('glass',-2.411,y+1.164,v+.08,.472,.62,.09,0x88a6aa)
  }
  // The inscription is a small original text for the game, set vertically.
  const wall=-52.292;
  r.wall(.929,wall,.314,10.122,y,3.477,0xae7151,'wood');
  r.graphic('wbswords',908,503,(c,w,h)=>{
   c.fillStyle='#f0d59b';c.fillRect(-2,-2,w+4,h+4);
   c.font='bold 38px KaiTi,serif';c.textAlign='center';c.fillStyle='#4f3224';
   for(let [i,t]of ['遠樹如書影','晴窗見海光','南風翻卷帙','落日照迴廊','來時千里雨','讀罷一園香'].entries()){
    for(let j=0;j<t.length;j++)c.fillText(t[j],w-112-i*133,100+j*78)
   }
   c.fillStyle='#a64732';c.fillRect(52,345,41,41)
  },.758,y+1.762,wall,5.314,2.912,-A);
  r.wall(-1.049,-34.69,8.947,.297,y,3.623,white);
  r.box(-7.12,y+2.664,-71.198,4.079,.477,.129,umber);
  r.print.sign('雲茂潮中文圖書館',-7.112,y+2.67,-71.267,3.827,.439,PI,'#5d3027','#ffecc3','WAN BOO SOW CHINESE LIBRARY')
 }
 function grain(k){
  if(k==='lacquer'||k==='brick')return `
   vec2 q=roomPos.xz/${k==='lacquer'?'vec2(.638,.628)':'vec2(.104,.277)'};
   vec2 cell=abs(fract(q+.5)-.5),aa=.0001+fwidth(q);
   vec2 seam=(1.-smoothstep(vec2(.0),.012+aa*.67,cell))*min(vec2(1.),.24/aa);
   float f=texture2D(roomSurface,q*.056).r;
   float s=fract(sin(dot(floor(q+.5),vec2(71.43,5.781)))*517.9);
   diffuseColor.rgb*=.782+f*.762+s*.179;
   ${k==='lacquer'?`
    vec3 view=normalize(vViewPosition);
    vec2 p=roomPos.xz+view.xz/max(.27,abs(view.y))*2.98;
    float grid=abs(fract(p.y*.739)-.5);
    diffuseColor.rgb*=.894+.209*smoothstep(.0,.158,grid)+.153*smoothstep(.6,.811,s);
    diffuseColor.rgb+=vec3(.042,.027,.021)*smoothstep(.416,.491,grid);
    diffuseColor.rgb*=1.-.286*max(seam.x,seam.y);`:`
    diffuseColor.rgb+=vec3(.151,.136,.097)*max(seam.x,seam.y);`}
  `;
  if(k==='parquet')return `
   vec2 r=roomPos.xz*vec2(.673,.882);
   float pick=mod(floor(r.x),2.);
   vec2 q=vec2(r.x,(r.y+abs(fract(r.x*.5)-.5)*2.)*6.73);
   float h=fract(sin(dot(floor(q),vec2(115.72,34.752)))*673.1);
   vec2 coords=vec2(q.x*.416,q.y*.991)+h;
   float ss=texture2D(roomSurface,coords).r;
   vec2 edge=abs(fract(q+.5)-.5),aa=fwidth(q)+.0002;
   vec2 seam=(1.-smoothstep(vec2(.0),.008+aa*.73,edge))*min(vec2(1.),.215/aa);
   diffuseColor.rgb*=.825+.079*h+.527*ss+.013*pick-.11*max(seam.x,seam.y);
  `;
  return ''
 }
 function divider(r,x,y,z,w,a,col){
  const c=Math.cos(a),s=Math.sin(a);
  r.part('stone',x,y+.661,z,w,1.311,.096,col,-a);
  r.part('stone',x,y+1.317,z,w,.021,.098,0xd4d1c6,-a);
  r.hit(x,y,z,w,1.344,.127,false,a);
  for(let k of [-1,1]){
   const u=x+k*c*w*.5,v=z+k*s*w*.5;
   r.part('cushion',u,y+.663,v,.052,1.313,.052,col);
   r.part('cushion',u,y+1.319,v,.053,.023,.053,0xc8c6bb)
  }
 }
 function chair(r,x,y,z,a,occupied=false){
  r.part('cushion',x,y+.331,z,.046,.268,.046,iron);
  r.part('cushion',x,y+.166,z,.062,.227,.062,0x383939);
  for(let i=0;i<5;i++){
   const v=tau*i/5+a;
   const u=x+.285*Math.sin(v),w=z-.285*Math.cos(v);
   r.beam([x,y+.159,z],[u,y+.097,w],.033,iron);
   r.part('cushion',u,y+.053,w,.048,.088,.048,0x343434)
  }
  r.part('stone',x,y+.452,z,.479,.082,.472,0x383839,-a);
  const c=Math.cos(a),s=Math.sin(a);
  r.part('stone',x-s*.239,y+.651,z+c*.239,.057,.369,.054,0x545354,-a);
  r.part('stone',x-s*.265,y+.798,z+c*.265,.469,.286,.061,0x2b2c2b,-a,.118);
  r.hit(x,y,z,.492,.939,.497,false,a);r.shade(x,y,z,.491,.482,.723,.326);
  if(!occupied)r.action(x,y,z,1.537,'在自习隔间坐下',()=>Venues.sit(r.v(x,y+1.229,z),a+r.site.angle),.171,.186);
 }
 function zigzag(r,x,y,z,n,k){
  for(let i=0;i<n;i++){
   const side=(i+k)%2?1:-1;
   const v=z+i*2.937,ang=side*.693,c=Math.cos(ang),s=Math.sin(ang);
   const u=x-side*.61;
   const col=i%3?0x858789:0x9d6e38;
   const pos=(a,b)=>[u+a*c-b*s,v+a*s+b*c];
   divider(r,u,y,v,2.526,ang,col);
   const [wx,wz]=pos(-1.203,.951);
   divider(r,wx,y,wz,1.984,ang+A,col);
   const [tx,tz]=pos(-.061,.509);
   r.wood(tx,y+.738,tz,2.197,.071,.797,0xdbcbb5,-ang);
   r.hit(tx,y,tz,2.198,.772,.785,false,ang);r.shade(tx,y,tz,1.74,.864,.52,.718);
   for(let k of [-1,1]){
    const [xx,zz]=pos(k*.959,.513);
    r.part('stone',xx,y+.348,zz,.055,.696,.546,0xb5b4ad,-ang)
   }
   const [cx,cz]=pos(-.039,1.158);
   chair(r,cx,y,cz,ang);
   if(i%3===2){
    const [xx,zz]=pos(-.527,.548);
    r.box(xx,y+.795,zz,.334,.041,.242,0x778888,-ang+.133)
   }
  }
 }
 function shelves(r,x,y,z,i,n=8){
  const w=n*1.053;
  r.hit(x,y,z,w+.122,2.362,.784);r.shade(x,y,z,w,.793,.849,.73);
  r.box(x,y+.086,z,w,.17,.714,0x383332);
  r.box(x,y+1.119,z,w,2.275,.081,0x39352c);
  for(let j=0;j<=6;j++)r.box(x,y+.156+j*.357,z,w,.037,.699,deep);
  for(let j=0;j<n;j++){
   const u=x-w*.5+(j+.5)*1.053;
   if(j>0)r.box(u-.526,y+1.169,z,.044,2.274,.687,deep);
   for(let k=0;k<6;k++){
    let span=r.rand()>.791?.655+.324*r.rand():1.008;
    const h=.291+.037*r.rand();
    r.part('spines',u+(span-1.012)*.5,y+.18+k*.357+h*.5,z,span,h,.603+.085*r.rand(),r.rand()>.46?0xe7decf:0xffffff,r.rand()>.5?0:PI)
   }
  }
  for(let k of [-1,1]){
   const a=x+k*(w*.5+.038);
   r.wood(a,y+1.164,z,.082,2.334,.764,0xc6945b);
   r.box(a,y+.062,z,.101,.124,.771,0x48382a);
   const floor=y>18?'6':'5';
   r.print.sign(floor+'•'+(i+1),a+k*.044,y+1.919,z,.466,.33,k*A,'#e6cba7','#402b21','中文館藏');
   r.print.sign(floor,a+k*.044,y+1.636,z,.192,.172,k*A,'#bad179','#35522a');
   r.action(a+k*.158,y,z,1.671,'阅读校园手记',()=>read((i+2)%4),.122,.26)
  }
 }
 function ceiling(r,y,low=3.267,top=false){
  const z1=top?-73.938:-73.912;
  // Stagger the exposed shelf lighting and the square study lamps.
  for(let [l,t,u,v]of [[7.786,-81.718,34.972,z1],[4.209,z1,42.531,-39.933],[-10.612,z1,4.209,-48.268],[-3.558,-39.839,18.067,-30.036],[31.63,-39.928,42.413,-29.942]]){
   r.panel((l+u)/2,(v+t)/2,u-l,v-t,y+low,.125,0xe6e0d2,'lining');
   const a=Math.floor((u-l)/3.49),b=Math.floor((v-t)/3.434);
   for(let j=0;j<a;j++)for(let i=0;i<b;i++){
    const x=l+(j+.5)*(u-l)/a,z=t+(i+.5)*(v-t)/b;
    if(x<1.21&&top)continue;
    const panel=x<23.621;
    let w=panel?.701:1.426,d=panel?.677:.186;
    r.box(x,y+low-.011,z,w+.114,.068,d+.089,0xacaa9e);
    r.lit(x,y+low-.056,z,w,d,0xfffbf0);
    if(i%3===0&&j%2===1){
     r.box(x+1.011,y+low-.014,z,.599,.054,.599,0x888880);
     r.box(x+1.011,y+low-.031,z,.494,.056,.494,0xc6c4b5)
    }
   }
  }
  for(let x of [5.816,17.314,24.361,35.914])for(let z of [-70.21,-55.932,-42.331]){
   if(x===17.314&&(z===-42.331||z===-55.932)||x===24.361&&z===-42.331||x===35.914||x===5.816&&z===-55.932)continue;
   r.frame(x,z,.802,.791,y,3.431,0xf9f5e8);
   r.box(x,y+.076,z,.846,.154,.831,0x918675)
  }
 }
 function roofLibrary(r,y){
  r.spines=collectionTexture(r,'wbs');
  ceiling(r,y,3.213,true);
  r.panel(20.476,-57.001,41.692,42.662,y-.028,.032,0xe4ca9d,'parquet');
  r.panel(3.842,-63.81,11.879,18.224,y-.029,.036,0xcfb689,'parquet');
  r.panel(12.721,-34.883,17.841,9.81,y-.025,.036,0xe3c794,'parquet');
  r.panel(2.027,-50.668,6.782,5.139,y-.026,.035,0xe4c28e,'parquet');
  foyer(r,y);
  // The checkout and returns in the public map sit to the left of
  // the gantries. The doorways and the central aisle are unobstructed.
  r.wall(5.718,-68.256,8.939,.877,y,.921,0x996c49,'wood');
  r.box(5.711,y+.952,-68.223,9.109,.086,1.073,white);
  for(let j=0;j<4;j++){
   const x=2.557+j*2.003;
   r.box(x,y+1.443,-68.29,.652,.923,.462,0x555451);
   r.box(x,y+1.623,-68.048,.554,.384,.056,0x242525);
   r.print.sign('借書',x,y+1.629,-68.012,.469,.324,0,'#447876','#ffebb0','CHECKOUT');
   r.wood(x,y+1.018,-67.893,.306,.039,.213,0x29576b)
  }
  sticker(r,'Self Checkout','自助借书',5.613,y+2.495,-68.206,3.394,.572);
  r.npcAt('chw1',4.478,y,-69.469,PI,'walker','林老师','中文馆服务台');
  for(let j=0;j<13;j++){
   const z=-74.613+j*2.746;
   if(j===7||j===8||j===2)continue;
   shelves(r,j===12?31.669:30.135,y+.011,z,j,j===12?5:8)
  }
  for(let j of [0,1]){
   const x=9.962+j*10.615;
   zigzag(r,x,y+.008,-73.411,4,j);
   zigzag(r,x,y+.008,-53.773,4,j)
  }
  for(let j=0;j<8;j++){
   const z=-72.263+j*5.166;
   desk(r,39.262,y,z,1,j===5?['chws1','Wu']:null)
  }
  for(let j=0;j<3;j++)desk(r,7.126+j*5.429,y,-36.748,1);
  desk(r,12.638,y,-58.716,1,['chws2','Heather']);
  r.npcAt('chwa',24.32,y,-52.728,.736,'hiker','小琪','来找资料的读者','look_around');
  sticker(r,'安静学习区','QUIET STUDY',15.493,y+2.576,-60.28,3.629,.621,-A,'#824321');
  r.box(15.493,y+2.899,-60.28,.034,.81,.034,bronze);
  for(let j=0;j<10;j++){
   const u=8.523+j*2.823;
   if(u>32)continue;
   r.wall(u,-77.42,2.806,.866,y,.778,0xceab74,'wood');
   studyChair(r,u,y,-76.723,1);r.hit(u,y,-76.723,.509,.977,.496);
   r.action(u,y,-76.723,1.247,'在靠窗桌前坐下',()=>Venues.sit(r.v(u,y+1.24,-76.713),r.site.angle))
  }
  // Back of IT Care. As shown in the public plan there is no shortcut
  // across this block between the two parts of Level 6.
  r.wall(-1.919,-22.192,28.569,15.844,y,3.852,0x71675e,'wood');
  r.wall(-18.022,-23.427,4.291,17.194,y,3.877,0x605449);
  sticker(r,'IT CARE','06',-2.845,y+1.812,-30.199,3.342,.869,PI);
  r.wall(10.934,-34.545,13.277,.191,y,3.911,white);
  r.wall(17.928,-36.514,.194,4.609,y,3.937,white)
 }
 function collections(r,y){
  r.spines=collectionTexture(r,'sea');ceiling(r,y);
  r.panel(9.723,-50.329,39.176,41.141,y-.029,.033,0xcfae80,'parquet');
  r.panel(26.026,-58.426,27.571,42.799,y-.027,.034,0xd1b183,'parquet');
  r.panel(-10.667,-35.759,16.292,33.634,y-.027,.035,0xc39a6e,'parquet');
  r.panel(6.264,-21.481,32.767,17.981,y-.028,.032,0xc8ac80,'parquet');
  r.panel(5.653,-19.847,35.561,13.281,y+3.411,.131,white,'lining');
  array(r,-10.143,-24.083,9,4,y+3.356,3.81,3.245,true);
  // Folded timber screen at the boundary of the two collections.
  for(let j=0;j<37;j++){
   const z=-65.787+j*.518;
   r.wood(10.251,y+1.711,z,.291,3.441,.111,0x89603f,.414);
   r.wood(10.191,y+1.672,z,.097,3.312,.044,0x643d2c,.414)
  }
  r.hit(10.271,y,-56.498,.421,3.412,19.137);
  sticker(r,'Singapore–Malaysia Collection','Peggy Wai Chee Leong – Hochstadt Room',20.191,y+2.717,-44.164,6.842,.661,0,'#4b3328');
  sticker(r,'东南亚特藏','CHINESE SOUTHEAST ASIA COLLECTION',-6.631,y+2.786,-33.346,4.737,.627,0,'#4b3328');
  for(let j=0;j<6;j++){
   const x=-16.601+j*4.711;
   if(j<2)range(r,x,y+.027,-50.014,9,j);
   shelves(r,1.23,y+.026,-69.78+j*3.127,j,10);
   shelves(r,21.701,y+.023,-69.78+j*3.127,j+6,9);
   if(j<4)shelves(r,34.411,y+.024,-70.182+j*3.127,j+12,6)
  }
  for(let j=0;j<4;j++){
   desk(r,35.718,y,-56.073+j*4.731,0,j===2?['chb','Tan']:null);
   desk(r,-24.754,y,-37.734+j*5.338,1)
  }
  for(let j=0;j<3;j++){
   const x=-18.514+j*4.168;
   range(r,x,y+.022,-32.147,12,j+4)
  }
  for(let x of [8.439,13.834])for(let j=0;j<4;j++)desk(r,x,y,-43.612+j*6.975,1);
  for(let j=0;j<3;j++)desk(r,-4.737+j*7.487,y,-17.046,0,j===2?['chu','Aileen']:null);
  for(let k of [-1,1]){
   for(let j=0;j<4;j++){
    const u=7.509+k*5.776;
    r.wood(u,y+.697,-61.021+j*3.434,.091,1.399,.141,oak)
   }
  }
  r.npcAt('chlib0',7.648,y,-50.643,-.472,'walker','Sydney','查阅文献的读者','look_around');
  sticker(r,'↑  中文图书馆   06','WAN BOO SOW CHINESE LIBRARY',-2.02,y+2.51,-36.146,3.961,.626);
  for(let k of [-1,1])r.round(-2.01+1.574*k,y+3.226,-36.143,.016,1.09,iron);
  sticker(r,'S7     /     LP3','04    ·    05    ·    06',20.513,y+2.717,-25.416,3.445,.537)
 }
 function tech(r,y){
  // L4 reading and technology spaces are simplified. The equipment
  // and screen graphics are new for this visit, no imported photos.
  ceiling(r,y,3.273);
  for(let [x,z,w,d]of [[3.331,-21.362,56.219,16.108],[20.187,-54.086,39.489,46.361],[-6.189,-49.683,20.226,35.398],[-19.98,-43.462,16.631,10.332]]){
   r.panel(x,z,w,d,y-.019,.038,0xb8a58a,'fleck');
   if(z>-32){
    r.panel(x,z,w,d,y+3.308,.151,white,'lining');
    array(r,x-w*.46,z-d*.391,13,4,y+3.266,4.206,3.82)
   }
  }
  for(let j=0;j<5;j++){
   const z=-22.468;
   joint(r,2.053+j*4.827,y+.026,z,false)
  }
  for(let j=0;j<4;j++){
   pod(r,11.566+j*7.228,y,-74.396,6+j,'Project Room');
   for(let k=0;k<4;k++)joint(r,11.211+j*7.535,y,-66.817+k*7.281)
  }
  // Studio entry with a digital display and a projection model.
  r.wall(-4.584,-67.991,10.916,.246,y,3.285,0x493727,'wood');
  r.box(-4.186,y+1.87,-67.777,5.136,2.541,.152,iron);
  r.graphic('projection',716,363,(g,w,h)=>{
   g.fillStyle='#142632';g.fillRect(-2,-2,w+4,h+4);
   for(let j=0;j<40;j++){
    g.strokeStyle=j%2?'#74c1c3':'#e9ac43';g.lineWidth=1.923;
    g.beginPath();g.moveTo(-13,h*.5+j*4);g.bezierCurveTo(64+8*j,37-3*j,562,691-17*j,w+4,29+4*j);g.stroke()
   }
   g.fillStyle='#f4e7c6';g.font='bold 38px Arial';g.fillText('Digital Scholarship',36,64)
  },-4.185,y+1.87,-67.698,4.873,2.318);
  for(let j=0;j<5;j++){
   let z=-62.133+j*5.418;
   for(let x of [-6.682,1.167]){
    studyTable(r,x,y+.018,z,1);
    for(let d of [-1,1])laptop(r,x,y+.814,z+d*.431,d)
   }
  }
  const z=-31.262;
  for(let j=0;j<7;j++){
   let x=-15.474+j*3.877;
   joint(r,x,y+.023,z,j%2===0)
  }
  for(let j=0;j<5;j++){
   const v=-42.477+j*4.614;
   desk(r,-14.639,y,v,1);if(j>0)desk(r,-24.978,y,v,1)
  }
  // Circulation from Stair 7 to the main south wing.
  sticker(r,'Tech Central','DIGITAL SCHOLARSHIP    /    04',2.351,y+2.644,-14.076,4.361,.698);
  sticker(r,'↖   05    /    06','LIBRARY    ·    STAIR 7',21.719,y+2.619,-26.802,3.674,.639);
  for(let k of [-1,1])r.round(2.361+k*1.748,y+3.051,-14.079,.018,.688,iron)
 }
 function make(s,main,g){
  const {L,C,D4,E,F,R}=g;
  const shell=new g.Room(s,'Central Library · North',174,4.526,-40.137,D4);
  shell.contains=()=>false;shell.viewBounds=[7,12,-45,38,38];
  shape(s,shell,g);connections(shell,g);shell.finish();
  KentReading.furnish(s,main,g,4,'Tech Central',tech,true);
  KentReading.furnish(s,main,g,5,'Collections',collections,true);
  KentReading.furnish(s,main,g,6,'雲茂潮中文圖書館',roofLibrary,true)
 }
 return {grain,make}
})();
