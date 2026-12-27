'use strict';
// South entrance at Jiulonghu. The round seal and the flag are two different
// plazas. The flag stands at the loop between the four academic buildings.
const JlhSouth=(()=>{
 const origin=[-99.1,659.9,-.062],ct=Math.cos(.062),st=Math.sin(.062);
 const lx=(x,z)=>(x-origin[0])*ct-(z-origin[1])*st;
 const lz=(x,z)=>(x-origin[0])*st+(z-origin[1])*ct;
 const onApron=(x,z)=>D.k==='seu'&&Math.abs(lx(x,z))<31&&Math.abs(lz(x,z)+22)<54;
 function top(x,z){
  if(D.k!=='seu'||x< -162||x> -42||z<555||z>737)return 0;
  const u=Math.abs(lx(x,z)),v=lz(x,z);
  if(v> -21.7&&v< -11.59&&u<33.14)return .154;
  if((v>=-11.58&&v<16.26&&u<26.73)||(v>=16.24&&v<32.59&&u<23.52)||(v>=32.491&&v<48.34&&u<18.89)||(v>=48.35&&v<67.39&&u<11.03))return .103;
  if(u<14&&v< -30.9&&v> -58.81){
   let d=Math.hypot(u,v+44.92);
   if(d<13.78&&(v>=-45||u>9.4||d<8.4))return d<4.35?.147:.088
  }
  return 0
 }
 function forecourt(way){
  if(D.k!=='seu'||!way.length)return false;
  const p=way[0],q=way[way.length-1],u=lx(...p),v=lz(...p);
  // Keep the driving graph intact. The paired entry lanes are cut into
  // one continuous granite apron, including the inside of the security gates.
  return (Math.abs(u)<.35&&Math.abs(v+17.94)<.31&&Math.abs(lz(...q)-76.82)<.5)||
   (Math.abs(Math.abs(u)-18.97)<.2&&Math.abs(v-24.44)<.31)
 }
 function disc(s,x,z,r,h,c,n=64){
  const p=s.ring(x,z,r,n);
  s.cap(p,h,c);s.belt(p,p,h-.126,h,c)
 }
 function drawSeal(){
  // Relief across the whole diameter, with the old auditorium inside a
  // triangle. Pale edges and the darker tool cuts share the same contours.
  const size=1024,c=canvas(size),mid=512;
  c.fillStyle='#7d766c';c.fillRect(0,0,size,size);
  c.translate(mid,mid);
  const arc=(r,w,color)=>{
   c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
  };
  function lettering(color){
   c.fillStyle=color;c.strokeStyle=color;c.textBaseline='middle';c.textAlign='center';
   const text='SOUTHEAST UNIVERSITY';
   c.font='bold 76px Georgia,serif';
   for(let j=0;j<text.length;j++){
    c.save();c.rotate((j-9.5)*.162);c.fillText(text[j],0,-419,67);c.restore()
   }
   for(let i=0;i<4;i++){
    c.save();c.rotate((i-1.5)*.329);StoneNames.letter(c,'东南大学'[i],0,-245,72,76,color);c.restore();
    c.save();c.rotate(-(i-1.5)*.424);StoneNames.letter(c,'止于至善'[i],0,421,124,94,color);c.restore()
   }
   for(let i of [-1,1]){
    c.beginPath();c.arc(i*358.5,202,23,0,tau);c.fill()
   }
   c.font='bold 57px Georgia,serif';c.fillText('1902',-248,38,111);
   StoneNames.letter(c,'南',215,41,56,64,color);StoneNames.letter(c,'京',270,41,55,64,color)
  }
  c.fillStyle='#a08f74';c.beginPath();c.arc(0,0,501,0,tau);c.fill();
  arc(493,26,'#ccbfa8');arc(478,5,'#73675b');arc(473,5,'#d6c8ac');
  arc(326,11,'#81786b');arc(327,6,'#efe2cf');
  c.save();c.shadowColor='#53443399';c.shadowBlur=10;c.translate(0,7);lettering('#76624a');c.restore();
  c.save();c.translate(-1,4);lettering('#a99578');c.restore();
  lettering('#dfd0b8');
  // Faint graining only on the incised stone. No photo is embedded.
  const raw=c.getImageData(0,0,size,size),data=raw.data;
  let g=7234912;
  for(let i=0;i<data.length;i+=4){
   g=(Math.imul(1664525,g)+1013904223)|0;
   let v=(g>>26)*.521;
   data[i]+=v;data[i+1]+=v;data[i+2]+=v
  }
  c.putImageData(raw,0,0);return texture(c)
 }
 function insignia(s,h){
  const b=Nantah.facade(s),r=3.39;
  const m=new T.MeshStandardMaterial({map:drawSeal(),roughness:.87,metalness:.052});
  const geom=new T.CircleGeometry(r,96);geom.rotateX(-PI*.5);
  const med=mesh(geom,m,false,true);
  med.position.set(...s.v(0,h+.014,0));med.rotation.y=-s.angle;
  const chalk=0xd1c9b7,dark=0x897e6c,face=0xd4cdbe;
  function plate(p,low,high,col){
   s.belt(p,p,h+low,h+high,dark);s.cap(p,h+high,col)
  }
  const line=([x,z],[u,v],w)=>{
   const dx=u-x,dz=v-z,d=Math.hypot(dx,dz);
   b((x+u)/2,h+.053,(z+v)/2,d+.036,.095,w,chalk,Math.atan2(dz,dx))
  };
  // Actual raised surround, portico and steps.
  const o=[[-1.936,-1.098],[1.936,-1.098],[0,2.264]];
  const p=[[-1.697,-.941],[1.697,-.941],[0,2]];
  for(let j=0;j<3;j++)plate([o[j],o[(j+1)%3],p[(j+1)%3],p[j]],0,.118,chalk);
  plate([[-.806,-.364],[-.792,-.568],[-.597,-.588],[-.467,-.718],[-.267,-.784],[-.078,-.79],[-.078,-.914],[.074,-.914],[.074,-.79],[.278,-.784],[.471,-.717],[.597,-.583],[.791,-.548],[.8,-.364]],.01,.074,chalk);
  line([-.74,-.341],[.74,-.341],.094);line([-.69,-.106],[.69,-.106],.086);
  for(let a of [-.608,-.193,.193,.608])b(a,h+.052,.06,.136,.078,.38,face);
  for(let [z,w] of [[.222,1.412],[.359,1.523],[.644,1.337],[.802,1.294]])b(0,h+.051,z,w,.084,.085,face);
  for(let a of [-.536,-.18,.18,.536])b(a,h+.057,.511,.162,.093,.264,chalk)
 }
 function circle(s){
  const q=setAxis(s,-.155,-44.92),base=height(q.x,q.z);
  q.base=base;
  const R=13.793,step=tau/96;
  const pos=(a,r,lift)=>{
   const x=Math.cos(a)*r,z=Math.sin(a)*r;
   let [u,v]=q.pt(x,z);return [u,height(u,v)+lift,v]
  };
  for(let j=0;j<96;j++){
   let a=step*j,b=step*(j+1);
   const slot=Math.abs(Math.cos((a+b)*.5)),cut=Math.sin(a)<0&&slot<.756;
   const r=cut?(slot<.432?8.39:slot<.492?9.33:slot<.552?10.53:slot<.609?11.5:slot<.65?12.724:R):R;
   for(let k=0;k<5;k++){
    const u=lerp(4.233,r,k/5),v=lerp(4.233,r,(k+1)/5);
    const color=[0xd3cdbd,0xe0d9cd,0xd5cfc4,0xcbc9c1,0xd9d7d2][(j+k*37+Math.floor(j/3))%5];
    q.tops.quad(pos(a,u,.087),pos(b,u,.087),pos(b,v,.087),pos(a,v,.087),color,1,1,q.i);
    q.tops.quad(pos(a,u,.092),pos(a+.0018,u,.092),pos(a+.0018,v,.092),pos(a,v,.092),0xa6a194,1,1,q.i);
    q.tops.quad(pos(a,v-.025,.091),pos(b,v-.025,.091),pos(b,v,.091),pos(a,v,.091),0xb8b4a9,1,1,q.i)
   }
   q.tops.quad(pos(a,r-.198,.095),pos(b,r-.198,.095),pos(b,r,.095),pos(a,r,.095),0xb4b2a8,1,1,q.i);
   if(j%5===2&&!cut){
    let rad=r-1.231,[x,y,z]=pos(a,rad,.12);
    q.f.post(x,y,z,.201,.087,0x596263);q.f.post(x,y+.061,z,.151,.052,0xf0ead8)
   }
  }
  disc(q,0,0,4.372,.117,0x76812b,80);disc(q,0,0,3.462,.224,0xd1cabb,80);
  addShape(q.ring(0,0,3.51,48).map(t=>q.pt(...t)),base-.21,base+.254,()=>base+.254);
  insignia(q,.227);
  const stand=setAxis(s,-.32,-239.13,PI);stand.base=height(stand.x,stand.z);
  for(const [r,y,m] of [[10.981,.076,0xdfdbd2],[9.743,.088,0x948c83],[9.54,.099,0xe2ded3],[8.121,.108,0x9b6e51],[7.48,.123,0xe2d9be],[6.873,.131,0xab8266],[6.134,.142,0xd7cdb6]])disc(stand,0,0,r,y,m);
  addShape(stand.ring(0,0,10.973,56).map(t=>stand.pt(...t)),stand.base-.522,stand.base+.138,()=>stand.base+.138);
  const b=Nantah.facade(stand);
  for(let j=0;j<24;j++)b(0,.15,0,19.3,.016,.035,0xb8b3a7,j*PI/24);
  mast(stand,0,0);
  recordPrism(stand,stand.ring(0,0,.27,12),.29,21.38)
 }
 function garden(k,s){
  const g=k.garden;
  // Wide concrete apron and ochre approach guides. Keep the simulated
  // lanes open at both towers and keep the complete vehicle centreline.
  k.pavement(s,0,.75,53.47,31.45,0xc7c3be,.104,3.13,(x,z)=>.986-.076*(Math.abs(x)>11&&Math.abs(x)<19));
  k.pavement(s,0,-16.96,66.93,10.87,0xc1beb7,.153,2.187);
  k.pavement(s,0,24.41,47.16,16.73,0xc4c2bb,.104,2.67,(x,z)=>1-.053*(Math.abs(x)>7));
  k.pavement(s,0,40.38,37.84,16.12,0xc2bfba,.091,2.48);
  k.pavement(s,0,58.03,22.13,19.17,0xc3c0bc,.097,2.131);
  for(let side of [-1,1]){
   for(let m of [-1,1]){
    let x=side*15.14+m*1.94;
    for(let i=0;i<7;i++)k.pavement(s,x,1.89+i*2.713,.112,2.72,0xdeaa5d,.148,1)
   }
   for(let z of [-5.5,8.33]){
    k.pavement(s,side*15.14,z,4.833,.239,0xf3efe2,.155,.75)
   }
   for(let j=0;j<5;j++){
    const t=side*(27.71+j*.713),v=16.19+6.759*j;
    g.bed(s,t,v,4.51,5.83,1.011,'hedge',j%2?[0x688737,0x658444]:[0x88782d,0x7b7827])
   }
  }
  const h=k.halo;
  h.save();h.translate(s.x,s.z);h.rotate(s.angle);
  h.fillStyle='#869842';h.beginPath();
  h.moveTo(0,-24.12);h.bezierCurveTo(8.6,-24.12,22.4,-33.67,32.18,-40.5);
  h.lineTo(32.62,-63);h.lineTo(-31.22,-63);h.lineTo(-31.16,-40.33);
  h.bezierCurveTo(-20,-31.52,-8.3,-24.12,0,-24.12);h.fill();
  h.fillStyle='#ded8ca';h.beginPath();h.arc(-.155,-44.92,13.79,0,tau);h.fill();
  h.restore();
  // The planted strip bends around the northern edge of the stone seal.
  let foliage=[];
  for(let j=-32;j<=32;j++){
   const u=j*.97,z=-51.68-8.16*Math.exp(-u*u/128);
   const [x,y,q]=s.v(u,k.y(s,u,z)+.145,z);
   foliage.push([x,y,q,.984,.361,.984,Math.abs(j)<12?0x8d9941:0x648342,j])
  }
  const stoneBase=k.y(s,-.155,-44.92);
  for(let j=0;j<109;j++){
   const a=j*tau/109,x=-.155+3.929*Math.cos(a),z=-44.92+3.929*Math.sin(a);
   const [u,y,v]=s.v(x,stoneBase+.153,z);
   foliage.push([u,y,v,.416,.091,.436,j%3===1?0xa39e38:0x799334,a])
  }
  Understory.row(foliage,{max:235,span:128});
  for(let t of [-1,1]){
   g.bed(s,t*22.961,-58.66,4.697,11.653,.676,'hedge',[0x754050,0x603637]);
   for(let z of [-52.71,-61.11])g.bed(s,t*30.39,z,1.69,1.71,.662,'hedge',[0x799932,0x65983a]);
   for(let i=0;i<13;i++){
    const v=-55.4-21.19*i;
    if(i===4||i===9)continue;
    let [x,z]=s.pt(t*30.97,v);
    planted.push([x,z,52+(i*5%9),1])
   }
  }
 }
 return {forecourt,onApron,garden,circle,top}
})();
