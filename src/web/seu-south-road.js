'use strict';
// Public street elevations across from the south gate. These are visual
// estimates from the 2025 SEU panorama, the 2024 aerial at No.23 and
// satellite imagery. No interiors or new through-roads are implied here.
const SEUSouthRoad=(()=>{
 const source='https://history.seu.edu.cn/2025/1125/c18684a546721/page.htm';
 const street='https://www.sohu.com/a/781170544_121496626';
 const first=1301015352,ready=new WeakSet();
 const teaching='seu-road-23',adjoining='seu-road-east';
 const ori=-.63822;
 const on=(x,z,a,u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)];
 const court=(u,v)=>on(14.361,825.836,ori,u,v);
 const along=(u,v)=>on(72.569,746.932,-.1369,u,v);
 function outline(t){
  const [x,z,a,w,d]=t;
  return [[0,0],[w,0],[w,d],[0,d]].map(([u,v])=>on(x,z,a,u,v))
 }
 const lower=[
  [...along(0,0),-.1369,53.013,15.014,2],
  [...court(0,0),ori,65.635,12.481,3],
  [...court(0,12.481),ori,10.336,25.427,3],
  [...court(0,37.908),ori,65.635,12.931,3]
 ];
 // These white, substantially taller blocks east of the red wings can
 // also be seen behind the trees in the south-facing photo. Their use
 // and exact heights are unknown. Do not assign them to the university.
 const taller=[[100.467,785.06,-.1171,42.914,14.233,6],
  [137.715,752.355,-.1372,54.352,13.659,6],[187.342,723.467,-.1372,53.884,14.391,6]];
 const center=ps=>{
  const a=ps.flat();
  return [0,1].map(i=>a.reduce((n,p)=>n+p[i],0)/a.length)
 };
 function prepare(d){
  if(d.k!=='seu'||ready.has(d))return;
  const old=d.b.filter(b=>Number.isInteger(b.id)&&b.id>=first&&b.id<first+9);
  if(old.length!==9||d.b.some(b=>b.id===teaching))return;
  ready.add(d);
  for(const b of old){
   const i=b.id-first;
   // In the panorama these concrete buildings stop below the tree line.
   // Retain the mapped outlines, including the shallow curved front.
   const l=i===0||i===5||i===1?2:3;
   Object.assign(b,{l,h:l*3.727+.83,sourceLabel:'校史馆航拍 · 校外西段低层轮廓',sourceUrl:source,
    planNote:'Existing roadside footprints. Height and exterior infill estimated from the 2025 panorama. Use unconfirmed.'})
  }
  function put(id,name,wing,l,h,ref,url){
   const p=wing.map(outline),[x,z]=center(p);
   d.b.push({id,n:name,zh:'',x,z,p,l,h,s:1,k:'edu',roof:'',i:0,a:Math.round(wing.reduce((s,t)=>s+t[3]*t[4],0)),
    sourceLabel:ref,sourceUrl:url,planNote:'Street frontage only. Heights and secondary elevations approximate.'})
  }
  put(teaching,'南京新书院悠谷学校 · 临街外观',lower,3,12.1,'东南大学路 23 号 · 2024 年沿街照片',street);
  put(adjoining,'东南大学路南侧 · 沿街楼群',taller,6,22.46,'校史馆全景 · 东南大学路 23 号以东',source);
  d.trees=d.trees.filter(([x,z])=>!inside(x,z)&&!(x>75&&x<129&&z>712&&z<748));
  if(typeof streetData!=='undefined'&&streetData.seu){
   const cars=streetData.seu.parking;
   if(!cars.some(p=>p[4]==='no23')){
    for(let i of [0,2,3,5])cars.push([...along(30.805+i*2.833,-14.174),PI*.5-.1369,1,'no23']);
    for(let i of [0,1,3,4,6,9,11])cars.push([...on(2.474,mid(2.474)+15.879,-.12922,i*5.536,0),-.12922,1,'no23'])
   }
  }
 }
 function inside(x,z){
  if(z<701||z>876||x<7||x>250)return false;
  for(const [p,q,a,w,d]of [...lower,...taller]){
   const [u,v]=on(0,0,-a,x-p,z-q);
   if(u>-1.03&&v>-1.03&&u<w+1.03&&v<d+1.03)return true
  }
  const [u,v]=on(0,0,-ori,x-14.361,z-825.836);
  return u>9.433&&u<73.73&&v>8.47&&v<72.82
 }
 function former(s){
  const b=s.b,i=b.id-first;
  if(!Number.isInteger(i)||i<0||i>8||!ready.has(D))return false;
  const ps=b.p[0].map(([x,z])=>[x-s.x,z-s.z]);
  const H=b.h-.365,n=b.l;
  const turn=ps.reduce((r,[x,z],j)=>r+x*ps[(j+1)%ps.length][1]-z*ps[(j+1)%ps.length][0],0);
  if(turn>0)ps.reverse();
  const brick=i===6||i===7||i===8,stone=0xcccbc3;
  // Only the low frame, a few pale walls and red infill panels are
  // identifiable. No regular curtain wall or lettering.
  s.mass(ps,-3.418,H+3.418,0,brick?0x9d6655:i===1?0xaaa89e:0xd1d1c8,0x959087);
  const slab=H/n;
  for(let j=0;j<ps.length;j++){
   const [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length],L=Math.hypot(u-x,v-z);
   const side=setAxis(s,x,z,Math.atan2(v-z,u-x));
   side.box(L*.5,H+.131,0,L+.161,.516,.268,stone);
   if(L<3.053)continue;
   const m=Math.max(1,Math.round(L/5.683)),pitch=L/m;
   const face=(a,l,y,h,d,col)=>side.tops.quad(side.v(a,y,d),side.v(a+l,y,d),side.v(a+l,y+h,d),side.v(a,y+h,d),col,1,1,s.i);
   for(let k=0;k<n;k++){
    const y=slab*k;
    face(0,L,y+.099,.334,.123,0xb6b3ad);
    for(let t=0;t<m;t++){
     const a=t*pitch;
     if(k===0&&t%7===1&&L>14)face(a+.384,pitch-.564,y-.402,3.196,.087,0x474947);
     else if(m>=2&&((t+3*j+i)%9!==6||brick)){
      const w=pitch*(brick?.8:.648);
      face(a+.5*(pitch-w),w,y+1.137,1.922,.066,brick?0x524d48:0x5d6564);
      if(!brick&&t%5!==0)face(a+.5*pitch,.142,y+1.14,1.921,.116,0xb7b6ad)
     }
    }
   }
   for(let t=0;t<m;t++){
    const p=t*pitch;
    face(p,.26,-1.153,H+1.151,.139,0xbdb9b2);
    if(brick&&L>16){
     side.box(p,H+.823,.014,.266,1.91,.322,0xc7c5bc);
     if(t%3===1)side.box(p,H+.613,-1.786,.24,.364,3.56,0xb7b7ae)
    }
   }
   if(brick&&L>16)side.box(L*.5,H+1.628,0,L+.19,.283,.306,stone);
   if(L>15)side.box(L*.5,H+.049,-1.368,L-3.57,.132,.27,0x716f69)
  }
  if(i===5)for(const u of [-30.432,31.34]){
   // Two adjoining roof slabs separated by a narrow expansion joint.
   const t=setAxis(s,u,-.1412*u,-.1412);
   t.box(0,H+.064,0,58.452,.09,21.804,0x9b9486);
   for(let j=-2;j<=2;j++)t.box(j*12.661,H+.146,0,.181,.12,21.821,0x797569)
  }
  return true
 }
 function roadBuilding(s){
  if(!ready.has(D))return false;
  const school=s.b.id===teaching;
  if(!school&&s.b.id!==adjoining)return false;
  const plans=school?lower:taller;
  const stone=0xefece1,blue=0x73929e,chrome=0x819193,brick=0xa45542;
  for(let index=0;index<plans.length;index++){
   const [x,z,a,w,d,n]=plans[index];
   const t=setAxis(s,x-s.x,z-s.z,a);
   t.base=height(...t.pt(w*.5,d*.5));
   const front=school&&!index,l=school?3.925:3.624,H=l*n;
   const wall=front?0x435e68:school?brick:0xdcdedb;
   t.block(w*.5,d*.5,w,d,-2.175,H+2.175,0,wall,front?0x8a9393:school?0x797e81:0xbabebc);
   const faces=[[0,d,0,w],[w,0,PI,w],[0,0,PI*.5,d],[w,d,-PI*.5,d]];
   for(const [p,q,rot,L]of faces){
    const f=setAxis(t,p,q,rot);f.base=t.base;
    const normal=school&&!front;
    const m=Math.max(2,Math.round(L/(normal?6.009:front?3.157:3.689)));
    const pitch=L/m;
    if(normal){
     // Deep red side panels separated by the white concrete grid.
     for(let i=0;i<m;i++){
      const u=(i+.5)*pitch,bay=pitch*(i%4===2?.777:.535);
      for(let j=0;j<n;j++){
       const y=j*l,v=u+(p===0?-.21:.21);
       f.box(v,y+2.259,.096,bay,2.315,.14,0x314653);
       WirelessValley.pane(f,v,.176,bay-.205,y+1.217,y+3.318,2,1,0xe1ecee)
      }
     }
    }else{
     // Narrow vertical windows on the pale eastern backdrop.
     WirelessValley.pane(f,L*.5,.087,L-.341,.331,H-.198,m,n,front?0x9fc9df:0xc6d2da);
     if(!front)for(let j=0;j<m;j+=2){
      f.box(pitch*(j+.5),H*.5,.144,pitch*.677,H-.74,.225,0xd0d1cf);
      for(let k of [-1,1])f.box(pitch*(j+.5+k*.331),H*.5,.341,.342,H+.265,.326,stone);
      if(j+1<m)for(let k=1;k<n;k++)f.box(pitch*(j+1.5),k*l,.316,1.219*pitch,.815,.38,0xe6e7e4)
     }
    }
    for(let j=0;j<=n;j++){
     f.box(L*.5,j*l,.189,L+.219,j===n?.728:normal?.51:.337,.396,stone)
    }
    for(let j=0;j<=m;j++){
     const u=L*j/m;
     f.box(u,H*.5,.191,front?.158:normal?.32:.296,H+.386,.417,normal?stone:0xe2e2da)
    }
    if(front&&rot===PI){
     // Perforated sunshades at No. 23. The sign sits on a separate
     // low stone parallel to the pavement.
     const palette=[0xe9b632,0x45979d,0xe0b334,0x327497,0x66a793,0xdaa434];
     for(let j=0;j<m;j++)if(j%5!==3){
      let u=(j+.504)*pitch;
      for(let i=-2;i<=2;i++)f.box(u+i*.231,5.066,.587,.119,4.983,.81,palette[j%6]);
      f.box(u,2.466,.479,1.448,.149,.547,palette[j%6])
     }
     for(let j=-1;j<=1;j++)f.box(L*.471+j*3.476,1.319,.378,3.219,3.188,.147,0x334b53);
     f.box(L*.471,3.067,.835,11.34,.38,1.821,0xbac3c0);
     for(let p=0;p<8;p++)f.box(p*1.427+L*.471-4.99,1.527,.511,.097,2.982,.12,chrome);
     f.box(L*.472,2.675,.488,10.278,.129,.128,chrome);
     for(let i=0;i<9;i++)f.box(3.272+i*5.69,7.363,.578,5.012,.224,.413,0xa1a399)
    }
   }
   t.box(w*.5,H+.436,d*.5,w+.84,.184,d+.841,0xe9e9dc);
   t.box(w*.5,H+.562,d*.5,w-.578,.096,d-.612,front?0x73828a:school?0x52595b:0xb1b5b2);
   if(!school){
    for(let j=0;j<3;j++)roofUnit(t,w*(.27+j*.218),d*.447,H+.653);
    t.box(4.431,H+1.44,d*.5,6.492,2.119,d*.618,0xc7c7bf)
   }else if(!front&&index===1){
    // The northern wing carries dark panels above the long facade.
    solarRoof(t,w*.5,d*.5,H+.948,w*.833,d*.68,15,4)
   }else if(!front&&index===3){
    for(let j=1;j<=4;j++)t.box(j*13.324,H+.791,d*.5,3.163,.432,3.534,0x939b96)
   }else if(front)for(let j=0;j<4;j++){
    t.box(1.961+3.269*j,H+.887,d-2.477,2.54,.493,2.137,0xacb2a9)
   }
  }
  return true
 }
 // Centre between both existing one-way axes. Keep the kink east of the gate.
 const mid=x=>x< -95?731.95-(x+95)*.136694:x<281?731.95-(x+95)*.12989:
  x<573?683.09-(x-281)*.05521:666.95-(x-573)*.03022;
 const offset=x=>x< -95?4.65+(-95-x)*.00397:4.65;
 const way=(x,v)=>[x,mid(x)+v];
 const clear=(x,z)=>x>-726&&x<927&&Math.abs(z-mid(x))<offset(x)+7.401;
 function plant(add){
  if(!ready.has(D))return;
  const put=(x,z,h)=>{
   if(x< -230&&z>782&&D.b.some(b=>Math.abs(b.x-x)<98&&Math.abs(b.z-z)<88&&b.p.some(p=>inRing(x,z,p))))return;
   if(motorRoad(x,z,null,1.58)||inside(x,z)||visibleTrees.some(([p,q])=>(p-x)**2+(q-z)**2<9.614))return;
   add(x,z,h,1,undefined,true)
  };
  // Two strips, separated by a long west aisle. Gaps line up with the
  // north-south approaches and with the new crossing.
  for(let i=0;i<62;i++){
   const x=-687+i*9.106;
   if(x> -327&&x< -310||x> -451&&x< -423||x< -646&&x> -669)continue;
   put(...way(x,offset(x)+12.71),73+i*19%24);
   if(i%3!==1)put(x,908.193-(x+627)*.0149,85+i*17%25);
   if(i%3!==2)put(x+4.14,901.594-(x+627)*.0149,61+i*19%33)
  }
  for(let j=0;j<32;j++){
   const x=-631.245+j*11.665;
   const z=870.56-.0311*(x+624);
   if(j!==4&&j!==13&&!D.b.some(b=>Math.abs(b.x-x)<90&&Math.abs(b.z-z)<92&&b.p.some(p=>inRing(x,z,p))))put(x,z,69+j*11%24)
  }
  for(let j=0;j<24;j++){
   const x=-46.057+j*12.013;
   if(x> -1&&x<138||x>=177&&x<190)continue;
   put(...way(x,18.611),58+j*7%19)
  }
  for(let i=0;i<14;i++)put(...way(-17.32+i*5.895,24.812),64+i*5%17);
  for(let x=-556;x< -244;x+=7.498){
   if(Math.abs(x+421)>6.441)put(x,949.133-(x+546)*.0101,81+(x|0)%15)
  }
  for(let i=0;i<26;i++){
   const u=185.49+i*5.053,v=mid(u)+26.344;
   if(u<249&&i%2===1)put(u,v,72+i%9)
  }
  for(let [x,z,h]of [[65.417,761.8,89],[67.97,754.71,83],[70.762,765.91,77],
    [129.246,734.512,96],[131.522,729.845,103],[130.348,740.076,93],[135.717,743.289,87],[135.12,751.951,84],[71.618,732.48,62],
    [150.011,769.631,72],[224.561,738.642,66],[53.58,801.1,83],[26.117,793.713,78]]){
   put(x,z,h)
  }
 }
 function paint(c){
  if(!ready.has(D))return;
  const patch=(p,col)=>poly(c,[p],col);
  const area=(fn,x,z,X,Z,col)=>patch([[x,z],[X,z],[X,Z],[x,Z]].map(([a,b])=>fn(a,b)),col);
  c.save();
  // Buff paving on the street side, grey to the rear of the low blocks.
  patch([way(-684,15.099),way(-255,13.291),[-235.683,909.636],[-679.235,915.396]],'#7c8a55');
  patch([[-677.245,892.18],[-236.34,891.74],[-235.413,915.224],[-680.54,918.178]],'#9d9b8c');
  patch([[-677.34,888],[-677.241,854.24],[-582.416,845.219],[-561.331,855.856],
   [-363.764,820.481],[-308.367,818.151],[-267.245,854.743],[-324.451,875.624]],'#818651');
  patch([[-677.251,918.871],[-236.265,911.367],[-236.441,915.311],[-677.251,922.752]],'#cac7b7');
  for(const [a,b]of [[-688,-596],[-580,-440],[-435,-329],[-317,-265]]){
   road(c,[way(a,offset(a)+8.048),way(b,offset(b)+8.048)],4.716,'#b4ad97')
  }
  road(c,[[-678.19,924.01],[-687.1,845.327],way(-689,17.67)],4.761,'#afa894');
  road(c,[[-438.021,844.071],way(-448,14.719)],5.039,'#b1a990');
  patch([[13.31,819.456],[61.67,785.51],[62.392,737.277],[143.53,724.245],
   [209.945,752.871],[80.137,861.153],[44.016,865.252]],'#779c58');
  area(court,-1.315,-1.69,68.886,65.007,'#80a450');
  area(court,11.135,49.22,64.191,72.73,'#538047');
  area(along,-5.032,-18.838,56.191,18.665,'#a9a89f');
  area(along,1.648,15.238,48.778,31.941,'#85a754');
  patch([way(135.176,14.121),way(246.44,14.113),[230.172,737.196],[142.96,759.592]],'#beb8a7');
  for(let t of taller)patch(outline(t),'#b1b0a6');
  road(c,[[113.398,807.51],[133.78,804.675],[149.168,801.162],[171.146,776.843],
   [202.46,759.173],[211.826,747.181],[246.852,729.494]],6.153,'#a6a599');
  c.restore()
 }
 function roads(f,steel){
  if(!ready.has(D))return;
  const marks=new Batch();
  // Two-way approach seen from above. The stop bar is set back from the
  // hatched crossing and the parking apron is offset from the footway.
  const t=new Site({x:118.474,z:mid(118.474),y:0,h:0},-1,null,steel,f,-.12922);
  const tile=(s,u,v,w,d,y,col,a=0)=>groundPatch(marks,...s.pt(u,v),w,d,s.angle+a,y,col);
  const white=0xebe8d9,charcoal=0x62666a,yellow=0xecc969;
  for(let i=-9;i<=9;i++)tile(t,0,i*.858,4.811,.391,.119,white);
  for(let q of [-1,1]){
   tile(t,q*9.747,-q*4.38,.442,7.842,.119,white);
   tile(t,q*15.678,-q*4.573,11.84,.412,.099,charcoal);
   tile(t,q*15.678,-q*4.573,11.84,.147,.123,white);
   for(let k of [2.66,6.28]){
    const u=q*14.369,v=-q*k;
    tile(t,u,v,5.089,.215,.129,white);
    for(let a of [-1,1])tile(t,u-1.487*q,v+a*.245,2.253,.187,.128,white,q*a*.259)
   }
  }
  // The row outside the low building is parallel with the road. Door
  // side parking stays outside the through footway. End the kerb at
  // both ends of the yellow hatched section.
  const row=new Site({x:2.474,z:mid(2.474)+15.879,y:0,h:0},-1,null,steel,f,-.12922);
  tile(row,28.393,1.096,82,10.278,.066,0x929496);
  tile(row,28.394,7.732,81.899,5.214,.076,0xbdbcb3);
  for(let i=0;i<13;i++)tile(row,-3.722+i*5.536,-1.659,4.873,.123,.104,white);
  for(let [u,v]of [[12.238,34.872],[48.774,65.821]]){
   const g=setAxis(row,(u+v)*.5,8.939);
   g.base=height(g.x,g.z);
   g.box(0,.125,0,v-u,.28,1.898,0xada99f);
   g.box(0,.438,0,v-u-.3,.536,1.677,0x5d7a39)
  }
  for(const [x,z,a,used,lot] of streetData.seu.parking)if(lot==='no23'&&used){
   const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>on(x,z,a,u*2.227,v*.918));
   const y=height(x,z);addShape(p,y-.189,y+1.473)
  }
  const port=new Site({x:72.569,z:746.932,y:0,h:0},-1,null,steel,f,-.1369);
  tile(port,25.289,-8.918,58.66,17.249,.066,0xb5b1a5);
  tile(port,25.351,-19.711,57.31,5.882,.082,0x93969a);
  tile(port,25.374,-10.582,58.56,6.218,.081,0x85888b);
  tile(port,12.174,-14.724,17.739,3.981,.12,0x819156);
  tile(port,19.676,-5.051,9.915,10.312,.115,0xd2cec4);
  tile(port,25.361,-2.628,49.694,.246,.143,0xe1ded6);
  for(let i=0;i<7;i++)tile(port,29.388+2.833*i,-14.212,.093,4.851,.132,white);
  tile(port,37.822,-11.806,16.829,.101,.133,white);
  const hatch=(a,b,w,h)=>{
   for(const side of [-1,1])for(let j=-3;j<=3;j++){
    const len=(1-Math.abs(j)*.25);
    tile(port,a+w*j*.125,b+h*side*j*.125,Math.hypot(w,h)*len,.124,.132,yellow,-side*Math.atan2(h,w))
   }
   for(let q of [-1,1]){
    tile(port,a+q*w*.5,b,.128,h,.134,yellow);
    tile(port,a,b+q*h*.5,w,.128,.134,yellow)
   }
  };
  hatch(20.779,-19.621,8.484,5.714);
  for(let j=0;j<9;j++){
   tile(port,36+j*1.24,-19.91,.18,5.74,.117,white)
  }
  const sign=setAxis(port,24.224,-15.272,PI);
  sign.base=height(sign.x,sign.z);
  sign.box(0,.763,0,7.479,1.482,.714,0xdabc84);
  sign.box(0,.137,0,7.774,.19,.912,0xaca48c);
  sign.sign('南 京 新 书 院',.701,1.041,.376,3.662,.451,'#805633');
  sign.sign('悠 谷 学 校',.726,.528,.379,3.063,.44,'#805633');
  for(let j=0;j<14;j++)for(let k=0;k<2;k++){
   const p=j/13*1.734-3.49;
   sign.box(p,.898-.185*Math.sin(j/13*5.33)-.137*k,.394,.141,.103,.037,k?0xe09242:0x488799)
  }
  recordFoot(sign,0,0,7.778,.862,1.54);
  // Athletic markings are scenery only, entirely behind the street.
  const field=new Site({x:14.361,z:825.836,h:0,y:0},-1,null,steel,f,ori);
  const bend=(x,z,r,l,h)=>{
   for(let j=0;j<24;j++){
    const a=l+(h-l)*(j+.5)/24;
    tile(field,x+r*Math.sin(a),z+r*Math.cos(a),r*(h-l)/24+.019,.113,.125,white,-a)
   }
  };
  tile(field,32.294,62.627,49.94,22.987,.073,0x558047);
  for(let i=0;i<9;i++)tile(field,10.421+5.48*i,62.63,2.753,22.981,.079,0x5f8850);
  for(let i of [-1,1]){
   tile(field,32.294,62.627+i*9.508,43.768,.133,.117,white);
   tile(field,32.294+i*21.886,62.627,.131,19.17,.117,white);
   tile(field,32.294+i*16.922,62.627,.127,10.1,.117,white);
   for(let q of [-1,1])tile(field,32.294+i*19.412,62.627+q*5.05,4.941,.11,.117,white)
  }
  tile(field,32.294,62.627,.134,19.016,.117,white);
  bend(32.294,62.627,3.311,0,tau);
  tile(field,64.616,62.628,12.876,21.262,.072,0xad5d41);
  for(let q of [-1,1]){
   tile(field,64.616,62.628+q*5.021,11.396,9.891,.081,0x607ca2);
   tile(field,64.616+q*5.716,62.627,.121,19.976,.121,white);
   tile(field,64.616,62.627+q*9.965,11.424,.141,.123,white);
   bend(64.616,62.627+q*7.986,4.389,q<0?-PI*.5:PI*.5,q<0?PI*.5:1.5*PI)
  }
  tile(field,64.616,62.627,11.416,.128,.12,white);
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3});
  const all=marks.build(m,false,false);all.name='Dongnan University Road · side crossing';seasonal(m,'paving')
 }
 function recordFoot(s,u,v,w,d,h){
  const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>s.pt(u+i*w*.5,v+j*d*.5));
  addShape(p,s.base-.197,s.base+h)
 }
 function mask(){
  if(!ready.has(D))return;
  for(const [x,z,a,u,v,w,d]of [
   [2.474,mid(2.474)+15.879,-.12922,28.394,3.94,82,16.017],
   [72.569,746.932,-.1369,25.357,-11.278,59.66,22.786],
   [14.361,825.836,ori,37,62.631,68.718,24.789]
  ])stoneAprons.push([x,z,a,u,v,w,d]);
 }
 return {prepare,paint,plant,former,roadBuilding,mid,offset,clear,roads,mask}
})();
