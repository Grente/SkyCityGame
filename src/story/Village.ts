import * as T from 'three'
import {cos,sin,PI,random,smooth,mix} from '../world/World'
import {Batch,tone,ranges,type P} from './Scenery'

const timber=0x624035,slate=0x384450,iron=0x544344,brass=0xd59754,brick=0xa1543e
const paint=[0xf3cf91,0xecd7b0,0xc3946c,0xd3996b,0xd8ae83]
const tiles=[0xb55439,0x874338,0xd17b45,0x47626a,0x734136]
function grade(x:number,z:number) {
  const d=Math.abs(x+4*sin((z-14)*.046))
  const valley=smooth(8,20,d)
  const h=122+1.93*sin(x*.25)+1.12*sin(z*.3)-z*.18+Math.max(0,d-29)*.45
  return mix(27+cos(z*.07)*9,h,valley)
}

function village(m:Batch,windows:Batch){
  const rand=random(763)
  // A cut in the sloping terraces carries the railway through the pass.
  const p=(x:number,z:number):P=>[x,grade(x,z),z]
  const terrain=new Batch()
  for(let z=-185;z<62;z+=3){
    for(let x=-170;x<170;x+=2){
      const v=p(x,z)
      const c=tone(v[1]>115?0x788349:0x69514a,.76+rand()*.19+.16*sin(z*.13+x*.15))
      c.lerp(new T.Color(0xb7afa2),.63*smooth(122,35,v[1])+.52*smooth(-40,-172,z))
      terrain.face(c,v,p(x,z+3),p(x+2,z+3),p(x+2,z))
    }
  }

  function cottage(x:number,z:number,width:number,h:number,tower:boolean){
    const d=width*(tower?.88:1.04+rand()*.53),r=width*.5
    const y=grade(x,z),a=y+h,peak=a+r*(.76+rand()*.48)
    const haze=new T.Color(0x9db7c5),distance=.58*smooth(-10,-135,z)
    const c=new T.Color(paint[Math.floor(rand()*paint.length)]).lerp(haze,distance)
    const roof=new T.Color(tower?0x4d716d:tiles[Math.floor(rand()*tiles.length)]).lerp(haze,distance*.62)
    m.box(c,x,y-4,z,width,h+4,d)
    m.box(timber,x,a-.29,z,width+.14,.24,d+.12)
    const face=z+d/2
    for(const sign of [-1,1]){
      const g=z+sign*d*.5,beg=z-d*.5-.42,end=face+.42
      m.face(c,[x-r,a,g],[x+r,a,g],[x,peak,g])
      const eave=x+sign*(r+.42)
      m.face(tone(roof,sign===1?.86:1.12),[x,peak+.12,beg],[x,peak+.12,end],[eave,a-.33,end],[eave,a-.33,beg])
      m.beam(timber,[x,peak+.07,end],[eave,a-.38,end],.15)
      m.beam(timber,[eave,a-.38,end],[eave,a-.38,beg],.127)
      if(z>-54)for(let i=1;i<6;i++){
        const f=i/6,rx=mix(x,eave,f),ry=mix(peak+.12,a-.33,f)
        m.beam(tone(roof,.77),[rx,ry,beg],[rx,ry,end],.051,.051,4)
      }
    }
    m.beam(roof,[x,peak+.12,face+.45],[x,peak+.12,z-d/2-.44],.135)
    if(tower){
      m.box(timber,x,a-3.5,z,width+.32,.38,d+.3)
      m.beam(slate,[x,peak,z],[x,peak+3.9,z],.098,.047)
      m.face(0xc1442d,[x,peak+3.8,z],[x-3.6,peak+3.26,z+.3],[x,peak+2.56,z])
      m.beam(iron,[x,a-1.74,face],[x,a-1.74,face+.23],1.35,1.35,20)
      m.beam(0xf8d89a,[x,a-1.74,face+.23],[x,a-1.74,face+.28],1.12,1.12,20)
      m.beam(iron,[x-.52,a-1.19,face+.35],[x,a-1.74,face+.35],.10)
      m.beam(iron,[x,a-1.74,face+.35],[x+.73,a-1.97,face+.35],.09)
    }else{
      m.box(brick,x+r*.49,a,z-.18*d,.86,peak-a+1.35,.85)
      m.box(timber,x+r*.49,peak+1.07,z-.18*d,1.04,.3,1.04)
    }
    for(let i=0;i<h/3;i++){
      const wy=a-2.6-i*2.75
      if(tower&&i<2)continue
      for(const s of [-1,1]){
        const wx=x+s*r*.53
        m.box(timber,wx,wy,face,1.16,1.62,.25)
        const light=new T.Color(rand()>.42?0xffc46c:0x435360).lerp(haze,distance)
        windows.face(light,[wx-.42,wy+.16,face+.142],[wx+.42,wy+.16,face+.142],
          [wx+.42,wy+1.48,face+.142],[wx-.42,wy+1.48,face+.142])
        if(z>-54){
          m.box(timber,wx,wy+.89,face+.152,1.12,.09,.067)
          m.box(timber,wx,wy+.11,face+.152,.076,1.5,.067)
        }
        const side=x-Math.sign(x)*r
        m.box(iron,side,wy,z+s*d*.25,.13,1.58,1.17)
      }
    }
  }
  // Staggered rooflines leave a gap around the central ravine.
  cottage(27,-6,6.2,21,true)
  for(const side of [-1,1])for(let j=0;j<10;j++){
    const z=40-j*18
    if(z>8&&z<28)continue
    for(let k=0;k<9;k++){
      const x=side*(24+9*k+rand()*2)
      if((side>0&&k===0&&Math.abs(z+6)<10)||rand()<.31)continue
      cottage(x,z+rand()*3,4.6+rand()*3.15,4+7*rand(),false)
    }
  }
  for(let i=0;i<365;i++){
    const s=rand()>.5?-1:1
    const x=s*(19+rand()*114),z=rand()*184-147,y=grade(x,z)
    if(z>10&&z<23)continue
    const h=3+rand()*8
    const c=tone(i%3?0x577448:0x315a50,rand()*.39+.74)
    m.beam(timber,[x,y-.9,z],[x,y+h*.43,z],.17,.16)
    m.beam(c,[x,y+.7,z],[x,y+h*.9,z],.17*h,.03,7)
    m.beam(tone(c,1.22),[x,y+h*.38,z],[x,y+h,z],.149*h,.03,7)
  }
  return terrain
}

