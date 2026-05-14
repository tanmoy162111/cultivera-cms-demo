import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import Layout from '../components/Layout.jsx'

test('Layout renders sidebar and topbar', () => {
  render(
    <StoreProvider>
      <MemoryRouter>
        <Layout>
          <span>content</span>
        </Layout>
      </MemoryRouter>
    </StoreProvider>
  )
  expect(screen.getByText('Content Studio')).toBeInTheDocument()
  expect(screen.getByText('content')).toBeInTheDocument()
})
