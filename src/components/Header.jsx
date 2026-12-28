import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'

const NAV = [['/about/', 'About'], ['/research/', 'Research'], ['/leadership/', 'Conversations'], ['/yrp/', 'Young Researchers'],
  ['/universities/', 'Universities'], ['/industry/', 'Industry'], ['/refer/', 'Refer'], ['/contact/', 'Contact']]

export default function Header() {
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState(null)
  const open = openAt === pathname
  return (
    <header>
      <div className="wrap bar">
        <Logo />
        <button type="button" className="menu" aria-label="Navigation" aria-expanded={open} onClick={() => setOpenAt(open ? null : pathname)}>☰</button>
        <nav className={open ? 'open' : ''}>
          {NAV.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpenAt(null)}>{label}</NavLink>)}
          <Link className={'apply' + (pathname.startsWith('/apply') ? ' here' : '')} to="/apply/" onClick={() => setOpenAt(null)}>Apply</Link>
        </nav>
      </div>
    </header>
  )
}
