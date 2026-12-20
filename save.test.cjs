// Run from repo root with node save.test.cjs. No browser packages required.
// An unreadable save is kept under a separate key instead of being overwritten.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const noop=()=>{},el=new Proxy({classList:{toggle:noop},style:{setProperty:noop}},{get:(a,k)=>a[k]||noop})
const scripts=['hand.js','rig.js','sale.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
function launch(storage){
 const ctx={assert,performance,document:{documentElement:el,querySelectorAll:()=>[],getElementById:()=>el,querySelector:()=>el,addEventListener:noop},Image:class{},navigator:{language:'tr'},localStorage:storage,addEventListener:noop,setTimeout,clearTimeout}
 ctx.window=ctx
 vm.createContext(ctx)
 vm.runInContext(scripts,ctx)
 return code=>vm.runInContext(code,ctx)
}
const memory=()=>({getItem(k){return k in this.data?this.data[k]:null},setItem(k,v){this.data[k]=String(v)},data:{}})
// Broken JSON: start fresh, keep the original text, report it in the ledger.
for(const raw of ['{"t":12,"gold":','[1,2]','42']){
 const store=memory();store.data['ocak.v2']=raw
 const run=launch(store)
 run(`assert.equal(S.gold,24);assert.equal(stored,true);assert.ok(backup.startsWith('ocak.v2.unreadable.'));save()`)
 const keys=Object.keys(store.data).filter(k=>k.startsWith('ocak.v2.unreadable.'))
 assert.equal(keys.length,1)
 assert.equal(store.data[keys[0]],raw)
 assert.equal(JSON.parse(store.data['ocak.v2']).gold,24)
}
// A readable save loads as before and creates no backup.
{
 const store=memory()
 launch(store)(`S.gold=77;save()`)
 launch(store)(`assert.equal(S.gold,77);assert.equal(backup,'')`)
 assert.equal(Object.keys(store.data).filter(k=>k.includes('unreadable')).length,0)
}
// Storage that refuses access still opens a fresh game and says so.
{
 const store={getItem(){throw new Error('denied')},setItem(){throw new Error('denied')}}
 launch(store)(`assert.equal(stored,false);assert.equal(backup,'');assert.equal(S.gold,24)`)
}
// A save that cannot be backed up is reported as storage failure.
{
 const store=memory();store.data['ocak.v2']='{broken'
 store.setItem=function(k,v){if(k.includes('unreadable'))throw new Error('quota');this.data[k]=String(v)}
 launch(store)(`assert.equal(stored,false);assert.equal(backup,'')`)
}
console.log('Unreadable save backup passed')
