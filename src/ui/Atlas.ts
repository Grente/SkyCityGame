import * as T from 'three'
import type {World} from '../world/World'
import type {buildSecrets} from '../world/Secrets'
import {Journey,chapterLabel,chapters,landmarks,nextTurn,pier,place,routes,steps,type Destination,type Place} from '../quest/Journey'
import {el,icon} from './Interface'
import {drawIslandMap} from './Cartography'
import './atlas.css'
import './map.css'

type Hooks={
  pause:()=>void
  travel:(point:Destination,quest:boolean)=>boolean
  toggleTracking:()=>void
  restart:()=>void
}
const position=(item:HTMLElement,p:Place)=>{
  item.style.left=(50+p.x/5.3)+'%'
  item.style.top=(50+p.z/5.3)+'%'
}
const ring=(p:Place)=>Math.hypot(p.x,p.z)
const fmt=(s:number)=>String(s).padStart(2,'0')
const texts=['北','东北','东','东南','南','西南','西','西北']
const direction=(angle:number)=>texts[(8+Math.round(angle/(Math.PI*.25)))%8]
const trackingName=(j:Journey)=>j.index?'继续冒险':'开始冒险'

export function buildAtlas(w:World,journey:Journey,secrets:ReturnType<typeof buildSecrets>,hooks:Hooks,signal:AbortSignal){
  const opts={signal},book=el<HTMLDialogElement>('atlas'),map=el('islandChart')
  const thumb=el<HTMLImageElement>('tile'),marker=el('miniGoal'),self=el('miniSelf')
  const notes=el('pageNotes'),card=el('taskCard'),beacon=el('beacon')
  const zone=el('searchZone'),feedback=el('mapFeedback')
  const projected=new T.Vector3(),heading=new T.Vector3()
  const touch=matchMedia('(pointer:coarse)')
  const small=document.getElementById('smallRoute')!,full=document.getElementById('fullRoute')!
  const total=()=>secrets.list.filter(v=>v.found).length
  let drawn=false,tab=0,viewChapter=0,stamp='',prev=-Infinity
  const coordinates=(p:Place)=>[265+p.x,265+p.z].join(' ')
  // Cache the painted map once. Only its offset, course and heading change.
  function prepare(){
    if(drawn)return
    const paper=drawIslandMap(w)
    thumb.src=el<HTMLImageElement>('chartImage').src=paper.toDataURL('image/jpeg',.96)
    drawn=true
  }
  function refresh(){
    const j=journey,g=j.current
    const step=String(j.index),count=total()+'/'+secrets.list.length
    card.dataset.step=step
    card.dataset.wind=String(j.wind)
    card.dataset.tracked=String(j.tracking)
    el('secretCount').textContent=count
    el('storyStart').querySelector('span')!.textContent=j.done?'探索天空之城':trackingName(j)
    el('taskName').textContent=j.done?'四章已完成':j.label
    el('stepCount').textContent=j.done?'✓':j.part+'/'+routes[j.chapter].length
    el('goalTitle').textContent=g?g.title+(g.id==='storm'?' · '+j.wind+'/3':''):'风中的纪念'
    el('goalHint').textContent=g?(j.tracking?g.guide:'打开任务手册可继续冒险'):(total()<secrets.list.length?'继续探索，寻找岛上的彩蛋':'所有彩蛋均已点亮，点击回顾旅途')
    el('distance').textContent=!g?'查看旅途记录':!j.tracking?'查看章节任务':''
    prev=-Infinity
    stamp=''
    marker.hidden=beacon.hidden=!j.target
    if(!j.target)small.setAttribute('d','')
  }
  function drawMap(){
    prepare()
    const p=w.player,g=journey.target,turn=g?nextTurn(p,g):null
    const ship=el('onMap')
    position(ship,p)
    ship.hidden=Math.abs(p.x)>262||Math.abs(p.z)>262
    ship.style.transform=self.style.transform
    full.setAttribute('d',g&&turn?'M'+coordinates(p)+' L'+coordinates(turn)+' L'+coordinates(g):'')
    el('landmarks').innerHTML=landmarks.map((d,i)=>`<button data-land="${i}" class="mapPin pin${i}" aria-label="传送到${d.name}"><span>${d.name}</span></button>`).join('')
    landmarks.forEach((d,i)=>{
      const pin=el('landmarks').children[i] as HTMLElement
      // Mark the end of the pier, but land at its entrance facing the ship.
      position(pin,d===pier?{x:0,z:205}:d)
      pin.hidden=d===pier&&g?.id==='ship'
    })
    const pins=el('pins')
    pins.innerHTML=secrets.list.map((item,i)=>item.found?
      `<button data-egg="${i}" class="eggPin" aria-label="前往${item.title}" title="${item.title}">${icon('star')}</button>`:'').join('')+
      (g?'<button data-target class="goalPin" aria-label="传送到任务地点"></button>':'')
    for(const item of Array.from(pins.children) as HTMLElement[]){
      const i=item.dataset.egg
      position(item,i!==undefined?secrets.list[+i]:g!)
    }
  }
  function paintPage(){
    const j=journey,g=j.current
    zone.hidden=true
    feedback.textContent='点击岛面或地标传送'
    for(let k=0;k<3;k++)el('sheet'+k).setAttribute('aria-pressed',String(tab===k))
    notes.scrollTop=0
    const cta=g?`<button class="primary" id="toObjective" data-target>${icon('flag')}传送到任务附近</button>`:''
    const live=g?`<div class="current"><small>${j.label}　${j.part}/${routes[j.chapter].length}</small>
      <b>${g.title}${g.id==='storm'?' · '+j.wind+'/3':''}</b><p>${g.guide}</p>${cta}</div>`:
      '<div class="current"><small>四章任务已完成</small><b>愿你一路顺风</b><p>旅程已记录。仍可传送、自由飞行或寻找彩蛋。</p></div>'
    if(tab===0){
      notes.innerHTML=live+'<h3>快速传送</h3><div id="quickPlaces">'+
        landmarks.map((d,i)=>`<button data-land="${i}">${icon('compass')}${d.name}</button>`).join('')+'</div>'
    }else if(tab===1){
      const section=routes[viewChapter]
      const summary=section.map((s,i)=>{
        const ix=steps.indexOf(s),done=ix<j.index
        return `<li class="${done?'past':ix===j.index?'now':'future'}"><i>${done?icon('check'):fmt(i+1)}</i>
          <div><b>${s.title}</b><p>${done?s.result:ix===j.index?s.guide:'完成前一项后开启'}</p></div></li>`
      }).join('')
      notes.innerHTML=`<div id="chapList">${chapters.map((_,i)=>`<button data-view="${i}" aria-pressed="${i===viewChapter}">${chapterLabel(i)}</button>`).join('')}</div>
        <h3>${chapters[viewChapter]}</h3><ol>${summary}</ol>`+
        (viewChapter!==j.chapter?'<button id="backToGoal" class="primary">查看当前章节</button>':(g?cta+
          `<button class="quiet" id="toggleTrack">${j.tracking?'暂停任务指引':'开启任务指引'}</button>`:
          '<button class="primary" id="resetRun">重新开始游戏</button>'))
    }else{
      notes.innerHTML=`<h3>隐秘的收藏　${total()} / ${secrets.list.length}</h3><p>循着星光靠近，按 E 或点击互动。第六件起，完成挑战才能点亮收藏。</p><ol>`+
        secrets.list.map((item,i)=>`<li class="${item.found?'past':'future'}"><i>${item.found?icon('star'):fmt(i+1)}</i>
          <div><b>${item.found?item.title:'未发现'}</b><p>${item.found&&item.puzzle?item.message:item.hint}</p></div>
          ${item.found?`<button data-egg="${i}">重访</button>`:`<button data-clue="${i}">看范围</button>`}</li>`).join('')+'</ol>'
    }
  }
  function open(index=0){
    hooks.pause()
    tab=index
    viewChapter=journey.chapter
    drawMap()
    paintPage()
    if(!book.open)book.showModal()
    el('sheet'+tab).focus({preventScroll:true})
  }
  function travel(point:Destination,isGoal=false){
    if(!hooks.travel(point,isGoal)){
      el('mapFeedback').textContent='这里无法落脚，请选岛上其他位置'
      return
    }
    book.close()
  }
  function openQuest(){open(1)}
  el('minimap').addEventListener('click',()=>open(),opts)
  card.addEventListener('click',openQuest,opts)
  el('collection').addEventListener('click',()=>open(2),opts)
  book.addEventListener('close',()=>{(document.activeElement as HTMLElement)?.blur()},opts)
  book.addEventListener('click',e=>{
    if(e.target===book){book.close();return}
    const b=(e.target as HTMLElement).closest('button')
    if(!b)return
    const {view,land,egg,clue}=b.dataset
    if(b.id==='closeAtlas'){book.close();return}
    if(b.id.startsWith('sheet')){tab=+b.id.slice(-1);viewChapter=journey.chapter;paintPage();return}
    if(land!==undefined){travel(landmarks[+land]);return}
    if(clue!==undefined){
      const item=secrets.list[+clue]
      if(!zone.hidden&&zone.dataset.clue===clue){
        travel(place('彩蛋附近',item.x,item.z+8,item.x,item.z))
        return
      }
      const last=notes.querySelector('button[aria-pressed=true]')
      if(last){last.removeAttribute('aria-pressed');last.textContent='看范围'}
      b.setAttribute('aria-pressed','true')
      b.textContent='去附近'
      position(zone,{x:item.x,z:item.z+5})
      zone.dataset.clue=clue
      zone.hidden=false
      feedback.textContent='点金圈传送到附近，寻找星光'
      return
    }
    if(egg!==undefined){
      const item=secrets.list[+egg]
      if(item.found)travel(place(item.title,item.x,item.z+3.5))
      return
    }
    if(b.hasAttribute('data-target')&&journey.current){
      travel(journey.current.landing,true)
      return
    }
    if(view!==undefined||b.id==='backToGoal'){
      viewChapter=view!==undefined?+view:journey.chapter
      paintPage()
    }
    if(b.id==='toggleTrack'){hooks.toggleTracking();book.close()}
    if(b.id==='resetRun')hooks.restart()
  },opts)
  map.addEventListener('click',e=>{
    if((e.target as HTMLElement).closest('button'))return
    const rect=map.getBoundingClientRect()
    const x=((e.clientX-rect.left)/rect.width-.5)*530,z=((e.clientY-rect.top)/rect.height-.5)*530
    travel({name:'自选落点',x,z,look:journey.target})
  },opts)

  function update(time:number){
    prepare()
    const p=w.player,g=journey.target,c=w.camera
    c.updateMatrixWorld()
    c.getWorldDirection(heading)
    const angle=Math.atan2(heading.x,-heading.z)
    const turn=g?nextTurn(p,g):null
    const r=ring(p),scale=Math.max(106,(r-194)*2.4)
    if(time-prev>=.035){
      prev=time
      thumb.style.width=53000/scale+'%'
      thumb.style.transform='translate('+(-50-p.x/5.3)+'%,'+(-50-p.z/5.3)+'%)'
      self.style.transform='translate(-50%,-50%) rotate('+angle+'rad)'
      if(g&&turn){
        const dx=g.x-p.x,dz=g.z-p.z,dist=Math.hypot(dx,dz,p.y-w.height(g.x,g.z))
        const k=Math.min(200/scale,83/Math.max(.01,Math.hypot(dx,dz)))
        const tx=100+dx*k,ty=100+dz*k
        marker.style.left=tx/2+'%'
        marker.style.top=ty/2+'%'
        small.setAttribute('d','M100 100 L'+(100+(turn.x-p.x)*k)+' '+(100+(turn.z-p.z)*k)+' L'+tx+' '+ty)
        const at=journey.ready(w),dy=p.y-w.height(g.x,g.z)
        const bearing=Math.atan2(turn.x-p.x,p.z-turn.z)
        const dir=direction(bearing)
        const turnBack=Math.cos(bearing-angle)<-.37
        const instruction=at?'已到达 · 等待互动':Math.abs(dy)>3.8&&Math.hypot(dx,dz)<10?
          (dy>0?'向下降落':'向上飞行'):turn.via?'向'+dir+turn.via:turnBack?'转身向'+dir:'向'+dir+'前进'
        const next=instruction+(at?'':' · '+Math.round(dist)+' 米')
        const hint=at?(touch.matches?'轻触画面下方的互动按钮':'按 E 或点击下方按钮互动'):
          Math.hypot(dx,dz)>52?(g.id==='farewell'?'前往南岸栈桥，可点小地图传送':'跟随光点，或点小地图传送'):g.guide
        if(stamp!==next+hint){
          stamp=next+hint
          el('goalHint').textContent=hint
          el('distance').textContent=next
          el('beaconRange').textContent=Math.round(dist)+' m'
        }
      }
    }
    if(!g||!turn)return
    const detour=turn!==g
    const rise=g.id==='keeper'?6.05:g.id==='heart'?8.6:g.id==='roots'?4.5:3.05
    projected.set(turn.x,w.height(turn.x,turn.z)+(detour?1.65:rise),turn.z)
    projected.project(c)
    const outside=projected.z>1||Math.abs(projected.x)>.88||Math.abs(projected.y)>.71
    let sx=projected.x,sy=projected.y
    if(outside){
      const towards=Math.atan2(turn.x-p.x,p.z-turn.z)-angle
      sx=Math.sin(towards)*.85
      sy=Math.cos(towards)*.48
      if(projected.z<=1){
        const m=Math.max(1,Math.abs(projected.x)/.85,Math.abs(projected.y)/.60)
        sx=projected.x/m
        sy=projected.y/m
      }
    }
    beacon.hidden=journey.ready(w)
    beacon.classList.toggle('offscreen',outside)
    beacon.classList.toggle('via',detour)
    beacon.style.setProperty('--turn',Math.atan2(sx*innerWidth,sy*innerHeight)+'rad')
    beacon.style.transform='translate(-50%,-50%) translate('+innerWidth*(.5+.5*sx)+'px,'+innerHeight*(.5-.5*sy)+'px)'
  }
  return {book,refresh,open,update}
}
