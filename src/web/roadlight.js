'use strict';
let lampAtlas=null;
function lampMap(){
 if(lampAtlas)lampAtlas.dispose();
 const mask=canvas(96),g=mask.createRadialGradient(48,48,0,48,48,48);
 for(let [r,c] of [[0,'#ffffff'],[.32,'#ffffffc2'],[.69,'#ffffff4d'],[1,'#ffffff00']])g.addColorStop(r,c);
 mask.fillStyle=g;mask.fillRect(0,0,96,96);
 const n=1536,c=canvas(n);
 c.fillStyle='#000';c.fillRect(0,0,n,n);c.translate(n/2,n/2);c.scale(n/(2*D.r),n/(2*D.r));
 for(let j=0;j<lamps.length;j+=3)c.drawImage(mask.canvas,lamps[j]-11.5,lamps[j+2]-11.5,23,23);
 lampAtlas=new T.CanvasTexture(c.canvas);lampAtlas.flipY=false
}
function parkedShade(c){
 const mask=canvas(64,64,true),g=mask.createRadialGradient(32,32,0,32,32,32);
 for(let [r,t] of [[0,'#181d25e8'],[.47,'#15191edd'],[.71,'#0e152197'],[1,'#12171700']])g.addColorStop(r,t);
 mask.fillStyle=g;mask.fillRect(0,0,64,64);
 for(let [x,z,a,f] of streetData[D.k].parking){
  if(!f)continue;
  c.save();c.translate(x,z);c.rotate(a);c.drawImage(mask.canvas,-3.24,-1.46,6.48,2.92);c.restore()
 }
}
function lightPatch(shuttle,beam){
 let width=shuttle?3.9:3.26,len=shuttle?11.54:6.67,dx=0;
 const ctx=canvas(128);
 if(beam){
  len=12.8;dx=len*.5+(shuttle?4.28:2);width=8.6;
  const pixels=ctx.createImageData(128,128);
  for(let i=0;i<128;i++)for(let j=0;j<128;j++){
   let t=i/128,z=(j/128-.5)*width;
   let spread=.29+2.35*t;
   let b=Math.abs(z)-(shuttle?.81:.55);
   let alpha=Math.exp(-b*b/(spread*spread))*Math.pow(1-t,1.34)*Math.min(1,2*t+.75);
   let k=(j*128+i)*4;
   pixels.data.set([255,228,159,Math.round(alpha*173)],k)
  }
  ctx.putImageData(pixels,0,0)
 }else{
  let g=ctx.createRadialGradient(64,64,0,64,64,64);
  for(let [r,c] of [[0,'#050913dc'],[.5,'#080e13b8'],[.73,'#05091044'],[1,'#080d1100']])g.addColorStop(r,c);
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 }
 const geo=new T.PlaneGeometry(len,width);
 geo.rotateX(-PI/2);geo.translate(dx,beam?.13:.047,0);
 let mat=new T.MeshBasicMaterial({map:texture(ctx),transparent:true,depthWrite:false,blending:beam?T.AdditiveBlending:T.NormalBlending,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-2});
 return {geo,mat}
}
