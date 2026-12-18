// Rest coordinates are in source pixels. The smith uses V8 frame 96 at 3x.
// All skins use the same joint order and solver. Masks are cut once per skin.
const Rig=(()=>{
 const skins=[
  {id:1,w:480,h:480,center:240,floor:392,scale:.34,stride:61,push:.50,landing:.24,heel:18,toe:30,
   gait:{center:240,stance:21,hipOffset:7.56,lift:0.044,bend:3,bounce:2.3,pace:1},
   eyes:[[249,165,7,6,242,175],[274,165,5,5,265,175]],palm:15,
   neck:[235,199],shoulder:[202,227],elbow:[188,267],wrist:[201,310],
   hip:[219,311],knee:[218,345],ankle:[218,377],shoulderSpan:53.55,
   head:'M155 80H320V214L265 209L245 205L211 194H155Z',
   torso:'M215 191L250 205L294 207L310 325L275 336L222 338L216 337L216 294L209 254L220 223L203 208Z',
   arm:'M204 208Q233 218 208 259Q206 280 191 286L166 289L156 246Z',
   sleeve:'M166 262Q178 228 204 252L207 278L216 302L215 324L189 324L181 301Z',
   leg:'M198 328L231 323L238 337L235 363Q219 384 200 365Z',
   boot:'M199 369L234 368L236 370L249 375L251 401H190Z'},
  {id:'54d1',w:189,h:260,center:94,floor:259,scale:70/260,stride:34,push:0.24,landing:0.14,heel:18,toe:39,
   gait:{center:82,stance:19,hipOffset:8,lift:0.025,bend:3.2,bounce:1.55,pace:0.76},
   eyes:[[108,43,7,5.5,106,51],[134,38,4.6,5,129,44]],palm:16,
   neck:[100,86],shoulder:[61,110],elbow:[48,140],wrist:[50,166],
   hip:[103,194],knee:[100,217],ankle:[98,237],shoulderSpan:43.35,
   head:'M0 0H189V100L162 104L155 128L121 138L102 121L90 101L71 84H0Z',
   torso:'M0 74L66 74L88 97L102 120L126 134L156 107L161 107L157 162L146 194L124 203L98 201L78 220L22 208Z',
   arm:'M25 122Q38 73 78 94L89 107L72 153L24 146Z',
   sleeve:'M26 123L50 122L73 132L66 177L35 183L27 162Z',
   leg:'M77 202L115 201L111 240L78 238Z',boot:'M78 229L110 227L118 232L144 239V260H79Z'},
  {id:'54d5',w:145,h:260,center:73,floor:259,scale:83/260,stride:51,push:0.28,landing:0.16,heel:13,toe:25,
   gait:{center:80,stance:13,hipOffset:5,lift:0.031,bend:3.6,bounce:1.7,pace:0.96},
   eyes:[[102,48,7,7,100,59],[124,46,4.9,6,116,54]],palm:11,
   neck:[90,84],shoulder:[82,114],elbow:[84,143],wrist:[108,158],
   hip:[85,193],knee:[85,219],ankle:[86,243],shoulderSpan:30.6,
   head:'M0 0H145V105L124 98L111 83L83 76L52 104L0 131Z',
   torso:'M0 119L49 102L80 76L118 88L121 111L120 175L145 191V207L102 214L65 211L42 220L0 202Z',
   arm:'M54 119L62 99L82 92L95 111L86 128L96 146L71 153Z',
   sleeve:'M68 130L82 117L94 136L119 153L117 165L103 168L74 156Z',
   leg:'M71 207H102L99 244H72Z',boot:'M73 237L99 237L103 240L115 245V260H72Z'},
  {id:'54d9',w:177,h:260,center:89,floor:259,scale:88/260,stride:53,push:0.16,landing:0.105,heel:18,toe:35,
   gait:{center:119,stance:17,hipOffset:6.12,lift:0.029,bend:3.6,bounce:1.4,pace:1},
   eyes:[[121,58,6.8,5.8,118,68],[142,57,4,5,135,66]],palm:14,
   neck:[96,89],shoulder:[78,115],elbow:[69,147],wrist:[92,180],
   hip:[102,189],knee:[104,215],ankle:[103,242],shoulderSpan:43.35,
   head:'M62 57Q66 19 95 12L103 0H177V101L143 96L137 113L115 117L93 93L53 79Z',
   torso:'M16 157L51 132L64 86L103 90L141 97L151 113L148 182L149 196L100 204L68 213L19 193Z',
   arm:'M45 133L53 95L75 85L102 95L117 122L101 138L85 160L46 154Z',
   sleeve:'M47 147L64 135L86 141L103 173L111 187L91 196L68 176Z',
   leg:'M84 200L122 199L117 245L85 244Z',boot:'M84 235L116 235L121 238L141 247V260H84Z'}
 ]
 // The cloth skin uses the same joint coordinates as the original armored Human.
 const linen={...skins[3],id:'human',palm:13,
  eyes:[[121,58,7,6,116,67],[141,57,4,5,135,65]],
  head:'M32 0H177V91L141 94L116 90L93 83L68 89L37 80Z',
  torso:'M12 159L76 143L79 98L95 86L150 97L151 135L140 162L147 190L116 197L102 194L103 163L75 164L74 190L87 190L72 212L18 205Z',
  arm:'M39 128L56 106L77 94L103 113L91 151L76 158L41 151Z',
  sleeve:'M51 146L64 131L84 136L90 158L105 172L104 188L85 194L54 166Z',
  leg:'M80 181H119L118 245H81Z',boot:'M82 233L110 232L132 242L141 260H78Z'}
 function humanParts(art,gear){
  const base=layers.get(linen)||prepare(linen,art)
  const steel=layers.get(skins[3])||prepare(skins[3],art)
  const parts={...base}
  if(gear&1){parts.head=steel.head;parts.eyes=steel.eyes}
  if(gear&2)for(const k of ['torso','arm'])parts[k]=steel[k]
  if(gear&8)for(const k of ['sleeve','palm'])parts[k]=steel[k]
  if(gear&4)parts.boot=steel.boot
  if((gear&6)===6){parts.thigh=steel.thigh;parts.shin=steel.shin}
  if((gear&10)===10)parts.couters=steel.sleeve
  return parts
 }
 const layers=new Map(),tau=2*Math.PI
 const plus=([x,y],dx,dy)=>[x+dx,y+dy]
 const angle=([x,y],[u,v])=>Math.atan2(v-y,u-x)
 const len=([x,y],[u,v])=>Math.hypot(u-x,v-y)
 function turn([x,y],[u,v],a){
  const c=Math.cos(a),s=Math.sin(a)
  return [u+(x-u)*c-(y-v)*s,v+(y-v)*c+(x-u)*s]
 }
 // Two-bone IK. Clamp the end target to the reachable annulus.
 function solve(root,target,a,b,bend){
  const d=Math.max(Math.abs(a-b)+1e-5,Math.min(a+b,len(root,target)))
  const theta=angle(root,target)
  const phi=theta+bend*Math.acos(Math.max(-1,Math.min(1,(d*d+a*a-b*b)/(2*d*a))))
  return [plus(root,a*Math.cos(phi),a*Math.sin(phi)),plus(root,d*Math.cos(theta),d*Math.sin(theta))]
 }
 // Roll around a stationary heel or toe, then solve the leg to that ankle.
 function footTarget(s,p,walk,center,side){
  if(!walk)return {target:[center-side*s.gait.stance,s.ankle[1]],foot:0}
  const ease=x=>x*x*(3-2*x)
  const swing=Math.max(0,(p-.5)*2)
  // Customers spend longer in flat stance. Keep the smith's cycle intact.
  const [flat,release,peak,land]=s.id===1?[.12,.34,.56,.91]:[.075,.405,.54,.93]
  const foot=p<flat ? -s.landing*(1-ease(p/flat))
   : p<release ? 0
   : p<peak ? s.push*ease((p-release)/(peak-release))
   : p<land ? s.push-(s.push+s.landing)*ease((p-peak)/(land-peak))
   : -s.landing
  const pivot=foot>0?s.toe:-s.heel
  const lift=Math.sin(Math.PI*swing)**2*s.h*s.gait.lift
  const step=(p<=.5 ? .25-p : -.25+.5*ease(swing))*s.stride/s.scale
  const x=center+step
  return {target:turn([x,s.ankle[1]-lift],[x+pivot,s.floor-lift],foot),foot}
 }
 // Runtime state is per actor, never serialized with the save.
 const motion=new WeakMap()
 function state(actor){
  if(!motion.has(actor))motion.set(actor,{speed:0,sway:0,velocity:0})
  return motion.get(actor)
 }
 function travel(actor,dt,limit,distance){
  const m=state(actor),accel=limit*5
  const goal=Math.min(limit,Math.sqrt(2*accel*distance+(accel*dt)**2)-accel*dt)
  const next=m.speed+Math.max(-accel*dt,Math.min(accel*dt,goal-m.speed))
  const step=distance<.01&&dt>0 ? distance : Math.min(distance,(m.speed+next)*dt/2)
  m.speed=step>=distance?0:next
  return step
 }
 function advance(actor,dt){
  const m=state(actor)
  if(!actor.walk)m.speed=0
  const target=m.speed/120
  // Substeps keep the damped spring stable under fast-forward.
  while(dt>0){
   const h=Math.min(1/120,dt)
   m.velocity+=h*(120*(target-m.sway)-16*m.velocity)
   m.sway+=h*m.velocity
   dt-=h
  }
  return m.sway
 }
 function stage(progress){return Math.max(0,Math.min(3,Math.floor(progress*4)))}
 function blank(g,x,y,progress){
  const n=stage(progress),length=[47,62,77,85][n],width=[10,8,6,5][n]
  g.save();g.translate(x,y)
  g.fillStyle='#522d21';g.fillRect(8,-4,23,8)
  g.beginPath();g.moveTo(22,-width);g.lineTo(length,-width)
  g.lineTo(length+(n>=2?12:2),0);g.lineTo(length,width);g.lineTo(22,width);g.closePath()
  g.fillStyle=['#ed7833','#ffad52','#f3c783','#b5cfdd'][n];g.fill()
  g.lineWidth=2;g.strokeStyle='#512c23';g.stroke()
  g.fillStyle=n===3?'#fff':'#ffe6a0';g.fillRect(24,-width+1,length-25,3)
  if(n===3){
   g.fillStyle='#623c1b';g.fillRect(17,-16,8,32)
   g.fillStyle='#efbf61';g.fillRect(18,-14,5,28)
   g.globalAlpha=.5+.5*Math.cos(progress*80)
   g.fillStyle='#fff';g.fillRect(65,-11,2,22);g.fillRect(58,-1,16,2)
  }
  g.restore()
 }
 // Use simulation time so paused actors keep their gaze. Store no animation data in saves.
 let seed=Date.now()>>>0
 function jitter(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
 }
 function track(actor,time,pitch,side){
  if(!actor)return {pitch,side,nod:pitch,open:1}
  const m=state(actor)
  if(!m.face||time<m.face.time){
   m.face={time,pitch,side,nod:pitch,delay:pitch,blink:time+.6+3*jitter(),open:1}
  }
  const f=m.face,dt=Math.min(.2,time-f.time)
  if(!dt)return f
  f.time=time
  const fast=1-Math.exp(-dt*32)
  f.pitch+=(pitch-f.pitch)*fast
  f.side+=(side-f.side)*fast
  f.nod+=(f.delay-f.nod)*(1-Math.exp(-dt*7))
  f.delay+=(f.pitch-f.delay)*(1-Math.exp(-dt*13))
  const age=time-f.blink
  f.open=age<0?1:age<.055?1-age/.055:age<.09?0:Math.min(1,(age-.09)/.105)
  if(age>=.195)f.blink=time+2.2+3.6*jitter()
  return f
 }
 // Sample each painted eye once. Warp only its interior and keep the original
 // brow, outline, skin grain, iris shading and catchlight at native resolution.
 function eyeTexture(head,[x,y,w,h,cx,cy]){
  const rx=Math.ceil(w*1.6),ry=Math.ceil(h*1.6)
  const tile=document.createElement('canvas')
  const W=tile.width=rx*2+1,H=tile.height=ry*2+1
  const ctx=tile.getContext('2d'),left=x-rx,top=y-ry
  const original=head.getContext('2d').getImageData(left,top,W,H).data
  const cheek=head.getContext('2d').getImageData(cx-2,cy-2,5,5).data
  const frame=ctx.createImageData(W,H)
  function sample(u,v,k){
   const a=Math.max(0,Math.min(W-1.001,u)),b=Math.max(0,Math.min(H-1.001,v))
   const i=Math.floor(a),j=Math.floor(b),t=a-i,f=b-j
   const p=(j*W+i)*4+k,q=p+W*4
   return (original[p]*(1-t)+original[p+4]*t)*(1-f)+(original[q]*(1-t)+original[q+4]*t)*f
  }
  let previous=''
  return (g,[,,,dx,dy],open)=>{
   const key=[dx,dy,open].map(n=>Math.round(n*50)).join('/')
   if(key!==previous){
    previous=key
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
     const u=(i-rx)/w,v=(j-ry)/h
     const fade=Math.min(1,Math.max(0,(1.57-u*u-v*v)*1.45))
     const p=(j*W+i)*4
     if(!fade){frame.data[p+3]=0;continue}
     const iris=Math.max(0,1-.62*(u*u+v*v))
     const sx=i-(dx-.26)*w*1.05*iris
     const sy=j-dy*h*.88*iris
     const seam=.14-.14*u-.16*u*u
     const line=Math.exp(-((v-seam)**2)*24)
     const close=Math.max(0,Math.min(1,(1-open)*1.3-.3*Math.abs(v-seam)))
     for(let k=0;k<3;k++){
      const skin=cheek[(Math.round(2+u)+5*Math.round(2+v))*4+k]*.73+sample(i,ry+h*1.16,k)*.21
      const lid=skin*(1-line*.79)
      frame.data[p+k]=sample(sx,sy,k)*(1-close)+lid*close
     }
     frame.data[p+3]=original[p+3]*fade
    }
    ctx.putImageData(frame,0,0)
   }
   g.drawImage(tile,left,top)
  }
 }
 function pose(s,{time,dist=0,walk,work,carry,crate,phase=0,impact=.69,inspect=false,sway=walk?1:0,dual=false,look=null,purchase=null,actor=null,employee=false}){
  const size=s.h/260, stride=s.stride
  const cycle=walk?dist/stride:0
  const breath=Math.sin(time*3.1+dist*.07)

  const hit=work?Math.pow((1+Math.cos((phase-impact)*tau))/2,3):0
  const bob=walk?size*(s.gait.bend+s.gait.bounce*Math.cos(2*tau*cycle)):0
  const heavy=purchase?.armor,lift=purchase?.lift||0
  const loadLean=heavy ? -.08 : purchase ? -.03-.06*lift : crate ? -.085 : carry ? (dual ? -.055 : -.028) : 0
  const lean=work ? .04+.23*hit : inspect ? .09+.035*breath :
   .045*sway+loadLean+.012*breath
  const pelvis=[s.gait.center,s.hip[1]+bob+size*2]
  const torso=p=>turn(plus(p,0,bob+size*2+(walk?0:breath*size)),pelvis,lean)
  const neck=torso(s.neck)
  const legs=[],arms=[]
  for(const side of [1,-1]){
   const p=(cycle+(side<0?.5:0))%1
   const {target,foot}=footTarget(s,p,walk,pelvis[0],side)
   // Rotate the hips toward the advancing leg, keeping the foot planted.
   const hipX=walk&&s.id!==1 ? s.gait.hipOffset*Math.cos(tau*p) : -side*s.gait.hipOffset
   const hip=plus(pelvis,hipX,0)
   const thigh=len(s.hip,s.knee),shin=len(s.knee,s.ankle)
   // Lower the hip on long steps so the planted boot remains on the ground.
   hip[1]=Math.max(hip[1],target[1]-Math.sqrt(Math.max(0,(thigh+shin)**2-(target[0]-hip[0])**2)))
   const [knee,ankle]=solve(hip,target,thigh,shin,-1)
   legs.push({hip,knee,ankle,foot})
   const shoulder=torso(plus(s.shoulder,side<0?s.shoulderSpan+(purchase&&!heavy&&s.id==="54d1"?19:0):0,0))
   const a=len(s.shoulder,s.elbow),b=len(s.elbow,s.wrist)
   let targetHand=turn(plus(s.wrist,shoulder[0]-s.shoulder[0],shoulder[1]-s.shoulder[1]),shoulder,
    walk?side*.41*Math.cos(tau*cycle):.035*breath)
   // The far arm can lift a weapon clear of the face. A second uses the near hand.
   const bought=purchase&&(heavy||side<0||purchase.ids.length>1)
   const raised=bought&&side<0&&!heavy
   if(heavy){
    targetHand=plus(shoulder,(a+b)*.68,(a+b)*(.67-.25*lift))
   }else if(bought){
    const reach=a+b
    targetHand=plus(shoulder,reach*(raised ? .94 : .72),reach*(raised ? .35-1.29*lift : .58))
   }else if(work)targetHand=side>0?[270+15*hit,194+57*hit]:[319,272]
   else if(crate)targetHand=plus(shoulder,side>0?60:68,side>0?56:48)
   else if(carry&&(side>0||dual))targetHand=plus(shoulder,side>0?69:64,side>0?31:9)
   const [elbow,wrist]=solve(shoulder,targetHand,a,b,1)
   const held=carry&&(side>0||dual)
   const hand=heavy ? -.16 : bought ? (raised ? -.18-1.09*lift : .39) : work ? (side>0 ? -1.08*(1-hit) : 0) :
    crate ? -.15 : held ? (side>0 ? .47 : .26) :
    angle(elbow,wrist)-angle(s.elbow,s.wrist)+.09*Math.sin(cycle*tau)*side
   arms.push({shoulder,elbow,wrist,hand})
  }
  const focus=look||(purchase?plus(arms[1].wrist,20,-16-36*lift):null)||(work?[375,272]:crate?plus(arms[0].wrist,48,-48):
   carry?plus(arms[0].wrist,64,0):inspect?plus(neck,s.w*.55,s.h*.15):plus(neck,s.w,-s.h*.08))
  // The worker shares the smith atlas but keeps the gentler head motion.
  const smith=s.id===1&&!employee
  const pitch=Math.max(-.55,Math.min(smith?1.15:1.12,angle(neck,focus)))
  const side=Math.max(-.24,Math.min(.39,(focus[0]-neck[0])/s.w*.82-.17))
  const face=track(actor,time,pitch,side)
  const aim=face.nod
  const neckAngle=(smith ? .32 : .17)*aim+.025*breath-.03*sway
  const headBase=turn(neck,plus(neck,0,10*size),neckAngle)
  const head=smith
   ? .42*lean+.47*aim+.022*breath+.034*Math.sin(cycle*tau)
   : lean+Math.max(-.13,Math.min(.16,.29*aim-.48*lean))+.015*breath+.022*Math.sin(cycle*tau)
  const gain=smith ? 1.22 : 1
  const eyes=s.eyes.map(([x,y,w,h])=>[x,y,w,smith ? .26+(face.side-.26)*gain : face.side,
   Math.max(-.45,Math.min(.45,(face.pitch-head)*.84*gain)),h])
  return {pelvis,neck,headBase,neckAngle,eyes,open:face.open,legs,arms,lean,head,hit}
 }
 function prepare(s,art){
  const parts={}
  for(const key of ['head','torso','thigh','shin','boot','arm','sleeve','palm']){
   const c=document.createElement('canvas');c.width=s.w;c.height=s.h
   const ctx=c.getContext('2d')
   if(key==='thigh'||key==='shin'){
    const cut=s.knee[1]
    ctx.beginPath()
    if(key==='thigh')ctx.rect(0,0,s.w,cut+6)
    else ctx.rect(0,cut-6,s.w,s.h)
    ctx.clip()
    ctx.clip(new Path2D(s.leg))
   }else ctx.clip(new Path2D(s[key==='palm'?'sleeve':key]))
   if(s.id===1)ctx.drawImage(art[1],960,1440,160,160,0,0,480,480)
   else if(s===linen){
    if(key==='head')ctx.drawImage(art.human,9,3,177,260)
    else if(key==='thigh'||key==='shin'||key==='boot')ctx.drawImage(art.human,13,-13,177,277)
    else ctx.drawImage(art.human,9,0,177,283)
   }else ctx.drawImage(art[s.id],0,0)
   if(key==='palm'||key==='sleeve'){
    ctx.globalCompositeOperation=key==='palm'?'destination-in':'destination-out'
    ctx.beginPath();ctx.arc(...s.wrist,key==='palm'?s.palm+2:s.palm-3,0,tau);ctx.fill()
   }
   parts[key]=c
  }
  parts.eyes=s.eyes.map(eye=>eyeTexture(parts.head,eye))
  layers.set(s,parts)
  return parts
 }
 function draw(g,art,index,opt){
  const s=skins[index]
  const parts=index===3&&art.human?humanParts(art,opt.gear??0):layers.get(s)||prepare(s,art)
  const p=pose(s,{...opt,dual:opt.items?.length>1})
  const scale=opt.employee ? .30 : s.scale
  g.scale(scale,scale);g.translate(-s.center,-s.floor)
  function part(key,origin,to,rotation){
   g.save();g.translate(...to);g.rotate(rotation);g.drawImage(parts[key],-origin[0],-origin[1]);g.restore()
  }
  function bone(key,a,b,start,end){part(key,a,start,angle(start,end)-angle(a,b))}
  function leg({hip,knee,ankle,foot}){
   const human=index===3,metal=(opt.gear&6)===6
   g.save()

   if(human){
    // Join all three pivots under the painted sections, including at full flexion.
    g.save();g.lineJoin=g.lineCap='round'
    for(const [width,color] of [[32,'#321e1b'],[28,metal?'#56505a':'#48302a']]){
     g.strokeStyle=color;g.lineWidth=width;g.beginPath()
     g.moveTo(hip[0],hip[1]-11);g.lineTo(...knee);g.lineTo(...ankle);g.stroke()
    }
    g.restore()
   }
   // Overlap the hidden upper leg under the apron during wide steps.
   g.save();g.lineCap='round';g.strokeStyle=['#59301b','#462418','#48291c','#514855'][index]
   g.lineWidth=[32,30,24,26][index];if(human&&!metal)g.strokeStyle='#4e342e';g.beginPath()
   g.moveTo(hip[0],Math.min(hip[1],p.pelvis[1])-s.h*.035)
   g.lineTo(...knee);g.stroke();g.restore()
   bone('thigh',s.hip,s.knee,hip,knee)
   // Rounded ankle overlap closes the seam when the shin and sole diverge.
   g.save();g.translate(...ankle);g.rotate(foot)
   g.fillStyle=['#61361c','#482518','#542e1a','#645f69'][index]
   g.beginPath();g.ellipse(0,-3,[17,16,12,15][index],s.h*.027,0,0,tau);g.fill()
   g.restore()
   bone('shin',s.knee,s.ankle,knee,ankle)
   if(human){
    g.save();g.translate(...knee);g.beginPath();g.arc(0,0,15,0,tau);g.clip()
    g.drawImage(metal?art['54d9']:art.human,...(metal?[88,199,32,32]:[148,400,60,58]),-16,-16,32,32)
    g.restore()
   }
   if(human&&(opt.gear&4)){
    // Low greave on its own, articulated thigh and knee when paired with the chest.
    g.save();g.translate(...ankle);g.rotate(angle(knee,ankle)-angle(s.knee,s.ankle))
    g.beginPath();g.roundRect(-16,-17,32,20,6);g.clip()
    g.drawImage(art['54d9'],87,225,32,20,-16,-17,32,20);g.restore()
   }
   part('boot',s.ankle,ankle,foot)
   g.restore()
  }
  function arm({shoulder,elbow,wrist,hand}){
   bone('arm',s.shoulder,s.elbow,shoulder,elbow)
   bone('sleeve',s.elbow,s.wrist,elbow,wrist)
   if(parts.couters){
    g.save();g.translate(...elbow);g.beginPath();g.ellipse(0,0,18,14,-.2,0,tau);g.clip()
    g.drawImage(art['54d9'],49,134,38,26,-19,-13,38,26);g.restore()
   }
   part('palm',s.wrist,wrist,hand)
  }
  leg(p.legs[1]);leg(p.legs[0])
  arm(p.arms[1])
  if(index===0){
   g.save();g.translate(...p.neck);g.rotate(p.lean)
   g.fillStyle='#492414';g.beginPath();g.roundRect(-33,44,49,88,10);g.fill()
   g.fillStyle='#713c20';g.fillRect(-30,60,25,63);g.restore()
  }
  if(index===2){
   g.save();g.translate(...p.neck);g.rotate(p.lean)
   g.beginPath();g.rect(-38,-14,58,26);g.clip()
   g.drawImage(parts.torso,-s.neck[0],-s.neck[1]-6);g.restore()
  }
  if(index===3&&art.human){
   g.save();g.translate(...p.neck);g.rotate(p.lean)
   g.fillStyle='#753f26';g.beginPath();g.ellipse(15,0,19,13,0,0,tau);g.fill()
   g.fillStyle='#da905a';g.beginPath();g.ellipse(16,0,16,10,0,0,tau);g.fill()
   if(!(opt.gear&2)){
    g.fillStyle='#5a301c';g.beginPath();g.roundRect(-33,65,39,39,10);g.fill()
    g.drawImage(art.human,70,320,38,56,-23,72,26,29)
   }
   g.restore()
  }
  part('torso',s.neck,p.neck,p.lean)
  if(opt.employee){
   g.save();g.translate(...p.neck);g.rotate(p.lean)
   g.fillStyle='#225674';g.fillRect(-34,60,82,16)
   g.fillStyle='#ffce76';g.fillRect(17,60,10,16);g.restore()
  }
  if(index===1||index===2){
   g.save();g.translate(...p.neck);g.rotate(p.lean)
   g.beginPath();g.rect(-s.neck[0],-15,s.neck[0]-10,70);g.clip()
   g.drawImage(parts.head,-s.neck[0],-s.neck[1]);g.restore()
  }
  g.save();g.translate(...p.headBase);g.rotate(p.head);g.translate(-s.neck[0],-s.neck[1])
  g.drawImage(parts.head,0,0)
  parts.eyes.forEach((render,i)=>render(g,p.eyes[i],p.open))
  g.restore()
  if(opt.crate){
   const [x,y]=p.arms[0].wrist
   g.drawImage(art[1],81,2636,30,21,x-12,y-64,90,63)
  }
  if(opt.work){
   const [x,y]=p.arms[0].wrist,[u,v]=p.arms[1].wrist
   g.save();g.translate(x,y);g.rotate(p.arms[0].hand)
   g.fillStyle='#482311';g.fillRect(-8,-7,108,14)
   g.fillStyle='#b77038';g.fillRect(-6,-4,96,6)
   g.fillStyle='#452419';g.fillRect(78,-25,32,47)
   g.fillStyle='#af6233';g.fillRect(82,-21,24,39)
   g.fillStyle='#df9758';g.fillRect(83,-20,22,6);g.restore()
   if(opt.product<3)blank(g,u,v,opt.progress)
   else {g.fillStyle='#562f21';g.fillRect(u+12,v-5,76,11)
   g.fillStyle='#ffbf79';g.fillRect(u+25,v-3,62,6)}
  }
  if(opt.purchase){
   const {ids,armor}=opt.purchase
   if(armor){
    const [x,y]=p.arms[0].wrist,[u,v]=p.arms[1].wrist
    const width=Math.max(70,u-x+31)
    ids.forEach((id,i)=>g.drawImage(id===4?art.armor:art[metalIcons[id-5]],x-10+10*i,(y+v)/2-width+9-7*i,width,width))
    part('palm',s.wrist,[u,v],p.arms[1].hand)
   }else{
    ids.forEach((id,i)=>{
     const arm=p.arms[1-i],spear=id===3,w=spear?152:105+id*11,h=spear?w/5:w*56/144
     g.save();g.translate(...arm.wrist);g.rotate(arm.hand)
     g.drawImage(spear?art.spear:art[2],-w*(spear ? .39 : .16),-h/2,w,h)
     g.restore()
     if(!i)part('palm',s.wrist,arm.wrist,arm.hand)
    })
   }
  }
  arm(p.arms[0])
  for(const item of opt.items||[]){
   const far=opt.items.length>1&&item.hand===1
   g.save();grip(g,p.arms[far?1:0],item.image,item.it.id);g.restore()
  }
  return p
 }
 return {draw,pose,skins,solve,travel,advance,state,stage}
})()
