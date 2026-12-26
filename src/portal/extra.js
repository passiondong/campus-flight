 // All launch links are relative to the current deployment, including project subpaths.
 const local=location.protocol==='file:';
 const walks={
  seu:{lakeside:'月牙湾',library:'李文正图书馆',landing:'图书馆南门',reflection:'月牙湾 · 图书馆倒影',plaque:'图书馆门廊',bridge:'九曲桥',riverbend:'九曲桥 · 观景座',jiao:'焦廷标馆',foyer:'大学生活动中心',humanities:'人文社科综合楼',lecture:'教学区',shore:'湖岸步道',arena:'九龙湖体育馆',gate:'东门林荫道',south:'南大门',valley:'江宁无线谷'},
  nus:{e4:'E4 · 庭院',e40706:'E4 · 七层走廊',office:'E4-07-06 · 办公室',green:'Town Green',plaza:'大学城广场',sde:'SDE4',museum:'李光前自然历史博物馆',books:'图书馆廊桥',yih:'YIH 北侧入口',terrace:'学习露台',central:'中央图书馆',hall:'University Hall',erc:'教育资源中心',create:'CREATE',yusof:'Yusof Ishak House',usc:'体育中心'},
  ntu:{garden:'南大牌坊',hive:'The Hive',hivecourt:'The Hive · 采光中庭',gaia:'Gaia',gaiaeast:'Gaia · 东坡'},
  xdu:{tower:'钟塔广场',clock:'钟塔前',forum:'礼仪广场 · 扇形看台',atrium:'钟塔连廊',gallery:'D 楼过厅',east:'东门校名石',stone:'东门题词石'}
 };
 const streetTrips=[
  ['song','GUITAR','路边弹唱','听一段吉他，问问《下课以后》的歌词。','music'],
  ['reader','BOOK CLUB','长椅读书会','看看身旁的人在读什么，换一本推荐。','read'],
  ['jog','RUN CLUB','一起热身','找慢跑社的领跑员，沿树荫跑一小段。','run'],
  ['rest','JIULONGHU','坐在九曲桥上','在东大坐下来看看湖水，按 C 切换视角。','riverbend']
 ];
 for(const o of Object.values(walks))Object.assign(o,{music:'路边弹唱',read:'长椅读书会',run:'慢跑社'});
 const mainTrips=[
  ['lake','九龙湖 · 日落','湖畔散步','从月牙湾看夕阳映在图书馆的外墙上。'],
  ['flyover','空中 · 直升机','阿帕奇环校','从选中的学校起飞。按 K 环校，C 进入驾驶舱。'],
  ['boost','个人飞行','矢量飞行','从停机坪上空出发。按住 Shift 加速，E 上升，Q 下降。'],
  ['valley','九龙湖南侧','江宁无线谷','从中心楼前的广场向北漫步，看看校外街区的轮廓。']
 ];
 const utTrips=[
  ['utownwalk','大学城','Town Green','从绿地穿过廊下，走向教育资源中心。','green'],
  ['patio','大学城','学习露台','逛逛草坪北端的自习区，和同学聊聊。','terrace'],
  ['reading','肯特岗','中央图书馆','上台阶，穿过自动门。靠近空椅按 X 坐下。','central'],
  ['uhall','肯特岗','University Hall','沿着前庭草坪走向入口，抬头看门廊。','hall']
 ];
 const seuTrips=[
  ['seuCrown','湖畔','人文社科综合楼','沿玻璃基座走到庭院，抬头看塔顶的格栅。','humanities'],
  ['seuJiao','台阶前','焦廷标馆','走上台阶，看红色入口和折线形的金属屋面。','jiao'],
  ['seuTeach','教二','教学区','沿着教学楼前的林荫路散步，留意身边经过的自行车。','lecture'],
  ['seuLib','南广场','李文正图书馆','沿中轴走向门厅，回头看看月牙湾。','library']
 ];
 const e4Trips=[
  ['e4Entry','01　/　庭院','Engineering 4','沿连廊走向玻璃门，进门后在电梯前选楼层。','e4'],
  ['e4Hall','02　/　七层','七层走廊','沿地面标记走，在 E4-07-06 门牌前左转。','e40706'],
  ['e4Room','03　/　室内','E4-07-06 办公室','坐下打字、开台灯、放下卷帘。按 C 切换视角。','office']
 ];
 const homeGames=[
  ['spurs','橘园 · 菊菊园','圣安东尼奥马刺','马刺'],
  ['warriors','桃园','金州勇士','勇士'],
  ['bulls','梅园','芝加哥公牛','公牛']
 ];
 function trip(parent,info){
  const [key,place,name,text]=info,link=document.createElement('a');
  link.className='take';link.id='trip-'+key;
  link.innerHTML='<div><img alt="" loading="lazy" decoding="async" src="'+asset+key+'.webp"><em>'+place+'</em></div>'+
   '<div><div><h3>'+name+'</h3>'+icon('rightarrow')+'</div><p>'+text+'</p></div>';
  get(parent).append(link)
 }
 for(const c of streetTrips)trip('clubTrips',c);
 for(const c of mainTrips)trip('routes',c);
 for(const c of utTrips)trip('singapore',c);
 for(const c of seuTrips)trip('seuWalks',c);
 for(const c of e4Trips)trip('e4Trips',c);
 for(const c of homeGames)trip('matches',c);
 const dlg=get('sendLink'),linkPick=get('linkPick'),field=get('shareLine');
 const startPoint=get('walkPoint'),role=get('roleChoice'),startBySchool={};
 let leg=1;
 const outfit=get('lookChoice'),tint=get('tintChoice'),pose=get('studioChoice');
 const roleParam=()=>Object.fromEntries([['player',role.value],['outfit',outfit.value],['tint',tint.value]].filter(([,v])=>v!==''));
 const paint=['28515f','265996','a04732','654365','147463','99334b','c4923d','607078'];
 const chipButtons=['湖蓝','宝蓝','陶红','紫藤','松绿','枣红','暖黄','烟灰'].map((name,i)=>{
  tint.add(new Option(name,i));
  const b=document.createElement('button');
  b.type='button';b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--coat','#'+paint[i]);
  b.onclick=()=>{tint.value=String(i);refresh()};get('chips').append(b);
  return b
 });
 const faces=[...role.options].filter(o=>o.value).map(o=>{
  const p=document.createElement('button'),img=document.createElement('img'),caption=document.createElement('span');
  p.type='button';p.dataset.name=o.value;
  caption.textContent=o.text.split(' · ')[0];
  img.alt='';img.src=asset+'cast-'+o.value+'.webp';img.loading='lazy';img.decoding='async';
  p.append(img,caption);p.title=o.text;p.onclick=()=>{role.value=o.value;if(!outfit.value||outfit.value==='auto')collection=null;refresh()};
  get('portraits').append(p);
  return p
 });
 // Each button displays one quarter of a real, offline-rendered game capture.
 // Only the two sheets for the visible character and tint are requested.
 // Keep the primary action next to the current look on narrow screens,
 // while retaining one link, one tab stop and one sharing target.
 const narrowCast=matchMedia('(max-width:730px)');
 function positionTry(){
  const test=get('studioGo'),notes=get('castNotes'),row=get('rackNote').parentNode,send=get('wardrobe').querySelector('.sendSmall');
  row.append(narrowCast.matches?test:notes);
  send.before(narrowCast.matches?notes:test)
 }
 positionTry();narrowCast.addEventListener('change',positionTry);
 const fitIds=['auto','daily','sport','smart','winter','club','studio','utility','denim','ivy','tennis','coast','lift','track','noir','varsity','gig'];
 const favorite={fei:3,hong:7,ku:1,zhan:6},defaults={ning:14,ye:9,jay:15,maya:10,shen:14,lin:10,lan:11,kai:12,hong:14,ku:15,zhan:15,fei:14};
 let collection=null;
 get('freshSet').onclick=()=>{collection='new';refresh()};
 get('dailySet').onclick=()=>{collection='core';refresh()};
 get('signature').onclick=()=>{outfit.value='auto';tint.value=String(favorite[role.value]??0);collection=null;refresh()};
 outfit.addEventListener('change',()=>{collection=null});
 role.addEventListener('change',()=>{if(!outfit.value||outfit.value==='auto')collection=null});
 const rack=[...outfit.options].filter(o=>o.value&&o.value!=='auto').map((o,i)=>{
  const b=document.createElement('button'),img=document.createElement('img'),caption=document.createElement('span'),frame=document.createElement('i');
  b.type='button';b.dataset.look=o.value;b.title='选择'+o.text;
  caption.textContent=o.text;
  img.alt='';img.loading='lazy';img.decoding='async';
  img.style.left=(-100*(i%4))+'%';
  frame.append(img);b.append(frame,caption);get('rack').append(b);
  b.onclick=()=>{outfit.value=o.value;refresh()};
  return {b,img,group:['active','evening','style','daily'][i>>2],series:i<8?'new':'core'}
 });
 function reflectCast(){
  let last={};
  try{last=JSON.parse(localStorage.getItem('campus.look.1'))||{}}catch{}
  const choice=role.value||(faces.some(p=>p.dataset.name===last.face)?last.face:'ning');
  get('castNotes').href='expressions.html#'+choice;
  const guest=role.value&&Object.hasOwn(favorite,role.value);
  const ink=tint.value!==''?tint.value:guest?String(favorite[choice]):Number.isInteger(last.tint)&&paint[last.tint]?String(last.tint):'0';
  const look=outfit.value||(guest?'auto':fitIds[last.outfit])||'auto';
  const auto=look==='auto',worn=auto?fitIds[get('season').value==='winter'?4:defaults[choice]]:look;
  const groupShown=collection||(fitIds.indexOf(worn)>8?'new':'core');
  get('freshSet').setAttribute('aria-pressed',String(groupShown==='new'));
  get('dailySet').setAttribute('aria-pressed',String(groupShown==='core'));
  get('signature').setAttribute('aria-pressed',String(auto));
  const name=faces.find(p=>p.dataset.name===choice).textContent;
  const female=['fei','ye','maya','lin','lan'].includes(choice);
  const labels={noir:choice==='fei'?'缎面礼裙':'礼服西装',coast:female?'比基尼':'海滩短裤',ivy:female?'学院百褶':'学院西服',daily:choice==='lan'?'竞泳风':choice==='kai'?'教练服':'日常'};
  for(const o of outfit.options)if(Object.hasOwn(labels,o.value))o.textContent=labels[o.value];
  const text=get('rackNote'),fitName=[...outfit.options].find(p=>p.value===worn).text;
  const note=name+'　/　'+fitName+'　·　'+chipButtons[+ink].title;
  if(text.textContent!==note)text.textContent=note;
  for(const p of faces)p.setAttribute('aria-pressed',String(p.dataset.name===choice));
  for(const {b,img,group,series} of rack){
   b.hidden=groupShown!==series;
   b.setAttribute('aria-pressed',String(b.dataset.look===worn));
   if(Object.hasOwn(labels,b.dataset.look)){
    const label=labels[b.dataset.look];if(b.lastElementChild.textContent!==label)b.lastElementChild.textContent=label;b.title='选择'+label
   }
   if(b.hidden)continue;
   const url=asset+'wardrobe/'+group+'-'+choice+'-'+ink+'.webp';
   if(img.getAttribute('src')!==url)img.src=url;

  }
  chipButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(ink===String(i))));
  return {player:choice,tint:ink,outfit:look}
 }
 addEventListener('pageshow',ev=>{if(ev.persisted)refresh()});
 addEventListener('storage',ev=>{if(ev.key==='campus.look.1')refresh()});
 function setupDepartures(q,season,light,launch){
  const school=schools[active][0];
  if(startPoint.dataset.key!==active){
   startPoint.dataset.key=active;
   startPoint.replaceChildren(...Object.entries(walks[active]).map(([k,t])=>new Option(t,k)));
   if(startBySchool[active] in walks[active])startPoint.value=startBySchool[active]
  }
  const build=(args,k=active)=>launch({q,season,light,...args},k);
  const set=(id,args,k=active)=>get(id).href=build(args,k);
  const chosen=reflectCast();
  get('strollSchool').textContent=school;
  for(const [id,,,,code] of streetTrips){
   const region=code==='riverbend'?'seu':active,key='trip-'+id;
   set(key,{...chosen,walk:code,avatar:1},region);
   if(region!=='seu'){
    const img=get(key).querySelector('img'),src=asset+id+'-'+region+'.webp';
    if(img.getAttribute('src')!==src)img.src=src
   }else{
    const img=get(key).querySelector('img'),src=asset+id+'.webp';
    if(img.getAttribute('src')!==src)img.src=src
   }
  }
  set('walkNow',{walk:startPoint.value,avatar:1});
  set('studioGo',{...chosen,walk:startPoint.value,avatar:1,studio:pose.value});
  set('x7Drive',{drive:'tank',...(get('cameraMode').value?{camera:get('cameraMode').value}:{})});
  set('x7Free',{drive:'tank',play:'free'});
  for(const [key,,,,code] of seuTrips)set('trip-'+key,{walk:code,avatar:1},'seu');
  for(const [key,,,,code] of e4Trips)set('trip-'+key,{walk:code,avatar:1},'nus');
  get('walkHere').href=get('walkNow').href;
  get('walkNow').title=school+' · '+walks[active][startPoint.value];
  set('airNow',{air:'apache'});
  set('jetNow',{jet:1});
  set('trip-lake',{walk:'lakeside',light:'gold'},'seu');
  set('trip-flyover',{air:'apache',state:'tour'});
  set('trip-boost',{jet:1});
  set('trip-valley',{walk:'valley',avatar:1},'seu');
  set('twojets',{jet:1,gear:'pack'});
  set('gunplay',{jet:1,play:'free'});
  set('valleyDrive',{drive:get('vehicle').value,dest:'valley'},'seu');
  for(const [index,[key]] of homeGames.entries()){
   set('trip-'+key,{game:key,leg},'seu');
   get('trip-'+key).querySelector('p').textContent='主场迎战'+homeGames[(index+leg)%3][2]+'　·　第'+leg+'场'
  }
  get('gameOne').setAttribute('aria-pressed',String(leg===1));
  get('gameTwo').setAttribute('aria-pressed',String(leg===2));
  for(const [key,,,,code] of utTrips)set('trip-'+key,{walk:code,avatar:1},'nus');
  for(const code of ['create','yusof','erc','sde','plaza','museum'])set(code+'Nus',{walk:code,avatar:1},'nus');
  set('flyNus',{jet:1},'nus');
  const keep=linkPick.value;
  linkPick.replaceChildren();
  function group(title,items){
   const opt=document.createElement('optgroup');opt.label=title;
   for(const [k,t] of items)opt.append(new Option(t,k));
   linkPick.append(opt)
  }
  group(school,[['drive','驾驶 · '+get('vehicle').selectedOptions[0].textContent],['walkNow','漫步 · '+walks[active][startPoint.value]],['studioGo','试穿 · '+pose.selectedOptions[0].text],['airNow','阿帕奇直升机'],['x7Drive','X7 坦克'],['x7Free','X7 坦克 · 自由战斗'],['jetNow','矢量飞行'],['twojets','双喷背囊'],['fly','自由飞行'],['gunplay','自由战斗 · 含受伤效果']]);
  group('下课以后',streetTrips.map(([key,,title])=>['trip-'+key,title]));
  group('NUS · Engineering 4',e4Trips.map(([key,,title])=>['trip-'+key,title]));
  group('东南大学 · 模拟比赛',homeGames.map(([key,place,team])=>['trip-'+key,place+' · '+team+' 第'+leg+'场']));
  group('九龙湖与无线谷',[...seuTrips.map(([key,,title])=>['trip-'+key,title]),['trip-valley','无线谷南广场'],['valleyDrive','驾车去无线谷'],['shuttle','四站接送'],['pick-pool','游泳馆'],['pick-ball','投篮练习']]);
  group('新国大',[...utTrips.map(([key,,name])=>['trip-'+key,name]),['sdeNus','SDE4'],['museumNus','李光前自然历史博物馆'],['plazaNus','大学城广场'],['createNus','CREATE'],['yusofNus','Yusof Ishak House'],['ercNus','ERC']]);
  if([...linkPick.options].some(o=>o.value===keep))linkPick.value=keep
 }
 startPoint.onchange=()=>{startBySchool[active]=startPoint.value;refresh()};
 get('gameOne').onclick=()=>{leg=1;refresh()};
 get('gameTwo').onclick=()=>{leg=2;refresh()};
 function describeLink(){
  const anchor=get(linkPick.value);
  const url=new URL(anchor.href,location.href);
  get('linkGo').href=url.href;
  const who=url.searchParams.get('player');
  const label=(el,key)=>[...el.options].find(o=>o.value===url.searchParams.get(key))?.text;
  const extra=[who?label(role,'player'):'各自的角色',label(outfit,'outfit'),label(tint,'tint')].filter(Boolean).join(' · ');
  const area=schools[url.hash.slice(1)]?.[0]||'云游校园';
  field.value=local?url.pathname.split('/').at(-1)+url.search+url.hash:url.href;
  get('shareDetails').textContent=local?'当前是本机版本。朋友可收取对应的离线 HTML 文件。发布到网页后，这里就能复制可直接打开的链接。':area+' · '+extra+' · '+get('quality').selectedOptions[0].textContent+'画质';
  get('shareNote').textContent='';
  get('copyLink').textContent=local?'复制启动参数':'复制链接';
  get('nativeShare').hidden=local||!navigator.share
 }
 get('share').onclick=()=>{describeLink();dlg.showModal();linkPick.focus()};
 for(const b of document.querySelectorAll('[data-link]'))b.onclick=()=>{linkPick.value=b.dataset.link;get('share').click()};
 linkPick.onchange=describeLink;
 get('endShare').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 get('nativeShare').onclick=async()=>{
  try{await navigator.share({title:'云游校园',text:linkPick.selectedOptions[0].textContent,url:field.value})}
  catch(e){if(e.name!=='AbortError')get('shareNote').textContent='可以使用下方的复制按钮。'}
 };
 field.onclick=()=>field.select();
 get('copyLink').onclick=async()=>{
  try{await navigator.clipboard.writeText(field.value);get('shareNote').textContent=local?'已复制启动参数。仅限同一文件夹内使用。':'链接已复制，可以发给朋友了。'}
  catch{field.focus();field.select();get('shareNote').textContent='已选中内容，请按 Ctrl+C 或长按复制。'}
 };

 // Build a self-contained HTML on demand. Never download another copy of
 // the same games when the user only visits the site.
 const saved=new Map(),note=get('saveNote');
 let packing=false;
 function asBase64(data){
  if(data.toBase64)return data.toBase64();
  let s='';
  for(let i=0;i<data.length;i+=24576)s+=btoa(String.fromCharCode(...data.subarray(i,i+24576)));
  return s
 }
 async function fetchPart(path){
  const response=await fetch(path,{cache:'force-cache'});
  if(!response.ok)throw Error(path);
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(!bytes.length)throw Error('empty');
  const gzip=bytes[0]===31&&bytes[1]===139;
  const raw=gzip?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():bytes;
  if(window.crypto?.subtle){
   const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',raw));
   const head=[...hash.slice(0,8)].map(n=>n.toString(16).padStart(2,'0')).join('');
   if(path.split('.')[1]!==head)throw Error('integrity')
  }
  return asBase64(bytes)
 }
 async function archive(link,e){
  if(local||saved.has(link))return;
  e.preventDefault();if(packing)return;
  packing=true;link.setAttribute('aria-busy','true');
  const title=link.querySelector('small'),old=title.textContent,name=link.getAttribute('href');
  const show=msg=>{title.textContent=msg;note.textContent=msg};
  try{
   show('准备离线文件…');
   const entry=await fetch(name,{cache:'no-cache'});
   if(!entry.ok)throw Error('shell');
   let html=await entry.text();
   const paths=Array.from(new Set(html.match(/play\/[a-z0-9-]+\.[a-f0-9]{16}\.(?:bin|webp)/g))).sort();
   if(!paths.length||!html.includes('/*LOCAL*/null'))throw Error('manifest');
   let index=0,count=0;
   const blocks={};
   async function work(){
    while(index<paths.length){
     const path=paths[index++],data=await fetchPart(path);
     if(path.endsWith('.webp'))html=html.replaceAll(path,'data:image/webp;base64,'+data);
     else blocks[path]=data;
     show('正在打包　'+(++count)+' / '+paths.length)
    }
   }
   const checks=await Promise.allSettled([work(),work(),work()]);
   if(checks.some(r=>r.status==='rejected'))throw Error('parts');
   const table=Object.fromEntries(Object.keys(blocks).sort().map(k=>[k,blocks[k]]));
   const blob=new Blob([html.replace('/*LOCAL*/null',JSON.stringify(table))],{type:'text/html;charset=utf-8'});
   const url=URL.createObjectURL(blob);saved.set(link,url);
   title.textContent='保存到本机 · '+(blob.size/1e6).toFixed(1)+' MB';
   link.href=url;link.download=name;
   note.textContent=name+' 已准备好。如果浏览器没有启动下载，请再点击一次保存。';
   link.click()
  }catch{
   note.textContent='没有生成完整文件。请确认网络正常，并使用支持解压的新版浏览器重新下载。';
   title.textContent=old
  }finally{packing=false;link.removeAttribute('aria-busy')}
 }
 get('saveCampus').onclick=e=>archive(get('saveCampus'),e);
