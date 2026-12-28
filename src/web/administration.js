'use strict';
// Jiulonghu administration block. The OSM service road passes through
// the narrow central stem. Leave room under the glazed connecting wing.
function administration(s){
 s.b.planNote='Four-storey wings with an upper link across the drive. Courtyard paving and pitched roof wells estimated from an overhead view.';
 const buff=0xdfd3b8,white=0xf1ebdf,base=0xada9a0,glass=0x526a74,metal=0x59585a,roof=0x626a71;
 function wing(x,z,w,d,lo,hi,n,stone=buff){
  const ps=rectangle(x,z,w,d);
  if(lo<1)s.mass(ps,-2.26,lo+2.26,0,base,0xa39a82);
  s.mass(ps,lo,hi-lo,n,0xe3e5df,roof,0);
  if(lo>1)s.cap(ps,lo-.012,0xa19d92);
  for(let side of [-1,1]){
   for(let k=0;k<n;k++){
    let y=lerp(lo,hi,k/n);
    for(let [h,b,c] of [[y+.41,.84,stone],[y-.07,.26,white]]){
     s.box(x,h,z+side*d/2,w+.19,b,.6,c);
     s.box(x+side*w/2,h,z,.6,b,d+.21,c)
    }
   }
   for(let i=0;i<=Math.round(w/4);i++){
    const u=x-w/2+i*w/Math.round(w/4);
    s.box(u,(lo+hi)/2,z+side*d/2,.53,hi-lo,.88,stone)
   }
   for(let i=0;i<=Math.round(d/4);i++){
    let v=z-d/2+i*d/Math.round(d/4);
    s.box(x+side*w/2,(lo+hi)/2,v,.84,hi-lo,.52,stone)
   }
  }
  // The overhead view shows blue-grey pitched perimeters and two pale
  // skylights. Leave enough clear width for the roof courts in each wing.
  const main=w>23&&d>=24,span=w>17&&d>30;
  const dx=main?10.57:span?6.754:Math.min(w*.374,6.066),dz=main?6.879:span?9.992:Math.min(d*.38,8.02);
  const outer=rectangle(x,z,w+.92,d+1.019),inner=rectangle(x,z,Math.max(w-2*dx,1.3),Math.max(d-2*dz,1.642));
  const rise=main?2.369:span?1.989:1.596;
  s.belt(outer,inner,hi,hi+rise,roof);
  s.belt(outer,outer,hi-.263,hi,0x465262);
  s.belt(inner,inner,hi+rise-.76,hi+rise,0x6a7377);
  s.cap(inner,hi+rise-.756,span?0xb9b1a0:0x949c99);
  recordPrism(s,ps,hi,hi+rise-.1);
  for(let m=0;m<4;m++){
   const [a,b]=outer[m],[u,v]=outer[(m+1)%4],end=inner[m],start=inner[(m+1)%4];
   brace(s,[a,hi+.066,b],[end[0],hi+rise+.058,end[1]],.096,0x929b9c,5);
   const n=Math.ceil(Math.hypot(u-a,v-b)/1.244);
   for(let i=1;i<n;i++)brace(s,[lerp(a,u,i/n),hi+.018,lerp(b,v,i/n)],
    [lerp(end[0],start[0],i/n),hi+rise+.018,lerp(end[1],start[1],i/n)],.021,0x73808b,3);
   s.box((a+u)/2,hi-.476,(b+v)/2,Math.hypot(a-u,b-v)+.275,.427,.953,white,Math.atan2(v-b,u-a))
  }
  if(main){
   const X=x+(x>0?4.827:0),D=d-2*dz-.969,W=x>0?14.962:w-2*dx-.47;
   const Y=hi+rise-.56;
   s.box(X,Y,z,W,.276,D,0x697f86);
   for(const q of [-1,1]){
    const low=rectangle(X,z+q*D*.25,W,D*.498),lid=rectangle(X,z+q*.028,W,.045);
    s.belt(low,lid,Y+.155,Y+.857,0x96b2ad)
   }
   s.box(X,Y+.87,z,W+.279,.121,.168,0x646f77);
   const n=Math.round(W/1.439);
   for(let i=0;i<=n;i++)for(let q of [-1,1]){
    const a=X+W*(i/n-.5);
    brace(s,[a,Y+.91,z],[a,Y+.195,z+q*D/2],.058,0xe1e3d9,4)
   }
  }

 }
 wing(-35.65,-.94,33.03,27,.13,16.65,4);
 wing(5.16,-7.36,47.48,26.3,.13,16.87,4);
 wing(-21.17,-17.49,4.14,6.17,.13,15.34,4);
 wing(39.61,-6.53,20.25,41.24,.13,16.47,4);
 wing(-15.01,36.25,17.93,19.52,.07,12.81,3);
 // Entrance link across the drive. The open clearance follows the road.
 const bridge=rectangle(-14.33,16.28,8.8,20.58);
 griddedMass(s,bridge,5.66,12.79,2,2.42,0x8caeb3,white);
 for(let side of [-1,1])for(let v of [13.53,26.73])s.box(-14.33+3.89*side,3,v,.7,6.02,.79,base);
 s.box(-14.31,12.86,16.24,9.43,.26,21.12,0x74797b);
 for(let i=-2;i<=2;i++)s.box(-14.3+i*1.68,13.06,16.21,.1,.17,18.6,0xb0aeab);
 // Porch, two side landings and fluted end walls.
 const portico=setAxis(s,-15,46.05,0);
 portico.box(0,11.69,2.39,18.16,1.28,5.81,buff);
 portico.box(0,12.42,2.39,18.91,.32,6.4,white);
 portico.box(0,12.78,2.39,18.53,.49,5.98,roof);
 portico.sign('行 政 办 公 楼',0,11.68,5.36,7.14,1.08,'#825328');
 for(let x of [-7.91,-4.57,4.57,7.91]){
  portico.box(x,5.73,4.48,.81,11.43,.89,buff);
  for(let a of [.76,10.89])portico.box(x,a,4.49,1.08,.6,1.13,white);
  for(let k=-1;k<=1;k++)portico.box(x+k*.2,5.76,4.944,.097,9.72,.051,0xf2e8d3)
 }
 portico.block(0,.04,14.37,1.2,3.81,6.87,2,0xb1bdc2,base,2);
 deckSlab(portico,0,2.37,17.84,6.96,.47,2.04,0xd6cdbf);
 lobby(portico,0,.21,.47,7.54,3,0xbda987,glass,3.33);
 let low=portico.stairs(0,5.91,16.41,.47,9,.38,1.36);
 landingRail(portico,0,5.91,10.71,.47,low,9,.38);
 for(let side of [-1,1]){
  planter(portico,side*6.71,.47,2.81,2.93,1.22,.43,0xd7cbb3,0x748442,16);
  const column=side===1?39.67:-35.64,v=side===1?14.34:12.63;
  deckSlab(s,column,v+1.02,11.83,3.08,.34,1.81,stone);
  s.stairs(column,v+2.68,10.78,.34,6,.37,1.42);
  lobby(s,column,v+.31,.34,6.2,3,metal,glass,3.28);
  s.box(column,4.41,v+2.05,11.7,.42,4.54,white);
  for(let k of [-1,1])s.box(column+k*4.81,2.21,v+3.73,.49,4.63,.55,buff)
 }
 roofUnit(s,39.58,-13.412,17.721);
 roofUnit(s,-5.544,-8.136,18.469);
 roofUnit(s,39.58,-.49,17.751)
}

