'use strict';
const assert=require('node:assert/strict');
const {Sweep,Stunt}=require('./web/traffic-motion.js');
let cases=0;
const strikes=[];
for(let v of [.9,1.85,3.65,7.12,15.43,29.85,-1.45,-4.2,-13.47]){
 for(let dt of [1/120,1/59,1/30,.075]){
  for(let angle of [0,.6,1.9,2.72,-1.72,-.37]){
   const car={x:0,z:0,h:angle,v,spec:{w:.92,end:2.32}},front=Math.sign(v);
   const g=2.528-dt*Math.abs(v)*.5;
   const human={x:Math.sin(angle)*g*front,z:-Math.cos(angle)*g*front};
   const sweep=new Sweep(car,null,dt);
   const hit=sweep.test(human);
   assert.equal(hit.type,'touch');
   const fall=new Stunt(hit,angle+.41);
   let up=0;
   for(let i=0;i<800&&!fall.done;i++){
    fall.tick(dt);up=Math.max(up,fall.y);
    assert(fall.y>=0&&Number.isFinite(fall.x+fall.z));
   }
   assert(fall.done);
   assert.equal(up>0,Math.abs(v)>6.81);
   assert.equal(fall.level,Math.abs(v)>6.81?2:Math.abs(v)>2.32?1:0);
   const turn=Math.sin(angle)*(fall.x-human.x)-Math.cos(angle)*(fall.z-human.z);
   assert(turn*front>0);
   if(dt===1/30&&angle===0)strikes.push([v,fall.level,+up.toFixed(2),+turn.toFixed(2)]);
   const side={x:Math.sin(angle)*2.07*front+Math.cos(angle)*2,z:-Math.cos(angle)*2.07*front+Math.sin(angle)*2};
   assert.notEqual(sweep.test(side)?.type,'touch');
   cases++
  }
 }
}
console.log(JSON.stringify({cases,strikes}));
