import {useCallback,useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import Envelope from './Envelope'
import Reader from './Reader'
import {useMusic} from './Music'
import {letters,finale} from './content'

const load=()=>{try{return Math.min(+localStorage.getItem('lola-read')||0,letters.length)}catch{return 0}}
const fade={initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0},transition:{duration:.8}}
const last={date:'New Year',title:'One last thing...',color:'#b8975a',seal:'#6e2633',body:finale+'\n\nSee you in 2027. ♡'}

export default function App(){
  const [stage,setStage]=useState('sealed'),[read,setRead]=useState(load),[current,setCurrent]=useState(null)
  const music=useMusic()
  useEffect(()=>{try{localStorage.setItem('lola-read',read)}catch{}},[read])
  const begin=()=>{music.start();setStage('opening');setTimeout(()=>setStage('letters'),2000)}
  const close=useCallback(()=>setCurrent(null),[])
  const isLast=current===letters.length
  const next=()=>{
    if(isLast)return close()
    setRead(r=>Math.max(r,current+1))
    current<letters.length-1?setCurrent(current+1):close()
  }
  return <main className="max-w-4xl mx-auto px-5 pt-20 pb-16 text-center">
    {Array.from({length:22},(_,i)=><i key={i} className="dust" style={{left:`${(i*47)%100}%`,animationDuration:`${14+i%9*3}s`,animationDelay:`-${i*2.3}s`}}/>)}
    <div className="fixed top-3 right-3 z-50 flex gap-2 text-base">
      <button className="btn bg-[#1c1210cc]" onClick={music.toggle}>{music.playing?'Pause music':'Play music'}</button>
      {music.playing&&<button className="btn bg-[#1c1210cc]" onClick={music.mute}>{music.muted?'Unmute':'Mute'}</button>}
    </div>
    <AnimatePresence mode="wait">
    {stage!=='letters'?<motion.section key="cover" {...fade} className="min-h-[75dvh] flex flex-col items-center justify-center gap-7">
      <h1 className="text-3xl sm:text-4xl">Some things are better written than said...</h1>
      <div className="w-full max-w-sm my-8"><Envelope open={stage==='opening'}/></div>
      <p className="max-w-md">I have a few letters for you, Lola. Some are from the past, one is from today, and one comes from a future we haven’t reached yet.</p>
      <button className="btn" onClick={begin} disabled={stage==='opening'}>Open your letters</button>
    </motion.section>:
    <motion.section key="desk" {...fade}>
      <h1 className="text-4xl sm:text-5xl">Letters From Different Times</h1>
      <p className="mt-3" aria-live="polite">{read} of {letters.length} letters discovered</p>
      <div className="h-1 max-w-48 mx-auto mt-2 bg-[#f1e6d022]"><div className="h-full bg-[#b8975a] transition-all duration-1000" style={{width:`${read/letters.length*100}%`}}/></div>
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-12 mt-14">
        {letters.map((l,i)=>{const locked=i>read;return <motion.button key={l.title} disabled={locked} onClick={()=>setCurrent(i)}
          className="w-full max-w-[17rem]" style={{rotate:i%2?1.5:-1.5,opacity:locked?.35:1}} whileHover={locked?{}:{y:-6,rotate:0}}>
          <Envelope color={l.color} seal={l.seal}/>
          <span className="block mt-3 text-xl">{locked?'Still sealed':l.title}</span>
          <span className="hand block !text-xl text-[#d8bd83]">{l.date}</span>
          <span className="block text-base">{locked?'Read the one before it first':i<read?'Read it again':'Open this letter'}</span>
        </motion.button>})}
      </div>
      {read===letters.length&&<motion.button {...fade} className="block w-full max-w-sm mx-auto mt-20" onClick={()=>setCurrent(letters.length)}>
        <span className="block text-3xl mb-8">One last thing...</span><Envelope color={last.color}/></motion.button>}
      {read>0&&<button className="mt-16 underline text-base opacity-60" onClick={()=>setRead(0)}>Seal all the letters again</button>}
    </motion.section>}
    </AnimatePresence>
    <AnimatePresence>{current!==null&&<Reader key={current} letter={isLast?last:letters[current]} onClose={close} onAction={next}
      action={isLast?'Keep this close':current===letters.length-1?'Finish this letter':'Next letter'}/>}</AnimatePresence>
  </main>
}
