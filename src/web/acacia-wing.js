'use strict';
// The Learn Lobes take their own angles from the map. Each has an entrance
// on the elevated gallery and one on the lower level of the open court.
const AcaciaWing=(()=>{
 const {U,K,ivory,white,linen,clay,grey,steel,coal,teal,oak,walnut,glazing}=CollegeSouth;
 const {floor,wall,pier}=CollegeGarden;
 const {uplight}=CollegeRooms;
 function floorFront(r,X,Z,y,east,north,title,secondary){
  const top=y+3.863,dir=north?-1:1,z=Z*dir;
  // The avenue face is glazed. Recessed frames behind deep white
  // returns break up the afternoon sun on the south and west faces.
  if(east){
   glazing(r,[[X,-Z],[X,-2.048]],y,top,1.41,steel,null,false);
   glazing(r,[[X,2.048],[X,Z]],y,top,1.41,steel,null,false);
   r.box(X,y+3.403,0,.214,.947,4.117,ivory);
   r.print.sign(title,X+.118,y+3.402,0,3.96,.702,PI/2,'#263949','#fff7de',secondary);
   for(let k of [-1,1]){
    pier(r,X,y,k*2.143,3.864,.206,steel);
    r.box(X,y+1.212,k*2.113,.259,.211,.092,0xe27844)
   }
   glazing(r,[[X,Z],[-X,Z],[-X,-Z],[X,-Z]],y,top,1.357,steel,null,false)
  }else{
   glazing(r,[[-1.769,z],[-X,z],[-X,-z],[X,-z],[X,z],[1.769,z]],y,top,1.386,steel,null,false);
   r.box(0,y+3.456,z,3.636,.821,.29,ivory);
   r.door(0,y,z,2.357,2.796,dir,title,secondary);
   for(let j of [-1,1])pier(r,j*1.821,y,z,3.922,.195,steel)
  }
  for(let j of [-1,1]){
   const a=X*j,b=Z*j;
   for(let k=-2;k<=2;k++){
    if(!(east&&j>0&&k===0))pier(r,a+j*.08,y,k*(Z-.169)*.5,3.867,.357);
    if(!(!east&&j===dir&&k===0))pier(r,k*(X-.169)*.5,y,b+.056*j,3.867,.357)
   }
   for(let i=-4;i<=4;i++){
    const u=i*X/4.579,v=i*Z/4.581;
    const start=y+(y===U?.431:1.493),h=top-start;
    if(!(east&&j>0&&Math.abs(v)<2.688)){
     r.box(X*j+j*.153,y+3.232,v,.29,.206,Z*.482,ivory);
     if(j<0){
      r.box(j*(X+.161),start+h*.5,v,.083,h,Z*.193,0x45807e);
      for(let n of [-1,1])r.box(j*(X+.45),start+h*.5,v+n*Z*.094,1.005,h,.122,ivory)
     }
    }
    if(!(!east&&dir===j&&Math.abs(u)<2.638)&&!(east&&j<0)){
     r.box(u,y+3.229,j*(Z+.228),X*.48,j>0?.183:.266,.391,white);
     if(i%2&&y===U)r.box(u,y+1.993,j*(Z+.181),.184,3.857,.737,ivory)
    }
   }
  }
  uplight(r,0,y,0,X*1.943,Z*1.941,3.73,linen);
  // Continuous glazing takes a darker band near the soffit.
  for(let j of [-1,1]){
   r.box(j*X,top-.091,0,.529,.414,Z*2+.371,ivory);
   r.box(0,top-.101,j*Z,2*X+.383,.392,.52,ivory)
  }
 }
 function build(s,south){
  s.base=0;
  const X=south?9.538:10.547,Z=south?11.9:10.071;
  const r=new CollegeSouth.Commons(s,'Acacia · '+(south?'South':'West')+' Learn Lobe',0,0,K,25,4.126,27);
  r.viewBounds=[0,K+2,0,X+.1,Z+.012];
  floor(r,-X-.123,X+.124,-Z-.117,Z+.116,K,0xded7c7,'frWalk',.317);
  wall(r,-X+.058,X-.062,-Z+.039,Z-.039,K-5.104,4.794,0xbfbdb3);
  floor(r,-X-.189,X+.183,-Z-.186,Z+.173,U,0xe2dac9,'tile',.234);
  floorFront(r,X,Z,U,south,false,south?'READING ROOM':'SEMINAR ROOM',south?'SOUTH LEARN LOBE':'WEST LEARN LOBE');
  floorFront(r,X,Z,K,!south,south,south?'WRITING CENTRE':'PROJECT SPACE',south?'MULTIMEDIA LAB':'WEST LEARN LOBE');
  floor(r,-X-.172,X+.173,-Z-.155,Z+.161,U+4.054,grey,'stone',.223);
  for(let j of [-1,1]){
   r.box(0,U+4.208,j*(Z+.092),2*X+.408,.638,.347,white);
   r.box(j*(X+.084),U+4.208,0,.341,.642,2*Z+.375,white);
   r.box(0,U-.113,j*(Z+.248),2*X+1.31,.127,.816,white);
   r.box(j*(X+.252),U-.113,0,.814,.131,2*Z+1.288,white);
   for(let k=0;k<29;k++){
    const x=(k-14)*X/14,z=(k-14)*Z/14;
    r.box(x,U+4.408,j*(Z+.861),.111,.137,1.639,grey);
    r.box(j*(X+.825),U+4.407,z,1.594,.124,.12,grey)
   }
  }
  r.box(0,U+4.189,0,X*1.61,.277,Z*1.227,0x889094);
  for(let i=-2;i<=2;i++)for(let j of [-1,1]){
   const u=i*2.648,v=j*2.633;
   r.box(u,U+4.517,v,2.026,.439,3.146,0x788084);
   for(let l=-4;l<=4;l++)r.box(u,U+4.774,v+l*.344,2.071,.119,.168,0xb4bec0)
  }
  if(south){
   AcaciaWorkshop.reading(r);AcaciaWorkshop.writing(r)
  }else{
   AcaciaWorkshop.classroom(r,U);AcaciaWorkshop.classroom(r,K)
  }
  r.finish();
  return true
 }
 return {build,rooms:AcaciaWorkshop.rooms}
})();
