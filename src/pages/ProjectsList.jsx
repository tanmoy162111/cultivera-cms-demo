import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import TagChip from '../components/TagChip.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function ProjectsList() {
  const { state, dispatch } = useStore()
  const [query, setQuery] = useState('')

  const filtered = state.projects.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  )

  function handleDelete(id) {
    if (confirm('Delete this project?')) {
      dispatch({ type: 'DELETE_PROJECT', id })
    }
  }

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search projects…"
          className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 w-full sm:w-64 focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
        />
        <Link
          to="/projects/new"
          className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
        >
          + New Project
        </Link>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Title</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">ID</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Tags</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(project => (
              <tr key={project.id} className="border-b border-slate-900 hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-slate-200 font-medium">{project.title}</td>
                <td className="px-4 py-3 text-slate-500 text-xs font-mono">{project.projectId}</td>
                <td className="px-4 py-3"><StatusBadge status={project.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {project.tags.map(tag => <TagChip key={tag} label={tag} />)}
                  </div>
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <Link to={`/projects/${project.id}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">Edit →</Link>
                  <button onClick={() => handleDelete(project.id)} className="text-slate-600 hover:text-red-400 text-xs transition-colors">Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-600">No projects match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </Layout>
  )
}
