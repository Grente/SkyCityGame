import * as T from 'three'
import {joint,Sculpt} from '../characters/Sculpt'
import {cos,sin,PI,smooth,type World} from './World'
import {bugle,cameraBox,stew} from './Keepsakes'
import {starMine,windDial} from './Relics'
import {keepsakes,Puzzle,type PuzzleId} from './Puzzles'

const brass=0xefaf50,cream=0xffedc2,ink=0x172e3a,teal=0x238587
const coral=0xe25231,oak=0x784436,jade=0x68d8b2,blue=0x409dcc
const tau=2*PI
type Point=[number,number,number]
type Animate=(t:number,dt:number,power:number,stage:number)=>void
type Secret={
  id:string,title:string,hint:string,x:number,z:number,action:string,message:string,
  puzzle?:PuzzleId,
  radius:number,height:number,make:(root:T.Group,s:Sculpt)=>Animate
}

function fold(s:Sculpt,color:number,a:Point,b:Point,c:Point){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3))
  g.computeVertexNormals()
  s.shape(g,color,0,0,0)
}

// A folded sheet per season. The bent tips stand clear of the spindle.
function pinwheel(root:T.Group,s:Sculpt):Animate{
  root.rotation.y=-.38
  s.rod(teal,0,1.27,0,.068,1.19,.045)
  s.rod(brass,0,1.78,.09,.089,.29,.089,PI/2)
  s.seal(root)
  const wheel=joint(root,0,1.78,.2)
  for(const [i,c] of [coral,brass,teal,blue].entries()){
    const a=i*PI/2
    const p=(u:number,v:number,h:number):Point=>[cos(a)*u-sin(a)*v,sin(a)*u+cos(a)*v,h]
    const hub=p(0,0,0),tip=p(-.35,.6,.055),edge=p(.32,.59,.1),crease=p(.03,.36,-.092)
    fold(s,c,hub,tip,crease)
    fold(s,c,tip,edge,crease)
    fold(s,cream,edge,hub,crease)
    fold(s,cream,tip,p(-.32,.545,.046),edge)
  }
  s.rod(brass,0,0,.07,.124,.116,.089,PI/2)
  s.oval(coral,0,0,.119,.079,.079,.047)
  s.seal(wheel)
  return (t,dt,power)=>{wheel.rotation.z-=dt*(.83+.38*sin(t*1.9)+13*power)}
}

function carp(root:T.Group,s:Sculpt):Animate{
  s.turned(teal,0,.7,0,[[.28,0],[.48,.17],[.54,.21],[.5,.24],[.42,.1],[0,.09]])
  s.ring(brass,0,.94,0,.5,.027,PI/2)
  s.rod(blue,0,.905,0,.474,.018)
  s.seal(root)
  const spray=joint(root,0,.916)
  for(let i=0;i<10;i++){
    const a=tau*i/10
    s.oval(i%2?blue:jade,.315*sin(a),.077,.315*cos(a),.031,.092,.031,.46,a)
    s.oval(0xadfbff,.392*sin(a),.21+.053*sin(i*7),.392*cos(a),.022,.033,.022)
  }
  s.seal(spray)
  const fish=joint(root),tail=joint(fish,.39,.01)
  s.oval(cream,0,0,0,.48,.245,.197)
  s.oval(coral,-.209,.105,0,.195,.121,.159)
  s.oval(coral,.14,.12,0,.163,.14,.133)
  s.oval(coral,-.45,-.038,0,.047,.043,.077)
  for(const sign of [-1,1]){
    s.oval(coral,.21,.003,sign*.13,.102,.088,.055)
    s.oval(brass,-.302,.04,.146*sign,.063,.063,.027)
    s.oval(ink,-.312,.04,.164*sign,.04,.045,.024)
    s.oval(cream,-.329,.057,.185*sign,.012,.012,.009)
    s.oval(brass,-.023,-.088,.212*sign,.161,.04,.089,sign*.39,sign*-.5,.22)
  }
  s.seal(fish)
  for(const sign of [-1,1]){
    s.oval(coral,.152,sign*.073,0,.212,.08,.034,0,0,sign*.55)
    s.oval(brass,.112,sign*.091,.007,.152,.043,.037,0,0,sign*.55)
  }
  s.seal(tail)
  return (t,dt,power)=>{
    fish.position.y=1.43+.068*sin(2*t)+power*(.53+.28*sin(t*4))
    fish.rotation.y+=dt*(.39+2.76*power)
    fish.rotation.z=.08*sin(t*3)-.41*power*cos(t*4)
    tail.rotation.y=.57*sin(t*7.2)*(1+power*.55)
    spray.scale.y=.37+.17*sin(t*2)+power*(.86+.22*sin(t*4))
    spray.rotation.y=t*.75
  }
}

