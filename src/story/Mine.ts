import * as T from 'three'
import {clamp, cos, PI, random, sin, smooth, type World} from '../world/World'
import {Batch, tone, type P} from './Scenery'

// The drift turns away beyond the third set of posts. Bake the pools of light
// into the stone so no extra shadow maps or real-time lights are needed.
function excavate(group:T.Group){
  const rnd=random(25436),stone=new Batch(),wood=new Batch(),ore=new Batch(),fire=new Batch()
  const bend=(z:number)=>Math.min(14,.012*Math.min(0,z+2)**2)
  const lights:P[]=[[-2.04,2.83,.32],[2.04+bend(-10),3.05,-9.7],[-2.04+bend(-20),3,-19.7]]
  const seams:P[]=[[2.75,1.42,1.1],[-3.08,1.23,-3.6],[2.92,2.6,-6.3],[bend(-13)-2.6,2.4,-13.6],
    [bend(-16)+2.65,1.44,-16],[bend(-24)-2.5,2.15,-24],[-3.2,2.12,5.7]]
  const glows:number[]=[],glowColors:number[]=[],sizes:number[]=[]
  function halo(p:P,col:number,r:number){
    glows.push(...p)
    glowColors.push(...new T.Color(col).toArray())
    sizes.push(r)
  }
  function lightAt(c:number,[x,y,z]:P){
    const tint=tone(c,.43+rnd()*.54)
    for(const [u,v,w] of lights){
      const d=(x-u)**2+(y-v)**2+(z-w)**2
      tint.add(tone(0xff8528,1.7/(1+d*1.4)))
    }
    for(const [u,v,w] of seams){
      const d=(x-u)**2+(y-v)**2+(z-w)**2
      tint.add(tone(0x229dfa,.66/(1+d*1.8)))
    }
    return tint.lerp(new T.Color(0x25477a),smooth(-3,-32,z)*.7)
  }
  let rim:P[]=[]
  const steps=36
  for(let j=0;j<=52;j++){
    const z=15-j,prev=rim
    rim=[]
    for(let i=0;i<steps;i++){
      const a=i/steps*PI*2,r=1+.048*cos(a*8+z*.22)+rnd()*.13
      const x=3.46*r*cos(a)+bend(z)
      const y=Math.max(-.1+rnd()*.09,2.11+3*r*sin(a))
      rim.push([x,y,z+rnd()*.58])
    }
    if(!j)continue
    for(let i=0;i<steps;i++){
      const k=(i+1)%steps
      const col=lightAt(rim[i][1]<0?0x252737:0x253862,rim[i])
      stone.face(col,rim[i],prev[k],prev[i])
      stone.face(tone(col,.62+rnd()*.68),rim[i],rim[k],prev[k])
    }
  }
  stone.box(0x19325a,bend(-37),-1,-36,15,11,1)
  for(let j=0;j<420;j++){
    const z=10-rnd()*40,x=bend(z)+(j%2?1:-1)*(1.06+rnd()*1.98)
    const r=.04+rnd()**2*.37
    stone.beam(lightAt(0x324571,[x,0,z]),[x,-.18,z],[x+r*.26,r*.74,z],r,r*.62,6)
  }
  for(let i=0;i<=8;i++){
    const z=5-5*i,x=bend(z)
    const c=lightAt(0x805136,[x,2,z])
    wood.box(c,x,3.85,z,6.7,.36,.44)
    for(const s of [-1,1]){
      const u=x+2.59*s
      wood.beam(lightAt(0x805232,[u,2,z]),[u,0,z],[u,3.97,z],.27,.24,8)
      wood.beam(c,[u,2.52,z],[x+s*1.32,3.95,z],.16,.14,8)
      wood.box(0x263044,u,.02,z,.52,.43,.55)
      for(const y of [.49,2.58,3.62]){
        wood.beam(0x2a3036,[u,y,z],[u,y+.11,z],.29,.29,8)
        wood.beam(0x927667,[u,y+.06,z+.21],[u,y+.06,z+.3],.035,.035,8)
      }
      wood.rope(0x15182b,.034,10,f=>[x+s*1.79,3.68-.59*sin(f*PI),z+5*f])
    }
  }
  for(let j=0;j<62;j++){
    const z=10-j*.72,x=bend(z),dx=bend(z-.72)-x
    wood.box(lightAt(0x553d38,[x,0,z]),x,-.06,z,2.07,.145,.27)
    for(const s of [-1,1]){
      const u=x+s*.69
      wood.box(0x252936,u,.07,z,.18,.04,.32)
      wood.beam(0x20273a,[u,.12,z],[u+dx,.12,z-.72],.072,.072,6)
      wood.beam(lightAt(0x8395a9,[u,.18,z]),[u,.18,z],[u+dx,.18,z-.72],.046,.046,6)
    }
  }
  for(const [x,y,z] of lights){
    wood.beam(0x2c2030,[x,y+.17,z],[x,4,z],.022,.022,7)
    wood.beam(0x81523b,[x,y+.17,z],[x,y+.34,z],.248,.095,10)
    wood.beam(0x745840,[x,y-.27,z],[x,y-.17,z],.14,.2,10)
    for(const s of [-1,1])wood.box(0x552922,x+.137*s,y-.18,z+.07,.023,.39,.03)
    fire.beam(0xffdb78,[x,y-.17,z],[x,y+.17,z],.144,.12,12)
    halo([x,y,z+.16],0xffa337,2.4)
    halo([x,y,z+.18],0xffe589,.83)
  }
  for(const [x,y,z] of seams){
    const sign=Math.sign(x-bend(z))
    halo([x-sign*.16,y,z+.3],0x167aff,3.25)
    for(let j=0;j<42;j++){
      const f=(j/41-.5)*2,h=y+f*.93+.27*sin(f*7)+rnd()*.36,k=z+f*1.4+rnd()*.39
      const u=bend(k)+sign*(2.98+f*.35+rnd()*.28)
      const r=.022+rnd()**3*.108,len=.074+r*.8+rnd()*.29
      const tip:P=[u-len*sign,h+.04+rnd()*.38,k+.19]
      stone.beam(lightAt(0x284167,[u,h,k]),[u,h,k],[u+sign*1.04,h-.18,k],r*2.44,r*5,6)
      ore.beam(tone(0x359cff,.58+rnd()*.6),[u,h,k],tip,r*.98,r*.81,6)
      ore.beam(j%3?0x84efff:0xcaefff,tip,[tip[0]-.13*sign,tip[1]+.075,tip[2]+.04],r*.81,.001,6)
      halo(tip,0x4dafff,r*6)
    }
  }
  stone.finish(group,'Basalt galleries','matte')
  wood.finish(group,'Timbers and mine railway','matte')
  fire.finish(group,'Oil lamps','lamp')
  const crystals=ore.finish(group,'Mineral veins','lamp')
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(glows,3))
  g.setAttribute('tint',new T.Float32BufferAttribute(glowColors,3))
  g.setAttribute('size',new T.Float32BufferAttribute(sizes,1))
  const power={value:1}
  const mist=new T.Points(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{power},
    vertexShader:`attribute vec3 tint;attribute float size;varying vec3 vTint;uniform float power;
      void main(){
        vTint=tint*(tint.b>tint.r?power:1.);
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(700.*size/max(.1,-p.z),1.,640.);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying vec3 vTint;
      void main(){
        float f=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(vTint,.75*pow(max(0.,1.-f),3.));
        #include <colorspace_fragment>
      }`
  }))
  group.add(mist)
  return (t:number,age:number)=>{
    power.value=.17+.83*smooth(.04,1.33,age)*(.89+.11*sin(t*2.54))
    crystals.material.color.setScalar(power.value)
  }
}

export function buildMine(w:World){
  const group=new T.Group()
  group.name='Mine • the luminous vein'
  group.visible=false
  group.position.y=125
  w.scene.add(group)
  let light:ReturnType<typeof excavate>|undefined
  return (visible:boolean,t:number,age:number)=>{
    group.visible=visible
    if(!visible)return
    light??=excavate(group)
    light(t,age)
    const c=w.camera,narrow=clamp((1.1-c.aspect)*1.66),approach=smooth(0,5.5,age)
    c.position.set(.22*sin(t*.22),126.55+.07*cos(t*.32),8.26+3.5*narrow-1.14*approach)
    c.lookAt(.67+.65*approach,126.66,-6.9)
    c.fov=51+25*narrow
    c.updateProjectionMatrix()
    c.projectionMatrix.elements[9]=-.249
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    c.updateMatrixWorld()
  }
}
