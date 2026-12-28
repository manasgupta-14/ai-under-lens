import { useState } from 'react'

const CONSENT = 'I understand that the details will be prepared on this device for download, not transmitted. I will not include sensitive information.'

// fields: [label, type, options]. Labels ending in * are required.
export default function Form({ title, fields, checks = [] }) {
  const [msg, setMsg] = useState('')
  function submit(e) {
    e.preventDefault()
    const data = [...new FormData(e.currentTarget)]
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([[title, ...data.map(x => x.join(': '))].join('\n')], { type: 'text/plain' }))
    a.download = 'ai-under-lens-record.txt'
    a.click()
    URL.revokeObjectURL(a.href)
    setMsg('Record prepared on your device. Nothing has been sent.')
  }
  return (
    <form onSubmit={submit} onReset={() => setMsg('')}>
      <h3>{title}</h3>
      <p>Preview mode — prepare a local record. Nothing is sent to the institution. Required fields are marked *.</p>
      {fields.map(([label, type = 'text', options]) => {
        const required = label.endsWith('*')
        return (
          <label key={label}>{label}
            {type === 'select' ? <select name={label} required={required}><option value="">Choose one</option>{options.map(o => <option key={o}>{o}</option>)}</select>
              : type === 'area' ? <textarea name={label} rows="4" required={required} />
                : <input name={label} type={type} required={required} />}
          </label>
        )
      })}
      {[...checks, CONSENT].map(c => <label className="check" key={c}><input type="checkbox" required /><span>{c}</span></label>)}
      <div className="actions"><button type="submit" className="btn teal">Prepare record</button><button type="reset" className="btn line">Clear</button></div>
      <output aria-live="polite">{msg}</output>
    </form>
  )
}
