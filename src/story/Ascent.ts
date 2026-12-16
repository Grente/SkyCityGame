import * as T from 'three'
import {crownGarden,paint} from '../nature/Tree'
import {cos,sin,PI,random,smooth,type World} from '../world/World'
import {Batch,tone,type P} from './Scenery'

const tau=2*PI
const polar=(a:number,r:number,h:number):P=>[cos(a)*r,h,sin(a)*r]

/** A small hanging orchard. Broken finials and the green rim echo the outer aqueduct. */
function orchard(parent:T.Group){
  const rand=random(553),m=new Batch()
  const rim=(a:number)=>25+1.8*sin(5*a)+1.4*cos(7*a)+.73*sin(19*a)
  for(let i=0;i<92;i++){
    const a=tau*i/92,b=tau*(i+1)/92
    const edge=(angle:number)=>polar(angle,rim(angle),-.4+sin(angle*13)*.87)
    const p=edge(a),q=edge(b)
    m.face(tone(0x86b83e,.77+rand()*.4),[0,.18,0],q,p)
    const u=polar(a,19,-5),v=polar(b,19,-5)
    m.face(tone(0x567a38,.7+rand()*.5),p,q,v,u)
    m.face(tone(0x594333,.7+rand()*.4),u,v,polar(b,8,-10),polar(a,8,-10))
    // Strands drape below the terrace, keeping the central pendulum clear.
    const span=6+rand()**1.25*24
    const root=(f:number)=>polar(a+.08*sin(f*5+a*7),rim(a)-6*f+1.7*sin(f*8),p[1]-span*f)
    let last=p
    for(let j=1;j<=13;j++){
      const next=root(j/13)
      m.beam(i%3?0x654836:0x506f38,last,next,.065+(14-j)*.044,.065+(13-j)*.044)
      last=next
    }
    if(i%4===0) {
      const r=rim(a)-3,h=3+rand()*5
      m.beam(0xc99c62,polar(a,r,-1),polar(a,r,h),1.14,.82,8)
      m.beam(0xf1d497,polar(a,r,h),polar(a,r,h+.42),1.09,1.06,8)
      m.beam(0x448f7d,polar(a,r,h+.42),polar(a,r,h+2.1),1.04,.12,8)
    }
    for(let j=0;j<5;j++){
      const angle=a+rand()*.083,r=rim(angle)-rand()*3
      const y=1+rand()*2
      m.beam(tone(0x88bf39,.61+rand()*.52),polar(angle,r,-.95),polar(angle,r+1,y),1.89,.2)
      if(rand()<.45)m.beam(0xffe797,polar(angle,r+1,y-.3),polar(angle,r+1,y+.36),.43,.12)
    }
  }
  for(let j=0;j<3;j++){
    const r=18-j*3.5
    m.rope(j===1?0x277d7b:0xe4b555,.65,64,t=>polar(t*tau,r,-5.4-j*1.61))
  }
  m.beam(0x255063,[0,-11,0],[0,-8,0],6,12,24)
  m.finish(parent,'The suspended orchard')
}

