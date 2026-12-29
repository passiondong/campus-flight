'use strict';
// Original, procedurally drawn study plates. One atlas shared between
// lightboxes, drawer labels and backlit island graphics.
const MuseumPrint=(()=>{
 const papers={
  wings:['01','LEPIDOPTERA','鳞翅目','Wing scales'],
  beetles:['02','COLEOPTERA','鞘翅目','Hardened forewings'],
  fronds:['03','FERNS','蕨类植物','Fronds & spores'],
  plants:['04','SEEDS & FRUIT','种子与果实','Tropical plants'],
  shells:['05','MOLLUSCA','软体动物','Growth in spirals'],
  reef:['06','CORAL REEF','珊瑚礁','Tropical waters'],
  coast:['07','FISHES','鱼类','Coastal habitats'],
  fossil:['08','AMMONITES','菊石','Fossil forms'],
  birds:['09','AVES','鸟类','Form & flight'],
  history:['10','IN THE ARCHIVE','自然史档案','Research collections'],
  forest:['11','DIPTEROCARPS','热带林','Rainforest canopy'],
  pec:['12','MAMMALIA','哺乳动物','A marine giant'],
  shell:['13','DERMOCHELYS','棱皮龟','Singapore   /   1883'],
  jurassic:['14','DIPLODOCIDAE','梁龙科','Morrison Formation'],
  east:['15','TIDAL FORESTS','红树林','Land meets sea'],
  old:['16','A CABINET OF CURIOSITIES','藏品抽屉','A naturalist’s journal']
 };
 function draw(ctx,kind){
  const [id,name,cn,sub]=kind==='bloom'?['17','RAFFLESIA','大王花','Rainforest floor']:papers[kind],sea=kind==='reef'||kind==='coast'||kind==='pec',antique=['old','history','shell'].includes(kind);
  let state=+id*257;
  const rand=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296;
  const ink=sea?'#fff6df':antique?'#503824':'#323532';
  const light=sea?'#8de2e7':antique?'#84603d':'#9c572e';
  function line(color,x,y,X,Y,w=1){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()
  }
  function oval(x,y,s,t,c,a=0){
   ctx.beginPath();ctx.ellipse(x,y,s,t,a,0,tau);ctx.fillStyle=c;ctx.fill()
  }
  function shape(fill,str,border=null){
   const p=new Path2D(str);ctx.fillStyle=fill;ctx.fill(p);
   if(border){ctx.strokeStyle=border;ctx.lineWidth=.84;ctx.stroke(p)}
  }
  function space(x,y,s,angle,fn){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,s);fn();ctx.restore()}
  const bg=ctx.createLinearGradient(0,0,0,256);
  bg.addColorStop(0,sea?'#205061':antique?'#f3ddb4':'#fff8e3');bg.addColorStop(.57,sea?'#114053':antique?'#c7ac83':'#f0e1ca');bg.addColorStop(1,sea?'#142735':antique?'#ac8b61':'#c7ad8b');
  ctx.fillStyle=bg;ctx.fillRect(0,0,512,256);
  for(let i=0;i<620;i++)oval(rand()*512,rand()*256,.26+rand()*.756,.3,sea?'#ddddcc63':'#67371c36');
  ctx.fillStyle=ink;ctx.font='bold 19px Georgia,serif';ctx.fillText(name,23,27,318);
  ctx.font='600 13px "Microsoft YaHei",sans-serif';ctx.fillText(cn,350,26,99);
  ctx.textAlign='right';ctx.fillStyle=light;ctx.font='bold 16px Georgia,serif';ctx.fillText(id,490,27);ctx.textAlign='left';
  line(light,22,37,489,37,1.5);line(light,22,222,489,222,.7);
  ctx.fillStyle=ink;ctx.font='italic 14px Georgia,serif';ctx.fillText(sub,23,242);
  ctx.font='10px Arial,sans-serif';ctx.fillText('N A T U R A L   H I S T O R Y      /      N U S',294,242,193);
  ctx.save();ctx.beginPath();ctx.rect(17,40,478,179);ctx.clip();
  function butterfly(color,m){
   for(const side of [-1,1]){
    ctx.save();ctx.scale(side,1);
    shape('#292321','M 0 -5 C 17 -25 48 -27 41 -15 Q 35 0 24 5 C 33 17 17 26 9 17 L 6 26 L 4 15 Z');
    for(let i=0;i<6;i++){
     const a=i*.208-.994;
     oval(17*Math.cos(a)+1,15*Math.sin(a),m?9:11,1.36,color,a);
     oval(30-i*.98,-18+i*3.5,1.42,1.99,'#f2cc81',.35);
    }
    oval(13,9,9,6,color,.55);oval(17,11,3.3,3.3,'#262425');oval(17,11,1.69,1.69,'#fff6bb');
    line('#161219',0,-7,6,-20,1);ctx.restore()
   }
   oval(0,0,2.25,14,ink);oval(0,-9,2.51,2.52,'#262523')
  }
  if(kind==='wings'||kind==='beetles'||kind==='old'){
   for(let j=0;j<4;j++){
    const count=kind==='beetles'?8+j:5+j*2;
    for(let i=0;i<count;i++)space(22+(i+.5)*468/count,64+j*43,(.78-j*.103)*(.92+.34*rand()),(rand()-.5)*.19,()=>{
     const c=['#cd7222','#307583','#b78f32','#f4d8aa','#b45b40','#628065','#2670ab'][Math.floor(rand()*7)];
     if(kind!=='beetles'&&j!==3)butterfly(c,i%2);
     else{
      for(let s of [-1,1])for(let n=0;n<3;n++){line(ink,0,n*4-4,16*s,n*15-16,2);line(ink,16*s,n*15-16,21*s,n*22-21,1)}
      oval(0,1,9,15,'#201916');oval(0,-12,7,5,ink);oval(0,3,8,11,c);line(ink,0,-8,0,15,1);oval(3,-2,1.6,5,'#fff8bf88')
     }
    })
   }
  }else if(kind==='bloom'){
   for(let i=0;i<3;i++)space([83,254,430][i],131,[.67,1.01,.58][i],i*.732,()=>{
    for(let j=0;j<5;j++)space(0,0,1,j*tau/5,()=>{
     shape(j%2?'#c34c2d':'#af3319','M -11 -14 C -57 -68 -22 -90 12 -80 Q 61 -73 9 -13 Z','#732c21');
     for(let k=0;k<64;k++){
      let t=rand();oval((rand()-.5)*(20+24*Math.sin(t*PI)),t*45-73,.8+rand()*1.8,.94+rand()*1.06,'#fdd59d')
     }
    });
    oval(0,0,33,33,'#e59856');oval(0,0,24,24,'#6c211d');oval(0,0,11,11,'#c44f2e');
    for(let j=0;j<18;j++)oval(17*Math.cos(tau*j/18),17*Math.sin(tau*j/18),1.75,1.95,'#fac792')
   })
  }else if(kind==='plants'||kind==='fronds'){
   for(let i=0;i<6;i++)space(62+i*78,204,1,-.275+rand()*.405,()=>{
    const h=104+rand()*53,fern=kind==='fronds';
    line('#4d492d',0,0,0,-h,1.51);
    for(let j=0;j<(fern?17:5);j++){
     let v=j/(fern?17:5),y=-19-h*v*.855;
     for(const side of [-1,1]){
      const x=side*(1-Math.pow(v,1.98)),c=rand()>.5?'#59724a':'#637644';
      oval(x*13,y,16*Math.abs(x)+3,fern?2.78:9,c,-side*.64);
      line('#c9ce89',0,y+8,25*x,y-9,.741)
     }
    }
    if(!fern)for(let j=0;j<5;j++){const x=(rand()-.5)*33,y=-90-rand()*31;oval(x,y,5,7,j%2?'#ab4d20':'#d89235');oval(x-1,y-2,2,2,'#eed779')}
   })
  }else if(['shells','fossil'].includes(kind)){
   for(let i=0;i<4;i++)space(87+114*i,125,[.918,.726,.607,.775][i],.38*i,()=>{
    for(let j=0;j<193;j++){
     const a=j/9.45,v=3.24*Math.exp(.132*a);oval(Math.cos(a)*v,Math.sin(a)*v,v*.382,v*.256,j%3?'#b48440':'#6d4824',a)
    }
    line(ink,-42,73,42,73);for(let j=-4;j<=4;j++)line(ink,j*10,70,j*10,75)
   })
  }else if(kind==='coast'||kind==='reef'||kind==='pec'){
   const whale=kind==='pec';
   for(let i=0;i<(whale?1:9);i++){
    let k=i%3;space(whale?255:98+k*155,whale?144:72+Math.floor(i/3)*57,whale?2.61:.78+rand()*.185,(rand()-.5)*.235,()=>{
     const tone=['#cae3c9','#519eab','#ebae57','#a3b6b4'][Math.floor(rand()*4)];
     if(whale){
      shape('#7999a2','M-76 -9 Q-75 -19 -61 -18 L-37 -17 Q-31 -16 -29 -12 C-4 -8 60 -4 75 4 L88 1 L79 6 L86 11 L65 7 C30 11 -4 13 -58 8 L-68 8 L-65 4 L-74 3 Z','#afcccb');
      shape('#456674','M-34 3 L-8 16 Q-26 18 -34 3');oval(-41,0,1.17,1.17,ink);return
     }
     shape(tone,'M-62 1 Q-32 -35 22 -16 L46 -3 L68 -16 L64 0 L68 19 L46 5 Q-11 41 -62 1 Z',ink);
     shape('#507179','M-22 -19 L-5 -31 L23 -14 Z');oval(-39,-4,5.1,5.1,'#20202b');oval(-40,-6,1.88,1.88,ink);
     for(let j=0;j<6;j++)line('#3757629a',j*9-17,-17+j,j*9-11,17-j,2.7)
    })
   }
  }else if(kind==='birds'){
   for(let j=0;j<7;j++)space(53+67*j,194,.8,-.5+j*.123,()=>{
    for(let i=0;i<90;i++){
     const x=17*Math.sin(PI*i/90);line(i%8===0?'#b99b56':i<54?'#4a5f63':'#822f25',0,-i*1.41,x,-i*1.43-12,1.66);line('#856b49',0,-i*1.42,-x*.755,-i*1.43-12,1.48)
    }line(ink,0,9,0,-137,1.2)
   })
  }else if(kind==='shell'){
   space(254,137,1.2,0,()=>{
    for(let s of [-1,1]){ctx.save();ctx.scale(s,1);shape('#3a4841','M 20 -36 C 68 -72 151 -52 171 -29 L 102 -33 L 32 -8 Z');shape('#45564a','M 24 18 L 53 51 L 32 44 L 16 34 Z');ctx.restore()}
    oval(0,-49,11,15,ink);
    shape('#34433c','M 0 -46 Q 65 -51 0 65 Q-65 -51 0 -46');
    for(let i=-3;i<=3;i++)line('#c3b58a',i*8,-32,i*3,40,1.4)
   })
  }else if(kind==='jurassic'){
   for(let k=0;k<3;k++)space(211+21*k,[93,149,195][k],1.384-.225*k,0.007,()=>{
    const body=['#313d37','#77533b','#5b5b47'][k];
    shape('#95744c','M-21 -9 L-11 -7 L-12 9 L-6 18 L-6 20 L-15 20 L-20 5 Z M10 -9 L18 -11 L21 5 L29 19 L21 19 L10 5 Z');
    shape(body,'M-116 -19 Q-119 -25 -113 -26 C-93 -30 -80 -24 -56 -23 Q-31 -22 -23 -15 Q-8 -21 6 -18 Q16 -16 28 -10 C65 -13 91 -30 145 -37 C95 -26 65 -6 22 -3 L18 5 L14 16 L16 21 L5 21 L7 18 L6 0 Q-4 6 -19 -1 L-23 13 L-22 20 L-31 20 L-32 17 L-27 2 L-29 -8 C-52 -22 -81 -23 -104 -23 L-108 -19 Z');
    oval(-109,-23,.98,.89,'#e8dfbc');
    for(let j=-19;j<13;j+=3.8)line('#ede0b259',j,-13,j-1,-6,1.04)
   })
  }else if(kind==='history'){
   const c='#72523b';
   for(let i=0;i<6;i++){
    let x=28+i*78;
    ctx.fillStyle=c;ctx.fillRect(x,66,72,128);
    for(let j=0;j<4;j++){
     ctx.fillStyle='#473a30';ctx.fillRect(x+5,71+29*j,62,26);
     for(let k=0;k<5;k++){
      ctx.fillStyle=['#c6ad82','#90785d','#e1c68c','#bf9852'][Math.floor(rand()*4)];
      ctx.fillRect(x+7+12*k,77+j*29,9,18);ctx.fillRect(x+8+12*k,74+j*29,6,4)
     }
    }line(c,x-4,197,x+75,197,4)
   }
  }else{
   for(let j=0;j<24;j++){
    const x=18+rand()*475,y=45+rand()*128,r=9+rand()*30;
    line('#523b28',x,220,x+5,y,3+rand()*5);for(let k=0;k<6;k++)oval(x+rand()*44-18,y+rand()*27,r,r*.69,rand()>.5?'#3e5843':'#557456')
   }
  }
  ctx.restore()
 }
 function mount(r,group){
  const plates=r.plates;
  if(!plates?.length)return;
  const c=canvas(2048,1024),names=Object.keys(papers),pos=[],uv=[],idx=[];
  for(let i=0;i<names.length;i++){
   c.save();c.translate(i%4*512,Math.floor(i/4)*256);draw(c,names[i]);c.restore()
  }
  for(let [kind,x,y,z,w,h,a=0]of plates){
   const key=names.indexOf(kind);if(key<0)throw Error('Unknown plate '+kind);
   const k=pos.length/3;
   for(const [u,v]of [[0,0],[1,0],[1,1],[0,1]]){
    pos.push(x+Math.cos(a)*(u-.5)*w,y+(v-.5)*h,z-Math.sin(a)*(u-.5)*w);
    uv.push((key%4+.005+u*.99)/4,1-(Math.floor(key/4)+.009+(1-v)*.982)/4)
   }
   idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
  g.computeBoundingSphere();
  const tex=CampusPrint.make(c);tex.anisotropy=4;
  const mesh=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,toneMapped:false}));
  mesh.name='LK · illustrated cabinets';CampusPrint.bind(mesh);group.add(mesh)
 }
 return {mount,draw}
})();
