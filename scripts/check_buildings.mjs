// Run with node scripts/check_buildings.mjs. No server or renderer needed.
import {strict as assert} from 'node:assert'
import {require,T} from './geometry_setup.mjs'
const {createWorld}=require('../src/world/World.ts')
const {buildCity}=require('../src/buildings/City.ts')
const {Traveler}=require('../src/characters/Traveler.ts')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,16/9,.18,5500)
const {w}=createWorld(scene,camera,1)
buildCity(w)

function move(x,y,z,key,seconds=1) {
  const hero=new Traveler(w,camera)
  hero.position.set(x,y??w.height(x,z),z)
  hero.flying=y!==null
  const keys=new Set([key,'ShiftLeft'])
  for(let i=0;i<seconds*30;i++)hero.update(1/30,keys)
  return hero.position
}
function between(value,min,max,label) {
  assert(value>=min&&value<=max,`${label} expected ${min}–${max}, got ${value}`)
}

// Walk from spawn to the plinth, then skirt the charged crystal on either side.
between(move(0,null,178,'KeyW',21).z,-27,-25,'Processional route')
for(const x of [-4.5,4.5])assert(move(x,null,-18,'KeyW',2.4).z<-40,'Core bypass')
for(let i=0;i<5;i++) {
  const z=43.2+16.4*i
  const y=move(0,.25,z,'Space').y+1.89
  between(w.height(0,z)-y,1.7,1.9,'Underside of bridge span '+i)
  assert(move(-12,.25,z,'KeyD',.9).x>9,'Clear passage below span '+i)
}
assert(move(-10,.25,67.8,'KeyD').x<-5,'Bridge pier')
between(move(0,9,145,'KeyD').x,4.3,4.9,'Gate column')
between(move(0,6,145,'Space').y,17.45,17.6,'Gate keystone')
between(move(0,7,2,'Space').y,21.6,22,'Hall entrance')
between(move(0,10,-12,'Space').y,26.5,27.4,'Inset vault')
between(move(0,112,-24,'KeyQ').y,91.31,91.33,'Dome finial')
between(move(16,104,-24,'KeyQ').y,70,73,'Dome tiles')
const a=.09+.794/14,r=239*Math.cos(.794/14)
between(move(r*Math.cos(a),-19,r*Math.sin(a),'Space').y,6.9,7.2,'Aqueduct arch')

// Compare the visible stonework with the collision volumes. Bin nearby obstacles
// once so we can check every vertex, including narrow roof details, in a short run.
const bins=new Map()
const key=(x,z)=>Math.floor(x/5)*1000+Math.floor(z/5)
for(const o of w.obstacles){
  for(let i=Math.floor((o.x-o.halfX-1)/5);i<=Math.floor((o.x+o.halfX+1)/5);i++){
    for(let j=Math.floor((o.z-o.halfZ-1)/5);j<=Math.floor((o.z+o.halfZ+1)/5);j++){
      const k=key(i*5,j*5)
      if(!bins.has(k))bins.set(k,[])
      bins.get(k).push(o)
    }
  }
}
function covered(x,y,z) {
  const r=.04
  return bins.get(key(x,z))?.some(o=>{
    if(o.bottom>y+r||o.top<y-r)return false
    const dx=Math.abs(x-o.x),dz=Math.abs(z-o.z)
    if(dx>o.halfX+r||dz>o.halfZ+r)return false
    if(o.r)return Math.hypot(dx,dz)<=r+o.r
    if(!o.bounds)return true
    const span=o.bounds(x,z,r)
    return span&&span[0]<=y+r&&span[1]>=y-r
  })||w.ground(x,z)>y-r
}
let tested=0
scene.traverse(mesh=>{
  if(!mesh.isMesh||!mesh.name||mesh.name.includes('vine leaves'))return
  const {position:p,color:c}=mesh.geometry.attributes
  const tint=new T.Color()
  for(let i=0;i<p.count;i++){
    tint.fromBufferAttribute(c,i)
    if(tint.g>tint.r*1.2&&tint.g>tint.b*1.1)continue // ivy and creeping moss
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(!covered(x,y,z))assert.fail(`Unprotected vertex on ${mesh.name} at ${x}, ${y}, ${z}`)
    tested++
  }
})
assert(tested>100000)
console.log('Building movement checks passed.',tested,'static masonry vertices covered within 4 cm.')
