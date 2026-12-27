'use strict';
// Computing 2. The basement meets BIZ2 3, one flight up meets BIZ2 4.
// Foyer at the back of the two fan auditoria. Overall outline after
// OpenStreetMap. The floor maps show relations, not surveyed dimensions.
const ComputingTwo=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const Y=18.015,P=-7.341,B=-3.65,F=0,H=4.277,U=8.561,T4=12.826,R=17.071;
 const levels=[P,B,F,H,U,T4,R];
 const names=['B2','B1','1','2','3','4'];
 const corners=[[26.129,-163.661],[20.07,-157.67],[-8.151,-132.131],[-8.253,-35.204],[10.437,-35.204],
  [11.438,-72.916],[11.935,-122.488],[44.056,-156.763],[40.876,-167.488],[36.5867,-184.8658],[21.862,-181.23]];
 const spine=axis(1.232,-127.132,32.292,-156.801);
 const ends=[-117.773,-79.686];
 const shaft=[6.758,-60.547],flight=[6.006,-68.211,12.341,-68.211];
 const graded=new WeakSet();
 const cream=0xe7ded2,wall=0xe2ded1,edge=0xc2bcb1,shadow=0x454948,grey=0x898f90;
 function prepare(d){
  if(d.k!=='nus'||graded.has(d))return;
  graded.add(d);
  const n=d.g,step=2*d.r/(n-1);
  // Computing Drive meets the entry apron at the bend. Drop the grade
  // alongside the two lecture halls and keep Research Link below it.
  for(let j=0;j<n;j++){
   const z=j*step-d.r;if(Math.abs(z-409)>121)continue;
   for(let i=0;i<n;i++){
    const x=i*step-d.r;if(Math.abs(x+166)>78)continue;
    const [u,v]=HonBuilding.uv(x,z);
    if(u< -44||u>43||v< -215||v> -43)continue;
    const k=i+j*n;
    const near=(a,b,t)=>{let q=clamp((t-a)/(b-a),0,1);return q*q*(3-2*q)};
    const L=near(-44,-27,u)*near(42,21,u)*near(-215,-192,v)*near(-43,-116,v);
    const top=17.78-clamp((v+152)*.112-.086*(u-3),0,8.318);
    const face=near(-141,-108,v-.306*u)*near(-37,-22,u);
    const apron=Math.min(17.8,top+.31*near(-151,-175,v));
    const h=Math.min(apron,lerp(18.123,13.838,face));
    let g=Math.max(d.ht[k],Math.round(lerp(d.ht[k],10*h,L)));
    if(u> -29&&u<18&&v> -143)g=Math.min(g,Math.round(132+Math.max(0.,-v-134)*3));
    const grade=near(-130,-136,v)*near(-21,-8,u)*near(28,16,u)*near(-211,-185,v);
    g=Math.max(g,Math.round(lerp(g,178,grade)));
    d.ht[k]=g
   }
  }
 }
 function cover(p){
  if(D.k!=='nus')return false;
  for(const i of [5129,5609,5610,6062,6063,5432,6064])if(p===D.roads[i]?.[2])return true;
  return false
 }
 class Hall extends EducationCentre.Atrium{
  constructor(s){
   super(s,'COM2 · School of Computing',226,0,-100,0);
   this.viewBounds=[10,4,-111,49,84];
   this.isCom2=true;this.print.compact=true;this.print.density=.686
  }
  recipe(){return 'COM2'}
  update(dt,p,inside){
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside&&p.y>-.171&&p.y<4.106&&p.z< -108.62&&p.z> -127.82)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  contains(p){
   if(p.y<P-.22||p.y>R+.29)return false;
   return inRing(p.x,p.z,corners)||p.x>11&&p.x<14.607&&p.z< -63.088&&p.z> -72.973
  }
  fresh(){HonBuilding.Hall.prototype.fresh.call(this)}
  geometry(k){return BizTwo.Wing.prototype.geometry.call(this,k)}
  grain(k){
   if(k==='smallwall')return `
    vec2 g=vec2(roomPos.x+roomPos.z,roomPos.y)*21.59;
    vec2 cell=floor(g),d=abs(fract(g+.5)-.5);
    vec2 a=fwidth(g)+.0001;
    vec2 joint=(1.-smoothstep(vec2(.012),.034+.54*a,d))*min(vec2(1.),.44/a);
    float salt=fract(sin(dot(cell,vec2(32.71,13.93)))*12538.);
    diffuseColor.rgb*=.935+.079*salt-.467*max(joint.x,joint.y);
   `;
   return BizTwo.Wing.prototype.grain.call(this,k)
  }
  illuminate(k){
   return `{
    vec3 p=roomPos,n=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float j=p.y< -3.697?0.:p.y< -.061?1.:p.y<4.206?2.:p.y<8.527?3.:p.y<12.781?4.:5.;
    float y=j<.5?p.y+7.341:j<1.5?p.y+3.65:j<2.5?p.y:j<3.5?p.y-4.277:j<4.5?p.y-8.561:p.y-12.826;
    vec2 uv=vec2(.5+(p.x-12.)/84.,1.-(mod(j,3.)+.5+(p.z+109.)/168.)/3.);
    float ao=mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,step(2.5,j));
    float slot=pow(.5+.5*cos(1.592*(p.x-2.8)),2.)*pow(.5+.5*cos(1.549*(p.z+.16)),2.);
    float edge=abs(p.x-1.45-max(0.,-p.z-126.65)*.989);
    float sun=smoothstep(4.57,9.43,edge)*(1.-insideNight);
    float warm=pow(1.-smoothstep(.03,4.,abs(y-3.09)),1.54);
    vec3 room=vec3(.713,.681,.647)+vec3(1.,.921,.675)*(.243*slot+.077*warm+.104*n.y);
    vec3 sky=mix(vec3(.69,.81,1.),vec3(1.,.764,.543),insideGold);
    vec3 lit=diffuseColor.rgb*(room*.811+sky*sun*.274)+outgoingLight*.282;
    outgoingLight=mix(lit,outgoingLight+diffuseColor.rgb*.142,smoothstep(10.61,14.97,edge)*.63)*mix(1.,ao,1.-smoothstep(.038,.638,abs(y)));
   }`
  }
  shade(x,y,z,w,d,a=.552,f=.52,rot=0){
   const i=levels.findIndex(h=>Math.abs(h-y)<.319);if(i<0||i>5)return;
   const k=i<3?0:1,t=this.shades[k];
   t.save();t.setTransform(512/84,0,0,1024/504,256+512*(x-12)/84,1024*((i%3)+.5+(z+109)/168)/3);
   if(rot)t.rotate(rot);
   super.shade(0,k*4.71,0,w,d,a,f);t.restore()
  }
  hit(x,y,z,w,h,d,deck=false,angle=0){
   super.hit(x,y,z,w,h,d,deck,angle);
   if(!deck&&h>.379&&w*d<48)this.shade(x,y,z,w,d,.526,.438,angle)
  }
 }
 function plates(s,r){
  const a=axis(...flight),w=a.w,[u,v]=shaft;
  const well=[[u+.018,v-2.087],[u+.018,v+2.087],[u+3.997,v+2.087],[u+3.997,v-2.087]];
  const stairs=[a.p(.018,-3.33),a.p(.018,3.33),a.p(w+2.189,3.33),a.p(w+2.189,-3.33)];
  const ring=[...corners.slice(0,5),[11.221,-63.111],[14.587,-63.111],[14.587,-72.963],...corners.slice(5)];
  const stub=[[-8.173,-129.101],...ring.slice(3,10),[11.94,-128.982]];
  for(let [i,y]of levels.entries()){
   const holes=i<=1||y===R?[]:[well,stairs];
   if(y===H)holes.push([spine.p(13.129,-7.453),spine.p(13.129,-4.059),spine.p(23.312,-4.059),spine.p(23.312,-7.453)]);
   if(y===F)for(const z of ends)holes.push([[-5.724,z-4.033],[-5.724,z+4.033],[-2.591,z+4.033],[-2.591,z-4.033]]);
   seaPlate(s,[i<2?stub:ring,...holes],y-(y===R?.414:.311),y,cream,y===F||y===B?0xb0a697:y===R?0xaeaca4:0xc7c4b9,wall)
  }
  for(let i=0;i<ring.length;i++){
   const {q,w,t}=axis(...ring[i],...ring[(i+1)%ring.length]);
   const lo=i>1&&i<9?P:i===1?F:P;
   box(s,...q(w*.5,R+.261),w+.131,.653,.219,wall,t);
   box(s,...q(w*.5,R+.586),w+.227,.108,.324,grey,t);
   const m=Math.ceil(w/6);
   for(let j=0;j<m;j++){
    const k=(j+.5)*w/m;
    const g=ground(s,...axis(...ring[i],...ring[(i+1)%ring.length]).p(k))-.876;
    if(g<lo-.08)box(s,...q(k,(lo+g)*.5),w/m+.041,lo-g,.301,0x9e9892,t)
   }
  }
 }
 function build(s){
  s.x=HonBuilding.X;s.z=HonBuilding.Z;s.base=Y;
  const r=new Hall(s);
  plates(s,r);
  ComputingSkin.build(s,r);
  ComputingFlight.build(s,r);
  ComputingPassage.build(s,r);
  ComputingBreak.build(s,r);
  ComputingGate.build(s,r);
  ComputingSide.build(s,r);
  r.finish();return true
 }
 return {Y,P,B,F,H,U,T4,R,names,levels,corners,spine,ends,shaft,flight,prepare,cover,build}
})();
