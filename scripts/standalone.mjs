// Turn the built entry into a file:// distribution with no network requests.
import {readFileSync, writeFileSync} from 'node:fs'
const read=file=>readFileSync('dist/'+file,'utf8')
const mime={png:'image/png',mp3:'audio/mpeg',woff2:'font/woff2',woff:'font/woff',svg:'image/svg+xml'}
const inline=file=>'data:'+mime[file.split('.').at(-1)]+';base64,'+readFileSync('dist/'+file).toString('base64')
// Keep the Vite HTTP entry, but let double-clicks open the self-contained
// version from either the project root or the distribution directory.
const page=read('index.html')
const entry=page.replace(/<script id="local-entry">[\s\S]*?<\/script>/,'')
if(entry.includes('local-entry'))throw new Error('Standalone entry must not redirect to itself.')
let code=entry.replace(/<script type="module"[^>]+src="\/(assets\/[^"]+\.js)"><\/script>/g,(_,file)=>{
  const script=read(file).replace(/\/clouds\/bank\d+\.png/g,inline).replace('/music/sky-theme.mp3',inline)
  return '<script type="module">'+script.replace(/<\/script/gi,'<\\/script')+'</script>'
}).replace(/<link rel="stylesheet"[^>]+href="\/(assets\/[^"]+\.css)">/g,(_,file)=>{
  const css=read(file).replace(/\/assets\/[\w.-]+\.woff2?/g,inline)
  return '<style>'+css+'</style>'
}).replace('/mark.svg',inline('mark.svg'))
if(code.includes('src="/assets/')||code.includes('href="/assets/')||code.split('data:audio/mpeg;base64,').length!==2||/\/music\/[a-z-]+\.mp3/.test(code)||code.split('data:image/png;base64,').length<6){
  throw new Error('Standalone bundle is incomplete. Check Vite entry and cloud filenames.')
}
const credits=['Three','Cinzel'].map(key=>read('licenses/'+key+'.txt')).join('\n')
code=code.replace('</body>',()=>'<template id="licenses">'+credits.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')
writeFileSync('dist/sky-city.html',code)
writeFileSync('dist/index.html',page.replace('./dist/sky-city.html','./sky-city.html'))
console.log('Offline build: dist/sky-city.html ('+(Buffer.byteLength(code)/1e6).toFixed(2)+' MB)')
