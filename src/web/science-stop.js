'use strict';
// The stop is 18301, on the Science side. Opposite it is S17.
// The blue awning, concrete benches and chevrons face Lower Kent Ridge Rd.
const ScienceStop=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;

 const a=.346,c=Math.cos(a),n=Math.sin(a),center=[108.916,-80.317],y=.917-Y;
 const p=(u,v)=>[center[0]+u*c-v*n,center[1]+u*n+v*c];
 const pt=(u,l,v)=>{let [x,z]=p(u,v);return [x,l,z]};
 const blue0=0x1c436e,black0=0x243441;
 function station(s,r){
  const box=(u,h,v,w,b,d,col)=>support(s,...pt(u,y+h,v),w,b,d,col,a);
  const ad=(txt,u,h,v,w,b,sign,bg,fg,sub='')=>r.print.sign(txt,...pt(u,y+h,v),w,b,(sign<0?PI:0)-a,bg,fg,sub);
  // Accessible landing, tapered down to the adjacent footpath at each end.
  const slab=PavingRibbon.road(s,true,()=>y,uv,'LT27 · passenger platform');
  const rank=(x,z)=>Math.abs((x-center[0])*c+(z-center[1])*n);
  const ramp=(x,z)=>lerp(y,at(x,z)+.079,T.MathUtils.smoothstep(rank(x,z),8.652,12.476));
  const strip=slab.lane([-12.476,-8.652,8.652,12.476].map(u=>[p(u,-2.258),p(u,1.881)]),0xe0dfd9,ramp);
  for(let i=1;i<strip.length;i++){
   for(let k of [0,1]){
    const [x,z]=strip[i-1][k],[u,v]=strip[i][k];
    s.tops.quad(s.v(x,ramp(x,z),z),s.v(u,ramp(u,v),v),s.v(u,at(u,v)-.24,v),s.v(x,at(x,z)-.24,z),0xd2d1ba,1,1,s.i)
   }
  }
  slab.finish();
  box(0,-.348,0,17.304,.672,3.731,cement);
  box(0,.017,-1.697,17.29,.026,.188,0xf4c451);
  box(0,3.142,-.057,17.652,.147,3.657,blue0);
  box(0,3.004,-.036,17.538,.136,3.328,stone);
  for(let v of [-1.823,1.837]){
   box(0,3.061,v,17.681,.361,.211,blue0);
   box(0,3.19,v,17.756,.06,.224,0x3a76a1)
  }
  for(let i=0;i<6;i++){
   let u=-8.463+3.385*i;
   s.post(...pt(u,y+1.481,.466),.164,2.964,blue0);
   r.hit(...pt(u,y,.466),.307,2.948,.307,false,a);
   box(u,2.83,0,.207,.203,3.461,steel);box(u,.294,.464,.353,.547,.374,0x21416a);
   if(i===5)continue;
   let q=u+1.693;
   box(q,2.908,.001,1.84,.07,.257,steel);
   r.part('lamp',...pt(q,y+2.856,.001),1.714,.048,.153,0xfff3df,-a);
   if(i===2)continue;
   box(q,.456,.549,2.44,.152,.601,0xb0afab);
   for(let k of [-1,1]){
    box(q+k*.956,.196,.544,.152,.391,.613,0xa5a6a6);
    let v=q+k*.544;
    r.action(...pt(v,y,.394),1.407,'在 LT27 车站等车',()=>Venues.sit(r.v(...pt(v,y+1.259,.512)),r.site.angle+a,true),.032,.311)
   }
   r.hit(...pt(q,y,.542),2.429,.523,.594,false,a)
  }
  box(-.002,1.614,.454,2.952,1.77,.16,blue0);
  box(-.002,1.62,.449,2.789,1.659,.19,stone);
  r.hit(...pt(0,y,.45),2.929,2.542,.179,false,a);
  for(let i of [-1,1]){
   const v=.45+.112*i;
   ad('LT27',0,2.096,v,2.815,.625,i,'#244f78','#fff8e8','18301   /   LOWER KENT RIDGE RD');
   for(let j=0;j<3;j++){
    const [title,bg,sub]=[['Science','#ee8633','S16  •  LT31'],['Frontier','#1e726a','C4  •  MD1'],['Library','#44719f','MSL']][j];
    ad(title,(j-1)*.897*i,1.258,v,.866,.792,i,bg,'#fff7e6',sub)
   }
  }
  for(let k of [-1,1]){
   box(k*6.717,2.541,-1.586,3.293,.58,.101,blue0);
   for(let i of [-1,1])ad('LT27',k*6.717,2.541,-1.586+.059*i,3.223,.527,i,'#143355','#fffdf3','LIM SENG TJOE  /  18301')
  }
  for(let i=0;i<9;i++){
   if(i===4||i===1||i===7)continue;
   let u=-8.448+i*2.112;
   box(u,.421,-2.063,.151,.856,.17,white);box(u,.83,-2.063,.183,.253,.201,red);
   ad('›',u,.832,-1.956,.183,.251,1,'#b64b25','#fff1ce')
  }
  const u=-11.712;
  s.post(...pt(u,y+2.972,.984),.066,6.408,silver);
  for(let i of [-1,1])ad('NUS',u+.431,4.277,.991+.036*i,.871,2.839,i,'#176199','#f6f7fb','SCIENCE');
  r.hit(...pt(u,y,.984),.136,5.69,.136);
  for(let l of [2.84,5.754])box(u+.431,l,.993,.893,.041,.064,silver)
 }
 function planting(s){
  const trees=[[83.154,-72.788,9.923,3.724,1],[92.944,-68.857,11.998,4.267,-1],[84.731,-74.533,8.978,4.879,1],[97.571,-73.629,9.71,4.498,1],[97.125,-69.704,8.933,4.648,-1],[104.551,-76.116,10.29,5.117,1],[67.092,-64.456,11.672,5.546,-1],[57.417,-51.73,9.384,4.691,1],[42.512,-60.447,6.316,2.165,1],[41.464,-46.983,8.613,4.836,-1],[56.617,-72.413,10.824,5.489,1],[68.105,-80.796,10.099,4.815,1]];
  RainTree.stand(s,trees.map(([x,z,h,w,k],i)=>[x,z,h,w,k,at(x,z),i*2.647+.883]));
  const g=new GardenKit(),leaf=[0x456324,0x506e2a,0x7a892b],lime=[0x789332,0x809b4b,0xb1af57];
  const bed=(x,z,w,d,h,kind='hedge')=>g.bed(s,x,z,w,d,h,kind,kind==='hedge'?leaf:lime,.055);
  for(let k of [[96.713,-68.251,7.414,1.675,.645],[96.961,-73.255,1.527,3.49,.566],[84.274,-69.034,5.423,.961,.917],[106.98,-73.941,3.94,1.721,.647],[57.583,-52.511,1.541,6.647,.476,'sedge'],[58.411,-47.892,1.829,4.016,.599,'sedge'],[55.687,-55.969,3.207,2.172,.721],[41.148,-60.533,2.033,3.045,.889],[41.378,-46.292,3.894,2.638,.653],[58.96,-63.656,.979,2.489,.706,'sedge'],[50.389,-68.927,14.241,1.573,.673]])bed(...k);
  for(let i=0;i<14;i++){
   const [x,z]=p(-9.255+1.457*i,-8.751),[u,w]=s.pt(x,z);
   g.add('hedge',u,height(u,w)+.033,w,1.613,.737+Math.sin(i)*.03,1.034,leaf[i%3],A+a)
  }
  g.build()
 }
 function build(s,r){station(s,r);planting(s)}
 return {build,y,p}
})();
