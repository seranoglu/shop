// Run from repo root with node rack.test.cjs. No browser packages required.
// Sales units sell a fixed set of four products and do not open a menu on tap.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const noop=()=>{},el=new Proxy({classList:{toggle:noop},style:{setProperty:noop}},{get:(a,k)=>a[k]||noop})
const storage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
const scripts=['hand.js','rig.js','sale.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
function launch(){
 const ctx={assert,performance,document:{documentElement:el,querySelectorAll:()=>[],getElementById:()=>el,querySelector:()=>el,addEventListener:noop},Image:class{},navigator:{language:'tr'},localStorage:storage,addEventListener:noop,setTimeout,clearTimeout}
 ctx.window=ctx
 vm.createContext(ctx)
 vm.runInContext(scripts,ctx)
 return code=>vm.runInContext(code,ctx)
}
// New game and every newly built unit use fixed products.
launch()(`
 S=fresh();S.next=1e5;S.m=[30,20,0,12]
 assert.deepEqual(O(1).slots,[0,1,2,3])
 newRack();selectSpot(21);endEdit(true)
 assert.deepEqual(O(7).slots,[0,1,2,3])
 newRack(false,true,true);selectSpot(23);endEdit(true)
 assert.deepEqual(O(8).slots,[5,6,7,8])
 newRack(false,true);selectSpot(29);endEdit(true)
 assert.deepEqual(O(9).slots,[9,4,10,11])
 assert.equal(typeof assign,'undefined')
`)
// Tapping a sales unit opens nothing; tapping the anvil still opens crafting.
launch()(`
 S=fresh();S.next=1e5
 const hero=S.hero.p
 press={x:X(O(1).p),y:Y(O(1).p),i:1,w:false};canvas.onpointerup({})
 assert.equal(panel,'')
 assert.equal(manual,null)
 press={x:X(O(0).p),y:Y(O(0).p),i:0,w:false};canvas.onpointerup({})
 assert.equal(panel,'forge')
`)
// Crafted swords and spears go to their own slot without any assignment.
launch()(`
 S=fresh();S.next=1e5;S.m=[30,20,0,0];S.xp=12
 add(0);add(3)
 for(let n=0;n<4000&&(S.jobs.length||S.output.length||S.delivery);n++)tick(.05)
 const r=O(1)
 assert.equal(r.items[0]?.id,0)
 assert.equal(r.items[3]?.id,3)
 assert.equal(S.bag.length,0)
`)
// Older saves with player-assigned slots are converted once on load.
launch()(`
 S=fresh()
 S.objects[1].slots=[0,0,-1,1]
 S.objects[1].items=[{id:0,q:1},{id:0,q:2},null,{id:1,q:3}]
 S.objects.push({k:1,p:21,l:0,armorRack:true,ironRack:true,slots:[8,7,6,5],items:[{id:8,q:1},null,{id:6,q:4},null]})
 S.objects.push({k:1,p:23,l:0,armorRack:true,slots:[4,4,-1,-1],leatherSet:true,items:[{id:4,q:1},{id:4,q:1},null,null]})
 S.delivery={source:0,role:'hero',goods:[{it:{id:2,q:1},dest:1,slot:2,hand:0}]}
 save()
`)
launch()(`
 const w=O(1),iron=O(7),hide=O(8)
 assert.deepEqual(w.slots,[0,1,2,3])
 assert.deepEqual(w.items.map(it=>it&&it.id),[0,1,null,null])
 assert.deepEqual(iron.slots,[5,6,7,8])
 assert.deepEqual(iron.items.map(it=>it&&it.id),[null,6,null,8])
 assert.equal(iron.items[1].q,4)
 assert.deepEqual(hide.slots,[9,4,10,11])
 assert.deepEqual(hide.items.map(it=>it&&it.id),[null,4,null,null])
 assert.ok(!('leatherSet' in hide))
 assert.deepEqual(S.bag.map(it=>it.id).sort(),[0,4])
 assert.equal(S.delivery.goods[0].slot,2)
 assert.equal(S.objects.flatMap(o=>o.items||[]).filter(Boolean).length+S.bag.length,7)
`)
console.log('Fixed rack products, tap, delivery and save migration passed')
