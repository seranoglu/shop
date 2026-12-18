// Run from repo root with node armor.test.cjs. No browser packages required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const noop=()=>{},el=new Proxy({classList:{toggle:noop},style:{setProperty:noop}},{get:(a,k)=>a[k]||noop})
const storage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
const scripts=['hand.js','rig.js','sale.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
function launch(){
 const craft={style:{},classList:{toggle:noop}},ctx={assert,performance,document:{documentElement:el,querySelectorAll:()=>[],getElementById:id=>id==="craft"?craft:el,querySelector:()=>el,addEventListener:noop},Image:class{},navigator:{language:'tr'},localStorage:storage,addEventListener:noop}
 ctx.window=ctx
 vm.createContext(ctx)
 vm.runInContext(scripts,ctx)
 return code=>vm.runInContext(code,ctx)
}
const setup=`
 S=fresh();S.next=1e5;S.m=[18,12,0,12]
 newRack(true)
 assert.equal(edit.valid[39],false)
 assert.equal(edit.valid[87],false)
 assert.equal(edit.valid[88],false)
 selectSpot(43);endEdit(true)
 assert.deepEqual(cells(O(7)),[43,44,51,52])
 assert.ok(!path(91,[52]))
 newRack(false,true);selectSpot(21);endEdit(true)
 assert.deepEqual(O(8).slots,[9,4,10,11])
 O(7).l=2
`
launch()(setup+`
 for(const language of ['en','tr']){
  lang=language
  openP('forge',7)
  for(const page of [0,1,0]){
   changeRecipePage(page)
   const html=$('craft').innerHTML
   assert.equal(html.match(/onclick="add/g).length,4)
   const tabs=html.split('</div>')[0]
   assert.ok(tabs.includes(lang==='en'?'aria-label="Iron"':'aria-label="Demir"'))
   assert.ok(tabs.includes('54d12.webp')&&tabs.includes('leather.svg'))
   assert.ok(!/>(Iron|Leather|Demir|Deri)</.test(tabs))
   assert.ok(tabs.includes('aria-pressed="true" onclick="changeRecipePage('+page+')"'))
   for(const id of armorPages[page])assert.ok(html.includes('add('+id+')'))
  }
  openP('forge',0)
  assert.equal($('craft').innerHTML.match(/onclick="add/g).length,4)
  assert.ok(!$('craft').innerHTML.includes('materialTabs'))
 }
 closeP()
 for(const id of armorPages[1])add(id)
 for(let n=0;n<3200&&!O(8).items.every(Boolean);n++)tick(.05)
 assert.deepEqual(O(8).items.map(it=>it?.id),[9,4,10,11])
 assert.equal(physical(3),4)
 assert.equal(physical(0),18)
 assert.equal(S.armorXP,4)
 assert.ok(S.armorBin[3]>0)
`)
for(const hired of [false,true]){
 launch()(setup+`
 S.m[0]=0;S.bench=[10,4];S.armorBin=[0,0,0,12]
 if(${hired})S.worker={p:92,paid:1,dir:1}
 add(6)
 for(let n=0;n<1500&&!S.armorXP;n++)tick(.05)
 assert.equal(S.armorXP,1)
 assert.equal(physical(0),5)
 S.armorBin[0]+=S.bench[0];S.bench[0]=0
 add(0)
 for(let n=0;n<1500&&!S.xp;n++)tick(.05)
 assert.equal(S.xp,1)
 assert.equal(physical(0),3)
 `)
}
launch()(setup+`
 S.bag=Array.from({length:cap()},()=>({id:0,q:1}))
 O(1).slots.fill(-1)
 add(5);add(6);add(7)
 for(let n=0;n<1800;n++)tick(.05)
 assert.equal(S.armor.length,2)
 assert.equal(S.jobs.length,1)
 assert.ok(!S.jobs[0].run)
 S.bag.pop()
 for(let n=0;n<1000&&S.jobs.length;n++)tick(.05)
 assert.equal(S.armorXP,3)
`)
launch()(`
 S=fresh();S.objects.push({k:4,p:79,l:1})
 S.armor=[{id:4,q:1}];S.jobs=[{id:4,picked:true,time:0}]
 S.next=1e4;save()
`)
launch()(`
 assert.equal(cells(O(7)).length,4)
 assert.equal(new Set(S.objects.flatMap(cells)).size,S.objects.flatMap(cells).length)
 assert.equal(O(7).l,1)
 assert.equal(S.armor[0].id,4)
 for(let n=0;n<800&&!S.armorXP;n++)tick(.05)
 assert.equal(S.armorXP,1)
 assert.equal(physical(3),0)
`)
console.log('2x2 placement, tabs, leather, shared iron, worker, tray and migration passed')
// Save while the worker or smith is carrying leather, then finish the same job.
launch()(setup+`
 S.m=[0,0,0,3];add(4)
 for(let n=0;n<400&&!S.haul?.load;n++)tick(.05)
 assert.equal(S.haul.load[3],3)
 assert.equal(available(3),0)
 save()
`)
launch()(`
 for(let n=0;n<900&&!S.armorXP;n++)tick(.05)
 assert.equal(S.armorXP,1)
 assert.equal(physical(3),0)
`)
launch()(setup+`
 const stand=O(8)
 assert.ok(standardStand(stand))
 assert.deepEqual(standSlots(stand),[9,4,10,11])
 assert.ok(accepts(stand,9)&&!accepts(stand,5))
 lang='tr';assert.ok(buildMenu().includes('Deri zırh standı'))
 lang='en';assert.ok(buildMenu().includes('Leather armor stand'))
 assert.equal(tr('Deri zırh standı'),'Leather armor stand')
 stand.slots=[4,9,11,10]
 assert.ok(!standardStand(stand))
 assert.equal(standSlots(stand).indexOf(stand.slots[0]),1)
`)
