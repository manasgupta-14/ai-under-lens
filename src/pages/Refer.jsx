import { useState } from 'react'
import { Hero, Section } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'

export default function Refer() {
  const [copied, setCopied] = useState('')
  const link = location.href.split('#')[0] + '#/apply'
  const msg = 'Young Researchers Program by AI Under Lens: a proposed, unpaid research program for undergraduates.'
  const copy = () => navigator.clipboard?.writeText(link).then(() => setCopied('Link copied.'), () => setCopied('Please copy the link shown above.'))
  return (
    <>
<Hero pill="Refer a student" title="Know a curious student?" text="One message can open a new door. Share the program and let them decide. It is unpaid and open to undergraduates from any subject." />
<Section title="Share the program" mid>
<div className="mx-auto mt-7 max-w-[720px] rounded-[28px] border border-line bg-card p-8 text-center [&_p]:mx-auto">
<div className="grid gap-3.5 sm:grid-cols-3">
<a className="btn flex h-12 w-full items-center justify-center !px-2" target="_blank" rel="noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + link)}>WhatsApp</a>
<a className="btn flex h-12 w-full items-center justify-center !px-2" target="_blank" rel="noreferrer" href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(link)}>LinkedIn</a>
<button type="button" className="btn flex h-12 w-full items-center justify-center !px-2" onClick={copy}>Copy link</button>
</div>
<p className="mt-5.5 rounded-xl border border-dashed border-line px-4 py-3 text-sm break-all">{link}</p><p aria-live="polite">{copied}</p>
<p>Please do not send us the student’s details.</p>
</div>
</Section>
<Section title="Referral note (optional)" mid alt>
<Form fields={[['Full name *'], ['Email (optional)', 'email'], ['Where you work or study'], ['Why are you sharing the program?', 'area']]} />
</Section>
    </>
  )
}
