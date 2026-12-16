import * as T from 'three'
import { random, type World } from '../world/World'
import { Masonry, radial, tint, limestone, type Point, type Swatch } from './Masonry'
import { heart } from './Heart'
import { aqueduct, fountain } from './Waterworks'
import { waterGardens } from './WaterGardens'
import { buildTerraces } from './Terraces'
import { airshipPier } from './AirshipPier'
import { blockVolume, turnedVolume } from './Collision'

const sand = 0xeac797, ash = 0x9b8369, light = 0xffedc0, patina = 0x358984
const gold = 0xe9ac4f, moss = 0x6c9844
const pi = Math.PI, tau = pi*2

/** Profile in (radius, elevation) pairs. */
function turn(b: Masonry, c: Swatch, x: number, z: number, base: number, profile: number[][], n = 16, w?: World) {
  if(w)turnedVolume(w,x,z,base,profile,n)
  for (let i=1; i<profile.length; i++) {
    const [r, y] = profile[i-1], [r1,y1] = profile[i]
    b.drum(c,x,base+y,z,r,y1-y,r1,n,i===profile.length-1)
  }
}

function pillar(w: World, b: Masonry, x: number, y: number, z: number, r: number, h: number, broken = false) {
  b.block(ash,x,y-.3,z,r*3,.65,r*3,0,0,w)
  turn(b,light,x,z,y,[[1.46*r,.35],[1.45*r,.61],[1.12*r,.87],[r,1],[.8*r,h-1.1]],12,w)
  b.drum(gold,x,y+.9,z,r*1.06,.17)
  w.circle(x,z,r*1.06,y+.9,y+1.07)
  if (broken) {
    b.drum(ash,x,y+h-1.11,z,.81*r,.4,.64*r)
    w.circle(x,z,.81*r,y+h-1.11,y+h-.71)
    b.ivy(x,y+h-.65,z+.68*r,0,r*1.4,h*.54)
  } else {
    turn(b,light,x,z,y+h,[[.84*r,-1.12],[.84*r,-.8],[1.25*r,-.43],[1.29*r,-.18]],16,w)
    b.drum(gold,x,y+h-.89,z,r*.92,.17)
    w.circle(x,z,r*.92,y+h-.89,y+h-.72)
    b.block(sand,x,y+h-.19,z,2.56*r,.3,2.56*r,0,0,w)
  }
}

/** Oxidised copper tiles follow a bell profile. Raised gilded seams converge on a finial. */
function dome(w: World, b: Masonry, x: number, y: number, z: number, r: number, h: number, sides: number) {
  const copper = tint(patina,.68+.58*b.random())
  const profile = [[1,0],[.95,.14],[.83,.39],[.66,.59],[.4,.78],[.16,.9],[.07,1]]
  turnedVolume(w,x,z,y,profile.map(([rr,hh])=>[r*rr+.07,h*hh]),sides,pi/sides)
  const p = (angle: number, j: number, lift: number): Point => {
    const [rr,hh] = profile[j]
    const [a,d] = radial(x,z,r*rr+lift,angle)
    return [a,y+h*hh,d]
  }
  for (let i=0; i<sides; i++) {
    const a = i*tau/sides, a1 = (i+1)*tau/sides
    const c = tint(copper,.88+b.random()*.21)
    for (let j=1; j<profile.length; j++) {
      b.face(tint(c,.84+.06*j),p(a,j-1,0),p(a1,j-1,0),p(a1,j,0),p(a,j,0))
      if (i%2===0) b.face(gold,p(a-.014,j-1,.07),p(a+.014,j-1,.07),p(a+.014,j,.07),p(a-.014,j,.07))
    }
  }
  b.drum(gold,x,y-.15,z,r*1.02,.42,r,sides,false)
  w.circle(x,z,r*1.02,y-.15,y+.27)
  turn(b,gold,x,z,y+h,[[.1*r,-.07*h],[.1*r,.01*h],[.044*r,.045*h],[.044*r,.15*h],[.075*r,.18*h],[.045*r,.23*h],[.006*r,.48*h]],10,w)
}

