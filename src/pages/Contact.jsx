import { Hero, Section } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'
import { OPTIONS } from '../unseen.js'

export default function Contact() {
  return (
    <>
      <Hero eyebrow="Contact" title="Let’s explore together." text="Whether you are exploring research, university collaboration, industry participation or the Young Researchers Program, tell us what possibilities you have in mind." />
      <Section>
        <div className="two form-row">
          <div>
            <h2>Let us know what you have in mind.</h2>
            <p>AI Under Lens is developing an ecosystem connecting academic learning, industry experience and research, with a proposed base in Gurugram, India.</p>
            <p>Prepare a contact inquiry below. The form currently prepares a downloadable record on your device; online intake is not connected yet.</p>
          </div>
          <Form title="Contact inquiry" fields={[['Full name *'], ['Email address *', 'email'], ['Topic *', 'select', OPTIONS.contact], ['Your message *', 'area']]} />
        </div>
      </Section>
    </>
  )
}
