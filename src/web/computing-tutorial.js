'use strict';
// COM1-02-05 & 02-06. See the public Teaching and Learning Facilities
// photographs. The in-game lectures, colours and number of seats vary.
const ComputingTutorial=(()=>{
 const {H}=ComputingBasement;
 const wood=0xc6a065,slate=0x34363a,black=0x252328,white=0xe9e6dd,
  steel=0x92928c,bright=0xf6efe2,blue=0x243453,red=0xc25a3d;
 const {place,exit,diffuser}=SeminarKit;
 class Centre extends ComputingOne.Hall{
  constructor(s){
   super(s,'COM1 · Seminar Room 1 & Cerebro',115,-1.315,0,H);
   this.viewBounds=[-7.741,H+2.171,-2.058,34.134,24.831];
   this.print.compact=true;this.print.density=.794;
   this.comOneClasses=true
  }
  recipe(){return 'soc-seminar'}
  contains(p){
   const {x,y,z}=p;
   return y>H-.174&&(x> -8.494&&x<11.561&&z> -20.081&&z< -7.176&&y<H+6.145||
    x> -20.45&&x< -13.492&&z>7.621&&z<15.926&&y<H+3.34)
  }
  geometry(k){
   if(k==='ply')return new T.CylinderGeometry(1,1,1,22);
   return super.geometry(k)
  }
  grain(k){
   if(k==='linen')return `
    vec2 p=roomPos.xz*vec2(1.818,1.795);
    float n=texture2D(roomSurface,p*.36).r;
    float r=fract(sin(dot(floor(p),vec2(21.15,67.86)))*17933.);
    float f=r>.467?p.x:p.y;
    float t=fract(sin(dot(floor(vec2(f*46.,p.x+p.y)),vec2(27.31,48.18)))*873.);
    vec2 joint=abs(fract(p+.5)-.5);
    diffuseColor.rgb*=.752+.43*n+.127*r+.161*t+.27*(1.-smoothstep(.002,.022,min(joint.x,joint.y)));
   `;
   if(k==='baffle')return SeminarKit.grain(k);
   return super.grain(k)
  }
  illuminate(){return `{
   vec3 v=roomPos-vec3(0.,4.277,0.);
   vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
   bool small=v.z>5.;
   float u=small?.577:.639;
   vec2 q=cos(v.xz*(small?vec2(2.36,1.926):vec2(2.652,2.563)));
   float f=.5+.5*q.x*q.y;
   vec2 a=.5+vec2((v.x+1.315)/51.2,-v.z/102.4);
   float ao=mix(1.,texture2D(shadeLow,a).r,1.-smoothstep(.056,.5,v.y));
   vec3 lighting=vec3(1.,.939,.851)*(u+.129*f+.088*n.y);
   float screen=1.-smoothstep(1.3,6.9,length(v-vec3(1.584,2.63,-19.415)));
   lighting+=vec3(.063,.102,.199)*screen;
   lighting*=1.-.162*smoothstep(3.,5.372,v.y);
   outgoingLight=(diffuseColor.rgb*lighting+.093*outgoingLight)*ao;
  }`}
  shade(x,y,z,...a){if(Math.abs(y-H)<.482)super.shade(x,0,z,...a)}
 }
 // Round ply back and orange seat pad. The tablet writing surface is
 // present in Seminar Room 1 only, on the sitter's right.
 function chair(r,x,z,tablet=true,role=null){
  const y=H+.014,c=tablet?0xd5a65d:0xd3ad74;
  r.part('ply',x,y+.445,z,.246,.063,.212,tablet?0xdd7449:0xc95e48);
  r.part('ply',x,y+.754,z+.238,.239,.039,.215,c,0,1.404);
  for(let k of [-1,1]){
   r.beam([x+k*.159,y+.44,z+.132],[x+k*.195,y+.021,z+.239],.027,black);
   r.beam([x+k*.161,y+.429,z-.119],[x+k*.185,y+.024,z-.192],.026,black);
   r.beam([x+k*.139,y+.292,z+.161],[x+k*.122,y+.718,z+.257],.025,slate)
  }
  if(tablet){
   r.box(x+.163,y+.774,z-.355,.468,.041,.371,slate);
   r.box(x+.334,y+.763,z-.169,.131,.039,.374,slate);
   r.beam([x+.322,y+.744,z-.097],[x+.224,y+.211,z+.143],.027,black);
   r.beam([x+.333,y+.742,z-.391],[x+.333,y+.74,z-.095],.026,black);
   r.hit(x+.079,y,z-.151,.552,.837,.792)
  }else r.hit(x,y,z,.514,.916,.487);
  r.shade(x,H,z,.632,.659,.611,.289);
  if(role){
   r.npcAt('cbclass'+role[0],x,H,z,0,role[1],role[0],tablet?'来听研讨课':'在等下一堂课','reading');
   Object.assign(r.npc.at(-1),{seated:true,desk:tablet?'book':null,deskTop:.819,bookZ:.414,sofa:!tablet});
   if(tablet)r.box(x+.083,H+.824,z-.372,.278,.018,.23,white)
  }else r.action(x,H,z+.163,1.339,tablet?'入座 · 研讨室 1':'入座 · Cerebro',()=>{
   Venues.sit(r.v(x,H+1.268,z),r.site.angle,!tablet);
   Object.assign(Venues.seat,{deskTop:.823,bookZ:.412});pitch=tablet?.065:-.069
  },.124,.353)
 }
 function grid(r,l,h,z,Z,y){
  const n=Math.ceil((h-l)/.228),m=Math.ceil((Z-z)/.236);
  r.box((l+h)/2,y+.133,(z+Z)/2,h-l,.142,Z-z,0x716e6c);
  for(let i=0;i<=n;i++)r.box(lerp(l,h,i/n),y,(Z+z)/2,.019,.131,Z-z,white);
  for(let j=0;j<=m;j++)r.box((h+l)/2,y,lerp(z,Z,j/m),h-l,.116,.016,bright);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const u=lerp(l,h,(i+.5)/3),v=lerp(z,Z,(j+.5)/3);
   r.box(u,y-.027,v,.794,.087,.572,0xbab8b2);
   r.lamp(u,y-.076,v,.739,.034,.538,0xfff5df)
  }
 }
 function cerebro(r){
  const x=-17.066,l=-20.457,h=-13.695,z=7.717,Z=15.807,top=H+3.227;
  SeminarKit.roomBounds(r,l,h,z,Z,H,top,[[h,8.23,h,11.551,2.488]]);
  r.wall(l,11.687,.126,8.127,H,3.31,0xaf9281);
  r.box(x,H+1.674,z,h-l,3.323,.137,white);
  r.box(x,H+1.674,Z,h-l,3.323,.137,0x77665d);
  r.box(h-.17,H+1.663,13.65,.214,3.339,4.507,white);
  r.box(h-.17,H+1.648,8.011,.213,3.291,.72,white);
  r.box(h,H+2.854,9.905,.22,.818,3.22,white);
  r.sideDoor(h,H,9.904,1.848,2.338,1,'Cerebro','COM1   /   02-05');
  r.part('linen',x,H-.019,11.765,h-l,.068,Z-z,0x796e65);
  grid(r,l,h,z,Z,top);
  for(let j=0;j<6;j++){
   const u=l+.563+j*1.122;
   r.part('fabric',u,H+1.476,Z-.094,1.071,2.744,.059,j%2?0x7c6355:0x736052);
   r.box(u+.546,H+1.61,Z-.151,.036,3.028,.068,0xa18e7b)
  }
  for(let j=0;j<4;j++){
   const v=z+1.037+j*2.016;
   r.box(l+.094,H+1.682,v,.082,3.189,2.002,j%2?0x725754:0x5c4b4a);
   r.box(h-.33,H+.651,11.937+j*.944,.091,1.189,.928,0x9a352c)
  }
  r.box(x,H+1.812,z+.133,3.477,2.046,.091,black);
  r.box(x,H+1.807,z+.198,3.347,1.914,.046,0xeae4d8);
  r.buttonSign('Cerebro@SoC','COM1   ·   02-05',x,H+1.812,z+.232,2.296,.545);
  SeminarKit.projector(r,x,top,11.511);
  for(let f of [-1,1]){
   r.box(x+f*2.692,H+2.847,z+.281,.343,.44,.259,black);
   r.part('stone',x+f*2.691,H+2.461,Z-.202,.944,.525,.121,black,0,.23)
  }
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)chair(r,-19.178+i*1.436,10.05+j*1.472,false,i===2&&j===2?['Sophie','walker']:null)
 }
 function seminar(r){
  const l=-8.496,h=11.572,x=(l+h)/2,z=-19.743,Z=-7.383,top=H+5.816;
  const door=-7.074;
  SeminarKit.roomBounds(r,l,h,z,Z,H,top,[[door-1.044,Z,door+1.044,Z,2.452]]);
  r.part('linen',x,H-.016,(z+Z)/2,h-l,.064,Z-z,0x807e69);
  for(let u of [l,h])r.wall(u,(z+Z)/2,.164,Z-z,H,5.937,0xd3c1a8);
  r.wall(x,z,h-l,.139,H,5.927,white);
  r.wall((h-6.052)/2,Z,h+6.052,.125,H,5.947,white);
  r.wall(-8.302,Z,.399,.126,H,5.947,white);
  r.box(door,H+4.07,Z,2.146,3.45,.143,white);
  r.wood(door,H+2.462,Z,2.156,.142,.38,wood);
  for(let f of [-1,1]){
   r.wood(door+f*1.036,H+1.182,Z,.096,2.437,.385,0x775038);
   r.wood(door+f*.98,H+1.133,Z-.532,.083,2.272,1.054,0xa37b54);
   r.box(door+f*.921,H+1.462,Z-.521,.035,.691,.152,0x38444c)
  }
  exit(r,door,H+2.772,Z-.135,PI);
  r.buttonSign('SEMINAR   ROOM   1','COM1    /    02-06',door,H+2.926,Z+.174,2.369,.506);
  r.box(x,top+.074,(z+Z)/2,h-l,.206,Z-z,0xd4c9b5);
  for(let j=0;j<=34;j++)r.box(l+j*(h-l)/34,top-.04,(z+Z)/2,.011,.039,Z-z,0x8d826f);
  for(let j=0;j<=21;j++)r.box(x,top-.041,z+j*(Z-z)/21,h-l,.038,.011,0x8d826f);
  for(let i=0;i<9;i++)for(let j=0;j<5;j++){
   const a=l+(.488+i)*(h-l)/9,v=z+(j+.558)*(Z-z)/5;
   r.box(a,top-.066,v,.696,.094,.692,steel);
   for(let k=-1;k<=1;k++)r.lamp(a+k*.21,top-.113,v,.187,.026,.624,0xfeefd7)
  }
  for(let i=0;i<16;i++){
   const u=l+(h-l)*(i+.5)/16;
   r.part('baffle',u,H+1.513,z+.107,(h-l)/16-.015,3.03,.081,i%2?0xc0986c:0xc59e72);
   if(i>=2)r.part('baffle',u,H+1.496,Z-.146,(h-l)/16-.031,2.985,.087,0xa98966);
  }
  for(let j=0;j<11;j++){
   const v=z+(j+.5)*(Z-z)/11;
   for(let u of [l+.14,h-.139])r.part('baffle',u,H+1.52,v,(Z-z)/11-.013,3.051,.095,wood,PI/2)
  }
  // Raised observation strip with a glazed upper band.
  r.box(l+.94,H+3.211,(z+Z)/2,1.894,.404,Z-z,0xaf8664);
  r.box(l+1.868,H+3.625,(z+Z)/2,.135,.996,Z-z,0xc5af94);
  for(let i=0;i<7;i++){
   const v=z+(i+.5)*(Z-z)/7;
   r.box(l+.365,H+4.764,v,.367,1.728,(Z-z)/7-.136,0x393731);
   r.part('glass',l+.613,H+4.772,v,.044,1.728,(Z-z)/7-.177,0xa1aaa5);
   r.box(l+.829,H+4.058,v,.671,.099,(Z-z)/7,0xd7d0bf)
  }
  r.box(x,H+2.948,z+.193,6.323,3.69,.222,black);
  r.graphic('cbseminar',798,449,(g,w,h)=>{
   g.textAlign='left';g.textBaseline='alphabetic';
   const a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#132658');a.addColorStop(1,'#15538b');
   g.fillStyle=a;g.fillRect(0,0,w,h);
   g.lineWidth=2;
   for(let i=0;i<78;i++){
    g.beginPath();g.strokeStyle=i%5?'#2496ae':'#7adccc';
    for(let j=0;j<92;j++){
     const p=j/91,u=40+p*701,v=328+74*Math.sin(p*7.453+2.471*i/78)+41*Math.cos(p*5.117+i*.097)-65*i/78;
     g.lineTo(u,v)
    }
    g.stroke()
   }
   g.font='bold 21px Arial';g.fillStyle='#f6bd85';g.fillText('SCHOOL  OF  COMPUTING    /    COM1',47,64);
   g.font='bold 61px Georgia';g.fillStyle='white';g.fillText('Computational graphics',44,148);
   g.font='27px Arial';g.fillStyle='#c8e1ec';g.fillText('Seminar Room 1',47,202)
  },x,H+2.942,z+.324,6.084,3.437);
  r.floor(x,z+.921,8.326,1.721,H+.142,.196,0xa58262,'wood');
  for(let f of [-1,1]){
   r.box(x+f*6.38,H+3.621,z+.212,3.112,1.867,.211,slate);
   r.box(x+f*6.38,H+3.62,z+.341,2.974,1.736,.062,0xf6ecde);
   r.box(x+f*4.319,H+4.727,z+.66,.606,.74,.568,black);
   r.box(x+f*3.434,H+4.821,z+.473,.454,.532,.399,black);
   r.box(x+f*6.213,H+1.436,z+.548,2.316,1.259,.121,steel);
   r.box(x+f*6.213,H+1.436,z+.627,2.251,1.174,.068,bright)
  }
  r.wood(x+2.417,H+.692,z+1.303,1.411,1.051,.664,wood);
  r.box(x+2.417,H+1.229,z+1.303,1.477,.066,.718,slate);
  r.hit(x+2.417,H,z+1.303,1.421,1.246,.772);
  EducationCentre.laptop(r,x+2.483,H+1.266,z+1.305,-1);
  for(let i=0;i<6;i++)for(let j=0;j<12;j++){
   const u=-5.021+j*.996+1.629*(j>=6),v=-16.356+i*1.372;
   const role=i===1&&j===2?['Ariel','walker']:i===2&&j===9?['Sean','hiker']:i===4&&j===5?['June','walker']:null;
   chair(r,u,v,true,role);
   if((j+2*i)%5===3)for(let k of [-1,1]){
    r.box(u+k*.449,H+.021,v-.109,.027,.013,1.063,0xe0be53);
    r.box(u,H+.022,v-.11+k*.525,.93,.014,.028,0xe0be53)
   }
  }
 }
 function build(s){
  const r=new Centre(s);cerebro(r);seminar(r);r.finish()
 }
 return {build}
})();
