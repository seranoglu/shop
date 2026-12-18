// Run from repo root with node lighting.test.cjs. No browser packages required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const noop=()=>{},el=new Proxy({style:{setProperty:noop}},{get:(a,k)=>a[k]||noop})
const storage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
const scripts=['hand.js','rig.js','sale.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
function launch(){
 const ctx={assert,performance,document:{documentElement:el,querySelectorAll:()=>[],getElementById:()=>el,querySelector:()=>el,addEventListener:noop},Image:class{},navigator:{language:'tr'},localStorage:storage,addEventListener:noop}
 ctx.window=ctx
 vm.createContext(ctx)
 vm.runInContext(scripts,ctx)
 return code=>vm.runInContext(code,ctx)
}
launch()(`
 S=fresh();S.t=270
 const [left,right]=mounts.map(m=>lightSource(m,1))
 const target={x:left.x+110,y:left.y+36,height:72,radius:24}
 const direct=lightAmount(target,left)
 assert(direct>0)
 assert(lightAmount({...target,x:left.x+55},left)>direct)
 assert.equal(lightAmount(target,right),0)
 assert(lightAmount(target,lightSource(mounts[0],0))<direct*.2)
 assert.equal(typeof castShadow,'undefined')
 assert.notEqual(left.power,right.power)
 assert.equal(torchPower(0),torchPower(12))
`)
launch()(`
 const areas=[],gradients=[]
 g={save:noopForTest,restore:noopForTest,fillRect(...a){areas.push(a)},
  createRadialGradient(...coords){
   const stops=[]
   gradients.push({coords,stops})
   return {addColorStop(d,color){stops.push([d,parseFloat(color.split(',')[3])])}}
  }}
 function noopForTest(){}
 nightTint(0)
 assert.equal(areas.length,0)
 nightTint(1)
 assert.equal(gradients.length,2)
 assert.equal(areas.reduce((total,[x,y,w,h])=>total+w*h,0),540*960)
 for(const {stops} of gradients){
  assert(stops[0][1]<.24)
  assert.equal(stops.at(-1)[1],.53)
  assert(stops.every((s,i)=>!i||s[1]>=stops[i-1][1]))
 }
`)
// Crossing either edge of a torch must never put a character in the tint buffer.
launch()(`
 S=fresh()
 S.objects=[]
 S.worker={p:65}
 S.vis=[{p:66}]
 let paints=0
 const screen=g
 actor=()=>{assert.equal(g,screen);paints++}
 litFixture=()=>assert.fail('Character entered fixture tint pass')
 for(const n of [0,1]){
  for(const x of [81,245,270,295,459,270,81]){
   for(const a of people())Object.assign(a,{x,y:680,walk:true})
   drawScene(n)
  }
 }
 assert.equal(paints,42)
`)
