// Move only the controller and paws. The seated cat and laptop stay anchored.
export function animateGame(canvas,running){
 const ctx=canvas.getContext('2d')
 // Clear the snacks along the stepped laptop edge, and the mug beside the tail.
 ctx.save()
 ctx.clip(new Path2D('M100 800 H290 V876 H298 V900 H309 V927 H317 V960 H328 V1050 H100 Z M992 760 H1150 V1050 H937 V885 H966 V815 H992 Z'))
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.restore()
 // Match the white cat emblem on the other laptop lids.
 const emblem=[
  '##      ##',
  '# #    # #',
  '#  ####  #',
  '#        #',
  '#        #',
  '#        #',
  ' #      # ',
  '  ######  '
 ]
 ctx.fillStyle='#fff'
 emblem.forEach((row,y)=>[...row].forEach((cell,x)=>{
  if(cell==='#')ctx.fillRect(423+x*9,892+y*9,10,10)
 }))
 // Include the pixel smile in the frame restored after every blink.
 ctx.fillStyle='#0b0809'
 ctx.fillRect(632,603,36,17)
 ctx.fillRect(603,617,94,34)
 ctx.fillStyle='#fff'
 ctx.fillRect(636,607,28,9)
 ctx.fillRect(645,616,10,15)
 for(const x of [605,685])ctx.fillRect(x,624,10,13)
 for(const x of [615,665])ctx.fillRect(x,637,20,10)
 for(const x of [635,655])ctx.fillRect(x,630,10,8)
 if(!running)return
 const original=canvas.cloneNode(false)
 original.getContext('2d').drawImage(canvas,0,0)
 const pad=new Path2D('M520 779 L546 751 L606 745 L607 730 H677 V745 H733 L759 781 V816 L744 835 H680 L674 817 H610 L605 833 H544 L520 808 Z')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let timer
 let nextBlink=0,closed=false
 function blink(t){
  if(t<nextBlink)return
  closed=!closed
  nextBlink=t+(closed ? .14 : 3+Math.random()*4)
  if(!closed){
   ctx.drawImage(original,450,455,395,165,450,455,395,165)
   return
  }
  for(const x of [537,760]){
   ctx.fillStyle='#0b0809'
   ctx.beginPath()
   ctx.arc(x,541,74,0,Math.PI*2)
   ctx.fill()
   ctx.fillStyle='#fff'
   ctx.fillRect(x-34,559,68,12)
   ctx.fillRect(x-46,548,12,12)
   ctx.fillRect(x+34,548,12,12)
  }
 }
 function frame(){
  const t=performance.now()/1000
  blink(t)
  const beat=Math.floor(t*4)%12
  const left=[0,1,5,8].includes(beat)
  const right=[2,4,6,9].includes(beat)
  const tilt=Math.sin(t*3)*.045+(left ? -0.045 : right ? 0.045 : 0)
  ctx.drawImage(original,470,660,350,190,470,660,350,190)
  ctx.fillStyle='#0b0809'
  ctx.fill(pad)
  ctx.fillStyle="#fff1ed"
  ctx.fillRect(641,803,9,42)
  ctx.save()
  ctx.translate(644,780+Math.round(Math.sin(5*t)*4))
  ctx.rotate(tilt)
  ctx.translate(-644,-780)
  ctx.clip(pad)
  ctx.drawImage(original,510,720,260,120,510,720,260,120)
  for(const [x,pressed] of [[580,left],[706,right]]){
   if(!pressed)continue
   ctx.fillStyle='#ff7244'
   ctx.fillRect(x-11,773,22,22)
   ctx.fillStyle='#fff3a1'
   ctx.fillRect(x-7,774,14,9)
  }
  ctx.restore()
  // Round paw tips dip toward the buttons in alternating short bursts.
  for(const [x,pressed] of [[566,left],[718,right]]){
   if(!pressed)continue
   ctx.fillStyle='#0b0809'
   ctx.fillRect(x-19,733,38,26)
   ctx.fillRect(x-12,759,24,12)
  }
 }
 function sync(){
  clearInterval(timer)
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(original,0,0)
  if(!reduced.matches&&!document.hidden){
   closed=false
   nextBlink=performance.now()/1000+3+Math.random()*4
   frame()
   timer=setInterval(frame,75)
  }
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
