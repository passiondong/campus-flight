'use strict';
// Bent seats and contact patches for public interiors. Re-use one shell,
// one set of steel sleds and one transparent patch per room.
const CampusSeating=(()=>{
 const low=new WeakMap();
 function mould(simple=false){
  // Sweep the profile across a bowed, tapered seat. Round the front lip,
  // the transition to the backrest and both upper corners together.
  const p=[],id=[],uv=[],m=simple?3:8;
  const section=[[-.229,.406,.206],[-.244,.447,.235],[-.191,.471,.248],[.032,.461,.252],[.113,.454,.249],[.162,.467,.243],[.191,.498,.24],
    [.204,.571,.238],[.229,.786,.244],[.251,.886,.234],[.247,.915,.193]];
  if(simple)section.splice(1,9,section[2],section[4],section[6],section[8]);
  const n=section.length,line=(i,j,d)=>(n*d+i)*(m+1)+j;
  for(let d=0;d<2;d++)for(let i=0;i<n;i++)for(let j=0;j<=m;j++){
   const u=j*2/m-1,s=u*u;
   const [z,y,b]=section[i],bend=clamp((i-4)/3,0,1);
   const x=u*(b-d*.003),lip=i===n-1?.032*s*s:0;
   const h=y+(1-bend)*(.019*s-.027*d)-lip-d*.006;
   p.push(x,h,z+bend*(.026*d-.041*s));
   uv.push((u+1)/2,i/(n-1));
   if(i&&j){
    const a=line(i-1,j-1,d),b=line(i-1,j,d),c=line(i,j,d),e=line(i,j-1,d);
    if(d)id.push(a,b,c,c,e,a);else id.push(a,e,c,c,b,a)
   }
  }
  const close=(i,j,k,l)=>{const a=line(i,j,0),b=line(k,l,0),c=line(k,l,1),e=line(i,j,1);id.push(a,b,c,c,e,a)};
  for(let i=0;i<n-1;i++){close(i,0,i+1,0);close(i+1,m,i,m)}
  for(let j=0;j<m;j++){close(0,j+1,0,j);close(n-1,j,n-1,j+1)}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();
  return g
 }
 function base(simple=false){
  const g=new ModelParts(),chrome=0xa6a69c;
  if(simple){
   for(let d of [-1,1]){
    const x=d*.2;
    for(const k of [-1,1])
     g.quad([x,0,k*.199],[x,0,k*.172],[x,.428,k*.117],[x,.428,k*.144],0x879190);
    g.quad([x-.014,.022,-.19],[x+.014,.022,-.19],[x+.014,.022,.19],[x-.014,.022,.19],chrome)
   }
   return g.geometry()
  }
  for(const side of [-1,1]){
   let last;
   for(const [x,y,z] of [[.177,.449,.128],[.199,.045,.207],[.2,.022,.192],[.202,.022,-.184],[.202,.046,-.201],[.175,.441,-.146]]){
    const q=[];
    for(let i=0;i<6;i++){
     const a=i*tau/6,r=.014;
     q.push([x*side+r*Math.cos(a),y+(y<.044?r*Math.sin(a):0),z+(y>=.044?r*Math.sin(a):0)])
    }
    if(last)g.loft(last,q,[0x626567,chrome,0xdedfd7,0x7c8280,0x494e52,0x5f6262]);
    last=q
   }
  }
  g.cuboid(0,.427,-.107,.41,.029,.042,chrome);
  g.cuboid(0,.427,.118,.398,.029,.042,chrome);
  return g.geometry()
 }
 function place(room,rows,shadows=[]){
  const shell=[],legs=[];
  for(const [x,y,z,col,angle=0]of rows){
   shell.push([x,y,z,1,1,1,col,-angle]);legs.push([x,y,z,1,1,1,0xffffff,-angle]);
   shadows.push([x,y+.012,z,.988,1.138,.54])
  }
  const register=(o,name)=>{
   if(name==='Bow · seats')low.set(o,mould);
   if(name==='Bow · frames')low.set(o,base);
   o.name=name;room.root.add(o)
  };
  if(shell.length){
   const mat=CampusLight.panel(new T.MeshLambertMaterial({side:T.DoubleSide}));
   register(instances(shell,mould(),mat,false),'Bow · seats');
   register(instances(legs,base(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x383532}),false),'Bow · frames')
  }
  if(shadows.length){
   const ctx=canvas(96);const fade=ctx.createRadialGradient(48,48,1,48,48,48);
   for(const [t,a]of [[0,.72],[.34,.634],[.574,.324],[.79,.096],[1,0]])fade.addColorStop(t,'rgba(35,23,21,'+a+')');
   ctx.fillStyle=fade;ctx.fillRect(0,0,96,96);
   const mat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(ctx),opacity:.687,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
   const dots=shadows.map(([x,y,z,w,d,s,angle=0])=>[x,y,z,w,1,d,new T.Color(1-s,1-s,1-s),-angle]);
   const o=instances(dots,new T.PlaneGeometry(1,1).rotateX(-PI*.5),mat,false);
   o.receiveShadow=false;o.renderOrder=-1;
   register(o,'Bow · contact')
  }
 }
 // A rigid desk prop lives in the room, independent of the actor's lease.
 // Its origin is the centre of the keyboard or the hinge of the open book.
 function study(room,desks){
  if(!desks.length)return;
  const g=new ModelParts(),ink=0x4a545b,silver=0x8d949d;
  for(let [x,y,z,a,d,kind] of desks){
   const c=Math.cos(a),s=Math.sin(a);
   const v=(u,h,l)=>[x+c*u-s*(l-d),y+h,z+s*u+c*(l-d)];
   const quad=(p,q,r,t,k)=>g.quad(v(...p),v(...q),v(...r),v(...t),k);
   const pad=(u,w,h,l,b,k)=>quad([u-w,h,l-b],[u-w,h,l+b],[u+w,h,l+b],[u+w,h,l-b],k);
   if(kind==='laptop'){
    pad(0,.185,.004,.013,.128,0x424855);
    pad(0,.185,.013,.013,.128,silver);
    quad([-.185,.003,.141],[.185,.003,.141],[.185,.013,.141],[-.185,.013,.141],ink);
    for(let i=-1;i<=1;i+=2)quad([.185*i,.003,.141],[.185*i,.013,.141],[.185*i,.013,-.115],[.185*i,.003,-.115],ink);
    for(let j=0;j<5;j++)pad(0,.157,.016,-.075+.024*j,.009,ink);
    pad(0,.054,.015,.088,.036,0xa6adb7);
    const front=(x1,x2,y1,y2,offset,k)=>{
     const f=h=>-.113-.217*h+offset;
     quad([x1,y1,f(y1)],[x2,y1,f(y1)],[x2,y2,f(y2)],[x1,y2,f(y2)],k)
    };
    front(-.186,.186,.009,.245,0,0x414855);
    front(-.174,.174,.026,.234,.003,0x274453);
    front(-.17,-.048,.03,.23,.004,0x1e2e3b);
    for(let j=0;j<9;j++){
     const l=.037+.0197*j;
     front(-.039,.059+.03*(j%4),l,l+.008,.006,j%3?0xa7c4ba:0xf3bc7e)
    }
    for(let j=0;j<5;j++)front(-.156+.02*j,-.144+.02*j,.072,.079+.023*j,.006,0x89c5d5);
    front(-.026,.026,.108,.139,-.004,0x778089)
   }else{
    pad(0,.191,.005,0,.135,0x954c37);
    for(let side of [-1,1]){
     const page=(p,q,l,t,h,k)=>{
      const f=u=>.013+.018*Math.sin(PI*u/.189)+h;
      quad([side*p,f(p),l],[side*q,f(q),l],[side*q,f(q),t],[side*p,f(p),t],k)
     };
     for(let j=0;j<5;j++)page(.037*j,.037*(j+1),-.126,.126,0,j?0xfff6dc:0xe4dbbf);
     for(let j=0;j<10;j++){
      const l=-.101+j*.022;
      for(let n=0;n<(j===9?3:5);n++)page(Math.max(.023,.037*n),Math.min(j===9?.102:.161,.037*(n+1)),l,l+.006,.002,j?0x847a65:0x944529)
     }
    }
   }
  }
  const m=CampusLight.panel(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
  const p=new T.Mesh(g.geometry(),m);p.name='Study · open books and laptops';room.root.add(p)
 }
 return {place,study,low}
})();
