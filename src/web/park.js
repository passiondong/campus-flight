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
 arch.box(0,-.22,0,14.61,.66,3.31,0xa59d8b);
 for(let side of [-1,1])arch.box(0,.14,1.62*side,14.6,.12,.11,limestone);
 for(let side of [-1,1]){
  for(let off of [2.64,6.43]){
   let h=off>3?6.65:7.75;
   arch.box(off*side,h*.5-.5,0,.64,h+1,.75,limestone);
   arch.box(off*side,.13,0,1.14,.74,1.94,0xa79287);
   arch.box(off*side,.65,0,.97,.7,1.36,0xb7a490);
   arch.box(off*side,1.43,0,.76,.98,.98,0xb7a490);
   arch.box(off*side,5.36,0,.77,.14,.94,0xdfd3b9);
   for(let front of [-1,1]){
    arch.box(off*side,5.98,.4*front,.44,.5,.08,0xb6a291);
    arch.box(off*side,5.98,.452*front,.24,.28,.06,0x735d54)
   }
  }
  arch.box(4.54*side,6,0,3.38,1.1,.62,limestone);
  arch.box(4.54*side,5.38,0,3.38,.17,.69,limestone);
  tiledHip(arch,4.59*side,6.97,0,4.99,2.11,.69)
 }
 arch.box(0,6.57,0,5,2.14,.61,limestone);
 for(let y of [5.49,6.63,7.58])arch.box(0,y,0,5.6,.13,.88,0xd9d0ba);
 tiledHip(arch,0,8.08,0,6.56,2.6,.82);
 arch.sign('1 9 5 5',0,7.12,.36,2.37,1.13,'#272a32');
 arch.sign('學  大  洋  南',0,6.04,.36,4.31,1.15,'#262c37');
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

