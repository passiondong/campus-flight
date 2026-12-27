'use strict';
// Nanyang Auditorium. The two wave roofs are independently sampled surfaces.
// Fascias and soffits share the boundary samples to avoid floating edges.
function waveRoof(s,x0,z0,x1,z1,f,depth,ribs,col){
 const section=(x,z)=>z0===-54?lerp(z0+(x-x0)*.65,z1,(z-z0)/(z1-z0)):z;
 const point=(x,z,h=0)=>s.v(x,f(x,section(x,z))+h,section(x,z));
 const nx=ribs,nz=10;
 function shell(a,b,c,d,tint){s.tops.quad(a,b,c,d,tint,1,1,s.i)}
 function rim(a,b,tint){
  shell(point(...a,-depth),point(...b,-depth),point(...b),point(...a),tint)
 }
 for(let i=0;i<nx;i++){
  let x=lerp(x0,x1,i/nx),u=lerp(x0,x1,(i+1)/nx);
  for(let j=0;j<nz;j++){
   let z=lerp(z0,z1,j/nz),v=lerp(z0,z1,(j+1)/nz);
   shell(point(x,z),point(u,z),point(u,v),point(x,v),col);
   shell(point(x,z,-depth),point(u,z,-depth),point(u,v,-depth),point(x,v,-depth),0xcecec8);
   shell(point(x,z,.04),point(x+.079,z,.04),point(x+.079,v,.04),point(x,v,.04),0x9da7aa);
   if(i===0)rim([x,z],[x,v],pearl);
   if(i===nx-1)rim([u,z],[u,v],pearl);
   if(j===0)rim([x,z],[u,z],0xd4d9dc);
   if(j===nz-1)rim([x,v],[u,v],0xd4d9dc);
   let y=f((x+u)/2,section((x+u)/2,(z+v)/2));recordPrism(s,[[x,section(x,z)],[u,section(u,z)],[u,section(u,v)],[x,section(x,v)]],y-depth-.28,y+.24)
  }
 }
}
function nanyangHall(s){
 const pale=0xe9e7dc,silver=0xb7c4c8,ink=0x2a495a;
 const hall=(x,z)=>21.7+4.16*Math.sin((x+21)/25)+.024*z+1.42*Math.cos(z/16);
 const annex=(x,z)=>11.5+1.44*Math.cos((x-15)*.13)+1.34*Math.sin((z-4)*.135);
 s.block(-20,3.35,69,46.7,-8,22,3,0xbadce6,0x6a858e,2);
 s.block(-17,1,55,32,13.98,3.2,0,silver,0x909d9f);
 s.mass([[15,-53],[52,-27.5],[52,26.7],[15,26.7]],-8,16.1,3,0xb1dce4,0x627787,2);
 s.mass([[-54,0],[-66,8],[-53,33],[-26,33],[-24,25],[-27,17]],-11,10.35,2,0xa7c7c8,0xcad1ce,2);
 // Cut individual panes to the varying soffit elevation.
 function wedge(a,b,func,base){
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]),length=Math.ceil(d/3.2);
  const at=i=>[lerp(a[0],b[0],i/length),lerp(a[1],b[1],i/length)];
  for(let j=0;j<length;j++){
   const [x,z]=at(j),[u,v]=at(j+1),y=func(x,z)-.48,h=func(u,v)-.48;
   s.tops.quad(s.v(x,base,z),s.v(u,base,v),s.v(u,h,v),s.v(x,y,z),j%5===1?0x487181:0x416493,1,1,s.i);
   s.box(x,(y+base)/2,z,.17,y-base,.17,silver)
  }
 }
 for(let z of [-20.08]){
  wedge([-54.5,z],[14.5,z],hall,13.9);
  for(let x of [-53,-33,-13,7,14.5]){
   let h=hall(x,z)-.69;s.box(x,(h-7)/2,z,1.3,h+7,1.22,pale)
  }
  for(let y of [-.8,5,13.9,15.16])s.box(-20,y,z,70,y===5?1.04:.29,.75,pale)
 }
 for(let x of [-54.55,14.48])wedge([x,-20],[x,26.72],hall,13.9);
 wedge([15,-53],[52,-27.5],annex,8.09);
 auditoriumGlass(s,hall,annex);
 wedge([52,-27.5],[52,26.8],annex,8.09);
 wedge([15,-53],[15,-20],annex,8.09);
 waveRoof(s,-61.4,-26,20,32,hall,.96,42,0xdce1df);
 waveRoof(s,12.5,-54,56.7,32.5,annex,.81,25,0xc9d3d6);
 for(let x=18;x<53;x+=5.5){
  let h=annex(x,28)-.7;
  s.box(x,h*.5,27,.44,h+1,.46,silver)
 }
 auditoriumCourt(s);
 s.box(-1,1.61,-25,26,.48,10,pale);
 s.box(-1,6.44,-24.2,28,.74,9.3,silver);
 for(let x of [-12,10])s.post(x,3.5,-27.8,.32,6.2,pearl);
 s.sign('NANYANG  AUDITORIUM',-1,8,-20.86,25,2.72,'#fff6e4',PI);
}

