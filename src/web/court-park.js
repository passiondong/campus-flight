'use strict';
// The first two venues sit on existing basketball polygons. At Juyuan
// use the inner west pitch of the four-column layout for the match. The
// Plum Garden pair is a game set in a woodland clearing. Only bring it
// out on request. Keep the same keyboard, touch and deep-link actions.
const CourtPark=(()=>{
 const defs=[
  ['spurs',-436.463,597.647,1.5081,'橘园篮球场','菊菊园篮球场 菊园篮球场 桔园篮球场 圣安东尼奥马刺队 SAS Spurs Orange'],
  ['warriors',801.75,-160.2,1.5552,'桃园篮球场','金州勇士队 Warriors GSW Peach'],
  ['bulls',818.2,543,1.54,'梅园篮球场','芝加哥公牛队 Bulls CHI Plum']
 ];
 const venues=defs.map(([code,x,z,a,title,alias],i)=>{
  const c=Math.cos(a),s=Math.sin(a);
  const place=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const local=(X,Z)=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
  return {code,x,z,a,title,alias,i,c,s,place,local,theme:CourtMatch.teams[i]}
 });
 const id=code=>venues.findIndex(p=>p.code===code);
 const old=new WeakSet(),stages=new WeakMap();
 const always=typeof location!=='undefined'&&new URLSearchParams(location.search).get('seuSports')==='play';
 // During the normal walk both banks keep their field paint. The team
 // artwork is still available while watching, playing or using the sports link.
 const floors=new WeakMap();
 function paintMatches(on){
  const a=floors.get(world);
  if(!a||a.on===on)return;
  for(const item of a.items)item.mat.map=on?item.match:a.plain;
  a.on=on
 }
 function showPlum(on){
  const group=stages.get(world);
  if(always||!group)return true;
  if(on!==group.visible){
   group.visible=on;
   if(quality>0)renderer.shadowMap.needsUpdate=true
  }
  return on
 }
 function prepare(d){
  if(d.k!=='seu'||old.has(d))return;
  old.add(d);
  const g=d.g,dx=2*d.r/(g-1);
  for(let v of venues){
   const y=Math.round(height(v.x,v.z)*10);
   for(let iz=0;iz<g;iz++){
    let z=iz*dx-d.r;if(Math.abs(z-v.z)>54)continue;
    for(let ix=0;ix<g;ix++){
     let x=ix*dx-d.r;if(Math.abs(x-v.x)>65)continue;
     const [u,b]=v.local(x,z);
     const distance=Math.max(Math.abs(u)-25.35,Math.abs(b-(v.i===2?9.3:0))-(v.i===2?27.9:19.4));
     if(distance>10)continue;
     const k=iz*g+ix;
     d.ht[k]=Math.round(lerp(y,d.ht[k],T.MathUtils.smoothstep(distance,0,10)))
    }
   }
   v.y=height(v.x,v.z)+.048
  }
 }
 function plumClear(x,z,w=0){
  if(D.k!=='seu'||Math.abs(z-543)>48)return false;
  const [u,v]=venues[2].local(x,z);
  return Math.abs(u)<19.15+w&&Math.abs(v-9.3)<21+w
 }
 function fit(){
  if(D.k!=='seu')return;
  for(let v of venues){
   const existing=playAreas.find(p=>p.s==='basketball'&&Math.hypot(p.x-v.x,p.z-v.z)<1);
   let panel=existing;
   if(!existing){
    panel={s:'basketball',w:32,d:18.56,L:31.8,B:18.1};
    const [x,z]=v.place(0,18.6);
    if(v.i===2&&!always)panel.temporaryCourt=true;
    playAreas.push(panel,{...panel,x,z,c:v.c,t:v.s,angle:v.a})
   }
   Object.assign(panel,{x:v.x,z:v.z,c:v.c,t:v.s,angle:v.a,match:v.i});
   v.panel=panel
  }
 }
 function paint(c){
  if(D.k!=='seu')return;
  for(let v of venues){
   if(v.i===2&&!always){
    SEUFields.groveFloor(c);continue
   }
   if(v.i===2){
    for(let [x,z] of [v.place(-15,0),v.place(15,18.6)]){
     road(c,[[x,z],[x*.8+147,z+31],[788,609]],3.45,'#bfb6a5')
    }
   }
   if(v.i<2&&!always)continue;
   c.save();c.translate(v.x,v.z);c.rotate(v.a);
   if(v.i===2){c.fillStyle='#a4a38c';c.fillRect(-18,-11,36,40)}
   c.fillStyle=v.theme.court;c.fillRect(-15.87,-8.78,31.74,17.56);
   c.fillStyle=v.theme.lane;c.fillRect(-14,-2.2,5.3,4.4);c.fillRect(8.7,-2.2,5.3,4.4);
   c.restore()
  }
 }
 function ink(v){
  const team=v.theme;
  const {ring,edge,side,rim,arc,corner}=CourtMatch.dimensions;
  const w=2048,h=1024,c=canvas(w,h),m=v.panel;
  c.fillStyle=team.lane;c.fillRect(0,0,w,h);
  c.save();c.scale(w/m.w,h/m.d);c.translate(m.w/2,m.d/2);
  c.fillStyle=team.court;c.fillRect(-edge,-side,edge*2,side*2);
  function line(points,col,width=.059){
   c.beginPath();points.forEach(([x,z],j)=>j?c.lineTo(x,z):c.moveTo(x,z));
   c.strokeStyle=col;c.lineWidth=width;c.stroke()
  }
  function arcLine(x,y,r,a,b,fill,dash){
   c.beginPath();c.arc(x,y,r,a,b);
   if(fill){c.fillStyle=fill;c.fill()}
   if(dash)c.setLineDash(dash);c.stroke();c.setLineDash([])
  }
  const white='#fff9ed';
  // Two-tone arcs, official 3-point radius, 22 ft corners and the restricted area.
  for(let sign of [0,1]){
   c.save();if(sign)c.rotate(PI);
   const t=Math.asin(corner/arc),a=ring-arc*Math.cos(t),lane=16*.3048,ft=edge-19*.3048;
   c.strokeStyle=white;c.lineWidth=.064;
   c.beginPath();c.moveTo(edge,-corner);c.lineTo(a,-corner);
   c.arc(ring,0,arc,PI+t,PI-t,true);c.lineTo(edge,corner);
   c.fillStyle='#faf5df1b';c.fill();c.stroke();
   c.fillStyle=team.lane;c.fillRect(ft,-lane/2,edge-ft,lane);
   c.strokeRect(ft,-lane/2,edge-ft,lane);
   arcLine(ft,0,1.83,PI*.5,PI*1.5,'#1c2b3828');
   arcLine(ft,0,1.83,-PI*.5,PI*.5,'',[.315,.313]);
   arcLine(ring,0,1.22,PI*.5,PI*1.5);
   for(let side of [-1,1]){
    for(let j=0;j<4;j++)line([[ring-.58-j*.915,side*lane/2],[ring-.58-j*.915,side*(lane/2+.226)]],white,j===0?.13:.051);
    line([[ring,side*1.22],[ring+.44,side*1.22]],white);
    line([[5.78,side*7.64],[5.78,side*7.26]],white);
    line([[1.24,side*7.64],[1.24,side*7.485]],white)
   }
   // Original typographic treatment, no league or franchise logos.
   c.save();c.translate(15,0);c.rotate(PI/2);c.textAlign='center';c.textBaseline='middle';
   c.fillStyle=team.ink;c.font='900 .82px Arial';c.scale(1.7,1.02);
   c.fillText(team.label.split('').join('  '),0,0,5.39);c.restore();c.restore()
  }
  c.lineWidth=.066;c.strokeStyle=white;c.strokeRect(-edge,-side,2*edge,2*side);
  line([[0,-side],[0,side]],white);
  c.strokeStyle=white;arcLine(0,0,1.83,0,tau,team.lane);
  c.lineWidth=.029;c.strokeStyle=team.accent;arcLine(0,0,1.654,0,tau);
  c.save();c.textAlign='center';c.textBaseline='middle';c.fillStyle=team.ink;
  c.font='900 1.035px Arial';c.fillText(team.short,0,.016,2.656);
  c.font='bold .237px Arial';c.fillText('J I U L O N G H U',0,-.761,2.112);c.fillStyle=team.accent;
  c.fillText('C O U R T   0'+(v.i+1),0,.789,1.984);c.restore();
  c.fillStyle=team.accent;
  for(let i of [-1,1])c.fillRect(-14.27,i*(side+.144)-.031,28.54,.062);
  c.restore();
  // Fine granules and worn paint. No photo overlay.
  let rng=51;
  const data=c.getImageData(0,0,w,h),p=data.data;
  for(let i=0;i<p.length;i+=4){
   rng=(Math.imul(1664525,rng)+1013904223)>>>0;
   const noise=(rng>>>26)*.41-12.72;
   p[i]+=noise;p[i+1]+=noise;p[i+2]+=noise
  }
  c.putImageData(data,0,0);
  const map=texture(c);map.anisotropy=8;return map
 }

 // Keep the set outside the static building and street tile lists.
 // Courts on the two mapped sites use the normal shared batches.
 function portable(v){
  const group=new T.Group(),f=new Forms();
  group.name='梅园南林地 · 观赛临时场地';
  world.add(group);stages.set(world,group);
  equip(f,[v],group);
  const mat=new T.MeshLambertMaterial();
  for(const [items,geo] of [[f.boxes,new T.BoxGeometry()],[f.rounds,new T.CylinderGeometry(.9,1,1,7)]]){
   group.add(instances(items,geo,mat))
  }
  const m=playAreas.find(p=>p.temporaryCourt&&p.match===undefined);
  if(m){
   const slab=new Batch();
   groundPatch(slab,m.x,m.z,m.w,m.d,m.angle,.038);
   const floor=seasonal(new T.MeshLambertMaterial({map:courtLines('basketball'),side:T.DoubleSide}),'roof');
   group.add(slab.build(floor,false,false));
   const hoops=[];
   for(const sign of [-1,1]){
    const u=sign*(14-1.575)*m.w/31.8,x=m.x+m.c*u,z=m.z+m.t*u;
    hoops.push([x,height(x,z)+.044,z,1,1,1,0xffffff,-m.angle+(sign<0?PI:0)])
   }
   group.add(instances(hoops,hoopModel(true),new T.MeshLambertMaterial({vertexColors:true})))
  }
  group.visible=false
 }
 function equip(f,list=venues,portableGroup=null){
  if(D.k!=='seu')return;
  const clear=new Batch(),masts=new Batch(),wire=new Batch(),chalk=0xefefde,steel=0x222e37;
  const {ring,rim}=CourtMatch.dimensions;
  for(const v of list){
   if(v.panel.temporaryCourt&&!portableGroup){portable(v);continue}
   const m=v.panel;
   const floor=new Batch();
   groundPatch(floor,v.x,v.z,m.w,m.d,v.a,.049);
   const mat=new T.MeshStandardMaterial({map:ink(v),roughness:.88,metalness:0,side:T.DoubleSide,envMapIntensity:.277});
   if(!always&&v.i<2){
    if(!floors.has(world))floors.set(world,{items:[],on:false,plain:courtLines('basketball')});
    const bank=floors.get(world);
    bank.items.push({mat,match:mat.map});
    mat.map=bank.plain
   }
   const surface=floor.build(mat,false,false);surface.name='5 v 5 · '+v.title;
   if(portableGroup)portableGroup.add(surface);
   const p=(x,y,z)=>{let [a,b]=v.place(x,z);return [a,v.y+y,b]};
   const block=(x,y,z,w,h,d,col,a=0)=>f.box(...p(x,y,z),w,h,d,col,-v.a+a);
   const beam=(a,b,width,color,n=6)=>{
    const P=new V(...p(...a)),Q=new V(...p(...b)),leg=Q.clone().sub(P).normalize();
    const front=leg.clone().cross(Math.abs(leg.y)>.99?new V(1,0,0):new V(0,1,0)).normalize();
    const up=leg.clone().cross(front).normalize();
    const point=(pos,i)=>pos.clone().addScaledVector(front,width*Math.cos(tau*i/n)).addScaledVector(up,width*Math.sin(tau*i/n)).toArray();
    for(let i=0;i<n;i++)masts.quad(point(P,i),point(P,i+1),point(Q,i+1),point(Q,i),color)
   };
   const signColor=new T.Color(v.theme.lane),tint=new T.Color(v.theme.secondary);
   for(let s of [-1,1]){
    const x=s*ring,o=x+s*.379,b=s*15.26;
    block(b,.17,0,1.042,.379,.93,steel);
    block(b,.82,0,.496,1.56,.66,signColor);
    for(let z of [-.355,.355])block(b,.7,z,.512,1.37,.042,tint);
    for(let z of [-.217,.217]){
     beam([b,.85,z],[s*14.918,3.52,z],.093,steel,7);
     beam([s*14.97,3.355,z],[o,3.38,z],.067,steel,7);
     beam([b,1.522,z],[o,3.378,z],.065,steel,7);
     beam([s*14.38,3.37,z],[o,3.86,z*2.75],.026,chalk)
    }
    clear.quad(p(o,2.895,-.915),p(o,2.895,.915),p(o,3.961,.915),p(o,3.961,-.915),0xa5cedb);
    for(let y of [2.902,3.961])block(o,y,0,.075,.062,1.887,chalk);
    for(let z of [-.915,.915])block(o,3.44,z,.08,1.116,.061,chalk);
    for(let y of [3.049,3.488])block(o-.026*s,y,0,.049,.043,.65,chalk);
    for(let z of [-.296,.296])block(o-.031*s,3.267,z,.043,.478,.041,chalk);
    block(o,2.838,0,.17,.104,1.856,signColor);
    block(x+s*.292,rim-.054,0,.21,.111,.18,0xb34224);
    const pt=(j,y,r)=>[x+r*Math.sin(j*tau/28),y,r*Math.cos(j*tau/28)];
    for(let i=0;i<28;i++){
     beam(pt(i,rim,.236),pt(i+1,rim,.236),.0125,0xe35b21,6)
    }
    // A clear centre up the side line lets walkers approach from either end.
    for(let i=0;i<2;i++){
     let u=s*(6.52+3.93*i),z=-8.742;
     block(u,.46,z,3.52,.098,.473,signColor);
     block(u,.403,z,3.57,.101,.18,steel);
     for(let j of [-1,1])block(u+1.32*j,.221,z,.131,.471,.38,steel)
    }
    for(let z of [-8.8,8.8]){
     let x=s*14.857;
     if(v.i!==0){
      block(x,.383,z,.12,.849,.12,steel);
      block(x,.859,z,.26,.12,.26,tint)
     }
    }
   }
   // A two-sided portable scoring table at the centre line.
   block(0,.424,-8.512,3.76,.875,.702,0x1a232c);
   block(0,.893,-8.512,3.86,.082,.773,signColor);
   for(let u of [-1.32,1.32])block(u,1.335,-8.695,.054,.935,.085,steel);
   block(0,1.718,-8.682,3.54,1.225,.145,0x101c29);
   for(let z of [-8.88,8.85]){
    for(let s of [-1,1]){
     // Low barrier boards between the crowd banks, with gaps for access.
     for(let x0 of [4.94,9.19]){
      const x=s*x0;
      if(z<0)continue;
      block(x,.24,z,3.977,.485,.12,signColor);
      block(x,.451,z,3.942,.063,.14,tint)
     }
    }
   }
   if(v.i===2){
    for(let u of [-16.66,16.66]){
     for(let z of [-9,4,14,27]){
      let [x,b]=v.place(u,z);
      f.post(x,v.y+4.224,b,.088,8.67,steel);
      block(u,8.61,z,.497,.132,1.62,steel);block(u,8.52,z,.459,.062,1.58,chalk)
     }
    }
   }
  }
  const glass=clear.build(new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.15,transparent:true,depthWrite:false,opacity:.29,side:T.DoubleSide,forceSinglePass:true}),false,false);
  if(glass)glass.name='Backboard · polycarbonate';
  const hard=masts.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true);
  if(hard)hard.name='Basket supports and hoops';
  if(portableGroup)portableGroup.add(glass,hard)
 }
 function scoreboard(v){
  const c=canvas(704,224);
  const map=texture(c);map.anisotropy=4;
  const mesh=new T.Mesh(new T.PlaneGeometry(3.417,1.132),new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.position.set(0,1.72,-8.601);
  const draw=g=>{
   c.fillStyle='#090f17';c.fillRect(0,0,704,224);
   const label=(s,x,y,size,ink,font='Arial')=>{
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.font='bold '+size+'px '+font;c.fillText(s,x,y)
   };
   for(let i of [0,1]){
    const a=121+462*i,col=g.teams[i].accent;
    label(g.teams[i].short,a,34,42,col);
    label(g.score[i],a,130,104,'#fffada','Consolas');
    c.fillStyle=col;c.fillRect(a-86,198,172,6)
   }
   label(g.clock,352,63,69,'#ffda71','Consolas');
   label(g.period>4?'OT':'Q'+g.period,306,155,43,'#bcd6da');
   label(g.shortClock,403,155,58,'#ff6447','Consolas');
   map.needsUpdate=true
  };
  return {mesh,draw,free(){map.dispose();mesh.material.dispose();mesh.geometry.dispose()}}
 }
 function net(){
  const n=14,rings=6;
  const points=[],idx=[];
  for(let i=0;i<n;i++)for(let s of [-1,1])for(let j=0;j<=rings;j++){
   let a=tau*(i+j*s*.49)/n;
   let h=j/rings,r=.124+.104*(1-h)**2;
   let k=points.length/3;
   points.push(r*Math.sin(a),-h*.457,r*Math.cos(a));if(j)idx.push(k-1,k)
  }
  let geo=new T.BufferGeometry();geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  const m=new T.LineBasicMaterial({color:0xfff7ed,transparent:true,opacity:.92});
  const o=new T.LineSegments(geo,m);
  const draw=t=>{
   let p=geo.attributes.position,amp=t<1.12&&t>0?Math.sin(Math.min(PI,t*9.2))*.096+Math.sin(22*t)*Math.exp(-4*t)*.067:0;
   if(!amp&&!o.changed)return;
   o.changed=amp;
   for(let i=0;i<p.count;i++){
    let x=points[3*i],y=points[3*i+1],z=points[3*i+2],h=-y/.457;
    p.setXYZ(i,x*(1+h*amp*3.66)+amp*h*.61,y*(1+amp*2),z*(1+h*amp*3.66))
   }
   p.needsUpdate=true
  };
  return {o,draw,free(){geo.dispose();m.dispose()}}
 }
 return {venues,prepare,plumClear,fit,paint,equip,scoreboard,net,id,showPlum,paintMatches,always};
})();
