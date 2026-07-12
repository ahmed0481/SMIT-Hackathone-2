# MaintainIQ — AI-Powered QR Maintenance & Asset History Platform

A production-ready **frontend prototype** built with **React + Vite + Tailwind CSS**. All data persists in `localStorage`.

## Quick Start

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## What's inside

- **Role switcher** in the top bar — Administrator, Technician, Public User.
- **Dashboard** with operational stat cards, priority-issue list, upcoming service, and recent activity.
- **Asset Registry** — full CRUD with duplicate-code validation, filtering, QR label generator (via `api.qrserver.com`), and a print-ready label window.
- **Public Asset Page** — `#/public/<code>`, mobile-first, shows only safe fields, "Not Found" state for invalid codes, and a "Retired" banner for retired assets.
- **AI Issue Triage** — simulated AI with skeleton loader, hazard keyword detection ("fire", "wiring", "shock", …), fallback to manual form on error. AI-suggested fields are editable; `aiSuggested` and `userEdited` flags are stored.
- **Strict Business Rules** — status transitions cascade from issue → asset; resolution requires notes; costs cannot be negative; next-service date cannot precede resolution date; closed issues require Reopen; every state change writes to the immutable History.
- **Global Search & Filters** across assets and issues.
- **Reset Demo Data** button reloads the seed at any time.

## Data locations

- `src/data/seed.js` — seed assets, technicians, issues, and history.
- `src/context/AppContext.jsx` — single source of truth, all state mutations, persistence to `localStorage`.
- `src/utils/helpers.js` — status/priority color maps, QR URL builder, and the simulated AI triage engine.

## Routes (hash-based)

- `#/dashboard`
- `#/assets`
- `#/issues` and `#/issues/<id>`
- `#/history`
- `#/public/<ASSET-CODE>`
