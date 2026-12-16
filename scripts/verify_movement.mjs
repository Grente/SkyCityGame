// Run with Node 22.15+ from the project root: node scripts/verify_movement.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import ts from 'typescript'
import * as T from 'three'

// Use the application's actual TypeScript modules, without Vite or WebGL.
registerHooks({
  resolve(name,context,next){
    return next(name.startsWith('.')&&!name.endsWith('.ts')?name+'.ts':name,context)
  },
  load(url,context,next){
    if(!url.endsWith('.ts'))return next(url,context)
    const source=ts.transpileModule(readFileSync(new URL(url),'utf8'),{
      compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}
    }).outputText
    return {format:'module',shortCircuit:true,source}
  }
})
const {Traveler}=await import('../src/characters/Traveler.ts')
const {createWorld}=await import('../src/world/World.ts')
const {buildIsland}=await import('../src/world/Island.ts')
const {buildWater}=await import('../src/world/Water.ts')
const {buildCity}=await import('../src/buildings/City.ts')

const sprint='ShiftLeft',jump='Space'
const forward=['KeyW',sprint],up=[jump,sprint],down=['KeyQ',sprint]
let checks=0
function check(name,run){
  run()
  console.log('OK',name)
  checks++
}
function place(build=()=>{},real=false){
  const camera=new T.PerspectiveCamera(60,16/9,.18,5500)
  const {w}=createWorld(new T.Scene(),camera,1)
  if(!real){
    w.height=w.ground=()=>0
    w.solid=(_x,y)=>y<0
  }
  build(w)
  const hero=new Traveler(w,camera),p=hero.position
  function move(n,buttons=[],dt=.1){
    const keys=new Set(buttons)
    for(let i=0;i<n;i++){
      hero.update(dt,keys)
      assert(Number.isFinite(p.x+p.y+p.z+camera.position.length()))
    }
  }
  return {hero,p,w,camera,move}
}
function nearPlane(camera){
  camera.updateMatrixWorld()
  const points=[camera.position]
  for(const x of [-1,1])for(const y of [-1,1])points.push(new T.Vector3(x,y,-1).unproject(camera))
  return points
}

check('A single held jump lands, then a released key can jump again',()=>{
  const {p,hero,w,move}=place()
  assert.equal(w.scene.children.length,0)
  assert(hero.firstPerson)
  move(3,[jump])
  assert(p.y>1)
  move(12,[jump])
  assert.equal(p.y,0)
  move(1)
  move(1,[jump])
  assert(p.y>0)
  hero.toggleCamera()
  hero.reset()
  assert(hero.firstPerson&&!hero.flying)
  assert.equal(w.scene.children.length,0)
})

check('A step beneath a lintel cannot push the head through it, in either registration order',()=>{
  for(const reverse of [true,false]){
    const {move,p}=place(w=>{
      const parts=[[0,.34],[2,2.2]]
      for(const [lo,hi] of reverse?parts.reverse():parts)w.box(0,176,5,1,lo,hi)
    })
    move(12,forward)
    assert(p.z>=176.86-1e-5&&p.z<177&&p.y===0)
    move(2,['KeyS'])
    assert(p.z>177)
  }
})

check('A low beam stops a jump and leaves the floor usable',()=>{
  const {move,p}=place(w=>w.box(0,178,4,4,2.2,2.21))
  move(1,[jump],.04)
  assert(Math.abs(p.y-.31)<1e-5)
  move(5)
  assert.equal(p.y,0)
})

check('Fast diagonal flight slides along a thin wall and can back away',()=>{
  const {hero,move,p}=place(w=>w.box(0,172,200,.012,-1,100))
  hero.toggleFlight()
  move(10,[...forward,'KeyD'])
  assert(p.z>=172.366-1e-5&&p.z<172.5&&p.x>25)
  move(4,['KeyS',sprint])
  assert(p.z>178)
})

check('A rotated wall deflects a straight approach without trapping the player',()=>{
  const {move,p}=place(w=>w.volume(0,174,100,100,-1,8,(x,z,r)=>
    Math.abs(x+z-174)<r*Math.SQRT2+.01?[-1,8]:undefined))
  move(22,forward)
  assert(p.x+p.z>=174+.36*Math.SQRT2&&p.x>2)
})

