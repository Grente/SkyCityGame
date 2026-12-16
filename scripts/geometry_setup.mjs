// Geometry tests use the actual model builders with no GPU. Preserve the random
// sequence consumed by the canvas texture generators, skipping only the pixels.
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import ts from 'typescript'

export const require=createRequire(import.meta.url)
export const T=require('three')
require.extensions['.ts']=(module,file)=>{
  const {outputText}=ts.transpileModule(readFileSync(file,'utf8'),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  })
  module._compile(outputText,file)
}
const ctx=new Proxy({},{
  get:(_,key)=>key==='getImageData'
    ? (_,__,width,height)=>({data:new Uint8ClampedArray(width*height*4)})
    : ()=>ctx
})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
