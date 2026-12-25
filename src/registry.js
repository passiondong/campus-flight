// Jump directly from a GIS record into the offline flight scene.
const blockRows=/*BLOCKS*/;
const indexDialog=get('registry'),names=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
const norm=t=>String(t).toLowerCase().normalize('NFKC').replace(/[\s·.\-_]/g,'');
get('register').onclick=()=>{
 get('region').value=k;get('recordInput').value='';get('recordKind').value='';get('recordOrder').value='featured';
 fillIndex();indexDialog.showModal()
};
function fillIndex(){
 const q=norm(get('recordInput').value),region=get('region').value,type=get('recordKind').value;
 const mode=get('recordOrder').value;
 const hits=blockRows.filter(b=>{
  if(region&&b[0]!==region)return false;
  if(type==='hero'&&b[7]!=='专用构件或家族模型')return false;
  if(type==='planned'&&b[9]!=='设计或施工阶段示意')return false;
  if(type==='valley'&&b[7]!=='无线谷示意模型')return false;
  if(type==='labeled'&&!['地图高度标注','公开建筑高度'].includes(b[6]))return false;
  if(type==='unnamed'&&b[2]!=='未命名建筑')return false;
  if(type==='image'&&!b[11])return false;
  return !q||norm([b[1],b[2],b[3],b[6],b[8],b[9],b[12],maps[b[0]].campus.title].join(' ')).includes(q)
 });
 const rank=b=>(b[2]==='未命名建筑'?9:b[7]==='专用构件或家族模型'?0:b[7]==='地图建筑分部'?1:3);
 hits.sort((a,b)=>(mode==='tall'?b[4]-a[4]:mode==='size'?b[10]-a[10]:mode==='code'?a[1].localeCompare(b[1]):rank(a)-rank(b)||b[10]-a[10])||names.compare(a[2],b[2]));
 get('recordCount').textContent=hits.length+' 个轮廓 · '+(winter?'冬季':'夏季');
 const holder=get('indexes'),fragment=document.createDocumentFragment();
 holder.scrollTop=0;
 for(const [campus,id,name,other,meters,levels,basis,mode,keywords,state,area,hue] of hits){
  const link=document.createElement('a');
  link.href='CampusFlight.html?season='+(winter?'winter':'summer')+'&building='+id+'#'+campus;
  const insert=(tag,msg)=>{
   const el=document.createElement(tag);el.textContent=msg;return el
  };
  const mark=insert('span',campus.toUpperCase());mark.className='schoolCode';
  const label=document.createElement('div');label.append(insert('strong',name));
  const note=[id,other&&norm(name)!==norm(other)?other:'',state||(mode==='已并入相邻建筑'?mode:''),area.toLocaleString('zh-CN')+' m²'].filter(Boolean).join('  ·  ');
  label.append(insert('span',note));
  const stats=document.createElement('div');stats.append(insert('strong',meters+' m'),insert('span',basis));
  const arrow=document.createElement('i');arrow.innerHTML='<svg><use href="#up"/></svg>';
  link.append(mark,label,stats,arrow);
  fragment.append(link)
 }
 if(!hits.length){
  const msg=document.createElement('p');msg.textContent='没有匹配项。可以试试更短的名称或选择全部校区。';fragment.append(msg)
 }
 holder.replaceChildren(fragment)
}
for(let n of ['recordInput','region','recordKind','recordOrder'])get(n).oninput=fillIndex;
get('recordInput').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing)get('indexes').querySelector('a')?.click()
};
