'use strict';
// The mapped rectangle includes the terrace. SEU's inauguration report
// gives 100 m² and 12.5 m for the pavilion. The reveals, ornament and
// stair dimensions below are estimates from photographs, in metres.
const Zhishan=(()=>{
 const slab=.766,ivory=0xf1eee8,ash=0xe4e0d9,base=0xd5d1cb,edge=0xc2bbb0,joint=0xaba499;
 const walnut=0x854626,umber=0x61371f,copper=0x7e5036;
 const face=(s,q)=>setAxis(s,0,0,q*PI/2);
 const trim=(s,x,y,z,w,h,d,c)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle);
 const quad=(s,a,b,c,d,color)=>s.tops.quad(s.v(...a),s.v(...b),s.v(...c),s.v(...d),color,1,1,s.i);
 function stairs(t,axial,north){
  const start=5.53,run=.418,end=start+run*5;
  const bottom=height(...t.pt(0,end))-t.base+.022;
  // Two separate flights flank the inclined inscription. Climbing the
  // stone text panel itself is intentionally excluded from the walk mesh.
  const w=axial?2.898:9.93,gap=2.068,x0=gap+w/2;
  for(const x of axial?[-x0,x0]:[0]){
   recordStairs(t,x,start+run/2,w,slab,5,run,.253,bottom);
   for(let i=0;i<5;i++){
    const y=lerp(slab,bottom,i/5),z=start+run*(i+.5);
    t.box(x,(y-1.03)/2,z,w,y+1.03,run+.003,i%2?0xdeddd7:0xe5e3dd);
    trim(t,x,y-.022,z+run/2+.009,w,.044,.029,ivory);
    trim(t,x,y-.063,z+run/2+.005,w,.021,.021,0xa7a49f)
   }
  }
  if(!axial)return;
  const y0=slab+.253,y1=bottom+.121,a=start-.063,b=end+.28;
  const p=(x,z,y)=>[x*gap,y,z];
  for(const s of [-1,1])quad(t,p(s,a,-.57),p(s,a,y0),p(s,b,y1),p(s,b,-.57),base);
  for(const [z,y] of [[a,y0],[b,y1]])quad(t,p(-1,z,-.57),p(-1,z,y),p(1,z,y),p(1,z,-.57),base);
  quad(t,p(-1,a,y0),p(1,a,y0),p(1,b,y1),p(-1,b,y1),ash);
  recordPrism(t,rectangle(0,(a+b)/2,gap*2,b-a),-.6,y0);
  const c=canvas(768,448);
  c.fillStyle='#967023';c.textAlign='center';c.textBaseline='middle';
  c.shadowColor='#665228';c.shadowBlur=2;c.shadowOffsetY=3;
  c.font='bold '+(north?54:181)+'px KaiTi, STKaiti, "Microsoft YaHei UI", sans-serif';
  if(north){
   // Suggest the layout of engraved columns without inventing a transcript.
   c.fillText('至善亭记',386,59);
   c.shadowBlur=0;c.shadowOffsetY=0;
   for(let i=0;i<32;i++)for(let j=0;j<17+(i%4);j++){
    const x=716-i*21.326,y=108+j*14.91;
    c.fillStyle=(i+j)%3?'#ae8a46aa':'#af904e99';
    c.fillRect(x-4,y,9,1.96);c.fillRect(x-3,y+4,7.3,1.4);c.fillRect(x-5,y+8,9.8,1.6);
    c.fillRect(x-2+(i*j%6),y,1.45,10)
   }
  }else{
   for(let i=0;i<3;i++){
    c.fillStyle='#92631d';c.fillText('至善亭'[i],153+231*i,230);
    c.shadowOffsetY=0;c.fillStyle='#e4b648';c.fillText('至善亭'[i],150+231*i,227,190)
   }
  }
  const o=mesh(new T.PlaneGeometry(4.12,Math.hypot(b-a,y0-y1)),new T.MeshLambertMaterial({map:texture(c),transparent:true,depthWrite:false}),false,true);
  o.rotation.order='YXZ';o.rotation.y=-t.angle;o.rotation.x=-Math.atan2(b-a,y0-y1);
  o.position.set(...t.v(0,(y0+y1)/2+.012,(a+b)/2+.008))
 }
 function terrace(s){
  deckSlab(s,0,0,11.082,11.082,slab,1.721,ash);
  for(const q of [-1,1]){
   for(let j=1;j<=5;j++){
    trim(s,q*j*.971,slab+.023,0,.018,.005,10.98,edge);
    trim(s,0,slab+.023,q*j*.971,10.98,.005,.018,edge)
   }
   for(const r of [-1,1]){
    s.box(q*5.149,.264,r*5.149,2.246,2.379,2.246,ash);
    s.box(q*5.149,1.454,r*5.149,2.282,.062,2.282,ivory);
    s.box(q*5.149,.779,r*5.149,2.284,.021,2.284,edge)
   }
  }
  for(let j=0;j<4;j++){
   const t=face(s,j);stairs(t,j%2===0,j===2);
   for(const q of [-1,1]){
    // Corner wings stop before the open ends of the cruciform apron.
    const l=4.947,r=5.916,a=6.038,b=7.979,lo=height(...t.pt(q*5.38,b))-t.base+.362;
    quad(t,[q*l,1.082,a],[q*r,1.082,a],[q*r,lo,b],[q*l,lo,b],ivory);
    for(const u of [q*l,q*r])quad(t,[u,1.082,a],[u,-.726,a],[u,-.726,b],[u,lo,b],base);
    quad(t,[q*l,-.721,b],[q*r,-.721,b],[q*r,lo,b],[q*l,lo,b],base);
    recordPrism(t,rectangle(q*5.431,(a+b)/2,r-l,b-a),-.721,1.062)
   }
  }
 }
 // Three setbacks follow the same pointed opening around all four sides.
 // The last return connects to the pale underside of the octagonal well.
 function portal(t,axial,badge){
  const front=5.016,hi=12.278;
  const vs=[[2.73,8.735,10.274,front],[2.73,8.735,10.274,4.699],
   [2.45,8.558,9.939,4.699],[2.45,8.558,9.939,4.37],
   [2.17,8.381,9.604,4.37],[2.17,8.381,9.604,4.04],
   [1.915,8.221,9.31,4.04],[1.915,8.221,9.31,3.013]];
  for(const q of [-1,1]){
   for(let i=0;i<vs.length-1;i++){
    const [x,a,b,z]=vs[i],[u,c,d,w]=vs[i+1],col=i%2?ivory:i===6?0xded7cc:0xd1cabd;
    quad(t,[q*x,slab,z],[q*x,a,z],[q*u,c,w],[q*u,slab,w],col);
    quad(t,[q*x,a,z],[0,b,z],[0,d,w],[q*u,c,w],col);
    if(i%2===0){
     const thick=3.872-x;
     t.box(q*(x+thick/2),4.366,(z+w)/2,thick-.008,7.191,z-w-.009,ash)
    }
   }
   const x=q*2.73,U=q*4.082;
   quad(t,[0,10.274,front],[x,8.735,front],[x,hi,front],[0,hi,front],ivory);
   quad(t,[x,slab,front],[U,slab,front],[U,hi,front],[x,hi,front],ivory);
   quad(t,[q*1.915,8.221,3.013],[0,9.31,3.013],[0,9.68,3.013],[q*1.915,9.68,3.013],ash);
   quad(t,[q*1.915,slab,3.013],[q*3.022,slab,3.013],[q*3.022,9.68,3.013],[q*1.915,9.68,3.013],ash);
   t.box(q*3.839,6.517,4.517,.482,11.498,.964,ivory);
   // Joints through the keystone, not across the lintel opening.
   for(const y of [1.384,3.718,6.121,8.731,10.954]){
    const w=y>10?1.917:1.364;
    trim(t,q*(4.08-w/2),y,front+.011,w,.027,.012,joint)
   }
   trim(t,q*2.158,11.61,front+.011,.026,1.335,.013,joint);
   brace(t,[q*2.158,10.954,front+.013],[q*1.337,9.514,front+.013],.015,joint,4);
   quad(t,[q*2.735,1.38,front],[q*4.084,1.38,front],[q*4.084,1.38,front+.127],[q*2.735,1.38,front+.127],ivory);
   t.box(q*3.416,1.077,front+.051,1.358,.614,.152,ash)
  }
  // Upper beam under the perimeter of the roof, with a hollow centre.
  t.box(0,10.945,3.978,7.88,1.302,1.928,ivory);
  t.box(0,11.873,4.032,8.171,.809,1.94,ivory);
  recordPrism(t,rectangle(0,4.016,5.328,1.964),9.52,hi);
  if(axial){
   const seal=mesh(new T.CircleGeometry(.596,40),badge,false,true);
   seal.rotation.y=-t.angle;seal.position.set(...t.v(0,11.311,front+.141));
   brace(t,[0,11.311,front-.008],[0,11.311,front+.139],.568,0x59402b,36)
  }else t.sign('1902',0,11.36,front+.054,2.015,.941,'#443629')
 }

 function roof(s){
  // Circular daylight aperture inside a stepped octagon. Face the
  // coffers inwards and leave the line of sight to the sky unobstructed.
  const oct=r=>Array.from({length:8},(_,i)=>[r*Math.cos((i+.5)*PI/4),r*Math.sin((i+.5)*PI/4)]);
  const square=r=>[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]].map(([x,z])=>[r*x,r*z]);
  const poly=oct(2.752);
  for(let i=0;i<4;i++){
   const t=face(s,i);
   const x=poly[0][0],z=poly[0][1];
   quad(t,[3.027,9.682,3.027],[3.027,9.682,-3.027],[x,9.682,-z],[x,9.682,z],ash);
   t.tops.tri(t.v(3.027,9.682,3.027),t.v(x,9.682,z),t.v(z,9.682,x),ash,undefined,t.i);
   quad(t,[-4.079,12.278,5.016],[4.079,12.278,5.016],[4.079,12.278,3.667],[-4.079,12.278,3.667],ash);
   t.box(0,12.282,3.863,7.726,.356,.37,ivory)
  }
  s.belt(poly,poly,9.678,9.828,umber);
  for(let i=0;i<7;i++){
   const a=2.752-i*.347,b=a-.347,y=9.828+i*.351;
   s.belt(oct(a),oct(a-.041),y,y+.146,i%2?0x995537:walnut);
   s.belt(oct(a-.041),oct(a-.058),y+.146,y+.209,umber);
   s.belt(oct(a-.058),oct(b),y+.209,y+.308,i%2?0xb06237:0xa3582e);
   s.belt(oct(b),oct(b),y+.308,y+.351,0x64351f);
   const p=oct(a-.056),r=oct(b);
   p.forEach(([x,z],j)=>brace(s,[x,y+.192,z],[r[j][0],y+.299,r[j][1]],.018,umber,4))
  }
  s.belt(oct(.323),oct(.347),12.267,12.5,0x835b3d);
  s.belt(oct(.347),oct(.476),12.5,12.499,ash);
  s.belt(oct(.476),oct(.476),12.499,12.342,edge);
  const squareTop=square(3.809);
  // Same polar order for the inner and outer edges of the top slab.
  const inner=squareTop.map(([x,z])=>{
   const f=.439/Math.hypot(x,z);return [x*f,z*f]
  });
  s.belt(inner,squareTop,12.342,12.346,0xcdc8c0);
  addShape(rectangle(0,0,7.718,7.718).map(p=>s.pt(...p)),s.base+9.682,s.base+12.5)
 }
 function centre(s,badge){
  for(const [r,w,h,g,c]of [[2.156,2.092,.026,.027,0x95897d],[1.991,1.963,.028,.027,edge],[.803,.803,.029,.092,0x998d7f],
    [.747,.747,.093,.203,0x4d3426],[.747,.667,.203,.236,copper],[.667,.667,.236,1.332,0x684631],
    [.676,.691,.27,.325,0x96623f],[.691,.691,1.283,1.382,copper],[.691,.59,1.382,1.461,0x956446]]){
   s.band(0,0,r,w,slab+h,slab+g,c,36)
  }
  s.cap(s.ring(0,0,.595,36),slab+1.461,0x75523a);
  recordPrism(s,s.ring(0,0,.74,20),slab,slab+1.466);
  for(const q of [0,2]){
   const t=face(s,q);
   const disc=mesh(new T.CircleGeometry(.352,32),badge,false,true);
   disc.position.set(...t.v(0,slab+.934,.687));disc.rotation.y=-t.angle;
   t.sign('东南大学',0,slab+.462,.693,.829,.239,'#e7c889')
  }
 }
 function build(s){
  const b=s.b;
  Object.assign(b,{h:12.5,y:s.base+12.5,sourceLabel:'至善亭 · 东南大学校史馆',sourceUrl:'https://history.seu.edu.cn/2025/1125/c18684a546721/page.htm'});
  const badge=new T.MeshLambertMaterial({map:texture(SEUWays.crest(true)),alphaTest:.35});
  terrace(s);
  for(let i=0;i<4;i++){
   const t=face(s,i);
   t.box(3.749,6.321,3.749,1.445,11.579,1.445,base);
   for(const h of [1.391,3.624,5.981,8.601,10.808])trim(t,3.749,h,3.749,1.463,.031,1.464,joint);
   const p=[[1.916,1.916],[1.916,3.019],[3.019,3.019],[3.019,1.916]];
   t.mass(p,slab,8.92,0,ash,ash);
   portal(t,i%2===0,badge)
  }
  roof(s);centre(s,badge);ZhishanShow.prepare(s)
 }
 return {build}
})();
