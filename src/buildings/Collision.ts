import type { World } from '../world/World'

const {abs, max, min, sin, cos, sqrt, hypot, atan2, PI} = Math
type Span = [number,number] | undefined

/** A rotated footprint. Evaluate its vertical extent in the same frame as Masonry.axes. */
function footprint(w:World,x:number,z:number,yaw:number,width:number,depth:number,
  bottom:number,top:number,span:(u:number,v:number,r:number)=>Span) {
  const s=sin(yaw), c=cos(yaw)
  w.volume(x,z,abs(c)*width+abs(s)*depth,abs(s)*width+abs(c)*depth,bottom,top,(px,pz,r)=>{
    const u=(px-x)*c-(pz-z)*s, v=(px-x)*s+(pz-z)*c
    const dx=max(0,abs(u)-width/2), dz=max(0,abs(v)-depth/2)
    if(dx*dx+dz*dz>r*r)return
    return span(u,v,r)
  })
}

export function blockVolume(w:World,x:number,y:number,z:number,width:number,h:number,depth:number,yaw:number,rise:number){
  if(!yaw&&!rise)return w.box(x,z,width,depth,y,y+h)
  const slope=rise/depth
  footprint(w,x,z,yaw,width,depth,y-abs(rise)/2,y+h+abs(rise)/2,(u,v,r)=>{
    if(!rise)return [y,y+h]
    const reach=sqrt(max(0,r*r-max(0,abs(u)-width/2)**2))
    return [y+max(-abs(rise)/2,v*slope-reach*abs(slope)),y+h+min(abs(rise)/2,v*slope+reach*abs(slope))]
  })
}

/** Piecewise linear, just like the visible triangles. Both curves are concave. */
export function archVolume(w:World,x:number,z:number,yaw:number,depth:number,lower:number[][],upper:number[][]){
  const peak=upper.reduce((a,b)=>a[1]>b[1]?a:b)
  function height(points:number[][],u:number) {
    if(u<=points[0][0])return points[0][1]
    for(let i=1;i<points.length;i++){
      const [x1,y1]=points[i]
      if(u>x1)continue
      const [x0,y0]=points[i-1]
      return y0+(y1-y0)*(u-x0)/(x1-x0)
    }
    return points[points.length-1][1]
  }
  footprint(w,x,z,yaw,2*upper[upper.length-1][0],depth,min(lower[0][1],lower[lower.length-1][1]),peak[1],(u,v,r)=>{
    const reach=sqrt(max(0,r*r-max(0,abs(v)-depth/2)**2))
    const a=u-reach,b=u+reach
    return [min(height(lower,a),height(lower,b)),height(upper,max(a,min(b,peak[0])))]
  })
}

/** Cross-section of a solid of revolution, including both caps. Handles recessed ceilings
 * as well as narrowing towers, ledges and finials without a stack of invisible steps. */
export function turnedVolume(w:World,x:number,z:number,y:number,profile:number[][],sides:number,phase=0){
  const n=profile.length
  const points=[[0,profile[0][1]],...profile,[0,profile[n-1][1]]]
  const size=max(...profile.map(p=>p[0]))*2
  const angle=2*PI/sides, apothem=cos(angle/2)
  const levels=profile.map(p=>p[1]+y)
  w.volume(x,z,size,size,min(...levels),max(...levels),(px,pz,r)=>{
    const dx=px-x,dz=pz-z,d=hypot(dx,dz)
    if(d>size*.5+r)return
    const a=atan2(dx,dz)-phase
    const radius=d*cos(a-Math.round(a/angle)*angle)
    const near=max(0,(radius-r)/apothem),far=(radius+r)/apothem
    let low=Infinity,high=-Infinity
    for(let i=1;i<points.length;i++){
      const [a,h]=points[i-1],[b,k]=points[i]
      if(max(a,b)<near||min(a,b)>far)continue
      if(a===b){low=min(low,h,k);high=max(high,h,k);continue}
      const t=(k-h)/(b-a)
      const u=h+(max(near,min(a,b))-a)*t
      const v=h+(min(far,max(a,b))-a)*t
      low=min(low,u,v)
      high=max(high,u,v)
    }
    if(low<=high)return [y+low,y+high]
  })
}
