const AllowanceTransaction = require('../models/AllowanceTransaction');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId, from, to } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [transactions, total] = await Promise.all([
      AllowanceTransaction.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      AllowanceTransaction.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Allowance transactions retrieved successfully', data: { transactions, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const transaction = await AllowanceTransaction.findById(req.params.id).populate('userId', 'name email');
    if (!transaction) return res.status(404).json({ success: false, message: 'Allowance transaction not found', data: null });
    return res.status(200).json({ success: true, message: 'Allowance transaction retrieved successfully', data: transaction });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const transaction = await AllowanceTransaction.create(req.body);
    return res.status(201).json({ success: true, message: 'Allowance transaction created successfully', data: transaction });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const transaction = await AllowanceTransaction.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!transaction) return res.status(404).json({ success: false, message: 'Allowance transaction not found', data: null });
    return res.status(200).json({ success: true, message: 'Allowance transaction updated successfully', data: transaction });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const transaction = await AllowanceTransaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ success: false, message: 'Allowance transaction not found', data: null });
    return res.status(200).json({ success: true, message: 'Allowance transaction deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
