import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import TagChip from '../components/TagChip.jsx'
import { useStore } from '../hooks/useStore.jsx'

const EMPTY = { id: '', projectId: '', title: '', description: '', status: 'draft', tags: [], dataUrl: '', imageUrl: '' }

export default function ProjectEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const isNew = !id || id === 'new'

  const existing = isNew ? null : state.projects.find(p => p.id === id)
  const [form, setForm] = useState(existing ?? EMPTY)
  const [tagInput, setTagInput] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isNew && existing) setForm(existing)
  }, [id])

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setSaved(false)
  }

  function addTag() {
    const tag = tagInput.trim()
    if (tag && !form.tags.includes(tag)) set('tags', [...form.tags, tag])
    setTagInput('')
  }

  function removeTag(tag) {
    set('tags', form.tags.filter(t => t !== tag))
  }

  function save(status) {
    const payload = {
      ...form,
      status,
      id: form.id || `proj-${Date.now()}`,
      projectId: form.projectId || `PROJ-${Date.now()}`,
    }
    dispatch({ type: isNew ? 'ADD_PROJECT' : 'UPDATE_PROJECT', payload })
    setSaved(true)
    if (isNew) navigate(`/projects/${payload.id}`)
  }

  return (
    <Layout topBarSub={isNew ? 'New Project' : form.title}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button onClick={() => navigate('/projects')} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">← Back to Projects</button>
        <div className="flex gap-2">
          <button onClick={() => save('draft')} className="border border-slate-600 text-slate-300 hover:border-slate-500 text-sm px-4 py-1.5 rounded-md transition-colors">
            Save Draft
          </button>
          <button onClick={() => save('published')} className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors">
            {saved ? '✓ Published' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
        {/* Main fields */}
        <div className="space-y-4">
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Project Title</label>
            <input
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Project title"
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Project ID</label>
            <input
              value={form.projectId}
              onChange={e => set('projectId', e.target.value)}
              placeholder="e.g. FRiO-001"
              className="w-full bg-slate-800 border border-slate-700 text-slate-500 font-mono rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={5}
              placeholder="Project description…"
              className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Thematic Tags</label>
            <div className="flex gap-2 flex-wrap mb-2">
              {form.tags.map(tag => <TagChip key={tag} label={tag} onRemove={() => removeTag(tag)} />)}
            </div>
            <div className="flex gap-2">
              <input
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTag()}
                placeholder="Add tag…"
                className="flex-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
              <button onClick={addTag} className="bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm px-3 py-1.5 rounded-md transition-colors">Add</button>
            </div>
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Linked Data URL</label>
            <input
              value={form.dataUrl}
              onChange={e => set('dataUrl', e.target.value)}
              placeholder="https://data.cultivera.net/…"
              className="w-full bg-slate-800 border border-slate-700 text-sky-400 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Meta panel */}
        <div className="space-y-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <div className="text-slate-500 text-xs uppercase tracking-widest mb-3">Status</div>
            {['published', 'draft'].map(s => (
              <button
                key={s}
                onClick={() => set('status', s)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm mb-1.5 transition-colors border ${
                  form.status === s
                    ? s === 'published'
                      ? 'border-green-500/50 bg-green-500/10 text-green-400'
                      : 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                    : 'border-slate-700 text-slate-500 hover:border-slate-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s === 'published' ? 'bg-green-400' : 'bg-slate-500'}`} />
                <span className="capitalize">{s}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <div className="text-slate-500 text-xs uppercase tracking-widest mb-3">Cover Image</div>
            {form.imageUrl ? (
              <div className="relative">
                <img src={form.imageUrl} alt="cover" className="w-full h-32 object-cover rounded-md" />
                <button
                  onClick={() => set('imageUrl', '')}
                  className="absolute top-1 right-1 bg-slate-900/80 text-slate-400 hover:text-red-400 rounded px-1.5 py-0.5 text-xs"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div
                className="border border-dashed border-slate-600 rounded-md p-6 text-center cursor-pointer hover:border-sky-500/50 transition-colors"
                onClick={() => set('imageUrl', 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600')}
              >
                <div className="text-slate-600 text-sm leading-loose">
                  Drop image here<br />or<br />
                  <span className="text-sky-400">Browse files</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
