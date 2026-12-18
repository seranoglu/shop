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
 const actorBlock={x:left.x+48,y:target.y,height:80,radius:18}
 const direct=lightAmount(target,left,[target])
 assert(direct>0)
 assert(lightAmount(target,left,[target,actorBlock])<direct*.25)
 actorBlock.y+=64
 assert.equal(lightAmount(target,left,[actorBlock,target]),direct)
 assert.equal(lightAmount(target,right,[]),0)
 assert(lightAmount(target,lightSource(mounts[0],0),[])<direct*.2)
 assert.notEqual(left.power,right.power)
 assert.equal(torchPower(0),torchPower(12))
`)
