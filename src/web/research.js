'use strict';
// North and south laboratory groups at Jiulonghu. The window colour is
// laid out as panels to keep the patterned facades cheap to render.
function elevationPanel(t,x,y,z,w,h,col){
 t.tops.quad(t.v(x-w/2,y,z),t.v(x+w/2,y,z),t.v(x+w/2,y+h,z),t.v(x-w/2,y+h,z),col,1,1,t.i)
}
// Green panels on the biomedical tower and a pale, punched skin on the energy buildings.
function labElevation(t,w,d,lo,H,n,theme){
 const bio=theme==='bio',rise=H-lo,floor=rise/n;
 const frame=bio?0x293b4e:0xdee0db;
 const inner=bio?0x44526a:0xc0c8ca;
 t.block(0,0,w,d,lo,rise,n,bio?0x96bce5:0xf2f4f6,0x89979e,2);
 if(lo>0)t.cap(rectangle(0,0,w,d),lo-.023,0xd3d2cf);
 for(let m=0;m<4;m++){
  const end=m%2,a=setAxis(t,0,0,m*PI/2),W=end?d:w,Z=(end?w:d)/2;
  const trim=(x,y,u,h,c,depth=.26,off=.14)=>{
   const [X,Y,V]=a.v(x,y,Z+off);
   a.f.box(X,Y,V,u,h,depth,c,-a.angle)
  };
  const count=Math.round(W/(bio?1.844:2.58)),dx=W/count;
  const mid=H-rise/2;
  if(bio){
   // Generous strips of blue reflective glass. The lime blades span one
   // floor at alternating levels, including the end faces.
   for(let k=0;k<=count;k++){
    const x=(k/count-.5)*W;
    trim(x,mid,.132,rise+.138,frame,.439,.182);
    trim(x,mid,.048,rise+.04,0x788c9d,.102,.423);
    if(k===count)continue;
    for(let j=0;j<n;j++){
     const c=(k+(j%2)*5+3*m)%10;
     if(c!==0)continue;
     trim(x+dx/2,lo+(j+.5)*floor,dx*.86,floor-.19,j%3===2?0x73c942:0x89da4b,.238,.219)
    }
   }
   for(let j=0;j<n;j++){
    const y=lo+j*floor;
    trim(0,y+.089,W+.532,.274,frame,.472,.217);
    trim(0,y+floor*.717,W,.092,0x506673,.135,.113)
   }
   if(end)for(const side of [-1,1]){
    const u=side*W*.187;
    trim(u,mid,1.295,rise+.108,0x34424e,.61,.188);
    for(let i=0;i<4;i++)trim(u-side*.421+i*.25*side,mid,.062,rise,0x6b8196,.221,.487)
   }
  }else if(!end){
   const light=[0xe9e9e2,0xe1e2df,0xe9e4d9,0xdadeda],shade=[0xb3c2d3,0xccdcc6,0xa5bbc8,0xb3bede];
   for(let k=0;k<count;k++){
    const x=dx*(k+.5)-W/2;
    trim(x,mid,dx*.478,rise,light[(k+1)%4],.386,.173);
    for(let j=0;j<n;j++){
     const y=lo+floor*j,accent=(k*7+j*3)%19;
     if(accent<5)elevationPanel(a,x,y+.026,Z+.38,dx*.429,floor-.053,shade[(k+j)%4]);
     if(accent%4===1)trim(x+dx*.5,y+1.142,dx*.519,.067,0xc1cccb,.466,.192)
    }
   }
   for(let j=0;j<n;j++){
    const y=lo+floor*j;
    trim(0,y+.463,W+.113,.956,inner,.213,.097);
    trim(0,y+floor-.159,W,.358,0xd5d9d5,.186,.074);
    trim(0,y+floor*.725,W,.071,0xb2b9bb,.141,.104)
   }
   for(const side of [-1,1])trim(side*(W/2-.862),mid,1.81,rise+.122,0xdedbd7,.467,.219)
  }else{
   // Glazed stairs and pale metal aprons on both end walls.
   for(const sign of [-1,1])trim(sign*(W/2-.96),mid,1.967,rise+.196,0xe2e0d9,.687,.218);
   for(let j=0;j<=n;j++){
    const y=lo+floor*j;
    trim(0,y,W,.41,0xd4d9db,.37,.152);
    if(j<n)trim(0,y+.797,W-3.16,1.294,j%3?0xb4c4cf:0xc3ced5,.304,.122)
   }
   for(let k=-4;k<=4;k++)trim(k*(W-3.77)/8,mid,.084,rise,0xe1e6e5,.332,.249)
  }
  trim(0,H-.082,W+.871,.398,frame,.893,.19)
 }
 terraceBorder(t,0,0,w+.41,d+.52,H,false);
 t.block(-w*.19,0,w*.28,d*.53,H,2.06,1,0xb7bfc1,0x8b9698,6);
 for(let j=0;j<6;j++)roofUnit(t,(j%3+1)*3.64,Math.floor(j/3)*3.12-1.4,H)
}

