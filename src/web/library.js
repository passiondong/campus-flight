'use strict';
// Li Wenzheng Library. The two entrance levels follow the public visitor guide.
// The atrium, stairs, fit-out, characters and book loan are an original in-game layout.
function makeLibrary(s){
 const R=Venues.library=new RoomKit(s,'李文正图书馆',172);
 const low=.18,high=4.7,ceil=9.45,blue=0x134b61,metal=0x486069,matte=0xe7e1d2;
 const rail=0x99734c,concrete=0xeeeadd;
 R.contains=p=>Math.abs(p.x)<21&&p.z>-47.18&&p.z<47.18&&p.y>.16&&p.y<9.55;
 R.floors=[low,high];R.info={kind:'library'};
 // The whole building is one aligned local frame. Keep a clear 12 m opening in the slab.
 function slab(x,z,w,d,y,h=.32){
  R.part('floor',x,y-h/2,z,w,h,d,0xc8c2b2);
  R.hit(x,y-h,z,w,h,d,true)
 }
 slab(0,-16.4,42,61.2,low,.39);
 slab(0,-32,42,30,high);
 slab(0,25.5,42,43,high);
 for(const side of [-1,1])slab(13.35*side,-6.5,15.3,21,high);
 slab(0,-51.52,13.6,9.11,low,.36);
 // External entrance thresholds and two end walls.
 s.box(0,2.18,46.87,42,5.02,.26,stone);
 s.box(0,.13,-51.54,13.6,.083,9.12,stone);
 s.box(0,4.457,-47.13,42,.43,.28,0x61808a);
 for(let side of [-1,1]){
  s.box(side*13.93,2.13,-47.1,14.16,4.32,.15,0x577078);
  s.box(side*13.93,6.93,47.1,14.16,4.46,.15,0x506b74);
  s.box(side*13.93,6.93,-47.1,14.16,4.46,.15,0x536979);
  for(let j=0;j<6;j++){
   let x=side*(7.27+j*2.66);
   for(let face of [-1,1])s.box(x,6.91,face*47.21,.098,4.51,.175,0xc2ccca);
   s.box(x,2.19,-47.21,.098,4.6,.175,0xc2ccca)
  }
  for(let face of [-1,1]){
   const y0=face>0?high:low;
   const h=face>0?4.74:4.18;
   const mid=side*5.95;
   R.hit(mid,y0,face*47.04,2,h,.195);
   R.part('glass',mid,y0+h/2,face*47.04,2,h,.074,0x83a9b0);
   R.box(mid,y0+1.1,face*47.04,2,.106,.09,0x719eac);
   R.box(side*6.85,y0+h/2,face*47.03,.16,h,.27,metal);
   R.box(side*13.94,y0+h/2,face*46.87,14.07,h,.21,matte)
  }
  R.box(side*20.89,4.78,0,.23,9.36,94,0xebe7d9);
  R.wood(side*20.73,2.14,-16.45,.18,3.95,61);
  R.wood(side*20.73,6.75,0,.18,4.16,94);
  R.shade(20.87*side,low,-16,.38,62,.63,.7);
  R.shade(20.87*side,high,0,.38,94,.63,.7)
 }
 R.box(0,2.15,13.6,42,4.36,.52,matte);
 R.hit(0,0,13.6,42,4.36,.52);
 R.box(0,9.29,0,42,.31,94,concrete);
 R.box(0,8.907,47.05,13.96,1.18,.23,0x304247);
 R.box(0,4.08,-47.05,13.96,.59,.25,blue);
 R.part('glass',0,6.93,-47.02,13.75,4.45,.046,0x91b8c5);
 R.hit(0,4.7,-47.02,13.75,4.75,.19);
 for(let i=-3;i<=3;i++)R.box(i*2,6.95,-47.02,.105,4.43,.22,metal);
 R.door(0,low,-47.07,5.92,2.81,-1,'李文正图书馆   ·   北门','LI WENZHENG LIBRARY    /    NORTH ENTRANCE    1F');
 R.door(0,high,47.08,5.92,2.81,1,'南门   ·   二层大厅','SOUTH ENTRANCE    /    LEVEL 2',true);
 stairway(R,low,high);
 // Ceiling panels, linear lights, support columns and directional cues.
 for(const y of [low,high]){
  const end=y===low?12:45,top=y===low?4.35:9.135;
  for(let x of [-18,-12,-6,0,6,12,18]){
   for(let z=-43;z<=end;z+=6){
    if(y===low&&Math.abs(x)<=6&&z>=-19&&z<=5)continue;
    R.box(x,top-.069,z,3.68,.104,.284,0x79888a);
    R.lamp(x,top-.132,z,3.53,.035,.222);
    R.box(x,top-.027,z+1.97,6,.038,.034,0xadae9e)
   }
  }
  for(let side of [-1,1]){
   for(let z=-37;z<=end;z+=12){
    const x=side*8.1;
    R.box(x,y+(top-y)/2,z,.88,top-y,.88,concrete);
    R.box(x,y+.13,z,.96,.26,.96,metal);
    R.wood(x,y+1.424,z-.437,.77,2.34,.125,0xc19260);
    R.lamp(x,y+2.77,z-.468,.54,.06,.056,0xffcc83);
    R.hit(x,y,z,.94,top-y,.94);R.shade(x,y,z,1,1,.76,.95)
   }
   for(let i=0;i<10;i++){
    const x=side*(16.5+i*.42);
    R.wood(x,top-.088,(end-45)/2,.146,.212,end+48,0xcfae86)
   }
  }
  for(let i=0;i<8;i++){
   const z=-45+i*.42;
   R.wood(0,top-.186,z,30,.23,.17,0xb8895a)
  }
  R.box(0,y+.024,y===low?-44.47:44.47,8,.046,3.82,0x335864);
  for(let side of [-1,1]){
   R.part('floor',side*3.68,y+.01,-32,.088,.02,29.51,0x596b6b);
   if(y===high)R.part('floor',side*3.68,y+.01,25.5,.088,.02,42.88,0x596b6b)
  }
 }
 // A double-height space with sculptural ring pendants above the central stair.
 for(let i=0;i<4;i++){
  const x=i%2?2.09:-1.994,z=-4.216+i*2.247,h=7.441+i*.289,r=1.182-.076*i;
  for(let a=0;a<32;a++){
   const point=j=>[x+r*Math.cos(tau*j/32),h,z+r*Math.sin(tau*j/32)];
   R.beam(point(a),point(a+1),.124,0xffefc9,'lamp');
   if(a%8===0){const [u,v,w]=point(a);R.box(u,(9.15+h)/2,w,.021,9.15-h,.021,metal)}
  }
 }
 libraryFitout(R,low,high);
 R.finish()
}
function stairway(R,low,high){
 const n=26,start=-8.48,run=.48,end=start+run*n,dh=(high-low)/n;
 const rail=0x946337,metal=0x47575c;
 const rise=z=>low+(high-low)*clamp((z-start)/(end-start),0,1);
 // Continuous collision ramp for smooth head motion over discrete risers.
 const bottom=R.v(0,0,start),s=R.site;
 const deck=(x,z)=>s.base+rise(start+s.c*(z-bottom.z)-s.s*(x-bottom.x));
 const [cx,cz]=R.pt(0,end+run);
 deck.flight={cx,cz,c:-s.c,s:-s.s,run,count:n,high:s.base+high,dh,width:5.64};
 R.hit(0,low-.43,(start+end)/2,5.64,high-low+.43,end-start+.03,deck);
 for(let j=0;j<n;j++){
  const y=low+(j+1)*dh,z=start+(j+.5)*run;
  R.part('floor',0,(y+low)/2,z,5.64,y-low,run+.006,0xe5d9c3);
  R.wood(0,y-.058,z-run*.5-.013,5.64,.115,.047,0xb49365);
  R.box(0,y+.004,z-run*.5+.047,5.61,.008,.034,metal);
  if(!(j%3))for(let i of [-1,1]){
   R.box(i*2.73,y+.43,z,.062,.988,.062,metal);
   R.lamp(i*2.53,y-.096,z-run*.5-.042,.269,.045,.012)
  }
 }
 const balustrade=(a,b)=>{
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(len/1.35);
  const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,w=Math.abs(a[0]-b[0])+.117,d=Math.abs(a[1]-b[1])+.117;
  R.hit(x,high,z,Math.max(.25,w),1.04,Math.max(.25,d));
  R.box(x,high+.068,z,w,.111,d,metal);
  R.wood(x,high+1.052,z,w,.084,d,rail);
  R.part('glass',x,high+.555,z,Math.max(.043,w-.085),.94,Math.max(.043,d-.085),0x86adb4);
  for(let i=0;i<=m;i++)R.box(lerp(a[0],b[0],i/m),high+.56,lerp(a[1],b[1],i/m),.061,.99,.061,metal)
 };
 balustrade([-5.7,-17],[5.7,-17]);
 for(let i of [-1,1]){
  const x=i*2.73;
  R.beam([x,low+1.05,start-.4],[x,high+1.05,end],.106,rail,'wood');
  R.beam([x,low+.51,start-.1],[x,high+.51,end],.065,metal);
  R.hit(i*2.786,low,(start+end)/2,.31,high-low+1,end-start);
  R.shade(i*2.821,low,(start+end)/2,.281,end-start,.76,.69);
  balustrade([i*5.7,-17],[i*5.7,4]);balustrade([i*5.7,4],[x,4]);
  R.wood(i*4.47,low+2.1,13.22,3.23,4.2,.23,0xa68057);
  R.label('东南大学',i*4.47,low+2.1,13.077,2.8,.84,PI,'#ffebba',null,'SOUTHEAST UNIVERSITY')
 }
}
function libraryFitout(R,low,high){
 R.spines=collectionTexture(R);
 const blue=0x164c60,slate=0x354c53,ivory=0xe7dfcd;
 const pale=0xe6ceb0;
 function bank(x,y,z,w,h,main,sub,rot=0){
  const dir=Math.cos(rot);
  R.box(x,y,z,w,h,.14,blue);
  for(let i of [-1,1])R.box(x+i*(w*.44),y+.57,z,.045,1.43,.046,slate);
  R.label(main,x,y,z+dir*.079,w*.96,h,rot,'#ecfff7',null,sub);
  R.lamp(x,y-h/2,z,w*.86,.016,.106)
 }
 bank(0,low+3.348,-36,6.75,.75,'↑   二楼大厅   ·   自助借还   →','LEVEL 2   /   LENDING SERVICES',PI);
 bank(0,low+3.34,-15,5.86,.762,'↑  二楼服务台   2F','INFORMATION   /   SOUTH EXIT',PI);
 bank(0,high+3.38,35,6.96,.8,'←   西区 B      ·      东区 A   →','WEST WING    /    EAST WING');
 bank(0,high+3.53,9,5.96,.77,'↓   一楼北门   1F','NORTH EXIT    /    RETURNS');
 bank(0,high+3.53,10.7,6.09,.74,'↑   服务台   ·   南门','INFORMATION    /    SOUTH EXIT',PI);
 // Cover the fronts of the atrium beams and mark the wing colours.
 R.wood(0,high-.166,4,11.37,.292,.156,0xbb9058);
 R.wood(0,high-.166,-16.986,11.37,.292,.19,0xbb9058);
 for(const side of [-1,1]){
  R.wood(side*5.7,high-.166,-6.5,.12,.292,21,0xc09364);
  for(const y of [low,high])for(const z of [-37,-13,11]){
   const x=side*8.1;
   R.label((y===low?'1':'2')+(side>0?'A':'B'),x,y+1.83,z-.505,.695,.594,PI,'#fffaeb');
   R.label((y===low?'1':'2')+(side>0?'A':'B'),x,y+1.83,z+.453,.69,.59,0,'#1d4b55')
  }
  // East and west study bays. Shelves sit perpendicular to the light.
  for(const y of [low,high]){
   for(const z of [-37,-33.4,-29.8,-26.2,-22.6,-19])libraryStack(R,side*15,y,z,7.96);
   for(const z of [-12.54,-7.91,-3.2,1.49,6.2])studyTable(R,side*14.1,y,z,side);
   if(y===high)for(const z of [12.45,17.61,22.75])studyTable(R,side*14.1,y,z,side);
   const dz=y===low?-40.9:30.45;
   R.label(side>0?'A   东区阅览':'B   西区阅览',14.2*side,y+2.17,-46.732,6.31,1.43,0,'#165060',null,side>0?'EAST  /  READING':'WEST  /  READING');
   if(y===high){
    R.label(side>0?'A   东区阅览':'B   西区阅览',14.2*side,y+2.18,46.732,6.45,1.41,PI,'#17505a',null,side>0?'EAST  /  READING':'WEST  /  READING');
    for(const z of [30.65,34.2,37.75,41.3])libraryStack(R,side*15,y,z,7.96)
   }
   indoorPot(R,side*9.8,y,dz);
   indoorPot(R,side*10.12,y,-16.4);
   indoorPot(R,side*18.62,y,9.7)
  }
  indoorPot(R,side*5.66,low,-42);
  indoorPot(R,side*5.66,high,42);
  campusKiosk(R,side*5.3,low,-29.93,PI,'自助借还');
  campusKiosk(R,side*5.35,high,29.64,0,'自助借还')
 }
 for(let zone of [-1,1]){
  const x=4.79*zone;
  readingSofa(R,x,low,-20,zone);
  readingSofa(R,x,high,-29.35,zone);
  readingSofa(R,x,high,-37.76,zone);
  readingSofa(R,x,high,13.3,zone)
 }
 libraryDesk(R,-1.97,high,23.66);
 addBoards(R,low,high);
 illuminatedStacks(R)

}

