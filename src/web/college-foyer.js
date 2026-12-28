'use strict';
// Both entrances have a deep shaded, open ground floor. From the
// avenue one can walk through the public lobby to the west terrace.
const SouthFoyer=(()=>{
 const {L,U,J,K,white,ivory,linen,clay,grey,stone,oak,walnut,orange,steel,silver,teal,coal,dark,navy,slat,glazing,steps,rail,at}=CollegeSouth;
 const {floor,wall,pier,path,garden,awning,sign}=CollegeGarden;
 function build(s,ac){
  const z=ac?-59.02:0,x=ac?-23.932:-22.55,y=ac?U:L,b=ac?K:J;
  const d=ac?12.869:13.263,f=z-d,g=z+d,dir=ac?1:-1,X=ac?21.456:21.067;
  const root=ac?'Acacia College':'Tembusu College';
  const r=new CollegeSouth.Commons(s,root+' · Level 1',-1,z,y,54,4.012,38);
  r.viewBounds=[-.67,y+1.918,z,19.671,d-.21];
  floor(r,x-.576,X+.392,f-.29,g+.278,y,0xd0c9bb,'tile',.395);
  // Board-formed plinths travel down below the sloping ground.
  wall(r,-17.731,18.788,f+.062,g-.099,b-5.56,5.588,grey);
  wall(r,-15.658,X-.469,f-.03,g+.029,b,y-b-.326,0xc7c8c4);
  for(const j of [-1,1]){
   const v=z+j*(d+.084);
   for(let k=0;k<9;k++){
    const a=k*4.16-15.433;
    r.box(a,b+(y-b)/2,v,.171,y-b-.388,.134,ivory);
    if(k<8){
     r.box(a+2.09,y-1.18,v,3.894,.632,.086,steel);
     for(let i=0;i<6;i++)r.box(a+2.09,y-.942-.093*i,v+j*.088,3.87,.033,.098,0x707d7f)
    }
   }
  }
  // Grille, high-level glazing and a solid central stair shaft.
  const hy=y+3.97;
  s.block((x+X)*.5,z,X-x,2*d,hy,4.131,0,0xf5f4ed,0xd0d1cc);
  for(let side of [-1,1]){
   const v=z+side*(d+.071);
   for(let i=0;i<11;i++){
    const a=lerp(x+.328,X-.328,(i+.5)/11);
    r.box(a,hy+1.821,v,3.578,2.837,.052,0x4e7776);
    r.box(a,hy+1.691,v+side*.074,3.655,.139,.167,grey);
    for(let u of [-1.74,-.58,.58,1.74])r.box(a+u,hy+1.823,v+side*.17,.101,2.837,.316,u>1.6?ivory:steel);
    r.box(a,hy+3.274,v+side*.137,3.91,.162,.627,white)
   }
   const u=side===1?X:x;
   for(let j of [-1,1]){
    const h=z+j*7.551;
    if(j===-1){
     r.box(u+side*.065,hy+1.993,h,.12,2.792,8.677,0x4a9393);
     for(let i=-3;i<=3;i++)r.box(u+side*.139,hy+1.993,h+i*1.421,.176,2.784,.093,steel);
     r.box(u+side*.133,hy+2.307,h,.195,.088,8.647,steel)
    }else{
     r.box(u+side*.034,hy+1.588,h,.105,2.944,8.548,0xb3b8b8);
     for(let i=0;i<17;i++)r.box(u+side*.128,hy+.19+i*.171,h,.151,.102,8.538,0xe0e2df)
    }
   }
   r.box(u+side*.132,hy+2.143,z,.231,3.729,4.687,0x748084);
   for(let k=0;k<5;k++)r.box(u+side*.334,hy+.715+k*.634,z,.58,.117,4.873,0xb4b9bb);
   r.box(u+side*.26,hy+3.901,z,.602,.328,d*2+.133,ivory)
  }
  // Large rooms stop short of the atrium, leaving a broad east-west walk.
  for(let side of [-1,1]){
   const n=z+side*(d-.143),m=z+side*3.361;
   for(let k=0;k<7;k++)pier(r,x+1.07+k*(X-x-2.088)/6,y,n,3.828,.466);
   r.box((x+X)*.5,hy-.309,n,X-x+.93,.593,.68,white);
   for(let v of [z-10.409,z-4.957,z+4.957,z+10.409])pier(r,side>0?X-.237:x+.58,y,v,hy-y,.417);
   const min=Math.min(n,m),max=Math.max(n,m);
   if(side===-dir){
    wall(r,-17.822,2.784,min,max,y,hy-y,0xc0bdb8);
    for(let du of [-16.85,-11.646,-6.44,-1.234]){
     const u=du+1.649;
     r.box(u,y+1.894,n+side*.088,4.26,2.936,.184,0x3d5b5c);
     for(let j=0;j<4;j++)r.box(u+(j-1.5)*1.361,y+1.894,n+side*.211,.088,2.973,.104,silver);
     r.box(u,y+2.657,n+side*.273,4.326,.085,.068,steel)
    }
    for(let i=0;i<4;i++){
     let u=-9.393+i*2.947;
     r.box(u,y+1.175,m-side*.067,1.972,2.359,.155,steel);
     for(let j of [-1,1])r.box(u+j*.416,y+1.091,m-side*.15,.813,2.183,.043,0x989e99);
     r.print.sign((i+1)+'',u,y+2.571,m-side*.126,.34,.338,side<0?0:PI,'#393e44','#fffde7')
    }
    r.print.sign(root,-14.612,y+2.034,m-side*.12,5.162,1.053,side<0?0:PI,'#374650','#fffdee','COLLEGE OFFICE');
    for(let i=0;i<8;i++)r.wood(-17.43+i*.109,y+1.82,m-side*.113,.061,3.608,.116,oak);
    // Timber post cubbies, notice rails and the foyer desk.
    for(let j=0;j<2;j++){
     const u=-14.94+2.504*j;
     r.wood(u,y+.589,m-side*1.007,2.476,1.178,1.004,walnut);
     r.hit(u,y,m-side*1.007,2.476,1.162,1);
     r.box(u,y+1.165,m-side*1.007,2.498,.087,1.106,ivory);
     for(let i=0;i<19;i++)r.wood(u-1.193+i*.133,y+.573,m-side*1.524,.067,1.016,.071,oak)
    }
    for(let u of [-15.324,-13.224]){
     r.box(u,y+1.484,m-side*.977,.547,.331,.057,coal);r.box(u,y+1.287,m-side*.982,.076,.162,.118,dark)
    }
   }else{
    wall(r,-7.13,1.836,min,max,y,hy-y,white);
    r.wood(-2.62,y+1.939,m-side*.038,8.719,3.824,.138,0x805442);
    for(let i=0;i<4;i++){
     const u=-5.715+i*2.017;
     r.print.sign((ac?['CREATE','CONNECT','EXPLORE','ACACIA']:['ENGAGE','DISCOVER','SHARE','TEMBUSU'])[i],u,y+1.873,m-side*.136,1.537,1.922,side<0?0:PI,['#d98544','#365164','#47847f','#803839'][i],'#fff4dc','UTOWN')
    }
    r.buttonSign('DINING HALL',ac?'↓  Tembusu College':'↑  Acacia College',-11.737,y+3.191,n-side*.344,3.97,.694,side<0?0:PI);
    for(let i of [-1,1])r.box(-11.737+i*1.317,y+3.726,n-side*.344,.045,.752,.067,steel);
    for(let i=0;i<6;i++)r.part('frTile',-11.697,y+.001,z+side*(4.242+i*1.581),.46,.009,.288,0xa18964,PI/4)
   }
   const left=side===dir?1.841:2.801,right=17.634;
   glazing(r,[[left,m],[5.21,m]],y,hy,1.482,steel,null,false);
   glazing(r,[[9.13,m],[right,m],[right,n],[left,n],[left,m]],y,hy,1.435,steel,null,false);
   r.box(7.17,y+3.447,m,3.956,1.041,.262,ivory);
   r.print.sign(side===dir?(ac?'CO-LAB':'COMMON LOUNGE'):(ac?'STUDENT LOUNGE':'THE BOX OFFICE'),7.17,y+3.368,m-side*.155,3.888,.553,side<0?0:PI,'#394549','#fcf9de');
   for(let a of [4.612,10.625,16.874])r.box(a,y+1.021,m,.194,.13,.147,orange)
  }
  floor(r,x-.654,X+.643,f-.52,g+.519,hy,ivory,'soffit',.239);
  for(let p of [-19.999,-14.048,-8.169,-2.599,3.033,8.857,14.423,20.159])
   for(let v of [-10.181,-5.587,-1.838,1.839,5.586,10.18])
    r.lamp(p,hy-.268,z+v,.234,.049,.249,0xfff4da);
  // Walk-through drop-off facing the avenue.
  const edge=ac?24.987:25.715;
  floor(r,X+.291,edge,z-4.867,z+4.867,y-.009,clay);
  r.box((X+edge)*.5,y+3.744,z,edge-X+1.343,.322,12.631,white);
  for(let v of [-4.68,4.68])pier(r,edge-.551,y,z+v,3.82,.416);
  path(r,edge-.013,z,ac?26.335:27.652,z,y-.013,at(ac?26.335:27.652,z)+.022,4.695,clay,3);
  sign(r,X+1.519,y,z+8.573,PI/2,root,ac?'ACACIA':'TEMBUSU',6.334);
  r.box(X+1.517,y-.066,z+8.573,2.883,.174,7.295,clay);
  wall(r,X+.057,X+2.879,z+4.712,z+12.314,y-5.2,5.091,0xbdb9b1);
  wall(r,X-.106,X+3.266,z-12.137,z-4.738,y-5.357,5.34,0xcecabd);
  floor(r,X+.18,X+3.297,z-12.141,z-4.773,y-.023,clay);
  wall(r,X+.045,edge-.067,z-4.873,z+4.883,y-5.073,4.871,0xbbb7aa);
  garden(r,X+3.012,y-1.362,z+8.643,1.273,7.421,.844,0,clay);
  garden(r,X+3.865,y-1.172,z-8.558,1.136,6.961,.611,0,clay);
  const to=ac?26.335:27.652,dy=at(to,z)-y;
  for(let i=0;i<14;i++){
   const t=(i+.5)/14,x=lerp(edge-.082,to,t),h=dy*t;
   r.box(x,y+h-1.25,z,(to-edge+.09)/14+.004,2.281,4.566,0xbdb8ad);
   for(let k of [-1,1])r.box(x,y+h-.542,z+k*2.311,(to-edge+.09)/14+.005,1.143,.138,ivory)
  }
  for(let i of [-1,1]){
   r.beam([edge,y+.914,z+i*2.21],[to,y+.914+dy,z+i*2.21],.053,steel,'rod');
   for(let a of [.063,.918])r.part('rod',lerp(edge,to,a),y+.451+dy*a,z+i*2.21,.035,.941,.035,steel)
  }
  garden(r,X+1.916,y,z-8.716,2.088,5.441,.363,1);
  r.print.sign(root,edge+.691,y+3.768,z,8.116,.56,PI/2,'#f2f0e8','#182c38');
  if(ac)AcaciaWing.rooms(r);else TembusuClub.rooms(r);
  r.finish()
 }
 return {build}
})();
