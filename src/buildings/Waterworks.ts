import * as T from 'three'
import { Masonry, radial, tint } from './Masonry'
import { random, type World } from '../world/World'
import { turnedVolume } from './Collision'

const honey = 0xd9ab78, marble = 0xffdaa4, ochre = 0xb2754f, moss=0x779543

/** Angles from +X towards +Z. The outer ring has lost some of its bays. */
export const outerRadius=272
export const aqueductSpans=[
  {start:.09,end:.884,r:239,y:14,count:7,breaches:[2]},
  {start:1.115,end:1.859,r:233,y:5.5,count:7,breaches:[3,4,5,6]},
  {start:2.08,end:2.93,r:237,y:10,count:8,breaches:[2]}
]

/** Supported by radial corbels. Three separate spans leave the watercourses open. */
export function aqueduct(w: World, b: Masonry) {
  for(const {start,end,r,y,count} of aqueductSpans) {
    const step = (end-start)/count
    const half = Math.sin(step/2)*r
    for(let i=0;i<=count;i++) {
      const a = start + step*i, yaw = Math.PI/2-a
      const [x,z] = radial(0,0,r,yaw)
      const foot = -30-b.random()*22
      const p = b.axes(x,y,z,yaw)
      const terminal = i===0||i===count
      const wide = terminal||i%4===0
      const size = wide?5.1:3.6
      b.drum(ochre,x,foot,z,.37*size,11,size,10,false)
      b.drum(honey,x,foot+11,z,size,y-foot-12.1,.92*size,12,false)
      b.drum(marble,x,y-1.19,z,size+.35,1.33,size+.47,12)
      b.drum(ochre,x,y-22.5,z,size+.18,.91,size+.18,12,false)
      b.block(ochre,...p(0,foot-y+10,-23),5.1,5.3,45,yaw,0,w)
      // A raking stone strut ties each flying pier back to the cliff.
      b.block(honey,...p(0,foot*.5-y+1,-23),4.45,5.1,45,yaw,foot+12,w)
      turnedVolume(w,x,z,0,[[.37*size,foot],[size,foot+11]],10)
      turnedVolume(w,x,z,0,[[size,foot+11],[.92*size,y-1.19],
        [size+.35,y-1.19],[size+.47,y+.14]],12)
      w.circle(x,z,size+.18,y-22.5,y-21.59)
      if(wide) {
        b.drum(honey,x,y,z,size*.91,4.5,size*.88)
        b.drum(marble,x,y+4.46,z,size*.92,.77,size*.96)
        w.circle(x,z,size*.96,y,y+5.23)
        if(terminal) {
          b.drum(0x447f74,x,y+5.23,z,size*.95,2.5,size*.61,12,false)
          b.drum(0x548e77,x,y+7.73,z,size*.61,2.27,.82,12)
          b.drum(0xe3ad4a,x,y+10,z,.82,2.17,.03,10)
          turnedVolume(w,x,z,y,[[size*.95,5.23],[size*.61,7.73],[.82,10],[.03,12.17]],12)
        } else {
          b.drum(moss,x,y+5.2,z,size*.94,.5,size*.84)
          w.circle(x,z,size*.94,y+5.2,y+5.7)
        }
        b.ivy(...p(0,4.8,size*.91),yaw,size*1.15,13)
      }
      if(i===count) continue
      const angle = yaw-step/2
      const [cx,cz] = radial(0,0,r*Math.cos(step/2),angle)
      const q = b.axes(cx,y,cz,angle)
      const h = 15 + (i%3)*1.9, radius=half-2.09
      b.arch(tint(honey,.94+.13*b.random()),cx,y-h-5,cz,angle,radius,h,1.25,6.26,16,h+3,w)
      b.arch(marble,cx,y-h-5,cz,angle,radius,h,1.19,7.2,16,0,w)
      b.block(ochre,cx,y-2.1,cz,2*half,1.3,7.25,angle,0,w)
      b.block(marble,cx,y-.8,cz,2*half,.8,7.47,angle,0,w)
      for (const sign of [-1,1]) b.block(honey,...q(0,0,sign*3.43),half*2,.81,.64,angle,0,w)
      b.block(0x588f83,...q(0,0,0),half*2,.21,6.2,angle,0,w)
      if(i%4!==2) {
        b.block(moss,...q(0,.77,3.49),1.68*half,.34,.96,angle,0,w)
        b.ivy(...q((b.random()-.5)*half,.91,4.01),angle,half*.8,h*.83)
      }
    }
    b.flush(w.scene,'Suspended aqueduct · '+start)
  }
  outerAqueduct(w,new Masonry(b.material,random(8931),b.onDetail))
}

/** A lower, weathered arcade hanging from the same axes as the inner piers.
 * The radial ties leave open sky between the two decks. */
