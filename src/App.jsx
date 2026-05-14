import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './hooks/useStore.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProjectsList from './pages/ProjectsList.jsx'
import ProjectEditor from './pages/ProjectEditor.jsx'
import HeroEditor from './pages/HeroEditor.jsx'
import PagesList from './pages/PagesList.jsx'
import PageEditor from './pages/PageEditor.jsx'
import MediaLibrary from './pages/MediaLibrary.jsx'

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/new" element={<ProjectEditor />} />
          <Route path="/projects/:id" element={<ProjectEditor />} />
          <Route path="/hero" element={<HeroEditor />} />
          <Route path="/pages" element={<PagesList />} />
          <Route path="/pages/:slug" element={<PageEditor />} />
          <Route path="/media" element={<MediaLibrary />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
