const Expense = require('../models/Expense');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId, category, from, to } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [expenses, total] = await Promise.all([
      Expense.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      Expense.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Expenses retrieved successfully', data: { expenses, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id).populate('userId', 'name email');
    if (!expense) return res.status(404).json({ success: false, message: 'Expense not found', data: null });
    return res.status(200).json({ success: true, message: 'Expense retrieved successfully', data: expense });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    return res.status(201).json({ success: true, message: 'Expense created successfully', data: expense });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!expense) return res.status(404).json({ success: false, message: 'Expense not found', data: null });
    return res.status(200).json({ success: true, message: 'Expense updated successfully', data: expense });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ success: false, message: 'Expense not found', data: null });
    return res.status(200).json({ success: true, message: 'Expense deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
