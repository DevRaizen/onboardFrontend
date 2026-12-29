import { useEffect, useState } from 'react'
import { Circle, Clock, ThumbsUp, CircleX, CircleCheck } from 'lucide-react'
import { get } from '../lib/api.js'

const statuses = {
  pending: ['Pending', Clock], accepted: ['Accepted', ThumbsUp],
  rejected: ['Rejected', CircleX], done: ['Done', CircleCheck],
  open: ['Open', Circle], in_progress: ['Taking action', Clock],
}

const categories = { onboard: 'Onboard Ticket', customer: 'Customer Ticket' }

export default function Requests() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  useEffect(() => { get('requests').then(setItems).catch((e) => setError(e.message)) }, [])

  if (error) return <p role="alert" className="mt-8 text-red-700">{error}</p>
  if (!items) return <p className="mt-8">Loading…</p>
  if (!items.length) return <p className="mt-8 text-neutral-500">No tickets yet.</p>

  const shown = items.filter((i) => filter === 'all' || i.category === filter)

  return (
    <>
    <div className="mt-6 flex flex-wrap gap-2">
      {['all', ...Object.keys(categories)].map((c) => (
        <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
          className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm ${filter === c ? 'border-black bg-black text-white' : 'border-neutral-200 bg-white'}`}>
          {categories[c] ?? 'All'}
        </button>
      ))}
    </div>
    {!shown.length && <p className="mt-6 text-neutral-500">Nothing in this category.</p>}
    <ul className="mt-4 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
      {shown.map((item) => {
        const [label, Icon] = statuses[item.status]
        return (
          <li key={`${item.category}-${item.id}`} className="flex flex-wrap items-start justify-between gap-4 p-5">
            <div className="min-w-0 flex-1">
              <p className="mb-2 text-xs font-semibold text-neutral-500 uppercase">{categories[item.category]}</p>
              <p className="break-words">{item.info}</p>
              <p className="mt-1 text-sm text-neutral-500">{new Date(item.created_at).toLocaleDateString()}</p>
            </div>
            <span className="flex items-center gap-2 text-sm font-semibold"><Icon size={16} /> {label}</span>
          </li>
        )
      })}
    </ul>
    </>
  )
}
