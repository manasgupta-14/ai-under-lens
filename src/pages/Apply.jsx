import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'
import Net from '../components/Net.jsx'

export default function Apply() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Start</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>exploring</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>research.</span>
</h1>
<p>Joining is optional and carries no payment. The plan runs 12 weeks, needing roughly 4–6 hours weekly next to your degree.</p>
<div className="tags">
<span>Your choice</span>
<span>No stipend</span>
<span>Three months</span>
<span>Every stream</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Sign-up for students</h2>
<Form>
<label>Your name<input name="Full name" type="text" required />
</label>
<label>Mail address<input name="Email" type="email" required />
</label>
<label>Where you study<input name="College or university" type="text" required />
</label>
<label>Course<input name="Degree" type="text" required />
</label>
<label>Which year are you in<select name="Year of study" required>
<option value="">Select an option</option>
<option>1</option>
<option>2</option>
<option>3</option>
<option>4</option>
<option>5</option>
</select>
</label>
<label>Field you'd like to study<select name="Research interest" required>
<option value="">Select an option</option>
<option>Tech</option>
<option>Commerce</option>
<option>Safety</option>
<option>Legal</option>
<option>People</option>
<option>Startups and ventures</option>
</select>
</label>
<label>What makes you want to join?<textarea name="What makes you want to join?" rows="4" required>
</textarea>
</label>
<label>Name a practical problem you'd like to study<textarea name="Name a practical problem you'd like to study" rows="4" required>
</textarea>
</label>
<label>Time per week<select name="Weekly hours" required>
<option value="">Select an option</option>
<option>Less than 4</option>
<option>4–6</option>
<option>More than 6</option>
</select>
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
