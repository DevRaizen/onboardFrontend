import { Check } from 'lucide-react'
import { steps } from '../lib/steps.js'

export default function StepRail({ current }) {
  return (
    <ol aria-label="Progress" className="grid grid-cols-3 gap-3">
      {steps.map(({ title, icon: Icon }, i) => (
        <li key={title} aria-current={i === current ? 'step' : undefined}
          className={`flex items-center gap-2 border-t-2 pt-3 text-sm ${i <= current ? 'border-black font-semibold' : 'border-neutral-200 text-neutral-400'}`}>
          {i < current ? <Check size={16} /> : <Icon size={16} />}
          <span className="hidden sm:inline">{title}</span>
        </li>
      ))}
    </ol>
  )
}
