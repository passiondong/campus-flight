'use strict';
// Street objects share the normal building renderer. The paving follows the
// terrain, including sloped verges. Only one additional stone draw per view.
const stoneAprons=[];
class CourtKit{
 constructor(forms){
  this.forms=forms;this.garden=new GardenKit();this.shadow=new SoftGround();this.areas=new Batch();this.sconces=new Batch();
  this.halo=groundTex.image.getContext('2d')
 }
 site(x,z,a=0){
  return new Site({x,z,y:height(x,z),h:0},-1,null,null,this.forms,a)
 }
 siteAt(s,x,z,a=0){
  const [u,v]=s.pt(x,z);
  return this.site(u,v,s.angle+a)
 }
 y(s,x,z){return height(...s.pt(x,z))-s.base}
 ink(s,x,z,w,d,fill,edge=0){
  const c=this.halo;
  c.save();c.translate(s.x,s.z);c.rotate(s.angle);
  if(fill){c.fillStyle=fill;c.fillRect(x-w/2,z-d/2,w,d)}
  if(edge>0){
   c.strokeStyle='#30251c46';c.lineWidth=edge;
   c.strokeRect(x-w/2,z-d/2,w,d)
  }
  c.restore()
 }
 pavement(s,x,z,w,d,color=0xe0ddcf,lift=.059,step=2.15,shade=null){
  // Also mask the near-field grass and flower pass on every custom slab.
  stoneAprons.push([s.x,s.z,s.angle,x,z,w,d]);
  const n=Math.ceil(w/step),m=Math.ceil(d/step),g=this.areas;
  const c=new T.Color(color);
  function corner(i,j){
   const a=x-w*.5+i*w/n,b=z-d*.5+j*d/m;
   const [u,v]=s.pt(a,b),f=shade?shade(a,b):1;
   return [[u,height(u,v)+lift,v],a/5.76,-b/5.76,f]
  }
  const tri=(a,b,d)=>{
   g.tri(a[0],b[0],d[0],c,[a[1],a[2],b[1],b[2],d[1],d[2]]);
   if(shade){
    const p=g.c,l=p.length-9;
    for(let i=0;i<3;i++){p[l+i]*=a[3];p[l+3+i]*=b[3];p[l+6+i]*=d[3]}
   }
  };
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const a=corner(i,j),b=corner(i+1,j),c=corner(i+1,j+1),d=corner(i,j+1);
   tri(a,d,b);tri(d,c,b)
  }
 }
 stone(){
  const h=canvas(1024),rand=()=>this.garden.random();
  const shade=v=>'rgb('+[v,v,v].join(',')+')';
  h.fillStyle='#858585';h.fillRect(0,0,1024,1024);
  for(let j=0;j<12;j++)for(let i=0;i<8;i++){
   const x=i*128,y=1024*j/12,cell=1024/12;
   let lum=212+rand()*28;
   h.fillStyle=shade(lum);h.fillRect(x+.68,y+.72,126.78,cell-1.43);
   h.fillStyle='#ffffffaa';h.fillRect(x+1,y+.73,126,1.22);
   h.fillStyle='#211d181c';h.fillRect(x+126.97,y+1,1,cell-1);
   for(let k=0;k<87;k++){
    h.fillStyle=rand()<.6?'#4840350a':'#fff7d616';
    h.beginPath();h.ellipse(x+rand()*128,y+rand()*cell,rand()*5.2,rand()*3.74,rand(),0,tau);h.fill()
   }
  }
  const pix=h.getImageData(0,0,1024,1024),data=pix.data;
  for(let i=0;i<data.length;i+=4){
   const delta=(rand()+rand()-1)*27-(rand()<.027?rand()*78:0);
   data[i]+=delta;data[i+1]+=delta;data[i+2]+=delta
  }
  h.putImageData(pix,0,0);
  const t=texture(h,true);t.anisotropy=8;return t
 }
 border(s,x,z,w,d,y,h,c){
  const n=Math.max(1,Math.ceil(Math.max(w,d)/2.15));
  for(let i=0;i<n;i++){
   const u=x+(w>d?w*((i+.5)/n-.5):0);
   const v=z+(d>=w?d*((i+.5)/n-.5):0);
   s.box(u,this.y(s,u,v)+y,v,w>d?w/n-.004:w,h,d>=w?d/n-.004:d,c)
  }
 }
 planter(s,x,z,w,d,cap=.31,tone=0xb5b1a6,stone=0xe0ded2){
  this.ink(s,x,z,w,d,'#574535',.86);
  this.shadow.add(s,x,z,w+.145,d+.155,.725,.58);
  for(let f of [-1,1]){
   for(const [u,v,b,t] of [[x+f*w*.5,z,.195,d],[x,z+f*d*.5,w+.195,.195]]){
    const dw=b<t?.052:0,dt=t<=b?.052:0;
    this.border(s,u,v,b,t,(cap-.12)*.5,cap+.109,tone);
    this.border(s,u,v,b+dw,t+dt,cap,.069,stone)
   }
  }
  const y=this.y(s,x,z);
  s.box(x,y+.088,z,w-.13,.176,d-.14,0x4f3c2f)
 }
 bench(s,x,z,angle=0,wood=0x995b3c,length=2.17){
  const frame=0x444b47,b=this.siteAt(s,x,z,angle);
  for(let side of [-1,1]){
   let u=side*(length*.5-.24);
   for(let k of [-1,1])b.box(u,.205,k*.187,.066,.52,.07,frame);
   b.box(u,.436,0,.078,.089,.56,frame);
   b.box(u,.65,-.208,.06,.589,.056,frame);
   b.box(u,.695,.045,.064,.046,.464,frame);
   b.box(u,.591,.261,.054,.239,.046,frame)
  }
  for(let j=0;j<5;j++)b.box(0,.481,.212-j*.104,length,.048,.092,wood);
  for(let j=0;j<3;j++)b.box(0,.643+j*.118,-.166,length,.103,.042,wood);
  this.ink(b,0,0,length,.63,'#2c201844',.51);
  this.shadow.add(b,0,0,length-.24,.32,.568,.432);
  for(let side of [-1,1])for(let k of [-1,1])this.shadow.add(b,(length*.5-.24)*side,k*.187,.067,.067,.12,.74)
 }
 lamp(s,x,z,h=3.5){
  const a=this.siteAt(s,x,z),tube=0x41494b;
  this.shadow.add(a,0,0,.215,.215,.386,.63);
  lamps.push(a.x,a.base+h+.14,a.z);
  a.post(0,h*.5,0,.067,h,tube);
  a.post(0,.23,0,.159,.45,0x545a5c);
  a.post(0,.05,0,.211,.129,0x383f3f);
  a.post(0,h-.069,0,.206,.098,tube);
  a.post(0,h+.14,0,.159,.339,0xffebc0);
  this.strip(a,0,h+.14,.152,.146,.245,0xffe7b0);this.strip(a,0,h+.14,-.152,.146,.245,0xffe7b0);
  a.post(0,h+.337,0,.289,.061,tube);
  a.post(0,h+.407,0,.128,.115,tube);
  for(const i of [-1,1])a.box(i*.154,h+.15,0,.031,.38,.03,tube)
 }
 strip(s,x,y,z,w,h,color=0xffe4b9,d=0){
  const points=(X,Y)=>s.v(x+X*w,y+Y*h,z+Y*d);
  this.sconces.quad(points(-.5,-.5),points(.5,-.5),points(.5,.5),points(-.5,.5),color)
 }
 emit(){
  if(!this.sconces.p.length)return;
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  m.customProgramCacheKey=()=>'LED-bar-1';
  m.onBeforeCompile=shader=>{
   shader.uniforms.intensity=night;
   shader.fragmentShader='uniform float intensity;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight*=.612+2.52*intensity*intensity;
    #include <opaque_fragment>`)
  };
  const o=this.sconces.build(m,false,false);
  o.name='Architecture · LED';
  if(o.geometry.attributes.position.count>4200)partition(o,235,650)
 }
 build(){
  this.emit();
  const g=this.areas;
  if(g.p.length){
   const m=seasonal(new T.MeshLambertMaterial({vertexColors:true,map:this.stone(),polygonOffset:true,
    polygonOffsetFactor:-.6,polygonOffsetUnits:-1}),'paving');
   Deyue.wash(m);
   m.name='Courts · flamed granite';
   const o=g.build(m,false,false);o.name='Courts';
   if(g.p.length>66000)partition(o,135,475)
  }
  this.garden.build();this.shadow.build()
 }
}
function dressCampus(forms){
 stoneAprons.length=0;
 if(!['seu','nus','xdu'].includes(D.k))return;
 const old=seed,k=new CourtKit(forms);
 if(D.k==='xdu'){invengoCourt(k);Changan.garden(k);XidianLibrary.ground(k);XidianSquare.quadrangle(k)}
 if(D.k==='seu'){libraryGarden(k);crescent(k);jiaoPlaza(k);JuYuanHall.gardens(k);engineeringWalk(k);lanStones(k);SEUServices.paving(k);NorthCampus.paving(k);SEUFacilities.paving(k);SEUStream.planting(k);PlumGarden.paving(k);Deyue.build(k);GardenHalls.paths(k);SuqianGarden.garden(k);CollegeWings.courtPlanting(k);SEUEntries.court(k)}
 if(D.k==='nus'){TownGreen.grounds(k);Riady.grounds(k);sdeGarden(k);DesignCourt.greenery(k)}
 k.build();
 groundTex.needsUpdate=true;
 seed=old
}
