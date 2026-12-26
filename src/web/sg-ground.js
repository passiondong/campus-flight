'use strict';
// Singapore scene pass. Main calls this before forms.build().
// Any random state is restored so the forests and road scene stay stable.
const SingaporeDetail={
 build(forms,campus){
  if(campus==='nus')this.kentRidge(forms);
  if(campus==='ntu')this.yunnanGarden(forms)
 },
 kentRidge(forms){
  const b=D.b.find(b=>b.id===139970613);if(!b)return;
  const s=new Site(b,0,null,null,forms,E4Block.axis);
  // Short grass joints at the court edge, beside the main paved landing.
  // Sample the two ends of each narrow strip to follow the campus DEM.
  const pavers=new Batch(),v=(x,z)=>s.v(x,height(...s.pt(x,z))-s.base+.067,z);
  for(const [l,r] of [[-30,-17.68],[-6.51,10.12]]){
   for(let j=0;j<5;j++){
    const z=24.97+.267*j;
    for(let x=l;x<r-.28;x+=.529){
     const d=x+.463;
     pavers.quad(v(x,z),v(d,z),v(d,z+.217),v(x,z+.217),j%2?0xb8b5a1:0xc4c1aa)
    }
   }
  }
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  partition(pavers.build(mat,false,false),90,108);
  // Slatted backs for the existing benches, clear of the lift and steps.
  for(const x of [-28,7.113,19.6,29.216]){
   for(const dx of [-1.19,1.19])s.box(x+dx,1.24,13.793,.063,.859,.073,0x515b57);
   for(let j=0;j<3;j++)s.box(x,1.239+.154*j,13.84,3.21,.118,.059,0x966b48)
  }
 },
 yunnanGarden(forms){}
};
