import * as T from 'three'
import {sin,cos,random,smooth,type World} from './World'

/** +Z faces the bill. The wing sections meet at the wrist, x = ±0.78. */
function gull(){
  const positions:number[]=[],colors:number[]=[],joints:number[]=[],faces:number[]=[]
  const white=0xfff4d9,pearl=0xcad6da,slate=0x6c889b,ink=0x273e54
  const c=new T.Color()
  function point(x:number,y:number,z:number,color:number,wing=0){
    const ix=positions.length/3
    positions.push(x,y,z)
    c.setHex(color)
    colors.push(c.r,c.g,c.b)
    joints.push(wing)
    return ix
  }

  // Rings along the spine delineate chest, nape, head and tapered bill.
  function hull(x:number,steps:number,rings:number[][]){
    const start=positions.length/3
    for(const [i,[z,y,rx,ry,color]] of rings.entries()){
      for(let k=0;k<steps;k++){
        const a=2*Math.PI*k/steps
        point(x+rx*sin(a),y+ry*cos(a),z,color)
        if(!i)continue
        const l=start+i*steps+k,r=start+i*steps+(k+1)%steps
        faces.push(l-steps,l,r,r,r-steps,l-steps)
      }
    }
  }
  hull(0,10,[[-.51,.034,.01,.01,slate],[-.33,.047,.103,.089,pearl],
    [-.1,.017,.164,.147,white],[.15,.009,.173,.162,white],[.29,.041,.132,.125,white],
    [.37,.106,.116,.118,white],[.47,.115,.104,.103,white],[.54,.106,.044,.059,white]])
  hull(0,6,[[.51,.115,.054,.048,0xe99e39],[.638,.098,.031,.03,0xffc543],[.71,.074,0,0,0xb96825]])
  for(const s of [-1,1]){
    hull(.109*s,6,[[.399,.139,0,0,ink],[.425,.139,.013,.021,0x132433],[.446,.139,0,0,ink]])
    // A cambered, closed leading edge and overlapping primaries.
    let prev=0
    for(const [x,front,back,h,color] of [
      [.092,.22,-.22,.065,white],[.38,.24,-.19,.052,pearl],
      [.78,.155,-.193,.042,slate],[1.04,.073,-.208,.031,slate],
      [1.28,-.08,-.255,.018,ink],[1.52,-.282,-.308,.008,ink]
    ]){
      const n=point(s*x,.056,front,color,1)
      point(s*x,.056+h,.64*front+.36*back,color,1)
      point(s*x,.052,back,color,1)
      point(s*x,.056-h*.57,.64*front+.36*back,pearl,1)
      if(prev)for(let k=0;k<4;k++){
        const j=(k+1)%4
        faces.push(prev+k,n+k,n+j,prev+k,n+j,prev+j)
      }
      prev=n
    }
    for(let k=0;k<11;k++){
      const x=.2+.113*k
      const z=.045-.17*x*x
      const sweep=.024+.144*x, length=.34-.073*x
      const i=point(s*(x-.082),.054,z,slate,1)
      point(s*(x+.072),.052,z,slate,1)
      point(s*(x+sweep+.064),.029,z-length*.76,k<7?pearl:ink,1)
      point(s*(x+sweep),.018,z-length,k<7?white:ink,1)
      point(s*(x+sweep-.076),.034,z-length*.87,k<7?pearl:ink,1)
      faces.push(i,i+1,i+2,i,i+2,i+3,i,i+3,i+4)
    }
  }
  for(let k=-3;k<=3;k++){
    const x=.069*k,z=-.736+.012*Math.abs(k)
    const i=point(x*.26-.05,.056,-.291,slate)
    point(x*.26+.05,.056,-.291,slate)
    point(x+.041,.076,z+.04,pearl)
    point(x,.08,z,white)
    point(x-.044,.076,z+.04,pearl)
    faces.push(i,i+1,i+2,i,i+2,i+3,i,i+3,i+4)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('wing',new T.Float32BufferAttribute(joints,1))
  g.setIndex(faces)
  g.computeVertexNormals()
  return g
}

export function seabirds(w:World){
  const rnd=random(319)
  // Low flight over the lake and the lawn stays north of the gate. Three
  // other flocks use distinct orbits outside the outer arcade and canopy.
  const routes=[
    {count:5,rx:44,rz:24,z:98,y:28.8,phase:1.06,rate:.251,size:.73},
    {count:9,rx:350,rz:345,z:0,y:161,phase:1.69,rate:.039,size:1.57},
    {count:7,rx:387,rz:383,z:0,y:77,phase:-.18,rate:-.033,size:1.41},
    {count:8,rx:319,rz:320,z:0,y:54,phase:3.15,rate:.042,size:1.22}
  ]
  const birds=routes.flatMap((r,group)=>Array.from({length:r.count},(_,i)=>{
    const rank=Math.ceil(i/2),side=i%2?1:-1
    const offset=side*rank*(group?7.26:2.51)
    return {...r,rx:r.rx+offset,rz:r.rz+offset,
      lag:rank*(group?1.42:.46)+rnd()*.14,
      y:r.y+(rnd()-.5)*(group?14:1.7),lift:group?13:7.4,
      size:r.size*(.89+rnd()*.22),seed:rnd()*6.28}
  }))
  const pose=new T.InstancedBufferAttribute(new Float32Array(birds.length*2),2)
  const geometry=gull()
  geometry.setAttribute('pose',pose.setUsage(T.DynamicDrawUsage))
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  material.onBeforeCompile=shader=>{
    // Rotate the forearm around the shoulder, then the primaries around the
    // displaced wrist. The feather tips lag and sweep back on the upstroke.
    shader.vertexShader=`
      attribute float wing;
      attribute vec2 pose;
      vec2 turnWing(vec2 p,float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c)*p;
      }
      vec3 fold(vec3 p,bool isPosition){
        if(wing<0.5)return p;
        float s=sign(position.x);
        bool tip=abs(position.x)>.78;
        vec2 joint=vec2(.095,.056);
        vec2 reach=vec2(.685,0.);
        vec2 v=vec2(s*p.x,p.y);
        if(isPosition)v-=joint+(tip?reach:vec2(0.));
        v=turnWing(v,tip?pose.y:pose.x);
        if(isPosition)v+=joint+(tip?turnWing(reach,pose.x):vec2(0.));
        return vec3(v.x*s,v.y,p.z);
      }
    `+shader.vertexShader
      .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=fold(objectNormal,false);')
      .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=fold(transformed,true);')
      .replace('#include <project_vertex>','#include <project_vertex>\nvColor*=1.-.956*smoothstep(85.,410.,-mvPosition.z);')
  }
  const flock=new T.InstancedMesh(geometry,material,birds.length)
  flock.name='Gulls • lake and outer currents'
  flock.frustumCulled=false
  flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
  w.scene.add(flock)
  const bird=new T.Object3D()
  w.tick(t=>{
    birds.forEach((b,i)=>{
      const a=b.phase+(t-b.lag)*b.rate, s=sin(a),c=cos(a)
      const vx=-b.rx*s*b.rate,vz=b.rz*c*b.rate,vy=-2*b.lift*sin(2*a)*b.rate
      const speed=Math.hypot(vx,vz)
      const bank=Math.atan(b.rx*b.rz*b.rate**3/(9.81*speed))
      const power=smooth(-.36,.68,sin(t*(.79+b.seed*.029)+b.seed)+.11*vy)
      const beat=t*(10.2+b.seed*.39)/Math.sqrt(b.size)+b.seed
      const shoulder=.13+power*sin(beat)*.67
      pose.setXY(i,shoulder,-.085+power*(.89*sin(beat-.64)-.11))
      bird.position.set(b.rx*c,b.y+b.lift*cos(2*a)-.07*power*sin(beat),b.z+b.rz*s)
      bird.rotation.set(-Math.atan2(vy,speed),Math.atan2(vx,vz),bank+.063*cos(t*1.38+b.seed),'YXZ')
      const distance=w.camera.position.distanceTo(bird.position)/b.size
      bird.scale.setScalar(b.size*Math.max(.0001,smooth(.7,3,distance)))
      bird.updateMatrix()
      flock.setMatrixAt(i,bird.matrix)
    })
    pose.needsUpdate=flock.instanceMatrix.needsUpdate=true
  })
}
