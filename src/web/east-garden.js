'use strict';
// East approach. The four beds, circular centre, crossings and covered parking
// are laid out from the mapped roads and the pool architect's published aerial.
// Plants, paint, signs, parking frames and paving are original geometry.
const EastGarden={
 c:[731,1.65],
 build(f){
  const saved=seed;seed=673371;
  this.f=f;this.plants(f);this.markings();this.shelters(f);this.signs(f);
  seed=saved;this.f=null
 },
 surface(c,n){
  const g=c.geometry.boundingSphere;if(!g)c.geometry.computeBoundingSphere();
  sectors.push({o:c,limit:n,radius:c.geometry.boundingSphere.radius,center:c.geometry.boundingSphere.center});
  return c
 },
 hedgeMap(){
  // Monochrome leaf relief: vertex colours supply species and leaf age.
  const c=canvas(384);
  c.fillStyle='#555';c.fillRect(0,0,384,384);
  for(let n=0;n<2630;n++){
   const x=rand()*384,y=rand()*384,r=3.4+rand()*5.71;
   const theta=rand()*PI;
   const shade=Math.round(61+rand()*184);
   c.fillStyle='rgb('+shade+','+shade+','+shade+')';
   for(let u of [-384,0,384])for(let v of [-384,0,384]){
    if(x+u<-12||x+u>396||y+v<-12||y+v>396)continue;
    c.save();c.translate(x+u,y+v);c.rotate(theta);c.beginPath();
    c.moveTo(-r,0);c.quadraticCurveTo(0,-.97*r,r,.17*r);c.quadraticCurveTo(0,1.2*r,-r,0);c.fill();
    if(n>803){
     c.strokeStyle='#15151552';c.lineWidth=1.37;c.beginPath();c.moveTo(-r,.7);c.lineTo(r*.871,.5);c.stroke();
     c.strokeStyle='#ffffff52';c.lineWidth=.6;c.beginPath();c.moveTo(-r,-.22);c.lineTo(r*.71,-.23);c.stroke()
    }
    c.restore()
   }
  }
  return texture(c,true)
 },
 plants(f){
  const [x,z]=this.c,at=(r,a)=>[x+r*Math.cos(a),z+r*Math.sin(a)];
  const shrubs=new Batch(),gravel=new Batch(),flowers=new Batch(),round=[];
  const value=(color,v)=>new T.Color(color).multiplyScalar(v);
  const bed=(r0,r1,y0,y1,c,arc=[0,tau],steps=108,target=gravel)=>{
   const row=(r,y,a)=>{
    const [u,v]=at(r,a);
    return [u,height(u,v)+y,v]
   };
   const da=(arc[1]-arc[0])/steps;
   for(let j=0;j<steps;j++){
    const a=arc[0]+j*da,b=a+da,m=c.isColor?c:value(c,.884+rand()*.195);
    const A=row(r0,y0,a),B=row(r0,y0,b),C=row(r1,y1,b),E=row(r1,y1,a);
    const k=(r0+r1)*da*.5*.873,v=Math.hypot(r0-r1,y0-y1)*.873;
    const dx=(j*.857)%1;
    target.tri(A,B,C,m,[dx,0,dx+k,0,dx+k,v]);
    target.tri(A,C,E,m,[dx,0,dx+k,v,dx,v])
   }
  };
  const edge=(r,h=.26,w=.291,arc,steps)=>{
   bed(r,r,.009,h-.044,0x9a9185,arc,steps);
   bed(r,r+.044,h-.044,h,0xe7dfc6,arc,steps);
   bed(r+.044,r+w,h,h,0xeee6d3,arc,steps);
   bed(r+w,r+w+.022,h,h-.031,0xc5bb9f,arc,steps);
   bed(r+w+.022,r+w+.022,h-.031,.008,0x928879,arc,steps)
  };
  const bush=(x,z,w,h,d,col,dy=0)=>{
   round.push([x,height(x,z)+h*.23+dy,z,w,h,d,col,rand()*tau])
  };
  const hedge=(start,end,a,b,h,col,n=36)=>{
   bed(start,start+.06,.187,h*.82,value(col,.78),[a,b],n,shrubs);
   bed(start+.06,start+.195,h*.82,h,col,[a,b],n,shrubs);
   bed(start+.195,end-.195,h,h*1.02,value(col,1.18),[a,b],n,shrubs);
   bed(end-.195,end-.06,h*1.02,h*.87,col,[a,b],n,shrubs);
   bed(end-.06,end,h*.87,.167,value(col,.721),[a,b],n,shrubs)
  };
  edge(16.01,.219,.342);edge(5.11,.324,.416);
  bed(.1,5.08,.28,.27,0x514336);
  hedge(.36,5.08,0,tau,.594,0x81a45b,74);
  bush(x,z,3.659,2.48,3.465,0x638350,.696);
  for(let j=0;j<68;j++){
   const a=tau*j/68,[u,v]=at(4.498+rand()*.078,a);
   bush(u,v,.4,.475,.42,j%4?0x709136:0x8eaa3d,.18)
  }
  // Paths leave the centre diagonally, between the road axes.
  for(let n=0;n<4;n++){
   const a0=PI*.5*n+PI*.25-.073,lo=a0+.115,hi=a0+PI*.5-.115;
   edge(8.37,.263,.274,[lo,hi],31);edge(15.35,.267,.313,[lo,hi],44);
   bed(8.61,15.42,.201,.204,0x574630,[lo,hi],42);
   hedge(8.61,9.52,lo,hi,.711,0x6b8741,29);
   hedge(13.87,15.37,lo,hi,.804,0x67823a,35);
   hedge(9.51,13.85,lo,hi,.513,0x809c44,32);
   for(let a of [lo,hi]){
    const p=at(8.53,a),q=at(15.56,a);
    f.bar(p,q,height((p[0]+q[0])*.5,(p[1]+q[1])*.5)+.125,.25,.242,0xc9bda5)
   }
   for(let j=0;j<15;j++){
    const a=lerp(lo+.046,hi-.046,j/14);
    const [u,v]=at(12.78+.22*Math.sin(j*.6),a);
    const h=.784+.115*Math.cos(j*.933);
    bush(u,v,1.032,h,1.04,j%3?0x869239:0x809d43,.341)
   }
   for(let j=0;j<3;j++){
    const a=lerp(lo+.197,hi-.197,j/2),[u,v]=at(10.9,a);
    bush(u,v,1.5,1.31,1.47,0x456e48,.503)
   }
   // Flower heads break up the upper silhouette of each low trimmed border.
   for(let j=0;j<211;j++){
    const a=lerp(lo+.031,hi-.031,rand()),r=13.98+rand()*1.12;
    const [u,v]=at(r,a);
    const c=pick([0xf9b271,0xffdfb5,0xdf8353,0xe96b45,0xf3ae34]),y=height(u,v)+.811+rand()*.104;
    const size=.037+rand()*.054;
    flowers.tri([u-size,y-.012,v-.038],[u+.026,y+.041,v+size],[u+size,y-.023,v-.033],c);
    flowers.tri([u-size*.65,y+.055,v-.021],[u-.008,y-.035,v+size],[u+size*.81,y+.062,v+.01],c)
   }
  }
  // A few clipped shrubs along the two pedestrian approaches.
  for(let sign of [-1,1]){
   for(let j=0;j<16;j++){
    const u=764+j*5.774,v=-.96-(u-764)*.053+sign*(11.926+rand()*.72);
    const w=.637+rand()*.312,h=.445+rand()*.268,col=pick([0x42764a,0x73883b,0x4e7332]);
    if(Math.abs(u-819.21)>3.928)bush(u,v,w,h,.706,col)
   }
  }
  SEULoop.gardens(f,gravel,shrubs,round);
  const groundMat=seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'roof');
  const blocks=gravel.build(groundMat);blocks.name='Roundabout / stone';this.surface(blocks,656);
  const tile=this.hedgeMap();
  const privet=seasonal(new T.MeshLambertMaterial({map:tile,vertexColors:true,side:T.DoubleSide}),'roof');
  const ledge=shrubs.build(privet);ledge.name='Four raised beds';this.surface(ledge,580);
  const blossom=flowers.build(groundMat,false,false);blossom.name='Marigolds';this.surface(blossom,101);
  const ball=new T.SphereGeometry(1,15,10),uv=ball.attributes.uv,pos=ball.attributes.position;
  const shades=[];
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   const r=.997+.019*Math.sin(x*9.3+z*13-y*5)*Math.cos(z*16+x*13);
   pos.setXYZ(i,x*r,y*r,z*r);uv.setXY(i,uv.getX(i)*4,uv.getY(i)*2);
   const m=(1+Math.max(-.73,y)*.61)*1.42;
   shades.push(m,m,m)
  }
  ball.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  const mid=new T.SphereGeometry(1,8,5),mp=mid.attributes.position,mc=[];
  for(let i=0;i<mp.count;i++){
   const c=1.48+mp.getY(i)*.812;mc.push(c,c,c)
  }
  mid.setAttribute('color',new T.Float32BufferAttribute(mc,3));
  tileRows(round,mid,privet,{span:112,max:391,threshold:191,lowDetail:true,
   detail:{geo:ball,mat:privet,distance:33},type:'privet'})
 }
};

