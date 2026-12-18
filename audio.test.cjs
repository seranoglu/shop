// Simulate a blocked touch start, an interruption and both preview sounds.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const noop=()=>{},el=new Proxy({style:{setProperty:noop}},{get:(a,k)=>a[k]||noop})
const storage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
const scripts=['hand.js','rig.js','sale.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
const events={},played=[]
class AudioContext{
 state='suspended'
 sampleRate=44100
 async resume(){if(allowed)this.state='running'}
 async decodeAudioData(){return 'hammer'}
 createBuffer(){return {getChannelData:()=>new Float32Array(20000)}}
 createBufferSource(){return {playbackRate:{},connect:noop,start(){played.push(this.buffer==='hammer'?'hammer':'coins')}}}
}
let allowed=false
const listen=(k,f)=>{const prior=events[k];events[k]=()=>{prior?.();return f()}}
const ctx={performance,AudioContext,document:{documentElement:el,querySelectorAll:()=>[],getElementById:()=>el,querySelector:()=>el,addEventListener:listen},Image:class{},navigator:{language:'tr'},localStorage:storage,addEventListener:listen,fetch:async()=>({arrayBuffer:noop}),setTimeout}
ctx.window=ctx
const run=code=>vm.runInNewContext(code,ctx)
run(scripts)
;(async()=>{
 await events.pointerdown()
 assert.equal(run('audioCtx.state'),'suspended')
 allowed=true
 await events.touchend()
 await run('stop=false;town=false;hitAnvil()')
 run('audioCtx.state="interrupted"')
 events.visibilitychange()
 run('Sale.sound(audioCtx)')
 assert.deepEqual(played,['hammer','coins'])
 await run('stop=true;previewAudio()')
 await new Promise(resolve=>setTimeout(resolve,700))
 assert.deepEqual(played,['hammer','coins','hammer','coins'])
})()
