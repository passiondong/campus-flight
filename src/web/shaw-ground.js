'use strict';
// Kent Ridge-facing waterline, granite slope and planting at the entrance.
const ShawGround=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {F,M,L,N,H,Y,R}=ShawHouse;
 const black=0x262829,slate=0x6c7072,pearl=0xdadad3,white=0xe5e4da,blue=0x243248,
  moss=0x708341,sepia=0x94623b,steel=0xa5a9a7,grass=0x71893b,beige=0xcbc4aa,chalk=0xeceae2;
 function apron(s,r){
  const rim=[[-22.142,-10.481],[-24.928,-9.911],[-24.398,-6.745],[-24.398,-3.122],[-25.299,1.32],[-21.597,2.552],[-21.389,-9.773]];
  walkPlate(s,rim,-.66,.012,0x6e6e68,0xbfb7a6,beige);
  // A very short grade change at the threshold used to lift the
  // first-person camera in one step. Match every point to the kerb.
  const u=-25.893,v=-24.347,p=-6.716,q=-3.171;
  const grade=(x,z)=>{
   let t=clamp((x-u)/(v-u),0,1);
   return lerp(ground(s,u,z)+.093,.019,t)
  };
  const at=(x,z,c=0)=>s.v(x,grade(x,z)+c,z);
  for(let i=0;i<7;i++){
   const a=lerp(p,q,i/7),b=lerp(p,q,(i+1)/7);
   s.tops.quad(at(u,a),at(u,b),at(v,b),at(v,a),i%2===0?0xa8a497:0xaaa698,1,1,s.i)
  }
  for(const z of [p,q]){
   s.tops.quad(at(u,z),at(v,z),at(v,z,-.482),at(u,z,-.482),0x878579,1,1,s.i)
  }
  addShape([[u,p],[u,q],[v,q],[v,p]].map(k=>s.pt(...k)),s.base-.566,s.base+.024,(X,Z)=>s.base+grade(...ShawHouse.point(X,Z)));
  for(let j=0;j<13;j++)r.box(-23.273,.017,-8.607+.769*j,2.096,.014,.016,0x9e9685);
  r.part('granite',-23.378,.009,-4.678,1.871,.041,3.511,0x888786);
  for(let j=0;j<6;j++)r.box(-23.394,.038,-5.807+j*.458,1.915,.018,.047,0xc3bbad);
  // The long porch covers cars as they turn between the two buildings.
  const d=[[-22.742,-8.672],[-32.597,-10.793],[-35.172,-6.611],[-31.79,-2.472],[-22.573,-.679]];
  walkPlate(s,d,M+.384,M+.642,white,pearl,0xb2ada3,false);
  for(let i=0;i<d.length;i++){
   const {w,t,q}=axis(...d[i],...d[(i+1)%d.length]);
   box(s,...q(w/2,M+.506),w+.074,.34,.191,white,t);
   box(s,...q(w/2,M+.393),w+.027,.04,.241,steel,t)
  }
  for(let [x,z]of [[-23.643,-8.164],[-23.731,-1.558],[-32.736,-4.922]]){
   const b=ground(s,x,z)-.183;
   s.post(x,(b+M+.419)/2,z,.174,M+.418-b,steel);
   r.hit(x,b,z,.301,M+.41-b,.311);
   r.round(x,b+.376,z,.196,.411,slate);
   for(let d of [-1,1])r.beam([x,3.126,z],[x,4.013,z+d*1.031],.059,steel,'rod')
  }
  for(let i=0;i<8;i++){
   const x=-23.349-1.338*i;
   box(s,x,M+.313,-4.665-i*.232,.077,.128,i<7?6.448:4.168,0xb2b2ac,.204);
   for(let j of [-1,1])r.lamp(x,M+.232,-4.646-i*.232+j*1.622,.24,.041,.121,0xfff3d8)
  }
  for(let [x,z]of [[-23.516,-9.095],[-23.451,-2.293],[-23.887,.761]]){
   const h=ground(s,x,z);
   if(h<-.535)continue;
   BizFoyer.plant(r,x,.012,z,1.742,0x715348)
  }
  r.box(-23.12,1.659,-.387,.481,2.531,1.916,0xcac6bb);
  r.print.sign('NUS',-23.38,1.769,-.361,1.216,.92,-PI*.5,'#ddd9cb','#243750','ALUMNI HOUSE');
  r.hit(-23.119,-.169,-.371,.544,2.849,1.987)
 }
 function streetName(s,r,n){
  // Low name wall set just behind the pavement. The crest is a small
  // illustrated book and shield, not a traced or downloaded image.
  const A=axis(-39.918,24.072,-37.626,30.208),{t,w,q,p}=A;
  const y=Math.max(ground(s,...p(.03)),ground(s,...p(w)))+.187;
  r.part('granite',...q(w/2,y-.273),w-.185,.773,.43,0x525350,-t);
  r.part('limestone',...q(w/2,y+.728),w,1.462,.39,0xe2dfd0,-t);
  r.box(...q(w/2,y+1.452),w+.03,.051,.437,0xedebdf,-t);
  r.box(...q(w/2,y+.024),w+.02,.047,.449,0x838374,-t);
  r.hit(...q(w/2,y-.58),w,2.084,.473,false,t);
  for(let i of [1.586,5.241])r.box(...q(i,y+.724,.194),.009,1.417,.004,0xd6cebb,-t);
  const label='11 Kent Ridge Drive (S) 119244';
  const [x,z]=p(0,.194);
  BizType.raised(s,x,y,z,t,[['SHAW FOUNDATION',3.557,.247,.998,2.71,.045],
   ['ALUMNI HOUSE',2.743,.257,.604,3.081,.044]],'Shaw Foundation · sign','brass');
  BizType.raised(s,x,y,z,t,[['NUS',1.116,.46,.797,1.013,.068]],'Shaw Foundation · NUS',true);
  r.graphic('sfah-mark',168,229,(g,W,H)=>{
   g.fillStyle='#e0dcce';g.fillRect(-2,-2,W+4,H+4);
   g.fillStyle='#223158';g.beginPath();g.moveTo(5,3);g.lineTo(163,3);
   g.bezierCurveTo(161,137,146,184,84,227);g.bezierCurveTo(18,187,4,136,5,3);g.fill();
   g.fillStyle='#efbc72';g.fillRect(16,83,136,5);
   g.strokeStyle='#fff3cd';g.lineWidth=5;
   for(let t of [-1,1]){
    g.beginPath();g.moveTo(84,66);g.lineTo(84+t*47,54);g.lineTo(84+t*47,23);
    g.lineTo(84,34);g.lineTo(84,66);g.stroke();
    for(let j of [13,25,38]){
     g.beginPath();g.moveTo(84+t*11,154);g.lineTo(84+t*j,127+(j-13)*.314);g.stroke()
    }
   }
   g.fillStyle='#f2ac52';g.beginPath();g.ellipse(84,110,15,16,0,0,tau);g.fill();g.fillRect(78,125,12,55)
  },...q(.673,y+.766,.222),.64,.92,-t);
  r.label('National University',...q(1.59,y+.626,.228),1.24,.205,-t,'#263353',null,'','Georgia');
  r.label('of Singapore',...q(1.423,y+.448,.228),.899,.21,-t,'#263353',null,'','Georgia');
  r.label(label,...q(4.46,y+.296,.23),3.427,.271,-t,'#685531',null,'','Georgia');
  for(let j=0;j<26;j++){
   let [x,z]=p(.153+j*.25,.46+.135*r.rand());
   n.shrub(x,ground(s,x,z)+.113,z,.39,.227,.406,j%2?0x92a941:0x9faf46,r.rand())
  }
 }
 function uplights(s,light){
  // Bake the footprint of the six floods into the faces of the stones.
  // Only the sun/night mix varies; no real-time shadow maps per bollard.
  const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:1,side:T.DoubleSide,
   depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  mat.customProgramCacheKey=()=> 'shaw-uplights';
  mat.onBeforeCompile=o=>{
   o.uniforms.sNight=Venues.night;o.uniforms.sGold=Venues.gold;
   o.fragmentShader='uniform float sNight;uniform float sGold;\n'+o.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\ndiffuseColor.a*=clamp(sNight+.286*sGold,0.,1.);')
  };
  light.build(mat,false,false).name='SFAH · six uplights'
 }
 function stones(s,r,n){
  const wash=new Batch();
  // Six granite boulders with individual copper discs are visible
  // from the road. The marks on these medallions are game graphics.
  const sites=[[-43.09,13.181,1.295,-.138],[-40.431,14.757,1.17,.124],[-38.186,18.896,1.502,-.128],[-37.426,21.172,1.213,.172],[-35.976,24.044,1.477,-.061],[-35.677,27.538,1.262,.146]];
  for(let [j,[x,z,t,a]] of sites.entries()){
   const b=ground(s,x,z),c=Math.cos(a),v=Math.sin(a);
   const p=(u,y,l)=>[x+t*(c*u-v*l),b+y*t,z+t*(v*u+c*l)];
   const h=[[-.61,-.201],[-1.131,.519],[-.568,.923],[-.436,1.112],[.392,1.283],[.784,.833],[1.371,.072],[1.033,-.272]];
   const edge=(d,k,f)=>h.map(([u,y])=>p(d+(.5-r.rand())*f,y*k,u*k+.12*r.rand()));
   const front=edge(-.467,1,.119),ring=edge(.073,1.061,.461),back=edge(.646,.814,.341);
   const tone=()=>[0xb9ad98,0xdaceb9,0xa49f91,0xc7c4b5,0xb4b5b0,0xc3c0b6][Math.floor(6*r.rand())];
   const tri=(...pts)=>{
    const k=pts.map(q=>s.v(...q));
    s.tops.tri(...k,tone(),undefined,s.i);
    wash.tri(...k,0xffffff);
    const idx=wash.c.length-9;
    for(let [j,[X,Y,Z]]of pts.entries()){
     let u=((X-x)*c+(Z-z)*v)/t,d=((Z-z)*c-(X-x)*v)/t;
     const h=Math.max(0,(Y-b)/t),l=clamp(.63-u,.0,1);
     const a=.011+.733*l*l/(1+2.692*h*h+2.725*d*d);
     wash.c[idx+3*j]=a;wash.c[idx+3*j+1]=a*.411;wash.c[idx+3*j+2]=a*.114
    }
   };
   for(let k=0;k<h.length;k++){
    const m=(k+1)%h.length;
    tri(p(-.539,.587,.145),front[k],front[m]);
    tri(front[k],ring[k],front[m]);tri(ring[k],ring[m],front[m]);
    tri(back[k],back[m],ring[k]);tri(ring[k],ring[m],back[m]);tri(p(.657,.446,.1),back[m],back[k])
   }
   for(let [u,radius,d,col]of [[-.507,.351,.104,0x6a543b],[-.575,.321,.037,0xa78653],[-.598,.304,.042,0x756045],[-.612,.278,.031,0x9d7849]]){
    r.part('disc',...p(u,.669,.048),radius*t,d*t,radius*t,col,-a,0,PI*.5)
   }
   r.graphic('shaw-copper'+j,124,112,(g,w,h)=>{
    g.fillStyle='#8e6a41';g.fillRect(-2,-2,w+4,h+4);
    g.strokeStyle='#ebbd7e';g.lineWidth=3;
    for(let k=0;k<j+2;k++){
     g.beginPath();g.ellipse(62,55,13,39,PI*k/(j+2),0,tau);g.stroke()
    }
   },...p(-.635,.672,.044),.354*t,.316*t,-PI*.5-a);
   r.hit(...p(0,-.161,0),1.068*t,1.34*t,1.914*t,false,a);
   for(let k=0;k<3;k++){
    const [u,,v]=p(.58,.0,(k-1)*1.044);
    n.shrub(u,ground(s,u,v)+.342,v,.798,.498,.914,0x779940,r.rand())
   }
   const [u,,l]=p(-1.02,0,.019),h0=ground(s,u,l);
   r.round(u,h0+.119,l,.038,.284,0x383834);
   r.part('rod',u,h0+.279,l,.071,.273,.071,0x363634,-a,0,-1.02);
   r.lamp(u+.12,h0+.348,l,.065,.098,.118,0xffd59a)
  }
  uplights(s,wash)
 }
 function landscape(s,r,n){
  const trees=[[-33.108,30.296,11.653,7.778,1],[-34.628,34.433,9.746,6.396,-1],
   [-49.31,2.315,7.332,4.489,1],[-42.37,-1.031,5.816,3.585,-1],
   [-47.733,-6.837,10.488,6.791,1],[16.647,46.078,10.678,7.21,-1],
   [1.366,29.715,5.624,3.942,1],[-19.447,53.452,12.744,7.789,1]];
  RainTree.stand(s,trees.map(([x,z,h,w,d])=>[x,z,h,w,d,ground(s,x,z),r.rand()*tau]));
  for(let [x,z,u,v]of [[-31.723,13.476,-32.161,29.586],[-29.271,27.983,-29.643,37.985],
   [-38.54,1.89,-38.293,7.319],[32.765,-18.392,34.126,16.798]]){
   const a=axis(x,z,u,v);
   for(let i=.4;i<a.w;i+=.643){
    const [p,q]=a.p(i),y=ground(s,p,q);
    n.shrub(p,y+.414,q,.685,.593,.588,r.rand()<.5?0x799936:0x527831,r.rand()*2.14)
   }
  }
  for(let [x,z]of [[-38.393,22.987],[-42.398,17.656],[-33.447,20.077],[-44.079,11.328]]){
   for(let i=0;i<7;i++){
    let u=x+1.275*Math.cos(i*2.399),v=z+.644*Math.sin(i*2.399);
    n.shrub(u,ground(s,u,v)+.229,v,.826,.396,.743,i%2?0x7b922f:0x729344,r.rand()*tau)
   }
  }
 }
 function roof(s,r){
  const array=(x,z,w,d,n,m,t=0)=>{
   const p=(u,y,v)=>[x+Math.cos(t)*u-Math.sin(t)*v,R+y,z+Math.sin(t)*u+Math.cos(t)*v];
   const b=(a,c,e)=>s.v(...p(a,c,e));
   box(s,...p(0,.256,0),w+.105,.137,d+.109,0xb6bbbd,t);
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const l=-w/2+w*i/n+.028,h=l+w/n-.062,u=-d/2+d*j/m+.027,v=u+d/m-.058;
    s.tops.quad(b(l,.573,u),b(l,.573,v),b(h,.351,v),b(h,.351,u),
     [0x243342,0x2c3b4d,0x2b323d][(i+j)%3],1,1,s.i)
   }
   r.hit(...p(0,.071,0),w,.443,d,true,t)
  };
  for(let i=0;i<6;i++)array(11.936+1.617*i,-2.532,1.535,42.117,1,33);
  for(let i=0;i<3;i++)array(-18.994+2.12*i,19.215,1.942,36.325,1,28);
  array(-10.865,4.883,2.942,16.617,2,13);
  array(-10.705,25.171,2.865,18.849,2,14);
  array(1.737,6.417,11.73,10.227,7,9);
  array(-5.844,32.703,12.119,1.994,9,1,-.347);
  for(let [x,z,w,d]of [[5.37,18.221,7.461,8.183],[-4.276,15.643,4.25,5.677],[-3.783,26.261,5.799,3.167]]){
   s.box(x,R+.967,z,w,1.928,d,0xaea99a);
   box(s,x,R+1.981,z,w+.313,.107,d+.288,0xd4d4cd);
   box(s,x,R+.951,z+d/2+.026,w-.778,1.385,.116,0x454e4c);
   for(let i=0;i<8;i++)box(s,x,R+.365+.16*i,z+d/2+.126,w-.772,.037,.163,0x939794);
   const k=x-w*.166;
   r.round(k,R+2.385,z,.784,.942,ice());
   r.round(k,R+2.863,z,.683,.043,slate)
  }
  function ice(){return 0xb8b8ae}
 }
 function build(s,r){
  const n=courtNursery(s);
  apron(s,r);stones(s,r,n);streetName(s,r,n);landscape(s,r,n);n.bind(217);roof(s,r)
 }
 return {build}
})();
