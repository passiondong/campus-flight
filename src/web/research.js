'use strict';
// North and south laboratory groups at Jiulonghu. The window colour is
// laid out as panels to keep the patterned facades cheap to render.
function elevationPanel(t,x,y,z,w,h,col){
 t.tops.quad(t.v(x-w/2,y,z),t.v(x+w/2,y,z),t.v(x+w/2,y+h,z),t.v(x-w/2,y+h,z),col,1,1,t.i)
}
// Alternating narrow fins in the information complex, green panels on
// the biomedical tower and a pale, punched skin on the energy buildings.
function labElevation(t,w,d,lo,H,n,theme){
 const bio=theme==='bio',info=theme==='white',rise=H-lo,floor=rise/n;
 const frame=bio?0x293b4e:info?0xe6e8e7:0xdee0db;
 const inner=bio?0x44526a:info?0xb8c0c3:0xc0c8ca;
 t.block(0,0,w,d,lo,rise,n,bio?0x96bce5:info?0xe0e9fa:0xf2f4f6,0x89979e,2);
 if(lo>0)t.cap(rectangle(0,0,w,d),lo-.023,0xd3d2cf);
 for(let m=0;m<4;m++){
  const end=m%2,a=setAxis(t,0,0,m*PI/2),W=end?d:w,Z=(end?w:d)/2;
  const trim=(x,y,u,h,c,depth=.26,off=.14)=>{
   const [X,Y,V]=a.v(x,y,Z+off);
   a.f.box(X,Y,V,u,h,depth,c,-a.angle)
  };
  const count=Math.round(W/(info?2.273:bio?1.844:2.58)),dx=W/count;
  const mid=H-rise/2;
  if(info){
   for(let k=0;k<count;k++){
    const x=W*((k+.5)/count-.5);
    const b=(k+2*m)%9;
    // Paired vents are interrupted by narrow service strips at irregular bays.
    const width=dx*(b===2?.578:b===6?.321:.493);
    trim(x,mid,width,rise,frame,.536,.226);
    trim(x-width*.5,mid,.067,rise,inner,.631,.178);
    if(b===3||b===8){
     const row=(k*7+m*3)%(n-2);
     elevationPanel(a,x+dx*.5,lo+floor*row,Z+.245,dx*.573,2*floor-.14,0x596773);
     for(let j=0;j<9;j++)trim(x+dx*.5,lo+floor*(row+.193+.219*j),dx*.501,.081,0x9aa7ad,.179,.266)
    }
    if(k%3===1)trim(x+dx*.5,mid,.058,rise,0xb8c3cc,.25,.176)
   }
   for(let j=0;j<n;j++){
    const y=lo+floor*j,band=j%3===0;
    trim(0,y+.36,W+.165,.711,0xc3cbcf,.17,.089);
    trim(0,y+(band?.054:.097),W+.77,band?.36:.132,band?0xf0f1ef:0xcbced0,band?.99:.516,.168);
    trim(0,y+floor*.723,W,.073,0x82919a,.107,.09)
   }
   for(const side of [-1,1])trim(side*(W*.5-.153),mid,.481,rise+.326,frame,.766,.127)
  }else if(bio){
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
 const ivory=0xe2e0d5;
 for(let i=0;i<6;i++){
  const x=43.218+i*5.947,z0=-.966+(i%2)*2.58;
  const wave=(j,a)=>[x+1.385*Math.sin(j*.569+i*.381)+a,z0+j*1.353];
  const point=(p,top)=>{
   const [a,b]=s.pt(...p);
   return [a,height(a,b)+top,b]
  };
  for(let j=0;j<24;j++){
   const top=t=>.162+.241*(.5+.5*Math.sin(t*.534+i))+.104*Math.sin(t*.124);
   const U=wave(j,-1.687),V=wave(j,1.686),X=wave(j+1,-1.687),Z=wave(j+1,1.686);
   const a=point(U,top(j)),b=point(V,top(j)),c=point(X,top(j+1)),d=point(Z,top(j+1));
   s.tops.quad(a,c,d,b,i%2?0x789250:0x7c934f,1,1,s.i);
   s.tops.quad(point(U,-.078),point(X,-.078),c,a,ivory,1,1,s.i);
   s.tops.quad(point(Z,-.078),point(V,-.078),b,d,ivory,1,1,s.i);
   for(const edge of [-1,1]){
    const l=point(wave(j,edge*1.708),top(j)+.063),u=point(wave(j+1,edge*1.708),top(j+1)+.063);
    s.f.bar([l[0],l[2]],[u[0],u[2]],(l[1]+u[1])/2,.198,.154,ivory)
   }
   addShape([a,b,d,c].map(v=>[v[0],v[2]]),Math.min(a[1],c[1])-.95,Math.max(a[1],c[1]),(x,z)=>{
    const q=((x-a[0])*(c[0]-a[0])+(z-a[2])*(c[2]-a[2]))/((c[0]-a[0])**2+(c[2]-a[2])**2);
    return lerp(a[1],c[1],clamp(q,0,1))
   })
  }
  if(i%2===0)for(const j of [1.16,12.331,20.26])planted.push([...s.pt(...wave(j,.031)),62+3*i,1])
 }
 const t=setAxis(s,71.252,26.681,-1.109);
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
function electronics(s){
 Object.assign(s.b,{sourceLabel:'信息电子教学综合楼 · 东南大学基本建设处',sourceUrl:'https://jbjsc.seu.edu.cn/2023/0412/c18724a441552/page.htm'});
 const white=0xebebeb,steel=0x7b8287,glassTint=0x8399ae;
 // Two staggered slab towers. The lower links leave an open entrance forecourt.
 const t=setAxis(s,41.28,-30.37),u=setAxis(s,-6.29,47.72);
 labElevation(t,59.66,21.39,-.62,55.8,14,'white');
 labElevation(u,65.42,20.28,6.27,55.8,13,'white');
 u.block(-1.41,0,59.9,20.2,-2.53,8.62,1,0xa9b8c5,steel,2);
 for(let f of [t,u]){
  for(let j of [-1,1]){
   f.box(0,57.39,8.54*j,f===u?60.64:52.72,3.76,.27,white);
   for(let i=-11;i<=11;i++)f.box(i*2.27,57.36,j*8.91,.14,3.65,.17,steel)
  }
 }
 for(let j=0;j<5;j++)s.post(-15.67+7.31*j,2.28,57.92,.48,7.94,white);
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
 s.block(23.44,8.7,21.45,58.2,5.79,9.72,2,glassTint,0x939899,2);
 s.box(23.44,5.86,8.7,22.06,.39,57.86,white);
 for(let i=0;i<66;i++)s.box(34.374,10.57,-19.83+i*.874,.553,9.61,.126,0x394858);
 s.box(34.339,15.546,8.694,.561,.286,58.423,0x949fa6);
 s.block(-36.02,-13.05,13.17,12.62,-1.83,16.51,3,0x98aebd,steel,2);
 s.block(-33.96,34.26,14.02,13.1,5.93,9.06,2,glassTint,steel,2);
 s.block(-37.81,46.21,7.04,23.45,-1.87,7.67,1,white,0x8c9195,2);
 s.block(21.42,29.65,18.6,16.57,-2.84,8.72,1,0xacc1c7,steel,2);
 s.box(24.95,5.12,-17.58,24.64,.47,5.87,white);
 for(let j=0;j<17;j++)s.box(12.57,10.61,-17.6+j*3.22,.53,9.77,.39,steel);
 infoGarden(s);
 lobby(s,-3,57.99,.1,14.8,6);
 lobby(s,51.17,-19.43,.19,8,3)
}
