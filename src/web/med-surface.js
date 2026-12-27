'use strict';
// Floor patterns calibrated to the four NUS Libraries virtual tours.
// Material coordinates are continuous in metres across adjoining tiles.
const MedSurface=(()=>{
 function grain(){
  return `
   vec2 ft=roomPos.xz;
   vec2 xy=floor(ft*1.1765),st=fract(ft*1.1765);
   float isPlank=step(27.2,ft.y)*step(8.8,roomPos.y)*(1.-step(12.,roomPos.y));
   float hue=step(diffuseColor.g,diffuseColor.r-.065);
   float odd=mod(xy.x+xy.y,2.);
   float tri=step(mix(st.x,1.-st.x,odd),st.y);
   vec2 stairs=vec2(39.3,.371);
   float ix=floor(ft.x*4.31);
   vec2 plank=vec2(ix,floor(ft.y*.733+fract(ix*17.382)));
   float speckle=fract(sin(dot(mix(xy,plank,isPlank),stairs))*771.84);
   float level=fract(speckle*.984+tri*.346);
   float fibre=texture2D(roomSurface,vec2(ft.x*1.92,ft.y*.271)).r;
   vec3 shades=mix(vec3(.392,.374,.346),vec3(.968,.952,.927),level)*.91;
   vec3 accent=mix(vec3(.994,.493,.194),vec3(.977,.939,.786),.183+.481*tri);
   if(roomPos.x>0.)accent=mix(vec3(.783,.668,.129),vec3(.981,.899,.315),level);
   shades=mix(shades,accent,hue*step(.712,speckle));
   vec3 floorSlats=mix(vec3(.232,.224,.213),vec3(.814,.711,.536),speckle);
   shades=mix(shades,floorSlats,isPlank);
   diffuseColor.rgb*=shades*(.903+.498*fibre);
  `
 }
 function deck(r,x,y,z,w,d,tone=0xf1f0e9){
  r.part('inlay',x,y+.005,z,w,.022,d,tone)
 }
 function ceiling(r,x,z,hi,w,d,cols,rows,kind=0){
  const y=hi-.562,dx=w/cols,dz=d/rows;
  r.part(kind===1?'stone':'soffit',x,y,z,w,.056,d,0xedece6);
  for(let i=0;i<cols;i++){
   const u=x+(i+.5-cols*.5)*dx;
   if(kind===1)r.box(u+dx*.439,y-.034,z,.071,.024,d-.382,0x20272d);
   for(let j=0;j<rows;j++){
    const v=z+(j+.5-rows*.5)*dz;
    if(kind===1){
     r.round(u,y-.043,v,.103,.038,0xbebdb9);
     r.lamp(u,y-.071,v,.149,.03,.146,0xfffbec)
    }else{
     const a=kind===2?1.047:.57,b=kind===2?.217:.572;
     r.box(u,y-.035,v,a+.048,.031,b+.043,0xbdbec0);
     r.lamp(u,y-.056,v,a,.017,b,0xf9fffe)
    }
    if((5*i+3*j)%4!==2)continue;
    r.box(u-.61,y-.049,v+.332,.399,.055,.391,0xd0d3ce);
    for(let k=0;k<4;k++){
     const size=.317-k*.078;
     r.box(u-.61,y-.077-.006*k,v+.332,size,.015,size,k%2?0xd1d1c8:0x747878)
    }
   }
  }
 }
 function label(r,t,x,y,z,width,a=0,sub=''){
  r.print.sign(t,x,y,z,width,sub?.474:.273,a,'#193457','#f7f7ee',sub)
 }
 function strip(r,x,y,z,w,d,color=0xdfddd5,angle=0){
  r.part('stone',x,y+.006,z,w,.023,d,color,-angle)
 }
 function display(r,x,y,z,w,h,angle,title,sub){
  r.box(x,y,z,w+.099,h+.098,.06,0x1a232e,angle);
  return r.print.sign(title,x+.039*Math.sin(angle),y,z+.039*Math.cos(angle),w,h,angle,'#21445a','#fcfcf1',sub)
 }
 return {grain,deck,ceiling,label,strip,display}
})();
