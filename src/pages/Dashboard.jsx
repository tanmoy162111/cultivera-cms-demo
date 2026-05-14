import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function Dashboard() {
  const { state } = useStore()
  const published = state.projects.filter(p => p.status === 'published').length

  return (
    <Layout>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Projects" value={state.projects.length} sub={`${published} published`} />
        <StatCard label="Pages" value={state.pages.length} sub="All live" />
        <StatCard label="Media Files" value={state.media.length} sub={`${state.media.filter(m => m.type === 'image').length} images`} />
        <StatCard label="Last Edit" value="Now" sub="Via this demo" />
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-slate-100 font-semibold text-sm">Field Projects</h2>
          <Link
            to="/projects/new"
            className="text-xs bg-sky-500/10 text-sky-400 border border-sky-500/30 px-3 py-1 rounded hover:bg-sky-500/20 transition-colors"
          >
            + New Project
          </Link>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Title</th>
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Tags</th>
              <th className="px-4 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {state.projects.map(project => (
              <tr key={project.id} className="border-b border-slate-900 hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-slate-200">{project.title}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-4 py-3 text-slate-500 text-xs">{project.tags.join(', ')}</td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/projects/${project.id}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">
                    Edit →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </Layout>
  )
}
