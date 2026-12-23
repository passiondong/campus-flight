'use strict';
// The Ho Bee Auditorium. Stage dimensions and default capacities come from
// NUS UCI. The curves, risers and distribution of places within rows are
// illustrative. A generous side portal is left open for the flight camera.
function concertPiano(s,y){
 const ebony=0x1c2025,black=0x0d1014,ivory=0xfff6df,brass=0xe1b454;
 const rim=[[-1.28,-.79],[.96,-.79],[1.24,-.76],[1.38,-.61],[1.41,-.31],[1.34,-.09],[1.17,.03],[.75,.13],[.46,.27],[.17,.55],[-.15,.75],[-.42,.79],[-1.28,.79]];
 s.mass(rim,y+.64,.31,0,ebony,0xaa8052);
 for(let [x,z] of [[-1.08,.67],[-1.08,-.67],[1.07,-.46]]){
  s.post(x,y+.045,z,.075,.09,brass);
  s.box(x,y+.36,z,.123,.61,.111,black)
 }
 for(let j=0;j<17;j++){
  let z=-.717+j*.079;
  s.box(-.81+(.65-j*.034),y+.963,z,1.3-j*.068,.021,.009,brass)
 }
 s.box(-1.32,y+.672,0,.48,.10,1.58,black);
 for(let i=0;i<52;i++){
  const z=(i-25.5)*.0268;
  s.box(-1.423,y+.748,z,.262,.056,.025,ivory);
  if(i!==51&&![1,4].includes(i%7))s.box(-1.37,y+.784,z+.0134,.15,.036,.0145,black)
 }
 for(let sign of [-1,1])s.box(-1.43,y+.77,sign*.746,.33,.15,.096,black);
 s.box(-.95,y+1.13,0,.074,.32,.71,black);
 const lid=rim.map(([x,z])=>s.v(x,y+.982+(z+.79)*.59,z*.84-.13));
 const tris=T.ShapeUtils.triangulateShape(rim.map(([x,z])=>new T.Vector2(x,z)),[]);
 for(let [i,j,k] of tris)s.tops.tri(lid[k],lid[j],lid[i],ebony,undefined,s.i);
 for(let j=0;j<rim.length;j++){
  let p=lid[j].slice(),q=lid[(j+1)%lid.length].slice();
  s.tops.quad(p,q,[q[0],q[1]-.055,q[2]],[p[0],p[1]-.055,p[2]],black,1,1,s.i)
 }
 brace(s,[-.42,y+.97,.64],[-.74,y+1.81,.4],.028,black);
 s.box(-1.94,y+.48,0,.39,.11,.86,ebony);
 for(let i of [-1,1])for(let j of [-1,1])s.box(-1.94+i*.14,y+.22,j*.365,.052,.44,.057,black);
 for(let j of [-1,0,1])s.box(-1.07,y+.065,.066*j,.31,.046,.053,brass);
 s.box(-.95,y+.36,0,.12,.62,.26,black)
}
function concertHall(s){
 const ox=17.26,wood=0xb97d48,oak=0xe6b87c,walnut=0x714633,rug=0x644242,black=0x232630,gold=0xf5c974;
 const face=0x2b4e76,upholstery=0x336491,seatRows=[],lights=[];
 function box(x,y,z,w,h,d,col,angle=0){s.box(x+ox,y,z,w,h,d,col,angle)}
 function piece(items,x,y,z,w,h,d,col,turn=0){
  const [u,v]=s.pt(x+ox,z);
  items.push([u,s.base+y,v,w,h,d,col,-s.angle-turn])
 }
 function line(x,y,z,w,h,d,col=0xffd28a,a=0){piece(lights,x,y,z,w,h,d,col,a)}
 function place(x,y,z,angle,c){
  const co=Math.cos(angle),sn=Math.sin(angle);
  piece(seatRows,x,y+.405,z,.523,.177,.51,c?upholstery:face,angle);
  piece(seatRows,x-sn*.21,y+.637,z+co*.21,.531,.75,.148,c?face:0x244468,angle);
  piece(seatRows,x+co*.266,y+.343,z+sn*.266,.061,.693,.39,0x594537,angle)
 }
 deckSlab(s,ox,-11.85,36.01,63.07,1.52,8.77,rug);
 // Shell, two entrances and a fly tower.
 for(let [x,z,w,d] of [[17.66,-11.84,.74,63.22],[-17.66,-18.995,.72,48.91],[-17.66,17.74,.72,3.81],[0,-43.22,35,.74],[0,19.17,35,.84]]){
  box(x,11.46,z,w,21.4,d,0xe1dccf);
  const t=Math.abs(x)>15?x-Math.sign(x)*.385:x;
  box(t,10.57,x===0?z-Math.sign(z)*.45:z,x? .21:w,18.23,x?d:.31,walnut)
 }
 box(-17.66,14.73,10.69,.72,14.53,10.78,0xe4decf);
 box(0,21.72,-11.89,36.6,1.16,63.6,0xb6b4ac);
 box(0,26.07,-30.81,31.89,8.33,23.95,0xd2d0c7);
 box(0,30.37,-30.82,32.42,.43,24.38,0xa39d96);
 for(let k=-3;k<=3;k++)box(k*4.33,30.69,-30.78,.18,.23,23.73,pearl);
 for(let x of [-11.3,11.3])roofUnit(s,x+ox,-28.03,30.58);
 // Stage, shell and proscenium opening, in metres.
 const stage=2.65;
 deckSlab(s,ox,-30.2,14,13.4,stage,1.13,oak);
 box(0,2.1,-22.34,17.56,1.1,2.33,wood);
 for(let k=-16;k<=16;k++)box(k*.415,stage+.015,-30.2,.018,.017,13.39,wood);
 for(let side of [-1,1]){
  const x=side*12.65;
  box(x,11.22,-23.69,9.4,19.43,.89,wood);
  for(let i=0;i<14;i++)box((8.23+i*.64)*side,10.59,-23.18,.51,18.05,.25,i%2?0xbc8050:0xcc9255);
  line(side*8.035,8.4,-23.12,.095,11.5,.09);
  box(7.07*side,8.4,-30.21,.18,11.5,13.45,walnut);
  for(let i=0;i<7;i++){
   box(6.84*side,8.4,-24.59-i*1.9,.39,11.36,1.91,oak,.12*side*(i%2?1:-1));
   line(6.63*side,13.41,-24.6-i*1.9,.041,.111,1.78)
  }
  for(let j=0;j<5;j++)box(9.18*side,12.1-j*.55,-22.33,.96,.52,.62,black)
 }
 box(0,17.54,-23.53,16.13,6.78,1.1,wood);line(0,14.12,-22.92,16.1,.126,.12);
 box(0,8.31,-36.96,14.1,11.5,.24,0x895b34);
 for(let j=0;j<9;j++){
  const x=(j-4)*1.56,angle=.057*(4-j);
  box(x,8.17,-36.71+.026*x*x,1.55,11,.14,oak,angle);
  line(x,13.13,-36.57+.026*x*x,1.47,.09,.1,0xffda98,angle)
 }
 for(let j=0;j<5;j++){
  box(0,14.56+.41*Math.sin(j*.83),-24.75-2.7*j,14.5,.32,2.53,oak);
  for(let i=-3;i<=3;i++)line(i*1.98,14.38+.41*Math.sin(j*.83),-24.75-2.7*j,.23,.1,.23,0xffefcc)
 }
 concertPiano(setAxis(s,ox,-26.83,-.15),stage);
 // 913 stalls positions, including ten unoccupied accessible bays.
 // 329 places in the Grand Circle and 365 in the Circle.
 const aisle=(i,n)=>Math.abs(i-(n-1)/2)>6?.61:0;
 for(let level=0;level<3;level++){
  const upper=level!==0,num=upper?7:25,base=[1.57,8.06,13.09][level],step=upper?.37:.084;
  let z0=[-18.9,7.86,7.27][level],pitch=upper?1.22:.986;
  for(let j=0;j<num;j++){
   const count=upper?(level===1?39:43):j<6?35:37;
   const y=base+step*j,z=z0+j*pitch+(j>=13?1.19:0);
   for(let k=0;k<count;k++){
    const q=k-(count-1)/2,x=q*.597+Math.sign(q)*aisle(k,count);
    if(level===0&&j===24&&Math.abs(q)>13)continue;
    place(x,y,z-.0112*x*x,-Math.atan2(x,z+34),j%3!==0)
   }
   // Narrow angular sectors give a curved edge to each seating deck.
   for(let jx=-4;jx<=4;jx++){
    const dx=upper?3.26:2.88,x=jx*dx,zz=z-.0112*x*x,a=-.0224*x;
    let wide=pitch+.13;
    if(!upper&&j===12)wide+=1.17;
    box(x,upper?y-.23:(y+1.32)/2,zz+(j===12?.58:0),dx*1.063,upper?.43:y-1.34,wide,upper?walnut:rug,a);
    if(!j&&upper){
     box(x,y+.26,zz-.64,dx*1.07,1.54,.24,wood,a);
     for(let dy of [-.31,.94])line(x,y+dy,zz-.77,dx*1.06,.083,.06,0xffd887,a)
    }
   }
   const r=[[-12.48,-2.48],[-8,-1.3],[-3,-.64],[3,-.64],[8,-1.3],[12.48,-2.48]];
   const shapes=r.map(([x,a])=>[ox+x,z+a]).concat(r.slice().reverse().map(([x,a])=>[ox+x,z+a+1.32]));
   recordPrism(s,shapes,y-.45,y+1.02)
  }
  if(!upper)continue;
  for(let side of [-1,1]){
   const x=15.14*side;
   box(x,base-.47,-1.51,3.89,.89,28.4,walnut);
   box(side*13.29,base+.16,-2.71,.22,1.67,25.44,wood);
   for(let dy of [-.43,.88])line(side*13.14,base+dy,-2.69,.086,.09,25.41);
   for(let j=0;j<(level===1?14:16);j++)for(let d=0;d<2;d++)place((14+d*.99)*side,base,-12.91+j*1.19,-side*1.291,j%2!==0);
   box(side*15.06,base+.09,-15.44,3.73,1.58,.17,wood);
   box(side*14.09,base+1.39,15.82,5.73,2.76,4.51,walnut)
  }
  box(0,base+1.29,17.15,29.7,2.64,3.38,walnut)
 }
 for(let x of [-10.52,0,10.52]){
  const w=x===0?8.6:5.66;
  box(x,3.21,17.38,w,3.52,.25,wood);
  for(let j=-2;j<=2;j++)box(x+j*.52,3.22,17.21,.08,3.3,.11,oak);
  line(x,5.11,17.17,w,.092,.079)
 }
 for(let side of [-1,1]){
  for(let i=0;i<16;i++){
   const z=-21.69+i*2.62;
   if(side<0&&z>4&&z<16)continue;
   box(side*17.05,10.52,z,.39,17.79,2.33,i%2?wood:0xa06a47);
   if(i%2===0)for(let y of [4.57,9.34,15.25])line(side*16.84,y,z,.07,1.21,.34)
  }
  box(side*16.83,11.31,10.7,.44,7.91,10.2,wood);
  for(let y of [9.74,15.27])for(let z of [7.8,13.5])line(side*16.57,y,z,.12,1.21,.34)
 }
 for(let j=0;j<11;j++){
  const z=-21+j*3.66,y=18.09+Math.cos(j*.69)*.85;
  box(0,y+.79,z,34.29,1.52,3.28,0xcb9b69);
  line(0,y+.13,z-1.69,32.86,.14,.1);
  for(let j=-6;j<=6;j++)line(j*2.56,y-.04,z,.35,.08,.33,0xffefc9)
 }
 const seats=tileRows(seatRows,new T.BoxGeometry(),new T.MeshLambertMaterial(),{max:218,cast:false});
 seats.name='Ho Bee Auditorium • seating';
 const strips=tileRows(lights,new T.BoxGeometry(),new T.MeshBasicMaterial(),{max:348,cast:false});
 strips.name='Auditorium • amber lighting'
}
