import * as T from 'three'
import {courts,lawn,pools,waterline,type Pool} from '../world/Courts'
import {random,type World} from '../world/World'
import {Masonry,radial,tint,type Point} from './Masonry'
import {blockVolume,turnedVolume} from './Collision'

const stone=0xe6d3ac, light=0xffffdf, ochre=0xc69b5f, patina=0x779b7b
const pi=Math.PI
const waterEdge=-1.82
const steps=[[-.96,.43,patina],[-.1,.73,ochre],[.76,1.02,stone],[1.88,1.29,light]]

// Three shallow steps inside each basin let a walker leave the water at
// any point. The stone coping covers the coarse shoreline triangles.
function rim(w:World,b:Masonry,p:Pool){
  const {x,z,r,rz}=p
  const n=rz?4:48
  const point=(i:number,d:number,y:number):Point=>{
    if(rz)return [x+(i===1||i===2?1:-1)*(r+d),y,z+(i===0||i===1?1:-1)*(rz+d)]
    const a=i*2*pi/n
    return [x+Math.sin(a)*(r+d),y,z+Math.cos(a)*(r+d)]
  }
  let inner=waterEdge, bottom=-1.7
  for(const [outer,top,c] of steps){
    const lo=inner, base=bottom
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      const a=point(i,lo,top),d=point(j,lo,top)
      b.face(tint(c,.75),point(j,lo,base),point(i,lo,base),a,d)
      b.face(tint(c,.84+.16*b.random()),a,point(i,outer,top),point(j,outer,top),d)
      if(top>lawn)b.face(stone,point(i,outer,lawn-.25),point(j,outer,lawn-.25),point(j,outer,top),point(i,outer,top))
    }
    w.volume(x,z,2*(r+outer),2*((rz??r)+outer),base,top,(u,v,margin)=>{
      const distance=waterline(p,u,v)
      if(distance>=lo-margin&&distance<=outer+margin)return [base,top]
    })
    inner=outer
    bottom=top
  }
}

function column(w:World,b:Masonry,x:number,z:number,y:number,h:number,r:number,ruin=false){
  const profile=ruin?
    [[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.9,h],[.74,h+.21]]:
    [[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.76,h-1.02],[.93,h-.86],
      [.92,h-.65],[1.34,h-.36],[1.38,h]]
  const colors=[stone,light,ochre,stone,light,patina,light,stone]
  const shape=profile.map(([size,v])=>[size*r,v])
  for(let i=1;i<shape.length;i++){
    const [a,lo]=shape[i-1],[t,hi]=shape[i]
    b.drum(colors[i-1],x,y+lo,z,a,hi-lo,t,10,i===shape.length-1)
  }
  turnedVolume(w,x,z,y,shape,10)
}

function gallery(w:World,b:Masonry,p:Pool){
  if(p.arc===undefined)return
  const count=7, step=pi/count, radius=p.r+1.24
  const height=5.9, y=1.29
  for(let i=0;i<=count;i++){
    const a=step*i-p.arc
    const [x,z]=radial(p.x,p.z,radius,a)
    column(w,b,x,z,y,i===count?2.18:height,.47,i===count)
    if(i>=count-1)continue
    const yaw=a+step/2,half=radius*Math.sin(step/2)
    const [u,v]=radial(p.x,p.z,radius*Math.cos(step/2),yaw)
    b.arch(stone,u,y+height,v,yaw,half-.38,1.55,.46,1.06,8,2.09,w)
    b.block(light,u,y+height+2.09,v,2*half+.37,.27,1.38,yaw,0,w)
    if(i%3===0){
      b.block(patina,u,y+height+2.36,v,1.93*half,.16,1.24,yaw,0,w)
      b.ivy(u,y+height+2.46,v,yaw+pi,half*1.52,3)
    }
  }
}

function fallenShaft(w:World,b:Masonry,x:number,z:number){
  column(w,b,x+4.55,z-6.12,lawn,1.62,1.09,true)
  const yaw=-.7
  for(const [offset,r,length,tilt] of [[-4,1.04,4.72,.06],[.33,.96,3.3,-.11],[3.71,.89,2.9,.12],[5.95,1.33,.75,.16]]){
    const [cx,cz]=radial(x,z,offset,yaw)
    const y=lawn+r-.054
    const p=b.axes(cx,y,cz,yaw+tilt),end=length/2
    const rim=(i:number,v:number)=>p(Math.cos(i*pi/6)*r,Math.sin(i*pi/6)*r,v)
    for(let i=0;i<12;i++){
      b.face(i%2?stone:light,rim(i,-end),rim(i+1,-end),rim(i+1,end),rim(i,end))
      b.face(ochre,rim(i,end),rim(i+1,end),p(0,0,end))
      b.face(ochre,rim(i+1,-end),rim(i,-end),p(0,0,-end))
    }
    blockVolume(w,cx,y-r,cz,r*2,r*2,length,yaw+tilt,0)
  }
}

