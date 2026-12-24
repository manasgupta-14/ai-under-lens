import { useEffect, useRef, useState } from 'react'
import { calm } from '../calm.js'

export default function Count({ n }) {
  const ref = useRef(null)
  const [v, setV] = useState(n)
  useEffect(() => {
    if (calm()) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const s = performance.now()
      const f = t => {
        const k = Math.max(0, Math.min(1, (t - s) / 1400))
        setV(Math.round(n * k))
        if (k < 1) raf = requestAnimationFrame(f)
      }
      f(s)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [n])
  return <b ref={ref}>{v}</b>
}
