const Goal = require('../models/Goal');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId, category, from, to } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (from || to) {
      filter.targetDate = {};
      if (from) filter.targetDate.$gte = new Date(from);
      if (to) filter.targetDate.$lte = new Date(to);
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [goals, total] = await Promise.all([
      Goal.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      Goal.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Goals retrieved successfully', data: { goals, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id).populate('userId', 'name email');
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found', data: null });
    return res.status(200).json({ success: true, message: 'Goal retrieved successfully', data: goal });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const goal = await Goal.create(req.body);
    return res.status(201).json({ success: true, message: 'Goal created successfully', data: goal });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found', data: null });
    return res.status(200).json({ success: true, message: 'Goal updated successfully', data: goal });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const goal = await Goal.findByIdAndDelete(req.params.id);
    if (!goal) return res.status(404).json({ success: false, message: 'Goal not found', data: null });
    return res.status(200).json({ success: true, message: 'Goal deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
