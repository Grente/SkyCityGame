import * as T from 'three'
import type { World } from '../world/World'
import { Masonry, radial, tint, type Point } from './Masonry'
import { blockVolume, turnedVolume } from './Collision'

const tau = Math.PI*2
const brass = 0xf1b766, alabaster = 0xffe5bf, slate = 0x384e59, blue = 0x1f7383

function annulus(b: Masonry, z: number, y: number, r: number, width: number, c: number) {
  const point = (i: number, offset: number): Point => {
    const [x,pz] = radial(0,z,r+offset,i*tau/80)
    return [x,y,pz]
  }
  for(let i=0;i<80;i++) b.face(c,point(i,0),point(i+1,0),point(i+1,width),point(i,width))
}

/** The vault is inset above the high windows. Tiles and ribs radiate out from the brass oculus. */
function vault(w: World,b: Masonry) {
  const profile = [[25.7,24.8],[22.8,26.3],[17.5,28.1],[10,29.28],[4.6,29.5]]
  // Turn the underside up to meet the observatory shell, leaving the hall hollow.
  const rings=profile.slice().reverse().map(([r,y])=>[r-.18,y-.1])
  turnedVolume(w,0,-24,0,[[4.6,28.94],...rings,[25.88,24.7],[25.88,30]],32,Math.PI/32)
  function tile(a: number, j: number, dy=0): Point {
    const [r,y] = profile[j], [x,z] = radial(0,-24,r,a)
    return [x,y+dy,z]
  }
  for(let i=0;i<32;i++) {
    const a = i*tau/32, next = a+tau/32
    for(let j=1;j<profile.length;j++) {
      b.face(tint(i%2 ? blue : slate, .72+.15*j), tile(a,j-1), tile(a,j), tile(next,j), tile(next,j-1))
      b.face(brass,tile(a-.007,j-1,-.04),tile(a-.007,j,-.04),tile(a+.007,j,-.04),tile(a+.007,j-1,-.04))
    }
  }
  for(const [r,y] of profile) annulus(b,-24,y-.10,r-.18,.36,brass)
  b.drum(blue,0,29,-24,4.65,.43,4.65,32)
  b.drum(brass,0,29,-24,4.75,.09,4.79,32)
  b.drum(alabaster,0,28.94,-24,3.95,.08,3.95,32)
}

function inlay(b: Masonry) {
  const y=4.218
  for(const [r,w,c] of [[6,.73,slate],[5.89,.13,brass],[6.7,.13,brass],[11,.15,blue],[13,.21,slate],[18,.87,slate],[18.2,.09,brass],[18.68,.09,brass],[22,.17,blue]]) {
    annulus(b,-24,y+(c===brass?.006:0),r,w,c)
  }
  for(let i=0;i<32;i++) {
    const a = i*tau/32
    const p = b.axes(0,y+.004,-24,a)
    const tip = i%4===0 ? 17 : i%2===0 ? 14.8 : 10
    b.face(blue,p(-.61,0,7.4),p(0,0,tip),p(0,0,6.96))
    b.face(brass,p(.61,0,7.4),p(0,0,tip),p(0,0,6.96))
    for(let j=0;j<5;j++){
      const [x,z] = radial(0,-24,19.1,a+j*tau/160)
      b.block(slate,x,y,z,.069,j%2?.009:.012,j?.39:.83,a)
    }
  }
}

