'use strict';
// Upper edge of the double-height study commons and the lower student
// corridor. Floor guide and student photography fix the relationships.
// The footprints below are an adaptation to the existing valley mesh.
const ComputingBasement=(()=>{
 const B=-4.374,H=4.277,R=13.641;
 const rects=[[-31.181,52.377,-19.986,5.512],[-31.181,32.778,5.46,21.544]];
 const wall=0xe9e4d9,egg=0xefeade,slate=0x414845,blue=0x143356,pine=0xb28861,steel=0x8a8984,grey=0xb0a99c;
 const {axis,shellBox:box,ground}=ArtsLink;
 class Floor extends ComputingOne.Hall{
  constructor(s){
   super(s,'COM1 · Student Area',114,1.148,0,B);
   this.viewBounds=[11,0,0,54,35];
   this.print.compact=true;this.print.density=.659;this.isComB=true
  }
  recipe(){return 'COM1-study'}
  geometry(k){
   if(k==='seatMesh')return SeminarKit.backrest();
   if(k==='pod')return new T.CylinderGeometry(1,1,1,24);
   if(k==='fluted')return new T.CylinderGeometry(1,1,1,8);
   return super.geometry(k)
  }
  grain(k){
   if(k==='seatMesh'||k==='baffle')return SeminarKit.grain(k);
   if(k==='labRug')return `
    vec2 a=roomPos.xz;
    float n=texture2D(roomSurface,a*.884).r;
    float t=fract(sin(dot(floor(a*vec2(14.,1.27)),vec2(72.82,32.87)))*7547.31);
    float h=fract(sin(dot(floor(a*vec2(83.,8.22)),vec2(18.113,62.3)))*278.42);
    diffuseColor.rgb*=.432+.347*t+.19*h+.754*n;
   `;
   return super.grain(k)
  }
  contains(p){
   const {x,y,z}=p;
   return y>B-.303&&x>-31.44&&x<52.59&&z>-20.2&&z<21.6&&(y<-.048||y<H&&z< -9.689&&(x>17.824||x> -15.241&&x< -7.902))
  }
  shade(u,y,v,w,d,alpha=.53,blur=.427,t=0){
   const k=u>18.513?1:0,ctx=this.shades[k];
   ctx.save();ctx.setTransform(9.857,0,0,17.895,256+9.857*(u-(k?35.706:-6.334)),512+17.895*v);
   if(t)ctx.rotate(t);RoomKit.prototype.shade.call(this,0,k*5,0,w,d,alpha,blur);ctx.restore()
  }
  hit(x,y,z,w,h,d,deck=false,a=0){
   super.hit(x,y,z,w,h,d,deck,a);
   if(!deck&&h>.27&&w*d<64&&y<B+.508)this.shade(x,y,z,w,d,.553,.453,a)
  }
  illuminate(){return `{
   vec3 p=roomPos;
   float east=step(18.513,p.x);
   float day=1.-insideNight;
   vec2 u=vec2(.5+(p.x-mix(-6.334,35.706,east))/51.94,.5-p.z/57.22);
   float floorAO=mix(texture2D(shadeLow,u).r,texture2D(shadeHigh,u).r,east);
   float edge=smoothstep(.021,.121,min(min(u.x,u.y),min(1.-u.x,1.-u.y)));
   float ao=mix(1.,floorAO,edge*(1.-smoothstep(.022,.66,p.y+4.374)));
   vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
   float panes=smoothstep(19.,22.,p.x)*(1.-smoothstep(-18.9,-8.68,p.z));
   float grid=.5+.5*cos(p.x*2.046)*cos(p.z*2.272);
   float base=.491+.151*grid+.089*max(0.,n.y);
   vec3 fill=diffuseColor.rgb*vec3(1.,.968,.881)*base;
   fill+=diffuseColor.rgb*day*panes*(.279-.18*n.z)*mix(vec3(.749,.914,1.),vec3(1.22,.891,.62),insideGold);
   float lab=(1.-smoothstep(-17.691,-17.245,p.x))*smoothstep(-5.071,-4.752,p.z)+smoothstep(-4.748,-4.419,p.x)*(1.-smoothstep(15.13,15.406,p.x))*smoothstep(3.159,3.385,p.z);
   float fall=smoothstep(2.47,3.31,p.y+4.374);
   float shelf=step(-3.84,p.y)*step(p.y,-3.512);
   vec2 glow=abs(fract(vec2(p.x*.387,p.z*.381)+.072)-.5);
   float haze=exp(-10.*dot(glow,glow));
   fill*=1.-lab*(.134+.211*fall-.141*haze);
   fill+=lab*diffuseColor.rgb*vec3(.047,.035,.011)*(1.-.7*shelf);
   float bars=smoothstep(.048,.094,abs(fract((p.x+.197*(p.z+20.)-20.466)/1.329)-.5));
   float gleam=bars*panes*day*max(0.,n.y)*smoothstep(-19.834,-19.16,p.z);
   fill+=diffuseColor.rgb*vec3(1.,.869,.647)*gleam*.174;
   outgoingLight=(fill+outgoingLight*(.158+panes*.074))*ao;
  }`}
  fresh(){HonBuilding.Hall.prototype.fresh.call(this)}
 }
 function slab(r){
  r.floor(10.604,-7.231,83.854,25.818,B,.333,0xd8cfc0,'tile');
  r.floor(.794,13.587,64.209,15.82,B,.333,0xc3bbaf,'tile');
  r.wall(-30.94,.687,.398,41.114,B,4.295,wall);
  r.wall(.892,21.297,64.077,.349,B,4.325,wall);
  r.wall(32.555,13.027,.347,16.853,B,4.241,wall);
  r.wall(52.432,-7.496,.361,26.339,B,4.325,wall);
  // The landing also closes the exposed end of the L1 floor.
  r.wall(52.429,-14.416,.367,11.37,0,4.277,wall);
  r.wall(35.116,-7.615,33.874,.263,B,4.157,wall);
  r.wall(36.95,-9.668,31.791,.263,0,4.205,wall);
  r.wall(-5.873,-17.111,49.725,.31,B,4.273,wall);
  ComputingFoyer.ceiling(r,-30.691,17.922,-16.758,-5.929,B);
  ComputingFoyer.ceiling(r,18.112,52.229,-10.826,-7.624,B);
  r.hit(-11.596,3.492,-14.503,7.291,.163,10.294);
  for(let y of [B,0]){
   const length=y===B?3.573:8.811;
   for(let u of [-15.006,-7.917]){
    r.wall(u,-9.688-length/2,.286,length,y,4.035,wall)
   }
   r.wall(-11.438,-13.986,7.035,.426,y,4.177,wall);
   r.box(-11.418,y+.082,-13.758,7.078,.149,.117,slate);
   r.buttonSign('COM1   /   LIFT',y===B?'B1     STUDENT AREA':'L1     MAIN FOYER',-14.078,y+1.986,-13.742,1.213,.39)
  }
  ComputingFoyer.ceiling(r,-14.975,-7.851,-14.278,-9.615,0);
  new GalleryLift(r,-11.461,-13.414,0,'COM1 · B',['B1','L1'],[B,0],[3.262,3.155],[-.294,.318],
   [['地下自习区','编程机房和靠窗长桌'],['一楼连廊','玻璃门厅和通往 COM3 的走廊']]);
  r.buttonSign('LIFT    /    B1','PROGRAMMING LABS',-11.484,2.956,-9.481,3.411,.455,0);
  r.box(-11.458,3.536,-9.595,7.122,1.445,.265,wall);
  r.buttonSign('STUDENT    AREA    ↓','COM1    /    B1',19.532,2.926,-9.406,2.748,.48,0);
  r.box(19.53,3.491,-9.543,3.219,1.535,.272,wall)
 }
 function studyStair(s,r){
  const a=20.381,b=24.812,m=B/2;
  // Lower flight towards the east, half-landing beside the first
  // full-height window and return flight to an open balcony.
  EducationCentre.steps(r,a,-17.892,b,-17.892,B,m,2.348,13,true,0x968571);
  EducationCentre.steps(r,b,-14.925,a,-14.925,m,0,2.341,13,true,0x968571);
  r.floor(25.861,-16.429,2.166,5.389,m,.218,0x948778,'tile');
  r.floor(19.468,-14.681,2.189,6.742,0,.231,0xb4a78f,'tile');
  const line=(x,z,X,Z,y)=>{
   const a=axis(x,z,X,Z);
   for(let j=0;j<=5;j++)r.box(...a.q(j*a.w/5,y+.547),.046,1.114,.056,pine,-a.t);
   for(let v of [.264,.484,.71,.875,1.115])r.wood(...a.q(a.w/2,y+v),a.w+.074,v>1?.112:.062,.063,v>1?pine:0x92643c,-a.t);
   r.hit(...a.q(a.w/2,y-.178),a.w+.026,1.32,.089,false,a.t)
  };
  for(const k of [-1,1]){
   for(let j=0;j<2;j++){
    const d=(j?-14.925:-17.892)+k*1.127;
    for(const h of [.203,.562,.818,1.088]){
     r.beam([a,(j?0:B)+h,d],[b,m+h,d],h>1?.097:.057,h>1?pine:0x85573f)
    }
   }
  }
  line(b,-19.029,26.884,-19.029,m);
  line(26.884,-19.029,26.884,-13.798,m);line(b,-13.798,26.884,-13.798,m);
  r.wall(25.819,-16.297,2.164,5.319,B,m-B-.018,wall);
  r.hit(22.712,B,-14.891,4.344,2.09,2.315);
  for(let j=0;j<13;j++)for(let k of [0,1]){
   const x=lerp(a,b,((k?12-j:j)+.5)/13);
   const v=k?-14.925:-17.892,h=lerp(k?m:B,k?0:m,(j+1)/13);
   r.box(x,h+.003,v,.342,.016,2.245,0x846e61);
   for(let i of [-3,-2,-1,0,1,2,3])r.box(x,h+.013,v+i*.326,.341,.008,.009,0x473933)
  }
  line(20.46,-13.773,20.46,-10.936,0);
  line(18.437,-16.094,20.464,-16.094,0);
  r.wall(18.432,-13.233,.165,7.011,0,4.019,wall);
  line(20.427,-10.943,33.176,-10.943,0);
  line(33.146,-10.943,46.33,-10.943,0);
  line(46.33,-10.943,52.347,-10.943,0);
  for(let j=0;j<13;j++){
   const x=lerp(a,b,(j+.5)/13);
   r.box(x,B+(1-(j+.5)/26)*2.147-.162,-14.948,.356,-B*(1-(j+.5)/26)-.352,2.071,egg)
  }
 }
 function tallWindows(s,r){
  const z=-20.079,left=20.466,w=(52.373-left)/6;
  for(let i=0;i<6;i++){
   const x=left+w*i,v=x+w/2;
   r.wall(x,z+.167,.626,.583,B,H-B,0xcbb18f);
   const exit=i===1||i===3;
   if(exit){
    const width=(w-.622)*.25;
    for(let f of [-1,1]){
     r.wall(v+f*(w*.5-width*.5),z,width,.336,B,.726,wall);
     r.box(v+f*width*.5,B+.141,z+.053,width,.183,.143,0x8d7963);
     r.box(v+f*width*.5,B+2.804,z+.053,width,.161,.145,0x826f57);
     for(let a of [0,f])r.box(v+a*width,B+1.417,z+.04,.084,2.763,.176,0xa08261);
     r.box(v+f*.112,B+1.189,z+.196,.047,.728,.049,steel)
    }
    r.part('glass',v,B+1.408,z+.017,width*2,2.783,.052,0xacbdb9);
    r.hit(v,B,z,width*2,.881,.211);
    r.part('tile',v,B-.079,z-1.224,w,.197,2.663,0xb8af9f);
    for(let f of [-1,1]){
     const u=v+f*(w/2-.081);
     r.box(u,B+.611,z-1.335,.047,1.203,2.551,0x878d87);
     r.box(u,B-1.74,z-2.39,.119,3.526,.117,steel)
    }
    for(let j=0;j<=16;j++)r.box(v-w*.487+w*j/16,B+.585,z-2.498,.043,1.168,.044,0x676d64);
    r.box(v,B+1.152,z-2.5,w,.067,.089,0x5a625b)
   }else r.wall(v,z,w-.117,.334,B,.726,wall);
   r.wall(v,z+.031,w-.117,.365,-.199,.911,wall);
   for(let [h,y,steps]of [[.738,3.997,3],[B+.714,-.199,4]]){
    r.part('glass',v,(h+y)/2,z,w-.546,y-h,.046,0x859fa5);
    r.hit(v,h,z,w-.526,y-h,.108);
    for(let j=0;j<=steps;j++){
     const u=x+.299+(w-.598)*j/steps;
     r.box(u,(h+y)/2,z+.036,.083,y-h,.163,0x867562)
    }
    for(let k of [h,y,y-.659])r.box(v,k,z+.061,w,.091,.177,0x897765);
    if(h>0||!exit)r.box(v,h-.012,z+.156,w,.106,.392,0xe0ceb3)
   }
   r.wall(v,z,w,.397,3.915,.422,wall);
   r.box(v,3.831,z,w,.172,.538,0xc0b393);
   if(exit)SeminarKit.exit(r,v,B+3.127,z+.184);
  }
  // Sunlight through the upper windows falls on the study tables.
  ComputingFoyer.ceiling(r,18.381,52.596,-20.051,-9.673,0,3.681,3.384);
  for(let j=0;j<6;j++){
   const x=20.467+j*w;
   r.box(x,3.066,-14.899,.372,.724,9.721,egg);
   if(j>=2)r.wall(x,-10.939,.494,.433,B,7.753,0xccac83)
  }
  // Small flecks of reflected daylight on the window side of the tiles.
  const vines=courtNursery(s);
  for(let j=0;j<31;j++){
   const x=21.898+j*.898,z=-21.667-.461*Math.sin(j*.411),g=ground(s,x,z);
   const h=2.245+1.129*Math.sin(2*j);
   vines.shrub(x,g+h*.341,z,.797,h,.691,[0x334932,0x3f6544,0x63733d][j%3],j*1.203)
  }
  vines.bind(169);
  const trees=[[21.38,-28.948,14.918,4.343,1],[26.522,-25.342,13.519,4.344,1],[31.922,-23.655,11.458,2.767,-1],[35.694,-22.184,10.564,1.757,1]];
  RainTree.stand(s,trees.map(([x,v,h,l,f])=>[x,v,h,l,f,ground(s,x,v),r.rand()*tau]))
 }
 function build(s){
  const r=new Floor(s);
  slab(r);studyStair(s,r);tallWindows(s,r);
  ComputingStudy.build(r);
  ComputingLab.build(s,r);
  ComputingPrintLab.build(r);
  r.finish()
 }
 return {B,H,R,rects,build}
})();