function collectionTexture(R,region=''){
 const c=canvas(2048,512),pick=arr=>arr[Math.floor(R.rand()*arr.length)];
 const palette=['#6b3726','#306a84','#cfb57c','#17444b','#ded9bf','#f2e6cf','#e6d9b2','#94a29b','#526776','#b49b6a','#9c4248','#6c9b90','#304b71','#e5e6d7','#434047'];
 const words=region==='nwpu'?['流体力学','秦岭云记','建筑与光','航空史','校园植物','星图','几何图谱','机械之美','湖的颜色','材料艺术','数学建模','丝路随笔','航海札记','关中民居','长安旧影']:
  region==='wbs'?['南洋文录','星洲旧事','海峡史稿','华语方言','汉学论集','山水画论','文字与音','园艺小记','新马歌谣','古典诗话','南洋书信','新城记','华文作家','陶瓷与海','词选','岛屿笔记']:
  region==='sea'?['MALAYA','PORT CITIES','THE STRAITS','NUS  /  ARCHIVE','香料之路','ASEAN','TROPICAL CITIES','Borneo','纸上南洋','STRAITS TIMES','SELAT','SEA TRADE','HISTORY','KAMPONG','JOURNALS']:
  region==='hss'?['OPERATIONS','ACCOUNTING','MARKETS','ASIA','ORGANISATION','MONEY','HSSML','CASE STUDIES','SUPPLY CHAINS','STRATEGY','DESIGN','INVESTMENT','BUSINESS LAW','RESEARCH','创业笔记','服务设计','MANAGEMENT']:
  region==='nus'?['MATERIALS','DESIGN','OCEANS','URBAN STUDIES','TECHNOLOGY','TROPICAL ASIA','Campus Life','GEOMETRY','NATURE','THE CITY','MODERN ART','ALGORITHMS','BOTANY','海洋生物','ORBIT','THEATRE','WEATHER']:
  ['建筑与光','飞行札记','中外园林','金陵文选','江南记事','运筹入门','几何与空间','校园地理','文字设计','交通史话','星图','桥与城','算法','工程设计','校园植物'];
 c.fillStyle='#2d2821';c.fillRect(0,0,2048,512);
 for(let x=4;x<2023;){
  const w=Math.ceil(37+R.rand()*72),h=Math.floor(348+R.rand()*152),y=512-h;
  const cloth=pick(palette);
  c.fillStyle=cloth;c.fillRect(x,y,w,h);
  c.fillStyle='#ffffff40';c.fillRect(x+3,y+2,4,h-6);c.fillRect(x+4,y+3,w-9,3);
  c.fillStyle='#19150f47';c.fillRect(x+w-8,y,6,h);
  const fill=pick(['#ece3be','#fff6df','#1f2628','#263b47','#d9a667']),f=Math.min(w*.69,42);
  c.fillStyle=region?(parseInt(cloth.slice(1,3),16)<139?'#f4e3c0':'#263b47'):fill;c.textAlign='center';c.textBaseline='middle';c.font='600 '+f+'px SimSun,serif';
  c.fillRect(x+5,y+22,w-10,4);
  let a=y+47+f*.38;
  const title=pick(words);
  if(/^[a-z]/i.test(title)){
   const span=333-y;
   c.save();c.translate(x+w*.5,y+39+span/2);c.rotate(PI*.5);
   c.font='600 '+Math.min(f,31)+'px '+(w>69?'Georgia,serif':'Arial,sans-serif');
   c.fillText(title,0,0,span);c.restore()
  }else for(const ch of title){c.fillText(ch,x+w/2,a);a+=f+5}
  c.fillRect(x+5,478,w-11,4);c.fillRect(x+6,489,w-14,2);
  if(R.rand()>.16){
   c.fillStyle='#f2f1e8';c.fillRect(x+4,390,w-10,52);
   c.fillStyle='#2c3a41';c.font='16px Arial';c.fillText((region==='wbs'?'PL':region==='sea'?'DS':region?'Q':'J')+Math.round(10+R.rand()*80),x+w/2,404,w-16);
   for(let i=8;i<w-12;i+=2){const v=R.rand()*4;c.fillRect(x+i,418,v,17);i+=v}
  }
  x+=w+1+R.rand()*2
 }
 let grad=c.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#000b');grad.addColorStop(.16,'#0001');grad.addColorStop(.83,'#0000');grad.addColorStop(1,'#23140072');
 c.fillStyle=grad;c.fillRect(0,0,2048,512);
 return texture(c)
}
function libraryStack(R,x,y,z,w){
 const size=w/6;
 R.hit(x,y,z,w,2.26,.675);R.shade(x,y,z,w,.755,.94,.83);
 R.wood(x,y+1.054,z,w,2.091,.058,0x594735);
 R.box(x,y+.099,z,w,.19,.645,0x313f40);
 for(let k=0;k<=6;k++){
  R.wood(x-w/2+k*size,y+1.142,z,.07,2.25,.71,0xb3875c);
  R.wood(x,y+.18+k*.343,z,w,.037,.683,0xcca274)
 }
 R.wood(x,y+2.273,z,w+.085,.085,.72,0xb18a58);
 for(let j=0;j<6;j++){
  const a=x-w/2+(j+.5)*size;
  for(let i=0;i<6;i++){
   let scale=R.rand()>.86?.62+R.rand()*.25:.95;
   const width=scale*size,h=.288+.031*R.rand(),v=y+.202+i*.343+h/2;
   R.part('spines',a-(size*.949-width)/2,v,z,width,h,.554+R.rand()*.052,[0xfff7ed,0xd8dedb,0xf3e4c8,0xe5e8ee][Math.floor(R.rand()*4)],R.rand()>.5?PI:0)
  }
 }
 const side=Math.sign(x);
 const area=(x>0?'A':'B')+'  '+String(Math.round((z+43)/3)).padStart(2,'0');
 if(Math.abs(z+29.8)<.1||z>40||z<-36||Math.abs(z+19)<.1){
  R.label(area,x-side*(w/2+.04),y+1.58,z,.645,.341,-side*PI/2,'#f3ecdf','#2e5457');
  R.action(x-side*(w/2+.19),y,z,2.76,'翻阅书架 · '+area,()=>LibraryGame.browse(area))
 }
}
function studyChair(R,x,y,z,dir){
 const blue=[0x286888,0x3c8397,0x195273,0x266789][Math.floor(R.rand()*4)],metal=0x5f6868;
 const depth=.427;
 for(let a of [-1,1])for(let b of [-1,1]){
  R.beam([x+a*.213,y,z+b*.198],[x+a*.181,y+.442,z+b*.155],.036,metal)
 }
 R.box(x,y+.418,z,.463,.045,depth,metal);
 R.box(x,y+.465,z,.477,.081,depth,blue);
 for(let a of [-1,1])R.beam([x+.182*a,y+.426,z+dir*.171],[x+.182*a,y+.861,z+dir*.237],.032,metal);
 R.part('stone',x,y+.77,z+dir*.231,.489,.318,.056,blue,0,dir*.113);
 R.part('stone',x,y+.938,z+dir*.249,.451,.022,.046,metal);
 R.shade(x,y,z,.44,.4,.54,.285)
}
function studyTable(R,x,y,z,side,guest=null){
 const metal=0x44595e;
 R.wood(x,y+.752,z,5.328,.077,1.47,0xd9b781);
 R.hit(x,y,z,5.35,.806,1.49);
 R.shade(x,y,z,5.39,1.45,.45,.85);
 for(let a of [-1,1])for(let b of [-1,1]){
  R.box(x+2.445*a,y+.359,z+b*.562,.087,.71,.087,metal)
 }
 // Keep the light below an adult's sight line when seated.
 R.box(x,y+.859,z,5.121,.146,.041,0x97b6bc);
 R.box(x,y+.951,z,5.116,.038,.095,metal);
 R.lamp(x,y+.928,z,5.033,.012,.086,0xffefd2);
 for(let d of [-1,1])for(let j=-1;j<=1;j++){
  const u=x+j*1.658,v=z+d*(.997+R.rand()*.174);
  studyChair(R,u,y,v,d);
  R.hit(u,y,v,.49,.955,.475);
  if(R.info?.kind==='rotunda'&&j!==0){
   // Open folio, a cloth bookmark, pencil and pen sleeve.
   R.box(u,y+.804,z+d*.462,.441,.024,.281,0x385666);
   R.box(u,y+.819,z+d*.462,.432,.016,.276,0xfcf8ea);
   R.box(u,y+.829,z+d*.462,.004,.004,.271,0xaf9e85);
   R.box(u-.057,y+.829,z+d*.319,.015,.005,.097,0xb14d40);
   for(const side of [-1,1]){
    R.box(u+.104*side,y+.829,z+d*.367,.088,.002,.012,0x2e5b63);
    for(let l=0;l<11;l++){
     const line=.132+.032*Math.sin(l*3.14+l*.369+side*1.3);
     R.box(u+.105*side,y+.8285,z+d*(.39+.0161*l),line,.002,.0041,0x7c7770)
    }
   }
   R.box(u-.271,y+.802,z+d*.425,.012,.012,.172,0xb67531,.234);
   R.box(u+.369,y+.814,z+d*.305,.212,.046,.081,0x8e4738,-.078)
  }else if(R.rand()>.36){
   R.box(u+.12,y+.81,z+.382*d,.317,.036,.246,0xf1e7c9);
   R.box(u+.12,y+.831,z+.382*d,.325,.009,.249,R.rand()>.4?0xbda076:0x436c77);
   R.box(u-.14,y+.803,z+.392*d,.015,.014,.139,0x223947,.175);
   R.round(u+.39,y+.916,z+.17*d,.044,.251,0x92b4b1);R.round(u+.39,y+1.052,z+.17*d,.045,.032,0x324b46)
  }
  const a=R.site.angle+(d<0?PI:0);
  const point=R.v(u,y+1.247,v-d*.047);
  const assigned=j===0&&(guest&&d===1||(y<1&&d===1&&z===-12.54)||(y>1&&d===-1&&z===17.61)||(y>1&&d===1&&z===-3.2));
  if(assigned){
   const n=R.npc.length;
   R.npcAt(guest?.id||'study'+n,u,y,v-d*.047,d<0?PI:0,side>0?'hiker':'walker',guest?.name||['唐言','叶舒','肖清','小禾','夏天','江宁'][n%6],'读者','reading');
   Object.assign(R.npc.at(-1),{seated:true,desk:'book',bookZ:Math.abs(v-z)-.537});
   R.wood(u,y+.813,z+d*.49,.453,.032,.288,0xf5e7cd);
   R.box(u,y+.835,z+d*.49,.012,.012,.288,0xb9aa90)
  }else R.action(u,y,v,1.87,'坐下自习',()=>Venues.sit(point,a),.24)
 }
}

