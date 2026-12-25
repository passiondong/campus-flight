'use strict';
Apache.prototype.landingGear=function(){
 const B=this.B,{PI,sin,cos}=Math,{TAU,dye,mix}=VehicleForm;
 const tyre=this.tire,L=this.low;
 this.struts=[];
 const wheel=(B,r,w,tail=false)=>{
  const n=L?20:36;
  const shell=[[-.43,.45,.66],[-.47,.54,.76],[-.526,.671,.83],[-.519,.806,1],[-.476,.877,.93],
   [-.398,.95,.95],[-.252,.995,.95],[0,1,1],[.252,.995,.957],[.398,.95,.96],[.476,.877,.98],
   [.519,.806,1],[.526,.671,.947],[.47,.54,.96],[.43,.45,.74]];
  B.patch(tyre,n,shell.length-1,(u,v,i,j)=>{
   const [x,k,c]=shell[j],a=u*TAU;
   return [x*w,r*k*cos(a),r*k*sin(a),c]
  },false,true);
  for(let t of [-.257,0,.257])B.ring(this.black,[t*w,0,0],r*.995,r*.012,[0,PI/2,0],n,5);
  B.tube(this.edge,[-w*.457,0,0],[w*.435,0,0],r*.541,r*.541,n);
  B.tube(this.cast,[w*.437,0,0],[w*.487,0,0],r*.425,r*.424,n);
  B.ring(this.band,[w*.439,0,0],r*.511,r*.043,[0,PI/2,0],n,6);
  B.tube(this.panel,[w*.46,0,0],[w*.596,0,0],r*.317,r*.246,17);
  B.tube(this.steel,[w*.591,0,0],[w*.613,0,0],r*.127,r*.113,14);
  if(!L||!tail)for(let i=0;i<7;i++){
   const a=TAU*i/7,y=r*.369*cos(a),z=r*.369*sin(a);
   B.tube(this.black,[.481*w,y,z],[.493*w,y,z],r*.057,r*.053,8);
   const k=.63;
   B.tube(this.steel,[.583*w,y*k,z*k],[.603*w,y*k,z*k],r*.032,r*.034,6)
  }
 };
 const damper=(a,b)=>{
  const m=mix(a,b,.54),e=mix(a,b,.89);
  B.tube(this.cast,a,b,.049,.064,12);B.tube(this.panel,a,m,.084,.071,14);
  B.tube(this.rim,m,e,.047,.047,12);
  for(let u of [.056,.51,.623,.842])B.tube(this.band,mix(a,b,u),mix(a,b,u+.049),.079,.079,12)
 };
 for(let s of [-1,1]){
  const axle=[1.219*s,.348,1.045],a=[.952*s,.348,1.045];
  const tire=B.child('Apache · main wheel '+(s>0?'L':'R'),axle);
  if(s<0)tire.node.rotation.y=PI;
  wheel(tire,.348,.245);
  B.tube(this.edge,a,axle,.09,.069,16);
  B.tube(this.cast,[s*.393,.968,.182],a,.061,.073,10);
  B.tube(this.edge,[s*.43,.919,1.775],a,.043,.064,10);
  B.tube(this.cast,[s*.349,.918,1.003],a,.044,.055,9);
  damper([s*.847,1.441,1.619],a);
  B.oval(this.panel,[s*.9,1.266,1.519],[.118,.131,.184],[.39,0,0],15,8);
  B.wire(this.black,[[s*.565,.81,.493],[s*.79,.503,.714],[s*.88,.269,.91],[s*.991,.365,1.075],[s*.892,.708,1.289]],.015,6,17);
  const plate=B.child('Apache · shock shroud',[s*.898,.857,1.332],[.491,0,s*.089]);
  plate.box(this.accent,[0,0,0],[.204,.245,.201],.045);
  plate.box(this.edge,[0,-.09,0],[.211,.043,.209],.017);
  for(let i=0;i<3;i++)plate.tube(this.band,[s*.053,-.051+i*.049,.094],[s*.053,-.051+i*.049,.106],.014,.014,6)
 }
 const tail=B.child('Apache · tailwheel',[0,.183,-9.238]);
 wheel(tail,.183,.14,true);
 for(let s of [-1,1]){
  const a=[.092*s,.183,-9.238],b=[.117*s,.451,-9.208];
  B.tube(this.edge,a,b,.032,.027,8);
  B.tube(this.band,[s*.147,.671,-8.474],b,.028,.032,8);
  B.tube(this.cast,[s*.094,.861,-8.726],b,.022,.021,9);
  B.tube(this.steel,[s*.104,.576,-9.076],b,.029,.029,8)
 }
 B.tube(this.edge,[0,.281,-9.137],[0,.497,-9.237],.073,.073,12);
 B.tube(this.cast,[0,.43,-9.246],[0,1.218,-8.634],.037,.042,10);
 B.tube(this.rim,[0,.596,-9.119],[0,.746,-8.994],.032,.032,11)
};
Apache.prototype.turret=function(){
 const B=this.B,{PI}=Math;
 // Twin optical windows and a belly-mounted floodlight. Its free gimbal
 // tracks the direction of view for the campus sight-seeing camera.
 const cradle=B.child('Apache · survey head',[0,1.424,4.402]);
 for(let s of [-1,1]){
  cradle.box(this.armor,[s*.343,.049,0],[.104,.446,.346],.048,[.265,0,0]);
  cradle.tube(this.accent,[s*.332,0,0],[s*.425,0,0],.143,.114,18);
  cradle.tube(this.cast,[s*.418,0,0],[s*.434,0,0],.073,.079,15)
 }
 cradle.box(this.accent,[0,.267,-.028],[.722,.169,.337],.063);
 const eyes=this.move(cradle.child('Apache · camera gimbal'));
 this.head=eyes.node;
 eyes.oval(this.edge,[0,0,0],[.335,.286,.322],null,26,14);
 eyes.tube(this.edge,[-.316,0,0],[.316,0,0],.267,.267,24);
 for(let s of [-1,1]){
  eyes.oval(this.panel,[s*.207,.007,.08],[.159,.254,.225],null,18,12);
  const at=eyes.child('Apache · optic '+s,[s*.142,.019,.241],[0,s*.127,0]);
  at.box(this.cast,[0,0,0],[.261,.29,.172],.052);
  at.box(this.black,[0,0,.076],[.233,.217,.072],.029);
  const n=s>0?.084:.066;
  at.tube(this.band,[0,0,.109],[0,0,.133],n,n,19);
  at.tube(this.lens,[0,0,.132],[0,0,.14],n*.88,n*.88,20);
  at.oval(s>0?this.sapphire:this.lens,[0,0,.141],[n*.71,n*.71,.021],null,17,9);
  at.oval(this.rim,[-n*.34,n*.281,.158],[.012,.007,.004],null,10,6);
  at.ring(this.steel,[0,0,.134],n*.94,.003,null,17,5)
 }
 const support=B.child('Apache · inspection light',[0,.824,2.277]);
 support.box(this.black,[0,.073,-.106],[.48,.161,.664],.064);
 support.tube(this.edge,[0,.029,0],[0,-.092,0],.182,.142,17);
 for(let s of [-1,1]){
  support.tube(this.cast,[s*.212,.073,-.21],[s*.174,-.167,.097],.038,.039,9);
  support.tube(this.cast,[s*.216,.084,.257],[s*.167,-.129,.067],.038,.031,9);
  support.tube(this.band,[s*.189,.073,-.179],[s*.253,-.26,-.011],.016,.018,7)
 }
 const light=support.child('Apache · landing light',[0,-.147,.129],[.51,0,0]);
 light.oval(this.accent,[0,0,0],[.174,.144,.216],null,20,10);
 light.tube(this.black,[0,0,.111],[0,0,.179],.123,.116,17);
 light.tube(this.lamp,[0,0,.18],[0,0,.188],.092,.092,18);
 light.ring(this.steel,[0,0,.189],.107,.012,null,17,6)
};
