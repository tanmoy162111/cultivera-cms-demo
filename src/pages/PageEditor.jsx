import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

function MenuBar({ editor }) {
  if (!editor) return null
  const btn = (action, label, active) => (
    <button
      key={label}
      onMouseDown={e => { e.preventDefault(); action() }}
      className={`px-2 py-1 text-xs rounded transition-colors ${active ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'}`}
    >
      {label}
    </button>
  )
  return (
    <div className="flex gap-1 flex-wrap border-b border-slate-700 pb-2 mb-3">
      {btn(() => editor.chain().focus().toggleBold().run(), 'Bold', editor.isActive('bold'))}
      {btn(() => editor.chain().focus().toggleItalic().run(), 'Italic', editor.isActive('italic'))}
      {btn(() => editor.chain().focus().toggleHeading({ level: 2 }).run(), 'H2', editor.isActive('heading', { level: 2 }))}
      {btn(() => editor.chain().focus().toggleBulletList().run(), 'List', editor.isActive('bulletList'))}
    </div>
  )
}

export default function PageEditor() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const page = state.pages.find(p => p.slug === slug)
  const [saved, setSaved] = useState(false)

  const editor = useEditor({
    extensions: [StarterKit],
    content: page?.body ?? '',
    editorProps: {
      attributes: {
        class: 'min-h-[300px] text-slate-300 text-sm leading-relaxed focus:outline-none prose prose-invert prose-sm max-w-none',
      },
    },
    onUpdate: () => setSaved(false),
  })

  useEffect(() => {
    if (editor && page) editor.commands.setContent(page.body)
  }, [slug])

  function save() {
    dispatch({ type: 'UPDATE_PAGE', payload: { ...page, body: editor.getHTML() } })
    setSaved(true)
  }

  if (!page) return <Layout><p className="text-slate-500">Page not found.</p></Layout>

  return (
    <Layout topBarSub={page.title}>
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => navigate('/pages')} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">← Back to Pages</button>
        <button onClick={save} className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors">
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg p-5">
        <h2 className="text-slate-100 font-semibold mb-4">{page.title}</h2>
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>
    </Layout>
  )
}
