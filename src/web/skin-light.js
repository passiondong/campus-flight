'use strict';
// Near-field facial surfaces. The same soft key and reflection appear in the
// cornea, at the wet eyelid edge and on the lower lip. All colours are linear.
const SkinLight={
 noise:null,
 pores(){
  if(this.noise)return this.noise;
  const n=256,data=new Uint8Array(n*n*4);let seed=7719;
  const rnd=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  for(let i=0;i<data.length;i+=4){
   data[i]=255*rnd();data[i+1]=255*rnd();data[i+2]=255*rnd();data[i+3]=255;
  }
  const t=this.noise=new T.DataTexture(data,n,n,T.RGBAFormat);
  t.name='Complexion · grain';t.wrapT=t.wrapS=T.RepeatWrapping;
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
 },
 apply(a,s){
  const tint=FaceArt.makeup[a.fit];
  const seam=a.fit==='lan'?[.671,.361,.238,1.453]:a.fit==='kai'?[.572,.278,.172,1.557]:[0,0,0,0];
  Object.assign(s.uniforms,{undertone:{value:new T.Vector4(...tint)},neckTone:{value:new T.Vector4(...seam)},grainMap:{value:this.pores()}});
  s.vertexShader='attribute vec3 lidColor;attribute float occlusionHair;varying float fringeAO;varying vec2 shutLid;varying vec3 eyelid;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\neyelid=lidColor;fringeAO=occlusionHair;').replace('transformed+=shift*frameOfFace.w;','transformed+=shift*frameOfFace.w;shutLid=restPoint.xy+shift.xy;');
  s.fragmentShader='varying float fringeAO;varying vec2 shutLid;varying vec3 eyelid;uniform vec4 undertone;uniform vec4 neckTone;uniform sampler2D grainMap;\n'+s.fragmentShader
   .replace('#include <map_fragment>',`
     #include <map_fragment>
     float upperHead=smoothstep(neckTone.w+.0115,neckTone.w+.059,hem);
     diffuseColor.rgb=mix(neckTone.rgb,diffuseColor.rgb,upperHead);
     vec2 skinUV=restPoint.xy+restPoint.z*vec2(.42,-.235);
     float closeFace=(1.-smoothstep(1.44,3.23,length(vViewPosition)))*(1.-smoothstep(.139,.201,length(restPoint)));
     float fx=abs(restPoint.x);
     float fy=restPoint.y+dimensions.y;
     float forwardSkin=smoothstep(.006,.022,restPoint.z);
     float fresh=undertone.w;
     float wet=regions.y*(1.-smoothstep(.007,.014,abs(fy)))*forwardSkin;
     vec3 grain=texture2D(grainMap,skinUV*10.7).rgb-.5;
     vec3 tone=texture2D(grainMap,skinUV*2.03).rgb-.5;
     float surfaceDetail=(grain.x*.065+tone.x*.034)*upperHead*closeFace;
     diffuseColor.rgb*=1.+surfaceDetail;
     diffuseColor.rgb*=vec3(1.)+vec3(.034,-.012,-.023)*(tone.y+.53*grain.z)*upperHead*closeFace;
     float blush=(1.-smoothstep(.007,.028,length(vec2((fx-.042)*.82,restPoint.y+.028))))*forwardSkin;
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.063,.855,.849),blush*(.182+.46*fresh+.33*expression.z+.247*manner.y));
     diffuseColor.rgb*=1.-(eyelid.x*.36+eyelid.y*.082+eyelid.z*.122)*(.66+.46*fresh)*(1.-expression.x*.35);
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(.646+surfaceDetail*.65-wet*(.094+.098*fresh),.41,.72);
   `).replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     // Fine skin relief fades out once the pore sample is sub-pixel.
     float micro=1.-smoothstep(.00019,.00081,fwidth(restPoint.x)+fwidth(restPoint.y));
     normal=normalize(normal+vec3(grain.z,tone.x*.41+grain.x,grain.y)*micro*closeFace*.042);
   `).replace('#include <opaque_fragment>',this.face+'\n#include <opaque_fragment>');
  Complexion.shader(a,s);
 },
 face:`
   vec3 viewUnit=normalize(vViewPosition);
   float edgeLight=pow(1.-clamp(dot(normal,viewUnit),0.,1.),3.3);
   vec3 neckLight=outgoingLight+diffuseColor.rgb*(vec3(.072,.037,.027)+vec3(.03,.02,0.)*insideLight)+edgeLight*vec3(.036,.021,.012);
   float top=smoothstep(-.0013,.0033,fy);
   float seam=(1.-smoothstep(.00016,.00168,abs(fy)))*(1.-smoothstep(.011,.024,fx))*forwardSkin;
   float midTone=clamp(dot(outgoingLight,vec3(.62,.32,.06))*1.59,.075,1.31);
   float mouthWidth=1.-smoothstep(.018,.028,fx);
   vec3 lip=undertone.rgb*(1.-.287*top)*midTone;
   float warm=smoothstep(.228,.58,(outgoingLight.r-outgoingLight.g)/(outgoingLight.r+.001));
   float lipArea=max(wet,.48*warm*(1.-smoothstep(.004,.009,abs(fy)))*mouthWidth*forwardSkin);
   outgoingLight=mix(outgoingLight,lip,lipArea*(.216+.549*fresh));
   outgoingLight*=1.-(.53+.23*expression.y)*seam;
   float temple=smoothstep(.042,.084,fx)*smoothstep(.0,.058,restPoint.y);
   outgoingLight*=1.-temple*.113;
   float cheek=1.-smoothstep(.012,.033,length(vec2(fx-.044,restPoint.y+.023)));
   float nose=(1.-smoothstep(.005,.022,fx))*(1.-smoothstep(.006,.028,abs(restPoint.y+.032)));
   float ear=smoothstep(.067,.081,fx)*(1.-smoothstep(.018,.07,abs(restPoint.y+.013)));
   vec3 fillDir=normalize(vec3(-.452,.43,.77));
   float wrap=max(0.,dot(normal,fillDir)*.613+.387);
   float halfLambert=max(0.,dot(normal,normalize(viewUnit+fillDir)));
   float glint=pow(halfLambert,32.);
   vec3 bounced=diffuseColor.rgb*(.052+.151*wrap)*vec3(1.,.962,.952);
   bounced+=vec3(.027,.023,.021)*glint*(.33+cheek*.52+nose*.563);
   float gloss=pow(halfLambert,83.)+pow(max(0.,dot(normal,normalize(viewUnit+vec3(.12,.395,.78)))),77.)*.75;
   float lipShine=(wet*gloss*(1.-top)*(.47+.53*mouthWidth)+eyelid.y*.36*glint)*(.061+.091*fresh);
   bounced+=vec3(.959,.863,.887)*lipShine*(.91+grain.z*.392);
   bounced+=vec3(.058,.008,.004)*ear*(.33+edgeLight);
   float bow=exp(-pow(abs((fx-.0059)*207.),2.));
   float lipRidge=(1.-smoothstep(.00031,.00174,abs(fy-.0053-.00142*bow)))*wet;
   float lowerLip=(1.-smoothstep(.001,.0054,abs(fy+.00426)))*wet*mouthWidth;
   bounced+=vec3(1.,.786,.73)*(.014*lipRidge+.0145*lowerLip)*(.54+.44*fresh+.42*grain.y);
   outgoingLight+=eyeGain*(bounced*(.38+.62*closeFace)*(1.-.93*seam)+edgeLight*vec3(.046,.024,.017));
   outgoingLight*=1.-.078*eyelid.x*closeFace;
   float uLid=(fx-dimensions.x)*64.4;
   float chord=sqrt(max(.0,1.-uLid*uLid));
   float fold=restPoint.y-.00168*uLid-.0081*chord+.00113-.0011*fresh;
   float under=restPoint.y-.0017*uLid+.0067*chord+.00196;
   float reach=(1.-smoothstep(.57,1.14,abs(uLid)))*smoothstep(-.001,.007,restPoint.z)*closeFace;
   float soft=min(.0026,fwidth(restPoint.y));
   float crease=1.-smoothstep(.00012,.00077+soft,abs(fold));
   float roll=1.-smoothstep(.00011,.00167+soft,abs(fold+.00137));
   float bag=1.-smoothstep(.00012,.00132+soft,abs(under+.00147));
   float liner=1.-smoothstep(.00011,.00212+soft,abs(under-.00049));
   float depthFold=reach*(1.-smoothstep(.07,.84,expression.x));
   outgoingLight*=1.+depthFold*(.129*roll-.174*crease+.133*liner-.059*bag);
   outgoingLight+=vec3(.011,.007,.005)*depthFold*liner;
   float eyeFloor=reach*(1.-smoothstep(.0034,.0142,abs(under+.00237)));
   outgoingLight+=eyeFloor*diffuseColor.rgb*vec3(.053,.076,.087);
   float inner=reach*smoothstep(.34,1.,-uLid);
   outgoingLight+=vec3(.022,.014,.012)*inner*glint;
   float eyelidX=(abs(shutLid.x)-dimensions.x)*75.;
   float lineY=shutLid.y+.002327-.00132*eyelidX*eyelidX-.00046*eyelidX-expression.z*.00052;
   float aperture=(1.-smoothstep(.63,1.042,abs(eyelidX)))*smoothstep(.694,1.,expression.x)*smoothstep(-.002,.004,restPoint.z);
   float closedLash=1.-smoothstep(.00021,.00084+min(.0017,fwidth(lineY)),abs(lineY));
   outgoingLight*=1.-aperture*closedLash*(.743+.11*fresh);
   if(vMapUv.x<.2835&&vMapUv.y<.14068)outgoingLight=vec3(.042,.006,.006)*eyeGain*(.315+.59*smoothstep(.0,.024,restPoint.z));
   outgoingLight=mix(neckLight,outgoingLight,upperHead);
   outgoingLight*=1.-vec3(.388,.453,.473)*fringeAO;
   float hollow=smoothstep(.066,.092,-restPoint.y)*(1.-smoothstep(.101,.183,-restPoint.y));
   hollow*=(1.-smoothstep(.023,.064,fx))*smoothstep(-.096,-.012,restPoint.z);
   outgoingLight*=1.-hollow*upperHead*vec3(.198,.23,.261);`,
 eyes:`
   // A curved cornea reflects a soft key, a small pin light and light
   // from below. View motion moves these independently of pupil travel.
   float eyeSide=sign(restPoint.x);
   vec2 center=vec2(eyeSide*(dimensions.x-manner.z),irisTone.w);
   float lidArc=clamp((abs(restPoint.x)-dimensions.x)*75.,-1.,1.);
   float lidAt=-.002+.00132*lidArc*lidArc+.00046*lidArc;
   float blink=clamp(expression.x+.168*eyeSide*expression.x*(1.-expression.x),0.,1.);
   float opening=blink+manner.w*(1.-blink);
   vec2 q=vec2(restPoint.x,mix(restPoint.y,lidAt,opening*.962))-center;
   q.y+=pupilShift.y*.395*(1.-blink)-.00047*blink;
   vec2 ep=q-pupilShift;
   float r=length(ep);
   float aa=clamp(fwidth(r)*.571,.000073,.00241);
   float haze=1.-smoothstep(.000192,.00128,aa);
   float iris=1.-smoothstep(.00631-aa,.00674+aa,r);
   float pupilSize=.00381-.000736*eyeGain-.000127*expression.w;
   float pupil=1.-smoothstep(pupilSize-aa,pupilSize+aa,r);
   float theta=atan(ep.y,ep.x+.0000003)+.23*eyeSide;
   float ridge=smoothstep(.00297,.00446,r)*(1.-smoothstep(.00483,.00627,r));
   float spray=sin(23.*theta+cos(1940.*r));
   float filaments=.216*sin(47.*theta+1.51*spray+cos(1538.*r))+.174*sin(theta*87.-cos(1270.*r));
   float grain=.081*sin(theta*143.+sin(theta*57.)*1.4+.9*sin(r*1864.));
   float aureole=exp(-pow(abs((r-.00393-.00019*spray)*1837.),2.));
   vec3 radial=irisTone.rgb*(.179+ridge*(1.125+(filaments+grain)*haze));
   radial+=aureole*vec3(.043,.018,.0046);
   radial*=1.-.422*clamp(ep.y*121.,-1.,1.);
   vec3 pupilColor=mix(radial,vec3(.0025,.0016,.002),pupil);
   float outer=(abs(restPoint.x)-dimensions.x)*71.;
   float edge=smoothstep(.0048,.0147,length(q));
   float shadow=smoothstep(-.002,.0058,q.y-.0013*outer);
   float brightness=clamp(dot(outgoingLight,vec3(.29,.57,.14)),.192,.745);
   vec3 sclera=(.321+.429*brightness)*mix(vec3(.994,.965,.934),vec3(.52,.31,.274),edge);
   float corner=smoothstep(.00929,.0132,-outer*.0141-q.y*.247);
   float limbus=1.-smoothstep(.00009,.00126+aa,abs(r-.00639));
   sclera=mix(sclera,vec3(.301,.096,.075),corner);
   vec3 bulb=mix(sclera,pupilColor,iris)*(1.-.66*shadow)*(1.-.31*limbus);
   vec2 cornea=ep+pupilShift*.36-eyeView*.0049;
   vec2 key=cornea-vec2(-.00216,.00174);
   vec2 box=abs(key*mat2(.93,-.36,.36,.93))*vec2(.84,1.25);
   float shine=1.-smoothstep(.000408,.000994+.51*aa,max(box.x,box.y)+.164*length(box));
   float second=1.-smoothstep(.00012,.000532+.19*aa,length(cornea-vec2(-.00085,.00219)));
   float bounce=1.-smoothstep(.00008,.00144+.23*aa,length((cornea-vec2(.00274,-.00257))*vec2(.71,1.4)));
   float skyline=smoothstep(.00028,.00117,cornea.y+cornea.x*.26)*(1.-smoothstep(.00494,.00686,r));
   float lower=q.y+.00433-.00275*outer*outer-outer*.00122;
   float water=(1.-smoothstep(.00015,.000532+aa,abs(lower)))*(1.-smoothstep(.76,1.,abs(outer)));
   vec3 coating=vec3(.752,.895,1.)*(shine*.948+second*.618+bounce*.084+skyline*.031+water*.098+.0018);
   coating+=vec3(.013,.007,.005)*aureole*haze;
   outgoingLight=(bulb+coating*(1.-blink))*eyeGain;`

};
