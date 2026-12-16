import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {streams,shore,random,sin,cos,PI,smooth,clamp,type World} from './World'
import {pools} from './Courts'

function curtains(w:World){
  const rng=random(9217)
  const uniforms={clock:{value:0},light:{value:w.waterTint}}
  const cascade=new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
    vertexShader:`varying vec2 coord;
    uniform float clock;
    void main(){
      coord=uv;
      vec3 p=position;
      p.x+=.25*sin(uv.y*34.+clock*2.)*uv.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`varying vec2 coord;
    uniform vec3 light;uniform float clock;
    float hash(vec2 p){ return fract(52.982*fract(dot(p,vec2(.06711056,.00583715)))); }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float t=clock;
      float u=coord.x;
      float v=coord.y;
      vec2 p=vec2(u*27.+v*sin(v*15.+t),sqrt(v)*20.-t*2.25);
      float f=noise(p)*.55+.29*noise(2.3*p)+.16*noise(6.*p);
      float a=smoothstep(.04,.49,f-v*.27)*(1.-smoothstep(.38,1.,v))*smoothstep(0.,.15,min(u,1.-u));
      vec3 c=mix(vec3(.09,.48,.65),vec3(1.),smoothstep(.25,.85,f+v*.34));
      gl_FragColor=vec4(c*light,a*(.82-v*.35));
      #include <colorspace_fragment>
    }`
  })
  const pieces:T.BufferGeometry[]=[]
  const foam:number[]=[]
  for(const s of streams){
    for(let j=0;j<4;j++){
      const g=new T.PlaneGeometry(1,1,22,62),p=g.attributes.position
      for(let i=0;i<p.count;i++){
        const u=g.attributes.uv.getX(i)-.5, v=g.attributes.uv.getY(i)
        const d=2+v*(36+4*j)+j*.48-4*(1-smooth(0,.19,v))+v*sin(6*u+j)
        const x=u*s.width*(1.02+v*.64+.023*sin(58*v+j))+.34*sin(15*u+j)+.22*j
        const y=.19-v*v*(220+18*j)+.12*cos(25*u+j)
        p.setXYZ(i,s.x+s.ux*d-s.uz*x,y,s.z+s.uz*d+s.ux*x)
      }
      pieces.push(g)
    }
    for(let i=0;i<620;i++){
      foam.push(s.x,rng(),s.z,s.ux,s.uz,(rng()-.5)*s.width)
    }
  }
  const falls=new T.Mesh(mergeGeometries(pieces),cascade)
  falls.renderOrder=1
  w.scene.add(falls)
  const g=new T.BufferGeometry()
  const data=new T.InterleavedBuffer(new Float32Array(foam),6)
  g.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0))
  g.setAttribute('direction',new T.InterleavedBufferAttribute(data,3,3))
  g.boundingSphere=new T.Sphere(new T.Vector3(0,-95,0),324)
  const spray=new T.Points(g,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`uniform float clock;varying float haze;attribute vec3 direction;
    void main(){
      vec3 p=position;
      float f=fract(p.y+clock*.127);
      float d=f*f;
      float spread=direction.z*(1.32+2.8*d)+sin(p.y*381.)*6.*f;
      p.xz+=direction.xy*(2.+f*46.+8.*sin(p.y*173.))+vec2(-direction.y,direction.x)*spread;
      p.y=-205.*d;
      haze=smoothstep(.0,.5,d)*(1.-smoothstep(.52,1.,d));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((500.+9000.*haze)/max(1.,-mv.z),1.,85.);
    }`,
    fragmentShader:`uniform vec3 light;varying float haze;
    void main(){
      gl_FragColor=vec4(vec3(.78,.94,1.)*light,(1.-smoothstep(0.,.5,length(gl_PointCoord-.5)))*(.18-.15*haze));
      #include <colorspace_fragment>
    }`
  }))
  w.scene.add(spray)
  w.tick(t=>{
    uniforms.clock.value=t
    spray.visible=w.quality!==0
  })
}

export function buildWater(w:World){
  curtains(w)
  // Keep the lake, the channels and every garden pool in a single reflector.
  const pieces=[new T.PlaneGeometry(118,82,80,60).translate(0,-76,0)]
  const lakeCount=pieces[0].attributes.position.count
  for(const {x,z,r,rz} of pools){
    pieces.push(new T.PlaneGeometry(2*r,2*(rz??r),16,16).translate(x,-z,0))
  }
  const basinEnd=pieces.reduce((n,g)=>n+g.attributes.position.count,0)
  for(const s of streams){
    const g=new T.PlaneGeometry(1,1,8,96),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=g.attributes.uv.getX(i)-.5, v=g.attributes.uv.getY(i)
      const [x,z]=s.point(v),r=u*(s.width+2)
      p.setXYZ(i,x-s.uz*r,-z-s.ux*r,0)
    }
    pieces.push(g)
  }
  const geo=mergeGeometries(pieces)
  const p=geo.attributes.position
  // Negative values flag sheltered pools, which have less wind and glare.
  const depth=Array.from({length:p.count},(_,i)=>{
    const d=clamp(-shore(p.getX(i),-p.getY(i))/7)
    return i>=lakeCount&&i<basinEnd?-.78-.22*d:d
  })
  geo.setAttribute('depth',new T.Float32BufferAttribute(depth,1))
  const water=new Reflector(geo,{
    textureWidth:512,textureHeight:320,multisample:0,clipBias:.002,shader:{
      name:'Rain glass',
      uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null},clock:{value:0},light:{value:new T.Color()},useMap:{value:0},
        rings:{value:Array.from({length:4},()=>new T.Vector3(0,0,-5))}},
      vertexShader:`attribute float depth;
      uniform mat4 textureMatrix; uniform float clock;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec3 p=position;
        level=depth;
        p.z=.065+(sin(p.x*2.+p.y+clock*1.7)*.04+cos(p.y*1.2+clock)*.032)*(level<0.?.32:1.);
        vUv=textureMatrix*vec4(p,1.);
        world=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
      fragmentShader:`uniform sampler2D tDiffuse;
      uniform vec3 rings[4];
      uniform float clock,useMap;uniform vec3 light;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec2 p=world.xz;
        float wave=sin(p.x*2.51+p.y*4.+clock)+sin(p.x*.7-p.y*3.87-clock*1.17)+cos(p.y*7.+clock+sin(p.x+.5*clock));
        float wake=0.;
        for(int i=0;i<4;i++){
          float age=clock-rings[i].z;
          if(age<1.8){
            float d=length(p-rings[i].xy)-.16-1.69*age;
            wake+=exp(-abs(d)*4.)*cos(d*25.)*(1.-age/1.8);
          }
        }
        wave+=wake*3.;
        vec3 eye=normalize(cameraPosition-world);
        float fresnel=pow(1.-max(0.,eye.y),3.);
        bool sheltered=level<0.;
        float depth=abs(level);
        vec3 tint=sheltered?mix(vec3(.021,.29,.31),vec3(.009,.079,.16),smoothstep(.78,1.,depth)):
          mix(vec3(.25,.88,.71),vec3(.012,.30,.43),smoothstep(0.,.91,depth));
        vec3 reflection=vec3(.51,.81,1.)*light;
        if(useMap>.5)reflection=texture2D(tDiffuse,vUv.xy/vUv.w+vec2(.009,.015)*wave).rgb;
        vec3 c=mix(tint*light,reflection,(sheltered?.054:.15)+.64*fresnel);
        c+=light*((sheltered?.01:.045)*wave+.83*smoothstep(2.63,2.96,wave)+.22*(1.-smoothstep(.0,.08,depth))+.19*max(0.,wake));
        gl_FragColor=vec4(c,.68+.22*depth);
        #include <colorspace_fragment>
      }`
    }
  })
  water.rotation.x=-PI*.5
  const mat=water.material as T.ShaderMaterial
  mat.transparent=true
  mat.depthWrite=false
  const reflect=water.onBeforeRender.bind(water)
  let age=1000
  water.onBeforeRender=(...args)=>{
    if(mat.uniforms.useMap.value && age>1/(w.quality===2?24:10)){
      reflect(...args)
      age=0
    }
  }
  w.scene.add(water)
  // Keep the view above the one-sided reflection, even underneath the bridge.
  // A separate volume leaves the bridge deck and its apertures independent.
  w.volume(0,0,520,520,-3,.14,(x,z,r)=>{
    if(shore(x,z)>r+.18||w.ground(x,z)===-1000)return
    return [-3,.14]
  })
  const center=new T.Vector3(0,0,76)
  const rings=mat.uniforms.rings.value as T.Vector3[]
  let current=0
  w.tick((t,dt)=>{
    const p=w.player,prev=rings[current]
    if(p.y>=0&&p.y<.42&&t-prev.z>.19&&Math.hypot(p.x-prev.x,p.z-prev.y)>.72&&w.wet(p.x,p.z)){
      current=(current+1)%rings.length
      rings[current].set(p.x,p.z,t)
    }
    age+=dt
    const eye=w.camera.position
    mat.uniforms.useMap.value=Number(w.quality>0&&(eye.distanceTo(center)<94||
      pools.some(q=>(eye.x-q.x)**2+eye.y**2+(eye.z-q.z)**2<50*50)))
    mat.uniforms.clock.value=t
    mat.uniforms.light.value.copy(w.waterTint)
  })
  const rng=random(800),obj=new T.Object3D()
  const stones=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshLambertMaterial(),235)
  const pads=new T.InstancedMesh(new T.CircleGeometry(1,13,.23,PI*1.86),new T.MeshLambertMaterial({side:T.DoubleSide}),88+8*pools.length)
  for(const batch of [stones,pads]){
    const stone=batch===stones
    for(let i=0;i<batch.count;i++){
      if(!stone&&i>=88){
        const j=Math.floor((i-88)/8),pool=pools[j]
        const a=2.4*j+.78*rng(),f=.48+.19*rng()
        obj.position.set(pool.x+pool.r*f*cos(a),.151+.002*(i%8),pool.z+(pool.rz??pool.r)*f*sin(a))
        obj.rotation.set(-PI/2,0,a*4)
        obj.scale.setScalar(.18+.28*rng())
        obj.updateMatrix()
        batch.setMatrixAt(i,obj.matrix)
        batch.setColorAt(i,new T.Color(0x87bc55).multiplyScalar(.65+.69*rng()))
        continue
      }
      const a=rng()*PI*2,r=.79+rng()*(stone?.29:.116),x=52*r*cos(a),z=76+35*r*sin(a),s=stone?.24+rng()*1.11:.12+rng()*.32
      obj.position.set(x,stone?w.ground(x,z)-s*.32:.154,z)
      obj.rotation.set(stone?rng():-PI/2,0,a)
      obj.scale.set(s,s*.81,s*.76)
      obj.updateMatrix()
      batch.setMatrixAt(i,obj.matrix)
      batch.setColorAt(i,new T.Color(stone?0x897953:0x7eae44).multiplyScalar(.5+.6*rng()))
    }
    batch.receiveShadow=true
    w.scene.add(batch)
  }
  w.collider.instances(stones)
  w.interact(0,9,76,7,'俯瞰湖心',()=>'风推着涟漪，湖水沿三道溪流，从云间落下。')
  return ()=>water.dispose()
}
