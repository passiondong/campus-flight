'use strict';
// Deform separate eyelids, lashes, brows and lips in bind coordinates. All
// measurements are in metres, before the pose of the jaw, head or neck.
const Expressions={
 params:{lin:[.031,.0673,1],ye:[.0314,.0667,.91],maya:[.0318,.0665,1.08],ning:[.0322,.064,.96],shen:[.032,.064,.87],jay:[.0326,.0656,.91]},
 async load(models){
  const stream=new Blob([FleetArt.unpack('speech.bin')]).stream().pipeThrough(new DecompressionStream('gzip'));
  const buffer=await new Response(stream).arrayBuffer(),dv=new DataView(buffer);
  const len=dv.getUint32(0,true);
  const table=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,len)));
  const m=new T.MeshBasicMaterial({color:0xbaa799,side:T.DoubleSide,toneMapped:false});m.name='People · enamel';
  for(const [id,[start,n,count,size,seam]] of Object.entries(table)){
   const model=models.get(id);
   const g=model.pieces.find(([name])=>name===id+'-skin')[1];
   if(n!==g.attributes.position.count)throw Error('Face topology: '+id);
   const base=4+len+start;
   this.params[id][1]=-seam;
   g.setAttribute('anatomy',new T.BufferAttribute(new Uint8Array(buffer,base,4*n),4,true));
   const z=new T.BufferGeometry(),pos=new Float32Array(count*3),low=new Float32Array(count),idx=new Uint16Array(size);
   let b=base+4*n;
   for(let i=0;i<count;i++){
    for(let j=0;j<3;j++,b+=2)pos[3*i+j]=dv.getInt16(b,true)/50000;
    low[i]=dv.getInt16(b,true)/500;b+=2
   }
   for(let i=0;i<size;i++,b+=2)idx[i]=dv.getUint16(b,true);
   z.setAttribute('position',new T.BufferAttribute(pos,3));z.setAttribute('lowerTeeth',new T.BufferAttribute(low,1));
   z.setIndex(new T.BufferAttribute(idx,1));z.computeVertexNormals();z.computeBoundingSphere();
   const teeth=model.teeth=new T.Mesh(z,m);
   teeth.name='说话 · 牙列';teeth.position.set(0,.045,.063)
  }
 },
 kind(m){
  if(!m.name.startsWith('People · '))return '';
  const n=m.name.slice(9);
  if(n==='enamel')return n;
  return n.endsWith('-skin')?'face':n.startsWith('eye-')?'eyes':n.startsWith('eyebrow')?'brow':n==='lash'?'lash':'hair'
 },
 setup(a){
  const spec=Wardrobe.models.get(a.fit);if(!spec)return;
  const center=new V(...spec.joints.head).add(new V(...spec.eye));
  a.center={value:new T.Vector4(center.x,center.y,center.z,spec.faceScale)};
  a.shape={value:new V(...this.params[a.fit])};
  a.mood={value:new T.Vector4(0,0,.08,0)};
  a.focus={value:new T.Vector2(0,0)};
  a.manner={value:new T.Vector4(0,0,.000236,.05)};
  a.diction={value:new V()};
  a.eyeExposure={value:1};
  a.expressionPhase=.612*(Array.from(Wardrobe.models.keys()).indexOf(a.fit)+1);
  a.smileBase={ning:.454,ye:.53,jay:.341,maya:.501,shen:.338,lin:.546,lan:.614,kai:.43}[a.fit]??.4;
  a.hairMotion={value:new T.Vector4(0,0,0,0)};
  a.tailVelocity=new T.Vector2();
 },
 frame(a,p,dt,rider=false){
  if(!a?.mood)return;
  Salon.update(a,p,dt);
  const t=a.elapsed,seed=(a.seed||.419)+(rider?2.74:0)+a.expressionPhase;
  const m=a.mood.value;
  a.eyeExposure.value=p?.studio?1:a.field?a.brightness:lights==='night'?(p?.indoor?.73:.312):lights==='gold'?.809:1;
  const running=clamp(((p?.gaitSpeed??p?.pace??0)-1.57)*.271,0,1);
  // Brief closure, slower release. A correlated second blink occasionally
  // follows the first. Use a continuous clock so a frame spike can't lock it.
  const period=3.74+.67*Math.sin(seed);
  const clock=t+Math.sin(t*.766+seed)*.263+.086*Math.sin(t*1.765)+1.373*seed+5.2;
  const cycle=Math.floor(clock/period),phase=clock-period*cycle;
  const pulse=q=>clamp(q<.063?q/.063:q<.093?1:1-(q-.093)/.129,0,1);
  const blink=Math.max(pulse(phase),Math.sin(cycle*2.675+seed)>.836?pulse(phase-.29)*.94:0);
  m.x=blink*blink*(3-2*blink);
  const talking=p?.inTalk,near=talking||p?.glance||a.waving;
  const canTalk=talking||rider||p?.companion||(p?.studio&&!!p.speech);
  const jaw=SpeechCue.animate(a,p,dt,canTalk);
  const speech=p?.speech&&a.talk<p.speech.time&&canTalk;
  const air=running*(.044+.066*(.5+.5*Math.sin(6.32*t+seed)));
  m.y=Motor.blend(m.y,speech?jaw:air,42,dt);
  if(a.teeth)a.teeth.visible=!a.simple&&m.y>.031;
  const breathing=.044*Math.sin(t*1.65+seed)+.023*Math.cos(t*3.14);
  const desk=p?.seated&&p?.desk,keys=desk==='laptop';
  const studio=!!p?.studio,reading=desk&&!keys&&!near,relax=p?.seated&&p?.sofa;
  const scan=Math.sin(t*.778),check=keys&&!near?clamp((scan-.419)*1.72,0,1):0;
  const glance=check*check*(3-2*check);
  const side=Math.sin(seed*1.831+t*.529);
  const friendly=studio?(p.studioMood??.704):near?.816:rider?.5:desk?a.smileBase*.717:a.smileBase;
  m.z=Motor.blend(m.z,clamp(friendly-.291*running+breathing+(talking?.103*Math.sin(t*2.31):0),.084,.941),4.86,dt);
  m.w=Motor.blend(m.w,(speech?.163+.718*a.diction.value.z+.154*Math.sin(4.1*t):studio?(p.studioBrow??.12):near?.365:.12)-running*.239+breathing*.83,6.24,dt);
  if(a.guest)GuestCast.expression?.(a);
  // Looking at a page, a monitor and the person in front of us call for
  // different fixation distances. The eyes shift ahead of the neck.
  const s=Math.floor(t*.946+seed+.18*Math.sin(t+seed));
  const drift=near||studio?.246:running?.436:reading?.25:1;
  const x=drift*.000803*Math.cos(s*2.02),y=drift*.000362*Math.sin(s*4.73);
  const line=(t*.477+seed)%1;
  const back=clamp((line-.843)*6.37,0,1);
  const text=reading?.00328*(line-.422-.857*back*back*(3-2*back)):0;
  const look=p?.studioFocus;
  const orient=look?.x??(-.0036*clamp(a.gaze||0,-.523,.523)-.0061*(p?.fixation||0)+.0023*(p?.tilt||0)+text);
  const elevation=look?.y??(talking?.00016:reading?-.00149:keys?-.00016-.00154*glance:relax?.00013:-.000117*running);
  a.focus.value.x=Motor.blend(a.focus.value.x,clamp(x+orient,-.0035,.0035),31,dt);
  a.focus.value.y=Motor.blend(a.focus.value.y,clamp(y+elevation,-.00196,.00157),29,dt);
  // Independent brow/cheek accents, exertion, convergence and lid tension.
  const u=a.manner.value;
  u.x=Motor.blend(u.x,.136*side+.074*Math.sin(seed)+.131*a.diction.value.z,4.2,dt);
  u.y=Motor.blend(u.y,running,running>u.y?3.4:1.54,dt);
  u.z=Motor.blend(u.z,reading?.00088:keys?.0005+.00037*glance:near||studio?.00047:.000236,13.7,dt);
  u.w=Motor.blend(u.w,.036+.076*running+.047*m.z+.022*Number(!!reading)-.021*m.w,7.4,dt)
 },
 shader(a,part,s){
  if(!part||!a.mood)return;
  Object.assign(s.uniforms,{expression:a.mood,manner:a.manner,diction:a.diction,frameOfFace:a.center,dimensions:a.shape,pupilShift:a.focus,eyeGain:a.eyeExposure});
  const athlete=a.fit==='lan'||a.fit==='kai';
  const head='uniform vec4 manner;uniform vec3 diction;uniform vec4 expression; uniform vec4 frameOfFace; uniform vec3 dimensions; uniform vec2 pupilShift;uniform float eyeGain; varying vec3 restPoint;\n';
  if(part==='hair')Salon.shader(a,s);
  if(part==='eyes')s.uniforms.irisTone={value:new T.Vector4(...FaceArt.tint[a.fit])};
  const attrs=part==='eyes'?'varying vec2 eyeView;':part==='lash'?'attribute vec3 lashRoot;':part==='face'?'attribute vec4 anatomy;varying vec4 regions;':part==='enamel'?'attribute float lowerTeeth;varying float lowerRow;varying vec3 enamelNormal;':'';
  s.vertexShader=head+attrs+'\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  restPoint=`+(part==='face'?'(position-frameOfFace.xyz)/frameOfFace.w;':'position-vec3(0.,.045,.063);')+`
  vec3 fp=restPoint;float ax=abs(fp.x);
  float sideSign=sign(fp.x);
  float blink=clamp(expression.x+.168*sideSign*expression.x*(1.-expression.x),0.,1.);
  float aperture=blink+manner.w*(1.-blink);
  float lidTravel=pupilShift.y*.395*(1.-blink);
  float liftSide=manner.x*sideSign;
  `+this.vertex[part]);
  if(part==='face'){
   s.uniforms.collarFit={value:athlete?0:1};
   s.vertexShader='uniform float collarFit;\n'+s.vertexShader
  }
  const extra=part==='eyes'?'uniform vec4 irisTone;varying vec2 eyeView;':part==='face'?'varying vec4 regions;':part==='enamel'?'varying float lowerRow;varying vec3 enamelNormal;':'';
  s.fragmentShader=head+extra+'\n'+s.fragmentShader.replace('#include <opaque_fragment>',this.shade[part]+'\n#include <opaque_fragment>')
 },
 vertex:{
  face:`
   regions=anatomy;
   float lift=expression.w+liftSide*.49;
   float smile=expression.z*(1.+.44*liftSide);
   float jaw=expression.y;
   float ready=smoothstep(-.012,.009,fp.z);
   float eyeZone=ready*(1.-smoothstep(.011,.02,abs(ax-dimensions.x)));
   float lid=(1.-smoothstep(.004,.013,abs(fp.y)))*eyeZone;
   float brow=(1.-smoothstep(.008,.021,abs(fp.y-.013)))*eyeZone;
   float nearLip=fp.y+dimensions.y;
   float mouth=ready*(1.-smoothstep(.022,.046,ax))*(1.-smoothstep(.011,.041,abs(nearLip)));
   float cheek=ready*(1.-smoothstep(.009,.034,abs(fp.y+.033)))*(1.-smoothstep(.014,.033,abs(ax-.038)));
   float corners=mouth*smoothstep(.004,.025,ax);
   vec3 shift=vec3(.0);
   float eyeArc=clamp((ax-dimensions.x)*75.,-1.,1.);
   float closed=-.00203+.00132*eyeArc*eyeArc+.00046*eyeArc;
   shift.y+=lid*(aperture*(closed-fp.y)*.989+lidTravel);
   shift.z+=.00155*lid*blink;
   shift.y+=.00245*brow*lift*(1.-blink)*(1.+.263*sign(fp.x));
   shift.y+=smile*(.00371*corners*(1.+.057*sideSign)+.00332*cheek+.00054*lid);
   float lowerEye=(1.-smoothstep(.0,.0069,abs(fp.y+.004)))*eyeZone;
   shift.y+=lowerEye*.00107*smile*(1.-blink);
   shift.z+=.000434*cheek*jaw;
   shift.y-=.000293*eyeZone*blink;
   shift.x+=smile*.001622*corners*sign(fp.x);
   shift.z+=.00134*smile*cheek-.00137*smile*corners;
   // Rotating the jaw hinge with the fitted skin weights separates the lips.
   float th=anatomy.x*(jaw*.078+smile*.0005);
   vec2 jawP=fp.yz+vec2(.018,.061);
   shift.yz+=mat2(cos(th),sin(th),-sin(th),cos(th))*jawP-jawP;
   float upperLip=anatomy.y*(1.-anatomy.x);
   float bow=1.-smoothstep(.0013,.0069,ax);
   shift.y+=upperLip*(jaw*.0019+smile*(.00079-.00052*bow));
   shift.y+=anatomy.y*(.00049*bow-.00027)*smile*(1.-jaw);
   shift.z+=upperLip*bow*(.00035+.00041*diction.y);
   shift.y-=nearLip*mouth*.315*(1.-jaw)*(1.-smoothstep(.002,.010,abs(nearLip)));
   shift.z+=anatomy.y*(.0012*sin(jaw*3.65)-.00065*smile);
   // Spread the corners for a wide vowel and purse the lips for a round one.
   shift.x+=corners*sign(fp.x)*(.0027*diction.x-.0038*diction.y);
   shift.z+=anatomy.y*(.0038*diction.y-.0011*diction.x);
   shift.y+=anatomy.y*clamp(nearLip*168.,-1.,1.)*.00083*diction.y;
   shift.y+=.00063*diction.z*cheek*(1.+.41*sign(fp.x));
   // Keep the lower edge of the head mesh under both collars.
   float collar=smoothstep(.049,.093,ax)*smoothstep(.128,.178,-fp.y)*collarFit;
   shift.x-=fp.x*.164*collar;shift.y-=collar*.017;
   transformed+=shift*frameOfFace.w;`,
  enamel:`
   restPoint=position;
   lowerRow=lowerTeeth;enamelNormal=normal;
   float a=lowerTeeth*(expression.y*.078+expression.z*.0005);
   vec2 p=position.yz+vec2(.018,.061);
   transformed.yz+=mat2(cos(a),sin(a),-sin(a),cos(a))*p-p;`,
  eyes:`
   float eyeArc=clamp((ax-dimensions.x)*75.,-1.,1.);
   transformed.y+=(-.002+.00132*eyeArc*eyeArc+.00046*eyeArc-fp.y)*aperture*.962+lidTravel;
   transformed.z-=.00413*blink;
   eyeView=normalize((-modelViewMatrix[3].xyz)*mat3(modelViewMatrix)).xy;`,
  get hair(){return Salon.vertex},
  brow:`
   float up=(1.-smoothstep(.011,.02,abs(ax-dimensions.x)))*(1.-smoothstep(.008,.021,abs(fp.y-.013)));
   transformed.y+=.00245*up*(expression.w+liftSide*.49)*(1.-blink)*(1.+.263*sign(fp.x));
   transformed.z+=.00027+.00054*up*expression.w;`,
  lash:`
   float arc=1.-smoothstep(.011,.02,abs(abs(lashRoot.x)-dimensions.x));
   float follow=arc*(1.-smoothstep(.004,.013,abs(lashRoot.y)))*smoothstep(-.012,.009,lashRoot.z);
   float tip=fp.y-lashRoot.y;
   float eyeArc=clamp((abs(lashRoot.x)-dimensions.x)*75.,-1.,1.);
   float closed=-.00203+.00132*eyeArc*eyeArc+.00046*eyeArc;
   transformed.y+=follow*(aperture*(closed-lashRoot.y)*.989+lidTravel+expression.z*.00054);
   transformed.y+=.00107*expression.z*(1.-blink)*follow*(1.-smoothstep(.0,.0069,abs(lashRoot.y+.004)))-.000293*blink*arc;
   transformed.y-=blink*tip*(tip>0.?1.727:.62);
   transformed.z+=blink*follow*.00228;
   transformed.z+=.00019;`
 },
 shade:{
  face:'',
  get hair(){return Salon.shade},
  enamel:`
   vec3 toothN=normalize(enamelNormal);
   float crown=clamp(dot(toothN,normalize(vec3(-.28,-.28,.924))),0.,1.);
   float depth=.52+.44*smoothstep(.006,.0192,restPoint.z);
   float corners=smoothstep(.003,.024,abs(restPoint.x));
   float key=.45+.74*crown;
   float light=smoothstep(.102,.566,expression.y);
   float gingiva=abs(restPoint.y+dimensions.y);
   float shade=(1.-.52*smoothstep(.00024,.00467,gingiva))*(1.-corners*.717)*(1.-lowerRow*.602);
   outgoingLight*=key*depth*shade*eyeGain*light;
   outgoingLight+=eyeGain*(vec3(.038,.009,.005)+vec3(.035,.029,.026)*pow(crown,24.)*shade*light);`,
  brow:'outgoingLight+=eyeGain*vec3(.016,.01,.008);',
  lash:'outgoingLight+=eyeGain*vec3(.006,.004,.004);',
  get eyes(){return SkinLight.eyes}
 }
};
