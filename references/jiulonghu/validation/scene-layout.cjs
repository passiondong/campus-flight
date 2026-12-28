// Run with Node in the patched repository root. No rendering or network.
// Use the same plan preparation and original street IDs as makeWorld().
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=process.argv[2]||'.'
const sandbox=vm.createContext({window:{maps:{}}})
function run(file){vm.runInContext(fs.readFileSync(path.join(root,'src/web/'+file+'.js'),'utf8'),sandbox,{filename:file+'.js'})}
for(let file of ['seu','street-junctions','seu-ways','seu-south-road','seu-south','administration','seu-valley',
 'seu-plum','seu-services','waterside','seu-north','seu-facilities','seu-stream',
 'seu-northeast','seu-loop','seu-west','seu-eastbank','seu-rim','seu-future','seu-yougu','seu-eastlake','seu-lakepark','seu-youju','seu-network','seu-metro','seu-mei-site','seu-xinghua','seu-bypass','seu-suyuan','seu-approach','seu-avenues','seu-youhu'])run(file)
const result=vm.runInContext(String.raw`
 const D=window.maps.seu,PI=Math.PI,tau=PI*2,height=()=>0
 const lerp=(a,b,t)=>a+t*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
 class Site{
  constructor(b,i,w,t,f,a){this.x=b.x;this.z=b.z;this.c=Math.cos(a);this.s=Math.sin(a)}
  pt(x,z){return [this.x+this.c*x-this.s*z,this.z+this.s*x+this.c*z]}
 }
 const prepared=()=>{
  SEUWays.prepare(D)
  ValleyLayout.prepare(D)
  return JSON.stringify({buildings:D.b,allAreas:D.areas,b:D.b.filter(v=>v.valley),south:D.b.filter(v=>v.id===1301015351||v.id==='seu-kindergarten'),areas:D.areas.slice(260),roads:D.roads})
 }
 const base=prepared()
 if(base!==prepared())throw new Error('Scene changed when re-entered')
 base
`,sandbox)
process.stdout.write(result)
