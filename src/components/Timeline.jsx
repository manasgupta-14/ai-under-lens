import { useEffect, useRef } from 'react'
import { calm } from '../calm.js'

export default function Timeline() {
  const ref = useRef(null)
  useEffect(() => {
    if (calm()) return
    const pin = ref.current, stage = pin.querySelector('.stage'), list = pin.querySelector('.tl')
    const items = [...list.children], half = pin.querySelectorAll('.campus>div')
    pin.classList.add('vert'); pin.style.height = (items.length + 1) * 80 + 100 + 'vh'
    const cl = v => Math.max(0,Math.min(1,v)),set=()=>{const r=pin.getBoundingClientRect(),x=cl(-r.top/(r.height-innerHeight))*items.length,s=cl((x-.15)/.75),t=Math.min(items.length-1,Math.max(0,x-1)),k=Math.floor(t),pos=k+cl((t-k-.2)/.6),V=stage.clientHeight,H=V*.5;
half.forEach((h,i)=>{h.style.transform=`translateX(${(i?1:-1)*s*75}%) rotate(${(i?1:-1)*s*8}deg)`;h.style.opacity=1-s});list.style.opacity=s;list.style.transform=`scale(${.55+.45*s})`;
items.forEach((li,i)=>{li.style.height=H+'px';li.style.transform=`translateY(${V/2-H/2+(i-pos)*H}px)`;li.classList.toggle('now',i===Math.round(pos));li.style.setProperty('--o',cl(1-Math.abs(i-pos))*s)});list.style.setProperty('--p',cl(t/(items.length-1))*100+'%')}
    addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); set()
    return () => { removeEventListener('scroll', set); removeEventListener('resize', set) }
  }, [])
  return (
    <section className="alt pin" ref={ref}>
      <div className="stick"><div className="wrap">
        <h2>Find your path before you graduate</h2>
        <div className="stage">
          <ol className="tl">
            <li><svg className="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V15h16v4zM6 15v-4h13v4M5 11V7h13v4"/></svg><h3>Weeks 1–2: discover</h3><p>Get to know research methods and pick your topic.</p></li>
            <li><svg className="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg><h3>Weeks 3–6: dig in</h3><p>Collect material and put together an organised analysis.</p></li>
            <li><svg className="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/></svg><h3>Weeks 7–12: create</h3><p>Improve your results using feedback and finish your final work.</p></li>
            <li><svg className="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/></svg><h3>Once the pilot ends, keep going</h3><p>Collect your certificate and, if both sides agree, plan what follows.</p></li>
          </ol>
          <div className="campus" aria-hidden="true"><div><svg className="school" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4v2h-4"/></svg></div><div><svg className="school" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4v2h-4"/></svg></div></div>
        </div>
      </div></div>
    </section>
  )
}