function balloon(root:T.Group,s:Sculpt):Animate{
  const basket=joint(root)
  s.rod(oak,0,0,0,.137,.189,.181)
  s.rod(brass,0,.095,0,.193,.036)
  for(let i=0;i<3;i++)s.rod(0xc4753c,0,.04-i*.055,0,.175-.013*i,.017)
  for(let i=0;i<4;i++){
    const a=PI/4+i*PI/2
    s.rod(ink,.16*sin(a),.258,.16*cos(a),.011,.343)
  }
  s.rod(teal,0,.428,0,.194,.08,.216)
  s.rod(brass,0,.48,0,.225,.049,.24)
  for(let i=0;i<12;i++){
    const panel=new T.SphereGeometry(1,4,14,i*tau/12,tau/12)
    const p=panel.attributes.position
    for(let j=0;j<p.count;j++){
      const y=p.getY(j),r=.47-.12*Math.max(-y,0)
      p.setXYZ(j,p.getX(j)*r,y*.57,p.getZ(j)*r)
    }
    panel.computeVertexNormals()
    s.shape(panel,i%2?cream:coral,0,.982,0)
  }
  s.ring(brass,0,.982,0,.47,.022,PI/2)
  for(let i=0;i<12;i++){
    const a=(i+.5)*tau/12
    s.oval(i%2?teal:brass,.434*sin(a),.861,.434*cos(a),.05,.078,.023,0,a)
  }
  s.oval(teal,0,1.532,0,.147,.061,.147)
  s.seal(basket)
  const light=new Sculpt(new T.MeshBasicMaterial({vertexColors:true}))
  light.oval(0xffc547,0,0,0,.044,.11,.044)
  light.oval(0xfff0c3,0,-.038,0,.052,.058,.052)
  const glow=light.seal(basket)
  glow.position.y=.226
  return (t,_,power)=>{
    glow.scale.y=.41+.64*power+.13*sin(t*16)
    basket.position.y=1.04+.069*sin(t*1.63)+1.08*power
    basket.rotation.z=.085*sin(t*1.87)+.11*power*sin(4*t)
    basket.rotation.y=.3*t
  }
}

function orrery(root:T.Group,s:Sculpt):Animate{
  s.rod(brass,0,.856,0,.15,.38,.063)
  s.oval(teal,0,1.028,0,.129,.112,.129)
  s.ring(brass,0,1.71,0,.685,.024)
  s.oval(brass,0,1.71,0,.178,.178,.178)
  for(let i=0;i<12;i++){
    const a=tau*i/12
    s.bar(cream,.65*sin(a),1.71+.65*cos(a),0,.022,.064,.033,0,0,-a)
  }
  s.seal(root)
  const planets=[jade,coral,blue].map((c,i)=>{
    const tilt=joint(root,0,1.71)
    tilt.rotation.set(.62+.25*i,.6*i,i-.87)
    const r=.265+.13*i
    s.ring(i===1?teal:cream,0,0,0,r,.014)
    s.oval(c,0,r,0,.055,.055,.055)
    if(i===2)s.ring(brass,0,r,0,.076,.009,.95)
    return s.seal(tilt)
  })
  return (_,dt,power)=>{
    for(const [i,planet] of planets.entries())planet.rotation.z+=dt*(1.42-.41*i)*(1+6*power)
  }
}

