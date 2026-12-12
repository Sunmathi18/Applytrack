export default function AboutPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">About ApplyTrack</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Internship and Job Application Management System
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>
          <strong className="text-slate-900">ApplyTrack</strong> is a full-stack MERN
          application built to help students and job seekers organize their internship
          and job applications, track interview schedules, and visualize their progress.
        </p>

        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-2">Technology Stack</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Frontend:</strong> React.js, Vite, Tailwind CSS, React Router, Axios, Lucide React, Recharts</li>
            <li><strong>Backend:</strong> Node.js, Express.js</li>
            <li><strong>Database:</strong> MongoDB Atlas &amp; Mongoose</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-2">Key Features</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Dashboard with real-time application statistics and recent activity</li>
            <li>Full CRUD management for job and internship applications</li>
            <li>Search, status filtering, job-type filtering, and sorting</li>
            <li>Interactive analytics charts powered by Recharts</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
