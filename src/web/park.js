'use strict';
// Architecture and planting along the memorial axis of Yunnan Garden.
const jade=0x357265,vermilion=0x9b3524,limestone=0xeee8d2;
function tiledHip(s,x,y,z,w,d,h){
 const v=(u,up,t)=>s.v(x+u,up+y,t+z);
 const ridge=w*.5-d*.34;
 const n=Math.max(8,Math.round(w/.24));
 for(let j of [-1,1]){
  for(let i=0;i<n;i++){
   const point=(k,f)=>{
    let q=k*2/n-1,edge=Math.pow(Math.abs(q),6);
    return v(q*lerp(w*.5,ridge,f),Math.pow(f,1.57)*h+edge*.24,lerp(d*.5,.06,f)*j)
   };
   for(let t=0;t<4;t++)s.tops.quad(point(i,t/4),point(i+1,t/4),point(i+1,(t+1)/4),point(i,(t+1)/4),(i%2?0x478476:jade),1,1,s.i);
   let a=point(i,0),b=point(i+1,0);
   s.tops.quad(a,b,[b[0],b[1]-.16,b[2]],[a[0],a[1]-.16,a[2]],0x25534f,1,1,s.i)
  }
  s.tops.tri(v(w*.5*j,.24,d*.5),v(w*.5*j,.24,-d*.5),v(j*ridge,h+.24,0),jade,undefined,s.i);
  s.box(x+ridge*j,y+h+.26,z,.19,.6,.21,0x8c4127)
 }
 s.box(x,y+h+.06,z,ridge*2,.21,.18,jade);
 s.box(x,y-.21,z,w*.96,.14,d*.89,limestone)
}
function gardenPavilion(s){HeritageTrail.pavilion(s)}
function gardenMonuments(forms){
 NanyangLake.build(forms);NanyangCascade.build(forms);GardenLamps.build(forms);WetlandPaths.build(forms);
 const tops=new Batch();
 function gardenSite(x,z){return new Site({x,z,h:0,y:height(x,z)},-1,null,tops,forms,-.683)}
 const arch=gardenSite(229.25,662.36);
 GardenGate.build(arch);GardenVerges.walk(arch);
 const memorial=gardenSite(173.96,593.86);
 // The lettered face looks towards the Heritage Centre, uphill.
 HeritageTrail.monument(setAxis(memorial,0,0,PI));
 GardenVerges.memorial(memorial);
 tops.build(roofMat,false,true);
}

