import * as T from 'three'
import {joint,contactShadow,Sculpt} from '../characters/Sculpt'
import {pendant,souvenir} from '../story/Memories'
import {buildAirship} from '../story/Voyage'
import {buildSailplane} from '../story/Ascent'
import {Batch,type P} from '../story/Scenery'
import {sin,cos,PI,random,smooth,type World} from '../world/World'
import {boarding,winds,type Goal} from './Journey'
import {launchDuration,launchPose,launchScale} from './Launch'

const tau=PI*2,gold=0xf6bd61,bronze=0x955c30,teal=0x175862,ivory=0xffedc4
type Motion=(t:number,f:number,active:boolean)=>void
const carved=()=>new Sculpt(new T.MeshLambertMaterial({vertexColors:true}),.11)

function shadow(parent:T.Group,x:number,z:number){
  const shade=contactShadow()
  shade.name='Contact patch'
  shade.position.y=.017
  shade.scale.set(x,1,z)
  shade.material.opacity=.52
  parent.add(shade)
  return shade
}

function aura(parent:T.Group,y:number){
  const glow=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{opacity:{value:1}},
    vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float opacity;
      void main(){
        float d=max(0.,1.-2.*length(p));
        gl_FragColor=vec4(.05,.61,1.,opacity*d*d*d);
      }`
  }))
  glow.position.y=y
  parent.add(glow)
  return glow
}

function daisies(parent:T.Group,count:number){
  const bunch=carved()
  for(let i=0;i<count;i++){
    const a=i*2.4,x=.24*cos(a),z=.19*sin(a),h=.38+.09*sin(i*4)
    bunch.rod(0x436433,x,h/2,z,.012,h,.008)
    for(const s of [-1,1])bunch.oval(0x83ad49,x+s*.085,h*.56,z,.136,.017,.048,0,.48,.42*s,6)
    for(let k=0;k<8;k++){
      const b=k*PI/4
      bunch.oval(0xfff8dd,x+.069*cos(b),h+.063*sin(b),z-.03*sin(b),.086,.039,.021,-.48,0,b,7)
    }
    bunch.oval(0xffb02c,x,h+.01,z+.019,.047,.047,.027)
  }
  return bunch.seal(parent)
}

function easel(parent:T.Group){
  const rack=new Batch(),oak=0x6d432d
  for(const s of [-1,1]){
    rack.beam(oak,[s*.55,0,.16],[s*.15,1.83,-.18],.048,.036,8)
    rack.box(gold,s*.45,.79,.075,.055,.079,.09)
  }
  rack.beam(oak,[0,0,-.55],[0,1.36,-.16],.041,.042,8)
  rack.box(oak,0,.76,0,1.54,.067,.25)
  rack.box(gold,0,.81,.12,1.55,.026,.032)
  rack.finish(parent,'Brass-edged easel')
  const frame=joint(parent,0,1.37,.025)
  const mount=carved()
  mount.bar(teal,0,0,-.036,1.64,1.2,.057)
  for(const s of [-1,1]){
    mount.bar(gold,s*.807,0,0,.033,1.18,.045)
    mount.bar(gold,0,s*.586,0,1.64,.033,.045)
    for(const v of [-1,1])mount.bar(bronze,s*.768,v*.55,.032,.075,.075,.013,0,0,.785)
  }
  mount.seal(frame)
  return frame
}

function geode(parent:T.Group):Motion{
  const rand=random(736),rocks=carved(),ore=new Batch()
  for(let i=0;i<24;i++){
    const a=i*2.4,d=.24+rand()*.51,size=.18+rand()*.17
    rocks.shape(new T.DodecahedronGeometry(size,0).scale(1,.72,.78),
      [0x47536e,0x275564,0x576483,0x4b5261][i%4],d*cos(a),.072+rand()*.09,d*sin(a),a,a*.4)
  }
  rocks.seal(parent)
  for(let i=0;i<17;i++){
    const a=i*2.4,d=i===0?0:.18+rand()*.38
    const r=.216-.14*d,h=1.55-1.96*d+.21*rand()
    const at=(j:number,l:number,k:number):P=>[
      d*cos(a)*(1+.65*l)+r*k*cos(j*PI/3),.08+h*l,d*sin(a)*(1+.65*l)+r*k*sin(j*PI/3)]
    for(let j=0;j<6;j++){
      const a=at(j,.76,.84),b=at(j+1,.76,.84)
      ore.face([0x1251ab,0x21bcff,0x186ede,0x1f95f6][j%4],at(j,0,1),at(j+1,0,1),b,a)
      ore.face(j%2?0xb1ffff:0x5be7ff,a,b,at(j,1,0))
    }
  }
  const veins=ore.finish(parent,'Azure geode','lamp')
  return (t,f)=>{
    veins.material.color.setScalar(.72+.21*sin(t*2)+3*sin(f*PI))
    veins.scale.y=1+.19*sin(f*PI)
    veins.position.y=.37*f*f
  }
}

function beacon(parent:T.Group):Motion{
  const base=carved()
  base.rod(teal,0,.076,0,.61,.15,.54)
  base.ring(gold,0,.15,0,.48,.033,PI/2)
  for(let i=0;i<6;i++){
    const a=i*PI/3
    base.shape(new T.OctahedronGeometry(.12).scale(1,2.2,1),gold,.48*cos(a),.25,.48*sin(a))
  }
  base.seal(parent)
  const tower=joint(parent)
  const light=new T.Mesh(new T.CylinderGeometry(.14,.36,9,24,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{opacity:{value:1},clock:{value:0}},
    vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float clock;uniform float opacity;
      void main(){
        float stripe=pow(.5+.5*cos(p.x*31.416+p.y*14.-clock*3.),4.);
        vec3 tint=mix(vec3(.016,.49,1.),vec3(.67,1.,1.),stripe);
        gl_FragColor=vec4(tint,opacity*(.55+.42*stripe)*(1.-smoothstep(.28,1.,p.y)));
        #include <colorspace_fragment>
      }`
  }))
  light.position.y=4.6
  tower.add(light)
  const hoops=new Batch()
  for(let i=0;i<3;i++)hoops.rope(i===0?0xbfffff:0x6ceaff,.024,36,f=>
    [.44*cos(f*tau),.28+i*.68+.14*sin(f*tau),.44*sin(f*tau)])
  const waves=hoops.finish(tower,'Signal ripples','lamp')
  return (t,f)=>{
    light.material.uniforms.clock.value=t
    waves.rotation.y=1.8*t
    waves.position.y=.24+.24*sin(2*t)+4*f
    tower.scale.set(1+.22*sin(3*t)+f,1+f,1+.22*sin(3*t)+f)
  }
}

