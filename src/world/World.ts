import * as THREE from 'three'
import {ColliderField} from './ColliderField'
import {courtEdge,lawn,poolEdge} from './Courts'

export type Bounds=(x:number,z:number,r:number)=>[number,number]|undefined

export interface World {
 solid(x:number,y:number,z:number):boolean
 collider: ColliderField
 blocked(x:number,y:number,z:number,radius:number):boolean
 scene: THREE.Scene
 camera: THREE.PerspectiveCamera
 player: THREE.Vector3 // feet of player, synced by main
 waterTint: THREE.Color
 night: number // 0..1
 quality: number // 0 low 1 medium 2 high
 ground(x:number,z:number):number // raw height outside island -1000
 floor(fn:(x:number,z:number)=>number|undefined):void // extra walkable surface, return undefined outside
 height(x:number,z:number):number // walk surface = max of ground and added floors
 radius(angle:number):number // x=cos(a)*r, z=sin(a)*r
 wet(x:number,z:number,margin?:number):boolean
 clear(x:number,z:number,margin?:number):boolean // inside island, dry, not on main path, no collider
 circle(x:number,z:number,r:number,bottom:number,top:number):void
 box(x:number,z:number,width:number,depth:number,bottom:number,top:number):void
 volume(x:number,z:number,width:number,depth:number,bottom:number,top:number,bounds:Bounds):void
 obstacles: { x:number,z:number,r:number,halfX:number,halfZ:number,bottom:number,top:number,bounds?:Bounds }[] // r=0 for axis-aligned boxes, halfX,halfZ=r for circles
 interact(x:number,y:number,z:number,range:number,label:string,action:()=>string):void // Chinese label & response
 tick(fn:(time:number,dt:number)=>void):void // seconds
}

