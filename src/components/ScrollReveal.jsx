import { useLayoutEffect } from 'react'

const HOME_SECTIONS = '.home-page main > section:not(.hero--editorial)'

export default function ScrollReveal() {
  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll(HOME_SECTIONS)]
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!sections.length || reducedMotion.matches || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('home-section-reveal--visible')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })

    sections.forEach((section) => {
      section.classList.add('home-section-reveal')
      observer.observe(section)
    })

    return () => {
      observer.disconnect()
      sections.forEach((section) => section.classList.remove('home-section-reveal', 'home-section-reveal--visible'))
    }
  }, [])

  return null
}