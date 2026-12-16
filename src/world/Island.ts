import * as T from 'three'
import {ColliderField} from './ColliderField'
import {courtEdge} from './Courts'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {random,sin,cos,hypot,abs,atan2,PI,clamp,smooth,radius,terrain,shell,profile,shore,streams,type World} from './World'

function stoneShader(material:T.MeshLambertMaterial, t:{value:number}){
  material.onBeforeCompile=(s)=>{
    s.uniforms.windTime=t
    s.vertexShader='varying vec3 vLand;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 land=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    land=instanceMatrix*land;
    #endif
    vLand=(modelMatrix*land).xyz;
    #include <project_vertex>`)
    s.fragmentShader=`varying vec3 vLand;
    uniform float windTime;
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 a=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    `+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 p=vLand.xz+vLand.y*vec2(.47,.85);
    float patches=noise(p*.55)+noise(p*1.6)*.6+noise(p*5.1)*.35;
    float line=fract(vLand.y*.27+noise(p*.054)*1.45+patches*.1);
    float cut=1.-.2*smoothstep(.91,1.,line)*(1.-smoothstep(-12.,0.,vLand.y));
    float shade=noise(vLand.xz*.009+vec2(windTime*.018,0.));
    diffuseColor.rgb*=cut*(.78+.22*patches)*(.83+.21*smoothstep(.17,.67,shade));
    `)
  }
}
function geometry(p:number[],c:number[],idx:number[]){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}
export function buildIsland(w:World){
  const rng=random(4801), clock={value:0}
  const rock=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  stoneShader(rock,clock)
  const p:number[]=[],c:number[]=[],idx:number[]=[]
  const N=384,M=114
  const color=new T.Color(),lawn=new T.Color('#40926a')
  const shades=['#817765','#817263','#6f6657','#4a4944','#75614f','#655947','#474037','#645347','#4c4440','#514940','#3a3740','#514743','#4b4242','#41383a','#37373b','#322e33']
  for(let i=0;i<=M+profile.length;i++){
    for(let j=0;j<N;j++){
      const a=j/N*2*PI, k=i-M-1
      const y0=k>=0?profile[k][0]:0
      const r=k<0?radius(a)*i/M:shell(a,y0)
      const x=r*cos(a),z=r*sin(a)
      let h=terrain(x,z)
      if(k<0){
        const v=sin(x*.074+z*.05)+cos(z*.13-x*.045)+sin(x*.29-z*.22)*.38
        color.set('#57974b').lerp(new T.Color('#b9ca59'),clamp(.48+.2*v+.16*rng()))
          .lerp(new T.Color('#b6a475'),smooth(3,-.3,shore(x,z)))
          .multiplyScalar(.86+.16*rng())
        color.lerp(lawn,smooth(6,-2,courtEdge(x,z))*.57)
      }else{
        h=y0+smooth(0,-28,y0)*(sin(a*5+1)*4+sin(a*11)*3+cos(a*31)*1.2+rng()*.8)
        if(k===profile.length-1)h=y0
        if(k===0)h=Math.min(-.15,terrain(x,z)-1)
        color.set(shades[k]).multiplyScalar(.8+.12*sin(a*43)+.09*cos(a*57)+.25*rng())
        if(k<=1)color.lerp(new T.Color(0x507332),clamp(sin(a*22)+.3))
      }
      p.push(x,h,z)
      c.push(color.r,color.g,color.b)
      if(i>0){
        const b=i*N+j, d=i*N+(j+1)%N
        idx.push(b-N,d-N,b,b,d-N,d)
      }
    }
  }
  const base=new T.Mesh(geometry(p,c,idx),rock)
  base.castShadow=base.receiveShadow=true
  w.scene.add(base)
  // The analytic terrain handles the top. Below the rim the rendered vertices
  // have additional vertical relief, so use the real triangles for clearance.
  w.collider.mesh(base.geometry,undefined,M*N*6)
  const chips=new T.DodecahedronGeometry(1,0)
  const chunk=new T.MeshLambertMaterial()
  stoneShader(chunk,clock)
  const scratch=new T.Object3D()
  function batch(count:number,geom:T.BufferGeometry,mat:T.Material,place:(i:number,o:T.Object3D)=>T.Color){
    const item=new T.InstancedMesh(geom,mat,count)
    for(let i=0;i<count;i++){
      scratch.rotation.set(0,0,0)
      const tint=place(i,scratch)
      scratch.updateMatrix()
      item.setMatrixAt(i,scratch.matrix); item.setColorAt(i,tint)
    }
    item.receiveShadow=true; item.castShadow=true; w.scene.add(item)
    return item
  }
  const rockColors=[0x75624b,0x706255,0x574d47,0x5b514e,0x767060,0x5d5855]
  const below:T.Object3D[]=[]
  below.push(batch(1040,chips,chunk,(i,o)=>{
    const a=i*2.39996,y=-9-187*rng(),s=(5+rng()*13)*(1-.0025*abs(y))
    const r=shell(a,y)-s*.21
    o.position.set(r*cos(a),y,r*sin(a))
    o.rotation.set(rng()*.35,-a,rng()*.3-.16)
    o.scale.set(s*.83,Math.min(-y,1.1*s+rng()*22),s*(.65+.56*rng()))
    return color.set(rockColors[Math.floor(rng()*6)]).multiplyScalar(.61+.32*rng()+y*.001)
  }))
  // Broken ochre buttresses anchor the lower city to the stone.
  const shaft=new T.CylinderGeometry(.93,.82,1,10,1)
  below.push(batch(125,shaft,chunk,(i,o)=>{
    const a=i*PI*2/125,r=radius(a)-6,h=21+15*sin(a*6)+rng()*42
    o.position.set(r*cos(a),-h*.5-1.9,r*sin(a))
    o.rotation.set(0,-a,-.13)
    o.scale.set(9,h,6.1)
    return color.set(0xa48b67).multiplyScalar(.7+rng()*.3)
  }))
  for(const group of below)if(group instanceof T.InstancedMesh)w.collider.instances(group)
  const rim=batch(1200,chips,chunk,(i,o)=>{
    const a=i*2.39996,r=radius(a)-1,x=r*cos(a),z=r*sin(a)
    const wet=shore(x,z)<2, s=wet?.001:1+rng()*6
    o.position.set(x,terrain(x,z)-s*.5,z)
    o.scale.set(s, rng()*s*1.65+.01,1.5*s)
    // Cut a berth through the southern lip. Retain all random draws so the
    // rest of the shoreline, hanging roots and debris keep their positions.
    if(z>190&&abs(x)<16){
      o.position.y-=s*.83+1.2
      o.scale.multiplyScalar(.44)
    }
    o.rotation.set(0,-a,.32)
    return color.set([0x4b7537,0x638c3e,0x384f24,0x748f3d][i%4])
  })
  w.collider.instances(rim)
  const roots:T.BufferGeometry[]=[]
  for(let i=0;i<220;i++){
    const start=i<78?-45-rng()*67:0
    const a=i*2.39996
    const len=start?45+rng()*93:9+rng()*38
    const wide=start?.5+rng()*3:.14+rng()*.59
    if(i!==77&&i!==219&&streams.some(s=>hypot(s.x-cos(a)*radius(a),s.z-sin(a)*radius(a))<s.width))continue
    const path:T.Vector3[]=[]
    for(let k=0;k<=9;k++){
      const f=k/9, y=start-len*f
      const angle=a+.11*sin(4*f+a)*f+.015*sin(k*1.77)
      const r=Math.max(shell(angle,y)+6*sin(f*PI)+2,shell(angle,start)-len*f*.43)+rng()*4
      path.push(new T.Vector3(r*cos(angle),y,r*sin(angle)))
    }
    const curve=new T.CatmullRomCurve3(path); const tube=new T.TubeGeometry(curve,20,wide,5,false)
    const center=curve.getSpacedPoints(20)
    for(let j=0;j<20;j++){
      const width=wide*(1-(j/20)**2)
      if(width>.17)w.collider.segment(center[j],center[j+1],width)
    }
    const pos=tube.getAttribute('position')
    for(let j=0;j<pos.count;j++){
      const v=new T.Vector3().fromBufferAttribute(pos,j)
      const q=Math.floor(j/6)/20
      v.lerp(curve.getPointAt(q),q*q)
      pos.setXYZ(j,v.x,v.y,v.z)
    }
    roots.push(tube)
    if(i===77||i===219){
      const mesh=new T.Mesh(mergeGeometries(roots),new T.MeshLambertMaterial({color:i===77?0x593e29:0x47632a}))
      below.push(mesh)
      w.scene.add(mesh)
      roots.length=0
    }
  }
  const debris=batch(42,chips,chunk,(i,o)=>{
    const a=i*2.4,y=-84-rng()*155,r=shell(a,y)+36+95*rng(),s=1+Math.pow(rng(),2)*8
    o.position.set(r*cos(a),y,r*sin(a));o.rotation.set(a,a,0);o.scale.set(s,s*1.24,s*.9)
    return color.set(0x594e46)
  })
  below.push(debris)
  const drifting=new ColliderField(),local=new T.Vector3(),inverse=new T.Matrix4()
  drifting.instances(debris)
  w.collider.moving((p,r)=>{
    if(p.y>-64||p.y< -260)return false
    local.copy(p).applyMatrix4(inverse)
    return drifting.blocked(local.x,local.y,local.z,r)
  })
  w.tick(t=>{
    const {x,y,z}=w.camera.position
    const seeUnderside=y<0||hypot(x,z)>radius(atan2(z,x))-24
    for(const obj of below)obj.visible=seeUnderside
    clock.value=t
    debris.position.y=sin(t*.31)*2
    debris.rotation.y=.023*sin(t*.25)
    debris.updateMatrix()
    inverse.copy(debris.matrix).invert()
  })
}

