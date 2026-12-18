// Check the actual parked prop and the tracking shot without starting WebGL.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {createWorld}=require('../src/world/World.ts')
const {buildCity}=require('../src/buildings/City.ts')
const {Traveler}=require('../src/characters/Traveler.ts')
const {buildProps}=require('../src/quest/Props.ts')
const {farewell}=require('../src/quest/Journey.ts')
const {launchDuration,launchView}=require('../src/quest/Launch.ts')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,16/9,.18,5500)
const {w,ticks}=createWorld(scene,camera,1)
buildCity(w)
const before=ticks.length
const props=buildProps(w)
const traveler=new Traveler(w,camera),forward=new Set(['KeyW'])
const {landing}=farewell
let t=0
function tick(dt){
  t+=dt
  for(const update of ticks.slice(before))update(t,dt)
  scene.updateMatrixWorld()
}
function walk(){
  for(let i=0;i<50;i++){
    traveler.update(1/30,forward)
    w.player.copy(traveler.position)
    tick(1/30)
  }
}
props.show(farewell)
assert(traveler.teleport(landing.x,landing.z,farewell.x,farewell.z))
tick(0)
const plane=scene.getObjectByName('Wind swift'),root=plane.parent.parent
const bounds=new T.Box3().setFromObject(plane,true)
const span=bounds.max.x-bounds.min.x
assert(span>11.8&&span<12.2)
assert(Math.abs(bounds.min.y-w.height(farewell.x,farewell.z))<.02)
walk()
assert(w.player.z>194&&w.player.z<bounds.min.z,'Walk should stop just before the tail')
assert(root.visible&&plane.material.opacity>.99,'Approaching the tail hid the glider')
props.finish(farewell)
props.show(undefined,false)
const point=new T.Vector3(),pos=plane.geometry.attributes.position
const frames=Math.round(launchDuration*30)
let minWidth=1,maxWidth=0
for(let j=0;j<frames;j++){
  const f=j/frames
  launchView(w,f)
  tick(j?1/30:0)
  assert(root.visible&&plane.material.opacity>.99)
  for(const aspect of [16/9,390/844,21/9]){
    camera.aspect=aspect
    launchView(w,f)
    camera.updateMatrixWorld()
    const projected=new T.Box3()
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i).applyMatrix4(plane.matrixWorld)
      projected.expandByPoint(point.project(camera))
    }
    for(const axis of ['x','y','z']){
      assert(projected.min[axis]>-1&&projected.max[axis]<1,`Clipped ${axis} at ${aspect} frame ${j}`)
    }
    if(aspect===16/9){
      const width=(projected.max.x-projected.min.x)/2
      minWidth=Math.min(minWidth,width)
      maxWidth=Math.max(maxWidth,width)
    }
  }
}
tick(.1)
assert(!root.visible)
walk()
assert(w.player.z>farewell.z+1,'Departed glider still blocks the pier')
console.log(`Wingspan ${span.toFixed(2)} m, ${frames} frames × 3 aspect ratios. Landscape width ${Math.round(minWidth*100)}–${Math.round(maxWidth*100)}%. Pier clear after launch.`)
props.dispose()
