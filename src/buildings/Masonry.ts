import * as T from 'three'
import type { World } from '../world/World'
import { archVolume, blockVolume } from './Collision'

export type Point = [number, number, number]
export type Swatch = number | T.Color
const TAU = Math.PI * 2
const v = new T.Vector3(), u = new T.Vector3(), n = new T.Vector3()
const color = new T.Color()
export const tint = (swatch: Swatch, value: number) => new T.Color(swatch).multiplyScalar(value)
export const radial = (x: number, z: number, radius: number, angle: number): [number, number] =>
  [x + Math.sin(angle) * radius, z + Math.cos(angle) * radius]

/** Repeating lime mortar and stone grain. The construction grids use metres for UVs. */
export function limestone(random: () => number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')!
  for (let row = 0; row < 8; row++) {
    const size = row % 3 ? 128 : 512 / 5
    const offset = random() * size
    for (let i = -1; i * size < 512; i++) {
      const x = Math.round(i * size + offset), y = 64 * row
      const c = 223 + random() * 30
      ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')'
      ctx.fillRect(x, y, Math.ceil(size) + 1, 64)
      ctx.fillStyle = 'rgba(80,65,60,.25)'
      ctx.fillRect(x, y, size + 1, 1)
      ctx.fillRect(x, y, 1, 64)
      ctx.fillStyle = '#ffffff6b'
      ctx.fillRect(x, y + 1, size, 1)
      if (random() > .45) continue
      ctx.strokeStyle = '#5e524945'
      ctx.beginPath()
      let dx = x + random() * size
      ctx.moveTo(dx, y)
      for (let j = 1; j < 7; j++) ctx.lineTo(dx += random() * 10 - 4, y + j * 5)
      ctx.stroke()
    }
  }
  for (let i = 0; i < 3000; i++) {
    ctx.fillStyle = i % 4 ? '#6b635109' : '#7a745419'
    ctx.fillRect(random() * 512, random() * 512, random() * 6 + 1, random() ** 3 * 42 + 1)
  }
  const image = ctx.getImageData(0, 0, 512, 512)
  for (let i = 0; i < image.data.length; i += 4) {
    const noise = random() * 22 - 11
    for (let j = 0; j < 3; j++) image.data[i + j] += noise
  }
  ctx.putImageData(image, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return new T.MeshLambertMaterial({ map, vertexColors: true, side: T.DoubleSide })
}

/** Static masonry is batched by neighbourhood. Every face owns its vertices for flat lighting. */
export class Masonry {
  private foliage?: Masonry
  private positions: number[] = []
  private normals: number[] = []
  private colors: number[] = []
  private uvs: number[] = []
  private indices: number[] = []
  constructor(readonly material: T.Material, readonly random: () => number,
    readonly onDetail?: (mesh: T.Mesh)=>void) {}

  face(c: Swatch, a: Point, b: Point, d: Point, e?: Point) {
    const i = this.positions.length / 3
    color.set(c)
    v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    u.set(d[0] - a[0], d[1] - a[1], d[2] - a[2])
    n.crossVectors(v, u).normalize()
    const horizontal = Math.abs(n.y) > .68
    u.set(n.z, 0, -n.x).normalize()
    for (const [x, y, z] of e ? [a,b,d,e] : [a,b,d]) {
      this.positions.push(x, y, z)
      this.colors.push(color.r, color.g, color.b)
      this.normals.push(n.x, n.y, n.z)
      this.uvs.push((horizontal ? x : x * u.x + z * u.z) / 12, (horizontal ? z : y) / 12)
    }
    this.indices.push(i,i+1,i+2)
    if (e) this.indices.push(i,i+2,i+3)
  }

  /** Local +Z points out of a facade. */
  axes(x: number, y: number, z: number, yaw: number) {
    const sin = Math.sin(yaw), cos = Math.cos(yaw)
    return (a: number, b: number, c: number): Point =>
      [x + cos*a + sin*c, y + b, z - sin*a + cos*c]
  }

  block(c: Swatch, x: number, y: number, z: number, w: number, h: number, depth: number, yaw = 0, rise = 0, world?: World) {
    if(world)blockVolume(world,x,y,z,w,h,depth,yaw,rise)
    const p = this.axes(x, y, z, yaw), a = w/2, d = depth/2
    const A = p(-a, rise/2, d), B = p(a,rise/2,d), C = p(a,-rise/2,-d), D = p(-a,-rise/2,-d)
    const E = p(-a,h+rise/2,d), F = p(a,h+rise/2,d), G = p(a,h-rise/2,-d), H = p(-a,h-rise/2,-d)
    this.face(c,A,B,F,E)
    this.face(c,B,C,G,F)
    this.face(c,C,D,H,G)
    this.face(c,D,A,E,H)
    this.face(c,E,F,G,H)
    this.face(c,A,D,C,B)
  }

  drum(c: Swatch, x: number, y: number, z: number, r: number, h: number, top = r, sides = 14, cap = true) {
    const p = (i: number, level: number): Point => {
      const [px, pz] = radial(x, z, level ? top : r, (i-.5)*TAU/sides)
      return [px, y + level*h, pz]
    }
    for (let i=0; i<sides; i++) {
      const a = p(i,0), b = p(i+1,0), d = p(i+1,1), e = p(i,1)
      this.face(c,a,b,d,e)
      if (cap) this.face(c,e,d,[x,y+h,z])
    }
  }

  /** True arch with underside; setting lintel fills the spandrel up to a flat deck. */
  arch(c: Swatch, x: number, y: number, z: number, yaw: number, r: number, height: number,
    band: number, depth: number, steps = 12, lintel = 0, world?:World, lift?:(offset:number)=>number) {
    const p = this.axes(x,y,z,yaw)
    const curve = (off:number)=>Array.from({length:steps+1},(_,i)=>{
      const a = (i / steps - .5)*Math.PI
      const u=Math.sin(a)*(r+(lintel?0:off))
      const v=off&&lintel?lintel:Math.cos(a)*(height+off)
      return [u,y+v+(lift?.(u)??0)]
    })
    const inside=curve(0),outside=curve(band)
    if(world)archVolume(world,x,z,yaw,depth,inside,outside)
    const point = (i: number, off: number, side: number): Point => {
      const [u,v]=(off?outside:inside)[i]
      return p(u,v-y,side*depth*.5)
    }
    for (let i=0; i<steps; i++) {
      const tone = tint(c, .88 + .24*this.random())
      for (const s of [-1, 1]) this.face(tone,point(i,0,s),point(i+1,0,s),point(i+1,band,s),point(i,band,s))
      this.face(tint(c,.72),point(i,0,-1),point(i+1,0,-1),point(i+1,0,1),point(i,0,1))
      this.face(c,point(i,band,-1),point(i+1,band,-1),point(i+1,band,1),point(i,band,1))
    }
  }

  /** Pendulous ground cover in overlapping clumps on sun-facing walls. */
  ivy(x: number, y: number, z: number, yaw: number, width: number, drop: number) {
    const p = this.axes(x,y,z,yaw)
    for (let i=0; i<width*1.5; i++) {
      const dx = (this.random()-.5)*width, len = (.15+this.random()**2)*drop
      const d = .035+this.random()*.17, w = .09+this.random()*.22
      const c = tint(0x669f48, .58+this.random()*.66)
      this.face(c,p(dx-w,.19,d),p(dx+w,.16,d),p(dx+w*.15,-len,d+.12),p(dx-w*.17,-len,d+.12))
      const leaves=this.foliage??=new Masonry(this.material,this.random)
      for (let j=0; j<len; j+=.7) {
        const s = this.random()>.5 ? 1 : -1
        const size = (.77+.25*Math.cos(35*j+dx))*(1-.4*j/len)
        const leaf = (x:number,y:number,z:number)=>p(dx+x*s*size,-j+y*size,d+.12*j/len+z*size)
        leaves.face(tint(c,1.09+.39*Math.cos(19*j)), leaf(0,.08,.02),leaf(.46,.26,.18),leaf(.76,-.41,.22), leaf(.18,-.33,.16))
        leaves.face(tint(c,.86), leaf(.18,-.33,.16),leaf(.76,-.41,.22),leaf(.6,-.64,.15))
        leaves.face(tint(c,1.13), leaf(0,-.16,.04),leaf(-.66,-.47,.29),leaf(-.46,-.99,.18),leaf(-.08,-.83,.14))
      }
    }
  }

  flush(scene: T.Scene, name: string, cast = true) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions,3))
    g.setAttribute('normal', new T.Float32BufferAttribute(this.normals,3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors,3))
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uvs,2))
    g.setIndex(this.indices)
    const mesh = new T.Mesh(g, this.material)
    mesh.name = name
    mesh.castShadow = cast
    mesh.receiveShadow = true
    scene.add(mesh)
    if (this.foliage) {
      const leaves=this.foliage.flush(scene,name+' · vine leaves',false)
      // The opaque ribbons stay visible at all distances. Subpixel leaflets are local detail.
      this.onDetail?.(leaves)
      this.foliage=undefined
    }
    this.positions = []; this.normals = []; this.colors = []; this.uvs = []; this.indices = []
    return mesh
  }
}
