'use strict';
// Local height field for sky access and window reflections. Its four channels are
// ground, solid roofs, crowns and sky obstruction. All distances stay in metres.
// Generated from this campus, independent of the hour or screen resolution.
const CampusLight=(()=>{
 const field={value:null},rooms={value:null},illum={value:new T.Vector4()},plaster={value:null};
 const rgb=(a,b,c)=>'rgb('+a+','+b+','+c+')';
 function boxFilter(a,b,n,r){
  // A mirrored pair of transposed passes replaces large fragment loops.
  const w=2*r+1;
  for(let y=0,k=0;y<n;y++,k+=n){
   let sum=a[k]*(r+1);
   for(let x=1;x<=r;x++)sum+=a[k+x];
   for(let x=0;x<n;x++){
    b[x*n+y]=sum/w;
    sum+=a[k+Math.min(n-1,x+r+1)]-a[k+Math.max(0,x-r)]
   }
  }
 }
 function bake(){
  const n=D.valley?1536:1024,S=.5*n/D.r,G=D.g,cell=(G-1)/n,dem=D.ht;
  const roofs=document.createElement('canvas');roofs.width=roofs.height=n;
  const c=roofs.getContext('2d',{willReadFrequently:true});
  c.translate(n/2,n/2);c.scale(S,S);
  const structures=[];
  for(const b of D.b){
   if(b.k==='cover'&&b.a<110)continue;
   if(b.parts){
    for(const a of b.parts)structures.push([b.y-b.h+a.h,a.p])
   }else structures.push([b.y,b.p])
  }
  structures.sort((a,b)=>a[0]-b[0]);
  for(const [y,p] of structures)poly(c,p,rgb(0,clamp(Math.round(y+64),0,255),0));
  const img=c.getImageData(0,0,n,n);
  const v=new Uint8Array(img.data.buffer);
  const mask=new Uint8Array(n*n),tmp=new Uint8Array(n*n);
  for(let z=0,k=0;z<n;z++){
   const hv=(z+.5)*cell,iz=hv|0,dz=hv-iz;
   for(let x=0;x<n;x++,k+=4){
    const u=(x+.5)*cell,ix=u|0,t=u-ix,i=iz*G+ix;
    const y=64+.1*lerp(lerp(dem[i],dem[i+1],t),lerp(dem[i+G],dem[i+1+G],t),dz);
    const h=Math.round(y);
    const b=v[k+3]>96?Math.max(h,v[k+1]):h;
    v[k]=v[k+2]=h;v[k+1]=b;
    mask[k>>2]=Math.min(255,(b-h)*16)
   }
  }
  for(let [x,z,size,deck,pine,w,kind,high] of visibleTrees){
   const cx=x*S+n*.5-.5,cz=z*S+n*.5-.5;
   const r=.48+S*w*(pine?.88:1.08),r2=1/(r*r);
   const h=high??size*(tropic?.122:.102),base=64+(deck??height(x,z));
   const end=Math.min(n-1,Math.ceil(cz+r)),right=Math.min(n-1,Math.ceil(cx+r));
   for(let b=Math.max(0,(cz-r)|0);b<=end;b++)for(let a=Math.max(0,(cx-r)|0);a<=right;a++){
    let d=((a-cx)**2+(b-cz)**2)*r2;
    if(d>1)continue;
    const i=a+b*n,j=i*4+2;
    v[j]=Math.max(v[j],Math.round(base+h*(1-.37*d)));
    mask[i]=Math.max(mask[i],Math.min(130,h*(14-8*d)))
   }
  }
  boxFilter(mask,tmp,n,2);boxFilter(tmp,mask,n,2);
  for(let i=0;i<mask.length;i++)v[i*4+3]=mask[i]*.51;
  boxFilter(mask,tmp,n,5);boxFilter(tmp,mask,n,5);
  for(let i=0;i<mask.length;i++)v[i*4+3]+=mask[i]*.48;
  const m=new T.DataTexture(v,n,n);
  m.name='Campus · skyline';m.magFilter=m.minFilter=T.LinearFilter;m.needsUpdate=true;
  field.value=m
 }
 function dispose(){
  field.value?.dispose();field.value=null
 }
 function refresh(){
  illum.value.set(quality,+(lights==='gold'),+(lights==='night'),+tropic);
  plaster.value=StreetFX.maps.render||null
 }
 function setup(){
  NightStone.setup();bake();rooms.value??=roomAtlas();
  refresh()
 }
 function uniforms(shader){
  NightStone.uniforms(shader.uniforms);
  const u=sky.material.uniforms;
  Object.assign(shader.uniforms,{
   // Warm starts can compile glass before prepareDome has installed u.dome.
   // Use the stable sampler updated in place when that async decode finishes.
   librarySky:StreetFX.skyView,solarAxis:u.lightDir,libraryMist:u.horizon,
   campusGrid:field,chambers:rooms,climateKey:illum,limestone:plaster,streetPlan:{value:groundTex}
  })
 }

 // The ray hits one of the side walls, the ceiling, floor or one of 16
 // back walls. Every bay has a stable seed, including mirrored façades.
 function roomAtlas(){
  const c=canvas(1024);let state=17413;
  const random=()=>((state=(Math.imul(state,22695477)+1)>>>0)>>>8)/16777216;
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const tint=colors=>colors[Math.floor(random()*colors.length)];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   c.save();c.translate(256*i,256*j);
   const grad=c.createLinearGradient(0,3,0,242);
   grad.addColorStop(0,'#4d4e49');grad.addColorStop(.22,'#cdc5ab');grad.addColorStop(.8,'#9b9b8b');grad.addColorStop(1,'#545351');
   rect(0,0,256,256,grad);
   rect(0,230,256,23,'#383b38');rect(0,21,256,5,'#7c7a6e');
   if(!i||i===3){
    const a=4+random()*113;
    rect(a-4,38,138,194,'#35322c');rect(a+1,43,129,184,'#221f1b');
    for(let f=0;f<6;f++){
     let y=71+30*f;
     rect(a,y-5,130,5,'#836247');
     for(let x=3;x<124;){
      const w=2+random()*7,h=7+random()*16;
      if(random()>.29)rect(a+x,y-5-h,w-.5,h,tint(['#695d48','#744435','#576475','#b3a993','#a18857','#91726b']));
      x+=w
     }
    }
   }else if(i===1){
    rect(17,64,154,90,'#565d58');rect(23,68,142,82,j%2?'#344840':'#c4c6b8');
    for(let k=0;k<19;k++)rect(33+random()*62,75+random()*57,9+random()*42,1.5,'#aab6aa');
    rect(190,46,54,192,'#534c42');rect(196,58,42,89,'#2c3836');rect(196,161,7,7,'#c0b49a')
   }else{
    rect(80,28,136,201,'#222d34');rect(82,30,132,198,'#535958');
    for(let k=0;k<4;k++)rect(84+32*k,30,4,198,'#999998');
    rect(81,112,132,2,'#b5b6ac')
   }
   if(j===0||j===2){
    const y=194;rect(6,y,238,11,'#654c38');
    for(const x of [8,126,226])rect(x,y+10,7,45,'#313538');
    for(let x of [14,128]){
     rect(x+31,y-12,8,12,'#292b29');rect(x,y-56,69,46,'#131919');
     rect(x+3,y-53,63,39,random()>.58?'#81a0af':'#222c31');
     rect(x+24,y-18,64,56,'#272929')
    }
   }else if(j===1){
    for(let n=0;n<9;n++)rect(1+n*27,209-random()*16,23,67,'#2a3435')
   }
   if(random()<.6){
    let a=random()*176+32;
    rect(a-14,196,28,42,'#614637');
    c.strokeStyle='#35432a';c.lineWidth=4;
    for(let i=0;i<11;i++){
     c.beginPath();c.moveTo(a,199);c.quadraticCurveTo(a,147,a+(random()-.5)*63,99+random()*88);c.stroke()
    }
   }
   const veil=c.createLinearGradient(0,0,256,0);
   veil.addColorStop(0,'#0d161fb8');veil.addColorStop(.16,'#0b121a1b');veil.addColorStop(.68,'#12263302');veil.addColorStop(1,'#11181d89');
   rect(0,0,256,256,veil);c.restore()
  }
  const t=texture(c);t.anisotropy=2;return t
 }
 const definitions=String.raw`
  uniform sampler2D campusGrid,chambers,librarySky,streetPlan,limestone;
  uniform vec3 libraryMist,solarAxis;
  uniform vec4 climateKey;
  vec4 survey(vec2 p){
   return texture2D(campusGrid,p/(campusRadius*2.)+.5);
  }
  float skyAccess(vec3 worldP,vec4 heightData){
   float dh=max(worldP.y+64.-heightData.r*255.,0.);
   return heightData.a*(1.-smoothstep(0.,16.,dh));
  }
  vec2 axisUV(vec3 pt,vec3 n){
   return vec2(dot(pt.xz,normalize(vec2(n.z,-n.x)+.00001)),pt.y);
  }
 `;

 const windowProbe=String.raw`
  // Trace a ray in the actual metres of this street. A roughness rolloff
  // limits coverage to the near view, where parallax and occluders matter.
  vec3 streetReflection(vec3 p,vec3 r,vec3 n,float nearView){
   float dark=climateKey.z,gold=climateKey.y;
   float storm=max(rainfall,snowfall);
   vec3 daylight=mix(vec3(.98,1.,1.03),vec3(1.15,.75,.47),gold)*(1.-.35*storm);
   daylight=mix(daylight,vec3(.063,.088,.153),dark);
   float phi=atan(r.z,r.x)-atan(solarAxis.z,solarAxis.x);
   vec2 polar=vec2(phi*.15915494+.595,asin(clamp(r.y,0.,.99999))*.63661977);
   vec3 cloud=texture2D(librarySky,polar).rgb;
   float halfSky=smoothstep(-.023,.264,r.y);
   vec3 glow=mix(libraryMist*.92,cloud*daylight,.38+halfSky*.62);
   glow=mix(glow,mix(libraryMist,vec3(.007,.014,.033),halfSky),dark);
   float sun=max(0.,dot(r,solarAxis));
   glow+=daylight*(1.-storm)*(1.-dark)*(.46*pow(sun,62.)+5.7*pow(sun,990.));
   vec3 green=mix(vec3(.056,.089,.041),vec3(.51,.59,.65),snowfall);
   vec3 groundTint=daylight*mix(green,vec3(.18,.204,.202),.41);
   vec3 light=mix(groundTint,glow,smoothstep(-.063,.063,r.y));
   if(nearView<.02||r.y>.71)return light;
   vec3 origin=p+n*2.15;
   float range=3.;
   float cover=0.;
   
   vec3 result=vec3(0.);
   // Only the window pixels sample the field. Never render a second camera.
   for(int k=0;k<9;k++){
    vec3 probe=origin+range*r;
    vec4 data=survey(probe.xz);
    vec3 delta=data.rgb*255.-(probe.y+64.);
    float house=smoothstep(-.72,.47,delta.g)*smoothstep(1.15,3.3,delta.g-delta.r);
    float leaf=smoothstep(-.6,1.,delta.b)*(1.-smoothstep(5.4,9.,delta.b))*smoothstep(1.,4.,delta.b-delta.r);
    float road=smoothstep(-.42,.38,delta.r);
    float opacity=max(max(house,leaf),road);
    if(opacity>.012){
     vec2 q=probe.xz;
     vec2 tile=fract(vec2(dot(q,vec2(.86,.54)),probe.y)/3.95);
     float pane=smoothstep(.07,.203,tile.x)*smoothstep(.073,.206,1.-tile.x)*smoothstep(.11,.24,tile.y)*smoothstep(.063,.194,1.-tile.y);
     vec3 see=mix(vec3(.39,.38,.323),vec3(.064,.085,.104),pane)*daylight;
     see+=vec3(.702,.44,.27)*pane*dark*step(.55,fract(.276*floor(probe.y/4.)+floor(q.x*.14+q.y*.14)*.457));
     if(leaf>.02){
      float edge=noise2((q+probe.y*.2)*1.5);
      float crowns=leaf*(1.-house)*smoothstep(.075,.441,edge);
      float coverLeaf=(1.-.89*snowfall*(1.-climateKey.w));
      opacity=max(max(road,house),crowns*coverLeaf);
      see=mix(see,green*mix(.26,1.48,edge)*daylight,coverLeaf*crowns);
     }
     if(road>.01){
      vec3 base=texture2D(streetPlan,vec2(.5)+q*vec2(1.,-1.)/(2.*campusRadius)).rgb;
      see=mix(see,mix(base*.66,vec3(.58,.63,.68),snowfall)*daylight,road);
     }
     float fade=opacity*(1.-cover);
     result+=see*fade;cover+=fade;
     if(cover>.97)break;
    }
    range=range*1.527+1.98;
    if(k==4&&climateKey.x<.5)break;
   }
   return mix(light,light*(1.-cover)+result,nearView);
  }
 `;
 const glazing='varying float suiteNumber;\n'+windowProbe+String.raw`
  vec3 roomShade(vec2 loc,vec3 beam,float room,float lit,float brightness){
   vec3 face=vec3(loc,0.);
   vec3 edge=step(vec3(0.),beam);
   vec3 t=abs((edge-face)/(abs(beam)+.0002));
   float dist=min(t.z,min(t.x,t.y));
   vec3 hit=clamp(face+beam*dist,vec3(0.),vec3(1.));
   float n=floor(15.999*room);
   vec2 cell=vec2(mod(n,4.),floor(.25*n));
   vec2 back=(cell+vec2(.02)+hit.xy*.96)*.25;
   vec3 interior=texture2D(chambers,back).rgb;
   vec2 roofGrid=abs(fract(hit.xz*vec2(2.,3.))-.5);
   float lightStrip=(1.-smoothstep(.071,.088,roofGrid.x))*(1.-smoothstep(.305,.346,roofGrid.y));
   vec3 side=vec3(.171,.155,.136)*(.63+.37*hit.z);
   side*=.61+.4*smoothstep(0.,.16,min(hit.y,1.-hit.y));
   vec3 floorTint=vec3(.046,.052,.049);
   float edgeFall=clamp(1.1-hit.z*.85,.38,1.);
   vec3 ceiling=vec3(.25,.255,.24)*edgeFall;
   vec3 roomWall=mix(side,interior,step(t.z,min(t.x,t.y)));
   float isCeiling=step(t.y,min(t.x,t.z))*step(.5,hit.y);
   roomWall=mix(roomWall,floorTint,step(t.y,min(t.x,t.z))*step(hit.y,.5));
   roomWall=mix(roomWall,ceiling,isCeiling);
   vec3 lamps=mix(vec3(1.,.626,.336),vec3(.773,.915,1.),step(.42,brightness));
   vec3 color=roomWall*(vec3(.14,.183,.221)*(1.-.97*climateKey.z)+lamps*lit*.96);
   color+=lamps*lightStrip*isCeiling*lit*1.59;
   return color;
  }
 `;

 const stone=String.raw`
  float masonry(vec2 v,float nearView){
   vec2 sheet=v*vec2(.874,1.66)+.001;
   vec2 offset=abs(fract(sheet+.5)-.5);
   vec2 width=max(vec2(.001),fwidth(sheet));
   vec2 scored=1.-smoothstep(width*.19,width+.007,offset);
   float joint=max(scored.x,scored.y)*(1.-smoothstep(.19,.47,max(width.x,width.y)));
   float stain=rnd(floor(sheet));
   vec3 sampleStone=texture2D(limestone,v*.195).rgb;
   float grain=clamp(.43+sampleStone.r*.886,.63,1.29);
   float grit=.981+.047*stain-joint*.206/(1.+12.*max(width.x,width.y));
   return mix(1.,grit*mix(1.,grain,.415),nearView);
  }
 `;
 const daylight={
  seu:String.raw`
  // Li Wenzheng Library. The front steps and the portico share their
  // metre axes with the lamp pass. Keep the glass sheen off the plaque
  // and let low-angle sunlight reach the projecting stone courses.
  vec3 deltaLib=vPlace-libraryOrigin;
  if(abs(deltaLib.x)<58. && deltaLib.z>42. && deltaLib.z<74. && deltaLib.y<25.){
   vec2 d=mat2(libraryAxes.x,-libraryAxes.y,libraryAxes.y,libraryAxes.x)*deltaLib.xz;
   float x=abs(d.x),z=d.y,y=deltaLib.y;
   if(x<14.6&&z>56.7&&z<72.2&&y<6.18){
    // A softer light at the broad worn centres. Rain and foot traffic
    // leave discontinuous lines across adjoining stone flags.
    vec2 path=vec2(d.x,z-.26*y);
    float w=z<62.2?10.51:z<68.?11.495:12.715;
    float wet=texture2D(limestone,path*vec2(.234,.117)).r;
    float grit=texture2D(limestone,path*vec2(1.19,.63)).g;
    float trail=smoothstep(.24,.81,grit*.46+.54*wet);
    float gutter=1.-smoothstep(.12,1.21,abs(x-w));
    float shade=clamp(.438+trail*.584+.432*wet-.261*gutter,.416,1.217);
    float riser=smoothstep(.954,.993,surfaceN.z)*(1.-smoothstep(5.,5.07,y))*(1.-smoothstep(w-.027,w+.01,x));
    // At grazing angles the depth filter straddles consecutive steps.
    // Most light on these 12 cm faces is bounced up by the tread.
    vec3 bounce=mix(vec3(.657,.672,.683),vec3(.813,.555,.359),climateKey.y);
    sunlit=mix(sunlit,diffuseColor.rgb*bounce,riser*.744*(1.-evening));
    float polish=smoothstep(.52,.91,surfaceN.y)*(.71+.25*grit);
    sunlit*=mix(vec3(1.),vec3(.988,.96,.919)*shade,nearView*.85);
    sunlit+=vec3(.037,.042,.053)*polish*(1.-evening)*(.79+rainfall)*nearView;
   }
   if(z>46.6&&z<55.9&&y>4.66){
    float aperture=1.-smoothstep(12.13,12.79,x);
    float porch=aperture*(1.-smoothstep(12.59,13.25,y))*(1.-smoothstep(53.06,54.83,z));
    float joints=1.-smoothstep(.06,.412,abs(mod(x-5.847+3.648,7.296)-3.648));
    float stain=texture2D(limestone,vec2(d.x*.456,y*.077)).r;
    float flutes=.161*joints*smoothstep(13.87,14.46,y);
    float soffit=.178*smoothstep(19.32,22.12,y);
    sunlit*=1.-(.253*porch+flutes+soffit)*nearView;
    sunlit*=1.-.193*porch*(1.-smoothstep(4.74,5.361,y))-.066*(1.-stain);
    // The cyan highlights sit in the deep strips between stone columns.
    float blue=smoothstep(.012,.032,diffuseColor.b-diffuseColor.r)*smoothstep(.52,.99,surfaceN.z);
    float heightFade=smoothstep(5.1,10.84,y);
    float tint=mix(.081,.167,smoothstep(12.3,14.4,y));
    sunlit+=vec3(.199,.681,.803)*blue*tint*(1.-.79*heightFade+.70*smoothstep(13.3,14.2,y))*(1.-evening);
   }
  }
 `,
  nus:String.raw`
  // Filtered light under the high eave of SDE4. Upper worktables
  // and the planter walk use the ceiling as a second, warmer source.
  if(abs(vPlace.x+572.7)<48.&&abs(vPlace.z-132.4)<37.){
   vec2 f=vPlace.xz-vec2(-572.7,132.4);
   vec2 p=vec2(dot(f,vec2(.94701,.321204)),dot(f,vec2(-.321204,.94701)));
   float x=p.x,z=p.y,y=vPlace.y-9.692;
   float court=1.-smoothstep(37.3,38.7,abs(x));
   float atrium=court*smoothstep(-12.,-6.,z)*(1.-smoothstep(18.6,20.4,z));
   float top=smoothstep(16.87,17.14,y)*(1.-smoothstep(23.,24.3,y));
   float stone=max(0.,surfaceN.y);
   float light=smoothstep(-3.,9.,z)*(.876+.184*surfaceN.x);
   float aura=top*(.19+.203*light+.111*stone)+(.074+.149*light)*(1.-top);
   float nearTable=(1.-smoothstep(17.61,19.25,abs(x)))*(1.-smoothstep(5.2,6.8,z));
   float line=deflect(mod(x+1.1,2.2)-1.1,.61);
   float task=deflect(y-17.886,.894)*nearTable;
   float indirect=task*(.19+.14*line)+top*nearTable*(.083+.085*line);
   float along=mod(x+5.34,10.734)-5.367;
   float contact=smoothstep(.185,1.172,length(vec2(along,z-8.747)));
   float reveal=1.-.216*(1.-contact)*stone-.066*(1.-smoothstep(.013,.17,mod(y-17.04,4.718)));
   float iv=top*smoothstep(7.94,9.33,z)*stone;
   float joint=deflect(mod(x,.857)-.4285,.021);
   float split=deflect(mod(z,.781)-.3905,.022);
   float lead=1.-.26*iv*max(joint,split);
   vec3 bounce=vec3(1.,.94,.794)*aura*(1.-evening*.755)+vec3(.991,.971,.839)*indirect*(.778+.368*evening);
   vec3 baseLight=(sunlit+bounce*brushed*diffuseColor.rgb)*reveal*lead;
   sunlit=mix(sunlit,baseLight,atrium);
  }
  // Warm reflected light from the round atrium, the refectory and the
  // high-level sports galleries, seen through the clear, offset glazing.
  if(abs(vPlace.x+334.)<79.&&abs(vPlace.z+762.)<88.){
   vec2 d=vPlace.xz+vec2(334.2,762.1);
   float x=dot(d,vec2(-.836463,-.548024)),z=dot(d,vec2(.548024,-.836463)),y=vPlace.y+9.875;
   if(y<20.03&&x>-65.&&x<44.&&z>-71.&&z<41.){
    float nearY=length(vec2(x,z+3.088));
    float bend=deflect(nearY-15.72,12.6)*(1.-smoothstep(-4.2,2.3,z));
    float rim=deflect(y-4.931,1.41)+deflect(y-9.927,1.19)+deflect(y-14.63,1.45);
    float back=deflect(x,19.8)*deflect(z+16.,24.);
    float court=(.138*deflect(nearY,26.)+.204*back+.151*bend)*(1.-smoothstep(15.7,18.5,y));
    float gallery=deflect(nearY-16.774,7.71)*(1.-smoothstep(-5.3,1.2,z));
    float canopy=deflect(y-18.72,1.25)*(1.-smoothstep(16.53,17.3,nearY));
    float eaves=deflect(z-1.67,.921)+deflect(y-4.788,1.57);
    float bx=x+15.334;
    float read=(1.-smoothstep(-14.,-9.,x))*smoothstep(-64.,-54.,x)*(1.-smoothstep(2.81,7.71,z-.0713*bx));
    float shelf=read*smoothstep(-23.,-15.,z);
    float bistro=shelf*(1.-smoothstep(4.83,6.21,y))*(1.-smoothstep(-36.,-32.,x));
    float lighting=deflect(y-4.355,.216)*deflect(mod(x+50.81,3.352)-1.676,.647);
    float cafe=deflect(x-15.3,8.01)*deflect(z,12.);
    float dt=z-x*1.04+9.56;
    float gym=deflect(dt,10.667)*smoothstep(7.,14.,x)*(1.-smoothstep(29.,40.,x));
    float gymIn=gym*deflect(y-7.99,3.504);
    float arch=deflect(x-6.91,16.53)*deflect(z+52.,22.8)*smoothstep(4.44,6.78,y);
    float drop=deflect(y-12.83,1.717)*arch;
    float core=1.-smoothstep(14.18,20.431,nearY);
    float base=court+canopy*.233+(bistro*.316+shelf*.163+cafe*.144+gymIn*.211+arch*.278);
    float cove=.53*canopy+.279*core+(.453+.649*rim)*gallery+.79*cafe+.814*drop+.577*arch;
    cove+=shelf*(.371+.294*eaves+.371*rim)+gym*(.231+.336*rim)+.97*gymIn;
    float gain=bistro*(.247+lighting*1.648)+.211*rim*bend+.137*rim*read;
    float receive=deflect(y-.234,1.33)*deflect(x,15.)*deflect(z,20.);
    vec3 bounce=vec3(1.,.913,.749)*(base+.144*receive)+vec3(1.,.828,.613)*gain;
    bounce+=vec3(1.,.575,.232)*evening*(cove+.77*gain+.38*receive);
    float rooms=shelf*deflect(z+4.54-.0713*bx,3.42)*smoothstep(5.731,6.426,y);
    float work=deflect(dt+8.34,5.28)*smoothstep(11.4,16.1,x)*deflect(y-7.63,3.051)*deflect(x-22.,14.);
    float head=deflect(z+30.1,4.71)*deflect(x,20.)*deflect(y-12.14,4.);
    float lettering=deflect(x-20.311,7.46)*deflect(z-x*1.224+2.531,2.4)*deflect(y-10.011,1.253);
    float pinhead=deflect(y-3.1,1.13)*deflect(abs(x)-6.67,2.34)*deflect(z+1.8,10.72);
    bounce+=vec3(1.,.599,.257)*evening*(rooms*2.251+work*2.43+head*1.38+lettering*.476+pinhead*.617);
    // Local lights replace the uniform wash above the glazed seats.
    sunlit+=diffuseColor.rgb*brushed*bounce*(1.-.182*evening);
   }
  }
  // Warm soffit downlights and the two independent entrance stairs at SDE1.
  if(abs(vPlace.x+579.4)<36.&&abs(vPlace.z-44.2)<40.){
   vec2 d=vPlace.xz-vec2(-579.3968,44.1791);
   float x=dot(d,vec2(-.336314,.94175)),z=dot(d,vec2(-.94175,-.336314))+2.623,h=vPlace.y-12.037;
   float trim=(1.-smoothstep(7.59,8.33,h))*(1.-smoothstep(24.97,26.657,abs(x-3.852)));
   float canopy=smoothstep(-7.41,-2.7,z)*(1.-smoothstep(4.68,8.1,z));
   float door=deflect(x-12.683,11.8)*deflect(z+2.465,4.89);
   float line=deflect(mod(x+22.065,3.84531)-1.92266,1.877);
   float lit=deflect(h-5.52,.62)*deflect(mod(x+22.065,3.84531)-1.92266,.342);
   float spots=lit*(deflect(z-1.811,.298)+deflect(z-3.773,.298));
   float stepwash=(deflect(x+11.68,7.3)+deflect(x-.2,5.1))*deflect(z+7.71,13.76);
   float stairs=.43+.147*max(0.,surfaceN.y)+.291*deflect(h-6.57,1.044);
   float apron=canopy*(.176+.13*line+.17*deflect(h-5.48,1.77)+3.63*spots);
   float fill=trim*(apron+stepwash*stairs+door*(.62+.69*deflect(h-3.41,.614)));
   sunlit+=vec3(1.,.682,.371)*fill*diffuseColor.rgb*brushed*(.312+.85*evening);
  }
  // At EA the north-facing render looks out onto a pale open square.
  // A broad cool return fills the elevation behind its roof projection.
  if(evening<.996&&abs(vPlace.x+525.)<52.&&abs(vPlace.z+280.)<47.){
   vec2 diff=vPlace.xz+vec2(536.7,253.2);
   vec2 p=vec2(dot(diff,vec2(.94108,.33820)),dot(diff,vec2(-.33820,.94108)));
   float mask=(1.-smoothstep(32.25,34.,abs(p.x)))*smoothstep(-52.,-47.2,p.y)*(1.-smoothstep(-18.,-11.3,p.y));
   float cover=smoothstep(11.,25.,vPlace.y);
   float gain=mask*(.137+.116*cover)*(1.-evening)*(.76+.24*(1.-max(0.,surfaceN.y)));
   sunlit+=vec3(.914,.965,1.)*gain*diffuseColor.rgb*brushed;
  }
  if(abs(vPlace.x-258.)<57.&&abs(vPlace.z-72.)<43.){
   vec2 d=vPlace.xz-vec2(239.,101.);
   vec2 p=vec2(dot(d,vec2(.94924,.31457)),dot(d,vec2(-.31457,.94924)));
   float facade=1.-smoothstep(6.,11.,abs(p.y+34.));
   float fill=(.106+.106*smoothstep(10.,30.,vPlace.y))*facade;
   sunlit+=diffuseColor.rgb*vec3(.996,.985,1.01)*fill*(1.-evening);
  }
  // Screened edges, foyer returns and the interior coves of the auditorium.
  // The fitted lamps stay on indoors even while it is daytime outside.
  if(abs(vPlace.x+381.)<69.&&abs(vPlace.z+403.)<75.){
   vec2 d=vPlace.xz+vec2(366.5,408.5);
   vec2 p=vec2(dot(d,vec2(.93902,.34383)),dot(d,vec2(-.34383,.93902)));
   float u=p.x,v=p.y,h=vPlace.y+.981;
   if(u<-.611&&u>-64.7&&v>6.&&v<40.7&&h<16.99){
    float bowl=39.05-(u+28.83)*(u+28.83)*.00668;
    float interior=1.-smoothstep(bowl-.1,bowl+.27,v);
    float glow=deflect(h-6.777,1.95)+deflect(h-11.33,1.86);
    float down=deflect(h-15.782,1.172)*(.3+.7*deflect(mod(u+1.32,2.42)-1.21,.61));
    float beams=.311+.34*glow+1.036*down;
    sunlit+=vec3(1.,.811,.56)*beams*diffuseColor.rgb*brushed*interior*(.65+.83*evening);
   }
   if(u>-.883&&u<35.18&&v> -41.16&&v<19.1&&h<20.86){
    float x=abs(u-17.26);
    float ring=deflect(h-7.42,2.63)+deflect(h-12.45,2.14);
    float cove=ring*(smoothstep(11.,15.,x)+smoothstep(1.67,7.717,v));
    float stage=deflect(v+26.,13.)*(1.-smoothstep(6.7,12.66,x));
    float floorBeam=.026+.063*deflect(mod(x+.64,2.64)-1.32,.53);
    float fill=.338+cove*.245+stage*.617+floorBeam;
    sunlit+=vec3(1.,.813,.612)*fill*diffuseColor.rgb*(.874+.216*evening)*brushed;
   }
   if(v>35.&&v<63.&&abs(u+29.)<16.7&&h<12.52){
    float entrance=deflect(u+29.,11.)*deflect(v-48.,16.);
    float wall=deflect(v-57.16-(u+28.9)*.083,.94);
    float glow=deflect(h-6.621,.862)*entrance;
    sunlit+=vec3(1.,.746,.465)*diffuseColor.rgb*(.17*wall+.231*entrance+evening*(.681*wall+.588*entrance+1.071*glow));
   }
  }
  if(abs(vPlace.x+29.)<28.&&abs(vPlace.z+193.)<58.){
   vec2 r=vPlace.xz+vec2(5.7,190.6);
   float u=dot(r,vec2(.996802,-.079915)),v=dot(r,vec2(.079915,.996802)),h=vPlace.y-2.49;
   float portal=deflect(u+22.,11.)*(1.-smoothstep(10.23,21.,abs(v+17.2)));
   float panel=deflect(u+29.04,2.9)*deflect(v+15.,15.97)*deflect(h-12.9,8.151);
   float louvre=deflect(u+22.71,9.42)*deflect(h-14.7,13.472)*(1.-smoothstep(19.7,24.,abs(v-10.63)));
   float light=deflect(h-6.405,6.45)*portal;
   sunlit+=diffuseColor.rgb*vec3(1.,.925,.803)*(.185*panel+.076*louvre+.173*portal);
   sunlit+=evening*vec3(1.,.545,.221)*(.44*panel+.66*portal+.61*louvre+1.65*light)*diffuseColor.rgb;
  }
 `,
  ntu:String.raw`
  // Sun through the scalloped well, reflected off the atrium floor. The
  // terrace edge receives a soft gradient instead of uniform illumination.
  if(abs(vPlace.x+32.2)<42.&&abs(vPlace.z-585.4)<39.){
   vec2 f=vPlace.xz+vec2(32.2,-585.4);
   float u=dot(f,vec2(.694658,-.71934)),v=dot(f,vec2(.71934,.694658)),h=vPlace.y-13.80155;
   float radius=length(vec2(u*.791,v+.831));
   float atrium=1.-smoothstep(10.4,19.74,radius);
   float ground=1.-smoothstep(3.21,5.371,h);
   float interior=(1.-smoothstep(24.8,29.8,abs(u)))*(1.-smoothstep(16.93,21.12,abs(v)));
   float podium=deflect(h-.08,1.496)*(1.-smoothstep(16.,22.,radius));
   float lamp=deflect(mod(h-.081,4.57)-.22,.94);
   float window=smoothstep(5.,8.73,radius)*(1.-smoothstep(16.24,20.872,radius));
   float canopy=deflect(h-3.52,2.757);
   float day=smoothstep(11.,31.,h);
   float spot=deflect(length(vec2(u+1.816,v*.878)),10.);
   vec3 light=vec3(1.,.958,.835)*(.254+.247*day)*atrium;
   light+=vec3(1.,.882,.724)*(.34*spot+.344*atrium+.219*ground)*podium;
   light+=vec3(1.22,.947,.671)*(.169+.314*lamp+.328*canopy)*window;
   light+=vec3(1.08,.831,.582)*evening*(window*(.217+.331*lamp)+.132*ground);
   float band=deflect(mod(h-.31,4.57)-.337,.469)*smoothstep(3.608,5.38,h);
   float splay=mix(1.,.78+.22*(1.-band),1.-atrium);
   sunlit=mix(sunlit,(sunlit+light*diffuseColor.rgb*(.648-evening*.218))*splay*(.852+.114*day),interior);
   float tower=(1.-smoothstep(27.1,32.7,abs(u)))*(1.-smoothstep(24.4,27.9,abs(v)));
   float street=(1.-smoothstep(21.,25.4,abs(u-1.52)))*smoothstep(6.4,12.7,v);
   float windows=.085+.24*deflect(mod(h+2.237,4.57)-2.285,1.017);
   float lampLine=(1.-smoothstep(1.7,5.3,abs(h-.917)))*(.38+.62*deflect(h-3.493,4.66));
   float bearing=smoothstep(7.1,15.,radius);
   float rimLight=deflect(length(vec2(u-7.136,v-25.683)),4.89);
   float tier=smoothstep(3.62,6.33,h)*(1.-smoothstep(36.4,37.7,h));
   float canopyLift=lampLine*tower*street;
   vec3 bounce=vec3(1.,.966,.883)*.145*tower*tier*evening;
   bounce+=vec3(1.,.643,.261)*windows*tier*tower*evening;
   bounce+=vec3(1.,.832,.523)*(.425+.616*evening)*canopyLift;
   bounce+=vec3(.989,.884,.638)*(.132+.663*evening)*rimLight*deflect(h+1.,3.21);
   bounce+=vec3(.1,.285,1.)*evening*rimLight*deflect(h+2.972,.529)*.325;
   sunlit+=bounce*diffuseColor.rgb*bearing;
  }
  // The limewash covers stone joints on the gate & monument.
  if(abs(vPlace.x-197.)<67.&&abs(vPlace.z-627.)<71.){
   vec2 d=vPlace.xz-vec2(111.68,519.26);
   float u=dot(d,vec2(.77568,-.63115)),z=dot(d,vec2(.63115,.77568));
   float gate=(1.-smoothstep(7.8,8.6,abs(u-.91)))*(1.-smoothstep(1.7,2.51,abs(z-185.2)));
   float memorial=(1.-smoothstep(2.13,2.75,abs(u-1.23)))*(1.-smoothstep(2.1,3.52,abs(z-97.17)));
   float w=gate+memorial;
   float ao=deflect(abs(u-.94)-2.64,.88)+deflect(abs(u-.94)-6.43,.86);
   float grooves=1.-.124*ao*deflect(vPlace.y-4.67,1.27);
   float capital=deflect(vPlace.y-7.64,1.265)+.71*deflect(vPlace.y-6.52,.491);
   float kick=smoothstep(-.46,1.63,vPlace.y);
   sunlit*=mix(1.,(.25+.75/brushed)*grooves,w);
   float amount=.147+.092*kick-.126*capital*gate+.123*deflect(vPlace.y-4.04,3.);
   float light=amount*gate+.191*memorial;
   sunlit+=vec3(1.,.983,.887)*diffuseColor.rgb*light*(1.-evening);
  }
  // Indirect daylight from the open well, plus the slatted soffit at The Arc.
  if(abs(vPlace.x+147.3)<39.&&abs(vPlace.z-104.4)<39.){
   vec2 f=vPlace.xz-vec2(-151.05,99.7);
   float rad=length(f),h=vPlace.y-25.993;
   float well=1.-smoothstep(9.3,15.4,rad);
   float low=1.-smoothstep(4.85,6.448,h);
   float deck=smoothstep(-2.9,-1.181,h)*(1.-smoothstep(19.14,19.84,h));
   float wrap=deflect(rad-9.342,5.627);
   float spot=deflect(rad-2.788,2.11)*deflect(h,.984);
   vec3 flare=mix(vec3(1.,.95,.884),vec3(1.,.791,.628),evening);
   float wash=well*(.214+.147*low)+wrap*.232+.342*spot;
   sunlit+=diffuseColor.rgb*brushed*flare*wash*deck;
  }
  // Bounce from the two sky courts of Wee Cho Yaw Plaza. Project the
  // bent central spine rather than brightening a box across the road.
  if(abs(vPlace.x-34.)<66.&&abs(vPlace.z-714.6)<111.){
   vec2 f=vPlace.xz-vec2(34.,714.6);
   float t=dot(f,vec2(.235873,.971784)),z=dot(f,vec2(-.971784,.235873));
   float q=length(vec2(t,z+327.225))-327.225;
   float y=vPlace.y-11.151;
   float a=abs(q-2.107);
   float openCourt=deflect(abs(t)-49.,9.);
   float lobby=deflect(t,13.);
   float under=1.-smoothstep(7.9,9.09,a);
   float openDoor=lobby*(1.-smoothstep(2.4,4.52,y));
   float endMask=(1.-smoothstep(84.,92.,abs(t)))*(1.-smoothstep(23.7,24.95,y));
   float atrium=max(under,openDoor)*endMask*smoothstep(-1.17,-.3,y);
   float trim=(deflect(q+20.,2.837)+deflect(q-28.246,2.317))*(1.-smoothstep(95.,101.,abs(t)));
   float mask=deflect(q+32.,14.2)*deflect(t,13.8)*(1.-smoothstep(1.38,1.82,y));
   float beam=deflect(a-5.49,1.32);
   float rowY=fract((y+.51)/4.1+.5)-.5;
   float cove=deflect(rowY,.176);
   float fall=.406+.36*cove+.175*beam+.127*openCourt;
   vec3 amber=vec3(1.,.737,.516);
   vec3 inside=mix(vec3(1.,.928,.826)*(.348+openCourt*.13+.19*beam),amber*fall,evening);
   vec3 canopy=vec3(1.,.718,.41)*mask*(.244+.693*evening);
   float post=smoothstep(5.033,5.411,a)*deflect(a-5.7,1.131);
   float atFloor=deflect(y,.212);
   float ao=1.-.317*atFloor*post;
   sunlit+=brushed*diffuseColor.rgb*(inside*atrium*ao+canopy+trim*amber*(.156+.286*evening));
  }
  // The heritage centre faces the bright granite court. Diffuse return
  // keeps the lime render and tile work distinct even under the roof.
  if(evening<.994&&abs(vPlace.x-112.)<63.&&abs(vPlace.z-519.)<61.){
   vec2 w=vPlace.xz-vec2(111.68,519.26);
   vec2 localCH=vec2(dot(w,vec2(.77568,-.63115)),dot(w,vec2(.63115,.77568)));
   float front=smoothstep(3.1,7.65,localCH.y)*(1.-smoothstep(17.,23.,localCH.y));
   float hip=smoothstep(17.35,23.6,vPlace.y)*smoothstep(-5.1,4.,localCH.y);
   float rim=max(front,hip)*(1.-smoothstep(54.,58.,abs(localCH.x)));
   float stone=smoothstep(5.37,6.26,vPlace.y);
   float x=abs(localCH.x),z=localCH.y,y=vPlace.y-7.35;
   float porch=(1.-smoothstep(5.57,6.61,x))*deflect(z-9.424,4.147)*(1.-smoothstep(4.32,5.36,y))*smoothstep(-.13,.46,y);
   float gallery=(1.-smoothstep(11.991,13.173,x))*deflect(z-5.745,3.47)*deflect(y-13.135,3.55);
   float shade=deflect(y-14.369,1.788)*deflect(z-8.134,3.94)+deflect(y-19.649,1.814)*deflect(z-6.133,3.618);
   float fascia=deflect(y-4.642,1.23)*deflect(z-11.,3.387)*(1.-smoothstep(5.296,6.963,x));
   float podium=deflect(y-.07,1.481)*deflect(z-9.,1.831);
   float drift=deflect(z-7.,2.418)*deflect(x-14.49,2.371)*deflect(y-5.38,9.88);
   float band=smoothstep(16.8,17.68,y)*(1.-smoothstep(19.76,20.21,y))*deflect(z-6.35,1.363);
   float plaster=mix(.122,.204,stone)+.085*max(surfaceN.y,.0);
   float lime=front*(1.-smoothstep(11.928,13.417,x));
   float coat=.266+.734/brushed;
   sunlit=mix(sunlit,sunlit*coat,lime);
   sunlit+=vec3(1.,.986,.966)*diffuseColor.rgb*rim*plaster*mix(brushed,1.,lime)*(1.-evening);
   vec3 ambient=vec3(1.)-vec3(.198,.154,.127)*clamp(.918*porch+.907*gallery+.84*shade+.73*fascia,0.,1.);
   float shelter=1.-.32*porch-.356*gallery-.184*shade-.207*fascia-.117*podium-.181*drift;
   sunlit=mix(sunlit,sunlit*max(.24,shelter)*ambient,1.-.81*evening);
   sunlit+=vec3(.026,.033,.041)*band;
  }
 `
 };
 const surface=()=>String.raw`
  vec3 surfaceN=normalize(vNormal*mat3(viewMatrix));
  vec3 surfaceEye=cameraPosition-vPlace;
  float hostDistance=length(surfaceEye);
  float nearView=1.-smoothstep(37.,278.,hostDistance);
  vec2 position2=abs(surfaceN.y)>.62?vPlace.xz:axisUV(vPlace,surfaceN);
  float brushed=masonry(position2,nearView);
  vec4 land=survey(vPlace.xz);
  float edgeShadow=skyAccess(vPlace,land);
  vec3 sunlit=outgoingLight*brushed*(1.-.32*edgeShadow);
 `+(daylight[D.k]||"")+String.raw`
  if(evening>.01)sunlit+=nightWash(vPlace,surfaceN,diffuseColor.rgb,land)*evening*evening;
  outgoingLight=sunlit;
 `;
 const suiteFlags={
  nus:String.raw`
  bool lab=abs(suiteNumber+24.)<.1;
  bool uHall=abs(suiteNumber+25.)<.1;
  bool create=abs(suiteNumber+30.)<.1;
  bool arts=abs(suiteNumber+31.)<.1;
  if(create||arts||lab||uHall)clear=.998;
 `,
  ntu:String.raw`
  bool adm=abs(suiteNumber+21.)<.1;
  bool timber=abs(suiteNumber+22.)<.1;
  bool auditorium=abs(suiteNumber+23.)<.1;
  bool sbs=abs(suiteNumber+26.)<.1;
  bool emb=abs(suiteNumber+27.)<.1;
  bool west=abs(suiteNumber+28.)<.1;
  bool wee=abs(suiteNumber+29.)<.1;
  if(auditorium||sbs||emb||west||wee)clear=.998;
  if(adm){
   clear=.994;
   local=vMapUv*vec2(8.0,4.0);
  }
 `
 };
 const suiteFinish={
  nus:String.raw`
   if(arts){
    // AS8. Cooler spandrels and subtle variations between the panes
    // behind the real horizontal blades. Filter out narrow mullions.
    vec2 p=local*vec2(2.,1.),q=abs(fract(p+.5)-.5);
    vec2 w=fwidth(p)+.0001;
    float bar=(1.-smoothstep(.005,.014+w.x*.58,q.x))*min(1.,.111/w.x);
    float body=1.-smoothstep(.157,.168+w.y*.45,q.y);
    vec3 film=mix(vec3(.122,.297,.427),vec3(.25,.494,.682),.54*pane+.244*body);
    color=exterior*film*(.712+.288*(1.-facing));
    color+=inner*vec3(.332,.395,.451)*(.434+.977*evening)*(1.-body*.83);
    color+=film*(.143+.074*body)*(1.-evening);
    color*=1.-.56*bar;
   }else if(create){
    // Vitreous enamel aprons, clear lights and a closely spaced pair of
    // horizontal fins. Use metre-scaled UVs across all three low wings.
    vec3 oxide=mix(vec3(.198,.456,.407),vec3(.335,.588,.562),pane);
    vec3 tint=oxide*exterior*(.616+.241*(1.-facing));
    tint+=inner*vec3(.327,.534,.551)*(.628+evening*.563)+oxide*.091*(1.-evening);
    vec2 p=local*vec2(2.,1.);vec2 aa=fwidth(p)+.0001;
    float paneY=fract(p.y);
    float apron=1.-smoothstep(.309,.334+aa.y,paneY);
    float vertical=1.-smoothstep(.006,.017+aa.x,abs(fract(p.x+.5)-.5));
    float window=1.-smoothstep(.006,.011+aa.y,abs(paneY-.842));
    float mullion=max(vertical,window)*min(1.,.493/max(aa.x,aa.y));
    float grain=.831+.137*rnd(floor(p)+.718);
    vec3 porcelain=mix(vec3(.631,.656,.643),vec3(.747,.738,.708),room);
    vec3 tile=(sunlit*.667+vec3(.224,.25,.249)*(1.-evening))*porcelain*grain;
    color=mix(tint,tile,apron*.898);
    color*=1.-.423*smoothstep(.813,.992,paneY);
    color=mix(color,vec3(.055,.103,.116)*(1.-.706*evening),mullion*.77);
   }else if(uHall){
    float mirror=mix(.32,.651,1.-facing);
    vec3 cool=mix(vec3(.118,.229,.216),vec3(.302,.425,.45),room);
    color=exterior*mirror*vec3(.55,.764,.81)+inner*(.282+evening*.56)+cool*(.375+pane*.157)*(1.-evening);
   }else if(lab){
    float sky=.548+.286*(1.-facing);
    vec3 glassTone=mix(vec3(.331,.486,.677),vec3(.654,.746,.834),pane*.747);
    color=sky*glassTone*exterior+inner*(.211+.552*evening);
    color+=vec3(.021,.039,.057)*(1.-evening);
   }
 `,
  ntu:String.raw`
   if(adm){
    vec2 line=abs(fract(local+.5)-.5);
    vec2 seam=1.-smoothstep(vec2(.003),max(vec2(.005),fwidth(local)*1.136),line);
    float joinery=max(seam.x,seam.y);
    // The facing ribbon screens the lower stories from the sky. Use the
    // opposite crest in the reflected direction rather than an opaque
    // rectangle at the tallest part of the building's map footprint.
    float filmKey=rnd(floor(local*vec2(1.,2.))+.479);
    vec3 film=mix(vec3(.293,.527,.684),vec3(.441,.646,.749),filmKey);
    vec2 q=vPlace.xz-vec2(100.2,-99.6);
    vec2 farPoint=q+ray.xz*34.;
    float rise=34.19-.00204*dot(farPoint-vec2(-12.,3.),farPoint-vec2(-12.,3.));
    rise-=8.*smoothstep(24.,45.,farPoint.x);
    float stair=vPlace.y+ray.y*34.;
    float acrossCourt=smoothstep(-.07,.17,dot(outward.xz,vec2(9.,-1.7)-q));
    float open=mix(smoothstep(-.094,.16,ray.y),smoothstep(rise-.126,rise+.247,stair),acrossCourt);
    float phi=atan(ray.z,ray.x)-atan(solarAxis.z,solarAxis.x);
    vec2 polar=vec2(phi*.15915494+.595,asin(clamp(ray.y,0.,.99999))*.63661977);
    vec3 cloud=texture2D(librarySky,polar).rgb;
    vec3 sky=mix(libraryMist,cloud,clamp(.623+ray.y,.28,.999))*(1.-evening*.956)*(1.-rainfall*.493);
    sky*=mix(vec3(.923,1.,1.18),vec3(1.14,.653,.358),climateKey.y);
    float sun=max(.0,dot(ray,solarAxis));
    sky+=vec3(.92,.9,.86)*(.255*pow(sun,31.)+3.5*pow(sun,1950.))*(1.-rainfall)*(1.-evening);
    float levels=abs(fract((stair-17.954)/3.85+.5)-.5);
    vec3 farGlass=mix(vec3(.026,.044,.056),vec3(.09,.174,.247),smoothstep(20.,max(rise+7.,21.),stair));
    farGlass*=.952+.084*filmKey-.38*(1.-smoothstep(.012,.045,levels));
    farGlass=mix(farGlass,vec3(.178,.203,.17),1.-smoothstep(17.73,18.36,stair));
    farGlass*=1.-evening*.892;
    vec3 folded=mix(mix(exterior,farGlass,.866*acrossCourt),sky,open);
    vec3 curtain=(.531+.062*filmKey+.241*(1.-facing)+.09*rainfall)*folded*film;
    float soffit=1.-smoothstep(.11,.19,fract(local.y));
    float roomLight=(.083+.172*room+.494*evening)*(1.-.84*open);
    curtain+=roomLight*inner*vec3(.62,.79,.832)*(1.-soffit*.79);
    curtain*=.993-.134*soffit;
    curtain=mix(curtain,sky*vec3(.364,.624,.818)*(.87+.193*filmKey),open*.78);
    float split=1.-smoothstep(.002,.004+fwidth(local.y),abs(fract(local.y+.03)-.5));
    color=mix(curtain,vec3(.008,.011,.013)*(1.-evening*.82),max(joinery*.916,split*.636));
   }else if(auditorium){
    float sheen=mix(.52,.849,1.-facing);
    vec3 blue=mix(vec3(.064,.358,.506),vec3(.148,.491,.637),pane);
    color=exterior*blue*sheen+(.183+evening*.41)*inner*vec3(.51,.79,.85);
    color+=blue*(.052+smoothstep(2.,14.,vPlace.y-26.)*.079)*(1.-evening);
   }else if(sbs){
    vec3 ink=mix(vec3(.122,.308,.434),vec3(.244,.551,.669),pane);
    float bridge=(1.-step(405.3,vPlace.z))+(step(433.87,vPlace.z));
    bridge=max(bridge,step(15.,abs(vPlace.x+398.)));
    float stripe=(1.-bridge)*smoothstep(37.,40.,vPlace.y)*(1.-step(50.,vPlace.y));
    vec3 glass=mix(ink*vec3(1.27,1.04,1.),vec3(.043,.391,.667)*(.883+.334*pane),stripe);
    color=exterior*glass*(.449+.319*(1.-facing)+.29*stripe)+inner*vec3(.403,.516,.525)*(.503+evening);
    color+=glass*(.025+stripe*.09)*(1.-evening);
   }else if(wee){
    vec3 film=mix(vec3(.061,.239,.469),vec3(.146,.377,.663),pane);
    float intensity=.693+.21*pow(1.-facing,1.28);
    color=film*exterior*intensity+inner*(.099+.416*evening)+film*.176*(1.-evening);
   }else if(west){
    vec3 film=mix(vec3(.112,.339,.497),vec3(.346,.635,.78),pane);
    float sheen=.624+.276*pow(1.-facing,1.45);
    color=film*exterior*sheen+inner*(.117+.527*evening)+film*.058*(1.-evening);
   }else if(emb){
    float sheen=.623+.321*pow(1.-facing,1.3);
    vec3 film=mix(vec3(.354,.413,.54),vec3(.496,.628,.741),pane);
    color=film*exterior*sheen+inner*(.049+.427*evening)+film*.026*(1.-evening);
   }else if(timber){
    float goldGlow=lit*.78*(.231+evening*.859);
    color=mix(color,vec3(1.34,.664,.267)*goldGlow+exterior*.17,.36);
   }
 `
 };
 const panels=()=>String.raw`
  vec3 eye=normalize(surfaceEye);
  vec3 outward=surfaceN*sign(dot(eye,surfaceN));
  float facing=abs(dot(eye,surfaceN));
  vec3 frameTex=texture2D(map,vMapUv).rgb;
  float clear=smoothstep(.025,.132,frameTex.b-frameTex.r)*(1.-smoothstep(.1,.6,abs(surfaceN.y)));
  vec2 local=vMapUv*4.;
  float suiteKey=floor(suiteNumber+.5);
 `+(suiteFlags[D.k]||"")+String.raw`
  vec2 floorKey=floor(local)+vec2(suiteKey*1.19,suiteKey*.857);
  float room=rnd(floorKey+12.73),lamp=rnd(floorKey*.096+3.267);
  float lit=step(.42,lamp)*(.28+.72*room)*(.052+evening*1.41);
  float reach=1.-smoothstep(119.,405.,hostDistance);
  if(clear>.005){
   vec2 stamp=floor(local*vec2(3.,2.))+floorKey;
   float pane=rnd(stamp);
   vec3 across=normalize(vec3(surfaceN.z,0.,-surfaceN.x));
   float warp=.0081+.004*rainfall;
   vec3 noiseN=normalize(outward+(pane-.5)*warp*across+(rnd(stamp-11.6)-.5)*warp*vec3(0.,1.,0.));
   vec3 ray=reflect(-eye,noiseN);
   vec3 exterior=streetReflection(vPlace,ray,outward,reach);
   vec3 beam=vec3(-dot(eye,across),-eye.y,max(.04,facing)*.57);
   vec3 inner=vec3(.05,.067,.083)*(1.-climateKey.z);
   if(reach>.02)inner=roomShade(fract(local),beam,room,lit,lamp);
   inner+=mix(vec3(.726,.472,.226),vec3(.388,.515,.65),step(.81,room))*lit*mix(.44,.057,reach);
   vec3 cold=mix(vec3(.56,.775,.897),vec3(.839,.91,.917),pane);
   float strength=clamp(.236+.09*pane+.53*pow(1.-facing,3.)+.079*rainfall,.1,.86);
   float damp=1.-.31*edgeShadow;
   vec3 paired=(1.-strength)*inner+strength*exterior*cold;
   float blinds=smoothstep(.075,.43,min(frameTex.r,frameTex.g));
   vec3 color=mix(paired,sunlit,.172+blinds*.55)*damp;
 `+(suiteFinish[D.k]||"")+String.raw`
   outgoingLight=mix(sunlit,color,clear);
  }
 `;
 function coat(s,k){
  uniforms(s);
  const wall=k==='wall';
  if(wall){
   s.vertexShader='attribute float suite;varying float suiteNumber;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuiteNumber=suite;')
  }
  const block=definitions+NightStone.functions+stone+(wall?glazing:'');
  const main=surface()+(wall?panels():'');
  s.fragmentShader=s.fragmentShader.replace('void main() {',block+'\nvoid main() {')
   .replace('#include <opaque_fragment>',main+'\n#include <opaque_fragment>')
 }
 function ground(s){
  uniforms(s);
  s.fragmentShader=s.fragmentShader.replace('void main() {',definitions+'\nvoid main() {')
   .replace('#include <opaque_fragment>',String.raw`
    float coverNear=skyAccess(vPlace,survey(vPlace.xz));
    outgoingLight*=vec3(1.)-vec3(.58,.54,.47)*coverNear;
    #include <opaque_fragment>`)
 }
 function panel(m){
  m.customProgramCacheKey=()=>'campus-stone-02-'+D.k;
  m.onBeforeCompile=s=>{
   uniforms(s);
   Object.assign(s.uniforms,{campusRadius:{value:D.r},rainfall:rainAmount,snowfall:snowAmount,evening:night});
   s.vertexShader='varying vec3 vPlace;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 wp=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
    #endif
    vPlace=(modelMatrix*wp).xyz;
    #include <project_vertex>`);
   s.fragmentShader='varying vec3 vPlace;uniform float campusRadius,rainfall,snowfall,evening;\n'+
    'float rnd(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}\n'+
    s.fragmentShader.replace('void main() {',definitions+NightStone.functions+stone+'\nvoid main() {')
    .replace('#include <opaque_fragment>',surface()+String.raw`
     float capping=max(.0,surfaceN.y);
     outgoingLight=mix(outgoingLight,vec3(.57,.622,.71)*(1.-.893*climateKey.z),snowfall*capping*.36);
     #include <opaque_fragment>`)
  };
  return m
 }
 function address(g,ids){
  const a=new Float32Array(ids.length*3);
  // A dedicated curtain-wall treatment follows the real building, independent of map ordering.
  let adm=D.k==='ntu'?D.b.findIndex(b=>b.id===49968559):-999;
  let timber=D.k==='ntu'?D.b.findIndex(b=>b.id===-15522104):-999;
  let uh=D.k==='nus'?D.b.findIndex(b=>b.id===140087580):-999,uh2=D.k==='nus'?D.b.findIndex(b=>b.id===140087584):-999;
  let e7=D.k==='nus'?D.b.findIndex(b=>b.id===1060426986):-999;
  let wee=D.k==='ntu'?D.b.findIndex(b=>b.id===49967851):-999;
  let rtp=D.k==='ntu'?D.b.findIndex(b=>b.id===49967874):-999;
  let spms=D.k==='ntu'?D.b.findIndex(b=>b.id===-21406048):-999;
  let sbs=D.k==='ntu'?D.b.findIndex(b=>b.id===49968067):-999,emb=D.k==='ntu'?D.b.findIndex(b=>b.id===405664349):-999;
  let hill=D.k==='ntu'?D.b.findIndex(b=>b.id===49968758):-999;
  let tan=D.k==='ntu'?D.b.findIndex(b=>b.id===506855835):-999;
  let auditorium=D.k==='ntu'?D.b.findIndex(b=>b.id===49968619):-999;
  let arts=D.k==='nus'?D.b.findIndex(b=>b.id===54583485):-999;
  let tower=D.k==='nus'?D.b.findIndex(b=>b.id===125842215):-999,east=D.k==='nus'?D.b.findIndex(b=>b.id===420847275):-999;
  for(let i=0;i<ids.length;i++)a[i*3]=a[i*3+1]=a[i*3+2]=ids[i]===adm?-21:ids[i]===timber?-22:ids[i]===auditorium||ids[i]===hill?-23:ids[i]===e7?-24:ids[i]===uh||ids[i]===uh2?-25:ids[i]===sbs?-26:ids[i]===emb?-27:ids[i]===spms||ids[i]===rtp||ids[i]===tan?-28:ids[i]===wee?-29:ids[i]===east||ids[i]===tower?-30:ids[i]===arts?-31:ids[i]%128;
  g.setAttribute('suite',new T.BufferAttribute(a,1))
 }
 // Forward glass uses the same scene probes as the solid facades. This
 // avoids a render pass per window. Thin glazing bars on the clock are
 // area-filtered here, including at angles where geometry was subpixel.
 function glass(m,origin=null){
  m.forceSinglePass=true;
  m.customProgramCacheKey=()=>origin?'clock-curtain-glass-1':'exterior-laminated-glass-1';
  m.onBeforeCompile=s=>{
   uniforms(s);
   Object.assign(s.uniforms,{campusRadius:{value:D.r},rainfall:rainAmount,snowfall:snowAmount});
   if(origin)s.uniforms.archCentre={value:origin};
   s.vertexShader='varying vec3 vSheet;\n'+s.vertexShader.replace('#include <project_vertex>',
    'vSheet=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
   const common=String.raw`
    varying vec3 vSheet;
    uniform vec3 archCentre;
    uniform float campusRadius,rainfall,snowfall;
    float rnd(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float noise2(vec2 p){
     vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
     return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);
    }
   `+definitions+windowProbe;
   const start=String.raw`
    vec3 dir=cameraPosition-vSheet;
    vec3 eye=normalize(dir),N=normalize(vNormal*mat3(viewMatrix));
    N=dot(N,eye)<0.?-N:N;
    float dist=length(dir),night=climateKey.z;
    float fresnel=pow(1.-clamp(dot(eye,N),.0,1.),3.);
    float nearView=1.-smoothstep(32.,climateKey.x<.5?114.:208.,dist);`;
   const shaft=String.raw`
    vec3 pt=vSheet-archCentre;
    vec2 xu=vec2(.886533,.462666);
    bool isSide=abs(dot(xu,N.xz))>.714;
    float along=isSide?dot(pt.xz,vec2(-xu.y,xu.x)):dot(pt.xz,xu);
    float y=pt.y;
    vec2 scale=vec2(.69417,1.22975);
    vec2 grid=vec2(along,y+.79)/scale;
    vec2 pixels=clamp(fwidth(grid),vec2(.0001),vec2(1.5));
    vec2 edge=abs(fract(grid+.5)-.5);
    vec2 cut=vec2(.026,.016);
    vec2 bars=(1.-smoothstep(cut*.45,cut+pixels*.62,edge))*min(vec2(1.),2.2*cut/pixels);
    float warp=rnd(floor(grid*vec2(.5,.5)))-.5;
    vec3 ray=reflect(-eye,normalize(N+vec3(N.z,.53,-N.x)*.012*warp));
    vec3 sky=streetReflection(vSheet,ray,N,nearView);
    vec3 base=mix(vec3(.036,.071,.069),vec3(.121,.162,.141),step(0.,along));
    float steel=max(bars.x,bars.y);
    vec3 paint=vec3(.034,.041,.052);
    vec3 panel=sky*vec3(.473,.532,.481)*(.736+.26*fresnel+.14*warp)+base*(.364-.236*night);
    outgoingLight=mix(panel,paint*(1.-.68*night),steel);
   `;
   const sheet=String.raw`
    vec2 gid=vec2(dot(vSheet.xz,vec2(.823,.568)),vSheet.y);
    float ripple=rnd(floor(gid*vec2(.5,.35)))-.5;
    vec3 ray=reflect(-eye,normalize(N+vec3(N.z,.372,-N.x)*.004*ripple));
    vec3 mirror=streetReflection(vSheet,ray,N,nearView);
    vec3 tint=mix(vec3(.53,.747,.883),diffuseColor.rgb,.253);
    vec3 surface=mirror*tint*(.824+.294*fresnel)+.059*diffuseColor.rgb*(1.-.87*night);
    outgoingLight=surface+outgoingLight*.062;
    float glassWeight=.558+.513*smoothstep(2.8,22.,dist);
    float attenuation=1.-.537*night;
    diffuseColor.a=clamp((diffuseColor.a*glassWeight+fresnel*.481+.08*rainfall)*attenuation,.047,.968);
   `;
   s.fragmentShader=s.fragmentShader.replace('void main() {',common+'\nvoid main() {')
    .replace('#include <opaque_fragment>',start+(origin?shaft:sheet)+'\n#include <opaque_fragment>')
  };
  return m
 }
 // A continuous curtain wall has no apartment grid. Trace the same street
 // and sky as the other panes, but keep the theatre curtain behind them.
 function theatre(m,polished=false,absorption=0){
  const surface=panel(m).onBeforeCompile;
  m.customProgramCacheKey=()=>polished==='valleyTower'?'valley-office-01':polished==='pane'?'campus-transparent-lantern-01':polished?'polished-campus-steel-01':'utown-auditorium-02';
  m.onBeforeCompile=s=>{
   surface(s);
   if(polished==='pane'){
    s.uniforms.paneTint={value:absorption};
    s.fragmentShader='uniform float paneTint;\n'+s.fragmentShader
   }
   s.fragmentShader=s.fragmentShader.replace('void main() {',glazing.replace('varying float suiteNumber;','float noise2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);}')+'\nvoid main() {')
    .replace('#include <opaque_fragment>',polished==='valleyTower'?String.raw`
     // The west faces have tall blue-green office lights between deep
     // spandrels. The return has stronger vertical caps. Keep the moving
     // sky/ground line in the reflection, independent of the blind pattern.
     vec3 eye=normalize(surfaceEye);
     vec3 N=surfaceN*sign(dot(eye,surfaceN));
     float west=1.-smoothstep(-.91,-.47,N.x);
     float edge=pow(1.-abs(dot(N,eye)),2.);
     vec2 cell=vMapUv*24.;
     // 1857 is the centre line of the gap. Keep the seed constant
     // across an individual pane on each of the eight vertical faces.
     float seed=step(1857.,vPlace.z)*47.+3.*floor(.5+N.x)+11.*floor(.5+N.z);
     float pane=rnd(floor(cell)+vec2(seed,13.));
     float bank=rnd(floor(cell*vec2(.34,1.))+vec2(47.,seed));
     vec3 bounce=reflect(-eye,normalize(N+vec3(-N.z,.642,N.x)*.019*(pane-.5)));
     vec3 sky=streetReflection(vPlace,bounce,N,nearView);
     float up=smoothstep(-.12,.145,bounce.y+.057*(pane-.5));
     float high=smoothstep(.647,.821,vMapUv.y+.074*(pane-.5));
     float glass=clamp(.24*up+.45*high+.41*edge+.073*rainfall,.086,.92);
     float sun=1.-max(rainfall,snowfall)*.36;
     vec3 haze=mix(vec3(.166,.424,.607),vec3(.575,.859,.99),up*.47+high*.44);
     vec3 sheen=sky*haze;
     vec3 enamel=vec3(.005,.037,.055)*mix(.72,1.15,pane);
     vec3 shade=diffuseColor.rgb*(.24+.139*pane+.201*up);
     float light=smoothstep(.56,.84,bank)*smoothstep(.074,.21,diffuseColor.g)*(.62+.52*pane);
     vec3 office=mix(vec3(.60,.844,.96),vec3(1.,.637,.283),step(.61,pane))*light;
     float blinds=.33+.6*west;
     vec3 inner=(shade*blinds+enamel)*sun*(1.-.94*evening)+office*evening*.593;
     outgoingLight=inner*(1.-.46*glass)+sheen*(.125+glass*.89)+outgoingLight*.028;
     #include <opaque_fragment>`:polished==='pane'?String.raw`
     vec3 eye=normalize(surfaceEye);
     vec3 N=surfaceN*sign(dot(eye,surfaceN));
     float edge=pow(1.-abs(dot(N,eye)),3.);
     float joint=rnd(floor(vec2(dot(vPlace.xz,vec2(.635,.147)),vPlace.y*.192)));
     vec3 bounce=reflect(-eye,normalize(N+vec3(N.z,.452,-N.x)*.006*(joint-.5)));
     vec3 mirror=streetReflection(vPlace,bounce,N,nearView);
     float fade=smoothstep(3.,18.,length(surfaceEye));
     vec3 cool=mix(vec3(.63,.827,.91),vec3(.761,.958,1.),joint);
     // Use the material's extra absorption on the street face. Looking
     // out through the glass from a reading desk stays nearly clear.
     float smoked=paneTint*fade*(1.-.71*evening);
     cool*=mix(vec3(1.),vec3(.652,1.065,1.139),smoothstep(.142,.256,paneTint)*fade);
     outgoingLight=mirror*cool*(.702+.158*edge)*max(.34,1.-2.48*smoked)+vec3(.013,.023,.03)*(.94-.82*evening);
     diffuseColor.a=clamp(.114+fade*.465+edge*.351+.12*rainfall-.332*evening+smoked,.087,.913);
     #include <opaque_fragment>`:polished?String.raw`
     vec3 eye=normalize(surfaceEye);
     vec3 lightRay=reflect(-eye,surfaceN);
     vec3 brightChrome=streetReflection(vPlace,lightRay,surfaceN,nearView);
     float haze=.06+.21*pow(1.-abs(dot(surfaceN,eye)),2.);
     outgoingLight=brightChrome*diffuseColor.rgb*1.24+outgoingLight*haze;
     #include <opaque_fragment>`:String.raw`
     vec3 eye=normalize(surfaceEye);
     vec3 N=surfaceN*sign(dot(eye,surfaceN));
     float oblique=pow(1.-abs(dot(eye,N)),2.);
     float panelID=floor(vMapUv.x*7.);
     float transom=floor(vMapUv.y*3.);
     float k=rnd(vec2(transom,panelID));
     vec3 tilt=normalize(N+.006*(k-.5)*vec3(N.z,1.,-N.x));
     vec3 mirror=streetReflection(vPlace,reflect(-eye,tilt),N,nearView);
     float h=vMapUv.y;
     float lamp=pow(max(0.,cos((vMapUv.x+.11)*9.26)),4.)*(.2+pow(max(0.,h),1.4)*1.76);
     float beams=.54+.46*smoothstep(.00,.049,abs(.5-h));
     vec3 interior=diffuseColor.rgb*beams*(.285+.91*evening+.125*climateKey.y);
     interior+=vec3(1.,.43,.12)*evening*evening*lamp*.55;
     vec3 cool=mix(vec3(.63,.82,.905),vec3(.844,.937,1.),k);
     vec3 warm=mix(vec3(.065,.085,.091),vec3(.021,.027,.035),evening);
     float fresnel=min(.945,.38+.411*oblique+.09*rainfall-.207*evening);
     outgoingLight=mix(warm+interior,mirror*cool*.84,fresnel)+outgoingLight*.034;
     #include <opaque_fragment>`)
  };
  return m
 }
 return {setup,refresh,dispose,retire(){field.value?.dispose();rooms.value?.dispose()},ground,coat,panel,address,theatre,glass}
})();
