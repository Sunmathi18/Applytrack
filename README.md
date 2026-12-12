# ApplyTrack — Internship & Job Application Management System

ApplyTrack is a full-stack **MERN** (MongoDB Atlas, Express.js, React.js, Node.js) web application built for the **Frigga Cloud Software Developer Intern Assessment**. It helps students and job seekers centrally track job and internship applications, interview schedules, statuses, and application analytics.

---

## Features

- **Dashboard**: Real-time KPI summary cards (Total, Applied, Interviews, Selected, Rejected) and recent applications table.
- **Application Management (CRUD)**: Add, view, edit, and delete job/internship applications with client-side and server-side validation.
- **Search, Filter & Sort**: Search by company, role, or location; filter by status (`Wishlist`, `Applied`, `Under Review`, `Interview`, `Selected`, `Rejected`) and job type (`Internship`, `Full-Time`, `Part-Time`, `Contract`, `Remote`); sort by newest, oldest, or company name.
- **Analytics**: Interactive Recharts visualizations (Applications by Status bar chart, Job Type pie chart, and Monthly Application Trend line chart).
- **Responsive UI**: Desktop sidebar and mobile navigation drawer built with Tailwind CSS.

---

## Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS v4, React Router DOM, Axios, Lucide React, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas, Mongoose
- **Tools**: Google Antigravity, Code0 VS Code Extension, Git & GitHub

---

## Architecture

```text
Applytrack/
├── client/                  # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── api/             # Axios client & API wrappers
│   │   ├── components/      # Reusable UI, layout, and form components
│   │   ├── constants/       # Statuses, job types, and badge styles
│   │   └── pages/           # Dashboard, Applications, Add, Edit, Detail, Analytics, About
│   └── .env.example
├── server/                  # Node.js + Express + Mongoose backend
│   ├── src/
│   │   ├── config/db.js     # MongoDB Atlas connection
│   │   ├── controllers/     # Application & Analytics controllers
│   │   ├── middleware/      # Input validation & centralized error handler
│   │   ├── models/          # Mongoose Application schema
│   │   └── routes/          # Express REST routes
│   ├── server.js
│   └── .env.example
├── docs/                    # API, Database, Testing, and Code0 documentation
├── screenshots/             # Application screenshots
├── PROJECT_PROGRESS.md
└── README.md
```

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Applytrack
```

### 2. Backend Setup (`server/`)
```bash
cd server
npm install
```
Create `server/.env` from `server/.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup (`client/`)
```bash
cd client
npm install
```
Create `client/.env` from `client/.env.example`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
Start the frontend dev server:
```bash
npm run dev
```

---

## Documentation

- [API Documentation](docs/API_DOCUMENTATION.md)
- [Database Documentation](docs/DATABASE_DOCUMENTATION.md)
- [Testing Report](docs/TESTING_REPORT.md)
- [Code0 Activity Log](docs/CODE0_ACTIVITY_LOG.md)

---

## Screenshots

Place application screenshots in the `screenshots/` directory (e.g., `dashboard.png`, `applications.png`, `analytics.png`).
