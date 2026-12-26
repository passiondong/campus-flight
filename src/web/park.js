'use strict';
// Architecture and planting along the memorial axis of Yunnan Garden.
const jade=0x357265,vermilion=0x9b3524,limestone=0xeee8d2;
function tiledHip(s,x,y,z,w,d,h){
 const v=(u,up,t)=>s.v(x+u,up+y,t+z);
 const ridge=w*.5-d*.34;
 const n=Math.max(8,Math.round(w/.24));
 for(let j of [-1,1]){
  for(let i=0;i<n;i++){
   const point=(k,f)=>{
    let q=k*2/n-1,edge=Math.pow(Math.abs(q),6);
    return v(q*lerp(w*.5,ridge,f),Math.pow(f,1.57)*h+edge*.24,lerp(d*.5,.06,f)*j)
   };
   for(let t=0;t<4;t++)s.tops.quad(point(i,t/4),point(i+1,t/4),point(i+1,(t+1)/4),point(i,(t+1)/4),(i%2?0x478476:jade),1,1,s.i);
   let a=point(i,0),b=point(i+1,0);
   s.tops.quad(a,b,[b[0],b[1]-.16,b[2]],[a[0],a[1]-.16,a[2]],0x25534f,1,1,s.i)
  }
  s.tops.tri(v(w*.5*j,.24,d*.5),v(w*.5*j,.24,-d*.5),v(j*ridge,h+.24,0),jade,undefined,s.i);
  s.box(x+ridge*j,y+h+.26,z,.19,.6,.21,0x8c4127)
 }
 s.box(x,y+h+.06,z,ridge*2,.21,.18,jade);
 s.box(x,y-.21,z,w*.96,.14,d*.89,limestone)
}
function gardenPavilion(s){
 const r=Math.sqrt(s.b.a/2.83),ring=s.ring(0,0,r*.75,8);
 s.mass(s.ring(0,0,r*.99,8),-.9,1.08,0,0xa1998b,0xded5bc);
 const idx=0x8a301f;
 for(let j=0;j<8;j++){
  const [x,z]=ring[j],b=ring[(j+1)%8];
  s.post(x,1.75,z,.146,3.36,vermilion);
  s.post(x,.42,z,.23,.51,stone);s.box(x,3.06,z,.52,.34,.55,idx);
  s.f.bar(s.pt(x,z),s.pt(...b),s.base+3.33,.26,.25,idx);
  if(j%2){
   s.f.bar(s.pt(x,z),s.pt(...b),s.base+.57,.44,.13,0x86402c);
   s.f.bar(s.pt(x,z),s.pt(...b),s.base+.86,.14,.12,idx)
  }
 }
 s.cap(s.ring(0,0,r*.97,8),3.36,0x65302b);
 const tile=[[1.07,3.46],[.91,3.56],[.68,3.77],[.49,4.01],[.27,4.54],[.08,5.23]];
 for(let n=0;n<tile.length-1;n++){
  
  for(let j=0;j<8;j++){
   const v=(k,t)=>{let ang=tau*k/8;return s.v(r*tile[t][0]*Math.cos(ang),tile[t][1]+(k%1===0?.21:0)*(1-t/6),r*tile[t][0]*Math.sin(ang))};
   for(let u=0;u<4;u++){
    let i=j+u/4;
    s.tops.quad(v(i,n),v(i+.25,n),v(i+.25,n+1),v(i,n+1),u%2?0x367263:0x3c776b,1,1,s.i)
   }
  }
 }
 s.cap(s.ring(0,0,r*.082,8),5.27,jade);
 s.post(0,5.46,0,.23,.52,jade);s.post(0,5.84,0,.098,.55,0xb79756);
 s.b.k='cover';s.b.h=6.12;s.b.y=s.base+s.b.h
}
function gardenMonuments(forms){
 const tops=new Batch();
 function gardenSite(x,z){return new Site({x,z,h:0,y:height(x,z)},-1,null,tops,forms,-.683)}
 const arch=gardenSite(229.25,662.36);
 // Yunnan Garden replica. Keep the four shafts on the existing movement
 // controller's axes. The paving follows the ground instead of levelling it.
 const white=0xf6f2e7,rim=0xdad4c7,relief=0x967962,baseStone=0xb49a8e;
 const grade=(x,z)=>height(...arch.pt(x,z))-arch.base;
 const plane=(x,z,h)=>arch.v(x,grade(x,z)+h,z);
 for(let i=0;i<36;i++){
  const z=-5.8+i*.5;
  const joints=i%2?[-1.09,-.5,.7,1.29]:[-1.09,.1,1.29];
  for(let j=1;j<joints.length;j++){
   const x=joints[j-1]+.009,u=joints[j]-.009;
   tops.quad(plane(x,z,.042),plane(x,z+.482,.042),plane(u,z+.482,.042),plane(u,z,.042),
    [0x7e786f,0x756f67,0x847d70][(i+j)%3])
  }
  for(let d of [-1,1]){
   const x=.1+d*1.26;
   arch.box(x,grade(x,z+.25)-.028,z+.25,.139,.173,.495,0xd2cabb)
  }
 }
 for(let d of [-1,1]){
  // Keep the channels on either side of the narrow causeway exposed.
  for(let j=0;j<8;j++){
   const x=d*((j<4?1.88:5.67)+(j%4)*.45),z=1.173+.12*Math.sin(j*1.32);
   arch.post(x,grade(x,z)+.198,z,.39,.48+.1*Math.sin(j*3.47),[0x789243,0x6c843d,0x768c42][j%3]);
   if(j%3===1)arch.post(x,grade(x,z+.45)+.053,z+.45,.24,.201,0xaaa79c)
  }
  for(let off of [2.64,6.43]){
   const x=off*d,h=off>3?6.92:8.04;
   arch.box(x,.175,0,.91,.65,1.38,baseStone);
   arch.box(x,.498,0,.985,.104,1.48,0x917d74);
   arch.belt(rectangle(x,0,.68,.72),rectangle(x,0,.45,.55),.55,5.61,white);
   arch.box(x,(h+5.61)*.5,0,.448,h-5.61,.56,white);
   for(let f of [-1,1]){
    // Rolled stone feet and small bracket sets beneath each eave.
    const p=[.35,.57,.678,.65,.5,.413];
    for(let j=0;j<p.length-1;j++){
     const a=p[j]*f,b=p[j+1]*f,y=.61+j*.217;
     arch.belt(rectangle(x,a,.315,.232),rectangle(x,b,.315,.232),y,y+.217,baseStone)
    }
    brace(arch,[x-.173,.793,.591*f],[x+.173,.793,.591*f],.235,baseStone,12);
    for(let k of [-1,1])brace(arch,[x+.17*k,.793,.591*f],[x+.191*k,.793,.591*f],.167,0x98837a,12);
    for(let k=0;k<3;k++)arch.box(x,h-.381+k*.147,f*(.36+k*.105),.255+.087*k,.157,.25+.2*k,k===1?rim:white)
   }
  }
 }
 function portal(x,w,lo,hi,center){
  const y=center?6.34:5.94;
  arch.box(x,(lo+hi)/2,0,w,hi-lo,.413,white);
  for(let line of [lo+.052,y-.34,y+.34,hi-.061])
   arch.box(x,line,0,w,.091,.52,rim);
  for(let f of [-1,1])for(let d of [-1,1]){
   const u=x+(w*.5-.53)*d;
   // Shallow inset rosettes in the six square panels. Abstract the
   // carving with small stone petals rather than a photographic texture.
   arch.box(u,y,f*.219,.549,.553,.052,relief);
   for(let k=0;k<8;k++){
    const a=k*PI/4,r=k%2?.238:.158;
    const at=(t,v)=>arch.v(u+Math.cos(a)*t-Math.sin(a)*v,y+Math.sin(a)*t+Math.cos(a)*v,f*.251);
    tops.quad(at(.038,0),at(r*.81,.058),at(r+.052,0),at(r*.81,-.058),limestone)
   }
   const edge=x+(w*.5-.2)*d;
   const tip=(dx,dy)=>arch.v(edge-d*dx,lo-dy,f*.179);
   tops.tri(tip(0,0),tip(0,.504),tip(.58,0),relief);
   tops.tri(tip(.046,.042),tip(.046,.368),tip(.443,.042),limestone);
   for(let k=0;k<3;k++)arch.box(edge-d*(.062+.16*k),lo-.391+k*.143,0,.145,.175,.324,white)
  }
 }
 function crown(x,y,w,depth){
  // Green barrel courses with splayed hips, a raised pale ridge and
  // stepped corner caps. Each course ends with a rounded drip.
  const n=Math.round(w/.225),r=w*.5-depth*.378;
  arch.box(x,y-.139,0,w*.918,.263,depth*.88,0xe5ddc6);
  arch.box(x,y+.592,0,r*2,.203,.23,limestone);
  for(let dir of [-1,1]){
   const pt=(k,f)=>{
    const q=k*2/n-1;
    return [x+q*lerp(w*.5,r,f),y+.579*f**1.62+.211*q**8,dir*lerp(depth*.5,.055,f)]
   };
   for(let k=0;k<n;k++){
    for(let j=0;j<3;j++){
     const a=pt(k,j/3),b=pt(k+1,j/3),c=pt(k+1,(j+1)/3),e=pt(k,(j+1)/3);
     tops.quad(arch.v(...a),arch.v(...b),arch.v(...c),arch.v(...e),0x336954);
     const raise=p=>[p[0],p[1]+.012,p[2]];
     brace(arch,raise(pt(k+.5,j/3)),raise(pt(k+.5,(j+1)/3)),.068,k%3?0x497d62:jade,5)
    }
    if(k%2===1){
     const [u,h,z]=pt(k+.5,0);
     arch.box(u,h-.104,z*.862,.102,.12,.249,limestone)
    }
   }
   const corner=dir*w*.5+x;
   tops.tri(arch.v(corner,y+.21,depth*.5),arch.v(corner,y+.21,-depth*.5),arch.v(x+dir*r,y+.77,0),jade);
   for(let f of [-1,1]){
    brace(arch,[corner,y+.231,f*depth*.5],[x+dir*r,y+.786,0],.072,jade);
    arch.box(x+dir*(r-.173),y+.717,f*.04,.44,.137,.157,rim)
   }
   arch.box(x+dir*r,y+.809,0,.124,.365,.24,limestone)
  }
 }
 for(let d of [-1,1]){
  portal(4.535*d,3.79,5.112,6.99,false);
  crown(4.714*d,7.157,4.943,2.19)
 }
 portal(0,5.28,5.58,8.08,true);
 crown(0,8.263,7.28,2.66);
 arch.sign('1 9 5 5',0,7.432,.249,2.94,.97,'#25262a');
 arch.sign('學  大  洋  南',0,6.344,.249,3.66,.891,'#262a30');

 const memorial=gardenSite(173.96,593.86);
 memorial.mass(memorial.ring(0,0,4.8,8),-.95,1.82,0,0x96938f,stone);
 for(let j=0;j<8;j++){
  if(j===1||j===2||j===5||j===6)continue;
  let a=memorial.ring(0,0,4.42,8);
  for(let y of [1.22,1.64])forms.bar(memorial.pt(...a[j]),memorial.pt(...a[(j+1)%8]),memorial.base+y,.13,.14,pearl)
 }
 for(let [x,z] of memorial.ring(0,0,4.43,8))memorial.post(x,1.42,z,.14,1.25,pearl);
 for(let side of [-1,1]){
  for(let i=0;i<6;i++)memorial.box(0,.34-i*.072,side*(3.66+i*.24),3,1.13-i*.17,.29,0xafa79a);
  memorial.box(0,2.76,side*1.85,2.37,2.46,.1,iron);
  memorial.box(0,2.76,side*1.92,2.22,2.31,.06,0xd4cdb9);
  for(let j=0;j<11;j++)memorial.box(0,1.99+j*.16,side*1.961,1.57,.032,.025,0x9c9282);
  for(let x of [-1,1])memorial.box(x*1.18,6.28,side*1.44,.3,3.81,.27,0xd8ceb5)
 }
 memorial.box(0,2.61,0,3.61,3.6,3.61,limestone);
 memorial.box(0,4.54,0,4.26,.43,4.26,pearl);
 memorial.box(0,6.41,0,2.84,3.52,2.84,limestone);
 memorial.box(0,8.15,0,3.41,.38,3.4,limestone);
 tiledHip(memorial,0,8.52,0,4.42,3.55,1.02);
 const characters=Array.from('南洋大學創校紀念碑'),text=canvas(128,1152);
 text.font='700 103px "Microsoft YaHei",sans-serif';text.textAlign='center';text.textBaseline='middle';text.fillStyle='#7d663c';
 characters.forEach((ch,j)=>text.fillText(ch,64,64+j*128));
 const sign=mesh(new T.PlaneGeometry(.37,3.16),new T.MeshBasicMaterial({map:texture(text),transparent:true,depthWrite:false}),false,false);
 sign.position.set(...memorial.v(0,6.37,1.463));sign.rotation.y=-memorial.angle;
 tops.build(roofMat,false,true);
}

