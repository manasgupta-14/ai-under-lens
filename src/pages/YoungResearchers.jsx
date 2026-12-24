import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function YoungResearchers() {
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>A</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>degree</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>alone</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>isn't</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>enough</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>for</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>what</span>{" "}<span className="w" style={{animationDelay:"0.63s"}}>lies</span>{" "}<span className="w" style={{animationDelay:"0.72s"}}>ahead.</span>
</h1>
<p>Joining is optional and carries no payment. The plan runs 12 weeks, needing roughly 4–6 hours weekly next to your degree.</p>
<div className="tags">
<span>Three months</span>
<span>4–6 hrs weekly</span>
<span>Work samples</span>
<span>Proof of completion</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>What's in it for you</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>A look inside industry</h3>
<p>Actual firms, their products and their hurdles.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>A body of work</h3>
<p>Projects that reveal your way of reasoning.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>A clearer career path</h3>
<p>Areas that suit what you're good at.</p>
</div>
<div className="card">
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>Contacts</h3>
<p>Fellow students and professionals, when chances come up.</p>
</div>
</div>
</div>
</section>
<section className="alt">
<div className="wrap">
<h2>The 12-week plan</h2>
<ol className="steps">
<li>
<h3>Weeks 1–2: discover</h3>
<p>Get to know research methods and pick your topic.</p>
</li>
<li>
<h3>Weeks 3–6: dig in</h3>
<p>Collect material and put together an organised analysis.</p>
</li>
<li>
<h3>Weeks 7–12: create</h3>
<p>Improve your results using feedback and finish your final work.</p>
</li>
<li>
<h3>Once the pilot ends, keep going</h3>
<p>Collect your certificate and, if both sides agree, plan what follows.</p>
</li>
</ol>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Pick an angle</h2>
<div className="grid">
<div className="card">
<Icon d="M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6" />
<h3>Tech and new ideas</h3>
<p>New AI tools, models, agents and what they can do.</p>
</div>
<div className="card">
<Icon d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />
<h3>Commerce and money matters</h3>
<p>How they earn, who uses them, their worth and unmet needs.</p>
</div>
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Safety and reliability</h3>
<p>Safety, personal data, threats and the ability to recover.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Rules and oversight</h3>
<p>Rules, answerability, ethics and careful use.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Effect on people and society</h3>
<p>How AI shows up in learning, jobs, health and daily life.</p>
</div>
<div className="card">
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>Startups and ventures</h3>
<p>Open problems and untapped chances.</p>
</div>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Student queries</h2>
<details>
<summary>Who is eligible?</summary>
<p>Open to any undergraduate stream. Prior jobs or AI know-how aren't required.</p>
</details>
<details>
<summary>Do I get paid?</summary>
<p>At first, taking part is by choice and unpaid.</p>
</details>
<details>
<summary>How are students chosen?</summary>
<p>You show interest, try a small reasoning task, talk with us to check the fit and go through the terms.</p>
</details>
<details>
<summary>What proof of completion do I get?</summary>
<p>Finish the programme and you receive an AI Under Lens Research Experience Certificate.</p>
</details>
<p>
<br />
<Link className="btn" to="/apply">Join In</Link>
</p>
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
