import * as T from 'three'
import {sin,cos,PI,streams,type World} from './World'
import {seabirds} from './Birds'
import {driftingMist} from './Atmosphere'

export function flock(w:World) {
  seabirds(w)
  driftingMist(w)
}

export function titleView(camera:T.PerspectiveCamera,t:number) {
  const ratio=camera.aspect, portrait=ratio<1.08
  camera.position.set(242+sin(t*.047)*53,156+sin(t*.063)*10,834)
  camera.lookAt(0,-14,0)
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(portrait?Math.max(.52,.348/ratio):Math.max(.319,.51/ratio)))
  camera.updateProjectionMatrix()
  camera.projectionMatrix.elements[8]=portrait ? 0 : -.355
  camera.projectionMatrix.elements[9]=portrait ? (ratio<.55?-.34:-.395) : -.024
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}

/** The last glider launches under the tree. Cut outside the canopy for a
 * single wide shot without moving the traveller or flying through the roof. */
export function farewellView(camera:T.PerspectiveCamera,f:number){
  const a=.39-.28*f, r=642+122*f
  camera.position.set(r*sin(a),80+39*f,r*cos(a))
  camera.lookAt(0,79+25*f,0)
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(.422,.49/camera.aspect)))
  camera.updateProjectionMatrix()
}

export const shots=['环岛巡航','云上俯瞰','朝向穹顶','飞瀑入云','生命之树','石庭守望者','穿行回廊','远空全景']
export function film(camera:T.PerspectiveCamera,shot:number,t:number,yaw:number,pitch:number,zoom:number){
  const a=t*.081, f=.5-.5*cos(t*.19)
  function eye(x:number,y:number,z:number,tx:number,ty:number,tz:number,fov=52){
    camera.position.set(x,y,z)
    camera.lookAt(tx,ty,tz)
    camera.rotateY(-yaw)
    camera.rotateX(-pitch)
    camera.fov=T.MathUtils.clamp(fov*zoom/Math.min(1,camera.aspect),20,95)
    camera.updateProjectionMatrix()
  }
  switch(shot){
    case 0:return eye(650*sin(a+.38),-19+213*cos(a*2+.92),650*cos(a+.38),0,-23,0,44)
    case 1:return eye(sin(a*.76)*177,404+90*sin(a),cos(a*.76)*191,0,0,0,61)
    // Ease onto the centreline before passing the ivy-covered piers.
    case 2:return eye((-21+8*f)*(1-f),42-35*f,179-160*f,0,34-25*f,-16,55)
    case 3:{
      // Follow the mean parabolic fall of the four water sheets in Water.ts.
      const s=streams[0],y=-16-144*f,d=3+42*Math.sqrt(-y/247)
      return eye(171+26*f,46-236*f,278+35*f,s.x+s.ux*d,y,s.z+s.uz*d,58)
    }
    case 4:return eye(182*sin(a+.75),127+24*sin(a*1.8),-90+182*cos(a+.75),0,95,-90,64)
    case 5:return eye(9+8.8*sin(-1.42+.51*f),6.3+1.18*f,23+8.8*cos(-1.42+.51*f),9,6.87,23,43)
    case 6:return eye(-.8,7+6*sin(PI*f),180-194*f,0,10,125-155*f,62)
    default:return eye(-441+303*f,199-97*f,1080-480*f,0,-17,0,44)
  }
}
