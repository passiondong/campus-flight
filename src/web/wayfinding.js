'use strict';
// Names use OSM and the published SEU shuttle list. The sign hardware and pole
// choices are decorative. Bus stops correspond to mapped locations, not service times.
let streetPlates=[],wayboard=null;
const addresses=new Map();
function streetIndex(k){
 if(addresses.has(k))return addresses.get(k);
 const data=maps[k],roads=new Map(),stops=[];
 const local=(x,z)=>Math.max(Math.abs(x),Math.abs(z))<data.r-72&&data.border.some(p=>inside(x,z,p));
 const near=(x,z)=>local(x,z)||local(x+35,z)||local(x-35,z)||local(x,z+35)||local(x,z-35);
 for(const [type,w,p,flag,name,cls] of data.roads){
  if(!name||!['road','walk'].includes(type)||flag===2||cls==='motorway'||cls==='motorway_link')continue;
  const route=segments(p);
  if(route.length<13)continue;
  for(let ratio of [.5,.25,.75]){
   let [x,z,a]=route.at(route.length*ratio);
   if(!near(x,z))continue;
   let priority=(local(x,z)?1.5:.6)*(1-Math.abs(.5-ratio)*.6)*Math.sqrt(route.length)*Math.max(2,w);
   const before=roads.get(name);
   if(!before||before.priority<priority)roads.set(name,{name,k,kind:'road',x,z,priority,a});
  }
 }
 for(const marker of data.markers){
  const [type,x,z,name]=marker;
  if(type!=='bus'||!name)continue;
  const direction=k==='seu'?SEUAvenues.direction(data,marker):'';
  if(!direction&&!near(x,z))continue;
  stops.push({name:name.replaceAll(';',' / '),k,kind:'bus',x,z,direction,shuttle:k==='seu'&&SEULoop.platforms(data).some(p=>p.board&&p.name===name)})
 }
 const all=[...[...roads.values()].sort((a,b)=>b.priority-a.priority),...stops];
 addresses.set(k,all);return all
}
function queueStreetSign(x,z,angle,name,isStop=false,atY=null){
 if(!name)return;
 if(!isStop){
  if(Math.max(Math.abs(x),Math.abs(z))>1190||!streetIndex(D.k).some(v=>v.kind==='road'&&v.name===name))return;
  // Avoid placing a board in the middle of another road or next to an existing plate.
  if(streetPlates.some(s=>(x-s.x)**2+(z-s.z)**2<(s.name===name?136**2:28**2)))return;
  for(let q of [-1.61,0,1.61]){
   let u=x+Math.cos(angle)*q,v=z-Math.sin(angle)*q;
   if(D.b.some(b=>Math.abs(b.x-u)<210&&Math.abs(b.z-v)<210&&inside(u,v,b.p)))return;
   if(D.trees.some(t=>(u-t[0])**2+(v-t[1])**2<1.7**2))return
  }
 }
 const width=isStop?4.94:tropic?4.12:3.2;
 streetPlates.push({x,z,y:atY??(height(x,z)+(isStop?2.8:3.66)),angle,name:name.replaceAll(';',' / '),isStop,width})
}
function paintStreetNames(f){
 if(D.k==='seu')SEUWays.boards(f);
 const list=streetPlates.filter(s=>!s.seu);if(!list.length)return;
 const atlasNames=new Map();
 for(let s of list){
  const key=Number(s.isStop)+'/'+s.name;
  if(!atlasNames.has(key))atlasNames.set(key,atlasNames.size);
  s.index=atlasNames.get(key)
 }
 const count=atlasNames.size,W=2048,H=Math.max(256,2**Math.ceil(Math.log2(Math.ceil(count/4)*64)));
 const c=canvas(W,H),group=new Batch(),done=new Set();
 const q=[-1,1];
 for(let s of list){
  let {x,y,z,angle:a,name,isStop:stop,width:w,index:id}=s;
  const dx=id%4*512,dy=Math.floor(id/4)*64;
  const main=stop?'#225481':tropic?'#006b58':D.k==='xdu'?'#18518c':'#104864';
  if(!done.has(id)){
   done.add(id);c.save();c.translate(dx,dy);
   c.fillStyle=main;c.fillRect(0,0,512,64);
   c.strokeStyle='#ebfffb';c.lineWidth=2.5;c.strokeRect(7,6,498,52);
   c.fillStyle='#ffffff';c.textBaseline='middle';c.textAlign='center';
   if(stop){
    c.fillRect(8,6,52,52);
    c.fillStyle=main;c.beginPath();c.roundRect(17,13,33,33,6);c.fill();
    c.fillRect(19,43,5,8);c.fillRect(43,43,5,8);
    c.fillStyle='#ffffff';c.fillRect(21,18,25,14);c.fillRect(21,37,5,4);c.fillRect(41,37,5,4)
   }else{
    for(let k of [21,485])c.fillRect(k,30,6,6)
   }
   const latin=/[A-Za-z]/.test(name);
   let label=stop?name.replace(/Opposite /g,'Opp ').replace(/Before /g,'Bef ').replace(/After /g,'Aft '):name;
   let lines=[label];
   if(latin&&label.length>26){
    let m=[...label.matchAll(/ /g)].map(o=>o.index).sort((a,b)=>Math.abs(a-label.length/2)-Math.abs(b-label.length/2))[0];
    if(m)lines=[label.slice(0,m),label.slice(m+1)]
   }
   c.font='bold '+(lines.length>1?22:latin?42:45)+'px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
   for(let i=0;i<lines.length;i++){
    let text=lines[i];
    if(!latin&&text.length<=6&&!stop)text=[...text].join('　');
    c.fillText(text,stop?280:256,33+(i-.5*(lines.length-1))*22.4,stop?422:437)
   }
   c.restore()
  }
  const small=s.shuttle||s.compact,h=small?.373:stop?.506:.55,offset=small?.078:stop?.194:.139,co=Math.cos(a),si=Math.sin(a);
  if(!stop){
   if(s.island){f.box(x,y,z,w+.024,h+.021,.126,0xc6d1cf,a)}
   else{
   f.box(x,y,z,w+.042,h+.036,.262,0xd2dcda,a);
   f.box(x,y-.385,z,.28,.14,.24,0x4e676c,a);
   f.box(x,y+.36,z,.28,.14,.24,0x4e676c,a)
   }
  }
  for(let sign of q){
   let pos=(i,j)=>[x+sign*(co*w*.5*i+si*offset),y+j*h*.5,z+sign*(co*offset-si*w*.5*i)];
   let A=pos(-1,-1),B=pos(1,-1),C=pos(1,1),D0=pos(-1,1);
   const u=(dx+3)/W,U=(dx+509)/W,v=1-(dy+61)/H,V=1-(dy+3)/H;
   group.tri(A,B,C,0xffffff,[u,v,U,v,U,V]);
   group.tri(A,C,D0,0xffffff,[u,v,U,V,u,V])
  }
 }
 const material=new T.MeshBasicMaterial({map:texture(c),color:0xffffff});
 material.name='Street signs and bus stops';
 wayboard=group.build(material,false,false);wayboard.name='Campus signboards'
}
function openStreet(entry){
 const {x,z,k,name,kind}=entry;
 if(k!==D.k)return;
 const bus=kind==='bus';
 if(k==='nus'&&bus&&name==='BIZ2'&&WalkIn.points.nus.bbwait)return WalkIn.go('bbwait');
 if(k==='nus'&&bus&&name==='Opp Hon Sui Sen Memorial Library'&&WalkIn.points.nus.bbopp)return WalkIn.go('bbopp');
 const candidates=streetPlates.filter(t=>t.isStop===bus&&t.name===name&&Math.hypot(x-t.x,z-t.z)<(bus?12:360));
 let near=null,best=Infinity;
 for(let s of candidates){
  let score=Math.hypot(x-s.x,z-s.z);
  if(!bus){
   for(let [u,v,size,base] of visibleTrees){
    if(Math.abs(u-s.x)>8||Math.abs(v-s.z)>8)continue;
    const dist=Math.hypot(u-s.x,v-s.z),edge=dist-size*.047;
    const y=s.y-(base??height(u,v));
    if(y<.019*size||y>.14*size)continue;
    score+=edge<0?325:edge<1.85?62:0
   }
  }
  if(score<best){best=score;near=s}
 }
 select(name,near?.x??x,near?.z??z);
 const note=document.createElement('div');note.className='origin';
 note.textContent=entry.direction?'公交站 · '+entry.direction+' · 站台位置和样式为示意，未模拟班次':near?.shuttle?'校内接驳车 · 校方常规线路，点位及站牌示意':bus?'地图站点 · 车辆和站牌外观为示意':'地图道路 · 点下方按钮到路牌旁';
 const actions=$('info').querySelector('.actions');
 if(!near||Math.hypot(near.x-x,near.z-z)>(bus?12:360)){
  note.textContent=bus?'地图站点 · 班次未模拟':'地图道路 · 代表位置';
 }else{
  const b=actions.querySelector('button');
  b.textContent=bus?'看站台':'看路牌';
  b.onclick=()=>streetView(near);
  destination.x=near.x;destination.z=near.z
 }
 actions.before(note)
}
function streetView(s){
 const {x,y,z,angle:a}=s;
 let best;
 for(let side of [1,-1]){
  for(let shift of [0,.46,-.46,.74,-.74,.99,-.99,1.17,-1.17]){
   for(let r of [8.5,6.2,10.8,4.65,13.5]){
    let X=x+side*Math.sin(a+shift)*r,Z=z+side*Math.cos(a+shift)*r;
    let ground=pedestrianY(X,Z);
    if(ground===null||!validLanding(X,Z))continue;
    const Y=ground+1.79;
    if(!freePoint(X,Y,Z))continue;
    if(s.city&&motorRoad(X,Z,null,.502))continue;
    // Board from the walk. Prefer an oblique view of the benches over
    // a camera in traffic or behind the shelter.
    let score=Math.abs(shift)*5+Math.abs(r-8.5)*.44+(motorRoad(X,Z)?10:0);
    if(s.city)score+=side>0?8.72:Math.abs(r-6.2)*.57;
    if(best&&best.score<score)continue;
    for(let t=.05;t<.947;t+=.045){
     let px=lerp(X,x,t),pz=lerp(Z,z,t),py=lerp(Y,y,t);
     if(solidHeight(px,pz,py+.14)>py-.12){score+=25;break}
    }
    for(let [u,v,size,base] of visibleTrees){
     if(Math.abs(u-x)>16||Math.abs(v-z)>16)continue;
     let d=clamp(((u-x)*(X-x)+(v-z)*(Z-z))/(r*r),0,1);
     const alt=lerp(y,Y,d)-(base??height(u,v));
     if(Math.hypot(lerp(x,X,d)-u,lerp(z,Z,d)-v)<(alt>size*.036?.041*size:.49)){score+=9;break}
    }
    if(!best||score<best.score)best={score,view:view(X,Y,Z,x,z,y-.2)}
   }
  }
 }
 if(!best||best.score>19){groundDestination();return}
 goto(best.view,1.7);travel.land=true
}
function streetLabels(c,w,h,x,z,s,occupied){
 if(s<.51||sketch.editing)return;
 const items=streetIndex(D.k);
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 for(let e of items){
  const bus=e.kind==='bus';
  if(bus&&s<1.02)continue;
  const u=(e.x-x)*s+w*.5,v=(e.z-z)*s+h*.5;
  if(u<15||u>w-15||v<30||v>h-50)continue;
  c.font='600 '+(bus?10:11.7)+'px "Microsoft YaHei",Arial,sans-serif';
  let text=e.name;if(text.length>28)text=text.slice(0,26)+'…';
  let width=Math.min(152,c.measureText(text).width)+12+(bus?15:0),l=u-width*.5,t=v-9,r=l+width,b=t+18;
  if(l<4||r>w-4||occupied.some(([L,T,R,B])=>l<R&&r>L&&t<B&&b>T))continue;
  occupied.push([l-1,t-1,r+1,b+1]);atlas.labels.push({l,t,r,b,street:e});
  c.fillStyle=bus?'#103456de':'#f3efdded';c.beginPath();c.roundRect(l,t,width,18,5);c.fill();
  if(bus){
   c.fillStyle='#a4ecff';c.fillText('B',l+10,v+.6)
  }
  c.fillStyle=bus?'#ffffff':'#15444a';c.fillText(text,u+(bus?7:0),v+.6,152)
 }
 c.restore()
}
