import * as T from 'three'
import {random,smooth,type World} from '../world/World'
import {Masonry,tint,type Point} from './Masonry'

const brass=0xdba25c,bright=0xffdf90,copper=0x28726e,oak=0x75452e,tar=0x302d35
const deck=4.15,hinge=206,end=213.55,rise=2.49
const height=(z:number)=>deck+rise*Math.max(0,(z-hinge)/(end-hinge))

/** A cantilever from the south road, with a narrow boarding ramp over open
 * air. A single collider per span keeps feet out of the seams in the timber. */
export function airshipPier(w:World){
  const rng=random(2675)
  const b=new Masonry(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),rng)
  function planks(start:number,stop:number,width:number,rows:number){
    const span=stop-start,delta=height(stop)-height(start)
    const center=(start+stop)/2
    const thick=.38
    w.floor((x,z)=>z>=start&&z<=stop&&Math.abs(x)<=width/2?height(z):undefined)
    b.block(oak,0,height(center)-thick,center,width,thick-.097,span,0,delta,w)
    // The top .097 m comprises plank caps rather than an additional step.
    const dz=span/rows
    w.volume(0,center,width,span,height(start)-.12,height(stop),(_,z,r)=>[
      Math.max(height(start),height(z-r))-.12,Math.min(height(stop),height(z+r))])
    for(let i=0;i<rows;i++){
      const z=start+(i+.5)*dz,h=height(z)
      const wood=tint(i%3?0xb67a47:0xc58756,.81+.26*rng())
      b.block(wood,0,h-.107,z,width,.107,dz-.019,0,(dz-.019)*delta/span)
      for(const side of [-1,1]){
        const x=side*(width/2-.39)
        b.drum(tar,x,h-.022,z,.039,.028,.032,6)
        // Thin irregular grain along these cross-laid boards.
        const startX=(.05+.29*rng())*(width-1.88)*side
        const offset=(rng()-.5)*dz*.58
        const at=(u:number,v:number):Point=>[startX+u*side,height(z+v)+.004,z+v]
        b.face(tint(wood,.72),at(0,offset),at(.36,offset+.017),at(.94,offset),at(.42,offset-.011))
      }
    }
    for(const s of [-1,1]){
      b.block(tar,s*(width/2-.56),height(center)-.73,center,.32,.36,span,0,delta,w)
      b.block(copper,s*(width/2-.07),height(center)-.21,center,.16,.268,span,0,delta,w)
    }
  }
  planks(187,198,8,21)
  planks(198,hinge,10.8,15)
  planks(hinge,end,2.83,17)
  for(const side of [-1,1]){
    b.block(oak,side*3.38,-2.45,204,.55,6.28,.58,0,0,w)
    b.block(oak,side*3.38,.43,201.36,.38,.46,5.4,0,-5.22,w)
    b.block(oak,side*.84,.16,206,.35,3.64,.38,0,0,w)
    b.block(oak,side*.84,2.63,208.7,.32,.39,5.42,0,4.38,w)
  }

  // Secure the edge in short catenaries between capped timber bollards.
  const light=new T.MeshBasicMaterial({vertexColors:true})
  const lanterns=new Masonry(light,rng)
  function post(x:number,z:number,lit:boolean){
    const ground=height(z)
    const ring=(y:number,r:number,h:number,c:number,top=r,mesh=b)=>{
      mesh.drum(c,x,ground+y,z,r,h,top,12)
      w.circle(x,z,Math.max(r,top),ground+y,ground+y+h)
    }
    ring(-.17,.25,.3,copper)
    ring(.12,.174,1.25,oak)
    for(const y of [.21,.88,1,1.12])ring(y,.189,.079,y===.21?brass:0xe6bc79)
    ring(1.32,.237,.125,brass)
    if(lit){
      ring(1.43,.143,.42,copper)
      ring(1.82,.326,.161,brass,.251)
      ring(1.976,.235,.524,0xffe4a2,.293,lanterns)
      for(const s of [-1,1])for(const v of [-1,1]){
        b.block(copper,x+.181*s,ground+1.94,z+.181*v,.054,.62,.054,0,0,w)
      }
      ring(2.49,.397,.245,copper,.121)
      ring(2.73,.096,.157,bright,.047)
    }else ring(1.435,.196,.104,copper,.107)
  }
  function cord(x:number,from:number,to:number){
    const at=(t:number)=>height(from+t*(to-from))+1.084-.28*Math.sin(Math.PI*t)
    for(let i=0;i<8;i++){
      const a=at(i/8),h=at((i+1)/8)
      b.block(0xc28e53,x,(a+h)/2-.053,from+(i+.5)*(to-from)/8,.108,.106,(to-from)/8,0,h-a,w)
    }
  }
  for(const s of [-1,1]){
    for(const [x,path] of [[3.64,[188.8,193,197.2]],[5,[198.5,202,205.5]],[1.31,[206.24,209.43,213.22]]] as const){
      path.forEach((z,i)=>{
        post(x*s,z,z===193||z===205.5)
        if(i)cord(x*s,path[i-1],z)
      })
    }
    // Flanking cargo, set well back from the boarding lane.
    const x=s*3.54
    for(let i=0;i<(s>0?2:1);i++){
      const z=199.53+i*1.44
      b.block(0xa96134,x,deck,z,1.28,1.19,1.22,0,0,w)
      for(const sign of [-1,1]){
        b.block(copper,x+sign*.416,deck,z,.114,1.208,1.25,0,0,w)
        b.block(oak,x,deck+.54+sign*.48,z,1.31,.15,1.257,0,0,w)
      }
    }
    b.block(brass,s*.85,deck-.016,205.815,1.12,.053,.281,0,0,w)
  }
  // A stop across the last two stanchions keeps a running approach on the
  // boarding ramp, including after the gondola has left the dock.
  const railZ=213.22,railY=height(railZ)+.96
  b.block(copper,0,railY,railZ,2.62,.125,.116,0,0,w)
  for(const x of [-1.05,0,1.05])b.block(brass,x,railY-.018,railZ,.19,.161,.153,0,0,w)
  // The launch mark is flush with the planks at the mission's interaction point.
  const polar=(r:number,i:number,y:number):Point=>[r*Math.sin(i),deck+y,193+r*Math.cos(i)]
  for(let k=0;k<48;k++){
    const a=k*Math.PI/24,u=a+Math.PI/24
    b.face(copper,polar(0,a,.009),polar(1.21,a,.009),polar(1.21,u,.009))
    b.face(brass,polar(1.21,a,.009),polar(1.31,a,.009),polar(1.31,u,.009),polar(1.21,u,.009))
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,tip=polar(i%2?.66:1.1,a,.019)
    b.face(bright,polar(0,a,.019),polar(.27,a-.39,.019),tip)
    b.face(brass,polar(0,a,.019),tip,polar(.27,a+.39,.019))
  }
  b.flush(w.scene,'South quay • boarding ramp')
  lanterns.flush(w.scene,'South quay • navigation lamps',false)
  w.tick(()=>light.color.setScalar(1+smooth(0,1,w.night)*.37))
}
