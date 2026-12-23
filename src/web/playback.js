'use strict';
// Scrubbing follows the same continuous camera curve as a normal low flight.
const film=$('film'),seek=$('seek'),playRate=[1,.5,.25,1.5];
let filmRate=0,wasPlaying=false,dragFilm=false;
function pauseFlight(){
 if(!travel?.route)return;
 travel.paused=!travel.paused;
 refreshFilm()
}
function refreshFilm(){
 const route=travel?.route;
 if(!route){if(!film.hidden)film.hidden=true;return}
 film.hidden=false;
 $('flightName').textContent=route.name;
 const paused=!!travel.paused;
 const p=$('pauseFlight');
 if(p.dataset.paused!==String(paused)){
  p.dataset.paused=String(paused);
  p.innerHTML=icon(paused?'play':'pause');
  p.title=paused?'继续航线 (K)':'暂停航线 (K)'
 }
 $('flightRate').textContent=playRate[filmRate]+'×';
 if(!dragFilm)seek.value=Math.round(travel.t*1000);
 $('duration').textContent=Math.round(travel.t*travel.duration)+' / '+travel.duration+'s'
}
function playbackSetup(){
 $('pauseFlight').onclick=pauseFlight;
 $('flightRate').onclick=()=>{filmRate=(filmRate+1)%playRate.length;refreshFilm()};
 $('stopFlight').onclick=()=>{manual();refreshFilm()};
 seek.onpointerdown=e=>{
  if(!travel?.route)return;
  wasPlaying=!travel.paused;travel.paused=true;dragFilm=true;
  seek.setPointerCapture(e.pointerId)
 };
 seek.oninput=()=>{
  if(!travel?.route)return;
  travel.t=seek.valueAsNumber/1000;
  step(0);manualTime=performance.now();prev.copy(camera.position);speed=0;
  refreshFilm()
 };
 seek.onlostpointercapture=()=>{
  if(!dragFilm)return;
  if(travel?.route)travel.paused=!wasPlaying;
  dragFilm=false;seek.blur();refreshFilm()
 };
 seek.onkeydown=e=>{
  if(e.code==='Space'||e.code==='KeyK'){e.preventDefault();e.stopPropagation();pauseFlight();return}
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.code))seek.blur()
 }
}
function followFilm(route,sample){
 travel={route,sample,t:0,duration:route.seconds,paused:false};
 dragFilm=false;wasPlaying=false;manualTime=performance.now();$('tips').classList.add('away');
 refreshFilm()
}
function filmAdvance(f,dt){
 if(f.route)return f.paused?0:dt*playRate[filmRate]/f.duration;
 return dt/f.duration
}
