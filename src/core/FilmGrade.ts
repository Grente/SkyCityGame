import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import type { World } from '../world/World'

// A single film pass. High quality samples the highlights in a wider ring.
export function grading(w:World,renderer:T.WebGLRenderer) {
  const target=new T.WebGLRenderTarget(1,1,{samples:2,type:T.UnsignedByteType})
  const composer=new EffectComposer(renderer,target)
  const render=new RenderPass(w.scene,w.camera)
  const effect=new ShaderPass({
    uniforms:{tDiffuse:{value:null},full:{value:false},night:{value:0},size:{value:new T.Vector2()}},
    vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;
      uniform vec2 size;uniform bool full;uniform float night;
      void main(){
        vec3 c=texture2D(tDiffuse,vUv).rgb;
        if(full){
          vec3 glow=vec3(0.);
          for(int i=0;i<12;i++){
            float a=float(i)*2.4;
            vec2 uv=vUv+vec2(cos(a),sin(a))*(3.+float(i))/size;
            vec3 pix=texture2D(tDiffuse,uv).rgb;
            glow+=smoothstep(.72,1.,max(pix.r,max(pix.g,pix.b)))*pix;
          }
          c+=glow*.009;
        }
        float brightness=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(brightness),c,1.115);
        c=max(vec3(0.),(c-.22)*1.105+.233);
        c+=vec3(.004,.015,.026)*(1.-smoothstep(.0,.22,brightness))*(1.-night*.85);
        c*=1.-.32*dot(vUv-.5,vUv-.5);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  })
  composer.addPass(render)
  composer.addPass(effect)
  return {
    draw(){
      if(w.quality===0){renderer.render(w.scene,w.camera);return}
      effect.uniforms.full.value=w.quality===2
      effect.uniforms.night.value=w.night
      composer.render()
    },
    resize(){
      const size=renderer.getDrawingBufferSize(effect.uniforms.size.value)
      composer.setSize(size.x,size.y)
    },
    dispose(){effect.dispose();render.dispose();composer.dispose()}
  }
}
