import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import ProjectEditor from '../pages/ProjectEditor.jsx'

function renderEditor(path = '/projects/frio-001') {
  return render(
    <StoreProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectEditor />} />
          <Route path="/projects/new" element={<ProjectEditor />} />
        </Routes>
      </MemoryRouter>
    </StoreProvider>
  )
}

test('loads existing project data into form', () => {
  renderEditor('/projects/frio-001')
  expect(screen.getByDisplayValue('FRiO — Solar Cold Chain System')).toBeInTheDocument()
})

test('shows blank form for new project', () => {
  renderEditor('/projects/new')
  expect(screen.getByPlaceholderText('Project title')).toHaveValue('')
})

test('title field is editable', () => {
  renderEditor('/projects/frio-001')
  const input = screen.getByDisplayValue('FRiO — Solar Cold Chain System')
  fireEvent.change(input, { target: { value: 'Updated Title' } })
  expect(input.value).toBe('Updated Title')
})
