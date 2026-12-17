// Product grip is anchored to the wrist solved by Rig.pose.
function grip(g,[x,h],item,far=false,id=0){
const a=far ? .26 : .47
g.translate(x,h);g.rotate(a);if(id===4)g.drawImage(item,-39,-5,79,79);else g.drawImage(item,id===3?-29:-23,-28,134+id*12,56)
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
