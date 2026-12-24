import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function About() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Think</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>for</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>yourself</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>while</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>AI</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>keeps</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>changing.</span>
</h1>
<p>A research effort that links proof, personal growth and fresh possibilities.</p>
<div className="tags">
<span>Proof</span>
<span>Questioning</span>
<span>Openness</span>
<span>Accountability</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>What we stand by</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Proof comes before publicity</h3>
<p>Keep facts apart from promises.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Questions from every field</h3>
<p>Tech, the economy, legal matters and people.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Unbiased and open</h3>
<p>Be open about limits, assumptions and competing interests.</p>
</div>
<div className="card">
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>Careful participation</h3>
<p>Respect privacy and permission, give proper credit and talk constructively.</p>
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
