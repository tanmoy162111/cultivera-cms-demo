import { useLocation } from 'react-router-dom'

const labels = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/hero': 'Hero Editor',
  '/pages': 'Pages',
  '/media': 'Media Library',
}

export default function TopBar({ sub, onMenuClick }) {
  const { pathname } = useLocation()
  const base = '/' + pathname.split('/')[1]
  const section = labels[base] ?? 'Editor'

  return (
    <header className="h-12 border-b border-slate-800 flex items-center justify-between px-4 md:px-5 flex-shrink-0 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="md:hidden text-slate-400 hover:text-slate-200 text-xl leading-none flex-shrink-0"
          aria-label="Open menu"
        >
          ☰
        </button>
        <div className="text-slate-400 text-sm truncate">
          {sub ? (
            <><span className="text-slate-600">{section}</span> / {sub}</>
          ) : section}
        </div>
      </div>
      <a
        href="https://brand.cultivera.net"
        target="_blank"
        rel="noreferrer"
        className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors flex-shrink-0"
      >
        ↗ Preview
      </a>
    </header>
  )
}
