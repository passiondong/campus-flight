// End-to-end passenger circuit. The controller follows the same scene input
// actions as a player. Time, positions, scores and vehicles are not overridden.
(async()=>{
 const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const j=Journey,l=Lifts,result={width:innerWidth,height:innerHeight,quality,legs:[]};
 const wait=async (test,seconds)=>{
  const start=performance.now();
  while(!test()){
   if(performance.now()-start>seconds*1000)throw Error('Timeout: '+String(test));
   await frame()
  }
 };
 const settle=async n=>{for(let i=0;i<n;i++)await frame()};
 const rounded=x=>Math.round(x*100)/100;
 try{
  for(let i=0;i<4;i++){
   await wait(()=>l.status==='wait'&&l.near&&j.action?.name?.startsWith('接上'),12);
   const start=l.stop.name,passenger=l.waiting.name;
   // Alternate the two views. A hood-camera frame is left between transitions.
   while(j.cam!==i%2){j.cycle();await settle(3)}
   await settle(18);
   j.interact();
   await wait(()=>which==='talk'&&SocialView.active&&StreetLife.hold===l.waiting,10);
   await settle(12);panel.querySelector('.chatChoice').click();
   await wait(()=>l.onBoard&&Companion.state==='ride'&&j.door<.065,25);
   await settle(15);
   const probe=j.display.finish?.probe,refreshed=probe?.renders||0;
   const view=j.cam;
   if(view===1&&!DriverCab.dash?.shell.visible)throw Error('Cabin not shown');
   const startCrossings=Crossings.lanes.map(q=>q.passes);
   const raw=[];
   j.toggleAuto();
   const t0=performance.now();let last=t0;
   if(!j.auto)throw Error('Cruise cannot start');
   while(j.auto){
    await frame();
    const now=performance.now();
    raw.push(now-last);last=now;
    if(last-t0>378000)throw Error('Route timeout')
   }
   await wait(()=>l.near&&Math.abs(j.car.v)<.12&&j.action?.name?.startsWith('到站'),16);
   j.interact();
   await wait(()=>SocialView.inCar&&SocialView.active&&StreetLife.hold===l.rider,10);
   await settle(14);panel.querySelector('.chatChoice').click();
   await wait(()=>l.status==='wait'&&l.index===(i+1)%4&&!!l.last&&!Companion.active,18);
   await settle(16);
   raw.sort((a,b)=>a-b);
   const p=f=>rounded(raw[Math.floor(raw.length*f)]);
   const gl=renderer.getContext().getError();
   result.legs.push({start,end:l.stop.name,passenger,view:view?'cockpit':'chase',
    metres:l.last.m,seconds:rounded((last-t0)/1000),score:l.last.score,bumps:l.last.bump,
    frames:raw.length,fps:rounded(raw.length*1000/(last-t0)),p50:p(.5),p95:p(.95),p99:p(.99),
    worst:rounded(raw.at(-1)),over100:raw.filter(t=>t>=100).length,
    crossings:Crossings.lanes.map((q,n)=>q.passes-startCrossings[n]),
    probes:(probe?.renders||0)-refreshed,gl});
   if(gl||l.last.bump)throw Error('Render or contact error')
  }
  result.ok=result.legs.length===4&&l.index===0&&l.archive.every(q=>q?.count>=1)
 }catch(err){
  result.ok=false;
  result.problem=String(err);
  result.state=[j.cam,l.status,l.index,l.near,j.action?.name,j.car?.v,j.car?.x,j.car?.z,j.car?.stopReason,j.turn?.left,Companion.state]
 }
 return JSON.stringify(result)
})()
