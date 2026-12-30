'use strict';
// Wee Cho Yaw Plaza / Gaia. Keep the open spine and the two unroofed
// courts clear. Local x follows the centre of the curved atrium.
const GaiaStudy=(()=>{
 const light=0xffdda0,gold=0xffad54;
 function lattice(a,z,d,j,open){
  // The second run of diagonals threads through the first. A broad gap
  // above the ledge lets people in the opposite niche see the study tables.
  const x=-5+.25*j,h=x+.654,v=z(x)-d*.09;
  const tip=(b)=>[h-.654*b/2.68,b,v];
  const braceTo=(u,k)=>brace(a,tip(u),tip(k),.036,j%2?0xb27d48:0x915933,4);
  if(open){braceTo(.03,.923);braceTo(2.266,2.671)}else braceTo(.03,2.671)
 }
 function settee(a,z,d,t){
  // Laminated seats on the concave face of each study screen.
  const box=Nantah.facade(a);
  for(let j=0;j<12;j++){
   let u=-5+j*.8333,v=u+.831;
   const m=(u+v)*.5,n=(z(u)+z(v))*.5,L=Math.hypot(v-u,z(v)-z(u))+.017;
   const ang=Math.atan2(z(v)-z(u),v-u),tint=t<0?0x3b9a9e:0xd3543a;
   box(m+.229,.262,n+d*.297,L,.414,.421,0x634634,ang);
   box(m+.228,.469,n+d*.327,L,.121,.577,tint,ang);
   box(m+.228,.733,n+d*.068,L,.449,.102,tint,ang)
  }
 }
 function tables(local){
  const clusters=[[-72,[-80,-75.8,-71.6,-62]],[-27,[-36,-31.8,-27.6,-23.4,-19.2]],[26,[19.5,23.7,27.9,32.1]],[75,[71.3,75.5,79.7]]];
  const names=['Siti','Nara','Wen','Anil','Yue','Gwen','Theo','Khai'];
  for(const [i,[middle,ts]] of clusters.entries()){
   const room=local(middle,2),r=new RoomKit(room,'Gaia · 木廊自习区 '+(i+1),42,true);
   r.gaia=i+1;r.contains=p=>Math.abs(p.x)<12.485&&Math.abs(p.z)<6.397&&p.y<4.05&&p.y>-.17;
   const chairs=[],dots=[],desks=[];
   let people=0;
   for(let t of ts){
    const a=local(t,2);
    for(let q of [-3.41,3.41]){
     if(q>0&&((t<-19&&t>-34)||(t<-63&&t>-78))||q<0&&((t>18&&t<33)||(t>65&&t<79)))continue;
     const rows=[];
     commonTable(a,0,q,.01,rows,0,6,0xd8ad75);
     const c=Venues.local(r.site,new V(...a.v(0,0,q)));
     dots.push([c.x,.015,c.z,3.836,2.533,.617,a.angle-room.angle]);
     for(let [index,[u,y,v,w,h,d,col,angle]]of rows.entries()){
      const p=Venues.local(r.site,new V(u,y,v)),turn=-angle-room.angle;
      const tint=[0xefe5cd,0x649698,0xb5784e,0xdea560,0x84a4a1,0xeac999][index];
      chairs.push([p.x,p.y,p.z,tint,turn]);
      if(people<2&&t===ts[people+1]&&index===(people===0?4:2)){
       const n=2*i+people++;
       r.npcAt('gaiastudy'+n,p.x,p.y+.018,p.z,turn,'walker',names[n],'商学院学生','reading');
       desks.push([p.x,.789,p.z,turn,.492,n%2?'book':'laptop']);
       Object.assign(r.npc.at(-1),{seated:true,face:['lin','ye','jay','shen','maya','lin','ning','jay'][n],desk:n%2?'book':'laptop',bookZ:.47,deskTop:.776});
      }else{
       r.action(p.x-.223*Math.sin(turn),p.y,p.z+.223*Math.cos(turn),1.176,'坐下自习',()=>Venues.sit(r.v(p.x,p.y+1.238,p.z),-angle),.097,.247)
      }
     }
    }
   }
   CampusSeating.place(r,chairs,dots);CampusSeating.study(r,desks)
  }
 }
 // Staggered slots of light follow actual bays and the canopy columns.
 // No point lights, dynamic cube maps or separate draw per fixture.
 function lamps(s,local,spans,crossings,floor){
  const L=ArchitecturalLight;
  for(const [start,end]of [[-94,-38],[-38,35],[35,94]]){
   L.group();
   for(let t=start;t<end;t+=3.5){
    const a=local(t,2.09),center=t+1.73;
    for(const d of [-1,1]){
     const row=d*6.522;
     for(let j=0;j<3;j++){
      const H=(j+1)*floor;
      L.strip(a,[-1.695,H-.58,d*5.212],[1.698,H-.58,d*5.212],.122,light,j===0?.646:.436);
      if(Math.abs(center)>8.872||j>0)
       L.strip(a,[-1.333,H-1.007,row],[1.333,H-1.007,row],.078,light,.384)
     }
     if(t> -85&&t<85){
      const k=Math.round(t/3.5);
      for(let j=0;j<6;j++){
       if((k+9*j+16*d)%4===0||Math.abs(center)<12&&j===0)continue;
       const v=d>0?26.009:-21.846;
       const y=j*floor+1.891;
       L.glow(a,0,y,v,2.124,2.395,k%4?gold:light,j%3?.32:.623)
      }
     }
    }
    if(Math.abs(t)<85){
     L.pool(a,0,.037,.03,4.649,6.453,light,.134);
     for(const d of [-1,1])L.pool(a,0,.036,d*6.771,3.112,3.336,gold,.233)
    }
   }
   L.finish('Gaia · galleries '+start,.571)
  }
  L.group();
  for(let t of spans){
   const a=local(t,2);
   for(let j=1;j<=3;j++)if(crossings(j).includes(t))for(let d of [-1,1]){
    const x=1.717*d,y=j*floor;
    L.strip(a,[x,y-.18,-5.382],[x,y-.18,5.58],.109,light,.617)
   }
  }
  for(let t of [-48,50]){
   const a=local(t,2);
   for(let i=0;i<10;i++){
    const p=tau*i/10;
    L.pool(a,4.127*Math.cos(p),.027,4.408*Math.sin(p),2.36,2.398,gold,.515)
   }
  }
  const gate=local(0,0,PI);
  L.strip(gate,[-10.892,.884,34.399],[10.892,.884,34.399],.114,light,.442);
  for(let j=-5;j<=5;j++)if(j%2){
   const x=j*1.83;
   for(let z of [23.5,27,30.5])L.glow(gate,x,.843,z+.153,.541,.271,light,.737);
   L.pool(gate,x,.063,31.427,3.471,4.177,gold,.446,true)
  }
  for(let i=0;i<7;i++)L.strip(gate,[-8.21,-6.167-i*.11,35.29+i*.81],[8.21,-6.167-i*.11,35.29+i*.81],.084,0x76cfba,.677);
  L.finish('Gaia · plaza and air wells',.74)
 }
 return {tables,lamps,lattice,settee}
})();
