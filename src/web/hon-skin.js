'use strict';
// Granite tiles and deep lintels, with a bronze sunscreen on the
// upper level. Vertical fins shade the eastern arrival terrace.
const HonSkin=(()=>{
 const {F,W,M,U,R,T,shell,west}=HonBuilding;
 const {axis,shellBox:box}=ArtsLink;
 const ivory=0xe5ded3,white=0xf1ede6,stone=0xcac8c3,slab=0x888b89,iron=0x4e5558,
  cap=0x74644f,bronze=0x5e493e,teak=0x864f33,tau=0x987256;
 function pour(s,r,a,l,v,y,b,tone=ivory,offset=0){
  const {q,t}=a,w=v-l,x=(l+v)/2,h=b-y;
  if(w<.005||h<.005)return;
  box(s,...q(x,y+h/2,offset-.062),w+.028,h+.007,.406,tone,t);
  r.part('clad',...q(x,y+h/2,offset+.162),w+.026,h+.014,.091,tone,-t);
  r.hit(...q(x,y,offset),w,h,.464,false,t)
 }
 function glazing(s,r,glass,a,l,v,y,b,clear,colour=0xbbc6c6){
  if(v-l<.032||b-y<.061)return;
  const {t,q}=a,w=v-l,h=b-y,x=(l+v)*.5,n=Math.max(1,Math.round(w/1.637));
  if(clear){
   r.part('glass',...q(x,y+h*.5,-.14),w+.057,h,.044,0xadd7d9,-t)
  }else{
   const p=(u,f)=>s.v(...q(u,f,-.142));
   const A=p(l,y),B=p(v,y),C=p(v,b),D=p(l,b);
   const d=Math.round(y),e=Math.round(l);
   glass.tri(A,B,C,colour,[e,d,e+n,d,e+n,d+.989],s.i);
   glass.tri(A,C,D,colour,[e,d,e+n,d+.989,e,d+.989],s.i)
  }
  r.hit(...q(x,y,-.122),w+.055,h,.138,false,t);
  for(let j=0;j<=n;j++)box(s,...q(l+j*w/n,y+h*.5,-.089),.082,h+.042,.164,iron,t);
  for(let high of [y+.012,b-.034])box(s,...q(x,high,-.088),w+.026,.082,.198,iron,t);
  if(h>2.314)box(s,...q(x,b-.51,-.083),w+.036,.057,.164,0x62615f,t)
 }
 function screen(s,r,a,l,v,y,b,bronzeLook=false){
  const {q,t}=a,x=(l+v)*.5,w=v-l,h=b-y;
  if(bronzeLook){
   const n=Math.round(w/1.382);
   for(let k=0;k<=n;k++)box(s,...q(l+w*k/n,y+.5*h,.288),.083,h+.136,.549,0x8f8980,t);
   for(let j=0;j<4;j++)box(s,...q(x,y+j*h/3,.274),w+.079,.056,.599,cap,t);
   const m=Math.round(h/.121);
   for(let k=0;k<m;k++)r.part('stone',...q(x,y+(k+.31)*h/m,.476),w+.007,.039,.156,k%4===1?0x56403a:bronze,-t,-.474);
   box(s,...q(x,b+.093,.208),w+.231,.148,.976,white,t)
  }else{
   const n=Math.max(2,Math.round(w/1.561));
   for(let j=0;j<=n;j++)box(s,...q(l+j*w/n,(y+b)*.5,.423),.134,h+.073,1.123,white,t);
   for(let f of [y,b])box(s,...q(x,f,.254),w+.134,.111,.851,white,t)
  }
 }
 function build(s,r){
  const g=new Batch();
  function edge(i){
   const a=axis(...shell[i],...shell[(i+1)%shell.length]),{q,w,t}=a;
   function panels(l,v,y,b,WingW){
    let span=v-l,x=(l+v)*.5,height=b-y;
    if(span<.02)return;
    if(i===21&&y>=W||i===17&&y>=W||[1,2,3,4,7,8,10,11,13,15,16,18,20].includes(i)){
     pour(s,r,a,l,v,y,b,ivory);return
    }
    if(i===12||i===9||i===14){
     const gap=Math.max(1.527,span*.332);
     if(gap*2<span){
      pour(s,r,a,l,l+gap,y,b);pour(s,r,a,v-gap,v,y,b);
      glazing(s,r,g,a,l+gap,v-gap,y+.217,b-.264,false);
      pour(s,r,a,l+gap,v-gap,y,y+.249);pour(s,r,a,l+gap,v-gap,b-.296,b)
     }else pour(s,r,a,l,v,y,b);
     return
    }
    if(span<2.152){pour(s,r,a,l,v,y,b);return}
    const edge=i===0&&y>=U?Math.min(2.354,span*.179):Math.min(.876,span*.192);
    const o=l+edge,p=v-edge;
    let bot=y+(y===R?.336:y===U?.789:.195),head=b-.641;
    const clear=y===M||y===F&&i!==21||y===W&&i===0;
    if(i===21&&y===F)bot=y+.134;
    pour(s,r,a,l,v,y,bot,ivory);
    pour(s,r,a,l,v,head,b,ivory);
    for(let [u,m]of [[l,o],[p,v]])pour(s,r,a,u,m,bot,head);
    glazing(s,r,g,a,o,p,bot,head,clear,y===R?0x866957:0xa3bac4);
    if(y===R||y===U&&span>5.78)screen(s,r,a,o,p,bot,head,y===R);
    if(y===F&&i===21)for(let j=1;j<6;j++)box(s,...q(l+j*span/6,(y+b)*.5,.021),.56,b-y,.756,stone,t);
    box(s,...q(x,b-.31,.177),span+.047,.058,.271,0xaca69b,t)
   }
   const left=i!==0&&i!==6&&i>=13;
   const cuts=i===0?[0,19.46,53.856]:i===6?[0,w]:[0,w];
   if(i===5||i===19)return;
   for(let m=1;m<cuts.length;m++){
    const l=cuts[m-1],v=Math.min(cuts[m],w),westSide=i===0?m===1:left;
    const ys=[F,westSide?W:M,U,R,T];
    for(let h=0;h<4;h++){
     const y=ys[h],b=ys[h+1];
     let L=l,E=v;
     if(i===0&&y===W){
      L=8.386;E=12.949;
      pour(s,r,a,L,E,y+3.128,b,ivory);
      r.box(-16.445,W+3.047,24.932,4.621,.168,.439,slab)
     }else if(i===6&&y===U){
      L=17.971;E=22.095;pour(s,r,a,L,E,y+2.925,b)
     }else {panels(l,v,y,b,westSide);continue}
     panels(l,L,y,b,westSide);panels(E,v,y,b,westSide)
    }
   }
  }
  for(let i=0;i<shell.length;i++)edge(i);
  east(s,r,g);
  porch(s,r,g);
  BizGlass.finish(g,'Hon Sui Sen · bronze and grey glazing')
 }
 function east(s,r,g){
  const a=axis(...shell[5],...shell[6]),{w,q,t}=a;
  const l=2.407,v=w-2.553;
  for(let [x,b]of [[0,l],[v,w]])pour(s,r,a,x,b,F,T,ivory);
  // Recess the doors at the back of the drop-off. Leave the middle
  // open so the lower level can be entered from the foot of the ramp.
  pour(s,r,a,l,v,3.256,M+.14,ivory);
  box(s,...q(w/2,M+.278,.156),v-l+.113,.288,.453,stone,t);
  glazing(s,r,g,a,l,v,M+.277,U-1.079,false);
  pour(s,r,a,l,v,U-1.079,U+.288);
  box(s,...q(w/2,U-.853,.156),v-l+.257,.14,.529,0xaba49c,t);
  glazing(s,r,g,a,l,v,U+.328,R-.531,false);
  screen(s,r,a,l,v,U+.256,R-.4,false);
  pour(s,r,a,l,v,R-.54,R+.064);
  glazing(s,r,g,a,l,v,R+.01,T-.218,false,0xab9386);
  screen(s,r,a,l,v,R-.456,T-.278,true);
  pour(s,r,a,l,v,T-.246,T+.182);
  for(let [x,u]of [[l,l+.869],[v-.862,v]])pour(s,r,a,x,u,F,3.511);
  // Vertical blade sign and roof return at the corner by the bus stop.
  box(s,35.271,T+.421,8.349,2.019,.981,3.201,ivory);
  for(let k=0;k<5;k++)box(s,36.297,T+.413+k*.066,8.287,.066,.029,1.529,iron)
 }
 function porch(s,r,g){
  const a=axis(...shell[19],...shell[20]),{w,t,q}=a;
  pour(s,r,a,0,w,F-.09,W-.107,white);
  const l=.21,v=w-.2;
  for(let [x,p]of [[0,l],[v,w]])pour(s,r,a,x,p,W,U+.2);
  for(let [x,p]of [[l,3.038],[7.023,v]])glazing(s,r,g,a,x,p,W+.013,U-.982,true);
  glazing(s,r,g,a,l,v,W+3.037,U-.447,true);
  pour(s,r,a,l,v,U-.484,U+.575,white);
  // Stacked light court over the upper western landing.
  for(let [y,b]of [[U,R],[R,T]]){
   glazing(s,r,g,a,0,w,y+.593,b-.693,true);
   pour(s,r,a,0,w,y,y+.628,ivory);pour(s,r,a,0,w,b-.709,b,ivory);
   box(s,...q(w/2,b-.347,.461),w+.162,.212,1.341,stone,t)
  }
  const u=-25.738,z=-1.735;
  r.part('clad',u,U+.851,z,7.663,2.242,10.274,ivory);
  r.hit(u,U-.228,z,7.835,2.288,10.264);
  box(s,u,U-.281,z,7.882,.164,10.451,0xb9b4ae);
  box(s,u,U+2.013,z,7.981,.113,10.456,0xacac9d);
  for(let k=0;k<4;k++)for(let i=0;i<3;i++){
   const x=-22.977-i*2.612,v=-5.326+k*2.415;
   r.part('disc',x,U-.365,v,.118,.055,.118,slab);
   r.lamp(x,U-.401,v,.128,.017,.128,0xe3f8ff)
  }
 }
 return {build,glazing,pour,screen}
})();
