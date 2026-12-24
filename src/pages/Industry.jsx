import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function Industry() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>Link</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>your</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>experience</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>with</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>rising</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>talent.</span>
</h1>
<p>Meant for founders, chief executives, tech chiefs, investors, scholars and professionals.</p>
<div className="tags">
<span>Live issues</span>
<span>Viewpoints</span>
<span>Comments</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Add value by sharing what you know</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Propose a topic to study</h3>
<p>Share a genuine problem from your field.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Offer your view</h3>
<p>Either written or spoken.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Look over a research proposal</h3>
<p>Comment on work that is still developing.</p>
</div>
</div>
</div>
</section>
<section className="alt">
<div className="wrap">
<h2>Let us know what interests you</h2>
<Form>
<label>Your name<input name="Full name" type="text" required />
</label>
<label>Mail address<input name="Email" type="email" required />
</label>
<label>Company or group<input name="Organization" type="text" required />
</label>
<label>Your position<input name="Role" type="text" required />
</label>
<label>How to take part<select name="Engagement" required>
<option value="">Select an option</option>
<option>Put forward an issue</option>
<option>Offer your view</option>
<option>Assess a proposal</option>
</select>
</label>
<label>Field that draws you<textarea name="Area of interest" rows="4" required>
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
