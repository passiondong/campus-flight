'use strict';
// Three hinged leaves. The rear frame swings up as the centre fold reverses;
// the whole assembly then settles under the tonneau. The windscreen stays put.
SLRoadster.prototype.canopy=function(){
 const {PI,cos,sin}=Math;
 const {list,interp,mix,dye}=VehicleForm;
 const B=this.frame,L=this.low,canvas=dye(this.wrap,0x201f25);
 const weld=this.felt,end=this.cloth,rim=this.nickel;
 this.leaves=[];this.quarters=[];
 const widths=[.71,.681,.674,.671],rises=[.029,.039,.043,.038];
 this.lengths=[.559,.45,.51];
 for(let i=0;i<3;i++){
  const leaf=B.child(['SL · glass bow','SL · folding rail','SL · header'][i]);
  const len=this.lengths[i];
  const surface=(q,v,bias=0)=>{
   const w=interp(widths[i],widths[i+1],v),rise=interp(rises[i],rises[i+1],v);
   return [q*w,bias-q*q*rise+.009*sin(v*PI)+.006,v*len]
  };
  const patch=(a,b,c,d,m=canvas)=>{
   leaf.patch(m,L?9:16,5,(u,v)=>surface(interp(a,b,u),interp(c,d,v)),true)
  };
  if(i===0){
   patch(-1,1,0,.127);patch(-1,1,.87,1);
   patch(-1,-.703,.127,.87);patch(.703,1,.127,.87);
   patch(-.703,.703,.127,.87,this.glass);
   for(let v of [.125,.87])leaf.wire(weld,list(15,t=>surface(-.705+t*1.41,v)),.015,6,15);
   for(let s of [-1,1])leaf.wire(weld,list(8,t=>surface(.703*s,.118+.758*t)),.015,7,8);
   for(let k=0;k<6;k++){
    const points=list(9,t=>surface(-.692+1.384*t,.19+.117*k));
    leaf.wire(this.carbon,points,.0016,4,10)
   }
  }else patch(-1,1,0,1);
  for(let s of [1,-1]){
   const seam=t=>surface(s*.885,t,.002);
   leaf.wire(end,list(8,seam),.004,5,10);
   leaf.wire(weld,list(9,t=>surface(s,t,-.014)),.024,7,11);
   leaf.wire(rim,list(8,t=>surface(s*1.019,t,-.016)),.0053,5,8);
   leaf.tube(this.steel,surface(s*.969,0,-.018),surface(s*.97,1,-.018),.015,.014,7);
   if(i!==2)leaf.tube(this.steel,surface(s*.912,1,-.013),surface(s,1,-.014),.023,.023,9)
  }
  leaf.wire(weld,list(16,t=>surface(t*2-1,1,-.006)),i===2?.017:.008,6,18);
  this.leaves.push(leaf.node)
 }
 for(const s of [1,-1]){
  const front=B.child('SL · side glass');
  const quarter=B.child('SL · quarter glass');
  const edge=(u,t)=>mix([.805*s,.887+.035*(1-u),-.89+1.423*u],[.665*s,1.29+.013*sin(u*PI),-.916+.757*u],t);
  front.patch(this.glass,12,3,(u,v)=>edge(u,v));
  front.wire(this.steel,list(6,t=>edge(0,t)),.008,5,8);
  quarter.patch(this.glass,4,3,(u,t)=>mix([.77*s,.937,-1.384+.494*u],[.669*s,1.276,-1.069+.155*u],t));
  quarter.wire(this.piano,list(7,t=>mix([.775*s,.937,-1.384],[.669*s,1.276,-1.069],t)),.028,8,7);
  this.quarters.push({front:front.node,quarter:quarter.node,s})
 }
};
SLRoadster.prototype.setRoof=function(t){
 const {PI,cos,sin}=Math,{interp,smooth,bound}=VehicleForm;
 t=this.roof=bound(t);
 const fold=1-t,rise=smooth(0,.56,fold),lower=smooth(.49,.962,fold);
 const a0=.692+.367*rise-1.075*lower;
 const a1=interp(.075,PI-.087,smooth(.087,.79,fold));
 const a2=-.034+.481*Math.sin(PI*smooth(0,.637,fold))+.047*lower;
 let y=.963-.154*lower,z=-1.519-.243*lower;
 for(let i=0;i<3;i++){
  const node=this.leaves[i],a=[a0,a1,a2][i];
  node.position.set(0,y,z);node.rotation.x=-a;node.visible=t>.0025;
  y+=this.lengths[i]*sin(a);z+=this.lengths[i]*cos(a)
 }
 const f=smooth(.842,1,t);
 for(let {front,quarter,s} of this.quarters){
  front.visible=quarter.visible=f>.005;
  front.position.set(-.023*s*(1-f),-.466*(1-f),0);quarter.position.copy(front.position)
 }
 this.headEnd=[y,z]
};
SLRoadster.prototype.moveRoof=function(dt){
 if(this.roof===this.target)return false;
 const step=dt/3.85;
 this.setRoof(Math.abs(this.target-this.roof)<=step?this.target:this.roof+Math.sign(this.target-this.roof)*step);
 return true
};
