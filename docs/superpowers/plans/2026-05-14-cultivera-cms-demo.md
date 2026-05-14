# Cultivera CMS Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clickable React + Vite CMS admin demo for the Cultivera brand site, deployable to Vercel as a shareable client proposal.

**Architecture:** Single-page React app with React Router v6 for client-side navigation. Four mock JSON files simulate a real database. A React Context + useReducer store handles CRUD — state resets on refresh, which is acceptable for a demo. Dark modern UI with Tailwind CSS v3.

**Tech Stack:** React 18, Vite 5, React Router v6, Tailwind CSS v3, TipTap (rich text editor), Vitest, @testing-library/react

---

## Task 1: Scaffold Vite + React project

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`

- [ ] **Step 1: Scaffold in the project root**

```bash
npm create vite@latest . -- --template react
```

If prompted "Target directory is not empty", select **"Ignore files and continue"**.

- [ ] **Step 2: Install all dependencies**

```bash
npm install react-router-dom @tiptap/react @tiptap/starter-kit
npm install -D tailwindcss@3 postcss autoprefixer vitest @testing-library/react @testing-library/jest-dom @vitejs/plugin-react jsdom
```

- [ ] **Step 3: Initialise Tailwind**

```bash
npx tailwindcss init -p
```

This creates `tailwind.config.js` and `postcss.config.js`.

- [ ] **Step 4: Configure `tailwind.config.js`**

Replace the generated file with:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

- [ ] **Step 5: Replace `src/index.css` with Tailwind directives**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* { box-sizing: border-box; }
body { margin: 0; font-family: 'Inter', system-ui, sans-serif; }
```

- [ ] **Step 6: Replace `src/App.jsx` with a bare placeholder**

```jsx
export default function App() {
  return <div className="bg-slate-900 min-h-screen text-slate-200 p-8">Cultivera CMS</div>
}
```

- [ ] **Step 7: Replace `src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 8: Verify dev server starts**

```bash
npm run dev
```

Expected: dev server at `http://localhost:5173`, dark page reads "Cultivera CMS".

- [ ] **Step 9: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Vite + React + Tailwind project"
```

---

## Task 2: Configure Vitest

**Files:**
- Modify: `vite.config.js`
- Create: `src/test/setup.js`

- [ ] **Step 1: Update `vite.config.js` to add test config**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
```

- [ ] **Step 2: Create `src/test/setup.js`**

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 3: Add test script to `package.json`**

Open `package.json` and add to the `"scripts"` section:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: Write a smoke test to confirm Vitest works**

Create `src/test/smoke.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import App from '../App.jsx'

test('App renders without crashing', () => {
  render(<App />)
  expect(screen.getByText('Cultivera CMS')).toBeInTheDocument()
})
```

- [ ] **Step 5: Run tests**

```bash
npm test
```

