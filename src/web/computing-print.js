'use strict';
// LT19 Level 4. A small interactive print station modelled after the
// two copiers in the student guide. Nothing reaches a system print queue.
const ComputingPrint=(()=>{
 const pearl=0xede7da,cream=0xd7d2c6,steel=0x928d84,black=0x191d24,navy=0x252e41;
 function build(r,x,y,z){
  const sheets=[],block=(u,h,v,w,l,d,c)=>r.box(x+u,y+h,z+v,w,l,d,c);
  for(const sign of [-1,1]){
   const u=sign*.974;
   r.hit(x+u,y,z,.798,1.183,.846);
   for(let a of [-1,1])for(let b of [-1,1])
    block(u+a*.284,.063,b*.271,.087,.121,.076,black);
   block(u,.334,.024,.716,.496,.673,cream);
   for(let j=0;j<4;j++){
    block(u,.153+.121*j,-.322,.709,.113,.071,pearl);
    block(u,.185+.121*j,-.359,.379,.027,.013,steel);
    block(u,.204+.121*j,-.368,.423,.018,.031,cream)
   }
   block(u,.632,-.008,.764,.148,.734,pearl);
   block(u-.064,.807,.223,.622,.341,.198,black);
   block(u-.071,.779,-.013,.613,.153,.641,navy);
   block(u+.309,.895,-.018,.149,.452,.739,pearl);
   block(u-.319,.906,.017,.096,.202,.67,black);
   block(u,1.108,.026,.753,.211,.674,pearl);
   for(let j=0;j<3;j++)block(u,1.039+.066*j,-.316,.744,.009,.017,cream);
   block(u,1.071,-.38,.699,.066,.182,navy);
   block(u,1.107,-.382,.282,.009,.119,0x88c2ef);
   for(let j=0;j<5;j++)block(u-.329+.033*j,1.11,-.414,.026,.011,.031,j===1?0x80c68d:steel);
   block(u+.043,1.241,.049,.598,.077,.501,cream);
   block(u+.214,1.301,.051,.198,.076,.448,pearl);
   block(u+.034,1.283,.084,.273,.033,.419,black);
   r.part('stone',x+u-.099,y+1.311,z+.045,.401,.043,.358,pearl,0,-.02,-.128);
   block(u-.349,.714,.002,.127,.059,.542,cream);
   r.print.sign('PRINTER  '+(sign===1?'A':'B'),x+u-.08,y+.782,z-.342,.432,.085,PI,'#fbf8ef','#242635');
   const paper=new T.Mesh(new T.BoxGeometry(.31,.012,.285),new T.MeshStandardMaterial({color:0xfffdfa,roughness:.948}));
   paper.position.set(x+u-.062,y+.862,z-.038);
   r.root.add(paper);sheets.push(paper)
  }
  // A monitor and keyboard on a wheeled trolley and a raised card reader.
  r.hit(x,y,z,1.153,1.369,.789);
  const l=.202;
  for(let a of [-1,1]){
   block(l+a*.277,.109,.002,.063,.052,.691,navy);
   for(let b of [-1,1])block(l+a*.277,.055,b*.305,.057,.098,.068,black)
  }
  block(l,.09,0,.652,.069,.075,black);block(l,.747,.081,.078,1.381,.074,navy);
  block(l,.506,-.074,.281,.407,.298,black);
  block(l,.918,-.092,.693,.047,.485,navy);
  block(l,1.382,.052,.551,.355,.067,black);block(l,1.382,.011,.525,.33,.017,0xa7cbd3);
  block(l,.956,-.152,.512,.031,.192,black);
  for(let i=0;i<4;i++)block(l,.975,-.224+i*.044,.453,.007,.024,0x545758);
  block(-.372,.033,0,.247,.066,.383,black);block(-.372,.611,.029,.066,1.196,.072,navy);
  block(-.372,1.22,.01,.226,.721,.156,black);block(-.372,1.22,-.076,.18,.684,.027,pearl);
  block(-.372,1.391,-.107,.124,.079,.048,navy);block(-.372,1.156,-.1,.147,.052,.042,black);
  r.lamp(x-.372,y+1.153,z-.128,.101,.013,.014,0x6da371);
  r.print.sign('LT19   /   PRINT',x+l,y+1.381,z-.003,.523,.329,PI,'#d9edf3','#243852','WALKING   CARDS');
  let start=-1,chosen=0;
  const update=r.update?.bind(r);
  r.update=(dt,p,inside)=>{
   update?.(dt,p,inside);
   if(start<0)return;
   start+=dt;
   const t=clamp(start/1.28,0,1),v=t*t*(3-2*t);
   sheets[chosen].position.z=z-.038-.378*v;
   if(start>1.28)start=-1
  };
  function serve(i){
   if(!openPanel('campusPrint','LT19　·　打印课间路线卡',true))return;
   Journey.clearInput();chosen=i;start=0;
   const card=draw();
   card.style.cssText='display:block;width:100%;height:auto;margin:9px 0 12px;border-radius:8px';
   panel.append(card);
   button(panel,'步行去 Cool Spot',()=>EngineeringWalk.start('cool'),'row','跟着地面箭头走');
   button(panel,'保存路线卡',()=>{
    const a=document.createElement('a');a.href=card.toDataURL('image/png');a.download='LT19-Cool-Spot.png';a.click()
   },'row','PNG 图片');
   button(panel,'留在打印角',()=>closePanel(),'row','返回游戏')
  }
  r.action(x,y,z-.543,1.948,'打印 · 课间路线卡',()=>serve(Venues.local(r.site,camera.position).x>x?1:0),-.428,.36)
 }
 function draw(){
  const g=canvas(976,583);
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const ink='#163452',gold='#f6af53',green='#00695f',bg='#fbf9ee';
  const title=(txt,x,y,size,c=ink)=>{g.font='bold '+size+'px Arial, sans-serif';g.fillStyle=c;g.fillText(txt,x,y)};
  rect(0,0,976,583,bg);rect(0,0,976,74,ink);rect(0,73,976,7,gold);
  title('KENT  RIDGE     /     BETWEEN CLASSES',38,49,28,bg);
  title('LT19     →     COM2',683,49,26,gold);
  title('课间散步',44,162,47);title('从打印角到 Cool Spot',46,218,33);
  title('全程有盖  ·  无需换层',46,275,29,green);
  const path=[[880,378],[669,378],[669,449],[491,449],[491,143]];
  g.strokeStyle=green;g.lineJoin='round';g.lineCap='round';g.lineWidth=16;g.beginPath();
  for(let [u,v]of path)g.lineTo(u,v);
  g.stroke();
  for(let [u,v,a]of [[772,378,PI],[598,449,PI],[491,306,-PI/2]]){
   g.save();g.translate(u,v);g.rotate(a);g.beginPath();g.moveTo(-8,-9);g.lineTo(4,0);g.lineTo(-8,9);g.strokeStyle=bg;g.lineWidth=5;g.stroke();g.restore()
  }
  for(let [x,z,k]of [[880,378,1],[491,449,2],[491,143,3]]){
   g.beginPath();g.fillStyle=ink;g.arc(x,z,29,0,tau);g.fill();
   title(String(k),x-10,z+11,33,gold)
  }
  title('LT19',824,318,36);title('打印角',833,453,28);
  title('LT17',303,433,38);title('转向长廊',302,473,26);
  title('Cool Spot',553,157,40);title('LT16 旁的小卖部',555,206,26);
  rect(0,514,976,69,ink);title('BIZ2  L4    /    COM2  L1',39,560,28,bg);
  title('游戏内步行简图',712,558,26,gold);
  return g.canvas
 }
 return {build}
})();
