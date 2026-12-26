'use strict';
// Four campuses share one local index. No query or coordinate leaves the browser.
const campusTerms={
 xdu:['XDU','西电','西电南校区','西安电子科技大学','Xidian University','Xidian'],
 seu:['SEU','东大','九龙湖','东南大学','Southeast University','Jiulonghu'],
 nus:['NUS','国大','新国大','新加坡国立大学','肯特岗','Kent Ridge','National University of Singapore'],
 ntu:['NTU','南大','南洋理工','南洋理工大学','南洋理工大学新加坡','南大新加坡','NTU Singapore','Nanyang Technological University']
};
const localNames={
 '钟塔':'钟楼 钟表 clock tower 西电大钟','图书馆':'library','南大牌坊':'Chinese Heritage Arch','中央图书馆':'CLB Central Library',
 'The Hive':'蜂巢 小笼包 UOB Innovation Hub Learning Hub South','The Arc':'Learning Hub North 圆弧','Gaia 商学院':'Wee Cho Yaw Plaza NTU business school 木构商学院',
 '艺术、设计与媒体学院':'ADM school of art design media 绿色屋顶 艺术学院','云南园':'Yunnan Garden 南大 花园','南大湖':'Nanyang Lake 南洋湖',
 '李光前自然历史博物馆':'LKCNHM Lee Kong Chian Natural History Museum dinosaur 恐龙','田径场':'体育场 操场 stadium sports field',
 '华裔馆':'Chinese Heritage Centre CHC','李文正图书馆':'图书馆 Library Li Wenzheng','九龙湖体育馆':'gym 体育中心',
 '大学体育中心':'USC University Sports Centre 体育馆','大学文化中心':'UCC auditorium Ho Bee 礼堂',
 'Crescent 与 Pioneer':'Crespion 先锋 宿舍','North Hill 北山宿舍区':'北山 Binjai Tanjong Banyan',
 'Nanyang Crescent 宿舍区':'Tamarind Saraca 宿舍 Hall 7','尤索夫伊沙楼':'YIH Yusof Ishak House','SDE4':'建筑学院 设计与环境学院',
 '南洋礼堂':'Nanyang Auditorium','The Wave':'波浪馆 体育馆','南洋湖畔展厅':'Nanyang Lake Pavilion'
};
function folded(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/[\s.·•_\-–—’'()、,，]/g,'')}
const finder=new Map(),sortName=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
function searchIndex(k){
 if(finder.has(k))return finder.get(k);
 const entries=[],used=new Set();
 const add=(item,text)=>{
  item.fields=text.filter(Boolean).map(folded);
  item.raw=text.filter(Boolean).join(' ').normalize('NFKC').toLowerCase();
  entries.push(item)
 };
 const code=schools[k],data=maps[k];
 if(k==='nus')for(const [walk,sub,...alias]of [
  ['office','七层办公室 · 直接进门','E40706','E4-07-06','E4 07 06','E4办公室','E4七楼办公室','工程四号楼办公室','E4 7层','07-06'],
  ['e4','从庭院进楼 · 电梯与楼梯','E4','Engineering 4','Engineering4','Engineering 4楼','工程四号楼','工程4楼','E4楼'],
  ['e40706','七层走廊 · 找门牌','E4 corridor','E4走廊','E4七层','七楼走廊']
 ]){
  const [name,x,z]=WalkIn.points.nus[walk];
  add({k,kind:'walk',walk,name,x,z,sub},[name,...alias])
 }
 for(let p of code.poi){
  let b=data.b.find(t=>t.i&&Math.hypot(t.x-p[1],t.z-p[2])<5);
  if(b&&p[0]!=='钟塔')used.add(b);
  else b=undefined;
  add({k,kind:'pin',p,b,name:p[0],x:p[1],z:p[2]},[p[0],b?.n,b?.zh,b?.alias,localNames[p[0]]])
 }
 for(let b of data.b){
  if(used.has(b))continue;
  const name=b.n||b.zh||'未命名建筑';
  add({k,kind:'place',name,b,x:b.x,z:b.z,idOnly:!b.i||!(b.zh||b.n||b.alias)},[b.n,b.zh,b.alias,b.hall,b.unit,b.hall&&b.unit?b.hall+' '+b.unit:null])
 }
 for(let route of flybys[k]){
  add({k,kind:'play',name:route.name,route},[route.name,...route.poIs])
 }
 for(let v of streetIndex(k)){
  add({...v},[v.name,v.kind==='road'?'道路 街道 路牌 road':'车站 站台 公交 校巴 bus stop'])
 }
 finder.set(k,entries);
 return entries
}
const placeDist=(x,z)=>Math.hypot(x-camera.position.x,z-camera.position.z);
function displayDistance(x,z){
 const d=placeDist(x,z);
 return d<999.5?Math.round(d)+' m':(d/1000).toFixed(1)+' km'
}
function findPlaces(raw){
 const match=buildingRecord(raw);if(match)return [match];
 let q=folded(raw),out=[];
 if(!q)return [];
 const nums=raw.match(/\d{1,3}\.\d{3,}/g);
 const id=raw.trim().match(/^(?:(?:https?:\/\/(?:www\.)?openstreetmap\.org\/)?(way|relation)[ /])?#?(-?\d{5,})(?:[?#].*)?$/i);
 const code=Object.keys(campusTerms).find(k=>campusTerms[k].some(s=>folded(s)===q));
 for(const [k,s] of Object.entries(schools)){
  const here=k===D.k;
  if(nums?.length===2){
   const [lat,lon]=nums.map(Number).sort((a,b)=>a-b),d=maps[k];
   const x=(lon-d.lon)*d.mx,z=(d.lat-lat)*d.my;
   if(Math.max(Math.abs(x),Math.abs(z))<d.r-65)out.push({k,kind:'coord',x,z,name:lat.toFixed(5)+'° N　'+lon.toFixed(5)+'° E',score:-200});
   continue
  }
  const schoolMatch=campusTerms[k].some(n=>folded(n).includes(q))||folded(s.title+s.sub).includes(q);
  if(schoolMatch)out.push({k,name:s.title,sub:s.sub,kind:'home',score:k===code?-180:45});
  if(code)continue;
  let campus=campusTerms[k].map(folded).filter(c=>q.startsWith(c)&&q.length>c.length).sort((a,b)=>b.length-a.length)[0];
  let term=campus?q.slice(campus.length):q;
  let tokens=raw.toLowerCase().normalize('NFKC').split(/\s+/).map(folded).filter(t=>t&&t!==campus);
  for(let entry of searchIndex(k)){
   const b=entry.b;
   if(id){
    const osmType=id[1]?.toLowerCase();
    if(b&&(String(b.id)===id[2]||String(-b.id)===id[2]&&b.id<0)&&(!osmType||osmType===(b.id<0?'relation':'way')))
     out.push({...entry,score:-150});
    continue
   }
   if(entry.idOnly){
    if(b?.manual&&String(b.id)===raw)out.push({...entry,score:-150});
    continue
   }
   const names=entry.fields;
   let rank=names[0]===term?0:names.includes(term)?2:entry.raw.split(/[\s·/]+/).includes(term)?5:names.some(n=>n.startsWith(term))?10:names.some(n=>n.includes(term))?16:tokens.length>1&&tokens.every(t=>names.some(n=>n.includes(t)))?23:100;
   if(b?.manual&&folded(b.id)===term)rank=0;
   if(rank===100)continue;
   let score=rank+(here?0:7)+(campus?-32:0)+(entry.kind==='place'?2:entry.kind==='play'?(names[0]===term?-2:10):['road','bus'].includes(entry.kind)?6:0);
   out.push({...entry,score,d:here&&entry.x!=null?placeDist(entry.x,entry.z):Infinity})
  }
 }
 return out.sort((a,b)=>a.score-b.score||sortName.compare(a.name,b.name)||a.d-b.d)
}
async function jumpTo(entry){
 if(!entry||loading)return;
 const {k,kind,x,z,name,b,p,route}=entry;
 closePanel();
 if(k!==D.k)await load(k);
 if(k!==D.k||!window.ready)return;
 if(kind==='walk'){WalkIn.go(entry.walk);return}
 if(kind==='home'){reset();return}
 if(kind==='play'){beginFlyby(route);return}
 if(kind==='road'||kind==='bus'){openStreet(entry);return}
 if(kind==='coord'){select('地图选点',x,z);return}
 select(name,x,z,b)
}
function search(){
 if(!openPanel('search','飞往目的地'))return;
 panel.insertAdjacentHTML('beforeend','<input type="search" autocomplete="off" placeholder="搜建筑、编号、航线或经纬度" aria-label="搜索四个校区" aria-controls="results" enterkeyhint="search"><div id="results"></div>');
 const input=panel.querySelector('input'),results=$('results');
 let index=-1;
 function title(text){
  const p=document.createElement('div');p.className='rubric';p.textContent=text;results.append(p)
 }
 function add(entry){
  const {k,kind,x,z,name,b,route}=entry,local=k===D.k;
  const note=kind==='walk'?entry.sub:kind==='play'?'低空航线 · '+route.seconds+' 秒':kind==='home'?entry.sub:kind==='pin'?'地标':kind==='coord'?'坐标':kind==='bus'?'公交站':kind==='road'?'道路':b?.zh&&b.zh!==name?b.zh:b?.n?'建筑':'OSM '+b?.id;
  const sub=[schools[k].en,note,local&&x!=null?displayDistance(x,z):''].filter(Boolean).join('　·　');
  const row=button(results,name,()=>jumpTo(entry),'row found',sub);
  row.insertAdjacentHTML('afterbegin',icon(kind==='walk'?'walk':kind==='play'?'play':kind==='home'?'home':kind==='pin'?'pin':'arrow'));
  row.onpointermove=()=>{results.querySelector('.pick')?.classList.remove('pick');index=-1};
 }
 function render(){
  const q=input.value.trim();results.replaceChildren();index=-1;panel.scrollTop=0;
  if(!q){
   if(D.k==='nus'){title('E4 · 工程四号楼');for(let e of searchIndex('nus'))if(e.kind==='walk')add(e)}
   cameraList(results,'');
   title('低空航线');
   flightButtons(results,'');
   const entries=searchIndex(D.k);
   title('校内地标　'+school.poi.length);
   for(let e of entries)if(e.kind==='pin')add(e);
   title('更多建筑');
   const extra=entries.filter(e=>e.kind==='place'&&!e.idOnly).sort((a,b)=>sortName.compare(a.name,b.name));
   for(let e of extra)add(e);
   title('校园道路与站点');
   for(let e of entries)if(e.kind==='road'||e.kind==='bus')add(e);
   return
  }
  const matches=findPlaces(q);
  if(matches.length){
   title(matches.length+' 个结果');
   for(let e of matches)add(e)
  }
  cameraList(results,q.toLowerCase());
  if(!results.childElementCount)title('没有匹配结果。试试校名、楼号或校区内坐标。')
 }
 input.oninput=render;
 input.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(!['Enter','ArrowUp','ArrowDown'].includes(e.key))return;
  const rows=Array.from(results.querySelectorAll('button:not(.forget)'));
  if(!rows.length)return;
  e.preventDefault();e.stopPropagation();
  if(e.key==='Enter'){rows[Math.max(index,0)]?.click();return}
  rows[index]?.classList.remove('pick');
  index=index<0?(e.key==='ArrowDown'?0:rows.length-1):(index+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;
  rows[index].classList.add('pick');rows[index].scrollIntoView({block:'nearest'})
 };
 render();if(!matchMedia('(pointer:coarse)').matches)input.focus()
}
