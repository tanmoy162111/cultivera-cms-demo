import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import Dashboard from '../pages/Dashboard.jsx'

function renderDashboard() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    </StoreProvider>
  )
}

test('Dashboard shows project count stat card', () => {
  renderDashboard()
  expect(screen.getByText('PROJECTS')).toBeInTheDocument()
})

test('Dashboard lists all 4 projects', () => {
  renderDashboard()
  expect(screen.getByText('FRiO — Solar Cold Chain System')).toBeInTheDocument()
  expect(screen.getByText('Delta Resilience Alliance')).toBeInTheDocument()
  expect(screen.getByText('C3 Climate / Classroom / Career')).toBeInTheDocument()
  expect(screen.getByText('Dheupar Prosperity Network')).toBeInTheDocument()
})
