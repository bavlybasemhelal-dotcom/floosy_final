const Income = require('../models/Income');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId, from, to } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [incomes, total] = await Promise.all([
      Income.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      Income.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Incomes retrieved successfully', data: { incomes, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id).populate('userId', 'name email');
    if (!income) return res.status(404).json({ success: false, message: 'Income not found', data: null });
    return res.status(200).json({ success: true, message: 'Income retrieved successfully', data: income });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const income = await Income.create(req.body);
    return res.status(201).json({ success: true, message: 'Income created successfully', data: income });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const income = await Income.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!income) return res.status(404).json({ success: false, message: 'Income not found', data: null });
    return res.status(200).json({ success: true, message: 'Income updated successfully', data: income });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const income = await Income.findByIdAndDelete(req.params.id);
    if (!income) return res.status(404).json({ success: false, message: 'Income not found', data: null });
    return res.status(200).json({ success: true, message: 'Income deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
