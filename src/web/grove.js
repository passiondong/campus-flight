'use strict';
// Procedural foreground trees. Shape and texture are separate so winter keeps
// the same open branch structure when the summer foliage layer is removed.
const Grove=(()=>{
 let bark,leaves,crowns,sequence=39;
 const noise=()=>{sequence=(Math.imul(1664525,sequence)+1013904223)>>>0;return sequence/4294967296};
 const polar=(a,r,h)=>new V(Math.sin(a)*r,h,Math.cos(a)*r);
 const vertical=new V(0,1,0);
 async function prepare(){
  [bark,leaves,crowns]=await Promise.all([FleetArt.image('plane.webp'),FleetArt.image('boughs.webp'),FleetArt.image('canopies.webp')]);
  leaves.anisotropy=4;bark.anisotropy=4;
  if(typeof Arbor!=='undefined'&&typeof D!=='undefined'&&['seu','nus'].includes(D?.k))await Arbor.load()
 }
 class MeshBuilder{
  constructor(){this.p=[];this.n=[];this.c=[];this.t=[];this.i=[]}
  point(p,n,u,v,f){
   this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);
   this.c.push(f,f,f);this.t.push(u,v);return this.p.length/3-1
  }
  // Taper, vary radius and keep the bark grain running along the growth direction.
  wood(start,end,r1,r2,steps=5,shade=.85,repeat=1){
   const dir=end.clone().sub(start).normalize();
   const axis=new V().crossVectors(dir,Math.abs(dir.z)>.95?vertical:new V(0,0,1)).normalize();
   const startU=noise(),startV=noise(),V1=startV+start.distanceTo(end)*2.4*repeat;
   const base=this.p.length/3;
   for(let i=0;i<=steps;i++){
    const a=i*tau/steps;
    const normal=axis.clone().applyAxisAngle(dir,a);
    const scale=1+.074*Math.sin(a*4)+.086*Math.sin(a*3);
    const u=startU+i/steps*(steps>7?.83:.49);
    const t=shade*(.92+Math.sin(a*3)*.08);
    this.point(start.clone().addScaledVector(normal,r1*scale),normal,u,startV,t*.82);
    this.point(end.clone().addScaledVector(normal,r2*scale),normal,u,V1,t*1.07);
    const j=base+i*2;
    if(i<steps)this.i.push(j,j+2,j+1,j+1,j+2,j+3)
   }
  }
  // Slightly folded cards receive a continuous, rounded canopy normal.
  spray(start,end,width,roll,pine,shade){
   const grow=end.clone().sub(start).normalize();
   const right=new V().crossVectors(grow,Math.abs(grow.y)>.944?new V(1,0,0):vertical).normalize().applyAxisAngle(grow,roll);
   const normal=new V().crossVectors(right,grow).normalize();
   const v=pine?.5:0,u=noise()<.56?0:.5;
   const mid=start.clone().lerp(end,.57),w=width*.51;
   const base=this.p.length/3;
   for(const h of [0,1]){
    for(const j of [-1,0,1]){
     const p=(h?end:start).clone().addScaledVector(right,w*j).addScaledVector(normal,.075*width*(1-Math.abs(j)));
     const n=new V(mid.x*.89,.43+mid.y*(pine?.13:.75),mid.z*.89).normalize().addScaledVector(normal,.178).normalize();
     const tone=shade*(h?1.255:.71);
     this.point(p,n,u+.25+.246*j,v+.004+.492*h,tone)
    }
   }
   const k=base;
   this.i.push(k,k+1,k+3,k+1,k+4,k+3,k+1,k+2,k+4,k+2,k+5,k+4)
  }
  build(){
   const g=new T.BufferGeometry();
   for(const [attr,data,num] of [['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.t,2]])g.setAttribute(attr,new T.Float32BufferAttribute(data,num));
   g.setIndex(this.i);g.computeBoundingSphere();return g
  }
 }
 function barkMat(){
  const mat=new T.MeshLambertMaterial({map:bark,vertexColors:true,side:T.DoubleSide});
  mat.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',
    '#include <color_vertex>\nvColor.rgb=color.rgb*mix(vec3(.96),instanceColor,0.14)*1.87;');
  };
  mat.customProgramCacheKey=()=>'grove-bark';
  return mat
 }
 function needles(g,pine){
  const mat=new T.MeshLambertMaterial({map:leaves,vertexColors:true,side:T.DoubleSide,alphaTest:pine?.142:.264,alphaToCoverage:true});
  mat.shadowSide=T.DoubleSide;mat.userData.sway=1;mat.userData.leafCards=pine?'fir':'elm';
  return {geo:g.build(),mat,distance:pine?115:121}
 }
 function hardwood(g,distance=90){return {geo:g.build(),mat:barkMat(),distance}}
 function trunks(){
  sequence=173;
  const g=new MeshBuilder(),n=new V(0,-.52,0),elbow=new V(.028,-.389,.011);
  g.wood(n,elbow,1.28,.885,12,.91,1.93);
  g.wood(elbow,new V(-.075,.053,.032),.89,.684,12,1.2,1.74);
  g.wood(new V(-.075,.04,.032),new V(.05,.505,0),.693,.377,10,1.23,1.64);
  for(let j=0;j<8;j++){
   const a=j*tau/8+.16*noise();
   const count=g.p.length;
   g.wood(polar(a,.56,-8.97),polar(a,2+noise()*1.4,-11.67),.42+.16*noise(),.159,5,.85,.118);
   for(let i=count+1;i<g.p.length;i+=3)g.p[i]=D.k==='xdu'?-.4375+(g.p[i]+10.94)*.019:g.p[i]/25
  }
  return hardwood(g,122)
 }
 function broad(){
  sequence=14581;
  const g=new MeshBuilder(),twigs=new MeshBuilder();
  const a=new V(.005,-.731,.004),b=new V(-.064,.066,.052),top=new V(.127,.726,-.166);
  twigs.wood(a,b,.045,.026,7);
  twigs.wood(b,top,.026,.008,6);
  const affix=(x,z,turn,reach)=>{
   const upper=x.clone().lerp(z,.84);
   const axis=upper.clone().sub(x).normalize();
   for(let k=0;k<4;k++){
    let ang=turn+(k-1.5)*1.35;
    let spread=polar(ang,.197+noise()*.149,noise()*.328-.098).addScaledVector(axis,.137).multiplyScalar(reach);
    const end=upper.clone().add(spread);
    const fork=x.clone().lerp(z,.52+noise()*.28);
    twigs.wood(fork,end,.0042,.0018,3,1.58);
    if(k<3){
     const branch=fork.clone().lerp(end,.69);
     twigs.wood(branch,end.clone().add(polar(ang-.82,.143,.167)),.0024,.0006,3,1.75)
    }
    const vec=end.clone().sub(fork).normalize();
    const A=fork.clone().addScaledVector(vec,-.071);
    const B=end.clone().addScaledVector(vec,.16);
    g.spray(A,B,(.388+noise()*.23)*reach,noise()*2.2-1.1,false,.81+noise()*.61);
    if(k%2===0)g.spray(A,B,(.389+noise()*.166)*reach,1.23+noise()*.9,false,1.01+noise()*.48)
   }
  };
  for(let j=0;j<11;j++){
   const turn=2.39996*j+noise()*.417,t=j/10;
   const out=a.clone().lerp(b,t*.93+.038),rad=.64+noise()*.328-.183*t;
   const bow=polar(turn,rad*(.48+noise()*.13),out.y+.253+noise()*.2);
   const end=polar(turn+.063,rad,out.y+.594+noise()*.324);
   const knuckle=out.clone().lerp(bow,.534).add(polar(turn+.77,.048,.102-noise()*.132));
   twigs.wood(out,knuckle,.029-.009*t,.022,6,1.14);
   twigs.wood(knuckle,bow,.022,.014,5,1.23);
   twigs.wood(bow,end,.014,.006,5,1.38);
   affix(bow,end,turn,1.12);
   for(let k of [-1,1]){
    const n=knuckle.clone().lerp(bow,.31+noise()*.58);
    const dir=turn+k*(.653+noise()*.619);
    const join=n.clone().add(polar(dir,rad*.388,.081+noise()*.27));
    const outer=join.clone().add(polar(dir-.197*k,.174+noise()*.154,-.094+noise()*.372));
    twigs.wood(n,join,.0185,.011,4,1.15);
    twigs.wood(join,outer,.012,.0037,4,1.29);
    affix(join,outer,dir,1.02)
   }
  }
  for(let j=0;j<5;j++){
   const n=b.clone().lerp(top,.2+j*.12),end=n.clone().add(polar(j*2.49,.242,.34));
   twigs.wood(n,end,.014,.006,4,1.14);affix(n,end,j*2.49,.87)
  }
  return {crown:needles(g,false),limbs:hardwood(twigs,94)}
 }
 function conifer(){
  sequence=713;
  const g=new MeshBuilder(),tree=new MeshBuilder();
  tree.wood(new V(0,-.513,0),new V(.006,.843,.006),.055,.012,8,1);
  for(let j=0;j<13;j++){
   const t=j/12,r=.976-.793*t,h=-.531+1.296*t,n=Math.round(8.8-3.45*t);
   for(let i=0;i<n;i++){
    const angle=tau*i/n+j*2.435+.23*noise(),length=r*(.89+.274*noise());
    const start=polar(angle,.003,h+.065*(noise()-.54));
    const elbow=polar(angle,length*.51,h-.054+.093*t);
    const tip=polar(angle+.055,length,h-.036+.125*t+(noise()-.59)*.146);
    const shade=.91+noise()*.42;
    tree.wood(start,elbow,.015*(1-.55*t),.006,3);
    tree.wood(elbow,tip,.006,.001,3);
    g.spray(start,tip,length*.72+.185,(noise()-.5)*.75,true,shade*.87);
    const wind=angle+(noise()-.36)*.29;
    for(let s of [-1,1]){
     const origin=start.clone().lerp(elbow,.61);
     const out=polar(wind+.227*s,length*(1+noise()*.15),h-.117+noise()*.172);
     g.spray(origin,out,length*.302+.105,s*(.41+noise()*.476),true,shade*.74)
    }
   }
  }
  for(let k=0;k<4;k++)g.spray(new V(0,.63,0),polar(k*1.64,.025,.993),.197,k*.811,true,1.32);
  return {crown:needles(g,true),limbs:hardwood(tree,76)}
 }
 // Paired renders of these exact branch meshes. Each pair intersects at the
 // trunk axis, so both the canopy silhouette and its bearing follow the tree.
 function middle(pine){
  const g=new MeshBuilder();
  const h=pine?1.09:1.43,y=pine?-.86:-.97,w=pine?1.27:1.56;
  for(let j=0;j<2;j++){
   const a=j*1.5708+.194,dir=new V(Math.cos(a),0,Math.sin(a));
   const k=g.p.length/3;
   for(let v=0;v<=2;v++)for(let u=0;u<=2;u++){
    const p=dir.clone().multiplyScalar((u-1)*w);
    p.y=lerp(y,h,v*.5);
    const n=dir.clone().multiplyScalar((u-1)*.71);n.y=.62+(v-1)*.53;n.normalize();
    g.point(p,n,j*.5+.003+u*.247,(pine?0:.5)+.003+v*.247,.98+.205*v)
   }
   for(let cell of [0,1,3,4]){
    const e=k+cell;g.i.push(e,e+1,e+3,e+3,e+1,e+4)
   }
  }
  const mat=new T.MeshLambertMaterial({map:crowns,vertexColors:true,side:T.DoubleSide,alphaTest:.26,alphaToCoverage:true});
  mat.userData.leafCards=pine?'fir':'elm';mat.userData.sway=1;
  return {geometry:g.build(),material:mat,receiveShadow:true}
 }
 return {prepare,broad,conifer,trunks,middle,MeshBuilder,needles,hardwood,
  begin(v){sequence=v},noise,polar,get atlas(){return crowns}}
})();
