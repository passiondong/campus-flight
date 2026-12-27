'use strict';
// Small cream cladding tiles, charcoal lettering and the projecting
// grey eaves above the old corner stair in the campus photographs.
const LimSkin=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby,seats,rise,step,focus,first,last,upper,lower,head,polar}=LimTjoe;
 function grain(k){
  if(k==='limCeramic')return `
   vec2 p=vec2((roomPos.x+roomPos.z)*.707107,roomPos.y);
   vec2 coord=vec2(4.821,8.416)*p;
   vec2 w=max(fwidth(coord),vec2(.002));
   vec2 g=1.-smoothstep(vec2(.017),vec2(.041)+w*.57,abs(fract(coord+.5)-.5));
   float join=max(g.x*(1.-smoothstep(.31,1.297,w.x)),g.y*(1.-smoothstep(.31,1.297,w.y)));
   float rnd=fract(sin(dot(floor(coord),vec2(13.37,87.092)))*1774.15);
   diffuseColor.rgb*=(1.-.34*join)*(.977+.061*rnd)*(.909+.37*texture2D(roomSurface,p*.147).r);
  `;
  if(k==='limFelt')return `
   vec2 uv=vec2(roomPos.x+roomPos.z,roomPos.y);
   float t=texture2D(roomSurface,uv*vec2(.714,.41)).r;
   float grooving=.5+.5*sin(uv.x*102.);
   diffuseColor.rgb*=(.876+.685*t)*(1.-.177*grooving*(1.-smoothstep(.02,.12,fwidth(uv.x))));
  `
 }
 function illumination(k){
  if(k==='limCeramic')return `
   float sky=(1.-insideNight)*(1.-.244*insideGold);
   float trim=.54+.46*smoothstep(.17,1.637,8.89-roomPos.y);
   outgoingLight=outgoingLight*(.77*trim)+diffuseColor.rgb*(vec3(.155,.139,.083)*insideNight+.218*sky*trim);
  `;
  return `
   vec3 p=roomPos;
   vec2 st=vec2(.5+p.x/44.,.5-(p.z-15.176)/41.711);
   float ao=texture2D(shadeLow,st).r;
   float far=length(p.xz-vec2(0.,43.2));
   float bank=.201*clamp(ceil((far-24.008)/.953),0.,18.);
   float pool=.5+.5*cos(far*1.602);
   float lamp=pow(.5+.5*cos(p.x*2.427),2.);
   float accent=smoothstep(18.,24.,p.z);
   vec3 tint=vec3(1.,.961,.941);
   vec3 bounce=diffuseColor.rgb*((.419+.114*pool+.139*lamp)*tint+vec3(.267,.232,.187)*accent);
   float a=mix(max(.198,ao),1.,smoothstep(.045,.816,p.y-bank));
   float day=(1.-insideNight)*(1.-.244*insideGold);
   float outdoor=max(1.-smoothstep(0.,1.,p.z),smoothstep(12.95,14.,p.x)*(1.-smoothstep(5.,6.5,p.z)));
   float canopy=1.-smoothstep(-.11,.061,p.y);
   float outside=max(outdoor,canopy);
   outgoingLight=(max(vec3(0.),outgoingLight)*(.174+.352*outside)+bounce+outside*diffuseColor.rgb*.143*day)*a;
  `
 }
 function border(s,r){
  function panel(a,b,ref,open=false){
   const [x,z]=a,[u,v]=b,l=Math.hypot(u-x,v-z),q=Math.atan2(v-z,u-x);
   if(l<.008)return;
   const face=(d,h,o)=>[lerp(x,u,d/l)-Math.sin(q)*o,h,lerp(z,v,d/l)+Math.cos(q)*o];
   const stripe=(d,h,w,k,len,off,col)=>support(s,...face(d,h,off),w,k,len,col,q);
   const shop=ref===1||ref===9,lowerY=shop?1.318:-3.611;
   const centre=l*.5;
   if(!open){
    // The outer envelope is also visible from the opposite bus stop.
    stripe(centre,(head+lowerY)*.5,l+.024,head-lowerY,.328,-.165,linen);
    r.hit(...face(centre,lowerY,-.152),l+.034,head-lowerY,.251,false,q);
    if(ref===1||ref===9||ref===0||ref===10){
     const h=head-lowerY-.692;
     r.part('limCeramic',...face(centre,lowerY+h*.5,.023),l,h,.053,linen,-q)
    }
    if(shop){
     const n=Math.ceil(l/1.616);
     for(let i=0;i<n;i++){
      const d=(i+.5)*l/n;
      stripe(d,-.981,l/n+.042,4.546,.192,-.257,0x192a31);
      stripe(d,-.721,l/n-.073,3.201,.168,-.121,i%3?0x333337:0x32383b);
      stripe(d-l*.5/n,-.953,.068,4.553,.187,-.064,0x504e50);
      stripe(d,.956,l/n+.021,.57,.209,-.018,0x272f35);
      if(i%3===0)stripe(d,-.381,l/n-.079,.073,.195,-.004,silver)
     }
     r.hit(...face(centre,-3.734,-.154),l,5.069,.307,false,q);
     if(ref===1){
      r.print.sign('NUS CO-OP   SCIENCE   &   MEDICAL   BOOKSHOP',...face(centre,.952,.114),6.817,.568,-q,'#242625','#d4b982');
      BizType.raised(s,...face(l*.422,head-3.578,.068),q,[['LIM SENG TJOE',4.692,.472,.694,-3.054,.071],['LECTURE THEATRE  LT27',7.36,.472,0,-3.054,.074]],'Lim Seng Tjoe · LT27','charcoal')
     }
    }
   }else stripe(centre,head-.755,l+.031,1.644,.306,-.131,linen);
   for(const [h,w,d,col]of [[head-1.013,.138,.226,shadow],[head-.757,.441,.196,0x9da0a2],[head-.46,.132,.302,shadow],[head-.241,.323,.414,silver],[head+.055,.302,.516,0x606268],[head+.254,.171,.588,grey],[head+.364,.054,.619,ink]]){
    stripe(centre,h,l+.068,w,d,.044,col)
   }
  }
  edges(rim,(x,z,w,q,u,v,p,d,i)=>{
   if(i===4){
    panel([u,v],[13.04,3.537],i);
    panel([13.04,3.537],[13.09,.356],i,true);
    panel([13.09,.356],[p,d],i)
   }else if(i===12){
    panel([u,v],[-1.879,33.191],i);panel([-1.879,33.191],[1.849,33.191],i,true);panel([1.849,33.191],[p,d],i)
   }else panel([u,v],[p,d],i)
  },true);
  // The canopy near the grass sign and the secondary entrance below
  // the screen have usable glazed doors and separate approach slabs.
  r.sideDoor(13.058,upper,1.937,1.877,2.523,1,'LT 27','LIM SENG TJOE');
  r.wall(13.06,1.933,.287,3.194,upper+3.291,head-upper-3.327,stone);
  r.door(0,0,33.194,2.183,2.665,1,'LT 27','LECTURE THEATRE');
  r.wall(0,33.19,3.911,.267,3.549,head-3.55,linen);
  for(let x of [-6.478,-2.848,2.848,6.478])s.post(x,1.115,33.545,.268,4.583,white);
  support(s,0,3.776,34.312,15.781,.376,2.524,stone);
  support(s,0,3.861,35.527,15.797,.38,.226,steel);
  seaPlate(s,[rim],head-.093,head+.459,0xbcbdb8,0x8d908c,0x999691);
  seaPlate(s,[rim],-1.961,-.042,stone,0x747375,0x93918c);
  for(let x of [-7.731,7.705]){
   support(s,x,head+.548,12.453,6.396,.263,12.341,silver);
   for(let j=0;j<7;j++)support(s,x+(j-3)*.833,head+.732,12.462,.122,.127,12.377,smoke)
  }
  support(s,0,head+1.073,28.941,11.063,1.346,5.382,silver);
  for(let x of [-3.992,-1.333,1.333,3.992]){
   s.post(x,head+1.923,28.924,1.074,.42,grey);
   s.post(x,head+2.139,28.924,.854,.079,ink)
  }
 }
 function build(s,r){border(s,r)}
 return {build,grain,illumination}
})();
