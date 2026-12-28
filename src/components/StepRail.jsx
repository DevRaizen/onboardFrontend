import { Check } from 'lucide-react'
import { steps } from '../lib/steps.js'

export default function StepRail({ current }) {
  return (
    <nav aria-label="Progress">
      <ol className="flex gap-2 lg:block lg:space-y-1">
        {steps.map(({ title, icon: Icon }, i) => (
          <li key={title} aria-current={i === current ? 'step' : undefined}
            className={`flex items-center gap-3 rounded-md p-3 text-sm ${i === current ? 'bg-white font-semibold text-black' : 'text-neutral-400'}`}>
            <Icon size={18} />
            <span className="hidden lg:inline">{title}</span>
            {i < current && <Check size={16} className="ml-auto" aria-label="Done" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}
