'use strict';
// Local environment synthesis. The guitar player shares this output only after a click.
// There are no external sound files and no microphone or network access.
const fieldSound={volume:0,graph:null,started:false};
function campusAudio(ctx,output=ctx.destination){
 const master=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
 limiter.threshold.value=-18;limiter.knee.value=12;limiter.ratio.value=6;limiter.attack.value=.008;limiter.release.value=.24;
 master.gain.value=0;master.connect(limiter);limiter.connect(output);
 const random=()=>Math.random()*2-1;
 const snd=ctx.createBuffer(2,Math.round(ctx.sampleRate*4.9),ctx.sampleRate);
 for(let ch=0;ch<2;ch++){
  const buf=snd.getChannelData(ch);
  for(let i=0;i<buf.length;i++)buf[i]=random()
 }
 const connect=(node,pan=0)=>{
  if(!pan||!ctx.createStereoPanner){node.connect(master);return}
  const p=ctx.createStereoPanner();p.pan.value=clamp(pan,-1,1);node.connect(p);p.connect(master)
 };
 function noise(freq,Q,type='bandpass'){
  const source=ctx.createBufferSource(),tone=ctx.createBiquadFilter(),level=ctx.createGain();
  source.buffer=snd;source.loop=true;
  tone.type=type;tone.frequency.value=freq;tone.Q.value=Q;
  level.gain.value=0;source.connect(tone);tone.connect(level);level.connect(master);source.start(0,Math.random()*4.3);
  return {tone,level}
 }
 const air=noise(450,.61,'lowpass'),rush=noise(670,.8),rain=noise(3190,.48),pool=noise(1980,1.8);
 const distant=noise(161,.84);
 const set=(param,value,time=.29)=>param.setTargetAtTime(value,ctx.currentTime,time);
 const change=(o,n)=>set(o.level.gain,n,.23);
 function note(t,d,from,mid,to,gain,pan){
  const env=ctx.createGain(),sine=ctx.createOscillator();
  sine.type='sine';sine.frequency.setValueAtTime(from,t);
  sine.frequency.exponentialRampToValueAtTime(mid,t+.43*d);sine.frequency.exponentialRampToValueAtTime(to,t+d);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(gain,t+d*.21);
  env.gain.exponentialRampToValueAtTime(.00001,t+d);
  sine.connect(env);connect(env,pan);sine.start(t);sine.stop(t+d+.01)
 }
 function pulse(d,f,gain,pan,offset=0){
  const t=ctx.currentTime+offset,n=ctx.createBufferSource(),q=ctx.createBiquadFilter(),eg=ctx.createGain();
  q.type='lowpass';q.frequency.value=f;q.Q.value=.77;n.buffer=snd;
  eg.gain.setValueAtTime(0,t);eg.gain.linearRampToValueAtTime(gain,t+.009);
  eg.gain.exponentialRampToValueAtTime(.00001,t+d);
  n.connect(q);q.connect(eg);connect(eg,pan);
  n.start(t,Math.random()*3.3,d+.01)
 }
 let nextBird=ctx.currentTime+1.09,nextDrop=0,lastTime=-1,stepIndex=0;
 function update(a){
  const now=ctx.currentTime;
  let idx=Math.floor(a.phase/PI);
  if(idx!==stepIndex&&a.walk&&a.speed>.75&&Math.abs(idx-stepIndex)<2){
   const side=idx%2?.27:-.27;
   pulse(.18,a.snow?760:422,.45,side);
   pulse(a.snow?.29:.125,a.snow?3560:1280,a.snow?.117:.081,side,.047)
  }
  stepIndex=idx;
  if(now-lastTime<.08)return;
  lastTime=now;
  const speed=Math.min(1,a.speed/62),up=Math.min(1,a.height/165),low=1-up;
  const open=a.sheltered?.24:1,gust=.88+.081*Math.sin(now*.89)+.064*Math.sin(now*1.79);
  const soak=a.rain?.73+.25*Math.cos(now*.725):0;
  change(air,open*(.054+speed*.38+up*.165)*gust);
  change(rush,open*(.009+speed*.1+up*.025)*gust);
  set(air.tone.frequency,240+speed*493+up*127,.31);
  change(rain,(a.sheltered?.42:1)*soak*.114);
  set(rain.tone.frequency,a.sheltered?1290:3890);
  change(pool,a.water*(.04+.052*low)*(.83+.14*Math.sin(1.6*now)));
  change(distant,a.urban*low*open*(a.night?.071:.178)*(.89+.12*Math.cos(.57*now)));
  if(a.rain&&now>nextDrop){
   nextDrop=now+.14+Math.random()*.53;
   pulse(.087,2730,.024*(a.sheltered?.55:1),random());
   if(Math.random()<.46)note(now,.054,750,1200,986,.0054,random())
  }
  if(now>nextBird){
   nextBird=now+(a.night?4.7:3.8)+Math.random()*6.8;
   if(a.height>124||a.sheltered||a.rain||a.snow||a.night&&!a.tropic)return;
   const pitch=(a.night?3450:2070)+random()*395,pan=random()*.85,v=.027*low;
   if(a.night){
    for(let i=0;i<7;i++)note(now+i*.096,.065,pitch,pitch*1.04,pitch*.956,v*.32,pan)
   }else{
    note(now,.194,pitch*.72,pitch*1.16,pitch,v,pan);
    note(now+.233,.137,pitch*1.27,pitch*.96,pitch*.75,v*.84,pan);
    if(Math.random()<.61)note(now+.422,.18,pitch*.92,pitch*1.28,pitch*.88,v*.58,pan)
   }
  }
 }
 return {ctx,master,update,setVolume(v){set(master.gain,v,.045)}}
}
async function soundLevel(level){
 const a=fieldSound;
 if(!level){
  a.volume=0;a.graph?.setVolume(0);
  if(typeof Promenade!=='undefined')Promenade.sound.stop();
  setTimeout(()=>{if(!a.volume&&a.graph)a.graph.ctx.suspend().catch(()=>{})},350);
  return
 }
 try{
  if(!a.graph)a.graph=campusAudio(new (window.AudioContext||window.webkitAudioContext)());
  a.volume=level;await a.graph.ctx.resume();a.graph.setVolume(a.volume===2?.71:a.volume===1?.34:0);
  a.started=true
 }catch{
  a.volume=0;notice('此浏览器暂时无法播放环境声')
 }
}
function audioFrame(){
 const a=fieldSound;
 if(!a.volume||!a.graph||!a.started||document.hidden||!window.ready)return;
 const {x,y,z}=camera.position;
 let covered=false,water=0,urban=0;
 for(let p of localHits(x,z))if(p.bot>y+.19&&p.bot<y+36){covered=true;break}
 if(!covered)covered=nearby(x,z).some(b=>!b.detailed&&b.y>y&&inside(x,z,b.p));
 const grid=surfaceCells.get(cellAt(x,z));
 if(grid){
  for(let p of grid.water){
   if(inside(x,z,p)){water=1;break}
   for(let point of p[0])water=Math.max(water,1-Math.hypot(x-point[0],z-point[1])/32)
  }
  for(let p of grid.paths){
   if(p.r<1.56)continue;
   const u=x-p.x,v=z-p.z,t=clamp(u*p.c+v*p.s,0,p.l);
   urban=Math.max(urban,1-Math.hypot(u-t*p.c,v-t*p.s)/45)
  }
 }
 const above=Math.max(0,y-height(x,z)),rain=winter&&tropic&&!snowOverride;
 a.graph.update({height:above,speed:Math.min(speed,146),walk:walking,phase:walkPhase,
  snow:winter&&!rain,rain,night:lights==='night',tropic,sheltered:covered,urban:activity?urban:0,water:water*clamp(1-above/43,0,1)})
}
document.addEventListener('visibilitychange',()=>{
 const a=fieldSound;
 if(!a.graph||!a.volume)return;
 if(document.hidden)a.graph.ctx.suspend().catch(()=>{});
 else a.graph.ctx.resume().catch(()=>{})
})
