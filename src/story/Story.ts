import * as T from 'three'
import {sin,cos,smooth,type World} from '../world/World'
import {el} from '../ui/Interface'
import type {Ambience} from '../audio/Ambience'
import {buildOverture} from './Overture'
import {buildMemories} from './Memories'
import {buildMine} from './Mine'
import {buildAscent} from './Ascent'
import '../ui/story.css'

const chapters=[
  {title:'从天而降的少女',beats:[
    ['为抢飞行石，朵拉率领空中海盗袭击了飞艇。\n被穆斯卡掳走的希达趁机逃跑，失足坠落。胸前的蓝石亮了起来。','接住希达'],
    ['矿镇少年巴鲁接住了希达。第二天，他拿出父亲拍的照片。\n他要找到云中的城堡拉普达，证明父亲说的是真话。','躲开追兵'],
    ['军队和海盗紧追不舍。两人跌进矿井，飞行石又救了他们。\n波姆爷爷让他们看石壁上发光的矿石，那正是飞行石的原石。','走出矿井']
  ]},
  {title:'要塞与风暴',beats:[
    ['军队将两人押进要塞。穆斯卡给希达看了从天而降的机器人。\n希达是拉普达王位的继承人。为救巴鲁，她答应帮穆斯卡找城。','与朵拉联手'],
    ['巴鲁随朵拉赶来救人。希达念起祖母教的咒语，意外唤醒机器人。\n机器人护着希达，飞行石的光指向了拉普达。','营救希达'],
    ['机器人被击毁。巴鲁和朵拉救出希达，飞行石却落入穆斯卡手中。\n凭着希达记下的方向，两人乘朵拉的飞艇飞向风暴“龙之巢”。','穿过龙之巢']
  ]},
  {title:'云上的庭园',beats:[
    ['军舰追来。希达和巴鲁乘着由瞭望台变成的滑翔机为飞艇引路。\n风暴扯断缆绳，两人穿过云墙，落在拉普达的草地上。','走近园丁'],
    ['城里早已没有人烟，只有园丁机器人还在照料花草和小动物。\n它移开压在花丛上的滑翔机，带着两人来到一座墓碑前。','接过鲜花'],
    ['园丁递来一朵花，让他们献在墓前。远处突然传来爆炸声。\n军队已经登岛，正在洗劫城堡。朵拉一行也被俘了。','赶去救人']
  ]},
  {title:'最后的咒语',beats:[
    ['巴鲁救下朵拉一行。穆斯卡把希达带进中枢，表明自己也是王族后裔。\n他背叛军队，摧毁军舰，企图借拉普达的力量统治世界。','夺回飞行石'],
    ['希达抢回飞行石，隔着墙洞交给巴鲁，随后被逼进王座大厅。\n巴鲁赶来，争取到三分钟。希达悄悄教他那句毁灭咒语。','一同念出咒语'],
    ['两人一同念出咒语。强光中，拉普达的下层崩塌，穆斯卡坠落。\n大树的根须护住了希达和巴鲁，也挂住了他们的滑翔机。','乘滑翔机离开'],
    ['希达和巴鲁飞出树根，与朵拉一行重逢后挥手道别。\n巨大的飞行石托着大树和庭园，向更高的天空升去。','返回标题']
  ]}
]

type Keeper={reset():void,offer():string}
export function buildStory(w:World,renderer:T.WebGLRenderer,island:T.Group,keeper:Keeper,weather:(hour:number,instant?:boolean)=>void,audio:Ambience,awaken:()=>void){
  const opening=buildOverture(w)
  const memories=buildMemories(w,renderer)
  const mine=buildMine(w)
  const ascent=buildAscent(w)
  const camera=w.camera,story=el('story')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let chapter=0,beat=0,age=0
  const buttons=chapters.map(({title},i)=>{
    const button=el('chapter'+i)
    button.title=title
    button.setAttribute('aria-label','第'+'一二三四'[i]+'章 '+title)
    return button
  })
  function go(i:number,j=0){
    chapter=i
    beat=j
    age=0
    const {title,beats}=chapters[i]
    story.dataset.chapter=String(i)
    story.dataset.beat=String(j)
    for(const [n,button] of buttons.entries()){
      if(i===n)button.setAttribute('aria-current','step')
      else button.removeAttribute('aria-current')
    }
    el('chapterName').textContent='第'+'一二三四'[i]+'章'
    el('storyTitle').textContent=title
    el('storyText').textContent=beats[j][0]
    el('storyAction').textContent=beats[j][1]
    const flash=i===3&&j===2
    if(i===0&&j===0)memories.remember()
    if(!reduced.matches){
      if(j===0||flash||i===2&&j===1||i===0&&j===2)
        story.animate([{backgroundColor:'#fffae6'},{backgroundColor:'transparent'}],flash?1450:490)
      el('passage').animate([{opacity:.25,translate:'0 6px'},{opacity:1,translate:'0 0'}],390)
    }
    audio.chime(i,flash)
    const hours=[[0,0,3],[2,2,2],[1,1,1],[2,2,0,0]]
    weather(hours[i][j],true)
    if(!j)keeper.reset()
    if(i===2&&j===2)keeper.offer()
    if(i===3&&j===1)awaken()
    island.visible=i>=2&&!(i===3&&j>=2)
  }
  function next(){
    if(beat+1<chapters[chapter].beats.length)go(chapter,beat+1)
    else if(chapter+1<chapters.length)go(chapter+1)
    else return false
    return true
  }
  function frame(t:number,dt:number){
    age+=dt
    const f=reduced.matches?1:smooth(0,2.8,age)
    const underground=chapter===0&&beat===2
    const progress=beat===0 ? 0 : beat===1 ? .55*f : .55+.45*f
    opening(underground?-1:chapter,t,progress)
    const elapsed=reduced.matches?7:age
    mine(underground,t,elapsed)
    memories.frame(chapter===0?beat:-1,t,elapsed)
    ascent(chapter===3&&beat>=2,beat===2?7*(1-Math.exp(-elapsed*.4)):7+elapsed)
    if(!island.visible)return
    const eye=(x:number,y:number,z:number,tx:number,ty:number,tz:number,fov:number,up:number)=>{
      camera.position.set(x,y,z)
      camera.lookAt(tx,ty,tz)
      camera.fov=fov
      camera.updateProjectionMatrix()
      camera.projectionMatrix.elements[9]=-up
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    const ratio=camera.aspect
    if(chapter===2){
      if(beat===0){
        const a=.32+.04*sin(t*.24)
        eye(858*sin(a),134,858*cos(a),0,-12,0,Math.max(47,T.MathUtils.radToDeg(2*Math.atan(.32/ratio))),.27)
      }else{
        const a=-1.27+.1*sin(t*.23)+.06*f
        const r=(beat===1?10.9-1.18*f:9.72-2.35*f)*Math.max(1,.59/ratio)
        eye(9+sin(a)*r,6.2+.1*sin(t*.49),23+cos(a)*r,9,beat===1?6.88:6.88+.65*f,23,55,.23)
      }
    }else{
      const a=.22*sin(t*.18)
      const r=beat===0?15-f*3:12-f*3
      eye(sin(a)*r,6+.3*sin(t*.46),-30+cos(a)*r,0,8.8,-30,Math.min(104,Math.max(58,39/ratio)),.25)
    }
    w.player.copy(camera.position)
    w.player.y-=1.6
  }
  function close(){
    opening(-1,0,0)
    mine(false,0,0)
    memories.frame(-1,0,0)
    ascent(false,0)
    island.visible=true
    keeper.reset()
  }
  return {frame,go,close,next,dispose:memories.dispose}
}
