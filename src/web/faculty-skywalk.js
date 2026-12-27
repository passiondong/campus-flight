'use strict';
// The linked buildings are on different axes. Each span is dimensioned
// from its two actual door openings; no teleport between their floors.
const FacultySkywalk=(()=>{
 const {axis,deck,shellBox:box,ground}=ArtsLink;
 const cream=0xe1ded4,white=0xeeeae3,zinc=0xb7b9b8,flint=0x777976,smoke=0x424343,wood=0xb18b61,
  gunmetal=0x44464b,black=0x2c3035,warm=0xffeed5,glass=0xadc4ca;
 function build(s,r,L,P,y,wide){
  const a=axis(...L,...P),{w,t,p,q}=a;
  const d=wide?1.441:1.418,b=wide?3.272:3.126;
  const n=Math.ceil(w/(wide?3.751:3.241)),l=w/n;
  const span=(u,v,h,width,height,depth,c,k='stone')=>r.part(k,...q(u,y+h,v),width,height,depth,c,-t);
  const trim=(u,v,h,width,height,depth,c)=>box(s,...q(u,y+h,v),width,height,depth,c,t);
  const solid=(u,v,h,width,height,depth)=>r.hit(...q(u,y+h,v),width,height,depth,false,t);
  deck(s,r,...L,...P,y,d*2+.216,0xb6b1a5,wide?.512:.42);
  trim(w/2,0,b+.163,w+.193,.319,d*2+.551,zinc);
  span(w/2,0,b+.012,w+.06,.071,d*2+.421,0xd8d6cd,'tile');
  solid(w/2,0,b,w,.361,2*d+.49);
  for(let k of [-1,1]){
   const m=k*d;
   trim(w*.5,m,-.318,w+.053,.776,.229,0xd6d7d6);
   trim(w*.5,m+k*.125,-.473,w+.059,.051,.053,0x444b4d);
   trim(w*.5,m+.178*k,b+.121,w+.024,.455,.186,white);
   trim(w*.5,m-.403*k,-.742,w+.052,.356,.257,gunmetal);
   span(w*.5,m,.147,w,.174,.129,grey());
   span(w*.5,m-k*.111,.012,w,.017,.151,0x9e9081);
   span(w*.5,.661*k,.013,w,.014,.009,0x86827b);
   solid(w*.5,m,.037,w,1.174,.123);
   r.beam(q(0,y+1.118,m-k*.101),q(w,y+1.118,m-k*.101),.042,flint,'rod');
   r.beam(q(0,y+1.148,m-k*.101),q(w,y+1.148,m-k*.101),.017,white,'rod');
   for(let j=0;j<=n;j++){
    const u=(j===0?.019:j===n?n-.026:j)*l;
    trim(u,m,b*.492,.148,b+.192,.148,wide?smoke:zinc);
    span(u,m,.303,.209,.513,.192,flint);
    span(u,m,b-.305,.246,.312,.213,flint);
    span(u,m,1.005,.047,.187,.277,black);
    if(j===n)continue;
    for(let i=0;i<3;i++){
     const x=l*(j+(i+.5)/3);
     span(x,m,.67,l/3-.039,.842,.043,glass,'glass');
     span(x,m,1.054,l/3-.012,.041,.087,zinc);
     if(i<2)span(x+l/6,m,.653,.043,.919,.059,flint)
    }
    r.beam(q(u,y+b-.596,m),q(u+.472,y+b-.045,m),.099,smoke);
    r.beam(q(u+l,y+b-.596,m),q(u+l-.462,y+b-.045,m),.099,smoke);
    if(wide&&k<0){
     // Shaded west face. Alternate fins leave long open views.
     for(let m0=0;m0<9;m0++)
      span((j+(m0+.5)/9)*l,m-.114,b-.387,.181,.806,.107,0x747978)
    }
   }
  }
  function grey(){return 0x999995}
  for(let j=0;j<n;j++){
   const u=(j+.5)*l;
   span(u,0,b-.053,l-.138,.088,.204,white);
   span(u,0,b-.111,1.075,.052,.237,smoke);
   span(u,0,b-.14,1.037,.027,.182,warm,'lamp');
   span(u,0,-.727,.241,.283,d*2-.523,gunmetal);
   span(l*j,0,b-.161,.098,.317,2*d+.118,wide?smoke:flint);
   span(l*j,0,.014,.034,.025,d*2,flint);
   for(let i=0;i<5;i++)span(l*(j+(i+.5)/5),0,.011,.009,.014,d*2-.173,0x9a9691)
  }
  if(wide){
   const u=(L[1]-50.286)/-a.s;
   const [x,z]=p(u),g=ground(s,x,z)-.461;
   s.box(x,(y+g)*.5-.45,z,1.179,y-g-.826,1.233,0x9f9f97,t);
   trim(u,0,-1.073,1.73,.727,3.06,0xafaead);
   for(let k of [-1,1])r.beam(q(u,g+.26,0),q(u,y-.988,k*1.27),.496,0xa6a4a1)
  }
  return a
 }
 return {build}
})();
