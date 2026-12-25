import { useEffect, useRef } from 'react'
import { calm } from '../calm.js'

// Left-right timeline: each step slides in from its own side on scroll
export default function Zigzag({ items }) {
  const ref = useRef(null)
  useEffect(() => {
    const list = ref.current, rows = [...list.children]
    if (calm()) { rows.forEach(r => r.classList.add('show')); list.style.setProperty('--fill', '100%'); return }
    const move = () => {
      const line = innerHeight * .78, box = list.getBoundingClientRect()
      rows.forEach(r => r.classList.toggle('show', r.getBoundingClientRect().top < line))
      list.style.setProperty('--fill', Math.max(0, Math.min(100, (line - box.top) / box.height * 100)) + '%')
    }
    addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); move()
    return () => { removeEventListener('scroll', move); removeEventListener('resize', move) }
  }, [])
  return (
    <ol className="zig" ref={ref}>
      {items.map(([title, text, tag], i) => (
        <li key={title}>
          <span className="node">{i + 1}</span>
          <div className="box">{tag && <small>{tag}</small>}<h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  )
}