function pendant(parent:T.Group){
  const stone=new Batch(),brass=new Batch()
  for(let j=0;j<8;j++){
    const a=j*PI/4,b=a+PI/4
    const p=polar(a,6.7,1.6),q=polar(b,6.7,1.6),r=polar(a+.26,5,-3.6),s=polar(b+.26,5,-3.6)
    stone.face([0x8affff,0xe2fffe,0x5ae3ff,0x24baff][j%4],p,q,[0,10,0])
    stone.face(j%2?0x27c8ff:0x76ecff,p,q,r)
    stone.face(j%2?0x1882ee:0x17edff,r,s,q)
    stone.face(j%2?0x1362d8:0x2ea8ff,r,s,[0,-12,0])
    brass.rope(0xe8b457,.21,23,t=>polar(a+t*.23,3+9.6*sin(PI*t),11-t*24))
  }
  brass.rope(0xffd88b,.26,54,t=>polar(t*tau,3,-13))
  brass.beam(0xf0b560,[0,-13,0],[0,-16,0],1.56,.08,10)
  const mount=brass.finish(parent,'Copper calyx')
  const jewel=stone.finish(parent,'Eight-sided rain seed','lamp')
  const halo=paint(128,128,c=>{
    const gradient=c.createRadialGradient(64,64,0,64,64,64)
    gradient.addColorStop(0,'#c8ffff')
    gradient.addColorStop(.31,'#28f4ffc0')
    gradient.addColorStop(1,'#237aff00')
    c.fillStyle=gradient
    c.fillRect(0,0,128,128)
  })
  const flare=new T.Sprite(new T.SpriteMaterial({
    map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending
  }))
  mount.position.y=flare.position.y=-21
  parent.add(flare)
  return (t:number)=>{
    jewel.position.y=-21+.58*sin(t*1.4)
    jewel.rotation.y=t*.31
    mount.rotation.y=-t*.09
    flare.scale.setScalar(46+4*sin(t*1.9))
  }
}

function rise(parent:T.Group){
  const clock={value:0},tree=new T.Group()
  tree.scale.set(.51,.36,.48)
  parent.add(tree)
  crownGarden(tree,clock)
  orchard(parent)
  const light=pendant(parent)
  const rand=random(453),sparks=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),210)
  const motes=Array.from({length:sparks.count},(_,i)=>{
    sparks.setColorAt(i,new T.Color(i%3===0?0x87ffff:0xffea92))
    return {a:rand()*tau,r:7+rand()**2*53,f:rand(),speed:.041+rand()*.057}
  })
  const pose=new T.Object3D()
  sparks.frustumCulled=false
  parent.add(sparks)
  return (t:number)=>{
    clock.value=t
    light(t)
    for(let i=0;i<motes.length;i++){
      const m=motes[i],f=(m.f+t*m.speed)%1
      const size=(.14+.21*cos(t*2+i)**2)*sin(PI*f)
      pose.position.set(...polar(m.a+t*.083+f,m.r*(1+.52*f),20-99*f))
      pose.rotation.set(f*3,m.a,t*.6)
      pose.scale.set(size,size*2.3,size)
      pose.updateMatrix()
      sparks.setMatrixAt(i,pose.matrix)
    }
    sparks.instanceMatrix.needsUpdate=true
  }
}

/** Light sailplane with a swept gull wing, open ribs, twin tail booms and a wind pennant. */
export function buildSailplane(parent:T.Group){
  const m=new Batch()
  const oak=0x6f3c28,teal=0x176775,gold=0xfbb444,cream=0xffefbf,red=0xc74127
  for(const s of [-1,1]){
    const wing=(u:number,v:number):P=>[
      2.68-2.9*u*u-(4.45-3.62*u**1.73)*v,
      .38+.58*sin(PI*u)+u**5*1.33+.33*sin(PI*v)*(1-u)-v*.16,11*s*u]
    for(let i=0;i<18;i++){
      const u=i/18,b=(i+1)/18
      for(let j=0;j<6;j++){
        const v=j/6,k=(j+1)/6
        const cloth=i>15?teal:i===15?gold:i===13||i===14?red:j===0?teal:j===5?gold:cream
        m.face(tone(cloth,i%2?1:.95),wing(u,v),wing(b,v),wing(b,k),wing(u,k))
      }
      m.beam(oak,wing(u,0),wing(b,0),.062,.05)
      if(i%2===0)m.rope(0xb27840,.034,6,t=>wing(u,t))
    }
    const strut:P=[-.7,-1.02,.58*s]
    m.beam(oak,strut,wing(.62,0),.056)
    m.beam(oak,strut,wing(.62,.79),.056)
    m.beam(oak,[.85,1.77,0],wing(.71,.36),.025)
    m.beam(oak,wing(.21,.39),[-7.63,.51,2.31*s],.18,.084,8)
    m.face(teal,[-5.82,.48,2.31*s],[-7.95,.47,2.31*s],[-8.32,2.28,2.31*s],[-7.23,2.12,2.31*s])
    m.face(gold,[-7.23,2.12,2.31*s],[-8.32,2.28,2.31*s],[-8.45,2.54,2.31*s])
    m.face(cream,[-6.25,.51,0],[-6.95,.54,3.84*s],[-8.13,.53,3.53*s],[-7.89,.5,0])
    m.beam(oak,[-.15,-1.11,.38*s],[-2.71,-1.48,.39*s],.09)
  }
  m.beam(teal,[-3.1,-.41,0],[2,-.28,0],.29,1.03,12)
  m.beam(cream,[2,-.28,0],[3.73,-.32,0],1.03,.41,12)
  m.beam(red,[3.73,-.32,0],[4.49,-.31,0],.42,.04,10)
  m.beam(oak,[-1.56,.32,0],[.85,1.77,0],.07)
  m.beam(oak,[2.5,.36,0],[.85,1.77,0],.07)
  m.face(red,[.85,1.77,0],[-2.08,1.44,0],[-1.48,1.91,0],[-2.47,2.25,0])
  return m.finish(parent,'Wind swift')
}

