const {validateBytes}=require(require('fs').existsSync(__dirname+'/package/package.json')?'./package':'gltf-validator'),fs=require('fs');
(async()=>{for(const k of process.argv.slice(2)){
 const p='release/models/'+k+'.glb';
 const data=fs.readFileSync(p);
 const result=await validateBytes(new Uint8Array(data),{maxIssues:20,uri:p});
 const {numErrors,numWarnings,numInfos,messages}=result.issues;
 console.log(k,numErrors,numWarnings,numInfos,messages.slice(0,3));
 fs.writeFileSync('qa/'+k+'-validation.json',JSON.stringify(result,null,2));
 if(numErrors>0)process.exitCode=1
}})()
