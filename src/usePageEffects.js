import { useEffect } from 'react'
import { calm } from './calm.js'

// Scroll progress bar, timeline steps and reveal-on-scroll
export default function usePageEffects(path) {
  useEffect(() => {
    const scroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      document.querySelector('#prog').style.width = (h ? scrollY / h * 100 : 0) + '%'
      const s = document.querySelector('.steps')
      if (!s) return
      const r = s.getBoundingClientRect()
      s.style.setProperty('--p', Math.max(0, Math.min(100, (innerHeight * .7 - r.top) / r.height * 100)) + '%')
      s.querySelectorAll('li').forEach(l => l.classList.toggle('on', l.getBoundingClientRect().top < innerHeight * .7))
    }
    addEventListener('scroll', scroll, { passive: true }); scroll()

    const hero = document.querySelector('.hero .wrap')
    const drift = () => {
      if (calm() || !hero || scrollY >= innerHeight) return
      hero.style.transform = `translateY(${scrollY * .18}px)`
      hero.style.opacity = 1 - scrollY / innerHeight * .8
    }
    addEventListener('scroll', drift, { passive: true })

    const timers = []
    const io = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: t }) => {
      if (!isIntersecting) return
      t.classList.add(t.tagName === 'H2' ? 'seen' : 'in'); io.unobserve(t)
      if (t.classList.contains('rv')) timers.push(setTimeout(() => t.classList.remove('rv', 'in'), 1500))
    }), { threshold: .15 })
    if (!calm()) {
      document.querySelectorAll('main h2').forEach(h => io.observe(h))
      document.querySelectorAll('main .card, main details, main form').forEach((el, i) => {
        el.classList.add('rv'); el.style.transitionDelay = i % 3 * .12 + 's'; io.observe(el)
      })
    }
    return () => { removeEventListener('scroll', scroll); removeEventListener('scroll', drift); io.disconnect(); timers.forEach(clearTimeout) }
  }, [path])
}
