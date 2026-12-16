import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {createWorld}=require('../src/world/World.ts')
const {buildGuardian}=require('../src/characters/Guardian.ts')

function pose(){
  const {w,ticks}=createWorld(new T.Scene(),new T.PerspectiveCamera(),1)
  const keeper=buildGuardian(w)
  const root=w.scene.children[0]
  const torso=root.children.find(o=>o.isGroup)
  const arm=torso.children.find(o=>o.isGroup&&o.position.x<0)
  const elbow=arm.children.find(o=>o.isGroup)
  const palm=elbow.children.find(o=>o.isGroup)
  const dt=1/60
  let t=0
  function tick(){
    t+=dt
    for(const fn of ticks)fn(t,dt)
    const p=palm.getWorldPosition(new T.Vector3())
    assert(w.blocked(p.x,p.y,p.z,.05),'The arm must carry its collision shape')
    return p
  }
  return {w,keeper,tick,torso}
}

const free=pose()
free.w.player.set(0,4,25)
free.keeper.offer()
let target
const hand=free.tick()
for(let i=1;i<=630;i++){
  const p=free.tick()
  const local=free.torso.worldToLocal(p.clone())
  assert(local.x**2+local.z**2>1.22**2,'Hand intersects chest')
  assert(p.y>4.3,'Hand below garden')
  if(i===212)target=p
}
assert(target.y>hand.y+1.4,'The flower should rise towards the viewer')
assert(free.tick().distanceTo(hand)<.38,'The arm should return to rest')

// Put an invisible observer in the path of the flower, and attempt to repeat
// the gesture during contact. The old fixed arm cylinders missed this case.
const near=pose()
near.w.player.copy(target).y-=1.53
near.keeper.offer()
for(let i=0;i<420;i++){
  if(i===170)near.keeper.offer()
  near.tick()
  const {x,y,z}=near.w.player
  for(let j=0;j<4;j++)assert(!near.w.blocked(x,y+.36+.39*j,z,.36),'Arm moved through viewer')
}
near.w.player.set(0,4,25)
for(let i=0;i<230;i++)near.tick()
assert(near.tick().distanceTo(target)<.23,'The pose resumes when the viewer moves')
console.log('Garden keeper passed: bow, flower, clearance, repeated interaction, resume.')
