import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV = [["about", "Who We Are"], ["research", "Our Studies"], ["conversations", "Dialogues"], ["young-researchers", "Student Scholars"], ["universities", "Campuses"], ["industry", "Businesses"], ["refer", "Recommend"], ["contact", "Reach Us"], ["apply", "Join In"]]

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
<span>AI Under Lens<small>TEST BEFORE TRUST</small>
</span>
</Link>
          <nav className={open ? 'open' : ''}>
            {NAV.map(([to, label]) => <NavLink key={to} to={'/' + to} className={to === 'apply' ? 'join-btn' : undefined}>{label}</NavLink>)}
          </nav>
          <button id="menu" className="ghost" aria-label="Navigation" onClick={() => setOpenAt(open ? null : pathname)}>☰</button>
        </div>
      </header>
      <button id="theme" className="ghost" aria-label="Change colour mode" onClick={toggleTheme}>◐</button>
    </>
  )
}
