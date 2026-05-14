import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import PagesList from '../pages/PagesList.jsx'
import PageEditor from '../pages/PageEditor.jsx'

function renderPagesList() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <PagesList />
      </MemoryRouter>
    </StoreProvider>
  )
}

function renderPageEditor(slug) {
  return render(
    <StoreProvider>
      <MemoryRouter initialEntries={[`/pages/${slug}`]}>
        <Routes>
          <Route path="/pages/:slug" element={<PageEditor />} />
        </Routes>
      </MemoryRouter>
    </StoreProvider>
  )
}

test('Pages list shows all 3 pages', () => {
  renderPagesList()
  expect(screen.getByText('Philosophy — TRUTH')).toBeInTheDocument()
  expect(screen.getByText('Process — Three Phases')).toBeInTheDocument()
  expect(screen.getByText('Contact & Partnerships')).toBeInTheDocument()
})

test('Page Editor shows the correct section title', () => {
  renderPageEditor('philosophy')
  expect(screen.getByText('Philosophy — TRUTH')).toBeInTheDocument()
})
