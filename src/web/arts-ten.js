'use strict';
// LT10. Sited on the two school map outlines on the AS4 ridge. The
// photograph is a view from the left at the back, looking towards the
// bright acoustic ribs, the rose panels and the exit by the clock.
// Row count and hidden side entrance are interpretations, not surveys.
const ArtsTen=(()=>{
 const {shellBox:box,ground}=ArtsLink;
 const first=3.744,pitchZ=.977,rise=.264,total=8,last=first+pitchZ*total,H=6.47;
 const top=total*rise,door=6.251,oak=0x955c2e,honey=0xaa6938,cedar=0x86502b,ox=0x813a43,
  plaster=0xe3ddc9,ochre=0xc79960,light=0xeae5d9,garnet=0x92384d,back=0x5a5f62,
  rail=0x403633,black=0x19191c,alloy=0x68696d,tube=0x343537;
 // A bent shell with a slight waist and a rolled top. Every chair shares
 // this mesh and the different colourways are instance attributes.
 function seatBack(){
  const p=[],idx=[],N=8,rows=[[0,.32,.10,-.8],[.043,.446,.11,-1],[.62,.492,.091,-1],[.923,.497,.07,-1],[.986,.472,.063,-.76],[1,.429,.061,-.11],[.986,.472,.063,.77],[.908,.497,.07,1],[.61,.492,.09,1],[.056,.446,.11,1],[.006,.327,.10,.78]];
  for(let [i,[h,w,c,d]]of rows.entries()){
   for(let j=0;j<=N;j++){
    const t=j/N*2-1,edge=Math.abs(t);
    p.push(t*w,h-.5+.028*t*t,.083*h-t*t*c+.031*d*(1.19-.33*edge**4));
    if(!j||!i)continue;
    const l=i*(N+1)+j;
    idx.push(l-1,l,l-N-2,l,l-N-1,l-N-2)
   }
   if(!i||i>5)continue;
   const s=i*(N+1),q=(rows.length-i-1)*(N+1);
   idx.push(s-N-1,q,s,q,s-N-1,q+N+1,s+N,s-1,q+N,s-1,q+2*N+1,q+N)
  }
  for(let j=0;j<N;j++){
   const b=(rows.length-1)*(N+1)+j;
   idx.push(j,j+1,b,j+1,b+1,b)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
  return g
 }
 class Hall extends EducationCentre.Atrium{
  constructor(s){
   super(s,'LT 10 · 文社学院阶梯讲堂',87,0,0,0);
   this.viewBounds=[0,1.3,6.5,9.756,8.5];this.crowd=[];this.print.compact=true;
   this.artsTen=true;this.activeSlide=0
  }
  recipe(){return 'fass10'}
  contains(p){return p.y>-.42&&p.y<H+.314&&Math.abs(p.x)<8.87&&p.z>-.189&&p.z<13.365}
  update(dt,p,inside){
   if(!this.dinersReady&&inside&&Wardrobe.ready){
    this.dinersReady=true;MealProps.diners(this)
   }
   if(this.liveItems)for(let o of this.liveItems){
    const t=o.material.userData.clock;if(t)t.value+=dt
   }
   if(this.screen)this.screen.update(inside,p);
  }
  beforeRemove(){this.screen?.remove()}
  geometry(k){
   if(k==='mould')return seatBack();
   return ArtsLecture.Theatre.prototype.geometry.call(this,k)
  }
  grain(k){
   if(k==='carpet')return `
    vec2 q=roomPos.xz*vec2(2.22,2.49);
    vec2 uv=floor(q);
    float key=fract(dot(uv,vec2(.319691,.5521563))+sin(dot(uv,vec2(.052,.958))));
    vec3 f=texture2D(roomSurface,roomPos.xz*vec2(1.81,.243)).rgb;
    vec3 tile=key>.792?vec3(.426,.664,.804):key>.4?vec3(1.08,.893,.863):vec3(.527,.746,.804);
    float dotty=fract(sin(dot(floor(133.*q),vec2(13.311,83.461)))*986.7);
    float grain=1.-smoothstep(.003,.076,length(fwidth(roomPos.xz)));
    diffuseColor.rgb*=tile*(.714+1.19*f+.76*(dotty-.31)*grain);
   `;
   if(k==='mould')return ArtsLecture.Theatre.prototype.grain.call(this,'felt');
   return super.grain(k)
  }
  illuminate(k){return `
   vec3 p=roomPos;
   vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
   float ceil=1.-smoothstep(.04,.397,abs(p.y-6.23));
   float spot=pow(.5+.5*cos((p.x-.2)*2.61),4.);
   float pool=.24*spot+.36*pow(.5+.5*cos(2.8*p.z-1.84),3.);
   float heightFactor=.26*smoothstep(1.89,5.923,p.y);
   float y=.264*clamp(floor((p.z-3.744)/.977)+1.,0.,8.);
   float occ=mix(1.,texture2D(shadeLow,vec2(.5+p.x/51.2,.5-p.z/102.4)).r,1.-smoothstep(.08,.623,abs(p.y-y)));
   float wave=p.z-.014*p.x*p.x;
   float e=fract((wave-.453)/1.908);
   float edge=.31+.691*pow(sin(e*3.141593),2.);
   float beam=pow(.5+.5*cos((p.x+.26)*2.761),7.);
   vec3 hue=mix(vec3(1.,.834,.741),vec3(.91,.983,1.),smoothstep(1.,5.,p.z));
   float flood=.6+.22*N.y+.21*pool+heightFactor+.13*(1.-smoothstep(.1,4.,p.z));
   float bounce=ceil*(-.194+.36*edge+.126*beam);
   vec3 rim=vec3(.31,.55,.67)*pow(clamp(1.-dot(normalize(vViewPosition),normal),.001,1.),3.)*.097*smoothstep(3.,5.,p.z);
   float cove=1.-.613*ceil*pow(1.-smoothstep(.0,.6,e),3.);
   float s=.787+.213*smoothstep(.053,.365,abs(p.z-.18));
   vec3 warm=vec3(1.,.873,.565)*.226*beam*smoothstep(7.17,8.5,abs(p.x))*smoothstep(1.,4.81,p.y);
   outgoingLight=(diffuseColor.rgb*(hue*flood+vec3(bounce)+warm)+outgoingLight*.117+rim)*cove*occ*s;
  `}
 }
 function block(s,r){
  const l=ground(s,0,4.917)-2.521;
  s.mass([[-8.967,-.064],[9.134,.037],[9.129,13.423],[-9.283,13.286]],l,-l-.291,3,0xc9c4b7,0xac9a80,2);
  for(let y of [-.544,-4.112,-7.718]){
   box(s,.012,y,6.614,18.271,.465,13.797,plaster)
  }
  box(s,.024,H+.327,6.614,18.551,.613,13.818,plaster);
  box(s,.052,H+.684,6.631,18.214,.127,13.573,0xb2ae9e);
  box(s,.114,3.202,13.269,18.469,6.91,.365,0xd5cbbb);
  for(let j of [-1,1]){
   box(s,.038,H+.899,6.614+j*6.795,18.581,.743,.162,light);
   box(s,9.135*j,H+.899,6.634,.182,.742,13.755,light);
   for(let z of [.351,6.585,12.991]){
    const a=ground(s,9.033*j,z)-.588;
    box(s,9.011*j,(6.584+a)/2,z,.395,6.584-a,.59,plaster)
   }
   for(let i=0;i<2;i++){
    const x=-5.116+1.543*i,z=9.761+1.277*j;
    box(s,x,H+1.027,z,1.199,.611,1.214,plaster);
    s.f.post(...s.v(x,H+1.355,z),.427,.092,0x786d62)
   }
  }
  // Leave a full-height through opening at the front, under the clock.
  for(let [x,w]of [[-1.919,14.241],[8.186,1.805]]){
   box(s,x,3.132,-.054,w,6.853,.226,plaster);
   r.wall(x,.083,w,.174,-.126,6.893,oak,'wood')
  }
  box(s,door,4.63,-.052,2.332,4.216,.229,plaster);
  r.wall(door,.046,2.31,.162,3.207,3.51,oak,'wood');
  ArtsLecture.entrance(r,door,true);
  r.floor(0,first*.5-.047,17.788,first+.112,0,.396,0x835348,'carpet');
  r.floor(0,(last+13.385)*.5,17.697,13.389-last,top,.469,0x925552,'carpet');
  r.wall(0,13.029,17.823,.219,top,H-top,0x71373c);
  for(let i=-5;i<=5;i++){
   r.wood(i*1.497,4.292,12.916,.134,4.382,.16,honey);
   r.part('felt',i*1.497+.752,4.475,12.935,1.295,3.416,.106,0x70363f)
  }
 }
 function panels(s,r){
  for(let k of [-1,1]){
   // The short return into the side passage on the left sits outside
   // the rise of the seats. The opposite wall has a continuous lining.
   const edge=k<0?3.177:0;
   if(k<0){
    for(let [z,d]of [[.419,.879],[3.109,.243]]){
     r.wall(-8.797,z,.461,d,0,2.709,honey,'wood')
    }
    r.wall(-8.811,1.57,.393,3.241,2.628,4.03,honey,'wood');
    r.print.sign('EXIT',-8.55,2.847,1.912,.751,.288,PI/2,'#097566','#ffffff');
    r.print.sign('LT 10',-9.079,2.893,1.912,1.626,.443,-PI/2,'#18314a','#f8f3ed','LECTURE  THEATRE');
    r.floor(-9.001,1.956,1.382,2.261,0,.329,0x6c5043,'carpet');
    for(let t of [-1,1]){
     r.part('wood',-9.409,1.241,1.928+t*1.113,1.114,2.482,.096,honey);
     r.box(-9.609,1.484,1.925+t*1.11,.29,.963,.117,0x172028);
     r.round(-9.815,1.03,1.925+t*.988,.034,.29,alloy)
    }
   }
   const len=13.437-edge,z=(edge+13.437)*.5;
   box(s,k*8.944,3.181,z,.261,6.751,len,plaster);
   r.wall(k*8.73,z,.216,len,-.081,H+.013,0xb98248,'wood');
   for(let j=0;j<8;j++){
    if(k<0&&j<2)continue;
    const z0=.04+j*1.608,h=Math.max(0,(j-2)*.363);
    r.wood(k*8.438,3.234,z0,.146,6.493,.142,honey);
    r.wood(k*8.428,h+.116,z0+.816,.199,.078,1.581,0xb1814c);
    const col=j%2?0xaf8b81:0xab8579;
    for(let i of [-1,1])r.part('felt',k*8.509,(5.97+h)/2+.098,z0+.802+i*.366,.215,5.812-h,.708,col);
    r.wood(k*8.403,H-.411,z0+.784,.055,.065,1.652,oak)
   }
   for(let i of [-3.882,-2.074,0]){
    r.box(k*8.967,3.494,8.757+i,.077,3.98,.228,0xc4bbac)
   }
  }
  for(let i=-5;i<=5;i++){
   const x=1.566*i;
   r.part('felt',x+.073,i===4?4.546:4.384,.204,1.317,i===4?3.543:3.871,.136,i%2?0x84303d:0x874250);
   if(i!==4)r.wood(x-.684,3.216,.253,.125,6.431,.193,0x894c2a);
   const span=Math.abs(x-door)<1.032;
   if(!span){
    r.wood(x+.053,1.209,.212,1.388,1.916,.085,0x9c6437);
    for(let j of [.158,2.167])r.wood(x+.056,j,.294,1.487,.079,.066,0xbf8044)
   }
  }
  r.wood(6.237,2.517,.333,2.708,.184,.231,honey);
  // Recessed side speakers, wall-mounted alarm and fire extinguisher.
  for(let k of [-1,1]){
   r.part('stone',-.473+k*4.371,5.107,.555,.714,1.112,.689,0xc8c2bb,0,.24);
   r.part('felt',-.473+k*4.371,5.138,.89,.592,.864,.111,0x8fa1a2,0,.24);
   r.box(-.473+k*4.371,4.833,1.012,.046,.052,.036,tube)
  }
  r.box(4.525,1.377,.328,.522,.911,.043,0xffe4ca);
  r.round(4.541,.861,.505,.122,.608,0xa52112);
  r.box(4.541,1.211,.505,.309,.076,.103,black);
  r.round(4.686,.918,.516,.027,.521,black);
  r.print.sign('FIRE',4.533,1.706,.357,.369,.138,0,'#a12624','#f9ede4');
  r.box(6.25,3.351,.358,1.347,.435,.227,black)
 }
 function row(r,j){
  const z0=first+j*pitchZ,v=z0+pitchZ*.5,y=(j+1)*rise;
  for(let [x,w,n]of [[-6.604,4.024,5],[0,6.656,10],[6.604,4.024,5]]){
   r.floor(x,v,w+.009,pitchZ+.005,y,.328,0x92564d,'carpet');
   const u=x?Math.sign(x)*6.287:0;
   const width=n*.652;
   r.hit(u,y-.039,v+.018,width+.066,1.049,.596);
   r.shade(u,0,v,width,.52,.712,.431);
   r.box(u,y+.273,v+.066,width,.113,.106,tube);
   for(let i=0;i<n;i++){
    const a=u+(i-(n-1)*.5)*.652,angle=-a*.0184,z=v+.028-.101*(a/8)**2;
    const part=(key,p,h,q,W,H,D,col,ax=0)=>{
     r.part(key,a+Math.cos(angle)*p+Math.sin(angle)*q,y+h,z+Math.cos(angle)*q-Math.sin(angle)*p,W,H,D,col,angle,ax)
    };
    const col=(j+i+(x>0?1:0))%2?0x812437:0x4c5357;
    part('mould',0,.728,.198,.569,.558,1,col);
    part('felt',0,.458,-.038,.515,.115,.453,col,-.096);
    part('stone',0,.384,-.033,.533,.087,.451,black,-.081);
    part('stone',0,.194,.018,.098,.413,.117,tube);
    part('stone',0,.031,.023,.211,.049,.324,black);
    for(let k of i===0?[-1,1]:[1]){
     part('stone',k*.327,.51,.05,.066,.363,.376,0x2d2d30);
     part('stone',k*.327,.691,-.016,.073,.046,.493,0x51565a);
     part('stone',k*.327,.705,-.016,.076,.038,.483,tube);
     part('corner',k*.327,.533,-.156,.039,.068,.039,alloy,PI/2)
    }
    const side=i===0?-1:i===n-1?1:0;
    if(side!==0&&(!x||Math.sign(x)!==side)){
     r.action(a+side*.342,y,z-.042,.78,'入座 · LT10  '+String.fromCharCode(65+j)+' 排',()=>{
      const near=Math.hypot(a+.529,z-.581);
      Venues.sit(r.v(a,y+1.247,z-.071),r.site.angle+Math.atan2(-.529-a,z-.581));
      Venues.seat.theatre=true;pitch=Math.atan2(3.447-y-1.247,near)
     },-.044,.215)
    }else if(!side&&r.rand()<(j===2||j===4?.36:.104)){
     r.crowd.push([a,y+.006,z-.034,1,Math.floor(r.rand()*4)]);
     if(i%2===0){
      part('wood',-.015,.694,-.301,.417,.034,.196,0x64472c);
      part('stone',-.018,.724,-.287,.298,.021,.188,0xd7d8cb)
     }
    }
   }
   if(x){
    r.wood(Math.sign(x)*8.298,y+.184,v,.232,.434,pitchZ,0x885436);
    r.hit(Math.sign(x)*8.302,y,v,.319,.937,pitchZ)
   }
  }
  for(let k of [-1,1]){
   const a=k*3.954;
   for(let i=0;i<2;i++){
    const h=y-(1-i)*rise*.5,z=z0+(i+.5)*pitchZ*.5;
    r.floor(a,z,1.274,pitchZ*.5+.009,h,.252,0x86544e,'carpet');
    r.box(a,h+.005,z-.203,1.255,.014,.078,tube);
    r.box(a,h+.013,z-.194,1.247,.009,.026,0xa59d87);
    r.lamp(a+k*.519,h-.069,z-.251,.109,.022,.016,0xffd382)
   }
  }
 }
 function canopy(r){
  // Glowing narrow edge to each baffle, plan curvature and staggered vents.
  r.box(0,6.463,6.459,17.289,.334,13.789,0x907565);
  for(let j=0;j<7;j++){
   const base=.311+j*1.91,y=6.041+j*.032;
   for(let i=-11;i<=11;i++){
    const x=i*.746,z=base+.0133*x*x,ang=-Math.atan(x*.0266);
    const len=.759/Math.cos(ang);
    if(z>13.01)continue;
    r.box(x,y+.071,z,len,.233,.169,0x544339,ang);
    r.box(x,y+.034,z+.132,len+.013,.221,.107,0xc9bdb6,ang);
    r.part('stone',x,y+.108,z+.216,len+.021,.097,.139,0xd1c7ae,ang,-.444);
    r.box(x,y+.162,z-.091,len+.014,.134,.166,0x342922,ang);
    if(z>11.946)continue;
    if(i%3===0){
     r.part('disk',x,6.278,z+.959,.145,.061,.145,alloy);
     r.part('disk',x,6.243,z+.959,.11,.026,.11,0xf5e1ce);
     r.lamp(x,6.221,z+.959,.151,.034,.151,0xf0ffff)
    }else if((i+j)%7===1||(i+j)%7===-2){
     for(let n=0;n<6;n++){
      const a=.306-n*.0443;
      r.part('recess',x,6.278-.018*n,z+.981,a,.064,a,n%2?0x453d3a:0x8f8a84)
     }
    }
   }
  }
  r.round(.143,5.918,6.374,.062,.717,tube);
  r.box(.143,5.541,6.374,.685,.253,.466,plaster);
  r.lamp(.071,5.531,6.145,.146,.117,.046,0xe4faff);
  for(let i=0;i<5;i++)r.box(.309,5.464+.041*i,6.138,.211,.013,.03,tube)
 }
 function make(s){
  s.x=-386.2776;s.z=352.2509;s.base=33.814;
  const r=new Hall(s);
  block(s,r);panels(s,r);canopy(r);
  for(let j=0;j<total;j++)row(r,j);
  ArtsPodium.make(r);
  r.finish();return true
 }
 return {make,Hall}
})();
