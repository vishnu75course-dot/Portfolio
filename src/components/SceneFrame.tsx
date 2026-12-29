import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

const Scene = lazy(() => import('../three/Scene'))

class SceneBoundary extends Component<{ children: ReactNode; portrait?: boolean }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <div className={`scene-fallback ${this.props.portrait ? 'portrait-fallback' : ''}`} aria-hidden="true" /> : this.props.children }
}

export function SceneFrame({ variant, className = '' }: { variant: 'hero' | 'cube' | 'contact'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(variant === 'hero')
  const reduced = !!useReducedMotion()
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`scene-frame ${className}`} aria-hidden="true">
    {visible ? <SceneBoundary portrait={variant === 'hero'}><Suspense fallback={<div className="scene-fallback" />}><Scene variant={variant} reduced={reduced} /></Suspense></SceneBoundary> : null}
  </div>
}
