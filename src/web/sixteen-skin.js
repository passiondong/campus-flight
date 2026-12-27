'use strict';
// S16 ribbon windows and aluminium rainscreen. The tall L and the lower
// LT31 volume follow separate parts of a single mapped footprint.
const SixteenSkin=(()=>{
 const {X,Z,A,uv,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  Y,L,delta,U,F,N,H,floors,end,left,right,back,porch,gate,bend,coat,shell,lilac,blue,deep,steelBlue,lift,at}=ScienceSixteen;
 const north=-75.711,shadow=0x4d5560,edge=0xb1b8bf;
 const hull=[[left,back],[right,back],[right,porch],[bend,porch],[bend,north],[left,north]];
 const top=s=>seaPlate(s,[hull],H-.349,H+.252,lilac,0xa2a8ac,0xbac0ba);
 function face(s,b,id,p,q,start,panes,tower=[],spots=[]){
  const [x,z]=p,[u,v]=q,w=Math.hypot(u-x,v-z),t=Math.atan2(v-z,u-x),c=Math.cos(t),a=Math.sin(t);
  function pos(k,h=0){return [x+k*c-h*a,z+k*a+h*c]}
  function strip(from,to,y,d,len,color,off){
   const [A,B]=pos((from+to)*.5,off);
   support(s,A,y,B,to-from,d,len,color,t)
  }
  const min=start?L+(start-1)*delta:0;
  strip(0,w,(H+min)*.5,H-min,.194,coat,-.112);
  if(start===0){
   strip(0,w,-1.369,2.833,.219,stone,-.124)
  }
  const count=Math.round(w/1.559);
  for(let j=0;j<=count;j++){
   let f=w*j/count;
   strip(f-.011,f+.011,(H+min)*.5,H-min,.019,0xb5bbc3,-.006)
  }
  for(let j=start;j<9;j++){
   const y=j?L+(j-1)*delta:0,h=j?delta:L;
   strip(-.047,w+.045,y+.117,.211,.041,blue,.033);
   strip(-.042,w+.051,y+.251,.067,.063,0xabb2b9,.029);
   for(let [l,r]of panes){
    const width=r-l,n=Math.round(width/1.464),low=y+h*.346,high=y+h*.793;
    b.face(...pos(l,.049),...pos(r,.049),low,high-low,n,1,id*10,j);
    for(let y0 of [low,high])strip(l-.041,r+.041,y0,.069,.063,shadow,.081)
   }
   for(let [u,v,r]of spots){
    const h0=y+1.271;
    const g=r===1?1.357:.929;
    b.face(...pos(u,.063),...pos(v,.063),h0,g,Math.ceil(v-u),1,id*30,j)
   }
  }
  for(let [from,to]of tower){
   const n=Math.max(2,Math.round((to-from)/1.45));
   b.face(...pos(from,.095),...pos(to,.095),min,H-min,n,9-start,id*40);
   for(let j=0;j<=n;j++){
    let x=lerp(from,to,j/n);
    strip(x-.023,x+.023,(min+H)*.5,H-min,.051,deep,.134)
   }
  }
  strip(-.044,w+.056,H+.225,.392,.234,shell,.037)
 }
 function tower(s,b){
  top(s);
  face(s,b,0,hull[0],hull[1],2,[[21.511,51.143]],[[14.694,18.247],[51.159,55.731]],[[2.784,4.327],[11.636,12.986,1],[19.738,20.603]]);
  face(s,b,1,hull[1],hull[2],0,[[3.331,9.981]],[],[[1.339,1.988]]);
  face(s,b,2,hull[2],hull[3],2,[[4.667,42.314]],[[.065,4.669]]);
  support(s,bend-.131,(U+F)*.5,(north+gate)*.5,.256,F-U,gate-north,shell);
  face(s,b,3,hull[3],hull[4],4,[[5.704,26.443]],[[.036,5.695],[26.417,30.778]],[[31.442,32.446]]);
  face(s,b,4,hull[4],hull[5],2,[[2.131,16.711]],[[.163,1.938]]);
  face(s,b,5,hull[5],hull[0],0,[[2.931,42.517]],[[34.611,37.798]],[[44.653,45.14]]);
  // White west stair return to the canteen, with its narrow service lights.
  s.block(2.063,back+.664,7.714,1.357,-1.047,H+1.668,0,shell,silver);
  for(let j=1;j<9;j++){
   const y=L+(j-1)*delta;
   support(s,2.114,y+.121,back+1.352,7.887,.194,.105,blue);
   b.face(.795,back+1.391,3.221,back+1.391,y+1.331,1.002,3,1,41,j);
   support(s,1.997,y+1.798,back+1.452,.063,1.112,.092,deep)
  }
  for(let x of [.288,2.319,4.492])support(s,x,H*.514,back+1.355,.027,H-.434,.05,lilac);
  for(let [x,z,w,d]of [[6.681,-59.557,13.481,27.315],[6.612,-35.257,13.904,10.136],[31.172,-35.843,32.618,11.328],[54.45,-35.48,8.269,11.134]]){
   s.block(x,z,w,d,H+.19,.447,0,lilac,0xb6babc);
   for(let i=0;i<4;i++)support(s,x,H+.771,z+(i-1.5)*d*.213,w-.656,.268,d*.172,0x989ea4)
  }
  for(let x of [11.51,19.7,37.14,54.777])s.block(x,-34.748,5.249,6.341,H+.547,1.767,0,shell,lilac)
 }
 function podium(s,b,r){
  const z0=-52.083,width=7.759,lo=gate,hi=porch,top=F+.057;
  const box=(x,z,w,d,y,h,c)=>support(s,x,y+h/2,z,w,h,d,c);
  // LT31 overhang. The two large black strips bow forward at the centre.
  s.block(28.017,-53.006,21.567,20.87,top-.431,.599,0,coat,silver);
  s.block(28.067,-53.012,20.804,20.309,top+.155,.198,0,lilac,0xb3b4b6);
  const ax=t=>end+.24+.334*Math.cos(t*PI*.5);
  for(let side of [-1,1]){
   let x=side>0?hi:lo;
   const bound=z0+width*.5*side,A=Math.min(bound,x),B=Math.max(bound,x),m=(A+B)*.5;
   box(end,m,.166,B-A+.056,0,top-.259,coat);
   for(let j=0;j<=5;j++){
    let z=lerp(A,B,j/5);
    box(end+.105,z,.016,.041,.059,top-.213,edge)
   }
   for(let y of [L,U,U+delta]){
    box(end+.098,m,.054,B-A,y,.236,y===U?edge:blue);
    box(end+.091,m,.054,B-A,y-.127,.098,0xb7bac4)
   }
   box(end+.077,bound+side*.279,.763,.604,-.374,top+.631,coat);
   if(side>0){
    b.face(end+.152,B,end+.152,A+.511,L+.471,1.559,5,1,110,1)
   }else for(let j=0;j<14;j++)box(end+.132,m-.342,.069,B-A-1.898,L+.752+j*.133,.059,silver);
   for(let j=0;j<6;j++){
    let k=(j-2.5)*.521;
    box(end+.117,m+k,.129,.049,.062,2.735,steel);
    box(end+.118,m+k,.149,.131,2.641,.051,white)
   }
   const x0=bend+.041,x1=end+.034;
   box((x0+x1)/2,x,(x1-x0),.239,U,top-U,coat);
   for(let j=0;j<12;j++){
    const u=lerp(x0,x1,j/11);
    box(u,x+.14*side,.045,.057,U,top-U-.098,edge)
   }
   for(let y of [U,U+delta])box((x0+x1)/2,x+.154*side,x1-x0,.082,y,.254,blue)
  }
  for(let j=0;j<9;j++){
   const l=lerp(-1,1,j/9),h=lerp(-1,1,(j+1)/9);
   const x=ax(l),a=z0+l*(width/2),u=ax(h),v=z0+h*(width/2),w=Math.hypot(u-x,v-a),t=Math.atan2(v-a,u-x);
   for(let [y,bottom]of [[4.022,5.631],[8.427,10.529],[14.722,16.506]])
    support(s,(x+u)*.5,(y+bottom)*.5,(v+a)*.5,w+.019,bottom-y,.169,shell,t);
   for(let [y,H]of [[5.579,2.873],[10.508,4.264]])b.face(u+.091,v,x+.091,a,y,H,1,1,22+j,2);
   support(s,x+.106,10.214,a,.022,12.118,.027,j===0?white:0x9b9e9f);
   support(s,x+.034,16.518,a,.146,.053,.894,0xb5b8ba)
  }
  for(let z of [z0-3.828,z0+3.821])box(end+.116,z,.968,.421,-.662,5.958,white);
  s.sign('S16',end+.719,15.487,z0,1.688,.912,'#1d2730',PI/2);
  s.sign('SCIENCE  AUDITORIUM',end+.164,13.691,-59.695,6.398,.634,'#15202d',PI/2);
  s.sign('LT 31',end+.169,13.078,-59.655,1.827,.693,'#1a232c',PI/2);
  b.face(37.889,-63.554,23.632,-63.554,U+1.135,1.103,11,1,142,4);
  // The drive cuts through the lower front of the annex.
  for(let z of [-45.427,-60.727])r.wall(38.662,z,.464,5.822,-.227,4.441,0x96a6a5);
  r.wall(38.602,-57.765,.401,1.317,-.219,4.442,stone);
  r.wall(38.642,-47.899,.389,1.187,-.178,4.421,stone)
 }
 function base(s,b){
  // Closed technical zones stay outside the public lift lobby.
  s.block(.712,-52.182,5.071,47.084,-3.435,H+3.357,0,lilac,shell);
  s.block(10.222,-72.132,14.186,6.928,-3.144,H+3.004,0,lilac,shell);
  s.block(10.208,-62.555,14.188,4.408,-.843,H+.751,0,lilac,stone);
  for(let x of [3.349,8.672,14.578]){
   for(let z of [-68.275,-62.933])s.post(x,U*.5-1.14,z,.42,U+2.29,stone)
  }
  s.block(10.22,-66.583,14.203,4.904,U-.387,H-U+.297,0,lilac,shell);
  s.block(31.672,-35.127,56.18,12.944,-3.26,L+2.904,0,shell,smoke);
  s.block(51.368,-35.927,16.836,13.463,L-.337,U-L+.32,0,stone,silver);
  // Upper floors continue around a recessed second-level door.
  for(let [u,v]of [[5.88,28.196],[34.439,59.959]]){
   const x=(u+v)*.5,w=v-u;
   support(s,x,(L+U)*.5,back,w,U-L,.183,coat);
   support(s,x,L+.18,back+.117,w,.191,.088,blue);
   b.face(u+.428,back+.137,v-.317,back+.137,L+1.36,1.698,Math.round(w/1.582),1,73,7)
  }
  for(let i=0;i<7;i++)support(s,20.741+i*4.813,L-.298,back+.63,3.952,.524,1.48,white)
 }
 function build(s,r){
  const b=WetSciences.panes(s);
  base(s,b);tower(s,b);podium(s,b,r);
  const layer=b.finish('S16');layer.name='S16 · ribbon glazing'
 }
 return {build}
})();
