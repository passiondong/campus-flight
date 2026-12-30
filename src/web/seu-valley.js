'use strict';
// Photo-based corrections to the hand-placed buildings, in the existing
// SEU metre frame. Keep the raw survey, IDs, through streets and the drive
// graph intact. This file also supplies the outlines for the local map.
const ValleyLayout=(()=>{
 const ready=new WeakSet(),aprons=new WeakSet();
 // Lots visible south of the research wings. Use the game's own vehicle,
 // shadow and collision data. A couple of aisles remain open to all modes.
 const parking=[],fixtures=[];
 // Vehicles visible along the lab drop-off, with the entrance kept open.
 // Leave over 4 m to the edge of the live service road. Reuse the local
 // parking fleet so that lights, shadows and walking contacts stay aligned.
 for(const [x,z,yaw] of [[84.67,1865.38,1.57],[109.72,1860.94,.06],
  [117.14,1861.03,-.053],[129.45,1861.16,.027],[136.214,1861.02,.049]]){
  parking.push([x,z,yaw,1,'wv-lab'])
 }
 for(const [x,n]of [[175,14],[222,9],[256,8],[301,7],[338,4]]){
  for(let j=0;j<n;j++)parking.push([x+j*2.785,1943.117,Math.PI/2,(x+j*11)%7>1?1:0])
 }
 for(let j=0;j<11;j++)parking.push([154.22,1884.615+j*2.762,0,j%4===1?0:1]);
 for(const [v,n]of [[1583.94,7],[1605.61,8],[1630.811,8],[1684.216,8],[1712.717,7],[1735.323,7]]){
  for(let j=0;j<n;j++)parking.push([363.916,v+2.803*j,0,(j+n+Math.round(v))%5<3?1:0])
 }
 for(let j=0;j<12;j++)parking.push([246.25,2061.438+j*2.752,0,j%4!==2?1:0]);
 // Two discontinuous parking strips beside the east laboratory
 // road. Stop the rows at the gallery and at both east-west through bays.
 const labRow=[[1680.281,7],[1701.248,8],[1741.239,7],[1763.187,9],[1813.09,7],[1835.17,5]];
 const turnRow=[[174.954,11],[209.173,8],[245.245,4],[281.158,7],[306.701,5]];
 const eastX=z=>354.4+1.7*(z-1665.7)/267.6;
 const yaw=-Math.atan2(1.7,267.6);
 function bay(x,z,a,busy){parking.push([x,z,a,Number(busy),'wv-lab'])}
 for(const [start,n]of labRow)for(let j=0;j<n;j++){
  const z=start+j*2.78;
  bay(eastX(z)-8.152,z,yaw,(j+Math.round(start))%5!==3)
 }
 // The narrow road east of the hall is flanked by two small lay-bys.
 for(const [start,n]of [[1843.241,5],[1867.71,5],[1914.996,4]])for(let j=0;j<n;j++)
  bay(154.22,start+2.762*j,0,(j+n)%3!==1);
 for(const [x,n]of turnRow)for(let j=0;j<n;j++)bay(x+j*2.844,1955.13,-Math.PI*.5,(Math.round(x)+j*3)%5<2);
 function parkingLane(d,info,junctions){
  // Preserve the existing street numbers. Join two existing road centrelines
  // at grade; the second parking row faces into this service lane.
  if(!d.valley||d.roads[671]?.[4]!=='无线谷东侧路'||d.roads[672]?.[4]!=='无线谷南环路')return;
  const west=d.roads[672][2].find(([x,z])=>x===163.5&&z===1933.6);
  const east=d.roads[671][2],i=east.findIndex(([x,z])=>z===1933.3);
  if(!west||i<0||!east[i+1])return;
  const Z=1949.197,[x,z]=east[i],[u,v]=east[i+1],turn=[x+(u-x)*(Z-z)/(v-z),Z];
  east.splice(i+1,0,turn);
  const p=[west];
  for(let j=0;j<=8;j++){
   const t=j*Math.PI/16;
   p.push([170.017-6.517*Math.cos(t),Z-6.517+6.517*Math.sin(t)])
  }
  p.push(turn);
  const k=d.roads.length;
  d.roads.push(['road',6.168,p,0,'','service']);junctions[k]=[0,0,null];
  info.set(p,{i:k,active:true,lotLane:true,one:0,name:'',asphalt:'seuEmpty'})
 }
 // In the two obliques the principal openings are the crosswalks, red
 // meanders and glazed gallery. The rows beneath are not an even grid.
 // Place secondary crowns after the other gardens so their seeded layout
 // and the existing groves remain stable.
 function shade(add){
  if(!D.valley)return;
  const occupied=visibleTrees.filter(([x,z])=>x>30&&x<495&&z>1634&&z<1990);
  const clear=manualPlantingClear();
  const plant=(x,z,size,space)=>{
   if(!clear([x,z])||occupied.some(([u,v])=>(u-x)**2+(v-z)**2<space*space))return;
   for(const [u,v] of parking)if((u-x)**2+(v-z)**2<3.297**2)return;
   add(x,z,size,1,null,true);occupied.push([x,z])
  };
  for(const [mid,d] of [[1732.5,58.5],[1861.5,55]])for(let q of [-1,1]){
   for(let j=0;j<=12;j++){
    const t=6.259+3.816*j;
    if(t>d-1.622||Math.abs(t-d*.508)<2.367||Math.abs(t-(d-9.17))<2.381)continue;
    const z=mid+q*t;
    for(const [i,u] of [201.74,206.58,223.811,228.274,266.32,286.498,302.482].entries()){
     if(u>260&&z>1871.13&&z<1903.381)continue;
     if(u===206.58&&t>18&&q<0&&j%2)continue;
     if(mid<1800&&(u===266.32||u===286.498))continue;
     const x=u+(mid<1800&&u===228.274?8.771:0)+1.28*Math.sin(j*2.971+u+q);
     if(u<260&&Math.abs(x-215)<8.073)continue;
     if(u>260&&Math.abs(x-277)<8.102)continue;
     plant(x,z+.594*Math.cos(i+q*1.817),t<8?96:129+(i*7+j*3+q+21)%29,4.338)
    }
   }
  }
  for(let j=0;j<31;j++){
   const z=1678.528+j*7.93;
   if(Math.min(...[1719.11,1732.5,1799,1861.5,1875.62].map(v=>Math.abs(v-z)))<5.386)continue;
   // Both sides of the hall. Leave the covered walkway and parking clear.
   plant(44.417+1.687*Math.cos(j),z,124+j*7%21,4.7);
   if(z<1872)plant(143.537+.394*Math.cos(j*2.781),z,(z>1856?65:116)+(j*11%19),5.274);
   if(z<1822)plant(164.415+1.471*Math.cos(j+1.245),z,(z>1738&&z<1813?48:106)+(j*7%24),5.12)
  }
  // The tower foot and narrow beds at the southern ends of the bars.
  for(let j=0;j<20;j++){
   const z=1788.457+7.369*j;
   if(Math.abs(z-1822)<6.17||Math.abs(z-1890)<6.17||z>1919.81)continue;
   const x=365.61+1.571*Math.sin(j);
   plant(x,z,119+j*7%26,5.61);
   if(z>1842.77&&z<1871.46)plant(384.821+1.38*Math.sin(3.672*j),z+1.138,112+j*3%28,5.132)
  }
  for(let i=0;i<27;i++){
   const x=168.773+6.668*i;
   if(Math.min(...[181,249,319,331.88,195.742,293.36].map(t=>Math.abs(t-x)))<5.602)continue;
   const size=98+(11*i)%22;
   plant(x,1925.997+.885*Math.sin(i*2.344),x>306&&x<311?size*.539:size,5.27)
  }
  // The tree line along Mozhou East Road is taller than the inner
  // parking trees. It is interrupted at the main gate and east drive.
  for(let i=0;i<45;i++){
   const x=122.724+5.101*i;
   if(x>349.25)break;
   const z=1968.352+.0052*(x-180)+.417*Math.cos(i*2.177);
   plant(x,z,127+i*5%29,4.539)
  }
  for(const [x,z,size] of [[472.65,1961.181,98],[479.006,1957.298,112],
   [484.399,1954.522,86],[470.112,1951.628,123],[461.825,1950.963,104],
   [452.727,1955.181,103],[462.513,1960.766,97],[465.149,1943.167,95]])plant(x,z,size,4.591)
 }
 function apron(p){return aprons.has(p)}
 // Close the asphalt continuously around the grass island, without
 // letting the main road's footpath cut across the zebra crossing.
 function atEntry(x,z){
  return (x>79.98&&x<111.18&&z>1972&&z<1980)||
   (x>103.426&&x<142.451&&z>1983&&z<2012.54)
 }
 // Give both sides of Mozhou East Road the same asphalt as the other
 // divided roads. Do not change a centre line or any one-way flags.
 function avenue(d,info){
  if(!d.valley)return;
  // The drive across the forecourt is paved to match the square.
  // Keep the service link and give its centre clear sight of the pool.
  const link=d.roads[692];
  if(link?.[4]==='中心楼前路')info.set(link[2],{i:692,name:link[4],asphalt:'seuStone'});
  for(let i of [635,636]){
   const r=d.roads[i];
   if(r?.[4]==='上秦淮大街'&&d.valley.junctions[i]?.[0]===1)info.set(r[2],{i,mozhou:true,one:1,name:r[4],asphalt:'lane'})
  }
  for(let i of [619,621,623,624,629,630]){
   const r=d.roads[i];
   if((r?.[4]==='秣周东路'||r?.[4]==='双龙大道')&&d.valley.junctions[i]?.[0]===1){
    info.set(r[2],{i,mozhou:true,one:1,name:r[4],asphalt:'seuSix'})
   }
  }
 }
 // Align the median to both carriageways. The small bend opposite
 // the office forecourt otherwise shifts it by over two metres.
 const centre=x=>x<=279?1993.154+(x-95.572)*(x< -6?.0037:.00543):1994.15+(x-279)*.008897;
 const eastLimit=940.381;
 const span=(x,z)=>x> -95.5&&x<eastLimit&&Math.abs(z-centre(x))<7.18||x>940&&x<1006&&z>1966&&z<2035;
 function junction(x,z){
  return z>1976&&z<2017&&((x>76.78&&x<147.15)||(x>469.76&&x<508.825))||
   x>945.714&&x<1002.614&&z>1971.438&&z<2028.471
 }
 // Shared road, kerb and paving radii around the F building. The centre
 // line is the existing road 679. The other side of each corner is unchanged.
 const researchAxis=z=>34.4+(1838.5-z)*.002623;
 const researchBends=[[1827.486,7.974,1],[1741.524,6.627,1],[1759.207,5.01,-1]]
  .map(([z,r,q])=>[researchAxis(z)-3.037-r,z,r,q]);
 function driveway(buf){
  if(!aprons.has(D.roads[673]?.[2]))return;
  const at=(x,z,h=.079)=>[x,height(x,z)+h,z];
  function quad(a,b,c,d){
   const uv=(p,q,t)=>[p[0],p[2],q[0],q[2],t[0],t[2]].map(v=>v/7.521);
   buf.tri(a,b,c,0xffffff,uv(a,b,c));buf.tri(a,c,d,0xffffff,uv(a,c,d))
  }
  // Only fill the triangles behind the curves, with the road's asphalt
  // texture. A circular flat-colour patch would end across the near lane.
  for(const [x,z,r,q]of researchBends){
   const P=(u,v)=>at(x+u,z+q*v,.082);
   const rim=j=>P((r-.062)*Math.cos(j*PI/24),(r-.062)*Math.sin(j*PI/24));
   for(let i=0;i<12;i++){
    const a=rim(i),b=rim(i+1),c=P(r+.168,r+.166);
    const pts=q>0?[a,b,c]:[b,a,c];
    buf.tri(...pts,0xffffff,pts.flatMap(p=>[p[0]/6,p[2]/6]))
   }
  }
  // Cut out the oval turf bed. A continuous quad underneath the grass
  // won the depth test in high oblique views at the old road offset.
  const z0=1948.272,z1=1967.299,r=6.897,A=95.572;
  const interval=[];
  for(let j=0;j<=15;j++){
   const a=j*PI/30;
   interval.push([z0-r*Math.cos(a),r*Math.sin(a)])
  }
  for(let j=1;j<8;j++)interval.push([lerp(z0,z1,j/8),r]);
  for(let j=0;j<=15;j++){
   const a=j*PI/30;
   interval.push([z1+r*Math.sin(a),r*Math.cos(a)])
  }
  interval.unshift([1936.683,0],[1939.582,0]);interval.push([1976.306,0],[1977.624,0]);
  for(let q of [-1,1])for(let j=1;j<interval.length;j++){
   const pair=([z,k])=>{
    const edge=15.311+Math.max(0,1943.2-z)*.478;
    return [at(A+q*k,z),at(A+q*edge,z)]
   };
   const [a,b]=pair(interval[j-1]),[d,c]=pair(interval[j]);
   quad(a,b,c,d)
  }
  // Two rounded median ends on the approaches leave space for the
  // terminal of Shangqinhuai Avenue, the zebra stripes and turning lanes.
  const sections=[[-95.5,-39.19],[-32.149,41.558],[50.688,81.938],[137.518,173.61],[179.48,469.932],[508.621,890.2],[898.719,eastLimit]];
  const radius=3.326;
  const gaps=x=>sections.reduce((v,[a,b])=>{
   const u=Math.max(0,radius-Math.min(x-a,b-x));
   if(u>radius)return v;
   return Math.max(v,Math.sqrt(radius*radius-u*u))
  },0);
  for(let q of [-1,1]){
   const count=Math.ceil((eastLimit+95.5)/.592);
   const row=x=>{
    let z=centre(x),d=gaps(x);
    return [at(x,z+q*Math.max(0,d-.124),.051),at(x,z+q*6.79,.051)]
   };
   for(let i=0;i<count;i++){
    const [a,b]=row(lerp(-95.49,eastLimit,i/count)),[d,c]=row(lerp(-95.49,eastLimit,(i+1)/count));
    quad(a,b,c,d)
   }
  }
  const edging=new Batch(),green=new Batch();
  const grass=[0x628044,0x648046,0x648345,0x648043,0x648145,0x638045];
  const point=(x,z,h)=>at(x,centre(x)+z,h);
  const cap=(p,q,high)=>{
   const u=[p[0],p[1]-high,p[2]],v=[q[0],q[1]-high,q[2]];
   edging.quad(p,q,v,u,0x99988c)
  };
  for(const [a,b]of sections){
   const n=Math.ceil((b-a-2*radius)/2.17);
   function outline(r){
    const p=[];
    for(let q of [1,-1]){
     const x=q>0?b-radius:a+radius;
     for(let j=0;j<16;j++){
      const t=j*PI/16;
      p.push([x+q*r*Math.sin(t),-q*r*Math.cos(t)])
     }
     for(let j=0;j<n;j++)p.push([lerp(x,a+b-x,j/n),q*r])
    }
    return p
   }
   const edge=outline(radius),inside=outline(radius-.321),line=outline(radius+.46);
   for(let k=0;k<edge.length;k++){
    const j=(k+1)%edge.length;
    const care=([x,z])=>point(x,z,.244),stripe=([x,z],f)=>point(x,z*f,.09);
    const u=care(edge[k]),v=care(edge[j]),w=care(inside[j]),t=care(inside[k]);
    cap(u,v,.291);edging.quad(u,v,w,t,0xc8c5b7);
    const interp=l=>point(lerp(line[l][0],edge[l][0],.33),lerp(line[l][1],edge[l][1],.33),.09);
    edging.quad(stripe(line[k],1),stripe(line[j],1),interp(j),interp(k),0xedead8);
    const foot=([x,z])=>point(clamp(x,a+radius,b-radius),0,.201);
    const m=foot(inside[j]),n=foot(inside[k]);
    green.tri(t,w,m,grass[k%6]);
    if(Math.abs(m[0]-n[0])>.021)green.tri(t,m,n,grass[k%6])
   }
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.38,polygonOffsetUnits:-2});
  seasonal(mat,'paving');partition(edging.build(mat,false,false),139,512);
  const turf=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  seasonal(turf,'paving');partition(green.build(turf,false,false),139,512)
 }
 function paint(marks){
  if(!D.valley||!aprons.has(D.roads[673]?.[2]))return;
  const bar=(x,z,w,d,a=0,c=0xe8e7da,h=.134)=>groundPatch(marks,x,z,w,d,a,h,c);
  EastLake.markings(bar);Yougu.markings(bar);
  for(let j=-15;j<=15;j++)bar(95.572+j*.986,1975.823,.469,3.433);
  // A thin continuous kerb protects each tactile strip.
  for(let q of [-1,1]){
   const x=q<0?82.071:110.934;
   for(let j=0;j<6;j++)bar(x+q*(.25+j*.634),1973.101,.376,.471,0,0xf0c678,.162)
  }
  // Crossing and stop lines at the break opposite the east promenade
  // leading to the lake. The entrance to the five towers is farther west.
  for(let d of [-1,1]){
   const x=488.932+d*10.79;
   for(let j=-17;j<=17;j++)bar(x-.004*(j+17),centre(x)+j*.991,4.841,.461,.009);
   bar(488.97+d*15.015,centre(x)-d*10.431,.337,10.669,.007);
   for(let j=0;j<3;j++){
    const u=488.97+d*22.425,z=centre(u)-d*(7.417+3.176*j);
    bar(u,z,4.39,.215,.008);
    for(let q of [-1,1])bar(u-1.659*d,z+q*.384,1.827,.237,d*q*.451)
   }
  }
  // At the main entrance the crossing splits at a raised refuge.
  for(let [x,start,end,n]of [[102.339,1977.698,2009.431,33],[143.941,1978.018,1989.285,12],[143.96,1996.954,2009.336,13]]){
   for(let k=0;k<n;k++)bar(x,lerp(start,end,(k+.5)/n),4.064,.481,-.046)
  }
  for(let i=0;i<8;i++)bar(143.466+.0258*i,1989.713+i*.981,4.226,.993,0,i%2?0xbaa894:0xbfae9d,.269);
  for(let j=0;j<7;j++)bar(143.603,1990.166+j*.977,4.147,.028,0,0x917c69,.276);
  bar(147.99,1983.835,.316,12.412);
  bar(97.093,2002.54,.281,12.447);
  for(let i=0;i<8;i++){
   const x=116.99+i*.873;
   bar(x,2014.341-.16*(i-3),.448,3.563,-.163);
   bar(x+11.206,2014.197-.16*(i-3),.448,3.563,-.163)
  }
  for(let q of [-1,1]){
   const z=q<0?1982.389:2003.939;
   for(let k=0;k<3;k++){
    const x=q<0?157.072:88.081,dx=q*2.004,y=z+q*(4.216*(k-1)-.738);
    bar(x,y,4.269,.244);
    for(let a of [-1,1])bar(x+dx*.703,y+a*.359,1.836,.233,-q*a*.45)
   }
   for(let i=0;i<7;i++){
    const x=q<0?151.626+6.458*i:93.017-6.458*i;
    bar(x,centre(x)+q*5.938,3.31,.126,.00543)
   }
  }
 }
 function edge(s){
  const strip=(x,z,u,v,w,col,h)=>WirelessValley.ribbon(s,x-s.x,z-s.z,u-s.x,v-s.z,w,col,h);
  const local=(x,z,h)=>[x-s.x,height(x,z)-s.base+h,z-s.z];
  for(const [a,b]of [[-88,-41],[-30,33],[54,64],[160,166],[184,343],[361,464],[520,881],[924,933]]){
   for(let x=a;x<b;x+=7.49){
    const z=centre(x);
    planted.push([x,z,64+(Math.round(x)+147)%25,1])
   }
  }
  const island=(x,q)=>{
   const z=centre(x),[u,y,v]=local(x,z,.227);
   s.band(u,v,2.427,2.223,y-.061,y+.27,0x506725,27);
   for(let i=0;i<33;i++){
    const a=i*2.399,r=Math.sqrt(i/33)*1.972,dx=u+r*Math.cos(a),dz=v+r*Math.sin(a),h=.974-.077*r*r;
    s.band(dx,dz,.471,.429,y+.148,y+h-.139,i%3?0x63312d:0x7b2639,7);
    s.band(dx,dz,.432,.062,y+h-.139,y+h,i%2?0x99364d:0x91333c,7)
   }
   for(let j=0;j<5;j++){
    const X=x+q*(4.36+j*1.898),[u,b,v]=local(X,centre(X),.201);
    s.band(u,v,1.709,1.63,b-.034,b+.583,0x475b2d,10);
    s.band(u,v,1.63,.055,b+.583,b+.651,0x5d883a,10)
   }
  };
  island(78.123,-1);island(150.457,1);
  for(let [x,u]of [[-87.1,80.54],[110.618,349.118],[362.174,472.04],[504.655,808.91]]){
   // Tactile guide and red path, interrupted at the entrance.
   const n=Math.ceil((u-x)/8.037);
   const curb=t=>t>275?1974.852+(t-275)*.00993:1973.922+(t-90)*.00513;
   for(let j=0;j<n;j++){
    const a=lerp(x,u,j/n),b=lerp(x,u,(j+1)/n);
    for(let [offset,w,c]of [[.394,2.403,0x9f5247],[-.927,.454,0xddac55],[-1.325,.412,0xb59c85]]){
     strip(a,curb(a)+offset,b+.014,curb(b)+offset,w,c,.116)
    }
   }
  }
  for(let i=0;i<21;i++){
   const x=364.77+8.897*i+(i>11?41.725:0);
   if(x>467.5&&x<511)continue;
   const z=1969.83+(x-275)*.00991;
   planted.push([x,z,66+(i*31)%32,1])
  }
  // White stem guards between the pedestrian way and the line of trees.
  for(let q of [-1,1]){
   const end=q<0?12:17;
   for(let j=0;j<end;j++){
    const x=95.57+q*(31.915+8.511*j),z=1970.423+(x-90)*.00562;
    if(q>0&&j<3||q<0&&j<2)continue;
    const [u,y,v]=local(x,z,0);
    planted.push([x,z,84+(j*17)%32,1]);
    s.f.post(...s.v(u,y+.644,v),.155,1.34,0xe2e1cd)
   }
  }
 }
 function covered(x,z){
  if(x>28.755&&x<31.588&&z>1668&&z<1831)return true;
  return (x>891&&x<927&&z>1975&&z<2026)||(x>940&&x<1005&&z>1967&&z<2031)||
   (x>73&&x<160&&z>1970&&z<2018)||(x> -183&&x<28&&z>1745&&z<1757)||(x>68&&x<125&&z>1938&&z<1980)||(x>303&&x<359&&z>1920&&z<1962)||
    (x>145&&x<167&&z>1879&&z<1918)||(x>144&&x<353&&z>1936&&z<1948)
 }
 // In the obliques the lower blades are partly exposed above the
 // irregular crowns. Keep taller trees further out in the same garden.
 function courtHeight(x,z,size){
  if(x>16.8&&x<23.7&&z>1757.6&&z<1832.227)return Math.min(size,65+4*Math.cos(z*1.37));
  if(x<190||x>311||z<1670||z>1922)return size;
  // Lower crowns along the two open cross-bays preserve the
  // south-facing view of the gallery and the flight down the walk.
  const crossing=Math.abs(z-(z>1800?1861.5:1732.5));
  if(crossing<12.35)size=Math.min(size,74+Math.max(0,crossing-8.258)*12.3);
  const south=z>1800,X=south?239.4:248.525;
  const w=x<X?X-x:x>296?309.4-x:99;
  if(w<0||w>44||Math.abs(z-1799)<13.33)return size;
  const cap=(south?59:62)+Math.min(69,1.636*w)+13.36*Math.sin(z*.2834+x);
  return Math.min(size,cap)
 }
 function courtWalk(x,z){
  // Include the overhanging side gallery and its piers, external to the six footprint rings.
  if(x>257.317&&x<312.45&&z>1871.428&&z<1899.821)return true;
  if(x<190||x>291||z<1670||z>1922)return false;
  const south=z>1800,origin=south?1861.5:1732.5,t=Math.abs(z-origin),d=south?55:58.5;
  if(t>d+.381)return false;
  const west=x<257,axis=west?215:south?277:281.136;
  const a=west?193.48:south?262.072:271.616;
  const b=west?(south?236.52:245.645):axis+(south?14.171:10.04);
  if(Math.abs(x-a)<2.092||west&&Math.abs(x-b)<2.092)return true;
  if(x<a-1.624||x>b+1.489||!west&&z>1871&&z<1901)return false;
  return t<2.088||Math.min(Math.abs(t-d*.508),Math.abs(t-d+9.17))<1.635
 }
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 // The two aerials and the view looking east along the bar buildings agree
 // on three pairs and a perpendicular gallery. The last gap is a garden.
 const plans={
  // Fit the red roof title, the eight main bays and the projecting glass
  // corner in the south views. Datum and footprint axes stay in SEU metres.
  'wv-pml':[94.8,1836,90,30,24.36,5,'hall'],
  'wv-forum':[64.152,1858.943,28.542,14.981,15.162,2,'forum'],
  'wv-n1':[99,1621,89,54,47.5,10,'north'],
  'wv-n2':[238,1620,151,54,47.5,10,'north'],
  'wv-n3':[410,1667,76.3,183.25,44.4,12,'residences'],
  'wv-pair0':[414,1823.508,37.12,36.688,98.27,24,'tower'],
  'wv-pair1':[414,1890.492,37.12,36.688,98.27,24,'tower'],
  // Across Mozhou East Road the five glass towers are in two offset ranks.
  'wv-east-0-0':[268,2076,37,36,81.3,19,'centre'],
  'wv-east-0-1':[358,2076,37,36,81.3,19,'centre'],
  'wv-east-0-2':[448,2076,37,36,81.3,19,'centre'],
  'wv-east-1-0':[313,2136,36,35,81.3,19,'centre'],
  'wv-east-1-1':[403,2136,36,35,81.3,19,'centre'],
  'wv-east-1-2':[397,1947,30,17,12,3,'pavilion'],
  'wv-west':[-69,1795,131,67,35.6,7,'vault'],
  'wv-links':[-233,1796,68,66,73.6,17,'ceni'],
  'wv-westhall':[-69,1703,177,53,41,9,'labs'],
  'wv-northwest':[-26,1620,71,49,42.5,10,'glass'],
  'wv-workshop':[-113,1620,74,49,43,10,'glass']
 };
 for(let [i,x]of [181,249,278,319].entries()){
  const g=i===2;
  for(let j=0;j<2;j++){
   // The north centre roof is offset to the east. The gap between
   // the opposing ends contains a separate gallery and six short necks.
   const z=j?1864:1728,u=i===1&&!j?258.125:g&&!j?281.598:x;
   plans['wv-row-'+i+'-'+j]=[u,z,g?(j?22:17.26):19.2,j?105:108,g?.25:19.35,g?0:4,g?'courtGreen':'wing']
  }
 }
 // North of the six bars: the high block behind the fountain opens
 // north. Across the lane the pair of deep bays face south.
 function northOutline(one,w,d){
  const z=d-1.412;
  return one?[[-w,-d],[-15.993,-d],[-15.993,-.416],[15.993,-.416],[15.993,-d],
   [w,-d],[w,z],[-w,z]]:[[-w,-d],[w,-d],[w,z],[46.48,z],[46.48,.261],[14.62,.261],
   [14.62,z],[-14.62,z],[-14.62,.261],[-46.48,.261],[-46.48,z],[-w,z]]
 }
 const details={
  'wv-n3':['悠湖人才公寓','无线谷东侧 悠湖西岸'],
  'wv-pair0':['无线谷东侧 · 双塔','紫金山科技城 悠湖 双塔'],
  'wv-west':['无线谷 · 西侧研发楼','无线谷科技园一期南区 研发实验楼'],
  'wv-links':['CENI 大厦','未来网络研究院 未来网络试验设施 无线谷 CENI大厦'],
  'wv-east-0-1':['未来网络产业创新综合体','秣周东路南侧 未来网络产业创新综合体']
 };
 function prepare(d){
  fixtures.length=0;
  if(d?.k!=='seu'||!d.valley||ready.has(d))return;
  const byID=new Map(d.b.map(b=>[b.id,b]));
  if(!Object.keys(plans).every(id=>byID.has(id)))return;
  ready.add(d);
  // The new flag plinth is south of road 692. Split the footpath around
  // the east end of the plinth, preserving both original endpoints.
  const walk=d.roads[706];
  if(walk?.[0]==='walk'&&walk[2]?.[0]?.[1]===1886&&walk[2].length===2)
   walk[2].splice(1,0,[100.56,1884.542],[100.56,1878.499],[95,1871.036]);
  for(const id of ['wv-northgarden','wv-northgarden2']){
   const b=byID.get(id);
   if(b)Object.assign(b,{k:'garden',h:1.06,l:0,i:0})
  }
  for(const i of [673,674])if(d.roads[i]?.[4]?.startsWith('无线谷'))aprons.add(d.roads[i][2]);
  if(typeof streetData!=='undefined'&&streetData.seu&&!streetData.seu.parking.some(([,z])=>z>1840&&z<1970)){
   streetData.seu.parking.push(...parking)
  }
  for(const [id,[x,z,w,q,h,l,valley]]of Object.entries(plans)){
   const b=byID.get(id);
   Object.assign(b,{x,z,p:[rect(x,z,w,q)],a:w*q,h,l,valley,sourceLabel:'江宁无线谷周边 · 公开实景与楼间关系估算'});
   if(details[id])[b.n,b.alias]=details[id];
   if(valley==='hall'||valley==='forum'){
    b.sourceLabel='紫金山实验室官网相册和南京日报正面照 · 层高、檐口和玻璃厅随照片估算';
    b.sourceUrl='https://www.pmlabs.com.cn/8/list.htm'
   }
   if(valley==='wing')b.sourceLabel='无线谷东区科研楼 · 按西侧、南侧实拍和屋顶相对位置估计';
   if(valley==='tower')b.sourceLabel='悠湖西侧双塔 · 屋顶按俯视轮廓，幕墙分格与高度由照片估计';
   if(valley==='centre')NetworkCentre.prepare(b);
   if(valley==='courtGreen'){b.k='garden';b.i=0}
   if(valley==='ceni'){
    b.p[0]=[[-33.3,-32.8],[11.8,-32.8],[11.8,-12.6],[33,-12.6],[33,32.9],[-13.6,32.9],
     [-13.6,15.4],[-45.6,15.4],[-45.6,-22.6],[-33.3,-22.6]].map(([u,v])=>[x+u,z+v]);
   }
   if(valley==='north')b.p[0]=northOutline(id==='wv-n1',w*.5,q*.5).map(([u,v])=>[x+u,z+v]);
   if(valley==='ceni'||valley==='north'){
    b.a=Math.abs(b.p[0].reduce((sum,[px,pz],i,a)=>{
     const [u,v]=a[(i+1)%a.length];return sum+px*v-u*pz
    },0))*.5
   }
   if(valley==='residences'){
    b.p[0]=[[373.4,1575.4],[445.5,1575.4],[445.5,1597.42],[399,1597.42],[399,1656.9],
     [445.5,1656.9],[445.5,1677.1],[399,1677.1],[399,1736.58],[445.5,1736.58],[445.5,1758.62],[373.4,1758.62]];
    b.sourceLabel='南京悠湖人才公寓 · 设计方实景照片与航拍估算'
   }
  }
  // These skyline placeholders have been replaced with buildings at
  // grade. Retain the remaining neighbourhood footprints and their IDs.
  const replaced=new Set(['glob-1465810','glob-1465822','glob-1465823','glob-1465811']);
  d.backdrop=d.backdrop.filter(([id])=>!replaced.has(id));
  // Only move the estimated strips of lawn and paving, never water/roads.
  for(const [i,x,z,w,q]of [[267,244,1799,172,11.8],[268,244,1923,174,6.7],
    [273,219.443,1728,45,108],[274,215,1864,39,105],[275,281.285,1728,18.286,108],[276,278,1864,25,105],[277,302,1858,7,85]]){
   const a=d.areas[i];
   if(a?.[0]!== (i<269?'square':'grass')||a[1][0].some(([u,v])=>v<1650||u<160))continue;
   a[1]=[rect(x,z,w,q)];a[5]=w*q
  }
  // Planting beds beside the west colonnade, at the ends of the labs
  // and in the gap left for a walkway beside each service road.
  if(d.gardens?.bush){
   const beds=d.gardens.bush;
   for(let [x,z]of [[-168,1740],[-149,1731],[-133,1745],[-88,1737],[-78,1731],
    [-61,1745],[-45,1745],[-31,1736],[-11,1736],[11,1745],[24,1759],
    [-153,1768],[-143,1772],[-142,1814],[-177,1768],[-175,1794],
    [-208,1759],[-175,1716],[-166,1709],[-175,1691]]){
    beds.push([x,z,.037*(x%11),67+Math.abs(Math.round(x))%26])
   }
   for(let u of [181,258.125,319]){
    for(let k of [-1,1])for(let j=0;j<3;j++){
     if(k<0)beds.push([u+k*(1.288+3.047*j),1671.7,.033*j,83+((Math.floor(u)+j*3)%19)])
    }
   }
   for(let q of [-1,1]){
    for(let i=0;i<10;i++)beds.push([94.8+q*(35.514+.284*Math.cos(i)),1888.113+2.788*i,1.52,73+i%4*7]);
    for(let j=0;j<4;j++)beds.push([94.8+q*(21.3+5.209*j),1927.461,.008,79+j*4])
   }
   // Low planting at the glass lobby, staggered behind the parking
   // aprons, and short hedges at the inner court corners. Keep through
   // paths to all six ground-floor openings unobstructed.
   const annex=d.gardens.eastBeds=[];
   for(let j=0;j<46;j++)annex.push([172.255+j*3.812,1961.365+.269*Math.cos(j*3),.022,81+j*9%27]);
   for(let z of [1732.5,1861.5])for(let q of [-1,1]){
    for(let x of [199.685,229.635,266.673,301.735,335.37]){
     for(let j=0;j<9;j++){
      const v=9.274+j*4.039;
      if(Math.abs(v-29.1)<4.218||x>263&&x<313&&q===1&&z>1800&&v<40.384)continue;
      annex.push([x+(z<1800?(x===266.673?7.823:x===229.635?7.955:0):0)+.551*Math.cos(j*1.71+q),z+q*v,1.558,83+(j*7%26)])
     }
    }
   }
   for(let i=0;i<29;i++){
    const v=1784.457+i*4.414;
    if(Math.abs(v-1822)<9.318||Math.abs(v-1890)<9.312)continue;
    annex.push([370.838+.934*Math.cos(i),v,1.577,92+i*7%18])
   }
  }
  d.trees=d.trees.filter(([x,z])=>{
   if(x>50&&x<320&&z>1586&&z<1662)return false;
   if(x>361&&x<555&&z>1556&&z<1902)return false;
   if(x> -96&&x<349&&z>1969&&z<1977.413+(x-98)*.00547)return false;
   if(x>79&&x<153&&z>1975&&z<2018)return false;
   if(z<1556||z>2170||x< -280||x>490)return true;
   if(x> -184&&x<28&&z>1727&&z<1764)return false;
   if(x> -290&&x< -218&&z>1757&&z<1835)return false;
   if(x>147&&x<344&&z>1668&&z<1929)return false;
   if(x>60&&x<136&&z>1653&&z<1718)return false;
   if(x>148&&x<360&&z>1940&&z<1963)return false;
   return !Object.values(plans).some(([u,v,w,q])=>Math.abs(x-u)<w/2+1.36&&Math.abs(z-v)<q/2+1.36)
  })
 }
 // Two translucent, planted enclosures on the northwest approach to
 // CENI. Model their visible outline only; allow walking beneath the eaves.
 function garden(k,cycles){
  if(!D.valley||!D.b.some(b=>b.id==='wv-links'))return;
  const s=k.site(-209,1716),hedges=new SEUHedges(),steel=new Batch(),glass=new Batch();
  s.floor=(x,z)=>k.y(s,x,z);
  const bed=(x,z,...rest)=>hedges.bed(s,x-s.x,z-s.z,...rest);
  const shrub=(x,z,...rest)=>hedges.ball(s,x-s.x,z-s.z,...rest);
  const pave=(x,z,w,d,c=0xdad8ce,y=.088)=>k.pavement(s,x-s.x,z-s.z,w,d,c,y);
  function cover(x,z,a,l,w,n){
   const g=k.site(x,z,a),Y=2.947,frame=0x849a9b,lip=0x718584;
   const point=(u,v)=>[u,Y+.228*(1-4*v*v/(w*w)),v];
   const beam=(p,q,r)=>brace(g,p,q,r,frame,5,steel);
   const shape=(x,z,w,d,b,h)=>addShape(rectangle(x,z,w,d).map(p=>g.pt(...p)),b+g.base,h+g.base);
   shape(0,0,l,w,Y-.186,Y+.278);
   k.pavement(g,0,0,l+.377,w+.481,0xadaea6,.084);
   k.shadow.add(g,0,0,l,w,.652,.688);
   for(let j=0;j<=n;j++){
    const u=l*(j/n-.5);
    for(let t=0;t<4;t++){
     const a=w*(t/4-.5),b=a+w/4;
     beam(point(u,a),point(u,b),.058);
     if(j===n)continue;
     const p=(x,z)=>g.v(...point(x,z));
     glass.quad(p(u,a),p(u,b),p(u+l/n,b),p(u+l/n,a),
      [0x9ac6c2,0x83b4b3,0x9ac1bd,0x92bfba,0x9bbec1][(7*j+3*t)%5])
    }
    if(j%2!==0)continue;
    const col=u===l*.5?u-.179:j===0?u+.179:u;
    g.box(col,Y-.127,0,.138,.127,w,lip);
    for(let q of [-1,1]){
     const v=q*(w/2-.192);
     g.box(col,1.113,v,.152,3.655,.147,lip);
     shape(col,v,.152,.147,-.562,Y);
     beam([col,2.113,v],[col,2.805,v-q*.828],.056)
    }
   }
   for(let i=-2;i<=2;i++){
    const v=w*i/4;
    g.box(0,point(0,v)[1]-.03,v,l+.14,Math.abs(i)===2?.181:.078,.111,frame)
   }
  }
  // Sight lines from the raised wing look down across the cycle row.
  // Keep a continuous clear walk from the north lane to the south kerb.
  pave(-228.737,1717.989,14.041,65.234);
  for(let q of [-1,1])pave(-228.737+q*6.674,1718.038,.74,65.209,0xabaea8,.098);
  pave(-206.778,1689.531,29.877,8.324,0xe2ded4,.092);
  pave(-216.373,1744.812,10.673,2.647,0xd4d6d2);
  pave(-199.215,1745.052,14.311,2.419,0xd4d6d2);
  pave(-196.596,1718.434,3.238,50.818,0xe3e0cf,.087);
  for(let i=0;i<=5;i++)pave(-213.014+3.146*i,1689.485,.312,8.243,0xb8b6b1,.104);
  pave(-209,1718.518,2.987,49.646,0xc8cbc0,.081);
  pave(-209,1746.936,3.536,7.214,0xdad8ce,.087);
  cover(-210.823,1679.61,0,27.581,6.901,12);
  cover(-209,1718.166,PI/2,38.764,6.622,16);
  cover(-209,1747.105,PI/2,5.137,4.317,2);
  for(let q of [-1,1]){
   bed(-209+q*4.576,1718.901,1.696,37.966,.829,0x637f3a);
   bed(-209+q*5.83,1719.393,.816,31.243,.458,0x67413a)
  }
  bed(-209,1695.442,26.922,1.725,.678,0x83a24a);
  bed(-201.007,1717.298,1.617,34.754,.733,0x638033);
  bed(-210.792,1683.997,27.91,1.02,.617,0x839e4e);
  for(let z of [1698.06,1738.778]){
   for(let q of [-1,1])shrub(-209+q*5.917,z,1.528,1.675,0x89a24a)
  }
  for(let j=0;j<6;j++)shrub(-200.923,1701.481+j*7.407,1.186,.978+.172*(j%3),j%3===1?0x794048:0x869a48);
  const row=(x,z,n)=>NortheastGate.cycleRow(k,s,cycles,x-s.x,z-s.z,n,PI/2);
  row(-224.442,1716.625,14);row(-224.442,1731.725,19);row(-232.976,1734.772,16);
  // A break at each cross path leaves the paired tree walks open.
  for(let x of [-179.083,-158.064]){
   for(let z of [1773.348,1812.666])bed(x,z,1.684,23.771,.484,0x6e913e)
  }
  for(let x of [-170.651,-150.901])bed(x,1791.991,13.726,1.162,.48,0x82a14c);
  for(let x of [-154.795,-128.596,-77.437,-31.584,-6.475,14.923])bed(x,1737.718,9.76,.875,.492,0x769338);
  bed(-280.194,1792.443,1.715,34.955,.497,0x536c35);
  for(let x of [-272.44,-254.284]){
   bed(x,1813.166,11.345,1.039,.506,0x648843);
   bed(x,1827.652,10.166,2.476,.554,0x6c8740);
   for(let q of [-1,1])shrub(x+q*4.139,1827.198,1.083,.846,0x8b9f43)
  }
  for(let x of [-239.702,-208.159]){
   bed(x,1830.476,11.374,1.885,.426,0x6b8936);
   for(let q of [-1,1])shrub(x+q*4.139,1830.301,.959,.893,0x88a347)
  }
  // Leave the dark, recessed A1 doorway reachable through a break
  // in the clipped shrubs. Whitewashed young trees flank the stone wall.
  for(let u of [181,249,319]){
   for(const [du,g,h] of [[-8.735,1.307,1.489],[-2.369,1.084,1.684],[-.333,1.198,1.528],[1.71,1.075,1.476],[7.666,1.266,1.63],[9.242,.833,1.264]])
    shrub(u+du,1918.713,g,h,u===249?0x7b913c:0x889b3e);
   for(let dx of [3.833,5.72])planted.push([u+dx,1918.864,u===319?32+dx:44+(u%10),1,undefined,true]);
   if(u===319)for(const [du,g,h]of [[-1.15,1.245,1.385],[.717,1.136,1.411],[2.77,1.224,1.678],[5.351,1.229,1.432]]){
    shrub(u+du,1919.514,g,h,0x778d37)
   }
   pave(u-5.821,1919.62,3.24,7.226,0xbbb3a2);
   for(const [x,w]of [[-9.164,3.341],[3.639,15.621]]){
    pave(u+x,1918.982,w,3.819,0x83a451,.119);
    pave(u+x,1920.958,w+.201,.156,0xaca899,.149);
    for(const q of [-1,1])pave(u+x+q*(w*.5+.064),1919.027,.116,3.932,0xc5b9a6,.146)
   }
  }
  hedges.finish();
  const frame=steel.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
  frame.name='CENI · courtyard beams';partition(frame,121,410);
  const pane=glass.build(new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,
   specular:0xc6d9dd,shininess:44,transparent:true,opacity:.795,depthWrite:false}),false,false);
  pane.name='CENI · translucent courtyard roofs';partition(pane,121,537)
 }
 return {prepare,garden,researchAxis,researchBends,courtHeight,courtWalk,northOutline,parking,parkingLane,shade,labRow,eastX,apron,atEntry,driveway,covered,fixtures,avenue,span,junction,paint,edge}
})();
