const hands=[null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, [272, 275, 0.45], [272, 276, 0.448], [272, 274, 0.444], [271, 273, 0.437], [270, 271, 0.427], [269, 269, 0.414], [268, 268, 0.401], [267, 266, 0.386], [266, 266, 0.37], [265, 266, 0.354], [264, 268, 0.339], [263, 269, 0.326], [262, 271, 0.313], [261, 273, 0.303], [260, 274, 0.296], [260, 276, 0.292], [260, 275, 0.29], [260, 274, 0.292], [260, 272, 0.296], [261, 269, 0.303], [262, 267, 0.313], [263, 265, 0.326], [264, 262, 0.339], [265, 260, 0.354], [266, 260, 0.37], [267, 260, 0.386], [268, 262, 0.401], [269, 265, 0.414], [270, 267, 0.427], [271, 269, 0.437], [272, 272, 0.444], [272, 274, 0.448], null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, [266, 271, 0.37], [266, 270, 0.37], [266, 270, 0.37], [266, 270, 0.37], [266, 269, 0.37], [266, 269, 0.37], [266, 269, 0.37], [266, 268, 0.37], [266, 268, 0.37], [266, 268, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 267, 0.37], [266, 268, 0.37], [266, 268, 0.37], [266, 268, 0.37], [266, 269, 0.37], [266, 269, 0.37], [266, 269, 0.37], [266, 270, 0.37], [266, 270, 0.37], [266, 271, 0.37], [266, 271, 0.37], [266, 271, 0.37], [266, 271, 0.37], [266, 271, 0.37], [266, 271, 0.37], [266, 271, 0.37]];function grip(g,n,item,far=false,id=0){
let [x,h,a]=hands[n]
if(far){
 x+=51;h-=29;a=.26
}else a+=.1
g.translate(x-240,h-373);g.rotate(a);if(id===4)g.drawImage(item,-39,-5,79,79);else g.drawImage(item,id===3?-29:-23,-28,134+id*12,56)
g.rotate(-a*.80)
g.lineJoin='round';g.lineCap='round'
function skin(path,color,edge,width){
 const shape=new Path2D(path);g.fillStyle=color;g.fill(shape);g.strokeStyle=edge;g.lineWidth=width;g.stroke(shape)
}
skin('M-17 -8 Q-10 -13 0 -13 Q10 -14 13 -8 L15 2 Q15 10 8 12 L-3 13 Q-12 13 -15 6 L-18 3Z','#ce713e','#401c13',2.4)
skin('M-16 -7 Q-5 -14 6 -11 Q12 -10 13 -4 L12 4 Q4 9 -9 6 L-16 2Z','#eea25b','#eea25b',1)
skin('M2 -10 Q9 -18 14 -13 Q18 -9 14 -4 L9 -1 Q5 0 4 -4','#ffbc72','#65301a',2)
g.lineWidth=1.6;g.strokeStyle='#934526'
for(const i of [-7,-1,5]){
 g.beginPath();g.moveTo(i,5);g.quadraticCurveTo(i+2,8,i+1,11);g.stroke()
}
g.strokeStyle='#ffcc86';g.beginPath();g.moveTo(-10,-6);g.lineTo(-2,-8);g.stroke()
}
// Both arms follow the same carry pose. Mask the swinging arm baked into the walk cycle.
function carryPose(g,sheet,n,dual){
 const [x,h]=hands[n], y=h-373
 g.save()
 if(dual){
  g.save()
  g.lineCap='round'
  for(const [w,c] of [[41,'#361e12'],[32,'#796331'],[22,'#ac9347']]){
   g.lineWidth=w;g.strokeStyle=c;g.beginPath()
   g.moveTo(19,y-60);g.lineTo(46,y-23);g.stroke()
  }
  for(const [w,c] of [[31,'#391d12'],[23,'#cb773f'],[14,'#efaa64']]){
   g.lineWidth=w;g.strokeStyle=c;g.beginPath()
   g.moveTo(46,y-23);g.lineTo(x+51-240,y-29);g.stroke()
  }
  g.restore()
 }
 if(n<64){
  const edge=x-240+18
  g.beginPath();g.moveTo(-240,-373);g.lineTo(240,-373)
  g.lineTo(240,y-67);g.lineTo(edge,y-67);g.lineTo(edge,y+14)
  g.lineTo(edge+9,y+18);g.lineTo(edge+9,y+29);g.lineTo(240,y+29)
  g.lineTo(240,87);g.lineTo(-240,87);g.closePath();g.clip()
 }
 g.drawImage(sheet,n%10*160,Math.floor(n/10)*160,160,160,-240,-373,480,460)
 g.restore()
}
