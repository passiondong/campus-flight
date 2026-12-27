'use strict';
// Self-guided tour, CDE 2025, pp. 82–113. Dimensions inferred from the
// outlines and the tour photographs. Only public galleries have circulation.
// The two paths meet on the E2A gallery and again outside Pitstop@CDE.
const DesignLink=(()=>{
 const terrace=1.584,L1=3.478,L2=7.612,H=4.187;
 const white=0xf0efe9,silver=0x9eabae,ink=0x19334a,teal=0x477b70,red=0xb53527,
  black=0x252e34,pewter=0x596769,orange=0xe7a121,stone=0xd1cdc2,dark=0x424952;
 function info(w,n,title,levels,top){
  const b=w.b,base=b.y-b.h;
  b.n=n;b.zh=title;b.l=levels;b.y=top+w.base;b.h=b.y-base;
  b.sourceUrl='https://cde.nus.edu.sg/wp-content/uploads/2025/08/CDE-Self-Guided-Tour-Booklet-5-August-2025.pdf';
  b.sourceLabel='NUS CDE 2025 导览及地图轮廓。公共通道按游戏尺度衔接，层高和室内为估算';
  b.method='Mapped outline and CDE tour photographs. Upper floors, unpictured areas and connections are interpreted for play.'
 }
 function flags(c,W,Y,k){
  const words=['Community','Inspire','Explore','Design','Create'];
  const bg=['#f1a936','#f87a32','#1979a8','#65b744','#148ad5'][k];
  c.fillStyle='#143056';c.fillRect(-2,-2,W+4,Y+4);
  c.fillStyle=bg;c.fillRect(-2,Y*.176,W+4,Y*.672);
  const p=(color,...v)=>{
   c.fillStyle=color;c.beginPath();c.moveTo(...v.shift());
   for(let a of v)c.lineTo(...a);c.closePath();c.fill()
  };
  for(let j=0;j<2;j++){
   c.save();c.translate(0,j?Y:0);if(j)c.scale(1,-1);
   p('#f9ab2f',[-2,35],[W,19],[W,50],[-2,77]);
   p(k%2?'#698c90':'#156990',[W,37],[W,149],[-2,197],[-2,101]);
   p('#fff4dd',[-2,99],[W,81],[W,95],[-2,111]);
   p(bg,[-2,162],[W,231],[W,264],[-2,208]);
   p('#315580',[W,81],[W,158],[-2,99],[-2,64]);
   c.strokeStyle='#e2f3f5';c.lineWidth=2.1;
   for(let i=0;i<6;i++){c.beginPath();c.ellipse(W*.474,125,25+i*13,42+i*3,k*.31+j*.83,0,tau);c.stroke()}
   c.restore()
  }
  c.translate(W*.498,Y*.476);c.rotate(PI/2);
  c.fillStyle='white';c.font='bold 86px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(words[k],0,0,Y*.512)
 }
 function meshScreen(q){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.41,metalness:.312,opacity:.447,transparent:true,depthWrite:false});
  mat.customProgramCacheKey=()=> 'e2a-brise-soleil';
  mat.onBeforeCompile=s=>{
   s.uniforms.skyD=StreetFX.skyView;s.uniforms.darkD=Venues.night;
   s.vertexShader='varying vec2 stD;varying vec3 eyeD;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstD=uv;eyeD=position-cameraPosition;');
   s.fragmentShader='varying vec2 stD; varying vec3 eyeD;uniform sampler2D skyD;uniform float darkD;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=normalize(eyeD);
    vec3 nn=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 rr=reflect(ray,nn);
    vec3 sky=texture2D(skyD,vec2(.511+atan(rr.z,rr.x)*.159155,clamp(rr.y,0.,1.)*.53)).rgb;
    vec2 p=stD*vec2(57.,72.);
    vec2 aa=fwidth(p);
    vec2 dotUV=abs(fract(p)-.5);
    float dotMask=(1.-smoothstep(.25,.65,max(aa.x,aa.y)))*(.5-smoothstep(.226,.39,length(dotUV)));
    float graze=pow(1.-abs(dot(nn,ray)),2.);
    outgoingLight+=vec3(.172,.296,.239)*(.116+.533*graze)+sky*vec3(.151,.233,.221)*(1.-darkD);
    diffuseColor.a=clamp(diffuseColor.a+.577*dotMask+.197*graze,.0,.92);
    #include <opaque_fragment>
   `)
  };
  const o=q.build(mat,false,false);o.name='E2A · expanded metal screens';o.renderOrder=3
 }
 function atrium(w,r,front,top){
  const l=-15.462,h=-6.437,u=30.851,v=37.426;
  const edge=[[l,u],[l,v],[h,v],[h,u]];
  const ext=[[l-1.9,u-1.934],[l-1.9,v+2.553],[h+2.043,v+2.553],[h+2.043,u-1.934]];
  const glow=0xffd022,blue=0x4285b5;
  for(let j=0;j<4;j++){
   const k=(j+1)%4;
   const panel=[front[j],front[k],edge[k],edge[j]];
   // Four trapezoids leave a single opening through every storey.
   const bed=q=>{w.mass(q,L2-.694,.369,0,0xe8e7e1,0xc2c0bb);w.cap(q,L2-.708,0xf5f3f0)};
   if(j===2){
    // Open the slab around the lift well, following the east taper.
    const [A,B,C,D]=panel,X=z=>A[0]+(B[0]-A[0])*((z-A[1])/(B[1]-A[1]));
    const a=34.186,b=37.176;
    bed([A,[X(b),b],[h,b],D]);bed([[X(a),a],B,C,[h,a]]);
    bed([[-1.692,b],[X(b),b],[X(a),a],[-1.692,a]]);
    bed([[h,b],[-4.923,b],[-4.923,a],[h,a]])
   }else bed(panel);
   const wing=[front[j],front[k],ext[k],ext[j]];
   w.mass(wing,L2+H-.227,2*H+.263,0,0xeae9e4,0x9da5a8);
   const skylight=[ext[j],ext[k],edge[k],edge[j]];
   w.mass(skylight,top-.227,.365,0,white,0xb6bbb9)
  }
  // Keep all floor joins on the same datum. There are two actual
  // openings at the ends of the yellow diagonal on L2.
  const apron=(x0,x1,z0,z1)=>{
   r.floor((x0+x1)*.5,(z0+z1)*.5,x1-x0,z1-z0,L2,.446,0xc9c6be,'lobbytile');
   r.panel((x0+x1)*.5,(z0+z1)*.5,x1-x0,z1-z0,L2+H-.426,.19,0xe7e3db,'soffit')
  };
  apron(-22.145,l,28.982,44.971);
  apron(h,-4.923,28.982,44.971);
  apron(-4.923,-1.692,28.982,34.186);
  apron(-4.923,-1.692,37.176,44.971);
  apron(-1.692,3.889,28.982,44.971);
  apron(l,h,28.982,u);
  apron(l,h,v,44.971);
  r.wall((h+l)/2,29.134,h-l+.874,.28,L2,3.817,blue);
  for(let j=0;j<4;j++){
   const [x,z]=ext[j],[X,Z]=ext[(j+1)%4];
   let az=Math.atan2(Z-z,X-x),len=Math.hypot(X-x,Z-z);
   for(let k=1;k<=2;k++){
    const y=L2+k*H;
    r.box((x+X)*.5,y+1.84,(z+Z)*.5,len,3.795,.228,blue,-az);
    for(let i=0;i<4;i++){
     let p=(i+.5)/4,a=lerp(x,X,p),b=lerp(z,Z,p);
     r.box(a,y+1.613,b,len/4-.58,.911,.25,0x2b434d,-az);
     r.box(a,y+1.616,b,.048,.924,.267,0x678598,-az)
    }
   }
  }
  const rail=(x,z,X,Z,y)=>{
   const len=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x);
   if(len<.09)return;
   r.box((x+X)*.5,y+.124,(z+Z)*.5,len,.249,.122,0xe2e3df,-a);
   r.box((x+X)*.5,y+1.074,(z+Z)*.5,len,.074,.106,0x949998,-a);
   r.part('glass',(x+X)*.5,y+.651,(z+Z)*.5,len,.872,.061,0xe7ede6,-a);
   let n=Math.ceil(len/.172);
   for(let i=0;i<=n;i++)
    r.box(lerp(x,X,i/n),y+.613,lerp(z,Z,i/n),.033,.884,.042,i%5?0xb8c0bd:0x767f83,-a);
   if(y===L2)r.hit((x+X)*.5,y,(z+Z)*.5,len,1.103,.158,false,a)
  };
  for(let k=0;k<3;k++){
   let y=L2+H*k;
   for(let j=0;j<4;j++){
    const [x,z]=edge[j],[X,Z]=edge[(j+1)%4];
    let len=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x);
    const area=[edge[j],edge[(j+1)%4],ext[(j+1)%4],ext[j]];
    if(k){
     w.mass(area,y-.493,.498,0,white,0xd2d3cd);
     w.cap(area,y-.51,0xe4e2dc)
    }
    r.box((x+X)*.5,y-.329,(z+Z)*.5,len,.634,.184,0xffffff,-a);
    if(k===0&&j===1)rail(l,v,-9.392,v,y);
    else if(k===0&&j===3)rail(-12.502,u,h,u,y);
    else rail(x,z,X,Z,y)
   }
  }
  // In plan the beams run from corner to corner, leaving a clear
  // triangle of daylight on either side when viewed from the stairs.
  function crossing(first,z,last,Z,width,y,open){
   const len=Math.hypot(last-first,Z-z),a=Math.atan2(Z-z,last-first),x=(first+last)/2,v=(z+Z)/2;
   r.part('tile',x,y-.164,v,len+.542,.331,width,0xd9d3c5,-a);
   r.box(x,y-.392,v,len+.439,.144,width+.023,white,-a);
   if(open)r.hit(x,y-.448,v,len+.839,.45,width,true,a);
   for(let j of [-1,1]){
    const X=x-Math.sin(a)*width*.48*j,V=v+Math.cos(a)*width*.48*j;
    r.box(X,y+.349,V,len+.066,1.623,.137,glow,-a);
    r.box(X,y+1.191,V,len+.094,.072,.162,0xf3c110,-a);
    if(open)r.hit(X,y-.277,V,len+.033,1.478,.138,false,a)
   }
  }
  crossing(-14.093,u,-7.806,v,1.896,L2,true);
  // The upper bridge uses the opposite diagonal.
  crossing(-14.122,v,-7.793,u,1.837,L2+H,false);
  const glass=new Batch(),sill=top+.317;
  for(let j=0;j<7;j++){
   const x=lerp(l-.183,h+.183,j/6);
   r.beam([x,sill,u-.296],[x,sill+.533,(u+v)/2],.106,white);
   r.beam([x,sill+.533,(u+v)/2],[x,sill,v+.296],.106,white);
   if(j===6)break;
   for(let k of [-1,1]){
    const x2=x+(h-l+.366)/6,z=(u+v)*.5,Z=z+k*((v-u)/2+.296);
    glass.quad(w.v(x,sill+.57,z),w.v(x2,sill+.57,z),w.v(x2,sill+.039,Z),w.v(x,sill+.039,Z),0x90c0ce);
    r.beam([x,sill+.467,z],[x2,sill-.092,Z],.067,white)
   }
  }
  glassPanelMesh(glass,'EDIC · atrium roof',.286);
  for(let z of [u-.296,(u+v)/2,v+.296])r.box((l+h)*.5,sill+(z>u&&z<v?.51:0),z,h-l+.476,.145,.132,white);
  r.deck=L1;
  for(let x of [-14.471,-7.619])for(let z of [32.375,35.986]){
   r.desk(x,z,2.251,.883,.764,0xf6efdc);r.hit(x,L1,z,2.283,.781,2.131);
   for(let dx of [-.524,.524])for(let j of [-1,1])r.chair(x+dx,z+j*.822,j<0?0:PI,0xd9622d)
  }
  r.deck=terrace;
  r.buttonSign('E2A    /    EDIC','THE    ATRIUM     •     01',-10.992,L1+1.89,29.927,3.074,.565)
 }
 function facade(w,r){
  const front=[[-21.923,24.417],[-22.263,46.302],[3.901,46.439],[7.381,28.474]];
  const top=L2+3*H;
  // Split roof, upstand and overhanging concrete slab. Keep the gallery
  // floor independent of the beams so a pedestrian can walk below it.
  atrium(w,r,front,top);
  for(let j=0;j<4;j++){
   const x=-15+3.891*j;
   w.box(x,top+.524,41.63,3.061,.969,1.978,0xc2c4bc);
   w.box(x,top+1.012,41.63,2.733,.065,1.736,0x747b79);
   for(let k=0;k<2;k++)w.post(x+(k-1)*1.101+.539,top+1.102,41.63,.51,.159,dark)
  }
  const veil=new Batch(),plants=courtNursery(w);
  for(let side=0;side<4;side++){
   const [x,z]=front[side],[u,v]=front[(side+1)%4],span=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x),c=Math.cos(a),s=Math.sin(a);
   const at=(d,g=0)=>[x+d*c-g*s,z+d*s+g*c];
   const box=(d,h,g,width,high,deep,col)=>{
    const [X,Z]=at(d,g);w.box(X,h,Z,width,high,deep,col,a)
   };
   const pt=(d,H,b)=>{const [X,Z]=at(d,b);return w.v(X,H,Z)};
   const screen=(d,h,t,b,width,high,j)=>{
    const tone=[0x4d836e,0x689682,0x89afa0,0x407966,0x76a589][(side*2+j+5)%5];
    veil.quad(pt(d-width/2,h,t),pt(d+width/2,h,b),pt(d+width/2,h+high,b),pt(d-width/2,h+high,t),tone,width,high)
   };
   const count=[8,10,7,11][side],pitch=span/count;
   const b1=top+1.112;
   box(span/2,top+.392,0,span+.338,.78,.193,white);
   for(let n=0;n<=count;n++){
    let d=n*pitch;
    const over=side===0&&n>=4&&n<=6,b0=over?L2+H-.385:L2-.613;
    box(d,over?15.708:13.477,.108,.195,over?8.701:13.331,.312,0xbfbeb5);
    const fin=n%2===1;
    if(fin){
     let start=b0+.624+(n%3)*.446;
     box(d,(b1+start)/2,.571,.112,b1-start,1.562,white);
     box(d,(b1+start)/2,1.358,.13,b1-start,.031,0xa7b0ac)
    }
    if(n===count)break;
    const j=n%3,k=side===1&&n===9?0:side===1&&n===5?4:side===1&&n===1?3:
      side===2&&n===1?1:side===2&&n===5?2:side===3&&n%4===2?(n+1)%5:-1;
    const d0=d+pitch*.512;
    for(let l=over?1:0;l<3;l++){
     const y=L2+l*H,h=y+1.868,blind=[0x25424b,0x324e56,0x2b5354][(n+l)%3];
     box(d0,y+.418,.107,pitch-.068,.831,.217,(n+l)%4?0xe2ded4:0xc5c7bd);
     box(d0,y+3.463,.081,pitch-.069,1.48,.223,0xe6e3df);
     box(d0,h,.159,pitch-.189,2.06,.173,blind);
     box(d0,h+.861,.268,pitch-.174,.044,.219,black);
     box(d0,h,.278,.052,2.06,.119,black);
     box(d0,h-.987,.267,pitch-.163,.086,.223,0xabaea6);
     if(l===0||j===2)for(let m=0;m<3;m++)box(d0,y+2.657-.124*m,.251,pitch-.28,.027,.042,0x56696a);
     box(d0,y-.107,.224,pitch+.03,.121,.436,0x848881)
    }
    const offset=j===0?1.031:.918;
    const w0=pitch*(k>=0?.856:.414);
    const mid=d0+(k<0?(j===1?.174:-.214)*pitch:0);
    for(const delta of [-w0*.5,w0*.5]){
     box(mid+delta,(b0+b1)*.5,offset,.042,b1-b0,.062,0x2e5148);
     for(let y of [b0,L2+H-.23,L2+2*H-.23,b1]){
      box(mid+delta,y,offset*.5,.052,.054,offset,0x395248)
     }
    }
    for(let m=0;m<7;m++){
     const y=lerp(b0,b1,m/6);box(mid,y,offset,w0+.015,.051,.049,0x325345);
     if(m===6)break;
     screen(mid,y,offset,offset,w0,(b1-b0)/6,n+side);
     if(k<0&&((n+m)%3===2||m===0||m===5)){
      const rem=(pitch-w0)*.5;
      const dir=j===1?-1:1,dx=mid+(w0*.5+.599*rem)*dir;
      screen(dx,y,offset,offset,rem*1.182,(b1-b0)/6,n+m+1);
      box(dx,y,offset,rem*1.206,.043,.041,0x3d6152)
     }
    }
    if(k<0&&j!==0&&n%2===0){
     const l=(j+n+side)%3;
     const height=L2+H*(1+l)-1.064;
     box(mid,height,offset+.077,w0*.946,.184,.217,0x657f76);
     for(let g=0;g<5;g++){
      const offsetD=mid+(g-2)*.183;
      const trailing=Math.floor(4+6*r.rand());
      for(let c=0;c<trailing;c++){
       const [X,Z]=at(offsetD+.093*Math.sin(c*1.081+j),offset+.184+.042*r.rand());
       if(c%3===0)plants.shrub(X,height+.086-.194*c,Z,.18+r.rand()*.123,.41,.263,c%2?0x75963a:0x59722d,r.rand()*tau)
      }
     }
    }
    if(k>=0){
     const [X,Z]=at(mid,offset+.063);
     r.graphic('EDIC'+k,114,898,(c,W,h)=>{c.scale(W/159,h/1228);flags(c,159,1228,k)},X,(b0+b1)*.5,Z,1.189,b1-b0-.167,-a)
    }
   }
   // Mesh wraps the exposed corner, down to the first full-height post.
   const [X,Z]=at(.279,.246);
   const min=side===1?terrace+.004:terrace;
   r.round(X,(min+L2)/2,Z,.331,L2-min,0xbabbb3);
   r.hit(X,min,Z,.611,L2-min,.601)
  }
  plants.bind(223);meshScreen(veil)
 }
 function steps(w,r,px,pz,rot,width,run,n,height,base){
  const t=setAxis(w,px,pz,rot);t.base=w.base;
  const len=n*run;
  recordStairs(t,0,run/2,width,height,n,run,.041,base);
  for(let j=0;j<n;j++){
   const y=lerp(height,base,j/n),d=(j+.5)*run,h=y-base;
   const x=px-d*Math.sin(rot),z=pz+d*Math.cos(rot);
   r.part('tile',x,base+h/2-.061,z,width,h+.122,run+.012,0xd4d1c9,-rot);
   r.box(x-Math.sin(rot)*.121,y+.004,z+Math.cos(rot)*.121,width-.054,.016,.034,0x534f47,-rot)
  }
  const local=(x,z,h)=>[px+x*Math.cos(rot)-z*Math.sin(rot),h,pz+x*Math.sin(rot)+z*Math.cos(rot)];
  for(let s of [-1,1]){
   const x=s*(width/2+.141);
   for(let f of [0,.5,1]){
    const p=local(x,f*len,lerp(height,base,f)+.456);
    r.round(...p,.029,.914,silver)
   }
   for(let h of [.127,.945]){
    r.beam(local(x,-.052,height+h),local(x,len,base+h),h<.3?.274:.047,h<.3?0xe0ded6:pewter)
   }
   const [u,y,v]=local(x,len/2,base);
   r.hit(u,y,v,.317,height-base+.904,len,false,rot)
  }
 }
 // The inner stair is a run of short treads. To its right are
 // deeper, bench-like steps. The two runs share the same upper landing.
 function forecourt(w,r){
  const L=4.282,span=11*.339,z=35.688,lo=terrace,h=L1-lo;
  for(let [a,b,n]of [[z-2.086,z-.331,6],[z-.331,z+2.086,11]]){
   let v=(a+b)*.5,d=b-a,step=span/n;
   for(let j=0;j<n;j++){
    const x=L+(j+.5)*step,y=L1-j*h/n;
    r.part('tile',x,(y+lo)*.5-.117,v,step+.007,y-lo+.234,d,0xc9c5b9);
    r.box(x+step*.5-.024,y+.004,v,.047,.015,d-.005,0x766d63);
    r.box(x+step*.5-.066,y+.005,v,.017,.014,d-.006,0x5f5954);
    r.box(x+step*.5+.004,y-.028,v,.011,.038,d-.006,0x957c62);
    r.hit(x,lo-.204,v,step+.009,y-lo+.204,d+.002,true)
   }
  }
  for(let k of [-1,1]){
   const v=z+2.195*k;
   r.beam([L-.015,L1+.487,v],[L+span+.129,lo+.346,v],.207,white);
   for(let j=0;j<24;j++){
    let x=L+(j+.5)*span/24,t=(x-L)/span,y=L1-h*t+.398;
    r.box(x,(y+lo)*.5,v,span/24+.007,y-lo,.223,white);
    r.hit(x,lo-.132,v,span/24+.004,y-lo+.213,.179)
   }
  }
  const x=4.454,v=32.331;
  let sign=new T.Mesh(new T.CircleGeometry(.376,42),new T.MeshBasicMaterial({color:0x14326b}));
  sign.name='E2A · wayfinding';sign.position.set(x+.36,L1+.786,v+.077);
  sign.rotation.y=PI*.5;r.root.add(sign);
  r.print.sign('i',x+.365,L1+.796,v+.076,.313,.537,PI/2,'#14326b','#fffaf4');
  for(let j of [-1,1]){
   r.box(4.455,L1-.528,32.329+j*.233,.21,.716,.112,white)
  }
 }
 // Thin panicles of dracaena on the planter edge. Silhouette and
 // shadows remain three dimensional when the player looks back.
 function sprays(w,r,x,y,z,f){
  const blades=new Batch(),p=(u,h,v)=>w.v(x+u,y+h,z+v);
  for(let i=0;i<4;i++){
   let a=i*2.399,t=f*(1.894-.269*i),c=Math.cos(a),s=Math.sin(a);
   let u=c*.362,v=s*.468;
   r.beam([x,y,z],[x+u*.51,y+t*.59,z+v*.52],.063,0x7a674b);
   r.beam([x+u*.51,y+t*.59,z+v*.52],[x+u,y+t,z+v],.044,0x785f42);
   for(let j=0;j<32;j++){
    const angle=j*2.397+a,q=Math.cos(angle),m=Math.sin(angle),d=(.278+.473*j/32)*f;
    const h=.499-j*.027+.197*r.rand();
    const at=(t0,b=0)=>p(u+q*d*t0-m*b,t+t0*h+.211*Math.sin(t0*PI)-.41*Math.abs(b),v+m*d*t0+q*b);
    for(let k of [-1,1]){
     const col=[0x4d6f29,0x6d8c3f,0x7d934a,0xa0a354,0x475e2b][(i+j+(k===1?1:0))%5];
     blades.tri(at(0),at(.445),at(.445,k*.047),col);
     blades.tri(at(.445),at(1),at(.445,k*.047),col)
    }
   }
  }
  const plant=blades.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true);
  plant.name='E2A · entrance planter'
 }
 function lobby(w,r){
  r.floor(-2.687,30.592,35.298,8.166,terrace,.446,0xbcb9b2,'tile');
  r.floor(-1.247,40.896,32.393,13.091,terrace-.017,.422,0xbcbab4,'pavers');
  r.floor(14.25,30.701,1.512,7.615,terrace-.011,.256,0xbfb9aa,'tile');
  r.panel(10.439,26.559,9.139,.112,-1.748,3.212,0xbbb9b1);
  // Approach from the first gap in the rail. Right-hand strip faces
  // the dark windows of the lower lobby.
  for(let j=0;j<12;j++){
   let x=4.624+j*.906;
   r.box(x,terrace+.003,30.953,.808,.021,.526,j%3?0xcccac0:0xd3d0c3)
  }
  r.floor(-9.064,36.177,26.714,13.662,L1,.282,0xd0cfc8,'tile');
  r.floor(-4.126,30.361,16.642,4.179,L1-.009,.332,0xc0bfb2,'tile');
  forecourt(w,r);
  // Under-croft. Offset columns and square lights under the studio slab.
  for(let [x,z] of [[4.454,32.331],[4.434,39.282],[2.637,44.427],[.252,29.834],[-10.976,27.64],[-1.716,44.216],[-10.826,44.263],[-17.582,44.315]]){
   r.round(x,3.102,z,.337,8.043,white);
   r.hit(x,-1.065,z,.629,8.123,.648);
   r.shade(x,terrace,z,.657,.668,.671,.901)
  }
  const foliage=courtNursery(w);
  for(let side of [-1,1]){
   const z=35.698+side*4.386;
   r.wall(5.273,z,4.752,3.911,terrace-.369,1.092,white);
   r.box(5.277,terrace+.742,z,4.777,.096,3.942,0xe6e5e3);
   r.box(5.287,terrace+.787,z,4.311,.087,3.57,0x494736);
   for(let j=0;j<23;j++){
    const x=4.122+2.898*r.rand(),v=z-1.543+3.064*r.rand();
    foliage.shrub(x,terrace+1.012+.23*r.rand(),v,.64,.456+r.rand()*.324,.588,j%3?0x7a9933:0x527528,r.rand()*tau)
   }
   sprays(w,r,6.223,terrace+.793,z+.156,side===1?1.599:1.164);
   sprays(w,r,4.917,terrace+.783,z-.805,.978);
   if(side<0)SlopeGarden.bed(w,7.361,z-1.745,7.368,z+1.71,.911,.735,1,terrace+.646);
   else for(let k of [-1,1])SlopeGarden.bed(w,7.328,z+1.305*k,7.329,z+1.706*k,.705,.536,1,terrace+.641)
  }
  for(let j=0;j<19;j++)foliage.shrub(9.882+r.rand()*3.485,1.784,42.971+r.rand()*2.33,.994,.616,.873,j%2?0x597f36:0x699d47,r.rand()*tau);
  foliage.bind(196);
  r.wall(8.014,39.362,.374,1.597,terrace-.099,1.841,0xeee9df);
  r.box(8.016,terrace+1.617,39.362,.399,.263,1.616,0xeeaa16);
  r.print.sign('E2A',8.207,terrace+1.047,39.362,1.516,.697,PI*.5,'#eeeae0','#36352e','Engineering Drive 3',1.12);
  r.print.sign('COLLEGE  OF  DESIGN  AND  ENGINEERING',8.218,terrace+1.605,39.362,1.539,.112,PI*.5,'#efa71e','#4b4233');
  // Landing split by the lift shaft. Stairs down beside the lift
  // continue toward the sheltered blue tables on the south side.
  r.floor(-5.547,44.089,3.747,2.264,L1,.305,0xb9b7ae,'tile');
  steps(w,r,-5.531,45.179,0,3.216,.314,11,L1,terrace);
  r.wall(-9.14,45.113,3.086,3.87,terrace-.351,4.794,0xaaa9a1);
  r.wall(-2.236,45.038,2.772,3.789,terrace-.157,4.427,0xdddcd7);
  for(let j=0;j<3;j++)r.box(-3.688,4.793,43.934+.991*j,.066,1.881,.915,0x445f66);
  r.wall(-10.646,35.819,11.683,14.705,terrace-1.808,L1-terrace+1.752,0xbcb9ac);
  r.wall(-10.943,29.749,11.621,.271,L1,3.486,0x486481);
  r.wall(-4.756,31.771,.294,4.408,L1,3.659,0xc4c4bc);
  r.wall(-4.982,35.733,.338,4.617,.068,L2-.752,0x666a64);
  r.wall(-20.116,35.551,7.022,17.523,.138,L2-.811,0xcfccc2);
  for(let k of [-1,1]){
   r.wall(-3.439,35.743+k*2.055,3.826,.334,L1,3.495,0xa2a09a);
   const s=k>0?1.706:2.129;
   r.wall((k>0?3.344:3.081),35.712+k*2.817,s,.378,terrace-.368,L1-terrace+1.267,0xe0dfd9);
   r.box((k>0?3.344:3.081),L1+.935,35.712+k*2.817,s+.062,.117,.447,0xf3f2ed)
  }
  for(let j=0;j<5;j++)for(let k=0;k<4;k++)if(j<2||k===0||k>=2||j>3)r.lamp(3.269-4.741*j,6.893,30.441+4.258*k,.368,.033,.341);
  r.buttonSign('↑    DESIGN    /    E2A','LIFT   •   LEVEL  2',1.611,6.046,35.706,2.441,.559,PI/2);
  for(let k of [-1,1])r.box(1.612,6.596,35.706+k*.881,.024,.649,.024,pewter);
  studioDetail(r);
  new GalleryLift(r,-1.824,35.678,-PI/2,'E2A',['L1','L2'],[L1,L2],[3.868,3.33],[0,PI*.692]);
  // Short base and cross wall prevent walking under the raised landing.
  for(let [x,z,b,d] of [[4.111,35.685,.344,4.617],[-10.147,31.232,28.172,.263],[-15.395,42.961,13.774,.309],[-.336,42.924,8.119,.328],[-4.729,28.439,17.767,.277]]){
   r.wall(x,z,b,d,-1.718,L1+1.693,stone)
  }
  for(let [x,z,b,d] of [[4.121,41.17,.227,3.648],[1.549,42.94,5.228,.234],[-4.058,28.403,16.482,.236],[4.083,30.31,.218,3.563]]){
   r.wall(x,z,b,d,L1,.961,white);r.box(x,L1+.986,z,b+.039,.091,d+.043,silver)
  }
 }
 function studioDetail(r){
  // Classroom doors, vision panels and steel-clad access control on
  // the azure wall behind the bridges. These are scenery only.
  for(let j=0;j<3;j++){
   const y=L2+H*j,back=j?29.063:29.298;
   for(let k=0;k<2;k++){
    let x=-13.688+5.729*k-.319*j;
    r.box(x,y+1.246,back,1.739,2.509,.152,0xe1e1d5);
    r.box(x,y+1.231,back+.065,1.592,2.389,.086,0x516a72);
    for(let side of [-1,1]){
     r.box(x+side*.37,y+1.565,back+.119,.637,1.476,.038,0x1e3441);
     r.box(x+side*.138,y+1.156,back+.172,.035,.527,.072,silver);
     r.box(x+side*.37,y+.331,back+.117,.632,.521,.053,0x7c8b8c)
    }
    r.box(x-.993,y+1.297,back,.142,.252,.168,0x284254);
    r.lamp(x-.997,y+1.374,back+.092,.105,.025,.019,0x3dfbc3);
    r.box(x,y+2.665,back,1.279,.257,.143,0xc8d6d7);
    if(!j)r.print.sign('STUDIO    0'+(k+1),x,y+2.661,back+.075,1.235,.241,0,'#e8e9e1','#224565')
   }
   for(let k=0;k<3;k++){
    let x=-12.123+1.228*k-.379*j;
    r.box(x,y+1.586,back,1.156,1.078,.127,0xa1baba);
    r.box(x,y+1.591,back+.068,1.062,1.002,.043,k===1?0x1b303b:0x243444);
    r.box(x,y+1.101,back+.097,1.066,.042,.032,0xbeb9b1)
   }
   r.lamp(-12.114,y+3.705,29.932,1.283,.037,.271);
   r.lamp(-8.456,y+3.705,29.938,1.282,.038,.273)
  }
  for(let j=0;j<4;j++){
   const z=31.243+1.576*j;
   r.box(-17.311,L2+1.743,z,.271,1.468,1.498,0x708c90);
   r.box(-17.169,L2+1.744,z,.056,1.34,1.366,j===1?0x365360:0x253f4a);
   r.box(-17.13,L2+1.082,z,.188,.048,1.545,silver);
   r.box(-4.937,L1+1.767,z,.046,1.376,1.412,0x293d43)
  }
  for(let x of [-4.241,1.699])for(let z of [39.939,42.532])r.lamp(x,6.862,z,.574,.049,.638);
  for(let j=0;j<1;j++){
   const y=L1;
   const h=.11;
   r.box(-10.982,y+.614,29.932,8.822,h,.027,0xefaf26);
   r.box(-10.982,y+.457,29.936,8.822,.06,.032,0xffffff)
  }
 }
 function workshop(w,r){
  const y=L2;
  r.deck=y;
  r.floor(-23.714,39.877,4.013,7.516,y-.005,.481,0xc2bdb4,'lobbytile');
  for(let j of [-1,1])r.wall(-3.376,35.737+j*1.856,2.966,.341,y,3.874,0xbbbab0);
  r.wall(-19.821,33.291,4.902,8.857,y,3.823,0xd8dbd8);
  r.wall(-5.071,35.172,.337,5.171,y,3.871,0x4584af);
  r.wall(-5.147,31.158,.363,3.264,y,3.871,0x3b81ad);
  r.wall(3.118,36.537,.346,12.736,y,3.858,0xe1dcd3);
  r.wall(.341,30.282,5.957,.251,y,3.777,0xe4e2db);
  r.wall(-3.183,31.988,3.081,3.695,y,3.74,0x393c35);
  r.wall(1.246,42.253,3.289,4.233,y,3.731,0xebe5dc);
  r.wall(-10.724,44.575,20.768,.327,y,3.784,0xe5e4dc);
  r.wall(-21.203,43.147,.358,3.06,y,3.693,0xece8de);
  r.wall(-21.18,37.131,.457,2.055,y,3.693,0xebe6df);
  r.wall(-15.941,41.611,.331,2.908,y,3.728,0xe4e3e0);
  for(let j=0;j<7;j++){
   let x=-14.817+2.057*j;
   r.box(x,y+.437,40.092,2.054,.865,.221,0xbec1bc);
   r.part('glass',x,y+1.714,40.092,2.034,1.781,.044,0xa8c5cb);
   r.box(x,y+3.14,40.092,2.057,1.136,.225,0xdfded9);
   r.box(x+1.016,y+1.707,40.099,.061,1.771,.124,pewter);
   r.box(x,y+2.564,40.093,2.067,.063,.155,pewter);
   r.box(x,y+.874,40.091,2.069,.071,.296,0xf6f1e3);
   r.lamp(x,y+3.646,39.117,.752,.056,.641);
   r.lamp(x,y+3.646,42.157,.562,.056,1.309);
   r.box(x,y+3.663,42.183,.024,.049,4.301,0x949692)
  }
  r.hit(-8.71,y,40.095,14.601,3.698,.221);
  r.wall(-.884,40.117,1.051,.273,y,3.621,white);
  r.buttonSign('WORKSHOP    /    E2A','ELECTRONICS   •   LEVEL   2',-9.316,y+2.866,39.903,2.713,.417,PI);
  for(let [j,c]of [[0,0xffb437],[1,0x2484a4]])r.box(1.334,y+.613+.143*j,40.107,3.151,.081,.062,c);
  r.print.sign('WORKSHOP    →',1.204,y+1.78,40.099,2.126,.393,PI,'#163957','#fff4e6');
  r.print.sign('02',-.844,y+1.576,39.969,.482,.663,PI,'#e9e3d9','#23395a','GALLERY',1.34);
  r.print.sign('EDIC',2.929,y+1.736,35.764,3.192,1.371,-PI/2,'#183751','#e1eeee','ENGINEERING DESIGN & INNOVATION CENTRE',1.298);
  r.print.sign('TECH HUB    →',-14.344,y+.523,37.531,1.759,.366,0,'#1c3356','#f4eed1','LIFT   E2     /     PITSTOP');
  for(let j=0;j<6;j++){
   const x=-14.766+j*2.531;
   r.desk(x,43.741,2.448,.931,.899,0xe3dcc9);
   r.desk(x,41.46,2.056,.859,.778,0xdeb990);
   r.chair(x,42.502,PI,0x20272a);
   r.chair(x-.519,40.793,0,0x212b2a);
   r.box(x,y+1.471,44.043,2.352,1.014,.084,0xf2f2ec);
   r.box(x,y+1.372,43.987,2.221,.252,.122,0x858783);
   r.box(x,y+2.11,43.588,2.414,.093,.891,0xf2eddd);
   r.lamp(x,y+2.032,43.487,2.168,.066,.132);
   r.print.sign('Station    '+(j+1),x,y+1.722,43.986,.955,.226,PI,'#e5b334','#323538');
   for(let k of [-1,1]){
    r.box(x+k*.409,y+1.093,43.514,.476,.344,.316,0xd4d5c9);
    r.box(x+k*.409-.061,y+1.103,43.348,.246,.199,.032,0x1c434b);
    r.lamp(x+k*.409-.063,y+1.112,43.324,.207,.099,.022,0x58a288);
    r.box(x+k*.409+.142,y+1.093,43.317,.059,.06,.061,k>0?0x678bb2:0xc53c39)
   }
   r.box(x,y+.864,41.472,.58,.117,.318,0x4f6456);
   r.box(x-.277,y+1.151,41.583,.53,.328,.05,0x283339);
   r.box(x-.277,y+1.118,41.543,.489,.237,.034,0x477071);
   r.box(x-.28,y+.909,41.613,.068,.268,.081,silver)
  }
  for(let x of [-19,-17.6,-3.6,-.6,1.96])for(let z of [32,35.3,38.8])r.lamp(x,y+3.647,z,.393,.052,.417);
  r.npcAt('edic1',-6.833,y,42.474,PI,'walker','Jo','E2A · 设计工作室');
  r.deck=terrace
 }
 class Studio extends CDECommons{
  recipe(){return 'edic'}
  illuminate(k){return super.illuminate(k)+`
   vec2 well=roomPos.xz-vec2(-10.959,34.142);
   vec2 dist=abs(well)-vec2(4.407,3.33);
   float dz=length(max(dist,0.));
   float sun=1.-smoothstep(.1,2.649,dz);
   float lev=clamp(floor(.01+(roomPos.y-3.478)/4.157),0.,3.);
   float yr=roomPos.y-3.478-lev*4.157;
   float low=1.-smoothstep(.0,.75,abs(yr));
   float edge=1.-smoothstep(.01,.74,abs(max(dist.x,dist.y)));
   float elev=.445+.552*smoothstep(3.2,16.,roomPos.y);
   float farWall=1.-smoothstep(.0,.94,abs(roomPos.z-29.297));
   float sink=1.-.256*low*max(farWall,edge);
   float side=1.-smoothstep(.3,1.55,abs(well.x*.726+well.y));
   float shadow=(1.-.248*side*(1.-smoothstep(8.,15.,roomPos.y)))*sink;
   float fade=1.-insideNight;
   float exposure=(.806+.12*fade+sun*(.031+.226*fade));
   outgoingLight=(outgoingLight*exposure+diffuseColor.rgb*vec3(.18,.185,.162)*sun*elev*fade)*shadow;
  `}
 }
 function edic(w){
  info(w,'Engineering Design and Innovation Centre E2A','E2A 工程设计与创新中心',4,21.293);
  const r=new Studio(w,'E2A · Engineering Design & Innovation Centre',179,-5.37,36.269,terrace);
  facade(w,r);lobby(w,r);workshop(w,r);
  r.finish()
 }
 function add(w,id){
  switch(id){
   case 628777635:edic(w);return true;
   case 139976284:EngineeringOne.build(w);return true;
   case 139974570:EngineeringTwo.build(w);return true;
   case 140075155:EngineeringTwo.cross(w);return true
  }
  return false
 }
 return {add,info}
})();
