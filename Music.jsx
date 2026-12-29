import React, {useRef, useState} from 'react'

import songs from './playlist.json'

// Play every track once before reshuffling. Avoid repeating across cycles.
function nextSong(queue,current){
 if(!queue.length)queue.push(...songs)
 const choices=queue.filter(song=>song!==current)
 const song=choices[Math.floor(Math.random()*choices.length)] ?? queue[0]
 queue.splice(queue.indexOf(song),1)
 return song
}

export default function Music(){
 const player=useRef(null)
 const queue=useRef(songs.slice(1))
 const current=useRef(songs[0])
 const [playing,setPlaying]=useState(false)
 const [failed,setFailed]=useState(false)
 const label=playing?'Pause lo-fi music':'Play lo-fi music'

 async function play(){
  const track=player.current
  setFailed(false)
  track.volume=0.35
  try{
   await track.play()
  }catch(error){
   if(error.name!=='AbortError')setFailed(true)
  }
 }
 function toggle(){
  if(player.current.paused)play()
  else player.current.pause()
 }
 function advance(){
  current.current=nextSong(queue.current,current.current)
  player.current.src=current.current
  play()
 }
 return <>
  <audio ref={player} preload="none" src={songs[0]} onEnded={advance}
   onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
  <button className="music" onClick={toggle} aria-label={label} title={label} data-playing={playing}>
   <svg width="34" height="30" viewBox="0 0 20 18" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#321922" d="M0 6h1V5h4V4h1V3h1V2h1V1h4v5h1v1h1v4h-1v1h-1v5H8v-1H7v-1H6v-1H5v-1H1v-1H0z"/>
    <path fill="#bd4823" d="M1 6h5V5h1V4h1V3h1V2h2v14H9v-1H8v-1H7v-1H6v-1H1zM12 7h1v4h-1z"/>
    <path fill="#ff8045" d="M1 6h5V5h1V4h1V3h1V2h2v12h-1v-1H9v-1H8v-1H7v-1H4V9H1z"/>
    <path fill="#ffda9f" d="M1 7h3v1H1zM5 6h1V5h1V4h1V3h1V2h1v3H9v1H8v1H7v1H5z"/>
    {playing ? <path fill="#ffaf74" d="M14 3h1v1h-1zM15 4h1v10h-1zM14 14h1v1h-1zM16 1h1v1h-1zM17 2h1v1h-1zM18 3h1v12h-1zM17 15h1v1h-1zM16 16h1v1h-1z"/>
     : <path fill="#ff9762" d="M15 6h1v1h-1zM19 6h1v1h-1zM16 7h1v1h-1zM18 7h1v1h-1zM17 8h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM15 10h1v1h-1zM19 10h1v1h-1z"/>}
   </svg>
  </button>
  {failed&&<small role="alert">Music unavailable</small>}
 </>
}
