'use strict';
// Two stations share an instrument atlas. Readouts are derived from the
// flight state and compass used for the map, including the selected pad.
Apache.prototype.cabin=function(){
 const B=this.B,L=this.low;
 const {TAU,interp,dye}=VehicleForm,{PI,sin,cos}=Math;
 this.mfd=this.form.decal('Apache · instruments',1024,416,(c,w,h)=>{
  c.fillStyle='#101c1a';c.fillRect(0,0,w,h)
 },{basic:true,toneMapped:false,alphaTest:0});
 this.readouts({});
 const lit=this.form.material('Apache · keys',0x79a795,.64,.25,{emissive:0x18be71,emissiveIntensity:.494});
 const amber=dye(this.matte,0xc68723);
 for(let [k,eye] of [Apache.eye,Apache.frontEye].entries()){
  const desk=B.child('Apache · instrument panel '+k,[0,eye[1]-.364,eye[2]+.589],[.169,0,0]);
  desk.box(this.black,[0,-.083,.09],[.942,.461,.213],.039);
  desk.box(this.carbon,[0,-.009,-.011],[.873,.293,.069],.019);
  desk.box(this.black,[0,.142,.037],[.908,.041,.241],.019);
  desk.box(this.hose,[0,.144,-.083],[.858,.023,.025],.009);
  for(let side of [-1,1]){
   const d=desk.child('Apache · MFD',[.215*side,0,-.056],[0,-.029*side,0]);
   d.box(this.cast,[0,0,.001],[.341,.257,.061],.017);
   d.box(this.black,[0,0,-.021],[.313,.213,.024],.009);
   const g=new T.PlaneGeometry(.269,.185);
   const uv=g.attributes.uv,lo=side>0?0:.5;
   for(let j=0;j<uv.count;j++)uv.setX(j,lo+.4999*uv.getX(j));
   d.add(this.mfd,g,[0,0,-.034],[0,PI,0]);
   for(let s of [-1,1]){
    for(let i=-3;i<=3;i++){
     d.box(this.hose,[i*.031,s*.113,-.033],[.024,.018,.011],.002);
     d.box(i===(s>0?1:-3)?lit:this.rim,[i*.031,s*.113,-.039],[.011,.002,.002])
    }
    for(let i=-2;i<=2;i++){
     d.box(this.black,[s*.155,i*.034,-.035],[.024,.024,.013],.002);
     d.box(i===0?lit:this.steel,[s*.155,i*.034,-.042],[.012,.004,.002])
    }
    for(let j of [-1,1]){
     d.tube(this.black,[s*.145,j*.108,-.029],[s*.145,j*.108,-.057],.013,.012,11);
     if(!L)d.tube(this.rim,[s*.145,j*.108,-.056],[s*.145,j*.108,-.059],.008,.008,10)
    }
   }
   const rail=desk.child('Apache · side console',[side*(k?.395:.467),-.186,-.332],[.381,-side*.141,side*.189]);
   rail.box(this.hose,[0,0,0],[.119,.186,.579],.022);
   for(let i=0;i<7;i++){
    const z=-.207+i*.061;
    rail.box(this.black,[0,.097,z],[.091,.025,.05],.007);
    if(i%3)for(let j=0;j<2;j++){
     rail.tube(i===2?amber:this.steel,[j*.038-.019,.109,z],[j*.038-.019,.124,z+.006],.011,.009,7)
    }else rail.box(i===6?amber:lit,[0,.114,z],[.026,.009,.02])
   }
  }
  for(let i=-1;i<=1;i++){
   const y=i*.077,z=-.061;
   desk.tube(this.carbon,[0,y,z+.008],[0,y,z-.018],.036,.036,17);
   desk.ring(this.steel,[0,y,z-.019],.031,.002,null,18,5);
   desk.tube(this.black,[0,y,z-.017],[0,y,z-.021],.029,.029,18);
   const a=.89+i;
   desk.tube(lit,[0,y,z-.023],[cos(a)*.024,y+sin(a)*.024,z-.023],.0017,.0017,5);
   if(!L)for(let j=0;j<12;j++){
    const b=TAU*j/12;
    desk.tube(this.rim,[cos(b)*.025,y+sin(b)*.025,z-.023],[cos(b)*.027,y+sin(b)*.027,z-.023],.001,.001,4)
   }
  }
  const ctrl=desk.child('Apache · keypad',[0,-.207,-.116],[.439,0,0]);
  ctrl.box(this.black,[0,0,0],[.322,.123,.067],.015);
  for(let k=0;k<22;k++){
   ctrl.box(this.hose,[(k%11-5)*.026,(k<11?.031:-.013),-.036],[.023,.034,.021],.004);
   ctrl.box(k%7===0?lit:this.steel,[(k%11-5)*.026,(k<11?.031:-.013),-.047],[.009,.006,.002])
  }
  const stick=desk.child('Apache · cyclic grip',[0,-.431,-.187],[.154,0,0]);
  if(!k)this.cyclic=this.move(stick).node;
  stick.tube(this.cast,[0,0,0],[0,.227,-.101],.019,.024,10);
  stick.box(this.black,[0,.237,-.106],[.056,.108,.068],.019,[.237,0,0]);
  stick.box(this.hose,[0,.289,-.107],[.073,.058,.064],.024);
  stick.box(amber,[-.016,.298,-.141],[.02,.019,.014],.005);
  const lever=desk.child('Apache · collective',[.312,-.428,-.677],[.411,0,0]);
  if(!k)this.lever=this.move(lever).node;
  lever.tube(this.steel,[0,0,0],[0,.301,.144],.017,.018,9);
  lever.tube(this.black,[0,.203,.102],[0,.318,.151],.03,.031,10);
  lever.box(this.hose,[0,.311,.157],[.081,.059,.078],.016)
 }
};
Apache.prototype.crew=function(){
 const B=this.B,{dye,list}=VehicleForm;
 const suit=dye(this.matte,0x62624e),web=dye(this.matte,0x393b30),shell=dye(this.matte,0x777764);
 const brass=dye(this.matte,0x8b7446);
 for(let [i,p] of [Apache.eye,Apache.frontEye].entries()){
  const chair=B.child('Apache · seat '+i,[0,p[1]-.636,p[2]-.029]);
  chair.box(this.black,[0,.228,-.129],[.514,.741,.124],.046,[-.109,0,0]);
  chair.box(this.hose,[0,.648,-.13],[.327,.227,.123],.053);
  chair.box(this.carbon,[0,-.097,.109],[.471,.149,.467],.058);
  const seat=this.move(chair.child(i?'Observer':'Pilot'));
  this.pilot.push(seat.node);
  seat.oval(suit,[0,.209,.016],[.203,.307,.145],[-.024,0,0],18,12);
  seat.box(web,[0,.225,.054],[.352,.337,.191],.061);
  seat.tube(this.black,[0,.404,.032],[0,.609,.04],.092,.084,16);
  for(let s of [-1,1]){
   seat.wire(this.fabric,[[s*.139,.428,.009],[s*.137,.4,.105],[s*.12,.294,.158],[s*.067,.127,.16]],.024,7,9);
   seat.box(this.edge,[s*.115,.312,.171],[.065,.052,.023],.006);
   seat.box(this.fabric,[s*.087,.186,.164],[.143,.106,.049],.014);
   seat.box(brass,[s*.127,.158,.188],[.043,.014,.006]);
   seat.oval(suit,[s*.131,.003,.19],[.108,.106,.241],[.12,0,-.065*s],13,8);
   const elbow=[s*.238,.164,.179],wrist=s>0?[.3,.172,.148]:[-.015,.099,.346];
   seat.oval(suit,[s*.191,.357,.033],[.096,.101,.097],null,14,8);
   seat.tube(suit,[s*.191,.357,.033],elbow,.086,.067,12);
   seat.oval(suit,elbow,[.071,.069,.073],null,12,8);
   seat.tube(suit,elbow,wrist,.068,.041,12);
   seat.oval(this.hose,wrist,[.051,.051,.072],null,12,8)
  }
  const head=seat.child('Flight helmet',[0,.62,.059],[.018,i?.125:-.115,0]);
  head.oval(web,[0,-.026,0],[.12,.142,.139],null,18,12);
  head.oval(shell,[0,.039,-.011],[.159,.143,.181],null,22,13);
  head.oval(this.black,[0,.015,.076],[.147,.111,.124],null,16,10);
  head.oval(this.lens,[0,.019,.099],[.141,.091,.119],null,20,10);
  head.box(this.hose,[0,.125,.104],[.106,.056,.067],.017);
  head.box(this.cast,[-.077,.025,.218],[.053,.047,.048],.013);
  head.tube(this.carbon,[-.113,.086,.116],[-.077,.025,.218],.013,.019,8);
  for(let s of [1,-1]){
   head.oval(shell,[s*.14,-.003,-.022],[.041,.089,.073],null,12,9);
   head.tube(this.band,[s*.152,0,-.018],[s*.187,0,-.018],.043,.043,12)
  }
  head.wire(this.cast,[[.159,.007,-.016],[.139,-.073,.123],[.064,-.081,.184],[0,-.081,.19]],.008,7,10);
  head.oval(this.black,[0,-.079,.189],[.028,.017,.016],null,10,7)
 }
};
Apache.prototype.interior=function(view){
 this.pilot.forEach((o,i)=>o.visible=(view!==i+1));
 this.glass.opacity=view?.069:.32
};
Apache.prototype.readouts=function(state){
 const {PI,sin,cos}=Math;
 const m=this.mfd.map,c=m.image.getContext('2d'),green='#7effa1',ink='#e1faeb',gold='#ffd164';
 const text=(s,x,y,k=19,col=green)=>{
  c.fillStyle=col;c.font='600 '+k+'px Consolas,monospace';c.textBaseline='middle';c.textAlign='center';c.fillText(s,x,y)
 };
 const line=(x,y,z,w,col=green,d=2)=>{
  c.beginPath();c.strokeStyle=col;c.lineWidth=d;c.moveTo(x,y);c.lineTo(z,w);c.stroke()
 };
 const rect=(x,y,w,h,col='#060f13')=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const pixel=(x,y,r,col)=>{
  c.beginPath();c.arc(x,y,r,0,PI*2);c.strokeStyle=col;c.lineWidth=2;c.stroke()
 };
 const {yaw=0,bank=0,pitch=0,rpm=0,speed=0,vertical=0,altitude=0}=state;
 rect(0,0,1024,416);
 const heading=(Math.round(yaw*180/PI)%360+360)%360;
 c.save();c.beginPath();c.rect(86,73,339,264);c.clip();
 c.translate(256,214);c.rotate(-bank);c.translate(0,-pitch*416);
 rect(-351,-550,702,550,'#174765');rect(-351,0,702,550,'#473726');
 line(-329,0,329,0,ink,3);
 for(let j=-5;j<=5;j++){
  if(!j)continue;
  line(-58,j*37,58,j*37,ink);
  if(!(j%2))text(-5*j,87,j*37,15,ink)
 }
 c.restore();
 for(let i=-4;i<=4;i++){
  const x=256+i*49;
  line(x,46,x,62);text((heading+i*10+360)%360,x,25,17)
 }
 line(256,40,246,63,gold,4);line(256,40,266,63,gold,4);
 const alt=Math.round(altitude),v=Math.round(speed*3.6);
 for(let i=-4;i<=4;i++){
  line(63,212+i*27,79,212+i*27);line(431,212+i*27,447,212+i*27);
  if(i%2===0){text(v-5*i,41,212+i*27,16);text(alt-5*i,472,212+i*27,16)}
 }
 rect(4,188,97,49,'#092c24');rect(410,188,99,49,'#092c24');
 text(v,51,213,34,ink);text(alt,458,213,34,ink);
 text('KM/H',45,76);text('AGL',466,76);
 pixel(256,207,13,gold);line(156,205,241,205,gold,5);line(271,205,356,205,gold,5);line(256,189,256,173,gold,4);
 text('RPM '+String(Math.round(rpm*100)).padStart(3,'0')+'%',99,371,24);
 text(String(heading).padStart(3,'0')+'°',261,371,29,ink);
 text((vertical>0?'+':'')+vertical.toFixed(1)+' M/S',410,372,22);
 // Right screen, orthographic campus strip map.
 rect(516,3,506,412,'#0e271e');
 c.save();c.beginPath();c.rect(515,49,507,316);c.clip();c.translate(769,210);
 if(state.plot)state.plot(c);
 else{
  c.strokeStyle='#284635';
  for(let i=-8;i<=8;i++){line(i*52,-200,i*52,200,'#244a3a');line(-260,i*52,260,i*52,'#244a3a')}
  line(0,0,82,-144,gold,3);pixel(82,-144,18,green)
 }
 pixel(0,0,134,'#5a9e76');pixel(0,0,67,'#4a9069');
 line(0,-178,0,-126,green);line(-203,0,-133,0,green);line(135,0,203,0,green);
 line(0,-27,0,31,ink,4);line(-19,1,19,1,ink,6);line(-9,25,9,25,ink,5);
 c.restore();
 rect(516,0,508,49);rect(516,365,508,51);
 text('MAP',565,25);text(state.name||'CAMPUS',775,25,23,ink);
 text('600 M',957,25,18);text(state.mode||'PARK',649,391,25,gold);
 text('PAD '+Math.round(state.distance||0)+' M',882,391,23);
 m.needsUpdate=true
};
Apache.prototype.markings=function(){
 const B=this.B,L=this.low,{PI}=Math;
 const line=(name,s,w=512,h=64,k=45,color='#171c1b')=>this.form.decal('Apache · '+name,w,h,(c)=>{
  c.font='bold '+k+'px "Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=color;c.fillText(s,w*.5,h*.53,w*.969)
 });
 const army=line('tail legend','UNITED STATES ARMY',512,58,46);
 const code=line('fin serial','06–164',192,74,52);
 const caution=line('aft notice','DANGER   ›',288,68,49);
 const mission=this.form.decal('Apache · survey badge',192,192,(ctx)=>{
  ctx.translate(96,96);
  ctx.strokeStyle='#ccb97e';ctx.fillStyle='#30352d';ctx.lineWidth=7;
  ctx.beginPath();ctx.arc(0,0,82,0,PI*2);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#ae9e67';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,69,0,PI*2);ctx.stroke();
  ctx.fillStyle='#ddd1af';ctx.beginPath();ctx.moveTo(0,-62);ctx.lineTo(17,-14);ctx.lineTo(60,6);ctx.lineTo(19,6);
  ctx.lineTo(7,46);ctx.lineTo(-7,46);ctx.lineTo(-19,6);ctx.lineTo(-60,6);ctx.lineTo(-17,-14);ctx.fill()
 });
 const edge=this.at;
 for(let s of [1,-1]){
  const angle=[0,PI/2*s,0];
  const mark=(m,z,w,k,v0,v1)=>{
   B.patch(m,L?14:26,4,(u,v)=>edge((s===1?0:.5)+(v0+v*v1)*s,z+(.5-u)*s*w,.008),false)
  };
  mark(army,-3.255,2.5,s,.003,.035);
  mark(caution,-7.092,.636,s,.005,.052);
  B.plane(code,[.126*s,2.618,-9.031],.574,.196,angle);
  const at=this.cheeks[s===1?0:1];
  B.patch(mission,6,4,(u,v)=>at(1.922+(.5-u)*.365*s,1.122+v*.346,.011),false);
  if(!L){
   const riv=this.band;
   for(let z of [-.579,1.491,1.968,2.613]){
    const p=at(z,1.55,.016);
    B.plane(riv,p,.027,.018,angle);
    B.plane(riv,[p[0],p[1]-.021,p[2]],.053,.007,angle)
   }
  }
 }
};
