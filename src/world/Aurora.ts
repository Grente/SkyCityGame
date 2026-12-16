import * as T from 'three'
import {mix,random} from './World'

// A periodic strip of smooth noise. From red to alpha the channels describe
// broad folds, smaller ripples, streaks and fine rays around a full turn.
export function auroraGrain(){
  const width=4096, data=new Uint8Array(width*4), rnd=random(6381)
  for(const [channel,count] of [11,43,151,699].entries()){
    const knots=Array.from({length:count},rnd)
    for(let i=0;i<width;i++){
      const u=(i+.5)*count/width, j=Math.floor(u), f=u-j
      data[i*4+channel]=Math.round(255*mix(knots[j],knots[(j+1)%count],f*f*(3-2*f)))
    }
  }
  const map=new T.DataTexture(data,width,1)
  map.wrapS=T.RepeatWrapping
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

// Evaluate on the sky sphere in angular coordinates so that light remains
// behind the island at every altitude and also appears in water reflections.
export const auroraShader=`
  uniform sampler2D grain;
  uniform float aurora;
  vec4 stripe(float u){
    // atan wraps once at true north. Reject that full-turn jump when
    // choosing a mipmap, otherwise a vertical seam appears above the bridge.
    vec2 du=vec2(dFdx(u),dFdy(u));
    du-=round(du);
    return textureGrad(grain,vec2(u,.5),vec2(du.x,0.),vec2(du.y,0.));
  }
  vec3 curtain(float az,float elevation,float layer){
    float phase=time*(.13-.053*layer)+layer*3.77;
    float a=az+layer*2.91;
    float swell=sin(3.*a+phase+.64*sin(5.*a-phase));
    float bend=sin(8.*a-1.2*phase+1.14*swell);
    float u=a*.15915494+phase*.015+swell*.014+bend*.006;
    vec4 broad=stripe(u);
    float base=.102+layer*.207+(.052+layer*.065)*swell
      +(.024+layer*.037)*bend+(.072+layer*.095)*(broad.r-.5)
      +.037*(broad.g-.5);
    float dy=elevation-base;
    // A pinched, luminous lower lip opens up into long, wind-sheared rays.
    float v=u+dy*(.041*swell-.022)+.007*broad.g-.009*phase;
    vec4 rays=stripe(v);
    float filaments=.23+.35*rays.b+.49*rays.a*rays.a;
    float energy=(.36+.64*broad.r)*(.38+.62*rays.g)*(.55+.45*broad.b);
    float rise=max(0.,dy)/((.15+.23*layer)*(.57+.7*rays.r+.25*rays.b));
    float beam=smoothstep(-.026,.009,dy)*exp(-2.8*rise)*filaments;
    float halo=exp(-abs(dy)*12.)*(.17+.09*rays.b);
    float lip=exp(-abs(dy)*66.)*.28;
    vec3 teal=mix(vec3(.018,1.,.41),vec3(.02,.64,1.),.34+.32*bend+.22*layer);
    vec3 violet=vec3(.59,.14,1.);
    vec3 color=mix(teal,violet,smoothstep(.12,.81,rise+.19*layer));
    return energy*(color*(beam+halo)+teal*lip);
  }
`
