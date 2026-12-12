import { useState } from 'react';
import { JOB_TYPES, APPLICATION_STATUSES } from '../../constants/applicationOptions';

const formatDateInput = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};

export default function ApplicationForm({
  initialValues = {},
  onSubmit,
  submitLabel = 'Save Application',
  loading = false,
}) {
  const [form, setForm] = useState({
    companyName: initialValues.companyName || '',
    jobRole: initialValues.jobRole || '',
    jobType: initialValues.jobType || 'Internship',
    location: initialValues.location || '',
    applicationDate:
      formatDateInput(initialValues.applicationDate) ||
      new Date().toISOString().split('T')[0],
    jobDescription: initialValues.jobDescription || '',
    jobUrl: initialValues.jobUrl || '',
    status: initialValues.status || 'Applied',
    interviewDate: formatDateInput(initialValues.interviewDate),
    notes: initialValues.notes || '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!form.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!form.jobRole.trim()) nextErrors.jobRole = 'Job role is required.';
    if (!form.location.trim()) nextErrors.location = 'Location is required.';
    if (!form.applicationDate) nextErrors.applicationDate = 'Application date is required.';
    if (form.jobUrl.trim()) {
      try {
        const parsed = new URL(form.jobUrl.trim());
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          nextErrors.jobUrl = 'Job URL must start with http:// or https://.';
        }
      } catch {
        nextErrors.jobUrl = 'Please enter a valid URL.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      interviewDate: form.interviewDate || null,
    });
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Company Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="e.g. Frigga Cloud"
            className={inputClass}
          />
          {errors.companyName && <p className="text-xs text-rose-600 mt-1">{errors.companyName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Job Role <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="jobRole"
            value={form.jobRole}
            onChange={handleChange}
            placeholder="e.g. Software Developer Intern"
            className={inputClass}
          />
          {errors.jobRole && <p className="text-xs text-rose-600 mt-1">{errors.jobRole}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Type</label>
          <select name="jobType" value={form.jobType} onChange={handleChange} className={inputClass}>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Location <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Remote / Bengaluru"
            className={inputClass}
          />
          {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Application Date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            name="applicationDate"
            value={form.applicationDate}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.applicationDate && (
            <p className="text-xs text-rose-600 mt-1">{errors.applicationDate}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job URL</label>
          <input
            type="url"
            name="jobUrl"
            value={form.jobUrl}
            onChange={handleChange}
            placeholder="https://company.com/careers/role"
            className={inputClass}
          />
          {errors.jobUrl && <p className="text-xs text-rose-600 mt-1">{errors.jobUrl}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Interview Date</label>
          <input
            type="date"
            name="interviewDate"
            value={form.interviewDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Job Description</label>
        <textarea
          name="jobDescription"
          rows={3}
          value={form.jobDescription}
          onChange={handleChange}
          placeholder="Key responsibilities, tech stack, or requirements..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
        <textarea
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Referral details, follow-up reminders, or interview prep notes..."
          className={inputClass}
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
