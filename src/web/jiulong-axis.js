'use strict';
// SEU's 2024 inauguration notice specifies a 100 m², 12.5 m high pavilion.
// Site 1315047648 previously extruded its entire paved apron as a flat building.
const JiulongAxis=(()=>{
 const id=1315047648,axis=-.064,white=0xf7f4eb,pale=0xeee8da,face=0xe9e4d9,gray=0xbfbaae,brass=0xac854f;
 const shades=[0x70452d,0x985833,0x814623,0x9c602f,0xb46f41,0x68391d];
 const prepared=new WeakSet();
 function prepare(d){
  if(d.k!=='seu'||prepared.has(d))return;
  const b=d.b.find(b=>b.id===id);if(!b)return;
  prepared.add(d);
  b.h=12.5;b.k='cover';b.zh='至善亭';b.alias='Zhishan Pavilion 止于至善 北草坪';
  b.method='100 ㎡，高 12.5 m。校方资料与实景照片估计其余比例。';
  b.sourceUrl='https://www.seu.edu.cn/2024/0608/c154a493326/page.htm';
  // A level square under the steps that blends into the field along its perimeter.
  const step=d.r*2/(d.g-1);
  for(let i=0;i<d.ht.length;i++){
   let x=(i%d.g)*step-d.r-b.x,z=Math.floor(i/d.g)*step-d.r-b.z;
   if(Math.abs(x)+Math.abs(z)>70)continue;
   let q=Math.max(Math.abs(x),Math.abs(z));
   d.ht[i]=Math.round(lerp(-2,d.ht[i],T.MathUtils.smoothstep(q,19,36)))
  }
 }
 function seal(s,x,y,z,r=1){
  const a=canvas(512),pi=Math.PI;
  a.fillStyle='#3b3127';a.beginPath();a.arc(256,256,249,0,tau);a.fill();
  for(let d of [246,228,182,170]){
   a.strokeStyle=d===228?'#71543a':'#b89556';a.lineWidth=d===246?11:4;
   a.beginPath();a.arc(256,256,d,0,tau);a.stroke()
  }
  a.fillStyle='#ceb373';a.textAlign='center';a.textBaseline='middle';
  for(let [v,k]of [['东南大学',1],['SOUTHEAST  UNIVERSITY',-1]]){
   a.font=k===1?'bold 52px SimSun,serif':'bold 29px Georgia,serif';
   for(let i=0;i<v.length;i++){
    let t=(i-(v.length-1)*.5)*(k>0?.537:.141);
    a.save();a.translate(256,256);a.rotate(k*t);a.fillText(v[i],0,-204*k);a.restore()
   }
  }
  // Simplified bronze relief on the north and south faces.
  a.font='bold 34px serif';a.fillText('1902',256,377);
  a.lineWidth=7;a.strokeStyle='#be9a5a';
  for(let w of [1,.88]){
   a.beginPath();a.moveTo(256-135*w,232);a.lineTo(256,232-53*w);a.lineTo(256+135*w,232);a.closePath();a.stroke()
  }
  for(let i=-3;i<=3;i++)a.fillRect(248+31*i,243,16,75);
  for(let j=0;j<3;j++)a.fillRect(149-j*11,321+j*8,214+j*22,4);
  a.beginPath();a.arc(256,186,61,pi,2*pi);a.stroke();
  for(let d of [-1,1])for(let i=0;i<4;i++)a.fillRect(256+d*(8+i*11),151-i*3,4,24-i*2);
  const m=new T.MeshPhongMaterial({map:texture(a),alphaTest:.32,shininess:39,specular:0x775d39});
  let o=mesh(new T.PlaneGeometry(r*2,r*2),m,false,true);
  o.position.set(...s.v(x,y,z));o.rotation.y=-s.angle
 }
 function opening(s,year){
  const b=Nantah.facade(s),top=12.5,flat=1.026;
  // Interlocked stone reveals, each with a pair of inclined lintels.
  const widths=[2.88,2.652,2.432,2.21,1.988],tones=[white,face,pale,0xded4c5,0xc6b8a9];
  for(let i=0;i<5;i++){
   const front=5.03-i*.241,back=i===4?3.423:front-.249,r=widths[i],h=9.101-i*.254,m=h-r*.545;
   let edge=i===0?4.449:widths[i-1]+.111,col=tones[i];
   for(let dir of [-1,1]){
    b((r+edge)/2*dir,(flat+top)*.5,(front+back)/2,edge-r,top-flat,front-back,col);
    let p=(u,y,z)=>s.v(u*dir,y,z);
    for(let z of [front,back]){
     s.tops.quad(p(0,h,z),p(r,m,z),p(r,top,z),p(0,top,z),col,1,1,s.i)
    }
    s.tops.quad(p(0,h,front),p(0,h,back),p(r,m,back),p(r,m,front),i%2?0xb5a98f:0xc9bea7,1,1,s.i);
    if(i<4){
     b(dir*(r+.042),(m+flat)*.5,front+.019,.087,m-flat,.041,0xe4dac7);
     brace(s,[0,h+.041,front+.011],[dir*r,m+.041,front+.011],.041,0xd6c7b3,4)
    }
   }
  }
  for(let d of [-1,1]){
   // A stone pier fills the space behind the narrow rebates.
   s.box(3.584*d,6.692,4.081,2.281,11.533,1.21,pale);
   b(d*4.516,6.759,4.481,.489,11.463,.704,0xd7d0c3);
   b(d*4.687,6.689,4.687,.409,11.493,.405,0xece8de);
   for(let j=1;j<7;j++){
    let y=1.117+j*1.644,w=j<=3?1.58:j===4?1.864:2.23;
    b(d*(4.442-w*.5),y,5.04,w,.026,.019,0xaea595)
   }
   b(2.064*d,11.718,5.04,.024,1.554,.018,0xb6aa9b);
   brace(s,[1.22*d,8.456,5.041],[2.076*d,10.962,5.041],.014,0xaca18d,4);
   b(d*4.467,6.767,5.021,.069,11.429,.045,0xded6c6)
  }
  recordPrism(s,[[-4.51,3.424],[-1.96,3.424],[-1.96,4.942],[-4.51,4.942]],.972,12.5);
  recordPrism(s,[[4.51,3.424],[1.96,3.424],[1.96,4.942],[4.51,4.942]],.972,12.5);
  recordPrism(s,rectangle(0,4.25,4.192,1.63),5.731,top);
  b(0,10.244,3.469,4.567,4.506,.462,0xdbceba);
  b(0,12.436,4.156,8.987,.118,1.657,0xf0efe7);
  // A second inner face frames the sky behind the outer portal.
  for(let k of [-1,1]){
   s.tops.quad(s.v(0,8.071,3.231),s.v(k*2.214,6.916,3.231),s.v(k*2.214,12.48,3.231),s.v(0,12.48,3.231),0xe4ded1,1,1,s.i)
  }
  if(year)s.sign(year,0,10.647,5.074,2.283,1.189,'#372d25');else seal(s,0,10.48,5.083,.792)
 }
 function oculus(s){
  function ring(r){return Array.from({length:8},(_,j)=>[Math.cos((j+.5)*PI/4)*r,Math.sin((j+.5)*PI/4)*r])}
  function lip(r,w,y,c){
   let p=ring(r),q=ring(w);
   for(let j=0;j<8;j++){
    let k=(j+1)%8,t=([x,z])=>s.v(x,y,z);
    s.tops.quad(t(p[j]),t(p[k]),t(q[k]),t(q[j]),c,1,1,s.i)
   }
  }
  // A small open oculus beneath a folded octagonal timber ceiling.
  for(let i=0;i<8;i++){
   const q=2.792-i*.316,y=9.008+i*.244;
   s.belt(ring(q),ring(q-.212),y,y+.193,shades[(i+2)%6]);
   s.belt(ring(q-.212),ring(q-.212),y+.193,y+.248,0x61321a);
   lip(q-.212,q-.316,y+.244,shades[i%6]);
   lip(q,q-.03,y,0x532913)
  }
  for(let r of [2.83,2.984]){
   s.belt(ring(r),ring(r),8.83,9.191,0x66442a);
   lip(r+.156,r-.048,8.833,0xb67c47)
  }
  s.belt(ring(.267),ring(.267),10.931,12.39,brass);
  lip(3.536,.261,12.44,face);
  // Expose all eight faces to a person standing directly below the opening.
  annulus(s,rectangle(0,0,6.896,6.896),ring(2.831),8.861,12.466,0xcabcab,face,0xe6d9c3);
  s.belt(ring(2.831),ring(2.792),8.861,9.012,0x654126);
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI/4,c=Math.cos(a),t=Math.sin(a);
   let p=(r,w,y)=>s.v(c*r-t*w,y,t*r+c*w);
   s.tops.quad(p(3.069,-1.256,8.879),p(3.069,1.256,8.879),p(4.671,1.025,7.573),p(4.671,-1.025,7.573),0xcbbaa2,1,1,s.i);
   s.box(c*4.672,10.63,t*4.672,2.306,3.653,2.045,pale,a)
  }
  recordPrism(s,ring(3.21),8.781,12.491)
 }
 function base(s){
  const b=Nantah.facade(s),paving=0xe2ded2,h=1.026;
  const turf=[],old=seed;seed=2775;
  deckSlab(s,0,0,11.23,11.23,h,1.57,face);
  // A shaded octagonal inlay and the bronze name plinth beneath the opening.
  for(let [r,y,c]of [[2.941,1.054,0x7a7065],[2.884,1.057,0xd8d2c6],[2.27,1.061,0x8b7661],[2.19,1.065,0xeae4d2],[1.52,1.069,0xa49887],[1.45,1.073,0xd3c9b9]]){
   s.cap(s.ring(0,0,r,48),y,c)
  }
  for(let j=0;j<16;j++){
   const a=j*tau/16;
   b(1.95*Math.cos(a),1.075,1.95*Math.sin(a),1.96,.011,.033,0x8f816b,a)
  }
  s.box(0,1.167,0,1.23,.18,1.23,gray);
  s.box(0,1.668,0,.993,.861,.993,0x806143);
  s.post(0,2.131,0,.59,.093,0xb58b56);
  s.post(0,2.186,0,.351,.034,0x674625);
  for(let j=0;j<4;j++){
   let p=setAxis(s,0,0,j*PI/2),edge=Nantah.facade(p);
   p.sign('东南大学',0,1.76,.506,.823,.238,'#ddbd80');
   for(let x of [-.416,.416])edge(x,1.714,.494,.026,.713,.033,0xbe9e63);
   const y=.092;
   deckSlab(p,0,10.778,j%2?5.672:6.863,5.703,y,.523,paving);
   for(let a=-2;a<=2;a++)edge(a*1.168,y+.026,10.913,.026,.009,5.41,0xaaa390);
   for(let a=0;a<=5;a++)edge(0,y+.026,8.249+a*.96,5.356,.009,.026,0xb3aa9c);
   let w=j%2?5.652:6.741,n=6,step=.394;
   recordStairs(p,0,5.603+step*.5,w,h,n,step,.053,y);
   for(let k=0;k<n;k++){
    let m=lerp(h,y,k/n),z=5.603+step*(k+.5);
    p.box(0,(m-.16)*.5,z,w,m+.16,step+.021,k%2?paving:face);
    edge(0,m-.029,z+step/2,w+.055,.041,.07,0xbdb5a3)
   }
   for(let t of [-1,1]){
    p.box((w/2+.693)*t,.478,6.622,1.385,1.371,2.551,pale);
    edge((w/2+.691)*t,1.225,6.62,1.43,.139,2.636,white);
    for(let i=0;i<5;i++)edge(t*(w*.5+.675),.213+i*.234,7.916,1.347,.022,.037,gray);
    edge(t*5,1.438,5,1.112,.854,1.132,0xe8e3d8);
    for(let i=0;i<11;i++){
     let [x,v,z]=p.v(t*(w/2+.393+.421*i),.129,8.523);
     turf.push([x,v,z,.42,.267,.371,i%3?0x6e922b:0x4d7838,j*1.02]);
     turf.push([x+.076,v+.213,z,.278,.213,.242,[0xededcf,0xc7374c,0xe65a53][i%3],rand()*tau])
    }
   }
  }
  // Low engraved slab aligned with the northern approach. At this scale the
  // body of the inscription is indicated by recessed columns on the granite.
  b(0,.144,-10.191,4.243,.106,3.328,0xc9c3b8);
  for(let i=-15;i<=15;i++)for(let j=0;j<14;j++){
   if((i+7*j)%9===0)continue;
   b(i*.122,.202,-10.18+j*.176-1.294,.054+rand()*.043,.009,.038+rand()*.063,0x928672)
  }
  Understory.row(turf,{max:196,span:103});seed=old
 }
 function pavilion(s){
  base(s);
  for(let j=0;j<4;j++)opening(setAxis(s,0,0,j*PI/2),j%2?'1902':null);
  oculus(s)
 }
 function open(x,z){
  if(D.k!=='seu')return false;
  if(AxisSchools.clear(x,z))return true;
  if(Math.abs(x+162.7)<18&&Math.abs(z+384)<61)return true;
  if(Math.abs(x+100)<58&&z>584&&z<722){let a=x+99.1,b=z-659.9;if(Math.abs(.998*a-.062*b)<29)return true}
  if(z>319&&z<=584&&Math.abs(x+112)<51&&Math.abs(.998*(x+99.1)-.062*(z-659.9))<29)return true;
  if(z< -8||z>344||x< -407||x>160)return false;
  let dx=x+141.9,dz=z+76.6;
  const u=.99795*dx-.06396*dz,v=.06396*dx+.99795*dz;
  return v>159&&Math.hypot(u+2.28,v-130)<244.97||v>82&&v<146&&Math.abs(u)<120&&Math.abs(u)>26
 }
 // Recessed lawns between the east-west footways. Dimensions follow the
 // mapped crossings so the planting never closes a path.
 function gardens(k){
  const s=k.site(-141.9,-76.6,axis),g=k.garden;
  const fresh=[0x98ab4a,0x98a849,0x829443],central=[0x68833b,0x738b45],wine=[0x713840,0x72363b,0x813f3c];
  for(const [x,w] of [[-39.6,19.3],[-71.19,26.5],[-105.66,23.27],[36.8,15.17],[65.71,26.1],[99.123,21.12]]){
   for(let j=0;j<3;j++){
    const z=[87.75,101.1,114.49][j],d=[6.936,7.161,6.911][j];
    k.ink(s,x,z,w,d,j===1?'#829344':'#829c5c',.276);
    for(let i of [-1,1]){
     k.border(s,x+i*w/2,z,.183,d,.055,.198,0xd0c9b8);
     k.border(s,x,z+i*d/2,w+.173,.185,.053,.193,0xd0c9b8);
     g.bed(s,x+i*(w/2-.796),z,1.178,d-.444,.46,'hedge',central);
     if(!j||Math.abs(x)<44){
      g.bed(s,x,z+i*(d/2-.613),w-2.855,.966,.314,'hedge',j===1?wine:fresh)
     }
    }
    if(Math.abs(x)<44){
     g.bed(s,x,z,w-5.226,1.568,.502,'bloom',j===1?[0xfcce90,0xec9765,0xffb266]:[0xd73547,0xff7466,0xfd5045]);
     for(let t of [-1,1])g.bed(s,x+t*(w/2-2.51),z,1.381,3.712,.612,'sedge',0x6f953c)
    }else if(j===0){
     g.bed(s,x,z,w*.703,1.813,.575,'hedge',wine)
    }
   }
  }
  for(const [x,w] of [[-73.4,92.44],[72.8,91.5]]){
   for(let z of [94.307,108.134,120.764,132.441]){
    k.pavement(s,x,z,w,3.608,0xdddacf,.083,2.83);
    for(let i of [-1,1])k.ink(s,x,z+i*1.98,w,.438,'#b8aa97')
   }
  }
  // A low green rim leaves the whole centre free and keeps the radial walks clear.
  for(let j=1;j<77;j++){
   let t=j*PI/77;
   if(Math.abs(Math.cos(t*5))<.171||Math.abs(Math.sin(t*5))<.129)continue;
   let u=Math.cos(t)*247.9-2.28,v=Math.sin(t)*247.9+130;
   if(v>151)planted.push([...s.pt(u,v),53+(j*13%16),1])
  }
  // Alternating low parterres along the two walks behind the gate.
  const gate=k.site(-99.1,659.9,-.062);
  JlhSouth.garden(k,gate);AxisSchools.garden(k,gate);
  for(let [a,b]of [[-334,-307],[-301,-287],[-280,-265],[-259,-243],[-236,-220],[-214,-199],[-193,-179],[-172,-152],[-132,-104],[-97,-83],[-77,-64]]){
   let v=(a+b)/2,d=b-a;
   if(Math.abs(v+239)>14){
    k.ink(gate,0,v,4.3,d,'#73803c',.21);
    g.bed(gate,0,v,3.532,Math.min(9.143,d*.64),.617,'hedge',v<-108?[0x9e1c2e,0xa63428,0xbd2835]:fresh);
    if(v> -140)g.bed(gate,0,v,1.933,1.1,.326,'bloom',[0xffb449,0xf1db88],.423)
   }
   for(let side of [-1,1]){
    k.ink(gate,side*18.911,v,21,d,'#899846',.21);
    g.bed(gate,side*22.57,v,4.611,d-.396,.823,'hedge',[0x692339,0x5f203a,0x7b2d4d]);
    g.bed(gate,side*19.68,v,1.043,d-.633,.51,'hedge',central);
    for(let z of [a+.95,b-.95])g.bed(gate,side*16.268,z,9.98,1.33,.44,'hedge',fresh);
    if(a> -140)k.lamp(gate,side*7.01,a+1.396,3.317)
   }
  }
  let rotunda=k.site(-162.7,-384,-.04);
  for(let j=0;j<4;j++){
   const p=k.siteAt(rotunda,0,0,j*PI/2);
   for(let t of [-1,1]){
    k.strip(p,t*3.753,1.076,7.932,.64,.033,0xffdd91);
    k.strip(p,t*3.963,1.438,5.086,.971,.048,0xffefb7)
   }
  }
 }
 return {prepare,pavilion,open,seal,gardens}
})();
