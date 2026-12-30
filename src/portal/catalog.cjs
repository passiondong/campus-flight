// From src/: encode the offline catalogue frames produced by previews.py.
// No downloaded photographs are part of the catalogue.
'use strict';
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const src=process.argv[2]||'release/preview',out=process.argv[3]||'../docs/preview';
const files=fs.readdirSync(src).filter(n=>/^(seu|nwpu|xdu|ntu|nus)-(s\d+|f\d+|(?:summer|winter)(?:-day|-night|-gold)?)\.png$/.test(n));
fs.mkdirSync(out,{recursive:true});
sharp.concurrency(2);
async function pack(n){
 const cut=/-s\d+/.test(n),hero=/-(winter|summer)\.png$/.test(n);
 const pic=sharp(path.join(src,n)).removeAlpha();
 const ext=hero?'jpg':'avif';
 if(hero)pic.jpeg({mozjpeg:true,quality:80});
 else pic.resize({width:cut?632:910}).avif({quality:cut?47:49,effort:4,chromaSubsampling:'4:2:0'});
 return (await pic.toFile(path.join(out,n.slice(0,-3)+ext))).size;
}
async function run(){
 let bytes=0;
 for(let i=0;i<files.length;i+=3)for(const x of await Promise.all(files.slice(i,i+3).map(pack)))bytes+=x;
 console.log(files.length+' previews, '+bytes+' bytes');
}
run().catch(err=>{console.error(err);process.exitCode=1});
