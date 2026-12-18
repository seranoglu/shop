// Run with node rig.test.cjs from the repository root.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const R=vm.runInNewContext(fs.readFileSync('rig.js','utf8')+';Rig')
const length=([x,y],[u,v])=>Math.hypot(x-u,y-v)
function close(a,b){assert.ok(Math.abs(a-b)<1e-5,a+' != '+b)}
for(const s of R.skins){
 for(const mode of ['walk','inspect','idle','work','carry','crate']){
  for(let i=0;i<120;i++){
   const p=R.pose(s,{time:i/60,dist:i,phase:i/120,[mode]:true})
   for(const {hip,knee,ankle} of p.legs){
    close(length(hip,knee),length(s.hip,s.knee))
    close(length(knee,ankle),length(s.knee,s.ankle))
    assert.ok(ankle[1]<=s.ankle[1]+1e-5)
   }
   for(const {shoulder,elbow,wrist} of p.arms){
    close(length(shoulder,elbow),length(s.shoulder,s.elbow))
    close(length(elbow,wrist),length(s.elbow,s.wrist))
   }
  }
 }
}
const strike=R.pose(R.skins[0],{time:0,phase:.69,work:true})
close(strike.hit,1)
close(strike.arms[0].wrist[0],285)
close(strike.arms[0].wrist[1],251)
for(const s of R.skins){
 for(let i=0;i<200;i++){
  const p=i/200
  const {legs,pelvis}=R.pose(s,{walk:true,time:0,dist:p*s.stride})
  const {ankle,foot}=legs[0]
  const h=s.floor-s.ankle[1]
  const dx=foot>0?s.toe:-s.heel
  const bottom=ankle[1]+dx*Math.sin(foot)+h*Math.cos(foot)
  if(p<=.5){
   close(bottom,s.floor)
   close(ankle[0]+dx*Math.cos(foot)-h*Math.sin(foot)+p*s.stride/s.scale,
    pelvis[0]+dx+.25*s.stride/s.scale)
  }else assert.ok(bottom<s.floor)
  if(i===0)close(foot,-s.landing)
  if(i===50)close(foot,0)
  if(i===100)assert.ok(foot>s.push*.7&&foot<=s.push)
  if(s.id!==1&&p>=.08&&p<=.4)close(foot,0)
 }
}
for(const s of R.skins){
 const up=R.pose(s,{time:0,look:[s.w,0]})
 const down=R.pose(s,{time:0,look:[s.w,s.h]})
 assert.ok(up.neckAngle<down.neckAngle)
 assert.ok(up.eyes.every((eye,i)=>eye[4]<down.eyes[i][4]))
 assert.ok(up.head<down.head)
}
const smith=opt=>R.pose(R.skins[0],{time:0,...opt})
const box=smith({crate:true}),single=smith({carry:true}),dual=smith({carry:true,dual:true})
assert.ok(box.lean<dual.lean&&dual.lean<single.lean)
assert.ok(box.arms[0].wrist[1]>single.arms[0].wrist[1]+15)
assert.ok(single.arms[1].wrist[1]>dual.arms[1].wrist[1]+30)
assert.notEqual(box.arms[0].hand,single.arms[0].hand)
assert.deepEqual([0,.25,.5,.75,1].map(R.stage),[0,1,2,3,3])
for(const dt of [1/120,1/60,1/30,.1]){
 const a={walk:true}
 let left=300,peak=0
 for(let i=0;i<6/dt&&left>0;i++){
  const step=R.travel(a,dt,120,left)
  assert.ok(step>=0&&step<=left)
  if(i===0)assert.ok(step<120*dt)
  left-=step
  peak=Math.max(peak,R.advance(a,dt))
 }
 close(left,0)
 assert.ok(peak>=.99)
 a.walk=false
 for(let i=0;i<2/dt;i++)R.advance(a,dt)
 close(R.state(a).sway,0)
}
// Foot spacing and shoulder width must not move the support center.
for(const [i,s] of R.skins.entries()){
 const center=[240,82,80,119][i]
 for(const extra of [0,2]){
  const skin={...s,shoulderSpan:s.shoulderSpan+extra,gait:{...s.gait,stance:s.gait.stance+extra}}
  const p=R.pose(skin,{time:0})
  close(p.pelvis[0],center)
  close((p.legs[0].ankle[0]+p.legs[1].ankle[0])/2,center)
 }
 for(const ids of [[0],[4]])for(let k=0;k<64;k++){
  const p=R.pose(s,{walk:true,time:k/30,dist:k*s.stride/64,purchase:{ids,armor:ids[0]===4,lift:0}})
  close(p.pelvis[0],center)
  for(const leg of p.legs)assert.ok(leg.ankle.every(Number.isFinite))
 }
}
// Eyes respond first. Head follows on later frames. Paused game time freezes both.
for(const s of R.skins){
 const actor={}
 const at=(time,y)=>R.pose(s,{actor,time,look:[s.w,y]})
 const start=at(0,0),first=at(.033,s.h),later=at(.19,s.h)
 assert.ok(first.eyes[0][4]>start.eyes[0][4])
 close(first.neckAngle-start.neckAngle,.025*Math.sin(.033*3.1))
 assert.ok(later.neckAngle>first.neckAngle)
 const blink=R.state(actor).face.blink
 close(at(blink+.07,s.h).open,0)
 close(at(blink+.07,s.h).open,0)
 close(at(blink+.21,s.h).open,1)
 for(let i=0;i<60;i++){
  const step={walk:true,time:i/60,dist:i*s.stride/60}
  assert.deepEqual(R.pose(s,step).legs,R.pose(s,{...step,actor,look:[s.w,0]}).legs)
 }
}
// Preserve the original smith coefficients even though the worker uses the same sheet.
for(let i=0;i<120;i++){
 const s=R.skins[0],time=i/60,dist=s.stride*i/120
 const opts={time,dist,walk:true,look:[400,260]}
 const a=R.pose(s,opts),w=R.pose(s,{...opts,employee:true})
 const aim=Math.atan2(260-a.neck[1],400-a.neck[0])
 const breath=Math.sin(time*3.1+dist*.07)
 close(a.neckAngle,.32*aim+.025*breath-.03)
 close(a.head,.42*a.lean+.47*aim+.022*breath+.034*Math.sin(i*Math.PI/60))
 close(w.neckAngle,.17*aim+.025*breath-.03)
 assert.deepEqual(a.legs,w.legs)
}
console.log('Rig tests passed')
