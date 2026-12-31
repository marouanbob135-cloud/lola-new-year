import {useEffect,useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import Envelope from './Envelope'

function Note({label,text}){
  const [show,setShow]=useState(false)
  return <div className="border-b border-[#8a5a2b55]">
    <button className="w-full text-left py-3 flex justify-between gap-3 font-semibold" aria-expanded={show} onClick={()=>setShow(!show)}>
      {label}<span>{show?'−':'+'}</span></button>
    <AnimatePresence>{show&&<motion.p className="hand overflow-hidden" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>{text}</motion.p>}</AnimatePresence>
  </div>
}

export default function Reader({letter,action,onAction,onClose}){
  const [paper,setPaper]=useState(false)
  useEffect(()=>{const t=setTimeout(()=>setPaper(true),1800);return()=>clearTimeout(t)},[])
  useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);document.body.style.overflow='hidden'
    return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}},[onClose])
  return <motion.div role="dialog" aria-modal="true" aria-label={letter.title} className="fixed inset-0 z-40 overflow-y-auto bg-[#0e0908f2] px-4 py-16"
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <button className="btn absolute top-3 left-3" onClick={onClose} autoFocus>Back to letters</button>
    {!paper ? <div className="max-w-sm mx-auto mt-[22vh]"><Envelope color={letter.color} seal={letter.seal} open/></div> :
    <motion.article className="paper max-w-xl mx-auto p-6 sm:p-12" initial={{y:80,opacity:0,rotate:-1.5}} animate={{y:0,opacity:1,rotate:0}} transition={{duration:1}}>
      <p className="text-right">{letter.date}</p>
      <h2 className="text-3xl mb-6">{letter.title}</h2>
      <motion.div initial={{opacity:0,filter:'blur(4px)'}} animate={{opacity:1,filter:'blur(0px)'}} transition={{delay:.5,duration:1.4}}>
        <p className="hand">{letter.body}</p>
        {letter.notes&&<div className="mt-4">{letter.notes.map(([l,t])=><Note key={l} label={l} text={t}/>)}</div>}
      </motion.div>
      <button className="btn mt-10 block mx-auto !border-[#6e2633] text-[#6e2633]" onClick={onAction}>{action}</button>
    </motion.article>}
  </motion.div>
}
