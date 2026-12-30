'use strict';
// Parked outdoor exhibits at the art gallery. Use one shared painted-metal
// surface for all the airframes and a terrain-following contact layer.
Object.assign(NWPU,{
 apron(){
  const skin=new Batch(),dust=new Batch(),bands=[];
  const contact=(t,x,z,w,d,ink)=>{
   const point=(a,b)=>{
    const [u,v]=t.pt(x+w*a,z+d*b);
    return [u,height(u,v)+.069,v]
   };
   const steps=Math.max(1,Math.ceil(d/2.1)),across=Math.max(1,Math.ceil(w/3.5));
   for(let j=0;j<steps;j++)for(let i=0;i<across;i++){
    const a=i/across,b=(i+1)/across,k=j/steps,m=(j+1)/steps;
    const A=point(a-.5,k-.5),B=point(a-.5,m-.5),C=point(b-.5,m-.5),E=point(b-.5,k-.5);
    dust.tri(A,B,C,ink,[a,k,a,m,b,m]);dust.tri(A,C,E,ink,[a,k,b,m,b,k])
   }
  };
  function stand(t,l,w,kind){
   const cargo=kind==='cargo',b=kind==='swept';
   contact(t,0,0,w*.423,l*.919,0x546165);
   contact(t,0,.018*l,w*.86,l*.289,0x747b76);
   for(const side of [-1,1]){
    contact(t,side*l*(cargo?.077:.048),l*-.069,l*.164,l*.249,0x333c43);
    contact(t,side*l*(cargo?.017:.014),l*(cargo?.286:b?.311:.253),l*.076,l*.09,0x32393f);
    if(cargo)for(const r of [.161,.327])contact(t,w*r*side,0,6.63,10.26,0x5c6365)
   }
   t.tops=skin;t.galleryBands=bands
  }
  function finish(){
   const m=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,
    roughness:.506,metalness:.295,envMapIntensity:.916,emissive:0x06080a});
   m.name='Gallery · enamel and steel';
   const model=skin.build(m,false,true);
   model.userData.ids=skin.ids;targets.push(model);model.name='三航艺术馆 · 室外展陈';
   const g=model.geometry,{position:p,normal:n}=g.attributes;
   // Weld just the curved fuselage normals. Keep edges, markings and
   // the glazed canopy hard, including the seam under the tailplane.
   for(const [start,end]of bands){
    const groups=new Map();
    for(let i=start;i<end;i++){
     const key=p.getX(i)+'/'+p.getY(i)+'/'+p.getZ(i);
     let v=groups.get(key);
     if(!v){v=[new V(),[]];groups.set(key,v)}
     v[0].x+=n.getX(i);v[0].y+=n.getY(i);v[0].z+=n.getZ(i);v[1].push(i)
    }
    for(const [v,ids]of groups.values()){
     v.normalize();for(const i of ids)n.setXYZ(i,v.x,v.y,v.z)
    }
   }
   const c=canvas(96),fade=c.createRadialGradient(48,48,0,48,48,48);
   for(const [k,color]of [[0,'#050906ed'],[.261,'#070b0bb0'],[.669,'#090b0e54'],[1,'#10121000']])fade.addColorStop(k,color);
   c.fillStyle=fade;c.fillRect(0,0,96,96);
   const sh=new T.MeshBasicMaterial({transparent:true,map:texture(c),depthWrite:false,opacity:.67,side:T.DoubleSide,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
   sh.forceSinglePass=true;
   const o=dust.build(sh,false,false);o.name='Exhibition lawn · shade';o.receiveShadow=false;
   partition(o,140,264)
  }
  return {stand,finish}
 },
 // The narrow strips are paint and joints along a curved sheet. Define
 // each on the same sectional arcs as the body, in metres.
 skinPanels(t,l,mid,d){
  const panel=(a,z,r=0)=>t.v((d+r)*Math.cos(a),mid+(d+r)*Math.sin(a),l*z);
  for(let i=-3;i<=5;i++){
   const z=i*.048+.011;
   for(let j=0;j<32;j++){
    const a=j*PI/16,b=a+PI/16;
    t.tops.quad(panel(a,z,.009),panel(a,z+.00089,.009),panel(b,z+.00089,.009),panel(b,z,.009),0x58626b,1,1,t.i)
   }
  }
  for(const s of [-1,1]){
   // Painted panels and small light catching strips break up a single
   // slab of grey on each side. Fine features are culled at distance.
   for(const z of [-.108,-.023,.125,.199]){
    const x=s*(d+.025);
    this.trim(t,x,mid+.317,z*l,.043,.29,.33,0x424e58);
    this.trim(t,x+s*.019,mid+.323,z*l,.044,.216,.253,0x1e343e);
    this.trim(t,x+s*.028,mid+.418,z*l,.041,.042,.26,0xb6c6c9)
   }
   for(const q of [.111,.197]){
    const a=s>0?q:PI-q,b=a+s*.015;
    t.tops.quad(panel(a,-.156,.013),panel(a,.254,.013),panel(b,.254,.013),panel(b,-.156,.013),0x939fa4,1,1,t.i)
   }
   for(const k of [.161,.327]){
    const x=s*45.2*k,Y=mid-.011*l;
    for(const a of [-.093,.083]){
     const ring=(n,m,z)=>t.v(x+Math.cos(n*PI/12)*l*m,Y+Math.sin(n*PI/12)*l*m,z*l);
     for(let j=0;j<24;j++){
      const z=a+Math.sign(a)*.0008;
      t.tops.quad(ring(j,.028,z),ring(j+1,.028,z),ring(j+1,.0328,z),ring(j,.0328,z),j%3===0?0x737f85:0xa5b0b7,1,1,t.i);
      t.tops.tri(ring(j,.028,z),ring(j+1,.028,z),ring(j,0,z+Math.sign(a)*.002),j%5===1?0xc3453a:0xd45246,undefined,t.i)
     }
    }
   }
  }
 },
 tyre(t,x,z,r){
  const h=height(...t.pt(x,z))-t.base;
  function wheel(a,k,u){return t.v(x+u*r,h+r*(.986+k*Math.cos(a)),z+r*k*Math.sin(a))}
  const rings=[[-.49,.021],[-.49,.454],[-.465,.522],[-.41,.861],[-.293,.98],[.293,.98],[.41,.861],[.465,.522],[.49,.454],[.49,.021]];
  const tint=[0x748189,0xadb7ba,0x26292d,0x34363a,0x22262c,0x31353a,0x25282c,0xb3bec1,0x77828b];
  for(let i=0;i<14;i++){
   const a=i*tau/14,b=(i+1)*tau/14;
   for(let j=0;j<rings.length-1;j++){
    const [u,k]=rings[j],[v,m]=rings[j+1];
    t.tops.quad(wheel(a,k,u),wheel(b,k,u),wheel(b,m,v),wheel(a,m,v),tint[j],1,1,t.i)
   }
  }
 }
});
