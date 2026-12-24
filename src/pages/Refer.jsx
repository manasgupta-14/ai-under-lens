import { Link } from 'react-router-dom'
import Net from '../components/Net.jsx'

export default function Refer() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>A</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>single</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>referral</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>can</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>redirect</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>a</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>person's</span>{" "}<span className="w" style={{animationDelay:"0.63s"}}>path.</span>
</h1>
<p>Pass the sign-up page to a student and leave the choice to them.</p>
<div className="tags">
<span>Recommend a learner</span>
<span>Pass on the link</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Recommend a student</h2>
<p>Forward this link. Students fill in their own information.</p>
<br />
<Link className="btn" to="/apply">Go to the sign-up page</Link>
</div>
</section>
<section className="join">
<div className="wrap">
<div className="joinbox">
<div>
<h2>Is there a curious student you know?</h2>
<p>A single referral might help a person explore a field, build a skill or spot a path that was new to them.</p>
</div>
<Link className="btn" to="/apply">Recommend a student</Link>
</div>
</div>
</section>
    </>
  )
}
