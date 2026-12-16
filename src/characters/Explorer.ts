import * as T from 'three'
import { Sculpt, joint } from './Sculpt'

const silk=0xffedca, shadow=0xc8b797, crimson=0xd32939, scarlet=0xf54035, gold=0xffb740
const boot=0x462d29, navy=0x23384b, hair=0x32222b, skin=0xce845d, jade=0x23787c

// The hips carry the spine and independent leg chains. The explorer faces -Z.
export function makeExplorer(model:T.Group) {
  const clay = new Sculpt(new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide}))
  const hips=joint(model,0,.88), body=joint(hips)
  clay.turned(jade,0,0,0,[[.04,-.18],[.242,-.17],[.164,.11],[.21,.39],[.2,.45],[.071,.53],[0,.54]],.68)
  clay.turned(boot,0,0,0,[[.177,.053],[.17,.12]],.72)
  clay.bar(gold,0,.082,-.13,.076,.05,.015)
  clay.rod(skin,0,.543,0,.09,.19)
  clay.oval(skin,0,.73,-.02,.173,.193,.175)
  clay.oval(hair,0,.785,.024,.196,.194,.192)
  clay.oval(0x5d3330,0,.915,.065,.138,.105,.156)
  clay.oval(hair,0,.928,.081,.126,.098,.145)
  clay.rod(crimson,0,.908,.059,.145,.031)
  clay.rod(gold,0,.922,.06,.147,.009)
  clay.rod(gold,0,.909,.196,.007,.373,.007,0,0,1.75)
  clay.oval(jade,-.171,.88,.196,.032,.032,.021)
  clay.oval(hair,.052,.869,-.128,.156,.062,.086,-.38,-.22,.38)
  for (const s of [-1,1]) {
    clay.oval(skin,s*.164,.703,.004,.038,.052,.036)
    clay.oval(hair,s*.151,.79,-.08,.049,.12,.062,-.18,0,s*.1)
    clay.oval(hair,s*.09,.681,.126,.078,.123,.075,-.35,0,-s*.29)
    clay.oval(0x482631,s*.082,.78,.156,.053,.123,.051,-.24,0,-s*.46)
    clay.oval(navy,s*.07,.725,-.181,.016,.024,.011)
    clay.oval(silk,s*.065,.731,-.192,.004,.005,.004)
    clay.oval(gold,s*.171,.645,.004,.009,.024,.009)
  }
  clay.seal(body)

  // Pleated travelling mantle, trimmed with braid around its flaring hem.
  const cape=joint(body,0,.48,0)
  function pleats(top:number,bottom:number,colour:number,offset=0) {
    const g=new T.PlaneGeometry(1,1,44,8)
    const p=g.getAttribute('position')
    for(let i=0;i<p.count;i++){
      const a=p.getX(i)*3.4,t=top+(.5-p.getY(i))*(bottom-top)
      const fold=Math.cos(a*15)*(.004+.019*t)+offset
      p.setXYZ(i,(.20+.22*t+fold)*Math.sin(a),-.80*t+.043*t*Math.cos(4*a),
          (.132+.14*t+fold)*Math.cos(a)+.13*t)
    }
    g.computeVertexNormals()
    clay.shape(g,colour,0,0,0)
  }
  pleats(0,.22,jade)
  pleats(.22,.248,gold)
  pleats(.248,.76,silk)
  pleats(.76,.78,gold)
  pleats(.78,.86,jade)
  pleats(.86,.891,gold)
  pleats(.891,.933,navy)
  pleats(.933,.968,gold)
  pleats(.968,1,silk)
  // Embroidered compass medallion follows the angle of the mantle.
  clay.rod(navy,0,-.355,.272,.105,.014,.105,Math.PI/2-.35)
  clay.ring(gold,0,-.352,.282,.105,.012,-.35)
  clay.ring(gold,0,-.348,.289,.044,.007,-.35)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,r=i%2===0?.094:.067
    clay.bar(gold,r*Math.sin(a),-.348+r*.94*Math.cos(a),.294-r*.34*Math.cos(a),
      .014,i%2===0?.11:.036,.012,-.35,0,-a)
  }
  clay.oval(jade,0,-.342,.302,.033,.033,.018)
  clay.seal(cape)
  clay.oval(crimson,0,.532,.011,.208,.088,.177)
  clay.oval(scarlet,0,.571,.014,.183,.061,.179,.086)
  clay.oval(0xad1f2b,-.075,.554,.173,.067,.06,.062)
  clay.seal(body)

  const limbs=[-1,1].map(s=>{
    const leg=joint(hips,s*.102,0), knee=joint(leg,0,-.41)
    clay.rod(navy,0,-.204,0,.068,.42,.102)
    clay.oval(navy,0,-.41,0,.07,.074,.07)
    clay.seal(leg)
    clay.rod(navy,0,-.12,.006,.059,.24,.067)
    clay.rod(boot,0,-.25,0,.064,.322,.084)
    clay.rod(0x955438,0,-.096,0,.09,.066,.09)
    clay.rod(gold,0,-.072,0,.092,.017)
    clay.oval(boot,0,-.4,-.038,.081,.07,.139)
    clay.oval(0x241b21,0,-.44,-.038,.083,.031,.141)
    clay.seal(knee)

    const arm=joint(body,s*.207,.405), elbow=joint(arm,0,-.288)
    clay.oval(silk,0,-.108,0,.093,.198,.092)
    clay.rod(shadow,0,-.222,0,.072,.099,.079)
    clay.seal(arm)
    clay.oval(silk,0,-.05,0,.074,.105,.074)
    clay.rod(jade,0,-.165,0,.052,.17,.066)
    clay.rod(gold,0,-.245,0,.058,.032)
    clay.oval(boot,0,-.295,0,.049,.086,.049)
    clay.seal(elbow)

    // Overlapping tapered flight feathers with a gold leading edge.
    const wing=joint(body,s*.09,.326,.14)
    for(let i=0;i<12;i++){
      const f=i/11, angle=.5-1.15*f
      const length=1.91-1.25*f+.07*Math.cos(i*1.6)
      const x=.11+.36*(1-f)+Math.cos(angle)*length*.44,y=.05+Math.sin(angle)*length*.51-.22*f
      clay.oval(i%2?silk:0xfff9e0,s*x,y,.086*f,length*.58,.133,.027,0,0,s*angle)
      clay.oval(i%2?0xd5a04b:gold,s*x*.66,y*.63,.062+.086*f,length*.32,.086,.022,0,0,s*angle)
      clay.oval(i%2?jade:0x3d8d8c,s*x*.54,y*.50,.099+.086*f,length*.205,.073,.022,0,0,s*angle)
    }
    clay.seal(wing)
    const ribbon=joint(body,-.075,.545,.203)
    const g=new T.PlaneGeometry(1,1,3,18)
    const pos=g.getAttribute('position')
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i),v=.5-pos.getY(i)
      pos.setXYZ(i,u*(.126+.073*v)-.086*Math.sin(v*4),-.43*v+.06*Math.sin(v*8)+u*.083*s,
        (.76+.21*s)*v+.072*v*u*s)
    }
    g.computeVertexNormals()
    clay.shape(g,s===1?scarlet:crimson,0,0,0)
    clay.seal(ribbon)
    return {s,leg,knee,arm,elbow,wing,ribbon}
  })

  let clock=0,step=0,stride=0,sky=0,jump=0
  return (dt:number,speed:number,flying:boolean,grounded:boolean,vertical:number)=>{
    const damp=T.MathUtils.damp
    clock+=dt
    stride=damp(stride,grounded?Math.min(1,speed/4):0,13,dt)
    jump=damp(jump,!grounded&&!flying?1:0,12,dt)
    sky=damp(sky,flying?1:0,6,dt)
    step+=dt*Math.min(17,speed*2.45)
    hips.position.y=.88+.057*stride*Math.sin(step*2)-jump*.045+.008*Math.sin(clock*2.7)
    body.rotation.x=-.10*stride-.24*sky-.006*Math.cos(clock*2.7)
    body.rotation.y=.098*Math.sin(step)*stride
    cape.rotation.x=-.36*stride-.42*sky+.07*Math.sin(clock*3)-.11
    for (const {s,leg,knee,arm,elbow,wing,ribbon} of limbs) {
      const phase=step+(s>0?Math.PI:0)
      const swing=Math.sin(phase)*stride
      leg.rotation.x=.68*swing+.11*stride+.19*jump*s-.19*sky+.076*sky*Math.sin(clock*2+s)
      knee.rotation.x=-.06-.84*Math.max(0,Math.cos(phase))*stride-.47*jump-.28*sky
      arm.rotation.x=-.65*swing+.26*jump-.24*sky
      arm.rotation.z=s*(.145+.89*sky+.77*jump+.024*Math.sin(clock*3))
      elbow.rotation.x=.16+.54*stride+.07*sky
      wing.visible=sky>.018
      wing.scale.setScalar(sky)
      wing.rotation.y=s*(.32+1.13*(1-sky)+.18*Math.sin(clock*2.8))
      wing.rotation.z=s*(.10*Math.sin(clock*2.8)+.22*Math.tanh(vertical*.1))
      ribbon.rotation.x=.17-.38*stride-.59*sky+.107*Math.sin(4*clock+s)
      ribbon.rotation.y=-.67-.16*s-.07*stride+.18*Math.cos(clock*3+.51*s)
      ribbon.rotation.z=-.39+.17*s+.19*Math.sin(clock*3+s)
    }
  }
}
