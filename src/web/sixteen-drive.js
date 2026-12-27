'use strict';
// Brick arrival loop on Science Drive 1 and the sheltered lobby of the
// Faculty of Science. The service road passes under the western return.
const SixteenDrive=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;
 const curb=0xe3e0da,asphalt=0x6c6e6e,accent=0xe5a82b;
 const curve=[[58.331,-64.931],[52.372,-60.677],[46.464,-56.746],[38.616,-51.666],[34.94,-50.153],[32.622,-49.794],[30.994,-49.986],[29.314,-50.528],[27.211,-52.182],[25.604,-55.538],[25.265,-57.594],[25.281,-63.562],[25.11,-65.455]];
 const inner=(x,z)=>T.MathUtils.smoothstep(Math.max(x-38.356,z+45.283,-61.727-z),0,10.642);
 const road=(x,z)=>lerp(.019,at(x,z)+.103,inner(x,z));
 function arrival(s,r){
  // The red brick road and the grey pedestrian threshold differ by one
  // low kerb. The glass entrance is approached from either direction.
  r.floor(28.108,-52.968,21.029,20.668,.006,.262,0xbeb8b0,'tile');
  const b=PavingRibbon.road(s,true,road,uv,'S16 · arrival court');
  const strip=b.path(curve,4.367,0xed947d);
  function kerb(row){
   for(let i=1;i<row.length;i++){
    const [x,z]=row[i-1],[u,v]=row[i],d=Math.hypot(u-x,v-z),n=Math.ceil(d/.793),ang=Math.atan2(v-z,u-x);
    for(let j=0;j<n;j++){
     const h=(j+.5)/n,a=lerp(x,u,h),t=lerp(z,v,h);
     support(s,a,road(a,t)+.027,t,d/n+.009,.092,.212,(i+j)%2?0x3a4141:curb,ang)
    }
   }
  }
  for(let i of [0,1])kerb(strip.map(v=>v[i]).slice(2,12));
  b.finish();
  // A double-height void is visible between the street and the doors.
  for(let [x,z]of [[20.147,-61.064],[20.183,-54.336],[22.158,-48.183],[27.061,-45.323],[33.86,-45.318],[36.253,-57.724],[29.533,-60.919],[33.087,-54.754]]){
   s.post(x,(U-.298)*.5,z,.347,U-.352,white);
   support(s,x,.163,z,.766,.241,.768,0xaba9a2);
   r.shade(x,0,z,.766,.782,.914,.767)
  }
  for(let j=0;j<6;j++){
   const x=19.351+3.413*j;
   for(let i=0;i<5;i++){
    const z=-60.766+3.849*i;
    r.part('soffit',x,U-.396,z,3.404,.091,3.822,0xe4e5e0);
    r.lamp(x,U-.447,z,.274,.027,.238,0xfff2da)
   }
  }
  // Stainless bollards at the corner and two window-side timber benches.
  for(let j=0;j<4;j++){
   let x=20.806+.761*j,z=-51.475+.863*j;
   r.round(x,.525,z,.098,1.014,silver);
   r.round(x,.153,z,.126,.192,steel);
   r.round(x,.954,z,.103,.078,accent);
   r.round(x,1.035,z,.093,.042,white);
   r.hit(x,.008,z,.173,1.035,.173)
  }
  for(let [x,z,t]of [[21.062,-55.798,PI/2],[25.426,-46.053,0],[17.109,-56.734,PI/2]]){
   const put=(t0,y,b,w,h,d,c)=>r.part(t0,x+Math.cos(t)*b,y,z+Math.sin(t)*b,w,h,d,c,-t);
   put('wood',.477,0,2.235,.084,.643,oak);
   for(let i of [-1,1])put('stone',.247,1.017*i,.132,.459,.634,ink);
   for(let i=0;i<5;i++)r.box(x+(.225-.111*i)*Math.sin(t),.521,z-(.225-.111*i)*Math.cos(t),2.075,.007,.011,ink,-t);
   r.hit(x,0,z,2.207,.52,.639,false,t);
   for(let k of [-1,1]){
    const u=x+Math.cos(t)*.477*k,v=z+Math.sin(t)*.477*k;
    r.action(u,.01,v,1.624,'坐在落客区长椅',()=>Venues.sit(r.v(u,1.272,v),r.site.angle+t,true),.181)
   }
  }
 }
 const oak=0xac835a;
 function signs(s,r){
  // Raised lettering at the pebble bed beside the lobby glazing.
  const x=20.566,z=-58.832;
  r.wall(x,z,2.51,4.787,0,.118,0x5d5656);
  for(let i=0;i<52;i++){
   const u=x+1.051*Math.sin(i*2.597),v=z+1.981*Math.cos(i*1.74);
   r.part('soft',u,.122,v,.211,.078,.175,[0x8b7b6e,0x60595a,0x454343,0x625d56][i%4])
  }
  r.hit(x,.027,z,1.265,1.196,4.344);
  for(let i of [-1,1])r.box(x-.174,.612,z+i*1.319,.084,.921,.06,steel);
  BizType.raised(s,x,.245,z,-PI/2,[['FACULTY OF',3.773,.423,.802,-1.832,.087]],'S16 · Faculty','silver');
  BizType.raised(s,x,.245,z,-PI/2,[['SCIENCE',4.145,.739,0,-2.072,.101]],'S16 · Science',true);
  for(let u of [-1.636,0,1.636])r.lamp(x+.377,.158,z+u,.093,.072,.179,0xb8caff);
  for(let x of [19.783,23.036,26.289,29.542,32.795,36.048]){
   if(x<22.5||x>28.537)r.wall(x,-63.169,3.251,.261,.014,U,0xd9d9d1);
   else r.wall(x,-63.169,3.251,.261,4.441,U-4.441,0xd9d9d1);
   r.box(x,5.238,-63.039,3.237,1.56,.103,0x434a51);
   r.box(x,3.532,-62.968,3.224,.222,.082,steelBlue);
   r.box(x,L+2.588,-63.194,3.26,.224,.936,smoke);
   r.box(x,L+.983,-63.116,.052,3.711,.138,dark)
  }
 }
 function drive(s,r){
  const h=(x,z)=>at(x,z)+.089;
  const surface=(x,z)=>lerp(h(x,z),.033,T.MathUtils.smoothstep(x,13.164,23.227)*(1-T.MathUtils.smoothstep(x,39.56,47.63)));
  const road=PavingRibbon.road(s,false,surface,uv,'Science Drive 1');
  const lane=[[-2.051,-65.32,5.304],[17.43,-65.36],[25.17,-65.498],[43.597,-66.213],[57.904,-64.897,5.313],[63.093,-67.159,5.973],[68.736,-70.73,6.44]];
  const strips=road.path(lane,3.741,0xedecee);
  road.finish();
  const {mark}=MedApproach;
  for(let k of [0,1]){
   const points=strips.map(p=>p[k]);
   for(let i=1;i<points.length;i++){
    let [x,z]=points[i-1],[u,v]=points[i];
    if(k===0&&(i===2||i===3||i===4||i===5))continue;
    mark(s,x,z,u,v,.125,.039,accent,surface)
   }
  }
  const walk=PavingRibbon.road(s,true,h,uv,'S16 · LT27 / Science Drive 1');
  const q=[[38.443,-49.417,3.482],[45.614,-53.118],[54.979,-59.684],[62.637,-63.296],[70.156,-67.218],[78.922,-71.253],[84.069,-68.883],[89.423,-67.254],[95.593,-66.054],[103.384,-62.267]];
  walk.path(q,2.681,0xe6c1a4,(x,z)=>lerp(.077,h(x,z),T.MathUtils.smoothstep(x,38.354,48.74)));
  const turn=[[79.071,-67.708],[60.496,-46.836],[60.588,-28.235],[60.495,-26.501]];
  walk.path(turn,2.426,0xfff4e4,(x,z)=>lerp(h(x,z)+.013,ScienceRamp.low,T.MathUtils.smoothstep(z,-31.838,-27.304)));
  walk.path([[55.226,-42.763],[55.272,-50.74]],2.499,0xe2ddd1);
  walk.finish();
  // The rear crossing from the upper floor lies one level above
  // the red brick entrance. Keep the reversing area clear of the path.
  const rear=(x,z)=>lerp(h(x,z),L-.026,T.MathUtils.smoothstep(x,-9.52,.26));
  const slip=PavingRibbon.road(s,false,rear,uv,'S16 · service lane');
  slip.path([[-8.63,-25.954],[1.864,-25.802],[20.114,-25.613],[29.192,-25.634]],5.757,0xd6dbde);slip.finish();
  const tile=PavingRibbon.road(s,true,rear,uv,'S16 · C4 link');
  const deck=(x,z)=>rear(x,z)+.035;
  tile.path([[31.356,-28.631],[31.38,-25.654],[1.968,-25.695],[1.945,-12.307]],3.26,0xe9e7de,deck);
  tile.path([[30.221,-25.616],[45.356,-25.653],[57.859,-24.851,2.596],[60.839,-26.727,2.275]],2.737,0xf4f1eb,(x,z)=>lerp(deck(x,z)+.023,ScienceRamp.low,T.MathUtils.smoothstep(x,47.888,58.676)));
  tile.finish();
  for(let x of [8.131,13.189,18.247,23.305,28.363]){
   for(let z of [-27.373,-24.038])s.post(x,L+1.693,z,.113,3.471,white);
   r.lamp(x,L+3.429,-25.708,.566,.055,.204,0xffeddb)
  }
  support(s,18.846,L+3.513,-25.661,29.019,.171,3.921,steel);
  r.wall(2.142,-22.663,6.119,.164,L+3.238,.548,steel);
  support(s,2.134,L+3.712,-18.537,6.221,.247,9.958,silver);
  for(let x of [.058,4.376])for(let z of [-21.427,-15.541])s.post(x,L+1.823,z,.124,3.744,white);
  for(let i of [-1,1])r.print.sign(i>0?'S16   /   LIFT    →':'C4   /   FRONTIER',2.039,L+3.481,-22.661+.089*i,4.688,.521,i>0?0:PI,'#253648','#fbf6ea')
 }
 function build(s,r){arrival(s,r);signs(s,r);drive(s,r)}
 return {build}
})();
