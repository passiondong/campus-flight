'use strict';
// Door positions in this fallback set are estimates based on empty space in
// front of a long wall and proximity to footpaths. They are marked in the UI.
function modelEntry(b,id,walls,tops,forms){
 if(!b.doorHint)return;
 const [x,z,angle,w,estimate]=b.doorHint;
 // The covered E1 link passes just above the LT5 doors.
 const depth=D.k==='nus'&&b.id===139979137?Math.min(estimate,.667):estimate;
 const s=new Site(b,id,walls,tops,forms,angle);
 s.x=x;s.z=z;
 const dye=({xdu:0xad5d43,seu:0x974b36,nus:0x335d77,ntu:0x557c78})[D.k];
 const fine=0xd7d5c9,outline=0x536770;
 const step=height(...s.pt(0,depth))-s.base;
 const landing=step+.172;
 const rise=Math.min(3.65,b.h-landing-.69);
 if(rise<2.81)return;
 const title=b.k==='res',width=Math.min(w*.63,title?3.61:5.28);
 const number=width<3.92?1:2;
 const prev=recording;recording=b;
 const low=height(...s.pt(0,.07))-s.base;
 const tilt=Math.abs(landing-low);
 const flat=tilt<.58&&Math.abs(height(...s.pt(w*.47,depth))-height(...s.pt(-w*.47,depth)))<.69;
 const y=flat?Math.max(landing,low+.048):low+.18;
 if(b.h-y<3.39){recording=prev;return}
 const h=Math.min(rise,b.h-y-.48);
 if(flat){
  const base=Math.min(y-1.3,low-1);
  walkPlate(s,rectangle(0,depth*.505,w+.13,depth+.05),base,y,0xa5a59d,0xd4cdbd,0x999790);
  for(let i of [-1,1])s.box(i*w*.475,y+.026,depth*.5,.2,.041,depth,0xb4ad9e);
  s.box(0,y-.04,depth+.053,w,.063,.068,dye)
 }
 lobby(s,0,.139,y,width,number,outline,title?0x43606b:0x3f5b69,h);
 b.gateways.at(-1).estimated=true;
 const top=y+h+.134;
 s.box(0,top,.5*depth,w+.12,.264,depth+.34,fine);
 s.box(0,top-.14,depth+.164,w+.19,.22,.121,title?dye:outline);
 for(let k of [-1,1]){
  const u=k*(w*.5-.33),v=depth-.44,floor=height(...s.pt(u,v))-s.base;
  if(depth>2.4&&w>6.06){
   s.box(u,(top+floor)*.5,v,.26,top-floor,.31,outline);
   s.box(u,Math.max(y,floor)+.27,v,.38,.54,.44,fine)
  }else{
   brace(s,[u,y+h-.86,.07],[u,top-.18,v],.066,outline,4)
  }
  s.box(k*width*.35,top-.148,depth*.51,.67,.055,.19,0xffedb0);
  s.box(k*(width*.5+.26),y+h*.5,.158,.28,h,.31,fine);
  if(w>7.4)s.box(k*(width*.5+.69),y+h*.57,.154,.36,h*.42,.18,dye)
 }
 recording=prev
}
function wallRibs(b,f){
 if(!b.i||b.l<2||b.h<6.7||b.a<385||b.k==='cover'||b.k==='small')return;
 const style=elevation(b);
 if(style===6)return;
 const p=b.p[0],step=b.h/b.l,home=b.k==='res',rib=home?0xe4d8c5:0xd9dad5;
 for(let j=0;j<p.length;j++){
  const a=p[j],z=p[(j+1)%p.length],len=Math.hypot(a[0]-z[0],a[1]-z[1]);
  if(len<15.6)continue;
  const levelStep=(b.l<=5||style===4||style===2||home)?1:2;
  for(let k=levelStep;k<b.l;k+=levelStep){
   const y=b.y-step*k;
   if(y<Math.max(height(...a),height(...z))+.3)continue;
   f.bar(a,z,y,home?.67:.94,home?.124:.201,rib)
  }
  if(len>23&&b.l>=4){
   const n=Math.max(2,Math.round(len/(style===7?6.5:7.36)));
   const azimuth=-Math.atan2(z[1]-a[1],z[0]-a[0]);
   for(let k=1;k<n;k++){
    let x=lerp(a[0],z[0],k/n),v=lerp(a[1],z[1],k/n);
    const bottom=Math.max(height(x,v)+1.14,b.y-b.h+step);
    if(bottom>b.y)continue;
    f.box(x,(b.y+bottom)*.5,v,.186,b.y-bottom,.51,rib,azimuth)
   }
  }
 }
}
