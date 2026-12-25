import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { calm } from './calm.js'
import usePageEffects from './usePageEffects.js'
import Home from './pages/Home.jsx'
import ClaimCheck from './pages/ClaimCheck.jsx'
import Researchers from './pages/Researchers.jsx'
import About from './pages/About.jsx'
import Apply from './pages/Apply.jsx'
import Contact from './pages/Contact.jsx'
import Conversations from './pages/Conversations.jsx'
import Industry from './pages/Industry.jsx'
import Refer from './pages/Refer.jsx'
import Research from './pages/Research.jsx'
import Universities from './pages/Universities.jsx'
import YoungResearchers from './pages/YoungResearchers.jsx'

const META = {
  '/': ['Look beyond the claims | AI Under Lens', 'We check what AI can really do, and help students research it.'],
  '/about': ['About | AI Under Lens', 'We look before we believe.'],
  '/research': ['Research | AI Under Lens', 'What can AI really do? Questions, proof and clear answers.'],
  '/claim-check': ['Claim Check | AI Under Lens', 'You heard it. But is it true?'],
  '/conversations': ['Leadership Conversations | AI Under Lens', 'Planned talks with people who build and use AI.'],
  '/young-researchers': ['Young Researchers Program | AI Under Lens', 'A proposed 12-week unpaid research program for undergraduates.'],
  '/apply': ['Student application | AI Under Lens', 'Prepare your answers for the Young Researchers Program.'],
  '/universities': ['University Partnerships | AI Under Lens', 'Student research and joint projects with universities.'],
  '/industry': ['Share a real problem | AI Under Lens', 'Tell us a problem from your work. Help us study it.'],
  '/researchers': ['Researchers and academics | AI Under Lens', 'Study AI across subjects with us.'],
  '/refer': ['Refer a student | AI Under Lens', 'Share the program with a curious student.'],
  '/contact': ['Contact | AI Under Lens', 'Ask a question, share an idea or point out a mistake.'],
}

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
  useEffect(() => { const [title, text] = META[pathname] ?? META['/']; document.title = title; document.querySelector('meta[name="description"]')?.setAttribute('content', text); scrollTo(0, 0) }, [pathname])
  return (
    <>
      <div id="prog" />
      {intro && <div className="iris" />}
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/claim-check" element={<ClaimCheck />} />
          <Route path="/researchers" element={<Researchers />} />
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
