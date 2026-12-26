'use strict';
// Classify the separate UV islands in rest space. Distinguish a sleeve from
// the body even when it is folded over the chest or raised above the head.
const Couture=(()=>{
 const order=['ning','ye','jay','maya','shen','lin','lan','kai'];
 const key=name=>name.replace(/^fabric /,'');
 function fit(id,spec,name,g){
  const P=g.attributes.position,uv=g.attributes.uv,I=g.index.array,n=P.count,panels=new Float32Array(n*3);
  const shoe=name.startsWith('shoes');
  const tree=Uint16Array.from({length:n},(_,i)=>i);
  const root=i=>{while(i!==tree[i]){tree[i]=tree[tree[i]];i=tree[i]}return i};
  const join=(a,b)=>{tree[root(a)]=root(b)};
  for(let i=0;i<I.length;i+=3){join(I[i],I[i+1]);join(I[i],I[i+2])}
  const group=new Map();
  for(let i=0;i<n;i++){
   const k=root(i);
   if(!group.has(k))group.set(k,[]);
   group.get(k).push(i)
  }
  let top=0;
  const cuff=idx=>(Math.abs(P.getX(idx))-P.getY(idx))*.70710678;
  for(const list of group.values()){
   let ymin=2,ymax=0,xmin=1,xmax=0,cmin=3,cmax=-3,zmax=-1;
   for(const i of list){
    const y=P.getY(i),x=Math.abs(P.getX(i)),c=cuff(i);
    ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
    xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);
    zmax=Math.max(zmax,P.getZ(i));
    cmin=Math.min(cmin,c);cmax=Math.max(cmax,c)
   }
   let code=0;
   if(shoe)code=ymax>.142?1:0;
   else if(ymin<.4||ymax<1.11&&ymin<.81)code=1;
   else if(xmin>.106&&xmax>.227)code=2;
   else if(ymin>1.145||name==='male_casualsuit05'&&list.length<196&&ymax>1.26)code=3;
   else if(ymax<1.013&&xmin<.035&&zmax>.07)code=4;
   if(!shoe)top=Math.max(top,ymax);
   if(name==='female_sportsuit01'&&code===3)code=0;
   for(const i of list){
    const y=P.getY(i),range=(y-ymin)/Math.max(.001,ymax-ymin);
    if(name==='female_sportsuit01'&&code===1&&range>.832){
     const t=clamp((range-.832)*5.95238,0,1);
     const dy=t*t*.069;
     // Follow the lower abdomen as the waistband rises, leaving several
     // millimetres of ease in front for hip flexion on stairs.
     const z=P.getZ(i),front=clamp((z-.013)/.061,0,1);
     P.setXYZ(i,P.getX(i)*(1-.023*t*t),y+dy,z*(1+.012*t)+.0177*t*front)
    }
    panels.set([code,range,code===2?cmax-cuff(i):y-ymin],3*i)
   }
  }
  // Keep every UV island of the sock in the same group, including the toe.
  if(shoe){
   const byPosition=new Map();
   for(let i=0;i<n;i++){
    const marker=[P.getX(i),P.getY(i),P.getZ(i)].map(a=>Math.round(1e4*a)).join('.');
    if(byPosition.has(marker))join(i,byPosition.get(marker));else byPosition.set(marker,i)
   }
   const socks=new Set();
   for(let i=0;i<n;i++)if(P.getY(i)>.142)socks.add(root(i));
   for(let i=0;i<n;i++)panels[i*3]=socks.has(root(i))?1:0
  }
  g.setAttribute('cut',new T.Float32BufferAttribute(panels,3));
  if(shoe)CourtShoes.tailor(id,g,spec,panels);
  else if(['male_casualsuit06','female_casualsuit01','female_casualsuit02'].includes(name))bindShirt(g,spec.joints.neck[1])
 }
 // Follow the true neckline, including the shared vertices at UV cuts.
 // Roll the binding over the open edge of the shirt and keep each point
 // on its original shoulder / neck blend. No extra draws for the collar.
 function bindShirt(g,neck){
  const {position:p}=g.attributes,F=g.index.array;
  const ids=new Map(),weld=[];
  const edge=new Map(),n=p.count;
  for(let i=0;i<n;i++){
   const code=[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*1e4)).join('.');
   if(!ids.has(code))ids.set(code,i);
   weld.push(ids.get(code))
  }
  for(let i=0;i<F.length;i+=3)for(let j=0;j<3;j++){
   const a=weld[F[i+j]],b=weld[F[i+(j+1)%3]];
   if(p.getY(a)<neck-.077||p.getY(b)<neck-.077||Math.abs(p.getX(a))>.094||Math.abs(p.getX(b))>.094)continue;
   const key=Math.min(a,b)*n+Math.max(a,b);
   if(edge.has(key))edge.delete(key);else edge.set(key,[a,b])
  }
  const ring=[...new Set([...edge.values()].flat())];
  if(ring.length<12)return;
  const mean=new V();
  for(const i of ring)mean.add(new V().fromBufferAttribute(p,i));
  mean.multiplyScalar(1/ring.length);
  const theta=i=>Math.atan2(p.getX(i)-mean.x,p.getZ(i)-mean.z);
  ring.sort((a,b)=>theta(a)-theta(b));
  const profile=[[-.005,-.0008,.54],[-.003,.004,.87],[.001,.0058,1],[.007,.005,.97],[.012,.0033,.86],[.014,-.0017,.6]];
  const count=ring.length,columns=profile.length;
  const attr={};
  for(const [name,a] of Object.entries(g.attributes)){
   const array=new a.array.constructor((n+columns*count)*a.itemSize);
   array.set(a.array);
   attr[name]=new T.BufferAttribute(array,a.itemSize,a.normalized);
   g.setAttribute(name,attr[name])
  }
  const index=Array.from(F);
  for(let i=0;i<count;i++){
   const src=ring[i],angle=theta(src),x=Math.sin(angle),z=Math.cos(angle);
   const P=new V().fromBufferAttribute(p,src);
   const before=new V().fromBufferAttribute(p,ring[(i+count-1)%count]);
   const after=new V().fromBufferAttribute(p,ring[(i+1)%count]);
   const tangent=after.clone().sub(before).normalize();
   P.multiplyScalar(.672).addScaledVector(before,.164).addScaledVector(after,.164);
   const w=.194+.635*Math.max(0,z);
   const normal=new V(x*w,1,z*w).normalize();
   const side=tangent.clone().cross(normal).normalize();
   for(let m=0;m<columns;m++){
    const at=n+i*columns+m,j=n+(i+1)%count*columns+m;
    const [offset,lift,ao]=profile[m];
    const point=P.clone().addScaledVector(side,offset).addScaledVector(normal,lift);
    const dir=normal.clone().addScaledVector(side,[-1.4,-.86,-.1,.211,.38,1.14][m]).normalize();
    for(const a of Object.values(attr))a.copyAt(at,a,src);
    attr.position.setXYZ(at,point.x,point.y,point.z);
    attr.normal.setXYZ(at,dir.x,dir.y,dir.z);
    attr.cut.setXYZ(at,5,i/count,m);
    attr.clothAO.setX(at,ao);
    if(m)index.push(at-1,at,j,j,j-1,at-1)
   }
  }
  g.setIndex(index)
 }
 function shorts(spec){
  // The exposed thigh ends under the cuff of the shorts, leaving room for
  // rotation of the hip while climbing. Do not alter the separate winter set.
  const hands=spec.pieces.find(([k])=>k==='ye-hands')[1];
  const leg=hands.attributes.position;
  for(let i=0;i<leg.count;i++){
   const x=leg.getX(i),y=leg.getY(i),z=leg.getZ(i);
   if(y>.576&&y<.781&&Math.abs(x)<.228){
    const v=clamp((y-.578)/.127,0,1);
    const s=1.-.068*v*v;
    leg.setXYZ(i,lerp(Math.sign(x)*.1,x,s),y+.093*v*v,z*s)
   }
  }
  const denim=spec.pieces.find(([k])=>k==='female_casualsuit02')[1].attributes.position;
  for(let i=0;i<denim.count;i++){
   const x=denim.getX(i),y=denim.getY(i),z=denim.getZ(i);
   if(y>.811)continue;
   const tip=clamp((.811-y)/.072,0,1);
   const s=1+.043*tip;
   denim.setXYZ(i,lerp(Math.sign(x)*.099,x,s),y-.023*tip,z*s)
  }
 }
 function prepare(w){
  for(const [id,spec] of w.models){
   if(id==='ye')shorts(spec);
   if(id==='lan'||id==='kai')spec.pieces=spec.pieces.map(([k,g])=>[k,k.startsWith('shoes')?g.clone():g])
  }
  for(const [id,spec] of w.models)for(const [key,g] of [...spec.pieces,...(spec.coats||[]),...(spec.sport||[]),...(spec.smart||[])]){
   if(!g.attributes.cut&&w.materials.get(key)?.userData.garment)fit(id,spec,key,g)
  }
 }
 const basis=`
  varying vec3 weft;
  varying vec3 pattern;
  uniform float winterLayer;
  uniform float wearSlot;
  uniform vec4 styleID;
 `;
 const edge=`
  float thread(float d,float halfwidth){
   float aa=clamp(.668*fwidth(d),.00022,.018);
   return (1.-smoothstep(halfwidth-aa,halfwidth+aa,abs(d)))*min(1.,(halfwidth+.0006)/aa);
  }
  float join(float d){
   float aa=clamp(.65*fwidth(d),.00019,.018);return smoothstep(-aa,aa,d);
  }
 `;
 const common=`
   vec3 old=texture2D(map,vMapUv).rgb;
   float src=dot(old,vec3(.265,.57,.165));
   float x=abs(weft.x),y=weft.y,z=weft.z;
   float f=pattern.y,h=pattern.z;
   float faceSide=smoothstep(-.036,.077,z);
   vec3 offwhite=vec3(.88,.826,.706);
   vec3 milk=vec3(.81,.881,.856);
   vec3 midnight=vec3(.009,.018,.032);
   vec3 orange=vec3(.962,.325,.072);
   vec3 tint=mix(clothing*1.19,vec3(.044,.071,.116),.17);
   float ribbed=sin(y*2177.+x*73.)*cos(x*1906.);
   float sharp=1.-smoothstep(.001,.0038,fwidth(x)+fwidth(y));
   float seam=thread(h-.016,.001);
   float slub=(texture2D(yarn,vec2(x+.037*z,y)*6.4).r-.5)*.128;
   float fibre=1.+.072*sharp*ribbed+slub;
   float covered=1.-smoothstep(.078,.129,abs(z));
   bool pants=pattern.x>.5&&pattern.x<1.5;
   bool sleeve=pattern.x>1.5&&pattern.x<2.5;
   bool lapel=pattern.x>2.5&&pattern.x<3.5;
   vec3 finish=diffuseColor.rgb;
 `;
 const denim=`
   if(pants){
    float seat=thread(weft.z,.0032)*smoothstep(.125,.185,x);
    float warp=.057*sin(2810.*y+1496.*x)*sharp;
    vec3 base=mix(vec3(.014,.028,.052),vec3(.123,.203,.269),smoothstep(.021,.34,src));
    base+=vec3(.084,.086,.099)*smoothstep(.35,.87,src);
    float lift=(1.-smoothstep(.6,.74,abs(styleID.x-5.)))+.74*(1.-smoothstep(.6,.74,abs(styleID.x-3.)));
    base=mix(base,mix(vec3(.019,.022,.032),vec3(.087,.119,.165),smoothstep(.022,.58,src)),lift*.72);
    #if SHORTS
      base=mix(vec3(.019,.052,.117),vec3(.24,.359,.516),smoothstep(.026,.486,src));
      float cuff=1.-join(h-.03);
      base=mix(base,vec3(.307,.413,.55),.56*cuff);
      seam=max(seam,thread(h-.026,.0011));
    #endif
    #if COAT
     base=mix(base,midnight,.47);
    #endif
    #if PRINTED
     base=mix(base,vec3(.019,.042,.067)*(.7+clamp(3.2*src,0.,1.1)),.93*step(.5,jersey));
    #endif
    finish=mix(base,mix(base,vec3(.467,.293,.173),.25),seam);
    finish*=1.+warp+.13*seat;
    finish=mix(finish,vec3(.493,.285,.118),seat*.28*(.55+.45*sin(y*1017.))*sharp);
   }else if(pattern.x>4.5){
    vec3 band=mix(midnight,tint,.625);
    vec3 trim=mix(milk,vec3(.32,.61,.58),smoothstep(1.6,4.,styleID.x));
    float rib=cos(2320.*(x+z*.68))*sharp;
    finish=mix(band,trim,thread(h-2.627,.217)*.686);
    finish*=1.+.063*rib;
   }else if(pattern.x>3.5){
    finish=mix(orange,offwhite,.46)*(.45+.55*faceSide);
   }else{`;
 const jersey=`
    float edgeSleeve=1.-join(h-.031);
    float piping=max(thread(h-.037,.0026),thread(h-.011,.0016));
    float ye=1.-step(.49,abs(styleID.x-1.));
    float maya=1.-step(.49,abs(styleID.x-3.));
    float lin=1.-step(.49,abs(styleID.x-5.));
    vec3 pipingDye=mix(offwhite,mix(vec3(.11,.802,.647),milk,.32),lin);
    vec3 trimDye=mix(mix(midnight,tint,.32),vec3(.033,.225,.226),maya*.57);
    float fade=1.-smoothstep(.1,.63,f);
    finish*=1.+.16*faceSide-.23*fade;
    if(sleeve){
      finish=mix(tint,trimDye,.44+.56*edgeSleeve)*clamp(.73+.641*src,.74,1.21);
      finish=mix(finish,milk*.77,(1.-edgeSleeve)*ye);
      finish=mix(finish,mix(milk,clothing,.36),edgeSleeve*lin);
      float cap=thread(z-.013,.016)*join(h-.032);
      finish=mix(finish,pipingDye,cap*.79);
      finish=mix(finish,pipingDye,piping*(.65+.27*maya));
      finish=mix(finish,orange,thread(h-.028,.0014)*.77);
    }else{
      // Curved side panels and two lines of binding at the bottom edge.
      float contour=y+.245*weft.x+.023*cos(x*13.2)-1.158;
      float patchYoke=clamp(ye+maya*.49,0.,1.);
      vec3 stripes=mix(orange,offwhite,maya);
      finish=mix(finish,mix(milk,clothing,.093),patchYoke*join(contour)*(1.-smoothstep(1.205,1.234,y)));
      finish=mix(finish,stripes,patchYoke*thread(contour+.007,.0045));
      finish=mix(finish,midnight,.073*lin*(.5+.5*sin(x*88.+y*58.)));
      float insert=x-.156+.017*cos(f*6.1)-.019*smoothstep(.23,.65,f);
      float side=join(insert)*smoothstep(.007,.046,x)*covered;
      finish=mix(finish,trimDye,side*.753);
      finish=mix(finish,pipingDye,thread(insert+.0025,.00152)*covered*.51);
      finish=mix(finish,midnight,.43*edgeSleeve);
      finish=mix(finish,pipingDye,thread(h-.013,.00183)*.64);
      float patchWidth=thread(weft.x-.088,.0265);
      float label=patchWidth*thread(h-.032,.0091)*faceSide;
      finish=mix(finish,offwhite,label*.74);
      finish=mix(finish,trimDye,label*thread(h-.033,.00161)*thread(weft.x-.088,.017));
      float neckline=y-styleID.w+.041-.039*smoothstep(.01,.102,x);
      float knit=join(neckline)*(1.-join(x-.112));
      finish=mix(finish,trimDye,knit*.805);
      finish*=1.+.034*sin(x*1652.)*sharp*knit;
    }
 `;
 const layers=`
    float bodyShade=.63+.75*clamp(4.6*src,.0,.89);
    // Personal fall colours survive close-up lighting while retaining
    // the swatch selected by the player on the lining and side panels.
    float autumn=1.-step(.45,abs(styleID.x-4.));
    float mist=1.-step(.45,abs(styleID.x-5.));
    float berry=1.-step(.45,abs(styleID.x-1.));
    float sand=1.-step(.45,abs(styleID.x-3.));
    float frost=1.-step(.45,abs(styleID.x-6.));
    vec3 winterTint=mix(tint,vec3(.134,.091,.055),autumn*.667);
    winterTint=mix(winterTint,vec3(.396,.408,.425),mist*.76);
    winterTint=mix(winterTint,vec3(.28,.052,.073),berry*.73);
    winterTint=mix(winterTint,vec3(.261,.145,.063),sand*.786);
    winterTint=mix(winterTint,vec3(.059,.214,.216),frost*.748);
    tint=mix(tint,winterTint,winterLayer);
    float zip=thread(x,.0039)*faceSide;
    float tooth=.472+.528*sin(1310.*y);
    float welt=thread(h-.063,.0017);
    if(lapel){
     finish=mix(midnight,tint,.32)*bodyShade;
     finish*=.871+.122*src;
    }else if(sleeve){
     float cuff=1.-join(h-.055);
     finish=mix(midnight,tint,.62)*bodyShade;
     finish=mix(finish,midnight,.63*cuff);
     finish=mix(finish,offwhite,thread(h-.054,.0019)*.38);
     finish*=1.+.07*sharp*cuff*cos((x+y)*1231.);
     float badge=thread(z-.006,.027)*thread(h-.38,.035)*join(weft.x);
     finish=mix(finish,midnight,badge);
     finish=mix(finish,orange,badge*thread(z-.006,.015)*thread(h-.386-.33*z,.0048));
    }else{
     vec3 tech=mix(midnight,tint,.58)*bodyShade;
     finish=mix(tech,vec3(.025,.034,.046)*bodyShade,.72*join(f-.723));
     float chest=thread(f-.746,.0041);
     finish=mix(finish,offwhite,.23*chest);
     float pocket=thread(x-.114,.057)*faceSide;
     float flap=thread(h-.281,.021)*pocket;
     finish=mix(finish,midnight,.49*flap);
     finish=mix(finish,midnight,thread(x-.113,.0061)*pocket*thread(h-.27,.014));
     finish=mix(finish,vec3(.452,.458,.429),.5*zip*(.71+tooth*.28));
     finish=mix(finish,orange,thread(weft.x-.031,.0061)*thread(h-.391,.023)*faceSide);
     finish*=1.-welt*.29;
     #if FIELD_COAT
      // Keep the underlying open shirt lighter than the jacket.
      float overlap=1.-join(x-.016-.026*join(h-.424));
      finish=mix(finish,old*.41+tint*.63,overlap*faceSide);
     #endif
    }
 `;
 const striped=`
    vec3 raw=clamp(old*1.65,0.,1.);
    vec3 base=mix(midnight,clothing,.65);
    float brightness=dot(raw,vec3(.29,.514,.196));
    vec3 pearl=mix(vec3(.516,.578,.598),clothing,.42);
    float stripe=thread(fract((x+z*.313)*64.)-.497,.083)*(1.-smoothstep(.14,.35,fwidth(x)*64.));
    finish=mix(base,pearl,.306+.4*brightness);
    finish*=.754+.461*clamp(src*6.,0.,1.)+.11*stripe;
    if(lapel)finish=mix(finish,base,.63);
    if(sleeve){
      finish=mix(finish,base,.726*(1.-join(h-.076)));
      finish=mix(finish,offwhite,.43*thread(h-.075,.00139));
    }else{
      finish=mix(finish,base,(1.-join(x-.018))*faceSide*.83);
      float buttonY=(fract((y-.953)/.092)-.503)*.092;
      float button=1.-join(length(vec2(weft.x+.002,buttonY))-.0052);
      finish=mix(finish,offwhite,.86*button*faceSide);
    }
 `;
 // Reconstruct a tangent-space slope directly from a metre-scale height
 // field. This avoids storing tangent maps for every colour and outfit.
 const bump=`
    vec3 textileNormal(vec3 n,vec3 viewP,float loft){
     vec3 sx=dFdx(viewP),sy=dFdy(viewP);
     vec3 u=cross(sy,n),v=cross(n,sx);
     float det=dot(sx,u);
     vec3 slope=-(dFdx(loft)*u+dFdy(loft)*v)*sign(det)/max(.000000001,abs(det));
     slope*=min(1.,.435*inversesqrt(max(1.e-6,dot(slope,slope))));
     float fade=1.-smoothstep(2.7,8.6,length(viewP));
     return normalize(n+fade*slope);
    }
 `;
 const drape=`
    float sideOfBody=sign(weft.x);
    float cycle=clothWalk.w,load=clothWalk.z;
    float advance=sin(cycle-.29)*sideOfBody*load;
    float ripple=load*sin(2.*cycle-.11);
    float fabricDetail=1.-smoothstep(.0008,.0058,fwidth(x)+fwidth(y)+.76*fwidth(z));
    float pleat=.0;
    float waveY=y-.012*advance+.018*ripple;
    float borderLift=thread(h-.016,.0034)*.00076+thread(h-.0215,.00138)*.00039;
    float gather=waveY*97.+sin(51.*x+17.*z)*1.234;
    float heavyBand=.189+1.13*thread(h-.075,.103);
    // One long soft valley with a narrow light ridge at each compression.
    float fold0=sin(gather+.28*sin(gather))+.22*sin(2.*gather-.37);
    if(pants){
     float leg=abs(y-styleID.z*.523);
     float hinge=1.-smoothstep(.0,.137,leg);
     float pinch=.19+.76*hinge+(.4+.44*advance)*smoothstep(.62,.881,y);
     float diagonal=waveY+.493*z+.01*sin(34.*x+31.*y);
     float pleated=sin(109.*diagonal)+.411*sin(181.*diagonal+1.82);
     pleat=.00148*pinch*pleated+.00083*fold0*heavyBand;
     float press=length(vec2((x-styleID.y)*.76,.31*z));
     pleat+=.00069*exp(-4300.*press*press);
    }else if(sleeve){
     float cuffFold=cos(88.*(h+.352*z-.011*advance)+1.438*sin(52.*y));
     pleat=.00146*cuffFold*(.412+heavyBand*.62)+.00037*fold0;
     borderLift+=.00081*thread(h-.033,.0036);
    }else if(!lapel){
     float diagonal=69.*(y+.34*x+.121*z)+sin(23.*weft.x+.17)*2.-advance*.615;
     float flank=smoothstep(.064,.16,x);
     float slack=clamp(.22+.79*flank+.52*heavyBand+abs(advance)*.45,.0,1.48);
     pleat=.00127*slack*(sin(diagonal)+.407*fold0);
     pleat+=.000405*slack*sin(159.*waveY+7.2*sin(19.*x+4.*z));
     borderLift+=.00066*thread(h-.032,.0034);
    }
    float nap=sharp*(.000016*slub*13.+.000014*ribbed);
    float loft=pleat+fabricDetail*borderLift+nap;
    normal=textileNormal(normal,-vViewPosition,loft);
 `;
 function shade(a,m,s,printed){
  const name=key(m.name),shoe=name.startsWith('shoes'),isCoat=['male_casualsuit01','male_casualsuit05'].includes(name);
  const short=name==='female_casualsuit02',stripedShirt=name==='male_casualsuit03';
  const spec=Wardrobe.models.get(a.fit);
  const params=new T.Vector4(order.indexOf(a.fit),spec.joints.foot_L[0],spec.joints.hips[1],spec.joints.neck[1]);
  Object.assign(s.uniforms,{wearSlot:(a.wearSlot??={value:1}),winterLayer:(a.thermal??={value:a.cold?1:0}),styleID:{value:params},yarn:{value:SkinLight.pores()}});
  s.uniforms.clothWalk=a.hairMotion??{value:new T.Vector4()};
  let defs={FORMAL:name==='shoes03',SHORTS:short,COAT:isCoat,FIELD_COAT:name==='male_casualsuit05',PRINTED:printed};
  const def=Object.entries(defs).map(([k,b])=>'#define '+k+' '+(b?'1':'0')).join('\n');
  const tint=shoe?CourtShoes.color:m.userData.atelier?common+Atelier.fabric(name):common+denim+(isCoat?layers:stripedShirt?striped:jersey)+`
    }
    #if PRINTED
      if(!pants&&!sleeve&&pattern.x<4.5){
       float inkContrast=smoothstep(.186,.616,dot(finish,vec3(.17,.67,.16)));
       vec3 ink=mix(emblem.rgb,midnight,(1.-step(.45,abs(styleID.x-1.)))*step(y,1.215));
       finish=mix(finish,ink,emblem.a*.93);
      }
    #endif
    diffuseColor.rgb=finish*fibre;
  `;
  const rough=shoe?(name==='shoes03'?.417:.631):isCoat?.716:.824;
  s.vertexShader=basis+'attribute vec3 cut;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nweft=position;pattern=cut;');
  s.fragmentShader=basis+bump+'uniform vec4 clothWalk;uniform sampler2D yarn;\n'+def+'\n'+edge+s.fragmentShader
   .replace('#include <roughnessmap_fragment>',tint+'\n#include <roughnessmap_fragment>\nroughnessFactor='+rough.toFixed(3)+';'+(shoe?'if(abs(wearSlot-3.)<.24)roughnessFactor=.392;':''))
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(shoe?'':drape))
   .replace('#include <opaque_fragment>',`
     float fuzz=pow(1.-min(1.,abs(dot(normal,normalize(vViewPosition)))),3.4);
     outgoingLight+=fuzz*(vec3(.013,.015,.021)+.084*diffuseColor.rgb);
     #include <opaque_fragment>`)
 }
 return {prepare,shade,bump}
})();
