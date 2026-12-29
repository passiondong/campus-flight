'use strict';
// Jubi Lee. A 10.6 m female sperm whale, depicted in the gallery's
// nose-down pose. Local +X runs from the tip of the rostrum to the tail.
const Cetacean=(()=>{
 const ivory=0xe0c999,light=0xe7d7b6,ochre=0xc9ac76,patina=0x9f8159,warm=0xd7bc8f;
 const origin=[20.638,.257,-7.15],sides=[-1,1];
 function cranium(g){
  // A long, tapered rostrum. Two beams lead into the high, dished
  // supracranial basin, with the right side more pronounced.
  g.tube([[0,.847,0],[.262,.98,0],[1.316,1.51,0],[2.192,1.977,0],[2.641,2.167,0],[2.977,2.274,0],[3.263,2.446,0]],[.037,.106,.194,.318,.424,.53,.303],ivory,15,[1.19,.91,.796,.79,.867,.817,.86],[0,0,1]);
  g.tube([[2.912,2.111,.044],[3.081,2.303,.046],[3.219,2.553,.099],[3.143,2.812,.086],[3.029,3.012,.031]],[.346,.491,.593,.486,.218],warm,15,.366,[0,0,1]);
  g.oval([3.072,2.391,.085],[.36,.319,.551],ivory,14);
  for(let s of sides){
   const f=(x,y,z)=>[x,y,s*z];
   g.curve([f(.022,.897,.061),f(.91,1.358,.126),f(1.932,1.953,.236),f(2.38,2.236,.403),f(2.835,2.498,.552),f(2.933,2.823,.393),f(3.021,3.007,.129)],[.04,.066,.108,.182,.234,.195,.074],s>0?ivory:light,11,16,.606,[0,1,0]);
   g.tube([f(1.86,1.982,.237),f(2.3,2.157,.398),f(2.625,2.26,.501),f(2.935,2.474,.546)],[.092,.144,.181,.159],light,9,.627,[0,1,0]);
   g.curve([f(2.554,2.179,.428),f(2.436,2.084,.617),f(2.697,2.019,.687),f(2.918,2.144,.541),f(3.179,2.292,.467)],[.149,.067,.039,.069,.117],warm,9,10);
   g.oval(f(2.757,2.195,.531),[.136,.139,.112],patina);
   g.tube([f(2.584,1.817,.341),f(2.694,1.934,.495),f(2.949,2.072,.535),f(3.178,2.248,.332)],[.078,.122,.198,.104],ivory,10,.528,[1,0,0]);
   // Two mandibular rami, narrow and fused near the tip. Teeth on
   // the lower jaw fit into sockets under the rostrum.
   g.curve([f(.019,.232,.028),f(.814,.584,.043),f(1.802,1.043,.113),f(2.346,1.313,.224),f(2.821,1.686,.401),f(3.034,1.998,.442)],[.046,.077,.09,.115,.159,.091],ivory,11,17,.716,[0,1,0]);
   for(let i=0;i<22;i++){
    let t=i/22,x=.081+2.109*t,y=.29+.947*t,z=.044+.118*t*t,ht=.092+.064*Math.sin(t*PI);
    g.tube([f(x,y,z),f(x-.031,y+.036,z+.01),f(x-.042,y+ht*.754,z+.012),f(x-.045,y+ht,z+.006)],[.027,.031,.023,.008],i%3?light:ochre,7)
   }
   g.curve([f(2.019,1.521,.145),f(2.421,1.735,.263),f(2.896,2.028,.318)],[.074,.097,.059],ivory,8,5);
   g.rod(f(2.813,2.51,.397),f(3.076,2.93,.227),.083,light,9,.72)
  }
  g.tube([[1.853,1.894,-.068],[2.309,2.158,-.104],[2.678,2.479,-.132],[2.932,2.754,-.111]],[.048,.108,.197,.102],ochre,9,.514,[0,1,0])
 }
 function vertebrae(g){
  const curve=Specimen.path([[3.279,2.399,0],[4.138,2.691,.005],[5.82,2.992,-.048],[6.916,2.928,-.119],[8.079,2.553,-.096],[9.26,2.329,.137],[10.355,2.448,.594]]);
  const n=44,F=t=>.5*t-.126*t*t+.626*t**3+1.595*t*t*(1-t);
  for(let i=0;i<n;i++){
   const t=i/n,a=curve.getPointAt(F(t)),b=curve.getPointAt(F((i+1)/n)),d=b.clone().sub(a).normalize();
   const side=new V(-d.z,0,d.x).normalize(),up=side.clone().cross(d);
   const pt=(u,v=0,z=0)=>Specimen.C(a,b,u).addScaledVector(up,v).addScaledVector(side,z);
   const r=(.129+.058*Math.sin(t*PI))*(1-.771*t**2.5);
   g.tube([pt(0),pt(.13),pt(.39),pt(.64),pt(.84),pt(.96)],[r*.86,r,r*.86,r*.88,r*1.04,r*.838],t>.65?ochre:ivory,9,.97,side);
   if(i<n-7){
    const rise=.295+.281*Math.sin(Math.min(1,t*1.27)*PI)-.183*t**2;
    g.tube([pt(.276,r*.48),pt(.409,r),pt(.93,rise*.812),pt(1.187,rise)],[r*.63,r*.611,r*.382,r*.296],light,6,.638,d);
    for(let s of sides){
     g.tube([pt(.4,r*.28,r*.51*s),pt(.446,.035,r*1.26*s),pt(.78,.039,r*(2.46-.92*t)*s)],[r*.487,r*.422,r*.226],warm,6,.67,d)
    }
    if(t>.502)g.rod(pt(.253,-r*.66),pt(.96,-r*1.98),.048,ochre,5,.58)
   }
  }
  for(let k=0;k<12;k++)for(let s of sides){
   const p=curve.getPointAt(.047+.0256*k),t=k/11,w=.434+.251*Math.sin(t*PI),h=1.299-.277*t-.437*t**3;
   const q=(x,y,z)=>[p.x+x,p.y+y,p.z+s*z];
   g.curve([q(-.058,.067,.133),q(.096,.034,.381),q(.181,-.127,w*.952),q(.296,-.508,w*1.075),q(.365,-.791*h,w*.796),q(.402,-h,w*.438)],[.047,.05,.058,.055,.047,.034],k%3?ivory:light,8,13,.616,[1,0,0])
  }
  g.curve([[3.943,1.409,0],[4.311,1.344,0],[5.05,1.503,0]],[.155,.16,.074],ochre,8,7,.475,[0,0,1])
 }
 function flipper(g,s){
  const p=(x,y,z)=>[x,y,s*z];
  g.tube([p(4.181,1.942,.815),p(4.192,2.131,.839),p(4.271,2.412,.75),p(4.36,2.563,.695),p(4.338,2.637,.66)],[.074,.238,.466,.355,.186],ivory,11,.228,[1,0,0]);
  g.rod(p(3.997,2.312,.812),p(4.219,2.002,.9),.066,light,7);
  g.mould(p(4.147,2.023,.841),p(4.156,1.677,.974),.131,ivory,10);
  for(let i of [-1,1])g.mould(p(4.168+.059*i,1.661,.975),p(4.302+i*.094,1.415,1.074),.077,warm);
  for(let i=0;i<5;i++){
   const f=(j)=>p(4.313+(i-2)*.065+.073*j+(i-2)*j*.013,1.405-.069*j+(i-2)*j*.006,1.077+.044*j);
   const n=[3,6,7,5,3][i];
   for(let j=0;j<n;j++)g.mould(f(j),f(j+.91),.033-.0024*j,light,6)
  }
 }
 function mount(r,group){
  const g=new Specimen.Cast(1965);
  g.mount(...origin);cranium(g);vertebrae(g);for(let side of sides)flipper(g,side);
  g.mesh(Specimen.mineral(r,'ivory'),'LK · Jubi Lee',group);
 }
 function build(r){
  const [x,y,z]=origin,X=x+5.164;
  r.hit(X,0,z,11.426,1.474,3.335);
  r.box(X,.125,z,11.437,.25,3.371,0x71685f);
  r.box(X,.246,z,11.38,.017,3.32,0xbdb7ac);
  for(let [u,h] of [[2.531,1.764],[3.394,2.396],[4.938,2.885],[7.11,2.86],[8.98,2.318]]){
   r.round(x+u,y+h/2,z,.038,h,0x5d5955);
   r.round(x+u,y,z,.119,.028,0x333331)
  }
  for(let s of sides){
   const Z=z+s*1.65;
   for(let i=0;i<6;i++)r.part('glass',X-4.731+i*1.897,.893,Z,1.889,1.299,.018,0xb9d5d9);
   for(let i=0;i<7;i++)r.box(X-5.69+i*1.897,.885,Z,.012,1.335,.016,0x637071);
   r.part('glass',X+s*5.69,.893,z,.018,1.297,3.291,0xb6d9db);
   r.box(X,.256,Z,11.461,.075,.062,0x494039);
   r.box(X+s*5.699,.256,z,.083,.074,3.38,0x494039);
   r.lamp(X,.267,Z-s*.098,11,.016,.025,0xffdd9b)
  }
  r.box(X,1.557,z+1.641,11.429,.009,.012,0xa3aeb5);
  r.sign('JUBI  LEE','PHYSETER MACROCEPHALUS    /    SINGAPORE    2015',X-.258,2.036,-13.852,5.978,1.071,0,'#282423','#edd8ad');
  r.box(X-1.093,.497,z+1.818,4.769,.99,.42,0x4c4644);
  r.hit(X-1.093,0,z+1.823,4.78,.99,.43);
  r.sign('JUBILEE  WHALE','SPERM WHALE     /     10.6 m      ·      2015',X-1.097,.761,z+2.04,4.603,.41,0,'#544c45','#fff0d3');
  for(let i=0;i<5;i++)r.lamp(X-3.06+.967*i,1.001,z+1.813,.926,.019,.279,i%2?0xfff1d1:0xb6d8dd);
  for(let j=0;j<6;j++)HistoryGallery.spot(r,x+.214+j*1.862,3.765,z+1.113,.33,0xffefc3)
 }
 return {mount,build,origin}
})();