function windows(w: World, b: Masonry, glass: Masonry, x: number, y: number, z: number, r: number, h: number, n: number) {
  const radius = r*Math.cos(pi/n)
  const width = Math.min(h*.31, r*Math.sin(pi/n)*.5)
  // The trim stands proud of the shaft. Cover the sill and frame with two narrow
  // collars rather than registering each individual window stone as a collider.
  const sill=(radius+.307)/Math.cos(pi/n),frame=(radius+.197)/Math.cos(pi/n)
  turnedVolume(w,x,z,y,[[sill,-.21],[sill,.01],[frame,.01],[frame,h+.18]],n)
  for (let i=0; i<n; i++) {
    const a = i*tau/n, [px,pz] = radial(x,z,radius+.032,a)
    const p = b.axes(px,y,pz,a)
    const rise = h-width
    glass.face(0x1b323a,p(-width,0,0),p(width,0,0),p(width,rise,0),p(-width,rise,0))
    for (let j=0; j<6; j++) {
      const arc = (q: number) => p(width*Math.sin(q*pi/6),rise+width*Math.cos(q*pi/6),0)
      glass.face(0x1b323a,p(0,rise,0),arc(j-3),arc(j-2))
    }
    b.block(light,px,y-.21,pz,width*2.7,.22,.55,a)
    b.arch(light,px,y+rise,pz,a,width,width,.18,.33,6)
    for(const s of [-1,1]) b.block(ash,...p(s*(width+.085),0,0),.17,rise,.3,a)
    if (i%3 === 0) b.block(gold,px,y,pz,.13,h,.17,a)
  }
}

function tower(w: World, b: Masonry, trim: Masonry, glass: Masonry, x: number, z: number, r: number, h: number, ruin = false) {
  const y = w.ground(x,z), top = y+h, n = r>13 ? 20 : 12
  const stone = tint(b.random()>.5 ? sand : light, .89+.23*b.random())
  turn(b,stone,x,z,y,[[r*1.12,-10],[r*1.1,.19*h],[r,.24*h],[r,.62*h],[.91*r,.69*h],[.91*r,h]],n,w)
  b.drum(ash,x,y+h*.22,z,r*1.09,.68,r*1.06,n,false)
  b.drum(gold,x,y+h*.65,z,r*.99,.51,r*.99,n,false)
  turnedVolume(w,x,z,y+h*.22,[[r*1.09,0],[r*1.06,.68]],n)
  turnedVolume(w,x,z,y+h*.65,[[r*.99,0],[r*.99,.51]],n)
  windows(w,trim,glass,x,y+h*.34,z,r,Math.min(10,h*.2),n)
  windows(w,trim,glass,x,y+h*.77,z,.91*r,Math.min(8,h*.15),n)
  for (let i=0; i<n; i+=2) {
    const a = (i+.5)*tau/n, [px,pz] = radial(x,z,r*.99,a)
    b.drum(sand,px,y-6,pz,r*.14,6+h*.61,r*.094,8)
    b.drum(light,px,y+h*.61,pz,r*.118,1,r*.075,8)
    turnedVolume(w,px,pz,y,[[r*.14,-6],[r*.094,h*.61],[r*.118,h*.61],[r*.075,h*.61+1]],8)
    if (b.random()<.6) b.ivy(px,y+h*.62,pz,a,r*.46,h*.3)
    if (ruin && i%3) b.block(sand,px,top,pz,r*.35,2+b.random()*5,r*.32,a,0,w)
  }
  b.drum(ash,x,top-1.7,z,r*.92,.45,r*.96,n,false)
  b.drum(light,x,top-1.25,z,r*.96,1.25,r*1.02,n)
  turnedVolume(w,x,z,top,[[r*.92,-1.7],[r*.96,-1.25],[r*1.02,0]],n)
  if (!ruin) {
    dome(w,b,x,top,z,r*.98,r*(.7+b.random()*.63),n)
  } else {
    b.drum(moss,x,top,z,r,.52,.92*r,n)
    w.circle(x,z,r,top,top+.52)
    b.ivy(x,top+.5,z+r,0,r*.9,h*.41)
  }
}

