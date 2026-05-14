import { useLocation } from 'react-router-dom'

const labels = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/hero': 'Hero Editor',
  '/pages': 'Pages',
  '/media': 'Media Library',
}

export default function TopBar({ sub }) {
  const { pathname } = useLocation()
  const base = '/' + pathname.split('/')[1]
  const section = labels[base] ?? 'Editor'

  return (
    <header className="h-12 border-b border-slate-800 flex items-center justify-between px-5 flex-shrink-0">
      <div className="text-slate-400 text-sm">
        {sub ? (
          <><span className="text-slate-600">{section}</span> / {sub}</>
        ) : section}
      </div>
      <a
        href="https://brand.cultivera.net"
        target="_blank"
        rel="noreferrer"
        className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors"
      >
        ↗ Preview Site
      </a>
    </header>
  )
}
