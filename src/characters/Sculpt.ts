import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function joint(parent: T.Object3D, x=0, y=0, z=0) {
  const obj = new T.Group()
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}

// Soft contact at the feet remains legible outside the directional shadow map.
export function contactShadow() {
  const g=new T.PlaneGeometry(1.44,1.44,14,14).rotateX(-Math.PI/2)
  const p=g.getAttribute('position'),rgba=[]
  for(let i=0;i<p.count;i++){
    const k=Math.hypot(p.getX(i),p.getZ(i))/.72
    rgba.push(.052,.021,.046,Math.max(0,1-k*k)**3)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
  return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,
    depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
}

type Shape = T.BufferGeometry
type Tint = T.ColorRepresentation
type Profile = [number, number][]

// One vertex-coloured mesh per articulated part.
export class Sculpt {
  private parts: Shape[] = []
  constructor(private material:T.Material, private age=0) {}

  shape(g:Shape, color:Tint, x:number, y:number, z:number, ax=0, ay=0, az=0) {
    if (g.index) g=g.toNonIndexed()
    g.deleteAttribute('uv')
    g.rotateX(ax).rotateY(ay).rotateZ(az).translate(x,y,z)
    const p=g.getAttribute('position'), rgb=new T.Color(color), c=new Float32Array(p.count*3)
    for (let i=0;i<p.count;i++) {
      const u=p.getX(i), v=p.getY(i), w=p.getZ(i)
      const tint=1-this.age*(.42+.14*Math.sin(27*v+38*u)*Math.cos(w*54)+.28*Math.sin(9*v+11*w)+.19*Math.sin(14*u-24*w))
      c[3*i]=rgb.r*tint
      c[3*i+1]=rgb.g*tint
      c[3*i+2]=rgb.b*tint
    }
    g.setAttribute('color',new T.BufferAttribute(c,3))
    this.parts.push(g)
  }

  oval(c:Tint,x:number,y:number,z:number,rx:number,ry:number,rz:number,ax=0,ay=0,az=0,n=12) {
    this.shape(new T.SphereGeometry(1,n,8).scale(rx,ry,rz),c,x,y,z,ax,ay,az)
  }

  turned(c:Tint,x:number,y:number,z:number,profile:Profile,scaleZ=1,segments=20) {
    const points=profile.map(([r,y])=>new T.Vector2(r,y))
    this.shape(new T.LatheGeometry(points,segments).scale(1,1,scaleZ),c,x,y,z)
  }

  rod(c:Tint,x:number,y:number,z:number,r:number,h:number,rt=r,ax=0,ay=0,az=0) {
    this.shape(new T.CylinderGeometry(rt,r,h,14),c,x,y,z,ax,ay,az)
  }

  ring(c:Tint,x:number,y:number,z:number,r:number,t:number,ax=0,ay=0,az=0) {
    this.shape(new T.TorusGeometry(r,t,6,36),c,x,y,z,ax,ay,az)
  }

  bar(c:Tint,x:number,y:number,z:number,w:number,h:number,d:number,ax=0,ay=0,az=0) {
    this.shape(new T.BoxGeometry(w,h,d),c,x,y,z,ax,ay,az)
  }

  seal(parent:T.Object3D) {
    const mesh = new T.Mesh(mergeGeometries(this.parts),this.material)
    this.parts.length=0
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
    return mesh
  }
}
