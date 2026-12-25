'use strict';
// Reverse the build's lossless byte planes. Existing raw gzip streams remain
// valid, including local development assets and old standalone builds.
const PackedMesh={
 unpack(bytes){
  if(bytes[4]!==91)return bytes.buffer;
  const n=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true);
  const [size,header,rows]=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+n)));
  if(size>24000000||header>size)throw Error('Mesh format');
  const out=new Uint8Array(size);
  let offset=n+4;
  out.set(bytes.subarray(offset,offset+header));offset+=header;
  for(const [pos,len,op,from] of rows){
   if(pos+len>size||len<0||from>=pos)throw Error('Mesh block');
   if(op===0){out.copyWithin(pos,from,from+len);continue}
   if(op===1){
    if(from===-1)out.set(bytes.subarray(offset,offset+len),pos);
    else for(let i=0;i<len;i++)out[pos+i]=bytes[offset+i]+out[from+i]
   }else{
    const count=len/2,step=Math.abs(op)*2;
    for(let i=0,p=pos;i<count;i++,p+=2){
     let x=bytes[offset+i]|bytes[offset+i+count]<<8;
     if(op<0&&p>=pos+step)x+=out[p-step]|out[p-step+1]<<8;
     if(from!==-1){const j=from+p-pos;x+=out[j]|out[j+1]<<8}
     out[p]=x;out[p+1]=x>>>8
    }
   }
   offset+=len
  }
  if(offset!==bytes.length)throw Error('Incomplete mesh');
  return out.buffer
 },
 async data(key){
  const stream=new Blob([FleetArt.unpack(key)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return this.unpack(new Uint8Array(await new Response(stream).arrayBuffer()))
 }
};
