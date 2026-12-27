'use strict';
// South-west of Town Green. Align the two sports halls, teaching spine and
// drop-off with the bend on the UTown plan. The atrium is an open courtyard,
// not a solid roof in the collision map. Heights are fitted to the photographs.
const Riady=(()=>{
 const x0=-334.2,z0=-762.1,az=PI+.58,c=Math.cos(az),sn=Math.sin(az);
 const bottom=-9.875,F=.241,B=5.714,P=10.669,Td=15.448,C=19.142;
 const white=0xf1f0e9,clay=0xd5c3aa,silk=0xe8e2d7,ash=0xb6ada2,grey=0x979692,black=0x2d3238;
 const warm=0xffdea1,glow=0xffefce,edge=0xbac9c9,rim=0x525b5c,grass=0x789346,placed=new WeakSet();
 const loc=(u,v)=>[(u-x0)*c+(v-z0)*sn,(v-z0)*c-(u-x0)*sn];
 function level(map){
  if(map.k!=='nus'||placed.has(map))return;
  placed.add(map);
  const n=map.g,d=map.r*2/(n-1),blend=q=>{q=clamp(q,0,1);return q*q*(3-2*q)};
  for(let j=0;j<n;j++){
   const v=j*d-map.r;
   if(v< -866||v> -620)continue;
   for(let i=0;i<n;i++){
    const u=i*d-map.r;
    if(u< -457||u> -173)continue;
    const [x,z]=loc(u,v);
    if(x< -122||x>56||z< -84||z>56)continue;
    const w=blend((x+121)/43)*blend((50-x)/23)*blend((z+60)/29)*blend((54-z)/17);
    const a=bottom+.011+.0018*x-.0015*z;
    const slide=blend((z+84)/21)*blend((-z-36)/21)*blend((37-Math.abs(x-7))/19);
    const k=i+j*n;
    map.ht[k]=Math.round(lerp(lerp(map.ht[k],a*10,w),(bottom+B-.19)*10,slide))
   }
  }
 }
 function clear(u,v){
  if(D.k!=='nus'||u< -468||v> -610||v< -877||u> -175)return false;
  const [x,z]=loc(u,v);
  return x<45&&x> -108&&z>-68&&z<Math.max(20,47+x*.29)
 }
 function at(s,x,z,a=0){let p=setAxis(s,x,z,a);p.base=s.base;return p}
 const arc=(x,z,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>[x+r*Math.cos(lerp(a,b,i/n)),z+r*Math.sin(lerp(a,b,i/n))]);
 const loop=(a,b)=>a.concat(b.slice().reverse());
 function slab(s,p,y,d,col=white,top=silk,walk=true){
  s.mass(p,y-d,d,0,col,top);
  s.cap(p,y-d-.001,col);
  if(walk)addShape(p.map(v=>s.pt(...v)),s.base+y-d,s.base+y,()=>s.base+y)
 }
 function wall(s,pts,lo,hi,col,batch=s.tops,unit=1){
  let prev;
  for(let p of pts){
   if(prev){
    let [x,z]=prev,[a,b]=p;
    batch.quad(s.v(x,lo,z),s.v(a,lo,b),s.v(a,hi,b),s.v(x,hi,z),col,Math.max(1,Math.round(Math.hypot(x-a,z-b)/unit)),1,s.i)
   }
   prev=p
  }
 }
 function line(s,p,height,w,d,col){
  for(let i=1;i<p.length;i++)s.f.bar(s.pt(...p[i-1]),s.pt(...p[i]),s.base+height,w,d,col)
 }
 function railing(s,p,y,g,dim=1.087){
  line(s,p,y+.078,.12,.151,rim);
  line(s,p,y+dim,.074,.071,0x728483);
  wall(s,p,y+.086,y+dim-.03,0x94b7bd,g);
  for(let j=1;j<p.length;j++){
   const [x,z]=p[j-1],[a,b]=p[j],n=Math.ceil(Math.hypot(x-a,z-b)/1.943);
   for(let i=0;i<n;i++)s.f.post(...s.v(lerp(x,a,i/n),y+dim*.49,lerp(z,b,i/n)),.037,dim,rim)
  }
 }
 function flight(s,x,top,w,lo,hi,g){
  const run=.334,n=Math.ceil((hi-lo)/.179),r=(hi-lo)/n,L=n*run;
  recordStairs(s,x,top+run*.5,w,hi,n,run,0,lo,true);
  const b=Nantah.facade(s);
  for(let i=0;i<n;i++){
   const v=top+(i+.5)*run,y=hi-r*i;
   b(x,y-.26,v,w,.52,run+.005,i%5?0xd7cfc2:0xc7bdad);
   b(x,y-.023,v+run*.5,w,.046,.048,0x877c69)
  }
  for(let dx of [-1,1]){
   const u=x+dx*(w*.5-.134);
   for(let i=0;i<n;i+=4)s.f.post(...s.v(u,hi+.423-r*i,top+(i+.45)*run),.044,1.029,grey);
   for(let h of [.133,.961])brace(s,[u,hi+h,top],[u,lo+h,top+L],.047,0x626765);
   g.quad(s.v(u,hi+.15,top),s.v(u,lo+.15,top+L),s.v(u,lo+.921,top+L),s.v(u,hi+.921,top),0xc4d5d2)
  }
  return L
 }
 // The circular skylight has a stepped metal rim with a transparent centre.
 // Orthogonal double trusses terminate along the circular edge.
 function oculus(s,glass){
  const z=-2.76,Y=C,R=15.943;
  const shell=[[14.57,-.717],[16.51,-.32],[16.77,-.239],[16.76,.084],[16.65,.179],[15.56,.351],[14.55,.327],[14.57,-.717]];
  for(let i=1;i<shell.length;i++){
   const [r,y]=shell[i-1],[p,t]=shell[i];
   s.band(0,z,r,p,Y+y,Y+t,[0,0x886946,0x6b583f,0x48474e,0x303331,0x797671,0x808383,0x624e37][i],72)
  }
  const p=s.ring(0,z,14.591,64);
  for(let i=0;i<64;i++){
   let [a,b]=p[i],[u,v]=p[(i+1)%64];
   glass.tri(s.v(0,Y+.039,z),s.v(a,Y+.039,b),s.v(u,Y+.039,v),0x678199)
  }
  recordPrism(s,s.ring(0,z,16.7,40),Y-.616,Y+.313);
  const b=Nantah.facade(s);
  for(let i=-12;i<=12;i++){
   let x=i*1.143,d=Math.sqrt(14.794*14.794-x*x)*2;
   b(x,Y-.063,z,.089,.193,d,0x403d3b);
   b(0,Y-.128,z+x,d,.226,.082,0x38383b);
   if(i%2===0){
    for(let k of [-1,1])b(x+k*.112,Y-.322,z,.096,.374,d-.28,0x514a47);
    b(0,Y-.405,z+x,d-.15,.221,.123,0x504740)
   }
  }
  for(let k of [-1,1])for(let i of [0,1,2]){
   let a=[.335,-.355,-1.337][i];
   let x=Math.cos(a)*(R-.844)*k,v=z+Math.sin(a)*(R-.844),h=i<2?(k>0?P:Td):Td;
   s.post(x,(h+Y)/2,v,.313,Y-h-.15,white);
   s.post(x,Y-.794,v,.421,.265,0x625856)
  }
 }
 function atrium(s,g){
  const b=Nantah.facade(s),outer=arc(0,-3.088,20.419,PI,tau,32);
  const inner=arc(0,-3.088,12.19,PI,tau,32),lens=arc(0,-3.088,12.049,PI*1.205,PI*1.795,27);
  for(let y of [B,P,Td]){
   const thickness=y===Td?.845:.783;
   slab(s,loop(inner,outer),y,thickness,white,y===Td?0xb4b5ac:0xddcfb9);
   if(y!==Td)railing(s,lens,y,g);
   line(s,inner,y-thickness-.02,.124,.094,0xb9ad9f);
   for(let i=2;i<=14;i++){
    let t=PI+PI*i/16;
    let u=Math.cos(t)*14.393,v=-3.088+Math.sin(t)*14.393;
    s.f.post(...s.v(u,y-thickness-.071,v),.145,.059,glow)
   }
  }
  line(s,inner,Td+.535,.394,1.071,white);
  line(s,inner,Td+1.071,.413,.076,0x989790);
  for(let i=0;i<=10;i++){
   let a=PI+PI*i/10;
   const x=Math.cos(a)*17.052,z=-3.088+Math.sin(a)*17.052;
   s.post(x,(F+Td)*.5,z,.29,Td-F,white);
   if(i%2)s.post(x,.453,z,.392,.446,clay)
  }
  // Asymmetric square lights flank the open stack of galleries.
  for(let k of [-1,1]){
   let q=arc(0,-3.088,12.109,k<0?PI:PI*1.81,k<0?1.19*PI:tau,12);
   wall(s,q,B-.067,Td,white);
   line(s,q,B+3.442,.072,.101,clay);
   recordPrism(s,loop(q,q.map(([x,z])=>[x*1.037,(z+3.088)*1.037-3.088])),B,Td);
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    let t=(i+.521)*.1468,x=Math.cos(t)*k,z=-Math.sin(t),h=j?[1.838,1.127,1.56,1.431][i]:[1.19,1.56,1.43,1.26][i];
    let y=(j?P:B)+1.411+(i%2?0:.954);
    b(12.058*x,y,-3.088+12.058*z,1.254,h,.078,0x5a5146,PI/2-t*k);
    b(11.997*x,y,-3.088+11.997*z,1.16,h-.122,.069,j?(i%2?glow:warm):0x796651,PI/2-t*k)
   }
  }
  // Align with the two gallery decks and the connecting stairs behind.
  deckSlab(s,0,-24.614,26.983,5.804,B,.728,silk);
  deckSlab(s,0,-24.815,27.396,5.935,P,.641,silk);
  for(let y of [B,P])for(let k of [-1,1]){
   let p=[[k*5.41,-21.891],[k*13.948,-21.891],[k*13.948,-14.212]];
   slab(s,p,y,.628,white)
  }
  for(let x of [-11.716,-5.66,.37,6.23,11.71])s.post(x,7.744,-25.718,.27,15.449,white);
  deckSlab(s,0,-24.46,27.351,7.4,Td,.473,ash);
  railing(s,[[-13.698,-27.7],[13.704,-27.7]],P,g);
  // Back wall visible between the gallery columns.
  b(-1.034,12.39,-30.151,25.812,5.138,.359,0xcdbaa2);
  b(-2.16,10.179,-31.515,27.479,.478,6.124,silk);
  b(-2.1,15.146,-32.1,27.066,.463,8.747,0xc4b99f);
  for(let i=0;i<13;i++){
   let x=-12.282+i*1.764;
   b(x,12.436,-29.872,1.511,2.317,.263,i%3?0x9d8260:0x6e6559);
   b(x,13.442,-29.708,1.376,.081,.183,glow)
  }
  for(let x of [-10.011,10.318])b(x,7.682,-26.726,5.865,4.142,.38,0xaf9272);
  oculus(s,g)
 }
 // Long refectory overlooking Town Green. Open pivot lights and a shaded,
 // projecting strip of glass above the window seats are separate planes.
 function dining(s,g){
  const b=Nantah.facade(s),wood=0xb58256,seat=0x905c39,bronze=0x775e48;
  deckSlab(s,0,-6.38,28.68,13.887,F+.019,.441,0xb88558);
  s.block(0,-14.717,29.612,2.92,-.91,6.328,0,clay,ash);
  b(0,5.071,-6.114,29.84,.23,14.443,0xe3ded1);
  const run=1.676;
  for(let i=-8;i<=8;i++){
   let x=i*run;
   b(x-run/2,3.528,.285,.056,3.228,.09,rim);
   for(let y of [2.619,3.361,4.093]){
    let k=y+.682,p=x-.813,q=x+.813;
    g.quad(s.v(p,y,.622),s.v(q,y,.622),s.v(q,k,.297),s.v(p,k,.297),0x749aaa);
    b(x,y,.631,1.642,.047,.064,rim);
    for(let u of [p,q])brace(s,[u,y,.631],[u,k,.305],.022,rim,4)
   }
   if(i%4===0)s.post(x,2.712,-.247,.268,5.638,white);
   if(i%2===0)for(let z of [-1.88,-6.94,-11.32]){
    s.f.post(...s.v(x,4.708,z),.027,.534,black);
    s.f.post(...s.v(x,4.421,z),.463,.148,0xc2b7a5);
    s.f.post(...s.v(x,4.331,z),.434,.044,glow)
   }
  }
  g.quad(s.v(-14.209,2.606,.22),s.v(14.209,2.606,.22),s.v(14.209,2.39,1.881),s.v(-14.209,2.39,1.881),0xaadad1);
  b(0,2.39,1.875,28.563,.092,.078,edge);
  b(0,F+.335,.187,28.774,.557,.186,0x979c83);
  b(0,F+.839,-.181,28.747,.081,.845,0xf2e1c7);
  for(let i=-8;i<=8;i++)if(i%4!==0){
   let x=i*1.67;
   b(x,F+.589,-.961,.435,.103,.389,seat);
   s.f.post(...s.v(x,F+.25,-.963),.039,.538,rim);
   s.f.post(...s.v(x,F+.055,-.963),.251,.064,grey)
  }
  for(let i=-3;i<=3;i++){
   let x=i*3.83;
   const divider=i%3!==0;
   b(x,F+.659,-9.71,3.545,1.275,.433,wood);
   b(x,F+1.331,-9.71,3.651,.093,.482,silk);
   for(let j=-6;j<=6;j++)b(x+j*.255,F+.663,-9.478,.078,1.232,.076,seat);
   for(let z of [-4.815,-7.647]){
    s.box(x,F+.802,z,2.521,.091,.821,0xf1e7cc);
    for(let u of [-.96,.96])b(x+u,F+.36,z,.071,.773,.521,grey);
    for(let v of [-1,1]){
     if(divider&&v<0){
      b(x,F+.461,z-.804,2.429,.129,.46,seat);
      b(x,F+.677,z-1.049,2.432,.67,.066,wood);
      b(x,F+.216,z-.804,1.954,.434,.304,bronze)
     }else for(let j=-1;j<=1;j++){
      let u=x+j*.81,w=z+v*.857,col=(i+j)%4?0xdfcaa7:0xff922d;
      b(u,F+.459,w,.505,.061,.459,col);
      b(u,F+.682,w+v*.211,.492,.473,.058,col);
      for(let d of [-1,1])b(u+.209*d,F+.218,w,.042,.435,.297,rim)
     }
    }
   }
  }
  // The darker counter line is visible through the open shutters.
  b(0,1.024,-12.19,25.55,1.51,1.345,0xba975b);
  b(0,1.785,-12.23,25.63,.099,1.486,silk);
  for(let i=-3;i<4;i++)b(i*3.58,3.378,-13.176,3.397,1.321,.186,i%2?0x35655a:0x95834c)
 }
 function reading(s,g,window){
  const b=Nantah.facade(s),zs=x=>3.871+(x+15.334)*.0713;
  // The projecting double-height skin rounds into the atrium.
  const end=arc(-15.334,.405,3.466,PI*.5,0,8);
  const p=[[ -60.23,zs(-60.23)],...end,[-11.868,-3.541]];
  const board=p.concat([[-12.243,-21.728],[-59.817,-24.628]]);
  const face=p.map(([x,z])=>[x-.451,z-.561]);
  for(let y of [B,Td]){
   slab(s,board,y,y===Td?1.17:.858,white,y===Td?grass:0xbbb1a6);
   line(s,p,y-.87,.138,.172,0xb8b1a2);
   if(y===Td)line(s,p,y+.274,.319,.615,silk)
  }
  const fore=face.map(([x,z])=>[x-.321,z-.18]);
  line(s,fore,P-.419,.372,.734,black);
  wall(s,face,B,Td-.94,0x576a80,g);
  const ranges=[[-58.732,-20.784,-16.109,-18.187],[-58.57,-8.441,-16.331,-5.389]];
  for(let [x,z,q,r] of ranges)window.panel(x,z,q,r,B,8.917,1.717,black,0xa6b1bf);
  s.mass([[-58.633,-8.553],[-16.026,-5.397],[-16.204,-22.36],[-59.412,-24.345]],B,8.782,2,0xa6b1bb,0x8e9394,2);
  s.mass([[-58.81,-.035],[-58.661,-23.239],[-55.431,-22.661],[-55.224,-.416]],B,8.696,2,0xb7bcbf,silk,2);
  for(let i=1;i<face.length;i++){
   let [u,v]=face[i-1],[x,z]=face[i],N=Math.ceil(Math.hypot(x-u,z-v)/1.443);
   for(let j=0;j<N;j++)b(lerp(u,x,j/N),10.102,lerp(v,z,j/N),j%4?.066:.106,8.842,.188,black,Math.atan2(z-v,x-u))
  }
  for(let y of [B,P]){
   b(-36.16,y-.236,-2.944,40.625,.456,8.041,silk,.0713);
   for(let j=0;j<16;j++){
    let x=-53.651+2.463*j,z=zs(x);
    b(x,y+3.424,z-3.492,1.471,.065,.423,glow,.0713);
    b(x,y+.846,z-2.619,2.22,.118,.987,0xb49b74,.0713);
    b(x,y+.454,z-2.629,.193,.775,.338,0x5c544d);
    for(let k of [-.54,.59]){
     b(x+k,y+.434,z-3.547,.558,.076,.503,0x584938);
     b(x+k,y+.708,z-3.777,.513,.602,.082,0x6d5639)
    }
    if(j%3===0)s.post(x,y+2.191,z-4.43,.241,4.518,silk)
   }
  }
  // Recessed bookshop and convenience counters below the glazing.
  s.block(-24.673,-13.727,20.316,13.898,-.631,5.785,1,0xb1bfbc,white,2);
  s.block(-13.213,-12.041,2.759,19.417,-.675,5.713,0,0x998973,white);
  s.block(-34.42,-13.734,2.319,21.103,-.516,5.635,0,0xbea583,silk);
  s.block(-29.936,-2.68,5.159,1.411,-.324,5.375,1,0x6a6d6b,silk,2);
  deckSlab(s,-22.59,-1.711,20.613,13.003,F+.048,.388,0xded4c3);
  const porch=[[-33.39,-2.478],[-19.886,-1.171],[-17.332,-.764],[-14.613,-.931],[-12.117,-2.416]];
  wall(s,porch,F,4.352,0x77888d,g);
  line(s,porch,4.241,.335,.801,0x665542);
  line(s,porch,3.721,.216,.078,glow);
  for(let j=0;j<10;j++){
   let x=-32.1+j*1.892,z=-2.436+.098*(x+33.18);
   b(x,2.151,z,.066,4.162,.131,0x483d35,.098);
   if(j%3===0)s.post(x,2.419,z+1.132,.276,5.125,silk);
   b(x,4.657,z+2.801,1.271,.059,.176,glow)
  }
  for(let j=0;j<8;j++){
   let x=-31.439+2.115*j;
   b(x,1.799,-6.244,1.984,3.152,.972,0x494137);
   for(let k=0;k<5;k++){
    let y=.66+.556*k;
    b(x,y,-5.65,1.994,.054,.801,0xc3aa88);
    for(let i=0;i<5;i++)b(x-.716+i*.362,y+.224,-5.623,.329,.367+.033*(i%3),.571,[0xd9a147,0x3d5c68,0xb6573d,0xa9b196,0xd0c297][(k*7+i*3+j)%5])
   }
  }
  s.sign('BOOKHAVEN',-23.981,4.225,-1.263,4.175,.574,'#ffe6b9',-.097);
  s.sign('24 h',-16.455,4.223,-.471,1.173,.62,'#ffe1a3');
  const ref=at(s,-49.187,-3.572,.075);
  dining(ref,g);
  b(-49.7,4.074,-2.993,14.226,.892,.271,0x4e4436,.073);
  s.sign('FLAVOURS @ UTOWN',-49.696,4.082,-2.774,9.177,.699,'#fff5d5',-.073)
 }
 function fitness(s,g,window){
  const b=Nantah.facade(s),nose=arc(15.391,4.242,4.723,PI,PI*.728,12);
  const edgePath=[...nose,[26.822,23.096],[34.044,32.895],[38.372,38.882],[44.726,33.421]];
  const poolEdge=[[10.433,-5.755],[10.375,2.699],[10.487,5.478],[10.904,8.526],[10.494,10.651],[10.662,12.173],[11.431,13.807],[13.775,16.067],[18.844,18.436],[20.775,20.368],[24.726,26.804],[30.449,34.622],[33.033,38.383],[34.694,38.364],[40.329,38.64],[46.178,32.377]];
  // The gym is set back from two cantilevered balconies.
  const gymLine=[[12.089,-7.531],[12.126,.443],...arc(17.247,.444,5.123,PI,2.35,6).slice(1),[25.43,15.977],[31.508,23.666],[38.999,33.712]];
  const ground=[[18.288,-7.847],[17.931,1.982],[18.927,5.853],[24.557,11.781],[32.661,21.118],[35.564,24.109]];
  const podium=ground.concat([[52.24,21.721],[52.613,-8.577],[29.166,-14.43],[18.287,-14.391]]);
  s.mass(podium,-1.177,6.083,1,0x928b83,0xb9ad92,2);
  for(let i=1;i<ground.length;i++)window.panel(...ground[i],...ground[i-1],F+.018,3.875,1.22,0x594b3c);
  // Separate front terrace leaves the central stair clear.
  slab(s,[[10.412,-5.826],...edgePath,[55.826,20.737],[42.744,-16.841],[24.431,-14.364],[15.714,-14.966]],B,.571,white,0xbeb7aa);
  railing(s,edgePath,B,g);
  line(s,edgePath,B-.151,.265,.286,0x59626a);
  slab(s,[[15.921,-13.38],[22.274,-13.38],[22.274,-2.529],[25.842,-2.529],[25.842,-13.38],[44.447,-13.376],[55.677,20.47],[45.638,32.617],...poolEdge.slice().reverse()],P,.849,white,0xd2c8b4);
  railing(s,poolEdge,P,g,1.163);
  line(s,poolEdge,P-.489,.358,1.386,white);
  line(s,poolEdge,P-.91,.397,.141,0xa5aea8);
  for(let i=1;i<gymLine.length;i++){
   let [x,z]=gymLine[i],[u,v]=gymLine[i-1],n=Math.ceil(Math.hypot(x-u,z-v)/1.57);
   for(let j=0;j<n;j++){
    let t=j/n;
    b(lerp(u,x,t),B+2.123,lerp(v,z,t),.079,4.187,.122,0x353e40,Math.atan2(z-v,x-u))
   }
  }
  wall(s,gymLine,B,P-1.024,0x88a0aa,g);
  line(s,gymLine,B+2.951,.132,.111,0x403d3b);
  line(s,gymLine,B+1.34,.094,.076,silk);
  const row=at(s,22.763,9.914,.797);
  const rb=Nantah.facade(row);
  for(let j=-4;j<7;j++){
   let x=j*1.517;
   rb(x,B+.175,-.672,.923,.228,2.217,0x545252);
   rb(x,B+.319,-.697,.692,.093,1.944,0x252927);
   rb(x,B+1.452,.087,.678,.478,.157,0x484646);
   rb(x,B+1.471,.194,.544,.337,.047,0x172831);
   for(let d of [-1,1]){
    brace(row,[x+.384*d,B+.232,-.133],[x+.395*d,B+1.371,.121],.054,rim);
    rb(x+.396*d,B+1.11,-.195,.075,.111,.812,0x30373a)
   }
   rb(x,P-1.07,-.732,1.113,.097,.298,glow);
   if(j%3===0)row.post(x,B+2,-2.496,.226,4.347,silk)
  }
  rb(1.75,B+2.03,-4.687,17.96,4.356,.344,0xb9b3a2);
  let tag=at(s,20.183,22.186,.886);
  const ob=Nantah.facade(tag);
  ob(0,P-.52,0,12.381,1.428,.441,0x9fa29f);
  tag.sign('STEPHEN RIADY CENTRE',0,P-.548,.255,10.824,.911,'#fff4df');
  // Thermal deck over the gym. Re-use the surveyed outline for the
  // visible water, coping, infinity edge and the reflection probe.
  const pts=D.areas.find(a=>a[4]==='UTown Pool')[1][0].map(p=>loc(...p));
  const h=P+.047,run=pts.concat([pts[0]]);
  s.cap(pts,h-.023,0x389eae);
  line(s,run,h-.02,.332,.166,white);
  line(s,run.slice(5,10),h+.024,.137,.079,0xb1e3e9);
  for(let i=0;i<5;i++){
   const x=22.485+i*3.23,z=3.594+i*3.826;
   const chair=at(s,x,z,.836),f=Nantah.facade(chair);
   f(0,P+.316,0,.917,.089,1.992,0xe8e7e4);
   f(0,P+.257,0,.943,.081,2.056,0x90806d);
   for(let n of [-1,1]){
    f(0,P+.136,n*.611,.849,.221,.073,0xab977a);
    brace(chair,[n*.435,P+.336,-.34],[n*.435,P+.795,-1.025],.036,white)
   }
   if(i%2===0){
    s.post(x+1.487,P+1.461,z,.058,2.872,rim);
    s.band(x+1.487,z,1.796,.085,P+2.52,P+3.036,white,16);
    s.post(x+1.487,P+.095,z,.358,.128,rim)
   }
  }
  for(let u of [0,.661]){
   brace(s,[27.318+u,P+.038,8.141+u],[27.318+u,P+.978,8.141+u],.049,rim);
   brace(s,[27.318+u,P+.978,8.141+u],[26.998+u,P+.978,8.61+u],.048,rim);
   brace(s,[26.998+u,P+.978,8.61+u],[26.998+u,P+.133,8.61+u],.047,rim)
  }
 }
 function steps(s,g){
  // The higher stair starts on the gallery. It clears the radial beams and
  // opens out behind the gym, from where the wet deck can be reached.
  const stair=at(s,24.068,-2.531,PI);
  flight(stair,0,0,2.982,B,P,g);
  for(let x of [22.316,25.817]){
   s.box(x,7.862,-7.351,.162,4.97,9.665,clay);
   s.post(x,P+.486,-2.601,.109,1.095,grey);
   railing(s,[[x,-2.605],[x,-13.384]],P,g)
  }
  deckSlab(s,23.227,-13.755,10.416,4.294,B,.535,silk);
  deckSlab(s,17.077,-16.777,9.618,7.236,B,.522,silk);
  deckSlab(s,11.68,-29.346,7.515,19.861,B,.49,silk);
  deckSlab(s,15.973,-21.342,8.341,5.919,B,.514,silk);
  s.sign('POOL    ↑',24.086,9.642,-2.756,2.141,.447,'#344a51',PI);
  railing(s,[[7.892,-37.34],[7.892,-27.724]],B,g);
  // Between the court and the raised vehicle arrival is a second, broad stair.
  deckSlab(s,4.02,-41.717,8.583,8.653,B,.796,silk);
  flight(s,4.02,-37.409,7.86,F,B,g);
  for(let x of [-.133,8.151]){
   s.box(x,2.818,-31.938,.394,6.132,11.471,0xd4c9b6);
   for(let i=0;i<7;i++)s.f.post(...s.v(x,5.934,-27.236-i*1.605),.158,.126,glow)
  }
  // Reflecting pool above and a vertical sheet of water facing the lower court.
  deckSlab(s,-5.37,-33.228,9.831,11.184,B,.607,0xbfb5a5);
  const v1=[[-9.5,-36.876],[-.939,-36.876],[-.939,-27.58],[-9.5,-27.58]];
  s.cap(v1,B+.083,0x518c91);
  wall(s,[[-9.48,-27.631],[-.941,-27.631]],F,B+.094,0x497e83);
  for(let i=0;i<36;i++){
   let x=-9.389+i*.238;
   s.f.post(...s.v(x,2.963,-27.579),.027+i%4*.013,5.686,i%4?0x73a3a5:0xacc8c6)
  }
  deckSlab(s,-5.036,-27.098,9.089,1.066,F+.087,.331,0x759699)
 }
 // From the raised drive two fluted sports sheds frame a lower white
 // entrance canopy. The long roof lights follow the break in the plan.
 function range(s,pt,y,roof,slant=0){
  const p=pt,roofline=p.map(([u,v],i)=>[u+(i<2?1.296:-1.296),v-1.208]);
  s.mass(p,-2.115,y-.312,2,0xc4cccc,0xc1b9ab,2);
  s.belt(p,roofline,y-2.427,y,slant?0xb7b4ab:0xc0b6a6);
  s.cap(roofline,y,roof);
  for(let j=0;j<p.length;j++){
   let [x,z]=p[j],[u,v]=p[(j+1)%p.length],n=Math.ceil(Math.hypot(u-x,v-z)/1.489);
   if(!slant&&j===2)continue;
   for(let i=0;i<n;i++){
    let t=(i+.18)/n;
    s.f.post(...s.v(lerp(x,u,t),(.349+y-2.431)*.5,lerp(z,v,t)),.121,y-2.712,white)
   }
  }
  line(s,roofline,y+.064,.216,.174,0xa9aa9f)
 }
 function wings(s,g){
  range(s,[[42.857,-14.924],[64.884,15.724],[91.275,-6.816],[70.958,-34.199]],16.417,0x999996,1);
  range(s,[[13.892,-36.044],[46.942,-19.794],[55.69,-44.327],[22.456,-60.099]],16.163,0xa4a4a3,1);
  range(s,[[-74.65,-30.792],[-38.111,-29.149],[-36.76,-65.123],[-72.23,-65.271]],16.658,0xa5a5a0);
  range(s,[[-108.46,-31.183],[-81.132,-30.681],[-81.036,-64.743],[-106.932,-64.991]],16.051,0xb5b4ae);
  range(s,[[-36.366,-30.446],[-12.339,-32.733],[-13.061,-64.258],[-34.377,-64.683]],16.731,0xb5b0a4);
  // Radius of the Global Learning Room expressed as a rounded end to the row.
  let p=arc(-95.12,-13.933,10.959,-PI/2,PI*.613,27);
  p.unshift([-81.546,-24.868]);
  p.push([-81.68,-2.743]);
  s.mass(p,-.947,15.448,3,0xb1c8cd,grass,2);
  for(let y of [B,P,Td]){
   line(s,p,y-.405,2.323,.826,white);
   if(y===Td)s.cap(p,y-.144,grass)
  }
  s.block(-73.099,-12.417,10.817,21.591,-.384,14.513,3,0xbac6c6,0xaaada7,2);
  s.block(-63.927,-18.154,8.713,10.277,-.357,14.68,0,silk,silk);
  deckSlab(s,-69.315,-12.637,20.166,25.216,Td,.448,grass);
  const b=Nantah.facade(s);
  for(let i=0;i<8;i++){
   let x=-73.618+i*7.256;
   for(let v of [-23.723,-30.33])s.post(x,7.232,v,.262,15.411,white);
   if(i%2===0)b(x,-.191,-26.719,.297,.74,6.869,rim)
  }
  deckSlab(s,-49.355,-25.927,57.043,8.741,B,.611,white);
  deckSlab(s,-49.344,-26.142,57.065,9.673,P,.573,white);
  deckSlab(s,-49.34,-25.616,57.083,9.994,Td,.503,0xa8c3c7);
  deckSlab(s,-49.179,-25.501,57.62,9.227,F,.416,0xc5b9a6);
  for(let j=0;j<32;j++)b(-77.541+j*1.813,Td+.033,-25.616,.098,.215,10.046,white);
  for(let [x,z,w,d,a,h] of [[-49.328,-49.318,15.209,17.177,.04,16.658],[67.18,-7.547,16.436,9.526,.967,16.417],[33.274,-38.816,24.107,15.354,.444,16.163],[-94.21,-47.733,18.79,24.463,.043,16.051]]){
   let u=at(s,x,z,a);
   Nantah.facade(u)(0,h+.089,0,w,.187,d,0x858b8c);
   for(let j=0;j<Math.floor(w/1.716);j++)Nantah.facade(u)(j*1.716-w*.5+1.489,h+.262,0,.183,.216,d,0xc7c6be)
  }
  drop(s)
 }
 function drop(s){
  const u=at(s,7.222,-51.061,PI+.275),b=Nantah.facade(u);
  const cover=[[-7.751,-12.312],...arc(.223,7.013,7.974,PI,0,27),[8.197,-11.782]];
  slab(u,cover,13.625,.719,white,0xd6d2c5,false);
  line(u,cover,12.825,.573,.274,0xddd8ce);
  line(u,cover,13.971,.313,.787,white);
  const left=at(u,-12.764,2.716,.061),right=at(u,13.044,1.948,.018);
  const p1=[[-6.386,8.212],[5.614,8.212],[5.614,-15.288],[-6.414,-15.289]];
  const p2=[[ -5.512,8.212],[9.661,8.212],[9.571,-18.763],[-5.593,-18.763]];
  for(let [a,p] of [[left,p1],[right,p2]]){
   const f=Nantah.facade(a);
   slab(a,p,Td+1.29,4.319,0xd5c5af,ash,false);
   line(a,p,12.362,.331,.311,white);
   const v=a===left?-1:1;
   const xc=v*2.856;
   for(let i=0;i<6;i++)f(xc,12.746+i*.646,8.226,6.913,.033,.063,0xad9782);
   for(let i=0;i<21;i++)f((i-10)*.38+v*2.073,15.327,8.271,.105,2.861,.087,0xe2d7c3);
   for(let z of [7.731,-1.814,-8.362])a.post(-v*4.838,8.012,z,.248,9.235,silk);
   a.block(xc,-3.345,8.95,21.799,-.138,11.851,1,0x7e8077,clay,2)
  }
  
  let wall=arc(10.213,7.137,4.253,PI,PI/2,9).concat([[16.08,11.389],[15.819,4.869],[6.021,3.976]]);
  u.mass(wall,B-.28,2.71,0,0xc7a489,0xd3bfa8);
  b(12.064,B+.911,11.405,7.605,1.786,.179,0xc7a687);
  u.sign('STEPHEN RIADY',11.317,B+1.331,11.573,4.752,.572,'#fffcdf');
  u.sign('CENTRE',10.031,B+.886,11.573,2.212,.505,'#fffcdf');
  for(let v of [1,-1]){
   for(let z of [9.402,1.494,-5.936])u.post(v*5.285,9.161,z,.243,7.603,white);
   for(let i=0;i<6;i++)u.f.post(...u.v(v*3.544,12.863,7.299-i*3.012),.237,.077,glow)
  }
  // The central paving is flush with the approach to the vehicle loop.
  deckSlab(u,0,-.326,24.994,28.017,B,.889,0xd1c9b9);
  deckSlab(u,.015,13.979,17.882,.849,B-.099,.445,ash);
  for(let m of [-1,1])for(let k=0;k<4;k++){
   u.post(m*4.921,B+.883,k*2.311+4.206,.073,1.811,rim);
   u.post(m*4.921,B+2.663,k*2.311+4.206,.095,1.981,glow)
  }
  const point=[[ -10.91,-39.037],[-.551,-39.027],[3.194,-43.729],[16.512,-41.117],[15.581,-37.383],[-9.386,-37.396]];
  slab(s,point,B,.545,ash,silk)
 }
 function youngTrees(s,group){
  // Young trees at the lawn edge. The foliage is deliberately open here.
  const wood=new Batch(),green=[];
  const lines=(p,q,r,c)=>brace(s,p,q,r,c,5,wood);
  for(let i=0;i<group.length;i++){
   let [x,z,k,,y]=group[i],h=k*6.79;
   if(i>3)y=height(...s.pt(x,z))-s.base;
   let stem=(d,q=0,t=0)=>[x+q+.09*Math.sin(i+d*3),y+d*h,z+t+.093*Math.cos(d*5+i)];
   const base=stem(.459);
   lines(stem(-.023),base,.071,0x684d35);
   lines(base,stem(.77),.057,0x785838);
   lines(stem(.77),stem(.941),.033,0x664327);
   for(let j=0;j<11;j++){
    let a=i*.877+j*2.401,u=Math.cos(a),v=Math.sin(a),a0=.4+.036*j,l=(1.81+.77*Math.cos(1.41*i+j))*(1-j*.051)*k;
    const head=stem(a0+.185+.04*Math.sin(j),l*u,l*v);
    lines(stem(a0),head,(1-j*.058)*.038,0x634a32);
    for(let d of [-1,1]){
     let p=[head[0]+d*v*.54*k,head[1]+(.477+d*.223)*k,head[2]-d*u*.54*k],r=(.86+.233*Math.cos(i+2*j))*k;
     lines(head,p,.018,0x776248);
     green.push([...s.v(...p),r*.883,r*.762,r*1.119,[0x749444,0x80a144,0x62903b,0x5b7c33,0x78a530][(i+3*j+(d+1))%5],a])
    }
   }
   if(i>3){
    const rad=.674*k;
    s.band(x,z,rad,rad*.947,y-.017,y+.042,0x937653,18);
    s.cap(s.ring(x,z,rad,18),y+.047,0x86613a)
   }
   const [u,v]=s.pt(x,z);
   visibleTrees.push([u,v,53*k,null,0,1.72*k,'elm',h,1.822*k])
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true}),detail=canopyMesh(41,152);
  treeParts.push({material:mat},{material:detail.mat});
  tileRows(green,clusterGeometry([[-.168,-.062,.074,.764,.666,.852,.756],[.148,.18,-.151,.891,.76,.918,1.012]]),mat,{type:'elm',detail,span:121,max:767,lowDetail:true});
  wood.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true)
 }
 function courtyard(s,g){
  const b=Nantah.facade(s);
  const outline=[[-75.167,-28.367],[1.492,-28.369],[16.474,-23.821],[26.311,-8.417],[25.772,12.813],[14.346,13.577],[9.852,12.537],[-1.656,10.567],[-8.48,8.751],[-19.412,7.45],[-58.71,2.417],[-79.38,.134]];
  slab(s,outline,F,.46,ash,0xd1c2b1);
  const riser=outline.slice(4);
  for(let i=0;i<2;i++){
   let y=F-(i+1)*.136;
   let a=riser.map(([x,z])=>[x,z+.891*i]),q=riser.map(([x,z])=>[x,z+.89*(i+1)]);
   slab(s,loop(a,q),y,.354,0xbbae9f,0xc9bcab);
   line(s,q,y-.026,.087,.045,0x847765)
  }
  for(let j=-1;j<=1;j+=2){
   const q=at(s,j*7.79,-1.918,-j*.192);
   for(let k of [-1,1]){
    let u=.534*j,v=k*3.513;
    planter(q,u,F,v,1.93,6.774,.381,silk,0x43753e,16);
    for(let i=0;i<3;i++){
     let x=-1.118*j,z=v+2.733-i*2.729;
     q.post(x,1.377,z,.066,2.387,0x736456);
     q.post(x,3.122,z,.088,1.877,glow)
    }
   }
  }
  for(let i=0;i<3;i++){
   let x=12.677+i*2.434,z=-3.679;
   for(let j=0;j<3;j++){
    let dz=z+j*2.427;
    s.box(x,F+.794,dz,1.123,.078,.825,0xd1b28d);
    b(x,F+.41,dz,.093,.733,.094,0x53493f);
    for(let d of [-1,1]){
     let v=dz+d*.757;
     b(x,F+.477,v,.539,.077,.489,0xd94e28);
     b(x,F+.712,v+d*.212,.532,.486,.079,0xe86339);
     for(let k of [-1,1])b(x+k*.193,F+.228,v,.041,.464,.346,rim)
    }
   }
  }
  for(let i=0;i<9;i++){
   let x=-15.476-i*3.822,z=7.38+(x+19.4)*.117;
   b(x,F+.013,z-.596,.031,.025,2.638,0x957f6c)
  }
  const treeGroup=[[-7.413,1.88,.742,1,.553],[-8.876,-4.242,.623,1,.538],[7.889,-2.11,.78,-1,.537],[7.296,2.629,.545,-1,.611],[-17.318,13.172,.736,-1,.032],[-20.174,14.125,.619,-1,.019],[-13.622,13.291,.544,1,-.06],[3.37,17.33,.633,1,-.056],[-42.782,9.284,.693,-1,-.136]];
  youngTrees(s,treeGroup);
  // Flanking supports beneath the Level 2 balcony.
  for(let [x,z] of [[12.644,4.393],[19.581,10.158],[26.7,19.412],[-36.278,.711],[-56.89,-.773]]){
   s.post(x,2.343,z,.222,5.421,white)
  }
 }
 function build(s){
  s.x=x0;s.z=z0;s.base=bottom;
  s.b.y=bottom+Td;s.b.h=Td;s.b.l=3;
  const g=new Batch(),window=studioGlazing(s);
  courtyard(s,g);atrium(s,g);reading(s,g,window);fitness(s,g,window);steps(s,g);wings(s,g);
  window.commit();
  const mat=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.392,depthWrite:false,side:T.DoubleSide,specular:0x72808e,shininess:75});
  mat.forceSinglePass=true;
  const o=g.build(CampusLight.theatre(mat,true),false,false);
  o.name='UTown · gallery rails and skylight'
 }
 function grounds(k){
  const s=k.site(x0,z0,az),g=k.garden;
  s.base=bottom;
  k.pavement(s,-18.825,-9.166,86.93,26.858,0xded5c9,.033,2.74);
  const queue=k.siteAt(s,-26.527,6.726,.1);
  k.pavement(queue,0,0,53.771,5.62,0xcbbdaf,.069,1.44);
  for(let [x,z] of [[-17.318,13.172],[-20.174,14.125],[-13.622,13.291],[3.37,17.33],[-42.782,9.284]])k.shadow.add(s,x,z,.969,.82,2.122,.412);
  for(let j of [-1,1]){
   const a=k.siteAt(s,j*7.79,-1.918,-j*.192);
   a.base=bottom;
   const u=.534*j;
   g.bed(a,u,0,1.718,13.48,.593,'hedge',[0x465e2c,0x7a8c45],.635);
   g.bed(a,u,0,1.805,13.22,.894,'sedge',0x668032,.619);
   g.bed(a,u,0,1.479,12.627,.583,'bloom',[0xe9a14e,0xc66841],.927);
   for(let t of [-1,1])for(let r=0;r<3;r++){
    const x=-1.118*j,z=t*3.513+2.733-r*2.729;
    k.strip(a,x,3.127,z+.094,.121,1.847,0xffedc7);
    k.strip(a,x,3.127,z-.084,.107,1.868,0xffdeb6)
   }
  }
  // Pendant disks, louvres and warm back panels behind real mullions.
  const read=k.siteAt(s,-36.852,-2.771,.0713),led=Nantah.facade(read);
  read.base=bottom;
  for(let y of [B,P]){
   for(let i=-9;i<=9;i++){
    const x=i*2.145,z=.318+(i%2)*.411;
    led(x,y+1.785,-1.697,2.136,4.274,.114,i%4?0xc5a872:0x826747);
    led(x,y+3.74,z,1.151,.191,.226,white);
    k.strip(read,x,y+3.74,z+.12,1.152,.176,0xffdeb1);
    if(i%4===1||i%3===0)led(x+.412,y+1.893,-1.453,.127,4.267,.718,rim);
    led(x,y+2.667,-1.446,2.13,.116,.227,0x5b5448);
    if(i%3)k.strip(read,x-.077,y+2.889,-1.339,1.818,.064,0xffe4a8)
   }
  }
  const gym=k.siteAt(s,22.763,9.914,.797);
  gym.base=bottom;
  for(let i=-4;i<=6;i++){
   const x=i*1.517;
   k.strip(gym,x,B+3.331,-.732,1.054,.18,0xfff3bf);
   if(i%2===0)k.strip(gym,x,B+2.917,-4.438,2.695,.074,0xfff6d5);
   k.strip(gym,x,B+1.46,.218,.348,.207,i%2?0xc0ede9:0x94bdcb)
  }
  for(let i=0;i<4;i++)k.strip(s,14.125+i*1.977,4.687,-.399,1.324,.092,0xffedc4);
  for(let i=0;i<7;i++)k.strip(s,-7.226+i*2.171,4.376,-24.721,1.557,.103,0xffe0a4);
  const id=k.siteAt(s,20.183,22.186,.886);
  id.base=bottom;
  k.strip(id,0,P-1.123,.241,11.852,.065,0xffdfa7);
  const gate=k.siteAt(s,7.222,-51.061,PI+.275);
  gate.base=bottom;
  const b=Nantah.facade(gate);
  for(let m of [-1,1]){
   const u=7.023*m;
   b(u,B+.136,7.778,2.697,.369,7.954,0xc9ae8a);
   for(let i=0;i<13;i++){
    let [x,z]=gate.pt(u+.645*Math.sin(4.117*i),4.594+i*.574);
    g.add('palm',x,B+bottom+.24,z,1.87,1.182+.896*Math.cos(3.225*i),1.748,0x5a783d,i);
    g.add('fern',x,B+bottom+.26,z,1.532,.861,1.34,0x85a74d,i+1)
   }
  }
  const bank=k.siteAt(s,13.581,21.522,.783);
  g.bed(bank,1.542,.139,10.641,2.931,.481,'hedge',[0x63763c,0x4e7034],.084);
  g.bed(bank,.799,-.461,10.04,1.377,.976,'fern',0x548542,.173)
 }
 function readers(add){
  let i=0;
  function person(x,z,dir,angle,h){
   const u=x0+c*x-sn*z,v=z0+sn*x+c*z;
   const a=add('riady'+i,['Hana','Zoe','Kenneth','Aaron','Dev','Liqi'][i],'课间自习的同学','walker',u,v,az+angle+(dir>0?0:PI),[0x415d74,0x855830,0x62863e,0x5e82a3,0x314761,0xb76753][i],'reading');
   a.seated=true;a.face=['maya','ye','ning','jay','shen','lin'][i];
   a.y=bottom+F+h;a.desk=i%2?'book':'laptop';a.bookZ=.55;a.deskTop=.831;a.shadowHeight=.051;i++
  }
  person(12.677,-2.922,1,0,.03);person(12.677,-4.436,-1,0,.03);
  person(15.111,1.932,1,0,.03);
  for(let [u,v,d] of [[-8.446,-3.958,1],[.792,-5.672,-1],[7.658,-6.79,1]]){
   person(-49.187+u*.99719-v*.07493,-3.572+u*.07493+v*.99719,d,.075,.053)
  }
 }
 return {level,build,clear,grounds,readers,az,pool:bottom+P+.05}
})();
