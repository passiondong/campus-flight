'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/web/drive-model.js','utf8');
const motor=Function(src+'\nreturn Motor;')();
const rows=[];
function trial(vehicle,fps){
 const initialSpeed=11.8,car=new motor.Car(vehicle,0,0,Math.PI/2);
 const p=car.spec;
 const throttle=(.17+.013*initialSpeed+.0037*initialSpeed**2+1.08)/(p.drive*(1-(initialSpeed/p.top)**2)+1.08);
 car.v=initialSpeed;car.gas=throttle;
 let elapsed=0,maxRaw=0,maxView=0,meanRaw=0,meanView=0,n=0;
 let x=0,r=0,spin=0;
 for(let i=0;i<fps*14;i++){
  const dt=(1+.16*Math.cos(i*1.915)+.085*Math.sin(i*.137))/fps;
  elapsed+=dt;
  car.advance(dt,{throttle},{});
  const s=car.visual();
  if(i>3){
   const a=Math.abs((car.x-x)/dt-initialSpeed),b=Math.abs((s.x-r)/dt-initialSpeed);
   maxRaw=Math.max(maxRaw,a);maxView=Math.max(maxView,b);
   meanRaw+=a*a;meanView+=b*b;n++;
   assert.ok(Math.abs(motor.turn(spin,s.spin)-dt*initialSpeed/p.r)<1e-8);
  }
  x=car.x;r=s.x;spin=s.spin;
 }
 assert.ok(Math.abs((elapsed-motor.step)*initialSpeed-r)<1e-8);
 assert.ok(maxView<1e-8);
 rows.push({vehicle,fps,stepHz:1/motor.step,initialSpeed,rawRms:+Math.sqrt(meanRaw/n).toFixed(4),interpolatedRms:+Math.sqrt(meanView/n).toFixed(8),maxUnsmoothed:+maxRaw.toFixed(4),maxInterpolated:+maxView.toFixed(8)});
 car.setPose(7,-4,0);
 assert.equal(car.visual().x,7);
}
for(const k of Object.keys(motor.profiles))for(const rate of [24,30,41,50,60,90,144])trial(k,rate);
console.table(rows.filter(x=>x.vehicle==='sedan'));
const stat=[];
const samples=[{throttle:1},{throttle:1,steer:.42},{throttle:1,steer:-.25},{steer:.51,hand:true},{throttle:-1},{throttle:-1,steer:.52}];
for(const k of Object.keys(motor.profiles)){
 const replay=(fps)=>{
  const car=new motor.Car(k,0,0,0);
  for(let raw of samples)for(let i=0;i<fps*2;i++){
   car.advance(1/fps,raw,{});
   const r=car.visual();
   assert.ok([r.x,r.z,r.h,r.v,r.spin].every(Number.isFinite));
  }
  return [car.x,car.z,car.h,car.mileage,car.v,car.gear]
 };
 const baseline=replay(120);
 for(const hz of [15,30,41,60,75,100,144]){
  const compare=replay(hz);assert.ok(compare.every((v,i)=>Math.abs(v-baseline[i])<1e-8))
 }
 const c=new motor.Car(k,0,0,0);
 for(let i=0;i<240;i++)c.advance(1/24,{throttle:1},{},(x,z)=>z< -15?'collision':'');
 assert.ok(c.z>=-15&&c.visual().z>=-15);
 stat.push({model:k,baseline,collisionZ:c.z})
}
fs.writeFileSync(__dirname+'/qa/drive_motion.json',JSON.stringify({rows,stat},null,1));
console.log('All vehicles stable, contact and timing checks passed.')
