import { useState } from 'react'
import { Send, MessageSquare, Mail } from 'lucide-react'
import Field from './Field.jsx'
import { post } from '../lib/api.js'

const help = [
  { icon: MessageSquare, title: 'Tell us the problem', text: 'Describe what happened and what you expected.' },
  { icon: Mail, title: 'We reply by email', text: 'Use an address you check often.' },
]

export default function SupportPage() {
  const [form, setForm] = useState({ email: '', message: '' })
  const [note, setNote] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function send(e) {
    e.preventDefault()
    try {
      await post('support', form)
      setForm({ ...form, message: '' })
      setNote('Message sent. We will reply by email.')
    } catch (err) {
      setNote(err.message)
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_15rem]">
      <form onSubmit={send} className="space-y-5">
        <Field label="Your email" type="email" value={form.email} onChange={set('email')} />
        <Field label="How can we help?" type="textarea" value={form.message} onChange={set('message')} />
        <button className="btn"><Send size={16} /> Send message</button>
        <p role="status" className="text-sm">{note}</p>
      </form>
      <ul className="space-y-6 text-sm md:border-l md:border-neutral-200 md:pl-8">
        {help.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon size={20} />
            <p className="mt-2 font-semibold">{title}</p>
            <p className="mt-1 text-neutral-500">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
