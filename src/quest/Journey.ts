import type {World} from '../world/World'
import type {Vector3} from 'three'
import * as narration from '../audio/narration.json'
type EventId=Exclude<keyof typeof narration,'opening'|'default'>

export type Place={x:number,z:number}
export type Destination=Place&{name:string,look?:Place}
export type Goal=Place&{
  id:EventId
  title:string
  guide:string
  result:string
  radius:number
  landing:Destination
}
export const chapters=['从天而降的少女','要塞与风暴','云上的庭园','最后的咒语']
export const chapterLabel=(i:number)=>'第'+'一二三四'[i]+'章'
export function place(name:string,x:number,z:number,lx=x,lz=z-6):Destination{
  return {name,x,z,look:{x:lx,z:lz}}
}
export const pier=place('南岸栈桥',0,185.6,0,193)
export const landmarks=[
  place('南庭花园',0,178),place('日轮石门',0,149),place('湖心长桥',0,80),
  place('园丁庭院',1.7,26.5,9,23),place('白石喷泉',-10,24,-15,20),
  place('穹顶大厅',0,-23),place('生命之树',0,-71,0,-90),
  place('西庭水院',-115,103,-100,119),place('东庭水院',123,98,108,83),pier
]

function goal(id:EventId,title:string,guide:string,x:number,z:number,radius:number,dx=0,dz=3):Goal{
  return {id,title,guide,result:narration[id].text,x,z,radius,landing:place(title,x+dx,z+dz,x,z)}
}
export const boarding=goal('ship','登上朵拉的飞艇','回到石路，向南走到岛边的木栈桥',0,193,7.8,0,pier.z-193)
const roots=goal('roots','一同念出咒语','绕开晶体基座，从北门走向大树',0,-76,6.8,0,4.4)
export const farewell=goal('farewell','让滑翔机起飞','去南岸栈桥，找到航灯旁的滑翔机',0,200,9.7,0,-9)

// Each place holds one memory. Walking through the wind gates is the only
// automatic step. The rest require an explicit action within reach.
export const routes=[
  [
    goal('gem','拾起飞行石','沿石路向北，寻找左侧的蓝光',-1.9,163,4.6,1,3.6),
    goal('photo','查看巴鲁的旧照片','向西走，在花丛里寻找相框',-20,161,4.7,3.65,1.7),
    goal('ore','点亮矿石','回到石路，去石门东边找矿石',16,151,4.7,-3,2.3)
  ],
  [
    boarding,
    goal('signal','循光营救希达','向北穿过石门，触碰长桥左侧的蓝色光柱',-2.5,110,4.8,1.6,3.3),
    goal('storm','穿过龙之巢','沿桥向北走穿三道风环，也可以飞过',0,96,3.2)
  ],
  [
    goal('glider','移开滑翔机','过桥左转，沿湖岸找滑翔机',-17,31,5,1.5,4),
    goal('keeper','接过园丁的花','从喷泉南侧向东，去找园丁',9,23,7.6,-6,3),
    goal('grave','在碑前献花','绕到喷泉西北侧，在碑前献花',-23,11.5,4.6,2,3.2)
  ],
  [
    goal('rescue','解开绳结','穿过柱廊，到大厅东侧解开绳结',17,11.5,4.6,-1.5,3.5),
    goal('heart','夺回飞行石','向西回到正门，进大厅找蓝色晶体',0,-30,7.9,0,6.5),
    roots,
    farewell
  ]
]
export const winds=[96,76,55]
export const steps=routes.flat()
const slot='sky.journey.v1'
export class Journey {
  index=0
  wind=0
  tracking=false
  constructor(){
    try{
      const data=JSON.parse(localStorage.getItem(slot)??'null')
      if(Number.isInteger(data?.index)&&data.index>=0&&data.index<=steps.length)this.index=data.index
      if(steps[this.index]?.id==='storm'&&Number.isInteger(data.wind)&&data.wind>=0&&data.wind<winds.length)this.wind=data.wind
    }catch{/* Keep the active session when storage is unavailable. */}
  }
  get done(){return this.index>=steps.length}
  get chapter(){return this.done?3:routes.findIndex(set=>set.includes(steps[this.index]))}
  get part(){return this.done?routes[3].length:routes[this.chapter].indexOf(steps[this.index])+1}
  get current():Goal|undefined{
    const goal=steps[this.index]
    if(goal?.id!=='storm')return goal
    const z=winds[this.wind]
    return {...goal,z,landing:place('第'+(this.wind+1)+'道风环',0,z+6,0,z)}
  }
  get target(){return this.tracking?this.current:undefined}
  get label(){return chapterLabel(this.chapter)+' · '+chapters[this.chapter]}
  save(){
    try{localStorage.setItem(slot,JSON.stringify({index:this.index,wind:this.wind}))}catch{/* Memory only. */}
  }
  restart(){
    this.index=this.wind=0
    this.tracking=true
    this.save()
  }
  complete(){
    const g=this.target
    if(!g)return
    if(g.id==='storm'&&this.wind<winds.length-1)this.wind++
    else {this.index++;this.wind=0}
    this.save()
  }
  canRideWind(w:World){
    const p=w.player
    return this.target===farewell&&Math.hypot(p.x-roots.x,p.z-roots.z,p.y-w.height(roots.x,roots.z))<roots.radius+1
  }
  ready(w:World){
    const g=this.target
    if(!g)return false
    const p=w.player,dy=p.y-w.height(g.x,g.z)
    if(g.id==='storm')return Math.abs(p.x)<3.45&&Math.abs(p.z-g.z)<1.65&&dy>=-.48&&dy<4.7
    if(g.id==='ship'){
      // Stay in reach while walking past the rendezvous and up the gangway.
      const halfWidth=p.z>206?1.42:p.z>198?5.4:4
      return p.z>=g.z-g.radius&&p.z<=213.55&&Math.abs(p.x)<=halfWidth&&p.y>=3.7&&Math.abs(p.y-w.height(p.x,p.z))<3.9
    }
    return Math.hypot(g.x-p.x,g.z-p.z,dy)<g.radius&&Math.abs(dy)<3.9
  }
}

