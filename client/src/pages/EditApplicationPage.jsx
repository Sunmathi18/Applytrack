import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getApplicationById, updateApplication } from '../api/applications';
import ApplicationForm from '../components/applications/ApplicationForm';
import Loader from '../components/common/Loader';
import AlertBanner from '../components/common/AlertBanner';

export default function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApp = async () => {
      try {
        setLoading(true);
        const res = await getApplicationById(id);
        setInitialValues(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApp();
  }, [id]);

  const handleUpdate = async (payload) => {
    try {
      setSaving(true);
      setError('');
      await updateApplication(id, payload);
      navigate(`/applications/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader message="Loading application..." />;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link
          to={`/applications/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Details
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Edit Application</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Update application status, interview date, or notes.
        </p>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />

      {initialValues && (
        <ApplicationForm
          initialValues={initialValues}
          onSubmit={handleUpdate}
          submitLabel="Update Application"
          loading={saving}
        />
      )}
    </div>
  );
}
