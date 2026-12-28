import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import useAdvanced from './useAdvanced.js'
import 'lenis/dist/lenis.css'
import useMotion from './useMotion.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Research from './pages/Research.jsx'
import Leadership from './pages/Leadership.jsx'
import YoungResearchers from './pages/YoungResearchers.jsx'
import Universities from './pages/Universities.jsx'
import Industry from './pages/Industry.jsx'
import Refer from './pages/Refer.jsx'
import Apply from './pages/Apply.jsx'
import Contact from './pages/Contact.jsx'

// [path, tab title, page]
const PAGES = [
  ['/', 'Beyond the claims', Home],
  ['/about/', 'About', About],
  ['/research/', 'Research & Intelligence', Research],
  ['/leadership/', 'Leadership Conversations', Leadership],
  ['/yrp/', 'Young Researchers Program', YoungResearchers],
  ['/universities/', 'University Partnerships', Universities],
  ['/industry/', 'Industry Participation', Industry],
  ['/refer/', 'Refer a Researcher', Refer],
  ['/apply/', 'Student Application', Apply],
  ['/contact/', 'Contact', Contact],
]

export default function App() {
  const { pathname } = useLocation()
  useMotion(pathname)
  useAdvanced(pathname)
  useEffect(() => {
    const clean = p => p.replace(/\/+$/, '')
    const page = PAGES.find(([path]) => clean(path) === clean(pathname)) ?? PAGES[0]
    document.title = `${page[1]} | AI Under Lens`
    scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return (
    <>
      <div className="wipe" aria-hidden="true"><i /><i /></div>
      <div className="progress" aria-hidden="true" />
      <Header />
      <main key={pathname}>
        <Routes>
          {PAGES.map(([path, , Page]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
