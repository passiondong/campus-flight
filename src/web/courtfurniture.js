'use strict';
function equipCourts(f){
 const buckets={},hoops=[],nets=new Batch(),snow=0xf2f3e9,metal=0x346260;
 CourtPark.equip(f);
 for(let {s,x,z,w,d,c,t,angle,match} of playAreas){
  if(match!==undefined)continue;
  const pt=(u,v)=>[x+u*c-v*t,z+u*t+v*c];
  const pos=(u,v,h)=>{const [X,Z]=pt(u,v);return [X,height(X,Z)+h,Z]};
  if(s==='table_tennis'){
   let [a,h,b]=pos(0,0,.76);
   f.box(a,h,b,2.74,.11,1.525,0x406491,-angle);
   f.box(a,h+.107,b,.031,.18,1.6,snow,-angle);
   for(let i of [-1,1]){
    let [X,Z]=pt(i*.87,0);f.box(X,h-.45,Z,.18,.92,1.04,0x9fa5a3,-angle)
   }
   continue
  }
  const bucket=buckets[s]??=new Batch();
  groundPatch(bucket,x,z,w,d,angle);
  if(s==='basketball'){
   for(let sign of [-1,1]){
    const [a,b]=pt(sign*(14-1.575)*w/31.8,0);
    hoops.push([a,height(a,b)+.044,b,1,1,1,0xffffff,-angle+(sign<0?PI:0)])
   }
  }else if(s==='netball'){
   for(let sign of [-1,1]){
    let [X,Z]=pt(sign*w*.468,0),y=height(X,Z);
    f.post(X,y+1.4,Z,.067,3.29,metal);f.post(X,y+3.06,Z,.17,.083,0xe98132)
   }
  }else{
   const tennis=s==='tennis',bad=s==='badminton';
   const netHeight=tennis?1.074:bad?1.55:2.36;
   const span=Math.min(d-.24,tennis?12.7:bad?6.34:s==='volleyball'?9.55:8.64);
   const half=span*.5;
   for(let sign of [-1,1]){
    let [a,b]=pt(0,sign*half),y=height(a,b);
    f.post(a,y+netHeight*.475,b,.069,netHeight+.26,metal);
    f.post(a,y+netHeight+.086,b,.09,.084,snow)
   }
   const line=u=>netHeight-(tennis?.16:.032)*(1-u*u/half/half);
   const thickness=tennis?.893:bad?.681:.93;
   for(let j=0;j<8;j++){
    let start=-half+span*j/8,end=start+span/8;
    let a=pos(0,start,line(start)),b=pos(0,end,line(end)),v=pos(0,end,line(end)-thickness),u=pos(0,start,line(start)-thickness);
    nets.quad(a,b,v,u,0xe8ede2,Math.max(1,span*.5),3);
    const [X,Z]=pt(0,(start+end)*.5);
    f.box(X,(a[1]+b[1])*.5,Z,.041,.069,span/8+.074,snow,-angle)
   }
  }
 }
 for(let [kind,batch] of Object.entries(buckets)){
  const mat=new T.MeshLambertMaterial({map:courtLines(kind),side:T.DoubleSide});
  seasonal(mat,'roof');
  const o=batch.build(mat,false,false);
  if(o)o.name='Sport · '+kind
 }
 if(hoops.length){
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  tileRows(hoops,hoopModel(false),mat,{max:730,detail:{geo:hoopModel(true),mat,distance:52}})
 }
 if(nets.p.length){
  const n=canvas(64);n.fillStyle='#1b3436';n.fillRect(0,0,64,5);n.fillRect(0,0,5,64);
  const mat=new T.MeshLambertMaterial({map:texture(n,true),side:T.DoubleSide,transparent:true,depthWrite:false});
  nets.build(mat,false,false).name='Court nets'
 }
}
function onPlayingArea(x,z){
 for(let m of playAreas){
  let dx=x-m.x,dz=z-m.z;
  if(Math.abs(dx*m.c+dz*m.t)<m.w/2+1.6&&Math.abs(dz*m.c-dx*m.t)<m.d/2+.75)return true
 }
 return false
}
