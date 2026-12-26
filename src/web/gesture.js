'use strict';
// Work with the two observable axes of the hand, from wrist to middle knuckle
// and from little finger to index. Imported left/right bone axes need not agree.
const Gesture=(()=>{
 const fingers=['index','middle','ring','pinky'];
 // Share pronation with the forearm. Keep the knuckle line and the
 // contact point fixed, even when the wrist is bent towards the palm.
 function turnPalm(rig,joint,forward,roll,share){
  const wrist=rig.bones[joint('hand')],arm=rig.bones[joint('forearm')];
  const hand=wrist.getWorldQuaternion(new T.Quaternion());
  const goal=new T.Quaternion().setFromAxisAngle(forward,roll).multiply(hand);
  const axis=Posture.pos(rig,joint('hand')).sub(Posture.pos(rig,joint('forearm'))).normalize();
  axis.applyQuaternion(arm.getWorldQuaternion(hand).invert());
  arm.rotateOnAxis(axis,share*roll);arm.updateMatrixWorld(true);
  wrist.quaternion.copy(wrist.parent.getWorldQuaternion(hand).invert().multiply(goal));
  wrist.updateMatrixWorld(true)
 }
 function palm(rig,b,root,amount,run,t,stand){
  const key=b.k>0?'_L':'_R',joint=n=>n+key;
  const body=rig.bones;
  if(!body[joint('index_01')])return;
  const where=n=>Posture.pos(rig,joint(n));
  const forward=where('middle_01').sub(where('hand')).normalize();
  const edge=where('index_01').sub(where('pinky_01'));
  const aim=new V(1,0,0).applyQuaternion(root);
  const up=forward.clone().cross(aim).normalize();
  const cross=up.clone().cross(forward).normalize();
  const inward=cross.clone().multiplyScalar(-b.k);
  const pronation=.36-.181*run+.061*Math.sin(t*1.4+.71*b.k)+.099*stand-.11*b.drive+b.roll;
  const radial=up.clone().multiplyScalar(Math.cos(pronation)).addScaledVector(inward,Math.sin(pronation));
  const side=inward.multiplyScalar(Math.cos(pronation)).addScaledVector(up,-Math.sin(pronation));
  const peace=b.peace||0,thumbUp=b.thumb||0,hip=b.handAtHip||0;
  const active=clamp(peace+thumbUp+.84*hip,0,1);
  const fitted=hip&&FaceStudio.female(rig.fit);
  const layers=fitted&&rig.outfit>=5;
  // The palm rests higher on a tapered waist. Leave the ring and little
  // fingers straighter there so tips graze the fabric as it widens below.
  const flat=hip&&(rig.outfit===14||!fitted&&rig.outfit===9?.148:[11,12,13,15].includes(rig.outfit)?.098:fitted?rig.outfit===2?.092:rig.outfit<5?.078:.007:rig.outfit===3?.146:rig.outfit<5?.116:.056);
  if(active>.0001){
   const guide=hip>0?new V(.092*b.k,.938,-.211):peace>0?new V(-b.k,.118,.212):new V(.031*b.k,1,-.039);
   guide.applyQuaternion(root).addScaledVector(forward,-guide.dot(forward)).normalize();
   radial.lerp(guide,active).normalize();
   side.copy(forward).cross(radial).multiplyScalar(b.k).normalize()
  }
  edge.addScaledVector(forward,-edge.dot(forward)).normalize();
  const roll=Math.atan2(forward.dot(edge.clone().cross(radial)),edge.dot(radial));
  turnPalm(rig,joint,forward,clamp(roll,-1.64-1.5015*active,1.64+1.5015*active)*amount*(.91+.09*active),.443-.219*active);
  const squeeze=(.029-.062*b.drive)*run+b.squeeze+.017*Math.sin(t*2.22+.31*b.k)+.052*Math.max(0,-b.drive)*(1-run);
  for(let i=0;i<fingers.length;i++){
   const def=fingers[i]+'_0';
   let curl=.331+.072*i+run*.392+squeeze+stand*.021;
   let bend=1.052+i*.08+run*.948+squeeze;
   let splay=(1.43-i)*(.018-.016*run+.008*stand);
   const raised=i<=1?peace:0,folded=(i>1?peace:0)+thumbUp;
   curl=lerp(curl,.043+i*.047,raised+.842*hip)+.895*folded+(.192-flat*(.56+.34*i))*hip;
   bend=lerp(bend,.072+i*.036,raised+.842*hip)+1.485*folded+(.35-flat*(1.+.61*i))*hip;
   splay+=raised*(i===0?.302:-.286)+hip*.039*(1.18-i);
   const way=(a,spread)=>forward.clone().multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a)).addScaledVector(radial,spread).normalize();
   rig.aim(joint(def+'1'),joint(def+'2'),way(curl,splay),amount);
   rig.aim(joint(def+'2'),joint(def+'3'),way(bend,splay*.41),amount);
   const tip=body[joint(def+'3')];
   if(tip){
    const around=forward.clone().cross(side).normalize().applyQuaternion(tip.getWorldQuaternion(new T.Quaternion()).invert());
    rig.before.push([tip,tip.quaternion.clone()]);
    tip.rotateOnAxis(around,amount*((.32+.284*run+.427*squeeze)*(1-raised-.701*hip)+.438*folded));
    tip.updateMatrixWorld(true)
   }
  }
  // The thumb lies across the index as the hand closes. Avoid an open
  // palm at full sprint and a rigid fist while walking.
  const thumb=radial.clone().multiplyScalar(.565-.308*run).addScaledVector(forward,.64-.154*run).addScaledVector(side,.614+.37*run).normalize();
  thumb.lerp(radial,thumbUp*.94).lerp(side,peace*.813);
  if(hip)thumb.lerp(radial.clone().addScaledVector(forward,layers?.687:.349).addScaledVector(side,layers?.016:fitted?.649:.187),.924*hip);
  rig.aim(joint('thumb_01'),joint('thumb_02'),thumb,amount*(.87+.13*active));
  const tip=forward.clone().multiplyScalar(.82-.227*run).addScaledVector(side,.28+.2*run).addScaledVector(radial,.27-.811*run);
  tip.lerp(radial,thumbUp*.87).lerp(radial.clone().negate(),peace*.738);
  if(hip)tip.lerp(radial.clone().addScaledVector(forward,1.156).addScaledVector(side,layers?.043:.232),.842*hip);
  rig.aim(joint('thumb_02'),joint('thumb_03'),tip,amount*(.92+.08*active))
 }
 // A palm-down contact frame for reading and typing. Roll around the
 // knuckle axis before bending the digits so the thumb stays inside.
 function table(rig,root,k,type,t,rest){
  const joint=n=>n+(k>0?'_L':'_R'),where=n=>Posture.pos(rig,joint(n));
  const hand=rig.bones[joint('hand')];
  if(!hand||!rig.bones[joint('index_01')])return;
  const fwd=where('middle_01').sub(where('hand')).normalize();
  const edge=where('index_01').sub(where('pinky_01'));
  const plane=v=>v.addScaledVector(fwd,-fwd.dot(v)).normalize();
  const across=plane(new V(-k,0,0).applyQuaternion(root)),from=plane(edge);
  const spin=Math.atan2(fwd.dot(from.clone().cross(across)),from.dot(across));
  turnPalm(rig,joint,fwd,spin*.973,.514);
  if(rig.simple||rig.distant)return;
  const up=new V(0,1,0).applyQuaternion(root);
  const typing=type==='laptop'?1:0;
  const flat=plane(up.clone()).normalize();
  for(let i=0;i<4;i++){
   const finger=fingers[i];
   // Alternating taps, with brief pauses at the end of each group.
   const pace=11.6*t+.688*Math.sin(t*3.017)+k*.772;
   const beat=pace*(1-.082*i)+i*2.361+.36*Math.sin(2.81*t+k);
   const pulse=Math.max(0,Math.sin(beat));
   const activity=clamp(.917+.837*Math.sin(1.384*t+.326*k),0,1);
   const press=rest*typing*activity*pulse*pulse*pulse*(1-.186*i);
   const spread=(1.55-i)*(type==='rest'?.043:.066);
   const bend=.081+.024*i+typing*.071+.181*press+.021*rest*Math.sin(k+t*1.71+i);
   const point=(offset,d)=>fwd.clone().addScaledVector(across,spread*d).addScaledVector(flat,offset).normalize();
   rig.aim(joint(finger+'_01'),joint(finger+'_02'),point(.113-bend,1),.975);
   rig.aim(joint(finger+'_02'),joint(finger+'_03'),point(-bend-.012-.136*typing-.103*press,.73),.962);
   const tip=rig.bones[joint(finger+'_03')];
   if(tip){
    const axis=flat.clone().cross(fwd).normalize().applyQuaternion(tip.getWorldQuaternion(new T.Quaternion()).invert());
    rig.before.push([tip,tip.quaternion.clone()]);
    tip.rotateOnAxis(axis,.143+.053*typing+.115*press)
   }
  }
  const thumb=v=>fwd.clone().multiplyScalar(v).addScaledVector(across,typing?.532:.709).addScaledVector(up,-.212);
  rig.aim(joint('thumb_01'),joint('thumb_02'),thumb(.692),.892);
  rig.aim(joint('thumb_02'),joint('thumb_03'),thumb(1.323),.951)
 }
 // Cache the lowest vertices under each fingertip on first use, then
 // sample that small patch so short and long hands meet the same page.
 function seatContact(rig,k,touch,pole){
  // Distant pedestrians use decimated hands. Their vertex indices differ
  // from the close mesh, so only the close rig needs contact refinement.
  if(rig.simple||rig.distant)return;
  const suffix=k>0?'_L':'_R',body=rig.bones,root=rig.root;
  const wrist=body['hand'+suffix],cache=rig.contactPads??={};
  const position=new V();
  wrist.updateMatrixWorld(true);
  if(!cache[suffix]||cache[suffix].some(p=>!p.mesh.visible||p.mesh.geometry.attributes.position!==p.points||p.mesh.skeleton!==p.skeleton)){
   const wanted=fingers.map(f=>f+'_03'+suffix),pads={};
   rig.body.traverseVisible(mesh=>{
    if(!mesh.isSkinnedMesh||!(mesh.material.name==='hands'||mesh.material.userData.pace))return;
    const {position:points,skinIndex}=mesh.geometry.attributes;
    const names=mesh.skeleton.bones.map(b=>wanted.includes(b.name)?b.name:null);
    for(let i=0;i<points.count;i++){
     const index=skinIndex.getX(i),name=names[index];
     if(!name)continue;
     position.fromBufferAttribute(points,i);
     const y=mesh.applyBoneTransform(i,position).applyMatrix4(mesh.matrixWorld).y;
     const seen=pads[name]??=[];
     seen.push({mesh,points,i,y,skeleton:mesh.skeleton})
    }
   });
   cache[suffix]=Object.values(pads).flatMap(list=>list.sort((a,b)=>a.y-b.y).slice(0,4))
  }
  let low=Infinity;
  for(const {mesh,points,i}of cache[suffix]){
   position.fromBufferAttribute(points,i);
   low=Math.min(low,mesh.applyBoneTransform(i,position).applyMatrix4(mesh.matrixWorld).y)
  }
  if(!Number.isFinite(low))return;
  const dy=clamp(root.getWorldPosition(position).y+touch-low,-.034,.037);
  if(Math.abs(dy)<.00017)return;
  const target=Posture.pos(rig,'hand'+suffix);target.y+=dy;
  const q=wrist.getWorldQuaternion(new T.Quaternion());
  Posture.solve(rig,'upperarm'+suffix,'forearm'+suffix,'hand'+suffix,target,pole);
  wrist.quaternion.copy(wrist.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q));
  wrist.updateMatrixWorld(true)
 }
 return {palm,table,seatContact}
})();
