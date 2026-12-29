import { useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return <div className="section-heading reveal">
    <div className="section-label"><span>{index}</span><i />{label}</div>
    <h2>{title}</h2>
  </div>
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { if (dialog?.open) dialog.close() }
  }, [])
  return <dialog ref={ref} className="modal" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }} aria-label={title}>
    <div className="modal-inner"><button className="icon-button modal-close" onClick={onClose} aria-label="Close dialog"><X size={20} /></button>
      <h2>{title}</h2>{children}
    </div>
  </dialog>
}

export function RotatingTitle({ titles }: { titles: string[] }) {
  const ref = useRef(0)
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => { ref.current = (ref.current + 1) % titles.length; setIndex(ref.current) }, 3200)
    return () => window.clearInterval(timer)
  }, [titles])
  return <span className="rotating-title" aria-hidden="true"><AnimatePresence mode="wait">
    <motion.span key={titles[index]} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>{titles[index]}</motion.span>
  </AnimatePresence></span>
}
