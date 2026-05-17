const mongoose = require('mongoose');

const walletInfoSchema = new mongoose.Schema(
  {
    /** Reference to the user who owns this wallet */
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      unique: true
    },
    /** Monthly spending allowance / budget set by the user */
    allowance: {
      type: Number,
      required: [true, 'Allowance is required'],
      min: [0, 'Allowance cannot be negative'],
      default: 0
    },
    /** Year-month string (e.g. "2025-12") of the last spending notification sent */
    lastSpendingNotificationMonth: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

const WalletInfo = mongoose.model('WalletInfo', walletInfoSchema);

module.exports = WalletInfo;
