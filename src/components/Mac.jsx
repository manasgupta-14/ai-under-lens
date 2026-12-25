import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { calm } from '../calm.js'

const SETS = [['AI detectors are reliable?', 'what does "reliably" mean?', 'the original studies.', 'missed AI text and wrong flags.', 'Contradicted. A detector score alone is not proof.'], ['AI tutors help students learn?', 'which kind of tutor?', 'trials with real students.', 'guided tutor and open chatbot.', 'It depends on the design.'], ['AI makes developers faster?', 'faster at which task?', 'two different trials.', 'small task and own projects.', 'Not always.']]
const STEPS = ['Ask', 'Read', 'Test']
const full = s => ({ ask: s[0], state: 'Draft check', log: STEPS.map((n, i) => n + ': ' + s[i + 1]), end: s[4] })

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
        set({ state: 'Draft check' })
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
          <button type="button" data-w="min" aria-label="Shrink this panel" onClick={() => setMode('min')}>−</button>
          <button type="button" data-w="max" aria-label="Change panel size" onClick={() => setMode(m => m === 'max' ? '' : 'max')}>+</button>
          <span>A draft check by AI Under Lens</span>
        </div>
        <div className="chat">
          <p className="ask">{v.ask}</p>
          <p className={v.state.endsWith('…') ? 'state busy' : 'state'}>{v.state}</p>
          <ul className="log">{v.log.map((t, i) => <li key={i}>{t}</li>)}</ul>
          <p className="verdict">{v.end}</p>
        </div>
        <div className="foot"><Link className="more" to="/claim-check">See all claim checks<i aria-hidden="true">→</i></Link></div>
        <button type="button" className="reopen" onClick={() => setMode('')}>View the check</button>
      </div>
    </div>
  )
}
