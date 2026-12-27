'use strict';
const FrontierShell=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y}=Frontier;
 const grid=0x474b4d,sky=0x929292,paint=0xc3c6c1;
 // Tangent points each side of a corner, with a smooth interpolated
 // arc through them. The skylight appears again on the storey below.
 function soft(ps,d,n=6){
  const out=[];
  for(let i=0;i<ps.length;i++){
   const [x,z]=ps[i];
   const towards=([u,v])=>{
    let f=Math.min(.471,d/Math.hypot(u-x,v-z));
    return [lerp(x,u,f),lerp(z,v,f)]
   };
   let a=towards(ps[(i-1+ps.length)%ps.length]),b=towards(ps[(i+1)%ps.length]);
   for(let j=0;j<=n;j++){
    let u=j/n;
    out.push([lerp(lerp(a[0],x,u),lerp(x,b[0],u),u),lerp(lerp(a[1],z,u),lerp(z,b[1],u),u)])
   }
  }
  return out
 }
 const skyHole=soft(well,.96,6),lightHole=soft(shaft,1.096,7);
 const posts=(s,r,x,z,a,b,rad=.296)=>{
  s.post(x,(a+b)*.5,z,rad,b-a,white);
  for(let j=0;j<2;j++)s.post(x,a+.091+.132*j,z,rad+.019,.121,0xb8b5a8);
  r.shade(x,a,z,rad*2.13,rad*2.13,.931,.92)
 };
 function edge(s,r,points,y,hit=true,c=silver,max=.193,closed=false){
  edges(points,(x,z,w,t,a,b,u,v,i)=>{
   let n=Math.ceil(w/max);
   for(let j=0;j<n;j++)support(s,lerp(a,u,j/n),y+.556,lerp(b,v,j/n),.036,1.081,.036,c);
   support(s,x,y+1.092,z,w+.043,.069,.067,c,t);
   support(s,x,y+.045,z,w+.041,.091,.106,c,t);
   if(hit)r.hit(x,y,z,w+.041,1.134,.093,false,t)
  },closed)
 }
 function plates(s,r){
  seaPlate(s,[outer,lift],-3.393,0,cement,0x8d8c84,grey);
  seaPlate(s,[top,stair,lift,lightHole],L-.415,L,stone,0xc2bfb9,dark);
  seaPlate(s,[roof,skyHole],H-.492,H,smoke,grey,0x616262);
  // Silvery rolled metal edge with a deep graphite shadow under it.
  edges(roof,(x,z,w,a,p,q,u,v,i)=>{
   support(s,x,H-.341,z,w+.071,.789,.207,smoke,a);
   support(s,x,H+.051,z,w+.112,.117,.447,silver,a);
   for(let k=0;k<9;k++)support(s,x,H-.061-.071*k,z,w+.115,.03,.261,0x464a4d,a)
  });
  r.part('frTile',27.259,.001,-2.828,55.244,.026,25.863,0xbdb8af);
  // This transition strip spans the gap between the terrace and
  // the angled pavers. It sits just below the existing finish.
  r.floor(-3.35,8.939,3.392,.777,-.006,.164,0xb7b3ab,'frTile');
  r.part('frTile',-7.846,.002,3.341,11.999,.028,10.081,0xbfbdb3);
  r.part('frWalk',29.133,L-.006,-3.487,45.684,.044,5.988,0xd1d0c9);
  for(let k of [0,1]){
   const y=k?L:0;
   for(let j=0;j<(k?8:7);j++)posts(s,r,k?6.791+j*6.818:6.054+j*8.386,k?-1.316+j*.111:-11.263,y,k?H-.422:L-.317,k?.232:.322)
  }
  // The white low columns track the angled lip rather than the
  // orthogonal seating grid. A clear path and thin yellow line run out front.
  const front=[[.441,8.752],[18.26,8.752],[44.908,21.462],[46.664,21.512],[56.935,11.113]];
  for(let j=0;j<4;j++)posts(s,r,.368+5.968*j,8.792,0,L-.362,.319);
  for(let j=1;j<=5;j++)posts(s,r,18.286+j*5.31,8.778+j*2.546,0,L-.362,.324);
  for(let j=0;j<3;j++)posts(s,r,47.109+j*4.153,20.931-j*4.173,0,L-.369);
  edges(front,(x,z,w,a,p,q,u,v,i)=>{
   const sn=Math.sin(a),c=Math.cos(a);
   support(s,x-.832*sn,.016,z+.832*c,w+.458,.024,.076,0xf4b12b,a);
   support(s,x-(i<2?.792:.576)*sn,L-.379,z+(i<2?.792:.576)*c,w+.377,.347,1.323,0xc7c8c3,a);
   for(let j=0;j<Math.round(w/1.424);j++){
    let f=(j+.5)*1.421/w;
    let u0=lerp(p,u,f)-sn*.72,v0=lerp(q,v,f)+c*.72;
    support(s,u0,L-.173,v0,1.397,.651,.86,0xb9bcb9,a)
   }
  },false);
  edge(s,r,[[.013,9.298],[17.88,9.308],[44.625,22.246],[45.893,22.317],[47.046,21.728],[57.192,11.707]],L,true,0x6c6f69,.162);
  edge(s,r,lightHole,L,true,0xa8a99f,.146,true);
  edge(s,r,skyHole,H,false,silver,.214,true);
  for(const [j,a]of [[L,lightHole],[H,skyHole]]){
   s.belt(a,a,j-.793,j+.132,0xe8e1cf);
   edges(a,(x,z,w,t)=>support(s,x,j-.086,z,w+.011,.194,.107,0xb5b4a7,t))
  }
 }
 function ceiling(s,r){
  const dark=0x3e4245;
  const box=(u,v,w,d)=>r.part('soffit',u,L-.482,v,w,.146,d,dark);
  box(29.356,-1.784,47.34,22.361);
  box(-2.183,3.655,23.687,8.953);
  box(36.291,11.736,17.581,4.986);
  for(let j=0;j<10;j++){
   const x=6.472+j*5.026,span=Math.max(9.048,Math.min(19.669,9.041+(x-17.884)*.444));
   support(s,x,L-.607,(span-12.88)*.5,.147,.297,span+12.88,grid);
   for(let k=0;k<9;k++){
    const z=-11.749+k*3.695;if(z>span-1)break;
    for(let a of [-.889,1.75]){
     support(s,x+a,L-.606,z,.312,.12,.312,ink);
     r.lamp(x+a,L-.683,z,.195,.043,.182,0xffedc7)
    }
   }
   for(let a of [-1.752,1.717])support(s,x+a,L-.588,(span-12.88)*.5,.084,.072,span+12.72,0x858681)
  }
  for(let z of [-12.21,-7.138,-1.127,4.712,8.933])support(s,29.054,L-.623,z,47.009,.209,.204,0x535151);
  for(let j=0;j<8;j++){
   const x=-10.183+j*9.288;
   for(let v of [-11.331,-8.479,-5.134,-1.293]){
    if(x> -1&&x<6&&v> -8)continue;
    support(s,x,H-.568,v,.549,.155,.404,0x4f5050);
    r.lamp(x,H-.662,v,.368,.051,.237,0xffebc8)
   }
  }
  for(let j=0;j<12;j++){
   let x=8.473+4.102*j;
   support(s,x,H+.026,-6.817,.058,.141,12.874,0x70787b)
  }
 }
 function build(s,r){plates(s,r);ceiling(s,r)}
 return {edge,posts,plates,soft,skyHole,lightHole,build}
})();
