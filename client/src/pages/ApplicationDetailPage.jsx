import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  MapPin,
  Pencil,
  Trash2,
  Briefcase,
} from 'lucide-react';
import { getApplicationById, deleteApplication } from '../api/applications';
import StatusBadge from '../components/common/StatusBadge';
import Loader from '../components/common/Loader';
import AlertBanner from '../components/common/AlertBanner';
import ConfirmModal from '../components/common/ConfirmModal';

export default function ApplicationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchApp = async () => {
      try {
        setLoading(true);
        const res = await getApplicationById(id);
        setApp(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApp();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteApplication(id);
      navigate('/applications');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  if (loading) return <Loader message="Loading application details..." />;

  if (error && !app) {
    return (
      <div className="space-y-4">
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Applications
        </Link>
        <AlertBanner type="error" message={error} />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to="/applications"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Applications
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-slate-900">{app.companyName}</h1>
            <StatusBadge status={app.status} />
          </div>
          <p className="text-base text-slate-600 mt-1">{app.jobRole}</p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/applications/${id}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil className="w-4 h-4" /> Edit
          </Link>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2.5 text-sm">
            <Briefcase className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Job Type</p>
              <p className="font-medium text-slate-900">{app.jobType}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-sm">
            <MapPin className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="font-medium text-slate-900">{app.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-sm">
            <Calendar className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Applied Date</p>
              <p className="font-medium text-slate-900">
                {new Date(app.applicationDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-sm">
            <Calendar className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500">Interview Date</p>
              <p className="font-medium text-slate-900">
                {app.interviewDate
                  ? new Date(app.interviewDate).toLocaleDateString()
                  : 'Not scheduled'}
              </p>
            </div>
          </div>
        </div>

        {app.jobUrl && (
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Job Posting</h3>
            <a
              href={app.jobUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:underline break-all"
            >
              {app.jobUrl} <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        )}

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Job Description</h3>
          <p className="text-sm text-slate-600 whitespace-pre-line">
            {app.jobDescription || 'No job description provided.'}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Notes</h3>
          <p className="text-sm text-slate-600 whitespace-pre-line">
            {app.notes || 'No notes added yet.'}
          </p>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Application"
        message={`Are you sure you want to delete your application to ${app.companyName}?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
        loading={deleting}
      />
    </div>
  );
}
