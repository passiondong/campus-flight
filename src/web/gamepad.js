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
const PadMenu={
 pick:null,last:null,
 clear(){this.pick?.classList.remove('padHere');this.pick=null;this.last=null},
 move(hit){
  if(this.last!==which||!this.pick?.isConnected)this.clear();
  this.last=which;
  const buttons=[...panel.querySelectorAll('button:not(:disabled)')].filter(e=>e.getClientRects().length&&!e.closest('header'));
  if(!buttons.length)return;
  const next=(hit&(1<<13|1<<15))?1:(hit&(1<<12|1<<14))?-1:0;
  const j=buttons.indexOf(this.pick);
  const i=j<0?0:(j+next+buttons.length)%buttons.length;
  const focus=buttons[i];
  if(focus!==this.pick){
   this.pick?.classList.remove('padHere');this.pick=focus;focus.classList.add('padHere');
   focus.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  if(hit&1){this.clear();focus.click()}
 }
};
function handlePad(data){
 zeroStick();
 if(!data){padButtons=0;PadMenu.clear();return}
 let hit=data.buttons&~padButtons,released=padButtons&~data.buttons;padButtons=data.buttons;
 if(which){
  if(hit&2){PadMenu.clear();closePanel();return}
  PadMenu.move(hit);return
 }
 if(PadMenu.last)PadMenu.clear();
 if(mapOpen){if(hit&(2|1<<8))toggleMap();return}
 if(Hoops.active){
  if(hit&2){Hoops.exit();return}
  if(hit&1)Hoops.down();
  if(released&1)Hoops.up();
  if(hit&4)Hoops.switchView();
  if(hit&8)Hoops.slow();
  return
 }
 if(Aquatics.active){
  if(hit&2){Aquatics.finish();return}
  if(hit&4)Aquatics.toggle();
  Object.assign(stick,data,{turbo:data.turbo||!!(data.buttons&1),z:Math.max(data.z,data.lift),lift:0});return
 }
 if(window.RotorFlight?.active){RotorFlight.padInput(data,hit);return}
 if(Journey.ready&&(hit&8)){CampusAccess.act();return}
 if(Journey.driving){
  if(hit&2){if(Journey.auto)Journey.toggleAuto();else if(Journey.objective)Journey.abortRoute();return}
  if(hit&16){Journey.interact();return}
  if(hit&4)Journey.cycle();
  if(hit&(1<<8)){toggleMap();return}
  if(hit&(1<<9)){Journey.rescue();return}
  if(hit&(1<<12))Journey.toggleAuto();
  if(hit&(1<<13)){Journey.choices();return}
  if(hit&(1<<14))Journey.indicate(-1);
  if(hit&(1<<15))Journey.indicate(1);
  Object.assign(stick,data);return
 }
 if(walking){
  if(hit&16){PlayerStyle.wave();return}
  if(hit&(1<<12)){Avatar.toggle();return}
  if(hit&(1<<13)){Journey.choices();return}
  if(hit&(1<<14)){Riding.toggle();return}
  if(hit&(1<<15)){FieldNotes.album();return}
  if(Riding.active){
   if(hit&2){Riding.toggle();return}
   if(hit&4){Riding.switchView();return}
   Object.assign(stick,data,{z:data.buttons&1?-1:clamp(data.z+data.lift,-1,1),lift:0});return
  }
 }
 if(walking&&(hit&4)&&Journey.action){Journey.interact();return}
 if(hit&2){closePanel();hideInfo();if(mapOpen)toggleMap();manual();return}
 if(which)return;
 if(hit&(1<<8)){document.body.classList.remove('clean');toggleMap();return}
 if(mapOpen)return;
 if(hit&1)walkMode(!walking);
 if(hit&4){if(travel?.route)pauseFlight();else startTour()}
 if((hit&192)&&(data.buttons&192)===192){winter=!winter;weather()}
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
 notice('已连接手柄　·　Y 上下车　·　开车时右扳机加速，左扳机刹车')
});
window.addEventListener('gamepaddisconnected',e=>{
 if(e.gamepad.index===gamepadID){gamepadID=null;padButtons=0;zeroStick()}
});
window.addEventListener('blur',zeroStick);
