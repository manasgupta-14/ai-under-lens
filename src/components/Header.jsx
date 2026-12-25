import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV = [["about", "About"], ["research", "Research"], ["conversations", "Conversations"], ["young-researchers", "Young Researchers"]]
const WORK = [["universities", "Universities"], ["industry", "Industry"], ["researchers", "Researchers and academics"], ["refer", "Refer a student"]]

export default function Header() {
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState(null)
  const [small, setSmall] = useState(false)
  const open = openAt === pathname

  useEffect(() => {
    const f = () => setSmall(scrollY > 40)
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  function toggleTheme() {
    const root = document.documentElement
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = t
    try { localStorage.setItem('mode', t) } catch { /* storage blocked */ }
    dispatchEvent(new Event('themechange'))
  }

  return (
    <>
      <header className={small ? 'small' : ''}>
        <div className="wrap bar">
          <Link className="logo" to="/">
<svg viewBox="0 0 40 40" aria-hidden="true">
<circle className="ring" cx="20" cy="20" r="17"/>
<circle cx="20" cy="20" r="11" opacity=".4"/>
<circle className="dot" cx="20" cy="20" r="6"/>
</svg>
<span>AI Under Lens<small>BEYOND THE CLAIMS</small>
</span>
</Link>
          <nav className={open ? 'open' : ''}>
            {NAV.map(([to, label]) => <NavLink key={to} to={'/' + to}>{label}</NavLink>)}
            <div className="drop">
              <span tabIndex="0">Work with us ▾</span>
              <div>{WORK.map(([to, label]) => <NavLink key={to} to={'/' + to} onClick={e => e.currentTarget.blur()}>{label}</NavLink>)}</div>
            </div>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/apply" className="join-btn">Apply</NavLink>
          </nav>
          <button id="menu" className="ghost" aria-label="Navigation" onClick={() => setOpenAt(open ? null : pathname)}>☰</button>
        </div>
      </header>
      <button id="theme" className="ghost" aria-label="Change colour mode" onClick={toggleTheme}>◐</button>
    </>
  )
}
