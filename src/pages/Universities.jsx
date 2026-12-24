import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function Universities() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Bring</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>classrooms</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>closer</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>to</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>how</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>industry</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>really</span>{" "}<span className="w" style={{animationDelay:"0.63s"}}>works.</span>
</h1>
<p>An early-stage invite. We decide the extent and credit together.</p>
<div className="tags">
<span>Spreading the word</span>
<span>Campus projects</span>
<span>Shared studies</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Work with us in three ways</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Ally for spreading the word</h3>
<p>Tell keen students about the programme.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Teaching ally</h3>
<p>Match projects to your academic goals.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Study ally</h3>
<p>Shared studies, papers and new-idea projects.</p>
</div>
</div>
</div>
</section>
<section className="alt">
<div className="wrap">
<h2>Begin a chat</h2>
<Form>
<label>Your name<input name="Full name" type="text" required />
</label>
<label>Mail address<input name="Email" type="email" required />
</label>
<label>College or institute<input name="Institution" type="text" required />
</label>
<label>Job title<input name="Designation" type="text" required />
</label>
<label>Way of joining<select name="Participation" required>
<option value="">Select an option</option>
<option>Ally for spreading the word</option>
<option>Teaching ally</option>
<option>Study ally</option>
</select>
</label>
<label>Which option interests you?<textarea name="Which option interests you?" rows="4" required>
</textarea>
</label>
<label className="ck">
<input type="checkbox" required />I won't share any private or sensitive details.</label>
<button>Submit details</button>
</Form>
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
