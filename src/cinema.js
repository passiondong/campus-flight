()=>{
 // Offscreen capture only. Gate the normal frame loop and advance virtual time evenly.
 window.ready=false;
 const out=document.createElement('canvas'),ctx=out.getContext('2d',{alpha:false});
 const w=out.width=innerWidth,h=out.height=innerHeight;
 const font='"Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", sans-serif';
 const border='#caefe6',white='#fafffc',mint='#bafada';
 let curve=null;
 function label(text,size,x,y,ink,weight=500){
  ctx.fillStyle=ink;ctx.font=weight+' '+size+'px '+font;ctx.fillText(text,x,y)
 }
 window.exposeFrame=({t,seconds,index,place,kind,i,light,win,progress,frame,rate,first,last})=>{
  if(first){
   winter=win;lights=light;weather();stopTour();
   curve=kind==='s'?u=>cameraAtStop(school.poi[i-1],u):flightCurve(flybys[D.k][i-1]);
   camera.fov=kind==='s'?54:61;camera.updateProjectionMatrix()
  }
  const v=curve(t);
  goto(v,0);
  const now=seconds*1000+4000;
  phase.value=now*.001;step(0);visibility(first);trackSun(first);
  if(activity)drive(1/rate);stroll(1/rate);
  reflectWater(now,true);drawScene();
  ctx.drawImage(renderer.domElement,0,0);
  ctx.save();ctx.scale(w/1920,h/1080);
  let g=ctx.createLinearGradient(0,1080,0,790);
  g.addColorStop(0,'rgba(6,22,32,.75)');g.addColorStop(.46,'rgba(6,22,32,.39)');g.addColorStop(1,'rgba(6,22,32,0)');
  ctx.fillStyle=g;ctx.fillRect(0,790,1920,290);
  ctx.fillStyle=mint;ctx.fillRect(73,900,5,99);
  ctx.shadowColor='rgba(0,8,12,.54)';ctx.shadowBlur=12;
  label('0'+(1+Math.floor(index/4))+'    /    '+school.en+'    '+school.title+' · '+school.sub,24,105,925,border);
  label(place,47,102,993,white,650);
  ctx.textAlign='right';
  const season=win?(tropic?'冬季  /  热带雨季':'冬季  /  飘雪'):light==='night'?'夏季  /  夜航':light==='gold'?'夏季  /  日落':'夏季  /  晴昼';
  label(season,23,1846,939,mint,500);
  label('云游校园    /    CAMPUS FLIGHT',25,1846,988,white,650);
  ctx.shadowBlur=0;
  for(let j=0;j<16;j++){
   const x=73+j*111.4;
   ctx.fillStyle='rgba(243,250,246,.34)';ctx.fillRect(x,1033,105,3);
   ctx.fillStyle=mint;ctx.fillRect(x,1033,105*Math.max(0,Math.min(1,index-j+progress)),3)
  }
  let fade=Math.min(1,progress*(index%4===0?15:36),(1-progress)*(index%4===3?15:36));
  if(fade<1){ctx.globalAlpha=1-fade;ctx.fillStyle='#061d24';ctx.fillRect(0,0,1920,1080)}
  ctx.restore();
  return out.toDataURL('image/jpeg',.96).split(',')[1]
 };
}
