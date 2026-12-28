'use strict';
// College Avenue East. Deep bronze hoods, staggered terracotta aprons
// and open circulation galleries, after the architect & builder views.
const NorthFacade=(()=>{
 const {ivory,white,linen,steel,grey,coal,steelBlue,silver,support}=CollegeSouth;
 const {cap,rc:ridge,step,piano,apron,top}=CollegeNorth;
 function build(s,isRC){
  const left=isRC?-26.802:-28.709,right=isRC?27.382:29.043,d=isRC?9.617:9.773,g=isRC?3.493:3.27;
  const span=right-left,mid=(right+left)/2,cols=Math.round(span/3.6),bay=span/cols;
  const y=isRC?ridge:cap,low=y+apron,roof=low+15*step;
  const tint=isRC?0x884e44:0x704536,shade=isRC?0x5a3e39:0x493735;
  const fin=(x,y,z,w,h,d,k)=>support(s,x,y,z,w,h,d,k);
  const plane=(a,b,c,d,k)=>s.tops.quad(s.v(...a),s.v(...b),s.v(...c),s.v(...d),k,1,1,s.i);
  const dark=0x394750;
  CollegeNorth.on(s);
  for(let j of [-1,1]){
   const z=j*(g+d)/2,width=d-g,H=roof-low,Z=j*d;
   s.block(mid,z,span,width,low,H,15,0xfffefd,grey,9);
   s.block(mid,z,span+.054,width+.048,roof,1.55,0,0xf7f6ee,0x858889);
   fin(mid,y+top-.029,z,span+.322,.171,width+.285,0xbbbcb7);
   fin(mid,roof+.771,j*(d+.393),span+.136,1.523,.853,ivory);
   fin(mid,low-.162,z,span+.068,.332,width+.041,white);
   const front=(x1,x2,a,b,l,col)=>{
    const v=Z+l*j;
    plane([x1,a,v],[x2,a,v],[x2,b,v],[x1,b,v],col)
   };
   for(let i=0;i<=cols;i++){
    const u=left+i*bay,main=i%5===0||i===cols;
    if(main){
     // Narrow perforated service slot every fifth bay.
     const split=i&&i<cols-.2,h=H+.754;
     fin(u,low+h*.5,Z+j*.161,split?.992:.752,h,.337,split?0xa8a7a0:ivory);
     if(split){
      for(let k=0;k<15;k++){
       const f=low+k*step;
       front(u-.424,u+.424,f+.173,f+step-.056,.348,0x737879);
       fin(u,f+.045,Z+j*.514,.94,.198,.476,ivory);
       front(u-.421,u+.421,f+.185,f+.689,.359,0xb3b6b3)
      }
      for(let side of [-1,1])fin(u+side*.517,low+h*.5,Z+j*.484,.24,h,.96,white)
     }else fin(u,low+h*.5,Z+j*.413,.846,h,.862,ivory)
    }
    if(i===cols)continue;
    const x=u+bay*.5,w=bay*.694;
    for(let k=0;k<15;k++){
     const base=low+step*k,a=base+.886*step;
     // The thin leading edge and sidereturns remain visible from below.
     const m=.034*j,n=.94*j;
     plane([x-w*.5,a,Z+m],[x+w*.5,a,Z+m],[x+w*.5,a,Z+n],[x-w*.5,a,Z+n],shade);
     front(x-w*.5,x+w*.5,a-.111,a,.941,tint);
     front(x-w*.49,x+w*.49,base+.059,base+.804,.048,tint);
     front(x-w*.49,x+w*.49,base+.102,base+.219,.059,shade);
     for(let t of [-1,1]){
      const a0=x+t*w*.5;
      plane([a0,a,Z+m],[a0,a,Z+n],[a0,a-.118,Z+n],[a0,base+.8,Z+m],tint)
     }
     // Deep horizontal strips break up the grid at staggered intervals.
     if((i+2*k+(j<0?3:0))%4===1&&i%5!==4&&i<cols-1){
      fin(x+bay*.5,base+.43,Z+j*.182,1.69*bay,.808,.264,tint);
      front(x-w*.5,x+w*.5+bay,base+.051,base+.153,.333,shade)
     }
     if((k+Math.floor(i/3))%4!==1&&i%5!==4&&i<cols-1){
      fin(u+bay,base+step*.528,Z+j*.268,bay*.278,step*1.074,.538,ivory)
     }
    }
    fin(x,roof-.449,Z+j*.296,w+.249,.084,.623,0x665452)
   }
   for(let dir of [-1,1]){
    const x=dir<0?left:right,xx=x+dir*.121;
    // Inner slit windows flanked by full-height projecting white cheeks.
    const a=g+.098*width,b=g+.531*width,b0=g+.421*width;
    fin(xx,low+(H+1.51)*.5,j*(b+d)*.5,.378,H+1.51,d-b+.046,ivory);
    fin(xx,low+(H+1.241)*.5,j*(b0+a)*.5,.365,H+1.241,b0-a+.14,dark);
    fin(xx,low+H*.5,j*(g+.041*width),.257,H,.66,0xe1e0db);
    fin(xx,roof+.612,j*(g+width*.34),.429,1.394,width*.661,ivory);
    for(let k=0;k<15;k++){
     const f=low+k*step;
     fin(x+.283*dir,f+.57,j*(a+b0)*.5,.307,1.13,b0-a+.1,shade);
     fin(x+.502*dir,f+1.109,j*(a+b0)*.5,.84,.113,b0-a+.21,tint);
     fin(x+.336*dir,f+1.595,j*(a+.313),.09,step,.091,coal)
    }
    fin(xx,low+H*.5,j*(b0+b)*.5,.351,H,b-b0+.145,ivory)
   }
  }
  const m=-13.668,e=10.377;
  s.block((m+e)/2,0,e-m,2*g+.006,y+piano,roof-y-piano,0,0xbbc1c3,0x808486);
  const levels=isRC?[4,8,17]:[6,12,17];
  for(let dir of [-1,1]){
   const bound=dir<0?left:right,start=dir<0?m:14.612;
   const edge=bound-dir*.887,len=Math.abs(start-edge),x=.5*(edge+start);
   for(let k=-1;k<15;k++){
    let f=k===-1?y+piano:low+k*step;
    fin(x,f-.129,0,len+.026,.254,g*2+.026,0xbebdb9);
    if(dir>0&&(k===-1||levels.includes(k+3)))continue;
    fin(edge,f+.492,0,.124,.978,2*g+.011,0xdbdbd4);
    fin(edge+dir*.057,f+1.015,0,.241,.087,2*g+.023,steel);
    fin(edge-dir*.447,f+.752,jump(k,g),.186,step+.281,.352,ivory);
    const r=dir>0?start+.396:start-.19;
    fin(r,f+1.325,0,.184,3.159,2*g,0xaeaba4);
    fin(r+dir*.159,f+1.152,-1.087,.161,2.298,1.273,0x424848)
   }
   fin(x,roof-.036,0,len+.013,.288,g*2+.044,ivory);
   fin(x,roof+.554,0,len+.169,.86,g*2+.393,0xdfded6);
   for(let a of [-1,1])fin(edge,low+(roof-low)*.5,a*g,.381,roof-low,.172,white)
  }
  // Louvered machine room on the ridge.
  const core=11.911;
  s.block(core,0,8.814,2*g+.498,roof,2.78,0,0xa1a39f,0xb3b4b1);
  for(let k=0;k<6;k++)fin(core,roof+1.546+k*.166,0,8.994,.071,2*g+.819,steel);
  const p={isRC,left,right,d,g,mid,span,cols,y,low,roof,levels};
  NorthHallway.build(s,p);
  NorthRooms.build(s,p);
  return true
 }
 function jump(k,g){return (k%2?-1:1)*g*.629}
 return {build}
})();
