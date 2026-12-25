'use strict';
// Adjacent city district. Keep the campus boundary intact. These volumes are
// intentionally schematic. The connector has a drive-through lower level.
const WirelessValley={
 model(s){
  const b=s.b,h=b.h,form=b.valley;
  const ps=b.p[0].map(([x,z])=>[x-s.x,z-s.z]);
  const gray=0xa4aaad,silver=0xdce1df,navy=0x476c7c;
  const tower=['tower','glass','north'].includes(form),glazed=tower||form==='forum'||form==='hall';
  const dx=Math.max(...ps.map(p=>p[0])),dz=Math.max(...ps.map(p=>p[1]));
  s.mass(ps,-4,4,0,0x868c8c,null);
  s.mass(ps,0,h,b.l,glazed?0xd2ecff:0xdcd9d2,gray,glazed?2:4);
  if(form==='hall'){
   for(let side of [-1,1]){
    const x=side>0?37.7:-34;
    s.box(x,h/2,15.25,side>0?14.5:22,h,.45,silver);
    for(let r=0;r<4;r++)for(let j=-2;j<3;j++)s.box(x+j*2.45,r*4+6.6,15.52,1.05,2.75,.12,0x3c5460)
   }
   s.box(0,h-.63,15.36,90,1.46,.67,silver);
   s.box(-11.6,10,15.22,5,20,.73,gray);
   s.box(7,3.3,15.36,45,1.07,.8,silver);
   s.box(0,5.45,18.2,12,.43,7.1,0x6c7477);
   for(let side of [-1,1])s.post(side*5,2.6,20.8,.22,5.3,silver);
   s.sign('紫 金 山 实 验 室',0,h+1.73,15.61,21.5,3.8,'#d82434');
   s.sign('中国无线谷',37.3,h-1,15.74,12.4,1.88,'#b71925');
   s.sign('中 国 · 江 宁 无 线 谷',0,1.56,124.9,12,1.57,'#e1e7d9');
   s.box(0,1,124.24,13.36,2.15,1.19,0x556058);
   s.box(0,.22,124.19,14.5,.45,1.84,0xadae9f);
   const y=height(s.x,1900)-s.base;
   s.box(0,y+.066,66,7.56,.15,32,0x27717c);
   for(let side of [-1,1]){
    s.box(side*3.91,y+.112,66,.31,.25,32.5,0x334147);
    s.box(0,y+.112,66+side*16.1,7.88,.25,.33,0x334147)
   }
   s.box(0,9.7,-17,5,3,4.4,silver);
   s.box(123,9.7,-30,162.5,3.4,5,navy);
   s.box(123,11.53,-30,163,.48,5.2,silver);
   for(let j=0;j<9;j++)s.post(57+j*12.75,3.9,-30,.29,8,0xc4c9ca)
  }else if(tower){
   for(let side of [-1,1]){
    for(let x=-dx+.5;x<dx;x+=form==='north'?4.45:7.25){
     if(form==='north'&&Math.abs(x)<dx*.28)continue;
     s.box(x,h/2,side*(dz+.19),form==='north'?1.53:.33,h+.54,.72,form==='north'?silver:navy)
    }
    for(let z=-dz+.45;z<dz;z+=6.2)s.box(side*(dx+.13),h/2,z,.45,h,.36,navy)
   }
   s.box(0,h+.77,0,dx,.99,dz*.74,0x737c81)
  }else if(form==='forum'){
   for(let x=-dx;x<=dx;x+=2.5)s.box(x,6.5,dz+.2,.15,13,.37,0x58818a);
   s.box(0,h+.08,0,34.38,.45,16.25,silver)
  }else if(form==='wing'){
   for(let x of [-dx,dx])for(let j=1;j<=b.l;j++)s.box(x,j*h/b.l-.47,0,1.2,1.12,2*dz+.2,silver)
  }
 },
 lift(d,L,p){
  const [m,a,b]=p;
  const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  return .105+m*(a>0?ease(d/a):a<0?ease((L-d)/a+1):1)*(b>0?ease((L-d)/b):b<0?ease(d/b+1):1)
 }
};