function rotunda(w: World,b: Masonry,glass: Masonry) {
  const n = 16, r = 26, half = r*Math.tan(pi/n)
  b.drum(ash,0,3.91,-24,28,.21,28,48)
  b.drum(sand,0,4.12,-24,27,.08,27,48)
  w.circle(0,-24,28,3.91,4.12)
  w.circle(0,-24,27,4.12,4.2)
  w.floor((x,z)=>Math.hypot(x,z+24)<27 ? 4.2 : undefined)
  for (let i=0; i<n; i++) {
    const a = i*tau/n, [x,z] = radial(0,-24,r,a)
    const p = b.axes(x,4,z,a), gate = i%8===0
    const opening = gate ? 4.25 : 3.18
    const sill = gate ? 0 : 3.8
    if (sill) {
      b.block(sand,x,4,z,half*2,sill,2.25,a,0,w)
      b.block(light,x,4+sill-.27,z,half*2,.4,2.9,a,0,w)
    }
    for (const s of [-1,1]) {
      const dx = (half+opening)*.5*s
      b.block(light,...p(dx,sill,0),half-opening+.44,21-sill,2.2,a,0,w)
      if (gate) b.block(ash,...p(dx,1,0),half-opening+.47,1,2.34,a,0,w)
    }
    b.arch(sand,x,18,z,a,opening,5.8,1,2.2,14,7,w)
    b.arch(light,x,18,z,a,opening,5.8,.58,3,14,0,w)
    b.arch(gold,x,18,z,a,opening+.23,6.03,.12,3.08,16,0,w)
    b.block(light,x,25,z,half*2+.45,1.2,3.6,a,0,w)
    b.block(gold,x,26.2,z,half*2+.45,.39,3.81,a,0,w)
    b.block(sand,x,26.59,z,half*2+.45,2.5,3.25,a,0,w)
    const [cx,cz] = radial(0,-24,27.63,a+pi/n)
    pillar(w,b,cx,4,cz,1.26,14)
    if(i%3!==0) b.ivy(cx,26.6,cz,a+pi/n,4.7,7+b.random()*7)
  }
  turn(b,light,0,-24,29,[[28.6,0],[28.6,.7],[26,1.1],[25.9,3],[23.3,5],[23.3,12],[22,13]],32,w)
  windows(w,b,glass,0,34.8,-24,23.3,4.7,32)
  b.drum(gold,0,41.2,-24,23.4,.63,23.45,32,false)
  b.drum(patina,0,41.83,-24,23.55,5,18.2,32,false)
  b.drum(light,0,46.83,-24,18.55,15,18.55,24)
  windows(w,b,glass,0,49,-24,18.55,10.5,24)
  b.drum(ash,0,61,-24,18.91,.7,19.2,32,false)
  b.drum(light,0,61.7,-24,19.2,1.5,19.9,32)
  turnedVolume(w,0,-24,0,[[23.4,41.2],[23.55,41.83],[18.2,46.83]],32)
  turnedVolume(w,0,-24,0,[[18.55,46.83],[18.55,61.83]],24)
  turnedVolume(w,0,-24,0,[[18.91,61],[19.2,61.7],[19.9,63.2]],32)
  dome(w,b,0,63.2,-24,19.55,19,32)
  b.flush(w.scene,'Observatory · arcaded hall')
}

