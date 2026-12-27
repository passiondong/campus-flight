'use strict';
// Historic pavilion family, the carved granite monument, and their paved approaches.
const HeritageTrail=(()=>{
 const green=0x527e55,scarlet=0xaf2928,limestone=0xe6e3d8,stone=0xbdbbb2,red=0x912926;
 function onPath(p){
  if(D.k!=='ntu')return false;
  const [u,v]=Nantah.local(...p[p.length>>1]);
  return v>76&&v<213&&u>-138&&u<172&&(v>99||u<76)
 }
 function granite(){
  let c=canvas(512,1024),old=seed;seed=5412;c.scale(2,2);
  c.fillStyle='#b9ad96';c.fillRect(0,0,256,512);
  for(let i=0;i<12;i++){
   let y=512*i/12,a=i%2?[-1,65,174,257]:[-1,98,206,257];
   for(let j=0;j<3;j++){
    c.fillStyle=pick(['#666765','#535756','#666965','#666a67','#565855','#5c615e','#5b6266']);
    c.fillRect(a[j]+.761,y+.641,a[j+1]-a[j]-1.511,41.33);
    c.fillStyle='#151e252a';c.fillRect(a[j]+.762,y+.755,a[j+1]-a[j]-1.391,.731)
   }
   for(let x of [0,244]){
    c.fillStyle='#d6d3c7';c.fillRect(x,y,12,42.85);
    c.fillStyle='#8d8b87';c.fillRect(x,y,12,1.46)
   }
  }
  let pix=c.getImageData(0,0,512,1024);
  for(let j=0;j<pix.data.length;j+=4){
   let v=(rand()-.5)*53+ (rand()<.028?36:0);
   for(let i=0;i<3;i++)pix.data[i+j]+=v
  }
  seed=old;c.putImageData(pix,0,0);
  return texture(c,true)
 }
 function towerRoof(s){
  const tiles=new Batch(),b=Nantah.facade(s);
  // The two short wing eaves project well beyond the upper roof.
  for(let side of [-1,1]){
   let x=side*1.783;
   Nantah.roof(s,tiles,x,0,1.338,2.809,7.497,.412,.462,false);
   const corner=(u,v,w,h,d,c)=>b(side*u,v,0,w,h,d,c);
   corner(1.485,6.411,.475,2.347,1.946,limestone);
   corner(1.633,6.496,.281,2.009,1.673,0xeee9de);
   corner(1.684,7.137,.641,.111,2.013,0x873c25);
   corner(1.683,7.218,.804,.099,2.112,0xdddac9);
   for(let d of [-1,1]){
    b(side*1.747,7.011,d*.697,.651,.17,.143,0x863e27);
    brace(s,[side*1.728,6.746,d*.697],[side*2.029,7.168,d*.697],.082,0x643d26,4);
    b(side*1.648,6.513,d*.963,.183,1.163,.121,0xe7e5dd)
   }
  }
  // Celadon roof with external ridge cap, winged brick finials and
  // discrete green cylindrical tile ends over the white fascia.
  Nantah.roof(s,tiles,0,0,3.841,3.336,8.754,.935,.591,false);
  for(let j of [-1,1]){
   b(0,9.743,j*.229,1.783,.116,.104,0xe4ddc6);
   b(0,9.909,j*.216,1.906,.067,.061,0x8ea28b);
   const point=(u,y,z=0)=>[j*u,y,z];
   let p=point(.588,9.779);
   for(let [u,y,r] of [[.774,9.963,.134],[.928,10.036,.117],[1.039,10.167,.09],[1.036,10.304,.069],[.964,10.359,.044]]){
    const t=point(u,y);brace(s,p,t,r,0x883e29,8);p=t
   }
   brace(s,point(.888,9.834),point(.918,10.077),.112,0x944327,7);
   brace(s,point(.888,9.525),point(.888,9.829),.085,0xefe3ce,6);
   for(let i=0;i<19;i++){
    const u=(i-9)/9.5,x=u*1.92,y=8.744+.155*u**6;
    brace(s,[x,y,j*1.573],[x,y-.051,j*1.843],.069,0x528467,8);
    brace(s,[x,y-.05,j*1.842],[x,y-.053,j*1.864],.052,0x89a584,8)
   }
  }
  for(let side of [-1,1]){
   const P=(x,y,w,h,d,c,z=1.35)=>b(x,y,side*z,w,h,d,c);
   P(0,8.113,2.833,.361,.247,0xe8dcc3,1.271);
   P(0,8.149,1.964,.197,.138,0x2f6777,1.342);
   P(0,8.139,.671,.337,.081,0x356980,1.407);
   P(0,8.325,2.866,.072,.16,0x906143,1.278);
   P(0,8.383,2.944,.081,.218,0xf2eedc,1.31);
   for(let k of [-1,1]){
    const x=k*.933;
    P(k*.661,8.131,.433,.133,.192,0x705037,1.362);
    for(let j=0;j<3;j++){
     let z=1.32+j*.073;
     P(x,7.812+j*.124,.246+j*.149,.121,.207,j===1?0xdbcca8:0x804029,z);
     P(x,7.816+j*.125,.174+j*.147,.068,.017,0xf7f0d9,z+.111)
    }
    P(x,8.119,.115,.229,.242,0x88372b,1.429);
    P(x,8.209,.395,.081,.207,0x5d3926,1.506)
   }
  }
  Nantah.commit(tiles,Nantah.pantiles())
 }
 function plate(s){
  // Retain the title. The lower tablet is a bilingual history note based
  // on public accounts. It is labelled to distinguish it from a facsimile.
  const c=canvas(256,1536);
  let heading=Array.from('南洋大學建校紀念碑');
  heading.forEach((ch,j)=>{
   for(let [t,col]of [[4,'#e4dbc2'],[0,'#63543b']])StoneNames.letter(c,ch,128+t,82+j*169+t,156,136,col,col,1.1)
  });
  const sign=mesh(new T.PlaneGeometry(.427,2.169),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),false,false);
  sign.position.set(...s.v(0,6.624,1.363));sign.rotation.y=-s.angle;
  const d=canvas(704,1024);
  d.fillStyle='#d7d3c2';d.fillRect(0,0,704,1024);
  const path=(u,v,w,h,r,fill)=>{
   d.beginPath();d.roundRect(u,v,w,h,r);d.fillStyle=fill;d.fill()
  };
  path(0,0,704,1024,76,'#58574a');
  path(12,12,680,1000,65,'#a6a391');
  path(21,21,662,982,61,'#eae5d5');
  let seed=60387;
  const r=()=>(seed=seed*48271%2147483647)/2147483647;
  for(let i=0;i<24556;i++){
   d.fillStyle=i%2?'#7c705e1c':'#fffef42c';d.fillRect(r()*704,r()*1024,.51+1.58*r(),1+2*r())
  }
  d.fillStyle='#4a453c';d.textAlign='center';d.textBaseline='middle';
  d.font='600 24px "Microsoft YaHei UI",sans-serif';
  d.fillText('史  事  簡  記',352,62);
  const vertical=['一九五八年三月三十日','南洋大學舉行落成典禮','首期校舍建成','顧德爵士','陳六使先生','為建校紀念碑揭幕'];
  d.font='500 36px "Songti SC","STSong","SimSun",serif';
  vertical.forEach((col,i)=>[...col].forEach((ch,j)=>{
   d.fillText(ch,605-i*101.2,122+j*42,38)
  }));
  d.fillRect(93,554,518,2.26);
  d.font='bold 21px Georgia,serif';d.fillText('H I S T O R I C A L    N O T E',352,593);
  d.font='bold 28px Georgia,serif';
  let lines=['THE FIRST PHASE OF THE','NANYANG UNIVERSITY CAMPUS','WAS COMPLETE. AT THE OPENING','ON 30 MARCH 1958,','SIR WILLIAM GOODE AND','TAN LARK SYE UNVEILED','THIS MEMORIAL.'];
  lines.forEach((line,i)=>d.fillText(line,352,655+43.4*i,570));
  const tablet=mesh(new T.PlaneGeometry(1.411,2.072),CampusLight.panel(new T.MeshLambertMaterial({map:texture(d)})));
  tablet.position.set(...s.v(0,2.731,1.635));tablet.rotation.y=-s.angle
 }
 function monument(s){
  const rim=0xddd9cc,dark=0x777774;
  const oct=(r,angle=PI/8)=>s.ring(0,0,r,8).map(([x,z])=>[x*Math.cos(angle)-z*Math.sin(angle),x*Math.sin(angle)+z*Math.cos(angle)]);
  let b=Nantah.facade(s);
  s.mass(oct(4.46),-1.19,2.201,0,0x9f9c93,stone);
  s.mass(oct(4.52),1.001,.081,0,0xc1c1b7,0xbebbae);
  addShape(oct(4.51).map(p=>s.pt(...p)),s.base-1.19,s.base+1.082,()=>s.base+1.082);
  let ring=oct(4.31);
  for(let j=0;j<8;j++){
   for(let k=0;k<4;k++){
    let a=oct(4.47)[j],c=oct(4.47)[(j+1)%8],t=(k+.5)/4;
    let x=lerp(a[0],c[0],t),z=lerp(a[1],c[1],t);
    let ag=Math.atan2(c[1]-a[1],c[0]-a[0]);
    for(let i=0;i<2;i++)b(x,.429+i*.383,z,.846,.373,.043,i===1?0xb3b0ad:0xa8a59e,ag)
   }
   let [x,z]=ring[j],[u,v]=ring[(j+1)%8];
   if(j%2){
    let ori=(j+1)*PI/4,a=Math.sin(ori),c=Math.cos(ori);
    const rise=(1.077+s.base-height(...s.pt(c*6.13,a*6.13)))/6;
    for(let k=0;k<6;k++){
     let m=4.24+k*.319,y=1.077-k*rise;
     b(c*m,y-.77,a*m,.332,1.54,1.916,0x958f85,ori);
     b(c*m,y-.033,a*m,.347,.081,1.938,0xbbbab0,ori);
     if(!k)for(let dir of [-1,1]){
      // Whitewashed cheeks follow the stair slope continuously.
      const p=(u,w,h)=>s.v(c*u-dir*a*w,h,a*u+dir*c*w);
      for(let w of [.957,1.067])s.tops.quad(p(4.061,w,-.347),p(6.059,w,-.347),p(6.059,w,y-5*rise+.136),p(4.061,w,y+.143),0xeeeade);
      s.tops.quad(p(4.061,.957,y+.143),p(6.059,.957,y-5*rise+.136),p(6.059,1.067,y-5*rise+.136),p(4.061,1.067,y+.143),0xf6f2e9);
      b(c*6.061-dir*a*1.01,-5*rise+.952,a*6.061+dir*c*1.01,.074,.545,.128,rim,ori)
     }
     if(k<5)continue;
     const pts=[[4,-1.04],[4,1.04],[6.19,1.04],[6.19,-1.04]].map(([l,r])=>s.pt(c*l-a*r,a*l+c*r));
     const [x0,z0]=s.pt(0,0),az=s.angle+ori;
     const deck=(u,v)=>s.base+1.08-clamp(Math.floor(((u-x0)*Math.cos(az)+(v-z0)*Math.sin(az)-4.08)/.319),0,5)*rise;
     addShape(pts,s.base-.51,s.base+1.08,deck)
    }
   }
   let repeats=j%2?2:4;
   for(let k=0;k<repeats;k++){
    let t=(k+.5)/repeats,a=lerp(x,u,t),c=lerp(z,v,t);
    let turn=Math.atan2(v-z,u-x),l=Math.hypot(u-x,v-z)/repeats;
    if(j%2){a=lerp(x,u,k===0?.092:.908);c=lerp(z,v,k===0?.092:.908);l=.619}
    const nx=Math.sin(turn),nz=-Math.cos(turn);
    b(a,1.316,c,l,.482,.152,rim,turn);
    for(let r of [-1,1]){
     b(a+r*nx*.083,1.353,c+r*nz*.083,l*.781,.311,.016,0x8f8d83,turn);
     b(a+r*nx*.097,1.353,c+r*nz*.097,l*.694,.252,.018,0xb3b0a7,turn)
    }
    b(a,1.798,c,l+.011,.116,.125,rim,turn);
    for(let t of [-1,1]){
     if(t===1&&k+1<repeats&&! (j%2))continue;
     const p=a+Math.cos(turn)*t*l*.5,q=c+Math.sin(turn)*t*l*.5;
     b(p,1.508,q,.136,.922,.17,stone,turn);
     b(p,1.976,q,.142,.047,.174,dark,turn);
     b(p,2.018,q,.146,.049,.183,rim,turn)
    }
   }
  }
  for(let [y,w,h,c] of [[2.81,3.122,3.55,limestone],[4.484,3.25,.172,stone],[4.875,3.46,.462,limestone],[5.21,3.21,.361,rim],[6.676,2.67,2.944,limestone]])s.box(0,y,0,w,h,w,c);
  for(let side of [-1,1]){
   const p=(x,y,z,w,h,d,t)=>b(x,y,side*z,w,h,d,t);
   // The lower shaft is built of ashlar strips around a recessed tablet.
   for(let i=0;i<6;i++){
    let y=1.41+i*.541;
    for(let j of [-1,1]){
     p(j*1.182,y,1.569,.773,.534,.079,i%2?0xe8e5dc:0xede9de);
     b(1.571*side,y,j*.792,.06,.534,1.574,i%3?0xe6e3d9:0xdfdbcf)
    }
   }
   for(let j of [-1,1]){
    for(let k=0;k<5;k++){
     p(j*.951,5.592+k*.519,1.286,.643,.511,.173,k%2?0xe4dfd4:0xe9e5dd);
     p(j*.951,5.851+k*.519,1.36,.642,.011,.035,0x847d6e)
    }
    p(j*.626,6.67,1.338,.016,2.59,.039,0xaaa499);
    p(j*1.522,5.389,1.524,.141,.714,.163,0xe9e4db)
   }
   p(0,2.732,1.585,1.551,2.263,.071,0xccc9b7);
   if(side<0){
    p(0,2.732,1.612,1.564,2.234,.054,0x625d54);
    p(0,2.732,1.632,1.458,2.133,.068,0xe2dfd6)
   }
   for(let j=0;j<4;j++){
    let x=(j-1.5)*.788;
    p(x,5.247,1.616,.611,.188,.092,0x706e69);
    p(x,5.247,1.61,.515,.246,.079,0x77756d);
    p(x,5.253,1.632,.518,.189,.071,0x74716c);
    if(j===3)continue;
    p(x+.394,5.307,1.591,.133,.544,.187,0xe4e0d8);
    p(x+.394,5.579,1.591,.139,.035,.19,0xaaa79f);
    p(x+.394,5.607,1.591,.115,.031,.172,0xeae6db)
   }
   p(0,5.053,1.583,3.357,.112,.241,0xc5c0b4);
   p(0,5.426,1.515,3.26,.061,.297,0xebe8de);
   p(0,4.856,1.699,3.488,.058,.127,0xc3bbad);
   // Linked two-way fret rather than letter forms.
   for(let j=0;j<14;j++){
    const x=(j-6.5)*.2448,f=j%2?1:-1;
    p(x,4.712,1.734,.247,.226,.041,0x624635);
    for(let [u,v,w,h] of [[-.107,0,.022,.227],[0,.096,.218,.025],[.087,.012,.021,.156],[.011,-.057,.152,.022],[-.047,-.007,.023,.104],[-.012,.032,.083,.021]]){
     p(x+u,4.711+v*f,1.759,w,h,.021,0xefe3c9)
    }
   }
  }
  b(0,6.676,1.329,1.01,2.712,.042,limestone);
  towerRoof(s);plate(s)
 }
 function pavilion(s){
  const r=Math.sqrt(s.b.a/2.83),p=s.ring(0,0,r*.881,8),b=Nantah.facade(s),flat=.576;
  const ring=(f)=>s.ring(0,0,r*f,8);
  s.mass(ring(.938),-1.04,1.562,0,0xdfdbd2,0xc4c1b5);
  s.mass(ring(.964),.505,.071,0,0xc6c1b4,0xb0afa6);
  addShape(ring(.964).map(p=>s.pt(...p)),s.base-1.3,s.base+flat,()=>s.base+flat);
  function polygonColumn(u,v,r,bot,h,col){
   s.belt(s.ring(u,v,r,12),s.ring(u,v,r,12),bot,bot+h,col);
   s.cap(s.ring(u,v,r,12),bot+h,col)
  }
  for(let i=0;i<8;i++){
   let [x,z]=p[i],[u,v]=p[(i+1)%8],a=Math.atan2(v-z,u-x),ca=Math.cos(a),sa=Math.sin(a),w=Math.hypot(u-x,v-z);
   const cx=(x+u)/2,cz=(z+v)/2;
   brace(s,[x,.596,z],[x,3.672,z],.143,scarlet,10);
   addShape(s.ring(x,z,.212,6).map(p=>s.pt(...p)),s.base+.19,s.base+3.67);
   for(let j=0;j<3;j++)polygonColumn(x,z,.271-j*.043,.58+j*.118,.119,j===1?0x739165:green);
   for(let j=0;j<3;j++)b(x,3.397+j*.112,z,.354+j*.119,.134,.35+j*.119,limestone,a);
   b(cx,3.767,cz,w+.051,.39,.207,limestone,a);
   let v1=(t,y,o=0)=>[cx+ca*t-sa*o,y,cz+sa*t+ca*o];
   if(i%2===0){
    for(let y of [.639,1.248])b(cx,y,cz,w,.065,.113,green,a);
    for(let h of [-1,1]){
     for(let j=0;j<2;j++){
      let m=h*(j+.5)*w/4;
      for(let f of [-1,1]){
       let q=[v1(m-.223,.943),v1(m,.943+f*.229),v1(m+.223,.943)];
       for(let k=0;k<2;k++)brace(s,q[k],q[k+1],.031,red,4);
       b(...v1(m,.943+f*.271),.042,.112,.059,red,a)
      }
      b(...v1(m+w/8,.943),w/4-.426,.049,.058,red,a)
     }
     b(...v1(h*w*.441,.974),.093,.76,.101,green,a)
    }
   }else{
    let width=Math.min(1.833,w*.705);
    const end=r*.892+1.127,px=sa,pz=-ca;
    // The four access steps face along the path axes.
    const mx=px*(r*.891),mz=pz*(r*.891);
    let h=height(...s.pt(px*end,pz*end))-s.base;
    for(let k=0;k<4;k++){
     const x=mx+px*(k+.5)*.292,z=mz+pz*(k+.5)*.292,y=lerp(flat,h,k/4);
     b(x,y-.661,z,width,1.321,.299,0xa5a398,a);
     b(x,y-.029,z,width+.015,.063,.313,0xc8c4ba,a);
     for(let t of [-1,1])b(x+ca*width*.512*t,y-.395,z+sa*width*.512*t,.145,1.057,.319,limestone,a)
    }
    let [X,Z]=s.pt(mx,mz),az=a+s.angle;
    let steps=[[0,-1],[0,1],[1.174,1],[1.174,-1]].map(([k,t])=>s.pt(mx+px*k+ca*width*.53*t,mz+pz*k+sa*width*.53*t));
    const deck=(x,z)=>s.base+lerp(flat,h,clamp(Math.floor(((x-X)*Math.sin(az)-(z-Z)*Math.cos(az))/.292),0,4)/4);
    addShape(steps,s.base-1.04,s.base+flat,deck)
   }
   // Fan rafters, ridge ribs and the rounded ends of individual green barrel tiles.
   brace(s,[0,4.011,0],[x,3.877,z],.079,0xeceadf,5);
   let pos=(j,t)=>{
    let f=1.245-t*1.184,e=Math.pow(Math.abs(j*2-1),4);
    return [lerp(x,u,j)*f,3.998+t*.252+1.757*t*t+.268*e*(1-t),lerp(z,v,j)*f]
   };
   for(let k=0;k<13;k++){
    for(let n=0;n<4;n++){
     let j=k/13,l=(k+1)/13,t=n/4,r=t+.25;
     s.tops.quad(s.v(...pos(j,t)),s.v(...pos(l,t)),s.v(...pos(l,r)),s.v(...pos(j,r)),k%2?0x336857:0x548468,1,1,s.i);
     if(k===0)brace(s,pos(j,t),pos(j,r),.076,0x457a62,6)
    }
    let q=pos((k+.5)/13,0),tip=pos((k+.5)/13,.089);
    brace(s,q,tip,.069,0x457b63,6);
    q[1]-=.126;tip[1]-=.121;
    brace(s,q,tip,.062,limestone,5)
   }
  }
  s.cap(ring(1.012),3.889,0xf0ede3);
  for(let [y,r,h,c]of [[6.012,.262,.212,jade],[6.186,.19,.169,green],[6.347,.083,.214,0xc8a95f]])polygonColumn(0,0,r,y-.11,h,c);
  polygonColumn(0,0,.221,flat,.667,0xc9c6b9);polygonColumn(0,0,.747,flat+.651,.109,0xe5e2d7);
  addShape(s.ring(0,0,.737,10).map(q=>s.pt(...q)),s.base+.43,s.base+1.353);
  for(let k=0;k<4;k++){
   let a=PI*.25+PI*k/2,x=Math.cos(a)*1.114,z=Math.sin(a)*1.114;
   polygonColumn(x,z,.214,flat,.41,0xe2dfd5);polygonColumn(x,z,.178,flat+.4,.073,0xe8e7e3);
   brace(s,[x,flat+.213,z],[x*1.211,flat+.213,z*1.211],.057,0x665e54,8)
  }
  s.b.k='cover';s.b.h=6.57;s.b.y=s.base+s.b.h
 }
 return {pavilion,monument,onPath,granite}
})();

