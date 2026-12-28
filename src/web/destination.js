'use strict';
// Destination state belongs to the current campus. Saved camera positions stay in this browser.
let destination=null,highlights=null;
function coordinates(x,z){return (D.lat-z/D.my).toFixed(5)+'° N　'+(D.lon+x/D.mx).toFixed(5)+'° E'}
function hideInfo(){
 $('info').hidden=true;
 destination=null;
 if(highlights){scene.remove(highlights);highlights.geometry.dispose();highlights.material.dispose();highlights=null}
}
function highlight(b){
 if(!b)return;
 const points=[];
 for(let ring of b.p)for(let j=0;j<ring.length;j++){
  let [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length];
  let y=Math.max(height(x,z),height(u,v))+.24;
  points.push(x,y,z,u,y,v)
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
 highlights=new T.LineSegments(geometry,new T.LineBasicMaterial({color:0x8fffe6,transparent:true,opacity:.84,depthTest:true}));
 scene.add(highlights)
}
function getTargetBuilding(stop,x,z){
 if(!stop||stop[0]==='钟塔')return null;
 const b=D.b.find(b=>b.i&&Math.hypot(b.x-x,b.z-z)<5)||D.b.find(b=>b.i&&Math.hypot(b.x-x,b.z-z)<24&&inside(x,z,b.p));
 return b||null
}
function select(n,x,z,b){
 stopTour();closePanel();if(mapOpen)toggleMap();hideInfo();
 const stop=school.poi.find(p=>p[0]===n&&Math.abs(p[1]-x)<1);
 b=b||getTargetBuilding(stop,x,z);
 const original=stop?cameraAtStop(stop):b?buildingView(b):null;
 if(original)goto(original,stop?2.1:1.85);else focusAt(x,z,144,22);
 const info=$('info');
 const title=n||b?.zh||(b?.k==='res'?'住宅楼':'未命名建筑');
 destination={x,z,b,stop,title,bearing:original?Math.atan2(original.p.x-x,original.p.z-z):.4};
 highlight(b);
 info.innerHTML='<header><span></span><button title="关闭">'+icon('close')+'</button></header>';
 info.querySelector('span').textContent=title;
 info.querySelector('button').onclick=hideInfo;
 function row(t,cls=''){
  let p=document.createElement('div');p.className=cls;p.textContent=t;info.append(p);return p
 }
 if(b?.zh&&![title,b.n===title?'':b.n].includes(b.zh))row(b.zh,'alias');
 if(b){
  const source=b.sourceLabel|| (b.design?'设计复原 · 公开主体高度':b.manual?'航拍图定位 · 外形与高度估算':['体量估算','按标注楼层换算','地图标高','遥感辅助估算','按公开资料楼层换算','公开建筑高度'][b.s]||'估算');
  if(b.retired)row('原图位置 · 当前不作站点导航','measure');
  else row(b.tower?'主体 '+b.h+' m　·　构架顶 '+b.tower+' m':'约 '+b.h+' m　·　轮廓 '+b.a.toLocaleString()+' m²','measure');
  if(b.roofRGB)row('屋顶色调参考卫星像元','origin');
  let text=row(source+([1,4].includes(b.s)?'　'+b.l+' 层':'')+(b.parts?'　·　'+b.parts.length+' 个分部':''),'origin');
  if(b.sourceUrl){const a=document.createElement('a');a.rel='noopener noreferrer';a.target='_blank';a.href=b.sourceUrl;a.textContent=' 资料 ↗';text.append(a)}
 }
 const posRow=row(coordinates(x,z),'coord');
 if(b&&D.b.includes(b)){
  const code=document.createElement('span');code.className='sceneCode';code.textContent=buildingCode(b);code.title='建筑表编号 · 按 / 可搜索';posRow.prepend(code)
 }
 if(stop?.[7])row(stop[7],'caption');
 if(D.k==='seu'&&(b?.id==='seu-engineering'||stop?.[0]==='工科综合科研大楼')){
  button(info,InstituteSite.active?'重新载入 · 看建成设计':'重新载入 · 看 2026 年 11 月施工外观',InstituteSite.switchStage,'flyby').insertAdjacentHTML('afterbegin',icon('arrow'))
 }
 if(D.k==='seu'&&(b?.meiSite||b?.id===630142838||stop?.[0]==='梅园宿舍综合体')){
  button(info,MeiSite.active?'重新载入 · 看施工前地块':'重新载入 · 看 2026 年 11 月施工外观',MeiSite.switchStage,'flyby').insertAdjacentHTML('afterbegin',icon('arrow'))
 }
 if(D.k==='seu'&&stop){
  const views={
   '梅园宿舍综合体':MeiSite.active?['meisite','到围挡外看两组宿舍']:['eastpost','到原图快递点外廊'],
   '宿迁玫瑰园':['rose','沿花径走向庭石'],
   '小火车人才专列':['train','走到车头看湖畔木站台'],
   '悠湖公园零碳篮球场':['ucourt','到红网球场外的广场'],
   '悠居酒店':['youju','穿过门厅到湖边水榭'],
   '悠谷未来网络中心':['yougu','到街口看铜色圆厅'],
   '悠湖街':['youstreet','沿街向南走'],
   '悠湖湾购物公园':['bayview','看弧形玻璃带'],
   '南京上秦淮假日酒店':['holake','站在临湖门厅前'],
   '秣周东路站 · 2 号口':['metrohy','到地铁站入口'],
   '悠湖过街连桥':['hubridge','走上北侧楼梯'],
   '秣周东路南侧拱廊':['uarch','从临街广场看红砖拱廊'],
   '未来网络科技中心':['netsouth','到秣周东路南侧广场'],
   '未来技术楼':['future','到南侧前庭看立面'],
   '东北门':['northeast','到拱形门柱前'],
   '图书馆东侧水廊':['waterhall','从廊内看水面'],'桃园商业网点':['taomarket','到食堂之间的小巷'],
   '焦廷标馆':['jwest','到西南广场'],'九龙湖校医院':['hospital','从停车场看门厅'],
   '东大梅园':['plumpool','到池边看香海堂'],
   '两江北路三孔桥':['liangbridge','沿便道走过桥'],'得月台':['deyue','到水边看台前'],
   '西门':['westgate','从门楼正面看'],'北门':['northlane','走人行通道'],'东门':['eastgate','到校名石前'],
   '南门':['badge','到校徽旁'],'国旗广场':['flag','看升旗台'],'大草坪':['lawn','沿弧道走走'],
   '桃园田径场':['taoseat','登上桃园看台'],'梅园田径场':['meirun','到梅园跑道'],'橘园田径场':['jurun','到橘园跑道'],
   '九龙湖体育馆':['sporthall','看西广场和入口'],'九龙湖游泳馆':['archpool','沿弧顶南侧漫步'],
   '钟山书院':['pines','到双松之间'],'人文社科综合楼':['hmcourt','从庭院上楼梯'],'至善亭':['pavilion','到亭前台阶'],
   '行政办公楼':['administration','看行政楼门廊'],'金智楼':['jinzhi','到北侧广场'],'九曲桥':['riverbend','到桥上的木椅旁'],
   '无线谷北广场':['wvnorth','到北广场喷泉旁'],'无线谷西区':['wvpark','沿西区花园漫步'],'悠湖双塔':['wvtwin','看双塔与裙楼']
  };
  const v=views[stop[0]];
  if(v)button(info,v[1],()=>WalkIn.go(v[0]),'flyby').insertAdjacentHTML('afterbegin',icon('walk'))
 }
 if(D.k==='seu'&&(b?.id===1056927538||stop?.[0]==='两江北路三孔桥'||stop?.[0]==='人文社科综合楼')){
  button(info,'到人文楼临湖平台',()=>WalkIn.go('quay'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'))
 }
 if(D.k==='seu'&&(b?.plum||stop?.[0]==='东大梅园')){
  const spot={portal:'plumgate',xiang:'xianghall',snow:'xiangxue',both:'yiliang',clear:'qingfen'}[b?.plum];
  button(info,spot?'走近'+b.n:'走到芳馨门廊前',()=>WalkIn.go(spot||'plumgate'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'));
  if(spot!=='yiliang')button(info,'穿过宜两亭',()=>WalkIn.go('yiliang'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'))
 }
 if(D.k==='seu'&&(b?.id===299961611||stop?.[0]==='橘园食堂')){
  for(const [code,label] of [['juyuan','从东广场进楼'],['jucanteen','一楼大厅 · 取餐'],['juflavour','二楼风味餐厅']])
   button(info,label,()=>WalkIn.go(code),'flyby').insertAdjacentHTML('afterbegin',icon('walk'))
 }
 if(D.k==='seu'&&(b?.valley==='hall'||stop?.[0]==='江宁无线谷')){
  button(info,'沿水池走近实验室',()=>WalkIn.go('valley'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'));
  button(info,'看北广场与研发楼',()=>WalkIn.go('wvnorth'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'));
  button(info,'到科研连廊下',()=>WalkIn.go('wvcourt'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'))
 }
 if(D.k==='nus'&&b?.id===139970613){
  button(info,'从 E4 庭院进楼',()=>WalkIn.go('e4'),'flyby').insertAdjacentHTML('afterbegin',icon('walk'));
  button(info,'直达七层 · E4-07-06',()=>WalkIn.go('e40706'),'flyby').insertAdjacentHTML('afterbegin',icon('arrow'))
 }
 if(D.k==='seu'){
  const court=CourtPark.venues.find(v=>v.title===n||Math.hypot(v.x-x,v.z-z)<4);
  if(court)button(info,'观战　·　'+court.theme.city+court.theme.title+'主场',()=>CourtDay.open(court.i),'flyby').insertAdjacentHTML('afterbegin',icon('play'))
 }
 let route=flybyFor(destination);
 if(route)button(info,route.name,()=>beginFlyby(route),'flyby').insertAdjacentHTML('afterbegin',icon('play'));
 let actions=row('','actions');
 button(actions,b?.gateways?.some(v=>v.estimated)?'示意入口':b?.gateways?'看入口':'地面看',groundDestination,'');button(actions,'换个角度',nextBearing,'');button(actions,'俯瞰',overlook,'');button(actions,'环绕',orbitTarget,'').title='环绕目标一周 (O)';
 info.hidden=false
}
function nextBearing(){
 const d=destination;if(!d)return;
 d.bearing+=PI*.32;
 const size=d.b?clamp(Math.sqrt(d.b.a)*1.52+d.b.h*.51+34,62,245):118;
 const u=d.x+Math.sin(d.bearing)*size,v=d.z+Math.cos(d.bearing)*size,y=d.b?.y??height(d.x,d.z)+12;
 goto(view(u,Math.max(solidHeight(u,v)+10,y+size*.39),v,d.x,d.z,y-(d.b?.h||10)*.37))
}
function overlook(){
 const d=destination;if(!d)return;
 let y=(d.b?.y||height(d.x,d.z))+clamp(Math.sqrt(d.b?.a||3400)*1.93,110,320);
 goto(view(d.x,y,d.z+8,d.x,d.z,height(d.x,d.z)))
}
// Try points on the entrance side. A usable landing has open sky or a tall
// enough canopy and clear sight lines to the doors and ground-floor windows.
function entranceView(b){
 if(!b?.gateways)return null;
 let best;
 for(let {xz:[x,z],elev,angle,width,door} of b.gateways){
  const target=elev+clamp(door*.53,1.52,2.03),trees=visibleTrees.filter(t=>Math.abs(t[0]-x)<54&&Math.abs(t[1]-z)<54);
  for(let shift of [0,.12,-.12,.31,-.31,.49,-.49,.71,-.71,.89,-.89,1.05,-1.05,1.16,-1.16]){
   const u=-Math.sin(angle+shift),v=Math.cos(angle+shift);
   for(let scale of [1,.83,1.28,.64,1.56,.51,.42,.33,.259,.205,.169,.132,.102]){
    const length=clamp(width*1.5+.2*b.h,17,33)*scale;
    if(length<1.83)continue;
    const X=x+u*length,Z=z+v*length;
    const eye=Math.max(height(X,Z),elev)+1.81;
    if(!validLanding(X,Z,eye))continue;
    const ground=pedestrianY(X,Z,true,eye),y=ground+1.79;
    if(!Number.isFinite(ground)||ground>elev+3.6||!freePoint(X,y,Z))continue;
    let score=(length<3.58?7:0)+Math.abs(shift)*6+Math.abs(1-scale)*5+Math.max(0,Math.abs(elev-ground)-2)*1.68;
    if(motorRoad(X,Z))score+=8;
    if(best&&score>=best.score)continue;
    for(let [a,c,r,deck] of trees){
     const t=clamp(((a-x)*u+(c-z)*v)/length,0,1);
     const dist=Math.hypot(x+t*length*u-a,z+t*length*v-c);
     const h=lerp(target,y,t)-(deck??height(a,c));
     if(dist<.56||dist<.048*r&&h>r*.024&&h<r*.145){score+=14;break}
     if(dist<1.7)score+=3
    }
    for(let d=length-.21;d>.56;d-=.21){
     const A=x+d*u,Z=z+d*v,y0=lerp(target,y,d/length);
     if(solidHeight(A,Z,y0+.05)>y0-.14||ceilingAt(A,Z,y0)<y0+.08){score+=18;break}
    }
    if(!best||score<best.score)best={score,v:view(X,y,Z,x,z,target)};
    if(score===0)return best.v
   }
  }
 }
 return best?.score<17?best.v:null
}
function groundDestination(){
 const d=destination;if(!d)return;
 const {x,z,b}=d,base=height(x,z);
 let entrance=entranceView(b);if(entrance){goto(entrance,1.9);travel.land=true;return}
 const scale=b?Math.sqrt(b.a):23;
 const target=b?b.y-b.h+Math.min(b.h*.39,13):base+Math.min(7,d.stop?.[6]||3.3);
 let best;
 for(let i of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
  const a=d.bearing+i*PI/6,u=Math.sin(a),v=Math.cos(a);
  let edge=0;
  if(b)for(let r=2;r<Math.min(235,scale*2.7+28);r+=1.8)if(inside(x+r*u,z+r*v,b.p))edge=r;
  let offset=b?clamp(b.h*.93,13,53):25;
  for(let h of [1,.74,.51,1.23,1.5]){
   const L=edge+offset*h,X=x+L*u,Z=z+L*v;
   if(Math.max(Math.abs(X),Math.abs(Z))>D.r-65)continue;
   if(!validLanding(X,Z))continue;
   let ground=pedestrianY(X,Z);
   let score=Math.abs(i)*3+Math.abs(h-1)*8;
   for(let r=L-1;r>edge+1;r-=1.7){
    const U=x+r*u,W=z+r*v;
    if(solidHeight(U,W)>lerp(target,ground+1.79,r/L)){score+=28;break}
   }
   if(D.trees.some(([tx,tz])=>Math.abs(tx-X)<1.9&&Math.abs(tz-Z)<1.9))score+=12;
   if(!best||best.score>score)best={score,v:view(X,ground+1.8,Z,x,z,target)}
   if(score===0)break
  }
  if(best?.score===0)break
 }
 if(!best){notice('附近没有合适落点，可按 G 在当前位置落地');return}
 goto(best.v,1.9);travel.land=true
}
let favorites=[];
const cameraKey='campusflight-views-v1';
try{
 let data=JSON.parse(localStorage.getItem(cameraKey)||'[]');
 if(Array.isArray(data))favorites=data.filter(v=>v&&typeof v.k==='string'&&typeof v.name==='string'&&Array.isArray(v.pose)&&v.pose.length===5&&v.pose.every(Number.isFinite)).slice(0,80)
}catch{}
function storeCameras(){
 try{localStorage.setItem(cameraKey,JSON.stringify(favorites));return true}catch{return false}
}
function saveCamera(){
 if(!window.ready)return;
 let {x,y,z}=camera.position;
 let nearest=school.poi.map(v=>[v,Math.hypot(v[1]-x,v[2]-z)]).sort((a,b)=>a[1]-b[1])[0];
 const name=destination?.title||(nearest&&nearest[1]<300?nearest[0][0]+' 附近':school.sub)+' · '+Math.round(y-height(x,z))+' m';
 let pose=[x,y,z,yaw,pitch];
 if(favorites.some(v=>v.k===D.k&&v.pose.every((a,i)=>Math.abs(a-pose[i])<(i<3?.35:.02)))){notice('这个视角已收藏');return}
 if(favorites.length>=80){notice('收藏已满，可在地标面板中移除旧视角');return}
 favorites.unshift({name,k:D.k,pose});
 notice(storeCameras()?'已收藏当前视角，按 / 查看':'已在本次浏览中收藏')
}
function cameraList(parent,q){
 const list=favorites.filter(v=>v.k===D.k&&v.name.toLowerCase().includes(q));
 if(!list.length)return;
 let group=document.createElement('div');group.className='saved';parent.append(group);
 let h=document.createElement('p');h.textContent='我的视角';group.append(h);
 for(let shot of list){
  let row=document.createElement('div');group.append(row);
  button(row,shot.name,()=>{
   stopTour();closePanel();hideInfo();
   let [x,y,z,yaw,pitch]=shot.pose;goto({p:new V(x,y,z),yaw,pitch},1.9)
  },'row');
  let del=button(row,'×',()=>{favorites=favorites.filter(t=>t!==shot);storeCameras();row.remove();if(!group.querySelector('button'))group.remove()},'forget');
  del.title='移除此收藏'
 }
}

