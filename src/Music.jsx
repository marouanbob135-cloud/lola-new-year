import {useEffect,useRef,useState} from 'react'
// Original music-box loop made in the browser, so there is no audio file to host.
// To use your own song, replace this with an <audio loop> pointing to public/song.mp3.
const chords=[[220,261.6,329.6,440],[174.6,220,261.6,349.2],[261.6,329.6,392,523.3],[196,246.9,293.7,392]]
export function useMusic(){
  const ref=useRef(null),[playing,setPlaying]=useState(false),[muted,setMuted]=useState(false)
  const start=()=>{
    if(!ref.current){
      const ctx=new (window.AudioContext||window.webkitAudioContext)(),gain=ctx.createGain()
      gain.connect(ctx.destination);let i=0
      const tick=()=>{
        if(ctx.state!=='running')return
        const c=chords[Math.floor(i/8)%4],f=c[[0,1,2,3,2,1,3,2][i%8]]*2,o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
        o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+2)
        o.connect(g).connect(gain);o.start(t);o.stop(t+2.1);i++
      }
      ref.current={ctx,gain,id:setInterval(tick,480)}
    }
    ref.current.ctx.resume();setPlaying(true)
  }
  const toggle=()=>{if(playing){ref.current.ctx.suspend();setPlaying(false)}else start()}
  const mute=()=>{if(ref.current)ref.current.gain.gain.value=muted?1:0;setMuted(!muted)}
  useEffect(()=>()=>{if(ref.current){clearInterval(ref.current.id);ref.current.ctx.close();ref.current=null}},[])
  return {start,toggle,mute,playing,muted}
}
