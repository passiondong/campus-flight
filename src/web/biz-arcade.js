'use strict';
// A sloping through-walk below the main hall, between the two inset
// faces of the basement. Only the lower entrance is visible on the
// faculty panorama. The soffit, service panels and grade are inferred.
const BizArcade=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {F,M}=BusinessSchool;
 const grey=0x9f9d96,dark=0x292d34,steel=0x747676,zinc=0xbdc4c2,alloy=0xabafb1,
  enamel=0xe3e3d9,light=0xfff6e3,black=0x1e2428,graphite=0x424346;
 const y=z=>.013+(5.143-z)*.0239;
 const W=[-3.794,5.144],E=[4.487,5.144],C=[-17.567,-15.945],D=[-26.891,-16.992];
 const back=[-25.281,-18.387],far=[-18.618,-17.713];
 function walk(s,r){
  const rim=[W,E,C,far,back,D];
  const put=(u,k=.006)=>s.v(u[0],y(u[1])+k,u[1]);
  const tris=T.ShapeUtils.triangulateShape(rim.map(p=>new T.Vector2(...p)),[]);
  for(const [i,j,k]of tris){
   const a=[rim[i],rim[k],rim[j]];
   s.tops.tri(...a.map(v=>put(v,0)),0x6a6866,undefined,s.i);
   addShape(a.map(p=>s.pt(...p)),s.base-.483,s.base+.647,(X,Z)=>s.base+y(BusinessSchool.point(X,Z)[1]))
  }
  for(let i=0;i<rim.length;i++){
   const l=rim[i],h=rim[(i+1)%rim.length];
   s.tops.quad(put(l,0),put(h,0),put(h,-.636),put(l,-.636),steel,1,1,s.i)
  }
  // Crossfall stops at the lip of each passage. Joint lines follow it
  // exactly, rather than following the general slope of the campus.
  const across=(l,h,e,d,c)=>s.tops.quad(put(l),put(h),put(e),put(d),c,1,1,s.i);
  const interp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  const p=(u,v)=>interp(interp(W,D,v),interp(E,C,v),u);
  for(let j=1;j<14;j++){
   const q=j/14;
   across(p(q,0),p(q,1),p(q+.0013,1),p(q+.0013,0),0x4d4e4c)
  }
  for(let i=1;i<35;i++){
   const q=i/35;
   across(p(0,q),p(1,q),p(1,q+.00042),p(0,q+.00042),0x505151)
  }
  for(const u of [.073,.891])across(p(u,0),p(u,1),p(u+.036,1),p(u+.036,0),0xb2afa5);
  for(let j=0;j<9;j++){
   let t=j/9,b=t+.085;
   across(p(.819,t),p(.819,b),p(.843,b),p(.843,t),0xc3b07d)
  }
  // The original through-floor slab ends before the west portal.
  const band=[[-20.143,-10.429],D,C,[-17.514,-12.973]];
  walkPlate(s,band,3.239,F-.009,grey,steel,0x575b59,false);
  const deck=[W,E,C,D];
  walkPlate(s,deck,3.193,3.331,0x595e61,dark,0x55575b,false);
  for(let j=0;j<14;j++){
   const t=(j+.37)/14;
   const [l,b]=[p(.031,t),p(.97,t)];
   const {w,q,t:a}=axis(...l,...b);
   if(j%3===0)r.box(...q(w/2,3.161),w+.792,.103,.163,0x6a6967,-a);
   for(const v of [.22,.78]){
    r.box(...q(w*v,3.119,-.081),1.147,.081,.21,black,-a);
    r.part('lamp',...q(w*v,3.073,-.081),1.081,.018,.163,j%3===0?0xe8f9ff:light,-a)
   }
  }
  for(let i of [.101,.326,.678,.89]){
   const u=p(i,.027),v=p(i,.971),f=axis(...u,...v);
   r.box(...f.q(f.w/2,3.174),f.w,.067,.092,steel,-f.t)
  }
 }
 function sides(s,r,l,b,d){
  const {w,t,p,q}=axis(...l,...b),n=17;
  const slab=(x,h,z,u,v,e,c,k='stone')=>r.part(k,...q(x,h,z*d),u,v,e,c,-t);
  r.hit(...q(w/2,-.453,-d*.056),w+.052,3.736,.189,false,t);
  for(let j=0;j<n;j++){
   const x=w*(j+.5)/n,y0=y(p(x)[1]),z=w/n;
   slab(x,1.416,-.127,z+.028,3.771,.247,graphite);
   const louver=j<2||j===6||j>12;
   if(louver){
    for(let k=0;k<19;k++)slab(x,y0+.487+.107*k,.021,z-.055,.046,.099,k%3===1?steel:0x646e72)
   }else{
    for(let k=0;k<4;k++)slab(x,y0+.612+k*.479,.061,z-.062,.469,.074,(k+j)%2?0xb8b7ae:0xb7b6b1,'limestone');
    if(j===9||j===10){
     slab(x,y0+1.194,.115,z-.094,2.312,.081,steel);
     slab(x,y0+1.194,.155,z-.156,2.227,.036,j%2?0x83969e:0x84939b);
     slab(x+(j===9?1:-1)*.678,y0+.954,.202,.062,.394,.081,zinc);
     slab(x,y0+1.732,.183,.331,.473,.047,0x384851)
    }
   }
   slab(x-z*.5,1.498,.037,.086,3.593,.169,alloy);
   slab(x,y0+.229,.045,z+.017,.414,.177,graphite);
   if(j%4===2){
    slab(x+z*.5,1.432,.097,.462,3.711,.352,alloy);
    slab(x+z*.5,1.446,.279,.385,3.725,.057,0xccc9c1);
    slab(x+z*.5,y0+.765,.317,.358,.157,.031,black);
    slab(x+z*.5,y0+.757,.337,.27,.048,.041,light,'lamp')
   }
  }
  // Slender steel handrail and the brackets bolted to the return.
  const hand=(k,e=.342)=>[p(k,d*e)[0],y(p(k)[1])+.976,p(k,d*e)[1]];
  r.beam(hand(.211),hand(w-.204),.036,0xadb1aa,'rod');
  for(let j=0;j<=12;j++){
   const k=.237+(w-.533)*j/12;
   const [x,v,z]=hand(k);
   r.beam([x,v,z],[x,v-.122,z],.023,steel,'rod');
   r.beam([x,v-.122,z],q(k,v-.122,.019*d),.022,zinc,'rod')
  }
 }
 function porch(s,r){
  // Hide the gap behind the portal where the stair turns into the slope.
  for(let [x,z,X,Z]of [[-4.1,5.142,-3.766,5.14],[4.376,5.149,5.361,5.165],[-26.897,-16.958,-27.092,-16.926],[-17.643,-15.97,-17.438,-15.924]]){
   const {w,t,q}=axis(x,z,X,Z);
   r.box(...q(w/2,1.524),w+.139,4.211,.157,steel,-t)
  }
  r.box(-22.163,3.207,-16.487,9.714,.692,.558,alloy,-.109);
  r.box(-22.161,2.963,-16.507,9.837,.09,.623,steel,-.109);
  r.box(-22.157,2.804,-16.543,2.878,.45,.662,0x2b3b47,-.108);
  r.print.sign('KENT RIDGE DRIVE    ↑',-22.12,2.817,-16.901,2.853,.412,PI-.108,'#213750','#f8f4ed');
  r.print.sign('COVERED WALK',1.361,3.058,5.251,2.649,.243,0,'#193043','#e0e8ee')
 }
 function build(s,r){
  walk(s,r);sides(s,r,W,D,1);sides(s,r,E,C,-1);porch(s,r)
 }
 return {build}
})();
