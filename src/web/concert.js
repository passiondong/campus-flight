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
 const ox=17.26,wood=0xb97d48,oak=0xe6b87c,walnut=0x714633,rug=0x504846,black=0x232630,gold=0xf5c974;
 const seatRows=[],lights=[],ivory=0xefe1ce;
 function box(x,y,z,w,h,d,col,angle=0){s.box(x+ox,y,z,w,h,d,col,angle)}
 function piece(items,x,y,z,w,h,d,col,turn=0){
  const [u,v]=s.pt(x+ox,z);
  items.push([u,s.base+y,v,w,h,d,col,-s.angle-turn])
 }
 function line(x,y,z,w,h,d,col=0xffd28a,a=0){piece(lights,x,y,z,w,h,d,col,a)}
 function place(x,y,z,angle,c){
  piece(seatRows,x,y,z,1,1,1,c?0xf8f6eb:0xdce3e7,angle)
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
 deckSlab(s,ox,-22.34,17.56,2.345,stage,1.127,wood);
 // Two short stair flights allow a continuous walk from the aisles to
 // the apron. The lower landing is the room floor, above the hillside.
 for(let d of [-1,1]){
  const t=setAxis(s,ox+d*8.761,-22.331,-d*PI/2);t.base=s.base;
  recordStairs(t,0,.15,1.632,stage,7,.313,.427,1.52);
  for(let i=0;i<7;i++){
   const q=lerp(stage,1.52,i/7),v=.15+.313*i;
   t.f.box(...t.v(0,(q+1.52)*.5,v),1.643,q-1.52,.319,oak,-t.angle);
   t.f.box(...t.v(0,q-.041,v+.152),1.649,.082,.042,0x6d5038,-t.angle)
  }
 }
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
     box(x,y+.26,zz-.64,dx*1.07,1.54,.24,ivory,a);
     for(let dy of [-.361,.94])line(x,y+dy,zz-.782,dx*1.069,.112,.06,0xffdfad,a);
     piece(lights,x,y+1.059,zz-.685,dx*1.068,.048,.11,0x7e6857,a)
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
   box(side*13.29,base+.16,-2.71,.22,1.67,25.44,ivory);
   for(let dy of [-.535,.882])line(side*13.14,base+dy,-2.69,.086,.118,25.41,0xffdfac);
   for(let z of [-14.32,-8.221,-2.142,3.956,10.051,16.146]){
    let h=level===1?5.863:4.615;
    s.f.post(...s.v(ox+15.849*side,base-h*.5-.753,z),.211,h,ivory)
   }
   // A short coved return at each end of the two upper circles.
   for(let i=0;i<8;i++){
    const a=(i+.5)*PI/16,q=level===1?2.917:3.368,x=(13.282-q+Math.cos(a)*q)*side,z=5.277-q+Math.sin(a)*q;
    const b=Math.atan2(Math.cos(a),-side*Math.sin(a)),L=q*.246;
    piece(lights,x,base-.437,z,L,.156,.154,0xffe3bc,b);
    piece(lights,x,base+.839,z,L,.064,.079,0xffdbac,b);
    s.f.box(...s.v(ox+x,base+.162,z),L,1.397,.157,ivory,-s.angle-b)
   }
   for(let j=0;j<(level===1?14:16);j++)for(let d=0;d<2;d++)place((14+d*.99)*side,base,-12.91+j*1.19,-side*1.291,j%2!==0);
   box(side*15.06,base+.09,-15.44,3.73,1.58,.17,ivory);
   box(side*14.09,base+1.39,15.82,5.73,2.76,4.51,walnut)
  }
  box(0,base+1.29,17.15,29.7,2.64,3.38,0x423c39);
  line(0,base+2.562,15.409,25.99,.081,.112,0xffe3bc)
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
  piece(lights,0,y+.162,z-1.772,32.861,.118,.265,0x302b28);
  if(j%2)for(let i=-3;i<=3;i++){
   piece(lights,i*3.587,y-.116,z+1.202,2.449,.063,.743,0x201d1a);
   line(i*3.587,y-.174,z+1.202,.175,.089,.163,0xfff7e5)
  }
  for(let j=-4;j<=4;j++)for(let i of [-1,0,1])line(j*3.57+i*.178,y-.04,z,.084,.081,.084,0xffefc9)
 }
 const chair=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 chair.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight+=vec3(.355,.368,.42)*diffuseColor.rgb;\n#include <opaque_fragment>')
 };
 const seats=tileRows(seatRows,auditoriumChair(false),chair,{max:100,span:67,cast:false,detail:{geo:auditoriumChair(true),mat:chair,distance:28}});
 seats.name='Ho Bee Auditorium • seating';
 const strips=tileRows(lights,new T.BoxGeometry(),new T.MeshBasicMaterial(),{max:348,cast:false});
 strips.name='Auditorium • amber lighting'
}