// Both side aisles round the crystal plinth. Aim back through the middle
// of the doorway before crossing it, especially with eight-way steering.
export function nextTurn(p:Vector3,g:Goal):Place & {via?:string}{
  if(p.y>15)return g
  // Cross the colonnades through gaps between adjacent pillars. Every
  // waypoint depends on position alone so a teleport never skips a step.
  if(g.id==='photo'&&p.x> -6&&p.z>163)return {x:-3,z:161,via:'走向花丛'}
  if(g.id==='ore'){
    if(p.x< -2)return {x:0,z:161,via:'回石路'}
    if(p.x<4&&p.z>152)return {x:0,z:150,via:'走到门前'}
  }
  if(g.id==='ship'&&Math.abs(p.x)>2.7&&p.z<165)return {x:0,z:152,via:'回到石路'}
  if(g.id==='signal'&&p.z>139)return {x:0,z:134,via:'穿过石门'}
  if(g.id==='signal'&&p.x< -2&&p.z>115)return {x:0,z:124,via:'回桥头'}
  if(g.id==='glider'&&p.z>31.7&&p.x> -5)return {x:0,z:31,via:'走下长桥'}
  if(g.id==='keeper'&&p.x< -4){
    if(p.x< -8&&p.z>27)return {x:-10,z:26,via:'绕过喷泉'}
    return {x:0,z:26,via:'穿过石柱'}
  }
  if(g.id==='grave'&&p.z>13&&p.x> -9)return {x:-4,z:11.5,via:'绕过喷泉'}
  if(g.id==='heart'&&p.x>2&&p.z>0)return {x:0,z:11.5,via:'回到正门'}
  if(g.id==='farewell'){
    if(p.z<= -61)return {x:0,z:-53,via:'回到北门'}
    if(p.z>= -33&&p.z< -20)return {x:p.x<0?-7:7,z:-18,via:'绕过基座'}
    if(p.z>= -20&&p.z< -7)return {x:0,z:-4,via:'对准正门'}
    if(p.z>= -7&&p.z<33)return {x:0,z:34,via:'走上长桥'}
    if(p.z>=33&&p.z<117)return {x:0,z:118,via:'走过长桥'}
    if(p.z>=117&&p.z<148)return {x:0,z:149,via:'穿过石门'}
  }
  if(g.z< -48&&p.z<= -37&&p.z> -52&&Math.abs(p.x)<16){
    if(p.z> -44)return {x:0,z:-47,via:'穿过北门'}
    if(Math.abs(p.x)>2.5)return {x:0,z:p.z,via:'回到门中央'}
  }
  if(g.z< -48&&p.z> -37&&p.z<4){
    const x=p.x<0?-7:7
    if(Math.abs(p.x)<5&&p.z> -30)return {x,z:Math.max(-23,p.z-8),via:'绕过基座'}
    return {x,z:-39,via:'绕过基座'}
  }
  if(g.z> -25&&p.z< -33&&p.z> -61){
    const x=p.x<0?-7:7
    if(p.z< -44&&Math.abs(p.x)>2.5)return {x:0,z:-49,via:'对准北门'}
    if(p.z< -43)return {x:0,z:-40,via:'穿过北门'}
    if(Math.abs(p.x)<5)return {x,z:Math.min(-37,p.z+8),via:'绕过基座'}
    return {x,z:-20,via:'绕过基座'}
  }
  return g
}
