export function drawRoom(room,onBreak,raining){

const ctx=room.getContext('2d'),ink='#15192a',gold='#ffcf78',light='#fff5bf'
ctx.clearRect(0,0,room.width,room.height)
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function line(x,y,X,Y,c,w=1){
 let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
 for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)
}
function box(x,y,a,b,h,top='#ed9955',left='#995036',right='#683447'){
 for(let i=0;i<a+b;i++){
 let u=Math.min(i,a),v=Math.max(0,i-b),t=Math.round(y+i/2-u),d=Math.round(y+i/2-v)
 rect(x+i,t,1,d-t+h,ink)
 rect(x+i,t+1,1,d-t,top)
 if(i&&i<a+b-1)rect(x+i,d+1,1,h-2,i<b?left:right)
 }
}
for(let i=1;i<37;i++){
 let x=i*71%255,y=i*47%217
 rect(x,y,1,1,gold)
 if(i%5==0){rect(x-2,y,5,1,light);rect(x,y-2,1,5,light)}
}
box(8,158,120,120,10,'#723e39','#422539','#301f31')
for(let i=0;i<120;i++){
 let y=60-Math.floor(i/2)
 rect(8+i,y,1,99,ink);rect(247-i,y,1,99,ink)
 if(i>3){
 rect(8+i,y+3,1,91,'#315361');rect(247-i,y+3,1,91,'#518179')
 rect(8+i,y,1,3,'#507383');rect(247-i,y,1,3,'#80ac92')
 }
}
for(let i=0;i<120;i+=10){
 box(8+i,158-i/2,10,120,2,['#b9663d','#a05339','#bf7045'][i/10%3])
 for(let j=0;j<5;j++){
 let x=16+i+(i*7+j*33)%100,y=158-i/2+(x-8-i)/2-3
 line(x,y,x+7,y+3,'#db8951')
 }
}
function wall(x,y,w,h,s,c){for(let i=0;i<w;i++)rect(x+i,y+s*i/2,1,h,c)}
// Sunset during focus, rain over the city during breaks.
wall(26,76,58,54,-1,ink)
for(let i=0;i<52;i++){
 let x=29+i,y=78-i/2
 rect(x,y,1,48,onBreak?'#668cae':'#ffb16f')
 rect(x,y,1,16,onBreak?'#47648d':'#ec8870')
 rect(x,y+29,1,19,onBreak?'#93baca':gold)
 let k=Math.floor(i/7),h=7+k*7%16
 rect(x,y+48-h,1,h,onBreak?'#304661':'#875869')
 if(i%3==0)rect(x,y+51-h,1,2,light)
}
if(!onBreak){rect(42,85,12,10,light);rect(44,83,8,14,light)}
wall(28,101,54,2,-1,ink);rect(54,64,3,50,ink)
box(23,131,62,9,5)
function plant(x,y){
 box(x-8,y,8,8,11,'#452535','#56b79d','#287775')
 for(let i=-2;i<=2;i++){
 let a=x+i*4,b=y-19+Math.abs(i)*5
 line(x,y,a,b,'#215847',2);rect(a-2,b-3,5,8,'#239166');rect(a-1,b-4,3,6,'#89cb72')
 }
}
box(85,91,32,8,4)
wall(153,52,65,38,1,'#54313a')
wall(156,56,59,32,1,'#be7545')
for(let i=0;i<5;i++){
 let x=160+i*10,y=61+i*5+i%2*11
 wall(x,y,9,11,1,[light,'#ff9966','#91cebf'][i%3]);rect(x+4,y+2,2,2,ink)
}
box(180,135,35,19,28)
for(let i=0;i<2;i++){
 wall(182,139+i*12,16,10,1,'#c37347');rect(188,146+i*12,5,2,gold)
}
plant(215,130)
for(let i=0;i<6;i++)wall(190+i*3,112+i*1.5,3,15,1,[gold,'#277574','#db5942'][i%3])
// Hanging bulbs
for(let s of [-1,1])for(let i=0;i<114;i++){
 let x=128+s*i,y=11+i/2+11*Math.abs(Math.sin(i*Math.PI/57))
 rect(x,y,1,2,ink)
 if(i%14==5){
 rect(x-4,y,9,9,'#ffcf6526');rect(x-2,y+2,5,5,gold);rect(x-1,y+2,3,4,light)
 }
}
box(49,164,82,81,2,'#235765')
box(54,164,77,76,2,'#65ab93')
box(60,164,71,70,2,'#297879')
for(let [x,y] of [[57,150],[125,184],[192,150],[125,116]])box(x,y,6,6,22)
box(54,150,74,74,8,'#e49350','#a95235','#733535')
box(57,150,71,71,2,'#ffb864')
for(let i=0;i<10;i++)line(76+i*7,146+i%4,86+i*7,151+i%4,'#e88f4a')
if(onBreak){
 // Braided oval rug on the desktop beneath the sleeping pose.
 function oval(rx,ry,color,offset=0){
  for(let y=-ry;y<=ry;y++){
   const half=Math.round(rx*Math.sqrt(1-(y/(ry+.3))**2))
   rect(128-half,144+y+offset,half*2+1,1,color)
  }
 }
 oval(48,19,'#ad573c',2)
 oval(48,19,'#643649')
 oval(47,18,'#d96242')
 oval(44,16,'#ffda91')
 oval(41,14,'#ad4141')
 oval(38,13,'#e47a50')
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16
  rect(127+45*Math.cos(a),144+17*Math.sin(a),2,1,'#ffac66')
 }
 for(let x=108;x<=148;x+=10){
  rect(x-1,154,3,1,light)
  rect(x,153,1,3,light)
 }
}
plant(36,157)
for(let i=0;i<5;i++)rect(163+i*10,62+i*5+i%2*11,3,3,['#44bac2','#ed5454'][i%2])
rect(111,72,11,11,'#bb3540')
rect(109,70,5,4,'#ff6155');rect(119,70,5,4,'#ff6155')
rect(112,73,9,9,light);rect(116,74,1,4,ink);line(116,77,119,79,ink)
// Shelf bouquet in the same one-pixel grid as the clock and plants.
const colors={
 '#':ink,g:'#215847',G:'#89cb72',b:'#436593',B:'#80b9de',W:light,
 p:'#b57397',P:'#f6c1b4',v:'#753d72',V:'#bc6bb0',
 t:'#995036',T:'#ed9955',a:'#287775',A:'#56b79d',H:'#b7efcc'
}
const bouquet=[
 '     ###',
 '     #Gg#   ###',
 '  ##  #Gg# #BBW#  ##',
 ' #WP#  #g##WBBB# #WP#',
 ' #WPP##BBB#BBBb##WPp#',
 ' #PPp#BWBB#bbb#t#Ppp#',
 '  #P#BBbBb####TTT#p#',
 ' ###bBBbb#g#tT#T#Tt#',
 ' #WB#bbb#gG#tTWWWt##',
 ' #BBb###gGg#ttW#Wt#',
 '  #bb#gGg###g#ttt#P#',
 '  #gGg##vVVv#g###WP#',
 '   #gg#VVWVVv#vVWP#',
 '   #PvVvWVWvVVvWPp#',
 '    #PvvVVVvv#WPp#',
 '     #Ggvvv#gGg#',
 '      ##gGgGg##',
 '       #######',
 '       #HHAAa#',
 '        #AAa#',
 '       #HAAAa#',
 '      #HHAAAaa#',
 '      #HAAAAaa#',
 '      #AAAAaaa#',
 '       #aaaaa#',
 '        #####'
]
rect(92,89,10,2,'#995036')
bouquet.forEach((row,y)=>[...row].forEach((pixel,x)=>{
 if(colors[pixel])rect(86+x,64+y,1,1,colors[pixel])
}))
if(raining)return rain(ctx)
}

