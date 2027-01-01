'use strict';
// The former single "科研中心" outline covers several distinct buildings.
// YHIA / 匡合国际, Nanjing Dongda Intelligent Equipment Centre: the ground
// plan, upper floors and elevations, checked against the university park's
// own photographs. Units are metres in the existing Jiulonghu frame.
const SEUSouth=(()=>{
 const id=1301015351,ready=new WeakSet();
 const R=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
 const front=x=>787.83-(x+231.8)*.1418;
 const west=z=>-231.8+(z-787.83)*.142;
 const sw=z=>-227.18+(z-841.1)*.144;
 const northLot=[[-231.8,787.83],[-111.13,front(-111.13)],[-105.84,778.41],[-105.84,829.91],[west(829.91),829.91]];
 const westCourt=[[-211.09,801.72],[-174.128,796.66],[-174.128,814.3],[-209.12,814.3]];
 const eastCourt=[[-146.056,793.79],[-123.53,790.55],[-123.53,814.3],[-146.056,814.3]];
 const swLot=[[sw(841.1),841.1],[-158.86,841.1],[-158.86,894.41],[sw(894.41),894.41]];
 const innovation=R(-127.55,841.04,-48.9,894.7);
 const atrium=R(-34.51,841.07,-2.365,877.15);
 const forecourt=[[-63.715,771.56],[-39.72,771.56],[-39.72,757.54],[-12.8,757.54],[-12.8,771.56],[34.59,771.56],
  [34.59,754.69],[60.696,754.69],[60.696,781.73],[46.8,791.481],[34.59,791.481],[34.59,788.08],[23.19,788.08],
  [23.19,799.326],[-6.1,799.326],[-6.1,796.83],[-63.715,796.83]];
 const plans=[northLot,westCourt,eastCourt,swLot,R(-202.32,858.9,-174.61,877.26),
   innovation,R(-101.04,858.86,-70.117,875.41),atrium,R(-48.9,879.36,22.39,894.7),R(-48.9,849.28,-34.51,857.56),R(-29.05,877.15,-8.29,879.36)];
 function prepare(d,info,junctions){
  if(d.k!=='seu'||ready.has(d))return;
  const b=d.b.find(v=>v.id===id);
  if(!b||b.n!=='科研中心')return;
  ready.add(d);
  roadPlan(d,info,junctions);
  b.p=plans;b.alias='东南大学国家大学科技园 江宁园区 东大科技园 智能装备创新中心 科研中心';
  b.sourceLabel='东南大学国家大学科技园 · 江宁园区';b.sourceUrl='https://sp.seu.edu.cn/4788/list.htm';
  b.planNote='Three wings, glazed atrium and courts. Envelope based on published floor plans and aerials. Interior spaces and the off-site service roads are not surveyed.';
  b.h=22.8;
  d.b.push({id:'seu-kindergarten',p:[forecourt,R(38.799,742.784,55.637,754.295)],n:'东南大学附属幼儿园',zh:'',x:-6.71,z:780.3,h:13.71,l:3,k:'edu',a:3116,i:0,s:1,roof:'',
   sourceLabel:'九龙湖园舍 · 东南大学总务处',sourceUrl:'https://zwc.seu.edu.cn/2014/0509/c4308a39821/page.htm',planNote:'Exterior massing and coloured sunshades estimated from the opening photographs.'});
  d.trees=d.trees.filter(([x,z])=>!(x>-248&&x<65&&z>746-.137*(x+96)&&z<914)&&!SEUSouthRoad.clear(x,z));
  SEUSouthRoad.prepare(d);
 }
 // Put site paving and turf back between the separate wings. These
 // surfaces do not replace the main road or modify the driving network.
 function paint(c){
  if(!ready.has(D))return;
  c.save();
  SEUSouthRoad.paint(c);
  const patch=(ps,shade)=>poly(c,[ps],shade);
  const path=(ps,w=4.02,color='#bcbab3')=>road(c,ps,w,color);
  const lawn='#879e54',stone='#c8c6bc',drive='#717473';
  patch([[-254,768],[-71,743],[21,734],[31,904.6],[-237.71,904.6]],'#859653');
  patch([[-247,776],[-72,748],[-69,834],[-238,834]],stone);
  patch(northLot,'#909a60');
  patch(eastCourt,'#7e8c48');patch(westCourt,'#c5bead');
  patch([[-233,836],[-20,836],[29,892],[29,902],[-222,902]],stone);
  patch([[-68,755],[64,739],[64,789],[-7,827],[-66,827]],'#8da862');
  patch([[-64,792],[10,788],[-27,822],[-64,824]],'#87a55c');
  path([[-238.34,835.63],[-208,835.63],[-70.781,835.63]],6.127,drive);
  path([[-249.26,762.5],[-229.448,894.7],[-226.756,898.8],[-222,899.07],[23.82,899.07]],6.74,drive);
  path([[-143.54,834.73],[-143.54,921.71]],6.93,drive);
  path([[-53.37,896.69],[-53.37,922.44]],8.16,drive);
  path([[-85.92,742.93],[-83.84,827.61]],6.72);
  path([[-97.27,750.6],[-93.3,779.45],[-80.4,795.45],[-81.29,823.5]],3.1,'#a58b77');
  patch(R(-99.581,799.273,-76.654,819.662),'#bec1b3');
  patch([[-101.1,759.57],[-77.84,756.32],[-76.02,781.97],[-98.11,784.28]],lawn);
  path([[-105.55,750.37],[-100.67,783.5],[-73.53,785.31]],2.31);
  path([[-99.11,760.58],[-85.91,773.75],[-78.18,779.193]],2.24,'#cccbc3');
  patch([[-151.7,842.6],[-148.97,842.6],[-148.61,890.4],[-153.22,890.4]],lawn);
  patch(R(-101,859,-70.11,875.1),lawn);
  patch(R(-202.24,859.3,-174.68,876.6),lawn);
  for(const [x,z,w,h] of [[-244,909,186,3.1],[-45.3,908,71,3.4],[-236.55,836,5.22,27.8],[-137.17,842,4.62,46.3],[-65.36,796,3.64,22.12]]){
   c.fillStyle=lawn;c.fillRect(x,z,w,h)
  }
  patch([[-230.9,783.78],[-111,766.689],[-111.32,770.634],[-231.08,787.846]],'#9caa65');
  path([[-233.144,775.903],[-109.18,758.334]],3.68,'#ad9e91');
  for(let i=0;i<9;i++){
   const x=-230+i*14.46;
   planted.push([x,front(x)-10.64,56+((i+3)%3)*5,1]);
   if(i<5)planted.push([x,front(x)-18.48,61+(i%2)*9,1])
  }
  for(let i=0;i<10;i++)for(const x of [-225,-126.72]){
   const a=x+i*9.407;
   if(Math.abs(a+143)>7&&Math.abs(a+53)>7)planted.push([a,909.32,51+i%4*6,1])
  }
  for(let i=0;i<5;i++){
   planted.push([-150.88,849+i*8.3,49+i%3*7,1],[-134.89,849+i*8.3,43+i%3*6,1]);
   planted.push([-71.259,765.382+i*12.47,67+i%3*6,1])
  }
  for(let x of [-208.15,-196.4,-179.55,-140.1,-131.77,-83.04,-94.62,-189.77]){
   planted.push([x,x===-189.77?862.49:x>-101?866.63:807.113,48,1])
  }
  c.restore()
 }

 function park(s){
  // These wings share one selectable address. Detail and collision follow
  // each floor rather than the bounding lot, including the covered gaps.
  s.x=s.z=0;
  const panes=new Batch(),meshwork=new Batch(),steel=0x45515c,grey=0x9d9b91;
  const cc=canvas(7*84,238);
  for(let i=0;i<7;i++){
   const g=cc.createLinearGradient(0,0,0,238);
   g.addColorStop(0,'#7fb9d6');g.addColorStop(.53,i===4?'#679dbc':'#508299');g.addColorStop(.91,'#5f798f');g.addColorStop(1,'#304453');
   cc.fillStyle=g;cc.fillRect(i*84,0,84,238);
   cc.fillStyle='#cddde31f';cc.fillRect(i*84+6,16,3,221);
   cc.fillStyle='#2a414f';cc.fillRect(i*84,0,3,238);
   cc.fillStyle='#20304099';cc.fillRect(i*84+3,0,3,238);
   cc.fillStyle='#ffffff17';cc.fillRect(i*84+5,56,77,3);
  }
  const scr=canvas(192,320);
  scr.fillStyle='#8e9aa0';scr.fillRect(0,0,192,320);
  scr.fillStyle='#46515a';
  for(let i=4;i<192;i+=4)for(let j=3;j<320;j+=4)scr.fillRect(i,j,2.7,2.8);
  scr.fillStyle='#afbcc1';for(const x of [2,94,187])scr.fillRect(x,0,2.23,320);
  scr.fillStyle='#505c64';for(const y of [0,157,315])scr.fillRect(0,y,192,4.22);
  const highest=22.8;
  function wing(ps,top,base=0,skin=0,roof=0xa1a5a5,ends=[],hide=[]){
   const start=base>0?base:-1.64,rec=recording;
   s.mass(ps,start,top-start,0,0x415361,roof);
   if(base)s.cap(ps,base-.032,0x5a5956);
   recording=null;
   const levels=skin===2?[0,6.8,10.8,14.8,18.8,highest]:[0,5.1,9.1,13.1,17.1,21.1];
   for(let i=0;i<ps.length;i++){
    if(hide.includes(i))continue;
    const [x,z]=ps[i],[u,v]=ps[(i+1)%ps.length],l=Math.hypot(u-x,v-z);
    const a=Math.atan2(v-z,u-x),c=Math.cos(a),t=Math.sin(a),solid=ends.includes(i);
    // Rings are clockwise in map space. Project the metal screen out
    // towards the street, beyond the continuous blue-grey glass.
    const vertex=(b,y,q)=>s.v(x+b*c+q*t,y,z+b*t-q*c);
    const bar=(b,y,q,w,h,d,color)=>s.box(x+b*c+q*t,y,z+b*t-q*c,w,h,d,color,a);
    if(!base)bar(l*.5,-.644,.086,l,1.51,.24,steel);
    for(let f=0;f<levels.length-1;f++){
     const lo=levels[f],hi=levels[f+1],h=hi-lo;
     if(lo<base-.05||hi>top+.05)continue;
     const k=(i*7+Math.round(x))&3;
     const n=Math.max(1,Math.round(l/1.39)),m=Math.max(1,Math.round(l/8.4));
     const tone=f===0?0x77b4d6:f%2?0x92d4fc:0xa4d4ee;
     const off=f===2?.355:f===1&&skin===2?.19:.084;
     const wall=(mesh,q,from,to,b,tint,U)=>mesh.quad(vertex(from,lo,q),vertex(to,lo,q),vertex(to,hi,q),vertex(from,hi,q),tint,U,b,s.i);
     wall(panes,off,0,l,1,tone,n/7);
     bar(l*.5,hi-.073,off+.07,l+.078,.153,.47,0x45505b);
     bar(l*.5,hi-.211,off+.035,l+.057,.129,.25,0x273541);
     bar(l*.5,(lo+hi)*.5,off+.064,.083,h,.183,0x374553);
     const narrow=solid||skin===2&&hi<=10.82;
     if(!narrow&&l>2){
      const bands=Math.round(l/1.349);
      for(let j=1;j<bands;j++){
       const u=l*j/bands;
       bar(u,lo+h*.5,off+.12,j%6?.072:.134,h-.065,.156,j%6?0x354556:0x485c69);
      }
      bar(l*.5,hi-.53,off+.048,l,.597,.103,0x435261);
      bar(l*.5,hi-.824,off+.114,l,.046,.12,0x6d808b)
     }
     if(narrow){
      const count=Math.max(1,Math.round(l/3.73)),w=l/count;
      for(let j=0;j<count;j++){
       bar((j+.5)*w,(lo+hi)*.5,off+.207,.597*w,h-.042,.39,0x969798);
       bar((j+.5)*w,hi-.334,off+.17,w+.011,.631,.32,0x999a9a);
       bar((j+.5)*w,lo+.302,off+.178,w+.008,.604,.33,0x9c9da0);
       bar((j+1)*w,(lo+hi)*.5,off+.076,.092,h,.17,0x5e6469)
      }
     }else if(!f){
      for(let j=0;j<=m;j++)bar(l*j/m,lo+h*.5,.114,.323,h,.47,0x454e56);
      bar(l*.5,hi-1.06,.113,l,.132,.19,0x273648)
     }else{
      for(let j=0;j<m;j++){
       const w=l/m,factor=.076+.051*((j+f+k)%3);
       const b=(j+.5+(((j+f+k)%4)-1.5)*.094)*w,q=off+.418;
       const width=Math.min(w*.562,w*(.195+factor));
       wall(meshwork,q,b-width*.5,b+width*.5,1,0xffffff,Math.max(1,Math.round(width*.45)));
       for(const side of [-1,1]){
        const end=b+side*width*.5;
        bar(end,(lo+hi)*.5,off+.211,.067,h,.469,0x374352)
       }
       if((j+f+k)%4===0)bar(j*w+.1*w,lo+h*.5,off+.12,w*.104,h-.21,.243,0x526372)
      }
     }
    }
    // Very light glazing along the roof garden with a continuous handrail.
    bar(l*.5,top+.114,.048,l+.122,.237,.47,0x626c71);
    bar(l*.5,top+1.099,0,l,.075,.092,0x7a8991);
    for(let j=0,n=Math.ceil(l/2.492);j<n;j++)bar(l*j/n,top+.59,0,.053,1.03,.049,0x748892)
   }
   recording=rec
  }
  function roofPlant(x,z,w,d,y,green=false){
   const frame=0x808990;
   if(green){
    s.box(x,y+.075,z,w-.65,.128,d-.83,0x899545);
    s.box(x,y+.147,z-d*.33,w-1.55,.17,1.14,0xb7b29e)
   }
   const n=Math.max(1,Math.floor((w-3.2)/4.9));
   for(let i=0;i<n;i++){
    const u=x+(i-n*.5+.5)*4.49;
    s.box(u,y+.453,z,4.14,.86,2.24,0x9ca4a6);
    for(let side of [-1,1]){
     s.post(u+side*.964,y+.906,z,.753,.124,frame);
     s.post(u+side*.964,y+.954,z,.205,.076,0xb8b7b6)
    }
   }
   for(const e of [-1,1])s.box(x,y+.286,z+e*1.44,w-1.76,.388,.251,frame)
  }
  const canopy=(x,z,a,w)=>{
   const g=setAxis(s,x,z,a);g.base=s.base;
   g.box(0,4.27,2.58,w,.16,4.97,steel);
   g.box(0,4.38,2.59,w-.253,.061,4.83,0x8ca2b0);
   for(let j=-3;j<=3;j++)g.box(w*.157*j,4.058,2.517,.104,.29,5.044,0x263741);
   for(let side of [-1,1]){
    const v=side*w*.413;
    g.box(v,1.818,4.606,.188,4.646,.177,steel);
    brace(g,[v,6.656,.281],[v,4.402,4.75],.047,0x637380,5);
    for(let i=1;i<=3;i++)g.box(side*(i-.62)*1.103,1.701,.461,.098,3.73,.123,steel)
   }
   g.box(0,3.29,.473,7.44,.243,.253,steel)
  };
  // Two internal courts. A lower stem joins the five-storey bars.
  // The western edge mirrors the slope of the main road's side street.
  s.base=-.063;
  const F=x=>[x,front(x)],W=z=>[west(z),z];
  wing([F(-231.8),F(-174.128),westCourt[1],westCourt[0],W(802.09)],21.1,0,0,0x788d4f,[],[1,3,4]);
  wing([F(-174.128),F(-146.056),[-146.056,814.3],[-174.128,814.3]],13.1,0,0,0x969c96);
  wing([F(-146.056),northLot[1],northLot[2],[-105.84,790.55],eastCourt[1],eastCourt[0]],21.1,0,0,0x809646,[],[3]);
  wing([W(802.09),westCourt[0],westCourt[3],W(814.3)],21.1,0,0,0x889499,[3],[0,2]);
  wing([eastCourt[1],[-105.84,790.55],[-105.84,814.3],eastCourt[2]],21.1,0,0,0x8c999c,[],[0,2]);
  wing([W(814.3),westCourt[3],[-209.12,829.91],W(829.91)],21.1,0,0,0x85928a,[3],[0]);
  wing(R(-209.12,814.3,-174.128,829.91),13.1);
  wing(R(-174.128,814.3,-155.774,829.91),21.1);
  wing(R(-155.774,814.3,-105.84,829.91),21.1,5.1,0,0x87994c,[],[3]);
  wing(R(-137.8,814.41,-106.4,829.23),5.1);
  for(let x of [-153.11,-140.12])for(let z of [815.793,827.84])s.box(x,2.056,z,.49,6.212,.48,0x676b70);
  roofPlant(-216.41,822,13.11,14,21.1);roofPlant(-164.9,809.75,14.712,16,13.1);
  roofPlant(-115.02,800.73,13.77,18,21.1);roofPlant(-125.98,821,30.7,12,21.1,true);
  for(const [x,z,w] of [[-209.52,792.6,8.98],[-121.49,780.6,13.86],[-161.47,820.12,6.78]]){
   s.box(x,22.56,z,w,3.01,6.109,0x686f74,-.134);
   s.box(x,24.07,z,w+.224,.251,6.291,0xa6a8a6,-.134)
  }
  const roofSign=setAxis(s,-131.291,front(-131.291),Math.PI-.141);
  roofSign.base=s.base;
  roofSign.box(0,22.01,.13,26.339,1.511,.41,0xb6b7b1);
  roofSign.sign('东南大学国家大学科技园',0,22.072,.358,23.922,1.602,'#252a2c');
  canopy(-124.048,front(-124.048)-.24,PI-.141,13.46);
  canopy(-205.42,front(-205.42)-.28,PI-.141,12.71);
  // Smaller U and the higher east wing on the far side of the axial walk.
  s.base=-.109;
  const S=z=>[sw(z),z];
  wing([S(841.1),[-158.86,841.1],[-158.86,858.9],S(858.9)],13.1,0,0,0xbdbaad,[3]);
  wing([S(858.9),[-202.32,858.9],[-202.32,877.26],S(877.26)],13.1,5.1,0,0xadb4b1,[3],[0,2]);
  wing(R(-174.61,858.9,-158.86,877.26),13.1,0,0,0xafb4ae,[1],[0,2]);
  wing([S(877.26),[-158.86,877.26],[-158.86,894.41],S(894.41)],21.1);
  canopy(-183.44,894.72,0,12.22);roofPlant(-189.18,885.426,38.6,11,21.1);
  s.base=-.619;
  wing(R(-127.55,841.04,-48.9,858.86),14.8,0,2,0xbab7ac);
  wing(R(-127.55,858.86,-101.04,875.41),14.8,0,2,0xbab7ac,[3],[0,2]);
  wing(R(-70.117,858.86,-48.9,875.41),14.8,0,2,0xbab7ac,[1],[0,2]);
  wing(R(-127.55,875.41,-48.9,894.7),highest,0,2,0x838c82);
  wing(R(-48.9,879.36,-35.52,894.7),6.8,0,2);
  wing(R(-35.52,879.36,22.39,894.7),highest,0,2,0x90968e,[1]);
  wing(atrium,14.8,0,2,0xc0bcae);
  wing(R(-29.05,877.15,-8.29,879.36),10.8,0,2,0x999d97,[],[0,2]);
  wing(R(-48.9,849.28,-34.51,857.56),10.8,6.8,2,0x959996,[],[1,3]);
  s.box(-18.41,15.169,859.638,16.637,.717,17.87,steel);
  s.box(-18.41,15.583,859.638,16.231,.15,17.467,0x7e9ea3);
  for(let j=-4;j<=4;j++){
   s.box(-18.41+2.026*j,15.675,859.638,.113,.162,17.526,0xdddace);
   s.box(-18.41,15.675,859.638+2.181*j,16.364,.162,.117,0xd4d1cb)
  }
  roofPlant(-89.17,885.219,52.63,16,highest);roofPlant(-7.1,886.477,34.18,11,highest);
  roofPlant(-108.49,849.762,15.7,11,14.8);
  canopy(-42.149,895.067,0,10.152);
  const blue=CampusLight.theatre(new T.MeshLambertMaterial({map:texture(cc,true),vertexColors:true,side:T.DoubleSide}));
  const o=panes.build(blue,true,false);o.name='South park · curtain walls';
  const m=meshwork.build(new T.MeshLambertMaterial({map:texture(scr,true),side:T.DoubleSide,emissive:0x202c39}),true,false);
  m.name='South park · offset perforated metal';
  return true
 }

 function nursery(s){
  s.x=s.z=0;s.base=-.85;
  const shell=0xcccac6,frame=0xc4c4bd,head=0x898d90,cream=0xe5e3d9;
  const palette=[0xa83b75,0xe15053,0xf26b32,0xf5ca4a,0x22916c,0x225bb0,0x419fc7];
  const room=(lo,hi,t,b,n,roof=0x929d8e)=>{
   const h=n*4.332;
   s.block((lo+hi)*.5,(t+b)*.5,hi-lo,b-t,-2.7,2.834,0,head,null);
   s.block((lo+hi)*.5,(t+b)*.5,hi-lo,b-t,.122,h,n,0xc5d0dc,roof,2);
   for(const [x,z,X,Z] of [[lo,t,hi,t],[hi,t,hi,b],[hi,b,lo,b],[lo,b,lo,t]]){
    const l=Math.hypot(x-X,z-Z),a=Math.atan2(Z-z,X-x);
    for(let i=0;i<=n;i++)s.box((x+X)*.5,.21+i*4.332,(z+Z)*.5,l+.314,i===n?1.132:.992,.384,i===n?head:shell,a);
    for(let i=0,m=Math.round(l/4.87);i<=m;i++){
     s.box(lerp(x,X,i/m),h*.5,lerp(z,Z,i/m),.423,h+.377,.477,frame,a)
    }
   }
   s.box((lo+hi)*.5,h+.798,(b+t)*.5,hi-lo+.57,.212,b-t+.614,cream);
   s.box((lo+hi)*.5,h+.914,(b+t)*.5,hi-lo-.56,.071,b-t-.56,roof)
  };
  room(-63.715,-6.1,771.56,796.83,2,0x718656);
  room(-6.1,23.19,784.28,799.326,3,0x869c64);
  room(-6.1,34.59,771.56,784.28,3,0xb3977c);
  room(-39.72,-12.8,757.54,771.55,3,0x627248);
  room(34.59,60.696,754.69,781.73,3,0xb4b1ab);
  s.mass([[34.59,781.73],[60.696,781.73],[46.8,791.481],[34.59,791.481]],-2.59,11.732,2,0xb0c3cd,0x748497,2);
  // 2017 University News, 2020s Facilities page. The primary colours
  // turn around the two lower levels, under a grey projecting fascia.
  for(let i=0;i<35;i++){
   const x=-63.67+i*.695;
   if(x>-48.35&&x<-44.12){
    s.box(x,6.197,771.067,.13,4.35,.76,palette[Math.floor(i/3)%7]);
    continue
   }
   s.box(x,4.19,771.067,.13,8.395,.76,palette[Math.floor(i/3)%7])
  }
  for(let i=0;i<19;i++)s.box(-40.16,4.244,771.011-.664*i,.77,8.28,.132,palette[(i/3|0)%7]);
  for(const v of [771.47,758.22])s.box(-39.986,6.58,v,.86,13.7,.816,frame);
  // The 2024 oblique from the east shows the coloured fins returning
  // on all three taller volumes, not just beside the entrance name.
  function screen(x,z,a,width,pattern,levels=3){
   const t=setAxis(s,x,z,a),h=levels*4.332,n=Math.ceil(width/.569);
   t.base=s.base;
   for(let i=0;i<n;i++){
    const block=pattern[Math.floor(i*pattern.length/n)];
    if(block<0)continue;
    const u=width*((i+.5)/n-.5);
    t.box(u,h*.497+.16,.379,.187,h-.541,.664,palette[block]);
    t.box(u,h*.497+.16,.718,.196,h-.547,.058,palette[block])
   }
   for(let y of [.381,h*.508,h-.232])t.box(0,y,.337,width,.082,.586,0xd0cfca)
  }
  screen(-26.26,757.54,PI,26.93,[4,6,5,0,2,1,2,3,4,5,0,3]);
  screen(-12.8,764.55,-PI*.5,13.861,[4,5,0,2,1,2,3]);
  screen(14.734,771.56,PI,38.35,[3,2,1,0,5,4,3,2,1,0,5,6,4,3,2,1]);
  screen(47.64,754.69,PI,25.863,[2,1,0,5,-1,-1,-1,-1,-1,5,6,3,2,0]);
  screen(60.696,768.23,-PI*.5,26.589,[0,5,6,-1,-1,-1,-1,-1,-1,-1,-1,5]);
  screen(47.64,781.73,0,25.413,[1,0,5,-1,-1,-1,5,-1,-1,-1,2,3],2);
  screen(-52.237,796.83,0,21.792,[0,-1,-1,5,-1,-1,3,-1,-1,1],2);
  screen(-63.715,784.184,PI*.5,24.857,[2,3,4,-1,-1,1,-1,-1,3,4],2);
  // Small green roofs and a setback at the near corner, adjacent to
  // the existing site boundary. Exterior roof forms only.
  for(const [x,z,w,d,r]of [[-18.914,782.774,21.466,13.392,2],[-.093,778.048,9.219,9.517,3],
    [43.187,771.721,9.492,10.231,3],[54.367,775.827,9.216,5.181,3]]){
   const y=r*4.332+1.02;
   s.box(x,y+.734,z,w,1.51,d,0xa4aaa9);
   s.box(x,y+1.533,z,w+.236,.127,d+.316,0xb8bfb4);
   s.box(x,y+1.636,z,w-.437,.111,d-.573,0x778b5a)
  }
  const frontWall=setAxis(s,-51.68,771.033,PI);frontWall.base=s.base;
  frontWall.box(0,8.731,.01,24.92,.997,1.054,head);
  frontWall.box(-5.64,3.946,2.29,6.117,.224,4.634,0x51575c);
  for(const q of [-1,1])frontWall.post(-5.64+q*2.73,1.809,4.17,.075,4.281,0x67675d);
  frontWall.box(-5.64,1.71,.34,4.82,3.75,.176,0x507485);
  for(let i=-1;i<=1;i++)frontWall.box(-5.64+i*1.47,1.71,.443,.092,3.72,.093,0x868a8b);
  for(let j=0;j<9;j++){
   const x=-2.272+1.233*j;
   frontWall.box(x,6.339,.614,1.27,1.424,.154,palette[(j>>1)%7]);
   frontWall.sign('东南大学附属幼儿园'[j],x,6.339,.712,1.18,1.184,'#ffcb54')
  }
  // Short projecting hall at the eastern end, visible from the road.
  s.box(47.218,1.366,748.54,16.838,4.984,11.511,0x949797);
  s.box(47.207,3.942,748.54,17.229,.279,12.011,0xd6d3c9);
  s.box(47.207,4.091,748.54,16.786,.086,11.561,0xb18782);
  for(let j=0;j<6;j++)s.box(40.313+j*2.653,1.842,742.702,2.488,2.92,.188,j%2?0x506574:0x576d78);
  const mat=canvas(512);mat.fillStyle='#469176';mat.fillRect(0,0,512,512);
  const dot=(x,y,w,c)=>{mat.fillStyle=c;mat.beginPath();mat.arc(x,y,w,0,tau);mat.fill()};
  for(const [x,y,r] of [[209,225,84],[438,129,29],[12,342,56],[414,531,72]]){
   for(let i=0;i<9;i++)dot(x+r*.912*Math.sin(i*tau/9),y+r*.915*Math.cos(i*tau/9),r*.399,'#ecc048');
   dot(x,y,r,'#bd4a46')
  }
  const patch=new Batch();groundPatch(patch,-51.742,764.04,22.91,13.988,0,.045);
  const m=new T.MeshLambertMaterial({map:texture(mat),side:T.DoubleSide});patch.build(m,false,false);seasonal(m,'paving');
  const yard=new Batch();
  groundPatch(yard,-36.263,808.814,56.817,17.667,.006,.028,0x609692);
  groundPatch(yard,-44.18,810.809,32.74,6.71,.006,.036,0xbe7d65);
  const play=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});yard.build(play,false,false);seasonal(play,'paving');
  return true
 }
 function roadPlan(d,info,junctions){
  const rs=d.roads;
  if(rs[0]?.[4]!=='东南大学路'||rs[171]?.[4]!=='东南大学路'||rs[605]?.[5]!=='gate_model')return;
  const path=i=>rs[i][2],put=(i,r)=>{junctions[i]=[1,0,r]};
  // Connect both one-way roads, preserving the route to the far lane.
  const node=path(0)[3];
  for(let i of [605,607])path(i).splice(-1,0,node);
  for(let i of [0,171]){
   rs[i][1]=7.697;
   info.set(path(i),{i,arterial:true,one:1,name:rs[i][4],asphalt:'seuDivided'})
  }
  // The short public road around the southern blocks connects the east
  // carriageway of Suyuan Avenue to the south side of Dongnan University
  // Road. Do not assign an unverified street name to the game signs.
  const side=StreetJunctions.seu[461][2].slice();
  const on=(p,q,z)=>[p[0]+(q[0]-p[0])*(z-p[1])/(q[1]-p[1]),z];
  const start=on(side[4],side[3],926.34);
  side.splice(4,0,start);put(461,side);
  const end=path(171)[3],branch=[-143.54,921.24],entrance=[-53.375,921.699];
  const parkRoad=[start,[-582.471,926.033],[-436.8,923.604],[-284.849,920.42],branch,entrance,[-5,922.144],
   [10.16,921.717],[26.7,918.809],[41.84,913.35],[57.07,903.99],[91.4,875.92],[150.036,818.48],
   [205.65,770.25],[237.33,748.68],[252.35,735.92],[264.26,720.87],[273.68,698.21],end];
  const add=(ps,w,kind='service')=>{
   const i=rs.length;
   rs.push(['road',w,ps,0,'',kind]);junctions[i]=[0,0,null];
   if(kind!=='service')info.set(ps,{i,active:true,one:0,name:'',asphalt:'seuTwo'})
  };
  add(parkRoad,7.28,'unclassified');
  // Internal connections and the two separate, at-grade south entrances.
  const tap=[-247.52,0],h=path(171);
  tap[1]=h[1][1]+(tap[0]-h[1][0])*(h[2][1]-h[1][1])/(h[2][0]-h[1][0]);
  put(171,[h[0],h[1],tap,...h.slice(2)]);
  const turn=[-237.23,835.63],central=[-143.54,835.63],left=[-143.54,899.07],right=[-53.375,899.07];
  add([tap,[-244.979,781.66],turn,[-229.411,891],[-227.37,896.58],[-222.44,899.07],left,right,[23,899.07]],5.88);
  add([turn,central,[-70.781,835.63]],5.85);
  add([branch,left,central],6.12);add([entrance,right],6.12);
  const near=(x,z)=>parkRoad.some(([a,b],i)=>{
   if(!i)return false;
   const [u,v]=parkRoad[i-1],dx=a-u,dz=b-v;
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)));
   return (x-u-dx*t)**2+(z-v-dz*t)**2<40
  });
  d.trees=d.trees.filter(([x,z])=>x< -705||x>292||z<695||z>935||!near(x,z));
  if(typeof streetData!=='undefined'&&streetData.seu){
   const bays=streetData.seu.parking;
   if(!bays.some(([x,z])=>x<-90&&z===904.717)){
    for(const [a,n] of [[-213.29,10],[-179.42,9],[-117.17,16],[-35.78,12]]){
     for(let i=0;i<n;i++)bays.push([a+i*2.847,904.717,Math.PI/2,(i*17+Math.trunc(-a))%9<5?1:0])
    }
   }
  }
 }
 // The median varies from the campus junction to the west. Interpolate
 // both original road strings rather than offsetting one carriageway.
 function median(b){
  if(!ready.has(D))return;
  const a=D.roads[0][2].slice().reverse(),p=D.roads[171][2].slice();
  p.splice(1,1);
  for(let i=1;i<a.length;i++){
   const n=Math.ceil((a[i][0]-a[i-1][0])/4.899);
   const point=(t,edge)=>{
    const [x,z]=[0,1].map(j=>lerp(lerp(a[i-1][j],a[i][j],t),lerp(p[i-1][j],p[i][j],t),edge));
    return [x,height(x,z)+.038,z]
   };
   for(let j=0;j<n;j++)b.quad(point(j/n,.189),point(j/n,.809),point((j+1)/n,.809),point((j+1)/n,.189),0xefefef,1,1)
  }
 }
 function noLamp(x,z){
  return ready.has(D)&&(
   Math.abs(x+95)<50&&z>679&&z<757||
   x>-732&&x<251&&Math.abs(z-SEUSouthRoad.mid(x))<16.953||
   x>-255&&x<47&&z>756&&z<915)
 }

 function streetFurniture(f,steel){
  if(!ready.has(D))return;
  const street=new Site({x:-95.05,z:731.95,h:0,y:0},-1,null,steel,f,-.13062);
  SEUSouthRoad.roads(f,steel);
  const gap=new Batch(),w=159.84,h=78.91,scale=12.8;
  const ctx=canvas(Math.ceil(w*scale),Math.ceil(h*scale));
  ctx.translate(ctx.canvas.width*.5,ctx.canvas.height*.5);ctx.scale(scale,scale);
  const tar='#545a5d',white='#dedfd5';
  const rect=(x,z,a,b,t=white)=>{ctx.fillStyle=t;ctx.fillRect(x-a/2,z-b/2,a,b)};
  const face=(ps,t)=>{ctx.fillStyle=t;ctx.beginPath();for(let pt of ps)ctx.lineTo(...pt);ctx.closePath();ctx.fill()};
  rect(0,0,84.53,17.135,tar);
  face([[-36.99,-8.49],[-22.77,-19.43],[-17.18,-26.083],[-16.73,-34.002],
    [22.064,-31.376],[21.577,-23.98],[23.991,-16.643],[33.68,-8.424]],tar);
  // Stripes align across both carriageways. The east arm has the long
  // crossing visible in the aerial view. The west approach stops short.
  for(let j=-10;j<=10;j++)rect(35.281,j*.853,4.916,.412);
  for(const q of [-1,1]){
   rect(41.17*q,-4.597*q,.476,7.811);
   rect(q*47.426,-4.602*q,11.84,.348,tar);
   rect(q*47.426,-4.602*q,11.84,.128)
   for(let i=0;i<2;i++){
    const x=58.014*q,z=-q*(2.665+i*3.74);
    face([[x+q*2.826,z-.115],[x-q*.887,z-.115],[x-q*.666,z-.467],[x-q*2.718,z],
      [x-q*.666,z+.467],[x-q*.887,z+.116],[x+q*2.826,z+.116]],white)
   }
   rect(q*58.04,q*.21,43.01,.134,'#e2ba63');

   rect(q*57.1,-8.26*q,45.24,.161);

  }
  for(let i=0;i<38;i++)rect(-16.725+.992*i,-13.341,.479,3.94);
  rect(-6.441,-16.953,15.284,.243);
  ctx.save();ctx.translate(2.07,-24.026);ctx.rotate(.06862);
  for(let q of [-1,1])rect(q*.212,0,.152,13.652,'#e1b841');
  ctx.restore()
  // Soften the junction surface without embedding any map imagery.
  const noise=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height);
  let hash=43166;
  for(let j=0;j<noise.data.length;j+=4)if(noise.data[j+3]>10){
   const n=(((hash=(Math.imul(1664525,hash)+1013904223)>>>0)>>>27)-16)*.55;
   for(let i=0;i<3;i++)noise.data[j+i]+=n
  }
  ctx.putImageData(noise,0,0);
  groundPatch(gap,street.x,street.z,w,h,street.angle,.112);
  const pavement=new T.MeshStandardMaterial({map:texture(ctx),alphaTest:.42,roughness:.83,envMapIntensity:.36,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetUnits:-4,polygonOffsetFactor:-3});
  pavement.userData.surface='asphalt';pavement.userData.seuPaint=2;
  const road=gap.build(pavement,false,false);road.name='Dongnan University Road · main crossing';seasonal(pavement,'paving');
  const dist=x=>731.95-(x+95.05)*(x< -95.05?.13669:.12986);
  // Silver twin-arched masts, as seen in the street-level photograph
  // looking west. Place on the outside of the divided road only.
  const grey=0xb9bebf,light=0xe3e7e4,dark=0x27313a;
  for(let i=-16;i<10;i++)for(let q of [-1,1]){
   const x=-93.7+i*37.42+q*7.98;
   if(Math.abs(x+95)<36||Math.abs(x+247)<11||Math.abs(x-118)<6.83)continue;
   const z=SEUSouthRoad.mid(x)+q*(SEUSouthRoad.offset(x)+7.758),y=height(x,z);
   if(x< -333&&q<0&&i%5===0)queueStreetSign(x+3.718,z-.519,.138,'东南大学路');
   const s=new Site({x,z,h:0,y},-1,null,steel,f,-.13+(q>0?0:PI));
   const curve=(n,d)=>[d*(1-n*.08),2.5+8.9*Math.sin(n/9*1.422),-6.382*(1-Math.cos(n/9*1.486))];
   for(const d of [-.223,.223])for(let j=0;j<9;j++){
    brace(s,curve(j,d),curve(j+1,d),j<4?.093:.069,grey,5);
    if(d>0&&j%2===0)brace(s,curve(j,d),curve(j,-d),.051,light,4)
   }
   s.box(0,1.24,0,.696,2.74,.37,grey);s.box(0,.33,0,.739,.831,.431,0x737f88);
   s.box(0,11.267,-5.984,.483,.226,1.556,grey);
   s.box(0,11.137,-5.984,.401,.085,1.369,0xfff2c6);
   const [u,v]=s.pt(0,-5.984);
   outreachLamp(x,z,u,y+11.079,v)
  }
  // Fixed hardware only. No simulated right-of-way or real-time signals.
  for(const q of [-1,1]){
   const [x,z]=street.pt(q*42.74,q*11.438),y=height(x,z);
   const s=new Site({x,z,h:0,y},-1,null,steel,f,street.angle+(q>0?0:PI));
   s.post(0,3.501,0,.161,7.533,grey);s.post(0,.608,0,.221,1.454,dark);
   s.box(0,6.478,-5.215,.112,.165,10.461,grey);
   brace(s,[0,7.13,0],[0,6.436,-7.411],.047,grey,5);
   for(let i=0;i<2;i++){
    const u=-4.19-3.7*i;
    s.box(-.222,6.665,u,.272,1.383,.573,dark);
    for(let k=-1;k<=1;k++){
     s.box(-.396,6.664+k*.399,u,.113,.308,.315,[0x365857,0x715f42,0x854344][k+1]);
     s.box(-.501,6.864+k*.399,u,.268,.06,.433,0x1d242a)
    }
   }
   addShape(s.ring(0,0,.225,8).map(p=>s.pt(...p)),y-.226,y+7.227)
  }
  for(const q of [-1,1]){
   const v=q>0?-.36:.032;
   for(let j=0;j<23;j++){
    const x=-95.05+q*(45.73+2.61*j),z=dist(x)+(q<0?.05:v+.36),y=height(x,z);
    const a=new Site({x,z,y,h:0},-1,null,steel,f,-.131);
    a.box(0,.153,0,.434,.247,.267,dark);
    a.post(0,.461,0,.055,.843,light);
    if(j===22)continue;
    for(let k=0;k<11;k++)a.post(q*(.122+k*.239),.456,0,.019,.597,0xd1d5d4);
    for(let h of [.207,.765])a.box(q*1.305,h,0,2.709,.046,.047,light);
    addShape([[-1,.104],[1,.104],[1,-.104],[-1,-.104]].map(([u,b])=>a.pt(q*1.305+u*1.345,b)),y-.136,y+.837)
   }
  }
  // Low planted islands flanking the approach to the university.
  for(let q of [-1,1]){
   const origin=new Site({x:jiulongEntry[0],z:jiulongEntry[1],h:0,y:0},-1,null,steel,f,jiulongEntry[2]);
   for(let i=0;i<7;i++){
    const x=q*24.738,z=17.446+i*3.06,y=height(...origin.pt(x,z));
    origin.box(x,y+.052,z,5.813,.328,3.084,0xccc9c0);
    origin.box(x,y+.291,z,5.422,.299,3.076,0x7b883c);
    for(let k of [-1,1]){
     origin.box(x+k*2.18,y+.428,z,1.066,.511,3.071,0x562f31);
     for(let j=0;j<7;j++)origin.post(x+k*2.18+.248*Math.sin(j+2*i),y+.626,z+1.143*Math.cos(j*5),.268,.21,j%3?0x5d3430:0x502b2b)
    }
    if(i===0||i===6)origin.box(x,y+.397,z+(i===0?-1:1),3.553,.526,1.126,0x603337);
    addShape([[-1,-1],[-1,1],[1,1],[1,-1]].map(([m,n])=>origin.pt(x+m*2.844,z+n*1.519)),y-.252,y+.715)
   }
  }
 }

 return {prepare,paint,park,nursery,noLamp,median,streetFurniture}
})();