function railway(group:T.Group,m:Batch){
  const y=129,z=16,w=80
  m.box(timber,0,y-1,z,2*w,1,5.45)
  for(let i=-w;i<w;i+=.95)m.box(0x7e5943,i,y,z,.32,.21,4.62)
  for(const s of [-1,1]){
    m.box(slate,0,y+.18,z+s*1.15,2*w,.18,.19)
    const d=z+s*2.55
    m.box(iron,0,y-5.7,d,2*w,.45,.48)
    for(let j=-w;j<w;j+=5){
      m.beam(brick,[j,y-5.5,d],[j+5,y-.3,d],.19)
      m.beam(brick,[j+5,y-5.5,d],[j,y-.3,d],.19)
      m.box(iron,j,y-5.8,d,.38,5.8,.38)
      m.box(slate,j,y,d,.11,1.31,.11)
    }
    m.box(slate,0,y+1.21,d,w*2,.125,.125)
  }
  for(let i=-36;i<=36;i+=18){
    const h=grade(i,z)-1
    m.box(0x716252,i,h,z,3.3,y-h-5,5.6)
    m.box(0x977652,i,y-7,z,4.7,1.41,6.34)
  }
  const train=new Batch()
  for(let i=0;i<4;i++){
    const x=-i*6.87
    train.box(iron,x,.66,0,6.75,.48,3.1)
    for(const sign of [-1,1])for(const offset of [-1.83,1.83]){
      train.beam(0x252a33,[x+offset,.67,sign],[x+offset,.67,1.53*sign],.69,.69,12)
      train.beam(brass,[x+offset,.67,1.53*sign],[x+offset,.67,1.63*sign],.29,.29,9)
    }
    if(i){
      train.box(i%2?0xa34432:0x37605a,x,1.14,0,5.97,2.43,2.74)
      train.box(slate,x,3.57,0,6.27,.28,3.23)
      for(let k=-2;k<=2;k++)train.box(0xfcd790,x+1.1*k,2.1,1.37,.72,1,.11)
    }
  }
  train.box(0x3d6960,-1.98,1.1,0,2.18,2.86,2.88)
  train.box(0xffcd84,-1.98,2.1,1.46,1.48,1.46,.08)
  train.box(slate,-1.98,3.9,0,2.71,.33,3.22)
  train.beam(0x3a3d42,[-1,2.12,0],[2.96,2.12,0],1.07,1.07,14)
  train.beam(brass,[2.96,2.12,0],[3.19,2.12,0],1.08,.89,14)
  train.beam(slate,[1.8,2.91,0],[1.8,4.39,0],.44,.72,11)
  const locomotive=train.finish(group,'Mountain passenger train')
  const map=document.createElement('canvas')
  map.width=map.height=64
  const ctx=map.getContext('2d')!
  const fade=ctx.createRadialGradient(32,32,0,32,32,32)
  fade.addColorStop(0,'#fffcef')
  fade.addColorStop(.54,'#fffcefbc')
  fade.addColorStop(1,'#fffcef00')
  ctx.fillStyle=fade;ctx.fillRect(0,0,64,64)
  const texture=new T.CanvasTexture(map)
  const steam=Array.from({length:11},()=>{
    const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false}))
    group.add(sprite)
    return sprite
  })
  return (t:number)=>{
    const x=(t*4.8+72)%174-78
    locomotive.position.set(x,y+.36,z)
    locomotive.visible=x<94
    steam.forEach((v,i)=>{
      const f=(t*.27+i/steam.length)%1
      const lift=1.08*sin(23*f-2*t)+.46*cos(5*i)
      v.position.set(x+1.8-f*20,y+4.78+f*(9+lift),z+f*cos(2*t+i))
      v.scale.setScalar(2.2+f*(5.9+1.5*sin(i*4)))
      v.material.opacity=x>94?0:.58*(1-f)
    })
  }
}

