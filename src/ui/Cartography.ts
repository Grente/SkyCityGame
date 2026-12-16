import {PI, cos, sin, abs, hypot, smooth, clamp, terrain, streams, random, type World} from '../world/World'
import {aqueductSpans,outerRadius} from '../buildings/Waterworks'
import {galleries} from '../buildings/Terraces'
import {courts,pools} from '../world/Courts'

const size=1536, span=530, tau=PI*2
type Ink=string|CanvasGradient
type XY=[number,number]

/** Sample the island's elevation once. Oblique lighting, height tints and fine
 * contours share the same relief so that the three valleys line up with the rivers. */
function relief() {
  const n=480,step=span/n
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=n
  const ctx=canvas.getContext('2d')!
  const image=ctx.createImageData(n,n),data=image.data
  const heights=new Float32Array(n*n),rnd=random(921)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*step,z=(j+.5-n/2)*step
    if(x*x+z*z<250**2)heights[i+j*n]=terrain(x,z)
  }
  for(let j=2;j<n-2;j++)for(let i=2;i<n-2;i++){
    const k=i+j*n, h=heights[k]
    const dx=heights[k+2]-heights[k-2],dy=heights[k+2*n]-heights[k-2*n]
    const slope=clamp(.5+(dx+dy)*.073)-.5
    const contour=Math.abs(h/4.5-Math.round(h/4.5))
    const line=smooth(.084,0,contour)*smooth(.3,1.6,abs(dx)+abs(dy))
    const meadow=sin(i*.081+j*.047)+.7*cos(i*.036-j*.11)+.45*cos(j*.35+i*.16)
    const light=slope*93+meadow*11+(rnd()-.5)*15-33*line
    const high=smooth(9,30,h),bank=smooth(6,1,h)
    data[4*k]=160+light*1.27+38*high-23*bank
    data[4*k+1]=183+light*.82-13*high-6*bank
    data[4*k+2]=111+light*.46-5*high+16*bank
    data[4*k+3]=255
  }
  ctx.putImageData(image,0,0)
  return canvas
}

/** A north-up chart. Keep all drawing commands in world x,z, including shadows
 * and line widths, so overlays can use the same [-265,265] extent at any zoom. */
