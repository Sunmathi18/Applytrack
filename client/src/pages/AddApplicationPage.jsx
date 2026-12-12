import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { createApplication } from '../api/applications';
import ApplicationForm from '../components/applications/ApplicationForm';
import AlertBanner from '../components/common/AlertBanner';

export default function AddApplicationPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (payload) => {
    try {
      setLoading(true);
      setError('');
      await createApplication(payload);
      navigate('/applications');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link
          to="/applications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Applications
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Add Application</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Record a new internship or job application.
        </p>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      <ApplicationForm
        onSubmit={handleCreate}
        submitLabel="Create Application"
        loading={loading}
      />
    </div>
  );
}
