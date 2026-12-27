'use strict';
// Folded north-west screen facing the Guild House. The outer aluminium
// skin has separate triangular openings. Dark, recessed glass and steel
// returns can be seen through them. The exit towards the bridge is open.
const AlumniScreen=(()=>{
 const {axis,shellBox:box}=ArtsLink;
 const {M,L,N,H,R,rim}=ShawHouse;
 const colours=[0x9db7bb,0xbfcecb,0x9bc6bf,0xb2cecd,0xb5c6c9,0x94b2ac,0xc3ddd8,0xabc1c0,0x99abb0];
 const edge=0x506368,silver=0xa7b4b2;
 function frame(s,r,g,a,l,u,h,z){
  const {q,t,p}=a;
  for(let [y,b]of [[M-.187,L-.311],[L-.398,N-.328],[N-.398,H-.367],[H-.417,R-.241]]){
   if(y<h-.52)continue;
   const w=u-l;
   ShawFace.panelGlass(s,r,g,p(l,0),p(u,0),y+.116,b-.197,1.819,.039);
   box(s,...q((l+u)*.5,b-.037,.101),w+.013,.365,.367,silver,t);
   box(s,...q((l+u)*.5,b-.197,.196),w+.013,.07,.223,edge,t);
   const m=Math.round(w/4.14);
   for(let i=0;i<m;i++){
    const x=l+(i+.4)*w/m;
    r.beam(q(x,y+.37,.07),q(x+.148,y+.132,z-.233),.053,edge,'rod')
   }
  }
  r.hit(...q((l+u)*.5,h,.048),u-l,R-h,.181,false,t)
 }
 function folded(s,r,a,pts,lo,top,m,holes,seed){
  const {q}=a;
  const verts=[];
  for(let j=0;j<=m;j++){
   let row=[];
   for(let i=0;i<pts.length;i++){
    let [x,z]=pts[i],f=j/m;
    const e=+(i>0&&i+1<pts.length&&j>0&&j<m);
    const h=lerp(lo,top[0]+(top[1]-top[0])*i/(pts.length-1),f);
    row.push([x+.723*Math.cos(i*4.512+j*7.279+seed)*e,h+.717*e*Math.sin(i*11.222+j*2.836+seed),z+.168*e*Math.sin(i*7+j*3)])
   }
   verts.push(row)
  }
  const at=(p,d=0)=>s.v(...q(p[0],p[1],p[2]+d));
  function seam(l,e,dist,color){
   s.tops.quad(at(l),at(e),at(e,-dist),at(l,-dist),color,1,1,s.i)
  }
  function triangle(p,idx,k){
   const mid=p[0].map((v,i)=>(v+p[1][i]+p[2][i])/3);
   // Dark panel joints, a narrow return and a varied folded face. The
   // intermediate seam follows the three edges even on the return.
   const v=p.map(t=>t.map((u,i)=>lerp(u,mid[i],.015)));
   if(holes.includes(idx)){
    const hole=v.map(t=>t.map((u,i)=>lerp(u,mid[i],.062)));
    for(let i=0;i<3;i++){
     const x=hole[i],e=hole[(i+1)%3];
     seam(x,e,.325,i%2?edge:0x667675);
     s.tops.quad(at(p[i]),at(p[(i+1)%3]),at(e),at(x),silver,1,1,s.i);
     r.beam(q(...x),q(...e),.029,edge,'rod')
    }
    // A fine mullion crosses selected apertures, with glass behind.
    if(k%3){
     let u=hole[0].map((x,j)=>lerp(x,hole[2][j],.612)),v=hole[1].map((x,j)=>lerp(x,hole[2][j],.612));
     r.beam(q(...u),q(...v),.023,silver,'rod')
    }
    return
   }
   s.tops.tri(...p.map(t=>at(t,-.039)),edge,undefined,s.i);
   const c=colours[k%colours.length];
   const u=v[1].map((x,j)=>lerp(x,v[2][j],.531));
   const t=v[0].map((x,j)=>lerp(x,v[2][j],.531));
   if(k%3===1)s.tops.tri(...v.map(t=>at(t)),c,undefined,s.i);
   else{
    s.tops.quad(at(v[0]),at(v[1]),at(u),at(t),c,1,1,s.i);
    s.tops.tri(at(t),at(u),at(v[2]),k%5===1?colours[(k+1)%colours.length]:c,undefined,s.i);
    r.beam(q(...t),q(...u),.017,0x627279,'rod')
   }
  }
  const n=pts.length-1;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const a0=verts[j][i],b=verts[j][i+1],c=verts[j+1][i+1],d=verts[j+1][i];
   const k=(i+j*n)*2;
   if((i+j*j+seed)%3){
    triangle([a0,b,c],k,seed+7*i+11*j);
    triangle([a0,c,d],k+1,seed+29*i+7*j+7)
   }else{
    triangle([a0,b,d],k,seed+3*i+5*j+11);
    triangle([b,c,d],k+1,seed+11*i+13*j+6)
   }
   if(i===0)seam(a0,d,a0[2]-.04,silver);
   if(i===n-1)seam(b,c,b[2]-.038,silver);
   if(j===0)seam(a0,b,Math.min(a0[2],b[2])-.021,0x97a6ab);
   if(j===m-1)seam(d,c,Math.min(c[2],d[2])-.018,silver)
  }
 }
 function build(s,r,g,bound){
  const a=axis(...bound[7],...bound[8]),b=axis(...bound[8],...bound[9]);
  frame(s,r,g,a,0,15.946,M,1.245);
  frame(s,r,g,a,15.946,a.w,L,1.429);
  frame(s,r,g,b,0,b.w,M,1.083);
  // Keep the mezzanine entrance and bridge clear below the short screen.
  folded(s,r,a,[[.317,.976],[2.771,1.865],[5.142,1.45],[7.578,1.826],[9.688,1.674],[11.217,2.255]],
   M+.064,[R+.594,R+1.484],6,[2,11,17,22,29,31,36,42,44,51,58],5);
  folded(s,r,a,[[11.188,1.204],[13.593,.838],[16.762,1.727],[19.845,.763],[a.w-.119,1.154]],
   L+.19,[R-.095,R+.813],5,[5,9,20,23,26,37],3);
  folded(s,r,b,[[.124,1.109],[1.956,1.377],[3.515,.819],[b.w-.082,.729]],
   M+.081,[R+.786,R-.13],5,[3,7,14,21,27],8);
  for(let i of [0,a.w])box(s,...a.q(i,(L+R)/2,.086),.21,R-L+.527,.449,silver,a.t);
  r.hit(...a.q(5.714,M+.069,1.056),10.886,R-M,.416,false,a.t);
  r.hit(...a.q(17.148,L+.077,.971),11.646,R-L,.344,false,a.t)
 }
 return {build}
})();
