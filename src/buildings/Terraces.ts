import {Masonry,tint} from './Masonry'
import {random,type World} from '../world/World'

// Profile seen from the lake. Leave an axial opening through both galleries
// for the hall, and a break in the eastern wall for the waterfall channel.
export const galleries=[
  {height:35,r:4.1,points:[[54,65],[78,64],[103,63],[128,60],[151,52],[175,41],[186,16],[190,-9],[188,-34],[179,-57]]},
  {height:58,r:3.8,points:[[34,18],[55,22],[77,20],[99,14],[118,4],[133,-11],[144,-31]]}
]
export function buildTerraces(w:World,stone:Masonry){
  const rng=random(5389)
  const b=new Masonry(stone.material,rng,stone.onDetail)
  const bronze=0x967451, cap=0xedd395, green=0x7c984c
  for(const [tier,{height:y,r,points}] of galleries.entries()){
    const base=tier?0xd9bf90:0xb89d77
    for(const side of [-1,1]){
      // Tapered bastions carry both the cornice and the smaller end lanterns.
      for(const [i,[u,z]] of points.entries()){
        const x=u*side
        const end=i===0||i===points.length-1
        const size=r*(end?1.28:1)
        const low=Math.min(0,w.ground(x,z)-2)
        const top=y+(end?5:1)
        b.drum(base,x,low,z,size*1.18,top-low,size*.89,12)
        w.circle(x,z,size*1.18,low,top)
        for(const [h,s,c] of [[y-4,.99,bronze],[y-3,1.07,cap],[top,1,bronze],[top+.62,1.04,cap]]){
          b.drum(c,x,h,z,size*s,.66,size*s,12)
          w.circle(x,z,size*s,h,h+.66)
        }
        b.drum(end?0x336e68:0x889846,x,top+1.28,z,size*.93,end?3.8:2.15,size*.53,12)
        b.drum(end?0xb79550:0x97a051,x,top+(end?5.08:3.43),z,size*.53,1.8,.17,12)
        w.circle(x,z,size*.93,top+1.28,top+(end?6.88:5.23))
        if(i===points.length-1)break
        const [next,v]=points[i+1]
        const dx=(next-u)*side,dz=v-z,len=Math.hypot(dx,dz)
        const angle=Math.atan2(-dz*side,dx*side)
        const cx=x+dx/2,cz=z+dz/2
        const frame=b.axes(cx,0,cz,angle)
        // Tall pointed bays. The two offset inner rings give the openings
        // depth from a grazing angle. The ground path runs under the vault.
        const width=len*.5-r*.59
        const archH=Math.min(16,width*1.54),spring=y-archH-5.4
        const color=tint(base,.91+rng()*.15)
        b.arch(color,cx,spring,cz,angle,width,archH,1.5,8,12,archH+3.45,w)
        b.arch(bronze,cx,spring,cz,angle,width,archH,.77,8.67,12,0,w)
        b.arch(cap,cx,spring,cz,angle,width+.77,archH+.77,.46,8.45,12,0,w)
        for(const s of [-1,1]){
          b.block(color,...frame(s*(len/2-r*.31),spring,0),r*.64,archH+3.5,8,angle,0,w)
          b.block(bronze,...frame(s*(width+.36),3,0),.75,spring-3,8.7,angle,0,w)
          b.block(cap,...frame(s*(width+.77),spring-.5,0),1.78,.71,9.05,angle,0,w)
        }
        b.block(bronze,...frame(0,y-2,0),len,.76,9.25,angle,0,w)
        b.block(cap,...frame(0,y-1.24,0),len,1.25,10.3,angle,0,w)
        b.block(green,...frame(0,y,0),len,.41,9.82,angle,0,w)
        b.block(0xd5bc8c,...frame(0,y+.4,0),len,.12,3.6,angle,0,w)
        for(const s of [-1,1])b.block(cap,...frame(0,y+.28,s*4.75),len,.88,.71,angle,0,w)
        b.block(0xd9b064,...frame(0,y-5.66,0),1.43,2.6,8.92,angle,0,w)
        if(i%3!==2)b.ivy(...frame((rng()-.5)*len*.59,y+1.29,5.19),angle,4+rng()*8,5+10*rng())
      }
      b.flush(w.scene,'Hanging gardens '+tier+' / '+side)
    }
  }
}