function owl(root:T.Group,s:Sculpt):Animate{
  s.rod(brass,0,.778,0,.145,.108,.117)
  s.rod(oak,0,.875,0,.102,1.01,.112,0,0,PI/2)
  for(const side of [-1,1]){
    s.rod(brass,.433*side,.875,0,.113,.039,.113,0,0,PI/2)
    s.oval(jade,.455*side,.961,0,.114,.031,.054,0,0,.61*side)
  }
  s.seal(root)
  const bird=joint(root),head=joint(bird,0,.702,0)
  s.oval(oak,0,.37,0,.337,.407,.31)
  s.oval(cream,0,.348,.121,.279,.307,.207)
  s.oval(coral,0,.541,0,.343,.086,.335)
  s.oval(brass,0,.515,.337,.056,.056,.019)
  for(const side of [-1,1]){
    for(let j=-1;j<=1;j++)s.oval(brass,side*.136+j*.045,.036,.065,.033,.048,.104,.18)
    for(let j=0;j<2;j++)s.oval(oak,side*(.062+j*.08),.32+j*.092,.322-j*.027,.028,.041,.013,0,0,side*.38)
  }
  s.seal(bird)
  s.oval(oak,0,0,0,.406,.328,.325)
  for(const side of [-1,1]){
    const x=side*.162
    s.rod(oak,side*.286,.233,0,.116,.317,.012,0,0,-side*.44)
    s.oval(cream,x,.014,.201,.187,.185,.119)
    s.oval(brass,x,.02,.294,.102,.112,.057)
    s.oval(ink,x,.025,.325,.071,.084,.048)
    s.oval(cream,x-.021,.065,.361,.023,.025,.018)
  }
  s.rod(brass,0,-.077,.311,.004,.142,.064,-.36)
  s.seal(head)
  const wings=[-1,1].map(side=>{
    const wing=joint(bird,.293*side,.529,0)
    for(let i=-1;i<=1;i++)s.oval(teal,side*.015,-.16,i*.104,.102,.235-i*.028,.111,.17)
    s.seal(wing)
    return wing
  })
  return (t,_,power)=>{
    bird.position.y=.975+power*(.38+.18*sin(6*t))
    head.rotation.y=.33*sin(t*.85)+power*.9*sin(t*4)
    head.rotation.z=.157*cos(t*1.54)
    wings.forEach((wing,i)=>wing.rotation.z=(i*2-1)*(.12+power*(1.34+.84*sin(t*12))))
  }
}

const secrets:Secret[]=[
  {id:'pinwheel',title:'四季风车',hint:'从起点往石门走，留意右手边的花丛。',x:10,z:163,
    action:'拨动风车',message:'四片彩纸转过一圈，春夏秋冬都来过了。',radius:.78,height:2.53,make:pinwheel},
  {id:'carp',title:'听雨锦鲤',hint:'站在石桥中央，往湖的西岸看。',x:-69,z:82,
    action:'轻敲水钵',message:'锦鲤跃出水钵，在空中游了一圈。',radius:.86,height:2.68,make:carp},
  {id:'balloon',title:'袖珍热气球',hint:'越过西边的塔群，在高架水道内侧找红白条纹。',x:-166,z:32,
    action:'放飞热气球',message:'小气球升起来了，吊篮里只坐着一阵风。',radius:.83,height:3.84,make:balloon},
  {id:'orrery',title:'掌上星轨',hint:'沿东边的溪流，找南岸两座塔之间的高地。',x:119,z:-27,
    action:'转动星盘',message:'三颗小星球追着彼此，转过了好几个年头。',radius:.74,height:2.49,make:orrery},
  {id:'owl',title:'守夜猫头鹰',hint:'绕到生命之树背后，再往正北走一段。',x:0,z:-170,
    action:'轻唤猫头鹰',message:'猫头鹰歪了歪头，拍着翅膀向你问好。',radius:.81,height:2.8,make:owl},
  ...keepsakes.map(item=>({...item,puzzle:item.id,radius:1.13,height:3.34,
    make:({bugle,mine:starMine,camera:cameraBox,stew,wind:windDial})[item.id]}))
]