// Keep turnout stripes on the measured carriageway. A thin projected paint
// layer leaves the asphalt undulations and cracks visible.
EastGarden.markings=function(){
 const paint=new Batch(),rim=new Batch(),drain=new Batch();
 const stripes=canvas(256);
 stripes.fillStyle='#fdfcec';stripes.fillRect(0,0,256,256);
 for(let i=0;i<4928;i++){
  const c=rand()*.42;
  stripes.fillStyle='rgba(71,74,66,'+c+')';
  stripes.fillRect(rand()*256,rand()*256,rand()*2.11+.12,rand()*4+.31)
 }
 for(let i=0;i<17;i++){
  stripes.strokeStyle='rgba(66,73,77,'+rand()*.186+')';stripes.lineWidth=.31+rand()*1.24;
  const x=rand()*256;
  stripes.beginPath();stripes.moveTo(x,-1);
  for(let j=1;j<12;j++)stripes.lineTo(x+rand()*5,j*24);stripes.stroke()
 }
 const white=0xf2eee7,ochre=0xffca45;
 const lane=(x,z,a,w=7)=>{
  const c=Math.cos(a),s=Math.sin(a);
  const v=(r,d,up=.074)=>{
   const u=x+c*r+s*d,t=z+s*r-c*d;
   return [u,height(u,t)+up,t]
  };
  const rect=(r,d,w,l,col=white,up=.074,g=paint)=>{
   g.quad(v(r-w*.5,d-l*.5,up),v(r+w*.5,d-l*.5,up),v(r+w*.5,d+l*.5,up),v(r-w*.5,d+l*.5,up),col,w*.967,l*.844)
  };
  const crossing=()=>{
   const n=Math.floor(w/.763);
   for(let i=0;i<n;i++){
    const u=(i+.5-n*.5)*.756;
    for(let j=0;j<4;j++)rect(u,(j-1.5)*.935,.415,.936)
   }
   for(let i of [-1,1]){
    rect(i*w*.248,-i*2.854,w*.461,.26);
    for(let j=0;j<6;j++)rect(i*w*.453,-i*(2.33+j*.744),.055,.387);
    rect(0,-i*4.642,.104,4.87,ochre)
   }
  };
  const arrow=(r,d,dir)=>{
   rect(r,d,.172,2.62);
   const point=(u,q)=>v(r+u,d+q*dir);
   paint.tri(point(-.485,1.04),point(.485,1.04),point(0,2.322),white)
  };
  const grate=(r,d)=>{
   const up=.076;
   rect(r,d,.416,.69,0x272b2c,up,rim);
   for(let j=0;j<8;j++)rect(r,d+(j-3.5)*.08,.36,.035,0x696762,up+.004,drain);
   for(let v of [-1,1])rect(r+v*.199,d,.025,.692,0x9e9c8d,up+.003,drain)
  };
  return {crossing,arrow,grate,rect,v}
 };
 // Wider eastern approach. Dashed dividers either side of the
 // double centre line and low curb drains at the outside edges.
 let first=lane(761.33,-.747,-1.62377,16.226);
 first.crossing();first.arrow(1.65,-12.5,1);first.arrow(-1.65,-10.34,-1);
 const next=lane(799.6,-2.786,-1.62377,16.226);
 next.crossing();
 const approach=lane(752.9,-.3,-1.623519,16.226);
 for(const q of [-1,1]){
  for(let k=0;k<37;k++){
   const d=2+k*2.941;
   if(Math.abs(d-8.443)<2.7||Math.abs(d-46.767)<2.7)continue;
   approach.rect(q*.154,-d,.123,2.949,ochre);
   approach.rect(q*7.217,-d,.137,2.951);
   if(k%2)approach.rect(q*3.592,-d,.139,2.844)
  }
  approach.arrow(q*5.441,-20.1,q);
  for(let r of [1.79,5.398])approach.arrow(q*r,-91.623,q);
  for(let d=-47;d<=34;d+=22)next.grate(q*7.967,d+q*2.2)
 }
 for(let d of [-36.3,-35.8,-35.3]){
  for(let j=0;j<6;j++)next.rect(.481+j*.516,d,.434,.157,ochre)
 }
 let north=lane(729.116,-30.45,-.018);
 north.crossing();north.arrow(1.7,10.92,1);north.arrow(-1.7,10.92,-1);
 north.grate(3.2,6.2);north.grate(-3.2,8.2);
 lane(730.711,32.09,-.0197).crossing();
 lane(728.487,-65.76,-.018).crossing();
 lane(728.064,-87.6,-.018).crossing();
 lane(705.8,-93.717,-1.62812).crossing();
 lane(705.32,-102.271,-1.62758).crossing();
 const paintMat=seasonal(new T.MeshStandardMaterial({vertexColors:true,map:texture(stripes,true),side:T.DoubleSide,
  roughness:.648,metalness:.06,polygonOffset:true,polygonOffsetUnits:-5,polygonOffsetFactor:-1.81,envMapIntensity:.381}),'paving');
 const marked=paint.build(paintMat,false,false);marked.name='South Engineering Road / crossings';this.surface(marked,586);
 const drainMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.672,metalness:.43,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});
 const base=rim.build(drainMat,false,false);this.surface(base,154);
 const tops=drain.build(drainMat,false,false);this.surface(tops,125)
};
EastGarden.shelters=function(f){
 const panels=new Batch();
 const c=canvas(256,128);c.fillStyle='#d7d1be';c.fillRect(0,0,256,128);
 for(let i=0;i<12;i++)for(let j=0;j<6;j++){
  const x=i*21.333,y=j*21.333;
  c.fillStyle=pick(['#2c4166','#32456b','#2b4065','#2b416c']);
  c.beginPath();c.roundRect(x+.16,y+.13,20.89,20.88,2.14);c.fill()
 }
 c.fillStyle='#bccad892';for(let j=0;j<48;j++)c.fillRect(j*5.333+.24,0,.22,128);
 c.strokeStyle='#bac6cf';c.lineWidth=2;c.strokeRect(0,0,256,128);
 for(let k of [-1,1]){
  const x0=k<0?686.1:694.5,z0=k<0?-65.1:70.08;
  const a=k<0?.03:.058,c=Math.cos(a),s=Math.sin(a);
  const xy=(u,v)=>[x0+c*u+s*v,z0+c*v-s*u];
  const base=height(x0,z0)+3.49;
  const at=(u,v)=>{const [x,z]=xy(u,v);return [x,base-.103*v,z]};
  for(let i=0;i<6;i++){
   const u=(i-2.5)*5.09;
   const [x,z]=xy(u,0);
   f.post(x,(height(x,z)+base-.31)/2,z,.112,base-height(x,z)-.26,0x657074);
   f.post(x,height(x,z)+.284,z,.238,.63,0xbdbcb2);
   for(let j=-3;j<=3;j++){
    const [x,z]=xy(u,j*.674);
    f.box(x,base-.154-j*.069,z,.105,.19,.727,0xadb3b1,a)
   }
  }
  for(let r of [-2.328,-1.15,0,1.15,2.328]){
   const [x,z]=xy(0,r);f.box(x,base-.068-r*.103,z,26.54,.144,.087,0xa3abaf,a)
  }
  for(let j=0;j<14;j++)for(let r=0;r<4;r++){
   let u=(j-7)*1.87,v=(r-2)*1.171;
   panels.quad(at(u,v),at(u,v+1.162),at(u+1.862,v+1.162),at(u+1.862,v),0xffffff)
  }
 }
 const g=panels.build(seasonal(new T.MeshStandardMaterial({map:texture(c),side:T.DoubleSide,metalness:.497,roughness:.31,envMapIntensity:.775}),'roof'));
 g.name='Solar canopies';this.surface(g,1223)
};

