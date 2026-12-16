import * as T from 'three'
import {cos,sin,PI,random} from '../world/World'
import {Batch, tone, ranges, type P} from './Scenery'
import {buildTempest} from './Tempest'

const brass=0xd5a05b,wood=0x78412c,rope=0x473939,scarlet=0xad3f2c,teal=0x245963
const ivory=0xffedb5,canvas=0xefce91
const tau=2*PI

// The gas cell narrows at the stern. Sections are panelled fabric with a raised seam per gore.
function envelope(m:Batch){
  const sectors=24,steps=34
  function surface(i:number,j:number,lift=0):P{
    const l=i/steps*PI
    const a=j/sectors*tau
    const r=6.25*sin(l)*(1-.19*cos(l))*(1+.021*sin(j*PI)**2)+lift
    return [-17*cos(l),r*cos(a),.92*r*sin(a)]
  }
  for(let i=0;i<steps;i++){
    for(let j=0;j<sectors;j++){
      let c=i<6||i>=30?teal:ivory
      if(i===6||i===29||i===9||i===26)c=brass
      if(i===7||i===8||i===27||i===28)c=scarlet
      if(i>10&&i<26&&(j===8||j===15))c=teal
      for(let k=0;k<2;k++){
        const a=j+k*.5
        const tint=.99-.043*k-.03*(j%2)-.035*sin(i*2.1)
        m.face(tone(c,tint),surface(i,a),surface(i+1,a),surface(i+1,a+.5),surface(i,a+.5))
      }
    }
  }
  for(const i of [6,9.9,14,18,22,26,30]){
    m.rope(i===6||i===30?brass:wood,.067,48,t=>surface(i,t*sectors,.087))
  }
  for(let j=0;j<sectors;j+=2)m.rope(j%6?0xbfa06c:brass,.052,34,t=>surface(t*steps,j,.044))
  for(const s of [-1,1]){
    for(const i of [9.9,14,18,22,26]){
      const q=surface(i,s*7,.1)
      const x=q[0]*.61
      m.beam(rope,q,[x,-8,1.88*s],.044)
      m.beam(rope,q,[x-2,-8,1.88*s],.042)
      m.beam(brass,q,[q[0],q[1]-.38,q[2]],.13,.081,9)
    }
    // Teal star compass inlaid on a cream panel.
    const center=18
    const emblem=(r:number,a:number):P=>surface(center+r*cos(a)/1.58,s*(6-r*sin(a)/1.67),.27)
    m.rope(teal,.092,48,t=>emblem(1.56,t*tau))
    for(let j=0;j<8;j++){
      const a=j*PI/4
      const tip=emblem(j%2===0?2.34:1.28,a),heart=emblem(0,0)
      m.face(teal,heart,emblem(.54,a-PI/8),tip)
      m.face(brass,heart,emblem(.54,a+PI/8),tip)
    }
  }
  m.beam(brass,[16.6,0,0],[17.4,0,0],1.41,.43,16)
  m.beam(brass,[17.3,0,0],[19.4,0,0],.31,.02,10)
}

function tail(m:Batch){
  for(let j=0;j<4;j++){
    const a=j*PI*.5
    const p=(x:number,r:number):P=>[x,r*cos(a),r*sin(a)]
    const corners=[p(-17,.45),p(-21.8,7.82),p(-18.62,7.63),p(-10.2,2.58)]
    const left=p(-20.65,6.17),right=p(-16.02,6.1)
    m.face(teal,corners[0],left,right,corners[3])
    m.face(scarlet,left,corners[1],corners[2],right)
    for(let i=0;i<4;i++)m.beam(brass,corners[i],corners[(i+1)%4],.095)
    for(let i=1;i<4;i++)m.beam(wood,p(-16.2,1.3),p(-18.62+i*2,7.63-1.2*i),.063)
  }
  m.beam(wood,[-16,0,0],[-19,0,0],1.02,.92,12)
  m.beam(brass,[-19,0,0],[-21.24,0,0],.63,.12,12)
}