// Entrance garden and the striped name stone at the information complex.
function infoGarden(s){
 const ivory=0xe2e0d5,white=0xf3f2ea,cap=0xd6d5cb;
 // The pale walls undulate in height along east-west strips. Keep the
 // crosswalk between the two groups open and follow the local DEM.
 const point=(x,z,h)=>{
  const [u,v]=s.pt(x,z);return [u,height(u,v)+h,v]
 };
 const plot=(left,right,z,i)=>{
  const n=28,phase=i*.211;
  const top=t=>{
   const h=.179+.735*Math.pow(.5+.5*Math.sin(t*.413+phase),2.28)+.268*Math.cos(t*.276-.29*phase)**2;
   return .028+h*Math.min(1,t*.296,(n-t)*.313)
  };
  const x=j=>lerp(left,right,j/n),edge=a=>z+a*1.739;
  for(let j=0;j<n;j++){
   let p=x(j),q=x(j+1),y=top(j),h=top(j+1);
   const A=point(p,edge(-1),y),B=point(p,edge(1),y),C=point(q,edge(1),h),F=point(q,edge(-1),h);
   s.tops.quad(A,B,C,F,i%2?0x748554:0x657844,1,1,s.i);
   for(let a of [-1,1]){
    const z=edge(a);
    const low=point(p,z,-.144),high=point(q,z,-.144),P=point(p,z,y+.163),Q=point(q,z,h+.163);
    const wall=[low,high,Q,P];
    s.tops.quad(...(a>0?wall:wall.reverse()),ivory,1,1,s.i);
    const L=point(p,z-a*.334,y+.163),R=point(q,z-a*.334,h+.163);
    s.tops.quad(...(a>0?[P,Q,R,L]:[L,R,Q,P]),white,1,1,s.i);
    const S=point(p,z-a*.334,y-.049),T=point(q,z-a*.334,h-.049);
    s.tops.quad(...(a>0?[S,L,R,T]:[T,R,L,S]),cap,1,1,s.i)
   }
   addShape([A,B,C,F].map(v=>[v[0],v[2]]),Math.min(A[1],F[1])-1.29,Math.max(A[1],F[1]),(u,v)=>{
    const r=((u-A[0])*(F[0]-A[0])+(v-A[2])*(F[2]-A[2]))/((F[0]-A[0])**2+(F[2]-A[2])**2);
    return lerp(A[1],F[1],clamp(r,0,1))
   })
  }
  for(let a of [-1,1]){
   let u=a<0?left:right,h=top(a<0?0:n);
   const p=[point(u,edge(-1),-.24),point(u,edge(1),-.24),point(u,edge(1),h),point(u,edge(-1),h)];
   s.tops.quad(...(a<0?p:p.reverse()),0x637844,1,1,s.i)
  }
 };
 for(let i=0;i<7;i++){
  let z=4.927+i*6.884;
  plot(46.581+i*.49,61.148,z,i);
  plot(66.354,84.516-i*.273,z+.223,i)
 }
 for(let [x,z] of [[44.4,7.21],[45.39,26.237],[47.1,48.68],[60.27,53.6],[75.294,51.143],[84.628,41.141],[87.422,3.691],[83.84,-1.337]]){
  const [a,b]=s.pt(x,z),y=height(a,b)-s.base;
  s.f.box(a,s.base+y+.048,b,3.232,.169,3.157,0x718157,-s.angle);
  planted.push([a,b,53,1])
 }
 const t=setAxis(s,84.705,14.325,-1.256);
 const y=height(t.x,t.z)-t.base;
 const rock=h=>{
  const k=1-.421*h*h-.293*h,dx=.095*Math.sin(7*h),u=-.343*h;
  return [[u-2.706*k+dx,.421],[u-2*k,.709],[u+1.81*k,.707],[u+2.646*k-dx,.312],[u+2.696*k,-.289],[u+1.35*k,-.654],[u-1.46*k,-.637],[u-2.491*k,-.418]]
 };
 for(let j=0;j<29;j++){
  const a=j/29,b=(j+1)/29;
  t.belt(rock(a),rock(b),y-.106+a*2.411,y-.106+b*2.411,[0xb78670,0xa37361,0xb18c77,0xa58b79,0xc0957e,0x987e71,0xc19a80][j%7])
 }
 t.cap(rock(1),y+2.305,0xcaa68c);
 t.sign('信息科学与工程学院',-.145,y+1.142,.763,3.904,.575,'#9c1d1f');
 recordPrism(t,rock(.11),y-.25,y+2.261)
}

