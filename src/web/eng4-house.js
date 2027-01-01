'use strict';
// Lettering on all eight floors shares a small atlas and one draw call.
// Office number as requested. Other labels are in-game wayfinding.
class E4Letters{
 constructor(root){this.root=root;this.c=CampusPrint.borrow();this.mesh=new Batch();this.x=2;this.y=2;this.row=0;this.tiles=new Map()}
 slot(w,h,key){
  if(this.compact){
   // Fill the shortest available skyline. A tall floor map followed
   // by a row of shallow signs no longer wastes a strip of the atlas.
   const row=this.profile??=new Uint16Array(2051);
   let low=2048,left=2;
   for(let x=2;x+w<2046;x++){
    let top=2;
    for(let i=x;i<x+w+5;i++){
     if(row[i]>=low){x=i;top=2048;break}
     if(row[i]>top)top=row[i]
    }
    if(top<low){low=top;left=x;if(top===2)break}
   }
   if(low+h>=2046)throw Error(this.root.name+' signage full: '+key);
   row.fill(low+h+5,left,left+w+5);
   return [left,low]
  }
  if(this.x+w>=2046){this.y+=this.row+5;this.x=2;this.row=0}
  if(this.y+h>=2046)throw Error(this.root.name+' signage full: '+key);
  const a=[this.x,this.y];this.x+=w+5;this.row=Math.max(h,this.row);return a
 }
 sign(txt,x,y,z,w,h,a=0,bg='#163955',fg='#f8f9f3',sub='',em=1){
  const k=[txt,w,h,bg,fg,sub].join('/');
  let tile=this.tiles.get(k);
  if(!tile){
   const g=this.c,W=Math.min(900,Math.max(64,Math.round(w/h*(sub?153:98)*(this.density||1)))),H=Math.max(48,Math.min(154,Math.round(W*h/w)));
   const [l,r]=this.slot(W,H,txt);
   g.fillStyle=bg;g.fillRect(l-2,r-2,W+4,H+4);
   g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
   g.font='700 '+Math.round(H*(sub?.411:.635)*em)+'px "Segoe UI", "Microsoft YaHei",sans-serif';
   g.fillText(txt,l+W*.5,r+H*(sub?.343:.481),W*.88);
   if(sub){
    g.font='600 '+Math.round(H*.202)+'px Arial,"Microsoft YaHei",sans-serif';
    g.fillText(sub,l+W*.5,r+H*.754,W*.88)
   }
   tile=[l/2048,(l+W)/2048,1-(r+H)/2048,1-r/2048];
   this.tiles.set(k,tile)
  }
  const [u,v,p,q]=tile;
  const pt=(i,j)=>[x+Math.cos(a)*i*w*.5,y+j*h*.5,z-Math.sin(a)*i*w*.5];
  this.mesh.tri(pt(-1,-1),pt(1,-1),pt(1,1),0xffffff,[u,p,v,p,v,q]);
  this.mesh.tri(pt(-1,-1),pt(1,1),pt(-1,1),0xffffff,[u,p,v,q,u,q])
 }
 finish(){
  this.profile=null;
  // Most wayfinding boards use just the first two rows. Store only
  // occupied texels, retaining the same pixel centres and padding.
  if(!this.mesh.uv.length){CampusPrint.release(this.c);this.c=this.mesh=this.tiles=null;return}
  let u=0,v=0;
  const q=this.mesh.uv;
  for(let i=0;i<q.length;i+=2){u=Math.max(u,q[i]);v=Math.max(v,1-q[i+1])}
  const size=t=>Math.min(2048,Math.ceil((2048*t+5)/16)*16);
  const w=size(u),h=size(v);
  const map=CampusPrint.atlas(this.c,w,h);
  CampusPrint.release(this.c);
  for(let i=0;i<q.length;i+=2){q[i]*=2048/w;q[i+1]=1-(1-q[i+1])*2048/h}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.mesh.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(q,2));
  const mat=new T.MeshBasicMaterial({map,alphaTest:this.cutLetters?.36:0});
  const o=new T.Mesh(g,mat);CampusPrint.bind(o);o.name=this.root.name+' · gallery signs';this.root.add(o);this.mesh=this.c=this.tiles=null
 }
}
class EngineeringHouse extends RoomKit{
 constructor(s){
  super(s,'Engineering 4 · E4',96);Venues.engineering=this;
  this.print=new E4Letters(this.root);
  this.level=E4Block.y;this.officeY=this.level(7);this.H=E4Block.H;
  this.dark=0x223d4e;this.warm=0xd49e67;this.ivory=0xf2f1e9;
  for(let n=1;n<=8;n++)this.gallery(n);
  this.stairTower();this.courtStair();
  this.lift=new E4Lift(this);this.office=new E4Office(this);
  this.print.finish();this.finish();
 }
 contains(p){
  return p.y>=this.level(1)-.52&&p.y<E4Block.top+.12&&p.x>-30.76&&p.x<38.5&&p.z>4.42&&p.z<18.98
 }
 floor(p){return clamp(4+Math.round((p.y-1.78-E4Block.datum)/this.H),1,8)}
 slab(x1,x2,z1,z2,y,d=.21,colour=0xc8b7a2,kind='floor'){
  const x=(x1+x2)*.5,z=(z1+z2)*.5,w=x2-x1,l=z2-z1;
  this.part(kind,x,y-.5*d+.011,z,w,d,l,colour);this.hit(x,y-d,z,w,d,l,true)
 }
 wall(a,b,z,y,h,d,col){
  this.box((a+b)/2,y+h/2,z,b-a,h,d,col);
  this.hit((a+b)/2,y,z,b-a,h,d)
 }
 gallery(n){
  const floor=this.level(n),H=this.H,ivory=this.ivory,steel=0x859194,trim=0x4a585e,red=0x9c3431,navy='#163955',cream='#f5f3e7';
  const ground=n===4;
  // Distinct support layer per storey. A floor below a player can
  // support them without trapping or lifting people on lower floors.
  this.slab(-30.28,38.17,13.16,18.658,floor,.26,ground?0xcbc3ad:0x975f4a,ground?'floor':'brick');
  this.slab(-17.12,-6.8,10.67,13.17,floor,.212,ground?0xcbc3ad:0x975f4a,ground?'floor':'brick');
  this.slab(-23.71,-17.119,12.27,13.171,floor,.229,0x975f4a,'brick');
  if(n===1)this.slab(-23.71,-17.152,5.02,12.28,floor,.228,0xaba391);
  this.box(-12.028,floor+3.542,12.012,9.82,.162,2.789,ivory);
  this.lamp(-12.013,floor+3.429,12.154,2.156,.041,.178);
  for(let side of [-1,1]){
   const x=-12+side*3.79;
   this.box(x,floor+1.776,10.743,2.411,3.573,.355,0xd3d7d4);
   this.hit(x,floor,10.743,2.411,3.56,.355);
   this.shade(x,floor,10.891,2.29,.31,.34,.197)
  }
  for(let k=0;k<=9;k++){
   const x=-30.05+k*7.543;
   if(k<9){
    const u=x+3.772;
    if(!ground||k>5)this.box(u,floor+3.454,15.39,7.513,.176,4.249,0xdedfd8);
    this.box(u,floor+3.328,15.194,2.533,.092,.371,0xa8a8a1);
    this.lamp(u,floor+3.265,15.194,2.381,.056,.287,0xfff5de);
    this.box(u,floor+3.351,16.524,.081,.179,1.76,steel)
   }
   if(n>=3){
    // Move the columns inboard of the service run. The outer rail is
    // continuous and daylight passes on both sides of each pier.
    this.box(x,floor+1.81,16.624,.519,3.591,.513,ivory);
    this.hit(x,floor,16.624,.539,3.56,.533);
    this.shade(x,floor,16.624,.543,.542,.524,.181)
   }
  }
  // Ventilated gallery. The mesh of the folded screen is outside this rail.
  if(n===5){
   // Break the guard at the top of the outdoor flight. The remainder
   // follows the deep window sill of the enclosed part of this gallery.
   this.hit(6.681,floor,17.163,62.973,3.51,.455);
   this.box(-25.681,floor+.528,18.419,2.131,1.072,.105,steel);
   this.hit(-25.681,floor,18.419,2.131,1.072,.126)
  }else if(n<4){
   this.wall(-30.18,38.17,18.361,floor,3.71,.4,0xdeebeb);
   this.box(3.64,floor+.831,18.08,68.537,.125,.213,0x778c91);
   this.box(3.64,floor+.114,18.094,68.537,.219,.172,trim)
  }else if(n>5){
   for(let [dy,d] of [[.129,.177],[.951,.043],[1.102,.065]])this.box(3.911,floor+dy,18.347,68.153,d,.103,dy<.3?trim:0x9ea7a6);
   for(let j=0;j<50;j++)this.box(-30.111+j*1.388,floor+.567,18.351,.072,1.132,.068,trim);
   // Thin vertical balusters are rendered together using one procedural
   // opacity grid, leaving open space for the view.
   this.part('grille',3.877,floor+.522,18.351,68.143,.799,.026,steel);
   this.hit(3.877,floor,18.394,68.33,1.206,.399)
  }
  if(!ground)this.box(-30.17,floor+1.846,15.81,.324,3.691,5.452,ivory);
  if(!ground)this.hit(-30.17,floor,15.81,.33,3.647,5.59);
  this.box(38.021,floor+1.823,15.94,.363,3.658,5.39,ivory);
  this.hit(38.021,floor,15.94,.37,3.658,5.42);
  // Parallel service runs and brackets at the open edge.
  for(let [z,dy,width,col] of [[17.03,3.253,.185,0xced1cd],[17.297,3.323,.134,0xd1d1cb],[17.539,3.115,.072,red]]){
   const q=new T.Quaternion().setFromAxisAngle(new V(0,0,1),PI/2);
   this.part('round',4.01,floor+dy,z,width*.57,68.21,width*.57,col,q)
  }
  for(let k=0;k<22;k++){
   const x=-29.783+k*3.18;
   this.box(x,floor+3.041,17.283,.078,.065,.922,steel);
   this.box(x,floor+3.312,17.703,.053,.562,.055,steel);
   this.box(x,floor+3.312,16.906,.04,.562,.042,steel);
   this.box(x,floor+3.008,17.283,.121,.022,.922,0xaab3b1)
  }
  // Wall panels, trim and occasional transoms visible through the fins.
  const bands=ground?[[-30,-23.697],[15.779,38.06]]:[[-30,-23.697],[-6.912,n===7?.08:7.248],[7.248,38.06]];
  for(const [u,v] of bands){
   const w=v-u,x=(u+v)*.5;
   this.wall(u,v,13.431,floor,3.56,.307,ivory);
   this.box(x,floor+.081,13.623,w,.165,.111,0x724438);
   this.shade(x,floor,13.55,w,.14,.367,.136);
   if(n>4&&(u>=7||n!==7&&u> -9)){
    const bays=u>=7?4:2,L=w/bays;
    for(let i=0;i<bays;i++){
     const mid=u+L*(i+.5);
     this.box(mid,floor+1.826,13.621,L-.58,1.997,.078,trim);
     this.part('metal',mid,floor+1.826,13.669,L-.707,1.884,.018,0x38505a);
     this.box(mid,floor+2.37,13.719,L-.604,.052,.116,trim);
     this.box(mid,floor+.79,13.725,L-.42,.098,.296,0xb0b6b4);
     for(let j=-1;j<=1;j++)this.box(mid+j*(L-.65)*.25,floor+1.825,13.711,.062,1.919,.093,trim)
    }
   }else for(let j=u+3.12;j<v-2.43;j+=6.44){
    this.box(j,floor+2.327,13.616,3.511,.86,.056,trim);
    this.part('metal',j,floor+2.325,13.652,3.409,.791,.021,0x405861);
    for(let a of [-.559,.559])this.box(j+a,floor+2.327,13.681,.048,.808,.074,0x555c5b);
    this.box(j,floor+1.876,13.65,3.639,.064,.143,0xb5bbb9)
   }
  }
  // Ladder-like hanging wayfinding sign over each lift lobby.
  for(let side of [-1,1])this.box(-12+side*1.627,floor+3.172,14.011,.038,.45,.038,trim);
  this.box(-12,floor+2.877,14.011,3.937,.611,.158,this.dark);
  this.print.sign('↑  LIFT      /      E4',-12,floor+2.873,14.097,3.82,.54,0,navy,cream);
  this.print.sign(n===7?'E4-07-06    ←':'CORRIDOR     /     E4',-12,floor+2.873,13.919,3.82,.54,PI,navy,cream);
  this.print.sign('0'+n,-15.878,floor+1.685,10.971,.837,1.09,0,n===7?'#da7b36':navy,cream);
  this.print.sign('E4',-15.878,floor+2.41,10.971,.837,.336,0,navy,'#ffbe57');
  this.print.sign(n===7?'E4-07-06  →':n===4?'7F  ↑':'LIFT',-9.48,floor+1.644,11.24,.923,.414,0,navy,'#fff5d3');
  for(let j=0;j<3;j++){
   let x=-15.32+j*.227;
   this.box(x,floor+.02,13.306,.133,.031,2.701,0xe2be56)
  }
  if(n===7){
   this.print.sign('E4-07-06    →',-3.267,floor+1.434,13.714,2.821,.405,0,navy,'#fff2d4');
   
   for(let j=0;j<4;j++){
    const x=-9.6+j*3.131;
    for(let side of [-1,1])this.box(x,floor+.022,15.233+.122*side,.449,.022,.056,0xf0bd55,-side*.621)
   }
  }
  if(n===4){
   this.print.sign('7    /    E4-07-06',-8.289,floor+1.598,11.22,1.376,.468,0,navy,'#fff7e8','←  LIFT     /     办公室  7F');
   for(let x of [-28,19.6,29.216]){
    this.box(x,floor+.207,14.351,3.049,.393,.417,steel);
    for(let j=0;j<4;j++)this.wood(x,floor+.443,14.081+.165*j,3.316,.081,.144,0x9d734a);
    this.hit(x,floor,14.364,3.414,.573,.721);
    this.shade(x,floor,14.351,3.318,.677,.476,.164)
   }
  }
 }

