import { Hero, Section, Heading, Cards, Join } from '../components/Blocks.jsx'

export default function About() {
  return (
    <>
      <Hero eyebrow="About AI Under Lens" title="Independent thinking in an evolving AI world." text="An independent research-focused initiative connecting evidence-led exploration, human development and emerging opportunities in the AI ecosystem." />
      <Section>
        <div className="two">
          <div>
            <p className="eyebrow">Our purpose</p>
            <h2>Understand before we conclude.</h2>
            <p>We seek to study AI products, platforms and emerging technologies with attention to measurable business value, technical differentiation and responsible adoption.</p>
          </div>
          <div className="principles">
            <h3>Our principles</h3>
            <ul>
              <li>Evidence before promotion — distinguish evidence from claims.</li>
              <li>Curiosity across disciplines — technology, economics, law and society.</li>
              <li>Independence and transparency — identify limitations, assumptions and conflicts.</li>
              <li>Responsible engagement — privacy, consent, accurate attribution and constructive dialogue.</li>
            </ul>
          </div>
        </div>
      </Section>
      <Section alt>
        <Heading eyebrow="Institutional direction" title="Knowledge. Relationships. Possibilities." />
        <Cards cols={2} items={[
          ['Research', 'Develop research intelligence that reveals meaningful innovation, evidence and emerging opportunities.', '◉'],
          ['Conversations', 'Connect industry experience with informed questions, fresh perspectives and meaningful relationships.', '◎'],
          ['Young researchers', 'Enable emerging talent to develop industry understanding, independent perspectives and professional capabilities.', '✳'],
          ['Opportunities', 'Explore promising market gaps, collaborations and professional or entrepreneurial avenues.', '◇'],
        ]} />
      </Section>
      <Join title="Build possibilities with us" text="We are building an ecosystem where universities, researchers, industry leaders and curious minds can create meaningful value together." label="Get in touch" to="/contact/" />
    </>
  )
}
