import { useEffect, useRef } from 'react'
import { fluidSimulation } from '../fluid/engine'

export default function Fluid() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = el.appendChild(document.createElement('canvas'))
    let sim: ReturnType<typeof fluidSimulation>
    try { sim = fluidSimulation(canvas) } catch { canvas.remove(); return } // CSS gradient stays
    let seen = true
    const sync = () => sim.run(seen && !document.hidden)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync() })
    io.observe(el); document.addEventListener('visibilitychange', sync)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); sim.destroy(); canvas.remove() }
  }, [])
  return <div ref={host} className="fluid" aria-hidden="true" />
}
