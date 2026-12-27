'use strict';
// The Medical Drive entrance sits behind the leading edge of the curved
// floors. Keep a real air gap between the reflective glazing and the fins.
const MedEnvelope=(()=>{
 const {arc,nose,fan,hull,L,front,back,left,roof,white,steel,grey,silver,linen,coal,glazing,slat,edges,support}=MedLibrary;
 const pewter=0x939ca4,fog=0xc2c8ca,iron=0x45515c,graphite=0x252e38;
 function panes(s,r){
  const g=new Batch();
  function pane(p,q,y,h,n=1,tone=0x8eabae,framed=true,hit=true){
   const [x,z]=p,[u,v]=q,w=Math.hypot(x-u,z-v),t=Math.atan2(v-z,u-x),x0=(x+u)*.5,z0=(z+v)*.5;
   const a=s.v(x,y,z),b=s.v(u,y,v),c=s.v(u,y+h,v),d=s.v(x,y+h,z);
   g.tri(a,b,c,tone,[0,0,n,0,n,1]);g.tri(a,c,d,tone,[0,0,n,1,0,1]);
   if(hit)r.hit(x0,y,z0,w+.023,h,.137,false,t);
   if(framed){
    for(let i=0;i<=n;i++)support(s,lerp(x,u,i/n),y+h/2,lerp(z,v,i/n),i===0||i===n?.063:.041,h,.138,graphite,t);
    for(let k of [y+.041,y+h-.053])support(s,x0,k,z0,w+.042,.082,.164,graphite,t)
   }
  }
  function finish(){
   const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:true,
    uniforms:{skyMap:StreetFX.skyView,nite:Venues.night,late:Venues.gold},
    vertexShader:`
     varying vec3 ro,rd,tint;
     varying vec2 v;
     void main(){
      vec4 wp=modelMatrix*vec4(position,1.);
      ro=normalize(mat3(modelMatrix)*normal);rd=wp.xyz-cameraPosition;
      v=uv;tint=color;
      gl_Position=projectionMatrix*viewMatrix*wp;
     }`,
    fragmentShader:`
     varying vec3 ro,rd,tint;
     varying vec2 v;
     uniform float nite,late;
     uniform sampler2D skyMap;
     void main(){
      vec3 ray=normalize(rd);
      vec3 r=reflect(ray,normalize(ro));
      float f=abs(dot(normalize(ro),ray));
      float distFog=smoothstep(52.,85.,length(rd));
      vec3 horizon=texture2D(skyMap,vec2(.53+atan(r.z,r.x)*.159155,clamp(r.y*.621,0.,1.))).rgb;
      vec3 sky=mix(vec3(.076,.104,.108),.48*horizon+.5*vec3(.327,.502,.61),smoothstep(-.21,.161,r.y));
      float grate=fract(v.x);
      float refl=.083+.121*(1.-smoothstep(.13,.77,abs(.5-grate)));
      float fade=.61+.394*sin(3.14159*v.y);
      vec3 day=(.26*sky+.36*tint+vec3(.004,.009,.019))*fade+vec3(.028,.071,.094)*refl;
      vec3 eve=vec3(.164,.289,.459)*(.648+.579*(1.-f));
      float drop=smoothstep(.4,.9,v.y);
      vec3 glass=mix(day,eve,clamp(.22*late+.839*nite,0.,1.));
      glass+=vec3(1.,.754,.341)*((.052+.164*nite+.096*late)*(1.-drop)+.46*distFog*nite);
      float shade=smoothstep(7.,25.,length(rd))*(1.-.53*nite-.23*late);
      float alpha=clamp(.237+.38*(1.-f)+.065*drop+.435*distFog+.346*shade,.18,.98);
      gl_FragColor=vec4(glass,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }`});
   const o=g.build(mat,false,false);
   o.name='MSL · curved curtain wall';o.receiveShadow=false;
   o.renderOrder=1
  }
  return {pane,finish}
 }
 function curved(s,r,g){
  const inside=arc(-1.514),rim=arc();
  const post=(a,b,y,h,d,col)=>{
   const [x,z]=a,[u,v]=b,t=Math.atan2(v-z,u-x);
   support(s,(x+u)/2,y+h/2,(z+v)/2,Math.hypot(u-x,v-z)+.028,h,d,col,t)
  };
  for(let i=0;i<24;i++){
   const a=inside[i],b=inside[i+1],p=rim[i],q=rim[i+1];
   for(let k=0;k<4;k++){
    const y=L[k],high=L[k+1]||roof;
    if(k===0&&i>=6&&i<18)continue;
    if(k===3){
     post(a,b,y,high-y,.219,i%4===1?0x2a4c69:0x22415a);
     post(a,b,high-1.066,1.063,.284,0x1c2731)
    }
    g.pane(a,b,y+.063,high-y-.517,2,k===3?0x223d5c:k?0x537a86:0x6c8883,true,k!==3);
    post(a,b,high-.633,.076,.252,steel);
    post(p,q,high-.191,.229,.156,pewter);
    post(p,q,high-.249,.071,.113,iron);
    if(k>0)post(a,b,y,.17,.266,graphite);
    // A narrow cream light trough and an offset dark HVAC channel
    // remain visible through the curtain wall from across the road.
    if(k===1||k===2){
     const origin=nose(((i+.5)/12-1)*fan,-3.07);
     const t=Math.atan2(b[1]-a[1],b[0]-a[0]);
     r.part('lamp',origin[0],high-.482,origin[1],.541,.048,.103,0xfff4d8,-t);
     r.box(origin[0],high-.421,origin[1],1.725,.052,.134,steel,-t)
    }
   }
  }
  for(let i=0;i<=24;i++){
   const a=(i/12-1)*fan,ang=a+.048,tip=nose(a,.115),root=nose(a,-1.431);
   const base=i<6||i>18?-.452:L[1]-.205;
   const k=(i+1)%2;
   post(root,tip,base,roof-base,.214,k?pewter:0x939ca6);
   const [x,z]=tip;
   support(s,x,(base+roof)/2,z,.266,roof-base,.096,0xbac1c8,ang);
   if(k){
    const [u,v]=nose(a,.174);
    r.part('lamp',u,(base+roof)/2,v,.106,roof-base-.269,.053,0xffe3b0,-ang);
    support(s,u-.082*Math.cos(a),(base+roof)/2,v-.082*Math.sin(a),.035,roof-base,.073,iron,ang)
   }
   if(base<0){
    r.hit(x,0,z,.314,L[1],1.582,false,ang);
    support(s,x,1.937,z,.492,4.146,.457,fog,ang)
   }
  }
  for(let side of [-1,1]){
   const dir=side===1?18:6,x=1.831+side*11.594;
   const out=inside[dir];
   post([x,front],out,-.22,L[1]-.011,.317,silver);
   slat(r,[x,front],out,0,3.976,.325,grey,'stone',true)
  }
 }
 function doors(s,r,g){
  const x=1.834;
  for(const d of [-1,1]){
   const inner=x+d*1.926,outer=x+d*11.649;
   g.pane([inner,front],[outer,front],0,3.921,6,0x82918d);
   support(s,x+d*6.795,4.035,front,9.762,.435,.494,iron);
   for(let w of [4.814,9.328]){
    const p=x+d*w;
    support(s,p,2.053,front-.392,.523,4.33,.611,0xb5bbbd);
    r.hit(p,0,front-.392,.528,4.33,.611);
    r.lamp(p,3.273,front-.715,.106,.28,.047);
    r.box(p,1.457,front-.715,.152,.325,.077,coal)
   }
  }
  r.slider(x,front,3.86,3.012);
  r.part('glass',x,3.48,front,3.874,.856,.032,0x9fc0c1);
  support(s,x,3.983,-38.079,15.317,.682,2.632,0x34414a);
  for(let z of [-38.455,-37.465])r.lamp(x,3.623,z,14.62,.024,.068,0xffebd1);
  support(s,x,3.966,-39.53,15.12,1.021,.221,graphite);
  r.print.sign('MEDICINE+SCIENCE LIBRARY',x,3.972,-39.657,15.02,1.018,PI,'#223039','#fff8ea','',1.054);
  support(s,x,3.413,-39.211,15.393,.077,.918,pewter);
  support(s,x,3.468,-39.672,15.393,.052,.079,fog);
  for(let n of [-1,1]){
   r.print.sign(n<0?'OPEN   /   24h':'NUS  LIBRARIES',x+n*4.814,1.803,front-.718,.513,.271,PI,'#19385b','#fffdf5');
   for(let j=0;j<8;j++)r.box(x+n*(2.439+j*1.129),1.178,front-.056,1.07,.036,.026,white)
  }
  // Recessed LT29 entrance below the circulation/consultation desk.
  const rearX=-1.964;
  r.slider(rearX,back,3.542,3.008);
  for(let d of [-1,1]){
   g.pane([rearX+1.774*d,back],[rearX+7.556*d,back],0,3.918,4);
   support(s,rearX+d*5.571,2.207,back+.223,.524,L[1],.617,white);
   r.hit(rearX+d*5.571,0,back+.223,.534,L[1],.617)
  }
  support(s,rearX,3.652,back,3.592,1.268,.221,silver);
  support(s,rearX,4.264,back+.383,15.664,.53,1.172,linen);
  for(let k=0;k<5;k++)r.lamp(rearX+(k-2)*2.716,3.972,back+.758,.18,.034,.18);
  r.print.sign('N U S    L I B R A R I E S',rearX,3.645,back+.124,3.434,.476,0,'#97a7a7','#19262f')
 }
 function perimeter(s,r,g){
  const a=arc(-1.514),side=[a[24],[20.32,35.671],[17.005,39.044],[5.798,39.044],[-18.324,36.26],[-25.233,36.192],[-29.273,33.666],a[0]];
  edges(side,(x,z,w,t,X,Z,U,V,i)=>{
   const n=Math.max(1,Math.round(w/1.429)),span=Math.max(1,Math.round(w/4.39));
   const q=(k,d=0)=>[lerp(X,U,k)+Math.sin(t)*d,lerp(Z,V,k)-Math.cos(t)*d];
   for(let j=0;j<4;j++){
    const lo=L[j],hi=L[j+1]||roof;
    if(i===3&&j<2)continue;
    const dark=j===3&&(i===0||i===6),plain=i===1||i===5;
    const sill=j===0?.412:.747;
    const bar=(y,h,d,off,tint)=>support(s,...[q(.5,off)[0],y+h/2,q(.5,off)[1]],w+.061,h,d,tint,t);
    if(plain||dark){
     bar(lo,hi-lo,.274,0,dark?0x435365:pewter);
     r.hit(x,lo,z,w+.035,hi-lo,.288,false,t)
    }else{
     bar(lo,sill,.272,0,fog);
     bar(hi-.852,.777,.271,0,steel);
     g.pane([X,Z],[U,V],lo+sill,hi-lo-sill-.762,n,0x749aa2,true,false);
     r.hit(x,lo,z,w+.034,hi-lo,.181,false,t)
    }
    bar(hi-.266,.296,.36,1.327,0xb4bac1);
    bar(hi-.33,.091,.274,1.281,0x46525d);
    if(!plain)bar(hi-1.075,.095,.625,.455,pewter)
   }
   for(let j=0;j<=span;j++){
    const [u,v]=q(j/span,.76),bottom=i===3?L[2]-.362:0;
    support(s,u,(bottom+roof)/2,v,.197,roof-bottom,1.312,pewter,t);
    if(bottom===0)r.hit(u,0,v,.199,L[1],1.331,false,t)
   }
  },false);
  for(let j=0;j<2;j++){
   const lo=L[j],hi=L[j+1]-.347;
   for(let [p,q]of [[[5.61,10.107],[5.635,39.132]],[[-9.31,10.211],[-18.331,36.317]]]){
    g.pane(p,q,lo,hi-lo,18);
    slat(r,p,q,hi-.533,.569,.226,fog)
   }
  }
  g.pane([-5.96,17.796],[2.069,17.796],L[1]+.876,3.136,6,0x698e84);
  support(s,-1.943,4.707,17.862,8.247,1.795,.316,0xe8e8df);
  r.hit(-1.943,L[1],17.83,8.231,.933,.201);
  for(let x of [-5.95,2.071])r.wall(x,14.01,.198,7.651,L[1],4.174,linen);
  r.print.sign('MEDICINE+SCIENCE LIBRARY',-1.944,4.697,18.026,8.155,1.709,0,'#eeece5','#504e4b','',.418);
  for(let i=-2;i<3;i++)for(let j=0;j<3;j++)r.lamp(-1.946+i*1.636,3.778,11.611+j*2.611,.135,.055,.135);
  for(let j of [-5.874,2.024])r.wall(j,17.812,.347,.421,-.526,5.369,white)
 }
 function skylight(s,r){
  const x=-3.402,z=20.97;
  for(let i=0;i<=8;i++)support(s,x-6.704+i*1.676,roof+.038,z,.085,.226,15.849,steel);
  for(let j=0;j<=10;j++)support(s,x,roof+.046,13.032+1.578*j,13.562,.233,.079,steel);
  r.part('glass',x,roof+.02,z,13.431,.045,15.753,0x8ab8cf);
  for(let p of [[-16,6,7.87,4.576],[12,-8,6.968,12.48],[12,26,5.41,6.648]]){
   const [u,v,w,d]=p;
   support(s,u,roof+.489,v,w,.963,d,0xa6a8a6);
   for(let j=0;j<4;j++)support(s,u,roof+.974,v-d*.374+.242*d*j,w-.472,.096,d*.151,0x525959)
  }
 }
 function build(s,r){
  const g=panes(s,r);curved(s,r,g);doors(s,r,g);perimeter(s,r,g);g.finish();skylight(s,r)
 }
 return {build,panes}
})();
