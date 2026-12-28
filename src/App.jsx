import { useState } from 'react'
import StepRail from './components/StepRail.jsx'
import StepForm from './components/StepForm.jsx'
import Success from './components/Success.jsx'
import SupportPage from './components/SupportPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import { steps } from './lib/steps.js'
import { post } from './lib/api.js'

export default function App() {
  const [current, setCurrent] = useState(0)
  const [data, setData] = useState({})
  const [status, setStatus] = useState({ saving: false, error: '', done: false })

  const [page, setPage] = useState('onboarding')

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
    <div className="grid min-h-screen grid-rows-[auto_1fr] bg-neutral-100 lg:grid-cols-[16rem_1fr] lg:grid-rows-1">
      <Sidebar page={page} onPage={setPage} />
      <main className="w-full max-w-4xl justify-self-center p-5 lg:p-12">
        <h1 className="text-2xl font-semibold tracking-tight">{page === 'onboarding' ? 'Client onboarding' : 'Customer support'}</h1>
        <p className="mt-1 text-neutral-500">
          {page === 'onboarding' ? 'Share your company details and project goals.' : 'Send a question or report a problem.'}
        </p>

        <section hidden={page !== 'onboarding'} className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 md:p-10">
          <StepRail current={status.done ? steps.length : current} />
          <div className="mt-10">
            {status.done ? <Success email={data.email} onReset={reset} /> : (
              <StepForm step={steps[current]} data={data} {...status} onNext={next}
                onChange={(name, value) => setData({ ...data, [name]: value })}
                onBack={current > 0 ? () => setCurrent(current - 1) : null}
                isLast={current === steps.length - 1} />
            )}
          </div>
        </section>

        <section hidden={page !== 'support'} className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 md:p-10">
          <SupportPage />
        </section>
      </main>
    </div>
  )
}