export function drawCat(layer,src,animate,running){
 let stop
 const img=new Image()
 img.onload=()=>{
  const w=layer.width=img.width,h=layer.height=img.height,c=layer.getContext('2d')
  c.clearRect(0,0,w,h)
  c.drawImage(img,0,0)
  const pixels=c.getImageData(0,0,w,h),d=pixels.data,q=new Int32Array(w*h)
  let n=0
  function visit(i){
   let j=i*4
   if(d[j+3] && d[j]+d[j+1]+d[j+2]<95){d[j+3]=0;q[n++]=i}
  }
  visit(0)
  for(let k=0;k<n;k++){
   let p=q[k];visit(p-1);visit(p+1);visit(p-w);visit(p+w)
  }
  c.putImageData(pixels,0,0)
  if(animate)stop=animate(layer,running)

 }
 img.src=src
 return ()=>{img.onload=null;stop?.()}
}



// Match the stair-stepped glass and leave the frame and sill untouched.
function rain(ctx){
 const panes=new Path2D()
 for(let x=29;x<=80;x++){
  if(x>=54&&x<=56)continue
  const top=Math.round(78-(x-29)/2)
  const bar=Math.round(101-(x-28)/2)
  panes.rect(x,top,1,bar-top)
  panes.rect(x,bar+2,1,top+48-bar-2)
 }
 const city=document.createElement('canvas')
 city.width=52
 city.height=74
 city.getContext('2d').drawImage(ctx.canvas,29,52,52,74,0,0,52,74)
 const drops=Array.from({length:64},()=>({
  x:Math.random()*66, y:Math.random()*84,
  speed:28+Math.random()*52
 }))
 function paint(){
  const time=performance.now()/1000
  ctx.save()
  ctx.clip(panes)
  ctx.drawImage(city,29,52)
  for(const drop of drops){
   const y=(drop.y+time*drop.speed)%84
   const x=Math.floor(28+(drop.x-y*.15+66)%66)
   ctx.fillStyle=drop.speed>55?'#ddfaffbc':'#bceaff80'
   ctx.fillRect(x,47+Math.floor(y),1,drop.speed>55?4:2)
  }
  ctx.restore()
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let timer
 function sync(){
  clearInterval(timer)
  paint()
  if(!reduced.matches&&!document.hidden)timer=setInterval(paint,65)
 }
 sync()
 reduced.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 return ()=>{
  clearInterval(timer)
  reduced.removeEventListener('change',sync)
  document.removeEventListener('visibilitychange',sync)
 }
}
