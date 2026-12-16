import * as T from 'three'
import {cos,sin,random,PI,mix,smooth,type World} from './World'
import {auroraGrain,auroraShader} from './Aurora'

const poses=[
  {top:0x437fbe,mid:0x9fcfee,horizon:0xffdfbb,lit:0xfff0d4,dim:0x9eabc7,sun:0xffcf8a,sky:0xffe2c7,soil:0x9ba1bd,power:2.9,fill:1.6,dir:[-1,.45,-.16],far:2620},
  {top:0x246dba,mid:0x349bda,horizon:0xc5ebfa,lit:0xfffff6,dim:0x81abd9,sun:0xffefcb,sky:0xfffcf4,soil:0xabbcd9,power:2.87,fill:1.38,dir:[-.84,.84,.54],far:3720},
  {top:0x3a498b,mid:0xdc7977,horizon:0xffbd70,lit:0xffdb99,dim:0x975e81,sun:0xff9d51,sky:0xffc899,soil:0xa89aca,power:3.55,fill:1.28,dir:[.97,.32,-.49],far:3100},
  {top:0x040c24,mid:0x122353,horizon:0x4c7098,lit:0x7997c3,dim:0x1e2e52,sun:0x91baff,sky:0x95b9ff,soil:0x536fae,power:.95,fill:.78,dir:[.44,.67,-.55],far:2090},
  {top:0x030819,mid:0x0d1839,horizon:0x26436c,lit:0x689abc,dim:0x152246,sun:0x92e4ff,sky:0x8ed9f6,soil:0x796fad,power:1.03,fill:.85,dir:[.44,.67,-.55],far:2110}
]
const presets=poses.map(p=>({...p,dir:new T.Vector3(...p.dir).normalize(),top:new T.Color(p.top),mid:new T.Color(p.mid),horizon:new T.Color(p.horizon),lit:new T.Color(p.lit),dim:new T.Color(p.dim),sun:new T.Color(p.sun),sky:new T.Color(p.sky),soil:new T.Color(p.soil)}))
const plane=new T.PlaneGeometry(1,1)
// Share the existing noise maps and day/night uniforms with the island's
// low clouds. These are added later so they hide with the city in a cutaway.
const cloudBanks=new WeakMap<World,T.ShaderMaterial[]>()
export function buildAtmosphere(w:World,renderer:T.WebGLRenderer){
  const rng=random(40),sun=new T.DirectionalLight(),hemi=new T.HemisphereLight()
  sun.castShadow=true
  sun.shadow.normalBias=.15
  sun.shadow.bias=-.00028
  Object.assign(sun.shadow.camera,{near:5,far:950,left:-255,right:255,bottom:-255,top:255})
  sun.shadow.camera.updateProjectionMatrix()
  const fog=new T.Fog(0xc5ebfa,260,2350)
  w.scene.fog=fog
  w.scene.add(sun,sun.target,hemi)
  const uni={
    topSky:{value:new T.Color()},mid:{value:new T.Color()},horizon:{value:fog.color},night:{value:0},
    lit:{value:new T.Color()},dim:{value:new T.Color()},angle:{value:new T.Vector3()},time:{value:0}
  }
  const sky=new T.Mesh(new T.SphereGeometry(4000,32,20),new T.ShaderMaterial({
    uniforms:{...uni,aurora:{value:0},grain:{value:auroraGrain()}},side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 ray;
    uniform vec3 topSky,mid,horizon,lit,dim,angle;
    uniform float time,night;
    ${auroraShader}
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float noise(vec2 p){
      vec2 u=fract(p); u=u*u*(3.-2.*u); p=floor(p);
      return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);
    }
    float fbm(vec2 p){
      float n=0.; float k=.54;
      for(int i=0;i<5;i++){n+=noise(p)*k; k*=.48; p=mat2(1.7,1.23,-1.23,1.7)*p;}
      return n;
    }
    void main(){
      vec3 d=normalize(ray);
      float h=max(0.,d.y);
      vec3 c=mix(horizon,mid,smoothstep(-.19,.125,d.y));
      c=mix(c,topSky,smoothstep(.04,.43,h));
      float align=max(0.,dot(d,angle));
      if(d.y>0.){
        vec2 uv=d.xz/(d.y+.08);
        float cloud=fbm(uv*vec2(1.55,4.)+time*.006);
        c=mix(c,lit,(.41-.35*aurora)*smoothstep(.49,.88,cloud)*smoothstep(0.,.22,h));
        vec2 angles=vec2(atan(d.x,d.z),asin(min(h,1.)));
        vec2 s=angles*85.;
        float star=smoothstep(.962,1.,hash(floor(s)))*(1.-smoothstep(.0,.12,length(fract(s)-.5)));
        c+=night*star*smoothstep(0.,.11,h)*(.74+.26*cos(s.x+time));
        if(aurora>.001){
          vec3 light=curtain(angles.x,angles.y,0.)+curtain(angles.x,angles.y,1.);
          c+=aurora*light*smoothstep(0.,.065,h)*(1.-smoothstep(.78,.99,h));
        }
      }else{
        vec2 uv=(cameraPosition.xz+d.xz*(cameraPosition.y+315.)/max(.001,-d.y))*.003+time*.009;
        float cloud=fbm(uv);
        vec3 sea=mix(dim,lit,smoothstep(.29,.71,cloud));
        c=mix(c,sea,smoothstep(.015,.36,-d.y));
      }
      c+=lit*((1.-.85*aurora)*(.17*pow(align,5.)+.48*pow(align,130.))+1.2*smoothstep(.9992,.99945,align));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  }))
  // Draw the procedural sky after opaque geometry, before transparent clouds.
  // Depth rejection skips the noise octaves behind terrain and architecture.
  sky.renderOrder=100
  sky.frustumCulled=false
  w.scene.add(sky)
  const tex=new T.TextureLoader()
  const cloudUrls=['/clouds/bank0.png','/clouds/bank1.png','/clouds/bank2.png','/clouds/bank3.png','/clouds/bank4.png']
  const clouds=cloudUrls.map(url=>new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms:{...uni,bank:{value:tex.load(url)}},
    vertexShader:`varying vec2 vUv;varying float distanceToCloud;
      void main(){
        vUv=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        distanceToCloud=length(mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`varying vec2 vUv;varying float distanceToCloud;
      uniform vec3 lit,dim,horizon;
      uniform sampler2D bank;
      uniform float time;
      void main(){
        vec2 uv=vUv+.005*vec2(sin(vUv.y*23.+time*.16),cos(vUv.x*18.+time*.11));
        vec4 c=texture2D(bank,uv);
        float opacity=c.a*smoothstep(0.,55.,distanceToCloud);
        vec3 col=mix(dim,lit,smoothstep(.05,1.,c.r));
        col=mix(col,horizon,.7*smoothstep(630.,2520.,distanceToCloud));
        gl_FragColor=vec4(col,opacity);
        #include <colorspace_fragment>
      }`
  }))
  cloudBanks.set(w,clouds)
  const banks:{mesh:T.Mesh,x:number,y:number,speed:number,lod:number}[]=[]
  function cloud(x:number,y:number,z:number,size:number,lod=0){
    const mesh=new T.Mesh(plane,clouds[banks.length%5])
    mesh.position.set(x,y,z)
    mesh.scale.set(size,size*(.36+.19*rng()),1)
    w.scene.add(mesh)
    banks.push({mesh,x,y,speed:.5+rng(),lod})
  }
  for(let i=0;i<46;i++){
    const a=i*2.4,r=1500+520*rng()
    cloud(cos(a)*r,-225+rng()*245,sin(a)*r,480+rng()*770,i%3===0?1:0)
  }
  for(let i=0;i<74;i++){
    const a=i*2.4,r=310+780*rng()
    cloud(cos(a)*r,-309+rng()*112,sin(a)*r,360+rng()*550,i%3)
  }
  for(let i=0;i<16;i++){
    const a=i*2.4,r=269+190*rng()
    cloud(cos(a)*r,-178+rng()*85,sin(a)*r,90+rng()*174,i%2)
  }
  cloud(-334,-69,192,342)
  cloud(345,-76,150,374)
  cloud(115,-183,179,227)
  cloud(-170,-139,151,161)
  cloud(-59,-126,332,252)
  cloud(280,-99,343,319)
  cloud(24,-176,274,233)
  cloud(-540,-66,-320,460)
  cloud(550,154,-420,590)
  // Vanishing, broken ridges at the horizon.
  const islands=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshLambertMaterial({color:0x56717a}),110)
  const dummy=new T.Object3D()
  for(let i=0;i<110;i++){
    const a=Math.floor(i/11)*2.4,r=2490+175*cos(a*7),s=24+rng()*64
    dummy.position.set(cos(a)*r+rng()*95,-122+42*sin(a*4)-s*.74,sin(a)*r+rng()*74)
    dummy.scale.set(s*.7,s*1.53,s*.82)
    dummy.rotation.set(.13,a,.32)
    dummy.updateMatrix()
    islands.setMatrixAt(i,dummy.matrix)
  }
  w.scene.add(islands)
  let mode=1,q=-1,dirty=true,ending=false,elapsed=0
  const aurora=sky.material.uniforms.aurora
  function step(t:number,dt:number){
    const p=presets[ending?4:mode],f=dirty?1:1-Math.exp(-dt*(ending?1.55:2))
    if(ending){
      elapsed=dirty?4:Math.min(4,elapsed+dt)
      aurora.value=smooth(.9,3.9,elapsed)
    }else aurora.value*=1-f
    if(q!==w.quality){
      q=w.quality
      const size=[1024,2048,4096][q]
      sun.shadow.mapSize.set(size,size)
      sun.shadow.map?.dispose()
      sun.shadow.map=null
      renderer.shadowMap.needsUpdate=true
    }
    w.night=mix(w.night,mode===3?1:0,f)
    uni.night.value=w.night
    uni.time.value=t
    uni.topSky.value.lerp(p.top,f)
    uni.mid.value.lerp(p.mid,f)
    uni.lit.value.lerp(p.lit,f)
    w.waterTint.copy(uni.lit.value)
    uni.dim.value.lerp(p.dim,f)
    uni.angle.value.lerp(p.dir,f).normalize()
    fog.color.lerp(p.horizon,f)
    fog.far=mix(fog.far,p.far,f)
    sun.position.copy(uni.angle.value).multiplyScalar(500)
    sun.color.lerp(p.sun,f)
    sun.intensity=mix(sun.intensity,p.power,f)
    hemi.color.lerp(p.sky,f)
    hemi.groundColor.lerp(p.soil,f)
    hemi.intensity=mix(hemi.intensity,p.fill,f)
    sky.position.copy(w.camera.position)
    for(const {mesh,x,y,speed,lod} of banks){
      mesh.visible=q>=lod
      if(!mesh.visible)continue
      mesh.position.x=x+sin(t*.012*speed)*72
      mesh.position.y=y+sin(t*.032*speed)*10
      mesh.quaternion.copy(w.camera.quaternion)
    }
    dirty=false
  }
  step(0,0)
  w.tick(step)
  return (i:number,instant=false,finale=false)=>{
    mode=i
    dirty=instant
    ending=i===3&&finale
    if(!ending)elapsed=0
  }
}

export function driftingMist(w:World){
  const sky=cloudBanks.get(w)
  if(!sky)return
  const {lit,dim,time,bank}=sky[1].uniforms
  const material=new T.ShaderMaterial({
    uniforms:{lit,dim,time,bank,tracer:sky[3].uniforms.bank},
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec2 veil;
      varying vec2 vUv;
      varying vec2 drift;
      void main(){
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vUv=uv;
        drift=vec2(veil.x*smoothstep(17.,83.,-mv.z),veil.y);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform sampler2D bank,tracer;
      uniform vec3 lit,dim;
      uniform float time;
      varying vec2 drift,vUv;
      void main(){
        float a=drift.y+time*.15;
        vec2 p=vUv+vec2(.024*sin(a+vUv.y*5.),.076*cos(vUv.x*9.+a*.81)+.037*sin(vUv.x*19.-a));
        vec4 cloud=texture2D(bank,p);
        vec4 thread=texture2D(tracer,vec2(1.-p.x,p.y+.08*sin(a+p.x*8.)));
        float edge=sin(3.14159*vUv.x)*sin(3.14159*vUv.y);
        float opacity=drift.x*edge*(.68*cloud.a+.37*thread.a);
        gl_FragColor=vec4(mix(dim,lit,.46+.48*cloud.r),opacity);
        #include <colorspace_fragment>
      }`
  })
  // Height, depth, length, thickness, crossing time, initial phase, density.
  // Split each bank into an uneven succession of wisps with a common wind.
  const paths=[
    [-63,237,175,66,121,.815,.45],
    [-19,213,143,41,99,.17,.36],
    [19,112,117,25,115,.055,.29],
    [46,48,154,31,129,.76,.25],
    [84,-72,194,47,158,.31,.3],
    [10,-218,151,39,103,.52,.34]
  ]
  const count=paths.length*3
  const veil=new T.InstancedBufferAttribute(new Float32Array(count*2),2)
  const geometry=plane.clone()
  geometry.setAttribute('veil',veil.setUsage(T.DynamicDrawUsage))
  const mist=new T.InstancedMesh(geometry,material,count)
  mist.name='Island • low cloud ribbons'
  mist.frustumCulled=false
  mist.instanceMatrix.setUsage(T.DynamicDrawUsage)
  w.scene.add(mist)
  const sprite=new T.Object3D()
  w.tick(t=>{
    let i=0
    for(const [y,z,width,height,period,start,density] of paths){
      const f=(t/period+start)%1
      const life=Math.min(1,f*8,(1-f)*8)
      for(let j=0;j<3;j++){
        const a=t*.079+start*37+j*4.7
        sprite.position.set((f-.5)*730-j*width*.31,
          y+4*sin(a)+j*height*.155,z+10*sin(a*.47)+j*12)
        sprite.quaternion.copy(w.camera.quaternion)
        sprite.rotateZ(.093*sin(a*.26))
        sprite.scale.set(width*(1+.12*sin(a)),height/(1+j*1.13),1)
        sprite.updateMatrix()
        mist.setMatrixAt(i,sprite.matrix)
        veil.setXY(i++,density*life*(.81+.19*cos(a*.69))/(1+j*.38),start*32+j*3)
      }
    }
    veil.needsUpdate=mist.instanceMatrix.needsUpdate=true
  })
}