function carriage(m:Batch,light:Batch){
  // Planked launch with a raised bow, gunwale and a glazed wheelhouse.
  const hull=(i:number,j:number,s:number):P=>{
    const u=i/11-1, v=j/6
    const x=u*(10+v*1.45)
    const y=-11.49+3.53*v+u*u*1.28+u*.43
    const z=s*Math.pow(Math.max(0,1-u*u),.55)*(.35+Math.sqrt(v)*1.84)
    return [x,y,z]
  }
  for(let i=0;i<22;i++){
    for(const s of [-1,1])for(let j=0;j<6;j++){
      const c=j===5?teal:j===4||j===0?brass:j%2?wood:0x945436
      m.face(tone(c,.91+.05*cos(i*2.4)),hull(i,j,s),hull(i+1,j,s),hull(i+1,j+1,s),hull(i,j+1,s))
    }
    for(const j of [0,6])m.face(j?0xb37748:wood,hull(i,j,-1),hull(i+1,j,-1),hull(i+1,j,1),hull(i,j,1))
    for(const s of [-1,1]){
      const p=hull(i,6,s),q=hull(i+1,6,s)
      const top:P=[p[0],p[1]+.7,p[2]]
      m.beam(brass,p,q,.072)
      m.beam(wood,p,top,.067)
      m.beam(wood,top,[q[0],q[1]+.7,q[2]],.064)
      if(i>=3&&i<=19&&i%2===1){
        const [x,y,z]=hull(i,3.4,s)
        m.beam(brass,[x,y,z-s*.04],[x,y,z+s*.19],.304,.302,12)
        light.beam(0xffc868,[x,y,z+s*.19],[x,y,z+s*.21],.217,.217,12)
      }
    }
  }
  m.box(wood,1,-8,0,10,1.52,3.14)
  m.box(teal,1,-6.62,0,10.57,.26,3.54)
  for(let i=-3;i<=5;i++)light.box(0xffdb94,i,-7.58,0,.81,.86,3.2)
  for(const x of [-8,8])for(const s of [-1,1]){
    m.beam(rope,[x,-7.3,s*1.27],[x*1.69,-.92,s*4.1],.061)
  }
  for(const s of [-1,1]){
    m.beam(wood,[-8,-8,1.8*s],[-15,-7,3.6*s],.14)
    m.beam(brass,[-15,-7,3.6*s],[-17,-5,4.1*s],.087)
  }
}

function engine(m:Batch,parent:T.Group,s:number){
  for(const x of [-5.8,-1.7,2.6]){
    m.beam(wood,[x,-9.1,1.9*s],[-2.45,-7.4,6.12*s],.146)
    m.beam(brass,[x,-8.32,2*s],[-1.84,-6.83,6.34*s],.08)
  }
  m.beam(teal,[-3.8,-7,6.28*s],[.2,-7,6.28*s],.87,.78,14)
  for(let j=0;j<4;j++){
    const x=-3.76+j*.98
    m.beam(brass,[x,-7,6.28*s],[x+.17,-7,6.28*s],.91,.89,14)
  }
  m.beam(wood,[-4.32,-7,6.28*s],[-3.8,-7,6.28*s],.17,.62,12)
  m.beam(brass,[.2,-7,6.28*s],[1.22,-7,6.28*s],.46,.17,12)
  const p=new Batch()
  for(let j=0;j<3;j++){
    const phi=tau*j/3
    const point=(r:number,a:number):P=>[a*.26,r*cos(phi)-a*sin(phi),r*sin(phi)+a*cos(phi)]
    p.face(wood,point(.2,-.1),point(2.94,-.38),point(3.06,.31),point(.2,.14))
    p.face(canvas,point(2.94,-.38),point(3.24,-.29),point(3.29,.13),point(3.06,.31))
  }
  const propeller=p.finish(parent,'Brass-tipped propeller')
  propeller.position.set(.87,-7,6.28*s)
  propeller.castShadow=false
  return propeller
}

function pennant(parent:T.Group){
  const ribbon=new T.PlaneGeometry(1,1,18,1)
  const flag=new T.Mesh(ribbon,new T.MeshLambertMaterial({color:0xbb3a28,side:T.DoubleSide}))
  flag.position.set(-21.78,7.82,0)
  flag.frustumCulled=false
  parent.add(flag)
  return (t:number)=>{
    const p=ribbon.attributes.position
    for(let i=0;i<p.count;i++){
      const u=(i%19)/18
      p.setXYZ(i,-6*u+Number(i%19===18)*.16,-.4*u+(i<19?.22:-.48)*(1-u)+.36*u*cos(u*9-6*t),.86*u*sin(u*12-t*5))
    }
    p.needsUpdate=true
    ribbon.computeVertexNormals()
  }
}

