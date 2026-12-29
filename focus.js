// Coordinates follow the original 1254px sprite. Only redraw the moving regions.
export function animateFocus(canvas){
 const c=canvas.getContext('2d')
 const still=canvas.cloneNode(false)
 still.getContext('2d').drawImage(canvas,0,0)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const start=performance.now()
 const paw=new Path2D('M685 895 L698 887 L698 856 L764 800 L810 800 L877 851 L873 877 L849 897 L818 936 L780 958 L722 958 L687 930 Z')
 const keys=new Path2D('M686 891 L710 869 L854 871 L810 928 L783 963 L721 963 L686 936 Z')

 function eyes(t){
  // Scan a line on the laptop, then glance back to the left.
  const scan=(t%3.2)/3.2
  const dx=-26+Math.round(Math.min(scan/.84,(1-scan)/.16)*5)*8
  const blink=t%5.6>5.43
  for(const x of [540,793]){
   c.fillStyle='black'
   c.fillRect(x-69,490,138,138)
   c.fillStyle='#fff'
   if(blink){
    c.fillRect(x-48,570,96,13)
    continue
   }
   // Clip the pupil to the eye, keeping the glasses fixed.
   for(let i=-5;i<=5;i++){
    const half=[67,67,65,55,43,27][Math.abs(i)]
    const y=560+i*12
    c.fillRect(x-half,y-6,half*2,12)
    const radius=[0,0,0,0,0,24,37,47,49,48,39][i+5]
    const left=Math.max(-half,dx-radius)
    const right=Math.min(half,dx+radius)
    if(right>left){
     c.fillStyle='black'
     c.fillRect(x+left,y-6,right-left,12)
     c.fillStyle='#fff'
    }
   }
  }
 }

 function type(t){
  const beat=Math.floor((t%3.6)*4)
  const lift=[0,22,30,12][Math.floor(t*16)%4]
  c.clearRect(678,765,200,205)
  c.drawImage(still,678,765,200,205,678,765,200,205)
  if(!lift||[3,8,12,13,14].includes(beat))return
  c.save()
  c.clip(paw)
  c.fillStyle='black'
  c.fillRect(680,795,200,170)
  c.fillStyle="white"
  c.fillRect(685,858,40,26)
  c.fillStyle='#57565b'
  c.fill(keys)
  c.restore()
  c.save()
  c.translate(865,837)
  c.rotate(lift/160)
  c.translate(-865,-837)
  c.clip(paw)
  c.drawImage(still,680,790,200,175,680,790,200,175)
  c.restore()
 }

 function steam(t){
  c.clearRect(951,718,141,160)
  for(let j=0;j<2;j++){
   const phase=t*3+j*2
   for(let i=0;i<12;i++){
    const height=(i*12+t*62+j*48)%144
    const x=997+j*42+Math.round(Math.sin(height/25-phase)*1.4)*9
    c.fillStyle='rgba(255,244,225,'+(.92*(1-height/150))+')'
    c.fillRect(x,866-Math.floor(height),13,12)
   }
  }
 }

 let interval
 function sync(){
  clearInterval(interval)
  c.clearRect(0,0,canvas.width,canvas.height)
  c.drawImage(still,0,0)
  if(motion.matches)return
  interval=setInterval(()=>{
   const t=(performance.now()-start)/1000
   eyes(t)
   type(t)
   steam(t)
  },60)
 }
 sync()
 motion.addEventListener('change',sync)
 return ()=>{clearInterval(interval);motion.removeEventListener('change',sync)}
}

