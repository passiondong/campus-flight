'use strict';
// University Cultural Centre and NUS Museum, Kent Ridge Crescent.
// The atrium follows the bowed frontage in OSM. Doors and galleries are
// reconstructed for exploration, not intended as a building access plan.
function culturalCentre(s){
 const sand=0xd0ad99,beige=0xe7dbcf,trim=0xa89b89,slate=0x4b565d,copper=0x8e6541;
 const p=outline(s),panes=new Batch(),cream=0xf2e8d4,roof=0xa19e93;
 const ground=1.52,concourse=7.31,top=16.67;
 const wall=(x,z,w,d,lo,hi,col=sand)=>s.box(x,(lo+hi)/2,z,w,hi-lo,d,col);
 const arc=x=>39.05-(x+28.83)**2*.00668;
 // Atrium floor and curved envelope.
 const bow=Array.from({length:29},(_,i)=>[-63.39+i*2.42,arc(-63.39+i*2.42)]);
 const foyer=[[-63.43,6.61],[-43.26,5.24],[-25.57,3.71],[-25.71,-2.13],[-.49,-2.04],[-.28,18.37],[4.37,18.37],[4.37,30.4],...bow.slice().reverse()];
 walkPlate(s,foyer,-5.56,ground,beige,0xd9cfc2,beige);
 walkPlate(s,foyer,top-.52,top,trim,roof,beige,false);
 wall(4.23,26.29,.61,14.95,1.36,16.62,beige);
 wall(1.8,18.86,5.65,1.03,-1,16.5,beige);
 wall(-63.42,18.52,1.06,26.32,-1,16.46,beige);
 wall(-57.36,9.42,12.27,3.32,-1,16.45,beige);
 const border=edgeOffset(foyer,.13);
 s.belt(border,border,top,top+.47,cream);
 for(let j=0;j<bow.length-1;j++){
  const a=bow[j],b=bow[j+1],mid=(a[0]+b[0])/2,door=Math.abs(mid+29)<4.69;
  const low=door?5.42:ground;
  const rot=Math.atan2(b[1]-a[1],b[0]-a[0]);
  if([0,1,26,27].includes(j)){
   const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
   s.box(x,9.03,z,2.78,15.14,1.17,sand,rot);
   for(let i=0;i<9;i++)s.box(x,2.16+i*1.71,z+.57,2.58,.022,.17,trim,rot)
  }else{
   glassPortal(s,panes,a,b,low,16.75,[low,5.4,6.58,9.78,10.97,14.22,16.76],2.37,0x86afad,0x9fa798,.127)
  }
  if(j%3===0){
   s.post(a[0],8.4,a[1]-2.61,.34,15.51,cream);
   s.box(a[0],16.26,a[1]-1.85,.37,.62,4.43,trim)
  }
 }
 for(let j=0;j<7;j++){
  let x=-55.9+j*8.19;const L=arc(x)-5.67;
  s.box(x,15.96,4.94+L/2,.46,.58,L,cream);
  for(let i=0;i<5;i++)s.post(x,15.64,7.1+L*i*.196,.29,.117,0xffda96)
 }
 // Recess the smaller theatre. The portal at the east end of the foyer
 // leads straight through to the Ho Bee Auditorium.
 const theatre=[p[0],p[1],p[2],p[3],p[4],[-63.36,31.15],[-51.29,21.5],p[28],p[29],p[30],p[31]];
 s.mass(theatre,-7.8,24.32,0,beige,roof);
 const core=[[-102.32,-26.35],[-92.56,-35.29],[-78.24,-17.84],[-70.07,-24.19],[-49.86,-.74],[-72.49,16.32]];
 s.mass(core,16.51,5.64,0,0xd9d2c5,0xafa99e);
 for(let j=0;j<4;j++)roofUnit(s,-73-j*3.62,-3-j*4.24,22.16);
 s.block(-38.41,7.83,26.5,5.62,-6.47,22.88,0,0xd4b09b,roof);
 s.block(-14.89,-20.32,20.7,47.25,-6.21,24.13,4,beige,roof,0);
 for(let k=0;k<3;k++){
  s.block(-15.46,-10.16-9.2*k,12.28,7.51,17.92,1.07,0,slate,0x69777c);
  for(let j=0;j<4;j++)s.box(-20+j*3.04,19.14,-10.16-9.2*k,.17,.21,7.32,cream)
 }
 // Warm timber screens, gallery edges, stair and information island.
 for(let x=-22;x<=-4;x+=1.06)wall(x,3.56,.64,.42,1.47,16.62,Math.round(x)%2?copper:sand);
 s.box(-12.9,4.55,3.77,17.14,3.84,.59,0x415461);
 s.sign('HO BEE AUDITORIUM',-12.83,5.13,4.09,14.31,1.29);
 s.sign('UNIVERSITY  CULTURAL  CENTRE',-12.83,3.56,4.09,12.84,.71);
 for(let f=0;f<2;f++){
  const y=concourse+f*4.19;
  const shelf=[[-52.23,10.53],[-25.38,10.32],[-25.38,3.24],[-.8,3.12],[-.85,9.17],[-25.78,9.32],[-25.84,14.45],[-51.17,14.63]];
  walkPlate(s,shelf,y-.49,y,beige,0xd3c0ae,0xc6b2a0);
  balustrade(s,shelf.slice(4),y,1.14,slate,true);
  deckSlab(s,-3.11,14.02,5.38,11.93,y+.29,.49,beige);
  balustrade(s,[[-5.77,8.21],[-5.77,19.95],[-.41,19.95]],y+.29,1.08,slate,true);
  for(let j=0;j<4;j++){
   const x=-49.6+j*6.81;
   lobby(s,x,10.71,y,3.91,2,0xc5b399,0x353946,3.35)
  }
 }
 lobby(s,-41.6,10.73,ground,8.42,4,trim,0x405969,4.25);
 s.sign('UCC THEATRE',-41.6,6.28,10.94,8.04,.84);
 const rise=(concourse-ground)/32;
 for(let j=0;j<32;j++){
  let x=-27.2-j*.363,z=20.51,hi=ground+(j+1)*rise;
  s.box(x,hi-.24,z,.39,.48,4.22,beige);
  for(let v of [18.43,22.56]){
   s.box(x,hi+1.01,v,.43,.074,.087,slate);
   if(j%3===0)s.post(x,hi+.51,v,.034,1.04,slate)
  }
  let q=rectangle(x,z,.38,4.19).map(p=>s.pt(...p));
  addShape(q,s.base+hi-.49,s.base+hi,()=>s.base+hi)
 }
 deckSlab(s,-41.42,18.39,5.64,8.26,concourse,.47,beige);
 balustrade(s,[[-44.21,14.51],[-44.21,22.42],[-38.61,22.42]],concourse,1.05,slate,true);
 for(let z of [15.86,20.39])s.post(-42.56,4.38,z,.29,5.8,cream);
 for(let j=0;j<4;j++){
  const z=16.5+j*3.91;
  s.box(-53.91,3.5,z,1.49,4.31,2.83,0x764d34);
  s.box(-53.09,3.88,z,.12,2.21,1.75,j%2?0x829b91:0xe6b797)
 }
 for(let i=0;i<11;i++)s.box(-56.6+i*4.88,1.528,23.44,.025,.012,19.22,trim);
 for(let z of [13,18,23,28])s.box(-28,1.529,z,49,.015,.022,trim);
 for(let i=0;i<5;i++){
  let x=-13.91+2.61*i;
  const v=6.81+i*.72;
  brace(s,[x,16.17,25.4],[x,v,25.4],.026,slate);
  s.mass(s.ring(x,25.4,.72,8),v-.47,.47,0,0xe5c98d,0xffeaca);
  s.cap(s.ring(x,25.4,.63,8),v-.48,0xffe7b3)
 }
 // Deep white and brushed-metal canopy at the mapped drop-off.
 deckSlab(s,-29.51,41.27,13.82,5.64,ground,1.83,0xb3a99a);
 s.stairs(-29.51,44.14,13.76,ground,6,.34,1.11);
 cultureEntry(s,bow);
 s.b.gateways=[{xz:s.pt(-28.98,39.05),elev:s.base+ground,angle:s.angle,width:8.45,door:4.38},...s.b.gateways];
 // Lower museum wing and open covered link to the conservatory plaza.
 const museum=[[3.74,19.2],[35.12,19.18],[35.24,-10.5],p[22],p[21],p[20],p[19],p[18],p[13],p[12]];
 s.mass(museum,-7.32,21.51,0,sand,0xaaa69b);
 const upper=rectangle(53.48,10.36,27.85,30.12);
 s.mass(upper,14.18,2.29,0,beige,0x9b9a92);
 for(let j=0;j<3;j++)roofUnit(s,46.14+j*7.33,4.54,16.48);
 const east=[p[13],p[14],p[15],p[16],p[17],p[18]];
 walkPlate(s,east,3.28,4.15,beige,roof,beige,false);
 for(let j=0;j<6;j++){
  const x=70.41+6.2*j;
  s.post(x,-.66,28.42-2.56*j,.34,8.19,cream);
  s.post(101.42,-1.85,9.43-8.94*j,.32,10.51,beige)
 }
 for(let x of [12.6,24.4,42.67,64.03]){
  s.block(x,29.81,10.21,1.7,-2.63,16.87,3,0xb0c7c7,trim,2);
  for(let j=0;j<6;j++)s.box(x-4.82+j*1.93,7.14,30.74,.09,14.24,.18,slate)
 }
 deckSlab(s,52.22,31.42,14,6.78,-.28,4.03,0xd8cdc3);
 lobby(s,52.22,29.83,-.28,8.5,4,slate,0x506779);
 s.stairs(52.22,34.97,12.85,-.28,8,.36,.42);
 s.box(52.32,5.55,31.7,12.94,.46,4.76,slate);
 s.sign('NUS MUSEUM',52.22,7.03,29.94,9.79,1.74);
 const sub=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.137,metalness:.316,transparent:true,depthWrite:false,envMapIntensity:1.046,opacity:.364});
 const o=panes.build(sub,false,false);o.name='UCC · glazed foyer';
 concertHall(s)
}

