import { CircleCheck,Plus } from 'lucide-react'

export default function Success({ email,onReset}) {
  return (
    <div>
      <CircleCheck size={40} strokeWidth={1.5} className="text-accent" />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight">Details sent</h1>
      <p className="mt-3 text-neutral-600">AAL Group will contact you at {email}.</p>
      <button type="button" onClick={onReset} className="btn mt-8">
        <Plus size={16} /> Submit another ticket
      </button>
    </div>
  )
}
