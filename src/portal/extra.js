 // All launch links are relative to the current deployment, including project subpaths.
 const local=location.protocol==='file:';
 const walks={
  seu:{lakeside:'月牙湾',library:'李文正图书馆',shore:'湖岸步道',arena:'九龙湖体育馆',gate:'东门林荫道',south:'南大门',valley:'江宁无线谷'},
  nus:{green:'Town Green',terrace:'学习露台',central:'中央图书馆',hall:'University Hall',erc:'教育资源中心',create:'CREATE',yusof:'Yusof Ishak House',usc:'体育中心'},
  ntu:{garden:'南大牌坊',hive:'The Hive',gaia:'Gaia'},
  xdu:{tower:'钟塔广场',clock:'钟塔前'}
 };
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
 for(const c of mainTrips)trip('routes',c);
 for(const c of utTrips)trip('singapore',c);
 for(const c of homeGames)trip('matches',c);
 const dlg=get('sendLink'),linkPick=get('linkPick'),field=get('shareLine');
 const startPoint=get('walkPoint'),role=get('roleChoice'),startBySchool={};
 let leg=1;
 const roleParam=()=>role.value?{player:role.value}:{};
 function setupDepartures(q,season,light,launch){
  const school=schools[active][0];
  if(startPoint.dataset.key!==active){
   startPoint.dataset.key=active;
   startPoint.replaceChildren(...Object.entries(walks[active]).map(([k,t])=>new Option(t,k)));
   if(startBySchool[active] in walks[active])startPoint.value=startBySchool[active]
  }
  const build=(args,k=active)=>launch({q,season,light,...args},k);
  const set=(id,args,k=active)=>get(id).href=build(args,k);
  set('walkNow',{walk:startPoint.value,avatar:1});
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
  for(const [key,,,,code] of utTrips)set('trip-'+key,{walk:code},'nus');
  for(const code of ['create','yusof','erc'])set(code+'Nus',{walk:code},'nus');
  set('flyNus',{jet:1},'nus');
  const keep=linkPick.value;
  linkPick.replaceChildren();
  function group(title,items){
   const opt=document.createElement('optgroup');opt.label=title;
   for(const [k,t] of items)opt.append(new Option(t,k));
   linkPick.append(opt)
  }
  group(school,[['drive','驾驶 · '+get('vehicle').selectedOptions[0].textContent],['walkNow','漫步 · '+walks[active][startPoint.value]],['airNow','阿帕奇直升机'],['jetNow','矢量飞行'],['twojets','双喷背囊'],['fly','自由飞行'],['gunplay','自由战斗 · 含受伤效果']]);
  group('东南大学 · 模拟比赛',homeGames.map(([key,place,team])=>['trip-'+key,place+' · '+team+' 第'+leg+'场']));
  group('九龙湖与无线谷',[['trip-valley','无线谷南广场'],['valleyDrive','驾车去无线谷'],['shuttle','四站接送'],['pick-pool','游泳馆'],['pick-ball','投篮练习']]);
  group('新国大',utTrips.map(([key,,name])=>['trip-'+key,name]));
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
  const extra=who?role.querySelector('[value="'+who+'"]')?.textContent:'各自的角色';
  const area=schools[url.hash.slice(1)]?.[0]||'云游校园';
  field.value=local?url.pathname.split('/').at(-1)+url.search+url.hash:url.href;
  get('shareDetails').textContent=local?'当前是本机版本。朋友可收取对应的离线 HTML 文件。发布到网页后，这里就能复制可直接打开的链接。':area+' · '+extra+' · '+get('quality').selectedOptions[0].textContent+'画质';
  get('shareNote').textContent='';
  get('copyLink').textContent=local?'复制启动参数':'复制链接';
  get('nativeShare').hidden=local||!navigator.share
 }
 get('share').onclick=()=>{describeLink();dlg.showModal();linkPick.focus()};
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
