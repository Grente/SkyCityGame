import * as T from 'three'
import {joint,Sculpt} from '../characters/Sculpt'

type Pose=(time:number,dt:number,power:number,stage:number)=>void
type Point=[number,number,number]
const {PI,sin,cos}=Math,half=PI/2
const brass=0xd18a36,gold=0xffc959,glint=0xffeca0,ink=0x142535,oak=0x793828
const green=0x208684,cream=0xfff3d9,coral=0xe55238,slate=0x366576

function pipe(s:Sculpt,c:number,radius:number,path:Point[]){
  const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
  s.shape(new T.TubeGeometry(curve,path.length*3,radius,8),c,0,0,0)
}

// The horn is mounted on two narrow feet. The white dove grips the first
// valve, unfolds its primaries and springs upward when the tune resolves.
export function bugle(root:T.Group,s:Sculpt):Pose{
  for(const x of [-.225,.18]){
    s.rod(brass,x,.932,0,.052,.4,.03)
    s.rod(gold,x,.803,0,.097,.116,.052)
  }
  s.seal(root)
  root.rotation.y=-.43
  const horn=joint(root,0,1.13)
  horn.rotation.z=.105
  pipe(s,gold,.046,[
    [-.83,.36,0],[-.46,.36,0],[.22,.36,0],[.33,.31,0],[.37,.2,0],
    [.34,.08,0],[.24,0,0],[-.43,0,0],[-.55,.023,0],[-.611,.12,0],
    [-.566,.222,0],[-.448,.252,0],[.17,.252,.075],[.44,.252,.075]
  ])
  s.rod(brass,-.789,.36,0,.075,.13,.037,0,0,-half)
  s.rod(glint,-.86,.36,0,.083,.032,.083,0,0,-half)
  const bell=(c:number,profile:[number,number][])=>{
    s.shape(new T.LatheGeometry(profile.map(([r,x])=>new T.Vector2(r,x)),24),c,0,.252,.075,0,0,-half)
  }
  bell(gold,[[.05,.15],[.073,.36],[.113,.527],[.18,.666],[.292,.787],[.362,.83]])
  bell(brass,[[.36,.83],[.277,.784],[.16,.67],[.086,.54],[.057,.39]])
  s.rod(ink,.565,.252,.075,.09,.02,.104,0,0,-half)
  s.ring(glint,.83,.252,.075,.358,.025,0,half)
  s.ring(brass,.442,.252,.075,.096,.024,0,half)
  for(const x of [-.275,-.106,.063]){
    s.rod(brass,x,.22,.031,.065,.617)
    s.rod(glint,x,.366,.031,.073,.146)
    s.rod(ink,x,.546,.031,.026,.07)
    s.rod(gold,x,.589,.031,.073,.042)
    s.rod(cream,x,.61,.031,.056,.016)
  }
  s.seal(horn)

  const bird=joint(root,-.173,1.715,.035)
  bird.rotation.y=1.1
  for(const sign of [-1,1]){
    s.rod(coral,.063*sign,.081,.028,.015,.135)
    s.oval(coral,.063*sign,.015,.069,.038,.018,.075)
  }
  for(let k=-2;k<=2;k++)s.oval(0xe1ecf8,.043*k,.235,-.335,.056,.034,.187,.186,-k*.117)
  s.oval(cream,0,.224,-.019,.178,.178,.303,-.25)
  s.oval(0xffffff,0,.304,.129,.154,.19,.149)
  s.seal(bird)
  const head=joint(bird,0,.385,.128)
  s.oval(0xffffff,0,.067,.043,.128,.14,.136)
  s.rod(0xf79631,0,.048,.202,.051,.136,.007,half)
  for(const sign of [-1,1]){
    s.oval(ink,sign*.106,.083,.118,.027,.028,.024)
    s.oval(0xffffff,sign*.124,.093,.129,.008,.008,.009,0,0,0,6)
  }
  s.seal(head)
  const wings=[-1,1].map(sign=>{
    const wing=joint(bird,.125*sign,.265,.104)
    s.oval(0xf4f9ff,.168*sign,.005,-.123,.213,.068,.15)
    for(let i=0;i<6;i++){
      const span=.427-.026*i
      s.oval(i%2?0xd3dfed:0xfffdf2,span*sign,-.009,-.044-i*.052,.209-.011*i,.031,.058,0,sign*i*.103,0,8)
    }
    s.seal(wing)
    return wing
  })
  let attention=0
  return (t,dt,power,stage)=>{
    attention=T.MathUtils.damp(attention,stage/3,8,dt)
    bird.position.y=1.715+power*(.605-.049*sin(t*13))
    head.rotation.x=.11*sin(t*3.6)-.34*attention-.23*power
    head.rotation.y=.42*sin(t*1.82)-attention*.58
    const opening=Math.max(power,.69*attention)
    for(const [i,wing] of wings.entries()){
      const side=i*2-1
      wing.rotation.set(0,side*1.015*(1-opening),side*(-.09+opening*(.443+.614*sin(t*13))),'ZXY')
    }
  }
}

