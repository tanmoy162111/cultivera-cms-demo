import { createContext, useContext, useReducer } from 'react'
import projectsData from '../data/projects.json'
import pagesData from '../data/pages.json'
import mediaData from '../data/media.json'
import heroData from '../data/hero.json'

const StoreContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => p.id === action.payload.id ? action.payload : p),
      }
    case 'DELETE_PROJECT':
      return { ...state, projects: state.projects.filter(p => p.id !== action.id) }
    case 'UPDATE_PAGE':
      return {
        ...state,
        pages: state.pages.map(p => p.slug === action.payload.slug ? action.payload : p),
      }
    case 'UPDATE_HERO':
      return { ...state, hero: action.payload }
    case 'ADD_MEDIA':
      return { ...state, media: [action.payload, ...state.media] }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    projects: projectsData,
    pages: pagesData,
    media: mediaData,
    hero: heroData,
  })
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
