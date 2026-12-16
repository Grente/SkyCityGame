import * as T from 'three'
import {cos, sin, PI, random, clamp, mix} from '../world/World'

export type P=[number,number,number]
export type Pigment=number|T.Color
export const tone=(c:Pigment,scale:number)=>new T.Color(c).multiplyScalar(scale)
const color=new T.Color()
const a=new T.Vector3(),b=new T.Vector3(),normal=new T.Vector3()
const axis=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3()
const Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0)

/** Bake flat-painted panels, beams and rigging into a mesh per moving part. */
export class Batch {
  private positions:number[]=[]
  private normals:number[]=[]
  private colors:number[]=[]
  private indices:number[]=[]
  face(c:Pigment,p:P,q:P,r:P,s?:P){
    const i=this.positions.length/3
    a.fromArray(q).sub(b.fromArray(p))
    b.set(r[0]-p[0],r[1]-p[1],r[2]-p[2])
    normal.crossVectors(a,b).normalize()
    color.set(c)
    for(const v of s?[p,q,r,s]:[p,q,r]){
      this.positions.push(v[0],v[1],v[2])
      this.normals.push(normal.x,normal.y,normal.z)
      this.colors.push(color.r,color.g,color.b)
    }
    this.indices.push(i,i+1,i+2)
    if(s)this.indices.push(i,i+2,i+3)
  }

  /** Boxes are centred on X,Z and rest on Y. */
  box(c:Pigment,x:number,y:number,z:number,w:number,h:number,d:number){
    const l=x-w*.5,r=x+w*.5,f=z+d*.5,k=z-d*.5,t=y+h
    this.face(c,[l,y,f],[r,y,f],[r,t,f],[l,t,f])
    this.face(c,[r,y,f],[r,y,k],[r,t,k],[r,t,f])
    this.face(c,[r,y,k],[l,y,k],[l,t,k],[r,t,k])
    this.face(c,[l,y,k],[l,y,f],[l,t,f],[l,t,k])
    this.face(c,[l,t,f],[r,t,f],[r,t,k],[l,t,k])
    this.face(c,[l,y,k],[r,y,k],[r,y,f],[l,y,f])
  }

  beam(c:Pigment,p:P,q:P,r:number,end=r,n=5){
    axis.fromArray(q).sub(a.fromArray(p)).normalize()
    right.crossVectors(axis,Math.abs(axis.y)<.94?Y:X).normalize()
    up.crossVectors(axis,right)
    const edge=(v:P,t:number,radius:number):P=>{
      const x=radius*cos(t),y=radius*sin(t)
      return [v[0]+right.x*x+up.x*y,v[1]+right.y*x+up.y*y,v[2]+right.z*x+up.z*y]
    }
    let lo=edge(p,0,r),hi=edge(q,0,end)
    for(let i=1;i<=n;i++){
      const t=2*PI*i/n
      const next=edge(p,t,r),top=edge(q,t,end)
      this.face(c,lo,next,top,hi)
      if(n>=8){
        this.face(c,next,lo,p)
        this.face(c,hi,top,q)
      }
      lo=next;hi=top
    }
  }

  rope(c:Pigment,r:number,steps:number,curve:(t:number)=>P){
    let p=curve(0)
    for(let i=1;i<=steps;i++){
      const q=curve(i/steps)
      this.beam(c,p,q,r,r,4)
      p=q
    }
  }

  finish(parent:T.Object3D,name:string,style:'paint'|'lamp'|'matte'='paint'){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    geo.setAttribute('normal',new T.Float32BufferAttribute(this.normals,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    geo.setIndex(this.indices)
    const options={side:T.DoubleSide,vertexColors:true}
    const material=style==='paint'?new T.MeshLambertMaterial(options):new T.MeshBasicMaterial(options)
    const mesh=new T.Mesh(geo,material)
    mesh.name=name
    mesh.castShadow=mesh.receiveShadow=style==='paint'
    parent.add(mesh)
    return mesh
  }
}

/** Layered, eroded silhouettes share a cool chromatic falloff into the valley haze. */
export function ranges(group:T.Group,flight=false){
  const m=new Batch(),rand=random(flight?763:578)
  const sky=new T.Color(flight?0xb3d5e0:0xf0cfa7)
  for(let row=0;row<4;row++){
    const depth=(flight?290:185)+row*158
    const base=new T.Color([0x395664,0x597387,0x859ba3,0xacb8b5][row])
    const phase=rand()*35
    const cols=190
    let previous:P[]=[]
    for(let j=0;j<=cols;j++){
      const u=(j/cols-.5)*2.85
      const crest=.108*sin(phase+u*7)+.064*sin(u*11-row)+.042*sin(u*21+row)+
        .011*sin(u*67)+.009*cos(u*95)+rand()*.013
      const height=flight?98+depth*(.038*row+crest):137+depth*(.021*row+crest*.73)
      const ridge:P[]=[]
      for(let k=0;k<9;k++){
        const f=k/8
        const y=mix(height,-215,f)
        const point:P=[u*depth+f*depth*.08*sin(phase+u*9),y,-depth+depth*(.22*f+.045*cos(u*33)+rand()*.015)]
        ridge.push(point)
        if(k===0||j===0)continue
        const value=.89+.13*sin(u*32)+rand()*.085
        const c=tone(base,value).lerp(sky,.68*clamp((129-y)*.007))
        m.face(c,previous[k-1],previous[k],point,ridge[k-1])
      }
      previous=ridge
    }
  }
  m.finish(group,'Distant rain ridges','matte')
}
