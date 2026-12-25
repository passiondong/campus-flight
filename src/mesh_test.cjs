'use strict';
// Decode the actual compressed mesh bytes embedded in the offline game.
const fs=require('fs'),z=require('zlib'),vm=require('vm'),path=require('path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const ctx={window:{},TextDecoder,Uint8Array,DataView};
vm.runInNewContext(read('web/packed-mesh.js')+'\nthis.unpack=PackedMesh.unpack;',ctx);
const ref=JSON.parse(read('web/street-assets.js').match(/window\.CFAssets\s*=\s*(\{[^;]+\})\s*;/)[1]);
ref['pace.bin']=read('web/pace-pack.js').match(/CFAssets\['pace.bin'\]\s*=\s*'([^']+)'/)[1];
const embedded=JSON.parse(read('release/CampusFlight.html').match(/const embedded=(\{.*?\});\r?\n/)[1]);
const data=z.gunzipSync(Buffer.from(embedded[Object.keys(embedded).find(p=>p.startsWith('play/people.'))],'base64'));
let off=4+data.readUInt32LE(0),n=0;
for(const [key,size] of JSON.parse(data.subarray(4,off).toString())){
 const bytes=data.subarray(off,off+size);off+=size;
 if(!['profile.bin','uniform.bin','pace.bin'].includes(key))continue;
 const raw=z.gunzipSync(Buffer.from(ref[key],'base64'));
 const restored=Buffer.from(ctx.unpack(new Uint8Array(z.gunzipSync(bytes))));
 if(!restored.equals(raw))throw Error('Mismatch '+key);
 console.log(key,raw.length,'bytes identical');n++
}
if(n!==3||off!==data.length)throw Error('Unexpected pack contents');
