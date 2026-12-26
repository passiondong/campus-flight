'use strict';
// Keep the first five slot numbers stable for stored looks and shared links.
// All fits are real garment meshes on the same joints as the wearer. Only
// the player carries the extra slots. Crowd rigs still swap two sets.
const Atelier=(()=>{
 const names=['随季','日常','训练','正装','冬装','复古球衫','都市针织','机能工装','水洗丹宁','学院风','网球装','假日海岸','健身背心','律动训练','礼服西装','篮球球衣','乐队短袖'];
 const ids=['auto','daily','sport','smart','winter','club','studio','utility','denim','ivy','tennis','coast','lift','track','noir','varsity','gig'];
 const choices=['','pieces','sport','smart','coats',...ids.slice(5)];
 function active(p){
  if(p?.outfit!=null)return p.outfit;
  return (p?.self||p?.styling)&&typeof PlayerStyle!=='undefined'?PlayerStyle.outfit||0:0
 }
 const signature={ning:14,ye:9,jay:15,maya:10,shen:14,lin:10,lan:11,kai:12,hong:14,ku:15,zhan:15,fei:14};
 const where=(i,indoor,fit)=>i||(snowAmount.value&&!indoor?4:signature[fit]||1);
 const training=i=>i===11||i===12||i===13||i===15;
 async function load(w,decode){
  if(!CFAssets['looks.bin'])return;
  const data=await PackedMesh.data('looks.bin'),dv=new DataView(data);
  const size=dv.getUint32(0,true),db=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,size)));
  const cloth=new Set();
  for(let [id,pack] of Object.entries(db)){
   const spec=w.models.get(id);
   for(const [k,parts] of Object.entries(pack)){
    const list=spec[k==='winter'?'coats':k]=[];
    for(const [tag,n,c,start] of parts){
     if(!w.materials.has(tag))cloth.add(tag);
     const g=decode(n,c,start,dv,size,null);
     if(k==='sport'&&tag.endsWith('-hands')&&FaceStudio.female(id)){
      const p=g.attributes.position,hip=spec.joints.hips[1];
      for(let i=0;i<p.count;i++){
       const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
       if(Math.abs(x)>.202||y<hip-.107||y>hip+.138)continue;
       const f=clamp((hip+.112-y)/.091,0,1);
       p.setXYZ(i,x*(1-.06*f),y,z*(1-.122*f))
      }
      FaceStudio.normals(g)
     }
     list.push([tag,g])
    }
   }
  }
  for(const [id,src] of [['lan','lin'],['kai','jay']]){
   const spec=w.models.get(id),base=w.models.get(src);
   const hand=w.materials.get(src+'-hands').clone();
   hand.color.setRGB(...(id==='lan'?[.671,.361,.238]:[.572,.278,.172]));
   w.materials.set(id+'-hands',hand);
   // Pace.finishNecks installs the shared neck strip after face shaping.
   for(const k of ['coats','sport','smart']){
    const list=base[k].map(([tag,g])=>[tag.endsWith('-hands')?id+'-hands':tag,g]);
    spec[k]=list
   }
  }
  await Promise.all(Array.from(cloth,async name=>{
   const map=await FleetArt.image('casual-'+name+'.webp');
   const m=new T.MeshStandardMaterial({map,roughness:.735,side:T.DoubleSide,envMapIntensity:.32});
   m.name='fabric '+name;m.userData.garment=true;m.userData.atelier=name;
   w.materials.set(name,m)
  }))
 }
 function* pieces(spec,complete,fixed=0){
  const slotOnly=training(fixed)?11:fixed;
  for(const [tag,g] of spec.pieces){
   const base=tag.endsWith('-skin')||tag.startsWith('shoes');
   if(base||!slotOnly||slotOnly===1)yield [tag,g,base?0:1]
  }
  if(complete&&typeof Collection!=='undefined')Collection.cut(spec,choices[slotOnly]);
  for(let slot=complete?2:4;slot<=(complete?choices.length-1:4);slot++){
   if(slotOnly&&slot!==4&&slot!==slotOnly)continue;
   for(const [tag,g] of spec[choices[slot]]||[])yield [tag,g,slot]
  }
 }
 function layer(a,obj,slot){
  if(!slot)return;
  obj.visible=slot===1;
  (a.layers??=[]).push({obj,slot})
 }
 function accessory(a,obj){
  if(obj.name==='Race / trim')(a.sportsGear??=[]).push(obj)
 }
 function change(a,p){
  if(!a.layers)return;
  const code=active(p),id=where(code,p?.indoor,(a.custom||a.field)&&(p?.self||p?.styling)?a.guest||a.fit:null);
  const slot=a.layers.some(part=>part.slot===(training(id)?11:id))?id:1;
  if(slot===a.outfit)return;
  a.outfit=slot;a.cold=slot===4;a.contactPads=null;
  (a.wearSlot??={value:slot}).value=slot;
  (a.thermal??={value:0}).value=a.cold?1:0;
  if(a.gear&&a.owner)StudentGear.dress(a,a.owner,a.cold);
  for(const {obj,slot:s}of a.layers)obj.visible=s===(training(slot)?11:slot);
  if(a.sportsGear)for(const o of a.sportsGear)o.visible=!a.simple&&(slot===1||(slot===2||slot===12||slot===13)&&a.fit==='kai')
 }
 const suit=`
    // Matte wool with a subtle herringbone, bright cuffs and a ribbed tie.
    float wave=cos(530.*weft.x+41.*y+57.*z)*.5+.5;
    float grain=.031*cos(1442.*y+637.*weft.x*sign(wave-.5))*sharp;
    vec3 wool=mix(vec3(.012,.022,.035),clothing*.574,.374);
    float pin=thread(fract((x-z*.41)*69.)-.5,.065)*(1.-smoothstep(.091,.283,fwidth(x)*69.));
    float shade=clamp(src*25.,0.,1.);
    finish=wool*(.44+.836*shade);
    finish+=milk*(.009*pin+.013*shade);
    finish*=1.+grain;
    if(pants){
     finish*=.82+.124*smoothstep(.051,.237,h);
    }else if(lapel){
     float silk=1.-smoothstep(.17,.426,src);
     vec3 tie=mix(vec3(.012,.02,.049),clothing,.769);
     float bias=.833+.204*cos(662.*y+420.*weft.x);
     vec3 satin=tie*bias+.1*old;
     finish=mix(old*1.04,satin,silk);
    }else if(sleeve){
     float cuff=join(src-.285)*join(.125-h);
     finish=mix(finish,milk*.93,cuff);
     finish*=1.-.42*thread(h-.019,.0026);
    }else{
     float palm=styleID.w-y;
     float pocket=palm-.209-.108*weft.x;
     float over=thread(weft.x-.111,.039)*faceSide;
     float lip=thread(pocket,.0064)*over;
     float fold=min(.029-.66*abs(weft.x-.103),.019-.482*abs(weft.x-.122));
     finish=mix(finish,offwhite,over*join(pocket+fold)*join(-pocket)*.91);
     finish=mix(finish,wool*1.04,lip);
     finish*=1.-.42*over*thread(pocket-.007,.00121);
     float button=thread(x-.012,.0097)*max(thread(h-.184,.0069),thread(h-.294,.0069))*faceSide;
     finish=mix(finish,vec3(.067,.051,.045),.42*button);
     finish=mix(finish,old*.91,smoothstep(.275,.441,src));
    }
    diffuseColor.rgb=finish*fibre;
 `;
 const activewear=`
    // Warp-knit athletic wear. All panels, bindings and tape follow the
    // original rest-space pattern, including with the arm above the head.
    vec3 accent=mix(clothing*1.41,vec3(.038,.072,.104),.137);
    vec3 flash=mix(vec3(.33,.864,.761),offwhite,step(.194,clothing.r));
    vec3 crow=mix(vec3(.014,.022,.032),clothing,.108);
    float sidelight=1.-smoothstep(.07,.15,abs(z));
    if(pants){
     float edge=abs(z-.008-.023*cos(5.5*y))-.024;
     float outer=join(x-styleID.y)*sidelight;
     float band=(1.-join(edge))*outer;
     float legFilm=clamp(1.47*src,.015,.364);
     finish=crow*(.739+.61*legFilm+.131*smoothstep(.04,.35,h));
     finish=mix(finish,accent*.76,.84*band);
     finish=mix(finish,flash,.87*outer*thread(edge+.008,.0023));
     float waist=join(f-.9);
     finish=mix(finish,accent*.531,waist);
     finish=mix(finish,flash,thread(f-.916,.0015)*.501);
     finish=mix(finish,midnight,1.-join(h-.033));
     finish=mix(finish,mix(accent,flash,.64),thread(h-.036,.0017));
     finish*=.94+.073*cos(1389.*y+211.*x)*sharp;
    }else if(sleeve){
     float strip=z-.041+.026*smoothstep(.036,.285,h);
     float tape=thread(strip,.0139);
     float cuff=1.-join(h-.033);
     finish=mix(accent,midnight,.381+.164*(1.-f));
     finish=mix(finish,flash,.79*tape);
     finish=mix(finish,milk,.68*thread(strip-.022,.00256));
     finish=mix(finish,midnight,.714*cuff);
     finish=mix(finish,flash,thread(h-.029,.0018)*.766);
    }else{
     float curve=styleID.w-y-.142-max(.01,.138-x)*.563;
     float yoke=join(-curve);
     float flank=join(x-.151-.018*sin(9.*y))*sidelight;
     float neckline=styleID.w-y-.066+.41*x;
     float binding=(1.-join(neckline))*join(.097-x);
     finish=mix(accent,mix(accent,crow,.71),yoke);
     finish=mix(finish,crow,flank*.796);
     finish=mix(finish,flash,thread(curve-.002,.009)*.923);
     finish=mix(finish,flash,thread(curve-.019,.00147)*.87);
     finish=mix(finish,crow,max(1.-join(h-.038),binding));
     finish=mix(finish,flash,.947*thread(h-.033,.0016));
     float badgeX=weft.x-.083,mark=styleID.w-y-.117;
     float badgeFace=join(.018-abs(badgeX))*faceSide;
     float wing=thread(mark+abs(badgeX)*.597,.00225);
     float echo=thread(mark-.007+abs(badgeX)*.597,.00118);
     finish=mix(finish,milk,max(wing,echo)*badgeFace);
     if(!cropped){
      float zip=thread(weft.x,.00342)*faceSide;
      finish=mix(finish,crow,zip);
      finish=mix(finish,milk,.591*thread(weft.x,.00094)*faceSide*(.76+.236*sin(1149.*y)));
      float pull=thread(weft.x-.0033,.00321)*thread(mark+.028,.013)*faceSide;
      finish=mix(finish,flash,pull);
      float diagonal=h-.13+.98*(x-.142);
      float pocket=thread(x-.123,.038)*faceSide;
      finish=mix(finish,crow,thread(diagonal,.0076)*pocket);
      finish=mix(finish,flash,thread(diagonal-.002,.0012)*pocket);
     }
     finish*=cropped?.89+.151*smoothstep(.07,.176,src):.951+.027*cos(30.*z);
    }
    diffuseColor.rgb=finish*fibre;
 `;
 function fabric(name){
  if(name==='male_elegantsuit01')return suit;
  return 'bool cropped='+(name==='female_sportsuit01'?'true':'false')+';\n'+activewear
 }
 return {names,ids,active,where,training,load,pieces,layer,accessory,change,fabric}
})();
