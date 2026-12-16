// Run with node scripts/verify_teleport.mjs. Uses the live scene builders without a browser.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {createWorld,random}=require('../src/world/World.ts')
const {buildCity}=require('../src/buildings/City.ts')
const {buildIsland}=require('../src/world/Island.ts')
const {buildWater}=require('../src/world/Water.ts')
const {buildGuardian}=require('../src/characters/Guardian.ts')
const {buildGarden}=require('../src/nature/Garden.ts')
const {buildSecrets}=require('../src/world/Secrets.ts')
const {Journey}=require('../src/quest/Journey.ts')
const {pools}=require('../src/world/Courts.ts')
const {Traveler}=require('../src/characters/Traveler.ts')
const camera=new T.PerspectiveCamera(60,16/9,.18,5500)
const {w,points,ticks}=createWorld(new T.Scene(),camera,1)
buildIsland(w)
buildCity(w)
const releaseWater=buildWater(w)
const guardian=buildGuardian(w)
buildGarden(w)
buildSecrets(w,()=>{})
const hero=new Traveler(w,camera)
const p=hero.position

const times=[],idle=new Set()
const directions=new T.Vector3()

// Check world geometry independently of the movement cache. A sphere may
// touch the volume underneath it, but must not penetrate it.
function clear(x,y,z,r){
  assert(!w.solid(x,y,z)&&!w.blocked(x,y,z,r),`Blocked at ${x},${y},${z}`)
  for(const o of w.obstacles){
    if(o.bottom>=y+r||o.top<=y-r)continue
    const dx=Math.abs(x-o.x),dz=Math.abs(z-o.z)
    if(dx>o.halfX+r||dz>o.halfZ+r)continue
    if(o.r&&Math.hypot(dx,dz)>=o.r+r)continue
    if(!o.r&&Math.hypot(Math.max(0,dx-o.halfX),Math.max(0,dz-o.halfZ))>=r)continue
    const span=o.bounds?o.bounds(x,z,r):[o.bottom,o.top]
    assert(!span||span[0]>=y+r-1e-5||span[1]<=y-r+1e-5,`Inside structure at ${x},${y},${z}`)
  }
}

function visit(x,z,lookX,lookZ){
  const first=hero.firstPerson
  const t=performance.now()
  assert(hero.teleport(x,z,lookX,lookZ),`No arrival near ${x},${z}`)
  times.push(performance.now()-t)
  assert.equal(hero.firstPerson,first)
  assert(!hero.flying&&p.equals(w.player))
  assert(w.ground(p.x,p.z)>-500)
  const floor=Math.max(0,w.height(p.x,p.z))
  assert(p.y>=floor-1e-5&&p.y<=floor+.391,`Off floor at ${p.toArray()}`)
  const direction=camera.getWorldDirection(directions).setY(0).normalize()
  const aim=new T.Vector3((lookX??p.x)-p.x,0,(lookZ??p.z)-p.z)
  if(aim.length()<1e-5)aim.set(0,0,-1)
  assert(direction.dot(aim.normalize())>.99999)
  for(let j=0;j<4;j++)clear(p.x,p.y+.36+.39*j,p.z,.36)
  clear(camera.position.x,camera.position.y,camera.position.z,.001)
  for(const u of [-1,1])for(const v of [-1,1]){
    const point=new T.Vector3(u,v,-1).unproject(camera)
    clear(point.x,point.y,point.z,.001)
  }
  const old=p.clone()
  for(let i=0;i<3;i++)hero.update(1/30,idle)
  assert(p.distanceTo(old)<.004,'Residual motion after arrival')
  return Math.hypot(x-p.x,z-p.z)
}

