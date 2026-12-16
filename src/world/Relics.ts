import * as T from 'three'
import {joint,Sculpt} from '../characters/Sculpt'

const brass=0xe8a74e, gold=0xffdb84, copper=0xb85a35, ivory=0xffefc1
const ink=0x173447, enamel=0x197875, red=0xe04c32
const {sin,cos,PI}=Math
const tau=2*PI
type Animate=(t:number,dt:number,power:number,stage:number)=>void

/** Six coloured facets taper to a pale point. */
function crystal(s:Sculpt,x:number,z:number,r:number,h:number,lean:number,tilt:number){
  const shades=[0x2788b1,0x20538b,0x53d9cd,0x1aa5be,0x75f5eb,0x4191cc]
  for(let i=0;i<6;i++){
    const at=(angle:number)=>[r*sin(angle),h*.7,r*cos(angle)]
    const a=at(i*tau/6),b=at((i+1)*tau/6)
    const low=[a[0]*.69,0,a[2]*.69],next=[b[0]*.69,0,b[2]*.69]
    const facet=(points:number[],tint:number)=>{
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(points,3))
      g.computeVertexNormals()
      s.shape(g,tint,x,1.025,z,tilt,0,lean)
    }
    facet([...low,...next,...b,...low,...b,...a],shades[i])
    facet([...a,...b,0,h,0],i%2?0x90f5ff:0xd7fff5)
  }
}

export function starMine(root:T.Group,s:Sculpt):Animate{
  // The lantern and veins of ore both sit on a small sample of mine rock.
  s.turned(copper,0,.733,0,[[.42,0],[.52,.065],[.73,.1],[.73,.155],[0,.155]],.86)
  s.ring(brass,0,.801,0,.523,.018,PI/2)
  s.shape(new T.DodecahedronGeometry(1).scale(.84,.171,.649),0x425266,0,.977,0)
  for(let i=0;i<13;i++){
    const a=i*tau/13
    s.shape(new T.IcosahedronGeometry(1).scale(.155,.121,.136),
      [0x516075,0x334058,0x76727c][i%3],.69*sin(a),.958,.507*cos(a),.17*i,a)
  }
  const x=-.323,z=-.09
  s.turned(ink,x,1.019,z,[[.282,0],[.345,.08],[.34,.18],[.244,.27],[.227,.317],[0,.317]])
  s.rod(brass,x,1.218,z,.327,.051,.294)
  s.rod(copper,x,1.336,z,.268,.059,.3)
  s.rod(gold,x,1.386,z,.139,.064,.099)
  s.rod(ink,x,1.433,z,.046,.06)
  // Folded brass reflector and a bent handle attached at both sides.
  s.turned(enamel,x,2.028,z,[[.376,0],[.366,.051],[.192,.167],[.15,.26],[0,.26]])
  s.ring(gold,x,2.041,z,.374,.023,PI/2)
  s.rod(ink,x,2.297,z,.152,.108,.103)
  s.rod(brass,x,2.367,z,.17,.043,.152)
  const handle=new T.CatmullRomCurve3([-1,-.97,-.68,0,.68,.97,1].map((u,i)=>
    new T.Vector3(x+u*.357,[2.07,2.404,2.602,2.664,2.602,2.404,2.07][i],z)))
  s.shape(new T.TubeGeometry(handle,22,.026,6,false),brass,0,0,0)
  for(const side of [-1,1]){
    s.oval(copper,x+side*.355,2.069,z,.061,.061,.061)
    for(const d of [-1,1])s.rod(brass,x+side*.206,1.7,z+d*.173,.018,.705)
  }
  for(const y of [1.44,1.938])s.ring(brass,x,y,z,.272,.016,PI/2)
  s.seal(root)

  const ember=new Sculpt(new T.MeshBasicMaterial({vertexColors:true}))
  ember.turned(0xff9227,0,0,0,[[0,0],[.144,.09],[.131,.213],[.054,.335],[0,.524]])
  ember.oval(0xffec8b,0,.157,.052,.127,.156,.109)
  ember.oval(0xfffbde,0,.151,.107,.078,.129,.074)
  const flame=ember.seal(root)
  flame.position.set(x,1.433,z)
  flame.castShadow=false

  const ore=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const shards=new Sculpt(ore)
  crystal(shards,.338,-.14,.211,1.118,-.087,-.128)
  crystal(shards,.485,.07,.161,.782,-.535,-.128)
  crystal(shards,.212,.107,.135,.66,.18,.23)
  crystal(shards,.34,.297,.116,.435,-.243,.53)
  crystal(shards,-.128,.397,.091,.347,.281,.43)
  shards.seal(root)

  // The stars drift out of the seam. Instances share one small geometry.
  const stars=new T.InstancedMesh(new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial(),22)
  stars.instanceMatrix.setUsage(T.DynamicDrawUsage)
  stars.boundingSphere=new T.Sphere(new T.Vector3(0,2.1,0),1.61)
  for(let i=0;i<stars.count;i++)stars.setColorAt(i,new T.Color([0x77ffff,0xa4ffe1,0xefecff][i%3]))
  root.add(stars)
  const pose=new T.Object3D()
  let light=0
  return (t,dt,power,stage)=>{
    const target=stage>=2?1:stage===1?.56:0
    light=T.MathUtils.damp(light,Math.max(target,power),8,dt)
    const size=Math.max(.003,1-light*2.1)
    flame.visible=size>.008
    flame.scale.set(size,size*(.967+.05*sin(15*t)+.03*sin(22*t)),size)
    flame.rotation.z=.064*sin(7*t)
    ore.emissive.setHex(0x26ccff).multiplyScalar(light*(.69+.11*sin(4*t)+.32*power))
    stars.visible=light>.015
    if(!stars.visible)return
    for(let i=0;i<stars.count;i++){
      const f=(.377*i+t*(.236+.021*(i%5)))%1
      const a=i*2.4+t*1.43+f*2,r=.134+(.2+.51*light)*f
      const scale=(.021+.01*(i%3))*light*sin(PI*f)
      pose.position.set(.39*(1-f)+sin(a)*r,1.58+f*(.82+.79*light),cos(a)*r)
      pose.scale.set(scale,scale*(1.6+.8*power),scale)
      pose.rotation.y=a
      pose.updateMatrix()
      stars.setMatrixAt(i,pose.matrix)
    }
    stars.instanceMatrix.needsUpdate=true
  }
}

