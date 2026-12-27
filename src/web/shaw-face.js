'use strict';
// The high stone blade, raised lettering and projecting balcony sit on
// the left edge of the facade facing Kent Ridge Drive. The folded blue
// planes turn the corner to the driveway below the pedestrian bridge.
const ShawFace=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {F,M,L,N,H,R,levels,rim}=ShawHouse;
 const steel=0x767f82,ash=0xaaa9a4,white=0xedece6,top=0xd5d9d5,linen=0xe2e0d9,
  anthracite=0x353b40,graphite=0x3f494c,chalk=0xf1f0ea,teal=0x4c737c,ice=0xc9d6d9;
 function panelGlass(s,r,g,l,h,y,b,pitch=1.261,d=.02){
  const a=axis(...l,...h),{w,t,q}=a,n=Math.max(1,Math.round(w/pitch));
  // The opaque return is just behind the glazing at the high service
  // levels. A dark horizontal sill separates the individual panes.
  const A=s.v(...q(0,y,d)),B=s.v(...q(w,y,d)),C=s.v(...q(w,b,d)),D=s.v(...q(0,b,d));
  const v=Math.round(2*y),u=Math.round(4*(l[0]+l[1])),v1=v+.973;
  const tint=0xe1f9ff;
  g.tri(A,B,C,tint,[u,v,u+n,v,u+n,v1],s.i);
  g.tri(A,C,D,tint,[u,v,u+n,v1,u,v1],s.i);
  for(let j=0;j<=n;j++)box(s,...q(j*w/n,(b+y)*.5,d),.069,b-y+.017,.151,steel,t);
  for(let j of [y+.029,b-.063,b-.578])box(s,...q(w/2,j,d+.041),w,.067,.173,ash,t);
  r.hit(...q(w/2,y,d),w+.019,b-y,.117,false,t)
 }
 function folded(s,r,l,e,y,b,seed=1,deep=.174){
  const {q,w,t}=axis(...l,...e);
  const n=Math.max(1,Math.round(w/3.57)),m=Math.max(1,Math.round((b-y)/3.144));
  const colors=[0x9dbac5,0x96b1c0,0xbdced0,0x8cabb7,0xa3c3cc,0xb7c9d1,0xd2dfe3,0x94b9bf,0xc5dbdd];
  const p=[];
  for(let j=0;j<=m;j++){
   let row=[];
   for(let i=0;i<=n;i++){
    const d=j===0||j===m||i===0||i===n?0:1;
    const u=(i+.76*d*(r.rand()-.5))*w/n,h=y+(b-y)*(j+.68*d*(r.rand()-.5))/m;
    row.push([u,h,deep+d*.194*r.rand()])
   }
   p.push(row)
  }
  const metal=(v,c)=>{
   const center=v[0].map((k,i)=>(k+v[1][i]+v[2][i])/3);
   const inset=p=>s.v(...q(...p.map((u,i)=>lerp(u,center[i],.0081))));
   s.tops.tri(...v.map(inset),colors[c%colors.length],undefined,s.i)
  };
  r.box(...q(w/2,(y+b)/2,deep-.091),w+.014,b-y+.019,.136,0x70848c,-t);
  r.hit(...q(w/2,y,deep),w+.012,b-y,.217,false,t);
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const a=p[j][i],c=p[j][i+1],d=p[j+1][i+1],e=p[j+1][i];
   const k=i*7+j*13+seed;
   if((i+j*3+seed)%3===1){metal([a,c,e],k);metal([c,d,e],k+2)}
   else{metal([a,c,d],k+1);metal([a,d,e],k+3)}
  }
 }
 function tower(s,r,g){
  const x=-22.887,u=-10.39,v=1.357,w=v-u,z=(u+v)/2;
  r.wall(x+.218,z,.424,w,M-.081,R-M+1.218,0x938c80);
  for(let j=0;j<23;j++)for(let i=0;i<8;i++){
   const high=.813,low=M-.033+j*high;
   const b=R+3.211-3.469*(i+.85)/8,h=Math.min(high,b-low);
   if(h<.019)continue;
   const tint=[0xcfcabe,0xd5d0c2,0xd1cbbf,0xccc7ba,0xd7d1c4,0xd1cec2][(j*3+i*5+i*j)%6];
   r.part('limestone',x-.076,low+h/2,u+w*(i+.5)/8,.168,h-.009,w/8-.012,tint)
  }
  const lift=(x,z,y)=>s.v(x,y,z);
  for(let a of [x-.173,x+.497]){
   s.tops.quad(lift(a,u,R-.066),lift(a,u,R+3.533),lift(a,v,R+.019),lift(a,v,R-.066),linen,1,1,s.i)
  }
  for(let z of [u,v]){
   const h=z===u?R+3.537:R+.014;
   box(s,x+.132,(M+h)/2,z,.803,h-M,.117,linen)
  }
  r.part('metal',x+.151,R+1.768,z,w*1.044,.142,.912,top,-PI/2,0,-.291);
  BizType.raised(s,x-.17,R-.557,u,PI/2,[
   ['SHAW FOUNDATION',6.014,.637,.018,2.843,.135],
   ['ALUMNI HOUSE',5.542,.644,-.839,3.143,.131]
  ],'Shaw Foundation Alumni House',true);
  const a=-7.132,t=-3.151;
  panelGlass(s,r,g,[x,a],[x,t],8.492,15.623,1.151,.287);
  for(let h of [11.427,13.937])box(s,x-.402,h,-5.142,.163,.116,3.973,0x7ba2a5);
  for(let j of [-1,1]){
   box(s,x-.772,9.008,-5.141+j*2.178,1.881,1.931,.244,white);
   box(s,x-.24,15.665,-5.141+j*2.132,.624,.181,.531,white)
  }
  box(s,x-.808,8.518,-5.149,1.981,.957,4.509,white);
  for(let j=0;j<=20;j++)r.box(x-1.543,9.467,-7.213+j*.204,.038,.963,.042,steel);
  box(s,x-1.529,9.919,-5.14,.128,.089,4.317,steel)
 }
 function west(s,r,g){
  // The tower and the cantilever enclose different glazing planes. Cut
  // horizontal windows out of the rain screen, not the glass behind it.
  const x=-22.394,u=1.14,v=39.712;
  const plate=(l,e,a,b,seed=3)=>folded(s,r,[x,l],[x,e],a,b,seed);
  const strip=(l,e,a,b,p=1.17)=>panelGlass(s,r,g,[x,l],[x,e],a,b,p,.026);
  plate(u,8.413,M,H,1);
  plate(8.396,11.983,M,N,3);
  plate(8.396,11.983,N,H,5);
  plate(11.967,15.421,M,5.075);
  strip(11.967,15.421,5.081,N+.039);
  plate(15.411,18.349,M,N+.083,6);
  plate(18.313,32.648,5.716,N+.085,7);
  plate(18.313,32.648,M,4.461);
  strip(18.314,32.654,4.453,5.726,1.635);
  plate(32.618,v,M,H,8);
  plate(8.35,32.669,13.054,H,4);
  // Shaded ribbon window between folded planes.
  strip(8.483,32.666,N+.034,13.049,1.724);
  for(let h of [N+.11,13.041])box(s,x-.172,h,20.548,.358,.133,24.309,white);
  for(let j=0;j<7;j++){
   const z=9.944+3.554*j;
   box(s,x-.111,12.057,z,.393,2.098,.669,j%2===0?ice:0xb6c6c7)
  }
  strip(u,v,H,R-.606,1.842);
  box(s,x-.836,R-.244,20.227,4.993,.771,40.565,0xe2e1dc);
  box(s,x-3.301,R-.179,20.296,.213,.665,40.84,0xeeeae5);
  box(s,x-3.073,R-.56,20.286,.208,.077,40.836,steel);
  for(let j=0;j<31;j++)box(s,x-.833,R-.648,.59+j*1.302,4.628,.081,.039,0x757977);
  // The main public door is underneath the tall stone blade.
  r.sideDoor(x-.195,F,-4.605,2.939,2.235,-1,'SHAW FOUNDATION ALUMNI HOUSE','NATIONAL UNIVERSITY OF SINGAPORE');
  EducationCentre.glazing(r,[[x,-10.451],[x,-7.047]],F,3.202,1.13,graphite,null,false);
  EducationCentre.glazing(r,[[x,-2.129],[x,15.026]],F,3.202,1.277,graphite,null,false);
  for(let z of [-7.143,-2.058,1.719,15.113]){
   r.wall(x-.071,z,.633,.544,F,3.466,0xd0cfc8);
   r.box(x-.111,F+.084,z,.643,.576,.568,ash)
  }
  r.box(x,F+3.246,2.445,.513,.098,25.821,0xb2af9e);
  for(let z of [-8.656,-1.119,10.746]){
   const v=z>0?8.112:1.018;
   r.box(x-.062,F+1.179,z,.082,.067,v,0xc2d9d6)
  }
  const glass=[[x,15.051],[-22.229,21.561],[-21.066,33.641],[-19.618,41.452]];
  for(let j=1;j<glass.length;j++)panelGlass(s,r,g,glass[j-1],glass[j],F-.378,M,1.109);
  // Projection above the ground-floor glazing at the pointed end.
  const lip=[[-22.771,1.333],[-22.523,v],[-19.668,41.584],[-18.141,40.779],[-20.864,1.459]];
  walkPlate(s,lip,M-.402,M-.035,concrete(),ice,0xb2b4b3,false);
  function concrete(){return 0xbdbcb3}
  for(let z of [1.513,15.124,27.823,38.368])s.post(-21.261,1.721,z,.367,3.732,linen)
 }
 function returns(s,r,g){
  function face(l,e,j,kind=0){
   const {q,p,w,t}=axis(...l,...e),h=levels[j],b=levels[j+1];
   if(kind===2){folded(s,r,l,e,h-.407,b-.348,j+1);return}
   if(kind===4){
    r.part('limestone',...q(w/2,(h+b)*.5-.337),w+.046,b-h+.026,.411,linen,-t);
    r.hit(...q(w/2,h),w,b-h,.396,false,t);
    for(let k=0;k<6;k++)r.box(...q(w/2,h+(b-h)*k/6-.243,.214),w,.014,.024,0x9a9b94,-t);
    return
   }
   const h0=h+(kind===3?.932:.254),h1=b-(kind===3?1.071:.818);
   panelGlass(s,r,g,l,e,h0,h1,1.538);
   for(let [u,v,c]of [[h-.368,h0,kind===3?0xccc9bd:0xd7d9d6],[h1,b-.357,ice]])
    box(s,...q(w/2,(u+v)/2),w+.026,v-u+.016,.357,c,t);
   box(s,...q(w/2,h1+.021,.154),w+.043,.082,.582,0x8a939a,t);
   for(let f=.518;f<w;f+=2.479)box(s,...q(f,(h0+h1)*.5,.153),.073,h1-h0,.418,0xa2a9a6,t);
   r.hit(...q(w/2,h-.36),w+.049,b-h,.373,false,t)
  }
  const bound=[...rim];
  bound[9]=[-22.721,-10.356];
  AlumniScreen.build(s,r,g,bound);
  for(let j=0;j<5;j++){
   for(let i=0;i<9;i++){
    if((j===2&&i===2)||(i===7&&j>=2)||(i===8&&j>=1))continue;
    const mode=i===5||i===7||i===8?4:i===0&&j>0?2:i===4?3:i===1||i===2?4:0;
    if(i===7&&(j===0||j===1)){
      if(j===0)face(bound[7],[-21.878,-18.842],j,4);
      face([-26.267,-16.202],bound[8],j,4);
      continue
     }
     face(bound[i],bound[i+1],j,mode)
   }
  }
  folded(s,r,[-22.391,39.696],rim[0],M-.288,H,6);
  r.wall(-22.911,-10.302,.656,.311,M,R-M,linen);
  // Sloped grade next to campus parking, including the lower plinth.
  for(let i=0;i<rim.length;i++){
   const {w,q,p,t}=axis(...rim[i],...rim[(i+1)%rim.length]);
   const n=Math.ceil(w/2.667);
   for(let j=0;j<n;j++){
    const d=w*(j+.5)/n,h=Math.min(-.474,ground(s,...p(d))-.481);
    box(s,...q(d,(h-.148)/2),w/n+.028,-.138-h,.306,0xbab7af,t)
   }
   box(s,...q(w/2,R+.245),w+.135,.613,.201,white,t);
   box(s,...q(w/2,R+.577),w+.183,.068,.338,ash,t)
  }
 }
 function build(s,r){
  const g=new Batch();
  tower(s,r,g);west(s,r,g);returns(s,r,g);
  BizGlass.finish(g,'Shaw Foundation · solar screen')
 }
 return {build,folded,panelGlass}
})();
