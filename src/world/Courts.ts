// Shared by the terrain, the water surface and the surrounding stonework.
// Widths and depths are half extents, including the outer garden path.
export const lawn=1.14
export const courts=[
  {x:-115,z:103,rx:32,rz:34},
  {x:123,z:98,rx:32,rz:31},
  {x:46,z:140,rx:15,rz:17}
]
// Portico bearings point from the pool centre toward the back of the arcade,
// measured from +X toward +Z. Keep the open side facing the path junction.
export const pools=[
  {x:-130,z:86,r:9},
  {x:-100,z:119,r:10.5,arc:Math.PI/4},
  {x:-130,z:119,r:7,rz:10},
  {x:108,z:83,r:9.5,arc:-3*Math.PI/4},
  {x:138,z:111,r:8.5},
  {x:138,z:82,r:9,rz:6},
  {x:46,z:140,r:9.5,arc:-Math.PI/2}
]
export type Pool=typeof pools[number]
export function waterline(pool:Pool,x:number,z:number){
  const u=Math.abs(x-pool.x),v=Math.abs(z-pool.z)
  return pool.rz ? Math.max(u-pool.r,v-pool.rz) : Math.hypot(u,v)-pool.r
}
export function courtEdge(x:number,z:number){
  if(z<42||z>172||x>180||x< -174||Math.abs(x)<15)return Infinity
  let edge=Infinity
  for(const c of courts)edge=Math.min(edge,Math.max(Math.abs(x-c.x)-c.rx,Math.abs(z-c.z)-c.rz))
  return edge
}
export function poolEdge(x:number,z:number){
  let edge=Infinity
  for(const p of pools)edge=Math.min(edge,waterline(p,x,z))
  return edge
}
