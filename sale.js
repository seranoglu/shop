// Purchases are visual receipts only. Inventory and payment change in customers().
const Sale=(()=>{
 const duration=1.25
 const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 function pose(receipt,time){
  const age=time-receipt.at
  const armor=receipt.ids[0]===4
  const lift=smooth(age/.32)*(1-smooth((age-.77)/.42))
  return {ids:receipt.ids,armor,lift}
 }
 // Short inharmonic metal impacts, synthesized once at the device sample rate.
 function coins(samples,rate){
  let seed=47
  for(const [delay,gain,bend] of [[0,.28,1],[.066,.17,1.07]]){
   for(let i=Math.round(delay*rate);i<samples.length;i++){
    const t=i/rate-delay
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const strike=(seed/2147483648-1)*Math.exp(-510*t)
    const a=2*Math.PI*t*bend
    samples[i]+=gain*(strike+.64*Math.sin(3460*a)*Math.exp(-24*t)+
     .37*Math.sin(5387*a)*Math.exp(-39*t)+.44*Math.sin(1840*a)*Math.exp(-19*t))
   }
  }
 }
 let buffer
 function sound(ctx){
  if(ctx?.state!=='running')return
  if(!buffer){
   buffer=ctx.createBuffer(1,Math.ceil(.42*ctx.sampleRate),ctx.sampleRate)
   coins(buffer.getChannelData(0),ctx.sampleRate)
  }
  const source=ctx.createBufferSource()
  source.buffer=buffer;source.connect(ctx.destination);source.start()
 }
 function reward(g,x,y,receipt,time){
  const t=(time-receipt.at)/duration
  if(t<0||t>=1)return
  g.save();g.translate(x,Math.max(0,y-30*smooth(t)))
  g.globalAlpha=smooth(t*10)*(1-smooth((t-.65)/.35))
  g.scale(.85+.15*smooth(t*6),.85+.15*smooth(t*6))
  g.font='bold 22px system-ui';g.textAlign='left';g.textBaseline='middle'
  const amount='+'+receipt.sum
  const left=-(g.measureText(amount).width+25)/2
  g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#542905';g.fillStyle='#ffec87'
  g.strokeText(amount,left+24,0);g.fillText(amount,left+24,0)
  g.translate(left+10,0)
  g.beginPath();g.arc(0,0,10,0,Math.PI*2)
  g.strokeStyle='#703509';g.lineWidth=2.5;g.stroke();g.fillStyle='#ffca32';g.fill()
  g.strokeStyle='#dc810e';g.lineWidth=2;g.beginPath();g.arc(0,0,6,0,Math.PI*2);g.stroke()
  g.fillStyle='#fff5af';g.fillRect(-2,-5,3,8)
  for(let i=0;i<5;i++){
   const a=2.9+i*.78,r=12+t*20,k=3*(1-t)
   const u=r*Math.cos(a),v=r*Math.sin(a)
   g.fillRect(u-k,v-1,2*k,2);g.fillRect(u-1,v-k,2,2*k)
  }
  g.restore()
 }
 return {duration,pose,coins,sound,reward}
})()
