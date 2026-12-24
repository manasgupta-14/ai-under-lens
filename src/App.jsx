import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { calm } from './calm.js'
import usePageEffects from './usePageEffects.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Apply from './pages/Apply.jsx'
import Contact from './pages/Contact.jsx'
import Conversations from './pages/Conversations.jsx'
import Industry from './pages/Industry.jsx'
import Refer from './pages/Refer.jsx'
import Research from './pages/Research.jsx'
import Universities from './pages/Universities.jsx'
import YoungResearchers from './pages/YoungResearchers.jsx'

const TITLES = {"/": "Test before you trust | AI Under Lens", "/about": "Who We Are | AI Under Lens", "/apply": "Join In | AI Under Lens", "/contact": "Reach Us | AI Under Lens", "/conversations": "Dialogues | AI Under Lens", "/industry": "Businesses | AI Under Lens", "/refer": "Recommend | AI Under Lens", "/research": "Our Studies | AI Under Lens", "/universities": "Campuses | AI Under Lens", "/young-researchers": "Student Scholars | AI Under Lens"}

export default function App() {
  const { pathname } = useLocation()
  usePageEffects(pathname)
  const [intro, setIntro] = useState(() => {
    try { return !calm() && !sessionStorage.getItem('intro') } catch { return false }
  })
  useEffect(() => {
    if (!intro) return
    try { sessionStorage.setItem('intro', '1') } catch { /* storage blocked */ }
    const t = setTimeout(() => setIntro(false), 1700)
    return () => clearTimeout(t)
  }, [intro])
  useEffect(() => { document.title = TITLES[pathname] ?? TITLES['/']; scrollTo(0, 0) }, [pathname])
  return (
    <>
      <div id="prog" />
      {intro && <div className="iris" />}
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/industry" element={<Industry />} />
          <Route path="/refer" element={<Refer />} />
          <Route path="/research" element={<Research />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/young-researchers" element={<YoungResearchers />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