function windingHouse(group:T.Group,m:Batch){
  const x=-24,z=8,y=grade(x,z),h=149
  for(const s of [-1,1]){
    const d=z+2.6*s
    for(const sign of [-1,1]){
      m.beam(iron,[x+sign*4.47,y-2,d],[x+sign*1.74,h,d],.43,.31)
      for(let k=0;k<4;k++){
        const a=k/4,b=a+.25
        m.beam(iron,[x+sign*mix(4.47,1.74,a),mix(y,h,a),d],
          [x-sign*mix(4.47,1.74,b),mix(y,h,b),d],.18)
      }
    }
    m.box(timber,x,h-1.62,d,6,.7,.91)
    m.beam(timber,[x-2.2,h,d],[x+2.2,h,d],.24)
    m.rope(slate,.072,18,t=>[x-72*t,h+3.4-15*t-7*sin(t*PI),d])
  }
  m.beam(slate,[x,h,z-4],[x,h,z+4.36],.63,.63,14)
  const wheel=new Batch()
  for(const s of [-1,1]){
    const depth=s*3.43
    wheel.rope(brick,.26,36,t=>[3.55*cos(t*PI*2),3.55*sin(t*PI*2),depth])
    wheel.rope(iron,.23,36,t=>[3.18*cos(t*PI*2),3.18*sin(t*PI*2),depth])
    for(let j=0;j<12;j++){
      const a=j*PI/6
      wheel.beam(brick,[0,0,depth],[3.21*sin(a),3.21*cos(a),depth],.13)
    }
  }
  const mesh=wheel.finish(group,'Turning head sheave')
  mesh.position.set(x,h,z)
  return mesh
}

export function buildVillage(group:T.Group) {
  ranges(group)
  const stone=new Batch(),lights=new Batch()
  village(stone,lights).finish(group,'Quarry terraces')
  const moveTrain=railway(group,stone)
  const wheel=windingHouse(group,stone)
  stone.finish(group,'Southbank mining town')
  lights.finish(group,'Sunlit windows','lamp')
  return (time:number)=>{
    wheel.rotation.z=-time*.28
    moveTrain(time)
  }
}
