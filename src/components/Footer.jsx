import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
<div className="wrap cols">
<div>
<Link className="logo" to="/">
<svg viewBox="0 0 40 40" aria-hidden="true">
<circle className="ring" cx="20" cy="20" r="17"/>
<circle cx="20" cy="20" r="11" opacity=".4"/>
<circle className="dot" cx="20" cy="20" r="6"/>
</svg>
<span>AI Under Lens<small>TEST BEFORE TRUST</small>
</span>
</Link>
<p>We bring together unbiased research, industry viewpoints and new talent, linking ideas, people and chances that headlines miss.</p>
</div>
<div>
<h4>Discover</h4>
<Link to="/about">Who We Are</Link>
<Link to="/research">Studies &amp; Insights</Link>
<Link to="/conversations">Dialogues with Leaders</Link>
<Link to="/young-researchers">Student Scholar Track</Link>
</div>
<div>
<h4>Get Involved</h4>
<Link to="/universities">Campus Tie-ups</Link>
<Link to="/industry">Business Involvement</Link>
<Link to="/apply">Student Sign-up</Link>
<Link to="/refer">Recommend a Scholar</Link>
<Link to="/contact">Reach Us</Link>
</div>
</div>
<div className="wrap base">
<span>© 2026 AI Under Lens</span>
<span>An early-stage effort · Gurugram, India</span>
</div>
      <div className="giant" aria-hidden="true">AI Under Lens ◎ AI Under Lens ◎ </div>
    </footer>
  )
}