// Every interaction point should be within reach from its map arrival.
const markers=[
  [0,150,0,145],[0,80,0,-24],[1.7,26.5,9,23],[-10,24,-15,20],
  [0,-23,0,-30],[0,-71,0,-90],[-3,170,-5.67,169],[-3,155,-6,153]
]
for(const first of [true,false]){
  if(first!==hero.firstPerson)hero.toggleCamera()
  hero.toggleFlight()
  hero.update(.1,new Set(['ShiftLeft','KeyW','Space']))
  assert.equal(visit(0,178),0)
  for(const {x,z,look} of require('../src/quest/Journey.ts').landmarks){
    assert.equal(visit(x,z,look.x,look.z),0)
    if(pools.some(q=>q.x===look.x&&q.z===look.z)){
      // A safe arrival can still face a column or cypress. Check the view
      // from both camera positions to the centre of the water surface.
      const target=new T.Vector3(look.x,.16,look.z)
      for(let i=1;i<128;i++){
        const v=camera.position.clone().lerp(target,i/128)
        clear(v.x,v.y,v.z,.025)
      }
    }
  }
  for(const {x,z} of pools){
    assert.equal(visit(x,z),0)
    assert.equal(p.y,.14)
  }
  for(const marker of markers){
    assert.equal(visit(...marker),0)
    assert(points.some(q=>Math.hypot(q.x-p.x,q.y-p.y-1.2,q.z-p.z)<q.range))
    if(!first)assert(Math.hypot(camera.position.x-p.x,camera.position.z-p.z)>5)
  }
  // Check the actual mission destinations, including every wind ring. A
  // teleport must land within reach, but never complete a ring on its own.
  const journey=new Journey()
  journey.restart()
  while(!journey.done){
    const {id,landing}=journey.target
    assert.equal(visit(landing.x,landing.z,landing.look.x,landing.look.z),0,id)
    assert.equal(journey.ready(w),id!=='storm',id)
    if(id==='ship'){
      const run=new Set(['KeyW','ShiftLeft'])
      for(let i=0;i<130;i++){
        hero.update(1/30,run)
        w.player.copy(p)
        assert(journey.ready(w),'Lost boarding prompt on the gangway')
      }
      assert(p.z>212&&p.z<213.22&&!hero.flying,'Missed end stop on the boarding ramp')
    }
    journey.complete()
  }
  assert.equal(visit(0,76),0)
  assert.equal(p.y,8.65)
  assert.equal(visit(22,76,0,76),0)
  assert.equal(p.y,.14)
  for(const [x,z] of [[9,23],[0,-30],[0,-90],[-15,20],[-92,-65],[89,-88]]){
    const distance=visit(x,z,x,z)
    assert(distance>0&&distance<20)
  }
}

guardian.offer()
for(let i=0;i<105;i++)for(const tick of ticks)tick(i/30,1/30)
visit(9,23,9,23)

const rng=random(131)
let adjusted=0
for(let i=0;i<360;i++){
  if(i%2===0)hero.toggleCamera()
  if(i%40===0){
    camera.aspect=[16/9,390/844,32/9][(i/40)%3]
    camera.updateProjectionMatrix()
  }
  const a=rng()*2*Math.PI,d=(i%5===0?.9999:Math.sqrt(rng()))*w.radius(a)
  if(visit(d*Math.cos(a),d*Math.sin(a),0,-24)>.01)adjusted++
}

// Outside clicks and a completely inaccessible search area are atomic failures.
hero.toggleFlight()
hero.update(.1,new Set(['Space']))
const old=p.clone(),eye=camera.position.clone(),rotation=camera.quaternion.clone()
w.box(0,-24,90,90,-20,150)
for(const [x,z] of [[NaN,0],[0,Infinity],[w.radius(0)+.001,0],[0,-24]]){
  assert.equal(hero.teleport(x,z),false)
  assert(p.equals(old)&&hero.flying&&eye.equals(camera.position)&&rotation.equals(camera.quaternion))
}
releaseWater()
times.sort((a,b)=>a-b)
console.log(`${times.length} arrivals passed, ${adjusted}/360 random clicks adjusted. Median ${times[Math.floor(times.length*.5)].toFixed(2)} ms, p95 ${times[Math.floor(times.length*.95)].toFixed(2)} ms.`)
