'use strict';
// Public passage joining the canteen, three lecture theatres and the
// Med+Sci entrance. The existing short centre lines are retained in
// the street graph. Widths and grades are fitted to the playable decks.
const ScienceWay=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby}=LimTjoe;
 const blue=0x1a4d75,gold=0xd09432,maize=0xedb440,tile=0x735545,rice=0xddd9ce;
 const west=.736,canteen=9.245-Y,lib=6.6-2.48-Y,stop=.917-Y;
 const H=3.778,gallery=(x,z)=>west*(1-clamp((x+21.622)/11.6,0,1));
 const slope=(x,z)=>lib*clamp((z-61.406)/12.69,0,1);
 const cap=(s,r,x,z,w,d,y,c=gold)=>{
  support(s,x,y+.102,z,w,.206,d,c);
  support(s,x,y+.266,z,w+.241,.201,d+.138,stone);
  support(s,x,y+.386,z,w+.268,.062,d+.193,silver)
 };
 const tone=(s,r,x,z,w,d,y,col,kind='sciSquares',depth=1.412)=>{
  support(s,x,y-depth*.5-.019,z,w,depth,d,col);
  r.floor(x,z,w,d,y,.141,col,kind)
 };
 function girder(s,r,x,y,z,t,k=0){
  const h=t-y;
  r.part('limCeramic',x,y+h/2,z,.566,h,.559,linen);
  r.hit(x,y,z,.541,h,.546);
  r.box(x,y+.087,z,.589,.172,.591,grey);
  if(!k)return;
  r.box(x,y+1.677,z,.591,2.287,.591,k);
  for(let i of [-1,1]){
   r.print.sign('SCIENCE',x+i*.309,y+1.779,z,.492,.243,i*PI/2,'#162f49','#fffff3','N U S')
  }
 }
 function bench(r,x,y,z,a=0){
  const c=Math.cos(a),v=Math.sin(a);
  const p=(u,h,w)=>[x+u*c-w*v,y+h,z+u*v+w*c];
  for(let i of [-1,1]){
   const b=i*.65;
   for(let j of [-1,1]){
    r.wood(...p(j*.789,.198,b),.086,.412,.27,wood,-a);
    r.box(...p(j*.789,.363,b),.121,.093,.364,dark,-a)
   }
   for(let j of [0,1,2])r.wood(...p(0,.443,b+.119*(j-1)),2.057,.067,.112,ash,-a);
   r.hit(...p(0,0,b),2.031,.483,.366,false,a);
   for(let d of [-1,1])r.action(...p(.51*d,.014,b+.414*i),1.27,'坐在理学院长桌旁',()=>{
    Venues.sit(r.v(...p(.51*d,1.252,b)),A+a+(i<0?PI:0),true)
   },.052)
  }
  for(let j of [-1,1]){
   r.wood(...p(j*.784,.352,0),.132,.704,.627,copper,-a);
   r.wood(...p(j*.784,.162,0),.123,.142,1.357,wood,-a)
  }
  for(let j of [-2,-1,0,1,2])r.wood(...p(0,.756,.152*j),2.187,.078,.143,ash,-a);
  r.hit(x,y,z,2.15,.784,.738,false,a)
 }
 class Walk extends EducationCentre.Atrium{
  constructor(s){
   super(s,'Faculty of Science · LT27 / 28 / 29',138,2,38,0);
   this.wayScience=true;this.print.compact=true;this.print.density=.658;
   this.viewBounds=[0,2,41.632,46.679,34.274]
  }
  contains(p){
   const {x,y,z}=p;
   return y>-1.12&&y<9&&z>33.416&&z<74.187&&((x>-43&&x<21.5&&z<39.97)||(x>7.6&&x<21.552&&(z<49.03||x<14.797||z>62.847)))
  }
  recipe(){return 'sciLink'}
  grain(k){
   if(k==='sciSquares')return `
    vec2 t=roomPos.xz*vec2(3.32,3.32);
    vec2 a=max(fwidth(t),vec2(.0003)),u=abs(fract(t+.5)-.5);
    vec2 line=(1.-smoothstep(vec2(.013),vec2(.014)+.491*a,u))*(1.-smoothstep(.311,1.,a));
    float rand=fract(sin(dot(floor(t),vec2(13.37,82.541)))*8627.15);
    float wet=.166*(1.-smoothstep(.0,.052,u.y));
    diffuseColor.rgb*=(.914+.164*rand)*(1.+.4*max(line.x,line.y)+wet)*(.908+.327*texture2D(roomSurface,roomPos.xz*.154).r);
   `;
   if(k==='sciStrip')return `
    float stripe=roomPos.z*15.;
    float t=1.-smoothstep(.054,.084+.39*fwidth(stripe),abs(fract(stripe)-.5));
    diffuseColor.rgb*=1.-.456*t*(1.-smoothstep(.663,1.22,fwidth(stripe)));
   `;
   return '{'+(LimSkin.grain(k)||super.grain(k))+'}'
  }
  illuminate(k){
   return `
    vec3 p=roomPos;
    float sun=(1.-insideNight)*(1.-.236*insideGold);
    float pool=.5+.5*cos((p.x-.44)*1.75);
    float open=max(smoothstep(38.,40.8,p.z),1.-smoothstep(28.121,34.6,p.z));
    float lamp=1.-smoothstep(0.,2.69,abs(p.z-36.411));
    vec3 day=vec3(.277,.251,.219)+vec3(.158,.177,.204)*open;
    vec3 overhead=vec3(.901,.79,.576)*(.118+.106*pool)*(.446+.557*lamp);
    outgoingLight=outgoingLight*(.461+.375*open)+diffuseColor.rgb*(overhead+day*sun+vec3(.174,.163,.141)*insideNight);
   `
  }
 }
 function build(s){
  s.x=X;s.z=Z;s.base=Y;
  const r=new Walk(s);
  ScienceLower.build(s,r);
  ScienceColonnade.build(s,r);
  ScienceCrossing.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby,blue,gold,maize,tile,rice,west,canteen,lib,stop,H,gallery,slope,cap,tone,girder,bench,build}
})();