// Paths cross the conservation garden's narrow water channels on low granite bridges.
// Use the survey polylines for both curbs and planting. The moon gate is aligned
// by sight to the central pavilion. Its precise station is not a measured position.
const WetlandPaths=(()=>{
 function build(forms){
  const tops=new Batch(),s=new Site({x:111.68,z:519.26,y:0,h:0},-1,null,tops,forms,-.683);
  const f=Nantah.facade(s),beds=[],trees={},gray=0xc4c4bc;
  const old=seed;seed=94501;
  const ground=(x,z)=>height(...s.pt(x,z));
  function bush(x,z,w=.77,h=.526,r=w,c=0,y=ground(x,z)+.26){
   let [u,v]=s.pt(x,z);
   beds.push([u,y,v,w,h,r,c||pick([0x558325,0x779827,0x558534,0x6d9845,0x618933]),tau*rand()])
  }
  function tree(x,z,h,r){
   let [u,v]=s.pt(x,z);
   Planting.add(trees,u,height(u,v),v,null,1,h*8.9,h,r,rand()*tau)
  }
  function curb(id,start=0,end=0,plants=true){
   let data=D.roads[id];if(!data||data[0]!=='walk'||!HeritageTrail.onPath(data[2]))return;
   let path=segments(data[2]),side=data[1]/2-.08,n=Math.ceil((path.length-start-end)/1.41);
   if(n<1)return;
   let step=(path.length-start-end)/n;
   function pt(k,t,h){
    let [x,z]=path.at(start+step*k,t);
    return [...Nantah.local(x,z),height(x,z)+.162+h]
   }
   for(let t of [-1,1]){
    let [u,v,y]=pt(0,t*side,.147);
    for(let i=1;i<=n;i++){
     let [a,b,h]=pt(i,t*side,.147),l=Math.hypot(a-u,b-v),ang=Math.atan2(b-v,a-u);
     if(l>.04){
      f((u+a)/2,(y+h)/2,(v+b)/2,l+.033,.139,.169,i%4?0xd7d4c7:0xe7e4d8,ang);
      f(u,y-.146,v,.174,.213,.163,gray,ang);
      if(plants&&l>.67){
       let [x,z]=pt(i-.51,t*(side+.88+rand()*.419),0);
       let r=.68+rand()*.527;
       const short=(id===2719||id===2721)&&Math.abs(x)<19.217?.39:1;
       bush(x,z,r*short,(.34+rand()*.42)*short,r*.834*short);
       if(i%2===1)bush(x-1.074*t*Math.sin(ang),z+1.074*t*Math.cos(ang),r*short,(.31+rand()*.57)*short,r*.696*short)
      }
     }
     u=a;v=b;y=h
    }
   }
  }
  for(let i of [2719,2721,2848,2849,2701,2699,2839,2847,2850,2838,409,2837,2836,420,2703])curb(i,1.49,1.49,i!==2849&&i!==2848);
  for(let j of [2834,2833,413])curb(j,0,0,false);
  curb(2832,0,9.711,false);
  // Two green verges in front of the plinths and the wetland approaching it.
  for(let side of [-1,1]){
   for(let [x,v,h,w]of [[15.66,174.32,11.13,4.311],[12.91,191.45,12.3,4.901],[9.714,198.482,11.57,4.612],[19.619,182.719,14.721,5.118],[23.73,168.15,10.337,4.705],[9.324,125.313,13.47,5.45],[19.77,129.47,11.49,6.245]]){
    tree(.891+x*side,v+side*.424,h,w)
   }
   // The annual flower display follows the arcs on either side of the red pavilion.
   for(let i=0;i<32;i++){
    let a=.145+2.85*i/31;
    for(let j=0;j<3;j++){
     let r=11.361+.742*j+(j===1?.36*Math.sin(a*5):0);
     let x=.819+Math.cos(a)*r,z=(side>0?162.455:135.364)+side*Math.sin(a)*r;
     if(side>0&&Math.abs(x-.861)<2.07)continue;
     bush(x,z,.851,.291+rand()*.106,.615,[0x70972d,0xac343f,0xd1982c][j]);
     if(j===1)bush(x,z,.482,.183,.361,i%6<4?0xee8b73:0xffc958,ground(x,z)+.563)
    }
   }
  }
  moon(s,bush);
  tops.build(roofMat,false,true);Understory.row(beds,{span:111,max:353,cast:true});Planting.bind(trees);
  seed=old
 }
 function moon(s,bush){
  const route=segments(D.roads[2836][2]),mid=route.length*.452;
  const [mx,mz]=route.at(mid),base=height(mx,mz)+.162;
  function pt(u,y,v){
   const [x,z]=route.at(mid+v,u);return [x,base+y,z]
  }
  const n=74;
  for(let j=0;j<n;j++){
   let p=(r,i,v)=>{let a=-.67+(PI+1.34)*i/n;return pt(Math.cos(a)*r,1.188+Math.sin(a)*r,v)};
   for(let k of [-1,1]){
    s.tops.quad(p(2.334,j,k*.176),p(2.607,j,k*.176),p(2.607,j+1,k*.176),p(2.334,j+1,k*.176),0xf0ebe4);
    let r=k>0?2.607:2.334;
    s.tops.quad(p(r,j,.176),p(r,j+1,.176),p(r,j+1,-.176),p(r,j,-.176),k>0?0xf4f2e6:0xc1bcae)
   }
  }
  for(let d of [-1,1]){
   const [x,z]=route.at(mid,2.24*d);
   s.f.post(x,base+.035,z,.478,.349,0xaeada0);
   for(let j=-3;j<=3;j++){
    let b=2.882+.568*rand(),u=d*(2.697+rand()*.616);
    let pos=pt(u,0,j*.933),top=pt(u+d*rand()*.67,b,j*.932-.331);
    let [a,c]=Nantah.local(pos[0],pos[2]),[e,g]=Nantah.local(top[0],top[2]);
    brace(s,[a,base-.21,c],[e,base+b,g],.029,0x858142,5);
    for(let k=0;k<4;k++){
     bush(lerp(a,e,.56+k*.162),lerp(c,g,.56+k*.162),.695,.493,.699,k%3?0x56802c:0x798c35,base+b*(.615+k*.157))
    }
   }
  }
 }
 return {build}
})();
