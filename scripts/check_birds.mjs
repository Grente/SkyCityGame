// Run with node scripts/check_birds.mjs. Sample every orbit without WebGL.
import assert from 'node:assert/strict'
import {require,T} from './geometry_setup.mjs'

const {w,ticks}=require('../src/world/World.ts').createWorld(new T.Scene(),new T.PerspectiveCamera(),2)
for(const path of ['world/Island','buildings/City','characters/Guardian','nature/Garden','world/Secrets']){
  const name=path.split('/')[1]
  require('../src/'+path+'.ts')['build'+name](w)
}
const start=ticks.length
require('../src/world/Birds.ts').seabirds(w)
const birds=w.scene.children.find(o=>o.isInstancedMesh&&o.geometry.attributes.pose)
assert(birds?.count>0,'Missing flock')
const animate=ticks.slice(start)
const positions=Array.from({length:birds.count},()=>new T.Vector3())
const radii=[],matrix=new T.Matrix4()

// Upper bound for any flap. Use the same shoulder and wrist pivots as the
// shader, adding the joint lengths before combining the unchanged Z offset.
const {position,wing}=birds.geometry.attributes
let reach=0
for(let i=0;i<position.count;i++){
  const x=Math.abs(position.getX(i)),y=position.getY(i),z=position.getZ(i)
  const arm=x>.78 ? .685 : 0
  const xy=wing.getX(i)?Math.hypot(.095,.056)+arm+Math.hypot(x-.095-arm,y-.056):Math.hypot(x,y)
  reach=Math.max(reach,Math.hypot(xy,z))
}

const hz=20,frames=200*hz
let separation=Infinity,vertical=Infinity
for(let step=0;step<frames;step++){
  for(const tick of animate)tick(step/hz,1/hz)
  for(let j=0;j<birds.count;j++){
    birds.getMatrixAt(j,matrix)
    const p=positions[j].setFromMatrixPosition(matrix)
    const r=radii[j]=matrix.getMaxScaleOnAxis()*reach
    const {x,y,z}=p,where='Bird '+j+' at '+step/hz+' s'
    assert(r>0&&y-r>w.height(x,z)&&!w.blocked(x,y,z,r),where+' hit the island')
    for(let k=0;k<j;k++){
      const gap=p.distanceTo(positions[k])-r-radii[k]
      assert(gap>0,where+' collided with bird '+k)
      separation=Math.min(separation,gap)
    }
    for(const o of w.obstacles){
      if(Math.abs(x-o.x)>o.halfX+r||Math.abs(z-o.z)>o.halfZ+r)continue
      if(o.r&&Math.hypot(x-o.x,z-o.z)>o.r+r)continue
      const span=o.bounds?o.bounds(x,z,r):[o.bottom,o.top]
      if(!span)continue
      const gap=Math.max(y-span[1],span[0]-y)-r
      assert(gap>0,where+' hit an obstacle at '+[o.x,o.z])
      vertical=Math.min(vertical,gap)
    }
  }
}
console.log(frames*birds.count,'bird positions passed. Minimum vertical gap',
  vertical.toFixed(2),'m, flock spacing',separation.toFixed(2),'m.')