function keyuan(s){
 Object.assign(s.b,{sourceLabel:'能环科研综合楼 · 东南大学能源与环境学院',sourceUrl:'https://power.seu.edu.cn/2021/0507/c9497a370354/page.htm'});
 const slate=0x738089,light=0xe8e6e2;
 let north=setAxis(s,20.5,-39.48),south=setAxis(s,26.92,6.51);
 labElevation(north,68.45,19.22,5.12,52.78,13,'green');
 labElevation(south,55.46,16.82,4.62,36.45,8,'green');
 north.block(0,0,68.44,19.18,-2.78,7.87,1,0x88989b,slate,2);
 south.block(0,0,54.7,16.7,-2.8,7.37,1,0x88a4ad,slate,2);
 for(const building of [north,south]){
  const high=building===north,w=high?68.45:55.46,h=high?52.78:36.45,d=high?19.22:16.82,n=high?13:8;
  const end=setAxis(building,0,0,PI/2);
  end.box(0,h*.48,w*.5+.548,3.84,h+.258,.153,0x5c6871);
  for(let j=1;j<n;j++)end.box(0,(high?5.12:4.62)+j*(h-(high?5.12:4.62))/n,w*.5+.641,d,.092,.147,0x92a1a4);
  for(const k of [-1,1]){
   building.box(k*(w*.5-.776),1.871,0,1.838,6.77,d+.963,light);
   building.box(0,4.742,k*d*.5,w+.11,.43,.827,light)
  }
 }
 for(let i=0;i<=46;i++)for(let j of [-1,1])north.box(-32.23+i*1.387,55.02,j*7.33,.23,3.95,.54,slate);
 north.box(0,56.91,0,64.91,.28,15.12,slate);
 north.sign('科',-34.919,47.6,0,4.77,4.3,'#f1d683',-PI/2);
 north.sign('远',-34.919,42.6,0,4.77,4.3,'#f1d683',-PI/2);
 north.sign('楼',-34.919,37.6,0,4.77,4.3,'#f1d683',-PI/2);
 for(let x of [-4.48,41.26]){
  s.box(x,4.46,-15.2,12.91,1.12,33.51,slate);
  s.block(x,-15.14,12.53,29.48,4.97,3.96,1,0xb5c7c8,slate,2);
  for(let sign of [-1,1]){
   s.box(x+sign*6.47,6.93,-15.24,.45,4.21,30.13,light);
   s.box(x+sign*5.94,1.03,-5,.7,7,.7,slate)
  }
 }
 // Lower west laboratory with a recessed plant room and a circular roof marking.
 const w=setAxis(s,-23.25,17.14,-PI/2);
 w.block(0,0,93.23,43.3,-2.44,16.22,3,0xe1e1e2,0x8b9596,0);
 w.box(0,1.59,0,93.92,3.57,43.84,slate);
 w.box(-3.12,17.04,1.36,47.32,6.76,23.8,0xa8aeaf);
 solarRoof(w,-3.12,1.36,20.76,46.14,22.81,25,12);
 for(let j=0;j<8;j++)roofUnit(w,-21+j*5.48,-15.58,13.81);
 for(let dir of [-1,1]){
  for(let j=0;j<=21;j++)w.box(-46.26+4.42*j,7.2,dir*21.76,1.94,13.71,1.12,light);
  w.box(0,13.94,dir*21.87,94.1,.87,1.27,light)
 }
 w.band(-16,1.31,7.63,7.06,21.03,21.03,0xfbf2c0);
 w.box(-16,21.05,1.31,4.32,.07,.54,0xfbf2c0);
 for(let j of [-1,1])w.box(-16+j*2.13,21.05,1.31,.51,.07,5.51,0xfbf2c0);
 s.box(0,4.62,23.65,21.18,.53,17.56,0x565d5f);
 s.box(0,4.93,31.8,21.32,.67,.53,0x994d3a);
 for(let j of [-1,1])s.box(.2+j*9.7,1.59,31.13,.59,5.87,.59,slate);
 lobby(south,0,8.47,.03,12,5);
}
function biomed(s){
 Object.assign(s.b,{sourceLabel:'生医科研综合楼 · 东南大学基本建设处',sourceUrl:'https://jbjsc.seu.edu.cn/2023/0412/c18724a441555/page.htm'});
 let dark=0x314d54,jade=0x396a6f,red=0xc8613c;
 let t=setAxis(s,-1.31,26.72);
 labElevation(t,60.12,23.62,.15,51.87,13,'bio');
 t.box(0,0,0,60.31,.48,23.69,dark);
 let core=setAxis(s,-4.05,11.33);
 core.block(0,0,23.8,7.21,-2.11,53.78,13,0x8da6a9,dark,2);
 for(let j=-6;j<=6;j++)core.box(j*1.94,25.88,-3.86,.24,51.93,.7,dark);
 for(let j=1;j<=13;j++)core.box(0,j*3.96,-3.69,24.31,.33,.95,dark);
 s.block(-.21,-15.28,63.35,44.6,4.08,12.17,3,0x558183,0x48575b,2);
 s.box(-.21,4.33,-15.23,64.16,.83,45.61,red);
 s.cap(rectangle(-.21,-15.23,64.16,45.61),3.91,0x654337);
 s.block(-1.91,-12.83,55.7,38.21,-2.69,6.61,1,0x839691,dark,2);
 for(let e of [-1,1]){
  for(let j=-22;j<=22;j++){
   const x=j*1.42;
   s.box(x,10.397,-15.28+e*22.559,.145,11.812,.681,j%5===0?0x607984:jade);
   if(j%7!==1&&j%8!==-1){
    const ht=j%4===1?3.51:6.929;
    s.box(x+.632,16.084-ht*.5,-15.28+e*22.524,1.12,ht,.229,0x579da7)
   }
  }
  for(let j=-18;j<=18;j++){
   const z=-15.28+j*1.195;
   s.box(-.21+e*31.968,10.298,z,.646,11.618,.115,0x34535c);
   if(j%6!==1)s.box(-.21+e*31.88,10.444,z+.525,.342,11.26,.936,0x65b5ba)
  }
  for(const y of [4.964,10.67,16.036]){
   s.box(-.21+e*32.173,y,-15.26,.448,.338,45.263,dark);
   s.box(-.21,y,-15.28+e*22.833,64.693,.342,.457,dark)
  }
  s.box(e*30.84,1.91,-36.74,1.73,5,1.42,red)
 }
 solarRoof(s,0,-14.89,16.77,52,29,26,13);
 for(let x of [-26,23])s.box(x,6.91,11.42,13.37,12.46,9.43,jade);
 lobby(t,0,11.95,.23,13,5);
 const entry=setAxis(s,0,-14.7,-PI/2);
 entry.box(0,4.128,32.285,45.147,.948,.311,red);
 entry.box(19.981,1.641,32.084,5.171,5.14,.766,red);
 entry.sign('生物科学与医学工程学院',-1.976,4.166,32.472,14.862,.823,'#411f16');
 for(let j=-4;j<=4;j++)entry.box(19.362+j*.452,1.887,32.512,.197,3.284,.209,0x683531);
 for(let j=-24;j<=24;j++)entry.box(j*.779,2.074,26.752,.072,3.865,.198,0x819499);
 lobby(entry,-3.178,26.788,-.158,13.417,5,0x93a7a8,0x405864);
 const f=setAxis(s,0,0,PI);
 lobby(f,0,32.19,.12,9.3,4,red)
}
// The longer return of the south block follows the east side of the mapped
// podium. Retain the courtyard behind the return and the link to the north.
function electronics(s){
 Object.assign(s.b,{sourceLabel:'信息电子教学综合楼 · 东南大学基本建设处',sourceUrl:'https://jbjsc.seu.edu.cn/2023/0412/c44715a445581/page.htm'});
 const white=0xebebeb,steel=0x7b8287,glassTint=0x8399ae,cap=0xc5cdd1;
 const H=58.136,lo=8.181;
 const trim=t=>(x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const B=trim(s);
 const tower=(x,z,w,d,y)=>{
  s.block(x,z,w,d,y,H-y,0,0x526575,0x959a9e);
  if(y>0)s.cap(rectangle(x,z,w,d),y-.032,0xb6babb);
  const r=setAxis(s,x,z);
  terraceBorder(r,0,0,w-.189,d-.16,H,false);
  for(let j=-2;j<=2;j++)roofUnit(r,2.611*j,-.58,H+.047)
 };
 tower(41.163,-30.474,59.896,21.378,-1.286);
 tower(-14.355,47.392,52.587,20.492,lo);
 tower(23.228,39.137,22.568,37.002,lo);
 // Break the ceramic skin every TWO storeys. A recessed vertical fin
 // switches bays in successive groups. Short end walls are mostly opaque.
 const skin=(x,z,ang,w,count,base,floors,style)=>{
  const f=setAxis(s,x,z,ang),bar=trim(f),bay=w/count,dy=(H-base)/floors;
  const end=style==='blind',main=style==='court'||end;
  const g=end?.173:.473,pr=style==='court'?[8,4,6,3,10,5]:[4,12,6,14,8,16,4];
  for(let j=0;j<=count;j++){
   const X=(j-count/2)*bay,U=X+bay*.5,edge=j===0?-1:j===count?1:0;
   const W=bay*(1-g)*(edge?.501:1);
   const color=j%3===0?0xe2e6e6:j%3===1?0xeceeed:0xe7eae9;
   bar(X-edge*W/2,(H+base)/2,.282,W,H-base,.544,color);
   if(j===count)continue;
   if(end){
    const k=[1,3,4,8,10,11,12][j%7];
    for(let m=0;m<floors;m++)if((m+2*j)%4!==k%4&&j!==2||j>2)
     elevationPanel(f,U,base+m*dy+.026,.407,bay*.156,dy-.057,j%2?0xd6dbdc:0xc5ced1)
   }else{
    bar(U+.077*bay,(H+base)*.5,.169,.044,H-base,.173,0xc3ced1);
    for(let m=0;m<floors;m++){
     const y=base+dy*m;
     const dark=(m*21+11*j+3)%13;
     elevationPanel(f,U,y+.119,.047,bay*.456,dy-.141,[0x889ea6,0x537483,0x627e87,0x4e626d,0x658893][dark%5]);
     if(main&&quality){
      bar(U-bay*.08,y+1.312,.213,bay*.282,.084,.117,0xb3c1c7);
      bar(U-bay*.08,y+.315,.215,bay*.281,.095,.11,0xbac9cd);
      if((m+j*7)%23===6&&m<floors-1){
       bar(U-bay*.08,y+.847,.365,bay*.239,.766,.153,0x395365);
       bar(U-bay*.08,y+.432,.418,bay*.284,.086,.352,white)
      }
     }
    }
   }
   for(let k=0;k<floors/2;k++){
    const row=Math.min(k,pr.length-1);
    if(j!==pr[row]%count&&j!==(pr[row]+Math.floor(count/2))%count)continue;
    const x=U+bay*.297;
    bar(x,base+(k*2+1)*dy,.583,.185,dy*2-.147,.669,0xd7dbdc);
    bar(x-.092,base+(k*2+1)*dy,.867,.039,dy*2-.116,.116,0x9a9fa4)
   }
  }
  for(let j=0;j<floors;j++){
   const y=base+j*dy;
   bar(0,y+.112,.123,w,.443,.234,0xbcc6ca);
   if(!end)bar(0,y+dy*.791,.153,w,.081,.174,0xb3c3c9);
   if(j%2===0){
    bar(0,y,.331,w+.613,.151,1.042,white);
    bar(0,y-.107,.559,w+.37,.066,.543,0x9ba5a8)
   }
  }
  bar(0,H-.075,.29,w+.972,.274,1.017,white);
  for(let a of [-1,1])bar(a*w*.5,(H+base)*.5,.229,.488,H-base,.636,white)
 };
 skin(41.163,-19.785,0,59.896,21,-.454,14,'court');
 skin(41.163,-41.163,PI,59.896,21,-.454,14,'back');
 skin(71.111,-30.474,-PI/2,21.378,8,-.454,14,'blind');
 skin(11.215,-30.474,PI/2,21.378,8,-.454,14,'blind');
 skin(-3.068,57.638,0,75.16,27,lo,12,'outer');
 skin(-14.355,37.146,PI,52.587,19,lo,12,'back');
 skin(-40.648,47.392,PI/2,20.492,7,lo,12,'blind');
 skin(34.512,39.137,-PI/2,37.002,13,lo,12,'court');
 skin(11.944,28.891,PI/2,16.51,6,lo,12,'blind');
 skin(23.228,20.636,PI,22.568,8,lo,12,'back');
 // Glazing behind the circular columns of the recessed two-level base.
 s.block(-14.349,47.336,52.598,17.291,-1.951,10.101,2,0x90aeba,steel,2);
 s.block(22.008,39.365,20.144,33.224,-1.952,10.102,2,0x95afba,steel,2);
 for(let i=0;i<5;i++){
  const z=57.138-i*8.762;
  s.post(34.135,3.596,z,.662,9.133,0xd9dcdd);
  for(let h of [.32,3.98,7.604])s.f.post(...s.v(34.135,h,z),.678,.093,0xa1a9ac)
 }
 for(let i=0;i<=8;i++)s.post(-39.625+i*8.172,3.786,57.005,.525,8.777,0xd0d4d4);
 for(let j=0;j<21;j++)B(32.22,3.966,22.851+j*1.649,.181,8.271,.076,0x485b60);
 for(let y of [2.055,4.253,6.162])B(32.251,y,39.36,.184,.129,33.244,0x42545a);
 B(32.347,4.351,39.364,.158,.664,33.267,0x71939c);
 B(32.358,8.008,39.154,5.433,.319,37.875,cap);
 B(-3.041,8.014,56.354,75.272,.304,3.161,cap);
 // Open stair screen beside the east curtain wall. Slats are separate
 // from the sunshades of the lower connecting bridge.
 s.block(27.232,18.07,12.888,5.2,15.354,39.914,0,0x536e79,steel);
 for(let j=0;j<6;j++)B(33.902,35.281,15.525+j*1.006,.221,40.266,.086,steel);
 for(let j=0;j<61;j++)B(34.069,15.541+j*.656,17.904,.558,.113,5.417,0xa9b6ba);
 B(34.082,55.307,17.903,.669,.752,5.449,cap);

 for(let p of [1,2]){
  const a=p===1?setAxis(s,-17.78,-33.65):setAxis(s,-40.55,11.1,PI/2);
  let w=p===1?58.86:37.62,d=p===1?28.61:26.5;
  a.block(0,0,w,d,-2.8,18.86,3,white,0x9a9da1,0);
  for(let j of [-1,1]){
   a.box(0,7.63,d*.5*j,w,17.81,.72,white);
   for(let i=0;i<Math.floor(w/3);i++){
    let x=-w/2+1.4+3*i,y=4.78+i*5%7;
    a.box(x,y,j*(d*.5+.41),1.57,5.25,.31,i%5===1?0x52616f:0xb2babc)
   }
  }
  solarRoof(a,0,0,16.53,w-6,d-4,17,10)
 }
 // The through court is open below the bridge. Thin fins line both sides.
 s.block(23.179,0.488,21.313,41.01,7.211,8.426,2,glassTint,0x939899,2);
 for(const q of [-1,1]){
  const x=q>0?34.006:12.361;
  for(let i=0;i<69;i++)B(x,11.419,-19.762+i*.594,.573,8.28,.086,i%4?0x455866:0x344353);
  for(let y of [7.334,15.552])B(x,y,0.479,.617,.323,41.221,0xa4aeb4)
 }
 s.box(23.216,7.224,0.485,22.174,.334,41.225,0xb9bec1);
 s.box(23.221,15.774,0.485,22.195,.216,41.355,cap);
 for(let j=0;j<11;j++)B(23.281,15.938,-18.814+j*3.724,21.925,.169,.283,0x939b9e);
 s.block(-36.02,-13.05,13.17,12.62,-1.83,16.51,3,0x98aebd,steel,2);
 s.block(-33.96,34.26,14.02,13.1,5.93,9.06,2,glassTint,steel,2);
 s.block(-37.81,46.21,7.04,23.45,-1.87,7.67,1,white,0x8c9195,2);
 s.box(24.95,5.12,-17.58,24.64,.47,5.87,white);
 infoGarden(s);
 lobby(s,-3,56.426,.1,14.8,6);
 lobby(s,51.17,-19.16,.19,8,3)
}
