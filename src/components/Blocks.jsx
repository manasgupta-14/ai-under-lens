import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Robot from './Robot.jsx'

export const Hero = ({ eyebrow, title, text }) => (
  <section className="hero"><div className="wrap hero-grid">
    <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{text}</p></div>
    <Robot name={eyebrow} />
  </div></section>
)

export const Section = ({ alt, className = '', children }) => (
  <section className={`${alt ? 'alt ' : ''}${className}`}><div className="wrap">{children}</div></section>
)

export const Heading = ({ eyebrow, title, side }) => (
  <div className={side ? 'head split' : 'head'}>
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>
    {side && <p>{side}</p>}
  </div>
)

// items: [title, text, icon?, linkLabel?, linkTo?]
export const Cards = ({ items, cols = 3 }) => (
  <div className={`grid c${cols}`}>{items.map(([title, text, , label, to]) => (
    <article className="card" key={title}>
      <Icon name={title} />
      <h3>{title}</h3><p>{text}</p>
      {label && <Link className="more" to={to}>{label}</Link>}
    </article>
  ))}</div>
)

// items: [small label, title, text]
export const Steps = ({ items }) => (
  <ol className="steps">{items.map(([tag, title, text]) => (
    <li key={title}><Icon name={title} /><small>{tag}</small><h3>{title}</h3><p>{text}</p></li>
  ))}</ol>
)

export const Note = ({ children }) => <div className="note">{children}</div>

export const Join = ({ title, text, label, to, alt }) => (
  <Section alt={alt}><div className="join">
    <div><h2>{title}</h2><p>{text}</p></div><Link className="btn" to={to}>{label}</Link>
  </div></Section>
)
