'use strict';
// Wuxi–SEU plum garden east of the South Gate. Use the named 2024
// overhead view and the existing paths as anchors. Dimensions, roof
// profiles and rockwork are estimates. +x follows the road to the east.
const PlumGarden=(()=>{
 const X=210,Z=562,A=-.115,C=Math.cos(A),S=Math.sin(A),base=-1.4;
 const at=(x,z)=>[X+C*x-S*z,Z+S*x+C*z];
 const local=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const paper='https://m.thepaper.cn/newsDetail_forward_25977239';
 const places=[
  ['xiang','香海堂',-3,28.633,21.88,13.635,8.512,'梅园正堂 无锡市捐建 东南大学梅园'],
  ['snow','香雪轩',13.391,38.606,8.727,13.02,5.549,'梅园内院'],
  ['clear','清芬轩',24.353,4.418,8.695,8.24,6.193,'梅园水榭'],
  ['both','宜两亭',17.458,-36.587,5.39,4.787,7.254,'梅园六角亭 无锡梅园'],
  ['portal','芳馨',-45.884,-1.266,5.366,13.046,5.783,'梅园门廊 梅园题石 芳馨天下']
 ];
 const water=[
  // A wide central pool, two shallow lobes and the east rockery.
  [[-31.266,-7.3],[-29.338,-8.916],[-28.888,-12.817],[-25.474,-15.127],
   [-20.68,-16.463],[-16.456,-14.649],[-14.427,-12.426],[-8.322,-11.322],
   [-4.429,-10.84],[1.712,-10.981],[4.507,-12.784],[3.666,-15.674],
   [2.919,-18.833],[5.665,-21.65],[11.77,-23.26],[17.977,-22.409],
   [20.653,-19.114],[20.854,-16.483],[19.214,-13.241],[16.667,-12.029],
   [13.438,-12.239],[11.264,-11.362],[10.848,-9.052],[13.759,-6.325],
   [15.134,-5.083],[19.56,-5.516],[20.05,-2.546],[19.19,1.561],[20.46,4.572],
   [20.036,9.273],[16.8,10.395],[13.451,9.902],[10.145,12.447],
   [7.599,15.491],[-13.458,15.504],[-18.372,16.307],[-21.21,15.878],
   [-23.654,13.994],[-23.882,11.956],[-27.104,10.404],[-30.14,9.651],
   [-31.593,6.667],[-31.817,3.848],[-31.832,-6.527]],
  [[16.147,23.622],[19.853,21.467],[23.265,18.593],[26.628,17.554],[29.617,19.476],
   [31.724,24.731],[30.552,29.798],[28.528,32.272],[24.104,32.944],[20.713,31.836],
   [16.832,30.134],[15.612,27.096]],
  [[-31.071,18.006],[-27.22,15.68],[-24.588,16.433],[-23.313,19.006],
   [-24.253,22.084],[-22.514,24.823],[-22.53,30.775],[-25.774,32.818],
   [-28.87,31.959],[-30.434,28.672],[-30.108,24.33],[-31.735,21.619]]
 ];
 const mask=new WeakSet();
 function prepare(d,paths){
  if(d.k!=='seu'||mask.has(d)||d.areas[16]?.[4]!=='梅园')return;
  mask.add(d);
  const grid=d.r*2/(d.g-1);
  for(let j=Math.floor((Z-60+d.r)/grid);j<(Z+65+d.r)/grid;j++){
   for(let i=Math.floor((X-72+d.r)/grid);i<(X+63+d.r)/grid;i++){
    const [x,z]=local(i*grid-d.r,j*grid-d.r);
    // A short, graded bank returns to the existing ground before the ring path.
    const t=clamp(Math.max(x-38,-x-52,z-45,-z-29)/9,0,1);
    const pad=1-clamp((Math.hypot(x-17.458,z+36.587)-5.963)/5.91,0,1);
    if(t<1||pad>0){
     const k=j*d.g+i;
     d.ht[k]=Math.round(lerp(lerp(base*10,d.ht[k],t),-10,pad))
    }
   }
  }
  for(const [key,n,x,z,w,h,H,alias] of places){
   const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>at(x+i*w/2,z+j*h/2));
   const [u,v]=at(x,z);
   d.b.push({id:'seu-plum-'+key,x:u,z:v,h:H,l:1,p:[p],k:'garden',n,alias,zh:'',s:0,a:Math.round(w*h),roof:'',i:1,
    plum:key,sourceLabel:'东大梅园 · 2024 年实景与原园路，尺寸估计',sourceUrl:paper})
  }
  for(let [k,ps] of water.entries()){
   const a=ps.reduce((q,[x,z],i)=>{
    const [u,v]=ps[(i+1)%ps.length];return q+x*v-z*u
   },0);
   d.areas.push(['water',[ps.map(p=>at(...p))],'',[],['梅园水池','梅园东池','梅园西池'][k],Math.abs(a)*.5])
  }
  // No random crowns through the water or the small gallery.
  d.trees=d.trees.filter(([x,z])=>{
   if(x<149||x>260||z<514||z>617)return true;
   const [u,v]=local(x,z);return u>34||v>49||u< -51||v< -37
  });
  if(d.gardens)d.gardens.benches=d.gardens.benches.filter(([x,z])=>Math.hypot(x-234.8,z-536.3)>1);
  // Align the two path segments with the open sides of Yiliang Pavilion.
  const crossing=d.roads[598];
  if(crossing?.[0]==='walk'&&crossing[2].length===8)
   crossing[2].splice(1,1,...[[17.744,-40.433],[17.078,-31.923],[21.127,-29.518]].map(p=>at(...p)));
  for(let i of [11,164,165,387,388,595,596,597,598,599]){
   const road=d.roads[i];
   if(road?.[0]==='walk'&&road[2][0][1]>451)paths.set(road[2],i===164||i===11||i===165?'seuStone':'seuWalk')
  }
 }
 const ash=0xdad9cd,stone=0xd2c9b7,pale=0xf2eee0,grey=0x939288,slate=0x393e44;
 const tile=0x474b51,shadow=0x252934,teak=0x854237,red=0x81362b,walnut=0x642f27,black=0x371d1b;
 const glass=0x424748,joint=0xa8a194;
 const trim=(s,x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const quad=(s,p,q,r,t,col)=>s.tops.quad(s.v(...p),s.v(...q),s.v(...r),s.v(...t),col,1,1,s.i);
 const tri=(s,p,q,r,col)=>s.tops.tri(s.v(...p),s.v(...q),s.v(...r),col,undefined,s.i);
 const pin=(s,x,y,z,r,h,c)=>s.f.post(...s.v(x,y,z),r,h,c);
 const between=(s,[x,z],[u,v])=>setAxis(s,(u+x)/2,(v+z)/2,Math.atan2(v-z,u-x));
 function rail(s,x,z,width,level,height=.55,n=3,solid=true){
  const gap=width/n;
  for(let j=0;j<=n;j++){
   const u=x-width/2+j*gap;
   trim(s,u,level+height*.48,z,.206,height+.037,.216,ash);
   trim(s,u,level+height+.034,z,.221,.098,.229,pale)
  }
  trim(s,x,level+height*.787,z,width,.148,.186,pale);
  trim(s,x,level+.061,z,width+.18,.129,.246,ash);
  if(solid)addShape(rectangle(x,z,width+.21,.22).map(p=>s.pt(...p)),s.base+level,s.base+level+height+.071)
 }
 function steps(s,x,z,w,top,bottom,count,run=.376){
  recordStairs(s,x,z+run*.5,w,top,count,run,.184,bottom);
  for(let i=0;i<count;i++){
   const y=lerp(top,bottom,i/count),v=z+run*(i+.5);
   s.box(x,y*.5-.12,v,w,y+.24,run+.014,stone);
   trim(s,x,y-.037,v+run*.428,w+.013,.081,.147,pale);
   trim(s,x,y-.074,v+run*.547,w,.027,.033,joint)
  }
 }
 function post(s,x,z,y,h,r=.129){
  s.post(x,y+h/2,z,r,h,walnut);
  pin(s,x,y+.087,z,r*1.397,.214,ash);
  pin(s,x,y+.178,z,r*1.226,.047,grey);
  for(let k=0;k<3;k++)trim(s,x,y+h-.407+k*.151,z,r*(2.872+1.411*k),.147,r*(2.345+.461*k),k===1?red:black);
  addShape(rectangle(x,z,r*1.887,r*1.887).map(p=>s.pt(...p)),s.base+y,s.base+y+h)
 }


 // One curved surface per roof plane, with a second return to show
 // the depth of the bargeboard at the upturned corners. The cap tiles
 // follow the slope; each row ends in a small rounded drip.
 function tiles(s,point,width,rows=6,detailed=true){
  const n=Math.ceil(width/(detailed?.264:.326));
  const lift=([x,y,z],h)=>[x,y+h,z];
  const colors=[0x4f5256,0x4a4e51,0x52555b,0x515357,0x55595b];
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n,a=(j+.306)/n,b=(j+.497)/n,c=(j+.701)/n;
   for(let k=0;k<rows;k++){
    const l=k/rows,h=(k+1)/rows;
    quad(s,point(u,l),point(u,h),point(v,h),point(v,l),k===0?0x343941:tile);
    if(!detailed)continue;
    const high=t=>lift(point(b,t),.074*(1-t*.309));
    quad(s,point(a,l),point(a,h),high(h),high(l),colors[(j+4*k)%5]);
    quad(s,high(l),high(h),point(c,h),point(c,l),colors[(j+1+2*k)%5])
   }
   const P=t=>point(t,0),p=P(u),q=P(v);
   quad(s,p,q,lift(q,-.189),lift(p,-.189),black);
   quad(s,lift(p,-.19),lift(q,-.19),lift(q,-.297),lift(p,-.297),red);
   quad(s,lift(p,-.287),lift(point(u,.254),-.398),lift(point(v,.254),-.398),lift(q,-.287),walnut);
   if(detailed){
    const h=P(b),mid=lift(h,.072),low=lift(h,-.065);
    tri(s,P(a),mid,low,0x747579);tri(s,mid,P(c),low,0x626665)
   }
  }
 }
 // q=0 is a simple gable, q>0 the lower hip of the main hall.
 function roof(s,y,w,d,h,q=0,flare=.31,detail=true){
  const W=w*.5,D=d*.5,t0=q?.51:1;
  const edge=t=>W-q*Math.min(1,t/t0);
  const rise=t=>h*(t*.392+t*t*.608);
  const curve=(u,t)=>flare*Math.pow(Math.abs(u),6.7)*(Math.pow(1-t,2.43)+.246*t);
  const v=(u,t)=>[u*edge(t),y+rise(t)+curve(u,t),D*(1-t)];
  const tube=(t,fn,r,col,n=12)=>{
   let p=fn(0);
   for(let j=1;j<=n;j++){const a=fn(j/n);brace(t,p,a,r,col,5);p=a}
  };
  for(const dir of [-1,1]){
   const t=dir<0?setAxis(s,0,0,PI):s;
   tiles(t,(a,b)=>v(2*a-1,b),w,detail?6:3,detail);
   tube(t,k=>v(2*k-1,0),.089,slate,16);
   // The eave purlin and closely spaced timber rafter tails.
   trim(t,0,y-.278,D*.721,w-.421,.243,.214,walnut);
   const n=Math.floor(w/.433);
   for(let i=0;i<=n;i++){
    const u=i/n*2-1;
    const a=v(u,0),b=v(u,.232);
    a[1]-=.212;b[1]-=.337;
    brace(t,b,a,.053,black,4)
   }
   const adjust=(p,h)=>[p[0],p[1]+h,p[2]];
   const edgePoint=(u,b)=>adjust(v(1,t0*b),.152+flare*.12*(1-b));
   tube(t,k=>edgePoint(0,k),.131,slate,8);
   tube(t,k=>adjust(edgePoint(0,k),-.218),.131,red,8);
   if(q){
    const side=(u,b)=>{
     let m=t0*b,k=u*2-1;
     const [x,a,z]=v(1,m);
     return [x,a+(Math.pow(Math.abs(k),5.67)-1)*curve(1,m),k*z]
    };
    tiles(t,side,d,4,true);
    tube(t,k=>adjust(side(k,0),.048),.087,slate,16);
    tube(t,k=>adjust(side(k,1),.076),.123,slate,8);
    const corner=v(1,0);
    brace(t,adjust(corner,.187),[corner[0]+.177,corner[1]+.637,corner[2]+.215],.097,slate,5)
   }
   const a=q?t0:0;
   for(let side of [-1,1]){
    const r=t=>{const [x,y,z]=v(side,t);return [x,y,z]};
    tube(t,k=>adjust(r(a+(1-a)*k),.055),.087,slate,6);
    tube(t,k=>adjust(r(a+(1-a)*k),-.129),.117,red,6);
    // Gable wall between the two sides of a pitched roof.
    if(side===1){
     for(let j=0;j<7;j++){
      const u=a+(1-a)*j/7,b=a+(1-a)*(j+1)/7;
      const [x,Y,z]=v(side,u),[,V,vv]=v(side,b);
      const sk=x-.443,lo=q?y+rise(a)-.177:y-.292;
      for(let k of [-1,1])quad(t,[sk,lo,z*k],[sk,lo,vv*k],[sk,V-.085,vv*k],[sk,Y-.085,z*k],pale)
     }
    }
   }
   const e=edge(1),top=y+h;
   brace(t,[e-.023,top+flare*.198,0],[e+.29,top+.348+flare*.268,0],.119,slate,6);
   if(q){
    const v0=y+rise(a)+.153;
    trim(t,e-.419,v0,0,.235,.216,d*(1-a),red);
    trim(t,e-.364,(v0+top)/2,0,.172,top-v0,.147,walnut);
    for(const sign of [-1,1]){
     brace(t,[e-.346,top-.393,0],[e-.346,v0+.037,sign*d*(1-a)*.395],.086,teak,5);
     trim(t,e-.34,v0+.516,.633*sign,.221,.511,.283,teak)
    }
   }
  }
  const m=w-2*q;
  trim(s,0,y+h+.086,0,m+.24,.287,.413,slate);
  trim(s,0,y+h+.264,0,m+.336,.116,.421,0x62646a);
  // Retain a walkable space below the eave and give the ridge its
  // own collision volume, separate from the box of the hall.
  for(let j=0;j<4;j++){
   const t=j/4;
   recordPrism(s,rectangle(0,0,2*edge(t),d*(1-t)),y+rise(t)-.26,y+rise(t+.25)+.185)
  }
 }
 function grill(s,x,z,w,bottom,h,n=4){
  const bay=w/n;
  trim(s,x,bottom+h/2,z,w,h,.134,black);
  for(let i=0;i<n;i++){
   const u=x+bay*(i+.5-n/2);
   trim(s,u,bottom+h*.538,z+.102,bay-.097,h*.647,.126,glass);
   trim(s,u,bottom+h*.127,z+.104,bay-.074,h*.244,.096,teak);
   trim(s,u,bottom+h*.968,z+.099,bay-.069,h*.089,.104,red);
   for(let q of [-1,1])trim(s,u+q*(bay/2-.027),bottom+h*.503,z+.144,.052,h,.102,walnut);
   for(let f of [.072,.224,.266,.786,.862,.93])trim(s,u,bottom+h*f,z+.173,bay,.067,.081,walnut);
   for(let q of [-1,1]){
    trim(s,u+q*bay*.216,bottom+h*.533,z+.178,.035,h*.52,.042,black);
    for(let v of [.315,.67]){
     trim(s,u+q*.355*bay,bottom+h*v,z+.176,bay*.261,.039,.074,teak);
     trim(s,u+q*.365*bay,bottom+h*(v+.054),z+.187,.037,h*.105,.058,red)
    }
   }
   trim(s,u,bottom+h*.298,z+.162,bay*.716,.038,.065,red);
   trim(s,u,bottom+h*.721,z+.162,bay*.716,.043,.065,teak);
   for(let k=-2;k<=2;k++)trim(s,u+k*bay*.179,bottom+h*.895,z+.134,.037,h*.102,.042,teak)
  }
  for(let q of [-1,1])trim(s,x+q*w*.5,bottom+h*.5,z+.166,.149,h+.269,.181,teak);
  trim(s,x,bottom+h+.091,z+.066,w+.294,.206,.311,black)
 }
 function porch(s,length,z,top,base,n){
  const bay=length/n;
  for(let j=0;j<=n;j++)post(s,bay*(j-n/2),z,base,top-base,.153);
  for(const [g,h,d,c]of [[.51,.15,.28,red],[.264,.3,.308,black],[.096,.077,.352,teak]]){
   trim(s,0,top-g,z,length+.571,h,d,c)
  }
  for(let j=0;j<n;j++){
   const x=bay*(j-(n-1)/2);
   trim(s,x,top-.738,z,bay-.185,.042,.087,walnut);
   for(let k=0;k<9;k++){
    const v=x+bay*(k-4)/9;
    trim(s,v,top-.642,z,.044,.247,.064,red);
    if(k%2)trim(s,v,top-.681,z,bay*.109,.033,.105,red)
   }
  }
 }


 function mainHall(g){
  // Xianghai faces north across the pool. Its terrace has two levels:
  // a broad waterfront platform, then three steps to the timber porch.
  const s=setAxis(g,-3,28.633,PI),deck=.983,stage=.443;
  const w=21.718,d=13.474;
  deckSlab(s,0,0,w,d,deck,1.231,ash);
  deckSlab(s,0,9.942,22.692,6.514,stage,.789,stone);
  s.box(0,.179,13.159,22.86,.479,.269,grey);
  trim(s,0,.379,13.235,22.923,.121,.336,pale);
  rail(s,0,13.004,22.398,stage,.532,11);
  for(let q of [-1,1]){
   rail(s,q*7.176,6.472,5.503,deck,.427,3);
   const t=setAxis(s,10.799*q,0,-q*PI/2);
   rail(t,-4.226*q,0,3.42,deck,.42,2);
   steps(t,0,0,4.662,deck,.088,5,.38);
   trim(s,7.483*q,.592,6.746,6.816,.132,.128,grey);
   for(let j=0;j<3;j++)trim(s,7.51*q,deck-.134*j-.064,6.763,6.956,.069,.116,pale)
  }
  steps(s,0,6.647,8.062,deck,stage,3,.447);
  for(let i=-2;i<=2;i++)trim(s,0,stage+.026,10.738+i*.932,22.16,.012,.018,joint);
  for(let j=-7;j<=7;j++)trim(s,1.435*j,stage+.027,10.7,.018,.013,4.523,joint);
  trim(s,0,stage+.038,10.351,4.121,.037,2.547,0x686d6e);
  // Inner hall kept closed. The four outer galleries are walkable.
  s.block(0,0,15.322,8.41,deck-.021,4.394,0,walnut);
  trim(s,0,1.376,0,15.634,.775,8.717,ash);
  for(let i=0;i<4;i++){
   const t=setAxis(s,0,0,i*PI/2),front=!(i%2);
   const length=front?19.824:11.657,side=front?5.828:9.912;
   const h=front?4.223:7.666,wide=front?15.43:8.424,n=front?5:3;
   porch(t,length,side,5.149,deck,n);
   for(let k=0;k<n;k++){
    const x=wide*((k+.5)/n-.5),door=front&&k===2,bottom=door?1.035:1.745;
    grill(t,x,h,wide/n-.129,bottom,4.591-bottom,4);
    if(door)for(let q of [-1,1])pin(t,.137*q,2.048,h+.227,.045,.249,0xc08839)
   }
   trim(t,0,4.676,h+.151,wide+.265,.173,.234,red);
   trim(t,0,4.958,h+.169,wide+.316,.327,.468,black);
   for(let j=-6;j<=6;j++)trim(t,j*length/13,4.999,(h+side)/2,.131,.159,side-h+.17,teak);
   trim(t,0,5.132,(h+side)/2,length+.317,.146,side-h+1.831,walnut)
  }
  trim(s,0,5.244,0,20.68,.196,12.374,walnut);
  roof(s,5.397,24.673,15.973,3.304,3.52,1.079)
 }
 // Small side hall facing the inner courtyard.
 function snowHall(g){
  const s=setAxis(g,13.391,38.606,PI/2),D=3.99,X=6.414;
  deckSlab(s,0,0,X*2+.329,D*2+.396,.36,.629,pale);
  s.block(0,-.661,2*X,6.621,.347,3.231,0,pale);
  trim(s,0,.465,0,2*X+.127,.481,2*D-.466,grey);
  for(let i of [-1,1]){
   trim(s,i*X,1.815,.02,.218,3.609,7.918,pale);
   trim(s,i*X,1.791,-.687,.315,1.427,1.711,red);
   trim(s,i*X,1.827,-.687,.348,1.265,1.505,glass);
   trim(s,i*X,1.827,-.687,.366,1.285,.064,walnut);
   const t=setAxis(s,0,0,i<0?PI:0);
   for(let k=-1;k<=1;k++){
    const low=k===0?.399:1.263;
    grill(t,k*3.938,i<0?3.989:2.703,3.814,low,3.231-low,4)
   }
  }
  for(let k of [-1,1]){
   post(s,k*2.033,3.441,.36,3.193,.106);
   trim(s,k*4.3,.783,2.65,4,.832,.786,pale)
  }
  for(let k of [-1,1]){
   trim(s,k*3.944,1.267,2.72,.166,2.497,.138,red);
   for(let i of [-1,1])trim(s,k*.297+i*.24,1.313,2.967,.051,.214,.08,0xbda668)
  }
  trim(s,0,3.29,3.342,12.58,.304,1.862,black);
  steps(s,0,4.158,4.226,.36,.087,2);
  roof(s,3.62,14.031,9.257,1.714,0,.292)
 }
 function waterHouse(g){
  const s=setAxis(g,24.353,4.418,PI/2);
  // Qingfen: a light wall and a recessed window on each return,
  // with an open shaded veranda cantilevered just above the water.
  deckSlab(s,0,0,8.231,8.86,.873,.37,pale);
  for(const k of [-1,1]){
   for(const x of [1.966,3.745])s.box(x*k,.207,4.163,.348,.681,.443,grey);
   s.box(k*3.938,2.412,-.311,.342,4.111,7.944,pale);
   trim(s,k*3.933,2.421,-.73,.355,1.842,2.127,walnut);
   trim(s,k*3.945,2.421,-.729,.367,1.583,1.92,glass);
   for(let j=-1;j<=1;j++)trim(s,k*3.951,2.421,-.728+j*.456,.39,1.644,.058,black);
   post(s,k*2.866,3.839,.873,3.464,.132)
  }
  s.box(0,1.745,-4.221,8.133,2.748,.259,pale);
  trim(s,0,3.748,-4.221,8.133,1.487,.272,pale);
  trim(s,0,2.37,-4.36,5.865,2.297,.341,walnut);
  trim(s,0,2.392,-4.455,5.391,2.042,.18,glass);
  for(let i=-6;i<=6;i++){
   trim(s,i*.444,2.394,-4.553,.052,2.122,.085,walnut);
   if(i%2===0)trim(s,i*.444,2.391,-4.554,.115,2.192,.141,teak)
  }
  for(let q of [-1,1])trim(s,0,2.393+q*.731,-4.55,5.437,.061,.086,walnut);
  s.box(0,.273,-.968,8.05,1.171,6.652,grey);
  s.box(0,2.387,1.874,7.768,3.149,.274,black);
  for(let j=-1;j<=1;j++)grill(s,j*2.334,2.044,2.232,.994,2.958,3);
  // Low slatted seat beside the water.
  s.box(0,1.103,4.054,7.87,.133,.568,teak);
  s.box(0,1.562,4.237,7.697,.117,.154,red);
  for(let j=-16;j<=16;j++)trim(s,j*.224,1.335,4.226,.056,.445,.075,walnut);
  trim(s,0,.243,3.559,7.395,.473,.074,0x343636);
  trim(s,0,4.132,1.121,8.421,.348,6.016,walnut);
  roof(s,4.381,9.228,9.629,1.914,0,.321)
 }


 function pavilion(g){
  // Six concave roof bays rise to a central finial. Ridge ends and
  // seat backs fan out beyond the column ring, leaving two facing portals.
  const s=setAxis(g,17.458,-36.587,.08),floor=.398;
  const peak=6.334;
  const apothem=1.978,pi=Math.PI/3;
  const ring=s.ring(0,0,2.615,6);
  const pad=s.ring(0,0,4.32,6);
  s.mass(pad,-.534,.614,0,stone,pale);
  addShape(pad.map(q=>s.pt(...q)),s.base-.543,s.base+.08,()=>s.base+.08);
  s.mass(ring,-.523,floor+.523,0,ash,pale);
  addShape(ring.map(q=>s.pt(...q)),s.base-.534,s.base+floor,()=>s.base+floor);
  for(let i=0;i<6;i++){
   const a=i*pi,t=setAxis(s,0,0,-a);
   const p=(u,v)=>{
    const f=u*2-1,r=1-v,extent=r*(2.968+.255*(f**4)*r);
    const y=3.731+2.603*(v**1.917)+.849*Math.pow(Math.abs(f),3.4)*r*r;
    return [f*extent/Math.sqrt(3),y,extent]
   };
   tiles(t,p,3.734,9,true);
   for(let j=0;j<12;j++){
    const lift=(i,h)=>{const v=p(1,i/12);v[1]+=h;return v};
    brace(t,lift(j,.097),lift(j+1,.097),.108,shadow);
    brace(t,lift(j,.254),lift(j+1,.254),.081,slate);
    brace(t,lift(j,-.05),lift(j+1,-.05),.126,slate);
    const lo=(f,k)=>{const v=p(f,k/12);v[1]-=.151;return v};
    quad(t,lo(0,j),lo(1,j),lo(1,j+1),lo(0,j+1),black)
   }
   const [x,h,z]=p(1,0);
   brace(t,[x,h+.119,z],[x+.175,h+.611,z+.311],.103,shadow,6);
   brace(t,[x+.183,h+.617,z+.319],[x+.043,h+.621,z+.218],.077,slate);
   post(t,apothem/Math.sqrt(3),apothem,floor,3.29,.126);
   trim(t,0,3.569,apothem,2.465,.294,.246,teak);
   trim(t,0,3.319,apothem,2.371,.074,.058,walnut);
   trim(t,0,3.04,apothem,2.283,.063,.063,black);
   for(let j=-2;j<=2;j++){
    const u=j*.421;
    trim(t,u-.15,3.229,apothem,.033,.151,.063,walnut);
    trim(t,u-.031,3.158,apothem,.269,.033,.063,walnut);
    trim(t,u+.119,3.106,apothem,.036,.148,.062,walnut)
   }
   for(let j of [-1,1]){
    brace(t,[j*1.161,3.217,apothem],[j*.677,3.506,apothem],.054,walnut);
    brace(t,[j*1.121,3.546,apothem],[j*x,4.367,z],.093,black)
   }
   if(i===0||i===3){
    steps(t,0,2.229,1.912,floor,.036,2,.318);
    continue
   }
   // White curb and the angled timber balustrade.
   t.box(0,floor+.185,1.95,2.255,.412,.401,pale);
   addShape(rectangle(0,1.953,2.25,.448).map(q=>t.pt(...q)),t.base+floor,t.base+floor+.851);
   t.box(0,floor+.424,1.956,2.372,.123,.573,teak);
   t.box(0,floor+.793,2.145,2.439,.128,.164,walnut);
   for(let j=-5;j<=5;j++){
    const u=j*.193;
    brace(t,[u,floor+.427,1.984],[u*1.062,floor+.805,2.148],.039,teak,4)
   }
   rail(t,0,3.449,3.529,.063,.38,2)
  }
  for(let i=0;i<3;i++){
   const r=1.845-i*.488;
   s.band(0,0,r,r-.152,3.713+i*.41,3.851+i*.41,teak,6)
  }
  s.cap(s.ring(0,0,.84,6),4.641,black);
  for(const [y,r,R,h] of [[peak,.491,.254,.211],[peak+.211,.223,.151,.211],[peak+.422,.132,.247,.257],[peak+.679,.247,.179,.246],[peak+.925,.187,.058,.061]]){
   s.band(0,0,r,R,y,y+h,slate,12)
  }
  for(let k=0;k<5;k++)recordPrism(s,s.ring(0,0,3.48*(1-k/5),6),3.447+(.513*k),4.773+.562*k)
 }
 // Whitewashed wall with a framed opening. For the round windows the
 // plaster strips really stop at a hole, including the reverse side.
 function wall(s,w,h,round=false){
  if(!round){
   s.box(0,(h-.317)/2,0,w,h+.317,.221,pale)
  }else{
   const y=h*.534,r=Math.min(.675,w*.364,h*.324);
   for(let q of [-1,1]){
    s.box(0,q<0?(y-r-.317)/2:(h+y+r)/2,0,w,q<0?y-r+.317:h-y-r,.219,pale);
    s.box(q*(w/2+r)/2,y,0,w/2-r,2*r+.014,.218,pale)
   }
   for(let j=0;j<24;j++){
    const p=(k,z,scale)=>{
     const a=k*Math.PI/12,c=Math.cos(a),s=Math.sin(a);
     const l=scale===2?r/Math.max(Math.abs(c),Math.abs(s)):r*scale;
     return [l*c,y+l*s,z]
    };
    for(let k of [-1,1]){
     const z=k*.109;
     quad(s,p(j,z,1),p(j,z,2),p(j+1,z,2),p(j+1,z,1),pale);
     brace(s,p(j,k*.121,1),p(j+1,k*.121,1),.058,grey,5)
    }
    quad(s,p(j,.114,1),p(j,-.114,1),p(j+1,-.114,1),p(j+1,.114,1),grey)
   }
   for(let j=-2;j<=2;j++){
    const x=r*j*.299,l=Math.sqrt(r*r-x*x);
    trim(s,x,y,0,.032,l*2,.039,walnut);
    trim(s,0,y+x,0,l*2,.032,.039,walnut)
   }
  }
  trim(s,0,.161,0,w+.018,.352,.291,grey);
  trim(s,0,h-.136,0,w+.013,.138,.311,0xaba89e);
  s.box(0,h+.016,0,w+.054,.195,.453,slate);
  trim(s,0,h+.145,0,w+.061,.131,.267,shadow);
  const n=Math.round(w/.243);
  for(let j=0;j<n;j++)trim(s,((j+.5)/n-.5)*w,h+.105,0,.108,.14,.479,tile)
 }
 function portal(g){
  const s=setAxis(g,-45.884,-1.266,PI/2);
  deckSlab(s,0,0,13.046,5.366,.159,.521,ash);
  for(let q of [-1,1]){
   // In the entrance view the low wings are open under the tiles,
   // with a narrow framed light cut into each white gable end.
   const t=setAxis(s,q*4.422,0);
   roof(t,3.054,4.773,4.723,1.257,0,.173);
   const x=q*6.283;
   for(const v of [-1,1]){
    s.box(x,1.396,v*1.304,.361,3.122,1.484,pale);
    trim(s,x,1.566,v*.528,.397,1.348,.081,slate);
    trim(s,x,1.568+v*.622,0,.395,.084,1.118,slate);
    post(s,q*2.613,v*1.839,.145,3.532,.171);
    trim(s,q*6.036,1.561,v*1.784,.135,2.954,.163,walnut);
    trim(t,0,2.776,v*1.784,3.848,.176,.162,walnut);
    // Two-sided stools with cut-out meanders, below the open view.
    const z=1.8*v;
    trim(t,0,.589,z,3.406,.095,.399,teak);
    trim(t,0,.231,z,3.438,.087,.106,walnut);
    for(let j=-4;j<=4;j++){
     const a=.37*j;
     trim(t,a-.13,.396,z,.042,.291,.059,black);
     trim(t,a+.035,.414,z,.261,.042,.06,black);
     trim(t,a+.126,.491,z,.042,.138,.059,black);
     if(j%2===0)trim(t,a,.365,z,.121,.453,.324,walnut)
    }
    addShape(rectangle(0,z,3.422,.379).map(p=>t.pt(...p)),s.base+.131,s.base+.733)
   }
   s.box(x,.422,0,.363,1.044,1.222,pale);
   s.box(x,2.573,0,.361,.741,1.222,pale);
   trim(s,0,2.966,1.837*q,5.578,.213,.287,red);
   trim(s,0,3.335,1.862*q,5.718,.195,.38,teak);
   trim(s,0,3.166,1.837*q,5.47,.117,.081,black);
   for(let j=-22;j<=22;j++)trim(s,j*.111,3.151,1.85*q,.04,.264,.106,walnut)
  }
  trim(s,0,3.53,0,6.622,.175,4.193,walnut);
  roof(s,3.708,7.534,5.823,1.692,0,.177);
  // Keep the carved face planar and vary the block's sides and strata.
  const rock=setAxis(g,-54.146,4.417,PI/2-.147);
  let seed=537743;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const outline=[[-1.127,-.433],[-.438,-.981],[.953,-.773],[1.287,-.314],[1.228,.343],[.902,.571],[-.755,.552],[-1.106,.376]];
  const ring=(h,rx,rz,dx)=>{
   const a=[];
   for(let j=0;j<outline.length;j++){
    const [x,z]=outline[j],[u,v]=outline[(j+1)%outline.length];
    for(let i=0;i<4;i++){
     const f=i/4,U=lerp(x,u,f)*rx+dx;
     const face=Math.abs(U)<.646&&j===5&&h>1.357&&h<3.847;
     const noise=face?.037:.188;
     a.push([U+(rand()-.5)*noise,h+Math.sin(j*3.146+i*1.746+h*2.836)*.051+U*.063,lerp(z,v,f)*rz+(rand()-.5)*noise])
    }
   }
   return a
  };
  let prev=ring(-.211,.918,1.252,.05);
  for(let j=1;j<=23;j++){
   const h=-.211+j*.197,heel=h<1.112?-.079:0,dx=h<2.677?.086:-.037;
   const rx=.952+.041*Math.sin(h*3.7)+heel-(j===23?.146:0);
   const row=ring(h,rx,1.048+heel+.037*Math.cos(j*1.3),dx);
   for(let i=0;i<row.length;i++){
    const k=(i+1)%row.length;
    const col=j<6?[0x9a694d,0xa66e51,0xb48a61,0x966049]:[0xbba27b,0xc9b694,0xbbaa90,0xd2b994,0xc2ab8a];
    const tone=()=>col[Math.floor(rand()*col.length)];
    tri(rock,prev[i],prev[k],row[k],tone());
    tri(rock,prev[i],row[k],row[i],tone());
    if(j===23)tri(rock,row[i],row[k],[0,4.431,0],0xc5b591)
   }
   prev=row
  }
  recordPrism(rock,outline,0,4.326);
  rock.sign('梅',-.019,3.344,.641,.872,1.004,'#ffda67');
  rock.sign('園',-.014,2.342,.651,.878,1.014,'#ffda67')
 }
 function galleries(g){
  const route=[[24.361,8.116],[24.361,16.748],[14.571,23.517],[14.571,32.708]];
  function corridor(a,b,solid=true,door=false){
   const t=between(g,a,b),len=Math.hypot(a[0]-b[0],a[1]-b[1]);
   // The transversal bay spans five steps to the raised porch.
   const n=Math.max(2,Math.ceil(len/3.028)),rise=solid?0:.703;
   deckSlab(t,0,0,len+.154,3.093,.176,.411,ash);
   if(solid){
    // On the outside of the gallery a rectangular passage opens directly
    // onto the curved path, flanked by square and round framed openings.
    const x0=door?-.355:0;
    const L=len*.5;
    if(door){
     for(let i of [-1,1]){
      const x=x0+1.361*i,w=L-Math.abs(x);
      wall(setAxis(t,x+i*w/2,-1.39),w,2.774,true);
      trim(t,x,1.311,-1.393,.151,2.651,.27,grey)
     }
     t.box(x0,2.663,-1.388,2.763,.362,.237,pale)
    }else{
     const panels=Math.max(2,Math.floor(len/3.671));
     for(let j=0;j<panels;j++)wall(setAxis(t,len*((j+.5)/panels-.5),-1.371),len/panels+.01,2.766,j%2===0)
    }
   }
   for(let q of solid?[1]:[1,-1]){
    for(let j=0;j<=n;j++){
     const u=(len-.299)*(j/n-.5);
     post(t,u,q*1.312,.162,2.75+rise,.105)
    }
    trim(t,0,2.681+rise,q*1.314,len+.37,.214,.178,walnut);
    if(!door){
     for(let j=0;j<n;j++){
      const u=(len-.299)*((j+.5)/n-.5),width=(len-.299)/n;
      t.box(u,.371,q*1.312,width,.456,.36,pale);
      t.box(u,.621,q*1.314,width,.103,.396,red);
      t.box(u,.917,q*1.314,width,.081,.123,walnut);
      for(let k=-4;k<=4;k++)trim(t,u+width*k/10,.78,q*1.314,.043,.313,.053,walnut)
     }
    }
   }
   trim(t,0,2.871+rise,0,len+.427,.115,3.222,black);
   roof(t,3.032+rise,len+.939,3.793,.878,0,.103,false)
  }
  for(let i=1;i<route.length;i++)corridor(route[i-1],route[i],true,i===1);
  corridor([7.834,28.648],[14.43,28.648],false,true);
  // A clear approach to the two side stairways and the rear porch.
  steps(g,-3,35.32,5.124,.983,.087,5,.383);
  const z=46.447;
  for(let i=0;i<3;i++){
   wall(setAxis(g,-15.89+i*4.735,z),4.763,2.641,i!==1);
   wall(setAxis(g,1.023+i*3.609,z),3.637,2.641,i!==1)
  }
  wall(setAxis(g,-18.242,41.101,PI*.5),10.891,2.65,true);
  wall(setAxis(g,-21.279,35.643),6.476,2.648,true);
  wall(setAxis(g,-24.369,33.611,PI*.5),4.211,2.651);
  const gate=setAxis(g,-2.398,z);
  for(let q of [-1,1]){
   gate.box(q*1.397,1.55,0,.294,3.451,.469,pale);
   gate.box(q*1.231,1.341,0,.175,2.66,.188,red);
   trim(gate,q*1.382,.319,0,.368,.677,.619,grey)
  }
  gate.box(1.312,1.283,-.891,.099,2.462,1.207,walnut);
  pin(gate,1.236,1.199,-1.386,.036,.091,0xb38e55);
  gate.box(0,3.031,0,3.022,1.082,.437,pale);
  trim(gate,0,2.503,0,2.687,.131,.543,teak);
  roof(gate,3.516,4.081,1.572,.513,0,.138,true);
  // Inscription on the inner wall as shown in SEU's courtyard view.
  gate.box(0,2.949,-.276,1.977,.483,.108,0x5c6264);
  gate.sign('善至于止',0,2.945,-.341,1.768,.419,'#e5bf67',PI)
 }
 function build(s){
  const kind=s.b.plum;
  if(!kind)return false;
  s.x=X;s.z=Z;s.base=kind==='both'?height(...at(17.458,-36.587)):base;
  s.b.y=s.base+s.b.h;
  if(kind==='both')pavilion(s);
  if(kind==='portal')portal(s);
  if(kind==='clear')waterHouse(s);
  if(kind==='snow')snowHall(s);
  if(kind==='xiang'){mainHall(s);galleries(s)}
  return true
 }
 function paving(k){
  const s=k.site(X,Z,A);
  function pave(x,z,w,d,h=.059,col=0xddd5bd){
   k.ink(s,x,z,w,d,'#d2cbb7',.228);
   k.pavement(s,x,z,w,d,col,h,2.17)
  }
  pave(-57.16,-1.276,17.801,25.381,.066);
  pave(-67.65,-1.276,4.082,9.163,.061);
  pave(-39.29,-1.276,18.157,8.986,.074);
  pave(-32.727,-1.276,3.451,12.988,.083);
  pave(-2.413,50.008,2.911,8.742,.073);
  pave(-4.667,40.189,25.824,10.427,.079);
  pave(8.973,37.757,4.738,8.2,.071);
  pave(-17.411,25.122,6.679,18.631,.067);
  pave(-16.277,35.308,2.954,4.774,.076);
  pave(-14.639,18.892,2.657,5.471,.079);
  pave(8.711,21.978,4.046,12.728,.071);
  pave(11.547,31.81,4.752,2.571,.079);
  pave(11.813,25.899,3.628,3.093,.076);
  pave(11.337,23.239,1.851,3.746,.073);
  pave(17.461,-36.621,7.288,7.09,.075);
  // Interlocking buff diamonds in the blue-grey pebble paving.
  pave(-2.307,40.231,21.832,6.149,.095,0x94999c);
  for(let i=0;i<22;i++)for(let j=0;j<6;j++){
   const x=-12.674+i*.987,z=37.741+j*.997;
   const color=new T.Color([0xe4cfae,0xe4d4b6,0xe0c7a4][(i+2*j)%3]);
   const tile=(dx,dz)=>{
    const [u,v]=s.pt(x+dx,z+dz);return [u,height(u,v)+.111,v]
   };
   const a=tile(-.416,0),b=tile(0,-.419),c=tile(.416,0),d=tile(0,.419);
   k.areas.tri(a,d,c,color,[0,.103,.106,0,.212,.103]);
   k.areas.tri(c,b,a,color,[.212,.103,.106,.206,0,.103])
  }
  for(let q of [-1,1])pave(-2.31,40.231+q*3.151,21.924,.178,.101,0xbdb8af);
  // Frame the pool side in bands of pale stone.
  for(let i=-2;i<=2;i++)pave(-31.696-i*.313,-1.339,.165,11.462,.103,0xafa892);
  for(let i of [-1,1]){
   pave(-54.111,-1.319+i*3.321,22.416,.268,.086,0xb8a88f);
   pave(-39.328,-1.332+i*3.995,11.886,.349,.082,0xc5b399);
   pave(-57.131,-1.258+i*11.243,16,.241,.092,0xbaad9e)
  }
  const lamps=[[-61.316,-10.221],[-60.272,8.035],[-29.039,-19.104],[-39.91,22.134],[-9.686,44.519],[6.654,44.592],[-20.18,32.716],[11.965,18.263],[25.7,-8.777],[37.451,12.013],[22.396,-31.998],[12.331,-34.317],[-15.681,-28.541]];
  for(const [x,z]of lamps){
   const y=k.y(s,x,z);
   s.box(x,y+.478,z,.245,.895,.271,0x393937);
   s.box(x,y+.604,z,.274,.381,.299,0xfff4d5);
   for(let i of [-1,1])for(let j of [-1,1])s.box(x+i*.131,y+.62,z+j*.147,.028,.54,.028,black);
   s.box(x,y+.851,z,.344,.093,.361,0x333435);
   addShape(rectangle(x,z,.27,.288).map(a=>s.pt(...a)),s.base+y,s.base+y+.914);
   windowLights(s,x,z,y)
  }
  gardenPlants(k,s)
 }
 function windowLights(s,x,z,y){
  const [u,v]=s.pt(x,z);lamps.push(u,s.base+y+.775,v)
 }


 function gardenPlants(k,s){
  let seed=671503;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const stones=[],flowers=[],shrubs=[];
  const natural=(x,z,r,h,y=0)=>{
   const [u,v]=s.pt(x,z),a=rand()*tau;
   const c=[0xb19f80,0xc3a984,0xc6b9a6,0xcfbda1,0xaba799,0x9f9179][Math.floor(rand()*6)];
   stones.push([u,height(u,v)+y,v,r*(1+rand()*.49),h,r*(.64+rand()*.324),c,a]);
   if(h+y>.596)addShape(rectangle(x,z,r*1.36,r*1.232).map(q=>s.pt(...q)),height(u,v)-.11,height(u,v)+h*.787+y)
  };
  for(const [j,ps]of water.entries()){
   const line=segments([...ps,ps[0]]);
   for(let l=0;l<line.length;l+=.661+rand()*.742){
    const [x,z]=line.at(l);
    if(!j&&(x< -29.977&&Math.abs(z+1.235)<6.11||z>14.384&&x>-14.296&&x<8.271||x>18.747&&z>-1&&z<9.137))continue;
    if(j===1&&(x<17.4||x<26.882&&z<21.337))continue;
    natural(x,z,.795+rand()*.481,.451+rand()*.552);
    if(rand()>.379){
     const [u,v]=line.at(l,.632);
     natural(u,v,.35+rand()*.446,.337+rand()*.127)
    }
   }
  }
  // The higher outcrop is beyond the small neck of the pond.
  for(let j=0;j<19;j++){
   const a=j*2.456,r=2.62*Math.sqrt(j/19);
   natural(11.4+r*Math.cos(a),-24.23+r*.61*Math.sin(a),.667+rand()*.616,1.184+rand()*.986,1.369-r*.441)
  }
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8;
   natural(-54.115+2.494*Math.cos(a),4.418+1.94*Math.sin(a),.638,.298+rand()*.314)
  }
  for(let j=0;j<11;j++){
   const x=5.774+Math.cos(.62*j)*2.184,z=34.31+Math.sin(.62*j)*1.09;
   if(x>6&&z<33.8||z>35.295)natural(x,z,.317+.177*rand(),.348+.213*rand())
  }
  rockBorder(stones);
  const bush=(x,z,a=.58,red=false)=>{
   const [u,v]=s.pt(x,z),h=a*(.393+rand()*.276),b=red?[0x8e3e35,0x984938,0x7f3e34]:[0x486032,0x6a843e,0x5f7c2f,0x4e722d];
   shrubs.push([u,height(u,v)+.76*h,v,a,h,a*.89,b[Math.floor(rand()*b.length)],rand()*tau])
  };
  for(const [x,z,l,a,red]of [
   [-55.228,4.947,3.434,1.601,0],[-54.84,3.889,2.752,1.576,1],
   [6.717,34.963,4.174,.256,0],[4.776,43.836,4.085,-.056,1],
   [-12.84,43.617,6.183,.137,0],[-17.146,23.427,5.281,1.546,0],
   [16.898,16.357,6.392,-.373,0],[16.322,13.246,1.904,-.217,0],
   [-51.43,7.784,4.521,1.379,0],[-47.574,7.082,3.056,.087,1],
   [-59.26,8.691,6.34,0,0],[-54.05,6.291,4.651,.093,0],[-58,-9.489,10.64,0,1],
   [-24.948,-18.624,11.748,-.242,0],[-16.88,-15.61,7.833,.414,1],[5.46,-26.628,10.824,-.467,1],
   [25.49,-15.466,8.174,1.63,0],[17.95,13.376,4.054,-.053,1],[36.097,23.894,6.253,1.294,0],
   [-34.152,20.943,9.55,1.715,0],[26.758,-32.681,5.569,.323,1],[-11.595,49.638,9.268,-.116,0],
   [9.765,50.485,10.63,-.175,1],[-22.729,42.584,8.297,.672,1],[-15.724,39.552,3.114,1.524,0],
   [32.111,4.272,4.956,1.222,0],[-56.443,13.721,6.71,0,1],[10.553,-38.752,4.685,.024,0]
  ]){
   for(let i=-l/2;i<l/2;i+=.593)bush(x+Math.cos(a)*i+rand()*.34,z+Math.sin(a)*i+rand()*.42,.806+rand()*.631,red)
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  const bushDetail=canopyMesh(31,76);
  tileRows(shrubs,clusterGeometry([[0,0,0,1.071,1.214,1.067,.979],[-.463,-.212,.262,.763,.849,.552,.937],[.441,.17,.368,.667,.84,.726,1.079]]),mat,{cast:false,max:398,span:53,detail:bushDetail,lowDetail:true});
  treeParts.push({material:mat},{material:bushDetail.mat});
  for(let j=0;j<92;j++){
   const x=j>69?-27+rand()*4.94:10.324+rand()*9.02,z=j>69?-8.394+rand()*3.456:-3.223+rand()*9.514;
   const [u,v]=s.pt(x,z),r=.138+rand()*.154;
   flowers.push([u,base+.101,v,r,r,r,0xffffff,rand()*tau])
  }
  lilyPool(flowers);
  const trees=[];
  function put(x,z,scale){
   const [u,v]=s.pt(x,z);
   trees.push([u,height(u,v),v,scale,scale*(.879+.252*rand()),scale,0xffffff,tau*rand()]);
   addShape(rectangle(x,z,.394*scale,.394*scale).map(q=>s.pt(...q)),height(u,v)-.21,height(u,v)+1.834*scale);
   k.shadow.add(s,x,z,scale*3.44,scale*3.172,.54,.428)
  }
  // Leave the view across the water and the paved axis clear. The
  // smaller orchard trees on the slopes share a low, spreading crown.
  for(const [x,z] of [
   [-50.812,-11.828],[-36.423,15.587],[-40.335,24.39],[-34.622,30.608],[-28.274,40.314],[-27.589,52.724],
   [-36.111,39.221],[-18.446,50.148],[-14.222,50.814],[-7.581,50.053],[5.771,50.84],[13.41,50.27],
   [22.385,45.346],[23.08,37.115],[29.497,36.736],[33.933,27.64],[38.147,24.557],
   [33.744,8.91],[37.335,3.724],[41.913,12.376],[31.443,-8.851],[23.908,-6.579],
   [5.384,35.818],[-31.571,13.168],[-21.41,33.947],[-14.732,38.952],[6.394,43.188],
   [-24.97,-20.209],[-19.034,-18.659],[-10.746,-17.43],[-3.797,-15.792],[1.284,-23.611],
   [7.542,-29.455],[13.732,-29.561],[24.718,-28.414],[25.545,-21.915],[29.329,-18.032],
   [-29.551,-25.845],[-24.17,-33.725],[-17.322,-30.585],[-8.561,-31.912],[-1.587,-32.027],
   [-13.653,-39.061],[-6.487,-41.024],[3.011,-38.344],[10.492,-38.744],[25.137,-38.744],[33.414,-33.523],
   [-56.431,15.924],[-54.278,26.393],[-47.926,34.353],[-46.549,49.925],[-51.382,-25.159]
  ])put(x,z,.734+rand()*.377);
  const ok=manualPlantingClear();
  for(let i=0;i<196;i++){
   const x=37+rand()*111,z=-49+rand()*95,[u,v]=s.pt(x,z);
   if(!inside(u,v,D.areas[16][1])||!ok([u,v])||motorRoad(u,v,null,3.901))continue;
   if(x>109&&x<130&&z>-9&&z<24)continue;
   if(trees.some(q=>Math.hypot(q[0]-u,q[2]-v)<6.99)||D.trees.some(q=>Math.hypot(q[0]-u,q[1]-v)<5.992))continue;
   put(x,z,.773+.54*rand())
  }
  plums(trees)
 }
 // An asymmetrical forked trunk and short overhanging branches. In the
 // winter setting the leaves drop and the pale and red blossom clusters
 // appear on the shoots. Geometry and colours are generated locally.
 function plums(trees){
  const bark=new ModelParts(),buds=new ModelParts(),leaves=[],shoots=new Grove.MeshBuilder();
  const t={v:(x,y,z)=>[x,y,z],i:-1,tops:bark},wood=0x504032;
  const branch=(a,b,r,n=5)=>brace(t,a,b,r,wood,n,bark);
  const trunk=[[0,-.135,0],[-.106,.638,.147],[.153,1.235,.136],[-.157,1.96,-.119],[.22,2.679,-.336],[.117,3.314,-.21]];
  for(let j=1;j<trunk.length;j++)branch(trunk[j-1],trunk[j],.156-.022*j,7);
  for(let i=0;i<13;i++){
   const a=2.397*i,j=Math.floor(i/4)+1,r=2.3-.216*j+Math.sin(i*4.6)*.229;
   const [x,y,z]=trunk[j],mid=[x+.443*r*Math.cos(a),y+.38+.125*(i%2),z+.443*r*Math.sin(a)];
   branch(trunk[j],mid,.079-j*.009);
   for(let k of [-1,1]){
    const v=a+.43*k,lift=1.148+.291*Math.sin(i*2.67+k);
    const p=f=>[mid[0]+f*.519*r*Math.cos(v),mid[1]+lift*(.53*f+.47*f*f),mid[2]+f*.519*r*Math.sin(v)];
    branch(mid,p(.612),.043,4);branch(p(.612),p(1),.025,4);
    const [u,h,w]=p(.868);leaves.push([u,h,w,.764,.692,.679,.821+(i%4)*.082]);
    for(let j=0;j<6;j++){
     const [x,y,z]=p(.142*j+.254),a=j*1.945+k*2;
     const tip=[x+.247*Math.cos(a),y+.213+.181*Math.sin(j+v),z+.246*Math.sin(a)];
     branch([x,y,z],tip,.013,3);
     const start=new V(x,y,z).lerp(new V(...mid),.177),end=new V(...tip);
     for(let n of [-1,1]){
      const angle=a+n*1.37,len=.474+.141*Math.sin(i+v+j*2.144);
      const target=end.clone().add(new V(Math.cos(angle)*len,.17+Math.sin(angle+j)*.204,Math.sin(angle)*len));
      shoots.spray(start,target,.626+.125*Math.sin(i+j),n*.811+j*1.469,false,.89+Math.cos(j*.834+i)*.19)
     }
     for(let h=0;h<2;h++){
      const C=tip.map((v,i)=>v*(1-h*.43)+h*.43*[x,y,z][i]);
      for(let m=0;m<5;m++){
       const petal=f=>[C[0]+.086*Math.cos(f),C[1]+.071*Math.sin(f+a),C[2]+.086*Math.sin(f)];
       buds.tri(C,petal(m*tau/5),petal((m+.939)*tau/5),[0xffd4df,0xffeee4,0xffffff][(i+m+j)%3])
      }
     }
    }
   }
  }
  const detail=Grove.needles(shoots,false);
  detail.distance=77;
  treeParts.push({material:detail.mat});
  const canopy=tileRows(trees.map((r,i)=>[...r.slice(0,6),[0x6a8f32,0x8ba657,0x66954b,0x517c43,0x80aa55][i%5],r[7]]),
   clusterGeometry(leaves),new T.MeshLambertMaterial({vertexColors:true}),{span:47,max:608,cast:true,detail,lowDetail:true});
  weatherLayers.push(canopy);
  tileRows(trees,bark.geometry(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),{max:201,span:105,cast:false});
  const petals=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  petals.customProgramCacheKey=()=>'seu-plum-winter';
  petals.onBeforeCompile=q=>{
   q.uniforms.flowering=snowAmount;
   q.vertexShader='uniform float flowering;\n'+q.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n transformed*=flowering;')
  };
  tileRows(trees.map((r,i)=>[...r.slice(0,6),[0xd63656,0xfba2ae,0xe05873,0xffb4bf,0xf1efe6][i%5],r[7]]),
   buds.geometry(),petals,{span:86,max:88,cast:false})
 }
 return {angle:A,prepare,build,paving}
})();
