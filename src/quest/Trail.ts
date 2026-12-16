import * as T from 'three'
import {nextTurn,type Journey} from './Journey'
import {clamp,random,type World} from '../world/World'

export function buildTrail(w:World,journey:Journey){
  const rand=random(997)
  const mesh=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({depthWrite:false}),74)
  mesh.frustumCulled=false
  mesh.visible=false
  mesh.name='Wayfinding lights'
  w.scene.add(mesh)
  const pose=new T.Object3D()
  const motes=Array.from({length:mesh.count},(_,i)=>{
    mesh.setColorAt(i,new T.Color(i%3===1?0xffed85:i%3===2?0xffbd49:0xfffbd9))
    return {phase:rand()*6.28,radius:.4+rand()*2.3,velocity:.6+rand()*2.4}
  })
  let elapsed=8
  const source=new T.Vector3()
  const spark=(x:number,y:number,z:number,s:number)=>{
    pose.position.set(x,y,z)
    pose.scale.set(s,s*1.7,s)
    pose.updateMatrix()
    mesh.setMatrixAt(mesh.count++,pose.matrix)
  }
  w.tick((t,dt)=>{
    elapsed+=dt
    const p=w.player,goal=journey.target
    pose.rotation.y=t*2
    mesh.count=0
    if(goal&&!journey.ready(w)){
      const dir=nextTurn(p,goal)
      const x=dir.x-p.x,z=dir.z-p.z,d=Math.hypot(x,z)
      const endY=w.height(dir.x,dir.z)
      for(let i=0;i<13;i++){
        const k=1.7+(t*1.3%1.17)+i*1.17
        if(k>=d-1.3)break
        const u=k/d,px=p.x+x*u,pz=p.z+z*u
        const ground=w.height(px,pz)
        const y=Math.max(ground,p.y*(1-u)+endY*u)
        spark(px,y+.26+.075*Math.sin(2*t+i*.9),pz,.065*clamp((k-1.7)*1.5))
      }
    }
    if(elapsed<1.9){
      const f=elapsed/1.9
      for(let i=13;i<motes.length;i++){
        const {phase,radius,velocity}=motes[i],a=phase+1.6*f,r=radius*Math.sqrt(f)
        spark(source.x+r*Math.sin(a),source.y+f*velocity-.68*f*f,source.z+r*Math.cos(a),.053*Math.sin(Math.PI*Math.sqrt(f)))
      }
    }
    mesh.visible=mesh.count>0
    mesh.instanceMatrix.needsUpdate=mesh.visible
  })
  return (x:number,z:number)=>{source.set(x,w.height(x,z)+1.28,z);elapsed=0}
}
