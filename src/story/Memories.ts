import * as T from 'three'
import {random,smooth,sin,type World} from '../world/World'
import {Sculpt} from '../characters/Sculpt'

// A crystal cut to match the diamond on the start screen.
export function pendant(parent:T.Object3D){
  const mount=new Sculpt(new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.28}))
  const gold=0xffd67c
  mount.ring(gold,0,.90,0,.118,.035)
  mount.turned(0xc98939,0,0,0,[[.157,.614],[.174,.662],[.109,.724],[.075,.858],[0,.874]],1)
  mount.ring(gold,0,.659,0,.164,.022,Math.PI/2)
  for(const s of [-1,1]){
    const outline=new T.CatmullRomCurve3([
      new T.Vector3(0,.832,0),new T.Vector3(s*.24,.412,0),new T.Vector3(.43*s,-.048,0),
      new T.Vector3(.23*s,-.53,0),new T.Vector3(0,-.925,0)
    ])
    mount.shape(new T.TubeGeometry(outline,26,.022,6),gold,0,0,0)
    mount.oval(gold,.43*s,-.048,0,.047,.06,.05)
  }
  mount.oval(gold,0,-.885,0,.06,.092,.056)
  mount.seal(parent).castShadow=false
  const g=new T.LatheGeometry([new T.Vector2(0,-.848),new T.Vector2(.295,-.226),
    new T.Vector2(.354,-.056),new T.Vector2(.314,.132),new T.Vector2(0,.803)],9).toNonIndexed()
  const colors=[],v=g.getAttribute('position')
  for(let i=0;i<v.count;i++){
    const a=Math.floor(i/3)*2.39
    const c=new T.Color(0x1140ac).lerp(new T.Color(0x42faff),.41+.27*sin(a)-v.getY(i)*.36)
    if(i%3===0)c.multiplyScalar(.51)
    if(i%3===1)c.lerp(new T.Color(0xe0ffff),.3)
    colors.push(c.r,c.g,c.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const stone=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}))
  parent.add(stone)
  const glow=new T.Mesh(new T.PlaneGeometry(5.6,5.6),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{power:{value:1}},
    vertexShader:`varying vec2 point;
      void main(){
        point=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 point;uniform float power;
      void main(){
        float r=length(point),a=atan(point.y,point.x);
        float s=pow(max(0.,1.-r*2.),3.)*(.81+.19*sin(a*15.+r));
        gl_FragColor=vec4(.16,.7,1.,s*power);
      }`
  }))
  glow.position.z=-.41
  parent.add(glow)
  const rng=random(41),dots=new Float32Array(180)
  const dust=new T.BufferGeometry(),attr=new T.BufferAttribute(dots,3)
  dust.setAttribute('position',attr)
  const phase=Array.from({length:dots.length/3},()=>[rng(),rng()*6.28,rng()])
  const motes=new T.Points(dust,new T.PointsMaterial({color:0xc7ffff,size:.029,depthWrite:false,blending:T.AdditiveBlending}))
  motes.frustumCulled=false
  parent.add(motes)
  return (t:number,flash:number)=>{
    glow.material.uniforms.power.value=1.02+.32*sin(t*2.4)+flash
    stone.rotation.y=t*.72
    parent.rotation.set(.11*sin(t*1.5),.34*sin(t),-.15+.12*sin(t*.83))
    for(let i=0;i<phase.length;i++){
      const [z,a,r]=phase[i]
      const h=(z+t*.21)%1,radius=(.65+.74*r)*sin(h*Math.PI)
      attr.setXYZ(i,Math.cos(a+t)*radius,(h-.5)*3,sin(a+t)*radius)
    }
    attr.needsUpdate=true
  }
}

// Photograph the actual island into a small render target once, before the
// overture replaces the city. The print is a piece of scenery with its own UVs.
export function souvenir(w:World,renderer:T.WebGLRenderer,card:T.Group){
  const target=new T.WebGLRenderTarget(768,512,{samples:2})
  const c=new T.PerspectiveCamera(39,1.5,.4,5500)
  c.position.set(256,122,760)
  c.lookAt(0,-20,0)
  const previous=renderer.getRenderTarget()
  try{renderer.setRenderTarget(target);renderer.render(w.scene,c)}
  finally{renderer.setRenderTarget(previous)}
  const paper=new T.Mesh(new T.PlaneGeometry(3.25,2.32),new T.ShaderMaterial({
    uniforms:{photo:{value:target.texture},opacity:{value:1}},
    vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D photo;uniform float opacity;varying vec2 p;
      void main(){
        vec2 uv=(p-vec2(.038,.084))*vec2(1.08225,1.16);
        vec3 pix=texture2D(photo,uv).rgb;
        float l=dot(pix,vec3(.299,.587,.114));
        float dust=fract(sin(dot(floor(p*2200.),vec2(5.781,17.711)))*43758.);
        vec3 col=vec3(1.,.875,.64);
        if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
          col=mix(vec3(.085,.054,.041),vec3(.98,.86,.64),min(1.,l*1.18));
          col*=1.-.75*dot(uv-.5,uv-.5);
        }
        gl_FragColor=vec4(col*(.94+.11*dust),opacity);
        #include <colorspace_fragment>
      }`
  }))
  card.add(paper)
  return target
}

export function buildMemories(w:World,renderer:T.WebGLRenderer){
  const mount=new T.Group(),card=new T.Group(),gem=new T.Group()
  w.scene.add(mount)
  mount.add(card,gem)
  mount.visible=false
  let print:T.WebGLRenderTarget|undefined
  let sparkle:ReturnType<typeof pendant>|undefined
  function remember(){
    print??=souvenir(w,renderer,card)
    sparkle??=pendant(gem)
  }
  function frame(beat:number,t:number,age:number){
    mount.visible=beat===0||beat===1
    if(!mount.visible)return
    const c=w.camera
    mount.position.copy(c.position)
    mount.quaternion.copy(c.quaternion)
    const h=2*4*Math.tan(c.fov*Math.PI/360)
    const catchStone=beat===1?smooth(0,1.03,age):0
    gem.visible=catchStone<1
    if(gem.visible){
      const y=.133+.016*sin(t*1.48)+.196*(1-smooth(0,1.7,age))*(1-beat)
      gem.position.set(0,(y-.44*catchStone)*h,-4)
      gem.scale.setScalar(h*(.098+.052*catchStone)*(1-catchStone**3))
      sparkle?.(t,catchStone*3)
    }
    const rise=beat===1?smooth(.36,1.55,age):0
    card.visible=rise>0
    if(card.visible){
      card.scale.setScalar(h*Math.min(.20,c.aspect*.246)*rise)
      card.position.set(0,h*(.13-.49*(1-rise)+.007*sin(1.31*t)),-4)
      card.rotation.set(-.093+.016*sin(.53*t),.057*sin(.66*t),.052-.18*(1-rise))
    }
  }
  return {remember,frame,dispose:()=>print?.dispose()}
}
