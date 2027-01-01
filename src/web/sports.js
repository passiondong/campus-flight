'use strict';
// Court markings remain crisp close to the ground. Clip every rectangle
// against the actual height-field triangles, including their diagonal.
let playAreas=[];
function groundPatch(sheet,x,z,w,h,angle,rise=.032,colour=0xffffff){
 const dx=D.r*2/(D.g-1),c=Math.cos(angle),s=Math.sin(angle);
 const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+(u*w*c-v*h*s)/2,z+(u*w*s+v*h*c)/2]);
 const pt=([u,v])=>[u,height(u,v)+rise,v],uv=([u,v])=>[.5+((u-x)*c+(v-z)*s)/w,.5-((v-z)*c-(u-x)*s)/h];
 function emit(q){
  for(let i=1;i+1<q.length;i++){
   let a=q[0],b=q[i+1],d=q[i];
   if(Math.abs(cross2(a,b,d))<.000005)continue;
   sheet.tri(pt(a),pt(b),pt(d),colour,[...uv(a),...uv(b),...uv(d)])
  }
 }
 const zs=p.map(a=>a[1]);
 for(let Z=dx*Math.floor(Math.min(...zs)/dx);Z<Math.max(...zs);Z+=dx){
  const section=clipSide(clipSide(p,0,-1,-Z),0,1,Z+dx);
  if(section.length<3)continue;
  let xs=section.map(t=>t[0]);
  for(let X=dx*Math.floor(Math.min(...xs)/dx);X<Math.max(...xs);X+=dx){
   const row=clipSide(clipSide(section,-1,0,-X),1,0,X+dx);
   if(row.length<3)continue;
   emit(clipSide(row,1,1,X+Z+dx));emit(clipSide(row,-1,-1,-X-Z-dx))
  }
 }
}
function courtPanels(){
 const all=[];
 const typical={basketball:[31.8,18.1],tennis:[36,18.1],volleyball:[24,15.3],badminton:[17,8.6],beachvolleyball:[24.2,14.8],netball:[32,16],table_tennis:[13.8,7.6]};
 for(let [kind,ps,s,r,n,A] of D.areas){
  if(D.k==='seu'&&!s&&n==='排球场')s='volleyball';
  if(n==='KRGH · Roof Courts'||kind!=='pitch'||!typical[s]||r.length<4||A<50)continue;
  let [[x,z],[a,b],[u,v]]=r,w=Math.hypot(x-a,z-b),d=Math.hypot(a-u,b-v),angle=Math.atan2(b-z,a-x);
  if(d>w){[w,d]=[d,w];angle+=PI/2}
  if(A<w*d*.72||w<8||d<4)continue;
  let X=(x+u)/2,Z=(z+v)/2;
  if(Math.max(Math.abs(X),Math.abs(Z))>D.r-5)continue;
  let [L,B]=typical[s];
  // Juyuan's mapped volleyball parcel includes a bank of four grey
  // tennis courts on its south half. Fit both rows to the survey edges
  // instead of packing volleyball markings across the whole polygon.
  if(D.k==='seu'&&n==='排球场'&&Math.hypot(X+420,Z-684)<2){
   const split=1.048;
   for(const [sport,start,end,rows]of [['tennis',-d/2,split,4],['volleyball',split,d/2,6]]){
    const v=(start+end)/2,[L,B]=typical[sport];
    all.push({s:sport,ps,X:X-Math.sin(angle)*v,Z:Z+Math.cos(angle)*v,
     w:end-start,d:w,angle:angle+PI/2,cols:1,rows,A,L,B})
   }
   continue
  }
  // A single rectangle sometimes represents a bank of parallel courts.
  // Fit a whole-number layout along both orientations.
  function estimate(w,d){
   let cols=Math.max(1,Math.round(w/L)),rows=Math.max(1,Math.round(d/B));
   let rating=Math.abs(Math.log(w/cols/L))+Math.abs(Math.log(d/rows/B));
   if(w/cols<d/rows*1.28)rating+=1;
   return {cols,rows,rating}
  }
  const a0=estimate(w,d),a1=estimate(d,w);
  let turn=a1.rating+.075<a0.rating&&d>=L*.88;
  let {cols,rows}=turn?a1:a0;
  if(turn){[w,d]=[d,w];angle+=PI/2}
  if(w/cols<d/rows*1.18&&cols>1)cols--;
  if(D.k==='seu'&&s==='basketball'&&Math.hypot(X+426.15,Z-597)<2){
   cols=3;rows=4
  }
  // The Taoyuan aerial shows two rows of seven north-south courts.
  // Rotate the mapped plot without moving any edge. One game fits
  // in each of the two larger sand enclosures immediately to its east.
  if(D.k==='seu'&&n==='桃园排球场'){
   if(w>d){[w,d]=[d,w];angle+=PI/2}
   cols=2;rows=7
  }
  if(D.k==='seu'&&s==='beachvolleyball'&&Math.abs(X-856)<2&&Math.abs(Z+498)<2){
   if(w<d){[w,d]=[d,w];angle+=PI/2}
   cols=2;rows=1
  }
  // Only the venue polygon is known. Leave room for unmodelled activities.
  if(s==='table_tennis'){cols=Math.min(4,cols);rows=Math.min(4,rows)}
  if(s==='basketball'&&w<21)cols=rows=1;
  all.push({s,ps,X,Z,w,d,angle,cols,rows,A,L,B})
 }
 playAreas=[];
 for(let a of all.sort((u,v)=>u.A-v.A)){
  if(all.some(t=>t!==a&&t.s===a.s&&t.A<a.A*.6&&inside(t.X,t.Z,a.ps)))continue;
  const {s,X,Z,w,d,angle,rows,cols,L,B}=a,C=Math.cos(angle),S=Math.sin(angle);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   let U=((i+.5)/cols-.5)*w,V=((j+.5)/rows-.5)*d,x=X+C*U-S*V,z=Z+S*U+C*V;
   if(!inside(x,z,a.ps)||playAreas.some(m=>m.s===s&&Math.hypot(m.x-x,m.z-z)<Math.min(6.4,.35*B)))continue;
   let W=w/cols,H=d/rows;
   if(s==='basketball'&&(W<19||H<9))continue;
   playAreas.push({x,z,w:W-.07,d:H-.07,angle,s,L,B,c:C,t:S})
  }
 }
}
function sportsPaint(c){
 courtPanels();CourtPark.fit();CourtPark.paint(c);
 for(const m of playAreas){
  if(m.temporaryCourt)continue;
  c.save();c.translate(m.x,m.z);c.rotate(m.angle);
  let col=m.s==='basketball'?'#437461':m.s==='tennis'?D.k==='seu'?'#218e65':'#3c8069':m.s==='beachvolleyball'?'#d2bb8e':'#618988';
  if(D.k==='seu'&&m.s==='tennis'&&Math.abs(m.x-824)<62&&Math.abs(m.z-184)<83)col='#1da873';
  if(D.k==='seu'&&m.x< -360&&m.x> -480&&m.z>640&&m.z<730)col=m.s==='tennis'?'#999b9f':'#4b947d';
  c.fillStyle=m.s==='table_tennis'?'#6e9089':col;c.fillRect(-m.w*.5-.2,-m.d*.5-.21,m.w+.4,m.d+.42);c.restore()
 }
}
function courtLines(s,hall=false,ju=false,roof=false,tao=false,mei=null){
 const key=JSON.stringify(['lines',s,hall,ju,roof,tao,mei?.w,mei?.d]);
 return campusSheet(key,()=>paintLines(s,hall,ju,roof,tao,mei))
}
function paintLines(s,hall,ju,roof,tao,mei){
 const c=canvas(1024,512),cream='#fff9e1',bb=s==='basketball',ten=s==='tennis',vb=s==='volleyball',bd=s==='badminton',sand=s==='beachvolleyball';
 const W=mei?mei.w:ju?(ten?34.661:32.564):bb?31.8:ten?36:bd?17:tao?33.74:vb||sand?24:32;
 const H=mei?mei.d:ju?(ten?20.713:13.808):bb?18.1:ten?18.1:bd?8.6:tao?(sand?30.6:14.43):vb||sand?15.3:16;
 const L=(bb?28:ten?23.77:bd?13.4:vb?18:sand?16:30.5)*.5,B=(bb?15:ten?10.97:bd?6.1:vb?9:sand?8:15.25)*.5;
 c.fillStyle=hall?'#bb925c':bb?D.k==='seu'?'#537755':'#9c5a4c':ten?D.k==='seu'?'#159561':'#3e8167':sand?'#d5bf91':vb?ju?'#459278':D.k==='seu'?'#5e856c':'#4d8181':'#587f70';
 if(mei)c.fillStyle='#1da873';
 if(ju)c.fillStyle=ten?'#a1a2a3':'#4d987f';
 if(roof)c.fillStyle='#50814e';
 c.fillRect(0,0,1024,512);
 c.scale(1024/W,512/H);c.translate(W*.5,H*.5);
 c.strokeStyle=cream;c.lineWidth=bb?.083:.072;
 c.fillStyle=hall?'#cd9462':bb?D.k==='seu'?'#578472':'#bf735b':ten?D.k==='seu'?'#247fbe':'#466d91':vb?ju?'#5f9ba9':D.k==='seu'?'#8f9d69':'#c67857':sand?'#dfc89e':'#61937b';
 if(bb&&!hall&&D.k==='seu')c.fillStyle='#537856';
 if(mei)c.fillStyle='#1d96d5';
 if(ju)c.fillStyle=ten?'#747e88':'#91a16d';
 if(roof)c.fillStyle=ten?'#a85846':'#588753';
 c.fillRect(-L,-B,2*L,2*B);
 if(tao&&sand){
  let seed=467;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  for(let i=0;i<13400;i++){
   c.fillStyle=['#96653533','#ffebad63','#ae8b534b','#faeace7a'][i%4];
   c.fillRect((r()-.5)*W,(r()-.5)*H,.061+r()*.081,.047+r()*.087)
  }
  c.strokeStyle='#577989';c.lineWidth=.074
 }
 if(bb){
  if(hall){
   for(let i=0;i<111;i++){
    c.fillStyle=i%3===1?'#eeca872b':'#9458131a';c.fillRect(-L,-B+i*15/111,28,.129)
   }
   c.strokeStyle='#4b342a';c.fillStyle='#368671'
  }else c.fillStyle=D.k==='seu'?'#be5b4e':'#537f73';
  for(let a of [-1,1]){
   c.fillRect(a*L,-2.45,-a*5.8,4.9);
   c.beginPath();c.arc(a*(L-5.8),0,1.8,-PI/2,PI/2,a>0);if(hall||D.k!=='seu'||roof)c.fill();c.stroke();
   if(hall||D.k!=='seu'||roof){
    c.beginPath();c.arc(a*(L-5.8),0,1.8,-PI/2,PI/2,a<0);c.setLineDash([.34,.41]);c.stroke();c.setLineDash([])
   }
   c.strokeRect(a*L,-2.45,-a*5.8,4.9);
   const R=6.75,side=B-.9,r=Math.asin(side/R),rim=L-1.575;
   c.beginPath();c.moveTo(a*L,-side);c.lineTo(a*(rim-R*Math.cos(r)),-side);
   c.arc(a*rim,0,R,a===1?PI+r:-r,a===1?PI-r:r,a===1);
   c.lineTo(a*L,side);c.stroke();
   c.beginPath();c.arc(a*rim,0,1.3,-PI/2,PI/2,a>0);c.stroke();
   for(let j=0;j<4;j++)for(let sign of [-1,1])c.strokeRect(a*(L-2.1-.82*j),sign*2.46,.04,sign*.21)
  }
  c.beginPath();c.arc(0,0,1.8,0,tau);c.fill();c.stroke()
 }else if(ten||bd){
  const inner=ten?4.115:2.59,service=ten?6.4:1.98;
  c.strokeRect(-L,-inner,2*L,2*inner);
  c.strokeRect(-service,-inner,2*service,2*inner);
  if(ten)road(c,[[-service,0],[service,0]],.067,cream);
  else for(let a of [-1,1]){
   road(c,[[a*service,0],[a*L,0]],.052,cream);
   road(c,[[a*(L-.76),-B],[a*(L-.76),B]],.056,cream)
  }
 }else if(vb){
  for(let a of [-1,1])road(c,[[a*3,-B],[a*3,B]],.071,cream)
 }else if(s==='netball'){
  for(let a of [-1,1]){
   road(c,[[a*L/3,-B],[a*L/3,B]],.084,cream);
   c.beginPath();c.arc(a*L,0,4.9,-PI/2,PI/2,a>0);c.stroke()
  }
  c.beginPath();c.arc(0,0,.45,0,tau);c.stroke()
 }
 c.strokeRect(-L,-B,2*L,2*B);
 if(mei)for(const sign of [-1,1])road(c,[[sign*L,0],[sign*(L-.13),0]],.056,cream);
 if(!mei&&s!=='netball'&&!(tao&&sand))road(c,[[0,-B],[0,B]],.083,cream);
 const t=texture(c);t.anisotropy=8;return t
}
function hoopModel(rich,field=false){
 const a=new ModelParts(),white=0xf1f0e7,red=0xcb3d22,steel=0x335957;
 // Rim centre at (0,3.05,0). Out of bounds is along positive X.
 // Square blue posts with grey backboards and a separate bracket. The
 // support foot sits beyond the end line. Leave the actual rim unchanged.
 if(field){
  a.cuboid(2.732,.078,0,.531,.11,.468,0x4c80a1);
  a.cuboid(2.732,1.957,0,.271,3.798,.243,0x286496);
  a.cuboid(2.73,3.831,0,.839,.078,.386,0x316c97);
  a.cuboid(2.712,1.069,0,.362,2.041,.364,0x203f83);
  a.cuboid(1.548,3.028,0,2.339,.11,.12,0x316491);
  a.cuboid(.255,3.036,0,.284,.075,.141,red);
  for(const e of [-1,1]){
   a.cuboid(.396,3.45+e*.521,0,.098,.056,1.854,0x1a3650);
   a.cuboid(.392,3.451,e*.891,.083,1.062,.04,0x243e52)
  }
  if(rich){
   const local=new Site({x:0,h:0,y:0,z:0},-1,null,a,null);
   for(let e of [-1,1]){
    a.cuboid(.342,3.274,e*.278,.037,.468,.042,white);
    a.cuboid(.342,3.274+.219*e,0,.037,.043,.588,white);
    const c=0x31669b;
    brace(local,[.414,3.94,e*.854],[1.53,3.053,e*.135],.026,c,5);
    brace(local,[.46,3.071,e*.112],[2.44,3.806,e*.114],.044,c,5);
    brace(local,[1.548,3.495,e*.139],[2.319,3.047,e*.107],.034,c,5);
    brace(local,[2.286,3.761,e*.115],[2.635,3.044,e*.121],.044,c,5)
   }
  }
 }else{
  a.cuboid(1.85,.15,0,1.19,.36,.94,steel);
  a.cuboid(1.97,1.67,0,.23,3.17,.26,steel);
  a.cuboid(1.11,3.08,0,1.69,.15,.17,steel);
  a.cuboid(.389,3.453,0,.071,1.05,1.81,white);
  a.cuboid(.345,3.4,0,.033,.67,1.37,0xd1dad6);
  a.cuboid(.263,3.037,0,.23,.07,.23,red);
  if(rich){
   a.cuboid(.319,3.324,0,.033,.45,.615,red);
   a.cuboid(.295,3.324,0,.031,.36,.524,0xeae6dc);
   for(let y of [2.927,3.977])a.cuboid(.38,y,0,.107,.046,1.86,steel);
   for(let z of [-.902,.902])a.cuboid(.377,3.451,z,.11,1.075,.042,steel);
   a.cuboid(1.97,1.11,0,.32,1.88,.34,0x31566e);
   for(let j of [-1,1])a.cuboid(1.82,.364,j*.43,.8,.09,.09,white)
  }
 }
 const n=rich?18:8;
 const ring=(i,r,y)=>[r*Math.cos(i*tau/n),y,r*Math.sin(i*tau/n)];
 for(let i=0;i<n;i++){
  a.quad(ring(i,.237,3.075),ring(i+1,.237,3.075),ring(i+1,.208,3.075),ring(i,.208,3.075),red);
  a.quad(ring(i,.237,3.074),ring(i+1,.237,3.074),ring(i+1,.237,3.035),ring(i,.237,3.035),red);
  if(rich){
   for(let sign of [-1,1])a.quad(ring(i,.225,3.052),ring(i+.12,.225,3.052),ring(i+sign*3+.17,.14,2.642),ring(i+sign*3,.14,2.642),white);
   a.quad(ring(i,.141,2.636),ring(i+1,.141,2.636),ring(i+1,.141,2.648),ring(i,.141,2.648),white)
  }
 }
 return a.geometry()
}