function sailplane(parent:T.Group){
  const frame=new T.Group()
  parent.add(frame)
  const plane=buildSailplane(frame)
  plane.material.transparent=true
  plane.material.forceSinglePass=true
  // The pass starts in the tangent plane of the garden at the chapter cut.
  frame.rotation.y=.183
  return (time:number,aspect:number)=>{
    // Wide frames can already see the wingtip at the cut. Fade into haze before culling.
    plane.material.opacity=smooth(0,.32,time)*smooth(45,31,time)
    frame.visible=plane.material.opacity>0
    if(!frame.visible)return
    const narrow=Math.min(1,aspect/.94)
    const turn=smooth(.1,5.3,time)
    plane.position.set(-34*narrow+14.5*(1-Math.exp(-.26*time))/.26,
      134.15-.63*time+.5*sin(1.65*time),210-4.1*time-15.4*time*turn)
    plane.rotation.set(.54-.43*turn+.12*sin(time*1.45),.34+1.14*turn,-.052,'YZX')
  }
}

export function buildAscent(w:World){
  const set=new T.Group(),garden=new T.Group()
  set.name='Orchard of first light'
  set.visible=false
  set.add(garden)
  w.scene.add(set)
  let animate:ReturnType<typeof rise>|undefined
  let glide:ReturnType<typeof sailplane>|undefined
  return (show:boolean,elapsed:number)=>{
    set.visible=show
    if(!show)return
    animate??=rise(garden)
    animate(elapsed)
    const c=w.camera, f=1-Math.exp(-elapsed*.109)
    const farewell=smooth(7,14,elapsed)
    if(elapsed>7)glide??=sailplane(set)
    glide?.(elapsed-7,c.aspect)
    const height=74+117*f+1.15*sin(elapsed*.56)
    garden.position.y=height
    garden.rotation.y=.17+elapsed*.025
    // Keep the skyline and crystal clear of the lower caption even in portrait.
    const distance=236+18*f+151*farewell,angle=.45-.5*f
    const extent=Math.max(202,162/c.aspect)*(1+.115*f+.48*farewell)
    c.position.set(distance*sin(angle),height+20-42*f,distance*cos(angle))
    c.lookAt(0,height+11,0)
    c.fov=T.MathUtils.radToDeg(2*Math.atan(.5*extent/distance))
    c.updateProjectionMatrix()
    c.projectionMatrix.elements[9]=-.235-.084*f-.046*farewell
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    c.updateMatrixWorld()
  }
}
