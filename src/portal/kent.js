'use strict';
const source=/*STOPS*/{};
const {groups:areas,stops,pictures,pairs}=source;
const get=id=>document.getElementById(id);
const text=(id,x)=>get(id).textContent=x;
const all=areas.flatMap(a=>a[3]);
// Numbered pins are area selectors. Several entrances can occupy the
// same building and floor, so no single pin implies a precise doorway.
const pins={
 engineering:[-457,-147],computing:[-70,314],utown:[-349,-668],colleges:[-135,-890],north:[-319,-1130],
 library:[-330,160],biz:[-34,620],alumni:[-329,560],design:[-671,77],central:[138,-129],medicine:[669,302],science:[511,43]
};
const guided=new Set('cdetour engsign ccschool librarywalk e4return lunchwalk bookwalk comwalk comreturn bizwalk bizreturn ccwalk ccback lectwalk lectback shelfwalk shelfback tahirwalk tahirback pinewalk pineback orchidwalk orchidback chefwalk chefback seedwalk seedback hallwalk hallback stagewalk stageback grovewalk groveback forumwalk forumback'.split(' '));
const number=i=>String(i+1).padStart(2,'0');
const glyph=id=>'<svg class="glyph" aria-hidden="true"><use href="#'+id+'"/></svg>';
let area,group,choice,shareTimer,pressed=-1;
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·•_,.\-–—/()]/g,'');
const index=[];
const url=k=>'CampusFlight.html?walk='+encodeURIComponent(k)+'&avatar='+(get('avatar').checked?1:0)+'#nus';
function make(tag,p,content=''){
 const el=document.createElement(tag);el.textContent=content;p.append(el);return el
}
function hide(){
 get('findings').hidden=true;pressed=-1
}
function clear(){
 get('query').value='';get('clearQ').hidden=true;document.querySelector('kbd').hidden=false;hide()
}
function scrollIn(el){
 const box=el.parentElement;
 if(box.scrollWidth>box.clientWidth+1)box.scrollLeft+=el.getBoundingClientRect().left-box.getBoundingClientRect().left-box.clientWidth/2+el.clientWidth/2
}
function press(el,on){
 el.setAttribute('aria-pressed',on?'true':'false');
 if(on)scrollIn(el)
}
function actionLinks(){
 get('start').href=url(choice);get('start').setAttribute('aria-label','出发 · '+stops[choice][0]);
 get('shareBox').hidden=get('hint').hidden=true;
 for(const el of document.querySelectorAll('[data-walk]'))el.href=url(el.dataset.walk)
}
async function share(k){
 const value=new URL(url(k),location.protocol==='file:'?'https://passiondong.github.io/campus-flight/':location.href).href;
 get('shareBox').hidden=get('hint').hidden=true;
 clearTimeout(shareTimer);
 try{
  await navigator.clipboard.writeText(value);
  text('hint','已复制游戏链接 · '+stops[k][0]);get('hint').hidden=false;
  shareTimer=setTimeout(()=>get('hint').hidden=true,3100)
 }catch{
  const block=get('shareBox'),el=get('url');
  block.hidden=false;el.value=value;el.focus();el.select();
  block.scrollIntoView({block:'nearest'})
 }
}
function show(a,g,push=true,spot=g[0]){
 hide();area=a;group=g;choice=spot;
 const [key,title,english,rows]=a;
 const [id,name,story,ids]=g;
 const points=ids.split(' '),selected=rows.indexOf(g);
 const chosen=choice!==id;
 get('destination').hidden=!chosen;
 text('destination',chosen?'出发位置　'+stops[choice][0]:'');
 const shown='肯特岗漫游 · '+(chosen?stops[choice][0]:name)+' | 云游校园';
 text('area',title);text('english',english);
 text('position',number(selected)+' / '+number(rows.length-1));
 text('building',name);text('detail',story);
 document.title=shown;
 const picture=get('photo');picture.alt=name+' · 游戏实景';picture.src=pictures[id];
 const match=pairs[id];
 const museum=['lkdino','lkwhale','lkheritage'].includes(id);
 get('pair').hidden=!(match||museum);
 get('pair').firstChild.nodeValue=museum?'博物馆导览 ':'同机位对照 ';
 if(museum)get('pair').href='museum.html';
 else if(match)get('pair').href='walkthrough.html#nus-'+match;
 get('compare').href='walkthrough.html#nus-'+(match||rows.map(r=>pairs[r[0]]).find(Boolean)||'engsign');
 for(const el of document.querySelectorAll('[data-region]'))press(el,el.dataset.region===key);
 const bar=get('groups');bar.replaceChildren();
 for(const row of rows){
  const el=make('button',bar,row[1]);el.type='button';
  el.onclick=()=>show(a,row);press(el,row===g)
 }
 scrollIn(bar.children[selected]);
 const panel=get('stops');panel.replaceChildren();
 text('spotHead',points.length+' 个可进入的位置');
 for(const k of points){
  const row=make('div',panel);row.className='row';
  const el=make('a',row);el.dataset.walk=k;
  if(k===choice)el.setAttribute('aria-current','location');
  make('span',el,stops[k][0]);
  if(guided.has(k))make('small',el,'步行导览').className='guided';
  el.insertAdjacentHTML('beforeend',glyph('arrow'));
  const send=make('button',row);
  send.type='button';send.title='复制链接 · '+stops[k][0];
  send.setAttribute('aria-label',send.title);
  send.insertAdjacentHTML('beforeend',glyph('link'));
  send.onclick=()=>share(k);
 }
 actionLinks();
 if(push&&location.hash!=='#'+id)history.replaceState(null,'','#'+id)
}
function cycle(d){
 let r=area[3];show(area,r[(r.indexOf(group)+d+r.length)%r.length])
}
function route(){
 const id=location.hash.slice(1);
 const row=index.find(r=>r.k===id)||index[0];
 show(row.area,row.group,false,row.k)
}
function mapState(expanded){
 get('drawing').classList.toggle('expanded',expanded);
 get('toggle').setAttribute('aria-expanded',String(expanded));
 text('fold',expanded?'收起地图':'展开地图')
}
function search(){
 const raw=get('query').value.trim();
 const q=normal(raw),tokens=raw.split(/\s+/).map(normal).filter(Boolean);
 get('clearQ').hidden=!raw;document.querySelector('kbd').hidden=!!raw;
 if(!q){hide();return}
 const hits=[];
 for(const r of index){
  const n=r.str;
  const score=r.name===q?-1:r.alias.includes(q)?0:r.k===q?1:r.name.includes(q)?2:r.keywords.includes(q)?3:n.includes(q)?4:tokens.length>1&&tokens.every(s=>n.includes(s))?5:6;
  if(score<6)hits.push([score,r])
 }
 hits.sort((a,b)=>a[0]-b[0]);
 get('findings').hidden=false;
 text('hits',hits.length?hits.length+' 个结果 · 点击直接出发':'没有找到。试试 E4、食堂或图书馆。');
 const list=get('options');list.replaceChildren();
 pressed=-1;
 for(const [,r]of hits){
  const a=make('a',list,stops[r.k][0]);
  a.dataset.walk=r.k;a.href=url(r.k);
  make('small',a,r.area[1]+'　/　'+r.group[1]);
 }
 get('findings').scrollTop=0
}
function mount(){
 text('counts',areas.length+' 个片区　/　'+Object.keys(stops).length+' 个位置');
 for(const [i,row]of areas.entries()){
  const [id,title,,sections]=row;
  const pin=make('button',get('pins')),button=make('button',get('regions'));
  pin.className='pin';
  const [x,z]=pins[id];
  pin.style.left=((x+883)/1760*100)+'%';pin.style.top=((z+1300)/2170*100)+'%';
  for(const el of [pin,button]){
   el.type='button';el.dataset.region=id;el.setAttribute('aria-label',title);
   make('span',el,number(i));
   el.onclick=()=>{clear();mapState(false);show(row,sections[0])}
  }
  pin.title=title;button.append(title);
  for(const g of sections)for(const k of g[3].split(' ')){
   const [name,extra]=stops[k],keywords=normal(extra);
   index.push({area:row,group:g,k,name:normal(name),alias:extra.split(' ').map(normal),keywords,
    str:normal([k,name,extra,title,g[1],row[2]].join('|'))})
  }
 }
 get('toggle').onclick=()=>mapState(!get('drawing').classList.contains('expanded'));
 get('prev').onclick=()=>cycle(-1);get('next').onclick=()=>cycle(1);
 get('avatar').onchange=actionLinks;
 const field=get('query');
 field.oninput=search;
 field.onfocus=()=>{if(field.value)search()};
 get('clearQ').onclick=()=>{clear();field.focus()};
 field.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Escape'){clear();field.blur();return}
  const links=get('options').children;
  if(get('findings').hidden||!links.length)return;
  if(e.key==='Enter'){
   e.preventDefault();links[Math.max(0,pressed)].click();return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();links[pressed]?.classList.remove('active');
  const d=e.key==='ArrowUp'?-1:1;
  pressed=pressed<0?(d<0?links.length-1:0):(pressed+d+links.length)%links.length;
  links[pressed].classList.add('active');links[pressed].scrollIntoView({block:'nearest'})
 };
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.find'))hide()});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.find'))hide()});
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target.matches('input,textarea'))return;
  if(e.key==='/'){e.preventDefault();field.focus()}
  if(e.key==='ArrowLeft')cycle(-1);
  if(e.key==='ArrowRight')cycle(1);
  if(e.key==='Escape')hide()
 });
 get('send').onclick=()=>share(choice);
 window.addEventListener('hashchange',route);
 route()
}
mount();