function niches(w: World,b: Masonry) {
  for(let i=0;i<16;i++) {
    const yaw = i*tau/16, [x,z] = radial(0,-24,20.4,yaw)
    const p = b.axes(x,4.2,z,yaw)
    if (i%8===0) continue
    b.block(slate,...p(0,.3,0),5.6,.29,1.27,yaw)
    b.block(alabaster,...p(0,.59,0),5.75,.11,1.35,yaw)
    blockVolume(w,x,4.2,z,5.75,.7,1.35,yaw,0)
    for (const s of [-1,1]) {
      b.block(brass,...p(2.2*s,0,0),.4,.41,1.09,yaw)
    }
    // Suspended indigo standards at alternate piers.
    if (i%2===0) continue
    const [px,pz] = radial(0,-24,23.9,yaw+tau/32)
    const q = b.axes(px,0,pz,yaw+tau/32)
    b.block(brass,...q(0,21.33,0),3.27,.18,.18,yaw+tau/32,0,w)
    blockVolume(w,...q(0,8,-.23),2.6,13.4,.52,yaw+tau/32,0)
    for(const s of [-1,1]) {
      b.face(s>0 ? blue : 0x2e8792,q(0,21.4,-.2),q(s*1.3,21.4,0),q(s*1.28,10,-.28),q(0,8,-.39))
      b.face(brass,q(s*1.18,21.4,-.11),q(s*1.27,21.4,-.11),q(s*1.25,10,-.34),q(s*1.16,10,-.34))
      b.face(brass,q(0,17.4,-.4),q(s*.78,14.8,-.4),q(0,11,-.5))
      b.face(blue,q(0,16.15,-.46),q(s*.44,14.8,-.46),q(0,12.7,-.52))
    }
  }
}

