'use strict';
// AS4: a long strip of recessed windows under white parapets, with a
// taller pale service wing next to the entrance to the canteen. Keep
// the continuous middle datum and break the walls at the walkways.
const ArtsFourSkin=(()=>{
 const {levels,B,L,R,shell}=ArtsFour;
 const {axis,shellBox:box}=ArtsLink;
 const plaster=0xdfdfd6,white=0xf0efe8,sand=0xdbd4bc,concrete=0xb4b0a3,
  steel=0x7d8180,ink=0x343b3f,brown=0x695340,pale=0xc5c1b7;
 function build(s,r){
  const g=new Batch();
  function glass(a,l,u,lo,hi,n){
   const {q,t}=a;
   const v=(x,h)=>s.v(...q(x,h,-.328));
   const v1=v(l,lo),v2=v(u,lo),v3=v(u,hi),v4=v(l,hi),col=0xb6c9ce;
   const h=Math.round(lo*3),d=Math.round(l*1.231);
   g.tri(v1,v2,v3,col,[d,h,d+n,h,d+n,h+.991],s.i);
   g.tri(v1,v3,v4,col,[d,h,d+n,h+.991,d,h+.991],s.i);
   for(let i=0;i<=n;i++)box(s,...q(lerp(l,u,i/n),(lo+hi)/2,-.297),.054,hi-lo+.053,.126,steel,t);
   box(s,...q((l+u)/2,hi-.38,-.274),u-l,.053,.161,ink,t)
  }
  function bank(i,j,l,u,y,h,a){
   const {q,t}=a,w=u-l,x=(l+u)*.5;
   if(w<.014)return;
   const long=i===3||i===18;
   const returns=i===12||i===11||i===14||i===5||i===16||i===6;
   r.hit(...q(x,y,-.069),w+.034,h,.432,false,t);
   if(w<2.036||!long&&!returns){
    box(s,...q(x,y+h*.5,.011),w+.078,h+.01,.34,j%3===2?0xe5e1d8:plaster,t);
    for(let v of [.52,1.337,2.175,2.967])r.box(...q(x,y+v,.183),w,.017,.009,pale,-t);
    if(w>4.06){
     for(let e of [-1,1])box(s,...q(x+e*.232*w,y+1.868,.217),.327,1.216,.111,0x3d4a52,t)
    }
    return
   }
   const height=y+h;
   const lower=y+(long?.882:1.071),upper=height-(long?.689:.882);
   const m=Math.max(1,Math.round(w/(long?3.458:3.996)));
   const pitch=w/m;
   box(s,...q(x,lower*.5+y*.5-.102,-.171),w+.054,lower-y+.223,.527,plaster,t);
   box(s,...q(x,(upper+height)/2,-.175),w+.075,height-upper+.021,.527,white,t);
   glass(a,l,u,lower-.005,upper+.015,m*(long?3:2));
   for(let n=0;n<=m;n++){
    const x=l+n*pitch;
    const pillar=n===0||n===m||long&&n%3===0;
    const width=pillar?(long?.34:.588):long?.146:.847;
    box(s,...q(x,y+h/2,-.135),width,h+.013,.564,pillar?white:plaster,t);
    if(pillar&&long)box(s,...q(x,y+h*.5,.294),.136,h+.063,.438,white,t);
    if(n===m)continue;
    if(returns&&n%2===1){
     box(s,...q(x+pitch*.5,y+2.616,.16),pitch-1.049,.121,.606,concrete,t)
    }
   }
   if(long){
    const depth=i===3?.961:.713;
    box(s,...q(x,height-.621,.35),w+.237,.23,depth,white,t);
    box(s,...q(x,height-.756,.312),w+.213,.058,depth-.056,0x857d71,t);
    box(s,...q(x,y+.633,.189),w+.053,.097,.572,sand,t);
    for(let k=0;k<2;k++)box(s,...q(x,y+.043+.136*k,.117),w+.12,.041,.107,concrete,t)
   }else box(s,...q(x,lower-.063,.126),w+.062,.116,.197,white,t)
  }
  for(let i=0;i<shell.length;i++){
   const a=axis(...shell[i],...shell[(i+1)%shell.length]);
   const {w,t,q}=a;
   const d=x=>(x-shell[i][0])/a.c;
   for(let j=1;j<levels.length;j++){
    const y=levels[j],h=(levels[j+1]??R)-y;
    const holes=[];
    if(i===12&&j===3)holes.push([(2.008-shell[i][1])/a.s,(-1.819-shell[i][1])/a.s]);
    if(i===14&&j===2)holes.push([d(49.163),d(45.16)]);
    if(i===16&&j===2)holes.push([d(29.31),d(25.886)]);
    let start=0;
    for(let [l,u]of holes){
     bank(i,j,start,l,y,h,a);
     const x=(l+u)/2;
     for(let e of [l,u]){
      box(s,...q(e,y+1.537,-.105),.178,3.095,.545,white,t);
      box(s,...q(e,y+.101,-.075),.207,.283,.616,concrete,t)
     }
     box(s,...q(x,y+2.986,-.071),u-l+.136,.763,.492,white,t);
     start=u
    }
    bank(i,j,start,w,y,h,a)
   }
   if(i===3||i===18||i===11||i===12)box(s,...q(w*.5,R-.137,.393),w+.487,.421,1.723,white,t);
   box(s,...q(w/2,B-.168,.127),w+.093,.376,.697,concrete,t)
  }
  // Twin standing service ribs on the south return near the stair core.
  for(let x of [23.149,26.541]){
   box(s,x,5.058,13.706,.425,25.857,.893,white);
   for(let j of [0,1,2])box(s,x+(j-1)*.081,5.299,14.166,.029,25.347,.039,steel)
  }
  BizGlass.finish(g,'AS4 · sunbreaks and lecture block windows')
 }
 return {build}
})();