function citadel(group:T.Group){
  const rand=random(970),wall=new Batch()
  const stone=0x766f76,coping=0x928583,shadow=0x3d4c62,lamp=0xffbf7b
  wall.beam(shadow,[0,-116,0],[0,122,0],137,58,16)
  for(let i=0;i<23;i++){
    const a=i/23*tau,r=53
    const x=r*sin(a),z=r*cos(a)
    wall.beam(tone(0x536073,.78+rand()*.42),[x*1.45,12,z*1.45],[x,124+rand()*4,z],13,7,7)
  }
  wall.beam(stone,[0,115,0],[0,143,0],58,53,24)
  wall.beam(coping,[0,141,0],[0,144,0],55,55,24)
  wall.box(0x6d6874,0,135,-4,71,32,34)
  wall.box(coping,0,166,-4,73,2,36)
  for(let i=0;i<12;i++){
    wall.box(shadow,-32+i*5.7,156,13,2,7,1)
    wall.box(coping,-32+i*5.7,167,13,3,3,2)
  }
  function tower(x:number,z:number,r:number,h:number,roof=false){
    wall.beam(stone,[x,120,z],[x,h,z],r+2,r,12)
    wall.beam(shadow,[x,h-6,z],[x,h-4,z],r+.8,r+.8,12)
    wall.beam(coping,[x,h-4,z],[x,h,z],r+1,r+1,12)
    if(roof)wall.beam(shadow,[x,h,z],[x,h+8,z],r+2,r*.55,12)
    for(let i=0;i<12;i++){
      const a=i*tau/12,dx=sin(a),dz=cos(a)
      if(!roof)wall.box(coping,x+r*dx,h,z+r*dz,2,2.2,2)
      for(let k=h-12;k>=Math.max(130,h-22);k-=8){
        const d=r+2*(h-k)/(h-120)
        wall.box(rand()<.22?lamp:shadow,x+d*dx,k,z+d*dz,1.2,3.7,1.2)
      }
    }
  }
  for(let i=0;i<8;i++)tower(50*sin(i*tau/8),50*cos(i*tau/8),8,147+rand()*8)
  tower(-32,0,10,177,true)
  tower(32,0,10,177,true)
  tower(-8,-7,16,188)
  tower(-8,-7,10,196,true)
  wall.beam(shadow,[-8,203,-7],[-8,222,-7],.55,.27)
  wall.face(0xb54439,[-8,222,-7],[-24,219,-7],[-8,215,-7])
  wall.box(shadow,0,122,60,9,10,.7)
  wall.beam(shadow,[0,132,58],[0,132,60.4],4.5,4.5,16)
  return wall.finish(group,'Citadel at the edge of the clouds','matte')
}

export function buildAirship(body:T.Group){
  const m=new Batch(),lights=new Batch()
  envelope(m)
  tail(m)
  carriage(m,lights)
  const props=[engine(m,body,1),engine(m,body,-1)]
  const flutter=pennant(body)
  m.finish(body,'Courier airship')
  lights.finish(body,'Cabin lamps','lamp')
  return (t:number,f=0)=>{
    props[0].rotation.x=t*15+f*8
    props[1].rotation.x=-t*15-f*8
    flutter(t)
  }
}

export function buildVoyage(group:T.Group){
  ranges(group,true)
  const fort=citadel(group)
  const weather=buildTempest(group)
  const body=new T.Group()
  group.add(body)
  const cruise=buildAirship(body)
  return (t:number,f:number,narrow:number)=>{
    fort.position.set(-128+89*narrow,28*narrow,-211)
    weather(t,f,fort.position)
    body.position.set(f*8+1.3*sin(t*.24),173+sin(t*.67)*.78+4*f,-13*f)
    body.rotation.set(.03*sin(t*.69),.36+.14*sin(t*.25)+.45*f,.023*sin(t*.56)+.067*f)
    cruise(t,f)
  }
}
