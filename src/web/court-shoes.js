'use strict';
// Shoes are fitted to the animated foot only up to the ankle. The sock above
// the ankle needs the calf joint, including when the foot rolls over the toe.
const CourtShoes=(()=>{
 const sat=v=>Math.max(0,Math.min(1,v));
 function smooth(a,b,v){let t=sat((v-a)/(b-a));return t*t*(3-2*t)}
 function tailor(id,g,spec,panel){
  const attrs=g.attributes,p=attrs.position,skin=attrs.skinIndex,weights=attrs.skinWeight;
  const men=['jay','kai','ning','shen'].includes(id);
  const ox=spec.joints.foot_L[0];
  const plus=[],tris=[],q=new V();
  const index=g.index.array,existing=p.count,detail=id==='shen'?1:0;
  for(const sign of [-1,1]){
   const foot=Wardrobe.bones.indexOf(sign>0?'foot_L':'foot_R');
   const calf=Wardrobe.bones.indexOf(sign>0?'calf_L':'calf_R');
   const toe=Wardrobe.bones.indexOf(sign>0?'toe_L':'toe_R');
   const hinge=spec.joints[sign>0?'toe_L':'toe_R'][2];
   const ax=sign*ox,sz=men?1:.948;
   for(let i=0;i<p.count;i++){
    if(p.getX(i)*sign<0)continue;
    if(panel[3*i]<.5){
     const t=smooth(hinge-.03,hinge+.034,p.getZ(i));
     skin.setXYZW(i,foot,toe,0,0);weights.setXYZW(i,1-t,t,0,0);
     continue
    }
    const y=p.getY(i),x=p.getX(i),z=p.getZ(i);
    const above=smooth(.087,.171,y);
    skin.setXYZW(i,foot,calf,0,0);weights.setXYZW(i,1-above,above,0,0);
    if(y>.092){
     // Feather the old, uneven top into the inside of the knitted cuff.
     const fade=smooth(.089,.131,y);
     const nx=lerp(x,ax,fade*.37),nz=lerp(z,-.024,fade*.37);
     p.setXYZ(i,nx,y-.0084*fade,nz)
    }
   }
   const emit=(v,normal,code,t=0,uv=[.5,.5],weight=0)=>{
    plus.push([v.clone(),normal.clone(),code,t,uv,foot,calf,weight]);return existing+plus.length-1
   };
   const pair=(i,w)=>tris.push(i-w-1,i-1,i,i-w-1,i,i-w);
   {
    // Short ribbed sock, a rolled top and a return at the opening.
    const hoops=[[ .102,.036,.046,0,0],[.125,.039,.049,.002,.18],[.16,.041,.051,.002,.36],[.192,.047,.054,.004,.51],
     [.22,.052,.059,.006,.68],[.242,.052,.06,.008,.88],[.247,.052,.06,.008,1],
     [.251,.05,.058,.008,1],[.252,.043,.051,.008,1],[.243,.037,.047,.007,1]];
    for(let j=0;j<hoops.length;j++){
     let [y,X,Z,bias,f]=hoops[j];
     for(let i=0;i<=24;i++){
      const theta=2*PI*i/24,cs=Math.cos(theta),sn=Math.sin(theta);
      const h=j===6?.16:j===7?.44:j===8?.97:j===9?.32:0;
      const normal=new V(cs,h,sn).normalize();
      const v=new V(ax+sign*bias+X*cs,y,(men?-.032:-.023)+Z*sn);
      const n=emit(v,normal,1,f,[i/24,j/9],smooth(.087,.171,y));
      if(i&&j)pair(n,25)
     }
    }
   }
   // Project criss-cross laces onto the tongue of this particular shoe. Avoid
   // matching boot heights by hand. Source sizes differ by up to 3 cm.
   const facets=[];
   for(let j=0;j<index.length;j+=3){
    const i=index[j];if(panel[i*3]>.5||p.getX(i)*sign<=0)continue;
    const a=new V().fromBufferAttribute(p,i),b=new V().fromBufferAttribute(p,index[j+1]),c=new V().fromBufferAttribute(p,index[j+2]);
    if(Math.max(a.y,b.y,c.y)<.041||Math.max(a.z,b.z,c.z)<.016)continue;
    const area=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);
    if(Math.abs(area)<1e-10)continue;
    facets.push([a,b,c,1/area])
   }
   const top=(x,z)=>{
    let y=.002;
    for(const [a,b,c,inv] of facets){
     const u=((b.z-c.z)*(x-c.x)+(c.x-b.x)*(z-c.z))*inv,
           v=((c.z-a.z)*(x-c.x)+(a.x-c.x)*(z-c.z))*inv;
     if(u<0||v<0||u+v>1)continue;
     y=Math.max(y,a.y*u+b.y*v+c.y*(1-u-v))
    }
    return y>.036?y:.114-(z-.04)*.61
   };
   function lace(points,w,code){
    const guide=new T.CatmullRomCurve3(points),n=9,cross=5;
    const tangent=new V(),side=new V(),up=new V(0,1,0),normal=new V();
    for(let i=0;i<=n;i++){
     const t=i/n,pt=guide.getPoint(t);
     guide.getTangent(t,tangent);side.crossVectors(tangent,up).normalize();
     up.crossVectors(side,tangent).normalize();
     for(let j=0;j<=cross;j++){
      normal.copy(up).multiplyScalar(Math.sin(j*2*PI/cross)).addScaledVector(side,Math.cos(j*2*PI/cross));
      q.copy(pt).addScaledVector(normal,w);
      const k=emit(q,normal,code,t);
      if(i&&j)pair(k,cross+1)
     }
    }
   }
   const gap=detail?.013:.016,rows=detail?3:4,base=men?.042:.045;
   for(let row=0;row<rows;row++)for(const side of [-1,1]){
    const path=[],w=(detail?.014:.021)*sz*(1-row*.044);
    for(let j=0;j<=6;j++){
     const u=j/6,z=base+(row+u)*gap;
     const x=ax+side*w*(1-2*u)-sign*.002;
     const extra=Math.sin(PI*u)*(side<0?.0018:.0042);
     const y=top(x,z)+.0007+extra;
     path.push(new V(x,y,z))
    }
    lace(path,detail?.00135:.00196,2)
   }
   if(!detail){
    const arc=[];
    for(let j=0;j<=8;j++){
     const x=ax+(j/8-.5)*.046,z=.039+Math.sin(PI*j/8)*.002;
     arc.push(new V(x,top(x,z)+.0013,z))
    }
    lace(arc,.00235,3)
   }
  }
  if(!plus.length)return;
  const newData={};
  for(const [key,a] of Object.entries(attrs)){
   const buf=new a.array.constructor((existing+plus.length)*a.itemSize);buf.set(a.array);
   newData[key]=new T.BufferAttribute(buf,a.itemSize,a.normalized);
   g.setAttribute(key,newData[key])
  }
  for(let i=0;i<plus.length;i++){
   const [v,n,code,t,uv,foot,calf,r]=plus[i],k=i+existing;
   v.toArray(newData.position.array,k*3);n.toArray(newData.normal.array,k*3);
   newData.skinIndex.setXYZW(k,foot,calf,0,0);newData.skinWeight.setXYZW(k,1-r,r,0,0);
   newData.clothAO.setX(k,1);newData.uv.setXY(k,...uv);
   newData.cut.setXYZ(k,code,t,0)
  }
  g.setIndex([...index,...tris]);g.computeBoundingSphere()
 }
 const color=`
   vec3 old=diffuseColor.rgb;
   float shade=dot(old,vec3(.27,.55,.18));
   float y=weft.y;
   float u=abs(abs(weft.x)-styleID.y),z=weft.z;
   vec3 ice=vec3(.811,.847,.848);
   vec3 slate=vec3(.013,.021,.035);
   vec3 core=mix(clothing,vec3(.017,.28,.29),.14);
   vec3 pop=mix(vec3(.836,.294,.071),core,.18);
   vec3 sock=ice;
   float nightShoe=step(2.5,styleID.x)*step(styleID.x,4.5);
   #if FORMAL
    core=mix(vec3(.084,.036,.025),clothing,.031);
    pop=vec3(.19,.108,.055);
   #endif
   if(abs(wearSlot-3.)<.36||abs(wearSlot-14.)<.36){
    if(pattern.x>.5&&pattern.x<1.5&&y>.101)discard;
    vec3 oxford=mix(vec3(.025,.019,.022),vec3(.067,.034,.020),step(.212,clothing.r));
    float cap=thread(z-.113+.043*u,.00137);
    float welt=thread(y-.016-.003*(1.-smoothstep(-.03,.117,z)),.00119);
    vec3 leather=oxford*(.612+.618*smoothstep(.0,.511,shade))*(1.-cap*.52);
    diffuseColor.rgb=mix(vec3(.007,.009,.014),leather,join(y-.018));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.183,.103,.065),.77*welt);
    if(pattern.x>.5)diffuseColor.rgb=vec3(.013,.014,.02);
   }else if(pattern.x>.5&&pattern.x<1.5){
    bool longPant=(wearSlot>5.5&&wearSlot<9.5)||wearSlot>15.5||(wearSlot<4.5&&((styleID.x<5.6&&abs(styleID.x-1.)>.45)||winterLayer>.5||abs(wearSlot-2.)<.36));
    bool skirt=(abs(wearSlot-6.)<.36||abs(wearSlot-9.)<.36)&&(abs(styleID.x-1.)<.17||abs(styleID.x-3.)<.17||abs(styleID.x-5.5)<.72);
    if(longPant&&!skirt&&y>.112)discard;
    float band=max(thread(y-.226,.002),thread(y-.236,.0029));
    float rib=atan(weft.z+.027,abs(weft.x)-styleID.y);
    float sockWeave=cos(58.*rib)*.055*(1.-smoothstep(.046,.083,fwidth(rib)));
    sock=mix(ice,vec3(.018,.027,.037),nightShoe*step(wearSlot,4.5));
    if(skirt||abs(wearSlot-12.5)<.97)sock=mix(slate,core,.093);
    sock=mix(sock,core,band);
    sock=mix(sock,pop,thread(y-.217,.0014));
    diffuseColor.rgb=sock*(.81+sockWeave+.089*join(y-.226))*(.88+.12*smoothstep(.066,.106,y));
   }else if(pattern.x>1.5){
    diffuseColor.rgb=mix(ice,mix(core,pop,.31),step(2.5,pattern.x))*.803;
    #if FORMAL
     diffuseColor.rgb=vec3(.041,.019,.012);
    #endif
   }else{
    float heel=1.-smoothstep(-.031,.117,z);
    float rubber=.018+.007*heel+.008*smoothstep(.131,.193,z);
    float sole=1.-join(y-rubber);
    float arc=length(vec2((z-.015)*.34,y-.104));
    float toe=smoothstep(.093,.156,z);
    float toepad=.071+.012*heel-y-.25*(z-.092);
    float crossLine=y-.031-.32*(.115-z);
    float collar=1.-join(arc-.026);
    float lace=1.-smoothstep(.015,.024,u);
    float tongue=lace*(1.-join(z-.116))*join(z-.023);
    float footwell=join(z+.022)*join(.124-z)*join(y-.029);
    float stripe=thread(crossLine-.006,.006)*footwell;
    float piping=thread(crossLine+.004,.00109)*footwell;
    float toePanel=(1.-join(y-.037-.022*smoothstep(.126,.175,z)))*join(z-.103);
    float counter=1.-join(z+.033-(y-.038)*.29);
    float leather=clamp(collar+toePanel+counter,0.,1.);
    vec3 soft=mix(ice,mix(slate,core,.31),nightShoe);
    vec3 upper=mix(soft,core,leather*.86);
    upper=mix(upper,mix(core,slate,.26),tongue*.88);
    upper=mix(upper,core,max(stripe,piping)*smoothstep(.017,.046,u));
    upper=mix(upper,pop,thread(z+.035-(y-.04)*.29,.0033)*join(y-.037));
    upper=mix(upper,pop,thread(z-.04,.005)*thread(abs(weft.x)-styleID.y,.009)*join(y-.086));
    float meshDetail=1.-smoothstep(.001,.0035,fwidth(z)+fwidth(y));
    float airy=.093*meshDetail*sin(z*1689.)*sin(weft.x*1580.);
    upper*=.91+airy*(1.-leather)+.073*smoothstep(.063,.44,shade);
    vec3 tread=mix(ice*.855,slate,1.-join(y-.0068));
    tread=mix(tread,mix(slate,core,.79),thread(y-rubber+.003,.0011));
    tread=mix(tread,pop,thread(z-.082,.02)*thread(y-.007,.002));
    #if FORMAL
     upper=mix(core,old,.27)*(.87+.27*shade);
     upper*=1.-.57*thread(z-.114+.07*u,.00123);
     tread=mix(vec3(.008,.007,.006),pop,thread(y-.014,.00087));
    #endif
    diffuseColor.rgb=mix(upper,tread,sole);
   }
 `;
 return {tailor,color}
})();