function biplane(parent:T.Group,s:Sculpt){
  // Two gently cambered wings, lacquered tips and paired interplane struts.
  for(const y of [-.076,.148]){
    s.oval(ivory,0,y,.083,.761,.036,.171)
    for(const side of [-1,1]){
      s.oval(red,side*.678,y,.083,.133,.035,.103)
      s.bar(brass,side*.568,y,.083,.029,.06,.218)
    }
  }
  for(const side of [-1,1]){
    for(const z of [.026,.15])s.rod(ink,.49*side,.036,z,.013,.226)
    s.rod(copper,.11*side,.098,.09,.014,.157,.014,0,0,-side*.47)
  }
  s.oval(enamel,0,0,-.043,.116,.105,.491)
  s.oval(red,0,-.002,.365,.112,.107,.119)
  s.rod(gold,0,0,.313,.116,.047,.116,PI/2)
  s.oval(ink,0,.092,-.069,.074,.053,.11)
  s.oval(ivory,0,.015,-.426,.281,.023,.101)
  s.oval(red,0,.079,-.438,.023,.122,.084,-.26)
  return s.seal(parent)
}

export function windDial(root:T.Group,s:Sculpt):Animate{
  s.turned(enamel,0,.733,0,[[.382,0],[.347,.117],[.177,.212],[.175,.481],[0,.511]])
  s.rod(brass,0,.919,0,.247,.073,.203)
  s.rod(copper,0,1.741,0,.055,1.26,.044)
  for(const y of [1.53,1.845,2.106])s.rod(gold,0,y,0,.089,.051)
  s.turned(enamel,0,2.163,0,[[.064,0],[.129,.142],[.111,.21],[0,.21]])
  s.seal(root)

  // A sloping compass keeps the graduations legible from the path.
  const face=joint(root,0,1.259,0)
  face.rotation.x=.471
  s.rod(brass,0,0,0,.719,.115,.796)
  s.rod(ink,0,.067,0,.746,.035)
  s.ring(gold,0,.088,0,.771,.031,PI/2)
  s.ring(enamel,0,.089,0,.522,.018,PI/2)
  for(let i=0;i<32;i++){
    const a=tau*i/32
    const major=i%4===0
    s.bar(major?gold:ivory,.637*sin(a),.095,.637*cos(a),
      major?.047:.016,.018,major?.165:.079,0,a)
    if(major)s.rod(i===16?red:brass,.456*sin(a),.104,.456*cos(a),.028,.027)
  }
  s.seal(face)
  const hand=joint(face,0,.156,0)
  for(const side of [-1,1]){
    s.shape(new T.ConeGeometry(.078,.59,4).scale(1,1,.38),
      side>0?red:ivory,side*.363,0,0,0,0,-side*PI/2)
  }
  s.rod(brass,0,0,0,.139,.115,.098)
  s.seal(hand)

  const vane=joint(root,0,1.979,0)
  s.rod(brass,0,0,0,.088,.167)
  s.rod(gold,-.053,0,0,.024,1.661,.024,0,0,PI/2)
  s.shape(new T.ConeGeometry(.139,.338,4).scale(1,1,.4),red,.811,0,0,0,0,-PI/2)
  s.ring(gold,.531,0,0,.088,.018)
  for(const side of [-1,1]){
    s.bar(enamel,-.707,.076*side,0,.416,.122,.044,0,0,-.337*side)
    s.bar(ivory,-.753,.092*side,0,.054,.121,.052,0,0,-.337*side)
  }
  s.seal(vane)

  const plane=biplane(root,s)
  let heading=0,spin=0
  return (t,dt,power,stage)=>{
    heading=T.MathUtils.damp(heading,.48+stage*1.32+.29*sin(t*1.23)+.11*cos(t*2.76),5,dt)
    spin+=dt*power*3.65
    if(power<.045)spin=T.MathUtils.damp(Math.atan2(sin(spin),cos(spin)),0,5,dt)
    hand.rotation.y=heading+spin
    vane.rotation.y=heading+spin
    plane.position.y=2.464+power*(.394+.051*sin(t*4.37))
    plane.rotation.set(-.095*power,heading+spin+PI/2,.24*power*cos(t*3.04),'YXZ')
  }
}
