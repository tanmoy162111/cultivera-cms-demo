import { useRef, useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

const typeIcon = { image: '🖼', pdf: '📄', video: '🎬' }

export default function MediaLibrary() {
  const { state, dispatch } = useStore()
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (!file) return
    simulateUpload(file)
  }

  function handleFileInput(e) {
    const file = e.target.files[0]
    if (!file) return
    simulateUpload(file)
  }

  function simulateUpload(file) {
    const type = file.type.startsWith('image') ? 'image' : file.type === 'application/pdf' ? 'pdf' : 'video'
    const url = type === 'image' ? URL.createObjectURL(file) : '#'
    dispatch({
      type: 'ADD_MEDIA',
      payload: {
        id: `m-${Date.now()}`,
        filename: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type,
        url,
      },
    })
  }

  return (
    <Layout topBarSub="Media Library">
      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        className={`border-2 border-dashed rounded-lg p-6 text-center mb-5 cursor-pointer transition-colors ${
          dragging ? 'border-sky-500 bg-sky-500/5' : 'border-slate-700 hover:border-slate-600'
        }`}
      >
        <input ref={inputRef} type="file" className="hidden" onChange={handleFileInput} accept="image/*,application/pdf,video/*" />
        <div className="text-slate-500 text-sm">
          Drop files to upload, or <span className="text-sky-400">browse</span>
        </div>
        <div className="text-slate-700 text-xs mt-1">Images, PDFs, Videos</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {state.media.map(item => (
          <div key={item.id} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden group">
            {item.type === 'image' ? (
              <img src={item.url} alt={item.filename} className="w-full h-28 object-cover" />
            ) : (
              <div className="w-full h-28 flex items-center justify-center bg-slate-900 text-4xl">
                {typeIcon[item.type]}
              </div>
            )}
            <div className="p-2.5">
              <div className="text-slate-300 text-xs font-medium truncate">{item.filename}</div>
              <div className="text-slate-600 text-xs mt-0.5 flex items-center justify-between">
                <span>{item.size}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(item.url)}
                  className="text-slate-600 hover:text-sky-400 transition-colors opacity-0 group-hover:opacity-100"
                  title="Copy URL"
                >
                  Copy URL
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
