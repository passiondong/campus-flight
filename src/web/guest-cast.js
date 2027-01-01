'use strict';
// Guests keep a host's bone names and rest scale. All sculpting happens once,
// on private copies in the head's bind frame. Coordinates below are mm from
// the centre of the eyes, with positive Y down and positive Z forward.
const GuestCast=(()=>{
 const cache=new Map();
 const configs={
  hong:{
   // temple, cheek, jaw angle, chin width / drop / prominence
   face:[-2.61,-1.89,1.81,3.36,4.317,2.41],
   // eye spacing, opening, width, rise to the outer corner, upper lid arc
   eye:[-.12,1.036,.997,-3.17,.371],iris:[.044,.018,.01,.000271],
   // brow root height, overall arch, tail dip, length, thickness
   arch:[15.17,2.66,7.47,47.48,.996],
   // nose length, wing breadth, tip, bridge
   nose:[-4.982,-.66,1.719,2.281],
   // lip drop, breadth, fullness, natural upturn
   lip:[-3.57,1.003,.873,.683],
   tone:[1.133,1.174,1.226],lipColor:[.48,.142,.145,.411],smile:.536
  },
  ku:{
   face:[-5.153,-3.71,-1.31,-1.971,-6.113,-.733],
   eye:[-.397,.911,.892,-2.421,.378],iris:[.052,.026,.011,.000247],
   arch:[13.34,3.51,5.49,43.67,.78],
   nose:[-10.143,-4.51,-1.733,-.68],
   lip:[-9.844,1.091,1.094,1.42],
   tone:[.776,.707,.678],lipColor:[.479,.133,.101,.529],smile:.674
  },
  zhan:{
   face:[-2.861,4.721,7.508,1.619,-13.016,.621],
   eye:[-.06,.906,.882,-2.477,1.071],iris:[.041,.018,.009,.000766],
   arch:[13.681,5.184,9.866,42.42,.799],
   nose:[-10.639,6.486,1.336,.574],
   lip:[-9.831,1.239,1.051,1.96],
   tone:[.958,.941,.992],lipColor:[.321,.097,.075,.391],smile:.684
  },
  fei:{
   face:[7.62,4.07,1.386,-2.621,3.713,1.624],
   eye:[1.215,.941,.981,-1.172,.127],iris:[.032,.012,.011,.000322],
   arch:[18.843,4.651,5.616,51.91,.869],
   nose:[-3.783,1.62,1.986,1.85],
   lip:[-.469,1.068,.889,1.318],
   tone:[1.059,1.179,1.347],lipColor:[.412,.064,.073,.803],smile:.551
  }
 };
 const smooth=(a,b,v)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)};
 const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));
 const rootPoint=new V(0,.045,.063);
 function mapPoint(g,origin,step,fn,finish=true){
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=(p.getX(i)-origin.x)/step,y=(origin.y-p.getY(i))/step,z=(p.getZ(i)-origin.z)/step;
   const q=fn(x,y,z,i);
   if(q)p.setXYZ(i,origin.x+q[0]*step,origin.y-q[1]*step,origin.z+q[2]*step)
  }
  if(finish)FaceStudio.normals(g);
  return g
 }
 // The close camera subdivides a head by itself. A short return at the
 // shared cut edge prevents pinholes where a newly split triangle bends
 // against the coarser, separately weighted neck of the garment.
 function joinNeck(face,collar,stamp){
  const index=face.index.array,p=face.attributes.position;
  const ring=new Uint8Array(p.count),edges=new Map();
  let count=0;
  for(let i=0;i<p.count;i++)if(collar.has(stamp(p,i))){ring[i]=1;count++}
  if(!count)return;
  for(let j=0;j<index.length;j+=3)for(let k=0;k<3;k++){
   const a=index[j+k],b=index[j+(k+1)%3];if(!ring[a]||!ring[b])continue;
   const edge=Math.min(a,b)*p.count+Math.max(a,b);
   if(edges.has(edge))edges.delete(edge);
   else edges.set(edge,[a,b])
  }
  if(!edges.size)return;
  const add=new Map(),faces=[];
  const copy=i=>{if(!add.has(i))add.set(i,p.count+add.size);return add.get(i)};
  for(const [a,b]of edges.values()){
   const x=copy(a),y=copy(b);faces.push(b,a,x,b,x,y)
  }
  const normal=face.attributes.normal;
  for(const [tag,attr]of Object.entries(face.attributes)){
   const width=attr.itemSize;
   const data=new attr.array.constructor((p.count+add.size)*width);
   data.set(attr.array);
   for(const [a,b]of add){
    data.set(attr.array.subarray(a*width,a*width+width),b*width);
    if(tag==='position'){
     data[b*width]-=.00636*normal.getX(a);
     data[b*width+1]-=.01026;
     data[b*width+2]-=.00816*normal.getZ(a)
    }
   }
   face.setAttribute(tag,new T.BufferAttribute(data,width,attr.normalized))
  }
  face.setIndex([...index,...faces])
 }
 // Smooth the high-curvature patches of the fitted surface in the bind
 // pose. Reunite UV splits for the calculation, preserving the charts and
 // skin weights. The actual lid rims, lip margins and neck stay untouched.
 function polish(g,center,step,key){
  const p=g.attributes.position,ix=g.index.array,groups=new Map(),nodes=[];
  const athlete=key==='zhan'||key==='ku',woman=key==='fei';
  let dirty=false;
  for(let i=0;i<p.count;i++){
   const x=(p.getX(i)-center.x)/step,y=(center.y-p.getY(i))/step,z=(p.getZ(i)-center.z)/step;
   const id=(Math.round(x*20)+4000)*60000000+(Math.round(y*20)+3000)*9000+Math.round(z*20)+4400;
   if(!groups.has(id)){
    const ax=Math.abs(x),nose=smooth(30,16,ax)*smooth(8,23,y)*smooth(athlete?50:59,athlete?39:46,y)*smooth(9,23,z);
    const lower=smooth(79,98,y)*smooth(132,116,y)*smooth(-31,11,z)*smooth(58,32,ax);
    const cheek=bell(ax,46,16)*bell(y,41,19)*smooth(20,36,ax)*smooth(-26,-1,z);
    const side=athlete?smooth(-45,-19,z)*bell(ax,47,22)*bell(y,106,21):0;
    const fold=athlete?smooth(6,15,ax)*smooth(41,24,ax)*bell(y,44,11)*smooth(8,19,z):0;
    const strength=nose*(athlete?.536:.341)+lower*(athlete?.34:.436)+cheek*(woman?.412:.21)+side*.417+fold*.293;
    groups.set(id,{x,y,z,strength,near:strength>.013?new Set():null,ids:[]})
   }
   const v=groups.get(id);v.ids.push(i);nodes.push(v)
  }
  for(let j=0;j<ix.length;j+=3){
   for(let k=0;k<3;k++){
    const a=nodes[ix[j+k]],b=nodes[ix[j+(k+1)%3]];
    if(a!==b){a.near?.add(b);b.near?.add(a)}
   }
  }
  const active=Array.from(groups.values()).filter(q=>q.near?.size>2);
  for(let n=0;n<2;n++){
   for(const a of active){
    let x=0,y=0,z=0,total=0;
    for(const b of a.near){
     const dr=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
     const w=1./Math.max(1.,dr);
     total+=w;x+=w*(b.x-a.x);y+=w*(b.y-a.y);z+=w*(b.z-a.z)
    }
    const t=Math.min(a.strength/total,1.16/(Math.hypot(x,y,z)+1e-6));
    a.dx=x*t;a.dy=y*t;a.dz=z*t
   }
   for(const a of active){
    a.x+=a.dx;a.y+=a.dy;a.z+=a.dz;
    if(n)for(const i of a.ids){
     p.setXYZ(i,center.x+a.x*step,center.y-a.y*step,center.z+a.z*step);
     dirty=true
    }
   }
  }
  if(dirty)FaceStudio.normals(g)
 }
 function sculpt(key,spec){
  const cfg=configs[key],fit=GuestIdentity.resolve(key),old=Expressions.params[fit];
  const [temple,cheek,jaw,chin,drop,push]=cfg.face,[length,wing,tip,bridge]=cfg.nose;
  const [space,height,wide,tilt,arch]=cfg.eye,[shift,span,full,up]=cfg.lip;
  const eye=old[0]*1000,seam=old[1]*1000,nose=key==='fei'?44:49;
  const broad=key==='zhan',curl=key==='ku',swept=key==='hong',woman=key==='fei';
  const source=spec.pieces.find(([n])=>n.endsWith('-skin'))[1];
  const center=new V(...spec.joints.head).add(new V(...spec.eye)),step=.001*spec.faceScale;
  const face=source.clone();
  // Keep the iris, corneal surface and lash root in the same lid opening.
  function lid(x,y,z){
   const u=Math.abs(x)-eye,k=Math.sign(x);
   const socket=smooth(25,13,Math.abs(u))*smooth(21,8,Math.abs(y));
   const t=bell(u,1,10.72)*bell(y,-3.92,3.12);
   const dx=(space+u*(wide-1))*socket;
   const dy=(y*(height-1)-tilt*u/25-arch*t)*socket;
   return [x+k*dx,y+dy,z+(woman?.392:swept?.154:-.25)*socket]
  }
  function deform(x,y,z){
   if(y>147||z< -177)return;
   const ax=Math.abs(x),k=Math.sign(x),front=smooth(-13,6,z);
   const main=smooth(-75,-34,z)*smooth(83,67,ax),neck=smooth(145,116,y);
   const ob=smooth(-9,7,z),outer=smooth(37,63,ax);
   const high=main*outer*bell(y,7,39),side=main*outer*bell(y,44,29);
   const lower=main*smooth(24,53,ax)*bell(y,seam+7,27);
   const taper=smooth(-53,0,z)*smooth(66,26,ax)*smooth(seam+5,seam+27,y)*neck;
   const cheekTop=bell(ax,39,19)*bell(y,29,19)*front;
   const e=lid(x,y,z);
   let dx=(e[0]-x)*ob,dy=(e[1]-y)*ob,dz=(e[2]-z)*ob;
   dx+=k*(temple*high+cheek*side+jaw*lower+chin*taper*smooth(6,25,ax));
   dy+=drop*taper;
   dz+=push*taper+(woman?1.057:broad?1.732:curl?1.257:.23)*cheekTop;
   dz-=bell(y,58,21)*bell(ax,49,17)*main*(swept?.564:woman?.31:1.046);
   if(front){
    // A separate mask for the bridge keeps the eye sockets untouched.
    const root=bell(ax,7.87,7.39)*bell(y,14,16);
    const bone=bell(ax,0,woman?7.4:9.4)*bell(y,21,19);
    const nostril=bell(ax,14,8.41)*bell(y,nose-3.29,11.5);
    const base=bell(ax,0,13)*bell(y,nose-9,14.92);
    const lengthMask=smooth(26,12,ax)*smooth(4,nose-9,y)*smooth(seam-3,nose+3,y);
    const border=bell(ax,broad||curl?27:22,9.5)*bell(y,seam,13);
    const mouth=smooth(46,26,ax)*smooth(27,11,Math.abs(y-seam))*smooth(1,14,z);
    const lip=bell(y,seam,9.21)*smooth(32,18,ax);
    const dimples=bell(ax,28,9.6)*bell(y,seam+2,8.79);
    dx+=front*(k*(wing*nostril+(broad?1.4:curl?-.648:woman?-.747:-.423)*root)+(span-1)*x*mouth);
    dy+=front*(length*lengthMask+shift*mouth+(y-seam)*(full-1)*lip-up*border);
    if(curl||broad)dy+=front*(.689*bell(ax,17,9)-.861*bell(ax,0,9))*bell(y,seam,8.67);
    dz+=front*(bridge*bone+tip*base+.348*tip*nostril+(broad?.9:woman?.48:curl?-.716:-.53)*lip);
    dz-=front*((curl||broad?1.497:woman?.96:.46)*dimples+(broad?1.91:.386)*border);
    dz+=front*bell(ax,26,17)*bell(y,-14,9)*(broad?2.28:swept?1.4:curl?.612:.524);
    if(woman){
     dz+=front*(.534*bell(y,nose-4,6)*bell(ax,2,5)+.619*bell(y,seam-3,5)*bell(ax,5,8));
     dy+=front*bell(ax,38,15)*bell(y,8,7)*.513
    }
   }
   if(curl||broad){
    // Beard volume tapers into the cheek, with a clear notch under the lip.
    const sideburn=main*smooth(22,52,ax)*smooth(36,79,y)*smooth(133,98,y);
    const mass=neck*smooth(-48,4,z)*smooth(seam+12,seam+40,y);
    dx+=k*((broad?3.749:1.24)*sideburn+(broad?2.051:.923)*mass*smooth(14,43,ax));
    dy+=(broad?11.207:7.613)*mass+(broad?4.31:1.836)*sideburn;
    dz+=(broad?5.23:2.36)*mass+(broad?2.09:.773)*sideburn;
    // Lateral ear and jaw widths differ independently of the cranium.
    dx-=k*smooth(70,88,ax)*bell(y,18,44)*(curl?4.24:2.73);
    const crown=smooth(-54,-105,y);
    dy+=(broad?3.69:-3.52)*crown;
    dx+=k*smooth(-13,-85,y)*smooth(41,72,ax)*(curl?1.11:-1.457)
   }
   return [x+dx,y+dy,z+dz]
  }
  // Final proportions are in the same neutral millimetre frame as the
  // four registered charts. Bind the islands before changing that frame.
  const photo=charts.has(key);
  const [centreX,lift,eyeW,opening,lipY,lipW]=photo?
   swept?[-.082,-.316,-.119,-.044,-1.647,.009]:
   curl?[-.823,-1.163,-.122,-.041,-2.019,-.065]:
   broad?[-.471,-1.132,-.026,.021,-.843,.065]:
   [-.11,.131,-.001,.113,2.907,.048]:[0,0,0,0,0,0];
  function personal(x,y,z){
   const ax=Math.abs(x),sign=Math.sign(x);
   const u=ax-eye-space,fr=smooth(-15,8,z);
   const socket=fr*smooth(25,12,Math.abs(u))*smooth(20,9,Math.abs(y));
   let dx=(centreX+u*eyeW)*socket;
   let dy=(lift+opening*(y-.633))*socket,dz=0;
   // Match the tear ducts and the slant of the visible outer canthus.
   if(woman)dy+=socket*(.36-.065*u-.414*bell(u,6,5)*bell(y,-4,4));
   if(broad)dy-=socket*(.38*bell(u,0,7)*bell(y,-2,4)+.026*u);
   if(curl)dy-=socket*(.21*bell(u,0,7)*bell(y,-3,4)-.014*u);
   if(swept)dy+=socket*(.193+.023*u);
   const lidSpan=bell(u,.82,8.87)*socket;
   const openMore=(woman?2.462:swept?1.947:broad?.936:1.236)*lidSpan;
   dy+=openMore*(smooth(-2.38,3.71,y)-.412);
   const templeArc=smooth(-94,-32,z)*smooth(28,62,ax)*smooth(85,73,ax);
   const temple=smooth(-54,-12,z)*smooth(80,64,ax);
   const cheek=bell(ax,43,19)*bell(y,26,25)*temple;
   const edge=temple*smooth(41,61,ax);
   const jaw=smooth(-42,13,z)*smooth(141,121,y)*smooth(80,111,y);
   const lip=fr*smooth(47,26,ax)*smooth(24,12,Math.abs(y-seam-shift));
   const wing=bell(ax,16,6.5)*bell(y,37,9.6)*fr;
   const nose=bell(ax,0,13.8)*bell(y,35,11)*fr;
   const ridge=bell(ax,3,8)*bell(y,19,17)*fr;
   const ear=smooth(65,80,ax)*bell(y,16,41);
   const brow=bell(ax,28,22)*bell(y,-19,9)*fr;
   dx+=ax*lipW*lip;dy+=lipY*lip;
   const pinna=smooth(-54,-73,z)*smooth(70,80,ax)*bell(y,17,36);
   const crownSide=smooth(-9,-36,z)*smooth(-179,-103,z)*smooth(31,61,ax)*smooth(31,-32,y);
   const beardSide=smooth(-53,-22,z)*smooth(21,5,z)*smooth(13,43,ax)*bell(y,112,21.73);
   if(swept){
    dy+=pinna*9.741;
    dx+=edge*(1.83*bell(y,8,56)+1.39*bell(y,59,31))-ear*5.184;
    dx+=templeArc*bell(y,-40,36)*2.45;
    dy-=jaw*(7.03+1.52*smooth(2,32,ax));
    dx+=jaw*2.65*smooth(7,21,ax)+1.46*edge*bell(y,53,32);
    dz+=1.957*cheek+1.31*ridge-.421*nose-.736*jaw;
    dy+=(y-seam-shift)*lip*.098+1.74*brow;
    dy+=.48*wing-.81*nose;
    dx+=templeArc*bell(y,18,51)*1.64;
    dz-=.91*fr*bell(y,74,9)*bell(ax,6,11);
    dy+=.422*brow*sign
   }else if(curl){
    dx+=3.73*bell(y,75,28)*edge-2.01*wing-2.39*ear;
    dx+=templeArc*bell(y,-47,51)*8.1+2.37*jaw*smooth(7,25,ax);
    // The crop rises almost vertically at the temple. Beneath the
    // jaw, turn the beard in toward the chin instead of continuing
    // the same outline from the ear.
    dx+=crownSide*4.29*bell(y,-36,51)-beardSide*3.84;
    dy+=smooth(-59,-102,y)*4.84;
    dx+=2.37*smooth(-94,-22,z)*smooth(42,63,ax)*bell(y,-3,23);
    dy-=1.126*beardSide;
    // Leave the centre of the cut low. Let a band of short curls
    // stand above the round skull at the left and right temples.
    const crop=smooth(-47,-96,y)*smooth(-155,-98,z);
    const wave=1.266*Math.sin(.233*x+.071*z)+.638*Math.sin(.138*z+.037*x);
    dy-=crop*(5.147+4.249*smooth(17,48,ax)+wave);
    dx+=crop*smooth(17,45,ax)*4.221;
    dy-=jaw*5.17+1.41*wing+3.813*nose+1.29*brow;
    dy-=pinna*.452;
    // The helix projects out from the temple. Keep the upper ear round
    // while letting the lobe tuck in directly above the jaw hinge.
    const shell=smooth(-39,-63,z)*smooth(57,77,ax)*smooth(-26,-9,y)*smooth(69,39,y);
    dx+=shell*(3.44-.64*bell(y,43,7));
    dy+=shell*((y-11)*.121-2.348);
    dz+=shell*1.241;
    dz-=4.71*nose-2.01*cheek+1.41*ridge+.94*jaw;
    dx+=1.17*edge*bell(y,-11,46);
    dy+=.338*sign*brow
   }else if(broad){
    dx+=1.44*wing+1.82*edge*bell(y,24,32)-1.37*edge*bell(y,79,22);
    dy+=(y-seam-shift)*lip*(-.178);
    dy-=1.07*nose-1.21*wing+3.31*brow;
    dy-=pinna*.83;
    const helix=smooth(-41,-61,z)*smooth(59,74,ax)*smooth(-32,-8,y)*smooth(68,43,y);
    dx+=1.738*helix;
    dy+=helix*((y-13)*.108-2.616);
    dz+=2.931*helix;
    dz+=.84*nose-.723*ridge+2.061*cheek+.431*brow;
    dx+=jaw*1.16*smooth(7,31,ax);
    // The heavier beard widens under the angle of this jaw. Keep
    // the bridge of the nose and the lip corners outside the taper.
    dx+=2.43*beardSide-2.53*crownSide*bell(y,-59,41.);
    dy+=2.68*beardSide+1.39*smooth(-53,-82,y)*smooth(-117,-66,z);
    dy+=4.18*smooth(59,27,ax)*smooth(88,116,y)*smooth(137,121,y)*smooth(-54,-19,z);
    dz-=3.73*nose+1.36*ridge;
    dy-=jaw*1.52+.568*sign*brow
   }else{
    dx+=edge*bell(y,30,36)*4.32+6.74*jaw*smooth(4,22,ax);
    dx+=1.94*bell(y,82.7,33)*bell(ax,43,24)*smooth(-61,-21,z);
    dy+=1.33*jaw;
    dx+=5.61*temple*smooth(21,45,ax)*bell(y,70,30);
    dx+=templeArc*bell(y,-34,30)*4.18;
    dy+=1.61*nose+1.13*wing+1.874*jaw+1.44*brow;
    dz-=.71*nose-.684*ridge-1.14*cheek-.49*jaw;
    dx+=.63*wing;
    dy-=.364*brow*sign
   }
   // The second fit uses the same chart, with small form changes applied
   // equally to the sclera, lashes, eyelids and the surrounding skin.
   const chinPad=smooth(-62,-2,z)*smooth(136,120,y)*smooth(74,113,y);
   const upper=fr*bell(y,-19,8.8);
   const vermilion=lip*(y-seam-shift);
   if(swept){
    dx-=1.322*templeArc*bell(y,2,62)+1.231*wing;
    dx-=3.31*upper*smooth(19,50,ax)*smooth(71,56,ax);
    dy+=2.889*chinPad-.138*vermilion+.634*brow+.172*wing-.182*lip+.57*lip*smooth(7,21,ax);
   }else if(curl){
    dx+=1.092*templeArc*bell(y,13.9,69)-3.31*wing+.71*edge*bell(y,43,22)-2.573*upper*smooth(24,47,ax)*smooth(63,50,ax);
    dy+=3.791*chinPad+1.621*beardSide-3.391*nose-2.277*wing-2.883*brow;
    dy+=1.416*lip*smooth(8,24,ax)-.278*lip*bell(y,seam+7,7);
    dz-=.374*nose;
    dz+=.727*wing;
    dy+=2.38*bell(y,70,18)*smooth(31,52,ax)*templeArc;
   }else if(broad){
    dx+=2.168*ear+1.016*beardSide+.756*templeArc*bell(y,19,57)+.615*wing;
    dy+=1.147*lip*smooth(4,29,ax)-1.439*chinPad;
    dy+=.011*u*socket-.452*brow-.316*wing+(y-14)*.074*ear
   }else{
    dx+=1.097*templeArc*bell(y,18,77)+1.704*edge*bell(y,61,35)-1.03*wing;
    dx+=2.37*smooth(-47,9,z)*bell(y,78,26)*smooth(16,44,ax)*smooth(71,58,ax)-.647*wing;
    dy+=3.417*brow+2.071*wing+1.954*nose+2.381*chinPad-.021*vermilion;
    dy+=.594*lip*smooth(6,23,ax)
   }
   return [x+sign*dx,y+dy,z+dz]
  }
  mapPoint(face,center,step,deform,!photo);
  binder(key,face,center,step);
  if(photo){mapPoint(face,center,step,personal,false);polish(face,center,step,key)}
  // The neck strip can be in a different garment draw. Preserve the original
  // normals wherever the head has not moved near that shared boundary.
  const normal=face.attributes.normal,baseN=source.attributes.normal,p=face.attributes.position,baseP=source.attributes.position;
  const collar=new Set(),torso=spec.coast?.[0][1].attributes.position;
  const stamp=(v,j)=>[v.getX(j),v.getY(j),v.getZ(j)].map(n=>Math.round(n*15000)).join('/');
  if(torso)for(let j=0;j<torso.count;j++)if(torso.getY(j)>center.y-.24)collar.add(stamp(torso,j));
  for(let j=0;j<p.count;j++){
   const low=(center.y-baseP.getY(j))/step;
   if(low>143||low>108&&collar.has(stamp(baseP,j)))p.setXYZ(j,baseP.getX(j),baseP.getY(j),baseP.getZ(j));
   if(low>143||p.getY(j)===baseP.getY(j)&&p.getX(j)===baseP.getX(j)&&p.getZ(j)===baseP.getZ(j))
    normal.setXYZ(j,baseN.getX(j),baseN.getY(j),baseN.getZ(j))
  }
  joinNeck(face,collar,stamp);
  const geom={face};
  const head=Portraits.models.get(fit);
  const skinZ=FaceStudio.surfaceAt(face,center,spec.faceScale);
  for(const o of head.children.slice(1)){
   if(!o.material||o.name==='Race / trim')continue;
   const type=Expressions.kind(o.material);
   if(type==='eyes'||type==='lash'){
    const g=geom[type]=mapPoint(o.geometry.clone(),rootPoint,.001,lid);
    if(photo)mapPoint(g,rootPoint,.001,(x,y,z)=>{
     // The lower lateral corner is the shallowest part of the socket.
     // Set the eyeball behind the lid, particularly with a raised cheek.
     const tail=smooth(37.1,43.9,Math.abs(x))*smooth(.632,5.12,y);
     if(type==='eyes')z-=(curl?2.26:broad?1.36:.874)*tail;
     return personal(x,y,z)
    });
    const r=g.attributes.lashRoot;
    if(r)for(let i=0;i<r.count;i++){
     let q=lid(r.getX(i)*1000,-r.getY(i)*1000,r.getZ(i)*1000);
     if(photo)q=personal(...q);
     r.setXYZ(i,q[0]*.001,-q[1]*.001,q[2]*.001)
    }
   }else if(type==='brow'){
    const g=geom.brow=o.geometry.clone(),uv=g.attributes.uv;
    const [start,high,end,length,thick]=cfg.arch;
    mapPoint(g,rootPoint,.001,(x,y,z,i)=>{
     const u=uv.getX(i),v=uv.getY(i)-.514,k=Math.sign(x);
     const out=k*((woman?11.1:broad?10.96:10.17)+u*length);
     const bend=Math.sin(Math.PI*Math.max(0,u-.067)*.865);
     const h=start+high*bend-end*u**4+v*thick*(woman?12.24:14.39)*(.428+.572*smooth(1,.631,u));
     const rise=h+k*(.482-.179*u);
     const d=skinZ(out,rise);
     return [out,-rise,d< -35?z:d+.53]
    })
   }else if(type==='hair'&&!curl&&!broad){
    if(o.material.userData.locks)continue;
    const g=geom.hair=o.geometry.clone();
    mapPoint(g,rootPoint,.001,(x,y,z)=>{
     const ax=Math.abs(x),top=smooth(-39,-96,y),fr=smooth(-48,11,z),c=smooth(-17,-82,y);
     if(swept){
      const front=fr*smooth(76,31,ax);
      const crest=top*bell(x,3,63);
      const grow=smooth(12,-46,y);
      const ridge=2.53*Math.sin(x*.137-.048*z)*top*fr;
      const bend=smooth(-93,-55,y)*front*bell(x,13,41);
      return [x*(1.+.183*grow-.057*top)+top*(3.42+1.4*fr)+2.17*grow*fr,
       y-.986*crest-.528*top+4.066*bend+2.21*fr*grow+ridge-2.354*top*smooth(-95,-27,z),z+4.23*c-.726*top]
     }
     const crown=top*9.73+1.84*c;
     const long=smooth(0,131,y);
     const volume=bell(y,-67,43)*smooth(-131,-39,z);
     const loose=Math.sign(x)*smooth(33,64,ax);
     const widows=1.333*Math.cos(.083*x+.31)*bell(x,2,32);
     const lift=fr*(3.3*bell(x,-1,26)-1.74*bell(ax,34,11)+3.1*bell(ax,55,7))*bell(y,-64,22);
     const arc=top*(2.27*bell(ax,1,18)+1.84*bell(ax,34,16)-1.43*bell(ax,23,7));
     return [x*(1.+.103*top+.067*fr)*(1-.068*long)+8.26*volume*loose,
      y-crown-lift-arc+fr*c*(-.41+widows)-fr*bell(ax,44,21)*bell(y,-47,33)*6.31,z+1.73*fr*c-4.21*long+2.14*volume]
    })
   }
  }
  // Keep the large scalp panels. The host also has short, rigid strips
  // authored for its own cut. Replace them with swept, tapering bundles.
  if(geom.hair){
   const g=geom.hair,p=g.attributes.position,ix=g.index.array,kept=[];
   const group=Int32Array.from({length:p.count},(_,i)=>i),size=new Uint16Array(p.count),crown=new Float32Array(p.count);
   const root=i=>{while(group[i]!==i){group[i]=group[group[i]];i=group[i]}return i};
   for(let j=0;j<ix.length;j+=3){
    const a=root(ix[j]),b=root(ix[j+1]),c=root(ix[j+2]);
    group[a]=group[b]=c
   }
   for(let i=0;i<p.count;i++){
    const j=root(i);size[j]++;crown[j]=Math.max(crown[j],p.getY(i))
   }
   for(let i=0;i<ix.length;i+=3){
    const groupId=root(ix[i]);
    if(size[groupId]<180||crown[groupId]<.135)continue;
    const v=ix[i];
    if(woman&&p.getZ(v)<-.112&&p.getY(v)<.099&&Math.abs(p.getX(v))<.048)continue;
    kept.push(ix[i],ix[i+1],ix[i+2])
   }
   if(kept.length>900)g.setIndex(kept);
   const n=g.attributes.normal,b=new V(),v=new V();
   for(let i=0;i<p.count;i++){
    b.set(1.273*p.getX(i),p.getY(i)-.054,p.getZ(i)+.026).normalize();
    v.fromBufferAttribute(n,i).lerp(b,.762).normalize();n.setXYZ(i,v.x,v.y,v.z)
   }
  }
  geom.enamel=spec.teeth.geometry.clone();
  geom.enamel.scale((1+.879*(span-1))*(1+.76*lipW),1,1);
  geom.enamel.translate(0,-.001*(shift+lipY),0);
  if(!swept){
   const p=geom.enamel.attributes.position,lower=geom.enamel.attributes.lowerTeeth;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),k=lower.getX(i);
    const edge=smooth(.007,.021,Math.abs(x)),side=smooth(.009,.021,Math.abs(x));
    const back=smooth(.017,.025,Math.abs(x));
    // Drop the incisors and curl the outer crowns behind the canines.
    p.setXYZ(i,x*(woman?1.022:1.092)-Math.sign(x)*.000247,
     p.getY(i)-.001*(woman?1.8:2.137-1.08*side)+k*.00016,
     p.getZ(i)+.001*(woman?3.37+2.04*edge:3.827+1.2*edge-3.73*side-1.58*back))
   }
   geom.enamel.computeVertexNormals();geom.enamel.computeBoundingSphere()
  }
  if(photo)crowns(geom.enamel,key);
  return {geom,shape:[(eye+space+centreX)*.001,(seam+shift+lipY)*.001,old[2]],parts:[]}
 }
 // Refit the two dental arches in local jaw space. A copy of each back
 // crown rounds the corner behind the canine. It remains in the same draw.
 function crowns(g,key){
  const p=g.attributes.position,ix=g.index.array,jaw=g.attributes.lowerTeeth;
  const parent=Array.from({length:p.count},(_,i)=>i);
  const root=i=>{while(parent[i]!==i)i=parent[i];return i};
  for(let i=0;i<ix.length;i+=3){
   const a=root(ix[i]),b=root(ix[i+1]),c=root(ix[i+2]);
   parent[a]=parent[b]=c
  }
  const islands=new Map(),rows=[[],[],[],[]];
  for(let i=0;i<p.count;i++){
   const k=root(i);
   if(!islands.has(k))islands.set(k,{list:[],tri:[]});
   islands.get(k).list.push(i)
  }
  for(let i=0;i<ix.length;i+=3)islands.get(root(ix[i])).tri.push(ix[i],ix[i+1],ix[i+2]);
  for(const part of islands.values()){
   const xs=part.list.map(i=>p.getX(i)*1000);
   part.lo=Math.min(...xs);part.hi=Math.max(...xs);
   part.x=(part.hi+part.lo)*.5;
   rows[+(part.x>0)+2*+(jaw.getX(part.list[0])>.5)].push(part)
  }
  if(rows.some(r=>r.length!==3)){
   g.setAttribute('crownAxis',new T.BufferAttribute(new Float32Array(p.count*3),3));
   return
  }
  const width={hong:[8.13,6.55,5.36,4.43],ku:[7.79,6.51,5.43,4.67,3.72],
   zhan:[8.52,7.02,6.35,5.29,4.91],fei:[7.71,6.06,5.13,4.27]}[key];
  const verts=[],params=[],low=[],faces=[];
  const radius={hong:1.26,ku:.96,zhan:.756,fei:.899}[key];
  for(let row=0;row<4;row++){
   const parts=rows[row].sort((a,b)=>Math.abs(a.x)-Math.abs(b.x));
   const lower=+(row>1),sign=row%2?1:-1;
   let cursor=0;
   for(let j=0;j<width.length;j++){
    const {list,tri,x,lo,hi}=parts[Math.min(j,2)],ids=new Map();
    const ys=list.map(i=>p.getY(i)*1000);
    const top=Math.max(...ys),base=Math.min(...ys);
    const w=width[j]*(lower?.824:1),mid=cursor+w*.5;
    const tint=Math.sin(sign*mid*.451+.594+lower*3.)-(j===4?6.37:j===3?1.4:0);
    const contact=j===0?.112:j===1?.82:1.061;
    for(const i of list){
     const source=p.getX(i)*1000,depth=p.getZ(i)*1000;
     const u=(source-x)*2/(hi-lo),y=p.getY(i)*1000;
     const v=(y-base)/(top-base),near=lower?v:1.-v;
     const edge=smooth(.572,1,Math.abs(u));
     const inner=u*sign<0,flare=inner?contact:j===0?.442:.614;
     const X=sign*mid+u*(w*.5+flare+.522*smooth(.69,.981,near));
     const arc=radius*.0168*(source*source-X*X);
     const scallop=smooth(.65,1.,near)*edge;
     const turn=j===2?-.27:j===3?.24:j===4?.81:0;
     const trim=lower?(key==='zhan'?-1.59:-.496):key==='zhan'?1.474:key==='ku'?.281:.117;
     const Y=y+(lower?-1:1)*(.018*scallop+trim+.117*tint+turn);
     const Z=depth+arc-edge*.142-(j===3?.53:j===4?1.31:0)+lower*.79*near;
     ids.set(i,verts.length/3);
     verts.push(X*.001,Y*.001,Z*.001);low.push(lower);
     params.push(u,near,tint)
    }
    for(const i of tri)faces.push(ids.get(i));
    cursor+=w
   }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  g.setAttribute('lowerTeeth',new T.Float32BufferAttribute(low,1));
  g.setAttribute('crownAxis',new T.Float32BufferAttribute(params,3));
  g.deleteAttribute('normal');g.setIndex(faces);
  g.computeVertexNormals();g.computeBoundingSphere()
 }
 // Short profiles are grown directly from the animated head. A shallow
 // side fade, rounded temple, front line and nape use the same 3D field.
 const crop=`
  {
   float xx=fx*1000.,h=restPoint.y*1000.,zz=restPoint.z*1000.;
   float high=guestStyle.x;
   float side=smoothstep(38.,62.,xx);
   float top=high>.5?79.:80.;
   float temple=top-.00236*xx*xx+(high>.5?1.07:3.65)*sin(xx*.075);
   float recess=smoothstep(46.,63.,xx)*smoothstep(-26.,-4.,zz);
   float outline=mix(temple,28.-.26*(-zz-21.),smoothstep(5.,36.,-zz));
   outline=mix(outline,17.,smoothstep(46.,68.,-zz));
   outline-=31.*smoothstep(32.,59.,-zz)*(1.-smoothstep(54.,78.,-zz));
   outline-=67.*smoothstep(96.,169.,-zz);
   outline+=8.*recess;
   vec2 capUV=vec2(restPoint.x+.363*restPoint.z,restPoint.y-.457*restPoint.z);
   vec3 large=texture2D(grainMap,capUV*.714).rgb-.5;
   vec3 small=texture2D(grainMap,capUV*4.18).rgb-.5;
   float taper=smoothstep(16.,62.,h+(high>.5?.04:-.03)*xx);
   float earGap=1.-smoothstep(71.,81.,xx)*(1.-smoothstep(11.,34.,h));
   float edge=h-outline+2.49*large.g+2.24*small.b;
   float grad=smoothstep(8.,53.,-zz);
   float buzz=smoothstep(-3.3-12.*grad,2.6+9.*grad,edge)*earGap;
   float shadow=clamp((.521+.49*taper)*(1.+.326*small.g+.127*large.b),.0,1.);
   if(high>.5)shadow=mix(shadow,.992,.723*taper);
   else shadow=mix(shadow,.749,.574*taper)*(.503+.231*taper);
   vec3 pigment=high>.5?vec3(.0067,.0054,.00491):vec3(.0092,.007,.0057);
   float curls=.83+.79*large.r+1.18*small.g+1.21*small.b;
   vec3 coat=pigment*clamp(curls,.171,2.9);
   float clear=smoothstep(14.,48.,h)*(1.-smoothstep(64.,79.,xx))*(1.-smoothstep(12.,56.,-zz));
   vec3 untanned=mix(diffuseColor.rgb,capTone*(.943+.189*small.r+.121*large.r),clear*.692);
   diffuseColor.rgb=mix(untanned,coat,shadow*buzz);
   cheekGuard=max(cheekGuard,buzz*.674);
   // Short whiskers under the lip and a deeper undercut under the chin.
   float fall=-h;
   float reach=xx+max(.0,-zz)*.214;
   float away=smoothstep(16.,64.,reach);
   float cap=dimensions.y*1000.+(high>.5?25.2:14.1)-(high>.5?28.:38.)*away;
   cap-=(high>.5?28.:36.)*smoothstep(53.,81.,reach);
   cap+=4.2*(1.-smoothstep(-36.,-4.,zz));
   float lobe=smoothstep(68.,79.,xx)*(1.-smoothstep(-62.,-43.,zz));
   lobe*=1.-smoothstep(33.,64.,fall);
   if(high<.5)cap+=(1.-smoothstep(3.,26.,xx))*12.6;
   float angleT=smoothstep(9.,33.,xx)*(1.-smoothstep(44.,69.,xx));
   cap+=(high>.5?4.13:-1.116)*angleT;
   float edgeN=fall-cap+1.122*large.b+2.949*small.r;
   float throat=smoothstep(-89.,-56.,zz)*(1.-smoothstep(124.,143.,fall+.273*xx+.267*max(0.,-zz)));
   throat*=1.-smoothstep(97.,132.,fall+.55*max(0.,-zz))*smoothstep(39.,72.,-zz);
   float lower=fall-dimensions.y*1000.;
   float room=smoothstep(13.-7.*away,22.-14.*away,lower);
   float chin=smoothstep(11.,24.,lower)*(1.-smoothstep(4.,15.,xx));
   float mask=smoothstep(-9.91,8.686,edgeN)*max(max(room,chin),smoothstep(24.,41.,xx));
   float taperSide=smoothstep(52.,69.,xx)*(1.-smoothstep(71.,78.,xx));
   taperSide*=smoothstep(-63.,-42.,zz)*(1.-smoothstep(-21.,-7.,zz));
   float sideRoot=smoothstep(-7.,27.,fall)*(1.-smoothstep(57.,91.,fall));
   mask=max(mask,taperSide*sideRoot*(high>.5?.48:.879));
   mask*=throat*(1.-lobe)*upperHead;
   float lip=(1.-smoothstep(3.,13.,abs(lower)))*(1.-smoothstep(28.,36.,xx));
   float moustache=smoothstep(1.,6.,-lower)*(1.-smoothstep(13.,17.,-lower));
   moustache*=smoothstep(.37,5.46,xx)*(1.-smoothstep(19.,36.,xx))*smoothstep(7.,19.,zz);
   vec2 beardUV=vec2(restPoint.x+.443*restPoint.z,restPoint.y-.291*restPoint.z);
   vec3 twist=texture2D(grainMap,beardUV*1.91).rgb-.5;
   float hair=max(mask*(1.-lip),moustache*.321);
   vec3 stubble=high>.5?vec3(.0141,.0079,.0043):vec3(.0044,.0032,.0028);
   vec3 fleck=vec3(.0187,.0147,.0121)*max(0.,pow(clamp(.5+small.b,0.,1.),6.));
   vec3 pile=stubble*clamp(.934+1.614*twist.g+.983*small.r,.134,3.)+fleck;
   float coatW=clamp(hair*(1.086+.123*twist.g+.18*small.g),.0,.999);
   if(high>.5)coatW*=1.-.38*moustache;
   diffuseColor.rgb=mix(diffuseColor.rgb,pile,coatW);
   cheekGuard=max(cheekGuard,.834*coatW);
   float fuzz=smoothstep(2.,9.,-lower)*(1.-smoothstep(12.,24.,-lower));
   fuzz*=smoothstep(13.,27.,zz)*(1.-smoothstep(25.,35.,xx));
   float highLip=(1.-smoothstep(4.,15.,abs(lower)))*(1.-smoothstep(21.,31.,xx))*smoothstep(15.,29.,zz);
   diffuseColor.rgb=mix(diffuseColor.rgb,capTone*(.682+.084*large.r),fuzz*(high>.5?.36:.11)*(1.-highLip));
   if(high<.5){
    float templeV=smoothstep(3.,15.,zz)*(1.-smoothstep(22.,51.,xx));
    float crease=h-.0021*xx*xx-1.1*sin(restPoint.x*128.+1.4*large.b);
    float band=abs(crease-40.3+1.2*cos(restPoint.x*81.));
    float fine=min(abs(crease-47.3),abs(crease-33.2));
    float soften=min(1.3,fwidth(crease));
    float depth=(1.-smoothstep(.32,.94+soften,band))+.773*(1.-smoothstep(.18,.83+soften,fine));
    float ridge=(1.-smoothstep(.49,2.22+soften,min(band,fine)));
    diffuseColor.rgb*=1.+(.073*ridge-.176*depth)*(.747+.79*expression.w)*templeV;
   }
  }
 `;
 const rootPaint=`
  {
   float hairBase=smoothstep(.082,.096,restPoint.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.006,.006),hairBase);
  }
 `;
 const detail=`
  diffuseColor.rgb*=guestTone;
  {
   float softCheek=upperHead*(1.-smoothstep(.003,.036,abs(fx-.031)))*smoothstep(.0,.014,restPoint.z);
   float beauty=guestStyle.y;
   vec2 low=atlasCoord.xy;
   vec3 study=textureLod(studyMap,low,1.62).rgb*studyTone*guestTone;
   float softArea=softCheek*smoothstep(.01,.027,-restPoint.y)*(1.-smoothstep(.036,.061,-restPoint.y))*pigmentW;
   diffuseColor.rgb=mix(diffuseColor.rgb,study,beauty*softArea*.631);
   float wing=smoothstep(.0,.012,fx-.031)*(1.-smoothstep(.013,.024,fx-.031));
   float inner=(1.-smoothstep(.0,.011,abs(restPoint.y)))*(1.-smoothstep(.012,.027,abs(fx-.031)))*forwardSkin;
   float lash=eyelid.x*inner;
   float blend=beauty*(.51+.311*wing);
   diffuseColor.rgb*=1.-.71*blend*lash;
   float warmth=smoothstep(.13,.43,regions.y)*(1.-smoothstep(.002,.011,abs(fy)))*forwardSkin;
   diffuseColor.rgb=mix(diffuseColor.rgb,undertone.rgb*(.927-.249*smoothstep(-.001,.004,fy)),warmth*guestStyle.w);
  }
 `;
 // The guest charts are baked directly from the supplied views onto
 // the neutral head. UVs stay fixed to the tissue as lids and lips move.
 const charts=new Map();
 function binder(key,face,center,step){
  if(!charts.has(key))return;
  const p=face.attributes.position,uv=face.attributes.study;
  for(let i=0;i<p.count;i++){
   const x=(p.getX(i)-center.x)/step,y=(center.y-p.getY(i))/step,z=(p.getZ(i)-center.z)/step;
   const ax=Math.abs(x);
   const around=x+Math.sign(x)*.475*Math.max(0,-z)*smooth(31,62,ax);
   const guard=smooth(-63,-22,z)*smooth(140,119,y);
   uv.setXYZ(i,.5+around/216,1-(y+95)*640/(712*240),guard)
  }
 }
 let prep;
 function prime(){
  return prep??=plates()
 }
 async function plates(){
  if(typeof GuestSkin==='undefined')return;
  await Promise.all(Object.keys(configs).map(async key=>{
   if(!GuestSkin[key]||charts.has(key))return;
   const picture=new Image();
   picture.src='data:image/webp;base64,'+GuestSkin[key];
   await picture.decode();
   const tex=new T.Texture(picture);
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   tex.name='Guest · '+key;tex.needsUpdate=true;
   charts.set(key,tex)
  }))
 }
 // A feathered, attached root beneath the swept temple strands. Its edge
 // follows the depth of the cheek to the ear, outside the chart overlap.
 const templeRoots=`
    {
     float w=abs(restPoint.x)*1000.,h=restPoint.y*1000.,d=-restPoint.z*1000.;
     float swept=1.-guestStyle.y;
     float rim=45.6-51.3*smoothstep(-3.,49.,d)+13.*smoothstep(48.,78.,d);
     rim+=6.7*(1.-smoothstep(48.,75.,w))-4.57*swept;
     float crown=smoothstep(44.,65.,w)*smoothstep(-9.,13.,d)*(1.-smoothstep(82.,127.,d));
     float ear=smoothstep(66.,75.,d)*smoothstep(68.,79.,w)*(1.-smoothstep(-5.,16.,h));
     vec2 pt=vec2(restPoint.y-.42*restPoint.z+.11*restPoint.x,restPoint.z);
     float hairs=texture2D(grainMap,pt*vec2(.93,3.47)).g-.5;
     float roots=smoothstep(-5.,6.,h-rim+4.31*hairs)*crown*(1.-ear);
     vec3 colour=mix(vec3(.0087,.0061,.0097),vec3(.011,.007,.0058),swept);
     diffuseColor.rgb=mix(diffuseColor.rgb,colour*(1.+.573*hairs),roots*.973);
     cheekGuard=max(cheekGuard,roots*.829);
    }
 `;
 const underEye=`
    // A soft tear film follows the lid arc. Light catches the lower
    // edge of a wet lid while the upper lashes shadow the sclera.
    {
     float u=(fx-dimensions.x)*75.;
     float v=sqrt(max(.0,1.-u*u));
     float band=restPoint.y+.00562*v+.00056-.00091*u;
     float outer=(1.-smoothstep(.67,1.08,abs(u)))*smoothstep(-.002,.01,restPoint.z);
     float contact=(1.-smoothstep(.00029,.00183,abs(band)))*outer;
     float lower=(1.-smoothstep(.00067,.00637,abs(band+.0027)))*outer;
     vec3 shine=vec3(.028,.023,.019)*contact+vec3(.022,.015,.011)*lower;
     outgoingLight+=eyeGain*shine*(1.-expression.x)*pigmentW;
    }
 `;
 const whiskers=`
    // Direct highlights on stubble are much broader than on skin.
    // The projection already contains relief under the alae and at the
    // moustache. Suppress the second, narrow studio rim on those folds.
    {
     float u=fx*1000.,v=-restPoint.y*1000.;
     float beardZone=1.-smoothstep(6.,17.,abs(v-(guestStyle.x>.5?51.:48.)));
     float wingZone=smoothstep(5.,14.,u)*(1.-smoothstep(6.,19.,abs(v-36.)));
     float belt=max(beardZone,wingZone)*(1.-smoothstep(28.,42.,u));
     float tail=1.-smoothstep(.46,.85,dot(normal,viewUnit));
     float warm=max(.0,outgoingLight.b-.56*outgoingLight.r);
     float rim=clamp(.364*tail+4.11*warm,.0,.58);
     float contact=belt*smoothstep(.006,.018,restPoint.z)*pigmentW;
     outgoingLight=mix(outgoingLight,scatter,contact*(.359+rim));
    }
 `;
 const shortFuzz=`
    {
     float top=restPoint.y*1000.,d=-restPoint.z*1000.;
     float lateral=smoothstep(6.,56.,d);
     float nearLine=mix(guestStyle.x>.5?79.:81.,33.,lateral);
     nearLine-=smoothstep(35.,63.,fx*1000.)*4.2;
     float close=smoothstep(nearLine-3.,nearLine+7.,top)*upperHead;
     vec2 drift=restPoint.xy+restPoint.z*vec2(.271,.683);
     vec3 noise=texture2D(grainMap,drift*3.69).rgb-.5;
     float pile=clamp(.861-.512*noise.g-.538*noise.b+.282*grain.z,.31,1.278);
     vec3 darkened=diffuseColor.rgb*mix(vec3(.683,.837,1.06),vec3(.893,.969,1.047),guestStyle.x);
     diffuseColor.rgb=mix(diffuseColor.rgb,darkened*pile,close);
     cheekGuard=max(cheekGuard,close*.757);
    }
    // The clipped sideburn is lighter than the shaded beard. Join the
    // two with short, irregular strokes in the natural hollow by the ear.
    {
     float drop=-restPoint.y*1000.,x=fx*1000.,z=restPoint.z*1000.;
     float lateral=smoothstep(51.,65.,x)*(1.-smoothstep(72.,78.,x));
     float depth=z+mix(32.7,22.9,smoothstep(-25.,55.,drop));
     float center=1.-smoothstep(1.,14.9,abs(depth));
     float blend=center*lateral*smoothstep(-36.,-14.,drop)*(1.-smoothstep(58.,77.,drop));
     float fuzzy=smoothstep(-7.,46.,drop);
     vec2 striation=restPoint.yz+restPoint.x*vec2(.24,.92);
     vec3 hairG=texture2D(grainMap,striation*vec2(1.21,2.59)).rgb;
     vec3 pile=vec3(.0138,.0089,.0068)*(.52+.48*hairG.z);
     float tuft=clamp(.463+.281*fuzzy+.811*(hairG.y-.5),0.,1.);
     diffuseColor.rgb=mix(diffuseColor.rgb,pile,blend*tuft*(.858-.24*guestStyle.x));
     cheekGuard=max(cheekGuard,blend*.764);
     // Fine, irregular clumps on the outer beard instead of a cut edge.
     float side=smoothstep(17.,61.,x)*(1.-smoothstep(66.,78.,x));
     float cheek=side*smoothstep(-51.,-27.,z);
     float dist=drop+22.*side-9.*smoothstep(44.,74.,x)+3.81*(hairG.r-.5);
     float fade=cheek*smoothstep(38.,67.,dist)*(1.-smoothstep(66.,94.,dist));
     float weight=clamp((hairG.x-.326)*.51,.0,.387);
     diffuseColor.rgb=mix(diffuseColor.rgb,capTone*vec3(.834,.754,.696),fade*weight);
     float forehead=upperHead*smoothstep(16.,62.,-z)*smoothstep(35.,68.,restPoint.y*1000.);
     float buzz=smoothstep(54.,79.,restPoint.y*1000.)*smoothstep(8.,31.,-z);
     vec3 edge=mix(vec3(.024,.0177,.0146),vec3(.0067,.0058,.0045),guestStyle.x);
     
     float nearness=clamp((.658+.263*hairG.x)*(forehead*.58+.047*buzz),.0,.639);
     diffuseColor.rgb=mix(diffuseColor.rgb,edge,nearness);
    }
 `;
 function projection(s,key){
  const plate=charts.get(key);
  if(!plate||!s.uniforms.studyMap)return;
  s.uniforms.studyMap={value:plate};
  const src=s.fragmentShader;
  const first=src.indexOf('vec3 pigment=texture2D(studyMap');
  const last=src.indexOf('float cheekGuard=0.;',first);
  if(first<0||last<first)return;
  s.fragmentShader=(src.slice(0,first)+`
    vec4 guestInk=texture2D(studyMap,atlasCoord.xy);
    float pigmentW=.0;
    diffuseColor.rgb*=guestTone;
   `+src.slice(last))
   .replace('outgoingLight*=1.-vec3(.388,.453,.473)*fringeAO;', 'outgoingLight*=1.-vec3(.21,.248,.266)*fringeAO;')
   .replace('float surfaceDetail=',`
    pigmentW=clamp(guestInk.a*atlasCoord.z,0.,1.)*upperHead;
    diffuseColor.rgb=mix(diffuseColor.rgb,guestInk.rgb,pigmentW);
    ${key==='fei'||key==='hong'?templeRoots:shortFuzz}
    float surfaceDetail=`)
   .replace('(.66+.46*fresh)*','(.66+.46*fresh)*(1.-.79*pigmentW)*')
   .replace('(.53+.23*expression.y)*seam','(.391+.341*expression.y)*seam')
   .replace('float depthFold=reach*','float depthFold=(1.-.71*pigmentW)*reach*')
   .replace('float eyeFloor=reach*','float eyeFloor=(1.-.75*pigmentW)*reach*')
   .replace('(.182+.46*fresh+.33*expression.z+.247*manner.y)','(.182+.46*fresh+.33*expression.z+.247*manner.y)*(1.-.83*pigmentW)')
   .replace('outgoingLight*=1.-.078*eyelid.x*closeFace;',`
    outgoingLight*=1.-.042*eyelid.x*closeFace;
    // Soft scatter, stronger at the nose. The measured colour already
    // carries fine relief, so don't light that detail a second time.
    vec3 scatter=diffuseColor.rgb*eyeGain*vec3(.967,.966,.984);
    outgoingLight=mix(outgoingLight,scatter,pigmentW*(.283+.341*nose+.102*cheek));
    ${key==='ku'||key==='zhan'?underEye+whiskers:''}
    // Move the source's baked highlights back into the studio light.
    // A broad sheen crosses the T-zone. The sides of the nose and the
    // ridge of the lower lip pick up smaller highlights as the head turns.
    {
     float g=1.-smoothstep(.011,.083,fx);
     float headShine=g*smoothstep(.009,.036,restPoint.y)*(1.-smoothstep(.041,.065,restPoint.y));
     float skinFlare=smoothstep(.007,.116,restPoint.z+.042)*pigmentW*closeFace;
     float lobe=pow(halfLambert,37.);
     float fine=pow(halfLambert,105.);
     float highlight=(.41*lobe+.59*fine)*(.253+.41*cheek+.725*nose+.816*headShine);
     float paper=1.-smoothstep(.005,.017,abs(fy));
     vec3 glimmer=vec3(1.,.925,.866)*highlight*(.638+.21*grain.g+.124*tone.x);
     outgoingLight+=glimmer*skinFlare*eyeGain*${key==='zhan'?'.062':key==='ku'?'.035':key==='hong'?'.028':'.024'};
     vec3 glisten=vec3(1.,.788,.765)*(.37*gloss+.14*glint);
     outgoingLight+=glisten*paper*eyeGain*wet*closeFace*(.59+.41*grain.z)*.057;
     // Do not lighten teeth or lash roots.
     float band=paper*(1.-smoothstep(.016,.027,fx))*forwardSkin;
     float cupid=wet*band*(1.-seam);
     vec3 stain=mix(vec3(1.),${key==='fei'?'vec3(1.128,.916,.965)':key==='ku'?'vec3(1.134,.934,.973)':'vec3(1.04,.969,.978)'},cupid);
     outgoingLight*=stain;
    }
   `)
   .replace('vec3(.042,.006,.006)*eyeGain','vec3(.063,.014,.011)*eyeGain')
   .replace('vec3(.058,.008,.004)*ear','vec3(.023,.007,.006)*ear')
   .replace('float glint=pow(halfLambert,32.)','float glint=(1.-.43*pigmentW)*pow(halfLambert,32.)')
   .replace('roughnessFactor=clamp(.646','roughnessFactor=clamp(.646+.049*pigmentW')
 }
 function facePaint(s,key,cfg){
  const high=key==='ku',dark=key==='zhan',soft=key==='fei';
  const skin=high?[.392,.181,.108]:dark?[.217,.071,.039]:[.47,.289,.16];
  Object.assign(s.uniforms,{guestTone:{value:new V(...cfg.tone)},guestStyle:{value:new T.Vector4(high?1:0,soft?1:key==='hong'?.54:.068,dark?1:0,soft?.364:dark?.144:.213)},capTone:{value:new V(...skin)}});
  s.uniforms.chinHair.value=0;
  {
   const hand=Wardrobe.materials.get(GuestIdentity.resolve(key)+'-hands').color;
   s.uniforms.neckTone.value.set(hand.r,hand.g,hand.b,soft?1.45:high||dark?1.568:1.541);
   s.fragmentShader=s.fragmentShader.replace('float upperHead=smoothstep(neckTone.w+.0115,neckTone.w+.059,hem);',
    'float upperHead=max(smoothstep(neckTone.w+.009,neckTone.w+.033,hem),smoothstep(-.056,-.009,restPoint.z));');
  }
  s.uniforms.undertone.value.set(...cfg.lipColor);
  // The neck is already cut against the summer body. A second
  // inward offset here would uncover little triangles at the collar seam.
  s.vertexShader=s.vertexShader.replace('float collar=smoothstep','float collar=0.*smoothstep');
  s.vertexShader=s.vertexShader.replace('float smile=expression.z*',`float articulating=smoothstep(.02,.55,diction.z+abs(diction.x)+diction.y);
    float smile=mix(expression.z,min(expression.z,.46-.31*diction.y+.16*diction.x),articulating)*`);
  if(high||dark||soft)s.vertexShader=s.vertexShader
   .replace('float corners=mouth*smoothstep(.004,.025,ax);','float corners=mouth*smoothstep(.008,.029,ax)*(1.-smoothstep(.01,.023,abs(nearLip)));')
   .replace('transformed+=shift*frameOfFace.w;',`
    float joy=smoothstep(.31,.818,expression.z)*smoothstep(.019,.381,jaw)*(1.-.92*articulating);
    // Speaking and smiling use different lip shapes. Round the vowels
    // without pulling the gum line sideways with the lips.
    float speaking=max(smoothstep(.16,.847,jaw)*(1.-smoothstep(.17,.6,expression.z)),diction.y*.693*smoothstep(.023,.168,jaw));
    float oval=mouth*(1.-smoothstep(.018,.029,abs(nearLip)))*speaking;
    shift.x-=fp.x*oval*${high?'.194':dark?'.236':'.119'};
    shift.y-=oval*anatomy.x*${high?'.0049':dark?'.0056':'.0019'};
    shift.z+=oval*(.0038+.00218*anatomy.x);
    float middle=1.-smoothstep(.004,.027,ax);
    float t=smoothstep(.006,.024,ax);
    float edge=1.-smoothstep(.004,.016,abs(nearLip));
    shift.y+=mouth*edge*joy*(middle*upperLip*.00249-.00081*t+.00041*anatomy.x);
    shift.y+=corners*smile*${soft?'-.00059':high?'-.000677':'.00072'};
    shift.y-=mouth*middle*joy*anatomy.x*${dark?'.00234':high?'.000186':'.00041'};
    shift.y+=corners*joy*${soft?'.00107':high?'-.000871':'.00049'};
    shift.x+=sign(fp.x)*joy*corners*${soft?'.00052':high?'.000869':'.000801'};
    shift.y+=.001436*joy*cheek;
    float cheekSide=smoothstep(.019,.034,ax)*(1.-smoothstep(.034,.052,ax));
    float cornerShape=cheekSide*(1.-smoothstep(.007,.018,abs(nearLip)));
    float delight=joy*cornerShape;
    float grin=delight*(1.+.074*sign(fp.x));
    shift.y+=grin*${dark?'.00171':high?'-.00031':'.00107'};
    shift.x+=sign(fp.x)*delight*${dark?'.00091':high?'-.00034':'.00079'};
    shift.z-=delight*${dark?'.00117':'.00067'};
    float laughLine=joy*cheek*smoothstep(.012,.025,-fp.y)*smoothstep(.024,.041,ax);
    shift.y+=laughLine*${dark?'.00208':'.00097'};
    shift.z+=laughLine*${dark?'.00187':high?'.00112':'.00076'};
    shift.x+=sign(fp.x)*laughLine*.00069;
    shift.y+=brow*(1.-blink)*(expression.w-.24)*${browLift(key)};
   // A smile is directional. Keep the centre of the vermilion soft,
   // slightly lift the tail, and move the cheeks with the lower lid.
       // Pull the red border in at the commissure. The smile is still wide
    // in X, but upper and lower lip meet before the cheek turns away.
    float edgeIn=smoothstep(${dark?'.019,.033':'.015,.028'},ax);
    float cornerSeal=edgeIn*mouth*edge*joy;
    shift.y+=cornerSeal*(anatomy.x-.32)*${dark?'.00462':high?'.00231':'.00251'};
    shift.z+=cornerSeal*(anatomy.x-.31)*.002;
    shift.x-=sign(fp.x)*cornerSeal*${dark?'.00137':high?'.00096':'.00027'};
   float tilt=smoothstep(.012,.028,ax)*mouth;
   float C=joy*(1.-.46*expression.x);
   shift.y+=${soft?'.00132*tilt*C-.00026':'.00063*tilt*C+.00041'}*middle*mouth*joy;
   shift.y+=.00053*cheek*C;
   shift.z-=.00066*tilt*C;
   // Stabilise the alar base. Cheek lift and commissure motion should
   // taper to zero before reaching the wings of the nose.
   float alar=(1.-smoothstep(.016,.029,ax))*(1.-smoothstep(.011,.021,abs(nearLip-.026)));
   shift*=1.-.934*alar;
   transformed+=shift*frameOfFace.w;`);
  s.fragmentShader='uniform vec3 guestTone,capTone;uniform vec4 guestStyle;\n'+s.fragmentShader
   .replace('outgoingLight*=1.-hollow*upperHead*vec3(.198,.23,.261);',high||dark?`
    outgoingLight*=1.-hollow*upperHead*vec3(.198,.23,.261);
    // Tone down the studio rim where the two lip surfaces turn inwards.
    float curl=smoothstep(.017,.023,fx)*(1.-smoothstep(.036,.045,fx));
    curl*=(1.-smoothstep(.002,.008,abs(fy)))*forwardSkin;
    float rim=smoothstep(.69,.98,outgoingLight.b/max(.001,outgoingLight.r));
    outgoingLight=mix(outgoingLight,vec3(.126,.042,.027)*eyeGain,curl*rim*.78);
   `:'outgoingLight*=1.-hollow*upperHead*vec3(.198,.23,.261);')
   .replace('float surfaceDetail=',(charts.has(key)?'':detail)+(high||dark?crop:rootPaint)+'\nfloat surfaceDetail=')
   .replace('float surfaceDetail=(grain.x*.065+tone.x*.034)','float surfaceDetail=(1.-.461*guestStyle.y)*(grain.x*.065+tone.x*.034)');
 }
 const jersey=new Map();
 function number(key){
  if(jersey.has(key))return jersey.get(key);
  // Lower half of the atlas carries two ink passes for the numbers.
  // Upper half holds an original woven, star-and-laurel arm motif.
  const c=canvas(512);c.textAlign='center';c.textBaseline='middle';
  if(key==='zhan'){
   c.save();c.lineJoin=c.lineCap='round';c.strokeStyle=c.fillStyle='#fff';
   c.translate(224,133);c.rotate(-.173);
   for(let i=0;i<3;i++){
    c.beginPath();c.lineWidth=[2.7,6.,1.6][i];c.arc(0,0,41+i*8,0,2*PI);c.stroke()
   }
   for(let k=0;k<8;k++){
    c.beginPath();c.moveTo(0,-37);c.lineTo(6,-13);c.lineTo(0,-6);c.lineTo(-6,-13);
    c.closePath();c.fill();c.rotate(PI/4)
   }
   for(const mirror of [-1,1]){
    c.save();c.scale(mirror,1);c.beginPath();c.moveTo(13,94);
    c.bezierCurveTo(151,55,73,-33,156,-76);c.lineWidth=4.6;c.stroke();
    for(let j=0;j<7;j++){
     c.save();c.translate(53+69*Math.sin(j*.29),70-j*21);c.rotate(-1.04+j*.263);
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-8,-21,8,-26,5,-42);c.bezierCurveTo(12,-25,14,-12,0,0);c.fill();c.restore()
    }
    c.beginPath();c.moveTo(9,-73);c.bezierCurveTo(78,-98,88,-52,128,-85);c.lineWidth=2.3;c.stroke();
    c.restore()
   }
   c.restore()
  }
  c.fillStyle='#fff';c.strokeStyle='#fff';c.lineJoin='round';
  c.font='900 48px Arial,sans-serif';
  for(const [i,letter]of Array.from('CAMPUS').entries()){
   const k=i-2.5;
   c.save();c.translate(256+49*k,286+2.27*k*k);c.rotate(.0921*k);
   c.fillText(letter,0,0);c.restore()
  }
  c.font='900 191px "Arial Black",Arial,sans-serif';
  const n=key==='ku'?'30':'23';
  c.lineWidth=22;c.strokeStyle='#000';c.strokeText(n,256,413,428);
  c.lineWidth=4.7;c.strokeStyle='#fff';c.strokeText(n,256,413,428);c.fillText(n,256,413,428);
  const t=texture(c);t.anisotropy=4;jersey.set(key,t);return t
 }
 // Ease the waist and round off the shoulder cap in the garment bind pose.
 // Work only where the mesh has no welds with the neck, hands or shoes.
 function tailor(source,gown){
  const g=source.clone(),ix=g.index.array;
  const {position:p,normal:n,skinIndex:j,skinWeight:w}=g.attributes;
  const old=source.attributes,near=[],changed=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++){
   const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);
   const waist=smooth(gown?.978:1.002,gown?1.077:1.096,y)
    *smooth(gown?1.263:1.269,gown?1.149:1.161,y)*smooth(gown?.156:.183,gown?.071:.093,x);
   if(waist&&z<-.006){
    const curve=gown?.066+.033*smooth(1.157,1.017,y)+.011*smooth(1.141,1.251,y)
     :.089+.021*smooth(1.163,1.037,y)+.011*smooth(1.16,1.29,y);
    const side=smooth(.012,gown?.139:.177,x);
    const back=-curve+(.032+.011*side)*side;
    p.setZ(i,lerp(z,back,waist*smooth(-.006,-.052,z)));
    changed[i]=1
   }
   const ax=x/(gown?.883:1),h=y/(gown?.929:1);
   const deltoid=smooth(.126,.183,ax)*smooth(.422,.303,ax)*smooth(1.162,1.349,h);
   const underarm=smooth(.109,.147,ax)*smooth(.19,.154,ax)*smooth(1.18,1.254,h)*smooth(1.437,1.341,h);
   const join=Math.max(deltoid,underarm*.68);
   if(join>.001){near[i]={join,edges:[]};changed[i]=1}
  }
  for(let q=0;q<ix.length;q+=3){
   const a=ix[q],b=ix[q+1],c=ix[q+2];
   near[a]?.edges.push(b,c);near[b]?.edges.push(c,a);near[c]?.edges.push(a,b)
  }
  const weights=new Float32Array(Wardrobe.bones.length);
  near.forEach(({join,edges},i)=>{
   if(edges.length<4)return;
   let a=0,b=0,c=0;
   const prop=.39*join/edges.length;
   weights.fill(0);
   for(const k of edges){
    a+=old.position.getX(k);b+=old.position.getY(k);c+=old.position.getZ(k);
    for(let h=k*4;h<k*4+4;h++)weights[old.skinIndex.array[h]]+=old.skinWeight.array[h]*prop
   }
   const dx=a/edges.length-p.getX(i),dy=b/edges.length-p.getY(i),dz=c/edges.length-p.getZ(i);
   const movement=join*Math.min(.724,.0057/Math.max(.00001,Math.hypot(dx,dy,dz)));
   p.setXYZ(i,p.getX(i)+dx*movement,p.getY(i)+dy*movement,p.getZ(i)+dz*movement);
   let sum=0;
   for(let h=i*4;h<i*4+4;h++)weights[j.array[h]]+=w.array[h]*(1.-.39*join);
   for(let h=i*4;h<i*4+4;h++){
    let idx=0;
    for(let q=1;q<weights.length;q++)if(weights[q]>weights[idx])idx=q;
    j.array[h]=idx;sum+=w.array[h]=weights[idx];weights[idx]=0
   }
   if(sum>0)for(let h=i*4;h<i*4+4;h++)w.array[h]/=sum
  });
  FaceStudio.normals(g);
  for(let i=0;i<n.count;i++)if(!changed[i])n.setXYZ(i,old.normal.getX(i),old.normal.getY(i),old.normal.getZ(i));
  return g
 }
 function basketball(s,key){
  const blue=key==='ku';
  s.uniforms.teamPatch.value=number(key);
  s.vertexShader=s.vertexShader
   .replace('float width=.018*loose*chest+.018*loose*leg+.003*waist;',`
    float width=.018*loose*chest+.018*loose*leg+.003*waist;
    if(kitNo>14.5){
     // Tuck the shirt into the waistband. Let the body of the jersey
     // bridge the ribs above it, and keep extra ease by the leg opening.
     float belt=smoothstep(.936,1.038,y)*(1.-smoothstep(1.047,1.116,y));
     float rib=smoothstep(1.041,1.135,y)*(1.-smoothstep(1.198,1.35,y));
     width=.009*chest+.014*leg-.014*belt*trunk+.016*trunk*rib;
     float drape=smoothstep(1.037,1.081,y)*(1.-smoothstep(1.094,1.179,y));
     width+=trunk*drape*(.0027+.0018*sin(93.*ax+33.*z));
     gather=1.+.079*sin(117.*ax+29.*y+41.*z)+.032*cos(173.*z+75.*y);
     float upperArm=smoothstep(.151,.228,ax)*(1.-smoothstep(.309,.474,ax))*smoothstep(1.143,1.321,y);
     float build=${blue?'.0021':'.00734'}*upperArm;
     transformed.x+=normal.x*build;transformed.y+=normal.y*build;transformed.z+=normal.z*build;
    }
   `)
   .replace('transformed.y-=.004*waist*cos(82.*ax+z*44.);','transformed.y-=(kitNo>14.5?.0011:.004)*waist*cos(82.*ax+z*44.);');
  const recipe=blue?`
    lit=mix(clothing*1.176,vec3(.013,.041,.492),.609);
    shade=vec3(.995,.549,.031);
    sunset=vec3(.894,.084,.012);
  `:`
    lit=mix(clothing*1.77,vec3(.981,.538,.015),.71);
    shade=vec3(.082,.017,.249);
    sunset=vec3(.973,.89,.744);
  `;
  s.fragmentShader=s.fragmentShader.replace('panel=mix(lit,shade,.097+.321*(1.-topPanel));',recipe+'panel=lit*(.983-.077*(1.-topPanel));')
   .replace('line=max(line,letter);',`
    float inkPass=texture2D(teamPatch,clipped*vec2(1.,.5)).r;
    vec3 inkTone=${blue?'mix(sunset,white,smoothstep(.738,.754,clipped.y))':'shade'};
    panel=mix(panel,mix(white,inkTone,inkPass),letter);
    line*=1.-letter;
    float badge=length(vec2((x-.087)*.873,y-1.366));
    float star=edgeBand(badge-.0091,.0016)+edgeBand(badge,.0041);
    panel=mix(panel,shade,star*front*boundary(u));`)
   .replace('if(ball)lowCollar+=-.048-.37*x;','')
   .replace('(pit-.005-y)/.182+.285','(pit-.023-y)/.19+.285')
   .replace('float scoop=collarGap-lowCollar+.188*smoothstep(.011,.115,x);',
    'float scoop=collarGap-lowCollar+.188*smoothstep(.011,.115,x);if(ball){float drop=max(.0,1.549-y);scoop=length(vec2(x,drop*(.087/mix(.075,.139,front))))-.087;}')
   .replace('float torso=max(notArm,shoulderBlend);','float torso=max(notArm,shoulderBlend);if(ball)torso=max(notArm,(1.-smoothstep(.151,.164,x))*smoothstep(1.33,1.419,y));')
   .replace('float sideX=armX-x-(ball?.048:.055)*smoothstep(pit-.1,pit+.092,y)+.007*front;',
    'float sideX=armX-x-(ball?.048:.055)*smoothstep(pit-.1,pit+.092,y)+.007*front;if(ball)sideX=.176-x-.036*smoothstep(pit-.09,pit+.121,y)+.006*front;')
   .replace('sideX=max(sideX,pit-.083-y);','sideX=ball?-roundMin(-sideX,y-pit+.076,.031):max(sideX,pit-.083-y);')
   .replace('float stripeB=radial*','float stripeB=(1.-smoothstep(1.213,1.284,y))*radial*')
   .replace('-.024,.0057)*radial;','-.024,.0057)*radial*(1.-smoothstep(1.216,1.285,y));')
   .replace('float waistY=y-beltY+.002*cos(24.*x);','float waistY=y-beltY+.002*cos(24.*x);if(ball)waistY=y-1.054;')
   .replace('float beltBand=boundary(.029-abs(waistY+.017));','float beltBand=boundary((ball?.017:.029)-abs(waistY+.017));')
   .replace('if(!zip)skin=mix(skin,mix(shade,neon,stripeBand),wrapFit);',
    'if(!zip)skin=mix(skin,mix(shade,neon,stripeBand),wrapFit);'+(blue?'':`
     if(ball){
      // Roll the pattern around the upper arm in its rest frame.
      vec2 towards=vec2(x-.292,y-1.341);
      float transverse=dot(towards,vec2(.69,.72));
      float armLength=dot(towards,vec2(.72,-.69));
      float delta=(u>0.?.507:.578)+atan(transverse,z+.00001)*.159154;
      float track=(u>0.?.634:.432)-(u>0.?3.36:4.52)*armLength;
      float ink=texture2D(teamPatch,vec2(delta,.507+.483*clamp(track,0.,1.))).a;
      float fade=smoothstep(.169,.219,x)*(1.-smoothstep(.48,.514,x));
      fade*=smoothstep(-.017,.077,track)*(1.-smoothstep(.935,1.014,track));
      float strength=fade*(.447*ink+.081*(1.+.337*wind));
      skin=mix(skin,skin*vec3(.135,.199,.244),strength);
      if(u<0.){
       float start=armLength-.076;
       float end=-.0053-cuff;
       float sleeve=boundary(min(start,end))*arm;
       float edge=max(edgeBand(start-.008,.0021),edgeBand(end-.007,.0018));
       float ribbing=.023*broad*cos(1243.*cuff)+.039*edge;
       vec3 whiteSleeve=vec3(.795,.762,.746)*(.836+ribbing+.039*wind);
       skin=mix(skin,whiteSleeve*(1.-.26*edge),sleeve);
       skin*=1.-.133*exp(-abs(min(start,end))*158.)*arm;
      }
     }
    `))
   .replace('panel=mix(panel,sunset,max(edgeZ,edgeB));','panel=mix(panel,shade,max(edgeZ,edgeB));panel=mix(panel,sunset,edgeBand(edgeT-.021,.0016));')
   .replace('line=max(bandEdge,max(edgeZ*.85,edgeBand(edgeT-.006,.003)));','line=max(.724*bandEdge,max(edgeZ*.23,edgeBand(edgeT-.006,.00231)));line=max(line,edgeBand(waistY+.026,.00148));panel=mix(panel,sunset,edgeBand(waistY+.008,.00194));');
 }
 function formal(s){
  s.fragmentShader=s.fragmentShader
   .replace('mix(vec3(.902,.824,.691),dye,.272)','mix(vec3(.009,.013,.027),dye,.082)')
   .replace('mix(ink,dye,.036)','mix(vec3(.012,.015,.026),dye,.071)')
   .replace('mix(pearl,ink,.34)','mix(pearl,ink,.687)')
   .replace('rough=.433;satin=.223;','rough=.569;satin=.117;')
   .replace('clasp,.27*thread(s-.887,.026)','pearl,.128*thread(s-.887,.026)')
   .replace('float bib=boundary(.054-.054*below/at-x)*front;',`
    // A narrow open V shows the real throat under two pressed collar leaves.
    if(c<.5&&front>.64&&below<.058-.833*x)discard;
    float bib=boundary(.064-.061*below/at-x)*front;
    pearl=mix(cream,vec3(.77,.868,.991),.43);`)
   .replace('finish=mix(wool,pearl,bib);',`
    float woven=cos(2276.*xx+42.*z)*tight;
    float silk=.936+.017*woven+.049*cos(216.*xx-.984*sin(86.*below));
    finish=mix(wool,pearl*silk,bib);
    float edgeV=thread(below-.061+.833*x,.0018);
    float buttonD=length(vec2(xx,repeatY(below-.132,.056)));
    float studs=boundary(.0047-buttonD)*smoothstep(.101,.113,below);
    finish=mix(finish,pearl*.643,bib*max(studs,.56*edgeV));
    finish+=vec3(.16)*thread(buttonD-.003,.00086)*studs*bib;`)
   .replace('diffuseColor.rgb=finish*detailCut.w',`
    if(abs(c-10.)<.1){
     float fold=thread(xx-.009,.00127);
     float stud=coin(vec2(xx,below-.132),.00453);
     finish=mix(cream,vec3(.77,.868,.991),.43)*(.951-.153*fold-.339*stud);
     rough=.614;satin=.0;relief=.00036*fold;
    }
    diffuseColor.rgb=finish*detailCut.w`)
   .replace('finish=pearl*1.046;stitch=thread(s-.087,.031);rough=.5;',`
    finish=mix(cream,vec3(.79,.862,.985),.519)*(.774+.138*cos(5.42*s));
    stitch=thread(s-.061,.021);rough=.57;`);
 }
 function cleanSuit(g){
  const suit=g.clone(),e=suit.attributes.trim,p=suit.attributes.position,ix=suit.index.array,parts=[];
  // Each row is measured down from the root of the neck. The points at
  // the outer edge of the notch and the centre roll have separate heights.
  const seam=[
   [53,78,19,44],[51,103,44,65],[48,119,62,79],
   [47,98,72,87],[45,133,83,81],[42,127,102,102],
   [39,116,131,135],[34,105,159,167],[29,93,183,194]
  ];
  // Project each leaf onto the actual shirt. It narrows toward the clavicle
  // and does not have the same curvature as the lapel at the buttons.
  const panels=[];
  for(let i=0;i<ix.length;i+=3){
   if(e.getX(ix[i])!==0)continue;
   const tri=[];
   for(let k=i;k<i+3;k++){
    const j=ix[k];tri.push(p.getX(j)*1000,1539.75-p.getY(j)*1000,p.getZ(j)*1000)
   }
   if(Math.min(tri[1],tri[4],tri[7])<254&&Math.max(tri[0],tri[3],tri[6])>=0)panels.push(tri)
  }
  function chest(h,x){
   const start=55.1+h*.649-.00072*x*x+1.43*Math.sin(h*.061)+.4*Math.min(0,h-33)-.409*Math.max(0,h-126);
   let skin=-1e4;
   x=Math.abs(x);
   for(const [a,b,c,d,f,g,j,k,l]of panels){
    const det=(f-k)*(a-j)+(j-d)*(b-k);
    if(Math.abs(det)<.001)continue;
    const u=((f-k)*(x-j)+(j-d)*(h-k))/det;
    const v=((k-b)*(x-j)+(a-j)*(h-k))/det;
    if(u>=0&&v>=0&&u+v<=1)skin=Math.max(skin,c*u+g*v+l*(1-u-v))
   }
   return Math.abs(skin-start)<41?lerp(start,skin,.814):start
  }
  for(let i=0;i<p.count;i++){
   const type=e.getX(i),u=e.getY(i),t=e.getZ(i),side=Math.sign(p.getX(i));
   if(type===9){
    const x=lerp(25.31-6.36*t,55.42-14.51*t,u);
    const h=lerp(38.61-24.12*u,99.86+15.18*u,t)+2.12*Math.sin(Math.PI*u)*t;
    const lift=12.11+4.18*Math.sin(Math.PI*t)+.49*u+2.576*(1-u)*(1-t);
    p.setXYZ(i,side*x*.001,1.53975-h*.001,(chest(h,x)+lift)*.001)
   }else if(type===10){
    const x=(2*u-1)*(.0104+.0015*t);
    const h=lerp(94.-1.8*Math.abs(2*u-1),177.,t);
    p.setXYZ(i,x,1.53975-h*.001,.001*(chest(h,1000*x)+3.82-1.65*t))
   }else if(type===8){
    const row=Math.round(t*14);
    if(row>=seam.length)continue;
    const [a,b,c,d]=seam[row],x=lerp(a,b,u),h=lerp(c,d,u);
    const lift=6.52+3.56*(1-u)+1.843*Math.sin(Math.PI*u)+(row<4?2.91*u:0);
    const z=Math.max(chest(h,x)+lift,p.getZ(i)*1e3-12.*smooth(8,4,row));
    p.setXYZ(i,side*x*.001,1.53975-h*.001,z*.001)
   }
  }
  for(let j=0;j<ix.length;j+=3){
   const panel=e.getX(ix[j]);
   if(panel>=10.5&&panel<11.5)continue;
   parts.push(ix[j],ix[j+1],ix[j+2])
  }
  suit.setIndex(parts);FaceStudio.normals(suit);return suit
 }
 // Grooming geometry shares a single draw and reuses the project's
 // directional strand atlas. Vertex motion records jaw weight separately
 // from the response of long locks to a moving head.
 const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function comb(key){
  const pos=[],uv=[],color=[],normals=[],weft=[],idx=[],tan=[];
  const last=new V(),pt=new V(),dir=new V(),axis=new V(),normal=new V();
  function lock(curve,width,ink,layer=0,skin=null,jaw=0,drift=0,tip=0){
   const n=curve.length-1;
   last.set(0,0,0);
   for(let j=0;j<=n;j++){
    const a=curve[j],t=j/n;
    dir.subVectors(curve[Math.min(n,j+1)],curve[Math.max(0,j-1)]).normalize();
    if(skin)normal.copy(skin);else normal.set(a.x*.914,Math.max(a.y-11,-24),a.z+85).normalize();
    axis.crossVectors(dir,normal);
    if(axis.lengthSq()<1e-7)axis.copy(last);
    axis.normalize();
    if(axis.dot(last)<0)axis.negate();
    if(j)axis.lerp(last,.284).normalize();
    last.copy(axis);
    const taper=key==='fei'||key==='hong'?.341+.659*smooth(.008,.197,t):1;
    const span=width*(.533+.467*Math.sin(Math.PI*t)**.51)*(1.-.696*smooth(.66,1,t))*taper;
    for(let k=0;k<2;k++){
     pt.copy(a).addScaledVector(axis,(2*k-1)*span);
     pos.push(pt.x*.001,.045+pt.y*.001,.063+pt.z*.001);
     uv.push((layer+.017+k*.966)*.25,.042+.886*t);
     normals.push(normal.x,normal.y,normal.z);
     color.push(ink.r,ink.g,ink.b);
     tan.push(dir.x,dir.y,dir.z);
     weft.push(jaw,drift*smooth(-17,-226,a.y),tip*t);
     if(j&&k){const q=pos.length/3-1;idx.push(q-3,q,q-1,q-3,q-2,q)}
    }
   }
  }
  function bake(){
   const g=new T.BufferGeometry();
   for(const [kind,arr,w]of [['position',pos,3],['normal',normals,3],['uv',uv,2],['color',color,3],['groom',weft,3],['flow',tan,3]])g.setAttribute(kind,new T.Float32BufferAttribute(arr,w));
   g.setIndex(idx);g.computeBoundingSphere();
   const proto=Portraits.models.get(GuestIdentity.resolve(key)).children.find(o=>o.material?.userData.locks).material;
   const m=new T.MeshStandardMaterial({roughness:.786,envMapIntensity:.195,vertexColors:true,map:proto.map,alphaTest:.047,
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
   m.name='Groomed strands';m.userData.guestHair=true;
   const o=new T.Mesh(g,m);o.name='Fine locks';o.receiveShadow=true;
   return o
  }
  return {lock,bake}
 }
 function grooming(a,m){
  const base=m.onBeforeCompile,brush=a.guest==='fei'||a.guest==='hong';
  m.customProgramCacheKey=()=> 'guest-strands-'+a.guest;
  m.onBeforeCompile=s=>{
   base(s);
   Object.assign(s.uniforms,{hairWave:a.hairMotion,faceMotion:a.mood,faceShape:a.shape,hairKey:a.eyeExposure});
   const common='varying vec3 direction;\n';
   s.vertexShader=common+'attribute vec3 groom,flow;uniform vec4 hairWave,faceMotion;uniform vec3 faceShape;\n'+s.vertexShader
    .replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec3 tip=position-vec3(0.,.045,.063);
     direction=normalMatrix*flow;
     float th=groom.x*(faceMotion.y*.078+faceMotion.z*.0005);
     vec2 hinge=tip.yz+vec2(.018,.061);
     transformed.yz+=mat2(cos(th),sin(th),-sin(th),cos(th))*hinge-hinge;
     float nearLip=tip.y+faceShape.y;
     float lip=(1.-smoothstep(.011,.041,abs(nearLip)))*(1.-smoothstep(.022,.046,abs(tip.x)))*smoothstep(.004,.013,tip.z);
     float corner=lip*smoothstep(.004,.025,abs(tip.x))*faceMotion.z;
     transformed.y+=corner*.00247+lip*(1.-groom.x)*faceMotion.y*.0018;
     transformed.x+=sign(tip.x)*.0022*corner;
     transformed.z-=.00131*corner;
     float sway=groom.y,turn=hairWave.w;
     transformed.x+=sway*(hairWave.x+.012*hairWave.z*sin(turn-1.04-1.4*sway));
     transformed.z-=sway*(hairWave.y+.012*hairWave.z*sin(turn*2.-1.8*sway));
     transformed.y+=sway*dot(hairWave.xy,hairWave.xy)*2.17;
     transformed.xy+=groom.z*vec2(.061*hairWave.x,.04*hairWave.y);
    `);
   s.fragmentShader=common+'uniform float hairKey;\n'+s.fragmentShader
    .replace('#include <alphatest_fragment>',`
     float side=fract(vMapUv.x*4.);
     float shade=smoothstep(.021,.169,side)*(1.-smoothstep(.831,.983,side));
     float line=smoothstep(.026,.153,vMapUv.y)*(1.-smoothstep(.561,.93,vMapUv.y));
     diffuseColor.a*=shade*line;
     #include <alphatest_fragment>`)
    .replace('#include <opaque_fragment>',`
     vec3 view=normalize(vViewPosition);
     float q=dot(normalize(direction+vec3(.000001)),normalize(view+vec3(-.423,.47,.723)));
     float spec=pow(max(0.,1.-q*q),31.);
     outgoingLight*=.692;outgoingLight+=vec3(.008,.0069,.006)*hairKey*spec;
     #include <opaque_fragment>`);
   if(brush)s.fragmentShader=s.fragmentShader
    .replace('outgoingLight*=.692;','outgoingLight*=.93;')
    .replace('vec3(.008,.0069,.006)',a.guest==='hong'?'vec3(.023,.015,.0091)':'vec3(.018,.0139,.0163)')
    .replace('diffuseColor.a*=shade*line;',`
     float linePhase=vMapUv.x*741.+vMapUv.y*1.467;
     float dye=.74+.166*cos(linePhase*1.379)+.113*cos(linePhase*3.679-.153*cos(linePhase*.773));
     diffuseColor.a*=shade*sqrt(line)*mix(.37,.92,smoothstep(.038,.171,vMapUv.y));
     diffuseColor.rgb*=dye*mix(.703,1.641,smoothstep(.0,.73,vMapUv.y));
    `);
    if(a.guest==='hong')s.fragmentShader=s.fragmentShader.replace('outgoingLight*=.93;',`
      // A narrow amber sheen rolls across the highlighted bundles.
      float wheat=smoothstep(.022,.461,vColor.r-.78*vColor.b);
      float track=vMapUv.x*561.3+.736*sin(5.2*vMapUv.y);
      float thin=clamp(fwidth(track),.0,1.);
      float fibre=mix(.757+.213*cos(track)+.358*sin(track*1.93),.731,thin);
      float ends=smoothstep(.061,.42,vMapUv.y);
      float lightMix=.432+.568*ends;
      vec3 gloss=vec3(.063,.037,.016)+spec*vec3(.119,.067,.036);
      outgoingLight=outgoingLight*(.995-.047*wheat)+hairKey*gloss*wheat*lightMix*fibre;
    `);
  }
 }
 function stubble(key,entry,spec){
  const blue=key==='ku',seed=random(blue?82356:9015);
  const {lock,bake}=comb(key);
  const g=entry.geom.face,ix=g.index.array,p=g.attributes.position,n=g.attributes.normal,flex=g.attributes.anatomy;
  const center=new V(...spec.joints.head).add(new V(...spec.eye));
  const mul=1000/spec.faceScale,seam=entry.shape[1]*1000;
  const sites=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).sub(center).multiplyScalar(mul));
  const basis=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(n,i));
  const P=new V(),Q=new V(),R=new V(),N=new V(),U=new V(),W=new V(),up=new V(0,1,0);
  const color=new T.Color(),curve=Array.from({length:5},()=>new V());
  // Pick the actual skin by bind-space area. The ears, lower lip and neck
  // are excluded before sampling so no strand is projected through them.
  for(let t=0;t<ix.length;t+=3){
   const i=ix[t],j=ix[t+1],k=ix[t+2],A=sites[i],B=sites[j],C=sites[k];
   P.copy(A).add(B).add(C).multiplyScalar(1/3);
   if(P.y < -143||P.y< -16&&P.z< -77||P.y>-15&&P.y<9&&P.z>-27||Math.abs(P.x)>80&&P.y<13)continue;
   const scalp=P.y>0||P.z<-94;
   const area=Q.subVectors(A,B).cross(R.subVectors(C,B)).length()*.5;
   const num=Math.min(15,Math.floor(area*(scalp?(blue?.113:.058):.081)+seed()));
   for(let ii=0;ii<num;ii++){
    let u=seed(),v=seed();if(u+v>1){u=1-u;v=1-v}
    const l=1-u-v;
    P.copy(A).multiplyScalar(l).addScaledVector(B,u).addScaledVector(C,v);
    const ax=Math.abs(P.x),h=P.y,z=P.z,fall=-h,reach=ax+Math.max(0,-z)*.214;
    const neck=fall+.273*ax+.267*Math.max(0,-z);
    let lip=false,density=1,tip=0;
    if(scalp){
     const edge=(blue?80.7:80)-.00236*ax*ax+(blue?1.07:3.65)*Math.sin(ax*.075);
     const line=lerp(edge,28-.26*(-z-21),smooth(5,36,-z));
     const guide=lerp(line,17,smooth(46,68,-z))-31*smooth(32,59,-z)*(1-smooth(54,78,-z))-74*smooth(96,169,-z);
     if(h<guide-2.36||ax>76&&h<19||h<(blue?29:42)||h<39&&z< -102)continue;
     density=smooth(-5,11,h-guide)*(.45+.55*smooth(19,66,h));
     tip=(blue?3.69:1.52)*density;
    }else{
     if(z< -61||neck>136||ax>(blue?72:75)||fall<12||z< -46&&fall>74)continue;
     const away=smooth(16,64,reach),d=fall-seam;
     const cap=seam+(blue?24.2:15+12.6*(1-smooth(3,26,ax)))-(blue?26:42)*away-32*smooth(53,81,reach);
     if(ax<29&&d<1){
      const mid=bell(ax,13,8);
      if(d> -10.9||d< -16.6||z<16||ax<3||seed()>.561+.419*mid)continue;
      lip=true;density=blue?.52:.711;tip=.932
     }else{
      if(d<13&&ax<27||z< -55&&fall>85||fall<cap-.412||ax<22&&d<18&&ax>9)continue;
      density=smooth(-6.4,11,fall-cap)*smooth(139,116,neck);
      tip=(blue?3.17:6.54+2.17*smooth(92,119,fall))*density
     }
    }
    if(seed()>density+(scalp?.129:.046))continue;
    if(!scalp&&charts.has(key)&&z>-19&&ax<57&&fall<seam+32&&seed()<.72)continue;
    N.copy(basis[i]).multiplyScalar(l).addScaledVector(basis[j],u).addScaledVector(basis[k],v).normalize();
    if(!scalp&&N.z<-.46||!scalp&&N.y>.57)continue;
    U.crossVectors(up,N).normalize();
    if(U.lengthSq()<.01)U.set(1,0,0);
    W.crossVectors(N,U).normalize();
    const phase=seed()*6.283,twist=(seed()<.5?1:-1)*(2.64+3.93*seed());
    const scale=.494+seed()*.612,move=tip*scale*(scalp?1:blue?.81:.618);
    const shade=seed(),salt=!blue&&!scalp&&shade>.938;
    color.set(salt?0x756961:scalp?blue?0x403433:0x393232:blue?0x271d16:0x171410);
    color.multiplyScalar(.533+seed()*1.329);
    const radius=scale*(scalp?(blue?1.303:.597):lip?.419:1.121),len=lip?1.92:scalp?1.19:3.75;
    const run=lip?Math.sign(P.x)*1.67:seed()-.5;
    for(let a=0;a<=4;a++){
     const f=a*.25,phase0=phase+twist*f;
     curve[a].copy(P).addScaledVector(N,-.27+move*Math.sin(f*1.744))
      .addScaledVector(U,run*f+Math.sin(phase0)*radius*f)
      .addScaledVector(W,-f*len+Math.cos(phase0)*radius*f)
    }
    const jaw=scalp?0:flex.getX(i)*l+flex.getX(j)*u+flex.getX(k)*v;
    const near=!scalp&&charts.has(key)?smooth(-26,1,z)*smooth(64,44,ax)*smooth(116,91,fall):0;
    const width=(scalp?(blue?1.291:.831):lip?.253:.841)*(.64+.61*seed())*(1.-.68*near);
    lock(curve,width,color,seed()<.697?0:1,N,jaw)
   }
  }
  entry.parts.push(bake())
 }
 // Front depth fields are sampled in the neutral bind pose. Locks grow
 // from the intersection between the actual cap and the sculpted forehead.
 function hairline(entry,spec){
  const W=201,H=164,offset=100;
  const origin=new V(...spec.joints.head).add(new V(...spec.eye));
  function project(g,base,scale){
   const z=new Float32Array(W*H).fill(-120),ix=g.index.array;
   const a=g.attributes.position;
   const at=Array.from({length:a.count},(_,i)=>new V().fromBufferAttribute(a,i).sub(base).multiplyScalar(1000/scale));
   for(let j=0;j<ix.length;j+=3){
    const A=at[ix[j]],B=at[ix[j+1]],C=at[ix[j+2]];
    if(Math.max(A.y,B.y,C.y)<0||Math.max(A.z,B.z,C.z)< -74)continue;
    const x0=Math.max(-offset,Math.ceil(Math.min(A.x,B.x,C.x))),x1=Math.min(offset,Math.floor(Math.max(A.x,B.x,C.x)));
    const y0=Math.max(0,Math.ceil(Math.min(A.y,B.y,C.y))),y1=Math.min(H-1,Math.floor(Math.max(A.y,B.y,C.y)));
    const ax=A.x-C.x,ay=A.y-C.y,bx=B.x-C.x,by=B.y-C.y,area=ax*by-ay*bx;
    if(Math.abs(area)<1e-6)continue;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const u=((x-C.x)*by-(y-C.y)*bx)/area;
     const v=((y-C.y)*ax-(x-C.x)*ay)/area;
     if(u<0||v<0||u+v>1)continue;
     const k=y*W+x+offset;
     z[k]=Math.max(z[k],u*A.z+v*B.z+(1-u-v)*C.z)
    }
   }
   return (x,y)=>z[Math.round(x)+offset+Math.round(y)*W]??-120
  }
  const cap=project(entry.geom.hair,rootPoint,1),skin=project(entry.geom.face,origin,spec.faceScale);
  const edge=[],high=[];
  for(let x=-75;x<=75;x++){
   let top=0,root=160;
   for(let y=8;y<150;y++){
    const fine=cap(x,y);
    if(fine< -69||fine<skin(x,y)-.87)continue;
    top=y;
    if(root===160&&cap(x,y+2)>-64)root=y
   }
   edge[x+75]=root;high[x+75]=top
  }
  const avg=(a,x)=>{
   const i=clamp(Math.round(x+75),3,147);
   return (.1*(a[i-2]+a[i+2])+.235*(a[i-1]+a[i+1])+.33*a[i])
  };
  function crest(x){
   const y=avg(edge,x);
   return new V(x,y,Math.max(skin(x,y),cap(x,y+2))+.391)
  }
  return {cap,skin,crest,high:x=>avg(high,x)}
 }
 // A light, local interpolant for the sides and crown. The guide points
 // are fitted to this person's scalp before tapering the separate tips.
 function envelope(g){
  const count=144,rows=67,origin=new V(0,9,-89),size=new V(82,110,107);
  const field=new Float32Array(count*rows),weight=field.slice();
  const pos=g.attributes.position;
  const point=i=>new V().fromBufferAttribute(pos,i).sub(rootPoint).multiplyScalar(1000).sub(origin).divide(size);
  const angles=q=>[count*(.5+Math.atan2(q.x,q.z)/(2*PI)),42*Math.atan2(Math.hypot(q.x,q.z),q.y)-.24];
  const idx=g.index.array,visited=new Set();
  function deposit(q){
   const [s,t]=angles(q),d=q.length();
   if(t>rows+4||d<.76||d>1.27)return;
   const spread=t<9?7:t<26?4:3;
   for(let j=Math.max(0,Math.ceil(t-4));j<=Math.min(rows-1,t+4);j++){
    const dz=(t-j)*(t-j)/16;
    for(let i=Math.ceil(s-spread);i<=s+spread;i++){
     const a=1-dz-((s-i)/spread)**2;if(a<=0)continue;
     const k=j*count+(i+count)%count;
     field[k]+=d*a*a;weight[k]+=a*a
    }
   }
  }
  const pts=new Array(pos.count);
  for(const i of idx)if(!visited.has(i)){
   visited.add(i);
   const q=point(i);pts[i]=q;deposit(q)
  }
  for(let j=0;j<idx.length;j+=3){
   const a=pts[idx[j]],b=pts[idx[j+1]],c=pts[idx[j+2]];
   if(a.distanceToSquared(b)>.01||a.distanceToSquared(c)>.01)deposit(new V().copy(a).add(b).add(c).multiplyScalar(1/3))
  }
  for(let i=0;i<field.length;i++)if(weight[i])field[i]/=weight[i];
  const v=new V();
  return (point,lift,pull)=>{
   if(!pull)return point;
   v.copy(point).sub(origin).divide(size);
   const [s,h]=angles(v),t=Math.max(.01,h);
   if(t>rows-1.1)return point;
   const x=s|0,y=t|0,r=v.length();
   const r0=field[x%count+y*count],r1=field[(x+1)%count+y*count];
   const r2=field[x%count+(y+1)*count],r3=field[(x+1)%count+(y+1)*count];
   if(!r0||!r1||!r2||!r3||r<.3)return point;
   const radius=lerp(lerp(r0,r1,s-x),lerp(r2,r3,s-x),t-y);
   v.multiplyScalar((radius+lift*.00985)/r).multiply(size).add(origin);
   return point.lerp(v,pull)
  }
 }
 function sweepHair(key,entry,spec){
  const lady=key==='fei',r=random(lady?77131:57997);
  const {lock,bake}=comb(key),{cap,skin,crest,high}=hairline(entry,spec);
  const shade=new T.Color(),dark=lady?0x211923:0x291b19;
  const shell=envelope(entry.geom.hair);
  function sweep(points,width,layer,ink,parts=14,flutter=.192,hug=false,loft=3.4){
   const spline=new T.CatmullRomCurve3(points,false,'centripetal');
   const cut=spline.getPoints(parts);
   if(hug)for(let i=0;i<cut.length;i++){
    const pt=cut[i],frac=i/parts;
    const rise=smooth(.01,.212,frac),end=smooth(.563,1,frac);
    const lift=loft*(.219+.736*Math.sin(PI*frac)**.687)+.284;
    shell(pt,lift+end*(lady?-1.471:.461),rise*(.985-.047*end));
    if(lady&&pt.y>91){
     const top=high(pt.x);
     if(top>81)pt.y=Math.min(pt.y,top+.48+.314*Math.sin(pt.x*.28)+.247*Math.cos(pt.z*.227))
    }
    if(pt.y>0&&pt.z> -29&&i<cut.length*.653){
     const z=Math.max(skin(pt.x,pt.y)+.387,cap(pt.x,pt.y)+.741);
     if(z>pt.z&&z-pt.z<18)pt.z+=smooth(.69,.291,i/parts)*(z-pt.z)
    }
   }
   // Guide paths are resampled on the cap. Fair their tangents before
   // building ribbon normals so light can travel continuously round a bend.
   if(charts.has(key)&&cut.length>8){
    const previous=new V(),point=new V(),middle=new V();
    for(let pass=0;pass<2;pass++){
     previous.copy(cut[0]);
     for(let j=1;j<cut.length-1;j++){
      point.copy(cut[j]);
      middle.copy(previous).lerp(cut[j+1],.5);
      const f=smooth(32,67,point.y)*smooth(-152,-78,point.z);
      cut[j].lerp(middle,.586*f);
      previous.copy(point)
     }
    }
   }
   lock(cut,width,shade.set(ink).multiplyScalar(.708+.552*r()),layer,null,0,0,flutter)
  }
  // Lift at the root, an off-centre part, then a precise sweep over the
  // temple. Fine split tips trace the edge of the cut at grazing angles.
  const count=lady?151:164;
  for(let j=0;j<count;j++){
   const f=(j+r()*.912)/count,x=125*f-62.5;
   const A=crest(x),a=Math.abs(x)/63;
   if(A.y<2||A.y>111||A.z< -56)continue;
   const fly=j%4===0,side=Math.sign(x-(lady?5.6:19.52)),p=r()-.5;
   const top=high(x);
   const k=side*lerp(1.,.37,a);
   const h=top-A.y;
   const split=fly?.642:1;
   const shine=fly&&r()>.52;
   const crestLift=Math.sin(.263*x+.17)+.489*Math.sin(.087*x+.13);
   if(lady){
    const dst=x+(.914+Math.abs(p))*k*15.62;
    const lift=3.72+2.73*(1.-a)+.97*crestLift+1.83*p;
    const path=[
     A.clone().add(new V(-2.79*k,-1.69-r()*3.13,-1.017)),
     new V(x+1.92*k,A.y+5.13,A.z+2.54+2.41*r()),
     new V(x+11.37*k,A.y+.348*h,A.z-3.12+p*6),
     new V(dst,A.y+.77*h+lift*.091,A.z-22.61+p*9.24),
     new V(dst+k*5.1,high(dst)+lift*(.033+.146*r()),-66.86+p*21.07),
     new V(x*.89+k*12,high(dst)-4.38,-122.27),
     new V(x*.61+k*9,high(dst)-41.7,-167.7)
    ];
    sweep(path,(1.34+2.07*r())*split,fly?2:1,shine?0x57434e:dark,16,.025,true,lift)
   }else{
    const w=3.17+3.72*r();
    const swoop=23.1*k+11.63*Math.sin(x*.056-.437)+p*6.67;
    const apex=x*.831+swoop;
    const lift=(fly?10.1:5.27)*r()+3.38+2.44*crestLift;
    const path=[
     A.clone().add(new V(-3.92*k,-3.5-6.93*r(),-2.47)),
     new V(x+k*1.617,A.y+5.38+p*4,A.z+4.52+1.71*r()),
     new V(x+.345*swoop,A.y+.451*h+5.13,A.z+2.81+p*6.87),
     new V(x+.818*swoop,A.y+.731*h+4.53,A.z-8.07+p*11.43),
     new V(apex,high(apex)+lift,-43.+p*29),
     new V(apex-11.82*k,high(apex)+lift-15.-21.*r(),-77.47+p*31.),
     new V(apex*.78-13.,high(apex)-26.23-r()*27.,-134.)
    ];
    sweep(path,w*(fly?.213:.562),fly?2:1,shine?0x966237:j%7?0x322320:0x6b4327,16,.18,true,lift)
   }
  }
  for(const side of [-1,1]){
   // Lock roots are offset from each other along the hairline. Overhanging
   // sections sweep over the temple in small groups, in front of the ear.
   for(let j=0;j<51;j++){
    const t=(j+.31*r())/51,f=(r()-.5)*7.8;
    const A=crest(side*(36.26+27.74*t));
    if(A.y>107)continue;
    const h=76-40.4*t+f;
    const path=[
     A.clone().add(new V(-side*1.91,-2.51,-.894)),
     new V(A.x+side*4.27,A.y+4.83+f,A.z+3.71),
     new V(side*(61+9*t),h+7.38,-21.67-13*t),
     new V(side*(69-3*t),h+1.32,-54.-9.*t),
     new V(side*78,h-10.32,-89.-4*t),
     new V(side*74,h-23.2,-119.),
     new V(side*58,h-34.75,-151.)
    ];
    const lift=1.71+(lady?3.:6.)*r()+2.31*Math.sin(t*11.);
    sweep(path,2.986+1.913*r(),j%2?1:0,j%5?dark:lady?0x352634:0x412e26,14,.132,true,lift)
   }
   // Feathered ends at the sideburn and a second layer combed back
   // over the ear. These actually stand off the scalp in three dimensions.
   if(charts.has(key))for(let j=0;j<48;j++){
    const q=(j+.18+r()*.66)/48,f=(r()-.5)*4.24;
    const left=side*(lady?75.3:74.8);
    const fly=j%4===0,kind=fly?2:j%2;
    const base=side*(lady?61.9:60.4);
    const h=(lady?45.7:40.3)+q*13.83+f;
    const end=(lady?2.3:-7.3)-13.61*q+f;
    const x=left+side*(.73*Math.cos(j*.377)+f*.4);
    const path=[
     new V(base-side*(3.53+3.9*q),h+17.41,4.36-11.82*q),
     new V(base+side*(1.88+2.63*q),h-3.32,-3.12-10.47*q),
     new V(x-side*2.13,h*.631,-13.74-13.16*q),
     new V(x+side*.76,h*.331,-22.03-21.12*q),
     new V(x+side*(.27-1.13*q),end+11.1,-33.82-24.2*q),
     new V(x-side*1.63,end-3.62,-47.11-15.34*q),
     new V(x-side*4.87,end-7.93,-58.24-11.47*q)
    ];
    sweep(path,fly?.539:1.33+1.57*r(),kind,j%8?dark:lady?0x3b2c32:0x51372e,12,.076)
   }
   for(let j=0;j<26;j++){
    const h=19.+r()*18.,x=side*((lady?68.:70.)+r()*4.731),t=r();
    sweep([new V(x*.83,h+32.,-19.6),new V(x,h+5.31,-31.+7.*t),new V(x+side*2.3,18.4,-37.+4.*t),
     new V(x+side*2.4,1.31+3.*t,-42.-4.*t),new V(x+side*.39,-12.-14.*t,-52.+6.*t)],1.16+r()*2.34,j%2?1:2,j%5?dark:0x382d29,11,.262)
   }
  }
  if(!lady)for(let j=0;j<43;j++){
   const f=j/43,k=3.19+25.*f,x=k-3.4*r();
   const tail=f>.617;
   const tip=(tail?37.:31.)-7.*Math.sin(f*6.9)+r()*17.1;
   const end=x+(tail?16.:4.)+5.*r(),z=Math.max(-5,skin(end,tip));
   const h=109.+r()*6.-7.*f;
   const A=crest(x);
   sweep([
    new V(x-34.,h-8.,-38.),new V(x-24.1,h-.91,-16.),
    new V(x-13.,h-3.65,8.1),new V(x-3.92,h-15.8,18.7+2.18*r()),
    new V(x+(tail?3.:0.),A.y+13.,A.z+8.81+3.86*r()),
    new V(lerp(x,end,.433),A.y-.97,Math.max(A.z+4.84,z+6.76)),
    new V(end,tip,z+.96)
   ],3.262-1.43*f,j%3?1:2,j%5?0x2b1d1a:0x63442e,17,.37)
  }
  // Break up the rigid silhouette of the cut. Trace each bundle on a
  // different meridian of this cap, then separate its lifted tips. The
  // warm streaks follow the forward sweep on the right of the part.
  if(charts.has(key)){
   function tuft(azimuth,elevation,lift){
    const a=azimuth*PI/180,b=elevation*PI/180,h=Math.cos(b);
    const point=new V(82*h*Math.sin(a),9+110*Math.sin(b),-89+107*h*Math.cos(a));
    return shell(point,lift,1)
   }
   if(!lady){
    // Offset along the crown rather than stacking all roots at one point.
    // Several small groups share a bend but diverge before reaching the tip.
    // Continue the hair into the occipital area behind the ears.
    for(let side of [-1,1]){
     for(let i=0;i<54;i++){
      const k=(i%27)/26;
      const pass=i>26;
      const a=side*(32+115*k+2.82*r()),d=r()*7.48;
      const h=3.41+2.978*Math.sin(18.37*k+.12)+2.37*r();
      const path=[
       tuft(a-27.4*side,68.7+3.2*r(),-2.64),
       tuft(a-15.2*side,66.42+d,h),
       tuft(a-3.88*side,52.47+d,h+.638),
       tuft(a+4.6*side,39.42+d,h+.841),
       tuft(a+9.87*side,26.36+d,h*.84),
       tuft(a+14.84*side,14.78+d,h*.63),
       tuft(a+18.36*side,9.63+d,.672)
      ];
      const tint=k>.36?(pass?0x72492f:0x4a3125):(side===1?0x624329:0x402918);
      sweep(path,pass?.88+r()*.726:1.644+r()*1.942,pass?2:0,tint,14,.327)
     }
    }
    for(let n=0;n<16;n++){
     const side=n>5?1:-1;
     const u=side>0?(n-6)/9:n/5;
     const a=side*(13+65*u),hang=r()*14.341;
     const h=4.149+3.929*Math.sin(n*.814);
     const angle=53.746+16.4*u+hang*.42;
     const end=19.437-16.14*u+6.18*r();
     const rot=side*(16.319+14.97*u+4.3*r());
     for(let j=0;j<8;j++){
      const drift=(r()-.5)*7.489,t=r()*4.327;
      const k=drift*.791;
      const b=(a-rot*.344)+drift;
      const e=a+side*4.08+6.1*(r()-.5);
      const color=side>0&&n%4===3?0xc49362:side>0&&n%4===1?0x704828:side<0?0x37241a:0x885433;
      let path=[
       tuft(b*.31-9,angle+7.218,-4.58),
       tuft(b*.516-3,angle+4.614,7.089+t+k),
       tuft(b*.812,angle-3.1,h+7.46+t+k),
       tuft(b+(a-b)*.465,angle-14.79+k,h+10.237+t),
       tuft(e+drift,lerp(angle,end,.47),h+9.738+k),
       tuft(e,lerp(angle,end,.726)+drift,h+5.213+t),
       tuft(e-4.947*side,end+3.323+drift,h*.374+3.484+t),
       tuft(e-6.12*side,end-1.22+k,1.41)
      ];
      if(j>5){
       path[5].x+=side*4.27;
       path[6].x+=side*6.77;path[6].y-=4.91;
       path[7].x+=side*(8.93+t*2.53);path[7].y-=8.18;
      }
      sweep(path,j>5?.482+r()*.468:1.492+1.544*r(),j>5?2:j%2,color,14,.632)
     }
    }
    // A broken quiff. Follow each parted lock up from the front edge
    // first, then divide it into lighter wisps above the crown and brow.
    // The last points curl away from the scalp instead of hugging a dome.
    for(let bundle=0;bundle<24;bundle++){
     const side=bundle<9?-1:1;
     const t=side<0?bundle/8:(bundle-9)/14;
     const f=side*(5+68*t),a=f*.69-8.7;
     const crest=7.257+3.749*Math.sin(1.417*bundle)+3.817*r();
     const flow=side*(6.+8.3*t+r()*6.);
     const lift=2.59+5.2*r()+4.01*Math.sin(1.47*bundle);
     const light=side>0&&(bundle===11||bundle===13||bundle===14||bundle===18||bundle===20||bundle===22);
     for(let j=0;j<9;j++){
      const w=r()-.5,v=r()-.5,b=r()-.5;
      const shift=w*(5.8+5.6*t);
      const p=a+shift,end=f+shift+v*4;
      const high=lift+4.8*b;
      const az=47+7.1*t+2.87*w;
      const arc=crest+2.215*w;
      const A=tuft(p-flow*.895,az+19.1,1.617);
      const B=tuft(p-flow*.581,az+17.62,arc*.46);
      const C=tuft(p-4.37,az+9.8,arc);
      const D=tuft(p+flow*.28,az,arc*.97);
      const E=tuft(lerp(p,end,.757),az-8.7,arc*.784);
      const F=tuft(end,az-18.619+high,arc*.481);
      const G=tuft(end+v*4,az-24.8+high+4.71*w,arc*.217);
      const H=G.clone().sub(F).multiplyScalar(.711).add(G);
      H.y+=v*7.6;H.x+=side*(j===8?10.:3.)*r();
      H.z+=3.41*b;
      const shade=j===8||j===6;
      const hue=light?(shade?0xebbd7a:j===1?0x70401d:0xb97a42):
       side>0?(j%2?0x90603b:0x422918):bundle%3===1?0x6e4023:0x38251b;
      sweep([A,B,C,D,E,F,G,H],shade?.39+.41*r():1.27+1.05*r(),shade?2:j%2,hue,16,.389);
     }
    }
    // Split the crown in small locks that follow the same tangent field
    // over the top and toward the nape, with a softer shadow underneath.
    for(let i=0;i<68;i++){
     const side=i%2?1:-1;
     const u=(i>>1)/33,az=side*(52.86+126.731*u);
     const scale=2.261+1.39*Math.sin(u*34.376+side)+1.36*r();
     const swing=4.21*Math.cos(26.645*u+side)+2.634*r();
     for(let j=0;j<3;j++){
      let a=az+1.63*(j-1)+1.244*r(),d=scale+j*.713;
      let path=[
       tuft(a-side*46.71,78.3,-1.91),
       tuft(a-side*21.463,72.54,1.461+swing*.139),
       tuft(a-side*13.728,63.921+swing,d),
       tuft(a-side*6.973,53.148+swing,d*1.186),
       tuft(a+side*2.481,41.761+swing,d*.996),
       tuft(a+side*5.679,28.642+swing*.71,d*1.189),
       tuft(a+side*9.127,16.696,d*.762),
       tuft(a+side*10.36,5.342,-.511)
      ];
      const tint=j===2?(side>0&&u<.44?0x865631:0x5d4431):(u<.49?0x4e3524:0x362521);
      sweep(path,j===2?.573+r()*.567:1.32+1.053*r(),j%3,tint,14,.31)
     }
    }
    // The tips break the contour at the top of the part.
    for(let j=0;j<37;j++){
     let i=j%5,t=(r()-.5)*6.8;
     let a=-18+i*11+t;
     let lo=tuft(a-12,58.41,3.94);
     let hi=tuft(a+15,71.66,7.7+1.414*i+t*.553);
     let curl=hi.clone();curl.y+=2.64+t;curl.x+=11-6.1*i-t*2;curl.z+=3.62*t;
     let end=curl.clone().add(new V(3.8-i*3,-2.3+2*r(),9.57+3*t));
     sweep([lo,tuft(a,66.,6.967),hi,curl,end],.656+.911*r(),j%3,i>2?0x81522c:0x41291d,11,.42);
    }
    for(let n=0;n<121;n++){
     const i=n%17,pass=Math.floor(n/17);
     const side=i<6?-1:1;
     const k=side<0?i/5:(i-6)/10;
     const fan=side*(13.81+68*k),drift=side*(r()-.5)*8.1;
     const fly=pass===5||pass>6;
     const root=54.9+13.3*k+2.86*Math.cos(1.326*i);
     const top=5.53+2.89*Math.sin(2.73*i+.1)+r()*2.43+(fly?1.74:0.);
     const run=(r()-.49)*3.9;
     const tail=side>0?(.92-k)**2*8.4:3.71;
     const points=[
      tuft(.14*fan-13.,root+8.+run,-4.9),
      tuft(.21*fan-12.+drift,root+1.7+run,top*.69),
      tuft(.46*fan-5.+drift,root-3.9+run,top),
      tuft(.72*fan-1.+drift,root-11.9+run,top*.848),
      tuft(.95*fan+drift,34.-1.7*k+tail+run,top*.931),
      tuft(fan+2.*side+.92*drift,25.2-9.81*k+tail+run,top*.687),
      tuft(fan+.73*drift+.7*side,19.1-15.3*k+tail+run,top*.193)
     ];
     // Shorter strands around the part stop at the brow-facing roots.
     if(k<.104){
      const e=crest((side>0?1.:.91)*side*(21.+55.*k+drift*.646));
      if(e.y>32&&e.y<94&&e.z>-47)points[6].lerp(e.add(new V(side*1.94,-5.-r()*12.,.87)),.531)
     }
     const warm=side>0;
     const light=warm&&k>.163&&(pass===3||pass===5||pass===6&&i%4===2||pass===2&&i%3===2);
     const dye=light?(pass===3?0x915f36:0xb07c47):warm&&pass%2?0x77472a:side<0&&pass===3?0x62412e:0x412e22;
     sweep(points,fly?.639+r()*.622:1.61+r()*1.426,pass===5?2:i%2,dye,16,.23)
    }
   }
   if(lady){
    // Sweep a thin outer layer over the part. Its fine lines follow
    // the scalp right over the crown, including in a high camera view.
    for(let j=0;j<84;j++){
     const u=(j+r()*.817)/84,side=u<.481?-1:1;
     const f=Math.abs(u-.481)*1.829,delta=(r()-.5)*2.71;
     const x=3.14+54.*f*side;
     const A=crest(x),ht=high(x);
     if(A.y<17||A.y>101||A.z< -48||ht<60)continue;
     const rise=1.149+.597*Math.cos(27.3*u)+.714*r();
     const path=[
      A.clone().add(new V(-side*.62,1.17,-1.69)),
      A.clone().add(new V(side*(1.9+delta),10.72,2.35)),
      tuft(side*(10.+48.*f),45.-9.*f+delta,rise),
      tuft(side*(17.+53.*f),56.1-5.36*f+delta,1.53*rise),
      tuft(side*(36.+48.*f),67.-10.*f+delta,1.41*rise),
      tuft(side*(81.+21.*f),77.-17.4*f+delta,1.23*rise),
      tuft(side*(139.-11.*f),63.-14.*f+delta,rise),
      tuft(side*(161.-24.*f),47.1-15.*f+delta,-1.)
     ];
     sweep(path,j%4?1.37+1.041*r():.646,j%3,j%7?0x211920:0x3c2d38,16,.039)
    }
   }
   // Fine arcs from the hairline into the temple make the transition
   // from the photographed roots to the three-dimensional locks gradual.
   for(const side of [-1,1])for(let j=0;j<53;j++){
    const t=(j+r()*.79)/53;
    const start=(lady?21.71:32.87)+(lady?42.1:31.4)*t;
    const A=crest(side*start);
    if(A.y<1||A.y>104||A.z< -63)continue;
    const p=(r()-.5)*4.27,fly=j%3===0;
    const arc=4.8+4.37*r(),bend=2.24+r()*3.14;
    const x=A.x-side*(1.63+2.26*r()),y=A.y-arc;
    const z=skin(x,y);
    const path=[
     new V(x,y,z>-48?z+.73:A.z-1.76),
     new V(A.x-side*.7,A.y-2.26,A.z+1.42),
     A.clone().add(new V(side*3.97,1.61+p,2.19)),
     A.clone().add(new V(side*(8.4+bend),5.68+p,-2.26-bend)),
     tuft(side*(49.+24.*t),33.-12.3*t+p,bend),
     tuft(side*(64.+25.*t),31.-11.4*t+p,bend*.69),
     tuft(side*(82.+24.*t),27.-7.6*t+p,.71)
    ];
    sweep(path,fly?.397+r()*.362:.87+r()*.963,j%3,fly?lady?0x40323e:0x44332a:dark,12,.047,true,1.4+r())
   }
   if(!lady){
    // Secondary locks overlap the high temple, falling diagonally
    // across the brushed-back layer. These are finer at the ends.
    for(let j=0;j<72;j++){
     const u=(j%9)/8,t=r()-.5,film=Math.floor(j/9);
     const fly=film===5||film===7;
     const route=41.3+45.1*u+4.86*t;
     const up=6.45+1.236*Math.sin(8.731*u)+2.87*t-1.43*u;
     const crown=42.6+9.2*u+3.7*t;
     const lift=1.64*film/7;
     const fall=23.9+2.13*Math.cos(u*8.7+.71)-10.61*u;
     const path=[
      tuft(-4.+.134*route,crown+9.6,1.7+lift),
      tuft(.169*route,crown+4.,6.2+lift),
      tuft(.457*route,crown,up+lift),
      tuft(.754*route,crown-9.6,up*1.287+lift),
      tuft(.917*route,fall+9.3,up*1.464+lift),
      tuft(route+3.15,fall-.38+2.*t,up*1.36+lift),
      tuft(route+3.64+5.37*t,fall-9.6+4.*t,up*.957),
      tuft(route+1.37+7.7*t,fall-16.8+3.*t,1.34)
     ];
     const hue=film===4?0xad7745:fly?0xb57844:film%2?0x714832:0x422c23;
     sweep(path,fly?.471+r()*.432:1.173+r()*1.66,fly?2:j%2,hue,17,.197)
    }
   }
  }
  entry.parts.push(bake())
 }
 // Linked ear drops, set against the front of each lobe. Both sides
 // share geometry; the pivots stay on the head as the links swing.
 function earrings(entry){
  const parts=[],m=new T.MeshStandardMaterial({vertexColors:true,metalness:.654,roughness:.196,envMapIntensity:.78,side:T.DoubleSide});
  m.name='Chain and pearl';
  function add(g,hue,x,y,z){
   const rgb=new T.Color(hue),c=new Float32Array(g.attributes.position.count*3);
   for(let j=0;j<c.length;j+=3)rgb.toArray(c,j);
   g.setAttribute('color',new T.BufferAttribute(c,3));
   parts.push(g.translate(x,y,z))
  }
  const stone=()=>new T.SphereGeometry(.00213,7,5);
  add(stone().scale(1.31,1.31,1.31),0xe8bd80,0,0,0);
  add(stone(),0xffffeb,0,0,.00187);
  for(let i=0;i<4;i++){
   const link=new T.TorusGeometry(.00223,.000409,6,15);
   link.scale(1.,1.819,1.);link.rotateY(i%2?.249:1.109);
   add(link,0xf3c376,0,-.0054-i*.00693,0)
  }
  add(stone().scale(.833,1.54,.84),0xebc998,0,-.03218,0);
  add(stone().scale(.76,1.35,.73),0xfffef5,0,-.03484,.00082);
  const mesh=CFLoad.BufferGeometryUtils.mergeGeometries(parts);
  for(const p of parts)p.dispose();
  for(const side of [-1,1]){
   const o=new T.Mesh(mesh,m);
   o.position.set(side*.07621,.045-.036,.063-.0622);o.rotation.y=side*.18;
   o.name='Ear drop';o.receiveShadow=true;entry.parts.push(o)
  }
 }
 // The back curtain is attached to the head above the ears, to the neck
 // across the nape and to the upper torso below the shoulders. This avoids
 // dragging an entire sheet through a clavicle during a turn or a sprint.
 function cascade(entry,spec){
  const r=random(3486),center=new V(...spec.joints.head).add(new V(...spec.eye)),mul=.001*spec.faceScale;
  const indices=[],positions=[],tex=[],joints=[],weights=[],flow=[],shade=[];
  const head=Wardrobe.bones.indexOf('head'),neck=Wardrobe.bones.indexOf('neck'),back=Wardrobe.bones.indexOf('chest');
  const q=new V(),along=new V();
  function sheet(cols,rows,at,base,ink,front=false){
   for(let x=0;x<=cols;x++){
    const c=x/cols,line=at(c);
    for(let y=0;y<=rows;y++){
     const f=y/rows,j=positions.length/3;
     q.copy(line[y]);
     along.subVectors(line[Math.min(rows,y+1)],line[Math.max(0,y-1)]).normalize();
     const neckWeight=smooth(-37,-173,q.y),tail=smooth(-112,-219,q.y);
     const a=1-neckWeight,b=neckWeight*(1-tail);
     positions.push(center.x+q.x*mul,center.y+q.y*mul,center.z+q.z*mul);
     tex.push(base+c*cols*.018,f);
     joints.push(head,neck,back,0);weights.push(a,b,1-a-b,0);
     flow.push(along.x,along.y,along.z);
     shade.push(ink,front?-1:1,smooth(-63,-294,q.y));
     if(x&&y){
      const i=j-rows-2;
      if(front)indices.push(i,j-1,j,i,j,i+1);
      else indices.push(i,j,j-1,i,i+1,j)
     }
    }
   }
  }
  function backGuide(a,depth,tip){
   const s=Math.sin(a*1.54),c=Math.cos(a*1.54),s2=Math.abs(s);
   return new T.CatmullRomCurve3([
    new V(48*s,93-29*s2,-105-33*c),
    new V(72*s,56-12*s2,-97-88*c),
    new V(79*s,6-3*s2,-97-105*c),
    new V(88*s,-49,-118-92*c),
    new V(96*s,-114,-156-67*c),
    new V(99*s,-174,-193-44*c),
    new V(102*s,-241,-214-31*c),
    new V(106*s,-309,-226-26*c),
    new V(104*s+6.3,tip+27*s2,-227-27*c)
   ],false,'centripetal')
  }
  function backPath(a,depth,tip,phase){
   const v=backGuide(a,depth,tip).getPoints(29);
   for(let j=0;j<v.length;j++){
    const pt=v[j],s=j/29;
    const n=Math.cos(a*1.52),rad=(depth+.973*Math.sin(a*71+2.87*s)+1.417*Math.cos(a*12-8.*s))*smooth(0,.147,s);
    pt.x+=Math.sin(a*1.52)*rad+(.812+2.67*s)*Math.sin(phase+10*s);
    pt.z-=n*rad+1.41*Math.cos(phase+7*s);
   }
   return v
  }
  sheet(53,29,t=>backPath(t*2.-1.,0,-354+9.44*Math.sin(t*31.),.3),0,.91);
  for(let i=0;i<42;i++){
   const a=(i+.62)*2/42-1.,root=.037+.041*r(),depth=1.9+r()*4.6;
   const end=-354.-61.78*r(),phase=6.28*r();
   sheet(4,29,t=>{
    const w=2*t-1;
    const v=backPath(a+root*w,depth+1.982*(1-w*w),end+12.1*w*w,phase);
    const b=backPath(a,depth,end,phase);
    for(let j=0;j<v.length;j++)v[j].lerp(b[j],.966*smooth(.781,1,j/29));
    return v
   },.19+i*.039,.711+.592*r())
  }
  // One soft section follows the left shoulder. It runs on the outside of
  // the strap and folds towards the shirt rather than clipping the braid.
  for(let i=0;i<15;i++){
   const f=i/14-.5,end=-333.-87.*r(),h=6.7*r(),tip=18.*r()-9.;
   const ripple=4.2*Math.sin(f*19.+.38);
   sheet(3,28,t=>{
    const u=t*2.-1.,a=f+u*.093,w=1.-u*u;
    const d=4.44*w+h+9.2*Math.cos(a*3.17)+ripple-3.;
    const shape=new T.CatmullRomCurve3([
     new V(63.+7*a,52.,-97.),
     new V(71.+16.*a,17.,-105.+5.*a),
     new V(77.+23.*a,-22.,-113.+16.*a),
     new V(84.+31.*a,-57.,-97.+22.*a+.413*d),
     new V(88.+44.*a,-85.,-72.+24.*a+.816*d),
     new V(95.+49.*a,-127.,-48.+18.*a+d),
     new V(98.+54.*a,-171.,-19.+19.*a+d),
     new V(99.+58.*a,-219.,5.+11.*a+d),
     new V(96.+59.*a,-266.,36.+8.9*a+d),
     new V(92.+56.*a,-302.,53.+7.*a+d),
     new V(95.+54.*a,-329.,58.+d),
     new V(104.+48.*f+tip,end+13.*u*u,54.+h+ripple)
    ],false,'centripetal');
    return shape.getPoints(28)
   },.26+i*.0621,.759+.782*r(),true)
  }
  const g=new T.BufferGeometry();
  for(const [kind,arr,w]of [['position',positions,3],['uv',tex,2],['skinWeight',weights,4],['stream',flow,3],['gloss',shade,3]])g.setAttribute(kind,new T.Float32BufferAttribute(arr,w));
  g.setAttribute('skinIndex',new T.Uint8BufferAttribute(joints,4));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.MeshStandardMaterial({color:0x1b171f,roughness:.667,metalness:.014,envMapIntensity:.149,side:T.DoubleSide});
  m.name='Brushed silk';m.userData.cascade=true;
  entry.fields??=[];
  entry.fields.push([g,m,'Long hair'])
 }
 function falling(a,m){
  m.customProgramCacheKey=()=> 'guest-cascade';
  m.onBeforeCompile=s=>{
   const link='varying vec2 strand;varying vec3 streamView;varying float dyeLevel;\n';
   Object.assign(s.uniforms,{wave:a.hairMotion,keyLight:a.eyeExposure,style:a.wearSlot??={value:1},inside:a.interior});
   s.vertexShader=link+'attribute vec3 stream,gloss; uniform vec4 wave; uniform float style;\n'+s.vertexShader
    .replace('#include <begin_vertex>',`
     #include <begin_vertex>
     strand=uv;dyeLevel=gloss.x;
     float w=gloss.z;
     float angle=wave.w-1.86*w;
     float swing=wave.x+.019*wave.z*sin(angle-1.24);
     float wind=wave.y+.017*wave.z*sin(angle*2.-.96*w);
     if(gloss.y>0.){
      transformed.x+=w*swing;
      transformed.z-=w*wind;
      transformed.y+=w*dot(wave.xy,wave.xy)*1.16;
      if(abs(style-7.)<.25){
       float hood=smoothstep(.036,.408,uv.y)*(1.-smoothstep(.68,1.,uv.y));
       transformed.z-=.047*hood;
      }
     }else{
      transformed.x+=.29*w*swing;
      transformed.z+=.207*w*wind;
      transformed.y+=.411*w*dot(wave.xy,wave.xy);
      if(abs(style-7.)<.25||abs(style-9.)<.25||abs(style-8.)<.25)transformed.z+=.021*smoothstep(.19,.63,uv.y);
      if(abs(style-4.)<.25)transformed.z+=.053*smoothstep(.14,.42,uv.y);
     }
    `).replace('#include <skinning_vertex>',`
     #include <skinning_vertex>
     streamView=normalMatrix*mat3(skinMatrix)*stream;
    `);
   s.fragmentShader=link+'uniform float keyLight,inside;\n'+s.fragmentShader
    .replace('#include <map_fragment>',`
     float sPhase=strand.x*627.+.666*cos(strand.y*7.8+strand.x*34.31);
     float sharp=1.-smoothstep(.17,3.61,fwidth(sPhase));
     float fibre=.239*sin(sPhase)+.176*cos(sPhase*2.13)+.167*cos(sPhase*5.671);
     float tuft=.122*cos(sPhase*.294)+.087*sin(sPhase*.627);
     diffuseColor.rgb*=(1.+tuft+sharp*fibre)*dyeLevel;
    `)
    .replace('#include <opaque_fragment>',`
     vec3 comb=normalize(streamView+vec3(.000001));
     vec3 view=normalize(vViewPosition);
     float h=dot(comb,normalize(view+vec3(-.366,.481,.761)));
     float silk=pow(max(0.,1.-h*h),37.);
     float r=pow(max(0.,1.-(h+.383)*(h+.383)),52.);
     float angle=abs(dot(normal,view));
     vec3 sheen=vec3(.017,.014,.017)*silk+vec3(.011,.007,.006)*r;
     outgoingLight+=diffuseColor.rgb*inside*.346+sheen*keyLight*(.49+.51*angle)*(1.+tuft+fibre*.41*sharp);
     #include <opaque_fragment>`)
  }
 }
 // The evening look combines the host's exact arm and torso weights with a
 // separate satin skirt. The skirt keeps the seat and knee solver used by
 // the pleated wardrobe pieces. An opaque lining is present at every pose.
 function evening(a,entry){
  const parts=a.layers?.filter(p=>p.slot===14)||[];
  const body=parts.find(p=>p.obj.material.userData.collection==='noir'),pleats=parts.find(p=>p.obj.material.name==='hands');
  const spec=Wardrobe.models.get(a.fit);
  if(!body||!pleats||!spec.studio||!spec.coast)return;
  if(!entry.dress){
   const source=spec.studio[0][1],trim=source.attributes.trim;
   const kept=[],remap=new Map();
   for(const i of source.index.array)if(trim.getX(i)>14.5){
    if(!remap.has(i))remap.set(i,remap.size);
    kept.push(remap.get(i))
   }
   const skirt=new T.BufferGeometry();
   for(const [name,attr]of Object.entries(source.attributes)){
    const data=new attr.array.constructor(attr.itemSize*remap.size);
    for(const [from,to]of remap){
     const at=from*attr.itemSize;
     data.set(attr.array.subarray(at,at+attr.itemSize),to*attr.itemSize)
    }
    skirt.setAttribute(name,new T.BufferAttribute(data,attr.itemSize,attr.normalized))
   }
   skirt.setIndex(kept);
   const {position:p,trim:cut,skinWeight:sw,skinIndex:si}=skirt.attributes;
   const spine=Wardrobe.bones.indexOf('spine');
   for(let i=0;i<p.count;i++){
    const t=cut.getZ(i),u=cut.getY(i),turn=smooth(.22,1,t),hem=1-smooth(.08,.76,t);
    const fold=.012*hem*Math.sin(u*3.307-.2*t);
    const taper=1.036+.096*hem-.174*smooth(.714,1.,t);
    const x=p.getX(i)*(taper+fold);
    const z=p.getZ(i)*(1.043+.107*hem+.052*turn+fold-.093*smooth(.812,.99,t))+.009*smooth(.811,1,t);
    const y=p.getY(i)+.064*turn-hem*(.028+.042*smooth(.073,-.067,z)+.022*bell(x,-.08,.172));
    p.setXYZ(i,x,y,z);
    // Let the belt follow the waist while preserving the original order
    // of the hip and thigh matrices consumed by the pleat shader.
    if(t>.839){
     const spineW=smooth(.97,1.056,y)*sw.getX(i);
     si.setW(i,spine);sw.setX(i,sw.getX(i)-spineW);sw.setW(i,spineW)
    }
   }
   FaceStudio.normals(skirt);
   const lower=Wardrobe.materials.get(spec.studio[0][0]).clone(),upper=Wardrobe.materials.get(spec.coast[0][0]).clone();
   lower.name='Satin skirt';upper.name='Evening dress';
   lower.userData.satin=true;upper.userData.bodice=true;
   entry.dress={skirt,lower,upper,top:tailor(spec.coast[0][1],true)}
  }
  const {skirt,lower,upper}=entry.dress;
  body.obj.geometry=entry.dress.top;body.obj.material=upper;
  pleats.obj.geometry=skirt;pleats.obj.material=lower;
  for(const p of parts)if(p!==pleats&&p!==body){
   p.obj.removeFromParent();a.layers.splice(a.layers.indexOf(p),1)
  }
 }
 const gown=`
  {
   float u=fitPos.x;
   vec3 base=mix(vec3(.0121,.0072,.0264),clothing*.368,.214);
   vec3 rim=mix(vec3(.016,.009,.019),clothing,.132);
   vec3 gold=vec3(.791,.419,.139);
   float bend=1.-smoothstep(.005,.06,x);
   float upperHem=1.306-.024*bend-.036*smoothstep(.081,.157,x);
   float topCurve=mix(1.251+.017*x,upperHem,front)-y;
   float sideBand=.00574-abs(x-(.089+.008*smoothstep(1.295,1.412,y)));
   float ribbon=sideBand-.002*(1.-front);
   float shoulder=1.-smoothstep(.12,.157,x);
   float contour=max(topCurve,ribbon);
   float torso=max(notArm,shoulder*smoothstep(1.284,1.361,y));
   float below=y-.591-.012*smoothstep(.103,.188,x);
   wear=boundary(min(below,contour))*torso;
   float belt=y-1.017-.044*u;
   float piping=clamp(edgeBand(topCurve-.0031,.00226)+edgeBand(ribbon-.0012,.0011)*boundary(-topCurve),0.,1.);
   float arc=length(vec2((x-.008)*.603,y-1.178));
   float fan=atan((1.28-y)*1.39,x+.034);
   float folds=.55*cos(27.*fan+.61*sin(22.*u))+.361*cos(215.*arc+6.2*fan);
   float light=smoothstep(1.052,1.22,y)*front;
   float weave=1.-smoothstep(.0018,.007,fwidth(x)+fwidth(y));
   float piping2=edgeBand(belt,.0021);
   float tie=boundary(.023-abs(belt-.012));
   float cross=edgeBand(y-1.032+.231*u,.016);
   float knot=edgeBand(length(vec2(u+.037,(y-1.052)*1.12))-.00551,.00197)*front;
   float glimmer=smoothstep(.79,1.,sin(x*643.+167.*y)*sin(363.*x-724.*z));
   float slash=angleMix*boundary(-u)+.48*(1.-front);
   panel=base*(1.+light*(.22*folds+.136*slash));
   panel=mix(panel,rim*(.882+.173*folds),max(max(tie,cross),boundary(-topCurve)));
   panel=mix(panel,vec3(.917,.471,.141),knot*.682);
   panel=mix(panel,gold,piping*.274+piping2*.219);
   panel+=weave*glimmer*light*vec3(.017,.012,.009);
   // A pair of faceted wings, embroidered in the same deep tone as the
   // shell. Two rows of irregular glass seed beads catch the key light.
   vec2 petal=vec2(x-.039,y-1.216);
   float upperW=length(vec2(petal.x*.837+petal.y*.496,(-petal.x*.496+petal.y*.837)*1.733))-.0485;
   float lowerW=length((petal+vec2(.02,.046))*vec2(1.,1.46))-.023;
   float wingD=roundMin(upperW,lowerW,.011);
   float silkW=boundary(-wingD)*front;
   vec2 beads=vec2(x+.0041*sin(92.*y),y+.0092*sin(68.*x))/.006;
   float seed=length(fract(beads)-.5);
   float bead=(1.-smoothstep(.12,.31,seed))*smoothstep(.015,.047,x);
   float star=.5+.5*sin(4.341*floor(beads.x)+7.823*floor(beads.y));
   float scallop=edgeBand(wingD+.0089,.0043);
   float filigree=max(bead*max(.11,scallop),edgeBand(wingD+.003,.00107)*.662);
   panel=mix(panel,mix(vec3(.004,.002,.009),rim,.72*scallop),silkW*.848);
   panel=mix(panel,mix(vec3(.135,.117,.139),vec3(.779,.732,.654),star),silkW*filigree*(.379+.611*weave));
   line=0.;
   skin=baseTone*(1.+(.096*lift-.119*hollow)*front*shoulder);
   skin*=1.-.13*exp(-abs(contour)*226.)*torso;
   float arcChain=1.343+.719*x+.323*x*x;
   float jewel=length(vec2(u,(y-1.343)*.861));
   float clasp=edgeBand(jewel-.0051,.00142);
   float chain=edgeBand(y-arcChain,.00081)*(1.-smoothstep(.059,.095,x));
   skin=mix(skin,gold,max(clasp,chain)*front);
   float pin=length(vec2(u-.023,y-1.322));
   skin=mix(skin,baseTone*.34,edgeBand(pin,.00112)*.643*front);
   skin=mix(skin,vec3(.946,.784,.641),edgeBand(jewel,.00361)*front);
   borderDist=abs(contour);
  }
 `;
 function satin(s,a){
  // Read the current rig matrices after its pose has settled. No secondary
  // animation loop or inter-frame hand state is needed when actors are reused.
  const point=bone=>{
   const v=new V();
   return {get value(){return v.setFromMatrixPosition(a.bones[bone].matrixWorld)}}
  };
  Object.assign(s.uniforms,{palmL:point('hand_L'),palmR:point('hand_R'),tipL:point('middle_03_L'),tipR:point('middle_03_R')});
  s.vertexShader='uniform vec3 palmL,palmR,tipL,tipR;\n'+s.vertexShader
   .replace('form=mix(skinned,local,hang);','form=mix(skinned,local,hang*(1.-smoothstep(.802,.922,trim.z)));')
   .replace('float reach=(.091*rise+.039*seat)*front;','float reach=(.046*rise+.022*seat)*front;')
   .replace('float support=(1.-smoothstep(.202,.276,along))*seat;', 'float support=(1.-smoothstep(.219,.306,along))*seat;')
   .replace('pelvis.y-.131-form.y','pelvis.y-.112-form.y')
   .replace('transformed=(bindMatrixInverse*form).xyz;',`
    // The outside corner of a soft hem curls down as a knee swings up.
    float freeEnd=1.-smoothstep(.0,.264,trim.z);
    float kneeSide=smoothstep(.179,.819,abs(l-r));
    float fly=clamp(.38*seat+.89*rise,0.,1.);
    float arc=freeEnd*front*fly;
    form.y-=arc*(.029+.016*seat);
    float edgeHang=seat*rear*smoothstep(.016,.272,along);
    form.y+=edgeHang*max(.0,pelvis.y-.173-form.y);
    form.xyz+=mat3(boneMatX)*vec3(.042*position.x*freeEnd*kneeSide,
     .047*freeEnd*kneeSide*(1.-front),-.019*arc);
    // Press the fabric inwards under a passing palm and down under a
    // resting hand. The upper band stays pinned to the bodice.
    for(int h=0;h<2;h++){
     vec3 wrist=h==0?palmL:palmR,finger=h==0?tipL:tipR;
     vec3 axis=finger-wrist;
     float p=clamp(dot(form.xyz-wrist,axis)/max(.000001,dot(axis,axis)),.08,1.09);
     vec3 alongPalm=wrist+p*axis;
     float contact=1.-smoothstep(.009,.112,distance(form.xyz,alongPalm));
     float press=contact*(1.-smoothstep(.76,.979,trim.z));
     vec3 radial=mat3(boneMatX)*normalize(vec3(position.x,.0001,.791*position.z));
     form.xyz-=mix(radial,vec3(0.,1.,0.),seat*front)*(.029-.013*seat)*press;
    }
    transformed=(bindMatrixInverse*form).xyz;`);
  s.fragmentShader=s.fragmentShader.replace('diffuseColor.rgb=finish*detailCut.w',`
   float pleatLine=cos(6.283*s);
   float skirtFold=cos(3.14159*s+.738*t-.586);
   float crossLight=cos(27.*chart.y*t+1.53*skirtFold+xx*36.);
   float band=smoothstep(.936,.943,t);
   vec3 inked=mix(vec3(.0121,.0072,.0264),dye*.368,.214);
   finish=inked*(1.026+.194*skirtFold+.075*crossLight+.171*pleatLine);
   finish=mix(finish,inked*(.613+.056*sin(316.*t+18.*xx)),band);
   finish=mix(finish,vec3(.61,.29,.11),thread(t-.932,.00176)*.47);
   finish=mix(finish,vec3(.49,.281,.119),thread(t-.026,.00141)*.63);
   finish=mix(finish,vec3(.087,.051,.052),thread(t-.047,.006)*.574);
   rough=.469;satin=.173;
   relief=.00148*pleatLine+.000623*skirtFold;
   diffuseColor.rgb=finish*detailCut.w`)
 }
 function bodice(s){
  s.vertexShader=s.vertexShader.replace(Pace.volume,`
   fitPos=position;
   float height=position.y;
   float belt=1.-smoothstep(1.036,1.176,height);
   if(abs(position.x)<.234&&height>.681&&belt>.0){
    vec2 dims=vec2(.132+.042*(1.-smoothstep(.947,1.07,height)),.101+.011*(1.-smoothstep(.955,1.095,height)));
    vec2 point=position.xz-vec2(0.,.009);
    float roundWaist=length(point/dims);
    float narrow=1.-smoothstep(.983,1.043,height);
    float corset=smoothstep(.995,1.031,height)*(1.-smoothstep(1.045,1.083,height));
    float soft=smoothstep(.686,.841,height);
    transformed.xz-=point*soft*belt*(max(.0,1.-1./max(.001,roundWaist))+.178*narrow+.041*corset);
   }
   float fabric=smoothstep(.932,1.159,height)*(1.-smoothstep(1.265,1.306,height))*(1.-smoothstep(.199,.269,abs(position.x)));
   float lace=(.0056+.0014*sin(23.*height+52.*position.x))*(.24+.76*smoothstep(1.036,1.103,height));
   transformed.x+=fabric*sign(position.x)*smoothstep(.019,.141,abs(position.x))*lace;
   transformed.z+=fabric*sign(position.z)*smoothstep(.019,.106,abs(position.z))*lace;
  `);
  s.fragmentShader=s.fragmentShader.replace(Pace.textile,gown)
   .replace('roughnessFactor=mix(.646,.523,wear);','roughnessFactor=mix(.636,.47,wear);')
   .replace('float seamHeight=(.00173+liftEdge+rib)*wear;','float seamHeight=(.00173+liftEdge+rib+.00064*sin(y*106.+x*87.))*wear;')
 }
 function trainers(s,key){
  const blue=key==='ku';
  s.vertexShader=s.vertexShader.replace('weft=position;pattern=cut;',`
   weft=position;pattern=cut;
   if(abs(wearSlot-15.)<.3){
    float y=position.y,z=position.z;
    float side=sign(position.x);
    float u=abs(position.x)-styleID.y;
    if(cut.x<.5){
     // A padded Achilles support and a wider heel contact patch.
     float back=1.-smoothstep(-.041,.017,z);
     float cuff=back*smoothstep(.037,.083,y);
     transformed.y+=.011*cuff;
     transformed.x+=side*u*(.047*back+.054*(1.-smoothstep(.019,.036,y)));
     transformed.z-=.0046*cuff;
    }else if(cut.x<1.5){
     float wrap=1.-smoothstep(.118,.131,y);
     transformed.x+=side*u*.113*wrap;
     transformed.z+=(z+.027)*.091*wrap;
    }
   }`);
  s.fragmentShader=s.fragmentShader
   .replace('vec3 sock=ice;',`
    vec3 sock=ice;
    bool guestCourt=abs(wearSlot-15.)<.28;
    if(guestCourt){
     core=mix(${blue?'vec3(.012,.046,.403)':'vec3(.074,.021,.193)'},clothing,.071);
     pop=${blue?'vec3(.962,.479,.021)':'vec3(.986,.504,.033)'};
    }`)
   .replace('sock=mix(sock,core,band);',`
    if(guestCourt){
     float cuff=.122+.033*max(.0,-z);
     sock=mix(core,sock,join(y-cuff));
     sock=mix(sock,pop,thread(y-cuff+.006,.00153));
    }
    sock=mix(sock,core,band);`)
   .replace('diffuseColor.rgb=mix(upper,tread,sole);',`
    if(guestCourt){
     float wing=join(y-.022)*join(u-.022);
     float cutLine=y-.035-.037*(1.-smoothstep(-.044,.079,z));
     float lineA=thread(cutLine,.00326)*wing;
     float stripes=thread(2.*cutLine-.029,.0034)*wing;
     float pin=thread(y-.013,.00174);
     float eyelet=thread(u-.017,.0026)*join(z-.039)*join(.103-z);
     upper=mix(upper,pop,lineA*.91+stripes*.231);
     upper=mix(upper,pop,eyelet*.65);
     tread=mix(tread,pop,pin*(.33+.667*toe));
     tread=mix(tread,core,thread(y-.005,.0039)*join(z-.084));
    }
    diffuseColor.rgb=mix(upper,tread,sole);`)
 }
 function bootLeather(s){
  s.vertexShader=s.vertexShader.replace('weft=position;pattern=cut;',`
   weft=position;pattern=cut;
   if(abs(wearSlot-14.)<.36){
    float z=position.z,y=position.y;
    float side=sign(position.x),width=abs(position.x)-styleID.y;
    if(cut.x>.5&&cut.x<1.5){
     // A returned lip and a tapered shaft. The top remains skinned to the
     // calf while the vamp follows the foot through toe-off.
     float bound=smoothstep(.222,.251,y);
     float arch=smoothstep(.084,.139,y)*(1.-smoothstep(.153,.193,y));
     float meet=(1.-smoothstep(.101,.141,y))*smoothstep(.074,.101,y);
     float scale=1.+.082*bound-.052*arch-.115*meet;
     transformed.x=side*(styleID.y+width*scale);
     transformed.z=-.023+(z+.023)*scale;
     transformed.y-=.005*bound+.021*meet;
    }else if(cut.x<.5){
     float toe=smoothstep(.048,.189,z);
     float cap=smoothstep(.018,.061,y);
     transformed.x-=side*width*(.056+.251*toe);
     transformed.z+=.012*toe;
     transformed.y-=.009*toe*cap;
     float heel=smoothstep(-.022,.016,z)*(1.-smoothstep(.032,.087,z));
     transformed.y+=.0112*heel*(1.-smoothstep(.004,.037,y));
    }
   }`);
  s.fragmentShader=s.fragmentShader
   .replace('&&y>.101)discard;','&&y>.101&&wearSlot<4.)discard;')
   .replace('if(pattern.x>.5)diffuseColor.rgb=vec3(.013,.014,.02);',`
    if(pattern.x>.5)diffuseColor.rgb=vec3(.013,.014,.02);
    if(wearSlot>13.5){
     if(pattern.x>1.5)discard;
     vec3 plum=mix(vec3(.0121,.0081,.0134),clothing,.0491);
     vec3 sole=vec3(.0044,.0031,.0061);
     vec3 brass=vec3(.384,.194,.087);
     float vamp=thread(z-.126+.124*u,.00114);
     float seam=thread(y-.062-.54*(.077-z),.0024)*join(z-.014);
     float zip=thread(z+.0155,.00137)*join(u-.029);
     float pull=thread(y-.209,.0096)*thread(z+.014,.00301)*join(u-.029);
     float cuff=thread(y-.226,.00147);
     float boot=thread(y-.233,.0089);
     float heel=thread(z+.038,.00114)*join(u-.029);
     float ring=thread(y-.011,.00103);
     vec3 shaft=plum*(1.-.34*zip+.452*boot+.196*heel);
     vec3 foot=mix(sole,plum*(.814+.416*shade)*(1.-.461*vamp-.364*seam),join(y-.013));
     diffuseColor.rgb=pattern.x>.5?mix(shaft,brass,max(cuff,pull)):mix(foot,brass,ring*.472);
    }`)
   .replace('if(abs(wearSlot-3.)<.24)roughnessFactor=.392;',`
    if(abs(wearSlot-3.)<.24)roughnessFactor=.392;
    if(abs(wearSlot-14.)<.24)roughnessFactor=pattern.x<.5?.367:.446;`);
 }
 function build(key,w){
  const base=GuestIdentity.resolve(key),spec=w.models.get(base);
  const entry=sculpt(key,spec);
  if(key==='ku'||key==='zhan')stubble(key,entry,spec);
  else sweepHair(key,entry,spec);
  if(key==='fei'){earrings(entry);cascade(entry,spec)}
  cache.set(key,entry);return entry
 }
 async function setup(w){
  // Hosts and their source arrays remain pristine. Guest resources are
  // constructed lazily, once for each identity actually used in this scene.
  for(const id of Object.keys(configs))if(!w.models.get(GuestIdentity.resolve(id)))throw Error('Missing head base for '+id);
  await prime()
 }
 function dress(a){
  const key=a.guest,cfg=configs[key];if(!cfg)return;
  const entry=cache.get(key)||build(key,Wardrobe);
  const {geom,shape}=entry,body=a.body||a.root;
  a.shape.value.set(...shape);a.smileBase=cfg.smile;
  const skin=body.getObjectByName(a.fit+'-skin');
  if(skin)skin.geometry=geom.face;
  for(const o of a.portrait.children.slice()){
   if(!o.material||o.name==='Race / trim')continue;
   const type=o.material.userData.locks?'locks':Expressions.kind(o.material);
   if(type==='brow'&&charts.has(key))o.removeFromParent();
   else if(geom[type])o.geometry=geom[type];
   else if(type==='hair'||type==='locks')o.removeFromParent()
  }
  if(key==='fei')evening(a,entry);
  if(key==='ku'||key==='zhan'){
   const jersey=a.layers?.find(v=>v.slot===11&&v.obj.material.userData.training);
   if(jersey)jersey.obj.geometry=entry.team??=tailor(jersey.obj.geometry,false)
  }
  if(key==='hong'){
   const formal=a.layers?.find(v=>v.slot===14&&v.obj.material.userData.collection==='noir');
   if(formal)formal.obj.geometry=entry.suit??=cleanSuit(formal.obj.geometry)
  }
  for(const [g,m,name]of entry.fields||[]){
   const o=new T.SkinnedMesh(g,m);o.name=name;
   o.bind(skin.skeleton,new T.Matrix4());body.add(o)
  }
  for(const part of entry.parts){
   const copy=part.clone();a.portrait.add(copy);
   if(copy.name==='Ear drop')(a.earDrops??=[]).push(copy)
  }
 }
 // A raised brow moves the skin above the socket more than the lid margin.
 // Evaluate the same falloff at each eyelash root so a raised brow, squint
 // or grin cannot open a strip of sclera above or below the lash line.
 const browLift=key=>key==='zhan'?'.00379':key==='ku'?'.00238':key==='fei'?'.0013':'0.';
 function followLids(s,type,key){
  const extra=browLift(key);
  const ramp=y=>'( .069+.931*smoothstep(.00038,.01147,'+y+'))';
  if(type==='face'){
   s.vertexShader=s.vertexShader
    .replace('float lid=(1.-smoothstep(.004,.013,abs(fp.y)))','float lid=(1.-smoothstep(.00587,.014,abs(fp.y)))')
    .replace('float brow=(1.-smoothstep(.008,.021,abs(fp.y-.013)))*eyeZone;',`
     float brow=(1.-smoothstep(.008,.021,abs(fp.y-.013)))*eyeZone*${ramp('fp.y')};`)
    .replace('lowerEye*.00107','lowerEye*.000747');
  }else if(type==='lash'){
   s.vertexShader=s.vertexShader
    .replace('float follow=arc*(1.-smoothstep(.004,.013,abs(lashRoot.y)))*smoothstep(-.012,.009,lashRoot.z);',`
     float socket=smoothstep(-.012,.009,lashRoot.z)*arc;
     float follow=(1.-smoothstep(.00587,.014,abs(lashRoot.y)))*socket;
     float lowerEye=(1.-smoothstep(.0,.0069,abs(lashRoot.y+.004)))*socket;
     float brow=(1.-smoothstep(.008,.021,abs(lashRoot.y-.013)))*socket*${ramp('lashRoot.y')};
     float up=expression.w+liftSide*.49,grin=expression.z*(1.+.44*liftSide);
     float lift=.00245*up*(1.+.263*sign(lashRoot.x))+${extra}*(expression.w-.24);
     transformed.y+=brow*(1.-blink)*lift;
     float cheek=(1.-smoothstep(.009,.034,abs(lashRoot.y+.033)))*smoothstep(-.012,.009,lashRoot.z);
     cheek*=1.-smoothstep(.014,.033,abs(abs(lashRoot.x)-.038));
     float joy=smoothstep(.31,.818,expression.z)*smoothstep(.019,.381,expression.y);
     transformed.y+=(.00332*grin+.00063*diction.z*(1.+.41*sideSign)+${key==='hong'?'0.':'.00177'}*joy)*cheek;
     transformed.z+=(.00134*grin+.000434*expression.y)*cheek;
    `)
    .replace('lidTravel+expression.z*.00054','lidTravel+grin*.00054')
    .replace('transformed.y+=.00107*expression.z*(1.-blink)*follow*(1.-smoothstep(.0,.0069,abs(lashRoot.y+.004)))-.000293*blink*arc;',
     'transformed.y+=.000747*grin*(1.-blink)*lowerEye-.000293*blink*socket;');
  }
 }
 function surface(a,m){
  const key=a.guest,cfg=configs[key];if(!cfg)return;
  const type=Expressions.kind(m),data=m.userData;
  if(data.guestHair)return grooming(a,m);
  if(data.cascade)return falling(a,m);
  const ball=(key==='zhan'||key==='ku')&&data.training;
  const suit=(key==='fei'||key==='hong')&&data.collection==='noir';
  if(m.name==='hands'){m.color.multiply(new T.Color(...cfg.tone));return}
  const shoes=m.name.startsWith('fabric shoes');
  const boots=key==='fei'&&shoes,kicks=(key==='ku'||key==='zhan')&&shoes;
  const baseKit=key==='ku'&&data.pace&&!data.training;
  if(!type&&!ball&&!suit&&!data.training&&!data.satin&&!boots&&!kicks&&!baseKit)return;
  const before=m.onBeforeCompile,original=m.customProgramCacheKey;
  m.customProgramCacheKey=()=>original.call(m)+'.guest.'+key;
  if(type==='enamel')m.color.set(charts.has(key)?0xc5b9ad:0xcdbfad);
  if(type==='hair'){
   const fei=key==='fei';
   m.color.set(fei?0x39343c:0x846045);m.roughness=.743;m.alphaTest=.119;
  }
  m.onBeforeCompile=s=>{
   before.call(m,s);
   if(charts.has(key))followLids(s,type,key);
   if(type==='eyes'){
    s.uniforms.irisTone.value.set(...cfg.iris);
    s.fragmentShader=s.fragmentShader
     .replace('(.3+.401*brightness)','(.248+.389*brightness)')
     .replace('max(box.x,box.y)+.164*length(box)','length(box)*1.189')
     .replace('shine*.948+second*.618+bounce*.084','shine*.673+second*.281+bounce*.051')
     .replace('float r=length(ep);',`float r=length(ep)*${key==='fei'?'.982':key==='ku'?'1.128':key==='hong'?'1.117':'1.083'};`);
    if(charts.has(key)){
     s.uniforms.realGaze={value:charts.get(key)};
     s.fragmentShader=s.fragmentShader.replace('dimensions.x-manner.z','dimensions.x-'+(key==='hong'?'.686*manner.z+.000422':key==='ku'?'.586*manner.z+.000291':key==='zhan'?'.549*manner.z+.00028':'.872*manner.z+.000057'));
     s.fragmentShader='uniform sampler2D realGaze;\n'+s.fragmentShader.replace('outgoingLight=(bulb+coating*(1.-blink))*eyeGain;',`
      vec2 gazeUV=vec2(.5+.25*eyeSide,36./712.)+ep*vec2(5000./576.,5000./712.);
      vec4 corneaColor=texture2D(realGaze,gazeUV);
      float area=clamp(corneaColor.a,0.,1.)*(1.-smoothstep(.008,.014,length(q)));
      area*=1.-smoothstep(.0059,.00718,abs(ep.y));
      vec3 globus=mix(sclera*1.016,corneaColor.rgb,area*.116);
      vec3 pigment=mix(pupilColor,corneaColor.rgb*vec3(.861,.734,.626),.389*area);
      pigment*=${key==='fei'?'.214':key==='hong'?'.521':key==='ku'?'1.061':'.627'};
      pigment=mix(pigment,vec3(.0023,.0016,.00119),pupil*.913);
      pigment*=1.-.398*smoothstep(.00531,.00689,r);
      float rimLight=1.-smoothstep(.00008,.00115+aa,abs(ep.y+.0046));
      pigment+=rimLight*ridge*haze*vec3(.029,.02,.014);
      bulb=mix(globus,pigment,iris)*(1.-.687*shadow)*(1.-.311*limbus);
      vec2 reflected=(cornea-vec2(-.00149,.00131))*vec2(851.,935.);
      float glow=exp(-dot(reflected,reflected))*.079;
      vec3 polish=coating*.559+vec3(.859,.948,1.)*glow;
      outgoingLight=(bulb+polish*(1.-blink))*eyeGain;`)
    }
   }
   if(type==='enamel'){
    s.fragmentShader=s.fragmentShader
     .replace('float light=smoothstep(.102,.566,expression.y);','float light=smoothstep(.067,.392,expression.y);')
     .replace('float key=.45+.74*crown;','float key=.481+.654*crown;');
    if(charts.has(key)){
     s.vertexShader='attribute vec3 crownAxis;varying vec3 contour;\n'+s.vertexShader
      .replace('lowerRow=lowerTeeth;', 'contour=crownAxis;lowerRow=lowerTeeth;')
      .replace('float a=lowerTeeth*','float a=lowerTeeth*(1.-.746*smoothstep(.48,.86,expression.z))*');
     s.fragmentShader='varying vec3 contour;\n'+s.fragmentShader
      .replace('(1.-lowerRow*.602)','(1.-lowerRow*.397)')
      .replace('#include <opaque_fragment>',`
       float toothEdge=smoothstep(.53,1.,abs(contour.x));
       float contact=smoothstep(.771,1.,abs(contour.x));
       float thin=smoothstep(.8,1.,contour.y);
       outgoingLight*=vec3(1.,.989,.981)*(.982+.054*contour.z-.176*toothEdge-.136*contact-.079*thin);
       outgoingLight+=eyeGain*vec3(.0083,.0079,.0081)*thin*(1.-toothEdge);
       #include <opaque_fragment>`)
    }
   }
   if(type==='lash')s.fragmentShader=s.fragmentShader
    .replace('vec3(.006,.004,.004)','vec3(.001,.0008,.0007)')
    .replace('#include <alphatest_fragment>','diffuseColor.rgb*=.694;\n#include <alphatest_fragment>');
   if(type==='lash'&&charts.has(key)){
    const opacity=key==='fei'?'.233':key==='hong'?'.636':'.796';
    s.vertexShader='varying float waterLine;\n'+s.vertexShader
     .replace('float tip=fp.y-lashRoot.y;','float tip=fp.y-lashRoot.y;waterLine=smoothstep(.0007,.0048,-lashRoot.y);');
    s.fragmentShader='varying float waterLine;\n'+s.fragmentShader
     .replace('diffuseColor.rgb*=.694;',`diffuseColor.a*=1.-${opacity}*waterLine;diffuseColor.rgb*=.727;`)
     .replace('vec3(.001,.0008,.0007)','(vec3(.001,.0008,.0007)+vec3(.043,.026,.017)*waterLine)')
   }
   if(type==='brow'){
    s.uniforms.density.value*=key==='fei'?.798:key==='ku'?.481:key==='zhan'?.61:1.041;
    s.fragmentShader=s.fragmentShader.replace('diffuseColor.a*=1.+fibers*.083*textureFade;',`
      float taper=1.-smoothstep(.624,.979,along);
      float reach=mix(.78,.43,1.-taper);
      float softEnd=1.-smoothstep(.124*reach,.569*reach,abs(vertical-.499));
      diffuseColor.a*=mix(.417,1.,softEnd)*(1.+fibers*.149*textureFade);
      diffuseColor.a*=1.-.59*smoothstep(.843,.973,along);
     `)
   }
   if(type==='hair'&&s.uniforms.sheenGain)s.uniforms.sheenGain.value*=key==='hong'?.827:.639;
   if(type==='hair' && key==='hong' && charts.has(key)){
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     float sideSweep=smoothstep(-.011,.044,restPoint.x)*smoothstep(.012,.067,restPoint.y);
     float fallOff=smoothstep(-.139,-.032,restPoint.z);
     float drift=restPoint.x+restPoint.y*.319+restPoint.z*.062;
     float strands=cos(drift*878.+.766*sin(restPoint.y*74.));
     float coarse=.807+.194*sin(drift*236.)+.207*strands*(1.-smoothstep(.7,3.31,fwidth(drift)*878.));
     float band=sideSweep*fallOff*coarse;
     // Carry the warm streaks from the raised forelock through the side
     // layers. Bend the direction field around the crown toward the nape.
     vec3 combPos=restPoint*1000.;
     float sWidth=abs(combPos.x);
     float occiput=smoothstep(62.,169.,-combPos.z);
     float templeMix=smoothstep(14.,67.,sWidth)*smoothstep(1.,74.,-combPos.z);
     float depth=mix(templeMix,.68+templeMix*.32,occiput);
     float topBand=smoothstep(-26.,53.,combPos.y);
     float t=combPos.y-.65*combPos.z+.11*combPos.x;
     t-=.00253*pow(abs(combPos.z+64.),2.);
     t+=5.4*sin(.036*combPos.z+.013*combPos.y)+2.1*cos(.043*combPos.x+.019*combPos.z);
     float rearS=combPos.x+.19*combPos.z+.088*combPos.y;
     float crownBack=smoothstep(94.,165.,-combPos.z);
     float m=sin(.48*t+.22*cos(.41*t))*.241+.227*sin(.773*t+2.58)
      +.197*cos(1.184*t-.78)+.187*cos(2.414*t+1.029);
     float fiber=sin(4.361*t+.412*sin(1.07*t))*.141+.197*cos(2.648*t-.43);
     float arc=cos(.686*rearS+.288*sin(combPos.y*.071))*.097;
     float soft=1.-smoothstep(.26,1.59,fwidth(t));
     float vertical=sin(.826*rearS+.061*combPos.y+.828*cos(.042*combPos.y))*.198;
     vertical+=.166*cos(1.874*rearS+4.217*sin(.093*rearS))+.081*sin(2.994*rearS);
     float rearTexture=mix((1.+m*.694+fiber*soft+arc)*(.812+.188*sin(.176*t+.287)),.862+vertical,crownBack);
     float shineGain=(.329+.671*topBand)*depth;
     outgoingLight*=mix(vec3(1.),vec3(1.09,.927,.721),shineGain);
     outgoingLight+=eyeGain*shineGain*rearTexture*vec3(.034,.0157,.0068);
     outgoingLight+=eyeGain*band*vec3(.039,.016,.0066);
     #include <opaque_fragment>`)
   }
   if(type==='face'){facePaint(s,key,cfg);projection(s,key)}
   if(data.training&&s.uniforms.baseTone)s.uniforms.baseTone={value:s.uniforms.baseTone.value.clone().multiply(new T.Color(...cfg.tone))};
   if(baseKit){
    const hand=Wardrobe.materials.get(a.fit+'-hands').color;
    s.uniforms.guestBody={value:hand.clone().multiply(new T.Color(...cfg.tone))};
    s.fragmentShader='uniform vec3 guestBody;\n'+s.fragmentShader.replace('vec3 skin=vec3(.572,.278,.172);','vec3 skin=guestBody;')
   }
   if(boots)bootLeather(s);
   if(kicks)trainers(s,key);
   if(data.bodice)bodice(s);
   if(data.satin)satin(s,a);
   if(ball)basketball(s,key);
   if(suit)formal(s)
  }
 }
 // A real, lit upper row appears behind the lips on a full smile.
 // Speech remains free to open the jaw further at any point in the pose.
 function expression(a){
  const key=a.guest,table=key==='ku'?[.515,.701,.699]:key==='zhan'?[.538,.739,.861]:key==='fei'?[.643,.89,.755]:null;
  if(!table||!a.mood||!a.teeth)return;
  if(a.earDrops)for(const o of a.earDrops){
   const v=a.hairMotion.value;
   o.rotation.x=2.26*v.y+.039*Math.sin(v.w-.741)*v.z;
   o.rotation.z=1.41*v.x+.017*Math.sin((a.elapsed||0)*2.34+Math.sign(o.position.x))
  }
  const m=a.mood.value,f=smooth(table[0],table[1],m.z)*(1.-.869*a.manner.value.y);
  // Existing speech tracks own the jaw, including full consonant closure.
  if(!a.note?.track||a.talk>=a.note.time)m.y=Math.max(m.y,table[2]*f);
  if(!a.simple&&m.y>.031)a.teeth.visible=true
 }
 return {setup,prime,dress,surface,expression}
})();

