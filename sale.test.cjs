// Run from repo root with node sale.test.cjs. No browser packages required.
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
for(const ids of [[],[0],[1],[2],[3],[4],[0,3],[4,9],[9,10],[10,11]]){
 const run=launch()
 const before=run(`
 S=fresh()
 const ids=${JSON.stringify(ids)}
 S.sales=10
 Math.random=()=>0
 const r=O(1)
 r.armorRack=ids[0]>=4
 ids.forEach((id,i)=>{r.items[i]={id,q:2};r.slots[i]=id})
 const sum=r.items.reduce((n,it)=>n+(it?price(it):0),0)
 const a={p:16,type:2,shop:1,route:[],target:'1',wait:0,budget:1000,dir:1}
 S.vis=[a]
 let sounds=0
 Sale.sound=()=>sounds++
 const old=S.gold
 customers(.01)
 assert.equal(sounds,Number(ids.length>0))
 assert.equal(S.gold,old+sum)
 assert.equal(S.sales,10+ids.length)
 if(ids.length){
  assert.deepEqual(a.receipt.ids,ids)
  assert.equal(a.receipt.sum,sum)
  for(const s of Rig.skins.slice(1)){
   const pose=t=>Rig.pose(s,{time:t,purchase:Sale.pose(a.receipt,t)})
   const high=pose(.5),low=pose(2)
   assert.ok(high.arms[1].wrist[1]<low.arms[1].wrist[1])
   if(ids[0]===4)assert.ok(high.arms[0].wrist[1]<low.arms[0].wrist[1])
  }
 }else assert.equal(a.receipt,undefined)
 save();S.gold`)
 const reload=launch()
 reload(`
 let sounds=0
 Sale.sound=()=>sounds++
 const a=S.vis[0]
 if(a.receipt){
  S.t=.7;customers(.01);assert.equal(a.p,16)
  assert.ok(!a.walk)
 }
 for(let i=0;i<300&&S.vis.length;i++){S.t+=.05;customers(.05)}
 assert.equal(S.vis.length,0)
 assert.equal(S.gold,${before})
 assert.equal(sounds,0)
 const data=new Float32Array(22050)
 Sale.coins(data,44100)
 const peak=Math.max(...data.map(Math.abs))
 assert.ok(peak>0&&peak<1)`)
}
console.log('Sale, lift, sound, reload and departure passed')
launch()(`
 S=fresh();S.sales=10;Math.random=()=>0
 const r=O(1)
 r.armorRack=true;r.items=[{id:4,q:1},{id:4,q:1},null,null];r.slots=[4,4,-1,-1]
 S.vis=[{p:16,type:1,shop:1,route:[],target:'1',wait:0,budget:200,dir:1}]
 customers(.01)
 assert.deepEqual(S.vis[0].receipt.ids,[4])
 assert.equal(r.items[1].id,4)
`)
