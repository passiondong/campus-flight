'use strict';
// South gate tower pair centred on the mapped pavilions. The centre is a
// detached name wall. The road divides to either side of that wall.
const jiulongEntry=[-99.1,659.9,-.062];
function southPaving(c){
 c.save();c.translate(...jiulongEntry.slice(0,2));c.rotate(jiulongEntry[2]);
 c.fillStyle='#bab7af';
 c.beginPath();c.moveTo(-53,-12.4);c.lineTo(53,-12.4);c.lineTo(53,13);
 c.lineTo(24,32);c.lineTo(24,72);c.lineTo(-24,72);c.lineTo(-24,32);c.lineTo(-53,13);c.fill();
 c.fillStyle='#d6ccb9';c.fillRect(-49.53,-9.4,99.06,21.82);
 c.fillStyle='#c9c6bf';c.fillRect(-11,-7,22,34.11);
 for(let j=0;j<22;j++){c.fillStyle='#a59e96';c.fillRect(j-10.77,-3.4,.069,15.6)}
 c.fillStyle='#d8cdb6';c.fillRect(-20.35,-61.2,40.7,25.79);
 for(let j=0;j<17;j++){
  c.fillStyle='#bfb092';c.fillRect(j*2.42-19.35,-60.02,.118,22.03);
  c.fillStyle='#baa998';c.fillRect(-19.64,-60.09+j*1.36,39.28,.09)
 }
 for(let sign of [-1,1]){
  c.fillStyle='#799454';c.fillRect(sign*15.6-3.61,-58.57,7.22,16.49);
  c.fillStyle='#8faf5a';c.fillRect(sign*15.6-3.21,-58.08,6.42,15.52);
  for(let j=0;j<4;j++)planted.push([-99.1+sign*26+j*.51,687.3+j*9.73,60+j*6,1])
 }
 c.restore()
}
function southPavilion(s,side){
 const [x,z]=jiulongEntry;
 s.x=x;s.z=z;s.base=height(x,z);
 const u=side*(side===1?22.02:26.4),beige=0xd9d5c8,edge=0xb8b2a6,trim=0x92908a,ink=0x48545c;
 const tower=setAxis(s,u,.07);tower.base=s.base;
 tower.block(0,0,6.17,8.48,-1.62,12.01,0,beige,trim);
 for(let sign of [-1,1]){
  tower.block(sign*2.65,0,1.11,8.86,-1.71,11.93,0,0xcdc7b9,trim);
  tower.box(0,1.53,sign*4.24,3.96,3.51,.15,ink);
  for(let j=-3;j<=3;j++)tower.box(.61*j,1.52,sign*4.37,.069,3.32,.11,0x809197);
  tower.box(0,3.27,sign*4.33,4.15,.34,.51,edge);
  for(let j=0;j<14;j++)tower.box(0,j*.54+3.44,sign*4.257,5.82,.024,.027,0xb6b0a6);
  for(let j=0;j<9;j++)tower.box(3.09*sign,1.09+j*1.08,0,.049,.031,8.02,0xada89d);
  tower.box(0,9.16,sign*4.25,5.79,.11,.11,0xb3ada3);
  for(let a of [-2.45,2.45]){
   tower.box(a,10.28,sign*4.52,.27,1.41,1.19,trim);
   brace(tower,[a,9.04,sign*4.38],[a,10.28,sign*5.58],.154,trim)
  }
 }
 tower.box(0,10.62,0,9.71,.59,11.84,edge);
 tower.box(0,10.97,0,9.93,.21,12.15,0x8b8780);
 tower.box(0,11.59,0,6.5,1.3,8.51,0xc7c4bb);
 tower.box(0,12.26,0,6.69,.14,8.72,0xa3a29d);
 // A cast bronze circular medallion with a simplified foundation year.
 for(let sign of [1,-1]){
  const r=1.08;
  for(let j=0;j<40;j++){
   const a=j/40*tau,b=(j+1)/40*tau;
   for(let rad of [r,r*.89])brace(tower,[rad*Math.cos(a),8.44+rad*Math.sin(a),sign*4.34],[rad*Math.cos(b),8.44+rad*Math.sin(b),sign*4.34],.037,0x7d7460,4)
  }
  tower.sign('东南大学',0,8.73,4.39*sign,1.42,.44,'#887855',sign<0?PI:0);
  tower.sign('1902',0,8.12,4.39*sign,.98,.33,'#847859',sign<0?PI:0)
 }
 const len=(side<0?22:20),outward=u+side*len*.5;
 s.block(outward,3.23,len,5.37,-1.36,4.99,1,0xcac9c1,0x777875,2);
 s.box(outward,3.79,3.21,len+.71,.32,6.01,edge);
 s.box(outward,4.23,3.22,len+1.28,.63,6.51,beige);
 for(let j=0;j<6;j++)s.box(u+side*(3.72+j*(len-4.3)/5),1.88,6.01,.49,4.02,.61,edge);
 lobby(s,u+side*9.11,5.98,.13,3.72,2,trim,0x435862,3.26);
 s.sign('东 南 大 学',u+side*12,4.24,6.53,8.32,.55,'#7f6f4c');
 const tip=side*10.09;
 s.box(tip,1.99,2.88,2.01,5.33,2.45,beige);
 s.box(tip,4.81,2.89,2.11,.77,2.56,edge);
 s.box(tip,4.35,2.91,2.09,.11,2.54,trim);
 for(let j=0;j<6;j++)s.box(tip,1.59+j*.49,4.137,2.01,.031,.031,edge);
 // Contracted metal gates parked against the tower side.
 for(let j=0;j<9;j++){
  let v=u-side*(3.46+j*.24),lo=height(...s.pt(v,2.8))-s.base;
  s.post(v,lo+.95,2.81,.046,1.91,0x535d60);
  if(j<8)for(let y of [lo+.34,lo+1.18])brace(s,[v,y,2.78],[v-side*.24,y+.56,2.78],.041,0x8d9a98,4)
 }
 if(side>0)return;
 s.box(0,1.27,2.82,18.28,3.29,1.26,0xdfdbcf);
 s.box(0,.09,2.82,18.28,.29,1.36,0x978a79);
 s.box(0,2.94,2.82,18.26,.14,1.53,0xc8c4b5);
 for(let k=0;k<11;k++)s.box(-8.3+1.66*k,1.56,3.447,.021,2.69,.024,0xb6b19c);
 for(let i=0;i<4;i++)s.sign('东南大学'[i],-5.01+i*3.34,1.59,3.51,1.93,2.13,'#ae8539');
 s.sign('SOUTHEAST UNIVERSITY',0,1.7,2.15,13.66,1.16,'#9f7838',PI);
 const stand=setAxis(s,0,-44.67,PI);stand.base=s.base;
 mast(stand,0,0);
 const deck=height(...stand.pt(0,0))-stand.base;
 recordPrism(stand,stand.ring(0,0,.27,12),deck,deck+21.23);
 for(let i of [-1,1])for(let j=0;j<3;j++){
  const q=15.32*i,y=height(...s.pt(q,-44.39-j*5.84))-s.base;
  planter(s,q,y,-44.39-j*5.84,5.61,3.14,.27,0xaa9984,0x649039,24)
 }
}
