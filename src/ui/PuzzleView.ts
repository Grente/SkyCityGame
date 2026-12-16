import * as T from 'three'
import type {buildSecrets} from '../world/Secrets'
import {farewellView} from '../world/Flights'
import {el,icon} from './Interface'
import './puzzle.css'

/** Inspect the real exhibit while the walker stays put. Controls live inside a
 * native dialog, so neither keyboard nor touch can trigger the scene behind it. */
export function puzzleView(secrets:ReturnType<typeof buildSecrets>,camera:T.PerspectiveCamera,
  note:(pitch:number)=>void,restore:()=>void,signal:AbortSignal){
  const dialog=document.createElement('dialog')
  dialog.id='puzzle'
  dialog.setAttribute('aria-labelledby','puzzleTitle')
  dialog.innerHTML=`
    <section id="puzzleBoard">
      <header>${icon('star')}<b id="puzzleTitle"></b><span id="roundCount"></span>
        <button id="closePuzzle" aria-label="关闭彩蛋">${icon('close')}</button></header>
      <div id="puzzleTrack"></div>
      <p id="puzzleTip" role="status"></p>
      <div id="puzzleButtons"></div>
    </section>
    <div id="viewFinder"><i></i><i></i><i></i><i></i><b></b></div>`
  el('interface').append(dialog)
  const buttons=el('puzzleButtons'),track=el('puzzleTrack'),board=el('puzzleBoard')
  const canvas=document.querySelector('canvas')!
  const opts={signal}
  let end=-1
  function close(){
    if(!dialog.open)return
    dialog.close()
    secrets.close()
    canvas.style.removeProperty('filter')
    el('interface').classList.remove('inspecting')
    restore()
  }
  function wind(){
    const p=secrets.active
    if(!p||p.id!=='wind'||p.solved)return
    track.style.setProperty('--aim',p.target*100+'%')
    track.style.setProperty('--needle',p.wind*100+'%')
    track.classList.toggle('ready',p.aligned)
  }
  function paint(){
    const p=secrets.active
    if(!p)return
    const count=el('roundCount')
    count.textContent=''
    const tip=el('puzzleTip')
    tip.textContent=p.feedback||p.hint
    tip.classList.toggle('retry',!!p.feedback)
    track.className=''
    if(p.solved){
      end=0
      el('puzzleTitle').textContent='已点亮 · '+p.title
      board.classList.add('lit')
      track.innerHTML=''
      tip.textContent=secrets.list.find(v=>v.id===p.id)!.message
      buttons.innerHTML='<button id="finishPuzzle">继续探索 '+icon('next')+'</button>'
      return
    }
    if(p.id==='mine'){
      track.innerHTML=p.lights.map(lit=>'<i class="crystal '+(lit?'on':'')+'"></i>').join('')
      count.textContent=p.lights.filter(Boolean).length+' / 3'
    }else if(p.id==='wind'){
      track.innerHTML='<div class="gauge"><i></i><b></b></div>'
      count.textContent=p.stage+' / 2'
      wind()
    }else if(p.id==='camera'){
      track.innerHTML='<div class="focusTicks">'+Array.from({length:7},(_,i)=>
        '<i class="'+(i===p.focus?'current':'')+'"></i>').join('')+'</div>'
      count.textContent=p.focus===4?'已合焦':'调焦中'
      const blur=Math.abs(p.focus-4)
      el('viewFinder').classList.toggle('sharp',!blur)
      canvas.style.filter='sepia(.26) blur('+blur*1.7+'px)'
    }else{
      track.innerHTML=p.steps.map((label,i)=>'<span class="'+(i===p.stage?'now':i<p.stage?'played':'')+'">'+
        (i<p.stage?icon('check'):'')+label+'</span>').join('')
      count.textContent=p.stage+' / '+p.steps.length
    }
    for(const [i,button] of Array.from(buttons.children).entries()){
      button.classList.toggle('lit',p.id==='mine'&&p.lights[i])
    }
  }
  function press(i:number){
    const p=secrets.active
    if(!p||p.solved||i<0||i>=p.choices.length)return
    p.press(i)
    if(p.id==='bugle'||!p.solved)note(p.id==='wind'?p.stage:i)
    paint()
  }
  function open(){
    const p=secrets.active
    if(!p||dialog.open)return
    el('interface').classList.add('inspecting')
    board.classList.remove('lit')
    el('puzzleTitle').textContent=p.title
    dialog.dataset.kind=p.id
    end=-1
    buttons.innerHTML=p.choices.map((label,i)=>'<button type="button" data-choice="'+i+'"><kbd>'+
      (p.id==='wind'?'E':i+1)+'</kbd>'+label+'</button>').join('')
    paint()
    dialog.showModal()
    dialog.focus({preventScroll:true})
  }
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()},opts)
  dialog.addEventListener('click',e=>{
    const button=(e.target as Element).closest('button')
    if(!button)return
    if(button.dataset.choice===undefined)close()
    else press(+button.dataset.choice)
  },opts)
  dialog.addEventListener('keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
    if(e.code==='Escape'){e.preventDefault();e.stopPropagation();close();return}
    if(!/^Digit[123]$|^KeyE$/.test(e.code))return
    e.preventDefault()
    e.stopPropagation()
    if(secrets.active?.solved){close();return}
    if(e.code==='KeyE'){
      if(secrets.active?.id==='wind')press(0)
      if(secrets.active?.id==='camera')press(1)
    }else press(+e.code.slice(-1)-1)
  },opts)
  function frame(dt:number){
    const p=secrets.active
    if(!p)return
    p.elapsed+=dt
    if(end>=0&&(end+=dt)>4.6){close();return}
    wind()
    // Frame the object above the controls on phones and beside them on short displays.
    const side=innerHeight<=490&&innerWidth>660
    const margin=side?0:(board.offsetHeight+32)/innerHeight
    if(p.id==='camera'){
      farewellView(camera,.69)
      camera.fov=Math.min(110,camera.fov+4-(p.focus-4)*1.7)
    }else{
      const height=2.25/Math.max(.4,1-margin)
      camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(height/3.68,1.42/(camera.aspect*3.68))))
      camera.position.set(p.x+.53,p.y+2.27,p.z+3.58)
      camera.lookAt(p.x,p.y+1.54,p.z)
    }
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[8]=side?.44:0
    camera.projectionMatrix.elements[9]=-margin
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  }
  return {open,frame}
}
