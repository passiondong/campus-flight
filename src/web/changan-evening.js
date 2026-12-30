'use strict';
Object.assign(NWPU,{
 sailLight(s,F,X,E,H){
  const {group,strip,glow,finish}=ArchitecturalLight;
  group();
  for(let j=0;j<8;j++){
   const top=8.36+j*4.77;
   for(const [offset,half,intensity]of [[0,.651,1.42],[1.33,.342,1.08],[3.16,.352,.864]]){
    const h=top+offset,a=h<15.11?-X:Math.max(-X,(h-28.27)/.2631);
    if(a>=E-.29)continue;
    strip(s,[a,h,F+1.19],[E+.22,h,F+1.19],half,0xff811b,intensity*.934);
    if(!offset)strip(s,[E+.12,h,F+1.16],[E+.127,h,F-5.93],half,0xffc064,.86)
   }
   for(let i=-20;i<21;i++){
    const x=i*3.38+.61;
    if(x+3.2>E||top+3.35>H(x)||Math.sin(i*6.165+j*17.539)<-.632)continue;
    const tint=Math.sin(i*2.33+j*5.064)>.39?0xffbb7a:0x509fff;
    strip(s,[x,top+2.581,F+.176],[x+3.01,top+2.581,F+.176],.83,tint,.793);
    glow(s,x+1.46,top+2.18,F+.18,1.84,1.125,tint,.237)
   }
  }
  strip(s,[-43.5,H(-43.5)+.246,F+.55],[E,H(E)+.246,F+.55],.43,0xffb53d,1.23);
  for(let j=0;j<4;j++){
   const y=31.94+4.72*j;
   strip(s,[E+.159,y,F-31],[E+.156,y,F+.12],.491,0x6aaeff,.855);
   if(j<3)for(let k=0;k<6;k++){
    const z=-49.12+4.93*k;
    strip(s,[E+.282,y+2.18,z-1.82],[E+.282,y+2.18,z+1.94],1.51,0x479bff,.897)
   }
  }
  for(let u=-21;u<68;u+=7.67)glow(s,u,2.139,F+.29,1.467,2.519,0xffb641,.521);
  for(const u of [24.1,45.9])glow(s,u,3.996,F-.42,5.771,.796,0xffbc6e,.62);
  for(const u of [-7.6,-3.83,0,3.83,7.6]){
   strip(s,[34.91+u-.991,4.058,F-.732],[34.91+u+.991,4.058,F-.732],.417,0xffdc91,.681)
  }
  finish('长安校区图书馆 · 夜景照明')
 },
 coneLight(s){
  const {group,strip,finish}=ArchitecturalLight;
  group();
  for(let j=0;j<36;j++){
   const p=(i,r,y)=>[Math.cos(i*PI/18)*r,y,Math.sin(i*PI/18)*r];
   strip(s,p(j,11.41,1.111),p(j+1,11.41,1.111),.421,0x65c4ff,1.186);
   strip(s,p(j,9.422,4.111),p(j+1,9.422,4.111),2.57,0xff7229,(j%3?.618:.874));
   strip(s,p(j,7.387,9.356),p(j+1,7.387,9.356),.264,0xffae49,1.198)
  }
  finish('启真湖 · 玻璃天窗')
 },
 galleryLight(s,outer){
  const {group,strip,finish}=ArchitecturalLight;
  group();
  for(let j=0;j<outer.length-1;j++){
   const a=outer[j],b=outer[j+1],p=(v,y)=>[v[0]*1.007,y,v[1]*1.007];
   for(const y of [5.78,16.41]){
    strip(s,p(a,y),p(b,y),.486,0xffbc59,1.09)
   }
   if(j<8||j>=28)for(const h of [8.88,13.81]){
    if((j*5+Math.round(h))%7>1)strip(s,p(a,h),p(b,h),1.19,0x71bdff,.91)
   }
  }
  finish('启真楼 · 弧形回廊')
 },
 gateLight(s){
  const {group,glow,strip,finish}=ArchitecturalLight;
  group();
  for(const a of [-1,1]){
   for(const x of [8.63,19.96,31.29]){
    for(let i=-1;i<=1;i++){
     glow(s,x*a+i*1.28,3.484,1.72,.925,3.141,0xffd990,.622);
     glow(s,x*a+i*1.28,6.798,1.72,.893,4.697,0xffca6e,.312)
    }
    strip(s,[a*x-2.244,9.177,2.372],[a*x+2.244,9.177,2.372],.574,0xffc280,.94)
   }
   for(const x of [14.1,25.6])for(let j=-1;j<=1;j++)glow(s,x*a+j*.55,j===0?6.067:5.59,3.181,.722,.821,0xffd07e,.75)
  }
  for(let i=0;i<6;i++)glow(s,(i-2.5)*2.973,1.18,3.686,2.647,1.379,0xffdda3,.094);
  finish('东门 · 石柱地灯')
 }
});
