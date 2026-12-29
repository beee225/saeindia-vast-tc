import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Hero from './components/Hero'
import Dock from './components/Dock'
import Sections from './components/Sections'
import logo from './assets/logo.webp'
import './styles/index.css'

function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const min = new Promise(r => setTimeout(r, 1100))
    const img = new Image(); img.src = logo
    Promise.all([min, img.decode().catch(() => undefined)]).then(() => setLoading(false))
  }, [])
  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{loading && <motion.div key="l" exit={{ opacity: 0 }} className="dark fixed inset-0 z-50 grid place-content-center justify-items-center gap-5 p-6" role="status" aria-label="Loading">
      <motion.img initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} src={logo} alt="SAEINDIA VAST TC Kilimanoor" className="w-72 max-w-full rounded-2xl bg-white p-3" />
      <p className="font-display flex gap-2 text-center">{['SAEINDIA', 'VAST', 'TC', 'Kilimanoor'].map((w, i) => <motion.span key={w} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.12 }}>{w}</motion.span>)}</p>
      <div className="flow h-0.5 w-48" />
    </motion.div>}</AnimatePresence>
    {!loading && <><Hero /><Sections /><Dock /></>}
  </MotionConfig>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
