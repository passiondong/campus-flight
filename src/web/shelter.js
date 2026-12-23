'use strict';
// A sky visibility texture encodes the highest solid above each patch of
// ground. Rain and snow particles are rejected behind entrance roofs, below
// elevated walkways and inside the covered atria. Blank space is open sky.
const shelterMap={value:null};
function clearShelter(){
 if(shelterMap.value)shelterMap.value.dispose();
 shelterMap.value=null
}
function shelter(){
 if(shelterMap.value)return;
 const n=2048,c=canvas(n);
 c.fillStyle='black';c.fillRect(0,0,n,n);
 c.translate(n/2,n/2);c.scale(n/(2*D.r),n/(2*D.r));
 const layers=[];
 for(let b of [...D.b,...outskirts])if(!b.detailed)layers.push([b.y,b.p]);
 const visited=new Set();
 for(let list of partsIndex.values())for(let entry of list){
  if(visited.has(entry)||entry.deck)continue;
  visited.add(entry);
  if(entry.X-entry.x<.4||entry.Z-entry.z<.4)continue;
  layers.push([entry.top,[entry.p]])
 }
 layers.sort((a,b)=>a[0]-b[0]);
 for(let [y,p] of layers){
  const level=clamp(Math.ceil((y+90)/1.2),1,255);
  // A sub-pixel stroke closes seams where two faces share a diagonal.
  poly(c,p,'rgb('+level+',0,0)',p.length===1?'rgb('+level+',0,0)':null,.84)
 }
 const t=new T.CanvasTexture(c.canvas);
 t.flipY=false;t.generateMipmaps=false;t.magFilter=t.minFilter=T.NearestFilter;
 shelterMap.value=t
}
