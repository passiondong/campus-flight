'use strict';
// Return stair, rounded lamp heads, planted edge and an extra ground
// floor exit. Timber handrail centre lines follow the walkable gradient.
const LimStair=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby,seats,rise,step,focus,first,last,upper,lower,head,polar}=LimTjoe;
 const x=17.817,u=15.538,z0=-.427,z1=5.496,z2=2.683,w=1.864,mid=lerp(lower,upper,18/32);
 function flight(s,r){
  const approach=PavingRibbon.road(s,true,base,local,'LT27 · stair apron');
  const ground=(x,z)=>lerp(lower,base(x,z)+.085,T.MathUtils.smoothstep(Math.hypot(x-17.927,z+.415),.837,4.675));
  approach.path([[16.843,-5.173,2.798],[17.313,-2.238,3.461],[17.817,-.315,3.176]],2.635,0xd8aca0,ground);
  approach.path([[20.778,4.964],[18.997,.128],[17.731,-.984]],2.231,0xe4b6a1,ground);
  approach.finish();
  steps(r,x,z0,x,z1,lower,mid,w,18,true,0xc2bcb0);
  steps(r,u,z1,u,z2,mid,upper,w,14,true,0xc2bcb0);
  // Metal stringers and slender vertical balusters above concrete risers.
  for(let [X,first,last,y,h,n]of [[x,z0,z1,lower,mid,18],[u,z1,z2,mid,upper,14]]){
   for(let i of [-1,1]){
    const a=X+i*(w*.5-.061);
    for(let j=0;j<n;j++){
     const t=(j+.5)/n;
     r.round(a,lerp(y,h,t)+.509,lerp(first,last,t),.019,1.011,silver)
    }
    r.beam([a,y+.128,first],[a,h+.128,last],.051,grey);
    r.beam([a,y+1.083,first],[a,h+1.083,last],.056,silver)
   }
  }
  r.floor(16.594,6.342,4.343,1.797,mid,.234,cement,'tile');
  r.floor(14.751,1.392,3.538,2.793,upper,.295,stone,'tile');
  rail(r,[[14.479,5.493],[14.478,7.162],[18.709,7.162],[18.705,5.478]],mid,false,false);
  rail(r,[[13.026,.082],[16.454,.086],[16.437,2.688]],upper,false,false);
  rail(r,[[13.029,2.751],[14.661,2.746]],upper,false,false);
  for(let i of [14.772,18.161]){
   s.post(i,(mid+base(i,6.193))*.5,6.193,.148,mid-base(i,6.193),grey)
  }
  for(let i of [13.674,15.972]){
   const y=base(i,.582);
   s.post(i,(upper+y)*.5,.582,.123,upper-y,silver);
   s.post(i,upper+1.856,.31,.127,3.701,steel)
  }
  support(s,14.778,upper+3.775,1.458,4.221,.173,4.357,shadow);
  for(let k=0;k<15;k++){
   support(s,14.736,upper+3.859,3.367-.257*k,4.148,.073,.141,grey);
   support(s,14.677,upper+3.655,3.369-.257*k,4.125,.082,.077,silver)
  }
  for(let k of [-1,1]){
   support(s,14.761,upper+3.615,1.461+1.644*k,4.165,.215,.128,steel);
   r.lamp(15.109,upper+3.441,1.481+1.427*k,1.358,.061,.126,0xffefce)
  }
  support(s,17.808,mid+1.53,7.096,1.997,.521,.114,navy);
  r.print.sign('LT  27    →',17.795,mid+1.526,7.027,1.923,.47,PI,'#27384f','#fff6dc');
  r.print.sign('LT27',16.511,upper-.217,1.454,1.04,.298,PI/2,'#223447','#f5faf1')
 }
 function exit(s,r){
  // LT27 front entrance opens onto the same tiled gallery as LT28.
  r.floor(0,33.296,4.014,.814,0,.216,stone,'tile')
 }
 function garden(s,r){
  const kit=new GardenKit();
  for(let i=0;i<8;i++){
   const d=(i-.5)*1.597,x=16.594+d*.705,z=8.099+d*.709;
   const [u,v]=s.pt(x,z);
   kit.add('hedge',u,height(u,v)+.037,v,1.797,1.025+.062*Math.sin(i),1.517,i%2?0x516922:0x4f6530,A+PI/4);
   if(i>1)kit.add('sedge',u+.016,height(u,v)+.037,v+.63,1.518,.774,1.286,0x647d2c,A+PI/4)
  }
  for(let x of [4.775,9.384,-6.67,-9.998])kit.bed(s,x,1.677,2.467,.471,.816,'hedge',[0x4f6633,0x608137],.034);
  kit.build();
  for(let [x,z]of [[20.329,2.76],[22.434,8.071],[2.738,-3.606],[9.723,-3.742]]){
   const y=base(x,z);
   s.post(x,y+1.562,z,.046,3.162,stone);s.post(x,y+3.127,z,.119,.148,silver);
   r.part('soft',x,y+3.392,z,.331,.331,.331,white);
   r.lamp(x,y+3.186,z,.136,.061,.136,0xffe6ba)
  }
 }
 function build(s,r){flight(s,r);exit(s,r);garden(s,r)}
 return {build,x,u,z0,z1,z2,w,mid}
})();
