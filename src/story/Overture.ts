import * as T from 'three'
import {sin,cos,clamp,type World} from '../world/World'
import {buildVillage} from './Village'
import {buildVoyage} from './Voyage'

/** Keep narrative sets out of the main island pass. Geometry is made once, on first use. */
export function buildOverture(w: World): (chapter:number,time:number,progress:number)=>void {
  const valley=new T.Group(),air=new T.Group()
  valley.name='The railway valley'
  air.name='Air passage'
  valley.visible=air.visible=false
  w.scene.add(valley,air)
  let railroad:ReturnType<typeof buildVillage>|undefined
  let voyage:ReturnType<typeof buildVoyage>|undefined
  const c=w.camera
  return (chapter,t,f)=>{
    valley.visible=chapter===0
    air.visible=chapter===1
    if(chapter===0){
      railroad??=buildVillage(valley)
      railroad(t)
      const portrait=clamp((.95-c.aspect)*2)
      c.position.set(-2+4.4*sin(.096*t),148+.52*sin(.16*t)+f*7,88-4.3*sin(.051*t)-f*10+24*portrait)
      c.lookAt(-4*portrait,134+12*f,0)
      c.fov=42+Math.max(0,1.32-c.aspect)*28
    }else if(chapter===1){
      voyage??=buildVoyage(air)
      const narrow=clamp((1.68-c.aspect)/1.12)
      voyage(t,f,narrow)
      const zoom=Math.max(1,1.42/c.aspect)
      c.position.set(-6+2*sin(t*.13)+4*f,174+1.75*cos(t*.19),58*zoom-8*f)
      c.lookAt(-6+3*narrow+6*f,167+f*3-4.8*(zoom-1),0)
      c.fov=40
    }else return
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
  }
}
