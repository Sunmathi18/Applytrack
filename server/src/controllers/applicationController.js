const Application = require('../models/Application');

/**
 * @desc    Get all applications with optional search, status, jobType, and sort filters
 * @route   GET /api/applications
 */
const getApplications = async (req, res, next) => {
  try {
    const { search, status, jobType, sort = 'newest' } = req.query;
    const query = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { companyName: regex },
        { jobRole: regex },
        { location: regex },
      ];
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    const sortOptions = {
      newest: { applicationDate: -1, createdAt: -1 },
      oldest: { applicationDate: 1, createdAt: 1 },
      company: { companyName: 1 },
    };

    const applications = await Application.find(query).sort(
      sortOptions[sort] || sortOptions.newest
    );

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single application by ID
 * @route   GET /api/applications/:id
 */
const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      const error = new Error('Application not found.');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new application
 * @route   POST /api/applications
 */
const createApplication = async (req, res, next) => {
  try {
    const payload = {
      companyName: req.body.companyName,
      jobRole: req.body.jobRole,
      jobType: req.body.jobType,
      location: req.body.location,
      applicationDate: req.body.applicationDate,
      jobDescription: req.body.jobDescription || '',
      jobUrl: req.body.jobUrl || '',
      status: req.body.status || 'Applied',
      interviewDate: req.body.interviewDate || null,
      notes: req.body.notes || '',
    };

    const application = await Application.create(payload);

    res.status(201).json({
      success: true,
      message: 'Application created successfully.',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing application
 * @route   PUT /api/applications/:id
 */
const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      {
        companyName: req.body.companyName,
        jobRole: req.body.jobRole,
        jobType: req.body.jobType,
        location: req.body.location,
        applicationDate: req.body.applicationDate,
        jobDescription: req.body.jobDescription ?? '',
        jobUrl: req.body.jobUrl ?? '',
        status: req.body.status,
        interviewDate: req.body.interviewDate || null,
        notes: req.body.notes ?? '',
      },
      { new: true, runValidators: true }
    );

    if (!application) {
      const error = new Error('Application not found.');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Application updated successfully.',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an application
 * @route   DELETE /api/applications/:id
 */
const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      const error = new Error('Application not found.');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully.',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
