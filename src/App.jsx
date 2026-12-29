import { useEffect, useState } from 'react'
import Portal from './Portal.jsx'
import AuthPage from './components/AuthPage.jsx'
import { get, post } from './lib/api.js'

export default function App() {
  const [user, setUser] = useState(undefined)
  const load = () => get('me').then(setUser).catch(() => setUser(null))
  useEffect(() => { load() }, [])

  if (user === undefined) return <p className="p-10">Loading…</p>
  if (!user) return <AuthPage onDone={load} />
  return <Portal user={user} onLogout={() => post('logout').then(() => setUser(null))} />
}
