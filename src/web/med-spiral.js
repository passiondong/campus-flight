'use strict';
// The white stair is one continuous helix. Each tread has its own ramp
// contact in polar coordinates. The three landings share the rear edge
// of the atrium void. There is no hidden teleport between floors.
const MedSpiral=(()=>{
 const {white,L,roof,hall,rail,slat,steel,walnut,linen,silver,grey,coal,red,steps}=MedLibrary;
 const cx=2.781,cz=4.342,r1=.812,r2=2.898,beta=.742,turn=tau-2*beta;
 const point=(a,d)=>[cx+Math.sin(a)*d,cz+Math.cos(a)*d];
 function wellTop(){
  return [[cx+1.995,7.956],...Array.from({length:37},(_,k)=>point(beta+turn*k/36,3.087)),[cx-1.995,7.956]]
 }
 function curved(s,r){
  const ribbon=new Batch(),baluster=new Batch();
  const V0=(a,d,y)=>[cx+Math.sin(a)*d,y,cz+Math.cos(a)*d];
  const gap=point(beta,r2)[0]-cx;
  for(let j=0;j<4;j++){
   const y=L[j];
   const landing=[[cx-gap,7.978],[cx+gap,7.978],point(beta,r2),point(beta,r1),[cx,cz+.674],point(-beta,r1),point(-beta,r2)];
   if(j){
    seaPlate(s,[landing],y-.249,y,white,0xe3dfd7,linen);
    for(let d of [-1,1]){
     const x=cx+d*gap;
     r.wall(x,7.204,.146,1.476,y,1.096,white);
     r.box(x,y+1.111,7.199,.169,.034,1.53,0x978166)
    }
   }
   if(j===0||j===3){
    const a=j?-1:1;
    slat(r,point(-a*beta,r1),point(-a*beta,r2),y,1.041,.114,white,'stone',true);
    slat(r,point(-a*beta,r1),point(-a*beta,r2),y+1.038,.033,.131,walnut)
   }
   if(j===3)break;
   const h=L[j+1]-y,n=28;
   for(let k=0;k<n;k++){
    const start=beta+k*turn/n,end=start+turn/n,v=y+h*(k+1)/n;
    const ring=[point(start,r1),point(start,r2),point(end,r2),point(end,r1)];
    const edge=[point(start,r1+.044),point(start,r2-.042),point(start+.017,r2-.042),point(start+.017,r1+.044)];
    const line=(p,y)=>[p[0],y,p[1]];
    const top=ring.map(p=>line(p,v)),lower=ring.map(p=>line(p,v-.271));
    ribbon.quad(...top,0xe6dfd1);
    ribbon.quad(...edge.map(p=>line(p,v+.003)),0xa6a196);
    ribbon.quad(top[0],lower[0],lower[1],top[1],0xbdb7ab);
    // Only the tread, not an entire vertical column under it, is solid.
    const contact=[point(start-.0002,r1-.037),point(start-.0002,r2+.012),point(end+.0002,r2+.012),point(end+.0002,r1-.037)];
    addShape(contact.map(q=>s.pt(...q)),s.base+v-.399,s.base+v,(x,z)=>{
     const [u,w]=MedLibrary.uv(x,z);
     let t=Math.atan2(u-cx,w-cz);if(t<0)t+=tau;
     return s.base+y+h*clamp((t-beta)/turn+.45/n,0,1)
    });
    for(let d of [r1,r2]){
     const side=d===r1?-1:1;
     const a=point(start,d+.018*side),b=point(end,d+.018*side);
     const l=Math.hypot(a[0]-b[0],a[1]-b[1]);
     r.hit((a[0]+b[0])/2,v-.313,(a[1]+b[1])/2,l+.017,1.332,.094,false,Math.atan2(b[1]-a[1],b[0]-a[0]));
     for(let u=0;u<2;u++){
      const t=start+(end-start)*u/2,T=t+.5*(end-start),U=y+h*(k+.5*u)/n,H=U+.5*h/n;
      const band=(a,b,m,k,col,buf=baluster)=>buf.quad(V0(t,a,U+m),V0(T,a,H+m),V0(T,b,H+k),V0(t,b,U+k),col);
      const d0=d-side*.073,d1=d+side*.077;
      band(d1,d1,-.345,1.067,0xf3f1eb);
      band(d0,d0,-.344,1.067,0xebe8df);
      band(d0,d1,1.065,1.071,0xfffcf0);
      band(d1,d1+side*.004,1.018,1.053,0xdcd4bc);
      band(d0,d1,-.343,-.346,0xbfbeb7);
      if(d===r2){
       band(r1,r2,-.231,-.294,0xd9d5c9);
       band(r2-.181,r2-.159,-.293,-.296,0xfff7da)
      }
     }
    }
   }
  }
  const coreTop=L[3]+.889;
  r.round(cx,coreTop/2,cz,.736,coreTop,0xeeeae1);
  for(let i=0;i<10;i++){
   const a=tau*i/10;
   r.lamp(cx+.731*Math.sin(a),coreTop*.5,cz+.731*Math.cos(a),.023,coreTop,.023,0xffe5af)
  }
  r.hit(cx,0,cz,1.276,coreTop,1.276);
  for(let y of L)r.round(cx,y+.094,cz,.77,.157,0xc6bdb2);
  r.shade(cx,0,cz,4.76,4.15,.54,.878);
  for(const [source,name] of [[ribbon,'stair treads'],[baluster,'white helical ribbon']]){
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.672,metalness:.025,side:T.DoubleSide,emissive:0x86817b,emissiveIntensity:.32});
   const o=source.build(m,false,false);
   r.root.add(o);o.name='MSL · '+name;o.receiveShadow=false;
   if(source===baluster){
    // Smooth the vertical face of the white plaster ribbon, keep
    // the horizontal cap and the underside sharp.
    const pos=o.geometry.attributes.position,norm=o.geometry.attributes.normal;
    for(let i=0;i<pos.count;i++){
     if(Math.abs(norm.getY(i))>.08)continue;
     const x=pos.getX(i)-cx,z=pos.getZ(i)-cz;
     const d=Math.hypot(x,z);
     const side=x*norm.getX(i)+z*norm.getZ(i)<0?-1:1;
     norm.setXYZ(i,side*x/d,0,side*z/d)
    }
   }
  }
 }
 function well(s,r){
  const [a,b,c,d]=hall;
  const beams=[[a,b],[a,d],[b,c]];
  for(const [p,q] of beams){
   for(let j=1;j<=2;j++){
    const lo=L[j]-.491,hi=L[j+1]-.461;
    slat(r,p,q,lo,2.132,.222,0x996746,'wood',true);
    slat(r,p,q,lo+.033,.046,.252,0x604731);
    const n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/1.47);
    for(let i=1;i<n;i++){
     const x=lerp(p[0],q[0],i/n),z=lerp(p[1],q[1],i/n);
     r.box(x,lo+1.115,z,.036,2.086,.034,0x674b3c)
    }
    slat(r,p,q,lo+2.128,.121,.226,coal);
    EducationCentre.glazing(r,[p,q],lo+2.216,hi,1.381,0x2d3637,null,false)
   }
   slat(r,p,q,13.258,.257,.236,white)
  }
  for(let j=1;j<4;j++){
   const lo=L[j];
   for(const [l,u] of [[d[0],cx-2.019],[cx+2.019,c[0]]]){
    if(j<3){
     r.wall((l+u)/2,d[1],u-l,.24,lo-.531,2.176,0x946046,'wood');
     EducationCentre.glazing(r,[[l,d[1]],[u,d[1]]],lo+1.633,L[j+1]-.51,1.363,coal,null,false)
    }
   }
  }
  // The unoccupied roof volume stops above the timber galleries.
  // A glazed safety screen keeps the fourth-floor landing open.
  const protection=wellTop();
  for(let k=0;k<protection.length-1;k++){
   const a=protection[k],b=protection[k+1];
   slat(r,a,b,L[3],1.115,.114,white,'stone',true);
   slat(r,a,b,L[3]+1.113,.041,.121,walnut)
  }
  // Suspended fan over the atrium.
  r.round(1.772,12.686,-8.114,.071,1.246,iron);
  r.round(1.772,12.129,-8.114,.338,.204,steel);
  for(let i=0;i<8;i++){
   const a=tau*i/8;
   r.part('metal',1.772+1.683*Math.cos(a),12.156,-8.114+1.683*Math.sin(a),2.922,.032,.163,0x808481,-a,.096)
  }
 }
 // The university panoramas show a two-part red graphic on L2,
 // orange on L3. Both halves travel with the actual lift leaves.
 function doorGraphics(lift){
  const ink='#192440';
  const sheet=canvas(512,512);
  for(let j=0;j<2;j++){
   sheet.save();sheet.translate(0,256*j);
   sheet.fillStyle=j?'#e29a40':'#b43529';sheet.fillRect(0,0,512,256);
   sheet.fillStyle='#ffebcd';sheet.font='bold 14px Arial';
   sheet.fillText('NUS   /   LIBRARIES',21,32);
   sheet.fillStyle=j?ink:'#fffdf4';
   sheet.font='700 31px Arial';sheet.fillText(j?'A quiet place':'Keep a good',23,106);sheet.fillText(j?'to think.':'book close.',23,142);
   sheet.fillStyle=j?'#ffe8bc':'#f5cb8c';
   sheet.font='bold 14px Arial';
   sheet.fillText(j?'03    /    QUIET  STUDY':'02    /    COLLECTIONS',23,211);
   for(let i=0;i<5;i++){
    sheet.save();sheet.translate(302+i*35,215);
    if(i===4)sheet.rotate(.241);
    let h=[108,142,111,129,154][i];
    sheet.fillStyle=[ink,'#f6d86e','#fff6da','#446e74',ink][i];sheet.fillRect(-12,-h,27,h);
    sheet.fillStyle=i%3===0?'#ffe4ba':'#ca6331';
    sheet.fillRect(-9,-h+9,22,4);sheet.fillRect(-9,-18,22,2);
    sheet.restore()
   }
   sheet.restore()
  }
  const mat=new T.MeshBasicMaterial({map:texture(sheet),toneMapped:false});
  for(let j=1;j<=2;j++)for(let k=0;k<2;k++){
   const geom=new T.PlaneGeometry(1.038,1.039),uv=geom.attributes.uv;
   for(let p=0;p<4;p++)uv.setXY(p,.003+.497*(k+uv.getX(p)),.998-.498*(j-uv.getY(p)));
   const o=new T.Mesh(geom,mat);o.name='MSL · PL1 door notice';
   o.position.set(0,.299,.041);lift.gates[j][k].add(o)
  }
 }
 function landing(r,j,x,z,y){
  if(!j)return;
  const entries=['','Collections','Quiet Study','Discussion'];
  const hi=(L[j+1]||roof)-.616;
  r.part('tile',12.157,y+.014,2.302,5.176,.047,4.549,0x6a6969);
  r.part('stone',12.157,hi,2.324,5.282,.123,4.432,0xebece8);
  for(let d of [-1,1]){
   const u=x+d*1.493;
   // Individual plaster returns hide the metallic service strip
   // but leave a continuous slot behind for the moving lift doors.
   r.box(u,y+1.662,z-.306,.806,3.322,.055,white);
   r.box(u,y+.067,z-.353,.808,.124,.06,0x403f3c);
   r.box(x+d*1.144,y+1.275,z-.339,.073,2.547,.089,0x817d74);
   for(let v of [1.12,3.081]){
    r.round(x+d*1.151,hi-.084,v,.106,.066,0x939490);
    r.lamp(x+d*1.151,hi-.116,v,.166,.026,.166)
   }
  }
  r.print.sign(String(j+1),x+1.38,y+2.48,z-.342,.413,.482,PI,'#f5f4ee','#364052');
  r.print.sign('PL1',x-1.456,y+2.315,z-.342,.402,.22,PI,'#f5f4ee','#202830');
  r.box(x-1.486,y+1.263,z-.372,.156,.475,.038,steel);
  for(let h of [1.185,1.331])r.lamp(x-1.486,y+h,z-.402,.059,.054,.029);
  r.box(x-1.472,y+1.665,z-.376,.312,.17,.048,0x275790);
  r.print.sign(entries[j],x-1.47,y+1.666,z-.413,.302,.162,PI,'#215293','#fffded');
  const u=x+1.637,v=z-.702;
  r.round(u,y+.319,v,.229,.609,0x878684);
  r.round(u,y+.678,v,.232,.093,0x393936);
  r.part('soft',u,y+.728,v,.231,.138,.234,0x938f89);
  r.round(u,y+.041,v,.239,.07,0x525352);
  r.hit(u,y,v,.446,.796,.456);
  const grey=0x655f5e;
  for(let i=0;i<8;i++)r.box(x-2.447+i*.697,y+.043,2.303,.009,.009,4.541,grey);
  for(let i=0;i<8;i++)r.box(x,y+.043,.105+i*.622,5.173,.009,.009,grey);
  r.box(x,y+3.041,1.078,2.393,.417,.061,0x1a2541);
  for(let n of [-1,1])r.box(x+n*.827,y+3.444,1.089,.021,.497,.021,0x646366);
  for(let d of [-1,1]){
   const labels=['','Library Desk       /       Study Area','The Cascade       /       Quiet Study','Study Lounge       /       Rooms   1 – 12'];
   r.print.sign(labels[j],x,y+3.045,1.081+d*.04,2.382,.417,d===-1?PI:0,'#1e2b48','#f9f7ee','M E D I C I N E   +   S C I E N C E')
  }
 }
 function pl(s,r){
  const names=[['中庭与咖啡店','Atrium   /   Good Day Cafe'],['服务台与自习区','Library Desk   /   Study Area'],['安静自习与讨论区','Quiet Study   /   The Cascade'],['讨论室与自习厅','Discussion Rooms   /   Study Lounge']];
  const x=12.143,z=4.62;
  r.mslLift=new GalleryLift(r,x,z,PI,'PL1',['1','2','3','4'],L,L.map(()=>2.582),L.map(()=>0),names);
  doorGraphics(r.mslLift);
  for(let u of [10.084,14.199])r.wall(u,6.697,.248,4.382,-.134,roof,white);
  r.wall(x,8.617,4.223,.271,0,roof,white);
  for(let j=0;j<4;j++){
   const y=L[j],hi=L[j+1]||roof;
   r.wall(x,z,4.189,.319,y+3.318,hi-y-3.269,white);
   r.print.sign('PL1    /    '+(j+1),x,y+3.732,z-.173,2.144,.45,PI,'#273643','#fffbea');
   if(j===0)r.lamp(x,y+3.968,3.07,1.02,.034,.399,0xfff3db);
   landing(r,j,x,z,y)
  }
 }
 function amphitheatre(s,r){
  // The L3 arrows run away from the atrium. The high end of the
  // Cascade arrives amongst Level 4 lounge tables and discussion rooms.
  const lo=L[2],hi=L[3],z=15.623,Z=26.475,dh=hi-lo;
  steps(r,.486,z,.486,Z,lo,hi,2.409,27,false,0x945336);
  for(let j=0;j<27;j++){
   const v=lerp(z,Z,(j+.5)/27),y=lo+dh*(j+1)/27;
   r.box(.482,y-.031,v-.198,2.347,.049,.034,0x6a341f);
   for(let x of [-.548,1.493])r.box(x,y+.008,v,.091,.013,.124,0xf4c482)
  }
  for(let i=0;i<9;i++){
   const v=lerp(z,Z,(i+.5)/9),y=lo+dh*(i+1)/9,w=6.475,x=-3.966;
   r.wood(x,(y+lo)/2-.008,v,w,y-lo+.004,1.215,0x80412d);
   r.wood(x,y-.031,v,w+.023,.066,1.229,0xb06942);
   for(let j=0;j<4;j++){
    const u=x-2.415+1.613*j;
    r.box(u,y+.021,v-.262,1.596,.054,.634,i%2?0xcf3b19:0xe14a18);
    if(j===3||i%2===0){
     r.box(u,y-.274,v-.611,.176,.083,.018,0xded7c9);
     for(let k of [-1,1])r.box(u+.044*k,y-.279,v-.623,.031,.031,.016,0x6d6861)
    }
   }
   r.hit(x,lo-.042,v,w,dh*(i+1)/9+.121,1.212);
   if(i>0&&i<8){
    const chair=r.v(-1.061,y+1.234,v-.234);
    r.action(-.164,y-.261,v-.211,1.143,'坐在 The Cascade',()=>Venues.sit(chair,r.site.angle,true),.42)
   }
  }
  for(let x of [-7.187,1.693]){
   const d=x<0?1:-1;
   for(let i=0;i<27;i++){
    const v=lerp(z,Z,(i+.5)/27),y=lo+dh*(i+.5)/27;
    const h=y-lo+1.081;
    r.box(x,lo+h/2,v,.14,h,.412,white);
    r.hit(x,lo,v,.139,h,.411);
    if(i%4===0)r.beam([x,y+.797,v],[x+d*.093,y+.914,v],.032,steel)
   }
   r.beam([x,lo+1.072,z],[x,hi+1.081,Z],.164,white);
   r.beam([x+d*.108,lo+.9,z],[x+d*.108,hi+.912,Z],.071,0x864d31);
   r.beam([x+d*.109,lo+.801,z],[x+d*.109,lo+.848,z-.28],.067,0x745343)
  }
  // Over the low end, leave a double-height white reveal for the roof
  // light. The short L4 partition closes only the open edge above it.
  r.wall(-2.714,z-.053,8.928,.129,hi,1.05,white);
  for(let x of [-7.184,1.713]){
   r.wall(x,(z+Z)/2,.123,10.842,hi,1.019,white);
   r.wood(x,hi+1.023,(z+Z)/2,.126,.045,10.883,0x905d40)
  }
  for(let k=0;k<13;k++)for(let j=0;j<4;j++){
   r.part('disc',-.374+k*.149,lo+.026,14.925+.128*j,.035,.028,.036,0xffc757)
  }
  r.box(-2.749,(hi+lo)/2,26.589,8.914,dh,.233,white);
  r.hit(-2.741,lo,26.663,8.91,dh,.161);
  for(let x of [-10.024,3.268]){
   r.box(x,roof-.349,20.975,.226,.746,15.799,white);
   for(let j=0;j<8;j++)r.lamp(x,roof-.739,14.069+j*1.979,.141,.036,1.647)
  }
  for(let z of [13.283,28.654]){
   r.box(-3.381,roof-.323,z,13.534,.742,.39,white);
   r.lamp(-3.413,roof-.718,z,12.706,.033,.087,0xfffbf5)
  }
 }
 function build(s,r){well(s,r);curved(s,r);pl(s,r);amphitheatre(s,r)}
 return {cx,cz,beta,r1,r2,turn,wellTop,build}
})();