function causeway(w: World, b: Masonry) {
  const road = (z: number) => 4.15 + ((z>35 && z<117) ? 4.5*Math.sin((z-35)*pi/82) : 0)
  const pave = (start: number,end: number,rows: number) => {
    const step = (end-start)/rows
    if(end<=35||start>=117)w.box(0,(start+end)/2,8,end-start,4.15-1.545,4.15)
    for(let i=0; i<rows; i++) {
      const z = start+step*(i+.5), y = road(z), rise = road(z+step/2)-road(z-step/2)
      const bridge = z>35&&z<117
      b.block(ash,0,y-(bridge?1:1.5)-.045,z,bridge?10.24:8,bridge?1:1.5,step+.005,0,rise)
      const count = i%2?5:4
      const width = bridge?9:7.85
      for(let j=0; j<count; j++) {
        const x = (j-(count-1)/2)*width/count
        b.block(tint(sand,.8+b.random()*.36),x,y-.18,z,width/count-.028,.18,step-.032,0,rise)
      }
      if (bridge) for(const s of [-1,1]) {
        b.block(ash,s*4.83,y-.18,z,.65,.47,step,0,rise)
        b.block(light,s*4.83,y+.85,z,.52,.18,step,0,rise)
        b.block(sand,s*4.83,y+.22,z,.31,.68,.36)
      }
    }
  }
  pave(-89,-50,23); pave(2.5,35,19); pave(35,117,50); pave(117,187,41)
  w.floor((x,z)=>Math.abs(x)<(z>=35&&z<=117?5.12:4) && z>=-89 && z<=187 ? road(z) : undefined)
  // The deck and railings follow the camber. Leave a clear passage below each arch.
  w.volume(0,76,10.24,82,3.1,8.65,(_x,z,r)=>{
    const y=road(z)
    return [y-1.05-.18*r,y]
  })
  for(const s of [-1,1])w.volume(s*4.83,76,.65,82,3.97,9.68,(_x,z,r)=>{
    const y=road(z)
    return [y-.18-.18*r,y+1.03+.18*r]
  })
  for (let i=0; i<=5; i++) {
    const z = 35+16.4*i
    b.block(ash,0,-4,z,10.52,road(z)+3.2,2.6,0,0,w)
    for(const s of [-1,1]) {
      const x = s*4.84
      b.drum(sand,x,-4,z,1.7,road(z)+3.48,1,10)
      turnedVolume(w,x,z,0,[[1.7,-4],[1,road(z)-.52]],10)
      turn(b,light,x,z,road(z),[[1.17,-.55],[1.17,-.21],[.58,.03],[.48,1.33],[.63,1.37],[.58,1.57],[.07,1.92]],8,w)
    }
    if (i===5) continue
    const h = road(z+8.2)
    const lift=(u:number)=>road(z+8.2-u)-h
    b.arch(sand,0,-.19,z+8.2,pi*.5,6.95,h-1.46,.67,9.7,18,h-.81,w,lift)
    b.arch(light,0,-.19,z+8.2,pi*.5,6.87,h-1.55,.59,10.18,18,0,w,lift)
  }
  b.flush(w.scene,'Sun bridge and pilgrim path')
}

/** Winged sundial carved from stone. It shares the compass motif of the observatory floor. */
function sundial(w:World,b:Masonry) {
  const x=-6, z=153, y=w.ground(x,z)
  turn(b,sand,x,z,y,[[1.09,-.2],[1.09,.23],[.8,.43],[.63,1.54],[.93,1.61],[.87,1.82]],8)
  b.drum(gold,x,y+1.5,z,.86,.13,.86,12)
  const p=b.axes(x,y+2.88,z,.6)
  for(const s of [-1,1]) for(let j=0;j<6;j++) {
    const root=p(s*.26,-.92+j*.17,0)
    const edge=p(s*(1.31+j*.11),-.59+j*.29,.11)
    const tip=p(s*(1.51+j*.12),-.49+j*.31,.06)
    const back=p(s*.25,-.58+j*.17,0)
    const rib=p(s*.93,-.58+j*.22,.23)
    b.face(light,root,rib,back)
    b.face(sand,root,edge,tip,rib)
    b.face(light,rib,tip,back)
  }
  for(let i=0;i<40;i++) {
    const polar=(j:number,r:number,d:number)=>p(r*Math.cos(j*tau/40),r*Math.sin(j*tau/40),d)
    b.face(ash,polar(i,.92,-.22),polar(i,.92,.22),polar(i+1,.92,.22),polar(i+1,.92,-.22))
    for(const s of [-1,1]) {
      b.face(gold,polar(i,.92,s*.22),polar(i,.8,s*.235),polar(i+1,.8,s*.235),polar(i+1,.92,s*.22))
      b.face(patina,polar(i,.8,s*.23),p(0,0,s*.23),polar(i+1,.8,s*.23))
      if (i%5===0) {
        b.face(gold,polar(i-1.2,.29,s*.24),polar(i,.72,s*.24),polar(i+1.2,.29,s*.24))
        b.face(light,polar(i,.22,s*.24),p(0,0,s*.46),polar(i+5,.22,s*.24))
      }
    }
  }
  w.circle(x,z,1.09,y,y+1.82)
  blockVolume(w,x,y+1.84,z,4.22,2.1,.53,.6,0)
  w.circle(x,z,.47,y+2.64,y+3.12)
  w.interact(x,y+2,z,5,'端详日轮石像',()=>'八根金色指针，朝向同一片天空。')
}

