'use strict';
// Tembusu West Learn Lobe. The plan turns back to face the ERC.
// The studio, reading room and roof terrace are interpreted public rooms.
const TembusuWest=(()=>{
 const {B,J,L,ivory,white,linen,clay,grey,steel,teal,coal,silver,oak,walnut,mahogany,orange,navy,steps,rail,glazing}=CollegeSouth;
 const {floor,wall,pier,garden,path,sign}=CollegeGarden;
 const {plant,coffee,books,couch,schoolArt,lamp,uplight,volume}=CollegeRooms;
 function reading(s,r){
  const y=J;
  // The reading room's purple wall, warm lamps and low shelves are
  // distinct from the taller stacks in the three campus libraries.
  floor(r,-6.572,6.571,-5.011,9.442,y+.024,0x867467,'fabric',.046);
  for(let i=0;i<13;i++)for(let j=0;j<14;j++){
   if((i*17+j*3)%5!==0)continue;
   r.part('fabric',i-6,y+.026,j-4.396,.993,.009,.992,j%2?0x998775:0x7a685d)
  }
  const aubergine=0x4a253b;
  wall(r,6.472,6.681,-5.185,9.472,y,3.763,aubergine);
  wall(r,-6.724,-6.552,-5.185,9.522,y,3.796,aubergine);
  wall(r,-6.562,-1.743,-5.165,-4.992,y,3.81,aubergine);
  wall(r,1.738,6.55,-5.164,-4.995,y,3.81,aubergine);
  r.door(0,y,-5.092,2.102,2.749,-1,'READING ROOM','TEMBUSU COLLEGE',true);
  glazing(r,[[-6.678,9.334],[6.604,9.334]],y,y+3.733,1.303,steel,null,false);
  uplight(r,0,y,2.167,12.841,14.051,3.643,0xdbdad1);
  // Break up the long run of spines with cream boxes and a few pots.
  for(let i of [-1,1]){
   const u=i*6.198;
   for(let m=0;m<3;m++){
    const v=-2.479+m*4.218;
    r.wood(u,y+1.223,v,.557,2.413,3.783,walnut);
    r.hit(u,y,v,.568,2.459,3.807);
    r.box(u-i*.292,y+1.266,v,.038,2.274,3.659,0x3e211c);
    for(let n=-2;n<=2;n++)r.wood(u-i*.436,y+1.244,v+n*.939,.317,2.431,.046,0x895635);
    for(let k=0;k<=5;k++){
     const h=y+.144+k*.468;
     r.wood(u-i*.455,h,v,.347,.055,3.808,0xa16841);
     if(k===5)continue;
     for(let j=-1.5;j<2;j++){
      const index=7*k+3*m+5*i+j*2;
      if(index%6===1||index%4===0){
       r.box(u-i*.475,h+.134,v+j*.926,.211,.226,.719,index%5?0xbcb49a:navy);
       r.box(u-i*.588,h+.141,v+j*.927,.02,.034,.224,steel)
      }else if(index%5)books(r,u-i*.469,h+.034,v+j*.936,.703,7,PI/2)
     }
    }
    if(m!==1){
     r.part('dish',u-i*.337,y+2.682,v,.169,.324,.169,0x99989a);
     for(let j=0;j<4;j++)r.part('soft',u-i*.331,y+2.95,v+.072*j,.147,.111,.114,j?0x5e7631:0x598c42,j)
    }
   }
  }
  for(let [u,v,a]of [[-3.296,-.024,PI/2],[3.378,.012,-PI/2],[-3.231,4.683,PI/2],[3.361,4.614,-PI/2]]){
   couch(r,u,y+.037,v,a,2,0xa79a89,0xc4a671,'坐下读书',.789);
   const t=u<0?1:-1;
   coffee(r,u+t*1.312,y+.039,v,.683,1.263,0x755240);
   volume(r,u+t*1.278,y+.463,v-.125,a<0?0x8e4432:0x39686a,angle(a),.247,.317);
   lamp(r,u-t*.26,y+.036,v+1.516,1.58);
   r.action(u+t*1.225,y,v+.711,1.275,'翻开桌上的校园小记',()=>read(v>1),-.278,.318)
  }
  function angle(a){return a-.152}
  for(let i of [-1,1]){
   plant(r,i*4.969,y+.036,8.483);
   r.deck=y+.034;r.desk(i*2.006,8.373,3.303,.837,.77,0xb2805a);
   r.hit(i*2.006,y,8.373,3.303,.789,.815);
   for(let u of [-1,1])r.chair(i*2.006+.981*u,7.501,PI,0x714833);
   EducationCentre.laptop(r,i*1.038,y+.814,8.363,-1);
   volume(r,i*2.56,y+.814,8.245,0xa79465,.118)
  }
  r.npcAt('tcWestStudy',1.029,y+.066,7.516,PI,'walker','Fran','窗边写作的同学','reading');
  Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.042,desk:'book',deskTop:.829,bookZ:.568});
  r.npcAt('tcWestRead',-3.225,y+.07,.34,PI/2,'hiker','Rain','阅读小组的成员','reading');
  Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.039})
 }
 function read(second){
  const notes=[
   ['上下两层的午后','我把书摊在膝上，听见头顶的脚步声从左到右过去。过了一会儿，又从右边回来。\n\n雨开始落了。窗外，穿橙衣的同学抱着球，沿白色的连廊跑进书院。下层舞台边还有人在收椅子，背后的树叶被风吹得翻了个面。'],
   ['晚餐前五分钟','先亮起来的是隔壁餐厅的灯。然后是前台，靠窗那一排座位，最后是我身后的落地灯。\n\n大家在玻璃门口等我。我把看了一半的书放回架上，拿手机拍了拍书脊。明天的第一件事，就是回来找到它。']
  ];
  if(!openPanel('tcLeaf','书院小记　·　'+(second?'02':'01'),true))return;
  const [name,text]=notes[second?1:0];
  const h=document.createElement('h3'),b=document.createElement('p');h.textContent=name;b.textContent=text;
  b.style.cssText='background:#ede7d5;color:#45332b;white-space:pre-line;line-height:1.92;border-radius:7px;padding:16px 14px;font:15px/1.96 Georgia,STSong,serif';
  panel.append(h,b);
  button(panel,second?'前一篇':'下一篇',()=>{closePanel();read(!second)});
  button(panel,'合起书',closePanel)
 }
 function facade(s,r){
  const x=11.104,z=10.053;
  // Slender, alternating windows face the footpath. The overhead
  // shades vary with the width of the bay as in Tembusu's west view.
  for(let side of [-1,1]){
   if(side===1)for(let i=0;i<7;i++){
    const u=-8.997+i*2.993;
    if(!i||i===6)continue;
    const w=i%2?1.393:.939;
    r.box(u,B+4.102,z,2.99-w,8.219,.267,ivory);
    r.hit(u,B,z,2.99-w,8.214,.267);
    r.box(u-1.055,B+4.003,z+.184,.129,8.006,.324,grey);
    for(let y of [B,J]){
     r.box(u-1.489,y+3.252,z+.183,1.787,.097,.313,steel);
     r.box(u-1.49,y+3.637,z,1.798,.786,.071,teal);
     r.box(u-1.491,y+.239,z,1.789,.51,.108,steel)
    }
   }
   for(let i=0;i<8;i++){
    const v=-8.716+i*2.463;
    if(i>=6&&side===-1)continue;
    const a=x*side;
    r.box(a,B+4.016,v,.23,8.084,1.126,ivory);
    r.hit(a,B,v,.23,8.09,1.106);
    r.box(a+side*.224,B+4.103,v-.628,.546,8.222,.117,silver);
    r.box(a+side*.156,B+4.1,v+.535,.385,8.193,.108,grey);
    for(let j=0;j<3;j++)r.box(a+side*.414,B+8.014,v-.134+j*.654,1.123,.103,.128,0x888c8f)
   }
   glazing(r,[[x*side,-10.11],[x*side,side<0?4.551:9.969]],B,L-.154,2.452,steel,null,false);
   r.box(x*side,J-.12,0,.447,.267,20.325,ivory);
   r.box(x*side,L+.176,0,.524,.976,20.48,white);
   rail(r,[[x*side,-.137],[x*side,10.048]],L,false,false)
  }
  for(let i of [-1,1]){
   const u=i*9.254;
   wall(r,u-1.817,u+1.818,z-.117,z+.147,B,L-B+.116,white);
   const color=i>0?0x40887f:steel;
   r.box(u,B+4.198,z+.173,.943,7.514,.112,color);
   for(let k=0;k<6;k++)r.box(u,B+.486+1.311*k,z+.249,1.008,.061,.123,steel)
  }
  // Transparent infill, corner fins and the continuous roof parapet.
  glazing(r,[[-7.496,z],[7.496,z]],B,L-.11,1.495,steel,null,false);
  r.box(0,L+.117,z,22.622,1.057,.427,white);
  for(let i=-5;i<=5;i++)r.box(i*2,L+.519,z+.477,.09,.129,1.348,grey);
  rail(r,[[-11.07,9.918],[11.07,9.918]],L,false,false);
  r.box(-2.84,L+.123,-10.111,8.271,.732,.345,ivory);r.box(7.947,L+.123,-10.111,5.845,.732,.345,ivory);
  for(let i=0;i<5;i++)r.box(i*4.63-9.216,L-.359,z+.876,4.629,.126,.174,grey);
  for(let z of [-1,1])pier(r,10.624,J,z*9.313,4.122,.38)
 }
 function layout(s,r){
  const y=L;
  // Lower arcade, the two stairs and the open reading room entrance.
  floor(r,-11.157,11.171,-7.063,10.154,B,0xc2bcb1,'frWalk');
  wall(r,-11.135,11.127,-7.623,10.115,B-4.118,3.893,grey);
  floor(r,-6.853,11.182,-10.159,10.191,J+.012,linen);
  floor(r,-11.382,-6.829,-10.159,-4.133,J+.012,linen);
  floor(r,-11.372,-10.566,-4.143,10.122,J+.012,clay);
  floor(r,-10.589,-6.848,4.631,10.144,J+.012,clay);
  steps(r,-8.648,4.619,-8.648,-4.149,B+.019,J+.013,3.449,24,true,0xcfc4ac);
  rail(r,[[-6.864,4.649],[-6.867,-4.151]],J);
  rail(r,[[-10.483,4.641],[-6.876,4.641]],J);
  floor(r,-11.284,7.781,-10.223,10.261,L,ivory,'tile',.318);
  floor(r,6.905,11.293,-10.219,-4.417,L,clay);
  floor(r,6.907,11.288,4.619,10.249,L,clay);
  steps(r,9.247,4.627,9.247,-4.428,J+.031,L+.023,2.303,24,true,linen);
  rail(r,[[7.734,-4.418],[7.734,4.631],[10.523,4.631]],L);
  for(let side of [-1,1])rail(r,[[11.082*side,-.019],[11.082*side,-10.196]],L,false,false);
  floor(r,-11.164,8.067,-11.042,-10.169,L-.033,ivory);
  floor(r,-12.04,-8.336,-12.269,-10.178,L-.019,ivory);
  // Main lower approach toward the ERC lawn.
  floor(r,-14.862,-10.979,4.601,10.016,B,linen);
  const p=[-20.405,6.987],h=height(...s.pt(...p));
  path(r,...p,-14.831,6.987,h+.026,B,3.948,clay);
  const q=[-5.727,17.174],u=height(...s.pt(...q));
  path(r,-5.727,10.163,...q,B,u+.038,3.192,clay);
  sign(r,2.638,u+.219,15.061,0,'Tembusu College','',7.789);
  wall(r,-1.463,6.782,14.578,15.513,u-2.881,3.087,clay);
  garden(r,3.1,u+.052,13.371,7.798,1.447,.416,0);
  for(let i of [-1,1]){
   const x=i*9.421,v=12.621;
   const b=height(...s.pt(x,v));garden(r,x,b-.031,v,2.411,1.897,.389,1)
  }
  // Down the east face of the learn lobe, below the upper link.
  wall(r,-11.031,11.043,-6.961,-6.736,B,3.931,0x989189);
  pier(r,-10.714,B,4.723,4.129,.372);
  pier(r,-10.714,B,9.327,4.129,.372);
  r.buttonSign('READING ROOM   ↑','B1     |     AMPHITHEATRE',-8.631,B+3.175,4.639,3.507,.634);
  r.buttonSign('TEMBUSU COLLEGE','THE ABBEY    /    OASIS',-10.594,B+3.341,6.968,4.273,.625,-PI/2);
  r.buttonSign('COLLEGE LOBBY   ↑','LEVEL 1    /    DINING HALL',9.208,J+3.129,4.447,2.993,.62);
  // Roof as a continuation of the bridge. Avoid colliders across
  // the doorway and two external stairs.
  garden(r,-7.037,L,7.841,6.818,1.824,.673);
  garden(r,1.797,L,7.841,8.657,1.824,.673);
  garden(r,-9.138,L,-1.33,1.47,10.416,.597);
  for(let u of [-5.473,.204,4.771]){
   r.deck=L;r.desk(u,4.17,1.648,.75,.731,0x987047);
   r.hit(u,L,4.17,1.648,.746,.75);
   for(let i of [-1,1])r.chair(u+i*.473,3.419,PI,0x4b6770);
   r.action(u+.495,L,2.61,1.21,'坐在天台看校园',()=>Venues.sit(r.v(u+.473,L+1.223,3.411),r.site.angle+PI))
  }
 }
 function build(s){
  s.base=0;
  const r=new CollegeSouth.Commons(s,'Tembusu · West Learn Lobe',0,0,B,27,4.136,27);
  r.viewBounds=[0,J,0,11.461,10.266];
  layout(s,r);facade(s,r);reading(s,r);
  TembusuStudio.build(s,r);
  r.finish();return true
 }
 return {build}
})();
