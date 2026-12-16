import type {Vector3} from 'three'
import { clamp, streams, smooth, shore } from '../world/World'
import { Score } from './Score'

// All tones and noise are generated locally after the first input gesture.
type Layer = 'air'|'gust'|'sky'|'water'|'brook'|'forest'|'resonance'|'clock'
type Voice = { gain:GainNode, source:AudioScheduledSourceNode }
const near=(d:number,range:number)=>smooth(range,0,d)

export class Ambience {
  private context?:AudioContext
  private volume=.6
  private output?:GainNode
  private score?:Score
  private voices=new Map<Layer,Voice>()
  private noise?:AudioBuffer
  private breeze?:{pitch:AudioParam,pan:AudioParam}
  private aloft=false
  private lastMix=-1
  private lastX=NaN
  private lastZ=NaN
  private step=0
  private bird=2
  private bells=6

  start(){
    if(!window.AudioContext)return
    if(this.context){
      if(this.context.state==='suspended')void this.context.resume()
      return
    }
    const ctx=this.context=new AudioContext()
    const out=this.output=ctx.createGain()
    out.gain.value=this.volume
    out.connect(ctx.destination)
    this.score=new Score(ctx,out)
    const noise=this.noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
    const values=noise.getChannelData(0)
    for(let i=0;i<values.length;i++)values[i]=2*Math.random()-1

    const add=(key:Layer,frequency:number,q:number,rate:number)=>{
      const source=ctx.createBufferSource()
      source.buffer=noise
      source.loop=true
      source.playbackRate.value=rate
      const filter=ctx.createBiquadFilter()
      filter.type='bandpass'
      filter.frequency.value=frequency
      filter.Q.value=q
      const gain=ctx.createGain()
      gain.gain.value=0
      source.connect(filter)
      if(key==='sky'){
        // A soft moving band of air, with the spray-like hiss rolled off.
        const lowpass=ctx.createBiquadFilter(),stereo=ctx.createStereoPanner()
        lowpass.type='lowpass'
        lowpass.frequency.value=620
        filter.connect(lowpass).connect(stereo).connect(gain)
        this.breeze={pitch:filter.frequency,pan:stereo.pan}
      }else filter.connect(gain)
      gain.connect(out)
      source.start(0,Math.random()*3)
      this.voices.set(key,{source,gain})
    }
    add('air',180,.63,.71)
    add('gust',570,1.81,.62)
    add('sky',340,5.2,.84)
    add('water',830,.52,.84)
    add('brook',3400,.93,1.13)
    add('forest',5200,1.35,.83)

    for(const key of ['resonance','clock'] as const){
      const source=ctx.createOscillator()
      source.type=key==='clock'?'triangle':'sine'
      source.frequency.value=key==='clock'?110.28:109.99
      const gain=ctx.createGain()
      gain.gain.value=0
      source.connect(gain).connect(out)
      source.start()
      this.voices.set(key,{source,gain})
    }
    if(ctx.state==='suspended')void ctx.resume()
  }

  chime(chapter:number,resolve=false){
    if(!this.context||!this.output)return
    this.score?.soften(resolve?1.35:.85)
    const start=this.context.currentTime
    const base=[392,440,523.25,587.33][chapter]
    const chord=resolve?[1,.75,1,1.5,2]:[1,1.5]
    chord.forEach((ratio,i)=>this.tone(start+i*.16,base*ratio,base*ratio,1.7,.064/(1+.5*i)))
  }

  // Three bell pitches, with a shorter, quieter overtone for the attack.
  playNote(note:number){
    if(!this.context||!this.output)return
    const hz=[392,493.88,587.33][note]
    if(!hz)return
    const start=this.context.currentTime
    this.score?.soften(.5)
    this.tone(start,hz,hz,.94,.06)
    this.tone(start,2.01*hz,2.01*hz,.31,.012)
  }

  setMix(music:number){this.score?.setLevel(music)}
  focusSound(){this.score?.soften(.85)}

  setVolume(volume:number){
    this.volume=Math.min(1,Math.max(0,volume))
    if(this.context&&this.output)this.output.gain.setTargetAtTime(this.volume,this.context.currentTime,.043)
  }

  // Short swept sines for birds, pitched water droplets and distant chimes.
  private tone(t:number,from:number,to:number,span:number,gain:number,pan=0,crest?:number){
    if(gain<.00033)return
    const ctx=this.context!, source=ctx.createOscillator()
    source.frequency.setValueAtTime(from,t)
    if(crest)source.frequency.exponentialRampToValueAtTime(crest,t+span*.19)
    source.frequency.exponentialRampToValueAtTime(to,t+span*.73)
    const envelope=ctx.createGain(), stereo=ctx.createStereoPanner()
    stereo.pan.value=pan
    envelope.gain.setValueAtTime(0,t)
    envelope.gain.linearRampToValueAtTime(gain,t+Math.min(.022,span*.24))
    if(crest)envelope.gain.exponentialRampToValueAtTime(gain*.56,t+span*.53)
    envelope.gain.exponentialRampToValueAtTime(.0001,t+span)
    source.connect(envelope).connect(stereo).connect(this.output!)
    source.start(t)
    source.stop(t+span)
  }

  private stepSound(gain:number,stone:boolean){
    const ctx=this.context!, t=ctx.currentTime
    const s=ctx.createBufferSource()
    s.buffer=this.noise!
    s.playbackRate.value=.74+Math.random()*.23
    const filter=ctx.createBiquadFilter()
    filter.type='bandpass'
    filter.frequency.value=stone?520:2200
    filter.Q.value=stone?1.3:.96
    const env=ctx.createGain()
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(gain,t+.024)
    env.gain.exponentialRampToValueAtTime(.0001,t+.19)
    s.connect(filter).connect(env).connect(this.output!)
    s.start(t,Math.random()*4)
    s.stop(t+.21)
    this.tone(t,stone?154:112,65,.118,gain*.22)
  }

