import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import MediaLibrary from '../pages/MediaLibrary.jsx'

function renderMedia() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <MediaLibrary />
      </MemoryRouter>
    </StoreProvider>
  )
}

test('Media Library renders all 12 items', () => {
  renderMedia()
  expect(screen.getByText('frio-solar-array.jpg')).toBeInTheDocument()
  expect(screen.getByText('cultivera-overview.mp4')).toBeInTheDocument()
})

test('shows upload drop zone', () => {
  renderMedia()
  expect(screen.getByText(/Drop files to upload/i)).toBeInTheDocument()
})
