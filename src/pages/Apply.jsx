import { Hero, Section } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'
import { OPTIONS, NEXT_STEP_LAST } from '../unseen.js'

export default function Apply() {
  return (
    <>
      <Hero eyebrow="Student application" title="Begin your research journey." text="Tell us what you are curious about, your academic background and the industry or real-world problem you would like to explore." />
      <Section>
        <div className="two form-row">
          <div>
            <p className="eyebrow">Before you apply</p>
            <h2>Begin with curiosity. Build with purpose.</h2>
            <div className="note">The initial research engagement is voluntary and unpaid, designed to complement undergraduate education. The proposed 12-week journey involves approximately 4–6 hours weekly, aligned with academic schedules and supervision capacity.</div>
            <p>Build industry exposure, research experience and professional capabilities. Successful completion of the agreed research engagement will be recognized with an AI Under Lens Research Experience Certificate, issued by AI Under Lens.</p>
            <h3>What happens next?</h3>
            <ul>
              <li>Prepare and review your application.</li>
              <li>Once official intake is connected, applications can be considered for selection.</li>
              <li>Discuss your interests, mutual fit, research goals and academic-friendly engagement terms before joining.</li>
            </ul>
            <p>{NEXT_STEP_LAST}</p>
          </div>
          <Form title="Student application"
            fields={[['Full name *'], ['Email address *', 'email'], ['College or university *'], ['Degree / course *'], ['Year of study *', 'select', OPTIONS.year], ['Primary research interest *', 'select', OPTIONS.interest], ['Why would you like to participate? *', 'area'], ['Describe a real-world problem you would like to investigate *', 'area'], ['Approximate weekly availability *', 'select', OPTIONS.hours]]}
            checks={['I understand that the initial engagement is voluntary, unpaid and academic-parallel, with future opportunities evolving through mutual fit and availability.']} />
        </div>
      </Section>
    </>
  )
}
