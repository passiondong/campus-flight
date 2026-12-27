'use strict';
// One continuous curtain wall, laid out in metres. The reflection slides
// with the camera and across the return panels. A second, parallax-shifted
// grid carries the warm interior, ceiling and outer blinds.
const BizGlass=(()=>{
 function finish(b,name='BIZ1 · double-height curtain wall'){
  const env=CampusWindow.crowns(1892);
  const m=new T.MeshBasicMaterial({vertexColors:true,map:env,side:T.DoubleSide});
  m.customProgramCacheKey=()=> 'mrb-window-parallax';
  m.onBeforeCompile=q=>{
   q.uniforms.dusk=Venues.gold;
   q.uniforms.night=Venues.night;
   q.vertexShader='varying vec3 mrbWorld; varying vec3 mrbNorm;\n'+q.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    mrbNorm=mat3(modelMatrix)*normal;
    mrbWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   `);
   q.fragmentShader=`
    varying vec3 mrbWorld; varying vec3 mrbNorm;
    uniform float dusk,night;
    float noisePane(vec2 p){vec3 t=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
    vec2 seam(vec2 p,vec2 border){
     vec2 a=max(.0003+fwidth(p)*.52,vec2(.0001));
     return 1.-smoothstep(max(vec2(0.),border-a),border+a,abs(fract(p+.5)-.5));
    }
   `+q.fragmentShader.replace('#include <map_fragment>',`
    vec2 g=vMapUv,p=fract(g),panel=floor(g);
    vec3 eye=normalize(cameraPosition-mrbWorld),n=normalize(mrbNorm);
    float h=noisePane(panel),j=noisePane(panel+vec2(13.,4.));
    vec2 angle=vec2(dot(eye,vec3(n.z,0.,-n.x)),eye.y);
    if(dot(n,eye)<0.)angle.x=-angle.x;
    vec2 zoom=vec2(.5,.306)-angle*vec2(.524,.86);
    zoom+=.006*(vec2(h,j)-.5)+.0034*sin(p*6.283);
    vec3 trees=texture2D(map,clamp(zoom,.003,.997)).rgb;
    vec3 sky=mix(vec3(.285,.497,.656),vec3(.087,.221,.419),clamp(zoom.y*-2.,0.,1.));
    trees=mix(trees,sky,1.-smoothstep(-.087,.05,zoom.y));
    float tint=.483+.14*h+.157*(1.-abs(dot(n,eye)));
    vec3 reflected=trees*vec3(.702,.987,1.053)*tint+vec3(.009,.022,.026);
    vec3 blue=vec3(.049,.089,.111)*(.785+.321*h);
    vec2 back=g-angle*vec2(1.966,.769)/max(abs(dot(eye,n)),.538);
    vec2 inner=fract(back);
    float lit=step(.435,noisePane(floor(back*vec2(.333,1.))));
    float door=step(.23,inner.y)*step(inner.y,.73);
    float ceiling=smoothstep(.664,.942,inner.y);
    vec2 rail=seam(back+vec2(0.,.287),vec2(.027,.016));
    float blinds=step(.618,h)*step(1.-j*.71,p.y)*(.762+.187*sin(g.y*226.));
    float slab=max(1.-smoothstep(.165,.178,p.y),smoothstep(.922,.934,p.y));
    vec3 shade=vec3(.142,.215,.254)*(.567+ceiling*.383);
    vec3 warm=vec3(.791,.467,.215)*lit*(.424+ceiling*.856-.216*door);
    vec3 room=mix(shade,warm+blue*.083,night*.893+dusk*.531);
    room*=.827-.321*max(rail.x,rail.y);
    room=mix(room,vec3(.332,.323,.254)*(.628+night*.193),blinds);
    room=mix(room,vec3(.035,.053,.067),slab*.821);
    vec2 ribs=seam(g,vec2(.011,.009));
    float line=seam(g+vec2(.5,-.733),vec2(.002,.006)).y;
    float bond=max(ribs.x,max(ribs.y,line*.447));
    vec3 al=mix(room,reflected*vec3(.871,1.,1.044),(.382+.416*(1.-slab))*(1.-night*.974));
    al=mix(al,blue,.139);
    al=mix(al,vec3(.016,.026,.032)+vec3(.141,.189,.23)*step(p.x,.51),bond);
    diffuseColor.rgb*=al;
   `)
  };
  const mesh=b.build(m,true,true);
  mesh.name=name
 }
 return {finish}
})();
