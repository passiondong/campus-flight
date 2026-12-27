'use strict';
// The short loop in front of MD1 opens out onto two pedestrian paths
// leading back to the Frontier. No traffic spawn on the walking paths.
const TahirDrive=(()=>{
 const {white,shade,steel,ink,silver,slate,north,west,east,support,uv}=Tahir;
 const {mark,post}=MedApproach;
 const yellow=0xf3be42,paint=0xf6f4ec;
 const base=(s,x,z)=>height(...s.pt(x,z))-s.base;
 const closed=[4,1276,2812,2813,3436,3437,3438,3439,3440,3441,4008,4246,4828,4829,5676];
 const covers=p=>p===D.roads[5676]?.[2]||match.has(p);
 let match=new Set();
 function index(d){match=new Set(closed.map(i=>d.roads[i]?.[2]))}
 function build(s,r){
  const floor=(x,z)=>base(s,x,z);
  const h=(x,z)=>lerp(floor(x,z)+.064,-.022,T.MathUtils.smoothstep(z,-26.956,-20.112)*T.MathUtils.smoothstep(x,-54.576,-48.162));
  const m=(x,z)=>h(x,z)+.01;
  const asphalt=PavingRibbon.road(s,false,h,uv,'MD1 · Science Drive 2');
  const paver=PavingRibbon.road(s,true,m,uv,'MD1 · forecourt');
  const apron=[[-51.055,-24.342,-47.276,-18.944],[-47.936,-26.489,-45.546,-19.948],[-44.73,-28.376,-42.518,-19.984],[-42.513,-29.37,-38.227,-19.999],[-40.299,-29.852,-33.821,-19.996],[-37.486,-29.862,-29.027,-20.025],[-34.077,-29.567,-26.318,-20.038],[-30.664,-28.978,-23.763,-20.048],[-27.963,-27.927,-19.831,-20.051],[-24.408,-26.072,-18.484,-20.056],[-20.907,-25.371,-17.894,-20.068]];
  asphalt.lane(apron.map(([x,z,u,v])=>[[x,z],[u,v]]));
  // The through lane under the bridge merges into the turnout.
  asphalt.lane([[[-56.228,-20.337],[-53.017,-14.657]],[[-51.011,-24.364],[-47.252,-18.91]]],0xffffff,(x,z)=>h(x,z)+.006,false);
  const curve=[[-49.123,-21.598],[-52.616,-19.347],[-55.118,-17.331],[-58.882,-14.286],[-61.931,-10.623],[-62.927,-8.744],[-63.634,-6.315],[-64.006,-3.455],[-63.694,-.079],[-62.027,3.983],[-58.398,8.437],[-53.738,11.188],[-48.478,12.03],[-43.021,12.01],[-26.827,11.936]];
  const joins=(x,z)=>h(x,z)+.024;
  const bend=asphalt.path(curve,6.555,0xeceff8,joins);
  for(let a of [0,1]){
   let edge=(offset)=>bend.map((ps,j)=>ps[a].map((x,i)=>lerp(x,curve[j][i],offset/3.277)));
   let p=edge(-.657);
   for(let j=0;j<14;j++){
    // Permit the turn into Science Drive 4; no kerb at the junction.
    if(!a&&j>5&&j<10)continue;
    if(a&&j>11)continue;
    if(j<2)continue;
    mark(s,...p[j],...p[j+1],1.366,.043,0xbcbab0,joins)
   }
   for(let margin of [.218,.436]){
    const q=edge(margin);
    for(let j=1;j<12;j++){
     if(!a&&j>5&&j<10)continue;
     mark(s,...q[j],...q[j+1],.11,.061,yellow,joins)
    }
   }
  }
  for(let k=1;k<12;k++){
   let p=curve[k],q=curve[k+1];
   if(k>5&&k<10)continue;
   mark(s,...p,lerp(p[0],q[0],.5),lerp(p[1],q[1],.5),.093,.064,paint,joins)
  }
  asphalt.finish();
  const link=[[-56.9,-73.245],[-51.648,-67.675],[-48.157,-62.98],[-45.926,-58.973],[-43.629,-54.388],[-41.74,-48.227],[-40.28,-42.134],[-39.772,-34.86],[-39.897,-29.555]];
  const paved=[[-57.112,-73.276],[-50.365,-80.384],[-44.322,-73.993],[-40.184,-68.256],[-37.108,-62.784],[-33.977,-55.337],[-31.786,-47.33],[-30.86,-42.718],[-30.443,-35.11],[-30.583,-31.992],[-30.554,-28.569,5.53],[-29.72,-26.859,6.66],[-27.494,-25.099,7.871],[-23.91,-23.107,6.244]];
  // The darker paver lane is widened for delivery vehicles. The
  // narrower, lighter footpath flares out at the lawn and portico.
  let road=paver.path(paved,5,0xe6e3df);
  const link2=paver.path(link,6.46,0xd9d9df,(x,z)=>m(x,z)+.014);
  for(let [a,b]of [[link[6],paved[7]],[link[3],paved[4]]])paver.path([a,b],4.391,0xebebea,(x,z)=>m(x,z)+.026);
  paver.lane([[[-24.993,-26.976],[-24.24,-20.04]],[[-19.77,-25.89],[-19.756,-20.044]],[[-10.757,-25.893],[-10.757,-20.042]],[[1.917,-25.842],[1.917,-20.044]],[[31.31,-25.943],[31.309,-20.041]]],0xe2e0dd,(x,z)=>m(x,z)+.017);
  for(let x of [-14.395,-4.771,4.902,14.463,24.079])
   paver.path([[x,-24.97],[x,-20.049]],3.525,0xfcfcfb,(x,z)=>m(x,z)+.034);
  paver.finish();
  function line(p,col,w,surface){
   for(let j=1;j<p.length;j++)mark(s,...p[j-1],...p[j],w,.056,col,surface)
  }
  const edges=apron.slice(0,4).map(([x,z])=>[x,z]);
  for(let j of [.201,.428]){
   line([[-55.188+j*.58,-20.642+j],...edges.map(([x,z])=>[x+.547*j,z+j])],yellow,.108,h);
   line([[-53.077,-15.457-j],[-47.196,-19.142-j],[-45.487,-20.201-j],[-41.814,-20.312-j]],yellow,.108,h);
   line([[-33.236-j,-28.931+j],[-30.720-j,-28.461+j],[-28.077-j,-27.358+j],[-24.741-j,-25.668+j],[-22.528-j,-25.214+j]],yellow,.112,h);
   line([[-48.214-j,-64.036],...link2.slice(3,7).map(([p])=>[p[0]+j,p[1]])],yellow,.084,m)
  }
  for(const edge of [0,1])line(road.slice(2,10).map(p=>p[edge]),0xc5c1b7,.223,m);
  function arrow(x,z,a){
   const pt=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)];
   line([pt(-1.608,0),pt(1.316,0)],paint,.194,h);
   for(const k of [-1,1])line([pt(.476,.413*k),pt(1.43,0)],paint,.191,h)
  }
  arrow(-44.88,-24.907,-.431);arrow(-36.958,-26.29,.014);arrow(-42.384,-22.048,PI-.074);
  for(let j=0;j<11;j++)mark(s,-32.67+j*.441,-23.051,-32.684+j*.466,-20.626,.213,.067,paint,h);
  for(let x of [-44.262,-40.943,-37.761,-35.173]){
   const z=-29.827;
   post(r,x,h(x,z),z,.813,0x989a93);
   support(s,x,h(x,z)+.665,z,.157,.195,.154,yellow)
  }
  for(let x of [-45.329,-44.148,-42.992,-41.786,-40.579])post(r,x,0,-18.163,1.021,0x8f918e);
  verge(s,r,m);
  hillside(s,r)
 }
 function verge(s,r,m){
  const g=new GardenKit();
  const trees=[[-17.638,-32.738,9.744,4.789,1],[-18.788,-54.273,9.372,5.107,1],[-32.366,-63.315,4.97,2.262,-1],[-12.275,-59.826,4.852,2.596,-1],[-9.673,-77.19,7.643,3.571,1],[-71.346,3.215,8.921,4.297,1],[.428,-27.99,6.724,3.924,-1]];
  RainTree.stand(s,trees.map(([x,v,h,d,k],i)=>[x,v,h,d,k,base(s,x,v),1.413*i+2.164]));
  for(let [x,z,w,d,l] of [[-24.719,-33.21,5.492,4.188,.957],[-13.282,-29.821,8.348,1.383,.719],[-9.172,-42.854,5.55,6.312,.862],[-30.216,-51.853,1.479,4.412,.444],[-32.348,-59.582,2.257,4.855,.607],[-44.673,-35.468,2.527,7.184,.748],[-19.07,-69.944,17.527,2.17,.594],[-17.292,-37.991,2.41,11.192,.611]]){
   g.bed(s,x,z,w,d,l,'hedge',[0x3d6629,0x41602d,0x69803c],.129);
   g.bed(s,x,z-.543*d,w,.775,l*.622,'sedge',[0x719237,0x6c882f],.091)
  }
  for(let x of [-19.139,-9.509,.077,9.646,19.264,28.956]){
   const v=-20.971,y=m(x,v)+.027;
   r.wall(x,v,4.51,1.477,y,.569,shade);
   r.box(x,y+.567,v,4.616,.119,1.569,0xb6b2a8);
   r.box(x,y+.635,v,4.359,.051,1.344,0x4a362b);
   for(let i=0;i<12;i++)r.part('soft',x+.338*(i-5.5),y+.793+.04*Math.sin(i),v+.198*Math.sin(2.636*i),.397,.284,.391,i%3?0x3f5d32:0x57742f);
   for(let k of [-1,1]){
    r.box(x+k*2.034,y+.33,v-.769,.223,.119,.089,0x444344);
    r.lamp(x+k*2.034,y+.332,v-.821,.177,.046,.052,0xffe9a6)
   }
  }
  g.build()
 }
 function hillside(s,r){
  for(let side of [-1,1])for(let j of [-.18,.17]){
   const z=12.03+side*(2.788+j);
   mark(s,-51.714,z-.411,-48.569,z,.115,.11,yellow);
   mark(s,-48.577,z,-26.768,z,.115,.11,yellow);
   mark(s,-26.828,z,-18.319,z+4.013,.115,.126,yellow);
   mark(s,-18.337,z+4.013,-3.738,z+13.656,.116,.129,yellow)
  }
  for(let i=0;i<7;i++){
   const v=9.205+i*.976;
   mark(s,-46.344,v,-42.741,v,.452,.103,paint)
  }
 }
 return {build,covers,index}
})();
