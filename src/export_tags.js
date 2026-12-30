'use strict';
// Offline export only. Preserve ownership of instanced boxes and posts without
// adding ids, cross-references or allocations to the interactive player's hot path.
(function install(){
 if(typeof landmark!=='function'||typeof instances!=='function'||typeof Forms!=='function'){
  setTimeout(install,8);return
 }
 const rows=new WeakMap(),ids=new WeakMap();
 const mark=landmark,make=instances;
 let owner=-1;
 landmark=function(b,id,...args){
  const saved=owner;owner=id;
  try{return mark.call(this,b,id,...args)}finally{owner=saved}
 };
 for(const [method,key] of [['box','boxes'],['post','rounds']]){
  const draw=Forms.prototype[method];
  Forms.prototype[method]=function(...args){
   const result=draw.apply(this,args),list=this[key];
   if(owner>=0&&list.length)rows.set(list[list.length-1],owner);
   return result
  }
 }
 instances=function(items,...args){
  const o=make.call(this,items,...args);
  if(items.some(row=>rows.has(row)))ids.set(o,items.map(row=>rows.get(row)??-1));
  return o
 };
 window.offlineOwners=ids
})();
