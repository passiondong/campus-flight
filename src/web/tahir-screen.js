'use strict';
// Original playable wayfinding slides. No photo, slide or lecture
// from the university is stored in this model.
const TahirScreen=(()=>{
 const slides=[
  ['01','从食堂看塔楼','Science Drive 2','从食堂一侧看 MD1，横向百叶上方是铜色竖片。走过玻璃雨棚，沿大台阶旁的平层通道去乘电梯。','md1'],
  ['02','白色旋梯','A spiral of light','医学与科学图书馆的白色楼梯绕过花池，一圈一层。二楼可以借校园小记，三楼有安静自习区。','mswhite'],
  ['03','天窗下的阶梯','The Cascade','沿图书馆的三楼走到天窗下。一级一级的长凳面朝中庭，边上的木楼梯通向四楼讨论室。','mscascade']
 ];
 function poster(c,i){
  const blue='#18334b',red='#bb502e',milk='#f9f0de';
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const label=(msg,x,y,font,col)=>{c.fillStyle=col;c.textAlign='left';c.font=font;c.fillText(msg,x,y)};
  const [num,title,alt]=slides[i];
  rect(0,0,960,540,milk);rect(493,0,467,540,blue);
  rect(46,54,18,18,red);label('KENT  RIDGE    /    LT37',81,70,'700 19px Arial',blue);
  label(num,47,228,'bold 112px Georgia',red);
  label(title,45,306,'700 48px "Microsoft YaHei UI",sans-serif',blue);
  label(alt,48,363,'italic 33px Georgia',blue);
  rect(48,454,388,2,'#c9bca5');
  label('NUS     ·     CAMPUS   WALK',48,491,'600 16px Arial',blue);
  if(i===0){
   rect(619,74,246,322,'#173044');rect(601,74,19,332,'#ebdbbb');
   for(let j=0;j<18;j++){
    rect(623+13*j,73,6,326,j<8?'#e36935':'#d99a56');
    const y=(j<3||j>14?2:j<7?4:j%3===0?1:3)*56+64;
    rect(621+13*j,y,9,52,'#efede5')
   }
   rect(588,355,291,24,'#fff2d7');
   for(let k=0;k<7;k++)rect(601,402+3*k,305,2,'#c5b9ac');
   rect(849,371,56,38,'#a9ccc9');rect(582,422,342,4,'#fff2d7');
   for(let j=0;j<8;j++)rect(596+j*41,426,8,55,'#dedace')
  }else if(i===1){
   for(let j=0;j<4;j++){
    rect(535,85+123*j,388,11,'#d86a44');rect(540,97+123*j,371,12,'#76382b')
   }
   rect(708,31,42,454,'#ecdcae');rect(731,31,19,454,'#ad9e7a');
   for(let j=0;j<3;j++){
    c.fillStyle='#fff5da';c.beginPath();let y=451-j*121;
    c.moveTo(615,y);c.bezierCurveTo(642,y-95,824,y-41,857,y-129);
    c.lineTo(858,y-95);c.bezierCurveTo(832,y-13,650,y-51,615,y+33);c.fill()
   }
  }else{
   for(let j=0;j<8;j++){
    rect(540+43*j,42,34,62,'#9ec8c8');rect(540+43*j,93,34,2,blue)
   }
   for(let j=0;j<9;j++){
    const v=164+35*j;
    rect(645-j*11,v,151+j*22,32,'#98512f');
    rect(643-j*11,v,155+j*22,15,'#eb6430');
    rect(767+j*11,v+21,11,5,'#eeeec7')
   }
  }
  rect(518,482,387,3,'#eee3cf')
 }
 function install(r){
  const {centre}=TahirHall,{U}=Tahir;
  const c=canvas(960,540),map=texture(c);
  const o=new T.Mesh(new T.PlaneGeometry(9.092,5.114),new T.MeshBasicMaterial({map,toneMapped:false}));
  o.name='LT37 · campus slides';o.position.set(centre,U+4.018,5.728);o.rotation.y=PI;o.visible=false;r.root.add(o);
  r.box(centre,U+6.664,5.776,9.499,.154,.216,0x41332b);
  let i=0;
  function draw(){poster(c,i);map.needsUpdate=true;o.visible=true}
  function view(){
   if(!openPanel('md1Talk','LT37　·　校园导览',true))return;
   draw();Journey.clearInput();
   const thumb=document.createElement('canvas'),text=document.createElement('p');
   thumb.width=960;thumb.height=540;thumb.style.cssText='width:100%;display:block;margin:10px auto 14px;border-radius:5px';
   thumb.getContext('2d').drawImage(c.canvas,0,0);
   text.textContent=slides[i][3];text.style.lineHeight='1.7';panel.append(thumb,text);
   button(panel,'下一页',()=>{i=(i+1)%slides.length;closePanel();view()},'row streetActive',slides[(i+1)%slides.length][1]);
   const next=slides[i][4];
   if(WalkIn.points.nus[next])button(panel,'走进这一页',()=>{closePanel();Venues.stand();WalkIn.go(next)},'row',WalkIn.points.nus[next][0]);
   button(panel,'继续看讲堂',()=>closePanel(),'row','保留投影');
   button(panel,'收起投影',()=>{o.visible=false;closePanel()},'row')
  }
  const action=button($('talkKey').parentElement,'看投影',view,'');
  action.hidden=true;action.id='ltProject37';
  action.style.cssText='position:absolute;right:var(--pad);top:max(112px,27%);height:42px;padding:0 16px;color:#fffaee;background:#182f4af2;border:1px solid #fff8;pointer-events:auto;font-size:14px;border-radius:12px;z-index:3';
  for(let [x,z]of [[5.656,4.205],[5.656,2.318],[-6.114,3.423]])r.action(centre+x,U+.34,z,1.812,'LT37 · 打开投影',view,-.214,.693);
  r.screen={view,mesh:o,update(inside,p){
   const show=!!(inside&&walking&&!mapOpen&&!which&&(Venues.seat?.lectureRoom===37||p.y>9.91&&p.x< -26.728&&p.z> -1.171));
   if(action.hidden===show)action.hidden=!show
  },remove(){action.remove();if(which==='md1Talk')closePanel()}}
 }
 return {install}
})();
