'use strict';
// A local pair-finding game for the lounge monitor. Each card recalls
// a playable NUS landmark without a network fetch, login or score upload.
const FrontierMemory=(()=>{
 const list=[
  ['E4','工程四号楼','engsign','#95d7cb'],['C4','The Frontier','frontier','#ffc64b'],
  ['MD1','翁俊民基金会大楼','md1','#f19978'],['MSL','医药与科学图书馆','msl','#bdd1fd'],
  ['LT37','彩色阶梯讲堂','lt37','#ceb8ef'],['ERC','教育资源中心','erccafe','#d8d685']
 ];
 function paint(g,w,h){
  const u=w/624,v=h/336;
  g.save();g.scale(u,v);g.fillStyle='#193646';g.fillRect(0,0,624,336);
  g.fillStyle='#feefd0';g.font='bold 62px Arial';g.fillText('FIND',36,105);g.fillText('KENT',36,169);g.fillText('RIDGE',36,233);
  g.font='22px Arial';g.fillText('C4    /    PAIRS',39,292);
  for(let j=0;j<6;j++){
   let x=289+j%3*99,y=49+Math.floor(j/3)*123;
   g.fillStyle=list[j][3];g.beginPath();g.roundRect(x,y,88,112,13);g.fill();
   g.fillStyle='#193646';g.font='bold 30px Arial';g.textAlign='center';g.fillText(list[j][0],x+44,y+66,77)
  }
  g.restore()
 }
 function open(){
  if(!openPanel('campusPairs','翻牌找校园　·　PitStop',true))return;
  Journey.clearInput();
  const cards=[0,1,2,3,4,5,0,1,2,3,4,5];
  for(let i=11;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]
  }
  const status=document.createElement('p'),grid=document.createElement('div'),last=document.createElement('p');
  grid.id='campusPairs';grid.style.cssText='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:17px 0';
  last.style.cssText='line-height:1.54;min-height:2.25em';
  panel.append(status,grid,last);
  let first=null,tries=0,count=0,busy=false;
  const score=()=>{status.textContent='找到 '+count+' / 6 对　·　尝试 '+tries+' 次'};
  score();
  last.textContent='翻开两张相同的校园地标，找齐六对后可直接去参观。';
  function reveal(b,i,show){
   b.textContent=show?list[cards[i]][0]:'?';
   b.style.background=show?list[cards[i]][3]:'#29495d';
   b.style.color=show?'#112836':'#f2dfba';
   b.setAttribute('aria-label','第 '+(1+i)+' 张　'+(show?b.textContent:'未翻开'))
  }
  function pick(b,i){
   if(busy||b.disabled||i===first?.i)return;
   reveal(b,i,true);
   if(!first){first={b,i};return}
   const other=first;first=null;tries++;
   if(cards[other.i]===cards[i]){
    other.b.disabled=b.disabled=true;
    last.textContent=list[cards[i]][0]+'　·　'+list[cards[i]][1];
    if(++count===6){
     last.textContent='全都找到了！选一处开始漫步，或留在休息室。';
     for(const [code,title,dest]of list)if(WalkIn.points.nus[dest])button(panel,code+'　'+title,()=>{closePanel();Venues.stand();WalkIn.go(dest)},'row','前往')
    }
   }else{
    busy=true;
    setTimeout(()=>{
     if(!grid.isConnected)return;
     reveal(b,i,false);reveal(other.b,other.i,false);busy=false
    },838)
   }
   score()
  }
  cards.forEach((_,i)=>{
   const b=document.createElement('button');b.type='button';
   b.style.cssText='border:1px solid #ebf3f42b;border-radius:10px;height:clamp(49px,8vh,78px);font:bold clamp(16px,4vw,21px) Arial;cursor:pointer;opacity:1;touch-action:manipulation';
   b.onclick=()=>pick(b,i);grid.append(b);reveal(b,i,false)
  });
  button(panel,'再来一局',()=>{closePanel();open()},'row');
  button(panel,'留在休息室',()=>closePanel(),'row')
 }
 return {paint,open}
})();
