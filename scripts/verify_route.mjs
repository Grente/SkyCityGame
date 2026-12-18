// Run with node scripts/verify_route.mjs. Follow only the displayed direction
// from spawn. No map travel, flight, jumping or scripted obstacle avoidance.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {createWorld}=require('../src/world/World.ts')
const {buildIsland}=require('../src/world/Island.ts')
const {buildCity}=require('../src/buildings/City.ts')
const {buildWater}=require('../src/world/Water.ts')
const {buildGuardian}=require('../src/characters/Guardian.ts')
const {buildGarden}=require('../src/nature/Garden.ts')
const {buildSecrets}=require('../src/world/Secrets.ts')
const {Traveler}=require('../src/characters/Traveler.ts')
const {Journey,nextTurn,steps,winds}=require('../src/quest/Journey.ts')
const {buildTrail}=require('../src/quest/Trail.ts')

const camera=new T.PerspectiveCamera(60,16/9,.18,5500)
const {w,ticks}=createWorld(new T.Scene(),camera,1)
buildIsland(w)
const awaken=buildCity(w)
const releaseWater=buildWater(w)
const guardIndex=ticks.length
const guardian=buildGuardian(w)
const animateGuardian=ticks.slice(guardIndex)
buildGarden(w)
buildSecrets(w,()=>{})
const hero=new Traveler(w,camera),journey=new Journey()
const trailIndex=ticks.length
const burst=buildTrail(w,journey)
const animateTrail=ticks.slice(trailIndex)
const lights=w.scene.getObjectByName('Wayfinding lights')

const keys=new Set()
function steer(mode,run,dx,dz){
  keys.clear()
  const angle=Math.atan2(dx,-dz)
  if(mode==='stepped'){
    // Approximate a user dragging the view in 22.5 degree increments.
    const heading=camera.getWorldDirection(new T.Vector3())
    const yaw=Math.round(angle*8/Math.PI)*Math.PI/8
    hero.look((yaw-Math.atan2(heading.x,-heading.z))/.00275,0)
    keys.add('KeyW')
  }else{
    // A fixed north-facing camera. Choose the nearest WASD combination,
    // or apply the touch stick's 9 px axis threshold at two drag lengths.
    const direction=mode==='keys'?Math.round(angle*4/Math.PI)*Math.PI/4:angle
    const distance=run?48:24
    const x=distance*Math.sin(direction),y=-distance*Math.cos(direction)
    if(Math.abs(x)>9)keys.add(x>0?'KeyD':'KeyA')
    if(Math.abs(y)>9)keys.add(y>0?'KeyS':'KeyW')
  }
  if(run)keys.add('ShiftLeft')
}

function follow(mode,run,fps){
  hero.reset()
  guardian.reset()
  journey.restart()
  const p=w.player,prior=p.clone(),dt=1/fps
  const reached=[]
  let still=0
  // Include the optional full walk back from the tree to the south pier.
  const limit=165*fps
  for(let frame=1;frame<=limit;frame++){
    const g=journey.target,turn=nextTurn(p,g)
    steer(mode,run,turn.x-p.x,turn.z-p.z)
    hero.update(dt,keys)
    p.copy(hero.position)
    assert(!hero.flying&&Number.isFinite(p.x+p.y+p.z))
    if(journey.ready(w)){
      if(g.id==='keeper')guardian.offer()
      if(g.id==='heart')awaken()
      burst(g.x,g.z)
      reached.push(g.id==='storm'?'storm-'+g.z:g.id)
      journey.complete()
    }
    // Only the moving guardian affects this route. The remaining world
    // callbacks update scenery and textures unrelated to ground movement.
    for(const tick of animateGuardian)tick(frame*dt,dt)
    for(const tick of animateTrail)tick(frame*dt,dt)
    assert(lights.count<=lights.instanceMatrix.count,'Trail exceeded its instance buffer')
    if(journey.done){
      assert.deepEqual(reached,steps.flatMap(s=>s.id==='storm'?winds.map(z=>'storm-'+z):[s.id]))
      return frame*dt
    }
    if(prior.distanceToSquared(p)>.01){prior.copy(p);still=0}
    else still++
    if(still>fps||frame===limit){
      throw new Error(`${g.id} near (${p.x.toFixed(2)}, ${p.z.toFixed(2)}), heading to (${turn.x}, ${turn.z})`)
    }
  }
}

const failures=[],times=[]
for(const mode of ['keys','stick','stepped']){
  for(const fps of [10,30,60])for(const run of [false,true]){
    const label=`${mode} ${fps}fps ${run?'run':'walk'}`
    try{times.push(follow(mode,run,fps))}
    catch(error){failures.push(label+' — '+error.message)}
  }
}
releaseWater()
assert.equal(failures.length,0,failures.join('\n'))
console.log(`${times.length} complete routes passed at 10, 30 and 60 fps. ${steps.length} goals including ${winds.length} wind gates. ${Math.min(...times).toFixed(1)}–${Math.max(...times).toFixed(1)} seconds of game time.`)
