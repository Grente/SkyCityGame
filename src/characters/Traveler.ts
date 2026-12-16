import * as T from 'three'
import type { World } from '../world/World'

const { abs, hypot, sin, cos, max, min } = Math
const { clamp, damp } = T.MathUtils
const BODY=.36, HEIGHT=1.89, STEP=.39, EPS=1e-5
const HEAD=HEIGHT-BODY
const sides=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]
const offsets=[...sides,[0,1,0],[0,-1,0]]
type Obstacle=World['obstacles'][number]

// Camera and collision state only. Neither viewpoint adds renderable scene objects.
export class Traveler {
  readonly position=new T.Vector3()
  flying=false
  firstPerson=true
  private velocity=new T.Vector3()
  private yaw=0
  private pitch=.075
  private grounded=true
  private jumpPressed=false
  private jumpBuffer=0
  private boom=5.5
  private followHeight=4
  private readonly originalNear:number
  private near: World['obstacles']=[]
  private obstacleCount=0
  private lastQuery=new T.Vector3(Infinity,Infinity,Infinity)

  constructor(private w:World, private camera:T.PerspectiveCamera) {
    this.originalNear=camera.near
    this.reset()
  }

  reset(){
    this.firstPerson=true
    this.place(0,this.w.height(0,178),178,0)
  }

  private place(x:number,y:number,z:number,yaw:number){
    this.flying=this.jumpPressed=false
    this.jumpBuffer=0
    this.grounded=true
    this.yaw=yaw
    this.pitch=.075
    this.boom=5.5
    this.velocity.setScalar(0)
    this.followHeight=y
    this.position.set(x,y,z)
    this.lastQuery.setScalar(Infinity)
    this.update(0,new Set())
    this.w.player.copy(this.position)
    this.camera.updateMatrixWorld()
  }

  teleport(x:number,z:number,lookX?:number,lookZ?:number):boolean{
    const w=this.w
    if(!Number.isFinite(x)||!Number.isFinite(z)||w.ground(x,z)===-1000)return false

    // Keep the live movement cache and camera untouched until a destination
    // has passed the same checks as an ordinary step, including headroom.
    const reach=36
    const local=w.obstacles.filter(o=>abs(x-o.x)<=o.halfX+reach+2&&abs(z-o.z)<=o.halfZ+reach+2)
    const land=(u:number,v:number)=>{
      if(hypot(u,v)+2*BODY>w.radius(Math.atan2(v,u)))return false
      const floor=w.height(u,v)
      if(floor===-1000)return false
      // Start from the walkable surface and allow just one step up. This
      // leaves tower roofs out of reach while including the lake surface.
      const base=floor<0&&w.wet(u,v)?0:floor
      const y=this.fit(u,v,base,STEP,local)
      if(y===undefined)return false
      // Avoid narrow gaps where no initial step is possible.
      if(!sides.some(([dx,,dz])=>
        this.fit(u+dx*BODY*2,v+dz*BODY*2,y,STEP,local)!==undefined))return false
      let yaw=0
      if(lookX!==undefined&&lookZ!==undefined&&Number.isFinite(lookX)&&Number.isFinite(lookZ)
          &&hypot(lookX-u,lookZ-v)>EPS)yaw=Math.atan2(lookX-u,v-lookZ)
      this.place(u,y,v,yaw)
      return true
    }
    if(land(x,z))return true
    // Search outward in short rings. Beyond the first few metres widen
    // the sample spacing so clicks in the middle of large towers stay cheap.
    for(let d=.5;d<=reach;d+=d<4 ? .5 : 1){
      const n=4*Math.ceil(Math.PI*d/(d<=4?1:2))
      for(let i=0;i<n;i++){
        const a=2*Math.PI*i/n
        if(land(x+sin(a)*d,z+cos(a)*d))return true
      }
    }
    return false
  }

  look(dx:number,dy:number){
    this.yaw+=dx*.00275
    this.pitch=clamp(this.pitch-dy*.00275,-1.38,1.45)
  }

  toggleCamera(){this.firstPerson=!this.firstPerson}

  toggleFlight(){
    this.flying=!this.flying
    this.jumpBuffer=0
    if(this.flying){
      this.grounded=false
      this.velocity.y=max(7.2,this.velocity.y)
    }else{
      this.velocity.y=min(0,this.velocity.y)
    }
  }

