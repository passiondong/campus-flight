'use strict';
// Glass panels and the printing on the blue post pads share one geometry
// per material. Keep the light furniture instanced, including the away end.
function peachPads(rows){
 const c=canvas(192,808);
 c.fillStyle='#2a4789';c.fillRect(0,0,192,808);
 c.drawImage(SEUWays.crest(false,true).canvas,18,22,156,156);
 c.fillStyle='#ebe7cb';c.textAlign='center';c.textBaseline='middle';
 c.font='bold 124px KaiTi,STKaiti,SimSun,serif';
 for(let i=0;i<4;i++)c.fillText('东南大学'[i],96,275+i*141);
 const pad=new T.PlaneGeometry(.314,1.342);
 pad.rotateY(-PI*.5);pad.translate(2.522,1.245,0);
 tileRows(rows,pad,new T.MeshLambertMaterial({map:texture(c)}),{span:117,max:144,cast:false});
 const board=new T.PlaneGeometry(1.773,1.053);
 board.rotateY(-PI*.5);board.translate(.389,3.454,0);
 const glass=new T.MeshStandardMaterial({color:0xc6d7dd,roughness:.247,metalness:.081,side:T.DoubleSide,transparent:true,opacity:.473,forceSinglePass:true,depthWrite:false});
 tileRows(rows,board,glass,{span:116,max:645,cast:false})
}
function equipCourts(f){
 const buckets={},hoops=[],nets=new Batch(),snow=0xf2f3e9,metal=0x346260;
 let mei=null;
 CourtPark.equip(f);
 for(let {s,x,z,w,d,c,t,angle,match,temporaryCourt} of playAreas){
  if(match!==undefined||temporaryCourt)continue;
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
  const tao=D.k==='seu'&&x>736&&x<878&&z< -460&&z> -533;
  const club=D.k==='seu'&&s==='tennis'&&Math.abs(x-824)<62&&Math.abs(z-184)<83;
  if(club&&!mei)mei={w,d};
  const covered=D.k==='seu'&&s==='basketball'&&x>750&&x<866&&z< -177&&z> -238;
  const k=covered?'taoBasket':club?'meiTennis':tao&&s==='volleyball'?'taoVolley':tao&&s==='beachvolleyball'?'taoSand':
   D.k==='seu'&&x< -360&&x> -480&&z>640&&z<730&&s==='tennis'?'juTennis':
   D.k==='seu'&&s==='volleyball'&&x<0&&z>630?'juVolley':s;
  const bucket=buckets[k]??=new Batch();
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
  const map=kind==='taoBasket'?courtLines('basketball'):kind==='meiTennis'?courtLines('tennis',false,false,false,false,mei):
   kind==='taoVolley'||kind==='taoSand'?courtLines(kind==='taoSand'?'beachvolleyball':'volleyball',false,false,false,true):
   kind==='juTennis'||kind==='juVolley'?courtLines(kind==='juTennis'?'tennis':'volleyball',false,true):courtLines(kind);
  const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide});
  if(kind==='taoBasket'){
   mat.color.setRGB(1.385,1.306,1.22);
   seasonal(mat,'paving')
  }else seasonal(mat,'roof');
  const o=batch.build(mat,false,false);
  if(o)o.name='Sport · '+kind
 }
 if(hoops.length){
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const field=D.k==='seu';
  if(field)peachPads(hoops);
  tileRows(hoops,hoopModel(false,field),mat,{max:730,detail:{geo:hoopModel(true,field),mat,distance:52}})
 }
 if(nets.p.length){
  const n=canvas(64);n.fillStyle='#1b3436';n.fillRect(0,0,64,5);n.fillRect(0,0,5,64);
  const mat=new T.MeshLambertMaterial({map:texture(n,true),side:T.DoubleSide,transparent:true,depthWrite:false});
  mat.forceSinglePass=true;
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
