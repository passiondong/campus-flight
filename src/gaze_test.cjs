'use strict';
// View-only regression. Compare subject tracking at different refresh
// rates, with identical time-varying inputs and a fixed-rate reference.
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/web/drive-model.js','utf8');
const {Gaze,Car}=new Function(source+'\nreturn Motor')();
const degrees=x=>180*x/Math.PI;
const sequence=(rate,mode)=>{
 const view=new Gaze(),samples=[];
 let maxDx=0,maxDz=0,maxYaw=0,peak=0,prev=0;
 for(let i=0;i<=rate*8;i++){
  const t=i/rate,bend=Math.sin(Math.PI*(t-1)*.5),fast=Math.sin(Math.PI*t*.5);
  const car={gear:t<7?1:-1,v:t<6?8+fast*3:t<7?0:-2,yawRate:t>1&&t<5?bend*.73:0,speedAx:t<6?4.5*Math.cos(Math.PI*t*.5):0};
  view.frame(car,1/rate,mode,t>=2.5&&t<2.97,!i);
  if(i)peak=Math.max(peak,Math.abs(degrees(view.yaw-prev))*rate);
  if(i%Math.max(1,Math.round(rate/2))===0)samples.push(view.yaw);
  prev=view.yaw;
  maxDx=Math.max(maxDx,Math.abs(view.dx));maxDz=Math.max(maxDz,Math.abs(view.dz));
  maxYaw=Math.max(maxYaw,Math.abs(degrees(view.yaw)));
  if(t===2&&mode)assert(view.yaw>0);
  if(t===4&&mode)assert(view.yaw<0);
  if(t>=7)assert(Math.abs(view.yaw)<.00001);
  if(!mode)assert.equal(Math.abs(view.dx)+Math.abs(view.dz)+Math.abs(view.yaw),0);
 }
 assert(maxDx<=.031&&maxDz<=.032&&maxYaw<=9.52&&peak<60);
 return {rate,mode,maxDx,maxDz,maxYaw,peak,samples}
};
const results=[];
for(let mode=0;mode<3;mode++){
 const baseline=sequence(960,mode);
 for(let rate of [20,24,30,40,60,72,90,120,144,240]){
  const r=sequence(rate,mode),error=Math.max(...r.samples.map((x,i)=>Math.abs(degrees(x-baseline.samples[i]))));
  assert(error<1.36,JSON.stringify({mode,rate,error}));
  delete r.samples;results.push({...r,maxDegreesFromReference:error});
 }
}
// The camera may observe all vehicle states. It must never change them.
for(const type of ['sedan','sport','suv']){
 const a=new Car(type,0,0,0),b=new Car(type,0,0,0),view=new Gaze();
 for(let i=0;i<1200;i++){
  const input={digital:true,throttle:i<890?1:-1,steer:Math.sign(Math.sin(i*.021))};
  a.advance(1/60,input,{});b.advance(1/60,input,{});
  view.frame(a.visual(),1/60,i%3,i%222<7);
  for(const key of ['x','z','v','h','steer','yawRate','roll','ratio'])assert.equal(a[key],b[key])
 }
}
fs.mkdirSync(__dirname+'/qa',{recursive:true});
fs.writeFileSync(__dirname+'/qa/gaze.json',JSON.stringify(results,null,1)+'\n');
console.log('Passed',results.length,'view traces and three matched vehicle runs');
console.log('Peak look in degrees:',Math.max(...results.map(x=>x.maxYaw)));
console.log('Worst sampled difference from 960 Hz:',Math.max(...results.map(x=>x.maxDegreesFromReference)));
