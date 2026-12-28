import { ArrowLeft, LoaderCircle } from 'lucide-react'
import Field from './Field.jsx'

export default function StepForm({ step, data, onChange, onNext, onBack, isLast, saving, error }) {
  const submit = (e) => { e.preventDefault(); onNext() }
  return (
    <form onSubmit={submit}>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{step.title}</h1>
      <p className="mt-3 text-neutral-600">{step.hint}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {step.fields.map((f) => (
          <Field key={f.name} {...f} value={data[f.name] ?? ''} onChange={(e) => onChange(f.name, e.target.value)} />
        ))}
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
        {onBack ? <button type="button" onClick={onBack} className="link"><ArrowLeft size={16} /> Back</button> : <span />}
        <button className="btn" disabled={saving}>
          {saving && <LoaderCircle size={16} className="animate-spin" />}
          {isLast ? 'Send details' : 'Continue'}
        </button>
      </div>
    </form>
  )
}