// A single chair geometry and an inexpensive distant silhouette stand in
// for every row. The wraparound back tilts toward the rear and the two
// foot brackets leave daylight under the seat.
function auditoriumChair(detail){
 const pos=[],colors=[];
 const p=new V(),c=new T.Color();
 function vertex(v,tint,g=1){
  pos.push(...v);c.set(tint);colors.push(c.r*g,c.g*g,c.b*g)
 }
 function quad(a,b,c,d,tint,f=1,g=1){
  vertex(a,tint,f);vertex(b,tint,g);vertex(c,tint,g);
  vertex(a,tint,f);vertex(c,tint,g);vertex(d,tint,f)
 }
 function cushion(rows,tint,radius){
  function contour(y,w,z,d){
   if(!detail)return [[-w,y,z-d],[w,y,z-d],[w,y,z+d],[-w,y,z+d]];
   const r=Math.min(w*.32,d*.77,radius);
   return [[-w,y,z-d+r],[-w+r,y,z-d],[w-r,y,z-d],[w,y,z-d+r],[w,y,z+d-r],[w-r,y,z+d],[-w+r,y,z+d],[-w,y,z+d-r]]
  }
  let loops=rows.map(q=>contour(...q));
  for(let i=1;i<loops.length;i++){
   const a=loops[i-1],b=loops[i];
   for(let j=0;j<a.length;j++){
    let n=(j+1)%a.length,hi=rows[i][4],lo=rows[i-1][4];
    quad(a[j],b[j],b[n],a[n],tint,lo,hi)
   }
  }
  const a=loops.at(-1),b=loops[0];
  for(let j=1;j<a.length-1;j++){
   for(let k of [0,j+1,j])vertex(a[k],tint,1.12);
   if(detail)for(let k of [0,j,j+1])vertex(b[k],tint,.54)
  }
 }
 const seat=0x4d6990,shell=0x395373;
 cushion(detail?[[.337,.23,-.039,.216,.483],[.383,.256,-.043,.241,.793],[.445,.258,-.036,.238,1.12],[.483,.237,-.023,.207,1.136]]:[[.326,.255,0,.239,.42],[.487,.257,-.02,.216,1.139]],seat,.059);
 cushion(detail?[[.251,.244,.135,.051,.458],[.512,.266,.171,.075,.765],[.899,.266,.24,.073,1],[.979,.242,.263,.057,1.126],[1.01,.186,.269,.038,1.23]]:[[.236,.261,.14,.058,.518],[.997,.248,.251,.068,1.22]],shell,.051);
 function block(x,y,z,w,h,d,tint){
  const a=(i,j,k)=>[x+i*w*.5,y+j*h*.5,z+k*d*.5];
  for(let n of [-1,1]){
   quad(a(-1,n,-1),a(1,n,-1),a(1,n,1),a(-1,n,1),tint);
   quad(a(-1,-1,n),a(-1,1,n),a(1,1,n),a(1,-1,n),tint);
   quad(a(n,-1,-1),a(n,-1,1),a(n,1,1),a(n,1,-1),tint)
  }
 }
 block(.273,.627,.011,.054,.059,.412,0xb28d63);
 block(.269,.309,.026,.044,.593,.227,0x292d32);
 if(detail){
  block(-.216,.164,.063,.041,.333,.116,0x3c4244);
  block(.263,.024,.033,.073,.048,.429,0x282e33);
  block(0,.904,.161,.079,.034,.017,0xcdbc9a)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();return g
}
