export const names=['Focus','Short break','Long break']
export function restore(){
 try {
  const saved=JSON.parse(localStorage.pomoOffice)
  if(names[saved.mode] && saved.minutes.length===3) return saved
 } catch {}
 return {mode:0,minutes:[25,5,15],left:1500000,end:0,count:0}
}
export function select(s,mode){
 return {...s,mode,end:0,left:s.minutes[mode]*60000,count:mode===0&&s.count>=4?0:s.count}
}
export function next(s,completed){
 const count=s.count+Number(completed&&s.mode===0)
 return select({...s,count},s.mode?0:count>=4?2:1)
}
export function ring(sound){
 if(!sound)return
 const o=sound.createOscillator(),g=sound.createGain()
 o.connect(g).connect(sound.destination)
 g.gain.value=.18
 g.gain.exponentialRampToValueAtTime(.001,sound.currentTime+1.5)
 o.start()
 o.stop(sound.currentTime+1.5)
}
