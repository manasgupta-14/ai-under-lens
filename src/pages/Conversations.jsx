import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function Conversations() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Good</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>ideas</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>need</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>time</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>to</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>be</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>talked</span>{" "}<span className="w" style={{animationDelay:"0.63s"}}>through.</span>
</h1>
<p>A series for startup founders, tech heads, scholars and professionals. It is still taking shape.</p>
<div className="tags">
<span>Startup makers</span>
<span>Scholars</span>
<span>Working experts</span>
<span>Decision makers</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Past the sales talk</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Which issue counts?</h3>
<p>Who faces this, and what other options do they have?</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>How is this approach any different?</h3>
<p>The way technology and business conditions affect results.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Which things deserve doubt?</h3>
<p>Weak points, unexpected findings and duties.</p>
</div>
</div>
</div>
</section>
<section className="alt">
<div className="wrap">
<h2>How you can join in</h2>
<div className="grid">
<div className="card">
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>Offer your view</h3>
<p>A short, pointed reply in writing.</p>
</div>
<div className="card">
<Icon d="M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6" />
<h3>Talk through an issue</h3>
<p>A brief first chat.</p>
</div>
<div className="card">
<Icon d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />
<h3>Check a finding</h3>
<p>Comments on a question under study.</p>
</div>
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Swap what you know</h3>
<p>A talk or meeting fixed by mutual consent.</p>
</div>
</div>
</div>
</section>
<section className="join">
<div className="wrap">
<div className="joinbox">
<div>
<h2>Is there a curious student you know?</h2>
<p>A single referral might help a person explore a field, build a skill or spot a path that was new to them.</p>
</div>
<Link className="btn" to="/refer">Recommend a student</Link>
</div>
</div>
</section>
    </>
  )
}