/** Faceted crown with two tapered poles and an independently pulsing inner stone. */
function crystal(w: World) {
  const group = new T.Group()
  const verts: number[] = [], colors: number[] = []
  const layers = [[.01,-2.12],[.87,-.18],[.93,.43],[.61,1.29],[.01,2.07]]
  const tones = [0x166cda,0x46defc,0x3facf3,0xc5ffff,0x5b8dfa,0x86feff,0x1f76ba]
  function point(i: number, j: number) {
    const [r,y] = layers[j], [x,z] = radial(0,0,r,(i+.16*j)*tau/7)
    verts.push(x,y,z)
    const c = tint(tones[(i+2*j)%7],.94)
    colors.push(c.r,c.g,c.b)
  }
  for(let i=0;i<7;i++) for(let j=0;j<4;j++) {
    point(i,j); point(i+1,j); point(i+1,j+1)
    point(i,j); point(i+1,j+1); point(i,j+1)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  const stone = new T.Mesh(g,new T.MeshStandardMaterial({
    vertexColors:true,flatShading:true,transparent:true,roughness:.22,opacity:.67,
    emissive:0x14499f,emissiveIntensity:.74
  }))
  const inner = new T.Mesh(new T.OctahedronGeometry(.63),new T.MeshBasicMaterial({color:0xc0ffff}))
  inner.scale.y=2.47
  group.add(stone,inner)
  const lamp = new T.PointLight(0x4cd9ff,115,24,1.78)
  const disk = new T.Mesh(new T.CircleGeometry(1.34,36),new T.MeshBasicMaterial({color:0x42d4ff}))
  disk.rotation.x=-Math.PI/2
  disk.position.set(0,5.794,-30)
  w.scene.add(group,lamp,disk)
  const hoops = [2.42,2.73,3.03].map((r,i)=>{
    const hoop = new T.Mesh(new T.TorusGeometry(r,i===1?.095:.052,6,72),
      new T.MeshStandardMaterial({color:i===1?0xffcb64:0xa6dfff,emissive:i===1?0x593314:0x3f83ad,roughness:.61}))
    hoop.position.set(0,8.68,-30)
    w.scene.add(hoop)
    return hoop
  })
  // Reserve the full swept volume of the spinning hoops even while charged.
  // A static envelope avoids trapping a nearby player when the rings expand.
  const radius=4
  w.volume(0,-30,2*radius,2*radius,5.5,13.85,(x,z,r)=>{
    const d=Math.max(0,Math.hypot(x,z+30)-r)
    if(d>=radius)return
    const dy=Math.sqrt(radius*radius-d*d)
    return [Math.max(5.5,8.51-dy),9.85+dy]
  })
  const motes = new Float32Array(3*126)
  const cloud = new T.BufferGeometry()
  cloud.setAttribute('position',new T.BufferAttribute(motes,3))
  const particles = new T.Points(cloud,new T.PointsMaterial({color:0x8bfaff,size:.078,blending:T.AdditiveBlending,depthWrite:false}))
  particles.position.set(0,5.8,-30)
  cloud.boundingSphere = new T.Sphere(new T.Vector3(0,4,0),9)
  w.scene.add(particles)
  let charging=0, power=0, phase=0
  const awaken = () => {
    charging=8
    return '风轮再度转动，穹顶深处传来悠长的回响。'
  }
  w.interact(0,6,-30,8,'唤醒风之心',awaken)
  w.tick((t,dt)=>{
    if (w.camera.position.distanceToSquared(disk.position)>170**2) {
      group.visible = disk.visible = particles.visible = false
      for (const h of hoops) h.visible=false
      lamp.intensity=0
      return
    }
    group.visible = disk.visible = particles.visible = true
    charging=Math.max(0,charging-dt)
    power=T.MathUtils.damp(power,charging>0?1:0,1.8,dt)
    phase+=dt*(1+power*3)
    const y=8.68+.17*Math.sin(phase*.85)+power
    group.position.set(0,y,-30)
    group.rotation.y=phase*.38
    inner.rotation.y=phase
    lamp.position.copy(group.position)
    lamp.intensity=161+41*Math.cos(phase*1.35)+power*249
    stone.material.emissiveIntensity=.67+.3*Math.cos(phase*1.35)+power*.4
    for(const [i,h] of hoops.entries()) {
      h.visible=true
      h.position.y=y
      h.rotation.set(.46+.52*Math.sin(phase*.28+i*2.1),phase*(.21+.05*i)+i*1.7,0)
      h.scale.setScalar(1+.28*power)
    }
    for(let i=0;i<motes.length/3;i++) {
      const f = (i*.1149+phase*(.04+(i%15)*.005))%1
      const a = i*12.135+phase*.58
      const r = (.81+5*f*f+.73*Math.sin(i))*(1+.34*power)
      motes[3*i]=r*Math.cos(a)
      motes[3*i+1]=f*8.6
      motes[3*i+2]=r*Math.sin(a)
    }
    cloud.attributes.position.needsUpdate=true
  })
  return awaken
}

export function heart(w: World,b: Masonry) {
  vault(w,b)
  inlay(b)
  niches(w,b)
  b.drum(slate,0,4.2,-30,4.35,.17,4,40)
  b.drum(alabaster,0,4.37,-30,3.7,.16,3.44,40)
  b.drum(brass,0,4.53,-30,3.11,.18,2.71,40)
  b.drum(blue,0,4.71,-30,2.55,.77,2.18,20)
  b.drum(brass,0,5.48,-30,2.24,.16,2.42,40)
  b.drum(slate,0,5.64,-30,2.42,.14,2.5,40)
  annulus(b,-30,5.79,1.43,.12,brass)
  w.floor((x,z)=>{
    const r=Math.hypot(x,z+30)
    return r<3.44?4.53:r<4.05?4.37:undefined
  })
  turnedVolume(w,0,-30,0,[[4.35,4.2],[4,4.37],[3.7,4.37],[3.44,4.53],[3.11,4.53],[2.71,4.71],
    [2.6,4.71],[2.6,4.81],[2.32,5.48],[2.42,5.64],[2.5,5.79]],40)
  for(let i=0;i<20;i++){
    const yaw=i*tau/20,[x,z]=radial(0,-30,2.39,yaw)
    const p=b.axes(x,4.81,z,yaw)
    b.face(brass,p(0,0,.21),p(.27,.28,.032),p(0,.59,-.068),p(-.27,.28,.032))
    if (i%5!==2) continue
    const [px,pz]=radial(0,-30,3.32,yaw+tau/40)
    b.drum(slate,px,4.37,pz,.56,.43,.4,8)
    b.drum(alabaster,px,4.8,pz,.39,1.54,.32,8)
    b.drum(brass,px,6.34,pz,.43,.14,.39,8)
    b.drum(blue,px,6.48,pz,.4,.64,.014,8)
    w.circle(px,pz,.49,4.2,7.12)
  }
  const interior=b.flush(w.scene,'Nautical vault · meridian floor and seats')
  w.tick(()=>{ interior.visible=w.camera.position.distanceToSquared(interior.geometry.boundingSphere?.center??interior.position)<270**2 })
  return crystal(w)
}
