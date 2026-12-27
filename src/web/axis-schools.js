'use strict';
// Central Avenue, looking from the old seal towards the library. The two
// courts are paired in plan. The curtain-wall bay belongs to the inside
// corner of each complex, with a square pavilion above the stairwell.
const AxisSchools=(()=>{
 const snow=0xf2f1e9,fog=0xe7e7df,limestone=0xdcded9,gray=0xabb3b1,black=0x414d53;
 const tile=0x345574,trim=0x9aabb1,glass=0x93b4c3;
 const defs={
  299961597:[1,false,102.83,-268.64,'电子电工实验楼'],
  299961609:[-1,false,-99.69,-272.7,'软件楼'],
  299961621:[1,true,98.76,-314.28,'金智楼'],
  299961623:[-1,true,-89.49,-314.35,'计算机楼']
 };
 function rows(s,x,z,u,v,y,t,n,m,col){
  s.walls[2].quad(s.v(x,y,z),s.v(u,y,v),s.v(u,t,v),s.v(x,t,z),col,n*.25,m*.25,s.i)
 }
 function eave(s,w,d,lo,rise,hip){
  const b=Nantah.facade(s);
  const A=rectangle(0,0,w+.41,d+.41),B=rectangle(0,0,w,d),C=rectangle(0,0,Math.max(.39,w-2*hip),.31);
  s.belt(A,A,lo-.292,lo-.131,trim);s.belt(A,A,lo-.131,lo,snow);
  s.belt(B,C,lo,lo+rise,tile);s.cap(C,lo+rise,snow);s.cap(A,lo-.301,fog);
  recordPrism(s,A,lo-.332,lo+.056);recordPrism(s,C,lo-.06,lo+rise);
  // A row of standing seams on each long facet, and hip caps.
  for(let j=0;j<4;j++){
   let a=B[j],h=C[j],k=B[(j+1)%4],l=C[(j+1)%4];
   brace(s,[a[0],lo+.021,a[1]],[h[0],lo+rise+.032,h[1]],.089,0x3d5670,5);
   const left=j%2?0:Math.round(Math.max(0,w-2*hip)/1.331);
   for(let i=0;i<left;i++){
    const x=lerp(h[0],l[0],(i+.5)/left);
    brace(s,[x,lo+.003,a[1]],[x,lo+rise,h[1]],.021,0x63819b,4)
   }
   for(let u of [.076,.11]){
    const y=lo+rise*u;
    s.tops.quad(s.v(lerp(a[0],h[0],u),y-.038,lerp(a[1],h[1],u)),s.v(lerp(k[0],l[0],u),y-.038,lerp(k[1],l[1],u)),s.v(lerp(k[0],l[0],u),y+.053,lerp(k[1],l[1],u)),s.v(lerp(a[0],h[0],u),y+.053,lerp(a[1],h[1],u)),0x4d6882,1,1,s.i)
   }
  }
  b(0,lo+rise+.031,0,C[1][0]*2+.156,.136,.32,0x405a73)
 }
 function shade(p,span,z,lo,hi,n,m,bronze=black){
  const b=Nantah.facade(p);
  rows(p,-span/2,z,span/2,z,lo,hi,n,m,0xc5dce5);
  for(let j=0;j<=n;j++)b((j/n-.5)*span,(lo+hi)/2,z+.062,.096,hi-lo,.129,bronze);
  for(let i=0;i<=m;i++){
   let y=lerp(lo,hi,i/m);
   b(0,y,z+.062,span+.054,.104,.181,bronze);
   if(i<m)b(0,y+(hi-lo)/m*.711,z+.062,span,.061,.136,bronze)
  }
 }
 // Long south and north elevations. Deep windows sit behind the pale
 // piers, with a low continuous strip of glazing under the blue metal eave.
 function bays(p,l,z,n,h,show=true,entry=false){
  const b=Nantah.facade(p),e=.48,w=l-2*e,s=w/n,step=(h-3.32)/4;
  rows(p,-w/2,z,w/2,z,.378,h-3.12,n,4,0xabbec8);
  rows(p,-w/2,z,w/2,z,h-3.16,h-.12,n*1.61,1,0xc2d5e1);
  for(let i=0;i<=4;i++){
   const y=.24+i*step;
   b(0,y+.226,z+.132,l,i===4?.82:1.235,.393,fog);
   if(i<4)b(0,y+.862,z+.252,l,.097,.39,gray)
  }
  b(0,.142,z+.102,l,.559,.632,0x9c9e9b);
  b(0,h-3.125,z+.182,l,.463,.706,limestone);
  b(0,h-.189,z+.322,l+.87,.251,1.049,snow);
  for(let j=0;j<=n;j++){
   let a=-w*.5+j*s,narrow=j===0||j===n;
   let t=narrow?.812:show?1.28:.76;
   b(a,h*.407,z+.27,t,h-3.116,.649,limestone);
   b(a,h-1.661,z+.142,narrow?.671:.392,3.056,.562,fog);
   if(show&&j<n){
    const x=a+s*.5;
    b(x,h-1.642,z+.04,.113,2.942,.244,black);
    b(x,(h-3.08)*.5,z+.039,.073,h-3.686,.121,0x43484b);
    for(let k=0;k<4;k++){
     let y=.18+k*step;
     b(x,y+2.616,z+.068,s-.49,.075,.108,0x343b3b);
     b(x,y+1.09,z+.26,s-1.13,.119,.329,0xc2beba)
    }
   }
  }
  if(entry){
   const width=s*2.11;
   b(0,2.84,z+.451,width,5.28,.99,limestone);
   shade(setAxis(p,0,z+.974),width-.811,.036,.8,4.684,5,1);
   b(0,3.92,z+1.769,width+.233,.215,3.52,0xafbfc5);
   for(let i of [-1,1]){
    b((width*.5-.532)*i,2.037,z+3.21,.166,3.781,.169,gray);
    b(i*.191,1.81,z+1.161,.041,.882,.08,snow)
   }
  }
 }
 function ridge(s,x,z,w,d,h,tall){
  const p=setAxis(s,x,z);p.base=s.base;
  p.block(0,0,w,d,-2.01,h+2.01,0,limestone,gray);
  const n=Math.max(8,Math.round(w/4.79));
  for(let j=0;j<4;j++){
   const end=!!(j%2),l=end?d:w;
   const q=setAxis(p,0,0,j*PI*.5);q.base=s.base;
   bays(q,l,(end?w:d)*.5+.032,end?4:n,h,!end&&j===(tall?2:0),!end&&j===(tall?0:2))
  }
  eave(p,w+2.108,d+2.193,h+.061,2.755,8.68)
 }
 function tower(p){
  const a=Nantah.facade(p);
  p.block(0,0,8.794,8.784,-1.74,25.722,0,limestone,gray);
  p.block(0,0,8.232,8.224,23.94,3.019,0,black,gray);
  for(let j=0;j<4;j++){
   const q=setAxis(p,0,0,j*PI*.5);q.base=p.base;
   shade(q,4.833,4.439,1.38,19.381,3,5);
   shade(q,3.899,4.426,20.247,22.779,3,1);
   shade(q,8.118,4.143,24.014,26.934,8,1);
   const f=Nantah.facade(q);
   for(let g of [-1,1])f(g*2.486,10.567,4.437,.102,18.2,.138,0xc6c7bb)
  }
  for(let [w,h,y,c] of [[9.327,.387,23.461,snow],[9.698,.201,23.666,trim],[8.922,.324,23.902,snow],[10.91,.211,26.86,0x8e9e9d]]){
   a(0,y,0,w,h,w,c)
  }
  eave(p,11.143,11.143,27.112,2.546,5.521)
 }
 function plaque(p,name){
  const ctx=canvas(162,180*name.length);
  [...name].forEach((ch,k)=>{
   const fx=86+180*k;
   StoneNames.letter(ctx,ch,83,fx+4,136,142,'#553020','#341f15',2);
   StoneNames.letter(ctx,ch,80,fx,136,142,'#cf973d','#fcda89',1)
  });
  const o=mesh(new T.PlaneGeometry(1.143,1.27*name.length),new T.MeshBasicMaterial({map:texture(ctx),alphaTest:.29}),false,true);
  o.position.set(...p.v(0,14.38,0));o.rotation.y=-p.angle
 }
 function longLink(s,i,name){
  const z=-294.37,x=i*68.189,d=34.873;
  const p=setAxis(s,x,z,i*PI*.5);p.base=s.base;
  p.block(0,0,d,6.664,5.18,14,0,gray,trim);
  p.cap(rectangle(0,0,d,6.664),5.149,0xb5b0ad);
  lobbyScreen(p);
  function lobbyScreen(q){
   const b=Nantah.facade(q);
   for(let j of [0,1]){
    const f=setAxis(q,0,0,j*PI);f.base=q.base;
    shade(f,d-.14,3.383,5.477,18.976,20,4);
    b(0,5.208,(j?1:-1)*3.23,d,.421,1.169,snow);
    b(0,19.053,(j?1:-1)*3.23,d,.396,1.68,snow)
   }
   for(let l of [-10.221,10.11]){
    for(let u of [-2.163,2.163]){
     q.box(l,1.873,u,.694,6.69,.701,limestone);
     b(l,5.014,u,.836,.443,.844,fog)
    }
    b(l,4.878,0,.923,.563,6.32,limestone)
   }
   b(0,19.427,0,d+.55,.355,8.371,snow);
   b(0,19.841,0,d,.48,7.517,gray);
   for(let k=0;k<5;k++)b(-6.441+3.21*k,5.077,0,.152,.036,2.463,0xf5ebcd)
  }
  const stair=setAxis(s,i*65.963,-308.199);stair.base=s.base;tower(stair);
  const pier=setAxis(s,i*66.265,-319.474,i*PI/2);pier.base=s.base;
  pier.block(0,0,13.956,8.794,-1.58,22.12,0,limestone,snow);
  const plate=setAxis(pier,0,4.508);plate.base=s.base;
  plaque(plate,name);
  const b=Nantah.facade(pier);
  for(let x of [-6.986,6.986])b(x,10.6,4.405,.132,19.14,.112,gray);
  b(0,19.797,4.411,13.98,.117,.191,gray);
  b(0,1.029,4.431,13.962,.243,.293,0xb9b9ae);
  eave(pier,15.359,11.231,20.647,1.957,5.193)
 }
 function build(s){
  const conf=defs[s.b.id];if(!conf)return false;
  const [side,rear,,,title]=conf;
  // Register each quarter separately so walking collision and selection
  // still follow the actual building IDs across the central courtyard.
  s.x=-99.1;s.z=659.9;
  const center=side===1?101.9:97.73,lo=side===1?-.214:1.393;
  s.base=lo;
  if(rear){
   ridge(s,side*(center+1.821),-316.082,side===1?72.22:68.34,20.633,20.73,true);
   longLink(s,side,title)
  }else{
   const z=side===1?-268.62:-271.24,deep=side===1?20.982:19.261;
   const width=side===1?69.012:67.86;
   ridge(s,side*center,z,width,deep,20.26,false);
   const sideWindow=setAxis(s,side*(center-width*.5-.03),z,side*PI/2);
   sideWindow.base=lo;
   const b=Nantah.facade(sideWindow);
   b(-2.693*side,9.179,.714,deep*.753,18.18,.61,fog);
   const q=setAxis(sideWindow,-3.451*side,1.095);q.base=lo;
   shade(q,11.726,.05,1.034,16.731,7,5);
   const q2=setAxis(sideWindow,5.987*side,1.124);q2.base=lo;
   plaque(q2,title);
   const volume=setAxis(s,side*(center+width*.5-5.464),z+1.17);
   volume.base=lo;
   const l=Nantah.facade(volume);
   shade(volume,8.47,deep*.5+.023,1.196,19.697,6,6);
   l(0,19.781,deep*.5+.413,9.14,.457,1.41,snow);
   for(const t of [-1,1])l(t*4.32,10.2,deep*.5+.172,.417,19.549,.884,fog)
  }
  s.b.h=rear?29.661:23.142;s.b.y=lo+s.b.h;
  s.b.method='轮廓依据地图，坡屋顶、角楼和窗格参照校园实拍估计。';
  s.b.sourceUrl=rear?'https://seuef.seu.edu.cn/1005/list.htm':'https://seuaa.seu.edu.cn/2023/1228/c51495a477424/page.psp';
  return true
 }
 function clear(x,z){
  if(D.k!=='seu'||z<282||z>496||x< -275||x>50)return false;
  const u=Math.abs(.9980786*(x+99.1)-.06196*(z-659.9)),v=.06196*(x+99.1)+.9980786*(z-659.9);
  if(u>30&&u<45&&v< -304&&v> -323&&x> -108)return true;
  return (u>44&&u<146&&v< -207&&v> -343)||(u<129&&u>59&&v< -192&&v> -222)
 }
 function garden(k,gate){
  const g=k.garden;
  for(let side of [-1,1]){
   let x=side*102.326,z=side>0?-292.581:-294.119;
   k.pavement(gate,side*77.297,z,70.272,4.967,0xe4dfd4,.085,1.745);
   k.pavement(gate,x,z,11.732,23.413,0xd8d5cd,.091,2.023);
   k.pavement(gate,side*54.432,-298.331,3.721,70.118,0xddd9cc,.069,1.95);
   k.pavement(gate,side*80,-336.639,69.062,3.23,0xd4d3c8,.067);
   for(let t of [-1,1]){
    g.bed(gate,side*82.75,z+4.615*t,17.74,2.178,.71,'hedge',[0x558438,0x637827]);
    g.bed(gate,side*98.41,z+6.962*t,1.227,6.642,.346,'bloom',[0xfceed8,0xe9a669])
   }
   for(let j=0;j<7;j++){
    const u=(57.77+j*12.272)*side,v=side>0?-251.717:-254.78;
    g.bed(gate,u,v,11.64,2.115,.836,'hedge',j%2?[0x639936,0x579232]:[0x457533,0x4a763d]);
    g.bed(gate,u,-330.391,11.671,1.117,.777,'hedge',0x528135);
    if(j===0||j===5)k.lamp(gate,u,v+1.938,4.211)
   }
   for(let z of [-274.9,-286.19,-303.73,-319.82,-334.21]){
    g.bed(gate,side*58.74,z,3.631,9.17,.593,'hedge',z< -311?0x994754:0x518237)
   }
   for(let u of [78.81,86.97,112.932,121.615]){
    k.bench(gate,u*side,z+2.326,PI,0x9f6345);
    k.bench(gate,u*side,z-2.326,0,0x9f6345)
   }
   for(let i=0;i<6;i++)g.bed(gate,side*(56.203+12.86*i),-243.053,12.22,2.687,.756,'hedge',i%2?0x769a31:0x778d41);
   let shrub=[];
   for(let i=0;i<17;i++)for(let [w,z,s]of [[68,-253,3.3],[69,-331,2.71],[60.61,-237,2.04]]){
    const u=(w+i*4.1)*side,[x,y,h]=gate.v(u,k.y(gate,u,z),z);
    const size=s*(.81+.12*Math.cos(i*3.837+z));
    shrub.push([x,y+.932*size,h,size,size*.792,size*.89,[0x487430,0x537b33,0x507b40][i%3],i])
   }
   Understory.row(shrub,{max:361,span:166})
  }
 }
 return {build,clear,garden,defs}
})();
