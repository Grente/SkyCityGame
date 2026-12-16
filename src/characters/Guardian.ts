import * as T from 'three'
import {random,smooth,type World} from '../world/World'
import {contactShadow,joint,Sculpt} from './Sculpt'
import {Botany} from './Botany'

const {cos,sin,PI}=Math
const shell=0x96704b, edge=0xb18a55, rim=0x6c482f, jointMetal=0x392f2a
const gold=0xe9b260, patina=0x527564, dark=0x1f2830

// A field anchored in the articulated part's coordinates avoids seams and sliding
// during the bow. Exposed bronze is broken up by darker pits and verdigris.
function castBronze(){
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.17,roughness:.82})
  mat.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 casting;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      casting=position;`)
    s.fragmentShader=`
      varying vec3 casting;
      float grain(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float fleck(vec2 p){
        vec2 a=floor(p), b=fract(p); b=b*b*(3.-2.*b);
        return mix(mix(grain(a),grain(a+vec2(1.,0.)),b.x),mix(grain(a+vec2(0.,1.)),grain(a+1.),b.x),b.y);
      }
    `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=casting.xy+casting.z*vec2(.67,-.48);
      float f=.50*fleck(p*4.)+.24*fleck(p*15.)+.17*fleck(p*61.)+.09*fleck(p*187.);
      float rain=fleck(p*vec2(59.,3.7));
      diffuseColor.rgb*=.62+.64*f+.09*rain+.16*grain(floor(234.*p));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.148,.119),.64*smoothstep(.605,.77,f));
      diffuseColor.rgb*=.63+.37*smoothstep(.18,.29,f);
    `)
  }
  return mat
}

// Loft a sleeve along a curved centre line. Rounded rolled edges reveal small
// areas of the joint below rather than leaving gaps when seen from the side.
function sleeve(b:Sculpt,s:number,ys:number[],rs:number[],xs:number[],zs:number[],depth:number){
  const n=ys.length-1
  for(let i=0;i<n;i++){
    const x=s*xs[i],dx=s*xs[i+1]-x,y=ys[i],dy=ys[i+1]-y,z=zs[i],dz=zs[i+1]-z
    const r=rs[i],r1=rs[i+1]
    const profile=(data:number[][],color:number)=>{
      const g=new T.LatheGeometry(data.map(([k,width])=>new T.Vector2(width*(r+(r1-r)*k),k*dy)),22)
      const p=g.getAttribute('position')
      for(let j=0;j<p.count;j++){
        const t=p.getY(j)/dy
        p.setXYZ(j,p.getX(j)+t*dx,p.getY(j),p.getZ(j)*depth+t*dz)
      }
      g.computeVertexNormals()
      b.shape(g,color,x,y,z)
    }
    profile([[-.02,.85],[.005,.93],[.046,.992],[.22,1.01],[.85,1.012],[.953,1],[.99,.955],[1.012,.83],[1.03,0]],i%3===1?0x87664a:shell)
    profile([[-.05,.82],[.024,.94],[.05,.98]],jointMetal)
    profile([[.051,.99],[.072,1.006],[.115,1]],i===0||i===n-1?edge:rim)
    for(const direction of [-1,1]){
      b.oval(rim,x+dx*.24+direction*r*.92,y+.24*dy,z+.24*dz+r*.35,.035,.034,.035,0,0,0,6)
    }
  }
}

