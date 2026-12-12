const mongoose = require('mongoose');

const JOB_TYPES = ['Internship', 'Full-Time', 'Part-Time', 'Contract', 'Remote'];
const APPLICATION_STATUSES = [
  'Wishlist',
  'Applied',
  'Under Review',
  'Interview',
  'Selected',
  'Rejected',
];

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      maxlength: [120, 'Job role cannot exceed 120 characters'],
    },
    jobType: {
      type: String,
      required: [true, 'Job type is required'],
      enum: {
        values: JOB_TYPES,
        message: 'Job type must be one of: Internship, Full-Time, Part-Time, Contract, Remote',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [120, 'Location cannot exceed 120 characters'],
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
    },
    jobDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2000, 'Job description cannot exceed 2000 characters'],
    },
    jobUrl: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: function (value) {
          if (!value) return true;
          try {
            const parsed = new URL(value);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Job URL must be a valid http or https URL',
      },
    },
    status: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: 'Invalid application status',
      },
      default: 'Applied',
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index({ companyName: 'text', jobRole: 'text', location: 'text' });

module.exports = mongoose.model('Application', applicationSchema);
module.exports.JOB_TYPES = JOB_TYPES;
module.exports.APPLICATION_STATUSES = APPLICATION_STATUSES;
