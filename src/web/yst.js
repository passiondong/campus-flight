'use strict';
// Faceted portal glazing. Surface grids and clear openings are independent
// so the public entrance can remain open while glass still blocks flight.
function glassPortal(s,buffer,a,b,base,top,rows=5,width=2.1,tint=0x84bbc6,frame=0x686e6a,strip=.1){
 const [x,z]=a,[u,v]=b,L=Math.hypot(x-u,z-v),rot=Math.atan2(v-z,u-x);
 const n=Math.max(1,Math.round(L/width));
 buffer.quad(s.v(x,base,z),s.v(u,base,v),s.v(u,top,v),s.v(x,top,z),tint);
 for(let j=0;j<=n;j++)s.box(lerp(x,u,j/n),(base+top)/2,lerp(z,v,j/n),strip,top-base,strip*1.34,frame,rot);
 const bars=Array.isArray(rows)?rows:Array.from({length:rows+1},(_,j)=>lerp(base,top,j/rows));
 for(let y of bars)s.box((x+u)/2,y,(z+v)/2,L+.04,strip*1.13,strip*1.53,frame,rot);
 let dx=-Math.sin(rot)*.077,dz=Math.cos(rot)*.077;
 recordPrism(s,[[x+dx,z+dz],[u+dx,v+dz],[u-dx,v-dz],[x-dx,z-dz]],base,top)
}
function glassPanelMesh(batch,name,opacity=.45){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,opacity});
 const glass=batch.build(mat,false,false);if(glass)glass.name=name
}
function conservatory(s){
 const p=outline(s),slab=0xe2dfd2,white=0xf4f1e4,frame=0x3d5360,roof=0x858e7d,bay=0x597079,leaf=0x59744b;
 // The roof plan in the Morrow gallery is north-up. A sweeping bar wraps
 // around the hillside behind the fan-shaped recital auditorium.
 const north=smoothEdge([p[11],p[12],p[13],p[14],p[15],p[16],p[0]],[0,6],4);
 const south=[p[1],[-51.4,-5.2],[-27.2,-10.4],[-.14,-13.62],[23.5,-11.52],[49.51,-3.14]];
 const band=[...north,...south];
 s.mass(band,-6,25.3,5,slab,roof,0);
 const lip=edgeOffset(band,.37);
 s.belt(band,lip,19.27,19.34,slab);s.belt(lip,lip,19.34,19.93,white);
 for(let k=0;k<5;k++){
  const shelf=edgeOffset(band,.29);
  s.belt(shelf,shelf,.11+3.86*k,.42+3.86*k,slab)
 }
 for(let k=0;k<4;k++){
  const a=-.487+.164*k,x=-58+22*k,z=-13-5.83*k+1.1*k*k;
  s.box(x,19.5,z,6.6,.43,17.4,bay,a);
  for(let j=-3;j<=3;j++)s.box(x-2.37*j*Math.sin(a),19.75,z+2.37*j*Math.cos(a),6.76,.1,.12,white,a)
 }
 s.mass([p[2],p[3],p[4],p[5],p[6],p[7],[-36,-12]],-4,19.7,4,slab,roof,0);
 const apron=[[-21.5,-13.4],[49.6,-4.74],[37.15,33.7],[32,44.23],[-1.7,44.23],[-8.27,31.15]];
 walkPlate(s,apron,-4.9,1.13,slab,0xcac4b9,slab);
 const body=[[-20.89,-13.45],[49.4,-6.68],[36.77,34.46],[11.6,34.59],[9,16.73],[-1.79,16.73],[-2.45,32.03],[-7.43,32.05]];
 s.mass(body,1.13,20.82,0,white,0xc4c5b6);
 const top=[[-21.46,-13.76],[50.18,-6.98],[34.41,56.31],[.19,57.11]];
 walkPlate(s,top,21.85,22.81,slab,roof,0x777b74,false);
 const slit=[[4.7,-13.09],[12.6,-12.19],[10.24,41.71],[7.42,41.92]];
 s.mass(slit,22.805,.31,0,slab,0x617b87);
 for(let j=0;j<20;j++){
  const u=j/19;
  s.box(8.73,23.17,lerp(-12.35,41.57,u),lerp(8.07,2.92,u),.14,.13,slab)
 }
 for(let j=0;j<=12;j++){
  const p=j/12,x=lerp(1.03,33.38,p),z=lerp(56.19,55.36,p),y=1.1;
  s.box(x,21.53,(z+33.1)/2,.79,.79,z-33.1,slab);
  const start=[x+1.66,1.16,38.71],end=[x,21.35,z];
  brace(s,start,end,.325,white,10);
  for(let k=1;k<7;k++)brace(s,start.map((a,i)=>lerp(a,end[i],k/7-.002)),start.map((a,i)=>lerp(a,end[i],k/7+.002)),.345,0x959187,10);
  for(let k=0;k<6;k++){
   const x1=lerp(start[0],x,(k+.5)/6),z1=lerp(start[2],z,(k+.5)/6);
   recordPrism(s,rectangle(x1,z1,.77,3.52),lerp(y,21.35,k/6),lerp(y,21.35,(k+1)/6))
  }
 }
 for(let j=0;j<6;j++){
  let x=3.4+5.27*j;
  s.box(x,13.11,39.12,1.46,10.4,.16,0x813957);
  s.sign('YST',x,8.86,39.24,1.22,.53)
 }
 const panes=new Batch();
 const front=[[-2.54,32.06],[-.66,46.09],[35.71,45.48],[37.12,32.55]];
 for(let i=0;i<3;i++)glassPortal(s,panes,front[i],front[i+1],1.09,21.86,7,2.38,0x6a96aa,frame,.087);
 glassPanelMesh(panes,'YST • glass foyer',.51);
 for(let side of [-1,1]){
  const h=side<0?15.94:13.36,a=side<0?-.27:.256;
  let x=side<0?-14.92:43.24,z=side<0?8.83:13;
  for(let k=0;k<6;k++)s.box(x+side*k*.08,h+.61*k,z,.34,.073,38,0xabaaa1,a)
 }
 for(let x of [1,11.48])s.post(x,11.42,27.63,.37,20.4,slab);
 lobby(s,17.02,45.84,1.14,7.45,3,frame,0x405766,3.37);
 s.box(30.76,1.95,46.75,8.75,1.81,.72,0x85837f);
 s.sign('YSTCM',29.1,1.98,47.15,4.26,.91);
 s.sign('YONG SIEW TOH',33.49,2.25,47.14,2.66,.37);
 s.sign('CONSERVATORY OF MUSIC',33.49,1.73,47.14,3.15,.29);
 deckSlab(s,17,48.09,37.62,8.34,1.13,2.85,0xceccc5);
 s.stairs(19,52.31,29.17,1.13,6,.53,.88);
 deckSlab(s,4.77,62.61,14,11.38,.92,1.9,0xbcb9b0);
 planter(s,4.77,.92,62.62,11.76,9.11,.42,slab,leaf,66);
 for(let j of [1.5,8.16])planted.push([...s.pt(j,62.6),47,1,s.base+1.48])
}
