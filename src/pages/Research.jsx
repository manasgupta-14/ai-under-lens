import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Net from '../components/Net.jsx'

export default function Research() {
  const [filter, setFilter] = useState('All')
  return (
    <>
<section className="hero">
<Net />
<div className="wrap">
<div className="pill">An early-stage effort based in Gurugram, India</div>
<h1>
<span className="w" style={{animationDelay:"0.00s"}}>What</span>{" "}<span className="w" style={{animationDelay:"0.09s"}}>are</span>{" "}<span className="w" style={{animationDelay:"0.18s"}}>people</span>{" "}<span className="w" style={{animationDelay:"0.27s"}}>creating,</span>{" "}<span className="w" style={{animationDelay:"0.36s"}}>and</span>{" "}<span className="w" style={{animationDelay:"0.45s"}}>why</span>{" "}<span className="w" style={{animationDelay:"0.54s"}}>should</span>{" "}<span className="w" style={{animationDelay:"0.63s"}}>anyone</span>{" "}<span className="w" style={{animationDelay:"0.72s"}}>care?</span>
</h1>
<p>Topics and openings we plan to study using proof.</p>
<div className="tags">
<span>Frame</span>
<span>Dig</span>
<span>Judge</span>
<span>Combine</span>
</div>
</div>
</section>
<section className="">
<div className="wrap">
<h2>AI seen from six angles</h2>
<div className="grid">
<div className="card">
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Tech and new ideas</h3>
<p>New AI tools, models, agents and what they can do.</p>
</div>
<div className="card">
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>Commerce and money matters</h3>
<p>How they earn, who uses them, their worth and unmet needs.</p>
</div>
<div className="card">
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>Safety and reliability</h3>
<p>Safety, personal data, threats and the ability to recover.</p>
</div>
<div className="card">
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>Rules and oversight</h3>
<p>Rules, answerability, ethics and careful use.</p>
</div>
<div className="card">
<Icon d="M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6" />
<h3>Effect on people and society</h3>
<p>How AI shows up in learning, jobs, health and daily life.</p>
</div>
<div className="card">
<Icon d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />
<h3>Startups and ventures</h3>
<p>Open problems and untapped chances.</p>
</div>
</div>
</div>
</section>
<section className="alt">
<div className="wrap">
<h2>Moving from a doubt to proof</h2>
<ol className="steps">
<li>
<h3>Frame</h3>
<p>Identify who is affected and why it counts.</p>
</li>
<li>
<h3>Dig</h3>
<p>Go through manuals, reliable studies and public claims.</p>
</li>
<li>
<h3>Judge</h3>
<p>Weigh strengths, shortfalls and assumptions side by side.</p>
</li>
<li>
<h3>Combine</h3>
<p>Write it up with sources, warnings and what remains unanswered.</p>
</li>
</ol>
</div>
</section>
<section className="">
<div className="wrap">
<h2>Topics to dig into</h2>
<div className="chips">
<button type="button" className={filter === 'All' ? '' : 'ghost'} onClick={() => setFilter('All')}>Everything</button>
<button type="button" className={filter === 'Technology' ? '' : 'ghost'} onClick={() => setFilter('Technology')}>Tech</button>
<button type="button" className={filter === 'Business' ? '' : 'ghost'} onClick={() => setFilter('Business')}>Commerce</button>
<button type="button" className={filter === 'Trust' ? '' : 'ghost'} onClick={() => setFilter('Trust')}>Reliability</button>
<button type="button" className={filter === 'Society' ? '' : 'ghost'} onClick={() => setFilter('Society')}>People</button>
</div>
<div className="grid">
<div className="card" hidden={filter !== 'All' && filter !== 'Technology'}>
<Icon d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11" />
<h3>Taking AI agents from a showcase to real use</h3>
<p>Planned result: a short comparison of abilities</p>
</div>
<div className="card" hidden={filter !== 'All' && filter !== 'Business'}>
<Icon d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
<h3>How one selected sector is taking up AI</h3>
<p>Planned result: an insight report on the sector</p>
</div>
<div className="card" hidden={filter !== 'All' && filter !== 'Trust'}>
<Icon d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4" />
<h3>When can people rely on an AI product?</h3>
<p>Planned result: a note on risks and oversight</p>
</div>
<div className="card" hidden={filter !== 'All' && filter !== 'Society'}>
<Icon d="M10 3a7 7 0 1 0 .1 0M15 15l6 6" />
<h3>How AI is reshaping the way we learn</h3>
<p>Planned result: a brief on effects on people</p>
</div>
<div className="card" hidden={filter !== 'All' && filter !== 'Business'}>
<Icon d="M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6" />
<h3>Spotting business openings others miss</h3>
<p>Planned result: a review of the opportunity</p>
</div>
<div className="card" hidden={filter !== 'All' && filter !== 'Trust'}>
<Icon d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />
<h3>Where careful AI oversight fits in</h3>
<p>Planned result: a combined summary of research</p>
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
