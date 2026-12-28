'use strict';
// The divided ring uses two independent one-way centrelines. Measure lay-bys
// from those lines so no station can displace the car graph or the buildings.
// X/Z are local metres. The four pairs are visible in the overhead views.
// Other stops only have street furniture. No service timetable is simulated.
const SEULoop=(()=>{
 const plans=new WeakMap();
 const westCorner=[-649.87,86.912,-.06137],gymCorner=[413.376,20.111,-.0659];
 function apron(x,z,b=0){
  if(D.k!=='seu')return false;
  if(Math.abs(x+650)<41&&Math.abs(z-87)<37){
   const u=Math.abs((x+649.87)*.9981-(z-86.912)*.06133),v=Math.abs((z-86.912)*.9981+(x+649.87)*.06133);
   return u+v<38.37+1.414*b&&u<32.4+b&&v<29.8+b
  }
  if(Math.abs(x-413)<19+b&&Math.abs(z-20)<21+b){
   const u=(x-413.376)*.9978-(z-20.111)*.06585,v=Math.abs((z-20.111)*.9978+(x-413.376)*.06585);
   return u> -16.1-b&&u<8.64+b&&v<15.062+b
  }
  return false
 }
 const circles=[[256,371.423,466.888],[260,296.593,-501.312]];
 const pairs=[[355,349],[354,356],[90,353],[94,343,342],[346,342],[321,590,229],[467,360]];
 const stops=[
  ['图书馆北（中央大道）',360,0,-162.8],
  ['文科大楼北',360,0,-399.6],
  ['西门（纪忠楼）',355,1,151.4,3.758,7.7,12.6],
  ['橘园',355,1,441.7],
  ['行政楼',94,0,-304.4,3.69,7.4,12.9],
  ['电工电子中心',94,0,21.92,3.612,7.52,12.23],
  ['梅园',590,1,232.44,3.739,7.6,12.1],
  ['体育馆西',590,1,38.4],
  ['教八站',229,1,-186.4],
  ['北门站',259,1,-621.2],
  ['东北门',592,0,816.2],
  // Return side. Use seats to indicate the opposite stop, per the
  // 2015 boarding instructions. In particular the bays are staggered.
  ['西门（纪忠楼）',349,1,174,3.662,7.67,12.1],
  ['行政楼',343,0,-304.4,3.69,7.4,12.9],
  ['电工电子中心',342,0,95.4,3.693,7.52,12.21],
  ['梅园',321,1,268.8,3.651,7.542,12.131],
  ['北门转盘（西南角）',467,0,249.55]
 ];
 function centre(ps,axis,value){
  for(let j=1;j<ps.length;j++){
   const a=ps[j-1],b=ps[j],t=(value-a[axis])/(b[axis]-a[axis]);
   if(t>=0&&t<=1){
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);
    return {x:a[0]+dx*t,z:a[1]+dz*t,c:dx/l,s:dz/l}
   }
  }
 }
 function prepare(d,info){
  if(plans.has(d)||d.k!=='seu'||d.roads[355]?.[4]!=='两江西路')return;
  const platforms=[],signs=new Map();
  for(const i of new Set(pairs.flat())){
   const ps=d.roads[i][2];
   if(!info.has(ps))info.set(ps,{i,active:true,one:1,name:d.roads[i][4],asphalt:'seuDivided'});
   info.get(ps).ring=true
  }
  for(const [i]of circles){
   const ps=d.roads[i][2];
   info.set(ps,{i,active:true,one:1,name:'',asphalt:'seuEmpty',circle:true})
  }
  for(const [j,[name,i,axis,k,depth=0,half=5,taper=1]]of stops.entries()){
   const [mode,width,ps]=d.roads[i],point=centre(ps,axis,k);
   if(!point||mode!=='road')continue;
   const {x,z,c,s}=point,r=width*.5,station={...point,name,i,depth,half,taper,r,board:j<11};
   station.pt=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
   platforms.push(station);
   if(info.has(ps))info.get(ps).station=true;
   if(depth)for(const id of i===342?[342,343]:[i]){
    const meta=info.get(d.roads[id][2]);
    (meta.bays??=[]).push(station)
   }
   if(!station.board)continue;
   const [u,v]=station.pt(2.038,r+depth+1.733);
   let marker=d.markers.find(m=>m[0]==='bus'&&m[3]===name);
   if(marker){marker[1]=u;marker[2]=v}
   else{marker=['bus',u,v,name];d.markers.push(marker)}
   signs.set(marker,station)
  }
  const edges=[];
  for(const i of [94,343,342,346,321,590,355,349]){
   const ps=d.roads[i][2],bays=info.get(ps).bays;
   for(let j=1;j<ps.length;j++){
    const [x,z]=ps[j-1],[X,Z]=ps[j],l=Math.hypot(X-x,Z-z);
    if(l>.01)edges.push({x,z,l,c:(X-x)/l,s:(Z-z)/l,bays,i,ps})
   }
  }
  plans.set(d,{platforms,signs,edges});
  if(typeof addresses!=='undefined')addresses.delete('seu');
  if(typeof finder!=='undefined')finder.delete('seu')
 }
 function shift(bays,x,z){
  let m=0;
  for(const p of bays){
   const along=Math.abs((x-p.x)*p.c+(z-p.z)*p.s);
   m=Math.max(m,p.depth*Math.min(1,(p.half+p.taper-along)/p.taper))
  }
  return m
 }
 function insideIsland(x,z,margin=0){
  return D.k==='seu'&&circles.some(([,u,v])=>(x-u)**2+(z-v)**2<(28.23+margin)**2)
 }
 function reserve(x,z,margin=0){
  if(D.k!=='seu')return false;
  if(apron(x,z,margin+.47))return true;
  for(const p of plans.get(D)?.platforms||[]){
   const a=x-p.x,b=z-p.z;
   if(Math.abs(a)>29+margin||Math.abs(b)>29+margin)continue;
   const u=Math.abs(a*p.c+b*p.s),v=b*p.c-a*p.s;
   if(v<p.r-.69||u>p.half+p.taper+margin)continue;
   const width=p.depth*Math.min(1,(p.half+p.taper+margin-u)/p.taper);
   if(v<p.r+width+(u<5.52+margin?3.12:1.32)+margin)return true
  }
  return false
 }
 function station(marker){return D.k==='seu'&&plans.get(D)?.signs.get(marker)}
 function platforms(d=D){return plans.get(d)?.platforms||[]}
 function furniture(f){
  for(const p of platforms()){
   const {s,c,pt,r,depth}=p,v=r+depth+1.781,a=Math.atan2(s,c),dark=0x46545a;
   const [x,z]=pt(-.6,v),y=height(x,z);
   const site=new Site({x,z,h:0,y},-1,null,null,f,a);
   const block=(o,dx,dz,top)=>addShape([[-dx,-dz],[dx,-dz],[dx,dz],[-dx,dz]].map(t=>o.pt(...t)),o.base-.057,o.base+top);
   block(site,1.161,.251,1.072);
   // Leave the continuous footway open in front of the slatted seat.
   for(const n of [-1,1]){
    site.box(n*.894,.287,0,.113,.564,.512,dark);
    site.box(n*.894,.697,.203,.094,.752,.079,dark)
   }
   for(let u=-2;u<=2;u++)site.box(0,.574,u*.101,2.334,.052,.088,u%2?0xa47555:0xaf825d);
   for(let j=0;j<3;j++)site.box(0,.777+j*.119,.141,2.336,.089,.057,j===1?0xaa7b59:0xb68960);
   if(!p.board)continue;
   const [u,w]=pt(2.038,v-.048),base=height(u,w);
   const m=new Site({x:u,z:w,h:0,y:base},-1,null,null,f,a);
   block(m,.273,.106,2.652);
   m.post(0,1.278,0,.079,2.698,0x8e9b9a);
   m.post(0,.257,0,.126,.545,0x626f73);
   m.box(0,2.464,0,2.419,.417,.143,0xd4d7cd);
   m.box(0,1.6,0,.648,1.081,.16,0x395d73);
   for(const q of [-1,1]){
    m.box(0,1.564,q*.086,.581,.947,.022,0xe3e2d4);
    m.box(0,1.876,q*.101,.472,.172,.012,0x527789);
    m.box(-.195*q,1.427,q*.102,.024,.531,.012,0x356d75);
    for(let k=0;k<6;k++){
     m.box(-.195*q,1.18+k*.095,q*.107,.044,.043,.012,0xa84035);
     m.box(.066*q,1.18+k*.095,q*.107,k%2?.314:.279,.019,.01,0x697378)
    }
   }
   queueStreetSign(u,w,-a,p.name,true,base+2.464);
   Object.assign(streetPlates.at(-1),{width:2.366,shuttle:true})
  }
 }

 // Each centre strip is clipped to both carriageways. There is no constant
 // offset that works for all four bends, bridge merges and service roads.
 function gap(x,z){
  return Math.abs(x+649.9)<16&&Math.abs(z-86.9)<34.27||
   Math.abs(x-414)<17&&(Math.abs(z-20.1)<26.37||Math.abs(z-118.3)<21.42)||
   Math.abs(x+106)<50.2&&Math.abs(z-518)<9||
   Math.abs(x+349)<12.8&&Math.abs(z-533)<9||
   Math.abs(x+642)<12&&Math.abs(z-212)<13.6||
   Math.abs(x+630)<11&&Math.abs(z-379)<9.4||insideIsland(x,z,4.67)
 }
 function secondWalk(i,x,z){
  if(i===94)return x>-251&&x<349;
  if(i===346||i===342||i===343)return x>-438&&x<335;
  if(i===321||i===590)return z>156&&z<426;
  if(i===355||i===349)return z>111&&z<218;
  return false
 }
 function median(mk){
  if(!plans.has(D))return;
  const b=mk('curb'),white=0xcac7b8;
  for(const [i,...mates]of pairs){
   const road=D.roads[i],track=segments(road[2]);
   const opposite=mates.flatMap(j=>segments(D.roads[j][2]).out);
   function section(t){
    const [x,z,a]=track.at(t),u=-Math.sin(a),v=-Math.cos(a);
    let dist=Infinity;
    for(const q of opposite){
     const k=clamp((x-q.x)*q.c+(z-q.z)*q.s,0,q.l);
     const dx=q.x+k*q.c-x,dz=q.z+k*q.s-z,h=u*dx+v*dz;
     if(h>0&&h<dist&&Math.abs(dx*v-dz*u)<2.46)dist=h
    }
    if(dist<6.965||dist>12.11)return;
    const m=x+u*dist*.5,n=z+v*dist*.5;
    // Some lines converge to almost 7 m. A narrow raised kerb is
    // still visible here. Only intersecting roads interrupt the island.
    const margin=Math.min(.217,(dist-7)*.5-.092);
    if(motorRoad(m,n,null,margin)||Liangjiang.near(m,n,.074)||gap(m,n))return;
    const width=Math.max(.768,dist-6.961);
    const at=(p,h)=>{
     const X=m+p*u,Z=n+p*v;
     return [X,height(X,Z)+h,Z]
    };
    const e=width*.5,f=e-.146;
    return [at(-e,.037),at(-e,.201),at(-f,.201),at(-f,.178),at(f,.178),at(f,.201),at(e,.201),at(e,.037)]
   }
   const cap=s=>b.quad(s[0],s[1],s[6],s[7],white);
   let prev=null;
   const n=Math.ceil(track.length/2.132);
   for(let j=0;j<=n;j++){
    const s=section(track.length*j/n);
    if(s&&prev){
     for(let k=0;k<7;k++){
      const color=k===3?[0x52683c,0x596d41,0x53663b,0x59693d,0x526a3b][j%5]:k===1||k===5?white:0x9f9d90;
      b.quad(prev[k],s[k],s[k+1],prev[k+1],color)
     }
    }else if(s||prev)cap(s||prev);
    prev=s
   }
   if(prev)cap(prev)
  }
 }
 // Four rays on the north island, three unequal crescent beds in the
 // south. Share the clipped-hedge material with the gym approach.
 function gardens(f,stone,green,globes){
  if(!plans.has(D))return;
  for(const [i,x,z]of circles){
   const north=i===260,R=north?15.41:15.13;
   const polar=(r,a)=>[x+r*Math.cos(a),z+r*Math.sin(a)];
   const v=(r,a,h)=>{
    const [u,w]=polar(r,a);
    return [u,height(u,w)+h,w]
   };
   function band(inner,outer,y,h,col,from=0,to=tau,leaf=false){
    const n=Math.ceil((to-from)*Math.max(inner,outer)*.913);
    for(let j=0;j<n;j++){
     const a=lerp(from,to,j/n),b=lerp(from,to,(j+1)/n);
     const c=new T.Color(col).multiplyScalar(.926+.126*rand());
     (leaf?green:stone).quad(v(inner,a,y),v(inner,b,y),v(outer,b,h),v(outer,a,h),c,1.273,Math.hypot(outer-inner,h-y))
    }
   }
   function edge(r,h,from,to){
    band(r,r,.056,h,0x998f81,from,to);
    band(r,r+.208,h,h,0xd6d0bd,from,to);
    band(r+.208,r+.208,h,.049,0x9a998e,from,to)
   }
   function hedge(r,R,H,c,from=0,to=tau){
    band(r,r+.083,.19,H-.101,c,from,to,true);
    band(r+.083,r+.241,H-.101,H,c,from,to,true);
    band(r+.241,R-.171,H,H,c,from,to,true);
    band(R-.171,R-.03,H,H-.102,c,from,to,true);
    band(R-.03,R,H-.102,.18,c,from,to,true);
    if(to-from<tau)for(const a of [from,to])green.quad(v(r,a,.201),v(r+.122,a,H),v(R-.045,a,H),v(R,a,.201),c,R-r,H)
   }
   function ball(r,a,d,h,c,b){
    const [u,w]=polar(r,a);
    globes.push([u,height(u,w)+b,w,d,h,d*(.92+rand()*.158),c,rand()*tau])
   }
   // Asphalt extends under the annular carriageway to avoid uncovered
   // wedges where the original polyline changes curvature.
   edge(R,.231);
   if(north){
    band(.01,15.42,.18,.188,0x50623b);
    hedge(.42,5.919,.72,0x547b45);
    hedge(6.11,6.907,.956,0x33603f);
    for(let j=0;j<4;j++){
     const a=-.281+j*PI/2;
     hedge(6.98,13.28,.484,0x88a859,a+.051,a+PI*.5-.051);
     hedge(13.33,13.979,.614,0x426431,a+.027,a+PI*.5-.027);
     const S=new Site({x,z,y:height(x,z),h:0},-1,null,null,f,a);
     for(let k=0;k<7;k++)ball(6.851+k*.984,a,.754,.643,0x3e673c,.559);
     S.box(10.042,.29,0,7.16,.401,.861,0x475b39)
    }
    for(let j=0;j<18;j++)ball(5.04,tau*j/18,.964,.66,0x4c743a,.62)
   }else{
    band(.01,15.21,.149,.18,0xd5cbb5);
    for(let j=0;j<5;j++)band(12.01+.61*j,12.037+.61*j,.192,.192,0x9e988c);
    edge(11.719,.264);edge(5.631,.292);
    band(.03,5.62,.251,.255,0x49522f);
    hedge(.274,5.536,.711,0x557e41);
    const breaks=[-1.448,1.389,3.012,tau-1.448];
    for(let j=0;j<3;j++){
     const a=breaks[j]+.066,b=breaks[j+1]-.066;
     edge(7.458,.323,a,b);
     hedge(7.711,8.556,.738,0x657940,a,b);
     hedge(8.579,10.466,.591,0x86a456,a,b);
     hedge(10.471,11.657,.937,0x3b6837,a,b);
     for(let k=0;k<Math.floor((b-a)*6.68);k++){
      ball(9.261,a+.057+k*.149,.803,.556,k%3?0x688c43:0x8c9e53,.658)
     }
     for(const q of [a,b])f.bar(polar(7.55,q),polar(11.788,q),v(9.611,q,.237)[1],.173,.222,0xc1b8a8)
    }
   }
   // Low central crown with a visible root and an open outer kerb.
   const ground=height(x,z),top=north?3.487:3.03;
   f.post(x,ground+1.345,z,.196,2.645,0x5b5142);
   for(let j=0;j<7;j++){
    const a=tau*j/7;
    ball(1.612,a,2.056,1.392+rand()*.398,j%2?0x436a3b:0x496a38,top-.451+rand()*.292)
   }
   ball(.05,0,2.636,1.952,0x547944,top+.425)
  }
 }
 function surface(mk){
  if(!plans.has(D))return;
  const asphalt=mk('seuEmpty'),curb=mk('curb');
  // The west gate road flares into a large junction. At the gym the
  // east side ends against the steps, without a fourth traffic arm.
  function point(x,z,h){return [x,height(x,z)+h,z]}
  for(const [origin,outline]of [
   [westCorner,[[0,-29.87],[8.5,-29.87],[22.63,-15.74],[32.42,-5.95],[32.42,5.95],[8.5,29.87],[0,29.87]]],
   [gymCorner,[[-8.46,-15.07],[8.46,-15.07],[8.46,15.07],[-8.46,15.07]]]
  ]){
   const [x,z,a]=origin,s=new Site({x,z,y:0,h:0},-1,null,null,null,a);
   const west=origin===westCorner;
   for(let j=1;j<outline.length;j++){
    const [u,v]=outline[j-1],[w,t]=outline[j];
    if(v===t)continue;
    const width=west?u*2:24.49,rows=Math.ceil((t-v)/1.734),n=Math.max(4,Math.ceil(width/3.2));
    const pt=(k,r)=>{
     const m=lerp(u,w,k/rows),z=lerp(v,t,k/rows);
     return point(...s.pt(lerp(west?-m:-16.03,m,r/n),z),.085)
    };
    for(let k=0;k<rows;k++)for(let r=0;r<n;r++)asphalt.quad(pt(k,r),pt(k+1,r),pt(k+1,r+1),pt(k,r+1),0xffffff);
    if(!west||u===w)continue;
    for(const q of [-1,1]){
     const at=(r,h,d)=>{
      const c=Math.sign(v)*.7071;
      return point(...s.pt(q*(lerp(u,w,r)+.7071*d),lerp(v,t,r)+c*d),h)
     };
     for(let k=0;k<rows;k++){
      const a=k/rows,b=(k+1)/rows;
      curb.quad(at(a,.037,0),at(b,.037,0),at(b,.177,0),at(a,.177,0),0x8e877b);
      curb.quad(at(a,.177,0),at(b,.177,0),at(b,.177,.191),at(a,.177,.191),0xdcd5c5);
      mk('seuWalk').quad(at(a,.152,.191),at(b,.152,.191),at(b,.152,2.164),at(a,.152,2.164),0xffffff,1,.472)
     }
    }
   }
  }
  for(const [i,x,z]of circles){
   const at=(r,a,h)=>point(x+r*Math.cos(a),z+r*Math.sin(a),h);
   for(let k=0;k<112;k++){
    const a=k*tau/112,b=(k+1)*tau/112;
    const r=i===260?15.559:15.203;
    for(let j=0;j<4;j++){
     const u=r+j*1.53;
     asphalt.quad(at(u,a,.048),at(u,b,.048),at(u+1.531,b,.048),at(u+1.531,a,.048),0xffffff)
    }
    curb.quad(at(r+.227,a,.097),at(r+.227,b,.097),at(r+.36,b,.097),at(r+.36,a,.097),0xdfdfcf)
   }
  }
 }
 // Crossings and arrows use the tangents of the incoming streets.
 function paint(marks,touched){
  const ivory=0xe1e1d6;
  function pt([x,z,a],u,v,h=.122){
   const X=x+u*Math.cos(a)-v*Math.sin(a),Z=z+v*Math.cos(a)+u*Math.sin(a);
   return [X,height(X,Z)+h,Z]
  }
  function rect(s,x,z,w,d,c=ivory,r=.122){
   const [u,y,v]=pt(s,x,z,r);
   groundPatch(marks,u,v,w,d,s[2],r,c)
  }
  function zebra(s,x,z,w,rot=0,depth=3.73){
   const [X,y,Z]=pt(s,x,z),m=[X,Z,s[2]+rot];
   const n=Math.floor(w/.817);
   for(let i=0;i<n;i++)rect(m,0,w*((i+.5)/n-.5),depth,.414);
   touched.push([X,Z])
  }
  function arrow(s,x,z,q=1){
   rect(s,x-.491*q,z,2.57,.178);
   marks.tri(pt(s,x+.603*q,z-.501),pt(s,x+2.183*q,z),pt(s,x+.603*q,z+.501),ivory)
  }
  for(const q of [-1,1]){
   zebra(westCorner,30.61*q,0,11.24);
   zebra(westCorner,0,27.95*q,16.515,PI*.5);
   rect(westCorner,-34.02*q,1.68*q,.201,3.167);
   rect(westCorner,-4.892*q,-31.744*q,6.61,.189);
   const [x,y,z]=pt(westCorner,-4.82*q,-42.52*q);
   arrow([x,z,westCorner[2]+q*PI*.5],0,-1.677);
   arrow([x,z,westCorner[2]+q*PI*.5],0,1.677);
   zebra(gymCorner,0,12.616*q,16.39,PI*.5);
   rect(gymCorner,-4.83*q,-18.185*q,6.672,.188);
   const [A,B,C]=pt(gymCorner,-4.83*q,-28.875*q);
   arrow([A,C,gymCorner[2]+q*PI*.5],0,-1.767);
   arrow([A,C,gymCorner[2]+q*PI*.5],0,1.656)
  }
  zebra(gymCorner,-13.328,0,19.618,0,4.522);
  // The strip across Central Avenue is paved flush. Preserve all the
  // existing lane paths and the continuous pedestrian axis.
  const court=[-106.76,517.387,-.06493];
  rect(court,0,0,46.725,3.08,0xaaa28f,.093);
  for(let u=-43;u<=43;u++)rect(court,u*.52,0,.456,2.94,u%2?0xd4cbb7:0xd1c8b4,.097);
  for(const q of [-1,1]){
   rect(court,0,q*1.732,46.76,.144);
   zebra(court,q*47.183,0,14.804);
   zebra([-348.729,533.019,-.067],9.66*q,0,15.62);
   zebra([419.44,118.185,-.064],0,14.26*q,16.551,PI*.5)
  }
  // Secondary junctions and roundabout approach lines.
  for(const [x,z,a,w]of [
   [-641.911,222.119,-.061,15.382],[-651.846,212.73,1.51,8.58],
   [-629.331,385.929,-.221,15.521],
   [376.418,433.575,.145,15.999],[339.396,471.409,1.425,16.166],[373.64,498.306,-.068,7.72],
   [288.38,-531.996,-.259,9.102],[304.773,-471.026,-.254,14.711],
   [326.818,-509.184,1.347,9.593],[265.878,-492.677,1.301,16.663]
  ])zebra([x,z,a],0,0,w,PI*.5);
 }
 function setback(x,z){
  if(!plans.has(D))return false;
  if(z<69||z>564||x<-682||x>446)return false;
  for(const e of plans.get(D).edges){
   const u=x-e.x,v=z-e.z,d=u*e.c+v*e.s;
   if(d<0||d>e.l)continue;
   const o=v*e.c-u*e.s;
   if(o<3.15||o>14.46)continue;
   const h=o-(e.bays?shift(e.bays,x,z):0);
   if(secondWalk(e.i,x,z)&&(h<6.112||h>6.865&&h<9.643))return true
  }
  return false
 }
 function avenue(add){
  if(!plans.has(D))return;
  const free=manualPlantingClear(),near=new Set();
  const key=(x,z)=>Math.round(x*.471)*4096+Math.round(z*.471);
  function occupy(x,z){
   let n=key(x,z);
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)near.add(n+i*4096+j)
  }
  for(const [x,z]of visibleTrees)occupy(x,z);
  for(const e of plans.get(D).edges){
   const n=Math.round(e.l/8.572);
   for(let j=0;j<n;j++){
    const d=(j+.5)*e.l/n,a=e.x+e.c*d,b=e.z+e.s*d;
    if(!secondWalk(e.i,a,b))continue;
    const r=6.478+(e.bays?shift(e.bays,a,b):0),x=a-r*e.s,z=b+r*e.c;
    if(near.has(key(x,z))||!free([x,z])||motorRoad(x,z,e.ps,2.22)||reserve(x,z,1.74)||insideIsland(x,z,5.5))continue;
    if(localHits(x,z).length||D.b.some(t=>Math.abs(t.x-x)<146&&Math.abs(t.z-z)<146&&inside(x,z,t.p)))continue;
    if(streetPlates.some(t=>(t.x-x)**2+(t.z-z)**2<14.91))continue;
    add(x,z,78+12*Math.sin(d*.437),1);occupy(x,z)
   }
  }
 }
 return {prepare,setback,avenue,paint,surface,apron,secondWalk,gardens,insideIsland,platforms,station,shift,reserve,furniture,median}
})();
