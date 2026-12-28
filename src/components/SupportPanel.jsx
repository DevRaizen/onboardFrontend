import { useState } from 'react'
import { LifeBuoy, Send } from 'lucide-react'
import Field from './Field.jsx'
import { post } from '../lib/api.js'

export default function SupportPanel() {
  const [form, setForm] = useState({ email: '', message: '' })
  const [note, setNote] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function send(e) {
    e.preventDefault()
    try {
      await post('support', form)
      setForm({ ...form, message: '' })
      setNote('Message sent.')
    } catch (err) {
      setNote(err.message)
    }
  }

  return (
    <aside className="border-t border-line p-6 lg:border-t-0 lg:border-l lg:p-8">
      <h2 className="flex items-center gap-2 font-semibold"><LifeBuoy size={18} /> Support</h2>
      <form onSubmit={send} className="mt-6 space-y-4">
        <Field label="Your email" type="email" value={form.email} onChange={set('email')} />
        <Field label="How can we help?" type="textarea" value={form.message} onChange={set('message')} />
        <button className="btn w-full"><Send size={16} /> Send message</button>
        <p role="status" className="text-sm">{note}</p>
      </form>
    </aside>
  )
}
