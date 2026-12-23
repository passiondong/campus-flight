'use strict';
// North and south laboratory groups at Jiulonghu. The window colour is
// laid out as panels to keep the patterned facades cheap to render.
function elevationPanel(t,x,y,z,w,h,col){
 t.tops.quad(t.v(x-w/2,y,z),t.v(x+w/2,y,z),t.v(x+w/2,y+h,z),t.v(x-w/2,y+h,z),col,1,1,t.i)
}
function studyTower(t,w,d,lo,H,n,theme){
 const slate=0x69777f,white=0xe6e9ea,tint=theme==='bio'?0x76838e:theme==='green'?0xbed6d5:theme==='white'?0xe8ebed:0xe4e1da;
 const height=H-lo,floor=height/n,frame=theme==='bio'?0x445861:theme==='green'?0x9fadb4:theme==='white'?white:0xc2b5a3;
 t.block(0,0,w,d,lo,height,n,tint,slate,theme==='civil'?0:2);
 if(lo>0)t.cap(rectangle(0,0,w,d),lo-.02,0xd8d7d3);
 for(let reverse of [0,1]){
  let a=setAxis(t,0,0,reverse*PI),z=d/2;
  const m=Math.floor(w/(theme==='civil'?3.86:theme==='white'?2.99:2.26));
  for(let j=0;j<=m;j++){
   const x=w*(j/m-.5),dx=w/m;
   a.box(x,(lo+H)*.5,z+.24,theme==='white'?.86:theme==='civil'?.73:.147,height+.18,theme==='white'?.94:.64,frame);
   if(j===m)continue;
   if(theme==='bio'||theme==='green'){
    for(let f=0;f<n;f++){
     const v=lo+floor*f+.05,thin=(j*7+f*3+2)%11;
     const energy=theme==='green';
     const tones=energy?[0x395f7d,0x53789b,0xa9ddc1,0x69aca6,0x97babf,0x7297c6,0xc7d9dd,0x45789a,0xaecfb3,0x628ab3,0x6e8894]:[0x3f615b,0x405461,0x586d73,0x467083,0x37627d,0x415656,0x385367,0x4a5d71,0x44647a,0x3d6b79,0x719d46];
     let color=tones[thin];
     elevationPanel(a,x+dx*.5,v,z+.104,dx-.05,floor-.14,color);
     if(energy&&thin%4===1)elevationPanel(a,x+dx*.5,v+floor*.51,z+.168,dx-.1,floor*.47,tones[(thin*4+3)%11]);
     if(energy||thin<10)elevationPanel(a,x+dx*.5,v+.69,z+.202,.061,floor-.81,frame)
    }
   }else if(theme==='white'){
    for(let l=0;l<n;l++)elevationPanel(a,x+.5*dx,lo+floor*l+floor*.38,z+.13,dx-.36,.11,0xb7bdc2)
   }
  }
  for(let f=0;f<=n;f++)a.box(0,lo+floor*f,z+.17,w+.58,theme==='civil'?.55:theme==='white'?.42:.203,.7,frame);
  const end=setAxis(a,0,0,-PI/2),face=theme==='bio'?0x47545c:theme==='white'?0xdedfe1:theme==='green'?0x7c838e:0xbead94;
  for(let k of [-1,1]){
   let width=theme==='white'?d*.42:theme==='civil'?d*.33:d*.376;
   end.box(k*(d-width)*.5,(lo+H)*.5,w*.5,width,height+.38,.94,face);
   if(theme==='green')end.box(k*(d-width)*.5,(lo+H)*.5,w*.5+.47,.146,height,.08,0x8b949a)
  }
  for(let u=-1;u<=1;u++)end.box(u*d*.072,(lo+H)*.5,w*.5,.16,height,.31,frame);
  for(let k=1;k<n;k++){
   end.box(0,lo+floor*k,w*.5,d-.26,.4,.86,frame);
   if(theme==='white'&&k%3===0)end.box(k%2?d*.23:-d*.23,lo+floor*k,w*.5+.46,d*.47,.5,.17,0xa4abb0)
  }
 }
 terraceBorder(t,0,0,w+.41,d+.52,H,false);
 let grey=0x8b9698;
 t.block(-w*.19,0,w*.28,d*.53,H,2.06,1,0xb7bfc1,grey,6);
 for(let j=0;j<6;j++)roofUnit(t,(j%3+1)*3.64,Math.floor(j/3)*3.12-1.4,H);
}
function keyuan(s){
 const slate=0x6c757c,light=0xe0e0dd;
 let north=setAxis(s,20.5,-39.48),south=setAxis(s,26.92,6.51);
 studyTower(north,68.45,19.22,5.12,52.78,13,'green');
 studyTower(south,55.46,16.82,4.62,36.45,8,'green');
 north.block(0,0,68.44,19.18,-2.78,7.87,1,0x88989b,slate,2);
 south.block(0,0,54.7,16.7,-2.8,7.37,1,0x88a4ad,slate,2);
 for(let i=0;i<=46;i++)for(let j of [-1,1])north.box(-32.23+i*1.387,55.02,j*7.33,.23,3.95,.54,slate);
 north.box(0,56.91,0,64.91,.28,15.12,slate);
 north.sign('科',-34.91,47.6,0,8.6,4.3,'#f1d683',-PI/2);
 north.sign('远',-34.91,42.6,0,8.6,4.3,'#f1d683',-PI/2);
 north.sign('楼',-34.91,37.6,0,8.6,4.3,'#f1d683',-PI/2);
 for(let x of [-4.48,41.26]){
  s.box(x,4.46,-15.2,12.91,1.12,33.51,slate);
  s.block(x,-15.14,12.53,29.48,4.97,3.96,1,0xb5c7c8,slate,2);
  for(let sign of [-1,1]){
   s.box(x+sign*6.47,6.93,-15.24,.45,4.21,30.13,light);
   s.box(x+sign*5.94,1.03,-5,.7,7,.7,slate)
  }
 }
 // Lower west laboratory with a recessed plant room and a circular roof marking.
 const w=setAxis(s,-23.25,17.14,-PI/2);
 w.block(0,0,93.23,43.3,-2.44,16.22,3,0xe1e1e2,0x8b9596,0);
 w.box(0,1.59,0,93.92,3.57,43.84,slate);
 w.box(-3.12,17.04,1.36,47.32,6.76,23.8,0xa8aeaf);
 solarRoof(w,-3.12,1.36,20.76,46.14,22.81,25,12);
 for(let j=0;j<8;j++)roofUnit(w,-21+j*5.48,-15.58,13.81);
 for(let dir of [-1,1]){
  for(let j=0;j<=21;j++)w.box(-46.26+4.42*j,7.2,dir*21.76,1.94,13.71,1.12,light);
  w.box(0,13.94,dir*21.87,94.1,.87,1.27,light)
 }
 w.band(-16,1.31,7.63,7.06,21.03,21.03,0xfbf2c0);
 w.box(-16,21.05,1.31,4.32,.07,.54,0xfbf2c0);
 for(let j of [-1,1])w.box(-16+j*2.13,21.05,1.31,.51,.07,5.51,0xfbf2c0);
 s.box(0,4.62,23.65,21.18,.53,17.56,0x565d5f);
 s.box(0,4.93,31.8,21.32,.67,.53,0x994d3a);
 for(let j of [-1,1])s.box(.2+j*9.7,1.59,31.13,.59,5.87,.59,slate);
 lobby(south,0,8.47,.03,12,5);
}
function biomed(s){
 let dark=0x314d54,jade=0x396a6f,red=0xcd704e;
 let t=setAxis(s,-1.31,26.72);
 studyTower(t,60.12,23.62,.15,51.87,13,'bio');
 t.box(0,0,0,60.31,.48,23.69,dark);
 let core=setAxis(s,-4.05,11.33);
 core.block(0,0,23.8,7.21,-2.11,53.78,13,0x8da6a9,dark,2);
 for(let j=-6;j<=6;j++)core.box(j*1.94,25.88,-3.86,.24,51.93,.7,dark);
 for(let j=1;j<=13;j++)core.box(0,j*3.96,-3.69,24.31,.33,.95,dark);
 s.block(-.21,-15.28,63.35,44.6,4.08,12.17,3,0x558183,0x48575b,2);
 s.box(-.21,4.33,-15.23,64.16,.83,45.61,red);
 s.cap(rectangle(-.21,-15.23,64.16,45.61),3.91,0x654337);
 s.block(-1.91,-12.83,55.7,38.21,-2.69,6.61,1,0x839691,dark,2);
 for(let e of [-1,1]){
  for(let j=-22;j<=22;j++){
   let x=j*1.42;
   s.box(x,10.72,-15.28+e*22.49,.22,11.48,.69,j%5===0?0x667e82:jade);
  }
  for(let j=-15;j<=15;j++)s.box(-.21+e*31.84,10.72,-15.28+j*1.44,.56,11.48,.214,jade);
  s.box(e*30.84,1.91,-36.74,1.73,5,1.42,red)
 }
 solarRoof(s,0,-14.89,16.77,52,29,26,13);
 for(let x of [-26,23])s.box(x,6.91,11.42,13.37,12.46,9.43,jade);
 lobby(t,0,11.95,.23,13,5);
 const f=setAxis(s,0,0,PI);
 lobby(f,0,32.19,.12,9.3,4,red)
}
function electronics(s){
 const white=0xebebeb,steel=0x7b8287,glassTint=0xc5d0d7;
 // Two staggered slab towers. The lower links leave an open entrance forecourt.
 const t=setAxis(s,41.28,-30.37),u=setAxis(s,-6.29,47.72);
 studyTower(t,59.66,21.39,-.62,55.8,14,'white');
 studyTower(u,65.42,20.28,6.27,55.8,13,'white');
 u.block(-1.41,0,59.9,20.2,-2.53,8.62,1,0xa9b8c5,steel,2);
 for(let f of [t,u]){
  for(let j of [-1,1]){
   f.box(0,57.39,8.54*j,f===u?60.64:52.72,3.76,.27,white);
   for(let i=-11;i<=11;i++)f.box(i*2.27,57.36,j*8.91,.14,3.65,.17,steel)
  }
 }
 for(let j=0;j<5;j++)s.post(-15.67+7.31*j,2.28,57.92,.48,7.94,white);
 for(let p of [1,2]){
  const a=p===1?setAxis(s,-17.78,-33.65):setAxis(s,-40.55,11.1,PI/2);
  let w=p===1?58.86:37.62,d=p===1?28.61:26.5;
  a.block(0,0,w,d,-2.8,18.86,3,white,0x9a9da1,0);
  for(let j of [-1,1]){
   a.box(0,7.63,d*.5*j,w,17.81,.72,white);
   for(let i=0;i<Math.floor(w/3);i++){
    let x=-w/2+1.4+3*i,y=4.78+i*5%7;
    a.box(x,y,j*(d*.5+.41),1.57,5.25,.31,i%5===1?0x52616f:0xb2babc)
   }
  }
  solarRoof(a,0,0,16.53,w-6,d-4,17,10)
 }
 s.block(23.44,8.7,21.45,58.2,5.79,9.72,2,glassTint,0x939899,2);
 s.box(23.44,5.86,8.7,22.06,.39,57.86,white);
 for(let i=0;i<24;i++)s.box(34.31,10.57,-19+i*2.38,.79,9.67,.48,white);
 s.block(-36.02,-13.05,13.17,12.62,-1.83,16.51,3,0x98aebd,steel,2);
 s.block(-33.96,34.26,14.02,13.1,5.93,9.06,2,glassTint,steel,2);
 s.block(-37.81,46.21,7.04,23.45,-1.87,7.67,1,white,0x8c9195,2);
 s.block(21.42,29.65,18.6,16.57,-2.84,8.72,1,0xacc1c7,steel,2);
 s.box(24.95,5.12,-17.58,24.64,.47,5.87,white);
 for(let j=0;j<17;j++)s.box(12.57,10.61,-17.6+j*3.22,.53,9.77,.39,steel);
 for(let j=0;j<4;j++){
  let x=43.57+6.21*j;
  planter(s,x,height(...s.pt(x,13))-s.base-.15,13,2.51,32.54,.54,0xc4c3b2,0x8a9952,45)
 }
 lobby(s,-3,57.99,.1,14.8,6);
 lobby(s,51.17,-19.43,.19,8,3)
}
