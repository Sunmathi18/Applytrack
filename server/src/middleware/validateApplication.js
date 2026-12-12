const { JOB_TYPES, APPLICATION_STATUSES } = require('../models/Application');

const isValidDateOnly = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

/**
 * Validates incoming application payload for create and update requests.
 */
const validateApplication = (req, res, next) => {
  const body =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? req.body
      : {};
  const errors = [];
  const hasField = (field) => Object.prototype.hasOwnProperty.call(body, field);
  const requiredTextFields = {
    companyName: { label: 'Company name', maxLength: 120 },
    jobRole: { label: 'Job role', maxLength: 120 },
    location: { label: 'Location', maxLength: 120 },
  };
  const optionalTextFields = {
    jobDescription: { label: 'Job description', maxLength: 2000 },
    notes: { label: 'Notes', maxLength: 1000 },
  };

  for (const field of [
    'companyName',
    'jobRole',
    'jobType',
    'location',
    'applicationDate',
    'jobDescription',
    'jobUrl',
    'status',
    'interviewDate',
    'notes',
  ]) {
    if (typeof body[field] === 'string') {
      body[field] = body[field].trim();
    }
  }

  req.body = body;

  for (const [field, { label, maxLength }] of Object.entries(requiredTextFields)) {
    const value = body[field];
    if (typeof value !== 'string' || !value) {
      errors.push(`${field}: ${label} is required.`);
    } else if (value.length > maxLength) {
      errors.push(`${field}: ${label} cannot exceed ${maxLength} characters.`);
    }
  }

  if (typeof body.jobType !== 'string' || !JOB_TYPES.includes(body.jobType)) {
    errors.push(`jobType: Job type must be one of: ${JOB_TYPES.join(', ')}.`);
  }

  if (!isValidDateOnly(body.applicationDate)) {
    errors.push('applicationDate: Enter a valid date in YYYY-MM-DD format.');
  }

  if (hasField('status') && (
    typeof body.status !== 'string' ||
    !APPLICATION_STATUSES.includes(body.status)
  )) {
    errors.push(`status: Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`);
  }

  for (const [field, { label, maxLength }] of Object.entries(optionalTextFields)) {
    if (!hasField(field)) continue;
    const value = body[field];
    if (value === null) continue;
    if (typeof value !== 'string') {
      errors.push(`${field}: ${label} must be a string.`);
    } else if (value.length > maxLength) {
      errors.push(`${field}: ${label} cannot exceed ${maxLength} characters.`);
    }
  }

  if (hasField('jobUrl') && body.jobUrl !== '' && body.jobUrl !== null) {
    if (typeof body.jobUrl !== 'string') {
      errors.push('jobUrl: Job URL must be a valid HTTP or HTTPS URL.');
    } else {
      try {
        const parsed = new URL(body.jobUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          errors.push('jobUrl: Job URL must start with http:// or https://.');
        }
      } catch {
        errors.push('jobUrl: Job URL must be a valid HTTP or HTTPS URL.');
      }
    }
  }

  if (
    hasField('interviewDate') &&
    body.interviewDate !== null &&
    body.interviewDate !== '' &&
    !isValidDateOnly(body.interviewDate)
  ) {
    errors.push('interviewDate: Enter a valid date in YYYY-MM-DD format.');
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
