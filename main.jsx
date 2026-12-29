import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import Header from './Header'
import {drawRoom,drawCat} from './office'
import {drawClock} from './clock'
import {names,restore,next,select,ring} from './session'
import gaming from './gaming.png'
import {animateGame} from './gaming'
import {animateFocus} from './focus'
import working from './catpix1.png'
import resting from './sleeping.png'
import play from './play.svg'
import reset from './reset.svg'
import skip from './skip.svg'

function SleepingCat({running}){
 // Each clip isolates one of the original letters above the cat's ears.
 const letters=['29% 46% 66.9% 50%','25.9% 41.2% 69.5% 54.6%','23% 35.6% 72% 60%']
 return <div className="sleeping">
  <img src={resting} alt="Pixel cat sleeping beside a laptop and coffee"/>
  {letters.map((clip,i)=><img key={clip} alt="" src={resting}
   style={{animationPlayState:running?'running':'paused',clipPath:'inset('+clip+')',animationDelay:(i*.48-2.4)+'s'}}/>)}
  <svg aria-hidden="true" viewBox="0 0 1254 1254" shapeRendering="crispEdges"
   style={{position:'absolute',inset:0,width:'100%',pointerEvents:'none'}}>
   <path fill="#100c0c" d="M555 680h31v14h20v26h-72v-26h21z"/>
   <path fill="#fff" d="M560 686h20v6h-6v11h-8v-11h-6zM538 698h7v9h-7zM545 707h14v7h-14zM559 702h8v6h-8zM573 702h8v6h-8zM581 707h14v7h-14zM595 698h7v9h-7z"/>
  </svg>
 </div>
}

function Office({running,mode}){
 const onBreak=mode!==0
 const animate=mode===2?animateGame:running?animateFocus:null
 const room=useRef(),cat=useRef()
 const raining=onBreak && running
 useEffect(()=>drawRoom(room.current,onBreak,raining),[onBreak,raining])
 useEffect(()=>{
  if(mode!==1)return drawCat(cat.current,mode===2?gaming:working,animate,running)
 },[mode,animate,running])
 return <figure>
  <canvas ref={room} width="256" height="232" aria-label={onBreak?"Rain outside the office window":"A warmly lit pixel art office"}/>
  {mode===1?<SleepingCat running={running}/>:<canvas ref={cat} id="cat" width="1254" height="1254" aria-label={mode===2?"Cat playing a game with a controller":"Pixel cat working"}
   />}
 </figure>
}

function Clock({seconds,mode}){
 const ref=useRef()
 const time=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
 useEffect(()=>{
  document.title=time+' · '+names[mode]
  drawClock(ref.current,time)
 },[time,mode])
 return <canvas ref={ref} id="clock" width="27" height="7" role="timer" aria-label={time}/>
}

function Dialog({kind,s,close,save}){
 const ref=useRef()
 useEffect(()=>{
  const panel=ref.current
  const viewport=window.visualViewport
  function resize(){
   panel.style.setProperty('--visible-height',(viewport?.height ?? innerHeight)+'px')
   panel.style.setProperty('--visible-top',(viewport?.offsetTop ?? 0)+'px')
   if(panel.contains(document.activeElement))document.activeElement.scrollIntoView({block:'nearest'})
  }
  panel.showModal()
  resize()
  viewport?.addEventListener('resize',resize)
  viewport?.addEventListener('scroll',resize)
  return ()=>{
   viewport?.removeEventListener('resize',resize)
   viewport?.removeEventListener('scroll',resize)
  }
 },[])
 const [title,ok,note]={
  settings:['Timer settings','Save','Changing the current duration resets its timer.'],
  mode:['Choose session','Apply','Switching resets the countdown.'],
  reset:['End current session?','End','This resets the countdown.'],
  skip:s.mode
   ?['End your '+names[s.mode].toLowerCase()+'?','End break','You’ll return to the focus timer.']
   :['Skip session?','Skip','Skipped sessions don’t count toward your goal.']
 }[kind]
 function submit(e){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  if(kind==='settings'){
   const minutes=data.getAll('minutes').map(Number)
   const updated={...s,minutes}
   save(minutes[s.mode]===s.minutes[s.mode]?updated:select(updated,s.mode))
  }else if(kind==='mode'){
   const mode=Number(data.get('choice'))
   if(mode!==s.mode)save(select(s,mode))
  }else save(kind==='skip'?next(s,false):select(s,s.mode))
  close()
 }
 return <dialog aria-labelledby="dialog-title" ref={ref} onCancel={close}><form onSubmit={submit}>
  <h2 id="dialog-title" tabIndex={-1} autoFocus>{title}</h2>
  {kind==='settings'&&names.map((name,i)=><label key={name}>{name} (min)
   <input name="minutes" inputMode="numeric" type="number" min="1" max="99" required defaultValue={s.minutes[i]}/></label>)}
  {kind==='mode'&&names.map((name,i)=><label key={name}>{name}
   <input name="choice" type="radio" value={i} defaultChecked={i===s.mode}/></label>)}
  <p>{note}</p><aside><button type="button" onClick={close}>Cancel</button><button>{ok}</button></aside>
 </form></dialog>
}

function App(){
 const [s,save]=useState(restore)
 const [modal,open]=useState(null)
 const [now,setNow]=useState(Date.now)
 const audio=useRef()
 useEffect(()=>{try{localStorage.pomoOffice=JSON.stringify(s)}catch{}},[s])
 useEffect(()=>{
  if(!s.end)return
  function tick(){
   const t=Date.now()
   setNow(t)
   if(t>=s.end){
    clearInterval(id)
    save(next(s,true))
    open(null)
    ring(audio.current)
   }
  }
  const id=setInterval(tick,250)
  tick()
  return ()=>clearInterval(id)
 },[s])
 function toggle(){
  const t=Date.now()
  if(s.end){
   save(t>=s.end?next(s,true):{...s,end:0,left:s.end-t})
  }else{
   try{audio.current??=new AudioContext();audio.current.resume()}catch{}
   setNow(t)
   save({...s,end:t+s.left})
  }
 }
 const seconds=Math.ceil(Math.max(0,s.end?s.end-now:s.left)/1000)
 return <>
  <Header open={()=>open('settings')}/>
  <main>
   <Office running={!!s.end} mode={s.mode}/>
   <section>
    <button id="mode" title="Choose a session" onClick={()=>open('mode')}>{names[s.mode]} ▾</button>
    <Clock seconds={seconds} mode={s.mode}/>
    <aside id="dots" aria-label={s.count+' of 4 focus sessions completed'}>
     {[0,1,2,3].map(i=><svg key={i} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="white" fill="none">
      <circle cx="12" cy="12" r="11.5" fill={i<s.count?"#ff864e":"none"}/>
      {i===s.count && !s.mode && <circle cx="12" cy="12" r="4.5" strokeWidth="1.8"/>}
     </svg>)}
    </aside>
    <nav>
     <button aria-label="End session" title="End session" onClick={()=>open('reset')}><img src={reset} alt=""/></button>
     <button id="start" onClick={toggle}>{s.end?'Ⅱ Pause':<><img src={play} alt=""/>{s.left===s.minutes[s.mode]*60000?'Start':'Resume'}</>}</button>
     <button aria-label="Skip session" title="Skip session" onClick={()=>open('skip')}><img src={skip} alt=""/></button>
    </nav>
   </section>
  </main>
  {modal&&<Dialog kind={modal} s={s} save={save} close={()=>open(null)}/>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
