# Mini Lead Tracker

## Project Overview

Mini Lead Tracker is a clean, single-page web app for tracking sales prospects locally.

It helps users manage their sales pipeline without any backend, database, or external API. All data is persisted in the browser using `localStorage`, making it fast, private, and fully offline-capable.

The goal was to build a polished small tool that demonstrates good frontend structure, clean code, and clear UX — not a complex CRM.

---

## Stack

| Technology | Role |
|---|---|
| **React** | UI library |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **TailwindCSS v4** | Utility-first styling |
| **localStorage** | Client-side data persistence |

No backend. No database. No external API.

---

## Features

- **Add prospects** — Name, Company, Email, Stage, Notes (with form validation)
- **Edit prospects** — Inline form reuse with pre-filled values
- **Delete prospects** — Custom confirmation modal before deletion
- **Filter by stage** — Click any stage counter to filter (New, Contacted, Qualified, Proposal, Won, Lost)
- **Live counters** — Stage counters update automatically on every add, edit, or delete
- **localStorage persistence** — Data survives page refresh
- **Responsive design** — Works on mobile, tablet, and desktop
- **Empty states** — Contextual messages when there are no prospects or no matches for a filter

---

## How to Run Locally

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173/`.

---

## Architectural Decisions

### 1. localStorage for persistence

The brief requires no backend. All prospect data is stored client-side under the key `mini-lead-tracker-leads` using a custom `useLocalStorage` hook that keeps React state and localStorage in sync automatically.

### 2. Centralized stage configuration

All stages, colors, and icons are defined once in `src/constants/stages.ts`. This single source of truth is reused across form selects, filter buttons, counters, and stage badges — eliminating duplicated logic and making it easy to add or modify stages.

### 3. Small component structure

The app is split into focused, single-responsibility components:

```
src/
├── components/
│   ├── LeadForm.tsx        # Add/Edit form with validation
│   ├── LeadCard.tsx        # Prospect card with hover actions
│   ├── StageCounters.tsx   # Counter badges that double as filter buttons
│   ├── EmptyState.tsx      # Empty and filtered-empty states
│   └── DeleteModal.tsx     # Delete confirmation modal
├── hooks/
│   └── useLocalStorage.ts  # React state ↔ localStorage sync
├── types/
│   └── lead.ts             # Lead & LeadStage type definitions
├── constants/
│   └── stages.ts           # Centralized stage config
├── App.tsx                  # Main orchestrator
├── main.tsx                 # Entry point
└── index.css                # Tailwind v4 + custom theme
```

### 4. Custom delete modal over `window.confirm()`

A styled modal component provides a consistent design language and better UX than the native browser dialog.

### 5. Stage counters as filter buttons

The counter badges at the top serve a dual purpose: they display real-time counts per stage and act as filter buttons when clicked. This reduces UI clutter while keeping both features easily discoverable.

---

## What I Would Improve With 3 More Hours

- **Search** — Add a search bar to filter prospects by name or company
- **CSV import/export** — Allow users to export their pipeline or import leads in bulk
- **Drag-and-drop Kanban view** — Move prospects between stages visually
- **Stronger form validation** — Real-time validation with field-level error feedback
- **Animations** — Add Framer Motion transitions for card enter/exit and stage changes
- **Keyboard shortcuts** — Quick actions for power users (e.g., `N` to add new, `Esc` to close form)
