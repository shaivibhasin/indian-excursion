import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Elements that should fade/slide in as they scroll into view. These are leaf-ish
// blocks (cards, headings, list items) — never large containers that already hold
// other targets, so reveals don't visibly nest.
const SELECTOR = [
  // section headings / intro blocks
  '.sec-lbl', 'h2.sh', '.ab-story-h2', '.ab-pillars-header', '.ab-pv2-header',
  '.ab-curated-h2', '.ab-certs-header-row', '.ab-why-header', '.ab-phil-h2',
  '.ab-story-image-col', '.ab-curated-lead',
  // cards & grid items
  '.pkg-card', '.dest-card', '.why-card', '.tour-card', '.listing-card',
  '.review-card', '.related-card', '.testi-featured', '.mc', '.tl-item',
  '.highlight-item', '.faq-item', '.ab-why-card', '.ab-stat-card',
  '.ab-pillar-card', '.ab-pv2-card', '.ab-curated-card', '.ab-cert-v2',
  '.ab-trust-item', '.ab-htl-node', '.traveler-photo-gallery img',
].join(',')

const REVEALED = 'sr-in'
const PENDING = 'sr'

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Respect users who prefer reduced motion — leave everything visible.
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') return

    let observer
    // Wait a frame so the freshly-navigated page is in the DOM before we measure.
    const raf = requestAnimationFrame(() => {
      const els = Array.from(document.querySelectorAll(SELECTOR))
      if (!els.length) return

      const cleanup = (el) => {
        el.classList.remove(PENDING, REVEALED)
        el.style.removeProperty('--sr-delay')
      }

      observer = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const el = entry.target
            el.classList.add(REVEALED)
            obs.unobserve(el)
            // Once the entrance transition finishes, strip the helper classes so
            // hover transforms and other styles behave exactly as authored.
            let done = false
            const finish = () => {
              if (done) return
              done = true
              cleanup(el)
              el.removeEventListener('transitionend', finish)
            }
            el.addEventListener('transitionend', finish)
            setTimeout(finish, 1200) // fallback if transitionend doesn't fire
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )

      // Stagger items that share a parent (e.g. cards in a grid).
      const perParent = new Map()
      els.forEach((el) => {
        const parent = el.parentElement
        const i = perParent.get(parent) || 0
        perParent.set(parent, i + 1)
        el.style.setProperty('--sr-delay', `${Math.min(i, 6) * 70}ms`)
        el.classList.add(PENDING)
        observer.observe(el)
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
    }
  }, [pathname])

  return null
}
