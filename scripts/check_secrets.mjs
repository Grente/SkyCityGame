// Run with node scripts/check_secrets.mjs.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {createWorld}=require('../src/world/World.ts')
const {buildSecrets}=require('../src/world/Secrets.ts')
const {Traveler}=require('../src/characters/Traveler.ts')
const create=()=>createWorld(new T.Scene(),new T.PerspectiveCamera(60,16/9,.18,5500),2)
const {w,ticks,points}=create()
for(const path of ['world/Island','buildings/City','world/Water','characters/Guardian','nature/Garden']){
  require('../src/'+path+'.ts')['build'+path.split('/')[1]](w)
}
const store=new Map(),events=[]
Object.defineProperty(globalThis,'localStorage',{value:{
  getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value),removeItem:key=>store.delete(key)
}})
const first=ticks.length
const game=buildSecrets(w,(id,fresh)=>events.push([id,fresh]))
const {list}=game
const hero=new Traveler(w,w.camera)
const answers={bugle:[0,2,1,2],mine:[0,2],camera:[0,0,0,1],stew:[1,0,2],wind:[0,0]}
const wrong={bugle:1,mine:1,camera:1,stew:2,wind:0}
assert.deepEqual(list.map(s=>s.id),['pinwheel','carp','balloon','orrery','owl',...Object.keys(answers)])

// Exercise the real action handler. Only the final correct input may grant a
// collection key. The wind gauge runs on the same simulated clock as the UI.
function play(round,frame=()=>{},pending=()=>{}){
  const sequence=answers[round.id]
  for(const [i,button] of sequence.entries()){
    if(round.id==='wind'){
      for(let j=0;j<120&&!round.aligned;j++){
        round.elapsed+=1/30
        frame()
      }
      assert(round.aligned,'Wind gauge never reached the target')
    }
    assert(!round.solved)
    assert(!events.length,'Award before completing '+round.id)
    round.press(button)
    assert.equal(round.solved,i===sequence.length-1,round.id+' step '+i)
    if(!round.solved)pending()
    for(let j=0;j<12;j++)frame()
  }
  round.press(0) // A queued key after success must not grant a second award.
}

for(const item of list){
  const {x,z,id,title}=item,key='sky.secret.'+id
  assert.equal(item.found,false)
  // The optional clue puts the player just outside the interaction radius.
  assert(hero.teleport(x,z+8,x,z),id)
  assert.equal(hero.position.z,z+8,id)
  for(let i=0;i<28;i++)hero.update(1/30,new Set(['KeyW']))
  assert(Math.hypot(hero.position.x-x,hero.position.z-z)<4.8,id+' clue path')
  assert(hero.teleport(x,z+3.5,x,z),id)
  const p=hero.position
  assert.equal(p.x,x,id)
  assert.equal(p.z,z+3.5,id)
  const available=points.filter(q=>Math.hypot(p.x-q.x,p.y+1.2-q.y,p.z-q.z)<q.range)
  assert.equal(available.length,1,id+' landing')
  assert.equal(available[0].x,x,id)
  assert.equal(available[0].z,z,id)
  const {action}=available[0]
  const root=w.scene.getObjectByName(title)
  const volumes=w.obstacles.filter(o=>o.x===x&&o.z===z)
  const v=new T.Vector3()
  let step=0
  function frame(){
    for(let j=first;j<ticks.length;j++)ticks[j](step/30,1/30)
    if(step++%5)return
    assert(root.visible,id)
    root.updateMatrixWorld()
    // The star and sparkle instances are particles, not physical exhibits.
    root.traverseVisible(o=>{
      if(!o.isMesh||o.isInstancedMesh)return
      const pos=o.geometry.attributes.position
      for(let k=0;k<pos.count;k++){
        v.fromBufferAttribute(pos,k).applyMatrix4(o.matrixWorld)
        const radius=Math.hypot(v.x-x,v.z-z)
        if(!volumes.some(b=>radius<=b.r+.001&&v.y<=b.top+.001&&v.y>=b.bottom-.001)){
          assert.fail(id+' vertex outside collider at frame '+step+': r='+radius+', height='+(v.y-root.position.y))
        }
      }
    })
  }
  function pending(){
    assert(!item.found&&!store.has(key)&&!events.length,id+' was collected too early')
  }
  frame()
  if(answers[id]){
    assert.equal(item.puzzle,id)
    action()
    const attempt=game.active
    assert.equal(attempt.id,id)
    pending()
    for(const input of [-1,attempt.choices.length,wrong[id]]){
      attempt.press(input)
      assert(!attempt.solved,id+' accepted incorrect input')
      pending()
      frame()
    }
    game.close()
    assert.equal(game.active,undefined)
    pending()
    action()
    const abandoned=game.active
    assert.notEqual(abandoned,attempt)
    // Even a late completion from a closed dialog cannot update the save.
    game.close()
    play(abandoned)
    pending()
  }
  for(const fresh of [true,false]){
    const message=action()
    if(answers[id]){
      if(fresh)pending()
      play(game.active,frame,fresh?pending:undefined)
    }else assert.equal(message,item.message)
    assert(item.found,id)
    assert.equal(store.get(key),'1')
    assert.deepEqual(events.splice(0),[[id,fresh]])
    for(let i=0;i<150;i++)frame()
    game.close()
  }
  for(let i=0;i<30;i++)hero.update(1/30,new Set(['KeyW']))
  assert(p.z<z+2&&p.z>z+1,id+' needs a walkable approach and a solid exhibit')
}
assert.equal(store.size,10)
assert(buildSecrets(create().w,()=>{}).list.every(item=>item.found))
const bugle=points.find(q=>q.x===list[5].x&&q.z===list[5].z)
bugle.action()
game.active.press(0)
store.set('sky.musicVolume','17')
game.reset()
assert.equal(game.active,undefined)
assert(list.every(item=>!item.found))
assert.deepEqual([...store],[['sky.musicVolume','17']])
assert(buildSecrets(create().w,()=>{}).list.every(item=>!item.found))
bugle.action()
play(game.active)
assert.deepEqual(events.splice(0),[['bugle',true]])
globalThis.localStorage.getItem=globalThis.localStorage.setItem=globalThis.localStorage.removeItem=()=>{throw Error('Unavailable')}
const limited=create()
const session=buildSecrets(limited.w,(id,fresh)=>events.push(fresh))
for(const i of [0,5]){
  for(let j=0;j<2;j++){
    limited.points[i].action()
    if(session.active)play(session.active)
    session.close()
    assert(session.list[i].found)
    assert.deepEqual(events.splice(0),[j===0])
  }
}
session.reset()
assert(session.list.every(item=>!item.found))
console.log('Ten secrets passed landing, interaction, puzzle retries, cancellation, clearance, replay, persistence and reset checks.')
