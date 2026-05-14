import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import HeroEditor from '../pages/HeroEditor.jsx'

function renderHero() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <HeroEditor />
      </MemoryRouter>
    </StoreProvider>
  )
}

test('loads hero data into fields', () => {
  renderHero()
  expect(screen.getByDisplayValue('We build the field. You build the campaign.')).toBeInTheDocument()
})

test('live preview updates when headline changes', () => {
  renderHero()
  const input = screen.getByDisplayValue('We build the field. You build the campaign.')
  fireEvent.change(input, { target: { value: 'New Headline' } })
  expect(screen.getAllByText('New Headline').length).toBeGreaterThanOrEqual(1)
})