  update(dt:number,position:Vector3,flying:boolean,night:number){
    const ctx=this.context
    if(!ctx||ctx.state!=='running')return
    const {x,y,z}=position, t=ctx.currentTime
    if(!flying&&this.volume>0){
      const stride=Math.hypot(x-this.lastX,z-this.lastZ)
      if(stride<2)this.step+=stride
      if(this.step>1.21){
        this.step%=1.21
        this.stepSound(.094,Math.abs(x)<5&&z>=-90)
      }
    }
    this.lastX=x
    this.lastZ=z
    this.bird-=dt
    this.bells-=dt
    if(t-this.lastMix<.08)return
    this.lastMix=t

    const level=(key:Layer,target:number,fade=.33)=>this.voices.get(key)!.gain.gain.setTargetAtTime(target,t,fade)
    const gust=.7+.17*Math.cos(.36*t)+.12*Math.cos(.82*t)
    const distance=(u:number,v:number,h=4)=>Math.hypot(x-u,z-v,y-h)
    const palace=near(distance(0,-24),39)
    const wood=near(distance(0,-90),108)
    const garden=near(Math.abs(y-5),66)*near(Math.hypot(x,z),264)*(1-palace)
    const high=Math.max(smooth(12,44,y),smooth(232,310,Math.hypot(x,z)))
    // Track the curved curtain under the rim, with faster falloff above its lip.
    const drop=Math.sqrt(clamp(-y/247))
    const offset=2+drop*42-4*(1-smooth(0,.19,drop))
    const falls=Math.min(...streams.map(s=>Math.hypot(
      x-s.x-s.ux*offset,z-s.z-s.uz*offset,Math.max(0,y*1.65,-247-y))))
    const mist=near(falls,56)
    const brook=Math.max(near(Math.hypot(shore(x,z),y),17),near(distance(-15,20),19))
    const guardian=near(distance(9,23),18)
    // Crossfade instead of stacking flight noise on top of the ground wind.
    level('air',((flying?.32:.24)*(1-high)+.064*high)*gust*(1-.79*palace))
    level('gust',(flying?.09:.041)*(1-high)*gust*(1-.72*palace))
    level('sky',high*(.12+.043*Math.sin(.54*t)+.026*Math.sin(.93*t))*(1-palace))
    this.breeze?.pitch.setTargetAtTime(340+62*Math.sin(t*.46)+34*Math.cos(t*.87),t,.28)
    this.breeze?.pan.setTargetAtTime(.54*Math.sin(t*.33)+.13*Math.cos(t*.61),t,.33)
    level('water',.38*mist+.081*brook,.16)
    level('brook',.097*brook+.064*mist,.16)
    level('forest',(.044*wood+.024*garden)*gust*(1-high))
    level('resonance',(.037*palace+.022*guardian)*(.84+.12*Math.sin(t*2.6)))
    level('clock',.016*palace+.025*guardian)
    if(!this.volume)return
    if(!this.aloft&&high>.66){
      this.aloft=true
      this.bird=Math.min(this.bird,1.4)
    }else if(high<.3)this.aloft=false
    if(this.bird<=0){
      this.bird=this.aloft?3+Math.random()*3.8+night*4:2.2+Math.random()*6.1
      const birds=(.021*garden+.019*wood+.005*near(distance(0,178),43))*(1-night)*(1-high)
      const frequency=1460+Math.random()*570, pan=Math.random()*1.6-.8
      this.tone(t,frequency*.79,frequency*1.24,.182,birds,pan)
      this.tone(t+.179,frequency*1.19,frequency*.91,.221,birds*.7,pan)
      if(Math.random()<.55)this.tone(t+.419,frequency*.98,frequency*1.16,.144,birds*.63,pan)
      const call=.023*high*(1-.78*night)*(1-palace)
      if(call>.001){
        const hz=1050+Math.random()*510
        this.tone(t,hz*.83,hz*.72,.24+Math.random()*.1,call,pan,hz*1.13)
        this.tone(t+.28+Math.random()*.14,hz*.91,hz*.87,.19,call*.66,pan*.87,hz*1.28)
        if(Math.random()<.46)this.tone(t+.84,hz*.82,hz*.65,.32,call*.35,-pan,hz*.96)
      }
      for(let i=0;i<4;i++)this.tone(t+i*.161,3700,3811,.12,night*garden*.011,-pan)
    }
    if(this.bells<=0){
      this.bells=9+Math.random()*12
      const gain=(.009+.008*night+.019*wood+.013*palace)*(1-.72*high)
      const pan=Math.random()-.5
      for(const [i,hz] of [659.25,987.77,880].entries()){
        const hit=t+i*.48+Math.random()*.27
        this.tone(hit,hz,hz,3.4,gain,pan)
        this.tone(hit,hz*2.029,hz*2.015,1.2,gain*.35,pan)
      }
    }
    if(brook>.2&&Math.random()<.135)this.tone(t,430+Math.random()*210,1000,.097,.014*brook)
  }

  dispose(){
    this.score?.dispose()
    this.score=undefined
    for(const {source} of this.voices.values())source.stop()
    this.voices.clear()
    void this.context?.close()
    this.context=this.output=this.noise=undefined
    this.breeze=undefined
    this.aloft=false
    this.lastMix=-1
  }
}
