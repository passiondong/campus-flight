'use strict';
// Portal, He Zun Plaza, Qizhen embankments and the campus axis.
// All pieces and textures are built in-engine. No photographs are embedded.
Object.assign(NWPU,{
 paint(c){
  c.save();c.translate(73.2,-251.1);c.rotate(this.angle);
  const rect=(x,z,w,d,fill)=>{c.fillStyle=fill;c.fillRect(x-w*.5,z-d*.5,w,d)};
  const disc=(x,z,r,col)=>{c.beginPath();c.arc(x,z,r,0,tau);c.fillStyle=col;c.fill()};
  const stone='#b7b7ad',lime='#91ad6c';
  rect(267,-14,166,59,stone);
  rect(279,-14,62,55,'#979b98');
  rect(286,-14,48,48,'#416f70');
  rect(384,-14,72,76,stone);
  rect(448,-14,74,34,'#74964b');
  rect(357,-14,13,81,'#608245');
  rect(220,-14,47,42,'#7f9f56');
  rect(185,-14,17,38,'#9cae6f');
  rect(-135,-39,67,80,'#ced0c9');
  for(let j=0;j<6;j++)rect(-142,-76+13*j,63,1.7,'#a2a4a0');
  rect(-147,-116,1.5,34,'#acc46f');
  rect(43,-14,185,21,'#cbc9bd');
  rect(113,-14,62,22,'#dfd9c9');
  for(let x=92;x<145;x+=4)rect(x,-14,.31,21.8,'#8f9584');
  disc(34.1,6,14.42,'#d6d4cc');
  disc(34.1,6,12.71,'#8c9698');
  for(let j=0;j<4;j++)rect(-193+j*2.2,-544,.31,68,'#bac0a9');
  for(let j=0;j<5;j++)rect(-169+j*6,-721,3.1,7.3,j%2?lime:stone);
  rect(-112,-780,64,21,'#c6b4a1');
  rect(77,973,88,125,'#7a9e52');
  rect(-106,982,86,95,stone);
  rect(-197,744,67,5.6,'#c2b6a1');
  rect(-209,592,6,50,'#c3b7a6');
  rect(-16,657,11.4,37.8,'#aca598');
  rect(62,724,34,24.1,stone);
  rect(4,723,51,5.2,'#cec6b7');
  rect(14,723,4.2,49,'#d5d1c4');
  rect(-29,722,6.2,56,'#d5d1c4');
  disc(14,723,9.44,stone);
  disc(14,723,5.91,lime);
  c.restore()
 },
 monument(site){
  const s=this.at(site,0,0,-PI/2);
  const tp=(x,y,z,w,h,d,c,a=0)=>this.trim(s,x,y,z,w,h,d,c,a);
  const chalk=0xeeeadd,white=0xf5f4ec,base=0xa6a69f,metal=0x768187;
  if(s.b.npu==='east'){
   this.gateLight(s);
   // Six three-shaft piers. The two lintels stop at the inner pair,
   // leaving the opening on the sightline to the bronze and sail.
   for(const sign of [-1,1]){
    for(const [i,centre]of [8.63,19.96,31.29].entries()){
     const x=sign*centre,lift=i*.12;
     s.box(x,.63,0,4.92,2.24,4.9,0xdad8ce);
     tp(x,1.77,0,5.14,.29,5.13,white);
     tp(x,1.98,0,4.68,.17,4.74,base);
     for(let j=-1;j<=1;j++){
      const u=x+j*1.28;
      for(let a of [-1,1]){
       const t=this.at(s,u,1.02*a);
       t.band(0,0,.611,.591,2,9.07+lift,chalk,16);
       for(let k=0;k<5;k++)t.band(0,0,.62,.615,2.2+k*1.43,2.23+k*1.43,0xc1bfb6,16)
      }
     }
     s.box(x,5.5,0,3.4,7.22,2.05,0xd1d1cb);
     for(const [w,h,y,col]of [[4.25,.37,9,base],[4.68,.3,9.26,white],[4.52,1.25,10.03,chalk],
      [4.75,.21,10.77,base],[4.84,.27,11,white],[3.75,.16,11.23,base]]){
      tp(x,y+lift,0,w,h,w,col)
     }
     for(let j=-2;j<=2;j++)tp(x+j*.81,10.05+lift,2.269,.023,1.19,.024,0xc5c5bf);
     const t=this.at(s,x,0);
     t.band(0,0,1.02,1.18,11.14+lift,11.67+lift,0xbebdad,24);
     t.band(0,0,1.48,2.61,11.66+lift,12.23+lift,0xc8c7bc,32);
     t.band(0,0,2.63,2.61,12.17+lift,12.35+lift,white,32);
     t.cap(t.ring(0,0,2.61),12.35+lift,0xebeadc);
     if(i<2){
      const u=x+sign*5.665;
      s.box(u,9.98+lift,0,7.17,1.12,1.87,0xe2e2da);
      tp(u,10.61+lift,0,7.23,.18,2.21,white);
      tp(u,9.38+lift,0,7.18,.19,1.96,base);
      for(let j=-3;j<=3;j++)tp(u+j*1.024,9.99+lift,.943,.041,1.09,.025,0xbdbdb6)
     }
    }
   }

   s.box(0,.94,3.11,20.31,2.42,1.08,white);
   tp(0,2.17,3.1,20.45,.13,1.21,chalk);
   tp(0,.2,3.17,20.76,.39,1.32,0x818788);
   for(let j=-3;j<=3;j++)tp(j*2.96,1.27,3.658,.021,1.72,.024,0xd2cfc4);
   const ctx=canvas(2048,191);
   // The same licensed brush outlines are available on phones and on
   // desktops without a Chinese calligraphy font. The lettering is a
   // typographic approximation, independent of the photographed inscription.
   [...'西北工业大学'].forEach((ch,j)=>{
    const x=158+j*346,y=97+Math.cos(j*2.1)*4,h=[140,157,133,148,156,163][j],a=[-.073,.018,-.101,.029,-.028,-.014][j];
    StoneNames.letter(ctx,ch,x+2,y+4,166,h,'#95452c','#58221087',4,a);
    StoneNames.letter(ctx,ch,x,y,166,h,'#c53521','#9b2319',1.7,a)
   });
   const title=mesh(new T.PlaneGeometry(17.61,1.74),new T.MeshBasicMaterial({map:texture(ctx),transparent:true,depthWrite:false}),false,false);
   title.position.set(...s.v(0,1.273,3.704));title.rotation.y=-s.angle;
   for(const side of [-1,1]){
    tp(side*21.45,.33,4.48,24.23,.72,1.97,0x517041);
    tp(side*16.98,.129,5.47,33.88,.24,.25,0x8b908a);
    for(let j=0;j<15;j++){
     const x=side*(1.23+2.22*j),h=j<4?.29:.77;
     tp(x,h*.63,4.69,2.23,h,.92,j%3?0x739641:0x80a84b);
     if(j<4)tp(x,h+.056,4.69,2.12,.11,.75,j%2?0xc64928:0xd88c2c)
    }
    tp(side*20.9,.55,-1.9,24.9,.9,3,0x59773b);
    for(let j=0;j<9;j++)tp(side*(15+j*2.1),1.18,-2.34,2.5,.74,1.98,j%2?0x446e38:0x6e8841);
    // Each checkpoint sits outside the vehicle opening. The crown of
    // the guard room has a dark fanlight in a white limestone frame.
    const booth=this.at(s,49.2*side,3.57);
    booth.box(0,1.95,0,10.7,4.84,4.5,white);
    this.pane(booth,0,2.267,5.8,.32,2.6,0xb8c9cd,4,1);
    for(let i=-3;i<=3;i++)this.trim(booth,i,1.48,2.33,.182,2.35,.19,metal);
    for(let i=-7;i<7;i++){
     const h=x=>3+1.02*(1-(x/7)**2),v=(x,y)=>booth.v(x*.54,y,2.321);
     s.tops.quad(v(i,3),v(i+1,3),v(i+1,h(i+1)),v(i,h(i)),0x485967,1,1,s.i)
    }
    this.trim(booth,0,4.46,0,11.1,.22,4.92,white);
    for(let j=0;j<4;j++){
     const x=side*(57.74+j*6.61),d=3.65-j*.45;
     s.box(x,d*.44,3.57,6.66,d*1.14,.71,0xeee8db);
     tp(x,d-.02,3.57,6.78,.21,.98,0xd1cfc6);
     tp(x+side*2.99,d*.5,3.57,.59,d+.29,1.13,white)
    }
    // Short pedestrian awnings on the guard-room flanks. The railings
    // stay behind the existing road shoulders, leaving both lanes clear.
    const kiosk=43.53*side;
    for(const z of [2.04,5.34]){
     tp(kiosk,1.79,z,.115,3.51,.135,0x979998);
     for(const dir of [-1,1])brace(s,[kiosk,2.54,z],[kiosk+dir*1.39,3.39,z],.058,white,6)
    }
    for(let i=0;i<6;i++){
     const t=(i+.5)/6-.5,y=3.64-t*t*1.31;
     tp(kiosk+t*4.14,y,3.69,.72,.104,4.12,0xdce0d8);
     tp(kiosk+t*4.14,y-.064,5.739,.72,.083,.081,0x7f8b8d)
    }
    tp(kiosk,2.915,5.535,1.13,.321,.053,0x395f80);
    for(const z of [2.06,3.72,5.39,7.05])tp(kiosk,.546,z,.079,1.091,.079,0xcacdc8);
    for(const y of [.36,.96])tp(kiosk,y,4.56,.064,.056,5.07,0xe4e3d8);
    tp(kiosk,1.041,7.069,.62,1.63,.376,0x256497);
    tp(kiosk,1.315,7.26,.44,.318,.033,0xdcdfd3);
    // Three-branch luminaires between the shafts.
    for(const x of [14.1,25.6]){
     s.post(x*side,2.66,2.94,.092,5.61,0xbca46b);
     for(let j=-1;j<=1;j++){
      const t=this.at(s,x*side+j*.55,2.94),h=j===0?5.94:5.47;
      brace(s,[x*side,4.73,2.94],[x*side+j*.55,h,2.94],.071,0xb29a68,6);
      t.band(0,0,.083,.218,h-.22,h,0x977d4b,8);
      t.band(0,0,.224,.176,h,h+.29,0xfff5ce,8);
      t.band(0,0,.19,.01,h+.29,h+.39,0x998155,8)
     }
    }
   }
   return
  }
  if(s.b.npu==='he'){
   const bronze=0x49483d,patina=0x627060,highlight=0x958975;
   const pedestal=(w,y,h,c)=>s.box(0,y,0,w,h,w,c);
   pedestal(18,.14,.7,0x7c7d78);pedestal(17.4,.51,.14,0xb0aca2);
   pedestal(10.3,.83,.5,0x9a968e);pedestal(8.93,1.29,.47,0x81847e);
   pedestal(8.36,1.68,.32,0xc5c0b7);pedestal(7.29,2.12,.65,0x3b413d);
   const rings=[[2.36,3.18],[2.84,3.13],[3.22,2.69],[3.66,2.72],[4.41,2.31],[5.05,2.77],[5.4,2.87],[7.12,2.83],[7.56,2.37],[8.61,2.41],[9.68,2.58],[10.44,3.04],[11.44,3.99],[11.65,4.23],[11.82,4.16]];
   for(let i=1;i<rings.length;i++){
    const [y,r]=rings[i-1],[h,q]=rings[i];
    s.band(0,0,r,q,y,h,i===rings.length-1?highlight:i%3?bronze:patina,24)
   }
   s.band(0,0,4.16,3.02,11.82,11.43,0xc4bfae,24);
   s.cap(s.ring(0,0,3.02,24),11.43,0xbab9a7);
   recordPrism(s,s.ring(0,0,3.22,20),1.2,11.83);
   for(let k=0;k<8;k++){
    const u=this.at(s,0,0,k*PI/4);
    for(const side of [-1,1]){
     const a=side*.52;
     u.band(a,2.77,.29,.28,5.99,6.39,0x89826a,10);
     for(const z of [2.44,2.59])this.trim(u,a,8.69,z,.49,1.42,.18,patina,side*.13);
     brace(u,[0,6.9,3.19],[side*.75,6.46,2.93],.17,highlight,5);
     brace(u,[side*.64,5.54,2.94],[side*.28,5.03,2.78],.12,0x9d8e72,5)
    }
    for(const [h,r]of rings.slice(1,-1))this.trim(u,0,h,r,.37,.26,.47,patina);
    for(const [y,h,r]of [[3.1,1.01,2.83],[6.11,2.06,2.95],[8.55,1.72,2.54],[10.29,1.44,3.14]])this.trim(u,0,y,r,.25,h,.59,patina);
    if(k%2===0){
     brace(u,[0,10.58,3],[0,11.41,4.16],.31,bronze,6);
     brace(u,[0,11.41,4.16],[0,11.17,4.78],.29,patina,6)
    }
   }
   return
  }

  if(s.b.npu==='sword'){
   // Carved white stone is modelled as a handful of faceted ellipsoids.
   const rock=(x,y,z,w,h,d,col=0xdddcd2)=>{
    const ring=t=>s.ring(x,z,w*Math.cos(t),14,d/w);
    for(let j=0;j<8;j++){
     const a=PI*(j/8-.5),b=a+PI/8;
     s.belt(ring(a),ring(b),y+h*Math.sin(a),y+h*Math.sin(b),col)
    }
   };
   rock(0,.48,-2,5.63,3.8,2.3,0xd8d7ce);
   rock(0,2.74,-.67,2.11,2.48,2.08);
   rock(0,3.17,1.01,1.42,1.7,1.17,0xe0ded2);
   rock(0,2.97,2.15,.49,.83,.41,0xd1cfbd);
   for(const side of [-1,1]){
    rock(side*3.1,1.03,-1.15,2.67,2.31,2.49);
    rock(side*4.91,.34,2.42,1.03,1.96,1.16,chalk);
    rock(side*4.93,1.71,3.21,1.2,.72,1.02,0xd8d5c7);
    for(let j=0;j<4;j++){
     const x=side*(4.28+.44*j);
     const y=side>0?2.52:2.23;
     rock(x,y,3.88,.27,side>0?1.17-.12*j:.61,.35,0xe2e1d4)
    }
    rock(side*4.2,1.96,4.09,.59,.42,.51);
    recordPrism(s,s.ring(side*4.9,3,1.13,10),-.2,3.2)
   }
   recordPrism(s,s.ring(0,-1,5.6,16,.57),-.33,4.91);
   const blade=[[-6.1,3.23],[8.35,3.23],[10.8,3.67],[8.35,4.1],[-6.1,4.1]];
   s.mass(blade,2.15,.36,0,0xe4e4da,white);
   tp(-6.76,2.32,3.66,5.47,.61,.56,0xe2dfd0);
   tp(-3.78,2.33,3.66,.42,1.36,1.81,0xece9e0);
   tp(-9.5,2.33,3.66,.63,.9,1.22,0xeeeadd);
   return
  }
  const north=s.b.npu==='north',t=north?this.at(site,0,0,PI-.055):this.at(site,0,0,-PI/2+.5);
  for(const sign of [-1,1]){
   for(const x of (north?[10,21,32]:[8.4,15.21])){
    t.box(x*sign,3.25,0,1.94,7.6,2.4,chalk);
    for(let y of [.59,6.52,7.22])this.trim(t,x*sign,y,0,2.43,.45,2.95,base)
   }
   t.box(sign*(north?21:11.9),6.44,0,north?23:7,1,2.3,0xd6d8d2)
  }
  t.box(-13.4,1.3,1.56,8.7,2.99,2.77,metal);
  this.pane(t,-13.4,3.03,8.67,.54,2.5,0xedeeee,4,1);
  t.sign(north?'北门':'南门',-13.4,3.43,1.31,3,.88,'#f5f3ea')
 },
 details(f){
  this.fringe(f);
  const angle=this.angle,kit=this;
  function paving(x,z,w,d,y,depth,col,a=0){
   const [u,v]=kit.world(x,z);
   f.box(u,height(u,v)+y,v,w,depth,d,col,-angle-a)
  }
  function rail(u,v,x,z){
   const n=Math.max(1,Math.ceil(Math.hypot(x-u,z-v)/3.8));
   for(let j=0;j<=n;j++){
    const a=lerp(u,x,j/n),b=lerp(v,z,j/n);
    paving(a,b,.19,.19,.63,1.29,0xd1d1ca);
    if(!j)continue;
    const p=lerp(u,x,(j-1)/n),q=lerp(v,z,(j-1)/n),length=Math.hypot(a-p,b-q);
    for(let y of [.48,.81,1.22])paving((p+a)/2,(q+b)/2,length+.09,.082,y,.095,0x8e9a9e,Math.atan2(b-q,a-p))
   }
  }
  function arcRail(a,b,r,n=12){
   const p=v=>[Math.cos(v*rad)*r,Math.sin(v*rad)*r-14];
   for(let j=0;j<n;j++)rail(...p(lerp(a,b,j/n)),...p(lerp(a,b,(j+1)/n)))
  }
  const slab=0xadb1ad,border=0xd8d7d0;
  // Library forecourt. The paired tree pits continue the paved causeway
  // but leave a sightline between the east bridge and the main door.
  for(const side of [-1,1]){
   const v=-14+side*10.9;
   rail(87.5,v,121.6,v);
   for(let i=0;i<8;i++){
    const x=-1+i*10.18,z=-14+side*7.12;
    if(x>20&&x<46&&side===1)continue;
    paving(x,z,3,2.56,.14,.21,0x909892);
    paving(x,z,2.67,2.31,.25,.15,0x687d4b);
    const p=this.world(x,z);
    planted.push([...p,40+(i*5)%13,1]);
    f.post(p[0],height(...p)+1.18,p[1],.091,2.43,0x78614b)
   }
   for(let j=0;j<=26;j++)paving(86.5+j*1.74,v-side*.57,1.65,.97,.14,.16,j%2?slab:0xa5a9a8);
   for(let x of [85,102,122]){
    paving(x,v,.33,.34,1.51,3.12,0x747f82);
    paving(x,v,.49,.47,3.15,.35,0xeee9db)
   }
   for(let u=260;u<=309;u+=6.1){
    const z=-14+side*24.62;
    paving(u,z,5.97,1.19,.16,.18,0xc7c6c2);
    if(u>263&&u<308){
     const v=z+side*3.56;
     paving(u,v,2.22,2.12,.52,.76,0x50713d);
     paving(u,v,1.86,1.71,1.01,.42,0x799146)
    }
   }
   for(let x of [184,193,202,211,220,229,238,247,256,265,274,283,292,301,310,319,328,337]){
    const z=-14+side*30.46;
    planted.push([...this.world(x,z),78+(x%9),1]);
    paving(x,z,2.59,2.4,.14,.12,0x788b63)
   }
   paving(218,-14+side*22.2,49,1.28,.47,.87,0x567544);
   for(let v of [222,244,280,324,362]){
    const z=-14+side*26;
    paving(v,z,.16,.16,2.06,4.41,0x8e9796);
    paving(v,z,.46,.46,4.34,.37,0xedeadd)
   }
  }
  // White stone edging follows the circular lake bank. The west ring has
  // a clipped hedge and two close rows of small deciduous trees.
  for(let i=0;i<51;i++){
   const a=(7+i*1.51)*rad;
   paving(88.12*Math.cos(a),-14+88.12*Math.sin(a),2.49,1.23,.06,.37,0xdddcd1,a+PI/2)
  }
  for(let i=0;i<35;i++){
   const a=(100+i*2.25)*rad,c=Math.cos(a),s=Math.sin(a);
   paving(96.83*c,-14+96.83*s,4.11,2.44,.51,1.14,i%3?0x5c8038:0x739147,a+PI/2);
   if(i%2===0){
    planted.push([...this.world(94.1*c,-14+94.1*s),57+i%11,1]);
    if(i>2&&i<24)planted.push([...this.world(119*c,-14+119*s),76+i%19,1])
   }
  }
  arcRail(7,13,88.19,3);arcRail(77,85,88.18,4);
  for(let x of [85,89,137,141])paving(x,-14,1.72,21.8,.134,.14,0xbfc2be);
  for(let j=0;j<25;j++){
   const x=89+j*2.28;
   paving(x,-14,.061,21.62,.104,.076,0x92948d);
   if(j%5===0)paving(x,-14,.48,21.62,.077,.086,0x9a9f98)
  }
  for(let v of [-22.22,-18,-10,-5.78])paving(114,-14+(v+14),54,.115,.073,.09,0xa8a8a1);
  for(const x of [252,259,312,318,345,365]){
   paving(x,-14,1.05,49.5,.114,.13,0x939895)
  }
  for(let j=0;j<36;j++){
   const z=-37.7+j*1.36;
   paving(332,z,15.6,.065,.115,.096,0x818b88)
  }

  for(let j=0;j<15;j++){
   const u=426+j*2.61;
   paving(u,-14,.71,28,.119,.123,0xd0d0ca)
  }
  Qixiang.build(f);
  for(let x of [-518,-461,-367,-285,-195,-122,-76,3,75,193,214,296,340]){
   const p=this.world(x,-400);
   if(!D.b.some(b=>inside(...p,b.p)))planted.push([...p,56,1])
  }
  // White tubular goals and striped nets on both 400 m athletics grounds.
  for(const [u,v]of [[291,-691],[-406,-176]]){
   for(const side of [-1,1]){
    const z=v+side*51.3;
    for(let i of [-1,1]){
     paving(u+i*3.66,z,.13,.13,1.22,2.49,0xf5f4e8);
     paving(u+i*3.66,z+side*1.12,.11,2.21,.075,.1,0xe1dfd4);
     paving(u+i*3.66,z+side*2.14,.09,.09,1.09,2.12,0xf6f5e9)
    }
    paving(u,z,7.43,.14,2.46,.14,0xf5f4ec);
    for(let i=0;i<=11;i++)paving(u-3.66+i*.665,z+side*2.13,.037,.03,1.08,2.13,0xb9c0bf);
    for(let i=1;i<=5;i++)paving(u,z+side*2.14,7.41,.05,.43*i,.052,0xe7e7d8)
   }
  }
  for(const [u,v]of [[-449,-338],[-449,-305],[-490,772],[-490,807]]){
   for(let j=0;j<(v<0?7:8);j++)for(const side of [-1,1]){
    const x=u+j*19,z=v+side*13.47;
    paving(x,z,.19,.21,1.69,3.48,0x28636b);
    paving(x,z-side*.61,.14,1.24,3.21,.16,0x2e6973);
    paving(x,z-side*1.19,1.84,.13,3.46,1.09,0xdde7e3);
    paving(x,z-side*1.55,.51,.43,3.09,.095,0xa6482d)
   }
  }
 }
});
