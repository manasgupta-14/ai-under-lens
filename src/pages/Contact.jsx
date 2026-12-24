import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'
import Net from '../components/Net.jsx'

export default function Contact() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Let's</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>find</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>out</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>as</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>a</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>team.</span>
</h1>
<p>Write to us about research, college tie-ups, industry involvement or student enrolment.</p>
<div className="tags">
<span>Our Studies</span>
<span>Campus</span>
<span>Businesses</span>
<span>Student Scholars</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Write to us</h2>
<Form>
<label>Your name<input name="Full name" type="text" required />
</label>
<label>Mail address<input name="Email" type="email" required />
</label>
<label>Subject<select name="Topic" required>
<option value="">Select an option</option>
<option>Our Studies</option>
<option>Campus</option>
<option>Businesses</option>
<option>Student Scholars</option>
</select>
</label>
<label>Your note<textarea name="Message" rows="4" required>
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
