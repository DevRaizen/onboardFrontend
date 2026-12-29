import { useState } from 'react'
import { ClipboardList, Headset, ClipboardCheck, Mail, KeyRound, Eye, EyeOff, ArrowRight, LoaderCircle } from 'lucide-react'
import { post } from '../lib/api.js'

const features = [
  { icon: ClipboardList, text: 'Share your company details and goals' },
  { icon: ClipboardCheck, text: 'Check if a request is accepted, rejected or done' },
  { icon: Headset, text: 'Get help from our support team' },
]

export default function AuthPage({ onDone }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '' })
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const isLogin = mode === 'login'
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await post(mode, form)
      await onDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-black p-14 text-white lg:flex">
        <p className="text-lg font-semibold">AAL Group</p>
        <div>
          <h2 className="max-w-md text-4xl leading-tight font-semibold tracking-tight">Start your project with us.</h2>
          <ul className="mt-10 max-w-md divide-y divide-neutral-800 border-y border-neutral-800">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 py-5 text-neutral-300"><Icon size={20} /> {text}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-neutral-500">Developed by AAL Group</p>
      </section>

      <section className="grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm">
          <h1 className="text-3xl font-semibold tracking-tight">{isLogin ? 'Sign in' : 'Create account'}</h1>
          <p className="mt-2 text-neutral-500">{isLogin ? 'Welcome back.' : 'Register to send your first request.'}</p>

          <label htmlFor="email" className="mt-8 block text-sm font-medium">Email</label>
          <div className="relative mt-2">
            <Mail size={18} className="absolute top-1/2 -translate-y-1/2 left-3.5 text-neutral-400" />
            <input id="email" type="email" className="field mt-0 py-3 pl-11" value={form.email} onChange={set('email')} required />
          </div>

          <label htmlFor="password" className="mt-5 block text-sm font-medium">Password</label>
          <div className="relative mt-2">
            <KeyRound size={18} className="absolute top-1/2 -translate-y-1/2 left-3.5 text-neutral-400" />
            <input id="password" type={visible ? 'text' : 'password'} className="field mt-0 py-3 pr-12 pl-11" minLength={8}
              value={form.password} onChange={set('password')} required />
            <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 -translate-y-1/2 right-3.5 cursor-pointer text-neutral-500">
              {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <button className="btn mt-6 w-full py-3" disabled={loading}>
            {loading ? <LoaderCircle size={18} className="animate-spin" /> : <>{isLogin ? 'Sign in' : 'Register'} <ArrowRight size={18} /></>}
          </button>
          <button type="button" className="link mt-5" onClick={() => { setMode(isLogin ? 'register' : 'login'); setError('') }}>
            {isLogin ? 'New here? Create an account' : 'Have an account? Sign in'}
          </button>
        </form>
      </section>
    </main>
  )
}