// Keep existing mapped trees clear of the raised forecourt.
function auditoriumPlaza(x,z){
 let u=x+325.6,v=z-484.5;
 if(Math.abs(u)+Math.abs(v)>130)return false;
 let a=.7088*u-.7054*v,b=.7054*u+.7088*v;
 return a>=-67&&a<28&&b>21&&b<81
}
function auditoriumGlass(s,hall,annex){
 const bar=Nantah.facade(s),metal=0xc5cecf;
 for(let [a,b,profile,count]of [[-54.5,14.7,hall,21],[15,51.82,annex,12]]){
  const p=x=>profile(x,26.9)-.92,z=26.948,top=profile===hall?14.44:7.62;
  let w=(b-a)/count;
  for(let k=0;k<count;k++){
   let x=a+w*k,u=x+w;
   let y=p(x),h=p(u),q=(h+y)*.5;
   const v=(x,y)=>s.v(x,y,z);
   s.walls[2].quad(v(x,-6.23),v(u,-6.23),v(u,top),v(x,top),0xb5dfe4,.26,1.01,s.i);
   s.walls[2].quad(v(x,top),v(u,top),v(u,h),v(x,y),0xdef1ea,.26,.254,s.i);
   bar(x,(y-6)*.5,z+.026,.064,y+6,.092,0x66848e);
   for(let r=-2;r<11;r++){
    let y=r*1.657+.211;
    if(y>q-.59)continue;
    bar((x+u)*.5,y,z+.038,w+.028,.079,.103,r%2?0xbdc6c5:0x919fa5)
   }
   if(profile===hall){
    bar(x,(top+y)*.5,z+.108,.287,y-top,.282,0xcccfca);
    brace(s,[x,y-.151,z+.041],[u,h-.151,z+.041],.195,metal,6)
   }
  }
  for(let y of profile===hall?[8.21,14.55]:[4.26]){
   bar((a+b)/2,y,27.011,b-a+.08,.86,.331,0xd2d7d6);
   bar((a+b)/2,y-.493,27.001,b-a+.08,.133,.412,0x62737a)
  }
  for(let i=0;i<=3;i++){
   let x=lerp(a,b,i/3),h=p(x);
   s.post(x,(h-6)*.5,27.39,profile===hall?.63:.339,h+6,metal);
   if(profile===hall)for(let y=-.13;y<h-.22;y+=4.22)s.post(x,y,27.39,.641,.052,0x8e9ca2)
  }
 }
}
// The main entrance sits on a terrace above the palm court. The projected
// stair treads below use the same coordinate frame as the collision meshes.
function auditoriumCourt(s){
 const top=.37,base=-2.81,box=Nantah.facade(s),tropical=courtNursery(s);
 const paver=0xcaba9f,trim=0xd9d6cd,bronze=0x9e6d39;
 function pad(x,z,w,d,y,thickness,color){
  deckSlab(s,x,z,w,d,y,thickness,color);
  for(let i=-w/2+1.417;i<w*.49;i+=1.42)box(x+i,y+.022,z,.032,.016,d-.026,0x9f9481);
  for(let j=-d/2+1.416;j<d*.5;j+=1.42)box(x,y+.023,z+j,w-.025,.016,.034,0xa59380)
 }
 pad(-16.1,31.87,77.76,10.21,top,7.52,0xc1ac8d);
 pad(-25,55.21,68.34,36.48,base,9.75,paver);
 // A recessed, silver entrance canopy with a suspended sign and bronze threshold.
 const gate=-42.26;
 s.box(gate,4.69,30.202,13.08,.317,6.61,0xbac5c9);
 for(let j=0;j<6;j++){
  for(let k=0;k<3;k++){
   let x=gate+(j-2.5)*2.143,z=30.18+(k-1)*2.159;
   box(x,4.504,z,2.092,.062,2.128,0xcacec5);
   s.post(x,4.435,z,.114,.064,0xffedba)
  }
 }
 lobby(s,gate,27.35,top,10.74,4,0x828586,0x142733,3.338);
 box(gate,4.067,27.458,11.18,.832,.453,0xc7c9c6);
 s.sign('Nanyang   Auditorium',gate,4.082,27.738,9.34,.931,'#65462c');
 box(gate,1.746,27.725,10.626,.056,.043,0x942b20);
 for(let d of [-1,1])s.box(gate+5.67*d,2.348,27.63,.591,4.39,1.107,trim);
 vibrance(s,-33.875,top,33.882);
 // Curved balcony along the left of the stairs and planters on the low side.
 const curved=t=>[lerp(-55,-25.71,t),36.99+3.35*Math.sin(PI*t)];
 for(let j=0;j<32;j++){
  let [x,z]=curved(j/32),[u,v]=curved((j+1)/32),col=0xefefdf;
  let poly=[[x,36.86],[u,36.86],[u,v],[x,z]];
  s.cap(poly,top+.019,0xc3b393);
  s.tops.quad(s.v(x,top,z),s.v(u,top,v),s.v(u,top-1.031,v),s.v(x,top-1.031,z),col,1,1,s.i);
  addShape(poly.map(p=>s.pt(...p)),s.base+top-1.06,s.base+top,()=>s.base+top);
  for(let h of [.226,.421,.631,.831,1.071])brace(s,[x,top+h,z],[u,top+h,v],h>1?.053:.019,0x899692,6);
  s.post(x,top+.53,z,.052,1.083,0x828779);
  if(j%7===2)s.post(x,(base+top)*.5,z-.54,.327,top-base,0xdcdbd5)
 }
 // Main flight at the edge of the high terrace.
 const stairs=18,run=.424,start=36.962,x0=-17.01;
 recordStairs(s,x0,start+run*.5,17.39,top,stairs,run,.102,base);
 for(let i=0;i<stairs;i++){
  let y=lerp(top,base,i/stairs),z=start+(i+.5)*run;
  s.box(x0,(base+y-.42)*.5,z,17.39,y-base+.42,run+.014,trim);
  box(x0,y-.019,z+run/2,17.41,.052,.077,0x827867)
 }
 for(let x of [-25.47,-8.64]){
  brace(s,[x,top+1.07,start],[x,base+1.07,start+stairs*run],.062,0x868886,6);
  for(let i=0;i<=stairs;i+=3)s.post(x,lerp(top,base,i/stairs)+.6,start+i*run,.045,1.198,0x8e8984)
 }
 for(let [x,z,r,h] of [[-3.14,45.41,4.29,6.46],[-26,57.46,5.63,6.25],[-39.11,49.67,6.13,5.2],[-30,67,3.74,4.8],[-49.33,61.55,4.15,5.61],[-4.32,59.65,4.36,5.06]]){
  let loop=(k)=>s.ring(x,z,k,38,.672);
  s.belt(loop(r),loop(r),base,base+.36,0xbebbb1);
  s.cap(loop(r),base+.369,0x518435);
  recordPrism(s,loop(r),base,base+.537);
  for(let i=0;i<24;i++){
   let a=tau*i/24;
   tropical.shrub(x+Math.cos(a)*r*.83,base+.555+.124*Math.sin(6*a),z+.564*r*Math.sin(a),.992,.38,.803,[0x3e7935,0x719a42,0x619038][i%3],a)
  }
  tropical.palm(x+.385,base+.36,z,h,2.87,.563);
  tropical.palm(x-1.396,base+.36,z-.384,h*.79,2.324,-.743)
 }
 tropical.bind();
 hallCanopy(s,-42,base,61.315);
 // Extend the terrace toward South Spine via a shallow, stepped apron.
 for(let i=0;i<8;i++){
  let y=top-.185*i;
  deckSlab(s,15.752,37.243+i*.552,13.891,.555,y,4.423,0xd0c5af)
 }
 // Left-hand stairs return the paved court to the mapped paths.
 s.stairs(-18.12,73.659,14.449,base,26,.397,.17);
 for(let i=-6;i<7;i++)box(-15+i*3.33,base+.035,57.975,.112,.018,25.999,0xe0d7bd)
}

