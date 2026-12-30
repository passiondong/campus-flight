'use strict';
Object.assign(NWPU,{
 readingGallery(r,L,U){
  const ink=0x273b42,steel=0x95a3aa,oak=0x8c5131;
  const rail=(x,z,w,d)=>{
   r.part('glass',x,U+.524,z,w,1.041,d,0xbcdde8);
   r.hit(x,U,z,w,1.156,d);r.wood(x,U+1.098,z,w+.05,.08,d+.05,oak);
   r.box(x,U+.075,z,w+.02,.13,d+.02,steel);
   const n=Math.ceil(Math.max(w,d)/2.1);
   for(let j=0;j<=n;j++)r.box(x+(w<d?0:(j/n-.5)*w),U+.553,z+(w<d?(j/n-.5)*d:0),.053,1.07,.053,ink)
  };
  const end=-21.72,start=-12.93,length=start-end,span=U-L;
  const treads=22,run=length/treads,rise=span/treads;
  const unit=new T.BoxGeometry(),tread=new T.MeshStandardMaterial({roughness:.616,metalness:.431});
  const belts=new T.Group();belts.name='阅览厅 · 双向扶梯';
  r.root.add(belts);
  const group=new T.InstancedMesh(unit,tread,treads*4);
  group.name='阅览厅 · 梯级';group.receiveShadow=true;group.frustumCulled=false;
  group.instanceMatrix.setUsage(T.DynamicDrawUsage);
  belts.add(group);
  const m=new T.Matrix4(),color=new T.Color();
  for(let k=0;k<treads*2;k++){
   group.setColorAt(2*k,color.set(k%3?0x53616a:0x637178));group.setColorAt(2*k+1,color.set(0xffc44d))
  }
  const refresh=t=>{
   for(let row=0;row<2;row++){
    const s=row===0?-1:1,x=s*1.155;
    for(let i=0;i<treads;i++){
     const k=2*(row*treads+i),p=(i+(s*t%1)+1+treads)%treads,z=start-(p+.5)*run;
     const h=Math.min(U,L+rise*(p+.392));
     group.setMatrixAt(k,m.makeScale(1.628,rise+.102,run+.007).setPosition(x,h-rise/2-.051,z));
     group.setMatrixAt(k+1,m.makeScale(1.599,.014,.037).setPosition(x,h+.005,z+run*.429))
    }
   }
   group.instanceMatrix.needsUpdate=true
  };
  refresh(0);
  for(const side of [-1,1]){
   rail(7.782*side,-10.86,.056,21.409);
   rail(4.993*side,end-.069,5.447,.06);
   const x=side*1.155;
   const slope=z=>L+span*clamp((start-z)/length,0,1);
   r.hit(x,L-.194,(start+end)/2,1.745,U-L+.31,length+.047,(u,v)=>{
    const p=Venues.local(r.site,{x:u,z:v,y:r.site.base});return r.site.base+slope(p.z)
   });
   r.box(x,L+.022,start+.368,1.97,.044,.792,steel);
   r.box(x,U+.023,end-.421,1.97,.041,.82,steel);
   for(let i=-4;i<=4;i++){
    r.box(x+i*.186,L+.052,start+.29,.013,.015,.661,ink);
    r.box(x+i*.186,U+.047,end-.439,.013,.012,.68,ink)
   }
   for(const q of [-1,1]){
    const u=x+.94*q;
    const angled=(k,thick,high,y,col)=>r.part(k,u,(L+U)*.5+y,(start+end)*.5,thick,high,Math.hypot(span,length),col,0,Math.atan2(span,length));
    angled('glass',.092,.972,.593,0xb3ceda);
    angled('metal',.237,.291,.024,steel);
    angled('stone',.238,.382,-.239,ink);
    angled('stone',.142,.094,1.129,0x1b262c);
    r.beam([u,L+1.139,start],[u,L+1.139,start+.823],.137,ink);
    r.beam([u,U+1.139,end],[u,U+1.139,end-.823],.137,ink);
    for(const [z,h]of [[start+.76,L],[end-.76,U]]){
     r.box(u,h+.54,z,.186,1.079,.177,steel);
     r.hit(u,h,z,.186,1.13,.207);
     r.lamp(u,h+.969,z+.104,.084,.058,.044,side>0?0x55ffba:0xff8b73)
    }
    r.hit(u,L,(start+end)/2,.243,U+1.25-L,length+.091)
   }
   r.shade(x,L,(end+start)/2,1.91,length,.72,.991)
  }
  r.label('上行  ↗',3.08,3.384,-12.424,1.814,.608,0,'#d7fbf5','#174445','2F   /   READING');
  r.label('下行  ↘',-3.126,7.039,-21.945,1.935,.618,PI,'#daf5ff','#174445','1F   /   LOBBY');
  for(const [x,z,Y]of [[3.08,-12.424,3.68],[-3.126,-21.945,7.348]])for(const q of [-1,1])r.round(x+q*.712,(7.663+Y)/2,z,.013,7.663-Y,steel);
  // A visitor standing between the rails is carried without camera cuts.
  // Wall clearance and height sampling are shared with ordinary walking.
  let clock=0;
  const belt=r.belt={x:0,z:0};
  r.update=(dt,p,inside)=>{
   belt.x=belt.z=0;
   if(!inside||!walking||Venues.seat||which||mapOpen||dt<=0||dt>.12)return;
   clock+=dt*2.76;refresh(clock);
   const s=p.x>0?1:-1;
   if(Math.abs(Math.abs(p.x)-1.155)>.807||p.z>=start||p.z<=end)return;
   const h=L+span*clamp((start-p.z)/length,0,1);
   if(Math.abs(p.y-h-1.78)>.411)return;
   let z=p.z-s*dt*run*2.76;
   if(z<=end||z>=start)z=s===1?end-.035:start+.035;
   const [a,b]=r.pt(p.x,z);
   belt.x=a-camera.position.x;belt.z=b-camera.position.z;
   camera.position.set(a,r.site.base+L+span*clamp((start-z)/length,0,1)+1.78,b)
  }
 },
 readingTables(r,L,U){
  const timber=0x74452e,steel=0x555755;
  let counter=0;
  function desk(x,z,h,student){
   r.wood(x,h+.749,z,4.546,.094,1.595,timber);
   r.box(x,h+.687,z,4.43,.067,1.44,steel);r.hit(x,h,z,4.547,.811,1.607);
   r.shade(x,h,z,4.58,1.65,.507,.823);
   for(const s of [-1,1]){
    r.wood(x+2.129*s,h+.347,z,.087,.687,1.507,timber);
    r.wood(x+2.129*s,h+.081,z,.183,.158,1.544,0x422d29);
    r.shade(x+2.129*s,h,z,.159,1.47,.582,.211)
   }
   r.wood(x,h+.912,z,4.365,.273,.13,0x95613d);
   for(let j=-1;j<=1;j++){
    const u=x+j*1.437;
    r.round(u,h+1.176,z,.026,.428,0xbb9452);
    r.part('dome',u,h+1.373,z,.239,.202,.238,0xf1e6d6);
    r.round(u,h+1.365,z,.24,.023,0xd6b990);
    r.lamp(u,h+1.337,z,.254,.042,.26,0xffedbc);
    for(const side of [-1,1]){
     const v=z+side*(1.046+r.rand()*.087);
     studyChair(r,u,h,v,side);r.hit(u,h,v,.498,.965,.49);
     r.box(u+.38,h+.929,z+side*.069,.283,.117,.014,0xd9d2c3);
     for(const pin of [-1,1])r.box(u+.38+.084*pin,h+.931,z+side*.085,.013,.046,.014,steel);
     const angle=side>0?0:PI;
     if(student&&j===0&&side===student[0]){
      r.npcAt('changan-reader-'+counter++,u,h,v,angle,'walker',student[1],'读者','reading');
      Object.assign(r.npc.at(-1),{seated:true,face:student[2]})
     }else{
      r.action(u,h,v+.27*side,1.077,'坐下阅读',()=>Venues.sit(r.v(u,h+1.227,v),r.site.angle+angle),.067,.307)
     }
     if(!j||r.rand()>.568){
      const q=z+.434*side;
      r.box(u,h+.819,q,.468,.044,.318,side>0?0x294863:0x973634);
      r.box(u,h+.844,q,.448,.022,.308,0xfaf3de);
      r.box(u,h+.857,q,.009,.006,.306,0xc9b99a);
      for(let i=0;i<7;i++)for(const k of [-1,1])r.box(u+k*.112,h+.858,q+side*(i*.032-.11),.147+(i%3)*.012,.002,.007,0x848681);
      r.box(u+.308,h+.807,q,.011,.021,.176,0xd79532,.134);
      if(!j)r.round(u-.449,h+.892,q-.137*side,.056,.194,0x91a4a8)
     }
    }
   }
  }
  for(const s of [-1,1]){
   desk(11.98*s,-4.323,U,s>0?[1,'唐岚','maya']:null);
   desk(11.98*s,-9.223,U,null);
   desk(11.98*s,-14.33,U,null);
   desk(11.98*s,-19.29,U,s<0?[-1,'林森','kai']:null);
   for(const q of [-14.316,-17.977,-21.559])libraryStack(r,s*11.769,L,q,6.032);
   for(const y of [L,U]){
    for(const z of [-27.61,-31.619])libraryStack(r,10.713*s,y,z,8.2);
    desk(s*4.03,-25.224,y,y===L&&s<0?[-1,'小满','ye']:null);
    desk(s*4.03,-30.094,y,null)
   }
  }
  r.wood(0,3.83,-32.84,10.73,7.59,.21,0x955e3b);
  r.label('长安阅览厅',0,U+1.941,-32.673,5.533,1.03,0,'#fff4d6',null,'CHANG’AN    /    READING    ROOM');
  r.label('静心阅读',0,L+2.145,-32.677,4.822,.873,0,'#faedc6',null,'QUIET   STUDY');
  for(const s of [-1,1]){
   const x=s*6.91;
   r.action(x,U,-27.09,1.52,s>0?'翻看《湖的颜色》':'翻看《秦岭云记》',()=>{
    notice(s>0?'《湖的颜色》　风停时，湖上另一座图书馆就会展开。':'《秦岭云记》　云在山坳间停了一刻，才向更远的山岭飘去。')
   })
  }
 },
 libraryChat(p,say,bye){
  if(!p.id?.startsWith('changan-'))return false;
  const lake=['想去湖边拍照',()=>WalkIn.go('qizhen')];
  if(p.id==='changan-desk'){
   say('欢迎来长安校区图书馆。身后是书架，正中间有两部扶梯。你想先去哪儿？',[
    ['找个自习位',()=>say('右边扶梯上楼，沿两侧走廊往窗边走。桌上有白色的台灯，靠近空椅子就能坐下。',[['去窗边',()=>WalkIn.go('nwstudy')],bye])],
    ['哪里有沙盘？',()=>say('就在服务台对面。玻璃罩下面那张白帆，你在湖边见过吗？',[lake,bye])],bye])
  }else if(p.id==='changan-model'){
   say('从上面看，弧形外墙围着一个圆。从湖面看，它又变成一张帆。我想把这两种样子画在一页上。',[lake,bye])
  }else say('我喜欢窗边这几排座位。傍晚去湖边走一圈，还能看到楼里的灯一盏盏亮起来。',[lake,bye]);
  return true
 }
});
