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
  a.focus={value:new T.Vector2(0,0)}
  a.eyeExposure={value:1};
 },
 frame(a,p,dt,rider=false){
  if(!a?.mood)return;
  const t=a.elapsed,seed=(a.seed||.419)+(rider?2.74:0);
  const m=a.mood.value;
  a.eyeExposure.value=a.field?a.brightness:lights==='night'?(p?.indoor?.73:.312):lights==='gold'?.809:1;
  const phase=(t+Math.sin(.764*t+seed)*.24+1.379*seed+5.2)%(3.431+.691*Math.sin(seed));
  const blink=clamp(phase<.075?phase/.075:1-(phase-.075)/.123,0,1);
  m.x=blink*blink*(3-2*blink);
  const talking=p?.inTalk,near=talking||p?.glance||a.waving;
  if(a.note!==p?.speech){a.note=p?.speech;a.talk=0}
  a.talk+=dt;
  const speech=p?.speech&&a.talk<p.speech.time&&(talking||rider);
  const lilt=.43+.29*Math.sin(23.71*t+seed)+.24*Math.sin(16.57*t+seed*.81)+.12*Math.cos(6.21*t);
  const stop=clamp(.84+Math.sin(t*4.23)*.69,0,1);
  m.y=Motor.blend(m.y,speech?clamp(lilt*stop,0,1):0,26,dt);
  if(a.teeth)a.teeth.visible=!a.simple&&(talking||rider||m.y>.093);
  m.z=Motor.blend(m.z,near?.794+.126*Math.sin(t*2.25):rider?.45:a.fit==='lan'?.564:a.fit==='kai'?.372:.226,4.9,dt);
  m.w=Motor.blend(m.w,(speech?.65+.37*Math.sin(5.23*t):near?.43:.13),6.24,dt);
  const s=Math.floor(t*1.16+seed);
  const x=.00073*Math.cos(s*2.02),y=.00038*Math.sin(s*4.73);
  a.focus.value.x=Motor.blend(a.focus.value.x,x,24,dt);
  a.focus.value.y=Motor.blend(a.focus.value.y,y+(talking?.00068:0),24,dt)
 },
 shader(a,part,s){
  if(!part||!a.mood)return;
  Object.assign(s.uniforms,{expression:a.mood,frameOfFace:a.center,dimensions:a.shape,pupilShift:a.focus,eyeGain:a.eyeExposure});
  const athlete=a.fit==='lan'||a.fit==='kai';
  const head='uniform vec4 expression; uniform vec4 frameOfFace; uniform vec3 dimensions; uniform vec2 pupilShift;uniform float eyeGain; varying vec3 restPoint;\n';
  const attrs=part==='face'?'attribute vec4 anatomy;varying vec4 regions;':part==='enamel'?'attribute float lowerTeeth;varying float lowerRow;':'';
  s.vertexShader=head+attrs+'\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  restPoint=`+(part==='face'?'(position-frameOfFace.xyz)/frameOfFace.w;':'position-vec3(0.,.045,.063);')+`
  vec3 fp=restPoint;float ax=abs(fp.x);
  float blink=expression.x;
  `+this.vertex[part]);
  if(athlete&&part==='face')s.vertexShader=s.vertexShader.replace('float collar=smoothstep','float collar=0.*smoothstep');
  const extra=part==='face'?'varying vec4 regions;':part==='enamel'?'varying float lowerRow;':'';
  s.fragmentShader=head+extra+'\n'+s.fragmentShader.replace('#include <opaque_fragment>',this.shade[part]+(athlete&&part==='face'?this.sport:'')+'\n#include <opaque_fragment>')
 },
 sport:`
   float cheekBloom=1.-smoothstep(.009,.031,length(vec2(fx-.043,restPoint.y+.031)));
   float spin=1.-smoothstep(.004,.014,abs(restPoint.y+.012));
   float high=spin*(1.-smoothstep(.006,.02,abs(fx-dimensions.x)));
   outgoingLight+=vec3(.021,.014,.012)*high*eyeGain*mask;
   outgoingLight*=1.+vec3(.043,-.017,-.022)*cheekBloom*mask;
   outgoingLight*=mix(vec3(1.),vec3(1.055,.849,.88),rim);`,
 vertex:{
  face:`
   regions=anatomy;
   float lift=expression.w;
   float smile=expression.z;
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
   shift.y+=lid*blink*(-.00138-fp.y)*.989;
   shift.z+=.00155*lid*blink;
   shift.y+=.00245*brow*lift*(1.-blink);
   shift.y+=smile*(.00653*corners+.00245*cheek+.00055*lid);
   shift.x+=smile*.00164*corners*sign(fp.x);
   shift.z+=.00122*smile*cheek;
   // Rotating the jaw hinge with the fitted skin weights separates the lips.
   float th=anatomy.x*(jaw*.078+smile*.0005);
   vec2 jawP=fp.yz+vec2(.018,.061);
   shift.yz+=mat2(cos(th),sin(th),-sin(th),cos(th))*jawP-jawP;
   float upperLip=anatomy.y*(1.-anatomy.x);
   shift.y+=upperLip*(jaw*.0019+smile*.0008);
   shift.y-=nearLip*mouth*.266*(1.-jaw)*(1.-smoothstep(.002,.010,abs(nearLip)));
   shift.z+=anatomy.y*(.0012*sin(jaw*3.65)-.00065*smile);
   // Keep the lower edge of the head mesh under both collars.
   float collar=smoothstep(.049,.093,ax)*smoothstep(.128,.178,-fp.y);
   shift.x-=fp.x*.164*collar;shift.y-=collar*.017;
   transformed+=shift*frameOfFace.w;`,
  enamel:`
   restPoint=position;
   lowerRow=lowerTeeth;
   float a=lowerTeeth*(expression.y*.078+expression.z*.0005);
   vec2 p=position.yz+vec2(.018,.061);
   transformed.yz+=mat2(cos(a),sin(a),-sin(a),cos(a))*p-p;`,
  eyes:`
   transformed.y+=(-.00133-fp.y)*blink*.962;
   transformed.z-=.00413*blink;`,
  hair:'',
  brow:`
   float inner=1.-smoothstep(.014,.052,ax);
   transformed.y+=.00513*inner+.00176*expression.w-.0012*blink;
   transformed.z+=inner*.00241+expression.w*.00117+.00047;`,
  lash:`
   transformed.y-=fp.y*.152;
   transformed.y+=(-.00131-fp.y*.82)*blink;
   transformed.z-=.00153+.00119*blink;`
 },
 shade:{
  face:`
   float fx=abs(restPoint.x);
   float fy=restPoint.y+dimensions.y;
   float mask=smoothstep(.007,.02,restPoint.z);
   float line=(1.-smoothstep(.00083,.00201+.00141*expression.y,abs(fy)))*(1.-smoothstep(.011,.024,fx))*mask;
   float reds=smoothstep(.308,.67,(outgoingLight.r-outgoingLight.g)/(outgoingLight.r+.001));
   float justLip=(1.-smoothstep(.0025,.008,abs(fy)))*(1.-smoothstep(.019,.027,fx))*mask;
   float hot=reds*smoothstep(.17,.62,outgoingLight.r)*justLip;
   float seam=(1.-smoothstep(.00063,.00211,abs(fy)))*(1.-smoothstep(.015,.023,fx))*mask;
   float rim=regions.y*(1.-smoothstep(.006,.013,abs(fy)));
   vec3 tint=mix(vec3(.474,.154,.138),vec3(.271,.051,.047),smoothstep(.0001,.006,fy));
   float exposure=clamp(dot(outgoingLight,vec3(.65,.32,.035))*1.46,.13,1.32);
   outgoingLight=mix(outgoingLight,tint*exposure,(.46*rim+.34*hot)*(1.-seam));
   outgoingLight*=1.-.635*seam;
   float blush=(1.-smoothstep(.008,.026,length(vec2((fx-.04)*.864,restPoint.y+.028))))*mask;
   outgoingLight*=mix(vec3(1.),vec3(1.034,.914,.89),blush*(.36+.64*expression.z));
   outgoingLight*=1.-(.084+.562*expression.y)*line;
   // The back of the lips and the palate use a separate UV island.
   if(vMapUv.x<.2835&&vMapUv.y<.14068){
    outgoingLight=vec3(.042,.006,.006)*eyeGain*(.315+.59*smoothstep(.0,.024,restPoint.z));
   }
   float temple=smoothstep(.045,.089,fx)*smoothstep(.0,.072,restPoint.y);
   float rimLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight*=1.-temple*.135;
   outgoingLight+=rimLight*vec3(.049,.022,.015)*eyeGain;
   // Low-intensity bounce on the face. Local masks keep the collar,
   // teeth and tear line separate from the skin response.
   float closeFace=(1.-smoothstep(2.15,4.28,length(vViewPosition)))*(1.-smoothstep(.117,.192,length(restPoint)));
   if(closeFace>.001){
    float cheek=1.-smoothstep(.014,.043,length(vec2(fx-.042,restPoint.y+.032)));
    float nose=(1.-smoothstep(.005,.022,fx))*(1.-smoothstep(.006,.028,abs(restPoint.y+.032)));
    float cup=length(vec2((fx-dimensions.x)*.74,restPoint.y-.0021));
    float orbit=(1.-smoothstep(.006,.017,cup))*mask;
    float ear=smoothstep(.068,.084,fx)*(1.-smoothstep(.018,.063,abs(restPoint.y+.011)));
    vec3 fillDir=normalize(vec3(-.462,.397,.796));
    float wrap=max(0.,dot(normal,fillDir)*.63+.37);
    float glint=pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+fillDir))),34.);
    vec3 bounced=diffuseColor.rgb*(.047+.137*wrap)*vec3(1.,.972,.949);
    bounced+=vec3(.036,.029,.025)*glint*(.39+cheek*.72+nose*.65);
    bounced+=vec3(.043,.011,.006)*ear*(.36+rimLight);
    outgoingLight+=bounced*closeFace*(1.-.84*seam)*eyeGain;
    outgoingLight*=1.-.108*orbit*closeFace;
   }`,
  hair:`
   float gloss=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.3);
   float striations=.76+.24*sin(581.*vMapUv.x+11.*vMapUv.y);
   outgoingLight+=vec3(.032,.024,.02)*gloss*striations*eyeGain;`,
  enamel:`
   float depth=.65+.29*smoothstep(.004,.014,restPoint.z);
   float corners=smoothstep(.003,.022,abs(restPoint.x));
   outgoingLight*=depth*(1.-corners*.71)*(1.-lowerRow*.596)*smoothstep(.117,.64,expression.y)*eyeGain;
   outgoingLight+=vec3(.033,.008,.005)*eyeGain;`,
  brow:'outgoingLight+=eyeGain*vec3(.065,.034,.021);',
  lash:'outgoingLight+=eyeGain*vec3(.063,.039,.028);',
  eyes:`
   vec2 viewShift=pupilShift+vec2(0.,.00021);
   vec2 ep=restPoint.xy-vec2(sign(restPoint.x)*dimensions.x,0.)-viewShift;
   float radius=length(ep);
   float aa=clamp(fwidth(radius)*.6,.00024,.0026);
   float iris=1.-smoothstep(.00621-aa,.00621+aa,radius);
   float black=1.-smoothstep(.00317-aa,.00317+aa,radius);
   float edge=1.-smoothstep(.00436,.00593,radius);
   float shine=1.-smoothstep(.00032,.00108+.332*aa,length(ep-vec2(-.00186,.00227)));
   float bounce=1.-smoothstep(.00034,.0016+.29*aa,length(ep-vec2(.00241,-.00276)));
   float lightLevel=clamp(dot(outgoingLight,vec3(.29,.57,.14)),.18,.68);
   float sclera=mix(.286,.441,lightLevel)*(1.-.48*smoothstep(.003,.013,radius));
   float fleck=sin(atan(ep.y,ep.x+.000001)*42.19+.25*cos(2600.*radius));
   float fiber=1.+.245*fleck*(1.-smoothstep(.00014,.00077,aa));
   vec3 brown=vec3(.099,.042,.019)*dimensions.z*(.815-.491*clamp(ep.y*163.,-1.,1.))*edge*fiber;
   vec3 colorI=mix(brown,vec3(.005,.003,.003),black)+.008;
   outgoingLight=mix(sclera*vec3(1.,.903,.832),colorI,iris);
   outgoingLight*=1.-.526*smoothstep(-.00051,.0061,ep.y);
   outgoingLight+=vec3(.91,.96,1.)*(shine*.55+bounce*.073)*(1.-expression.x);outgoingLight*=eyeGain;`
 }
};
