'use strict';
// The Ridge, seen across the NUSS pool. The long façades turn 2° from
// the water lane axis. Keep separate datums for the guest wings and
// the shaded, recessed centre seen in the university gallery.
const RidgeHouse=(()=>{
 const {axis,shellBox:box}=ArtsLink;
 const white=0xe8e9e6,alum=0xc3c9ca,tin=0x939da2,gun=0x495563,slate=0x29333f,
  brown=0x714231,warm=0x83503a,beam=0x484849,concrete=0xb8b5ab;
 const step=2.936,F=4.108,R=F+step*8,H=R+3.992;
 const outer=[[-12.813,-55.728],[-12.813,-47.931],[-19.322,-47.931],[-19.322,-22.928],[8.71,-22.928],[8.71,-34.273],[35.42,-34.273],[35.42,-22.357],[57.331,-22.357],[57.331,-47.04],[52.47,-47.04],[52.47,-52.898],[30.964,-52.898],[30.964,-55.728]];
 const crown=[[-11.98,-54.966],[-11.98,-41.625],[-.912,-41.625],[-.912,-22.912],[8.728,-22.912],[8.728,-34.259],[35.407,-34.259],[35.407,-22.33],[45.037,-22.33],[45.037,-42.512],[51.464,-42.512],[51.464,-52.664],[29.914,-52.664],[29.914,-54.966]];
 // Three surface finishes share one material and draw. UVs are measured
 // in local metres. The encoded bias selects a finish; derivatives keep
 // the fine metal fins stable at longer viewing distances.
 function panels(s){
  const b=new Batch();
  function plane(l,r,lo,hi,k,c,d=.035){
   const {w,q}=axis(...l,...r);
   const v=(x,h)=>s.v(...q(x,h,d));
   const A=v(0,lo),B=v(w,lo),C=v(w,hi),D=v(0,hi);
   const a=k*128,e=a+w;
   b.tri(A,B,C,c,[a,lo,e,lo,e,hi],s.i);
   b.tri(A,C,D,c,[a,lo,e,hi,a,hi],s.i)
  }
  function finish(){
   const m=new T.MeshLambertMaterial({vertexColors:true,side:R.DoubleSide});
   m.customProgramCacheKey=()=> 'ridge-sunshade';
   m.onBeforeCompile=q=>{
    q.vertexShader='varying vec2 ridgeUV;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ridgeUV=uv;');
    q.fragmentShader=`
     varying vec2 ridgeUV;
     float rgHash(vec2 p){return fract(787.35*fract(dot(p,vec2(.032171,.058559)))) ;}
     float rgSeam(float x,float edge){
      float a=max(.001,fwidth(x)*.58),u=abs(fract(x+.5)-.5);
      return mix(1.-smoothstep(max(.0,edge-a),edge+a,u),edge*2.,smoothstep(.226,.492,a));
     }
    `+q.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 xy=vec2(mod(ridgeUV.x,128.),ridgeUV.y);
     vec2 g=xy*vec2(2.129,1.798);
     float pores=rgHash(floor(g)+22.*sin(floor(g.y)));
     float v=1.-max(rgSeam(g.x,.015),rgSeam(g.y,.012))*.233+(pores-.5)*.151;
     float louvre=rgSeam(xy.y*12.84,.176);
     float blade=rgSeam(xy.x*9.92,.207);
     float dark=rgSeam((xy.y-.173)/2.936,.03)*.146;
     float oak=.845+.209*rgHash(floor(xy*vec2(.411,6.2)))-.265*rgSeam(xy.y*6.2,.062);
     if(ridgeUV.x>=128.)v=.703+louvre*.536-dark;
     if(ridgeUV.x>=256.)v=.663+blade*.639-dark;
     if(ridgeUV.x>=384.)v=oak;
     diffuseColor.rgb*=v;
    `)
   };
   b.build(m,true,true).name='The Ridge · ceramic, aluminium, timber'
  }
  return {plane,finish}
 }
 function build(s){
  s.x=-266.1;s.z=408.1;s.base=KentGuild.Y+KentGuild.TN;
  const glass=new Batch(),skin=panels(s),nursery=courtNursery(s),shrub=nursery.shrub;
  const pane=(l,b,y,h,n=2,c=0xeafcff,d=.057)=>{
   const {q,w}=axis(...l,...b),v=(x,j)=>s.v(...q(x,j,d));
   const a=v(0,y),e=v(w,y),f=v(w,h),g=v(0,h);
   const u=Math.floor(l[0]*1.92),r=Math.round(2.92*y),H=r+.999;
   glass.tri(a,e,f,c,[u,r,u+n,r,u+n,H],s.i);
   glass.tri(a,f,g,c,[u,r,u+n,H,u,H],s.i)
  };
  seaPlate(s,[outer],-9.665,R,slate,alum,beam);
  seaPlate(s,[crown],R-.087,H,slate,0x9ea9aa,beam);
  seaPlate(s,[crown],H-.121,H+.12,gun,alum,slate);
  // The exposed lower storey follows the slope away from the water.
  for(let i=0;i<outer.length;i++){
   const l=outer[i],b=outer[(i+1)%outer.length],{q,w,t}=axis(...l,...b);
   const n=Math.ceil(w/4.012);
   skin.plane(l,b,-9.622,.003,0,concrete);
   box(s,...q(w/2,-.279,.063),w+.019,.467,.327,white,t);
   for(let j=0;j<n;j++)box(s,...q((j+.5)*w/n,-4.19,.078),.287,8.31,.417,alum,t);
   box(s,...q(w/2,R-.139,.066),w+.216,.29,.377,alum,t)
  }
  // A glazed lantern, slightly oversailing both charcoal stair towers.
  for(let i=0;i<crown.length;i++){
   const l=crown[i],b=crown[(i+1)%crown.length],{q,w,t}=axis(...l,...b);
   const n=Math.round(w/1.691);
   pane(l,b,R+.291,H-.151,n,0xebffff);
   box(s,...q(w/2,R+.145,.113),w+.015,.468,.474,alum,t);
   box(s,...q(w/2,H-.127,.91),w+.117,.174,2.327,0x61767e,t);
   box(s,...q(w/2,H-.091,2.019),w+.24,.198,.159,alum,t);
   box(s,...q(w/2,H-.981,.074),w,.093,.19,gun,t);
   for(let j=0;j<=n;j++)box(s,...q(w*j/n,(H+R)/2,.106),.087,H-R,.226,gun,t)
  }
  for(let e of [-1,1]){
   const x=e<0?8.71:35.42,z=e<0?-22.928:-22.357,edge=e<0?-19.322:57.331;
   const joint=x+e*9.639;
   let l=[Math.min(x,joint),z],d=[Math.max(x,joint),z];
   const lo=e>0?0:5.328;
   skin.plane(l,d,lo,H-.248,1,0x384b5d,.154);
   for(let i=0;i<=8;i++){
    const u=x+e*9.639*i/8;
    box(s,u,(H+lo)/2,z+.204,.048,H-lo,.093,i%2?0x6a7684:0x96a1aa)
   }
   for(let j=0;j<10;j++)if(j*step+1.14>lo)box(s,x+e*4.824,1.14+j*step,z+.201,9.661,.048,.105,0x848e98);
   pane([l[0],z+.167],[d[0],z+.167],H-2.192,H-.192,8);
   if(e<0){
    pane(l,d,.021,5.311,6,0xb5d7df,.174);
    box(s,x-4.832,5.315,z+.816,9.661,.232,1.826,slate);
    skin.plane([l[0],z+1.743],[d[0],z+1.743],4.226,5.437,3,warm);
    box(s,x-4.831,4.837,z+1.627,9.647,1.138,.213,brown);
    for(let u of [x-.17,x-4.91,x-9.363])s.box(u,2.128,z+1.572,.177,4.379,.188,gun)
   }
   const face=e<0?joint-2.236:joint+2.132;
   skin.plane([Math.min(edge,face),z],[Math.max(edge,face),z],-.163,R,0,0xd2d6d9,.12);
   pane([Math.min(joint,face),z],[Math.max(joint,face),z],.13,R,2,0x849aa2);
   for(let j=e===1?-1:0;j<8;j++){
    const y=F+step*j,u=joint+e*1.582;
    s.box(u,y-.167,z+1.037,4.886,.263,2.293,0xb6b6ae);
    box(s,u,y+.479,z+2.061,4.869,1.071,.255,brown);
    skin.plane([u-2.437,z+2.16],[u+2.437,z+2.16],y-.119,y+1.03,3,j%3?warm:0x805240,.067);
    for(let side of [-1,1])box(s,u+side*2.342,y+.415,z+.997,.193,1.142,2.156,brown);
    box(s,u,y+1.058,z+2.066,4.866,.09,.227,beam);
    if((j+e+3)%4)for(let k=-1;k<=1;k++)shrub(u+k*1.196,y+1.144,z+1.769,.763,.155+.097*Math.abs(k),.32,0x49743e)
   }
   box(s,x,(R+H)/2,z+.32,.196,H-R,.84,gun);
   for(let side of [-1,1]){
    let t=side===e?joint:x;
    let z0=side===e?(e>0?-42.52:-41.643):-34.273;
    let a=side>0?[t,z]:[t,z0],b=side>0?[t,z0]:[t,z];
    if(side===e)skin.plane(a,b,R,H-.13,2,gun,.112);
    else{
     let r=z-1.792;
     skin.plane(...(side>0?[[x,z],[x,r]]:[[x,r],[x,z]]),0,H-.189,2,gun,.136);
     bays([x,r],[x,z0],side,3,true)
    }
   }
  }
  s.sign('THE',-9.9,R-1.141,-22.743,4.611,1.557,'#252d37');
  s.sign('RIDGE',-9.946,R-2.719,-22.721,9.783,2.516,'#202b39');

  function bays(a,b,side,n,patio=false,bright=false){
   const {q,p,t,w}=side<0?axis(...b,...a):axis(...a,...b),pitch=w/n;
   const tint=bright?0xcaf9ff:0xcbd9dc;
   pane(p(0,0),p(w,0),.035,F,Math.round(w/1.457),tint);
   for(let i=0;i<=n;i++){
    const x=pitch*i;
    box(s,...q(x,R/2,.386),.276,R,.71,white,t);
    box(s,...q(x,F*.461,.726),.316,3.774,.327,alum,t)
   }
   for(let j=0;j<8;j++){
    const y=F+j*step,edge=j===7;
    pane(p(0,0),p(w,0),y,y+step,2*n,tint,.086);
    box(s,...q(w*.5,y+.011,.292),w+.187,.239,.692,white,t);
    if(edge)box(s,...q(w*.5,y+step-.013,.416),w+.128,.243,.903,white,t);
    for(let i=0;i<n;i++){
     const u=(i+.5)*pitch;
     box(s,...q(u,y+1.437,.12),.06,step,.127,slate,t);
     const wood=patio||bright&&(i===0||i===n-1);
     if(bright&&!j)continue;
     if(wood||(i+j)%2===0){
      const h=wood?.851:.397,d=wood?1.238:.509;
      box(s,...q(u,y+.126,d*.5),pitch-.219,.212,d,0x959b9a,t);
      box(s,...q(u,y+h*.56,d),pitch-.239,h,.155,wood?brown:0x879698,t);
      if(wood)skin.plane(p(u-pitch*.5+.125,d+.073),p(u+pitch*.5-.125,d+.073),y+.014,y+h+.056,3,warm);
      if(bright||patio||j%3===1)shrub(...q(u,y+h+.056,d-.174),pitch*.471,.294,.381,(j+i)%3?0x426b32:0x67823d,-t)
     }
    }
   }
  }
  // Nine alternating sets of planters and two recessed balcony stacks.
  bays([8.819,-34.273],[35.373,-34.273],1,11,false,true);
  for(let [i,n] of [[2,6],[8,6],[11,6],[13,12],[0,2],[1,2],[9,2],[10,2],[12,1]]){
   const l=outer[i],b=outer[(i+1)%outer.length],{p,q,w,t}=axis(...l,...b);
   const jamb=i===2||i===8?4.111:i===11||i===13?2.132:0;
   if(jamb>0){
    for(let j of [0,1])skin.plane(p((w-jamb)*j,0),p((w-jamb)*j+jamb,0),-1.13,R,0,white,.103);
    if(i===11||i===13)skin.plane(p(.18,0),p(jamb,0),0,R,2,gun,.127);
    bays(p(jamb,0),p(w-jamb,0),1,n,i===13)
   }else skin.plane(l,b,0,R,2,gun,.072);
   box(s,...q(w*.5,R+.06,.23),w+.107,.24,.422,white,t)
  }
  // The narrow timber walk overlooks the lower courtyard.
  RidgeCourt.build(s,nursery,F);
  s.box(22,-3.589,-28.077,27.2,7.116,12.685,0xbdbdb4);
  s.box(22,.641,-28.714,25.54,1.354,11.624,white);
  for(let side of [-1,1]){
   const x=22+side*6.899;
   s.box(x,1.59,-28.767,11.966,.585,10.622,0x999b91);
   box(s,x,1.887,-28.619,11.86,.082,10.334,0x536743);
   for(let j=0;j<5;j++)for(let k=0;k<3;k++){
    shrub(x+(j-2)*2.338,2.069,-24.13-k*1.721,1.146,.445+.175*Math.cos(j+side),1.019,[0x4b6d33,0x558035,0x6a8b48][(j+k)%3])
   }
   for(let j=0;j<3;j++){
    const u=x+(j-1)*4.06;
    s.box(u,1.943,-31.022,.186,3.865,.195,0xcbc2b7)
   }
  }
  RainTree.stand(s,[[15.083,-24.32,7.467,4.437,.724,1.865,667],[24.527,-24.111,8.023,4.326,.845,1.871,671],[30.745,-25.285,5.465,3.125,.68,1.866,681]]);
  for(let x of [9.612,34.233])s.post(x,1.071,-24.335,.389,2.148,alum);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const x=-7.74+8.447*i,z=-46.23-2.814*j;
   box(s,x,H+.218,z,7.941,.236,2.613,gun,-.011);
   box(s,x,H+.347,z,7.834,.121,2.568,0x273e55,-.011)
  }
  for(let x of [3.886,40.524])for(let j=0;j<4;j++){
   const z=-28.818-3.07*j;
   s.box(x,H+.455,z,4.975,.936,2.249,0x959ea0);
   for(let e of [-1,1])s.post(x+e*1.351,H+.94,z,.862,.08,gun)
  }
  BizGlass.finish(glass,'The Ridge · rooms and roof lounge');
  skin.finish();nursery.bind(187);return true
 }
 return {build}
})();
