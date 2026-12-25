'use strict';
// A local, deterministic 5-on-5 simulation. Coordinates are metres (x along
// the court). All three courts update independently of the camera and sound.
// Rosters and participants are fictional. No athlete likenesses or team marks.
const CourtMatch=(()=>{
 const gait=typeof Stride!=='undefined'?Stride:require('./stride.js');
 const PI=Math.PI,T=2*PI,FT=.3048,edge=47*FT,side=25*FT,ring=edge-5.25*FT,rim=10*FT;
 const arc=23.75*FT,corner=22*FT,R=.120,gravity=9.81,step=1/40;
 const dimensions=Object.freeze({edge,side,ring,rim,arc,corner,R});
 const teams=[
  {id:'spurs',city:'圣安东尼奥',title:'马刺',label:'SPURS',short:'SAS',home:'橘园',bg:'#1c242b',ink:'#eef1f0',light:'#b7c4cb',secondary:'#81969f',accent:'#26c9be',court:'#456066',lane:'#222d35',
   identity:'高位策应 · 空切',names:['高湛','陈谦','唐越','宋淮','方卓'],numbers:[36,68,14,45,53],sizes:[1.89,1.94,2.02,2.07,2.14],bias:[.28,.48,.24]},
  {id:'warriors',city:'金州',title:'勇士',label:'WARRIORS',short:'GSW',home:'桃园',bg:'#1747a5',ink:'#ffdb55',light:'#fff8db',secondary:'#ffbd24',accent:'#ffd349',court:'#3e7291',lane:'#1c489b',
   identity:'无球掩护 · 外线投射',names:['陆野','周柯','简川','乔林','吴澈'],numbers:[17,38,52,64,41],sizes:[1.887,1.96,2,2.05,2.106],bias:[.57,.23,.2]},
  {id:'bulls',city:'芝加哥',title:'公牛',label:'BULLS',short:'CHI',home:'梅园',bg:'#bd1537',ink:'#fff2dd',light:'#fbf8f5',secondary:'#341f2c',accent:'#ff6662',court:'#896059',lane:'#ac1c37',
   identity:'突分 · 快攻',names:['黎尧','徐珂','彭灿','丁曦','韩硕'],numbers:[29,43,51,66,35],sizes:[1.9,1.97,2.014,2.056,2.123],bias:[.245,.275,.48]}
 ];
 const roles=['控卫','分卫','小前锋','大前锋','中锋'];
 const bank=(v,a,b)=>v<a?a:v>b?b:v;
 const sat=v=>bank(v,0,1),mix=(x,y,u)=>x+u*(y-x),smooth=x=>(x=sat(x),x*x*(3-2*x));
 const dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
 const face=(p,q)=>Math.atan2(q.x-p.x,q.z-p.z);
 const delta=(a,b)=>{let d=(b-a)%T;return d>PI?d-T:d<-PI?d+T:d};
 const spot=(x,y,z)=>({x,y,z});
 const lerp3=(a,b,t)=>spot(mix(a.x,b.x,t),mix(a.y,b.y,t),mix(a.z,b.z,t));
 const position=(p,u,h,v)=>{let s=Math.sin(p.a),c=Math.cos(p.a);return spot(p.x+c*u+s*v,h+p.jump,p.z-s*u+c*v)};
 const shotWorth=(x,z,d)=>Math.abs(z)>corner||Math.hypot(d*ring-x,z)>arc?3:2;
 const parabola=(from,to,t,duration)=>{const a=lerp3(from,to,t);a.y+=.5*gravity*duration**2*t*(1-t);return a};
 const fmt=n=>String(Math.max(0,Math.ceil(n/1))%60).padStart(2,'0');
 function roster(team,side){
  return team.numbers.map((num,role)=>({
   id:role+5*side,side,role,H:team.sizes[role],num,name:team.names[role],team,
   x:0,z:0,a:0,tx:0,tz:0,vx:0,vz:0,run:0,pace:0,jump:0,jumpStart:-1,jumpMax:0,jumpTime:1,
   mode:'move',modeUntil:0,power:0,sideStep:0,defend:false,dribble:0,hand:role===3?1:-1,
   catch:0,aim:null,lean:0,focus:null,raise:0,turn:0,
   box:{points:0,fg:0,fga:0,threes:0,longs:0,ft:0,fta:0,reb:0,oreb:0,ast:0,stl:0,blk:0,lost:0,foul:0}
  }))
 }
 class Match{
  constructor(site,opts={}){
   this.site=site;
   this.duration=opts.duration||720;
   this.seed=opts.seed??(510991+site*6499);
   this.time=0;this.surplus=0;this.serial=0;this.queue=[];this.callback=opts.onEvent;
   this.round=0;this.last=null;this.exhibition=opts.exhibition!==false;
   this.reset(opts.leg||0,opts.opening??true)
  }
  random(){this.seed=(1664525*this.seed+1013904223)>>>0;return this.seed/4294967296}
  rand(lo,hi){return lo+this.random()*(hi-lo)}
  pick(items){return items[Math.floor(this.random()*items.length)]}
  team(side){return this.teams[side]}
  unit(side,r){return this.players[side*5+r]}
  group(side){return this.squads[side]}
  sign(side){return (side===0?1:-1)*(this.period<3?1:-1)}
  get d(){return this.sign(this.off)}
  get hoop(){return spot(this.d*ring,rim,0)}
  get label(){return this.period>4?'加时 '+(this.period-4):'第 '+this.period+' 节'}
  get clock(){
   const t=Math.max(0,this.left);
   return t<=59.9?Math.floor(t/1).toString().padStart(2,'0')+'.'+Math.floor((t%1)*10):Math.floor(Math.ceil(t)/60)+':'+fmt(t)
  }
  get shortClock(){return this.shotClock<4.99?Math.max(0,this.shotClock).toFixed(1):''+Math.max(0,Math.ceil(this.shotClock))}
  emit(type,text,side=this.off,detail={}){
   const event={type,text,side,serial:++this.serial,t:this.time,left:this.left,score:this.score.slice(),period:this.period,...detail};
   this.event=event;this.queue.push(event);if(this.queue.length>50)this.queue.shift();
   this.callback?.(event,this)
  }
  reset(leg,opening=true){
   this.leg=leg&1;this.round++;
   this.teams=[teams[this.site],teams[(this.site+1+this.leg)%3]];
   this.squads=this.teams.map(roster);this.players=this.squads.flat();
   this.score=[0,0];this.period=1;this.left=this.duration;this.periodFouls=[0,0];
   this.off=0;this.shotClock=24;this.owner=null;this.touch=null;this.lastPass=null;
   this.poss=0;this.play=null;this.shot=null;this.board=null;this.flight=null;
   this.net=[-20,-20];this.applause=[-20,-20];this.ball=spot(0,1.81,0);
   this.spin=0;this.sides=[0,0];this.chase=null;this.stopClock=false;this.queue.length=0;
   this.tip(opening)
  }
  phase(mode,len=Infinity){this.mode=mode;this.since=this.time;this.len=len;this.t=0}
  action(p,mode,len,power=1){p.mode=mode;p.modeUntil=this.time+len;p.modeAt=this.time;p.power=power}
  jump(p,h,dur){
   if(p.jump>.02)return;
   p.jumpStart=this.time;p.jumpTime=dur;p.jumpMax=h
  }
  target(p,x,z,max=6.7,look=null){
   p.tx=bank(x,-edge+.28,edge-.28);p.tz=bank(z,-side+.22,side-.22);
   p.maximum=max;p.focus=look
  }
  tip(opening){
   this.phase('tip',opening?2.18:1.48);
   this.tipWin=(this.random()<.5?0:1);
   this.tipSide=this.random()<.5?-1:1;
   this.win=this.tipWin;
   for(let p of this.players){
    let sh=this.sign(p.side),k=p.role;
    const form=[[-4,2.1],[-.92,-3.42],[-1.1,4.21],[-2.79,-1.36],[-.64,0]][k];
    this.target(p,form[0]*sh,form[1]*sh,5,this.ball);
    p.x=p.tx;p.z=p.tz;p.vx=p.vz=0;p.a=face(p,this.ball);p.hand=p.side?1:-1
   }
   this.emit('tip',this.team(0).title+'主场 · '+this.team(1).title+'来访',0)
  }
  possession(side,handler,special=''){
   this.off=side;this.owner=handler;this.shot=null;this.board=null;this.flight=null;
   this.shotClock=special==='again'?14:24;
   this.lastPass=null;this.poss++;
   const f=this.random(),a=this.team(side),ss=this.random()<.5?-1:1;
   const style=f<a.bias[0]?'spread':f<a.bias[0]+a.bias[1]?'elbow':'drive';
   this.play={style,ss,tt:0,front:special==='again',attack:0,wait:0,
    push:special==='break'||special==='steal'||special!=='again'&&this.random()<.083,
    node:0,reads:0,inPocket:false,checked:false,again:special==='again',
    shootIn:this.rand(.8,1.72),plan:'',age:0,window:this.rand(8.61,14.88),swing:0,bend:this.rand(-.42,.42),cut:0};
   this.phase('live');
   if(!handler)return;
   if(special==='again')this.play.window=0;
   handler.dribble=.5;handler.hand=this.random()<.32?1:-1
  }
  nearest(p,side){
   let best=null,d=100;
   for(let q of this.group(side)){let r=dist(p,q);if(r<d){best=q;d=r}}
   return {p:best,d}
  }
  space(p){
   let d=9;
   for(let q of this.group(1-p.side))d=Math.min(d,dist(p,q));
   return d
  }
  // One tick is independent of browser refresh. Background matches can be
  // advanced by many ticks without drawing bodies or allocating GPU meshes.
  advance(dt){
   this.surplus+=dt;while(this.surplus>=step-1e-8){this.surplus-=step;this.tick()}
  }

  // Steering has a braking distance, a finite turn rate and a separation force.
  // The pelvis faces the ball on a defensive slide, the feet keep moving.
  move(p){
   const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz);
   const rate=p.maximum||5.6;
   const speed=Math.min(rate,d*3.7,Math.sqrt(Math.max(0,11.1*d)));
   let vx=dx*speed/(d+.0001),vz=dz*speed/(d+.0001);
   for(const q of this.players){
    if(p===q)continue;
    const rx=p.x-q.x,rz=p.z-q.z;
    if(Math.abs(rx)>1.42||Math.abs(rz)>1.42)continue;
    let r=Math.hypot(rx,rz);
    if(r<.001)r=.001;
    const reach=p.side===q.side?1.13:p.mode==='screen'||q.mode==='screen'?.76:.99;
    if(r>=reach)continue;
    const f=(reach-r)*(r<.5?11:3.6)/r;
    vx+=rx*f;vz+=rz*f
   }
   const ax=vx-p.vx,az=vz-p.vz,r=Math.hypot(ax,az);
   const braking=ax*p.vx+az*p.vz<0;
   const limit=p.jump>.045?.028:step*(braking?11.4:9.15);
   const k=Math.min(limit/(r+.00001),.14);
   p.vx+=ax*k;p.vz+=az*k;
   p.x+=p.vx*step;p.z+=p.vz*step;
   p.x=bank(p.x,-edge-.99,edge+.99);p.z=bank(p.z,-side-.39,side+.39);
   const rateNow=Math.hypot(p.vx,p.vz);
   const g=Math.atan2(p.vx,p.vz);
   const where=p.focus||this.ball;
   const ft=face(p,where);
   const drive=p===this.owner;
   let heading=ft+delta(ft,g)*smooth((rateNow-(p.defend?2.62:1.11))/(p.defend?3.04:2.36));
   if(p.mode==='shoot'||p.mode==='finish'||p.mode==='ft')heading=face(p,this.hoop);
   const turn=bank(delta(p.a,heading)*.219,-.202,.202);
   p.turn=mix(p.turn,turn,.33);
   p.a+=turn;
   p.pace=mix(p.pace,rateNow,.29);
   const stride=gait.distance(p.pace,p.H);
   p.run+=step*rateNow/stride;
   p.sideStep=mix(p.sideStep,Math.sin(g-p.a)*sat(rateNow/1.72),.25);
   p.lean=mix(p.lean,bank((ax*Math.sin(p.a)+az*Math.cos(p.a))*.075,-.148,.198),.086);
   p.raise=mix(p.raise,p.defend&&dist(p,this.ball)<2.41?.76:0,.158);
   if(drive)p.dribble+=step*(1.724+Math.min(6,p.pace)*.109)
  }
  separate(){
   const ps=this.players;
   for(let i=0;i<ps.length;i++){
    const p=ps[i];
    for(let j=i+1;j<ps.length;j++){
     const q=ps[j],x=p.x-q.x,z=p.z-q.z;
     if(Math.abs(x)>.66||Math.abs(z)>.66)continue;
     const l=Math.hypot(x,z);
     if(l>.61)continue;
     const a=(.61-l)*.505,ux=l>.0001?x/l:1,uz=l>.0001?z/l:0;
     p.x+=ux*a;p.z+=uz*a;q.x-=ux*a;q.z-=uz*a
    }
   }
  }
  defense(){
   const d=this.d,ball=this.owner||this.ball;
   // The on-ball defender aligns with the direct lane to the rim. Help
   // defenders sink a step into the lane; a late closeout can be beaten.
   const set=this.play,hoopX=d*ring;
   for(const q of this.group(1-this.off)){
    let p=this.unit(this.off,q.role);
    const r=dist(p,this.hoop);
    const between=p===this.owner;
    const ahead=bank((q.x-p.x)*d,-4,5);
    const sign=p.z<0?-1:1;
    const live=this.mode==='live'||this.mode==='pass';
    const buffer=between?(r>6?1.53:r>2?1.12:.71):1.28;
    const shade=(between?Math.sin(this.time*2.37+q.id)*.31:0);
    const lead=Math.max(0,p.vx*d)*.29;
    let x=p.x+(hoopX-p.x)*(buffer/(r+.1)),z=p.z-p.z*buffer/(r+.1)+shade;
    if(!between){
     const help=dist(p,ball)>8?.16:.076;
     x=mix(x,hoopX,help);z=mix(z,ball.z,help*.67);
     if(r<2)x+=d*.08;
     if(d*ball.x>7&&Math.abs(ball.z)<3.6&&q.role>2&&r<8){
      x=mix(x,ball.x,.23);z=mix(z,ball.z,.41)
     }
    }else if(set?.plan==='rim'){
     x-=d*(q.role===4?.51:.64);
     z+=sign*.42
    }
    if(ahead<1.48&&r>8.6)x+=d*(.52+lead);
    if(r>14.3){
     x=mix(x,hoopX,.32);z=mix(z,0,.28)
    }
    if(set?.push&&set.tt<3.28&&r>8)z+=sign*.39;
    if(!between&&this.flight?.target===p){x=mix(x,p.x,.28);z=mix(z,p.z,.35)}
    q.defend=true;
    this.target(q,x,z,live?(between?6.61:6.32):4.5,between?p:ball);
    if(between&&r<2.6&&d*q.x>ring-.2)q.tx=d*(ring-.34)
   }
  }
  runSet(){
   const d=this.d,o=this.off,h=this.owner||this.flight?.target||this.unit(o,0),set=this.play;
   const s=set.ss,push=set.push;
   const transition=!set.front||set.attack<.76;
   const time=set.attack-(set.swing?set.swing:0);
   const weave=Math.sin(.82*time+this.poss);
   const pivot=bank((time-2.72)/1.6,0,1);
   const spacing=[
    [3.65+.62*weave,-s*1.56],
    [7.43+s*.68*weave,s*5.99],
    [11.76,-s*6.51],
    [10.06,-s*2.71],
    [9.18,s*2.36]];
   if(set.style==='spread'){
    const cut=smooth((time-1.7)/2.18);
    spacing[1]=[mix(11.4,5.73,cut)-.43*weave,s*mix(6.43,4.62,cut)];
    spacing[3]=[9.56,-s*(3.28-.66*weave)];
    spacing[4]=[mix(6.82,10.8,pivot),s*mix(3.41,1.51,pivot)];
    if(time>1.12&&time<3.08&&h.role!==4)this.action(this.unit(o,4),'screen',.17)
   }else if(set.style==='elbow'){
    spacing[4]=[8.16,s*2.34];
    spacing[3]=[9.14+weave*.71,-s*3.31];
    const cut=smooth((time-1.69)/2.61);
    spacing[1]=[mix(6.41,11.94,cut),s*mix(6.25,.89,cut)];
    if(h.role===4)spacing[0]=[mix(3.61,10.51,pivot),-s*mix(.89,2.04,pivot)]
   }else{
    spacing[0]=[3.5,-s*2.74];spacing[1]=[11.36,s*6.41];
    spacing[2]=[6.41,-s*5.35];spacing[4]=[10.88,s*1.86];
    spacing[3]=[8.81,s*4.36]
   }
   if(time>6.41){
    const n=smooth((time-6.41)/2.7);
    spacing[1][0]=mix(spacing[1][0],6.06,n);spacing[1][1]=mix(spacing[1][1],s*5.01,n);
    spacing[3]=[10.92,-s*(1.78+.77*weave)];
    spacing[2][0]=mix(11.66,7.07,n)
   }
   for(const p of this.group(o)){
    p.defend=false;
    let [x,z]=spacing[p.role];
    if(transition){
     if(p.role===0){x=4.3;z=s*.99}
     if(p.role===3||p.role===4)x=push?12.3:x;
     if(p.role===1||p.role===2)z=p.role===1?5.49*s:-s*5.51
    }
    let vmax=transition?(push?7.39:4.89):4.67;
    if(p===h){
     if(transition&&set.front===false){x=4.1;z=p.z*.37+s*.97;if(!push)vmax=3.56}
     else if(set.plan==='rim'){
      x=ring-.28;z=s*.67;vmax=6.86
     }else if(set.plan==='pull'){
      x=8.13;z=s*(1.92+set.bend)
     }else if(set.plan==='long'){
      x=p.role===0?4.41:6.54;z=p.role===0?-s*1.38:s*4.96
     }else if(!transition&&p.role===0){
      x=4.71+.446*weave;z=s*Math.sin(time*.88+.66)*1.91
     }
     if(set.plan!=='rim'&&set.front)vmax=Math.min(vmax,3.45);
     if(this.mode==='gather'||this.mode==='shot'){x=p.x*d;z=p.z;vmax=2.53}
    }
    this.target(p,d*x,z,vmax,p===h?this.hoop:this.ball)
   }
   this.defense()
  }

  dribbling(p){
   const t=p.dribble%1;
   const amp=p.H*(p.pace>4.6?.411:.51);
   const s=p.mode==='cross'?p.hand*mix(-1,1,smooth((this.time-p.modeAt)/.305)):p.hand;
   return position(p,s*(.41+.063*Math.sin(t*T)),R+amp*4*t*(1-t),.342+sat(p.pace/5)*.216+.061*Math.cos(t*T))
  }
  passTo(target,kind='pass'){
   let p=this.owner;
   if(!p||p===target)return;
   const b={...this.ball},l=dist(p,target);
   const ttl=bank(.176+l/16.95,.318,1.28);
   const bounce=kind==='pass'&&l>2.94&&l<7.64&&this.random()<.219;
   let caught=null;
   if(kind==='pass'&&this.time>0&&l>4){
    let best=1e5;
    for(const q of this.group(1-this.off)){
     const t=((q.x-p.x)*(target.x-p.x)+(q.z-p.z)*(target.z-p.z))/(l*l);
     if(t<.22||t>.91)continue;
     const gap=Math.hypot(mix(p.x,target.x,t)-q.x,mix(p.z,target.z,t)-q.z);
     if(gap<best&&gap<.82&&this.random()<(bounce?.026:.077)*(1-gap*.59)){
      best=gap;caught=q
     }
    }
   }
   this.flight={b,p,target:caught||target,from:null,bounce,kind,stolen:!!caught};
   this.phase('pass',ttl+.21);
   this.action(p,'pass',.47);
   if(kind==='pass'){
    this.play.reads++;this.play.age=0;this.play.plan='';
    this.emit('pass',p.name+(bounce?' 击地给 ':' 分给 ')+target.name,this.off,{from:p.id,to:target.id})
   }
  }
  passing(){
   const f=this.flight,{p,target,bounce}=f;
   if(f.kind==='pass')this.runSet();
   const at=f.kind==='tip'?0:.21,u=sat((this.t-at)/(this.len-at));
   if(this.t<at){
    const q=position(p,0,p.H*.726,.56);
    this.ball=lerp3(f.b,q,smooth(this.t/at));p.focus=target;
    p.tx=p.x;p.tz=p.z;p.aim=this.ball;return
   }
   if(!f.from)f.from={...this.ball};
   this.owner=null;
   const to=position(target,.036,target.H*.689,.264);
   this.ball=parabola(f.from,to,u,this.len-at);
   if(bounce){
    if(u<.62)this.ball.y=parabola(f.from,spot(0,R,0),u/.62,(this.len-at)*.62).y;
    else this.ball.y=parabola(spot(0,R,0),to,(u-.62)/.38,(this.len-at)*.38).y
   }
   if(u>.52){target.aim=this.ball;this.action(target,'receive',.138);target.focus=f.from}
   if(u<1)return;
   if(f.stolen){
    p.box.lost++;target.box.stl++;
    this.possession(target.side,target,'steal');
    this.emit('steal',target.name+' 断球，发起快攻',target.side,{id:target.id})
   }else{
    if(f.kind==='tip'||f.kind==='inbound')this.possession(target.side,target);
    else{
     this.lastPass={from:p,to:target,at:this.time};
     this.play.wait=this.rand(.89,1.78);this.play.age=0;
     this.phase('live');this.owner=target;this.flight=null
    }
   }
   this.touch={at:this.time,b:{...this.ball}};target.dribble=.52
  }
  decision(){
   const h=this.owner,o=this.off,play=this.play,held=play.age,d=this.d;
   const distToBasket=dist(h,this.hoop);
   const three=shotWorth(h.x,h.z,d)===3;
   const space=this.space(h),remaining=Math.min(this.shotClock,this.left);
   if(remaining<1.1)return this.gather(h,distToBasket<2?'layup':'jump');
   if(!play.front){
    if(play.tt>=8){this.violation('八秒违例');return}
    if(h.role>2&&held>.61&&dist(this.unit(o,0),h)>2.36)return this.passTo(this.unit(o,0));
    if(play.push&&held>1.15&&!play.reads){
     const ahead=this.group(o).filter(p=>p!==h&&(p.x-h.x)*d>4.43&&this.space(p)>1.71).sort((a,b)=>b.x*d-a.x*d);
     if(ahead.length)return this.passTo(ahead[0])
    }
    return
   }
   if(remaining<2.56||play.plan==='take')return this.gather(h,distToBasket<2?'layup':'jump');
   if(play.plan==='rim'){
    if(distToBasket<1.7||held>4.79){
     const power=distToBasket<1.74&&h.H>1.97&&this.random()<(play.push?.49:.182);
     return this.gather(h,power?'dunk':distToBasket<2.69?'layup':'jump')
    }
    if(held>2.28&&distToBasket<5&&space<1.15&&!play.checked){
     play.checked=true;
     if(this.random()<.21&&remaining>6.04&&play.reads<4){
      const wing=this.unit(o,h.role===1?2:1);
      return this.passTo(wing)
     }
    }
    return
   }
   if(play.plan==='pull'||play.plan==='long'){
    if((play.plan==='long'?three&&held>1.37:held>1.63)&&distToBasket<8.89||held>3.56)return this.gather(h,'jump');
    return
   }
   if(held<play.wait&&!(play.again&&held>.44))return;
   if(play.again){
    if(held>.36){play.again=false;play.plan=distToBasket<2.2?'take':'rim';play.age=.27}
    return
   }
   if(play.push&&distToBasket<11.4){
    if(play.reads<1&&h.role===0){
     const a=this.group(o).filter(p=>p!==h&&dist(p,this.hoop)<6.76&&this.space(p)>1.44);
     if(a.length)return this.passTo(a.sort((a,b)=>dist(a,this.hoop)-dist(b,this.hoop))[0])
    }
    play.plan='rim';play.age=.28;return
   }
   if(play.attack<2.1)return;
   const f=play.style==='spread'?[4,1,2,0]:play.style==='elbow'?[4,1,3,2]:[2,0,3,1];
   if(!play.reads){
    const initial=this.unit(o,f[0]);
    if(h!==initial&&dist(initial,h)>2.05&&dist(initial,h)<13.4)return this.passTo(initial);
    if(play.attack<2.4)return
   }
   if(play.kick&&h.role===0){play.plan='long';play.age=.23;return}
   if(play.reads===1&&h.role===4&&remaining>7){
    const wing=this.unit(o,1);
    if(held>.87&&dist(wing,h)>1.45&&play.style!=='elbow')return this.passTo(wing)
   }
   if(play.attack<play.window&&remaining>4.9&&!play.push){
    if(h.role===1&&play.style==='elbow'&&distToBasket<2.32&&held>.18&&play.reads>1&&this.random()<.47){play.plan='rim';return}
    if(held<1.18)return;
    if(held<1.96&&space>1.65&&play.reads<3)return;
    const active=this.group(o).filter(q=>q!==h&&dist(q,h)>2.47&&dist(q,h)<15.2);
    if(active.length){
     const score=active.map(q=>{
      const value=(this.lastPass?.from===q?-2:0)+this.space(q)+this.rand(0,1.79);
      return [value+((q.role===3||q.role===2)&&play.reads===2?1.11:0),q]
     }).sort((a,b)=>b[0]-a[0]);
     if(play.reads===2||play.reads===4){play.swing=play.attack;play.ss=-play.ss}
     if(play.attack>play.window-2){
      let pick=this.unit(o,play.style==='spread'?this.pick([0,1,1,2]):play.style==='elbow'?this.pick([0,1,2,3,4]):this.pick([0,1,2]));
      if(h!==pick&&active.includes(pick))return this.passTo(pick)
     }
     return this.passTo(score[0][1])
    }
   }
   if(h.role===1&&play.style==='elbow'&&distToBasket<3.3){
    play.plan='rim';play.age=.19;return
   }
   const open=space>1.66;
   if(three&&distToBasket<8.93&&open&&h.role<3&&this.random()<(play.style==='spread'?.85:.39))return this.gather(h,'jump');
   if(play.reads<3&&remaining>8&&play.attack<11&&this.random()<(!play.reads?.79:.32)){
    const options=f.map(k=>this.unit(o,k)).filter(p=>p!==h&&dist(p,h)>2.63&&dist(p,h)<14.5);
    if(options.length){
     const preferred=options.map(p=>[this.space(p)+this.random()*1.76+(p.role===2?.4:0),p]);
     return this.passTo(preferred.sort((a,b)=>b[0]-a[0])[0][1])
    }
   }
   const r=this.random();
   if(h.role>2||distToBasket<3.02){
    const swing=h.role!==0&&remaining>5.52&&this.random()<(h.team.id==='warriors'?.75:.404);
    if(swing){play.kick=true;return this.passTo(this.unit(o,0))}
    play.plan='rim'
   }
   else if(play.style==='spread')play.plan=r<.887?'long':r<.91?'rim':'pull';
   else if(play.style==='drive')play.plan=r<.69?'rim':r<.843?'pull':'long';
   else play.plan=r<.38?'rim':r<.66?'pull':'long';
   if(play.plan==='rim'&&distToBasket>5.1&&h.role<3&&this.random()<.74){
    h.hand*=-1;this.action(h,'cross',.44)
   }
   play.age=.21
  }
  live(){
   let h=this.owner,play=this.play;
   this.runSet();this.ball=this.dribbling(h);
   if(this.touch&&this.time-this.touch.at<.216)this.ball=lerp3(this.touch.b,this.ball,smooth((this.time-this.touch.at)/.216));
   h.aim=this.ball;
   this.decision()
  }

  gather(p,kind){
   const finish=kind==='dunk'||kind==='layup',free=kind==='ft';
   const close=this.nearest(p,1-p.side),distance=dist(p,this.hoop);
   const start={...this.ball};
   const missDistance=Math.abs(p.z);
   let block=close.p,contested=close.d<1.43;
   const n=free?1:shotWorth(p.x,p.z,this.d);
   const targetH=kind==='dunk'?3.22:finish?2.89:p.H*1.31;
   const tt=kind==='dunk'?.554:finish?.477:free?.692:.54;
   const lift=free?.06:kind==='dunk'?bank(targetH-p.H*1.217,.68,.975):finish?.626:.418;
   this.phase('gather',tt);
   this.shot={p,kind,n,free,finish,start,contest:close.d,dist:distance,idle:0,
    block:block,defend:!free&&contested,launch:false,lift,dir:this.d,backboard:finish&&kind!=='dunk'&&missDistance>.25&&this.random()<.58,
    hand:finish&&p.z>0?1:-1,started:false};
   this.action(p,free?'ft':finish?'finish':'shoot',tt+.49);
   p.hand=this.shot.hand;
   if(contested&&!free)this.action(block,'contest',tt+.26);
   this.emit('gather',p.name+' '+(kind==='layup'?'突破上篮':kind==='dunk'?'冲筐':free?'罚球':n===3?'外线起手':'急停跳投'),p.side,{id:p.id,kind})
  }
  gathering(){
   const s=this.shot,p=s.p,alpha=sat(this.t/this.len),t=smooth((alpha-.35)/.65);
   if(!s.free)this.runSet();
   const at=this.hoop;
   const X=this.d*(ring-(s.kind==='dunk'?.465:.89));
   this.target(p,s.finish?X:p.x,s.finish?p.z*.53:p.z,s.finish?2.7:1.2,at);
   if(s.defend)this.target(s.block,p.x+this.d*.56,p.z*.7,2.89,p);
   if(!s.started&&alpha>=.397){
    s.started=true;this.jump(p,s.lift,this.len*1.26);
    if(s.defend){this.jump(s.block,.415+s.block.role*.027,.713);s.block.aim=this.ball}
   }
   const low=position(p,.052*s.hand,p.H*.617,.411);
   let q=position(p,s.hand*(s.finish?.197:.139),p.H*mix(.63,s.finish?1.137:1.092,t),.367+.132*t);
   if(s.kind==='dunk'){
    const f=smooth((alpha-.75)*4);
    q=lerp3(q,spot(this.d*(ring-.091),rim+.194,p.z*.134),f)
   }
   this.ball=alpha<.35?lerp3(s.start,low,smooth(alpha/.35)):q;
   p.aim=this.ball;
   if(this.t+1e-6>=this.len)this.release()
  }
  release(){
   const s=this.shot,p=s.p;
   const hand=this.ball,free=s.free,center=this.hoop,from={...hand};
   const close=this.nearest(p,1-this.off),contest=sat((2.11-close.d)/1.77);
   const odds=free?.795+(.036-.017*p.role):
    s.kind==='dunk'?.948-.074*contest:s.kind==='layup'?.736-.269*contest:
    s.n===3?.439+(p.team.id==='warriors'?.056:0)-.108*contest-.05*Math.max(0,s.dist-7.98):
    .539-.134*contest+sat(1-s.dist/5.34)*.178;
   s.fouled=!free&&s.kind!=='dunk'&&close.d<1.32&&this.random()<(s.finish?.172:s.n===3?.026:.057);
   s.blocked=!s.fouled&&!free&&s.defend&&this.random()<(s.finish?.063:.026)&&s.kind!=='dunk';
   s.make=!s.blocked&&this.random()<bank(odds,.031,.99);
   s.hoop=center;
   if(s.fouled){
    close.p.box.foul++;this.periodFouls[close.p.side]++;
    this.fouls={p,left:s.make?1:s.n,total:s.make?1:s.n,by:close.p}
   }
   if(!s.fouled||s.make){
    if(free)p.box.fta++;
    else{p.box.fga++;if(s.n===3)p.box.longs++}
   }
   s.releaseAt=this.time;
   this.owner=null;
   let end={...center};
   const r=this.rand(-1.29,1.29);
   const wide=this.random()>.54;
   if(s.make){
    end.x+=this.rand(-.041,.041);end.z+=this.rand(-.037,.037)
   }else{
    end.x+=(wide?1:-1)*this.d*.19*Math.cos(r);
    end.z+=Math.sin(r)*.194;end.y+=.107
   }
   s.end=end;
   this.phase('shot',s.kind==='dunk'?.123:s.blocked?.135:s.finish?.587:bank(.611+dist(from,center)*.059,.818,1.67));
   let point=s.blocked?lerp3(from,center,.163):s.backboard?spot(center.x+this.d*.228,rim+.33,s.p.z*.25):end;
   if(s.blocked)point.y=from.y+.14;
   if(s.backboard&&!s.blocked)this.len=.471;
   this.flight={from,to:point,target:null};
   this.emit('release',s.fouled?'防守犯规 · '+p.name+' 出手':p.name+' '+(free?'罚球':s.finish?'攻筐':s.n===3?'三分出手':'出手'),p.side,{id:p.id,kind:s.kind,n:s.n})
  }
  spreadForRebound(){
   const d=this.d;
   for(const p of this.players){
    const offense=p.side===this.off;
    const u=p.role;
    let spotX=[3.1,7.14,9.6,11.98,11.31][u],spotZ=[1.41,-4.63,3.26,-1.02,1.41][u];
    if(!offense){spotX+=.45;spotZ*=.72}
    if(p===this.shot?.p&&this.time-this.shot.releaseAt<.418){
     this.target(p,p.x,p.z,1.65,this.hoop);continue
    }
    this.target(p,spotX*d,spotZ,offense?4.18:4.82,this.ball)
   }
  }
  shooting(){
   const s=this.shot,f=this.flight,u=sat(this.t/this.len);
   this.ball=parabola(f.from,f.to,u,this.len);
   this.spreadForRebound();
   if(u<1)return;
   if(s.backboard&&!s.blocked){
    s.backboard=false;this.flight={from:{...this.ball},to:s.end};this.phase('shot',.172);
    this.emit('glass','擦板',s.p.side);return
   }
   if(s.make){
    const p=s.p,n=s.n;
    this.score[p.side]+=n;p.box.points+=n;
    if(s.free)p.box.ft++;else{p.box.fg++;if(n===3)p.box.threes++}
    const a=this.lastPass,assist=!s.free&&a&&a.to===p&&this.time-a.at<4.76;
    if(assist)a.from.box.ast++;
    this.net[this.d>0?1:0]=this.time;this.applause[p.side]=this.time;
    this.emit('score',p.name+' '+(s.free?'罚球命中':s.kind==='dunk'?'单手扣篮':s.kind==='layup'?'上篮得手':n===3?'三分命中':'跳投命中')+(assist?' · '+a.from.name+' 助攻':''),p.side,{id:p.id,n,kind:s.kind,assist:assist?a.from.id:null});
    this.phase('net',.576);
    this.flight={from:{...this.ball},to:spot(s.hoop.x+this.d*.272,R,s.hoop.z+.116)};
    this.stopClock=this.left<=60||this.period>=4&&this.left<=120;
    return
   }
   if(s.blocked){
    s.block.box.blk++;this.applause[s.block.side]=this.time;
    this.emit('block',s.block.name+' 封盖',s.block.side,{id:s.block.id})
   }else this.emit('rim','弹筐而出',s.p.side,{id:s.p.id,n:s.n});
   if(s.fouled||s.free&&this.fouls.left>1||this.left<=0){
    this.phase('net',.847);
    this.flight={from:{...this.ball},to:spot(this.ball.x-this.d*.747,R,this.ball.z+.413)};return
   }
   // The rebound belongs to an actual nearby athlete, not a reset at midcourt.
   const z=this.rand(-2.95,2.96);
   const x=this.d*(ring-this.rand(.46,s.n===3?5.17:3.87));
   let best=Infinity,picker;
   for(let q of this.players){
    const score=Math.hypot(q.x-x,q.z-z)+this.rand(0,2.19)+(q.side===this.off?.69:0)-q.role*.14+(q===s.p?1.21:0);
    if(score<best){picker=q;best=score}
   }
   const ox=mix(x,picker.x,s.blocked?.39:.21),oz=mix(z,picker.z,.226);
   const reach=picker.H*1.17+(s.blocked?-.24:.29);
   const a=spot(ox,reach,oz),dt=bank(.38+dist(a,this.ball)*.113,.49,1.074);
   this.board={p:picker,aim:a,rival:this.nearest(a,1-picker.side).p};
   this.flight={from:{...this.ball},to:a};this.phase('board',dt)
  }
  rebounding(){
   const f=this.flight,u=sat(this.t/this.len),b=this.board,p=b.p,q=b.rival;
   this.spreadForRebound();
   const a=this.board.aim;
   this.target(p,a.x-this.sign(p.side)*.29,a.z,6.33,this.ball);
   this.target(q,a.x+this.sign(p.side)*.38,a.z+.27,5.74,this.ball);
   if(!b.up&&this.len-this.t<.285){
    b.up=true;this.jump(p,.472,.632);this.action(p,'board',.572);
    if(dist(q,a)<1.74){this.jump(q,.328,.56);this.action(q,'board',.442)}
   }
   let end=position(p,0,Math.min(1.084*p.H,a.y-p.jump),.289);
   if(this.shot.blocked)end.y=p.H*.94;
   const g=lerp3(a,end,smooth((u-.39)/.61));
   this.ball=parabola(f.from,g,u,this.len);
   if(b.up)p.aim=this.ball;
   if(u<1)return;
   const again=p.side===this.off;
   p.box.reb++;if(again)p.box.oreb++;
   this.emit('board',p.name+(again?' 抢下进攻篮板':' 抢下防守篮板'),p.side,{id:p.id,again});
   this.touch={at:this.time,b:{...this.ball}};
   this.possession(p.side,p,again?'again':this.random()<.152?'break':'')
  }

  afterRim(){
   const s=this.shot,f=this.flight;
   let u=sat(this.t/this.len);
   this.ball=parabola(f.from,f.to,u,this.len);
   if(s.make){
    const d=this.t,drop=3.32*d+.5*gravity*d*d;
    this.ball.y=Math.max(R,rim-drop);if(d>.504)this.ball.y+=3.4*(d-.504)
   }
   if(u<1)return;
   if(s.free)this.fouls.left--;
   if(s.fouled||s.free&&this.fouls.left>0){
    this.freeLine();return
   }
   this.fouls=null;
   if(this.left<=0){this.buzzer();return}
   this.baseline(1-this.off)
  }
  freeLine(){
   const a=this.fouls,p=a.p;
   this.owner=p;this.off=p.side;this.stopClock=true;
   this.phase('free',a.left===a.total?3.6:2.21);
   this.ftFrom={...this.ball};
   this.emit('foul',(a.left===a.total?a.by.name+' 犯规 · ':'')+p.name+' 罚球 '+(1+a.total-a.left)+' / '+a.total,this.off);
   let near=0,far=0,offPos=[[11.05,2.95],[11.05,-2.95],[5.44,-3.46],[4.2,1.8]],defPos=[[2.1,0],[9.7,2.98],[9.7,-2.98],[12.37,-2.95],[12.37,2.95]];
   for(const v of this.players){
    const [x,z]=v===p?[edge-19*FT-.19,0]:v.side===p.side?offPos[near++]:defPos[far++];
    this.target(v,x*this.d,z,5.3,this.hoop);v.defend=false
   }
  }
  freeWait(){
   const p=this.owner;
   const b=position(p,0,1.29,.38);
   this.ball=lerp3(this.ftFrom,b,smooth(this.t/1.3));
   if(this.t>.79)p.aim=this.ball;
   if(this.t>=this.len)this.gather(p,'ft')
  }
  baseline(side,mid=false){
   this.owner=null;this.off=side;this.play=null;this.lastPass=null;
   this.flight=null;this.shot=null;this.shotClock=24;
   const d=this.d;
   const candidates=this.group(side).filter(p=>p.role!==0);
   const by=candidates.sort((a,b)=>dist(a,this.ball)-dist(b,this.ball))[0];
   const bx=mid?-.54*d:-d*(edge+.49),bz=mid?sideLine(this.ball.z):this.ball.z>0?1.13:-1.13;
   function sideLine(z){return z<0?-side-.177:side+.177}
   const travel=Math.hypot(bx-by.x,bz-by.z);
   this.phase('inbound',bank(travel/5.7+.91,1.76,6.14));
   this.inbound={p:by,from:{...this.ball},x:bx,z:bz,mid};
   if(this.left<=0){this.buzzer();return}
   for(const p of this.players){
    p.defend=false;
    const sign=p.side===side?1:-1;
    const row=p.role===0?-9.38:p.role===1?-3.65:p.role===2?-4.75:p.role===3?-6.07:-7.68;
    const x=mid?d*(p.role*.98-1.79):d*(row+(sign<0?4.78:0));
    const z=[2.18,5.69,-5.88,-2.49,.18][p.role]*(bz<0?-1:1);
    this.target(p,x,z,6.48,by);if(p===by){p.tx=bx;p.tz=bz;p.focus=this.unit(side,0)}
   }
  }
  throwingIn(){
   const b=this.inbound,p=b.p,u=sat(this.t/this.len);
   const h=position(p,0,p.H*.704,.36);
   this.ball=lerp3(b.from,h,smooth(u*1.36));
   if(u<.74){
    if(b.from.y<.83)this.ball.y=R+Math.max(0,b.from.y-R)*(1-u)+.457*Math.abs(Math.sin(this.t*5.6))*(1-u)+smooth((u-.49)/.25)*(h.y-R)
   }else{
    p.aim=this.ball;this.owner=p
   }
   if(u>=1){
    const q=this.unit(this.off,0);
    this.passTo(q,'inbound')
   }
  }
  violation(text){
   if(this.owner)this.owner.box.lost++;
   this.emit('violation',text+' · 交换球权',this.off);
   this.baseline(1-this.off,true)
  }
  center(){
   const u=sat(this.t/this.len),v=sat((u-.331)/.669);
   this.ball=spot(0,1.83+1.44*(1-(1-v)**2),0);
   if(!this.rise&&this.len-this.t<.34){
    this.rise=true;
    for(let i=0;i<2;i++){
     const p=this.unit(i,4);
     this.jump(p,i===this.tipWin?.75:.61,.699);this.action(p,'tip',.719)
    }
   }
   if(this.rise)for(let i=0;i<2;i++)this.unit(i,4).aim=this.ball;
   if(u<1)return;
   this.off=this.tipWin;this.rise=false;
   const p=this.unit(this.off,4),target=this.unit(this.off,0);
   this.flight={from:{...this.ball},b:{...this.ball},target,p,kind:'tip'};
   this.phase('pass',.723);
   this.emit('tap',this.team(this.off).title+' 赢得跳球',this.off)
  }
  buzzer(){
   if(this.mode==='pause'||this.mode==='final')return;
   this.owner=this.flight=this.board=this.shot=this.fouls=null;this.shotClock=0;this.left=0;
   const tie=this.score[0]===this.score[1],end=this.period>=4&&!tie;
   this.phase(end?'final':'pause',end?12:5.98);
   this.stopClock=true;
   this.breakFrom={...this.ball};
   const side=this.score[0]>=this.score[1]?0:1;
   if(end){
    this.last={home:this.teams[0].title,away:this.teams[1].title,score:this.score.slice(),period:this.period};
    this.applause[side]=this.time
   }
   for(const p of this.players){
    this.target(p,(p.role-2)*1.46,p.side?6.1:-6.1,2.17);
    p.defend=false;
    if(end&&p.side===side)this.action(p,'celebrate',3.24)
   }
   this.emit(end?'final':'break',end?this.team(side).title+' 赢得比赛':this.period>=4?'平分 · 进入加时':this.label+' 结束',side)
  }
  intermission(){
   if(this.breakFrom&&this.mode==='pause')this.ball=lerp3(this.breakFrom,this.period>=4?spot(0,1.83,0):spot(0,R,side),smooth(this.t/this.len));
   if(this.t<this.len)return;
   if(this.mode==='final'){if(this.exhibition)this.reset(1-this.leg);return}
   this.period++;this.left=this.period<=4?this.duration:Math.min(300,this.duration);
   this.stopClock=false;this.shotClock=24;this.periodFouls=[0,0];
   if(this.period>4){this.tip(false);return}
   this.emit('return',this.label+(this.period===3?' · 易边再战':' 开始'));
   this.ball=spot(0,R,side);this.baseline(this.period===4?this.win:1-this.win,true)
  }
  tick(){
   this.time+=step;this.t=this.time-this.since;
   for(const p of this.players){
    p.aim=null;
    if(p.modeUntil<=this.time)p.mode='move';
    const u=sat((this.time-p.jumpStart)/p.jumpTime);
    p.jump=p.jumpStart<0?0:4*u*(1-u)*p.jumpMax
   }
   const check=['live','gather','pass'].includes(this.mode)&&this.play&&!this.shot?.free;
   if(check){
    this.stopClock=false;
    const p=this.play;p.tt+=step;p.age+=step;
    if(this.owner&&this.owner.x*this.d>.26||this.ball.x*this.d>.55)p.front=true;
    if(p.front)p.attack+=step;
    this.shotClock=Math.max(0,this.shotClock-step);
    if(this.shotClock<=0)this.violation('进攻时间到')
   }
   if(!this.stopClock&&this.mode!=='tip'&&!(this.mode==='pass'&&this.flight?.kind==='tip')){
    this.left=Math.max(0,this.left-step);
    if(this.left<=.00001){
     this.left=0;
     if(this.mode!=='shot'&&this.mode!=='net'&&!this.shot?.free)this.buzzer()
    }
   }
   switch(this.mode){
    case 'tip':this.center();break;
    case 'live':this.live();break;
    case 'pass':this.passing();break;
    case 'gather':this.gathering();break;
    case 'shot':this.shooting();break;
    case 'net':this.afterRim();break;
    case 'board':this.rebounding();break;
    case 'inbound':this.throwingIn();break;
    case 'free':this.freeWait();break;
    case 'pause':case 'final':this.intermission();break
   }
   if(this.mode==='live'&&this.stopClock)this.stopClock=false;
   this.spin-=step*(this.mode==='shot'?13.9:this.mode==='pass'?10.64:this.owner?5.46:3.8);
   for(const p of this.players)this.move(p);
   this.separate()
  }
 }
 return {teams,dimensions,Match,step,roles,position,shotWorth,sat,smooth,lerp3,delta};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=CourtMatch;
