'use strict';
// Southeast bypass and Yinxiang interchange. Retain the original directed
// links, road numbers and merge points. The toll apron and eight openings
// are a visual approximation of the roof and splitter bands in the aerial
// image. They do not assert lane counts, operating rules or toll prices.
const SEUBypass=(()=>{
 const main=[[5,6],[4,120],[118,119]],ramps=[[121,127],[122,133]];
 const plans=new WeakMap(),groups=[...main,...ramps];
 const X=681.09,Z=1342.466,az=.06671,C=Math.cos(az),S=Math.sin(az);
 const pt=(u,v)=>[X+C*u-S*v,Z+S*u+C*v];
 const pale=0xecece5,grey=0x8b938f,dark=0x455359,tan=0xc8bba6,steel=0x67767a,
  aluminium=0xabb4b3,ink=0x252f32,paint=0xf2f2e8,amber=0xf2c04c;
 const railHeight=1.034;
 // Align two usable gaps with the existing centre lines. Other openings
 // are scenery. These are relative to the middle of the roof, in metres.
 const islands=[-29.68,-22.26,-14.49,-7.48,.417,8.616,15.744,22.318,29.73];
 function clearance(x,z){
  const q=plans.get(D);
  if(!q||z<655||z>1526)return false;
  if(x>566&&x<793&&z>1286&&z<1438)return true;
  for(let k of q.clear){
   if(x<k.x0||x>k.x1||z<k.z0||z>k.z1)continue;
   const t=clamp((x-k.x)*k.c+(z-k.z)*k.s,0,k.l);
   if((x-k.x-k.c*t)**2+(z-k.z-k.s*t)**2<k.r)return true
  }
  return false
 }
 function prepare(d,info,junctions){
  if(plans.has(d)||!d.valley?.decks[119]||d.roads[129]?.[5]!=='motorway_link')return;
  const paths=[];
  // Keep a straight approach through the roof. Preserve the extra
  // junction samples in StreetJunctions used by the automatic driver.
  for(let [i,offset]of [[130,4.567],[131,-18.468]]){
   const line=d.roads[i][2],node=pt(25.676,offset),meta=StreetJunctions.seu[i];
   const ps=(meta[2]||line).slice();
   line.splice(i===130?1:line.length-1,0,node);
   ps.splice(i===130?1:ps.length-1,0,node);
   junctions[i]=[meta[0],meta[1],ps]
  }
  for(const j of [29,30,31,123,124,125,126,128,130,131,132,462]){
   const ps=d.roads[j][2];paths.push([j,ps]);
   info.set(ps,{i:j,one:1,name:'',asphalt:'seuEmpty'})
  }
  // The slip road starts at a node on the *raised* westbound carriageway.
  // Match its deck height at that node and run down to the original endpoint.
  d.valley.decks[129]=[7.4,0,161.48];
  const clear=[];
  for(let i of [...groups.flat(),129]){
   const ps=d.roads[i][2],margin=main.some(g=>g.includes(i))?12.93:7.116;
   for(let k=1;k<ps.length;k++){
    const [a,b]=ps[k-1],[p,q]=ps[k],l=Math.hypot(p-a,q-b);
    clear.push({x0:Math.min(a,p)-margin,x1:Math.max(a,p)+margin,z0:Math.min(b,q)-margin,z1:Math.max(b,q)+margin,
     x:a,z:b,c:(p-a)/l,s:(q-b)/l,l,r:margin*margin})
   }
  }
  plans.set(d,{paths,clear});
  const p=[[-10.176,-31.991],[10.176,-31.991],[10.176,31.991],[-10.176,31.991]].map(q=>pt(...q));
  d.b.push({id:'seu-yinxiang',x:X,z:Z,h:9.54,l:1,p:[p],n:'殷巷互通 · 收费棚',i:1,s:0,roof:'',k:'edu',a:20.352*63.982,
   alias:'南京绕城高速 南京绕越高速 殷巷收费站 双龙大道 G2503',
   sourceLabel:'中国江苏网 · 核对站名。棚顶、分流岛按影像估绘，通道数和侧面未实测',
   sourceUrl:'https://jsnews.jschina.com.cn/shms/201802/t20180206_1399605.shtml'})
 }
 function station(s){
  const H=7.562;
  // Deep edge beams and an off-white roof with two longitudinal ribs.
  s.box(0,H+.602,0,19.993,1.114,63.624,pale);
  s.box(0,H+1.247,0,19.81,.317,63.83,0xcbcdca);
  s.box(0,H+.58,0,25.902,.992,26.823,pale);
  for(let side of [-1,1]){
   s.box(9.917*side,H+.496,0,.321,.511,63.819,0x7a918e);
   s.box(12.927*side,H+.452,0,.233,.447,26.831,0x778886);
   s.box(5.438*side,H+1.499,0,1.135,.419,53.066,pale);
   s.box(5.438*side,H+1.761,0,.547,.189,52.721,grey);
   s.box(5.438*side,H-.285,0,.859,.736,60.453,0xb5b7b2);
   s.box(0,H+.714,31.799*side,20.118,1.303,.221,0x9fa7a4);
   s.box(0,H+.801,31.926*side,20.147,.681,.113,pale)
  }
  for(let [j,z] of islands.entries()){
   const y=height(...s.pt(0,z))-s.base;
   const w=j===4?2.147:1.746;
   const ends=[[-17.62,-w*.36],[-17.282,-w*.5],[17.191,-w*.5],[17.57,-w*.36],[17.743,0],
    [17.49,w*.36],[17.256,w*.5],[-17.282,w*.5],[-17.62,w*.32],[-17.751,0]];
   s.mass(ends.map(([x,v])=>[x,v+z]),y-.392,.877,0,0x909594,0xded8ca);
   const dir=j<3?1:-1;
   if(j>0&&j!==8){
    s.box(dir*2.037,y+1.815,z,3.173,2.657,1.54,steel);
    s.box(dir*2.037,y+1.061,z,3.213,1.224,1.568,0xdcdcd0);
    s.box(dir*2.037,y+2.305,z,3.197,1.059,1.549,0x365160);
    for(let m of [-1,0,1])s.box(dir*2.037+1.544*m,y+2.302,z,.087,1.437,1.623,aluminium);
    s.box(dir*2.037,y+3.24,z,3.633,.311,1.88,pale);
    s.box(dir*2.037,y+3.333,z,3.617,.062,1.912,0x537877)
   }
   if(!(j%2))for(let u of [-5.438,5.438]){
    s.box(u,(H+y)*.5-.1,z,.719,H-y+.088,.788,0xb6bcb9);
    s.box(u,y+.996,z,1.255,1.165,1.351,tan);
    s.box(u,H-.599,z,1.262,.764,1.231,grey)
   }
   for(let t of [-1,1]){
    s.box(t*16.954,y+.997,z,1.23,1.094,w*.737,amber);
    for(let k of [-1,0,1])s.box(t*17.576,y+.96+k*.266,z,.041,.134,w*.735,ink);
    s.box(t*12.251,y+1.425,z,.138,1.928,.134,steel);
    s.box(t*12.254,y+2.14,z,.298,.911,.465,pale);
    s.box(t*12.267,y+2.15,z,.32,.681,.382,ink)
   }
   if(!j)continue;
   const v=(z+islands[j-1])*.5;
   for(let side of [-1,1]){
    s.box(8.102*side,H-.571,v,.884,1.135,3.903,steel);
    s.box(8.578*side,H-.557,v,.137,.937,3.694,ink);
    s.box(8.672*side,H-.497,v,.071,.118,1.021,0x71c49c);
    for(let t of [-1,1])s.box(8.673*side,H-.68,v+t*.133,.057,.244,.139,0x79c39e);
    s.box(3.146*side,H-.071,v,2.016,.212,.411,0xfff5cb)
   }
  }
  // Recessed annexes behind the canopy and the small forecourt wall.
  for(let [x,z,w,v,h] of [[-9.36,66.333,34.524,16.23,6.384],[27.755,50.929,21.769,17.164,5.384],
   [29.1,63.881,25.4,7.81,4.117],[-27.53,47.306,6.138,20.101,3.186]]){
   const y=height(...s.pt(x,z))-s.base;
   s.block(x,z,w,v,y-1.86,1.959,0,0x999993,grey);
   s.block(x,z,w,v,y+.099,h,Math.ceil((h-.72)/3.58),0xe4decb,grey,0);
   s.box(x,y+h+.54,z,w+.941,.58,v+.953,0x676b67);
   if(h>6){
    const a=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,m])=>[x+(w*.5+.588)*u,z+(v*.5+.595)*m]);
    s.belt(a,[[x-10,z-.24],[x+10,z-.24],[x+10,z+.24],[x-10,z+.24]],y+h+.75,y+h+3.151,0x5d6971);
    s.box(x,y+h+3.165,z,20.411,.17,.481,steel)
   }
  }
  return true
 }
 function surface(mk){
  const plan=plans.get(D);if(!plan)return;
  const light=mk('seuStone'),road=mk('seuEmpty');
  // Non-rectangular fan: each end narrows to the original two slip lanes.
  const slices=[[-138,-29.883,-23.232],[-119,-29.083,-11.983],[-96,-27.741,.528],
   [-65,-27.146,24.621],[-58,-28.24,29.637],[51,-29.11,29.124],[65,-23.764,13.528],
   [83,-21.246,-2.271],[96,-18.686,-5.768],[104,-17.983,-9.472]];
  function strip(layer,center,a,b,v,w,l,h,col){
   const n=Math.max(1,Math.ceil(Math.abs(v-a)/3.176));
   const point=(t,q)=>{
    const u=lerp(a,v,t),z=lerp(lerp(b,w,t),lerp(l[0],l[1],t),q),[x,k]=center(u,z);
    return [x,height(x,k)+h,k]
   };
   for(let i=0;i<8;i++){
    const q=i/8,Q=(i+1)/8;
    for(let j=0;j<n;j++){
     const t=j/n,T=(j+1)/n,p=point(t,q),r=point(t,Q),U=point(T,Q),V=point(T,q);
     const u=lerp(a,v,t)/10,y=lerp(a,v,T)/10;
     layer.tri(p,r,U,col,[u,q*5,u,Q*5,y,Q*5]);layer.tri(p,U,V,col,[u,q*5,y,Q*5,y,q*5])
    }
   }
  }
  for(let j=1;j<slices.length;j++){
   const [a,b,c]=slices[j-1],[v,w,q]=slices[j];
   strip(road,pt,a,b,v,w,[c,q],.084,0xe4e0d3)
  }
  for(let j=-6;j<7;j++)for(let k=0;k<5;k++)
   groundPatch(light,...pt(j*6.568,35.634+k*7.825),6.583,7.839,az,.043,0xd4d0bf)
 }
 function paintRoad(g){
  const plan=plans.get(D);if(!plan)return;
  // The long painted gores at the two sides of the toll plaza. Shore
  // planting and the apron stop before the south service buildings.
  const stripe=(x,z,w,d,a=0,col=paint)=>groundPatch(g,...pt(x,z),w,d,a+az,.143,col);
  for(const [j,ps]of plan.paths){
   const p=segments(ps);
   for(const e of p.out){
    const n=Math.max(1,Math.ceil(e.l/6.176));
    for(let k=0;k<n;k++){
     const x=e.x+e.c*e.l*(k+.5)/n,z=e.z+e.s*e.l*(k+.5)/n;
     if(x>553&&x<793&&z>1300&&z<1379)continue;
     if(j===123&&x<241||j===124&&x>582&&z<1155||j===126&&z<1007)continue;
     for(let t of [-1,1])groundPatch(g,x-e.s*t*2.462,z+e.c*t*2.462,
      e.l/n+.023,.146,Math.atan2(e.s,e.c),.106,paint)
    }
   }
  }
  for(let [k,z]of islands.entries()){
   if(k===0||k===islands.length-1)continue;
   for(let d of [-1,1]){
    for(let s of [-1,1])stripe(d*23.084,z+s*.513,10.908,.151,-s*d*.096);
    for(let i=0;i<4;i++)stripe(d*(18.719+i*1.71),z,.278,1.704-.26*i)
   }
  }
  for(let j=0;j<7;j++){
   const u=-64.39-j*5.532;
   stripe(u,-.628-j*2.101,.529+(7-j)*.076,44.06-j*4.327,.048)
  }
  for(let k=0;k<4;k++)stripe(55.749+k*6.43,-16.523+k*.198,.634,12.316-k*1.625,.081);
  for(let u of [-1,1]){
   const s=u===1?1:-1;
   for(let j=0;j<11;j++){
    const a=-116.14+j*1.413,v=77.21+j*1.446;
    stripe(a,-18.174+(a+116.14)*.241+s*(.382+j*.115),2.026,.216,.201+s*.59);
    stripe(v,-9.149-(v-77.21)*.119+s*(1.753-j*.147),2.014,.263,-.101-s*.58)
   }
  }
  for(let z of [-25.674,-18.469,-10.987,-3.532,4.512,12.185,18.61,26.083]){
   for(let d of [-1,1]){
    const sign=z> -13?1:-1;
    stripe(d*36.375,z,6.23,.273);
    for(let side of [-1,1])stripe(d*36.375+sign*2.353,z+side*.369,1.848,.261,-sign*side*.451)
   }
  }
 }
 // Build both sides from one section line. This closes wedge-shaped holes
 // where the independently digitised edges have different vertex spacing.
 // The road paint, edge beam and pier caps follow the very same sections.
 function deck(f,g,i){
  if(!plans.has(D))return false;
  const slip=i===129;
  const group=slip?[129,129]:groups.find(p=>p.includes(i));
  if(!group)return false;
  if(group[0]!==i)return true;
  const primary=main.includes(group);
  const [A,B]=group.map(n=>segments(D.roads[n][2]));
  const R=D.valley.decks[i],N=Math.ceil(Math.max(A.length,B.length)/(primary?5.207:2.631));
  const length=(A.length+B.length)/2;
  function axis(t){
   t=clamp(t,0,1);
   const [x,z]=A.at(A.length*t);
   if(slip)return [x,z,0];
   const [u,v]=B.at(B.length*(1-t));
   return [(x+u)*.5,(z+v)*.5,Math.hypot(x-u,z-v)]
  }
  const smooth=t=>clamp(t,0,1)**2*(3-2*clamp(t,0,1));
  function section(j){
   const t=j/N,d=t*length,[x,z,separation]=axis(t),delta=(primary?18.4:6.81)/length;
   const [a,b]=axis(t-delta),[u,v]=axis(t+delta),L=Math.hypot(u-a,v-b);
   const c=(u-a)/L,s=(v-b)/L;
   // Only flare at the join to an existing, narrower ground link.
   let w=primary?15.998:slip?3.138:6.418;
   if(i===118)w=lerp(w,13.433,smooth((d-length+70)/70));
   if(!primary&&!slip)w=lerp(clamp(separation*.5+3.177,6.23,8.25),w,smooth(Math.min(d,length-d)/35));
   const bottom=height(x,z),lift=WirelessValley.lift(d,length,R);
   const y=bottom+lift,weight=smooth((lift-.129)/1.56);
   // Off the bridge, let each edge follow the ground on its own side.
   // A flat ribbon can otherwise drop under a bank near an off-ramp.
   return {x,z,y,w,h:lift,c,s,t,d,at:(q,m=0)=>{
    const X=x-s*q,Z=z+c*q;
    return [X,y+m+(weight<1?(1-weight)*(height(X,Z)-bottom):0),Z]
   }}
  }
  // No collision boxes spanning the space between the piers. Vehicles
  // and pedestrians on Suyuan and Shuanglong must pass below both decks.
  function pier(p){
   const min=p.h-1.45;
   if(min<2.349)return;
   const a=-Math.atan2(p.s,p.c);
   for(let u of primary?[-12.992,-6.468,0,6.468,12.992]:[-4.6,0,4.6]){
    const [x,,z]=p.at(u);
    if(motorRoad(x,z,null,5.76))return
   }
   for(let arm of primary?[-1,1]:[0]){
    const t=arm*p.w*.5,[x,y,z]=p.at(t);
    f.box(x,y-1.588,z,1.762,1.287,primary?13.788:slip?5.505:10.758,0xb5b6ad,a);
    for(let k of slip?[0]:[-1,1]){
     const u=t+k*(primary?4.013:2.932),[X,Y,Z0]=p.at(u),b=height(X,Z0)-.26;
     const h=Y-b-1.871;
     if(h<.87)continue;
     f.post(X,b+h*.5,Z0,.895,h,0x9b9f9a);
     f.post(X,b+.392,Z0,1.175,.826,0xb1b2a9);
     f.post(X,Y-2.181,Z0,1.164,.677,0xa2a69f)
    }
   }
  }
  let p=section(0),lastPier=-11;
  for(let j=0;j<N;j++){
   const q=section(j+1),d=(p.d+q.d)*.5;
   const paintLine=(u,v,w,col,y=.037)=>g.quad(p.at(u-w/2,y),p.at(u+w/2,y),q.at(v+w/2,y),q.at(v-w/2,y),col);
   const top=(u,v,k,l,t,c)=>g.quad(p.at(u,t),p.at(v,t),q.at(l,t),q.at(k,t),c);
   const wall=(u,v,h,H,c)=>g.quad(p.at(u,h),p.at(u,H),q.at(v,H),q.at(v,h),c);
   const bands=primary&&p.h<1.9?8:2;
   for(let k=-bands;k<bands;k++)top(p.w*k/bands,p.w*(k+1)/bands,q.w*k/bands,q.w*(k+1)/bands,0,
    primary?0x73777c:0x7e8386);
   top(-p.w+.072,p.w-.072,-q.w+.072,q.w-.072,-.894,0x858885);
   const high=p.h>.5||q.h>.5;
   if(high&&d-lastPier>(primary?33.472:29.616)&&p.h>3.8){
    pier(p);lastPier=d
   }
   for(let sign of [-1,1]){
    const r=sign*p.w,s=sign*q.w;
    wall(r,s,-.954,.037,0x9da19d);
    const a=r-sign*.593,b=s-sign*.593;
    top(a,r,b,s,.063,0xbcc0ba);
    // Open the edge where the collector road meets this main carriageway.
    const x=(p.x+q.x)*.5;
    const merge=primary&&(sign===1&&i===4&&(x>142&&x<290||x>541&&x<657)||
     sign===-1&&i===118&&x>796&&x<947||sign===1&&i===118&&x>936&&x<1013)||
     slip&&d<103;
    if(!merge){
     paintLine(a-sign*.396,b-sign*.396,.174,paint);
     if(high){
      const T=railHeight;
      wall(a,b,.022,.557,0xb8b9af);
      wall(r,s,.022,.557,0x9c9e97);
      top(a,r,b,s,.558,0xd3d3c9);
      const u=(r+a)/2,v=(s+b)/2;
      wall(u,v,.779,T,0x8b9b9d);
      paintLine(u,v,.218,0xc4c8bf,T);
      const [X,Y,Z0]=p.at(u,.768);
      f.box(X,Y,Z0,.168,.508,.147,steel)
     }
    }
    if(primary){
     if((j+(sign===1?0:1))%3===0){
      paintLine(sign*p.w*.308,sign*q.w*.308,.19,paint);
      paintLine(sign*p.w*.541,sign*q.w*.541,.19,paint)
     }
     paintLine(sign*p.w*.092,sign*q.w*.092,.158,paint);
     if(!(merge&&i===118))paintLine(sign*p.w*.782,sign*q.w*.782,.166,paint);
     top(sign*.316,sign*.47,sign*.316,sign*.47,.668,0xced1cc);
     wall(sign*.493,sign*.493,.021,.692,0xbdbeb4);
     if(high){
      wall(.914*sign*p.w,.914*sign*q.w,-1.482,-.882,0x797f7c);
      wall(1.487*sign,1.487*sign,-1.482,-.882,0x797f7c);
      top(1.487*sign,.914*sign*p.w,1.487*sign,.914*sign*q.w,-1.481,0x888b88)
     }
    }
   }
   if(primary)top(-.492,.492,-.492,.492,.692,0xd1d2c7);
   else if(!slip)paintLine(0,0,.193,amber);
   if(j>0&&j%23===0&&high){
    for(let k of primary?[-1,1]:[0]){
     const [x,y,Z0]=p.at(k*8,.081);
     f.box(x,y+.012,Z0,.193,.069,primary?14.524:p.w*1.76,0x414b50,-Math.atan2(p.s,p.c))
    }
   }
   p=q
  }
  return true
 }
 return {prepare,station,deck,clearance,surface,paint:paintRoad}
})();
