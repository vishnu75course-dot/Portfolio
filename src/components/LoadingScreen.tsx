import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export function LoadingScreen() {
  const reduced = useReducedMotion()
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('portfolio-intro') } catch { return true }
  })
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    if (!show) return
    if (reduced) { setShow(false); return }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const value = Math.min(100, Math.round((now - start) / 650 * 100))
      setProgress(value)
      if (value < 100) frame = requestAnimationFrame(tick)
      else {
        try { sessionStorage.setItem('portfolio-intro', '1') } catch { /* Storage may be unavailable. */ }
        setShow(false)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [show, reduced])
  return <AnimatePresence>{show && !reduced && <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} aria-hidden="true">
    <div className="loader-logo"><span>VP</span></div>
    <div className="loader-caption">INITIALIZING DIGITAL EXPERIENCE...</div>
    <div className="loader-progress"><i style={{ width: `${progress}%` }} /></div>
    <div className="loader-percent">{progress}%</div>
  </motion.div>}</AnimatePresence>
}
