'use strict';
// Side stair and orange safety band at the start of the way to COM1.
// Dark treads with pale edge strips, divided by a half landing.
const ComputingSide=(()=>{
 const {spine,H}=ComputingTwo;
 const {p,q,t}=spine,c=Math.cos(t),s=Math.sin(t);
 const tile=0x785244,white=0xede7dc,steel=0xb3b0a3,pine=0xb68a64,orange=0xcd6034,navy=0x132e51;
 function glass(r){
  const mid=25.827,base=-2.463;
  const [x,z]=p(mid,base),w=2.209,h=2.433;
  const width=4.826;
  const box=(u,y,d,w1,h1,d1,k)=>r.box(...q(mid+u,H+y,base+d),w1,h1,d1,k,-t);
  box(0,h+.479,0,width,.958,.221,white);
  box(0,h+.028,0,width,.131,.261,pine);
  box(0,.031,0,width,.053,.292,0x727774);
  const span=.5*(width-w),offset=(width+w)/4;
  for(const f of [-1,1]){
   box(f*width/2,h/2,0,.113,h,.263,pine);
   box(f*w/2,h/2,0,.044,h,.076,steel);
   box(f*offset,1.062,0,span,.115,.061,orange);
   r.part('glass',...q(mid+f*offset,H+h/2,base),span,h-.091,.035,0xb0c8cf,-t);
   r.hit(...q(mid+f*offset,H,base),span,h,.219,false,t);
   r.print.sign('NUS  School  of  Computing',...q(mid+f*offset,H+1.25,base-.049),1.167,.123,PI-t,'#e5ddd2','#254158');
   r.print.sign(f<0?'COM1    →':'COM2    →',...q(mid,H+2.83,base+f*.117),1.794,.372,(f<0?PI:0)-t,'#203755','#fffaed','LEVEL   2')
  }
  const leaves=[];
  const metal=new T.MeshStandardMaterial({color:steel,metalness:.577,roughness:.26});
  const band=new T.MeshStandardMaterial({color:orange});
  const glass=new T.MeshStandardMaterial({color:0xb4cccb,transparent:true,opacity:.254,roughness:.08,depthWrite:false});
  for(const f of [-1,1]){
   const leaf=new T.Group();leaf.name='COM2 · glass doors';
   r.root.add(leaf);leaf.rotation.y=-t;
   const part=(a,b,d,l,k,z,m)=>{
    const o=new T.Mesh(new T.BoxGeometry(l,k,z),m);
    o.position.set(a,b,d);leaf.add(o)
   };
   part(0,h/2,0,w/2,h-.081,.033,glass);
   for(let j of [.078,h-.064])part(0,j,0,w/2,.092,.076,metal);
   part(0,1.065,0,w/2,.117,.044,band);
   const a=-f*(w/4-.102);
   part(a,1.118,-.122,.037,1.372,.041,metal);
   part(a,1.118,.122,.037,1.372,.041,metal);
   for(let y of [.513,1.741])part(a,y,0,.043,.045,.251,metal);
   leaves.push([f,leaf])
  }
  let open=0;
  function place(){
   for(let [f,o]of leaves)o.position.set(...q(mid+f*w*(.25+open*.515),H,base+.066))
  }
  place();
  const update=r.update?.bind(r);
  r.update=(dt,v,inside)=>{
   update?.(dt,v,inside);
   const d=Math.hypot(v.x-x,v.z-z,1.51*(v.y-H-1.491));
   const next=d<(open>.22?4.349:3.466)?1:0;
   if(open===next)return;
   open=Motor.blend(open,next,next?13.355:4.568,dt);
   if(Math.abs(next-open)<.001)open=next;
   place()
  };
  const prev=r.obstruct?.bind(r);
  r.obstruct=(u,v,y)=>{
   if(prev?.(u,v,y))return true;
   if(Math.abs(y-r.site.base-H-1.78)>1.861)return false;
   const a=Venues.local(r.site,{x:u,y,z:v});
   const dx=a.x-x,dz=a.z-z;
   if(Math.abs(dz*c-dx*s-.066)>.25)return false;
   const l=Math.abs(dx*c+dz*s);
   return l<w/2+.019&&l+.243>w*.515*open
  }
 }
 function showcase(r){
  // A navy club board behind the safety stripe. Use made-up miniature
  // membership cards instead of publishing anyone's real contact details.
  const mid=25.861;
  const tile=(u,h,d,w,g,l,col)=>r.box(...q(mid+u,H+h,2.466-d),w,g,l,col,-t);
  tile(0,1.531,.073,5.186,1.945,.148,steel);
  tile(0,1.532,.152,5.088,1.873,.035,navy);
  r.print.sign('NUS    Computing    Club',...q(mid,H+2.229,2.278),3.914,.296,PI-t,'#152e51','#f6f4df');
  for(let j=0;j<3;j++)for(let i=0;i<11;i++){
   const u=(i-5)*.413,y=1.876-j*.443;
   tile(u,y,.187,.251,.342,.022,0xf0eee7);
   tile(u,y+.042,.203,.212,.222,.019,i%3?0xebd8b5:0xb7c9cd);
   tile(u,y+.063,.222,.072,.093,.022,[0x9e775c,0xd49f73,0xf2c7a2,0x97603e][(i+j)%4]);
   tile(u,y+.114,.236,.079,.038,.018,(i+j)%2?0x60443c:0x373334);
   tile(u,y-.042,.222,.141,.076,.013,[0x444c65,0x456873,0x824532,0x2e353c][(i+3*j)%4]);
   tile(u,y-.109,.215,.17,.018,.012,navy)
  }
 }
 function main(s,r){
  const start=13.129,finish=23.312,mid=(start+finish)/2,depth=-5.756,span=3.301;
  const high=H*.5;
  const {axis}=ArtsLink;
  const {row,strip}=ComputingPassage;
  const a=mid-.91,b=mid+.91;
  const step=(u,l,y,h)=>{
   EducationCentre.steps(r,...p(u,depth),...p(l,depth),y,h,span,13,true,tile);
   for(let j=0;j<13;j++){
    const x=lerp(u,l,j/13),v=lerp(y,h,(j+1)/13);
    r.box(...q(x+.018,v-.009,depth),.041,.027,span-.035,0xd8cbbc,-t);
    for(let k of [-1,1])r.beam(q(x+.18,v-.077,depth+k*1.594),q(x+.18,v+.931,depth+k*1.594),.027,steel,'rod')
   }
   for(let k of [-1,1])for(let v of [.778,1.131]){
    const d=depth+k*1.592;
    r.beam(q(u,y+v,d),q(l,h+v,d),.031,steel,'rod')
   }
  };
  step(start,a,0,high);step(b,finish,high,H);
  r.part('quarry',...q(mid,high-.154,depth),b-a+.044,.316,span,tile,-t);
  r.hit(...q(mid,high-.316,depth),b-a+.042,.316,span,true,t);
  for(let k of [-1,1]){
   const d=depth+k*1.591;
   for(let v of [.336,.778,1.026,1.13])r.beam(q(a,high+v,d),q(b,high+v,d),.036,steel,'rod');
   for(let j=1;j<10;j++)r.beam(q(a+.182*j,high,d),q(a+.182*j,high+1.126,d),.021,steel,'rod');
   r.hit(...q(mid,high-.181,d),b-a,1.248,.071,false,t)
  }
  strip(r,axis(...p(10.927,depth),...p(13.088,depth)),4.309,0,3.045,true);
  r.part('tile',...q(23.518,H-.032,depth),.409,.084,span+.069,0xd7cdb1,-t);
  strip(r,axis(...p(25.821,-9.44),...p(25.821,-2.663)),4.964,H,3.193,true);
  strip(r,axis(...p(8.582,-6.006),...p(23.261,-6.006)),6.917,H,3.193,true,false);
  row(r,...p(28.234,-9.692),...p(28.233,-2.412),H,3.236);
  for(let k of [-1,1]){
   const d=depth+k*1.745;
   r.hit(...q(mid,H-.304,d),finish-start+.211,1.496,.116,false,t);
   for(let j=0;j<=11;j++){
    const u=lerp(start,finish,j/11);
    r.box(...q(u,H+.538,d),.074,1.074,.052,steel,-t)
   }
   for(let v of [.429,.986,1.095])r.beam(q(start,H+v,d),q(finish,H+v,d),.052,steel,'rod')
  }
  row(r,...p(13.012,-4.011),...p(13.012,-7.516),H,1.008);
  row(r,...p(23.117,-7.427),...p(23.128,-3.353),0,3.903);
  for(let j=0;j<6;j++){
   r.lamp(...q(13.465+j*2.033,H+3.048,depth),.433,.051,.393,0xfff5cc)
  }
  const d=-4.063;
  r.box(...q(12.861,2.325,d),.512,4.193,.397,white,-t);
  r.print.sign('COM1',...q(12.596,2.273,d),.644,.472,-t-PI/2,'#193255','#fff7ee','LEVEL    2    ↑');
  for(const d of [1,-1])r.print.sign(d<0?'COM1    /   LEVEL  2     ↑':'COM2    /   LEVEL  1    ↓',...q(13.012+.126*d,H+.515,-5.723),2.22,.396,(d<0?-1:1)*PI/2-t,'#173458','#fff4df');
  r.part('quarry',...q(17.216,-.052,-8.371),12.183,.125,1.855,0x745140,-t);
  r.part('tile',...q(15.754,H-.05,-8.415),15.027,.123,1.953,0xd2cbb5,-t);
  glass(r);showcase(r)
 }
 return {build:main}
})();
