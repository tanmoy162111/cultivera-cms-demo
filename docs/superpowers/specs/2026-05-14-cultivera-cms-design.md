# Cultivera CMS — Clickable Demo Design Spec

**Date:** 2026-05-14
**Purpose:** Pre-sales demo for the Cultivera brand site (brand.cultivera.net). A clickable frontend prototype to show the client what their custom CMS would look and feel like before any real backend work begins.

---

## 1. Goal

Deliver a browser-based, clickable CMS admin demo — no backend, no authentication, no database. The client can navigate between screens, edit mock content fields, and see the interface behave like a real product. The demo is deployable to a public URL (Vercel/Netlify) so the client can explore it independently.

---

## 2. Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Mock data | JSON files in `/src/data/` |
| State | React component state (resets on refresh — acceptable for demo) |
| Deployment | Vercel or Netlify static deploy |

No backend. No auth. No database.

---

## 3. Visual Design

**Theme:** Dark & modern — matches the sophisticated identity of the live Cultivera site.

- Background: `#0f172a` (slate-900)
- Sidebar: `#0f172a` with `#1e293b` borders
- Cards/panels: `#1e293b`
- Accent: `#0ea5e9` (sky-500) for primary actions
- Success/Published: `#22c55e` (green-500)
- Draft/Warning: `#f59e0b` (amber-500)
- Body text: `#e2e8f0`, muted: `#64748b`

**Layout:** Fixed left sidebar (200px) + top bar + scrollable main content area. Each screen is a full-page route.

---

## 4. Screens

### 4.1 Dashboard (`/`)
- Stat cards: total projects, total pages, media file count, last edit timestamp
- Field Projects table: title, status badge (Published / Draft), Edit link
- "+ New Project" button (navigates to blank Project Editor)

### 4.2 Projects List (`/projects`)
- Full table of all project cards with search input
- Columns: title, project ID, status badge, tags, Edit / Delete actions
- "+ New Project" button

### 4.3 Project Editor (`/projects/:id`)
Two-column layout:
- **Left (main):** Project title, Project ID, Description (textarea), Thematic tags (chip input), Linked data URL
- **Right (meta panel):** Status selector (Published / Draft), Cover image upload zone
- Top bar actions: Save Draft, Publish

Mock projects (seeded from `/src/data/projects.json`):
- FRiO — Solar Cold Chain System (Published)
- Delta Resilience Alliance (Published)
- C3 Climate / Classroom / Career (Draft)
- Dheupar Prosperity Network (Published)

### 4.4 Hero Editor (`/hero`)
- Editable fields: Main headline, Tagline, Sub-copy, System status label
- Live preview panel below the form showing how the content renders on the site
- Save button updates component state

### 4.5 Pages List (`/pages`)
- List of static content sections: Philosophy ("TRUTH"), Process (3 phases), Contact
- Each row has an Edit link

### 4.6 Page Editor (`/pages/:slug`)
- Section title (read-only label)
- Rich text editor (TipTap) for body content
- Save Draft / Publish actions

### 4.7 Media Library (`/media`)
- CSS grid of image/file thumbnails
- Simulated drag-and-drop upload zone (shows preview of dropped file, no real upload)
- Each item has filename, file size label, Copy URL action

---

## 5. Navigation

Fixed sidebar with 5 items:
1. Dashboard (⊞)
2. Projects (◈)
3. Pages (◻)
4. Media (⊡)
5. Hero (✦)

Active item highlighted with `#1e3a5f` background and `#38bdf8` text. Current user email and role shown at sidebar bottom.

Top bar: breadcrumb path on left, "↗ Preview Site" link (opens `brand.cultivera.net`) on right.

---

## 6. Mock Data

All data lives in `/src/data/`. Files:

- `projects.json` — array of 4 project objects (id, title, description, status, tags, dataUrl, imageUrl)
- `pages.json` — array of 3 page objects (slug, title, body HTML)
- `media.json` — array of 12 media objects (filename, size, url, type)
- `hero.json` — single object (headline, tagline, subCopy, statusLabel)

CRUD actions mutate React state only. A refresh resets to the seed data — this is acceptable for a pre-sales demo.

---

## 7. Deployment

- `vite build` produces a static `/dist` folder
- Deploy to Vercel or Netlify via drag-and-drop or CLI
- Client receives a shareable URL to explore the demo independently

---

## 8. Out of Scope (for this demo)

- Real authentication / login screen
- Database or API integration
- Laravel backend
- Multi-user roles
- Audit logs or revision history
- Email notifications

These are features for the real product build, after client sign-off.
