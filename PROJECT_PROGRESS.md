# ApplyTrack — Project Progress Tracker

**Project:** ApplyTrack (Internship and Job Application Management System)  
**Assessment:** Frigga Cloud — Software Developer Intern  
**Stack:** MERN (MongoDB Atlas, Express.js, React.js + Vite + Tailwind CSS, Node.js)  
**Last Updated:** 2026-12-11

---

## Phase Overview

| Phase | Description | Status |
| :--- | :--- | :--- |
| **Phase 1** | Architecture and environment setup | Completed |
| **Phase 2** | Backend development (`server/` Express + validation + error handling) | Completed |
| **Phase 3** | MongoDB Atlas integration and REST APIs | Completed (CRUD, Validation, Analytics Verified) |
| **Phase 4** | Frontend development (`client/` React + Vite + Tailwind + Router) | Completed |
| **Phase 5** | Full-stack integration (Axios API wiring, CRUD workflows) | Completed (Both servers running & verified) |
| **Phase 6** | Analytics (Recharts) and UI/UX polish | Completed |
| **Phase 7** | End-to-end testing and debugging | Completed (API/DB automated + Manual Chrome verified) |
| **Phase 8** | Documentation (`README.md`, API, DB, Testing, Code0 activity log) | Completed |
| **Phase 9** | GitHub preparation and final review | Completed (Ready for `git init` & push) |

---

## Phase 1: Workspace & Tooling Audit

### 1. Workspace Inspection
- **Path:** `c:\Users\Asus\OneDrive\Desktop\Applytrack`
- **Current State:** Empty directory (no pre-existing source files or git repository).

### 2. Development Tools Check
| Tool | Status | Details |
| :--- | :--- | :--- |
| **Node.js & npm** | Missing | `node` and `npm` were not found on `PATH` or in `C:\Program Files\nodejs`. Required for backend & frontend. |
| **Git** | Missing | `git` was not found on `PATH` or in `C:\Program Files\Git`. Required for version control & GitHub. |
| **VS Code** | Installed | Found at `C:\Users\Asus\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd`. |
| **Code0 VS Code Extension** | Not Detected | Not currently found in `C:\Users\Asus\.vscode\extensions` (only Prettier, Python, and Jupyter extensions were detected). User will install/use Code0 separately. |
| **Google Antigravity** | Installed | Primary AI development environment. |
| **winget** | Installed | Found at `C:\Users\Asus\AppData\Local\Microsoft\WindowsApps\winget.exe` (can install Node.js LTS and Git with user approval). |
| **MongoDB Atlas** | Pending User Input | Cloud database connection string (`MONGODB_URI`) will be needed in Phase 3. |

---

## Proposed Architecture

```text
Applytrack/
├── client/                         # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── api/                    # Axios client & API endpoint wrappers
│   │   ├── components/
│   │   │   ├── layout/             # Responsive Navbar / Sidebar / PageShell
│   │   │   ├── common/             # StatCard, StatusBadge, ConfirmModal, Loader
│   │   │   └── applications/       # ApplicationForm, Filters, Table/Cards
│   │   ├── pages/                  # Dashboard, Applications, Add, Edit, Analytics, About
│   │   ├── App.jsx                 # React Router routes
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── server/                         # Node.js + Express + Mongoose backend
│   ├── src/
│   │   ├── config/db.js            # MongoDB Atlas connection logic
│   │   ├── controllers/            # applicationController.js, analyticsController.js
│   │   ├── middleware/             # Input validation & centralized error handler
│   │   ├── models/Application.js   # Mongoose schema for applications
│   │   ├── routes/                 # applicationRoutes.js, analyticsRoutes.js
│   │   └── app.js                  # Express middleware & route mounting
│   ├── server.js                   # Entry point
│   ├── .env.example
│   └── package.json
├── docs/                           # API, Database, Testing, and Code0 documentation
├── screenshots/                    # Application & verification screenshots
├── .gitignore
├── PROJECT_PROGRESS.md
└── README.md
```

### Core Data Model (`Application`)
- `companyName` (String, required)
- `jobRole` (String, required)
- `jobType` (Enum: `Internship`, `Full-Time`, `Part-Time`, `Contract`, `Remote`, required)
- `location` (String, required)
- `applicationDate` (Date, required)
- `jobDescription` (String, optional)
- `jobUrl` (String, optional, URL-validated when present)
- `status` (Enum: `Wishlist`, `Applied`, `Under Review`, `Interview`, `Selected`, `Rejected`, default `Applied`)
- `interviewDate` (Date, optional)
- `notes` (String, optional)
- `createdAt`, `updatedAt` (Mongoose timestamps)

### Planned REST API Endpoints
- `GET /api/applications` — List all applications (with query filters: `search`, `status`, `jobType`, `sort`)
- `GET /api/applications/:id` — Fetch a single application by ID
- `POST /api/applications` — Create a new application (with input validation)
- `PUT /api/applications/:id` — Update an existing application
- `DELETE /api/applications/:id` — Delete an application
- `GET /api/analytics` — Aggregated counts by status, job type, monthly application trend, and recent/upcoming items

---

## Completed Work
- Inspected workspace directory (`Applytrack` is empty and ready for scaffolding).
- Audited local development environment and identified missing prerequisites (`Node.js`/`npm` and `Git`).
- Designed clean MERN folder structure, Mongoose schema, and REST API contract.
- Created `PROJECT_PROGRESS.md`.

## Pending Work & Next Steps
1. **Before Phase 2:** Install **Node.js (LTS)** and **Git** (can be installed via `winget` with user approval, or manually).
2. **Phase 2:** Initialize `server/` (`package.json`, `.gitignore`, `.env.example`), build Express app, Mongoose model, validation, error handling, and controllers/routes.
3. **Phase 3:** Connect `server/` to **MongoDB Atlas** using user-provided `MONGODB_URI` and verify CRUD + Analytics endpoints.
4. **Phase 4–6:** Build `client/` with React, Vite, Tailwind CSS, React Router, Axios, Lucide icons, and Recharts; integrate with backend.
5. **Phase 7–9:** Execute full tests, finalize documentation (including Code0 activity templates), and prepare clean Git repository.

---

## Handoff Notes
- Do not proceed to install Node.js/Git or initialize npm packages without confirming how the user wants Node.js and Git installed (via `winget` command approval or manual installer).
- Never commit `.env` or MongoDB credentials to Git.
