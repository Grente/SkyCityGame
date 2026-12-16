import * as T from 'three'
import { type World, random, PI, sin, cos, clamp, mix, hypot, abs, smooth } from '../world/World'
import {steps} from '../quest/Journey'
import {keepsakes} from '../world/Puzzles'
import {courts,poolEdge,lawn} from '../world/Courts'

const V = T.Vector3
const tau = 2 * PI
const circle = (angle:number, distance:number, y:number) =>
  new V(cos(angle)*distance, y, sin(angle)*distance)

/** Swept elliptical lofts, with a common atlas and one draw for the grove. */
class Timber {
  private pos:number[]=[]
  private uv:number[]=[]
  private colour:number[]=[]
  private idx:number[]=[]
  get indexCount(){return this.idx.length}

  grow(points:T.Vector3[], start:number, end:number, sides:number, segments:number, flatten=1) {
    const axis = new T.CatmullRomCurve3(points)
    axis.arcLengthDivisions = segments*2
    const frames = axis.computeFrenetFrames(segments,false)
    const base = this.pos.length/3
    const length = axis.getLength()
    const wraps = Math.max(1,Math.ceil(start*0.7))
    for(let i=0; i<=segments; i++){
      const t=i/segments, p=axis.getPointAt(t)
      const r=mix(start,end,t**0.82)*(1+.07*sin(13*t+points[0].z))
      for(let j=0; j<=sides; j++){
        const a=j/sides*tau
        const seam=cos(a*5-t*3)+.32*cos(a*11+t*5)
        const offset=frames.normals[i].clone().multiplyScalar(cos(a))
          .addScaledVector(frames.binormals[i],sin(a)).multiplyScalar(r*(1+seam*.095))
        offset.y*=flatten
        this.pos.push(p.x+offset.x,p.y+offset.y,p.z+offset.z)
        this.uv.push(wraps*j/sides,t*length/11)
        const moss=clamp(offset.y/r*.75+.28*sin(a*3+t*8)+.12)
        const c=new T.Color(0x785647).lerp(new T.Color(0x7d9437),moss)
          .multiplyScalar(.85+seam*.16)
        this.colour.push(c.r,c.g,c.b)
        if(i>0 && j>0){
          const n=base+i*(sides+1)+j
          this.idx.push(n-sides-2,n-sides-1,n, n-sides-2,n,n-1)
        }
      }
    }
  }

  commit(parent:T.Object3D,bark:T.Texture) {
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    geometry.setAttribute('color',new T.Float32BufferAttribute(this.colour,3))
    geometry.setIndex(this.idx)
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({map:bark,vertexColors:true,side:T.DoubleSide}))
    mesh.castShadow=mesh.receiveShadow=true
    mesh.name='Grove • cambium'
    parent.add(mesh)
    return mesh
  }

  static bark() {
    const bark=paint(256,512,(ctx,rnd)=>{
      ctx.fillStyle='#dfd9cd'
      ctx.fillRect(0,0,256,512)
      for(let i=0;i<880;i++){
        const x=rnd()*256,y=rnd()*512,l=6+rnd()**2*230
        ctx.strokeStyle=i%3?'rgba(43,32,27,.14)':'rgba(255,255,242,.27)'
        ctx.lineWidth=.42+rnd()**5*7
        for (const wrap of [0,-512]){
          ctx.beginPath()
          for(let j=0;j<=l;j+=4){
            const v=y+j
            ctx.lineTo(x+4*sin(v*PI/64+x*.045)+1.3*cos(v*.174),v+wrap)
          }
          ctx.stroke()
        }
      }
    })
    bark.wrapS=bark.wrapT=T.RepeatWrapping
    return bark
  }
}

export function paint(width:number,height:number,draw:(ctx:CanvasRenderingContext2D,rnd:()=>number)=>void) {
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  draw(canvas.getContext('2d')!,random(5481))
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  return texture
}

