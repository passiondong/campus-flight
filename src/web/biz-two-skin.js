'use strict';
// Continuous light spandrels, blue-grey projecting piers, buff cement
// boards and recessed horizontal louvres. The sides facing CP11A and
// the bus stops have different window bands and different sign bays.
const BbaSkin=(()=>{
 const {F,M,L,U,V,H,T:roof,levels,alpha,north}=BizTwo;
 const {axis,shellBox:box}=ArtsLink;
 const {glazing}=HonSkin;
 const white=0xe8e7e0,ivory=0xd5d3cc,ash=0xaaaead,blue=0x839097,sill=0xbabbb7,grey=0x626966,
  iron=0x4b504f,grille=0x3b4346,rail=0x979b98,shadow=0x373c3d,steel=0x76858a,edge=0x878a86;
 function panel(s,r,a,left,right,y,top,col=white,off=.002,d=.291){
  const {q,t}=a,w=right-left,h=top-y;
  if(w<.005||h<.003)return;
  box(s,...q((left+right)/2,(y+top)/2,off),w+.033,h+.012,d,col,t);
  r.hit(...q((left+right)/2,y,off),w,h,d,false,t)
 }
 function sillBand(s,r,a,l,v,y,b,g,f,j,open=false,screen=false,screened=false){
  const {q,t}=a,w=v-l,x=l+w*.5;
  if(w<.035)return;
  if(w<1.848||f==='end'&&j===0){panel(s,r,a,l,v,y,b,white);return}
  const col=j===1?0xb6c5c4:j===2?0xc1c2b7:j===0?0x9dabad:0xa1afac;
  if(j===0&&f==='back'&&v>59&&v<74){panel(s,r,a,l,v,y,b,ivory);return}
  const porch=f==='front'||f==='back'&&j>=3||screen;
  const bottom=porch?.957:.729,head=porch?.816:.57;
  const lo=y+bottom,hi=b-head;
  panel(s,r,a,l,v,y-.158,lo,j===0?ivory:white);
  panel(s,r,a,l,v,hi,b-.114,white);
  const margin=Math.min((j>=3?.191:.091),w*.106);
  const left=l+margin,right=v-margin;
  if(margin>.184)for(let u of [left,right])panel(s,r,a,u-margin,u+margin,lo,hi,white);
  const depth=porch?-.432:-.09;
  const A=axis(...a.p(left,depth),...a.p(right,depth));
  glazing(s,r,g,A,0,A.w,lo,hi,open,col);
  box(s,...q(x,lo+.014,.113),w+.033,.085,.42,sill,t);
  box(s,...q(x,hi+.04,.169),w+.054,.094,.518,ivory,t);
  box(s,...q(x,hi-.102,.132),w-.041,.112,.418,grey,t);
  box(s,...q(x,y+.028,.173),w+.026,.044,.072,ash,t);
  if(porch){
   // Reveal soffit under each eyebrow, vertical returns, deep shadows.
   box(s,...q(x,hi-.051,-.219),w,.115,.933,iron,t);
   box(s,...q(x,lo-.029,-.264),w,.087,.781,ash,t);
   box(s,...q(x,hi-.211,-.202),w-.15,.188,.132,shadow,t);
   for(let k of [l+.179,v-.179])box(s,...q(k,(hi+lo)*.5,-.245),.16,hi-lo,.708,blue,t);
   if(j>=3){
    r.box(...q(x,lo+.292,.146),w-.216,.048,.051,rail,-t);
    for(let k=0;k<w-.216;k+=.419)r.box(...q(k+l+.274,lo+.154,.146),.027,.306,.041,blue,-t)
   }
  }else{
   box(s,...q(x,hi-.39,.012),w-.076,.061,.101,grey,t);
   for(let c of [l+.212,v-.212])box(s,...q(c,(lo+hi)/2,.011),.069,hi-lo,.169,blue,t)
  }
  if(screened){
   for(let i=0;i<3;i++){
    const u=l+(i+.5)*w/3;
    box(s,...q(u,hi-.668,.652),.052,1.586,.054,iron,t);
    r.beam(q(u,hi-.239,.612),q(u,hi+.414,.124),.053,steel)
   }
   for(let i=0;i<11;i++)r.box(...q(x,hi-.113-.091*i,.681),w-.377,.044,.114,grille,-t,-.193);
   box(s,...q(x,hi-.659,.648),w-.369,1.006,.042,0x50575a,t)
  }
  const cap=j===5&&f!=='end';
  if(cap){
   box(s,...q(x,b-.066,.453),w+.056,.235,1.244,0xbcbeb8,t);
   box(s,...q(x,b+.06,1.024),w+.093,.096,.144,grey,t);
   for(let i of [.226,.766]){
    const u=l+i*w;
    r.beam(q(u,b-.177,.921),q(u,b-.841,.157),.084,edge)
   }
  }
 }
 function sign(s,r,a,l,v,y,b,high=false){
  const {q,t}=a,w=v-l,x=l+w/2;
  panel(s,r,a,l,v,y-.168,b-.113,white,.011,.316);
  box(s,...q(x,y+.023,.213),w+.036,.142,.461,ivory,t);
  box(s,...q(x,b-.233,.212),w+.036,.184,.473,sill,t);
  const cap=high?.698:.627;
  BizType.raised(s,...q(x,(b+y)*.5-.467,.18),t,[['BIZ2',2.136,cap,.157,-1.068,.115]],'BIZ2 · Business Link',true)
 }
 function pier(s,r,a,u,y,b,side=.55){
  const {q,t}=a;
  const h=b-y;
  box(s,...q(u,y+h/2,.245),side,h,.544,blue,t);
  r.hit(...q(u,y,.268),side,h,.581,false,t);
  box(s,...q(u,b-.228,.284),side+.109,.381,.663,ivory,t);
  box(s,...q(u,b+.011,.292),side+.193,.107,.667,grey,t);
  for(let hi of levels){
   if(hi<y+.216||hi>b-.416)continue;
   box(s,...q(u,hi-.021,.511),side+.021,.052,.061,0x6d797b,t)
  }
 }
 function southern(s,r,g){
  const front=axis(...alpha[0],...alpha[1]),back=axis(...alpha[2],...alpha[3]);
  for(let f of [0,1]){
   const a=f?back:front,side=f?'back':'front';
   const u=x=>f?alpha[2][0]-x:x-alpha[0][0],ref=f?38.787:40.427;
   const grid=[0,a.w];
   for(let i=-7;i<=7;i++){
    const x=u(ref+(i+.5)*7.258);
    if(x>1.095&&x<a.w-1.247)grid.push(x)
   }
   grid.sort((x,y)=>x-y);
   for(let j=1;j<6;j++){
    const y=levels[j],b=levels[j+1];
    for(let i=1;i<grid.length;i++){
     const l=grid[i-1],v=grid[i],x=l+(v-l)*.5,offset=u(ref)-x;
     if(Math.abs(offset)<.12&&j===(f?4:5)){sign(s,r,a,l,v,y,b,!f);continue}
     if(!f&&j===5&&Math.abs(offset)<20.1){panel(s,r,a,l,v,y-.155,b-.11,white);continue}
     const shutters=(f?offset< -3.6:offset< -6.1)&&j===4;
     const open=!f&&j>=3&&(Math.abs(offset)>13);
     sillBand(s,r,a,l,v,y,b,g,side,j,open,false,shutters)
    }
   }
   const cuts=f?[alpha[3][0],11.586,18.931,26.187,31.789,45.358,51.821,58.715,65.297,71.753,79.441,86.615,alpha[2][0]]:
      [alpha[0][0],2.164,9.343,16.752,22.133,26.652,33.454,47.075,54.482,61.838,69.137,76.391,83.595,alpha[1][0]];
   for(let j=0;j<cuts.length-1;j++){
    const i=cuts[j],k=cuts[j+1],x=(i+k)/2;
    let l=u(f?k:i),v=u(f?i:k);
    if(x>33&&x<45){
     panel(s,r,a,l,v,M-.491,M-.027,white);
     box(s,...a.q((l+v)*.5,M-.491,.225),v-l,.081,.616,steel,a.t);
     continue
    }
    if(!f&&i===22.133){
     panel(s,r,a,l,v,2.806,M-.129,white);
     for(let t of [l,v]){
      box(s,...a.q(t,1.402,.072),.396,2.844,.408,grey,a.t);
      r.hit(...a.q(t,0,.074),.427,2.848,.433,false,a.t)
     }
     continue
    }
    if(f&&x>=58&&x<72)continue;
    sillBand(s,r,a,l,v,0,M,g,side,0,!f&&x<33)
   }
   for(let t of grid.slice(1,-1)){
    const x=f?alpha[2][0]-t:t+alpha[0][0];
    let y=x>31.561&&x<47.197?M-.287:-1.093;
    if(x>58.32&&x<72.502&&f)y=L-.175;
    if(!f&&x>21.773&&x<27.116)y=M-.311;
    pier(s,r,a,t,y,(!f&&Math.abs(x-ref)<20.187)?H+.026:roof+.111)
   }
   for(let i=1;i<6;i++){
    const y=levels[i];
    box(s,...a.q(a.w*.5,y-.196,.113),a.w+.037,.086,.159,ash,a.t)
   }
  }
  end(s,r,g,axis(...alpha[1],...alpha[2]));
  for(let x of [-3.857,89.837])r.wall(x,9.787,.731,.819,0,roof,white);
  r.wall(89.873,-9.55,.78,.816,0,roof,white)
 }
 function end(s,r,g,a){
  panel(s,r,a,0,a.w,0,roof,white,-.003,.271);
  for(let k of [-1,1]){
   const t=a.w*.5+k*1.051;
   box(s,...a.q(t,roof*.495,.161),1.739,roof-.554,.113,sill,a.t);
   for(let i=1;i<6;i++)for(let j=0;j<4;j++){
    const y=levels[i]+1.739+j*.16;
    box(s,...a.q(t,y,.253),1.267,.078,.116,iron,a.t)
   }
  }
 }
 function teaching(s,r,g){
  for(let i of [1,3]){
   const a=axis(...north[i],...north[(i+1)%4]),west=i===3;
   const n=west?9:8;
   for(let j=0;j<6;j++){
    const y=levels[j],b=levels[j+1];
    for(let k=0;k<n;k++){
     const l=a.w*k/n,v=a.w*(k+1)/n;
     const library=k===6&&(j===1||j===2),computing=k===1&&(j===2||j===3);
     if(west&&(library||computing)){
      const start=library?-40.484:-81.038,stop=library?-36.623:-77.324;
      const left=(start-north[3][1])/a.s,right=(stop-north[3][1])/a.s;
      panel(s,r,a,l,left,y-.154,b-.147);
      panel(s,r,a,right,v,y-.154,b-.147);
      panel(s,r,a,left,right,y+2.837,b-.147);
      box(s,...a.q((left+right)*.5,y+2.828,.024),right-left,.107,.446,grey,a.t);
      for(let val of [left,right])box(s,...a.q(val,y+1.41,.012),.097,2.835,.408,grey,a.t);
      continue
     }
     const glass=west&&j>1&&j<5&&k%3===0;
     sillBand(s,r,a,l,v,y,b,g,west?'back':'front',j,glass,j===4,!west&&j===4&&k<4)
    }
   }
   for(let k=1;k<n;k++)pier(s,r,a,a.w*k/n,-1.081,roof+.069);
   for(let i of [0,a.w])box(s,...a.q(i,roof*.467,.067),.511,roof+1.337,.356,sill,a.t)
  }
  end(s,r,g,axis(...north[2],...north[3]))
 }
 function build(a,ar,b,br){
  const g=new Batch();southern(a,ar,g);teaching(b,br,g);
  BizGlass.finish(g,'BIZ2 · grey ribbon windows')
 }
 return {build,panel,pier,sillBand}
})();
