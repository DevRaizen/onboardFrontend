import { useState } from 'react'
import StepRail from './components/StepRail.jsx'
import StepForm from './components/StepForm.jsx'
import Success from './components/Success.jsx'
import SupportPanel from './components/SupportPanel.jsx'
import { steps } from './lib/steps.js'
import { post } from './lib/api.js'

export default function App() {
  const [current, setCurrent] = useState(0)
  const [data, setData] = useState({})
  const [status, setStatus] = useState({ saving: false, error: '', done: false })

  async function next() {
    if (current < steps.length - 1) return setCurrent(current + 1)
    setStatus({ saving: true, error: '', done: false })
    try {
      await post('clients', data)
      setStatus({ saving: false, error: '', done: true })
    } catch (e) {
      setStatus({ saving: false, error: e.message, done: false })
    }
  }

  function reset() {
    setCurrent(0)
    setData({})
    setStatus({ saving: false, error: '', done: false })
  }

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] lg:grid-cols-[16rem_1fr_20rem] lg:grid-rows-1">
      <aside className="flex flex-col gap-8 bg-black p-6 text-white">
        <p className="text-lg font-semibold">AAL Group</p>
        <StepRail current={status.done ? steps.length : current} />
        <p className="text-xs text-neutral-400 lg:mt-auto">Developed by AAL Group</p>
      </aside>
      <main className="w-full max-w-2xl self-center justify-self-center p-6 lg:p-12">
        {status.done ? <Success email={data.email} onReset={reset}/> : (
          <StepForm step={steps[current]} data={data} {...status} onNext={next}
            onChange={(name, value) => setData({ ...data, [name]: value })}
            onBack={current > 0 ? () => setCurrent(current - 1) : null}
            isLast={current === steps.length - 1} />
        )}
      </main>
      <SupportPanel />
    </div>
  )
}
