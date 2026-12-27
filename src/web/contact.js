'use strict';
// Store building primitives in short vertical spans. This leaves a traversable
// volume below sky bridges and open colonnades, unlike a single roof height.
let partsIndex,recording=null,visibleTrees=[];
const partCell=(x,z)=>Math.floor(x/12)*4096+Math.floor(z/12);
function resetContact(){
 partsIndex=new Map();recording=null;visibleTrees=[];
 for(let b of D.b)delete b.detailed
}
function addShape(p,bot,top,deck=null){
 let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity;
 for(let [a,c] of p){x=Math.min(x,a);X=Math.max(X,a);z=Math.min(z,c);Z=Math.max(Z,c)}
 if(X-x<.025||Z-z<.025||top<=bot)return;
 const entry={p,x,z,X,Z,bot,top,deck};
 for(let i=Math.floor(x/12);i<=Math.floor(X/12);i++)
  for(let j=Math.floor(z/12);j<=Math.floor(Z/12);j++){
   let k=i*4096+j;
   if(!partsIndex.has(k))partsIndex.set(k,[]);
   partsIndex.get(k).push(entry)
  }
}
function recordBox(x,y,z,w,h,d,rotation){
 if(!recording||w<=.05||d<=.05||h<.11||Math.max(w,d)<.26||
   (w*d<.23&&h<2.6)||h<.6&&w*d<4)return;
 const c=Math.cos(rotation),s=Math.sin(rotation);
 const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+(c*u*w-s*v*d)*.5,z+(s*u*w+c*v*d)*.5]);
 addShape(p,y-h/2,y+h/2)
}
function recordStairs(s,x,z,w,h,count,run,landing=0,bottom=0,suspended=false){
 if(!recording)return;
 const start=z-run*.5,end=start+count*run;
 let p=[[x-w/2,start-landing],[x-w/2,end],[x+w/2,end],[x+w/2,start-landing]].map(([u,v])=>s.pt(u,v));
 const [cx,cz]=s.pt(x,start),base=s.base;
 const deck=(u,v)=>base+lerp(h,bottom,clamp(Math.floor((-(u-cx)*s.s+(v-cz)*s.c)/run)/count,0,1));
 deck.flight={cx,cz,s:s.s,c:s.c,run,count,high:base+h,dh:(h-bottom)/count,width:w};
 // A suspended flight has no ground-level stringer. Keep the space below it accessible.
 addShape(p,base+(suspended?bottom-.464:Math.min(-1,bottom-.5)),base+h,deck)
}
function localHits(x,z){
 const out=[],entries=partsIndex?.get(partCell(x,z));
 if(entries)for(let p of entries)if(p.x<=x&&x<=p.X&&p.z<=z&&z<=p.Z&&inRing(x,z,p.p))out.push(p);
 return out
}
function footingAt(x,z,h,eye=Infinity){
 for(let p of localHits(x,z))if(p.deck&&p.bot<eye+.36)h=Math.max(h,p.deck(x,z));
 return h
}
function ceilingAt(x,z,eye){
 let ceil=Infinity;
 for(let p of localHits(x,z))if(!p.deck&&p.bot>eye+.36)ceil=Math.min(ceil,p.bot-.38);
 return ceil
}
function recordBuilding(b){
 recording=b;
 b.detailed=true
}
function finishBuilding(){recording=null}
function recordPrism(s,p,y1,y2){
 if(recording)addShape(p.map(([x,z])=>s.pt(x,z)),y1+s.base,y2+s.base)
}
