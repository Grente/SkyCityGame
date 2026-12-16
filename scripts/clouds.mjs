// Precompute density and single-scattering for a small set of cumulus impostors.
// Built with Node only. The RGB channel stores the sun/sky mixing coefficient.
import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
const W=640,H=320,D=88,N=128
let seed=97561
const rnd=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
const noise=Float32Array.from({length:N*N*N},()=>rnd()-.5)
const clamp=x=>Math.max(0,Math.min(x,1))
const lerp=(a,b,k)=>a+(b-a)*k
function n(x,y,z) {
 let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z)
 let u=x-a,v=y-b,t=z-c
 u=u*u*(3-2*u); v=v*v*(3-2*v);t=t*t*(3-2*t)
 const i=a&127,j=(a+1)&127,k=(b&127)<<7,l=((b+1)&127)<<7,r=(c&127)<<14,s=((c+1)&127)<<14
 return lerp(lerp(lerp(noise[r+k+i],noise[r+k+j],u),lerp(noise[r+l+i],noise[r+l+j],u),v),
 lerp(lerp(noise[s+k+i],noise[s+k+j],u),lerp(noise[s+l+i],noise[s+l+j],u),v),t)
}
function make(id){
 let lobes=[]
 const cx=(rnd()-.5)*.4
 for(let i=0;i<23;i++){
  const x=i?rnd()*1.64-.82:cx
  const scale=1-Math.min(1,Math.abs(x-cx))
  const r=i?.05+.15*rnd()+scale*.05:.317
  const y=i?.22-r*.38-rnd()*scale*.19: -.05
  lobes.push([x,y,(rnd()-.5)*.22,r])
 }
 const vol=new Float32Array(W*H*D)
 for(let z=0;z<D;z++)for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W*2-1,v=(y/H-.5),w=(z/D-.5)*1.2
  let d=-10
  for(let i=0;i<lobes.length;i++){
   const [a,b,c,r]=lobes[i]
   d=Math.max(d,r-Math.sqrt((a-u)**2+(b-v)**2+(c-w)**2))
  }
  d=Math.min(d,.32-v,(1-Math.abs(u))*.6)
  if(d<-.13)continue
  const f=7*u+id*51,g=v*7,h=w*7
  d+=.185*n(f,g,h)+.093*n(2*f,2*g,2*h)+.046*n(4*f,4*g,4*h)+.021*n(8*f,8*g,8*h)+.011*n(f*16,g*16,h*16)+.006*n(f*32,g*32,h*32)
  vol[(z*H+y)*W+x]=clamp(d*13+.1)
 }
 const pixels=Buffer.alloc((4*W+1)*H)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let light=0, T=1
  for(let z=0;z<D&&T>.003;z++){
   const density=vol[(z*H+y)*W+x]
   if(!density) continue
   let od=0
   for(let k=1;k<35;k++){
    const a=x-k*3,b=y-k*4,c=z-Math.floor(.42*k)
    if(a<0||b<0||c<0)break
    od+=vol[(c*H+b)*W+a]
    if(od>12)break
   }
   const alpha=1-Math.exp(-density*.44)
   light+=T*alpha*clamp(.19+.85*Math.exp(-od*.32)+.46*(.5-y/H))
   T*=1-alpha
  }
  const p=y*(W*4+1)+x*4+1
  pixels[p]=pixels[p+1]=pixels[p+2]=Math.round(255*clamp(light/Math.max(.001,1-T)))
  pixels[p+3]=Math.round(255*(1-T)*clamp(Math.min(x,W-1-x,y,H-1-y)/36))
 }
 const word=(v)=>{let b=Buffer.alloc(4);b.writeUInt32BE(v>>>0);return b}
 function chunk(type,data){
  const bytes=Buffer.concat([Buffer.from(type),data])
  let crc=-1
  for(const v of bytes){crc^=v;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  return Buffer.concat([word(data.length),bytes,word(~crc)])
 }
 const header=Buffer.concat([word(W),word(H),Buffer.from([8,6,0,0,0])])
 writeFileSync('public/clouds/bank'+id+'.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]))
 console.log('Cloud',id)
}
mkdirSync('public/clouds',{recursive:true})
for(let i=0;i<5;i++)make(i)