export function drawIslandMap(w:World):HTMLCanvasElement {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=size
  const g=canvas.getContext('2d')!,rnd=random(68212)
  g.translate(size/2,size/2)
  g.scale(size/span,size/span)
  g.lineJoin=g.lineCap='round'
  const ivory='#fff4c8',gold='#e1b767',ink='#395952',shade='#173e3e62'

  function gradient(x:number,z:number,r:number,...colors:string[]){
    const c=g.createRadialGradient(x,z,0,x,z,r)
    colors.forEach((color,i)=>c.addColorStop(i/(colors.length-1),color))
    return c
  }
  function paint(p:Path2D,fill:Ink|null,edge?:Ink,width=.45){
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke(p)}
  }
  function disk(x:number,z:number,r:number,c:Ink,edge?:Ink,width=.45,ratio=1){
    const p=new Path2D()
    p.ellipse(x,z,r,r*ratio,0,0,tau)
    paint(p,c,edge,width)
  }
  function line(x:number,z:number,u:number,v:number,c:Ink,width:number){
    const p=new Path2D()
    p.moveTo(x,z);p.lineTo(u,v)
    paint(p,null,c,width)
  }
  function polar(x:number,z:number,r:number,a:number):XY{return [x+r*cos(a),z+r*sin(a)]}
  function loop(steps:number,point:(a:number)=>XY){
    const p=new Path2D()
    for(let i=0;i<steps;i++)p.lineTo(...point(tau*i/steps))
    p.closePath()
    return p
  }
  function coast(d=0){
    return loop(580,a=>polar(0,0,w.radius(a)+d,a))
  }
  const rim=coast()

  // Cloud sea, concentric soundings and the exposed strata of the floating island.
  g.fillStyle=gradient(-16,-30,386,'#84d0c4','#418f9b','#133f59')
  g.fillRect(-265,-265,span,span)
  for(let i=0;i<57;i++){
    const a=rnd()*tau,[x,z]=polar(0,0,236+rnd()*110,a)
    const r=18+rnd()*35
    for(let k=0;k<10;k++){
      const l=r*(.24+.55*rnd()),u=x+r*(rnd()-.5)*2,v=z-rnd()*r*.37
      g.save();g.translate(u,v);g.scale(1,.62)
      disk(0,0,l,gradient(0,0,l,'#fffbdf55','#dcefe83e','#a1d5d300'))
      g.restore()
    }
    line(x-r,z+5,x+r,z+5,'#fff8ce2c',.45)
  }
  for(let i=0;i<500;i++){
    const [x,z]=polar(0,0,215+rnd()*147,tau*rnd())
    line(x,z,x+1+rnd()*9,z,'#f1f9e540',.35+rnd()*.5)
  }
  for(const offset of [5,10,18,32]){
    g.setLineDash(offset>=18?[2,2.5]:[])
    paint(coast(offset),null,'#fce9ae66',.46)
  }
  g.setLineDash([])
  g.save()
  g.translate(3,12)
  paint(rim,'#16394e82','#102d4138',5)
  g.restore()
  for(let i=0;i<440;i++){
    const a=tau*i/440,b=tau*(i+1)/440
    const [x,z]=polar(0,0,w.radius(a),a),[u,v]=polar(0,0,w.radius(b),b)
    const dz=6+rnd()*6+sin(a*13)*2
    const p=new Path2D()
    p.moveTo(x,z);p.lineTo(u,v);p.lineTo(u+1,v+dz);p.lineTo(x+2,z+dz+2);p.closePath()
    paint(p,['#475954','#666453','#856f53','#435852','#334d50'][Math.floor(rnd()*5)])
  }
  paint(rim,'#5f8b5d','#243e40',3)
  g.save()
  g.clip(rim)
  g.drawImage(relief(),-265,-265,span,span)
  for(let i=0;i<6300;i++){
    const [x,z]=polar(0,0,235*Math.sqrt(rnd()),rnd()*tau)
    const d=.21+rnd()**3*1.65
    line(x,z,x+.7*d,z-d,i%3?'#4166483c':'#fff2ae77',.26+.39*rnd())
  }
  // Short inward strokes echo the engraved embankments on a hand-coloured chart.
  for(let i=0;i<890;i++){
    const a=tau*i/890,r=w.radius(a)
    line(...polar(0,0,r,a),...polar(0,0,r-1-rnd()**2*6,a+.004),'#394e4777',.38)
  }
  g.restore()
  paint(rim,null,ivory,1.24)
  paint(coast(-1.6),null,'#6d643ecc',.4)

  // Build banks before painting any water, so the river mouths have no seams.
  const lake=loop(240,a=>polar(0,76,(35-1.6*sin(5*a)-.65*sin(11*a))/hypot(.673*cos(a),sin(a)),a))
  const courses=streams.map(s=>{
    const p=new Path2D()
    for(let i=0;i<=120;i++){
      const [x,z]=s.point(i/120)
      p.lineTo(x,z)
    }
    return p
  })
  for(const [extra,color] of [[4.4,'#355c4d'],[2.6,'#efdea4'],[1.2,'#a4e4d3'],[0,'#408f9c']] as const){
    paint(lake,color,color,extra||.1)
    courses.forEach((path,i)=>paint(path,null,color,streams[i].width+extra))
  }
  for(const [i,s] of streams.entries()){
    paint(courses[i],null,'#2e7d9662',s.width*.52)
    for(let j=0;j<66;j++){
      const [x,z]=s.point(.04+.94*rnd())
      line(x,z,x+1+rnd()*2,z,'#dbfcf39e',.24+rnd()*.39)
    }
    const fade=g.createLinearGradient(s.x,s.z,s.x+26*s.ux,s.z+26*s.uz)
    fade.addColorStop(0,'#58acb6')
    fade.addColorStop(.45,'#bcece5c6')
    fade.addColorStop(1,'#ffffff00')
    line(s.x,s.z,s.x+27*s.ux,s.z+27*s.uz,fade,s.width)
    for(let k=0;k<19;k++){
      const t=(rnd()-.5)*s.width,u=s.x-t*s.uz,v=s.z+t*s.ux,d=2+rnd()*21
      line(u,v,u+d*s.ux,v+d*s.uz,'#fcffefa1',rnd()*.74+.19)
    }
  }
  paint(lake,gradient(-7,70,54,'#236b91','#3d96ac','#56a8af'))
  g.save();g.clip(lake)
  for(let i=0;i<145;i++){
    const x=rnd()*107-54,z=rnd()*69+42
    line(x,z,x+1+5*rnd(),z,i%4?'#d9fff386':'#e4fff9e1',.24+rnd()*.53)
  }
  g.restore()

  // Grove footprints use the registered sapling trunks. Crown size follows stem height.
  function foliage(x:number,z:number,r:number,large=false){
    const phase=rnd()*tau
    const p=loop(large?64:26,a=>polar(x,z,r*(.94+.083*cos(a*5+phase)+.073*sin(9*a+phase)+.033*cos(16*a)),a))
    const c=gradient(x-r*.48,z-r*.58,r*1.7,rnd()<.4?'#d3da78':'#accd7c',large?'#49935f':'#619557','#236254')
    paint(p,c,large?'#2e644c':'#385f42',large?.8:.48)
    for(let k=0;k<(large?61:6);k++){
      const [u,v]=polar(x-r*.12,z-r*.16,r*.78*Math.sqrt(rnd()),tau*rnd())
      const leaf=tau*rnd()
      line(u,v,u+r*.11*cos(leaf),v+r*.11*sin(leaf),k%4?'#e5e78b97':'#24584378',r*(.024+rnd()*.05))
    }
  }
  for(const o of w.obstacles){
    if(o.r<=0||abs((o.top-o.bottom-1)*.045/.7-o.r)>.0001)continue
    const r=o.r*6.8
    disk(o.x+r*.35,o.z+r*.62,r*1.06,shade)
    foliage(o.x,o.z,r)
  }

  // Draw the sunken gardens from the same dimensions used for terrain and water.
  for(const {x,z,rx,rz} of courts){
    const garden=new Path2D()
    garden.rect(x-rx+1.5,z-rz+1.5,rx*2-3,rz*2-3)
    paint(garden,'#7aa95e',ivory,2.8)
    if(rx>20){
      line(x-rx,z,x+rx,z,ivory,2.3)
      line(x,z-rz,x,z+rz,ivory,2.3)
    }
  }
  for(const {x,z,r,rz,arc} of pools){
    const pool=new Path2D()
    if(rz)pool.rect(x-r,z-rz,2*r,2*rz)
    else pool.arc(x,z,r,0,tau)
    paint(pool,'#398091',ink,3.8)
    paint(pool,gradient(x-r*.42,z-r*.36,r*1.42,'#7dd0be','#438a98','#195378'),ivory,1.85)
    line(x-r*.52,z-2,x+.07*r,z-2,'#fff5ca',.8)
    line(x+.08*r,z,x+.45*r,z,'#d5feee',.62)
    if(arc!==undefined)for(let i=0;i<=7;i++)disk(...polar(x,z,r+2.5,arc+PI/2-i*PI/7),1.35,ivory,ink,.53)
  }

  // Abbreviate the canopy to keep the north gate and the terraces legible.
  for(let i=0;i<27;i++){
    const a=i*2.4,f=Math.sqrt(i/27)
    foliage(122+39*f*cos(a),1+32*f*sin(a),10+rnd()*9,true)
  }
  const crown=loop(240,a=>{
    const r=1+.1*sin(7*a)+.053*cos(17*a)
    return [92*r*cos(a),-110+51*r*sin(a)]
  })
  paint(crown,'#2a6450','#254b45',2.1)
  for(let i=0;i<47;i++){
    const t=tau*i/47
    foliage(79*cos(t)*(1+.1*sin(7*t)),-111+43*sin(t),13+7*rnd(),true)
  }
  for(let i=0;i<21;i++){
    const t=i*2.4,f=Math.sqrt(i/21)
    foliage(67*cos(t)*f,-122+33*sin(t)*f,14+rnd()*11,true)
  }
  const trunk=new Path2D('M-22 -79 Q-6 -84 -6 -93 Q-6 -102 -28 -111 Q-14 -110 -4 -101 Q-8 -114 -18 -121 Q-4 -117 1 -105 Q7 -119 22 -125 Q10 -116 6 -103 Q22 -113 36 -111 Q8 -103 7 -93 Q6 -84 23 -78 Q11 -79 7 -82 L13 -72 Q0 -81 -12 -72 L-8 -81 Q-12 -78 -22 -79 Z')
  paint(trunk,gradient(-7,-98,25,'#efca89','#ae834d','#6e5838'),'#4c5237',1.26)
  for(const s of [-1,1]){
    const p=new Path2D()
    p.moveTo(s*9,-78);p.quadraticCurveTo(s*1,-84,s*3,-97)
    p.quadraticCurveTo(s*7,-111,s*12,-116)
    paint(p,null,'#624830',.86)
    foliage(s*27,-113,10,true)
  }
  foliage(1,-121,12,true)

  // Roads, bridge abutments and outer aqueduct.
  function route(p:Path2D,width:number){
    paint(p,null,'#2b483f9e',width+3.6)
    paint(p,null,ink,width+1.6)
    paint(p,null,ivory,width)
    paint(p,null,'#b48c53',width-2.1)
    paint(p,null,'#f6e9be',width-3.4)
  }
  for(const {points} of galleries)for(const side of [-1,1]){
    const deck=new Path2D()
    for(const [x,z] of points)deck.lineTo(x*side,z)
    route(deck,7.4)
    for(const [x,z] of points)disk(x*side,z,3.9,'#4d8271',ivory,1.1)
  }
  for(const {start:a,end:b,r,count:n,breaches} of aqueductSpans){
    // Compress only the offshore masonry into the chart margin.
    const edge=Math.min(outerRadius,span/2-7)
    for(let i=0;i<n;i++){
      if(breaches.includes(i))continue
      const outer=new Path2D()
      for(const j of [i,i+1]){
        const t=a+(b-a)*j/n,point=polar(0,0,edge,t)
        line(...polar(0,0,r,t),...point,'#d9bf8d',2.4)
        outer.lineTo(...point)
      }
      route(outer,5.4)
    }
    const p=new Path2D()
    for(let i=0;i<=n;i++)p.lineTo(...polar(0,0,r,a+(b-a)*i/n))
    route(p,7.4)
    paint(p,null,'#6a9d97',3.25)
    for(let i=0;i<=n;i++){
      const [x,z]=polar(0,0,r,a+(b-a)*i/n)
      const wide=i===n||i%4===0
      disk(x,z,wide?5.5:4.5,ivory,ink,.92)
      disk(x,z,wide?3.72:2.87,wide?'#427974':'#b59b6b','#976e3b',.54)
      disk(x-.42,z-.42,1.25,ivory)
    }
  }
  const road=new Path2D(),bridge=new Path2D()
  road.moveTo(0,-76);road.lineTo(0,186)
  bridge.moveTo(0,35);bridge.lineTo(0,117)
  route(road,8.4)
  route(bridge,10.4)
  for(let i=0;i<6;i++)for(const s of [-1,1])disk(s*4.85,35+16.4*i,1.82,ivory,ink,.68)
  for(let z=4;z<187;z+=3.95)line(-2.8,z,2.8,z,'#a67b465f',.36)
  for(const [start,end,width] of [[187,198,8],[198,206,10.8],[206,213.55,2.83]]){
    line(0,start,0,end,ink,width+1.5)
    line(0,start,0,end,'#cc975d',width)
    for(let z=start;z<end;z+=1.8)line(-width/2,z,width/2,z,'#704029',.37)
  }
  for(const s of [-1,1])for(const z of [193,205])disk(s*(z===193?3.64:5),z,1.2,ivory,ink,.5)
  for(const o of w.obstacles){
    if(o.r||o.bounds||abs(o.top-4.35)>.001||o.halfX!==o.halfZ)continue
    disk(o.x+.5,o.z+1,o.halfX+.8,shade)
    disk(o.x,o.z,o.halfX+.31,'#ffeaca',ink,.59)
    disk(o.x,o.z,o.halfX*.55,'#bd8f49')
  }
  line(-6.3,145,6.3,145,ink,3.3)
  line(-6.3,145,6.3,145,gold,2.25)
  line(-5.8,144.6,5.8,144.6,ivory,.66)
  disk(0,145,1.5,ivory,'#967349')
  disk(-15,20,4.9,ivory,ink,.79)
  disk(-15,20,3.5,'#469da3','#a47d42')
  disk(-15,20,1.2,ivory)

  // Ivory masonry courses, copper domes and radial gilded seams.
  function tower(x:number,z:number,r:number,ruin=false,palace=false){
    const n=palace?16:10
    disk(x+r*.22,z+r*.35,1.07*r,shade)
    disk(x,z+r*.12,r,'#967349',ink,.92)
    disk(x,z,r,ivory,'#5c593d',.88)
    for(let i=0;i<n;i++){
      const a=i*tau/n
      line(...polar(x,z,.75*r,a),...polar(x,z,.98*r,a),'#a08b66',.55)
      if(palace)disk(...polar(x,z,.92*r,a),2.11,ivory,'#956e3d',.74)
    }
    const roof=r*.76
    disk(x,z,roof+.56,gold,'#856032',.43)
    if(ruin){
      disk(x,z,roof-.53,'#84955a','#796949')
      for(let j=0;j<3;j++)disk(...polar(x,z,r*.78,j*2.4),r*.17,ivory,ink)
      return
    }
    const color=gradient(x-roof*.46,z-roof*.5,1.6*roof,'#bde2c4','#428682','#1a5055')
    disk(x,z,roof-.4,color,ink,.46)
    for(let i=0;i<n;i++){
      const a=i*tau/n
      line(x-r*.12,z-r*.14,...polar(x,z,roof-.54,a),palace?'#ffe5a0':'#ffe8a58e',palace?.69:.39)
    }
    if(palace){
      disk(x,z,roof*.66,'#2e726f',ivory,.72)
      disk(x,z,roof*.55,color,gold,.71)
      const star=loop(16,a=>polar(x,z,roof*(Math.round(a*8/PI)%2?.22:.59),a))
      paint(star,gold,ivory,.55)
    }
    disk(x-(palace?0:r*.12),z-(palace?0:r*.14),r*.15,ivory,'#9d6934',.5)
  }
  // The tower foundations start ten metres below the terrain and flare to 112%.
  for(const o of w.obstacles){
    if(!o.bounds||o.halfX!==o.halfZ||o.halfX<7||abs(o.bottom-w.ground(o.x,o.z)+10)>.001)continue
    tower(o.x,o.z,o.halfX/1.12,o.top-o.bottom<35)
  }
  tower(0,-24,28,false,true)
  g.resetTransform()
  // A small repeating rag-paper grain keeps the flat washes and inkwork cohesive.
  const grain=document.createElement('canvas')
  grain.width=grain.height=256
  const brush=grain.getContext('2d')!,tile=brush.createImageData(256,256)
  for(let k=0;k<tile.data.length;k+=4){
    const v=rnd()<.47?16:255
    tile.data[k]=tile.data[k+1]=tile.data[k+2]=v
    tile.data[k+3]=rnd()*19
  }
  brush.putImageData(tile,0,0)
  g.fillStyle=g.createPattern(grain,'repeat')!
  g.fillRect(0,0,size,size)
  return canvas
}