check('An elevated slab stops fast ascent and descent, with usable ground below it',()=>{
  const {hero,move,p}=place(w=>{
    w.height=()=>8
    w.volume(0,178,8,8,7.99,8,()=>[7.99,8])
  })
  hero.toggleFlight()
  move(9,up)
  assert(p.y>30)
  move(16,down)
  assert.equal(p.y,8)
  p.y=1
  move(15,up)
  assert(Math.abs(p.y-6.1)<1e-5)
  move(14,down)
  assert.equal(p.y,0)
  hero.toggleFlight()
  move(2,[jump])
  assert(p.y>0)
})

check('Thin branches intercept the body and the follow camera',()=>{
  const {hero,p,move,camera}=place(w=>{
    w.collider.segment(new T.Vector3(-10,1.05,174),new T.Vector3(10,1.05,174),.04)
    w.collider.segment(new T.Vector3(-10,1.6,180),new T.Vector3(10,1.6,180),.04)
  })
  hero.toggleCamera()
  move(1)
  assert(camera.position.z<179.85)
  move(10,forward)
  assert(p.z>174.3&&p.z<174.6)
})

check('A drifting solid releases the viewer from shallow contact',()=>{
  let edge=.5
  const {p,move}=place(w=>w.collider.moving((v,r)=>v.x+r>edge))
  edge=.24
  move(1)
  assert(p.x<=-.12&&p.x>=-.48)
  move(6,['KeyA'])
  assert(p.x<-2)
})

check('Near-plane corners clear the ceiling and the wall behind the boom',()=>{
  for(const aspect of [390/844,16/9,32/9]){
    const {hero,p,camera,move}=place(w=>{
      w.box(0,178,20,20,1.91,2.1)
      w.box(0,180,20,.02,-1,4)
    })
    camera.aspect=aspect
    camera.updateProjectionMatrix()
    hero.look(0,-480)
    move(1,[jump])
    for(const v of nearPlane(camera))assert(v.y<1.91)
    hero.look(0,430)
    hero.toggleCamera()
    move(6)
    assert(camera.position.z>p.z+1&&camera.position.z<179.8)
    for(const v of nearPlane(camera))assert(v.z<179.99&&v.y<1.91)
  }
})

check('Actual island underside and the bridge, hall and rear passage at 10 fps',()=>{
  // The city generates a mortar texture. Run the same random sequence but
  // skip drawing the pixels when constructing the geometry without a DOM.
  const ctx={fillRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},putImageData(){},
    getImageData(){return {data:new Uint8ClampedArray(512*512*4)}}}
  globalThis.document={createElement:()=>({getContext:()=>ctx})}
  const {hero,w,p,camera,move}=place(w=>{buildIsland(w);buildCity(w);buildWater(w)},true)
  delete globalThis.document
  move(220,forward)
  assert(p.z< -25&&p.z> -28&&p.y>4)
  move(6,['KeyS',sprint])
  move(8,['KeyD',sprint])
  move(19,forward)
  move(8,['KeyA',sprint])
  move(45,forward)
  assert(p.z< -74)
  hero.reset()
  p.set(-10,.2,76)
  hero.toggleFlight()
  move(7,['KeyD',sprint])
  assert(p.x>10&&p.y<3)
  hero.reset()
  p.set(0,.2,76)
  hero.toggleFlight()
  move(7,up)
  assert(p.y>4&&p.y+1.89<w.height(0,76))
  move(7,down)
  assert.equal(p.y,.14,'Water supports the player below the bridge')
  hero.look(0,-480)
  hero.toggleCamera()
  move(5,down)
  for(const v of nearPlane(camera))assert(v.y>.137,'The camera must stay clear of the water')
  hero.reset()
  p.set(0,-260,0)
  hero.toggleFlight()
  move(24,up)
  assert(p.y< -220&&p.y> -231)
  for(const v of nearPlane(camera))assert(!w.solid(v.x,v.y,v.z)&&!w.blocked(v.x,v.y,v.z,.001))
  hero.look(0,500)
  hero.toggleCamera()
  move(5,up)
  assert(camera.position.y< -219)
  move(5,down)
  assert(p.y< -230)
})
console.log(checks,'movement checks passed')
