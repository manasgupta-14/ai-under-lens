import { useLayoutEffect } from 'react'
import { calm } from './calm.js'

// On home, the "Our lens" label stays put; only the heading below it waits for scroll
const REVEAL = 'main :is(.head>p,.head .eyebrow:not(.home+section .eyebrow),.two>*,.card,.steps li,.note,.example,.join,details,form,.filters)'

// Reveal on scroll, scroll progress, header shadow, pointer effects
export default function useMotion(path) {
  useLayoutEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      document.documentElement.style.setProperty('--scroll', max > 0 ? scrollY / max : 0)
      document.querySelector('header')?.classList.toggle('scrolled', scrollY > 10)
    }
    addEventListener('scroll', scroll, { passive: true }); scroll()
    if (calm()) return () => removeEventListener('scroll', scroll)

    // cursor glow on cards
    const move = e => {
      const card = e.target.closest?.('.card')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--x', e.clientX - r.left + 'px')
        card.style.setProperty('--y', e.clientY - r.top + 'px')
      }
    }
    addEventListener('pointermove', move, { passive: true })

    const timers = []
    const io = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(({ target: el }, i) => {
      io.unobserve(el)
      el.style.setProperty('--d', Math.min(i, 5) * 90 + 'ms')
      el.dataset.rv = 'in'
      // hand the element back to its own hover styles once it has arrived
      timers.push(setTimeout(() => delete el.dataset.rv, 1300))
    }), { threshold: .12 })
    const hide = () => document.querySelectorAll(REVEAL).forEach(el => {
      if (el.dataset.seen) return
      el.dataset.seen = '1'; el.dataset.rv = ''; io.observe(el)
    })
    hide()
    const mo = new MutationObserver(hide) // cards added later by the research filters
    mo.observe(document.querySelector('main'), { childList: true, subtree: true })

    return () => {
      removeEventListener('scroll', scroll); removeEventListener('pointermove', move)
      io.disconnect(); mo.disconnect(); timers.forEach(clearTimeout)
      document.querySelectorAll('[data-seen]').forEach(el => { delete el.dataset.seen; delete el.dataset.rv })
    }
  }, [path])
}
