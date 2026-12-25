import { useState } from 'react'

// Set a form service URL (e.g. Formspree) to receive submissions.
const FORM_ENDPOINT = ''

// fields: [label, type, options]. Labels ending in * are required.
export default function Form({ fields, checks = ['I agree to my details being used to reply to me.'], button = 'Send', done = 'Thank you. We have received your enquiry and will reply by email.', local = false }) {
  const [msg, setMsg] = useState('')
  const live = FORM_ENDPOINT && !local
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (live) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!r.ok) throw new Error()
        setMsg(done); form.reset()
      } catch { setMsg('Your message was not sent. Please check your connection and try again.') }
      return
    }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([[...data].map(x => x.join(': ')).join('\n')]))
    a.download = 'ai-under-lens-answers.txt'; a.click()
    setMsg('A copy is saved on your device. Nothing has been sent to AI Under Lens.')
  }
  return (
    <form onSubmit={submit}>
      {!live && <p><b>Preview:</b> this form saves a copy on your device. It does not send anything yet.</p>}
      {fields.map(([label, type = 'text', options]) => {
        const required = label.endsWith('*')
        return <label key={label}>{label}
          {type === 'select' ? <select name={label} required={required}><option value="">Choose one</option>{options.map(o => <option key={o}>{o}</option>)}</select>
            : type === 'area' ? <textarea name={label} rows="4" required={required} />
              : <input name={label} type={type} required={required} />}
        </label>
      })}
      {checks.map(c => <label key={c}><input type="checkbox" required />{c}</label>)}
      <button>{live ? button : 'Save my copy'}</button>
      <output aria-live="polite">{msg}</output>
    </form>
  )
}
