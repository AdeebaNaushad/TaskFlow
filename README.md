<div align="center">
# TaskFlow
 
**Plan, track and finish your work.**
A Kanban-style project manager built with React, growing from a front-end foundation into a full-stack app.
 
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-4F46E5?style=for-the-badge)](https://YOUR-LIVE-LINK.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
 
![TaskFlow home page](./screenshots/home.png)
 
</div>
---
 
## Overview
 
TaskFlow is a project I am building in public to learn React the way teams actually use it: one real product, built in stages, with every version deployed.
 
It starts with a polished marketing site and a working task board, and is growing into a full product with authentication, a dashboard and a real backend.
 
**Live demo:** [YOUR-LIVE-LINK.vercel.app](https://YOUR-LIVE-LINK.vercel.app)
 
## Screenshots
 
| Home | Task board |
|---|---|
| ![Home](./screenshots/home.png) | ![Board](./screenshots/board.png) |
 
| Features | Sign up |
|---|---|
| ![Features](./screenshots/features.png) | ![Sign up](./screenshots/signup.png) |
 
## Features
 
**Marketing site**
- Responsive multi-page website: Home, Features, About and Contact
- Sticky navbar with a mobile menu
- Login and sign-up pages (front-end preview, validation included)
- Contact form with validation and a success state
- Custom 404 page
**Task board** (`/app`)
- Add tasks with title, priority and due date
- Form validation with clear error messages
- Change a task's status (To Do, In Progress, Done) from a dropdown
- Delete tasks
- Colour-coded priority and status badges, tags and overdue highlighting
- Responsive card grid
## Tech stack
 
| Area | Tools |
|---|---|
| UI | React 18, JSX, function components, hooks (`useState`, `useEffect`) |
| Routing | React Router 6 (layout routes, `NavLink`, `Outlet`) |
| Build | Vite |
| Styling | Plain CSS with shared design tokens (CSS custom properties) |
| Quality | ESLint, Prettier |
| Hosting | Vercel |
 
## Key decisions
 
- **Design tokens in one place.** Colours, fonts, radii and shadows are defined once in `index.css`, and page stylesheets only use `var(--color-...)`. Rebranding is a one-line change.
- **Derived state over duplicated state.** Values that can be calculated from state, such as a filtered task list, are computed during render and not stored, so two copies of the data can never fall out of sync.
- **State lives where it is changed.** `Dashboard` owns the task list and passes functions down as props, while cards stay simple display components.
- **Immutable updates.** State is never mutated. Add, delete and update use spread, `filter` and `map` to build new arrays and objects.
- **One form state object.** Forms keep all fields in one object with a single `handleChange` that uses a computed key (`[name]: value`).
## Project structure
 
```
src/
├─ Components/
│  ├─ AddTask/         # add-task form with validation
│  ├─ Header/
│  ├─ Layout/          # navbar + footer for marketing pages
│  ├─ SearchInput/
│  └─ TaskCard/        # task card with status and delete controls
├─ data/
│  └─ tasks.js         # sample task data
├─ pages/
│  ├─ Home.jsx
│  ├─ Features.jsx
│  ├─ About.jsx
│  ├─ Contact.jsx
│  ├─ Auth.jsx         # login and sign-up
│  └─ Dashboard.jsx    # task board
├─ styles/
│  ├─ marketing.css    # marketing pages only
│  └─ dashboard.css    # task board only
├─ App.jsx             # routes
├─ index.css           # design tokens, reset, shared components
└─ main.jsx
```
 
## Getting started
 
**Prerequisites:** Node.js 18 or newer.
 
```bash
# clone the repository
git clone https://github.com/YOUR-USERNAME/taskflow.git
cd taskflow
 
# install dependencies
npm install
 
# start the development server
npm run dev
```
 
Open the local URL printed in the terminal (usually `http://localhost:5173`).
 
```bash
npm run build     # production build
npm run preview   # preview the production build locally
```
 
## Roadmap
 
- [x] Marketing website with routing
- [x] Task board: add, delete, change status
- [x] Shared design-token styling
- [ ] Search and priority filter
- [ ] Persistence with `localStorage` and a custom hook
- [ ] Kanban columns
- [ ] Authentication and protected routes
- [ ] Dashboard with charts
- [ ] Real backend (Supabase) with TanStack Query
- [ ] Drag and drop, undo, command palette
- [ ] Tests (Vitest, React Testing Library) and CI
- [ ] TypeScript migration
## What I am learning
 
This project is my hands-on path through modern React: components and props, state and immutable updates, controlled forms, routing, and soon data fetching, performance, testing and TypeScript. Decisions and lessons are tracked in [DECISIONS.md](./DECISIONS.md).
 
## Author
 
**YOUR NAME**
[GitHub](https://github.com/YOUR-USERNAME) · [LinkedIn](https://www.linkedin.com/in/YOUR-PROFILE) · [Portfolio](https://YOUR-SITE.com)
 
---
 
<div align="center">
If you like this project, a star on the repo is much appreciated.
</div>
 
