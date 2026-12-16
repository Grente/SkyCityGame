// Run with node scripts/check_film.mjs. Geometry only, no browser or WebGL needed.
import {require,T} from './geometry_setup.mjs'
const V=T.Vector3
const {createWorld}=require('../src/world/World.ts')
const {film,shots}=require('../src/world/Flights.ts')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,16/9,.18,5500)
const {w,ticks}=createWorld(scene,camera,2)
const groups=new Map()
for(const path of ['world/Island','buildings/City','world/Water','characters/Guardian','nature/Garden']){
  const name=path.split('/')[1],start=scene.children.length
  require('../src/'+path+'.ts')['build'+name](w)
  for(const root of scene.children.slice(start))root.traverse(o=>groups.set(o,name))
}
camera.position.set(0,8,18)
for(const tick of ticks)tick(0,.016)
scene.updateMatrixWorld()

// Include instanced rocks, water sheets and foliage cards even when culled by LOD.
// A single static pose cannot model shader displacement or animation.
const faces=[]
scene.traverse(o=>{
  if(!o.isMesh||o.material.blending===T.AdditiveBlending)return
  const {attributes:{position},index}=o.geometry
  const matrix=new T.Matrix4()
  for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
    if(o.isInstancedMesh){
      o.getMatrixAt(j,matrix)
      matrix.premultiply(o.matrixWorld)
    }else matrix.copy(o.matrixWorld)
    const points=Array.from({length:position.count},(_,i)=>new V().fromBufferAttribute(position,i).applyMatrix4(matrix))
    const at=i=>points[index?index.getX(i):i]
    for(let i=0;i<(index??position).count;i+=3){
      const face=new T.Triangle(at(i),at(i+1),at(i+2))
      face.mesh=o
      faces.push(face)
    }
  }
})

// Partition once by triangle centroid, splitting along the longest box dimension.
function partition(first,end){
  const box=new T.Box3()
  for(let i=first;i<end;i++){
    const {a,b,c}=faces[i]
    box.expandByPoint(a).expandByPoint(b).expandByPoint(c)
  }
  const size=box.getSize(new V())
  const axis=size.x>size.y&&size.x>size.z?'x':size.y>size.z?'y':'z'
  const middle=box.getCenter(new V())[axis]*3
  let n=first
  if(end-first>20)for(let i=first;i<end;i++){
    const face=faces[i]
    if(face.a[axis]+face.b[axis]+face.c[axis]<middle){
      faces[i]=faces[n]
      faces[n++]=face
    }
  }
  if(n>first&&n<end)return {box,left:partition(first,n),right:partition(n,end)}
  return {box,first,end}
}
const root=partition(0,faces.length)

function nearest(point,direction=null,limit=Infinity){
  const ray=direction&&new T.Ray(point,direction),v=new V()
  let distance=limit,mesh
  function scan(node){
    if(node.box.distanceToPoint(point)>distance||ray&&!ray.intersectsBox(node.box))return
    if(node.left){
      const leftFirst=node.left.box.distanceToPoint(point)<node.right.box.distanceToPoint(point)
      scan(leftFirst?node.left:node.right)
      scan(leftFirst?node.right:node.left)
      return
    }
    for(let i=node.first;i<node.end;i++){
      const face=faces[i]
      if(ray){
        if(!ray.intersectTriangle(face.a,face.b,face.c,false,v))continue
      }else face.closestPointToPoint(point,v)
      const d=point.distanceTo(v)
      if(d<distance){distance=d;mesh=face.mesh}
    }
  }
  scan(root)
  return {distance,mesh}
}

// The frequency ratios .76 = 19/25 and 1.8 = 9/5 require 25 and 5 base periods.
const orbit=2*Math.PI/.081,sweep=2*Math.PI/.19
const periods=[orbit,25*orbit,sweep,sweep,5*orbit,sweep,sweep,sweep]
const target={
  3:o=>groups.get(o)==='Water'&&o.material.isShaderMaterial&&!o.isReflector,
  4:o=>o?.name.startsWith('Grove'),
  5:o=>groups.get(o)==='Guardian'
}
const results=[]
for(const [id,name] of shots.entries()){
  const period=periods[id],frames=Math.ceil(period*(id<2?4:30))
  let clearance=Infinity,depth=Infinity,misses=0,blocked=0
  for(let i=0;i<=frames;i++){
    film(camera,id,period*i/frames,0,0,1)
    const p=camera.position
    clearance=nearest(p,null,clearance).distance
    const hit=nearest(p,camera.getWorldDirection(new V()))
    depth=Math.min(depth,hit.distance)
    if(target[id]&&!target[id](hit.mesh))misses++
    if(w.solid(p.x,p.y,p.z)||w.blocked(p.x,p.y,p.z,.6))blocked++
  }
  // A sphere of radius 0.6 encloses the near-plane corners even at 95° and 21:9.
  if(clearance<.6||depth<5||blocked||misses)process.exitCode=1
  results.push({name,samples:frames+1,clearance:clearance.toFixed(2),depth:depth.toFixed(2),blocked,misses})
}
console.log(faces.length,'triangles at rest, distances in metres')
console.table(results)
