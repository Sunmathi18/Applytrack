const express = require('express');
const router = express.Router();
const validateApplication = require('../middleware/validateApplication');
const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

router.route('/').get(getApplications).post(validateApplication, createApplication);

router
  .route('/:id')
  .get(getApplicationById)
  .put(validateApplication, updateApplication)
  .delete(deleteApplication);

module.exports = router;
