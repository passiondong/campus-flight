'use strict';
// The two narrow end elevations flank an open circulation slot.
// All 864 sunshades use the same masonry batch as the campus roofs.
const CollegeTower=(()=>{
 const {L,U,ivory,white,grey,silver,steel,coal,steelBlue,support}=CollegeSouth;
 function build(s,acacia){
  const W=acacia?45.479:43.481,d=acacia?12.992:13.298,g=acacia?2.164:2.282;
  const mid=acacia?.274:-.622,left=mid-W*.5,right=mid+W*.5;
  const H=63,bottom=8.121,cap=H-1.527,step=(cap-bottom)/18,cols=12,span=W/cols;
  const plane=(a,b,c,d,col)=>s.tops.quad(a,b,c,d,col,1,1,s.i);
  const plate=(x,y,z,w,h,d,k)=>support(s,x,y,z,w,h,d,k);
  for(let side of [-1,1]){
   let z=side*(g+d)*.5,depth=d-g;
   // The window band is aligned to a four-room texture repeat. The
   // tapered returns and soffits project 0.78 m out from the wall.
   s.block(mid,z,W,depth,bottom,cap-bottom,18,0xfffefc,grey,9);
   s.block(mid,z,W+.03,depth+.033,cap,1.428,0,0x838789,0xb4b6b1);
   plate(mid,H-.066,z,W+.352,.147,depth+.191,0x676d73);
   plate(mid,cap+.033,z,W+.21,.08,depth+.2,white);
   plate(mid,bottom-.066,z,W+.014,.172,depth+.025,ivory);
   const p=(x,y,q)=>s.v(x,y,(d+q)*side);
   for(let k=0;k<18;k++){
    const base=bottom+step*k;
    for(let j=0;j<cols;j++){
     const x=mid+(j-(cols-1)*.5)*span;
     const y=base+.899*step;
     const w=span*.351,h=step*.606,over=.797;
     const u=p(x-w,y,.026),v=p(x+w,y,.026),q=p(x-w-.013,y+.033,over),t=p(x+w+.013,y+.033,over);
     const a=p(x-w,y-h,.025),b=p(x+w,y-h,.025);
     const m=p(x-w+.288,y-h-.047,.182),n=p(x+w-.288,y-h-.047,.182);
     plane(u,v,t,q,0x545960);
     plane(u,q,m,a,0xb3b3ad);
     plane(t,v,b,n,0x9c9fa0);
     plane(q,t,p(x+w+.013,y-.078,over),p(x-w-.013,y-.078,over),0x8a9093);
     plane(m,n,b,a,0xe5e3da);
     plane(q,m,p(x-w+.357,y-h-.047,.173),p(x-w+.071,y+.028,over),0xe4e3de);
     plane(n,t,p(x+w-.071,y+.028,over),p(x+w-.357,y-h-.047,.173),0xc7c7c4);
    }
   }
   for(let j of [-1,1]){
    const x=j<0?left:right,slot=side*(d-depth*.262);
    const xy=(lo,hi,y0,y1,col,offset=.078)=>{
     const q=(a,b)=>s.v(x+j*offset,b,side*a);
     plane(q(lo,y0),q(hi,y0),q(hi,y1),q(lo,y1),col)
    };
    // Limewashed pier and the slim backlit slit beside it.
    const center=(bottom+cap)*.5,total=cap-bottom;
    plate(x+j*.073,center,side*(g+depth*.19),.205,total,depth*.38,white);
    plate(x+j*.069,center,side*(d-depth*.085),.197,total,.17*depth,ivory);
    const r=g+.379*depth,f=d-depth*.356,b=d-depth*.169;
    xy(r-.09,b+.07,bottom,cap,0xebece9,.109);
    for(let k=0;k<18;k++){
     const y=bottom+k*step;
     xy(f,b,y+.516,y+step-.339,k%5===1?0x557477:0x324855,.127);
     xy(f,b,y+step-.676,y+step-.3,0x242e37,.132);
     const normal=side*j>0;
     if(normal){
      xy(g+.028,g+1.122,y+.357,y+step-.24,0x253439,.184);
      plate(x+j*.17,y+.322,side*(g+.55),.461,.118,1.163,0xc6caca)
     }else{
      xy(r+.17,f-.19,y+.75,y+step-.91,0xbcc4c4,.132);
      for(let t=0;t<3;t++)xy(r+.17,f-.19,y+.805+.193*t,y+.871+.193*t,0x939b9b,.146)
     }
    }
    plate(x+j*.141,center,slot-1.11*side,.316,total,.152,ivory);
    for(let [i,k] of [[0,5],[1,12]]){
     for(let m=0;m<2;m++){
      const y=bottom+step*k+.836-1.357*m;
      plate(x+j*.526,y,z,1.288,.17,depth+.926,steel);
      plate(x+j*.546,y+.073,z,1.344,.064,depth+.97,0x777979);
      plate(x-j*4.996,y,side*(d+.434),11.59,.178,1.083,0x363f48)
     }
    }
   }
  }
  // The ends are open to daylight between the two wings.
  const a=acacia?-8.1:-11.92,b=acacia?1.914:13.199;
  s.block((a+b)*.5,0,b-a,2*g+.02,bottom,cap-bottom,18,0xc5cbca,grey,6);
  for(let [j,x,t] of [[-1,left,a],[1,right,b]]){
   const span=Math.abs(t-x)-.514,f=x-j*.517;
   for(let k=0;k<18;k++){
    let y=bottom+step*k;
    plate((f+t)/2,y+.09,0,span,.264,2*g+.08,0xa9acac);
    plate(f,y+.553,0,.155,1.111,g*2+.026,0xe6e5e0);
    plate(f,y+1.114,0,.26,.123,2*g+.095,steel)
   }
   plate((f+t)/2,cap,0,span+.29,.237,2*g+.212,ivory);
   plate(x-j*.08,(cap+bottom)/2,0,.186,cap-bottom,.152,silver)
  }
  const core=(a+b)*.5;
  s.block(core,0,7.994,2*g+1.774,cap,2.461,0,0x888f92,0xb4b4ac);
  for(let j=0;j<5;j++)plate(core,cap+1.539+j*.148,0,8.221,.073,2*g+1.961,steel);
  SouthFoyer.build(CollegeSouth.on(s),acacia);
  if(acacia)AcaciaCourt.build(s);else TembusuStage.build(s);
  return true
 }
 return {build}
})();