function outerAqueduct(w:World,b:Masonry){
  const stone=0xb2afa0, ash=0x7d796a, edge=0xe2dfbf, bronze=0x77816a
  for(const {start,end,r,y:inner,count,breaches} of aqueductSpans){
    const step=(end-start)/count, half=outerRadius*Math.sin(step/2)
    const gap=outerRadius-r, y=inner-24
    const intact=(i:number)=>i>=0&&i<count&&!breaches.includes(i)
    for(let i=0;i<=count;i++){
      const before=intact(i-1), after=intact(i)
      if(!before&&!after)continue
      const yaw=Math.PI/2-start-i*step
      const [x,z]=radial(0,0,outerRadius,yaw)
      const p=b.axes(x,y,z,yaw)
      const broken=!before||!after, cap=broken||i%3===0
      const width=cap?5.95:4.8, foot=-25-b.random()*12
      const profile=[
        [0,foot],[width*.38,foot],[width*.82,foot+6],
        [width*.88,-15],[width,-14.4],[width,-13.2],
        [width*.93,-12.7],[width,-3],[width+.43,-2.5],[width+.43,.44]
      ]
      if(cap)profile.push([width*.9,.5],[width*.89,3.4],[width*.93,3.55],
        [width*.93,4.1],[width*.79,6.2],[width*.56,7.85],[width*.19,9.1],[.12,9.26])
      else profile.push([width*.81,.7],[width*.73,1.07])
      turnedVolume(w,x,z,y,profile,12)
      for(let j=1;j<profile.length;j++){
        const [radius,bottom]=profile[j-1],[top,height]=profile[j]
        const color=j>=14?bronze:j===5||j===9||j===13?edge:j<4?ash:stone
        b.drum(tint(color,.86+b.random()*.22),x,y+bottom,z,radius,height-bottom,
          top,12,j===profile.length-1)
      }
      b.block(ash,...p(0,-5,-gap/2),4.8,3.6,gap,yaw,0,w)
      b.block(edge,...p(0,-1.4,-gap/2),5.05,.82,gap,yaw,0,w)
      b.block(stone,...p(0,-12,-gap/2),3.3,3.2,gap,yaw,-16,w)
      if(broken){
        // The missing bay leaves a few stepped courses and a broken parapet.
        const s=before?-1:1
        for(let j=0;j<3;j++){
          const len=3.9-j*.95+b.random()
          b.block(j===2?edge:stone,...p(s*(4.5+len/2),-5.9+j*1.96,-.31),
            len,1.98,8.8-j*.35,yaw,0,w)
        }
        b.ivy(...p(0,3.3,width*.92),yaw,4.1,18)
      }
      if(!after)continue
      const a=yaw-step/2
      const [cx,cz]=radial(0,0,outerRadius*Math.cos(step/2),a)
      const q=b.axes(cx,y,cz,a)
      const h=11.4+2.8*b.random(), arch=half-3.75
      b.arch(tint(stone,.87+.22*b.random()),cx,y-6-h,cz,a,arch,h,1,8,10,h+3,w)
      b.arch(ash,cx,y-6-h,cz,a,arch,h,1.14,8.56,10,0,w)
      b.block(ash,cx,y-3,cz,2*half,1.26,8.9,a,0,w)
      b.block(edge,cx,y-1.74,cz,2*half,1.74,9.2,a,0,w)
      b.block(0x759a8a,cx,y,cz,2*half,.12,4.7,a,0,w)
      for(const s of [-1,1]){
        b.block(edge,...q(0,0,s*4.23),half*2,.8,.72,a,0,w)
        if(b.random()<.3)continue
        const u=(b.random()-.5)*7, size=6+8*b.random()
        b.block(moss,...q(u,.77,s*4.23),size,.43,1.09,a,0,w)
        b.ivy(...q(u,.96,s*4.7),s<0?a+Math.PI:a,size*.64,10+b.random()*10)
      }
    }
    b.flush(w.scene,'Broken outer aqueduct · '+start)
  }
}

export function fountain(w: World, b: Masonry) {
  const x=-15, z=20
  b.drum(ochre,x,3.8,z,4.8,.44,4.6,36)
  b.drum(honey,x,4.24,z,4.38,.57,4.49,36,false)
  b.drum(marble,x,4.81,z,4.59,.25,4.55,36,false)
  b.drum(marble,x,5.06,z,4.55,0,4.03,36,false)
  b.drum(ochre,x,5.06,z,4.03,-.6,4.03,36,false)
  b.drum(0x50b9bf,x,4.52,z,4.04,.3,4.04,36)
  b.drum(honey,x,4.83,z,1.35,1.13,.68)
  b.drum(marble,x,5.96,z,.68,.63,1.61)
  b.drum(0x53bbc9,x,6.59,z,1.6,.06,1.61)
  b.drum(ochre,x,6.65,z,.66,1.05,.29)
  b.drum(marble,x,7.7,z,.37,.21,.42)
  turnedVolume(w,x,z,0,[[4.8,3.8],[4.6,4.24],[4.38,4.24],[4.49,4.81],
    [4.59,4.81],[4.55,5.06],[4.03,5.06],[4.03,4.82]],36)
  turnedVolume(w,x,z,0,[[1.35,4.82],[.68,5.96],[1.61,6.59],[1.61,6.65],
    [.66,6.65],[.29,7.7],[.42,7.91]],14)
  b.flush(w.scene,'Rain cistern')
  const positions = new Float32Array(3*960)
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(positions,3))
  const drops = new T.Points(g,new T.PointsMaterial({color:0xcffaff,size:.105,transparent:true,opacity:.71,depthWrite:false}))
  g.boundingSphere = new T.Sphere(new T.Vector3(0,3,0),6)
  drops.position.set(x,4,z)
  w.scene.add(drops)
  let pulse=0
  w.interact(x,5,z,7.5,'轻触泉水',()=>{
    pulse=1
    return '水珠升入风中，落在铜制的莲瓣上。'
  })
  w.tick((t,dt)=>{
    drops.visible=w.camera.position.distanceToSquared(drops.position)<200**2
    if(!drops.visible)return
    pulse=Math.max(0,pulse-dt*.21)
    for(let i=0;i<960;i++){
      const f=(t*.86+(i%80)/80)%1, a=Math.floor(i/80)*Math.PI/6
      const radius=.03+3.31*f+.031*Math.sin(i)
      positions[i*3]=Math.sin(a)*radius
      positions[i*3+1]=3.9-3.06*f+(8.5+9*pulse+.32*Math.cos(t*1.2+a))*f*(1-f)+.04*Math.sin(i*17)
      positions[i*3+2]=Math.cos(a)*radius
    }
    g.attributes.position.needsUpdate=true
  })
}
