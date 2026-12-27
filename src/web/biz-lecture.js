'use strict';
// Lecture theatres around the BIZ / COM junction. Their OSM outlines,
// doors by the stepped galleries and upper and lower access levels are
// separate from the estimated rakes. Origin at the projection wall.
// The two west theatres are wider towards the back in plan.
const BizLecture=(()=>{
 const {axis,shellBox:box}=ArtsLink;
 const {M,L,U,Y}=BizTwo;
 const paint=0xe1ddd2,lining=0xd9d3c8,cap=0x9ea29e,cement=0xbdb9af,soot=0x343b40,alum=0x8c9597,
  satin=0xf7f6ed,cream=0xe6ded1,carpet=0x6a6257,reed=0xb79565,metal=0x434646;
 // Number, origin in the HSS frame, turn, length, aisle start, end,
 // rows, stage and rear levels. Coordinates match the adjoining floors.
 const data={
  16:[-26.153,-117.773,-PI/2,17.959,4.864,15.771,11,L,U],
  17:[-26.398,-79.686,-PI/2,18.164,4.975,16.034,11,L,U],
  18:[30.096,-36.056,0,25.797,5.937,22.293,14,M,L],
  19:[31.1,-58.781,PI,23.207,5.539,20.898,14,L,U]
 };
 function at(s,x,z,y){
  const c=Math.cos(BizTwo.B),t=Math.sin(BizTwo.B);
  s.base=Y+y;s.x=HonBuilding.X+x*c-z*t;s.z=HonBuilding.Z+z*c+x*t
 }
 // Keep the thin grey seams of the sheet metal barrel legible from the air.
 function barrel(s,r,x,z,w,d,y,h,turn=false){
  const a=turn?PI/2:0,n=18,jobs=Math.max(1,Math.round(d/4.17));
  const pt=(u,k,v)=>turn?[x-v,k,z+u]:[x+u,k,z+v];
  const v=(u,k,t)=>s.v(...pt(u,k,t));
  const colour=0xcfd1ce;
  const high=u=>y+h*(1-4*u*u/w/w);
  const roof=(u,t,dy=0)=>v(u,high(u)+dy,t);
  for(let j=0;j<n;j++){
   const u=w*(j/n-.5),o=u+w/n;
   const m=(u+o)/2;
   const col=j%4?0xe7e8e4:0xe2e2de;
   const quad=(a,b,c,d,col)=>s.tops.quad(a,b,c,d,col,1,1,s.i);
   quad(roof(u,-d/2),roof(u,d/2),roof(o,d/2),roof(o,-d/2),col);
   for(let k of [-1,1]){
    const t=d*k*.5;
    quad(v(u,y-.215,t),v(o,y-.215,t),roof(o,t),roof(u,t),colour);
    quad(roof(o,t+.006*k),roof(u,t+.006*k),roof(u,t+.006*k,-.141),roof(o,t+.006*k,-.141),cap)
   }
   box(s,...pt(u,high(u)+.008,0),.034,.049,d+.023,0xb9bfbe,a);
   for(let k=1;k<jobs;k++){
    const t=d*(k/jobs-.5);
    quad(roof(u,t-.052,.021),roof(u,t+.052,.021),roof(o,t+.052,.021),roof(o,t-.052,.021),0xadb2b0)
   }
   r.hit(...pt(m,y-.261,0),w/n+.01,Math.max(.234,high(m)-y+.244),d,false,a)
  }
  for(let k of [-1,1]){
   box(s,...pt(w*k/2,y-.075,0),.331,.328,d+.193,alum,a);
   box(s,...pt(w*k/2,y+.082,0),.414,.061,d+.181,satin,a)
  }
 }
 class Room extends EducationCentre.Atrium{
  constructor(s,id){
   super(s,'LT'+id+' · Kent Ridge',65,0,0,0);
   const [x,z,a,D,F,H,N,B,T]=data[id],fan=id<18;
   this.print.compact=true;this.print.density=.756;this.lectureNo=id;
   Object.assign(this,{id,D,F,H,N,fan,g:T-B,dy:(T-B)/N,dz:(H-F)/N,top:fan?7.299:id===19?7.634:7.586});
   this.viewBounds=[0,3,D*.5,fan?17.288:10.694,D*.5+2.682];
   this.crowd=[];
   this.ring=fan?[[-5.017,0],[-16.421,11.412],[-9.515,D],[9.647,D],[16.299,11.389],[5.123,0]]:
    id===18?[[-7.432,0],[-7.149,D],[7.254,D],[7.434,12.978],[7.069,0]]:
    [[-8.881,0],[-9.418,D],[9.171,D],[9.241,11.481],[8.638,0]]
  }
  recipe(){return 'lt-raked-'+this.id}
  contains(p){return p.y>-.338&&p.y<this.top+.441&&inRing(p.x,p.z,this.ring)}
  update(dt,p,inside){
   if(!this.dinersReady&&inside&&Wardrobe.ready){this.dinersReady=true;MealProps.diners(this)}
   if(this.screen)this.screen.update(inside,p)
  }
  beforeRemove(){this.screen?.remove()}
  geometry(k){return ArtsTen.Hall.prototype.geometry.call(this,k)}
  grain(k){
   if(k==='carpet')return `
    vec2 a=roomPos.xz*vec2(124.,116.);
    vec2 b=floor(a);
    float hr=-.18+.42*fract(sin(dot(b,vec2(17.132,4.89)))*1678.);
    float r=1.-smoothstep(.059,1.24,length(fwidth(a)));
    vec2 m=roomPos.xz*vec2(3.29,1.04);
    diffuseColor.rgb*=.717+.581*texture2D(roomSurface,m*.51).g+hr*r+.036*cos(5.31*floor(m.y)*floor(m.x));
   `;
   if(k==='mould')return ArtsTen.Hall.prototype.grain.call(this,k);
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz),p=roomPos;
    float bot=${this.dy.toFixed(5)}*clamp(floor((p.z-${this.F.toFixed(4)})/${this.dz.toFixed(5)})+1.,0.,${this.N}.);
    float occ=mix(1.,texture2D(shadeLow,vec2(.5+p.x/51.2,.5-p.z/102.4)).r,1.-smoothstep(.046,.599,abs(p.y-bot)));
    float lane=pow(.5+.5*cos((p.z-1.82)*2.949),2.);
    float pool=pow(.5+.5*cos((p.x+.119)*1.405),3.);
    float slope=clamp((p.y-bot)*.23,.0,1.);
    float lit=.516+.189*n.y+.181*slope+.17*pool+.166*lane+.273*(1.-smoothstep(.4,4.,p.z));
    vec3 fabric=diffuseColor.rgb*vec3(1.053,.963,.854);
    float trim=1.-smoothstep(.035,.849,abs(p.y-${this.top.toFixed(4)}+.175));
    vec3 rim=vec3(.291,.474,.62)*pow(clamp(1.-dot(normalize(vViewPosition),normal),.001,1.),3.)*.114;
    outgoingLight=(fabric*(lit+.493*trim*lane)+outgoingLight*.154+rim)*occ;
   `
  }
 }
 function side(s,r,a,off=0,end=a.w){
  const {t,q,w}=a,u=(off+end)*.5,len=end-off;
  if(len<=.03)return;
  const y=r.top;
  box(s,...q(u,y*.5),len+.075,y+.218,.309,paint,t);
  r.hit(...q(u,0),len+.073,y,.311,false,t);
  // Exterior horizontal concrete joints, base curb and paired downpipes.
  for(let h of [-.082,r.g-.12,y-.381]){
   box(s,...q(u,h,.024),len+.064,.151,.535,cement,t);
   box(s,...q(u,h+.097,.024),len+.069,.047,.443,paint,t)
  }
  const n=Math.ceil(len/4.211);
  for(let j=0;j<n;j++){
   const v=off+len*(j+.016)/n;
   box(s,...q(v,y*.5,.006),.044,y-.078,.337,cap,t)
  }
 }
 function door(s,r,a,loc,f,w=2.082){
  const {q,t}=a,y=f?r.g:0,h=2.564;
  // A separate flush sill spans both plates, even at an oblique jamb.
  r.part('stone',...q(loc,y-.031),w-.11,.086,.887,0x999a95,-t);
  r.hit(...q(loc,y-.211),w-.068,.214,.924,true,t);
  for(let [u,v]of [[-.117,y],[y+h,r.top+.126]])if(v-u>.011){
   box(s,...q(loc,(u+v)/2),w+.075,v-u,.311,paint,t);
   r.hit(...q(loc,u),w+.037,v-u,.318,false,t)
  }
  for(let k of [-1,1]){
   r.wood(...q(loc+w*.5*k,y+h*.5),.158,h+.102,.392,0x99623b,-t);
   r.box(...q(loc+w*.5*k,y+h*.5,.217),.073,h+.046,.087,metal,-t)
  }
  r.wood(...q(loc,y+h-.026),w+.197,.143,.389,0xad7957,-t);
  for(let k of [-1,1]){
   const dir=k<0?PI-t:-t;
   r.box(...q(loc,y+h+.287,k*.204),w+.091,.516,.112,k<0?0x164634:0x1f3852,-t);
   r.print.sign(k<0?'EXIT':'LT'+r.id,...q(loc,y+h+.29,k*.274),w,.499,dir,k<0?'#165846':'#1c334f','#fffceb',k<0?'':f?'UPPER    ENTRANCE':'LECTURE   THEATRE')
  }
 }
 function cut(s,r,a,points){
  let end=0;
  for(let [u,f,w]of points){
   side(s,r,a,end,u-w*.5);door(s,r,a,u,f,w);end=u+w*.5
  }
  side(s,r,a,end)
 }
 function block(s,r){
  const {id,ring,D,top:y,g}=r;
  // Opaque foundation up to the front row. Terrain at the outside
  // corners can be several metres below the aisle.
  seaPlate(s,[ring],-.377,0,cement,0x827667,lining);
  seaPlate(s,[ring],y,y+.283,paint,cement,cream,false);
  for(let j=0;j<ring.length;j++){
   const a=axis(...ring[j],...ring[(j+1)%ring.length]),{w,p,t,q}=a;
   const low=Math.min(-.431,ArtsLink.ground(s,...p(0)),ArtsLink.ground(s,...p(w)));
   box(s,...q(w*.5,(low-.51)/2),w+.041,-low+.47,.299,0xaba393,t);
   for(let k of [-2.515,-5.732])if(k>low)box(s,...q(w*.5,k),w+.091,.235,.481,0x95918a,t);
   if(id===18&&j===0)cut(s,r,a,[[23.703,1,2.412]]);
   else if(id===18&&j===4)cut(s,r,a,[[1.741,0,2.144],[w-1.757,0,2.147]]);
   else if(id===19&&j===1)cut(s,r,a,[[2.548,1,2.38],[w-2.544,1,2.371]]);
   else if(id===19&&j===4)cut(s,r,a,[[4.015,0,2.224],[w-4.106,0,2.224]]);
   else if(r.fan&&j===2)cut(s,r,a,[[2.083,1,2.158],[w-2.111,1,2.151]]);
   else side(s,r,a)
  }
  if(id===18){
   for(let k of [-1,0,1])HonGround.solar(s,k*4.151,D/2,3.352,22.76,y+.29,true);
   for(let j=0;j<ring.length;j++){
    const {q,t,w}=axis(...ring[j],...ring[(j+1)%ring.length]);
    box(s,...q(w*.5,y+.453),w+.233,.483,.262,paint,t);
    box(s,...q(w*.5,y+.748),w+.218,.154,.357,cap,t)
   }
  }else if(id===19)barrel(s,r,0,D*.5,18.976,D+.373,y+.384,1.656);
  else fanRoof(s,r)
 }
 function fanRoof(s,r){
  // In the aerial view these two halls have a pale rolled middle,
  // straight flashing along the fold and two faceted grey cheeks.
  const y=r.top+.287,half=4.981,D=r.D;
  const roof=(u,h,v)=>s.v(u,y+h,v);
  const quad=(a,b,c,d,col)=>s.tops.quad(a,b,c,d,col,1,1,s.i);
  const crown=u=>1.256+.537*(1-(u/half)**2);
  for(let j=0;j<16;j++){
   const u=(j/8-1)*half,v=u+half/8;
   const h=crown(u),b=crown(v);
   quad(roof(u,h,-.124),roof(u,h,D+.121),roof(v,b,D+.121),roof(v,b,-.124),j%3?0xdcdcd8:0xe5e2de);
   box(s,u,y+h+.011,D/2,.029,.041,D+.223,0xcecdc8);
   for(let p of [0,D])quad(roof(u,h,p),roof(v,b,p),roof(v,-.051,p),roof(u,-.051,p),0xd2d0c9)
  }
  r.hit(0,y,D/2,half*2,1.734,D);
  for(let k of [-1,1]){
   const a=roof(half*k,1.256,0),b=roof(half*k,1.256,D),c=roof(16.312*k,.642,11.39),d=roof(9.611*k,.647,D);
   quad(a,b,c,a,0xa39f96);quad(c,b,d,c,0xc9c7bf);
   quad(a,c,roof(16.312*k,-.031,11.39),roof(half*k,-.031,0),0xafada8);
   quad(c,d,roof(9.611*k,-.031,D),roof(16.312*k,-.031,11.39),0xbbb8b2);
   quad(d,b,roof(half*k,-.031,D),roof(9.611*k,-.031,D),0xcccac2);
   box(s,half*k,y+1.306,D/2,.141,.172,D+.196,0xeceae0);
   for(let j=0;j<13;j++){
    const u=(j+.5)/13,w=half+(16.312-half)*u,m=u*11.39;
    const t=w>9.611?D-(D-11.39)*(w-9.611)/(16.312-9.611):D;
    r.hit(k*w,y,(m+t)/2,.885,1.211-.533*u,Math.max(.1,t-m));
    box(s,k*w,y+1.276-.614*u,(m+D*(1-u)+m)/2,.031,.036,D*(1-u),0xc8c6bd)
   }
   for(let [u,v,U,V]of [[half,0,16.313,11.39],[16.313,11.39,9.611,D],[9.611,D,half,D]]){
    const {w,q,t}=axis(k*u,v,k*U,V);
    box(s,...q(w/2,y+.38),w+.041,.784,.28,0xe2dfd6,t);
    box(s,...q(w/2,y+.817),w+.187,.129,.319,0x92928d,t)
   }
  }
 }
 function beside(x,z){
  if(D.k!=='nus'||x< -228||x> -122||z<392||z>566)return false;
  const [u,v]=HonBuilding.uv(x,z);
  return u> -34&&u<17&&v> -146&&v< -33||u> -5&&u<43&&v> -181&&v< -122
 }
 function make(site,id){
  const [x,z,a,D,F,H,N,B,T]=data[id],s=site(BizTwo.B+a);
  at(s,x,z,B);
  const r=new Room(s,id);block(s,r);
  BizRake.build(s,r);
  r.finish();return true
 }
 return {make,barrel,at,data,beside}
})();
