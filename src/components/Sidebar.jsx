import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '⊞', end: true },
  { to: '/projects', label: 'Projects', icon: '◈' },
  { to: '/pages', label: 'Pages', icon: '◻' },
  { to: '/media', label: 'Media', icon: '⊡' },
  { to: '/hero', label: 'Hero', icon: '✦' },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 w-[200px] bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0
        transform transition-transform duration-200
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:z-auto
      `}
    >
      <div className="px-4 py-5 border-b border-slate-800 flex items-center justify-between">
        <div>
          <div className="text-slate-500 text-[10px] tracking-widest uppercase mb-0.5">Cultivera</div>
          <div className="text-slate-100 font-bold text-sm">Content Studio</div>
        </div>
        <button
          onClick={onClose}
          className="md:hidden text-slate-500 hover:text-slate-300 text-lg leading-none"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      <nav className="flex-1 p-2 space-y-0.5">
        {navItems.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-sky-900/40 text-sky-400'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <span className="text-base">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-3 border-t border-slate-800">
        <div className="text-slate-500 text-xs">admin@cultivera.net</div>
        <div className="text-slate-600 text-[11px] mt-0.5">Administrator</div>
      </div>
    </aside>
  )
}
