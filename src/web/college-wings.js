'use strict';
// Jiulonghu's first generation of faculty buildings. The wings use the
// campus footprint axes, with heights and bay counts estimated from the
// architectural archive. Positive local z is the primary photographed face.
const CollegeWings=(()=>{
 const shell=0xe4dfd4,edge=0xcfcabf,white=0xf1eee5,plinth=0x888582,graphite=0x4d565c;
 const steel=0x738088;
 function trim(t,x,y,z,w,h,d,c){t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle)}
 function stoneName(t,name,x,top,z,size,plaque=false){
  // One vertically typeset strip per building, including bronze square tiles.
  const gap=size*(plaque?1.731:1.211),w=size*1.34,h=name.length*gap;
  const c=canvas(144,Math.round(h/w*144)),dy=c.canvas.height/name.length;
  c.font='bold 101px KaiTi, STKaiti, "Microsoft YaHei UI", sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  for(let j=0;j<name.length;j++){
   const y=top-j*gap;
   if(plaque)t.box(x,y,z,size*1.108,size*1.114,.142,0x654632);
   // Keep the campus lettering on the two pairs of schools beside the flag.
   if(['软件楼','计算机楼','金智楼','电子电工实验楼','电工电子实验楼'].includes(name)){
    const ch=name[j],v=(j+.5)*dy;
    StoneNames.letter(c,ch,74,v+4,108,113,'#553020','#341f15',2);
    StoneNames.letter(c,ch,71,v,108,113,plaque?'#ffe19a':'#cf973d','#fcda89',1);
    continue
   }
   c.shadowBlur=4;c.shadowColor='#382412';c.shadowOffsetY=4;
   c.fillStyle='#96591f';c.fillText(name[j],73,(j+.5)*dy+5,117);
   c.shadowOffsetY=0;c.shadowBlur=0;
   c.fillStyle=plaque?'#ffe19a':'#f5d689';c.fillText(name[j],71,(j+.5)*dy+1,116)
  }
  const label=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),false,false);
  label.position.set(...t.v(x,top-(name.length-1)*gap/2,z+(plaque?.094:.035)));
  label.rotation.y=-t.angle
 }
 function info(t,name,url){t.b.sourceLabel=name;t.b.sourceUrl=url}
 function archive(t,name,path){
  info(t,name+' · 东南大学基本建设处','https://jbjsc.seu.edu.cn/'+path+'/page.htm')
 }
 // The roof crown, intermediate balcony railings and deep reveals are
 // geometry. Shallow details use the campus instance batches.
 function wing(s,x,z,w,d,h,n,opts={}){
  const t=setAxis(s,x,z,opts.turn||0),warm=opts.tint||shell;
  const base=opts.ground||plinth,roof=opts.hip!==false,floor=h/n,attic=h-floor;
  t.block(0,0,w,d,-2.512,2.523,0,base,null);
  t.block(0,0,w,d,.002,h-.002,n,0xc4cfd8,0x879396,2);
  const L=opts.sides||[0,1,2,3];
  for(const m of L){
   const f=setAxis(t,0,0,m*PI/2),W=m%2?d:w,Z=(m%2?w:d)*.5;
   const face=(u,y,a,b,col=warm,depth=.517,p=.206)=>trim(f,u,y,Z+p,a,b,depth,col);
   const num=Math.max(2,Math.round((W-1.3)/(opts.step||4.735))),bay=(W-1.1)/num;
   const recess=opts.deep?.941:.643;
   face(0,.357,W+.27,1.344,base,.57);
   face(0,attic+.216,W+.67,.634,edge,.971,.234);
   face(0,attic+.586,W+.787,.18,white,1.087,.287);
   face(0,h-.317,W+.67,.164,graphite,.822);
   for(let i=0;i<=num;i++){
    const u=bay*(i-num*.5);
    face(u,floor*.458,bay*.313,floor+1.196,base,.892,.306);
    face(u,(attic+floor)*.5,bay*(opts.deep?.351:.305),attic-floor+.33,warm,recess+.36,recess/2);
    face(u,h-floor*.428,.637,floor-.31,opts.crown||0xafaca5,.61,.148);
    if(i===num)continue;
    const X=u+bay*.5;
    face(X,(h+1.02)/2,.096,h-1.01,graphite,.16,.105);
    if(opts.deep)for(const dir of [-1,1])face(X+dir*bay*.186,h*.5,.062,h-.29,graphite,.136,.107)
   }
   for(let row=1;row<n;row++){
    const y=row*floor;
    face(0,y+.153,W+.167,row===1?1.107:.971,row===1?base:warm,.491,.113);
    face(0,y-.266,W+.28,.178,row===1?base:edge,recess+.295,recess*.296);
    if(row===1)face(0,y+.108,W+.618,.521,0x908e87,.856,.487);
    if(opts.deep&&row<n-1){
     for(let k=1;k<=3;k++)face(0,y+.689+.224*k,W-.465,.051,0x94958d,.106,recess+.055)
    }
   }
   for(let row=0;row<n;row++)face(0,(row+.72)*floor,W-.234,.08,graphite,.127,.13);
   for(const q of [-1,1]){
    face(q*(W*.5-.31),h*.514,.871,h+.166,warm,.832,.279);
    face(q*(W*.5-.31),floor*.287,.893,floor*.97,base,.859,.288)
   }
  }
  if(roof){
   // Long shallow tile hips and boxed soffits, including the return wings.
   const ridge=Math.max(1.08,w-Math.min(w-1.08,d*.837)),rise=opts.rise||Math.min(2.865,Math.max(1.221,d*.131));
   const lower=rectangle(0,0,w+2.594,d+2.588),upper=rectangle(0,0,ridge,.819);
   t.box(0,h-.16,0,w+2.376,.431,d+2.346,edge);
   t.box(0,h+.122,0,w+2.633,.177,d+2.66,white);
   t.belt(lower,upper,h+.225,h+.223+rise,0x536879);
   t.box(0,h+rise+.262,0,ridge+.111,.193,.934,0x778994);
   for(const q of [-1,1])for(const r of [-1,1])
    brace(t,[q*(w*.5+1.294),h+.26,r*(d*.5+1.284)],[q*ridge*.497,h+rise+.258,r*.413],.069,0x7d8c94,5);
   addShape(rectangle(0,0,(w+ridge)/2,d*.536).map(p=>t.pt(...p)),t.base+h,t.base+h+rise)
  }else{
   t.box(0,h-.08,0,w+2.25,.5,d+2.14,edge);
   t.box(0,h+.234,0,w+2.454,.154,d+2.36,white);
   t.box(0,h+.417,0,w+2.247,.265,d+2.14,0x777e82);
   t.box(0,h+.58,0,w-2.154,.135,d-2.071,0x949b9e)
  }
  return t
 }
 function panes(t,x,z,w,lo,hi,steps,wide=1.532,tint=0xc5dfed){
  const height=hi-lo,N=Math.max(2,Math.round(w/wide));
  t.block(x,z,w,.527,lo,height,steps,tint,steel,2);
  for(let i=0;i<=N;i++)trim(t,x+w*(i/N-.5),lo+height*.5,z+.319,.091,height+.041,.152,graphite);
  for(let i=0;i<=steps;i++){
   const y=lo+height*i/steps;
   trim(t,x,y,z+.319,w+.081,.102,.164,graphite);
   if(i!==steps)trim(t,x,y+.665,z+.31,w+.052,.058,.137,steel)
  }
 }
 // Both stair towers have a continuous glazed strip with the flights
 // visible behind it. Keep a solid back and two stone cheeks. The top
 // window sits above its own deep lintel under the open crown.
 function stairBay(s,w,d,h,beam){
  const pane=w*.493,front=d*.5,bay=front-2.432;
  s.block(0,-1.214,w,d-2.428,-1.94,h+1.94,0,beam,edge);
  const rim=(w-pane)/2;
  for(const q of [-1,1]){
   const x=q*(w-rim)/2;
   s.block(x,front-1.212,rim,2.43,-1.94,h+1.94,0,beam,edge);
   trim(s,x,1.596,front+.077,rim,5.052,.213,plinth);
   trim(s,x,4.032,front+.146,rim+.077,.324,.127,0x898984)
  }
  s.box(0,h-.428,front-1.032,pane,.91,2.23,beam);
  s.box(0,17.23,front-1.072,pane+.027,.91,2.32,beam);
  trim(s,0,h/2,bay+.044,pane,h,.099,0x466374);
  const f=h*.783/8;
  for(let j=0;j<8;j++){
   const sign=j%2?1:-1,z=front-(j%2?1.711:.825),u=sign*pane*.4,y=j*f+.287;
   s.box(-u,y-.059,z,.967,.208,1.004,0xb8c1c0);
   brace(s,[-u,y+.773,z+.399],[u,y+f+.803,z+.399],.047,0x5e757d,5);
   for(let i=0;i<12;i++){
    const x=lerp(-u,u,(i+.5)/12),top=y+f*(i+1)/12;
    trim(s,x,top-.133,z,pane*.074,.29,.997,0xb3bebb);
    if(!(i%3))s.post(x,top+.343,z+.399,.022,.765,0x59777a)
   }
  }
  const v=front+.097,skin=new Batch();
  for(const [a,b] of [[.252,16.815],[17.662,h-.849]]){
   skin.quad(s.v(-pane/2,a,v),s.v(pane/2,a,v),s.v(pane/2,b,v),s.v(-pane/2,b,v),0xe2f1fa);
   for(let q of [-.5,-.236,.237,.5])
    trim(s,q*pane,(a+b)/2,v+.061,.096,b-a,.157,0x404f58);
   const count=Math.round((b-a)/1.814);
   for(let j=0;j<=count;j++){
    const y=lerp(a,b,j/count);
    trim(s,0,y,v+.05,pane+.066,.091,.147,0x40535d);
    if(j!==count&&j%2===0)trim(s,0,y+.487,v+.05,pane,.049,.109,0x627583)
   }
  }
  const paneMat=new T.MeshStandardMaterial({color:0x92c2d8,transparent:true,forceSinglePass:true,opacity:.46,roughness:.21,
   metalness:.24,envMapIntensity:1.084,depthWrite:false,side:T.DoubleSide});
  const face=skin.build(paneMat,false,false);
  face.name='Central Avenue · stair window';
  addShape(rectangle(0,front-.354,pane,.963).map(p=>s.pt(...p)),s.base-.615,s.base+h)
 }
 // A short, wide link beside the avenue and a narrower return at
 // the back divide each pair of pitched wings. The connecting strips
 // are visible in plan. The soffits and panels are approximations.
 function courtBridge(s,cs){
  const main=cs?[23.837,21.319,32.862,9.68]:[-24.616,22.64,34.238,10.276];
  const far=cs?[-36.534,7.389,25.788,4.104]:[24.198,8.896,34.44,4.115];
  for(const [x,z,end,w] of [main,far]){
   const wide=w>6,d=end-z;
   const t=setAxis(s,x,(z+end)/2,PI*.5);
   const floor=wide?4.354:3.794,top=wide?7.944:4.647;
   t.box(0,floor-.118,0,d+.405,.341,w+.499,0xc0c2bc);
   t.box(0,floor-.339,0,d+.413,.134,w+.172,0xe5e4da);
   if(wide){
    t.block(0,0,d+.282,w,floor,top-floor,0,0x738995,0xbdbdb6);
    t.box(0,top+.165,0,d+.7,.315,w+.726,0xedece5);
    t.box(0,top+.36,0,d+.617,.118,w+.54,0x91969b)
   }else{
    for(let u of [-d*.31,d*.31])for(let q of [-1,1]){
     t.box(u,(floor-.81)*.5,q*(w*.5-.224),.311,floor+.61,.346,0xd4d3cc)
    }
   }
   for(let q of [-1,1]){
    const n=Math.round(d/(wide?1.49:1.99)),v=q*(w*.5+.036);
    for(let j=0;j<=n;j++){
     const u=d*(j/n-.5);
     trim(t,u,(floor+top)*.5,v,.094,top-floor+.156,.159,graphite);
     if(j===n||!wide)continue;
     trim(t,u+d*.5/n,(floor+top)*.5,v,d/n-.093,top-floor-.092,.092,
      [0x668597,0x55748a,0x87a5ad,0x65818f][(j+(cs?1:2))%4])
    }
    for(const y of wide?[floor+.167,floor+.871,top-.668,top-.124]:[floor+.222,top])
     trim(t,0,y,v+.087*q,d+.091,.107,.174,wide?graphite:0x8a908e);
    if(!wide)for(let i=0;i<d/.17;i++)t.post(-d*.49+i*.167,(floor+top)/2,v,.019,top-floor,0x9ea5a6)
   }
   for(let j=0;j<4;j++)trim(t,d*(j/4-.375),floor-.413,0,.191,.039,w*.434,0xf3e4c3)
  }
 }
 function campusFrame(x,z){
  if(z<294||z>433)return;
  let cs=x< -112;
  const a=cs?x+207.9:x+20,b=cs?z-351.7:z-340.1;
  return [a*.99807862-b*.06196,b*.99807862+a*.06196,cs]
 }
 function closeCourt(x,z){
  if(D.k!=='seu'||x< -257||x>31||z<305||z>424)return false;
  const pt=campusFrame(x,z);
  if(!pt)return false;
  const [u,v,cs]=pt;
  // Thin the random forest directly inside the two courts and in
  // front of each entrance. Preserve the outer rows along the roads.
  if(v> -14.442&&v<(cs?52.6:56.91)&&u>(cs?-42.55:-35.34)&&u<(cs?31.75:42.24))return true;
  if(v< -11.64&&v> -30.266&&Math.abs(u+(cs?0:1.257))<(cs?34.619:39.776))return true;
  return (cs?u>30.52&&u<42.98:u< -34.2&&u> -51.18)&&v> -20.22&&v<56.447
 }
 function courtPlanting(k){
  for(const cs of [false,true]){
   const t=cs?k.site(-207.9,351.7,-.062):k.site(-20,340.1,-.062),q=cs?-1:1;
   // Local X is positive towards the narrow link from the north court.
   // Centres align with the existing transverse walking line.
   const px=(a,b)=>[q*a,b],axis=cs?26.927:28.347;
   const pave=(x,z,w,d,c=0xdad7cb,y=.087)=>k.pavement(t,...px(x,z),w,d,c,y);
   const stripe=(x,z,w,d)=>pave(x,z,w,d,0xb3ad9d,.104);
   const border=(x,z,w,d,h=.553,tint=[0x5e883d,0x608136])=>{
    k.garden.bed(t,...px(x,z),w,d,h,'hedge',tint,.098);
    k.shadow.add(t,...px(x,z),w,d,.72,.52)
   };
   // The west return of the software building projects into the
   // courtyard. Its path turns twice to pass below the narrow bridge.
   const corner=21.747,thru=16.474,edge=2.483,end=cs?corner+edge:43.69;
   const a=cs?-46.716:-53.728;
   pave((a+end)/2,axis,end-a,2*edge);
   if(cs){
    pave(corner,(thru+axis)/2,2*edge,axis-thru+2*edge);
    pave((corner+48.2)/2,thru,48.2-corner,2*edge);
    for(const q of [-1,1]){
     const x=corner+q*2.151,z=thru+q*2.151;
     stripe(x,(axis+z+q*2.151)/2,.168,axis-thru+.166);
     stripe((48.2+x)/2,z,48.2-x,.168)
    }
   }
   pave(1.444,19.498,6.054,30.445);
   for(let e of [-1,1]){
    const max=cs?corner+e*2.151:end;
    stripe((a+max)/2,axis+e*2.151,max-a,.168);
    stripe(1.444+e*2.586,16.393,.112,15.881)
   }
   const z0=cs?8:10.132;
   pave(.782,z0+1.467,68.38,2.874);
   pave((cs?-44.48:-46.176),17.611,2.98,76.315);
   const ext=cs?22.411:21.986;
   pave(3.309,-18.967,67.241,5.538);
   pave(-5.737,-19.581,12.311,11.284);
   for(let side of [-1,1])border(-5.7+side*18.51,-22.458,ext,1.195,.711,0x794842);
   for(let x of [-6.594,14.307]){
    const d=cs?9.754:10.283;
    border(x,axis-3.737,d,1.373,.634);
    border(x,axis+3.598,d,1.286,.511);
    k.bench(t,...px(x,axis-2.528),0,0x965d3e);
    k.bench(t,...px(x,axis+2.584),PI,0x9c6446);
    for(let j=-1;j<=1;j++){
     const u=x+j*3.123,v=axis-7.137;
     border(u,v,2.489,2.591,.402);
     if(!j)planted.push([...t.pt(...px(u,v)),cs?67:66,1,undefined,true])
    }
   }
   const y=cs?30.66:33.55;
   for(let j=0;j<4;j++){
    const x=(cs?[-2.932,5.247,11.538,17.662]:[-1.976,7.175,16.718,32.42])[j];
    stripe(x,y-1.444,1.981,.183)
   }
   for(let x of cs?[-44.539,18.586]:[-48.651,34.456]){
    k.lamp(t,...px(x,axis+3.016),4.032)
   }
   const west=cs?-40.683:-42.786;
   for(let j=0;j<9;j++){
    const z=-14.24+j*8.405;
    if(Math.abs(z-axis)<6.52)continue;
    border(west,z,2.07,6.54,.753,j%3?0x638844:0x7b3945);
    if(Math.abs(z-6.269)>5)planted.push([...t.pt(...px(west,z)),57+(j*7)%18,1,undefined,true])
   }
   for(let j=0;j<8;j++){
    const u=-31.349+j*9.367;
    if(Math.abs(u+7)>7.922)planted.push([...t.pt(...px(u,-23.988)),49+(j*3)%12,1,undefined,true])
   }
  }
 }
 function tower(t,x,z,w,d,h,opt={}){
  const s=setAxis(t,x,z,opt.turn||0),beam=opt.tint||edge,top=h+3.314;
  if(opt.stair)stairBay(s,w,d,h,beam);
  else{
   s.block(0,0,w,d,-1.952,h+1.952,0,beam,edge);
   s.box(0,1.445,0,w+.168,5.47,d+.185,plinth);
   s.box(0,4.084,0,w+.283,.423,d+.265,0x908f86);
   panes(s,0,d/2+.364,w*.493,opt.lower||.727,h-1.148,Math.max(5,Math.floor(h/2.48)),1.233,0xe9f5f8);
  }
  for(const q of [-1,1]){
   const f=setAxis(s,0,0,q*PI/2);
   for(let j=0;j<2;j++){
    const X=d*(j===0?-.281:.137);
    panes(f,X,w*.5+.053,j===0?.825:1.728,2.134,h-.896,Math.round(h/3.87),1.43,0xbccbd3);
    for(let k=1;k<h/3.91;k++)trim(f,X,k*3.886,w*.5+.453,j===0?.907:1.953,1.421,.177,beam)
   }
  }
  s.box(0,h+.031,0,w+.311,.585,d+.317,edge);
  s.block(0,0,w-.834,d-.751,h+.291,2.778,1,0xbcc8d6,0x9fa5a6,2);
  for(let a=0;a<4;a++){
   const f=setAxis(s,0,0,a*PI/2),W=a%2?d:w,D0=a%2?w:d;
   for(let i=-2;i<=2;i++){
    const end=Math.abs(i)===2;
    trim(f,i*(W-.641)/4,h+1.742,D0/2-.19,end?.638:.139,3.004,end?.616:.44,end?edge:steel)
   }
  }
  s.box(0,top-.133,0,w+2.256,.458,d+2.282,edge);
  s.box(0,top+.116,0,w+2.457,.172,d+2.445,white);
  if(opt.flat)s.box(0,top+.327,0,w+2.241,.261,d+2.264,0x717877);
  else{
   const a=rectangle(0,0,w+2.421,d+2.411),b=rectangle(0,0,1.102,.785);
   const rise=opt.height||1.863;
   s.belt(a,b,top+.216,top+rise,0x465f76);
   s.box(0,top+rise+.05,0,1.185,.169,.89,0x7a8791);
   if(opt.height)for(let i=0;i<a.length;i++)brace(s,[a[i][0],top+.254,a[i][1]],[b[i][0],top+rise+.086,b[i][1]],.057,0x7f8a91,5)
  }
  return s
 }
 function entry(t,x,z,w=8.346,rise=.384){
  const y=height(...t.pt(x,z+3.45))-t.base+rise;
  lobby(t,x,z+.164,y,w,Math.max(2,Math.round(w/2.349)),steel,0x415867,Math.min(3.957,Math.max(2.773,3.788-y)));
  deckSlab(t,x,z+1.476,w+2.377,2.865,y,1.178,stone);
  t.stairs(x,z+3.086,w+2.37,y,Math.max(2,Math.round(rise/.15)),.386,2.463);
  t.box(x,4.021,z+1.123,w+2.553,.232,2.885,steel);
  for(let q of [-1,1])trim(t,x+q*w*.428,4.242,z+1.128,.083,.249,2.79,graphite)
 }
 function forecourt(t,x,z,w,col=0x638743){
  for(let q of [-1,1]){
   const a=x+q*(w/2+5.336);
   planter(t,a,height(...t.pt(a,z))-t.base-.154,z,8.27,1.423,.321,0xc0b3a1,col,32)
  }
 }

 // The physics building has a glazed south-east corner and four individual
 // bronze name plates on the east wall. The north return is the lower range.
 function physics(s){
  info(s,'田家炳楼 · 东南大学物理学院','https://physics.seu.edu.cn/2020/0814/c23144a342261/page.htm');
  if(s.b.id===300010601){
   wing(s,0,0,71.08,12.432,11.587,3,{deep:true,rise:1.83});
   entry(setAxis(s,0,0,PI),-3,7.22,7.178);
   return
  }
  const H=19.885;
  wing(s,-.13,5.047,74.129,21.746,H,5,{deep:true,step:4.955,sides:[0,1,2]});
  for(const q of [-1,1])wing(s,27.752*q,-13.164,18.535,14.974,H-.122,5,{deep:true,sides:q===1?[1,2]:[1,2,3]});
  const e=setAxis(s,36.994,0,-PI/2);
  // Behind the east plaque, five bays turn the corner towards the north.
  const t=setAxis(e,5.249,0);
  t.block(0,.172,28.713,.322,-.589,20.374,5,0xc7d1d9,0xa6adaf,2);
  for(let j=0;j<=6;j++){
   const u=(j-3)*4.606;
   trim(t,u,9.972,.482,1.366,12.787,.852,shell);
   trim(t,u,1.374,.473,1.462,5.233,.971,plinth);
   trim(t,u,17.887,.484,.721,3.576,.913,edge);
   if(j===6)continue;
   const U=u+2.303;
   trim(t,U,10.04,.39,.096,19.218,.196,graphite);
   for(let k=0;k<4;k++){
    const y=k*H/5;
    trim(t,U,y+.264,.518,3.341,k?1.017:1.355,.667,k?shell:plinth);
    trim(t,U,y+2.881,.38,3.36,.091,.155,graphite);
    for(let a=1;a<=3;a++)trim(t,U,y+.76+.22*a,.859,3.425,.056,.084,steel)
   }
  }
  trim(t,0,16.644,.458,29.18,.751,1.218,edge);
  trim(t,0,4.125,.682,29.22,.546,1.097,plinth);
  s.box(34.419,9.562,12.408,6.742,20.47,8.701,shell);
  s.box(34.419,1.045,12.408,6.897,6.371,8.888,plinth);
  s.box(34.419,H-.12,12.411,9.471,.551,10.955,edge);
  s.box(34.419,H+.237,12.411,9.652,.204,11.168,white);
  s.box(34.419,H+.409,12.411,9.584,.161,11.084,0x607384);
  const corner=rectangle(34.419,12.411,9.546,11.09);
  s.belt(corner,rectangle(34.419,12.411,1.578,2.438),H+.484,H+2.686,0x586f7b);
  panes(s,33.949,17.328,6.926,.164,16.569,10,1.238,0xdceaf2);
  panes(setAxis(s,37.921,15.575,-PI/2),0,0,3.871,.164,16.569,10,1.306,0xcddae0);
  e.box(-11.533,10.532,1.037,6.014,12.367,1.614,0xe0ded4);
  e.box(-11.533,1.541,1.029,6.072,5.878,1.699,0x858382);
  e.box(-12.251,17.954,1.127,8.042,2.578,1.384,0xaaa9a5);
  e.box(-12.251,19.813,1.132,9.144,.536,3.711,white);
  stoneName(e,'田家炳楼',-11.525,15.019,1.873,1.377,true);
  entry(s,-.62,17.334,9.623);
  forecourt(s,-.62,18.481,13);
  // Short roofed links visible either side of the courtyard. The form
  // of the balustrades and exact height of the two decks are estimates.
  for(const x of [-27.644,24.146]){
   const link=setAxis(s,x,-26.533,PI*.5);
   const length=12.207,w=4.116,y=4.219,h=7.893;
   link.box(0,y-.167,0,length,.388,w+.478,0xbebfb9);
   link.box(0,y-.377,0,length,.148,w+.643,white);
   link.box(0,h-.101,0,length,.287,w+.659,0xc6c7c2);
   link.box(0,h+.09,0,length,.136,w+.914,white);
   link.box(0,h+.19,0,length,.102,w+.488,0x8b979d);
   for(let q of [-1,1]){
    const z=q*(w*.5-.113);
    for(let u of [-5.088,5.081]){
     link.box(u,3.316,z,.445,9.286,.473,0xc8c7be);
     link.box(u,.471,z,.561,1.113,.584,plinth)
    }
    for(let j=-3;j<=3;j++)trim(link,j*1.649,6.1,z,.083,3.634,.123,0x949c99);
    for(let j=0;j<68;j++)trim(link,(j-33.5)*.167,4.782,z,.034,1.097,.047,graphite);
    for(let y0 of [4.302,5.213,5.337])trim(link,0,y0,z,length,.075,.114,0x6b7478)
   }
   for(let i=-1;i<=1;i++)trim(link,3.414*i,3.741,0,.135,.053,1.835,0xf2ead8)
  }
  s.b.method='主楼转角、竖排楼名和窗间墙对照物理学院与教育基金会照片，南北楼之间两处连廊按俯视图估计。';
  for(const [x,z,r] of [[217,414,52],[228,415.3,58],[229.3,410.1,48],[227,429,71],[243,432,61]])planted.push([x+.34,z-.16,r,1])
 }
 function chemistry(s){
  archive(s,'化学化工楼','2012/0729/c18749a68736');
  if(s.b.id===637696077){
   wing(s,.077,-.325,56.748,19.138,19.485,5,{deep:true,hip:false});
   wing(s,-23.222,10.761,5.622,11.06,15.47,4,{sides:[0,1,3],hip:false});
   for(let q of [-1,1])s.block(q*29.644,-3.643,5.452,9.923,-2,21.689,5,0xe1e0da,0x8c9398,4);
   entry(setAxis(s,0,0,PI),1.565,10.941);
   return
  }
  // Both chemistry and materials overlook this street, but the exposed
  // stair tower is at the opposite end of the corner in the second group.
  wing(s,.082,3.937,54.771,19.648,19.278,5,{deep:true,hip:false,sides:[0,2,3]});
  wing(s,-19.541,-13.538,18.169,14.479,19.133,5,{hip:false,sides:[2,3]});
  wing(s,31.261,-4.996,8.101,13.613,18.883,5,{hip:false,sides:[2,3,0]});
  // The long wall in the construction office photograph crosses the seam
  // between the two mapped wings. Continue the masonry rhythm across it.
  const west=setAxis(s,-29.161,-5.172,PI/2),masonry=0xd7cfc2,skirt=0x716d6b;
  s.box(-28.43,9.009,-5.31,1.653,20.023,31.225,masonry);
  const wall=(x,y,z,w,h,d,c)=>trim(west,x,y,z,w,h,d,c);
  const panel=(x,y,z,w,h,c)=>elevationPanel(west,x,y,z,w,h,c);
  panel(0,-1.81,.102,31.735,6.024,skirt);
  panel(0,4.196,.107,31.735,12.131,masonry);
  panel(0,16.294,.115,31.735,3.031,0x394651);
  wall(0,9.112,-.245,31.731,19.801,.614,masonry);
  const N=10,bay=3.054;
  for(let i=0;i<=N;i++){
   const x=(i-N*.5)*bay;
   wall(x,1.634,.488,1.217,5.313,1.161,skirt);
   wall(x,10.174,.495,1.199,11.966,1.181,masonry);
   wall(x,17.612,.294,i===0||i===N?.816:.227,2.921,.572,0x817d76);
   if(i===N)break;
   const u=x+bay/2;
   for(let j=0;j<=4;j++){
    const attic=j===4,y=j===0?1.376:j*3.925+.717;
    const h=j===0?2.007:attic?2.576:3.052,w=j===0?1.17:attic?2.953:1.911;
    panel(u,y,.144,w,h,0x344651);
    for(let r of [-1,1])panel(u+r*w*.242,y+.092,.185,.462*w,h-.145,
     [0x49616c,0x435967,0x576e79,0x627680][(i+j+r+1)%4]);
    wall(u,y+h*.687,.246,w,.077,.112,graphite);
    wall(u,y+h*.477,.253,.059,h,.12,graphite);
    if(j===0||attic)continue;
    for(let k=0;k<3;k++)wall(u,y+.179+.327*k,.956,w+.097,k===2?.053:.033,.076,steel);
    for(let k of [-1,0,1])wall(u+k*.891,y+.367,.965,.039,.976,.041,steel)
   }
  }
  for(let j=1;j<=4;j++){
   wall(0,j*3.925+.317,.678,31.735,.879,1.013,j===1?skirt:masonry);
   wall(0,j*3.925-.044,1.071,31.789,.135,.213,j===1?graphite:edge)
  }
  s.box(-28.907,9.568,10.429,2.676,19.392,1.114,masonry);
  s.box(-28.907,1.277,10.529,2.698,5.869,1.127,skirt);
  trim(s,-28.923,16.087,11.084,2.796,.488,.306,edge);
  trim(s,-28.923,19.165,11.22,4.04,.49,1.321,edge);
  trim(s,-28.923,19.472,11.24,4.137,.175,1.388,white);
  wall(0,19.143,.998,32.412,.507,1.527,edge);
  wall(0,19.442,1.074,32.585,.161,1.632,white);
  wall(0,19.594,1.03,32.565,.143,1.556,0x717679);
  // A recessed glazed slot separates the lettered wall from the stair.
  const stair=tower(s,-14.45,11.351,8.177,8.455,20.351,{flat:true,lower:4.305,tint:masonry});
  for(let j=0;j<8;j++){
   for(let i=-1;i<=1;i++)elevationPanel(stair,i*1.326,4.373+j*1.85,4.871,1.257,1.763,
    [0x405668,0x537184,0x688799,0x455f71,0x7690a1][(j*2+i+1)%5])
  }
  panes(stair,-3.11,4.305,.636,4.17,20.277,9,.973);
  s.box(-24.125,8.894,13.254,7.219,17.365,4.012,masonry);
  s.box(-24.125,1.051,13.254,7.392,6.262,4.182,skirt);
  s.box(-24.125,4.062,13.312,7.451,.479,4.313,0x726f6b);
  s.box(-24.125,17.636,13.254,7.219,3.213,4.012,0xaea697);
  s.box(-24.125,19.186,13.311,9.839,.515,6.492,edge);
  s.box(-24.125,19.505,13.311,9.997,.166,6.635,white);
  s.box(-24.125,19.671,13.311,9.843,.192,6.534,graphite);
  s.box(-24.125,16.072,13.317,7.407,.365,4.115,edge);
  for(let j=0;j<3;j++){
   const y=5.283+j*3.925;
   elevationPanel(s,-21.169,y,15.317,1.243,2.051,graphite);
   elevationPanel(s,-21.169,y+.067,15.368,1.072,1.889,0x526c79);
   trim(s,-21.169,y+1.429,15.427,1.13,.051,.134,steel);
   trim(s,-21.169,y+2.151,15.468,1.372,.237,.556,edge)
  }
  panes(s,-19.459,14.842,2.01,4.254,18.927,7,1.042);
  const side=setAxis(s,-27.833,12.725,PI/2);
  panes(side,-.623,.101,2.657,4.242,18.766,8,1.115);
  trim(side,1.339,11.844,.222,2.64,14.949,.825,masonry);
  trim(side,1.339,16.108,.593,2.699,.329,.279,edge);
  trim(side,1.329,2.02,.245,2.731,4.587,.886,skirt);
  for(const [x,y,z] of [[-21.716,16.963,15.658],[-26.628,2.47,15.683]]){
   trim(s,x,y,z,1.056,.761,.636,0xbfb8a4);
   for(let i=-3;i<=3;i++)trim(s,x,y+i*.079,z+.358,.937,.028,.068,steel);
   for(let q of [-1,1])trim(s,x+q*.421,y-.426,z,.059,.069,.973,graphite)
  }
  trim(s,-20.119,10.133,15.267,.162,17.48,.176,0xb5aea3);
  stoneName(s,'化学化工楼',-24.453,14.008,15.363,1.339);

  entry(s,-4.785,15.185,6.811);
  forecourt(s,-4.785,21.524,15.267);
  for(const [x,z] of [[-72,-249],[-88,-239]])planted.push([x-1.21,z+.325,63,1])
 }
 function materials(s){
  if(s.b.id===300030307){
   archive(s,'材料化工教学科研楼','2013/0805/c18749a68739');
   const kit={deep:true,hip:false,tint:0xe3e2e1,step:4.455};
   wing(s,0,-21.335,56,18.584,19.756,5,kit);
   wing(s,-22.168,-3.96,17.577,15.33,19.441,5,{...kit,sides:[0,1,3]});
   wing(s,24.832,-3.842,17.902,18.876,19.505,5,{...kit,sides:[0,1,3]});
   wing(s,-2.247,21.337,56.521,18.581,19.559,5,kit);
   s.block(-23.464,8.272,6.06,10.697,-2.144,21.51,5,0xdfe3e4,0xc2c3b9,4);
   panes(s,21.26,31.894,9.615,.76,16.494,8);
   entry(s,21.26,32.432,6.524);
   return
  }
  archive(s,'材料楼','2012/0729/c18749a68737');
  if(s.b.id===300030322){
   wing(s,1.318,-3.089,55.611,20.722,19.674,5,{deep:true});
   wing(s,-17.909,14.788,17.756,14.404,19.403,5,{deep:true,sides:[0,1,3]});
   s.block(32.387,-7.153,6.721,14.44,-2.046,21.44,5,0xcdd3d8,0x737f81,4);
   entry(setAxis(s,0,0,PI),1.178,14.913);
   return
  }
  wing(s,-5.23,4.492,61.855,17.779,19.882,5,{deep:true});
  wing(s,17.28,-11.156,17.263,14.039,19.552,5,{deep:true,sides:[1,2,3]});
  tower(s,11.373,10.862,8.974,9.476,20.973,{flat:true,lower:4.235});
  s.box(21.327,10.226,12.481,6.566,19.045,4.233,shell);
  s.box(21.327,1.573,12.481,6.684,5.675,4.395,plinth);
  s.box(21.327,18.192,12.481,6.743,3.267,4.454,0xb6afa5);
  s.box(21.327,16.322,12.481,6.937,.452,4.41,edge);
  s.box(21.327,19.927,12.481,9.134,.492,6.851,white);
  panes(s,17.125,13.963,1.874,4.324,18.928,7,1.01);
  stoneName(s,'材料楼',21.217,13.944,14.627,1.394);
  entry(s,.759,14.715,8.81);
  forecourt(s,.759,20.544,11.62);
  planted.push([58.4,-251.64,57,1],[69.6,-254.842,62,1])
 }

 // Fronts of the computer science and software group on the main avenue.
 // Keep the game's two POIs distinct and retain their north/south order.
 function jinzhi(s){
  info(s,'金智楼 · 东南大学教育基金会','https://seuef.seu.edu.cn/1005/list.htm');
  // Long wing, glazed return and tower as seen from the inner ring.
  // Work in north-facing coordinates. Keep the west-facing entrance.
  const n=setAxis(s,0,0,PI),tint=0xd8d8d4;
  wing(n,-20.448,2.216,40.617,23.796,19.726,5,{tint,step:4.98,rise:3.657,sides:[1,2,3]});
  // Two single-window bays frame six wide recessed ones.
  const z=14.118;
  function draw(x,y,w,h,c,d=.612,p=.31){trim(n,x,y,z+p,w,h,d,c)}
  draw(-20.448,2.128,40.86,4.384,0x999895,.12,.046);
  for(let i=0;i<8;i++){
   const x=-20.448+(i-3.5)*4.917;
   // Narrow bays at the corners and full-width central lights.
   const W=i===0||i===7?1.564:3.613;
   for(let j=0;j<5;j++){
    const y=2.167+j*3.913;
    const X=i>0&&i<7;
    draw(x,y,W,2.491,j===4?0x476277:0x668496,.216,.244);
    if(X){
     draw(x-.71,y-.361,1.216,1.553,(j+i)%3?0x537087:0x304656,.092,.384);
     draw(x+.667,y-.369,1.151,1.516,(j+i)%4?0x789095:0x435e70,.082,.387);
     draw(x,y+.731,2.919,.481,0x415969,.054,.392);
    }
    draw(x,y-.958,W,.08,0x40474c,.092,.468);
    draw(x,y+.504,W,.103,0x343d47,.097,.475);
    for(const dx of X?[-1.131,0,1.131]:[0])draw(x+dx,y,.083,2.521,0x39434b,.109,.475);
    if(j<4&&j>0){
     draw(x,y-1.253,W+.043,.114,0x9b9e98,.395,.649);
     if(X&&(j+i)%3===0){
      draw(x-.618,y-1.022,1.017,.45,0xbdc2bd,.514,.765);
      for(let k=0;k<4;k++)draw(x-.618,y-1.173+k*.095,.728,.037,0x666e6f,.062,1.033)
     }
    }
    draw(x,y-1.293,W+.179,.129,edge,.246,.431)
   }
   draw(x,10.161,W+.345,.174,0xb7b4ac,.249,.556)
  }
  for(let j=1;j<=4;j++)draw(-20.448,j*3.913+.183,40.747,1.346,j===1?plinth:tint,.649,.311);
  for(let i=0;i<=8;i++){
   const x=-20.448+(i-4)*4.917,c=i===1||i===7?1.916:1.291;
   draw(x,2.024,c+.035,4.983,plinth,.928,.4);
   draw(x,10.264,c,11.991,tint,.961,.522);
   draw(x,17.624,.759,3.833,0xb9b9b1,.768,.328)
  }
  draw(-20.448,16.128,41.016,.525,edge,.87,.53);
  draw(-20.448,16.489,41.128,.183,white,1.183,.509);
  for(const x of [-39.832,-1.06])draw(x,12.118,1.892,15.246,tint,.917,.579);
  // Light curtain wall recessed between the masonry bays and the tower.
  wing(n,6.371,1.249,13.831,21.463,19.014,5,{tint,step:4.752,sides:[0,2],rise:1.629});
  panes(n,6.433,13.097,12.935,.185,15.807,10,1.27,0xc0e0ec);
  for(let j=0;j<10;j++)for(let k=0;k<10;k++){
   const y=.95+j*1.56;
   trim(n,6.433+(k-4.5)*1.2935,y,13.397,1.187,1.434,.035,
    j>2&&j<8?[0x7a939b,0x8ba7ae,0x98b1b5,0x77909c][(j*7+k*3)%4]:0x617988)
  }
  trim(n,6.433,16.008,13.172,13.749,.367,1.487,edge);
  for(const q of [-1,1])trim(n,6.433+q*6.444,8.219,13.454,.267,15.736,.446,0x59616a);
  // The tower projects past the adjacent name wall. Pitched eaves cap a
  // shorter perpendicular range that turns towards the electrical lab.
  wing(n,24.312,-6.337,19.622,33.066,18.516,5,{tint,step:4.196,sides:[1,2,3],hip:false});
  const r=setAxis(n,24.312,-6.337,PI/2);
  r.belt(rectangle(0,0,35.297,21.873),rectangle(0,0,17.153,.782),18.996,21.134,0x4c6073);
  r.box(0,21.159,0,17.254,.182,.883,0x778792);
  n.box(26.212,9.411,10.622,16.092,18.219,1.743,tint);
  n.box(26.212,1.794,10.697,16.199,4.997,1.758,plinth);
  tower(n,17.668,10.648,9.507,10.093,21.912,{tint:0xd1d1cb,stair:true,height:2.916});
  stoneName(n,'金智楼',28.113,15.012,11.529,1.389,true);
  const w=setAxis(s,-34.294,4.612,PI/2);
  entry(w,1.262,.948,8.579);forecourt(w,1.252,9.328,11.736);
  courtBridge(s,false);
  s.b.h=28.283;s.b.y=s.base+s.b.h;
  s.b.method='蓝灰屋面、窗间墙和角塔参照基金会照片。连廊高度、内庭铺装及背立面按外观估计。';
 }
 function computing(s){
  const south=s.b.id===299961609;
  archive(s,south?'南侧楼群与中轴线':'计算机楼','2012/0518/c18749a'+(south?68725:68728));
  if(south){
   wing(s,2.457,1.475,62.719,20.85,18.887,5,{step:4.38,rise:3.42});
   wing(s,-23.765,-3.154,19.647,26.722,18.749,5,{sides:[1,2]});
   panes(s,-23.25,13.129,11.746,.532,15.937,9);
   const corner=setAxis(s,-32.28,4.21,PI/2);
   panes(corner,0,2.334,10.579,1.156,15.809,8);
   s.box(32.486,9.622,6.729,6.169,19.447,11.042,shell);
   s.box(32.486,1.365,6.729,6.229,5.18,11.132,plinth);
   tower(s,34.657,-4.714,8.624,9.741,19.706,{turn:-PI/2,height:2.7});
   stoneName(s,'软件楼',32.413,13.827,12.296,1.188);
   entry(s,-22.87,13.552,8.436);
   return
  }
  // In the CSE photograph the name wall precedes the stair tower.
  // The glazed entrance and six deep window bays follow to its right.
  const n=setAxis(s,0,0,PI),tint=0xdedfd9,base=0x898987;
  wing(n,17.493,3.049,34.807,21.781,19.857,5,{tint,ground:base,step:4.967,rise:3.386,sides:[1,2,3]});
  const at=(x,y,w,h,c=tint,d=.63,p=.247)=>trim(n,x,y,13.947+p,w,h,d,c);
  at(17.519,2.054,34.883,4.039,base,.137,.046);
  at(17.519,4.117,35.076,1.294,base,.875,.32);
  at(17.519,4.147,35.142,.241,0xb1b2ab,1.173,.428);
  at(17.519,16.038,35,.658,edge,1.024,.365);
  at(17.519,16.4,35.091,.124,white,1.13,.468);
  for(let j=1;j<=3;j++)at(17.482,4.144+j*3.876,34.791,1.325,tint,.78,.376);
  for(let i=0;i<8;i++){
   const x=17.514+(i-3.5)*4.225,narrow=i===7||i===0;
   const w=narrow?1.528:2.969;
   for(let j=0;j<5;j++){
    const y=2.064+j*3.933;
    at(x,y,j===4?3.562:w,j===4?2.999:2.473,j===4?0x364b58:0x617987,.106,.149);
    const d=j===4?3.518:w;
    for(let k=0;k<(narrow?2:3);k++){
     const dx=d/(narrow?2:3);
     at(x-d*.5+dx*(k+.5),y-.268,dx-.067,1.756,
      [0x668393,0x455d6a,0x91a7af,0x546772][(i*17+k*5+j*27)%4],.071,.249);
     if(k)at(x-d*.5+dx*k,y,.091,2.439,0x35454b,.147,.301)
    }
    at(x,y+.527,d,.093,graphite,.134,.32);
    at(x,y-1.16,d+.241,.111,edge,.53,.42);
    at(x,y+.837,d,.063,0x324956,.103,.329)
   }
  }
  for(let i=0;i<=8;i++){
   const x=17.514+(i-4)*4.225,wide=i===1||i===7?2.079:1.45;
   at(x,2.113,wide,4.522,base,.951,.462);
   at(x,10.041,wide-.14,11.988,tint,1.157,.434);
   at(x,17.978,.584,3.338,0xb8bab9,.813,.241)
  }
  for(const x of [1.205,33.749])at(x,12.094,1.967,15.417,tint,.916,.5);
  wing(n,-5.009,2.131,11.84,20.09,19.35,5,{tint,ground:base,sides:[2],rise:1.586});
  // Continuous glazing from the canopy to the upper band. Keep the
  // light subdivision finer here than in the stair tower above it.
  panes(n,-5.612,12.574,12.187,3.008,16.016,8,1.337,0xc3e2ef);
  for(let i=0;i<9;i++)for(let j=0;j<8;j++){
   trim(n,-5.612+(i-4)*1.354,3.824+j*1.626,12.867,1.281,1.509,.04,
    [0x88a4b0,0x95afb8,0x7698a6,0x809ba6,0x618596][(i*7+j*3)%5])
  }
  for(let i=0;i<8;i++)trim(n,-5.612,4.026+i*1.626,12.986,12.107,.051,.107,0x4c626d);
  for(const q of [-1,1])trim(n,-5.612+q*6.024,17.796,12.643,.606,3.523,1.164,tint);
  entry(n,-5.891,12.747,8.478);
  for(const x of [-11.428,.164])trim(n,x,9.772,12.942,.152,13.032,.204,0x5b727d);
  trim(n,-5.485,16.206,12.809,12.71,.257,1.277,edge);
  const main=wing(n,-20.335,-5.671,20.781,31.893,18.988,5,{tint,ground:base,hip:false,sides:[1,2,3],step:3.239});
  const r=setAxis(main,0,0,PI/2);
  r.belt(rectangle(0,0,34.131,22.974),rectangle(0,0,16.98,.615),19.386,21.638,0x4b6375);
  r.box(0,21.715,0,17.181,.173,.836,0x6f818b);
  n.box(-25.298,9.876,10.443,11.371,18.403,1.461,tint);
  n.box(-25.298,1.747,10.541,11.388,4.997,1.393,base);
  for(let j=0;j<5;j++){
   const y=2.072+j*3.789;
   trim(n,-21.457,y,11.253,1.754,2.356,.146,0x4f6876);
   for(let u of [-.735,.111,.715])trim(n,-21.457+u,y,11.354,.072,2.471,.079,graphite);
   trim(n,-21.457,y-.061,11.376,1.859,.085,.08,graphite)
  }
  tower(n,-15.817,9.714,9.039,9.908,21.935,{tint:0xd4d6d4,stair:true,height:2.917});
  stoneName(n,'计算机楼',-26.119,14.56,11.258,1.314);
  const out=setAxis(s,31.052,0,-PI/2);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
   const u=8.733-3.175*i,y=2.348+j*3.86;
   if(j&&i&&i!==3)continue;
   trim(out,u,y,.808,.823,.537,.441,0xbac0ba);
   for(let k=-1;k<=1;k++)trim(out,u,y+.099*k,1.041,.646,.041,.08,0x646f70)
  }
  s.block(-37.092,1.224,4.373,14.256,-1.416,20.95,5,0xc6dee5,0x819091,2);
  const corner=setAxis(s,-39.34,.518,PI/2);
  panes(corner,0,.117,13.562,.353,18.933,11,1.328,0xb5d5e1);
  courtBridge(s,true);
  s.b.h=28.305;s.b.y=s.base+s.b.h;
  s.b.method='位置沿用校园地图。楼名、玻璃入口及楼梯塔参照计算机学院照片，楼高、内庭和连接部位按外观估计。'
 }
 // South face of the electrical lab, across the planted axis. Use the
 // mirrored silhouette visible from the gate and keep the northern plot free.
 function electrical(s){
  archive(s,'中轴线 · 东侧实验楼','2012/0518/c18749a68725');
  wing(s,-.231,-.45,66.417,22.73,19.112,5,{step:4.762,rise:3.44});
  panes(s,27.644,12.33,10.753,.213,15.761,8);
  const corner=setAxis(s,35.443,-2.648,-PI/2);
  panes(corner,0,1.787,18.558,1.115,15.679,8);
  s.block(34.582,-2.619,4.714,18.385,-2.37,21.108,5,0xd5e1e3,0x647588,2);
  for(const q of [-1,1])s.box(36.94,9.04,-2.648+q*9.374,.886,19.706,.893,shell);
  s.box(-30.885,9.223,7.408,6.458,19.884,9.812,shell);
  s.box(-30.885,1.988,7.408,6.603,4.214,9.912,plinth);
  tower(s,-34.294,-4.953,9.349,9.996,19.716,{turn:PI/2,height:2.73});
  entry(s,25.641,12.88,8.947)
 }
 function machine(s){
  // The courtyards on this side of campus have a dark stone base, a second
  // glazed storey above the entrance and a deep, square-section canopy.
  const north=s.b.id===300010625,workshop=s.b.id===300010617;
  info(s,'机械工程学院 · 入口细部','https://me.seu.edu.cn/');
  const options={tint:0xe1ded5,ground:0x717679,step:4.476,hip:!workshop,rise:2.632};
  if(workshop){
   wing(s,-4.222,-23.782,68.441,15.957,16.454,4,options);
   wing(s,-4.158,22.084,70.975,16.382,16.264,4,options);
   wing(s,19.971,-.666,20.354,30.365,16.183,4,{...options,sides:[1,3]});
   panes(s,-26.163,31.854,13.784,.692,13.615,6);
   entry(s,-25.617,32.362,9.781);
   return
  }
  const w=north?80.258:83.24,d=north?22.107:23.972,h=north?18.788:17.637;
  wing(s,0,0,w,d,h,north?5:4,options);
  const f=setAxis(s,0,0,north?PI:0),Z=d*.5+1.42;
  panes(f,-2.12,Z,17.995,.208,h-.762,9,1.47,0xbccdda);
  for(const q of [-1,1]){
   f.box(-2.12+q*9.39,h*.46,Z,1.611,h-.973,1.568,0xb8b9b9);
   f.box(q*(w*.5-2.05),h*.5,Z-.53,4.242,h+.15,1.18,0xcecdc5);
   const end=setAxis(f,w*.5*q,0,-q*PI/2);
   panes(end,0,1.243,6.715,.84,h-1.33,9,1.158);
   end.box(0,h-1.145,1.082,7.074,.477,2.133,edge)
  }
  entry(f,-2.12,Z+.603,9.626);
  f.box(-1.132,5.087,Z+2.244,23.681,1.447,5.713,0xb4babc);
  for(let i=-4;i<=4;i++)trim(f,i*2.424-1.131,4.271,Z+2.358,.163,.191,5.416,steel);
  for(const q of [-1,1])f.box(-1.132+q*11.091,1.538,Z+4.751,.975,5.917,.976,0xbcbfc0);
  if(!north){
   f.box(6.601,2.126,Z+1.072,7.137,4.643,.274,0x485459);
   f.sign('机械工程学院',6.581,3.162,Z+1.236,6.37,.984,'#f4f4f1');
   f.sign('SCHOOL OF MECHANICAL ENGINEERING',6.543,2.613,Z+1.236,6.781,.324,'#eef2f2')
  }
 }
 function training(s){
  info(s,'工培中心 · 东南大学材料学院校园风光','https://smse.seu.edu.cn/_t637/xyfg/listm.htm');
  wing(s,-3.227,-26.776,71.598,24.941,18.533,5,{deep:true});
  wing(s,-2.63,25.537,66.789,26.246,12.966,3,{step:5.04});
  wing(s,26.261,-1.336,14.538,25.113,16.764,4,{sides:[1,3]});
  const f=setAxis(s,-39.23,-26.37,PI/2);
  f.box(1.42,8.546,.05,15.612,19.316,1.887,shell);
  f.box(1.42,1.131,.11,15.741,5.376,2.014,plinth);
  f.box(3.756,9.946,.946,6.612,20.896,2.584,0xe5e0d4);
  f.box(3.756,1.288,1.036,6.68,5.538,2.536,0x848785);
  for(const x of [-1.154,5.303])panes(f,x,x>0?2.131:1.176,1.105,4.62,16.173,3);
  f.box(3.756,18.613,.872,6.789,3.167,2.829,0x778589);
  f.box(3.756,20.313,-.337,9.662,.488,7.135,white);
  f.box(3.756,20.59,-.337,9.767,.133,7.206,0x68777d);
  stoneName(f,'工培中心',2.799,14.63,2.261,1.466);
  tower(s,26.351,-13.126,7.119,8.106,18.261,{turn:PI/2});
  const low=setAxis(s,-36.454,24.864,PI/2);
  low.box(0,12.884,.314,27.224,.457,3.687,edge);
  low.box(0,13.164,.305,27.388,.17,3.918,white);
  panes(low,-2.834,1.421,9.27,.571,9.737,5);
  entry(low,-2.834,1.976);
  entry(s,-18.321,-13.204,8.21);
  forecourt(f,1.278,5.825,10.913)
 }


 function transport(s){
  archive(s,'土木交通实验楼','2012/0729/c18749a68738');
  // The long northern laboratory front looks towards the seven metre road.
  // Its pale stair, dark piers and glazed entrance alternate in elevation.
  const dark=0x686a6c,post=0x9a9a98;
  const t=setAxis(s,0,0,PI);
  wing(t,-.232,.19,96.054,70.421,16.134,4,{hip:false,sides:[1,2,3],step:5.844,tint:0xcacac6});
  const Z=35.624;
  const left=setAxis(t,-40.026,Z);
  panes(left,0,.428,16.937,.143,14.673,9,1.538,0xc1d9e3);
  left.box(0,14.894,1.039,18.083,.513,3.11,steel);
  entry(left,1.472,1.007,9.718,.23);
  const stair=setAxis(t,-28.431,Z);
  stair.box(0,7.389,1.786,8.946,19.174,3.971,0xc9c5bd);
  stair.box(0,16.982,1.76,9.102,.312,4.149,0x9d9e9b);
  panes(stair,2.429,3.632,1.691,1.347,14.437,4,1.71);
  stoneName(stair,'土木交通实验楼',-.964,14.111,3.799,1.432);
  for(let v=0;v<3;v++){
   const a=setAxis(t,-14.452+v*24.319,Z);
   a.box(0,8.26,.803,18.768,16.655,1.665,dark);
   for(let k=0;k<5;k++){
    const x=3.371*(k-2);
    panes(a,x,1.494,2.347,.431,15.084,4,1.24,0x9dafbf);
    for(let l=1;l<4;l++)trim(a,x,l*3.534+.434,1.847,2.38,.984,.304,post);
    trim(a,x,8.236,1.866,.173,14.059,.36,dark)
   }
   for(let k=-2;k<=3;k++)trim(a,(k-.5)*3.371,8.265,1.827,.792,15.852,.731,0x777675);
   if(v<2){
    panes(a,12.136,1.443,5.621,.521,15.19,9,1.678);
    a.box(12.184,15.471,1.464,5.763,.283,1.552,steel)
   }
   for(const q of [-1,1])roofUnit(a,4.87*q,-5.34,16.805)
  }
  t.block(45.217,3.231,8.342,47.385,-1.783,18.115,4,0xd3d2cb,0x898e8d,4);
  t.block(-47.738,-.224,6.091,67.739,-2.445,17.075,3,0xc9c9c8,steel,2);
  t.box(0,15.754,Z+.26,96.75,.454,1.657,0xa5a5a1);
  for(let k=0;k<4;k++){
   const x=-35+k*23.489;
   t.block(x,-3.218,14.679,44.248,16.339,.952,0,0x909596,0xc0c6c7);
   for(let v=0;v<11;v++)trim(t,x,17.319,v*3.916-22.793,14.849,.162,.114,steel)
  }
 }
 function arts(s,wide,depth,eco){
  if(eco){
   archive(s,'经管院','2012/0729/c18749a68735');
   const opt={tint:0xd2cdc1,hip:false,deep:true};
   wing(s,-3.91,-22.93,56.42,17.69,19.62,5,opt);
   wing(s,-1.23,21.73,65.27,17.64,19.78,5,opt);
   wing(s,17.95,-.61,12.4,27.68,19.46,5,{...opt,sides:[1,3]});
   const t=setAxis(s,20.914,.047,-PI/2);
   for(let side of [-1,1]){
    const x=side*22.346,z=side<0?8.347:2.622;
    const block=tower(t,x,z,9.982,9.051,20.311,{lower:4.235,flat:true,tint:0xc4c0ba});
    block.box(0,21.72,4.321,9.972,2.754,.42,0x867f78);
    if(side===-1)stoneName(block,'经管楼',-3.742,16.787,4.576,1.462)
   }
   panes(s,20.236,31.787,6.869,4.156,16.138,7);
   entry(s,14.168,32.414);
   forecourt(s,14.168,37.84,10.489);
   return
  }
  const tag=({300030306:'A',300030321:'B',300030302:'C'})[s.b.id];
  archive(s,'文科楼 '+tag,'2012/0729/c18749a68734');
  const h=tag==='A'?19.413:18.631;
  // The older data counted only the main teaching floors. The photographs
  // also show a dark plinth and a recessed glazed storey below the eaves.
  s.b.h=h+2.04;s.b.y=s.base+s.b.h;s.b.l=5;
  wing(s,0,0,wide,depth,h,5,{deep:true,step:4.282});
  const x=-wide/2+3.962,z=depth/2-3.718;
  tower(s,x,z,8.828,9.928,h+1.247,{turn:PI/2,lower:4.128});
  const q=x+10.469;
  panes(s,q,z+5.384,11.379,4.072,h-2.714,8,1.371,0xd5e5ee);
  s.box(q,4.141,z+5.123,11.569,.227,1.116,steel);
  s.box(x,10.022,z+5.119,8.836,12.018,.639,0xd7d4cb);
  s.box(x,2.028,z+5.057,8.883,4.423,.756,plinth);
  for(const u of [x+.124,x+3.07]){
   panes(s,u,z+5.28,1.443,4.481,19.053,4);
   for(let j=1;j<=3;j++)trim(s,u,4.603+j*3.681,z+5.664,1.521,1.145,.223,shell)
  }
  stoneName(s,'文科楼',x-2.751,16.098,z+5.469,1.042);
  stoneName(s,tag+'座',x-2.751,10.542,z+5.469,1.129);
  entry(s,q,z+5.971,8.326,.489);
  const path=height(...s.pt(q,z+10.215))-s.base;
  for(const side of [-1,1]){
   const X=q+side*4.351;
   brace(s,[X,path+1.464,z+8.352],[X,path+.974,z+10.572],.055,steel);
   for(const dz of [8.497,10.383])s.post(X,path+.712,z+dz,.046,dz>9?.668:1.374,steel)
  }
 }
 function artsLink(s){
  archive(s,'文科楼群 · 连廊','2012/0729/c18749a68732');
  const len=s.b.id===1056927539?26.18:23.475;
  s.b.h=15.952;s.b.l=4;s.b.y=s.base+s.b.h;
  // Two open levels over the same clear path as the photographed court.
  for(const y of [7.864,11.865,15.893]){
   deckSlab(s,0,0,6.158,len+.441,y,.596,shell);
   if(y>13)continue;
   for(const q of [-1,1]){
    for(let i=0;i<4;i++)trim(s,3.028*q,y+.287+i*.241,0,.063,.068,len,graphite);
    for(let j=0;j<=16;j++)trim(s,3.024*q,y+.515,len*(j/16-.5),.079,1.052,.079,graphite)
   }
  }
  for(let x of [-2.637,2.637])for(let z of [-.47,-.162,.162,.47])s.box(x,7.206,z*len,.542,17.124,.585,edge)
 }


 // The angled concave corner in the outline faces the approach road
 // between two guest wings. Lobby and guestrooms are exterior details only.
 function inn(s){
  info(s,'九龙湖宾馆 · 入口实景','https://www.trip.com/hotels/nanjing-hotel-detail-1633071/jiulonghu-hotel/');
  const buff=0xb69f86,stone=0xd2bda0,steel=0x6a6d71,trimColor=0x96816b;
  const strips=[];
  function light(t,x,y,z,w,h,d){strips.push([...t.v(x,y,z),w,h,d,0xffffff,-t.angle])}
  function rooms(t,w,d,h,n){
   t.block(0,0,w,d,-2.384,2.391,0,trimColor,null);
   t.block(0,0,w,d,.003,h,n,0xb1c7e1,0x979088,2);
   const dy=h/n;
   for(let k=0;k<4;k++){
    const a=setAxis(t,0,0,k*PI*.5),W=k%2?d:w,Z=(k%2?w:d)/2;
    const m=Math.max(2,Math.round(W/4.326));
    for(let j=0;j<=m;j++){
     const x=W*(j/m-.5);
     trim(a,x,h*.498,Z+.336,.879,h+.229,.858,stone);
     if(j===m)continue;
     const X=x+W*.5/m;
     trim(a,X,h*.491,Z+.142,.117,h,.174,steel);
     light(a,x+.314,h/2,Z+.775,.051,h-.724,.057)
    }
    for(let j=0;j<n;j++){
     const y=j*dy;
     trim(a,0,y+.317,Z+.162,W+.263,.858,.596,buff);
     trim(a,0,y+.839,Z+.216,W+.346,.176,.687,trimColor);
     trim(a,0,y+dy*.778,Z+.12,W,.091,.177,steel);
     light(a,0,y+.733,Z+.592,W-.137,.09,.086)
    }
    trim(a,0,h+.132,Z+.117,W+.238,.626,.783,stone);
    light(a,0,h+.441,Z+.466,W+.332,.131,.118)
   }
   for(let u of [-1,1])for(let v of [-1,1]){
    t.box(u*(w*.5-.364),h*.5,v*(d*.5-.367),2.17,h+1.555,2.18,stone)
   }
   t.box(0,h+.252,0,w+1.881,.535,d+1.88,buff);
   t.box(0,h+.501,0,w+1.98,.156,d+1.981,stone)
  }
  rooms(setAxis(s,-27.912,17.565),38.694,16.873,18.672,5);
  rooms(setAxis(s,12.351,-16.061),55.77,17.123,18.736,5);
  rooms(setAxis(s,34.728,8.13,-PI/2),30.103,12.381,17.944,5);
  // Twin terracotta strips on the north wing and the small skylight
  // above the reception hall. The air view does not show inside.
  const top=setAxis(s,12.62,-16.267);
  for(let q of [-1,1]){
   top.box(0,19.655,4.432*q,50.454,.468,8.14,0xa76254);
   top.box(0,19.931,4.432*q,50.289,.101,8.071,0xbc7762);
   for(let i=-25;i<=25;i++)trim(top,i*.979,20.014,4.432*q,.048,.07,7.976,0xd1967d)
  }
  top.box(0,19.792,0,50.635,.275,.284,0x6b5148);
  for(let q of [1,-1]){
   const at=24.82*q;
   top.box(at,19.469,0,.254,1.244,16.531,0xc6ad99);
   roofUnit(s,34.332,7.465+q*8.645,18.732);
   roofUnit(s,-16.45+q*3.931,17.081,19.462)
  }
  s.block(-4.457,.23,40.414,14.946,-2,19.467,5,0xb2c5dd,0x9b978e,2);
  s.block(21.573,0,13.934,15.284,-2,19.764,5,0xc2cacc,0xa3a1a1,2);
  s.block(-12.699,9.793,33.646,8.441,-2,18.941,4,0xbbd3dd,0xa4a09c,2);
  const a=setAxis(s,-19.66,5.366,PI*.75),arc=(t,r)=>[r*Math.sin(t),r*Math.cos(t)];
  const shape=(r,n=25)=>[[-12.223,-3.996],[12.223,-3.996],...Array.from({length:n},(_,i)=>arc(.768-1.536*i/(n-1),r))];
  const base=height(...a.pt(0,20.395))-a.base+.782;
  const p=shape(16.522);
  a.mass(p,-2.462,12.237,0,0x7d7167,trimColor);
  a.belt(shape(17.214),shape(17.214),8.957,10.618,buff);
  a.cap(shape(17.216),10.618,0x898683);
  a.block(0,.071,9.647,11.731,9.452,10.279,3,0xb6cadb,0x8d9199,2);
  for(let i=-2;i<=2;i++)trim(a,i*2.179,15.102,5.976,.208,9.56,.36,buff);
  const cap=setAxis(a,0,9.642);
  cap.band(0,0,2.961,2.854,10.61,11.127,0x919392,20);
  const pane=[[2.854,11.131],[2.467,12.029],[1.421,12.667],[.185,12.981]];
  for(let j=0;j<3;j++){
   const [r,h]=pane[j],[R,H]=pane[j+1];
   cap.band(0,0,r,R,h,H,0x7caabd,20);
   for(let i=0;i<20;i++){
    const c=Math.cos(i*PI*.1),u=Math.sin(i*PI*.1);
    brace(cap,[r*c,h,r*u],[R*c,H,R*u],.041,0xc1ccce,5)
   }
  }
  cap.box(0,12.993,0,.401,.114,.401,0x919e9e);
  // Fanned transoms, glass panels and curved stone lintel with raised letters.
  for(let i=-12;i<12;i++){
   const theta=(i+.5)*.064,seg=setAxis(a,0,0,-theta),side=Math.abs(theta)>.615;
   const R=16.729;
   if(side)seg.box(0,4.187,R,1.17,10.298,.972,stone);
   else{
    seg.block(0,R,1.092,.182,.152,8.961,2,0xd1ddeb,steel,2);
    trim(seg,-.537,4.742,R+.137,.057,8.925,.184,steel);
    for(let r=1;r<4;r++)trim(seg,0,2.24*r,R+.164,1.09,.067,.151,graphite)
   }
   for(let j=1;j<4;j++)trim(seg,0,8.774+.469*j,17.212,1.135,.026,.034,trimColor);
   light(seg,0,10.543,17.224,1.141,.104,.082)
  }
  for(let q of [-1,1]){
   for(let step of [.251,.596]){
    const c=setAxis(a,0,0,-q*step);
    c.box(0,4.338,17.138,.873,9.663,.833,stone);
    light(c,.393,5.251,17.589,.071,7.451,.032);
    for(let j=0;j<10;j++)trim(c,0,1.135+.844*j,17.581,.876,.034,.043,0x927e68)
   }
   const f=setAxis(a,0,0,-q*.429);
   lobby(f,0,17.019,base,2.484,1,steel,0x455868,3.108)
  }
  for(let i=-2;i<=2;i++){
   const f=setAxis(a,0,0,-i*.198);
   f.sign('九龙湖宾馆'[i+2],0,9.832,17.283,1.98,1.833,'#ef3a29')
  }
  lobby(a,0,17.172,base,5.776,3,steel,0x354656,3.139);
  // Six short fan-shaped steps give way to the same clear door approach.
  for(let i=5;i>=0;i--){
   const r=18.487+i*.381,top=base-i*.133;
   const p=[[-10.35,11.814],[10.35,11.814],...Array.from({length:21},(_,j)=>arc((1-j*.1)*.681,r))];
   a.belt(p,p,top-.883,top,0xa99c8e);a.cap(p,top,0xd2c5b6);
   addShape(p.map(q=>a.pt(...q)),a.base+top-.883,a.base+top,()=>a.base+top)
  }
  for(let j=-5;j<=5;j++){
   a.box(1.083*j,4.53,19.546,.124,.177,5.839,steel);
   if(j<5)a.box((j+.5)*1.083,4.644,19.494,1.035,.049,5.827,0x788e96)
  }
  for(let i=0;i<=4;i++)a.box(0,4.528,16.78+i*1.419,11.047,.163,.141,steel);
  for(const q of [-1,1]){
   for(const r of [2.731,4.463])brace(a,[q*3.971,5.992,16.995],[q*r,4.621,22.411],.049,steel);
   const c=setAxis(a,0,0,-q*.638);
   brace(c,[0,base+1.04,17.828],[0,base+.264,20.723],.056,steel);
   for(const z of [18.181,19.306,20.492])c.post(0,base+.329-(z-18.181)*.265,z,.048,1.136,steel)
  }
  light(a,0,4.575,22.514,11.093,.093,.045);
  const mat=new T.MeshLambertMaterial({color:0xcab595,emissive:0xff9e2b});
  const line=instances(strips,new T.BoxGeometry(),mat,false);
  line.name='九龙湖宾馆 · 檐下灯带';
  line.onBeforeRender=()=>{mat.emissiveIntensity=lights==='night'?2.56:lights==='gold'?.526:0}
 }


 const families={
  300010601:physics,300010619:physics,637696077:chemistry,637696078:chemistry,
  300030307:materials,300030322:materials,637696079:materials,
  299961609:computing,299961623:computing,299961597:electrical,299961621:jinzhi,
  300010604:machine,300010625:machine,300010617:machine,300010611:training,
  300030330:inn,300030305:transport,1056927539:artsLink,1056927540:artsLink
 };
 function build(b,site){
  const f=families[b.id];if(!f)return false;
  f(site(-.062));return true
 }
 return {build,arts,closeCourt,courtPlanting}
})();
