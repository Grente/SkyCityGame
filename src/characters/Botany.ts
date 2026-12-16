import * as T from 'three'
import {Sculpt} from './Sculpt'
import {random} from '../world/World'

const {sin,cos,PI}=Math
const V=T.Vector3

// All growth is parented to the plate that carries it so it follows the gesture.
export class Botany extends Sculpt{
  private roll=random(643890)
  constructor(){
    super(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),.15)
  }
  private leaf(start:T.Vector3, delta:T.Vector3,width:number,tint:number){
    const end=start.clone().add(delta)
    const spine=start.clone().lerp(end,.53)
    spine.y+=width*.45
    const v=new V(-delta.z,0,delta.x).normalize().multiplyScalar(width)
    const l=spine.clone().sub(v),r=spine.clone().add(v)
    spine.y+=width*.46
    const g=new T.BufferGeometry().setFromPoints([start,l,spine,spine,l,end,spine,end,r,start,spine,r])
    g.computeVertexNormals()
    this.shape(g,tint,0,0,0)
  }
  vine(x:number,y:number,z:number,reach:number,sway:number){
    const nodes:T.Vector3[]=[]
    const drape=reach*.27
    for(let j=0;j<=9;j++){
      const k=j/9
      const p=new V(x+sway*k+.036*sin(j),y-k*reach,z+drape*(1-Math.exp(-6*k)))
      nodes.push(p)
      const side=j%2?1:-1
      this.leaf(p,new V(side*(.048+this.roll()*.12),-.05-.14*this.roll(),.08),.037+.022*this.roll(),j%3===0?0x74962e:0x58833b)
    }
    this.shape(new T.TubeGeometry(new T.CatmullRomCurve3(nodes),12,.011,4),0x485420,0,0,0)
  }
  // Low clumps of velvet moss broken up by blades, shoots and seed heads.
  cushion(x:number,y:number,z:number,size:number,n=16){
    const rng=this.roll
    for(let i=0;i<n;i++){
      const a=i*2.39996,r=Math.sqrt(rng())*size
      const k=1-r/size
      const p=new V(x+cos(a)*r,y+size*(.17*k-.055),z+sin(a)*r*.82)
      const moss=size*(.14+.41*rng())*(.67+.47*k)
      const tint=[0x50632c,0x759145,0x617f2d,0x9ba93d,0x44602b][i%5]
      this.shape(new T.DodecahedronGeometry(moss).scale(1,.53,1),tint,p.x,p.y,p.z)
      p.y+=moss*.25
      for(let j=0;j<4;j++){
        const h=.05+rng()*.12
        this.leaf(p,new V(.11*cos(j*4+a),h,.11*sin(j*4+a)),.022+.024*rng(),j%2?0x99b846:0x61913d)
      }
    }
  }
  bloom(x:number,y:number,z:number,r:number,tilt:number,petals=8){
    const center=new V(x,y,z)
    const turn=new T.Quaternion().setFromAxisAngle(new V(1,0,0),tilt)
    for(let i=0;i<petals;i++){
      const a=i*2*PI/petals
      const pos=new V(.62*r*cos(a),r*.095,.62*r*sin(a)).applyQuaternion(turn).add(center)
      const petal=new T.SphereGeometry(1,6,4).scale(.52*r,.111*r,.245*r).rotateZ(.21).rotateY(-a).applyQuaternion(turn)
      this.shape(petal,i%2===0?0xfffdfa:0xffead5,pos.x,pos.y,pos.z)
    }
    this.oval(0xffb41b,x,y,z,.34*r,.235*r,.34*r,tilt)
  }
  posy(){
    const tip=new V(.06,.50,.16)
    this.shape(new T.TubeGeometry(new T.QuadraticBezierCurve3(new V(.01,-.15,-.21),new V(.12,.14,.04),tip),10,.017,6),0x688a32,0,0,0)
    this.leaf(new V(.06,.15,.01),new V(-.29,.12,.09),.085,0x779539)
    this.leaf(new V(.078,.21,.045),new V(.23,.11,.035),.082,0x96bb47)
    this.bloom(tip.x,tip.y,tip.z,.235,1.17,11)
  }
}
