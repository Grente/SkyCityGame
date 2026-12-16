import * as T from 'three'
import { paint } from './Tree'
import { type World, abs, cos, sin, PI, random, clamp, smooth } from '../world/World'

/** Eight painted field samples. Stems, florets and fern pinnae share the
 * same atlas so mixed flower beds cost only one draw per visible sector. */
function herbarium(){
  const map=paint(1024,512,(ctx,rng)=>{
    function oval(x:number,y:number,rx:number,ry:number,a:number,col:string){
      ctx.beginPath()
      ctx.fillStyle=col
      ctx.ellipse(x,y,rx,ry,a,0,2*PI)
      ctx.fill()
    }
    for(let species=0;species<8;species++){
      ctx.save()
      ctx.translate(species%4*256+128,Math.floor(species/4)*256+252)
      ctx.beginPath()
      ctx.rect(-125,-250,250,250)
      ctx.clip()
      for(let i=0;i<58;i++){
        const x=(rng()-.5)*150
        const h=species<2?80+136*rng():42+78*rng()
        const y=-h+abs(x)*.53
        const lean=x*.32+30*(rng()-.5)
        const stripe=ctx.createLinearGradient(x,0,x,y)
        stripe.addColorStop(0,species===1?'#567634':'#416631')
        stripe.addColorStop(.78,['#85be4d','#9fc351','#a1d856','#79ba57'][i%4])
        stripe.addColorStop(1,i%2?'#cadf6a':'#b9db7f')
        ctx.fillStyle=stripe
        ctx.beginPath()
        ctx.moveTo(x,0)
        ctx.quadraticCurveTo(x+lean*.25,y*.64,x+lean,y)
        ctx.quadraticCurveTo(x+lean*.25+6,y*.6,x+4+rng()*6,0)
        ctx.fill()
      }
      if(species===7){
        for(let i=0;i<7;i++){
          ctx.save()
          ctx.rotate(i*.34-1)
          const h=165+rng()*80-abs(i-3)*46
          for(let j=0;j<14;j++){
            const t=j/14,y=-h*t
            for(const side of [-1,1]){
              oval(side*10,y,23-14*t,4.8-1.9*t,side*-.56,
                ['#3d7f43','#639739','#7eba39','#acd33e'][Math.floor(t*4)])
            }
            oval(0,y,2,10,0,'#688c30')
          }
          ctx.restore()
        }
      }else if(species>1){
        for(let i=0;i<(species===6?4:8);i++){
          const x=(rng()-.5)*184,y=-118-rng()*104
          const r=species===6?6+rng()*3:3.2+rng()*3.8
          ctx.strokeStyle='#698d33'
          ctx.lineWidth=2.4
          ctx.beginPath()
          ctx.moveTo(x*.45,0)
          ctx.quadraticCurveTo(x*.6,y*.62,x,y)
          ctx.stroke()
          oval(x*.74-4,y*.65,12,4,1,'#9ac33f')
          oval(x*.71+9,y*.55,14,5,-.91,'#84bf3a')
          ctx.save()
          ctx.translate(x,y)
          ctx.rotate(rng()-.5)
          ctx.scale(1,.46+.53*rng())
          const petals=['','','#fffdf0','#ffe25c','#a2bcff','#ffaea5','#fffdd7']
          for(let j=0;j<9;j++){
            const a=j*2*PI/9
            oval(cos(a)*r,sin(a)*r,r,r*.52,a,petals[species])
          }
          oval(0,0,r*.66,r*.66,0,species===3?'#c2712b':'#fbbc3c')
          oval(0,-r*.17,r*.42,r*.27,0,'#ffe560')
          ctx.restore()
        }
      }
      ctx.restore()
    }
  })
  return map
}

