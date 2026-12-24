import { Link } from 'react-router-dom'
import Count from '../components/Count.jsx'
import Icon from '../components/Icon.jsx'
import Mac from '../components/Mac.jsx'
import Net from '../components/Net.jsx'
import Orbit from '../components/Orbit.jsx'
import Timeline from '../components/Timeline.jsx'

export default function Home() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap split">
<div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Don't</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>stop</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>at</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>the</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>promise.</span>
</h1>
<p>See what AI firms are making, the issues they tackle and where things are heading.</p>
<Link className="btn" to="/research">See our studies</Link> <Link className="btn ghost" to="/young-researchers">Student Scholar Track</Link>
</div>
<Orbit />
</div>
</section>
<div className="tape">
<div>
<span>Which issue counts?</span>
<span>Who checked this?</span>
<span>What proof exists?</span>
<span>Where does it fall short?</span>
<span>Whom does it touch?</span>
<span>Can we rely on it?</span>
<span>Which issue counts?</span>
<span>Who checked this?</span>
<span>What proof exists?</span>
<span>Where does it fall short?</span>
<span>Whom does it touch?</span>
<span>Can we rely on it?</span>
</div>
</div>
<div className="tape rev" aria-hidden="true">
<div>
<span>Which issue counts?</span>
<span>Who checked this?</span>
<span>What proof exists?</span>
<span>Where does it fall short?</span>
<span>Whom does it touch?</span>
<span>Can we rely on it?</span>
<span>Which issue counts?</span>
<span>Who checked this?</span>
<span>What proof exists?</span>
<span>Where does it fall short?</span>
<span>Whom does it touch?</span>
<span>Can we rely on it?</span>
</div>
</div>
<section>
<div className="wrap">
<div className="typebox">
<h2>Test a claim up close</h2>
<Mac />
</div>
</div>
</section>
<section className="alt">
<div className="wrap stats">
<div>
<Count n={6} />
<p>angles of research</p>
</div>
<div>
<Count n={12} />
<p>week student journey, as planned</p>
</div>
<div>
<Count n={4} />
<p>to 6 hours weekly, along with your studies</p>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Good questions make the difference</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Study and insight</h3>
<p>Learn what succeeds, what fails and what calls for a closer look.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Talks with leaders</h3>
<p>Builders, scholars and working professionals offer opinions backed by evidence.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>New ideas and openings</h3>
<p>Real sector problems, fresh thinking and innovation done with care.</p>
</div>
</div>
</div>
</section>
<Timeline />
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
