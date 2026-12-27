'use strict';
// Chinese Heritage Centre, pre-renovation foyer. The open octagons share
// a vertical axis. Positive Z faces Yunnan Garden, as in Nantah.house.
const NantahHall=(()=>{
 const ivory=0xfffaed,white=0xfffdf7,shadow=0xd3c6b6,soot=0x393432,slate=0x827463,
  red=0xb51721,brown=0x78272a,wine=0x631a1d,brass=0xca9f54,timber=0x874644,
  terra=0xb26f65,stone=0xe2cfad,ink=0x353136,first=.012,mid=1.181,upper=5.381;
 function light(mat){
  // Approximate the warm light falling through the central light well,
  // with a stronger contribution from the entrance and a cool return above.
  mat.customProgramCacheKey=()=>'nantah-interior-01';
  mat.onBeforeCompile=q=>{
   q.uniforms.afterDark=night;
   q.vertexShader='varying vec3 foyer;\n'+q.vertexShader.replace('#include <project_vertex>',`
    vec4 pLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     pLocal=instanceMatrix*pLocal;
    #endif
    vec3 r=(modelMatrix*pLocal).xyz-vec3(111.68,7.35,519.26);
    foyer=vec3(.77568*r.x-.63115*r.z,r.y,.63115*r.x+.77568*r.z);
    #include <project_vertex>`);
   q.fragmentShader='uniform float afterDark;varying vec3 foyer;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=normalize(vNormal*mat3(viewMatrix));
    float well=1.-smoothstep(1.8,8.1,length(foyer.xz-vec2(0.,1.14)));
    float along=1.-smoothstep(.2,5.,length(foyer.xz-vec2(0.,-6.5)));
    float side=1.-smoothstep(.31,1.37,min(12.84-abs(foyer.x),8.74-abs(foyer.z)));
    float door=(1.-smoothstep(1.3,6.,abs(foyer.x)))*smoothstep(4.5,9.,foyer.z);
    float upper=smoothstep(3.9,13.,foyer.y);
    float sky=.24*well+.31*upper+.21*door*(1.-afterDark);
    float shade=1.-.28*side*abs(n.y)-.32*(1.-smoothstep(-.02,.34,foyer.y))*(1.-abs(n.y));
    float returnLight=.482+.38*along+.14*n.y+.081*abs(n.z)+.037*n.x;
    // Occlusion at column bases, the shaded perimeter, stair cornices
    // and the pool of light on the rear wall behind the landing.
    vec2 delta=abs(vec2(foyer.x,foyer.z-1.169))-vec2(3.657,4.023);
    float edge=length(delta);
    float storey=mod(foyer.y+.001,5.36);
    float field=smoothstep(.195,1.19,edge);
    float rear=1.-smoothstep(0.,1.85,abs(foyer.z+8.475));
    float eastWest=smoothstep(10.76,12.95,abs(foyer.x));
    float rail=length(vec2(foyer.x,foyer.z-1.188));
    float top=smoothstep(1.98,5.296,storey);
    float localShade=(1.-field)*(1.-smoothstep(.105,.52,storey));
    float ylight=clamp(1.-abs(foyer.y-3.65)/3.5,0.,1.);
    float lights=pow(max(0.,.5+.5*cos(foyer.x*1.57)),4.)*ylight*ylight;
    shade*=1.-.49*localShade-.19*top-.13*eastWest-.126*side;
    returnLight+=rear*(.05+.318*lights+.157*along);
    returnLight+=.128*well-.14*smoothstep(2.62,5.46,rail)*top;
    if(foyer.y>5.1&&abs(foyer.x)<3.92&&abs(foyer.z-1.188)<4.058){
     shade*=.688+.175*smoothstep(5.35,14.,foyer.y);
     sky+=.143*upper;
    }
    vec3 glow=mix(vec3(1.,.931,.848),vec3(.793,.906,1.019),upper);
    vec3 fill=glow*(returnLight+sky)*mix(1.,.8,afterDark);
    vec2 eye=cameraPosition.xz-vec2(111.68,519.26);
    float entryAdapt=smoothstep(10.,29.,dot(eye,vec2(.63115,.77568)));
    float exterior=1.-smoothstep(7.3,9.45,foyer.z);
    float response=1.-entryAdapt*exterior*.848*(1.-afterDark*.28);
    outgoingLight=(diffuseColor.rgb*(fill*shade)+outgoingLight*.136)*response;
    #include <opaque_fragment>`)
  };return mat
 }
 function join(s,p,q,y,h,d,c){
  const [x,z]=p,[u,v]=q;
  s.f.box(...s.v((x+u)*.5,y,(z+v)*.5),Math.hypot(x-u,z-v)+.008,h,d,c,-s.angle-Math.atan2(v-z,u-x))
 }
 function inside(s){
  const forms=new Forms(),tops=new Batch();
  const h=new Site(s.b,s.i,s.walls,tops,forms,s.angle);
  h.x=s.x;h.z=s.z;h.base=s.base;
  function build(){
   for(let [rows,g]of [[forms.boxes,new T.BoxGeometry()],[forms.rounds,new T.CylinderGeometry(1,1,1,14)]])
    if(rows.length)tileRows(rows,g,light(new T.MeshLambertMaterial()),{max:662,span:144,cast:false,form:true});
   tops.build(light(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),false,false)
  }
  return [h,build]
 }
 function skin(s){
  const wall=0xfefcf2;
  // Leave the central double doors completely open at walking height.
  for(let k of [-1,1]){
   s.box(k*7.624,4.116,8.737,10.972,13.248,.426,wall);
   s.box(k*12.932,4.082,0,.356,13.316,17.883,wall)
  }
  s.box(0,-.992,8.718,4.306,1.966,.471,0x81796f);
  s.box(0,6.913,8.737,4.282,7.62,.426,wall);
  s.box(0,4.06,-8.746,26.22,13.362,.408,wall);
  // Upper gallery and glazed storey. The vertical light well continues
  // above the public landing but ends before the ceramic hip roof.
  for(let [y,dy,x,z,d] of [[12.705,4.076,11.72,-1.26,13.42],[17.536,5.475,10.15,-.51,13.92]]){
   for(let k of [-1,1]){
    s.box(k*(x-.124),y,z,.248,dy,d,wall);
    s.box(0,y,z+k*(d/2-.123),2*x,.246+dy,.246,wall)
   }
  }
  s.box(0,19.417,-.51,20.22,2.174,13.87,ivory)
 }
 function mosaic(){
  let c=canvas(256),k=84213,r=()=>((k=k*16807%2147483647)/2147483647);
  c.fillStyle='#d4afa0';c.fillRect(0,0,256,256);
  for(let i=0;i<16;i++)for(let j=0;j<16;j++){
   let l=Math.floor(r()*41);
   c.fillStyle='rgb('+(136+l)+','+(65+l)+','+(64+l)+')';
   c.fillRect(16*i+.57,16*j+.52,14.7,14.8);
   c.fillStyle='#fff5df29';c.fillRect(16*i+1.24,16*j+.71,13.78,1.18)
  }
  return c
 }
 function floorMap(){
  let c=canvas(512),k=83357,r=()=>((k=k*16807%2147483647)/2147483647);
  c.fillStyle='#b9a38d';c.fillRect(0,0,512,512);
  for(let x=0;x<32;x++)for(let z=0;z<32;z++){
   let f=((x>>2)^(z>>2))&1,l=Math.floor(r()*18)+f*23;
   c.fillStyle='rgb('+(193+l)+','+(175+l)+','+(153+l)+')';c.fillRect(16*x+.37,16*z+.37,15.16,15.16);
   c.fillStyle='#fff5df73';c.fillRect(16*x+.72,16*z+1.08,14.7,.64)
  }
  const img=c.getImageData(0,0,512,512);
  for(let j=0;j<img.data.length;j+=4){
   let f=(r()-.5)*21;
   for(let k=0;k<3;k++)img.data[j+k]+=f
  }
  c.putImageData(img,0,0);return c
 }
 function floor(h,floorTiles){
  const m=new Batch(),b=Nantah.facade(h);
  deckSlab(h,0,.151,25.913,18.459,first,2.879,shadow);
  const pt=(x,z)=>h.v(x,first+.024,z);
  m.quad(pt(-12.84,-8.67),pt(-12.84,9.461),pt(12.84,9.461),pt(12.84,-8.67),0xfffefa,4.9,6.94);
  m.build(light(new T.MeshLambertMaterial({vertexColors:true,map:floorTiles,side:T.DoubleSide})),false,false);
  for(let k of [-1,1]){
   b(k*12.711,.142,0,.128,.247,17.43,0x534139);
   b(k*7.411,.142,8.447,10.626,.247,.171,0x534139);
   b(k*7.411,.142,-8.478,10.626,.247,.171,0x534139)
  }
  b(0,.04,9.448,4.256,.068,.422,slate);
  for(let j=0;j<12;j++)b(0,.08,9.26+j*.034,4.242,.012,.014,0x5e5451)
 }
 function columns(h){
  let tile=new Batch(),b=Nantah.facade(h);
  function post(x,z,lo,hi,r,collar=true){
   let p=h.ring(x,z,r,24);
   recordPrism(h,p,lo,hi);
   const at=(i,y)=>h.v(p[i%24][0],y,p[i%24][1]);
   for(let i=0;i<24;i++){
    const u=j=>j*tau*r/(24*.584),v=(hi-lo)/.584;
    const A=at(i,lo),B=at(i+1,lo),C=at(i+1,hi),D=at(i,hi);
    tile.tri(A,B,C,0xffffff,[u(i),0,u(i+1),0,u(i+1),v]);
    tile.tri(A,C,D,0xffffff,[u(i),0,u(i+1),v,u(i),v])
   }
   if(collar){
    h.band(x,z,r+.025,r+.025,lo,lo+.199,0x342f2b,24);
    h.band(x,z,r+.048,r+.048,lo+.185,lo+.236,slate,24)
   }
  }
  for(let k of [-1,1]){
   for(let z of [-2.854,5.192]){
    let x=3.657*k;
    post(x,z,.041,10.76,.286);
    h.cap(h.ring(x,z,.689,28),.052,0x654f44);
    h.band(x,z,.694,.717,.053,.054,0x9a866a,28)
   }
   post(2.716*k,9.243,.068,4.805,.235);
   for(let x of [2.766,5.35])post(x*k,12,.053,4.617,.227);
   for(let x of [-9.645,9.645])post(x,k*4.349,5.28,10.79,.229)
  }
  tile.build(light(new T.MeshLambertMaterial({vertexColors:true,map:texture(mosaic(),true),side:T.DoubleSide})),false,false)
 }
 function balustrade(h,p,q,y,count=1,heavy=true){
  const [x,z]=p,[u,v]=q;
  let b=Nantah.facade(h),ang=Math.atan2(v-z,u-x),c=Math.cos(ang),d=Math.sin(ang);
  let L=Math.hypot(x-u,z-v),pitch=L/count;
  // Handrail over a nested red rectangle with a paired central divider.
  function bar(t,o,w,a,r,col=red){b(x+t*c,y+o,z+t*d,w,a,r,col,ang)}
  if(heavy)h.box((x+u)/2,y+.573,(z+v)/2,L,1.092,.096,red,ang);
  bar(L*.5,.989,L,.101,.11,red);
  bar(L*.5,.773,L,.038,.051,red);
  bar(L*.5,.195,L,.052,.064,red);
  for(let j=0;j<=count;j++){
   let f=j*pitch;
   bar(f,.561,.123,1.148,.124,red);
   bar(f,1.088,.156,.062,.153,brown);
   bar(f,1.162,.124,.078,.119,red);
   if(j===count)continue;
   bar(f+pitch*.5,.554,pitch-.13,.039,.051);
   for(let x of [f+.109,f+pitch*.5-.071,f+pitch*.5+.071,f+pitch-.109])bar(x,.471,.033,.536,.039)
  }
  if(!heavy){
   // A narrow invisible collision strip keeps visitors on the gallery.
   const local=([a,z],s)=>[a-d*s,z+c*s];
   recordPrism(h,[local(p,.079),local(q,.079),local(q,-.079),local(p,-.079)],y,y+1.09)
  }
 }
 function gallery(h,r,z,lo,hi,x0,x1,y,tier){
  let cx=1.475*r/3.71,cz=1.402*r/3.71;
  const inner=[[-cx,z-r],[cx,z-r],[r,z-cz],[r,z+cz],[cx,z+r],[-cx,z+r],[-r,z+cz],[-r,z-cz]];
  const outer=[[-cx,lo],[cx,lo],[x1,lo],[x1,hi],[cx,hi],[-cx,hi],[x0,hi],[x0,lo]];
  const thickness=tier===0?.426:.313;
  // Eight quadrilaterals leave the central octagon completely open.
  for(let j=0;j<8;j++){
   let k=(j+1)%8;
   let a=inner[j],b=inner[k],p=[a,b,outer[k],outer[j]];
   addShape(p.map(t=>h.pt(...t)),h.base+y-thickness,h.base+y,()=>h.base+y);
   h.cap(p,y,0xd8c3a2);h.cap(p,y-thickness,ivory);
   h.tops.quad(h.v(a[0],y,a[1]),h.v(b[0],y,b[1]),h.v(b[0],y-thickness,b[1]),h.v(a[0],y-thickness,a[1]),ivory);
   join(h,a,b,y-.018,.074,.128,white);
   join(h,a,b,y-thickness+.021,.087,.156,white);
   balustrade(h,a,b,y,2,false)
  }
  if(!tier){
   for(let k of [-1,1])deckSlab(h,k*11.212,-6.707,3.146,3.79,y,thickness,stone);
   join(h,[-9.642,-4.847],[9.642,-4.847],y-.229,.446,.123,white);
   for(let k of [-1,1]){
    let a=1.798*k,b=9.615*k;
    balustrade(h,[a,-4.712],[b,-4.712],y,5,false);
    balustrade(h,[0,-4.712],[a,-4.712],y,1,false)
   }
  }
  const B=Nantah.facade(h);
  for(let v of [lo+.35,hi-.248])B(0,y-thickness-.135,v,x1-x0,.316,.352,ivory);
  for(let u of [x0+.314,x1-.314])B(u,y-thickness-.12,.5*(lo+hi),.423,.276,hi-lo,ivory);
  if(tier===2){
   // Cloud outlines under the upper cornice.
   for(let i=0;i<8;i++){
    let [u,v]=inner[i],[x,z]=inner[(i+1)%8],a=Math.atan2(z-v,x-u),l=Math.hypot(x-u,z-v);
    const edge=(s,y)=>[u+s*Math.cos(a),y,v+s*Math.sin(a)];
    for(let s of [.126,l-.126])brace(h,edge(s,y-.290),edge(s,y-.058),.019,red);
    for(let o of [.055,.291])brace(h,edge(.126,y-o),edge(l-.126,y-o),.018,red)
   }
  }
 }
 function stairs(h){
  let B=Nantah.facade(h);
  const landing=-6.716,wide=3.476,betw=1.737,long=7.902,back=-4.826;
  deckSlab(h,0,landing,wide,3.78,mid,1.496,stone);
  const flight=(t,x,z,w,hi,lo,n,len,rail)=>{
   let d=len/n,b=Nantah.facade(t);
   recordStairs(t,x,z+.5*d,w,hi,n,d,0,lo);
   for(let j=0;j<n;j++){
    let y=lerp(hi,lo,j/n),m=z+(j+.5)*d;
    b(x,(y-.343)*.5,m,w,y+.343,d+.012,stone);
    b(x,y-.014,m,w+.012,.038,d+.029,0xf8edcc);
    b(x,y-.018,m+.5*d+.023,w,.018,.012,slate);
    for(let k of rail)b(x+(w/2-.067)*k,(y-.094)*.5,m,.135,y+.418,d+.012,white)
   }
   for(let k of rail){
    let pos=(q,o=0)=>[x+(w/2-.074)*k,lerp(hi,lo,q)+o+.072,z+len*q];
    for(let [a,r]of [[.211,.063],[.742,.024],[.948,.059]])brace(t,pos(0,a),pos(1,a),r,red,8);
    let m=Math.ceil(n/4);
    for(let j=0;j<=m;j++){
     let [x,y,v]=pos(j/m);
     b(x,y+.511,v,.123,1.111,.12,red);
     b(x,y+1.042,v,.135,.082,.136,wine);
     if(j<m)for(let delta of [.433,.549]){
      let [u,h,z]=pos((j+delta)/m);b(u,h+.471,z,.04,.566,.047,red)
     }
    }
   }
  };
  flight(h,0,back,wide,mid,first+.02,7,2.323,[-1,1]);
  for(let k of [-1,1]){
   let a=setAxis(h,k*(betw+long),landing,k*PI/2);a.base=h.base;
   flight(a,0,0,3.752,upper,mid,25,long,[-k]);
   const x=1.644*k;
   B(x,1.62,-4.916,.157,1.515,.159,red);
   B(x,2.307,-4.916,.199,.111,.195,brown)
  }
  // A bronze commemorative bust, abstracted from the lobby photographs.
  B(0,mid+.471,-7.949,.566,.922,.594,slate);
  B(0,mid+.462,-7.624,.395,.227,.04,brass);
  B(0,mid+.943,-7.951,.733,.068,.72,0x4e493f);
  let ell=(x,z,y,r,d)=>h.ring(x,z,r,17,d/r);
  const stack=[[.984,.277,.189,0],[1.121,.375,.227,0],[1.341,.391,.204,0],[1.452,.183,.177,.034],[1.587,.121,.141,.079],[1.693,.138,.159,.091],[1.815,.151,.162,.069],[1.941,.119,.121,.062],[1.986,.026,.04,.051]];
  for(let i=0;i<stack.length-1;i++){
   let [a,r,d,z]=stack[i],[e,g,l,w]=stack[i+1];
   h.belt(ell(0,-7.946+z,a,r,d),ell(0,-7.946+w,e,g,l),mid+a,mid+e,i<3?0x372e28:0x493d31)
  }
  recordPrism(h,h.ring(0,-7.935,.414,10),mid,mid+2.067)
 }
 function ceiling(h){
  const b=Nantah.facade(h),low=upper-.433;
  // Triple-scroll ornaments, traced on the four corners of the soffit.
  const cloud=(x,z,k,q)=>{
   let turn=Math.atan2(-q,-k)-PI*.5;
   for(let j=0;j<3;j++){
    let last;
    for(let i=0;i<=28;i++){
     let d=i/28,w=turn+j*tau/3,a=.615*PI-1.523*PI*d;
     let u=.226*Math.sin(a),v=.269-.328*Math.cos(a);
     let p=[x+u*Math.cos(w)+v*Math.sin(w),low-.037,z+v*Math.cos(w)-u*Math.sin(w)];
     if(last)brace(h,p,last,.028,red,4);last=p
    }
   }
  };
  for(let k of [-1,1]){
   let x=3.662*k;
   b(x,low-.075,1.294,.334,.22,12.307,ivory);
   for(let q of [-1,1])cloud(3.047*k,1.194+q*3.131,k,q);
   for(let j=-3;j<=3;j++){
    let z=1.113+1.781*j;
    for(let u of [4.245,9.082]){
     h.f.post(...h.v(k*u,low-.032,z),.122,.088,0x77726b);
     h.f.post(...h.v(k*u,low-.094,z),.089,.048,0xfff8c9)
    }
   }
   for(let z of [-3.205,5.556]){
    b(k*7.27,low-.074,z,10.886,.22,.332,white);
    b(k*7.27,low-.192,z,10.873,.071,.219,white)
   }
   for(let dz of [5.185,10.47,14.669]){
    for(let j=-2;j<=2;j++)h.f.post(...h.v(k*(dz<11?4.412:3.514),dz-.361,1.19+j*1.493),.084,.075,0xffffe7)
   }
  }
  // Translucent square modules at the top of the well.
  let roof=new Batch(),y=18.222;
  for(let j=0;j<12;j++)for(let i=0;i<12;i++){
   let x=(i-6)*.612,z=(j-6)*.612+1.19;
   roof.quad(h.v(x,y,z),h.v(x+.596,y,z),h.v(x+.596,y,z+.596),h.v(x,y,z+.596),i===0||j===0||i===11||j===11?0xdae3ec:0xc3d2e2)
  }
  roof.build(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false,false)
 }
 function plaster(h,floorTiles){
  const b=Nantah.facade(h);
  // A second return hides the portico hip where it enters the front wall.
  h.box(0,7.188,7.586,13.53,3.594,1.308,white);
  for(let k of [-1,1]){
   b(k*12.737,5.278,0,.038,10.633,17.054,ivory);
   b(k*7.411,1.548,8.514,10.514,3.063,.044,ivory);
   b(0,k<0?5.266:6.714,k<0?-8.507:8.514,25.515,k<0?10.611:7.196,.044,ivory);
   // Wall beneath each return stair. The plaster follows the underside
   // of the handrail, independent of the tread nosings on the flight.
   let side=(x,y)=>h.v(k*x,y,-4.772);
   h.tops.quad(side(1.725,.046),side(9.672,.046),side(9.672,upper+.207),side(1.725,mid+.193),white);
   brace(h,[k*1.736,mid+.14,-4.709],[k*9.631,upper+.159,-4.709],.078,white,5);
   b(k*10.012,5.526,-1.312,.191,.25,.51,shadow);
   {let u=k*3.657;
    b(u,10.207,1.154,.354,.551,12.054,ivory);
    b(u,10.067,1.154,.438,.148,12.053,white)
   }
   for(let z of [-2.851,5.192]){
    h.band(k*3.657,z,.312,.327,9.742,9.902,white,24);
    h.band(k*3.657,z,.307,.312,5.368,5.541,soot,24)
   }
   // Dark timber and varnished stone skirtings.
   b(12.669*k,5.533,1.835,.157,.286,13.362,0x573e38);
   b(9.637*k,5.497,8.396,6.308,.232,.146,0x59453a);
   b(11.07*k,5.503,-8.384,3.207,.254,.153,0x493634);
   {let x=k*5.49;
    b(x,12.538,5.177,.326,4.159,.269,0xf9eee0);
    b(x,14.318,-1.205,.283,.47,13.466,white)
   }
  }
  for(let [y,w,z,d,hgt]of [[12.561,11.43,-1.259,12.85,3.941],[16.734,9.85,-.51,13.346,3.437]]){
   for(let k of [-1,1]){
    b(k*w,y,z,.086,hgt,d+.1,ivory);
    b(0,y,z+k*d/2,w*2,hgt,.104,white);
    for(let x of [-4.161,4.161])h.f.post(...h.v(x,y+.132,k*3.31),.193,hgt+.022,terra)
   }
  }
  // Inlaid squares continue around the upper balcony and onto the stair landings.
  const m=new Batch();
  const pave=(x,z,u,v)=>{
   let p=(a,b)=>h.v(a,upper+.032,b);
   m.quad(p(x,z),p(x,v),p(u,v),p(u,z),0xe5d6c7,(v-z)/3.77,(u-x)/3.77)
  };
  for(let k of [-1,1]){
   pave(k*3.721,-4.802,k*12.724,8.49);
   pave(k*9.641,-8.491,k*12.72,-4.799)
  }
  pave(-3.723,4.916,3.723,8.41);
  pave(-3.723,-4.798,3.723,-2.541);
  m.build(light(new T.MeshLambertMaterial({vertexColors:true,map:floorTiles,side:T.DoubleSide})),false,false)
 }
 function details(h){
  const b=Nantah.facade(h),c=courtNursery(h);
  const panels=(t,k)=>{
   let a=Nantah.facade(t);
   for(let u of [-7.192,.718,7.259]){
    a(u,1.314,0,1.791,2.662,.119,soot);
    for(let d of [-1,1]){
     let x=u+d*.399;
     a(x,1.253,.054,.755,2.331,.087,k>0?0x907966:0xc4bfb4);
     a(x,1.764,.102,.571,.907,.038,k>0?0x8a7664:0x8b9698);
     a(u+d*.092,1.173,.14,.037,.401,.054,brass)
    }
    a(u,2.751,0,.774,.21,.104,0x793735)
   }
  };
  for(let k of [-1,1]){
   const t=setAxis(h,k*12.705,0,k*PI/2);t.base=h.base;panels(t,k);
   const a=Nantah.facade(t);
   a(.749,6.692,-.019,1.826,2.711,.108,0x454040);
   for(let u of [.327,1.181])a(u,6.629,.051,.812,2.462,.104,0xaa9788);
   b(k*9.316,.518,7.691,4.302,.842,.831,wine);
   b(k*9.316,.949,7.691,4.417,.082,.931,soot);
   recordPrism(h,[[7.146*k,7.215],[11.657*k,7.215],[11.657*k,8.128],[7.146*k,8.128]],.05,.98);
   for(let i=0;i<5;i++){
    let x=(7.411+i*.927)*k;
    b(x,1.061,7.659,.419,.19,.548,i%2?0xa67835:0xe2caa3)
   }
   for(let u of [2.297,5.387,8.285,10.097]){
    let x=k*u,z=-4.199+(u>9?.469:0);
    h.band(x,z,.184,.261,.026,.391,0x827c68,12);
    h.band(x,z,.271,.278,.35,.424,slate,12);
    h.cap(h.ring(x,z,.276,12),.411,soot);
    for(let j=0;j<4;j++){
     let a=2.4*j,d=.133*Math.sin(a),v=.131*Math.cos(a),height=.94+j*.246;
     brace(h,[x,.39,z],[x+d,height,z+v],.017,0x464434,4);
     c.shrub(x+d,height-.23,z+v,.304,.349,.288,[0x2d5a2b,0x6b8939,0x506d34,0x4f702d][j],a)
    }
   }
  }
  c.bind(83);
  // Red directory and the two exhibition labels. These are legible in
  // the walking view and independent of the language of the controls.
  b(4.086,1.147,-1.75,1.265,2.223,.187,0xac3528);
  b(4.086,.085,-1.75,1.274,.167,.611,soot);
  recordPrism(h,[[3.36,-1.944],[4.803,-1.944],[4.803,-1.489],[3.36,-1.489]],0,2.414);
  for(let [v,t,w,dy]of [[1.973,'↖   Level 2   二楼',1.046,.146],[1.452,'华裔馆',.718,.162],[1.212,'Chinese Heritage Centre',1.031,.113],[.77,'南洋大学图片展',.978,.125],[.576,'Nantah Pictorial Exhibition',1.026,.094]]){
   h.sign(t,4.086,v,-1.633,w,dy,'#fff1cd')
  }
  for(let y of [1.765,.973])b(4.086,y,-1.643,1.074,.011,.029,0xf8dfa7)
 }
 function doors(s){
  let b=Nantah.facade(s);
  for(let k of [-1,1]){
   b(k*2.106,1.85,9.112,.154,3.678,.947,0x8c191b);
   b(k*2.096,1.563,9.562,.153,3.108,.106,red);
   for(let j=0;j<2;j++){
    let t=setAxis(s,k*(2.029-.099*j),9.515,PI/2+k*.186);t.base=s.base;
    const p=Nantah.facade(t);
    t.box(.557,1.564,0,1.111,3.064,.087,red);
    for(let m of [-1,1])for(let [y,H]of [[.507,.656],[1.58,1.198],[2.646,.584]]){
     p(.555,y,m*.052,.869,H,.049,brown);
     p(.555,y,m*.086,.811,H-.076,.036,0xaf2226)
    }
    p(.919,1.127,k*.144,.064,.214,.105,brass);
    p(.969,1.135,k*.198,.214,.056,.063,0xe6dfcc)
   }
   for(let y of [.476,1.768,2.896])s.post(k*2.007,y,9.674,.045,.244,0x8a8277)
  }
  b(0,3.103,9.127,4.266,.181,.943,brown);
  b(0,3.551,9.163,4.195,.772,.28,0x3d2520);
  for(let k of [-1,1]){
   for(let j=0;j<7;j++)b(k*(1.232+j*.124),3.472,9.335,.027,.675,.056,red);
   for(let j=0;j<4;j++)b(k*1.65,3.245+j*.127,9.353,.885,.028,.082,red)
  }
 }
 // Drawings for the in-game exhibition use the shapes of the three
 // monuments and the university's chronology. No archival images are bundled.
 function exhibitions(h){
  const w=1536,H=448;let c=canvas(w,H);
  const line=(a,z,u,v,r=2,col='#554a40')=>{
   c.strokeStyle=col;c.lineWidth=r;c.beginPath();c.moveTo(a,z);c.lineTo(u,v);c.stroke()
  };
  const rect=(x,y,w,d,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,d)};
  function elevation(type,x,y,k){
   c.save();c.translate(x,y);c.scale(k,k);
   let ink='#544b40',buff='#d6c7b0',off='#fff9e9';
   function roof(w,y){
    c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(-w+20,y+14,-w+51,y-28);
    c.lineTo(w-51,y-28);c.quadraticCurveTo(w-20,y+14,w,y);
    c.lineTo(w-7,y+7);c.lineTo(-w+7,y+7);c.fillStyle=ink;c.fill();
    for(let i=-w+12;i<=w-12;i+=6)line(i,y+2,i*.82,y-25,.81,'#aca38e');
    line(-w+43,y-31,w-43,y-31,3);
    for(let i=-w+10;i<=w-8;i+=11)rect(i,y+7,4,5,ink)
   }
   if(type===0){
    for(let s of [-1,1]){
     rect(s*47-52,-124,104,23,buff);
     for(let x of [s*54,s*94]){
      rect(x-6,-104,12,104,buff);line(x-4,-98,x-4,0,2);rect(x-9,-6,18,6,ink)
     }
    }
    rect(-52,-158,104,68,off);roof(109,-139);roof(75,-178);
    c.fillStyle=ink;c.textAlign='center';c.font='bold 19px serif';c.fillText('1 9 5 5',0,-121);
    for(let [j,g] of [...'學大洋南'].entries())StoneNames.letter(c,g,(j-1.5)*20,-103,16,17,ink)
   }else if(type===1){
    rect(-66,-21,132,21,ink);rect(-52,-34,104,14,buff);
    for(let x of [-19,0,19])rect(x-4,-132,8,97,ink);
    rect(-24,-146,48,113,buff);rect(-13,-113,26,57,off);
    for(let i=0;i<6;i++)line(-9+i*3.6,-108,-9+i*3.6,-68,.85);
    rect(-19,-174,38,25,ink);roof(48,-183);roof(44,-144);
    for(let j=-3;j<=3;j++)line(j*21,-41,j*21,-21,3)
   }else{
    rect(-171,-99,342,94,buff);
    for(let j=-11;j<=11;j++)for(let y of [-86,-54,-28])rect(j*14-4,y,8,17,ink);
    rect(-97,-159,194,156,off);rect(-71,-197,142,38,off);
    for(let j=-10;j<=10;j++)rect(j*6-1.9,-181,4,15,ink);
    for(let j=-2;j<=2;j++)rect(j*34-15,-143,30,24,j===0?ink:buff);
    for(let j=-1;j<=1;j++)rect(j*31-11,-54,22,48,ink);
    for(let k of [-1,1])for(let y of [-92,-33])for(let j=0;j<3;j++)rect((61+j*11)*k-3,y,7,19,ink);
    roof(111,-159);roof(85,-204);roof(63,-62)
   }
   for(let i=0;i<6;i++)line(-162+i*7,i*2,158-i*7,i*2,.875);
   c.restore()
  }
  const labels=[['1955','南洋大学创办','Nanyang University is founded'],['1956','首批学生入学','The first 584 students arrive'],['1958','云南园开幕典礼','Opening ceremony in Yunnan Garden']];
  rect(0,0,w,H,'#5e4c45');rect(0,0,w,92,'#b6301e');
  c.fillStyle='#fff7ec';c.font='600 42px serif';c.fillText('南洋大学图片展',34,59);
  c.font='25px Arial';c.fillText('NANTAH PICTORIAL EXHIBITION',418,53);
  c.font='21px Georgia';c.fillText('1955    —    1958',1293,54);
  for(let j=0;j<3;j++){
   let x=j*509+20;
   rect(x,112,477,219,'#e6d9c6');elevation(j,x+237,308,j===2?.752:.881);
   c.fillStyle='#fff4d9';c.font='54px Georgia';c.fillText(labels[j][0],x+4,398);
   c.font='24px serif';c.fillText(labels[j][1],x+153,379);
   c.font='17px Arial';c.fillText(labels[j][2],x+152,413,317)
  }
  let ink=new Batch();
  function display(t,x,y,z,w){
   const b=Nantah.facade(t),d=w*H/1536;
   b(x,y,z,w+.127,d+.129,.139,inkBrown);
   let p=(i,j)=>t.v(x+i*w*.5,y+j*d*.5,z+.084);
   ink.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),0xffffff);
   b(x,y+.19+d*.5,z+.886,w-.273,.036,.047,0x51483c);
   for(let j=-2;j<=2;j++){
    let X=x+w*.188*j;
    brace(t,[X,y+.21+d*.5,z+.895],[X,y+.014+d*.5,z+.825],.078,inkBrown,9);
    brace(t,[X,y+.035+d*.5,z+.829],[X,y-.027+d*.5,z+.796],.063,0xffefc6,8)
   }
  }
  const inkBrown=0x413d37,indices=[new Batch(),new Batch(),new Batch()];
  let t=setAxis(h,0,6.964,PI);t.base=h.base;
  display(t,0,7.743,.138,8.761);
  for(let k of [-1,1]){
   // Window reveals in the upper gallery, including paired half-height lights.
   let b=Nantah.facade(h);
   for(let i=0;i<3;i++){
    let x=k*(8.76+i*1.446);
    b(x,7.758,8.366,1.302,2.107,.147,shadow);
    b(x,7.758,8.244,1.149,2.016,.131,0xbad0d3);
    b(x,8.078,8.156,1.155,.065,.11,ivory);
    b(x,6.674,8.221,1.443,.094,.344,white)
   }
   const f=setAxis(h,k*12.587,0,k*PI/2);f.base=h.base;
   display(f,-3.962,2.054,.072,4.393);
   for(let j of [-1,1]){
    let x=j*4.884;
    for(let y of [1.806,7.452]){
     const a=Nantah.facade(f);
     if(y<4&&j<0)continue;
     a(x,y,.21,3.665,1.393,.145,inkBrown);
     a(x,y,.293,3.568,1.282,.036,0xe9d6b3);
     const idx=y<4?0:(k*j>0?1:2);
     const v=(u,w)=>f.v(x+u*1.674,y+w*.567,.347);
     const out=indices[idx];
     out.quad(v(-1,-1),v(1,-1),v(1,1),v(-1,1),0xffffff)
    }
   }
  }
  let mat=new T.MeshBasicMaterial({map:texture(c),side:T.FrontSide});
  mat.map.anisotropy=4;
  ink.build(mat,false,false);
  const panels=[
   ['南洋大学牌坊','NANYANG UNIVERSITY ARCH','1955','南洋大学在云南园创办。','Nanyang University was founded here in 1955.','牌坊上方的四个字从右往左读。','Read the four characters above the arch from right to left.'],
   ['建校纪念碑','NANTAH MEMORIAL','1956','南洋大学迎来首批 584 名学生。','584 students arrived on 15 March 1956.','第一届学生分属文、理、商三个学院。','The first three faculties were Arts, Science and Commerce.'],
   ['图书馆暨行政楼','LIBRARY AND ADMINISTRATION BUILDING','1958','南洋大学在云南园举行开幕典礼。','Yunnan Garden hosted the university opening ceremony.','昔日的图书馆暨行政楼，今天是华裔馆。','The former library now houses the Chinese Heritage Centre.']
  ];
  for(let j=0;j<3;j++){
   const canvas2=canvas(1024,352),panel=panels[j];
   let paper=c;c=canvas2;
   rect(0,0,1024,352,'#f5ebd4');rect(0,0,20,352,'#aa2820');rect(20,0,376,352,'#dfd0b4');
   c.fillStyle='#644737';c.font='17px Georgia';c.fillText('N A N T A H     /    0' + (j+1),50,42);
   elevation(j,205,297,j===2?.982:1.075);
   c.fillStyle='#58281f';c.font='bold 38px serif';c.fillText(panel[0],429,69);
   c.font='17px Georgia';c.fillText(panel[1],430,99,551);
   line(429,119,989,119,1,'#936348');
   c.fillStyle='#523e35';c.font='46px Georgia';c.fillText(panel[2],884,67);
   for(let k=0;k<2;k++){
    c.font='23px serif';c.fillText(panel[3+k*2],430,166+k*90,559);
    c.font='17px Arial';c.fillText(panel[4+k*2],430,197+k*90,557)
   }
   const m=new T.MeshBasicMaterial({map:texture(c),side:T.FrontSide});m.map.anisotropy=4;
   indices[j].build(m,false,false);
   c=paper
  }
 }
 function build(s){
  skin(s);
  const [h,finish]=inside(s);
  const floorTiles=texture(floorMap(),true);
  floor(h,floorTiles);columns(h);plaster(h,floorTiles);
  gallery(h,3.718,1.188,-4.817,8.588,-12.791,12.791,upper,0);
  gallery(h,3.243,1.193,-8.612,8.968,-12.965,12.965,10.721,1);
  gallery(h,2.993,1.188,-7.831,5.413,-11.612,11.612,14.967,2);
  stairs(h);ceiling(h);details(h);exhibitions(h);
  finish();doors(s)
 }
 return {build}
})();
