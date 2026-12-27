'use strict';
// The Common Ground, teaching corridor and shop on E3 Level 6.
// References: NUS CDE 2025 self-guided tour pp. 54–75 and the CDE
// photography. The unphotographed walls and upper datum are estimated.
const EngineeringThree=(()=>{
 const Y=.61,top=4.641;
 const white=0xebeae4,chalk=0xdeddd9,charcoal=0x363e42,alum=0xa3a7a8,steel=0x6b7479,
  yellow=0xefbc30,ink=0x233953,gold=0xbe802f,orange=0xd46326,plaster=0xdad8d0;
 function campus(w){
  const b=w.b;
  b.zh='工程三号楼 E3';b.n='Engineering 3 (E3)';
  b.sourceUrl='https://cde.nus.edu.sg/undergraduate/pre-university-engagement-campustours-selfguidedtour/';
  b.sourceLabel='NUS CDE 导览照片与地图轮廓，未拍到的房间和立面为估算';
  b.method='The public walkway, amenity locations and colours are interpreted from CDE tour photographs. Other rooms and external heights are estimates.';
  const base=b.y-b.h;b.y=w.base+top;b.h=b.y-base;b.l=6;
  const mass=[[-119.47,-15.57],[-44.94,-16.05],[-39.63,-15.77],[-37.12,-15.79],[-37.12,-23.53],[-15.96,-23.62],[-15.92,-12.21],[-12.48,-12.25],[-12.55,-23.12],[-2.44,-23.22],[-2.44,-32.83],[-5.12,-32.77],[-5.14,-43.06],[-80.55,-42.56],[-80.6,-34.95],[-119.42,-34.68]];
  w.mass(mass,-18.412,18.379,5,0xc6d1d0,0xafaca6,2);
  w.mass(mass,.03,.368,0,0xb2b3af,0xa4a59e);
  w.mass(mass,top-.439,.438,0,0xe0dfd9,0xb4b1aa);
  for(let j=0;j<mass.length;j++){
   const [x,z]=mass[j],[X,Z]=mass[(j+1)%mass.length];
   const L=Math.hypot(x-X,z-Z),a=Math.atan2(Z-z,X-x),u=(x+X)*.5,v=(z+Z)*.5,n=Math.max(1,Math.round(L/7.491));
   for(let k=0;k<=3;k++){
    w.box(u,Y-.383-3.69*k,v,L+.029,.293,k?.743:1.063,white,a);
    w.box(u,Y-.669-3.69*k,v,L+.019,.141,k?.596:.892,0xaab1af,a)
   }
   w.box(u,top-.331,v,L+.236,.435,1.062,white,a);
   w.box(u,top-.597,v,L+.231,.118,.859,0xbac0ba,a);
   w.box(u,top+.132,v,L+.183,.416,.174,0xc5c5bf,a);
   for(let k=0;k<n;k++){
    const U=lerp(x,X,k/n),V=lerp(z,Z,k/n);
    if(V>-16.5&&(Math.abs(U+105.96)<2.52||Math.abs(U+42.27)<2.895))continue;
    w.box(U,-5.494,V,.392,11.734,.525,0xe2dfd7,a)
   }
  }
  const block=(l,r,a,b,col=0xc5cccd)=>{
   w.block((l+r)/2,(a+b)/2,r-l,b-a,.358,3.781,1,col,0xbdbdb8,2)
  };
  // Behind opaque partitions, outside the usable teaching rooms.
  block(-5.18-75.218,-5.18,-42.286,-35.018);
  block(-119.324,-110.708,-34.711,-15.767);
  block(-110.714,-99.619,-34.694,-28.82);
  block(-89.477,-47.833,-34.708,-27.821);
  block(-47.842,-30.57,-35.16,-32.323);
  block(-30.572,-5.212,-35.142,-23.617);
  block(-5.253,-2.564,-32.742,-23.181);
  block(-88.586,-46.613,-24.783,-16.185);
  block(-16.079,-12.529,-23.611,-12.297);
  block(-40.177,-37.217,-23.565,-16.086);
  for(const x of [-114.216,-82.882,-52.191,-21.156,-11.869])roofUnit(w,x,-29.211,top);
  for(let i=0;i<3;i++)w.box(-42.537,top+.122,-28.412+i*.202,92.34,.088,.118,alum);
  // The E4 crossing leaves a space between two tall, light walls.
  const r=new CDECommons(w,'E3 · Level 6',177,-68,-25.712,Y);
  const floor=(l,b,z,v)=>r.floor((l+b)*.5,(z+v)*.5,b-l,v-z,Y,.242,0xc7bbae,'tile');
  floor(-110.996,-44.317,-35.02,-15.637);
  floor(-44.327,-30.23,-32.69,-15.886);
  r.panel(-76.867,-26.048,67.447,5.635,Y+3.124,.419,white);
  r.panel(-76.521,-26.029,68.105,2.284,Y+2.826,.184,yellow,'soffit');
  r.panel(-45.907,-26.405,10.972,11.657,Y+2.821,.236,yellow,'soffit');
  r.panel(-42.462,-18.896,5.286,15.092,Y+2.836,.42,yellow,'soffit');
  for(let j=0;j<19;j++){
   let x=-108.072+3.523*j;
   r.box(x,Y+2.791,-26.072,.656,.033,.662,steel);
   r.lamp(x,Y+2.771,-26.072,.563,.041,.569,0xfff8e9)
  }
  // The amber wave changes width in plan; it is a flush tile inlay.
  for(let i=0;i<151;i++){
   const at=(j,side)=>{
    const t=j/151,z=-26.228+.564*Math.sin(t*19.131-.335);
    const width=.222*Math.min(1,Math.sin(t*PI)*4);
    return w.v(lerp(-102.317,-46.034,t),Y+.012,z+side*width)
   };
   w.tops.quad(at(i,-1),at(i,1),at(i+1,1),at(i+1,-1),0xb28a59,1,1,w.i)
  }
  r.wall(-68.174,-24.91,40.977,.276,Y,3.196,white);
  r.box(-68.149,Y+.089,-25.074,40.951,.187,.074,0x8e8a7f);
  r.box(-68.287,Y+3.068,-25.104,40.686,.354,.556,ivory());
  for(let x of [-84.962,-66.441,-54.13]){
   r.box(x,Y+1.324,-25.227,.494,.64,.238,0xb32626);
   r.print.sign('FIRE',x,Y+1.333,-25.363,.471,.519,PI,'#ab3132','#fff5ec','HOSE REEL')
  }
  for(let i=0;i<5;i++)tutorial(r,-89.731+i*8.496,i);
  r.wall(-104.793,-28.493,12.081,.616,Y,3.254,white);
  r.wall(-110.52,-24.762,.316,8.217,Y,3.435,white);
  r.wall(-108.259,-18.215,.251,5.019,Y,3.291,white);
  r.wall(-108.609,-15.977,3.966,.191,Y,3.381,white);
  r.wall(-103.451,-16.697,.207,2.212,Y,3.408,white);
  r.wall(-90.555,-16.018,3.812,.168,Y,3.462,white);
  r.wall(-40.141,-18.985,.157,6.531,Y,3.476,white);
  r.wall(-41.099,-19.514,2.027,.275,Y,2.919,white);
  r.box(-40.407,Y+.073,-18.054,.176,.176,4.631,steel);
  doorway(r);shop(w);kiosks(w);common(w);cross(r,w);r.finish()
 }
 function ivory(){return 0xe5e3da}
 function tutorial(r,x,i){
  const u=x+1.221;
  r.wall(x+.189,-27.667,.419,1.82,Y,3.151,white);
  r.wall(x+5.761,-27.532,5.468,.619,Y,3.141,0xe5e3d9);
  r.wall(x+2.841,-27.733,.432,1.331,Y,3.147,white);
  r.wall(x+1.521,-28.367,2.392,.269,Y,3.231,white);
  r.panel(u,-28.162,1.426,.147,Y,2.512,0x915e36,'wood');
  r.panel(u,-28.076,1.297,.071,Y+.017,2.45,0xab6f3d,'wood');
  r.box(u-.317,Y+1.55,-28.012,.162,.947,.054,0x68412b);
  r.box(u-.315,Y+1.549,-27.973,.097,.811,.029,0x373934);
  r.box(u+.486,Y+1.02,-27.993,.061,.192,.083,steel);
  r.box(u+.416,Y+1.063,-27.947,.229,.043,.031,alum);
  r.print.sign('E3-06-'+(10+i),u+.146,Y+1.79,-28.031,.579,.218,0,'#24262e','#fcf6e7',i%2?'SEMINAR ROOM':'TUTORIAL ROOM');
  r.box(x+5.773,Y+.09,-27.181,5.524,.188,.084,0x989389);
  r.box(x+1.413,Y+2.961,-27.366,2.511,.32,1.888,ivory());
  r.round(x+1.213,Y+2.826,-27.711,.206,.044,pearl);
  r.lamp(x+1.211,Y+2.791,-27.711,.248,.035,.231);
  r.box(x+2.164,Y+1.138,-28.141,.11,.288,.202,0x4b5759);
  r.lamp(x+2.168,Y+1.183,-28.036,.036,.018,.016,0x94daae)
 }
 function cross(r,w){
  // At the bridge the edge treatment switches to open metal rails with
  // a small upstand and exposed verticals above the light well.
  const x=-42.338,z=-13.102;
  r.floor(x,z,5.426,5.852,Y+.017,.246,0xd2c4ac,'tile');
  r.panel(x,z,5.693,5.801,Y+2.817,.238,0xf3bd35,'soffit');
  w.block(x,z,5.965,6.124,Y+3.075,.322,0,white,0xa4a3a0);
  for(let i of [-1,1]){
   const u=x+2.624*i;
   r.wall(u,z,.195,5.733,Y,.221,white);
   r.box(u,Y+1.142,z,.069,.073,5.857,0x535f61);
   r.box(u,Y+.95,z,.067,.064,5.875,0x727b7b);
   r.box(u,Y+3.171,z,.202,.758,5.952,white);
   r.hit(u,Y+.143,z,.198,1.021,5.778);
   for(let j=0;j<=32;j++)r.box(u,Y+.61,z-2.859+.18*j,.031,.831,.027,0x576669);
   for(let v of [-15.817,-10.716])r.wall(u,v,.39,.381,-1.75,5.546,white)
  }
  for(let k=0;k<4;k++)r.lamp(x,Y+2.777,-14.258-k*2.588,.582,.074,.594,0xfff2da);
  r.buttonSign('↑    E4    /    LEVEL 4','ARISE & SHINE     •     E-CUBES',x,Y+2.404,-11.446,2.518,.461,PI);
  r.buttonSign('E3    /    LEVEL 6    ↑','CHEERS     •     THE COMMON GROUND',x,Y+2.404,-11.308,2.679,.473);
  for(let s of [-1,1])r.box(x+.945*s,Y+2.711,-11.38,.035,.316,.026,steel);
  w.box(-39.773,Y+1.391,-12.38,.225,2.816,1.676,0xe1e0d9);
  w.box(-39.711,Y+3.204,-13.685,.586,.431,4.649,white)
 }
 function doorway(r){
  // Direct return to the seating area on the long side of E3.
  r.wall(-87.706,-20.504,.526,8.878,Y,3.155,white);
  r.wall(-48.941,-20.377,.296,8.953,Y,3.116,ivory());
  r.wall(-49.984,-30.334,5.671,5.123,Y,3.432,chalk);
  r.wall(-45.893,-31.73,2.682,.231,Y,3.417,chalk);
  r.wall(-45.412,-24.355,2.486,.409,Y,2.775,white);
  r.wall(-40.016,-23.423,.361,2.357,Y,2.921,white);
  r.buttonSign('E3      06','TUTORIAL ROOMS     •     COMMON GROUND',-107.882,Y+1.552,-28.025,2.074,.451);
  r.buttonSign('←    E2   /   B1','E3     •     CONTINUE TO CHEERS   →',-106.135,Y+2.594,-23.982,2.556,.359);
  for(let i of [-1,1])r.box(-106.14+.945*i,Y+2.972,-23.981,.03,.457,.038,steel);
  r.box(-43.056,Y+2.571,-23.581,.743,.371,.181,0x15554c);
  r.print.sign('↙  EXIT',-43.056,Y+2.572,-23.479,.721,.311,0,'#1e6455','#eaf5ec');
  r.print.sign('EXIT  ↗',-43.056,Y+2.572,-23.686,.721,.311,PI,'#1e6455','#eaf5ec');
  r.box(-43.056,Y+2.828,-23.581,.236,.266,.072,alum)
 }
 function table(r,x,z,idx,active=false){
  const y=r.deck,c=active?0xf2e9dc:0xddd4bf;
  r.round(x,y+.029,z,.319,.045,steel);
  r.round(x,y+.347,z,.071,.681,alum);
  r.round(x,y+.698,z,.763,.077,charcoal);
  r.round(x,y+.737,z,.753,.051,c);
  r.hit(x,y,z,1.202,.763,1.127);
  r.shade(x,y,z,1.221,1.253,.56,.637);
  for(let j=0;j<4;j++){
   const a=j*PI/2+.133*((idx+j)%3-1),u=x+Math.sin(a)*1.036,v=z-Math.cos(a)*1.036;
   let theta=a+PI;
   r.chair(u,v,theta,j%2||active?0x292826:0x71805f);
   r.hit(u,y,v,.371,.533,.372);
   if(active)r.box(u,y+.458,v,.457,.066,.412,orange,-theta);
   if((idx===0||idx===4||active&&idx===12)&&j===1){
    r.npcAt('e3read'+idx,u,y+.027,v,theta,idx?'hiker':'walker',['Iman','Hui','Meera'][idx===0?0:idx===4?1:2],active?'研讨课同学':'自习中的同学','reading');
    Object.assign(r.npc.at(-1),{seated:true,desk:'book',face:idx===0?'jay':idx===4?'ye':'maya',bookZ:.575,deskTop:.804,shadowHeight:.039});
    r.box(x+.391,y+.777,z,.254,.022,.369,0x284760);
    for(let i of [-1,1])r.box(x+.375,y+.792,z+.089*i,.229,.017,.173,0xeae1c4);
    r.round(x+.33,y+.858,z+.286,.051,.188,0x9c704f);
    r.round(x+.33,y+.963,z+.286,.054,.023,white)
   }else r.action(u,y,v,1.383,active?'坐下 · E3 研讨课':'入座 · The Common Ground',
      ()=>Venues.sit(r.v(u,y+1.28,v),r.site.angle+theta),.169,.327)
  }
 }
 function seminar(r){
  // One furnished studio with movable round desks at the near end.
  r.wall(-94.633,-34.513,10.624,.321,Y,3.287,0xe5e2dc);
  for(let x of [-99.628,-89.865])r.wall(x,-31.186,.186,6.835,Y,3.383,0xd8d7d5);
  r.wall(-96.125,-27.713,7.219,.257,Y,3.039,0xe0dbd2);
  r.wall(-89.979,-27.743,.514,.297,Y,3.118,white);
  r.panel(-94.564,-31.157,10.314,7.135,Y+2.977,.268,0xdeddd8,'soffit');
  r.panel(-94.452,-31.029,10.012,6.774,Y+.001,.016,0x878787,'tile');
  r.slider(-91.525,-27.737,1.944,2.467,1);
  r.box(-91.57,Y+2.791,-27.718,2.655,.419,.217,white);
  r.print.sign('E3    •    ALR',-91.571,Y+2.773,-27.597,2.371,.351,0,'#233f53','#f3efe3','ACTIVE LEARNING ROOM');
  r.box(-96.121,Y+.093,-27.562,7.183,.177,.078,0x918e88);
  // Recess at the sliding entrance, no collision lip.
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
   const u=-97.857+i*3.153,v=-32.648+j*3.405;
   r.lamp(u,Y+2.933,v,1.449,.059,.553,0xfff8ef);
   if(i===2&&j===1)continue;
   table(r,u,v,10+i+3*j,true)
  }
  for(let dx of [-1,1]){
   const x=-94.654+dx*2.134;
   r.box(x,Y+1.834,-34.267,2.17,1.259,.098,0x2e3134);
   r.print.sign(dx===1?'LAB   02':'LAB   01',x,Y+1.851,-34.212,2.086,1.171,0,'#102937','#bad6db','C D E     /     S T U D I O',.496);
   r.box(x,Y+1.171,-34.254,2.03,.077,.073,steel);
   r.lamp(x+.846,Y+1.293,-34.202,.033,.014,.027,0x7ecda9)
  }
  for(let x of [-99.487,-89.979]){
   r.panel(x,-31.18,.081,4.389,Y+.876,1.698,steel);
   r.panel(x+(x<-95?.046:-.046),-31.18,.041,4.302,Y+.922,1.613,0xf0eeea)
  }
  r.box(-94.569,Y+2.696,-31.116,.432,.294,.411,0xcac7c5);
  r.box(-94.594,Y+2.898,-31.116,.121,.231,.146,steel)
 }
 function common(w){
  const r=new CDECommons(w,'E3 · The Common Ground',167,-96.638,-20.739,Y+.018);
  r.panel(-97.364,-20.098,17.345,9.036,Y+3.216,.24,0xe3ded8);
  r.panel(-96.71,-20.362,15.307,8.962,Y+3.099,.248,0xebe6dd,'soffit');
  r.panel(-104.93,-20.333,3.248,10.217,Y+2.827,.247,yellow,'soffit');
  r.panel(-97.262,-24.264,17.134,2.123,Y+2.831,.276,yellow,'soffit');
  r.wall(-88.942,-19.321,.313,7.943,Y,3.425,0xb0af74);
  r.box(-89.127,Y+.511,-19.242,.087,1.017,7.932,0xabaea6);
  r.box(-89.132,Y+1.036,-19.249,.117,.088,7.912,steel);
  for(const [txt,z,h,b]of [['THE COMMON',-19.446,2.189,3.694],['GROUND',-18.693,1.714,2.201]]){
   // A subtle raised shadow under the gold name.
   r.label(txt,-89.146,Y+h-.029,z+.028,b,.571,-PI/2,'#6a6046',null,'','Arial');
   r.label(txt,-89.171,Y+h,z,b,.571,-PI/2,'#edbb47',null,'','Arial')
  }
  const z=-15.803;
  r.wall(-97.672,z,15.996,.216,Y,.554,0xd0d2ce);
  r.panel(-97.641,z,15.966,.042,Y+.571,2.662,0x789da2,'glass');
  r.hit(-97.662,Y,z,16.004,3.332,.139);
  for(let k=0;k<=7;k++)r.box(-104.809+2.069*k,Y+1.829,z,.071,2.731,.137,steel);
  r.box(-97.716,Y+.579,z,15.852,.077,.311,alum);
  r.box(-97.431,Y+1.134,z-.285,15.546,.065,.079,steel);
  for(let i=0;i<62;i++)r.box(-105.088+.247*i,Y+.563,z-.289,.024,1.051,.023,0x697275);
  r.panel(-96.112,-19.702,14.153,7.502,Y+.001,.017,0xd0cbb9,'tile');
  const points=[[-91.967,-17.915],[-95.834,-17.873],[-99.891,-17.914],[-92.03,-21.718],[-96,-21.673],[-100.122,-21.7]];
  points.forEach(([x,z],i)=>table(r,x,z,i));
  r.wall(-103.456,-19.476,.184,7.343,Y,.49,steel);
  r.panel(-103.436,-19.477,.039,7.348,Y+.48,2.549,0xb6cac5,'glass');
  r.hit(-103.456,Y,-19.48,.171,3.217,7.354);
  r.box(-103.428,Y+1.114,-19.493,.063,.084,7.283,alum);
  const fans=[];
  for(let u of [-101.253,-95.991,-90.455]){
   const v=-19.696;
   r.round(u,Y+3.125,v,1.116,.086,0xa9683f);
   r.round(u,Y+3.1,v,.939,.031,0xba8355);
   r.round(u,Y+2.882,v,.025,.474,white);
   r.round(u,Y+2.648,v,.129,.179,white);
   const rotor=new T.Group();rotor.position.set(u,Y+2.629,v);
   const g=new T.BoxGeometry(.686,.031,.124),m=new T.MeshStandardMaterial({color:0xe9e6dd,roughness:.437});
   for(let j=0;j<3;j++){
    const a=j*tau/3,o=new T.Mesh(g,m);
    o.rotation.order='YXZ';o.rotation.set(-.214,a,0);
    o.position.set(.421*Math.cos(a),0,-.421*Math.sin(a));rotor.add(o)
   }
   r.root.add(rotor);fans.push(rotor);
   for(let j of [-1,1])r.lamp(u+.524,Y+3.066,v+j*2.841,.642,.064,.564);
   r.lamp(u-.868,Y+2.784,-24.241,.63,.048,.563)
  }
  r.update=(dt,p)=>{if(Math.abs(p.x+96)<54)for(let f of fans)f.rotation.y-=Math.min(.06,dt)*3.512};
  seminar(r);r.finish()
 }
 function join(w,towardE2){
  const x=towardE2?-105.963:-44.399;
  const z=towardE2?3.018:-52.761;
  const d=towardE2?37.646:20.671;
  const w0=towardE2?4.509:4.887,base=w.b.y-w.b.h;
  const r=new CDECommons(w,towardE2?'E2 · E3 covered way':'E3 · T-Lab skybridge',189,x,z,Y);
  r.floor(x,z,w0,d,Y+.016,.361,0x956450,'lobbytile');
  r.panel(x,z,w0,d,Y+2.819,.236,0xf2b93f,'soffit');
  w.block(x,z,w0+.218,d+.117,Y+3.087,.247,0,white,0xb6b3ae);
  w.box(x,Y-.291,z,w0+.183,.251,d,white);
  for(let i of [-1,1]){
   const u=x+i*(w0/2-.083);
   r.box(u,Y+3.071,z,.324,.772,d+.174,white);
   r.box(u,Y+3.474,z,.346,.092,d+.247,alum);
   if(i===1&&towardE2||!towardE2)r.wall(u,z,.198,d,Y,1.039,0xe4e2db,'brickface');
   else{
    r.hit(u,Y,z,.166,1.057,d);
    for(let h of [.161,.92,1.106])r.box(u,Y+h,z,.066,.062,d,pewter());
    for(let j=0;j<d/.169;j++)r.box(u,Y+.569,z-d/2+.169*j,.022,.819,.026,alum)
   }
   const n=towardE2?5:3;
   for(let j=0;j<=n;j++){
    const v=lerp(z-d/2+.473,z+d/2-.539,j/n);
    r.wall(u,v,.412,.431,-10.468,14.279,white);
    if(i>0)r.lamp(x,Y+2.784,v,.602,.037,.584);
    if(i<0)r.beam([u,Y+1.017,v],[u,Y+2.957,v+1.506],.154,white)
   }
  }
  w.b.y=Y+3.44+w.base;w.b.h=w.b.y-base;w.b.l=1;
  w.b.zh=towardE2?'E2 至 E3 连桥':'工程三楼至 T-Lab 连桥';
  r.finish()
 }
 function pewter(){return 0x616b71}
 // Densely stocked shelves. Repeat a few low-cost printed rows, with
 // actual steel shelf fronts, mesh guards and cartons in the foreground.
 function boxes(c,W,H){
  const swatches=['#519078','#9a3045','#d3b957','#38718a','#b3d4cf','#d37f44','#d3e2dd','#68536b','#e6a36f'];
  let seed=331;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  fill(-2,-2,W+4,H+4,'#303536');
  const rows=6,h=H/rows;
  for(let j=0;j<rows;j++){
   const y=j*h;
   const n=j%2===0?21:17,w=W/n;
   for(let i=0;i<n;i++){
    const x=i*w,l=h*(.679+.252*rand()),u=w*(.716+.244*rand());
    const z=y+h-l-4;
    const col=swatches[Math.floor(rand()*swatches.length)];
    if(j===0||j===3){
     fill(x+3,z,u,l,col);
     c.beginPath();c.moveTo(x+4,z+6);c.lineTo(x+u,z+l*.27);c.lineTo(x+u*.21,z+l*.418);
     c.fillStyle='#ece5ce';c.fill();
     c.beginPath();c.ellipse(x+u*.47,z+l*.684,w*.28,w*.26,0,0,tau);
     c.fillStyle=rand()>.5?'#eeac5c':'#eedec1';c.fill();
     fill(x+5,z+3,u-5,3,'#362d2735')
    }else{
     const bottle=j===5||j===1,cap=bottle?14:0;
     if(bottle){
      fill(x+u*.31,z,u*.39,18,col);fill(x+u*.21,z+3,u*.57,7,'#dadad4')
     }
     c.beginPath();c.roundRect(x+3,z+cap,u,l-cap,bottle?9:4);c.fillStyle=col;c.fill();
     fill(x+4,z+cap+14,u-2,21,i%4?'#f5e5c1':'#395779');
     fill(x+u*.28,z+cap+18,u*.58,5,i%4?col:'#fff6e9');
     fill(x+u*.28,z+cap+27,u*.359,3,'#5a4d46')
    }
    fill(x+4,z+11,4,l-16,'#f9faf238');fill(x+u-5,z+11,6,l-12,'#211d2547')
   }
   fill(0,y+h-6,W,6,'#b6b1a2');
   fill(0,y,W,11,'#14171299');
   for(let i=0;i<n;i+=3)fill(i*w+.14*w,y+h-9,.68*w,8,i%2?'#dbdabc':'#ea734d')
  }
 }
 function badge(c,W,H){
  c.fillStyle='#26282c';c.fillRect(-4,-4,W+8,H+8);
  c.translate(W/2,H/2);c.rotate(-.154);
  c.fillStyle='#1247c6';
  c.beginPath();c.ellipse(0,0,W*.413,H*.461,0,0,tau);c.fill();
  c.textBaseline='middle';c.textAlign='center';
  c.font='italic 900 126px "Arial Black", Arial';
  c.strokeStyle='#112757';c.lineWidth=19;c.strokeText('Cheers',0,5,W*.87);
  c.fillStyle='#ffe355';c.fillText('Cheers',0,4,W*.87)
 }
 function selfServe(c,W,H){
  c.fillStyle='#e1dcd1';c.fillRect(-2,-2,W+4,H+4);
  const label=(x,y,size,txt,col='#334378',width=612,f='600')=>{
   c.fillStyle=col;c.font=f+' '+size+'px Arial';c.textAlign='center';c.textBaseline='middle';
   c.fillText(txt,x,y,width)
  };
  label(W/2,51,51,'Shop It Yourself…','#344574',537,'italic 800');
  label(W/2,91,19,'SELF-SERVICE    •    SHOP AT YOUR OWN PACE');
  c.fillStyle='#374774';c.fillRect(223,134,231,36);
  label(W/2,152,19,'Around Engineering','#e7deb4');
  for(let k=0;k<3;k++){
   const x=41+k*203;
   c.fillStyle='#d9c8a5';c.fillRect(x,198,176,83);c.fillStyle='#f6eee3';c.fillRect(x+3,201,170,77);
   label(x+88,223,16,['E3   /   L6','E4   /   L4','E5'][k]);
   label(x+88,254,19,['Common Ground','Arise & Shine','Drop-off'][k],'#394983',144)
  }
  label(W/2,319,16,'STUDENT   LIFE      /      CAMPUS  WALK')
 }
 function storeWall(r,x,z,width,angle,front=false){
  const X=Math.cos(angle),Z=-Math.sin(angle);
  const at=(u,d)=>[x+u*X-d*Z,z+u*Z+d*X];
  const box=(u,h,v,w,b,d,color)=>{
   const [x,z]=at(u,v);r.box(x,Y+h,z,w,b,d,color,angle)
  };
  const high=front?1.857:2.16;
  box(0,high/2,-.169,width,high,.334,0x554a3c);
  const size=Math.max(1,Math.round(width/2.33));
  for(let k=0;k<size;k++){
   const u=width*((k+.5)/size-.5),[x0,z0]=at(u,.002);
   r.graphic('food',896,536,boxes,x0,Y+high/2+.084,z0,width/size,high-.168,angle)
  }
  for(let j=0;j<=6;j++){
   const h=.157+j*(high-.159)/6;
   box(0,h,.039,width,.019,.097,0x989593);
   box(0,h+.041,.101,width,.013,.014,alum)
  }
  for(let i=0;i<=size*2;i++)box(width*(i/(size*2)-.5),high/2,.068,.053,high,.109,front?0xe8ab36:0x84898a);
  if(front){
   for(let i=0;i<=70;i++)box(width*(i/70-.5),high/2,.096,.0061,high,.011,0xccc7bf);
   for(let j=0;j<=24;j++)box(0,high*(j/24),.109,width,.0059,.014,alum)
  }
  const [a,b]=at(0,-.126);
  r.hit(a,Y,b,width,high,.449,false,-angle);
  r.shade(a,Y,b,Math.abs(width*X)+.417,Math.abs(width*Z)+.248,.718,.498)
 }
 function kiosks(w){
  const site=setAxis(w,-45.596,-20.378,-PI/2);site.base=w.base;
  const r=new CDECommons(site,'E3 · Print and vending',131,0,1.62,Y);
  // Looking south to E4, the machines are on the right. Beyond them
  // the upper-level corridor opens out as a narrow, sheltered bridge.
  r.wall(.032,.07,6.981,.496,Y,2.887,0xc6beb2);
  r.panel(-.07,.326,6.849,.049,Y+.117,2.336,0xd5c4b1);
  r.box(-.05,Y+2.635,.774,6.991,.419,1.367,0x484848);
  r.box(-.061,Y+2.396,.773,6.918,.103,1.386,0xb5a898);
  for(let x of [-2.482,.038,2.48])r.lamp(x,Y+2.336,1.087,1.26,.072,.219,0xffe6cb);
  for(let i=0;i<3;i++){
   const u=-2.931+i*1.01,color=[0x9f2426,0xa6aeaf,0xf0eeeb][i];
   r.wall(u,.849,.961,1.013,Y,2.241,color);
   r.box(u,Y+1.393,1.387,.89,1.424,.092,0x3e4345);
   r.box(u,Y+.484,1.406,.642,.257,.1,0x333339);
   r.print.sign(['COLD','DRINKS','SNACKS'][i],u,Y+2.132,1.397,.779,.181,0,i===0?'#a82921':'#32577f','#fff1d9');
   for(let j=0;j<5;j++){
    const h=Y+.884+j*.219;
    r.lamp(u,h,1.482,.74,.033,.108,0xd0f2f4);
    for(let k=0;k<7;k++){
     const a=u+i*.004-.315+.105*k;
     let c=[0xd9dff4,0xdb504c,0xec9d34,0x639cab,0x5b8569,0xeeeee9][(Math.floor(k/2)+j*2+i)%6];
     r.round(a,h+.106,1.483,.042,.171,c);
     r.round(a,h+.109,1.483,.043,.074,0xe1e1d8);
     r.round(a,h+.191,1.483,.038,.024,alum)
    }
   }
   r.panel(u,1.552,.771,.041,Y+.877,1.089,0x84c7dd,'glass');
   r.box(u+.317,Y+.675,1.505,.201,.349,.122,0x494c54);
   r.lamp(u+.317,Y+.732,1.569,.157,.105,.023,0x9aded7)
  }
  r.wall(.033,.831,.145,1.222,Y,2.413,0xc55933);
  for(let x of [.685,1.604]){
   r.wall(x,.929,.804,.869,Y,.966,0xd5d2c6);
   r.box(x,Y+1.039,.941,.838,.146,.917,0x4b5050);
   r.box(x+.023,Y+1.144,.914,.747,.131,.665,white);
   r.box(x+.013,Y+1.236,.963,.617,.064,.558,0xb8b5af);
   for(let j=0;j<3;j++){
    r.box(x,Y+.177+.203*j,1.372,.743,.197,.026,white);
    r.box(x,Y+.221+.203*j,1.398,.186,.027,.026,pewter())
   }
   r.box(x,Y+.828,1.391,.692,.329,.047,0x4e5254);
   r.box(x-.024,Y+.723,1.42,.532,.031,.099,white);
   r.box(x+.182,Y+1.124,1.467,.43,.183,.167,0x232527);
   r.lamp(x+.171,Y+1.121,1.556,.305,.12,.017,0x92baba);
   r.print.sign('E3  /  ' +(x<1?'01':'02'),x,Y+.578,1.403,.491,.162,0,'#206593','#fff1df')
  }
  r.wall(2.988,.794,.983,1.013,Y,2.437,0xd9652c);
  r.print.sign('COPY',2.981,Y+1.598,1.318,.742,.386,0,'#e9dfd3','#364658');
  r.print.sign('PRINT',2.981,Y+1.214,1.318,.742,.388,0,'#e9dfd3','#364658');
  r.print.sign('SCAN',2.981,Y+.829,1.318,.742,.383,0,'#e9dfd3','#364658');
  for(let j=0;j<4;j++){
   const x=.495+.529*j;
   r.print.sign(['01   /    PRINT','02   /    SCAN','03   /    COPY','04   /    E3'][j],x,Y+1.872,.383,.482,.664,0,j%2?'#e6ddce':'#eeede3','#385776','CAMPUS    /    WALK',.334);
   for(let i=0;i<6;i++)r.box(x-.037,Y+1.674+i*.018,.395,.217+.041*(i%3),.006,.008,0x625851)
  }
  for(let i=0;i<4;i++){
   const x=[-40.622,-41.113,-41.616,-42.113][i];
   const [sx,sz]=[1.791,-45.596-x].map(Math.abs);
   const color=[0x416196,0xe0ac32,0x428366,0x666a6b][i];
   r.wall(sx,sz,.53,.461,Y,.822,0x84898b);
   r.box(sx,Y+.887,sz,.568,.21,.474,color);
   r.box(sx+.168,Y+.962,sz,.127,.069,.354,0x232d30);
   r.print.sign(['PAPER','CANS','GLASS','WASTE'][i],sx+.297,Y+.617,sz,.34,.17,PI/2,'#384249','#f5f2e9')
  }
  r.action(1.146,Y,2.184,1.577,'领取导览 · 去 E4',()=>EngineeringWalk.start('e3',true),-.146,.344);
  r.finish()
 }
 function shop(w){
  const site=setAxis(w,-39.849,-27.822,PI/2);site.base=w.base;
  const r=new CDECommons(site,'E3 · Cheers',131,0,.962,Y);
  r.wall(0,-7.824,9.033,.413,Y,3.452,0x4d463d);
  r.wall(-4.285,-3.812,.261,8.122,Y,3.416,0x3c4341);
  r.wall(4.258,-3.868,.283,8.199,Y,3.431,0x3c3530);
  r.panel(.019,-3.823,8.663,8.022,Y+2.873,.429,0x28282b);
  r.panel(.056,-3.926,8.429,8.138,Y+.018,.037,0xbfa88e,'tile');
  r.panel(-1.432,.149,5.817,.038,Y+.06,2.811,0xb4b4a4,'glass');
  r.hit(-1.436,Y,.15,5.936,2.847,.151);
  r.slider(2.486,.138,1.901,2.578);
  r.panel(3.859,.159,.799,.041,Y+.069,2.818,0x718081,'glass');
  r.hit(3.89,Y,.151,.808,2.875,.133);
  for(const x of [-4.199,-3.066,-1.924,-.783,.359,1.452,3.502,4.219]){
   r.box(x,Y+1.448,.211,.023,2.914,.057,0x555754);
   r.box(x,Y+2.746,.225,.099,.141,.089,0x494e4b)
  }
  r.box(.061,Y+2.835,.188,8.672,.105,.126,blackSteel());
  r.box(-1.539,Y+.047,.197,5.732,.104,.142,blackSteel());
  r.box(-3.253,Y+2.232,.266,1.379,.76,.111,0x26282c);
  r.graphic('cheers',522,257,badge,-3.253,Y+2.232,.326,1.353,.731);
  r.graphic('self',676,352,selfServe,.077,Y+1.536,.239,2.227,1.133);
  r.box(3.811,Y+1.04,.238,.72,.301,.114,0xbc9d77);
  r.print.sign('welcome',3.811,Y+1.046,.31,.704,.273,0,'#bd9b72','#28232a');
  r.print.sign('E3   ·   06',2.487,Y+2.754,.207,1.186,.231,0,'#202b32','#efe6ce');
  storeWall(r,-1.447,-.211,5.527,0,true);
  storeWall(r,-1.458,-.732,5.488,PI);
  storeWall(r,-.062,-7.238,7.734,0);
  storeWall(r,-3.827,-4.106,5.179,PI/2);
  storeWall(r,3.746,-4.035,5.479,-PI/2);
  for(let x of [-1.787,.781]){
   storeWall(r,x+.187,-3.976,3.94,PI/2);
   storeWall(r,x-.239,-3.976,3.94,-PI/2)
  }
  for(let i=0;i<5;i++){
   const x=-3.411+i*1.687;
   r.box(x,Y+2.816,-3.871,.118,.136,7.734,0x252b30);
   for(let j=0;j<4;j++){
    r.round(x,Y+2.744,-.539-j*2.065,.127,.172,0x444446);
    r.lamp(x,Y+2.667,-.544-j*2.065,.196,.031,.18,0xffeac0)
   }
  }
  r.print.sign('KEEP GOING',-.31,Y+2.515,-7.463,3.491,.538,0,'#47443c','#ffe4ac');
  r.print.sign('STUDY BREAK',3.152,Y+2.499,-7.47,2.311,.484,0,'#47443c','#ffe4ac');
  r.box(2.508,Y+.085,-.349,1.227,.079,.839,0x635c50);
  r.npcAt('e3Shop',-1.423,Y+.047,-6.684,PI*.242,'walker','Ben','课间买饮料的同学');
  Object.assign(r.npc.at(-1),{face:'jay',style:0xc7b891});
  r.finish()
 }
 function blackSteel(){return 0x352f27}
 return {campus,join}
})();
