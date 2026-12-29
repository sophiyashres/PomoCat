import {build,context} from 'esbuild'
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises'
const options={entryPoints:['main.jsx'],bundle:true,outfile:'app.js',loader:{'.png':'dataurl','.svg':'dataurl'}}
if(process.argv.includes('--dev')){
 const server=await context(options)
 await server.serve({servedir:'.',host:'127.0.0.1',port:5173})
 console.log('http://127.0.0.1:5173')
}else{
 const {outputFiles}=await build({...options,minify:true,write:false})
 const html=await readFile('index.html','utf8')
 const songs=JSON.parse(await readFile('playlist.json','utf8'))
 const code=outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script')
 const css=(await readFile('style.css','utf8')).trim()
 const page=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
  .replace('<script defer src="app.js"></script>',()=>'<script>'+code+'</script>')

 // Stream tracks individually online. Keep the downloadable HTML self-contained.
 await mkdir('dist',{recursive:true})
 let offline=page
 for(const song of songs){
  await copyFile(song,'dist/'+song)
  const data=await readFile(song,'base64')
  offline=offline.replaceAll(song,()=> 'data:audio/mpeg;base64,'+data)
 }
 await writeFile('dist/index.html',page)
 await writeFile('PomoOffice.html',offline)
}
