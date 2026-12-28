import { createElement, useEffect, useRef, useState } from 'react'
import { HERO } from '../heroData.js'
import { calm } from '../calm.js'

// The robot with the page's options around it: it points right, left, right… and the option lights up
export default function Robot({ name }) {
  const items = HERO[name] ?? []
  const ref = useRef(null)
  const bot = useRef(null)
  const [ready, setReady] = useState(false)
  const [at, setAt] = useState(-1) // -1: still waving hello
  const [held, setHeld] = useState(false)

  useEffect(() => {
    let gone = false
    // the 3D library loads separately, so page text appears without waiting for it
    import('../robot.js').then(({ createRobot }) => {
      if (gone) return
      bot.current = createRobot(ref.current, { still: calm() })
      setReady(true)
    }).catch(err => console.warn('3D robot unavailable', err))
    return () => { gone = true; bot.current?.destroy(); bot.current = null }
  }, [])

  useEffect(() => {
    if (held || !items.length || (calm() && at >= 0)) return
    const t = setTimeout(() => setAt(a => (a + 1) % items.length), at < 0 ? (calm() ? 0 : 2200) : 2800)
    return () => clearTimeout(t)
  }, [at, held, items.length])

  // even options sit on the right, odd ones on the left, stepping downwards
  const place = i => ({ side: i % 2 ? -1 : 1, level: items.length > 1 ? i / (items.length - 1) : .5 })

  useEffect(() => {
    if (!ready || at < 0) return
    const { side, level } = place(at)
    bot.current?.point(side, 1 - level * 2)
  })

  return (
    <div className={ready ? 'stage ready' : 'stage'} aria-hidden="true">
      <div className="robot" ref={ref} />
      <ul onPointerLeave={() => setHeld(false)}>
        {items.map(([label, icon], i) => {
          const { side, level } = place(i)
          return (
            <li key={label} className={`${side > 0 ? 'r' : 'l'}${i === at ? ' on' : ''}`} style={{ '--y': level, '--i': i }}
              onPointerEnter={() => { setAt(i); setHeld(true) }}>
              <span>{createElement(icon, { strokeWidth: 1.8 })}</span><b>{label}</b>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
