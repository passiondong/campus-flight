'use strict';
// A short, original visual field trip in the Science theatres.
// The large image is created only when someone opens the projector.
const ScienceTalk=(()=>{
 const cards=[
  ['看见弧线','A room in the round','LT27 的座位和吊顶一起向讲台弯曲。坐在中间，再从边座看一遍，留意两侧座椅的朝向。','lt27view'],
  ['拾级而上','Ten rows, one view','LT31 的蓝椅每排抬高一点，过道在两排之间多出半级。可以从后排走到讲台，转身看看整个阶梯。','lt31rear'],
  ['坡道两折','The sheltered route','从 LT27 车站走过 Science 草坪，沿有盖走道上两段折返坡道，穿过 The Frontier 去 MD1。','s16ramp']
 ];
 const blue='#102e43',paper='#f1ede2',sand='#e5b86b',sage='#7ec9b4',coral='#ff885b';
 function diagram(c,j,n){
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const text=(msg,x,y,font,col)=>{c.fillStyle=col;c.textAlign='left';c.font=font;c.fillText(msg,x,y)};
  const path=(pts,w,col)=>{
   c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();
   pts.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.stroke()
  };
  const circle=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=col;c.fill()};
  rect(0,0,960,540,blue);rect(0,0,420,540,paper);
  rect(45,48,16,16,coral);text('SCIENCE   /   LT'+n,76,64,'bold 22px Arial',blue);
  text('0'+(j+1),42,225,'bold 105px Georgia',blue);
  text(cards[j][0],44,302,'700 50px "Microsoft YaHei UI",sans-serif',blue);
  text(cards[j][1],44,355,'italic 30px Georgia',blue);
  rect(46,441,323,2,'#b1b9b7');text('NUS    •    KENT RIDGE',46,483,'bold 18px Arial',blue);
  for(let y=55;y<=492;y+=21)for(let x=465;x<930;x+=21)circle(x,y,1.15,'#355063');
  if(j===0){
   rect(607,69,166,28,paper);rect(628,105,124,5,sand);
   for(let i=0;i<14;i++){
    const a=121+i*18.363,count=13+i*1.498;
    for(let d of [-1,1])for(let k=1;k<count*.5;k++){
     const t=(k-.41)*1.324/count,xx=690+d*a*Math.sin(t),yy=85+a*Math.cos(t);
     c.save();c.translate(xx,yy);c.rotate(-t*d);rect(-5.33,-4.67,10.66,9.34,(i===6?coral:i<6?sand:paper));c.restore()
    }
   }
   path([[690,106],[690,457]],2,sage)
  }else if(j===1){
   rect(479,188,13,153,paper);rect(468,331,66,14,sand);
   for(let i=0;i<10;i++){
    const x=547+i*37.31,y=416-i*18.469;
    rect(x,y,37.37,463-y,'#315975');rect(x,y,36,4,paper);rect(x+6,y-23,23,5,sage);rect(x+26,y-42,5,21,sage);rect(x+14,y-18,4,18,sand);
    if(i%3===0){circle(x+17,y-56,7,coral);path([[x+17,y-46],[x+17,y-27],[x+5,y-27],[x+1,y-7]],5,coral)}
   }
   path([[479,191],[899,189]],3,coral)
  }else {
   for(let v of [414,299,184])rect(489,v,400,9,'#2b4a5d');
   path([[500,407],[869,338],[869,298],[519,242],[519,195],[864,123]],52,sage);
   path([[500,407],[869,338],[869,298],[519,242],[519,195],[864,123]],4,blue);
   for(let [x,y]of [[500,407],[869,321],[519,219],[864,123]]){circle(x,y,22,paper);circle(x,y,14,coral)}
   text('LT27',475,466,'bold 22px Arial',paper);text('C4',845,79,'bold 22px Arial',paper)
  }
 }
 function mount(r,num,rot,w,order,where,stage){
  const name='LT'+num,id='sciField'+num,b=button($('talkKey').parentElement,'看投影',open,'');
  b.hidden=true;b.id='ltProject'+num;
  b.style.cssText='position:absolute;right:var(--pad);top:max(112px,27%);height:42px;padding:0 16px;color:#fff9ed;background:#122e47f2;border:1px solid #fff8;pointer-events:auto;font-size:14px;border-radius:12px;z-index:3';
  let j=0,c=null,o=null;
  function draw(){
   if(!o){
    c=canvas(960,540);
    o=new T.Mesh(new T.PlaneGeometry(w,w*9/16),new T.MeshBasicMaterial({map:texture(c),toneMapped:false}));
    o.name=name+' · Field trip';o.position.set(...r.projectorAt);o.position.x+=.088*Math.sin(rot);o.position.z+=.088*Math.cos(rot);
    o.rotation.y=rot;r.root.add(o)
   }
   diagram(c,order[j],num);o.material.map.needsUpdate=true;o.visible=true
  }
  function open(){
   if(!openPanel(id,name+'　·　教室里的校园漫步',true))return;
   Journey.clearInput();draw();
   const thumb=document.createElement('canvas'),desc=document.createElement('p');
   thumb.width=960;thumb.height=540;thumb.style.cssText='width:100%;display:block;margin:10px auto 14px;border-radius:5px';
   thumb.getContext('2d').drawImage(c.canvas,0,0);
   const [, ,line,target]=cards[order[j]],next=(j+1)%3;
   desc.textContent=line;desc.style.lineHeight='1.7';panel.append(thumb,desc);
   button(panel,'下一页',()=>{j=next;closePanel();open()},'row streetActive',cards[order[next]][0]);
   const link=WalkIn.points.nus[target];
   if(link)button(panel,'走进这一页',()=>{closePanel();Venues.stand();WalkIn.go(target)},'row',link[0]);
   button(panel,'继续看讲堂',()=>closePanel(),'row','保留投影');
   button(panel,'收起投影',()=>{o.visible=false;closePanel()},'row')
  }
  for(const [x,y,z]of stage)r.action(x,y,z,1.762,name+' · 打开投影',open,-.171,.624);
  return {get mesh(){return o},open,frame(p,inside){
   const show=!!(inside&&walking&&!mapOpen&&!which&&(Venues.seat?.lectureRoom===num||where(p)));
   if(b.hidden===show)b.hidden=!show
  },remove(){b.remove();if(which===id)closePanel()}}
 }
 return {mount}
})();
