'use strict';
// Three distinct sports grounds. The track centrelines and bearings come
// from the existing polygons. Local +U is towards the north end, +V east.
const SEUFields=(()=>{
 const plans=new WeakMap(),aprons=[],overlays=new WeakMap();
 function prepare(d){
  if(d.k!=='seu'||plans.has(d))return;
  const plots=[];
  for(const [kind,,,r] of d.areas){
   if(kind!=='track'||r?.length!==4)continue;
   const [[a,b],[c,e],[f,g]]=r;
   if(Math.hypot(c-a,e-b)<140)continue;
   const x=(a+f)/2,z=(b+g)/2,ang=Math.atan2(e-b,c-a)-PI;
   const h=Math.round(height(x,z)*10),C=Math.cos(ang),S=Math.sin(ang);
   const k=x<0?'ju':z<0?'tao':'mei';
   plots.push({x,z,ang,k,C,S,h:h*.1});
   // Flatten the infield without displacing any site, road or building.
   // The apron eases back to the untouched grid before the next street.
   const dx=d.r*2/(d.g-1);
   for(let j=0;j<d.g;j++){
    const v=j*dx-d.r-z;if(Math.abs(v)>110)continue;
    for(let i=0;i<d.g;i++){
     const u=i*dx-d.r-x;if(Math.abs(u)>90)continue;
     const A=C*u+S*v,B=C*v-S*u;
     const ex=k!=='tao'?46:B<0&&Math.abs(A)<59?71:52;
     let f=Math.min(1,(96-Math.abs(A))/8,(ex+9-Math.abs(B))/9);
     if(f<=0)continue;
     // Avoid a cross-slope across the outside lanes. Ease into the
     // paved passage before reaching the first row of basketball courts.
     if(k==='ju'&&B>43.9)f*=clamp((54.4-B)/10.5,0,1);
     const id=j*d.g+i;d.ht[id]=Math.round(lerp(d.ht[id],h,f*f*(3-2*f)))
    }
   }
  }
  plans.set(d,plots);
  const ju=plots.find(p=>p.k==='ju');
  if(!ju||typeof streetData==='undefined')return;
  const bays=streetData.seu.parking;
  if(bays.some(r=>r[4]==='ju-track'))return;
  // Sideline photos show groups of parked cars between the two fences.
  // No new drive route or implied kerb entrance. Keep all gates clear.
  for(const u of [-74,-67.7,-29.1,-19.8,-13.5,-6.7,17.6,24.1,32.3,52.95,59.35,65.75]){
   const v=47.11;
   bays.push([ju.x+ju.C*u-ju.S*v,ju.z+ju.S*u+ju.C*v,ju.ang,1,'ju-track'])
  }
 }
 // A strip of low growth separates Liangjiang South Road and the
 // engineering site. The tallest trees are grouped at the western
 // end and in a slight arc to the northeast, not across the lawn.
 function northStrip(x,z,size){
  const u=x+350,v=z+.064*u;
  if(v<417||v>517||u< -186||u>134)return size;
  const t=Math.abs(Math.sin(x*.421-z*4.809));
  const west=clamp((-u-7)/56,0,1);
  const w=clamp((v-418)/16,0,1)*clamp((517-v)/14,0,1)*
   clamp((u+186)/45,0,1)*clamp((134-u)/34,0,1);
  const along=v-478-.041*u+Math.max(0,u-52)*.51;
  const edge=clamp((27+west*12-Math.abs(along))/16,0,1);
  const crown=18+16*t+(43+23*west)*edge;
  return Math.min(size,lerp(80+12*t,crown,w))
 }
 function interior(x,z){
  if(D.k!=='seu')return false;
  for(const p of plans.get(D)||[]){
   const u=p.C*(x-p.x)+p.S*(z-p.z),v=p.C*(z-p.z)-p.S*(x-p.x);
   if(Math.abs(u)>98||Math.abs(v)>80)continue;
   if(p.k==='ju'&&v>45&&v<53.4&&Math.abs(u)<92.5)return true;
   if(p.k==='tao'&&v< -40&&v> -79&&Math.abs(u)<65)return true;
   if(Math.abs(u)<90.8&&Math.abs(v)<(p.k==='ju'?45.6:p.k==='tao'?53.36:48.4))return true
  }
  return x>752.2&&x<884&&z> -243&&z< -78||x>765&&x<883&&z>102&&z<264||x>737&&x<874&&z> -576&&z< -462
 }
 // The mapped pitch (area 197) is slightly south of the centre of the
 // perimeter (88). North and south penalty boxes are legible in the overhead.
 const meiPitch={u:-3.177,v:-.661,half:51.811,side:33.107,band:4};
 // Relative to the centre spot. Width, paint and band period are read
 // independently. Keep the track at its existing map origin.
 const juPitch={half:52.38,side:33.71,band:4.02};
 const pad={tao:[196,124,-3],ju:[182,94,0],mei:[182,98,0]};
 function fieldPaint(c,k,rich){
  const tao=k==='tao',mei=k==='mei',ju=k==='ju';
  // Orange Garden is constrained between the adjacent courts and path.
  const R=ju?35.64:36.5,L=ju?41.4:42.195,lane=ju?1.155:1.22,n=8,outer=R+lane*n;
  const cream='#f8f3e2';
  const oval=(r,colour,width=0)=>{
   c.beginPath();c.moveTo(-L,-r);c.lineTo(L,-r);c.arc(L,0,r,-PI/2,PI/2);
   c.lineTo(-L,r);c.arc(-L,0,r,PI/2,PI*1.5);c.closePath();
   if(width){c.lineWidth=width;c.strokeStyle=colour;c.stroke()}else{c.fillStyle=colour;c.fill()}
  };
  function line(x,z,u,v,col=cream,t=.12){c.lineWidth=t;c.strokeStyle=col;c.beginPath();c.moveTo(x,z);c.lineTo(u,v);c.stroke()}
  function rect(x,z,w,d,col){c.fillStyle=col;c.fillRect(x-w*.5,z-d*.5,w,d)}
  c.save();c.lineJoin='round';c.lineCap='butt';
  function sand(x,z,w,d){
   rect(x,z,w+.35,d+.41,'#744638');
   rect(x,z,w+.2,d+.22,'#b7a68a');
   rect(x,z,w,d,'#d7b588');
   if(!rich)return;
   c.save();c.translate(x,z);
   const shade=c.createLinearGradient(0,-d/2,0,d/2);
   for(const [at,col] of [[0,'#775135'],[.06,'#be915f'],[.21,'#d4b487'],[.67,'#e5c796'],[.93,'#d5b386'],[1,'#aa8159']])shade.addColorStop(at,col);
   rect(0,0,w,d,shade);
   let seed=194731;
   const rand=()=>((seed=(Math.imul(1103515245,seed)+12345)>>>0)>>>8)/16777216;
   for(let j=0;j<1346;j++)rect((rand()-.5)*(w-.19),(rand()-.5)*(d-.14),.03+.14*rand(),.05+.07*rand(),j%2?'#ffe8ad51':'#77461b31');
   c.restore()
  }
  if(ju){
   c.beginPath();c.moveTo(-94,-47);c.lineTo(77.91,-47);c.lineTo(78.1,-29.35);c.lineTo(88.7,-18.56);
   c.lineTo(93,0);c.lineTo(93,50);c.lineTo(-94,50);c.closePath();c.clip()
  }
  if(tao){
   c.save();c.beginPath();c.roundRect(-89.7,-53.21,179.4,106.42,15.6);c.fillStyle='#60a993';c.fill();c.restore();
   rect(0,-55,123.8,7.68,'#57a88f');
   // The athletics department diagram has north at the left. Jump runways
   // flank both straights. The west one is in front of the grandstand.
   for(let z of [-50.7,50.39]){
    rect(0,z,67.34,2.58,z<0?'#b55b4a':'#9d5b4d');
    for(let i of [-1,0,1])line(-33.5,z+i*1.22,33.5,z+i*1.22,'#fff8d6',.078);
    for(let a of [-1,1]){
     sand(a*37.58,z,8.08,4.93);
     for(let [j,x] of [31.88,22.45].entries()){
      rect(a*x,z+(.5-j)*1.22,.226,1.17,'#ffefe2');
      rect(a*(x+.15),z+(.5-j)*1.22,.066,1.17,'#813c31')
     }
    }
   }
  }else rect(0,0,ju?178.6:179.7,ju?91.3:96.4,ju?'#678255':'#4d7855');
  const red=tao?'#b25642':ju?'#b15c4c':'#b45948';
  oval(outer+.49,'#b4ad99');oval(outer+.27,'#803e35');
  oval(outer+.12,red);oval(R-.03,mei?'#ac5243':tao?'#9e493a':'#a14e3e');
  const endU=ju?70.61:tao?72.4:74.21;
  for(let q of [-1,1])rect(0,q*(R+outer)/2,endU*2,lane*n+.31,red);
  for(let j=0;j<=n;j++){
   const radius=R+j*lane;
   oval(radius,cream,rich?(j===0?.137:.094):.24);
   for(let q of [-1,1])line(-endU,q*radius,endU,q*radius,q<0?cream:'#fff6dcb6',rich?.096:.225)
  }
  for(const q of [-1,1])for(const x of [-L,L,100-L,110-L])line(-q*x,q*R,-q*x,q*outer,cream,.114);
  if(tao){
   const mark='#f7e6c5c0';
   // Fixed event surfaces only. Avoid leaving meet-day mats or loose gear.
   for(const [x,z,r]of [[57.47,21.76,1.25],[-56.43,17.43,1.066]]){
    c.beginPath();c.arc(x,z,r,0,tau);c.fillStyle='#ac9683';c.fill();
    c.strokeStyle=mark;c.lineWidth=.119;c.stroke();
    for(let i of [-1,1])line(x-Math.sign(x)*r*.96,z+i*r*.302,x-Math.sign(x)*4,z+i*1.23,mark,.072)
   }
   for(const a of [-1,1]){
    line(53,3.33*a,73.44,3.33*a,mark,.125);line(-53,2.015*a,-75.01,2.015*a,mark,.119)
   }
   line(73.44,-3.33,73.44,3.33,mark,.13);
   c.strokeStyle='#f7e6c58a';c.lineWidth=.104;c.beginPath();c.arc(53,0,17.83,-1.33,1.33);c.stroke();
   c.beginPath();c.arc(-55.75,-10.68,9.51,PI*.5,PI*1.5);c.stroke()
  }
  if(rich){
   c.save();c.font='bold 1.07px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
   for(let j=0;j<n;j++){
    const r=R+(j+.5)*lane;
    const turn=(tau*(j*lane-(j?.1:0)))/r;
    const mark=(t,a,b,col)=>line(-L-Math.sin(t)*a,-Math.cos(t)*a,-L-Math.sin(t)*b,-Math.cos(t)*b,col,.123);
    mark(turn,r-lane/2,r+lane/2,cream);
    for(const m of [-.137,.137])mark(turn+m,r-.49,r+.49,m<0?'#f6d477':'#d0e8ed');
    for(const x of [-43.83,59.09]){
     c.save();c.translate(x,-r);c.rotate(-PI/2);c.fillStyle=cream;c.fillText(j+1,0,0,.87);c.restore()
    }
    for(let i=0;i<9;i++){
     const X=-35.3+i*9.14;
     line(X,-r-.49,X,-r-.21,i%2?'#f4d381':cream,.089);
     line(X,r+.49,X,r+.21,'#f4deb0',.094)
    }
   }
   c.restore();
   for(let end of [-1,1])for(let i=0;i<14;i++){
    line(end*(i*5.53),R-.25,end*(i*5.53+.76),R-.25,'#d7d3b2',.14)
   }
  }
  // The 2026 Taoyuan opening photograph shows natural grass, not the
  // strong artificial alternation visible across the Meiyuan field.
  const W=tao?105:ju?109.19:109.361,H=tao?67.4:ju?70.56:70.628;
  if(mei)c.translate(meiPitch.u,meiPitch.v);
  c.save();
  if(ju){
   c.beginPath();c.moveTo(-L,R-.16);c.lineTo(L,R-.16);
   c.arc(L,0,R-.16,PI/2,-PI/2,true);c.lineTo(-L,-R+.16);
   c.arc(-L,0,R-.16,-PI/2,PI/2,true);c.closePath();c.clip()
  }
  c.beginPath();c.roundRect(-W*.5,-H*.5,W,H,mei?5.6:3.2);c.clip();
  // The light/dark repeat is about eight metres at Meiyuan.
  // The centre line follows the line between strips instead of their centre.
  const count=tao?16:28,strip=ju?juPitch.band:mei?meiPitch.band:W/count;
  for(let i=0;i<count;i++)rect((-count/2+i+.5)*strip,0,strip+.021,H,
    tao?(i%2?'#85944e':'#889750'):mei?(i%2?'#6d8f41':'#93ad55'):(i%2?'#6b884b':'#90a64e'));
  if(rich){
   let seed=37;
   const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)/16777216;
   if(tao)for(let i=0;i<360;i++){
    const x=(r()-.5)*W,z=(r()-.5)*H,d=.55+r()*4.5,shade=c.createRadialGradient(x,z,0,x,z,d);
    shade.addColorStop(0,i%3?'#dbb17c37':'#3e571b29');shade.addColorStop(1,'#b3bc8a00');
    rect(x,z,d*2,d*2,shade)
   }
   for(let i=0;i<28500;i++)rect((r()-.5)*W,(r()-.5)*H,.033+.235*r(),.071+.115*r(),i%2?'#fffbc318':'#17270415');
  }
  c.restore();
  const soccer=(x,z,A,B,a,full)=>{
   c.save();c.translate(x,z);c.rotate(a);
   const t=rich?(full?.147:.123):.34;
   c.strokeStyle=full&&tao?'#fff7d6e6':cream;c.lineWidth=t;
   c.strokeRect(-A,-B,2*A,2*B);
   c.beginPath();c.moveTo(0,-B);c.lineTo(0,B);c.stroke();
   c.beginPath();c.arc(0,0,full?9.15:5.1,0,tau);c.stroke();
   const dot=(u,v)=>{c.fillStyle=cream;c.beginPath();c.arc(u,v,.16,0,tau);c.fill()};
   dot(0,0);
   for(const q of [-1,1]){
    let aa=full?16.5:8.5,b=full?20.16:10.2,r=full?9.15:5.1,p=full?11:6;
    c.strokeRect(A*q,-b,-q*aa,2*b);
    if(full)c.strokeRect(A*q,-9.16,-q*5.5,18.32);
    dot(q*(A-p),0);
    const cc=q>0?PI:0,dt=Math.acos((aa-p)/r);
    c.beginPath();c.arc(q*(A-p),0,r,cc-dt,cc+dt);c.stroke();
    for(let v of [-1,1]){
     const b0=Math.atan2(-v,-q);c.beginPath();c.arc(q*A,v*B,.96,b0-PI/4,b0+PI/4);c.stroke()
    }
   }
   c.restore()
  };
  if(mei){
   soccer(0,0,meiPitch.half,meiPitch.side,0,true);
   c.translate(-meiPitch.u,-meiPitch.v)
  }else soccer(0,0,tao?49.5:juPitch.half,tao?30.46:juPitch.side,0,true);
  if(!tao){
   // Both secondary tracks have their sand areas in the south curve.
   // The Orange Garden pit is wider. The approach is across the infield end.
   const x=ju?-60.32:-61.601,v=ju?12.54:12.823,w=ju?7.32:6.569,d=ju?7.6:6.184;
   sand(x,v,w,d);
   const edge=v-d/2;
   for(let j=-1;j<=1;j++){
    const u=x+j*1.28;
    line(u,-24.26,u,edge-.08,cream,.109);
    if(j<1){
     rect(u+.64,edge-1.25,1.19,.187,'#fff6ed');
     rect(u+.64,edge-1.11,1.19,.065,'#833822');
     rect(u+.64,edge-9.27,1.19,.159,'#fff6ed')
    }
   }
   for(let i=1;i<27;i++)line(x+1.48,edge-i,x+1.62+(i%5===0?.26:0),edge-i,'#e2d2ad',.088)
  }
  c.restore()
 }
 // The open patch in the wood south of Meiyuan is much smaller
 // than two hard courts. Avoid casting the temporary game on the map.
 function groveFloor(c){
  c.save();c.translate(821.617,535.736);c.rotate(-.389);
  const stain=(x,z,a,b,col,edge)=>{
   c.save();c.translate(x,z);c.scale(a,b);
   const fade=c.createRadialGradient(0,0,0,0,0,1);
   fade.addColorStop(0,col);fade.addColorStop(.63,edge);fade.addColorStop(1,col.slice(0,7)+'00');
   c.fillStyle=fade;c.fillRect(-1,-1,2,2);c.restore()
  };
  stain(-1,0,27.693,34.76,'#977760','#a7a478be');
  stain(-2.67,-.761,14.73,25.971,'#c39165','#c89b71cd');
  stain(6.813,4.691,10.383,23.211,'#795b37','#a5855ec7');
  for(let j=0;j<317;j++){
   const a=j*3.881251,b=Math.sqrt(j/317),u=15.49*b*Math.cos(a),v=20.872*b*Math.sin(a);
   c.fillStyle=['#5d421e24','#dfb4862b','#85733638','#95a16123'][j%4];
   c.fillRect(u,v,.29+.029*(j%27),.631+.084*(j%9))
  }
  c.restore()
 }
 function southGrove(add){
  if(D.k!=='seu'||CourtPark.always)return;
  // Refill the shoulders of the grove without planting on the paths or
  // inside the area used when a match is selected. Retain the source trees.
  const ss=visibleTrees.filter(t=>t[0]>734&&t[0]<906&&t[1]>444&&t[1]<617);
  const place=(x,z,size,n)=>{
   if(ss.some(([u,v])=>(u-x)**2+(v-z)**2<15.795))return;
   if(x<772||z<454.913||z>596.731||x>872-.435*Math.max(0,z-539))return;
   if(Math.hypot((x-821.51-.35*(z-536))*.98,(z-536)*.714)<17.202)return;
   const len=visibleTrees.length;
   add(x,z,size,n,undefined,true);
   if(len!==visibleTrees.length)ss.push(visibleTrees.at(-1))
  };
  for(let j=0;j<23;j++)for(let i=0;i<19;i++){
   const x=773.26+i*5.866+1.958*Math.sin(i*3.667+j*9.243),z=456.16+j*6.399+1.616*Math.cos(i*8.74+j*3.653);
   if(j%7===3&&i%3===0)continue;
   const k=(j*27+i*13+j*i*2)%49;
   place(x,z,78+k,k%5?1:0)
  }
 }

 function paint(c,x,z){
  const p=plans.get(D)?.find(p=>Math.hypot(x-p.x,z-p.z)<2);
  if(!p)return false;
  c.save();c.translate(p.x,p.z);c.rotate(p.ang);fieldPaint(c,p.k,false);c.restore();
  return true
 }


 function raised(s,x,z,w,d,low,high,deck=false){
  const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>s.pt(x+a*w/2,z+b*d/2));
  addShape(p,low+s.base,high+s.base,deck?()=>s.base+high:null)
 }
 function surface(p){
  const [w,d,v]=pad[p.k],res=quality>=1?3072:1536;
  const c=canvas(res,Math.round(res*d/w));
  c.translate(res/2,c.canvas.height/2);c.scale(res/w,c.canvas.height/d);c.translate(0,-v);
  fieldPaint(c,p.k,true);
  const map=texture(c);map.anisotropy=8;
  const mat=new T.MeshLambertMaterial({map,alphaTest:.47,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const floor=new Batch();groundPatch(floor,p.x-p.S*v,p.z+p.C*v,w,d,p.ang,.049);
  const o=floor.build(mat,false,false);
  if(o){
   seasonal(mat,'paving');o.name='Jiulonghu track · '+p.k;
   if(!overlays.has(world))overlays.set(world,[]);
   overlays.get(world).push({o,p,w,d,v})
  }
 }
 // The terrain already carries fieldPaint at map resolution. A sliver
 // on the horizon does not need the second, 3K layer of sand and lane ink.
 function distant(eye,hide){
  const layers=overlays.get(world);
  if(!layers)return;
  for(const {o,p,w,d,v} of layers){
   const dx=eye.x-p.x,dz=eye.z-p.z;
   const u=Math.max(0,Math.abs(dx*p.C+dz*p.S)-w*.5);
   const t=Math.max(0,Math.abs(dz*p.C-dx*p.S-v)-d*.5);
   const range=clamp(Math.abs(eye.y-p.h)*7+34,88,480);
   if(u*u+t*t>range*range)hide(o)
  }
 }
 function net(batch,s,x,z,A,B,w,h,cell,colour){
  const y=height(...s.pt(x,z))-s.base,d=height(...s.pt(A,B))-s.base;
  batch.quad(s.v(x,y+w,z),s.v(A,d+w,B),s.v(A,d+h,B),s.v(x,y+h,z),colour,Math.hypot(x-A,z-B)/cell,(h-w)/cell)
 }
 function goal(s,nets,x,z,angle,mini=false){
  const g=setAxis(s,x,z,angle),t=mini?2.5:3.66,h=mini?2.04:2.44,d=mini?1.55:1.95,white=0xeeeede;
  for(const a of [-t,t]){
   g.post(a,h*.5,0,.062,h+.09,white);
   brace(g,[a,h,-.5],[a,.11,-d],.034,white,5);
   g.box(a,h,-.297,.079,.08,.66,white);
   g.box(a,.091,-d/2,.076,.075,d,white);
   const p=g.v(a,.081,0),q=g.v(a,h,0),r=g.v(a,h,-.52),k=g.v(a,.081,-d);
   nets.quad(p,q,r,k,0xf4f2de,19,10);
   raised(g,a,-d*.5,.134,d+.11,-.04,h+.08)
  }
  g.box(0,h,0,t*2+.124,.122,.121,white);
  g.box(0,.086,-d,t*2+.12,.099,.092,white);
  g.box(0,h,-.521,t*2,.061,.075,white);
  nets.quad(g.v(-t,.09,-d),g.v(t,.09,-d),g.v(t,h,-.521),g.v(-t,h,-.521),0xf3f3de,t*16,h*8);
  nets.quad(g.v(-t,h,-.52),g.v(t,h,-.52),g.v(t,h,0),g.v(-t,h,0),0xf3f3de,t*16,5);
  raised(g,0,-d+.43,2*t,.29,.004,h+.09)
 }
 function rails(s,buf,x,z,X,Z,y,h,opt={}){
  const {interval=3.24,col=0x206452,large=false}=opt;
  const n=Math.ceil(Math.hypot(X-x,Z-z)/interval);
  const pt=i=>[lerp(x,X,i/n),lerp(z,Z,i/n)];
  if(!n)return;
  for(let i=0;i<=n;i++){
   const [a,b]=pt(i),g=height(...s.pt(a,b))-s.base;
   s.post(a,g+h*.5,b,.047,h+.1,col);
   if(!i)continue;
   const [u,v]=pt(i-1),f=height(...s.pt(u,v))-s.base;
   net(buf,s,u,v,a,b,y,h,large?.151:.125,col);
   const ang=Math.atan2(b-v,a-u),mid=setAxis(s,(u+a)*.5,(v+b)*.5,ang),len=Math.hypot(a-u,b-v);
   if(y>.23)mid.box(0,(g+f)/2+y*.5,0,len+.029,y,.188,0xb8b6a4);
   for(let r of [y,h])mid.box(0,(g+f)/2+r,0,len+.041,.063,.064,col);
   if(!opt.soft)raised(mid,0,0,len+.059,.171,Math.min(f,g)-.33,Math.max(f,g)+h)
  }
 }
 // Blue-green chain link on the two sides of the Juyuan service walk.
 // Use one sheet per panel. Smoothly reduce the fine wire at a distance.
 function juFence(s,buf,x0,x1,v,rear=false){
  const n=Math.ceil(Math.abs(x1-x0)/(rear?2.79:2.55)),col=rear?0x2c614f:0x124957;
  const base=rear?.155:.483,top=rear?3.94:2.16;
  for(let i=0;i<=n;i++){
   const x=lerp(x0,x1,i/n),h=height(...s.pt(x,v))-s.base;
   s.post(x,h+top/2,v,.046,top+.128,col);
   if(!i)continue;
   const a=lerp(x0,x1,(i-1)/n),b=height(...s.pt(a,v))-s.base,half=(b+h)/2,L=Math.abs(x-a);
   const at=(t,y)=>[lerp(a,x,t),lerp(b,h,t)+y,v];
   net(buf,s,a,v,x,v,base,top+.031,.105,col);
   for(const y of [base,top])brace(s,at(0,y),at(1,y),.038,col,5);
   if(!rear){
    const u=(a+x)/2;
    s.box(u,half+.17,v,L-.015,.384,.232,i%3?0xb9b5ab:0xb3b0a9);
    s.box(u,half+.363,v,L-.008,.057,.273,0xd7d2c3)
   }
   raised(s,(a+x)/2,v,L+.044,rear?.162:.244,Math.min(b,h)-.17,Math.max(b,h)+top+.02)
  }
 }
 function juLamp(s,x,v,dir){
  const h=height(...s.pt(x,v))-s.base,H=h+8.43;
  const zinc=0x96a2ac,cast=0x4e5c6b;
  s.post(x,h+4.17,v,.092,8.71,zinc);
  s.post(x,h+.37,v,.144,.787,0x86929a);
  s.box(x,h+.136,v,.427,.32,.427,0xb9b3a7);
  s.box(x,H,v,1.926,.098,.124,cast);
  for(const q of [-1,1]){
   const u=x+q*.794;
   s.box(x+q*.166,H,v,.117,.257,.178,0x73808a);
   s.box(u,H-.152,v,.077,.293,.081,zinc);
   s.box(u,H-.386,v,.558,.276,.41,cast);
   s.box(u,H-.445,v+dir*.204,.498,.172,.051,0xe7e3ca);
   s.box(u,H-.52,v+.076*dir,.631,.064,.636,0x6d7c86);
   for(let i=-1;i<=1;i++)s.box(u+i*.147,H-.355,v-dir*.221,.044,.191,.037,0x8999a4)
  }
  raised(s,x,v,.242,.254,h-.078,H+.086)
 }
 function juWalk(s){
  const layer=s.tops,edge=45.67,far=52.603;
  const pave=(u0,u1,v0,v1,rise,col)=>groundPatch(layer,...s.pt((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,s.angle,rise,col);
  pave(-93.27,91.9,edge-.103,far,.037,0x96948e);
  // The tennis and volleyball doors face this walk further south
  // than the gate of the athletics track. Keep the paved returns
  // on the inside of the fence and out of the playing surfaces.
  for(const u of [-62.918,-29.05])pave(u-1.742,u+1.742,far,54.058,.043,0xb5afa4);
  pave(37.02,44.41,far,53.285,.046,0xb3aea3);
  for(const v of [edge+.329,far-.494]){
   pave(-92.91,91.38,v-.081,v+.081,.052,0x777874);
   pave(-92.91,91.38,v+.081,v+.219,.052,0xbdb9ab)
  }
  for(const [u,w]of [[-52.5,7],[7.5,5]])pave(u-w/2,u+w/2,44.99,edge,.054,0xb7aba0);
  for(const u of [-81,-58,-35,-11,13,36,58,81]){
   const v=far-.503;
   pave(u-.373,u+.373,v-.152,v+.152,.055,0x535858);
   for(let i=-3;i<=3;i++)pave(u+i*.09-.021,u+i*.09+.021,v-.139,v+.139,.061,0x85888a)
  }
  for(const [x,z,,used,lot] of streetData.seu.parking){
   if(!used||lot!=='ju-track')continue;
   const u=s.c*(x-s.x)+s.s*(z-s.z),y=height(x,z)-s.base;
   raised(s,u,47.11,4.478,1.852,y-.136,y+1.374)
  }
  // The 2026 touchline view includes a white camera mast.
  const x=-22.28,v=46.035,y=height(...s.pt(x,v))-s.base;
  s.post(x,y+1.83,v,.084,3.737,0xe1e4e1);
  s.box(x,y+3.65,v,1.018,.101,.122,0xdce5e0);
  for(const q of [-1,1]){
   s.box(x+q*.379,y+3.739,v,.137,.171,.079,0xb9bdb7);
   s.box(x+q*.42,y+3.851,v-.034,.212,.157,.271,0xe2e5e2,q*.54);
   s.box(x+q*.49,y+3.851,v-.155,.16,.116,.044,0x495362,q*.54)
  }
  raised(s,x,v,.193,.179,y-.09,y+3.952)
 }
 // Small freestanding practice goal visible at the east touchline.
 function juMini(s,nets){
  const g=setAxis(s,33.95,34.84,-.052),w=.817,h=.82,d=.589;
  const y=height(g.x,g.z)-g.base+.072,t=y+h,white=0xe1e2d7;
  for(const a of [-w,w]){
   const frame=[[a,y,0],[a,t,0],[a,t-.063,d*.47],[a,t-.206,d*.84],[a,y,d],[a,y,0]];
   for(let i=0;i<5;i++)brace(g,frame[i],frame[i+1],.024,white);
   nets.quad(...frame.slice(0,3).concat([frame[4]]).map(p=>g.v(...p)),white,9,7)
  }
  for(const [Y,v]of [[y,d],[t,0],[t-.063,d*.47]])g.box(0,Y,v,w*2,.048,.044,white);
  nets.quad(g.v(-w,y,d),g.v(w,y,d),g.v(w,t-.063,.47*d),g.v(-w,t-.063,.47*d),white,18,9);
  nets.quad(g.v(-w,t,0),g.v(w,t,0),g.v(w,t-.063,.47*d),g.v(-w,t-.063,.47*d),white,18,3);
  raised(g,0,d/2,w*2+.034,d,y-.1,t+.061)
 }
 function stadiumLights(s,p){
  const tao=p.k==='tao';
  for(const a of [-1,1])for(const b of [-1,1]){
   const x=(tao?75:74.01)*a,z=(tao?50.41:p.k==='ju'?43.58:45.69)*b,
    y=height(...s.pt(x,z))-s.base,H=tao?24.6:p.k==='ju'?16.4:19.38;
   const f=setAxis(s,x,z,-.43*a*b),t=tao?6:4;
   f.post(0,y+H*.49,0,.18,H+.53,0x89989c);
   f.post(0,y+1,0,.237,2.47,0x727c80);
   f.box(0,y+.31,0,.76,.87,.76,0xb6b39c);
   raised(f,0,0,.49,.49,y-.13,y+H);
   for(let j=0;j<t;j++)for(let i=0;i<2;i++){
    const u=(j-(t-1)/2)*.753;
    f.box(u,y+H-.61+i*.722,0,.645,.631,.318,0x657078);
    f.box(u,y+H-.61+i*.722,-b*.178,.553,.511,.056,0xfff8da)
   }
   for(let j=0;j<3;j++)f.box(0,y+H-1.027+j*.732,.18*b,.753*t+.05,.096,.112,0x556366)
  }
 }
 // Three low rectangular signs on the south screen can be counted both in
 // the tennis aerial and in the photographs of races at Meiyuan. The art
 // is a local sketch. Only a short legible part of the wording is retained.
 function meiScreen(s,x){
  const c=canvas(1152,1032),batch=new Batch(),w=6.111,d=1.784;
  const runner=(u,v,h,col,tilt)=>{
   c.save();c.translate(u,v);c.rotate(tilt);c.scale(h,h);
   c.fillStyle=c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.lineWidth=.095;
   c.beginPath();c.arc(.171,-.731,.083,0,tau);c.fill();
   for(const p of [[[.114,-.582],[-.029,-.316]],[[.122,-.558],[.241,-.406],[.364,-.545]],
    [[.095,-.563],[-.093,-.57],[-.247,-.489]],[[-.044,-.287],[-.194,-.073],[-.42,-.158]],
    [[-.044,-.287],[.201,-.323],[.343,-.018]]]){
    c.beginPath();for(const [x,y]of p)c.lineTo(x,y);c.stroke()
   }
   c.restore()
  };
  for(let j=0;j<3;j++){
   const z=(j-1)*14.327,y=height(...s.pt(x,z))-s.base+1.652;
   const gradient=c.createLinearGradient(0,0,1117,272);
   for(const [i,col]of [j===2?'#dfdd9b':'#acdeed','#fffbed','#f4f2cf',j?'#a6d6a2':'#ebb98d'].entries())
    gradient.addColorStop(i/3,col);
   c.fillStyle=gradient;c.fillRect(0,0,1152,344);
   for(let i=0;i<4;i++){
    c.fillStyle=['#4aa296','#a4b94d','#f5ce41','#eb8d39'][i];
    c.beginPath();c.moveTo(450,342);c.quadraticCurveTo(925,336-i*14,1152,77+i*56);c.lineTo(1152,344);c.fill()
   }
   runner(j===1?116:355,301,284,'#277396',-.218);
   runner(j===1?254:546,292,327,'#c33742',.082);
   if(j===1){
    c.font='bold italic 112px KaiTi,SimHei,sans-serif';c.fillStyle='#385c4c';
    c.fillText('阳 光 校 园',421,197,537)
   }else runner(764,312,267,'#498260',-.034);
   c.translate(0,344);
   s.box(x+.137,y,z,.143,d+.09,w+.097,0x546663);
   s.box(x+.18,y+.897,z,.176,.079,w+.177,0x9aa5a3);
   const p=(v,t)=>s.v(x+.221,y+d*t,z+w*v),lo=(2-j)/3+.002,hi=(3-j)/3-.002;
   batch.tri(p(.5,-.5),p(-.5,-.5),p(-.5,.5),0xffffff,[0,lo,1,lo,1,hi]);
   batch.tri(p(.5,-.5),p(-.5,.5),p(.5,.5),0xffffff,[0,lo,1,hi,0,hi])
  }
  const map=texture(c);map.anisotropy=6;
  const signs=batch.build(new T.MeshLambertMaterial({map,side:T.FrontSide}),false,true);
  signs.name='梅园操场 · 南侧围网展牌';
  for(const side of [-1,1]){
   const z=side*7.213,y=height(...s.pt(x,z))-s.base;
   s.post(x+.197,y+2.919,z,.078,5.948,0x415a54);
   s.box(x+.197,y+5.757,z,.127,.112,1.427,0x435552);
   for(const i of [-1,1]){
    s.box(x+.315,y+5.749,z+i*.651,.517,.119,.19,0xede9db);
    s.box(x+.555,y+5.746,z+i*.651,.063,.092,.138,0x657984)
   }
  }
 }

 function perimeter(g,p,fence,chain){
  const ju=p.k==='ju',tao=p.k==='tao',w=tao?53.28:ju?45.57:48.18,L=ju?88.7:89.7;
  const section=(a,b,u,v,h=2.98)=>rails(g,fence,a,b,u,v,.48,h,{col:tao?0x224d41:ju?0x198459:0x27664c});
  // Entrances align with the paths from each residence and the tennis precinct.
  if(ju){
   juWalk(g);
   for(const q of [-39,-11,25,48])juLamp(g,q,-w-.115,1)
  }
  if(!tao){
   for(let side of [-1,1]){
    const breaks=side>0?[-L,-56,-49,5,10,L]:ju?[-L,-67,-53,-3,4,47,58,78.1]:[-L,-67,-53,-3,4,47,58,72.3,81.2,L];
    for(let j=0;j<breaks.length;j+=2){
     if(ju&&side>0)juFence(g,chain,breaks[j],breaks[j+1],w);
     else section(breaks[j],side*w,breaks[j+1],side*w)
    }
   }
  }else{
   section(-L,w,-8,w);section(-2,w,L,w);
   for(let a of [-1,1])section(a*61,-w,a*L,-w)
  }
  for(let sign of [-1,1]){
   const edge=sign*L;
   if(p.k==='mei'&&sign<0){
    // The far fence is continuous behind the bend. Leave the two
    // walk-throughs towards the grove either side of the three signs.
    const panel=(a,b,h)=>rails(g,chain,edge,a,edge,b,.343,h,{interval:3.021,col:0x276151});
    panel(-w,-32.036,3.413);panel(-27.374,-20.41,3.413);
    panel(-20.41,20.41,4.752);panel(20.41,27.374,3.413);panel(32.036,w,3.413);
    meiScreen(g,edge);
    continue
   }
   // Keep the arc-roofed building and its front walk outside the
   // north-west corner. The gap beside the bend is a pedestrian gate.
   if(ju&&sign>0){
    section(78.1,-w,78.1,-29.35);section(78.1,-29.35,83.916,-23.427);
    section(edge,-18.56,edge,-16)
   }else section(edge,-w,edge,-16);
   section(edge,-16,edge,-4,5.14);
   section(edge,4,edge,16,5.14);section(edge,16,edge,w)
  }
 }
 function tennis(f,nets,steel){
  const courts=playAreas.filter(p=>p.s==='tennis'&&Math.abs(p.x-824)<62&&Math.abs(p.z-184)<83);
  if(courts.length!==24)return;
  const ps=courts.map(p=>[p.x,p.z]),cen=i=>ps.reduce((n,u)=>n+u[i],0)/ps.length;
  const x=cen(0),z=cen(1),a=courts[0],b={x,z,h:0,y:height(x,z)};
  const g=new Site(b,-1,null,steel,f,a.angle);
  const w=a.w+.07,d=a.d+.07;
  // The two 2022 aerial views show a double screen in the middle.
  // Keep the aisle between them clear, including its two ends.
  const aisle=1.284,door=3.035,green=0x154735;
  const lintel=(x,z,u,v,h)=>{
   const a=height(...g.pt(x,z))-g.base,b=height(...g.pt(u,v))-g.base;
   for(const y of [2.46,h])brace(g,[x,a+y,z],[u,b+y,v],.047,green,4);
   net(nets,g,x,z,u,v,2.46,h,.125,green)
  };
  for(let j=0;j<=6;j++)for(let i=0;i<4;i++){
   const X=w*(i-1.5),Z=d*(j-3),edge=j===0||j===6;
   for(const q of [-1,1]){
    const low=edge?3.814:1.172;
    rails(g,nets,X+q*3.543,Z,X+q*12.97,Z,.109,low,{interval:3,col:0x205447});
    const end=X+q*w*.5,west=!j&&q<0&&(i===1||i===3);
    const stop=end-q*(Math.abs(end)<.1?aisle:west?door:0);
    rails(g,nets,X+q*12.97,Z,stop,Z,.115,3.814,{interval:3.02,col:0x184c40});
    const x=stop-q*2.317,y=height(...g.pt(x,Z))-g.base;
    brace(g,[x,y+.143,Z],[stop-q*.063,height(...g.pt(stop,Z))-g.base+3.738,Z],.041,0x26463e,4);
    if(west)lintel(end,Z,stop,Z,3.814);
    if(j%2&&q>0){
     const u=X+q*13.025,v=height(...g.pt(u,Z))-g.base;
     g.post(u,v+4.569,Z,.107,9.181,0x4c5859);
     g.box(u,v+9.173,Z,2.61,.142,.109,0x526362);
     for(const t of [-1,1]){
      g.box(u+t*1.113,v+8.977,Z,.546,.294,.473,0x505956);
      g.box(u+t*1.113,v+8.819,Z,.492,.051,.367,0xf0efe2)
     }
    }
   }
  }
  for(const u of [-2*w,-w,-aisle,aisle,w,2*w])for(let j=0;j<6;j++){
   const z=(j-3)*d,slot=Math.abs(u)===aisle,rail=(l,r)=>rails(g,nets,u,l,u,r,.145,4.025,{interval:3,col:green});
   if(slot){
    rail(z,z+.723);
    lintel(u,z+.723,u,z+2.651,4.025)
   }
   rail(slot?z+2.651:z,z+d)
  }
  // Ball nets have a walkable margin on both sides. A white centre
  // strap holds the tape down between the two green end posts.
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
   const x=(i-1.5)*w,z=(j-2.5)*d,Y=height(...g.pt(x,z))-g.base;
   g.box(x,Y+.479,z,.044,.906,.047,0xf5f3e9);
   raised(g,x,z,.111,12.75,Y-.247,Y+1.041)
  }
  tennisShelters(g,w,d);
  for(let i=0;i<4;i++)for(let j=0;j<=6;j++){
   const U=(i-1.5)*w,V=(j-3)*d,Y=height(...g.pt(U,V))-g.base;
   restRoof(g,steel,U,V,Y,!j?[1]:j===6?[-1]:[-1,1])
  }
 }
 // West-side covered walk has three roof sections. The gaps are at
 // the two transverse paths. Sizes of the structures on the track
 // side are estimated from the opening day photograph.
 function tennisShelters(g,w,d){
  const base=(u,v)=>height(...g.pt(u,v))-g.base;
  const slab=(u,v,l,b,rise,col)=>groundPatch(g.tops,...g.pt(u,v),l,b,g.angle,rise,col);
  const mid=-d*3-4.294,paint=0xe6e5d4;
  // The mapped connector walks run at +.026. Keep their light paving
  // visible all the way through the breaks in the canopy.
  slab(-2.522,mid,4*w+5.103,8.484,.014,0x858783);
  aprons.push([g.x,g.z,g.angle,-2.522,mid,4*w+5.103,8.484],
   [g.x,g.z,g.angle,-2*w-1.911,-.39,3.865,107]);
  slab(0,0,2.585,6*d,.039,0x1da773);
  slab(-2.522,mid-4.157,4*w+5.097,.134,.033,0xbfbfb8);
  for(const [a,b]of [[-2*w,-w-1.058],[-w+4.252,w-1.633],[w+4.245,2*w]]){
   const n=Math.round((b-a)/5.87),dx=(b-a)/n;
   for(let i=0;i<=n;i++){
    const u=a+i*dx,y=base(u,mid),rise=y+3.133;
    for(let side of [-1,1]){
     const v=mid+side*3.339;
     g.box(u,y+1.522,v,.124,3.567,.123,0x587069);
     raised(g,u,v,.162,.162,y-.35,rise);
     brace(g,[u,rise+.228,mid],[u,rise-.208,v+side*.531],.073,0x62716e,4);
     brace(g,[u,y+2.266,v],[u,rise-.079,mid+side*2.434],.057,0x64726c,4);
     if(!i)continue;
     const last=u-dx,prev=base(last,mid)+3.133,end=mid+side*3.87;
     const pt=(x,h,z)=>g.v(x,h+.03,z);
     g.tops.quad(pt(last,prev+.247,mid),pt(u,rise+.247,mid),pt(u,rise-.14,end),pt(last,prev-.14,end),side<0?0xb5b9b5:0xc6c9c6);
     brace(g,[last,prev-.199,end],[u,rise-.199,end],.094,0xa9ada6,4);
     if(side>0)brace(g,[last,prev+.251,mid],[u,rise+.251,mid],.087,paint,4)
    }
   }
  }
  const x=-2*w-1.911;
  slab(x,-.39,3.865,107,.023,0x949588);
  for(const [v,col]of [[-34.74,0xaec6cf],[-27.723,0x3d5656],[-19.952,0x2674a0],[-12.679,0xbcd0da]]){
   const y=base(x,v),edge=0x496877;
   g.box(x,y+1.134,v,2.419,2.693,5.874,col);
   raised(g,x,v,2.424,5.914,y-.271,y+2.57);
   g.box(x,y+2.514,v,2.657,.134,6.075,0xc6caca);
   for(let a of [-1,1])for(let b of [-1,1])g.box(x+a*1.201,y+1.271,v+b*2.901,.124,2.535,.114,edge);
   for(let i=-10;i<=10;i++){
    g.box(x+1.221,y+1.26,v+.252*i,.063,2.372,.045,v< -31||v> -14?0x90b0be:col)
   }
   g.box(x+1.253,y+2.321,v,.068,.092,5.916,0x40565f);
   g.box(x+1.244,y+.117,v,.078,.106,5.887,0x51606b);
   g.box(x-1.216,y+1.118,v-.91,.091,2.207,1.813,0x627a84);
   g.box(x-1.272,y+1.422,v+1.341,.118,.897,1.203,0x53686b);
   for(let i=-1;i<=1;i++)g.box(x-1.344,y+1.422,v+1.341+.571*i,.042,.907,.048,0xc2cbcd)
  }
  // Open-sided shelters along the eastern half. Leave the path to the
  // track and the gap opposite the centre circle completely open.
  const z=7.991,u=4.212;
  for(let i=0;i<=10;i++){
   const v=z+i*u,t=base(x,v);
   for(const q of [-1,1]){
    const a=x+1.12*q;
    g.post(a,t+1.109,v,.056,2.571,0x525e5e);
    raised(g,a,v,.116,.116,t-.26,t+2.44);
    if(i<10)g.box(a,t+2.26,v+u*.5,.103,.165,u+.052,0x405758)
   }
   if(i<10){
    g.box(x,t+2.387,v+u*.5,2.952,.104,u+.01,paint);
    g.box(x+1.449,t+2.366,v+u*.5,.123,.171,u+.011,0xe0e9e4);
    for(let j=0;j<2;j++)g.box(x,t+2.185,v+u*(j+.15),2.513,.091,.084,0x637a76);
    g.box(x+.19,t+.459,v+u*.5,.561,.121,3.805,0x516864);
    for(const k of [.722,u-.722])g.box(x+.19,t+.216,v+k,.489,.491,.091,0x50615e);
    raised(g,x+.19,v+u*.5,.552,3.8,t-.173,t+.518)
   }
  }
 }
 function restRoof(g,steel,U,V,Y,sides){
   const u=(x,y,z)=>g.v(U+x,Y+y,V+z);
   for(const t of sides){
    g.box(U,Y+.486,V+t*.391,2.601,.088,.428,0x1c3934);
    for(let k=0;k<3;k++){
     g.box(U,Y+.542,V+t*(.233+k*.143),2.583,.05,.127,0x314740);
     g.box(U,Y+.664+.128*k,V+t*.177,2.595,.108,.044,0x283d38)
    }
    for(const a of [-1,1]){
     const x=U+a*1.143;
     g.box(x,Y+.287,V+t*.37,.054,.523,.436,0x39423f);
     g.box(x,Y+.723,V+t*.38,.072,.061,.496,0x314541);
     for(const b of [.211,.571])g.post(x,Y+.4,V+t*b,.029,.624,0x23302d)
    }
    for(let k=0;k<8;k++){
     const pt=(i,s)=>[s*1.338,2.136+.366*Math.sin(i*PI/8)+.236*i/8,t*(.054+i*.159)];
     const p=(i,s)=>u(...pt(i,s));
     steel.quad(p(k,-1),p(k+1,-1),p(k+1,1),p(k,1),k%2?0xf6f8fa:0xf1f4f4);
     const frame=(i,s)=>{const [x,y,z]=pt(i,s);return [x+U,Y+y,V+z]};
     for(let q of [-1,1])brace(g,frame(k,q),frame(k+1,q),.023,0xc5d0cd,4)
    }
   }
   for(const a of [-1,1])g.post(U+a*1.169,Y+1.062,V,.057,2.199,0x375749);
   const edge=sides.length===1;
   raised(g,U,V+(edge?sides[0]*.317:0),2.62,edge?.672:1.262,Y-.155,Y+1.13)
 }


 function seatGeometry(rich){
  const b=new Batch(),C=0xffffff;
  function panel(w0,w1,y,z,Y,Z,col){
   b.quad([-w0,y,z],[w0,y,z],[w1,Y,Z],[-w1,Y,Z],col)
  }
  // Folded bucket seat, local positive Z faces the field.
  if(!rich){
   panel(.203,.218,.402,.208,.397,-.167,C);
   panel(.216,.203,.394,-.166,.722,-.198,C)
  }else{
   // Continuous moulded shell. Curved shoulders, rolled front and a
   // narrow gap between buckets leave the stepped concrete visible.
   panel(.198,.211,.402,.212,.385,-.164,C);
   panel(.198,.185,.402,.212,.326,.199,0xe3e3e3);
   panel(.146,.162,.028,-.06,.38,.016,0x959595);
   panel(.176,.183,.05,.114,.369,-.023,0xababab);
   const curve=(i,h)=>{
    const t=i/3,y=[.381,.611,.714,.741][h];
    return [t*[.211,.216,.202,.174][h],y,[-.142,-.204,-.217,-.205][h]+.066*t*t]
   };
   for(let i=-3;i<3;i++)for(let h=0;h<3;h++){
    b.quad(curve(i,h),curve(i+1,h),curve(i+1,h+1),curve(i,h+1),h===2?0xfcfcfc:C)
   }
   for(let side of [-1,1]){
    const x=side*.211;
    b.quad([x*.94,.402,.212],[x,.385,-.164],curve(3*side,0),[x,.442,.103],0xf9f9f9);
    b.tri([x,.441,.1],curve(3*side,0),curve(3*side,1),0xf1f1f1);
    b.quad([x*.876,.326,.199],[x*.94,.402,.212],[x,.384,-.164],[x,.32,-.14],0xd9d9d9)
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(b.c,3));geo.computeVertexNormals();return geo
 }
 // The 2018 repair schedule specifies six 80 m lanes below the stand.
 // The long side windows, white colonnade, rising ceiling, blue frames
 // and tiled aisle follow the university's 2015 indoor meet photographs.
 // The openings and the small rooms at the ends are approximate.
 function indoorTrack(g){
  const track=-64.741,half=49.816,edge=-59.496,wall=-74.341,column=-69.789;
  const chalk=0xe8e7df,ivory=0xd0d0c7,base=0x958a74,iron=0x566671,blue=0x395363;
  const b=(...a)=>g.box(...a);
  const solid=(x,z,w,d,lo,hi,c)=>{
   b(x,(hi+lo)*.5,z,w,hi-lo,d,c);
   raised(g,x,z,w,d,lo,hi)
  };
  // No openings in the deck connect the runners to the upper aisles.
  // The side lobbies line up with the gaps beyond the two outer stairs.
  const floor=.114,roof=5.512,eaves=2.776;
  b(0,-.756,-66.959,2*half,1.724,14.983,base);
  raised(g,0,-66.974,half*2,14.97,-1.654,floor,true);
  for(const q of [-1,1]){
   solid(q*53.188,-67.108,6.898,14.883,-1.382,3.303,0xb7b3aa);
   solid(q*49.653,-67.011,.359,14.841,-.306,5.611,ivory);
   b(q*49.469,.266,-66.891,.053,.337,14.747,base);
   solid(q*47.096,wall,6.032,.396,-.61,roof+.26,chalk);
   // Short return and the upper glazing facing the back of each wing.
   solid(q*53.119,-69.937,6.546,9.195,3.262,5.777,ivory);
   const X=q*46.899;
   for(let f of [-1,1]){
    const z=wall+f*.231;
    b(X,4.351,z,4.075,1.114,.109,blue);
    for(let j=-2;j<=2;j++){
     b(X+j*.79,4.365,z+f*.065,.731,.985,.059,0x638998);
     b(X+j*.79,4.631,z+f*.104,.806,.047,.044,blue)
    }
    b(X,3.777,z,4.367,.139,.494,ivory)
   }
   b(q*47.19,.064,-58.166,3.636,.093,3.082,0xc4bdae);
   for(let j=-2;j<=2;j++)b(q*47.19+j*.684,.116,-58.166,.013,.009,3.056,0x949291)
  }
  // Surface markings are in metres. Run-outs beyond the start and
  // finish stay clear for both end entrances. The cross mark is at 50 m.
  const lanes=new Batch(),cx=canvas(quality?3072:1536,quality?432:216);
  const W=half*2,L=9.816;
  cx.translate(cx.canvas.width/2,cx.canvas.height/2);cx.scale(cx.canvas.width/W,cx.canvas.height/L);
  const mark=(x,z,w,d,c)=>{cx.fillStyle=c;cx.fillRect(x-w/2,z-d/2,w,d)};
  mark(0,0,W,L,'#98645d');
  for(let i=0;i<6;i++){
   mark(0,1.22*(i-2.5),W,1.22,i%2?'#9d655c':'#9f675e');
   const h=1.22*(i-2.5);
   for(let q of [-1,1]){
    cx.save();cx.translate(q*40.872,h);cx.rotate(q<0?PI/2:-PI/2);
    cx.font='bold .82px Arial';cx.textAlign='center';cx.textBaseline='middle';
    cx.fillStyle='#f0e9de';cx.fillText(6-i,0,0,.92);cx.restore()
   }
  }
  // Soft daylight at the field windows. Break up the reflection at
  // the piers and retain the shallow dark seam adjoining the west aisle.
  const gradient=cx.createLinearGradient(0,-L*.5,0,L*.5);
  gradient.addColorStop(0,'#1c191832');gradient.addColorStop(.16,'#2c242214');
  gradient.addColorStop(.67,'#ffe5bd04');gradient.addColorStop(1,'#fff4df19');
  mark(0,0,W,L,gradient);
  for(let i=-10;i<10;i++){
   const x=(i+.5)*4.495;
   cx.save();cx.translate(x,L/2);cx.scale(1,1.742);
   const glow=cx.createRadialGradient(0,0,.13,0,0,3.462);
   glow.addColorStop(0,'#fff7ea2d');glow.addColorStop(.57,'#ffe8d414');glow.addColorStop(1,'#fff7e400');
   mark(0,-1.5,8,4,glow);
   cx.restore()
  }
  let seed=742;
  for(let i=0;i<13461;i++){
   const r=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
   mark((r()-.5)*W,(r()-.5)*L,.051,.036,i%2?'#63332830':'#d5a08c27')
  }
  for(let i=-3;i<=3;i++)mark(0,1.22*i,W,.055,'#e2d1bf');
  for(let x of [-40,40])mark(x,0,.063,7.393,'#f3eee1');
  for(let j=1;j<8;j++)for(let k=-3;k<=3;k++)
   mark(40-j*10,k*1.22,.089,j===5?.354:.198,j===5?'#f2d6a0':'#e6d7cc');
  const lo=track-L*.5,hi=track+L*.5;
  lanes.quad(g.v(-half,floor,hi),g.v(half,floor,hi),g.v(half,floor,lo),g.v(-half,floor,lo),0xffffff);
  const map=texture(cx);map.anisotropy=8;
  const rubber=lanes.build(new T.MeshLambertMaterial({map,emissive:0x362220}),false,false);
  rubber.name='Taoyuan · 80 m';partition(rubber,111,175);
  // Recessed panels and ceiling seams turn up beneath the seats.
  const lining=new Batch(),grid=canvas(384);
  grid.fillStyle='#efeee8';grid.fillRect(0,0,384,384);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   grid.strokeStyle='#989e9e';grid.lineWidth=1.93;grid.strokeRect(i*96,j*96,96,96);
   grid.fillStyle=['#e0e1dc','#dfe1df','#e1e3df','#dbddd9'][(i*5+j*3)%4];
   grid.fillRect(i*96+2,j*96+2,92,92)
  }
  const surface=(z,h,Z,H,X=-half,U=half)=>{
   const a=g.v(X,h,z),b=g.v(U,h,z),c=g.v(U,H,Z),d=g.v(X,H,Z);
   lining.quad(a,b,c,d,0xffffff,(U-X)/2.405,Math.hypot(h-H,z-Z)/2.405)
  };
  surface(hi,floor,edge+.151,floor);surface(lo,floor,wall,floor);
  surface(edge,eaves,-61.075,eaves);
  raised(g,0,-60.235,W,1.682,eaves-.01,eaves+.145);
  for(let i=0;i<8;i++){
   const h=lerp(eaves,roof,i/8);
   raised(g,0,-61.075-4.822*(i+.5)/8,W,.607,h,h+.489)
  }
  raised(g,0,-70.119,W,8.463,roof-.01,roof+.177);
  surface(-61.075,eaves,-65.897,roof);
  surface(-65.897,roof,wall,roof);
  const tilemap=texture(grid,true);tilemap.anisotropy=4;
  const soffit=lining.build(new T.MeshLambertMaterial({map:tilemap,side:T.DoubleSide,emissive:0x363530}),false,false);
  soffit.name='Taoyuan · ceiling and side aisle';partition(soffit,109,178);
  // Columns separate the polished west aisle from the running surface.
  const glass=new Batch(),bulbs=new Batch();
  const light=(x,h,z,w,d)=>{
   b(x,h+.059,z,w+.074,.084,d+.075,0x99a3a2);
   bulbs.quad(g.v(x-w/2,h,z-d/2),g.v(x+w/2,h,z-d/2),g.v(x+w/2,h,z+d/2),g.v(x-w/2,h,z+d/2),0xfffbed)
  };
  b(0,5.279,column,W,.425,.601,ivory);
  b(0,2.644,edge-.249,W,.278,.509,chalk);
  b(0,2.714,wall+.076,88.409,5.675,.149,chalk);
  b(0,.253,wall+.174,W,.309,.081,base);
  for(let i=-10;i<=10;i++){
   const x=i*4.495;
   if(i%2===0){
    solid(x,column,.552,.563,-.14,roof,chalk);
    b(x,.192,column,.603,.392,.609,0xb5b1a7)
   }
   const girder=0xdcdad2;
   b(x,eaves-.121,-60.361,.318,.268,1.593,girder);
   brace(g,[x,eaves-.089,-61.098],[x,roof-.112,-65.897],.232,girder,4);
   b(x,roof-.132,-70.117,.35,.294,8.591,girder);
   b(x,1.317,edge-.288,.399,2.765,.556,0xe7e4d9);
   b(x,.255,edge-.289,.434,.288,.583,0xb7afa1);
   for(let z of [-67.106,-71.281,-73.047]){
    light(x+2.216,roof-.061,z,.879,.368);
    if(z===-67.106)light(x-.804,roof-.061,z,.879,.368)
   }
   if(i%3===1||i%3===-1){
    b(x+1.041,roof-.074,-68.643,.786,.083,.692,0x7e8786);
    for(let j=-3;j<=3;j++)b(x+1.041,roof-.13,-68.643+j*.09,.742,.045,.032,0xb1b6b2)
   }
  }
  // The west wall is divided into offices. The blue doors stay closed.
  for(let i=-6;i<=6;i++){
   const u=i*6.522,z=wall+.195;
   b(u,1.602,z,5.707,2.971,.193,blue);
   for(let j=-2;j<=2;j++){
    const x=u+1.131*j;
    b(x,1.729,z+.112,1.076,2.638,.076,j===1?0x576b74:0x648392);
    b(x,2.684,z+.177,1.076,.061,.118,blue);
    if(j!==1)b(x,.674,z+.188,1.08,1.113,.118,chalk);
    else b(x-.406,1.191,z+.204,.046,.335,.082,0xd2d4cf)
   }
   b(u,3.16,z,5.822,.142,.299,ivory)
  }
  // The two exit bays are the only breaks in the glazed front. Use
  // a continuous contact strip to avoid gaps at every column centre.
  raised(g,0,edge-.102,91.704,.737,-.166,2.821);
  for(let i=-11;i<11;i++){
   const x=(i+.5)*4.495,dark=0x354a56;
   if(i===-11||i===10){
    for(let q of [-1,1]){
     solid(x+1.799*q,edge,.799,.241,-.127,2.754,dark);
     b(x+1.799*q,1.203,edge+.148,.654,2.326,.057,0x547383);
     b(x+q*1.454,1.31,edge-.439,.114,2.416,1.076,dark);
     b(x+q*1.454,1.31,edge+.287,.077,2.369,.618,0x4c626c);
     b(x+q*1.366,1.247,edge+.535,.066,.435,.052,0xc8cec8)
    }
    b(x,2.685,edge,4.116,.403,.246,dark);
    b(x,2.664,edge+.149,3.926,.238,.077,0x79a09f);
    continue
   }
   b(x,.308,edge,4.478,.902,.263,0xaaa699);
   b(x,.751,edge,4.226,.105,.587,ivory);
   b(x,2.711,edge,4.236,.368,.329,0x57717a);
   for(let j=-3;j<=3;j++){
    b(x+.673*j,1.677,edge,.063,1.883,.138,dark);
    if(j===3)continue;
    b(x+.673*j+.334,1.677,edge,.019,1.837,.072,iron)
   }
   for(let j=0;j<5;j++)b(x,.913+j*.396,edge,4.158,j===3?.063:.029,.159,j===3?dark:iron);
   glass.quad(g.v(x-2.095,.802,edge),g.v(x+2.095,.802,edge),g.v(x+2.095,2.599,edge),g.v(x-2.095,2.599,edge),0x7f9aa5)
   for(const h of [.829,1.689,2.526])b(x,h,edge+.132,4.227,.077,.107,0x646c6e);
   b(x+2.169,1.507,edge+.014,.236,2.913,.403,0xbcb9b2)
  }
  const panes=glass.build(new T.MeshPhongMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,
   opacity:.553,depthWrite:false,specular:0x9cb4be,shininess:58}),false,false);
  panes.name='Taoyuan · field windows';partition(panes,114,349);
  const lights=bulbs.build(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  lights.name='Taoyuan · recessed lights';partition(lights,121,215)
 }
 function stand(g){
  const reg=0xb7b3aa,concrete=0xd4cfc3,white=0xeeeae0,rail=0x626c71,dark=0x474b49;
  // The camera in the opening-ceremony photo looks west, towards the
  // Taoyuan dormitories. Keep the roof rhythm independent of seat blocks.
  const u=12.64,N=7,ext=u*3.5,top=3.27,front=-59.24,run=.75,rise=.383,back=front-8*run-1.72;
  const y2=top+8*rise;
  const ramp=(axis,x,z,start,n,depth,low,w)=>{
   const p=axis.base,hi=start,dh=(hi-low)/n;
   const ux=z-depth/2,uz=ux+n*depth;
   const deck=(a,b)=>p+hi-clamp(Math.floor((-(a-axis.x)*axis.s+(b-axis.z)*axis.c-ux)/depth),0,n)*dh;
   const ring=[[x-w/2,ux],[x+w/2,ux],[x+w/2,uz],[x-w/2,uz]].map(c=>axis.pt(...c));
   deck.flight={cx:axis.pt(x,ux)[0],cz:axis.pt(x,ux)[1],s:axis.s,c:axis.c,run:depth,count:n,high:p+hi,dh,width:w};
   addShape(ring,p+low-.33,p+hi,deck);
   for(let j=0;j<n;j++){
    const h=hi-j*dh;
    axis.box(x,h-.119,z+depth*j,w,.235,depth+.011,j%2?0xbeb9ad:0xc9c4b9);
    axis.box(x,h-.058,z+depth*(j+.459),w,.077,.022,0x7b776c)
   }
  };
  indoorTrack(g);
  for(let k of [-1,1]){
   g.box(k*53.033,1.516,-59.726,6.877,3.451,.434,reg);
   for(let v of [-1,1]){
    const x=k*53.004+v*1.602;
    g.box(x,1.621,-59.477,2.892,1.82,.112,0x46515a);
    for(let j=-3;j<=3;j++)g.box(x+.371*j,1.626,-59.386,.043,1.868,.114,0x7c8588);
    g.box(x,.72,-59.292,3.027,.118,.463,white)
   }
  }
  g.box(0,top-.18,-59.03,113.2,.358,3.991,concrete);
  g.box(0,top-.282,-57.012,113.232,.113,.088,0x898882);
  g.box(0,top-.126,-56.996,113.287,.117,.135,0xc7c3b9);
  for(let j=-38;j<=38;j++)g.box(1.435*j,top-.157,-56.915,.022,.167,.051,0x807b6e);
  raised(g,0,-58.15,113.15,2.297,top-.403,top,true);
  // Lateral stairways either side of the front platform and along the wings.
  for(let side of [-1,1]){
   for(const x of [11.87,43.25]){
    const r=setAxis(g,side*x,-56.12,side*PI/2),width=1.98,n=17,step=.384;
    ramp(r,0,.166,top,n,step,0,width);
    g.box(side*(x+1.06),top-.17,-56.13,2.21,.34,2.01,concrete);
    raised(g,side*(x+1.06),-56.13,2.27,2.084,top-.37,top,true);
    const len=n*step,edge=.997;
    for(const z of [-edge,edge]){
     const up=d=>top-d/len*top;
     const wall=(x,y,d)=>r.v(z+x,y,d);
     for(const x of [-.081,.081]){
      g.tops.quad(wall(x,-.158,-.081),wall(x,-.158,len+.02),wall(x,.073,len+.02),wall(x,top+.153,-.081),reg)
     }
     g.tops.quad(wall(-.081,-.158,len+.02),wall(.081,-.158,len+.02),wall(.081,.073,len+.02),wall(-.081,.073,len+.02),concrete);
     for(let j=0;j<=5;j++){
      const d=j*len/5;
      r.post(z,up(d)+.562,d,.038,1.032,rail)
     }
     brace(r,[z,top+.116,0],[z,.061,len],.138,concrete,4);
     for(let y of [.448,.698,1.057])brace(r,[z,top+y,0],[z,y,len],y>1?.043:.021,rail);
     r.box(z,top*.43,-1.047,.162,top*1.14,2.21,reg);
     raised(r,z,(len-2.117)*.5,.137,len+2.117,-.46,top)
    }
   }
  }
  const aisle=[-43.25,-26.43,-11.87,-4.84,4.84,11.87,26.43,43.25];
  const railRun=(x,z,X,Z)=>{
   const n=Math.ceil(Math.hypot(X-x,Z-z)/1.695);
   for(let j=0;j<=n;j++)g.post(lerp(x,X,j/n),top+.509,lerp(z,Z,j/n),.035,1.047,rail);
   for(const h of [.194,.514,.729,1.019])brace(g,[x,top+h,z],[X,top+h,Z],h>1?.04:.021,rail,5);
   for(let j=0;j<n;j++)for(let k=1;k<6;k++){
    const t=(j+k/6)/n;
    g.box(lerp(x,X,t),top+.46,lerp(z,Z,t),.025,.549,.025,0x788389)
   }
  };
  railRun(-11.87,-57.105,11.87,-57.105);
  for(const side of [-1,1]){
   railRun(14.04*side,-57.105,43.25*side,-57.105);
   railRun(45.42*side,-57.105,56.36*side,-57.105);
   for(const x of [11.87,43.25]){
    const X=(x+2.17)*side;
    railRun(side*x,-55.127,X,-55.127);
    railRun(X,-55.127,X,-57.105)
   }
  }
  const rect=(x,y,z,w,h,d,col)=>{g.box(x,y+h/2,z,w,h,d,col);raised(g,x,z,w,d,y,y+h)};
  const seats=[],accessible=world.userData.taoSeats=[];
  function bank(x1,x2,z,low,m,colour,skip=0){
   const width=x2-x1,mid=(x1+x2)/2,n=Math.max(1,Math.floor((width-.22)/.561));
   for(let row=skip;row<m;row++){
    const t=low+(row+1)*rise,cz=z-(row+.5)*run;
    // Thin stepped underside above the indoor track, rising with the seats.
    const base=low===top?t-rise-.258:low-.416;
    g.box(mid,(t+base)/2,cz,width,t-base,run+.014,reg);
    g.box(mid,t-.146,cz+run*.48,width,.094,.053,0x7b766c);
    raised(g,mid,cz,width,run+.01,base,t+.542);
    for(let i=0;i<n;i++){
     const x=x1+(i+.5)*width/n,c=Array.isArray(colour)?colour[(row+i*3)%colour.length]:colour;
     // The upper outside aisles stop at the side studios. Leave
     // space around their footprint and both rows of canopy posts.
     if(Math.abs(x)>40.119&&Math.abs(x)<44.752&&cz< -70.014)continue;
     if(Math.abs(Math.abs(x)%u-u/2)<.445&&(Math.abs(cz+73.53)<.468||Math.abs(cz+66.998)<.433))continue;
     seats.push([...g.v(x,t,cz),1,1,1,c,-g.angle]);
     if((i===0||i===n-1)&&aisle.some(u=>Math.abs(x-u)<1.25)){
      accessible.push({point:new V(...g.v(x,t+1.186,cz+.039)),facing:g.angle+PI})
     }
    }
   }
  }
  const peach=[0xff9c7a,0xfc9279,0xff9d79,0xf79572],sun=[0xffcf37,0xffd542,0xffc52f],upper=[0xfe9027,0xff9e33,0xf7952d,0xff972f];
  const gaps=[-56.24,...aisle,56.24];
  for(let j=0;j<gaps.length-1;j++){
   let q=gaps[j]+.816,F=gaps[j+1]-.816,c=Math.abs(.5*(q+F));
   bank(q,F,front,top,8,c<12?0xdf253c:c>43?sun:peach);
   if(c>43){
    bank(q,F,back,y2,4,sun);
    rect((q+F)/2,y2+.44,back-3.44,F-q,1.91,.25,concrete)
   }else if(c<5){
    bank(q,F,back,y2,10,upper,5)
   }else if(c>12&&c<24){
    if(c>22)bank(q,F,back,y2,10,upper);
    else{
     const tunnel=(q>0?F-3.41:q+3.41);
     bank(Math.min(tunnel,q>0?q:F),Math.max(tunnel,q>0?q:F),back,y2,10,upper);
     const u=(q>0?F:q),d=Math.abs(tunnel-u),X=.5*(tunnel+u);
     bank(X-d*.5,X+d*.5,back,y2,10,upper,6);
     g.box(X,y2+1.026,back-1.938,d,2.06,.195,dark);
     g.box(X,y2+.977,back-1.814,d-.855,1.955,.105,0x232c30);
     g.box(X,y2+.977,back-1.752,.046,1.955,.056,rail);
     for(let t of [-1,1])g.box(X+t*(d/2-.152),y2+1.02,back-1,.28,2.18,2.12,concrete);
     g.box(X,y2+2.161,back-1.86,d,.454,3.89,concrete);
     raised(g,X,back-1.24,d,2.22,y2-.12,y2+2.39)
    }
   }else bank(q,F,back,y2,10,upper)
  }
  for(let x of aisle){
   ramp(g,x,front-8*run+run/4,y2,16,run/2,top,1.615);
   const m=Math.abs(x)>40?4:10;
   ramp(g,x,back-m*run+run/4,y2+m*rise,m*2,run/2,y2,1.615)
  }
  g.box(0,y2-.182,back+.86,112.44,.36,1.747,concrete);
  raised(g,0,back+.86,112.44,1.747,y2-.432,y2,true);
  // Press box and shaded platform. In the frontal view the pale beam
  // continues across the side returns, with a dark reveal below it.
  for(const q of [-1,1]){
   g.box(q*4.719,y2+1.994,back+.845,.414,.451,.817,0xc6bdaf);
   g.box(q*3.909,y2+1.068,back+.46,.091,2.035,.081,0x77766f);
   for(let i=0;i<5;i++)g.box(q*(3.263-.215*i),y2+1.568,back+.038,.056,.223,.073,0x4d5956)
  }
  g.box(0,y2+1.921,back+1.05,9.556,.188,.332,0x56564e);
  g.box(0,y2+2.016,back+1.056,10.121,.095,.244,0xc8bca9);
  rect(0,y2,back-1.88,8.11,2.21,3.361,concrete);
  for(const side of [-1,1]){
   g.box(side*3.337,y2+.961,back-.153,1.126,1.914,.164,0x304048);
   g.box(side*3.337,y2+1.741,back-.042,1.135,.055,.071,rail);
   g.box(side*4.085,y2+1.109,back+.096,.217,2.192,1.83,reg);
   g.box(side*3.94,y2+1.044,back+.244,.121,1.973,.933,white)
  }
  g.box(0,y2+1.503,back-.11,5.663,.04,.127,reg);
  g.box(0,y2+2.176,back-.054,9.082,.336,2.073,white);
  g.box(0,y2+2.47,back+.96,10.71,1.014,.187,0xded9c3);
  g.box(0,y2+2.991,back+.972,10.788,.092,.297,0xaaa38f);
  g.box(0,y2+3.053,back+.874,10.82,.071,.487,0xf0eee8);
  for(let j=-5;j<=5;j++)if(j)g.box(.91*j,y2+2.462,back+1.06,.012,.971,.016,0xc0beaf);
  // Raised circular badge on the centre of the pale fascia.
  const disk=(x,y,t=.0)=>g.v(x,y2+2.478+y,back+1.073+t);
  const at=(r,i,t)=>disk(r*Math.cos(tau*i/40),r*Math.sin(tau*i/40),t);
  for(let i=0;i<40;i++){
   g.tops.tri(disk(0,0),at(.45,i),at(.45,i+1),0x674a28);
   for(let [a,b]of [[.294,.344],[.397,.445]]){
    g.tops.quad(at(a,i,.021),at(b,i,.021),at(b,i+1,.021),at(a,i+1,.021),gold)
   }
  }
  g.tops.tri(disk(-.248,.144,.016),disk(.248,.144,.016),disk(0,-.287,.016),0xffedb6);
  for(let t=-2;t<=2;t++)g.box(t*.049,y2+2.477,back+1.109,.023,.116,.021,0x8b693d);
  for(let y of [-.065,.065])g.box(0,y2+2.477+y,back+1.109,.253,.024,.023,0x8b693d);
  for(let r of [-1,1]){
   const x=r*42.46;
   rect(x,7.53,-72.302,4.16,4.53,4.116,0xc6bfae);
   g.box(x,10.53,-70.223,3.53,1.54,.134,0x40525a);
   g.box(x+r*2.11,10.53,-72.292,.132,1.54,3.57,0x44555d);
   for(let j=-1;j<=1;j++)g.box(x+1.12*j,10.53,-70.139,.072,1.566,.08,reg);
   g.box(x,12.164,-72.302,4.837,.335,4.95,white);
   g.box(x,9.649,-70.117,4.272,.247,.456,0xc3b9a5);
   g.box(x,11.499,-70.153,4.322,.132,.364,white);
   g.box(x+r*2.193,9.651,-72.303,.421,.241,4.241,0xc5bfae);
   g.box(x+r*2.174,11.488,-72.313,.337,.139,4.429,white);
   for(let j=-2;j<=2;j++){
    g.box(x+r*2.224,10.531,-72.318+.841*j,.092,1.62,.071,0x95948f);
    g.box(x+.863*j,10.527,-70.122,.053,1.632,.082,0xa49c91)
   }
   g.box(x,10.965,-70.106,3.566,.048,.078,rail);
   g.box(x+r*2.241,10.966,-72.29,.079,.048,3.72,rail);
   // Side retaining wall follows the change of level behind the end seats.
   const T0=g.v(r*44.626,6.36,-67.011),T1=g.v(r*44.626,7.903,-70.162);
   g.tops.quad(T0,T1,g.v(r*44.626,9.705,-70.162),g.v(r*44.626,6.962,-67.011),0xd6d4ca);
   brace(g,[r*44.626,6.938,-67.011],[r*44.626,9.665,-70.162],.143,0xefebe3,4);
   g.box(r*50.365,8.296,-70.846,11.509,.871,.253,0xccc8bb)
  }
  // Solid rear elevation and vent rhythm, not visible on the field side.
  g.box(0,5.241,-74.747,88.34,10.93,.669,0xc4c1b5);
  g.box(0,11.102,-74.801,88.68,1.17,.53,white);
  raised(g,0,-74.747,88.37,.66,-1.45,11.62);
  for(let i=-13;i<=13;i++){
   const x=3.188*i;
   g.box(x,3.125,-75.112,2.61,4.26,.152,0x4c6064);
   for(let a of [-1,0,1])g.box(x+a*.927,3.125,-75.226,.063,4.29,.068,0xa4a5a1);
   g.box(x,4.12,-75.317,2.61,.09,.173,0xc7c5bc);
   g.box(x,6.06,-75.25,2.96,.128,.345,0x959488)
  }
  for(let q of [-1,1]){
   g.box(q*50.27,6.529,-69.28,12.14,1.595,7.37,reg);
   g.box(q*50.27,7.69,-71.69,12.48,.35,2.52,white)
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x492616});
  tileRows(seats,seatGeometry(false),mat,{span:83,max:473,cast:false,detail:{geo:seatGeometry(true),mat,distance:130}});
  canopy(g,ext,u,N);
  standWalk(g)
 }

 function standWalk(g){
  // A pair of narrow paved bands and the broken verge can be read
  // behind the stand in plan. Returns follow the two end staircases.
  const paving=(u,v,w,d,y,col,a=0)=>groundPatch(g.tops,...g.pt(u,v),w,d,g.angle+a,y,col);
  const ash=0x83837e,tile=0xc3b9a6,curb=0xd6d0c2;
  aprons.push([g.x,g.z,g.angle,0,-81.025,118.727,13.678]);
  for(const q of [-1,1])aprons.push([g.x,g.z,g.angle,q*64.761,-71.372,14.158,31.541]);
  paving(0,-77.026,116.25,4.679,.028,tile);
  paving(0,-81.741,122.8,4.833,.026,ash);
  paving(0,-86.717,80.105,1.963,.026,0xbdb6a6);
  for(let j=-12;j<=12;j++)paving(j*3.589,-77.118,.038,4.17,.036,0x999688);
  for(let v of [-79.28,-84.091,-85.733,-87.673])paving(0,v,v< -85?80.118:122.571,.18,.039,curb);
  for(let q of [-1,1]){
   const end=q*60.34;
   paving(q*49.804,-86.506,20.155,1.973,.027,0xbdb6a6,-.092*q);
   paving(q*41.886,-82.731,2.032,7.632,.033,0xbdb6a6);
   paving(q*65.647,-75.771,11.47,20.722,.022,0xa18b7d);
   paving(end,-69.019,5.128,24.989,.031,ash);
   paving(q*55.561,-75.25,8.029,1.841,.034,tile);
   paving(q*60.374,-55.201,5.138,2.853,.036,0xb19f89);
   paving(q*58.72,-57.717,5.06,2.463,.035,0xb19f89);
   for(let i=0;i<4;i++)paving(q*(62.575+2.641*i),-83.189,.125,5.461,.04,0xf2e2cc);
   paving(q*66.54,-80.496,8.05,.123,.04,0xf2e2cc);
   if(q>0)paving(69.12,-74.386,9.692,3.297,.031,0xb39f8c)
  }
 }


 function canopy(g,edge,w,n){
  // The wide athletics day view shows eight mast tips over the
  // junctions of seven bays. The long supports run back to the posts,
  // separately from the shallow arch at the front of each fabric sail.
  const white=0xf4f3ec,bar=0xd8d6cc,tie=0x9ba6a7;
  const arch=t=>4*t*(1-t),front=-57.71,rear=-75.236,mast=-74.434;
  const spring=t=>16.782-2.641*t-.381*arch(t);
  const camber=t=>1.442-.104*t;
  const at=(x,t)=>[x,spring(t),lerp(front,rear,t)];
  const ribs=16;
  for(let j=0;j<=n;j++){
   const x=-edge+j*w,peak=[x,20.091,mast];
   g.post(x,9.694,-73.53,.236,20.533,0xc7c9c5);
   raised(g,x,-73.53,.496,.496,-.592,20.018);
   g.post(x,10.402,-66.998,.221,9.636,0xc4c4ba);
   g.post(x,14.351,-66.998,.337,.368,0xd2d3c8);
   raised(g,x,-66.998,.466,.466,5.628,15.262);
   g.post(x,17.001,mast,.127,6.179,white);
   g.post(x,20.127,mast,.143,.113,bar);
   brace(g,peak,[x,16.779,-73.533],.078,bar,6);
   brace(g,peak,at(x,.037),.069,white,6);
   brace(g,peak,at(x,.377),.058,bar,5);
   // Triangular web on both sides of a longitudinal space truss.
   const node=(i,k)=>[x+k*.251,spring(i/ribs)-(k?.398+.764*arch(i/ribs):0),lerp(front,rear,i/ribs)];
   for(let i=0;i<ribs;i++){
    brace(g,node(i,0),node(i+1,0),.085,white,5);
    for(let q of [-1,1]){
     brace(g,node(i,q),node(i+1,q),.054,bar,5);
     brace(g,node(i,i%2?q:0),node(i+1,i%2?0:q),.039,bar,4)
    }
    if(!(i%2))brace(g,node(i,1),node(i,-1),.05,tie,5)
   }
   for(let q of [-1,1]){
    if(!j&&q<0||j===n&&q>0)continue;
    const corner=[x+q*1.717,spring(.742)+.367,-70.713];
    g.tops.tri(g.v(...peak),g.v(x,16.612,-72.675),g.v(...corner),white);
    brace(g,peak,corner,.046,bar,5)
   }
   if(j===n)break;
   const pt=(u,v,dy=0)=>[x+w*u,spring(v)+arch(u)*camber(v)+dy,lerp(front,rear,v)];
   for(let i=0;i<ribs;i++)for(let k=0;k<8;k++){
    const P=(du,dv)=>g.v(...pt((i+du)/ribs,(k+dv)/8));
    g.tops.quad(P(0,0),P(1,0),P(1,1),P(0,1),k%4===0?0xf3ebd7:0xece2ce)
   }
   // Upper and lower chords with diagonal ties and an exposed back rail.
   const hi=t=>pt(t,0,.269+.471*arch(t));
   for(let i=0;i<ribs;i++){
    const u=i/ribs,v=(i+1)/ribs;
    const a=pt(u,0,-.069),b=pt(v,0,-.069),A=hi(u),B=hi(v);
    brace(g,a,b,.088,white,5);brace(g,A,B,.085,white,5);
    brace(g,i%2?A:a,i%2?b:B,.049,white,4);
    if(!(i%2))brace(g,a,A,.037,white,4);
    const p=pt(u,.037,-.073),q=pt(v,.037,-.073);
    brace(g,p,q,.061,bar,5);
    if(!(i%2)){
     brace(g,a,p,.044,bar,4);
     brace(g,p,A,.042,white,4)
    }
    for(let t of [.25,.545,.792,1]){
     brace(g,pt(u,t,-.111),pt(v,t,-.111),.053,bar,5)
    }
   }
   for(const u of [.1875,.375,.625,.8125])for(let k=0;k<4;k++)
    brace(g,pt(u,k/4,-.058),pt(u,(k+1)/4,-.058),.038,bar,4);
   for(let i=0;i<5;i++){
    const t=(i+.5)/5;
    raised(g,x+w/2,lerp(front,rear,t),w,(front-rear)/5+.013,spring(t)-.739,spring(t)+camber(t)+.752)
   }
  }
 }

 // The aerial shows a low blue court with rounded corners, between
 // the two grey courts and the smaller roofed strip. The university's
 // facility list and 2023 works identify the outdoor teaching uses.
 // Reconstruct the common edge, leaving the training floor unmarked.
 function skating(site){
  const g=setAxis(site,25.413,.295);
  const c=canvas(1024,896),floor=new Batch();
  c.fillStyle='#8a959e';c.fillRect(0,0,1024,896);
  c.translate(512,448);c.scale(1024/51.786,896/42.251);
  const panel=(x,v,r,col)=>{
   c.beginPath();c.roundRect(-x,-v,x*2,v*2,r);
   c.fillStyle=col;c.fill()
  };
  panel(24.953,18.976,4.269,'#455876');
  panel(24.553,18.573,3.866,'#6988ae');
  panel(24.146,18.173,3.465,'#799bc2');
  for(let j=-5;j<=5;j++){
   c.fillStyle='#d4e0f120';c.fillRect(j*3.971,-18.118,.028,36.236)
  }
  const map=texture(c);map.anisotropy=8;
  groundPatch(floor,g.x,g.z,51.786,42.251,g.angle,.068);
  const court=floor.build(seasonal(new T.MeshLambertMaterial({map,side:T.DoubleSide}),'paving'),false,false);
  court.name='Taoyuan · roller sports';
  // The dark rim is level with the edges of the paving. Keep two
  // entrances in the south side so the court is accessible on foot.
  const ring=[];
  for(const a of [0,1,2,3]){
   const x=a===0||a===3?20.716:-20.716,v=a<2?14.651:-14.651;
   for(let k=0;k<=10;k++){
    const t=a*PI*.5+k*PI/20;
    ring.push([x+4.07*Math.cos(t),v+4.07*Math.sin(t)])
   }
  }
  const segment=(a,b)=>{
   const [x,z]=a,[X,Z]=b;
   const s=setAxis(g,(x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x));
   const span=Math.hypot(X-x,Z-z),y=height(s.x,s.z)-g.base;
   s.box(0,y+.23,0,span+.009,.36,.112,0x435f79);
   s.box(0,y+.421,0,span+.011,.041,.128,0xc7cdd4);
   if(span>1.016||Math.abs(z-14.66)<.09)s.post(0,y+.233,0,.069,.477,0x536572);
   raised(s,0,0,span+.02,.151,y-.096,y+.529)
  };
  for(const [i,p] of ring.entries()){
   const t=ring[(i+1)%ring.length];
   if(i===10){
    const v=p[1];
    for(const [a,b] of [[p[0],15.015],[12.862,-11.902],[-14.161,t[0]]]){
     const n=Math.ceil((a-b)/1.825);
     for(let k=0;k<n;k++)segment([lerp(a,b,k/n),v],[lerp(a,b,(k+1)/n),v])
    }
   }else{
    const n=Math.max(1,Math.ceil(Math.hypot(p[0]-t[0],p[1]-t[1])/1.825));
    for(let j=0;j<n;j++)segment(p.map((v,k)=>lerp(v,t[k],j/n)),p.map((v,k)=>lerp(v,t[k],(j+1)/n)))
   }
  }
  const cy=height(...g.pt(5,20.041))-g.base;
  g.box(5,cy+.575,20.041,5.454,.132,.509,0xe2d9c6);
  g.box(5,cy+.893,20.286,5.454,.436,.077,0xddd6c5);
  for(const q of [-1,1]){
   g.box(5+q*2.261,cy+.269,20.041,.163,.587,.452,0x556368);
   for(const t of [-1,1]){
    const x=q*24.556,z=t*18.397,y=height(...g.pt(x,z))-g.base;
    g.post(x,y+4.365,z,.098,8.813,0xa4aaa9);
    g.box(x,y+8.658,z,2.46,.096,.113,iron);
    for(const r of [-1,1])g.box(x+r*.859,y+8.501,z-t*.132,.753,.423,.452,0xd5dbd9)
   }
  }
  raised(g,5,20.062,5.467,.678,cy-.27,cy+1.123)
 }
 function rangeCourt(g,nets){
  const t=setAxis(g,65.676,1.07);
  const soil=new Batch(),path=canvas(512,896);
  path.fillStyle='#999883';path.fillRect(0,0,512,896);
  path.fillStyle='#a4a392';path.fillRect(14,39,484,578);
  for(let j=1;j<9;j++){
   path.fillStyle='#dedbc09a';path.fillRect(28,j*67+36,456,1.849)
  }
  path.fillStyle='#c7c4b3';path.fillRect(10,646,493,230);
  path.fillStyle='#787a71';path.fillRect(10,650,493,4);
  groundPatch(soil,t.x,t.z,26.392,40.921,t.angle,.071);
  const mat=seasonal(new T.MeshLambertMaterial({map:texture(path),side:T.DoubleSide}),'paving');
  const site=soil.build(mat,false,false);site.name='Taoyuan · teaching range';
  for(let q of [-1,1]){
   rails(t,nets,q*13.191,-19.647,q*13.191,19.79,.276,4.85,{col:0x305647});
   rails(t,nets,q*13.164,19.784,q*1.895,19.784,.156,2.071,{col:0x385a53})
  }
  rails(t,nets,-13.181,-19.663,13.181,-19.663,.257,5.076,{col:0x315949});
  const central=-14.22;
  const white=0xe6e6dd,steel=0x979c98;
  // Paired paper faces on pale, square boards as seen in the 2022
  // university course photographs. Decorative fixtures only.
  for(let j=0;j<9;j++){
   const x=(j-4)*2.757,z=central+.337*Math.cos(j*.58);
   const h=height(...t.pt(x,z))-g.base;
   for(const q of [-1,1]){
    t.box(x+q*.788,h+.951,z,.092,1.947,.109,steel);
    brace(t,[x+q*.732,h+.176,z-.901],[x+q*.792,h+1.619,z],.048,0xc8c9c6);
    t.box(x+q*.772,h+.143,z-.386,.103,.105,1.093,0xd9d8cc)
   }
   t.box(x,h+1.449,z,2.071,1.354,.202,0xc7c7bb);
   t.box(x,h+1.455,z+.106,1.995,1.275,.039,white);
   for(const q of [-1,1]){
    const k=x+.484*q;
    for(const [r,col]of [[.369,0x415678],[.276,0xc3454b],[.149,0xecc754]]){
     const pos=(a,w)=>t.v(k+w*Math.cos(a),h+1.459+w*Math.sin(a),z+.149-.043*r);
     for(let i=0;i<16;i++)t.tops.tri(pos(0,0),pos(tau*i/16,r),pos(tau*(i+1)/16,r),col)
    }
   }
   raised(t,x,z-.364,2.062,1.17,h-.093,h+2.146)
  }
  const base=height(...t.pt(0,13.76))-g.base;
  for(const a of [-1,1]){
   for(let j=-3;j<=3;j++){
    const x=3.917*j,v=13.621+a*4.956;
    t.box(x,base+1.816,v,.178,3.943,.169,white);
    t.box(x,base+.233,v,.287,.432,.298,0x979999);
    brace(t,[x,base+2.657,v],[x,base+3.788,v-a*1.164],.059,steel);
    raised(t,x,v,.225,.226,base-.36,base+3.793)
   }
   const shell=[[12.296,3.761,5.827],[12.296,4.16,2.623],[12.296,4.287,0]];
   for(let i=0;i<2;i++){
    const v=(j,q)=>t.v(q*shell[j][0],shell[j][1]+base,shell[j][2]*a+13.621);
    t.tops.quad(v(i,-1),v(i,1),v(i+1,1),v(i+1,-1),i?0xf5f3ed:0xe2e2da);
    for(let j=-3;j<=3;j++){
     const p=k=>[3.917*j,base+shell[k][1]-.097,13.621+shell[k][2]*a];
     brace(t,p(i),p(i+1),.081,0xb6b9b4,4)
    }
   }
   t.box(0,base+3.69,13.621+a*5.81,24.648,.212,.116,white)
  }
  for(let i=0;i<=6;i++)t.box(0,base+3.607,8.677+1.649*i,23.66,.136,.129,0xb8bcbf);
  raised(t,0,13.621,24.624,11.633,base+3.557,base+4.274)
 }

 function handball(f,steel,nets,screen){
  const area=D.areas.find(a=>a[0]==='pitch'&&a[4]==='手球场');if(!area)return;
  const [[X,Z],[A,B],[U,V]]=area[3],x=(X+U)/2,z=(Z+V)/2;
  const a=Math.atan2(Z-B,X-A),site=new Site({x,z,h:0,y:height(x,z)},-1,null,steel,f,a);
  // Shared access between the two lines of pitches. The north fence
  // of the volleyball area sits about 2.1 m beyond the handball fence.
  groundPatch(steel,...site.pt(13.06,22.675),131.864,1.941,a,.031,0xb7aa96);
  skating(site);rangeCourt(site,screen);
  const g=setAxis(site,-26.349,.897),w=51.612,h=41.58,n=2;
  const c=canvas(768,1280),buf=new Batch();
  c.scale(768*n/w,1280/h);c.translate(w/(2*n),h/2);
  c.fillStyle='#8c98ab';c.fillRect(-w/n,-h,w/n*2,h*2);
  c.strokeStyle='#f1ecdf';c.lineWidth=.084;c.strokeRect(-10,-20,20,40);
  const stroke=(x,z,X,Z)=>{c.beginPath();c.moveTo(x,z);c.lineTo(X,Z);c.stroke()};
  stroke(-10,0,10,0);
  for(let q of [-1,1]){
   c.save();c.scale(1,q);stroke(-.5,13,.5,13);stroke(-.12,16,.12,16);
   for(const r of [6,9]){
    if(r>6)c.setLineDash([.15,.15]);
    c.beginPath();c.arc(-1.5,20,r,PI,PI*1.5);
    c.lineTo(1.5,20-r);c.arc(1.5,20,r,-PI/2,0);c.stroke()
   }
   c.restore()
  }
  for(let i=0;i<n;i++){
   const u=(i-(n-1)*.5)*w/n;
   groundPatch(buf,...g.pt(u,0),w/n+.024,h,a,.05);
   for(const q of [-1,1]){
    const r=setAxis(g,u,q*20,q>0?PI:0);
    const Y=height(...r.pt(0,0))-g.base;
    for(const sign of [-1,1]){
     const X=sign*1.54;
     for(let j=0;j<10;j++)r.box(X,Y+.15+j*.2,0,.08,.201,.082,j%2?0xf6efdf:0x983530);
     r.box(X,Y+.103,-.563,.06,.08,1.165,0xeee9d9);
     brace(r,[X,Y+2.03,-.413],[X,Y+.125,-1.118],.034,0xd2cbba);
     r.box(X,Y+2.017,-.202,.054,.061,.454,pearl);
     nets.quad(r.v(X,Y+.106,0),r.v(X,Y+2.04,0),r.v(X,Y+2.04,-.421),r.v(X,Y+.106,-1.13),0xd2c6a6,10,15);
     raised(r,X,-.42,.091,.91,Y-.14,Y+2.13)
    }
    for(let j=0;j<15;j++)r.box((j-7)*.21,Y+2.077,0,.211,.084,.081,j%2?0xf4efde:0x9b302e);
    nets.quad(r.v(-1.54,Y+.12,-1.132),r.v(1.54,Y+.12,-1.132),r.v(1.54,Y+2.033,-.416),r.v(-1.54,Y+2.033,-.416),0xe2cfb5,25,16);
    raised(r,0,-.937,3.11,.18,Y-.16,Y+2.106)
   }
  }
  const map=texture(c);map.anisotropy=8;
  const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide});
  buf.build(mat,false,false).name='Taoyuan · handball';seasonal(mat,'paving');
  for(let j=0;j<24;j++){
   const X=(j-11.5)*2.156,Z=-h*.5-.061,y=height(...g.pt(X,Z))-g.base;
   g.box(X,y+.288,Z,.098,.64,.092,pearl);
   for(const h of [.16,.41])g.box(X,y+h,Z,2.179,.063,.06,pearl)
  }
  for(let q of [-1,1]){
   rails(g,screen,q*25.872,-20.748,q*25.872,-2.692,.18,3.286);
   rails(g,screen,q*25.872,1.482,q*25.872,20.62,.18,3.286);
   rails(g,screen,q*25.872,20.68,q*2.553,20.68,.17,3.286)
  }
 }
 // One row of six hard volleyball courts. The open centre at each
 // end connects to the three shelter aisles between the tennis nets.
 function orangeCourts(s,steel,buf,W,H){
  const X=1.048;
  const net=(a,b,u,v,h)=>rails(s,buf,a,b,u,v,.139,h,{interval:3.08,col:0x245245});
  for(const q of [-1,1]){
   net(q*W,-H,q*W,-H*.5-1.247,3.957);
   net(q*W,-H*.5+2.366,q*W,X,3.957);
   net(q*W,X,q*W,15.335,3.427);
   net(q*W,19.329,q*W,H,3.427);
   for(const v of [X,-H,H]){
    net(q*W,v,q*2.762,v,v===H?3.601:4.067);
    const lights=v===-H?[-1,1]:[1];
    for(const e of lights){
     const k=q*W*(e<0?.77:.34),h=height(...s.pt(k,v))-s.base;
     s.post(k,h+4.218,v,.089,8.605,0x697675);
     s.box(k,h+8.474,v,2.355,.097,.15,0x5b655c);
     for(const r of [-1,1]){
      s.box(k+r*.915,h+8.359,v,.588,.273,.577,0x626c6e);
      s.box(k+r*.915,h+8.213,v,.536,.042,.517,0xe6e7dc)
     }
    }
   }
  }
  const mid=(X-H)/2;
  for(let j=-1;j<=1;j++){
   const x=W*j/2;
   for(const q of [-1,1]){
    net(x,mid+q*3.583,x,mid+q*11.87,1.071);
    net(x,mid+q*11.87,x,mid+q*(j?(H+X)*.5:14.3),3.881)
   }
   const g=setAxis(s,x,mid,PI/2);
   restRoof(g,steel,0,0,height(...g.pt(0,0))-s.base,[-1,1])
  }
 }
 function smallGrounds(f,steel,buf){
  const sand=D.areas[92];
  if(sand?.[2]==='beachvolleyball'){
   const [[x,z],[u,v],[a,b]]=sand[3];
   const X=(x+a)/2,Z=(z+b)/2;
   const deck=new Site({x:X,z:Z,h:0,y:height(X,Z)},-1,null,steel,f,Math.atan2(v-z,u-x)-PI/2);
   for(const q of [-1,1]){
    rails(deck,buf,q*15.169,-33.556,q*15.169,-19.23,.137,4.115);
    // Two gates beside the dividing screen connect to the hard courts.
    if(q>0)rails(deck,buf,q*15.169,-14.218,q*15.169,14.218,.137,4.115);
    else for(const j of [-1,1]){
     rails(deck,buf,-15.169,j*2.286,-15.169,j*14.218,.137,4.115);
     rails(deck,buf,-15.169,0,-15.169,j*.448,.137,4.115)
    }
    rails(deck,buf,q*15.169,19.23,q*15.169,33.556,.137,4.115);
    rails(deck,buf,-15.169,q*33.556,15.169,q*33.556,.121,4.23);
    rails(deck,buf,q*15.169,0,q*1.592,0,.121,3.135);
    for(const k of [-1,1]){
     const X=q*14.108,Z=k*32.219,h=height(...deck.pt(X,Z))-deck.base;
     deck.post(X,h+4.627,Z,.097,9.29,0x577064);
     deck.box(X,h+9.083,Z-k*.271,1.594,.57,.371,0xcbd3d3)
    }
   }
  }
  // Work from the mapped outer fences. Preserve passages where adjacent
  // enclosures meet, and a clear entrance along the centre of each end.
  for(const a of D.areas){
   if(a[0]!=='pitch'||!['排球场','桃园排球场'].includes(a[4]))continue;
   const [[X,Z],[A,B],[U,V]]=a[3],x=(X+U)/2,z=(Z+V)/2;
   const s=new Site({x,z,h:0,y:height(x,z)},-1,null,steel,f,Math.atan2(B-Z,A-X));
   const W=Math.hypot(A-X,B-Z)*.5,H=Math.hypot(A-U,B-V)*.5;
   if(a[4]==='排球场'&&Math.hypot(x+420,z-684)<2){
    orangeCourts(s,steel,buf,W,H);continue
   }
   if(a[4]==='桃园排球场'){
    // The two brighter fixtures sit on the dark centre divider. Allow
    // transfers between rows in line with the north and south entrances.
    for(const q of [-1,1]){
     rails(s,buf,q*(W-3.05),0,q*2.703,0,.141,2.946,{col:0x264f3c});
     const x=q*21.676,h=height(...s.pt(x,0))-s.base;
     s.post(x,h+4.528,0,.096,9.124,0x536662);
     raised(s,x,0,.237,.237,h-.1,h+9.126);
     for(const j of [-1,1]){
      s.box(x,h+8.81,.452*j,2.349,.126,.517,0xb8bfbe);
      for(const k of [-1,1])s.box(x+k*.571,h+8.579,.538*j,1.038,.361,.592,0xe0ded8)
     }
    }
   }
   for(const q of [-1,1])for(const j of [-1,1]){
    rails(s,buf,q*W,j*H,q*W,j*2.24,.16,3.71,{col:0x20564d});
    rails(s,buf,q*W,j*H,q*2.64,j*H,.16,3.71,{col:0x22564c})
   }
  }
 }
 // Paired courts under each of the three white barrels, north bank only.
 // Projected against the 2026 law school meet and checked against three
 // autumn Sentinel passes. Bay heights and the fabric sag are estimates.
 function peachFrame(detailed){
  const a=new ModelParts(),s=new Site({x:0,y:0,z:0,h:0},-1,null,a,null);
  const beam=(p,q,r,col=0xe8e9de)=>brace(s,p,q,r,col,detailed?6:4);
  const n=detailed?24:12;
  const top=(k,h=0,offset=0)=>[offset,3.596*(1-(k*2/n-1)**2)+h,(2*k/n-1)*18.6];
  for(let j=0;j<n;j++){
   beam(top(j),top(j+1),.095);
   if(!detailed){beam(top(j,1.406),top(j+1,1.406),.088);continue}
   for(const e of [-1,1]){
    const z=.292*e;
    beam(top(j,1.404,z),top(j+1,1.404,z),.061);
    if(j%2===0){
     beam(top(j),top(j,1.404,z),.036);
     beam(top(j),top(j+1,1.404,z),.038)
    }else{
     beam(top(j+1),top(j,1.404,z),.038);
     beam(top(j),top(j,1.404,z),.028)
    }
   }
   if(j%2===0)beam(top(j,1.404,-.292),top(j,1.404,.292),.032)
  }
  if(detailed)for(let e of [-1,1]){
   beam(top(n),top(n,1.404,.292*e),.036);
   // Twin luminaires just below the top chord, above each free-throw lane.
   const [x,y,z]=top(n*(.5+.246*e),1.2);
   a.cuboid(x,y,z,.877,.072,.151,0x687373);
   for(const u of [-.221,.221]){
    a.cuboid(u,y-.173,z,.373,.267,.312,0x3e494c);
    a.cuboid(u,y-.327,z,.32,.061,.269,0xe8e7d8)
   }
  }
  return a.geometry()
 }
 function peachRoof(s){
  const cols=[-57,-18.6,18.6,57],u0=-81.815,step=9.19,end=-16.085,span=end-u0;
  // Keep the perimeter walk on its mapped line, inside the outer columns.
  const ax=i=>i?end+(i-7)*step:u0;
  const spring=height(...s.pt(-50,8))-s.base+6.72,edge=spring+1.518;
  const grey=0xb6bdb8,steel=0xeaece1,frames=[],fabric=new Batch();
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  for(const z of cols){
   for(let i=0;i<=7;i++){
    const x=ax(i),g=height(...s.pt(x,z))-s.base;
    s.post(x,(g+edge)*.5,z,.182,edge-g,steel);
    s.post(x,g+.123,z,.256,.245,grey);
    s.box(x,g+.07,z,.603,.184,.603,0xc5c4b6);
    raised(s,x,z,.456,.456,g-.138,edge);
    if(i===0||i===7){
     // White cable stays outside the end frames are visible from the open courts.
     const high=edge+5.912;
     s.post(x,(edge+high)*.5,z,.107,high-edge+.238,steel);
     raised(s,x,z,.208,.208,edge-.12,high+.13);
     for(const e of [-1,1])if(Math.abs(z+e*12)<57){
      for(const a of [.24,.49,.86])brace(s,[x,high,z],[x,edge+3.596*(2*a-a*a),z+(Math.abs(z+e*12)>18.59?19.2:18.6)*e*a],.029,0xd8dacf,5)
     }
    }
    if(i===7)continue;
    const bay=ax(i+1)-x;
    for(const y of [spring,edge-.131])
     s.box(x+bay*.5,y,z,bay+.042,.141,.156,steel);
    s.box(x+bay*.5,edge+.009,z,bay+.046,.145,.463,0xc2c7bc);
    for(let j=0;j<6;j++){
     const a=x+j*bay/6,b=x+(j+1)*bay/6;
     brace(s,[a,j%2?spring:edge-.143,z],[b,j%2?edge-.143:spring,z],.045,steel,5);
     if(j>0)s.post(a,(edge+spring)*.5,z,.032,edge-spring,steel)
    }
   }
  }
  for(const v of [-37.8,0,37.8]){
   const half=v===0?18.6:19.2;
   const top=(j,i,t=0)=>{
    const sag=.248*Math.sin(Math.PI*t),a=j/12-1;
    return [lerp(ax(i),ax(i+1),t),edge+3.596*(1-a*a)-sag*(1-a*a*.93),v+half*a]
   };
   for(let i=0;i<=7;i++){
    const x=ax(i);
    frames.push([...s.v(x,spring,v),1,1,half/18.6,0xffffff,-s.angle]);
    if(i===7)continue;
    for(let j=0;j<24;j++){
     for(let q=0;q<4;q++){
      const corner=(k,t)=>s.v(...top(k,i,t*.25));
      fabric.quad(corner(j,q),corner(j+1,q),corner(j+1,q+1),corner(j,q+1),q===0||q===3?0xf8f1de:0xfff6e3)
     }
     if(i===0){
      const h=top(j+.5,0)[1];
      raised(s,(u0+end)*.5,v+(j-11.5)*half/12,span+.18,half/12+.002,h-1.93,h+.264)
     }
    }
    for(let k=1;k<12;k++)for(let q=0;q<4;q++){
     const A=top(k*2,i,q/4),B=top(k*2,i,(q+1)/4);
     A[1]-=.029;B[1]-=.029;
     brace(s,A,B,k%3?.019:.038,0xd0c9b9,4)
    }
   }
  }
  const roof=fabric.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x493b29}));
  roof.name='桃园北十二场 · 三跨拱棚';
  tileRows(frames,peachFrame(false),mat,{max:905,span:112,detail:{geo:peachFrame(true),mat,distance:142}})
 }
 // Dark ridged strip parallel to Nangao East Road. Retain open sides.
 function peachLane(s,steel){
  const a=-81,b=68.7,mid=-65.12,w=5.21,n=22,step=(b-a)/n;
  const y=x=>height(...s.pt(x,mid))-s.base;
  groundPatch(steel,...s.pt((a+b)*.5,mid),b-a+.61,2*w+.13,s.angle,.037,0xada99d);
  for(const x of [-67,-45,-20,0,30,52])
   groundPatch(steel,...s.pt(x,mid-7.196),5.22,4.1,s.angle,.044,0xbbb7a8);
  for(const side of [-1,1]){
   for(let i=0;i<=n;i++){
    const x=a+step*i,z=mid+side*3.691,h=y(x),lo=height(...s.pt(x,z))-s.base;
    s.box(x,(lo+h+3.32)/2,z,.172,h+3.38-lo,.184,0x859299);
    s.box(x,lo+.211,z,.366,.531,.4,0xb1ac9e);
    raised(s,x,z,.336,.385,lo-.139,h+3.38);
    brace(s,[x,h+2.44,z],[x,h+3.549,z-side*1.55],.068,0x9d9e92,4);
    brace(s,[x,h+2.44,z],[x,h+3.161,z+side*1.117],.058,0x9d9e92,4);
    brace(s,[x,h+3.058,mid+side*w],[x,h+3.828,mid],.111,0xb0b5ae,4);
    if(i===n)continue;
    const k=y(x+step);
    const pt=(t,f)=>[x+t*step,lerp(h,k,t)+3.933-.77*f,mid+side*w*f];
    const wall=(t,f)=>s.v(...pt(t,f));
    for(let j=0;j<4;j++){
     const t=j*.25;
     steel.quad(wall(t,0),wall(t+.25,0),wall(t+.25,1),wall(t,1),j%2?0x3e505e:0x405363);
     brace(s,pt(t,0),pt(t,1),j?.022:.033,0x889497,4)
    }
    for(const f of [.33,.666,1])brace(s,pt(0,f),pt(1,f),f===1?.081:.018,0x77888f,4);
    raised(s,x+step*.5,mid+side*w*.5,step+.023,w,Math.min(h,k)+2.986,Math.max(h,k)+3.969)
   }
  }
 }
 function peachScreens(s,buf){
  const gate=(a,b,at,gaps,horizontal)=>{
   let first=a;
   for(const [g,k] of [...gaps,[b,0]]){
    const last=g-k;
    if(last>first+.04){
     const line=horizontal?[at,first,at,last]:[first,at,last,at];
     rails(s,buf,...line,.099,3.763,{col:0x174e42,interval:3.11})
    }
    first=g+k
   }
  };
  const L=82.81,W=57.3;
  gate(-L,L,W,[[-49.57,2.025],[0,3.18],[48.363,2.075]],false);
  gate(-L,L,-W,[[-45,2.01],[0,3.23],[52,2.22]],false);
  gate(-W,W,-L,[[0,3.32]],true);
  gate(-W,W,L,[[-18.65,2.018],[0,3.29]],true);
  for(const side of [-1,1])for(const u of [32.13,64.28]){
   const v=side*(W-.16),h=height(...s.pt(u,v))-s.base;
   s.post(u,h+4.18,v,.096,8.57,0x849393);
   s.box(u,h+8.477,v,2.35,.112,.129,0x6b767c);
   for(let q of [-1,1])s.box(u+q*.927,h+8.17,v-side*.21,.611,.478,.489,0x515b61);
   raised(s,u,v,.185,.196,h-.11,h+8.477)
  }
  // Low white covers along the east sideline. Avoid the ring path.
  for(const x of [-66.44,-29.889,7.15,38.55,68.81]){
   const z=-56.845,h=height(...s.pt(x,z))-s.base;
   for(const i of [-1,1]){
    s.box(x+i*2.54,h+1.018,z-.354,.075,2.091,.085,0xced3c6);
    s.box(x+i*2.54,h+.254,z+.027,.142,.484,.482,0xb2b8a8)
   }
   for(const k of [-.169,.035,.239])s.box(x,h+.502,z+k,5.762,.069,.165,0x467867);
   s.box(x,h+.921,z-.285,5.723,.349,.066,0x558373);
   for(let i=0;i<6;i++){
    const p=(q,k)=>s.v(x+q*2.972,h+1.794+.391*Math.sin(k*PI/6),z+.221-.633*Math.cos(k*PI/6));
    s.tops.quad(p(-1,i),p(1,i),p(1,i+1),p(-1,i+1),0xe9e9d9)
   }
   raised(s,x,z,5.801,.742,h-.094,h+2.208)
  }
 }
 function courts(f,steel,buf,chain){
  smallGrounds(f,steel,buf);
  for(const [x,z,ang,L,W] of [[811.08,-160.61,1.5549,80.91,55.61],[-426.15,597,1.5081,47.76,41.57]]){
  const s=new Site({x,z,y:height(x,z),h:0},-1,null,steel,f,ang);
  if(x>0){
   peachRoof(s);peachLane(s,steel);peachScreens(s,buf);continue
  }
  // Juyuan outdoor courts.
  // In this frame +x heads south. Leave the gap at the middle row.
  juFence(s,chain,-L,-3.81,W,true);juFence(s,chain,4.41,L,W,true);
  for(const q of [-1,1]){
   rails(s,buf,q*4.41,-W,q*L,-W,.14,3.89,{col:0x164e46});
   rails(s,buf,-L,q*3.17,-L,q*W,.18,3.82,{col:0x164b47})
  }
  for(let j=0;j<6;j++){
   const u=-33.56+j*15.28;
   juLamp(s,u,W+.162,-1);
   juLamp(s,u,-W-.135,1)
  }
  }
 }
 function build(f){
  const list=plans.get(D);if(!list)return;
  aprons.length=0;
  const steel=new Batch(),screen=new Batch(),nets=new Batch(),chain=new Batch();
  const atlas=(kind,buf,max)=>{
   if(!buf.p.length)return;
   const c=canvas(64);c.strokeStyle='#ffffff';c.lineWidth=kind==='fences'?6.2:4.65;
   c.beginPath();
   if(buf===chain){
    c.lineWidth=3.42;
    for(const u of [-64,0,64]){
     c.moveTo(u,0);c.lineTo(u+64,64);c.moveTo(u,64);c.lineTo(u+64,0)
    }
   }else{c.moveTo(0,1);c.lineTo(64,1);c.moveTo(1,0);c.lineTo(1,64)}
   c.stroke();
   const map=texture(c,true);map.anisotropy=8;
   const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false});
   const o=buf.build(mat,false,false);o.name='SEU sports · '+kind;partition(o,148,max)
  };
  for(let p of list){
   const g=new Site({x:p.x,z:p.z,y:p.h,h:0},-1,null,steel,f,p.ang);
   surface(p);stadiumLights(g,p);perimeter(g,p,screen,chain);
   if(p.k==='ju')juMini(g,nets);
   if(p.k==='tao')stand(g);
   if(p.k==='mei'){
    for(const q of [-1,1])goal(g,nets,meiPitch.u+q*meiPitch.half,meiPitch.v,q*PI/2)
   }else{
    const len=p.k==='tao'?49.5:juPitch.half;
    for(let q of [-1,1])goal(g,nets,q*len,0,q*PI/2)
   }
  }
  tennis(f,screen,steel);courts(f,steel,screen,chain);handball(f,steel,nets,screen);
  atlas('Jiulonghu chain link',chain,252);atlas('fences',screen,310);atlas('goal nets',nets,260);
  if(steel.p.length){
   const o=steel.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
   o.name='Taoyuan · seven bays';partition(o,152,810)
  }
 }
 function action(){
  const p=camera.position;
  if(D.k!=='seu'||Math.abs(p.x-758)>13||Math.abs(p.z+351)>60||p.y<5.9)return null;
  let seat=null,best=2.38;
  for(const b of world.userData.taoSeats||[]){
   const x=b.point.x-p.x,z=b.point.z-p.z,dy=Math.abs(b.point.y+.594-p.y);
   if(dy>.459||Math.abs(x)>1.885||Math.abs(z)>1.885)continue;
   const d=Math.hypot(x,z),score=d+dy+.31*(1-(x*Math.sin(yaw)-z*Math.cos(yaw))/(d+.001));
   if(d<=1.885&&score<best){best=score;seat=b}
  }
  return seat?{name:'在桃园看台坐下',run:()=>{
   Venues.sit(seat.point,seat.facing,true);Venues.seat.terrace=true;viewSeat()
  }}:null
 }
 function viewSeat(){
  yaw=Venues.seat.facing+(Avatar.mode?2.472:0);pitch=Avatar.mode?-.186:-.15;Avatar.range=0
 }
 return {prepare,paint,distant,interior,northStrip,build,action,viewSeat,aprons,groveFloor,southGrove}
})();
