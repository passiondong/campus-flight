'use strict';
// Last layer of the close conversation lens. SpeechCue and the mixer still
// own time. Nothing is attached to the normal player / wardrobe frame loop.
const SocialMotion=(()=>{
 // Jaw range, head emphasis, preferred side and listening tilt (radians).
 const cast={
  ning:[.94,.88,-1,.024],ye:[.92,.96,1,.039],jay:[.98,.79,1,.019],
  maya:[.96,1.02,-1,.035],shen:[.91,.73,-1,.022],lin:[.95,1.05,1,.043],
  lan:[.99,.94,-1,.033],kai:[.97,.82,1,.021]
 };
 let active=null;
 const point=new V(),origin=new T.Quaternion(),change=new T.Quaternion(),angles=new T.Euler();
 function smooth(x){return x<=0?0:x>=1?1:x*x*(3-2*x)}
 function pulse(t,rise,fall){return smooth(t/rise)*smooth(1-(t-rise)/fall)}
 function begin(a,p){
  const m=a.mood.value,d=a.diction.value,g=a.focus.value;
  const s={actor:a,owner:p,last:a.elapsed,age:0,cue:null,head:a.bones.head.getWorldQuaternion(new T.Quaternion()),
   x:g.x,y:g.y,jaw:m.y,wide:d.x,round:d.y,smile:m.z,brow:m.w,accent:0,away:0,listen:0,
   nextLook:0,lookX:0,lookY:0,index:0,lastBlink:-2,blinkAt:-2,mask:false,releaseAge:0,turned:false};
  active=s;
  return s
 }
 // A sparse set of accents and phrase boundaries, in the same seconds as
 // rig.talk. Never reparse the text or scan the full track on a frame.
 function phrase(s,cue){
  s.cue=cue;s.beats=[];s.pauses=[];s.beat=s.pause=0;
  const seq=cue?.track,scale=cue?.pace;
  if(!seq||!scale)return;
  let last=-1;
  for(let i=1;i<seq.length-1;i++){
   const key=seq[i],next=seq[i+1],t=key[0]/scale;
   if(key[4]>.7&&t-last>.61){s.beats.push(t);last=t}
   if(key[1]<=.021&&next[1]<=.021&&(next[0]-key[0])/scale>.073&&
    t>.55&&t<cue.time-.52)s.pauses.push(t)
  }
 }
 // Let the lips prepare a rounded vowel before the jaw opens. Preserve
 // short closures for b/p/m even when adjacent vowels are wide.
 function mouth(s,a,cue,t,dt,jawGain){
  const seq=cue?.track;
  let jaw=0,wide=0,round=0,seal=0;
  if(seq?.length>1&&t<cue.time&&cue.pace>0){
   const at=t*cue.pace,i=clamp(a.word|0,0,seq.length-2);
   const l=seq[i],r=seq[i+1],span=Math.max(.001,r[0]-l[0]);
   const u=smooth((at-l[0])/span);
   jaw=lerp(l[1],r[1],u)*jawGain;
   const ahead=at+.024*cue.pace,next=seq[i+2];
   const from=next&&ahead>r[0]?r:l,to=from===r?next:r;
   const v=smooth((ahead-from[0])/Math.max(.001,to[0]-from[0]));
   wide=lerp(from[2],to[2],v);round=lerp(from[3],to[3],v);
   const dist=Math.min(l[1]===0?at-l[0]:Infinity,r[1]===0?r[0]-at:Infinity)/cue.pace;
   seal=1-smooth((dist-.014)/.039)
  }
  const k=1-Math.exp(-dt*(jaw>s.jaw?34:46));
  // A choice may replace an open syllable with a labial in one frame.
  s.jaw=Math.max(s.jaw-21*dt,lerp(s.jaw,jaw,k)*(1-seal));
  const timing=1-Math.exp(-dt*38);
  s.wide=lerp(s.wide,wide,timing)*(1-.85*seal);
  s.round=lerp(s.round,round,timing)*(1-.57*seal);
  if(s.jaw<.0001)s.jaw=0;
  a.mood.value.y=s.jaw;
  a.diction.value.x=s.wide;a.diction.value.y=s.round;
  if(a.teeth)a.teeth.visible=!a.simple&&s.jaw>.031
 }
 function frame(a,p,pos,dt){
  if(!p?.inTalk||p.studio||p.self||!a?.focus||!a.mood||!a.diction||!a.bones?.head||!pos||a.simple||a.distant)return false;
  const spec=Wardrobe.models.get(a.fit);
  if(!spec?.eye)return false;
  const head=a.bones.head,eye=spec.eye,g=a.focus.value,m=a.mood.value;
  const low=quality===0,t=a.talk||0,cue=p.speech;
  const [range,emphasis,side,tilt]=cast[a.fit]||cast.ning;
  let s=active;
  if(!s||s.actor!==a||s.releaseAge||s.owner!==p||a.elapsed<s.last||a.elapsed-s.last>.33||t<s.t&&s.cue===cue)s=begin(a,p);
  if(s.cue!==cue||!s.beats)phrase(s,cue);
  dt=clamp(dt,0,.1);
  s.last=a.elapsed;s.age+=dt;s.t=t;
  const age=s.age,phase=(a.expressionPhase||0)+.73*(a.seed||0);
  const end=cue?.time||0,after=t-end;
  const listen=s.listen=lerp(s.listen,smooth((after+.08)/.46),1-Math.exp(-dt*15));
  const ready=smooth(age/.34);
  while(s.beat<s.beats.length&&s.beats[s.beat]<t-.38)s.beat++;
  while(s.pause<s.pauses.length&&s.pauses[s.pause]<t-.41)s.pause++;
  const accent=pulse(t-(s.beats[s.beat]??-1)+.063,.142,.272);
  const glance=pulse(t-(s.pauses[s.pause]??-1)+.056,.104,.31);
  const reply=after-(1-emphasis)*.31;
  const nod=end?pulse(reply-.21,.221,.404)-.22*pulse(reply-.59,.175,.29):0;
  const acknowledge=end?pulse(after+.038,.326,.835):0;
  const beat=1-Math.exp(-dt*16);
  s.accent=lerp(s.accent,accent,beat);
  s.away=lerp(s.away,glance,1-Math.exp(-dt*29));
  if(!low)mouth(s,a,cue,t,dt,range);
  // Keep a resting smile personal. A quiet acknowledgement takes over
  // after the line. Only the first response gets a nod.
  const smile=.255+.66*(a.smileBase??.4)+.075*listen+.091*acknowledge+.046*s.accent
   +.021*Math.sin(age*1.78+phase)-.084*a.diction.value.y;
  const brow=.154+.213*s.accent+.164*acknowledge+.071*listen+.038*Math.cos(age*2.04+phase);
  s.smile=lerp(s.smile,smile,1-Math.exp(-dt*6.9));
  s.brow=lerp(s.brow,brow,1-Math.exp(-dt*9.6));
  m.z=s.smile;m.w=s.brow;
  if(!low){
   // Do not place another blink on top of an existing blink or its release.
   if(m.x>.02)s.lastBlink=age;
   if(after>.045&&after<.155&&age-s.lastBlink>1.53&&end){
    s.blinkAt=age;s.lastBlink=age
   }
   const b=age-s.blinkAt;
   // A scheduled double blink may immediately follow the response.
   // Wait for both lids to reopen before returning control to that clock.
   s.mask=b<.78||s.mask&&m.x>.001;
   if(s.mask)m.x=smooth(b/.065)*smooth((.212-b)/.123)
  }
  // The social clip has a strong chin dip when the wave ends. Compensate
  // in the actor's own eye frame, leaving shoulders and hands untouched.
  point.copy(pos);head.worldToLocal(point);
  point.x-=eye[0];point.y-=eye[1];point.z-=eye[2];
  const distance=point.length()||1;
  point.multiplyScalar(1/distance);
  const engage=ready*smooth((point.z-.13)/.45);
  const followHead=!p.bike&&!p.aboard&&a.offset&&engage>0&&dt>0;
  if(followHead){
   if(!s.turned)head.getWorldQuaternion(s.head);
   const pitch=-.84*clamp(Math.asin(clamp(point.y,-1,1)),-.41,.41);
   const yaw=.54*clamp(Math.atan2(point.x,point.z),-.37,.37);
   const lift=emphasis*(.033*s.accent+.069*nod-.017*acknowledge);
   const roll=side*(tilt*listen+.012*acknowledge-.011*s.accent);
   const dx=engage*(pitch+lift+.006*Math.sin(1.9*age+phase));
   const dy=engage*(yaw+side*.027*s.away+.009*Math.sin(age*1.17+phase));
   const dz=engage*roll;
   if(low){a.offset('head',dx,dy,dz);head.getWorldQuaternion(s.head)}
   else{
    head.getWorldQuaternion(origin);
    change.setFromEuler(angles.set(dx,dy,dz,'XYZ')).premultiply(origin);
    // Filter the actual world direction rather than the changing base
    // clip. Fast turns still follow the feet without trailing behind.
    s.head.slerp(change,1-Math.exp(-dt*(s.head.angleTo(change)>.38?38:18)));
    change.copy(origin).invert().multiply(s.head);
    angles.setFromQuaternion(change,'XYZ');
    a.offset('head',angles.x,angles.y,angles.z)
   }
   point.copy(pos);head.worldToLocal(point);
   point.x-=eye[0];point.y-=eye[1];point.z-=eye[2];point.normalize()
  }
  s.turned=!!followHead;
  // Shift between the two eyes and the mouth. The next small fixation is
  // keyed by the actor and independent of frame rate or the global RNG.
  if(!low&&age>=s.nextLook){
   const k=phase+2.47*s.index++;
   s.nextLook=age+.72+.66*(.5+.5*Math.cos(1.73*k));
   s.lookX=.000245*Math.sin(k);s.lookY=Math.cos(k*1.46)>.57?-.00047:.000086*Math.cos(k)
  }
  const follow=1-Math.exp(-dt*34);
  const x=.0116*point.x+ready*((low?0:s.lookX)+.00123*side*s.away);
  const y=.0095*point.y+ready*((low?0:s.lookY)-.00054*s.away);
  s.x=lerp(s.x,clamp(x,-.0042,.0042),follow);
  s.y=lerp(s.y,clamp(y,-.0027,.0031),follow);
  g.set(s.x,s.y);
  if(a.manner)a.manner.value.z=clamp(.00036/distance,.00021,.00066);
  return true
 }
 // The underlying talking clip may still be looking down when the lens
 // closes. Let a stationary head settle as that clip fades to idle. Exit
 // immediately for a step, an outfit preview, a recycled rig or a new owner.
 function release(dt){
  const s=active;
  if(!s)return;
  const a=s.actor,p=s.owner;
  if(!s.turned||p.rig!==a||a.owner!==p||p.self||p.studio||p.inTalk||p.responding||
   p.bike||p.aboard||a.simple||a.distant||!a.root.visible||p.pace>.01||a.rhythm?.strength>.01||
   a.elapsed<s.last||a.elapsed-s.last>.25||s.releaseAge>=.34){
   active=null;return
  }
  if(a.elapsed===s.last||dt<=0)return;
  s.last=a.elapsed;
  s.releaseAge+=Math.min(.1,dt);
  a.bones.head.getWorldQuaternion(origin);
  const k=smooth(s.releaseAge/.34);
  s.head.slerp(origin,1-(1-k)*Math.exp(-dt*5.1));
  change.copy(origin).invert().multiply(s.head);
  angles.setFromQuaternion(change,'XYZ');
  a.offset('head',angles.x,angles.y,angles.z)
 }
 return {frame,release}
})();
