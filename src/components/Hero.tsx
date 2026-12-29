import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import Fluid from './Fluid'
import logo from '../assets/logo.webp'

function Magnetic({ href, label, ghost }: { href: string; label: string; ghost?: boolean }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0))
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.12); y.set((e.clientY - r.top - r.height / 2) * 0.2)
  }
  return <motion.a href={href} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} className={`btn group ${ghost ? 'btn-ghost' : ''}`}>{label}<ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></motion.a>
}

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7 } })

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#100B24] px-5 pb-16 pt-28 text-center text-white">
      <Fluid />
      <img src={logo} alt="SAEINDIA VAST TC Kilimanoor" className="absolute left-1/2 top-4 z-10 h-16 w-auto -translate-x-1/2 rounded-2xl bg-white p-2" />
      <div className="scrim" />
      <div className="relative w-full max-w-5xl">
        <h1 className="font-display font-extrabold leading-[1.1] tracking-tight">
          <motion.span {...rise(0.15)} className="block text-[clamp(2.6rem,11vw,8rem)]">SAEINDIA</motion.span>
          <span className="block text-[clamp(1.5rem,5.5vw,4rem)] text-[#DDD0FF]">
            {['VAST', 'TC', 'KILIMANOOR'].map((w, i) => <motion.span key={w} {...rise(0.35 + i * 0.1)} className="mx-[0.15em] inline-block">{w}</motion.span>)}
          </span>
        </h1>
        <motion.p {...rise(0.7)} className="mt-6 text-xl font-semibold md:text-2xl">Driving innovation in automotive and mobility engineering.</motion.p>
        <motion.p {...rise(0.85)} className="mx-auto mt-3 max-w-2xl text-[#DDD0FF]">A student chapter bringing together creativity, collaboration and engineering excellence at Vidya Academy of Science and Technology, Technical Campus.</motion.p>
        <motion.div {...rise(1)} className="mt-9 flex flex-wrap justify-center gap-4"><Magnetic href="#about" label="Explore our chapter" /><Magnetic href="#events" label="Explore events" ghost /></motion.div>
      </div>
    </section>)
}
