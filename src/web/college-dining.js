'use strict';
// The south dining hall straddles two levels. Visitors can cross it
// on foot, collect a meal and give back the same tray on either side.
const CollegeDining=(()=>{
 const {L,H,U,ivory,white,linen,clay,stone,grey,steel,dark,coal,teal,silver,walnut,oak,orange,glazing,steps,rail,at}=CollegeSouth;
 const {floor,wall,pier,garden,path,sign}=CollegeGarden;
 const f=-42.173,b=-17.124,z0=-30.197,X=20.869,x=-17.192,top=H+5.353;
 class Refectory extends CollegeSouth.Commons{
  constructor(s,args=['UTown · South Dining Hall',1.684,-29.68,H,48,5.351,35]){
   super(s,...args);
   this.diningName='Tembusu × Acacia';this.servingHall=true;this.crowd=[];this.staticMeals=[];this.tables=[];
   this.print.density=.574
  }
  contains(p){return p.x> -17.243&&p.x<21.283&&p.z>f-.377&&p.z<b+.33&&p.y>H-.389&&p.y<top-.091}
  geometry(k){
   if(k==='stool')return new T.CylinderGeometry(1,1,1,10);
   if(k==='ball')return new T.SphereGeometry(1,8,5);
   return super.geometry(k)
  }
  update(dt,p,inside){
   if(Wardrobe.ready&&inside&&!this.dinersDrawn&&MealProps.room!==this)MealProps.prepare(this);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside);
   if(this.dinerTime){this.dinerTime.value+=dt;if(inside)this.seatLOD(p)}
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
 }
 function structure(s,r){
  floor(r,x,X,f,b,H,0xdcd5c6,'tile',.301);
  wall(r,x+.068,X-.232,f+.066,b-.056,H-8.719,8.433,0xc0bbb2);
  wall(r,x,x+.296,f,b,H,top-H,ivory);
  const gate=-11.69;
  for(let j of [-1,1]){
   const v=j<0?f:b,iy=j<0?U:L,end=j<0?-45.982:-13.483;
   if(j>0)steps(r,gate,end,gate,v-.013,L,H,5.962,10,true,clay);
   else steps(r,gate,v+.012,gate,end,H,U,5.962,10,true,clay);
   for(let i of [-1,1]){
    const w=gate+i*3.226;
    r.box(w,(iy+top)*.5-.133,(v+end)/2,.217,top-iy+.02,Math.abs(end-v),ivory);

   }
   r.box(gate,top-.447,(v+end)*.5,6.774,.258,Math.abs(end-v)+.104,ivory);
   // Rise toward Acacia with the flights, giving adequate headroom both ways.
   r.box(gate,top-.214,(v+end)*.5,6.861,.23,Math.abs(end-v)+.13,white);
   for(let k of [-1,1])r.lamp(gate+k*1.561,top-.616,(v+end)*.5,.129,.089,1.075,0xfff2d1);
   r.buttonSign(j<0?'ACACIA COLLEGE':'TEMBUSU COLLEGE',j<0?'↑   LEVEL 1':'↓   LEVEL 1',gate,H+2.904,v-.22*j,4.637,.538,j<0?0:PI);
   for(let k of [-1,1])r.box(gate+k*1.841,H+3.933,v-.217*j,.042,2.038,.062,steel);
   wall(r,x,-14.719,v-.144,v+.144,H,top-H,ivory);
   wall(r,-8.671,-5.902,v-.144,v+.144,H,top-H,ivory);
   wall(r,-14.736,-8.658,v-.123,v+.123,H+3.411,top-H-3.411,white);
   glazing(r,[[-5.946,v],[X,v]],H,top-.578,1.561,dark,null,false);
   for(let i=0;i<=4;i++)pier(r,-5.788+6.586*i,H,v-.157*j,top-H,.416);
   r.box(7.432,top-.373,v,27.281,.874,.374,ivory)
  }
  // A low entrance canopy and a separate roof garden parapet.
  for(let i of [-1,1]){
   const v=z0+i*2.41,end=i>0?b:f;
   glazing(r,[[X,end],[X,v]],H,top-.52,1.419,steel,null,false);
   r.box(X,H+.159,(v+end)*.5,.297,.317,Math.abs(v-end),white);
   for(let h of [1.091,3.531,4.181])r.box(X+.246,H+h,(v+end)*.5,.199,.085,Math.abs(v-end),steel);
   for(let j=0;j<=2;j++){
    const z=lerp(v,end,j/2);pier(r,X+.149,H-.015,z,top-H,.443);
   }
   garden(r,X+1.434,H-1.017,(v+end)*.5,2.319,Math.abs(v-end)-.412,.788,1,clay)
  }
  r.box(X,H+4.03,z0,.251,2.201,4.852,white);
  r.box(X+.911,top-.758,-29.667,2.286,.226,26.174,white);
  r.box(X+.031,top-.364,-29.667,.517,.813,26.171,ivory);
  floor(r,X-.011,23.215,z0-2.423,z0+2.431,H-.013,clay);
  wall(r,X-.198,23.213,z0-2.419,z0+2.419,H-4.239,3.994,linen);
  path(r,23.174,z0,27.177,z0,H-.019,at(27.177,z0)+.051,4.803,clay,6);
  for(let i of [-1,1])pier(r,23.062,H-.036,z0+i*2.363,3.539,.291);
  r.box(22.412,H+3.491,z0,4.753,.36,6.725,white);
  r.print.sign('SOUTH   DINING   HALL',24.801,H+3.444,z0,6.49,.541,PI/2,'#274048','#fdfaf0');
  for(let i=-2;i<=2;i++)r.lamp(22.574,H+3.281,z0+i,.172,.083,.169,0xfff8ed);
  floor(r,x-.249,X+.178,f-.341,b+.307,top,0x9faaa9,'stone',.327);
  // Cream mechanical storey, screen walls and recessed blade louvres.
  s.block(1.752,-29.671,37.777,24.384,top,3.898,0,ivory,0xc0c1ba);
  for(let j of [-1,1]){
   const u=1.752+j*19.025;
   r.box(u,top+1.961,-29.671,.247,2.512,22.816,steel);
   for(let i=0;i<13;i++)r.box(u+.252*j,top+.792+i*.193,-29.671,.318,.096,22.933,0x969e9e);
   for(let i=0;i<=6;i++)r.box(u+.372*j,top+1.958,-41.248+i*3.847,.521,3.888,.326,white);
   r.box(u+.048*j,top+3.877,-29.671,1.786,.253,25.15,white)
  }
  for(let i=0;i<5;i++){
   const u=-10.912+6.271*i;
   r.box(u,top+4.39,-33.111,4.323,1.114,6.802,0x939899);
   for(let j of [-1,1])r.part('disc',u,top+4.976,-33.111+j*1.529,1.148,.127,1.148,dark)
  }
  for(let i=0;i<7;i++){
   const u=-4.092+i*3.833;
   r.box(u,top-.536,-29.674,.174,.302,24.929,ivory);
   for(let k=0;k<5;k++)r.lamp(u,top-.698,-39.659+4.991*k,.125,.068,1.463,0xfff2d1)
  }
  for(let i=0;i<119;i++){
   const u=-5.827+i*.2217;
   r.wood(u,top-.431,-29.643,.117,.238,24.89,i%4===0?0x875b3f:0xa36e46)
  }
  for(let v of [-35.01,-25.115])for(let u of [-6.311,3.172,12.588]){
   pier(r,u,H,v,top-H,.337);
   r.box(u,H+2.384,v,.352,.084,.35,teal)
  }
 }
 const menu=[
  [2,'Indian','印度风味','香料蔬菜饭','南印度咖喱饭','扁豆黄姜饭'],
  [7,'Noodles','汤面','鱼丸米粉','香菇汤面','鲜虾面'],
  [3,'Asian','中式小炒','海南鸡饭','黑椒鸡饭','烧肉饭'],
  [8,'Vegetarian','素食','豆腐双拼饭','西兰花盖饭','菜心香菇饭'],
  [10,'Malay','马来风味','椰浆饭','香辣鸡饭','叁巴鱼饭']
 ];
 function line(r,X=-13.545,H=CollegeSouth.H,z0=-30.197,north=false){
  const y=H;
  // Continuous brushed-steel pass and overhead exhaust canopy.
  r.box(X-.167,y+3.686,z0,.58,2.727,21.649,ivory);
  r.box(X+.325,y+2.438,z0,.472,.861,21.643,0x969fa0);
  r.box(X+.596,y+2.898,z0,.16,.091,21.722,white);
  r.lamp(X+.59,y+2.098,z0,.149,.069,21.584,0xfff9ea);
  for(let k=0;k<5;k++){
   const [type,name,zh,...items]=menu[k],z=z0+(k-2)*4.316;
   const b=(u,h,v,w,H,d,c)=>r.box(X+u,y+h,z+v,w,H,d,c);
   b(-2.927,1.582,0,.735,3.103,4.302,0xbac7c6);
   for(let i=-4;i<5;i++)b(-2.535,1.524,.451*i,.024,2.786,.012,grey);
   for(let j=0;j<4;j++)b(-2.518,.593+.456*j,0,.029,.016,4.309,grey);
   b(-.273,.477,0,1.114,.924,4.312,0xbeaa95);
   b(-.259,.123,0,1.173,.146,4.298,0x596266);
   b(-.217,.963,0,1.345,.083,4.312,0xc2ceca);
   b(.436,.927,0,.073,.028,4.319,grey);
   b(-1.664,2.131,0,2.355,.212,4.319,silver);
   b(-2.209,.827,0,.623,.22,4.221,grey);
   r.hit(X-1.547,H,z,4.095,2.998,4.311);
   for(let j of [-1,1]){
    b(-.26,1.653,2.119*j,1.717,1.468,.077,grey);
    b(.577,2.444,j*2.113,.016,.742,.014,0x718080);
    b(1.127,.421,1.952*j,.074,.86,.071,dark);
    b(1.12,.867,1.954*j,.163,.078,.192,steel);
    b(1.116,.897,1.955*j,.133,.022,.156,teal)
   }
   r.part('glass',X+.097,y+1.626,z,.041,.753,4.207,0xa2d3dc);
   for(let u of [0,.133])b(u,1.258,0,.047,.043,4.147,steel);
   r.lamp(X-.069,y+2.109,z,.129,.118,3.93,0xffffdd);
   r.print.sign(name,X+.613,y+2.456,z,2.556,.718,PI/2,'#493e32','#ffedb7',zh);
   for(let i=0;i<6;i++){
    const v=(i-2.5)*.493;
    b(-.291,1.031,v,.772,.078,.482,silver);
    b(-.282,1.066,v,.716,.032,.411,[0xe59842,0x708636,0xa9673e,0xf0ecce,0x7b4a28,0x7c8655][(i+k)%6]);
    for(let j=-1;j<=1;j++)r.part('soft',X-.289+j*.181,y+1.085,z+v+r.rand()*.146-.078,.112,.051,.069,[0xcf7534,0x90a155,0xbe7749,0xe4e7be,0x975830,0x789346][(i+k)%6]);
    r.beam([X-.248,y+1.091,z+v],[X-.541,y+1.245,z+v+.115],.017,steel,'rod')
   }
   for(let i=0;i<6;i++)r.part('dish',X+.104,y+1.058+i*.023,z+1.709,.16,.054,.16,ivory);
   b(.19,1.217,-1.658,.078,.362,.478,coal);
   r.print.sign('SCAN',X+.235,y+1.261,z-1.643,.387,.188,PI/2,'#15383d','#d2ffaa');
   r.npcAt((north?'unchef':'utchef')+k,X-1.174,y+.016,z+.281,PI/2,k%2?'walker':'hiker',(north?['Ravi','Ellie','Jun','Roy','Fay']:['Maya','Jin','Wei','Jay','Ira'])[k],zh+'窗口');
   r.npc.at(-1).vendor=true;
   // A narrow shelf for bowls and a lit backsplash behind the server.
   b(-2.388,1.824,0,.348,.053,3.978,silver);
   for(let j of [-1,1])for(let n=0;n<4;n++)r.part('dish',X-2.382,y+1.894+n*.049,z+j*1.182,.155,.064,.154,ivory);
   b(-2.163,1.212,1.406,.406,.441,.669,dark);
   b(-1.945,1.243,1.412,.039,.248,.602,0x4a7872);
   r.action(X+.707,y,z,2.295,'取餐 · '+zh,()=>DeckKitchen.order(r,type,[name,zh,...items]),-.327,.597);
   // Leave a break in every queue so the two staircases stay connected.
   if(north&&k===2)continue;
   const m=X+3.418;
   for(let j of [-1,1]){
    r.part('disc',m,y+.036,z+1.011*j,.175,.071,.175,steel);
    r.part('rod',m,y+.501,z+1.011*j,.036,.981,.036,grey);
    r.part('rod',m,y+.969,z+1.011*j,.054,.142,.054,coal)
   }
   r.box(m,y+.902,z,.026,.067,2.011,0x34527b);
   r.hit(m,y,z,.091,.995,2.161)
  }
  for(let j=0;j<7;j++){
   let v=z0-10.353+3.587*j;
   r.box(X-2.724,H+1.477,v,.743,2.911,2.191,dark);
   r.box(X-2.343,H+1.455,v,.04,2.837,2.121,silver)
  }
  if(!north)for(let j of [-1,1])DeckKitchen.service(r,-7.283,H,j<0?f+.714:b-.724,j<0?0:PI)
 }
 function seating(r){
  let n=0;
  for(let v of [-39.941,-36.713,-33.451,-26.98,-23.47,-19.978]){
   for(let u of [-3.428,1.064,5.512,10.124,14.828,18.631]){
    const len=u>16?4:5,w=len*.596+.016;
    r.wood(u,H+.733,v,w,.078,.847,n%3===0?0x895e46:0xa47754);
    for(let j of [-1,1]){
     const x=u+j*(w/2-.293);
     r.box(x,H+.354,v,.072,.703,.201,dark);
     r.box(x,H+.072,v,.098,.062,.701,dark);
     for(let i=0;i<len;i++){
      const a=u+.596*(i-(len-1)*.5),z=v+j*.762;
      const peer=n%11===0&&j===1&&i===1;
      const busy=!peer&&r.rand()<.166&&n%6!==0;
      r.part('frSeat',a,H,z,1,1,1,(n+i)%4?0x57483f:0xa56142,(j===1?0:PI)+(!busy&&!peer?(r.rand()-.5)*.218:0));
      if(busy){
       const k=Math.floor(r.rand()*4);
       r.crowd.push([a,H,z,j,k]);DeckKitchen.meal(r,a,H+.777,v+j*.19,k,j<0?PI:0)
      }else if(peer){
       r.npcAt('utdine'+n,a,H,z,0,n%2?'walker':'hiker',['Alex','Xin','Dina','Vik'][n/11],'和舍友约好一起吃晚饭','reading');
       Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.022,desk:'book',deskTop:.795,bookZ:.572});
       DeckKitchen.drink(r,a+.188,H+.776,v-.198,n)
      }else r.action(a,H,v+j*.995,1.392,'入座 · 南餐厅',()=>DeckKitchen.sit(r,a,H,v,j),.171,.168)
     }
    }
    r.hit(u,H,v,w-.071,.817,1.844);
    r.shade(u,H,v,w+.066,1.489,.741,.502);
    if(n%3===1)r.box(u,H+.86,v,.157,.16,.12,0x805344);
    r.tables.push([u,v,len*2]);n++
   }
  }
 }
 function build(s){
  CollegeSouth.on(s);
  const r=new Refectory(s);
  structure(s,r);line(r);seating(r);r.finish();
  return true
 }
 return {build,menu,line,Refectory}
})();
