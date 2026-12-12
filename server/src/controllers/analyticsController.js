const Application = require('../models/Application');
const { APPLICATION_STATUSES, JOB_TYPES } = require('../models/Application');

/**
 * @desc    Get aggregated application analytics
 * @route   GET /api/analytics
 */
const getAnalytics = async (req, res, next) => {
  try {
    const [statusCounts, jobTypeCounts, monthlyRaw, recentApplications, total] =
      await Promise.all([
        Application.aggregate([
          { $group: { _id: '$status', count: { $sum: 1 } } },
        ]),
        Application.aggregate([
          { $group: { _id: '$jobType', count: { $sum: 1 } } },
        ]),
        Application.aggregate([
          {
            $group: {
              _id: {
                $dateToString: { format: '%Y-%m', date: '$applicationDate' },
              },
              count: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]),
        Application.find()
          .sort({ applicationDate: -1, createdAt: -1 })
          .limit(5),
        Application.countDocuments(),
      ]);

    const statusMap = Object.fromEntries(
      statusCounts.map((item) => [item._id, item.count])
    );
    const jobTypeMap = Object.fromEntries(
      jobTypeCounts.map((item) => [item._id, item.count])
    );

    const byStatus = APPLICATION_STATUSES.map((status) => ({
      status,
      count: statusMap[status] || 0,
    }));

    const byJobType = JOB_TYPES.map((jobType) => ({
      jobType,
      count: jobTypeMap[jobType] || 0,
    }));

    const monthlyTrend = monthlyRaw.map((item) => ({
      month: item._id,
      count: item.count,
    }));

    res.status(200).json({
      success: true,
      data: {
        summary: {
          total,
          wishlist: statusMap['Wishlist'] || 0,
          applied: statusMap['Applied'] || 0,
          underReview: statusMap['Under Review'] || 0,
          interview: statusMap['Interview'] || 0,
          selected: statusMap['Selected'] || 0,
          rejected: statusMap['Rejected'] || 0,
        },
        byStatus,
        byJobType,
        monthlyTrend,
        recentApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnalytics };
