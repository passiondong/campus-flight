'use strict';
// Nanyang Dr at Nanyang Circle, looking west. Interpret the July 2024
// roadside views on the game's mapped carriageways. No panorama tiles.
const NanyangCorner=(()=>{
 const paint=0xe2e0d4,ochre=0xe2ad3b,post=0xaaaea6;
 // Along the Drive the centre line runs toward the junction. On the Circle
 // it leaves the junction. The landscaped wedge has negative offsets on both.
 function pave(s,slow,arrow){
  const {band,point,road,half,length,batch}=s;
  const drive=road.i===1734;
  const lane=drive?1.561:-1.561;
  const stripe=(l,r,d,w=.112,c=paint)=>band(l,r,d-w*.5,d+w*.5,c,.023);
  for(let t=.23;t<length-.01;t+=1.618){
   const end=drive?Math.min(t+1.6,length-half-.059):t+1.6;
   const start=drive?t:Math.max(half+.061,t);
   if(end-start<.01)continue;
   band(start,end,-half+.01,-half-.16,Math.floor(t/1.618)%4===0?0xccc6b2:0x898375,.091,true)
  }
  if(!drive){
   for(const sign of [-1,1])for(const n of [.144,.311])stripe(4.13,length-.2,sign*(half-n),.075,ochre);
   stripe(3.991,17.982,0);
   for(let j=18.544;j<length-.3;j+=2.67)stripe(j,j+1.44,0);
   slow(s,5.822,lane,1);
   arrow(s,11.265,lane,1);
   // A single stop line with a split left/right directional arrow.
   band(3.87,4.089,.047,half-.22,paint,.022);
   stripe(10.22,13.577,-lane,.194);
   for(let k of [1,-1]){
    const p=(x,z)=>point(10.21+x,-lane+k*z,.024);
    batch.quad(p(-.096,0),p(-.096,.611),p(.096,.611),p(.096,0),paint);
    batch.tri(p(-.462,.511),p(0,1.193),p(.462,.511),paint)
   }
   band(3.996,4.723,-.293,.293,0x534e46,.023);
   band(4.022,4.697,-.266,.266,0x655d52,.025);
   return
  }
  stripe(.022,length,half-.189,.097);
  stripe(.047,length-4.132,-half+.152,.071,ochre);
  for(let t=.28;t<length-3;t+=2.674)stripe(t,t+1.483,0);
  arrow(s,13.88,-lane,1);
  // Warning paint in the left lane. The chevrons narrow towards the
  // crossing further down the hill, without creating a physical obstacle.
  const glyph={
   A:[[0,6,2,0,4,6],[1,4,3,4]],H:[[0,0,0,6],[0,3,4,3],[4,0,4,6]],
   E:[[4,0,0,0,0,6,4,6],[0,3,3,3]],D:[[0,6,0,0,3,0,4,1,4,5,3,6,0,6]],
   U:[[0,0,0,5,1,6,3,6,4,5,4,0]],M:[[0,6,0,0,2,4,4,0,4,6]],P:[[0,6,0,0,4,0,4,3,0,3]]
  };
  function word(t,str){
   for(let n=0;n<str.length;n++){
    const d=lane-(n-(str.length-1)*.5)*.467;
    for(const line of glyph[str[n]]){
     for(let i=2;i<line.length;i+=2){
      const p=line[i-2],q=line[i-1],a=line[i],b=line[i+1];
      const l=Math.hypot(a-p,b-q),u=(b-q)/l,v=(a-p)/l;
      const corner=(x,z,k,j)=>point(t+(z-3)*.289+k*.064*v-j*.052*u,d-(x-2)*.081+k*.044*u+j*.031*v,.026);
      batch.quad(corner(p,q,-1,1),corner(p,q,1,1),corner(a,b,1,-1),corner(a,b,-1,-1),paint)
     }
    }
   }
  }
  word(30.732,'HUMP');word(26.329,'AHEAD');
  for(let t=4.117;t<33;t+=2.566){
   if(t>25&&t<32.17)continue;
   band(t,t+.176,.227,half-.193,paint,.022)
  }
  for(const t of [24.48,28.84]){
   band(t-.18,t,.24,half-.199,paint,.025)
  }
 }
 function pole(f,g,x,z,a){
  const y=height(x,z),si=Math.sin(a),co=Math.cos(a);
  const at=(u,v,w)=>[x+co*u+si*w,y+v,z-si*u+co*w];
  const rod=(b,c,r,col)=>{
   const make=([u,v,w],d)=>at(u,v,w+d);
   g.quad(make(b,-r),make(b,r),make(c,r),make(c,-r),col);
   const edge=([u,v,w],d)=>at(u+d,v-d,w);
   g.quad(edge(b,-r),edge(b,r),edge(c,r),edge(c,-r),col)
  };
  f.post(x,y+3.754,z,.078,7.55,post);
  f.post(x,y+.423,z,.136,.958,0x878d87);
  f.post(x,y+.093,z,.208,.187,0xb4b2a7);
  let prev=[0,7.43,0];
  for(let i=1;i<=7;i++){
   const a=i*.206,next=[1.139*(1-Math.cos(a)),7.43+1.263*Math.sin(a),0];
   rod(prev,next,.041,post);prev=next
  }
  rod(prev,[2.109,8.917,0],.042,post);
  const h=at(2.37,8.926,0);
  f.box(...h,.704,.112,.292,0x677076,a);
  f.box(h[0],h[1]-.066,h[2],.591,.029,.232,0xfff5cf,a);
  outreachLamp(x,z,h[0],h[1]-.093,h[2]);
  const cell=(u,v,d=0)=>at(-.783+u,6.707+u*.317+d,v);
  const plate=(l,r,b,t,d,col)=>g.quad(cell(l,b,d),cell(r,b,d),cell(r,t,d),cell(l,t,d),col);
  rod([0,5.761,0],[-1.024,6.587,0],.029,post);
  rod([0,6.596,0],[-1.324,6.467,0],.029,post);
  plate(-.741,.744,-.644,.644,0,0x95a2a4);
  plate(-.718,.716,-.628,.628,-.034,0x495154);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)
   plate(-.71+j*.357,-.367+j*.357,-.612+k*.41,-.212+k*.41,.016,0x273746)
 }
 function verge(f,g,trees){
  const drive=segments(D.roads[1734][2]),circle=segments(D.roads[1733][2]);
  const pos=(path,t,d)=>path.at(t,d).slice(0,2);
  const lamp=(path,t,d,side)=>{
   const [x,z,a]=path.at(t,d);pole(f,g,x,z,a+side*Math.PI/2)
  };
  lamp(drive,22.876,-4.932,-1);lamp(circle,11.671,-4.853,-1);
  // Open ironwork backed by a steel crash barrier along the outside edge.
  const point=(t,d,h)=>{
   const [x,z]=drive.at(t,d);return [x,height(x,z)+h,z]
  };
  for(let t=.093;t<drive.length-.04;t+=1.926){
   const end=Math.min(drive.length,t+1.926);
   for(const d of [3.68,5.177]){
    const rail=d<4,[x,z]=drive.at(t,d);
    f.post(x,height(x,z)+(rail?.353:.556),z,.048,rail?.848:1.19,0x718387);
    const band=(y,h,k,c)=>g.quad(point(t,d,y),point(end,d,y),point(end,d+k,y+h),point(t,d+k,y+h),c);
    if(rail){
     band(.411,.138,.069,0x9ca7a8);band(.549,.109,-.069,0x7f8e94);
     band(.658,.137,.069,0xaab3b2);band(.795,.039,-.064,0xcbd3cc)
    }else{
     band(.256,.076,0,0x6c8287);band(1.047,.076,0,0x677b80);
     for(let j=t;j<end-.115;j+=.193)
      g.quad(point(j,d,.295),point(j+.043,d,.295),point(j+.043,d,1.066),point(j,d,1.066),0x7a9194)
    }
   }
  }
  const beds=new SEUHedges(),edge=[];
  for(let i=2;i<=23;i+=1.8)edge.push(pos(drive,i,-6.614));
  edge.push([384.123,562.849],[385.351,560.931],[385.315,559.542]);
  for(let t=9.66;t<19.21;t+=1.69)edge.push(pos(circle,t,-6.724));
  beds.step=1.11;beds.line({v:(x,y,z)=>[x,y,z],floor:height},edge,.677,.581,0x874734);
  beds.finish();
  const X=383.61,Z=560.24,y=height(X,Z)+2.49;
  for(let side of [-1,1])f.post(X+side*.076,y-1.192,Z+side*1.297,.042,2.512,0xc7c3af);
  streetPlates.push({x:X,z:Z,y,angle:1.631,name:'Nanyang Circle',width:3.339,compact:true,island:true});
  const clear=manualPlantingClear(true);
  for(let t=1.37,j=0;t<drive.length;t+=6.7,j++){
   const [x,z]=drive.at(t,7.62+Math.sin(j)*.7);
   if(clear([x,z],.62))trees.push([x,z,112+j*3,1])
  }
  for(let [x,z,h]of [[375.12,562.74,95],[367.37,572.45,122],[365.73,566.74,94],[369.23,562.34,96],[379.74,559.39,91],[374.96,566.91,111],[379.75,551.86,98],[372.44,559,128],[380.2,554.84,122]]){
   if(clear([x,z],.533))trees.push([x,z,h,1])
  }
 }
 return {pave,verge}
})();
