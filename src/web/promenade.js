'use strict';
// Afternoon on campus. Foreground actors share the walking rig and its
// interaction system. At a distance, keep using the same instanced crowd.
const Promenade=(()=>{
 const palette=[0x156979,0x2a518d,0xc04b36,0x714383,0x127962,0x9b375b,0xd59741,0x456172];
 const tones={ning:0xc99879,ye:0xe2b397,jay:0x81492e,maya:0x784532,shen:0xba8d75,lin:0xe3b190,kai:0xcb9371,lan:0xd6a17c};
 const faces=['ning','ye','jay','lin','kai','maya','shen','lan'];
 const runners=['kai','lin','jay','maya','ning','lan','ye','shen'];
 // World position of the music stand, azimuth of the walk facing it, soloist.
 const stages={
  nwpu:[[...NWPU.world(58,-9),NWPU.angle,'ning'],[...NWPU.world(-142,-35),NWPU.angle,'kai']],
  // Beside the entry rather than across the library stair sightline.
  seu:[[-125.617,21.808,-.064,'ning'],[485.14,-102.8,-.19,'maya'],[-180.86,110.15,-.08,'lin'],[811.38,13.27,2.87,'kai'],[253.13,-40.81,-.63,'ye']],
  nus:[[-277.86,-769.41,-.178,'lin'],[-410.63,-31.73,-.68,'ning'],[-161.27,-611.59,.03,'jay'],[-341.94,168.67,-.19,'maya']],
  xdu:[[96.49,-120.18,.46,'ye'],[118.02,-158.62,-.84,'ning']],
  ntu:[[-13.72,615.28,-.271,'jay'],[234.63,677.3,-.53,'lin']]
 };
 const labels={nwpu:'启真湖畔',seu:'李文正图书馆前',nus:'Town Green',xdu:'钟塔广场',ntu:'The Hive 对街'};
 const lineups={
  nwpu:['明远','夏青'],
  seu:['宋野','小葵','乔青','许赫','方茉'],nus:['Evelyn','Eli','Miles','Mira L.'],
  xdu:['黎青','石岸'],ntu:['Noah','June']
 };
 // Different groups rehearse and train at each of the four starting points.
 const schoolIndex={nwpu:4,seu:2,xdu:0,nus:1,ntu:3};
 const hosts={
  nwpu:[['lan','小秦',9,3],['ye','若飞',12,0]],
  seu:[['maya','姚宁',9,3],['kai','小魏',12,0]],
  xdu:[['shen','阿岳',7,4],['lan','闻溪',13,5]],
  nus:[['ye','Sasha',9,3],['jay','Arun',15,1]],
  ntu:[['ning','Felix',6,1],['lin','Kavya',10,4]]
 };
 const chats=[
  ['报告改完了？','改到第四版了。你呢？','还在想最后一页画什么。','走，找个地方一起看。'],
  ['刚刚那段吉他听见没？','嗯，我正想过去坐一会儿。','等我去买两杯喝的。','老样子，少冰！'],
  ['今天还去练球吗？','去，天黑之前再打一局。','这次你选队友。','那我先拉你入队。'],
  ['晚饭想吃什么？','面吧。你上次说的那家？','走近路，穿过前面那片树。','好，等我系下鞋带。'],
  ['你拍到刚才那只鸟了吗？','拍到了，回去发给你。','它飞起来的时候好漂亮。','下次带上长焦镜头。'],
  ['你挑的是哪本？','一本讲城市和树的书。','看完借我翻翻？','好啊，我给你夹张书签。']
 ];
 const songs=[
  '风把树影轻轻吹到鞋面','我捡起一小片晴天','单车铃绕了半圈','有人正好赶到我身边',
  '最后一节课散在路口','背包里装着整个午后','今天不用赶着走','再等一盏路灯亮了以后'
 ];
 const sit=[
  ['树影札记','今天在钟楼边看了很久的树影。风一过，叶子的形状就碎在纸上了。'],
  ['天台与晚风','这本写了几位朋友，每周只拍一张傍晚的照片。最后一页还留着空位。'],
  ['沿水而行','主角跟着一条小河，从喧闹的车站一直走到海边。脚边的声音一章比一章轻。'],
  ['城市小调','作者把四座城市的声音做成日记。我最喜欢写放学铃的那篇。']
 ];
 const rot=([x,z,a],l,d)=>[x+l*Math.cos(a)-d*Math.sin(a),z+l*Math.sin(a)+d*Math.cos(a)];
 const seed=i=>{let d=Math.sin(513.737+i*17.729)*48731.278;return d-Math.floor(d)};
 const smooth=(a,b,n)=>{const v=clamp((n-a)/(b-a),0,1);return v*v*(3-2*v)};
 const marker=(k,i)=>'breeze-'+k+'-'+i;
 const floor=(x,z)=>pedestrianY(x,z,true,pathElevation(x,z)+1.77);
 function safe(x,z,r=.41){
  const y=floor(x,z);if(y===null||Math.abs(pathElevation(x,z)-y)>.36)return false;
  for(const [u,v]of [[x,z],[x+r,z],[x-r,z],[x,z+r],[x,z-r]]){
   if(!trailClear(u,v)||Math.abs((floor(u,v)??-900)-y)>.14)return false;
   const list=StreetLife.roads?.at(StreetLife.roads.blockers,u,v);
   if(list&&list.some(p=>(p.x-u)**2+(p.z-v)**2<(p.r+.261)**2))return false;
  }
  return true
 }
 function shape(id,job,outfit,who,color){
  const n=faces.indexOf(who);
  const name=(tropic?['Leon','Mae','Miles','Ivy','Sean','Devi','Theo','Jo']:['小岳','井然','陆阳','秋宁','一帆','艾米','程墨','舒禾'])[n];
  return {id,name,job,face:who,model:n%2?'hiker':'walker',pose:'idle',
   outreach:outfit,outfit,s:1,step:seed(n*8+color)*tau,accent:palette[color%8],skin:tones[who],hair:n%2,
   cap:.925,bag:0,trousers:0x364456,shoe:0xf1eee4}
 }
 // The outside track follows a smooth offset to the right. Near hairpin
 // bends or a narrow archway both friends drift into single file. Precompute
 // the displacement once per track, never raycast for off-screen residents.
 function parallel(path){
  const n=Math.ceil(path.total/1.4),step=path.total/n;
  const width=new Float32Array(n),way=Array(n);
  let broad=0;
  for(let i=0;i<n;i++){
   const d=i*step,[x,z]=path.point(d),[ax,az]=path.point(d-1.144),[bx,bz]=path.point(d+1.144);
   const u=bx-ax,v=bz-az,len=Math.max(.001,Math.hypot(u,v)),c=u/len,s=v/len;
   way[i]=[c,s];
   const h=pathElevation(x,z),room=.911;
   if(len<2.152||!trailClear(x-s*room,z+c*room)||!trailClear(x-s*.51,z+c*.51))continue;
   if(Math.abs(h-pathElevation(x-s*room,z+c*room))>.119)continue;
   width[i]=1;broad++
  }
  if(broad<n*.566)return null;
  // Start the merge two metres before the first obstacle. A short longitudinal
  // stagger also keeps the two bodies apart throughout the transition.
  const mix=width.map((w,i)=>{
   const at=j=>width[(n+i+j)%n];
   return w*at(-1)*at(1)*(.33+.312*at(2)+.17*at(3)+.188*at(-2))
  });
  return {total:path.total,point(d){
   const t=((d%path.total)+path.total)%path.total/step;
   const i=Math.floor(t)%n,j=(i+1)%n;
   const m=lerp(mix[i],mix[j],t%1);
   const [x,z]=path.point(d-.173-.822*(1-m*m));
   return [x-lerp(way[i][1],way[j][1],t%1)*m*.918,z+lerp(way[i][0],way[j][0],t%1)*m*.918]
  }}
 }
 function jog(t,id,b){
  const who=runners[id%8],clothes=[12,13,15,10,2,13,12,13][(id+b)%8];
  const base=shape('jog-'+id,'慢跑社成员',clothes,who,(b+id*3)%8);
  Object.assign(t,base,{habit:'jog',walker:true,s:.955+.074*seed(id+44),pace:2.71+1.045*seed(id*1.39),step:id*1.723%tau});
  t.groundProbe=true
 }
 function friends(a,id,path,offset,focus=false){
  const other=parallel(path);if(!other)return;
  const link={phase:focus?.656:seed(id)*11.6,story:(id+1)%chats.length,focus};
  for(let j=0;j<2;j++){
   const v=j?{}:a,k=(id*3+j*3+(id%3===0?j*2:0))%8;
   const who=faces[k],slot=[9,5,8,16,6,10,1,7][(id*3+j*5)%8];
   Object.assign(v,shape('pair-'+id+'-'+j,'同行的朋友',slot,who,(id+j*6+3)%8),
    {walker:true,habit:'friends',pair:link,partner:j,route:j?other:path,offset,pace:1.17+.245*seed(id+601),step:seed(id*7.8+j)*tau,s:.968+seed(id*9+j)*.054});
   link[j]=v;
   if(j)residents.push(v)
  }
  return link
 }
 const pairs=[];
 function routes(){
  pairs.length=0;
  let joggers=0,groups=0,num=0;
  const buckets=new Map();
  for(const t of residents){
   if(t.bike)continue;
   if(!buckets.has(t.route))buckets.set(t.route,[]);
   buckets.get(t.route).push(t)
  }
  for(const t of trails){
   const row=buckets.get(t.route);if(!row)continue;
   const total=t.route.total,short=total<37;
   const duo=!short&&t.width>1.34&&num%3!==1;
   if(duo){
    const group=friends(row[0],groups+1,t.route,row[0].offset);
    if(group){pairs.push(group);groups++}
   }
   // Faster arrivals use their own lane timing. A few shorter tracks are
   // entirely reserved for walkers and for people travelling together.
   const run=t.grade<.119&&total>42&&num%4!==1;
   if(run){
    const base=row.at(-1);
    if(!base.pair&&row.length>1)jog(base,++joggers,num);
    if(row.length===1||total>94){
     const fresh={route:t.route,offset:(base.offset+Math.min(total*.496,18+11*seed(num)))%total};
     jog(fresh,++joggers,num+3);residents.push(fresh)
    }
   }
   for(const p of row){
    if(p.habit||seed(num*9+p.step)>.39)continue;
    const f=faces[(num+Math.floor(p.step))%8];
    p.face=f;p.outreach=p.outfit=[7,5,8,9,14,6,16][(num+Math.floor(p.step))%7];
    p.accent=palette[(num*3+Math.floor(p.step))%8];p.skin=tones[f]
   }
   num++
  }
  Promenade.counts={joggers,groups};
 }
 // A few extra laps cross large plazas where the map only tags the area
 // and has no footway centreline. Each lap must pass terrain checks first.
 function laps(origin,site){
  const primary=site===0;
  let rows=0,last=0;
  const lines=[[-2.67,2.05,18],[-6.71,1.53,13],[6.81,1.49,12],[-3.08,1.42,9],[5.39,1.18,9]];
  for(const [d,r,h] of lines){
   if(rows>=(primary?2:1))return;
   let trial;
   seek:for(const sign of [1,-1])seekCandidate:for(const n of [0,1]){
    const offset=d*sign;
    if(rows&&Math.abs(last-offset)<3.4)continue;
    const a=origin[2]+(n?.48:0);
    const [x,z]=rot(origin,0,offset);
    const path=walkTrack([rot([x,z,a],-h,0).concat(a),rot([x,z,a],h,0).concat(a)],r);
    for(let t=0;t<path.total;t+=.788){
     let [u,v]=path.point(t);
     const [nextX,nextZ]=path.point(t+.8);
     if(!trailClear(u,v)||Math.abs(pathElevation(u,v)-pathElevation(nextX,nextZ))>.102||
      StreetLife.extras.some(p=>!p.indoor&&(p.x-u)**2+(p.z-v)**2<1.006)){
      continue seekCandidate
     }
    }
    if(!clearTrack(path))continue;
    trial={path,d:offset,h};
    break seek
   }
   if(!trial)continue;
   const path=trial.path,total=path.total;
   const featured=site===0&&!rows,at=trial.h-2.02;
   const id=({seu:900,xdu:933,nus:963,ntu:998,nwpu:1052})[D.k]+site*7+rows;
   // Different phases avoid starting a whole group at the same time.
   if(!rows){
    const member={};
    const pair=friends(member,id,path,at,featured);
    if(pair){pairs.push(pair);residents.push(member);Promenade.counts.groups++}
   }
   for(let i=0;i<(primary?2:1);i++){
    const t={route:path,offset:(at+total*(.293+i*.48))%total};
    jog(t,id*2+i,site+i);residents.push(t);Promenade.counts.joggers++
   }
   last=trial.d;rows++
  }
 }
 const venues=[];
 function install(){
  venues.length=0;
  const trop=tropic;
  const members=StreetLife.extras;
  const slot=(home,a,b,r,kind)=>{
   for(const [dx,dz]of [[0,0],[.86,0],[-.89,.15],[.18,1.13],[-.19,-.955],[1.41,1.08],[-1.44,-.98],[-1.49,1.37]]){
    const [x,z]=rot(home,a+dx,b+dz);
    if(!safe(x,z,r)||members.some(p=>!p.indoor&&(p.x-x)**2+(p.z-z)**2<(p.habit==='reading'?2.34:1.615)))continue;
    if(kind==='reading'){
     const bx=Math.cos(home[2]),bz=Math.sin(home[2]);
     if(!safe(x+bx*.692,z+bz*.692,.24)||!safe(x-bx*.692,z-bz*.692,.24))continue
    }
    return [x,z]
   }
  };
  let uid=0;
  const add=(origin,l,d,h,kind,who,name,job,style,color,loc,number)=>{
   const p=shape(marker(kind,++uid),job,style,who,color);
   const pos=slot(origin,l,d,kind==='reading'?.722:kind==='warmup'?.754:.483,kind);
   if(!pos)return null;
   const [x,z]=pos;
   const y=floor(x,z)+.021;
   Object.assign(p,{name,x,y,z,h:origin[2]+h,habit:kind,station:loc,serial:number,
    step:seed(uid+51)*tau,groundProbe:false,site:true,s:1});
   if(kind==='reading'){p.seated=true;p.desk='paper';p.bookZ=.46;p.deskTop=.822;p.pose='reading'}
   members.push(p);
   return p
  };
  // Low density outside each destination, plus isolated club tables on
  // other clear spots beside major campus paths. Actual paths stay free.
  const list=stages[D.k];
  for(const [i,home]of list.entries()){
   const loc={index:i,stage:home};
   const voice=add(home,0,0,PI,'singer',home[3],lineups[D.k][i],'校园弹唱社',([({seu:16,nus:8,ntu:5,xdu:6,nwpu:13})[D.k],8,6,9,5])[i],[(tropic?5:0),3,1,4,5][i],loc,i);
   if(voice){loc.voice=voice;loc.stage=[voice.x,voice.z,home[2],home[3]]}
   if(!voice&&!i)continue;
   const origin=loc.stage;
   if(voice&&i<2)loc.fan=add(origin,1.63,.884,-1.078,'fan',home[3]==='ye'?'lin':trop?'maya':'ye',trop?'Claire':'雨桐','吉他社鼓手',10,4,loc,i);
   const [[reader,bookName,bookWear,bookInk],[pace,runName,runWear,runInk]]=i?[
    [i%2?'shen':trop?'ye':'maya',(trop?['','Ben','Lea','Milo','Rae']:['','老程','许柳','白溪','赵南'])[i],i%2?14:9,(i+3)%8],
    [i%2?'lan':D.k==='nus'?'ning':'kai',(trop?['','Lyn','Chris','Mae','Kim']:['','苏清','徐川','阿北','于阳'])[i],i%2?13:12,i%2?5:0]
   ]:hosts[D.k];
   loc.reader=add(origin,-3.53,.239,PI-.397,'reading',reader,bookName,'读书会成员',bookWear,bookInk,loc,schoolIndex[D.k]+i);
   loc.athlete=add(origin,4.03,.159,PI+.349,'warmup',pace,runName,'跑步社领跑员',runWear,runInk,loc,i);
   if(loc.athlete)loc.athlete.step+=({seu:0,xdu:7.21,nus:14.67,ntu:19.71,nwpu:26.24})[D.k]+2.163*i;
   if(voice||loc.reader||loc.athlete)venues.push(loc);
   if(i<3)laps(origin,i);
  }
  let readers=0,solo=0,fitness=0;
  for(const [i,t] of trails.entries()){
   if(readers>=10&&solo>=6&&fitness>=8)break;
   if(t.grade>.093||t.sub==='cycleway'||t.route.total<41)continue;
   const at=t.route.total*.323,[x,z]=t.route.point(at),[X,Z]=t.route.point(at+.975);
   const a=Math.atan2(Z-z,X-x);
   const [u,v]=rot([x,z,a],0,2.17+Math.max(.01,t.width*.398));
   if(venues.some(b=>Math.hypot(b.stage[0]-u,b.stage[1]-v)<61))continue;
   if(!safe(u,v,.69))continue;
   const home=[u,v,a+PI],loc={stage:home,index:i+9};
   const b=(i*3+1)%8;
   if((i%4===1||readers>=10)&&solo<6){
    loc.voice=add(home,0,0,PI,'singer',faces[b],trop?['June','Leon','Yin','Sim','Ami','Jess'][solo]:['林野','小白','江乐','初七','乐乐','弦子'][solo],'校园弹唱社',[16,8,5][solo%3],b,loc,solo+6);
    if(loc.voice)solo++
   }else if((i%2===0||readers>=10)&&fitness<8){
    loc.athlete=add(home,0,0,PI-.057,'warmup',runners[fitness%8],trop?['Enzo','Lei','Kai','Sarah','Meg','Jo','Milo','Adit'][fitness]:['阿城','何希','王南','柚子','贾和','欧阳','江帆','肖宇'][fitness],'运动社成员',fitness%2?12:13,b,loc,fitness+5);
    if(loc.athlete)fitness++
   }else if(readers<10){
    loc.reader=add(home,0,0,PI,'reading',faces[readers%8],trop?['Faye','Jay','Samuel','Anne','Kira','Tian','Ming','Ling','Bea','Joe'][readers]:['乐平','吴晓','顾城','肖萍','许晗','晴天','冉青','南枝','小江','阿起'][readers],'读书会成员',[6,5,7,9,1][b%5],b,loc,readers+8);
    if(loc.reader)readers++
   }
   if(loc.reader||loc.voice||loc.athlete)venues.push(loc)
  }
  const groups=Promenade.counts;
  for(const kind of ['reading','singer','warmup','fan'])groups[kind]=members.filter(p=>p.habit===kind).length;
  marks(D.k,true);
 }
 function marks(k,live){
  const menu=WalkIn.points[k],home=stages[k][0],v=live?venues[0]:null;
  const point=(id,label,name,left,back,pitch,angle=0)=>{
   const q=v?.[name],o=q?[q.x,q.z,q.h-PI]:rot(home,left,0).concat(home[2]+angle);
   const ux=o[0],uz=o[1];let [x,z]=rot(o,.23,back);
   if(live&&(!validLanding(x,z)||Math.abs(floor(x,z)-floor(ux,uz))>.6||!trailClear(x,z))){
    for(const b of [3.517,3.02,2.73,2.424])for(const t of [-.27,.72,-.881,1.54]){
     const [xx,zz]=rot(o,t,b);
     if(safe(xx,zz,.21)&&Math.abs(floor(xx,zz)-floor(ux,uz))<.517){x=xx;z=zz;break}
    }
   }
   menu[id]=[label+' · '+labels[k],x,z,ux,uz,pitch]
  };
  point('music','路边弹唱','voice',0,4.06,1.26);
  point('read','长椅阅读','reader',-3.53,3.25,1.021,-.397);
  point('run','慢跑社','athlete',4.03,4.33,1.232,.349)
 }
 const sound={
  enabled:false,loading:null,startAt:0,live:null,level:0,
  get playing(){return !!(this.enabled&&fieldSound.volume&&this.live)},
  async toggle(){
   if(this.playing){this.stop();this.caption();return}
   if(this.loading)return;
   this.enabled=true;
   this.loading=this.begin();
   try{await this.loading}catch(e){
    this.enabled=false;notice('当前浏览器无法播放伴奏，仍可看演出和歌词')
   }finally{this.loading=null;this.caption()}
  },
  async begin(){
   // Share the environment volume, visibility and mute controls. Only
   // create the audio graph after a genuine click, tap or keyboard action.
   if(!fieldSound.volume)await soundLevel(1);
   const graph=fieldSound.graph;if(!graph||!fieldSound.volume)return;
   const ctx=graph.ctx;
   if(ctx.state!=='running')await ctx.resume();
   if(!this.enabled)return;
   if(!this.buffer){
    const data=FleetArt.unpack('afterclass.mp3');
    const bytes=data instanceof ArrayBuffer?data:data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
    this.buffer=await ctx.decodeAudioData(bytes)
   }
   if(!this.enabled||!fieldSound.volume)return;
   this.closeSource();
   const channel=this.channel=ctx.createGain(),player=this.live=ctx.createBufferSource();
   const pan=this.pan=ctx.createStereoPanner?.();
   if(pan){channel.connect(pan);pan.connect(graph.master)}
   else channel.connect(graph.master);
   channel.gain.value=0;player.buffer=this.buffer;player.connect(channel);player.loop=true;
   player.loopEnd=this.buffer.duration;player.playbackRate.value=this.buffer.duration/24;
   this.startAt=ctx.currentTime;
   player.start(this.startAt);this.next=0;this.level=0
  },
  get time(){return this.playing?(fieldSound.graph.ctx.currentTime-this.startAt)%24:(StreetLife.clock+.14)%24},
  closeSource(){
   if(!this.live)return;
   const ctx=fieldSound.graph.ctx,live=this.live,ch=this.channel,pan=this.pan;
   ch.gain.setTargetAtTime(0,ctx.currentTime,.029);
   this.live=this.channel=this.pan=null;
   live.onended=()=>{live.disconnect();ch.disconnect();pan?.disconnect()};
   live.stop(ctx.currentTime+.139)
  },
  stop(){this.enabled=false;this.level=0;this.closeSource();this.caption()},
  volume(dx,dz,d,muted){
   if(!this.playing)return;
   const now=fieldSound.graph.ctx.currentTime;
   if(now<this.next)return;
   this.next=now+.051;
   const amount=muted?0:1.-smooth(1.87,15.7,d);
   this.level=amount*amount*.928;
   this.channel.gain.setTargetAtTime(this.level,now,.132);
   const side=clamp((Math.cos(yaw)*dx+Math.sin(yaw)*dz)/Math.max(.41,d),-1,1);
   this.pan?.pan.setTargetAtTime(.66*side,now,.126)
  },
  caption(){
   if(!this.button)return;
   const title=this.loading?'加载中…':this.playing?'关闭伴奏':'听吉他';
   const b=this.button;
   if(b.textContent!==title)b.textContent=title;
   b.setAttribute('aria-pressed',String(this.playing))
  }
 };
 function card(){
  if(sound.box)return;
  const box=sound.box=document.createElement('aside');box.id='promenade';
  box.hidden=true;box.setAttribute('aria-label','身边的校园生活');
  box.innerHTML='<div><small></small><span></span></div><button type="button" aria-pressed="false">听吉他</button>';
  const b=sound.button=box.querySelector('button');b.onclick=()=>sound.toggle();
  sound.title=box.querySelector('small');sound.note=box.querySelector('span');
  document.querySelector('.hud').append(box);
  sound.caption()
 }
 const scores=new Map();
 function phrase(a,text,t,duration,sing){
  if(!a.mood||!a.diction)return;
  if(!scores.has(text))scores.set(text,SpeechCue.line(text,duration));
  const cue=scores.get(text),track=cue.track,v=cue.pace*clamp(t,0,duration);
  let i=0;
  while(i+2<track.length&&track[i+1][0]<v)i++;
  const from=track[i],to=track[i+1],k=smooth(from[0],to[0],v);
  const current=n=>lerp(from[n],to[n],k);
  const d=a.diction.value,m=a.mood.value;
  const weight=smooth(0,.087,t)*(1-smooth(duration-.09,duration,t));
  const jaw=(sing?.091:0)+current(1)*(sing?1.207:.893);
  m.y=weight*clamp(jaw,.016,.996);
  d.set(weight*current(2),weight*current(3),weight*current(4));
  m.z=sing?.496+.091*weight:.667;
  m.w=.306+.34*d.z;
  if(a.teeth)a.teeth.visible=!a.simple&&m.y>.073
 }
 function partners(a,p,dt){
  const t=p.pair,o=t[1-p.partner];
  if(a.simple||!o.rig||o.responding||p.inTalk||o.inTalk||p.wait||o.wait)return;
  const x=o.x-p.x,z=o.z-p.z;
  const d=Math.hypot(x,z);
  if(d>2.371||d<.51)return;
  const facing=Motor.turn(p.h,Math.atan2(x,-z));
  const at=(StreetLife.clock+t.phase)%12,i=Math.floor(at/3);
  const talking=p.partner===i%2;
  const time=at%3;
  p.headTurn=clamp(facing,-.656,.656)*(.23+.74*smooth(.093,.65,time)*(1.-smooth(1.87,2.79,time)));
  const line=chats[t.story][i];
  if(talking){
   phrase(a,line,time-.082,2.46,false);
   const beat=Math.sin(time*3.618)*smooth(.19,.48,time)*(1.-smooth(1.91,2.478,time));
   if(a.posed&&typeof StreetPose!=='undefined')StreetPose.explain(a,p,Math.sign(facing),beat,time);
   if(time>.057&&time<2.73)return line
  }else{
   if(a.mood)a.mood.value.z=.565;
   if(a.posed&&time>1.7)poseNod(a,.084*Math.sin((time-1.7)*6.05))
  }
 }
 function poseNod(a,amt){
  const b=a.bones.head;
  b.rotateX(amt);b.updateMatrixWorld(true)
 }
 function near(p){
  const x=p.x-camera.position.x,z=p.z-camera.position.z;
  return Math.hypot(x,z,p.y+1.55-camera.position.y)
 }
 function prepare(){
  // If one of a pair waits for the visitor the other waits too. Work from
  // the common path clock, so repeated conversations cannot split a pair.
  for(const v of pairs){
   const a=v[0],b=v[1];
   if(a.offset!==b.offset)a.offset=b.offset=Math.min(a.offset,b.offset);
   const wait=a.wait||b.wait;
   a.partnerWait=!!(b.inTalk||b.greeting>0);
   b.partnerWait=!!(a.inTalk||a.greeting>0);
   if(wait&&(a.present||b.present))a.wait=b.wait=true
  }
 }
 function day(p){
  if(p.outreach==null)return;
  p.outfit=snowAmount.value>0&&!p.indoor?4:p.outreach
 }
 function frame(dt){
  if(!sound.box)card();
  const list=StreetLife.people;
  const quiet=!!(which||mapOpen||!walking&&!(Journey.driving&&Math.abs(Journey.car.v)<2.1)||Venues.current||
   typeof Lookbook!=='undefined'&&Lookbook.open||!activity||document.hidden);
  let seen=null,caption=null,mic=null,nearest=17,cap=8.55;
  const bar=sound.time;
  for(const p of list){
   if(!p.habit||!p.rig)continue;
   const a=p.rig;
   if(p.responding||p.aboard||p.inCar||p.inTalk||!a.root.visible||!a.body.visible){
    p.headTurn=0;
    if(typeof StreetPose!=='undefined'&&p.site){
     if(p.inTalk&&!p.responding&&(p.habit==='reading'||p.habit==='singer'||p.habit==='warmup'))StreetPose.frame(a,p,dt,bar,near(p));
     else StreetPose.silence(a,p)
    }
    continue
   }
   const d=near(p);
   if(!a.deferred&&p.site&&typeof StreetPose!=='undefined')StreetPose.frame(a,p,dt,bar,d);
   if(p.habit==='singer'){
    const line=songs[Math.floor(bar/3)%8],at=bar%3;
    if(!a.simple)phrase(a,line,at-.097,2.729,true);
    if(d<nearest){mic=p;nearest=d}
    if(d<cap+.48&&d<8.56&&crowdInView(p.x,p.y,p.z,.46)){
     seen=p;cap=d-.442;caption=line
    }
   }
   if(p.pair&&!a.deferred){
    const value=partners(a,p,dt);
    if(!quiet&&value&&d<Math.min(cap,5.727)&&crowdInView(p.x,p.y,p.z,.23)){
     seen=p;cap=d;caption=value
    }
   }
  }
  sound.volume(mic?mic.x-camera.position.x:0,mic?mic.z-camera.position.z:0,nearest,quiet||!mic);
  const box=sound.box;
  if(quiet||!seen)return hudHidden(box,true);
  const sing=seen.habit==='singer';
  const label=sing?'♪  '+seen.name+'　·　《下课以后》':seen.name+'　·　同行闲聊';
  hudHidden(box,false);
  if(label!==sound.title.textContent)sound.title.textContent=label;
  if(caption!==sound.note.textContent)sound.note.textContent=caption;
  hudHidden(sound.button,!sing);
  sound.caption()
 }
 // Direct "read / run / music" links land near a small group. Prefer
 // the actor the visitor came to see only while facing them at that mark.
 function arrival(p,pos,face){
  const id=p.habit==='singer'?'music':p.habit==='reading'?'read':p.habit==='warmup'?'run':'';
  if(!id||face<.77)return 0;
  const a=WalkIn.points[D.k]?.[id];
  if(!a||Math.hypot(a[3]-p.x,a[4]-p.z)>.31)return 0;
  const d=Math.hypot(a[1]-pos.x,a[2]-pos.z);
  return 3.12*(1-smooth(.29,1.31,d))*smooth(.77,.933,face)
 }
 function request(p,say,bye){
  const loc=p.station;
  if(p.habit==='singer'||p.habit==='fan'){
   const toggle=[sound.playing?'先关掉伴奏':'听一段吉他',()=>sound.toggle()];
   const lines=['可以分享歌词吗？',()=>say('「'+songs[0]+'，'+songs[1]+'。'+songs[2]+'，'+songs[3]+'。」这是我们一起写的第一段。',[toggle,bye])];
   say(p.habit==='singer'?'这首叫《下课以后》。我们把平时在路上听到的声音，都写进歌里了。':'我平常打鼓，今天没带鼓棒，先用拍手帮忙打拍子。',[toggle,lines,bye]);
  }else if(p.habit==='reading'){
   const [title,detail]=sit[p.serial%sit.length];
   say('我在读《'+title+'》。这里有风，偶尔有人过来唱歌。',[
    ['这本写了什么？',()=>say(detail,[['再推荐一本',()=>say('我还带了《'+sit[(p.serial+1)%sit.length][0]+'》。'+sit[(p.serial+1)%sit.length][1],[bye])],bye])],bye])
  }else if(p.habit==='jog'||p.habit==='warmup'){
   say(p.habit==='jog'?'刚跑完一小段，打算再绕一圈。你也喜欢跑步吗？':'我们几个约在这里碰头，活动一下肩膀，就沿着树荫慢慢跑。',[
    ['给你加油',()=>{if(Avatar.rig)Avatar.rig.wave();p.cheer=StreetLife.clock+3.7;notice('和'+p.name+'打了个招呼　·　按住 Shift 跑步')}],
    ['你喜欢哪段路？',()=>say(({seu:'图书馆到湖边这段，傍晚能看见倒影。',nus:'Town Green 那一段，草地尽头能看到远处的教学楼。',ntu:'我喜欢绕着 The Hive 跑，回来的时候能看见圆圆的教室。',xdu:'钟塔边上吧，抬头就能看见集合点。'})[D.k],[bye])],bye])
  }else if(p.pair){
   const other=p.pair[1-p.partner];
   say('我和'+other.name+'正聊到这儿呢。'+chats[p.pair.story][p.partner],[['然后呢？',()=>say(chats[p.pair.story][p.partner+2],[bye])],bye])
  }else return false;
  return true
 }
 function close(){
  if(typeof StreetPose!=='undefined')StreetPose.clear();
  if(sound.box)sound.box.hidden=true;
  sound.stop();venues.length=0
 }
 function blocked(x,z,y){
  for(const loc of venues){
   const p=loc.reader;if(!p||Math.abs(p.y-y+1.77)>1)continue;
   const dx=x-p.x,dz=z-p.z;
   if(Math.abs(dx)>1.42||Math.abs(dz)>1.42)continue;
   const u=Math.cos(p.h),v=Math.sin(p.h);
   if(Math.abs(dx*u+dz*v)<1.01&&Math.abs(dx*v-dz*u)<.53)return true
  }
  return false
 }
 return {install,routes,marks,arrival,venues,pairs,day,prepare,frame,close,request,blocked,sound,songs,sit}
})();
for(const campus of ['seu','xdu','nus','ntu','nwpu'])Promenade.marks(campus,false);