  // The search also covers the entire camera boom and the maximum motion
  // between two queries. Sweep substeps only visit these local obstacles.
  private query(){
    const p=this.position
    if(this.obstacleCount===this.w.obstacles.length&&this.lastQuery.distanceToSquared(p)<16)return
    this.obstacleCount=this.w.obstacles.length
    this.near=this.w.obstacles.filter(o=>
      abs(o.x-p.x)<o.halfX+20 && abs(o.z-p.z)<o.halfZ+20)
    this.lastQuery.copy(p)
  }

  // Return the actual vertical span under the footprint, including sloping
  // decks and hollow arches. The outer bounds alone can span an entire room.
  private span(x:number,z:number,o:Obstacle,r:number):[number,number]|undefined {
    const dx=abs(x-o.x),dz=abs(z-o.z)
    if(dx>o.halfX+r||dz>o.halfZ+r)return
    if(o.bounds)return o.bounds(x,z,r)
    if(o.r ? dx*dx+dz*dz>=(o.r+r)**2 :
      max(0,dx-o.halfX)**2+max(0,dz-o.halfZ)**2>=r*r)return
    return [o.bottom,o.top]
  }

  // The island is a closed shell, not a height field extending to -infinity.
  // Sample the outer corners as well as the axis when skimming a cliff.
  private shell(x:number,y:number,z:number,r:number){
    const w=this.w
    return w.solid(x,y,z)||w.solid(x-r,y,z-r)||w.solid(x+r,y,z-r)||
      w.solid(x-r,y,z+r)||w.solid(x+r,y,z+r)
  }

  private blocked(x:number,y:number,z:number){
    const w=this.w
    if(w.solid(x,y+EPS,z)||this.shell(x,y+HEIGHT,z,BODY)||this.shell(x,y+HEAD,z,BODY))return true
    // Overlap the probes so a branch cannot slip between the feet and head.
    for(let i=0;i<4;i++){
      if(w.blocked(x,y+BODY+i*(HEAD-BODY)/3,z,BODY))return true
    }
    return false
  }

  // Refine contact from the free side. Keeping a clear position prevents
  // motion along a surface from latching onto the very next frame.
  private contact(x:number,z:number,free:number,hit:number){
    for(let i=0;i<8;i++){
      const y=(free+hit)*.5
      if(this.blocked(x,y,z))hit=y
      else free=y
    }
    return free
  }

  private fit(x:number,z:number,base=this.position.y,step=this.grounded?STEP:EPS,obstacles=this.near){
    const floor=this.w.height(x,z)
    const under=floor>=base+HEIGHT-EPS
    const ground=under?this.w.ground(x,z):floor
    if(!under&&ground>base+step)return
    let y=ground<=base+step?max(ground,base):base
    let roof=under?floor:Infinity
    for(const o of obstacles){
      if(o.bottom>=base+HEIGHT+step||o.top<=y)continue
      const span=this.span(x,z,o,BODY)
      if(!span)continue
      const [lo,hi]=span
      if(lo>=base+HEIGHT-EPS)roof=min(roof,lo)
      else if(hi>base+step)return
      else y=max(y,hi)
    }
    // A step can bring the head into a lintel that was clear at the old
    // height. Resolve the step and all overhead spans before moving.
    const limit=min(base+step,roof-HEIGHT)
    if(y>limit+EPS)return
    if(this.blocked(x,y,z)){
      if(step<=EPS||limit<=y||this.blocked(x,limit,z))return
      y=this.contact(x,z,limit,y)
    }
    return y
  }

  private horizontal(x:number,z:number){
    const y=this.fit(x,z)
    if(y===undefined)return false
    this.position.set(x,y,z)
    return true
  }

  // A drifting rock can move into a stationary viewer between two frames.
  // Release only shallow contacts and check the entire body before shifting.
  private unstick(){
    const p=this.position
    if(!this.blocked(p.x,p.y,p.z))return
    for(let d=.03;d<=.48;d*=2){
      for(const [dx,dy,dz] of offsets){
        const x=p.x+dx*d,z=p.z+dz*d
        const y=this.fit(x,z,p.y+dy*d,0)
        if(y!==undefined){
          p.set(x,y,z)
          return
        }
      }
    }
  }

