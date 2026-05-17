const WalletInfo = require('../models/WalletInfo');

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'createdAt', order = 'desc', userId } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === 'asc' ? 1 : -1;
    const [wallets, total] = await Promise.all([
      WalletInfo.find(filter).populate('userId', 'name email').sort({ [sortBy]: sortOrder }).skip(skip).limit(parseInt(limit)),
      WalletInfo.countDocuments(filter)
    ]);
    return res.status(200).json({ success: true, message: 'Wallets retrieved successfully', data: { wallets, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getOne = async (req, res) => {
  try {
    const wallet = await WalletInfo.findById(req.params.id).populate('userId', 'name email');
    if (!wallet) return res.status(404).json({ success: false, message: 'Wallet not found', data: null });
    return res.status(200).json({ success: true, message: 'Wallet retrieved successfully', data: wallet });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const create = async (req, res) => {
  try {
    const wallet = await WalletInfo.create(req.body);
    return res.status(201).json({ success: true, message: 'Wallet created successfully', data: wallet });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const wallet = await WalletInfo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!wallet) return res.status(404).json({ success: false, message: 'Wallet not found', data: null });
    return res.status(200).json({ success: true, message: 'Wallet updated successfully', data: wallet });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const wallet = await WalletInfo.findByIdAndDelete(req.params.id);
    if (!wallet) return res.status(404).json({ success: false, message: 'Wallet not found', data: null });
    return res.status(200).json({ success: true, message: 'Wallet deleted successfully', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { getAll, getOne, create, update, remove };
