import * as T from 'three'
import {smooth} from '../world/World'

// The beacon starts at the highest tower. A rotating layer of clouds advances
// from behind the airship as the crew leave the valley.
export function buildTempest(parent:T.Group){
  const beacon=new T.Group()
  const light=new T.MeshBasicMaterial({color:0x9afcff,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const fog=light.clone()
  for(const [r,material] of [[.52,light],[2.8,fog]] as const){
    const bar=new T.Mesh(new T.CylinderGeometry(r*3,r*.38,1,9,1,true),material)
    bar.geometry.translate(0,.5,0)
    beacon.add(bar)
  }
  const ray=new T.Vector3(1,.085,-.43).normalize()
  beacon.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),ray)
  const clouds=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{time:{value:0},strength:{value:0}},
    vertexShader:`varying vec2 p;
      void main(){
        p=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 p;uniform float time,strength;
      float hash(vec2 x){
        vec3 a=fract(x.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 f=fract(p),a=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),
          mix(hash(a+vec2(0,1)),hash(a+vec2(1)),f.x),f.y);
      }
      void main(){
        vec2 q=p-vec2(.079,.038);
        float r=length(q),a=4.*r-time*.85;
        vec2 uv=mat2(cos(a),sin(a),-sin(a),cos(a))*q*18.;
        float n=0.;
        for(int i=0;i<6;i++){
          n+=exp2(-float(i)-1.)*noise(uv+time*.34);
          uv=mat2(1.8,1.14,-1.14,1.8)*uv+2.2;
        }
        float bank=r+.112*n+.009*sin(80.*r+7.*n-time);
        float edge=smoothstep(.072,.112,bank);
        float lit=.68*smoothstep(.24,.84,n)+.23*cos(85.*bank-4.*time)+.16;
        vec3 color=mix(vec3(.021,.047,.107),vec3(.195,.305,.437),lit);
        color=mix(vec3(.78,.934,1.),color,edge);
        color+=.08*pow(n,4.)+.075*exp(-r*10.);
        gl_FragColor=vec4(color,strength);
        #include <colorspace_fragment>
      }`
  }))
  clouds.position.set(0,167,-74)
  clouds.scale.set(396,396,1)
  parent.add(beacon,clouds)
  return (t:number,f:number,tower:T.Vector3)=>{
    const storm=smooth(.56,.92,f)
    clouds.visible=storm>0
    clouds.material.uniforms.time.value=t*.18
    clouds.material.uniforms.strength.value=storm
    beacon.visible=f>0&&storm<1
    beacon.position.copy(tower)
    beacon.position.x-=8
    beacon.position.y+=195
    beacon.scale.y=435*smooth(.01,.23,f)
    light.opacity=(1-storm)*.92
    fog.opacity=light.opacity*.25
  }
}
