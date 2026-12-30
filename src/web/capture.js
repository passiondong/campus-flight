'use strict';
// CMU joint directions are expressed in a +Z, right-foot-strike frame.
// Sample by distance phase, not elapsed seconds. Speed changes, turns and
// pauses therefore cannot de-sync the recorded shoulders from the feet.
const Capture=(()=>{
 const bank=CampusCapture;
 const styles={
  ning:['02_01','02_03',.005,.98],ye:['35_16','35_17',-.021,1.04],
  jay:['07_01','02_03',.007,.92],maya:['07_01','35_17',-.018,.95],
  shen:['35_16','35_17',-.032,.86],lin:['02_01','35_17',.019,.94],
  kai:['07_01','02_03',.012,1.01],lan:['07_01','02_03',-.024,.94],
  hong:['35_16','02_03',-.016,.93],ku:['02_01','02_03',.016,1.04],
  zhan:['07_01','35_17',-.024,1.09],fei:['35_16','02_03',.012,.94]
 };
 const s0=new Float32Array(11),s1=new Float32Array(11),s2=new Float32Array(11);
 function sample(clip,t,out,loop=true){
  const {a,n,count}=clip;
  const frame=loop?(t-Math.floor(t))*count:clamp(t,0,1)*(count-1);
  const i=Math.floor(frame),f=frame-i;
  const left=loop?(i+count-1)%count:Math.max(0,i-1);
  const right=loop?(i+1)%count:Math.min(count-1,i+1);
  const end=loop?(right+1)%count:Math.min(count-1,right+1);
  for(let j=0;j<n;j++){
   const v=a[i*n+j],w=a[right*n+j],before=a[left*n+j],after=a[end*n+j];
   out[j]=v+.5*f*(w-before+f*(2*before-5*v+4*w-after+f*(3*(v-w)+after-before)))
  }
  return out
 }
 function locomotion(a,p,b,walk,jog,sprint,bulky){
  const front=clamp(((p.front??1)-.11)/.81,0,1);
  if(walk<.001||!front||p.flight&&p.airborne)return;
  const [easy,quick,shift,gain]=styles[a.guest||a.fit]||styles.ning;
  const phase=b.phase+shift;
  sample(bank[easy],phase,s0);
  // Real runners already start to fold the forearm before weight transfer.
  sample(bank[quick],phase-.023,s1);
  sample(bank['09_01'],phase-.029,s2);
  const run=jog*(1-sprint),full=jog*sprint;
  for(let i=0;i<11;i++)s0[i]=s0[i]*(1-jog)+s1[i]*run+s2[i]*full;
  const k=b.k,amt=front*walk;
  if(k<0){
   // Roll and twist are global. They use the unmirrored recording once.
   b.take??=new Float32Array(5);
   for(let i=0;i<5;i++)b.take[i]=s0[i+6]*amt
  }
  const up=s0[0]*gain+.051*jog,down=up+clamp(s0[1]-.036-.118*jog,.152,1.961);
  const width=clamp(.074+.704*s0[2]+bulky*(1.48-.56*jog),.118+.56*bulky,.43);
  const fold=clamp(s0[3]*.891+bulky*(1-.72*jog),-.492,.238);
  const y=Math.sqrt(1-width*width),z=Math.sqrt(1-fold*fold);
  const d=b.scanA??=new V(),fore=b.scanB??=new V(),hand=b.scanC??=new V();
  d.set(k*width,-y*Math.cos(up),y*Math.sin(up));
  fore.set(k*fold,-z*Math.cos(down),z*Math.sin(down));
  // Retain the measured wrist lead without copying the source marker roll.
  const axis=down+clamp(s0[4]*.285-.118-.078*jog,-.213,.159);
  hand.set(k*clamp(fold*.84+s0[5]*.12-.053,-.5,.191),-z*Math.cos(axis),z*Math.sin(axis)).setLength(.149);
  // Keep the capture's asymmetry, while allowing the shoulder to drive
  // most of the reach. Less elbow lift at a walk, more drive at speed.
  const weight=amt*(.372-.103*sprint);
  b.hint.lerp(d,weight).normalize();
  d.multiplyScalar(.343).addScaledVector(fore,.301).add(b.shoulder);
  const offset=d.x-b.shoulder.x;
  // Keep the returning hand to the outside of bulky clothes at waist level.
  const waist=1-clamp((d.z-b.shoulder.z-.126)*8,0,1);
  d.x+=k*Math.max(0,(.025+1.44*bulky)*waist-k*offset);
  b.arm.lerp(d,weight);b.grab.lerp(hand,weight).setLength(.148)
 }
 function trunk(p,r,move,run){
  const b=r.side[0];
  if(!b.take||move<.001||(p.front??1)<.11)return;
  const [yaw,tilt,hips,bankY,bend]=b.take;
  const f=move*clamp((p.front??1)-.11,0,.834);
  r.twist=lerp(r.twist,yaw*1.116,.444*f);
  r.sway+=clamp(tilt,-.086,.086)*.444;
  r.pelvisYaw=lerp(r.pelvisYaw,hips,.228*f);
  r.pelvisRoll+=clamp(bankY,-.088,.088)*.126;
  r.lean+=clamp(bend,-.051,.051)*(.469+.223*run)
 }
 const temp=new Float32Array(20);
 function gesture(clip,ratio,k,out,mirror=false){
  const curve=sample(bank[clip],ratio,temp,false),index=(mirror?k<0:k>0)?9:0;
  out??={upper:new V(),fore:new V(),hand:new V()};
  for(const [i,v]of [[index,out.upper],[index+3,out.fore],[index+6,out.hand]]){
   v.fromArray(curve,i).normalize();
   if(mirror)v.x=-v.x
  }
  out.yaw=curve[18]*(mirror?-1:1);
  out.roll=curve[19]*(mirror?-1:1);
  return out
 }
 return {locomotion,trunk,gesture}
})();
