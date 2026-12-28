import { useState } from 'react'
import { Hero, Section } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'

export default function Refer() {
  const [copied, setCopied] = useState('')
  const link = location.origin + '/apply/'
  const failed = () => setCopied('Please copy the link shown below.')
  const copy = () => navigator.clipboard ? navigator.clipboard.writeText(link).then(() => setCopied('Link copied.'), failed) : failed()
  return (
    <>
      <Hero eyebrow="Refer a researcher" title="One introduction can change someone’s direction." text="Help an undergraduate student discover a new domain, build research capabilities and explore possibilities beyond the classroom." />
      <Section>
        <div className="two form-row">
          <div>
            <h2>Introduce a young mind.</h2>
            <p>A thoughtful introduction can help someone discover an interest, a new perspective or a future direction. Share the application link directly so the student can decide whether to participate.</p>
            <div className="note">Please share the link with people who would welcome this opportunity; let students provide their own information if they choose to apply.</div>
            <button type="button" className="btn teal" onClick={copy}>Copy student application link</button>
            <p aria-live="polite">{copied}</p>
            <p className="link">{link}</p>
          </div>
          <Form title="Optional referral note" fields={[['Your name *'], ['Your email (optional)', 'email'], ['Professional or academic association (optional)'], ['Why are you sharing the program? No student contact details, please. (optional)', 'area']]} />
        </div>
      </Section>
    </>
  )
}