export function waterGardens(w:World,stonework:Masonry){
  // Independent random stream preserves all pre-existing architectural detail.
  const rng=random(1704),b=new Masonry(stonework.material,rng,stonework.onDetail)
  for(const p of pools){
    rim(w,b,p)
    gallery(w,b,p)
  }
  // The same height samples used by the walking surface are used by the map.
  w.floor((x,z)=>{
    for(const p of pools){
      if(Math.abs(x-p.x)>p.r+2||Math.abs(z-p.z)>(p.rz??p.r)+2)continue
      const d=waterline(p,x,z)
      if(d>=waterEdge)for(const [end,level] of steps)if(d<=end)return level
    }
  })

  // Worn flagstones sit flush with the lawn. Keep the main crossing intact,
  // with broken edges and patches of grass along the outside walks.
  const wear=random(2718)
  const path=(x:number,z:number,width:number,depth:number)=>{
    const alongX=width>depth, length=Math.max(width,depth),n=Math.ceil(length/2.1)
    const half=Math.min(width,depth)/2,outer=half<1
    const corner=(u:number,v:number):Point=>alongX?[x+u,lawn+.032,z+v]:[x+v,lawn+.032,z+u]
    for(let i=0;i<n;i++){
      if(outer&&wear()<.135)continue
      const u=(i/n-.5)*length, v=u+length/n
      const chip=()=>wear()**4*(outer?.72:.38)
      const color=tint(outer?0xddc791:0xf6d398,.79+wear()*.22)
      b.face(color,corner(u+chip(),half-chip()),corner(v-chip(),half-chip()),
        corner(v-chip(),-half+chip()),corner(u+chip(),-half+chip()))
    }
  }
  for(const {x,z,rx,rz} of courts){
    const u=rx-1.5,v=rz-1.5
    for(const s of [-1,1]){
      path(x+s*u,z,1.44,2*v+1.44)
      path(x,z+s*v,2*u-1.44,1.44)
    }
    if(rx<20)continue
    path(x,z,2*u-1.44,2.28)
    for(const s of [-1,1])path(x,z+s*(v+.42)/2,2.2,v-1.86)
    fallenShaft(w,b,x+(x<0?16:-15),z+(x<0?-16:14))
    for(let i=0;i<6;i++){
      if(x>0&&i===2)continue // Open the diagonal approach to the eastern basin.
      const px=x-2.97,pz=z+(i-2.5)*9.5
      const h=[18.3,16.9,2.1,15.2,1.19,12.8][i]
      column(w,b,px,pz,lawn,h,1.08,h<3)
      if(i===1||i===3)b.ivy(px,lawn+h,pz+1.12,0,2.3,7.5)
    }
  }
  b.flush(w.scene,'Garden porticoes and stepped cisterns')
  topiary(w,random(1457))
}

function topiary(w:World,rng:()=>number){
  const shape=new T.DodecahedronGeometry(1,0)
  const {position,normal}=shape.attributes
  const colors=[]
  for(let i=0;i<position.count;i++){
    const tone=.81+.35*position.getY(i)
    colors.push(tone,tone,tone*.9)
    normal.setXYZ(i,position.getX(i),position.getY(i),position.getZ(i))
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const bushes=new T.InstancedMesh(shape,new T.MeshLambertMaterial({vertexColors:true}),2250)
  const obj=new T.Object3D()
  let k=0
  function shrub(x:number,z:number,r:number,h:number){
    if(h>4)w.circle(x,z,.34,lawn,lawn+.64*h)
    for(let i=0;i<5;i++){
      const radius=r*(i?.35+.35*rng():.78)
      obj.position.set(x+(i?.55*r*Math.sin(2.4*i):0),lawn+(i?.32:.48)*h,z+(i?.55*r*Math.cos(2.4*i):0))
      obj.scale.set(radius,h*(i?.39:.62),radius)
      obj.rotation.y=rng()*6.28
      obj.updateMatrix()
      bushes.setMatrixAt(k,obj.matrix)
      bushes.setColorAt(k++,tint(i?0x388448:0x529056,.72+.53*rng()))
    }
  }
  for(const {x,z,rx,rz} of courts){
    for(let i=0;i<132;i++){
      const dx=(rng()*2-1)*(rx-4),dz=(rng()*2-1)*(rz-4)
      if(rx>20&&(Math.abs(dx)<5.8||Math.abs(dz)<3.6))continue
      if(pools.some(p=>waterline(p,x+dx,z+dz)<3.44))continue
      const r=.71+rng()*1.33
      shrub(x+dx,z+dz,r,r*(.79+rng()*.69))
    }
    if(rx>20)for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        const px=x+3.14,pz=z+s*(7.8+i*5.78)
        if(pools.some(p=>waterline(p,px,pz)<3.6))continue
        const height=4.5+2.3*rng()
        if(x<0&&s>0&&i===0)shrub(px,pz,.87,1.12)
        else shrub(px,pz,1.27,height)
      }
    }
  }
  bushes.count=k
  bushes.castShadow=bushes.receiveShadow=true
  w.scene.add(bushes)
}
