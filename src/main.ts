import * as T from 'three'
import {createWorld,smooth} from './world/World'
import {buildIsland} from './world/Island'
import {buildAtmosphere} from './world/Atmosphere'
import {buildCity} from './buildings/City'
import {buildWater} from './world/Water'
import {buildGarden} from './nature/Garden'
import {Traveler} from './characters/Traveler'
import {buildGuardian} from './characters/Guardian'
import {Ambience} from './audio/Ambience'
import narration from './audio/narration.json'
import {flock,film,titleView,shots,farewellView} from './world/Flights'
import {grading} from './core/FilmGrade'
import {el,icon,layout,times} from './ui/Interface'
import {buildStory} from './story/Story'
import {buildSecrets} from './world/Secrets'
import {Journey,chapterLabel,pier,farewell,type Destination} from './quest/Journey'
import {launchDuration,launchView} from './quest/Launch'
import {buildTrail} from './quest/Trail'
import {buildProps} from './quest/Props'
import {buildAtlas} from './ui/Atlas'
import {puzzleView} from './ui/PuzzleView'

function boot(){
  const lifetime=new AbortController()
  const opts={signal:lifetime.signal}
  const saved=(key:string,fallback:number,max:number)=>{
    try{
      const s=localStorage.getItem('sky.'+key)
      if(s!==null&&+s>=0&&+s<=max)return +s
    }catch{/* Storage may be disabled. */}
    return fallback
  }
  const save=(key:string,v:number)=>{try{localStorage.setItem('sky.'+key,String(v))}catch{/* Memory only */}}
  // FilmGrade handles multisampling on medium/high. Keep low single-sampled.
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.info.autoReset=false
  const canvas=renderer.domElement
  document.body.append(canvas)
  const camera=new T.PerspectiveCamera(60,innerWidth/innerHeight,.18,5500)
  const scene=new T.Scene()
  const {w,ticks,points}=createWorld(scene,camera,saved('quality',innerWidth<700?0:1,2))
  const weather=buildAtmosphere(w,renderer)
  const skyCount=scene.children.length,skyTicks=ticks.length
  buildIsland(w)
  const awaken=buildCity(w)
  const releaseWater=buildWater(w)
  const guardian=buildGuardian(w)
  buildGarden(w)
  flock(w)
  const journey=new Journey()
  const props=buildProps(w,renderer)
  const burst=buildTrail(w,journey)
  const secrets=buildSecrets(w,(id,fresh)=>{
    const item=secrets.list.find(s=>s.id===id)!
    burst(item.x,item.z)
    audio.chime(2,fresh)
    atlas.refresh()
    if(fresh)memory(secrets.list.every(s=>s.found)?'全部彩蛋已点亮':'发现彩蛋',item.title)
  })
  const island=new T.Group()
  island.add(...scene.children.slice(skyCount))
  scene.add(island)
  const hero=new Traveler(w,camera)
  const grade=grading(w,renderer)
  const audio=new Ambience()
  const keys=new Set<string>()
  let jumpQueued=false
  layout()
  type Page='title'|'world'|'film'|'story'
  let page:Page='title', hour=1, muted=false, started=false, hidden=false
  let shot=0,shotTime=0,frozen=false,yaw=0,pitch=0,zoom=1
  let time=0,last=performance.now(),shadowAge=1,memoryTime=0,noticeTime=0
  let ambientAfter=0
  let focus:typeof points[number]|undefined
  const volume=el<HTMLInputElement>('volume'),sense=el<HTMLInputElement>('sense')
  const music=el<HTMLInputElement>('musicVolume')
  volume.value=String(saved('volume',55,100))
  music.value=String(saved('musicVolume',20,100))
  sense.value=String(saved('sense',100,200))
  const panel=el<HTMLDialogElement>('panel')
  const confirmation=el<HTMLDialogElement>('restartDialog')
  const puzzle=puzzleView(secrets,camera,n=>audio.playNote(n),()=>{
    camera.fov=60
    camera.updateProjectionMatrix()
    keys.clear()
    jumpQueued=false
    hero.update(0,keys)
  },lifetime.signal)
  let finaleTime=-1
  const select=el<HTMLSelectElement>('shots')
  const on=(id:string,fn:()=>void)=>el(id).addEventListener('click',()=>{fn();el(id).blur()},opts)
  const story=buildStory(w,renderer,island,guardian,weather,audio,awaken)
  const notify=(message:string,duration=3)=>{
    el('notice').textContent=message
    noticeTime=duration
  }
  const atlas=buildAtlas(w,journey,secrets,{
    pause(){leaveFinale();keys.clear();jumpQueued=false;guide(false);show(true)},
    travel,
    restart:askRestart,
    toggleTracking(){
      journey.tracking=!journey.tracking
      syncMission()
      notify(journey.tracking?'已开启任务指引':'已暂停任务指引')
    }
  },lifetime.signal)
  function askRestart(){
    confirmation.showModal()
    el('cancelReset').focus()
  }
  function restartGame(){
    if(!confirmation.open)return
    confirmation.close()
    if(atlas.book.open)atlas.book.close()
    if(panel.open)panel.close()
    journey.restart()
    secrets.reset()
    hero.reset()
    ambientAfter=0
    setHour(1,true)
    enter(true)
  }
  function guide(open:boolean){
    el('howPanel').hidden=!open
    el('how').setAttribute('aria-expanded',String(open))
    if(open){
      keys.clear()
      const lines=matchMedia('(pointer:coarse)').matches?
        [['左侧摇杆','移动 · 推到底加速'],['拖动画面','环视'],['右侧翅膀','飞行或着陆'],['右侧 ↑ / ↓','跳跃或升降'],['右侧眼睛','切换视角'],['靠近目标','点击互动按钮'],['左上小地图','全图传送'],['右上星星','彩蛋图鉴']]:
        [['WASD · Shift','移动 · 加速'],['鼠标拖动','环视'],['空格 · E','跳跃 · 互动'],['F · 空格 / Q','飞行 · 上升 / 下降'],['C · Tab','切换视角 · 地图'],['P · K','摄影模式 · 截图'],['1 – 4 · M','切换时间 · 静音'],['H · Esc','隐藏界面 · 设置']]
      el('guideLines').innerHTML=lines.map(([key,what])=>'<div><b>'+key+'</b><span>'+what+'</span></div>').join('')
    }
  }
  function prologue(){
    memory('第一章 · 从天而降的少女',narration.opening.text)
  }
  function memory(title:string,detail:string){
    const label=document.createElement('strong'),body=document.createElement('span')
    label.textContent=title
    body.textContent=detail
    el('memory').replaceChildren(label,body)
    memoryTime=Math.max(5.5,detail.length*.255)
  }
  function syncMission(){
    focus=undefined
    el('action').textContent=''
    // Keep the airship out of the glider's flight path until free exploration.
    props.show(journey.target,page==='world'&&finaleTime<0&&(!journey.target||journey.chapter===0))
    atlas.refresh()
  }
  function travel(d:Destination,task=false){
    // A custom map click inside the active ring lands just before it.
    // The player still has to walk or fly through it.
    const gate=journey.target
    if(!task&&gate?.id==='storm'&&Math.abs(d.x-gate.x)<3.45&&Math.abs(d.z-gate.z)<1.65){
      d=gate.landing
    }
    if(!hero.teleport(d.x,d.z,d.look?.x,d.look?.z))return false
    keys.clear()
    jumpQueued=false
    if(d===pier||(task&&journey.current?.id==='ship'))hero.look(0,-78)
    if(task){
      const id=journey.current?.id
      if(id==='farewell')hero.look(0,34)
      if(id&&['photo','ore','glider','grave','rescue'].includes(id))hero.look(0,65)
      if(!journey.tracking){journey.tracking=true;syncMission()}
    }
    hero.update(0,keys)
    w.player.copy(hero.position)
    ambientAfter=0
    focus=undefined
    el('action').textContent=''
    el('interface').classList.add('arrive')
    renderer.shadowMap.needsUpdate=true
    const shifted=Math.hypot(hero.position.x-d.x,hero.position.z-d.z)>1.5
    notify(shifted?'已抵达附近的安全位置':'已抵达 · '+d.name,1.65)
    audio.chime(journey.chapter)
    return true
  }
  function accomplish(){
    const g=journey.target
    if(!g||!journey.ready(w))return
    const ch=journey.chapter,wind=journey.wind
    if(g.id==='keeper')guardian.offer()
    if(g.id==='heart')awaken()
    if(g.id==='roots'||g.id==='grave')points.find(item=>item.x===(g.id==='roots'?0:-15)&&item.z===(g.id==='roots'?-76:20))?.action()
    burst(g.x,g.z)
    props.finish(g)
    journey.complete()
    // Let the task response play before offering a nearby scenery action.
    ambientAfter=time+1.6
    const cleared=journey.done||journey.chapter!==ch
    if(journey.done)finaleTime=0
    syncMission()
    audio.chime(ch,cleared)
    notify('')
    if(g.id==='storm'&&wind<2){
      memory('穿过风环 · '+(wind+1)+'/3','继续向北，跟随桥上的光。')
    }else {
      memory(journey.done?'四章完成 · 自由探索':cleared?chapterLabel(ch)+'完成':g.title+'  ✓',g.result)
      if(journey.done){
        setHour(3,false,true)
        keys.clear()
        jumpQueued=false
        el('finale').hidden=false
      }
    }
  }
  function leaveFinale(){
    if(finaleTime<0)return
    finaleTime=-1
    el('finale').hidden=true
    el('interface').classList.remove('launching','showingSky')
    syncMission()
    camera.fov=60
    camera.updateProjectionMatrix()
    hero.update(0,keys)
    renderer.shadowMap.needsUpdate=true
  }
  function ending(dt:number){
    const t=finaleTime+=dt,sky=t-launchDuration
    if(sky>=8.05){leaveFinale();return}
    const wide=sky>=0&&sky<7.41
    const blend=(at:number)=>1-smooth(0,.62,Math.abs(t-at))
    el('skyFade').style.opacity=String(Math.max(blend(launchDuration),blend(launchDuration+7.41)))
    el('finaleText').style.opacity=String(smooth(.9,2.25,sky)*smooth(6.93,6.25,sky))
    el('interface').classList.toggle('launching',sky<0)
    el('interface').classList.toggle('showingSky',wide)
    if(sky<0)launchView(w,t/launchDuration)
    else if(wide)farewellView(camera,sky/7.41)
  }
  function resize(){
    const scale=[.8,1,1.45][w.quality]
    const limit=[1.1e6,2.4e6,4.15e6][w.quality]
    renderer.setPixelRatio(Math.min(devicePixelRatio,scale,Math.sqrt(limit/(innerWidth*innerHeight))))
    renderer.setSize(innerWidth,innerHeight)
    grade.resize()
    camera.aspect=innerWidth/innerHeight
    camera.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate=true
  }
  function quality(value:number){
    w.quality=value
    for(let i=0;i<3;i++)el('level'+i).setAttribute('aria-pressed',String(value===i))
    resize()
  }
  function setHour(i:number,instant=false,silent=false){
    hour=i
    weather(hour,instant,journey.done)
    for(let j=0;j<4;j++)el('time'+j).setAttribute('aria-pressed',String(j===i))
    if(!instant&&!silent&&page!=='title')notify(i===3&&journey.done?'极光之夜':times[i],1.6)
  }
  function sound(){
    const off=muted||Number(volume.value)===0
    audio.setVolume(off?0:Number(volume.value)/100)
    audio.setMix(+music.value/100)
    for(const control of [volume,music])el(control.id+'Readout').textContent=control.value+'%'
    el('sound').innerHTML=icon(off?'mute':'sound')+(off?'SOUND OFF':'SOUND ON')
    el('sound').setAttribute('aria-label',off?'开启声音':'静音')
    el('sound').setAttribute('aria-pressed',String(!off))
  }
  function unlock(){
    try{
      audio.start()
      started=true
      sound()
    }catch{
      started=false
      muted=true
      sound()
    }
  }
  function toggleSound(){
    if(+volume.value===0){volume.value='55';muted=false;save('volume',55)}
    else muted=!muted
    unlock()
  }
  function show(visible:boolean){
    hidden=!visible
    el('interface').classList.toggle('hidden',hidden)
  }
  const changeShot=(n:number)=>{
    shot=(n+shots.length)%shots.length
    select.value=String(shot)
    shotTime=yaw=pitch=0
    zoom=1
    frozen=false
    el('freeze').innerHTML=icon('pause')
  }
  function setPage(next:Page){
    leaveFinale()
    if(page==='story'){
      story.close()
      weather(hour,true,journey.done)
      w.player.copy(hero.position)
    }
    keys.clear()
    jumpQueued=false
    guide(false)
    el('memory').replaceChildren()
    page=next
    if(next==='title'){
      journey.tracking=false
      syncMission()
    }
    document.body.dataset.page=page
    document.body.classList.toggle('flying',page==='world'&&hero.flying)
    show(true)
    notify('')
    focus=undefined
    el('action').textContent=''
    if(next==='film'){
      changeShot(shot)
      notify(matchMedia('(pointer:coarse)').matches?'拖动画面环视，点下方按钮切换镜头或保存画面':'拖动环视 · 滚轮变焦 · H 隐藏界面 · K 保存画面',4)
    }
    if(next==='title')hero.reset()
    if(next!=='world')camera.near=.18
    if(next==='world'){
      camera.fov=60
      camera.updateProjectionMatrix()
    }
    renderer.shadowMap.needsUpdate=true
  }
  function beginStory(){
    unlock()
    setPage('story')
    story.go(0)
  }
  function advance(){
    if(!story.next())setPage('title')
    renderer.shadowMap.needsUpdate=true
  }
  function enter(quest=false){
    unlock()
    setPage('world')
    journey.tracking=quest
    syncMission()
    if(quest&&!journey.index)prologue()
    if(quest&&journey.index&&!journey.done)travel(journey.current!.landing,true)
    if(quest&&journey.done){
      setHour(3,true)
      memory('四章完成 · 极光之夜','按 F 飞过树冠欣赏极光，或继续寻找岛上的彩蛋。')
    }
    el('interface').classList.add('arrive')
  }
  function openSettings(){
    leaveFinale()
    show(true)
    guide(false)
    keys.clear()
    if(panel.open)panel.close()
    else{
      el('restart').hidden=page==='title'&&!journey.index&&!secrets.list.some(s=>s.found)
      el('done').textContent=page==='world'?'继续探索':'完成'
      panel.showModal()
    }
  }
  function togglePhoto(){if(page!=='title')setPage(page==='film'?'world':'film')}
  function pauseFilm(){
    frozen=!frozen
    el('freeze').innerHTML=icon(frozen?'play':'pause')
  }
  function interact(){
    if(journey.ready(w))accomplish()
    else if(journey.canRideWind(w)&&time>=ambientAfter)travel(farewell.landing,true)
    else if(focus){
      audio.focusSound()
      notify(focus.action(),4)
      if(secrets.active){
        keys.clear()
        jumpQueued=false
        guide(false)
        puzzle.open()
      }
    }
    else if(journey.target)notify('靠近金色标记后互动',1.8)
  }
  function capture(){
    grade.draw()
    canvas.toBlob(blob=>{
      if(!blob){notify('无法保存，请重试');return}
      const link=document.createElement('a')
      link.href=URL.createObjectURL(blob)
      link.download='Laputa-'+Date.now()+'.png'
      link.click()
      window.setTimeout(()=>URL.revokeObjectURL(link.href),2000)
      notify('已保存画面',1.8)
    })
  }
  function chooseKey(e:KeyboardEvent){
    if(secrets.active||confirmation.open||panel.open||e.ctrlKey||e.altKey||e.metaKey)return
    const key=e.code
    if(finaleTime>=0&&!e.repeat&&!['KeyK','KeyH','KeyM'].includes(key))leaveFinale()
    if(atlas.book.open){
      if(key==='Escape'){e.preventDefault();atlas.book.close()}
      return
    }
    if(page==='world'&&key==='Tab'&&!e.shiftKey){
      e.preventDefault()
      if(!e.repeat)atlas.open()
      return
    }
    if(page==='world'&&key==='Slash'&&!e.repeat){guide(el('howPanel').hidden);return}
    if(page==='world'&&key==='Escape'&&!el('howPanel').hidden){e.preventDefault();guide(false);return}
    if(document.activeElement===select&&['ArrowUp','ArrowDown','Space','Enter'].includes(key))return
    if((key==='Space'||key==='Enter')&&document.activeElement instanceof HTMLButtonElement)return
    if(page==='story'){
      if(['Space','Enter','KeyE','Escape'].includes(key))e.preventDefault()
      if(e.repeat)return
      if(key==='Escape')setPage('title')
      if(key==='KeyM')toggleSound()
      if(key==='KeyK')capture()
      if(['Space','Enter','KeyE'].includes(key))advance()
      return
    }
    if(key==='Space')e.preventDefault()
    keys.add(key)
    if(e.repeat)return
    if(key==='Escape'){
      e.preventDefault()
      if(hidden)show(true)
      else if(page==='film')setPage('world')
      else openSettings()
    }
    if(key==='KeyH')show(hidden)
    if(key==='KeyM')toggleSound()
    if(key==='KeyK')capture()
    if(key==='KeyP')togglePhoto()
    if(/^Digit[1-4]$/.test(key))setHour(+key.slice(5)-1)
    if(page==='title'&&key==='Enter'&&document.activeElement===document.body){
      e.preventDefault()
      enter(true)
    }
    if(page==='world'){
      if(key==='Space')jumpQueued=true
      if(key==='KeyF')hero.toggleFlight()
      if(key==='KeyC')hero.toggleCamera()
      if(key==='KeyE')interact()
    }else if(page==='film'){
      if(key==='Space')pauseFilm()
      if(key==='ArrowRight')changeShot(shot+1)
      if(key==='ArrowLeft')changeShot(shot-1)
    }
  }
  on('enter',()=>enter())
  on('storyStart',()=>enter(true))
  on('recap',beginStory)
  on('how',()=>guide(el('howPanel').hidden))
  on('closeHow',()=>guide(false))
  on('quickFly',()=>hero.toggleFlight())
  on('quickView',()=>hero.toggleCamera())
  on('quickJump',()=>{if(!hero.flying)jumpQueued=true})
  on('quickUse',interact)
  on('storyExit',()=>setPage('title'))
  on('storyNext',advance)
  for(let i=0;i<4;i++)on('chapter'+i,()=>{
    story.go(i)
    renderer.shadowMap.needsUpdate=true
  })
  el('interface').addEventListener('animationend',e=>{
    if(e.animationName==='arrival')el('interface').classList.remove('arrive')
  },opts)
  window.addEventListener('pointerdown',()=>{if(!started)unlock()},{once:true,...opts})
  for(const id of ['options','options2','dismiss'])on(id,openSettings)
  on('respawn',()=>{hero.reset();panel.close();setPage('world')})
  on('restart',askRestart)
  on('cancelReset',()=>confirmation.close())
  on('confirmReset',restartGame)
  on('leaveFinale',leaveFinale)
  window.addEventListener('pointerdown',e=>{
    if(finaleTime>=0&&!(e.target as HTMLElement).closest('#leaveFinale'))leaveFinale()
  },{capture:true,...opts})
  on('home',()=>{panel.close();setPage('title')})
  on('sound',toggleSound)
  on('full',async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    }catch{notify('当前浏览器无法切换全屏')}
  })
  on('photo',togglePhoto)
  on('exit',togglePhoto)
  on('freeze',pauseFilm)
  on('back',()=>changeShot(shot-1))
  on('forward',()=>changeShot(shot+1))
  on('hide',()=>show(false))
  on('snap',capture)
  on('action',interact)
  on('switch',()=>hero.toggleCamera())
  on('wings',()=>hero.toggleFlight())
  for(let i=0;i<4;i++)on('time'+i,()=>setHour(i))
  for(let i=0;i<3;i++)on('level'+i,()=>{quality(i);save('quality',i)})
  select.addEventListener('change',()=>{changeShot(+select.value);select.blur()},opts)
  volume.addEventListener('input',()=>{muted=false;save('volume',+volume.value);unlock()},opts)
  music.addEventListener('input',()=>{
    save(music.id,+music.value)
    unlock()
  },opts)
  sense.addEventListener('input',()=>save('sense',+sense.value),opts)
  window.addEventListener('resize',resize,opts)
  window.addEventListener('keydown',chooseKey,opts)
  window.addEventListener('keyup',e=>keys.delete(e.code),opts)
  window.addEventListener('blur',()=>keys.clear(),opts)
  canvas.addEventListener('pointerdown',e=>{
    if(hidden){show(true);return}
    guide(false)
    if(page!=='title')canvas.setPointerCapture(e.pointerId)
  },opts)
  canvas.addEventListener('pointermove',e=>{
    if(!canvas.hasPointerCapture(e.pointerId)||panel.open||secrets.active)return
    const rate=+sense.value/100
    if(page==='world')hero.look(e.movementX*rate,e.movementY*rate)
    if(page==='film'){
      yaw+=e.movementX*.003*rate
      pitch=T.MathUtils.clamp(pitch+e.movementY*.003*rate,-1.47,1.47)
    }
  },opts)
  canvas.addEventListener('wheel',e=>{
    if(page==='film')zoom=T.MathUtils.clamp(zoom+e.deltaY*.001,.43,1.66)
  },opts)
  const stick=el('stick')
  const move=(x:number,y:number)=>{
    const d=Math.hypot(x,y),r=Math.min(1,36/Math.max(1,d))
    stick.firstElementChild!.setAttribute('style','transform:translate('+x*r+'px,'+y*r+'px)')
    for(const [i,k] of ['KeyW','KeyS','KeyA','KeyD','ShiftLeft'].entries()){
      if([-y,y,-x,x,d][i]>(i===4?41:9))keys.add(k)
      else keys.delete(k)
    }
  }
  stick.addEventListener('pointerdown',e=>stick.setPointerCapture(e.pointerId),opts)
  stick.addEventListener('pointermove',e=>{
    if(!stick.hasPointerCapture(e.pointerId))return
    const rect=stick.getBoundingClientRect()
    move((e.clientX-rect.x-rect.width/2)*98/rect.width,(e.clientY-rect.y-rect.height/2)*98/rect.height)
  },opts)
  stick.addEventListener('lostpointercapture',()=>move(0,0),opts)
  for(const [id,key] of [['up','Space'],['down','KeyQ'],['quickJump','Space']]){
    el(id).addEventListener('pointerdown',e=>{
      if(id==='quickJump'&&!hero.flying)return
      el(id).setPointerCapture(e.pointerId)
      keys.add(key)
      if(key==='Space')jumpQueued=true
    },opts)
    el(id).addEventListener('lostpointercapture',()=>keys.delete(key),opts)
  }
  const facing=new T.Vector3()
  function explore(dt:number){
    // Widen the view towards the mooring without turning the walker away
    // from the centre of the ramp. A straight walk reaches the gangway.
    const pos=hero.position
    const dockView=smooth(30,7,Math.hypot(pos.x,pos.z-pier.z,pos.y-4))*smooth(.18,.84,camera.getWorldDirection(facing).z)
    const span=journey.target===farewell ? .87 : 1.32
    const wide=T.MathUtils.clamp(T.MathUtils.radToDeg(2*Math.atan(span/camera.aspect)),60,120)
    const fov=60+(wide-60)*dockView
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    // A short key tap may start and finish between two rendered frames.
    hero.update(dt,jumpQueued&&!keys.has('Space') ? new Set([...keys,'Space']) : keys)
    jumpQueued=false
    w.player.copy(hero.position)
    const p=w.player
    if(journey.target?.id==='storm'&&journey.ready(w))accomplish()
    const active=journey.ready(w)?journey.target:undefined
    let nearest:typeof focus
    let distance=Infinity
    for(const item of points){
      const d=Math.hypot(item.x-p.x,item.z-p.z,item.y-p.y-1.2)
      if(d<item.range&&d<distance){nearest=item;distance=d}
    }
    focus=time>=ambientAfter?nearest:undefined
    const ride=time>=ambientAfter&&journey.canRideWind(w)
    const label=ride?'乘风前往南岸栈桥':active?.title||focus?.label||''
    if(el('action').dataset.label!==label||!el('action').textContent&&label){
      el('action').dataset.label=label
      el('action').classList.toggle('scenery',!active&&!ride)
      el('action').innerHTML=label?'<kbd>E</kbd>'+label:''
    }
    if(document.body.classList.toggle('flying',hero.flying)!==(el('quickFly').dataset.active==='true')){
      el('quickFly').dataset.active=String(hero.flying)
      el('quickFly').querySelector('span')!.textContent=hero.flying?'着陆':'飞行'
      el('quickJump').querySelector('span')!.textContent=hero.flying?'按住上升':'跳跃'
    }
    if(!hidden)atlas.update(time)
  }
  quality(w.quality)
  setPage('title')
  setHour(1,true)
  sound()
  const metrics={ms:0,calls:0,triangles:0,frames:0,location:hero.position,quality:1}
  if(import.meta.env.DEV)Object.assign(window,{skyStats:metrics})
  function frame(now:number){
    const elapsed=Math.max(0,(now-last)*.001),dt=Math.min(.1,elapsed)
    last=now
    if((panel.open||atlas.book.open)&&!renderer.shadowMap.needsUpdate)return
    if(!panel.open&&!atlas.book.open)time+=dt
    if(memoryTime>0&&(memoryTime-=dt)<=0)el('memory').replaceChildren()
    if(noticeTime>0&&(noticeTime-=dt)<=0)notify('')
    if(page==='title'){
      titleView(camera,time)
    }else if(page==='world'&&secrets.active)puzzle.frame(dt)
    else if(page==='world'){
      explore(panel.open||atlas.book.open?0:dt)
      if(finaleTime>=0)ending(dt)
    }
    else if(page==='story')story.frame(time,dt)
    else{
      if(!frozen)shotTime+=dt
      film(camera,shot,shotTime,yaw,pitch,zoom)
    }
    const count=island.visible?ticks.length:skyTicks
    for(let i=0;i<count;i++)ticks[i](time,dt)
    if(started)audio.update(dt,page==='world'?hero.position:camera.position,(hero.flying&&page==='world')||page==='film',w.night)
    shadowAge+=dt
    if(shadowAge>[.55,.26,.14][w.quality]){
      renderer.shadowMap.needsUpdate=true
      shadowAge=0
    }
    renderer.info.reset()
    grade.draw()
    metrics.ms=elapsed*1000
    metrics.frames++
    metrics.calls=renderer.info.render.calls
    metrics.triangles=renderer.info.render.triangles
    metrics.quality=w.quality
  }
  renderer.setAnimationLoop(frame)
  function dispose(){
    lifetime.abort()
    renderer.setAnimationLoop(null)
    audio.dispose()
    story.dispose()
    props.dispose()
    grade.dispose()
    releaseWater()
    const textures=new Set<T.Texture>()
    const materials=new Set<T.Material>()
    scene.traverse(obj=>{
      if(obj instanceof T.Mesh||obj instanceof T.Points||obj instanceof T.Line||obj instanceof T.Sprite){
        if(!(obj instanceof T.Sprite))obj.geometry.dispose()
        if(obj instanceof T.InstancedMesh)obj.dispose()
        for(const m of Array.isArray(obj.material)?obj.material:[obj.material])materials.add(m)
      }
      if(obj instanceof T.DirectionalLight)obj.shadow.dispose()
    })
    for(const material of materials){
      for(const t of Object.values(material))if(t instanceof T.Texture)textures.add(t)
      if(material instanceof T.ShaderMaterial){
        for(const u of Object.values(material.uniforms))if(u.value instanceof T.Texture)textures.add(u.value)
      }
      material.dispose()
    }
    for(const tex of textures)tex.dispose()
    renderer.dispose()
    canvas.remove()
  }
  window.addEventListener('pagehide',e=>{if(!e.persisted)dispose()},opts)
  if(import.meta.hot)import.meta.hot.dispose(dispose)
}
try{boot()}catch(error){
  document.body.innerHTML='<p style="padding:10vh 8vw;color:#123950">无法初始化 3D 场景。请使用支持 WebGL 2 的浏览器，并开启硬件加速。</p>'
  throw error
}