function leafBrush(){
  return paint(384,384,(ctx,rnd)=>{
    // Leaflets grow in sprays; darker at the base, bright around the tips.
    for(let i=0;i<151;i++){
      const a=i*2.39996
      const d=(144+14*sin(5*a)+11*cos(9*a)+5*sin(13*a))*rnd()**.59
      const x=192+d*cos(a), y=192+d*sin(a)
      const tint=179+rnd()*48-(y-192)*.17
      for(let j=0;j<17;j++){
        const t=j/17
        const angle=a+sin(j*4)*1.12
        const l=3+5*rnd()
        const col=clamp((tint+45*(t-.5)+rnd()*17)/255)*255
        ctx.fillStyle='rgb('+col+','+col+','+col+')'
        ctx.beginPath()
        ctx.ellipse(x+(24*t+3)*cos(angle),y+(24*t+3)*sin(angle),l,l*.61,angle,0,tau)
        ctx.fill()
      }
    }
  })
}

/** Each tuft occupies a different tangent plane around an irregular envelope.
 * Normals follow that envelope rather than the cards, including on back faces. */
class Canopy {
  private pos:number[]=[]
  private colour:number[]=[]
  private normals:number[]=[]
  private uv:number[]=[]
  private index:number[]=[]
  private accents:number[]=[]
  private rnd=random(347)
  tuft(center:T.Vector3,length:number,thickness:number,count:number,tone:number,banyan=false,rand=this.rnd){
    const phase=rand()*tau
    const dark=new T.Color(banyan?0x0f4a59:0x165753)
    const mid=banyan?new T.Color(0x289269).lerp(new T.Color(0x21847c),rand()):
      new T.Color(0x429140).lerp(new T.Color(0x2c8c68),rand()*.9)
    const gold=new T.Color(banyan?0x82d381:0xafcf45)
    const k=length*(count<10?2.42:count<=18?1.97:1.36)
    for(let i=0;i<count;i++){
      const a=phase+i*2.4
      const y=(i+.5)*2/count-1
      const d=Math.sqrt(1-y*y)
      const loc=circle(a,d,y)
      const at=loc.clone().multiply(new V(length,thickness,length*.84))
        .multiplyScalar(.49+rand()*.53).add(center)
      const n=loc.clone().multiplyScalar(.49)
      n.y+=.81
      n.normalize()
      const right=circle(a+PI/2+rand()-.5,1,rand()*.65-.32).normalize()
      const up=new V().crossVectors(loc,right).normalize()
      right.multiplyScalar((.36+rand()*.24)*k)
      up.multiplyScalar((.28+rand()*.2)*k)
      const light=clamp(.45+y*.26+.17*rand()+tone)
      const color=light<.52?dark.clone().lerp(mid,light/.52):mid.clone().lerp(gold,(light-.52)/.48)
      const base=this.pos.length/3
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
        const p=at.clone().addScaledVector(right,u*2-1).addScaledVector(up,v*2-1)
        this.pos.push(p.x,p.y,p.z)
        this.normals.push(n.x,n.y+(p.y-at.y)/k*.3,n.z)
        this.colour.push(color.r,color.g,color.b)
        this.uv.push(u,v)
      }
      const list=(count>9&&i%3===1)?this.accents:this.index
      list.push(base,base+1,base+2,base,base+2,base+3)
    }
  }

  commit(parent:T.Object3D,map:T.Texture,clock:T.IUniform<number>,detail=false,w?:World){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colour,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.normals,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    const range=this.index.length
    const indices=this.index.concat(this.accents)
    g.setIndex(indices)
    const total=indices.length
    if(w&&!detail)w.tick(()=>{
      g.setDrawRange(0,w.quality===0||w.camera.position.length()>510?range:total)
    })
    const opts={map,alphaTest:.34,side:T.DoubleSide}
    const material=new T.MeshLambertMaterial({...opts,vertexColors:true})
    const mesh=new T.Mesh(g,material)
    mesh.name=detail?'Grove • young leaves':'Grove • boughs'
    mesh.customDepthMaterial=new T.MeshDepthMaterial({...opts,depthPacking:T.RGBADepthPacking})
    for(const m of [material,mesh.customDepthMaterial]){
      m.onBeforeCompile=shader=>{
        shader.uniforms.uBreeze=clock
        shader.vertexShader='uniform float uBreeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          float sway=sin(position.x*.21+position.z*.13+uBreeze*.92);
          transformed.x+=sway*(.068+position.y*.0014);
          transformed.y+=sin(position.y*.53+uBreeze*1.76+position.x*.2)*.044;
        `)
        shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);')
      }
    }
    mesh.receiveShadow=true
    mesh.castShadow=!detail
    parent.add(mesh)
    return mesh
  }
}

type TreeSite=Pick<World,'ground'|'circle'> & Partial<Pick<World,'collider'|'obstacles'>>

function tendril(w:TreeSite,wood:Timber,at:T.Vector3,drop:number,r:number){
  // Leave some daylight above roofs, even at the end of a sloping branch.
  for(const o of w.obstacles??[]){
    if(Math.abs(at.x-o.x)>o.halfX+2||Math.abs(at.z-o.z)>o.halfZ+2)continue
    drop=Math.min(drop,at.y-o.top-3)
    if(drop<6)return
  }
  wood.grow([at,at.clone().add(new V(-.4,-drop*.36,.32)),
    at.clone().add(new V(1,-drop,.65))],r,.035,4,5)
}

/** A low, spreading limb between the eastern towers, propped by two aerial
 * roots. Its own seeds keep additions here from moving any grove or sapling. */
function eastBough(w:TreeSite,base:T.Vector3,wood:Timber,leaves:Canopy,twigs?:Canopy){
  const rnd=random(3311),brush=random(593)
  const shoulder=new V(36,74,-70), bend=new V(74,79,-48)
  const knee=new V(103,65,-12), knuckle=new V(125,62,5), tip=new V(151,55,24)
  wood.grow([base,shoulder,bend,knee,knuckle,tip],7.6,2.3,12,34,.86)

  function prop(top:T.Vector3,r:number){
    const foot=new V(top.x,w.ground(top.x,top.z)-.65,top.z)
    const middle=foot.clone().lerp(top,.49).add(new V(-1.1,0,1.4))
    wood.grow([foot,middle,top],r,r*.58,10,12)
    // Mesh triangles catch the fluted surface. Fill the trunk for map arrivals.
    w.collider?.segment(foot,middle,r*.82)
    w.collider?.segment(middle,top,r*.61)
    for(let j=0;j<5;j++){
      const a=j*tau/5
      const toe=foot.clone().add(circle(a,6+rnd()*4,0))
      toe.y=w.ground(toe.x,toe.z)-.45
      const heel=foot.clone().lerp(toe,.44)
      heel.y=w.ground(heel.x,heel.z)+1.3
      wood.grow([top,middle.clone().add(circle(a+.5,r*.72,0)),
        foot.clone().add(circle(a,r*.8,6)),heel,toe],.82,.18,5,12)
    }
  }
  prop(knee,3.5)
  prop(tip,2.8)
  const fans:[T.Vector3,number,number,number,number][]=[
    [bend,77,94,-26,22],[bend,100,87,-37,23],[bend,126,79,-45,21],
    [knee,87,66,1,20],[knee,96,81,20,19],[knee,118,72,-12,23],
    [knuckle,114,67,25,21],[knuckle,122,62,45,19],[knuckle,140,74,11,21],
    [tip,143,58,38,17],[tip,157,60,22,21],[tip,169,52,12,15]
  ]
  for(const [pivot,x,y,z,radius] of fans){
    const head=new V(x,y,z)
    const via=pivot.clone().lerp(head,.55).add(new V(1,-3,1))
    const path=new T.CatmullRomCurve3([pivot,via,head])
    wood.grow(path.points,3,.56,7,8)
    for(let j=0;j<4;j++){
      const a=j*2.4+x
      const p=head.clone().add(circle(a,j===0?0:radius*.81,6*rnd()-3))
      const r=radius*(j===0?.9:.64)
      if(j)wood.grow([via,head,p],1.16,.11,5,5)
      const hue=(y-70)*.002+.09*rnd()-.08
      leaves.tuft(p,r,r*.54,23,hue,true,brush)
      for(let i=0;i<3;i++){
        const lobe=p.clone().add(circle(a+2.1*i,.91*r,r*(rnd()-.4)))
        leaves.tuft(lobe,.46*r,.31*r,11,hue+.04,true,brush)
        twigs?.tuft(lobe,.22*r,.11*r,9,hue+.06,true,brush)
      }
    }
    // Tapered hanging strands branch from the underside of each woody fan.
    for(let i=0;i<4;i++){
      const at=path.getPoint(.58+.12*i)
      tendril(w,wood,at,10+18*rnd(),.24+.3*rnd())
    }
  }
}

function growLifeTree(w:TreeSite,rng:()=>number,wood:Timber,leaves:Canopy,twigs?:Canopy) {
  const trunk=(angle:number,dist:number,h:number)=>circle(angle,dist,h+4).add(new V(0,0,-90))
  const core=[new V(0,-1,-90),new V(-1,14,-90),new V(3,33,-88),new V(-3,57,-87),
    new V(-1,81,-95),new V(7,106,-99),new V(3,132,-96),new V(14,160,-94)]
  wood.grow(core,13,1.5,30,46)
  w.circle(0,-90,13,2,24)
  for(let i=1;i<core.length-1;i++){
    const v=core[i]
    w.circle(v.x,v.z,Math.max(3,14-2*i),v.y,core[i+1].y)
  }
  for(let i=0;i<19;i++){
    const a=i*2.39996
    const radial=22+31*rng()
    const side=sin(a)>.24?Math.sign(cos(a))*.37:0
    const root=(t:number,dy:number)=>{
      const loc=trunk(a-side*t+sin(t*8)*.09,t*radial,0)
      loc.y=w.ground(loc.x,loc.z)+dy
      return loc
    }
    const ctrl=[trunk(a+.75,6,35+rng()*24),trunk(a+.55,9,22),trunk(a,10,9)]
    if(abs(cos(a))<.37&&sin(a)>0)continue
    ctrl.push(root(.51,.45),root(.77,.95),root(1,-1))
    wood.grow(ctrl,4+rng(),.15,12,20,.8)
    const path=new T.CatmullRomCurve3(ctrl)
    for(let j=0;j<9;j++){
      const p=path.getPoint(.51+j*.052)
      const r=2.25-j*.18
      w.circle(p.x,p.z,r,p.y-r,p.y+r)
    }
    const last=root(.77,.95)
    wood.grow([last,root(.89,.3).add(circle(a+1,3,0)),root(1,-1).add(circle(a+1,8,0))],.85,.03,6,7)
  }
  // Radial spread decreases towards the summit. The first tier leaves the
  // palace dome open; outstretched wings frame it on the east and west.
  const branch=(a:number,d:number,y:number)=>new V(1.41*cos(a)*d,y+4,-90+1.075*sin(a)*d)
  function clearSpire(pt:T.Vector3){
    for(const [x,z,y] of [[-92,-65,121],[120,-94,110],[0,-24,102]]){
      pt.y+=smooth(34,10,hypot(pt.x-x,pt.z-z))*Math.max(0,y-pt.y)
    }
  }
  const aerial=random(282)
  for(let i=0;i<19;i++){
    const t=i/18
    const a=2.4*i+.27
    const reach=(1-.66*t*t)*(65+rng()*25)
    const h=84+75*t+rng()*10-Math.max(0,cos(a))*4
    const base=core[2+Math.round(t*4)]
    const shoulder=branch(a+.32,reach*.35,mix(base.y-4,h,.52))
    const elbow=branch(a-.06,reach*.69,h-15)
    const head=branch(a,reach,h)
    for(const pt of [shoulder,elbow,head])clearSpire(pt)
    const path=new T.CatmullRomCurve3([base,shoulder,elbow,head])
    wood.grow(path.points,7-3*t,1.2,10,14)
    if(i<8){
      for(let k=0;k<6;k++){
        const p=path.getPoint(.46+.37*aerial())
        tendril(w,wood,p,15+aerial()*23,.31+.51*aerial())
      }
    }
    for(let j=0;j<5;j++){
      const b=a+j*2.4, len=11+rng()*15
      const end=head.clone().add(circle(b,len,-7+15*rng()))
      const joint=end.clone().lerp(j%2?head:elbow,.5).add(circle(b+.6,2,-3))
      clearSpire(joint)
      clearSpire(end)
      wood.grow([j%2?head:elbow,joint,end],2,.13,6,4)
      const r=16+rng()*6.5
      const hue=(t-.6)*.22+rng()*.18-.09
      leaves.tuft(end,r,r*.62,32,hue,true)
      for(let l=0;l<5;l++){
        const pt=end.clone().add(circle(b+l*2.4,r*.98,r*(rng()-.5)))
        leaves.tuft(pt,r*.43,r*.26,11,hue+.04,true)
        twigs?.tuft(pt.clone().add(circle(b+l*2.4,r*.42,r*.07)),r*.135,r*.12,9,hue+.07,true)
      }
    }
  }
  leaves.tuft(new V(8,162,-92),23,16,38,.13,true)
  // A branch above the western observatory curls down beyond its tall spire.
  const elbow=new V(-89,112,-96),wing=new V(-120,102,-78)
  wood.grow([core[4],new V(-41,93,-93),elbow,wing],5.3,1.24,9,16)
  const brush=random(647)
  for(let i=0;i<6;i++){
    const p=wing.clone().add(circle(i*2.4,10+i,Math.sin(i*3.8)*7))
    wood.grow([elbow,wing,p],1.4,.09,5,7)
    leaves.tuft(p,15,10,26,-.09+i*.03,true,brush)
    for(let j=0;j<4;j++){
      const lobe=p.clone().add(circle(2*j+i,13,2+brush()*5))
      leaves.tuft(lobe,6.5,4,12,.04,true,brush)
    }
  }
  // Only the full island has the eastern terrace for these two roots.
  if(w.collider)eastBough(w,core[3],wood,leaves,twigs)
}

/** The distant tree travels without the static forest, terrain or player colliders. */
export function crownGarden(parent:T.Group,clock:T.IUniform<number>){
  const wood=new Timber(), leaves=new Canopy()
  growLifeTree({ground:()=>4,circle:()=>{}},random(404),wood,leaves)
  const local=new T.Group()
  local.position.set(0,-4,90)
  parent.add(local)
  wood.commit(local,Timber.bark())
  leaves.commit(local,leafBrush(),clock)
}

export function trees(w:World,clock:T.IUniform<number>) {
  const wood=new Timber(),branches=new Timber(),leaves=new Canopy(),twigs=new Canopy()
  const rng=random(404)
  growLifeTree(w,rng,wood,leaves,twigs)
  const oakEnd=wood.indexCount
  function sapling(x:number,z:number,h:number){
    if(!w.clear(x,z,h*.24))return
    const p=new V(x,w.ground(x,z),z)
    const angle=rng()*tau
    const bend=p.clone().add(circle(angle,h*.07,h*.38))
    const top=p.clone().add(circle(angle+1,h*.05,h*.86))
    wood.grow([p.clone().add(new V(0,-.8,0)),bend,top],h*.049,.08,5,3)
    w.circle(x,z,h*.045,p.y-1,p.y+h*.7)
    w.collider.segment(bend,top,h*.025)
    const warm=rng()*.29-.17
    for(let i=0;i<4;i++){
      const end=p.clone().add(circle(angle+i*2.4,h*(i===3?.04:.22),h*(.49+.125*i)))
      branches.grow([bend,bend.clone().lerp(end,.54).add(circle(angle+i*2.4,h*.05,-.3)),end],h*.024,.07,4,2)
      if(h>12)w.collider.segment(bend,end,.018*h)
      leaves.tuft(end,h*(.19+rng()*.09),h*.16,15,warm+.06*i)
      twigs.tuft(end.clone().add(circle(angle+i*2.4,h*.19,h*.06)),h*.113,h*.08,9,warm+.1)
    }
  }
  sapling(-14,166,16)
  sapling(22,153,21)
  sapling(-26,122,17)
  sapling(18,177,11)
  for(let i=0;i<103;i++){
    const c=circle(rng()*tau,56+153*Math.sqrt(rng()),0)
    if(c.z>0&&abs(c.x)<33)continue
    for(let k=0;k<5;k++){
      const x=c.x+34*(rng()-.5),z=c.z+34*(rng()-.5)
      sapling(x,z,(.48+.72*rng())*(z<60?22:14))
    }
  }
  for(let i=0;i<1340;i++){
    const p=circle(rng()*tau,214*Math.sqrt(rng()),0)
    const r=.7+rng()**2*2.35
    if(!w.clear(p.x,p.z,r*.48)) continue
    // Low foliage borders the clearing. Keep both the prop and the arrival
    // camera out of the tall bushes, without moving the rest of the garden.
    const tone=rng()*.31-.1
    const close=steps.some(g=>hypot(g.x-p.x,g.z-p.z)<3.4+1.65*r||
      hypot(g.landing.x-p.x,g.landing.z-p.z)<1.8+1.65*r)||
      keepsakes.some(g=>hypot(g.x-p.x,g.z+1.7-p.z)<2.9+1.65*r)
    const size=close?Math.min(.46,r):r
    p.y=w.ground(p.x,p.z)+size*.17
    leaves.tuft(p,size,size*.6,8,tone)
  }
  // Trailing foliage breaks up the outer walks without closing the sightlines
  // from the court crossroads to the porticoes. Reuse the grove's draw call.
  const hedge=random(897)
  for(const {x,z,rx,rz} of courts){
    for(let i=0;i<(rx>20?14:5);i++){
      const side=hedge()<.5?-1:1
      const along=i%2===0
      const offset=(hedge()-.5)*1.72
      const span=along?rx:rz
      for(let j=0;j<10;j++){
        const a=span*offset+(hedge()-.5)*14
        const b=side*((along?rz:rx)-2-hedge()*6)
        const dx=along?a:b,dz=along?b:a
        if(Math.abs(a)>span||rx>20&&Math.min(abs(dx),abs(dz))<5.1)continue
        const r=1.2+hedge()**2*2.45
        if(poolEdge(x+dx,z+dz)<r+.6)continue
        leaves.tuft(new V(x+dx,lawn+r*.38,z+dz),r,r*.89,9,-.11+hedge()*.15,false,hedge)
      }
    }
  }
  const bark=Timber.bark()
  const trunks=wood.commit(w.scene,bark)
  w.collider.mesh(trunks.geometry,undefined,0,oakEnd)
  const twine=branches.commit(w.scene,bark)
  twine.castShadow=false
  const brush=leafBrush()
  leaves.commit(w.scene,brush,clock,false,w)
  const detail=twigs.commit(w.scene,brush,clock,true)
  w.tick(()=>{
    twine.visible=w.camera.position.length()<420
    detail.visible=w.quality>0&&w.camera.position.length()<(w.quality===1?300:430)
  })
}
