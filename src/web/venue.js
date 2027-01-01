'use strict';
// Small local construction kit for walkable interiors. All dimensions are metres.
const Venues={
 rooms:[],night:{value:0},gold:{value:0},
 get lift(){return this.galleryLift||this.engineering?.lift||this.hive?.lift},
 clear(){
  CampusPrint.reset();ZhishanShow.clear();
  for(const room of this.rooms)room.beforeRemove?.();
  this.rooms=[];this.hive=this.engineering=this.library=this.lapPool=this.pool=this.arena=this.canteen=this.current=this.seat=null
 },
 texture(name){return window.StreetFX?.maps[name]||null},
 local(s,p){
  let x=p.x-s.x,z=p.z-s.z;
  return {x:x*s.c+z*s.s,y:p.y-s.base,z:z*s.c-x*s.s}
 },
 step(dt){
  if(D.k==='nus')CampusPrint.sweep();
  this.night.value=lights==='night'?1:0;this.gold.value=lights==='gold'?1:0;
  this.current=null;
  world?.userData?.turnstiles?.(camera.position);
  world?.userData?.commonsFans?.(camera.position);
  for(const room of this.rooms){
   const p=this.local(room.site,camera.position);
   const inside=room.contains?.(p);
   const wasVisible=room.root.visible;
   room.root.visible=inside||Math.abs(p.x)<room.bound&&Math.abs(p.z)<room.bound+32&&p.y<82;
   if(inside)this.current=room;
   if(!room.root.visible){
    if(wasVisible)room.onHidden?.();
    if(window.Mealtime?.busy&&room===Mealtime.hall)Mealtime.reset();
    if((room.artsLecture||room.artsTen||room.lectureNo)&&room.zoom&&!room.zoom.hidden)room.zoom.hidden=true;
    continue
   }
   const mate=window.Companion?.active&&!Companion.who.aboard?this.local(room.site,Companion.who):null;
   for(const door of room.doors){
    const distance=Math.hypot((p.x-door.x)*(door.across?.74:1),(p.z-door.z)*(door.across?1:.74),(p.y-door.y-1.57)*1.45);
    const nearbyMate=mate&&Math.hypot(mate.x-door.x,mate.z-door.z,(mate.y-door.y)*1.81)<3.05;
    const range=door.single?(door.open>.2?2.673:2.123):(door.open>.2?5.6:4.24);
    const to=nearbyMate||distance<range?1:0;
    door.open=Motor.blend(door.open,to,to?10.8:4,dt);
    if(Math.abs(to-door.open)<.001)door.open=to;
    for(const [side,o] of door.parts){
     const offset=side*(door.single?door.open*1.018:.25+door.open*.53)*door.w;
     if(door.across)o.position.z=door.z-offset;else o.position.x=door.x+offset
    }
   }
   room.update?.(dt,p,inside)
  }
 },
 loaded(){
  for(const room of this.rooms){
   for(const [name,u] of Object.entries(room.maps))u.value=this.texture(name)
  }
 },
 action(){
  if(!walking||this.galleryLift?.moving)return null;
  if(window.Hoops?.active)return {name:"退出投篮",run:()=>Hoops.exit()};
  if(window.Aquatics?.active)return {name:'上岸',run:()=>Aquatics.finish()};
  if(this.seat?.dining)return Mealtime.seatAction();
  if(this.seat?.juyuan)return this.seat.juyuan.seatAction();
  if(this.seat)return {name:'起身',run:()=>this.stand()};
  if(this.engineering){const a=E4Visit.hint;if(a||E4Visit.moving)return a}
  if(this.hive?.lift){
   if(this.hive.lift.moving)return null;
   if(this.hive.lift.nearby())return {name:'电梯 · 选层',run:()=>this.hive.lift.menu()}
  }
  if(D.k==='seu'){const show=ZhishanShow.action();if(show)return show}
  const bridge=Jiuqu.action();if(bridge)return bridge;
  const stadium=SEUFields.action();if(stadium)return stadium;
  let near=null,best=Infinity;
  for(const room of this.rooms){
   if(!room.root.visible)continue;
   for(const action of room.actions){
    const dx=action.x-camera.position.x,dz=action.z-camera.position.z,dy=action.y-camera.position.y;
    if(Math.abs(dy)>1.58)continue;
    const dist=Math.hypot(dx,dz),dot=(dx*Math.sin(yaw)-dz*Math.cos(yaw))/(dist+.001);
    const score=dist+1.55*(1-dot)+(action.penalty||0);
    const reach=action.r+(dot>.618?(action.extra||0):0);
    if(dist>reach||score>best||dot<-.33&&dist>1.15)continue;
    best=score;near=action
   }
  }
  return near
 },
 sit(point,facing,sofa=false){
  closePanel();hideInfo();Journey.clearInput();
  this.seat={point,exit:camera.position.clone(),facing,sofa};
  camera.position.copy(point);yaw=facing;pitch=-.12;manual();
  notice('已入座　·　环顾四周，X 或移动键起身')
 },
 stand(){
  if(!this.seat)return;
  const old=this.seat;this.seat=null;
  camera.position.copy(old.exit);velocity.set(0,0,0);manualTime=performance.now();
  if(old.dining)Mealtime.stand()
 },
 contact(x,z,eye){
  if(this.engineering&&E4Visit.block(x,z,eye))return true;
  for(const r of this.rooms){
   if(r.obstruct?.(x,z,eye))return true;
   for(const d of r.doors){
    if(Math.abs(eye-r.site.base-d.y-1.78)>1.9)continue;
    const p=this.local(r.site,{x,y:eye,z});
    const a=Math.abs(p.x-d.x),b=Math.abs(p.z-d.z);
    const front=d.across?a:b,u=d.across?b:a;
    if(front>=.26||u>d.w/2+.04)continue;
    if(d.single){
     const signed=(d.across?d.z-p.z:p.x-d.x)*d.parts[0][0];
     if(signed+.26>d.w*(1.018*d.open-.5))return true
    }else if(u+.26>d.w*.53*d.open)return true
   }
  }
  return false
 }
};

