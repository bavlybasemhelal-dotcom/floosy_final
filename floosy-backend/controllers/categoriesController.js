const Category = require('../models/Category');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId, name } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (name) filter.name = { $regex: name, $options: 'i' };
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [categories, total] = await Promise.all([
      Category.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      Category.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Categories retrieved successfully', data: { categories, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate('userId', 'name email');
    if (!category) return res.status(404).json({ success: false, message: 'Category not found', data: null });
    return res.status(200).json({ success: true, message: 'Category retrieved successfully', data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    return res.status(201).json({ success: true, message: 'Category created successfully', data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!category) return res.status(404).json({ success: false, message: 'Category not found', data: null });
    return res.status(200).json({ success: true, message: 'Category updated successfully', data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found', data: null });
    return res.status(200).json({ success: true, message: 'Category deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
