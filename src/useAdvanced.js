import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { calm } from './calm.js'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Smooth scroll, masked text reveals, scroll-linked motion, tilt and magnetic buttons
export default function useAdvanced(path) {
  const firstPath = useRef(path)

  useEffect(() => {
    if (calm()) return
    const lenis = new Lenis({ lerp: .11, allowNestedScroll: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = t => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  useLayoutEffect(() => {
    if (calm()) return
    const off = []
    const on = (el, type, fn) => { el.addEventListener(type, fn); off.push(() => el.removeEventListener(type, fn)) }

    const ctx = gsap.context(() => {
      // page change: the brand's diagonal panels sweep away
      if (path !== firstPath.current) {
        gsap.fromTo('.wipe i', { xPercent: 0, autoAlpha: 1 }, { xPercent: 130, duration: .85, ease: 'expo.inOut', stagger: .09 })
      }
      firstPath.current = null

      // section headings rise word by word out of a mask
      gsap.utils.toArray('main h2').forEach(h => {
        SplitText.create(h, {
          type: 'words', mask: 'words', wordsClass: 'w', autoSplit: true,
          onSplit: s => gsap.from(s.words, {
            yPercent: 115, duration: 1, ease: 'expo.out', stagger: .05,
            scrollTrigger: { trigger: h, start: 'top 94%', once: true },
          }),
        })
      })
      gsap.from('.hero :is(.eyebrow,h1,.lead,.actions)', { y: 24, autoAlpha: 0, duration: .9, ease: 'power3.out', stagger: .12, delay: .35 })

      // photo wipes open, then drifts slower than the page
      gsap.utils.toArray('figure').forEach(f => {
        gsap.fromTo(f, { clipPath: 'inset(0 100% 0 0 round 20px)' }, { clipPath: 'inset(0 0% 0 0 round 20px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 82%', once: true } })
        gsap.fromTo(f.querySelector('img'), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: f, scrub: true } })
      })

      // banner grows to full width while scrolling in
      gsap.utils.toArray('.join').forEach(j => gsap.from(j, { scale: .9, borderRadius: 40, ease: 'none', scrollTrigger: { trigger: j, start: 'top bottom', end: 'top 60%', scrub: true } }))

      // timeline line fills as you read
      gsap.utils.toArray('.steps').forEach(s => gsap.fromTo(s, { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top 80%', end: 'bottom 55%', scrub: true } }))

      // icons draw themselves
      gsap.utils.toArray('.icon svg').forEach(svg => {
        const parts = svg.querySelectorAll('path,circle,rect,line,polyline')
        parts.forEach(p => p.setAttribute('pathLength', '1'))
        gsap.fromTo(parts, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .08, delay: .25, clearProps: 'strokeDasharray,strokeDashoffset', scrollTrigger: { trigger: svg, start: 'top 92%', once: true } })
      })

      // footer logo slides up
      gsap.from('footer .logo img', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: 'footer', start: 'top 90%', once: true } })
    })

    if (matchMedia('(hover:hover)').matches) {
      // 3D tilt on cards
      on(document, 'pointerover', e => {
        const c = e.target.closest?.('.card')
        if (!c || c.dataset.tilt || c.dataset.rv !== undefined) return
        c.dataset.tilt = '1'
        const move = ev => {
          const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5
          c.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`
        }
        const leave = () => { c.style.transform = ''; delete c.dataset.tilt; c.removeEventListener('pointermove', move) }
        c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave, { once: true })
      })
      // buttons lean towards the cursor
      document.querySelectorAll('.btn, nav .apply').forEach(b => {
        on(b, 'pointermove', e => {
          const r = b.getBoundingClientRect()
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .3}px`
        })
        on(b, 'pointerleave', () => { b.style.translate = '' })
      })
    }

    return () => { off.forEach(f => f()); ctx.revert() }
  }, [path])
}
