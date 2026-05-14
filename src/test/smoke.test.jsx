import { render, screen } from '@testing-library/react'
import App from '../App.jsx'

test('App renders without crashing', () => {
  render(<App />)
  expect(screen.getByText('Cultivera CMS')).toBeInTheDocument()
})
