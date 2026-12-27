'use strict';
// Former Nanyang University administrative block and its forecourt.
// Local z follows the main axis down to the granite memorial in the garden.
const Nantah=(()=>{
 const X=111.68,Z=519.26,A=-.683,C=Math.cos(A),S=Math.sin(A),base=7.35,plaza=5.3;
 const cream=0xfffdf5,edge=0xe5e5da,cast=0xbcb7ab,red=0x9b2430,ox=0x64222a,teal=0x275447,
       celadon=0x527e66,ink=0x3f4644,brass=0xc5944d,dusk=0x344451;
 function local(x,z){x-=X;z-=Z;return [C*x+S*z,C*z-S*x]}
 const graded=new WeakSet();
 function prepare(d){
  if(d.k!=='ntu'||graded.has(d))return;
  graded.add(d);ReflectionCourt.fountain(d);WestHill.level(d);
  // Keep the reflecting court level, feathering into the old survey grid at the back and sides.
  const step=d.r*2/(d.g-1),mix=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
  for(let i=0;i<d.ht.length;i++){
   let x=(i%d.g)*step-d.r,z=Math.floor(i/d.g)*step-d.r;
   if(x<-20||x>319||z<398||z>701)continue;
   let [u,v]=local(x,z),f=mix((v+5)/14)*mix((75-Math.abs(u))/13)*mix((91-v)/13);
   // The old ground survey included the top of the podium. Cut only
   // below the opened hall so that the stone floor is one continuous level.
   let room=mix((39-Math.abs(u))/11)*mix((v+35)/11)*mix((24-v)/9);
   if(room>0)d.ht[i]=Math.round(lerp(d.ht[i],Math.min(d.ht[i],68),room));
   if(f>0)d.ht[i]=Math.round(lerp(d.ht[i],plaza*10*(1-mix((v-60)/17)),f));
   let g=mix((19-Math.abs(u-.91))/8)*mix((v-161)/13)*mix((208-v)/13);
   if(g>0)d.ht[i]=Math.round(lerp(d.ht[i],-6,g))
  }
  NanyangLake.prepare(d);NanyangCascade.prepare(d)
 }
 function clear(x,z){
  if(D.k!=='ntu'||x<6||x>345||z<260||z>752)return false;
  if(NanyangLake.special(x,z))return true;
  if(z<430)return false;
  const [u,v]=local(x,z);
  return (v>3&&v<81&&Math.abs(u)<61)||(Math.abs(u)<11&&v>62&&v<212)||(Math.abs(u-.91)<15.112&&v>167&&v<208)||(u>14&&u<51&&Math.abs(v-u*.953-148.24)<5.79)||(u>54&&u<90&&v>52&&v<92)
 }
 function facade(s){
  // No collision volumes for mouldings, panel rails or the individual clay tiles.
  return function(x,y,z,w,h,d,c,turn=0){
   const [a,b]=s.pt(x,z);
   s.f.box(a,s.base+y,b,w,h,d,c,-s.angle-turn)
  }
 }
 function commit(b,c,shade=0xffffff){
  if(!b.p.length)return;
  return b.build(CampusLight.panel(new T.MeshLambertMaterial({map:texture(c,true),color:shade,vertexColors:true,side:T.DoubleSide})),false,false)
 }
 function brick(){
  let c=canvas(512),seed=239;
  const value=()=>((seed=(seed*16807)%2147483647)/2147483647);
  c.fillStyle='#ceb5a0';c.fillRect(0,0,512,512);
  for(let j=0;j<32;j++){
   for(let i=-1;i<11;i++){
    let x=(i+(j%2)*.5)*51.2,y=j*16,t=value(),a=124+Math.floor(t*58),b=56+Math.floor(t*53+value()*12);
    c.fillStyle='rgb('+a+','+b+','+Math.round(b*.79)+')';c.fillRect(x+.65,y+.63,49.8,14.5);
    c.fillStyle='#2a212340';c.fillRect(x,y,51.2,1.35)
   }
  }
  const d=c.getImageData(0,0,512,512);
  for(let i=0;i<d.data.length;i+=4){let v=(value()-.5)*34;for(let k=0;k<3;k++)d.data[i+k]+=v}
  c.putImageData(d,0,0);return c
 }
 function pantiles(){
  let c=canvas(256,256);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   let x=i*64,y=j*64,g=c.createLinearGradient(x,y,x+64,y);
   for(let [p,k] of [[0,'#325d51'],[.08,'#153e34'],[.39,'#577f64'],[.68,'#628e73'],[.73,'#3b6554'],[.79,'#285449'],[.84,'#6b9474'],[.925,'#9fba91'],[.98,'#588067'],[1,'#325d51']])g.addColorStop(p,k);
   c.fillStyle=g;c.fillRect(x,y,64,64);
   c.fillStyle='#10271c55';c.fillRect(x,y+61,64,3);
   c.fillStyle='#d8e0c236';c.fillRect(x,y+59,64,1.8);
   c.fillStyle='rgba(246,218,116,'+(.012*((i*31+j*17)%6))+')';c.fillRect(x,y,64,64)
  }
  return c
 }
 function panel(buf,s,x,y,z,w,h,col=0xffffff,u=1,v=1,side=1){
  let p=(a,b)=>s.v(x+a*w*side/2,y+b*h/2,z);
  buf.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),col,u,v,s.i)
 }
 // The glazed eaves alternate round ends and light fascia blocks.
 // Start and end the tile run on the upturned hip, not a straight line.
 function dripEdge(s,pos,span,d,k){
  const b=facade(s),n=Math.max(7,Math.floor(span/.273)*2+1);
  for(let j=0;j<n;j++){
   let t=2*(j+.5)/n-1;
   const [x,y,z]=pos(t,1,0),r=.103*k;
   let v=y-.052;
   brace(s,[x,v+.007,z-.162],[x,v,z+.164],r,0x3a6b52,7);
   if(j%2===0)b(x,v-.186,z+.018,.159*k,.172*k,.266,0xfffbeb);
   if(d<9){
    brace(s,[x,v,z+.159],[x,v,z+.198],r*.669,0x54845e,8);
    b(x,v-.284,z-.025,.098*k,.058,.325,edge)
   }
  }
 }
 function crest(s,x,y,z,k,side){
  // Paired white scrolls at the ridge ends, shaped in elevation.
  let b=facade(s),shift=(u,v,t)=>[x+side*k*u,y+k*v,z+k*t];
  for(let t of [-.16,.17]){
   let p=shift(-.065,.097,t);
   for(let [u,v,r]of [[.33,.38,.165],[.528,.611,.143],[.511,.882,.139],[.376,.991,.097],[.256,.904,.088],[.297,.774,.059]]){
    let q=shift(u,v,t);brace(s,p,q,k*r,cream,7);p=q
   }
   brace(s,shift(.209,.364,t),shift(.092,.681,t),.109*k,cream,6);
   brace(s,shift(.577,.449,t),shift(.762,.515,t),.094*k,cream,7);
   for(let j=0;j<3;j++)b(...shift(.884+j*.137,.232-.035*j,t),.084*k,.412*k,.13*k,cream)
  }
  for(let i=0;i<3;i++)b(...shift(.557,.135+i*.083,.011),(1.539-.213*i)*k,.087*k,.512*k,edge)
 }
 // Splayed hip ends rise while the courses near the drip edge flatten out.
 // Texture coordinates follow the pitch instead of projecting straight down.
 function roof(s,b,x,z,w,d,y,h,shape=1,white=true){
  const well=w===28.21,high=w===23.14;
  let box=facade(s),ex=w*.5,ez=d*.5,ix=well?10.037:ex-Math.min(ex*.86,ez*shape),up=Math.min(.442,h*.165),ridge=white?cream:celadon;
  const pos=(i,j,t)=>{
   let a=lerp(ex,ix,t),b=lerp(ez,well?6.784:.13,t),r=well?.644:high?.528:.34;
   return [x+i*a,y+h*(r*t+(1-r)*t*t)+up*Math.pow(Math.abs(i*j),6)*(1-t)**2,z+b*j-(well?.467*t:0)]
  };
  if(w>6)dripEdge(s,pos,ex,d,w<14?.941:1);
  for(let side of [-1,1]){
   for(let end=0;end<2;end++){
    let r=end?ez:ex,run=end?ex-ix:well?ez-6.784:ez,n=Math.max(8,Math.round(r*1.02)),m=6;
    const p=(k,t)=>end?pos(side,k,t):pos(k,side,t);
    const uv=(k,t)=>[k*(end?lerp(ez,well?6.784:.13,t):lerp(ex,ix,t))/.99,t*Math.hypot(run,h)/1.14];
    for(let i=0;i<n;i++){
     let a=i*2/n-1,c=(i+1)*2/n-1;
     for(let j=0;j<m;j++){
      let t=j/m,l=(j+1)/m;
      let q=[p(a,t),p(c,t),p(c,l),p(a,l)].map(t=>s.v(...t)),r=[uv(a,t),uv(c,t),uv(c,l),uv(a,l)];
      for(let ids of [[0,1,2],[0,2,3]])b.tri(...ids.map(k=>q[k]),0xffffff,ids.flatMap(k=>r[k]),s.i)
     }
     let p0=p(a,0),p1=p(c,0);
     brace(s,p0,p1,.108,teal,6);
     p0[1]-=.17;p1[1]-=.17;
     brace(s,p0,p1,.119,edge,5)
    }
   }
   for(let j of [-1,1]){
    let last;
    for(let k=0;k<=8;k++){
     let p=pos(side,j,k/8);p[1]+=.085;
     if(last)brace(s,last,p,.119,celadon,7);
     last=p
    }
   }
   let a=x+side*ix;
   if(white){
    if(w<33)crest(s,a,y+h,z,w<14?1.112:1.274,side);
    for(let k=-1;k<=1;k+=2){
     let cur=[a,y+h+.13,z];
     for(let [u,v,r] of [[.22,.26,.172],[.38,.55,.149],[.56,1.09,.088],[.47,1.16,.052]]){
      let dest=[a+u*side,y+h+v,z+k*(v-.12)*.29];
      brace(s,cur,dest,r,cream,8);cur=dest
     }
    }
    brace(s,[a-side*.48,y+h+.12,z],[a+side*.07,y+h+.68,z],.101,edge,7)
   }
  }
  if(!well){
   box(x,y+h+.05,z,ix*2+.3,.32,.39,ridge);
   box(x,y+h+.24,z,ix*2+.38,.095,.46,white?edge:teal)
  }
  if(well){
   for(let k of [-1,1]){
    box(k*12.168,y-.332,z,3.318,.217,d-.37,edge);
    box(x,y-.332,k*8.125,21.252,.217,4.007,edge)
   }
  }else{
   box(x,y-.29,z,w-.4,.115,d-.39,cast);
   box(x,y-.395,z,w-.63,.155,d-.68,white?cream:edge)
  }
 }
 function casement(s,x,y,z,w,h,side,count,rail=true,rich=true){
  const b=facade(s),i=.094*side;
  b(x,y,z+.32*i,w+.19,h+.16,.105,cast);
  b(x,y,z+i,w,h,.083,ink);
  const unit=w/count;
  for(let j=0;j<count;j++){
   let a=x-w*.5+unit*(j+.5),m=Math.floor(Math.abs(237*a+y*112))%5;
   let c=y>16?[0x667479,0x606868,0x6e787a,0x798287,0x626b6f][m]:[0x526570,0x455355,0x556366,0x717979,0x5b6569][m];
   b(a,y-.02,z+1.56*i,unit-.058,h-.105,.041,c);
   if(y<16&&rich&&m===2)b(a+unit*.12,y-.028,z+1.85*i,unit*.48,h-.2,.017,0x939791);
   if(h>1.027&&y<16){
    b(a,y-.02,z+1.816*i,unit-.097,.046,.017,0xc8c6ba);
    if(m===1||m===3)b(a,y+h*.193,z+1.87*i,unit-.097,h*.451,.019,0xaaa794)
   }
  }
  if(rail)b(x,y+h*.15,z+1.91*i,w,.063,.054,cast);
  b(x,y-h*.5-.036,z+1.05*i,w+.26,.091,.34,cream);
  if(rich){
   b(x,y+h*.5,z+1.05*i,w+.24,.099,.266,edge);
   for(let t of [-1,1])b(x+t*w/2,y,z+1.84*i,.059,h+.09,.063,edge)
  }
 }
 function wings(s,tiles){
  let box=facade(s),w=new Batch(),z=6.94;
  for(let side of [-1,1]){
   let x=side*34.5;
   s.block(x,0,42.86,13.78,-3.04,13.67,0,0x925340,cast);
   for(let dir of [-1,1]){
    panel(w,s,x,4.59,z*dir,42.93,12.15,0xffffff,17.3,5.8,dir);
    box(x,10.347,dir*(z+.08),43,.57,.36,cream);
    box(x,10.02,dir*(z+.18),43,.07,.35,cast);
    box(x,-.18,dir*(z+.08),43,.36,.45,edge);
    for(let j=0;j<18;j++){
     let a=side*(14.46+j*2.353);
     casement(s,a,1.66,z*dir,1.14,2.42,dir,2,true,false);
     casement(s,a,3.95,z*dir,1.14,1.29,dir,2,false,false);
     casement(s,a,7.67,z*dir,1.14,2.66,dir,2,true,false);
    }
   }
   const out=side*56.01;
   w.quad(s.v(out,-1.43,-z*side),s.v(out,-1.43,z*side),s.v(out,10.56,z*side),s.v(out,10.56,-z*side),0xffffff,5.57,5.68,s.i);
   for(let j=-2;j<=2;j++)for(let h of [2.4,7.56]){
    box(out+side*.075,h,j*2.41,.12,2.74,1.17,ink);
    box(out+side*.11,h-1.35,j*2.41,.32,.1,1.45,cream);
    box(out+side*.16,h+.36,j*2.41,.08,.07,1.19,cast)
   }
   roof(s,tiles,side*34.952,0,43.918,16.12,10.92,4.016,.23);
   // Pale gable at each outer end.
   let a=s.v(out+side*.38,10.49,-7.76),p=s.v(out+side*.38,10.49,7.76),q=s.v(out+side*.38,14.925,0);
   s.tops.tri(a,p,q,edge,undefined,s.i)
  }
  commit(w,brick())
 }
 function brackets(s,z,y,w,count,k=1){
  let box=facade(s);
  k*=.812;y-=.078;
  for(let i=0;i<count;i++){
   let x=w*((i+.5)/count-.5);
   box(x,y-.84*k,z,.29*k,.48*k,.53*k,ox);
   box(x,y-.91*k,z+.11*k,.5*k,.154*k,.62*k,red);
   box(x,y-.69*k,z+.22*k,.83*k,.155*k,.38*k,red);
   for(let t=-1;t<=1;t++)box(x+t*k*.328,y-.545*k,z+(.19+Math.abs(t)*.08)*k,.169*k,.22*k,.54*k,ox)
  }
 }
 function tracery(s,a,b,y,z,n,k=1){
  let box=facade(s),d=(b-a)/n;
  box((a+b)/2,y+.91*k,z,b-a,.095*k,.095*k,red);
  box((a+b)/2,y+.18*k,z,b-a,.065*k,.068*k,red);
  box((a+b)/2,y+.706*k,z,b-a,.047*k,.064*k,red);
  for(let j=0;j<=n;j++){
   let x=a+d*j;
   box(x,y+.536*k,z,.105*k,1.05*k,.108*k,red);
   box(x,y+1.075*k,z,.139*k,.085*k,.14*k,ox);
   if(j<n){
    for(let k1 of [.18,.5,.82])box(x+k1*d,y+.443*k,z,.035*k,.53*k,.044*k,red);
    box(x+d*.5,y+.51*k,z,.61*d,.042*k,.048*k,red);
    box(x+d*.5,y+.913*k,z,.35*d,.114*k,.097*k,ox)
   }
  }
 }
 function tower(s,tiles){
  let b=facade(s);
  NantahHall.build(s);
  for(let dir of [-1,1]){
   let z=8.95*dir;
   for(let k of [-1,1])b(k*7.735,.24,z+dir*.025,10.92,.38,.19,edge);
   for(let k of [-1,1])b(k*7.693,1.62,z+dir*.006,10.812,.023,.031,0xdad9ce);
   for(let h of [3.15,4.7,5.36,6.94,8.42,9.61,10.17])b(0,h,z+dir*.006,26.21,.023,.031,0xdad9ce);
   for(let x of [-7.74,-2.58,2.58,7.74]){
    b(x,5.4,z+dir*.101,.49,10.61,.244,cream);
    for(let [y,w,h] of [[9.97,.62,.14],[10.094,.72,.12],[10.19,.97,.099]])b(x,y,z+.14*dir,w,h,.41,edge)
   }
   for(let side of [-1,1]){
    for(let j=-1;j<=1;j++){
     let w=j===0?1.28:.66;
     for(let [y,h]of [[2.284,2.969],[4.619,1.145],[7.937,2.114]])casement(s,side*9.804+j*1.372,y,z,w,h,dir,j===0?2:1,y!==4.14)
    }
    casement(s,side*6.75,2.32,z,.65,2.4,dir,1);
    for(let i of [1.28,3.91,6.4]){
     casement(s,i*side,8.233,z,.706,.722,dir,1,false);
     casement(s,i*side,7.247,z,.706,.65,dir,1,false)
    }
    b(side*9.804,6.55,z+.09*dir,3.93,.12,.35,edge);
    for(let y of [9.989,10.17])b(side*7.779,y,z+.287*dir,.893,.127,.463,cream)
   }
   for(let [y,w,h,d] of [[10.25,26.4,.115,.53],[10.42,26.64,.19,.76],[10.56,26.9,.135,1.05],[10.68,27.24,.11,1.35]])b(0,y,z,w,h,d,cream);
   const inner=dir>0?5.45:-7.97;
   for(let j=-2;j<=2;j++){
    let x=j*4.64;
    if(j===0||dir<0){
     casement(s,x,12.098,inner,3.1,2.88,dir,4,false);
     b(x,11.821,inner+.232*dir,3.081,2.207,.095,j===0?0x2a1619:ox)
    }else{
     b(x,12.415,inner+dir*.026,3.84,2.97,.077,0xf0ecde);
     b(x,12.402,inner+dir*.081,3.66,2.8,.061,0xe9e4d6)
    }
   }
   for(let i=0;i<6;i++){
    let x=(i-2.5)*5.16;
    s.box(x,12.704,z,.375,4.08,.54,cream);
    for(let [y,w,h,d] of [[10.89,.61,.34,.61],[14.04,.53,.16,.69],[14.156,.78,.14,.74],[14.322,1.234,.22,.79],[14.48,1.53,.14,.8]])b(x,y,z,w,h,d,cream)
   }
   tracery(s,-12.86,12.86,10.71,z+dir*.04,20);
   b(0,14.713,z-.51*dir,26.65,.48,1.84,cream);
   for(let j=-2;j<=2;j++){
    let a=(j===0||Math.abs(j)===1)?4.58:2.43;
    let x=j*4.82-Math.sign(j)*(Math.abs(j)===2?1.132:0);
    casement(s,x,18.275,-.51+dir*6.96,a,1.39,dir,a>3?8:4,false);
    for(let i=1;i<(a>3?8:4);i++)b(x+a*(i/(a>3?8:4)-.5),18.275,-.51+dir*7.138,.062,1.417,.052,cream)
   }
  }
  roof(s,tiles,0,-.04,28.21,20.6,15.523,2.096,.39,false);
  brackets(s,9.69,15.523,27,20,.824);
  roof(s,tiles,0,-.51,23.14,16.71,20.814,4.316,.496);
  brackets(s,7.15,20.763,22.32,17,.789);
  for(let e of [-1,1])for(let j=-2;j<=2;j++){
   b(e*10.183,18.261,j*2.42-.51,.106,1.62,1.94,dusk);
   for(let i of [-1,0,1])b(e*10.26,18.261,j*2.42+i*.485-.51,.099,1.605,.072,edge)
  }
 }
 function granite(){
  let c=canvas(512,256),k=72892,f=()=>((k=k*48271%2147483647)/2147483647);
  // Rough bush-hammered stone, stretcher joints and dark flecks on nosings.
  c.fillStyle='#d5c7b2';c.fillRect(0,0,512,256);
  let img=c.getImageData(0,0,512,256);
  for(let i=0;i<512*256;i++){
   let x=i%512,y=i>>9;
   let u=16*Math.sin((x+69*Math.sin(y*.025))*.019)*Math.sin(y*.0216)+11*Math.sin(y*.046+x*.013);
   let p=u+48*(f()-.5);
   for(let j=0;j<3;j++)img.data[4*i+j]+=p
  }
  c.putImageData(img,0,0);
  for(let i=0;i<480;i++){
   let x=f()*512,y=f()*256;
   c.fillStyle=f()<.72?'#4c403527':'#fff4ce3b';
   c.beginPath();c.ellipse(x,y,1+f()**3*11,.42+f()**4*5,f()-.5,0,tau);c.fill()
  }
  c.fillStyle='#68544566';c.fillRect(0,2,512,4);
  c.fillStyle='#fffce376';c.fillRect(0,7,512,3);
  return c
 }
 function apron(s,p,y,z,step,w,j){
  const n=Math.ceil(w/1.177),m=w/n,half=w/2;
  const v=(x,h,t)=>s.v(x,y+h,z+t*step*.5);
  for(let i=0;i<n;i++){
   let a=i*m-half+.007,b=a+m-.014;
   let c=[0xe6e4e2,0xd9d7ce,0xd2cdc4,0xefe8e1,0xfff9eb,0xe2dacf,0xe6dacf,0xc6beb2][(i*751+j*109+(i*j%7))%8];
   p.quad(v(a,.012,-1),v(b,.012,-1),v(b,.012,1.036),v(a,.012,1.036),c);
   p.quad(v(a,-.139,1.108),v(b,-.139,1.108),v(b,.01,1.108),v(a,.01,1.108),c,1,.611)
  }
 }
 function stonework(s){
  // Random rubble below the terrace on the long wings.
  const c=canvas(512,256),mix=(x,z)=>.5+.5*Math.sin(13.352*x+19.761*z);
  c.fillStyle='#d3c9b4';c.fillRect(0,0,512,256);
  for(let i=-1;i<=12;i++)for(let j=-1;j<=6;j++){
   c.beginPath();
   let x=44*i,y=44*j;
   const point=(u,v)=>[x+44*u+14*(mix(i+u,j+v)-.5),y+44*v+14*(mix(i+u+15,j+v)-.5)];
   for(let [u,v]of [[0,0],[1,0],[1,1],[0,1]]){
    let [a,b]=point(u,v);c.lineTo(a,b)
   }
   c.closePath();c.fillStyle=['#8c8067','#9e927d','#726c5f','#9c927b','#797667','#beb093'][(i+13+j*71+74)%6];c.fill();
   c.strokeStyle='#cdc7ba';c.lineWidth=2;c.stroke()
  }
  let stone=new Batch();
  for(let side of [-1,1]){
   let a=side*6.31,b=side*56.041,y=plaza-base-.42;
   stone.quad(s.v(a,y,13.542),s.v(b,y,13.542),s.v(b,-.262,13.542),s.v(a,-.262,13.542),0xe3e3d6,11.65,1);
   for(let j=-1;j<=1;j++)brace(s,[side*6.139,.012,13.37+j*.49],[side*6.139,1.273,13.37+j*.49],.116,cast,8);
   for(let u of [.421,.941])brace(s,[side*6.139,u,12.731],[side*6.139,u,14.237],.072,cast,7)
  }
  commit(stone,c)
 }
 function doorway(s,tiles){
  let b=facade(s);
  roof(s,tiles,0,10.47,13.46,6.428,5.558,1.936,.512);
  brackets(s,13.16,5.558,12.944,10,.764);
  b(0,5.053,11.04,11.78,.479,3.241,cream);
  for(let x of [-5.35,-2.766,2.766,5.35]){
   if(Math.abs(x)>4)b(x,2.48,9.24,.46,4.93,.58,cream);
   brace(s,[x,4.603,12],[x,4.93,12],.22,0xb57772,14);
   for(let [y,r,h,c]of [[.146,.265,.237,ink],[.288,.249,.089,cast],[4.45,.229,.13,0xdfbdb1],[4.59,.254,.144,cast],[4.697,.277,.073,edge]])brace(s,[x,y-h*.5,12],[x,y+h*.5,12],r,c,12);
   for(let [y,w,h] of [[4.668,.65,.155],[4.827,.87,.169],[4.981,1.16,.133],[5.085,1.48,.15]])b(x,y,11.11,w,h,2.53,cream)
  }
  for(let t of [-1,1]){
   let x=t*4.025,w=1.444,n=2;
   b(x,1.93,9.124,w+.264,3.86,.277,ox);
   b(x,1.506,9.292,w,2.937,.13,red);
   b(x,3.41,9.318,w,.68,.071,0x38252a);
   for(let j=1;j<n*2;j++)b(x-w*.5+w*j/(2*n),3.387,9.369,.054,.735,.066,ox);
   for(let j=0;j<n;j++){
    let a=x-w/2+(j+.5)*w/n,u=w/n;
    b(a,1.482,9.378,u-.036,2.933,.079,0xa61c25);
    for(let [v,h] of [[.564,.61],[1.562,1.075],[2.555,.573]]){
     b(a,v,9.428,u-.18,h,.03,0x781723);
     b(a,v,9.454,u-.221,h-.045,.035,0x98202c)
    }
    b(a+(j%2?-1:1)*(u*.5-.083),1.247,9.49,.036,.145,.079,brass)
   }
  }
  for(let d of [-1,1]){
   b(4.023*d,1.254,9.508,.237,.042,.047,brass);
   b(4.023*d,1.296,9.508,.039,.142,.058,brass)
  }
  b(0,3.677,9.546,2.783,1.306,.104,0x573727);
  b(0,3.677,9.613,2.684,1.225,.043,0x231b17);
  s.sign('華裔館',0,3.841,9.66,2.14,.754,'#f4cf78');
  s.sign('CHINESE HERITAGE CENTRE',0,3.276,9.664,2.4,.145,'#ebc46d');
  deckSlab(s,0,11.737,13.337,5.59,.014,.453,0xb7aa93);
  b(0,-1.56,11.7,13.23,2.34,5.52,0xc0ad93);
  const blocks=new Batch();
  let low=plaza-base,count=14,step=.46,start=14.49;
  recordStairs(s,0,start+step/2,13,.024,count,step,5.45,low);
  for(let j=0;j<count;j++){
   let y=lerp(.022,low,j/count),v=start+(j+.5)*step,w=13.72+j*.846;
   b(0,(y+low)*.5-.29,v,w,y-low+.58,step+.003,0x9d8973);
   b(0,y-.05,v,w+.016,.103,step+.04,0x907e67);
   apron(s,blocks,y,v,step,w,j);
   for(let i=-5;i<=5;i++){
    let x=(i+.31*(j%2))*2.25;
    if(Math.abs(x)<w/2)b(x,y+.002,v,.024,.004,step+.018,0x867d71)
   }
  }
  commit(blocks,granite());stonework(s);
  for(let side of [-1,1]){
   let x=side*5.237;
   for(let y of [.48,.967])brace(s,[x,y+.03,start],[x,low+y+.018,start+count*step],.038,red,8);
   for(let j=0;j<=count;j+=2)brace(s,[x,lerp(.022,low,j/count)-.042,start+step*j],[x,lerp(.022,low,j/count)+1,start+step*j],.042,red,8);
   for(let j of [12.7,14.28]){
    let a=side*6.22;
    b(a,.38,j,.334,.85,.34,cast);b(a,.87,j,.415,.115,.41,edge);
    b(a,.984,j,.268,.145,.268,cast)
   }
   tracery(s,side>0?6.25:-55.6,side>0?55.6:-6.25,.002,13.358,28,.936);
   b(side*31.165,-1.78,10.186,49.79,3.52,6.58,0x8a8071);
   b(side*31.165,-.04,10.238,49.85,.166,6.64,0xd7cbbb);
   b(side*31.2,-.244,13.499,49.91,.193,.245,0x70655b)
  }
 }
 function house(s){
  s.x=X;s.z=Z;s.angle=A;s.c=C;s.s=S;s.base=base;s.b.y=base+25.433;
  let tiles=new Batch();
  wings(s,tiles);tower(s,tiles);doorway(s,tiles);commit(tiles,pantiles());ReflectionCourt.build(s);
 }
 return {house,prepare,clear,local,facade,roof,pantiles,commit,brick}
})();
