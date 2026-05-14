import { render, screen, act } from '@testing-library/react'
import { StoreProvider, useStore } from '../hooks/useStore.jsx'

function TestConsumer() {
  const { state, dispatch } = useStore()
  return (
    <div>
      <span data-testid="count">{state.projects.length}</span>
      <button onClick={() => dispatch({ type: 'DELETE_PROJECT', id: state.projects[0].id })}>
        delete
      </button>
    </div>
  )
}

test('store initialises with 4 projects', () => {
  render(<StoreProvider><TestConsumer /></StoreProvider>)
  expect(screen.getByTestId('count').textContent).toBe('4')
})

test('DELETE_PROJECT removes a project', () => {
  render(<StoreProvider><TestConsumer /></StoreProvider>)
  act(() => { screen.getByText('delete').click() })
  expect(screen.getByTestId('count').textContent).toBe('3')
})