function indoorPot(R,x,y,z){
 R.hit(x,y,z,.68,.82,.68);R.shade(x,y,z,.78,.75,.8,.46);
 R.round(x,y+.388,z,.342,.762,0xd7d3c1);R.round(x,y+.761,z,.358,.066,0xb2aa92);
 R.round(x,y+.801,z,.316,.047,0x524435);
 for(let i=0;i<16;i++){
  const a=i*2.399,r=.18+R.rand()*.39,h=1.08+R.rand()*.85;
  let q=[x+Math.sin(a)*r,y+h,z+Math.cos(a)*r];
  R.beam([x,y+.78,z],q,.023,0x5c7b43);
  R.part('stone',q[0],q[1],q[2],.158,.587,.037,[0x679349,0x3f723e,0x456e36,0x89a14d][i%4],a,.4+i%4*.281)
 }
}
function readingSofa(R,x,y,z,side){
 const tint=side>0?0x316579:0x447f8b;
 R.hit(x,y,z,.962,.972,3.77);R.shade(x,y,z,1.08,3.88,.79,.5);
 R.box(x,y+.175,z,.88,.31,3.69,0x424d51);
 R.part('stone',x+.416*side,y+.652,z,.13,.73,3.67,tint,0,0,-side*.143);
 for(let j=-1;j<=1;j++){
  R.box(x,y+.395,z+j*1.208,.91,.193,1.189,tint);
  const yaw=R.site.angle-PI/2*side;
  R.action(x-.378*side,y,z+j*1.2,1.79,'在沙发上休息',()=>Venues.sit(R.v(x-side*.09,y+1.26,z+j*1.2),R.site.angle-side*PI/2,true))
 }
 for(let i of [-1,1])R.box(x,y+.509,z+i*1.83,.995,.423,.111,tint)
}
function campusKiosk(R,x,y,z,rot,name){
 let dir=Math.cos(rot);
 R.box(x,y+.401,z,.97,.79,.59,0x394d55);
 R.box(x,y+.853,z,.98,.142,.934,0xdee4e5);
 R.box(x,y+1.305,z-.175*dir,.912,1.096,.285,0xf3efe8);
 R.box(x,y+1.39,z+.008*dir,.804,.664,.12,0x142832);
 R.box(x,y+.211,z+.298*dir,.814,.289,.08,0x576d73);
 R.label(name,x,y+1.479,z+.076*dir,.754,.416,rot,'#e2f8ea','#00505f','SELF CHECK');
 R.label('X   ·   开始',x,y+1.207,z+.076*dir,.754,.126,rot,'#16424c','#89e0c0');
 R.box(x,y+.943,z+.248*dir,.53,.05,.321,0x37535a);
 R.lamp(x,y+.969,z+.253*dir,.371,.012,.022,0x7dffd5);
 R.lamp(x,y+1.86,z-.175*dir,.61,.052,.113,0x80ffce);
 R.shade(x,y,z,1.2,1,.72,.43);R.hit(x,y,z,1.07,1.88,.84);
 R.action(x,y,z+.55*dir,2.6,name,()=>LibraryGame.machine(),-.18,.68)
}

