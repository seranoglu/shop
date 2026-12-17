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
console.log('Rig tests passed')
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
  if(i===0)assert.ok(foot<-.2)
  if(i===50)close(foot,0)
  if(i===100)assert.ok(foot>.35)
 }
}
