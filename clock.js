export function drawClock(clock,time){
 const c=clock.getContext('2d')
 c.clearRect(0,0,27,7)
 c.fillStyle='#fff1cf'
 const glyphs=['ehhhhhe','4c4444e','eh1248v','u11e11u','26aiv22','vggu11u','egguhhe','v124888','ehhehhe','ehhf11e','0100010']
 ;[...time].forEach((ch,i)=>{
  const rows=glyphs[ch===':'?10:+ch]
  for(let y=0;y<7;y++)for(let x=0;x<5;x++)
   if(parseInt(rows[y],32)&(16>>x))c.fillRect([0,6,9,16,22][i]+x,y,1,1)
 })
}
