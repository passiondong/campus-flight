'use strict';
// Li Wenzheng Library · south approach. The two fixed survey lines are the
// library stair and the six short crossings of Crescent Bay. The square lies
// a little to the west of the entrance centreline in this map. Relative
// levels, curb heights and the planting are photo-based estimates.
const WenzhengCourt=(()=>{
 const center=-2.924,upper=1.976,deck=1.112,riser=.144;
 const crest=116.794,tread=.389,base=crest+6*tread,back=141.18;
 const bays=[33.746,68.341,103.273],lanes=[50.763,86.211,121.335];
 const local=(x,z)=>[(x+141.9)*.997952699-(z+76.6)*.063956319,(x+141.9)*.063956319+(z+76.6)*.997952699];
 function reserved(x,z){
  if(Math.abs(x+135)>134||z< -42||z>84)return false;
  const [u,v]=local(x,z),a=Math.abs(u-center);
  if(v<82.2)return v>52&&a>23.4&&a<83.8;
  if(v>140.4||!bays.some(b=>Math.abs(b-a)<13.644))return false;
  return Math.abs(v-98.93)<2.743||Math.abs(v-112.385)<3.689||
   (Math.abs(v-124.118)<1.664||Math.abs(v-138.331)<1.433)
 }
 function trees(x,z){
  if(x< -267||x>2)return false;
  if(z< -34){
   if(z< -194||z> -149)return false;
   const [u,v]=local(x,z);
   return Math.abs(u)<82.69&&v> -110.66&&v< -81.695
  }
  if(z>81)return false;
  const [u,v]=local(x,z);
  return Math.abs(u-center)<123.761&&v>83.96&&v<146.18
 }
 // Two lines at the rear, shorter rows along the bay and uneven
 // pockets on the two banks. Centres are estimates, clear of the walks,
 // stairs, pools and recessed colonnade. Keep the main sight lines open.
 function grove(add){
  const anchor=Venues.library?.site;
  if(!anchor)return;
  for(const [u,v,h]of [
   [-73.79,-87.172,94],[-67.577,-87.163,103],[-61.364,-87.154,95],[-55.15,-87.145,103],[-48.937,-87.136,95],
   [-42.724,-87.127,98],[-36.511,-87.118,92],[-30.297,-87.109,95],[-24.084,-87.1,96],[-17.871,-87.091,90],
   [13.939,-86.96,98],[20.12,-86.906,95],[26.3,-86.853,93],[32.481,-86.799,90],[38.661,-86.745,96],
   [44.842,-86.692,91],[51.022,-86.638,102],[57.203,-86.584,101],[63.383,-86.531,97],[69.564,-86.477,98],
   [-211.68,126.32,75],[-194.0,126.427,73],[-185.16,126.48,70],[-176.32,126.533,88],[-149.8,126.693,88],
   [-140.96,126.747,70],[-132.12,126.8,82],[127.181,127.291,76],[135.977,127.296,74],[144.773,127.301,87],
   [153.569,127.307,71],[162.365,127.312,74],[171.16,127.317,80],[179.956,127.322,74],[188.752,127.328,76],
   [197.548,127.333,84],[206.344,127.338,78],[-95.57,-49.14,96],[-113.28,-51.34,142],[-86.64,-52.18,123],
   [-99.07,-54.99,98],[-86.62,-62.23,132],[-93.42,-74.39,123],[-85.51,-75.39,99],[-93.76,-38.37,111],
   [-87.15,-35.37,95],[-121.24,-35.17,115],[-128.68,-22.7,131],[-131.87,-13.97,126],[-121.96,-15.94,129],
   [-129.96,0.76,99],[-134.09,10.06,117],[-122.97,8.36,97],[-127.42,11.99,65],[-125.74,23.02,103],
   [-107.02,20.34,104],[-106.73,13.55,100],[-104.84,-15.74,94],[-94.27,44.63,110],[-103.58,48.11,83],
   [-102.33,57.28,109],[-100.82,85.6,101],[-95.24,73.02,108],[-112.04,58.4,127],[-116.06,81.57,123],
   [-107.82,82.57,103],[-109.19,73.17,140],[-124.31,47.64,85],[-119.73,36.31,113],[-116.42,43.13,105],
   [-120.87,54.64,83],[-136.96,42.79,78],[-127.94,77.31,107],[-134.97,74.39,110],[-132.38,51.81,131],
   [-130.18,62.67,108],[-137.26,58.98,78],[-141.27,94.27,116],[-133.53,91.72,82],[-127.96,87.48,125],
   [-136.07,101.29,87],[-129.23,101.07,91],[-135.27,81.4,88],[-183.39,110.36,100],[-196.43,108.64,98],
   [-169.95,112.77,98],[-139.78,110.18,95],[-144.64,105.06,95],[-159.77,109.94,80],[-178.48,104.71,92],
   [-158.8,103.33,116],[-165.48,139.28,114],[-182.77,136.17,86],[-196.49,136.17,87],[-157.22,138.04,80],
   [-147.5,138.87,73],[-187.74,116.9,91],[-203.67,115.26,116],[-176.93,116.92,80],[-132.25,110.57,132],
   [86.66,-46.74,111],[78.76,-64.76,148],[92.01,-63.8,103],[91.78,-53.66,108],[87.78,-33.74,142],
   [82.0,-73.63,132],[102.75,-56.39,123],[96.05,-42.05,102],[102.68,-35.98,93],[105.23,-43.08,118],
   [111.29,-50.66,130],[112.09,-42.08,84],[120.56,-40.61,121],[104.01,-16.92,88],[116.03,-13.2,83],
   [125.81,-3.76,136],[125.88,-16.99,103],[117.14,-3.82,102],[137.09,-3.49,121],[136.8,-19.71,123],
   [118.79,17.76,129],[106.68,15.08,67],[121.48,43.2,133],[125.6,22.78,124],[125.27,33.02,131],
   [116.13,35.16,123],[109.17,46.38,144],[104.77,54.2,118],[116.44,53.18,143],[110.59,70.4,124],
   [109.67,62.06,95],[100.93,60.46,91],[101.16,73.18,65],[132.78,67.94,132],[127.54,79.04,134],
   [136.22,74.55,86],[135.21,99.37,81],[133.73,110.15,96],[126.75,106.18,86],[140.88,101.71,92],
   [141.64,108.91,86],[149.14,99.81,116],[163.76,98.67,120],[157.87,104.11,94],[150.56,111.07,78],
   [170.06,111.45,96],[193.78,108.97,102],[193.16,115.71,78],[199.48,111.45,78],[179.55,115.87,87],
   [207.4,108.02,97],[166.12,139.74,101],[188.96,138.2,123],[152.76,138.58,128],[195.42,101.58,75]
  ]){
   const x=anchor.x+u*anchor.c-v*anchor.s,z=anchor.z+v*anchor.c+u*anchor.s;
   add(x,z,h,4,undefined,true)
  }
 }
 const mix=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
 function profile(x,z,floor){
  const w=Math.abs(x-center);
  const fall=mix((123.27-w)/13.388);
  // The tread is level while the terrain falls away on the west.
  floor=lerp(floor,Math.max(floor,.196),mix((80-z)/5.9)*mix((21-Math.abs(x))/5.7));
  // The outer two rectangles start further south. Blend their back edge
  // down to the survey grade rather than closing the upper path with a wall.
  const start=72.118+18.348*mix((w-74.968)/10.838);
  const rise=clamp((z-start)/(crest-start),0,1);
  let top=lerp(floor,upper,rise);
  if(z>=crest)top=upper-riser*clamp(1+Math.floor((z-crest)/tread+.00001),0,6);
  return lerp(floor,Math.max(floor,top),fall)
 }
 // The geometric inlay is visible in an oblique shot from the library.
 // Use the square, paired lines and round centre only. The drawing and
 // stone colors are generated here; no imagery is sampled at runtime.
 function roundel(s,arc){
  const size=quality?1536:1024,c=canvas(size),r=21.338,z=132.134,R=26.264;
  const rand=(()=>{let m=119075;return ()=>((m=Math.imul(1664525,m)+1013904223)>>>0)/4294967296})();
  c.translate(size/2,size/2);c.scale(size/(2*R),size/(2*R));
  const line=(a,b,x,y,w,color)=>{
   c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  };
  const circle=(d,w,color,fill='')=>{
   c.beginPath();c.arc(0,0,d,0,tau);
   if(fill){c.fillStyle=fill;c.fill()}
   c.lineWidth=w;c.strokeStyle=color;c.stroke()
  };
  const tile=1.231;
  function grid(scale,colors){
   const n=Math.ceil(R/scale);
   for(let i=-n;i<n;i++)for(let j=-n;j<n;j++){
    c.fillStyle=colors[Math.floor(rand()*colors.length)];
    c.fillRect(i*scale+.011,j*scale+.011,scale-.022,scale-.022)
   }
  }
  c.fillStyle='#9c9185';c.fillRect(-R,-R,2*R,2*R);
  grid(.919,['#c8bfb3','#cfc6b8','#cec4b7','#d0c9bf','#d3c9bf']);
  c.save();c.beginPath();c.arc(0,0,r,0,tau);c.clip();
  grid(tile,['#a9a5a2','#aeaaa7','#a8a4a2','#aba7a5','#adaaa7']);
  c.restore();
  const grey='#6b6260',copper='#796561',dark='#635852',cream='#ddd3c9';
  for(const d of [11.618,12.281,2.672,2.955]){
   c.strokeStyle=d>10?grey:dark;c.lineWidth=d>10?.174:.188;c.strokeRect(-d,-d,2*d,2*d)
  }
  circle(r-.18,.33,'#eee6d9');circle(r-.46,.128,copper);circle(r-.981,.166,copper);
  circle(8.29,.16,copper);circle(7.707,.124,copper);
  for(let i=0;i<4;i++){
   c.rotate(PI/2);
   c.fillStyle='#b1a69d';c.fillRect(-.673,4.323,1.346,6.979);
   for(let q of [-1,1]){
    line(q*.699,4.194,q*.699,11.503,.13,copper);
    line(q*.522,4.268,q*.522,11.342,.115,cream);
    line(q*2.655,2.659,q*3.948,3.948,.179,dark)
   }
   line(-1.35,4.183,1.35,4.183,.163,dark);
   line(-1.508,4.484,1.508,4.484,.113,copper)
  }
  circle(1.336,.187,dark);circle(.976,.114,copper,cream);circle(.318,.07,grey);
  const pix=c.getImageData(0,0,size,size),p=pix.data;
  for(let j=0;j<p.length;j+=4){
   const v=(rand()+rand()-1)*18;
   p[j]+=v;p[j+1]+=v;p[j+2]+=v
  }
  c.putImageData(pix,0,0);
  const t=texture(c);t.anisotropy=8;
  // This is the actual landing surface. A decal over a biased
  // pavement is lost in distant aerial views with a deep far plane.
  const plate=new Batch();
  const V=([u,v])=>{const [X,Z]=s.pt(u,v);return [X,deck,Z]};
  const uv=([u,v])=>[.5+(u-center)/(2*R),.5-(v-z)/(2*R)];
  const tri=(a,b,d)=>plate.tri(V(a),V(b),V(d),0xffffff,[...uv(a),...uv(b),...uv(d)]);
  for(let i=1;i<arc.length;i++){
   const a=arc[i-1],b=arc[i],c=[b[0],base],d=[a[0],base];
   tri(d,a,b);tri(b,c,d)
  }
  const mat=seasonal(new T.MeshLambertMaterial({map:t,side:T.DoubleSide}),'paving');
  const face=plate.build(mat,false,false);face.name='Wenzheng · granite inlay';partition(face,133,826)
 }
 // North apron between the rear entry and the cycle bridges. The
 // diagonal branches at the entry open into the middle of the path grid.
 function rear(k,s,beds){
  const gray=0xd1ccbf,edge=0xaba699;
  const tile=(x,z,w,d,c=gray,h=.076)=>k.pavement(s,x,z,w,d,c,h,2.817);
  tile(-2.6,-65.691,157.452,35.893);
  k.ink(s,-2.6,-65.691,157.452,35.893,'#d8cebc');
  tile(-2.214,-75.924,21.719,26.721,0xe5dccb,.103);
  for(let z of [-79.622,-68.452,-56.192])tile(-2.591,z,156.116,.281,edge,.131);
  for(let [x,w] of [[-60.861,30.859],[-26.731,23.488],[21.91,24.632],[55.94,30.907]]){
   for(let v of [-61.838,-74.104]){
    tile(x,v,w+1.181,7.84,0xbab7ab,.111);
    beds.bed(s,x,v,w,4.893,.614,0x6b933f);
    for(let j of [-1,1]){
     beds.bed(s,x,v+j*2.746,w,.951,.564,j>0?0x568346:0x415f32);
     tile(x,v+j*3.524,w+.258,.277,0xe5e1cb,.143);
     tile(x+j*(w*.5+.214),v,.295,7.291,0xe4ddc8,.142)
    }
    for(let i=-1;i<=1;i++)beds.ball(s,x+.317*w*i,v,1.74,.893+i*.076,0x476a37)
   }
  }
  for(let x of [-10.731,6.019]){
   tile(x,-94.815,5.181,22.76,0xdfd6c1);
   for(let j of [-1,1])tile(x+j*2.298,-94.815,.087,22.718,edge,.113)
  }
  beds.bed(s,-2.374,-94.296,8.974,21.099,.602,0x537737);
  for(let j of [-1,1]){
   beds.bed(s,-2.374+4.391*j,-94.371,.747,20.991,.79,0x405a30);
   for(let z of [-102.66,-97.21,-91.837,-86.388]){
    const x=-2.374+j*2.269;
    beds.ball(s,x,z,1.712,1.24,0x6a893c)
   }
  }
  // Paved side courts, with the corner of each wing returning into
  // the north / south apron. Leave planting islands either side.
  for(let q of [-1,1]){
   const X=q<0?-97.512:94.651;
   tile(X,1.448,40.012,65.616,0xcac3b3);
   tile(78.985*q,1.106,13.597,101.618,0xe4ddcb,.094);
   tile(75.682*q,-40.632,10.748,19.641,0xd8cfba,.113);
   tile(87.454*q,39.778,16.378,12.181,0xd8cbb8,.121);
   tile(106.442*q,0,14.414,10.61,0xe7e0ce,.108);
   for(let z of [-6.674,6.674])tile(106.443*q,z,14.428,.279,edge,.109);
   for(let j=0;j<=4;j++){
    const u=q*(72.414+j*2.651);
    tile(u,28.663,.114,5.232,0xf0e9d7,.135);
    if(j<4)tile(u+1.326*q,26.141,2.682,.139,0xf0e9d7,.132)
   }
   tile(q<0?-80.114:74.611,-68.21,6.162,47.932,0xe1d5c2,.111)
  }
 }
 function build(k,s,edges,arc){
  const hx=x=>Math.abs(x-center),raw=(u,v)=>height(...s.pt(u,v))+.077;
  const floor=(u,v)=>profile(u,v,raw(u,v)),p=k.areas;
  const vertex=(x,z,y)=>{const [u,v]=s.pt(x,z);return [u,y,v]};
  function quad(a,b,c,d,col){
   const vertexUV=([x,y,z])=>[x/5.88,-z/5.88];
   const tri=(u,v,w)=>p.tri(u,v,w,col,[...vertexUV(u),...vertexUV(v),...vertexUV(w)]);
   tri(a,b,c);tri(c,d,a)
  }
  // Upper apron, six broad treads and a single lower platform. Both
  // crosswalks and all the short bridge approaches keep their mapped axes.
  function pad(x1,z1,x2,z2,color,lift=0,getY=floor,step=2.1){
   const n=Math.ceil((x2-x1)/step),m=Math.ceil((z2-z1)/step);
   const row=i=>Array.from({length:n+1},(_,j)=>{
    const x=lerp(x1,x2,j/n),z=lerp(z1,z2,i/m);
    return vertex(x,z,getY(x,z)+lift)
   });
   let prev=row(0);
   for(let i=1;i<=m;i++){
    const next=row(i);
    for(let j=0;j<n;j++)quad(prev[j],next[j],next[j+1],prev[j+1],color);
    prev=next
   }
  }
  const face=(point1,point2,color)=>{
   const [x,z,high,low]=point1,[u,v,H,L]=point2;
   quad(vertex(x,z,high),vertex(x,z,low),vertex(u,v,L),vertex(u,v,H),color)
  };
  const arm=123.432,left=center-arm,right=center+arm;
  const upperY=(x,z)=>floor(x,Math.min(z,crest-.001));
  const fixed=(level)=>(x,z)=>{
   const h=raw(x,z);
   return lerp(h,Math.max(level,h),mix((123.27-hx(x))/13.388))
  };
  const surface=(a,b,z,end)=>{
   stoneAprons.push([s.x,s.z,s.angle,(a+b)*.5,(z+end)*.5,b-a,end-z]);
   k.ink(s,(a+b)*.5,(z+end)*.5,b-a,end-z,'#d5cec0');
   pad(a,z,b,crest,0xcbbdac,0,upperY);
   if(a<arc[0][0])pad(a,base,Math.min(b,arc[0][0]),end,0xe0d5c3);
   if(b>arc.at(-1)[0])pad(Math.max(a,arc.at(-1)[0]),base,b,end,0xe0d5c3);
   addShape([[a,z],[b,z],[b,end],[a,end]].map(q=>s.pt(...q)),-1.997,upper,
    (x,z)=>floor(...local(x,z)))
  };
  surface(left,center-85.899,90.453,back);
  surface(center-85.899,center+85.899,50.839,back);
  surface(center+85.899,right,90.453,back);
  for(let step=0;step<6;step++){
   const z=crest+tread*step,top=fixed(upper-step*riser),treadY=fixed(upper-(step+1)*riser);
   const edge=x=>[x,z,top(x,z),treadY(x,z)];
   for(let i=0;i<104;i++)face(edge(lerp(left,right,i/104)),edge(lerp(left,right,(i+1)/104)),0x87827b);
   pad(left,z,right,z+tread,step%2?0xd6d0c3:0xe4daca,0,treadY)
  }
  // Continue the six curved steps on either side of the central landing.
  // Pull the step fronts back at the first footbridge. Meet the path
  // before the raised bridge deck kicks in, even on the higher east bank.
  for(const [q,e]of [[-1,edges[0]],[1,edges[1]]]){
   const end=q<0?left:right;
   const lane=(x,i)=>lerp(e[i][1],141.371+i*.467,clamp((hx(x)-27.85)/13.258,0,1));
   const row=(i,x,delta)=>[x,lane(x,i),fixed(deck-delta*riser)(x,lane(x,i))];
   const treadFace=(i,x)=>{
    const [u,v,h]=row(i,x,i);
    return [u,v,h,fixed(deck-(i+1)*riser)(u,v)]
   };
   for(let i=-1;i<7;i++){
    const idx=Math.max(0,i),j=Math.min(i+1,6),n=55;
    const edge=(f,outer)=>{
     const k=outer?j:idx,u=lerp(e[k][0],end,f);
     if(i<0&&!outer)return [u,back,fixed(deck)(u,back)];
     if(i===6&&outer)return [u,Math.max(146.231,lane(u,6)),raw(u,146.231)];
     return row(k,u,i<0?0:j)
    };
    const world=([x,z,h])=>vertex(x,z,h);
    for(let a=0;a<n;a++){
     const A=edge(a/n,false),B=edge(a/n,true),C=edge((a+1)/n,true),E=edge((a+1)/n,false);
     const pts=[A,B,C,E],col=i<0?0xe4dbcd:i===6?0xd2cdbf:0xd9d2c1;
     quad(...(q>0?pts:pts.slice().reverse()).map(world),col);
     if(i>=0&&i<6)face(treadFace(i,A[0]),treadFace(i,E[0]),0x9a9287);
     if(i===6)continue;
     const avg=(A[2]+B[2]+C[2]+E[2])*.25;
     addShape(pts.map(([x,z])=>s.pt(x,z)),-1.994,avg+.05,()=>avg)
    }
   }
  }
  roundel(s,arc);
  const beds=new SEUHedges(true),lampsHere=[];
  s.floor=(x,z)=>floor(x,z)-s.base;
  const strip=(u,v,w,d,c,up=.034)=>pad(u-w/2,v-d/2,u+w/2,v+d/2,c,up);
  function fixture(u,v,h,small=false){
   const y=s.floor(u,v),metal=0x464d50;
   s.post(u,y+.203,v,small?.089:.17,.412,metal);
   s.post(u,y+h*.5,v,small?.042:.073,h,metal);
   if(small){
    s.f.box(...s.v(u,y+h-.019,v),.207,.32,.218,metal,-s.angle);
    s.f.box(...s.v(u,y+h+.047,v+.117),.162,.146,.029,0xc9bd96,-s.angle);
    return
   }
   for(const q of [-1,1]){
    s.f.box(...s.v(u+q*.17,y+h,v),.37,.06,.078,0x696a64,-s.angle);
    s.post(u+q*.317,y+h+.17,v,.113,.314,0xfdf3ce);
    s.post(u+q*.317,y+h+.366,v,.151,.071,0x56564f)
   }
   lampsHere.push(...s.v(u,y+h+.15,v))
  }
  function edging(x,v,w,d,cap,c){
   const n=Math.max(1,Math.ceil(Math.max(w,d)/1.856));
   for(let i=0;i<n;i++){
    const X=x+(w>d?w*((i+.5)/n-.5):0),Z=v+(w>d?0:d*((i+.5)/n-.5));
    s.f.box(...s.v(X,s.floor(X,Z)+cap/2-.026,Z),w>d?w/n-.011:w,cap+.066,w>d?d:d/n-.011,c,-s.angle)
   }
  }
  // Paired rows of elongated parterres and masonry strips. Leave the
  // narrow centre of each approach alongside the bridges unobstructed.
  strip(center,92.676,38.973,47.943,0xeadfce);
  for(let q of [-1,1]){
   const U=x=>center+q*x;
   for(let x of [10.95,11.685,18.813])strip(U(x),92.786,x>12?.194:.343,47.586,0x9f9384,.061);
   for(let i=0;i<3;i++){
    const x=U(bays[i]),w=[25.171,25.547,24.496][i];
    const a=lanes[i],v=i===2?103.408:84.178;
    strip(U(a),v,8.076,i===2?25.664:64.129,0xefe5d4);
    for(let edge of [-3.844,3.844])strip(U(a)+edge,v,.164,i===2?25.661:64.128,0xb7aa9a,.057);
    for(let y of [93.834,104.404,107.123])strip(x,y,w,.61,0xe5ddcf);
    for(let y of (i===2?[91.533]:[80.153,85.793,91.533]))strip(x,y,w,1.179,0xe2dbcd);
    strip(x,131.441,w-5.517,11.569,0xcac0b0);
    strip(U(a),130.113,7.706,21.471,0xd4d1c6);
    for(let j=0;j<2;j++){
     const z=j?112.316:98.977,d=j?6.104:3.598;
     strip(x,z,w+.472,d+.52,0xa6a394);
     for(let side of [-1,1]){
      edging(x+side*w/2,z,.163,d+.189,.182,0xc6c3b6);
      edging(x,z+side*d/2,w-.119,.17,.187,0xd1cab9)
     }
     beds.bed(s,x,z,w-.19,d-.216,.569+j*.151,j?0x6b9437:0x80a640);
     for(let n=-2;n<=2;n++)fixture(x+n*(w/5),z+.49,1.211+j*.227,true)
    }
    for(let z of [124.127,138.179]){
     const u=U(bays[i]+(i===0?.273:0));
     const width=9.614;
     for(const side of [-1,1]){
      beds.bed(s,u+q*side*width*.5,z,width,1.761,.603,side===1?0x796b37:0xb2b244);
      edging(u+q*side*width*.5,z-.914,width,.175,.232,0xbcb8a4);
      edging(u+q*side*width*.5,z+.914,width,.175,.232,0xd8cfb8)
     }
     if(z>130)fixture(u,z,3.161)
    }
    for(const side of [-1,1])beds.ball(s,U(a)+side*2.616,140.291,.648,.72,0x799c48);
    for(let j=-2;j<=2;j++)strip(x,102.862+j*.672,w-.31,.103,0xe0d8c8,.055)
   }
   // Keep the canopied trees at the library, clear of the stair itself.
   for(let i=0;i<2;i++){
    const x=U(bays[i]),z=i?64.11:65.891;
    strip(x,z,22.193,12.107,0xd5c8b4);
    for(let j=-1;j<=1;j++){
     const u=x+j*5.399;
     beds.bed(s,u,z,3.986,3.619,.696,0x507736);
     planted.push([...s.pt(u,z),65+6*(i+1)+j*7,1]);
     for(let p of [-1,1])edging(u,z+p*1.919,4.2,.193,.247,0xd3c7af)
    }
    for(let v of [57.446,73.539])strip(x,v,26.091,.20,0x9d9388)
   }
   for(let v of [78.116,114.189])fixture(U(19.126),v,3.526);
   // Low seats face inwards along the library terraces.
   for(let v of [78.562,85.213,92.156]){
    const x=U(45.731);
    for(let j=-2;j<=2;j++){
     const u=x+.123*j;
     s.f.box(...s.v(u,s.floor(u,v)+.518,v),.11,.075,2.21,0x956447,-s.angle)
    }
    for(let a of [-1,1])s.f.box(...s.v(x,s.floor(x,v)+.235,v+a*.793),.59,.527,.144,0x8e918b,-s.angle)
   }
  }
  for(let z of [74.319,83.92,94.638,104.948,114.312])strip(center,z,37.438,.187,0xc7baa3,.049);
  lamps.push(...lampsHere);
  rear(k,s,beds);
  beds.finish()
 }
 // Use exactly the same deck for the player, static activities and
 // independently animated pedestrians. Leave the other campuses alone.
 function level(x,z,h){
  if(D.k!=='seu'||z< -12||z>80||x< -277||x>1)return h;
  const [u,v]=local(x,z),w=Math.abs(u-center);
  if(w>123.431||v>141.174||v<(w>85.898?90.454:72.272))return h;
  return profile(u,v,h+.077)-.031
 }
 function bridge(x,z){
  if(z<55||z>81||x< -268||x>0)return false;
  const [u,v]=local(x,z),w=Math.abs(u-center);
  return v>141.6&&v<146.65&&w>43&&w<124.21
 }
 return {build,trees,grove,reserved,level,bridge}
})();

