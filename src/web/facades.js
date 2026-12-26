'use strict';
// Each repeating tile represents four structural bays and four storeys.
const fronts=['classroom','balcony','glass','brick','ribbon','louvers','service','terrace','stone','college','courtyard'];
function elevation(b){
 const id=Math.abs(b.id),pickType=a=>a[((id^(id>>>8))>>>0)%a.length];
 if(b.k==='cover')return 0;
 if(b.k==='small'||b.a<72||/substation|pump house|PUB Service|water tank|开闭所|水房|暖气中心/i.test(b.n))return 6;
 if([54583930,140087580,140087584,54583490,125774787,83889958,-15522104,125842215,420847275,1060426986,141912974,141912739,380518636,425242348].includes(b.id))return 2;
 if(D.k==='xdu'){
  if(b.k==='res')return b.z>160?7:1;
  if(/^[A-G]楼$|信远楼/.test(b.n))return 0;
  if(/行政/.test(b.n))return 8;
  if(b.k==='gym'||b.id===290847631)return 4;
  return pickType([3,8,0,4])
 }
 if(D.k==='seu'){
  if(b.k==='res')return /橘园/.test(b.n)?3:/梅园/.test(b.n)?1:7;
  if(/体育|训练/.test(b.n))return 2;
  if(/食堂|餐厅|浴室/.test(b.n))return 3;
  if(/科研|实验|交通/.test(b.n))return 4;
  return pickType([8,8,0,4,3])
 }
 if(b.k==='res'){
  if(D.k==='nus'&&b.z<-610)return 7;
  return b.l>9?pickType([1,7,5]):pickType([7,1,1,3])
 }
 if(D.k==='ntu'&&/Spine|BLK|Academic Block/.test(b.n))return 4;
 if(/Medicine|MD[0-9]|^S1\d|Engineering|^E\d|^AS[1-9]|Laborator|Research/.test(b.n))return pickType([4,5,4,2,0]);
 if(/^LT|Lectur|Theatre/.test(b.n))return 8;
 if(b.k==='gym'||b.l>10)return 2;
 return pickType([0,2,2,4,5,8])
}
function wallColor(b,style){
 const select=a=>a[Math.abs(b.id*13)%a.length];
 if(style===6)return select([0xcbd1ca,0xe8e3d8,0xe6e5dd]);
 if(style===3)return 0xfff5e9;
 if(D.k==='xdu'){
  if(/^[A-G]楼$/.test(b.n))return 0xf6d6a5;
  return b.k==='res'?select([0xf7d5bf,0xf5dbc5,0xf8dcca,0xefd4bd]):select([0xfff4dc,0xf3e6d5,0xf8f1e3,0xf6dec4])
 }
 if(D.k==='seu')return b.k==='res'?select([0xe9c2ab,0xf3cbb4,0xf4dacc]):select([0xf1ebdd,0xf0e0ca,0xe3e1d9,0xf6efe2]);
 if(style===2)return select([0xf5fcff,0xdce9ed,0xe0f1ee,0xfff9e9,0xe3f0f5]);
 return select([0xf1f3ec,0xfff3db,0xe2ecea,0xf1f2ed,0xf7eee5,0xece6dd])
}
function facade(style){
 const c=canvas(1024),saved=seed,name=fronts[style];
 seed=31475+style*3943;c.scale(2,2);
 function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function grad(x,y,w,h,a,b,mid){
  let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);
  if(mid)g.addColorStop(.46,mid);fill(x,y,w,h,g)
 }
 function pane(x,y,w,h,split,options={}){
  let {trim='#36505b',sill=true,open=false,dark=false}=options;
  fill(x-1.5,y-2,w+3,h+4,'#a6a49b');
  fill(x,y,w,h,'#253944');
  const base=pick(dark?['#547185','#517282','#577995','#487079']:['#87acb9','#718f9f','#91aebb','#7e9caa','#6f98a9','#89a8ad']);
  grad(x+1,y+2,w-2,h-3,base,pick(['#304454','#334e5c','#415564','#435d65']),'#60818d');
  for(let k=0;k<split;k++){
   const u=x+k*w/split+1,l=w/split-2;
   if(rand()<.33)fill(u,y+1,l,h-2,pick(['#d5ebf311','#13202c26','#091d2928','#dceaf024']));
   if(!open&&rand()<.43){
    const bh=h*pick([.16,.27,.46,.63]);
    fill(u,y+1,l,bh,'#e0dbce61');
    for(let z=0;z<bh;z+=2.9)fill(u,y+2+z,l,.62,'#202b3436');
    fill(u,y+1+bh,l,.9,'#c1c6c4')
   }
   if(k)fill(u-1.75,y,.98,h,trim);
   if(k&&!dark)fill(u-.6,y,.7,h,'#d5e3e776')
  }
  fill(x,y,w,1.52,trim);fill(x,y+h-2,w,2,trim);
  if(!open)fill(x,y+h*.29,w,1.46,trim);
  fill(x,y,2,h,'#111d223a');
  grad(x,y,w,Math.min(12,h*.18),'#0b161883','#13202900');
  if(sill){fill(x-3,y+h,w+6,4,'#efece2');grad(x-3,y+h+4,w+7,6,'#524b424b','#54535300')}
 }
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  c.save();c.translate(i*128,j*128);fill(0,0,128,128,'#fbfaf4');
  if(name==='college'){
   fill(0,0,128,128,'#fcfbf8');
   fill(22,13,84,79,'#cbcaca');
   pane(26,17,77,72,2,{trim:'#394650',dark:true,sill:false});
   fill(10,11,4,86,'#dfdfdb');fill(115,11,3.5,86,'#ededeb');
   fill(24,88,82,4,'#c5c8c7');
   fill(20,14,88,3,'#475054');grad(20,17,88,23,'#202422a7','#373c4000');
   fill(22,91,84,2,'#fff');fill(0,124,128,.86,'#cfcfcb')
  }else if(name==='courtyard'){
   fill(0,0,128,128,'#fffef7');
   fill(4,4,2,120,'#e6e0d8');fill(122,4,2,120,'#e6e0d8');
   for(let i=0;i<28;i++){
    fill(15,16+i*3,14,1.5,'#b8b0a7');fill(99,16+i*3,14,1.5,'#b8b0a7')
   }
   pane(30,15,68,88,2,{dark:true,trim:'#343c3e'});
   fill(30,77,68,2.26,'#434749');fill(30,80,68,22,'#2d383f91');
   grad(16,14,96,30,'#28252077','#1a1e2200');
   fill(0,113,128,1,'#c0bbb2');fill(0,116,128,3,'#fffcf3')
  }else if(name==='stone'){
   for(let n=0;n<8;n++)for(let m=0;m<3;m++){
    let x=m*43,y=n*16;
    fill(x,y,43,16,pick(['#e4e1d7','#e6e3d6','#e3e1db','#e6e4df']));
    fill(x,y,43,.72,'#bdb9ab');fill(x,y,.7,16,'#c8c4ba')
   }
   pane(25,17,79,74,3,{trim:'#455862'});fill(21,14,4,80,'#b0a995');fill(104,14,4,80,'#f6f2e7');
   fill(0,114,128,5,'#cecbbe')
  }else if(name==='brick'){
   fill(0,0,128,128,'#c4a58f');
   for(let v=0;v<32;v++)for(let k=-1;k<11;k++){
    fill(k*12.8+v%2*6.4,v*4,12.25,3.46,pick(['#b87251','#ad664c','#b26345','#af6648','#ae6c52','#bc785a']))
   }
   fill(14,12,100,86,'#ede5d3');pane(18,17,92,76,3);
   fill(0,111,128,5,'#d3c4ab');fill(0,116,128,2,'#8c654b')
  }else if(name==='glass'){
   fill(0,0,128,128,'#425966');
   pane(1,2,126,119,3,{sill:false,dark:true,open:true,trim:'#263e4b'});
   fill(1,10,126,1,'#b6cad666');
   fill(0,95,128,2,'#354d5a');fill(0,97,128,22,'#7b9aab77');fill(0,119,128,3,'#1c3442');
   fill(0,0,1.8,128,'#9fb7be');fill(0,122,128,6,'#b0c0c4')
  }else if(name==='ribbon'){
   grad(0,0,128,128,'#ebe8dc','#d3d4cd');pane(.5,11,127,76,4,{sill:false,dark:true});
   grad(0,8,128,21,'#0d253380','#12233200');
   fill(0,87,128,5,'#fdfdf9');fill(0,92,128,5,'#acb2ae');
   for(let v=0;v<3;v++){fill(0,102+v*6,128,1.5,'#afb1a9');fill(0,104+v*6,128,1,'#f8f8ef')}
   fill(0,0,2,128,'#c1c4ba');fill(0,121,128,7,'#edece3')
  }else if(name==='balcony'||name==='terrace'){
   let terrace=name==='terrace';
   fill(2,2,124,108,'#d9cfc0');pane(9,12,110,94,terrace?4:3,{sill:false});
   grad(2,1,124,31,'#0d1a25a6','#17243009');
   for(let v=0;v<3;v++)fill(4+v*41,4,1.2,102,'#1d324032');
   if(rand()<.35){fill(79,80,29,19,'#e3e1da');fill(81,82,23,14,'#879593');for(let i=0;i<5;i++)fill(81,83+i*2.55,23,.89,'#c7d2ca')}
   fill(2,75,124,3,terrace?'#545f65':'#fcfcfa');
   fill(0,78,128,25,terrace?'#9ac1c447':'#fffafa0d');
   for(let x=3;x<128;x+=terrace?30:7.5)fill(x,76,1.64,35,terrace?'#526068':'#cdd4d2');
   fill(0,106,128,12,'#e0ded2');fill(0,107,128,3,'#fffcf1');fill(0,118,128,8,'#bdbbb2');
   fill(0,0,5,106,'#f6f1e9');fill(5,2,3,104,'#726f6738')
  }else if(name==='louvers'){
   pane(3,12,122,88,3,{trim:'#263e4b'});
   for(let k=0;k<5;k++){
    let x=5+k*26;
    fill(x,11,10,90,'#16273645');fill(x,6,5,105,k%2?'#f1e9d9':'#dfd3bd');fill(x+5,6,1.8,105,'#afaaa0')
   }
   fill(0,112,128,3,'#aaa99b');fill(0,117,128,7,'#dadbd3')
  }else if(name==='service'){
   fill(0,0,128,128,'#e5e6df');fill(0,0,1,128,'#c8ccc6');
   for(let v=0;v<2;v++){
    fill(10+58*v,20,47,36,'#778589');
    for(let n=0;n<8;n++)fill(11+58*v,21+n*4,45,2.3,'#b0b9b8')
   }
   fill(0,110,128,18,'#c3c5c0')
  }else{
   fill(0,0,128,128,'#f9f7ef');
   fill(11,13,106,84,'#d4cdbc');
   pane(15,17,98,77,3);
   fill(0,107,128,1.3,'#c7c1b3');fill(0,110,128,3,'#fffdf9');
   fill(0,124,128,4,'#dfdcd2');fill(2,0,1.1,128,'#dfdbd2')
  }
  grad(0,0,128,name==='balcony'?13:8,'#3c3e423c','#44454600');
  c.restore()
 }
 seed=saved;
 const t=texture(c,true);t.anisotropy=8;return t
}