// The pleats are concentric square frames. Only their depth stretches as
// the front standard travels along the two brass rails.
export function cameraBox(root:T.Group,s:Sculpt):Pose{
  root.rotation.y=-.28
  for(let i=0;i<3;i++){
    const a=i*2*PI/3,x=.42*sin(a),z=.42*cos(a)
    pipe(s,oak,.058,[[x,.753,z],[x*.53,1.006,z*.53],[x*.1,1.257,z*.1]])
    s.rod(gold,x,.787,z,.068,.108)
  }
  s.rod(brass,0,1.26,0,.2,.112)
  s.bar(oak,0,1.335,.047,1.09,.096,1.04)
  for(const side of [-1,1])s.rod(gold,.398*side,1.416,.096,.034,.953,.034,half)
  s.bar(oak,0,1.822,-.245,1.097,.966,.39)
  s.bar(ink,0,1.822,-.45,.941,.799,.042)
  s.bar(brass,0,1.822,-.049,1.116,.985,.035)
  s.bar(ink,0,1.822,-.017,1.031,.878,.041)
  pipe(s,oak,.038,[[-.231,2.29,-.224],[-.2,2.431,-.224],[.2,2.431,-.224],[.231,2.29,-.224]])
  for(const side of [-1,1]){
    s.rod(gold,.215*side,2.313,-.224,.069,.058)
    s.rod(gold,.565*side,1.491,-.28,.115,.093,.115,0,0,half)
    s.rod(ink,.613*side,1.491,-.28,.069,.021,.069,0,0,half)
  }
  s.rod(brass,.416,2.336,-.16,.069,.082)
  s.rod(coral,.416,2.389,-.16,.06,.058)
  // Polished reflector and its bulb.
  s.rod(brass,-.43,2.43,-.18,.036,.25)
  s.rod(slate,-.43,2.545,-.14,.115,.21,.245,half)
  s.rod(cream,-.43,2.545,-.029,.232,.026,.246,half)
  s.ring(gold,-.43,2.545,-.014,.242,.015)
  s.oval(glint,-.43,2.545,.014,.085,.085,.081)
  s.seal(root)
  const folds=joint(root,0,1.822),lens=joint(root,0,1.822)
  for(let k=0;k<6;k++){
    const r=.916-k*.036
    s.bar(0x291e2b,0,0,.078+.167*k,r-.035,r-.112,.177)
    s.bar(0x58373a,0,0,.077+.167*k,r,r-.078,.064)
  }
  s.seal(folds)
  s.bar(oak,0,0,0,.842,.811,.112)
  s.bar(brass,0,0,.065,.759,.732,.037)
  for(const x of [-.323,.323])for(const y of [-.308,.308])s.rod(glint,x,y,.087,.024,.012,.024,half)
  s.rod(ink,0,0,.175,.319,.203,.25,half)
  s.ring(gold,0,0,.137,.29,.026)
  s.ring(brass,0,0,.266,.249,.036)
  s.ring(glint,0,0,.293,.232,.01)
  s.oval(0x102c44,0,0,.277,.214,.214,.069)
  s.oval(green,-.036,.038,.296,.145,.147,.052)
  s.oval(0xc9faff,-.087,.104,.337,.05,.034,.012,0,0,.62)
  s.seal(lens)
  const shine=new Sculpt(new T.MeshBasicMaterial({vertexColors:true})),flash=joint(root,-.43,2.545,.104)
  for(let i=0;i<4;i++){
    const r=i%2?.247:.417
    shine.shape(new T.OctahedronGeometry(1).scale(.057,r,.055),i%2?glint:0xffffff,0,0,0,0,0,i*PI/4)
  }
  shine.seal(flash).castShadow=false
  let progress=0,light=0,lit=false
  return (t,dt,power,stage)=>{
    progress=T.MathUtils.damp(progress,stage/3,7,dt)
    folds.scale.z=lens.position.z=.257+.194*progress+.054*power
    if(power>.12&&!lit){light=1;lit=true}
    if(power<.05)lit=false
    flash.visible=light>.02
    flash.scale.setScalar(light)
    flash.rotation.z=.21*sin(t*4)
    light*=Math.exp(-dt*5.5)
  }
}