// Curvilinear bronze study of Anthony Poon's Vibrance, from public forecourt views.
function vibrance(s,x,y,z){
 const base=0xc7a167,gold=0xc48845,back=0x93562a;
 s.post(x,y+.544,z,.786,1.131,base);
 s.post(x,y+1.134,z,.798,.06,0xab854d);
 s.box(x,y+.903,z+.787,.361,.176,.037,0x9e7139);
 const b=new Batch();
 function scroll(ctrl,width,roll){
  const curve=new T.CatmullRomCurve3(ctrl.map(([u,v,w])=>new V(u,v,w)),false,'centripetal');
  function section(t){
   const centre=curve.getPointAt(t),axis=curve.getTangentAt(t);
   const u=new V().crossVectors(axis,new V(0,0,1)).normalize().applyAxisAngle(axis,roll(t));
   const w=new V().crossVectors(axis,u).normalize(),r=width(t);
   return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
    const p=centre.clone().addScaledVector(u,i*r).addScaledVector(w,j*.039);
    return s.v(x+p.x,y+p.y,z+p.z)
   })
  }
  let a=section(0);
  for(let j=1;j<=47;j++){
   const c=section(j/47);
   for(let i=0;i<4;i++){
    let k=(i+1)%4;
    b.quad(a[i],a[k],c[k],c[i],[back,0xdea75b,gold,0xe6bd77][i])
   }
   a=c
  }
 }
 scroll([[.15,1.138,0],[.21,1.78,.09],[.693,2.563,.08],[.987,3.176,-.232],[1.18,3.656,-.063]],t=>.092+.131*Math.sin(t*PI),t=>.57-t*.84);
 scroll([[.091,1.134,.06],[-.18,1.656,-.64],[-.937,2.14,-.312],[-.724,3.06,.253],[.087,3.586,-.083],[.588,3.471,.191],[.79,2.892,.795],[.145,2.529,1.109],[-.776,2.621,.493]],t=>.055+.427*Math.sin(PI*t)**.64,t=>1.14+3.94*t);
 scroll([[-.106,1.191,-.06],[-.23,1.884,.06],[-.542,2.795,.252],[-.33,3.331,.067],[.352,3.943,-.103],[.742,4.164,.017]],t=>.101+.138*Math.sin(t*PI),t=>.61-t*1.861);
 let mat=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,specular:0xefc991,shininess:44});
 mat.name='Vibrance · bronze bands';
 let o=b.build(mat,false,true);partition(o,121,273)
}
function hallCanopy(s,x,y,z){
 const glass=new Batch(),n=46;
 s.post(x,y+2.245,z,.616,4.688,0xd0d2d1);
 for(let j=0;j<n;j++){
  const pt=(i,r,h)=>[x+Math.cos(i*tau/n)*r,y+h,z+Math.sin(i*tau/n)*r];
  let q=k=>pt(k,1.346,4.04),p=k=>pt(k,7.121,5.33);
  glass.quad(s.v(...q(j)),s.v(...q(j+1)),s.v(...p(j+1)),s.v(...p(j)),j%2?0xadd1d3:0x91babe);
  brace(s,p(j),p(j+1),.07,0xb8d4d1,5);
  brace(s,q(j),p(j),.043,0xc7cbc3,5);
  if(j%2)brace(s,pt(j,.54,2.13),pt(j,4.71,4.78),.079,0xc5c7c1,5)
 }
 let m=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.47,side:T.DoubleSide,depthWrite:false,shininess:63,specular:0xd1eeec});
 const o=glass.build(m,false,false);o.userData.translucent=true
}
