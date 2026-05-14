import { render, screen } from '@testing-library/react'
import StatusBadge from '../components/StatusBadge.jsx'
import StatCard from '../components/StatCard.jsx'
import TagChip from '../components/TagChip.jsx'

test('StatusBadge renders Published', () => {
  render(<StatusBadge status="published" />)
  expect(screen.getByText('Published')).toBeInTheDocument()
})

test('StatusBadge renders Draft', () => {
  render(<StatusBadge status="draft" />)
  expect(screen.getByText('Draft')).toBeInTheDocument()
})

test('StatCard renders label and value', () => {
  render(<StatCard label="Projects" value={4} sub="3 published" />)
  expect(screen.getByText('PROJECTS')).toBeInTheDocument()
  expect(screen.getByText('4')).toBeInTheDocument()
  expect(screen.getByText('3 published')).toBeInTheDocument()
})

test('TagChip renders tag text', () => {
  render(<TagChip label="Resilience" />)
  expect(screen.getByText('Resilience')).toBeInTheDocument()
})
