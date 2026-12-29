import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Car, Cog } from 'lucide-react'

const spin = (seconds: number, to = 360) => ({ animate: { rotate: to }, transition: { duration: seconds, repeat: Infinity, ease: 'linear' as const } })
const chips = [['Innovation', 'left-3 top-4'], ['Collaboration', 'right-3 top-16'], ['Excellence', 'left-6 bottom-4']]

export default function AboutVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const drive = useTransform(scrollYProgress, [0, 1], [-60, 60])
  return (
    <div ref={ref} aria-hidden="true" className="dark relative min-h-80 overflow-hidden rounded-[3rem_0.75rem]">
      <motion.div {...spin(24)} className="absolute left-[12%] top-[18%] text-[#9671F6]"><Cog size={150} strokeWidth={1} /></motion.div>
      <motion.div {...spin(16, -360)} className="absolute bottom-[14%] right-[14%] text-[#BCA6FF]"><Cog size={100} strokeWidth={1.2} /></motion.div>
      <motion.div {...spin(30)} className="absolute inset-0 m-auto h-56 w-56 rounded-full border border-dashed border-[#BCA6FF]/50" />
      <div className="absolute inset-0 m-auto grid h-28 w-28 place-items-center rounded-full border border-[#BCA6FF] bg-[#4B2E83]/80 shadow-[0_0_50px_#6C44D9]">
        <motion.div style={{ x: drive }}><Car size={52} strokeWidth={1.4} /></motion.div>
      </div>
      {chips.map(([label, pos], i) => (
        <motion.span key={label} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.2 }} className={`absolute ${pos}`}>
          <span className="float block rounded-full border border-[#BCA6FF]/60 bg-white/10 px-4 py-2 text-sm backdrop-blur" style={{ animationDelay: `${-i * 2}s` }}>{label}</span>
        </motion.span>))}
    </div>)
}