function libraryGarden(k){
 const anchor=Venues.library.site,s=k.site(anchor.x,anchor.z,anchor.angle);
 // Garden on either side of the door, below the landing.
 for(let q of [-1,1]){
  for(let j=0;j<3;j++){
   const z=58.632+j*3.722,x=q*17.483;
   k.planter(s,x,z,3.687,2.78,.266);
   k.garden.bed(s,x,z,3.384,2.628,.788,'hedge',0x577538,.176);
   k.garden.bed(s,x,z,2.899,2.143,.264,'bloom',j%2?0xe84948:0xffdfad,.683)
  }
 }
 Wenzheng.garden(k)
}

function libraryPlaque(s){
 const c=canvas(1792,320),w=c.canvas.width,h=c.canvas.height;
 const grad=(a,b,stops)=>{
  const g=c.createLinearGradient(0,a,0,b);
  for(const [t,col] of stops)g.addColorStop(t,col);
  return g
 };
 const face=(t,b)=>grad(t,b,[[0,'#ffefbf'],[.33,'#e9b24e'],[.56,'#f5ca74'],[.69,'#ffe9a1'],[1,'#bc8622']]);
 // Slight offsets and a broad, bevelled gold edge keep the lettering
 // legible on the shaded portal. Same paths on phones and desktop.
 [...'李文正图书馆'].forEach((ch,i)=>{
  const x=(i+.5)*w/6,y=h*[.517,.509,.523,.49,.513,.50][i];
  const a=[-.039,.022,-.025,-.012,.039,-.018][i];
  const paint=(dx,dy,fill,edge,width)=>StoneNames.letter(c,ch,x+dx,y+dy,243,239,fill,edge,width,a);
  paint(6.5,9.7,'#62381a','#381e0d',6);paint(3.8,6.2,'#bc7b27','#a86725',4.45);
  paint(0,0,face,'#ffda86',2.6)
 });
 const map=texture(c);
 const m=new T.MeshStandardMaterial({map,emissive:0xffb451,emissiveMap:map,emissiveIntensity:.274,
  metalness:.522,envMapIntensity:.91,roughness:.388,alphaTest:.37});
 m.customProgramCacheKey=()=>'light-engraving';
 m.onBeforeCompile=shader=>{
  shader.uniforms.boost=night;
  shader.fragmentShader='uniform float boost;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance*=1.+2.23*boost;`)
 };
 const a=mesh(new T.PlaneGeometry(7.181,1.377),m,false,true);
 a.position.set(...s.v(0,11.367,47.693));a.rotation.y=-s.angle;a.name='李文正图书馆';
 for(const k of [-1,1]){
  s.box(0,11.367+k*.738,47.655,7.736,.043,.051,0x947744);
  s.box(k*3.845,11.367,47.655,.043,1.489,.053,0x947744);
  for(let j of [-1,1])s.box(k*3.738,11.367+j*.624,47.643,.084,.084,.109,0xd5bb77)
 }
}