// Record contact marks once. A single-channel mip chain is enough for
// the shader and empty upper floors need just one white texel.
function contactBrush(ctx,x,z,w,d,amount,r){
 for(let j=8;j>=1;j--){
  const a=j*r/8;
  ctx.fillStyle='rgba(0,0,0,'+(amount*.166*(1-j/12))+')';
  ctx.beginPath();ctx.roundRect(x-w/2-a,z-d/2-a,w+2*a,d+2*a,a);ctx.fill()
 }
}
class ContactSheet{
 ops=[];marks=0;
 save(){this.ops.push(['save'])}
 restore(){this.ops.push(['restore'])}
 rotate(a){this.ops.push(['rotate',a])}
 translate(x,z){this.ops.push(['translate',x,z])}
 setTransform(...a){this.ops.push(['setTransform',...a])}
 stamp(...args){this.ops.push(['stamp',...args]);this.marks++}
}
function contactLayer(ctx,ops){
 const w=512,h=1024;
 ctx.save();ctx.fillStyle='white';ctx.fillRect(0,0,w,h);
 ctx.translate(256,512);ctx.scale(10,10);
 for(const [k,...args]of ops){
  if(k==='stamp')contactBrush(ctx,...args);
  else ctx[k](...args)
 }
 ctx.restore();ctx.beginPath();
 const rgba=ctx.getImageData(0,0,w,h).data,red=new Uint8Array(w*h);let light=255;
 for(let y=0;y<h;y++){
  const t=(h-y-1)*w;
  for(let x=0,j=y*w*4;x<w;x++,j+=4){red[t+x]=rgba[j];light&=rgba[j]}
 }
 return light===255?new Uint8Array([255]):red
}
function roomContactTexture(field){
 const map=field.marks?new T.DataTexture(null,512,1024,T.RedFormat):
  new T.DataTexture(new Uint8Array([255]),1,1,T.RedFormat);
 if(field.marks){
  let data=null;
  const ready=arr=>{data??=arr;field.ops=null};
  const read=()=>{
   if(!data){
    const ctx=Object.assign(document.createElement('canvas'),{width:512,height:1024}).getContext('2d',{willReadFrequently:true});
    ready(contactLayer(ctx,field.ops));ctx.canvas.width=1
   }
   return data
  };
  map.image={get data(){return read()},get width(){return read().length===1?1:512},get height(){return read().length===1?1:1024}};
  if(!CampusPrint.issue(field.ops,ready))read()
 }
 map.flipY=false;map.unpackAlignment=1;map.anisotropy=4;
 map.colorSpace=T.NoColorSpace;map.generateMipmaps=true;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
 return map
}
class RoomKit{
 constructor(s,name,bound=120,actionsOnly=false){
  this.site={x:s.x,z:s.z,base:s.base,c:s.c,s:s.s,angle:s.angle};
  this.root=new T.Group();this.root.name=name;this.title=name;
  this.root.position.set(s.x,s.base,s.z);this.root.rotation.y=-s.angle;
  this.bound=bound;this.layers=new Map();this.actions=[];this.doors=[];
  this.maps=actionsOnly?{}:{terrazzo:{value:null},birch:{value:null},render:{value:null}};
  this.shades=actionsOnly?[]:[new ContactSheet(),new ContactSheet()];
  this.uid=710;this.npc=[];this.collision=[];this.doors=[];this.markers=[];
  world.add(this.root);Venues.rooms.push(this)
 }
 pt(x,z){const s=this.site;return [s.x+s.c*x-s.s*z,s.z+s.c*z+s.s*x]}
 v(x,y,z){const [px,pz]=this.pt(x,z);return new V(px,y+this.site.base,pz)}
 hit(x,y,z,w,h,d,deck=false,rot=0){
  const s=this.site,a=s.angle+rot,c=Math.cos(a),si=Math.sin(a),[X,Z]=this.pt(x,z);
  const ring=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>[X+(i*w*c-j*d*si)/2,Z+(i*w*si+j*d*c)/2]);
  const top=y+s.base+h;
  addShape(ring,top-h,top,typeof deck==='function'?deck:deck?()=>top:null);
  if(!deck&&h>.55)this.collision.push([x,z,w,d,y,h,rot])
 }
 rand(){this.uid=(Math.imul(this.uid,1664525)+1013904223)>>>0;return this.uid/4294967296}
 part(key,x,y,z,w,h,d,col,rotation=0,tumble=0,bank=0){
  if(!this.layers.has(key))this.layers.set(key,[]);
  this.layers.get(key).push([x,y,z,w,h,d,col,rotation,tumble,bank])
 }
 box(x,y,z,w,h,d,col,rot=0){this.part('stone',x,y,z,w,h,d,col,rot)}
 lamp(x,y,z,w,h,d,col=0xfff4d5){this.part('lamp',x,y,z,w,h,d,col)}
 round(x,y,z,r,h,col){this.part('round',x,y,z,r,h,r,col)}
 wood(x,y,z,w,h,d,col=0xc39766,rot=0){this.part('wood',x,y,z,w,h,d,col,rot)}
 beam(p,q,r,col,kind='stone'){
  const a=new V(...p),b=new V(...q),c=a.clone().lerp(b,.5),d=b.clone().sub(a);
  const rot=new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.clone().normalize());
  this.part(kind,c.x,c.y,c.z,r,d.length(),r,col,rot)
 }
 shade(x,y,z,w,d,amount=.54,r=.38){
  const ctx=this.shades[y>(this.decks?this.decks.y-1.7:3)?1:0];
  ctx.stamp(x,z,w,d,amount,r)
 }
 action(x,y,z,r,name,run,penalty=0,extra=0){
  const p=this.v(x,y+1.68,z);
  this.actions.push({x:p.x,y:p.y,z:p.z,r,name,run,penalty,extra})
 }
 npcAt(id,x,y,z,heading,model,name,job,pose='idle'){
  const pos=this.v(x,y,z);
  this.npc.push({id,x:pos.x,y:pos.y,z:pos.z,h:this.site.angle+heading,model,name,job,pose})
 }
 label(text,x,y,z,w,h,rot=0,ink='#12343c',bg=null,sub='',family='Microsoft YaHei UI'){
  const W=clamp(Math.round(w/h*180),120,1536),H=Math.round(W*h/w);
  const draw=()=>{
   let c=canvas(W,H);
   if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}
   c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';
   c.font='bold '+Math.round(H*(sub?.43:.65))+'px "'+family+'", sans-serif';
   c.fillText(text,W/2,H*(sub?.376:.52),W*.925);
   if(sub){c.font='500 '+Math.round(H*.18)+'px Arial,sans-serif';c.fillText(sub,W/2,H*.763,W*.9)}
   return CampusPrint.make(c)
  };
  const map=D.k==='nus'?draw():campusSheet(JSON.stringify(['plate',text,W,H,ink,bg,sub,family]),draw);
  const m=new T.MeshBasicMaterial({map,transparent:!bg,depthWrite:!!bg});
  const obj=new T.Mesh(new T.PlaneGeometry(w,h),m);
  CampusPrint.bind(obj);
  obj.name=text;obj.position.set(x,y,z);obj.rotation.y=rot;this.root.add(obj);
  return obj
 }
 door(x,y,z,w,height,side,title,sub,bronze=false){
  const door={x,y,z,w,parts:[],open:0,side},metal=0x365058,light=0xc6cbbe;
  this.doors.push(door);
  const edge=w/2, span=w*1.68;
  this.box(x,y+height+.18,z,span+.12,.36,.31,metal);
  this.box(x,y+.036,z,span,.072,.52,0x665f52);
  this.lamp(x,y+height-.048,z+side*.12,w,.044,.045,0xbaffeb);
  this.box(x,y+height+.655,z,span,.633,.28,bronze?0x312c26:0x154756);
  this.label(title,x,y+height+.66,z+side*.154,span*.85,.56,side<0?PI:0,'#fff4d7',null,sub);
  this.label('出  口',x,y+height+.66,z-side*.154,2.4,.56,side<0?0:PI,'#ebfff3',null,'EXIT');
  for(const s of [-1,1]){
   this.box(x+s*span*.5,y+height*.5,z,.16,height,.23,metal);
   this.box(x+s*edge,y+height*.5,z,.08,height,.18,light);
   const f=(span-w)/2,b=x+s*(edge+f/2);
   this.part('glass',b,y+height/2,z,f,height-.08,.038,0x9ebcc4);
   this.box(b,y+1.1,z,f,.106,.068,0x80b8b9);
   this.hit(b,y,z,f,height,.2);
   const leaf=new T.Group();leaf.name='自动移门';leaf.position.set(x+s*w/4,y,z+.105);
   door.parts.push([s,leaf]);this.root.add(leaf);
   const cuboid=(a,b,c,W,H,D,col,alpha=1)=>{
    const mat=new T.MeshStandardMaterial({color:col,roughness:alpha<1?.058:.36,metalness:alpha<1?.22:.62,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1});
    const o=new T.Mesh(new T.BoxGeometry(W,H,D),mat);o.position.set(a,b,c);leaf.add(o)
   };
   cuboid(0,height/2,0,edge,height,.025,bronze?0x25393d:0xadcdd3,bronze?.50:.19);
   for(const j of [-1,1])cuboid(j*(edge/2-.034),height/2,0,.062,height,.076,metal);
   for(const Y of [.09,1.1,height-.07])cuboid(0,Y,0,edge,Y>1&&Y<1.5?.058:.127,.063,Y===1.1?0xc3ebdf:metal);
   cuboid(-s*(edge/2-.138),1.12,side*.086,.044,.66,.046,0xffd28d);
   this.joinRail(leaf,true)
  }
 }
 // Merge the opaque rails per leaf while retaining a single moving
 // glass panel. Only for unrotated RoomKit door assemblies.
 compactDoors(){
  for(let d of this.doors)for(let [,leaf]of d.parts)this.joinRail(leaf)
 }
 // Glass and frame can move together, but only the glass needs alpha
 // sorting. Metallic rails and handles keep their original physical finish.
 joinRail(leaf,metal=false){
   if(leaf.userData.joinedRails)return;
   let p=[],c=[],idx=[];
   for(let child of [...leaf.children]){
    if(child.material.transparent)continue;
    const g=child.geometry,u=g.attributes.position,n=g.attributes.normal,base=p.length/3;
    const rgb=child.material.color;
    for(let i=0;i<u.count;i++){
     p.push(u.getX(i)+child.position.x,u.getY(i)+child.position.y,u.getZ(i)+child.position.z);
     let t=metal?1:.79+.16*n.getY(i)+.12*n.getZ(i);
     c.push(rgb.r*t,rgb.g*t,rgb.b*t)
    }
    for(const i of g.index.array)idx.push(base+i);
    leaf.remove(child);g.dispose();child.material.dispose()
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();
   const material=metal?new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.62}):new T.MeshBasicMaterial({vertexColors:true});
   leaf.add(new T.Mesh(g,material));leaf.userData.joinedRails=true
 }
 sideDoor(x,y,z,w,height,side,title,sub){
  // Reuse the same rail, side panels and collision tolerances for an east/west door.
  const frame=Object.create(this);
  frame.part=(k,u,v,l,a,b,c,t)=>this.part(k,x+l,v,z-u,c,b,a,t);
  frame.hit=(u,v,l,a,b,c)=>this.hit(x+l,v,z-u,c,b,a);
  frame.label=(t,u,v,l,a,b,angle,...other)=>this.label(t,x+l,v,z-u,a,b,angle+PI/2,...other);
  frame.door(0,y,0,w,height,side,title,sub);
  const d=this.doors[this.doors.length-1];Object.assign(d,{x,z,across:true});
  for(const [,o] of d.parts){
   o.position.set(x+o.position.z,y,z-o.position.x);o.rotation.y=PI/2
  }
 }
 surface(key){
  const opt={roughness:key==='metal'?.29:key==='floor'?.235:key==='wood'?.56:.78,metalness:key==='metal'?.57:.03,envMapIntensity:.21};
  if(key==='spines')return new T.MeshStandardMaterial({map:this.spines,roughness:.93,envMapIntensity:.16,emissiveMap:this.spines,emissive:0xf8ead4,emissiveIntensity:.56});
  if(key==='lamp')return new T.MeshBasicMaterial({});
  if(key==='glass')return new T.MeshStandardMaterial({transparent:true,opacity:.21,metalness:.32,roughness:.09,depthWrite:false,envMapIntensity:.97});
  const m=new T.MeshStandardMaterial(opt);
  const maps=this.maps,ao=this.ao;
  const lights=this.decks;
  // Identical lighting expressions can share one program. Material
  // roughness and metalness remain per draw. Keep specialised rooms on
  // their own keys when they override the grain or lighting function.
  const common=this.grain===RoomKit.prototype.grain&&this.illuminate===RoomKit.prototype.illuminate;
  const signature=common&&key!=='floor'&&key!=='wood'?'solid':key;
  m.customProgramCacheKey=()=> 'libraryLight_'+signature+(lights?'_raised':'');
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{insideNight:Venues.night,insideGold:Venues.gold,roomSurface:maps[key==='wood'?'birch':key==='floor'?'terrazzo':'render'],shadeLow:{value:ao[0]},shadeHigh:{value:ao[1]}});
   s.vertexShader='varying vec3 roomPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomPos=(instanceMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader='varying vec3 roomPos;uniform float insideNight,insideGold;uniform sampler2D roomSurface,shadeLow,shadeHigh;\n'+s.fragmentShader
    .replace('#include <map_fragment>',this.grain(key))
    .replace('#include <opaque_fragment>',this.illuminate(key)+'\n#include <opaque_fragment>');
   if(lights){
    s.uniforms.insideDeck={value:lights};
    s.fragmentShader='uniform vec2 insideDeck;\n'+s.fragmentShader
     .replace('step(4.52,roomPos.y)','step(insideDeck.y-.18,roomPos.y)')
     .replace('mix(.18,4.7,highRoom)','mix(insideDeck.x,insideDeck.y,highRoom)')
   }
   if(key==='floor')ContactLight.project(s,true)
  };
  return m
 }
 grain(key){
  if(key==='floor')return [
   'vec2 tiles=roomPos.xz/1.04;',
   'vec2 joint=abs(fract(tiles+.5)-.5);',
   'vec2 aa=fwidth(tiles)+.0001;',
   'vec2 line=1.-smoothstep(aa*.26,.0026+aa*.93,joint);',
   'vec3 sand=texture2D(roomSurface,roomPos.xz*.258).rgb;',
   'diffuseColor.rgb*=clamp(vec3(.73)+sand.g*1.77,.56,1.37)*(1.-max(line.x,line.y)*.19);'
  ].join('\n');
  if(key==='wood')return [
   'vec2 grain=vec2(roomPos.x*.35+roomPos.z*.04,roomPos.y*.48+roomPos.z*.5);',
   'float fibres=texture2D(roomSurface,grain).r;',
   'diffuseColor.rgb*=clamp(.78+fibres*4.67,.7,1.32);'
  ].join('\n');
  return 'diffuseColor.rgb*=.90+texture2D(roomSurface,vec2(roomPos.x+roomPos.z,roomPos.y+roomPos.z)*.37).r*.436;'
 }
 illuminate(key){
  return [
   'float highRoom=step(4.52,roomPos.y);',
   'vec2 planUV=vec2(.5+roomPos.x/51.2,.5-roomPos.z/102.4);',
   'float footShadow=mix(texture2D(shadeLow,planUV).r,texture2D(shadeHigh,planUV).r,highRoom);',
   'vec2 lightGrid=cos(roomPos.xz*vec2(.785398,1.0472));',
   'float lampExposure=.853+.103*lightGrid.x+.044*lightGrid.y;',
   'float outside=smoothstep(35.,51.,abs(roomPos.z));',
   'float lift=clamp(roomPos.y-mix(.18,4.7,highRoom),0.,3.);',
   'float occlusion=mix(footShadow,1.,smoothstep(-.035,.61,lift));',
   'vec3 skyWarm=mix(vec3(.97,1.,1.08),vec3(1.36,.81,.49),insideGold);',
   'vec3 warmLight=mix(vec3(1.01,.94,.837),vec3(1.05,.89,.728),insideNight);',
   'float edgeGlow=outside*(1.-insideNight);',
   'vec3 studio=(warmLight*(.605+insideNight*.115)*lampExposure+skyWarm*.22*edgeGlow)*diffuseColor.rgb;',
   'outgoingLight=(studio+outgoingLight*(.55+.21*outside))*(.945+.055*smoothstep(.0,.46,lift))*occlusion;',
   key==='floor'?'outgoingLight+=vec3(1.,.87,.66)*.054*pow(max(0.,lightGrid.x*lightGrid.y),4.)*occlusion;':''
  ].join('\n')
 }
 finish(){
  this.ao=this.shades.map(roomContactTexture);
  const v=new V(),size=new V(),q=new T.Quaternion(),rot=new T.Euler(),mat=new T.Matrix4(),col=new T.Color();
  for(const [kind,items] of this.layers){
   if(!items.length)continue;
   const g=this.geometry?.(kind)||(kind==='round'?new T.CylinderGeometry(1,1,1,18):new T.BoxGeometry());
   const material=this.surface(kind);
   if(kind!=='lamp'&&kind!=='glass'){material.roomAO=this.ao[0];material.upperAO=this.ao[1]}
   const object=new T.InstancedMesh(g,material,items.length);
   object.name='室内 · '+kind;
   if(kind==='round'&&g.type==='CylinderGeometry'&&items.length>=72&&g.parameters.radialSegments===18)CampusSeating.low.set(object,()=>new T.CylinderGeometry(1,1,1,7))
   object.receiveShadow=kind!=='glass'&&kind!=='lamp';object.castShadow=false;
   for(let i=0;i<items.length;i++){
    const [x,y,z,w,h,d,c,angle,ax,az]=items[i];
    const quat=angle?.isQuaternion?angle:q.setFromEuler(rot.set(ax,angle,az,'YXZ'));
    object.setMatrixAt(i,mat.compose(v.set(x,y,z),quat,size.set(w,h,d)));
    object.setColorAt(i,col.set(c))
   }
   object.computeBoundingSphere();this.root.add(object)
  }
  this.layers.clear();
  this.root.updateMatrixWorld(true)
 }
}
