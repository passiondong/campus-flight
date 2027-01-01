'use strict';
// Capsule wardrobe fitted to the existing cast.
const Collection=(()=>{
 const cuts=['club','studio','utility','denim'],shapes={ivy:'studio',tennis:'club',noir:'studio',gig:'club'};
 const styles=[...cuts,...Object.keys(shapes)];
 const pleated=style=>style==='studio'||style==='ivy'||style==='tennis';
 const blocks=new Map();
 async function load(w,decode){
  if(!CFAssets['collection.bin'])return;
  const data=await PackedMesh.data('collection.bin'),dv=new DataView(data);
  const head=dv.getUint32(0,true),catalog=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,head)));
  for(const [id,rows] of Object.entries(catalog)){
   const base=Object.fromEntries(rows.map(([key,n,c,offset])=>[key,decode(n,c,offset,dv,head,null)]));
   // Leave room for the rolled sock when the ankle bends at toe-off.
   const joints=w.models.get(id).joints;
   const v=base.arms.attributes.position,ankle=joints.foot_L;
   for(let j=0;j<v.count;j++){
    const y=v.getY(j),x=v.getX(j),z=v.getZ(j);
    if(y>.23){
     if(y<.751&&Math.abs(x)<.235){
      const narrow=.54*sm(.054,.132,y-joints.calf_L[1]);
      v.setXYZ(j,lerp(x,Math.sign(x)*joints.calf_L[0],narrow),y,lerp(z,.008,narrow))
     }
     continue
    }
    const f=.52*sm(.227,.139,y);
    v.setXYZ(j,lerp(x,Math.sign(x)*ankle[0],f),y,lerp(z,-.023,f))
   }
   FaceStudio.normals(base.arms);
   blocks.set(id,base)
  }
  for(const [id,spec] of w.models)spec.pattern=blocks.get(({lan:'lin',kai:'jay'})[id]||id);
  for(const style of styles){
   const m=new T.MeshStandardMaterial({roughness:.786,envMapIntensity:.331,side:T.DoubleSide});
   m.name='Collection / '+style;m.userData.garment=true;m.userData.collection=style;
   w.materials.set(m.name,m)
  }
 }
 const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
 // Metres in bind pose. Edges that meet at a UV seam use the same cut.
 // The visible panels, their fasteners and the trouser block share one draw.
 function tailor(id,spec,style){
  const p=spec.pattern,j=spec.joints,f=FaceStudio.female(id);
  const neck=j.neck[1],hip=j.hips[1];
  const cloth=shapes[style]||style;
  const [ball,knit,shell,jean]=cuts.map(a=>a===cloth);
  const ivy=style==='ivy',formal=style==='noir',tennis=style==='tennis',gig=style==='gig';
  const jacket=ivy||formal,skirt=f&&pleated(style);
  const sleeveEnd=gig?(f?.188:.219):tennis?(f?.097:.121):f?.141:.178;
  const P=[],F=[],B=[],W=[],R=[],TEX=[];
  const includes=[p[cloth],p.pants];if(ball&&!gig)includes.push(p.collar);
  const hem=hip+(jacket?(f&&ivy?.035:formal?-.062:-.036):gig?(f?-.028:-.066):tennis?(f?.047:.013):ball?(f?.038:-.033):knit?(f?.032:-.014):shell?(f?-.009:-.043):f?.068:-.014);
  for(const src of includes){
   const {position:v,uv,skinIndex:b,skinWeight:w}=src.attributes;
   const start=P.length/3;
   let low=2,high=0,end=0;
   const pants=src===p.pants,extra=src===p.collar;
   const corners=new Map(),seams=[];
   const thigh=sign=>Wardrobe.bones.indexOf(sign>0?'thigh_L':'thigh_R');
   for(let i=0;i<v.count;i++){
    const h=v.getY(i),code=Math.round(uv.getX(i)*16);
    if(code===2)end=Math.max(end,(Math.abs(v.getX(i))-h)*Math.SQRT1_2);
    if(code===(pants?1:0)){low=Math.min(low,h);high=Math.max(h,high)}
   }
   for(let i=0;i<v.count;i++){
    let x=v.getX(i),y=v.getY(i),z=v.getZ(i);
    let r=Math.round(uv.getX(i)*16),island=Math.round(uv.getY(i)*32);
    const ax=Math.abs(x),side=Math.sign(x)||1;
    let t=y-low,s=0,ao=1;
    const w0=i*4;
    for(let n=0;n<4;n++){B.push(b.array[w0+n]);W.push(w.array[w0+n])}
    if(pants){
     // High waist, straight trousers, a cinched hiker cuff and barrel legs.
     const u=(y-low)/(high-low),leg=1-sm(.679,.922,u);
     const taper=sm(.318,.007,u);
     const raised=(f?.092:.034)+(jean?.024:0);
     const yoke=sm(.786,1,u);
     const width=formal?.023+.087*taper:gig?.253-.156*taper:ball?.137:knit?.125+.144*taper:shell?.188-.359*sm(.123,.003,u):.17+.176*Math.sin(Math.PI*u)-.206*taper;
     const axis=lerp(j.foot_L[0],j.thigh_L[0],u);
     const centerZ=lerp(-.014,.021,u);
     const inside=sm(.008,.079,ax);
     x+=side*(ax-axis)*width*leg*inside;
     z+=(z-centerZ)*width*leg*.835;
     x*=1-yoke*(f?.143:.047);
     if(f&&knit){const bias=sm(.713,.885,u);z*=1-.088*bias;x*=1-.026*bias}
     z=lerp(z,(z-.016)*(f?.864:.963)+.021,yoke);
     y+=raised*yoke;
     y+=taper*(shell?.049:knit?-.002:jean?.012:.006);
     t=y-low-(shell?.049:knit?-.002:jean?.012:.006);s=u;
     const slack=Math.sin(83.*y-11.*z+3.*side)*Math.cos(127.*y+31.*x)*.005;
     z+=slack*leg*(.14+.74*taper+.68*sm(.085,.003,Math.abs(u-.455)));
     ao=.954+.043*u-.096*sm(.21,.0,u);
     if(ball&&!gig||skirt){
      const knee=j.calf_L[1],edge=knee+(skirt?.121:f?.089:.061),reach=knee+.218;
      if(y<reach){
       // Convert the straight leg into a loose Bermuda panel. The hems fold
       // around the thigh above the joint and never inherit the ankle twist.
       const curr=clamp((y-low)/(reach-low),0,1);
       const wgt=1-sm(.728,1,curr),rad=Math.atan2(z-centerZ,ax-axis);
       const cuff=(skirt?.084:.094)-.002*curr+.0027*Math.cos(6*rad+.429*side);
       const section=lerp(j.calf_L[0],j.thigh_L[0],curr);
       y=lerp(edge,reach,curr)+.0035*Math.sin(rad+side)*wgt;
       x=lerp(x,side*(section+cuff*Math.cos(rad)),wgt);
       z=lerp(z,.011+(.104-.003*curr)*Math.sin(rad),wgt);
       const n=W.length-4;
       B[n]=thigh(side);W[n]=1;
       W[n+1]=W[n+2]=W[n+3]=0
      }
      t=y-edge;s=t/(hip-edge);ao=.972-.167*sm(.023,0,t);
      if(skirt){x*=.891;z*=.744}
     }
    }else if(extra){
     x*=1.086;z=z*1.066+.0025;
     y+=.003-.006*sm(.01,.077,z);
     r=3;t=y-neck;
    }else{
     const below=neck-y;
     const body=1-sm(.142,.213,ax);
     const throat=sm(.091,.026,ax)*(1-sm(.077,.174,below));
     const extent=sm(.079,.223,below)*(1-sm(.151,.245,ax));
     const bottom=sm(.29,.012,t);
     let lift=(hem-low)*(1-sm(.021,.448,t));
     const relaxed=(formal?.063:tennis?.008:gig?.194:ball?.101:knit?.086:shell?.117:.023);
     const soften=1-sm(.204,.285,ax);
     // Reshape the two ends of each sleeve independently. Preserve the seam
     // at the armhole. Ease gathers into a firm rib at each wrist.
     const len=(ax-y)*Math.SQRT1_2;
     const wrist=end-len;
     const arm=Math.SQRT1_2*(ax-j.upperarm_L[0]-y+j.upperarm_L[1]);
     const fall=sm(.078,.173,arm)*sm(.176,.233,ax);
     const wristBand=1-sm(.033,.079,wrist);
     const bag=jacket?.063:ball?.163:knit?.088:shell?.272:.057;
     if(r===2){
      if(ball){
       const extend=sm(.012,.093,arm);
       const boost=extend*(sleeveEnd-arm);
       x+=side*boost*Math.SQRT1_2;y-=boost*Math.SQRT1_2;
       z+=(z-.014)*(tennis?.035:gig?.248:.181)*extend
      }else{
       const bias=(ax+y-j.upperarm_L[0]-j.upperarm_L[1])*.5;
       const center=lerp(j.forearm_L[2],j.hand_L[2],sm(.199,.539,arm));
       const amount=bag*fall*(1-1.36*wristBand);
       const ripple=Math.sin(69*arm+29*z+1.9*side)*sm(.298,.034,wrist)*(1-wristBand);
       x+=side*bias*amount;y+=bias*amount;
       z+=(z-center)*amount+.0052*ripple;
      }
      t=ball?sleeveEnd-Math.SQRT1_2*(Math.abs(x)-j.upperarm_L[0]-y+j.upperarm_L[1]):wrist;s=arm
     }else if(r!==3){
      if(jean&&r===6)lift-=(f?.049:.063)*bottom;
      const loose=relaxed*(.37+.63*sm(.067,.201,below))*(1-throat)*soften;
      const band=sm(.121,.018,t);
      const blouson=jacket?.082*band-.046*sm(.234,.046,t):tennis?-.054*band:(knit||shell)?-.052*band+.035*sm(.116,.016,Math.abs(t-.122)):0;
      x*=1+(loose+blouson)*body;
      z+=((z-.018)*(loose+blouson)+.0049*Math.sin(65.*x+8.*y)*extent)*body;
      y+=lift*soften;
      if(!jacket&&(ball||knit))y+=.009*Math.sin(16*x+1.1)*bottom;
      if(jean&&(island===4||island===5||island===10||island===11))r=7;
      // Ease the cloth envelope over the torso and take it back in at the
      // hem. The front and back follow separate curves around the ribcage.
      const depth=neck-y;
      const round=sm(.092,.165,depth)*(1-sm(.151,.211,ax));
      const wide=sm(.123,.251,depth);
      const shoulder=(f?.197:.206)-wide*(f?.022:.014);
      const lateral=clamp(ax/(shoulder+.009),0,.997);
      const radius=Math.pow(1-Math.min(.999,Math.pow(lateral,2.36)),1/2.36);
      const chest=sm(.09,.175,depth)*(1-sm(.206,.385,depth));
      const lowPanel=sm(.263,.512,depth);
      const outer=jean?.008:shell?.013:0;
      const front=(f?.121+.022*chest:.145+.004*chest)+outer;
      const back=(f?.102:.111)+outer+.011*lowPanel;
      const shape=.5*(front-back)+Math.sign(z-.009)*.5*(front+back)*radius;
      const backFit=sm(-.012,-.096,z);
      const touch=sm(.016,.077,Math.abs(z-.016));
      const inner=jean&&r===6,flap=jean&&[4,5,7].includes(r);
      if(!inner){
       z=lerp(z,shape,.71*round*touch)+.0033*extent*Math.sin(41.*x+7.*y);
       if(f){
        z+=backFit*lowPanel*(knit?-.014:jean?-.004:.003);
        x*=1.-(knit?.147:jean?.132:.088)*lowPanel
       }
       if(jean){
        const coat=sm(.027,.063,z)*sm(.147,.018,ax);
        z+=.014*coat*(1-sm(.353,.012,depth));
        if(flap)z+=.0046
       }
      }else{
       z-=.032*sm(.123,.254,depth)*sm(.008,.092,z);
       x*=1-sm(.044,.248,depth)*.117;
      }
      t=y-hem;s=below;
      ao=.998-.116*band-.085*sm(.047,.113,below)*(1-sm(.113,.226,below))
     }
    }
    const source=FaceStudio.seam(v,i,15000);
    if(corners.has(source))seams.push([corners.get(source),start+i]);else corners.set(source,start+i);
    P.push(x,y,z);R.push(r,s,t,ao);TEX.push(uv.getX(i),uv.getY(i))
   }
   for(const [a,b] of seams){
    for(let j=0;j<3;j++){
     const y=lerp(P[a*3+j],P[b*3+j],.5);
     P[a*3+j]=P[b*3+j]=y
    }
   }
   if(!pants&&!extra){
    // Let the front of a loose hem rise with the thigh. Hem weights from an
    // unmodified shirt are too close to the pelvis after tucking or cropping.
    const pelvis=Wardrobe.bones.indexOf('hips');
    for(let i=start;i<P.length/3;i++){
     const n=i*4,r=R[n],x=P[i*3],y=P[i*3+1],z=P[i*3+2];
     if(r===2||r===3||y>hip+.081)continue;
     const edge=sm(.09,-.068,y-hip),side=sm(-.051,.051,x);
     const carry=edge*(.228+.338*sm(-.058,.119,z));
     B[n]=pelvis;B[n+1]=thigh(1);B[n+2]=thigh(-1);
     W[n]=1.-carry;W[n+1]=carry*side;W[n+2]=carry*(1-side);W[n+3]=0;
     if(r!==6){
      P[3*i]+=x*.042*edge;
      P[3*i+2]+=Math.sign(z)*.011*edge*sm(.016,.135,Math.abs(z))
     }
    }
   }
   const idx=src.index.array;
   for(let i=0;i<idx.length;i++)F.push(start+idx[i]);
  }
  // Every added piece uses the same bind pose. Draped details share the
  // influences sampled from the actual surface of the tailored garment.
  const baseTriangles=F.length;
  const bones=(n,a=1,m='chest',b=1-a)=>[[Wardrobe.bones.indexOf(n),a],[Wardrobe.bones.indexOf(m),b]];
  function sheet(panel,cols,rows,layer,reverse=false){
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const u=i/cols,v=j/rows;
    const [x,y,z,weights,shade=1,A=u,H=v]=layer(u,v,i,j);
    const point=P.length/3;
    P.push(x,y,z);R.push(panel,A,H,shade);TEX.push(u,v);
    let sum=0;
    for(let n=0;n<4;n++)sum+=weights[n]?.[1]||0;
    for(let n=0;n<4;n++){
     B.push(weights[n]?.[0]||0);W.push((weights[n]?.[1]||0)/sum)
    }
    if(i&&j){
     const a=point-cols-2,b=a+1,h=point-1;
     if(reverse)F.push(a,h,point,point,b,a);else F.push(a,b,point,point,h,a)
    }
   }
  }
  function sampler(region,axis=2,sign=1){
   const horizontal=axis===0?2:0,vertical=axis===1?2:1,strips=new Map();
   for(let k=0;k<baseTriangles;k+=3){
    const a=F[k],b=F[k+1],c=F[k+2];
    if(!region.includes(R[4*a])||P[3*a+axis]*sign<.014)continue;
    const xA=P[3*a+horizontal],xB=P[3*b+horizontal],xC=P[3*c+horizontal];
    const yA=P[3*a+vertical],yB=P[3*b+vertical],yC=P[3*c+vertical];
    const area=(yB-yC)*(xA-xC)+(xC-xB)*(yA-yC);
    if(Math.abs(area)<1.e-9)continue;
    // Preserve face order and exact barycentric tests inside each
    // horizontal strip. Two coordinates can be -.0004 at a corner.
    const facet=[a,b,c,xC,yC,(yB-yC)/area,(xC-xB)/area,(yC-yA)/area,(xA-xC)/area];
    const lo=Math.min(yA,yB,yC),hi=Math.max(yA,yB,yC),pad=(hi-lo)*.00081+1e-8;
    for(let row=Math.floor((lo-pad)*26);row<=Math.floor((hi+pad)*26);row++){
     let list=strips.get(row);if(!list)strips.set(row,list=[]);
     list.push(facet)
    }
   }
   return (x,y)=>{
    const facets=strips.get(Math.floor(y*26));if(!facets)return null;
    let high=-10,blend=null;
    for(const row of facets){
     const u=x-row[3],v=y-row[4];
     const l=row[5]*u+row[6]*v;if(l<-.0004)continue;
     const m=row[7]*u+row[8]*v,n=1-l-m;if(m<-.0004||n<-.0004)continue;
     const z=sign*(l*P[3*row[0]+axis]+m*P[3*row[1]+axis]+n*P[3*row[2]+axis]);
     if(z>high){high=z;blend=[row,[l,m,n]]}
    }
    if(!blend)return null;
    const [tri,w]=blend,weight=new Map();
    for(let k=0;k<3;k++)for(let t=tri[k]*4;t<tri[k]*4+4;t++){
     const key=B[t];weight.set(key,(weight.get(key)||0)+w[k]*W[t])
    }
    const ordered=[...weight.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4);
    return [sign*high,ordered]
   }
  }
  if(skirt){
   // Knife pleats over an opaque pair of fitted shorts. The yoke belongs to
   // the hips, each fold progressively picks up its nearest thigh. The seams
   // in the centre keep a transition strip between the two legs.
   const top=hip+.057,bottom=j.calf_L[1]+(ivy?.079:tennis?.094:.067);
   const pelvis=Wardrobe.bones.indexOf('hips');
   const left=Wardrobe.bones.indexOf('thigh_L'),right=Wardrobe.bones.indexOf('thigh_R');
   const folds=ivy?17:tennis?24:19,steps=5;
   sheet(15,folds*steps,18,(u,v,i)=>{
    const a=(u-.5)*2*PI;
    const fold=(ivy?1.46:tennis?.87:1)*[0,-.0024,.0015,.0053,.0068][i%steps];
    const pin=sm(.849,.287,v),twist=.019*pin*Math.sin(a*3.0);
    const t=a+twist+.008*pin*Math.sin(a*7.);
    const sn=Math.sin(t),cs=Math.cos(t),rear=sm(.041,-.88,cs);
    const taper=1-sm(.061,.392,v);
    const flare=1.-v;
    const high=sm(.716,1,v);
    const x=(.159+(tennis?.074:ivy?.061:.053)*flare+.013*sm(.89,.518,v)+fold*pin)*sn;
    const h=lerp(bottom,top,v);
    const back=.005+.014*sm(.11,.376,v);
    const y=h+.011*rear*taper+.0041*Math.cos(3*t-.53)*taper;
    const z=(.112+.043*flare+.026*sm(.817,.534,v)+fold*pin+rear*back)*cs+.009;
    const split=sm(-.232,.232,sn);
    const follow=(1-sm(.312,.918,v))*(1.-.069*rear);
    const weights=[[pelvis,1-follow],[left,follow*split],[right,follow*(1-split)]];
    const shade=1-.16*high-.258*pin*(i%steps===1?1:i%steps===2?.37:0);
    return [x,y,z,weights,shade,u*folds,v]
   })
  }
  if(jacket){
   // Keep the point of a peak lapel sharp even with a small triangle budget.
   // Each seam samples the cloth beneath it, including the two folded tips.
   const measure=sampler([0,3]),drop=formal?(f?.318:.349):.287;
   const patch=(x,h,lift=.004,ao=1)=>{
    // Include the raised collar, and bridge the U-shaped open throat
    // instead of resetting missing samples to a flat point behind the neck.
    const y=neck-h,under=measure(x,y);
    let [z,bind]=under||[0,bones('chest')];
    if(h<.134&&!under){
     const edge=measure(Math.sign(x||1)*Math.max(.041,Math.abs(x)),y);
     const chest=measure(x,neck-.104);
     z=Math.max(edge?.[0]||0,(chest?.[0]||.115)-(.104-h)*(f?.72:.686));
     bind=edge?.[1]||chest?.[1]||bind
    }
    return [x,y,z+lift,bind,ao]
   };
   for(const sign of [-1,1]){
    const outline=formal?[[.051,.085,.021],[.044,.113,.076],[.039,.095,.093],[.038,.139,.069],[.034,.103,.159],[.008,.071,.248],[-.004,.008,drop]]
     :[[.051,.083,.023],[.042,.094,.083],[.039,.083,.094],[.035,.109,.097],[.026,.082,.148],[.012,.057,.204],[0,.004,drop]];
    const steps=[2,1,1,3,4,3],points=[];
    for(let h=0;h<steps.length;h++)for(let i=0;i<steps[h];i++)points.push(outline[h].map((n,t)=>lerp(n,outline[h+1][t],i/steps[h])));
    points.push(outline.at(-1));
    sheet(8,6,points.length-1,(u,v,_i,j)=>{
     const [a,b,y]=points[j];
     const h=j===0?lerp(.019,.043,u):j===1?lerp(.046,.069,u):j===2?lerp(.062,.083,u):j===3?lerp(.076,.094,u):j===4?lerp(.079,.072,u):y+(u-.5)*.017*sm(.58,.07,v);
     return patch(sign*lerp(a,b,u),h,.006+.005*(1-u)+.002*Math.sin(PI*u)+.0068*sm(.15,.061,h),.88+.12*(1-u))
    },sign>0);
    // Poplin collar and two pressed tails.
    sheet(9,5,6,(u,v)=>{
     const x=sign*lerp(lerp(.009,.032,v),lerp(.054,.036,v),u);
     const h=lerp(lerp(.057,.021,u),.108-.016*u,v);
     return patch(x,h,.020+.004*v-.004*u,.908+.092*v)
    },sign>0);
    if(ivy&&f){
     sheet(10,8,6,(u,v)=>{
      const x=sign*(.004+.056*u);
      const h=.099+(v-.5)*(.019+.035*u)+.0038*Math.sin(PI*u);
      return patch(x,h,.024+.012*Math.sin(PI*u)-.006*Math.cos(4*PI*v),.84+.16*Math.sin(PI*v))
     },sign>0);
     sheet(11,5,7,(u,v)=>patch(sign*(.003+.021*u+.026*v),.098+v*(.085-.014*u),.015+.004*v),sign>0);
    }
   }
   if(!(ivy&&f)){
    sheet(10,6,4,(u,v)=>patch((u-.5)*(.038-.016*v),.058+.035*v,.019+.01*Math.sin(PI*u)),true);
    sheet(11,6,12,(u,v)=>{
     const w=lerp(.024,.042,v),h=.092+v*(drop-.113-.021*Math.abs(u-.5));
     return patch((u-.5)*w+.0038*Math.sin(v*PI),h,.006+.004*Math.sin(PI*u)-.015*sm(.791,1,v))
    },true)
   }
   const fasten=(x,h,r,e)=>{
    sheet(12,12,3,(u,v)=>{
     const rad=r*(1-v*.997),t=PI*2*u;
     return patch(x+Math.cos(t)*rad,h+Math.sin(t)*rad,e+.0028*Math.sin(PI*.5*v),.74+.26*v)
    },true)
   };
   if(ivy&&f)fasten(0,.099,.0127,.038);
   for(let i=0;i<3;i++){
    const d=drop+.018+.062*i;
    if(neck-d<hem+.017)continue;
    fasten(0,d,.0076,.0089)
   }
   sheet(7,8,3,(u,v)=>patch(.072+.064*u,.181-.009*u+.011*v,.004),true)
  }
  if(style==='studio'||gig){
   // The necklace rides on the knit instead of floating on a rigid chest.
   // The chain disappears under the collar. Use a pierced, rounded pendant.
   const front=sampler([0]),drop=f?.222:.244;
   for(const side of [-1,1]){
    const axis=[];
    for(let i=0;i<=16;i++){
     const u=i/16,x=side*(.068*(1-u)+.008*Math.sin(PI*u));
     const y=neck-lerp(.052,drop,u)+.006*Math.sin(PI*u);
     const hit=front(x,y);
     axis.push([x,y,(hit?.[0]||.063)+.0038-.013*sm(.095,0,u),hit?.[1]||bones('chest')])
    }
    sheet(13,5,16,(u,v,_,i)=>{
     const [x,y,z,w]=axis[i],a=2*PI*u;
     const dx=.00147*Math.cos(a),dz=.00147*Math.sin(a);
     return [x+dx,y-.361*side*dx,z+dz,w,.97+.03*Math.cos(18*PI*v)]
    })
   }
   const shift=drop+.013,fy=neck-shift;
   const [depth,weights]=front(0,fy)||[.151,bones('chest')];
   if(f)sheet(14,16,6,(u,v)=>{
    const a=u*PI*2,b=v*PI*2,r=.0037+.00086*Math.cos(a+.411);
    const size=.0132+r*Math.cos(b);
    const x=.812*size*Math.sin(a),y=1.123*size*Math.cos(a);
    return [x,fy+y,depth+.0059+r*Math.sin(b),weights]
   });
   else sheet(14,8,4,(u,v)=>{
    const x=(u-.5)*.0177*(1-.228*sm(.264,0,Math.min(v,1-v)));
    const y=(v-.5)*.0297;
    return [x,fy+y,depth+.0031+.0029*Math.sin(PI*u),weights,.654+.298*Math.sin(PI*u)]
   })
  }
  if(shell){
   // Folded hood. The two edges turn under at top and bottom. Behind the
   // neck the fabric fans out over the shoulder blades, with a soft trough
   // below the lining. Drawcords are tubes with a pair of alloy ferrules.
   const lift=f?-.008:.001;
   sheet(8,48,17,(u,v)=>{
    const a=2*PI*(u-.5),cs=Math.cos(a),sn=Math.sin(a);
    const front=Math.max(0,cs),back=Math.max(0,-cs);
    const lip=sm(.774,1,v),inset=sm(.195,0,v);
    const bottom=-.019-.087*front*front-.159*back*back;
    const top=.043-.123*front**4+.011*back;
    const fold=(.84*Math.cos(20*v+3.1*sn)+.34*Math.sin(33*v-4*sn))*Math.sin(PI*v);
    const loop=Math.sin(PI*v);
    const fit=1-(.228-.096*front)*lip-.21*inset;
    const y=neck+lerp(bottom,top,sm(0.,1.,v))+.0058*sn+.005*loop*Math.cos(3*a)+lift;
    const w=(.096+.042*(1-v)+.019*loop+.0062*fold)*fit;
    const x=w*sn;
    const depth=cs<0?.123+.047*back*(1-v):.096+.028*(1-v);
    const z=(f?-.012:.001)+cs*fit*(depth+.009*loop+.0081*fold)+.006*front;
    const neckWeight=.283*sm(.443,1,v);
    return [x,y,z,bones('neck',neckWeight),.962-.236*inset-.129*lip+.083*fold]
   });
   const lap=sampler([0]);
   for(const side of [-1,1]){
    const x=.049*side,fall=.069+(side>0?.02:0);
    const eye=neck+lift-.057;
    const path=u=>{
     const y=eye-fall*u,xx=x+side*.004*Math.sin(u*4.1);
     const hit=lap(xx,y);
     return [xx,y,Math.max(f?.099:.116,hit?.[0]||0)+.015+.006*Math.sin(PI*u),hit?.[1]||bones('chest')]
    };
    for(const [panel,a,b,r] of [[10,.0,.892,.0025],[11,.887,1,.004],[12,0,.073,.0074]]){
     sheet(panel,8,panel===10?10:3,(u,v)=>{
      const [x,y,z,w]=path(lerp(a,b,v)),theta=2*PI*u;
      return [x+r*Math.cos(theta),y,z+r*Math.sin(theta),w]
     })
    }
    // Project the pouch onto the outside of the thigh, including the
    // folded flap. Transfer all four skin weights from the underlying face.
    const sideAt=sampler([1],0,side);
    sheet(9,10,12,(u,v)=>{
     const bevel=.009*(1.-sm(.0,.13,v)),z=-.049+.107*u+(.5-u)*bevel;
     const y=hip-.335+.157*v+.008*(u-.5);
     const hit=sideAt(z,y);
     const x=Math.abs(hit?.[0]||.155),inset=Math.min(u,v,1-u,1-v);
     const pocket=.0154*sm(.01,.12,inset)+.0047*Math.cos(8*u+3*v);
     const depth=.002+sm(.008,.106,inset)*pocket;
     const lid=.008*sm(.702,.762,v)*sm(1.,.912,v);
     return [side*(x+depth+lid),y,z,hit?.[1]||bones(side>0?'thigh_L':'thigh_R'),.671+.309*sm(0,.131,inset)-.184*sm(.113,0,Math.abs(v-.704))]
    },side>0)
   }
   // A single webbing sling from shoulder to waist, tucked under the hood.
   // Sample the front and back separately, preserving the taper of each fit.
   const path=t=>{
    const side=sm(.0,1.,t);
    return [lerp(f?-.131:-.143,f?.164:.173,side),neck-lerp(.031,.394,t)]
   };
   const shoulder=sampler([0,2],1),waist=sampler([0],0);
   for(const face of [1,-1]){
    const probe=face>0?lap:sampler([0],2,-1);
    sheet(13,3,30,(u,v)=>{
     const [x,y]=path(v),delta=.036*(u-.5);
     const roll=sm(.739,1.,v),cap=sm(.147,.0,v);
     const px=x+delta*(.723+.277*cap-.723*roll);
     const py=y+delta*(.69+.31*roll-.69*cap);
     const hit=probe(px,py);
     const tension=.0063;
     let pz=(hit?.[0]??face*.032)+face*tension;
     const w=hit?.[1]||bones(v>.5?'spine':'chest');
     if(roll){
      pz=lerp(pz,.014,roll);
      const r=waist(pz,py);
      if(r)return [r[0]+tension,py,pz,r[1],.85+.15*Math.sin(PI*u)]
     }else if(cap){
      pz=lerp(pz,-.021,cap);
      const r=shoulder(px,pz);
      if(r&&Math.abs(py-r[0])<.061)return [px,r[0]+tension,pz,r[1],.87+.13*Math.sin(PI*u)]
     }
     return [px,py,pz,w,.79+.21*Math.sin(PI*u)]
    },face>0)
   }
   // The small pouch tapers at both ends. Sewn gusset and raised zip pull.
   const pouch=(u,v)=>{
    const edge=Math.min(u,1-u,v,1-v);
    const scallop=sm(.179,0,Math.min(v,1-v))*sm(.144,0,Math.min(u,1-u));
    const dx=(u-.5)*.191*(1-.087*scallop);
    const dy=(v-.5)*.111*(1-.147*scallop);
    const x=.037+dx*.812+dy*.584;
    const y=neck-.269+dy*.812-dx*.584;
    const hit=lap(x,y);
    const welt=sm(.0,.118,edge);
    const lift=.0019+.034*welt+.0074*Math.sin(u*PI)*Math.sin(v*PI);
    return [x,y,(hit?.[0]||.119)+lift,hit?.[1]||bones('spine1'),.768+.232*welt]
   };
   sheet(14,18,12,pouch);
   const [x,y,z,w]=pouch(.236,.713);
   sheet(12,12,5,(u,v)=>{
    const a=2*PI*u,b=2*PI*v;
    const r=.0063+.00223*Math.cos(b);
    return [x+.671*r*Math.sin(a),y-.01+r*1.862*Math.cos(a),z+.007+.00223*Math.sin(b),w]
   })
  }
  if(jean){
   // Domed, brushed-metal snaps sit on the pocket flap, following its normal.
   const studs=sampler([0,4,5,7]);
   for(const side of [-1,1])for(const other of [false,true]){
    const island=other?side>0?4:10:side>0?5:11;
    const raw=p.denim.attributes.uv;
    const ctr=new V();let n=0;
    for(let a=0;a<raw.count;a++)if(Math.round(raw.getY(a)*32)===island){
     ctr.add(new V().fromArray(P,a*3));n++
    }
    if(!n)continue;
    ctr.multiplyScalar(1/n);
    const hit=studs(ctr.x,ctr.y);if(!hit)continue;
    const [z,w]=hit;
    sheet(12,12,4,(u,v)=>{
     const a=2*PI*u,r=(other?.0068:.0077)*Math.sin(v*PI*.648);
     const x=r*Math.cos(a);
     return [ctr.x+x,ctr.y+r*Math.sin(a),z+.0038+.0049*Math.cos(v*PI*.74)-side*x*.68,w,.73+.27*sm(1.,.76,v)]
    },true)
   }
  }
  const g=new T.BufferGeometry();
  const attr=(key,data,size)=>g.setAttribute(key,new T.Float32BufferAttribute(data,size));
  attr('position',P,3);attr('trim',R,4);attr('uv',TEX,2);
  attr('skinWeight',W,4);g.setAttribute('skinIndex',new T.Uint8BufferAttribute(B,4));
  g.setIndex(F);FaceStudio.normals(g);
  return g
 }
 function cut(spec,only=''){
  if(!spec.pattern||only&&!styles.includes(only)||only&&spec[only]||!only&&spec.allClothes)return;
  const id=spec.pieces.find(([tag])=>tag.endsWith('-skin'))[0].slice(0,-5);
  const fallback=spec.smart.filter(([tag])=>tag.endsWith('-hands')||tag.endsWith('-neck'));
  const base=spec.pattern;
  if(!base.cuts)base.cuts={};
  if(!only)spec.allClothes=true;
  for(const style of only?[only]:styles){
   if(spec[style])continue;
   base.cuts[style]??=tailor(id,spec,style);
   const pieces=[['Collection / '+style,base.cuts[style]]];
   for(const [tag,g] of fallback)pieces.push([tag,(style==='club'||style==='tennis'||style==='gig'||pleated(style)&&FaceStudio.female(id))&&tag.endsWith('-hands')?base.arms:g]);
   spec[style]=pieces
  }
 }
 // Original winged pennant. Use the squad index for the number, independent
 // of the campus and of any real club, sponsor or federation.
 const inkSheets=new Map();
 function badge(id){
  if(inkSheets.has(id))return inkSheets.get(id);
  const n=['ning','ye','jay','maya','shen','lin','lan','kai'].indexOf(id)+1;
  const c=canvas(512);
  c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#fff';c.strokeStyle='#fff';
  c.save();c.translate(128,116);
  c.beginPath();c.moveTo(-76,-72);c.lineTo(76,-72);c.lineTo(76,12);
  c.bezierCurveTo(70,49,29,72,0,85);
  c.bezierCurveTo(-29,72,-70,49,-76,12);c.closePath();c.lineWidth=8;c.stroke();
  c.beginPath();c.moveTo(-64,-53);c.lineTo(64,-53);c.lineTo(64,9);c.lineTo(0,66);
  c.lineTo(-64,9);c.closePath();c.fill();
  c.globalCompositeOperation='destination-out';
  for(const side of [-1,1]){
   c.beginPath();c.moveTo(side*50,-36);c.lineTo(side*6,-15);c.lineTo(side*6,27);
   c.lineTo(side*22,15);c.lineTo(side*22,-5);c.lineTo(side*50,-21);c.fill()
  }
  c.restore();
  c.font='900 30px Arial';c.fillText('C L U B',383,101,190);
  c.font='bold 21px Arial';c.fillText('C A M P U S',383,136,195);
  c.fillRect(309,160,148,4);
  c.font='bold 46px Arial';c.fillText('C A M P U S',256,264,397);
  c.font='900 246px "Arial Black",Arial,sans-serif';c.lineWidth=8;
  const numerals=String(n).padStart(2,'0');
  c.strokeText(numerals,256,405,415);c.fillText(numerals,256,405,415);
  const tex=texture(c);inkSheets.set(id,tex);return tex
 }
 const weave=`
   float boundary(float d){
    float edge=clamp(.641*fwidth(d),.00018,.008);
    return smoothstep(-edge,edge,d);
   }
   float thread(float d,float radius){
    float edge=clamp(.637*fwidth(d),.00019,.016);
    return (1.-smoothstep(radius-edge,radius+edge,abs(d)))*min(1.,(radius+.00054)/edge);
   }
   float border(float v,float span){
    return 1.-smoothstep(span,span+.004,abs(v));
   }
   float coin(vec2 delta,float r){
    return 1.-boundary(length(delta)-r);
   }
   float repeatY(float y,float period){
    return (fract(y/period+.5)-.5)*period;
   }
   float distanceToBand(vec2 uv){
    vec2 st=abs(uv-.5);
    return .5-max(st.x,st.y);
   }
 `;
 const cloth=`
    vec3 q=clothPoint;
    float xx=q.x,x=abs(xx),y=q.y,z=q.z;
    float c=detailCut.x,s=detailCut.y,t=detailCut.z;
    bool leg=c>.5&&c<1.5;
    bool sleeve=c>1.5&&c<2.5;
    bool collar=c>2.5&&c<3.5;
    float front=smoothstep(-.018,.071,z);
    float facing=smoothstep(.021,.097,z);
    float below=chart.x-y,above=y-chart.y;
    float female=chart.w;
    vec3 cream=vec3(.854,.787,.643);
    vec3 pearl=vec3(.891,.897,.829);
    vec3 ink=vec3(.009,.015,.027);
    vec3 gold=vec3(.946,.448,.089);
    vec3 tint=mix(dye*1.27,vec3(.019,.031,.057),.178);
    vec3 dark=mix(ink,dye,.116);
    vec3 light=mix(cream,dye,.087);
    float stepPhase=clothMotion.w;
    float turn=sin(stepPhase-.472)*sign(xx)*clothMotion.z;
    float density=fwidth(x)+fwidth(y)+.663*fwidth(z);
    float tight=1.-smoothstep(.0008,.0044,density);
    float broad=1.-smoothstep(.0023,.014,density);
    float dust=texture2D(textureGrain,vec2(xx+.422*z,y+.267*z)*4.872).r-.5;
    float grain=texture2D(textureGrain,vec2(xx-.46*z,y-.71*z)*.827).b-.5;
    float weft=sin(1882.*y+324.*z)*cos(1535.*xx+513.*z);
    float edge=thread(t-.013,.00124);
    float stitch=edge*.42;
    float rough=.786,satin=0.,relief=.0;
    vec3 finish=tint;
 `;
 const drape=`
    float knee=1.-smoothstep(.021,.143,abs(y-.519*chart.y));
    float gather=1.-smoothstep(.002,.137,abs(t-.064));
    float slip=.017*turn+.014*clothMotion.z*sin(2.*stepPhase-.316);
    float skimming=sin(61.*(y-slip)+1.07*sin(x*29.+z*27.)+xx*.028);
    float folds=sin(117.*(y-.341*x+.186*z-slip*.68)+1.522*skimming);
    float ripples=.23*folds+.61*skimming;
    float loft=.0018*ripples*(.09+.63*gather+.57*smoothstep(.101,.174,x));
    if(leg){
     float angle=83.*(y+.288*z-.073*xx+slip)+.81*sin(49.*xx+31.*z);
     float press=exp(-abs(x-chart.z-.013*z)*185.);
     loft=.0017*(sin(angle)+.38*folds)*(.19+.87*knee+.48*gather)+.0015*press;
    }else if(sleeve){
     float angle=112.*(t+.18*z+.053*y-.011*turn)+1.16*sin(3.*t+95.*z);
     loft=.0015*sin(angle)*(.24+.37*gather+.74*thread(t-.268,.072))+.00034*skimming;
    }else if(c>2.5)loft*=.39;
    loft+=relief+broad*.00087*stitch+tight*(.000027*dust+.000014*weft);
    normal=textileNormal(normal,-vViewPosition,loft);
 `;
 const finish=`
    float fuzz=pow(1.-min(1.,abs(dot(normal,normalize(vViewPosition)))),3.5);
    outgoingLight+=fuzz*(.071*diffuseColor.rgb+vec3(.013,.014,.022));
    outgoingLight+=diffuseColor.rgb*indoor*.419;
    #include <opaque_fragment>`;
 const top={};
 top.club=`
    rough=.812;
    vec3 primary=mix(tint,ink,.117);
    vec3 secondary=mix(dark,vec3(.016,.024,.048),.342);
    if(leg){
     // Broad twill Bermudas, a folded selvage and slanted front pockets.
     float denim=1.-smoothstep(.093,.197,dye.r);
     finish=mix(vec3(.057,.076,.119),vec3(.351,.297,.214),.829*denim);
     float cuff=1.-boundary(t-.036);
     float pocket=above+.057-.976*(x-.131);
     float inset=thread(x-.156,.051)*front;
     finish*=1.+.176*cuff-.271*inset*thread(pocket,.0045);
     float slant=thread(pocket-.008,.00165)*inset;
     stitch=max(edge,max(slant,thread(t-.038,.0011)));
     finish=mix(finish,cream,.231*stitch);
     float dart=thread(x-chart.z-.027*above,.0021)*front;
     finish*=1.+.126*dart-.267*thread(t-.035,.00121);
     relief+=.00142*thread(pocket,.0068)*inset+.0019*boundary(.036-t);
    }else if(collar){
     finish=pearl*.974;
     finish*=.961+.044*cos(803.*xx+246.*z)*tight;
    }else{
     // Two-tone stripes, a clean shoulder panel and a three-button placket.
     float row=below-.243-.009*cos(xx*14.);
     float stripe=repeatY(row,.212);
     float field=boundary(.041-abs(stripe))*boundary(below-.093);
     float fine=thread(abs(stripe)-.053,.00317);
     float tape=thread(abs(stripe)-.061,.00138);
     finish=mix(primary,light,.981*field);
     finish=mix(finish,light,.835*fine*boundary(below-.113));
     finish=mix(finish,gold,.694*tape*boundary(below-.121));
     if(sleeve){
      float band=1.-boundary(t-.034);
      finish=mix(finish,secondary,band);
      finish=mix(finish,pearl,max(thread(t-.027,.0027),thread(t-.016,.00109)));
      relief=.0017*band;
     }else{
      float top=boundary(.154-below)*facing;
      float tab=top*boundary(.018-x);
      finish=mix(finish,primary*.651,tab);
      relief+=tab*.002;
      float button=coin(vec2(xx,repeatY(below-.126,.039)),.0056)*top;
      finish=mix(finish,pearl,button);
      stitch=max(thread(x-.014,.00104)*top,max(edge,thread(t-.009,.00124)));
      float m=below-(.153-.012*female);
      vec2 crest=vec2((xx-.088)/.079+.5,.5-m/.086);
      vec2 word=vec2((xx+.094)/.085+.5,.5-m/.077);
      vec2 number=vec2(.5-xx/.296,.5-(below-.224)/.226);
      vec2 at=xx>0.?crest:word;
      vec2 inkPos=(clamp(at,vec2(.017,.096),vec2(.981,.967))+vec2(xx>0.?0.:1.,1.))*.5;
      if(z<0.){inkPos=vec2(clamp(number.x,0.,1.),.506*clamp(number.y,0.,1.));at=number;}
      float transfer=texture2D(pennant,inkPos).a*step(.0,distanceToBand(at));
      vec3 printed=mix(pearl,secondary,field);
      finish=mix(finish,printed,transfer*.961);
      relief+=.00086*transfer+.0016*button;
     }
     finish*=1.-.159*thread(t-.031,.0013);
    }
 `;
 top.studio=`
    rough=.873;
    vec3 poplin=mix(vec3(.688,.782,.872),pearl,.58-.212*female);
    vec3 yarn=mix(tint,ink,.195);
    vec3 espresso=mix(vec3(.082,.053,.041),vec3(.035,.047,.062),step(dye.r,dye.b));
    vec3 cameo=mix(yarn,cream,.391);
    float placket=thread(xx,.0161)*facing;
    vec2 st=vec2(xx+.374*z,y)*vec2(207.,233.);
    float twist=cos(6.283*st.x+1.516*cos(st.y*3.14));
    if(c>14.5){
     vec3 flannel=mix(espresso,ink,.19);
     float pleat=fract(s);
     float under=thread(pleat-.173,.115);
     float satinLine=thread(t-.061,.0054);
     float pin=max(thread(t-.047,.0028),thread(t-.078,.0027));
     float check=thread(repeatY(s*.078,.062),.0034);
     float tartan=thread(repeatY(t*.41,.062),.00181);
     finish=flannel*(1.-.243*under+.077*pleat);
     finish=mix(finish,cameo,.146*check+.108*tartan);
     finish=mix(finish,cream,.316*satinLine+.212*pin);
     finish*=1.-.167*boundary(t-.913);
     relief=.0016*(pleat-under)+.00081*pin;
    }else if(c>12.5){
     vec3 metal=mix(vec3(.814,.821,.798),vec3(.927,.554,.196),step(.132,dye.r));
     float glint=.778+.219*cos((c>13.5?s*23.:t*151.)+3.1*s);
     finish=metal*glint;
     if(c>13.5&&female<.5)finish=mix(finish,ink,thread(s-.5,.287)*thread(t-.492,.36));
     rough=.213;satin=.449;
    }else if(leg){
     finish=espresso;
     float dart=thread(x-chart.z-.02*above,.0026)*front;
     float crease=thread(x-chart.z-.017*above-.004,.0022)*front;
     float seam=thread(z-.005,.00267)*smoothstep(.137,.182,x);
     finish*=1.+.17*dart-.32*crease-.48*seam;
     finish+=.022*(.663+.337*sin(369.*xx))*exp(-abs(above)*7.);
     relief=.00137*dart-.0014*crease;
     rough=.768;
     finish=mix(finish,ink*.778,female);
    }else{
     float v=below-(.203-.021*female)+1.884*x;
     float edgeV=front*boundary(.133-x);
     float shirt=collar?1.:sleeve?boundary(.137-t):max((1.-boundary(v))*edgeV,boundary(.038-t));
     float stripe=thread(repeatY(xx+.27*z,.0091),.00074);
     float button=coin(vec2(xx-.002,repeatY(below-.147,.059)),.00507)*placket;
     poplin*=1.-.153*stripe-.081*placket;
     poplin=mix(poplin,pearl,button);
     float rib=(sleeve?thread(t-.151,.015):max(edgeV*boundary(.041-v),thread(t-.067,.029)));
     vec3 base=yarn;
     if(!sleeve&&!collar){
      vec2 diamond=vec2((xx+z*.049)/.143,(below-.281)/.184);
      vec2 local=abs(fract(diamond+.5)-.5);
      float distance=local.x+local.y-.493;
      vec2 cell=floor(diamond+.5);
      float checker=mod(cell.x+cell.y,2.);
      vec3 fill=mix(mix(yarn,espresso,.614),cameo,checker);
      base=mix(yarn,fill,boundary(-distance));
      float bias=thread(abs(distance)-.212,.0081);
      base=mix(base,light,bias*.496);
      base=mix(base,yarn,rib);
      base=mix(base,cream,.831*thread(v-.026,.0033)*edgeV);
     }
     float fiber=cos(1777.*x+1566.*z);
     base*=.987+tight*mix(twist*.119,.163*fiber,rib)-.137*rib;
     finish=mix(base,poplin,shirt);
     relief=.00246*(1.-shirt)+.00132*rib+.000076*tight*twist;
     stitch=max(edge,.63*thread(v-.036,.0024)*edgeV);
    }
 `;
 top.utility=`
    rough=.589;
    vec3 basalt=mix(vec3(.023,.032,.042),dye,.087);
    vec3 mist=mix(vec3(.458,.517,.535),dye,.466);
    vec3 flash=mix(vec3(.79,.975,.31),vec3(1.,.362,.048),step(.113,dye.r));
    vec3 body=mix(tint,basalt,.297);
    float ripstop=max(thread(repeatY(y-.172*z,.0062),.00037),thread(repeatY(xx+.426*z,.0062),.00041));
    if(leg){
     float guard=thread(above+.434+.365*z,.116);
     float seam=thread(abs(above+.434+.365*z)-.117,.00123);
     finish=mix(basalt,body,.293*guard);
     finish*=1.+.276*seam-.342*(1.-boundary(t-.046));
     stitch=max(seam,edge);
     relief=.00104*guard;
    }else if(c>7.5){
     vec2 at=vec2(s,t);
     float seam=distanceToBand(at);
     if(c<8.5){
      finish=mix(body,mist,.568*boundary(t-.821));
      finish=mix(finish,ink,thread(t-.807,.029));
      finish=mix(finish,flash,thread(t-.797,.0094));
      float sweep=min(s,1.-s);
      float panel=thread(sweep-.089+.029*t,.0024)*boundary(.78-t);
      finish=mix(finish,ink,.316*panel);
      finish*=.68+.32*sin(3.1415*t);
      relief=.0016*thread(t-.808,.038)+.0018*panel;
      stitch=max(panel,thread(t-.053,.0063));
     }else if(c<9.5){
      finish=mix(basalt,body,.249+.437*boundary(t-.746));
      finish=mix(finish,ink,thread(t-.768,.0181));
      finish=mix(finish,flash,thread(t-.787,.0063)*thread(s-.841,.088));
      finish*=1.-.35*thread(seam-.049,.0078);
      relief=.0021*boundary(t-.761);
     }else if(c>12.5){
      vec3 sheet=mix(ink,basalt,.291);
      if(c<13.5){
       float strand=cos(s*102.);
       finish=sheet*(1.042+.271*strand*broad);
       finish=mix(finish,basalt*1.7,thread(abs(s-.5)-.407,.033));
       float slide=thread(t-.337,.021)*thread(below-.153,.033);
       finish=mix(finish,vec3(.137,.156,.169),slide);
       finish=mix(finish,ink,slide*thread(t-.337,.009));
       rough=.749-.48*slide;
       relief=.0027*slide;
      }else{
       float gusset=1.-boundary(seam-.128);
       float piping=thread(seam-.132,.011);
       float zip=thread(t-.721,.036)*thread(s-.5,.334);
       float trail=thread(t-.717,.0083)*thread(s-.5,.321);
       float mark=thread(t-.37,.072)*thread(s-.696,.118);
       finish=sheet*(1.53-.927*gusset+.119*cos(44.*s+4.7*t));
       finish=mix(finish,basalt*2.4,piping);
       finish=mix(finish,ink*.28,zip);
       finish=mix(finish,mist,trail*(.221+.196*sin(371.*s)));
       finish=mix(finish,basalt*1.73,mark);
       finish=mix(finish,flash,mark*thread(t-.392+.696*abs(s-.696),.016));
       finish=mix(finish,flash,thread(t-.623,.013)*thread(s-.819,.061));
       rough=.512;stitch=piping+.416*mark;
       relief=.00174*piping-.0013*zip+.00169*mark;
      }
     }else{
      finish=mix(basalt,flash,step(10.5,c));
      if(c>11.5){finish=vec3(.329,.358,.347);rough=.33;satin=.77;}
     }
    }else if(sleeve){
     float cap=boundary(s-.134+.67*z);
     float cuff=1.-boundary(t-.049);
     float pad=thread(t-.253-.16*z,.077);
     finish=mix(body,basalt,.624*cap);
     finish=mix(finish,mist,thread(s-.166+.67*z,.014));
     finish=mix(finish,flash,thread(s-.187+.67*z,.00183));
     finish=mix(finish,ink,.363*pad+.786*cuff);
     finish=mix(finish,cream,.82*thread(t-.044,.0016));
     relief=.00121*pad+.00187*cuff;
    }else{
     float bib=below-.193+.074*smoothstep(.036,.164,x);
     float pocket=thread(t-.145,.117)*front;
     float welt=thread(x-.134+.377*(t-.117),.0069)*pocket;
     float zipper=thread(xx,.0052)*front;
     float pull=thread(xx-.006,.005)*thread(below-.177,.022)*front;
     float flank=boundary(x-.167+.016*cos(y*12.))*(1.-smoothstep(.064,.107,abs(z)));
     finish=mix(body,basalt,.891*boundary(-bib));
     finish=mix(finish,mist,thread(bib,.0091));
     finish=mix(finish,flash,thread(bib-.016,.0022));
     finish=mix(finish,ink,.243*flank+.527*welt);
     finish=mix(finish,ink,zipper);
     finish=mix(finish,pearl,thread(xx,.00194)*front*(.292+.261*tight*sin(y*1355.)));
     finish=mix(finish,flash,pull);
     finish=mix(finish,basalt,boundary(.043-t));
     finish=mix(finish,mist,thread(t-.042,.00267));
     float tab=thread(xx-.096,.018)*thread(below-.097,.012)*front;
     finish=mix(finish,flash,tab*thread(below-.097+.637*abs(xx-.096),.0024));
     relief=.00097*zipper+.0019*pull+.0021*welt-.00086*thread(t-.031,.0044);
    }
    finish*=1.+.07*ripstop*tight+.067*grain;
 `;
 top.denim=`
    // Slubby warp, abrasion on ridges and a double-needle topstitch.
    rough=.762;
    float wash=clamp((dye.r+dye.g*1.137+dye.b*.436)*1.02,0.,1.);
    float cool=1.-smoothstep(.062,.202,dye.r);
    vec3 rinse=mix(vec3(.014,.044,.093),dye,.206);
    vec3 bleached=mix(vec3(.215,.373,.506),dye,.282);
    vec3 flax=mix(vec3(.769,.568,.272),light,.31);
    float unbleached=clamp((wash-.389)*1.09,0.,.83);
    vec3 indigo=mix(rinse,bleached,clamp(.061+.691*wash,0.,1.));
    indigo=mix(indigo,vec3(.295,.18,.104),unbleached*(1.-cool));
    float dry=.0,stud=.0,shadow=.0;
    float weave=sin(2192.*y+1331.*xx+669.*z+2.13*grain);
    if(leg){
     float outer=smoothstep(.117,.152,x);
     float side=thread(z+.014-.023*sin(7.*y),.0036)*outer;
     float knee=exp(-abs(y-.466*chart.y)*7.54)*front;
     float whisker=sin(146.*y+22.*x+23.*sin(7.24*x));
     float crease=exp(-abs(above+.137)*12.)*front;
     float pocket=thread(x-.116,.066)*(1.-front)*thread(above+.062,.069);
     dry=.281*knee+.231*crease+.137*whisker*crease;
     shadow=.211*pocket+.139*boundary(.047-t);
     stitch=max(max(edge,thread(t-.018,.00132)),side);
     relief+=.00187*side+.0011*pocket;
    }else if(c>5.5&&c<6.5){
     finish=pearl*(.938-.167*thread(xx,.016)*front);
     finish=mix(finish,cream,.831*coin(vec2(xx,repeatY(below-.112,.073)),.0056)*front);
    }else if(sleeve){
     float cuff=boundary(.066-t);
     float seam=thread(z-.006,.0051);
     dry=.107+.043*sin(88.*y+23.*z);
     shadow=.233*cuff+.144*seam;
     stitch=max(edge,max(thread(t-.062,.0014),thread(t-.056,.00105)));
     relief=.00126*seam+.0026*cuff;
    }else{
     float notch=below-.221+.087*x;
     float upper=thread(notch,.0071);
     float twin=thread(abs(notch)-.0047,.00115);
     float flap=abs(c-7.)<.5?1.:0.;
     float pouch=c>3.5&&c<5.5?1.:0.;
     float hem=boundary(.049-t);
     float seam=thread(x-.078-.085*abs(below-.236),.0055);
     float width=thread(abs(x-.078-.085*abs(below-.236))-.0037,.0012)*(1.-flap)*(1.-pouch);
     dry=.068+.081*cos(27.*xx+9.*z);
     dry+=.126*upper+.045*seam+.231*flap;
     shadow=.135*pouch+.17*hem+.066*seam;
     stitch=max(edge,max(max(twin,width),thread(t-.046,.0016)));
     if(collar){
      shadow=.211;
      stitch=thread(below+.008,.0021);
     }
     relief=.00186*upper+.00158*seam+.0021*hem;
    }
    if(c>11.5){
     finish=vec3(.483,.317,.153);rough=.326;satin=.813;
    }else if(abs(c-6.)>.5){
     finish=indigo*(1.-shadow+.177*tight*weave+.342*dust+.281*grain);
     finish=mix(finish,bleached,clamp(dry+.117*grain,.0,.467));
     finish=mix(finish,flax,stitch*.496);
     finish=mix(finish,vec3(.617,.493,.327),stud);
     rough=mix(rough,.236,stud);satin=stud*.736;
     relief+=.00083*stitch+.000026*weave*tight+.00196*stud;
    }
 `;
 // Use the two thigh directions in the hip frame. At rest the pleats hang
 // freely. A rising knee takes up slack on its side. When seated, the front
 // edge extends across the lap and turns down, with the rear against the seat.
 const pressing=(formal)=>`
    vec3 wool=${formal?'mix(vec3(.902,.824,.691),dye,.272)':'mix(vec3(.013,.022,.058),dye,.214)'};
    vec3 lapel=${formal?'mix(ink,dye,.036)':'wool*.884'};
    vec3 stripe=mix(dye,vec3(.32,.015,.037),.578);
    vec3 clasp=${formal?'mix(pearl,ink,.34)':'mix(gold,cream,.31)'};
    float tartanLong=repeatY((xx+.449*z)*.79,.057);
    float tartanHigh=repeatY(y,.052);
    if(c>14.5){
     // Tartan stripes follow the knife pleats. The grain stays locked to
     // the rest pattern during a stride, as it would on a woven fabric.
     float w=repeatY(s*.0727,.052);
     finish=mix(wool,ink,.42);
     float check=thread(w,.011)+thread(tartanHigh,.011);
     finish=mix(finish,stripe,.421*check);
     float crossing=max(thread(w+.012,.00143),thread(tartanHigh+.012,.00143));
     finish=mix(finish,pearl,.61*crossing);
     float fil=max(thread(w-.008,.00079),thread(tartanHigh-.008,.00079));
     finish=mix(finish,gold,.564*fil);
     finish*=1.-.28*thread(fract(s)-.23,.082);
     stitch=thread(t-.043,.004);
     relief+=.00057*cos(s*6.2831);
    }else if(leg){
     finish=${formal?'lapel*1.24':'mix(wool,ink,.266)'};
     float stripeLeg=thread(x-chart.z-.013*above,.0014)*front;
     finish*=1.+.36*stripeLeg+.13*broad*thread(tartanLong,.0006);
     float welt=thread(z-.012,.0043)*smoothstep(.115,.151,x);
     finish*=1.-.39*welt;
     stitch=max(edge,stripeLeg);satin=.087;rough=.67;
     relief+=.001*thread(x-chart.z,.009);
    }else if(c>11.5){
     finish=clasp*(.73+.23*cos(6.28*s));satin=.61;rough=.29;
    }else if(c>9.5){
     finish=${formal?'mix(dye,ink,.317)':'stripe'};
     float rep=repeatY(s*.05+t*(c>10.5?.073:.032),.026);
     finish=mix(finish,cream,thread(rep,.002)*.947);
     finish=mix(finish,clasp,thread(rep+.005,.0009)*.91);
     finish*=.919+.071*sin(6.283*s);
     rough=.396;satin=.206;
    }else if(c>8.5){
     finish=pearl*1.046;stitch=thread(s-.087,.031);rough=.5;
    }else if(c>7.5){
     finish=mix(lapel,clasp,${formal?'.27':'.93'}*thread(s-.887,.026));
     finish*=.939+.094*cos(PI*s);
     rough=${formal?'.433':'.57'};satin=${formal?'.223':'.05'};
     stitch=thread(s-.794,.011);relief+=.00129*(1.-s);
    }else if(c>6.5){
     finish=mix(lapel,pearl,1.-boundary(t-.23));
    }else if(sleeve){
     finish=wool;
     float cuff=boundary(.025-t);
     finish=mix(finish,pearl,cuff);
     finish=mix(finish,lapel,thread(t-.034,.0085));
     finish=mix(finish,clasp,thread(t-.05,.00113));
     float clip=coin(vec2(repeatY(t-.072,.017),z-.007),.0052)*thread(t-.089,.027)*smoothstep(.479,.551,x);
     finish=mix(finish,clasp,clip);stitch=max(clip,edge);satin=clip*.31;
    }else{
     float at=${formal?'mix(.349,.318,female)':'.287'};
     float bib=boundary(.054-.054*below/at-x)*front;
     finish=mix(wool,pearl,bib);
     float placket=thread(xx-.009,.0012)*front*boundary(below-at);
     finish*=1.-.168*placket;
     float slit=thread(above+.016+.081*x,.009)*thread(x-.121,.044)*front;
     finish=mix(finish,lapel,slit*.77);
     float tailoring=thread(x-.115-.021*cos(12.*below),.0016);
     stitch=max(stitch,max(placket,tailoring));
     relief-=.0013*(tailoring+slit);
     ${formal?`
      // A contrasting folded pocket square and a dark satin back vent.
      float pocket=thread(xx-.109,.022)*boundary(.177+.014*cos(145.*xx)-below)*boundary(below-.162)*front;
      finish=mix(finish,mix(dye,lapel,.34),pocket);
      finish*=1.-.149*(1.-front)*thread(x,.0035);
      rough=.64;
     `:`
      vec2 badgeUV=vec2((xx-.066)/.071,(.174-below)/.076);
      float shield=boundary(distanceToBand(badgeUV))*front*texture2D(pennant,(clamp(badgeUV,0.,1.)+vec2(0.,1.))*.5).a;
      finish=mix(finish,clasp,.986*shield);relief+=.00185*shield;
      float trimBand=max(thread(t-.014,.00164),thread(t-.021,.00081));
      finish=mix(finish,clasp,.56*trimBand);
     `}
    }
 `;
 top.noir=pressing(true);
 top.ivy=pressing(false);
 top.tennis=`
    vec3 court=mix(dye,vec3(.017,.179,.148),.186);
    vec3 chalk=mix(pearl,vec3(.697,.874,.903),.181);
    vec3 grip=mix(court,ink,.535);
    if(c>14.5){
     float swish=sin(6.283*s-1.14);
     finish=chalk*(.963+.052*swish);
     finish=mix(finish,grip,boundary(.046-t));
     finish=mix(finish,court,thread(t-.068,.0086));
     finish*=1.-.154*thread(fract(s)-.225,.072);
     relief+=.00113*swish;
    }else if(leg){
     finish=mix(chalk*.957,grip,max(female,boundary(.026-t)));
     float lane=max(thread(z+.027,.014),thread(z+.005,.0027))*smoothstep(.111,.166,x);
     finish=mix(finish,court,lane);
     finish=mix(finish,court,thread(t-.04,.003));
     stitch=thread(t-.038,.0013);
    }else if(collar){
     finish=mix(chalk,court,thread(t-.003,.003));
    }else{
     float yoke=boundary(.106+.21*x-below);
     finish=mix(court,chalk,yoke);
     finish=mix(finish,grip,thread(below-.118-.21*x,.0047));
     if(sleeve){
      finish=mix(chalk,grip,boundary(.023-t));
      finish=mix(finish,chalk,thread(t-.01,.0023));
      finish=mix(finish,court,thread(t-.031,.0037));
     }else{
      float tape=thread(x-.138-.01*sin(17.*below),.015);
      finish=mix(finish,grip,tape*(1.-yoke));
      float zip=thread(x,.0093)*front*boundary(.185-below);
      finish=mix(finish,grip,zip);
      finish=mix(finish,pearl,zip*thread(x,.0017));
      float pull=thread(x,.005)*front*thread(below-.099,.014);
      finish=mix(finish,gold,pull);
      vec2 mark=vec2(xx-.078,below-.172);
      float hoop=length(mark);
      float pin=thread(hoop-.017,.0023);
      float bat=thread(mark.x+.46*mark.y,.0024)*thread(mark.y,.025);
      finish=mix(finish,chalk,max(pin,bat)*front);
      stitch=max(zip,thread(x-.129,.00126));
      relief+=.001*(pin+zip);
      finish=mix(finish,grip,boundary(.026-t));
     }
    }
    rough=.641;
 `;
 top.gig=`
    // A screenprinted sunset, a deliberately offset half-tone and a chain
    // cast in brushed silver. The back print uses the same crest type.
    vec3 base=mix(ink,dye,.187);
    vec3 pop=mix(dye,vec3(.967,.172,.041),.637);
    if(c>12.5){
     finish=vec3(.758,.742,.704)*(.853+.146*cos(6.28*s));
     rough=.29;satin=.76;
    }else if(leg){
     finish=mix(vec3(.083,.089,.103),ink,.289);
     float lineS=thread(z-.01,.003)*smoothstep(.115,.169,x);
     float rip=thread(t-.081,.004);
     float slant=thread(above+.044-.723*(x-.137),.0024)*thread(x-.139,.038)*front;
     stitch=max(lineS,max(rip,slant));
     finish*=1.+stitch*.576+.175*grain;
     relief+=.002*stitch;
    }else if(sleeve){
     finish=mix(base,ink,boundary(.023-t));
     finish=mix(finish,pop,thread(t-.029,.00273)*.925);
    }else{
     finish=base*(.958+.116*grain);
     float dx=xx/.104,dy=(.205-below)/.099;
     float disk=length(vec2(dx,dy));
     float slices=boundary(repeatY(dy-.021,.158)+.042);
     float sun=boundary(.929-disk)*mix(slices,1.,smoothstep(.046,.146,dy));
     float ridge=abs(sin(5.*dx+.92)+.17*cos(19.*dx));
     sun*=boundary(dy+.634-.491*ridge);
     vec3 coral=mix(pop,vec3(.985,.647,.17),smoothstep(-.31,.76,dy));
     finish=mix(finish,coral,front*sun);
     float arc=thread(disk-1.064,.0164);
     float note=thread(dy-.179*sin(24.*dx)*sin(2.86*dx)+.948,.026)*thread(dx,.876);
     finish=mix(finish,cream,front*max(arc,note));
     vec2 uv=vec2(.5+xx*1.978,(.352-below)/.228);
     float type=texture2D(pennant,clamp(uv,0.,1.)*vec2(1.,.5)).a*boundary(distanceToBand(uv));
     finish=mix(finish,mix(pearl,pop,.227),type*(1.-front));
     finish*=1.-.159*boundary(.024-t);
     relief+=.0005*(arc+type);
    }
 `;
 const lapMotion=`
    #include <skinning_vertex>
    #ifdef USE_SKINNING
     if(trim.x>14.5){
      vec3 zDir=normalize(boneMatX[2].xyz);
      vec3 downL=normalize(-boneMatY[1].xyz);
      vec3 downR=normalize(-boneMatZ[1].xyz);
      float l=dot(zDir,downL),r=dot(zDir,downR);
      float moving=smoothstep(.071,.664,max(abs(l),abs(r)));
      float seat=smoothstep(.494,.921,min(l,r));
      float side=smoothstep(-.084,.084,position.x);
      float rise=smoothstep(.183,.95,mix(r,l,side));
      float fall=1.-smoothstep(.044,.477,trim.z);
      float front=smoothstep(-.038,.133,position.z);
      float rear=1.-smoothstep(-.139,-.021,position.z);
      float hang=.84*(1.-moving);
      vec4 local=boneMatX*skinVertex;
      vec4 form=mix(skinned,local,hang);
      float reach=(.091*rise+.039*seat)*front;
      vec3 deflect=vec3(-.061*position.x*seat,front*(-.041*rise-.023*seat)+.048*seat*rear,reach);
      deflect.z+=.022*front*rise*(1.-fall);
      form.xyz+=mat3(boneMatX)*(deflect*sqrt(fall));
      // A short capsule on each thigh keeps deep knee lifts inside the
      // lining. Work in the same space as Three's blended skin vertex.
      for(int leg=0;leg<2;leg++){
       mat4 limb=leg==0?boneMatY:boneMatZ;
       vec3 axis=leg==0?downL:downR;
       float k=leg==0?1.:-1.;
       vec3 origin=(limb*vec4(k*chart.z,chart.y-.051,-.009,1.)).xyz;
       vec3 offset=form.xyz-origin;
       float span=clamp(dot(offset,axis),-.018,.409);
       vec3 radial=offset-axis*span;
       float r=length(radial);
       float limit=mix(.122,.086,smoothstep(.075,.369,span));
       float loose=smoothstep(.004,.113,span);
       form.xyz+=radial*(loose*max(.0,limit-r)/max(.0001,r));
      }
      // When both thighs fold forward the back pleats gather on the seat.
      // Clamp only the supporting part, leaving the hem over the knees free.
      vec3 pelvis=(boneMatX*vec4(0.,chart.y,0.,1.)).xyz;
      float along=dot(form.xz-pelvis.xz,zDir.xz);
      float support=(1.-smoothstep(.202,.276,along))*seat;
      form.y+=support*max(.0,pelvis.y-.131-form.y);
      transformed=(bindMatrixInverse*form).xyz;
     }
    #endif
 `;
 function shade(a,m){
  const style=m.userData.collection;
  m.customProgramCacheKey=()=>m.name+(pleated(style)&&FaceStudio.female(a.fit)?'.skirt':'.1');
  m.onBeforeCompile=s=>{
   const spec=Wardrobe.models.get(a.fit),j=spec.joints;
   Object.assign(s.uniforms,{
    dye:a.clothing,indoor:a.interior,textureGrain:{value:SkinLight.pores()},
    clothMotion:a.hairMotion||{value:new T.Vector4()},
    chart:{value:new T.Vector4(j.neck[1],j.hips[1],j.thigh_L[0],Number(FaceStudio.female(a.fit)))}
   });
   if(style==='club'||shapes[style])s.uniforms.pennant={value:badge(a.fit)};
   const common='varying vec3 clothPoint; varying vec4 detailCut;uniform vec4 clothMotion,chart;\n';
   s.vertexShader=common+'attribute vec4 trim;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     clothPoint=position;detailCut=trim;
     float pace=clothMotion.z;
     float beat=clothMotion.w;
     float loose=1.-smoothstep(.021,.129,abs(position.y-chart.y));
     if(trim.x>14.5){
      float lower=1.-smoothstep(.04,.72,trim.z);
      transformed.y+=lower*pace*(.008+.0091*sin(beat+9.1*position.x));
      transformed.x+=lower*pace*.013*sin(beat-.338);
      transformed.z+=lower*pace*.011*sin(beat*2.0+7.11*position.x);
     }else if(trim.x<.5||abs(trim.x-6.)<.5||abs(trim.x-5.)<.5||abs(trim.x-7.)<.5||trim.x>11.5){
      float swing=sin(beat-.81+position.x*2.26);
      transformed.y+=loose*pace*(.0074+.0067*swing);
      transformed.z+=loose*pace*(.0061*swing-.0041);
     }
    `);
   if(pleated(style)&&FaceStudio.female(a.fit))s.vertexShader='#define CAMPUS_DRAPE\n'+s.vertexShader.replace('#include <skinning_vertex>',lapMotion);
   s.fragmentShader=common+Couture.bump+weave+`
     uniform float indoor;
     uniform vec3 dye;
     uniform sampler2D textureGrain;`+(style==='club'||shapes[style]?'uniform sampler2D pennant;':'')+'\n'+s.fragmentShader
    .replace('#include <map_fragment>',cloth+top[style]+'\n diffuseColor.rgb=finish*detailCut.w*(.982+.059*weft*tight+.121*dust);')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=rough;')
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=satin;')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+drape)
    .replace('#include <opaque_fragment>',finish);
  }
 }
 return {load,cut,shade,badge}
})();
