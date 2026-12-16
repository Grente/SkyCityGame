import * as T from 'three'
import {cos,sin,PI,smooth,type World} from '../world/World'
import {farewell} from './Journey'

// The pier is 10.8 m wide here. Each wingtip overhangs it by about 60 cm.
export const launchScale=.545
export const launchDuration=4.4

function position(p:T.Vector3,f:number){
  const turn=Math.max(0,(f-.42)/.58)
  // Rise past the lanterns and the ramp before turning out over the clouds.
  return p.set(-7*turn*turn,1.015+26*f*f,60*f*f)
}

export function launchPose(plane:T.Object3D,f:number){
  position(plane.position,f)
  const turn=Math.max(0,(f-.42)/.58)
  const bank=smooth(.35,.67,f)*smooth(1.08,.71,f)
  const pitch=smooth(.04,.34,f)*(.37-.14*smooth(.44,.91,f))
  plane.rotation.set(.27*bank,-PI/2-Math.atan2(14*turn/.58,120*f),pitch,'YZX')
}

// Sample the same path as the aircraft, independent of player position and
// frame rate. Arc from the front quarter to the trailing wing as it climbs.
export function launchView(w:World,f:number){
  const c=w.camera
  const p=position(c.position,f)
  const x=p.x+farewell.x,y=p.y+w.height(farewell.x,farewell.z),z=p.z+farewell.z
  const orbit=smooth(-.14,1.04,f),a=.98+1.7*orbit
  const distance=11.7+3.1*smooth(.6,1,f)
  c.position.set(x-distance*sin(a),y+4.15-3.35*orbit,z+distance*cos(a))
  c.lookAt(x,y-.05,z-.55+.7*orbit)
  c.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(.31,.6/c.aspect)))
  c.updateProjectionMatrix()
}
