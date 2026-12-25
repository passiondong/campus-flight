'use strict';
// Curved windscreen in the cockpit coordinate system. All dimensions are metres.
// Both blades and the rain film use the same arc sweep. Each droplet evaluates
// how long ago a blade last passed, even when a frame spans the reversal.
class RainGlass{
 constructor(cabin){
  const g=new T.PlaneGeometry(1,1,34,16),pos=g.attributes.position;
  for(let j=0;j<pos.count;j++){
   const u=g.attributes.uv.getX(j),v=g.attributes.uv.getY(j);
   const p=this.point((u-.5)*2*lerp(.842,.681,v),v*.952);
   pos.setXYZ(j,...p)
  }
  g.computeBoundingSphere();g.computeVertexNormals();
  this.cycle={value:0};this.motion={value:0};this.power={value:1};this.speed={value:0};
  const m=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,toneMapped:false,
   uniforms:{progress:this.cycle,seconds:this.motion,wiperSpeed:this.power,darkness:night,drivingSpeed:this.speed},
   vertexShader:`
    varying vec2 pane;
    void main(){
     pane=vec2(position.x,uv.y*.952);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
   `,
   fragmentShader:`
    uniform float progress,seconds,wiperSpeed,darkness,drivingSpeed;
    varying vec2 pane;
    float noise1(vec2 k){
     vec3 a=fract(k.xyx*vec3(.10327,.09167,.09731));
     a+=dot(a,a.zxy+32.817);
     return fract((a.x+a.y)*a.z);
    }
    float swept(vec2 p,float innerR,float outerR,float arc){
     float a=atan(p.y,-p.x);
     float radius=length(p);
     float bias=.096;
     float t=clamp((a-bias)/(arc-bias),0.,1.);
     float when=.421*acos(clamp(1.-2.*t,-1.,1.))/3.14159265;
     float back=.842-when;
     float range=smoothstep(innerR-.006,innerR,radius)*(1.-smoothstep(outerR,outerR+.009,radius));
     range*=smoothstep(bias-.018,bias,a)*(1.-smoothstep(arc,arc+.013,a));
     float age=min(fract(progress-when+1.),fract(progress-back+1.));
     return mix(2.4,age/max(.312,wiperSpeed),range);
    }
    // A secondary population slowly streaks across the glass. The colour
    // gradient models a dark upper meniscus and a white pin highlight.
    vec3 beads(vec2 p,float t,float age,float rate,float salt){
     vec2 key=floor(p),st=fract(p)-.5;
     float seed=noise1(key+salt);
     float cycle=t*(.3+seed*.541)+seed*173.71;
     float life=fract(cycle);
     float mixId=noise1(key+floor(cycle)*.147);
     vec2 ctr=vec2(noise1(key.yx+salt*2.08),mixId)-.5;
     vec2 delta=st-ctr*.631;
     delta.x+=sin(cycle*6.28)*.018;
     delta.y+=max(0.,life-.65)*.411;
     float radius=.048+.138*pow(seed,1.74);
     vec2 d=delta/(radius*vec2(1.,1.16+.45*life*life));
     float D=dot(d,d);
     float opacity=1.-smoothstep(.54,1.13,D);
     float appear=smoothstep(.113,.819,life*8.)*(1.-smoothstep(.856,.995,life));
     appear*=smoothstep(.004,.116,age*rate-seed*.93);
     float h1=smoothstep(.35,.89,d.y);
     float h2=1.-smoothstep(.047,.205,dot(d-vec2(.16,-.449),d-vec2(.16,-.449)));
     float darknessEdge=.18+.38*smoothstep(.331,.707,D);
     float v=h2*1.219+h1*.664;
     return vec3(opacity*appear,opacity*appear*v,opacity*appear*darknessEdge);
    }
    void main(){
     float t=seconds;
     float left=swept(pane-vec2(.538,-.047),.173,.846,1.654);
     float right=swept(pane-vec2(-.103,-.047),.107,.663,1.583);
     float age=(wiperSpeed>.01?min(left,right):3.)*(1.+.097*drivingSpeed);
     float motion=t;
     vec3 a=beads(pane*17.37,motion,age,1.69,61.31);
     vec3 b=beads(pane*34.717+7.951,motion*.787,age,1.211,49.39);
     vec2 base=pane*vec2(51.174,22.882)+.761;
     base.y+=t*.81;
     base.x+=.062*sin(base.y*2.787);
     vec3 c=beads(base,t*.71,age,.916,32.);
     vec3 d=a+b*.796+c*.777;
     float haze=.022+.018*smoothstep(.0,.931,age);
     float crest=.11*exp(-41.*age);
     float shine=d.y*(1.-darkness*.354)+haze+crest;
     vec3 tint=mix(vec3(.641,.799,.977),vec3(.351,.539,.827),darkness);
     float alpha=clamp(haze+crest+.981*d.z+.371*d.y,0.,.81);
     vec3 color=tint*shine/max(alpha,.016);
     gl_FragColor=vec4(color,alpha);
     #include <colorspace_fragment>
    }
   `
  });
  this.pane=new T.Mesh(g,m);this.pane.renderOrder=4;
  this.pane.name='风挡 · 动态水膜';
  this.root=new T.Group();this.root.name='随车雨刷';this.root.add(this.pane);
  this.root.visible=false;cabin.shell.add(this.root);cabin.resources.push(g,m);
  const steel=new T.MeshStandardMaterial({color:0x17191b,roughness:.422,metalness:.36,envMapIntensity:.48});
  const wipers=this.bladePose=new T.Object3D();
  const arm=new T.BoxGeometry();
  const blade=this.bladeLine=new T.InstancedMesh(arm,steel,18);
  blade.instanceMatrix.setUsage(T.DynamicDrawUsage);blade.frustumCulled=false;
  blade.name='雨刷骨架';this.root.add(blade);
  cabin.resources.push(steel,arm,blade);
  this.blades=[];
  for(let k=0;k<2;k++){
   const group=[];
   for(let i=0;i<9;i++){
    const o=k*9+i;blade.setColorAt(o,new T.Color(i<3||i%2===0?0xf8fcff:0x6f8189));
    group.push(o)
   }
   this.blades.push(group)
  }
  this.mode=0;this.turn=0;this.clock=0
 }
 point(x,v,offset=0){
  const t=v/.952,r=x/(.853-.147*t);
  return [x,.948+t*.597+.004*(1-r*r)+offset,.716-t*.711+.091*(1-r*r)*(.987-.374*t)+offset]
 }
 segment(n,p,q,w,d){
  const obj=this.bladePose;
  const dir=new V(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
  obj.scale.set(w,d,dir.length()+.001);
  obj.position.set(...p).addScaledVector(dir,.5);
  obj.quaternion.setFromUnitVectors(new V(0,0,1),dir.normalize())
  obj.updateMatrix();this.bladeLine.setMatrixAt(n,obj.matrix)
 }
 rotate(){
  this.mode=(this.mode+1)%3;
  notice(['雨刷 · 自动','雨刷 · 快速','雨刷 · 关闭'][this.mode]+'　　U 切换')
 }
 frame(dt,speed){
  this.root.visible=!!rainAmount.value;
  if(!this.root.visible)return;
  this.clock+=dt*(1.+this.speed.value*.024);
  const f=this.mode===0?.637+clamp(Math.abs(speed)*.022,0,.654):this.mode===1?1.471:0;
  this.turn=(this.turn+dt*f)%1;
  if(!f)this.turn=0;
  this.cycle.value=this.turn;this.motion.value=this.clock;
  this.power.value=f;this.speed.value=Motor.blend(this.speed.value,Math.min(Math.abs(speed),15),4.47,dt);
  const swing=.5-.5*Math.cos(tau*Math.min(1,this.turn/.842));
  this.bladeLine.instanceMatrix.needsUpdate=true;
  for(let i=0;i<2;i++){
   const x0=i?-.103:.538,start=i?.107:.173,end=i?.663:.846;
   const angle=lerp(.096,i?1.583:1.654,swing);
   const at=(t,offset=.006)=>this.point(x0-Math.cos(angle)*t,-.047+Math.sin(angle)*t,offset);
   const group=this.blades[i],mid=(start+end)/2;
   this.segment(group[0],at(0,.012),at(.108,.019),.021,.021);
   this.segment(group[1],at(.104,.019),at(mid,.027),.014,.009);
   this.segment(group[2],at(mid-.071,.019),at(mid+.071,.018),.017,.017);
   for(let k=0;k<6;k++){
    const R=lerp(start,end,k/6),S=lerp(start,end,(k+1)/6);
    this.segment(group[k+3],at(R,.011),at(S,.011),.013,.013)
   }
  }
 }
}
