'use strict';
// Compact athletic rig. Body, uniforms and footwear are generated in local metres.
// The posing code writes bone frames to one RGBA32F row per person. Each draw
// shares a mesh, its jersey atlas and its material with a whole group of people.
const TeamMesh=(()=>{
 const PI=Math.PI,TAU=2*PI,{sin,cos,sqrt,max,min,abs}=Math;
 const sat=x=>max(0,min(1,x)),mix=(a,b,x)=>a+(b-a)*x;
 const C={skin:0,top:1,shorts:2,sock:3,shoe:4,trim:5,sole:6,hair:7,eye:8,face:9,ink:10,cuff:11,belt:12,patch:13,sleeve:14,shade:15};
 // Pelvis, trunk, neck, head. On each side: thigh, lower leg, foot,
 // upper arm, forearm, palm. The last two frames orient hats and equipment.
 const L=[1,.567,1,1,.474,.476,1,.343,.297,.194,.474,.476,1,.343,.297,.194,1,1];
 const stride=96;
 const ZERO=new T.Color(0xffffff);
 let atlas,patterns,headData=new Map();
 function clothAtlas(){
  if(atlas)return;
  const c=document.createElement('canvas');c.width=c.height=2048;
  patterns=c.getContext('2d');
  const a=patterns;
  a.fillStyle='white';a.fillRect(0,0,2048,2048);
  // The head islands are already cropped CC0 game assets.
  if(typeof Portraits!=='undefined'&&Portraits.ready){
   for(const [i,key] of ['jay','lin'].entries()){
    const resource=Portraits.materials.get(key+'-skin')?.map;
    if(resource?.image)FleetArt.blit(a,resource.image,512*i,0,512,1024)
   }
   for(const [k,id] of ['eye-brown','eyebrow001','eyebrow007','lash'].entries()){
    const b=Portraits.materials.get(id)?.map;
    if(b?.image){
     a.fillStyle=k?'#4e3427':'#ebe6d9';a.fillRect(1024+k*256,0,256,256);
     FleetArt.blit(a,b.image,1024+k*256,0,256,256)
    }
   }
  }
  atlas=new T.CanvasTexture(c);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4;
  atlas.name='Court / cloth, ink and faces'
 }
 let printKey='';
 function printJerseys(list,key){
  clothAtlas();
  if(key===printKey)return;
  printKey=key;
  for(const [j,item] of list.slice(0,16).entries()){
   const {base,ink,trim,num,club,tag}=item;
   const a=patterns;a.save();a.translate((j%4)*512,1024+Math.floor(j/4)*256);
   a.fillStyle=base;a.fillRect(0,0,512,256);
   for(let k=0;k<2;k++){
    a.save();a.translate(128+k*256,0);
    // Four columns of print stay well away from the armholes.
    a.fillStyle=trim;
    for(let sign of [-1,1])a.fillRect(sign*107-3,0,6,256);
    a.fillStyle=ink;a.textBaseline='middle';a.textAlign='center';
    a.lineJoin='round';
    const text=(t,y,h,w,border=false)=>{
     a.font='900 '+h+'px "Arial Black","Arial","Microsoft YaHei",sans-serif';
     if(border){a.lineWidth=5;a.strokeStyle=trim;a.strokeText(t,0,y,w)}
     a.fillText(t,0,y,w)
    };
    if(k){
     text(tag||club,58,27,130);
     text(String(num),127,113,120,true);
     a.fillRect(-19,20,38,4)
    }else{
     text(club,88,29,139);
     text(String(num),145,78,85,true);
     a.fillStyle=trim;a.beginPath();a.arc(53,54,7,0,TAU);a.fill();
     a.fillRect(-61,48,15,4);a.fillRect(-55,55,9,3);
     a.fillStyle=ink;a.fillRect(-58,207,23,7)
    }
    a.restore()
   }
   // Flat cloth has a subtle small diamond weave and larger stretch folds.
   for(let j=1;j<256;j+=3){a.fillStyle=j%2?'#ffffff08':'#00000008';a.fillRect(0,j,512,1)}
   a.restore()
  }
  atlas.needsUpdate=true
 }
 function skinMaterial(depth=false,lit=true){
  const mat=depth?new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}):lit?
    new T.MeshStandardMaterial({roughness:.78,envMapIntensity:.32}):new T.MeshLambertMaterial();
  mat.name=(depth?'Contact':'People')+' / moving joints';
  mat.side=T.FrontSide;
  const uniforms={boneSheet:{value:null},kitSheet:{value:atlas}};
  mat.userData.uniforms=uniforms;
  mat.customProgramCacheKey=()=>depth?'teamDepth3':lit?'teamCloth3':'teamFar3';
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms);
   s.vertexShader=`
    uniform highp sampler2D boneSheet;
    attribute vec4 part;
    attribute vec3 seam;
    attribute float lineID;
    varying vec3 teamTint;
    varying vec4 teamUV;
    varying vec2 teamHit;
    vec4 teamFetch(float a){
     return texture2D(boneSheet,vec2((a+.5)/96.,lineID));
    }
    mat3 teamFrame(float i,out vec3 origin){
     vec4 x=teamFetch(i*3.),y=teamFetch(i*3.+1.),z=teamFetch(i*3.+2.);
     origin=vec3(x.w,y.w,z.w);return mat3(x.xyz,y.xyz,z.xyz);
    }
   `+s.vertexShader;
   s.vertexShader=s.vertexShader.replace('void main() {',`
    void main() {
      vec3 base,other;
      mat3 f=teamFrame(part.x,base);
      vec3 pt=f*position+base;
      vec3 dir=f*normal;
      if(seam.z>.001){
       mat3 g=teamFrame(seam.x,other);
       vec3 v=vec3(position.x,position.y+seam.y,position.z);
       pt=mix(pt,g*v+other,seam.z);
       dir=mix(dir,g*normal,seam.z);
      }
      vec4 rgba=teamFetch(60.+part.y);
      vec4 row=teamFetch(76.);
      if(part.x==3.){
       vec3 v=pt-base;
       pt+=vec3(v.x,0.,v.z)*(.049*(row.w-1.42));
       if(part.y==7.){
        float tuft=smoothstep(.066,.171,position.y);
        pt+=f*vec3(position.x*tuft*.031*row.w,tuft*(.008*row.w-.004),position.z*tuft*.039*row.w);
       }
      }
      vec2 address=uv;
      if(part.w>1.5){
       float kit=max(row.x,0.);
       address=(uv*vec2(512.,-256.)+vec2(mod(kit,4.)*512.,1024.-floor(kit/4.)*256.))/2048.;
      }
      teamTint=rgba.xyz*part.z;
      teamUV=vec4(address,part.w,part.w>1.5?step(0.,row.x):part.w);
      teamHit=vec2(row.y*step(1.5,part.w),row.z);
    `).replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(dir);')
    .replace('#include <begin_vertex>','vec3 transformed=pt;');
   if(!depth)s.fragmentShader=`uniform sampler2D kitSheet;
     varying vec3 teamTint;varying vec4 teamUV;varying vec2 teamHit;\n`+s.fragmentShader
    .replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 dye=teamTint;
     if(teamUV.w>.5)dye*=texture2D(kitSheet,teamUV.xy).rgb;
     if(teamHit.x>.001){
      vec2 c=fract(teamUV.xy*vec2(8.,8.))-.5;
      c-=vec2(.029,.045);
      float m=sin(54.*c.x+4.*cos(c.y*40.))*cos(c.y*58.);
      float stain=1.-smoothstep(.038,.153,length(c*vec2(1.03,.784))+.039*m);
      stain+=.71*(1.-smoothstep(.008,.036,length((c+vec2(.027,.141))*vec2(1.,.43))+.006*m));
      stain+=1.-smoothstep(.012,.041,length(c+vec2(.118,.141)));
      dye=mix(dye,vec3(.218,.006,.013),min(.963,1.48*teamHit.x)*min(1.,stain));
     }
     diffuseColor.rgb*=dye;
    `).replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*teamHit.y;\n#include <opaque_fragment>')
  };
  return mat
 }
 class Tailor{
  constructor(lod,feminine=false){
   this.lod=lod;this.rich=lod===0;this.near=lod<2;this.female=feminine;
   this.a=[];this.i=[];this.parts=[];this.seams=[];this.uv=[];this.normals=[];
   this.n=lod===0?16:lod===1?9:6;this.smooth=[];
   this.j=0
  }
  point(b,c,x,y,z,ao=1,u=0,v=0,kind=0,other=0,shift=0,weight=0){
   this.a.push(x,y,z);this.parts.push(b,c,ao,kind);this.uv.push(u,v);
   this.seams.push(other,shift,weight);return this.j++
  }
  // Rings in a frame whose +Y runs along a segment. The +Z face is forward.
  sweep(b,c,rows,n=this.n,opts={}){
   const r=this.j;
   const shape=opts.shape||1,shift=opts.shift||0;
   const power=(a,m)=>Math.sign(a)*Math.pow(abs(a),m);
   for(let j=0;j<rows.length;j++){
    const [y,rx,rz,oz=0,ox=0,light=1]=rows[j];
    const seam=opts.blend?opts.blend(y):null;
    for(let i=0;i<=n;i++){
     let a=(i/n-.25)*TAU+shift,cx=sin(a),cz=cos(a);
     let x=ox+rx*power(cx,shape),z=oz+rz*power(cz,shape),Y=y;
     let oc=light;
     if(opts.cut){const m=opts.cut(x,Y,z,cx,cz,i,j);x=m[0];Y=m[1];z=m[2];oc*=m[3]??1}
     this.point(b,c,x,Y,z,oc,i/n,1-sat((y+.045)/.632),opts.print?2:0,...(seam||[]));
     let id=r+j*(n+1)+i,h=id+n+1;
     if(i<n&&j<rows.length-1)this.i.push(id,id+1,h,id+1,h+1,h)
    }
    this.smooth.push([r+j*(n+1),n])
   }
   if(!opts.open)for(let i=1;i<n-1;i++){
    const q=r+(rows.length-1)*(n+1);
    this.i.push(r,r+i+1,r+i,q,q+i,q+i+1)
   }
  }
  blob(b,c,x,y,z,w,h,d,n=this.n,amount=1){
   const rows=[];
   for(let j=0,k=this.rich?8:this.near?5:3;j<=k;j++){
    let a=PI*(j/k-.5),t=max(.005,cos(a));
    rows.push([y+sin(a)*h,w*t,d*t,z,x,amount*(.88+.12*sin(a))])
   }
   this.sweep(b,c,rows,n)
  }
  weld(){
   const geo=new T.BufferGeometry(),attr=(key,a,n)=>geo.setAttribute(key,new T.Float32BufferAttribute(a,n));
   attr('position',this.a,3);attr('part',this.parts,4);attr('seam',this.seams,3);attr('uv',this.uv,2);
   geo.setIndex(this.i);geo.computeVertexNormals();const n=geo.attributes.normal;
   for(const [i,l] of this.smooth){
    const x=n.getX(i)+n.getX(i+l),y=n.getY(i)+n.getY(i+l),z=n.getZ(i)+n.getZ(i+l);
    const s=1/Math.max(.0001,Math.hypot(x,y,z));
    n.setXYZ(i,x*s,y*s,z*s);n.setXYZ(i+l,x*s,y*s,z*s)
   }
   for(const [i,x,y,z] of this.normals)n.setXYZ(i,x,y,z);
   geo.boundingSphere=new T.Sphere(new T.Vector3(0,.86,0),2.04);
   return geo
  }

  head(){
   const {skin,hair,cuff}=C,F=this.female,B=3;
   let faceModel=typeof Portraits!=='undefined'&&Portraits.ready?Portraits.models.get(F?'lin':'jay'):null;
   if(this.near&&faceModel){
    for(const m of faceModel.children.slice(0,this.rich?3:2)){
     const isFace=m.name.endsWith('-skin'),eyes=m.name.startsWith('eye-');
     const src=m.geometry,tint=isFace?C.face:eyes?C.eye:C.hair;
     if(!headData.has(src))headData.set(src,{});
     const cache=headData.get(src),step=this.rich?.0077:.018;
     const g=(cache[step]??=isFace&&typeof ActorDetail!=='undefined'?ActorDetail.reduce(src,step,new WeakMap()):src);
     const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
     const j=this.j;
     for(let i=0;i<p.count;i++){
      let u=uv.getX(i),v=uv.getY(i);
      if(isFace){u=(u+(F?1:0))*.25;v=.5+v*.5}
      else{u=.5+(u+(eyes?0:F?2:1))*.125;v=.875+v*.125}
      const y=p.getY(i),d=p.getZ(i);
      let index=this.point(B,tint,p.getX(i),max(-.118,y),d,.77+sat((y+.089)*8)*.23,u,v,1);
      this.normals.push([index,n.getX(i),n.getY(i),n.getZ(i)])
     }
     for(let id of g.index.array)this.i.push(j+id)
    }
   }else{
    this.sweep(B,skin,[[-.071,.041,.038,.042,0,.66],[-.023,.078,.091,.003],[.07,.084,.102,-.011],[.132,.058,.072,-.005]],this.n);
    if(this.near)for(let side of [-1,1])this.blob(B,hair,side*.036,.052,.084,.021,.006,.008,5)
   }
   const n=this.rich?23:this.near?11:6;
   if(this.near){
    const rings=this.rich?10:6;
    this.sweep(B,hair,Array.from({length:rings+1},(_,i)=>[i/rings,1,1]),n,{
     open:true,
     cut:(x,y,z,u,v,i,j)=>{
      let phi=Math.atan2(u,v);
      let t=sat((v+.39)/.92),m=t*t*(3-2*t);
      let line=-.049+.159*m-.021*Math.pow(abs(u),6)+.004*cos(7*phi);
      if(v>.34)line+=.006*sin(3*phi);
      if(abs(u)>.915)line=max(line,.039);
      const a=mix(Math.asin((line-.038)/.142),PI*.5,y);
      const tuft=sin(7*phi+y*3)*.0029*cos(a)+.004*sin(4*phi)*sin(y*PI);
      const w=.1005+tuft*.76,depth=(v>.01?.139:.132)+tuft*.81;
      return [u*w*cos(a)+.004*y,.038+.147*sin(a)+.005*sin(y*PI)*u,v*depth*cos(a)-.013,.78+.17*m+.13*y+.045*sin(19*phi+6*y)]
     }
    });
    if(F){
     this.blob(B,hair,0,.056,-.133,.053,.067,.071,n);
     this.sweep(B,hair,[[-.251,.017,.014,-.179],[-.192,.046,.04,-.193],[-.07,.043,.047,-.175],[.056,.037,.046,-.149]],max(6,n-4));
     this.sweep(B,cuff,[[.017,.038,.045,-.153],[.038,.041,.05,-.15]],n)
    }
   }else{
    this.sweep(B,hair,[[.073,.091,.103,-.013],[.128,.085,.092,-.01],[.17,.053,.063,-.009]],6)
   }
  }
  trunk(kind){
   const {skin,top,shorts,trim,cuff,ink,belt}=C;
   const F=this.female,casual=kind==='city'||kind==='fan',athlete=kind==='hoops'||kind==='track';
   const w=F?.966:1,small=casual?.967:1,plump=casual?1.067:1;
   const smoother=x=>sat(x)*sat(x)*(3-2*sat(x));
   const jersey=(x,y,z,u,v,i,j)=>{
    const wide=1+sat((y-.24)*3)*.026;
    // Cloth gathers above the waistband. Folds move with the trunk.
    const fold=this.rich?.004*sin(49*y+15*u+4*v)+.0021*sin(17*v-7*y):0;
    const winkle=fold*(.45+sat(.16-y)*4);
    const hollow=(1-abs(u))**2*(v>0?.075:.028)*smoother((y-.45)/.12);
    const bust=F&&v>0?.029*Math.exp(-((y-.385)**2+.5*(abs(x)-.078)**2)*181):0;
    return [x*wide*(winkle*4+1),y-hollow+fold*.53,z+v*winkle+bust,.944+winkle*9+.036*(1-abs(u))]
   };
   const tee=(this.near?
    [[.003,.168,.15,.009,0,.73],[.034,.174,.146,.01],[.059,.165,.132,.016,0,.943],
     [.109,.159,.126,.019],[.196,F?.147:.161,.123,.014],[.309,.183,.13,.015],
     [.398,.212,.141,.013],[.464,.224,.132,.005],[.52,.217,.107,-.005],[.549,.199,.092,-.016],[.573,.106,.081,-.017]]:
    [[-.04,.15,.123],[.17,.158,.127,.012],[.43,.218,.14,.01],[.559,.18,.099,-.013],[.576,.099,.071,-.015]])
    .map(([h,x,z,...v])=>[h,x*w*small,z*(1+(plump-1)*(1-sat((h-.13)*4))),...v]);
   const n=this.rich?28:this.near?14:8;
   this.sweep(1,top,tee,n,{print:true,cut:jersey,open:true});
   this.sweep(0,shorts,[[-.147,.101,.089,.017,0,.66],[-.102,.173,.14,.001],[-.05,.186,.153,.001],[.038,.17,.138,.003]],n);
   if(this.near)this.sweep(0,belt,[[-.031,.184,.158,.009],[.018,.181,.153,.01]],n);
   this.sweep(2,skin,[[-.116,.114,.082,-.006,0,.8],[-.089,.091,.059],[.042,.063,.066,.013],[.083,.056,.057,.015]],this.n);
   if(this.near){
    this.sweep(1,trim,[[.551,.125,.1,-.009],[.575,.09,.086,-.014]],n,{cut:(x,y,z,u,v)=>[x,y-(1-abs(u))**2*(v>.05?.068:.026),z]});
    if(!casual){
     for(let k of [-1,1])this.sweep(1,trim,[[.046,.006,.027,.016,k*.165],[.196,.008,.024,.018,k*.161],[.319,.008,.032,.014,k*.187],[.45,.01,.027,.014,k*.225]],5)
    }
   }
   this.head()
  }
  feet(b){
   const {shoe,sole,trim,cuff}=C,rich=this.rich;
   const profile=[[-.076,.063,.139,.052],[-.051,.064,.154,.068],[-.033,.064,.152,.063],[-.011,.061,.12,.039],[.016,.056,.081,.008],[.043,.051,.066,-.009]];
   this.sweep(b,shoe,profile.slice(this.near?1:0),this.n,{shape:.822});
   if(!this.near)return;
   this.sweep(b,sole,[[-.087,.059,.142,.067],[-.079,.066,.155,.068],[-.056,.067,.157,.068],[-.047,.064,.15,.065]],this.n,{shape:.753,cut:(x,y,z)=>[x,y+.024*sat((z-.151)*16)**2,z]});
   this.sweep(b,trim,[[-.057,.065,.155,.068],[-.049,.064,.154,.068]],this.n,{shape:.771,cut:(x,y,z)=>[x,y+.026*sat((z-.153)*15),z]});
   if(rich){
    for(let i=0;i<5;i++)this.blob(b,sole,0,.028-i*.0136,.064+.019*i,.042,.0041,.0048,6);
    this.blob(b,cuff,0,.011,-.079,.026,.035,.008,7)
   }
  }

  leg(b,kind){
   const {skin,sock,trim,shorts,top,belt}=C;
   const shortsType=kind==='hoops'?.153:kind==='track'?.243:.183;
   const city=kind==='city'||kind==='fan',soccer=kind==='field';
   const n=this.n,w=this.female?.947:1;
   const size=rows=>rows.map(([y,x,z,...a])=>[y,w*x,w*z,...a]);
   const lower=v=>[b,-L[b+1],.5*sat((v-.388)/.088)];
   const upper=v=>[b+1,L[b+1],.5*sat(1-v/.102)];
   if(!city){
    this.sweep(b,skin,size([[0,.063,.074,.012],[.052,.072,.082,.001],[.134,.086,.099],[.247,.087,.096,-.009]]),n,{blend:upper});
    this.sweep(b+1,skin,size([...(soccer?[[.376,.054,.066,.002]]:kind==='track'?[[.11,.041,.048,-.01],[.174,.049,.056,-.01],[.281,.068,.074,-.02],[.352,.068,.073,-.01]]:[[.176,.05,.06,-.011],[.28,.066,.074,-.02],[.35,.066,.071,-.01]]),[.41,.063,.071,.006],[.476,.063,.074,.012]]),n,{blend:lower});
    const h=soccer?.417:kind==='track'?.137:.211;
    const a=soccer?.07:.062,r=soccer?.078:.072;
    this.sweep(b+1,sock,[[-.006,.045,.049],[.082,.044,.05],...soccer?[[.205,.059,.07,-.008]]:[],[h*.78,a,r,-.015],[h,a+.004,r+.002,-.008]],n);
    if(this.near)this.sweep(b+1,trim,[[h-.023,a+.005,r+.003,-.008],[h-.012,a+.006,r+.005,-.008]],n)
   }else{
    this.sweep(b+1,shorts,[[.026,.056,.068,0,0,.68],[.079,.061,.069],[.135,.057,.071,-.006],[.302,.077,.089,-.014],[.397,.073,.078,-.007],[.479,.075,.082,.008]],n,{blend:lower});
    this.sweep(b,shorts,[[0,.074,.082,.009],[.076,.08,.087,0],[.174,.091,.105,-.006],[.34,.107,.126,-.008],[.436,.093,.114]],n,{blend:upper})
   }
   if(!city){
    const x=kind==='hoops'?.114:.107,m=shortsType;
    this.sweep(b,shorts,[[m-.054,x,.115,.01,0,.842],[m,x+.001,.126,0],[m+.118,.111,.129,-.006],[.382,.105,.13,.002],[.457,.066,.077,.006]],n,{shape:.883});
    if(this.near){
     this.sweep(b,trim,[[m-.055,x+.001,.117,.012],[m-.039,x+.002,.122,.009]],n,{shape:.875});
     const s=b===4?-1:1;
     this.sweep(b,belt,[[m-.044,.009,.026,.014,s*x],[.286,.01,.031,-.007,s*.11],[.424,.008,.016,.004,s*.091]],6)
    }
   }
   this.feet(b+2)
  }
  arm(b,kind){
   const city=kind==='city'||kind==='fan',athlete=kind==='hoops'||kind==='track';
   const {skin,top,sleeve,cuff,trim}=C;
   const n=this.n;
   const F=this.female,w=F?.842:city?.947:1;
   const size=rows=>rows.map(([y,x,z,...tail])=>[y,x*w,z*w,...tail]);
   this.sweep(b,sleeve,size([[0,.049,.054,-.003,0,.958],[.026,.047,.053,-.002],[.066,.05,.056],[.121,.059,.065,.003],[.174,.063,.072,.007],[.228,.061,.069,.006],[.268,.069,.076,.001],[.308,.077,.082,-.001],[.342,.076,.081],[.372,.064,.069],[.396,.042,.047],[.411,.009,.011]]),n,
    {blend:y=>[b+1,L[b+1],.5*sat(1-y/.089)]});
   this.sweep(b+1,sleeve,size([[-.013,.033,.036],[.036,.035,.038],[.084,.034,.038],[.151,.045,.051],[.211,.054,.057,.004],[.246,.055,.056,.001],[.272,.051,.054,-.002],[L[b+1],.049,.054,-.003,0,.958]]),n,
    {blend:y=>[b,-L[b+1],.5*sat(1-(L[b+1]-y)/.091)]});
   // Rounded deltoid seats the exposed upper arm in sleeveless jerseys.
   if(athlete&&this.near)this.blob(b,sleeve,0,.338,.001,w*.078,w*.076,w*.083,this.rich?14:8);
   if(!athlete){
    this.sweep(b,top,size([[.164,.08,.081,.003,0,.812],[.209,.079,.085],[.321,.082,.091,-.006],[.378,.061,.062],[.401,.034,.039]]),n);
    if(this.near)this.sweep(b,trim,size([[.16,.082,.084,.003],[.178,.082,.085]]),n)
   }else if(this.near){
    this.sweep(b,cuff,size([[.21,.066,.069,.003],[.223,.066,.07,.002]]),n)
   }
   if(this.near)this.sweep(b+1,cuff,size([[.038,.036,.042],[.073,.038,.043]]),n);
   const h=b+2,s=b===7?-1:1;
   // A slightly cupped open palm. Separate fingers fan out under the ball.
   this.sweep(h,skin,size([[.062,.042,.019,.002],[.122,.046,.023,.003],[.172,.034,.03],[.202,.028,.029]]),n);
   if(this.rich){
    for(let j=-1.5;j<=1.5;j++){
     const x=j*.0215,d=.005+(j===-.5?-.006:j===1.5?.022:0);
     this.sweep(h,skin,[[d,.0065,.007,.032,x*1.24],[d+.025,.009,.009,.017,x*1.19],[.059,.011,.011,.009,x*1.06],[.094,.012,.016,.005,x]],6)
    }
    this.sweep(h,skin,[[.056,.009,.011,.027,.069*s],[.081,.015,.015,.019,.055*s],[.144,.017,.022,.009,.026*s]],7)
   }else{
    this.sweep(h,skin,[[.006,.024,.012,.028],[.037,.037,.015,.014],[.084,.043,.018,.006]],6);
    if(this.near)this.blob(h,skin,.044*s,.094,.011,.017,.037,.02,6)
   }
  }
  bake(kind){
   this.trunk(kind);
   for(let i of [4,10]){this.leg(i,kind);this.arm(i+3,kind)}
   return this.weld()
  }
 }
 const remember=new Map();
 function shape(kind,lod,female){
  const key=kind+' '+lod+' '+female;
  if(!remember.has(key))remember.set(key,new Tailor(lod,female).bake(kind));
  return remember.get(key)
 }
 const ref=new T.Matrix4(),col=new T.Color(),idAxis=new T.Vector3(0,1,0);
 class Batch{
  constructor(parent,kind,lod,capacity,female=false){
   this.capacity=capacity;
   this.lod=lod;this.kind=kind;this.female=female;
   this.data=new Float32Array(capacity*stride*4);
   const tex=this.tex=new T.DataTexture(this.data,stride,capacity,T.RGBAFormat,T.FloatType);
   tex.magFilter=tex.minFilter=T.NearestFilter;tex.needsUpdate=true;
   const model=shape(kind,lod,female);
   const geo=new T.BufferGeometry();geo.setIndex(model.index);
   for(let [k,a] of Object.entries(model.attributes))geo.setAttribute(k,a);
   geo.setAttribute('lineID',new T.InstancedBufferAttribute(Float32Array.from({length:capacity},(_,i)=>(i+.5)/capacity),1));
   const mesh=this.mesh=new T.InstancedMesh(geo,skinMaterial(false,lod===0),capacity);
   mesh.name='Crowd / '+kind+' '+lod;
   mesh.castShadow=lod<2;mesh.receiveShadow=true;mesh.frustumCulled=false;
   mesh.customDepthMaterial=skinMaterial(true);
   mesh.material.userData.uniforms.boneSheet.value=tex;
   mesh.customDepthMaterial.userData.uniforms.boneSheet.value=tex;
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
   mesh.count=0;mesh.visible=false;
   parent.add(mesh);this.count=0
  }
  add(actor,matrix,style){
   const index=this.count++;
   if(index>=this.capacity)throw new Error('Pose sheet capacity exceeded');
   this.mesh.setMatrixAt(index,matrix);
   const data=this.data,start=index*stride*4;
   data.set(actor.frames,start);data.set(style.colors,start+240);
   data[start+304]=style.kit??-1;data[start+305]=style.hit||0;data[start+306]=style.glow||.027;data[start+307]=style.haircut??1
  }
  commit(){
   this.mesh.count=this.count;this.mesh.visible=this.count>0;
   if(this.count){this.mesh.instanceMatrix.needsUpdate=true;this.tex.needsUpdate=true}
   this.count=0
  }
  free(){
   const m=this.mesh;m.removeFromParent();m.dispose();m.geometry.dispose();
   // A cut from the arena to a distant block can retire the entire
   // animated crowd before the first skinning shader has finished linking.
   SurfaceStream.retire(m.material);SurfaceStream.retire(m.customDepthMaterial);
   this.tex.dispose()
  }
 }
 const complexion=[0xe7af84,0xc9946e,0x89513a,0x734633,0xc38660,0xe6b492,0xae7353,0x633b2d,0xd79b76];
 function style(opts={}){
  const skin=opts.skin??0xd09167,top=opts.top??0x97553a,shorts=opts.shorts??0x313640;
  const face=new T.Color(skin),original=new T.Color(opts.female?0xe3b190:0xd3a07a);
  face.r/=original.r;face.g/=original.g;face.b/=original.b;
  const colors=new Float32Array(64);
  const keys=[skin,opts.kit>=0?0xffffff:top,shorts,opts.sock??0xe4e3de,opts.shoe??0xe8e4e1,opts.trim??top,opts.sole??0xf3f1ed,
   opts.hair??0x261e1b,0xe5dbd1,face,opts.ink??0xeae4dc,opts.cuff??skin,opts.belt??shorts,opts.patch??top,opts.sleeve??skin,0x221f20];
  keys.forEach((c,i)=>col.set(c).toArray(colors,i*4));
  return {colors,kit:opts.kit??-1,haircut:opts.haircut??((opts.kit>=0?opts.kit:skin%23)%4),female:!!opts.female,hit:0,glow:.029}
 }
 class Crowd{
  constructor(parent,capacity=80){
   clothAtlas();this.capacity=capacity;this.root=new T.Group();this.root.name='Live cast';
   parent.add(this.root);this.batches=new Map()
  }
  draw(pose,matrix,style,kind,lod=0){
   const female=style.female&&lod<2;
   const key=kind+lod+Number(female);
   if(!this.batches.has(key))this.batches.set(key,new Batch(this.root,kind,lod,this.capacity,female));
   this.batches.get(key).add(pose,matrix,style)
  }
  end(){for(let b of this.batches.values())b.commit()}
  clear(){for(let b of this.batches.values())b.free();this.batches.clear();this.root.removeFromParent()}
 }
 return {Crowd,style,shape,printJerseys,clothAtlas,complexion,rest:L};
})();