function gate(parent:T.Group):Motion{
  const frame=joint(parent,0,2.75,0),mounts=new Batch(),light=new Batch()
  const ring=(a:number,r:number,z=0):P=>[r*cos(a),r*sin(a),z]
  for(let i=0;i<8;i++){
    const a=i*PI/4
    const tip=ring(a,1.096),foot=ring(a,.935),left=ring(a-.041,1),right=ring(a+.041,1)
    mounts.face(gold,left,tip,foot)
    mounts.face(ivory,tip,right,foot)
    mounts.rope(teal,.017,14,t=>ring(a+.039+t*(PI/4-.078),1))
  }
  mounts.finish(frame,'Eight points of the wind compass','lamp')
  light.rope(0x90fcff,.009,92,t=>ring(t*tau,.97,.014))
  for(let i=0;i<4;i++){
    const a=i*PI/2
    light.rope(i%2?ivory:0x18edff,.012,21,t=>ring(a+t*1.25,.91+.026*t,.05*sin(t*PI)))
    light.rope(0x50dafa,.009,21,t=>ring(a+.58+t*.91,1.05-.01*t,-.04))
  }
  const gust=light.finish(frame,'Swirling wind currents','lamp')
  return (t,f,active)=>{
    const r=1+.009*sin(t*3)+.34*f
    frame.scale.set(3.56*r,2.55*r,2.55)
    gust.rotation.z=t*(active?1.19:.44)+3*f
    gust.material.color.setScalar((active?1.18:.74)+1.4*sin(f*PI))
  }
}

function memorial(parent:T.Group):Motion{
  const marker=carved(),limestone=0xd5c4a1
  marker.bar(0x677f72,0,.106,0,1.52,.21,.93)
  marker.bar(limestone,0,.265,0,1.32,.136,.74)
  marker.bar(0x8d9077,0,.417,0,1.1,.17,.57)
  marker.bar(limestone,0,.956,0,1,1.08,.36)
  marker.rod(limestone,0,1.48,0,.5,.376,.5,PI/2)
  marker.rod(teal,0,1.42,.186,.38,.044,.38,PI/2)
  marker.ring(gold,0,1.42,.217,.354,.022)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    marker.shape(new T.OctahedronGeometry(1).scale(.046,i%2?.088:.136,.035),
      ivory,.162*sin(a),1.42+.162*cos(a),.22,0,0,-a)
  }
  for(let i=0;i<3;i++)marker.bar(0x7c816d,0,.95-i*.1,.185,.59-i*.11,.026,.018)
  for(let i=0;i<14;i++)marker.oval(0x758d3a,-.5+.18*sin(i*1.6),1.45-i*.091,.226,.106,.051,.03,0,.31,i*.83,7)
  marker.seal(parent)
  const bouquet=joint(parent,0,.3,.4)
  daisies(bouquet,4)
  return (_,f)=>{
    bouquet.visible=f>0
    bouquet.scale.setScalar(smooth(0,.26,f))
    bouquet.position.set(.33*sin(f*PI),.27+1.51*(1-smooth(.1,.66,f)),.39+.3*(1-f))
    bouquet.rotation.z=.52+.51*smooth(.43,.8,f)
  }
}

