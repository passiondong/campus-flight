'use strict';
// UTown, north end of Town Green. Fit the lecture theatre to the mapped
// footprint. The recessed ground floor is open to pedestrians. Furniture,
// study lights, timber screens and planting are an interpretation.
const TownGreen=(()=>{
 const porcelain=0xeae5db,white=0xf3f1ea,iron=0x38454b,sill=0x849898,slate=0x2e444d;
 const wood=0xb87545,cream=0xc9b697;
 function rounded(w,d,r,steps=6){
  const p=[];
  for(let i=0;i<4;i++){
   const x=i===0||i===3?w-r:r-w,z=i<2?d-r:r-d;
   for(let j=0;j<=steps;j++){
    const a=(i+j/steps)*PI*.5;
    p.push([x+r*Math.cos(a),z+r*Math.sin(a)])
   }
  }
  return p
 }
 function auditorium(s){
  // Floating dark frames wrap a warm box. A separate perforated layer
  // gives a parallax effect as the observer moves along the lawn.
  const hull=rounded(12.54,13.89,2.84),edge=rounded(13.63,14.89,3.85);
  const c=canvas(640,512),gradient=c.createLinearGradient(0,0,0,512);
  gradient.addColorStop(0,'#643834');gradient.addColorStop(.16,'#9e4c32');
  gradient.addColorStop(.48,'#c4623a');gradient.addColorStop(.84,'#743b2c');gradient.addColorStop(1,'#34282b');
  c.fillStyle=gradient;c.fillRect(0,0,640,512);
  for(let j=0;j<16;j++){
   const x=40*j;
   const grad=c.createLinearGradient(x,0,x+40,0);
   grad.addColorStop(0,'#331c1e5e');grad.addColorStop(.13,'#88452e2e');
   grad.addColorStop(.65,'#ffa56335');grad.addColorStop(1,'#8b392908');
   c.fillStyle=grad;c.fillRect(x,0,40,512);
   c.fillStyle='#ffb6754d';c.fillRect(x,67,1.4,363)
  }
  const panel=new Batch(),mat=new T.MeshStandardMaterial({map:texture(c,true),vertexColors:true,roughness:.39,metalness:.17,side:T.DoubleSide});
  mat.customProgramCacheKey=()=> 'amber-lantern-01';
  mat.onBeforeCompile=f=>{
   f.uniforms.warmScene=night;
   f.fragmentShader='uniform float warmScene;\n'+f.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight+=diffuseColor.rgb*(.182+warmScene*2.4);
    #include <opaque_fragment>`)
  };
  for(let i=0;i<hull.length;i++){
   const [x,z]=hull[i],[u,v]=hull[(i+1)%hull.length];
   let l=Math.hypot(u-x,v-z);
   panel.quad(s.v(x,5.13,z),s.v(u,5.13,v),s.v(u,21.51,v),s.v(x,21.51,z),0xffffff,l/9,1)
  }
  const lantern=panel.build(mat,false,false);lantern.name='Ngee Ann Kongsi · curtain';
  // Backing provides the same picking and collision surface as other venues.
  s.mass(rounded(12.48,13.8,2.83),5.06,16.62,0,0x6f3832,slate);
  s.mass(edge,4.62,.61,0,porcelain,0xb6b9b2);
  s.belt(edge,edge,4.52,4.64,iron);
  s.mass(edge,21.56,.83,0,white,0xb7babe);
  s.belt(hull,edge,21.43,21.57,0x354247);
  s.mass(rounded(12.89,14.13,3.01),22.37,.67,0,0xcac7ba,0x8f9993);
  s.mass(rounded(10.63,12.09,2),23,.45,0,0xa5acab,0xb5b8ae);
  for(let y of [5.48,8.396,12.66,16.99,21.29]){
   s.belt(rounded(12.73,14.07,3.017),rounded(12.73,14.07,3.017),y-.071,y+.085,slate)
  }
  for(let i=0;i<hull.length;i++){
   const [x,z]=hull[i],[u,v]=hull[(i+1)%hull.length];
   const d=Math.hypot(u-x,v-z),angle=Math.atan2(v-z,u-x),n=Math.max(1,Math.round(d/1.358));
   for(let j=0;j<n;j++){
    const a=x+(u-x)*j/n+.206*(v-z)/d,b=z+(v-z)*j/n-.206*(u-x)/d;
    s.box(a,13.45,b,.117,16.31,.39,iron,angle);
    if(d>7&&j%4===0)s.box(a,13.45,b,.181,16.31,.693,0x263841,angle)
   }
  }
  s.block(-.41,-4.9,18.66,13.1,-4,8.58,2,0xb2bec0,slate,2);
  for(let i of [-1,1]){
   s.post(i*9.03,.64,10.035,.511,8.06,porcelain);
   s.post(i*10.63,.74,2.18,.38,8.16,white)
  }
  s.box(0,2.33,10.21,24.55,.443,10.42,white);
  for(let i=0;i<14;i++)s.box(-11.42+1.74*i,2.064,10.21,.125,.15,9.77,cream);
  s.box(0,4.13,15.01,21.56,.858,.147,slate);
  s.sign('NGEE ANN KONGSI AUDITORIUM',0,4.148,15.094,16.92,.676,'#fff4d7');
  for(let i of [-1,1])for(let j=0;j<3;j++){
   const x=i*(2.571+j*2.444);
   s.box(x,.593,1.81,.139,4.272,.173,iron);
   s.box(x+1.11,2.75,1.83,2.28,.114,.19,iron)
  }
 }
 function clear(x,z){
  if(D.k!=='nus')return false;
  if(x> -330&&x< -301&&z>164&&z<195)return true;
  if(x> -313&&x< -234&&z> -839&&z< -803)return true;
  if(x> -309&&x< -229&&z> -821&&z< -732&&Math.hypot(x+248,z+764)<51)return true;
  if(x> -269&&x< -193&&z> -732&&z< -682)return true;
  if(x> -124&&x< -63&&z> -23&&z<16)return true;
  if(x>212&&x<282&&z>135&&z<171&&Math.hypot(x-249,z-153)<20)return true;
  return false
 }
 function trees(){
  // Leave the centre of the grass open. Frame the views of the two
  // entrance buildings with broad canopies at the path bends.
  for(const [x,z,h] of [
   [-311,-801,125],[-317,-784,94],[-300,-762,112],[-282,-743,85],
   [-219,-744,116],[-226,-774,95],[-232,-792,102],[-235,-819,115],
   [-211,-696,94],[-278,-716,81],[-322,-802,86],[-328,-788,102]
  ])planted.push([x,z,h,1])
 }
 function cafe(k,s,x,z,angle,style=0){
  const a=k.siteAt(s,x,z,angle);
  const shade=style===0?0xe5e4db:0xb47c52;
  a.post(0,.41,0,.067,.758,iron);
  a.post(0,.075,0,.261,.062,iron);
  a.box(0,.796,0,1.172,.063,.777,shade);
  a.box(0,.752,0,1.101,.04,.724,slate);
  for(let side of [-1,1]){
   const t=.721*side;
   const tint=style===1?0x65594f:side>0?0x468384:0x3d544e;
   a.box(0,.493,t,.453,.056,.424,tint);
   a.box(0,.661,t+.188*side,.447,.327,.048,tint);
   for(let f of [-1,1])for(let d of [-1,1])a.box(f*.16,.245,t+d*.148,.027,.5,.027,iron)
  }
  if(style!==2){
   // A laptop, paper and a reusable cup give the table a recognisable scale.
   a.box(.129,.845,.104,.345,.026,.231,sill);
   a.box(.129,.933,.012,.341,.192,.018,slate);
   a.box(.129,.936,.022,.304,.171,.004,0xb0d3dc);
   a.box(-.221,.834,.098,.205,.013,.263,0xf3eee3,-.306);
   a.post(.395,.909,.253,.034,.166,.915<k.garden.random()?iron:0xdbd3c4)
  }
  k.shadow.add(a,0,0,1.339,1.521,.727,.57)
 }

 function plaza(k){
  const s=k.site(-261.4,-832.7,-.147);
  k.pavement(s,0,12.8,31.9,17.2,0xd1c2ae,.068,1.5);
  k.ink(s,0,12.6,31.9,17.8,'#bdb7a6',1.55);
  for(let x of [-12.9,-9.62,-6.41,-3.2,0,3.2,6.41,9.62,12.9]){
   for(let z of [8.7,13.7]){
    k.strip(s,x,3.43,z,1.75,.058,0xffdaa3)
   }
  }
  for(let i of [-2,-1,0,1,2]){
   const x=i*3.19;
   cafe(k,s,x,11.48,0,(i+3)%3);
   cafe(k,s,x+.27,6.49,PI,(i+1)**2%3)
  }
  for(let dir of [-1,1]){
   const a=dir*11.371;
   k.planter(s,a,15.61,3.67,1.522,.457,0x817870,cream);
   k.garden.bed(s,a,15.61,3.53,1.41,.84,'sedge',[0x5e8b45,0x668541,0x89b449],.347);
   k.garden.bed(s,a,15.7,2.98,1.126,1.312,'palm',[0x306b39,0x65883a],.396);
   k.lamp(s,a+dir*1.76,19.45,3.12);
   k.bench(s,dir*8.51,16.14,dir*.35,0x8a5d42,1.74)
  }
  // ERC: the front façade follows the offset between auditorium and lawn.
  const a=k.site(-293.4,-826.93,.204);
  k.pavement(a,0,3.75,34.3,12.31,0xccc7b8,.069,1.1);
  k.ink(a,0,4,34.2,13.5,'#c4bfae',1.98);
  const y0=4.733;
  a.box(0,y0+.07,2.06,34.41,.311,8.49,white);
  a.box(0,y0-.34,6.16,34.55,.759,.43,slate);
  a.sign('EDUCATION RESOURCE CENTRE',-.63,y0-.318,6.404,24,.64,'#fcf4e7');
  for(let i=-4;i<=4;i++){
   let x=i*3.921,l=k.y(a,x,5.12),h=y0-l;
   a.post(x,y0-h*.5,5.12,.137,h+.22,sill);
   a.box(x,y0-.174,2.31,.131,.238,7.25,iron);
   k.strip(a,x,y0-.174,5.87,2.64,.046,0xffcd8b);
   if(i>-4&&i<4&&i!==0)k.bench(a,x,3.98,0,.477<k.garden.random()?wood:0x9d633e,2.81)
  }
  for(let j=0;j<3;j++){
   // Sitting walls follow the ground rather than cutting across the path.
   k.border(a,-3.6,7.89+.63*j,20.61,.616,.158-j*.017,.256,0xc6b7a4);
   k.border(a,-3.6,8.153+.63*j,20.61,.112,.261-j*.017,.05,0x9e8975)
  }
  for(let j=0;j<5;j++){
   const x=-10+j*4.714;
   k.planter(a,x,10.75,4.32,1.57,.32);
   k.garden.bed(a,x,10.78,4.17,1.5,.41,'hedge',[0x5f8239,0x778535,0x597230],.259);
   k.garden.bed(a,x,11.29,3.93,.613,.49,'bloom',[0xe79e7b,0xffddad,0xd8846b],.251)
  }
  const entry=k.site(-246.26,-816.61,-.48);
  for(let i=0;i<6;i++){
   k.bench(entry,6.53,-9.7+i*6.37,-PI/2,0xa76345,2.36);
   if(i%2)k.lamp(entry,6.42,-12.29+i*6.37,3.72)
  }
 }
 function signs(k,s,title,names){
  const shade=0x1c3a4c;
  s.box(0,.072,0,2.01,.168,.57,0xb7b1a1);
  s.box(0,1.244,0,1.846,2.33,.227,shade);
  s.box(-.869,1.234,.121,.103,2.263,.04,0xdd752f);
  s.box(0,2.434,0,1.86,.059,.252,sill);
  s.sign('NUS',-.399,2.156,.128,.629,.251,'#fff1dd');
  s.sign('UNIVERSITY TOWN',.338,2.166,.128,.665,.091,'#ffaf60');
  s.sign(title,0,1.75,.128,1.383,.251,'#f4f9f5');
  names.forEach(([txt,dir],i)=>{
   const y=1.27-i*.41;
   s.box(.052,y+.181,.121,1.399,.009,.012,sill);
   s.sign(txt,-.103,y,.129,1.112,.129,'#e3ebe7');
   s.sign(dir,.68,y,.129,.189,.154,'#ffcc73')
  });
  k.shadow.add(s,0,0,2.31,.8,.57,.61)
 }
 function shade(k,a,n,start=0){
  for(let j=0;j<n;j++){
   let x=start+j*3.988;
   const y=k.y(a,x,0);
   const z=1.8,h=3.791;
   a.post(x,y+h*.5,-z,.103,h+.13,sill);a.post(x,y+h*.5,z,.103,h+.13,sill);
   a.box(x,y+h,0,.145,.231,4.33,iron);
   if(j+1<n){
    const x0=x+1.994,b=k.y(a,x+3.988,0);
    // Step the awning gently to bridge the sloping site.
    const top=(b+y)*.5+h;
    a.box(x0,top+.077,0,4.027,.18,4.276,white);
    for(let d of [-1,1]){
     a.box(x0,top+.114,d*2.109,4.018,.253,.082,sill);
     k.strip(a,x0,top-.056,d*1.68,2.43,.056,0xfff4d5)
    }
   }
  }
 }
 function grounds(k){
  plaza(k);
  const lane=k.site(-281.46,-728.49,.707);
  k.pavement(lane,0,1.1,69.87,5.8,0xcbbdab,.066);
  for(let j of [-3,-2,-1,0,1,2,3]){
   const x=9.575*j;
   if(j===0)continue;
   k.bench(lane,x,-2.13,PI,0xa06547,2.338);
   k.lamp(lane,x+2.971,-2.23,3.22);
   const stem=x-1.561;
   k.planter(lane,stem,-3.473,5.88,1.46,.267);
   k.garden.bed(lane,stem,-3.473,5.75,1.419,.598,'sedge',[0x9baa3b,0x6c943d,0x556f30],.221);
   k.garden.bed(lane,stem,-3.579,5.53,1.31,.915,'palm',0x467734,.184)
  }
  shade(k,lane,8,-30.44);
  signs(k,k.site(-243.71,-701.28,-2.51),'Town Green',[['CREATE','→'],['Town Plaza','↗'],['Stephen Riady','←']]);
  signs(k,k.site(-279.53,-812.36,-.047),'Town Green',[['ERC','↑'],['Auditorium','→'],['Town Plaza','↓']]);
  const patio=k.site(-205.91,-698.04,.589);
  k.pavement(patio,0,-1,46.2,5.8,0xdfd5c3,.063,1.349);
  shade(k,patio,10,-18.032);
  for(let j of [-2,-1,1,2]){
   const x=j*7.987;
   k.bench(patio,x,-2.7,PI,0x8d6040,2.52);
   k.garden.bed(patio,x+2.469,-3.481,2.52,1.37,.739,'sedge',[0x94aa3b,0x8ba73c,0x496e36])
  }
 }
 function study(add){
  const a=-.147,c=Math.cos(a),s=Math.sin(a);
  const sit=(x,z,i,d)=>{
   const u=-261.4+c*x-s*z,v=-832.7+s*x+c*z;
   const actor=add('ut'+i,['Ari','June','Mira','Kian','Jay','Lina'][i],'自习中的同学','walker',u,v,a+(d>0?0:PI),[0x416581,0x438278,0x213965,0xa65646,0x764855,0xcc6533][i],'reading');
   actor.seated=true;actor.face=['jay','ye','maya','ning','shen','lin'][i];actor.shadowHeight=.077;
   actor.y=height(u,v)+.059
  };
  sit(-6.38,10.759,0,-1);sit(-3.19,12.201,1,1);sit(3.19,10.759,2,-1);
  sit(6.38,12.201,3,1);sit(.27,7.211,4,1);sit(-2.92,5.769,5,-1)
 }
 return {trees,grounds,clear,auditorium,study}
})();
