const Notification = require('../models/Notification');

/**
 * @desc    Get all notifications with pagination, filtering, and sorting
 * @route   GET /api/notifications
 * @access  Private
 */
const getAll = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'timestamp',
      order = 'desc',
      userId,
      isRead,
      from,
      to
    } = req.query;

    const filter = {};
    if (userId) filter.userId = userId;
    if (isRead !== undefined) filter.isRead = isRead === 'true';
    if (from || to) {
      filter.timestamp = {};
      if (from) filter.timestamp.$gte = new Date(from);
      if (to) filter.timestamp.$lte = new Date(to);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;

    const [notifications, total] = await Promise.all([
      Notification.find(filter)
        .populate('userId', 'name email')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit)),
      Notification.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      message: 'Notifications retrieved successfully',
      data: {
        notifications,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

/**
 * @desc    Get a single notification by ID
 * @route   GET /api/notifications/:id
 * @access  Private
 */
const getOne = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id)
      .populate('userId', 'name email');

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Notification retrieved successfully',
      data: notification
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

/**
 * @desc    Create a new notification
 * @route   POST /api/notifications
 * @access  Private
 */
const create = async (req, res) => {
  try {
    const notification = await Notification.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Notification created successfully',
      data: notification
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

/**
 * @desc    Update a notification by ID
 * @route   PUT /api/notifications/:id
 * @access  Private
 */
const update = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Notification updated successfully',
      data: notification
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

/**
 * @desc    Delete a notification by ID
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
const remove = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Notification deleted successfully',
      data: null
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

module.exports = { getAll, getOne, create, update, remove };
