import { useEffect } from 'react'
import { Navigation } from './components/Navigation'
import { LoadingScreen } from './components/LoadingScreen'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience, Education, Certifications } from './sections/Career'
import { DeveloperJourney } from './sections/DeveloperJourney'
import { Contact } from './sections/Contact'
import { Footer } from './components/Footer'

export default function App() {
  useEffect(() => {
    let disposed = false
    let cleanup: (() => void) | undefined
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return
        gsap.registerPlugin(ScrollTrigger)
        const context = gsap.context(() => {
          document.querySelectorAll<HTMLElement>('.reveal').forEach(element => {
            if (element.getBoundingClientRect().top < window.innerHeight * .95) return
            gsap.from(element, {
              opacity: 0, y: 24, duration: .65, ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: element, start: 'top 94%', once: true },
            })
          })
          gsap.fromTo('.timeline-line', { scaleY: 0 }, {
            scaleY: 1, ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 65%', scrub: true },
          })
        })
        cleanup = () => context.revert()
      }).catch(() => { /* Content remains visible if animation loading fails. */ })
    }
    return () => { disposed = true; cleanup?.() }
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const move = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('.skill-card, .project-card, .education-card, .highlight')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--tilt-x', `${(event.clientY - rect.top - rect.height / 2) / rect.height * -5}deg`)
      card.style.setProperty('--tilt-y', `${(event.clientX - rect.left - rect.width / 2) / rect.width * 5}deg`)
    }
    const leave = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('.skill-card, .project-card, .education-card, .highlight')
      if (card && !card.contains(event.relatedTarget as Node | null)) {
        card.style.removeProperty('--tilt-x')
        card.style.removeProperty('--tilt-y')
      }
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerout', leave)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
    }
  }, [])

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <LoadingScreen />
    <Navigation />
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <DeveloperJourney />
      <Contact />
    </main>
    <Footer />
  </>
}