export function random(seed:number) {
  return () => (seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296
}

export const {sin,cos,hypot,abs,atan2,PI,max,min}=Math
export const clamp=(t:number)=>max(0,min(t,1))
export const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t
export function radius(a:number) {
  return 217+10*sin(3*a+.2)+6*cos(5*a)+5*sin(8*a+4)+3*cos(15*a)+1.9*sin(33*a)+1.2*cos(56*a)
}
export const falls = [
  {angle:1,width:15,head:[33,86],bend:-9},
  {angle:1.96,width:8,head:[-32,85],bend:13},
  {angle:-.35,width:6,head:[98,-45],bend:13},
]
export const streams=falls.map(({angle,width,head,bend})=>{
  const x=cos(angle)*radius(angle), z=sin(angle)*radius(angle)
  const [x0,z0]=head, dx=x-x0,dz=z-z0, len=hypot(dx,dz)
  const ux=dx/len,uz=dz/len
  const offset=(t:number)=>bend*sin(t*PI*2)*sin(t*PI)
  return {x,z,width,len,ux,uz,angle,
    point:(t:number)=>[x0+dx*t-uz*offset(t),z0+dz*t+ux*offset(t)],
    distance:(x:number,z:number)=>{
      const t=((x-x0)*ux+(z-z0)*uz)/len
      if(t<0) return hypot(x-x0,z-z0)
      if(t>1.15)return 100
      return abs((x-x0)*-uz+(z-z0)*ux-offset(t))
    }}
})
export function lake(x:number,z:number){
  const a=atan2(z-76,x)
  return hypot(x*.673,z-76)-35+sin(a*5)*1.6+sin(a*11)*.65
}
function naturalShore(x:number,z:number){
  let d=lake(x,z)
  for(const s of streams)d=min(d,s.distance(x,z)-s.width*.5)
  return d
}
export function shore(x:number,z:number){
  const d=naturalShore(x,z)
  return courtEdge(x,z)<10?min(d,poolEdge(x,z)):d
}
function wet(x:number,z:number,m=0){return shore(x,z)<m}
export function terrain(x:number,z:number){
  const high=smooth(44,112,abs(x))*smooth(145,-90,z)
  const relief=smooth(9,46,abs(x))*max(smooth(47,95,abs(x)),smooth(22,52,z),smooth(-110,-153,z))
  const bumps=sin(x*.116+z*.058)*1.8+cos(z*.17-x*.028)*1.6+cos(x*.068+z*.042)*3+sin(x*.36)*cos(z*.3)*.52
  const h=4+relief*(3.1+bumps+high*17)
  const d=naturalShore(x,z)
  const y=mix(-2.9,smooth(0,10,d)*h,smooth(-6,0,d))
  const edge=courtEdge(x,z)
  if(edge>=16||d<=1)return y
  // Ease the terraces into the old contours; keep channels and banks intact.
  const court=edge<0?mix(-1.65,lawn,smooth(-.85,1.25,poolEdge(x,z))):lawn
  return mix(y,court,smooth(16,2.5,edge)*smooth(0,1.85,d))
}
export function ground(x:number,z:number){
  return hypot(x,z)>radius(atan2(z,x)) ? -1000 : terrain(x,z)
}
export const profile=[[0,1],[-9,1.006],[-17,.998],[-21,.962],[-46,.951],[-54,.938],[-63,.875],[-81,.85],[-95,.766],[-113,.729],[-125,.62],[-151,.51],[-175,.35],[-190,.29],[-211,.13],[-219,0]]
export function shell(a:number,y:number) {
  let i=1
  while(i<profile.length-1&&profile[i][0]>y)i++
  const [y0,r0]=profile[i-1],[y1,r1]=profile[i]
  const r=mix(r0,r1,clamp((y-y0)/(y1-y0)))
  const k=smooth(0,-110,y)
  return (radius(a)+k*(13*sin(6*a+y*.024)+9*cos(13*a)+7*sin(29*a+.012*y)+19*cos(a+.4)))*r
}
export function createWorld(scene:THREE.Scene,camera:THREE.PerspectiveCamera,quality:number){
  const floors: Parameters<World['floor']>[0][]=[]
  const ticks: Parameters<World['tick']>[0][]=[]
  const points:{x:number,y:number,z:number,range:number,label:string,action:()=>string}[]=[]
  const obstacles:World['obstacles']=[]
  const collider=new ColliderField()
  const w:World={
    scene,camera,night:0,quality,ground,radius,wet,player:new THREE.Vector3(0,4,178),waterTint:new THREE.Color(),
    collider,
    blocked:(x,y,z,radius)=>collider.blocked(x,y,z,radius),
    solid(x,y,z){
      if(y>=36||y< -219)return false
      const a=atan2(z,x)
      return hypot(x,z)<shell(a,y)&&(y< -3||y<terrain(x,z))
    },
    floor:fn=>floors.push(fn),
    height(x,z){
      let h=ground(x,z)
      for(const f of floors) h=max(h,f(x,z)??-1000)
      return h
    },
    clear(x,z,m=0){
      if(hypot(x,z)>radius(atan2(z,x))-m||wet(x,z,m)||courtEdge(x,z)<1+m|| (abs(x)<5.6+m&&z>=-90&&z<189+m) ||
        hypot(x,z+24)<28+m||hypot(x-9,z-23)<5+m||hypot(x+15,z-20)<6+m) return false
      return !obstacles.some(o=>abs(o.x-x)<o.halfX+m && abs(o.z-z)<o.halfZ+m &&
        (!o.r||hypot(o.x-x,o.z-z)<o.r+m) && (!o.bounds||o.bounds(x,z,m)))
    },
    obstacles,
    circle:(x,z,r,bottom,top)=>obstacles.push({x,z,r,halfX:r,halfZ:r,bottom,top}),
    box:(x,z,width,depth,bottom,top)=>obstacles.push({x,z,r:0,halfX:width/2,halfZ:depth/2,bottom,top}),
    volume:(x,z,width,depth,bottom,top,bounds)=>obstacles.push({x,z,r:0,halfX:width/2,halfZ:depth/2,bottom,top,bounds}),
    interact:(x,y,z,range,label,action)=>points.push({x,y,z,range,label,action}),
    tick:fn=>ticks.push(fn)
  }
  return {w,ticks,points}
}
