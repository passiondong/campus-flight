'use strict';
// Two planted edges frame the drop-off. The lower one is above the
// sheltered pedestrian approach and well behind the through traffic.
const SeaDrop=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const pale=0xd1d3cc,white=0xe3e6dd,steel=0x696e70,grey=0x868687,slate=0x354149;
 function edges(s,r,g){
  const F=8.63,M=12.887,t=segments(g.south);
  // Office bays beyond the garden walkway. Retain the band of open
  // common space, with rows of metal fins at each end.
  for(let u=8.181;u<t.length-1.3;u+=1.596){
   let a=t.at(u,-1.823),b=t.at(u+1.596,-1.823);
   const {w,q,t:turn}=axis(a[0],a[1],b[0],b[1]);
   if(w<.127)continue;
   const x=a[0];
   r.part('glass',...q(w*.5,F+1.92),w+.033,3.916,.057,0x6f969f,-turn);
   r.hit(...q(w*.5,F),w+.048,4.133,.063,false,turn);
   for(let [y,h,d,c]of [[.36,.721,.161,slate],[3.563,.841,.569,pale],[1.273,.071,.166,steel],[3.191,.142,.396,slate]]){
    box(s,...q(w*.5,F+y,.146),w+.068,h,d,c,turn)
   }
   box(s,...q(.02,F+2.031,.014),.088,3.998,.23,0x333941,turn);
   if((u+1.275)%17.13>8.237||x>45){
    for(let j=0;j<8;j++)box(s,...q(w*(j+.5)/8,F+1.971,.253),.074,2.525,.224,j%2?0x8b8e87:0xa0a39f,turn)
   }
  }
  for(let [line,k]of [[g.south,1],[g.north,-1]]){
   const p=segments(line);
   for(let d=3.96;d<p.length-2;d+=8.977){
    let [x,z,a]=p.at(d,-.238);
    let h=ground(s,x,z);
    if(k===1&&x> -6.481&&x< 21.206||x>53.12&&x<60.974||Math.abs(x-27.85)<3.046||Math.abs(x-37.567)<2.536)continue;
    if(k===1&&x> -15.483&&x<55.076)continue;
    s.post(x,(h+8.296)*.5,z,.271,8.583-h,0xb6b8b5)
   }
  }
  for(let [x,z]of [[52.136,8.326],[41.696,7.083],[31.831,6.263],[-9.422,26.716],[-13.124,34.552]]){
   const h=ground(s,x,z);
   s.post(x,(h+8.213)/2,z,.348,8.523-h,0xb0b4b6)
  }
 }
 function build(s,r,g){edges(s,r,g)}
 return {build}
})();
