import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function PagesList() {
  const { state } = useStore()
  return (
    <Layout>
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-700">
          <h2 className="text-slate-100 font-semibold text-sm">Static Pages</h2>
        </div>
        <ul>
          {state.pages.map((page, i) => (
            <li key={page.slug} className={`flex items-center justify-between px-4 py-3 hover:bg-slate-700/30 transition-colors ${i < state.pages.length - 1 ? 'border-b border-slate-900' : ''}`}>
              <div>
                <div className="text-slate-200 text-sm font-medium">{page.title}</div>
                <div className="text-slate-600 text-xs mt-0.5 font-mono">/pages/{page.slug}</div>
              </div>
              <Link to={`/pages/${page.slug}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">Edit →</Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  )
}
