'use strict';
// E7 · NUS. The folded envelope, living tower and recessed ground storey
// follow Architects 61's exterior series. Heights and fin spacing estimated
// from the photographs. The east stair follows the separate mapped footway.
const E7Lab=(()=>{
 const axis=-.456,C=Math.cos(axis),S=Math.sin(axis);
 const ash=0x585958,white=0xe4e2db,deep=0x30373a,bronze=0x956b53,copper=0xae795b;
 const glass=0x778d9a,alu=0xbcc2be,gray=0x838480,slate=0x4b5456;
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+239.4)>84||Math.abs(z+66.2)>85)return false;
  const a=x+239.4,b=z+66.2,u=a*C+b*S,v=b*C-a*S;
  return u> -32.34&&u<33.96&&v>=-28&&v<46||Math.abs(u)<18.33&&v>42&&v<85
 }
 function place(s,x,z,a){
  let d=setAxis(s,x,z,a);d.base=s.base;return d
 }
 function strip(s,x,y,z,w,h,d,c,a=0){s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a)}
 function run(s,x,z,u,v,y,h,w,c){
  strip(s,(x+u)*.5,y,(z+v)*.5,Math.hypot(u-x,v-z)+.012,h,w,c,Math.atan2(v-z,u-x))
 }
 function each(ps,f){
  for(let i=0;i<ps.length;i++)f(...ps[i],...ps[(i+1)%ps.length],i)
 }
 function soffit(s,ps,y,h,c,roof=c){
  s.belt(ps,ps,y,y+h,c);s.cap(ps,y,c);s.cap(ps,y+h,roof);
  recordPrism(s,ps,y,y+h)
 }
 function fins(s,x,z,u,v,y,b,n,wide=.44,c=bronze,turn=.156){
  const a=Math.atan2(v-z,u-x);
  for(let j=0;j<=n;j++){
   let X=lerp(x,u,j/n),Z=lerp(z,v,j/n),h=b-y;
   let lit=turn&&j%3===2?copper:c;
   strip(s,X,y+.5*h,Z,.108,h,wide,lit,turn+a);
   const side=.483*wide;
   strip(s,X-side*Math.sin(a+turn),y+.5*h,Z+side*Math.cos(a+turn),.133,h,.034,turn?0xcb9977:0x899298,a+turn)
  }
 }
 function panes(s,x,z,u,v,y,b,n=1,f=1,c=glass){
  s.walls[2].quad(s.v(x,y,z),s.v(u,y,v),s.v(u,b,v),s.v(x,b,z),c,n*.25,f*.25,s.i)
 }
 function curved(s,x,z,w,d,y,b,levels,r=.826,isFoyer=false){
  const ps=easedCorners(rectangle(x,z,w,d),r,6);
  const h=(b-y)/levels;
  recordPrism(s,ps,y,b);
  for(let j=0;j<levels;j++){
   let top=y+h*(j+1),base=top-h,low=base+(isFoyer?.13:.206),high=top-(isFoyer?.33:h*.456);
   each(ps,(x,z,u,v)=>{
    const n=Math.max(1,Math.round(Math.hypot(u-x,v-z)/1.293));
    panes(s,x,z,u,v,low,high,n,1,isFoyer?0x515a5f:glass);
    run(s,x,z,u,v,base+(low-base)*.5,low-base+.023,.117,deep);
    run(s,x,z,u,v,(high+top)/2,top-high+.023,.11,isFoyer?slate:0x656969);
    if(!isFoyer){
     for(let t of [.091,.789,.928])run(s,x,z,u,v,lerp(high,top,t),.079,.172,t===.091?deep:slate)
    }
    for(let k=0;k<n;k++)strip(s,lerp(x,u,k/n),base+h/2,lerp(z,v,k/n),.06,h,.071,0x31383c)
   })
  }
  s.cap(ps,b,gray);s.cap(ps,y,0x6d6f6b)
 }
 function labs(s){
  // Two overlapping screens meet at the public corner. The smaller bays
  // above the sunken service road are individually accessible for planting.
  curved(s,-.177,-7.316,55.072,34.184,5.475,31.723,5,.897);
  curved(s,-.347,-5.009,43.416,32.785,-11.434,5.421,3,.894);
  curved(s,10.31,15.315,34.375,14.606,5.537,31.322,5);
  curved(s,4.78,22.373,22.437,3.564,5.455,28.536,4,.737);
  fins(s,-6.211,24.708,15.925,24.708,5.255,28.792,17,.584,copper,.065);
  fins(s,16.899,23.367,27.733,23.367,5.173,30.992,8,.791,bronze,.125);
  fins(s,-6.248,23.284,16.447,23.284,28.733,31.104,17,.619);
  for(let [x,z,w,y,b]of [[4.997,24.592,22.947,5.335,28.791],[10.397,23.43,35.119,5.252,31.218],[22.579,23.502,10.759,18.376,20.422]]){
   for(let h of [y,b]){
    strip(s,x,h,z,w,.254,1.636,deep);
    strip(s,x,h+.09,z+.801,w,.084,.09,bronze)
   }
   for(let d of [-1,1]){
    let u=x+d*w*.5;
    strip(s,u,(y+b)/2,z,.282,b-y,1.184,slate);
    strip(s,u,(y+b)/2,z+.611,.262,b-y,.098,bronze)
   }
  }
  for(let a of [-1,1]){
   for(let j=0;j<3;j++){
    const y=-5.671+j*12.469,b=y+12.189;
    const x=a*28.638,ps=easedCorners(rectangle(-.183,-7.35,57.919,36.684),1.113,5);
    if(a===1)each(ps,(x,z,u,v)=>{
     if(j===0&&x>17&&u>17)return;
     run(s,x,z,u,v,y,.357,1.25,slate);
     for(let k of [.326,.782,1.029])run(s,x,z,u,v,y+k,.065,.12,k<.5?deep:alu)
    });
    const f=a===-1;
    if(j!==0||f)fins(s,x,f?-17.28:-24.892,x,9.928,y+.142,b+.196,f?26:30,.954,f?bronze:ash,f?.35:0);
    if(!f&&!j){
     strip(s,x,5.426,-7.321,1.236,.731,35.094,ash);
     strip(s,x,5.768,-7.321,1.334,.199,35.173,deep)
    }
    if(f)fins(s,-19.97,-25.402,28.076,-25.402,y+.132,b+.142,46,.914,copper,.378)
   }
  }
  // Return toward the east side of the recessed entrance.
  fins(s,28.125,10.564,28.125,22.73,5.34,31.177,10,.915,bronze,.237);
  for(let y of [5.39,18.957,31.256]){
   strip(s,28.118,y,16.269,1.749,.286,13.789,deep);
   strip(s,28.973,y+.097,16.269,.116,.079,13.751,bronze)
  }
  s.sign('E7',26.112,29.867,24.442,2.39,1.958,'#e7e8db');
  // Recessed mechanical penthouse with closely spaced horizontal louvres.
  const head=easedCorners(rectangle(-.157,-1.698,52.555,41.816),1.236,6);
  s.mass(head,31.492,5.647,0,0x4f4c45,0x666664);
  for(let i=0;i<16;i++)each(head,(x,z,u,v)=>run(s,x,z,u,v,31.647+i*.349,.098,.35,i%2?0x9a9a94:0x978979));
  for(let k of [-1,0,1]){
   strip(s,-2.411,37.414,-5.979+8.193*k,34.876,.431,6.191,0xbfc0b7);
   for(let i=0;i<6;i++){
    let x=-16.853+i*5.81;
    s.f.post(...s.v(x,37.705,-5.979+8.193*k),1.993,.324,ash);
    s.f.post(...s.v(x,37.886,-5.979+8.193*k),1.526,.066,0x45484a)
   }
  }
 }
 function foliage(){
  // A repeating cut-out texture with hanging stems and irregular sides.
  let seed=32416;
  function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const c=canvas(256,512);
  c.fillStyle='#3b4b22';c.fillRect(61,0,134,512);
  for(let j=0;j<95;j++){
   let x=21+rnd()*212,y=rnd()*512;
   c.strokeStyle=j%3?'#596424':'#938451';c.lineWidth=3;c.beginPath();c.moveTo(x,y);
   c.bezierCurveTo(x+9,y+31,x-22,y+67,x,y+128);c.stroke()
  }
  for(let i=0;i<3800;i++){
   let x=rnd()*256,y=rnd()*512,p=Math.sin(y*.041)+Math.sin(y*.085+x*.03)*.357,k=rnd();
   if(Math.abs(x-128)>99+10*p+23*k)continue;
   const l=15+rnd()*24+k*9+p*5+.062*x;
   c.fillStyle='hsl('+(61+rnd()*39)+' '+(33+rnd()*27)+'% '+l+'%)';
   for(let y0 of y<12?[y,y+512]:y>500?[y,y-512]:[y]){
    c.beginPath();c.ellipse(x,y0,2+rnd()*4,4+rnd()*8,(i%2?.41:-.61)+rnd()*.46,0,tau);c.fill()
   }
  }
  const t=texture(c,true);t.name='E7 · planting';return t
 }
 function vertical(s){
  const batch=new Batch(),base=5.831,top=43.106;
  function curtain(s,x,z,w,y,b,n,density=1){
   const width=w/n;
   strip(s,x,(y+b)/2,z-.239,w+.23,b-y,.568,0x384032);
   for(let i=0;i<=n;i++){
    let u=x-w/2+i*width;
    strip(s,u,(y+b)/2,z+.099,.121,b-y,.632,0x212e2c);
    if(i===n)continue;
    for(let k=0;k<Math.round((b-y)/3.095);k++){
     let m=Math.round((b-y)/3.095);
     let low=lerp(y,b,k/m),high=lerp(y,b,(k+1)/m);
     let a=u+(.483+.042*Math.sin(i+k*1.232))*width,shade=.623+.26*Math.sin(i*614.7+k*.4)+.119*Math.sin(k*131+i*1.47);
     if((i*37+k*7)%17===1)shade*=.526;
     let t=shade*(.864+.166*Math.sin(5.121*i+24.372*k));
     let col=new T.Color(t*(.871+.224*Math.sin(i)),t*.921,t*(Math.cos(i*.76)*.147+.792));
     let splay=(i*11+3*k+4)%13===0?.157:.624+.152*Math.sin(2.313*i+.873*k)+.114*Math.sin(4.391*i+1.798*k);
     if(density<1)splay*=.682;
     if(i%4===1)splay*=.63+.23*Math.cos(k*.95);
     const v=z+.27+.443*splay,d=.538*width*splay+.056*width;
     for(let f of [0,1,-1]){
      let h=.108*f*width;
      let dx=d*(f?.761:1),dz=.392*f;
      const X=a+h;
      batch.quad(s.v(X-dx,low-.161,v-dz),s.v(X+dx,low-.161,v+dz),s.v(X+dx,high+.071,v+dz),s.v(X-dx,high+.071,v-dz),col,1,(high-low)/3.928,s.i)
     }
     if(k%2===0&&i%4===1)SlopeGarden.tuft(s,a,low-.55,v,.975,.785,3)
    }
   }
   for(let j=0;j<8;j++)strip(s,x,y+(b-y)*j/8,z+.05,w,.117,.433,gunmetal)
  }
  const gunmetal=0x2b302c;
  const shaft=easedCorners(rectangle(-17.768,15.398,20.331,19.632),1.128,6);
  s.mass(shaft,base-.746,top-base+.746,0,0x293333,0x444a43);
  curtain(s,-17.972,25.575,21.373,base,top,16);
  curtain(place(s,-28.284,15.522,PI/2),0,0,19.417,base,top,15);
  curtain(place(s,-6.933,15.572,-PI/2),0,0,19.437,base,top,15);
  curtain(place(s,-17.803,5.375,PI),0,0,20.893,31.598,top,16);
  for(let j=0;j<3;j++){
   let y=-5.073+j*12.452;
   curtain(place(s,-24.013,-25.229,PI),0,0,8.583,y,y+10.837,8,.668);
   curtain(place(s,-28.538,-21.337,PI/2),0,0,7.487,y,y+10.837,7,.678)
  }
  for(let y of [base-.265,top+.026])soffit(s,easedCorners(rectangle(-17.863,15.644,22.84,21.819),1.36,7),y,.246,gunmetal);
  const mat=new T.MeshLambertMaterial({map:foliage(),side:T.DoubleSide,vertexColors:true,alphaTest:.47});
  mat.name='E7 living wall';
  mat.onBeforeCompile=sh=>{
   sh.uniforms.dusk=Venues.night;
   sh.fragmentShader='uniform float dusk;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight+=diffuseColor.rgb*(.322-.192*dusk);\n#include <opaque_fragment>')
  };
  batch.build(mat,false,true)
 }
 function forecourt(s){
  // Continuous grade from Kent Ridge Crescent, with a level landing
  // sheltered by the overhang. Do not close the lower covered footpath.
  const apron=[[-30,23],[0,23],[0,17],[30,17],[30,35],[22,35],[22,37],[-8,37],[-8,33],[-30,33]];
  const landing=24.245;
  const plane=(x,z)=>{
   const a=x-s.x,b=z-s.z,u=a*s.c+b*s.s,v=b*s.c-a*s.s;
   let level=landing+clamp((v-26.172)*.068,0,.476)-Math.max(u-9,0)*.0372;
   let fade=Math.min(clamp((34.94-v)/8.41,0,1),clamp((30-u)/1.31,0,1));
   return lerp(height(x,z),level,fade*fade*(3-2*fade))
  };
  function apronTile(p){
   let pts=p.map(([x,z])=>{
    const [a,b]=s.pt(x,z);return [a,Math.max(plane(a,b),height(a,b))+.032,b]
   });
   s.tops.quad(...pts,0xcec7b7,1,1,s.i);
   if(p[0][1]===17||p[0][1]===23&&p[0][0]<=0){
    let [a,b]=pts;
    s.tops.quad([a[0],a[1]-5,a[2]],[b[0],b[1]-5,b[2]],b,a,0x938f85,1,1,s.i)
   }
  }
  // Narrow belts follow the crest. A small transverse fall meets the stair.
  for(let i=-30;i<30;i+=2)for(let j=17;j<37;j+=2){
   if(i<0&&j<23||i<-8&&j>31||i>21&&j>33)continue;
   apronTile(rectangle(i+1,j+1,2,2))
  }
  addShape(apron.map(q=>s.pt(...q)),s.base-5.41,s.base+1.23,plane);
  const core=easedCorners(rectangle(-17.433,16.084,20.78,16.454),.776,5);
  s.mass(core,-6.577,12.081,0,0x686959,deep);
  for(let i=0;i<12;i++)strip(s,-17.404,.183+i*.343,24.344,20.208,.016,.062,0x343a35);
  strip(s,-23.244,1.417,24.376,1.959,2.775,.105,0x303534);
  for(let k=0;k<22;k++)strip(s,-9.944+.157*k,2.274,24.51,.087,4.43,.419,bronze,.269);
  for(let d of [-1,1]){
   if(d>0)for(let i=0;i<19;i++)strip(s,-7.007,2.226,18.221+.315*i,.369,4.522,.126,bronze,.367*d)
  }
  curved(s,7.383,10.481,28.871,14.528,-5.889,4.61,2,.846,true);
  const portico=easedCorners([[-28.449,19.21],[-5.627,14.694],[30.343,11.257],[31.107,25.671],[26.652,29.545],[13.611,29.391],[-3.888,27.083],[-29.15,26.341]],1.321,6);
  soffit(s,portico,4.286,.337,0x737570,ash);
  each(portico,(x,z,u,v)=>run(s,x,z,u,v,4.483,.135,.157,alu));
  for(let i=0;i<3;i++){
   let y=4.802+i*.324;
   strip(s,-17.688,y,25.569,22.115,.113,1.216,slate);
   strip(s,-17.688,y+.048,26.177,22.126,.056,.094,alu)
  }
  for(let z of [20.567,22.894,25.221]){
   strip(s,9.33,4.26,z,38.833,.057,.111,ash);
   for(let i=0;i<7;i++){
    const x=i*5.268-4.31;
    strip(s,x,4.213,z,.65,.057,.184,paleLamp)
   }
  }
  const portal=place(s,5.763,17.797,0);
  strip(portal,0,2.38,.021,4.821,4.578,.113,0x435862);
  for(let u of [-2.327,0,2.327])strip(portal,u,2.21,.14,.091,4.42,.099,ash);
  for(let u of [-.23,.23])strip(portal,u,1.244,.233,.052,.891,.052,alu);
  for(let y of [.151,1.213,3.564,4.345])strip(portal,0,y,.15,4.838,.11,.089,alu);
  portal.sign('E7',0,3.961,.216,1.275,.824,'#e4e7da');
  for(let i=-7;i<=7;i++){
   const x=10.542+i*2.697;
   if(Math.abs(x-5.76)<2.011||Math.abs(x-27.118)<2.832||x< -7.377)continue;
   const y=plane(...s.pt(x,26.514))-s.base;
   s.f.post(...s.v(x,y+.451,26.514),.099,.972,iron);
   s.f.post(...s.v(x,y+.849,26.514),.102,.062,0xe7ae4b)
  }
  SlopeGarden.bed(s,-26.328,34.462,-6.633,35.614,3.205,.881,1);
  SlopeGarden.bed(s,-26.371,37.675,-.866,38.541,1.768,.723,2);
  SlopeGarden.bed(s,21.005,34.927,34.443,30.343,1.442,.861,0)
 }
 const paleLamp=0xffe1aa,iron=0xbbc7c7;
 function steps(s){
  const t=place(s,27.065,17.619,PI);
  const end=41.77,ground=height(...t.pt(0,end))-s.base;
  const high=-.68;
  // Four flights and three flat landings independently follow the grade.
  const blocks=[0,10.42,20.84,31.26,41.77],floor=i=>lerp(high,ground,i/4);
  for(let i=0;i<4;i++){
   const z=blocks[i],lo=floor(i+1),hi=floor(i);
   const w=4.561,len=blocks[i+1]-z,L=i<3?len-1.882:len,N=14,run=L/N;
   recordStairs(t,0,z+.5*run,w,hi,N,run,0,lo);
   for(let j=0;j<N;j++){
    const y=lerp(hi,lo,j/N),d=z+(j+.5)*run;
    const y0=Math.min(lo-1.1,height(...t.pt(0,d))-s.base-1.12);
    strip(t,0,(y0+y)*.5,d,w,y-y0,run+.017,0xb8b4a6);
    strip(t,0,y-.016,d+.5*run-.032,w,.037,.054,0x69675f)
   }
   if(i<3){
    const p=rectangle(0,z+(L+len)*.5,w,len-L+.046);
    addShape(p.map(q=>t.pt(...q)),s.base+lo-1.36,s.base+lo,()=>s.base+lo);
    strip(t,0,lo-.652,z+(L+len)*.5,w,1.304,len-L,0xc1b9a8)
   }
   for(let d of [-1,1]){
    const u=d*2.173;
    for(let y of [.501,.992]){
     brace(t,[u,hi+y+.081,z],[u,lo+y+.081,z+L],.047,alu);
     if(i<3)brace(t,[u,lo+y+.081,z+L],[u,lo+y+.081,z+len],.047,alu)
    }
    for(let j=0;j<=7;j++)t.post(u,lerp(hi,lo,j/7)+.528,z+j*L/7,.044,1.114,iron)
   }
  }
  // Columns are offset from the traveller's path.
  for(let i=0;i<=6;i++){
   const z=17.973-i*6.631,y=height(...s.pt(23.398,z))-s.base-.793;
   s.post(23.398,(y+5.864)*.5,z,.691,5.864-y,white);
   strip(s,24.111,5.177,z,9.311,.738,1.166,gray)
  }
  for(let d of [-1,1]){
   const x=d<0?-22.114:14.879;
   for(let z of [-21.693,-15.389]){
    let y=height(...s.pt(x,z))-s.base-.839;
    s.post(x,(y+5.544)*.5,z,.573,5.544-y,sideWall)
   }
  }
  for(let j=0;j<10;j++){
   const x=28.938,v=-20.212+j*5.166;
   let y=height(...s.pt(x,v))-s.base-.15;
   SlopeGarden.tuft(s,x+1.421,y,v,1.737,1.832,j%2)
  }
 }
 const sideWall=0xcccabc;
 function trees(put){
  for(const [x,z,h,f]of [[35.34,30.12,155,1],[37.291,8.964,87,1],[-31.844,34.776,81,1],[-24.131,35.675,42,1],[-10.257,34.194,49,1],[-32.632,-27.16,81,2]]){
   const a=-239.4+C*x-S*z,b=-66.2+S*x+C*z;
   put(a,b,h,f,height(a,b))
  }
 }
 function detail(s){
  s.base=24.245;
  labs(s);vertical(s);forecourt(s);steps(s)
 }
 return {detail,clear,trees}
})();