export function stew(root:T.Group,s:Sculpt):Pose{
  // Small enamel brazier and the riveted handles of a ship's stockpot.
  s.rod(ink,0,.82,0,.405,.189,.462)
  s.ring(brass,0,.908,0,.452,.029,half)
  for(let i=0;i<4;i++){
    const a=(i+.5)*half
    s.rod(slate,.402*sin(a),1.113,.402*cos(a),.052,.423)
  }
  s.turned(green,0,1.206,0,[[0,0],[.367,0],[.488,.099],[.542,.265],[.546,.626],[.567,.688],[.494,.688],[.45,.385]])
  for(const y of [1.464,1.781])s.ring(cream,0,y,0,.547,.014,half)
  s.ring(brass,0,1.886,0,.56,.035,half)
  for(const side of [-1,1]){
    pipe(s,brass,.037,[[side*.505,1.57,0],[side*.676,1.604,0],[side*.773,1.762,0],[side*.5,1.758,0]])
    s.rod(coral,side*.682,1.767,0,.057,.221,.057,0,0,half)
  }
  s.rod(0xe77324,0,1.787,0,.495,.043)
  for(let i=0;i<9;i++){
    const x=.313*sin(2.4*i),z=.321*cos(2.4*i)
    s.bar([0xffd389,coral,0x8cbd36][i%3],x,1.824,z,.125,.096,.131,.28,i,.125)
  }
  s.oval(0x64a02c,0,1.828,0,.127,.037,.064,0,-.67)
  s.seal(root)
  const lid=joint(root,0,1.924,-.553)
  s.turned(coral,0,0,.553,[[0,-.018],[.59,-.018],[.574,.039],[.49,.121],[.299,.184],[.121,.203],[0,.203]])
  s.ring(cream,0,.102,.553,.508,.014,half)
  s.rod(brass,0,.238,.553,.07,.128)
  s.oval(oak,0,.295,.553,.135,.075,.135)
  s.seal(lid)
  const flame=joint(root,0,.899),fire=new Sculpt(new T.MeshBasicMaterial({vertexColors:true}))
  for(let i=0;i<10;i++){
    const x=.306*sin(i*PI/5),z=.306*cos(i*PI/5)
    fire.oval(0xff681f,x,.115,z,.113,.129,.113,0,0,sin(i)*.25,7)
    fire.oval(glint,x*1.21,.088,z*1.21,.071,.105,.071,0,0,cos(i)*.4,7)
  }
  fire.seal(flame).castShadow=false
  const steam=new Sculpt(new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.48,depthWrite:false}))
  const wisps=[-1,1].map(side=>{
    const vapor=joint(root,.215*side,2.066,.137)
    pipe(steam,0xfffbe6,.021,[[0,0,0],[.041,.151,0],[-.054,.312,.044],[.042,.524,.003],[-.01,.714,.062]])
    steam.seal(vapor).castShadow=false
    return vapor
  })
  let heat=0
  return (t,dt,power,stage)=>{
    heat=T.MathUtils.damp(heat,Math.max(power,stage/3),6,dt)
    lid.rotation.x=-.016-.035*heat*(1+sin(19*t))-.995*power
    flame.scale.y=.339+.719*heat+.098*sin(t*15)
    flame.rotation.y=t*.75
    for(const [i,vapor] of wisps.entries()){
      vapor.position.y=2.063-.26*power
      vapor.rotation.y=t*(i?2:-2)
      vapor.rotation.z=.11*sin(3*t+i)
      vapor.scale.y=.21+.864*heat+.117*sin(t*4+i*3)
    }
  }
}
