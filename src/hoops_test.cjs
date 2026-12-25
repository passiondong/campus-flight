// Physics safety regression. Runs with stock Node. No browser / GL required.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const script=(f)=>fs.readFileSync(__dirname+'/web/'+f+'.js','utf8');
const s=vm.createContext({clamp:(a,b,c)=>Math.max(b,Math.min(a,c))});
vm.runInContext(script('arena-court').split('ArenaHall.prototype')[0]+script('basketball')+'\nthis.F=FreeThrow',s);
const F=s.F;
let makes=0,swish=0,bank=0,rim=0,miss=0,tests=0;
for(let sign of [-1,1])for(let j=0;j<10;j+=2){
 const spot=F.stance(j,sign),a=[];
 let hi=0,lo=0;
 for(let k=-60;k<=36;k++){
  const delta=k/100;
  const b=F.launch(spot,delta);
  F.tick(b,4);
  assert.equal(b.ticks,960);assert.ok(b.floor,k+JSON.stringify(b));
  assert.ok(Math.abs(b.x)<=11.261&&Math.abs(b.z)<=19.441&&b.y>=.11899);
  if(k===0)assert.ok(b.score&&!b.hitRim&&!b.hitBoard);
  if(k<=-39||k>=33)assert.ok(!b.score);
  if(b.score){makes++;hi=Math.max(k,hi);lo=Math.min(k,lo);if(!b.hitRim&&!b.hitBoard)swish++;else if(b.hitBoard)bank++;else rim++}else miss++;
  if(k>=-23&&k<=26)a.push(b.score?(b.hitBoard?'B':b.hitRim?'o':'+'):'·')
  for(let fps of [15,24,30,59,120]){
   const r=F.launch(spot,delta);
   for(let n=0;n<fps*4;n++)F.tick(r,1/fps);
   assert.equal(b.score,r.score);assert.equal(r.hitRim,b.hitRim);
   assert.equal(r.x,b.x);assert.equal(r.y,b.y);assert.equal(r.z,b.z);
   tests++;
  }
 }
 if(sign<0)console.log(spot.name,lo,hi,a.join(''));
}
console.log({makes,swish,bank,rim,miss,tests});