  private move(sub:number){
    const p=this.position, v=this.velocity
    if(!v.x&&!v.z)return
    const x=p.x+v.x*sub, z=p.z+v.z*sub
    if(this.horizontal(x,z))return
    // Slide along columns and rounded box corners rather than dropping
    // both axes of velocity on a diagonal approach.
    for(const o of this.near){
      if(o.bounds||o.bottom>=p.y+HEIGHT||o.top<=p.y||!this.span(x,z,o,BODY))continue
      const u=o.r?o.x:clamp(x,o.x-o.halfX,o.x+o.halfX)
      const w=o.r?o.z:clamp(z,o.z-o.halfZ,o.z+o.halfZ)
      const dx=x-u,dz=z-w,len=hypot(dx,dz)
      if(len<EPS||o.r+BODY-len>hypot(x-p.x,z-p.z)+EPS)continue
      const k=(o.r+BODY+EPS)/len
      if(this.horizontal(u+dx*k,w+dz*k)) {
        const inward=min(0,(v.x*dx+v.z*dz)/(len*len))
        v.x-=inward*dx
        v.z-=inward*dz
        return
      }
    }
    // A slanted wall may reject both axes. Probe the two sides of the
    // intended direction symmetrically, avoiding drift on head-on impact.
    for(const angle of [.52,1.05,1.36]){
      const a=cos(angle)**2,b=sin(angle)*cos(angle)
      const u=p.x+sub*v.x*a,w=p.z+sub*v.z*a
      const dx=sub*v.z*b,dz=-sub*v.x*b
      const left=this.fit(u+dx,w+dz)
      const right=this.fit(u-dx,w-dz)
      if(left===undefined&&right===undefined)continue
      if(left!==undefined&&right!==undefined)break
      const s=left===undefined?-1:1
      v.set(v.x*a+s*v.z*b,v.y,v.z*a-s*v.x*b)
      p.set(u+s*dx,left??right!,w+s*dz)
      return
    }
    if(x!==p.x&&!this.horizontal(x,p.z))v.x=0
    if(z!==p.z&&!this.horizontal(p.x,z))v.z=0
  }

  private vertical(dt:number){
    const p=this.position, v=this.velocity
    let y=clamp(p.y+v.y*dt,-350,440)
    const floor=this.w.height(p.x,p.z)
    if(v.y>0){
      let roof=floor>=p.y+HEIGHT-EPS?floor:Infinity
      for(const o of this.near){
        if(o.top<p.y+HEIGHT-EPS||o.bottom>=y+HEIGHT)continue
        const span=this.span(p.x,p.z,o,BODY)
        if(span&&span[0]>=p.y+HEIGHT-EPS)roof=min(roof,span[0])
      }
      if(y+HEIGHT>=roof){y=max(p.y,roof-HEIGHT);v.y=0}
      if(y>p.y&&this.blocked(p.x,y,p.z)){y=this.contact(p.x,p.z,p.y,y);v.y=0}
      this.grounded=false
    }else{
      // The terrain is still walkable below elevated floors.
      let support=floor>p.y+EPS?this.w.ground(p.x,p.z):floor
      if(support>p.y+EPS)support=-1000
      for(const o of this.near){
        if(o.bottom>p.y+EPS||o.top<=support)continue
        const span=this.span(p.x,p.z,o,BODY)
        if(span&&span[1]<=p.y+EPS)support=max(support,span[1])
      }
      let landing=y<=support+(this.grounded?STEP:0)
      if(landing)y=support
      if(y<p.y&&this.blocked(p.x,y,p.z)){
        y=this.contact(p.x,p.z,p.y,y)
        landing=true
      }
      if(landing){
        v.y=0
        this.grounded=!this.flying
      }else{
        this.grounded=false
        // Recover automatically when walking off a cliff or leaving flight
        // below the island. A second press of F over land resumes descent.
        if(!this.flying && v.y < -10 && support<-500){
          this.flying=true
          v.y=-2
        }
      }
    }
    if(y===-350||y===440)v.y=0
    p.y=y
  }

