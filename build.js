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
 const track=await readFile('lofi.mp3','base64')
 const code=outputFiles[0].text.replace('lofi.mp3',()=> 'data:audio/mpeg;base64,'+track).replaceAll(/<\/script/gi,'<\\/script')
 const css=(await readFile('style.css','utf8')).trim()
 await writeFile('PomoOffice.html',html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>').replace('<script defer src="app.js"></script>',()=>'<script>'+code+'</script>'))
 await mkdir('dist',{recursive:true})
 await copyFile('PomoOffice.html','dist/index.html')
}
