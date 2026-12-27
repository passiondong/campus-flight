'use strict';
// Leong Siew Meng Seminar Room, BIZ1 2-4. Three curving banks with
// numbered places, two red folding seats, low lectern and ceiling projector.
// The numbering follows the cues in the tour. Dimensions are estimated.
const BizSeminar=(()=>{
 const {M,H}=BusinessSchool;
 const ivory=0xf5f1ea,metal=0x4a4d51,carpet=0x393942,
  ebony=0x24262d,white=0xe8ebe5,oak=0xcdad8b,pine=0xdcb990,taupe=0xbeb3a6,
  silver=0xb2b2af,red=0xb23448,zinc=0x58585c;
 const X=-25.157,Z=4.971,Y=M+.008;
 function stage(r){
  // Front wall, wall-sized whiteboard and sliding projector screen.
  const x=X,z=Z,y=M;
  r.wall(-27.182,z,12.955,.177,y,4.088,0xcfcabc);
  r.wall(-18.343,z,.731,.201,y,4.114,0xcecbc0);
  r.slider(-19.695,z,1.949,2.559,1);
  r.wall(-19.704,z,2.034,.194,y+2.572,1.421,taupe);
  r.box(-19.717,y+2.721,z+.13,.534,.221,.073,0x0d7657);
  r.print.sign('EXIT',-19.717,y+2.721,z+.177,.493,.204,0,'#11776c','#e6ffdd');
  r.buttonSign('BIZ1   /   2-4','LEONG SIEW MENG SEMINAR ROOM',-19.687,y+2.823,z-.129,2.644,.586,PI);
  r.buttonSign('2-4','SEMINAR ROOM',-21.194,y+1.438,z-.134,.727,.441,PI);
  r.wood(x-1.079,y+1.592,z+.122,9.164,1.507,.095,oak);
  r.box(x-1.078,y+1.597,z+.18,9.058,1.404,.035,white);
  r.part('glass',x-1.069,y+1.589,z+.211,8.929,1.378,.014,0xc1dee6);
  r.wood(x-1.075,y+.894,z+.209,9.109,.048,.191,oak);
  for(let i=0;i<3;i++)r.box(-22.027-.221*i,y+.927,z+.247,.123,.027,.029,[red,ink(),zinc][i]);
  function ink(){return 0x244482}
  const cx=x-2.456;
  r.box(cx,y+2.286,z+.314,3.954,2.289,.088,0x3d3838);
  r.box(cx,y+3.438,z+.315,4.176,.124,.197,white);
  r.box(cx,y+1.106,z+.328,4.083,.099,.128,zinc);
  r.graphic('biz-lesson',543,301,(g,w,h)=>{
   g.fillStyle='#e6eaea';g.fillRect(-3,-3,w+6,h+6);
   g.fillStyle='#15385c';g.textAlign='left';g.font='bold 13px Arial';g.fillText('N U S     /     B U S I N E S S',23,29);
   g.fillRect(23,42,w-47,2);g.font='bold 31px Georgia';g.fillText('The campus as a service',23,96);
   g.fillStyle='#bd6031';g.font='bold 15px Arial';g.fillText('A  /  CUSTOMER JOURNEY',25,141);
   for(let i=0;i<4;i++){
    const x=71+125*i;
    g.fillStyle=i===2?'#ed9336':'#426485';g.beginPath();g.arc(x,202,31,0,tau);g.fill();
    g.font='bold 21px Arial';g.textAlign='center';g.fillStyle='#fff6e1';g.fillText('0'+(i+1),x,209);
    g.fillStyle='#29435a';g.font='bold 16px Segoe UI';g.fillText(['Discover','Choose','Experience','Return'][i],x,264);
    if(i<3)g.fillRect(x+39,202,46,1)
   }
  },cx,y+2.285,z+.367,3.827,2.174);
  r.wall(x+2.382,z+1.032,2.24,.663,y,.983,0xc3ab93,'wood');
  r.wood(x+2.359,y+1.027,z+1.038,2.326,.062,.775,pine);
  r.box(x+2.368,y+1.069,z+1.06,.91,.018,.387,0x313136);
  r.box(x+2.36,y+1.219,z+1.127,.063,.397,.043,metal);
  r.part('stone',x+2.331,y+1.374,z+1.141,.55,.341,.054,ebony,0,.204);
  r.box(x+2.367,y+1.089,z+.872,.352,.024,.127,metal);
  r.box(x+3.118,y+1.084,z+.868,.134,.083,.25,zinc);
  r.box(x+3.141,y+1.208,z+.748,.063,.24,.043,metal);
  r.beam([x+3.104,y+1.33,z+.758],[x+3.305,y+1.51,z+.911],.026,ebony,'rod');
  r.wood(x+.446,y+.756,z+1.199,1.702,.057,.711,pine);
  r.box(x-.268,y+.377,z+1.184,.044,.74,.56,silver);
  r.hit(x+.462,y,z+1.179,1.724,.787,.728);
  r.action(x+2.44,y,z+1.575,1.546,'研讨课 · 打开案例',()=>lesson(0,r),.073,.377);
  r.shade(x+2.136,y,z+1.161,3.086,.562,.861,.481);
  // Projector, dimmed exhausts and long rows of work lights.
  roomKit(r);
  for(let [x,y0]of [[-31.343,11.921],[-28.332,14.023],[-25.302,15.251],[-22.307,15.57],[-19.66,16.091]]){
   for(let z0=6.551;z0<y0;z0+=2.111){
    r.box(x,M+3.529,z0,1.813,.086,.424,0x9e9a93);
    r.lamp(x,M+3.48,z0,1.738,.02,.337,0xfff9e9);
    for(let d of [-1,1]){
     r.lamp(x,M+3.473,z0+.082*d,1.76,.034,.041,0xf7f6ef);
     r.box(x+.796*d,M+3.798,z0,.022,.476,.027,metal)
    }
   }
  }
 }
 function roomKit(r){
  const x=X,y=M,z=Z;
  // Second screen rolled up as in the empty-room photo. It is lowered
  // to show the changing plans during the classroom exercise.
  const cx=x+1.817;
  r.box(cx,y+3.439,z+.306,4.207,.124,.197,white);
  r.box(cx,y+3.347,z+.321,3.978,.054,.089,zinc);
  r.box(x-.343,y+3.654,z+.332,8.784,.076,.132,metal);
  r.box(x-.343,y+3.651,9.101,.092,.082,7.113,metal);
  for(let u of [x-2.456,cx]){
   r.box(u,y+3.301,10.426,.068,.696,.071,zinc);
   r.box(u,y+2.962,10.44,.598,.179,.476,0xe1ddd2);
   r.box(u-.153,y+2.968,10.179,.162,.134,.081,ebony);
   r.lamp(u-.153,y+2.973,10.129,.085,.082,.025,0xd6f6ff);
   for(let i=0;i<5;i++)r.box(u+.101,y+2.906+i*.025,10.192,.193,.008,.021,silver)
  }
  for(let u of [-32.067,-19.579]){
   r.part('stone',u,y+3.017,z+.226,.201,.268,.195,white,-.185);
   r.part('fabric',u,y+3.017,z+.334,.162,.239,.023,silver,-.185)
  }
  const u=-32.074;
  r.wood(u,y+1.155,z+.117,1.19,2.322,.108,oak);
  for(let k of [-1,1])r.box(u+k*.617,y+1.191,z+.141,.053,2.413,.095,metal);
  r.box(u,y+2.338,z+.14,1.237,.067,.122,metal);
  r.box(u-.423,y+1.208,z+.216,.038,.337,.054,silver);
  r.box(u+.402,y+1.174,z+.223,.171,.442,.044,0x647079);
  SeminarKit.exit(r,u,y+2.628,z+.158);
  // Radio clock and the PTZ camera at the rear.
  r.part('disc',-18.243,y+2.831,8.007,.278,.114,.278,metal,0,0,PI/2);
  r.part('disc',-18.308,y+2.831,8.007,.256,.029,.256,white,0,0,PI/2);
  for(let j=0;j<12;j++){
   const a=j*PI/6;r.box(-18.334,y+2.831+.215*Math.sin(a),8.007+.215*Math.cos(a),.016,.024,.024,ebony)
  }
  for(let [a,v]of [[.576,.183],[2.663,.129]])r.beam([-18.351,y+2.831,8.007],[-18.351,y+2.831+v*Math.sin(a),8.007+v*Math.cos(a)],.017,ebony);
  r.box(x-.522,y+3.446,12.217,.041,.381,.047,metal);
  r.box(x-.521,y+3.231,12.217,.241,.09,.226,ebony);
  r.part('soft',x-.52,y+3.129,12.217,.099,.105,.108,ebony);
  r.box(x-.52,y+3.12,12.112,.083,.084,.035,zinc);
  const g=canvas(672,393),map=texture(g);
  const paper=new T.Mesh(new T.PlaneGeometry(3.979,2.302),new T.MeshBasicMaterial({map,toneMapped:false}));
  paper.name='BIZ1 2-4 · workshop notes';paper.visible=false;
  paper.position.set(cx,y+2.191,z+.36);r.root.add(paper);
  r.exercise=step=>{
   paper.visible=true;
   g.fillStyle='#23262b';g.fillRect(0,0,672,393);
   g.fillStyle='#f2eee5';g.fillRect(9,10,654,371);
   g.fillStyle='#223e54';g.font='bold 21px Arial';g.textAlign='left';g.fillText('WORKSHOP    /    THE SPREAD',42,54);
   g.fillStyle='#b3562a';g.font='bold 42px Georgia';
   g.fillText(['Where do people wait?','From queue to counter','Put the menu first','Check the sight line','Try a second line'][step],42,118);
   g.fillStyle='#dfd3bf';g.fillRect(42,163,584,169);
   g.fillStyle='#b47b45';g.fillRect(503,163,84,169);
   g.fillStyle='#182c3c';g.fillRect(step===2?123:463,167,32,94);
   const n=step===4?2:1;
   for(let j=0;j<n;j++)for(let i=0;i<6;i++){
    g.fillStyle=(i<1||i===5)?'#be5e28':'#365e70';g.beginPath();
    g.arc(110+54*i,245-(n-1)*40+j*80,17,0,tau);g.fill()
   }
   g.fillStyle='#203f53';g.font='19px Arial';g.fillText('Queue',82,360);
   g.fillText('Menu',step===2?173:449,360);g.fillText('Service',527,360);map.needsUpdate=true
  }
 }
 function lesson(step,r){
  if(!walking)return;
  closePanel();
  if(!openPanel('bizSeminar','研讨室 2-4　·　服务设计',true))return;
  r?.exercise(step);
  const row=document.createElement('p');
  row.textContent=[
   '中午，第一次来校园的人总在咖啡馆门口犹豫。你怎么弄清原因？',
   '和几位同学聊过后，你发现他们在门外看不清菜单。准备试哪种改动？',
   '小组把菜单移到队尾，同学能在排队时选餐了。下次课可以比较点餐用时与队伍长度，看看改变是否有效。',
   '柜台的菜单更容易读了，但在门外等候的同学依旧看不到。小组决定沿着顾客走过的路线再看一遍。',
   '把队伍分成两列后，等候的人依旧在门边停下。观察他们在找什么，通常能给出新的线索。'
  ][step];panel.append(row);
  const opt=(t,n)=>button(panel,t,()=>lesson(n,r),'row');
  if(!step){opt('跟着走一遍，问问大家在找什么',1);opt('先增设一条队伍',4)}
  else if(step===1){opt('在队尾加一本菜单',2);opt('放大柜台上的菜单',3)}
  else opt('从头讨论',0);
  button(panel,'结束讨论',()=>closePanel(),'row')
 }
 function benches(r){
  const dark=0x272a35;
  function place(x,z,a,h,i,left){
   const t=Math.sin(a),c=Math.cos(a);
   const pt=(u,y,v)=>[x+c*u-t*v,h+y,z+t*u+c*v];
   const edge=left?(i>=21?.451:.516):.451,span=edge*2;
   const block=(u,y,v,w,d,b,m,k='stone')=>r.part(k,...pt(u,y,v),w,d,b,m,-a);
   block(0,.739,0,span+.06,.069,.653,pine,'wood');
   block(0,.407,-.312,span+.069,.713,.062,oak,'wood');
   block(0,.099,-.301,span+.081,.105,.052,taupe);
   block(-edge+.039,.337,.018,.056,.666,.536,oak,'wood');
   r.hit(...pt(0,0,0),span+.016,.776,.626,false,a);
   r.shade(x,h,z,span-.048,.501,.41,.276);
   const [u,y,v]=pt(0,0,.737),id='biz-seat'+i;
   r.deck=h;r.chair(u,v,a,0x232326);
   r.part('fabric',...pt(0,.723,.931),.466,.282,.04,0x353338,-a,.147);
   r.hit(u,y,v,.47,.814,.481,false,a);
   r.box(...pt(0,.666,.332),.214,.113,.026,white,-a);
   r.graphic(id,42,26,(g,w,h)=>{
    g.fillStyle='#e7e4df';g.fillRect(-2,-2,w+4,h+4);
    g.fillStyle='#151518';g.textAlign='center';g.font='bold 21px Arial';g.fillText(String(i),w*.5,20)
   },...pt(0,.67,.352),.196,.101,-a);
   if(i%4===0){
    r.part('disc',...pt(.292,.78,.062),.075,.009,.074,0xecc14c);
    block(.292,.789,.062,.093,.011,.013,0x683424)
   }
   if(i===4||i===11||i===29){
    r.npcAt('bizclass'+i,u,y,v,a,i===4?'walker':'hiker',({4:'Justin',11:'Mona',29:'Mandy'})[i],'研讨课学生','reading');
    Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.784,bookZ:.563})
   }else r.action(...pt(0,.018,1.12),1.433,'研讨室 · 入座 '+i,()=>{
    Venues.sit(r.v(u,y+1.247,v),a+r.site.angle);
    const dx=X-2.456-u,dz=v-Z-.367,dSign=u< -27.6?-1:1;
    const l=Math.atan2(dx-1.982,dz),q=Math.atan2(dx+1.982,dz),a0=(l+q)/2;
    Venues.seat.lecture={a:r.site.angle+a0,wide:Math.tan(.538*(q-l)),side:i>=21||i===10||i===18,dSign,h:Math.atan2(Y+2.265-y-1.247,Math.hypot(dx,dz))-.009};
    Object.assign(Venues.seat,{deskTop:.778,bookZ:.55});Avatar.lectureView()
   },.173,.318)
  }
  // Gently bowed tier fronts. A clear cut through all rows forms the
  // stair aisle. Individual chair backs and tabletops share each angle.
  const rows=[[8.815,7,2],[10.84,9,2],[12.944,10,3]];
  let n=1;
  for(let [j,[z,left,right]]of rows.entries()){
   let h=Y+.168*j;
   const curve=x=>z-.031*(x+26.925)**2-(j===2&&x< -27?.079*(x+27)**2*.34:0);
   for(let i=0;i<left;i++){
    const x=-22.718-(j===2?.912:1.04)*(left-i-1);
    place(x,curve(x),Math.atan(-.062*(x+26.925)),h,n++,true)
   }
   for(let i=0;i<right;i++){
    const x=-20.573+.909*i;
    place(x,z-.585-.086*i,-.089,h,n++,false)
   }
  }
  r.deck=Y;
  for(let i=0;i<2;i++){
   const x=-18.734,z=6.51+.656*i;
   r.chair(x,z,-PI*.5,red);
   r.hit(x,Y,z,.447,.822,.494);
   r.part('fabric',x+.203,Y+.683,z,.437,.253,.052,red,PI*.5,.166);
   r.graphic('mrb-red'+i,48,34,(g,w,h)=>{
    g.fillStyle='#eaded0';g.fillRect(-2,-2,w+4,h+4);
    g.fillStyle='#44423b';g.font='bold 22px Arial';g.textAlign='center';g.fillText(''+(34+i),24,26)
   },x+.165,Y+.674,z,.214,.126,-PI*.5);
   r.action(x-.421,Y,z,1.275,'研讨室 · 入座 '+(34+i),()=>Venues.sit(r.v(x,Y+1.247,z),r.site.angle-PI*.5,true))
  }
 }
 function build(s,r,form){
  const p=form.arc.slice(5,11);
  // Cut the classroom carpet to the concave south perimeter.
  const top=[[ -33.491,12.329],...p.slice(1,-1),[-18.136,18.529]];
  const tier=[[-33.491,12.329],[-32.271,11.658],[-30.87,11.991],[-29.842,12.144],[-27.72,12.356],
    [-25.855,12.345],[-24.7,12.161],[-23.236,11.812],[-22.334,11.847],[-18.136,11.842]];
  const two=[[-33.491,9.526],[-31.971,9.477],[-29.332,10.007],[-27.277,10.155],[-25.109,10.089],[-22.646,9.787],[-18.136,9.735]];
  const one=[[-33.491,4.973],[-18.136,4.973]];
  for(let [j,points]of [one,two,tier].entries()){
   const y=M+j*.168+(j?0:.012);
   let shape=points.concat([...top].reverse().filter(([x,z])=>j<2||x> -33.49));
   walkPlate(s,shape,M-.117,y,0x656360,0x35353a,0xb9b4a9,j>0);
   for(let k=1;k<points.length;k++){
    let [x,z]=points[k-1],[u,v]=points[k],l=Math.hypot(x-u,z-v);
    r.box((x+u)/2,y+.007,(z+v)/2,l+.012,.014,.048,0x747172,-Math.atan2(v-z,u-x))
   }
  }
  r.wall(-33.442,8.636,.191,7.528,M,3.992,taupe,'wood');
  r.wall(-18.077,12.574,.178,11.673,M,4.052,taupe,'wood');
  for(let k=0;k<30;k++){
   const z=6.816+k*.393;
   r.box(-18.174,Y+1.932,z,.018,3.859,.019,0x897e6c)
  }
  for(let i=0;i<5;i++){
   const [x,z]=top[i],[u,v]=top[i+1];
   const {t,w,q}=ArtsLink.axis(x,z,u,v);
   // Inset tapered concrete piers in front of high windows.
   r.box(...q(.144,Y+2.034,-.123),.295,3.867,.404,0x84817c,-t);
   r.box(...q(w/2,Y+.468,-.099),w,.944,.237,0x9d9789,-t);
   for(let j=0;j<2;j++){
    let h=1.135+.181*Math.cos(1.029*(j+2*i));
    r.part('fabric',...q((j+.5)*w/2,Y+3.769-h*.5,-.204),w*.5-.047,h,.045,0xd1ccc4,-t);
    r.box(...q((j+.5)*w/2,Y+3.766-h,-.204),w*.5-.009,.051,.064,0x626668,-t)
   }
  }
  r.part('soffit',-25.498,Y+3.961,8.684,15.239,.143,7.638,0xdad7cb);
  r.part('soffit',-23.743,Y+3.961,13.645,11.175,.146,2.353,0xd6d3c9);
  r.deck=Y;stage(r);benches(r)
 }
 return {build,lesson}
})();
