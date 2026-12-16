import * as T from 'three'

type Probe=(p:T.Vector3,r:number)=>boolean
const cell=(x:number)=>Math.floor(x/12)
const key=(x:number,y:number,z:number)=>x+1024*(y+1024*z)
const margin=.6

// The small regular grid keeps contact queries independent of the size of the
// island. Most spheres fit in the padding around a single cell.
export class ColliderField {
  private grid=new Map<number,Probe[]>()
  private dynamic:Probe[]=[]
  private point=new T.Vector3()
  private nearest=new T.Vector3()
  private register(box:T.Box3,test:Probe){
    const {min,max}=box.expandByScalar(margin)
    for(let x=cell(min.x);x<=cell(max.x);x++)
      for(let y=cell(min.y);y<=cell(max.y);y++)
        for(let z=cell(min.z);z<=cell(max.z);z++){
          const id=key(x,y,z)
          const items=this.grid.get(id)
          if(items)items.push(test)
          else this.grid.set(id,[test])
        }
  }

  blocked(x:number,y:number,z:number,r:number){
    const p=this.point.set(x,y,z)
    for(const test of this.dynamic)if(test(p,r))return true
    const d=Math.max(0,r-margin)
    for(let i=cell(x-d);i<=cell(x+d);i++)
      for(let j=cell(y-d);j<=cell(y+d);j++)
        for(let k=cell(z-d);k<=cell(z+d);k++){
          const list=this.grid.get(key(i,j,k))
          if(list)for(const test of list)if(test(p,r))return true
        }
    return false
  }

  moving(test:Probe){this.dynamic.push(test)}

  segment(a:T.Vector3,b:T.Vector3,width:number){
    const line=new T.Line3(a.clone(),b.clone())
    const box=new T.Box3().setFromPoints([a,b]).expandByScalar(width)
    this.register(box,(p,r)=>{
      line.closestPointToPoint(p,true,this.nearest)
      return this.nearest.distanceToSquared(p)<(width+r)**2
    })
  }

  // Register just the exposed faces of a static mesh. start and end are offsets
  // in the triangle index list, so the detailed meadow needs no collision copy.
  mesh(g:T.BufferGeometry,transform?:T.Matrix4,start=0,end=g.index?.count??g.attributes.position.count){
    const pos=g.attributes.position
    const read=(i:number)=>{
      const v=new T.Vector3().fromBufferAttribute(pos,g.index?g.index.getX(i):i)
      if(transform)v.applyMatrix4(transform)
      return v
    }
    for(let i=start;i<end;i+=3){
      const face=new T.Triangle(read(i),read(i+1),read(i+2))
      if(face.getArea()<1e-7)continue
      const box=new T.Box3().setFromPoints([face.a,face.b,face.c])
      this.register(box,(p,r)=>{
        if(r<=margin&&!box.containsPoint(p))return false
        return face.closestPointToPoint(p,this.nearest).distanceToSquared(p)<r*r
      })
    }
  }

  // Dodecahedra and tapered columns are convex. Transform their face planes
  // once per instance, so queries use only dot products, even under nonuniform scale.
  instances(mesh:T.InstancedMesh){
    const g=mesh.geometry, vertices=g.attributes.position
    const faces:T.Plane[]=[]
    const vertex=(i:number)=>new T.Vector3().fromBufferAttribute(vertices,g.index?g.index.getX(i):i)
    for(let i=0;i<(g.index?.count??vertices.count);i+=3){
      const plane=new T.Plane().setFromCoplanarPoints(vertex(i),vertex(i+1),vertex(i+2))
      if(plane.normal.lengthSq()<.5)continue
      if(!faces.some(f=>f.normal.dot(plane.normal)>.99999&&Math.abs(f.constant-plane.constant)<.0001))faces.push(plane)
    }
    const transform=new T.Matrix4(),normal=new T.Matrix3(),plane=new T.Plane()
    g.computeBoundingBox()
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,transform)
      const box=g.boundingBox!.clone().applyMatrix4(transform)
      if(box.getSize(this.nearest).length()<.1)continue
      const data=new Float32Array(faces.length*4)
      normal.getNormalMatrix(transform)
      for(let j=0;j<faces.length;j++){
        plane.copy(faces[j]).applyMatrix4(transform,normal)
        plane.normal.toArray(data,j*4)
        data[j*4+3]=plane.constant
      }
      this.register(box,(p,r)=>{
        if(r<=margin&&!box.containsPoint(p))return false
        for(let j=0;j<data.length;j+=4){
          if(data[j]*p.x+data[j+1]*p.y+data[j+2]*p.z+data[j+3]>=r)return false
        }
        return true
      })
    }
  }
}
