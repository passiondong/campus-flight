'use strict';
// Two paths serve different storeys. The lower path is shaded. The upper
// path is open to the sky, framed by green edges as in the AR43 aerial.
// South steps give the game a continuous loop by MD4. Position inferred.
const FrontierBridge=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y,local}=Frontier;
 const o=PI*.25,mid=-3.393,lo=-123.18,hi=-61.736,pave=0x95938e;
 const pt=(u,v,h)=>{const [x,z]=local(u,v);return [x,h,z]};
 function baseSite(s){
  return WetSciences.axis(new Site(s.b,s.i,s.walls,s.tops,s.f,Tahir.A),Y)
 }
 const q=ps=>ps.map(p=>local(...p));
 function railLine(s,r,ps){
  FrontierShell.edge(s,r,q(ps),L,true,0x828887,.174)
 }
 function north(s,r){

  // The last bay, alongside LT26, steps across the building axes.

  const pad=[[65.091,-3.125],...q([[7.607,-139.164],[7.609,-123.148],[-5.817,-123.133]]),[57.081,11.541],[59.248,-.632],[60.439,-2.089]];
  seaPlate(s,[pad],L-.432,L,cement,stone,grey);
  const roof=[[64.977,-5.486],...q([[4.476,-139.428],[4.433,-126.254],[-5.825,-126.191],[-12.622,-133.445]]),[61.074,-2.637]];
  seaPlate(s,[roof],H-.451,H,dark,smoke,steel);
  edges(roof,(x,z,w,t)=>{
   support(s,x,H-.194,z,w+.073,.647,.178,silver,t);
   for(let j=0;j<6;j++)support(s,x,H-.427+j*.094,z,w+.08,.045,.239,smoke,t)
  });
  railLine(s,r,[[.011,-123.225],[7.456,-123.225],[7.456,-139.01],[-10.755,-139.01]]);
  for(let x of [-8.254,3.993])for(let z of [-137.115,-127.211]){
   let [a,b]=local(x,z);
   for(let k of [0,L])FrontierShell.posts(s,r,a,b,k,k?H-.346:L-.322,.257)
  }
  for(let i=0;i<6;i++){
   const z=-137.847+2.08*i;
   r.lamp(...pt(-3.325,z,H-.526),.181,.082,.204,0xffefcb)
  }
  const name=(title,sub,v,y,dir)=>{
   block(s,r,mid,v,y,3.629,.591,.156,navy);
   r.print.sign(title,...pt(mid,v+dir*.083,y),3.538,.572,dir>0?-o:PI-o,'#1c354e','#fffdf2',sub)
  };
  for(let d of [-1,1])name(d>0?'THE  FRONTIER   ←':'MD4   ↑',d>0?'PITSTOP    /   S16    /    C4':'ACROSS  THE  GREEN',-126.316,L+3.139,d)
 }
 function block(s,r,x,z,y,w,h,d,c,k='stone'){
  r.part(k,...pt(x,z,y),w,h,d,c,-o)
 }
 function span(s,r){
  const a=baseSite(s),width=6.887,west=mid-width/2,east=mid+width/2;
  const head=[[-6.769,-123.417],[.023,-123.417],[.023,-99.173],[7.563,-99.173],[7.563,-87.777],[.023,-87.777],[.023,-61.717],[-6.769,-61.717]];
  seaPlate(a,[head],L-.516,L,0xadb0a7,0xb5b5ae,0x656961);
  const road=(x,z,w,d,y,col=pave)=>block(s,r,x,z,y-.019,w,.067,d,col,'frBridge');
  road(mid,-92.458,3.642,61.404,L);
  road(2.771,-92.945,9.461,3.495,L+.002);
  for(let sign of [-1,1]){
   let X=mid+sign*2.594;
   for(let [b,e]of (sign===1?[[lo,-95.038],[-90.949,hi]]:[[lo,-66.178]])){
    const h=e-b,z=(b+e)/2;
    support(a,X,L-.068,z,1.544,.147,h,0x699139);
    support(a,X+sign*.696,L-.102,z,.193,.628,h,cement);
    support(a,X-sign*.773,L+.018,z,.041,.108,h,dark);
    railLine(s,r,[[X+sign*.609,b],[X+sign*.609,e]]);
    for(let j=0;j<Math.round(h/5.818);j++){
     let v=b+(j+.457)*5.818;
     const u=X-sign*.536;
     a.post(u,L+.337,v,.041,.699,steel);a.post(u,L+.712,v,.068,.142,ink);
     r.lamp(...pt(u,v,L+.738),.089,.091,.093,0xffdf96)
    }
    for(let j=0;j<h*1.48;j++){
     let v=b+.331+j*.672;
     support(a,X+sign*.584,L+.114+.029*Math.sin(j*.318),v,.483,.145+.063*Math.sin(j*.413),.776,j%3===0?0x547738:0x466727)
    }
   }
  }
  // Rail returns on the short MD7 branch. A landing, not a playable interior.
  railLine(s,r,[[-.147,-99.182],[7.369,-99.182],[7.369,-87.918],[-.03,-87.918]]);
  support(a,3.734,L+3.763,-93.627,7.501,.312,11.106,smoke);
  for(let x of [.888,6.722])for(let z of [-88.442,-98.214])a.post(x,L+1.892,z,.167,3.736,white);
  for(let z of [-117.483,-108.836,-99.132,-89.874,-80.895,-71.918,-63.113]){
   for(let d of [-1,1]){
    const x=mid+d*2.667;
    a.post(x,(L-2.391)*.5,z,.326,L+1.967,0xe2e1db);
    const y=height(...a.pt(x,z))-Y;
    a.post(x,y+.114,z,.353,.283,0x888b82)
   }
   r.lamp(...pt(mid,z,L-.561),.493,.047,.226,0xfff0c5)
  }
  FrontierGreen.vines(a,[[west,-122.91],[west,-66.213]],L,4.661);
 }
 function south(s,r){
  const a=baseSite(s);
  // The short upper landing stops shy of the west face of the MD4 stair.
  const u=-6.714,v=-64.643,u0=-17.189,y0=-.312;
  const m=-11.989,l=m-1.143,h=m+1.13,w=2.608;
  const flight=(x,t,zx,b,count)=>steps(r,...local(x,v),...local(zx,v),t,b,w,count,true,0xc6c4b9);
  const half=(L+y0)*.5;
  flight(u0,y0,l,half,15);
  flight(h,half,u,L,15);
  seaPlate(a,[[[l,v-w/2],[h,v-w/2],[h,v+w/2],[l,v+w/2]]],half-.216,half,cement,stone,steel);
  for(let sign of [-1,1]){
   rail(r,q([[l-.046,v+sign*(w*.5-.052)],[h+.045,v+sign*(w*.5-.052)]]),half,false,false);
   a.post(m,half*.5-.427,v+sign*.961,.113,half+.485,white);
   for(let i=0;i<3;i++)support(a,-14.782+i*2.779,.113+i*.784,v+sign*1.078,.471,1.332+i*1.385,.173,stone)
  }
  // Close the shallow wedge under the flight where there is no head room.
  slat(r,local(u0+.091,v),local(m+.889,v),-1.229,.898,2.599,cement,'stone',true);
  railLine(s,r,[[-6.644,-63.255],[-6.644,-61.914],[-.212,-61.914]]);
  const x=mid,z=-62.018;
  r.print.sign('MD4   /   SCIENCE',...pt(x,z-.086,L+1.398),3.71,.521,PI-o,'#324253','#fffede','↓    STEPS    /    TAHIR FOUNDATION BUILDING');
  block(s,r,x,z,L+1.392,3.819,.626,.134,navy);
  for(let u of [-5.061,-1.717])a.post(u,L+.795,z,.052,1.449,steel);

 }
 function build(s,r){north(s,r);span(s,r);south(s,r)}
 return {build,pt,q,baseSite}
})();
