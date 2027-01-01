'use strict';
// Front edge of the roof garden. The leaves sit on a thin, bowed
// strip following the soffit, with different lengths at each column.
const FrontierGreen=(()=>{
 const {L,H,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well}=Frontier;
 function vines(s,curve,y,len=3.441){
  let seed=95361;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const paint=campusSheet('creepers',()=>{
   const w=1024,c=canvas(w,640);
   // Four independent clusters of creepers with occasional bare stems.
   for(let j=0;j<4;j++){
    c.save();c.translate(256*j,0);
    c.beginPath();c.rect(3,0,250,638);c.clip();
    for(let k=0;k<39;k++){
     const x=4+rnd()*248,l=52+Math.pow(rnd(),1.57)*574,f=rnd()*6.283;
     const bend=(z)=>x+Math.sin(z*.013+f)*7.9*z/l+Math.cos(z*.034+f)*3.95;
     c.beginPath();c.moveTo(x,0);
     for(let i=0;i<l;i+=7)c.lineTo(bend(i),i);
     c.lineWidth=1+rnd()*1.658;c.strokeStyle=rnd()<.28?'#7e7a4c':'#738043';c.stroke();
     if(rnd()<.136)continue;
     const g=51+rnd()*86;
     for(let i=1;i<l;i+=7+rnd()*11){
      if(i>l*.59&&rnd()<.462)continue;
      const d=rnd()<.5?-1:1;
      c.fillStyle='rgb('+[g*.783,g+27+rnd()*16,g*.48].map(x=>x|0)+')';
      c.beginPath();c.ellipse(bend(i)+3.167*d,i,2.354+rnd()*1.682,5.381+rnd()*3.395,-.655*d,0,tau);c.fill()
     }
    }
    c.restore()
   }
   return {map:texture(c,false),end:seed}
  });
  seed=paint.end;
  const b=new Batch();
  edges(curve,(x,z,w,a,l,m,u,v)=>{
   const n=Math.ceil(w/1.283),dx=-Math.sin(a),dz=Math.cos(a);
   for(let i=0;i<n;i++){
    const k=Math.floor(rnd()*4),h=(.371+.744*rnd())*len;
    function P(t,j){
     const d=.123+.073*Math.sin(j*PI)+.133*j*j;
     return s.v(lerp(l,u,(i+t)/n)+dx*d,y+.162-h*j,lerp(m,v,(i+t)/n)+dz*d)
    }
    for(let j=0;j<3;j++){
     const t=j/3,q=(j+1)/3,A=P(-.14,t),B=P(1.14,t),C=P(1.14,q),D=P(-.14,q),v0=1-t,v1=1-q;
     const l=k*.25+.002,r=(k+1)*.25-.002,c=i%3?0xffffff:0xd7cebc;
     b.tri(A,B,C,c,[l,v0,r,v0,r,v1]);b.tri(A,C,D,c,[l,v0,r,v1,l,v1])
    }
   }
  },false);
  if(!b.p.length)return;
  let mat=new T.MeshLambertMaterial({map:paint.map,alphaTest:.353,vertexColors:true,side:T.DoubleSide,emissive:0x1a1a0e});
  let mesh=b.build(mat,false,false);mesh.name='C4 · terrace creepers';seasonal(mat,'paving')
 }
 const ridge=[[8.127,6.794,1.72],[16.74,6.791,1.83],[18.561,7.204,2.551],[25.389,9.605,3.713],[35.017,12.537,5.379],[44.798,15.839,6.304],[46.998,15.808,5.479],[51.634,11.517,4.235],[53.619,8.798,3.46],[53.785,4.162,2.28]];
 const beds=[[8.224,9.328],[17.853,9.344],[44.412,22.291],[45.929,22.384],[47.172,21.783],[57.363,11.763]];
 function heights(x,z){
  let d=44;
  for(let j=1;j<ridge.length;j++){
   const [u,v,w]=ridge[j-1],[a,b,c]=ridge[j];
   const t=clamp(((x-u)*(a-u)+(z-v)*(b-v))/((a-u)**2+(b-v)**2),0,1);
   d=Math.min(d,Math.hypot(x-lerp(u,a,t),z-lerp(v,b,t))/lerp(w,c,t))
  }
  return L+.071+.574*(1.-T.MathUtils.smoothstep(d,.052,1.482))
 }
 function grassBank(s,r){
  let b=new Batch(),g=new GardenKit();
  const slices=[[6.543,7.31,9.124],[8.21,6.153,9.127],[17.21,5.874,9.129],[20.738,6.135,10.54],[26.17,6.636,13.18],[33.128,8.12,16.55],[40.164,9.901,19.943],[44.612,8.187,22.034],[45.8,7.479,22.136],[47.113,6.882,21.579],[50.157,5.976,18.56],[52.379,3.787,16.375],[54.983,2.728,13.831],[57.421,2.045,11.452]];
  const left=[],right=[];
  for(let k=1;k<slices.length;k++){
   const [x,z,t]=slices[k-1],[u,v,q]=slices[k];
   left.push([x,z]);right.push([x,t]);
   if(k===slices.length-1){left.push([u,v]);right.push([u,q])}
   const xN=Math.ceil((u-x)/.989),zN=Math.ceil(Math.max(t-z,q-v)/.946);
   const P=(a,j)=>{
    let X=lerp(x,u,a),Z=lerp(lerp(z,v,a),lerp(t,q,a),j);
    return [s.v(X,heights(X,Z),Z),X*.186,Z*.186]
   };
   function tri(a,d,e){
    b.tri(a[0],d[0],e[0],0xdef0ad,[a[1],a[2],d[1],d[2],e[1],e[2]])
   }
   for(let i=0;i<xN;i++)for(let j=0;j<zN;j++){
    const A=P(i/xN,j/zN),D=P(i/xN,(j+1)/zN),C=P((i+1)/xN,(j+1)/zN),B=P((i+1)/xN,j/zN);
    tri(A,D,C);tri(A,C,B)
   }
   addShape([[x,z],[u,v],[u,q],[x,t]].map(p=>s.pt(...p)),s.base+L-.147,s.base+L+.672,(X,Z)=>s.base+heights(...Frontier.uv(X,Z)))
  }
  const c=canvas(512);
  c.fillStyle='#869849';c.fillRect(0,0,512,512);
  let im=c.getImageData(0,0,512,512);
  for(let i=0;i<im.data.length;i+=4){
   const x=(i>>2)%512,z=(i>>11),n=52*(r.rand()-.5)+6*Math.cos(x*.06136)+7*Math.sin((z+x)*.02454)+4*Math.sin(z*.18408);
   for(let j=0;j<3;j++)im.data[i+j]+=n
  }
  c.putImageData(im,0,0);
  const mat=new T.MeshLambertMaterial({map:texture(c,true),vertexColors:true,emissive:0x232710,side:T.DoubleSide});
  const m=b.build(mat,false,false);m.name='C4 · planted terrace';seasonal(mat,'paving');
  const loop=left.concat(right.reverse());
  edges(loop,(x,z,w,a,u,v,q,t)=>{
   let n=Math.ceil(w/.733);
   for(let i=0;i<n;i++){
    const e=lerp(u,q,(i+.5)/n),f=lerp(v,t,(i+.5)/n),h=heights(e,f)-L;
    support(s,e,L+h*.5-.022,f,w/n+.066,h+.153,.139,cement,a)
   }
  });
  edges(beds,(x,z,w,a,p,q,u,v)=>{
   const n=Math.ceil(w/.561);
   for(let j=0;j<n;j++){
    const x=lerp(p,u,(j+.5)/n),z=lerp(q,v,(j+.5)/n),[X,Z]=s.pt(x,z);
    g.add(j%2?'hedge':'sedge',X,L+s.base-.113,Z,.88,.221+.334*r.rand(),.656,j%3?0x5c7433:0x82953e,a+s.angle)
   }
  },false);
  for(const [x,z]of [[25.415,9.964],[26.803,10.429],[28.661,10.327],[29.51,11.676],[33.744,12.277],[48.72,11.597],[50.007,9.912],[52.862,6.814]]){
   const [X,Z]=s.pt(x,z);g.add('palm',X,s.base+heights(x,z)-.193,Z,1.632,1.364,1.651,0x638334,0)
  }
  g.build();vines(s,beds,L,3.968)
 }
 function court(s,r){
  for(let [x,z,a,w]of [[18.966,5.256,.002,5.765],[34.26,7.267,.223,4.171],[41.134,8.566,.203,4.525],[48.571,5.057,-.286,4.843],[52.101,2.143,-.027,3.94]]){
   const y=L+.052;
   r.box(x,y+.389,z,w,.167,.517,dark,-a);
   for(let j of [-1,1]){
    const u=x+.4*j*w*Math.cos(a),v=z+.4*j*w*Math.sin(a);
    r.box(u,y+.163,v,.092,.376,.502,ink,-a);
    r.action(u-.727*j,y,v-.65,1.319,'坐在屋顶花园',()=>Venues.sit(r.v(u-j*.56,y+1.187,v),r.site.angle+a+PI,true),.147)
   }
   r.hit(x,y,z,w,.483,.493,false,a)
  }
  for(let [x,z]of [[9.296,6.546],[22.614,7.432],[32.459,10.121],[43.339,10.837],[52.991,5.202]]){
   const y=heights(x,z);
   r.round(x,y+.636,z,.041,1.287,steel);r.round(x,y+1.294,z,.078,.217,ink);r.lamp(x,y+1.314,z,.123,.134,.123,0xffddaf)
  }
 }
 function build(s,r){grassBank(s,r);court(s,r)}
 return {build,vines,heights,beds}
})();
