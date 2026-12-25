'use strict';
Apache.prototype.canopy=function(){
 const B=this.B,{list,mix,dye}=VehicleForm;
 const pane=this.glass,rubber=this.black,frame=this.panel;
 const left=[
  [.435,2.858,.891],[.419,2.792,1.989],[.389,2.473,2.894],
  [.378,2.037,3.299],[.511,1.711,3.268],[.613,1.796,2.819],
  [.651,2.022,2.007],[.671,2.049,1.426]
 ];
 const ridge=left.slice(0,4).map(([x,y,z])=>[-x,y,z]);
 this.windows=[];let section=B,glazing;
 const seam=(path,rad=.023,m=this.armor,closed=false)=>{
  for(let i=1;i<path.length+(closed?1:0);i++){
   const a=path[i-1],b=path[i%path.length];
   section.tube(m,a,b,rad,rad,8);
   section.oval(m,b,[rad,rad,rad],null,8,5)
  }
 };
 const cover=(points,r=.025)=>{
  section.panel(pane,points);
  seam(points,r,rubber,true);
  this.windows.push(points)
 };
 for(let s of [-1,1]){
  const [a,b,c,d,e,f,g,h]=left.map(([x,y,z])=>[x*s,y,z]);
  const p=([x,y,z],u)=>[x+u*s,y,z];
  const rim=[a,b,g,h];
  const s0=[s*.646,1.582,.862],s1=[s*.663,1.591,1.412],s2=[s*.654,1.621,1.998];
  const s3=[s*.499,1.478,3.317],aft=[s*.59,2.512,.541];
  // Distinct silhouettes of the two doors. The right-hand nose cheek
  // drops gently below the observer's sight line.
  B.panel(this.panel,[s0,s1,h,a,aft]);
  B.panel(this.armor,[s1,s2,g,h]);
  B.panel(this.panel,[s2,s3,e,f,g]);
  B.panel(this.accent,[aft,a,[.51*s,2.914,.681],[s*.529,2.812,.306]]);
  B.panel(this.armor,[d,e,s3,[.359*s,1.663,3.647],[.357*s,1.946,3.53]]);
  // Articulated upper port canopy. Keep the roof rail and step fixed.
  if(s>0){
   const hinge=this.move(B.child('Apache · pilot canopy',[.428,2.827,1.441]));
   this.door=hinge.node;
   section=glazing=hinge.child('Pilot glazing',[-.428,-2.827,-1.441])
  }
  cover(rim,.034);
  seam(rim.map(v=>p(v,.019)),.027,frame,true);
  section=B;
  cover([b,c,d,e,f,g],.031);
  seam([b,c,d,e,f,g].map(v=>p(v,.017)),.026,frame,true);
  const dash=[p(h,.009),p(g,.009),p(f,.012),p(e,.012)];
  seam(dash,.012,this.edge);
  B.tube(this.edge,p(b,.026),p(g,.026),.037,.037,8);
  B.tube(this.accent,p(a,.031),p(h,.028),.033,.047,9);
  const casing=[p(h,.016),p(g,.016),p(s2,.029),p(s1,.032)];
  seam(casing,.0075,this.accent,true);
  for(let [y,z,x] of [[2.201,1.192,.628],[2.624,.981,.514],[1.764,1.871,.686],[1.73,2.658,.642]]){
   const hardware=s>0&&y>2.1?glazing:B;
   hardware.box(this.cast,[x*s,y,z],[.064,.048,.223],.015);
   hardware.box(this.steel,[x*s,y+.019,z],[.074,.014,.114],.005)
  }
  for(let [z,y,x] of [[1.232,1.733,.676],[2.429,1.639,.681]]){
   B.tube(this.black,[s*(x+.057),y,z-.117],[s*(x+.057),y,z+.12],.015,.015,8);
   for(let j of [-1,1])B.tube(this.edge,[s*(x-.046),y,z+j*.094],[s*(x+.057),y,z+j*.094],.023,.017,7)
  }
  if(!this.low)for(const [a,b] of [[rim[0],rim[1]],[rim[1],c],[rim[1],g],[g,h],[h,rim[0]],[f,e],[g,f],[c,d]]){
   const n=Math.round(Math.hypot(...a.map((v,i)=>v-b[i]))/.086);
   for(let j=0;j<n;j++){
    const at=p(mix(a,b,(j+.5)/n),.047);
    B.tube(this.steel,p(at,-.008),p(at,.002),.008,.008,6)
   }
  }
  // Tubular steps and handholds.
  for(let j=0;j<2;j++){
   const x=(j?1.043:1.16)*s,z=j?2.48:1.106,y=.914+j*.092;
   const bar=[[x*.679,y+.083,z-.271],[x,y,z-.24],[x,y,z+.224],[x*.642,y+.08,z+.28]];
   seam(bar,.023,this.cast);
   B.box(this.band,[x,y,z],[.103,.026,.285],.011);
   for(let k=0;k<5;k++)B.box(this.steel,[x,y+.01,z-.105+k*.052],[.091,.009,.009])
  }
 }
 const [a,b,c,d]=left,[e,f,g,h]=ridge;
 B.quad(this.armor,a,b,f,e);
 B.box(this.panel,[0,2.842,1.391],[.86,.069,1.093],.034,[.058,0,0]);
 cover([b,c,g,f],.027);
 cover([c,d,h,g],.029);
 for(let i=0;i<4;i++){
  const [x,y,z]=left[i];
  B.box(frame,[0,y+.009,z+.009],[2*x+.087,.069,.067],.027,[i===3?.889:.22,0,0])
 }
 // Two short wiper arms are narrow enough to preserve the view forward.
 for(let [x,y,z,top] of [[.32,2.075,3.288,false],[-.341,2.786,2.097,true]]){
  B.oval(this.cast,[x,y,z],[.046,.032,.029],null,12,7);
  const q=top?[-.122,2.751,2.193]:[.058,2.116,3.252];
  B.tube(this.cast,[x,y,z],q,.011,.009,6);
  B.tube(this.black,top?[-.355,2.785,2.081]:[-.18,2.101,3.263],top?[.119,2.715,2.306]:[.296,2.134,3.235],.01,.01,6)
 }
 B.quad(this.accent,[.379,2.019,3.299],[-.379,2.019,3.299],[-.323,1.888,4.073],[.323,1.888,4.073]);
 B.box(this.edge,[0,1.585,3.369],[.823,.213,.593],.048,[.071,0,0]);
 const cone=this.loft(B,this.armor,[[3.253,.404,1.474,2.033,.567],[3.386,.411,1.46,1.997,.622],
  [3.799,.373,1.386,1.906,.702],[4.069,.326,1.404,1.886,.783],[4.234,.27,1.472,1.842,.931]],24,15);
 this.bandLine(B,cone,3.66,0,.0066,this.accent);
 this.bandLine(B,cone,3.961,0,.012,this.accent)
};
Apache.prototype.visor=function(){
 const B=this.B,{PI,cos,sin}=Math;
 for(let s of [1,-1]){
  const at=[s*.548,1.773,3.317];
  const fair=B.child('Apache · forward blister',at,[0,.367*s,-.083*s]);
  fair.oval(this.accent,[0,0,0],[.092,.096,.245],null,17,9);
  fair.tube(this.cast,[0,0,.084],[0,0,.203],.086,.076,15);
  fair.tube(this.lens,[0,0,.207],[0,0,.213],.056,.056,16);
  fair.ring(this.steel,[0,0,.211],.058,.006,null,16,5);
  fair.oval(this.amber,[0,0,.216],[.032,.032,.018],null,13,7);
  B.box(this.accent,[s*.379,2.893,1.019],[.071,.067,.215],.025);
  B.tube(this.cast,[s*.389,2.903,1.103],[s*.445,3.017,1.239],.014,.012,6)
 }
 B.tube(this.armor,[0,1.789,4.154],[0,1.983,4.154],.168,.146,19);
 B.box(this.carbon,[0,1.996,4.184],[.313,.221,.309],.052);
 B.box(this.armor,[0,2.078,4.187],[.34,.102,.322],.039);
 B.box(this.lens,[.076,1.971,4.33],[.123,.086,.041],.019);
 B.oval(this.sapphire,[-.071,1.962,4.334],[.074,.055,.028],null,16,8);
 B.tube(this.cast,[0,1.412,4.102],[0,1.412,4.282],.261,.269,25);
 B.ring(this.steel,[0,1.405,4.269],.244,.017,null,24,7)
};
