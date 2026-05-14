import { useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function HeroEditor() {
  const { state, dispatch } = useStore()
  const [form, setForm] = useState({ ...state.hero })
  const [saved, setSaved] = useState(false)

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setSaved(false)
  }

  function save() {
    dispatch({ type: 'UPDATE_HERO', payload: form })
    setSaved(true)
  }

  return (
    <Layout topBarSub="Hero Editor">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-slate-100 font-semibold">Homepage Hero</h1>
        <button
          onClick={save}
          className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors"
        >
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Form */}
        <div className="space-y-4">
          {[
            { field: 'headline', label: 'Main Headline', placeholder: 'We build the field…' },
            { field: 'tagline', label: 'Tagline', placeholder: 'Authentic impact…' },
            { field: 'statusLabel', label: 'Status Label', placeholder: 'Field nodes: ACTIVE' },
          ].map(({ field, label, placeholder }) => (
            <div key={field}>
              <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">{label}</label>
              <input
                value={form[field]}
                onChange={e => set(field, e.target.value)}
                placeholder={placeholder}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          ))}
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Sub-copy</label>
            <textarea
              value={form.subCopy}
              onChange={e => set('subCopy', e.target.value)}
              rows={4}
              className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Live preview */}
        <div>
          <div className="text-slate-500 text-xs uppercase tracking-widest mb-2">Live Preview</div>
          <div className="bg-slate-950 border border-slate-700 rounded-lg p-6 min-h-[260px] flex flex-col justify-center">
            <div className="text-sky-400 text-xs tracking-widest uppercase mb-3 font-mono">{form.statusLabel}</div>
            <h1 className="text-slate-100 text-xl font-bold leading-tight mb-2">{form.headline}</h1>
            <p className="text-slate-400 text-sm mb-3">{form.tagline}</p>
            <p className="text-slate-500 text-xs leading-relaxed">{form.subCopy}</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
