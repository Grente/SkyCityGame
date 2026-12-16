import * as T from 'three'
import { type World, PI, sin, cos, random, clamp, smooth } from '../world/World'
import { trees,paint } from './Tree'
import { meadow } from './Meadow'

function flower(w:World){
  const group=new T.Group()
  group.name='Garden • wind lily'
  group.position.set(-5.67,w.ground(-5.67,169),169)
  const stem=new T.Mesh(new T.CylinderGeometry(.014,.031,1.25,7),new T.MeshLambertMaterial({color:0x548434}))
  stem.position.y=.58
  group.add(stem)
  const leaf=new T.SphereGeometry(1,9,6)
  const green=new T.MeshLambertMaterial({color:0x9cbd5c})
  const blue=new T.MeshLambertMaterial({color:0xbefeff,emissive:0x2189c6})
  const tip=new T.Object3D()
  const stalk=new T.InstancedMesh(leaf,green,8)
  group.add(stalk)
  for(let i=0;i<8;i++){
    const a=i*2.4
    tip.position.set(.13*cos(a),.18+i*.097,.13*sin(a))
    tip.rotation.set(0,-a,.65,'YXZ')
    tip.scale.set(.2,.024,.074)
    tip.updateMatrix()
    stalk.setMatrixAt(i,tip.matrix)
  }
  const petals=new T.Group()
  const cup=new T.InstancedMesh(leaf,blue,12)
  petals.add(cup)
  for(let i=0;i<12;i++){
    const a=i*PI/6,d=i%2===0?.14:.108
    tip.position.set(d*cos(a),i%2===0?.04:.086,d*sin(a))
    tip.rotation.set(0,-a,i%2===0?.28:.89,'YXZ')
    tip.scale.set(.16,.029,.068)
    tip.updateMatrix()
    cup.setMatrixAt(i,tip.matrix)
  }
  petals.add(new T.Mesh(new T.SphereGeometry(.103,12,8),new T.MeshBasicMaterial({color:0xffef94})))
  petals.position.y=1.19
  group.add(petals)
  w.scene.add(group)
  return {group,petals,blue}
}

function motes(w:World) {
  const rng=random(71)
  const map=paint(64,64,c=>{
    const g=c.createRadialGradient(32,32,0,32,32,32)
    g.addColorStop(0,'#fffff8')
    g.addColorStop(.26,'#fffbd3dd')
    g.addColorStop(.39,'#fffdb369')
    g.addColorStop(1,'#fff5a500')
    c.fillStyle=g
    c.fillRect(0,0,64,64)
  })
  const count=960
  const p=new Float32Array(3*count)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(p,3))
  const mat=new T.PointsMaterial({
    map,transparent:true,blending:T.AdditiveBlending,depthWrite:false,size:.2,color:0xffeda0
  })
  const points=new T.Points(geometry,mat)
  points.frustumCulled=false
  w.scene.add(points)
  const directions=Array.from({length:count},()=>new T.Vector3(rng(),rng(),rng()))
  const tree=new T.Vector3(0,6,-76)
  const {group,petals,blue}=flower(w)
  const lily=group.position.clone().add(new T.Vector3(0,1.19,0))
  const burstPos=new T.Vector3()
  let age=10
  function bloom(at:T.Vector3){
    age=0
    burstPos.copy(at)
  }
  w.interact(tree.x,tree.y,tree.z,7,'倾听生命之树',()=>{
    bloom(tree)
    return '树根深处传来潮声，仿佛整座岛都在呼吸。'
  })
  w.interact(lily.x,lily.y,lily.z,6,'轻触风铃花',()=>{
    bloom(lily)
    return '花粉乘风而起，越过石桥，飘向北面的穹顶。'
  })
  w.tick((t,dt)=>{
    age+=dt
    const intensity=burstPos.z>0?smooth(4,0,age):0
    petals.scale.set(1+intensity*.48,1-intensity*.43,1+intensity*.48)
    blue.emissiveIntensity=.62+.28*sin(t*1.83)+intensity
    group.rotation.z=.046*sin(t*1.57)
    const camera=w.camera.position
    group.visible=camera.distanceTo(lily)<80
    points.visible=(camera.y<80&&camera.y>-22&&camera.length()<268)||age<4
    if(!points.visible)return
    const amount=(w.quality+1)*320
    geometry.setDrawRange(0,amount)
    const nearTree=smooth(44,7,camera.distanceTo(tree))
    mat.opacity=.69+.22*nearTree
    for(let i=0;i<amount;i++){
      const {x,y,z}=directions[i]
      const a=i*2.4
      if(i%6===0){
        const u=clamp(age/4), r=(1-(1-u)**4)*(1+x*3)
        p[3*i]=burstPos.x+r*cos(a)+u*sin(t)
        p[3*i+1]=burstPos.y+age*(1+y)+.32*sin(7*u)
        p[3*i+2]=burstPos.z+r*sin(a)-z*age*2
        if(age>=4)p[3*i+1]=-1000
      }else if(i%3===0){
        p[3*i]=x*48-24+sin(1.11*t+a)
        p[3*i+1]=6+(y*19+t*.39)%19
        p[3*i+2]=-61-z*51+cos(a+t*.47)
      }else{
        // Wrap the field around the observer in world space to avoid having
        // the motes follow the camera during flight.
        p[3*i]=x*48+sin(t*.75+a)+48*Math.round(camera.x/48-x)
        p[3*i+1]=5.32+y*8+sin(a+t*.59)
        p[3*i+2]=z*48+.7*cos(t*.41+a)+48*Math.round(camera.z/48-z)
      }
    }
    geometry.attributes.position.needsUpdate=true
  })
}

function skylight(w:World) {
  const map=paint(128,128,c=>{
    const fade=c.createRadialGradient(64,64,0,64,64,64)
    fade.addColorStop(0,'#fffde8')
    fade.addColorStop(.62,'#ffeebd79')
    fade.addColorStop(1,'#fff3bb00')
    c.fillStyle=fade
    c.fillRect(0,0,128,128)
  })
  const material=new T.MeshBasicMaterial({
    map,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
  })
  const rays=new T.InstancedMesh(new T.PlaneGeometry(1,1),material,16)
  const rng=random(985)
  const shaft=new T.Object3D()
  for(let i=0;i<16;i++){
    shaft.position.set(-31+41*rng(),27+rng()*6,-79+rng()*19)
    shaft.scale.set(1+8*rng(),96,1)
    shaft.rotation.set(.47,0,.67,'XZY')
    shaft.updateMatrix()
    rays.setMatrixAt(i,shaft.matrix)
  }
  w.scene.add(rays)
  const origin=new T.Vector3(0,9,-85)
  w.tick(t=>{
    const factor=smooth(117,64,w.camera.position.distanceTo(origin))*(1-w.night)
    rays.visible=factor>.01&&w.quality>0
    rays.position.x=.54*sin(t*.19)
    material.opacity=(.079+.016*sin(t*.4))*factor
  })
}

export function buildGarden(w:World){
  const clock={value:0}
  w.tick(t=>clock.value=t)
  trees(w,clock)
  meadow(w,clock)
  motes(w)
  skylight(w)
}
