import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Send,
  CalendarClock,
  CheckCircle2,
  XCircle,
  PlusCircle,
  ArrowRight,
} from 'lucide-react';
import { getAnalytics } from '../api/applications';
import StatCard from '../components/common/StatCard';
import StatusBadge from '../components/common/StatusBadge';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import AlertBanner from '../components/common/AlertBanner';

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await getAnalytics();
        setAnalytics(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <Loader message="Loading dashboard..." />;

  const summary = analytics?.summary || {
    total: 0,
    applied: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  };
  const recent = analytics?.recentApplications || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Overview of your internship and job applications.
          </p>
        </div>
        <Link
          to="/applications/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors self-start"
        >
          <PlusCircle className="w-4 h-4" />
          Add Application
        </Link>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Applications" value={summary.total} icon={Briefcase} accent="indigo" />
        <StatCard title="Applied" value={summary.applied} icon={Send} accent="blue" />
        <StatCard title="Interviews" value={summary.interview} icon={CalendarClock} accent="purple" />
        <StatCard title="Selected" value={summary.selected} icon={CheckCircle2} accent="emerald" />
        <StatCard title="Rejected" value={summary.rejected} icon={XCircle} accent="rose" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-slate-900">Recent Applications</h2>
          <Link
            to="/applications"
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No applications yet"
              description="Add your first internship or job application to see it here."
              actionLabel="Add Application"
              actionTo="/applications/new"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Company</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Type</th>
                  <th className="px-6 py-3 font-medium">Applied Date</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {recent.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">
                      <Link to={`/applications/${app._id}`} className="hover:text-indigo-600">
                        {app.companyName}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{app.jobRole}</td>
                    <td className="px-6 py-4 text-slate-600">{app.jobType}</td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(app.applicationDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