function knot(parent:T.Group):Motion{
  const halves=[-1,1].map(s=>{
    const strand=carved()
    strand.rod(bronze,s*.71,.62,0,.077,1.24)
    strand.rod(gold,s*.71,1.24,0,.102,.075)
    strand.oval(teal,s*.71,1.31,0,.095,.104,.095)
    for(let i=0;i<3;i++)strand.ring(0xd39a4e,s*.71,.94+i*.088,0,.106,.046,PI/2)
    const curve=new T.CatmullRomCurve3([
      [-.71,1.13,0],[-.42,1.05,.02],[-.17,1.22,.09],[.14,1.31,-.08],
      [.23,1.07,-.14],[.12,.83,-.02],[-.08,.9,.12],[-.34,.85,.05],
      [-.59,.68,0],[-.51,.21,.28]
    ].map(([x,y,z])=>new T.Vector3(s*x,y,z*s)))
    strand.shape(new T.TubeGeometry(curve,64,.071,9),s>0?0xd38740:0xf2c778,0,0,0)
    for(let i=1;i<32;i++){
      const p=curve.getPoint(i/32),n=curve.getTangent(i/32)
      const band=new T.TorusGeometry(.069,.006,4,9)
      band.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),n))
      strand.shape(band,bronze,p.x,p.y,p.z)
    }
    return strand.seal(parent)
  })
  return (_,f)=>{
    const k=smooth(0,.75,f)
    halves.forEach((m,i)=>{
      m.position.x=(i?1:-1)*k*.62
      m.rotation.z=(i?-1:1)*k*.46
      m.position.y=-.36*k
    })
  }
}

type Actor={
  root:T.Group
  closing:number
  duration:number
  update:(t:number,progress:number,active:boolean)=>void
}

// A single box spanning the propellers would hide the ship as soon as
// someone walks onto the gangway. Test each section in local coordinates.
function hullClearance({x,y,z}:T.Vector3){
  const depth=Math.abs(z)
  const outside=(lo:number,hi:number)=>Math.max(lo-x,0,x-hi)
  const span=(lo:number,hi:number,bottom:number,top:number,width:number)=>
    Math.hypot(outside(lo,hi),Math.max(bottom-y,0,y-top),Math.max(0,depth-width))
  return Math.min(
    span(-28,-10,-8.3,8.6,8),                    // fins and pennant
    span(-11.6,11.6,-11.65,-5.4,2.27),          // carriage
    span(-6,2.75,-9.3,-6,7.36),                 // engines and braces
    Math.hypot(outside(.76,.98),Math.max(0,Math.hypot(y+7,depth-6.28)-3.31)),
    Math.hypot(outside(-17.3,19.6),Math.max(0,Math.hypot(y,depth/.92)-6.65)),
    span(-14,14,-8.1,-1,1.94+.62*(y+8)),       // sloping rigging
  )
}

// Only the parked glider occupies the pier. The same sections keep the
// camera clear without treating the space behind the wings as solid.
const gliderParts=[
  [-3.1,5.45,-1.85,2.47,1.06], // fuselage
  [-1.8,2.68,-.05,1.77,11],    // wings
  [-8.45,-5.82,.44,2.54,3.85], // tail
  [-7.7,.8,.35,1.1,2.48]       // booms
].map(([lo,hi,bottom,top,width])=>new T.Box3(new T.Vector3(lo,bottom,-width),new T.Vector3(hi,top,width)))
function gliderClearance(p:T.Vector3){
  let d=Infinity
  for(const part of gliderParts)d=Math.min(d,part.distanceToPoint(p))
  return d
}

