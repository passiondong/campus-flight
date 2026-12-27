'use strict';
// Kent Ridge, AS8. A61 photos looking into opposite ends of the atrium,
// the CLB bus frontage and FASS access diagram. The map runs on an angle:
// +x is AS6, +z leads to AS1. Elevations, rooms and ramp runs are inferred.
const ArtsForum=(()=>{
 const {glazing,steps,line,rail,cup,laptop}=EducationCentre;
 const X=-357.5,Z=216.1,Y=24.299,A=.327,c=Math.cos(A),sn=Math.sin(A),Tn=PI/2;
 const L=.186,M=3.341,B=6.626,C=10.719,D4=14.763,E=18.799,F=22.842,G=26.885,R=30.927;
 const floors=[L,B,C,D4,E,F,G];
 const ivory=0xf6f6ef,pearl=0xe6e8e1,lime=0xded9cc,cement=0xbcbcb4,slate=0x434c52,
   sand=0xc9bb9d,smoke=0x786f66,shadow=0x26313a,glass=0x4b7483,bronze=0x655143,
   metal=0x969d9b,teak=0x905e41,ochre=0xb78359,navy=0x182e48,amber=0xe99436;
 const point=(x,z)=>[(x-X)*c+(z-Z)*sn,(z-Z)*c-(x-X)*sn];
 const seen=new WeakSet();
 function level(d){
  if(d.k!=='nus'||seen.has(d))return;
  seen.add(d);
  ArtsLink.grade(d,point);
  const n=d.g,step=d.r*2/(n-1);
  for(let i=0;i<n;i++){
   const x=i*step-d.r;
   if(x<X-67||x>X+66)continue;
   for(let j=0;j<n;j++){
    const z=j*step-d.r;
    if(z<Z-62||z>Z+56)continue;
    const [u,v]=point(x,z),k=j*n+i;
    const edge=clamp(Math.min((v+34)/12,(38-v)/14,(u+41)/15,(56-u)/18),0,1);
    // Cut the buried east side back, retaining the road and bus platform.
    d.ht[k]=Math.round(lerp(d.ht[k],Math.min(d.ht[k],240),edge*edge*(3-2*edge)))
   }
  }
 }
 function ground(ctx){
  ctx.save();
  ctx.translate(X,Z);ctx.rotate(A);
  ctx.beginPath();
  ctx.moveTo(.6,-33.2);ctx.lineTo(-3.16,-22.086);
  ctx.quadraticCurveTo(3.173,-22.3,11.47,-22.15);
  ctx.quadraticCurveTo(15.728,-22.544,18.46,-23.621);
  ctx.lineTo(23.176,-37.641);ctx.lineTo(10.62,-34.57);
  ctx.closePath();
  ctx.fillStyle='#8bab54';ctx.fill();
  ctx.strokeStyle='#d8d4ab';ctx.lineWidth=.293;ctx.stroke();
  // Sunlit patch in front of the freestanding address.
  ctx.clip();
  const pool=ctx.createRadialGradient(7,-28,1,7,-28,9.964);
  pool.addColorStop(0,'#acc64f');pool.addColorStop(1,'#658643');
  ctx.fillStyle=pool;ctx.fillRect(-4,-39,28,19);
  for(let i=0;i<960;i++){
   ctx.fillStyle=i%4?'#b7d17863':'#68773b8d';
   ctx.fillRect(8+11.31*Math.sin(i*3.963),-31.376+9.32*Math.cos(i*3.621),.408,.697)
  }
  ctx.restore()
 }
 function clear(x,z){
  if(D.k!=='nus'||x<X-81||x>X+178||z<Z-57||z>Z+198)return false;
  const [u,v]=point(x,z);
  return ArtsLink.clear(u,v)||u> -39.197&&u<39.831&&v> -24.86&&v<25.14||
    u<2.581&&u> -45.714&&v> -48.942&&v< -18.1||
    u>32.47&&u<43.7&&v> -21.11&&v<82.49||
    u>=39&&u<96.242&&v> -10.717&&v< -1.289||
    u>87.6&&u<98.1&&v> -43&&v< -5
 }
 const trim=(s,x,h,z,w,H,d,tone,t=0)=>s.f.box(...s.v(x,h,z),w,H,d,tone,-s.angle-t);
 function glassField(s,x,z,X,Z,lo,hi,pane=3.044){
  const w=Math.hypot(X-x,Z-z);
  s.walls[2].quad(s.v(x,lo,z),s.v(X,lo,Z),s.v(X,hi,Z),s.v(x,hi,z),glass,
   Math.max(1,Math.round(w/pane))*.25,Math.max(1,Math.round((hi-lo)/4.039))*.25,s.i);
  const n=Math.max(1,Math.round(w/pane*2));
  for(let j=0;j<=n;j++)trim(s,lerp(x,X,j/n),(lo+hi)*.5,lerp(z,Z,j/n),.069,hi-lo,.069,slate)
 }
 // Horizontal sun fins cast their own shadows. A cut in two of the storeys
 // leaves a white garden loggia open toward the bus stop at the west corner.
 function jacket(s,r){
  const left=-34.767,right=34.574,a=-17.321,b=17.749;
  const horiz=(x0,x1,z,lo,hi,k,m)=>{
   if(x1<=x0)return;
   glassField(s,k<0?x0:x1,z,k<0?x1:x0,z,lo,hi);
   const w=x1-x0,x=(x0+x1)*.5,d=hi-lo;
   r.hit(x,lo,z,w,d,.216);
   for(let j=0;j<m;j++){
    const y=lo+d*j/m;
    trim(s,x,y,z+k*.319,w+.111,.104,.676,shadow);
    trim(s,x,y+.049,z+k*.647,w+.126,.108,.091,0x989089);
    trim(s,x,y-.083,z+k*.6,w+.12,.027,.063,bronze)
   }
   for(let i=0;i<=Math.round(w/4.063);i++){
    const u=lerp(x0,x1,i/Math.round(w/4.063));
    trim(s,u,(lo+hi)*.5,z+k*.47,.057,d,.072,0x6a6761);
    for(let j=0;j<m;j+=2)trim(s,u,lo+.12+d*j/m,z+k*.292,.087,.119,.57,0x5a5e5d)
   }
  };
  const end=(x,z0,z1,lo,hi,k,m)=>{
   glassField(s,x,k<0?z1:z0,x,k<0?z0:z1,lo,hi);
   r.hit(x,lo,(z0+z1)/2,.229,hi-lo,z1-z0);
   for(let i=0;i<m;i++){
    const v=(z0+z1)*.5;
    trim(s,x+k*.294,lerp(lo,hi,i/m),v,.638,.121,z1-z0+.499,shadow);
    trim(s,x+k*.638,lerp(lo,hi,i/m)+.044,v,.07,.119,z1-z0+.544,0x958f89)
   }
  };
  const bands=[[B,D4,6],[D4,F,6],[F,R,6]];
  for(let [lo,hi,m] of bands){
   const cut=lo===D4;
   const l=cut?-12.601:left;
   horiz(l,right,a,lo,hi,-1,m);
   horiz(left,right,b,lo,hi,1,m);
   // Airy terrace above the street and hairline recess along the west face.
   end(left,cut?-6.864:a,3.197,lo,hi,-1,m);
   end(left,13.194,b,lo,hi,-1,m);
   if(!cut)end(right,a,b,lo,hi,1,m);
   else{
    end(right,a,-10.497,lo,hi,1,m);
    end(right,-1.724,b,lo,hi,1,m);
    end(right,-10.497,-1.724,E,hi,1,3);
    for(let z of [-10.537,-1.68])s.box(30.183,D4+1.972,z,8.728,4.048,.18,ivory)
   }
   for(let k of [-1,1]){
    const z=k<0?a:b;
    for(let j=0;j<m;j++){
     const t=lerp(lo,hi,j/m);
     if(!(k===-1&&cut))trim(s,left-.263,t,z+k*.339,.68,.121,.714,slate);
     trim(s,right+.272,t,z+k*.334,.614,.127,.698,slate)
    }
   }
  }
  // A bronze plant screen with individually modelled return fins.
  s.box(left-.111,19.164,8.176,1.526,23.917,10.154,0x6e4534);
  for(let j=0;j<42;j++){
   const z=3.227+.24136*j;
   trim(s,left-.991,19.226,z,.486,23.828,.119,j%5===2?0xad7652:0x8c5a40,-.203)
  }
  for(let y of [B,C,D4,E,F,G,R])trim(s,left-.816,y,8.167,.764,.084,10.125,0x604738);
  // Deep reveal at the open corner. The floor doubles as a balcony.
  for(let y of [D4,F]){
   s.box(-23.631,y-.231,-12.193,22.597,.437,10.674,ivory);
   trim(s,-23.661,y-.341,a-.165,22.752,.304,.577,ivory);
   trim(s,left-.239,y-.341,-12.177,.596,.304,10.546,ivory)
  }
  for(let u of [left+.33,-23.36,-12.77])s.post(u,(D4+F)/2,a+.381,.273,F-D4,ivory);
  for(let [x,z,w,d]of [[left+.066,-12.162,.196,10.314],[-23.715,a+.173,22.169,.132]]){
   r.hit(x,D4+.03,z,w,1.164,d);
   r.part('glass',x,D4+.565,z,w,1.128,d,0xa2b6bc);
   trim(s,x,D4+1.124,z,w+.027,.067,d+.037,metal);
   trim(s,x,D4+.07,z,w,.187,d,0x717981)
  }
  for(let i=0;i<15;i++)r.box(left+.076+i*1.546,D4+.575,a+.17,.034,1.079,.044,slate);
  for(let i=0;i<7;i++)r.box(left+.078,D4+.575,a+.235+i*1.475,.037,1.08,.051,slate);
  // Roof-level bracket pairs and a final strip above the punched opening.
  for(let k of [-1,1]){
   const z=k<0?a-.177:b+.177;
   for(let j=0;j<38;j++){
    const u=left+.558+j*1.842;
    trim(s,u,R+.401,z,.074,1.334,.201,slate);
    trim(s,u,R+1.039,z+.183*k,.107,.127,.684,metal);
    trim(s,u,R-.343,z+.227*k,.11,.081,.607,slate)
   }
   trim(s,-.101,R+1.127,z,69.58,.118,1.183,0x7c7670);
   trim(s,-.109,R-.074,z,69.63,.187,1.243,0x6d6157)
  }
  for(let k of [left,right]){
   for(let z of [R,R+1.135])trim(s,k,z,.148,.843,.132,36.192,0x615751);
   for(let i=0;i<20;i++)trim(s,k,R+.581,-17.313+1.83*i,.092,1.107,.066,slate)
  }
 }
 class Hall extends EducationCentre.Atrium{
  recipe(){return 'as-pale-v1'}
  contains(p){return p.x> -34.82&&p.x<34.84&&Math.abs(p.z)<17.941&&p.y>0&&p.y<R}
  lit(x,y,z,w,d,col){this.lamp(x,y,z,w,.04,d,col)}
  shade(x,y,z,...args){if(y<2.5)super.shade(x,0,z,...args)}
  geometry(k){
   if(k==='soft')return new T.CylinderGeometry(1,1,1,24);
   if(k==='pots')return new T.CylinderGeometry(1,.692,1,16);
   if(k==='leaves')return new T.SphereGeometry(1,6,4);
   if(k==='bead')return new T.SphereGeometry(1,14,8);
   return null
  }
  illuminate(k){return `
    vec2 here=roomPos.xz;
    float y0=roomPos.y;
    vec2 well=abs(here)-vec2(12.59,7.995);
    float edge=max(well.x,well.y);
    float daylight=1.-insideNight;
    float window=smoothstep(12.,18.,abs(here.y));
    float hall=1.-smoothstep(.2,4.,edge);
    float height0=smoothstep(.5,27.,y0);
    float end=1.-smoothstep(.1,1.9,abs(abs(here.x)-13.5));
    float low=1.-smoothstep(1.2,5.7,y0);
    float wash=pow(.53+.47*cos(here.x*1.531),2.);
    float pools=.496+.244*cos(here.x*1.53)+.25*cos(here.y*1.66);
    vec3 light=mix(vec3(.955,.90,.812),vec3(.788,.891,.948),hall*(1.-insideGold));
    light*=daylight*(.202+.296*hall+.148*height0+.171*window);
    vec3 warm=vec3(1.,.834,.598);
    light+=warm*((.22+.218*pools)*(.521+.47*insideNight)+end*(.156+.264*wash));
    light+=vec3(.185,.18,.173)*hall*low;
    vec3 nn=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float hemi=.782+.136*nn.x+.171*nn.y+.081*nn.z;
    vec2 st=.5+vec2((here.x-cdeOrigin.x)/51.2,(cdeOrigin.z-here.y)/102.4);
    float foot=1.-smoothstep(.064,.61,abs(y0-cdeOrigin.y));
    float vignette=smoothstep(.0,.055,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
    float ao=mix(1.,texture2D(shadeLow,st).r,vignette*foot);
    float zone=1.-smoothstep(-21.614,-19.834,here.x);
    float coffee=zone*(1.-smoothstep(-5.09,-4.36,here.y))*(1.-smoothstep(5.619,6.21,y0));
    float display=1.-smoothstep(.146,2.36,abs(here.x+31.281));
    float inLight=.5+.5*cos((here.y+11.674)*4.71);
    light=mix(light,warm*(.29+.139*pools+.414*display+.317*display*inLight)+vec3(.416,.394,.372)*daylight*smoothstep(-30.,-20.,here.x),coffee*.834);
    float focus=max(1.-smoothstep(.12,2.411,abs(here.y-15.712)),1.-smoothstep(.263,2.01,abs(here.x-14.631)));
    float interior=1.-smoothstep(2.641,6.229,y0);
    float scallop0=abs(here.x-14.631)<2.011?cos(here.y*3.246):cos((here.x+15.974)*1.21);
    light+=warm*(.251+.219*scallop0)*focus*interior;
    float terrace=1.-smoothstep(.409,3.72,abs(y0-14.763));
    terrace*=1.-smoothstep(-15.,-11.,here.x);
    terrace*=1.-smoothstep(-9.,-5.,here.y);
    light+=terrace*(.272+.113*pools)*vec3(1.,.949,.859);
    float patio=smoothstep(31.,36.,abs(here.x))+smoothstep(16.,21.,abs(here.y));
    outgoingLight=(outgoingLight*(.273+.297*min(1.,patio))+light*diffuseColor.rgb*hemi)*(.216+.784*ao);
   `}
 }
 function face(r,x,z,w,d,lo,hi,col=ivory){r.wall(x,z,w,d,lo,hi-lo,col)}
 function strip(r,x0,x1,z0,z1,y,h=.426,col=ivory,kind='tile'){
  r.floor((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,h,col,kind);
  r.hit((x0+x1)/2,y-h-.032,(z0+z1)/2,x1-x0,.083,z1-z0)
 }
 function guard(r,x,z,X,Z,h,hi=h,hit=true,spacing=.129){
  const w=Math.hypot(X-x,Z-z),n=Math.ceil(w/spacing),a=Math.atan2(Z-z,X-x);
  const pt=(t,v)=>[lerp(x,X,t),lerp(h,hi,t)+v,lerp(z,Z,t)];
  r.beam(pt(0,1.12),pt(1,1.12),.072,0x574337);
  r.beam(pt(0,.091),pt(1,.091),.051,slate);
  for(let i=0;i<=n;i++){
   const t=i/n;
   r.box(...pt(t,.591),i%7?.021:.043,1.064,.037,0x574d40,-a)
  }
  if(hit){
   const n=hi===h?1:Math.max(2,Math.ceil(w/1.711));
   for(let i=0;i<n;i++)r.hit(...pt((i+.5)/n,-.134),w/n+.012,1.247,.094,false,a)
  }
 }
 const U=18.31,V=-8.832,railZ=7.32,east=13.741,west=-12.608;
 function structure(s,r){
  // A continuous ground floor, no slabs cutting through the lift car.
  const paving=0xe7e2dc;
  for(let [x0,x1,z0,z1,y]of [[-34.791,16.183,-17.43,-4.361,L],[-31.599,16.183,-4.361,12.442,L],[-27.316,16.183,12.442,17.76,L],[16.183,20.437,V,17.76,L],[16.183,20.437,-17.43,V-3.64,L],[20.437,34.617,-17.43,17.76,L]]){
   strip(r,x0,x1,z0,z1,y,.489,paving);
   trim(s,(x0+x1)/2,L-.514,(z0+z1)/2,x1-x0,.118,z1-z0,cement)
  }
  // The shallow balcony on three sides at the height of the ramp.
  strip(r,-9.411,east,-10.811,-railZ,M,.346);
  strip(r,east,east+3.127,-7.934,9.328,M,.346);
  guard(r,-9.367,-railZ,east,-railZ,M);
  guard(r,east,7.327,east,9.297,M);
  guard(r,east,9.252,east+3.133,9.252,M);
  r.box(2.149,M-.251,-railZ,23.153,.514,.196,ivory);
  face(r,3.908,-10.657,19.59,.14,M,B,pearl);
  guard(r,east,railZ,east,-railZ,M);
  r.box(east,M-.26,.023,.317,.529,14.759,ivory);
  r.wall(16.757,2.876,.239,14.77,M,3.244,pearl);
  // Stair core and foyer apertures remain aligned all the way up.
  for(let [i,y] of floors.entries()){
   const y1=floors[i+1]??R;
   if(!i)continue;
   if(i===1){
    strip(r,-9.373,east,-10.618,-railZ,B);
    strip(r,12.786,east,-17.323,-10.602,B);
    guard(r,-9.327,-10.54,12.834,-10.54,B);
    guard(r,12.859,-10.565,12.859,-17.289,B);
    guard(r,west,-7.31,west,-13.913,B);
    r.box(-10.996,B+1.747,-7.494,3.374,3.727,.157,pearl)
   }else strip(r,west,east,-17.323,-railZ,y);
   strip(r,west,east,railZ,17.747,y);
   strip(r,east,34.573,V,17.747,y);
   strip(r,east,16.183,-17.323,V,y);
   strip(r,20.437,34.573,-17.323,V,y);
   strip(r,16.183,20.437,-17.323,V-3.64,y);
   const low=y===E?-6.708:-17.323;
   if(y===E)rail(r,[[-34.571,-6.583],[west,-6.583]],E);
   strip(r,-34.773,west,low,17.747,y);
   const block=i>=3;
   for(let k of [-1,1]){
    const v=railZ*k;
    if(i<3)guard(r,i===1?-9.317:west+.062,v,east-.055,v,y);
    else{
     rail(r,[[west+.081,v],[east-.042,v]],y)
    }
    r.box(.567,y-.252,v,26.557,.51,.199,ivory);
    r.box(.567,y-.529,v,26.611,.063,.209,0xd1cfc9);
    const Z=k*10.672;
    // Internal glazed academic suites beyond the shaded veranda.
    if(i>1){
     glazing(r,[[west,Z],[east,Z]],y+.172,y1-.39,1.818,0xd3d6cf,null,false);
     r.box(.572,y+1.602,Z+k*.091,26.47,2.94,.044,i%2?0x66817f:0x607b7e);
     for(let j=0;j<6;j++){
      let x=-10.539+4.371*j;
      r.lit(x,y1-.431,k*9.157,.317,.164);
      r.box(x,y+.604,Z-k*.022,4.38,1.229,.132,ivory)
     }
     r.hit(.571,y,Z,26.318,3.78,.19)
    }else{
     if(k>0)face(r,.556,Z,26.363,.214,y,y1-.348);else face(r,1.731,Z,22.198,.143,y,y1-.348);
     for(let j=0;j<6;j++)r.lit(-10.539+4.371*j,y1-.441,k*9.157,.298,.144)
    }
    for(let x of [west+.966,-2.897,5.742,east-.288]){
     r.box(x,y+1.87,Z-k*.19,.373,3.796,.291,pearl);
     r.box(x,y+1.679,Z-k*.404,.301,3.348,.142,0xe1ddd1)
    }
   }
   for(const k of [-1,1]){
    const x=k===1?east:west;
    if(block){
     // Three stacked glass boxes seen above both bridges in A61's views.
     const z=k<0&&y===E?-6.591:-7.315;
     glazing(r,[[x,z],[x,7.33]],y,y1-.384,1.534,0x566d68,null,false);
     for(let j=0;j<5;j++){
      const v=-5.945+j*2.977;
      r.box(x+k*1.726,y+1.638,v,.114,3.461,3.012,j%2?0x6a938f:0x7c9f97);
      r.lit(x+k*.783,y1-.581,v,1.332,.074,0xe5fff2);
      r.lit(x+k*.753,y1-.596,v+.163,1.262,.062,0xe5fff4)
     }
     for(let j=0;j<2;j++){
      const v=j===0?z:7.305;
      if(j===0)continue;
      r.wall(x+k*2.012,v,4.07,.136,y,3.712,ivory)
     }
     r.box(x,y-.511,0,.242,1.047,14.683,ivory);
     if(k<0&&y===D4){
      face(r,x-1.72,-7.405,3.452,.181,y,y1-.179);
      face(r,x-.015,-13.581,.162,7.667,y,F)
     }
    }else{
     if(k!==-1||i!==1){
      guard(r,x,railZ,x,-railZ,y);
      r.box(x,y-.254,0,.267,.517,14.72,ivory)
     }
     for(let j=-2;j<=2;j++)r.lit(x+k*1.569,y1-.441,j*3,.227,.196);
     if(k>0)r.wall(16.546,1.688,.263,13.039,y,3.72,pearl)
    }
   }
  }
  for(let x of [16.07,20.55])face(r,x,V-1.762,.281,3.7,L,R);
  face(r,U,V-3.531,4.564,.268,L,R);
  for(let [i,y]of floors.entries()){
   let h=floors[i+1]??R;
   r.box(U,(h+y+3.306)*.5,V,4.192,h-y-3.308,.237,ivory);
   r.print.sign('AS8   /   0'+(i+1),15.46,y+1.886,V+.073,.884,.342,0,'#193453','#ffffff')
  }
  new GalleryLift(r,U,V,0,'AS8',floors.map((_,i)=>'L'+(i+1)),floors,
   floors.map(()=>3.048),[.614,-.946,-1.42,-1.439,-.758,-.941,-.882],[
    ['门厅 · The Coffee Roaster','通往 CLB 巴士站和 PitStop'],['电脑室','AS8-02-01 · 中庭西侧'],['中庭回廊','俯瞰交错坡道'],
    ['FASS 连廊','AS6 二层、AS1 三层及中央图书馆四层'],['内廊','玻璃研讨室外侧'],['中庭高层','采光顶下方'],['顶层','沿回廊观景']
   ])
 }
 // The long diagonal edges in the atrium photograph are ramps, not
 // suspended horizontal corridors. The deck and handrail follow one grade.
 function ramp(r,x,z,X,Z,y,h,w,tone=lime,rails=true){
  const dx=X-x,dz=Z-z,len=Math.hypot(dx,dz),a=Math.atan2(dz,dx),dl=Math.hypot(h-y,len);
  const pt=(t,u=0)=>[x+t*dx-u*dz/len,z+t*dz+u*dx/len];
  const b=r.site.base;
  r.part('tile',(x+X)/2,(h+y)/2-.149,(z+Z)/2,dl+.061,.294,w,tone,-a,0,Math.atan2(h-y,len));
  const n=Math.max(4,Math.ceil(len/.779));
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,[u,v]=pt(t);
   const j=i/n,l=(i+1)/n;
   const poly=[pt(j,-w/2),pt(l,-w/2),pt(l,w/2),pt(j,w/2)].map(p=>r.pt(...p));
   addShape(poly,b+lerp(y,h,j)-.315,b+lerp(y,h,l),(x1,z1)=>{
    const [px,pz]=point(x1,z1);
    return b+lerp(y,h,clamp(((px-x)*dx+(pz-z)*dz)/(len*len),0,1))
   });
   r.hit(u,lerp(y,h,t)-.323,v,len/n+.012,.082,w,false,a)
  }
  for(let k of [-1,1]){
   const u=k*(w/2-.041);
   const [p,q]=pt(0,u),[m,l]=pt(1,u);
   if(rails)guard(r,p,q,m,l,y,h);
   r.beam([p,y-.138,q],[m,h-.138,l],.391,ivory)
  }
 }
 function crossing(s,r){
  // There are two different slopes across the end of the well. The lower
  // run rises to the right and the top one falls away to the right when
  // looking from the east. Conceal the return behind the mezzanine wall.
  const x=-10.993,w=3.142,v=8.939,m=1.898,top=B-.518;
  const rampY=(a,b,z,y,h)=>ramp(r,a,z,b,z,y,h,w,pearl);
  const land=(a,b,t,u,y)=>strip(r,a,b,t,u,y,.326,pearl);
  rampY(11.771,-9.419,v,L,m);
  land(-12.57,-9.401,7.317,10.572,m);
  ArtsCoffee.terrace(r,L,m,guard);
  guard(r,-12.519,10.49,-9.378,10.491,m);
  ramp(r,x,7.327,x,-7.327,m,M,w,ivory);
  land(-12.577,-9.374,-10.68,-7.311,M);
  guard(r,-12.535,-10.642,-12.535,-7.259,M);
  guard(r,-12.568,-10.619,-9.371,-10.619,M);
  // The second flight is a dogleg around the room behind the signage.
  const y=4.715,p=-12.332,q=-15.507;
  land(-9.431,-5.886,-13.939,-10.593,M);
  rampY(-5.9,9.231,p,M,y);
  land(9.19,12.617,-17.131,-10.726,y);
  for(let [a,b,c,d]of [[12.527,-17.07,12.527,-10.775],[9.236,-10.779,12.583,-10.779],[12.518,-17.041,9.194,-17.041]])guard(r,a,b,c,d,y);
  rampY(9.218,-9.407,q,y,top);
  land(-12.604,-9.386,-17.13,-7.306,top);
  guard(r,-9.415,-13.926,-9.415,-7.297,top);
  guard(r,-12.622,-17.092,-9.429,-17.092,top);
  guard(r,-12.566,-13.969,-12.566,-7.318,top);
  ramp(r,x,-7.323,x,7.332,top,B,w,ivory);
  // Short walls under the low part stop visitors walking into a narrowing
  // wedge. None extend above the moving contact plane.
  for(let i=0;i<23;i++){
   const p=(i+.5)/23,u=lerp(11.771,-9.419,p),h=lerp(L,m,p)-L;
   if(h>.311)r.box(u,L+(h-.284)*.5,v,.934,h-.284,w-.201,0xeee9df)
  }
  r.box(x,m-.91,8.912,w-.166,1.276,2.982,pearl);
  // A dark spine and a gently rounded corner lead to the lower ramp.
  face(r,-12.798,-9.642,1.683,2.191,L,C,0x363636);
  r.box(-12.798,L+3.303,-8.485,1.701,.049,.093,0x675747);
  face(r,14.741,1.332,.332,11.412,L,3.491,ivory);
  r.box(14.513,L+.249,1.332,.097,.493,11.413,0xddd9d1);
  for(let i=0;i<6;i++){
   const z=-5.03+2.092*i;
   r.lit(13.95,M-.417,z,.223,.106,0xffe3b8);
   r.box(14.493,M-.731,z,.058,.256,.118,metal)
  }
  // Long dark strip at the edge of the void and the low wall seat.
  r.box(1.163,L+.015,6.924,21.386,.021,.484,0x4d4139);
  for(let i=0;i<9;i++){
   let a=(i+.5)*Tn/9;
   r.box(11.858+1.773*Math.sin(a),L+.016,8.693-1.776*Math.cos(a),.346,.026,.477,0x4d4139,-a)
  }
  r.box(13.619,L+.016,10.039,.478,.023,2.781,0x4d4139);
  r.wood(-12.411,L+.46,-11.941,5.531,.082,.779,0x574239);
  r.box(-12.385,L+.223,-11.928,5.384,.42,.691,slate);
  r.hit(-12.411,L,-11.928,5.527,.5,.756);
  for(let j=0;j<4;j++){
   const u=-14.35+1.287*j;
   r.action(u,L,-11.983,1.502,'坐在坡道旁',()=>Venues.sit(r.v(u,L+1.279,-12.041),r.site.angle,true),.151,.21)
  }
 }
 function canopy(s,r){
  const paint=0xe8e8e2;
  // A skylight over the central well with opaque roofs on either side.
  for(let [x,z,w,d]of [[-23.691,.214,22.238,35.067],[24.128,.214,20.889,35.067],
   [.559,12.522,26.395,10.461],[.569,-12.311,26.386,10.059]]){
   s.box(x,R-.241,z,w,.487,d,paint);
   trim(s,x,R-.533,z,w,.146,d,ivory)
  }
  s.box(.542,R+.301,0,27.812,.211,15.806,0x829ba0);
  r.part('glass',.573,R-.183,0,27.679,.076,15.531,0xd7edfa);
  for(let i=0;i<=17;i++){
   const u=-13.113+i*1.604;
   trim(s,u,R+.648,0,.196,.673,15.933,pearl);
   r.box(u,R-.269,0,.155,.501,15.322,pearl)
  }
  for(let z of [-7.799,0,7.797]){
   trim(s,.542,R+.541,z,27.893,.427,.131,paint);
   r.box(.59,R-.167,z,27.667,.243,.142,ivory)
  }
  for(let k of [-1,1]){
   trim(s,-.027,R+.193,k*17.054+.113,68.884,.6,.219,lime);
   trim(s,k*33.951,R+.193,.237,.219,.6,34.371,lime)
  }
  // The long crowns are permeable mechanical screens, not solid floors.
  for(let [x,z,w,d]of [[-24.941,3.819,14.684,18.783],[22.47,-.147,13.474,27.522],
   [-2.32,11.971,29.813,6.024],[-9.756,-12.186,17.997,5.947]]){
   s.box(x,R+.103,z,w,.246,d,0x9ba196);
   for(let k of [-1,1]){
    const X=x+k*w*.5,Z=z+k*d*.5;
    s.box(X,R+1.041,z,.176,2.123,d,metal);
    s.box(x,R+1.035,Z,w,2.056,.223,metal);
    for(let j=0;j<10;j++){
     trim(s,X+.116*k,R+.102+j*.204,z,.086,.068,d,slate);
     trim(s,x,R+.103+j*.204,Z+.118*k,w,.076,.073,slate)
    }
   }
   for(let u=-w*.5+2;u<w*.5-1.31;u+=3.609)for(let v=-d*.5+1.97;v<d*.5-1.284;v+=3.485){
    trim(s,x+u,R+1.036,z+v,2.975,1.801,2.697,0xc8c6b3);
    s.f.post(...s.v(x+u,R+1.964,z+v),.996,.148,slate);
    s.f.post(...s.v(x+u,R+2.079,z+v),.312,.106,0xabaca2)
   }
  }
  s.box(U,R+1.671,V-1.639,5.766,3.407,5.745,0xa7ada8);
  s.box(U,R+3.419,V-1.64,6.101,.19,6.189,lime)
 }
 // Retaining plinth and the folded approach from Kent Ridge Crescent.
 function street(s,r){
  const white=0xf3f1ec,shade=0xbcbcb3;
  // A sloping street and below-grade parking at the west end.
  for(let k of [-1,1]){
   const z=k<0?-17.197:17.571;
   const h=6.22;
   const x=k<0?-.073:3.667,w=k<0?69.421:61.836;
   s.box(x,L-h*.5,z,w,h,.29,k<0?0xc5c0b5:0x918d85);
   if(k>0)for(let j=0;j<4;j++)trim(s,x,L-.226-.711*j,z+k*.207,w-.102,.032,.117,0x847f72)
  }
  for(let x of [34.417]){
   s.box(x,L-3.664,.177,.322,7.331,34.971,0x888783);
   trim(s,x,L-.287,.177,.637,.616,34.984,pearl)
  }
  for(let x of [-19.187,-10.638,-1.287,8.201,16.642,25.832,32.986]){
   s.post(x,(B+L)*.5,-16.621,.284,B-L,ivory);
   s.post(x,(B+L)*.5,16.826,.297,B-L,pearl)
  }
  // Street-side wall with alternating timber and aluminium fins. The
  // western end is set back into the plinth underneath the cantilever.
  face(r,-33.963,-9.832,.381,10.637,L,B,ivory);
  face(r,-31.296,4.039,.227,16.589,L,B,ivory);
  face(r,-32.624,-4.361,2.872,.212,L,B,ivory);
  // Side panels in the recessed cafe bay, behind the free-standing columns.
  r.wall(-31.142,-15.22,5.97,.174,L,6.107,pearl);

  r.wall(-29.414,12.221,4.181,.202,L,6.137,pearl);
  for(let k of [-1,1]){
   const z=k<0?-16.943:17.256;
   for(let [a,b]of (k<0?[[-9.031,12.77],[12.78,34.54]]:[[-27.241,34.526]])){
    const end=k>0?L+3.213:L+2.353;
    glazing(r,[[a,z],[b,z]],L,end,1.957,metal,null,false);
    const u=(a+b)*.5,d=b-a;
    face(r,u,z,d,.313,end,B,0xeeeae2);
    if(k<0&&a> -10){
     r.box(u,L+.756,z+.184,d,1.547,.161,0xa2a398);
     r.box(u,L+5.078,z-.186,d,2.139,.101,0x355361);
     for(let j=0;j<Math.floor(d/.48);j++){
      const x=a+j*.48+.247;
      r.box(x,L+5.097,z-.331,.157,2.197,.262,0xaead9e,-.33)
     }
    }
    trim(s,u,B-.336,z+k*.391,d,.664,.344,white)
   }
  }
  for(let [x,d]of [[-5.728,6.271],[14.74,35.472]]){
   trim(s,x,L+.244,-17.227,d,.464,.434,cement)
  }
  face(r,34.29,.089,.421,34.384,L,B,white);
  // Primary steps. The lower corner leaves room for people queuing for a bus.
  const x=-16.456,z=-25.867,t=-19.419,w=5.634;
  const h=height(...s.pt(x,z))-Y+.062;
  steps(r,x,z,x,t,h,L,w,20,true,0xc2c0b5);
  strip(r,-22.084,-7.606,t-.023,-17.349,L,.387,lime);
  for(let k of [-1,1]){
   const u=x+k*w*.5;
   r.beam([u,h-.223,z],[u,L-.224,t],.361,white);
   for(let j=0;j<18;j++){
    let p=(j+.5)/18,v=lerp(z,t,p),a=lerp(h,L,p);
    r.box(u+k*.074,a-1.964,v,.24,3.951,.377,0xaba697)
   }
  }
  // Rain cover of closely spaced square columns with translucent end glazing.
  const P=[-28.932,-16.813],Q=[-14.792,-28.004];
  const dx=Q[0]-P[0],dz=Q[1]-P[1],len=Math.hypot(dx,dz),a=Math.atan2(dz,dx);
  function row(o,p,lo,w,d,H,hue,kind='stone'){
   const x=P[0]+Math.cos(a)*o-Math.sin(a)*p,z=P[1]+Math.sin(a)*o+Math.cos(a)*p;
   if(kind==='glass')r.part(kind,x,lo+H*.5,z,w,H,d,hue,-a);
   else trim(s,x,lo+H*.5,z,w,H,d,hue,a)
  }
  const top=L+3.635;
  row(len/2,1.984,top,len+.524,4.477,.181,white);
  row(len/2,-.058,top-2.523,len+.185,.062,2.497,0x8ec1c0,'glass');
  row(len/2,-.081,top-2.611,len+.413,.167,.12,white);
  row(len-.095,1.984,top-2.553,.049,4.411,2.511,0x84afad,'glass');
  row(len-.166,1.984,top-2.61,.14,4.366,.126,white);
  for(let i=0;i<=12;i++){
   const u=len*i/12;
   row(u,.007,top-2.547,.059,.124,2.56,metal);
   row(u,1.96,top-.141,.084,4.194,.141,0xdcdfdc);
   if(i%3===0){
    row(u,.141,top-7.567,.163,.217,7.641,white);
    row(u,2.215,top-.176,1.16,.169,.047,0xfdf7df)
   }
  }
  for(let i=0;i<3;i++)row(len*.5,.01,top-.812*(i+1),len+.18,.112,.025,0x92aaa7);
  // Bisect the open triangular space between the street and the lift.
  // The branch is intentionally a ramp with a single gradient for wheels.
  const tx=-8.876,tz=-19.25,ax=-1.314,az=-37.749,bh=height(...s.pt(ax,az))-Y+.064;
  ramp(r,ax,az,tx,tz,bh,L,4.617,0xc9c5bb,false);
  r.floor(-8.208,-18.123,4.923,2.788,L-.004,.424,0xc5bfb4,'tile');
  for(let j=0;j<3;j++){
   const tt=(j+.5)/3;
   const v=lerp(az,tz,tt),a=lerp(ax,tx,tt);
   r.box(a,lerp(bh,L,tt)-1.639,v,4.451,2.833,6.71,pearl,-.388);
   for(let k of [-1,1]){
    const X=a+k*2.313;
    if(k===1){
     const u=(j+.04)/3;
     s.post(X,lerp(bh,L,tt)+1.913,v,.128,3.965,white);
     r.lit(X-.727,lerp(bh,L,tt)+3.621,v,1.148,.165)
    }
   }
  }
  const wx=(tx+ax)/2,wz=(tz+az)/2;
  r.part('stone',wx,3.079,wz,5.581,.22,20.072,pearl,-.388,-.099);
  for(let k of [-1,1]){
   const dx=2.212*k;
   guard(r,ax+dx,az+.91*k,tx+dx,tz+.914*k,bh,L,true,.19)
  }
  r.buttonSign('Central Library','16181   /   KENT RIDGE CRESCENT',-22.42,-.218,-22.176,3.724,.588,PI+.677);
  for(let d of [-1,1])r.round(-22.42+d*1.169,.467,-22.176-d*.947,.032,1.297,slate);
  for(let i=0;i<9;i++){
   const t=i/8,u=lerp(-28.463,-21.711,t),v=lerp(-16.841,-21.913,t),y=height(...s.pt(u,v))-Y;
   r.round(u,y+.423,v,.108,.837,metal);
   r.round(u,y+.711,v,.113,.085,0xd4a641);
   r.round(u,y+.826,v,.113,.047,pearl)
  }
  // Bands of dark tactile paving and a glazed strip to the bus approach.
  r.box(-14.831,L+.012,-18.471,12.252,.022,.221,0x817d6c);
  r.buttonSign('AS8','FACULTY OF ARTS AND SOCIAL SCIENCES',-16.786,L+3.014,-17.236,4.799,.962,PI);
  r.lit(-16.748,L+3.772,-17.234,5.128,.347);
  r.box(-15.427,L+4.951,-17.096,13.332,2.952,.393,white);
  r.box(-15.441,L+3.862,-17.119,13.465,.117,.638,0x7a8484)
 }
 function planting(s,r){
  // Two dark canopies at the edges frame the corner balcony. Keep the
  // sightline across the road and the bus-to-lift access ramp unobstructed.
  const rows=[[-29.125,-35.873,11.341,5.606,-1],[15.58,-29.803,12.19,6.336,1],[28.246,-21.515,8.267,3.353,1]];
  const g=(x,z)=>height(...s.pt(x,z))-Y;
  RainTree.stand(s,rows.map(([x,z,h,w,f],i)=>[x,z,h,w,f,g(x,z),.367+3.539*i]));
  // The strip tapers down to the street, with a sandstone edge.
  const bed=courtNursery(s);
  for(let i=0;i<56;i++){
   const u=4.585+.498*i,z=-19.417-.508*Math.cos(.196*i);
   const y=g(u,z);
   trim(s,u,y+.211,z-.413,.537,.482,.147,0xd1cabb);
   for(let j=0;j<4;j++){
    const v=z+.33*j+.05*Math.sin(j*3+i),a=.417+.249*Math.sin(i*.839+j*.544);
    bed.shrub(u,y+.438+.03*j,v,.357,.44+a*.35,.282,[0x406a38,0x597037,0x5b8135,0x919047][j],i*.426+j)
   }
  }
  for(let j=0;j<7;j++){
   const u=-26.684-.38*j,z=-18.237+.304*j,h=g(u,z);
   bed.shrub(u,h+.373,z,.399,.603,.371,0x6c8e46,j*1.831)
  }
  bed.bind(142);
  // Low, wide bench behind the first two bays of the translucent screen.
  const a=-.674;
  for(let i of [-1,1]){
   let u=-24.594+1.17*i,z=-18.426-.934*i;
   r.box(u,g(u,z)+.211,z,.187,.392,.461,slate,-a)
  }
  for(let j of [-1,0,1])r.box(-24.594+.113*j,-3.271,-18.426+.126*j,3.621,.085,.153,teak,-a);
 }
 function make(s){
  s.base=Y;
  const r=new Hall(s,'AS8 · Faculty of Arts and Social Sciences',176,-.5,0,L);
  r.viewBounds=[-1,13.471,-1,36.524,22.71];
  structure(s,r);crossing(s,r);canopy(s,r);jacket(s,r);street(s,r);ArtsCoffee.build(r);ArtsStudy.build(s,r,floors);planting(s,r);ArtsCorner.side(s,r,steps,guard,trim);
  r.finish();ArtsLink.bridge(s);
  return true
 }
 return {make,level,clear,ground,ramp,guard,strip}
})();
