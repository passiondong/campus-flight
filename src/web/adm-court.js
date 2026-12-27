'use strict';
// School of Art, Design & Media, NTU. Floor datum is the base of the
// existing curved roofs. Control points come from the published landscape
// plan and the 2026 ADM aerial. Distances and heights are approximations.
const AdmCourt=(()=>{
 const prepared=new WeakSet();
 const jets=Array.from({length:18},()=>new T.Vector2());
 const x0=100.2,z0=-99.6;
 const granite=0xc4b69e,steel=0x8f9999,zinc=0x5b6361,porcelain=0xe3d5be,pewter=0x5a6262;
 const H=-.18,pond=-.442;
 const path=(p,n,closed=false,tension=.408)=>{
  const c=new T.CatmullRomCurve3(p.map(([x,z])=>new V(x,0,z)),closed,'catmullrom',tension);
  return Array.from({length:n+Number(!closed)},(_,j)=>{let a=c.getPoint(j/n);return [a.x,a.z]})
 };
 const left=[[-3.982,-2.395],[-1.381,.907],[2.389,5.126],[1.518,11.926],[.822,16.18]];
 const lower=[[.822,16.18],[5.259,15.529],[9.923,13.906],[14.717,12.208],[18.91,10.355],[22.722,7.653],[27.546,3.033],[31.063,-1.589],[33.538,-6.376],[35.435,-13.484]];
 const right=[[35.435,-13.484],[34.638,-13.829],[32.851,-13.933]];
 const upper=[[32.851,-13.933],[29.591,-14.356],[25.113,-14.223],[16.574,-13.383],[12.494,-14.719],[5.514,-11.591],[.257,-8.281],[-4.561,-4.431],[-3.982,-2.395]];
 const pool=[...path(left,13).slice(0,-1),...path(lower,54).slice(0,-1),...path(right,4).slice(0,-1),...path(upper,51).slice(0,-1)];
 // The narrow second basin runs along the toe of the eastern lawn.
 const facing=[[37.3,-11.16],[38.704,-14.63],[41.829,-14.001],[45.164,-12.783],[48.24,-11.37],[51.211,-9.612],[49.492,-6.121],[46.565,-7.694],[42.768,-9.521],[39.931,-10.398]];
 let level=0;
 function prepare(map){
  if(map.k!=='ntu')return;
  const b=map.b.find(v=>v.id===49968559),area=map.areas.find(v=>v[4]==='ADM reflecting pool');
  if(!b||!area)return;
  // Sample the datum before regrading. Building tops are assigned later,
  // after the terrain, so they cannot supply this value at prepare time.
  const ys=b.p[0].map(([x,z])=>height(x,z));
  const datum=b.admDatum??=lerp(Math.max(height(b.x,b.z),Math.min(...ys)-.6),Math.max(...ys),.55);
  level=datum+pond;
  if(prepared.has(map))return;
  prepared.add(map);
  const world=q=>q.map(([x,z])=>[x+x0,z+z0]);
  area[1]=[world(pool)];area[5]=812;
  if(!map.areas.some(a=>a[4]==='ADM east runnel'))map.areas.push(['water',[world(facing)],'',null,'ADM east runnel',59]);
  // Reconcile the two raised tips, the pool floor and the approach to
  // the roundabout. Lateral falloff is smooth at the existing DEM seam.
  const n=map.g,step=map.r*2/(n-1);
  for(let j=Math.floor((map.r+z0-59)/step);j<=(map.r+z0+58)/step;j++){
   const z=step*j-map.r-z0;
   for(let i=Math.floor((map.r+x0-24)/step);i<=(map.r+x0+128)/step;i++){
    const x=step*i-map.r-x0,k=j*n+i,h=map.ht[k]*.1;
    if(x>=-18&&x<=40&&z>-21&&z<20)map.ht[k]=Math.round(10*Math.min(h,datum-.877));
    const d=Math.hypot((x-78.427)*.884,(z-.811)*.993);
    if(d>=53||x<38)continue;
    const rim=1-clamp((d-18)/35,0,1),r=rim*rim*(3-2*rim);
    const east=2.474+.113*Math.sin(.131*x)+.09*Math.sin(.17*z);
    const limit=clamp((x+z*.661-41.164)*.0351,0,1);
    const lower=Math.min(h,datum-1.23);
    const grade=lerp(lower,datum+east,limit);
    map.ht[k]=Math.round(10*lerp(h,grade,r))
   }
  }
 }
 function clear(x,z){
  return D.k==='ntu'&&x>149&&x<187&&z>-111&&z< -78&&Math.abs((x-170)*.76-(z+99)*.65)<9.72
 }
 function wet(x,z,y){
  if(D.k!=='ntu'||x<81.64||x>152.05||z< -117.29||z> -82.05||y>=level+.071)return false;
  return inRing(x-x0,z-z0,pool)||inRing(x-x0,z-z0,facing)
 }
 function court(s,room){
  const stone=new Batch(),awnings=new Batch(),plants=courtNursery(s);
  const high=(p,y=H)=>s.v(p[0],y,p[1]);
  const mix=(p,q,k=.5)=>p.map((a,i)=>lerp(a,q[i],k));
  // Three connected red joyweed rings on the eastern slope. The NTU
  // Museum records a 41 m span. Sample the same roof triangles as a
  // walker so trunks and the clipped crown stay on the varying gradient.
  function roofGarden(){
   const ring=(cx,cz,r)=>{
    const n=Math.ceil(tau*r/.301),H=(x,z)=>footingAt(...s.pt(x,z),-100)-s.base;
    let prev;
    const at=(angle,R)=>{
     const x=cx+R*Math.cos(angle),z=cz+R*Math.sin(angle);
     return [x,H(x,z),z]
    };
    for(let j=0;j<=n;j++){
     const a=j*tau/n,p=at(a,r),edge=[at(a,r-.272),at(a,r+.272)];
     if(p[1]<.2||edge.some(v=>v[1]<.2)){prev=null;continue}
     const pt=(v,h)=>s.v(v[0],v[1]+h,v[2]);
     if(prev){
      const col=j%5===0?0x551f30:0x562536;
      s.tops.quad(pt(prev[0],.384),pt(prev[1],.384),pt(edge[1],.384),pt(edge[0],.384),col,1,1,s.i);
      for(let k of [0,1])s.tops.quad(pt(prev[k],.11),pt(prev[k],.388),pt(edge[k],.388),pt(edge[k],.11),0x462231,1,1,s.i)
     }
     prev=edge;
     if(j===n)continue;
     const [x,y,z]=p;
     plants.shrub(x,y+.254,z,.427,.242+.021*Math.sin(j*3.443),.373,[0x7f4243,0x60263d,0x853e4f,0x732d44,0x744232][j%5],a*2.391);
     if(j%3===0)brace(s,[x,y,z],[x,y+.214,z],.036,0x563828,4)
    }
   };
   for(let k=-1;k<=1;k++)ring(65.992+14.86*k*Math.cos(.622),-33.87+14.86*k*Math.sin(.622),k?5.24:9.62)
  }
  roofGarden();
  function slab(p,y=H,col=granite,holes=[],low=-1.185){
   const loop=q=>q.map(([x,z])=>new T.Vector2(x,z));
   const ix=T.ShapeUtils.triangulateShape(loop(p),holes.map(loop)),all=[p,...holes].flat();
   for(let t of ix){
    const q=[all[t[0]],all[t[2]],all[t[1]]];
    stone.tri(...q.map(v=>high(v,y)),col,q.flatMap(([x,z])=>[(x-z*.539)/6.233,(z+x*.539)/6.233]),s.i);
    addShape(q.map(a=>s.pt(...a)),s.base+low,s.base+y,()=>s.base+y)
   }
   for(const a of [p,...holes])s.belt(a,a,low,y,0x746d5c);
   if(low>-.76)s.cap(p,low,zinc)
  }
  function edging(p,b,y,d,col=porcelain,k=true){
   for(let i=0;i<p.length-(k?0:1);i++){
    const u=p[i],v=p[(i+1)%p.length];
    if(Math.hypot(u[0]-v[0],u[1]-v[1])<.043)continue;
    s.f.bar(s.pt(...u),s.pt(...v),s.base+y,b,d,col)
   }
  }
  // Two separate banks. Both rings are cut out of the actual deck, so
  // a walker cannot use an invisible platform as a shortcut over the water.
  const fore=[[-21.12,1.74],[-9.69,-12.731],[5.558,-22.3],[17.384,-26.39],[32.368,-27.32],[43.845,-25.277],[56.72,-22.43],[55.584,-9.648],[50.71,-4.817],[38.01,-8.56],[30.518,6.813],[18.188,15.956],[4.12,21.381],[-16.457,18.743],[-20.71,12.536]];
  slab(fore,H,0xcdbea8,[pool,facing],-5.7);
  edging(pool,.142,H-.037,.081);
  edging(facing,.203,H-.033,.103);
  // Two palms on the island and two on the western court, with curved
  // three-course seat walls around the paved performance area.
  const inner=path([[6.786,.417],[7.392,-5.695],[12.448,-8.178],[17.139,-10.374],[20.944,-11.506],[25.591,-12.391],[25.575,-7.463],[24.907,-3.713],[23.31,-.151],[21.559,1.995],[15.221,2.082],[10.762,1.615]],48,true,.265);
  slab(inner,H,0xd6c3aa);
  edging(inner,.245,H-.055,.124);
  for(let q of [.916,.891,.781]){
   const loop=inner.map(p=>mix([15.872,-3.558],p,q));
   edging(loop,q===.781?.231:.066,H+.002,.008,q===.916?0x8e6d56:0xb99975)
  }
  const jet=[];
  let samples=path(lower,216);
  const arc=new T.CatmullRomCurve3(samples.map(q=>new V(q[0],0,q[1])),false,'catmullrom',.497);
  for(let j=0;j<13;j++){
   const t=.064+.0711*j,q=arc.getPointAt(t),d=arc.getTangentAt(t);
   const x=q.x+1.977*d.z,z=q.z-1.977*d.x;
   room.round(x,pond-.062,z,.201,.118,0x697875);
   room.round(x,pond+.032,z,.041,.127,0xd0d2be);
   s.band(x,z,.296,.234,pond+.012,pond+.023,0xbcd1c6,28);
   s.band(x,z,.056,.021,pond+.04,pond+.346+.081*Math.cos(j*1.269),0xd2e2dd,9);
   jet.push([x,z,j*3])
  }
  for(const [i,[x,z]]of [[39.737,-12.68],[42.263,-11.832],[44.862,-10.807],[47.329,-9.635],[49.216,-8.55]].entries()){
   room.round(x,pond-.018,z,.056,.181,0xababa7);
   s.band(x,z,.268,.17,pond+.011,pond+.016,0x92bab2,24);
   jet.push([x,z,i*17+1])
  }
  jet.forEach(([x,z],k)=>jets[k].set(x,z));
  ReflectionCourt.jetMist(s,jet,s.base+pond,.516);
  const border=[[10.001,.274],[9.47,-1.873],[9.856,-4.109],[11.939,-5.15],[15.033,-6.519],[18.177,-7.846],[21.704,-8.861],[22.316,-7.419]];
  // Separate seat banks leave a 2.6 m landing at the stepping stones.
  for(let j=0;j<3;j++){
   for(let run of [border.slice(0,3),[[13.437,-5.876],...border.slice(4)]]){
    const f=p=>mix([15.152,-4.981],p,1+j*.096);
    const u=path(run.map(f),run.length*4),b=path(run.map(q=>mix([15.152,-4.981],f(q),1.103)),run.length*4);
    const pts=[...u,...b.slice().reverse()],h=H+.147*(j+1);
    slab(pts,h,j===0?0xd1bda0:0xe0ceb3,[],H-.036);
    edging(u,.081,h-.013,.034,0xf1ded2,false)
   }
  }
  function planter(x,z,y,k){
   const h=[6.34,5.32,7.042,6.328][k];
   const base=s.ring(x,z,1.119,27);
   s.mass(base,y-.037,.294,0,0xc4a67e,0x4f6a2f);
   edging(base,.144,y+.271,.063,0xdccab4);
   plants.palm(x,y+.237,z,h,1.969+(k%2)*.532,k%2?.234:-.261);
   recordPrism(s,s.ring(x,z,.293,8),y,y+h);
   for(let n=0;n<19;n++){
    const t=n*2.395;
    plants.shrub(x+.714*Math.cos(t),y+.334,z+.714*Math.sin(t),.413,.278,.344,n%3?0x427030:0x759447)
   }
  }
  planter(-2.16,13.924,H,2);planter(-.321,9.877,H,3);
  planter(21.017,.226,H,0);planter(23.94,-5.462,H,1);
  // Broad pale stepping stones are supported individually. The almost
  // invisible collision ribbon bridges only the narrow expansion joints.
  function causeway(){
   const A=[-4.822,-2.262],B=[13.012,-12.952];
   const c=new T.CatmullRomCurve3([A,[.362,-6.349],[5.753,-9.623],B].map(([x,z])=>new V(x,0,z)),false,'catmullrom',.482);
   const p=(t,k)=>{const q=c.getPointAt(t),d=c.getTangentAt(t);return [q.x-k*d.z,q.z+k*d.x]};
   for(let j=0;j<13;j++){
    const t=j/13,u=t+.00252,v=(j+1)/13,w=v-.00253;
    const edge=a=>[p(a,-1.752),p(a,1.752)];
    const y=H+.032+.002*Math.sin(j*2.713);
    slab([...edge(u),...edge(w).reverse()],y,[0xe0cbb2,0xdac8ad,0xd4c1a5,0xd7c3ac][j%4],[],pond-.015);
    const pad=[...edge(t),...edge(v).reverse()];
    addShape(pad.map(a=>s.pt(...a)),s.base+pond,s.base+y,()=>s.base+y);
    if(j===0||j===12)continue;
    const [x,z]=p((t+v)/2,0);room.round(x,pond-.174,z,.418,.414,zinc)
   }
   // The inner steps are wider where the landing touches the island.
   slab([[8.328,-9.004],[12.934,-11.324],[13.114,-7.318],[8.925,-5.204]],H+.011,0xcab59f,[],pond-.015)
  }
  causeway();
  // The real gallery uses a series of short hanging sunshades. Clear
  // panels, a separate fascia, ball joints and fine suspension rods.
  function canopy(curve,a,b,side,doors=0){
   const pairs=curve.filter(t=>t.x>=a&&t.x<=b&&t.z*side<0);
   let prev;
   for(let j=0;j<pairs.length;j++){
    const P=pairs[j],Q=pairs[j+1]||P,M=pairs[j-1]||P;
    let A=Math.atan2(Q.z-M.z,Q.x-M.x),ct=Math.cos(A),st=Math.sin(A);
    const pos=(u,v,h)=>[P.x+u*ct-v*st*side,h,P.z+u*st+v*ct*side];
    const box=(u,v,h,w,g,d,col,part='stone')=>{
     const [x,y,z]=pos(u,v,h);room.part(part,x,y,z,w,g,d,col,-A)
    };
    const anchor=pos(0,.198,5.422),edge=pos(0,2.724,3.391),near=pos(0,.126,3.628);
    brace(s,anchor,edge,.034,0xc1c7c4,6);
    brace(s,edge,near,.052,steel,5);
    box(0,.102,5.422,.163,.127,.146,zinc);
    if(prev){
     const [p,q]=prev;
     awnings.quad(s.v(...p),s.v(...q),s.v(...edge),s.v(...near),0x31506a,1,1,s.i);
     brace(s,q,edge,.053,0x748384,6);brace(s,p,near,.074,zinc,5);
     brace(s,mix(q,p,.538),mix(edge,near,.538),.019,0x73878b,4)
    }
    if(j+1<pairs.length){
     const l=Math.hypot(P.x-Q.x,P.z-Q.z);
     if(doors&&(j+1)%3===0){
      box(.5*l,1.183,3.408,.576,.033,.093,0xffefd2,'lamp')
     }
     if(doors){
      // Narrow, dark aluminium stiles; let the continuous glazing behind
      // the door reflect the court instead of covering it with a solid box.
      box(.5*l,.162,1.581,l-.045,3.182,.063,0x384b52,'glass');
      box(.5*l,.246,3.181,l+.081,.214,.218,0x414946);
      box(.5*l,.275,3.301,l+.092,.033,.237,0x909b9a);
      box(0,.162,1.571,.093,3.522,.176,0x2a3436);
      box(0,.263,1.571,.026,3.472,.021,0x87908c);
      box(.5*l,.253,.974,l+.018,.042,.026,0x6f7879);
      box(.5*l,.186,2.812,l+.056,.077,.126,0x21292a);
      if((j+2)%4<2){
       box(l*.466,.244,1.311,.057,2.86,.097,0x283336);
       for(let k of [.391,.539]){
        box(l*k,.346,1.051,.031,.64,.044,0xb1bdbb);
        for(let y of [.764,1.34])box(l*k,.287,y,.036,.032,.167,0x9ba5a2)
       }
      }
      box(.5*l,.356,H+.021,l+.084,.044,.68,zinc)
     }
    }
    prev=[near,edge]
   }
  }
  canopy(room.wallA,-11.94,3.137,1,1);
  canopy(room.wallA,10.77,29.967,1,1);
  canopy(room.wallB,-8.691,-1.453,-1);
  canopy(room.wallB,1.012,7.473,-1,1);
  canopy(room.wallB,8.607,15.43,-1,1);
  canopy(room.wallB,17.143,23.947,-1,1);
  const shade=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.79,roughness:.163,metalness:.417,envMapIntensity:.879,depthWrite:false});
  shade.name='ADM · glass awnings';awnings.build(shade,false,false);
  // East promenade: three groups of treads separated by level landings.
  // The centre line curves smoothly between both lawn tips.
  const stairs=[[38.836,-19.891],[44.032,-19.329],[49.957,-17.87],[55.229,-15.23],[60.391,-11.71],[64.992,-7.434],[68.371,-2.908],[71.836,2.504]];
  const stairPath=new T.CatmullRomCurve3(stairs.map(([x,z])=>new V(x,0,z)),false,'catmullrom',.454);
  const across=(t,k)=>{
   const p=stairPath.getPointAt(t),q=stairPath.getTangentAt(t);
   return [p.x-q.z*k,p.z+q.x*k]
  };
  const count=96,marks=[19,20,21,22,23,24,44,45,46,47,48,49,69,70,71,72,73,74];
  const stairY=i=>H+.156*marks.filter(k=>i>=k).length;
  const bound=(t,side)=>across(t,side*(4.612+.191*Math.cos(t*5.813)));
  for(let j=0;j<count;j++){
   const f=j/count,g=(j+1)/count,y=stairY(j);
   const p=bound(f,-1),q=bound(f,1),u=bound(g,-1),v=bound(g,1);
   const turn=marks.includes(j);
   slab([p,q,v,u],y,turn?0xc6b59e:0xcebdab,[],-6.72);
   if(turn)edging([p,q],.094,y-.011,.031,0xb4a699,false);
   for(let side of [-1,1]){
    const m=side>0?q:p,n=side>0?v:u;
    if(j<9||side<0&&j>78)continue;
    const at=(pt,h)=>[pt[0],h,pt[1]];
    const g=stairY(j+1);
    brace(s,at(m,y+.906),at(n,g+.906),.039,steel,6);
    if(j%4===1||turn&&j%25===19)brace(s,at(m,y-.093),at(m,y+.9),.047,steel,5);
    if(side>0)for(let h of [.36,.59])brace(s,at(m,y+h),at(n,g+h),.023,steel,5)
   }
  }
  for(let i of [19,44,69]){
   for(let z of [-.215,.215]){
    const pt=(j,h)=>{const [x,v]=across(j/count,z);return [x,stairY(j)+h,v]};
    const line=[i-2,i,i+6,i+8],S=(k)=>pt(k,.906);
    for(let n=1;n<line.length;n++)brace(s,S(line[n-1]),S(line[n]),.036,steel,7);
    for(let k of [line[0],line.at(-1)])brace(s,S(k),pt(k,-.058),.048,steel,7)
   }
   // The railings have their own hit shapes.
   for(let j=i-2;j<i+8;j++){
    const p=across((j+.5)/count,0);room.hit(p[0],stairY(j)-.091,p[1],.611,1.013,.604)
   }
  }
  const yTop=stairY(96);
  let end=[bound(1,1),bound(1,-1)];
  for(let j=1;j<=16;j++){
   const p=end.map(([x,z])=>[x+.247,z+.418]),h=height(...s.pt(...mix(...p)))-s.base;
   const y=lerp(yTop,h+.09,j/16);
   slab([...end,...p.slice().reverse()],y,j%2?0xb6b69f:0xc5b9a9,[],-7.15);end=p
  }
  // Flush access from the street promenade to the stair on the green roof.
  const landing=[[66.992,-5.942],[68.001,-6.71],[74.163,-10.681],[77.145,-6.254],[80.299,-1.435],[74.096,2.445],[71.712,-1.281]];
  slab(landing,yTop-.021,0xbead98,[],-2.03);
  for(let k=0;k<3;k++){
   const right=landing[k+3],left=landing[k+2];
   edging([left,right],.244,yTop+.03,.179,0xbbb396,false)
  }
  const paver=tile();
  const mat=CampusLight.panel(new T.MeshLambertMaterial({map:paver,vertexColors:true,side:T.DoubleSide}));
  mat.name='ADM · aggregate';stone.build(mat,false,false);
  plants.bind();room.finish()
 }
 function tile(){
  let c=canvas(512),salt=2196,r=()=>(salt=salt*48271%2147483647)/2147483647;
  c.fillStyle='#b7ae9f';c.fillRect(0,0,512,512);
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   let k=208+Math.round(15*r());
   c.fillStyle='rgb('+k+','+(k-4)+','+(k-13)+')';c.fillRect(i*64+.315,j*64+.46,63.31,63.24)
  }
  const pix=c.getImageData(0,0,512,512),d=pix.data;
  for(let i=0;i<512*512;i++){
   const u=i%512,v=Math.floor(i/512);
   const c=(r()-.5)*46+6*Math.sin(.025*u)*Math.sin(.123*v)+(r()<.085?-r()*69:0);
   for(let j=0;j<3;j++)d[4*i+j]+=c
  }
  c.putImageData(pix,0,0);return texture(c,true)
 }
 return {prepare,wet,court,clear,jets}
})();
