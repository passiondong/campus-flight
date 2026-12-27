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
  if(n==='KRGH · Roof Courts'||kind!=='pitch'||!typical[s]||r.length<4||A<50)continue;
  let [[x,z],[a,b],[u,v]]=r,w=Math.hypot(x-a,z-b),d=Math.hypot(a-u,b-v),angle=Math.atan2(b-z,a-x);
  if(d>w){[w,d]=[d,w];angle+=PI/2}
  if(A<w*d*.72||w<8||d<4)continue;
  let X=(x+u)/2,Z=(z+v)/2;
  if(Math.max(Math.abs(X),Math.abs(Z))>D.r-5)continue;
  let [L,B]=typical[s];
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
  c.save();c.translate(m.x,m.z);c.rotate(m.angle);
  let col=m.s==='basketball'?'#437461':m.s==='tennis'?'#3c8069':m.s==='beachvolleyball'?'#d2bb8e':'#618988';
  c.fillStyle=m.s==='table_tennis'?'#6e9089':col;c.fillRect(-m.w*.5-.2,-m.d*.5-.21,m.w+.4,m.d+.42);c.restore()
 }
}
function courtLines(s,hall=false){
 const c=canvas(1024,512),cream='#fff9e1',bb=s==='basketball',ten=s==='tennis',vb=s==='volleyball',bd=s==='badminton',sand=s==='beachvolleyball';
 const W=bb?31.8:ten?36:bd?17:vb||sand?24:32,H=bb?18.1:ten?18.1:bd?8.6:vb||sand?15.3:16;
 const L=(bb?28:ten?23.77:bd?13.4:vb?18:sand?16:30.5)*.5,B=(bb?15:ten?10.97:bd?6.1:vb?9:sand?8:15.25)*.5;
 c.fillStyle=hall?'#bb925c':bb?D.k==='seu'?'#436c5c':'#9c5a4c':ten?'#3e8167':sand?'#d5bf91':vb?'#4d8181':'#587f70';
 c.fillRect(0,0,1024,512);
 c.scale(1024/W,512/H);c.translate(W*.5,H*.5);
 c.strokeStyle=cream;c.lineWidth=bb?.083:.072;
 c.fillStyle=hall?'#cd9462':bb?D.k==='seu'?'#578472':'#bf735b':ten?'#466d91':vb?'#c67857':sand?'#dfc89e':'#61937b';
 c.fillRect(-L,-B,2*L,2*B);
 if(bb){
  if(hall){
   for(let i=0;i<111;i++){
    c.fillStyle=i%3===1?'#eeca872b':'#9458131a';c.fillRect(-L,-B+i*15/111,28,.129)
   }
   c.strokeStyle='#4b342a';c.fillStyle='#368671'
  }else c.fillStyle=D.k==='seu'?'#be5b4e':'#537f73';
  for(let a of [-1,1]){
   c.fillRect(a*L,-2.45,-a*5.8,4.9);
   c.beginPath();c.arc(a*(L-5.8),0,1.8,-PI/2,PI/2,a>0);c.fill();c.stroke();
   c.beginPath();c.arc(a*(L-5.8),0,1.8,-PI/2,PI/2,a<0);c.setLineDash([.34,.41]);c.stroke();c.setLineDash([]);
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
 if(s!=='netball')road(c,[[0,-B],[0,B]],.083,cream);
 const t=texture(c);t.anisotropy=8;return t
}
function hoopModel(rich){
 const a=new ModelParts(),white=0xf1f0e7,red=0xcb3d22,steel=0x335957;
 // Rim centre at (0,3.05,0). Out of bounds is along positive X.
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