// Broad oval court centred on the crossing of OSM paths 420 and 421.
// The dark joints on either side of the entrance follow the two rows
// of small trees visible in the aerial view. Keep the through walk open.
const AdminCourt=(()=>{
 const angle=-.0615,x=-238.319,z=621.688;
 const pt=(a,b)=>[x+a*Math.cos(angle)-b*Math.sin(angle),z+a*Math.sin(angle)+b*Math.cos(angle)];
 function each(f){
  for(let side of [-1,1])for(let j=0;j<3;j++)for(let q of [-1,1]){
   if(!j&&q===-1)continue;
   f(side*(7.67+9.123*j),q*9.232)
  }
 }
 function prepare(d){
  if(d.k!=='seu'||d.areas[140]?.[5]!==2829)return;
  const west=(a,b)=>[-320.816+.0658*(b-604.05)+a,b];
  d.trees=d.trees.filter(([u,v])=>!(u> -344&&u< -307&&v>535&&v<652||u> -303&&u< -166&&v>616&&v<633));
  if(typeof streetData==='undefined'||!streetData.seu)return;
  const rows=streetData.seu.parking;
  if(rows.some(([x,z])=>x<-304&&x>-340&&z===542.671))return;
  for(let i=0;i<37;i++){
   // The centre aisle and three cross streets stay clear.
   if(i>=11&&i<=14||i>=18&&i<=21||i>=27&&i<=31)continue;
   const v=542.671+i*2.822;
   for(const a of [-14.826,8.133])rows.push([...west(a,v),-.0631,(i*53+(a<0?2:6))%11<3?1:0])
  }
 }
 function ground(c){
  if(D.k!=='seu'||D.areas[140]?.[5]!==2829)return;
  c.save();
  c.translate(-320.816,604.05);c.rotate(-.0657);
  c.fillStyle='#aaa89c';c.fillRect(-18.12,-66.04,29.765,107.12);
  c.fillStyle='#bbb6a9';c.fillRect(-16.04,-64.729,25.244,104.27);c.restore();
  each((a,b)=>planted.push([...pt(a,b),43+Math.floor(Math.abs(a)*.19),1]));
  for(let k=0;k<9;k++)for(let q of [-1,1])for(let e of [-1,1]){
   const u=41.43+k*5.61;
   if(u>74&&q<0||u>90&&q>0)continue;
   planted.push([...pt(q*u,6.26*e),79+(k%3)*7,1])
  }
  for(let j=0;j<6;j++)planted.push([-302.284,546.445+j*7.415,73+6*(j%3),1])
 }
 function paving(f){
  if(D.k!=='seu'||D.areas[140]?.[5]!==2829)return;
  const b=new Batch(),c=canvas(1536,960);
  c.translate(768,480);c.scale(16,16);
  const ring=(w,d,fill)=>{
   c.fillStyle=fill;c.beginPath();c.ellipse(0,0,w,d,0,0,tau);c.fill()
  };
  const box=(a,b,w,d,t)=>{c.fillStyle=t;c.fillRect(a-w/2,b-d/2,w,d)};
  ring(42.307,28.457,'#786451');ring(41.12,27.39,'#968166');ring(40.037,26.528,'#bbb5a9');
  ring(39.68,26.174,'#9e9683');ring(39.377,25.885,'#ada394');c.save();c.clip();
  let seed=12964;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)/16777216;
  for(let j=-19;j<19;j++)for(let i=-27;i<27;i++){
   const w=1.528,d=1.532;
   box((i+.5)*w,(j+.5)*d,w-.051,d-.052,['#d5ccb8','#d9d1bf','#cfc6b7','#d3cbbd'][Math.floor(rnd()*4)])
  }
  for(let side of [-1,1]){
   box(0,side*4.49,90,.331,'#857d71');
   box(0,side*4.028,90,.128,'#aea497');
   for(let q of [-1,1]){
    for(let j=0;j<4;j++)box(side*(3.1+j*9.123),q*15.831,.662,22.94,'#938c7e');
    for(let j=0;j<3;j++)box(side*23.119,q*(4.51+j*9.61),40.05,.698,'#9c9483')
   }
  }
  for(let j=-21;j<=21;j++)box(0,j*1.412,6.781,.027,'#cdc2ac');
  each((x,z)=>{
   box(x,z,2.641,2.621,'#948d79');box(x,z,2.278,2.27,'#d1caba');box(x,z,1.945,1.935,'#5e5844');
   for(let q of [-1,1])for(let j=-5;j<=5;j++)box(x+.882*q,z+.141*j,.132,.037,'#372e23')
  });
  c.restore();
  for(let q of [-1,1]){
   for(let j=0;j<6;j++)box(q*(39.845+j*1.519),0,1.49,8.586,'#c5bdaa');
   for(let j=-3;j<=3;j++)box(q*43.245,j*1.228,9.529,.041,'#b2a99b')
  }
  const m=new T.MeshStandardMaterial({map:texture(c),alphaTest:.5,roughness:.93,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
  groundPatch(b,x,z,96,60,angle,.052);
  const court=b.build(m,false,false);court.name='Jiulonghu · administration court';seasonal(m,'paving');
  const site=new Site({x,z,h:0,y:0},-1,null,null,f,angle);
  each((a,b)=>{
   const y=height(...pt(a,b));
   for(let e of [-1,1]){
    site.box(a+e*1.157,y+.089,b,.206,.184,2.52,0xd3cdc0);
    site.box(a,y+.089,b+e*1.156,2.153,.18,.201,0xd3cdc0)
   }
  })
 }
 return {prepare,ground,paving}
})();
