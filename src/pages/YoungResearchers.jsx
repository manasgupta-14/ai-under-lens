import { Link } from 'react-router-dom'
import { Hero, Section, Heading, Cards, Steps, Note, Join } from '../components/Blocks.jsx'
import Icon from '../components/Icon.jsx'
import { TRACK_CARDS } from '../tracks.js'
import { FAQ } from '../unseen.js'
import students from '../assets/students.jpg'

export default function YoungResearchers() {
  return (
    <>
      <Hero eyebrow="Flagship initiative · Young Researchers Program" title="Your future deserves more than a degree." text="Explore technology, business and real-world industry problems alongside your undergraduate education. Build industry intelligence, professional relationships and the capabilities to discover what you want to become." />
      <Section>
        <div className="two">
          <div>
            <p className="eyebrow">A parallel learning journey</p>
            <h2>Do not wait until graduation to explore.</h2>
            <p>Learn to investigate problems, connect classroom concepts with industry realities and develop original research perspectives. Build a portfolio that shows how you think — not simply what you know.</p>
            <div className="note">The initial research engagement is voluntary and unpaid, designed to complement undergraduate education. The proposed 12-week journey involves approximately 4–6 hours weekly, aligned with academic schedules and supervision capacity.</div>
            <div className="actions">
              <Link className="btn" to="/apply/">Begin your research journey</Link>
              <Link className="btn line" to="/refer/">Share with a student</Link>
            </div>
          </div>
          <figure><img src={students} alt="Three students working together in a library" /></figure>
        </div>
      </Section>
      <Section alt>
        <Heading eyebrow="What you can gain" title="Build capabilities that last beyond graduation" />
        <Cards items={[
          ['Industry exposure', 'Explore real companies, products, business models and industry challenges.'],
          ['Professional connections', 'Build relationships through peer research, knowledge exchange and opportunities to interact with practitioners as they arise.'],
          ['Real-world research', 'Investigate industry questions and develop evidence-led briefs, assessments and insights.'],
          ['Career clarity', 'Discover disciplines, roles and emerging fields aligned with your interests and strengths.'],
          ['Professional portfolio', 'Build demonstrable work with appropriate attribution and permissions.'],
          ['Entrepreneurial discovery', 'Identify unmet needs, market gaps and ideas for new products or ventures.'],
          ['Intellectual independence', 'Develop critical thinking, source evaluation, communication and confidence to ask better questions.'],
          ['Research experience certificate', 'Receive an AI Under Lens Research Experience Certificate upon successful completion of the agreed research engagement.'],
          ['Future possibilities', 'Explore continued research, higher education, professional collaboration and entrepreneurial avenues as opportunities develop.'],
        ]} />
      </Section>
      <Section>
        <Heading eyebrow="Research tracks" title="Choose a lens, not a limitation" side="Students across engineering, law, economics, commerce, design, humanities and social sciences are welcome to explore." />
        <Cards items={TRACK_CARDS} />
      </Section>
      <Section alt>
        <Heading eyebrow="Proposed journey" title="A 12-week learning experience" />
        <Steps items={[
          ['Weeks 1–2', 'Explore', 'Learn methods and select a research topic.'],
          ['Weeks 3–6', 'Understand', 'Gather sources and build a structured assessment.'],
          ['Weeks 7–12', 'Contribute', 'Develop findings, refine your work with feedback and complete the agreed research output.'],
          ['After the pilot', 'Continue', 'Earn recognition for successful completion and explore further opportunities by mutual agreement.'],
        ]} />
        <div className="example"><Icon name="Which AI tools are addressing challenges in education?" /><span className="tag">Illustrative project</span><h3>Which AI tools are addressing challenges in education?</h3><p>Compare products, map their intended users and identify evidence, limitations and unanswered questions. The result could be a research brief that demonstrates how you think, not simply what you know.</p></div>
      </Section>
      <Section>
        <Heading eyebrow="Beyond the program" title="Your journey does not have to end here" side="Your interests, capabilities, contributions and relationships can open new avenues over time. Further research, professional opportunities, industry collaborations and commercial or entrepreneurial projects may emerge where there is a mutual fit." />
        <Cards items={[
          ['Professional pathways', 'Explore career directions, industry roles and professional collaborations.'],
          ['Advanced research & learning', 'Discover further research, specialization and higher education interests.'],
          ['Entrepreneurial possibilities', 'Explore unmet needs, commercial ideas and potential ventures with others.'],
        ]} />
        <Note>Successful completion of the agreed research engagement will be recognized with an AI Under Lens Research Experience Certificate, issued by AI Under Lens.</Note>
      </Section>
      <Section className="flush">
        <Heading eyebrow="Eligibility & selection" title="Curiosity comes first" />
        <Cards cols={2} items={[
          ['Who can apply?', 'Undergraduate students from any discipline; prior work experience or AI expertise is not required. Curiosity, clear communication, independent thinking and willingness to learn matter most.'],
          ['How selection works', 'Express interest, complete a short thinking exercise, have a mutual-fit conversation and review the engagement terms before joining. The founding cohort is proposed; timing and capacity will be confirmed.'],
        ]} />
        <div className="faq">
          <Heading eyebrow="Frequently asked questions" title="Plan your research journey" />
          {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </Section>
      <Join alt title="Your future begins with curiosity." text="Tell us what you would like to explore and why." label="Begin your research journey" to="/apply/" />
    </>
  )
}
