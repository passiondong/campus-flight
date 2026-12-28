'use strict';
// F3 between the sports hall and the original Meiyuan canteens. The school
// images show a building site in November 2026. Preserve the mapped former
// parcel and its small street loop as an optional retrospective view.
const MeiSite=(()=>{
 const active=typeof location==='undefined'||new URLSearchParams(location.search).get('seuMei')!=='early';
 const source='https://jbjsc.seu.edu.cn/2026/1201/c44715a591467/page.htm';
 const angle=-.05932;
 const plots=[
  ['west',496.357,180.781,110.41,83.38,23.68,'梅园宿舍综合体'],
  ['east',650.342,171.68,115.23,83.54,26.89,'梅园宿舍综合体东组团'],
  ['hall',480.35,263.683,37.51,50.2,14.89,'梅园新食堂施工现场']
 ];
 const yards=[
  [[438.42,128.87],[560.96,121.59],[566.56,218.821],[557.107,222.258],[429.17,229.674],[417.99,225.128],[422.93,184.41],[433.35,158.737]],
  [[581.24,120.81],[719.21,112.26],[723.58,219.37],[590.41,226.877],[585.88,219.81]],
  [[458.687,237.706],[499.304,235.293],[502.082,289.569],[461.829,291.81]],
  [[594.14,244.18],[717.374,237.31],[720.48,307.43],[597.81,314.374]]
 ];
 const cut=[[430.49,130.61],[436,157],[425.53,210.81],[419.89,243.18],[461.735,254.73],
  [461.927,293.26],[502.446,291.09],[507.637,240.21],[567.14,233.517],[563.17,122.094]];
 function prepare(d,paths){
  if(!active||d.k!=='seu'||d.b.some(b=>b.meiSite))return;
  const old=d.b.find(b=>b.id===630142838);
  if(!old)return;
  // Retain both the source id and the index used by bookmarked building codes.
  // The old footprint is no longer painted, indexed as a wall or drawn on top
  // of the temporary enclosure. It is not evidence of a new postal address.
  Object.assign(old,{retired:true,k:'garden',i:0,h:0,l:0,n:'东门快递点原图位置',
   zh:'2026 年 11 月航拍已见施工，快递点现址未核实',sourceUrl:source,
   sourceLabel:'此处保留原地图编号，可切换到施工前地块'});
  for(const [key,x,z,w,t,h,n]of plots){
   const b={id:'seu-mei-'+key,meiSite:key,x,z,k:'edu',i:1,l:0,s:0,h,n,zh:n+' · 2026 年 11 月主体施工',
    sourceLabel:'东南大学基建处 · 按施工航拍估算，不含塔吊高度',sourceUrl:source,roof:'',
    alias:'梅园学生宿舍 梅园新宿舍 梅园宿舍综合体 F3 施工 '+(key==='hall'?'D 食堂':'宿舍楼')};
   const s=new Site(b,0,null,null,null,angle);
   const plan=key==='hall'?[[-w/2,-t/2],[w/2,-t/2],[w/2,t/2],[-w/2,t/2]]:
    [[-w/2,-t/2],[w/2,-t/2],[w/2,-t/2+20.74],[27,-t/2+20.74],[27,t/2-20.74],
     [w/2,t/2-20.74],[w/2,t/2],[-w/2,t/2],[-w/2,t/2-20.74],[-26.56,t/2-20.74],
     [-26.56,-t/2+20.74],[-w/2,-t/2+20.74]];
   b.a=Math.round(w*t-(key==='hall'?0:(w-53.56)*(t-41.48)));b.p=[plan.map(p=>s.pt(...p))];
   d.b.push(b)
  }
  // Keep the two original connections to the dining halls. The north arm of
  // the short service loop now goes around the new hall. The arterial roads
  // and their directed graph, including the central service axis, stay fixed.
  const loop=d.roads[373],walk=d.roads[371];
  if(loop?.[2]?.[0]?.[0]===456.2&&walk?.[2]?.[0]?.[0]===502.8){
   loop[2]=[[456.2,263.9],[454.836,237.382],[455.263,234.505],[457.517,233.479],[499.685,231.241],
    [501.887,231.986],[503.127,234.568],[504.968,260.867],[506.092,291.397],[504.7,295.1],[458.0,297.8]];
   walk[2]=[[504.968,260.867],[509.325,251.88],[542.8,249.5]];
   paths.set(walk[2],'seuStone')
  }
  const p=d.areas[93]?.[1]?.[0];
  if(p?.[1]?.[1]===207.2){p[1]=[577.63,228.26];p[2]=[552.758,229.972]}
 }
 function clear(x,z){
  if(!active||D.k!=='seu'||x<415||x>728||z<109||z>320)return false;
  if(z>103&&z<128&&x>458&&x<724&&Math.abs(z-122.8+.06183*(x-413.9))<6.67)return true;
  return x<=575&&(inRing(x,z,cut)||x>433&&x<571&&z>155&&z<229||x>450&&x<512&&z>224&&z<296||
   x>435&&z>122.8-.0618*(x-413.9)+6.3&&z<158)||x>582&&x<726.7&&z>119.71-.06*(x-582)&&z<315-.048*(x-591)
 }
 function paint(c){
  if(!active)return;
  for(const [i,p]of yards.entries()){
   poly(c,[p],i===3?'#c2b9aa':'#a2998b','#afa89d',1.38);
   road(c,[...p,p[0]],2.482,'#cec6b9')
  }
  road(c,[[446.143,223.136],[427.84,219.18],[440.784,134.139],[553.43,127.313],[560.69,212.394],[539.141,217.41]],4.78,'#817a72');
  road(c,[[592.34,132.41],[597.113,218.31],[707.313,211.79],[715.14,199.249],[713,122.969]],5.345,'#797773');
  road(c,[[603.859,247.096],[608.14,310.18],[707.994,303.311],[704.151,241.517]],3.711,'#d9d3c7');
  poly(c,[[[423,211.717],[434,172.891],[438.326,203.597],[435,216]]],'#7a9180');
  poly(c,[[[700.497,216.541],[716,176.89],[721.057,216.998]]],'#7a9180')
 }
 function switchStage(){
  const u=new URL(location.href);
  for(const k of ['flight','walk','tour','drive','start','goto'])u.searchParams.delete(k);
  u.searchParams.set('seuMei',active?'early':'202611');
  u.searchParams.set('walk',active?'eastpost':'meisite');u.hash='seu';
  location.assign(u.href)
 }
 function fence(s,q,gate){
  q.forEach(([x,z],j)=>{
   const [X,Z]=q[(j+1)%q.length],length=Math.hypot(X-x,Z-z),n=Math.ceil(length/4.14),ang=Math.atan2(Z-z,X-x);
   function at(u){return [lerp(x,X,u/n),lerp(z,Z,u/n)]}
   for(let i=0;i<n;i++){
    const p=at(i+.5),h=height(...p),l=length/n;
    const barrier=j===gate&&Math.abs(i+.5-n*.5)<1.18;
    const c=barrier?0x526472:i%11===6?0x82a69d:0xd5dbd7;
    s.f.box(p[0],h+1.02,p[1],l+.032,2.379,.174,c,-ang);
    s.f.box(p[0],h+2.232,p[1],l+.015,.165,.201,0xc7ccc7,-ang);
    s.f.box(p[0],h+.245,p[1],l+.025,.335,.211,barrier?0xb45e3b:0x557d80,-ang);
    const a=at(i);
    s.f.box(a[0],height(...a)+1.138,a[1],.157,2.527,.229,0x859390,-ang)
   }
   const t=.138,dx=(Z-z)*t/length,dz=(x-X)*t/length;
   addShape([[x+dx,z+dz],[X+dx,Z+dz],[X-dx,Z-dz],[x-dx,z-dz]],-2.18,Math.max(height(x,z),height(X,Z))+2.452)
  });
  // An active site is not a public shortcut, even when approached from the air.
  addShape(q,-2.114,2.196)
 }
 function crane(s,u,v,h,a,reach,drop){
  const t=setAxis(s,u,v,a),gold=0xe1a13b,umber=0xb47622,rope=0x413d36,white=0xe9e4d8;
  const bar=(p,q,r=.06,c=gold)=>brace(t,p,q,r,c,4);
  const side=.934,count=Math.round(h/2.51);
  t.box(0,h/2,0,.277,h,.276,umber);
  for(const dir of [-1,1])for(const b of [-1,1]){
   t.box(dir*side,h/2,b*side,.176,h,.176,gold);
   for(let i=0;i<count;i++){
    const y=i*h/count,y1=(i+1)*h/count;
    if(dir===1)bar([b*side,y,-side],[b*side,y1,side],.082);
    else bar([-side,y,b*side],[side,y1,b*side],.082);
    if(i%2===0)bar([dir*side,y,b*side],[-b*side,y,dir*side],.067,umber)
   }
  }
  const back=-11.586,n=Math.round((reach-back)/2.522);
  t.box(0,h-.507,0,3.452,1.117,3.48,umber);
  t.box(1.427,h+.847,1.343,1.713,2.32,1.219,white);
  t.box(1.738,h+1.165,1.401,1.127,1.249,1.261,0x3c5965);
  for(const d of [-1,1]){
   t.box((reach+back)/2,h,.766*d,reach-back,.192,.19,gold);
   for(let i=0;i<n;i++){
    const x=lerp(back,reach,i/n),e=lerp(back,reach,(i+1)/n);
    bar([x,h,d*.746],[(x+e)*.5,h+1.463,0],.081);
    bar([(x+e)*.5,h+1.463,0],[e,h,d*.746],.077);
    if(i%2===0)bar([x,h,d*.763],[x,h,-d*.763],.065,umber)
   }
   bar([-1.481,h,d*.614],[-.2,h+7.74,0],.099);
   bar([1.471,h,d*.614],[-.2,h+7.74,0],.099);
   bar([-.2,h+7.74,0],[reach*.852,h+1.422,0],.048,rope);
   bar([-.2,h+7.74,0],[back+1.812,h+.91,0],.057,rope);
   bar([reach*.7,h,d*.23],[reach*.7,h-drop,0],.031,rope)
  }
  t.box((reach+back)/2,h+1.453,0,reach-back,.17,.17,gold);
  for(let j=0;j<5;j++)t.box(back+.625+j*.665,h-.341,0,.582,2.01,1.683,0x94918a);
  t.box(reach*.7,h-.184,0,1.72,.611,2.027,umber);
  t.box(reach*.7,h-drop,0,.589,.799,.382,0xf39c17);
  // Coarse collision for the lattice, not thousands of individual bars.
  recordPrism(t,rectangle((reach+back)/2,0,reach-back,1.746),h-.52,h+1.677);
  recordPrism(t,rectangle(0,0,2.04,2.04),-.5,h+7.78)
 }
 function build(s){
  const i=plots.findIndex(p=>p[0]===s.b.meiSite),east=i===1,hall=i===2;
  const [,,,w,d,h]=plots[i],clad=east?0x3a8ac2:0x3495cd,grey=0x939592,
   slab=0xb5b7b3,red=0xa45542,steel=0x56565a,concrete=0x8b898a;
  const f=(u,y,v,a,b,t,c,angle=0)=>s.f.box(...s.v(u,y,v),a,b,t,c,-s.angle-angle);
  const box=(u,v,w,d)=>rectangle(u,v,w,d);
  function frame(x,z,w,d,h,n,wrap,num){
   const p=box(x,z,w,d),core=box(x,z,w-4.591,d-4.97),pitch=h/n;
   const guard=box(x,z,w+.349,d+.348);
   recordPrism(s,guard,-1.924,h+.971);
   s.belt(core,core,-.258,h-.244,0x504e4f);
   s.cap(p,h,concrete);
   const seams=n-wrap;
   for(let j=0;j<=n;j++){
    const y=j*pitch;
    s.belt(p,p,y-.209,y+.091,j===n?slab:grey);
    s.belt(p,core,y+.098,y+.099,0x8b8c88);
    s.belt(core,p,y-.202,y-.201,0x696968);
    if(j<seams)s.belt(p,p,y+.785,y+.862,red)
   }
   if(wrap>0){
    const lower=seams*pitch-.38;
    s.belt(guard,guard,lower,h+.662,clad);
    for(let j=0;j<wrap;j++){
     const y=lower+pitch*j;
     const net=box(x,z,w+.409,d+.406);
     s.belt(net,net,y,y+.122,j?0x479ac2:0x316e9a);
     for(let k=1;k<=3;k++)s.belt(net,net,y+k*pitch/4,y+k*pitch/4+.035,0x6299b8)
    }
    s.belt(guard,p,h+.659,h+.542,0x8cb3cc);
    s.belt(p,p,h+.082,h+.545,0x4682b3)
   }
   for(const side of [-1,1])for(const flip of [false,true]){
    const L=flip?d:w,Z=(flip?w:d)*.5,N=Math.ceil(L/(hall?5.625:4.46));
    function post(u,off,y,W,H,T,c){
     f(x+(flip?side*(Z+off):u),y,z+(flip?u:side*(Z+off)),flip?T:W,H,flip?W:T,c)
    }
    for(let k=0;k<=N;k++){
     const u=(k/N-.5)*(L-.26);
     post(u,-.262,seams*pitch*.5,.368,seams*pitch+.093,.497,slab);
     if(wrap)post(u,.214,(h+pitch*seams)/2,.076,h-pitch*seams+.776,.084,k%4?0x5590ba:0x255c87);
     post(u,-.645,h+.613,.146,1.393,.213,k%4===1?red:steel);
     if(k<N&&k%4===0)post(u+.573,-.776,h+.853,.121,1.84,.184,steel)
    }
    post(0,-.619,h+1.103,L-.947,.095,.103,steel);
    // Vertical net seams, two scaffold rails per lift, timber shuttering
    // and intermittent scaffold mesh below the climbing blue screens.
    const rise=seams*pitch-.396;
    for(let level=0;level<seams;level++){
     post(0,.084,pitch*level+1.092,L,.077,.146,0x635552);
     post(0,.118,pitch*level+.514,L,.045,.084,steel)
    }
    for(let j=0;j<N;j++){
     const u=((j+.5)/N-.5)*L;
     if((j*7+num)%5!==0&&!hall){
      post(u,.121,rise/2,L/N*.982,rise,.069,(j+num)%3===1?0x62717c:0x546575);
      for(let l=0;l<seams;l++)post(u,.167,pitch*l+.729,L/N-.06,.149,.107,0x444e59)
     }
     post(u-L/N*.5,.178,rise*.5,.089,rise,.118,0x8b8e94);
     if(!wrap||!((j+num)%4))continue;
     const y=(h+rise)*.5;
     post(u,.189,y,L/N-.133,h-rise+.678,.085,(j+num)%5?0x418abe:0x448fbf);
     post(u,.247,y,.048,h-rise+.696,.054,0x639bbf);
     for(let k=0;k<wrap;k++)post(u,.248,rise+pitch*k,L/N-.129,.068,.087,0x356a94)
    }
    if(!flip)for(let k=0;k<N;k++){
     const u=((k+.5)/N-.5)*(L-.346);
     post(u,-2.518,h+.203,L/N-.171,.336,2.983,(k+num)%5===0?0xaa8c7e:0xb9b5af);
     if((k+num)%6===1){
      post(u,-3.994,h+.572,2.211,.77,1.204,0x6a635f);
      for(let j=0;j<=2;j++)post(u-.814+j*.817,-4.1,h+1.29,.139,1.624,.129,red)
     }
    }
   }
   // Rebar bundles, small openings and patches of differing floor finish.
   let seed=531+num*881;
   const rng=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
   for(let i=0;i<Math.round(w*d/34);i++){
    const u=x+(rng()-.5)*(w-4.71),v=z+(rng()-.5)*(d-4.6);
    const length=1.022+rng()*1.82;
    const colour=[steel,0x837664,0x888684,0xcec7b5,0x797771][Math.floor(rng()*5)];
    f(u,h+.45,v,length,.146+rng()*.423,.441+rng(),colour,rng()*.737-.39);
    if(i%4===2)for(let j=0;j<4;j++)f(u+(j-1.5)*.273,h+.96,v,.077,1.019+rng()*.941,.089,0x644838)
   }
   const N=Math.max(1,Math.round(w/13.3));
   for(let j=0;j<N;j++){
    const u=x+w*((j+.5)/N-.5);
    f(u,h+.171,z,w/N-.381,.226,4.713,(j+num)%3===2?0x696968:0x938a81);
    for(const dir of [-1,1]){
     f(u,h+.398,z+dir*2.651,w/N-.222,.322,.396,0x585858);
     if((j+num)%2)f(u+dir*1.223,h+.617,z,1.838,.854,4.111,0xb3aaa2)
    }
   }
  }
  if(!hall){
   // Each group has two long parallel decks, a higher rectangular core and
   // low connecting structure closing the ends at courtyard level.
   const dp=20.74,end=w/2-7.31,bulk=east?1.843:1.002;
   for(const dir of [-1,1]){
    const v=dir*(d-dp)*.5;
    frame(0,v,w,dp,h-(dir>0?0:.387),east?8:7,east?4:3,4*i+dir+1);
    const u=dir*end;
    frame(u,0,14.62,d-2*dp,8.071+bulk,3,0,8+i);
    for(let j=0;j<4;j++){
     const v=13.885-j*9.16;
     f(u,9.02+bulk,v,4.836,1.92,6.264,slab);
     f(u,9.878+bulk,v,3.731,.618,5.267,0x626566)
    }
   }
   const H=h-(east?.777:1.826);
   frame(4.83,0,19.758,d-2*dp-.078,H,east?7:6,3,9+i);
   const g=box(4.854,0,16.843,34.38);
   s.belt(g,g,H,H+1.276,red);
   for(let j=0;j<=6;j++)f(4.76,H+1.613,j*5.27-15.834,15.008,.26,.462,0xb3725b);
   for(let j=0;j<5;j++)f(4.793,H+.7,(-2+j)*6.6,11.31,1.128,5.022,0x77534a);
   f(-10.937,3.433,0,11.661,6.736,16.778,0x696866);
   f(-10.89,7.017,0,11.473,.466,16.972,grey);
   for(const side of [-1,1])for(let t=0;t<10;t++){
    const u=side*(17.33+t*2.711);
    f(u,1.197,-1.784+8.262*Math.cos(t),2.034,2.387,6.413,t%3?0x796d63:0x989189);
    if(t%4===0)for(let j=0;j<5;j++)f(u,2.395+j*.234,4.816,2.028,.168,7.686,steel)
   }
   if(east)crane(s,-14.44,7.18,43.08,-2.506,49.04,11.674);
   else crane(s,-7.641,10.858,51.68,-1.712,54.73,18.54);
   // Retained formwork and materials stacked against the western hoarding.
   if(!east){
    for(let j=0;j<16;j++){
     const u=-59.613-j*.361,v=-31.97+j*4.311;
     const floor=height(...s.pt(u,v))-s.base;
     for(let k=0;k<=j%4;k++)
      f(u,floor+.253+k*.448,v,3.218,.42,2.603,j%5?0x878076:0x879d97,j%2?.15:-.063)
    }
    for(const v of [28.694,34.427]){
     const u=-68.77;
     const floor=height(...s.pt(u,v))-s.base;
     f(u,floor+1.338,v,5.744,2.856,4.925,0xc2bab0);
     f(u,floor+2.856,v,6.017,.208,5.21,0x5c82a8)
    }
   }
   fence(s,yards[i],i?3:5);
   if(east)camp(s)
  }else{
   frame(0,0,w,d,h,3,2,17);
   for(let j=0;j<7;j++){
    const z=(j-3)*6.607;
    f(-.836,h+.357,z,31.657,.269,.291,steel);
    for(let k=-2;k<=2;k++){
     f(k*6.471,h+.698,z,4.782,.214,4.679,(k+j)%4===1?0x887368:0x696562);
     f(k*6.471,h+1.107,z,.232,1.623,.249,0x5b4f4a)
    }
   }
   crane(s,-9.67,5.708,34.372,.289,37.81,8.334);
   fence(s,yards[i],1)
  }
  return true
 }
 function camp(s){
  // Five light blue roof rows behind the tented hall and a crosswise row
  // along the south boundary are temporary facilities in the 2026 photos.
  fence(s,yards[3],3);
  const u=setAxis(s,4.323,104.51);
  function row(s,x,z,w,t,h,c){
   s.block(x,z,w,t,-1.92,h+1.92,0,0xd9d9d2,0x7e8282);
   const f=(u,y,v,a,b,d,col)=>s.f.box(...s.v(u,y,v),a,b,d,col,-s.angle);
   for(const a of [-1,1]){
    s.tops.quad(s.v(x-w*.507,h,z+a*(t/2+.21)),s.v(x+w*.507,h,z+a*(t/2+.21)),
     s.v(x+w*.507,h+.632,z),s.v(x-w*.507,h+.632,z),a<0?c:0x508bc1,1,1,s.i);
    s.tops.tri(s.v(x+a*w*.5,h,z-t/2),s.v(x+a*w*.5,h,z+t/2),s.v(x+a*w*.5,h+.632,z),c,undefined,s.i);
    for(let j=0;j<2;j++){
     if(j&&h<5)continue;
     f(x,1.722+j*2.975,z+a*t/2,w-.593,1.325,.135,0x49636f);
     const n=Math.round(w/4.342);
     for(let i=0;i<n;i++)f(x+(i/n-.5)*w,1.811+j*2.975,z+a*t*.501,1.455,2.55,.219,0xe6e4d9)
    }
   }
  }
  for(let j=0;j<5;j++)row(u,-37.188+j*19.533,-2.113,10.26,42.77,5.918,0x337ebc);
  row(u,1.347,25.321,89.63,6.387,3.284,0x3071a7);
  row(u,53.523,1.933,7.218,48.478,3.017,0x246c9d)
 }
 return {active,angle,prepare,clear,paint,build,switchStage}
})();
