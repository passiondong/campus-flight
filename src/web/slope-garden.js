'use strict';
// Individual understory and fern sprays painted at startup. A single cutout
// atlas covers the inclined beds and hanging gardens of Kent Ridge. No photo
// textures, extra network requests or dependence on the gameplay random seed.
const SlopeGarden=(()=>{
 let batch,rng;
 function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296}
 function align(D){
  if(D.k!=='nus')return;
  // EA now has its own double layer canopy, including the stair.
  const ea=D.roads[6071];if(ea?.[0]==='walk'&&ea[3]===2&&ea[2][0][0]===-525.5)ea[3]=0;
  for(const r of D.roads){
   if(r[0]!=='walk'||r[3]!==2)continue;
   // The last walks by the arch are exposed in the post-refit views.
   if(r[2].some(([x,z])=>{
    const u=.906*(x+76)-.4232*(z+51.2),v=.4232*(x+76)+.906*(z+51.2);
    return u> -21&&u<21&&v< -33&&v> -51
   }))r[3]=0
  }
 }
 function start(){batch=new Batch();rng=718322}
 function atlas(){
  const g=canvas(1024,1024);
  function petal(x,y,r,len,w,col,vein){
   g.save();g.translate(x,y);g.rotate(r);
   g.fillStyle=col;g.beginPath();g.moveTo(0,0);
   g.bezierCurveTo(-w,-len*.29,-w*.55,-len*.76,0,-len);
   g.bezierCurveTo(w*.6,-len*.77,w,-len*.43,0,0);g.fill();
   g.fillStyle=vein;g.beginPath();g.moveTo(0,0);
   g.bezierCurveTo(-w,-len*.29,-w*.55,-len*.76,0,-len);
   g.lineTo(0,0);g.fill();g.restore()
  }
  const shade=(h,s,v)=>'hsl('+h+' '+s+'% '+v+'%)';
  for(let j=0;j<4;j++){
   g.save();g.translate((j&1)*512,(j>>1)*512);
   g.beginPath();g.rect(2,2,508,508);g.clip();
   if(j===3){
    // Trailing fern, translucent spaces between pinnate leaflets.
    for(let n=0;n<21;n++){
     let x=256+(rand()-.5)*205,y=53+rand()*66,d=2*rand()-1,len=219+rand()*223;
     const pt=t=>[x+d*149*t,y+len*t*t-80*Math.sin(t*2.65)];
     g.lineWidth=3;g.strokeStyle='#51622a';g.beginPath();g.moveTo(x,y);
     const count=13+Math.floor(rand()*10);
     for(let i=0;i<=count;i++)g.lineTo(...pt(i/count));g.stroke();
     for(let i=0;i<=count;i++){
      const t=i/count,[u,v]=pt(t),h=67+rand()*39,s=35+rand()*41,l=20+n*.87+rand()*21;
      for(let k of [-1,1])petal(u,v,PI+k*(1.58-t*.73)+d*.17,11+43*(1-t)+rand()*12,5+8*(1-t),shade(h,s,l),shade(h,s,l+6))
     }
    }
   }else{
    const hue=j===1?77:j===2?103:94;
    for(let n=0;n<76;n++){
     const x=246+(rand()-.5)*225,y=454+rand()*55,dx=(rand()-.5)*255,dy=(323+rand()*90)*(1-.3*Math.abs(dx/127))*(.64+rand()*.37);
     const pt=t=>[x+dx*t,y-dy*t+Math.sin(t*PI)*-50];
     g.lineWidth=2.8;g.strokeStyle='#515f2b';g.beginPath();g.moveTo(x,y);
     for(let i=1;i<=8;i++)g.lineTo(...pt(i/8));g.stroke();
     for(let i=0;i<=8;i++){
      const [u,v]=pt(i/8),h=hue+rand()*23-11,s=32+rand()*40,l=7+n*.16+rand()*15+(480-v)*.049;
      petal(u,v,(i%2?1:-1)*(.58+rand()*.92)+dx*.003,41+rand()*48,12+rand()*16,shade(h,s,l),shade(h,s,l+5))
     }
     if(j===2&&n>48&&rand()>.18){
      const [u,v]=pt(1);
      for(let i=0;i<12;i++){
       const r=rand()*29,x=u+Math.sin(i*2.41)*r,y=v+Math.cos(i*2.41)*r;
       const hue=rand()*18+353,l=36+rand()*27;
       for(let k=0;k<4;k++)petal(x,y,k*PI*.5+rand()*.45,4+rand()*7,4,shade(hue,77,l+6),shade(hue,79,l));
       g.fillStyle='#ffb14c';g.fillRect(x-.83,y-.9,1.66,1.8)
      }
     }
    }
   }
   g.restore()
  }
  const t=texture(g);t.name='Kent Ridge · shrubs, ixora, trailing ferns';t.anisotropy=2;return t
 }
 function tuft(s,x,y,z,w,h,id=0,spread=1){
  const a0=rand()*PI*.64;
  for(let k=0;k<3;k++){
   const a=a0+k*PI/3,dx=Math.cos(a)*w*.5,dz=Math.sin(a)*w*.5*spread,top=y+h*(.955+rand()*.09);
   const u0=(id&1)*.5+.003,u1=u0+.494,v1=.997-(id>>1)*.5,v0=v1-.494;
   const f=s.v(x-dx,y,z-dz),g=s.v(x+dx,y,z+dz),b=s.v(x+dx,top,z+dz),c=s.v(x-dx,top,z-dz);
   const t=.9+rand()*.28,col=new T.Color(t*.98,t,t*.96);
   batch.tri(f,g,b,col,[u0,v0,u1,v0,u1,v1],s.i);
   batch.tri(f,b,c,col,[u0,v0,u1,v1,u0,v1],s.i)
  }
 }
 function bed(s,x,z,u,v,width,h,id=0,y=null){
  const a=Math.atan2(v-z,u-x),l=Math.hypot(u-x,v-z),n=Math.ceil(l/(h*.55)),m=Math.ceil(width/(h*.69));
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){
   const t=(j+rand()*.55)/n,r=((i+rand()*.86)/m-.5)*width;
   const X=lerp(x,u,t)-Math.sin(a)*r,Z=lerp(z,v,t)+Math.cos(a)*r;
   const Y=y??height(...s.pt(X,Z))-s.base;
   tuft(s,X,Y-.095,Z,h*(1.28+rand()*.42),h*(.86+rand()*.31),rand()>.85?0:id)
  }
 }
 function finish(){
  if(batch?.p.length){
   const m=new T.MeshLambertMaterial({map:atlas(),side:T.DoubleSide,vertexColors:true,alphaTest:.47});
   if(D.k==='nus')NaturalHistory.warm(m);
   const o=batch.build(m,false,false);o.name='Understory · mixed planting';
   const n=o.geometry.attributes.normal;
   for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*.43,.902,n.getZ(i)*.43);
   n.needsUpdate=true
  }
  batch=null
 }
 // A local opening in the existing tree mask, with an unchanged
 // perimeter of shade trees. Keep the alignment in the building frame.
 function clear(x,z){
  if(D.k!=='nus')return false;
  if(NaturalHistory.clear(x,z))return true;
  const u=.906*(x+76)-.4232*(z+51.2),v=.4232*(x+76)+.906*(z+51.2);
  if(u>-20&&u<33&&v< -19&&v> -69)return true;
  return false
 }
 return {align,start,finish,clear,bed,tuft}
})();
