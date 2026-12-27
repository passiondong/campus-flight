'use strict';
// On the Frontier elevation the stair core reads first (left), then
// deep terracotta blades, staggered pale panels and an amber return.
// The solid volume terminates before the screened LT37 plant enclosure.
const TahirSkin=(()=>{
 const {Y,U,top,white,shade,silver,steel,ink,plaster,slate,support,window,red}=Tahir;
 const lo=U+2.372,hi=top,start=25.487,end=-25.031,face=-15.008,back=5.987;
 const cols=31,dx=(start-end)/cols,dy=(hi-lo)/15;
 const x=i=>start-dx*i;
 function curtain(s){
  // One batched strip of dark glazed bays. The reflection and warm
  // room lights line up with the real fins and all three returns.
  const b=new Batch();
  function run(a,q,n,k){
   const P=([u,v],y)=>s.v(u,y,v);
   const A=P(a,lo),B=P(q,lo),C=P(q,hi),D=P(a,hi);
   b.tri(A,B,C,white,[k,0,k+n,0,k+n,15]);b.tri(A,C,D,white,[k,0,k+n,15,k,15])
  }
  run([start,face],[end,face],cols,0);
  run([end,face],[end,face+5.625],3,31);
  run([end,back],[start,back],cols,41);
  install(b,'MD1 · tower glazing')
 }
 // The copper tower and S9 share the sky sampler, but their glazing,
 // gaps, reflectance, and spandrel glass have distinct optical colours.
 function install(b,name,marine=false){
  const m=new T.ShaderMaterial({
   defines:marine==='S16'?{S16_GLASS:1}:marine?{S9_BLUE:1}:{},
   side:T.DoubleSide,
   uniforms:{skyMap:StreetFX.skyView,nite:Venues.night,late:Venues.gold},
   vertexShader:`
    varying vec3 n,d;
    varying vec2 bay;
    void main(){
     vec4 wp=modelMatrix*vec4(position,1.);
     n=normalize(mat3(modelMatrix)*normal);d=wp.xyz-cameraPosition;
     bay=uv;gl_Position=projectionMatrix*viewMatrix*wp;
    }`,
   fragmentShader:`
    varying vec3 n,d;
    varying vec2 bay;
    uniform sampler2D skyMap;
    uniform float nite,late;
    float id(vec2 p){
     vec3 t=fract(p.xyx*vec3(.11369,.13787,.09987));
     t+=dot(t,t.yzx+19.19);return fract((t.x+t.y)*t.z);
    }
    void main(){
     vec3 ray=normalize(d),ref=reflect(ray,normalize(n));
     vec2 cell=floor(bay),uv=fract(bay);
     float t=id(cell+vec2(127.1,2.35));
     float facing=abs(dot(ray,n));
     vec2 gap=abs(uv-.5);
     vec2 aa=min(vec2(.25),fwidth(bay))*.63;
     float shine=1.-smoothstep(.42-aa.y,.462+aa.y,gap.y);
     float side=1.-smoothstep(.438-aa.x,.486+aa.x,gap.x);
     float sill=smoothstep(.18,.34,uv.y);
     vec3 sky=texture2D(skyMap,vec2(.53+atan(ref.z,ref.x)*.159155,clamp(ref.y*.683,.0,1.))).rgb;
     vec3 silver=mix(vec3(.054,.077,.083),sky*vec3(.312,.367,.453)+vec3(.061,.094,.126),smoothstep(-.18,.33,ref.y));
     silver*=.767+.211*t+.135*sill;
     vec3 pane=mix(vec3(.017,.034,.046),silver,.44+.213*(1.-facing)+.177*side);
     float band=1.-smoothstep(.17,.291,abs(uv.y-.571));
     float level=id(vec2(floor(bay.x*.18),cell.y));
     float office=step(.585,level)*(.553+.366*t)+step(.953,t)*.58;
     vec3 work=mix(vec3(1.,.66,.287),vec3(1.,.93,.709),level*.845);
     vec3 glow=work*office*band*(.592+.376*sill)*(.047+nite*1.68+.567*late);
     vec3 rail=vec3(.021,.024,.027);
     vec3 col=mix(rail,pane+glow,shine*side);
     #ifdef S16_GLASS
       vec3 slate=sky*vec3(.039,.056,.091)+vec3(.011,.014,.022);
       float warm=step(.94,t);
       float strip=1.-smoothstep(.372,.463,gap.y);
       vec3 dark=slate*(.367+.27*t+.283*(1.-facing)+.16*strip);
       col=mix(vec3(.018,.027,.041),dark+glow*.506+warm*band*vec3(.066,.052,.03),side);
     #endif
     #ifdef S9_BLUE
       vec3 cool=mix(vec3(.004,.022,.056),sky*vec3(.118,.264,.332)+vec3(.003,.019,.048),smoothstep(-.28,.26,ref.y));
       float border=smoothstep(.463-aa.x,.492+aa.x,gap.x);
       float blue=1.-smoothstep(.407-aa.y,.461+aa.y,gap.y);
       float back=.24+.29*smoothstep(.19,.29,uv.y)+.15*band;
       float floorband=1.-smoothstep(.088,.115,abs(uv.y-.147));
       vec3 color=cool*(back+.141*t+.142*(1.-facing))+vec3(.007,.026,.031);
       color=mix(color,color*vec3(.53,.64,.688),floorband*.837);
       color+=glow*vec3(.741,.886,.958)*.679;
       float div=1.-smoothstep(.004,.013+aa.y,abs(uv.y-.654));
       color=mix(color,vec3(.138,.204,.229),div*.516);
       col=mix(vec3(.024,.059,.077),color,blue);
       col=mix(col,vec3(.18,.226,.261),border*.89);
     #endif
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const o=b.build(m,false,false);o.name=name;return o
 }
 // Three distinct full-height blade families. The pale cassettes
 // are deliberately stepped in groups instead of randomly scattered.
 function cladding(s){
  const span=(start+end)/2;
  for(let d of [-1,1]){
   const z=d<0?face:back;
   const box=(u,y,v,w,h,l,col)=>support(s,u,y,z+d*v,w,h,l,col);
   for(let i=0;i<=cols;i++){
    const u=x(i);
    box(u,(lo+hi)/2,.086,.108,hi-lo,.186,ink);
    if(i===cols||i===0)continue;
    box(u-.014,(lo+hi)/2,.534,.095,hi-lo+1.028,1.034,silver);
    box(u-.018,(lo+hi)/2,1.021,.195,hi-lo+.99,.102,i<12?0xd0ccbd:white);
    for(let block=0;block<5;block++){
     const high=(3*block+1.5)*dy+lo;
     const amber=i>23||(block===3&&i>6)||(block===2&&i>16);
     const c=amber?(i%3===1?0xd08944:0xcd7638):(i%2?0xb44d2d:0x9b4129);
     box(u-.224,high,.492,.332,3*dy-.119,.928,c);
     box(u-.229,high,.937,.317,3*dy-.164,.088,amber?0xf0a148:0xd4562e);
     box(u-.083,high,.836,.043,3*dy-.137,.373,0x373839)
    }
   }
   for(let j=0;j<=15;j++){
    box(span,lo+dy*j,.035,start-end+.08,.117,.158,steel);
    if(j===15)continue;
    box(span,lo+dy*(j+.243),.031,start-end,.031,.126,ink)
   }
   const patches=[
    [0,1,0,3],[2,2,0,3],[10,1,0,3],[21,1,0,3],[25,2,0,3],
    [2,3,3,3],[12,1,3,3],[14,1,3,3],[16,1,3,3],[26,1,3,3],[29,1,3,3],
    [0,2,6,3],[8,1,6,3],[12,1,6,3],[18,1,6,3],[21,1,6,3],[23,1,6,3],
    [1,2,9,3],[8,1,9,3],[17,1,9,3],[24,1,9,3],[27,1,9,3],
    [0,1,12,3],[19,1,12,3],[21,1,12,3],[26,1,12,3],[29,1,12,3]
   ];
   for(let [i,n,j,h] of patches){
    const u=x(i+n*.5),v=lo+(j+h*.5)*dy;
    box(u,v,.938,dx*n-.043,h*dy-.027,.362,0xe1e4e3);
    box(u,v,1.125,dx*n-.079,h*dy-.082,.068,d>0?0xcececa:white);
    for(let k=1;k<2*h;k++)box(u,lo+(j+.5*k)*dy,1.165,dx*n-.073,.021,.029,0x999e9e);
    if(n>1)for(let k=1;k<n;k++)box(x(i+k),v,1.175,.024,dy*h-.101,.023,0xb0b1ad)
   }
  }
 }
 function ends(s,r){
  const cap=hi-lo;
  // The roof and the opaque core supply one contact envelope. Keep
  // window colour in the skin so that the glass never z-fights the wall.
  s.block(.149,(face+back)*.5,49.817,back-face-.437,lo+2.143,cap-2.177,0,0x405568,0x9a9d9e);
  s.block(29.28,-4.785,7.965,22.926,lo+2.094,cap-1.825,0,0x2d3b4a,0x868e96);
  for(let i=0;i<15;i++){
   const y=lo+dy*(i+.5);
   support(s,32.29,y,-4.233,1.813,dy-.054,22.35,0x293646);
   for(let k=0;k<9;k++){
    const z=-10.938+2.024*k;
    support(s,end-.097,y,z,.453,dy-.027,1.997,k===0?0xdbdbd4:0xe4e5e3)
   }
   support(s,25.714,y,-16.314,1.013,dy-.051,.27,white);
   if(i>=3&&i<=5||i>=9&&i<=11)continue;
   support(s,end-.096,y,-12.315,.527,dy-.037,2.175,white)
  }
  for(let j=0;j<=3;j++){
   const z=face+1.872*j;
   support(s,end-.329,(hi+lo)*.5,z,.734,cap+.512,.142,0xb8b9ba);
   for(let i of (j===0?[0,3,6,9,12]:[3,9]))support(s,end-.525,lo+(i+1.5)*dy,z+.193,.293,dy*3-.131,.278,0xca7433)
  }
  support(s,start+1.018,(hi+lo)*.5,-4.036,1.399,cap,20.271,ink);
  for(let i=0;i<8;i++)support(s,28.91,lo+.193*cap+3.821*i,-16.252,5.329,.064,.132,0x242931);
  s.block(3.468,-4.309,59.097,23.492,hi-.108,.252,0,shade,0xaaaba4);
  for(let k of [-1,1])support(s,3.4,hi+.352,-4.26+11.59*k,58.917,.625,.178,white);
  support(s,2.953,hi+.657,-4.325,43.51,1.287,13.172,shade);
  for(let i=0;i<8;i++){
   let x=19.119-i*4.713;
   s.post(x,hi+1.751,-6.663,1.844,.89,0xbabbba);
   s.post(x,hi+2.206,-6.663,1.637,.117,steel);
   for(let k=0;k<6;k++)support(s,x,hi+2.313,-6.663+.467*(k-2.5),3.237,.021,.091,silver);
   support(s,x,hi+1.663,-.291,4.024,.833,3.094,0x798086);
   for(let j=0;j<4;j++)support(s,x,hi+2.087,-.287+.669*(j-1.5),3.754,.072,.387,0x484e52)
  }
 }
 function build(s,r){curtain(s);cladding(s);ends(s,r)}
 return {build,install}
})();
