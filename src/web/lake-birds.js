'use strict';
// Local +Z points toward the bill. Build the mantle, pinions, breast,
// flexible neck and bill once. Six swans share one draw, including
// their moving necks. No picture textures or per-frame scene nodes.
const LakeBirds=(()=>{
 const {sin,cos,abs,min,max}=Math;
 function profile(swan,drake,otter){
  const xyz=[],colour=[],ids=[],parts=[],paint=new T.Color();
  function joint(y=0){
   parts.push({from:xyz.length/3,y})
  }
  function ring(n,x,y,z,w,h,hex,connect,crown=false){
   const a=xyz.length/3;
   paint.setHex(hex);
   for(let i=0;i<n;i++){
    const t=2*PI*i/n,u=cos(t),v=sin(t);
    xyz.push(x+w*u,y+(crown?0:h*v),z+(crown?-h*v:0));
    const k=.88+.12*cos(2*t+.58*z);
    colour.push(paint.r*k,paint.g*k,paint.b*k);
    if(connect){
     const b=a+i,c=a+(i+1)%n;
     ids.push(b-n,c-n,b,c-n,c,b)
    }
   }
  }
  function loft(x,rows,n=12){
   const mid=(i,k)=>{
    const a=rows[max(0,i-2)][k],b=rows[i-1][k],c=rows[i][k],d=rows[min(rows.length-1,i+1)][k];
    return clamp((9*(b+c)-a-d)/16,min(b,c),max(b,c))
   };
   for(let i=0;i<rows.length;i++){
    const [z,y,w,h,c]=rows[i];
    if(i&&n>=10&&z-rows[i-1][0]>.021)ring(n,x,mid(i,1),mid(i,0),mid(i,2),mid(i,3),
     paint.setHex(rows[i-1][4]).lerp(new T.Color(c),.5).getHex(),true);
    ring(n,x,y,z,w,h,c,i>0)
   }
  }
  function iris(k,x,y,z,c){
   const r=swan?.0098:.007;
   loft(x*k,[[z-r,y,.0005,.0005,c],[z,y,r,r,c],[z+r,y,.0005,.0005,c]],7);
   loft((x+r*.74)*k,[[z-r*.65,y,.001,.001,0x100908],[z,y,r*.43,r*.74,0x120b09],
    [z+r*.65,y,.001,.001,0x160d0b]],6)
  }
  let y=0,neck=[];
  if(otter)otterForm(joint,loft);
  else bird();
  function bird(){
   joint();
   if(swan){
    loft(0,[[-.628,.155,.008,.008,0x161b21],[-.538,.138,.084,.034,0x22212b],
     [-.441,.126,.133,.07,0x2a2b32],[-.338,.103,.169,.123,0x343439],
     [-.185,.091,.192,.161,0x3d3c40],[.034,.083,.209,.162,0x353539],
     [.213,.084,.169,.155,0x2c2c31],[.329,.094,.122,.111,0x393639],
     [.396,.107,.067,.077,0x272729],[.42,.086,.007,.01,0x18191c]],16);
    for(const k of [-1,1]){
     loft(k*.116,[[-.5,.166,.009,.009,0x201c1f],[-.388,.187,.048,.055,0x292831],
      [-.29,.185,.073,.078,0x37343a],[-.13,.169,.095,.106,0x4a4746],
      [.024,.15,.091,.091,0x454140],[.195,.132,.048,.057,0x333030],[.245,.146,.006,.008,0x26242a]]);
     // Rolled scapulars stand proud of the mantle. The outer edge of
     // each plume catches a little more light than the overlapping one.
     for(let j=0;j<8;j++){
      const row=j%4,x=(.048+row*.044)*k,y=.215-.009*row+.027*(j<4);
      const z=-.34+.035*row+(j>3?.127:0)+.012*sin(9*j+k);
      const h=j<4?.071-.004*row:.018;
      loft(x,[[z-.046,y+.027+h,.004,.003,0x77716a],[z-.033,y+.01+h,.019,.01,0x535158],
       [z+.018,y-.008+h*.54,.033,.027,0x2c2b33],[z+.093,y-.014,.038,.028,0x39383f],
       [z+.242,y-.043,.008,.012,0x3c393d]],7)
     }
    }
   }else{
    const chest=drake?0x813c2b:0x9a7443;
    loft(0,[[-.349,.119,.005,.004,0x1f2427],[-.295,.103,.047,.013,0xf3e5c7],
     [-.211,.061,.093,.052,0x2d2e29],[-.136,.052,.11,.091,0x6f695e],
     [.031,.048,.126,.108,drake?0xb8b3aa:0x90704e],[.136,.067,.105,.096,chest],
     [.216,.062,.078,.077,chest],[.244,.075,.004,.004,0x7d5032]]);
    for(const k of [-1,1]){
     loft(k*.079,[[-.275,.11,.004,.004,0x372721],[-.161,.098,.033,.048,0x4e483b],
      [-.126,.093,.047,.063,0xf9f6e9],[-.111,.092,.049,.064,0x31458f],
      [-.062,.088,.053,.069,0x262e60],[-.051,.09,.053,.07,0xe4dbc4],
      [.02,.094,.052,.074,drake?0x928877:0x7f6647],[.119,.091,.016,.021,0x6e4a33]],9);
     for(let j=0;j<5;j++){
      const z=-.19+j*.042,y=.123+.017*sin(j*.81);
      loft(k*.093,[[z-.044,y-.011,.012,.005,0xb6a27b],[z+.006,y,.038,.021,0x67513a],
       [z+.06,y-.012,.012,.012,0x554a39]],6)
     }
    }
   }
   neck=swan?[
    [.105,.058,.61,0x28292e],[.086,.075,.715,0x272833],[.064,.073,.555,0x353338],
    [.054,.083,.299,0x3d3b3f],[.049,.081,-.038,0x343337],[.046,.076,-.242,0x333439],
    [.043,.071,-.29,0x2e2e32],[.04,.063,-.113,0x26262e],[.041,.051,.327,0x27292d],
    [.046,.045,.743,0x232325],[.044,.042,1.256,0x221f24]]:
    [[.07,.041,.18,0x773522],[.051,.017,.125,drake?0xffffff:0x896338],
     [.05,.029,.075,drake?0x0a3e37:0xb4966a],[.051,.03,.34,drake?0x0e5a42:0x815f36],
     [.043,.03,.74,drake?0x124331:0xa58c66]];
   for(let j=0;j<neck.length;j++){
    const [r,h,a,c]=neck[j];
    joint(y);ring(11,0,y,0,r,r,c,j>0,true);y+=h
   }
   joint(y);ring(11,0,y,0,.038,.036,neck[neck.length-1][3],true,true);
   joint(y);
   if(swan){
    loft(0,[[-.073,y-.022,.005,.005,0x1b1d22],[-.056,y,.045,.05,0x27282e],
     [-.012,y+.013,.058,.066,0x353437],[.045,y+.01,.051,.053,0x242326],
     [.08,y-.003,.034,.033,0x241e24],[.095,y-.012,.014,.014,0x1c1c23]]);
    loft(0,[[.042,y-.022,.028,.015,0x8d1715],[.072,y-.004,.037,.028,0xd32428],
     [.117,y-.019,.028,.018,0xff3736],[.141,y-.026,.025,.015,0xe53435],
     [.143,y-.027,.024,.015,0xfff1e5],[.162,y-.032,.022,.014,0xf8edf1],
     [.164,y-.033,.022,.014,0xda2835],[.18,y-.04,.008,.005,0x731a23]],10);
    for(const k of [-1,1])iris(k,.048,y+.015,.043,0xbf522e)
   }else{
    const c=drake?0x164733:0x885e38,b=drake?0xe6ae23:0xaf6336;
    loft(0,[[-.068,y,.007,.008,c],[-.046,y+.009,.045,.046,c],
     [.002,y+.014,.054,.051,drake?0x175e43:0x875938],[.051,y+.001,.041,.039,c],[.077,y-.004,.009,.012,0x594127]]);
    loft(0,[[.04,y-.009,.022,.017,b],[.067,y-.01,.028,.014,b],
     [.111,y-.018,.03,.01,b],[.128,y-.019,.022,.008,b],[.132,y-.02,.006,.004,0x392c20]],9);
    for(const k of [-1,1])iris(k,.044,y+.014,.031,0x6d4d37)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setIndex(ids);g.computeVertexNormals();
  const n=g.attributes.normal.array,coat=[];
  for(let i=0;i<parts.length;i++){
   const p=parts[i];p.end=parts[i+1]?.from??xyz.length/3;
   for(let j=p.from;j<p.end;j++){
    const s=swan?1:1.77;
    coat.push(xyz[j*3]*s,(xyz[j*3+1]-(i===parts.length-1?y:0))*s,xyz[j*3+2]*s,otter?3:i===0?0:i===parts.length-1?2:1);
    xyz[3*j+1]-=p.y
   }
  }
  return {parts,neck,ids,n,coat,otter,v:new Float32Array(xyz),colour,swan}
 }
 // A low silhouette above the lake. Separate skull and spine let
 // the animal look around while the tail steers through the water.
 function otterForm(joint,loft){
  const umber=0x513f34,wet=0x3f362e,ash=0x736351,sand=0xa89273;
  joint();
  loft(0,[[-.737,-.013,.008,.005,wet],[-.645,-.006,.026,.013,umber],
   [-.467,-.031,.046,.034,wet],[-.393,-.043,.055,.051,wet],
   [-.29,-.036,.076,.069,umber],[-.167,-.023,.098,.101,0x514336],
   [-.078,-.016,.103,.11,0x5c4c40],[.087,-.025,.105,.103,0x61544a],
   [.186,-.006,.089,.084,0x6a5849],[.239,.027,.074,.073,0x7a6353],
   [.283,.023,.043,.047,0x877262],[.296,.025,.01,.006,wet]],18);
  for(const k of [-1,1]){
   loft(k*.084,[[-.391,-.052,.012,.007,wet],[-.35,-.053,.022,.016,wet],
    [-.24,-.045,.032,.043,0x594837],[-.196,-.035,.011,.011,wet]],9);
   loft(k*.098,[[-.045,-.081,.015,.012,umber],[.04,-.061,.032,.031,wet],
    [.134,-.044,.036,.048,0x574536],[.155,-.042,.007,.009,wet]],9)
  }
  joint();
  loft(0,[[-.112,-.035,.025,.029,wet],[-.073,-.022,.069,.064,ash],
   [-.021,.003,.081,.074,0x6b5d52],[.018,.003,.082,.068,0x605244],
   [.056,.001,.069,.054,ash],[.091,-.014,.052,.042,0x8a755d],
   [.126,-.015,.035,.028,0xa18c74],[.136,-.012,.004,.004,0x513d31]],16);
  loft(0,[[-.059,-.051,.021,.014,0x867667],[.002,-.041,.065,.038,0xcdbc9d],
   [.079,-.034,.054,.029,0xd4c3a5],[.114,-.036,.025,.012,0x937962]],12);
  loft(0,[[.103,.003,.014,.009,wet],[.12,.002,.026,.013,0x25211f],
   [.132,.005,.022,.012,0x272321],[.138,.001,.014,.007,0x322b28]],10);
  for(const k of [-1,1]){
   loft(k*.074,[[-.046,.021,.004,.01,0x594333],[-.029,.029,.016,.022,ash],
    [-.016,.029,.014,.02,0x7d6953],[-.011,.03,.011,.013,0x31241b]],9);
   loft(k*.045,[[.054,.026,.008,.004,umber],[.065,.027,.011,.011,0x261d19],
    [.074,.028,.008,.009,0x0e0e11],[.079,.028,.003,.004,wet]],10);
   loft(k*.043,[[.075,.032,.002,.002,0xe7f5f9],[.078,.032,.001,.001,0xd5e6f0]],6);
   loft(k*.028,[[.069,-.016,.02,.016,sand],[.101,-.016,.025,.021,0xcab596],
    [.127,-.014,.015,.014,0xb19575],[.131,-.012,.007,.005,0x605146]],9)
  }
 }
 function otterPose(a,t,pos,normal,base){
  const {parts,n,v}=a.form,s=a.size;
  const beat=t*3.95+a.seed,cycle=t*.587+.24*a.seed;
  const dive=T.MathUtils.smoothstep(sin(cycle),.681,.962);
  const rise=T.MathUtils.smoothstep(cos(cycle*1.66+.229),.54,.992)*(1-dive);
  a.wake=1-dive*.79;
  const lift=s*(.011*cos(beat)-.299*dive);
  for(let j=0;j<2;j++){
   const part=parts[j],A=a.yaw+(j?.37*sin(.739*beat)*(.38+rise):0);
   const U=cos(A),V=sin(A),e=.266*rise-.55*dive;
   const lean=j?-.34*rise+.55*dive+.091*sin(cycle*6.117):-.26*rise+.3*dive;
   const c=cos(lean),f=sin(lean);
   const x=a.x+(j?.229*sin(a.yaw)*s:0),y=a.y+lift+(j?s*(.056+e*.252+.009*sin(beat)):0);
   const z=a.z+(j?.229*cos(a.yaw)*s:0);
   for(let b=part.from*3;b<part.end*3;b+=3){
    const k=base+b,z0=v[b+2];
    const tail=j?0:max(0,-z0-.075);
    const thrust=tail*tail*.34;
    const X=v[b]+thrust*sin(beat+z0*7.),Y=v[b+1]+thrust*.567*cos(beat+z0*6.12);
    const Z=Y*f+z0*c;
    pos[k]=x+s*(X*U+Z*V);pos[k+1]=y+s*(Y*c-z0*f);pos[k+2]=z+s*(Z*U-X*V);
    const u=n[b],h=n[b+1],w=n[b+2],r=h*f+w*c;
    normal[k]=u*U+r*V;normal[k+1]=h*c-w*f;normal[k+2]=r*U-u*V
   }
  }
 }
 // All rows in a pair travel on the same ellipse with a fixed phase delay.
 // This keeps the distance to either bank and between the birds bounded
 // even if the tab sleeps and the animation clock jumps.
 function routes(k){
  switch(k){
   case 'nwpu':return [
    [-207,619.4,9.71,4.46,.082,2.76,2],
    [-146,741.38,4.36,4.84,.156,.38,2],
    [-169,652,16.57,8.76,-.057,4.62,2]];
   case 'ntu':return [[201.25,395.74,6.26,3.63,.167,2.92,3]];
   case 'seu':return [
    [-334.8,-112.83,4.23,2.55,.132,1.57,2],
    [-330,-96.57,5.74,3.5,-.104,2.62,3],
    [-350.34,-74.62,2.76,4.54,.137,.55,2]];
   default:return null
  }
 }
 function locate(a,t){
  const [x,z,w,h,rate,start]=a.route;
  const wave=rate*t*2.34+start;
  const angle=t*rate+start+a.delay+.21*sin(wave);
  const u=cos(angle),v=sin(angle),d=rate*(1+.4914*cos(wave));
  const U=x+w*u,V=z+h*v;
  a.speed=Math.hypot(w*v,h*u)*abs(d);
  a.yaw=Math.atan2(-w*v*d,h*u*d)-(a.form.swan?NWPU.angle:0);
  if(a.form.swan){
   NWPU.project(a,U,V);a.y=Qixiang.level
  }else{
   a.x=U;a.z=V;a.y=a.form.otter?11.92:height(U,V)+.052
  }
 }
 // Transform each contiguous ring directly, including normals. The moving
 // axis follows the tangent of the neck, so the head can reach the water
 // without squashing the bird's throat or disconnecting at the shoulders.
 function pose(a,t,positions,normals,base){
  if(a.form.otter){otterPose(a,t,positions,normals,base);return}
  const {parts,neck,n,v,swan}=a.form;
  const time=t*(swan?1:1.24)+a.seed;
  const dip=T.MathUtils.smoothstep(sin(time*.354+1.46*sin(time*.112)),.756,.997);
  const ripple=sin(time*2.96),look=sin(1.019*time)+.61*sin(.79*time);
  const turn=a.yaw+look*(1-.61*dip)*.141;
  const yaw=turn+.23*sin(.643*time+.218);
  const scale=a.size;
  let x=a.x,y=a.y+scale*(swan?.009:.005)*ripple,z=a.z;
  for(let j=0;j<parts.length;j++){
   let h=a.yaw,angle=.019*ripple-.031*dip;
   const row=neck[j-1];
   if(row){
    const q=(j-1)/neck.length;
    const low=swan?1.062+1.16*q+.208*sin(PI*q*2.9):.93+1.53*q;
    h=turn;
    angle=lerp(row[2]+(.076*sin(.85*time-q)*sin(PI*q*2)+.062*cos(q+time*1.32)),low,dip);
   }else if(j&&j<parts.length-1){
    h=turn;angle=1.12+.672*dip
   }else if(j){
    h=yaw;angle=lerp(swan?.216+.071*look:.075+.056*look,swan?.878:1.19,dip)
   }
   const U=cos(h),V=sin(h),c=cos(angle),s=sin(angle);
   const p=parts[j];
   for(let k=p.from*3;k<p.end*3;k+=3){
    let i=base+k;
    const X=v[k],Y=v[k+1],Z=v[k+2],f=Y*s+Z*c;
    positions[i  ]=x+scale*(X*U+f*V);
    positions[i+1]=y+scale*(Y*c-Z*s);
    positions[i+2]=z+scale*(f*U-X*V);
    const u=n[k],b=n[k+1],w=n[k+2],r=b*s+w*c;
    normals[i  ]=u*U+r*V;
    normals[i+1]=b*c-w*s;
    normals[i+2]=r*U-u*V
   }
   if(!j){
    x+=scale*V*(swan?.276:.145);
    y+=scale*(swan?.139:.103);
    z+=scale*U*(swan?.276:.145)
   }else if(row){
    const step=row[1]*scale;
    const d=step*s;
    x+=V*d;y+=step*c;z+=U*d
   }
  }
 }
 // The feather field is anchored to the bind pose. Surface motion
 // never slides the little scalloped highlights across a swimming bird.
 function mantle(){
  const m=new T.MeshLambertMaterial({vertexColors:true});
  m.onBeforeCompile=s=>{
   s.vertexShader='attribute vec4 plumage;varying vec4 pinion;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\npinion=plumage;');
   s.fragmentShader='varying vec4 pinion;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 coat=pinion.xyz;
    vec2 pattern=vec2(-coat.z-.32*coat.y,coat.y-.37*abs(coat.x))*vec2(15.,31.);
    float cap=step(.49,pinion.w);
    float face=step(1.45,pinion.w);
    pattern=mix(pattern,vec2(coat.y*54.,coat.x*63.),cap);
    float w=max(fwidth(pattern.x),fwidth(pattern.y));
    float clarity=1.-smoothstep(.18,1.37,w);
    float v=floor(pattern.y),r=fract(pattern.y)-.5;
    float u=pattern.x+v*.47+.062*sin(39.*coat.z);
    float t=fract(u+.72*r*r);
    float rim=smoothstep(.71,.938,t)*(1.-smoothstep(.938,1.,t));
    float grain=sin(8.25*pattern.y+4.16*t+1.69*sin(u*1.78))*sin(4.73*pattern.x-.99*r);
    float vane=(.356*rim-.113*smoothstep(.0,.14,t)+.092*grain)*clarity;
    float bright=step(.36,diffuseColor.g);
    float pelt=step(2.5,pinion.w);
    vec3 strands=fract(coat.xyz*vec3(42.75,181.2,26.81));
    strands+=dot(strands,strands.zxy+23.17);
    float fur=2.*fract((strands.x+strands.z)*strands.y)-1.;
    diffuseColor.rgb*=1.+(1.-face)*vane+pelt*.129*fur*clarity;
    diffuseColor.rgb+=vec3(.017,.017,.022)*rim*clarity*(1.-cap)*(1.-bright);
    diffuseColor.rgb+=vec3(.0045,.0047,.0049)*(1.-face);
   `).replace('#include <opaque_fragment>',`
    float soft=1.-max(dot(normal,normalize(vViewPosition)),.0);
    float pearl=soft*soft*(.027+.089*soft);
    outgoingLight+=vec3(.836,.955,1.)*pearl*mix(1.,.59,face);
    #include <opaque_fragment>
   `)
  };
  return m
 }
 function foam(count){
  const g=new T.BufferGeometry(),uv=[],ids=[];
  for(let i=0;i<count;i++){
   const j=i*4;
   uv.push(-1.46,-3.05,1.46,-3.05,1.46,.81,-1.46,.81);
   ids.push(j,j+2,j+1,j,j+3,j+2)
  }
  g.setIndex(ids);
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(count*12),3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('speed',new T.BufferAttribute(new Float32Array(count*4),1).setUsage(T.DynamicDrawUsage));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,
   polygonOffsetFactor:-.62,polygonOffsetUnits:-1.5,
   uniforms:{seconds:phase,evening:night},
   vertexShader:`
   varying vec2 v;
   varying float power;
   attribute float speed;
   void main(){
    v=uv;power=speed;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
   fragmentShader:`
   varying vec2 v;
   varying float power;
   uniform float seconds,evening;
   void main(){
    float d=length(v*vec2(3.62,2.12));
    float contact=1.-smoothstep(.57,1.56,d);
    float a=abs(v.x),t=.21-v.y;
    float f=t*.333+.197+.023*sin(10.*t+seconds*3.3+v.x*3.);
    float w=abs(f-a);
    float edge=max(fwidth(w),.013);
    float rings=length(vec2(a,v.y-.12)*vec2(1.1,.84));
    float v1=(1.-smoothstep(.011,.036+edge,w))+
       .456*(1.-smoothstep(.003,.026+edge,abs(w-.101)));
    v1*=smoothstep(-.11,.117,t)*(1.-smoothstep(.52,3.17,t));
    float mote=.43+.27*sin(18.*rings-seconds*4.54+v.x)+.164*sin(39.*t+8.1*seconds-17.6*v.x);
    float bow=(1.-smoothstep(.009,.056+edge,abs(rings-.269)))*smoothstep(-.18,.15,v.y);
    float gleam=(v1*max(.06,mote)+bow*(.63+.158*sin(36.*v.x+4.37*seconds)))*(.33+.43*power);
    float alpha=contact*.74+gleam;
    vec3 hue=vec3(.652,.813,.865)*mix(1.,.195,evening);
    gl_FragColor=vec4(mix(vec3(.013,.021,.027),hue,gleam/max(.001,alpha)),min(.59,alpha*.556)*smoothstep(0.,.23,power));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});
  const o=new T.Mesh(g,m);
  o.renderOrder=32;o.userData.rippleReach=0;o.userData.waterFade=-1;
  return o
 }
 function build(){
  const rows=routes(D.k);
  if(!rows)return;
  const swan=D.k==='nwpu',otter=D.k==='ntu';
  const templates=[profile(swan,true,otter),swan||otter?null:profile(false,false,false)];
  const order=[],tint=[],coats=[],flock=[];
  let length=0;
  for(const route of rows){
   for(let i=0;i<route[6];i++){
    const form=templates[swan||otter?0:i%2],seed=(flock.length+.55)*7.37;
    const a={route,delay:i*(swan?.614:.57),seed,size:(i%2?.952:1.028)+.041*cos(seed),form,base:length};
    if(otter)a.size=[1,.847,.753][i];
    locate(a,0);flock.push(a);
    for(const j of form.ids)order.push(j+length/3);
    tint.push(...form.colour);coats.push(...form.coat);length+=form.v.length
   }
  }
  const g=new T.BufferGeometry();
  g.setIndex(order);g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  for(const key of ['position','normal'])g.setAttribute(key,new T.BufferAttribute(new Float32Array(length),3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('plumage',new T.Float32BufferAttribute(coats,4));
  const group=new T.Mesh(g,mantle());
  const wake=foam(flock.length);
  group.name=swan?'启翔湖 · 黑天鹅':otter?'南洋湖 · 水獭':'九曲桥 · 野鸭';wake.name=group.name+' · 水痕';
  const centre=new V();
  for(const a of flock){centre.x+=a.x;centre.y+=a.y;centre.z+=a.z}
  centre.divideScalar(flock.length);
  for(const o of [group,wake]){
   o.userData.transient=true;o.visible=o.frustumCulled=false;
   o.geometry.boundingSphere=new T.Sphere(centre,137);
   world.add(o)
  }
  group.receiveShadow=true;
  world.userData.birds={group,wake,centre,flock,swan}
 }
 function step(p,t=phase.value){
  const state=world.userData.birds;
  if(!state)return;
  const {group,wake,centre,flock,swan}=state;
  const range=swan?239:115;
  if(centre.distanceToSquared(p)>range*range){
   group.visible=wake.visible=false;return
  }
  group.visible=wake.visible=true;
  const g=group.geometry.attributes;
  const {position,uv,speed}=wake.geometry.attributes;
  for(let j=0;j<flock.length;j++){
   const a=flock[j];
   locate(a,t);pose(a,t,g.position.array,g.normal.array,a.base);
   const u=cos(a.yaw),v=sin(a.yaw),s=a.size*(swan?1:a.form.otter?.779:.617);
   for(let i=4*j;i<4*j+4;i++){
    const x=uv.getX(i)*s,z=uv.getY(i)*s;
    position.setXYZ(i,a.x+x*u+z*v,a.y+.008,a.z+z*u-x*v);
    speed.setX(i,min(1.18,a.speed/s)*(a.wake??1))
   }
  }
  g.position.needsUpdate=g.normal.needsUpdate=position.needsUpdate=speed.needsUpdate=true
 }
 return {build,step}
})();
