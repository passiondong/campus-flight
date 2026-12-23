def bench(path='web/index.html',campuses=('xdu','seu','nus','ntu'),frames=75,qualities=(0,1,2)):
 page.set_viewport_size(dict(width=1440,height=900))
 tests={'xdu':[561,21,300,359,245,11],'seu':[-132,7,126,-142,-76,7],'ntu':[246,7,687,164,560,4],'nus':[-581,26,227,-568,128,21]}
 all=[]
 for i,k in enumerate(campuses):
  load(k,i==0,path)
  for q in qualities:
   data=page.evaluate("""async ([q,v,n])=>{
    quality=q;resize();renderer.shadowMap.enabled=q>0;renderer.shadowMap.needsUpdate=true;
    goto(view(...v),0);visibility(true);manual();
    const start=yaw,times=[],counts=[];let last=0;
    for(let j=-18;j<n;j++){
     const t=await new Promise(requestAnimationFrame);
     yaw=start+.14*Math.cos(j*.049);pitch+=.002*Math.sin(.09*j);
     manualTime=performance.now();
     if(j>=0){times.push(t-last);counts.push(renderer.info.render.triangles)}
     last=t
    }
    times.sort((a,b)=>a-b);
    return {fps:+(1e3*n/times.reduce((a,b)=>a+b)).toFixed(1),p95_ms:+times[Math.floor(.95*n)].toFixed(1),triangles:Math.max(...counts),objects:renderer.info.memory.geometries,textures:renderer.info.memory.textures,webgl:renderer.getContext().getError(),mirrored:waterParams.uMix.value>.01}
   }""",[q,tests[k],frames])
   print(k,q,data,flush=True);all.append([k,q,data])
 Path('qa/benchmark.json').write_text(json.dumps(all,indent=2),encoding='utf8')
 return all

