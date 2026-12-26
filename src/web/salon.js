'use strict';
// Contoured cards along small adjoining locks. Vertex motion is local to the
// head. A single texture and one draw call per close portrait cover the flyaways.
const Salon=(()=>{
 const tones={
  ning:[0xb89e93,0x2e2525,.57], ye:[0xa3938e,0x272121,.618],
  jay:[0x65534d,0x211916,.43], maya:[0x977569,0x3f2c22,.409],
  shen:[0xb79c82,0x523825,.49],lin:[0x61505f,0x251f2b,.64],
  lan:[0x5b464b,0x281d21,.78],kai:[0x836457,0x2c211d,.46]
 };
 const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 const prng=s=>()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;
 let fiberMap;
 function textureLocks(){
  if(fiberMap)return fiberMap;
  const r=prng(881),c=canvas(1024,768);
  c.lineCap='round';
  for(let col=0;col<4;col++){
   const count=[246,135,41,16][col];
   for(let j=0;j<count;j++){
    const xf=r()-.5,x=col*256+128,d=xf*208;
    const pitch=(r()-.45)*57;
    const tail=col>1?116:182;
    const y=-5+r()*tail*1.21+Math.abs(xf)*115;
    const tone=Math.floor(119+131*r()),alpha=col===3?.67:col===2?.58:.79;
    c.strokeStyle='rgba('+tone+','+Math.floor(tone*.975)+','+Math.floor(tone*.935)+','+alpha+')';
    c.lineWidth=(col>1?.49:.84)+r()*(col>1?.76:1.39);
    c.beginPath();c.moveTo(x+d*.79,777);
    c.bezierCurveTo(x+d*1.11,586,x+d*.92+pitch*.42,243,x+d*(col?.53:.22)+pitch,y);c.stroke()
   }
  }
  fiberMap=texture(c);fiberMap.anisotropy=6;fiberMap.name='Hair · four lock densities';return fiberMap
 }
 function populate(g,id,extra=false){
  const P=g.attributes.position,flow=[],weight=[],man=id==='kai',braid=id==='ye',tail=id==='lan'||id==='lin';
  const center=new V(0,.063,-.025),v=new V(),t=new V();
  for(let i=0;i<P.count;i++){
   const {x,y,z}=v.fromBufferAttribute(P,i);
   if(!extra){
    if(braid&&y>.014&&z>.024&&x<.025){
     const k=smooth(.021,.077,z)*smooth(.021,-.041,x)*smooth(.145,.065,y);
     v.y+=.0136*k;v.x-=.004*k
    }
    if(braid&&z>.039&&y>.022){
     const edge=.073+.152*v.x+.19*Math.max(0,v.x)+.38*Math.min(0,v.x+.025)+.50*Math.max(0,v.x-.025);
     const a=smooth(.051,.078,z)*smooth(edge+.001,edge-.0043,v.y);
     v.y+=a*.005;v.z-=a*.0011
    }
    if(id==='maya'){
     const t=smooth(0,.12,y);
     v.x*=1+.029*t;v.y+=.0049*t*Math.sin(x*65);v.z-=.002*t
    }
    if(tail&&z<-.106&&y<.042)v.z-=smooth(.042,-.22,y)*(id==='lan'?.008:.018);
    if(braid&&z<-.065&&y<-.054)v.z-=smooth(-.064,-.34,y)*.046;
    if(id==='jay'||man){
     const j=id==='jay',head=smooth(.075,.104,y)*smooth(.05,.081,z);
     const peak=Math.exp(-(((x-.023)/.025)**2));
     const wave=(j?.0042:.0028)*Math.sin((j?82:111)*x+.69);
     const line=(j?.0056:.0024)-.0048*peak+wave;
     v.y+=head*line*(1.-smooth(.129,.155,y));
     v.z+=head*(j?.0016:-.0029)*smooth(.096,.131,y)
    }
    if(id==='ning'||man||id==='jay'){
     const h=smooth(.073,.145,y)*smooth(-.013,.082,z);
     v.y+=h*(id==='ning'?.003:man?-.0015:.005);
     v.x-=h*.0049
    }
    P.setXYZ(i,v.x,v.y,v.z)
   }
   if(extra&&id==='maya'){
    const taper=smooth(.1,.034,y);
    v.x*=.976-.182*taper;
    v.y+=.0041*taper;
    v.z+=.0025*taper;
    P.setXYZ(i,v.x,v.y,v.z)
   }
   if(extra&&!['maya','ning','jay','kai'].includes(id)){
    const retreat={lan:10,lin:10,ye:-2,shen:1}[id];
    const c=smooth(-.014,.048,z);
    const upper=smooth(.052,.122,y),crown=smooth(.079,.146,y);
    v.x*=1-(.023+.064*upper)*c;
    v.y-=(retreat*.00073)*crown;
    v.z-=c*(.002+retreat*.001*upper);
    if(y>.07&&z>.013){
     if(id==='lin'||id==='ye')v.z-=smooth(.069,.093,y)*(id==='lin'?.0024:.00273);
     if(id==='jay'||man){
      v.x*=.956;v.y-=smooth(.139,.175,y)*.0052;
     }
    }
    if(id==='shen'&&x<0)v.y-=smooth(.096,.141,y)*.007;
    if(id==='jay'||man){
     v.x*=1.-.107*smooth(.045,.078,Math.abs(x));
     v.z-=.012*smooth(.056,.074,Math.abs(x))*c;
     if(y<.11&&Math.abs(x)>.062)v.x*=.946
    }
    if(id==='lin'&&y<.064&&z>.011){v.x*=1.051;v.z+=.0041}
    if(id==='lan'&&z>0&&y>.105){v.y-=.003*smooth(.105,.128,y);v.z-=.003}
    if(id==='shen'){v.x*=1+.032*c;v.z-=.001*smooth(.052,.09,y)*c}
    if(id==='ye'&&z>.025){v.x*=1+.067*c;v.z+=.00084*c}
    P.setXYZ(i,v.x,v.y,v.z)
   }
   const fallLong=braid?smooth(-.026,-.433,y)*smooth(-.058,-.115,z):tail?smooth(.091,-.224,y)*smooth(-.077,-.128,z):0;
   const flick=extra?smooth(.138,.018,y)*smooth(-.041,.036,z):0;
   weight.push(fallLong,flick);
   if(!extra){
    v.sub(center).normalize();
    t.set(id==='ye'?-.53:.15,-v.z*.87,v.y);
    if(y<.1&&z<.014)t.set(.03,-1.,-.07);
    else if(z>.012)t.set(id==='ye'?-.69:id==='ning'?-.42:.15,-v.z,v.y);
    t.addScaledVector(v,-t.dot(v)).normalize();
    flow.push(t.x,t.y,t.z)
   }
  }
  if(!extra)g.setAttribute('comb',new T.Float32BufferAttribute(flow,3));
  g.setAttribute('loose',new T.Float32BufferAttribute(weight,2));
  P.needsUpdate=true;g.computeBoundingSphere()
 }
 function cards(id){
  const pos=[],uv=[],ids=[],tangents=[],r=prng(Object.keys(tones).indexOf(id)*2209+319);
  const point=new V(),tangent=new V(),side=new V(),last=new V(),surface=new V();
  
  // Guide points are measured in the coordinate frame of the portrait in mm.
  function lock(path,w,opacity=0,detail=11,bow=0){
   const curve=new T.CatmullRomCurve3(path.map(p=>new V(...p)));
   const n=w<5?1:2;
   const column=clamp(opacity,0,3);
   last.set(0,0,0);
   for(let j=0;j<=detail;j++){
    const v=j/detail;
    curve.getPoint(v,point);curve.getTangent(v,tangent);
    surface.set(point.x*1.38,Math.max(point.y-62,-31),point.z+25).normalize();
    if(point.z< -110&&point.y<0)surface.set(point.x*.03,.1,-1).normalize();
    side.crossVectors(tangent,surface).normalize();
    if(side.dot(last)<0)side.negate();
    if(j>0)side.lerp(last,.19).normalize();
    last.copy(side);
    const broad=(.376+.624*smooth(0,.41,v))*(1-.897*smooth(.39,1.,v));
    const half=w*broad;
    for(let k=0;k<=n;k++){
     const f=k*2/n-1,m=f*half+(bow*Math.sin(PI*v));
     const height=(1-f*f)*half*.132;
     pos.push(.001*(point.x+side.x*m+surface.x*height),.001*(point.y+side.y*m+surface.y*height),.001*(point.z+side.z*m+surface.z*height));
     uv.push((column+.011+k/n*.978)/4,v);
     tangents.push(tangent.x,tangent.y,tangent.z);
     if(j&&k){
      const end=pos.length/3-1,a=end-n-2;
      ids.push(a,end-1,end,a,end,a+1)
     }
    }
   }
   
  }
  function bundle(path,w,amount=3){
   lock(path,w,0,15);
   for(let k=0;k<amount;k++){
    const phase=k%2?1:-1,off=(.28+.51*r())*w*phase;
    const path2=path.map(([x,y,z],j)=>{
     const a=j/(path.length-1),s=.25+Math.sin(.5*PI*a)*.75;
     const rand=w*(r()-.5)*.46;
     return [x+off*s,y+s*rand+(a>.72?w*(r()-.5)*.92:0),z+s*(2.8+rand*.58)]
    });
    lock(path2,w*(k===0?.61:.32),k===0?1:k<3?2:3,12,off*.19)
   }
 }
 function sideLocks(sign,low,long=false){
  const oriented=p=>p.map(([x,y,z])=>[x*sign,y,z]);
  const a=low?2:0;
  bundle(oriented([[52,131,39],[65,108,59],[75,86,35+a],[73,59,25+a],[70,41,17+a]]),9,2);
  if(long)bundle(oriented([[51,125,45],[64,92,51],[66,60,40],[62,42,29],[67,21,27],[66,-8,23]]),5.7,3);
  else lock(oriented([[67,94,22],[75,81,26],[73,58,21],[71,34,15]]),4,2,9);
 }
 function curtain(){
  // The front pieces fan out from an off-centre part. The shortest ones
  // turn into the temple. Only a few tips drop down over the forehead.
  for(let j=0;j<22;j++){
   const a=(j+.4*r())/22,u=1-a;
   const front=90-31*a**1.42;
   const end=-16-56*a**.6,fly=j%4===1,low=73+16*a+r()*13;
   const p=fly?1.5+r()*4:0;
   const z=94-43*a+.29*(88-low);
   lock([[27,124+26*a,37-14*a],[29-5*a,141+7*a,63-19*a],
    [14-16*a,144+15*a,75-18*a+p],[1-26*a,131+17*a,front+p],
    [-9-35*a,114+17*a,front+2+p],[end+10,96+13*a,z+1+p],
    [end,low+1,z+1+p],[end-7,low-r()*13,z-4+p]],
    fly?3.2:6+r()*3.8,fly?2:j%4===0?0:1,16)
  }
  for(let j=0;j<11;j++){
   const t=(j+r())/11,d=(r()-.5)*6;
   lock([[24,113+19*t,37-11*t],[30+d,136+9*t,55-15*t],
     [49,132+10*t,67-12*t+d],[60+t*6,110+13*t,64-12*t],[67+6*t,93+14*t,48-14*t],
     [70+4*t,67+21*t+d,28-14*t]],5+4*r(),j%5<4?1:0,13)
  }
  for(const s of [-1,1])for(let j=0;j<9;j++){
   const t=j/9;
   lock([[28,141,27],[s*28,146+t*9,63],[s*47,118+t*22,71-t*3],
   [s*(64+4*t),85+26*t,60-t*4],[s*(64+8*t),63+32*t,40]],3.1+r()*2.4,2,14)
  }
 }
 function fringe(){
  // A curved section turns from above the right temple, crosses the parting
  // and tapers to individual hairs along the far cheek. Guides hug the braid.
  for(let j=0;j<28;j++){
   const q=(j+r()*.76)/28,p=q**1.14,d=(r()-.39)*2.2,k=j%6===2,wind=k?3.8:0;
   const bend=-8+q*21;
   const path=[
    [36+15*q,110+q*26,46-17*q],
    [36+9*q,108+q*32,79-16*q],
    [23+6*q,86+q*39,97-7*p+d],
    [3-9*p,72+q*36+d,104+d+wind],
    [-15-19*p,67+q*32+d,104-3*p+d+wind],
    [-34-22*p,61+q*22+d,96-2*p+wind],
    [-52-19*p,49+q*12+d,81+wind-4*p],
    [-65-13*p,28+q*14+d,63-9*p+wind],
    [-63-13*p,6+bend,45-6*p]
   ];
   if(j%4===0)path.splice(6,3,[-53-p*19,43+d+23*p,71+2*p]);
   lock(path,k?2.7:4.71+r()*3.15,k?2:j%3===0?0:1,21)
  }
  for(let j=0;j<8;j++){
   const q=j/8;
   lock([[45,112,55],[50+3*q,91,68],[57+6*q,72,69],[58+12*q,54,58],[60+9*q,27,46],[68+11*q,4,23],[59+12*q,-14,4]],
   4.9+r()*4,j%3?1:2,14)
  }
 }
 function swept(){
  for(let j=0;j<37;j++){
   const k=(j+r()*.6)/37,x=-70+134*k,q=(x/70)**2,d=(r()-.4)*8;
   const v=Math.cos(k*11.43)*7;
   const fly=j%5===1;
   const z=110-37*q;
   lock([[x*.51+17,129,13],[x*.79+17,148-21*q,62-15*q],
    [x*.93+9,138-29*q,93-18*q+d*.3],[x-8,116+v-22*q,z-2+d],
    [x-11,97+v-13*q,z+1+d],[x,77+v-10*q+d,z-8+d],[x+4,65+v-9*q+d,z-20]],
    fly?2.7:7.5+r()*4.9,fly?2:j%3?1:0,16)
  }
 }
 function brushed(high){
  // A low, textured crew cut and a higher swept-back silhouette share
  // the same graded hairline around the ears.
  for(let j=0;j<44;j++){
   const x=(2*(j+.7*r())/44-1)*60;
   const ratio=x/60,q=ratio*ratio,style=high?1:0;
   const k=(.4+r()*.6)*(high?12:3),fly=j%4===2?3:0;
   const z=75-31*q;
   const y=110-13*q+4*r();
   const amp=high?.99:.77;
   const top=159-q*39+k;
   const pts=[[x,y-8,z-14],[x,y+6,z-1],[x+(high?3:-2),y+13+4*r(),z+(high?7:2)+fly],
    [x+style*3,131-17*q+k*.3,z+2+fly],[x-amp*7,149-18*q+k,55-17*q+k*.4+fly],
    [(x-5)*.94,top,32-16*q+fly],[(x+7)*.94,top+5*(1-q),6],[(x+10)*.98,top-8,-45],[x,113,-59]];
   lock(pts,fly?3.1:3.8+r()*5,fly?2:1,15)
  }
  for(const s of [-1,1])for(let j=0;j<16;j++){
   const a=j/16;
   const u=68-6*a;
   lock([[s*(59-6*a),70+42*a,26+24*a],[s*(64-8*a),86+36*a,40+9*a],
    [s*(70-9*a),86+39*a,31+17*a],[s*(76-10*a),82+40*a,12+19*a],
    [s*(79-14*a),86+40*a,-16],[s*u,88+35*a,-54]],4.3+r()*3,j%4?1:2,12)
  }
 }
 switch(id){
  case 'ning':
   curtain();
   sideLocks(-1);sideLocks(1);break;
  case 'jay':brushed(true);break;
  case 'kai':brushed(false);break;
  case 'shen':
   swept();
   for(let j=0;j<9;j++){
    const x=(j-4)*15,z=85+9*Math.cos(x*.026),off=Math.cos(j*2.17)*11;
    bundle([[x-4,156,17],[x-6,126+off*.7,74],[x+5,112+off*.6,z+3],[x+6,96+off,z+2],[x-11,83+off,z-9]],13+r()*5,2)
   }
   sideLocks(1);sideLocks(-1);break;
  case 'ye':
   fringe();
   bundle([[32,136,29],[4,140,76],[-37,108,103],[-65,66,90],[-67,11,56],[-52,-34,34]],20,4);
   bundle([[33,143,12],[23,126,76],[6,94,95],[-23,83,93],[-57,61,74]],10,4);
   bundle([[44,129,36],[62,100,66],[68,60,56],[72,19,43],[69,-20,24],[38,-42,-13]],11,3);
   for(let k of [-1,1])for(let j=0;j<10;j++){
    const d=6*j+12;
    lock([[k*32,132,32],[k*71,94,d],[k*(82+r()*16),38,d-12],[k*84,-12,d-26],[k*53,-42,d-47],[k*26,-61,-48]],6,2,14)
   }
   break;
  case 'lin':
   // A parted curtain with two soft tendrils on either side of the face.
   bundle([[5,128,47],[-16,117,80],[-45,92,73],[-65,62,47]],15,3);
   bundle([[9,142,32],[-10,132,72],[-23,111,91],[-48,91,82],[-68,62,42],[-69,28,14]],16,4);
   bundle([[7,146,30],[-19,134,75],[-47,122,82],[-64,88,65],[-71,57,31]],19,4);
   bundle([[13,143,27],[31,128,79],[52,102,83],[63,81,66],[67,58,44],[63,17,20]],19,5);
   bundle([[11,138,36],[17,129,79],[28,104,92],[48,82,85],[66,46,47]],10,3);
   for(let k of [-1,1]){
    sideLocks(k,true,true);
    bundle([[k*62,107,46],[k*74,62,34],[k*69,31,44],[k*66,17,41],[k*65,-3,29],[k*61,-15,22]],5.1,2)
   }
   break;
  case 'lan':
   for(let k of [-1,1]){
    bundle([[k*31,124,44],[k*59,92,52],[k*67,68,41],[k*68,40,23],[k*63,16,21]],6.8,3);
    for(let j=0;j<9;j++){
     const x=k*(j*6+4),a=j/9;
     lock([[x,116-20*a,70-14*a],[x*1.17,136-22*a,65-12*a],[x*1.27,158-27*a,22],[x*1.26,156-23*a,-39],[x*.8,117,-92]],9,2,10)
    }
   }
   break;
  case 'maya':
   // Several short arcs around a close-cut natural crown.
   for(let j=0;j<11;j++)for(let i=0;i<19;i++){
    const v=i/19*2*PI+r()*.19;
    const edge=1.3+.52*(1-Math.sin(v))-.16*Math.cos(v)**2;
    const u=(.48+r()*.36+j)/11*edge;
    const x=94*Math.sin(u)*Math.cos(v),y=64+119*Math.cos(u),z=-25+112*Math.sin(u)*Math.sin(v);
    const d=r()*4+3,pts=[],out=new V(x*.012,(y-89)*.01,(z+21)*.01).normalize();
    const t=new V(Math.cos(v),.3,Math.sin(v)).cross(out).normalize(),l=t.clone().cross(out);
    for(let k=0;k<5;k++){
     const a=k*1.74;
     pts.push(new V(x,y,z).addScaledVector(out,-11+Math.sin(k*.69)*18).addScaledVector(t,d*Math.sin(a)).addScaledVector(l,d*Math.cos(a)).toArray())
    }
    lock(pts,5.41,0,8)
   }
   break
 }
 if(id==='lin'||id==='lan')for(let j=0;j<16;j++){
  const k=j%2?1:-1,x=(3+r()*22)*k,high=id==='lan'?12:0,z=id==='lan'?-15:0;
  const y=-152+high-r()*68;
  lock([[0,83,-104],[x*.63,59+high,-123+z],[x*1.19,8+high,-137+z],[x*1.28,-68+high,-144+z],[x*.71,y+32,-153+z],[x*.47,y,-139+z]],4.9,j%3?2:3,15)
 }
 const g=new T.BufferGeometry();
 for(const [name,arr,w] of [['position',pos,3],['comb',tangents,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,w));
 g.setIndex(ids);g.computeVertexNormals();populate(g,id,true);return g
 }
 function curls(hair){
  const pos=[],ids=[],uv=[],n=68,m=32,r=prng(97514);
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/m,t=2*PI*(u-.5),c=Math.cos(t),s=Math.sin(t);
   const radius=v*(1.387+.549*(1-c)-.171*s**2+.037*Math.cos(t*9));
   const x=Math.sin(radius)*s,z=Math.sin(radius)*c,y=Math.cos(radius);
   const knot=Math.sin(x*19+y*23-z*2)*Math.cos(27*z+x*5+y*18)+.78*Math.cos(y*53-z*28);
   const taper=smooth(0,.62,v)*smooth(.98,.48,v);
   const d=.987+knot*.014+.037*taper;
   pos.push(.094*x*d*(1-.134*smooth(.61,1.,v)),.064+.119*y*d,-.025+.112*z*d);
   uv.push(u*4,v*2);
   if(i&&j){const b=pos.length/3-1,a=b-n-2;ids.push(a,b-1,b,a,b,a+1)}
  }
  const g=hair.geometry=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(ids);g.computeVertexNormals();
  const canvas2d=canvas(512);
  canvas2d.fillStyle='#39231f';canvas2d.fillRect(0,0,512,512);
  for(let j=0;j<6300;j++){
   const cx=r()*512,cy=r()*512,size=r()*8+3,off=r()*2*PI;
   const tone=31+r()*68;
   canvas2d.strokeStyle='rgba('+tone+', '+tone*.79+', '+tone*.73+', .58)';
   canvas2d.lineWidth=r()*1.44+.72;
   canvas2d.beginPath();canvas2d.arc(cx,cy,size,off,off+PI*1.591);canvas2d.stroke()
  }
  const map=texture(canvas2d,true);hair.material.map=hair.material.emissiveMap=map
 }
 // Fit each lock against the hairstyle in projective space. Sampling along the
 // scalp normal avoids a detached sheet when the face turns in profile.
 function surface(g,cap,id){
  if(id==='maya')return;
  const p=cap.attributes.position.array,ix=cap.index.array;
  const grid=48,scale=7,mid=grid*.5,range=grid-1;
  const bins=Array.from({length:grid*grid},()=>[]);
  const px=[],py=[],iz=[];
  const X=(x,z)=>mid+scale*x/(z+.028);
  const Y=(y,z)=>mid+scale*(y-.061)/(z+.028);
  for(let i=0;i<p.length;i+=3){
   px.push(X(p[i],p[i+2]));py.push(Y(p[i+1],p[i+2]));iz.push(1/(p[i+2]+.028))
  }
  for(let k=0;k<ix.length;k+=3){
   const a=ix[k],b=ix[k+1],c=ix[k+2];
   if(iz[a]<0||iz[b]<0||iz[c]<0||Math.max(iz[a],iz[b],iz[c])>64)continue;
   const x0=Math.max(0,Math.floor(Math.min(px[a],px[b],px[c]))),x1=Math.min(range,Math.floor(Math.max(px[a],px[b],px[c])));
   const y0=Math.max(0,Math.floor(Math.min(py[a],py[b],py[c]))),y1=Math.min(range,Math.floor(Math.max(py[a],py[b],py[c])));
   const A=py[b]-py[c],B=px[c]-px[b],C=py[c]-py[a],D=px[a]-px[c],tot=A*D-B*C;
   if(Math.abs(tot)<1e-8)continue;
   // A*D-B*C is the signed area of the projected triangle.
   const face=[A/tot,B/tot,C/tot,D/tot,px[c],py[c],iz[a],iz[b],iz[c]];
   for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)bins[i+j*grid].push(face)
  }
  const P=g.attributes.position.array,uv=g.attributes.uv;
  for(let i=0,k=0;i<P.length;i+=3,k++){
   const x=P[i],y=P[i+1],z=P[i+2];
   if(z<.003||y<.022)continue;
   const u=X(x,z),v=Y(y,z);
   if(u<0||u>=grid||v<0||v>=grid)continue;
   let top=0;
   for(let f of bins[Math.floor(u)+Math.floor(v)*grid]){
    const a=u-f[4],b=v-f[5],l=f[0]*a+f[1]*b;
    if(l<0||l>1)continue;
    const m=f[2]*a+f[3]*b;
    if(m<0||l+m>1)continue;
    top=Math.max(top,1/(f[6]*l+f[7]*m+f[8]*(1-l-m)))
   }
   if(top<=.026)continue;
   const r=z+.028,gap=r-top;
   const d=uv.getX(k)*4,f=uv.getY(k);
   const loose=d>=2,reach=smooth(.027,.068,y)*smooth(.003,.034,z);
   // Fine flyaway hairs can stand off the head a little farther.
   const raise=loose?.00283:.00115;
   const lift=raise*(.73+.32*Math.cos((d%1-.5)*PI)-.19*Math.sin(25*f));
   const w=smooth(-.017,-.0026,gap)*smooth(.001,.174,f);
   const offset=gap>raise?lift+Math.min(.00136,gap*.063):lerp(gap,lift,w*.863);
   const t=reach*((top+offset)/r-1);
   P[i]+=x*t;P[i+1]+=(y-.061)*t;P[i+2]+=r*t
  }
  g.computeVertexNormals();g.computeBoundingSphere()
 }
 // Soft contact under the fringe and beside the ear. Project the local
 // hair mesh towards the skin from a small fan of sky directions. One byte
 // per face vertex replaces per-character shadow maps and extra draw calls.
 function occlusion(spec,hair){
  const face=spec.pieces.find(([name])=>name.endsWith('-skin'))[1];
  const F=face.attributes.position,P=hair.attributes.position.array,I=hair.index.array;
  const points=F.count,out=new Float32Array(points);
  const origin=new V(...spec.joints.head).add(new V(...spec.eye));
  const A=[],B=[],C=[];
  for(let i=0;i<points;i++){
   A.push((F.getX(i)-origin.x)/spec.faceScale);
   B.push((F.getY(i)-origin.y)/spec.faceScale+.045);
   C.push((F.getZ(i)-origin.z)/spec.faceScale+.063)
  }
  const N=112,S=241;
  const layers=new Float32Array(N*N);
  const U=new Float32Array(P.length/3),W=new Float32Array(P.length/3);
  const fan=[[-.81,.31],[-.56,.757],[-.274,.16],[.095,.536],[.42,.98],[.64,.369],[.97,.147]];
  for(const [sx,sz] of fan){
   layers.fill(-1);
   const u=(x,y)=>N*.5+S*(x-sx*(y-.067)),v=(z,y)=>N*.5+S*(z-sz*(y-.067));
   for(let i=0;i<P.length;i+=3){
    U[i/3]=u(P[i],P[i+1]);W[i/3]=v(P[i+2],P[i+1])
   }
   for(let i=0;i<I.length;i+=3){
    const a=I[i],b=I[i+1],c=I[i+2];
    const ya=P[3*a+1],yb=P[3*b+1],yc=P[3*c+1];
    if(Math.max(ya,yb,yc)<.002)continue;
    const i0=Math.max(Math.ceil(Math.min(U[a],U[b],U[c])),0),i1=Math.min(Math.max(U[a],U[b],U[c]),N-1);
    const j0=Math.max(Math.ceil(Math.min(W[a],W[b],W[c])),0),j1=Math.min(Math.max(W[a],W[b],W[c]),N-1);
    const ax=W[b]-W[c],az=U[c]-U[b],bx=W[c]-W[a],bz=U[a]-U[c];
    const area=ax*bz-az*bx;
    if(Math.abs(area)<.000001)continue;
    for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){
     const x=k-U[c],z=j-W[c],p=(ax*x+az*z)/area,q=(bx*x+bz*z)/area;
     if(p<0||q<0||p+q>1)continue;
     const m=j*N+k;
     layers[m]=Math.max(layers[m],ya*p+yb*q+yc*(1-p-q))
    }
   }
   for(let i=0;i<points;i++){
    if(B[i]<-.01)continue;
    const x=u(A[i],B[i]),z=v(C[i],B[i]);
    const j=Math.floor(z),k=Math.floor(x);
    if(j<0||j>=N-1||k<0||k>=N-1)continue;
    const shade=t=>{
     const height=layers[t]-B[i];
     return smooth(-.004,.003,height)*smooth(.109,.022,height)
    };
    const h=j*N+k,w=lerp(lerp(shade(h),shade(h+1),x-k),lerp(shade(h+N),shade(h+N+1),x-k),z-j);
    out[i]+=w/fan.length
   }
  }
  // A short filter on the actual mesh smooths the sampled sun directions
  // along temples without blurring light across the volume of the head.
  const ring=face.index.array,smoothed=new Float32Array(points),arity=new Uint16Array(points);
  for(let k=0;k<3;k++){
   smoothed.fill(0);arity.fill(0);
   for(let i=0;i<ring.length;i+=3){
    const m=ring[i],n=ring[i+1],p=ring[i+2];
    smoothed[m]+=out[n]+out[p];smoothed[n]+=out[p]+out[m];smoothed[p]+=out[m]+out[n];
    arity[m]+=2;arity[n]+=2;arity[p]+=2
   }
   for(let i=0;i<out.length;i++)if(arity[i])out[i]=lerp(out[i],smoothed[i]/arity[i],.659)
  }
  const bytes=new Uint8Array(points);
  for(let i=0;i<points;i++){
   const front=smooth(-.022,.055,C[i]);
   bytes[i]=Math.round(255*Math.min(1,out[i])*(.218+.782*front)*smooth(-.01,.048,B[i]))
  }
  face.setAttribute('occlusionHair',new T.BufferAttribute(bytes,1,true))
 }
 // Unwrap just the hair into a small radial depth field. Guides start at
 // the actual edge of each cut, not an assumed circle around the forehead.
 function crest(cap){
  const W=128,H=83,N=W*H,r=new Float32Array(N);
  const p=cap.attributes.position,a=cap.index.array;
  const scale=[82,112,108];
  const v=Array.from({length:p.count},(_,j)=>{
   const x=p.getX(j)/.082,y=(p.getY(j)-.054)/.112,z=(p.getZ(j)+.026)/.108;
   return [W*(.5+Math.atan2(x,z)/(PI*2)),Math.atan2(Math.hypot(x,z),y)*H/PI,Math.hypot(x,y,z)]
  });
  for(let k=0;k<a.length;k+=3){
   const [u,t,r0]=v[a[k]],[x,y,r1]=v[a[k+1]],[z,q,r2]=v[a[k+2]];
   const left=Math.ceil(Math.min(u,x,z)),right=Math.floor(Math.max(u,x,z)),low=Math.ceil(Math.min(t,y,q)),hi=Math.floor(Math.max(t,y,q));
   if(right-left>W*.47||Math.min(r0,r1,r2)>1.22)continue;
   const A=y-q,B=z-x,C=q-t,D=u-z,h=A*D-B*C;
   if(Math.abs(h)<1e-6)continue;
   for(let i=left;i<=right;i++)for(let j=low;j<=hi;j++){
    const m=(A*(i-z)+B*(j-q))/h,n=(C*(i-z)+D*(j-q))/h;
    if(m<0||n<0||m+n>1)continue;
    const d=r0*m+n*r1+(1-m-n)*r2;
    if(d>.694&&d<1.307)r[i+j*W]=Math.max(r[i+j*W],d)
   }
  }
  const tip=new Float32Array(W);
  for(let i=0;i<W;i++){
   let end=0;
   for(let j=10;j<Math.round(H*.738);j++)if(r[j*W+i]&&r[(j-1)*W+i])end=j;
   tip[i]=end*PI/H;
  }
  // Bridge UV holes and extend the field a few millimetres past the roots.
  for(let k=0;k<4;k++){
   const prev=r.slice();
   for(let j=0,l=0;j<H;j++)for(let i=0;i<W;i++,l++){
    let val=0,n=0;
    const mean=q=>{if(q){val+=q;n++}};
    mean(prev[j*W+((i+W-1)%W)]);mean(prev[j*W+(i+1)%W]);
    mean(prev[l-W]);mean(prev[l+W]);
    if(n)r[l]=prev[l]?lerp(prev[l],val/n,.23):val/n
   }
  }
  function edge(t){
   const i=Math.round(W*(.5+t/(2*PI)));
   return (.5*tip[i]+.25*(tip[i-1]+tip[i+1]))||1.115
  }
  function at(t,u,lift){
   if(u<0){u=-u;t+=PI}
   const a=(W*(.5+t/(2*PI))+W)%W,b=u*H/PI,i=a|0,j=b|0;
   const U=j=>lerp(r[i+j*W]||1,r[(i+1)%W+j*W]||1,a-i);
   const d=lerp(U(j),U(j+1),b-j),h=Math.sin(u);
   const x=Math.sin(t)*h,y=Math.cos(u),z=Math.cos(t)*h;
   return new V(x*(scale[0]*d+lift),54+y*(scale[1]*d+lift),-26+z*(scale[2]*d+lift))
  }
  return {edge,at}
 }
 // Narrow, intersecting ribbons make small irregular groups of strands.
 // Work in head space and append to the existing transparent draw.
 function finishHair(g,cap,id){
  if(id==='maya')return;
  const {edge,at}=crest(cap),rnd=prng(13808+id.charCodeAt(0)*19);
  const v=g.attributes,tri=Array.from(g.index.array);
  const pos=Array.from(v.position.array),uv=Array.from(v.uv.array);
  const comb=Array.from(v.comb.array),loose=Array.from(v.loose.array);
  const waves=id==='jay',fade=id==='kai',parted=id==='ning'||id==='lin';
  const bangs=id==='ye'||id==='shen';
  const loft={ning:8.1,ye:4.8,jay:15,shen:6.4,lin:4.8,lan:3.3,kai:6.6}[id];
  const pivot=({ning:.198,ye:.516,jay:.422,shen:-.33,lin:-.106,lan:.061,kai:-.069})[id];
  const total=waves?139:103;
  const tangent=new V(),out=new V(),side=new V(),last=new V(),p=new V();
  for(let m=0;m<total;m++){
   const fly=m%4===2;
   const a=2.92*((m+rnd())/total-.5),k=Math.sign(a-pivot),sideburn=smooth(.58,1.09,Math.abs(a));
   const start=clamp(edge(a),.841,1.214+.782*smooth(.32,1.2,Math.abs(a)));
   // Stop the swept side above the helix of the ear. Separate side locks
   // taper into the temple below this guide.
   const earCap=1.337+.119*sideburn+.064*Math.sin(7*a+.09);
   const u0=Math.min(start,earCap)+(fly?.026:.013)-rnd()*.049;
   const fan=waves?-.495+.143*Math.cos(a*4):parted||bangs?.117+.73*k:fade?.209:-.11*Math.sin(a);
   const reach=lerp(.958+rnd()*.32,.44+rnd()*.331,sideburn);
   const amp=(.58+.53*rnd())*(fly?1.16:1)*loft*(1.-.638*sideburn);
   const shift=(rnd()-.5)*.132,density=fly?2:m%3?1:0,phase=rnd()*Math.PI*2;
   const width=(fly?2.7:5.3)*(1+.693*rnd());
   const n=fly?1:2,steps=waves?15:11,points=[];
   for(let j=0;j<=steps;j++){
    const t=j/steps,w=Math.sin(t*PI);
    const flow=lerp(fan,k*1.16,sideburn);
    const swirl=Math.sin(t*8.+phase*.457+a*6.3);
    const s=a+flow*t+shift*w+(waves?.099:.033)*swirl*w;
    const u=u0-t*reach+(waves?.046:.017)*w*swirl;
    const weight=Math.pow(w,.619);
    const tips=1.-smooth(.66,1,t);
    const rise=amp*(.85+(waves?.34:.19)*Math.sin(t*10.76+phase));
    const y=-3.17+weight*(rise+4.51)-(.18+1.08*sideburn)*(1.-tips);
    points.push(at(s,u,y))
   }
   if(bangs&&sideburn<.64)points.reverse();
   last.set(0,0,0);
   for(let j=0;j<=steps;j++){
    const t=j/steps,spot=points[j];
    tangent.subVectors(points[Math.min(steps,j+1)],points[Math.max(0,j-1)]).normalize();
    out.set(spot.x*1.4,spot.y-54,spot.z+26).normalize();
    side.crossVectors(tangent,out).normalize();
    if(side.dot(last)<0)side.negate();
    if(j)side.lerp(last,.228).normalize();
    last.copy(side);
    const half=width*(.32+.68*Math.sin(PI*t)**.528);
    for(let i=0;i<=n;i++){
     const q=i*2/n-1;
     p.copy(spot).addScaledVector(side,q*half).addScaledVector(out,half*.159*(1-q*q));
     pos.push(p.x*.001,p.y*.001,p.z*.001);
     comb.push(tangent.x,tangent.y,tangent.z);
     uv.push((density+.014+.972*i/n)/4,t);
     loose.push(0,(.014+Math.sin(t*PI)*.105)*(fly?1.32:.83));
     if(i&&j){
      const w=pos.length/3-1,z=w-n-2;
      tri.push(z,w-1,w,z,w,z+1)
     }
    }
   }
  }
  g.deleteAttribute('normal');
  for(const [name,arr,width]of [['position',pos,3],['uv',uv,2],['comb',comb,3],['loose',loose,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,width));
  g.setIndex(tri);g.computeVertexNormals();g.computeBoundingSphere()
 }
 // Loose waves and coiled fades share the existing hair material and draw.
 function finishStyle(g,cap,id){
  const high=id==='kai',close=id==='jay',long=id==='lin',part=id==='ning';
  if(!high&&!close&&!long&&!part&&id!=='ye')return;
  const {edge,at}=crest(cap),rnd=prng(250108+id.charCodeAt(1)*71);
  const v=g.attributes,tri=Array.from(g.index.array);
  const pos=Array.from(v.position.array),uv=Array.from(v.uv.array);
  const comb=Array.from(v.comb.array),loose=Array.from(v.loose.array);
  const dir=new V(),across=new V(),pt=new V(),prev=new V(),normal=new V();
  // Keep one strand basis oriented across the curve, even on a tight turn.
  function blade(points,width,layer,flutter,round=false){
   const N=round?2:1,n=points.length-1;
   prev.set(0,0,0);
   for(let j=0;j<=n;j++){
    const a=points[j],t=j/n;
    dir.subVectors(points[Math.min(j+1,n)],points[Math.max(0,j-1)]).normalize();
    normal.set(a.x*1.2,Math.max(a.y-61,-23),a.z+22).normalize();
    if(flutter&&a.y<35)normal.set(a.x*.0041,0,a.z< -42?-1:1).normalize();
    across.crossVectors(dir,normal).normalize();
    if(across.dot(prev)<0)across.negate();
    if(j)across.lerp(prev,flutter?.262:.153).normalize();
    prev.copy(across);
    const half=width*(.41+.59*Math.sin(Math.PI*t)**.444)*(1.-.71*smooth(.78,1.,t));
    for(let i=0;i<=N;i++){
     const f=2*i/N-1;
     pt.copy(a).addScaledVector(across,f*half).addScaledVector(normal,.167*(1.-f*f)*half);
     pos.push(pt.x*.001,pt.y*.001,pt.z*.001);
     uv.push((layer+.011+i/N*.978)/4,flutter?.042+.875*t:.037+.929*t);
     comb.push(dir.x,dir.y,dir.z);
     const tail=smooth(49,-181,a.y);
     loose.push(flutter*tail,.1+.326*t);
     if(i&&j){const q=pos.length/3-1,h=q-N-2;tri.push(h,q-1,q,h,q,h+1)}
    }
   }
  }
  function sweep(path,w,loose,layer=0){
   const spline=new T.CatmullRomCurve3(path.map(p=>new V(...p)));
   blade(spline.getPoints(path.length*2+1),w,layer,loose,w>4.2)
  }
  if(high||close){
   const count=high?424:345;
   for(let k=0;k<count;k++){
    const phi=((k*2.399963+PI*rnd()*.091+PI)%(2*PI))-PI;
    const max=Math.min(1.48,edge(phi)-.029);
    const u=Math.acos(1-(1-Math.cos(max))*Math.min(1,(k+rnd())/count));
    const taper=smooth(1.47,.824,u),s=Math.sin(phi),c=Math.cos(phi);
    const rad=(high?6.24:4.19)*(1.02+rnd()*.51)*(.47+.53*taper);
    const length=(high?12.7:7.8)*(.56+.44*taper)*(.71+.49*rnd());
    const origin=at(phi,u,-1.1),out=new V(s*Math.sin(u),Math.cos(u),c*Math.sin(u));
    const across=new V(c,0,-s),down=across.clone().cross(out);
    const phase=rnd()*PI*2,loop=PI*(high?2.51:1.89),curve=[];
    for(let j=0;j<=10;j++){
     const t=j/10,b=.04+t*.96,h=phase+b*loop;
     const bulb=.657+.343*Math.sin(t*PI);
     curve.push(origin.clone().addScaledVector(out,-1+Math.sin(Math.PI*.947*t)*length)
      .addScaledVector(across,rad*bulb*Math.cos(h)).addScaledVector(down,rad*bulb*Math.sin(h)))
    }
    blade(curve,rad*(1.34+.71*rnd()),k%5===0?1:0,0,k%6===0)
   }
  }
  if(long){
   // Sweep two layers around the ears, trailing over the upper back.
   for(const k of [-1,1]){
    for(let i=0;i<28;i++){
     const t=(i+.53*rnd())/28,f=Math.cos(t*1.6),s=Math.sin(t*1.62);
     const x=k*(9+79*f),z=-28-101*s,phase=6*t+3*k;
     const end=-155-rnd()*49-32*s;
     const guide=[[k*21,135,7],[x*.69,129,29-95*s],[x*.896,96,z+19],[x,52,z+4],[x*1.058,10,z-1]];
     for(let m=1;m<9;m++){
      const u=m/8,angle=u*7.55+phase,off=4.7+u*9.7;
      guide.push([x*(.998+.093*u)+k*off*Math.sin(angle),10+u*(end-10),z+off*Math.cos(angle)-u*41-49*smooth(.236,.718,u)*(1.-s)])
     }
     sweep(guide,14.71+rnd()*3.48,.71+.29*s,i%4?0:1)
    }
    for(let i=0;i<13;i++){
     const q=rnd(),x=66+q*18,z=-22+q*51,offset=k===1?9:0;
     const path=[[k*6,134,40],[k*41,135,61],[k*68,108,50],[k*(x-4),63,z+29],[k*x,23,z+19],
      [k*(x-7),-17,z+5],[k*(x-1),-47,z-25+offset],[k*(x+13),-79,z-68],[k*(x+4),-125-rnd()*34,z-105]];
     sweep(path,i<10?12.14:3.71,.381,i%3?0:2)
    }
    for(let i=0;i<8;i++){
     const b=rnd()*7;
     sweep([[k*4,133,41],[k*27,131,68],[k*51,109,68+b],[k*59,85,57+b],[k*65,56,48+b],[k*63,34,39+b],[k*65,8,34+b],[k*60,-4-rnd()*28,28]],3+rnd()*4,.11,i%3?1:2)
    }
   }
  }
  if(part){
   // Offset forelock and split ends follow the measured curved hairline.
   for(let k of [-1,1])for(let j=0;j<25;j++){
    const t=(j+rnd()*.84)/25,side=k>0?1:-1;
    const angle=.049+k*(.12+.83*t),arc=edge(angle);
    const reach=(1.-t)*(k<0?12:6)+rnd()*4.9+3*Math.sin(t*8.2);
    const curve=[];
    for(let i=0;i<=16;i++){
     const f=i/16,w=Math.sin(f*PI);
     const a=angle+side*(-.142+.163*f+.061*Math.sin(PI*f*1.58))+.009*Math.cos(f*7.87+t);
     const u=arc-(1-f)**1.38*.78+reach/110*smooth(.52,1.,f);
     curve.push(at(a,u,-3.6+9.53*w+(2.82+rnd())*f))
    }
    blade(curve,2.46+rnd()*2.12,j%3?1:2,.033)
   }
  }
  if(id==='ye'){
   for(let k of [-1,1])for(let j=0;j<11;j++){
    const r=j/11,x=77+7*r,z=-21+49*r;
    sweep([[k*36,128,37],[k*69,103,44],[k*x,55,z+25],[k*84,18,z+11],[k*(x-2),-17,z],[k*62,-46,z-8-rnd()*9],[k*50,-48-rnd()*21,z+13]],7+rnd()*8,.132,j%3?0:1)
   }
  }
  g.deleteAttribute('normal');
  for(const [name,arr,width]of [['position',pos,3],['uv',uv,2],['comb',comb,3],['loose',loose,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,width));
  g.setIndex(tri);g.computeVertexNormals();g.computeBoundingSphere()
 }
 function apply(w){
  for(const [id,spec] of w.models){
   const head=Portraits.models.get(id),hair=head.children.find(o=>Expressions.kind(o.material)==='hair');
   const [base,tone]=tones[id];
   hair.geometry=hair.geometry.clone();hair.material=hair.material.clone();
   if(id==='maya')curls(hair);
   populate(hair.geometry,id);occlusion(spec,hair.geometry);hair.material.color.set(base);hair.material.roughness=.702;
   hair.material.alphaToCoverage=true;
   if(id==='jay'||id==='kai')FaceStudio.normals(hair.geometry);
   hair.material.alphaTest=id==='maya'?.109:.232;hair.material.emissiveIntensity=.024;
   const m=new T.MeshStandardMaterial({color:tone,alphaTest:.033,map:textureLocks(),transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide,roughness:.66,envMapIntensity:.213});
   m.name='People · locks';m.userData.locks=true;
   const ends=new T.Mesh(cards(id),m);surface(ends.geometry,hair.geometry,id);finishHair(ends.geometry,hair.geometry,id);finishStyle(ends.geometry,hair.geometry,id);ends.name='Fine locks';ends.receiveShadow=true;
   head.add(ends)
  }
 }
 // A critically damped root and a delayed tip make acceleration, braking and
 // turns visible even at a low frame rate. x,z are local deflections in metres.
 function update(a,p,dt){
  const hair=a.hairMotion;
  if(!hair)return;
  const v=hair.value,elapsed=a.elapsed,s=p?.gaitSpeed??p?.pace??0;
  const step=p?.cycle==null?elapsed*1.2:p.cycle,phase=step*2*PI;
  const hard=clamp((p?.strength??1)*s*.293,0,1),swivel=a.gaze||0;
  const yaw=a.heading||0;
  const turn=clamp(Motor.turn(a.lastHairYaw??yaw,yaw)/Math.max(.012,dt),-3.6,3.6);
  a.lastHairYaw=yaw;
  const left=.0021*Math.sin(elapsed*2.59)+.017*turn+.022*swivel+hard*.036*Math.sin(phase-.88);
  const behind=.003+.037*hard+.033*hard*(.5+.5*Math.cos(2*phase-.68))+.018*Math.abs(swivel);
  const speed=a.tailVelocity;
  const total=Math.min(dt,.12);
  for(let t=0;t<total;t+=1/100){
   const h=Math.min(.01,total-t);
   speed.x+=(156*(left-v.x)-15*speed.x)*h;
   speed.y+=(299*(behind-v.y)-20*speed.y)*h;
   v.x+=speed.x*h;v.y+=speed.y*h
  }
  v.z=hard;v.w=phase
 }
 const vertex=`
  vComb=normalMatrix*comb;
  float sway=loose.x;
  float tip=loose.y;
  float beat=hairMotion.w;
  vec2 tail=hairMotion.xy;
  transformed.x+=sway*(tail.x+.014*hairMotion.z*sin(beat-1.04-1.45*sway));
  transformed.z-=sway*(tail.y+.015*hairMotion.z*sin(beat*2.-1.81*sway));
  transformed.y+=sway*dot(tail,tail)*2.17;
  transformed.x+=tip*(.112*tail.x+.003*hairMotion.z*sin(beat*1.56+sign(fp.x)));
  transformed.y+=tip*(tail.y*.061);
  transformed.z+=tip*(abs(tail.x)*.078);
  // Let long hair clear the top of the folded shell before it settles
  // down the back. Short cuts, hats and loose front wisps are unaffected.
  if(abs(collarSlot-7.)<.23&&tailCover>0.){
   float back=1.-smoothstep(-.113,-.064,position.z);
   float drop=1.-smoothstep(-.089,.059,position.y);
   float bend=back*drop;
   transformed.z-=tailCover*bend*(1.-.19*sway);
   transformed.y+=.0185*bend;
  }
 `;
 const shade=`
  vec3 hv=normalize(vViewPosition);
  vec3 axis=normalize(vComb+vec3(.0003));
  vec3 halfway=normalize(hv+vec3(-.454,.54,.7));
  float brushedSheen=dot(axis,halfway);
  float strand=pow(max(0.,1.-brushedSheen*brushedSheen),34.);
  float delta=brushedSheen+.295;
  float gold=pow(max(0.,1.-delta*delta),43.);
  float facing=clamp(abs(dot(normal,hv)),0.,1.);
  float rim=pow(1.-facing,3.4);
  float phase=vMapUv.x*1152.+vMapUv.y*3.;
  float detail=1.-smoothstep(.1,4.,fwidth(phase));
  float waviness=(.64+detail*(.12*sin(phase)+.16*cos(phase*2.93)));
  vec3 shine=vec3(.024,.019,.015)*strand+vec3(.019,.01,.006)*gold;
  float streak=.096*detail*cos(phase*1.79+.82*sin(phase*1.23));
  outgoingLight*=1.+streak*1.29;
  outgoingLight+=eyeGain*sheenGain*waviness*(shine*(.28+.72*facing)+vec3(.031,.023,.019)*rim);
 `;
 function taper(s){
  s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',`
   float arch=smoothstep(0.,.238,vMapUv.y)*(1.-smoothstep(.47,.976,vMapUv.y));
   float pos=fract(vMapUv.x*4.);
   float sideFade=smoothstep(.018,.222,pos)*(1.-smoothstep(.778,.982,pos));
   diffuseColor.a*=.886*arch*sideFade;
   #include <alphatest_fragment>`)
 }
 function shader(a,s){
  const fields='varying vec3 vComb;uniform vec4 hairMotion;uniform float sheenGain,collarSlot,tailCover;\n';
  const cover={ye:.075,lin:.047,lan:.05};
  Object.assign(s.uniforms,{hairMotion:a.hairMotion,sheenGain:{value:tones[a.fit][2]},
   collarSlot:a.wearSlot??={value:1},tailCover:{value:cover[a.fit]||0}});
  s.vertexShader=fields+'attribute vec2 loose;attribute vec3 comb;\n'+s.vertexShader;
  s.fragmentShader=fields+s.fragmentShader
 }
 return {apply,shader,update,vertex,shade,taper}
})();
