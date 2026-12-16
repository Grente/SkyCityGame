// Run with node scripts/check_altitude.mjs. Inspect mix targets on a simulated
// audio clock, without opening a device or playing the soundtrack.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'
const {Ambience}=require('../src/audio/Ambience.ts')
const {streams}=require('../src/world/World.ts')
const {pools}=require('../src/world/Courts.ts')

const audio=new Ambience()
const clock=audio.context={currentTime:0,state:'running'}
const mix={},calls=[]
for(const key of ['air','gust','sky','water','brook','forest','resonance','clock']){
  const gain={setTargetAtTime(value,time,fade){
    assert(time===clock.currentTime&&fade>0&&Number.isFinite(value)&&value>=0)
    mix[key]=value
  }}
  audio.voices.set(key,{gain:{gain}})
}
audio.tone=(t,from,to,span,gain,pan,crest)=>{
  if(crest&&gain>0)calls.push({t,gain})
}
function listen(x,y,z,night=0){
  clock.currentTime+=.1
  audio.update(.1,new T.Vector3(x,y,z),true,night)
  return mix.water+mix.brook
}
for(const s of streams){
  let previous=listen(s.x,0,s.z)
  assert(previous>.35)
  for(let y=1;y<=44;y++){
    const water=listen(s.x,y,s.z)
    assert(water<=previous&&previous-water<.05,'Water must fade smoothly on ascent')
    previous=water
  }
  assert.equal(previous,0)
  assert(listen(s.x+s.ux*32,-120,s.z+s.uz*32)>.35,'Missing waterfall below rim')
}
for(const p of pools){
  assert(listen(p.x+p.r,1.3,p.z)>.1,'Missing waterside sound')
  assert.equal(listen(p.x,48,p.z),0)
}
listen(0,4,-24)
assert(mix.resonance>0&&mix.clock>0&&mix.sky===0)
calls.length=0
for(let i=0;i<160;i++){
  assert.equal(listen(0,175,-90),0)
  assert(mix.sky>0&&mix.air>0&&mix.air<.07&&mix.gust===0&&mix.forest===0)
}
assert(calls.length>=6,'Expected at least three pairs of bird calls in 16 seconds')
const peak=Math.max(...calls.map(c=>c.gain))
calls.length=0
for(let i=0;i<130;i++)assert.equal(listen(0,175,-90,1),0)
assert(calls.length>=2&&calls.every(c=>c.gain<peak/2),'Expected quieter calls at night')
assert.equal(listen(500,0,0),0)
assert(mix.sky>0)
assert(listen(-15,4,20)>.1&&mix.sky===0,'The fountain should return on descent')
console.log('Altitude mix passed: falls, pools, fountain, hall, high flight, day/night birds, descent.')
