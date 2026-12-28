import { ClipboardList, Headset } from 'lucide-react'

const pages = [
  { id: 'onboarding', label: 'Onboarding', hint: 'Company and goals', icon: ClipboardList },
  { id: 'support', label: 'Support', hint: 'Get help from our team', icon: Headset },
]

export default function Sidebar({ page, onPage }) {
  return (
    <aside className="flex flex-col gap-8 bg-black p-5 text-white">
      <p className="px-3 text-lg font-semibold">AAL Group</p>
      <nav className="flex gap-2 lg:flex-col">
        {pages.map(({ id, label, hint, icon: Icon }) => (
          <button key={id} type="button" onClick={() => onPage(id)} aria-current={page === id ? 'page' : undefined}
            className={`flex flex-1 cursor-pointer items-center gap-3 rounded-md p-3 text-left text-sm lg:flex-none ${page === id ? 'bg-white text-black' : 'text-neutral-400 hover:bg-neutral-900'}`}>
            <Icon size={20} />
            <span>
              <span className="block font-semibold">{label}</span>
              <span className="hidden text-xs text-neutral-500 lg:block">{hint}</span>
            </span>
          </button>
        ))}
      </nav>
      <p className="hidden px-3 text-xs text-neutral-500 lg:mt-auto lg:block">Developed by AAL Group</p>
    </aside>
  )
}
