const BillSubscription = require('../models/BillSubscription');

/**
 * @desc    Get all bills/subscriptions with pagination, filtering, and sorting
 * @route   GET /api/bills
 * @access  Private
 */
const getAll = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
      userId,
      status,
      category,
      isSubscription,
      from,
      to
    } = req.query;

    const filter = {};
    if (userId) filter.userId = userId;
    if (status) filter.status = status;
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (isSubscription !== undefined) filter.isSubscription = isSubscription === 'true';
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;

    const [bills, total] = await Promise.all([
      BillSubscription.find(filter)
        .populate('userId', 'name email')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit)),
      BillSubscription.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      message: 'Bills retrieved successfully',
      data: {
        bills,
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
 * @desc    Get a single bill/subscription by ID
 * @route   GET /api/bills/:id
 * @access  Private
 */
const getOne = async (req, res) => {
  try {
    const bill = await BillSubscription.findById(req.params.id)
      .populate('userId', 'name email');

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Bill retrieved successfully',
      data: bill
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
 * @desc    Create a new bill/subscription
 * @route   POST /api/bills
 * @access  Private
 */
const create = async (req, res) => {
  try {
    const bill = await BillSubscription.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Bill created successfully',
      data: bill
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
 * @desc    Update a bill/subscription by ID
 * @route   PUT /api/bills/:id
 * @access  Private
 */
const update = async (req, res) => {
  try {
    const bill = await BillSubscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Bill updated successfully',
      data: bill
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
 * @desc    Delete a bill/subscription by ID
 * @route   DELETE /api/bills/:id
 * @access  Private
 */
const remove = async (req, res) => {
  try {
    const bill = await BillSubscription.findByIdAndDelete(req.params.id);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found',
        data: null
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Bill deleted successfully',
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
