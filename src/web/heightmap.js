'use strict';
// Both paint layers are derived from the same building array as the meshes.
// They can be superimposed on either basemap. One Path2D per class keeps
// drawing cost stable when a distant view contains hundreds of small outlines.
let metric=0,metricCache=null;
const metricSchemes=[null,
 {colors:['#9af5d9','#bcdc65','#ffb85c','#f06875'],keys:['< 10 m','10–20 m','20–40 m','≥ 40 m'],
  group:b=>b.h>=40?3:b.h>=20?2:b.h>=10?1:0},
 {colors:['#51e1c3','#87beff','#f5ce69','#cc9bea'],keys:['标注高度','层数换算','遥感辅助','体量估算'],
  group:b=>[3,1,0,2,1,0][b.s]??3}
];
function buildingCode(b,k=D.k){return k+'-'+String(maps[k].b.indexOf(b)).padStart(4,'0')}
function buildingRecord(raw){
 const parts=/^(xdu|seu|nus|ntu|nwpu)[- _](\d{4})$/i.exec(String(raw||'').trim());
 if(!parts)return;
 const k=parts[1].toLowerCase(),b=maps[k].b[+parts[2]];
 if(!b)return;
 return {k,b,kind:'place',x:b.x,z:b.z,name:b.n||b.zh||'未命名建筑'}
}
function setMetric(mode){
 metric=mode;metricCache=null;hideMetric();
 const box=$('metricKey');box.replaceChildren();
 for(let n of [1,2])$('metric'+n).setAttribute('aria-pressed',String(n===mode));
 if(mode){
  const scheme=metricSchemes[mode];
  scheme.keys.forEach((label,j)=>{
   const key=document.createElement('span'),dot=document.createElement('i');
   dot.style.backgroundColor=scheme.colors[j];key.append(dot,document.createTextNode(label));box.append(key)
  })
 }
 drawMap()
}
function metricSetup(){
 for(let n of [1,2])$('metric'+n).onclick=()=>setMetric(metric===n?0:n);
 $('map').addEventListener('pointerleave',hideMetric);
 $('map').addEventListener('pointerdown',hideMetric);
 $('map').addEventListener('pointermove',inspectMetric)
}
function hideMetric(){
 $('metricProbe').hidden=true;
 if(metricCache)metricCache.hit=null
}
function metricHit(x,z){
 let best=null;
 for(const b of nearby(x,z)){
  if(!b.i||!inside(x,z,b.p))continue;
  if(!best||b.a<best.a)best=b
 }
 return best||D.b.find(b=>b.k==='cover'&&b.i&&inside(x,z,b.p))
}
function inspectMetric(e){
 if(!metric||!mapOpen||sketch.editing||atlas.drag||e.pointerType==='touch'||!metricCache)return;
 const m=$('map'),w=m.clientWidth,h=m.clientHeight,u=e.offsetX,v=e.offsetY;
 const x=atlas.x+(u-w/2)/atlas.s,z=atlas.z+(v-h/2)/atlas.s;
 const b=metricHit(x,z);
 if(!b){hideMetric();return}
 const box=$('metricProbe');
 if(b!==metricCache.hit){
  metricCache.hit=b;box.replaceChildren();
  const title=document.createElement('b'),note=document.createElement('span');
  title.textContent=(b.zh||b.n||'未命名建筑')+' · '+b.h+' m';
  note.textContent=buildingCode(b)+'　'+(b.frameDate?'施工外观 · ':b.designModel||b.design?'设计示意 · ':'')+(['体量估算','地图层数换算','地图高度','遥感辅助估算','公开层数换算','公开建筑高度'][b.s]);
  box.append(title,note)
 }
 box.hidden=false;
 box.style.left=clamp(u+box.offsetWidth+17<w?u+16:u-box.offsetWidth-13,5,w-box.offsetWidth-5)+'px';
 box.style.top=clamp(v-box.offsetHeight*.55,5,h-box.offsetHeight-5)+'px'
}
function makeMetric(){
 const scheme=metricSchemes[metric],paths=scheme.colors.map(()=>new Path2D()),scene=[];
 for(let b of D.b){
  if(!b.i)continue;
  let group=scheme.group(b),shape=new Path2D();
  for(const ring of b.p){
   for(let i=0;i<ring.length;i++)if(!i)shape.moveTo(...ring[i]);else shape.lineTo(...ring[i]);
   shape.closePath()
  }
  paths[group].addPath(shape);
  scene.push({b,shape,group})
 }
 return {k:D.k,scheme,paths,scene:scene.sort((a,b)=>b.b.a-a.b.a),hit:null}
}
function drawMetric(c,w,h,x,z,s){
 if(!metricCache||metricCache.k!==D.k)metricCache=makeMetric();
 const {paths,scene,hit,scheme}=metricCache;
 c.save();
 c.fillStyle=satelliteMap?'#05252952':'#091e25a0';c.fillRect(x-w/(2*s),z-h/(2*s),w/s,h/s);
 c.strokeStyle='#1b3c40';c.lineWidth=.68/s;
 for(let i=0;i<paths.length;i++){
  c.fillStyle=scheme.colors[i];c.fill(paths[i]);c.stroke(paths[i])
 }
 if(hit){
  const shape=scene.find(v=>v.b===hit)?.shape;
  if(shape){c.fillStyle='#fcffeb';c.strokeStyle='#063f44';c.lineWidth=1.67/s;c.fill(shape,'evenodd');c.stroke(shape)}
 }
 c.restore();
 if(s<.62||sketch.editing)return;
 c.save();
 c.font='bold '+(12/s)+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.fillStyle='#112f33';c.lineJoin='round';c.lineWidth=2.6/s;
 const used=[];
 for(let {b,group} of scene){
  if(b.a*s*s<710)break;
  const X=(b.x-x)*s,Z=(b.z-z)*s;
  if(Math.abs(X)>w*.5-12||Math.abs(Z)>h*.5-10||!inside(b.x,b.z,b.p))continue;
  if(used.some(([u,v])=>Math.abs(u-X)<27&&Math.abs(v-Z)<16))continue;
  let val=String(Math.round(b.h*10)/10);
  c.strokeStyle=b===hit?'#fcffeb':scheme.colors[group];c.strokeText(val,b.x,b.z);c.fillText(val,b.x,b.z);used.push([X,Z])
 }
 c.restore()
}
