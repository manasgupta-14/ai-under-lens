import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Hero, Section, Heading, Cards, Steps, Note } from '../components/Blocks.jsx'
import Icon from '../components/Icon.jsx'
import { TRACK_CARDS } from '../tracks.js'

const FILTERS = ['All', 'Technology', 'Business', 'Trust', 'Society']
const TOPICS = [
  ['Technology', 'How AI agents move from demo to deployment', 'Explore product capabilities, workflow integration, reliability and adoption barriers.', 'Comparative capability brief'],
  ['Business', 'AI adoption across a chosen industry', 'Map real-world problems, existing products, buyers and evidence of business value.', 'Sector intelligence report'],
  ['Trust', 'What makes an AI product trustworthy?', 'Examine public security, privacy and governance claims, and identify evidence gaps.', 'Risk and governance note'],
  ['Society', 'AI and the changing nature of learning', 'Study the potential and limitations of AI learning tools and their impact on learners.', 'Human-impact research brief'],
  ['Business', 'Finding overlooked entrepreneurial opportunities', 'Investigate recurring unmet needs before considering product solutions.', 'Opportunity assessment'],
  ['Trust', 'The role of responsible AI governance', 'Compare published governance approaches, accountability practices and unanswered questions.', 'Research synthesis'],
]

export default function Research() {
  const [filter, setFilter] = useState('All')
  return (
    <>
      <Hero eyebrow="Research & intelligence" title="What is being built — and why does it matter?" text="Discover research questions, industry challenges and emerging opportunities we intend to investigate through an evidence-led approach." />
      <Section>
        <Heading eyebrow="Research domains" title="Six perspectives on AI" />
        <Cards items={TRACK_CARDS} />
      </Section>
      <Section alt>
        <Heading eyebrow="Research methodology" title="From question to evidence" />
        <Steps items={[
          ['Define', 'Frame the problem', 'Clarify who experiences it and why it matters.'],
          ['Investigate', 'Gather sources', 'Review public documentation, credible studies and relevant claims.'],
          ['Evaluate', 'Test the evidence', 'Compare capabilities, limitations, context and assumptions.'],
          ['Synthesize', 'Communicate findings', 'Create clear analysis with citations, caveats and open questions.'],
        ]} />
      </Section>
      <Section>
        <Heading eyebrow="Proposed research agenda" title="Questions worth exploring" side="Explore proposed projects that could develop industry intelligence, practical research skills and fresh perspectives." />
        <div className="filters">{FILTERS.map(f => <button type="button" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <div className="grid c3">{TOPICS.filter(t => filter === 'All' || t[0] === filter).map(([tag, title, text, output]) => (
          <article className="card" key={title}><Icon name={title} /><span className="tag">{tag}</span><h3>{title}</h3><p>{text}</p><p><b>Potential output:</b> {output}</p></article>
        ))}</div>
      </Section>
      <Section alt>
        <Note><b>Research repository:</b> Reviewed research briefs and publications will be added as work develops.</Note>
        <div className="join"><div><h2>Contribute a research question</h2><p>Industry practitioners and academics can suggest real problems worth examining.</p></div><Link className="btn" to="/contact/">Propose a topic</Link></div>
      </Section>
    </>
  )
}