function ruins(w: World,b: Masonry) {
  for(const s of [-1,1]) {
    const x = 6.32*s
    pillar(w,b,x,4,145,1.47,11)
    for(let i=0;i<7;i++) {
      const z = 120+i*9
      if (Math.abs(z-145)<4 || i===5) continue
      const xx = s*(7.5+b.random()*1.7)
      const h = 4+b.random()*11
      pillar(w,b,xx,4,z,1,h,i%3!==0)
    }
    for(let i=0;i<4;i++) {
      const z = 8+i*7
      if (i===2 || (i===1&&s<0)) continue
      pillar(w,b,s*6,4,z,.78,8,i===3)
    }
  }
  b.arch(sand,0,15,145,0,5.1,5.1,2.39,2.7,19,0,w)
  b.arch(light,0,15,145,0,5.06,5.06,.31,3.03,19,0,w)
  b.arch(gold,0,15,145,0,5.97,5.97,.18,2.92,19,0,w)
  b.ivy(-5.2,20.2,146.6,0,2.73,6.6)
  b.ivy(6.2,18,146.54,0,2.52,4.9)
  b.ivy(-6.32,15,146.95,0,2.38,5.3)
  b.ivy(6.32,15,146.95,0,2.54,3.6)
  b.block(light,0,19.45,145,1.59,3.5,3.22,0,0,w)
  sundial(w,b)
  w.interact(0,5,145,6,'读石门铭文',()=>'越过五道拱影，沿着风声寻到蓝色的心脏。')
  b.flush(w.scene,'Gate of the winds')
}

export function buildCity(w: World) {
  const rng = random(23741)
  const localDetail=(mesh:T.Mesh,base=68)=>{
    mesh.geometry.computeBoundingSphere()
    const sphere=mesh.geometry.boundingSphere!
    w.tick(()=>{
      const range=sphere.radius+base+w.quality*74
      mesh.visible=w.camera.position.distanceToSquared(sphere.center)<range*range
    })
  }
  const b = new Masonry(limestone(rng),rng,localDetail)
  const trim = new Masonry(b.material,rng)
  const pane = new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const glass = new Masonry(pane,rng)
  causeway(w,b)
  ruins(w,b)
  rotunda(w,b,glass)
  const suburbs = [
    [[-39,-15,13,47],[-35,-47,11,57],[-65,-38,14,38],[-84,-12,11,28],[-58,5,12,26]],
    [[38,-15,12,43],[35,-45,11,38],[60,-34,14,48],[59,0,9,35],[78,-8,10,25]],
    [[-92,-65,15,69],[-72,-79,9,46],[-115,-60,10,43],[-138,-32,13,29],[-132,-9,8,21]],
    [[89,-88,15,30],[120,-94,10,56],[135,-81,7,34],[146,-16,13,38],[164,4,8,22]],
    [[-67,43,8,38],[-85,39,9,19],[-107,35,12,34],[-126,37,7,41],[-145,28,7,23]],
    [[82,39,10,33],[126,30,11,31],[107,40,9,31],[99,32,7,42],[146,26,9,24]],
    [[-88,-127,12,42],[-58,-140,15,27],[42,-150,9,41],[66,-145,12,32],[78,-125,7,19]]
  ]
  for (const [i,row] of suburbs.entries()) {
    for(const [x,z,r,h] of row) if (!w.wet(x,z,r)) tower(w,b,trim,glass,x,z,r,h,h<25)
    b.flush(w.scene,'Wind towers '+i)
    const frames = trim.flush(w.scene,'Carved window surrounds '+i,false)
    localDetail(frames,110)
  }
  glass.flush(w.scene,'Celestial windows',false)
  const awaken=heart(w,b)
  waterGardens(w,b)
  buildTerraces(w,b)
  aqueduct(w,b)
  fountain(w,b)
  airshipPier(w)
  w.tick(()=>pane.emissive.setHex(0xffba4a).multiplyScalar(w.night*1.28))
  return awaken
}
