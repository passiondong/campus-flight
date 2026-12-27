'use strict';
// The replica in Yunnan Garden is distinct from the original at Jurong West.
// The inscribed side addresses the park entrance. From the pavilion one sees
// the unlettered recessed panels and the small plate on the left pier.
const GardenGate=(()=>{
 const cream=0xf8f3df,ivory=0xfffaea,soffit=0xe9e3cc;
 const shadow=0xcfc7aa,stone=0xd6c1b7,sand=0xb49b90,clay=0xb8a48a;
 const cap=0x42796c,moss=0x638c78,field=0x306157;
 function build(s){
  const b=Nantah.facade(s),surf=s.tops;
  const accent=0x9a8c78,leaf=0xe6ddc7;
  const q=(a,p,r,e,c)=>surf.quad(s.v(...a),s.v(...p),s.v(...r),s.v(...e),c);
  function curveX(x,z,y,dir){
   // Paired, scrolled stone buttresses in profile. Their raised circles
   // are visible from along the path behind the gate.
   const shape=[[.202,.505],[.648,.513],[.811,.567],[.907,.714],[.894,.879],[.82,.981],[.742,1.041],[.589,1.181],[.497,1.356],[.463,1.49],[.523,1.546],[.579,1.549],[.59,1.641],[.537,1.692],[.331,1.715],[.272,1.638],[.211,1.302]];
   const ring=shape.map(pt=>new T.Vector2(...pt)),half=.184;
   const p=(j,t)=>[x+t*half,y+shape[j][1],z+dir*shape[j][0]];
   for(let j=0;j<shape.length;j++){
    let i=(j+1)%shape.length;
    q(p(j,-1),p(i,-1),p(i,1),p(j,1),j<5?0xc6ada2:stone)
   }
   for(let f of [-1,1]){
    for(let [a,c,d] of T.ShapeUtils.triangulateShape(ring,[]))surf.tri(s.v(...p(a,f)),s.v(...p(c,f)),s.v(...p(d,f)),sand);
    const t=(u,v)=>[x+f*(half+.009),y+v,z+u*dir];
    const rim=(a,r)=>t(.636+Math.cos(a)*r,.783+Math.sin(a)*r);
    for(let j=0;j<22;j++){
     let u=tau*j/22,v=tau*(j+1)/22;
     q(rim(u,.224),rim(v,.224),rim(v,.186),rim(u,.186),0xddc9bc);
     surf.tri(s.v(...t(.636,.783)),s.v(...rim(u,.186)),s.v(...rim(v,.186)),0xbaa798)
    }
    brace(s,t(.578,1.008),t(.396,1.356),.036,stone,6)
   }
   brace(s,[x-half,1.674,z+dir*.438],[x+half,1.674,z+dir*.438],.124,stone,9)
  }
  function pier(x,outer){
   const y=outer?7.111:8.213;
   // Narrow waist above a flared granite plinth.
   for(let [v,w,h,d,k] of [[-.073,1.112,.365,1.521,ivory],[.137,1.041,.175,1.427,soffit],[.286,.853,.199,1.286,sand],[.416,1.021,.107,1.474,0xb39b8d],[.503,1.052,.082,1.528,stone]])b(x,v,0,w,h,d,k);
   s.belt(rectangle(x,0,.576,.624),rectangle(x,0,.495,.582),.533,5.296,cream);
   b(x,(y+5.296)/2,0,.501,y-5.296,.61,cream);
   for(let f of [-1,1]){
    curveX(x,0,0,f);
    for(let i of [-1,1])b(x+i*.235,3.586,.31*f,.032,3.871,.038,soffit);
    for(let j=0;j<3;j++)b(x,y-.477+j*.151,(.37+j*.139)*f,.295+.106*j,.151,.276+.174*j,j===1?shadow:cream);
    b(x,y-.278,f*.715,.291,.229,.25,0xb2a18b);
    b(x,y-.286,f*.852,.207,.157,.038,cream)
   }
   if(outer){
    const a=Math.sign(x);
    b(x+a*.419,.167,0,.751,.434,.62,sand);
    // Larger scroll on the outward end.
    const f=(r,k,z)=>[x+a*(.787+Math.cos(k)*r),.44+Math.sin(k)*r,z];
    for(let face of [-1,1]){
     for(let j=0;j<28;j++){
      let u=j*tau/28,v=u+tau/28;
      const p=(r,k,dx=0)=>f(r,k,face*(.254+dx));
      q(p(.491,u),p(.491,v),p(.423,v,.014),p(.423,u,.014),stone);
      q(p(.421,u,.013),p(.421,v,.013),p(.373,v,.028),p(.373,u,.028),sand);
      surf.tri(s.v(x+a*.787,.44,face*.278),s.v(...p(.374,u,.027)),s.v(...p(.374,v,.027)),0xcbb6a7);
      if(face===1)q(f(.491,u,-.254),f(.491,v,-.254),f(.491,v,.254),f(.491,u,.254),stone)
     }
     brace(s,[x+a*.285,1.278,face*.194],[x+a*1.027,.824,face*.194],.078,stone,6)
    }
    b(x+a*.501,.713,0,.513,.677,.519,sand);
    brace(s,[x+a*.499,1.051,-.331],[x+a*.499,1.051,.331],.277,stone,12)
   }
  }
  // A field of interlocking petals, with a narrow stepped inner border.
  function flower(x,y,f,k){
   b(x,y,f*.219,k,k,.041,clay);
   for(let j=0;j<2;j++)for(let dir of [-1,1])b(x+j*dir*k*.49,y+(1-j)*dir*k*.49,.248*f,j?.013:k,j?k:.013,.016,shadow);
   function inside(r,t,a){return s.v(x+k*(Math.cos(a)*r-Math.sin(a)*t),y+k*(Math.sin(a)*r+Math.cos(a)*t),.251*f)}
   for(let j=0;j<8;j++){
    let a=PI*j*.25,r=j%2?.408:.364,at=(p,v)=>inside(p,v,a);
    surf.quad(at(.05,.006),at(r*.66,.064),at(r,.0),at(r*.66,-.064),leaf);
    surf.quad(at(.22,.112),at(.35,.092),at(.411,.143),at(.285,.176),0xcbbb9e);
    let pt=(ang,r)=>inside(0,r,ang);
    surf.quad(pt(a,.425),pt(a+PI/4,.425),pt(a+PI/4,.4),pt(a,.4),leaf)
   }
  }
  function panel(x,w,lo,hi,mid){
   const center=mid?6.331:5.971;
   b(x,(lo+hi)*.5,0,w,hi-lo,.419,cream);
   for(let h of [lo+.058,center-.336,center+.332,hi-.073]){
    b(x,h,0,w,.093,.474,soffit);b(x,h+.042,0,w,.024,.501,ivory)
   }
   b(x,lo+.071,0,w,.112,.515,ivory);
   for(let f of [-1,1])for(let d of [-1,1]){
    const u=x+d*(w*.5-.549);
    flower(u,center,f,mid?.531:.488);
    const end=x+d*(w*.5-.239);
    for(let j=0;j<4;j++)b(end-d*(.079+.114*j),lo-.361+j*.095,0,.187,.177,.303,cream);
    const point=(a,h,z)=>[end-d*a,lo-h,f*z];
    for(let z of [.149,.173]){
     const tone=z<.161?clay:cream,m=z<.161?0:.049;
     surf.tri(s.v(...point(m,m,z)),s.v(...point(m,.516-2*m,z)),s.v(...point(.512-2*m,m,z)),tone)
    }
    const chevron=mid?7.414:center;
    const size=mid?.293:.236;
    for(let j=0;j<(mid?2:1);j++){
     const v=x+(mid?1.363+j*.219:.664)*d;
     for(let k of [-1,1]){
      brace(s,[v,chevron+k*size,f*.252],[v-.133*d,chevron+.113*k,f*.252],.013,clay,4);
      brace(s,[v-.133*d,chevron+.113*k,f*.252],[v-.053*d,chevron,f*.252],.013,clay,4);
      b(x,chevron+k*size,f*.25,Math.abs(v-x)*2,.019,.014,0xc7bdac)
     }
    }
   }
  }
  function crown(x,y,w,depth,mid){
   const n=Math.round(w/.218),r=w*.5-depth*.354,dark=0x345e56;
   b(x,y-.241,0,w*.846,.085,depth*.698,0xe5debf);
   b(x,y-.155,0,w*.909,.135,depth*.827,soffit);
   b(x,y-.063,0,w*.944,.107,depth*.908,ivory);
   b(x,y+.53,0,r*2,.193,.233,0xe8dcc2);
   b(x,y+.675,0,r*2+.12,.097,.257,ivory);
   for(let dir of [-1,1]){
    const pt=(k,t)=>{let a=k*2/n-1;return [x+a*lerp(w*.5,r,t),y+.489*t**1.744+.238*a**8,dir*lerp(depth*.5,.042,t)]};
    for(let k=0;k<n;k++){
     for(let j=0;j<3;j++){
      let a=pt(k,j/3),v=pt(k+1,j/3),t=pt(k+1,(j+1)/3),e=pt(k,(j+1)/3);
      q(a,v,t,e,field);
      let high=u=>[u[0],u[1]+.011,u[2]];
      brace(s,high(pt(k+.5,j/3)),high(pt(k+.5,(j+1)/3)),.068,k%4?moss:cap,7)
     }
     let [u,h,z]=pt(k+.5,0);
     b(u,h-.133,z*.861,.082,.093,.259,ivory);
     brace(s,[u,h+.012,z*.935],[u,h+.012,z*1.043],.071,dark,9);
     brace(s,[u,h+.012,z*1.04],[u,h+.012,z*1.059],.054,moss,8)
    }
    const corner=dir*w*.5+x;
    surf.tri(s.v(corner,y+.236,depth*.5),s.v(corner,y+.236,-depth*.5),s.v(x+dir*r,y+.713,0),cap);
    for(let f of [-1,1]){
     brace(s,[corner,y+.233,f*depth*.5],[x+dir*r,y+.733,0],.083,cap,7);
     b(x+dir*(r-.137),y+.735,f*.078,.438,.137,.152,ivory)
    }
    for(let k=0;k<3;k++)b(x+dir*(r+k*.055),y+.807+k*.081,0,.189-k*.021,.087,.294-k*.051,k===1?soffit:ivory);
    brace(s,[x+dir*(r+.1),y+.926,0],[x+dir*(r+.195),y+1.056,0],.067,cream)
   }
  }
  for(let d of [-1,1]){
   pier(2.64*d,false);pier(6.43*d,true);
   panel(4.535*d,3.79,5.163,7.093,false);
   crown(4.912*d,7.228,5.339,2.332,false)
  }
  panel(0,5.28,5.592,8.147,true);
  crown(0,8.331,7.037,2.562,true);
  b(2.616,1.199,-.342,.347,.464,.036,0xb69855);
  for(let k=0;k<5;k++)b(2.616,1.114+.052*k,-.368,k===4?.146:.228,.018,.024,0x796035);
  // Traditional right-to-left lettering with small projecting relief.
  function ink(text,y,w,h){
   s.sign(text,.021,y-.029,.276,w,h,'#856f56');
   s.sign(text,0,y,.318,w,h,'#26282a')
  }
  ink('1 9 5 5',7.407,2.188,.789);
  ink('學  大  洋  南',6.349,2.683,.527)
 }
 return {build}
})();
