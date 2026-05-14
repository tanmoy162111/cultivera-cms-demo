import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import ProjectsList from '../pages/ProjectsList.jsx'

function renderList() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <ProjectsList />
      </MemoryRouter>
    </StoreProvider>
  )
}

test('shows all 4 projects initially', () => {
  renderList()
  expect(screen.getAllByText(/Edit →/).length).toBe(4)
})

test('search filters projects by title', () => {
  renderList()
  fireEvent.change(screen.getByPlaceholderText('Search projects…'), { target: { value: 'FRiO' } })
  expect(screen.getAllByText(/Edit →/).length).toBe(1)
  expect(screen.getByText('FRiO — Solar Cold Chain System')).toBeInTheDocument()
})
