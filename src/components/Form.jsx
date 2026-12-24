import { useState } from 'react'

// Set a form service URL (e.g. Formspree) to receive submissions.
const FORM_ENDPOINT = ''

export default function Form({ children }) {
  const [msg, setMsg] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!r.ok) throw new Error()
        setMsg('Received, thanks.'); form.reset()
      } catch { setMsg('It did not go through. Please check your internet and retry.') }
      return
    }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([[...data].map(x => x.join(': ')).join('\n')]))
    a.download = 'inquiry.txt'; a.click()
    setMsg('A copy is on your device. It has not been submitted.')
  }
  return <form onSubmit={submit}>{children}<output aria-live="polite">{msg}</output></form>
}