function libraryDesk(R,x,y,z){
 // South lobby service island offset to the west, with a clear pass-through lane on its right.
 const ivory=0xf0ebde,metal=0x244c58,oak=0x99704d;
 x=-4.68;
 R.box(x,y+.481,z,4.65,.941,1.08,0xb08c68);
 R.box(x,y+.089,z,4.4,.16,1.176,metal);
 R.box(x,y+1.024,z,4.96,.113,1.29,ivory);
 for(let i=-29;i<=29;i++){
  for(let d of [-1,1])R.wood(x+.077*i,y+.567,z+d*.55,.042,.788,.065,0xc99c6a)
 }
 R.hit(x,y,z,4.94,1.084,1.32);
 R.shade(x,y,z,4.94,1.41,.91,.61);
 for(let i of [-1,1]){
  R.lamp(x,y+.95,z+i*.594,4.736,.035,.045,0xffdf97);
  R.label('总服务台',x,y+.583,z+i*.6,2.38,.502,i<0?PI:0,'#fff2de','#15434f','LIBRARY SERVICES');
  R.box(x+1.22*i,y+1.228,z,.108,.28,.099,metal);
  R.box(x+1.22*i,y+1.48,z,.61,.376,.084,metal);
  R.label('LIBRARY',x+1.22*i,y+1.471,z-.05,.54,.309,PI,'#e2f3ff','#254653','SEU    /    02');
  for(let j=0;j<4;j++)R.wood(x+1.86*i,y+1.11+j*.053,z,.312,.056,.387,j%2===0?0x3b6273:0xdbc596,j*.165)
 }
 R.action(x,y,z+.72,3.5,'咨询图书馆服务台',()=>LibraryGame.info());
 R.npcAt('librarian',x,y,z-1.16,PI,'dog-walker','沈老师','馆员');
 const j=4.6;
 R.wood(j,y+.978,z,3.18,1.945,.244);
 R.hit(j,y,z,3.25,2.203,.51);
 R.shade(j,y,z,3.58,.61,.7,.4);
 R.label('校园书单',j,y+1.465,z+.131,2.93,.714,0,'#f3f1e3','#235663','CAMPUS PICKS    ·    02');
 R.label('九龙湖畔   /   与建筑相遇',j,y+.745,z+.132,2.93,.722,0,'#24535c','#ece8d3','借阅模拟    ·    X');
 R.label('请保持安静',j,y+1.11,z-.132,2.89,1.264,PI,'#f8eed9','#235663','QUIET STUDY');
 R.action(j,y,z+.41,2.74,'查看校园书单',()=>LibraryGame.browse('2F'))
}
function addBoards(R,low,high){
 for(const z of [-24.77,-19.11]){
  const x=7.86,y=low;
  R.action(x-.42,y,z+.24,2.25,'查看楼层指引',()=>LibraryGame.info());
  R.wood(x,y+1.252,z,.193,2.509,2.23);
  R.hit(x,y,z,.32,2.57,2.23);
  R.label('馆内导览',x-.102,y+2.068,z,2.12,.69,-PI/2,'#f1eee8','#15485b','FLOOR GUIDE');
  R.label('2F  服务台 · 南门',x-.101,y+1.369,z,2.12,.712,-PI/2,'#25404c','#ebebe0','INFORMATION   /   SOUTH EXIT');
  R.label('1F  还书 · 北门',x-.101,y+.669,z,2.12,.695,-PI/2,'#154557','#bee2d8','RETURNS   /   NORTH EXIT')
 }
 R.npcAt('reader',5.73,low,-26.584,-PI*.77,'hiker','小陆','读者');
 R.npcAt('reader2',-10.05,high,-26,PI*.45,'walker','方哲','读者','look_around');
 R.npcAt('reader3',6.02,high,35.97,-PI*.22,'cyclist','小言','读者');
 R.npcAt('reader4',-4.44,high,-26.582,.38,'hiker','姜棠','读者')
}

