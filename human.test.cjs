// Run from repo root with node human.test.cjs. No browser packages required.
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
for(const id of [5,6,7,8]){
 const run=launch()
 run(`
 S=fresh();S.next=1e5;S.m[0]=12
 S.objects.push({k:4,l:0,p:43},{k:1,l:0,armorRack:true,ironRack:true,p:21,slots:[5,6,7,8],items:[null,null,null,null]})
 const rack=S.objects.at(-1)
 assert.ok(!accepts(O(1),${id}))
 assert.ok(accepts(rack,${id}))
 assert.ok(!accepts(rack,4))
 add(${id})
 for(let n=0;n<1400&&!rack.items[${id}-5];n++)tick(.05)
 assert.equal(rack.items[${id}-5]?.id,${id})
 assert.equal(physical(0),12-cost[${id}])
 assert.equal(S.armorXP,1)
 assert.equal(S.xp,0)
 Math.random=()=>0
 S.next=S.t;customers(.01)
 const human=S.vis[0]
 assert.equal(human.type,2)
 assert.equal(human.gear,0)
 for(let n=0;n<600&&!human.receipt;n++)tick(.05)
 assert.deepEqual(human.receipt.ids,[${id}])
 assert.equal(human.gear,0)
 assert.equal(S.sold[${id}],1)
 save()
 `)
 const reload=launch()
 reload(`
 const h=S.vis[0],gold=S.gold
 for(let i=0;i<26;i++)tick(.05)
 assert.equal(h.gear,1<<(${id}-5))
 assert.equal(h.receipt,undefined)
 assert.equal(S.gold,gold)
 assert.equal(S.sold[${id}],1)
 `)
}
console.log('Four recipes, rack deliveries, sales, equipping and reload passed')
launch()(`
 S=fresh()
 assert.equal(products.length,12)
 assert.equal(S.sold.length,12)
 S.m[1]=10
 newRack(false,true,true)
 assert.deepEqual(edit.o.slots,[5,6,7,8])
 const r=edit.o
 assert.ok(!accepts(r,4)&&!accepts(r,0))
 assert.ok(!accepts({k:1,l:0,armorRack:true},5))
 for(let id=5;id<=8;id++){
  r.items[id-5]={id,q:1}
  Math.random=()=>.99
  assert.equal(initialGear(r),15-equipmentBit(id))
  r.items[id-5]=null
 }
 S.vis=[{p:91,type:2,dir:1,gear:3,leave:true,receipt:{at:0,ids:[7,8]}}]
 S.t=2;S.next=999;customers(.01)
 assert.equal(S.vis[0].gear,15)
 lang='en'
 for(let id=5;id<=8;id++)assert.ok(tr(products[id]).startsWith('Iron '))
`)
const build=launch()
build(`
 S=fresh()
 lang='tr'
 openP('build')
 assert.ok(locked())
 assert.ok(buildMenu().includes('Demir zırh standı'))
 assert.ok(buildMenu().includes('disabled'))
 S.m[1]=8
 newRack(true);endEdit(false)
 assert.equal(available(1),8)
 newRack(true);selectSpot(43);assert.ok(edit.valid[43]);endEdit(true)
 assert.equal(available(1),4)
 assert.equal(armIndex(),7)
 newRack(true);assert.equal(edit,null)
 lang='en';assert.ok(buildMenu().includes('Iron armor stand'))
 newRack(false,true,true);selectSpot(21);assert.ok(edit.valid[21]);endEdit(true)
 assert.equal(available(1),0)
 assert.ok(standardStand(O(8)))
 assert.deepEqual(O(8).slots,[5,6,7,8])
 S.next=1e4;S.m[0]=12
 for(const id of [5,6,7,8]){
  add(id)
  for(let i=0;i<1400&&!O(8).items[id-5];i++)tick(.05)
  assert.equal(O(8).items[id-5].id,id)
 }
 assert.equal(physical(0),0)
 save()
`)
launch()('assert.ok(standardStand(O(8)));assert.equal(armIndex(),7);assert.equal(S.armorXP,4)')
console.log('Build, cancel, placement, stock, and reload passed')