 // Public stair seen to the left of the name in the AR43 courtyard
 // photograph. The connection to level 5 is an in-game interpretation.
 courtStair(){
  const floor=this.level(4),high=this.level(5),A=-26.81,B=-18.17,z=19.931;
  const metal=0x596464,stone=0xc8c2b7,run=(B-A)/24;
  this.slab(-29.84,A,18.646,21.177,high,.251,stone);
  this.slab(B,-16.81,18.646,21.177,floor,.25,stone);
  const flight={cx:this.pt(A,z)[0],cz:this.pt(A,z)[1],s:-this.site.c,c:this.site.s,run,count:24,high:high+this.site.base,dh:this.H/24,width:2.5};
  for(let j=0;j<24;j++){
   const x=A+(j+.5)*run,Y=high-j*flight.dh;
   const contact=()=>Y+this.site.base;contact.flight=flight;
   this.box(x,Y-.151,z,run+.003,.302,2.49,stone);
   this.hit(x,Y-.302,z,run+.004,.302,2.49,contact);
   this.box(x+run/2-.039,Y-.011,z,.078,.035,2.412,0x856d59)
  }
  for(let side of [-1,1]){
   const Z=z+side*1.19;
   for(let j=0;j<=24;j++){
    const x=A+j*run,Y=high-j*flight.dh;
    this.round(x,Y+.422,Z,.026,.999,metal);
    if(j===24)break;
    this.round(x+run*.5,Y+.354,Z,.019,.989,metal);
    this.hit(x+run*.5,Y-.26,Z,run+.006,1.228,.105)
   }
   this.beam([A,high+.968,Z],[B,floor+.968,Z],.065,metal);
   this.beam([A,high-.131,Z],[B,floor-.131,Z],.273,this.ivory)
  }
  for(let [x,Z,w,d] of [[-29.785,z,.092,2.39],[-28.295,z+1.186,2.98,.092]]){
   this.hit(x,high,Z,w,1.03,d);
   for(let h of [.153,.548,.974])this.box(x,high+h,Z,w,.068,d,metal);
   for(let j=-3;j<=3;j++)this.box(x+j*w/6,high+.48,Z+j*d/6,.054,.976,.054,metal)
  }
  for(let j of [0,1]){
   const Y=floor-.15*(j+1),v=21.366+j*.388;
   this.slab(B-.012,-16.806,v-.196,v+.196,Y,.301,stone)
  }
 }
 stairTower(){
  const stone=0xb5b6b1,rail=0x454d52,white=0xf0ede6;
  const H=this.H,d=.335,n=12,A=8.25,B=A+n*d;
  const run=(x,top,side)=>{
   // Each stair has its own underside. A single infinitely deep stair
   // volume would make the highest floor swallow the six flights below.
   const h=H*.5/n,u=side>0?A:B,W=2.824;
   const [cx,cz]=this.pt(x,u),s=this.site,flight={cx,cz,s:s.s*side,c:s.c*side,run:d,count:n,high:top+s.base,dh:h,width:W};
   for(let j=0;j<n;j++){
    const y=top-h*j,z=u+side*d*(j+.5),surface=()=>s.base+y;
    surface.flight=flight;
    this.box(x,y-.135,z,W,.27,d+.007,stone);
    this.box(x,y-.014,z+side*(d*.5-.042),W-.098,.033,.084,0x434746);
    this.hit(x,y-.27,z,W,.27,d+.006,surface)
   }
   for(let k of [-1,1]){
    const px=x+k*1.33;
    for(let i=0;i<=n;i+=2){
     const y=top-h*i;
     this.round(px,y+.428,u+side*d*i,.026,.97,rail)
    }
    for(let v of [.49,.929])this.beam([px,top+v,u],[px,top-H*.5+v,u+side*d*n],.068,rail)
   }
  };
  this.wall(-23.707,-17.09,5.297,this.level(1)-.61,31.24,.388,white);
  for(let x of [-23.531,-17.264]){
   this.box(x,15.789-3*H,9.33,.248,31.13,7.983,white);
   this.hit(x,.197-3*H,9.33,.25,31.129,7.978)
  }
  for(let n=1;n<=8;n++){
   const y=this.level(n);
   if(n<8){
    this.slab(-23.417,-17.36,5.416,A+.002,y+H/2,.215,stone);
    run(-21.913,y+H/2,1);run(-18.946,y+H,-1);
    this.lamp(-20.454,y+H*.5+3.429,7.131,2.11,.052,.259);
    this.print.sign('↱    0'+(n+1)+'     /     0'+n+'    ↰',-20.521,y+H*.5+1.401,5.528,2.466,.44)
   }
   this.box(-20.452,y+3.276,13.383,6.136,.533,.241,white);
   for(let x of [-23.333,-20.432,-17.445]){
    this.box(x,y+1.775,12.262,.165,3.522,.213,white);
    this.hit(x,y,12.262,.173,3.513,.249)
   }
   this.print.sign(n===8?'08      /      STAIRS    ↓':n===1?'↑   STAIRS    /    02':'↑   0'+(n+1)+'      STAIRS      0'+(n-1)+'   ↓',-20.446,y+3.235,13.524,3.521,.469);
   this.print.sign('LEVEL  0'+n,-17.415,y+1.618,12.957,.643,.41);
   for(const side of [-1,1]){
    let pil=-20.433+side*.03;
    this.box(pil,y+1.817,10.268,.093,3.85,4.02,0xe5e4de)
   }
   this.hit(-20.433,y,10.268,.209,3.852,4.018);
   this.lamp(-20.433,y+3.406,12.855,2.211,.036,.142);
   if(n===8||n===1){
    // A safety bar at the end of the run on the top/bottom storey.
    let x=n===8?-21.913:-18.946;
    this.box(x,y+.928,12.353,2.834,.074,.084,rail);
    this.box(x,y+.446,12.353,2.834,.056,.071,rail);
    this.hit(x,y,12.353,2.834,1.04,.153)
   }
  }
 }
 geometry(k){
  if(k==='foliage')return new T.IcosahedronGeometry(1,1);
  if(k!=='softSeat'&&k!=='lacquer')return;
  // Instanced rounded edges. Continuous normals catch window and ceiling
  // highlights on the chair padding, keyboard and powder-coated trim.
  const g=new T.BoxGeometry(1,1,1,6,6,6),v=g.attributes.position,n=g.attributes.normal;
  const R=k==='softSeat'?.117:.059;
  const bend=q=>Math.sign(q)*[0,.5-R,.5-R*.568,.5][Math.round(6*Math.abs(q))];
  const p=new V(),edge=new V(),normal=new V();
  for(let j=0;j<v.count;j++){
   p.set(bend(v.getX(j)),bend(v.getY(j)),bend(v.getZ(j)));
   edge.copy(p).clampScalar(-.5+R,.5-R);
   normal.copy(p).sub(edge).normalize();
   p.copy(edge).addScaledVector(normal,R);
   v.setXYZ(j,p.x,p.y,p.z);n.setXYZ(j,normal.x,normal.y,normal.z)
  }
  return g
 }
 surface(k){
  const m=super.surface(k);
  if(k==='softSeat'||k==='lacquer'||k==='foliage'||k==='grille'||k==='brick'||k==='floor'||k==='wood'||k==='stone'||k==='metal'||k==='round'||k==='rug'){
   // Only the finish and geometry differ on the solid fittings.
   const shader=['stone','metal','round','foliage','lacquer'].includes(k)?'solid':k;
   m.customProgramCacheKey=()=> 'E4site5_'+shader;
   const bake=m.onBeforeCompile;
   m.onBeforeCompile=code=>{bake(code);code.uniforms.e4TaskLight=this.office.light;
    code.fragmentShader='uniform vec2 e4TaskLight;\n'+code.fragmentShader};
   if(k==='grille')m.side=T.DoubleSide
  }
  return m
 }
 grain(k){
  if(k==='grille')return 'if(abs(fract(roomPos.x*7.3)-.5)>.118&&fwidth(roomPos.x)<.098)discard;';
  if(k==='softSeat')return 'float nap=texture2D(roomSurface,(roomPos.xz+roomPos.y*.83)*3.87).r;diffuseColor.rgb*=.747+nap*1.22;';
  if(k==='rug')return 'vec3 fleck=texture2D(roomSurface,roomPos.xz*3.721).rgb;diffuseColor.rgb*=.66+fleck.r*1.4+.11*abs(sin(roomPos.x*348.6));';
  if(k!=='brick')return super.grain(k);
  return [
   'vec2 tile=roomPos.xz/vec2(.301,.17);',
   'vec2 d=abs(fract(tile+.5)-.5);vec2 aa=fwidth(tile)+.0001;',
   'vec2 grout=1.-smoothstep(.001+aa*.061,.0089+.76*aa,d);',
   'float light=fract(sin(dot(floor(tile),vec2(53.117,77.22)))*42311.78);',
   'float sand=texture2D(roomSurface,roomPos.xz*.713).r;',
   'diffuseColor.rgb*=.71+light*.175+sand*.64;',
   'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.321,.289,.247),.512*max(grout.x,grout.y));'
  ].join('\n')
 }
 illuminate(k){
  return [
   'float level=mod(roomPos.y-.60,3.84);',
   'float office=(1.-smoothstep(3.52,3.91,abs(roomPos.x-3.68)))*(1.-smoothstep(4.03,4.48,abs(roomPos.z-9.08)))*step(12.04,roomPos.y)*step(roomPos.y,15.936);',
   'float lift=1.-smoothstep(1.56,2.66,abs(roomPos.x+12.));',
   'float openSide=smoothstep(12.,18.31,roomPos.z);',
   'float nearWall=(1.-smoothstep(.0,.561,abs(roomPos.z-13.59)))*(1.-lift*.85);',
   'vec2 p=vec2(.5+roomPos.x/51.2,.5-roomPos.z/102.4);',
   'float occlusion=mix(texture2D(shadeLow,p).r,texture2D(shadeHigh,p).r,step(3.6,roomPos.y));',
   'occlusion=mix(occlusion,1.,smoothstep(.0,.66,level));',
   'float lit=(.485+.037*cos(roomPos.x*.83))*(1.-.17*nearWall);',
   'float gap=1.-smoothstep(.0,2.73,length((roomPos.xz-vec2(3.57,5.24))*vec2(.42,.9)));',
   'vec3 fill=vec3(1.,.949,.864)*mix(lit,.49,office);',
   'fill+=openSide*mix(vec3(.129,.159,.185),vec3(.096,.041,.017),insideNight);',
   'fill+=office*mix(vec3(.348,.448,.576),vec3(.0),insideNight)*gap*(1.-.82*e4TaskLight.y);',
   'fill=mix(fill,fill*vec3(1.11,.977,.868),max(insideGold,insideNight));',
   `
   if(office>.001){
    vec3 local=roomPos-vec3(.217,12.13,4.954);
    vec3 edges=min(local,vec3(6.851,3.34,8.357)-local);
    // Contact in wall corners, daylight filtered through the outer screen
    // and reflected amber from the task light. No additional shadow pass.
    float penumbra=min(max(edges.x,edges.y),min(max(edges.z,edges.y),max(edges.x,edges.z)));
    float edge=1.-smoothstep(.0,.71,max(.0,penumbra));
    float coving=1.-smoothstep(.005,.33,abs(local.y-3.296));
    float rear=1.-smoothstep(.003,.436,abs(roomPos.x-.897));
    rear*=1.-smoothstep(1.38,1.8,abs(roomPos.z-7.982));
    float beam=pow(max(0.,cos(1.824*roomPos.x+2.91)),2.)*pow(max(.0,cos(2.14*roomPos.z-1.07)),2.);
    vec2 d=(roomPos.xz-vec2(3.91,7.765))*vec2(1.,1.3);
    float pool=(1.-smoothstep(.025,.69,length(d)))*(1.-smoothstep(.1,.647,abs(local.y-.869)));
    vec2 table=abs(roomPos.xz-vec2(3.23,7.77))-vec2(1.246,.457);
    float desk=1.-smoothstep(0.,.432,length(max(table,vec2(0.))));
    float floorShadow=1.-smoothstep(.0,.55,local.y);
    float blinds=pow(max(0.,cos((local.x-.348*local.z)*5.86)),3.);
    float sun=(1.-insideNight)*(1.-e4TaskLight.y*.954)*(1.-smoothstep(.0,5.5,abs(local.z)));
    float washed=mix(1.,.74+.26*blinds,smoothstep(1.,4.2,local.z));
    float high=1.-smoothstep(.01,.283,abs(local.y-.816));
    vec2 a=roomPos.xz-vec2(3.23,8.008);
    float mat=1.-smoothstep(.0,.034,length(max(abs(a)-vec2(.23,.084),vec2(.0))));
    mat+=1.-smoothstep(.053,.152,length(roomPos.xz-vec2(2.37,7.88)));
    mat+=1.-smoothstep(.012,.093,length(max(abs(roomPos.xz-vec2(3.226,7.563))-vec2(.151,.113),vec2(0.))));
    float wallShade=1.-.316*edge-.153*coving-.131*rear;
    vec3 scale=vec3(wallShade*(1.-desk*.211*floorShadow)*(1.-high*mat*.244));
    vec3 layer=fill+vec3(1.,.91,.783)*beam*.116;
    layer+=vec3(.97,.86,.723)*sun*washed*.337;
    layer+=vec3(1.,.697,.34)*pool*e4TaskLight.x*.666;
    occlusion*=mix(1.,scale.x,office);
    fill=mix(fill,layer,office);
   }`,
   'outgoingLight=(diffuseColor.rgb*fill+outgoingLight*(.39+.24*openSide))*occlusion;',
   // Retain indirect colour underneath the overhangs. The sun only
   // reaches the floor near the perforated edge. Use the actual pitch.
   `if(office<.01&&roomPos.z>10.45){
     float east=smoothstep(11.38,18.66,roomPos.z);
     float high=step(8.09,roomPos.y);
     float shaft=(1.-smoothstep(.15,2.84,abs(roomPos.x+12.)))*smoothstep(1.1,3.,level);
     float ribbon=abs(fract((roomPos.x+37.514+.59*(18.5-roomPos.z)-.379*level)/2.525)-.5);
     float mask=smoothstep(.206,.35,ribbon)*smoothstep(15.47,18.32,roomPos.z);
     float side=pow(east,2.5);
     float roof=1.-smoothstep(2.48,3.69,level);
     float shade=mix(.34,.152,high)+side*.165+.064*shaft+.104*roof;
     float spill=.27*mask*(.35+.65*roof);
     float pier=abs(mod(roomPos.x+30.05+3.7715,7.543)-3.7715);
     float foot=1.-smoothstep(.02,.568,length(max(abs(vec2(pier,roomPos.z-16.624))-.239,0.)));
     shade*=1.-foot*.29*(1.-smoothstep(.029,.462,level));
     outgoingLight*=mix(vec3(.974,.965,.96)*shade+vec3(1.,.952,.821)*spill,vec3(.775,.713,.667),insideNight);
    }`,
   k==='floor'||k==='brick'?'outgoingLight+=vec3(.059,.057,.056)*pow(max(0.,cos(roomPos.x*.83)*cos(roomPos.z*1.43)),6.)*occlusion;':''
  ].join('\n')
 }
 update(dt,p,inside){
  this.office.update(dt,p,inside);this.lift.update(dt,p);
  E4Visit.update(this,p,inside)
 }
 beforeRemove(){E4Visit.stop();this.lift.stop()}
}