Expected: 1 test passes.

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "chore: configure Vitest + Testing Library"
```

---

## Task 3: Create mock data files

**Files:**
- Create: `src/data/projects.json`
- Create: `src/data/pages.json`
- Create: `src/data/media.json`
- Create: `src/data/hero.json`

- [ ] **Step 1: Create `src/data/projects.json`**

```json
[
  {
    "id": "frio-001",
    "projectId": "FRiO-001",
    "title": "FRiO — Solar Cold Chain System",
    "description": "Solar-powered cold chain infrastructure deployed across rural Bangladesh, enabling preservation of perishable goods and reducing post-harvest loss by up to 40%.",
    "status": "published",
    "tags": ["Sustainability", "Resilience"],
    "dataUrl": "https://data.cultivera.net/frio",
    "imageUrl": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600"
  },
  {
    "id": "delta-002",
    "projectId": "DRA-002",
    "title": "Delta Resilience Alliance",
    "description": "Mobile processing units and community resilience hubs supporting climate-adaptive livelihoods in the Ganges-Brahmaputra delta region.",
    "status": "published",
    "tags": ["Resilience", "Equity"],
    "dataUrl": "https://data.cultivera.net/delta",
    "imageUrl": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600"
  },
  {
    "id": "c3-003",
    "projectId": "C3-003",
    "title": "C3 Climate / Classroom / Career",
    "description": "Integrated education ecosystem linking climate science, vocational training, and employment pathways for youth in underserved coastal communities.",
    "status": "draft",
    "tags": ["Education", "Equity"],
    "dataUrl": "https://data.cultivera.net/c3",
    "imageUrl": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600"
  },
  {
    "id": "dheupar-004",
    "projectId": "DPN-004",
    "title": "Dheupar Prosperity Network",
    "description": "Distributed resilience hub network providing last-mile connectivity, market access, and financial services to remote agricultural communities.",
    "status": "published",
    "tags": ["Resilience", "Sustainability"],
    "dataUrl": "https://data.cultivera.net/dheupar",
    "imageUrl": "https://images.unsplash.com/photo-1593113630400-ea4288922559?w=600"
  }
]
```

- [ ] **Step 2: Create `src/data/pages.json`**

```json
[
  {
    "slug": "philosophy",
    "title": "Philosophy — TRUTH",
    "body": "<p>We operate on a simple premise: the world does not need more fabricated impact. It needs <strong>verifiable systems</strong> that create real change and generate authentic stories worth telling.</p><p>Cultivera builds the infrastructure first. The narrative follows from evidence, not aspiration.</p>"
  },
  {
    "slug": "process",
    "title": "Process — Three Phases",
    "body": "<p><strong>Phase 1: Co-Design.</strong> We align with your campaign goals and identify the communities, geographies, and impact themes that match your brand's authentic story.</p><p><strong>Phase 2: Field Engineering.</strong> Our team deploys physical infrastructure — solar systems, mobile units, connectivity hubs — in Bangladesh and across South Asia.</p><p><strong>Phase 3: Narrative Delivery.</strong> We produce verified data, field documentation, and campaign-ready assets tied directly to the infrastructure we built.</p>"
  },
  {
    "slug": "contact",
    "title": "Contact & Partnerships",
    "body": "<p>We work with brands, NGOs, and impact investors who are serious about authentic storytelling.</p><p>Reach us at <strong>partnerships@cultivera.net</strong> to discuss how we can build your field.</p>"
  }
]
```

- [ ] **Step 3: Create `src/data/media.json`**

```json
[
  { "id": "m-01", "filename": "frio-solar-array.jpg", "size": "2.4 MB", "type": "image", "url": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=300" },
  { "id": "m-02", "filename": "delta-hub-exterior.jpg", "size": "1.8 MB", "type": "image", "url": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=300" },
  { "id": "m-03", "filename": "c3-classroom-session.jpg", "size": "3.1 MB", "type": "image", "url": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300" },
  { "id": "m-04", "filename": "dheupar-network-map.jpg", "size": "0.9 MB", "type": "image", "url": "https://images.unsplash.com/photo-1593113630400-ea4288922559?w=300" },
  { "id": "m-05", "filename": "field-team-bangladesh.jpg", "size": "2.2 MB", "type": "image", "url": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300" },
  { "id": "m-06", "filename": "solar-installation-02.jpg", "size": "1.5 MB", "type": "image", "url": "https://images.unsplash.com/photo-1620714223084-8fcacc2dfd4d?w=300" },
  { "id": "m-07", "filename": "community-workshop.jpg", "size": "2.7 MB", "type": "image", "url": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300" },
  { "id": "m-08", "filename": "impact-report-2024.pdf", "size": "4.3 MB", "type": "pdf", "url": "#" },
  { "id": "m-09", "filename": "frio-data-sheet.pdf", "size": "0.8 MB", "type": "pdf", "url": "#" },
  { "id": "m-10", "filename": "brand-guidelines.pdf", "size": "6.1 MB", "type": "pdf", "url": "#" },
  { "id": "m-11", "filename": "delta-progress-video.mp4", "size": "48 MB", "type": "video", "url": "#" },
  { "id": "m-12", "filename": "cultivera-overview.mp4", "size": "120 MB", "type": "video", "url": "#" }
]
```

- [ ] **Step 4: Create `src/data/hero.json`**

```json
{
  "headline": "We build the field. You build the campaign.",
  "tagline": "Authentic impact infrastructure for modern brand storytelling.",
  "subCopy": "Cultivera designs and deploys real-world field systems — solar cold chains, resilience hubs, education ecosystems — then delivers the verified data and narrative assets your campaign needs.",
  "statusLabel": "Field nodes: ACTIVE"
}
```

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add mock data files for all four content areas"
```

---

## Task 4: Build global state store

**Files:**
- Create: `src/hooks/useStore.jsx`
- Create: `src/test/useStore.test.jsx`

- [ ] **Step 1: Write a failing test for the store**

Create `src/test/useStore.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npm test
```

Expected: 2 tests fail — `useStore` not defined.

- [ ] **Step 3: Create `src/hooks/useStore.jsx`**

```jsx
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
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm test
```

Expected: 3 tests pass (including the smoke test from Task 2).

- [ ] **Step 5: Commit**

```bash
git add src/hooks/ src/test/useStore.test.jsx
git commit -m "feat: add global store with useReducer for mock CRUD"
```

---

## Task 5: Build shared UI components

**Files:**
- Create: `src/components/StatusBadge.jsx`
- Create: `src/components/StatCard.jsx`
- Create: `src/components/TagChip.jsx`
- Create: `src/test/shared.test.jsx`

- [ ] **Step 1: Write failing tests for shared components**

Create `src/test/shared.test.jsx`:

```jsx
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
  expect(screen.getByText('Projects')).toBeInTheDocument()
  expect(screen.getByText('4')).toBeInTheDocument()
  expect(screen.getByText('3 published')).toBeInTheDocument()
})

test('TagChip renders tag text', () => {
  render(<TagChip label="Resilience" />)
  expect(screen.getByText('Resilience')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

Expected: 4 new tests fail — components not defined.

- [ ] **Step 3: Create `src/components/StatusBadge.jsx`**

```jsx
const styles = {
  published: 'bg-green-500/10 text-green-400 border border-green-500/30',
  draft: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[status] ?? styles.draft}`}>
      {status === 'published' ? 'Published' : 'Draft'}
    </span>
  )
}
```

- [ ] **Step 4: Create `src/components/StatCard.jsx`**

```jsx
export default function StatCard({ label, value, sub }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <div className="text-slate-500 text-[10px] tracking-widest uppercase mb-1">{label}</div>
      <div className="text-slate-100 text-2xl font-bold">{value}</div>
      {sub && <div className="text-slate-500 text-xs mt-1">{sub}</div>}
    </div>
  )
}
```

- [ ] **Step 5: Create `src/components/TagChip.jsx`**

```jsx
export default function TagChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 px-3 py-0.5 rounded-full text-xs">
      {label}
      {onRemove && (
        <button onClick={onRemove} className="ml-1 text-sky-500 hover:text-sky-300 leading-none">&times;</button>
      )}
    </span>
  )
}
```

- [ ] **Step 6: Run tests to confirm all pass**

```bash
npm test
```

Expected: 7 tests pass.

- [ ] **Step 7: Commit**

```bash
git add src/components/StatusBadge.jsx src/components/StatCard.jsx src/components/TagChip.jsx src/test/shared.test.jsx
git commit -m "feat: add StatusBadge, StatCard, and TagChip components"
```

---

## Task 6: Build Layout shell (Sidebar + TopBar)

**Files:**
- Create: `src/components/Sidebar.jsx`
- Create: `src/components/TopBar.jsx`
- Create: `src/components/Layout.jsx`

- [ ] **Step 1: Create `src/components/Sidebar.jsx`**

```jsx
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '⊞', end: true },
  { to: '/projects', label: 'Projects', icon: '◈' },
  { to: '/pages', label: 'Pages', icon: '◻' },
  { to: '/media', label: 'Media', icon: '⊡' },
  { to: '/hero', label: 'Hero', icon: '✦' },
]

export default function Sidebar() {
  return (
    <aside className="w-[200px] bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0">
      <div className="px-4 py-5 border-b border-slate-800">
        <div className="text-slate-500 text-[10px] tracking-widest uppercase mb-0.5">Cultivera</div>
        <div className="text-slate-100 font-bold text-sm">Content Studio</div>
      </div>

      <nav className="flex-1 p-2 space-y-0.5">
        {navItems.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-sky-900/40 text-sky-400'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <span className="text-base">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-3 border-t border-slate-800">
        <div className="text-slate-500 text-xs">admin@cultivera.net</div>
        <div className="text-slate-600 text-[11px] mt-0.5">Administrator</div>
      </div>
    </aside>
  )
}
```

- [ ] **Step 2: Create `src/components/TopBar.jsx`**

```jsx
import { useLocation } from 'react-router-dom'

const labels = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/hero': 'Hero Editor',
  '/pages': 'Pages',
  '/media': 'Media Library',
}

export default function TopBar({ sub }) {
  const { pathname } = useLocation()
  const base = '/' + pathname.split('/')[1]
  const section = labels[base] ?? 'Editor'

  return (
    <header className="h-12 border-b border-slate-800 flex items-center justify-between px-5 flex-shrink-0">
      <div className="text-slate-400 text-sm">
        {sub ? (
          <><span className="text-slate-600">{section}</span> / {sub}</>
        ) : section}
      </div>
      <a
        href="https://brand.cultivera.net"
        target="_blank"
        rel="noreferrer"
        className="bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors"
      >
        ↗ Preview Site
      </a>
    </header>
  )
}
```

- [ ] **Step 3: Create `src/components/Layout.jsx`**

```jsx
import Sidebar from './Sidebar.jsx'
import TopBar from './TopBar.jsx'

export default function Layout({ children, topBarSub }) {
  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar sub={topBarSub} />
        <main className="flex-1 overflow-y-auto p-5">
          {children}
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Wire up router in `src/App.jsx`**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './hooks/useStore.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProjectsList from './pages/ProjectsList.jsx'
import ProjectEditor from './pages/ProjectEditor.jsx'
import HeroEditor from './pages/HeroEditor.jsx'
import PagesList from './pages/PagesList.jsx'
import PageEditor from './pages/PageEditor.jsx'
import MediaLibrary from './pages/MediaLibrary.jsx'

// Placeholder pages — replaced in later tasks
const Placeholder = ({ name }) => (
  <div className="text-slate-400 p-4">{name} — coming soon</div>
)

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/new" element={<ProjectEditor />} />
          <Route path="/projects/:id" element={<ProjectEditor />} />
          <Route path="/hero" element={<HeroEditor />} />
          <Route path="/pages" element={<PagesList />} />
          <Route path="/pages/:slug" element={<PageEditor />} />
          <Route path="/media" element={<MediaLibrary />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
```

- [ ] **Step 5: Create stub page files so the router doesn't error**

Create each of these files with just a default export:

`src/pages/Dashboard.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function Dashboard() {
  return <Layout><p className="text-slate-400">Dashboard</p></Layout>
}
```

`src/pages/ProjectsList.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function ProjectsList() {
  return <Layout><p className="text-slate-400">Projects</p></Layout>
}
```

`src/pages/ProjectEditor.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function ProjectEditor() {
  return <Layout><p className="text-slate-400">Project Editor</p></Layout>
}
```

`src/pages/HeroEditor.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function HeroEditor() {
  return <Layout><p className="text-slate-400">Hero Editor</p></Layout>
}
```

`src/pages/PagesList.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function PagesList() {
  return <Layout><p className="text-slate-400">Pages</p></Layout>
}
```

`src/pages/PageEditor.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function PageEditor() {
  return <Layout><p className="text-slate-400">Page Editor</p></Layout>
}
```

`src/pages/MediaLibrary.jsx`:
```jsx
import Layout from '../components/Layout.jsx'
export default function MediaLibrary() {
  return <Layout><p className="text-slate-400">Media Library</p></Layout>
}
```

- [ ] **Step 6: Update smoke test to use MemoryRouter**

Replace `src/test/smoke.test.jsx`:

```jsx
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
```

- [ ] **Step 7: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 8: Verify in browser**

```bash
npm run dev
```

Open `http://localhost:5173`. You should see the dark sidebar with 5 nav items and the top bar with "↗ Preview Site". Clicking nav links should change the breadcrumb.

- [ ] **Step 9: Commit**

```bash
git add src/
git commit -m "feat: add Layout shell with Sidebar, TopBar, and router"
```

---

## Task 7: Build Dashboard screen

**Files:**
- Modify: `src/pages/Dashboard.jsx`
- Create: `src/test/Dashboard.test.jsx`

- [ ] **Step 1: Write a failing test**

Create `src/test/Dashboard.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

Expected: 2 new tests fail.

- [ ] **Step 3: Replace `src/pages/Dashboard.jsx`**

```jsx
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function Dashboard() {
  const { state } = useStore()
  const published = state.projects.filter(p => p.status === 'published').length

  return (
    <Layout>
      <div className="grid grid-cols-4 gap-3 mb-6">
        <StatCard label="Projects" value={state.projects.length} sub={`${published} published`} />
        <StatCard label="Pages" value={state.pages.length} sub="All live" />
        <StatCard label="Media Files" value={state.media.length} sub={`${state.media.filter(m => m.type === 'image').length} images`} />
        <StatCard label="Last Edit" value="Now" sub="Via this demo" />
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-slate-100 font-semibold text-sm">Field Projects</h2>
          <Link
            to="/projects/new"
            className="text-xs bg-sky-500/10 text-sky-400 border border-sky-500/30 px-3 py-1 rounded hover:bg-sky-500/20 transition-colors"
          >
            + New Project
          </Link>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Title</th>
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-2.5 text-slate-500 text-xs font-medium uppercase tracking-wide">Tags</th>
              <th className="px-4 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {state.projects.map(project => (
              <tr key={project.id} className="border-b border-slate-900 hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-slate-200">{project.title}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-4 py-3 text-slate-500 text-xs">{project.tags.join(', ')}</td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/projects/${project.id}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">
                    Edit →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Verify in browser**

Navigate to `http://localhost:5173`. Confirm stat cards show correct counts, all 4 projects appear, status badges are correct colours, and "Edit →" links are clickable.

- [ ] **Step 6: Commit**

```bash
git add src/pages/Dashboard.jsx src/test/Dashboard.test.jsx
git commit -m "feat: implement Dashboard screen with stats and projects table"
```

---

## Task 8: Build Projects List screen

**Files:**
- Modify: `src/pages/ProjectsList.jsx`
- Create: `src/test/ProjectsList.test.jsx`

- [ ] **Step 1: Write failing tests**

Create `src/test/ProjectsList.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

- [ ] **Step 3: Replace `src/pages/ProjectsList.jsx`**

```jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import TagChip from '../components/TagChip.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function ProjectsList() {
  const { state, dispatch } = useStore()
  const [query, setQuery] = useState('')

  const filtered = state.projects.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  )

  function handleDelete(id) {
    if (confirm('Delete this project?')) {
      dispatch({ type: 'DELETE_PROJECT', id })
    }
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search projects…"
          className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 w-64 focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
        />
        <Link
          to="/projects/new"
          className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
        >
          + New Project
        </Link>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Title</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">ID</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs uppercase tracking-wide">Tags</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(project => (
              <tr key={project.id} className="border-b border-slate-900 hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-slate-200 font-medium">{project.title}</td>
                <td className="px-4 py-3 text-slate-500 text-xs font-mono">{project.projectId}</td>
                <td className="px-4 py-3"><StatusBadge status={project.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {project.tags.map(tag => <TagChip key={tag} label={tag} />)}
                  </div>
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <Link to={`/projects/${project.id}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">Edit →</Link>
                  <button onClick={() => handleDelete(project.id)} className="text-slate-600 hover:text-red-400 text-xs transition-colors">Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-600">No projects match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Verify in browser — navigate to `/projects`**

Confirm search filters the table in real time. Test Delete (cancelling the confirm dialog). Test "+ New Project" navigates to `/projects/new`.

- [ ] **Step 6: Commit**

```bash
git add src/pages/ProjectsList.jsx src/test/ProjectsList.test.jsx
git commit -m "feat: implement Projects List with search and delete"
```

---

## Task 9: Build Project Editor screen

**Files:**
- Modify: `src/pages/ProjectEditor.jsx`
- Create: `src/test/ProjectEditor.test.jsx`

- [ ] **Step 1: Write failing tests**

Create `src/test/ProjectEditor.test.jsx`:

```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import ProjectEditor from '../pages/ProjectEditor.jsx'

function renderEditor(path = '/projects/frio-001') {
  return render(
    <StoreProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectEditor />} />
          <Route path="/projects/new" element={<ProjectEditor />} />
        </Routes>
      </MemoryRouter>
    </StoreProvider>
  )
}

test('loads existing project data into form', () => {
  renderEditor('/projects/frio-001')
  expect(screen.getByDisplayValue('FRiO — Solar Cold Chain System')).toBeInTheDocument()
})

test('shows blank form for new project', () => {
  renderEditor('/projects/new')
  expect(screen.getByPlaceholderText('Project title')).toHaveValue('')
})

test('title field is editable', () => {
  renderEditor('/projects/frio-001')
  const input = screen.getByDisplayValue('FRiO — Solar Cold Chain System')
  fireEvent.change(input, { target: { value: 'Updated Title' } })
  expect(input.value).toBe('Updated Title')
})
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

- [ ] **Step 3: Replace `src/pages/ProjectEditor.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import TagChip from '../components/TagChip.jsx'
import { useStore } from '../hooks/useStore.jsx'

const EMPTY = { id: '', projectId: '', title: '', description: '', status: 'draft', tags: [], dataUrl: '', imageUrl: '' }

export default function ProjectEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const isNew = !id || id === 'new'

  const existing = isNew ? null : state.projects.find(p => p.id === id)
  const [form, setForm] = useState(existing ?? EMPTY)
  const [tagInput, setTagInput] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isNew && existing) setForm(existing)
  }, [id])

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setSaved(false)
  }

  function addTag() {
    const tag = tagInput.trim()
    if (tag && !form.tags.includes(tag)) set('tags', [...form.tags, tag])
    setTagInput('')
  }

  function removeTag(tag) {
    set('tags', form.tags.filter(t => t !== tag))
  }

  function save(status) {
    const payload = {
      ...form,
      status,
      id: form.id || `proj-${Date.now()}`,
      projectId: form.projectId || `PROJ-${Date.now()}`,
    }
    dispatch({ type: isNew ? 'ADD_PROJECT' : 'UPDATE_PROJECT', payload })
    setSaved(true)
    if (isNew) navigate(`/projects/${payload.id}`)
  }

  return (
    <Layout topBarSub={isNew ? 'New Project' : form.title}>
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => navigate('/projects')} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">← Back to Projects</button>
        <div className="flex gap-2">
          <button onClick={() => save('draft')} className="border border-slate-600 text-slate-300 hover:border-slate-500 text-sm px-4 py-1.5 rounded-md transition-colors">
            Save Draft
          </button>
          <button onClick={() => save('published')} className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors">
            {saved ? '✓ Published' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_260px] gap-4">
        {/* Main fields */}
        <div className="space-y-4">
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Project Title</label>
            <input
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Project title"
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Project ID</label>
            <input
              value={form.projectId}
              onChange={e => set('projectId', e.target.value)}
              placeholder="e.g. FRiO-001"
              className="w-full bg-slate-800 border border-slate-700 text-slate-500 font-mono rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={5}
              placeholder="Project description…"
              className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Thematic Tags</label>
            <div className="flex gap-2 flex-wrap mb-2">
              {form.tags.map(tag => <TagChip key={tag} label={tag} onRemove={() => removeTag(tag)} />)}
            </div>
            <div className="flex gap-2">
              <input
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTag()}
                placeholder="Add tag…"
                className="flex-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-sky-500 placeholder:text-slate-600"
              />
              <button onClick={addTag} className="bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm px-3 py-1.5 rounded-md transition-colors">Add</button>
            </div>
          </div>
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Linked Data URL</label>
            <input
              value={form.dataUrl}
              onChange={e => set('dataUrl', e.target.value)}
              placeholder="https://data.cultivera.net/…"
              className="w-full bg-slate-800 border border-slate-700 text-sky-400 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Meta panel */}
        <div className="space-y-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <div className="text-slate-500 text-xs uppercase tracking-widest mb-3">Status</div>
            {['published', 'draft'].map(s => (
              <button
                key={s}
                onClick={() => set('status', s)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm mb-1.5 transition-colors border ${
                  form.status === s
                    ? s === 'published'
                      ? 'border-green-500/50 bg-green-500/10 text-green-400'
                      : 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                    : 'border-slate-700 text-slate-500 hover:border-slate-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s === 'published' ? 'bg-green-400' : 'bg-slate-500'}`} />
                <span className="capitalize">{s}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <div className="text-slate-500 text-xs uppercase tracking-widest mb-3">Cover Image</div>
            {form.imageUrl ? (
              <div className="relative">
                <img src={form.imageUrl} alt="cover" className="w-full h-32 object-cover rounded-md" />
                <button
                  onClick={() => set('imageUrl', '')}
                  className="absolute top-1 right-1 bg-slate-900/80 text-slate-400 hover:text-red-400 rounded px-1.5 py-0.5 text-xs"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div
                className="border border-dashed border-slate-600 rounded-md p-6 text-center cursor-pointer hover:border-sky-500/50 transition-colors"
                onClick={() => set('imageUrl', 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600')}
              >
                <div className="text-slate-600 text-sm leading-loose">
                  Drop image here<br />or<br />
                  <span className="text-sky-400">Browse files</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Verify in browser**

Navigate to `/projects`, click "Edit →" on FRiO. Confirm form loads with existing data. Edit the title, add a tag, change status to Draft, click "Save Draft". Navigate back to Dashboard — the project should show "Draft" status. Click "+ New Project", fill in a title, click Publish — verify it appears in the projects list.

- [ ] **Step 6: Commit**

```bash
git add src/pages/ProjectEditor.jsx src/test/ProjectEditor.test.jsx
git commit -m "feat: implement Project Editor with CRUD and tag management"
```

---

## Task 10: Build Hero Editor screen

**Files:**
- Modify: `src/pages/HeroEditor.jsx`
- Create: `src/test/HeroEditor.test.jsx`

- [ ] **Step 1: Write failing tests**

Create `src/test/HeroEditor.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

- [ ] **Step 3: Replace `src/pages/HeroEditor.jsx`**

```jsx
import { useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function HeroEditor() {
  const { state, dispatch } = useStore()
  const [form, setForm] = useState({ ...state.hero })
  const [saved, setSaved] = useState(false)

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setSaved(false)
  }

  function save() {
    dispatch({ type: 'UPDATE_HERO', payload: form })
    setSaved(true)
  }

  return (
    <Layout topBarSub="Hero Editor">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-slate-100 font-semibold">Homepage Hero</h1>
        <button
          onClick={save}
          className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors"
        >
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Form */}
        <div className="space-y-4">
          {[
            { field: 'headline', label: 'Main Headline', placeholder: 'We build the field…' },
            { field: 'tagline', label: 'Tagline', placeholder: 'Authentic impact…' },
            { field: 'statusLabel', label: 'Status Label', placeholder: 'Field nodes: ACTIVE' },
          ].map(({ field, label, placeholder }) => (
            <div key={field}>
              <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">{label}</label>
              <input
                value={form[field]}
                onChange={e => set(field, e.target.value)}
                placeholder={placeholder}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          ))}
          <div>
            <label className="text-slate-500 text-xs uppercase tracking-widest block mb-1.5">Sub-copy</label>
            <textarea
              value={form.subCopy}
              onChange={e => set('subCopy', e.target.value)}
              rows={4}
              className="w-full bg-slate-800 border border-slate-700 text-slate-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Live preview */}
        <div>
          <div className="text-slate-500 text-xs uppercase tracking-widest mb-2">Live Preview</div>
          <div className="bg-slate-950 border border-slate-700 rounded-lg p-6 min-h-[260px] flex flex-col justify-center">
            <div className="text-sky-400 text-xs tracking-widest uppercase mb-3 font-mono">{form.statusLabel}</div>
            <h1 className="text-slate-100 text-xl font-bold leading-tight mb-2">{form.headline}</h1>
            <p className="text-slate-400 text-sm mb-3">{form.tagline}</p>
            <p className="text-slate-500 text-xs leading-relaxed">{form.subCopy}</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Verify in browser**

Navigate to `/hero`. Edit the headline — confirm the live preview panel updates instantly. Click "Save Changes" — navigate away and back, verify the data persisted in state.

- [ ] **Step 6: Commit**

```bash
git add src/pages/HeroEditor.jsx src/test/HeroEditor.test.jsx
git commit -m "feat: implement Hero Editor with live preview"
```

---

## Task 11: Build Pages List and Page Editor screens

**Files:**
- Modify: `src/pages/PagesList.jsx`
- Modify: `src/pages/PageEditor.jsx`
- Create: `src/test/Pages.test.jsx`

- [ ] **Step 1: Write failing tests**

Create `src/test/Pages.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from '../hooks/useStore.jsx'
import PagesList from '../pages/PagesList.jsx'
import PageEditor from '../pages/PageEditor.jsx'

function renderPagesList() {
  return render(
    <StoreProvider>
      <MemoryRouter>
        <PagesList />
      </MemoryRouter>
    </StoreProvider>
  )
}

function renderPageEditor(slug) {
  return render(
    <StoreProvider>
      <MemoryRouter initialEntries={[`/pages/${slug}`]}>
        <Routes>
          <Route path="/pages/:slug" element={<PageEditor />} />
        </Routes>
      </MemoryRouter>
    </StoreProvider>
  )
}

test('Pages list shows all 3 pages', () => {
  renderPagesList()
  expect(screen.getByText('Philosophy — TRUTH')).toBeInTheDocument()
  expect(screen.getByText('Process — Three Phases')).toBeInTheDocument()
  expect(screen.getByText('Contact & Partnerships')).toBeInTheDocument()
})

test('Page Editor shows the correct section title', () => {
  renderPageEditor('philosophy')
  expect(screen.getByText('Philosophy — TRUTH')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

- [ ] **Step 3: Replace `src/pages/PagesList.jsx`**

```jsx
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function PagesList() {
  const { state } = useStore()
  return (
    <Layout>
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-700">
          <h2 className="text-slate-100 font-semibold text-sm">Static Pages</h2>
        </div>
        <ul>
          {state.pages.map((page, i) => (
            <li key={page.slug} className={`flex items-center justify-between px-4 py-3 hover:bg-slate-700/30 transition-colors ${i < state.pages.length - 1 ? 'border-b border-slate-900' : ''}`}>
              <div>
                <div className="text-slate-200 text-sm font-medium">{page.title}</div>
                <div className="text-slate-600 text-xs mt-0.5 font-mono">/pages/{page.slug}</div>
              </div>
              <Link to={`/pages/${page.slug}`} className="text-slate-500 hover:text-sky-400 text-xs transition-colors">Edit →</Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Install TipTap**

TipTap was already installed in Task 1. Confirm it's present:

```bash
npm ls @tiptap/react
```

Expected: `@tiptap/react` listed with a version number.

- [ ] **Step 5: Replace `src/pages/PageEditor.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

function MenuBar({ editor }) {
  if (!editor) return null
  const btn = (action, label, active) => (
    <button
      key={label}
      onMouseDown={e => { e.preventDefault(); action() }}
      className={`px-2 py-1 text-xs rounded transition-colors ${active ? 'bg-sky-500/20 text-sky-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'}`}
    >
      {label}
    </button>
  )
  return (
    <div className="flex gap-1 flex-wrap border-b border-slate-700 pb-2 mb-3">
      {btn(() => editor.chain().focus().toggleBold().run(), 'Bold', editor.isActive('bold'))}
      {btn(() => editor.chain().focus().toggleItalic().run(), 'Italic', editor.isActive('italic'))}
      {btn(() => editor.chain().focus().toggleHeading({ level: 2 }).run(), 'H2', editor.isActive('heading', { level: 2 }))}
      {btn(() => editor.chain().focus().toggleBulletList().run(), 'List', editor.isActive('bulletList'))}
    </div>
  )
}

export default function PageEditor() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const page = state.pages.find(p => p.slug === slug)
  const [saved, setSaved] = useState(false)

  const editor = useEditor({
    extensions: [StarterKit],
    content: page?.body ?? '',
    editorProps: {
      attributes: {
        class: 'min-h-[300px] text-slate-300 text-sm leading-relaxed focus:outline-none prose prose-invert prose-sm max-w-none',
      },
    },
    onUpdate: () => setSaved(false),
  })

  useEffect(() => {
    if (editor && page) editor.commands.setContent(page.body)
  }, [slug])

  function save() {
    dispatch({ type: 'UPDATE_PAGE', payload: { ...page, body: editor.getHTML() } })
    setSaved(true)
  }

  if (!page) return <Layout><p className="text-slate-500">Page not found.</p></Layout>

  return (
    <Layout topBarSub={page.title}>
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => navigate('/pages')} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">← Back to Pages</button>
        <button onClick={save} className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold px-4 py-1.5 rounded-md transition-colors">
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg p-5">
        <h2 className="text-slate-100 font-semibold mb-4">{page.title}</h2>
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>
    </Layout>
  )
}
```

- [ ] **Step 6: Add TipTap editor styles to `src/index.css`**

Append to `src/index.css`:

```css
.ProseMirror p { margin: 0.5rem 0; }
.ProseMirror h2 { color: #e2e8f0; font-size: 1.1rem; font-weight: 600; margin: 1rem 0 0.5rem; }
.ProseMirror ul { padding-left: 1.25rem; list-style: disc; }
.ProseMirror strong { color: #f1f5f9; }
```

- [ ] **Step 7: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 8: Verify in browser**

Navigate to `/pages`, click "Edit →" on Philosophy. Confirm TipTap editor loads with existing content. Use Bold, H2, and List toolbar buttons. Click "Save Changes" and navigate away — return to confirm state persisted.

- [ ] **Step 9: Commit**

```bash
git add src/pages/PagesList.jsx src/pages/PageEditor.jsx src/index.css src/test/Pages.test.jsx
git commit -m "feat: implement Pages List and Page Editor with TipTap rich text"
```

---

## Task 12: Build Media Library screen

**Files:**
- Modify: `src/pages/MediaLibrary.jsx`
- Create: `src/test/MediaLibrary.test.jsx`

- [ ] **Step 1: Write failing tests**

Create `src/test/MediaLibrary.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run to confirm tests fail**

```bash
npm test
```

- [ ] **Step 3: Replace `src/pages/MediaLibrary.jsx`**

```jsx
import { useRef, useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useStore } from '../hooks/useStore.jsx'

const typeIcon = { image: '🖼', pdf: '📄', video: '🎬' }

export default function MediaLibrary() {
  const { state, dispatch } = useStore()
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (!file) return
    simulateUpload(file)
  }

  function handleFileInput(e) {
    const file = e.target.files[0]
    if (!file) return
    simulateUpload(file)
  }

  function simulateUpload(file) {
    const type = file.type.startsWith('image') ? 'image' : file.type === 'application/pdf' ? 'pdf' : 'video'
    const url = type === 'image' ? URL.createObjectURL(file) : '#'
    dispatch({
      type: 'ADD_MEDIA',
      payload: {
        id: `m-${Date.now()}`,
        filename: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type,
        url,
      },
    })
  }

  return (
    <Layout topBarSub="Media Library">
      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        className={`border-2 border-dashed rounded-lg p-6 text-center mb-5 cursor-pointer transition-colors ${
          dragging ? 'border-sky-500 bg-sky-500/5' : 'border-slate-700 hover:border-slate-600'
        }`}
      >
        <input ref={inputRef} type="file" className="hidden" onChange={handleFileInput} accept="image/*,application/pdf,video/*" />
        <div className="text-slate-500 text-sm">
          Drop files to upload, or <span className="text-sky-400">browse</span>
        </div>
        <div className="text-slate-700 text-xs mt-1">Images, PDFs, Videos</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-3">
        {state.media.map(item => (
          <div key={item.id} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden group">
            {item.type === 'image' ? (
              <img src={item.url} alt={item.filename} className="w-full h-28 object-cover" />
            ) : (
              <div className="w-full h-28 flex items-center justify-center bg-slate-900 text-4xl">
                {typeIcon[item.type]}
              </div>
            )}
            <div className="p-2.5">
              <div className="text-slate-300 text-xs font-medium truncate">{item.filename}</div>
              <div className="text-slate-600 text-xs mt-0.5 flex items-center justify-between">
                <span>{item.size}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(item.url)}
                  className="text-slate-600 hover:text-sky-400 transition-colors opacity-0 group-hover:opacity-100"
                  title="Copy URL"
                >
                  Copy URL
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Verify in browser**

Navigate to `/media`. Confirm image thumbnails display, PDF/video items show emoji icons. Drag an image file onto the drop zone — it should appear as the first item in the grid with a browser-local preview URL.

- [ ] **Step 6: Commit**

```bash
git add src/pages/MediaLibrary.jsx src/test/MediaLibrary.test.jsx
git commit -m "feat: implement Media Library with simulated drag-and-drop upload"
```

---

## Task 13: Polish and deploy to Vercel

**Files:**
- Modify: `index.html`
- Create: `vercel.json`

- [ ] **Step 1: Update `index.html` title and font**

Replace the `<head>` section in `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌿</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cultivera CMS</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Create `vercel.json` for SPA routing**

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

This ensures React Router routes work after a Vercel deploy (direct URL access doesn't 404).

- [ ] **Step 3: Run final test suite**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 4: Build for production**

```bash
npm run build
```

Expected: `dist/` folder created with no errors.

- [ ] **Step 5: Commit**

```bash
git add index.html vercel.json
git commit -m "chore: polish HTML, add Inter font, add vercel.json for SPA routing"
```

- [ ] **Step 6: Push to GitHub and deploy to Vercel**

```bash
# Create a GitHub repo and push (replace YOUR_USERNAME with your GitHub username)
gh repo create cultivera-cms-demo --public --source=. --remote=origin --push
```

Then open [vercel.com/new](https://vercel.com/new), click "Import Git Repository", select `cultivera-cms-demo`, and click **Deploy**. Vercel auto-detects Vite and runs `npm run build`.

- [ ] **Step 7: Share the deploy URL with the client**

Vercel provides a URL like `https://cultivera-cms-demo.vercel.app`. Share this with the client along with a short walkthrough of the key flows:
1. Dashboard → view all projects
2. Edit a project → change title, publish
3. Hero Editor → edit headline, see live preview
4. Media Library → drag-drop an image
