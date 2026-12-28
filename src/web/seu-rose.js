'use strict';
// On the west side of Meiyuan, a single pale winding path encloses five
// separate islands. The 2025–26 site photographs also show the garden from
// the side. The compact centre stones and colour of the roses are indicative.
const SuqianGarden=(()=>{
 const outlines=[
  [[439.2,263.97],[441.9,264.48],[441.7,271.4],[438.1,276.5],[440.4,284.9],[436.9,291],
   [439.4,294.2],[443.2,293],[444.6,287.6],[448.6,285.9],[454.41,285.2],[454.56,287.3],
   [447,289.1],[445.2,296.5],[440.8,299.9],[441.4,304.2],[445.9,315.3],[439.2,320.6],
   [438.2,323.8],[435.7,323.9],[433.7,320.9],[427.9,320.1],[425.4,315.6],[421.4,315],
   [419.4,311.3],[422.6,308.2],[419.7,302.9],[415.3,302],[405.12,302.8],[405.39,300],
   [416,299.5],[421,296],[419.4,286.2],[422.7,279.3],[430.4,278.1],[436.6,273.5],
   [439.1,270]],
  [[423.2,285.1],[427.3,281.7],[432.4,280.9],[435.6,282.6],[436.6,285.7],[434.1,288.2],
   [428.4,288],[424.8,290.1]],
  [[422.7,299.5],[425.9,294.5],[429.8,290.9],[433.7,291.4],[434.6,296.1],[430.6,298.5],
   [432.7,303.5],[431,304.3],[426.7,302.3]],
  [[433.5,299],[438.1,296.9],[438.5,298.3],[434.7,301.6]],
  [[426.4,307.4],[428.8,306.2],[432.9,306.9],[435.9,304.5],[438.5,305.9],[440.6,311.9],
   [439.2,314.7],[431,313],[427.9,311]],
  [[429.9,315.7],[432,315.3],[434.4,316.6],[434,318.8],[431.3,318.1]]
 ];
 function smooth(p){
  const out=[],n=p.length;
  for(let i=0;i<n;i++){
   const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];
   const k=Math.max(4,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/.922));
   for(let j=0;j<k;j++){
    const t=j/k,h=t*t*(3-2*t),s=t*(1-t);
    out.push([0,1].map(v=>b[v]*(1-h)+c[v]*h+.395*s*((c[v]-a[v])*(1-t)-(d[v]-b[v])*t)))
   }
  }
  return out
 }
 const rings=outlines.map(smooth);
 function clear(x,z){
  if(D.k!=='seu'||x<404||x>456||z<261||z>327)return false;
  return inRing(x,z,rings[0])||rings[0].some(([a,b])=>Math.abs(a-x)<1.252&&Math.abs(b-z)<1.252)
 }
 function paint(c){
  poly(c,rings,'#ece0c8','#c5b7a3',.386);
  for(const p of rings.slice(1))poly(c,[p],'#727347','#b4a38b',.157)
 }
 function garden(k){
  // Project the triangulation of the apertures onto terrain including the
  // diagonal of each nine-metre cell. Keep a single continuous paving texture.
  const g=k.areas,dx=D.r*2/(D.g-1),flat=rings.flat(),col=0xfff6df;
  const vec=rings.map(ps=>ps.map(([x,z])=>new T.Vector2(x,z)));
  const triangles=T.ShapeUtils.triangulateShape(vec[0],vec.slice(1));
  function emit(ps){
   const point=([u,v])=>[u,height(u,v)+.048,v],uv=([u,v])=>[u/5.76,-v/5.76];
   for(let j=1;j<ps.length-1;j++){
    let [a,b,c]=[ps[0],ps[j],ps[j+1]];
    if(Math.abs(cross2(a,b,c))<.000001)continue;
    if(cross2(a,b,c)>0)[c,b]=[b,c];
    g.tri(point(a),point(b),point(c),col,[...uv(a),...uv(b),...uv(c)])
   }
  }
  for(const list of triangles){
   const p=list.map(i=>flat[i]),xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);
   for(let X=Math.floor(Math.min(...xs)/dx)*dx;X<Math.max(...xs);X+=dx){
    const pp=clipSide(clipSide(p,-1,0,-X),1,0,X+dx);
    for(let Z=Math.floor(Math.min(...zs)/dx)*dx;Z<Math.max(...zs);Z+=dx){
     const cell=clipSide(clipSide(pp,0,-1,-Z),0,1,Z+dx);
     if(cell.length<3)continue;
     emit(clipSide(cell,1,1,X+Z+dx));emit(clipSide(cell,-1,-1,-X-Z-dx))
    }
   }
  }
  const forms=k.forms,r=()=>k.garden.random();
  for(const [i,loop] of rings.entries()){
   const outside=!i;
   let last=-1;
   for(let j=0;j<loop.length;j++){
    const a=loop[j],b=loop[(j+1)%loop.length],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
    if(outside&&(x<405.882||x>454||z<264.86))continue;
    forms.bar(a,b,height(x,z)+.052,outside?.089:.134,outside?.062:.096,outside?0xc3baaa:0xc8b9a7);
    if(outside||i===3||i===5||j-last<2)continue;
    last=j;
    k.garden.add('sedge',x,height(x,z)+.023,z,.521,.36+r()*.158,.65,0x7f9644,r()*tau)
   }
   if(outside)continue;
   const x=loop.map(p=>p[0]),z=loop.map(p=>p[1]);
   const colors=[0xf0857e,0xd45362,0xd35b6a,0xe48a78,0xf5ba96,0xb64e56];
   for(let v=Math.min(...z)+.39;v<Math.max(...z);v+=1.123){
    for(let u=Math.min(...x)+.43;u<Math.max(...x);u+=1.204){
     const a=u+r()*.247,b=v+r()*.239;
     if(!inRing(a,b,loop)||Math.hypot(a-431.53,b-294.79)<1.96)continue;
     if(![[-.321,0],[.321,0],[0,.319],[0,-.329]].every(([e,f])=>inRing(a+e,b+f,loop)))continue;
     const h=.483+r()*.27;
     const bloom=r()>.293;
     k.garden.add(bloom?'bloom':'hedge',a,height(a,b)-.038,b,1.348,h,1.29,
      bloom?colors[Math.floor(r()*colors.length)]:0x688239,r()*tau)
    }
   }
  }
  // Low, irregular rock cluster on the middle island with a gap to the path.
  const b=new Batch();
  for(const [x,z,w,d,h,a] of [[431.76,294.51,1.62,1.11,1.563,-.572],[432.485,294.844,1.41,.996,1.277,.458],
   [431.14,295.221,1.145,.81,.676,.221],[430.54,294.29,1.011,.79,.837,.342],[432.098,295.492,.811,.778,.481,-.428]]){
   const y=height(x,z),c=Math.cos(a),s=Math.sin(a);
   const ring=(u,h,t)=>Array.from({length:7},(_,j)=>{
    const v=j*tau/7,t1=w*(Math.cos(v)*u*.54+t),t2=d*(Math.sin(v)*u*.5);
    return [x+c*t1-s*t2,y+h*(.923+r()*.14),z+s*t1+c*t2]
   });
   const low=ring(1.1,-.061,0),mid=ring(1,h*.669,-.113),top=ring(.792,h,.034);
   for(let i=0;i<7;i++){
    const j=(i+1)%7;
    b.quad(low[j],low[i],mid[i],mid[j],0x968974);
    b.quad(mid[j],mid[i],top[i],top[j],0xb2a696);
    b.tri(top[j],top[i],[x,y+h,z],0xc4b9aa)
   }
   if(h>.66)addShape(low.map(p=>[p[0],p[2]]),y-.128,y+h)
  }
  b.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,true)
 }
 return {garden,paint,clear}
})();