EastGarden.signs=function(f){
 // Blue campus wayfinding, small crossing reminders, and a separate plaza panel.
 const panels=new Map();
 const plate=(x,z,w,h,y,a,paint)=>{
  const base=height(x,z),s=Math.sin(a),c=Math.cos(a);
  const layer=new Batch(),H=Math.round(512*h/w);
  const copies=panels.get(paint)||new Map();panels.set(paint,copies);
  if(!copies.has(H)){
   const m=canvas(512,H);paint(m,H);copies.set(H,texture(m))
  }
  const point=(u,v)=>[x+c*u+s*.052,base+y+v,z-s*u+c*.052];
  layer.quad(point(-w*.5,-h*.5),point(w*.5,-h*.5),point(w*.5,h*.5),point(-w*.5,h*.5),0xffffff);
  const map=copies.get(H);
  const o=layer.build(new T.MeshStandardMaterial({map,roughness:.441,metalness:.071,emissiveMap:map,emissive:0x525456,envMapIntensity:.391}),false,false);
  o.name='East gate / campus direction';this.surface(o,473);
  f.box(x,base+y,z,w+.052,h+.056,.071,0x697375,a);
  for(let t of (w>1.45?[-.36,.36]:[0])){
   const u=x+t*w*c-s*.095,v=z-t*w*s-c*.095;
   f.post(u,base+y*.5-.028,v,.058,y,0x849393);
   f.post(u,base+.144,v,.116,.351,0x515e65)
  }
 };
 const walk=(c,h)=>{
  c.fillStyle='#124f87';c.fillRect(0,0,512,h);
  c.lineWidth=13;c.strokeStyle='#fbfcf4';c.strokeRect(11,11,490,490);
  c.fillStyle='#fcfbf1';c.beginPath();c.moveTo(256,40);c.lineTo(470,440);c.lineTo(42,440);c.fill();
  c.fillStyle=c.strokeStyle='#26313d';c.lineWidth=25;
  c.beginPath();c.arc(274,185,19,0,tau);c.fill();
  c.beginPath();c.moveTo(265,212);c.lineTo(232,285);c.lineTo(273,322);c.lineTo(268,373);
  c.moveTo(231,279);c.lineTo(217,328);c.lineTo(158,350);
  c.moveTo(253,229);c.lineTo(207,236);c.lineTo(185,278);
  c.moveTo(258,238);c.lineTo(274,274);c.lineTo(313,293);c.stroke();
  for(let j=0;j<7;j++)c.fillRect(115+j*42,386,23,27)
 };
 for(let [x,z,a] of [[804.34,-13.248,1.692],[766.29,-11.26,1.745],[734.62,-37.02,.024],[723.32,-58.41,3.2],[725.7,36.64,3.27]])plate(x,z,.803,.803,2.65,a,walk);
 const guide=(c,H)=>{
  c.fillStyle='#084f5a';c.fillRect(0,0,512,H);c.fillStyle='#10373c';c.fillRect(0,0,512,71);
  c.fillStyle='#eddfa5';c.font='600 33px Microsoft YaHei UI';c.fillText('九龙湖校区    /    东门',36,48);
  c.strokeStyle='#dadbc866';c.lineWidth=2;
  for(let [j,dir,a,b] of [[0,'↑','体育馆','GYMNASIUM'],[1,'→','游泳馆','NATATORIUM'],[2,'→','李文正图书馆','LIBRARY']]){
   const y=80+110*j;c.fillStyle='#e9f3f1';
   c.font='bold 65px Arial';c.fillText(dir,30,y+76);c.font='bold 44px Microsoft YaHei UI';c.fillText(a,121,y+48);
   c.fillStyle='#bbe2cf';c.font='25px Arial';c.fillText(b,124,y+83);
   if(j<2){c.beginPath();c.moveTo(28,y+100);c.lineTo(482,y+100);c.stroke()}
  }
  c.strokeStyle='#e6e8d0';c.lineWidth=7;c.strokeRect(3,3,506,H-6)
 };
 plate(782.75,-8.89,2.66,2.186,2.235,1.82,guide);
 const stadium=(c,h)=>{
  c.fillStyle='#982d25';c.fillRect(0,0,512,h);c.fillStyle='#ffdf93';c.textAlign='center';
  c.font='bold 51px Microsoft YaHei UI';c.fillText('止 于 至 善',256,h*.556);
  c.font='22px Arial';c.fillText('SOUTHEAST UNIVERSITY',256,h*.819)
 };
 plate(698,-11.1,6.23,2.16,2.116,1.608,stadium)
};
