import { Link } from 'react-router-dom'
import { Section, Heading, Cards, Join } from '../components/Blocks.jsx'
import students from '../assets/students.jpg'

export default function Home() {
  return (
    <>
      <section className="hero home"><div className="wrap two">
        <div>
          <p className="eyebrow">Independent research · AI &amp; emerging technology</p>
          <h1>Look beyond<br />the <em>claims.</em></h1>
          <p className="lead">Understand what AI companies are building, the problems they solve and the opportunities they create. Connect research, industry experience and emerging talent to discover what comes next.</p>
          <div className="actions">
            <Link className="btn mint" to="/research/">Explore our research focus</Link>
            <Link className="btn outline-light" to="/yrp/">Young Researchers Program</Link>
          </div>
        </div>
        <div className="lens" aria-hidden="true">
          <i /><i /><i /><i />
          <span className="t1">Evidence</span><span className="t2">Impact</span><span className="t3">Independent perspective</span>
        </div>
      </div></section>

      <Section>
        <Heading eyebrow="Our lens" title="The right questions matter." side="We examine AI from multiple perspectives — technical capability, business relevance, trust and human impact." />
        <Cards items={[
          ['Research & intelligence', 'Go beyond marketing narratives to understand what works, what does not, and what deserves deeper investigation.', '◉', 'Explore research', '/research/'],
          ['Leadership conversations', 'Invite founders, researchers and practitioners to share thoughtful, evidence-led perspectives.', '◎', 'Explore conversations', '/leadership/'],
          ['Innovation & opportunity', 'Investigate industry problems, emerging ideas and the potential for responsible innovation.', '✳', 'Explore themes', '/research/'],
        ]} />
      </Section>

      <Section alt>
        <div className="two media">
          <figure><img src={students} alt="Three students working together in a library" /></figure>
          <div>
            <p className="eyebrow">Flagship initiative</p>
            <h2>Discover your direction before graduation.</h2>
            <p>Explore industries, work on real-world research, develop a professional portfolio and discover the networks and pathways that could shape your future — alongside your undergraduate education.</p>
            <div className="note">A voluntary, unpaid academic-parallel engagement. Research experience certificate upon successful completion.</div>
            <div className="actions">
              <Link className="btn" to="/yrp/">Discover the possibilities</Link>
              <Link className="btn line" to="/apply/">Begin your research journey</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="Participate" title="Where curiosity meets opportunity." side="Knowledge creates understanding. Relationships create possibilities. Discover how students, universities, industry and professionals can build value together." />
        <Cards cols={4} items={[
          ['Students', 'Develop industry exposure, research experience, professional connections and the confidence to shape your future.', '◎', 'Discover YRP', '/yrp/'],
          ['Universities', 'Extend learning beyond the classroom through industry-linked research, multidisciplinary projects and potential academic collaboration.', '▥', 'Explore collaboration', '/universities/'],
          ['Industry leaders', 'Explore fresh perspectives, emerging talent and relationships across academia and industry.', '◇', 'Connect with the ecosystem', '/industry/'],
          ['Professionals', 'Share your expertise or introduce a curious young mind. One connection could help someone discover a new direction.', '✳', 'Introduce a young mind', '/refer/'],
        ]} />
      </Section>

      <Join alt title="Know a curious young mind?" text="One introduction could help someone discover an industry, develop a capability or find a direction they had never considered." label="Introduce a young mind" to="/refer/" />
    </>
  )
}
