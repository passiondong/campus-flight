'use strict';
// Screen prints shared between the fitted T-shirts. Pattern coordinates follow
// the clothing panels, so ink moves and folds with the animated surface.
const TeamKit={
 tables:new Map(),
 design(female,team,role){
  const key=(female?'f':'m')+team+role;
  if(this.tables.has(key))return this.tables.get(key);
  const s=canvas(1024,1024);s.scale(1.6,1.6);
  const gold='#feca67',ivory='#f6f9ec';
  const stamp=(x,y,size)=>{
   s.save();s.translate(x,y);s.scale(size,size);
   s.fillStyle=ivory;s.beginPath();s.moveTo(0,-12);s.lineTo(11,9);s.lineTo(0,4);s.lineTo(-11,9);s.fill();
   s.fillStyle=gold;s.beginPath();s.moveTo(0,6);s.lineTo(4,8);s.lineTo(0,13);s.lineTo(-4,8);s.fill();s.restore()
  };
  const text=(t,x,y,size,w,col=ivory)=>{
   s.fillStyle=col;s.textBaseline='middle';s.textAlign='center';
   s.font='900 '+size+'px "Arial Black",Arial,sans-serif';s.fillText(t,x,y,w)
  };
  const front=(x,y,a)=>{
   s.save();s.translate(x,y);s.rotate(a);
   if(role==='training'){
    stamp(0,-32,.554);text(team,0,-6,20,91);text('08',0,29,35,56,gold);
    for(let i of [-1,1]){s.fillStyle=ivory;s.fillRect(31*i-4,26,8,1.4)}
   }else if(female){
    stamp(0,-12,1.55);text(team,0,23,17,86)
   }else{
    stamp(43,-6,.92);text(team,43,9,8.4,37)
   }
   s.restore()
  };
  const back=(x,y,a)=>{
   s.save();s.translate(x,y);s.rotate(a);
   if(role==='training'){
    text(team==='SEU'?'J I U L O N G H U':team,0,-31,12.4,108,ivory);
    s.strokeStyle=gold;s.lineWidth=4.8;s.font='900 66px "Arial Black",Arial,sans-serif';s.strokeText('08',0,15,96);
    text('08',0,15,66,96);text('CAMPUS   SPORT',0,65,8.8,91,gold)
   }else if(role==='coach'){
    text('C O A C H',0,0,19.5,108);s.fillStyle=gold;s.fillRect(-49,15,98,2.1)
   }else{
    stamp(0,-38,.551);
    s.fillStyle=ivory;
    for(let i of [-1,1])s.fillRect(i>0?10:-31,-39,21,1.16)
   }
   s.restore()
  };
  if(female){
   front(497,148,PI/2);back(164,145,PI/2)
  }else{
   front(114,99,0);back(342,126,0)
  }
  const mat=texture(s);this.tables.set(key,mat);return mat
 },
 set(a,p){
  if(!a.kit)return;
  const role=p.id==='arena-tang'?'coach':p.self&&window.Hoops?.active?'training':'campus';
  const code=D.k.toUpperCase(),id=role+code;
  if(a.printId!==id){
   a.printId=id;a.kit.shirtInk.value=this.design(a.femaleTee,code,role);
   a.kit.jersey.value=role==='training'?1:role==='coach'?2:0
  }
 },
 install(a,m){
  const apply=/male_casualsuit06$|female_casualsuit0[12]$/.test(m.name);
  if(!apply)return false;
  a.femaleTee=m.name.includes('female_');
  a.kit??={shirtInk:{value:null},jersey:{value:0}};
  return true
 },
 ink(female){
  return [
   'vec2 panel=(vec2(vMapUv.x,1.-vMapUv.y))*640.;',
   'vec4 emblem=texture2D(shirtInk,vMapUv);',
   'float bodyZone=1.-smoothstep(264.,281.,panel.y);',
   female?'bodyZone*=step(panel.x,630.);':'',
   female?
   'float inkMask=1.-smoothstep(47.,60.,length((panel-vec2(506.,148.))*vec2(1.07,1.04)));':
   'vec2 chestEdge=abs(panel-vec2(158.1,89.75))/vec2(27.8,12.91);vec2 backEdge=abs(panel-vec2(341.7,103.6))/vec2(54.2,23.71);float inkMask=1.-smoothstep(1.,1.31,min(max(chestEdge.x,chestEdge.y),max(backEdge.x,backEdge.y)));',
   'float dye=dot(diffuseColor.rgb,vec3(.291,.579,.13));',
   female?
   'float weave=mix(clamp(.38+7.19*dye,.223,1.386),.884,inkMask);':
   'float weave=mix(clamp(.071+1.645*dye,.117,1.36),.893,inkMask);',
   'float folds=1.+.019*sin(panel.x*.296+panel.y*.046)+.012*sin(panel.y*.346+panel.x*.073);',
   'float knit=.017*sin(panel.y*6.21)*sin(panel.x*6.24);',
   'vec3 dyeRGB=jersey>.5?(jersey>1.5?vec3(.029,.154,.166):vec3(.036,.157,.276)):clothing*.81+vec3(.027,.032,.041);',
   'float collar=1.-smoothstep(.0,1.26,abs(panel.y-241.4));',
   'float edging=1.-smoothstep(.0,1.08,abs(panel.y-235.5));',
   'vec3 printColor=mix(dyeRGB,vec3(.842,.437,.109),.86*max(collar,edging)*step(.5,jersey));',
   'vec3 jerseyRGB=mix(printColor*weave,emblem.rgb*mix(weave,1.,.33),emblem.a)*folds*(1.+knit);',
   'vec3 trousers=mix(diffuseColor.rgb,vec3(.024,.058,.091)*(.72+clamp(dye*4.3,0.,1.33)),.968*step(.5,jersey));',
   'diffuseColor.rgb=mix(trousers,jerseyRGB,bodyZone);'
  ].join('\n')
 }
};
