// Only the instrumental loop runs through the music and ducking gains.
export class Score {
  private track?:AudioBufferSourceNode
  private music:GainNode
  private duck:GainNode
  private cueUntil=0
  private level=0
  private readonly loader=new AbortController()

  constructor(private ctx:AudioContext,master:GainNode){
    this.music=ctx.createGain()
    this.music.gain.value=0
    this.duck=ctx.createGain()
    this.music.connect(this.duck).connect(master)
    void this.start()
  }

  private async start(){
    try{
      const response=await fetch('/music/sky-theme.mp3',{signal:this.loader.signal})
      if(!response.ok)throw new Error('Audio file unavailable')
      const buffer=await this.ctx.decodeAudioData(await response.arrayBuffer())
      if(this.loader.signal.aborted)return
      const track=this.track=this.ctx.createBufferSource()
      track.buffer=buffer
      track.loop=true
      track.connect(this.music)
      track.start()
      this.music.gain.setTargetAtTime(this.level,this.ctx.currentTime,.19)
    }catch(error){
      if(!this.loader.signal.aborted)console.warn('未能加载配乐，保留游戏音效。',error)
    }
  }

  setLevel(music:number){
    this.level=music
    if(this.track)this.music.gain.setTargetAtTime(music,this.ctx.currentTime,.042)
  }

  // A short note must not cut short the ducking of an ongoing chime.
  soften(duration:number){
    const now=this.ctx.currentTime
    this.cueUntil=Math.max(this.cueUntil,now+duration)
    const gain=this.duck.gain
    gain.cancelScheduledValues(now)
    gain.setTargetAtTime(.32,now,.024)
    gain.setTargetAtTime(1,this.cueUntil,.32)
  }

  dispose(){
    this.loader.abort()
    this.track?.stop()
    this.track?.disconnect()
    this.music.disconnect()
    this.duck.disconnect()
  }
}