function fieldTuft(){
  const g=new T.BufferGeometry()
  const positions:number[]=[],uv:number[]=[],normals:number[]=[],index:number[]=[]
  for(let i=0;i<2;i++){
    const a=PI*i/2,x=cos(a)*.5,z=sin(a)*.5
    positions.push(-x,0,-z,x,0,z,x+z*.27,1,z-x*.27,-x+z*.27,1,-z-x*.27)
    uv.push(0,0,1,0,1,1,0,1)
    for(let j=0;j<4;j++) normals.push(0,1,0)
    const k=4*i
    index.push(k,k+1,k+2,k+2,k+3,k)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  return g
}

export function meadow(w:World,clock:T.IUniform<number>){
  const rnd=random(2207)
  const material=new T.MeshLambertMaterial({
    map:herbarium(),side:T.DoubleSide,alphaTest:.39
  })
  material.onBeforeCompile=shader=>{
    shader.uniforms.uBreeze=clock
    shader.vertexShader='uniform float uBreeze; attribute float species;\n'+shader.vertexShader
      .replace('#include <uv_vertex>',`
        #include <uv_vertex>
        vMapUv = (vMapUv+vec2(mod(species,4.),1.-floor(species*.25)))*vec2(.25,.5);
      `)
      .replace('#include <project_vertex>',`
        vec4 plant = instanceMatrix * vec4(transformed,1.);
        float wind=sin(plant.z*.97+plant.x*.48+uBreeze*2.3);
        float gust=sin(plant.x*.73-plant.z*.33+uBreeze*1.17);
        plant.xz+=vec2(.05+.052*wind,.048*gust)*uv.y;
        vec4 mvPosition = modelViewMatrix * plant;
        gl_Position = projectionMatrix * mvPosition;
      `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);')
  }

  type Seed={x:number,y:number,z:number,id:number,size:number}
  const sectors=new Map<number,Seed[]>()
  function plant(x:number,z:number,id:number,size:number){
    const key=Math.floor(x/42)*30+Math.floor(z/42)
    if(!sectors.has(key))sectors.set(key,[])
    sectors.get(key)!.push({x,y:w.ground(x,z)-size*.145,z,id,size})
  }
  // Test occupancy at the patch level. The small shoots vary in height and
  // species at the same location independently from the terrain mesh.
  for(let i=0;i<9300;i++){
    const a=rnd()*2*PI,dist=Math.sqrt(rnd())*217
    const x=cos(a)*dist,z=sin(a)*dist
    if(!w.clear(x,z,1.6))continue
    const flower=rnd()<.17
    const id=flower?2+Math.floor(rnd()*5):rnd()<.88?Math.floor(rnd()*2):7
    for(let k=0;k<7;k++){
      const b=k*2.4,r=rnd()*1.55
      plant(x+cos(b)*r,z+sin(b)*r,k%4===0?1:id,.39+.64*rnd())
    }
  }
  // The banks by the south promenade bloom in ribbons of white and gold.
  for(const side of [-1,1]){
    for(let j=0;j<1140;j++){
      const z=117+72*rnd()
      const x=side*(4.18+.22*sin(z*1.5)+.3*cos(z*.23)+10*rnd()**1.55)
      if(!w.clear(side*Math.max(abs(x),5.67),z))continue
      const belt=sin(x*.61+z*.43)+sin(x*.36-z*.21)
      const shade=rnd()
      const species=shade<.25?6:shade<.56?2:shade<.78?3:shade<.88?4:shade<.95?5:7
      for(let k=0;k<5;k++){
        const dx=k===0?0:rnd()*1.34
        const id=(belt>-.19||k===1)&&k%3!==0?species:k%2
        const size=.32+.49*rnd()+(id>=2?.25:0)
        plant(x+side*dx,z+rnd(),id,size*(.46+.54*smooth(4,5.32,abs(x)+dx)))
      }
    }
  }
  const dummy=new T.Object3D(),color=new T.Color()
  const tuft=fieldTuft()
  const fields:{mesh:T.InstancedMesh,count:number,bounds:T.Sphere}[]=[]
  for(const seeds of sectors.values()){
    if(seeds.length<3) continue
    const g=tuft.clone()
    const count=seeds.length
    const mesh=new T.InstancedMesh(g,material,count)
    const species=new Float32Array(count)
    mesh.name='Garden • field'
    for(let i=count-1;i>=0;i--){
      const pick=Math.floor(rnd()*(i+1))
      const {x,y,z,id,size}=seeds[pick]
      seeds[pick]=seeds[i]
      dummy.position.set(x,y,z)
      dummy.rotation.y=rnd()*PI
      dummy.scale.set(size*1.24,size,size*1.24)
      dummy.updateMatrix()
      mesh.setMatrixAt(i,dummy.matrix)
      mesh.setColorAt(i,color.setRGB(1,.95+rnd()*.15,.79+rnd()*.29).multiplyScalar(.75+rnd()*.52))
      species[i]=id
    }
    g.setAttribute('species',new T.InstancedBufferAttribute(species,1))
    mesh.receiveShadow=true
    mesh.computeBoundingSphere()
    fields.push({mesh,count,bounds:mesh.boundingSphere!})
    w.scene.add(mesh)
  }
  w.tick(()=>{
    const radius=45+w.quality*17
    for(const {mesh,count,bounds} of fields){
      const dist=bounds.distanceToPoint(w.camera.position)
      mesh.visible=dist<radius
      if(mesh.visible)mesh.count=Math.round(count*(.41+.295*w.quality)*clamp(smooth(radius,7,dist)))
    }
  })
}
