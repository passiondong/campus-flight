'use strict';
// AS4 on the FASS hillside. The source polygon extends over the access
// road. Retain its long solar-covered wing and projecting lift core, but
// let vehicles cross below the teaching floors. Elevations are relative
// to the dining floor of The Deck. The P stop is a gameplay connection
// between the original terrain and this reconstructed upper ridge.
const ArtsFour=(()=>{
 const {shellBox:box,ground,axis}=ArtsLink;
 const {steps,glazing,rail}=EducationCentre;
 const X=-409.7,Z=381.4,A=-.44755,Y=37.628;
 const P=-15.979,B=-7.583,L=-3.814,F=0,levels=[P,B,L,F,3.583,7.166,10.749,14.332],R=17.991;
 const stone=0xc0b9a8,concrete=0xa9a79d,white=0xf4f2e9,paper=0xe7e5de,roof=0x867c6a,
  metal=0x776958,cloud=0xdbe1dd,grey=0x7b8180,railCol=0x494949,black=0x222b30,
  ochre=0xb68839,linen=0xe1d7c5,blue=0x193653;
 const shell=[[-61.05,-8.83],[-61.149,-1.831],[-56.362,-1.547],[-56.362,7.444],[21.256,7.444],
  [21.57,13.78],[28.44,13.451],[28.567,18.143],[31.728,18.38],[34.162,17.744],[39.593,13.36],
  [38.704,7.291],[51.726,6.682],[53.073,-7.784],[53.127,-9.136],[33.431,-8.779],
  [33.146,-12.236],[21.492,-11.954],[21.263,-8.102]];
 const stairs=[[23.176,4.118],[31.817,4.118],[31.817,10.808],[23.176,10.808]];
 const shaft=[[32.519,-6.855],[36.906,-6.855],[36.906,-2.978],[32.519,-2.978]];
 class Wing extends EducationCentre.Atrium{
  constructor(s){
   super(s,'AS4 · Faculty of Arts and Social Sciences',158,0,0,0);
   this.viewBounds=[-.5,1,-1.256,63,29];this.print.compact=true;this.print.density=.615
  }
  contains(p){
   if(p.y>R-.096||p.y<P-.679)return false;
   if(p.y<B-.165)return p.x>23&&p.x<37.478&&p.z> -8.53&&p.z<13.017;
   return p.x> -61&&p.x<53.12&&inRing(p.x,p.z,shell)
  }
  recipe(){return 'as4-corridors'}
  geometry(k){return BusinessSchool.Atrium.prototype.geometry.call(this,k)}
  grain(k){
   if(k==='fabric'||k==='limestone'||k==='granite')return BusinessSchool.Atrium.prototype.grain.call(this,k);
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec3 p=roomPos;
    float hall=(1.-smoothstep(1.486,4.777,abs(p.z)))*(1.-smoothstep(46.136,53.146,p.x));
    float room=smoothstep(-60.,-50.,p.x)*(1.-smoothstep(43.,53.,p.x))*(1.-smoothstep(6.517,9.,abs(p.z)))*smoothstep(-9.,-7.,p.y);
    float y=mod(p.y+.483,3.583)-.483;
    float light=.138*pow(max(0.,cos((p.x-.189)*1.501)),5.)*(.326+.674*(1.-smoothstep(.013,.338,abs(y))));
    vec3 ambient=vec3(.315,.305,.274)+vec3(.216,.216,.207)*hall+vec3(1.,.936,.752)*light;
    vec3 lit=outgoingLight*(.581-.392*hall)+diffuseColor.rgb*ambient;
    outgoingLight=mix(outgoingLight*.868+.119*diffuseColor.rgb,lit,room);
   `
  }
 }
 const C=Math.cos(A),S=Math.sin(A);
 function uv(x,z){return [(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S]}
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>72||Math.abs(z-Z)>68)return false;
  const [u,v]=uv(x,z);
  return u>21&&u<54&&v>-13&&v<17||u>-61&&u<53&&v> -9&&v<8||
   u>18.6&&u<52&&v> -44&&v<= -8.47
 }
 function cover(p){
  // The source marks the internal AS4 corridor as a sheltered path.
  // Suppress only this duplicate strip under the modelled L2 passage.
  return D.k==='nus'&&(p===D.roads[5626]?.[2]&&Math.abs(p[0][0]+338.6)<.22||p===D.roads[5619]?.[2]&&Math.abs(uv(...p[0])[0]-48.46)<.16)
 }
 function prepare(d){
  if(d.k!=='nus')return;
  // The 10 m DEM cells at the canteen's upper edge can spill into the
  // service road. Clip this small bay under the two suspended floors.
  const n=d.g,w=2*d.r/(n-1);
  for(let i=0;i<n;i++){
   const x=i*w-d.r;if(Math.abs(x-X)>63)continue;
   for(let j=0;j<n;j++){
    const z=j*w-d.r;if(Math.abs(z-Z)>43)continue;
    const [u,v]=uv(x,z);
    if(u<29||u>57.55||v< -22.65||v>22.754)continue;
    const k=j*n+i;
    const h=Math.round(215.2+.32*Math.max(0,u-42)-.61*Math.max(0,v-6));
    d.ht[k]=Math.min(d.ht[k],h)
   }
  }
 }
 function frame(s){
  s.x=X;s.z=Z;s.base=Y;return s
 }
 function deck(s,r){
  // The main hall meets the canteen without a sill. Keep a real hole
  // for the lift and one common double stairwell through all the floors.
  for(let j=1;j<levels.length;j++){
   const y=levels[j];
   const rings=[shell,shaft];if(j>1)rings.push(stairs);
   seaPlate(s,rings,y-.323,y,concrete,j===3?0xcab58f:0xd5c8b3,0xd7d7cf);
   for(let [x,w]of [[-16.727,79.164],[37.91,28.512]]){
    r.part('tile',x,y-.031,-.286,w,.081,3.879,j===3?0xd3c5a6:0xbdb7a9);
    for(let z of [-1.884,1.424]){
     r.box(x,y+.008,z,w,.024,.092,0x7d5b47);
     r.box(x,y+.009,z+.084,w,.023,.032,0xe7c579)
    }
   }
  }
  seaPlate(s,[shell],R-.415,R,white,0xcfcdc1,paper);
  for(let j=0;j<shell.length;j++){
   const l=shell[j],b=shell[(j+1)%shell.length],{q,w,t}=axis(...l,...b);
   box(s,...q(w/2,R+.256),w+.194,.568,.206,white,t);
   box(s,...q(w/2,R+.525),w+.263,.086,.32,0x8e908c,t)
  }
  for(let [start,end]of [[-55.133,-9.281],[-7.316,20.234]]){
   const pitch=(end-start)/Math.floor((end-start)/2.39);
   for(let z of [-4.263,3.136]){
    const y=R+.601;
    for(let u=start+pitch*.5;u<end;u+=pitch){
     const col=0x1f3644;
     box(s,u,y-.177,z,pitch-.024,.369,4.593,0x616664);
     for(let k of [-1,1]){
      box(s,u+k*pitch*.249,y+.028,z,pitch*.485,.073,4.501,col);
      for(let j=-1;j<=1;j++)box(s,u+k*pitch*.249,y+.079,z+j*1.138,pitch*.494,.033,.029,0x7c888d)
     }
    }
    for(let x=start+.356;x<end;x+=3.768)for(let v of [-1,1])
     box(s,x,R+.211,z+v*1.851,.146,.417,.288,grey)
   }
  }
  for(let p of [[30.653,3.672,13.129,10.51],[41.689,-3.569,8.185,4.613]]){
   const [x,z,w,d]=p;
   s.box(x,R+.245,z,w,.549,d,white);
   box(s,x,R+.537,z,w+.038,.087,d+.123,0xababa2)
  }
  s.box(34.712,R+1.051,-4.91,4.762,2.114,4.082,0xd4d2c7);
  box(s,34.708,R+2.161,-4.918,5.029,.174,4.522,white)
 }
 function undercroft(s,r){
  // Set back the parking columns from the mapped bend. Narrow piers
  // follow the terrain below the three sheltered wings on the downhill
  // side; the east head is open on both ends for service traffic.
  function pier(x,z,w=.613,d=.645,y=B){
   const h=ground(s,x,z)-.911;
   if(h>=y-.09)return;
   s.box(x,(y+h)*.5,z,w,y-h,d,0xb2b2a9);
   const v=ground(s,x,z);
   if(y-v>1.55)box(s,x,v+.456,z,w+.086,1.53,d+.108,0x726c62)
  }
  for(let x=-55.229;x<21.57;x+=6.928)for(let z of [-6.839,5.911])pier(x,z);
  for(let x of [37.321,48.516])for(let z of [-7.71,-1.247,5.852])pier(x,z,.694,.813);
  for(let x of [22.569,29.784,34.981])for(let z of [-7.601,11.92])pier(x,z,.685,.789,P);
  for(let z of [-7.831,5.236])box(s,-16.958,B-.711,z,78.672,.892,.719,0xa8a698);
  for(let z of [-7.797,-1.021,5.772]){
   box(s,43.573,B-.711,z,16.731,.899,.744,stone);
   for(let u of [-1,1])r.lamp(42.357+u*1.882,B-1.178,z,1.474,.058,.229,0xfff0ce)
  }
  for(let i=0;i<2;i++){
   const y=i?B-4.487:P;
   const x=-14.438,w=75.111,z=1.263;
   s.box(x,y-.184,z,w,.416,11.703,0x9fa39e);
   box(s,x,y-.288,z+5.914,w,.541,.128,0xefeeeb);
   box(s,x,y+.468,z+5.617,w,.092,.101,metal);
   for(let j=0;j<18;j++){
    const u=x-w*.5+(j+.5)*w/18;
    box(s,u,y+.272,z+5.617,.076,.667,.128,metal);
    if(j%3===0)box(s,u,y-.539,z+3.212,1.215,.067,.208,paper)
   }
  }
  for(let x of [-54.241,-19.13,14.936])s.box(x,-14.684,-4.181,5.163,13.639,4.662,concrete);
  r.floor(29.482,1.664,16.669,24.738,P,.328,0xb5a994,'tile');
  for(let z of [-9.111,9.571])r.wall(29.673,z,15.973,.316,P,8.337,white);
  for(let x of [21.34,31.964])r.wall(x,3.631,.428,11.894,P,8.428,0xd1c5ad);
  r.wall(29.273,-1.423,5.817,.351,P,8.32,0xc2bdb1);
  r.box(34.863,P+3.971,-.164,5.68,.318,9.781,0xd1ccbf);
  for(let z of [-1.675,3.028,7.42])r.lamp(34.542,P+3.771,z,1.033,.076,.221,0xf9f2d8);
  r.box(37.415,P+3.608,.216,.244,.718,5.789,blue);
  r.print.sign('AS4   /   LIFT',37.544,P+3.613,.221,5.611,.646,PI/2,'#293847','#f5f7e9','P      •      2    THE   DECK');
  for(let z of [-2.691,3.068]){
   r.round(37.399,P+1.682,z,.136,3.356,railCol);
   for(let j=0;j<4;j++)r.round(37.398,P+.337+.271*j,z,.151,.142,0xeca927);
   r.hit(37.396,P,z,.342,3.531,.36)
  }
 }
 function vertical(s,r){
  const x=34.712,z=-2.974;
  const liftNames=['P','B1','1','2','3','4','5','6'];
  const choices=[['车道 · 游戏接驳','Driveway'],['下层走廊','Basement'],['讲堂通道','LT 9   /   LT 10'],['心理学系 · The Deck','Psychology   /   The Deck'],['东侧回廊','East corridor'],['中段连廊','Faculty corridor'],['楼梯平台','Stairwell'],['六楼研讨区','Seminar rooms']];
  const lift=new GalleryLift(r,x,z,0,'AS4-P1',liftNames,levels,levels.map(()=>2.703),levels.map(()=>0),choices);
  r.as4Lift=lift;
  for(let u of [32.608,36.804])s.box(u,(P+R)*.5,-4.994,.29,R-P,4.25,white);
  s.box(x,(P+R)*.5,-6.961,4.43,R-P,.239,paper);
  for(let j=0;j<levels.length;j++){
   const y=levels[j],end=levels[j+1]??R;
   r.wall(x,z,4.366,.284,y+3.116,end-y-3.111,0xafa694);
   if(j>0)r.wall(37.562,z,1.159,.276,y,end-y,white)
  }
  for(let i=1;i<levels.length-1;i++){
   const y=levels[i],b=levels[i+1],h=(y+b)*.5,left=23.157,right=29.24;
   const count=i<3?12:11;
   steps(r,left,5.898,right,5.898,y,h,2.742,count,true,0xa47156);
   steps(r,right,9.106,left,9.106,h,b,2.742,count,true,0xb68568);
   r.floor(30.536,7.454,2.653,6.773,h,.216,0xba8f66,'tile');
   r.wall(27.678,4.214,8.924,.233,y,b-y,white);
   r.wall(27.716,10.715,8.925,.25,y,b-y,paper);
   r.wall(31.914,7.386,.223,6.496,y,b-y,paper);
   r.lamp(30.544,h+2.77,7.284,.682,.038,1.345,0xf2f1e3);
   r.box(31.736,h+1.63,7.41,.164,1.211,1.103,blue);
   r.print.sign(liftNames[i+1],31.639,h+1.633,7.411,1.007,1.14,-PI/2,'#152f54','#f0f4fb','STAIRCASE   2')
  }
  for(let y of [B,levels.at(-1)])r.wall(26.019,7.504,5.507,.185,y,1.091,grey);
  for(let i=1;i<levels.length;i++){
   const y=levels[i];
   r.wall(22.396,11.723,1.941,.346,y,3.335,white);
   r.box(22.365,y+2.298,11.497,1.77,.566,.145,blue);
   r.print.sign('AS4    /    '+liftNames[i],22.365,y+2.296,11.397,1.726,.544,PI,'#173856','#faf6eb','STAIRCASE  2');
   r.wall(21.175,6.536,.214,9.779,y,3.333,0xe7dfcc)
  }
 }
 function build(s){
  frame(s);const r=new Wing(s);
  deck(s,r);undercroft(s,r);vertical(s,r);
  ArtsFourSkin.build(s,r);
  ArtsFourInside.build(s,r);
  ArtsFourBase.build(s,r);
  ArtsPassage.build(s,r);
  r.finish();return true
 }
 return {build,frame,Wing,uv,clear,prepare,cover,X,Z,A,Y,P,B,L,F,R,levels,shaft,shell}
})();