// A light oak book wall at the edge of the double-height hall, based on the
// library's visitor photographs. The walkable interior remains a game layout.
function illuminatedStacks(R){
 const wall=5.625,z=-10.6,w=12.353,oak=0xd59d56,lamp=0xffdf9d;
 R.hit(wall-.134,.19,z,.631,8.955,w+.041);
 R.shade(wall-.141,.19,z,.73,w,.78,.56);
 R.wood(wall,4.621,z,.179,8.847,w+.037,0x9a612d);
 const n=13,d=w/n,h=.522;
 for(let i=0;i<=n;i++){
  const u=z-w/2+i*d;
  R.wood(wall-.224,4.615,u,.531,8.803,.063,oak);
  R.wood(wall-.493,4.62,u,.015,8.819,.076,0xe8b264);
  if(i===n)continue;
  for(let j=0;j<16;j++){
   const y=.367+h*j,q=u+d/2;
   const lit=j>=12||i===0||i===n-1||(i*13+j*7)%9===2;
   R.wood(wall-.294,y+.262,q,.333,.489,d-.066,lit?0xe3b275:0x835531);
   if(!lit||j===12){
    const tint=[0xc58d51,0xbe8c52,0xb5a17b,0xb18446,0xdfca8f][(j+3*i)%5];
    R.part('spines',wall-.417,y+.209,q,d-.089,.353+(i*j%4)*.009,.18,tint,i%2?PI/2:-PI/2)
   }else{
    R.lamp(wall-.461,y+.283,q,.024,.294,d-.13,0xe9bc77)
   }
  }
 }
 for(let j=0;j<=16;j++){
  const y=.367+j*h;
  R.wood(wall-.27,y,z,.587,.053,w+.091,oak);
  R.lamp(wall-.558,y-.044,z,.022,.033,w-.021,lamp);
  if(j%2===0)R.wood(wall-.561,y+.026,z,.042,.057,w+.112,0xe6b263)
 }
 R.wood(wall-.314,.262,z,.566,.196,w+.076,0x775434);
 // The original opening and the flight remain clear under an illuminated ceiling grid.
 for(let j=0;j<6;j++){
  let u=-15.601+j*2.004;
  for(let k of [-1,1])R.lamp(k*2.853,8.888,u,5.545,.029,1.861,0xf6eedf)
 }
}
