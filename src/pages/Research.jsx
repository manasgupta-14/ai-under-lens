import { useState } from 'react'
import { Hero, Section, Cards, Join } from '../components/Blocks.jsx'
import Zigzag from '../components/Zigzag.jsx'
import { Link } from 'react-router-dom'
import Count from '../components/Count.jsx'

// नाम सिर्फ़ यहाँ बदलें, cards, filter और topics तीनों में अपने-आप बदलेगा
const TECH = 'Tools & technology'
const BIZ = 'Money & business'
const TRUST = 'Safety & trust'
const LAW = 'Rules & law'
const SOCIETY = 'People & society'
const FILTERS = ['All', TECH, BIZ, TRUST, LAW, SOCIETY]

const TOPICS = [
  [TECH, 'AI agents look great in demos. Do they work every day?', 'A comparison of tools', 'Proposed'],
  [BIZ, 'Where is AI truly being used in one industry?', 'An industry report', 'Proposed'],
  [TRUST, 'Can you trust this AI product with your data?', 'A risk note', 'Proposed'],
  [SOCIETY, 'Is AI changing how students learn?', 'A short study on learners', 'Draft'],
  [BIZ, 'What problem has nobody solved well?', 'An opportunity report', 'Proposed'],
  [LAW, 'Who makes the rules for AI in a company?', 'A summary of many sources', 'Proposed'],
]

export default function Research() {
  const [filter, setFilter] = useState('All')
  return (
    <>
<Hero pill="Research" title="What can AI really do?" text="We pick one question, study the proof and share a clear answer. This helps you choose tools, teach better and find problems worth solving."><Link className="btn" to="/claim-check">See our claim checks</Link></Hero>
<section className="alt"><div className="wrap stats"><div><Count n={6} /><p>ways we look at AI</p></div></div></section>
<Section title="Six ways we look at AI">
<Cards items={[[TECH, "Does it work, and where does it break?"],
[BIZ, "Who pays for it, and what do they get?"],
[TRUST, "Is it safe? What happens to your data?"],
[LAW, "Who is responsible when it goes wrong?"],
[SOCIETY, "How does it change study, health and work?"],
["New ideas", "Which problem is still waiting for a solution?"]]} />
</Section>
<Section title="Questions we want to answer">
<div className="tags">{FILTERS.map(f => <button key={f} type="button" className={filter === f ? '' : 'ghost'} onClick={() => setFilter(f)}>{f}</button>)}</div><br />
<div className="grid">{TOPICS.map(([tag, q, out, status]) => <div className="card" key={q} hidden={filter !== 'All' && filter !== tag}><h3>{q}</h3><p>You get: {out}</p><p><b>{status}</b></p></div>)}</div>
</Section>
<Section title="How we find an answer" mid alt>
<Zigzag items={[["Ask", "One clear question."], ["Read", "The original sources."], ["Test the proof", "Compare what the sources show."], ["Explain", "The answer, with its limits."]]} />
</Section>
<Section title="Hard words, made easy">
<details><summary>AI model</summary><p>A computer program that learns patterns from lots of data.</p></details><details><summary>AI agent</summary><p>AI that can take steps on its own to finish a task.</p></details><details><summary>Governance</summary><p>Rules for using AI, and who must follow them.</p></details><details><summary>Responsible AI</summary><p>AI that is safe, fair, private and honest about its limits.</p></details><details><summary>Evidence</summary><p>Facts you can check. An advert is only a claim.</p></details><details><summary>Preprint</summary><p>Research shared before other experts have checked it.</p></details>
</Section>
<section className="!py-6"><div className="wrap"><p className="note"><b>Our library is growing:</b> research notes and reports will be listed here after they are reviewed.</p></div></section>
<Join title="Is there an AI question on your mind?" text="Tell us. It takes a short form." label="Ask your question" to="/contact" />
    </>
  )
}