'use strict';
const {readFileSync,writeFileSync}=require('fs'),assert=require('assert/strict');
const src=readFileSync(__dirname+'/web/drive-model.js','utf8');
const M=Function(src+'\nreturn Motor;')();
function tap(id,speed,k,wet,digital){
 const b=new M.Car(id,0,0,0);b.v=speed;
 const top=b.spec.top;
 const pull=(.17+.013*speed+.0037*speed**2+1.08)/(b.spec.drive*(1-(speed/top)**2)+1.08);b.gas=pull;
 let yaw=0,jerk=0,maxacc=0;
 for(let j=0;j<240;j++){
  const last=b.yawRate*b.v;
  b.advance(1/120,{digital,steer:j<k?1:0,throttle:pull},{wet});
  yaw=Math.max(yaw,b.yawRate);
  maxacc=Math.max(maxacc,b.yawRate*b.v);
  jerk=Math.max(jerk,Math.abs(b.yawRate*b.v-last)*120)
 }
 return {deflection:b.h*180/Math.PI,yaw,maxacc,jerk,x:b.x}
}
const rows=[];
for(const car of ['sedan','suv','sport']){
 for(const speed of [1,2.5,4,7,10,12,15,18]){
  for(const k of [8,12,16,30,66])for(const wet of [0,.6,.9]){
   const old=tap(car,speed,k,wet,false),now=tap(car,speed,k,wet,true);
   const ratio=now.deflection/old.deflection;
   rows.push({car,speed,k,wet,old,now,ratio});
   if(speed<=2.5)assert(Math.abs(ratio-1)<1e-6);
   if(speed>=9&&k<=12){assert(now.jerk<old.jerk&&ratio<.424);assert(now.deflection>.08)}
  }
 }
 const time=hz=>{
  const b=new M.Car(car,0,0,0);
  for(let j=0;j<hz*7;j++){
   const a=j/hz;
   b.advance(1/hz,{digital:true,steer:a<2?0:a<3?1:a<4?-1:0,throttle:1},{});
   assert(b.rpm>750&&b.rpm<7190&&b.ratio>=1&&b.ratio<=6)
  }
  const result=[b.x,b.z,b.h,b.rpm,b.ratio];
  for(let j=0;j<hz*7;j++)b.advance(1/hz,{throttle:-1},{});
  assert.equal(b.gear,-1);assert.equal(b.ratio,1);
  return result
 };
 const base=time(120);for(let hz of [20,25,30,60,72,144])assert(time(hz).every((v,i)=>Math.abs(v-base[i])<1e-6))
}
console.table(rows.filter(q=>q.car==='sedan'&&q.wet===0&&q.k===12).map(q=>({v:q.speed,before:+q.old.deflection.toFixed(2),after:+q.now.deflection.toFixed(2),jerkBefore:+q.old.jerk.toFixed(2),jerkAfter:+q.now.jerk.toFixed(2)})));
console.log(rows.length,'keyboard and rack comparisons');
writeFileSync(__dirname+'/qa/steer.json',JSON.stringify(rows));
