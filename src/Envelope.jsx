import {motion} from 'framer-motion'
export default function Envelope({color='#cdb48a',seal='#6e2633',open=false}){
  const face={position:'absolute',inset:0}
  return <div className="relative w-full aspect-[3/2]" style={{perspective:900}} aria-hidden="true">
    <div style={{...face,background:color,filter:'brightness(.65)'}}/>
    <motion.div className="paper absolute left-[8%] right-[8%] h-[80%] top-[12%]" initial={false}
      animate={{y:open?'-55%':'0%'}} transition={{delay:open?.7:0,duration:.9}}/>
    <div style={{...face,background:color,clipPath:'polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)',boxShadow:'inset 0 0 40px #0004'}}/>
    <motion.div style={{...face,background:color,filter:'brightness(1.12)',transformOrigin:'top',clipPath:'polygon(0 0,100% 0,50% 60%)'}}
      initial={false} animate={{rotateX:open?180:0,zIndex:open?0:2}} transition={{duration:.7}}/>
    <motion.div className="absolute left-1/2 top-[58%] w-[18%] aspect-square rounded-full z-10 grid place-items-center text-[#f1e6d0] text-2xl"
      style={{x:'-50%',y:'-50%',background:seal,boxShadow:'0 3px 8px #0008,inset 0 0 0 4px #ffffff22'}}
      animate={{opacity:open?0:1}}>L</motion.div>
  </div>
}
