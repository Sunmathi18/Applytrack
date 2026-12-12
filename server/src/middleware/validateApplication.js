const { JOB_TYPES, APPLICATION_STATUSES } = require('../models/Application');

/**
 * Validates incoming application payload for create and update requests.
 */
const validateApplication = (req, res, next) => {
  const {
    companyName,
    jobRole,
    jobType,
    location,
    applicationDate,
    jobUrl,
    status,
    interviewDate,
  } = req.body;

  const errors = [];

  if (!companyName || typeof companyName !== 'string' || !companyName.trim()) {
    errors.push('Company name is required.');
  }

  if (!jobRole || typeof jobRole !== 'string' || !jobRole.trim()) {
    errors.push('Job role is required.');
  }

  if (!jobType || !JOB_TYPES.includes(jobType)) {
    errors.push(`Job type must be one of: ${JOB_TYPES.join(', ')}.`);
  }

  if (!location || typeof location !== 'string' || !location.trim()) {
    errors.push('Location is required.');
  }

  if (!applicationDate || Number.isNaN(Date.parse(applicationDate))) {
    errors.push('A valid application date is required.');
  }

  if (status && !APPLICATION_STATUSES.includes(status)) {
    errors.push(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`);
  }

  if (jobUrl && typeof jobUrl === 'string' && jobUrl.trim()) {
    try {
      const parsed = new URL(jobUrl.trim());
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.push('Job URL must start with http:// or https://.');
      }
    } catch {
      errors.push('Job URL must be a valid URL.');
    }
  }

  if (interviewDate && Number.isNaN(Date.parse(interviewDate))) {
    errors.push('Interview date must be a valid date.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  next();
};

module.exports = validateApplication;