  private cameraBlocked(x:number,y:number,z:number,r:number){
    if(this.w.blocked(x,y,z,r)||this.shell(x,y-r,z,r)||this.shell(x,y+r,z,r))return true
    const floor=this.w.height(x,z)
    if(abs(floor-y)<r)return true
    for(const o of this.near){
      if(y+r<o.bottom||y-r>o.top)continue
      const span=this.span(x,z,o,r)
      if(span&&y+r>=span[0]&&y-r<=span[1])return true
    }
    return false
  }

  private trackCamera(dt:number){
    const p=this.position
    const c=this.camera
    c.rotation.set(this.pitch,-this.yaw,0,'YXZ')
    // Enclose all four near-plane corners. Limit the clip distance on
    // ultrawide screens so this sphere always fits inside the body.
    const half=Math.tan(c.fov*Math.PI/360)/c.zoom
    const scale=hypot(1,half,half*c.aspect)
    const near=min(this.originalNear,.32/scale)
    if(c.near!==near){c.near=near;c.updateProjectionMatrix()}
    const r=near*scale+.012
    this.followHeight=damp(this.followHeight,p.y,this.grounded?17:38,dt)
    this.followHeight=clamp(this.followHeight,p.y-.19,p.y+.18)
    if(this.firstPerson){
      const eye=clamp(this.followHeight+1.61,p.y+HEAD-BODY+r,p.y+HEIGHT-r)
      c.position.set(p.x,eye,p.z)
      return
    }
    const slope=this.pitch-.215
    const dx=-sin(this.yaw)*cos(slope),dy=-sin(slope),dz=cos(this.yaw)*cos(slope)
    const y=this.followHeight+1.33
    let length=this.flying?8.1:5.5
    for(let d=0;d<=length+.12;d+=.12) {
      const x=p.x+dx*d, z=p.z+dz*d, h=y+dy*d
      if(this.cameraBlocked(x,h,z,r+.012)){
        if(!d){this.boom=0;c.position.set(p.x,p.y+HEAD,p.z);return}
        length=max(0,d-.12)
        break
      }
    }
    this.boom=min(length,damp(this.boom,length,8,dt))
    c.position.set(p.x+dx*this.boom,y+dy*this.boom,p.z+dz*this.boom)
  }

  update(dt:number,keys:Set<string>){
    const stepTime=min(dt,.1)
    const v=this.velocity,p=this.position
    const run=keys.has('ShiftLeft')||keys.has('ShiftRight')
    const speed=this.flying?(run?55:20):(run?10:5)
    const forward=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
    const side=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
    const lift=Number(keys.has('Space'))-Number(keys.has('KeyQ'))
    const pitch=this.flying?this.pitch:0
    const x=cos(this.yaw)*side+sin(this.yaw)*forward*cos(pitch)
    const z=sin(this.yaw)*side-cos(this.yaw)*forward*cos(pitch)
    const y=this.flying?lift+sin(pitch)*forward:0
    const scale=speed/max(1,hypot(x,y,z))
    const spring=this.flying?4.2:this.grounded?14:5
    v.x=damp(v.x,x*scale,spring,stepTime)
    v.z=damp(v.z,z*scale,spring,stepTime)
    if(this.flying)v.y=damp(v.y,y*scale,3.7,stepTime)
    // A tap just before touchdown (including the frame flight ends) should
    // still jump. Holding Space must not automatically repeat that jump.
    if(!this.flying&&keys.has('Space')&&!this.jumpPressed)this.jumpBuffer=.1
    this.jumpPressed=keys.has('Space')
    const count=Math.ceil(max(1,stepTime*90,v.length()*stepTime/.145))
    const sub=stepTime/count
    this.query()
    this.unstick()
    for(let i=0;i<count;i++){
      if(!this.flying&&this.grounded&&this.jumpBuffer>0){
        v.y=8.4
        this.grounded=false
        this.jumpBuffer=0
      }
      this.jumpBuffer=max(0,this.jumpBuffer-sub)
      if(!this.flying)v.y=max(-18,v.y-23*sub)
      this.move(sub)
      if(hypot(p.x,p.z)>1100){
        const k=1100/hypot(p.x,p.z)
        p.x*=k
        p.z*=k
      }
      this.vertical(sub)
    }
    this.trackCamera(stepTime)
  }
}
