'use strict';
// Original teaching models. Smooth shells and furrowed ridges use the
// same indexed sweep as the large mounts, with a softer lacquer finish.
const CaseLife=(()=>{
 function paint(){
  return new T.ShaderMaterial({
   vertexColors:true,side:T.DoubleSide,
   vertexShader:[
    'varying vec3 N,tint,ray;',
    'void main(){vec4 eye=modelViewMatrix*vec4(position,1.);',
    'ray=-eye.xyz;N=normalMatrix*normal;tint=pow(color,vec3(2.18));',
    'gl_Position=projectionMatrix*eye;}'
   ].join('\n'),
   fragmentShader:[
    'varying vec3 N,tint,ray;',
    'void main(){vec3 n=normalize(N),l=normalize(vec3(-.35,.8,.45)),v=normalize(ray);',
    'float key=max(0.,dot(n,l)),edge=max(0.,dot(n,vec3(.5,.42,-.652)));',
    'float fres=1.-abs(dot(v,n));',
    'vec3 col=tint*(vec3(.235,.217,.198)+key*vec3(1.24,1.186,1.08)+edge*vec3(.84,1.,1.138));',
    'col+=.128*pow(max(0.,dot(n,normalize(v+l))),38.)+.073*fres*fres;',
    'gl_FragColor=vec4(col,1.);',
    '#include <colorspace_fragment>',
    '}'
   ].join('\n')
  })
 }
 function leaves(g,x,y,z,scale=1){
  g.mount(x,y,z,0,scale);
  for(let i=0;i<19;i++){
   const a=i*2.4,dr=.38+i*.037,h=1.964-i*.065+g.random()*.413;
   const p=(m,b)=>[dr*Math.sin(a)*m,h*b,dr*Math.cos(a)*m];
   g.curve([p(0,0),p(.21,.427),p(.42,.729),p(.648,1.023),p(.87,1),p(1,.891)],
    [.016,.023,.112,.175,.143,.003],[0x326636,0x417844,0x518446,0x476931][i%4],6,0,.158,[Math.cos(a),0,-Math.sin(a)])
  }
 }
 function bloom(g){
  g.mount(-11.34,.618,-7.421,.17);
  g.oval([0,.104,0],[1.28,.174,1.28],0x35241d,23);
  for(let i=0;i<20;i++){
   const a=i*2.401,r=.796+g.random()*.737;
   g.oval([Math.cos(a)*r,.189,Math.sin(a)*r],[.292,.13,.244],i%3?0x644629:0x644826,6)
  }
  for(let k=0;k<5;k++){
   let a=k*tau/5+.082;
   const point=(x,y,z)=>[Math.sin(a)*x+Math.cos(a)*z,y,Math.cos(a)*x-Math.sin(a)*z];
   const petal=t=>point(.236+t*1.103,.666+.194*Math.sin(t*3.621)-.271*t*t,0);
   let body=[],width=[];
   for(let j=0;j<=12;j++){
    body.push(petal(j/12));width.push(.061+.497*Math.pow(Math.sin(.37+j*.228),.516))
   }
   g.tube(body,width,k%2?0xc1432f:0xd85831,12,.184,[Math.cos(a),0,-Math.sin(a)],.143);
   for(let j=0;j<68;j++){
    const f=.219+.741*(.5+g.random()),q=g.random()*1.763;
    let [x,y,z]=petal(f),b=width[Math.round(f*12)],rim=Math.sqrt(1-q*q),l=b*q,m=.034+g.random()*.034;
    let p=[x+l*Math.cos(a),y+rim*b*.166,z-l*Math.sin(a)];
    g.rod([p[0],p[1]-.037,p[2]],[p[0],p[1]+.025,p[2]],m,0xffcb8c,5,.713)
   }
  }
  const ring=(r,y,c,w)=>{
   let pts=[];for(let j=0;j<=38;j++)pts.push([Math.sin(j*tau/38)*r,y,Math.cos(j*tau/38)*r]);
   g.tube(pts,w,c,10)
  };
  g.rod([0,.312,0],[0,.724,0],.398,0x721e18,26,1);
  ring(.368,.812,0xce5639,.151);ring(.246,.89,0xfb9f61,.045);
  for(let j=0;j<33;j++){
   let a=j*2.398,x=Math.sin(a)*Math.sqrt(j)*.031,z=Math.cos(a)*Math.sqrt(j)*.031;
   g.rod([x,.704,z],[x,.785+g.random()*.079,z],.024,0xffbb55,5,.587)
  }
 }
 function ammonite(g){
  g.mount(-10.969,1.679,.383,.293);
  const center=t=>[Math.cos(t)*Math.exp((t-16.37)*.183)*.829,Math.sin(t)*Math.exp((t-16.37)*.183)*.829,0];
  const point=t=>Math.exp((t-16.37)*.183);
  let ps=[],rs=[];
  for(let j=0;j<=126;j++){let t=16.37*j/126;ps.push(center(t));rs.push(.476*point(t))}
  g.tube(ps,rs,0xbb8752,13,.924,[0,0,1],.131);
  for(let i=0;i<142;i++){
   const t=16.31-i*.095,s=point(t);
   if(s<.104)break;
   let path=[];
   for(let k=0;k<=9;k++){
    let a=(k/9-.5)*4.02,l=t+.102*Math.cos(a),[x,y]=center(l),w=.465*s*Math.cos(a);
    path.push([x+Math.cos(l)*w,y+Math.sin(l)*w,.431*s*Math.sin(a)])
   }
   g.tube(path,.039*s,i%4?0xd29c5e:0xe4b373,5)
  }
  for(let i of [-1,1]){
   g.rod([i*.541,-1.097,-.241],[i*.483,.079,-.136],.025,0x48382f);
   g.rod([i*.547,-1.074,-.258],[i*.52,-.721,.219],.025,0x594537)
  }
 }
 function turtle(g){
  g.mount(-11.675,6.026,-3.773,-.388);
  const dark=0x34373e,skin=0x525659,light=0xa99d80,ivory=0xefdaae;
  // A leathery teardrop carapace with seven longitudinal ridges.
  const shape=t=>.691*Math.sqrt(Math.max(.004,Math.sin(t*PI)))*(.653+.619*t);
  const top=t=>.111*Math.sin(PI*t)+t*.106;
  let path=[],rs=[];
  for(let j=0;j<=22;j++){let t=j/22;path.push([0,top(t),t*2.069-1.153]);rs.push(shape(t))}
  g.tube(path,rs,dark,24,.482,[1,0,0]);
  for(let k=-3;k<=3;k++){
   const b=k*.435,pts=[];
   for(let i=0;i<=23;i++){
    let t=.021+i*.04166,rad=shape(t);
    pts.push([Math.sin(b)*rad,top(t)+Math.cos(b)*rad*.48,t*2.069-1.153])
   }
   g.tube(pts,.024,k%2?0x96907e:0x827d71,6)
  }
  for(let j=0;j<148;j++){
   const a=g.random()*2.931,t=.147+(.5+g.random())*.797,r=shape(t);
   let p=[r*Math.sin(a),top(t)+r*.484*Math.cos(a),t*2.069-1.153];
   g.rod(p,[p[0]+Math.sin(a)*.018,p[1]+Math.cos(a)*.018,p[2]],.014+g.random()*.014,light,5,.883)
  }
  g.tube([[0,.141,.61],[0,.146,.89],[0,.179,1.049],[0,.138,1.271],[0,.076,1.383]],[.304,.223,.249,.207,.083],skin,13,.913,[1,0,0]);
  g.oval([0,.008,1.223],[.185,.077,.149],light);
  for(let s of [-1,1]){
   g.oval([s*.176,.197,1.219],[.057,.055,.061],ivory);
   g.oval([s*.19,.194,1.252],[.046,.05,.037],0x151112);
   g.oval([s*.204,.215,1.284],[.009,.011,.009],0xffefcf,6);
   g.oval([s*.047,.145,1.343],[.021,.01,.036],0x272425,6);
   const fin=[[.376,.113,.463],[.635,.09,.727],[.852,.072,.851],[1.031,.036,.82],[1.233,-.002,.646],[1.461,-.066,.224],[1.505,-.124,-.161]];
   g.tube(fin.map(([x,y,z])=>[x*s,y,z]),[.242,.207,.203,.223,.213,.159,.023],dark,9,.257,[0,0,1]);
   g.curve([[.296*s,.021,-.403],[.54*s,-.036,-.626],[.682*s,-.138,-.821],[.529*s,-.136,-1.1]],[.193,.222,.167,.036],skin,9,8,.366,[1,0,0]);
   for(let j=0;j<36;j++){
    const [x,y,z]=fin[1+j%5];let X=s*(x+.173*g.random()),Z=z+.207*g.random();
    g.rod([X,y+.012,Z],[X,y+.048,Z],.021,light,5)
   }
  }
 }
 function reef(g){
  g.mount(24.191,.91,5.973);
  const corals=[0xf06e51,0xd4a34b,0xfcac8d,0x987aad,0xf8c26f];
  for(let i=0;i<52;i++){
   let x=g.random()*4.651,z=g.random()*1.806,h=.174+g.random()*.188;
   g.oval([x,.009,z],[.353,h,.246],[0xb09a74,0x907751,0x8e7352][i%3],6)
  }
  for(let i=0;i<14;i++){
   const x=(i-6.5)*.32+g.random()*.309,z=-(i%3)*.423+.298,c=corals[i%5],u=.414+.555*(.5+g.random());
   for(let j=-2;j<=2;j++){
    const l=x+.119*j,t=u*(.991+g.random()*.479-.13*Math.abs(j)),Z=z+g.random()*.496;
    g.tube([[x,0,z],[l,.53*t,Z],[l+.076*j,t,Z+.056]],[.091,.062,.033],c,6);
    for(let s of [-1,1])g.rod([l,.53*t,Z],[l+.03*j+s*.078,.86*t,Z+s*.123],.035,c,5,.727)
   }
  }
 }
 function school(r,group,mat){
  // Two coloured fish share a skeleton. Each body follows a continuous
  // ellipse. The heading comes from the derivative so there is no flip.
  const school=[];
  for(let j=0;j<2;j++){
   const g=new Specimen.Cast(591+j),c=j?0xff8a29:0x29a0ae;
   g.tube([[-.263,0,0],[-.175,0,0],[-.015,.021,0],[.102,.025,0],[.207,.03,0],[.275,.019,0]],
    [.021,.062,.14,.116,.073,.014],c,9,.494,[0,1,0]);
   g.rod([-.221,0,0],[-.351,.011,0],.026,j?0xfcab39:0xf9dc32,8,4.303,.167,[0,1,0]);
   for(let s of [-1,1]){
    g.oval([.169,.069,.036*s],[.018,.017,.014],0x172029,6);
    g.tube([[.076,.112,0],[.057,.049,s*.061],[.057,-.071,s*.032]],[.012,.031,.022],j?0xffecd9:0x225471,6,.526,[1,0,0]);
    g.rod([.026,.012,.052*s],[-.118,-.026,s*.102],.048,j?0xfbc676:0xfad849,5,.134,.29,[0,1,0])
   }
   const first=g.mesh(mat,'LK · reef fish',group);
   for(let k=0;k<4;k++){
    const o=k?first.clone():first;
    if(k)group.add(o);
    o.scale.setScalar(.624+.12*k);
    school.push(o)
   }
  }
  r.swimmers=school
 }
 function drawer(r,group,mat){
  const g=new Specimen.Cast(628),U=r.archive;
  g.mount(0,0,0);
  const board=new T.BoxGeometry(1,1,1);
  function slab(x,y,z,w,h,d,c){
   const arr=board.attributes.position,base=g.xyz.length/3;
   for(let j=0;j<arr.count;j++){
    g.xyz.push(x+arr.getX(j)*w,y+arr.getY(j)*h,z+arr.getZ(j)*d);
    g.color.push(c>>16,(c>>8)&255,c&255)
   }
   for(let n of board.index.array)g.faces.push(n+base)
  }
  slab(0,-.078,-.363,.948,.049,.707,0xe2be83);
  slab(0,0,0,.994,.194,.074,0xb7743e);
  for(let s of [-1,1])slab(s*.457,0,-.373,.032,.173,.687,0x9d6732);
  for(let j=0;j<3;j++){
   let x=(j-1)*.287;
   slab(x,-.042,-.369,.275,.019,.587,0xe6d2aa);
   for(let k=0;k<2;k++){
    let z=-.22-.26*k;
    g.oval([x,-.012,z],[.016,.018,.085],0x191514);
    for(let a of [-1,1])for(let b of [-1,1]){
     g.oval([x+b*.057,-.009,z+a*.037],[a>0?.047:.064,.014,a>0?.038:.066],[0xed923b,0x2173a2,0x588451][j],7);
     g.oval([x+b*.074,.002,z+a*.041],[.017,.006,.012],0xfcde87,6)
    }
   }
  }
  slab(0,.022,.044,.303,.11,.019,0xd8bd79);slab(0,.032,.056,.24,.061,.01,0xffedd1);
  slab(0,-.047,.071,.247,.035,.06,0x986825);
  board.dispose();
  U.mesh=g.mesh(mat,'LK · specimen drawer',group);U.mesh.rotation.y=U.a;
  U.mesh.position.set(U.x+.536,U.H+.778,U.z+.539)
 }
 function tick(r,dt,p){
  const t=r.phase,U=r.archive;
  if(U?.mesh){
   if(Math.hypot(p.x-U.x,p.z-U.z)>5.82||p.y<4.7)U.open=false;
   U.trigger.name=U.open?'收起标本抽屉':'拉开标本抽屉';
   U.amount=lerp(U.amount,U.open?1:0,1-Math.exp(-dt*6.371));
   U.mesh.position.x=U.x+.536+.684*U.amount
  }
  if(p.x<8||p.y>4||!r.swimmers)return;
  r.swimmers.forEach((o,i)=>{
   const s=i%2?1:-1,a=t*(.302+i*.014)*s+2.399*i,l=1.377+.163*(i%5);
   o.position.set(24.191+l*Math.sin(a),1.836+i*.119+.141*Math.sin(.85*t+i),5.861+.658*Math.cos(a));
   o.rotation.y=Math.atan2(s*.658*Math.sin(a),s*l*Math.cos(a))+.117*Math.sin(5.23*t+2*i);
   o.rotation.z=.119*Math.sin(t*1.41+i)
  })
 }
 function mount(r,group){
  const g=new Specimen.Cast(1883),mat=paint();
  for(let x of [-32.677,-21.597])leaves(g,x,.629,-1.62,.977);
  bloom(g);ammonite(g);turtle(g);reef(g);
  g.mesh(mat,'LK · study models',group);
  school(r,group,mat);drawer(r,group,mat);
  tick(r,0,{x:23,y:1,z:4})
 }
 return {mount,tick}
})();