function glints(root:T.Group){
  const sparks=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial(),18)
  const pose=new T.Object3D()
  sparks.boundingSphere=new T.Sphere(new T.Vector3(0,2,0),3)
  root.add(sparks)
  return (t:number,power:number,found:boolean)=>{
    sparks.count=power>.02?18:5
    sparks.material.color.set(found?0xa4ffec:0xffe475)
    for(let i=0;i<sparks.count;i++){
      const a=i*2.4+t,r=.67+power*.63
      const f=(t*.43+i*.382)%1
      const size=.047*sin(PI*f)*(i<5?1:power)
      pose.position.set(r*cos(a),.91+f*(1.98+power),r*sin(a))
      pose.scale.set(size,2.2*size,size)
      pose.rotation.y=a
      pose.updateMatrix()
      sparks.setMatrixAt(i,pose.matrix)
    }
    sparks.instanceMatrix.needsUpdate=true
  }
}

export function buildSecrets(w:World,onFind:(id:string,fresh:boolean)=>void){
  const resets:(()=>void)[]=[]
  let active:Puzzle|undefined
  const list=secrets.map(({id,title,hint,x,z,action,message,radius,height,make,puzzle})=>{
    const key='sky.secret.'+id
    const item={id,title,hint,x,z,message,puzzle,found:false}
    try{item.found=localStorage.getItem(key)==='1'}catch{/* Session only. */}
    const y=w.height(x,z)
    const root=joint(w.scene,x,y,z)
    root.name=title
    const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
    const s=new Sculpt(material)
    // A shared enamel plinth keeps the miniatures above the meadow.
    s.turned(cream,0,0,0,[[.51,-.38],[.5,.25],[.39,.33],[.33,.6],[.45,.64],[.43,.735],[0,.735]])
    s.rod(teal,0,.453,0,.395,.217,.361)
    s.rod(brass,0,.661,0,.462,.052)
    for(let i=0;i<8;i++){
      const a=PI*i/4
      s.oval(brass,.371*sin(a),.45,.371*cos(a),.043,.078,.043)
    }
    s.seal(root)
    const animate=make(root,s),sparkle=glints(root)
    w.circle(x,z,.52,y-.38,y+.75)
    w.circle(x,z,radius,y+.75,y+height)
    let age=Infinity,power=0
    resets.push(()=>{
      age=Infinity
      power=0
      item.found=false
      try{localStorage.removeItem(key)}catch{/* Session only. */}
    })
    function collect(){
      const fresh=!item.found
      if(fresh){
        item.found=true
        try{localStorage.setItem(key,'1')}catch{/* Keep progress in memory. */}
      }
      age=0
      onFind(id,fresh)
    }
    w.interact(x,y+1.5,z,5,action,()=>{
      if(puzzle){
        if(!active){
          age=Infinity
          power=0
          const round:Puzzle=new Puzzle(puzzle,title,x,y,z,()=>{if(active===round)collect()})
          active=round
        }
        return ''
      }
      collect()
      return message
    })
    w.tick((t,dt)=>{
      age+=dt
      root.visible=w.camera.position.distanceToSquared(root.position)<125**2
      if(!root.visible)return
      power=T.MathUtils.damp(power,smooth(3.3,1.45,age),6,dt)
      material.emissive.setHex(0x473523).multiplyScalar(.22+.51*w.night+.84*power)
      animate(t,dt,power,active?.id===id?active.pose:0)
      sparkle(t,power,item.found)
    })
    return item
  })
  return {list,get active(){return active},close(){active=undefined},
    reset(){active=undefined;for(const reset of resets)reset()}}
}
