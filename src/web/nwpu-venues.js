'use strict';
// Sports hall and southern aviation lawn. All aircraft below are static
// exterior exhibits, simplified to match the scale of the open plaza.
Object.assign(NWPU,{
 venue(s){
  const kind=s.b.npu,slate=0x75808a,white=0xf2f0e6;
  if(kind==='museum'){this.exhibit(s);return}
  if(kind==='stand'){
   const t=this.at(s,0,0,-PI/2),main=s.b.id==='npu-standY';
   const rows=main?15:8,w=main?143:113;
   for(let j=0;j<rows;j++){
    const z=(rows*.5-j)*.83,h=.24+j*.35;
    t.box(0,h*.5-.21,z,w,h+.43,.86,0xabafad);
    for(let i=0;i<6;i++){
     const x=(i-2.5)*w/6;
     this.trim(t,x,h+.14,z,(w/6)-2.37,.27,.58,main?[0x9f4d3f,0x255486,0x3c6996][i%3]:0x697b93)
    }
   }
   if(main){
    for(let i=-3;i<=3;i++){
     const x=i*10.5;
     t.box(x,5.06,-6.8,.32,11.38,.42,slate);
     brace(t,[x,10,-6.8],[x,12.3,5.22],.16,white,5);
     brace(t,[x,8.1,-6.8],[x,11.35,.5],.17,slate,5)
    }
    for(let i=-3;i<3;i++){
     const at=(p,z)=>t.v((i+p)*10.5,10.6+.148*(z+7.3)+Math.sin(PI*p)*1.4,z);
     for(let j=0;j<5;j++)s.tops.quad(at(j/5,-8),at((j+1)/5,-8),at((j+1)/5,5.4),at(j/5,5.4),white,1,1,s.i)
    }
   }
   return
  }
  if(kind==='outdoor'){
   const x=11.82,z=25.21;
   for(let side of [-1,1]){
    s.box(side*(x+.31),.071,0,.7,.28,z*2+.8,white);
    s.box(0,.071,side*(z+.31),26,.28,.7,white);
    s.box(0,.74,side*29.9,26,1.4,.12,slate)
   }
   for(let j=0;j<10;j++){
    const u=(j-4.5)*2.32;
    for(let k=-5;k<=5;k++)this.trim(s,u,.113,k*4.5,.108,.14,4.5,Math.abs(k)>3?0xc56a46:j%2?white:0x376396)
   }
   for(let j=0;j<9;j++)this.trim(s,(j-4)*2.32,.33,-25.7,.76,.58,.78,0x3187a3);
   return
  }
  const main=kind==='stadium',pool=kind==='pool';
  const w=main?42.8:pool?40.4:25.4,d=main?52.4:pool?34.34:27.2;
  const h=main?14.61:pool?7.1:9.3,peak=main?25.51:pool?15.84:15.13;
  const wide=t=>pool?Math.sqrt(Math.max(.09,1-Math.max(0,t)**2)):.992-.17*t*t;
  const floor=[];
  for(let t=0;t<=24;t++)floor.push([w*.936*wide(t/12-1),d*.954*(t/12-1)]);
  for(let t=24;t>=0;t--)floor.push([-w*.936*wide(t/12-1),d*.954*(t/12-1)]);
  s.mass(floor,-1.41,h+1.41,main?3:2,0xd2dadd,0x9da3a4,2);
  const at=(u,v,dy=0)=>[w*wide(v)*u,d*v];
  const H=(u,v)=>h+(peak-h)*(1-.59*u*u-.4*v*v)-.14;
  const point=(u,v,offset=0)=>{
   const [x,z]=at(u,v);return [x,H(u,v)+offset,z]
  };
  const P=(u,v,k=0)=>s.v(...point(u,v,k));
  const n=main?44:32,m=main?56:36;
  for(let j=0;j<m;j++){
   const v=-1+2*j/m,b=v+2/m;
   for(let i=0;i<n;i++){
    const u=-1+2*i/n,a=u+2/n;
    const slot=main?Math.abs(u)<.72&&(Math.abs(j-m*.33)<1.5||Math.abs(j-m*.66)<1.5):
     pool?Math.abs(v)<.67&&Math.abs(u)<.083:Math.abs(u-v*.19)<.094;
    const col=slot?0x637c89:(i%4===0?0xd8d9d2:main?0xe5e1da:0xebede9);
    s.tops.quad(P(u,v),P(a,v),P(a,b),P(u,b),col,1,1,s.i);
    if(i===0||i===n-1){
     const r=i?1:-1;
     s.tops.quad(P(r,v),P(r,b),P(r,b,-.74),P(r,v,-.74),0xb7bbbf,1,1,s.i)
    }
   }
   if(j%4===0)for(let u of [-1,1]){
    const [x,z]=at(.942*u,v);
    const y=H(.942*u,v);
    brace(s,[x-.9*u,-.8,z],[x,y,z],.53,0xd0d3ce,5)
   }
  }

  for(let side of [-1,1]){
   const v=.95*side,front=this.at(s,0,d*v,side<0?PI:0);
   const width=w*wide(v)*1.78;
   if(!pool||side<0){
    for(let i=-4;i<=4;i++){
     const x=i*width/10;
     front.box(x,h*.47,1.04,.91,h*1.1,1.92,0xd5d4cc);
     brace(front,[x,h,1.12],[x,h+1.24,2.38],.26,0xd6d9d4,5)
    }
    this.portal(this.at(front,0,1.95),Math.min(width*.4,12),4.39,0xc4cccb);
    const title=main?'翱翔体育馆':pool?'翱翔游泳馆':'翱翔体育馆副馆';
    this.trim(front,0,h-.89,2.36,width*.43,2.19,.37,0x586873);
    front.sign(title,0,h-.84,2.58,Math.min(15.1,width*.39),1.62,'#f7ebc6')
   }
   for(let i=0;i<32;i++){
    const a=i/16-1,b=a+1/16;
    const p=at(a,v),q=at(b,v);
    this.wall(s,p,q,h-.1,H(a,v),H(b,v),2,0xd3dcde,i/4,(i+1)/4);
    s.tops.quad(P(a,side),P(b,side),P(b,side,-.63),P(a,side,-.63),white,1,1,s.i)
   }
   for(let i=0;i<36;i++){
    const a=i/18-1,b=a+1/18;
    const x=side*.939;
    this.wall(s,at(x,a),at(x,b),h-.8,H(x,a),H(x,b),2,0x9ba9b1,i/4,(i+1)/4)
   }
  }
  for(let j=0;j<=24;j++){
   const u=-1+j/12;
   for(let i=0;i<24;i++){
    const v=i/12-1,k=pool?.11:.071;
    brace(s,point(u,v,.059),point(u,v+1/12,.059),k,j%3?0xc5c8c5:white,4)
   }
  }
  if(main){
   // Paired lifted vaults with an open truss band under each leading edge.
   for(let l of [-1,1]){
    const f=(u,r)=>{
     const k=u*.86,t=l*.341+r*.186*Math.sqrt(1-u*u);
     const rise=2.48*(1-u*u)*(1-r*r*.42);
     return point(k,t,.29+rise)
    };
    for(let i=0;i<28;i++){
     const u=i/14-1,b=u+1/14;
     for(let j=0;j<8;j++){
      const a=j*.25-1,d=a+.25;
      s.tops.quad(s.v(...f(u,a)),s.v(...f(b,a)),s.v(...f(b,d)),s.v(...f(u,d)),i%4?0xf0ece4:0xdfd9d2,1,1,s.i)
     }
     if(i%2===0){
      for(let r of [-1,1]){
       const p=f(u,r),q=f(b,r);
       brace(s,p,q,.13,white,5);
       brace(s,p,[q[0],q[1]-1.31,q[2]],.094,slate,4)
      }
     }
    }
   }
   for(let i=0;i<58;i++){
    const p=a=>point(.85*Math.cos(a),.67*Math.sin(a),.12);
    brace(s,p(i*tau/58),p((i+1)*tau/58),.21,0xaab3b8,5)
   }
  }
  for(let j=0;j<12;j++)for(let i=0;i<12;i++){
   const a=j/6-1,b=a+1/6,u=i/6-1,v=u+1/6;
   const lo=H((u+v)*.5,(a+b)*.5);
   recordPrism(s,[at(u,a),at(v,a),at(v,b),at(u,b)],h-.1,lo+(main?1.72:.38))
  }
 },
 // Qixiang has white punched walls and deep eaves. Separate the three
 // teaching wings, lower western link and the entrance facing the avenue.
 qixiang(base){
  const s=this.anchor(base,0,0);
  const wall=0xe7e8e4,slate=0x56595a,tile=0x918178,trim=0xb5b7b2;
  const facade=(t,w,l,mode=0)=>{
   const h=4.16*l+.56,n=Math.max(2,Math.round(w/3.88)),pitch=w/n;
   const x0=mode===1?Math.round(n*.735):mode===2?Math.floor(n/2):-5;
   for(let i=0;i<n;i++){
    const x=-w*.5+(i+.5)*pitch;
    if(i===x0||i===x0+1)continue;
    const grouped=i<3||i>n-4,sz=Math.min(2.32,pitch*.64);
    for(let k=0;k<l;k++){
     const y=.82+4.16*k;
     if(grouped)for(let side of [-1,1]){
      this.pane(t,x+side*sz*.339,.04,sz*.432,y,y+2.61,0xc4d1d1,1,1);
     }else this.pane(t,x,.045,sz,y+.26,y+2.31,0xbdcdd1,1,1);
     this.strip(t,x,.085,sz+.25,y+.13,trim,.13,.21)
    }
   }
   if(x0>=0){
    const x=-w*.5+(x0+1)*pitch;
    this.trim(t,x,h*.5,.082,pitch*2-.4,h-1.64,.22,0x53616a);
    this.pane(t,x,.244,pitch*2-.6,.19,h-1.06,0xbed0d8,4,l);
    for(let i=1;i<l;i++)this.strip(t,x,.34,pitch*2-.5,i*4.16,slate,.19,.18);
    for(let side of [-1,1])this.trim(t,x+side*pitch,h*.5,.31,.44,h-.36,.67,wall)
   }
   this.trim(t,0,.21,.08,w,.44,.26,0x999b97);
   this.strip(t,0,.18,w+.17,h-.54,trim,.19,.43);
   this.strip(t,0,.09,w+.66,h,0xb6b6ae,.35,.77)
  };
  const hip=(t,w,d,y,glass=false)=>{
   const a=w*.5+1.44,b=d*.5+1.38,c=Math.max(1.48,a-b),h=Math.min(2.75,b*.226);
   const e=[[-a,-b],[a,-b],[a,b],[-a,b]],ridge=[[-c,0],[c,0]];
   for(const side of [-1,1]){
    this.trim(t,0,y+.8,side*b,a*2,.4,.56,slate);
    this.trim(t,side*a,y+.8,0,.56,.4,b*2,slate);
    const n=Math.ceil(a/1.72),m=Math.ceil(b/1.72);
    for(let j=0;j<n;j++)this.trim(t,(2*j+1-n)*a/n,y+.54,side*(b-1.09),.24,.51,2.47,0xb0a799);
    for(let j=0;j<m;j++)this.trim(t,side*(a-1.09),y+.54,(2*j+1-m)*b/m,2.47,.51,.24,0xb0a799)
   }
   for(let j=0;j<4;j++){
    const ps=[e[j],e[(j+1)%4],...(j%2?[ridge[j===1?1:0]]:j===0?[ridge[1],ridge[0]]:ridge)];
    this.plate(t,ps,(x,z)=>y+1+(Math.abs(z)<.01?h:0),tile,.17,slate);
    brace(t,[e[j][0],y+1.15,e[j][1]],[ridge[j===1||j===2?1:0][0],y+h+1.15,0],.16,0xd1c7b9,5)
   }
   this.trim(t,0,y+h+1.09,0,c*2,.32,.33,0xb1a59c);
   if(glass){
    this.trim(t,0,y+h+1.02,0,c*1.51,.21,5.13,0x9ab4c2);
    for(let j=-6;j<=6;j++)this.trim(t,c*.124*j,y+h+1.21,0,.13,.21,5.22,trim)
   }
  };

  if(s.b.id==='npu-qixiangwest'){
   const t=this.at(s,-32,730);
   t.block(0,0,19,21,-1,11.93,0,wall,0x9f9c91);
   for(let i=0;i<4;i++){
    const a=this.at(t,0,0,i*PI/2),u=this.at(a,0,i%2?9.5:10.5),w=i%2?17.6:14.2;
    for(let y of [.44,5.71])this.pane(u,0,.047,w,y,y+3,0xc5d7de,7,1);
    this.strip(u,0,.05,w+2,10.78,wall,.46,.42)
   }
   return
  }
  function block(t,w,d,l){
   const h=l*4.16+.56;
   t.block(0,0,w,d,-1.04,h+1.04,0,wall,0x97958c);
   return h
  }
  const north=this.at(s,3.5,687),south=this.at(s,6.5,760),east=this.at(s,44.5,723.5,PI/2);
  const h=block(north,85,22,4);block(south,75,22,4);block(east,51,23,3);
  for(const [t,w]of [[north,85],[south,75]]){
   for(const side of [-1,1]){
    facade(this.at(t,side*w*.5,0,-side*PI/2),22,4);
    const primary=t===north&&side<0||t===south&&side>0;
    facade(this.at(t,0,side*11,side===1?0:PI),w,4,primary?1:0)
   }
  }
  for(const side of [-1,1])facade(this.at(east,0,11.5*side,side>0?0:PI),51,3,2);
  hip(this.at(north,-18,0),49,22,h);
  hip(this.at(north,25,0),34,22,h-.09);
  hip(south,75,22,h,true);
  hip(this.at(s,48,722,PI/2),58,15,14.61);
  for(const z of [691,755]){
   const t=this.at(s,46,z);
   t.block(0,0,19,15,-1,19.54,0,wall,0x989384);
   facade(this.at(t,9.5,0,-PI/2),15,4,2);
   hip(t,18.54,15,18.66)
  }
  const door=this.at(s,57,724,-PI/2);
  door.block(0,0,21.74,6,-.68,12.81,2,0xd2e1e4,0x837f76,2);
  this.portal(this.at(door,0,3.11),9.62,4.69,trim,'启翔楼');
  for(let x of [-9.72,-6.32,6.32,9.72])door.box(x,5.71,4.68,.84,12.58,1.48,wall);
  this.trim(door,0,12.16,1.91,23.72,.52,8.73,0xc9c8bf);
  const side=this.at(s,-14.78,676,PI);
  this.portal(this.at(side,0,.31),8.94,4.07,trim);
  this.trim(side,0,3.85,10.43,11,.27,17.95,0x8e8980);
  for(let i=-1;i<=1;i+=2){
   for(let j=0;j<=4;j++)side.post(i*5.18,1.84,2.73+j*4.1,.16,4.27,slate)
  }
  for(let j=0;j<8;j++)this.trim(side,0,4.02,2.29+j*2.33,11.1,.094,.133,0xb3afa3);
  // Sunken court and the covered link along the water.
  const link=this.at(s,-31,723);
  for(const [z,l]of [[-14.1,22.7],[20.9,11.8]]){
   this.trim(link,0,4.21,z,5.96,.29,l,0xa7a79f);
   for(let j=0;j<4;j++)for(let sign of [-1,1])link.box(sign*2.64,2.01,z+l*(j/3-.5),.47,4.38,.53,wall)
  }
 },

 exhibit(s){
  const real=s.b.p[0];
  const pts=real.map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
  const panel=0xb3bdc3,stone=0xe0e1dd;
  s.mass(pts,-1.25,16.9,3,0xd3dbe0,0x9aa698,4);
  for(let i=0;i<pts.length;i++){
   const a=pts[i],b=pts[(i+1)%pts.length],len=Math.hypot(a[0]-b[0],a[1]-b[1]);
   const t=this.edge(s,a,b);
   if(len<5)continue;
   const count=Math.ceil(len/2);
   const apex=t.x>s.x?1.4:2.4;
   this.trim(t,0,15.38,.45,len,.94,1.15,stone);
   for(let j=0;j<count;j++){
    const x0=(j/count-.5)*len,x1=x0+len/count;
    const y=15.61+apex*(.5-.5*Math.cos(PI*j/count));
    const y1=15.61+apex*(.5-.5*Math.cos(PI*(j+1)/count));
    const col=j%2?0xdde2e1:0xb3bbc1;
    s.tops.quad(t.v(x0,2.61,.29),t.v(x1,2.61,.29),t.v(x1,y,.94),t.v(x0,y1,.94),col,1,1,s.i);
    brace(t,[x0,2.42,.54],[x0,y1,1.13],.085,0x7f919c,4);
    if(j%2===0)brace(t,[x0,2.36,.67],[x1,y,1.2],.099,0x7f919c,4)
   }
  }
  const main=this.anchor(s,-16,970,-PI/2);
  for(const [x,z]of [[-4,931],[34,1016],[112,979],[71,914]]){
   const t=this.anchor(s,x,z);t.base=height(t.x,t.z);
   t.post(0,10.43,0,.154,21.36,0xd3d7cb);
   this.trim(t,0,21.23,0,2.81,.16,.23,0x969b9b);
   for(let i=-1;i<=1;i++)this.trim(t,i*1.03,21.51,0,.83,.51,.57,0x626d78)
  }
  for(const [x,z,turn]of [[64,956,0],[43,964,.1],[22,962,.12],[30,975,PI],[53,1000,-.9],[67,990,1.3],[69,979,1.47],[81,972,2.8],[-3,978,2]]){
   const t=this.anchor(s,x,z,turn);t.base=height(t.x,t.z);
   this.trim(t,0,.39,0,.76,.73,.21,0x5f686b);
   this.trim(t,0,.94,0,1.79,.84,.093,0xe9eae2);
   this.trim(t,-.39,.91,.055,.75,.61,.027,0x6f8993);
   for(let j=0;j<5;j++)this.trim(t,.43,.73+j*.1,.057,.65,.052,.025,0x7f8989)
  }
  main.box(0,7.14,0,29,15.7,2,0x324756);
  this.pane(main,0,1.01,29,.32,14.7,0xa2beca,12,3);
  this.portal(this.at(main,0,1.18),12,4.52,panel,'三航艺术馆');
  this.trim(main,0,14.37,3.44,35,.74,8.14,stone);
  const hex=this.anchor(s,-73.7,982);
  hex.mass(hex.ring(0,0,19,6),-.96,17.36,3,0xdce1e1,0xb3bbad,2);
  hex.band(0,0,18.04,13,16.4,17.94,panel,6);
  hex.cap(hex.ring(0,0,13,6),17.95,0x6c8c9a);
  for(let i=0;i<6;i++){
   const a=i*PI/3;
   brace(hex,[0,18.25,0],[Math.cos(a)*13,18.17,Math.sin(a)*13],.18,stone,4)
  }
  const apron=this.apron();
  for(let [x,z,a,l,w,k]of [
   [78,935,1.28,45.9,45.2,'cargo'],[24,998,-1.18,34.4,32.7,'swept'],[6.6,952,-1.14,22.8,21.5,'liner'],
   [41,980,-1.18,12.2,11.4,'rotor'],[-4.4,996,-1.37,18.4,11.1,'jet'],[104,976,.86,13.4,9.2,'trainer'],
   [89,978,.78,14.9,10,'jet'],
   [76,986,.68,14.2,9.1,'trainer'],[81,1009,1.31,13,9.4,'jet'],[69,1023,1.57,12.7,9.8,'jet'],
   [56,1036,1.63,10.7,9.3,'trainer']
  ]){
   const t=this.anchor(s,x,z,a);t.base=height(t.x,t.z);
   apron.stand(t,l,w,k);
   this.displayPlane(t,l,w,k)
  }
  apron.finish()
 },
 // Close-set frames follow the curved upper skin. These are exterior
 // panels on a stationary exhibit, visible from the grass and stairs.
 exhibitScreen(t,l,mid,radius){
  const ringData=[[.26,0,1],[.368,-.001,.924],[.419,-.006,.85],[.462,-.012,.65],[.489,-.017,.38]];
  const glass=(phi,a)=>{
   const z=.462-.034*a-.099*Math.pow(Math.abs(phi)/1.14,1.55);
   let j=0;while(j<ringData.length-2&&ringData[j+1][0]<z)j++;
   const [p,h,r]=ringData[j],[q,k,m]=ringData[j+1],f=(z-p)/(q-p);
   const R=radius*(r+f*(m-r))+.089;
   return [Math.sin(phi)*R,mid+l*(h+f*(k-h))+Math.cos(phi)*R,z*l]
  };
  const cut=[-1.14,-.74,-.391,0,.391,.74,1.14];
  for(let j=0;j+1<cut.length;j++){
   const a=cut[j],b=cut[j+1];
   for(let u of [a,(a+b)*.5]){
    const v=u+(b-a)*.5;
    const pts=[glass(u,0),glass(v,0),glass(v,1),glass(u,1)];
    t.tops.quad(...pts.map(p=>t.v(...p)),j===2||j===3?0x31576d:0x567f95,1,1,t.i);
    for(let [p,q]of [[0,1],[2,3]])brace(t,pts[p],pts[q],.048,0x818d93,5)
   }
  }
  for(const a of cut)brace(t,glass(a,0),glass(a,1),.054,0xa2acaa,5)
 },
 exhibitStairs(t,l,mid,d){
  const steel=0xcbd1d1,shade=0x67747a;
  const z=l*.313,deck=mid-d*.443,n=17,run=.283,W=1.315;
  const inside=-d+.045,top=inside-1.261;
  const foot=top-(n-1)*run;
  const bottom=height(...t.pt(foot,z))-t.base,rise=(deck-bottom)/n;
  const stair=this.at(t,0,z,PI/2);
  recordStairs(stair,0,-top-run*.5,W,deck,n,run,inside-top-run,bottom);
  const slab=(x,h,a)=>{
   t.box(x,h-.059,z,a,.118,W,steel);
   this.trim(t,x-a*.5,h+.005,z,.035,.021,W,0x989488)
  };
  // Use a real tread for each height, leaving the grass outside the stair clear.
  slab((inside+top)*.5,deck,inside-top);
  for(let j=1;j<n;j++)slab(foot+(j-.5)*run,bottom+j*rise,run);
  for(const sign of [-1,1]){
   const u=z+sign*(W*.5-.046);
   brace(t,[foot,bottom+.061,u],[top,deck-.198,u],.086,shade,5);
   for(const [x,h]of [[foot+.038,bottom+rise],[foot+run*8,bottom+8.41*rise],[top,deck],[inside-.189,deck]]){
    brace(t,[x,x>top-.02?-.088:h-.217,u],[x,h+.905,u],.044,steel,5)
   }
   for(let extra of [.453,.902]){
    brace(t,[foot+.038,bottom+rise+extra,u],[top,deck+extra,u],.038,steel,5);
    brace(t,[top,deck+extra,u],[inside-.189,deck+extra,u],.038,steel,5)
   }
   brace(t,[foot-.131,bottom+.088,u],[foot+.821,bottom+1.022,u],.028,steel,5)
  }
  this.trim(t,-d-.043,deck+1.08,z,.065,2.226,1.428,shade);
  this.trim(t,-d-.085,deck+1.08,z,.037,2.138,1.339,0x24303a);
  this.trim(t,-d-.118,deck-.06,z,.216,.106,1.399,steel);
  // A thin stay closes the top of this exterior-only display stair.
  // Stop the walker before the hatch so the eye cannot cross the trim.
  const stop=-d-.585;
  for(const side of [-1,1]){
   const u=z+side*(W*.5-.046);
   brace(t,[stop,deck,u],[stop,deck+.913,u],.04,steel,6);
   this.trim(t,-d-.099,deck+1.064,z+side*.636,.15,2.161,.064,0x959c9d)
  }
  this.trim(t,stop,deck+.872,z,.046,.069,W,0x9c5847);
  this.trim(t,-d-.108,deck+2.122,z,.129,.089,1.321,0x969d9e);
  recordPrism(t,[[stop-.057,z-W*.5],[inside,z-W*.5],[inside,z+W*.5],[stop-.057,z+W*.5]],deck-.05,deck+.93)
 },
 displayPlane(t,l,w,k){
  const c=k==='cargo',j=k==='jet',r=k==='rotor',p=k==='liner',b=k==='swept';
  const body=c?0x74828d:r?0x5f684d:p?0xfaf6e9:b?0xe6e9e7:0xc3ccd1;
  const trim=c?0x5b6875:p?0xb43f33:b?0xb6bebf:0x8999a5;
  const glass=0x263c4d,dark=0x34404a;
  const y=l*(c?.103:b?.091:p?.098:r?.108:.101),d=l*(c?.068:b?.046:p?.058:r?.083:.051);
  const rim=(z,rise,m,steps=c?32:16)=>Array.from({length:steps},(_,i)=>{
   const a=tau*i/steps;return t.v(Math.cos(a)*d*m,y+l*rise+Math.sin(a)*d*m,z*l)
  });
  function hull(sections,col){
   let prev=null;
   const start=t.tops.p.length/3;
   for(const [z,h,m]of sections){
    const ring=rim(z,h,m);
    if(prev)for(let i=0;i<ring.length;i++){
     const q=(i+1)%ring.length;t.tops.quad(prev[i],prev[q],ring[q],ring[i],col,1,1,t.i)
    }
    prev=ring
   }
   t.galleryBands.push([start,t.tops.p.length/3])
  }
  if(c)hull([[-.537,.067,0],[-.45,.053,.42],[-.32,.028,.73],[-.17,0,1],[.26,0,1],[.368,-.001,.924],[.419,-.006,.85],[.462,-.012,.65],[.489,-.017,.38],[.5,-.017,0]],body);
  else if(b)hull([[-.535,.03,0],[-.479,.019,.34],[-.247,0,.82],[-.094,0,1],[.316,0,1],[.418,0,.85],[.47,-.004,.54],[.494,-.007,.37],[.499,-.007,0]],body);
  else hull(r?[[-.54,.055,0],[-.49,.055,.14],[-.15,.024,.29],[.024,0,1],[.32,0,1],[.42,0,.88],[.5,-.012,0]]:
   [[-.54,.056,0],[-.45,.053,.42],[-.21,.01,.96],[-.07,0,1],[.32,0,1],[.42,0,.84],[.47,-.01,.53],[.5,-.018,0]],body);
  if(c){
   this.skinPanels(t,l,y,d);
   this.exhibitScreen(t,l,y,d);
   this.exhibitStairs(t,l,y,d)
  }
  else if(b){
   hull([[.45,-.006,.54],[.47,-.006,.577],[.49,-.006,.464],[.502,-.006,.32],[.508,-.006,0]],glass);
   hull([[.312,.029,.19],[.35,.031,.46],[.403,.026,.47],[.424,.021,.34],[.446,.012,.11]],glass);
   for(let i=0;i<5;i++){
    const pt=(a,z,rad)=>[Math.cos(a)*rad*d,y-.006*l+Math.sin(a)*rad*d,z*l];
    const a=i*tau/5;
    brace(t,pt(a,.461,.68),pt(a,.491,.52),.053,body);
    brace(t,pt(a,.491,.52),pt(a,.508,.15),.053,body)
   }
  }else hull([[.202,.031,.23],[.285,.045,.55],[.36,.043,.51],[.41,.031,.46],[.449,.019,.07]],glass);

  recordPrism(t,[[-d,-l*.37],[d,-l*.37],[d,l*.42],[-d,l*.42]],y-d,y+d*1.2);
  const sidePanel=(offset,color,coords)=>{
   const vs=coords.map(([v,h])=>t.v(offset,y+l*h,l*v));
   for(let i=1;i+1<vs.length;i++)t.tops.tri(vs[0],vs[i],vs[i+1],color,undefined,t.i)
  };
  const tail=r?.153:c?.218:b?.177:.198;
  for(const side of [-1,1]){
   const off=side*l*.009;
   sidePanel(off,trim,[[-.43,.029],[-.54,tail],[-.47,tail],[-.246,.024]]);
   if(!c)sidePanel(off*1.11,p?0xce4735:0x87929a,[[-.45,tail*.74],[-.487,tail*.88],[-.43,tail*.88],[-.389,tail*.74]]);
   if(!r){
    const wing=c?[[0,l*.177],[side*w*.139,l*.142],[side*w*.5,-l*.036],[side*w*.5,-l*.101],
     [side*w*.187,-l*.066],[side*w*.094,-l*.096],[0,-l*.083]]:
     [[0,l*(b?.157:.193)],[side*w*.5,-l*(j?.202:b?.181:.121)],[side*w*.49,-l*(j?.26:b?.25:.19)],[0,-l*.146]];
    const top=x=>y+(c?.051:b?.007:.008)*l+Math.abs(x)*(c?-.025:.027);
    this.plate(t,wing,top,body,l*.017,trim);
    recordPrism(t,wing,Math.min(top(0),top(w*.5))-.017*l,Math.max(top(0),top(w*.5))+.04);
    const wingtip=[[0,-.31*l],[w*.194*side,-.453*l],[w*.182*side,-.52*l],[0,-.443*l]];
    this.plate(t,wingtip,y+l*(c||p?tail*.95:.04),p?trim:body,l*.012,trim);
    if(c||b)for(let fraction of c?[.161,.327]:[.078]){
     const x=w*fraction*side,y0=y-l*(c?.011:.007);
     brace(t,[x,y0,-.09*l],[x,y0,.081*l],l*.033,trim,12);
     brace(t,[x,y0,.067*l],[x,y0,.083*l],l*.034,b?body:0x788189,12);
     this.trim(t,x,y0+.034*l,.006*l,l*.024,l*.077,l*.083,trim);
     for(let a=0;a<10;a++){
      const v=tau*a/10,next=tau*(a+1)/10;
      t.tops.tri(t.v(x,y0,l*.082),t.v(x+Math.cos(v)*.03*l,y0+Math.sin(v)*.03*l,.082*l),
       t.v(x+Math.cos(next)*.03*l,y0+Math.sin(next)*.03*l,.082*l),c?0xb63837:dark,undefined,t.i)
     }
    }
   }
   if(c){
    const lip=0x707b84;
    // Raised centre on the T-tail, the colored fin panel and the
    // round-edged undercarriage fairing visible in the NWPU apron view.
    if(side===1)this.trim(t,0,y+.209*l,-.489*l,.944,.416,l*.091,trim);
    sidePanel(off*1.21,0xb72b38,[[-.466,.143],[-.466,.176],[-.423,.176],[-.423,.143]]);
    const star=(X,Z,H,R,col)=>{
     for(let i=0;i<10;i++){
      const at=j=>{
       const a=tau*j/10,r=R*(j%2?.406:1);
       return t.v(X,y+l*(H+Math.cos(a)*r),l*(Z+Math.sin(a)*r))
      };
      t.tops.tri(t.v(X,y+l*H,l*Z),at(i),at(i+1),col,undefined,t.i)
     }
    };
    star(off*1.28,-.427,.174,.0064,0xffda61);
    const mark=(x,u,v,h,col)=>sidePanel(side*x,col,[[u,-h],[v,-h],[v,h],[u,h]]);
    mark(d*1.007,-.216,-.157,.0064,0xfad573);
    mark(d*1.012,-.214,-.159,.0047,0xaf2737);
    star(side*d*1.022,-.185,.001,.017,0xffd76a);
    star(side*d*1.029,-.185,.001,.0123,0xac2231);
    const flank=(loc,opt,height,width)=>[side*(d*.882+opt*width),y-.897+height*width,loc*l];
    const stations=[[-.268,.08],[-.21,.76],[-.15,1.08],[-.03,1.095],[.01,.866],[.083,.06]];
    for(let j=1;j<stations.length;j++)for(let k=0;k<12;k++){
     const v=(index,m)=>{
      const a=m*tau/12;return t.v(...flank(stations[index][0],Math.cos(a)*1.121,Math.sin(a)*.813,stations[index][1]))
     };
     t.tops.quad(v(j-1,k),v(j-1,k+1),v(j,k+1),v(j,k),k<5?body:trim,1,1,t.i)
    }
    for(const fraction of [.161,.327]){
     const x=w*fraction*side,k=y-l*.011;
     for(const [u,R,tint] of [[-.09,.031,0x43515b],[-.076,.033,lip],[.067,.034,lip],[.083,.034,0x999fa1]]){
      brace(t,[x,k,l*(u-.002)],[x,k,l*(u+.001)],R*l,tint,16)
     }
     for(let n=0;n<16;n++){
      const a=tau*n/16,b=tau*(n+1)/16;
      const end=m=>t.v(x+Math.cos(m)*.0286*l,k+Math.sin(m)*.0286*l,-l*.093);
      t.tops.tri(t.v(x,k,-.093*l),end(b),end(a),0xb53534,undefined,t.i)
     }
    }
    brace(t,[side*w*.189,y+.044*l,-.066*l],[side*w*.494,y+.031*l,-.103*l],.057,lip,5);
    this.trim(t,side*w*.492,y+l*.024,-.06*l,.159,.467,.083*l,0x67717b)
   }
   if(p){
    this.trim(t,side*d*.984,y-.16*d,.025*l,.127,.31,.511*l,0xc04739);
    for(let i=0;i<12;i++)this.trim(t,side*d,y+.14*d,(i-5)*l*.04,.084,.29,.32,glass);
    brace(t,[d*side*1.23,y+.27*d,-.337*l],[d*side*1.23,y+.46*d,-.168*l],.723,0xa6372f,12)
   }
   if(b)for(const v of [.294,.33])this.trim(t,side*d,y+.11*d,v*l,.115,.51,.47,glass);
   for(const z of c?[-.111,-.062,-.016,.286]:b?[-.104,-.069,.311]:[-.096,.253]){
    const x=side*d*(z<0?1.23:.29),u=l*(c?.016:.019);
    brace(t,[side*d*.41,y-.4*d,z*l],[x,u,z*l],u*.22,trim,5);
    if(c){this.tyre(t,x,z*l,u);continue}
    brace(t,[x-u*.45,u,z*l],[x+u*.45,u,z*l],u,dark,9);
    this.trim(t,x,u,z*l,u*.89,u*1.51,u*1.24,dark);
    brace(t,[x-u*.55,u,z*l],[x+u*.55,u,z*l],u*.44,0x8d9391,7)
   }
  }
  if(r){
   t.post(0,y+d,.16*l,.095,1.76,0x687277);
   for(let i=0;i<3;i++)this.trim(t,0,y+d+1,.16*l,w,.071,.22,0x354744,i*PI/3)
  }
 }
});
