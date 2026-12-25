'use strict';
// Ambient contact, evaluated in metres for each bench, planting bed, wheel
// stop and porch. It survives disabled dynamic shadows on integrated GPUs.
class SoftGround{
 constructor(){this.p=[];this.uv=[];this.box=[];this.indices=[]}
 add(s,x,z,w,d,fade=.52,alpha=.62,y=.097){
  const m=Math.max(1,Math.ceil((w+fade*2)/2.81)),n=Math.max(1,Math.ceil((d+fade*2)/2.81));
  const start=this.p.length/3;
  for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
   const u=(i/m-.5)*(w+fade*2),v=(j/n-.5)*(d+fade*2);
   const [a,b]=s.pt(x+u,z+v);
   this.p.push(a,height(a,b)+y,b);this.uv.push(u,v);
   this.box.push(w*.5,d*.5,1/fade,alpha);
   if(i<m&&j<n){
    const k=start+i*(n+1)+j;
    this.indices.push(k,k+1,k+1+n,k+1,k+n+2,k+n+1)
   }
  }
 }
 build(){
  if(!this.p.length)return;
  const g=new T.BufferGeometry();g.setIndex(this.indices);
  for(let [a,v,n] of [['position',this.p,3],['uv',this.uv,2],['size',this.box,4]])g.setAttribute(a,new T.Float32BufferAttribute(v,n));
  const m=new T.ShaderMaterial({
   transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.17,polygonOffsetUnits:-1,
   uniforms:{night,snow:snowAmount},
   vertexShader:`
    attribute vec4 size;
    varying vec2 gap;
    varying vec4 s;
    varying float visibility;
    void main(){
     gap=uv;s=size;
     visibility=1.-smoothstep(72.,175.,distance(cameraPosition,position));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    varying vec2 gap;
    varying vec4 s;
    varying float visibility;
    uniform float night,snow;
    void main(){
     vec2 d=max(abs(gap)-s.xy,vec2(0.));
     float k=clamp(1.-length(d)*s.z,0.,1.);
     float value=k*k*(.73+.27*k);
     gl_FragColor=vec4(vec3(.009,.014,.018)*(1.-.8*night),value*visibility*s.w*(1.-.37*snow));
     #include <colorspace_fragment>
    }`
  });
  const o=mesh(g,m,false,false);o.name='Street contact';o.userData.live=true;
  partition(o,143,176)
 }
}
