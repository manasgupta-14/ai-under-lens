import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Net from './Net.jsx'

const D = ["M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11", "M4 20V10M10 20V4M16 20v-7M22 20H2", "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4", "M10 3a7 7 0 1 0 .1 0M15 15l6 6", "M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6", "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"]

export const Words = ({ text }) => text.split(' ').map((w, i) => <span key={i}><span className="w" style={{ animationDelay: (i * 0.09).toFixed(2) + 's' }}>{w}</span>{" "}</span>)

export const Hero = ({ pill, title, text, tags = [], children }) => (
  <section className="hero"><Net /><div className="wrap">
    <div className="pill">{pill}</div><h1><Words text={title} /></h1><p>{text}</p>
    <div className="tags">{tags.map(t => <span key={t}>{t}</span>)}</div>{children && <p>{children}</p>}
  </div></section>
)

export const Cards = ({ items }) => (
  <div className={'grid n' + items.length}>{items.map(([h, p, label, to], i) => (
    <div className="card" key={h}><Icon d={D[i % D.length]} /><h3>{h}</h3><p>{p}</p>{label && <Link className="more" to={to}>{label}<i aria-hidden="true">→</i></Link>}</div>
  ))}</div>
)

export const Join = ({ title, text, label, to }) => (
  <section className="join"><div className="wrap"><div className="joinbox">
    <div><h2>{title}</h2><p>{text}</p></div><Link className="btn" to={to}>{label}</Link>
  </div></div></section>
)

export const Section = ({ title, intro, alt, mid, id, children }) => (
  <section id={id} className={(alt ? 'alt ' : '') + (mid ? 'mid' : '')}><div className="wrap">
    <h2>{title}</h2>{intro && <><p>{intro}</p><br /></>}{children}
  </div></section>
)
