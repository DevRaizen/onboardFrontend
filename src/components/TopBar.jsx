import { useState } from 'react'
import { ClipboardCheck, CircleUser, LogOut } from 'lucide-react'

export default function TopBar({ email, page, onPage, onLogout }) {
  const [open, setOpen] = useState(false)
  const icon = 'cursor-pointer rounded-full border border-neutral-200 p-2'
  return (
    <div className="relative mb-4 flex justify-end gap-2">
      <button onClick={() => onPage('requests')} aria-label="My requests" title="My requests"
        className={`${icon} ${page === 'requests' ? 'bg-black text-white' : 'bg-white'}`}>
        <ClipboardCheck size={20} />
      </button>
      <button onClick={() => setOpen(!open)} aria-label="Profile" aria-expanded={open} className={`${icon} bg-white`}>
        <CircleUser size={20} />
      </button>
      {open && (
        <div className="absolute top-12 right-0 z-10 w-64 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
          <p className="truncate text-sm font-semibold">{email}</p>
          <button onClick={onLogout} className="link mt-3"><LogOut size={16} /> Sign out</button>
        </div>
      )}
    </div>
  )
}
