import { useEffect, useRef, useState } from 'react'
import { calm } from '../calm.js'

const SETS = [['Our AI knows it all.','how far does “all” really go?','look for trials, references and weak spots.','away from the slogan, towards proof.','Request evidence: who ran the test, on what, and where did it break?'],['Our system carries zero risk.','who is protected, and from what?','check outside reviews and records of failures.','from a vague promise to risks we can test.','Find out who inspected it and what dangers are still unsolved.'],['Any company can use it with success.','which firms have really tried it?','weigh outcomes, spending and setbacks.','from big words to actual examples.','Request real examples by name, the price and the source of the figures.']]
const STEPS = ['Thinking', 'Planning', 'Redirecting']
const full = s => ({ ask: s[0], state: 'Check finished', log: STEPS.map((n, i) => n + ': ' + s[i + 1]), end: s[4] })

export default function Mac() {
  const ref = useRef(null)
  const [mode, setMode] = useState('')
  const [v, setV] = useState(full(SETS[0]))

  useEffect(() => {
    if (calm()) return
    let alive = true
    const wait = ms => new Promise(r => setTimeout(r, ms))
    const set = p => { if (!alive) throw new Error('stop'); setV(o => ({ ...o, ...p })) }
    const type = async (t, fn, speed = 24) => {
      for (let i = 1; i <= t.length; i++) { set(fn(t.slice(0, i))); await wait(speed) }
    }
    const run = async () => {
      for (let n = 0; alive; n++) {
        const s = SETS[n % SETS.length], log = []
        set({ ask: '', state: '', log: [], end: '' })
        await type(s[0], x => ({ ask: x }), 45)
        for (const [k, name] of STEPS.entries()) {
          set({ state: name + '…' }); await wait(900)
          await type(name + ': ' + s[k + 1], x => ({ log: [...log, x] }))
          log.push(name + ': ' + s[k + 1])
        }
        set({ state: 'Check finished' })
        await type(s[4], x => ({ end: x }))
        await wait(3800)
      }
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); run().catch(() => {}) }
    }, { threshold: .3 })
    io.observe(ref.current)
    return () => { alive = false; io.disconnect() }
  }, [])

  useEffect(() => {
    const key = e => e.key === 'Escape' && setMode(m => m === 'max' ? '' : m)
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  return (
    <div className={'mac ' + mode} ref={ref}>
      <div className="screen">
        <div className="top">
          <button type="button" aria-label="Shut this panel" onClick={() => setMode('closed')}>×</button>
          <button type="button" aria-label="Shrink this panel" onClick={() => setMode('min')}>−</button>
          <button type="button" aria-label="Change panel size" onClick={() => setMode(m => m === 'max' ? '' : 'max')}>+</button>
          <span>A sample check by AI Under Lens</span>
        </div>
        <div className="chat">
          <p className="ask">{v.ask}</p>
          <p className={v.state.endsWith('…') ? 'state busy' : 'state'}>{v.state}</p>
          <ul className="log">{v.log.map((t, i) => <li key={i}>{t}</li>)}</ul>
          <p className="verdict">{v.end}</p>
        </div>
        <button type="button" className="reopen" onClick={() => setMode('')}>View the check</button>
      </div>
    </div>
  )
}
