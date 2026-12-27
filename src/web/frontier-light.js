'use strict';
// Painted tile, the standing-seam canopy and daylight gradients all
// run in the hall's local space. The terrace edge is a diagonal.
const FrontierLight=(()=>{
 function grain(k){
  if(k==='frTile'||k==='frWalk')return `
   vec2 q=roomPos.xz*${k==='frTile'?'1.692':'1.093'};
   vec2 g=abs(fract(q+.5)-.5);
   vec2 seam=1.-smoothstep(vec2(.0018),vec2(.004)+fwidth(q)*.81,g);
   float a=fract(sin(dot(floor(q),vec2(.981,7.21)))*819.328);
   float b=texture2D(roomSurface,roomPos.xz*.388).x;
   float tone=${k==='frTile'?'(.873+.298*step(.611,a)+.155*step(.871,a)-.229*step(a,.247))':'(.934+.074*a)'};
   diffuseColor.rgb*=tone*(.917+.564*b)*(1.-.397*max(seam.x,seam.y));
  `;
  if(k==='frBridge')return `
   vec2 p=vec2(dot(roomPos.xz,vec2(.707107)),dot(roomPos.xz,vec2(-.707107,.707107)));
   vec2 v=p*vec2(2.23,1.467);
   float row=mod(floor(v.y),2.);v.x+=.5*row;
   float t=fract(sin(dot(floor(v),vec2(1.32,1.151)))*811.22);
   vec2 seam=1.-smoothstep(vec2(.009),vec2(.018)+fwidth(v)*.914,abs(fract(v+.5)-.5));
   diffuseColor.rgb*=(.883+t*.271)*(1.-.421*max(seam.x,seam.y));
  `;
  if(k==='frCarpet')return `
   vec2 q=roomPos.xz;
   float f=texture2D(roomSurface,q*.634).x;
   diffuseColor.rgb*=.839+.745*f+.063*sin(489.*q.y)*sin(271.*q.x);
  `;
  if(k==='frZinc')return `
   vec2 q=roomPos.xz*vec2(.117,1.823);
   float u=abs(fract(q.y+.5)-.5);
   float rim=1.-smoothstep(.001,.035+.91*fwidth(q.y),u);
   float grain=texture2D(roomSurface,q*.244).x;
   diffuseColor.rgb*=.921+grain*.566+rim*.278-.135*smoothstep(.165,.79,fract(q.y));
  `;
  if(k==='frSeat')return `
   vec2 q=vec2(roomPos.x+roomPos.z,roomPos.y);
   float a=texture2D(roomSurface,q*.399).y;
   diffuseColor.rgb*=.891+.692*a;
  `;
  return ''
 }
 function illuminate(k){
  return `
   vec3 p=roomPos;
   float f=step(4.62,p.y);
   float ground=p.y-f*5.064;
   float rim=9.827+.464*clamp(p.x-17.828,0.,28.);
   float field=smoothstep(-11.,.212,p.z-rim);
   float terrace=smoothstep(-2.91,2.33,p.z+max(-6.8,(p.x-48.)*.217))*f;
   float side=max(smoothstep(34.,56.,-p.x),smoothstep(58.,69.,p.x));
   float outside=max(max(terrace,side),field);
   float lightwell=1.-smoothstep(1.078,6.332,length(p.xz-vec2(2.563,-4.323)));
   vec2 line=.5+.5*cos(vec2(p.x*.983,p.z*1.486));
   float spot=line.x*line.y*(.83+.17*line.y);
   float sun=(1.-insideNight)*(.793-.279*insideGold);
   float lampShade=1.-smoothstep(.81,6.487,abs(p.z+12.61));
   vec3 warm=vec3(.631,.443,.253);
   vec3 sky=mix(vec3(.623,.724,.864),vec3(.992,.595,.379),insideGold);
   vec3 illum=mix(vec3(.384,.393,.388),vec3(.327,.286,.242),insideNight);
   illum+=sky*sun*(outside*.64+lightwell*.854);
   illum+=warm*(.259+.811*insideNight)*(.211+.345*spot+.561*lampShade+.144*f);
   vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
   illum*=.897+.173*n.y-.058*n.x+.035*n.z;
   vec2 uv=vec2(.5+(p.x-18.)/117.,.5-p.z/88.);
   float a=mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,f);
   float ao=mix(max(.124,a),1.,smoothstep(.055,.872,abs(ground)));
   float shade=.183+.218*outside+.094*lightwell;
   outgoingLight=(max(outgoingLight,vec3(0.))*shade+diffuseColor.rgb*illum)*ao;
   ${k==='frTile'||k==='frWalk'?`
    vec3 r=normalize((vec4(normalize(vViewPosition),0.)*viewMatrix).xyz);
    float shine=.017+.138*pow(1.-abs(r.y),4.);
    outgoingLight+=shine*ao*sky*sun*(.5+.5*line.y);
   `:''}
  `
 }
 return {grain,illuminate}
})();
