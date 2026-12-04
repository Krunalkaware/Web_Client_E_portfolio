import { useState } from 'react'
import { Send } from 'lucide-react'
import { profile } from '../data/portfolioData'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT
const empty = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (e) => {
    const { name, value } = e.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] })
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      e.currentTarget.elements[first].focus()
      return
    }

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
      const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('drafted')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error('Request failed')
      setValues(empty)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const field = (name, label, props) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>
        <Tag
          id={name} name={name} value={values[name]} onChange={change} className="field"
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...props}
        />
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-[#ff9aa6]">{errors[name]}</p>}
      </div>
    )
  }

  const messages = {
    drafted: `Your email app should now show a draft. Press send there to deliver it. If nothing opened, write to ${profile.email}.`,
    sent: 'Message sent. Thank you for getting in touch.',
    failed: `The message was not sent. Try again, or email ${profile.email} directly.`,
  }

  return (
    <form onSubmit={submit} noValidate className="glass space-y-5 rounded-2xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', 'Your name', { type: 'text', autoComplete: 'name', placeholder: 'Full name' })}
        {field('email', 'Your email', { type: 'email', autoComplete: 'email', placeholder: 'name@example.com' })}
      </div>
      {field('message', 'Message', { rows: 5, placeholder: 'Tell me about the role or project' })}
      <button type="submit" className="btn btn-primary w-full disabled:opacity-60" disabled={status === 'sending'}>
        <Send size={18} aria-hidden="true" />
        {status === 'sending' ? 'Sending message' : endpoint ? 'Send message' : 'Open email draft'}
      </button>
      {!endpoint && (
        <p className="text-sm text-muted">This site has no mail server yet, so the button prepares the message in your own email app.</p>
      )}
      <p role="status" className={`text-sm ${status === 'failed' ? 'text-[#ff9aa6]' : 'text-cyan'}`}>{messages[status]}</p>
    </form>
  )
}
