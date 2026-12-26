'use strict';
// The inlet below Liangjiang North Road is visible in the Jiulonghu air views.
// Keep the mapped water polygons and put the quay on their eastern bank.
function lakeApron(x,z){
 if(D.k!=='seu'||x> -318||x< -557||Math.abs(z+360)>72)return false;
 const dx=x+391.7,dz=z+360,u=dx*.99755-dz*.06994,v=dz*.99755+dx*.06994;
 return (v> -48&&v<23&&u> -148&&u<33)||(v>=23&&v<41&&u> -69&&u<45)
}
function lakeForecourt(s){
 const grey=0xb7b7b0,buff=0xdedbd2,brown=0x887e71;
 const floor=.19;
 deckSlab(s,-89.83,-22.9,85.48,38.37,floor,2.26,grey);
 deckSlab(s,-66.47,6.95,95.46,21.57,floor,1.78,buff);
 deckSlab(s,-41.95,25.27,42.96,15.12,floor,1.79,buff);
 deckSlab(s,-19.4,-.2,64,24.7,floor,1.44,buff);
 // Stepped western quay with a small projection at the end of the promenade.
 for(let j=0;j<12;j++){
  let x=-132.75-j*.94,h=.21-j*.157;
  deckSlab(s,x,-21.31,.945,35.16,h,h+2.3,j%2?0xdbdcd7:0xd3d3cc)
 }
 for(let j=0;j<8;j++){
  let h=.19-j*.167;
  deckSlab(s,-123.48,-3.39+j*.74,18.5,.75,h,h+2.2,grey)
 }
 for(let j=0;j<7;j++)deckSlab(s,-114.47-.82*j,10.56,.83,14.46,.18-j*.136,1.27,buff);
 for(let j=0;j<5;j++)deckSlab(s,-41.95,33.24+j*.73,42.9,.74,.19-j*.131,1.18,grey);
 for(let side of [-1,1]){
  s.box(-81.98,1.05,-22.53+side*14.75,52.4,2.23,.74,brown);
  s.box(-81.98,2.24,-22.53+side*14.75,52.66,.21,1.01,pearl);
  for(let j=0;j<17;j++)s.box(-105.76+2.95*j,.237,-22.1+side*17,2.81,.054,2.52,0x929690)
 }
 s.box(-107.91,1.1,-22.53,.52,2.14,29.78,brown);
 s.box(-107.91,2.23,-22.53,.83,.21,30.24,pearl);
 for(let j=0;j<7;j++)s.box(-118.67,.215,-36.12+5.1*j,21.5,.04,.15,0x7d7d76);
 const shapes=[
 [[-111,-.42],[-111,14.93],[-90.5,14.93],[-81,-.42]],
 [[-75,-.42],[-84.27,14.94],[-65.5,14.94],[-73.4,-.42]],
 [[-60.51,8.52],[-46.13,30.11],[-60.51,30.11]],
 [[-54.23,7.05],[-40.87,26.04],[-31.11,26.04],[-45.23,7.05]]];
 for(let [i,ps] of shapes.entries()){
  s.mass(ps,.19,.32,0,grey,i%2?0x65664a:0x948464);
  for(let j=0;j<ps.length;j++){
   let [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length];
   s.box((x+u)/2,.49,(z+v)/2,Math.hypot(x-u,z-v),.28,.48,pearl,Math.atan2(v-z,u-x))
  }
 }
 for(let i=0;i<6;i++)planter(s,-108.8+i*3.37,.51,11.97,3.28,2.7,.12,0x857a65,0x718342);
 for(let i=0;i<3;i++)planter(s,-102.3+i*5.47,.51,4.52,5.21,3.2,.12,0x857a65,0x819048);
 // Alternating sandstone seams, sedge beds and flush drainage channels.
 for(let [x,X,z]of[[-106,-50,-3.977],[-86,-66,-1.753],[-55,-39,3.236],[-132,-111,-4.637]]){
  s.box((X+x)*.5,.237,z,X-x,.034,.153,0x615e59);
  s.box((X+x)*.5,.249,z+.194,X-x,.018,.062,0x9c9487)
 }
 for(let i=0;i<6;i++){
  SlopeGarden.bed(s,-108.93+i*1.91,1.675,-108.93+i*1.91,12.76,1.68,.741,i%3?0:2,.771);
  SlopeGarden.bed(s,-83.5+i*1.511,13.763,-74.103+i*.266,1.001,1.38,.68,i%3?0:1,.511)
 }
 SlopeGarden.bed(s,-51.99,10.534,-41.223,25.141,2.924,.694,1,.574);
 SlopeGarden.bed(s,-46.32,9.384,-35.569,24.249,2.06,.63,2,.566);
 for(let x of [-123,-110,-66])for(let z of [-40,1]){
  s.post(x,2.32,z,.085,4.76,0x646467);
  s.post(x,4.79,z,.28,.31,pearl)
 }
}
function civilWing(s,wide,depth,eco=false){
 const cream=0xe4ddce,lintel=0xd4cfc3,teal=0x5c7179,h=s.b.h;
 const run=(x,z,w,d)=>{
  const n=s.b.l;
  s.block(x,z,w,d,-1.95,h+1.95,n,cream,teal,0);
  for(let j of [-1,1]){
   const steps=Math.ceil((w-8)/4.24);
   for(let t=0;t<=steps;t++){
    const u=x+(w-8)*(t/steps-.5);
    s.box(u,h*.51,z+j*d*.5,.59,h,.85,cream);
    s.box(u,h-1.24,z+j*(d*.5+.26),.91,.39,.9,lintel)
   }
   for(let k=1;k<=n;k++)s.box(x,h*k/n-.04,z+j*d*.5,w+.55,.37,.87,lintel);
   for(let side of [-1,1]){
    const u=x+side*(w*.5-2.1);
    s.box(u,h*.5,z+j*d*.5,4.17,h,1.13,cream);
    s.box(u,h*.54,z+j*(d*.5+.64),2.45,h-2.22,.14,teal);
    s.box(u,h*.54,z+j*(d*.5+.78),.14,h-2.13,.14,lintel)
   }
  }
  for(let side of [-1,1]){
   let u=x+side*w*.5;
   for(let j=-2;j<=2;j++)s.box(u,h*.5,z+j*3.34,1.12,h,.76,cream);
   s.box(u,h+.22,z,1.81,.79,d+2.84,pearl)
  }
  solarRoof(s,x,z,h+.61,w-1.77,d-1.52,Math.round(w/2),9);
  for(let j of [-1,1])s.box(x,h+.47,z+j*d*.5,w+.91,.72,.88,pearl)
 };
 if(eco){
  run(-3.91,-22.93,56.42,17.69);
  run(-1.23,21.73,65.27,17.64);
  s.block(17.95,-.61,12.4,27.68,-1.81,h+1.7,s.b.l,cream,teal,0);
  solarRoof(s,17.95,-.6,h+.61,11.37,27.56,6,13);
  lobby(s,-1.2,30.84,.1,8,3)
 }else{run(0,0,wide,depth);lobby(s,0,depth*.5+.12,.07,6.3,3)}
}
function northLakeBridge(pts){
 return D.k==='seu'&&Math.abs(pts[0][0]+594.6)<.42&&Math.abs(pts[0][1]+408)<.42
}
function roadLift(distance,length,lake){
 return .21+Math.sin(PI*distance/length)*(lake?3.06:Math.min(length*.013,1.4))
}
function archSpan(f,foot,path,raised,w){
 const col=0xb6b5ad,bright=0xdad9ce;
 const {at,length}=path,span=length/3;
 const p=(d,offset,rise)=>{let [x,z]=at(d,offset);return[x,height(x,z)+rise,z]};
 const top=(d,offset)=>{let [x,z]=at(d,offset);return[x,raised(d,x,z)-.19,z]};
 for(let j=0;j<3;j++){
  let center=j*span+span*.5;
  function arc(i){
   let t=PI*i/20,d=center-(span*.5-.74)*Math.cos(t);
   let [x,z]=at(d),r=(raised(d,x,z)-height(x,z)-.68)*Math.sin(t)-.12;
   return [d,r]
  }
  for(let i=0;i<20;i++){
   let [s,y]=arc(i),[e,Y]=arc(i+1);
   for(let side of [-1,1]){
    let a=side*w*.56;
    foot.quad(p(s,a,y),p(e,a,Y),top(e,a),top(s,a),col);
    a+=side*.06;
    foot.quad(p(s,a,y),p(e,a,Y),p(e,a,Y+.22),p(s,a,y+.22),bright)
   }
   foot.quad(p(s,-w*.56,y),p(s,w*.56,y),p(e,w*.56,Y),p(e,-w*.56,Y),0x625f57)
  }
 }
 for(let i=0;i<=3;i++){
  const d=span*i,[x,z,a]=at(d),h=raised(d,x,z),low=height(x,z)-.75;
  f.box(x,(low+h)/2,z,1.52,h-low,w*1.15,col,a);
  for(let side of [-1,1]){
   let [x,z]=at(d,side*w*.5);
   f.box(x,h+.59,z,.64,1.27,.72,bright,a);
   f.post(x,h+3.23,z,.09,5.87,0x868a91);
   f.post(x,h+6.2,z,.235,.43,pearl)
  }
 }
}
