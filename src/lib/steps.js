import { Building2, UserRound, Target } from 'lucide-react'

export const steps = [
  { title: 'Your company', hint: 'Tell us who we will be working with.', icon: Building2,
    fields: [{ name: 'company', label: 'Company name' }, { name: 'industry', label: 'Industry' }] },
  { title: 'Contact person', hint: 'Who should we send updates to?', icon: UserRound,
    fields: [{ name: 'contact', label: 'Full name' }, { name: 'email', label: 'Email', type: 'email' }] },
  { title: 'Project goals', hint: 'What would make this project a success?', icon: Target,
    fields: [{ name: 'goals', label: 'Goals', type: 'textarea', wide: true }] },
]