// Reuse the story models at garden scale.
export function buildProps(w:World,renderer:T.WebGLRenderer){
  const layer=joint(w.scene)
  layer.name='Journey keepsakes'
  const cache=new Map<string,Actor>(),playing=new Set<Actor>()
  let photo:T.WebGLRenderTarget|undefined
  let active:Actor|undefined,departing:Actor|undefined,disposed=false

  function create(g:Goal,z:number):Actor{
    const root=joint(layer,g.x,w.height(g.x,z),z)
    root.name='Journey • '+g.id+' '+z
    root.visible=false
    let anchor=root,clearance=.95,duration=1.25
    let animate:Motion
    if(g.id==='gem'){
      const stone=joint(root)
      shadow(root,1.4,1.2)
      const sparkle=pendant(stone)
      clearance=.83
      animate=(t,f)=>{
        stone.position.y=1.54+.104*sin(t*1.9)+.61*f
        stone.scale.setScalar(.57*(1+.3*sin(f*PI))*(1-.97*f**3))
        sparkle(t,2.4*sin(f*PI))
      }
    }else if(g.id==='photo'){
      // The old print is taken from the actual world, once per session.
      root.rotation.y=Math.atan2(g.landing.x-g.x,g.landing.z-g.z)
      root.translateZ(1.46)
      root.position.y=w.height(root.position.x,root.position.z)
      shadow(root,2.04,1.5)
      const frame=easel(root),card=joint(frame,0,0,.01)
      photo=souvenir(w,renderer,card)
      card.scale.setScalar(.48)
      clearance=1.03
      animate=(t,f)=>{
        frame.position.y=1.37+.52*f
        frame.rotation.set(-.106-.12*sin(PI*f),.019*sin(t),.08*f)
      }
    }else if(g.id==='ore'){
      shadow(root,2.3,2.2)
      animate=geode(root)
      clearance=1.1
    }else if(g.id==='ship'){
      anchor=joint(root)
      const fly=buildAirship(anchor)
      // The prompt stays on the inlaid deck compass. The gondola sits
      // broadside to the gangway, between the cliff and the aqueduct.
      anchor.scale.setScalar(1.2)
      duration=6.3
      animate=(t,f)=>{
        fly(t,f)
        // Rise clear of the quay and its railings before banking out to sea.
        const run=Math.max(0,(f-.28)/.72),turn=smooth(.28,.8,f)
        anchor.position.set(-4.65+100*run*run,16.16-root.position.y+.108*sin(1.6*t)+69*f**1.58,
          216.8-z+155*run*run*run)
        anchor.rotation.set(.005*sin(t)+.065*turn,-1.22*turn,.005*sin(t*.84)+.138*smooth(.24,.68,f))
      }
    }else if(g.id==='signal'){
      animate=beacon(root)
      clearance=.71
    }else if(g.id==='storm'){
      animate=gate(root)
      duration=.71
    }else if(g.id==='grave'){
      root.rotation.y=.45
      shadow(root,2.16,1.8)
      animate=memorial(root)
      duration=2.24
    }else if(g.id==='rescue'){
      root.rotation.y=-.32
      shadow(root,2.45,1.18)
      animate=knot(root)
    }else if(g.id==='farewell'){
      anchor=joint(root)
      const hull=buildSailplane(anchor)
      anchor.scale.setScalar(launchScale)
      launchPose(anchor,0)
      anchor.updateWorldMatrix(true,false)
      for(const part of gliderParts){
        const box=part.clone().applyMatrix4(anchor.matrixWorld)
        const {x,z}=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
        // If tracking was enabled on the vacant deck, let the traveller step out.
        const inside=box.clone().expandByVector(new T.Vector3(.35,0,.35))
        inside.min.y-=1.88
        w.volume(x,z,size.x,size.z,box.min.y,box.max.y,()=>
          active?.root===root&&!inside.containsPoint(w.player)?[box.min.y,box.max.y]:undefined)
      }
      duration=launchDuration
      const shade=shadow(root,6.9,3.3)
      const keel=shadow(root,2.4,5.7)
      animate=(_,f)=>{
        launchPose(anchor,f)
        hull.material.color.setScalar(1+1.12*w.night)
        shade.position.z=keel.position.z=anchor.position.z
      }
    }else{
      anchor=joint(root)
      buildSailplane(anchor)
      anchor.scale.setScalar(.182)
      shadow(root,3.98,2.39)
      duration=2.18
      const flowers=daisies(root,4)
      animate=(t,f)=>{
        const fly=smooth(0,.73,f)
        flowers.scale.setScalar(.12+.92*fly)
        anchor.position.set(-2.6*fly,.422+.035*sin(t*2)+2.4*fly,-1.3*fly)
        anchor.rotation.set(.07*sin(t*1.3)+fly*.26,1.05+1.43*fly,.063+.25*fly)
      }
    }

    const glow=g.id==='ore'||g.id==='signal'?aura(root,g.id==='ore'?.98:1.3):undefined
    const fades:Array<(value:number,progress:number)=>void>=[]
    root.traverse(object=>{
      if(!(object instanceof T.Mesh||object instanceof T.Points))return
      // The sun shadow map is cached. A baked contact patch can fade along
      // with the prop immediately without leaving a floating shadow behind.
      object.castShadow=false
      const m=object.material as T.Material
      const opacity=m.opacity,transparent=m.transparent
      m.forceSinglePass=true
      fades.push((value,f)=>{
        if(object.name==='Contact patch'&&anchor!==root)value*=smooth(g.id==='farewell' ? .22 : .56,0,f)
        m.opacity=value*opacity
        const blend=transparent||value<1
        if(m.transparent!==blend){m.transparent=blend;m.needsUpdate=true}
        if(m instanceof T.ShaderMaterial){
          if(m.uniforms.opacity)m.uniforms.opacity.value=value
          if(m.uniforms.power)m.uniforms.power.value*=value
        }
      })
    })
    // Follow the swept wing and gondola in model space. A large radius around
    // the origin would hide the entire model when walking beside a wingtip.
    const at=new T.Vector3()
    const aircraft=g.id==='ship'?{distanceToPoint:hullClearance}:
      g.id==='farewell'?{distanceToPoint:gliderClearance}:anchor!==root?new T.Box3().setFromObject(anchor).applyMatrix4(
      anchor.matrixWorld.clone().invert()):undefined
    return {root,duration,closing:-1,update(t,f,current){
      animate(t,f,current)
      if(glow){
        glow.quaternion.copy(w.camera.quaternion)
        glow.scale.setScalar(3.69+.31*sin(2.36*t)+2.91*sin(f*PI))
      }
      const c=w.camera.position
      root.getWorldPosition(at)
      const h=g.id==='signal'?9:2.1
      const distance=aircraft?aircraft.distanceToPoint(anchor.worldToLocal(at.copy(c)))*anchor.scale.x:
        g.id==='storm'?Math.abs(c.z-at.z):Math.hypot(c.x-at.x,c.z-at.z,Math.max(0,c.y-at.y-h,at.y-c.y))
      const edge=aircraft||g.id==='storm' ? .32 : clearance
      const fade=g.id==='farewell'?smooth(.14,.35,distance):
        smooth(edge,edge+.52,distance)*smooth(1,.69,f)*(g.id==='storm'&&!current&&f===0?.56:1)
      root.visible=fade>.003
      for(const apply of fades)apply(fade,f)
    }}
  }

  function get(g:Goal,z:number){
    const key=g.id+':'+z
    let actor=cache.get(key)
    if(!actor){actor=create(g,z);cache.set(key,actor)}
    return actor
  }

  function hide(actor:Actor){
    actor.root.visible=false
    actor.closing=-1
    playing.delete(actor)
  }

  let clock=0
  function show(g:Goal|undefined,docked=false){
    if(disposed)return
    for(const a of playing){
      // The final launch overlaps the first transition to a completed route.
      if(a.closing<0||g?.id==='gem'||(!g&&a!==departing))hide(a)
    }
    departing=undefined
    active=undefined
    if(docked){
      const a=get(boarding,boarding.z)
      a.closing=-1
      playing.add(a)
      a.update(clock,0,true)
    }
    if(!g||['keeper','heart','roots'].includes(g.id))return
    active=get(g,g.z)
    for(const z of g.id==='storm'?winds.filter(z=>z<=g.z):[g.z]){
      const a=get(g,z)
      a.closing=-1
      playing.add(a)
      a.update(clock,0,a===active)
    }
  }
  function finish(g:Goal){
    if(disposed||!active||active!==cache.get(g.id+':'+g.z))return
    if(g.id==='farewell')departing=active
    active.closing=0
    active=undefined
  }
  w.tick((t,dt)=>{
    clock=t
    for(const a of playing){
      if(a.closing>=0)a.closing+=dt
      if(a.closing>=a.duration){hide(a);continue}
      a.update(t,Math.max(0,a.closing/a.duration),a===active)
    }
  })
  function dispose(){
    if(disposed)return
    disposed=true
    active=departing=undefined
    playing.clear()
    cache.clear()
    layer.removeFromParent()
    photo?.dispose()
    photo=undefined
    layer.traverse(o=>{
      if(o instanceof T.Mesh||o instanceof T.Points){
        o.geometry.dispose()
        o.material.dispose()
      }
    })
    layer.clear()
  }
  return {show,finish,dispose}
}