// Post-2018 entrance, viewed from Kent Ridge Crescent. A thin, tapered
// metal screen stands in front of the bowed glass line. The drive behind
// the screen, the path into the foyer and the flight route are all open.
function cultureClear(x,z){
 if(D.k!=='nus'||Math.abs(x+417)>59||Math.abs(z+369)>59)return false;
 const a=x+366.5,b=z+408.5,u=a*.939027+b*.343837,v=b*.939027-a*.343837;
 return v>29.647&&v<66.221&&u> -49.175&&u< -14.971
}
function cultureEntry(s,bow){
 const copper=0x7f4437,bronze=0x805145,edge=0x422d28,stone=0xe4dfce,grey=0xa8aea4;
 const t=setAxis(s,-28.904,57.119,.083);t.base=s.base;
 const bar=(q,x,y,z,w,h,d,c,a=0)=>q.f.box(...q.v(x,y,z),w,h,d,c,-q.angle-a);
 const ground=(x,z)=>height(...s.pt(x,z))-s.base;
 const heightAt=u=>10.195-u*.128;
 const faces=[0x754334,0x754336,0x714433,0x784538,0x754132,0x744336,0x784436];
 // The taller end carries the three-line sign. The low end returns into
 // a pier beside the drive. Keep the intervening opening wide enough
 // for the continuous visitor path, including a third-person camera.
 for(let j=0;j<64;j++){
  const x=-13.822+j*.364,u=x+.365,open=x> -5.517&&x<5.672;
  let base=open?6.942:height(...t.pt(x,0))-t.base-.298;
  let hi=heightAt(x),top=heightAt(u);
  function wall(d,c){
   t.tops.quad(t.v(x,base,d),t.v(u,base,d),t.v(u,top,d),t.v(x,hi,d),c,1,1,t.i)
  }
  wall(.227,faces[(5*j+3)%7]);wall(-.227,bronze);
  t.tops.quad(t.v(x,hi,-.227),t.v(x,hi,.227),t.v(u,top,.227),t.v(u,top,-.227),edge,1,1,t.i);
  if(open)bar(t,x+.182,base,0,.377,.061,.471,edge);
  bar(t,x,(base+hi)*.5,.228,.012,hi-base,.024,0x4e2b21);
  if(j%3===0)for(let h=3.186+(j%2)*1.42;h+.666<hi;h+=3.227){
   if(h>base)bar(t,x+.547,h,.231,1.089,.012,.019,0x5f372b)
  }
 }
 for(let x of [-13.819,-5.451,5.832,9.455]){
  let lo=height(...t.pt(x,0))-t.base-.249,h=heightAt(x);
  t.box(x,(h+lo)*.5,0,.089,h-lo,.461,edge)
 }
 for(let [x,w,y]of [[-9.661,8.329,1.37],[.182,11.444,6.942],[7.654,3.651,1.278]])recordPrism(t,rectangle(x,0,w,.444),y,heightAt(x));
 for(let [name,y,w]of [['UNIVERSITY',6.849,5.264],['CULTURAL',5.773,4.738],['CENTRE',4.697,3.786]]){
  t.sign(name,-12.821+w*.5,y,.252,w,1.175,'#e2dace')
 }
 const beams=[];
 for(let i=0;i<27;i++){
  const a=i/26,v=38.584+a*18.811,x=-29.003+.29*a,
    h=6.784+.737*a*a,w=6.141+1.961*Math.sin(PI*a);
  const z=v-.295*Math.sin(a*PI);
  beams.push([[x-w,h,z],[x+w,h,z]]);
  if(!i)continue;
  let [l,r]=beams[i-1],[u,b]=beams[i];
  const p=(a,d=0)=>s.v(a[0],a[1]+d,a[2]);
  s.tops.quad(p(l),p(r),p(b),p(u),0xecddbd,1,1,s.i);
  s.tops.quad(p(l,.827),p(r,.827),p(b,.827),p(u,.827),0xb7b2a4,1,1,s.i);
  for(let [a,c]of [[l,u],[r,b]]){
   s.tops.quad(p(a),p(c),p(c,.401),p(a,.401),stone,1,1,s.i);
   s.tops.quad(p(a,.393),p(c,.393),p(c,1.336),p(a,1.336),copper,1,1,s.i);
   brace(s,[a[0],a[1]+1.34,a[2]],[c[0],c[1]+1.34,c[2]],.063,edge,5)
  }
  if(i%2===0)bar(s,x,h-.032,z,2*w,.083,.058,0xb9b098);
  if(i%4===0)for(let d of [-1,1])bar(s,x+d*3.02,h-.066,z,.917,.055,.333,0xffe6bc);
  recordPrism(s,[[l[0],l[2]],[r[0],r[2]],[b[0],b[2]],[u[0],u[2]]],l[1],h+.87)
 }
 for(let u of [-35.913,-21.732]){
  for(let v of [44.72,56.434]){
   let h=ground(u,v);
   s.post(u,(7.697+h)/2,v,.199,7.697-h,0x57443d);
   s.post(u,h+.242,v,.239,.499,grey)
  }
 }
 for(let i=0;i<=6;i++){
  let x=-34.546+i*1.809;
  if(i>=2&&i<=4)continue;
  let y=ground(x,46.68);
  s.f.post(...s.v(x,y+.411,46.68),.133,.835,grey);
  s.f.post(...s.v(x,y+.782,46.68),.139,.189,0xc19544)
 }
 for(let i=2;i<26;i++){
  const [x,z]=bow[i],next=bow[i+1];
  // Triangular upper fins and interior transoms visible through the skylight.
  const a=s.v(x,14.22,z-.068),b=s.v(x,16.617,z+.104),c=s.v(x,16.394,z-2.291);
  s.tops.tri(a,b,c,0xcecec0,undefined,s.i);
  if(i%2===0){
   let u=(x+next[0])*.5,v=(z+next[1])*.5;
   s.f.post(...s.v(u,15.793,v-1.739),.163,.159,0xffedbc)
  }
  if(x< -34.315||x> -23.71){
   bar(s,x,9.221,z-.621,.149,14.593,.871,0xcccdbb);
   bar(s,x,1.572,z+.017,2.447,.154,.248,grey)
  }
 }
 for(let d of [-1,1]){
  let x=-29+d*4.776;
  bar(s,x,3.487,38.981,.138,4.079,.238,edge);
  bar(s,x,5.441,38.917,.231,.157,.271,edge)
 }
 bar(s,-29,5.442,38.997,9.716,.193,.401,edge);
 for(let j=0;j<2;j++){
  for(let i=0;i<19;i++)bar(s,-48.121+1.933*i,6.937+j*4.263,13.219,1.641,.069,.309,0xffe3b6)
 }
 // Two sculptural bird silhouettes outside the glass stair hall.
 bronzeBirds(s);
 SlopeGarden.bed(s,-58.557,39.913,-37.978,43.423,3.547,.889,1);
 SlopeGarden.bed(s,-55.828,42.168,-37.794,44.673,2.074,.69,2);
 SlopeGarden.bed(s,-43.424,58.242,-35.657,58.613,1.313,.846,0);
 SlopeGarden.bed(s,-42.31,59.613,-36.699,59.708,1.78,.667,2);
 SlopeGarden.bed(s,-18.856,59.651,-6.655,57.866,1.432,.927,1);
 SlopeGarden.bed(s,-21.338,42.614,-7.729,39.913,1.784,1.436,0);
 for(const [x,z,size]of [[-58.301,41.54,97],[-59.722,40.612,82],[-14.721,40.214,102]]){
  const [a,b]=s.pt(x,z);planted.push([a,b,size,2,height(a,b)])
 }
}
function bronzeBirds(s){
 const shapes=new Batch(),golden=0xae773b;
 for(let [x,z,d]of [[-52.835,39.013,1],[-42.303,41.711,-1]]){
  const h=height(...s.pt(x,z))-s.base;
  s.post(x,h+.952,z,.123,1.933,0x776859);
  s.post(x,h+.342,z,.189,.661,0x857863);
  const make=(spine,col)=>{
   const q=new T.CatmullRomCurve3(spine.map(([u,y,w])=>new V(x+u*d,h+y,z+u*.29)));
   let last;
   for(let k=0;k<=32;k++){
    const f=k/32,v=q.getPoint(f),t=q.getTangent(f),a=t.clone().cross(new V(0,0,1)).normalize(),b=t.clone().cross(a);
    let j=Math.min(spine.length-2,Math.floor(f*(spine.length-1))),r=lerp(spine[j][2],spine[j+1][2],f*(spine.length-1)-j);
    const ring=[];
    for(let i=0;i<13;i++){
     const p=v.clone().addScaledVector(a,r*Math.cos(i*tau/13)).addScaledVector(b,.619*r*Math.sin(i*tau/13));
     ring.push(s.v(p.x,p.y,p.z))
    }
    if(last)for(let i=0;i<13;i++)shapes.quad(last[i],ring[i],ring[(i+1)%13],last[(i+1)%13],col);
    last=ring
   }
  };
  make([[-1.104,2.948,.011],[-.746,2.416,.293],[-.183,2.123,.496],[.418,2.196,.455],[.879,2.622,.223],[.832,2.946,.113],[.665,3.326,.142],[.479,3.739,.34],[.186,4.116,.024]],golden);
  make([[.451,3.614,.052],[.675,3.59,.294],[.882,3.592,.224],[1.066,3.487,.016]],0xc09551)
 }
 let m=new T.MeshStandardMaterial({metalness:.693,roughness:.377,envMapIntensity:1.326,vertexColors:true,side:T.DoubleSide});
 const a=shapes.build(m,false,true);a.name='UCC · bronze pair'
}
