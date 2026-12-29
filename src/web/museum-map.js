'use strict';
// North stays up on the HUD. The larger field book has a level selector,
// a lettered entry and numbered stops shared with the discovery stamps.
const MuseumMap=(()=>{
 const sites=[
  ['lkdino',6.715,-.964,'恐龙'],['lkcast',-10.966,.421,'菊石'],['lkbloom',-11.31,-7.505,'大王花'],
  ['lkwhale',25.75,-7.125,'抹香鲸'],['lkreef',24.159,6.037,'珊瑚礁'],['lkturtle',-11.676,-3.777,'棱皮龟'],
  ['lkdrawer',-15.78,4.685,'抽屉']
 ];
 function plan(c,w,h,r,deck=null){
  const p=Venues.local(r.site,camera.position),up=p.y>4.359;
  const mini=deck==null,top=mini?up:!!deck,wide=!mini||w>172;
  const a=mini?r.site.angle:0,C=Math.cos(a),S=Math.sin(a),mid=top?7.45:-1.359;
  const scale=Math.min((w-12)/(top?55:72),(h-(mini?21:28))/(mini?(top?44:46):34));
  const center=[w*.5,h*(mini?.501:.531)],hot=[];
  const px=(x,z)=>[center[0]+scale*((x-mid)*C-z*S),center[1]+scale*((x-mid)*S+z*C)];
  function text(x,z,title,size,ink='#fff7e3',limit=180){
   c.font='600 '+size+'px "Microsoft YaHei",sans-serif';c.fillStyle=ink;
   c.fillText(title,x,z,limit)
  }
  function mark(x,z,rad,color,line=null){
   c.beginPath();c.arc(x,z,rad,0,tau);c.fillStyle=color;c.fill();
   if(line){c.strokeStyle=line;c.lineWidth=1.28;c.stroke()}
  }
  c.save();c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=top?'#322c29':'#132c30';c.fillRect(0,0,w,h);
  c.save();c.translate(...center);c.rotate(a);c.scale(scale,scale);c.translate(-mid,0);
  const stone=top?'#b29269':'#719799',floor=top?'#7a6044':'#336064',dark=top?'#281e18':'#122d32';
  function rect(x,z,X,Z,paint,border=null){
   c.fillStyle=paint;c.fillRect(x,z,X-x,Z-z);
   if(border){c.strokeStyle=border;c.lineWidth=1.15/scale;c.strokeRect(x,z,X-x,Z-z)}
  }
  if(!top){
   rect(-35.873,-5.7,-19.57,13.243,floor,stone);
   rect(-19.86,3.883,-16.878,9.754,floor,stone);
   rect(-31.046,-1.785,-23.462,-.557,'#c8a270');
   rect(-29.096,12.849,-24.244,13.852,'#ffe8a5')
  }
  rect(-17.147,-14,32.53,14,floor,stone);
  if(top){
   rect(-6.235,-8.507,19.453,6.743,dark,'#e2bd89');
   rect(-16.91,.751,-15.541,7.613,'#b57b4a');
   rect(-13.383,-5.57,-9.805,-1.958,'#dab270');
   rect(24.15,-3.672,25.926,6.113,dark)
  }else{
   rect(-1.833,-4.922,15.418,3.152,'#c9b487','#f6d699');
   rect(-12.734,-.355,-9.348,1.112,'#c99964');
   rect(-12.956,-9.058,-9.697,-5.787,'#d37255');
   rect(20.055,-8.832,31.538,-5.47,'#98cbd0');
   rect(21.548,4.729,26.883,7.226,'#6ac6ca')
  }
  for(let z of [-13.528,12.798])rect(-15.7,z,18.969,z+.733,stone);
  rect(28.131,.392,31.26,11.329,dark);
  for(let j=0;j<9;j++)rect(28.434,.948+1.181*j,30.979,1.381+1.181*j,stone);
  mark(-1.704,8.378,3.244,dark);
  c.beginPath();c.strokeStyle='#ffd795';c.lineWidth=.88;c.arc(-1.704,8.378,2.119,PI,2.55*PI);c.stroke();
  const course=Journey.objective?.course;
  if(course&&MuseumWalk.guide[course.stage]){
   c.beginPath();c.strokeStyle='#53ffe6';c.lineWidth=2.1/scale;
   let draw=false;
   for(let u of course.path){
    const t=Venues.local(r.site,u);
    if(t.z>14.124||top&&t.y<1.877||!top&&t.y>2.866){draw=false;continue}
    if(!draw)c.moveTo(t.x,t.z);else c.lineTo(t.x,t.z);draw=true
   }
   c.stroke()
  }
  c.restore();
  const click=(key,x,z,color,label)=>{
   const [U,V]=px(x,z);
   hot.push({key,x:U,z:V});
   mark(U,V,mini?(wide?6.3:4.9):8.183,color,'#1b302e');
   text(U,V+.616,label,mini?(wide?9:7.9):10.72,'#1b2c29')
  };
  sites.forEach(([key,x,z,label],i)=>{
   if((i>=5)!==top)return;
   click(key,x,z,MuseumNotes.seen(key)?'#81edc6':'#ffe1a2',''+(i+1));
   if(!mini)text(...px(x+(i===1?-2.375:0),z+(i===1?3.15:3.527)),label,10.1)
  });
  if(top){
   click('lkheritage',12.591,8.313,'#afd2ff','光');
   if(wide)text(...px(6.499,-.825),'恐龙展厅',mini?9:12,'#e1c695')
  }else{
   click('lkdesk',-27.12,.771,'#fff4da','i');
   if(!mini)text(...px(-27,7.573),'访客中心',10.6)
  }
  if(!mini){
   text(...px(30.041,13.467),'长梯',10.36);text(...px(3.47,10.02),'旋梯',10.36)
  }
  if(top===up){
   c.save();c.translate(...px(p.x,p.z));c.rotate(yaw-r.site.angle+a);c.scale(mini?.839:1,mini?.839:1);
   c.beginPath();c.moveTo(0,-11.06);c.lineTo(7.294,7.941);c.lineTo(0,4.593);c.lineTo(-7.294,7.941);c.closePath();
   c.strokeStyle='#122123';c.lineWidth=3.388;c.stroke();c.fillStyle='#59f4d4';c.fill();
   c.lineWidth=.692;c.strokeStyle='#ebffff';c.stroke();c.restore()
  }
  if(mini)text(w*.5,wide?14:11,top?'1M  自然史展廊':p.x< -17?'1F  访客中心':'1F  生物多样性',wide?11.4:9.982);
  c.restore();return hot
 }
 function sheet(el){
  const r=HistoryGallery.live();if(!r)return;
  const bar=document.createElement('div');bar.className='lkFloors';el.append(bar);
  const c=canvas(636,336),map=c.canvas;
  map.className='lkPlan';map.setAttribute('aria-label','李光前馆楼层示意图，点编号直达展品');el.append(map);
  let hot=[];
  const render=k=>{
   for(let j=0;j<2;j++)bar.children[j].setAttribute('aria-pressed',String(j===k));
   c.setTransform(2,0,0,2,0,0);hot=plan(c,318,168,r,k)
  };
  ['1F  生物多样性','1M  自然史'].forEach((title,j)=>button(bar,title,()=>render(j),'lkFloor'));
  render(Venues.local(r.site,camera.position).y>4.359?1:0);
  map.onclick=e=>{
   const b=map.getBoundingClientRect(),x=318*(e.clientX-b.left)/b.width,y=168*(e.clientY-b.top)/b.height;
   let d=16.6,best=null;
   for(let v of hot){const h=Math.hypot(v.x-x,v.z-y);if(h<d){best=v;d=h}}
   if(best)WalkIn.go(best.key)
  }
 }
 return {plan,sheet}
})();
