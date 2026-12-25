'use strict';
/* No GPU or DOM required. Usage: node league_test.cjs [period_seconds] [seasons]. */
const C=require('./web/court-match.js'),assert=require('node:assert/strict');
const dt=Number(process.argv[2]||720),rounds=Number(process.argv[3]||1);
const check=(p,msg)=>{if(!p)throw Error(msg)};
assert.equal(C.shotWorth(4,0,1),3);
assert.equal(C.shotWorth(C.dimensions.ring,6.3,1),2);
assert.equal(C.shotWorth(-C.dimensions.ring,6.94,-1),3);
const list=[];
let totals={},all={},total=0;
for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<rounds;k++){
 const n={};let observed=[0,0],furthest=0,spacing=12,regulation=0,ms=0,sub=0;
 const g=new C.Match(i,{leg:j,duration:dt,seed:10000+237*i+74*j+91*k,onEvent(e,world){
  n[e.type]=(n[e.type]||0)+1;totals[e.type]=(totals[e.type]||0)+1;
  if(e.type==='release'){
   let code=e.n===3?'long':e.kind;totals[code]=(totals[code]||0)+1;
   let q=all[world.team(e.side).short]??={attempts:0,three:0,finish:0};
   if(e.n!==1){q.attempts++;if(e.n===3)q.three++;if(['layup','dunk'].includes(e.kind))q.finish++}
  }
  if(e.type==='score'){
   assert.ok([1,2,3].includes(e.n));
   observed[e.side]+=e.n;
   assert.equal(world.score[e.side],observed[e.side])
  }
  if(e.type==='board'){
   if(e.again)totals.offensive=(totals.offensive||0)+1;
  }
  if(e.period<=4)regulation=e.t
 }});
 let lastBall={...g.ball};
 const turns=(dt*8+740)*40;
 for(let t=0;t<turns&&!g.last;t++){
  g.tick();total++;
  check(g.left>=0&&g.shotClock<=24.001&&g.shotClock>=0,'invalid clocks');
  let b=g.ball;
  check(Number.isFinite(b.y+b.x+b.z)&&b.y>.108&&b.y<10.8,'invalid ball '+[g.mode,b.x,b.y,b.z,g.event.text]);
  let vel=Math.hypot(b.x-lastBall.x,b.y-lastBall.y,b.z-lastBall.z)*40;
  if(vel>furthest&&g.t>.03){furthest=vel;sub=g.mode}
  lastBall={...b};
  if(g.owner)assert.equal(g.owner.side,g.off,'possession');
  for(let a=0;a<10;a++){
   let p=g.players[a];
   check(Math.abs(p.x)<15.54&&Math.abs(p.z)<8.22&&Number.isFinite(p.jump+p.a+p.run+p.vx),'outside court, player '+a);
   if(t%10===0)for(let z=0;z<a;z++){
    let q=g.players[z];spacing=Math.min(spacing,Math.hypot(q.x-p.x,q.z-p.z))
   }
  }
  check(g.t<36,'stuck in '+g.mode+' @'+g.time)
 }
 check(g.last!==null,'no result at '+g.time);assert.notEqual(g.score[0],g.score[1]);
 for(let s=0;s<2;s++){
  const stats=g.group(s).map(p=>p.box);
  assert.equal(stats.reduce((sum,a)=>sum+a.points,0),g.score[s]);
  assert.equal(stats.reduce((sum,a)=>sum+2*a.fg+a.threes+a.ft,0),g.score[s])
 }
 const last=g.round;
 g.advance(12.5);assert.equal(g.round,last+1);assert.equal(g.leg,1-j);
 list.push({...g.last,events:n,seconds:Math.round(regulation),peakBall:[Math.round(furthest),sub],nearest:+spacing.toFixed(3)})
}
let a=new C.Match(1),b=new C.Match(1);a.advance(131);for(let i=0;i<1310;i++)b.advance(.1);
assert.deepEqual(a.ball,b.ball);assert.deepEqual(a.score,b.score);
console.log(JSON.stringify({list,totals,all,total,period:dt}));