export function buildGuardian(w:World){
  const root=joint(w.scene,9,w.height(9,23),23)
  root.name='Garden keeper · Bronze & anemone'
  root.rotation.y=-1.13
  const {x,y,z}=root.position
  const b=new Sculpt(castBronze(),.19)
  const leaves=new Botany()
  const light=new T.MeshStandardMaterial({vertexColors:true,emissive:0xffa738,emissiveIntensity:.8})
  const gems=new Sculpt(light)
  const ground=contactShadow()
  ground.position.set(0,.023,.07)
  ground.scale.set(4.3,1,2.5)
  ground.material.opacity=.44
  root.add(ground)
  w.circle(x,z,1.05,y,y+5.52)
  const rng=random(6711)

  // Flared split toe plates and bowed greaves leave the knees free.
  for(const s of [-1,1]){
    const fx=.51*s,fz=.10*s
    const shadow=ground.clone()
    shadow.position.set(fx,.032,fz+.08)
    shadow.scale.set(1.43,1,2.05)
    root.add(shadow)
    b.turned(jointMetal,fx,0,fz+.09,[[.24,.012],[.323,.025],[.33,.10],[.27,.17]],1.58)
    b.turned(shell,fx,0,fz+.098,[[.33,.1],[.345,.15],[.336,.24],[.29,.31],[.22,.39],[0,.424]],1.54)
    for(let i=-1;i<=1;i++)b.oval(edge,fx+.153*i,.165,fz+.416-.044*Math.abs(i),.115,.125,.225,0,i*.18,0,10)
    b.rod(jointMetal,fx,.4,fz,.175,.26)
    sleeve(b,s,[.40,.62,.94,1.19],[.198,.23,.294,.265],[.51,.53,.575,.54],[fz,fz*.87,.092+fz*.46,.1+fz*.45],1.11)
    b.oval(jointMetal,s*.54,1.245,.09+fz*.45,.228,.25,.25)
    b.rod(patina,s*.55,1.245,.09+fz*.45,.163,.525,.163,0,0,PI/2)
    b.oval(rim,s*.54,1.25,.257+fz*.45,.224,.222,.104)
    sleeve(b,s,[1.31,1.65,1.975,2.205],[.265,.34,.337,.287],[.54,.53,.464,.413],[.096+fz*.45,.054,0,-.03],1.08)
    b.oval(jointMetal,.42*s,2.235,0,.237,.24,.241)
    leaves.cushion(fx,.285,fz+.217,.17,7)
    for(let j=0;j<14;j++){
      const a=rng()*2*PI,d=.45+rng()*1.56
      const px=fx+d*cos(a),pz=fz+d*sin(a)
      leaves.cushion(px,.02,pz,.13+rng()*.24,6)
      if(j%2)leaves.bloom(px,.17,pz,.055+rng()*.056,rng()*.9)
    }
  }
  b.turned(rim,0,0,0,[[.05,2.08],[.49,2.152],[.63,2.234],[.65,2.33],[.47,2.51],[0,2.57]],.71)
  b.rod(jointMetal,0,2.53,0,.33,.37,.38)
  for(let i=0;i<3;i++)b.rod(i===2?patina:edge,0,2.446+.095*i,0,.395+i*.038,.055)
  b.seal(root)
  leaves.seal(root)
  const torso=joint(root,0,2.575,0)
  const head=joint(torso,0,1.993,.112)

  // Overlapping bell-shaped chest shells with a hammered seam and a sprig inlay.
  b.turned(shell,0,0,0,[[.05,-.01],[.49,.036],[.68,.15],[.866,.39],[.94,.63],[.955,.773],[.92,.833],[0,.833]],.785,44)
  b.turned(jointMetal,0,0,0,[[.91,.77],[.956,.779],[.98,.87]],.8,44)
  b.turned(edge,0,0,0,[[.953,.79],[.99,.835],[1.006,.887]],.799,44)
  b.turned(0x987453,0,0,0,[[1,.867],[1.053,1.061],[1.059,1.19],[1.021,1.36],[.911,1.527],[.713,1.652],[.403,1.751],[.12,1.787],[.005,1.788]],.8,44)
  for(let i=0;i<22;i++){
    const a=i*PI/11
    b.oval(rim,sin(a)*1.01,.915,cos(a)*.81,.029,.029,.029,0,0,0,6)
  }
  for(const s of [-1,1]){
    b.oval(patina,.71*s,.634,.498,.142,.37,.106,-.27,s*.625,-s*.34)
    b.oval(edge,.71*s,.634,.542,.092,.264,.076,-.27,s*.625,-s*.34)
    b.oval(gold,s*.089,1.14,.86,.044,.119,.022,0,0,-s*.76)
    b.oval(gold,s*.07,1.258,.84,.03,.084,.018,0,0,-s*.66)
  }
  b.rod(gold,0,1.18,.859,.013,.323,.013,-.12)
  b.oval(patina,0,1.364,.82,.047,.086,.027,.3)
  b.turned(jointMetal,0,0,.068,[[.311,1.704],[.24,1.781],[.136,1.87],[.148,2.146],[0,2.16]],1)
  for(let i=0;i<3;i++)b.rod(i===2?patina:rim,0,1.79+i*.09,.075,.195-i*.018,.035)
  leaves.cushion(-.75,1.55,.098,.399)
  leaves.cushion(.66,1.6,-.2,.385)
  leaves.cushion(.103,1.718,-.37,.32)
  leaves.vine(-.665,1.556,.452,.66,.16)
  leaves.vine(.78,1.51,.38,.444,-.05)
  b.seal(torso)
  leaves.seal(torso)

  // A continuous inset glass visor below a rain hood, with two warm lights.
  b.turned(rim,0,0,0,[[.01,-.025],[.278,.005],[.402,.102],[.438,.276],[.42,.531],[.19,.646],[0,.653]],.92,32)
  b.oval(dark,0,.308,.183,.444,.266,.347,0,0,0,36)
  b.turned(0x907655,0,0,0,[[.48,.412],[.463,.535],[.382,.682],[.265,.738],[.135,.776],[0,.78]],1.136,36)
  b.turned(edge,0,0,0,[[.43,.399],[.502,.411],[.493,.444],[.467,.459]],1.142,36)
  b.turned(shell,0,0,0,[[.245,-.015],[.392,.04],[.424,.123],[.367,.153]],1.218,32)
  for(const s of [-1,1]){
    b.rod(jointMetal,.421*s,.302,0,.16,.115,.163,0,0,PI/2)
    b.rod(edge,.486*s,.302,0,.108,.037,.108,0,0,PI/2)
    b.rod(patina,.51*s,.302,0,.068,.014,.068,0,0,PI/2)
    gems.oval(0xffe4a6,s*.149,.284,.51,.042,.085,.026,0,s*.3)
  }
  leaves.cushion(.136,.74,-.007,.223)
  leaves.bloom(.21,.882,.10,.081,.98)
  leaves.bloom(.095,.90,.074,.067,.71)
  b.seal(head)
  leaves.seal(head)
  gems.seal(head)

  const arms=[-1,1].map(s=>{
    const shoulder=joint(torso,1.098*s,1.342,0)
    const elbow=joint(shoulder,.35*s,-1.427,.04)
    const palm=joint(elbow,-.015*s,-1.375,.046)
    b.oval(jointMetal,0,0,0,.303,.297,.315)
    b.rod(rim,.08*s,0,0,.209,.552,.209,0,0,PI/2)
    b.oval(shell,.121*s,.078,0,.408,.355,.412)
    b.rod(patina,.475*s,.03,0,.166,.107,.134,0,0,PI/2)
    b.ring(edge,.525*s,.033,0,.11,.019,0,PI/2)
    sleeve(b,s,[-1.366,-1.006,-.61,-.158],[.297,.319,.303,.236],[.35,.319,.232,.1],[.04,.008,0,0],1.045)
    leaves.cushion(.14*s,.338,0,.36)
    leaves.cushion(.269*s,.265,.192,.215)
    leaves.vine(s*.28,.294,.277,.61,.094*s)
    if(s===1){
      leaves.vine(.14,.31,.301,.81,.12)
      leaves.bloom(.215,.558,.073,.091,.74)
    }
    b.seal(shoulder);leaves.seal(shoulder)
    b.oval(jointMetal,0,0,0,.265,.269,.28)
    b.rod(edge,0,0,0,.154,.596,.154,0,0,PI/2)
    sleeve(b,s,[-1.325,-1.087,-.821,-.436,-.079],[.174,.22,.274,.326,.29],[-.015,.047,.083,.061,0],[.046,.032,.02,.016,0],1.07)
    for(let i=0;i<2;i++)b.rod(i?patina:edge,.027*s,-1.169+i*.054,.037,.217,.031)
    b.oval(jointMetal,-.015*s,-1.361,.04,.16,.168,.16)
    b.seal(elbow)
    b.oval(shell,0,-.171,0,.26,.239,.14)
    b.oval(rim,0,-.19,.095,.17,.148,.063)
    for(let j=0;j<4;j++){
      const d=(j-1.5)*.119,len=.212-.039*Math.abs(d/.18)
      b.oval(jointMetal,d,-.344,0,.062,.078,.064)
      b.rod(edge,d,-.39-len*.42,.008,.059,len,.051,-.12)
      b.oval(rim,d,-.392-len,.024,.055,.066,.055)
      b.oval(shell,d,-.45-len,.063,.055,.118,.053,-.453)
    }
    b.oval(edge,-s*.245,-.209,.098,.075,.161,.075,-.41,0,-s*.77)
    b.oval(shell,-s*.298,-.328,.166,.063,.101,.076,-.42,0,s*.24)
    b.seal(palm)
    return {s,shoulder,elbow,palm}
  })
  const blossom=joint(arms[0].palm,0,-.34,.16)
  leaves.posy()
  leaves.seal(blossom)
  // The hand travels well beyond the resting silhouette. Move the collision
  // capsules with the joints and hold a pose if the visitor blocks the gesture.
  const bones=arms.flatMap(({shoulder,elbow,palm})=>[
    {a:shoulder,b:elbow,tip:new T.Vector3(),r:.4},
    {a:elbow,b:palm,tip:new T.Vector3(),r:.33},
    {a:palm,b:palm,tip:new T.Vector3(0,-.65,.06),r:.31}
  ])
  bones.push({a:blossom,b:blossom,tip:new T.Vector3(.06,.50,.16),r:.245})
  const lines=bones.map(()=>new T.Line3())
  const handPoint=new T.Vector3(),visitor=new T.Vector3()
  function updateBones(){
    root.updateWorldMatrix(true,true)
    for(let i=0;i<lines.length;i++){
      const bone=bones[i]
      lines[i].start.setFromMatrixPosition(bone.a.matrixWorld)
      lines[i].end.copy(bone.tip).applyMatrix4(bone.b.matrixWorld)
    }
  }
  function touches(p:T.Vector3,r:number){
    if(Math.abs(p.x-x)>5+r||Math.abs(p.z-z)>5+r||Math.abs(p.y-y-2.6)>3+r)return false
    for(let i=0;i<lines.length;i++){
      lines[i].closestPointToPoint(p,true,handPoint)
      if(p.distanceToSquared(handPoint)<(r+bones[i].r)**2)return true
    }
    return false
  }
  updateBones()
  w.collider.moving(touches)
  const joints=[torso,head,blossom,...arms.flatMap(a=>[a.shoulder,a.elbow,a.palm])]
  const previous=joints.map(j=>j.rotation.clone())
  let age=Infinity,bow=0,reach=0
  const offer=()=>{
    age=0
    return '守望者俯下身，把一朵白花递到你面前。'
  }
  w.interact(x,y+2.45,z,10.2,'接过守望者的花',offer)
  w.tick((time,dt)=>{
    age+=dt
    const dx=w.player.x-x,dz=w.player.z-z
    const attention=smooth(20,5,Math.hypot(dx,dz,w.player.y-y))
    const a=Math.atan2(dx,dz)-root.rotation.y
    const gaze=T.MathUtils.clamp(Math.atan2(sin(a),cos(a)),-.78,.78)
    const target=smooth(0,2.55,age)*(1-smooth(7,10,age))
    const lastReach=reach,lastBow=bow
    reach+=T.MathUtils.clamp(target-reach,-.75*dt,.75*dt)
    for(let i=0;i<joints.length;i++)previous[i].copy(joints[i].rotation)
    bow=T.MathUtils.damp(bow,attention,1.85,dt)
    head.rotation.y=T.MathUtils.damp(head.rotation.y,bow*gaze+.038*sin(time*.36),1.38,dt)
    head.rotation.x=.118+.21*bow+.154*reach
    head.rotation.z=-.095+.11*reach+.03*sin(time*.53)
    torso.rotation.x=.048+.049*bow+.091*reach+.008*sin(time*1.31)
    light.emissiveIntensity=.31+.78*bow+1.24*reach+.18*sin(time*1.9)
    for(const {s,shoulder,elbow,palm} of arms){
      const f=s<0?reach:0
      shoulder.rotation.set(-.038-.34*f-.013*sin(time+s),-.14*s*f,s*(.126+.054*reach))
      elbow.rotation.set(-.142-1.334*f,-s*.23*f,-s*(.165+.28*f),'ZYX')
      palm.rotation.x=-.15-.32*f
    }
    blossom.rotation.x=reach*1.75+.38
    updateBones()
    if(Math.abs(dx)<5&&Math.abs(dz)<5){
      for(let i=0;i<4;i++){
        visitor.copy(w.player).y+=.36+.39*i
        if(!touches(visitor,.36))continue
        for(let j=0;j<joints.length;j++)joints[j].rotation.copy(previous[j])
        reach=lastReach
        bow=lastBow
        age-=dt
        updateBones()
        break
      }
    }
  })
  return {offer,reset(){age=Infinity;reach=0}}
}
