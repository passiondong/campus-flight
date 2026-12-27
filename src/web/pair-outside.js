'use strict';
// Glazed tile, shallow zinc roof, foyer noticeboards and the blue
// anniversary hoarding seen from the Lower Kent Ridge Road crossing.
const PairOutside=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  linen,shadow,black,paper,copper,ruby}=LimTjoe;
 const {west,slate,plaster,brass}=SciencePair;
 function shell(s,r,m){
  const {x,end,z,half:w,num,dz,head}=m,front=z-w,back=z+w,wide=num===28,len=end-x;
  const wall=(a,b,c,d,door)=>{
   const p=(i,j,h=-.116)=>{
    const l=i-.0002,t=j+.0002;
    if(j<=i+.001)return;
    const unit=k=>[lerp(a,c,k),lerp(b,d,k)];
    slat(r,unit(l),unit(t),h,head-h,.263,linen,'silverTile',true)
   };
   const l=Math.hypot(c-a,d-b),a0=Math.atan2(d-b,c-a);
   if(door){
    const u=(door-(a===c?b:a))/l,f=1.723/l;
    p(0,u-f);p(u+f,1);p(u-f,u+f,3.522);
    if(a===c)r.sideDoor(x,0,dz,2.38,2.58,-1,'LT 28','F A C U L T Y   O F   S C I E N C E');
    else r.door(dz,0,front,2.238,2.53,-1,'LT 29','SCIENCE');
    r.floor(lerp(a,c,u),lerp(b,d,u),a===c?.93:3.537,a===c?3.49:.92,.003,.209,0x826957,'tile')
   }else p(0,1);
   for(let [y,h,color]of [[head-.822,.092,steel],[head-.547,.458,0xa4a9ac],[head-.254,.116,slate],[head-.072,.163,silver],[head+.073,.118,steel]]){
    support(s,.5*(a+c),y,.5*(b+d),l+.183,h,.448,color,a0)
   }
   support(s,(a+c)*.5,-1.841,(b+d)*.5,l+.051,3.687,.279,0x777d7d,a0)
  };
  wall(x,front,x,back,wide?dz:0);
  wall(x,front,end,front,wide?0:dz);
  wall(end,front,end,back);
  wall(x,back,end,back);
  r.floor((x+end)/2,z,len,2*w,.003,.341,wide?0x575a5b:0x434d55,'carpet');
  support(s,(x+end)/2,-1.794,z,len-.211,2.929,2*w-.349,grey);
  const height=q=>head+.18+(1-q*q)*(wide?1.756:1.233);
  support(s,(end+x)/2,head-.114,z,len,.181,2*w,slate);
  // The shallow arch faces the street on the east side. The long
  // face seen from the bus shelter has a straight horizontal eave.
  const n=32;
  for(let j=0;j<n;j++){
   const f=j/n,g=(j+1)/n,u=lerp(front-.138,back+.143,f),v=lerp(front-.138,back+.143,g);
   const y=height(2*f-1),h=height(2*g-1);
   const mid=(u+v)*.5,dy=(y+h)*.5;
   for(let k of [-1,1]){
    const X=(k<0?x:end)+k*.079;
    support(s,X,(head+dy)/2,mid,.179,dy-head,v-u+.017,0xa6abaf);
    r.beam([X,y,u],[X,h,v],.179,smoke);
    if(j%4===3)support(s,X+k*.103,(head+y)/2,u,.089,y-head,.081,0x484e57)
   }
   const l=x-.249,b=end+.246,color=j%3===1?0xa6acad:0xb3babd;
   s.tops.quad(s.v(l,y,u),s.v(l,h,v),s.v(b,h,v),s.v(b,y,u),color,1,1,s.i);
   support(s,(l+b)/2,dy-.184,mid,b-l,.179,v-u+.042,steel)
  }
  for(let [u,a,N]of [[end,front,8]]){
   const d=2*w/N;
   for(let i=0;i<N;i++){
    const q=a+(i+.5)*d;
    support(s,u+.173,-1.481,q,.127,2.966,d-.123,0x24372e);
    for(let j=0;j<11;j++)support(s,u+.219,-.122-j*.094,q,.181,.061,d-.041,j%3?smoke:grey)
   }
  }
  if(!wide)return;
  r.print.sign('LT28',end+.166,head-1.542,z-w+1.644,1.589,.712,PI/2,'#dad8ce','#25262c');
  support(s,end+.172,3.341,z, .098,5.952,11.223,navy);
  r.graphic('sci-anniversary',512,268,(c,w,h)=>{
   const bg=c.createLinearGradient(0,0,w,h);
   bg.addColorStop(0,'#1d3c86');bg.addColorStop(1,'#193573');
   c.fillStyle=bg;c.fillRect(-2,-2,w+4,h+4);
   c.font='600 31px Arial';c.textAlign='center';c.fillStyle='#fffaf3';
   c.fillText('Celebrating',256,111);
   c.textAlign='right';c.font='bold 66px Arial';c.fillText('NUS',263,170);
   c.textAlign='left';c.fillStyle='#e99740';c.fillText('120',265,170)
  },end+.265,3.341,z,11.122,5.834,PI/2);
  for(let i of [-1,1]){
   support(s,end+.282,3.339+2.957*i,z,.051,.049,11.349,silver);
   support(s,end+.282,3.339,z+5.607*i,.049,5.952,.043,silver)
  }
 }
 function boards(s,r,m){
  const {x,z,half:w,num,dz}=m;
  if(num===28){
   for(let p of [32.306,34.139,41.632,44.027,46.421]){
    support(s,x-.153,1.726,p,.067,1.389,2.103,west);
    for(let j=0;j<5;j++){
     let h=1.506+.47*(j%2)+.069*Math.sin(j*.83+p);
     support(s,x-.193,h,p+.367*(j-2),.022,.49,.357,[paper,0xb3c9bf,0xf4dfa5,0xcdd6d4,0x88a1ba][j]);
     support(s,x-.219,h+.122,p+.367*(j-2),.018,.044,.267,navy)
    }
   }
   r.print.sign('LT28',x-.248,2.975,dz,1.393,.479,-PI/2,'#262a31','#ffefdc');
   r.print.sign('LT28',x-.858,2.935,dz-.762,1.317,.513,PI,'#262934','#fff6e5');
   support(s,x-.861,2.934,dz-.687,1.379,.556,.067,black)
  }else{
   const side=z-w;
   for(let u of [19.931,23.212]){
    support(s,u,1.539,side-.162,2.758,1.418,.067,west);
    for(let i=0;i<5;i++)support(s,u+.423*(i-2),1.643-.251*(i%2),side-.219,.368,.536,.041,i%2?paper:0xccd6cc)
   }
   r.print.sign('LT29',dz,2.97,side-.341,1.456,.518,PI,'#242731','#fff4ea')
  }
 }
 function build(s,r,m){shell(s,r,m);boards(s,r,m)}
 return {build}
})();
