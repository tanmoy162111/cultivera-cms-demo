import '@testing-library/jest-dom'

Object.defineProperty(navigator, 'clipboard', {
  value: { writeText: () => Promise.resolve() },
  writable: true,
})
