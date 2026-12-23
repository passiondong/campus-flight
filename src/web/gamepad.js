'use strict';
// Standard Gamepad API layout. All actions also have keyboard / pointer controls.
const stick={x:0,z:0,turn:0,tilt:0,lift:0,turbo:false};
let gamepadID=null,padButtons=0,sight=1,flyAhead=false;
function zeroStick(){stick.x=stick.z=stick.turn=stick.tilt=stick.lift=0;stick.turbo=false}
function deadZone(n){
 const u=clamp((Math.abs(n)-.145)/.855,0,1);
 return Math.sign(n)*u*(.47+.53*u)
}
function readPad(g){
 if(!g||g.mapping!=='standard')return null;
 const held=i=>g.buttons[i]?.value||0;
 let buttons=0;
 for(let i=0;i<16;i++)if(held(i)>.54)buttons|=1<<i;
 return {x:deadZone(g.axes[0]||0),z:-deadZone(g.axes[1]||0),
   turn:deadZone(g.axes[2]||0)*1.46,tilt:-deadZone(g.axes[3]||0)*1.48,
   lift:deadZone(held(7)-held(6)),turbo:held(5)>.38,buttons}
}
function handlePad(data){
 zeroStick();
 if(!data){padButtons=0;return}
 let hit=data.buttons&~padButtons;padButtons=data.buttons;
 if(hit&2){closePanel();hideInfo();if(mapOpen)toggleMap();manual();return}
 if(which)return;
 if(hit&(1<<8)){document.body.classList.remove('clean');toggleMap();return}
 if(mapOpen)return;
 if(hit&1)walkMode(!walking);
 if(hit&4){if(travel?.route)pauseFlight();else startTour()}
 if(hit&8){winter=!winter;weather()}
 if(hit&(1<<9))reset();
 if(hit&(1<<4))document.body.classList.toggle('clean');
 if(tour&&hit&(3<<14))tourStep(hit&(1<<14)?-1:1);
 Object.assign(stick,data);
 if((travel||tour)&&(stick.turn||stick.tilt||stick.x||stick.z||stick.lift))manual()
}
function pollGamepad(){
 if(gamepadID===null)return;
 if(document.hidden||!document.hasFocus()){zeroStick();return}
 try{
  const data=readPad(navigator.getGamepads?.()[gamepadID]);
  handlePad(data);
  if(!data)gamepadID=null
 }catch{gamepadID=null;zeroStick()}
}
window.addEventListener('gamepadconnected',e=>{
 if(e.gamepad.mapping!=='standard')return;
 gamepadID=e.gamepad.index;
 padButtons=readPad(e.gamepad).buttons;zeroStick();
 notice('已连接手柄　·　双摇杆移动环视，左右扳机升降')
});
window.addEventListener('gamepaddisconnected',e=>{
 if(e.gamepad.index===gamepadID){gamepadID=null;padButtons=0;zeroStick()}
});
window.addEventListener('blur',zeroStick);
