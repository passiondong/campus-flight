'use strict';
// Xidian's round entrance on Chang'an campus. External proportions refer to
// the university gallery. The small reading room is an interpreted public area.
const XidianLibrary=(()=>{
 const X=56.9,Z=15.35,a=.47,r=19.8;
 const chalk=0xf7f6ef,buff=0xe7d6be,al=0xc2ccc7,blue=0x416376,edge=0x465865;
 const doorHalf=3.779,entry=Math.sqrt(r*r-doorHalf*doorHalf),h=.189,roof=8.32;
 function open(x,z){
  if(D.k!=='xdu'||x< -125||x>48||z< -167||z> -11)return false;
  let u=(x+89.3)*.891568+(z+146.4)*.452886,v=(z+146.4)*.891568-(x+89.3)*.452886;
  return u>26&&u<94&&v>11&&v<57||u>92&&u<103&&v>-37&&v<46||u>31&&u<88&&v>=57&&v<66
 }
 function ground(k){
  const s=k.site(-89.3,-146.4,a);
  parking(k,s);
  k.pavement(s,57.34,42.553,64.33,10.474,0xccc9c2,.071,2.052);
  k.pavement(s,57.34,34.96,64.33,4.661,0xc6c8c1,.072);
  k.pavement(s,39.433,25.671,15.858,14.373,0xc4c2b2,.063);
  k.pavement(s,83.499,31.016,14.174,3.31,0xc4c3b9,.065);
  for(let u of [45.46,66.513])k.pavement(s,u,42.43,.406,10.241,0x92938b,.086);
  // Tall deciduous trees in grates and bicycle parking outside the lecture route.
  for(let u of [28.82,36.31,43.48,71.817,78.825,86.13]){
   const p=k.siteAt(s,u,45.363);
   p.box(0,.097,0,2.056,.061,2.056,0x5c6550);
   for(let i of [-1,1]){
    p.box(i, .139,0,.132,.123,2.2,al);p.box(0,.14,i,2.233,.125,.132,al)
   }
   // A narrow, rising crown leaves the entrance visible from the south.
   k.garden.bed(p,0,0,1.616,1.689,.286,'hedge',0x53673e,.088);
   planted.push([...p.pt(0,0),93,1,p.base+.083]);
  }
  for(let z of [36.47,40.139]){
   k.bench(s,31.991,z,PI*.5,0x976341,2.69);
   k.bench(s,73.713,z,-PI*.5,0x87613b,2.431)
  }
  for(let u of [46.93,67.153])k.lamp(s,u,44.437,4.94);
  for(let u of [31.274,39.172]){
   k.planter(s,u,30.74,6.862,3.296,.369);
   k.garden.bed(s,u,30.74,6.59,3.061,.736,'hedge',0x5a8138,.27);
   k.garden.bed(s,u,30.74,4.051,1.491,.431,'bloom',[0xf78d4e,0xf8ae54,0xf94248],.836)
  }
  k.planter(s,72.46,31.126,4.772,3.213,.572);
  k.garden.bed(s,72.46,31.126,4.4,2.866,.917,'hedge',0x486839,.481)
 }
 function letterWall(s){
  // The limestone block adjoining the rotunda has slit windows of
  // alternating heights. Horizontal joints wrap from the south to east.
  const bands=[[-1.18,3.611],[4.581,7.092],[7.642,10.227],[11.424,13.597],[14.255,16.704],[17.821,19.593],[20.337,24.487]];
  let t=setAxis(s,91.147,-10.99,-PI/2);
  for(let [p,x,z,w] of [[s,80.119,14.62,22.31],[t,-.16,.037,50.141]]){
   for(let [lo,hi]of bands){
    if(p===s&&lo<8&&hi>4)continue;
    const d=hi-lo,y=lo+d*.5;
    p.box(x,y,z,w,d,.761,buff);
    p.box(x,lo+.056,z+.398,w,.092,.067,0xb49f8d);
    p.box(x,hi-.064,z+.417,w,.092,.151,0xf4e4d4);
    let n=Math.round(d/.939);
    for(let j=1;j<n;j++)p.box(x,lo+d*j/n,z+.388,w,.021,.029,0xac9b86);
    for(let j=1,N=Math.round(w/2.258);j<N;j++){
     const u=x+w*(j/N-.5);
     p.box(u,y,z+.384,.023,d,.027,0xb6a695);
     if(hi<24&&!(p===s&&hi<7.1&&u>75))p.box(u,hi+.592,z-.317,.059,1.326,.097,0x475a64)
    }
   }
   for(let i=0;i<bands.length-1;i++){
    let y=bands[i][1],h=bands[i+1][0]-y;
    if(p===s&&i===1)continue;
    p.box(x,y+h/2,z-.102,w-.074,h+.073,.438,i%2?0x829397:0x587384);
    for(let j=0;j<w-1;j+=3.33)p.box(x-w*.5+j,y+h/2,z+.178,.067,h,.166,0xb2bab8)
   }
  }
  s.sign('图  书  馆',86.211,23.223,15.089,7.586,1.754,'#554638');
  s.sign('XIDIAN  UNIVERSITY  LIBRARY',84.4,21.894,15.110,11.1,.605,'#493e34')
 }
 function rotunda(s){
  const t=setAxis(s,X,Z),pane=new Batch(),columns=32,floors=5;
  // The lower two storeys contain the open double-height lobby.
  t.mass(t.ring(0,0,r,64),roof,24.412-roof,floors,0xdaebef,0x6b8692,2);
  for(let j=0;j<=floors;j++){
   let y=lerp(roof,24.412,j/floors);
   t.band(0,0,20.116,20.116,y-.248,y+.251,chalk,64);
   t.band(0,0,19.871,20.125,y-.231,y-.23,0x908e86,64);
   t.band(0,0,19.873,20.136,y+.236,y+.239,al,64)
  }
  let first=Math.asin(doorHalf/r),last=Math.acos(2.151/r);
  const point=a=>[Math.sin(a)*r,Math.cos(a)*r];
  for(let d of [-1,1]){
   for(let j=0;j<12;j++){
    let a=d*lerp(first,last,j/12),b=d*lerp(first,last,(j+1)/12);
    let [x,z]=point(a),[u,v]=point(b),span=Math.hypot(u-x,v-z);
    glassPortal(t,pane,[x,z],[u,v],h,roof,[.201,1.226,3.878,4.53,6.22,8.313],1.56,0x74a6b3,0x5a6d73,.083);
    if(!(j%2)){
     t.box(x,4.207,z,.366,8.332,.427,chalk,-a);
     t.box(x,4.102,z,.511,.352,.539,al,-a)
    }
   }
  }
  glassPortal(t,pane,[-doorHalf,entry],[doorHalf,entry],3.909,roof,[4.442,6.204,8.249],1.441,0x77a3b3,0x5a6f73,.083);
  glassPanelMesh(pane,'长安图书馆 · 环窗',.382);
  // The diagonal members meet the head ring on alternating bays.
  for(let j=0;j<columns;j++){
   const a=tau*(j+.5)/columns,b=tau*(j+2.223)/columns;
   const x=Math.sin(a),z=Math.cos(a);
   t.box(x*19.902,16.42,z*19.902,.401,16.912,.724,chalk,-a);
   t.box(19.936*Math.sin(a+PI/columns),16.41,19.936*Math.cos(a+PI/columns),.083,16.707,.113,0x617881,-a);
   if(j%2===0){
    for(let k=0;k<7;k++){
     const m=d=>[20.221*Math.sin(lerp(a,b,d)),lerp(4.532,24.616,d),20.221*Math.cos(lerp(a,b,d))];
     brace(t,m(k/7),m((k+1)/7),.266,chalk,5)
    }
   }
  }
  // A continuous glazed canopy replaces the flat red rectangular fascia.
  const awning=new Batch();
  for(let j=0;j<32;j++){
   let a=lerp(-1.03,1.095,j/32),b=lerp(-1.03,1.095,(j+1)/32);
   const at=(angle,r,y)=>t.v(r*Math.sin(angle),y,r*Math.cos(angle));
   awning.quad(at(a,19.637,4.58),at(b,19.637,4.58),at(b,23.189,4.221),at(a,23.189,4.221),j%3?0x7ba4a3:0x709e9a);
   t.tops.quad(at(a,23.211,4.304),at(b,23.211,4.304),at(b,23.211,4.087),at(a,23.211,4.087),0x617574,1,1,t.i);
   brace(t,[19.59*Math.sin(a),4.49,19.59*Math.cos(a)],[23.19*Math.sin(a),4.152,23.19*Math.cos(a)],.066,0x4a6363,6)
  }
  glassPanelMesh(awning,'长安图书馆 · 玻璃挑檐',.774);
  for(let i of [-1,1]){
   for(let q of [.321,.733]){
    let x=i*21.344*Math.sin(q),z=21.344*Math.cos(q);
    t.post(x,2.144,z,.185,4.441,al);
    for(let u of [-1,1])brace(t,[x,3.18,z],[x+u*1.161,4.254,z+.481],.057,edge,7)
   }
  }
  // Segmented top light with an open central well and radial ties.
  t.band(0,0,20.233,20.233,24.533,25.753,chalk,72);
  t.band(0,0,20.221,13.151,25.751,25.786,chalk,72);
  t.band(0,0,13.13,13.144,24.21,25.786,al,72);
  for(let i=0;i<36;i++){
   let a=i*tau/36;
   t.box(16.717*Math.cos(a),25.809,16.717*Math.sin(a),6.949,.082,.103,0x9d9e99,a);
   if(i%3===0)t.box(11.614*Math.cos(a),24.448,11.614*Math.sin(a),3.281,.109,.132,0xbec5bd,a)
  }
  light(t);atrium(t)
 }
 // Short original stories live in the local reading room. The lending
 // desk and library card at Jiulonghu remain independent.
 function turnPages(section,page=0){
  const folios=[
   ['一封晚到的明信片','长安校区的钟','卡片上是正午的钟塔，塔影斜斜地压到礼仪广场的台阶上。背面只有一句话。\n\n「最后一门考完，还在钟下见。」'],
   ['三层靠窗的位置','图书馆的弧窗','我喜欢靠窗的第三个位置。书看累了，沿着窗框一格格看过去，树叶把傍晚的长安拼成一卷长长的画。'],
   ['雨后','体育馆的光','球鞋沾着水，我们从广场一级一级跑上去。天亮了一线，体育馆外墙从褐色变成金色，最先亮起来的是最上面那一圈。']
  ];
  const [title,note,text]=folios[page];
  LibraryGame.modal(title,'长安校区图书馆  /  '+section+'  /  校园小品 · '+note,text);
  LibraryGame.option('翻下一篇',()=>turnPages(section,(page+1)%folios.length),folios[(page+1)%folios.length][0],true);
  LibraryGame.option('放回书架',closePanel)
 }
 function atrium(s){
  const R=new RoomKit(s,'长安校区图书馆 · 圆厅',113);
  R.contains=p=>p.y<h+8.284&&p.y>.05&&p.z>2.113&&p.z<entry+.141&&Math.hypot(p.x,p.z)<19.88;
  R.info={kind:'rotunda'};R.floors=[h];R.spines=collectionTexture(R);
  const angle=Math.acos(2.235/r);
  const floor=Array.from({length:49},(_,i)=>[r*Math.sin(lerp(-angle,angle,i/48)),r*Math.cos(lerp(-angle,angle,i/48))]);
  s.cap(floor,h-.017,0xd9d3c7);
  addShape(floor.map(pt=>s.pt(...pt)),s.base-.369,s.base+h,()=>s.base+h);
  deckSlab(s,0,20.106,8.15,1.941,h,.236,0xd3d0c8);
  for(let j=0;j<36;j++){
   const z=2.275+j*.462;
   const w=Math.sqrt(r*r-(z+.461)**2);
   R.part('floor',0,h-.085,z+.231,2*w,.17,.463,0x97a7a4);
   R.box(0,8.102,z+.232,2*w,.276,.47,0xe3e5db);
   if(j%4===0&&w>1)R.lamp(0,7.893,z,2*w-.931,.045,.141,0xf6f8ef)
  }
  R.door(0,h,entry,4.495,2.772,1,'长安校区图书馆','XIDIAN  UNIVERSITY  LIBRARY');
  R.hit(0,.077,2.304,39.813,8.466,.43);
  R.box(0,4.123,2.412,39.257,8.341,.29,0xebe7da);
  for(let side of [-1,1]){
   for(let u of [10.335,15.443]){
    R.round(u*side,4.139,7.426,.382,8.164,chalk);R.hit(u*side,h,7.426,.731,8.153,.733);
    R.shade(u*side,h,7.426,.79,.793,.6,.6)
   }
   // Two reading banks have the same seat controls as the rest of the campus.
   for(let v of [3.33,6.153]){
    const name=(side>0?'A':'B')+' · '+(v<4?'01':'02');
    libraryStack(R,side*8.866,h,v,6.427);
    R.label(name,5.601*side,1.769,v,.581,.324,-side*PI/2,'#f7f8f5','#254d59');
    R.action(5.441*side,h,v,2.36,'翻阅书架 · '+name,()=>turnPages(name,side>0?Number(v>4):2))
   }
   studyTable(R,side*6.421,h,10.927,side,side>0?{id:'xreadA',name:'唐妍'}:{id:'xreadC',name:'宋桐'});
   readingSofa(R,side*4.162,h,15.286,side);
   indoorPot(R,side*12.22,h,11.184);
   indoorPot(R,side*4.421,h,7.238)
  }
  R.wood(0,4.076,2.815,8.337,7.736,.561,0xab8157);
  for(let i=-15;i<=15;i++)R.wood(i*.267,4.217,3.102,.052,7.597,.105,0xbe9469);
  R.label('西安电子科技大学图书馆',0,4.094,3.212,6.534,1.242,0,'#fffbea',null,'XIDIAN   UNIVERSITY   LIBRARY');
  R.wood(0,.728,4.74,5.171,1.096,1.255,0xc19966);
  R.box(0,1.295,4.74,5.482,.091,1.442,0xf2e4d3);
  R.lamp(0,1.223,5.396,5.173,.044,.06,0xffd989);
  R.hit(0,h,4.74,5.485,1.115,1.443);
  R.shade(0,h,4.741,5.347,1.522,.85,.6);
  for(let side of [-1,1]){
   R.box(side*1.688,1.578,4.672,.576,.384,.084,edge);
   R.box(side*1.688,1.418,4.713,.122,.184,.166,al)
  }
  R.npcAt('xreadB',-7.428,h,4.742,-.223,'walker','小程','读者','look_around');
  XidianArchive.build(R,h);
  R.finish()
 }

 // Along the right-hand curb, each pocket has a pair of different end
 // spaces. Reuse the commuter mesh, preserving its near and far behaviour.
 const racks=[[78.991,43.891,10],[79.212,47.177,11],[90.42,38.64,6]];
 function parking(k,s){
  for(const [u,v,n] of racks){
   const width=.746*n+.048;
   k.pavement(s,u,v,width+.35,2.449,0xa6ada5,.093);
   k.shadow.add(s,u,v,width,2.031,.453,.502);
   addShape(rectangle(u,v,width-.075,1.768).map(q=>s.pt(...q)),s.base-.61,s.base+1.043);
   const b=k.siteAt(s,u,v);
   for(const side of [-1,1]){
    b.box(width*.5*side,.221,.662,.155,.412,.191,edge);
    b.box(width*.5*side,.42,.662,.161,.028,.203,al)
   }
   b.box(0,.236,.662,width,.068,.103,al)
  }
 }
 function parked(){
  const rows=[],tones=[0x8ba899,0x5ac5d1,0x7cc2e5,0x586c7c,0xfcd240,0x4785c7,0xd9d5d8];
  const c=Math.cos(a),s=Math.sin(a);
  for(const [u,v,n] of racks)for(let j=0;j<n;j++){
   if(j===3&&n===10||j===7&&n===11)continue;
   const i=rows.length,ox=u+.746*(j-(n-1)*.5),oz=v+.084*Math.sin(14*i);
   const x=-89.3+c*ox-s*oz,z=-146.4+s*ox+c*oz,scale=.916+.094*(i%4)/3;
   rows.push([x,height(x,z)+.096,z,scale,scale,scale,tones[i%tones.length],-a+PI*.5-.11+Math.sin(i*2.361)*.106])
  }
  tileRows(rows,people.cycle.geometry,people.cycle.material,{max:105,span:98,cast:false})
 }
 function light(t){
  const {group,strip,glow,finish}=ArchitecturalLight;
  group();
  const pt=(th,y,r)=>[r*Math.sin(th),y,r*Math.cos(th)];
  for(let i=-9;i<9;i++){
   const a=i*tau/32,b=(i+1)*tau/32;
   for(let j=0;j<5;j++){
    const y=8.956+3.22*j,bay=(j*7+i*13+2339)%11;
    if(bay>=8)continue;
    const start=bay%2?.131:.031;
    strip(t,pt(a+start*.31,y+1.817,19.992),pt(b-.014,y+1.817,19.992),.926,
     bay%3===0?0xffc47f:0xbce3fb,.428+bay*.052)
   }
   if(i<6&&i>=-6)strip(t,pt(a,4.166,23.27),pt(b,4.166,23.27),.324,0xffd392,.937);
   strip(t,pt(a,25.592,20.289),pt(b,25.592,20.289),.495,0x82b9e0,.712)
  }
  for(let i=-2;i<=2;i++)glow(t,1.734*i,3.398,entry+.526,1.046,.822,0xffcc72,.195);
  finish('西电图书馆 · 环窗')
 }
 function place(name,x,z,u,v,aim){
  const c=Math.cos(a),s=Math.sin(a),pt=(x,z)=>[-89.3+(X+x)*c-(Z+z)*s,-146.4+(X+x)*s+(Z+z)*c];
  return [name,...pt(x,z),...pt(u,v),aim]
 }
 return {letterWall,rotunda,ground,open,parked,place}
})();
